# ARISE Physiotherapy & Child Development Center

One-page website. Next.js (App Router), TypeScript, Tailwind CSS.

```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` to the live address before building (see `.env.example`).
On Vercel the production domain is used automatically if it is not set.

## Editing content

- Text, phone, hours, services, team, gallery and patient stories: `src/lib/site.ts`
- Photographs: `src/images/`. Replace a file with the same name to swap a photo.
- Clinic video: `public/video/`
- Social share image: `src/app/opengraph-image.jpg`

Patient stories are empty until real ones are supplied. Add an entry to `stories`
only after getting written permission; the section shows the cards automatically.

## Instagram feed (Life at ARISE)

The section shows every entry in `src/data/instagram.json`, in that order. While `posts` is
empty it shows Instagram's official profile embed, which only includes the latest few posts.

### Add every post and reel automatically (recommended)

Instagram blocks scraping, so this uses its official API and needs the account owner once:

1. Make sure the Instagram account is a professional (Business or Creator) account.
2. At https://developers.facebook.com create a Business app and add the Instagram product
   (API setup with Instagram login).
3. Add the ARISE account there and press **Generate token**. It needs the
   `instagram_business_basic` permission.
4. Put the token in `.env.local` as `INSTAGRAM_ACCESS_TOKEN=...`
5. Run `npm run instagram:sync`, then commit `src/data/instagram.json` and `public/instagram/` and deploy.

Run step 5 again whenever something new is posted; it also updates the follower and post counts.
The token lasts 60 days; generate a new one after that. Titles you edit by hand are kept.

### Add a post or reel by hand

Save its image in `public/instagram/` and add an entry to `posts` (`video` and `title` are optional):

```json
{
  "id": "SHORTCODE",
  "url": "https://www.instagram.com/reel/SHORTCODE/",
  "video": true,
  "thumbnail": "/instagram/SHORTCODE.jpg",
  "title": "Short description"
}
```

The build stops with a clear message if a link is mistyped or listed twice.
