"use client";

import type { CuisineOption } from "@/lib/constants";

interface CuisineGridProps {
  cuisines: CuisineOption[];
  selected: Set<string>;
  onToggle: (id: string) => void;
}

export default function CuisineGrid({
  cuisines,
  selected,
  onToggle,
}: CuisineGridProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
      {cuisines.map((c) => {
        const isSelected = selected.has(c.id);
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onToggle(c.id)}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-sm font-medium transition-all
              ${
                isSelected
                  ? "bg-primary/10 border-2 border-primary shadow-sm scale-[1.03]"
                  : "bg-surface border-2 border-transparent hover:border-stone-200 hover:shadow-sm"
              }`}
          >
            <span className="text-2xl" role="img" aria-label={c.label}>
              {c.emoji}
            </span>
            <span
              className={`leading-tight ${isSelected ? "text-primary-dark" : "text-text-muted"}`}
            >
              {c.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
