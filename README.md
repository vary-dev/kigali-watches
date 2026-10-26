# KGL Watches

Premium KGL Watches storefront built with Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, Zustand and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For checks, run `npm run typecheck` and `npm run build` after dependencies are installed.

## Routes

- `/` — cinematic home landing page
- `/shop` — filterable, sortable watch collection
- `/product/[slug]` — product detail, colorways, zoom gallery and related products
- `/brands` — brand directory with brand-filtered collection links
- `/stores` — store/location information
- `/about` — KGL Watches story

## Before launch

Product, brand and store details are demonstration content. Verify prices, specs, address, hours, contact details, brand representation and all historical claims before publishing. Add the product and editorial images listed in `public/images/README.txt`; image placeholders appear until files are added. Cart and wishlist state are client-side demo functionality, not connected to a checkout or inventory backend.
