import data from "@/data/instagram.json";

export type InstagramPost = {
  /** Instagram shortcode: the part after /p/ or /reel/ in the link. */
  id: string;
  url: string;
  /** Shows the play icon. */
  video?: boolean;
  /** Image in public/, for example "/instagram/ABC123.jpg". */
  thumbnail: string;
  title?: string;
};

export type InstagramFeed = {
  /** Written by "npm run instagram:sync". Counts are hidden when this is absent. */
  profile?: { followers: number; posts: number; picture?: string };
  posts: InstagramPost[];
};

const POST_URL = /^https:\/\/www\.instagram\.com\/(?:p|reel|tv)\/([\w-]+)\/$/;

/** Fails the build on a mistyped or repeated entry, so a broken link never goes live. */
function validate(feed: InstagramFeed): InstagramFeed {
  const seen = new Set<string>();
  for (const { id, url, thumbnail } of feed.posts) {
    if (POST_URL.exec(url)?.[1] !== id)
      throw new Error(`instagram.json: "${id}" needs a url like https://www.instagram.com/p/${id}/ (got "${url}")`);
    if (!thumbnail?.startsWith("/instagram/"))
      throw new Error(`instagram.json: "${id}" needs a thumbnail from public/instagram/`);
    if (seen.has(id)) throw new Error(`instagram.json: "${id}" is listed twice`);
    seen.add(id);
  }
  return feed;
}

export const instagram = validate(data as InstagramFeed);
