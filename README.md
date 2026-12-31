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
