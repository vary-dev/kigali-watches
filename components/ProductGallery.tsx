"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ZoomIn } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import type { ProductBadge } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  src: string;
  alt: string;
  badge?: ProductBadge | null;
}

const ZOOM = 2.6;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export default function ProductGallery({ src, alt, badge }: ProductGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);

  // Raw pointer position (0–1 for the zoom origin, px for the lens ring)
  const rawOriginX = useMotionValue(0.5);
  const rawOriginY = useMotionValue(0.5);
  const rawLensX = useMotionValue(0);
  const rawLensY = useMotionValue(0);

  // Springs give the zoom its smooth, glidey feel
  const originX = useSpring(rawOriginX, { stiffness: 220, damping: 30, mass: 0.6 });
  const originY = useSpring(rawOriginY, { stiffness: 220, damping: 30, mass: 0.6 });
  const lensX = useSpring(rawLensX, { stiffness: 500, damping: 42 });
  const lensY = useSpring(rawLensY, { stiffness: 500, damping: 42 });
  const scale = useSpring(1, { stiffness: 170, damping: 24 });

  useEffect(() => {
    scale.set(zoomed ? ZOOM : 1);
  }, [zoomed, scale]);

  function updatePointer(event: ReactPointerEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clamp(event.clientX - rect.left, 0, rect.width);
    const y = clamp(event.clientY - rect.top, 0, rect.height);
    rawOriginX.set(x / rect.width);
    rawOriginY.set(y / rect.height);
    rawLensX.set(x);
    rawLensY.set(y);
  }

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    updatePointer(event);
    // Snap the lens to the cursor so it doesn't fly in from the corner
    lensX.jump(rawLensX.get());
    lensY.jump(rawLensY.get());
    setZoomed(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (zoomed) updatePointer(event);
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") setZoomed(false);
  }

  // Touch devices: tap to toggle zoom at the tapped point
  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") return;
    updatePointer(event);
    setZoomed((state) => !state);
  }

  // Keyboard: Enter / Space toggles zoom at the center
  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    rawOriginX.set(0.5);
    rawOriginY.set(0.5);
    setZoomed((state) => !state);
  }

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-pressed={zoomed}
      aria-label={`${alt}. Hover to zoom, or press Enter to toggle zoom.`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative aspect-square w-full touch-pan-y select-none overflow-hidden rounded-2xl border border-line bg-card",
        zoomed ? "cursor-crosshair" : "cursor-zoom-in",
      )}
    >
      {/* Zoomable layer */}
      <motion.div style={{ scale, originX, originY }} className="absolute inset-0 will-change-transform">
        <motion.div
          key={src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full p-4"
        >
          <ImagePlaceholder
            src={src}
            alt={alt}
            icon="watch"
            size="lg"
            caption={src.split("/").pop()}
            className="h-full w-full"
          />
        </motion.div>
      </motion.div>

      {/* Magnifier lens ring that follows the cursor */}
      <motion.div
        aria-hidden="true"
        style={{ x: lensX, y: lensY }}
        animate={{ opacity: zoomed ? 1 : 0, scale: zoomed ? 1 : 0.6 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute left-0 top-0 z-10 -ml-14 -mt-14 hidden h-28 w-28 rounded-full border border-neon/70 shadow-glow-sm md:block"
      />

      {/* Badge */}
      {badge && (
        <span
          className={cn(
            "pointer-events-none absolute left-5 top-5 z-20 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]",
            badge === "BEST SELLER" ? "bg-neon text-black" : "bg-white/10 text-white backdrop-blur-sm",
          )}
        >
          {badge}
        </span>
      )}

      {/* Hint */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: zoomed ? 0 : 1, y: zoomed ? 8 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute bottom-5 left-5 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md"
      >
        <ZoomIn className="h-3.5 w-3.5 text-neon" />
        <span className="hidden md:inline">Hover to zoom</span>
        <span className="md:hidden">Tap to zoom</span>
      </motion.div>
    </div>
  );
}
