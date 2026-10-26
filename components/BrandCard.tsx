"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { brandCounts } from "@/data/products";
import type { BrandInfo } from "@/data/brands";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useFilterStore } from "@/store/useFilterStore";

interface BrandCardProps {
  brand: BrandInfo;
  index?: number;
}

export default function BrandCard({ brand, index = 0 }: BrandCardProps) {
  const showOnlyBrand = useFilterStore((s) => s.showOnlyBrand);
  const count = brandCounts[brand.name];
  const featured = Boolean(brand.featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: EASE }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-[#1b1b1b] via-card to-[#0e0e0e] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-neon/40 hover:shadow-[0_24px_60px_-24px_rgba(163,230,53,0.3)]",
        featured ? "lg:col-span-3 lg:grid lg:grid-cols-[360px_1fr]" : "flex flex-col",
      )}
    >
      <div className={cn("p-3", featured && "lg:h-full")}>
        <ImagePlaceholder
          src={brand.logo}
          alt={`${brand.name} logo`}
          icon="logo"
          size="md"
          caption={brand.logo.split("/").pop()}
          className={cn("w-full", featured ? "h-52 lg:h-full lg:min-h-[260px]" : "h-44")}
          imgClassName="p-8"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 pt-3 lg:p-8 lg:pt-8">
        <span className="w-fit rounded-full border border-neon/30 bg-neon/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-neon">
          {brand.kind}
        </span>

        <h3
          className={cn(
            "mt-4 font-display font-extrabold uppercase tracking-tighter text-white",
            featured ? "text-3xl lg:text-5xl" : "text-2xl",
          )}
        >
          {brand.name}
        </h3>
        <p className="mt-1 text-sm text-neon/90">{brand.tagline}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{brand.description}</p>

        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {count} {count === 1 ? "watch" : "watches"}
          </span>
          <Link
            href="/shop"
            onClick={() => showOnlyBrand(brand.name)}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-neon"
          >
            Explore
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-neon group-hover:bg-neon group-hover:text-black">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
