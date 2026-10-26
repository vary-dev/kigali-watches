import type {
  BandMaterial,
  Brand,
  SortOption,
  WatchColor,
  WatchStyle,
} from "@/lib/types";

export const STYLES: WatchStyle[] = [
  "Octagonal",
  "Square Chronograph",
  "Minimalist",
  "Smartwatch",
  "Heritage Luxury",
];

export const BRANDS: Brand[] = [
  "Armani Exchange",
  "Apple",
  "Google",
  "Meta",
  "Rolex",
  "Omega",
  "Patek Philippe",
];

export const BAND_MATERIALS: BandMaterial[] = ["Silicone", "Rubber", "Leather", "Steel Bracelet"];

export const COLOR_SWATCHES: { value: WatchColor; label: string; css: string }[] = [
  { value: "Silver / Steel", label: "Silver / Steel", css: "linear-gradient(135deg,#f1f5f9,#6b7280)" },
  { value: "Matte Black", label: "Matte Black", css: "#141414" },
  { value: "Rose Gold", label: "Rose Gold", css: "linear-gradient(135deg,#f3d1c4,#b76e79)" },
  { value: "Midnight Blue", label: "Midnight Blue", css: "linear-gradient(135deg,#1e3a8a,#0b132b)" },
  { value: "White / Silver", label: "White / Silver", css: "linear-gradient(135deg,#ffffff,#cbd5e1)" },
];

export function getSwatchCss(color: WatchColor): string {
  return COLOR_SWATCHES.find((swatch) => swatch.value === color)?.css ?? "#141414";
}

export const PRICE_MIN = 100000;
export const PRICE_MAX = 1000000;
export const PRICE_STEP = 10000;

export const ITEMS_PER_PAGE = 6;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "best-sellers", label: "Best Sellers" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export const NAV_LINKS: { label: string; href: string }[] = [
  { label: "HOME", href: "/" },
  { label: "COLLECTIONS", href: "/shop" },
  { label: "BRANDS", href: "/brands" },
  { label: "STORES", href: "/stores" },
  { label: "ABOUT", href: "/about" },
];

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
