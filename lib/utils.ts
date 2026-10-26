import type { BandMaterial } from "@/lib/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(value: number): string {
  // Fixed locale keeps server and client output identical (no hydration mismatch).
  return `RWF ${value.toLocaleString("en-US")}`;
}

export function bandLabel(band: BandMaterial): string {
  return band === "Steel Bracelet" ? band : `${band} Strap`;
}
