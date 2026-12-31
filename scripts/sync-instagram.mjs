// Saves every post and reel on the clinic's Instagram account to src/data/instagram.json
// and its image to public/instagram/, using the official API. Run: npm run instagram:sync
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const ACCOUNT = "arise_rehabilitation_kadapa";
const API = "https://graph.instagram.com/v27.0";
const DATA = new URL("../src/data/instagram.json", import.meta.url);
const IMAGES = new URL("../public/instagram/", import.meta.url);

const token = process.env.INSTAGRAM_ACCESS_TOKEN;
if (!token) {
  console.error("INSTAGRAM_ACCESS_TOKEN is missing. Add it to .env.local (steps are in README.md).");
  process.exit(1);
}

async function api(path, params) {
  const query = new URLSearchParams({ ...params, access_token: token });
  const response = await fetch(`${API}/${path}?${query}`);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`Instagram API ${response.status}: ${body.error?.message ?? "unknown error"}`);
  return body;
}

/** Instagram image links expire, so keep a copy. Returns the public path, if there is an image. */
async function save(name, source, { refresh = false } = {}) {
  const file = new URL(`${name}.jpg`, IMAGES);
  if (source && (refresh || !existsSync(file))) {
    const image = await fetch(source);
    if (image.ok) await writeFile(file, Buffer.from(await image.arrayBuffer()));
  }
  return existsSync(file) ? `/instagram/${name}.jpg` : undefined;
}

const me = await api("me", { fields: "user_id,username,followers_count,media_count,profile_picture_url" });
if (me.username !== ACCOUNT) throw new Error(`This token belongs to @${me.username}, not @${ACCOUNT}.`);

// Follow the cursor to the last page so that nothing is left out.
const media = [];
let after;
do {
  const page = await api(`${me.user_id}/media`, {
    fields: "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp",
    ...(after && { after }),
  });
  media.push(...page.data);
  const next = page.data.length ? page.paging?.cursors?.after : undefined;
  after = next === after ? undefined : next;
} while (after);

const existing = JSON.parse(await readFile(DATA, "utf8")).posts;
const known = new Map(existing.map((post) => [post.id, post]));
const synced = new Map();
const skipped = [];
await mkdir(IMAGES, { recursive: true });

media.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
for (const { permalink, caption, media_type, media_url, thumbnail_url } of media) {
  const [, kind, id] = /\/(p|reel|tv)\/([\w-]+)/.exec(permalink ?? "") ?? [];
  const video = media_type === "VIDEO";
  const thumbnail = id && ((await save(id, video ? thumbnail_url : media_url)) ?? known.get(id)?.thumbnail);
  if (!thumbnail) {
    skipped.push(permalink ?? "a post without a link");
    continue;
  }
  const title = known.get(id)?.title ?? caption?.split("\n").find((line) => line.trim())?.trim().slice(0, 90);
  synced.set(id, {
    id,
    url: `https://www.instagram.com/${kind}/${id}/`,
    ...(video && { video }),
    thumbnail,
    ...(title && { title }),
  });
}

const manual = existing.filter(({ id }) => !synced.has(id));
const picture = await save("profile", me.profile_picture_url, { refresh: true });
const feed = {
  profile: { followers: me.followers_count, posts: me.media_count, ...(picture && { picture }) },
  posts: [...synced.values(), ...manual],
};
await writeFile(DATA, `${JSON.stringify(feed, null, 2)}\n`);

console.log(`${me.media_count} posts on the profile, ${media.length} returned, ${synced.size} saved.`);
if (skipped.length) console.warn(`Not saved, because Instagram gave no image: ${skipped.join(", ")}`);
if (manual.length)
  console.warn(`Kept, but not returned by Instagram (delete if removed): ${manual.map(({ id }) => id).join(", ")}`);
