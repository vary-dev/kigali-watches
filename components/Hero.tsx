"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import WatchPlaceholder from "@/components/WatchPlaceholder";
import { EASE } from "@/lib/constants";
import { HERO_SLIDES } from "@/lib/hero-slides";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 7000;

const imageVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 120, scale: 0.94, rotate: dir * 4 }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.9, ease: EASE },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -120,
    scale: 0.94,
    rotate: dir * -4,
    transition: { duration: 0.5, ease: EASE },
  }),
};

const textContainer: Variants = {
  enter: {},
  center: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const textItem: Variants = {
  enter: { opacity: 0, y: 36 },
  center: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.3, ease: EASE } },
};

export default function Hero() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const slide = HERO_SLIDES[index];

  const paginate = useCallback((dir: number) => {
    setSlide(([i]) => [(i + dir + HERO_SLIDES.length) % HERO_SLIDES.length, dir]);
  }, []);

  const goTo = useCallback((target: number) => {
    setSlide(([i]) => (target === i ? [i, 1] : [target, target > i ? 1 : -1]));
  }, []);

  // Autoplay (resets whenever the slide changes)
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => paginate(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, paginate]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") paginate(1);
      if (event.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  return (
    <section
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured watches"
    >
      {/* Cinematic background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_55%,#161616_0%,#0a0a0a_62%)]" />
        <div className="absolute left-[14%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-neon/[0.06] blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#131313] via-[#0d0d0d]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      </div>

      {/* Breadcrumb */}
      <div className="absolute left-6 top-8 z-10 hidden items-center gap-5 sm:flex lg:left-28">
        <span className="h-px w-8 bg-neon" />
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
          Luxury <span className="mx-2 text-white/30">/</span> Performance{" "}
          <span className="mx-2 text-white/30">/</span> Lifestyle
        </p>
      </div>

      {/* Prev / Next */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => paginate(-1)}
        className="absolute left-4 top-1/2 z-20 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-neon hover:text-neon hover:shadow-glow-sm md:flex lg:left-10"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => paginate(1)}
        className="absolute right-4 top-1/2 z-20 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-neon hover:text-neon hover:shadow-glow-sm md:flex lg:right-10"
      >
        <ArrowRight className="h-5 w-5" strokeWidth={1.6} />
      </button>

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-10 px-6 pb-40 pt-20 md:pb-32 lg:grid-cols-2 lg:gap-8 lg:px-28">
        {/* Watch */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:max-w-[640px]">
          <AnimatePresence custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              <WatchPlaceholder src={slide.image} alt={slide.alt} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Copy */}
        <div className="relative min-h-[380px] lg:pl-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slide.id}
              variants={textContainer}
              initial="enter"
              animate="center"
              exit="exit"
              aria-live="polite"
            >
              <motion.div variants={textItem} className="flex items-center gap-5">
                <span className="h-px w-14 bg-neon" />
                <span className="eyebrow text-neon">{slide.eyebrow}</span>
              </motion.div>

              <h1 className="mt-8 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tighter text-white sm:text-6xl xl:text-[5.5rem]">
                {slide.lines.map((line, i) => (
                  <motion.span key={line} variants={textItem} className="block">
                    {line}
                    {i === slide.lines.length - 1 && <span className="text-neon">.</span>}
                  </motion.span>
                ))}
              </h1>

              <motion.p variants={textItem} className="mt-8 max-w-md text-lg text-muted sm:text-xl">
                {slide.subtext}
              </motion.p>

              <motion.div variants={textItem} className="mt-10">
                <Link href="/shop" className="group inline-flex items-center gap-6">
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-neon text-white transition-all duration-300 group-hover:bg-neon group-hover:text-black group-hover:shadow-glow">
                    <ArrowRight
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white">
                    Discover
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination dots */}
      <div
        role="tablist"
        aria-label="Hero slides"
        className="absolute bottom-28 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 md:bottom-8"
      >
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-all duration-300",
              i === index
                ? "scale-110 bg-neon shadow-glow-sm"
                : "bg-white/35 hover:bg-white/70",
            )}
          />
        ))}
      </div>

      {/* Footer bar overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <Footer embedded />
      </div>
    </section>
  );
}
