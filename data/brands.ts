import type { Brand } from "@/lib/types";

export type BrandKind = "Fashion & Lifestyle" | "Smart Wearables" | "Heritage Luxury";

export interface BrandInfo {
  name: Brand;
  slug: string;
  kind: BrandKind;
  tagline: string;
  description: string;
  /** Logo placeholder path, e.g. /images/products/brand-rolex.png */
  logo: string;
  featured?: boolean;
}

function logo(slug: string): string {
  return `/images/products/brand-${slug}.png`;
}

export const BRAND_INFO: BrandInfo[] = [
  {
    name: "Armani Exchange",
    slug: "armani-exchange",
    kind: "Fashion & Lifestyle",
    tagline: "Urban design, everyday attitude",
    description:
      "Contemporary A|X timepieces: octagonal cases, square chronographs and clean minimalist dials on silicone, leather and steel. The heart of our collection and the easiest way to start wearing a great watch.",
    logo: logo("armani-exchange"),
    featured: true,
  },
  {
    name: "Apple",
    slug: "apple",
    kind: "Smart Wearables",
    tagline: "The smartwatch benchmark",
    description:
      "Apple Watch brings fitness, health and connectivity to your wrist, from the everyday Series to the rugged Ultra built for endurance.",
    logo: logo("apple"),
  },
  {
    name: "Google",
    slug: "google",
    kind: "Smart Wearables",
    tagline: "Wear OS, refined",
    description:
      "Pixel Watch pairs Google's Wear OS with Fitbit health tracking and a clean, rounded design, made for Android users.",
    logo: logo("google"),
  },
  {
    name: "Meta",
    slug: "meta",
    kind: "Smart Wearables",
    tagline: "The next wave of wearables",
    description:
      "Meta's push into wearable tech blends social connectivity with new ideas for how we interact with the world. A fast-moving category we are watching closely.",
    logo: logo("meta"),
  },
  {
    name: "Rolex",
    slug: "rolex",
    kind: "Heritage Luxury",
    tagline: "The crown of watchmaking",
    description:
      "Oyster cases, automatic movements and designs that barely need to change. A Rolex is a tool watch and a statement, built to last generations.",
    logo: logo("rolex"),
  },
  {
    name: "Omega",
    slug: "omega",
    kind: "Heritage Luxury",
    tagline: "Precision from the deep to the moon",
    description:
      "Seamaster divers and Speedmaster chronographs: Omega pairs serious engineering with a rich history of exploration.",
    logo: logo("omega"),
  },
  {
    name: "Patek Philippe",
    slug: "patek-philippe",
    kind: "Heritage Luxury",
    tagline: "Generations in the making",
    description:
      "Handcrafted in Geneva since 1839, with Calatrava dress watches that define understated elegance.",
    logo: logo("patek-philippe"),
  },
];
