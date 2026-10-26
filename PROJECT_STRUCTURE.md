# KGL Watches — project structure

```text
kgl-watches/
├── app/
│   ├── about/page.tsx
│   ├── brands/page.tsx
│   ├── product/[slug]/page.tsx
│   ├── shop/page.tsx
│   ├── stores/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BrandCard.tsx
│   ├── FilterSidebar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ImagePlaceholder.tsx
│   ├── Navbar.tsx
│   ├── PageHeader.tsx
│   ├── Pagination.tsx
│   ├── PriceSlider.tsx
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx
│   ├── ProductView.tsx
│   ├── Reveal.tsx
│   ├── ShopHeader.tsx
│   ├── ShopView.tsx
│   ├── SortDropdown.tsx
│   └── WatchPlaceholder.tsx
├── data/
│   ├── brands.ts
│   └── products.ts
├── lib/
│   ├── constants.ts
│   ├── filters.ts
│   ├── hero-slides.ts
│   ├── types.ts
│   └── utils.ts
├── public/images/
├── store/
│   ├── useCartStore.ts
│   ├── useFilterStore.ts
│   └── useWishlistStore.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Notes

- Product data now lives in `data/products.ts`; the obsolete `lib/products.ts` has been removed.
- Product `category` is now `style`; `strap` is now `bandMaterial`.
- Image paths and filenames are documented in `public/images/README.txt`.
- The project uses Next.js 14, so dynamic product page `params` are synchronous objects.
