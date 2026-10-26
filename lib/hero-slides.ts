import type { HeroSlide } from "@/lib/types";

// Drop .webp files at these paths (public/images/hero/). The placeholder shows until they exist.
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "timeless-precision",
    eyebrow: "The KGL Signature",
    lines: ["Timeless", "Precision"],
    subtext: "Premium Watches for the Modern Leader.",
    image: "/images/hero/slide-1.webp",
    alt: "KGL Carbon Chrono automatic watch on dark stone",
  },
  {
    id: "built-for-ambition",
    eyebrow: "The Ascent Series",
    lines: ["Built for", "Ambition"],
    subtext: "Engineered for those who set the pace.",
    image: "/images/hero/slide-2.webp",
    alt: "KGL Summit sport chronograph with carbon strap",
  },
  {
    id: "kigalis-finest",
    eyebrow: "The Kigali Edition",
    lines: ["Kigali's", "Finest"],
    subtext: "Designed with the spirit of East Africa.",
    image: "/images/hero/slide-3.webp",
    alt: "KGL Heritage dress watch with green dial",
  },
];
