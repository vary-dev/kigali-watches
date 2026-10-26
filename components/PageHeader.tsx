"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/constants";

interface PageHeaderProps {
  eyebrow: string;
  /** Without the trailing period; the lime period is added automatically. */
  title: string;
  description?: ReactNode;
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      {/* Decorative bezel rings */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 hidden md:block">
        <div className="relative h-[560px] w-[560px] rounded-full border border-line/50">
          <div className="absolute inset-12 rounded-full border border-line/40" />
          <div className="absolute inset-28 rounded-full border border-dashed border-line/40" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/[0.04] to-transparent" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1680px] px-6 pb-16 pt-16 lg:px-16 lg:pb-20 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-neon" />
            <p className="eyebrow text-muted">{eyebrow}</p>
          </div>

          <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-none tracking-tighter text-white sm:text-6xl lg:text-8xl">
            {title}
            <span className="text-neon">.</span>
          </h1>

          {description && (
            <div className="mt-8 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
