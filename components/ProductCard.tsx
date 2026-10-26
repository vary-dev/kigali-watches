"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, ShoppingCart } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { EASE } from "@/lib/constants";
import type { Product, ProductBadge } from "@/lib/types";
import { bandLabel, cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const BADGE_STYLES: Record<ProductBadge, string> = {
  "BEST SELLER": "bg-neon text-black",
  NEW: "bg-white/10 text-white backdrop-blur-sm",
  LIMITED: "bg-white/10 text-white backdrop-blur-sm",
};

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWish = useWishlistStore((s) => s.toggle);

  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleAdd() {
    addItem(product.id);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: index * 0.06, ease: EASE },
      }}
      whileHover={{ scale: 1.025, transition: { duration: 0.3 } }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-[#1b1b1b] via-card to-[#0e0e0e] transition-[border-color,box-shadow] duration-300 hover:border-neon/40 hover:shadow-[0_24px_60px_-24px_rgba(163,230,53,0.3)]"
    >
      {/* Full-card link (buttons sit above it) */}
      <Link
        href={`/product/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-10 rounded-2xl"
      />

      {/* Badge */}
      {product.badge && (
        <span
          className={cn(
            "pointer-events-none absolute left-5 top-5 z-20 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em]",
            BADGE_STYLES[product.badge],
          )}
        >
          {product.badge}
        </span>
      )}

      {/* Wishlist */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.82 }}
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        aria-pressed={wished}
        onClick={() => toggleWish(product.id)}
        className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:text-neon"
      >
        <Heart
          className={cn("h-[18px] w-[18px] transition-colors", wished && "fill-neon text-neon")}
          strokeWidth={1.6}
        />
      </motion.button>

      {/* Image */}
      <div className="relative h-[190px] p-3">
        <ImagePlaceholder
          src={product.image}
          alt={product.name}
          icon="watch"
          size="sm"
          className="h-full w-full"
          imgClassName="p-3 transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Text */}
      <div className="relative flex items-end justify-between gap-3 px-5 pb-5 pt-2">
        <div className="min-w-0">
          <h3 className="font-display text-base font-semibold tracking-tight text-white">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-muted">
            {product.style} • {bandLabel(product.bandMaterial)}
          </p>
          <p className="mt-3 font-display text-lg font-bold tracking-tight text-neon">
            {formatPrice(product.price)}
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          aria-label={`Add ${product.name} to cart`}
          onClick={handleAdd}
          className="relative z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neon bg-neon/10 text-neon transition-all duration-300 hover:bg-neon hover:text-black hover:shadow-glow lg:translate-y-1 lg:opacity-0 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span
                key="check"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </motion.span>
            ) : (
              <motion.span
                key="cart"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <ShoppingCart className="h-4 w-4" strokeWidth={1.8} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.article>
  );
}
