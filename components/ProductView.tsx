"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, Headset, Heart, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import { EASE, getSwatchCss } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductViewProps {
  product: Product;
}

const TRUST_ITEMS = [
  { Icon: Truck, text: "Secure delivery across Rwanda and East Africa" },
  { Icon: ShieldCheck, text: "Safe, encrypted checkout" },
  { Icon: Headset, text: "Real support before and after you buy" },
];

export default function ProductView({ product }: ProductViewProps) {
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const addItem = useCartStore((s) => s.addItem);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWish = useWishlistStore((s) => s.toggle);

  const active = product.colorways[index];

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleAdd() {
    addItem(product.id);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <section className="mx-auto max-w-[1680px] px-6 pb-20 pt-8 lg:px-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted"
      >
        <Link href="/shop" className="transition-colors hover:text-neon">
          Collection
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span>{product.brand}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* LEFT: image with zoom */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery src={active.image} alt={product.name} badge={product.badge} />
        </div>

        {/* RIGHT: details */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-neon" />
            <p className="eyebrow text-neon">{product.brand}</p>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl xl:text-6xl">
            {product.name}
          </h1>

          <p className="mt-6 font-display text-3xl font-extrabold tracking-tight text-neon sm:text-4xl">
            {formatPrice(product.price)}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{product.description}</p>

          {/* Color / Style selector */}
          <div className="mt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Color / Style
              <span className="ml-3 font-normal normal-case tracking-normal text-muted">
                {active.color} · {active.bandMaterial}
              </span>
            </p>

            <div className="mt-4 flex flex-wrap gap-3" role="radiogroup" aria-label="Color and style">
              {product.colorways.map((colorway, i) => {
                const selected = i === index;
                return (
                  <button
                    key={`${colorway.color}-${colorway.bandMaterial}`}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "flex items-center gap-3 rounded-full border py-2 pl-2 pr-5 text-left text-xs transition-all duration-300",
                      selected
                        ? "border-neon bg-neon/10 text-white shadow-glow-sm"
                        : "border-line text-muted hover:border-white/40 hover:text-white",
                    )}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-full border border-white/20"
                      style={{ background: getSwatchCss(colorway.color) }}
                    />
                    <span className="flex flex-col leading-tight">
                      <span className="font-semibold">{colorway.color}</span>
                      <span className="text-[10px] uppercase tracking-wider text-muted">
                        {colorway.bandMaterial}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to cart */}
          <div className="mt-10 flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-3 rounded-full bg-neon px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-black transition-shadow duration-300 hover:shadow-glow sm:flex-none sm:min-w-[260px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                    Added to Cart
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-3"
                  >
                    <ShoppingCart className="h-4 w-4" strokeWidth={2.2} />
                    Add to Cart
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => toggleWish(product.id)}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-line text-white transition-colors hover:border-neon hover:text-neon"
            >
              <Heart className={cn("h-5 w-5", wished && "fill-neon text-neon")} strokeWidth={1.6} />
            </motion.button>
          </div>

          {/* Trust */}
          <ul className="mt-8 space-y-3 border-t border-line pt-6">
            {TRUST_ITEMS.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-muted">
                <Icon className="h-4 w-4 shrink-0 text-neon" strokeWidth={1.6} />
                {text}
              </li>
            ))}
          </ul>

          {/* Specs */}
          <div className="mt-8">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Details
            </h2>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between gap-6 py-3">
                <dt className="text-muted">Brand</dt>
                <dd className="text-right text-white">{product.brand}</dd>
              </div>
              <div className="flex justify-between gap-6 py-3">
                <dt className="text-muted">Style</dt>
                <dd className="text-right text-white">{product.style}</dd>
              </div>
              <div className="flex justify-between gap-6 py-3">
                <dt className="text-muted">Color</dt>
                <dd className="text-right text-white">{active.color}</dd>
              </div>
              <div className="flex justify-between gap-6 py-3">
                <dt className="text-muted">Band</dt>
                <dd className="text-right text-white">{active.bandMaterial}</dd>
              </div>
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="text-right text-white">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
