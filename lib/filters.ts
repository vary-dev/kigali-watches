import type { FilterCriteria, Product, SortOption } from "@/lib/types";

export function filterProducts(items: Product[], criteria: FilterCriteria): Product[] {
  const q = criteria.query.trim().toLowerCase();

  return items.filter((p) => {
    if (criteria.styles.length > 0 && !criteria.styles.includes(p.style)) return false;
    if (criteria.brands.length > 0 && !criteria.brands.includes(p.brand)) return false;
    if (criteria.colors.length > 0 && !criteria.colors.includes(p.color)) return false;
    if (criteria.bands.length > 0 && !criteria.bands.includes(p.bandMaterial)) return false;
    if (p.price < criteria.priceRange[0] || p.price > criteria.priceRange[1]) return false;
    if (q) {
      const haystack = `${p.name} ${p.brand} ${p.style} ${p.color} ${p.bandMaterial}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortProducts(items: Product[], sort: SortOption): Product[] {
  const list = [...items];
  const newestFirst = (a: Product, b: Product) => b.createdAt.localeCompare(a.createdAt);

  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "name-asc":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "best-sellers": {
      const rank = (p: Product) => (p.badge === "BEST SELLER" ? 0 : 1);
      return list.sort((a, b) => rank(a) - rank(b) || newestFirst(a, b));
    }
    case "newest":
    default:
      return list.sort(newestFirst);
  }
}
