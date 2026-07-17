import { PRICE_LEVELS } from "@/lib/constants";

interface ResultsCardProps {
  cuisine: string;
  emoji?: string;
  score: number; // 0–100
  matchedNames: string[];
  priceMin: number;
  priceMax: number;
  area: string;
}

export default function ResultsCard({
  cuisine,
  emoji,
  score,
  matchedNames,
  priceMin,
  priceMax,
  area,
}: ResultsCardProps) {
  const minLabel = PRICE_LEVELS.find((p) => p.value === priceMin)?.label ?? "$";
  const maxLabel =
    PRICE_LEVELS.find((p) => p.value === priceMax)?.label ?? "$$$$";
  const priceRange = priceMin === priceMax ? minLabel : `${minLabel}–${maxLabel}`;

  const mapsQuery = encodeURIComponent(`${cuisine} restaurants in ${area}`);

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {emoji && (
            <span className="text-2xl" aria-hidden>
              {emoji}
            </span>
          )}
          <h3 className="font-semibold text-lg">{cuisine}</h3>
        </div>
        <span className="text-sm font-medium text-text-muted bg-stone-100 rounded-full px-2.5 py-0.5">
          {priceRange}
        </span>
      </div>

      {/* Score bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-sm mb-1">
          <span className="text-text-muted">Match</span>
          <span className="font-semibold text-primary-dark">{score}%</span>
        </div>
        <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full animate-bar"
            style={{
              width: `${score}%`,
              backgroundColor:
                score >= 70
                  ? "var(--color-success)"
                  : score >= 40
                    ? "var(--color-primary)"
                    : "#ef4444",
            }}
          />
        </div>
      </div>

      {/* Who matched */}
      <div className="mb-3">
        <p className="text-sm text-text-muted mb-1">
          {matchedNames.length === 1
            ? "1 person picked this"
            : `${matchedNames.length} people picked this`}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {matchedNames.map((name) => (
            <span
              key={name}
              className="inline-block text-xs bg-primary/10 text-primary-dark rounded-full px-2.5 py-0.5 font-medium"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Action */}
      <a
        href={`https://www.google.com/maps/search/${mapsQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
      >
        Find Restaurants
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </a>
    </div>
  );
}
