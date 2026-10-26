"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/constants";

export default function ShopHeader() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      {/* Decorative crown / bezel rings */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 hidden md:block">
        <div className="relative h-[520px] w-[520px] rounded-full border border-line/50">
          <div className="absolute inset-12 rounded-full border border-line/40" />
          <div className="absolute inset-28 rounded-full border border-dashed border-line/40" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/[0.04] to-transparent" />
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1680px] flex-col gap-8 px-6 pb-12 pt-14 lg:flex-row lg:items-end lg:justify-between lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-neon" />
            <p className="eyebrow text-muted">Premium Watches / Curated for You</p>
          </div>

          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-none tracking-tighter text-white sm:text-6xl lg:text-7xl">
            The Collection<span className="text-neon">.</span>
          </h1>

          <p className="mt-4 text-base text-muted">
            Exceptional craftsmanship. Timeless design. Yours to own.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="hidden text-right lg:block"
        >
          <p className="text-xs uppercase leading-relaxed tracking-[0.3em] text-muted">
            Luxury meets
            <br />
            Performance
          </p>
          <span className="ml-auto mt-4 block h-px w-12 bg-neon" />
        </motion.div>
      </div>
    </section>
  );
}
