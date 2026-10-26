"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronUp, SlidersHorizontal } from "lucide-react";
import PriceSlider from "@/components/PriceSlider";
import {
  BAND_MATERIALS,
  BRANDS,
  COLOR_SWATCHES,
  PRICE_MAX,
  PRICE_MIN,
  PRICE_STEP,
  STYLES,
} from "@/lib/constants";
import { bandCounts, brandCounts, styleCounts } from "@/data/products";
import { cn } from "@/lib/utils";
import { useFilterStore } from "@/store/useFilterStore";

interface FilterSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-line py-5">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
      >
        {title}
        <ChevronUp
          className={cn("h-4 w-4 text-muted transition-transform duration-300", !open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FilterOptionProps {
  label: string;
  count: number;
  checked: boolean;
  shape: "circle" | "square";
  onChange: () => void;
}

function FilterOption({ label, count, checked, shape, onChange }: FilterOptionProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      className="group flex w-full items-center justify-between py-1.5 text-left text-sm text-muted transition-colors hover:text-white"
    >
      <span className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-4 w-4 items-center justify-center border transition-all duration-200",
            shape === "circle" ? "rounded-full" : "rounded-[4px]",
            checked
              ? "border-neon bg-neon/10 shadow-glow-sm"
              : "border-white/30 group-hover:border-white/60",
          )}
        >
          {checked &&
            (shape === "circle" ? (
              <span className="h-2 w-2 rounded-full bg-neon" />
            ) : (
              <Check className="h-3 w-3 text-neon" strokeWidth={3} />
            ))}
        </span>
        <span className={cn(checked && "text-white")}>{label}</span>
      </span>
      <span className="text-xs tabular-nums">{count}</span>
    </button>
  );
}

export default function FilterSidebar() {
  const styles = useFilterStore((s) => s.styles);
  const brands = useFilterStore((s) => s.brands);
  const colors = useFilterStore((s) => s.colors);
  const bands = useFilterStore((s) => s.bands);
  const priceRange = useFilterStore((s) => s.priceRange);

  const toggleStyle = useFilterStore((s) => s.toggleStyle);
  const toggleBrand = useFilterStore((s) => s.toggleBrand);
  const toggleColor = useFilterStore((s) => s.toggleColor);
  const toggleBand = useFilterStore((s) => s.toggleBand);
  const setPriceRange = useFilterStore((s) => s.setPriceRange);
  const clearAll = useFilterStore((s) => s.clearAll);

  return (
    <div className="rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-neon" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Filters</h2>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs text-muted underline underline-offset-4 transition-colors hover:text-neon"
        >
          Clear All
        </button>
      </div>

      <FilterSection title="Style">
        {STYLES.map((style) => (
          <FilterOption
            key={style}
            label={style}
            count={styleCounts[style]}
            checked={styles.includes(style)}
            shape="circle"
            onChange={() => toggleStyle(style)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Brand">
        {BRANDS.map((brand) => (
          <FilterOption
            key={brand}
            label={brand}
            count={brandCounts[brand]}
            checked={brands.includes(brand)}
            shape="circle"
            onChange={() => toggleBrand(brand)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price Range">
        <PriceSlider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={priceRange}
          onChange={setPriceRange}
        />
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-3">
          {COLOR_SWATCHES.map((swatch) => {
            const selected = colors.includes(swatch.value);
            return (
              <button
                key={swatch.value}
                type="button"
                title={swatch.label}
                aria-label={swatch.label}
                aria-pressed={selected}
                onClick={() => toggleColor(swatch.value)}
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300",
                  selected ? "border-neon shadow-glow-sm" : "border-transparent hover:border-white/30",
                )}
              >
                <span
                  className="h-8 w-8 rounded-full border border-white/15"
                  style={{ background: swatch.css }}
                />
              </button>
            );
          })}
        </div>
        {colors.length > 0 && (
          <p className="mt-3 text-xs text-muted">{colors.join(", ")}</p>
        )}
      </FilterSection>

      <FilterSection title="Band Material">
        {BAND_MATERIALS.map((band) => (
          <FilterOption
            key={band}
            label={band}
            count={bandCounts[band]}
            checked={bands.includes(band)}
            shape="square"
            onChange={() => toggleBand(band)}
          />
        ))}
      </FilterSection>
    </div>
  );
}
