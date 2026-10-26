export type Brand =
  | "Armani Exchange"
  | "Apple"
  | "Google"
  | "Meta"
  | "Rolex"
  | "Omega"
  | "Patek Philippe";

export type WatchStyle =
  | "Octagonal"
  | "Square Chronograph"
  | "Minimalist"
  | "Smartwatch"
  | "Heritage Luxury";

export type WatchColor =
  | "Silver / Steel"
  | "Matte Black"
  | "Rose Gold"
  | "Midnight Blue"
  | "White / Silver";

export type BandMaterial = "Silicone" | "Rubber" | "Leather" | "Steel Bracelet";

export type ProductBadge = "BEST SELLER" | "NEW" | "LIMITED";

export type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "best-sellers";

export type PriceRange = [number, number];

export interface Colorway {
  color: WatchColor;
  bandMaterial: BandMaterial;
  /** e.g. /images/products/ax-octagonal-steel-black.png */
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: Brand;
  style: WatchStyle;
  /** Primary color (matches colorways[0]) */
  color: WatchColor;
  /** Primary band (matches colorways[0]) */
  bandMaterial: BandMaterial;
  price: number;
  badge: ProductBadge | null;
  createdAt: string;
  /** e.g. /images/products/ax-octagonal-steel.png */
  image: string;
  description: string;
  colorways: Colorway[];
  specs: ProductSpec[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  lines: [string, string];
  subtext: string;
  image: string;
  alt: string;
}

export interface FilterCriteria {
  styles: WatchStyle[];
  brands: Brand[];
  colors: WatchColor[];
  bands: BandMaterial[];
  priceRange: PriceRange;
  query: string;
}
