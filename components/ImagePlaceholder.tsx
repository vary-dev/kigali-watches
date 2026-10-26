"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Gem, Hourglass, MapPin, Sparkles, Watch } from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaceholderIcon = "watch" | "logo" | "map" | "history" | "lifestyle" | "building";

const ICONS = {
  watch: Watch,
  logo: Gem,
  map: MapPin,
  history: Hourglass,
  lifestyle: Sparkles,
  building: Building2,
} as const;

const SIZES = {
  sm: { gap: "gap-2", ring: "h-10 w-10", icon: "h-4 w-4", text: "text-[9px]" },
  md: { gap: "gap-3", ring: "h-14 w-14", icon: "h-6 w-6", text: "text-[10px]" },
  lg: { gap: "gap-4", ring: "h-20 w-20", icon: "h-9 w-9", text: "text-xs" },
} as const;

interface ImagePlaceholderProps {
  /** Path to a .png in /public. If it is missing or fails to load, the placeholder stays. */
  src?: string;
  alt: string;
  icon?: PlaceholderIcon;
  /** Small line under "Image Pending" (e.g. the expected file name). */
  caption?: string;
  fit?: "contain" | "cover";
  size?: keyof typeof SIZES;
  bordered?: boolean;
  className?: string;
  imgClassName?: string;
}

type LoadStatus = "idle" | "loaded" | "error";

export default function ImagePlaceholder({
  src,
  alt,
  icon = "watch",
  caption,
  fit = "contain",
  size = "md",
  bordered = false,
  className,
  imgClassName,
}: ImagePlaceholderProps) {
  const [status, setStatus] = useState<LoadStatus>("idle");
  const imgRef = useRef<HTMLImageElement>(null);
  const Icon = ICONS[icon];
  const s = SIZES[size];

  // Handles images that finished (or failed) before React hydrated.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) {
      setStatus("idle");
      return;
    }
    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? "loaded" : "error");
    } else {
      setStatus("idle");
    }
  }, [src]);

  const showImage = Boolean(src) && status !== "error";
  const loaded = status === "loaded";

  return (
    <div
      className={cn(
        "relative isolate flex items-center justify-center overflow-hidden rounded-xl bg-card",
        bordered && "border border-line",
        className,
      )}
    >
      {/* Placeholder layer */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500",
          s.gap,
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(163,230,53,0.07),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(#1c1c1c 1px, transparent 1px), linear-gradient(90deg, #1c1c1c 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <span
          className={cn(
            "relative flex items-center justify-center rounded-full border border-neon/25 bg-neon/5 text-neon/80",
            s.ring,
          )}
        >
          <Icon className={s.icon} strokeWidth={1.5} />
        </span>
        <span className={cn("relative font-semibold uppercase tracking-[0.3em] text-muted", s.text)}>
          Image Pending
        </span>
        {caption && (
          <span className="relative max-w-[90%] truncate text-[9px] tracking-wider text-white/30">
            {caption}
          </span>
        )}
      </div>

      {/* Real image layer (fades in once the .png exists) */}
      {src && showImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "relative z-10 h-full w-full transition-opacity duration-500",
            fit === "cover" ? "object-cover" : "object-contain",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
