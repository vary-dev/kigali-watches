"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const BASE =
  "flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300";

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={cn(
          BASE,
          "border-line text-white hover:border-neon hover:text-neon disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-white",
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
          className={cn(
            BASE,
            n === page
              ? "border-neon bg-neon text-black shadow-glow-sm"
              : "border-line text-white hover:border-neon hover:text-neon",
          )}
        >
          {n}
        </button>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className={cn(
          BASE,
          "border-line text-white hover:border-neon hover:text-neon disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-white",
        )}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
