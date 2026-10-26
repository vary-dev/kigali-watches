import { create } from "zustand";
import { PRICE_MAX, PRICE_MIN } from "@/lib/constants";
import type {
  BandMaterial,
  Brand,
  PriceRange,
  SortOption,
  WatchColor,
  WatchStyle,
} from "@/lib/types";

interface FilterValues {
  styles: WatchStyle[];
  brands: Brand[];
  colors: WatchColor[];
  bands: BandMaterial[];
  priceRange: PriceRange;
  sort: SortOption;
  page: number;
  query: string;
}

interface FilterActions {
  toggleStyle: (value: WatchStyle) => void;
  toggleBrand: (value: Brand) => void;
  toggleColor: (value: WatchColor) => void;
  toggleBand: (value: BandMaterial) => void;
  setPriceRange: (range: PriceRange) => void;
  setSort: (sort: SortOption) => void;
  setPage: (page: number) => void;
  setQuery: (query: string) => void;
  /** Resets every filter, then selects only this brand (used by the Brands page). */
  showOnlyBrand: (brand: Brand) => void;
  clearAll: () => void;
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export const useFilterStore = create<FilterValues & FilterActions>()((set) => ({
  styles: [],
  brands: [],
  colors: [],
  bands: [],
  priceRange: [PRICE_MIN, PRICE_MAX],
  sort: "newest",
  page: 1,
  query: "",

  toggleStyle: (value) => set((s) => ({ styles: toggle(s.styles, value), page: 1 })),
  toggleBrand: (value) => set((s) => ({ brands: toggle(s.brands, value), page: 1 })),
  toggleColor: (value) => set((s) => ({ colors: toggle(s.colors, value), page: 1 })),
  toggleBand: (value) => set((s) => ({ bands: toggle(s.bands, value), page: 1 })),
  setPriceRange: (priceRange) => set({ priceRange, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setPage: (page) => set({ page }),
  setQuery: (query) => set({ query, page: 1 }),
  showOnlyBrand: (brand) =>
    set({
      styles: [],
      brands: [brand],
      colors: [],
      bands: [],
      priceRange: [PRICE_MIN, PRICE_MAX],
      query: "",
      page: 1,
    }),
  clearAll: () =>
    set({
      styles: [],
      brands: [],
      colors: [],
      bands: [],
      priceRange: [PRICE_MIN, PRICE_MAX],
      query: "",
      page: 1,
    }),
}));
