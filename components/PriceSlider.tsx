"use client";

import type { PriceRange } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface PriceSliderProps {
  min: number;
  max: number;
  step: number;
  value: PriceRange;
  onChange: (value: PriceRange) => void;
}

export default function PriceSlider({ min, max, step, value, onChange }: PriceSliderProps) {
  const span = max - min;
  const left = ((value[0] - min) / span) * 100;
  const right = ((value[1] - min) / span) * 100;

  return (
    <div>
      <div className="relative h-6">
        {/* Track (inset by half a thumb so fill aligns with thumb centers) */}
        <div className="absolute inset-x-[7px] top-1/2 h-1 -translate-y-1/2">
          <div className="absolute inset-0 rounded-full bg-white/10" />
          <div
            className="absolute inset-y-0 rounded-full bg-neon shadow-glow-sm"
            style={{ left: `${left}%`, width: `${Math.max(right - left, 0)}%` }}
          />
        </div>

        <input
          type="range"
          aria-label="Minimum price"
          className="dual-range"
          min={min}
          max={max}
          step={step}
          value={value[0]}
          onChange={(event) =>
            onChange([Math.min(Number(event.target.value), value[1] - step), value[1]])
          }
        />
        <input
          type="range"
          aria-label="Maximum price"
          className="dual-range"
          min={min}
          max={max}
          step={step}
          value={value[1]}
          onChange={(event) =>
            onChange([value[0], Math.max(Number(event.target.value), value[0] + step)])
          }
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>{formatPrice(value[0])}</span>
        <span>{formatPrice(value[1])}</span>
      </div>
    </div>
  );
}
