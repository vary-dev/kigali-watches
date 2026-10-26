import { BAND_MATERIALS, BRANDS, STYLES } from "@/lib/constants";
import type {
  BandMaterial,
  Brand,
  Colorway,
  Product,
  WatchColor,
  WatchStyle,
} from "@/lib/types";

// ---------------------------------------------------------------------------
// Image convention: every file lives in /public/images/products/ as a .png
//   main image:      <slug>.png
//   other colorways: <slug>-<suffix>.png   (suffixes are set per product below)
// Until a file exists, <ImagePlaceholder /> shows the "Image Pending" box.
// Prices, specs and copy are dummy data — replace with your real inventory.
// ---------------------------------------------------------------------------

function image(file: string): string {
  return `/images/products/${file}.png`;
}

function colorway(
  slug: string,
  color: WatchColor,
  bandMaterial: BandMaterial,
  suffix?: string,
): Colorway {
  return { color, bandMaterial, image: image(suffix ? `${slug}-${suffix}` : slug) };
}

export const products: Product[] = [
  {
    id: "p01",
    slug: "ax-octagonal-steel",
    name: "A|X Octagonal Steel",
    brand: "Armani Exchange",
    style: "Octagonal",
    color: "Silver / Steel",
    bandMaterial: "Steel Bracelet",
    price: 320000,
    badge: "BEST SELLER",
    createdAt: "2026-10-14",
    image: image("ax-octagonal-steel"),
    description:
      "A bold octagonal case in brushed stainless steel, finished with a matching bracelet. Sharp geometry, effortless on the wrist, built for every day.",
    colorways: [
      colorway("ax-octagonal-steel", "Silver / Steel", "Steel Bracelet"),
      colorway("ax-octagonal-steel", "Matte Black", "Steel Bracelet", "black"),
      colorway("ax-octagonal-steel", "Rose Gold", "Steel Bracelet", "rose"),
    ],
    specs: [
      { label: "Case", value: "Octagonal, stainless steel" },
      { label: "Movement", value: "Quartz" },
      { label: "Water Resistance", value: "5 ATM" },
    ],
  },
  {
    id: "p02",
    slug: "ax-black-silicone-chrono",
    name: "A|X Black Silicone Chrono",
    brand: "Armani Exchange",
    style: "Square Chronograph",
    color: "Matte Black",
    bandMaterial: "Silicone",
    price: 285000,
    badge: "NEW",
    createdAt: "2026-10-20",
    image: image("ax-black-silicone-chrono"),
    description:
      "A square chronograph in matte black with a soft silicone strap. Sporty sub-dials, a low-key finish and all-day comfort.",
    colorways: [
      colorway("ax-black-silicone-chrono", "Matte Black", "Silicone"),
      colorway("ax-black-silicone-chrono", "Midnight Blue", "Silicone", "blue"),
    ],
    specs: [
      { label: "Case", value: "Square, matte black finish" },
      { label: "Movement", value: "Quartz chronograph" },
      { label: "Water Resistance", value: "5 ATM" },
    ],
  },
  {
    id: "p03",
    slug: "ax-rose-gold-classic",
    name: "A|X Rose Gold Classic",
    brand: "Armani Exchange",
    style: "Minimalist",
    color: "Rose Gold",
    bandMaterial: "Steel Bracelet",
    price: 360000,
    badge: "LIMITED",
    createdAt: "2026-09-28",
    image: image("ax-rose-gold-classic"),
    description:
      "Warm rose gold tones on a clean minimalist dial. Dressy enough for an evening out, simple enough for the office.",
    colorways: [
      colorway("ax-rose-gold-classic", "Rose Gold", "Steel Bracelet"),
      colorway("ax-rose-gold-classic", "Rose Gold", "Leather", "leather"),
    ],
    specs: [
      { label: "Case", value: "Round, rose gold tone" },
      { label: "Movement", value: "Quartz" },
      { label: "Water Resistance", value: "3 ATM" },
    ],
  },
  {
    id: "p04",
    slug: "ax-midnight-blue-square",
    name: "A|X Midnight Blue Square",
    brand: "Armani Exchange",
    style: "Square Chronograph",
    color: "Midnight Blue",
    bandMaterial: "Silicone",
    price: 295000,
    badge: null,
    createdAt: "2026-08-12",
    image: image("ax-midnight-blue-square"),
    description:
      "Deep midnight blue on a square chronograph case. A confident colour that reads almost black indoors and richer in daylight.",
    colorways: [
      colorway("ax-midnight-blue-square", "Midnight Blue", "Silicone"),
      colorway("ax-midnight-blue-square", "Matte Black", "Silicone", "black"),
    ],
    specs: [
      { label: "Case", value: "Square, steel" },
      { label: "Movement", value: "Quartz chronograph" },
      { label: "Water Resistance", value: "5 ATM" },
    ],
  },
  {
    id: "p05",
    slug: "ax-minimalist-white",
    name: "A|X Minimalist White",
    brand: "Armani Exchange",
    style: "Minimalist",
    color: "White / Silver",
    bandMaterial: "Leather",
    price: 210000,
    badge: "NEW",
    createdAt: "2026-10-02",
    image: image("ax-minimalist-white"),
    description:
      "A crisp white dial with slim silver hands and a leather strap. Understated, light and easy to pair with anything.",
    colorways: [
      colorway("ax-minimalist-white", "White / Silver", "Leather"),
      colorway("ax-minimalist-white", "Matte Black", "Leather", "black"),
    ],
    specs: [
      { label: "Case", value: "Round, polished steel" },
      { label: "Movement", value: "Quartz" },
      { label: "Water Resistance", value: "3 ATM" },
    ],
  },
  {
    id: "p06",
    slug: "apple-watch-ultra",
    name: "Apple Watch Ultra",
    brand: "Apple",
    style: "Smartwatch",
    color: "Silver / Steel",
    bandMaterial: "Rubber",
    price: 780000,
    badge: "BEST SELLER",
    createdAt: "2026-09-18",
    image: image("apple-watch-ultra"),
    description:
      "A rugged titanium smartwatch built for endurance, diving and navigation, with a big bright display and serious battery life.",
    colorways: [
      colorway("apple-watch-ultra", "Silver / Steel", "Rubber"),
      colorway("apple-watch-ultra", "Matte Black", "Rubber", "black"),
    ],
    specs: [
      { label: "Case", value: "49 mm titanium" },
      { label: "Platform", value: "watchOS" },
      { label: "Water Resistance", value: "100 m" },
    ],
  },
  {
    id: "p07",
    slug: "apple-watch-series-10",
    name: "Apple Watch Series 10",
    brand: "Apple",
    style: "Smartwatch",
    color: "Rose Gold",
    bandMaterial: "Silicone",
    price: 520000,
    badge: "NEW",
    createdAt: "2026-10-22",
    image: image("apple-watch-series-10"),
    description:
      "Slim, bright and packed with health and fitness tools. The everyday Apple Watch for people who want it all on their wrist.",
    colorways: [
      colorway("apple-watch-series-10", "Rose Gold", "Silicone"),
      colorway("apple-watch-series-10", "Matte Black", "Silicone", "black"),
      colorway("apple-watch-series-10", "Silver / Steel", "Silicone", "silver"),
    ],
    specs: [
      { label: "Case", value: "Aluminium" },
      { label: "Platform", value: "watchOS" },
      { label: "Water Resistance", value: "50 m" },
    ],
  },
  {
    id: "p08",
    slug: "google-pixel-watch-3",
    name: "Google Pixel Watch 3",
    brand: "Google",
    style: "Smartwatch",
    color: "Matte Black",
    bandMaterial: "Silicone",
    price: 450000,
    badge: null,
    createdAt: "2026-08-30",
    image: image("google-pixel-watch-3"),
    description:
      "Wear OS in a clean, domed design with Fitbit health tracking. The natural smartwatch partner for any Android phone.",
    colorways: [
      colorway("google-pixel-watch-3", "Matte Black", "Silicone"),
      colorway("google-pixel-watch-3", "Silver / Steel", "Silicone", "silver"),
      colorway("google-pixel-watch-3", "Rose Gold", "Silicone", "rose"),
    ],
    specs: [
      { label: "Case", value: "Recycled aluminium" },
      { label: "Platform", value: "Wear OS" },
      { label: "Water Resistance", value: "5 ATM" },
    ],
  },
  {
    id: "p09",
    slug: "meta-smart-watch",
    name: "Meta Smart Watch",
    brand: "Meta",
    style: "Smartwatch",
    color: "White / Silver",
    bandMaterial: "Silicone",
    price: 390000,
    badge: "LIMITED",
    createdAt: "2026-07-10",
    image: image("meta-smart-watch"),
    description:
      "A connected wearable that blends social features with everyday smart tools. A glimpse of where wrist tech is heading next.",
    colorways: [
      colorway("meta-smart-watch", "White / Silver", "Silicone"),
      colorway("meta-smart-watch", "Matte Black", "Silicone", "black"),
    ],
    specs: [
      { label: "Case", value: "Lightweight composite" },
      { label: "Platform", value: "Meta" },
      { label: "Connectivity", value: "Bluetooth, Wi-Fi" },
    ],
  },
  {
    id: "p10",
    slug: "rolex-oyster-perpetual",
    name: "Rolex Oyster Perpetual",
    brand: "Rolex",
    style: "Heritage Luxury",
    color: "Silver / Steel",
    bandMaterial: "Steel Bracelet",
    price: 800000,
    badge: null,
    createdAt: "2026-06-05",
    image: image("rolex-oyster-perpetual"),
    description:
      "The essence of the Rolex idea: a robust Oyster case, a self-winding movement and a dial with nothing to prove.",
    colorways: [
      colorway("rolex-oyster-perpetual", "Silver / Steel", "Steel Bracelet"),
      colorway("rolex-oyster-perpetual", "Midnight Blue", "Steel Bracelet", "blue"),
    ],
    specs: [
      { label: "Case", value: "Oyster, steel" },
      { label: "Movement", value: "Automatic" },
      { label: "Water Resistance", value: "100 m" },
    ],
  },
  {
    id: "p11",
    slug: "omega-seamaster",
    name: "Omega Seamaster",
    brand: "Omega",
    style: "Heritage Luxury",
    color: "Midnight Blue",
    bandMaterial: "Steel Bracelet",
    price: 760000,
    badge: "BEST SELLER",
    createdAt: "2026-05-14",
    image: image("omega-seamaster"),
    description:
      "A diver with a deep blue dial and a bracelet to match. Serious water resistance with the polish of a dress watch.",
    colorways: [
      colorway("omega-seamaster", "Midnight Blue", "Steel Bracelet"),
      colorway("omega-seamaster", "Silver / Steel", "Steel Bracelet", "steel"),
    ],
    specs: [
      { label: "Case", value: "Steel, diver" },
      { label: "Movement", value: "Automatic" },
      { label: "Water Resistance", value: "300 m" },
    ],
  },
  {
    id: "p12",
    slug: "patek-philippe-calatrava",
    name: "Patek Philippe Calatrava",
    brand: "Patek Philippe",
    style: "Heritage Luxury",
    color: "White / Silver",
    bandMaterial: "Leather",
    price: 790000,
    badge: "LIMITED",
    createdAt: "2026-04-02",
    image: image("patek-philippe-calatrava"),
    description:
      "The round dress watch at its purest: a slim case, a clean white dial and a black leather strap. Elegance without noise.",
    colorways: [
      colorway("patek-philippe-calatrava", "White / Silver", "Leather"),
      colorway("patek-philippe-calatrava", "Rose Gold", "Leather", "rose"),
    ],
    specs: [
      { label: "Case", value: "Round, slim" },
      { label: "Movement", value: "Automatic" },
      { label: "Water Resistance", value: "30 m" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const score = (p: Product) =>
    (p.brand === product.brand ? 2 : 0) + (p.style === product.style ? 1 : 0);

  return products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => score(b) - score(a) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

function countBy<T extends string>(values: T[], keys: readonly T[]): Record<T, number> {
  const out = {} as Record<T, number>;
  keys.forEach((key) => {
    out[key] = values.filter((value) => value === key).length;
  });
  return out;
}

export const styleCounts: Record<WatchStyle, number> = countBy(
  products.map((p) => p.style),
  STYLES,
);

export const brandCounts: Record<Brand, number> = countBy(
  products.map((p) => p.brand),
  BRANDS,
);

export const bandCounts: Record<BandMaterial, number> = countBy(
  products.map((p) => p.bandMaterial),
  BAND_MATERIALS,
);
