"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface WatchPlaceholderProps {
  /** Path to a .webp in /public. If it is missing or fails to load, the placeholder stays. */
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

type LoadStatus = "idle" | "loaded" | "error";

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i * 6 * Math.PI) / 180;
  const major = i % 5 === 0;
  const outer = 94;
  const inner = major ? 84 : 89;
  return {
    key: i,
    major,
    x1: (100 + Math.sin(angle) * inner).toFixed(2),
    y1: (100 - Math.cos(angle) * inner).toFixed(2),
    x2: (100 + Math.sin(angle) * outer).toFixed(2),
    y2: (100 - Math.cos(angle) * outer).toFixed(2),
  };
});

export default function WatchPlaceholder({
  src,
  alt,
  className,
  imgClassName,
}: WatchPlaceholderProps) {
  const [status, setStatus] = useState<LoadStatus>("idle");
  const imgRef = useRef<HTMLImageElement>(null);

  // Handles images that finished (or failed) before React hydrated.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? "loaded" : "error");
    } else {
      setStatus("idle");
    }
  }, [src]);

  const showImage = Boolean(src) && status !== "error";
  const loaded = status === "loaded";

  return (
    <div className={cn("relative isolate flex items-center justify-center", className)}>
      {/* Placeholder layer */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700",
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <div className="relative aspect-square h-[82%] max-h-full rounded-full border border-line bg-[radial-gradient(circle_at_30%_25%,#2b2b2b_0%,#151515_52%,#0d0d0d_100%)] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,transparent_0deg,rgba(255,255,255,0.07)_60deg,transparent_120deg,rgba(255,255,255,0.05)_220deg,transparent_300deg)]" />

          <svg viewBox="0 0 200 200" fill="none" className="absolute inset-0 h-full w-full">
            <circle cx="100" cy="100" r="98" stroke="#292929" strokeWidth="1" />
            <circle cx="100" cy="100" r="74" stroke="#292929" strokeWidth="0.75" />
            <circle
              cx="100"
              cy="100"
              r="52"
              stroke="#222222"
              strokeWidth="0.75"
              strokeDasharray="2 4"
            />
            {TICKS.map((t) => (
              <line
                key={t.key}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.major ? "#4a4a4a" : "#2f2f2f"}
                strokeWidth={t.major ? 1.5 : 0.75}
                strokeLinecap="round"
              />
            ))}
            <line x1="100" y1="100" x2="100" y2="58" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round" />
            <line x1="100" y1="100" x2="132" y2="116" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="100" r="3.5" fill="#3a3a3a" />
          </svg>

          {/* Slow neon second hand */}
          <svg
            viewBox="0 0 200 200"
            fill="none"
            className="absolute inset-0 h-full w-full animate-spin-slow"
          >
            <line
              x1="100"
              y1="112"
              x2="100"
              y2="12"
              stroke="#A3E635"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-x-0 top-[26%] text-center">
            <span className="block font-display text-[clamp(8px,1.2vw,12px)] font-extrabold tracking-[0.3em] text-white/25">
              KGL
            </span>
            <span className="mt-0.5 block text-[7px] tracking-[0.4em] text-white/15">WATCHES</span>
          </div>
        </div>
      </div>

      {/* Real image layer (fades in once the .webp exists) */}
      {showImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "relative z-10 h-full w-full object-contain transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
