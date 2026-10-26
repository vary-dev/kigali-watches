import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Crown } from "lucide-react";
import BrandCard from "@/components/BrandCard";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { BRAND_INFO } from "@/data/brands";

export const metadata: Metadata = {
  title: "Our Partners",
  description:
    "KGL Watches curates traditional luxury watchmakers and the future of wearables: Rolex, Omega, Patek Philippe, Apple, Google, Meta and Armani Exchange.",
};

const INTRO =
  "KGL Watches curates the best of both worlds. On one side, the traditional luxury watchmakers (Rolex, Omega and Patek Philippe) whose mechanical craftsmanship has defined precision for generations. On the other, the future of wearables: tech giants like Apple, Google with Wear OS, and Meta, whose smartwatches we are proud to bring to the East African market. Alongside them sits Armani Exchange, the everyday fashion label behind the octagonal cases, square chronographs and minimalist dials at the heart of our collection. Whether you wear a heritage automatic or a screen on your wrist, every piece is chosen for design, quality and how it feels on your wrist.";

export default function BrandsPage() {
  const featured = BRAND_INFO.filter((brand) => brand.featured);
  const others = BRAND_INFO.filter((brand) => !brand.featured);

  return (
    <>
      <main>
        <PageHeader eyebrow="Brands / Curated Worldwide" title="Our Partners" description={INTRO} />

        {/* Two worlds */}
        <section className="mx-auto max-w-[1680px] px-6 pt-16 lg:px-16">
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-8 lg:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/30 bg-neon/10 text-neon">
                  <Crown className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h2 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tighter text-white">
                  Heritage Craft
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Mechanical movements, hand-finished cases and decades of history. Rolex, Omega and
                  Patek Philippe represent the watchmaking tradition.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-8 lg:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/30 bg-neon/10 text-neon">
                  <Cpu className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h2 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tighter text-white">
                  The Future of Wearables
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Health tracking, notifications and a connected life on your wrist. Apple, Google
                  and Meta are shaping what a watch can do next.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Brand grid */}
        <section className="mx-auto max-w-[1680px] px-6 pb-24 pt-16 lg:px-16">
          <Reveal>
            <h2 className="mb-8 font-display text-3xl font-extrabold uppercase tracking-tighter text-white sm:text-4xl">
              The Brands<span className="text-neon">.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((brand, i) => (
              <BrandCard key={brand.slug} brand={brand} index={i} />
            ))}
            {others.map((brand, i) => (
              <BrandCard key={brand.slug} brand={brand} index={i} />
            ))}
          </div>

          <Reveal className="mt-14 flex justify-center">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-4 rounded-full border border-neon px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white transition-all duration-300 hover:bg-neon hover:text-black hover:shadow-glow"
            >
              Browse the full collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
