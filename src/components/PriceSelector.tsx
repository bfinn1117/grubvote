"use client";

import { PRICE_LEVELS } from "@/lib/constants";

interface PriceSelectorProps {
  min: number;
  max: number;
  onChange: (min: number, max: number) => void;
}

export default function PriceSelector({
  min,
  max,
  onChange,
}: PriceSelectorProps) {
  return (
    <div className="space-y-3">
      {/* Min row */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-muted w-10">Min</span>
        <div className="flex gap-1">
          {PRICE_LEVELS.map((pl) => {
            const active = pl.value === min;
            return (
              <button
                key={`min-${pl.value}`}
                type="button"
                title={pl.description}
                onClick={() => {
                  const newMin = pl.value;
                  const newMax = max < newMin ? newMin : max;
                  onChange(newMin, newMax);
                }}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all
                  ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "bg-stone-100 text-text-muted hover:bg-stone-200"
                  }`}
              >
                {pl.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Max row */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-muted w-10">Max</span>
        <div className="flex gap-1">
          {PRICE_LEVELS.map((pl) => {
            const active = pl.value === max;
            return (
              <button
                key={`max-${pl.value}`}
                type="button"
                title={pl.description}
                onClick={() => {
                  const newMax = pl.value;
                  const newMin = min > newMax ? newMax : min;
                  onChange(newMin, newMax);
                }}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all
                  ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "bg-stone-100 text-text-muted hover:bg-stone-200"
                  }`}
              >
                {pl.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual range indicator */}
      <div className="flex gap-1 pt-1">
        {PRICE_LEVELS.map((pl) => {
          const inRange = pl.value >= min && pl.value <= max;
          return (
            <div
              key={`bar-${pl.value}`}
              className={`h-1.5 flex-1 rounded-full transition-colors
                ${inRange ? "bg-primary" : "bg-stone-200"}`}
            />
          );
        })}
      </div>
    </div>
  );
}
