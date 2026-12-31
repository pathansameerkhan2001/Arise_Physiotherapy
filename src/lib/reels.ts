import data from "@/data/reels.json";

export type Reel = {
  /** Instagram shortcode: the part after /reel/ in the link. */
  id: string;
  url: string;
  /** Cover image in public/, for example "/reels/ABC123.jpg". */
  thumbnail?: string;
  title?: string;
};

const REEL_URL = /^https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?reel\/([\w-]+)\/$/;

/** Fails the build on a mistyped or repeated entry, so a broken reel never goes live. */
function validate(entries: Reel[]): Reel[] {
  const seen = new Set<string>();
  for (const { id, url, thumbnail } of entries) {
    if (REEL_URL.exec(url)?.[1] !== id)
      throw new Error(`reels.json: "${id}" needs a url like https://www.instagram.com/reel/${id}/ (got "${url}")`);
    if (thumbnail && !thumbnail.startsWith("/reels/"))
      throw new Error(`reels.json: the thumbnail for "${id}" must be a file in public/reels/`);
    if (seen.has(id)) throw new Error(`reels.json: "${id}" is listed twice`);
    seen.add(id);
  }
  return entries;
}

export const reels = validate(data as Reel[]);
