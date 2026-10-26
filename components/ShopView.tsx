"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import FilterSidebar from "@/components/FilterSidebar";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import SortDropdown from "@/components/SortDropdown";
import { ITEMS_PER_PAGE, PRICE_MAX, PRICE_MIN } from "@/lib/constants";
import { products } from "@/data/products";
import { filterProducts, sortProducts } from "@/lib/filters";
import { useFilterStore } from "@/store/useFilterStore";

export default function ShopView() {
  const {
    styles,
    brands,
    colors,
    bands,
    priceRange,
    sort,
    page,
    query,
    setPage,
    setSort,
    setQuery,
    clearAll,
  } = useFilterStore();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () =>
      sortProducts(
        filterProducts(products, { styles, brands, colors, bands, priceRange, query }),
        sort,
      ),
    [styles, brands, colors, bands, priceRange, query, sort],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * ITEMS_PER_PAGE;
  const visible = filtered.slice(start, start + ITEMS_PER_PAGE);

  const activeFilterCount =
    styles.length +
    brands.length +
    colors.length +
    bands.length +
    (priceRange[0] !== PRICE_MIN || priceRange[1] !== PRICE_MAX ? 1 : 0);

  // Re-keying the grid replays the card entrance animation whenever the result set changes.
  const gridKey = `${safePage}|${sort}|${filtered.map((p) => p.id).join(",")}`;

  function handlePageChange(next: number) {
    setPage(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="mx-auto max-w-[1680px] px-6 pb-24 pt-10 lg:px-16">
      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
          <FilterSidebar />
        </aside>

        <div ref={topRef} className="min-w-0 scroll-mt-24">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={mobileFiltersOpen}
                onClick={() => setMobileFiltersOpen((open) => !open)}
                className="flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:border-neon/50 lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 text-neon" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-neon px-1 text-[10px] font-bold text-black">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <p
                aria-live="polite"
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted"
              >
                {filtered.length} {filtered.length === 1 ? "Product" : "Products"}
              </p>

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={`Clear search ${query}`}
                  className="flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-xs text-neon transition-colors hover:bg-neon/20"
                >
                  {query}
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <SortDropdown value={sort} onChange={setSort} />
          </div>

          {/* Mobile filters */}
          <AnimatePresence initial={false}>
            {mobileFiltersOpen && (
              <motion.div
                key="mobile-filters"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden lg:hidden"
              >
                <div className="pt-5">
                  <FilterSidebar />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          {visible.length > 0 ? (
            <div key={gridKey} className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-24 text-center">
              <p className="font-display text-xl font-bold uppercase tracking-tight text-white">
                No watches match your filters
              </p>
              <p className="mt-2 text-sm text-muted">
                Try widening your price range or removing a filter.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 rounded-full border border-neon px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-neon transition-all duration-300 hover:bg-neon hover:text-black hover:shadow-glow"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Footer row */}
          {filtered.length > 0 && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-xs text-muted">
                Showing {start + 1} – {start + visible.length} of {filtered.length} products
              </p>
              <Pagination page={safePage} totalPages={totalPages} onChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
