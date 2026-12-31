// Saves every reel on the clinic's Instagram account to src/data/reels.json and
// its cover to public/reels/, using the official Instagram API. Run: npm run reels:sync
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const ACCOUNT = "arise_rehabilitation_kadapa";
const API = "https://graph.instagram.com/v27.0";
const DATA = new URL("../src/data/reels.json", import.meta.url);
const COVERS = new URL("../public/reels/", import.meta.url);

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

const me = await api("me", { fields: "user_id,username" });
if (me.username !== ACCOUNT) throw new Error(`This token belongs to @${me.username}, not @${ACCOUNT}.`);

// Follow the cursor to the last page so that no reel is left out.
const media = [];
let after;
do {
  const page = await api(`${me.user_id}/media`, {
    fields: "id,caption,permalink,thumbnail_url,timestamp",
    ...(after && { after }),
  });
  media.push(...page.data);
  const next = page.data.length ? page.paging?.cursors?.after : undefined;
  after = next === after ? undefined : next;
} while (after);

const existing = JSON.parse(await readFile(DATA, "utf8"));
const known = new Map(existing.map((reel) => [reel.id, reel]));
const synced = new Map();
const missingCovers = [];
await mkdir(COVERS, { recursive: true });

media.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
for (const { permalink, caption, thumbnail_url } of media) {
  const id = /\/reel\/([\w-]+)/.exec(permalink ?? "")?.[1];
  if (!id || synced.has(id)) continue;

  // Instagram cover links expire, so keep a copy.
  const file = new URL(`${id}.jpg`, COVERS);
  if (!existsSync(file) && thumbnail_url) {
    const image = await fetch(thumbnail_url);
    if (image.ok) await writeFile(file, Buffer.from(await image.arrayBuffer()));
  }
  const thumbnail = existsSync(file) ? `/reels/${id}.jpg` : known.get(id)?.thumbnail;
  if (!thumbnail) missingCovers.push(id);

  const title = known.get(id)?.title ?? caption?.split("\n").find((line) => line.trim())?.trim().slice(0, 90);
  synced.set(id, {
    id,
    url: `https://www.instagram.com/reel/${id}/`,
    ...(thumbnail && { thumbnail }),
    ...(title && { title }),
  });
}

const manual = existing.filter(({ id }) => !synced.has(id));
await writeFile(DATA, `${JSON.stringify([...synced.values(), ...manual], null, 2)}\n`);

console.log(`${media.length} posts read, ${synced.size} reels saved.`);
if (missingCovers.length) console.warn(`No cover image for: ${missingCovers.join(", ")}`);
if (manual.length)
  console.warn(`Kept, but not returned by Instagram (delete if removed): ${manual.map(({ id }) => id).join(", ")}`);
