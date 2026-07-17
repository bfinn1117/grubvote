"use client";

import { useEffect, useState, useCallback, type FormEvent } from "react";
import { useParams } from "next/navigation";
import { CUISINES, DIETARY_OPTIONS } from "@/lib/constants";
import CuisineGrid from "@/components/CuisineGrid";
import PriceSelector from "@/components/PriceSelector";
import CopyButton from "@/components/CopyButton";
import ResultsCard from "@/components/ResultsCard";

/* ── Types ── */

interface Meal {
  id: string;
  code: string;
  name: string;
  date: string;
  time: string;
  area: string;
}

interface Participant {
  name: string;
  cuisines: string[];
  dietary: string[];
  price_min: number;
  price_max: number;
}

interface MatchResult {
  cuisine_id: string;
  cuisine_label: string;
  emoji: string;
  score: number;
  matched_by: string[];
  price_min: number;
  price_max: number;
}

/* ── Page ── */

export default function MealPage() {
  const params = useParams<{ code: string }>();
  const code = params.code;

  const [meal, setMeal] = useState<Meal | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loadingMeal, setLoadingMeal] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // form state
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [selectedCuisines, setSelectedCuisines] = useState<Set<string>>(
    new Set(),
  );
  const [dietary, setDietary] = useState<Set<string>>(new Set());
  const [priceMin, setPriceMin] = useState(1);
  const [priceMax, setPriceMax] = useState(3);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // results state
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const [loadingResults, setLoadingResults] = useState(false);

  /* ── Fetch meal on mount ── */
  const fetchMeal = useCallback(async () => {
    try {
      const res = await fetch(`/api/meals/${code}`);
      if (!res.ok) throw new Error("Meal not found");
      const data = await res.json();
      setMeal(data.meal);
      setParticipants(data.participants ?? []);
    } catch {
      setFetchError("Could not load this meal. Check the link and try again.");
    } finally {
      setLoadingMeal(false);
    }
  }, [code]);

  useEffect(() => {
    fetchMeal();
  }, [fetchMeal]);

  /* ── Toggle helpers ── */
  function toggleCuisine(id: string) {
    setSelectedCuisines((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleDietary(id: string) {
    setDietary((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  /* ── Submit preferences ── */
  async function handleJoin(e: FormEvent) {
    e.preventDefault();
    if (selectedCuisines.size === 0) {
      setFormError("Pick at least one cuisine!");
      return;
    }
    setFormError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/meals/${code}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          cuisines: [...selectedCuisines],
          dietary: [...dietary],
          price_min: priceMin,
          price_max: priceMax,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to join");
      }

      setSubmitted(true);
      // refresh participants
      fetchMeal();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  /* ── Get results ── */
  async function handleGetResults() {
    setLoadingResults(true);
    try {
      const res = await fetch(`/api/meals/${code}/results`);
      if (!res.ok) throw new Error("Failed to get results");
      const data = await res.json();
      setResults(data.results);
    } catch {
      // silently fail for now
    } finally {
      setLoadingResults(false);
    }
  }

  /* ── Format helpers ── */
  function formatDate(dateStr: string) {
    try {
      return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  }

  function formatTime(timeStr: string) {
    try {
      const [h, m] = timeStr.split(":").map(Number);
      const d = new Date();
      d.setHours(h, m);
      return d.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return timeStr;
    }
  }

  const shareLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/meal/${code}`
      : "";

  /* ── Loading / error states ── */
  if (loadingMeal) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-3">
          <div className="text-4xl animate-bounce">🍽️</div>
          <p className="text-text-muted">Loading meal…</p>
        </div>
      </div>
    );
  }

  if (fetchError || !meal) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-3 max-w-sm">
          <div className="text-4xl">😕</div>
          <h2 className="text-xl font-bold">Meal not found</h2>
          <p className="text-text-muted text-sm">
            {fetchError || "This meal link doesn't seem to exist."}
          </p>
        </div>
      </div>
    );
  }

  /* ── Main render ── */
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12 space-y-8">
      {/* ── Meal header ── */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">{meal.name}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            📅 {formatDate(meal.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            🕐 {formatTime(meal.time)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            📍 {meal.area}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-sm text-text-muted">
            {participants.length === 0
              ? "No one has joined yet"
              : `${participants.length} ${participants.length === 1 ? "person" : "people"} joined`}
          </span>
          <CopyButton text={shareLink} label="Share" className="text-xs" />
        </div>
      </div>

      {/* ── Preference form (before submitting) ── */}
      {!submitted ? (
        <form
          onSubmit={handleJoin}
          className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm space-y-6"
        >
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span aria-hidden>🙋</span> Join this meal
          </h2>

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-1.5"
            >
              Your name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
            />
          </div>

          {/* Cuisines */}
          <div>
            <label className="block text-sm font-medium mb-2">
              What are you in the mood for?{" "}
              <span className="text-text-muted font-normal">
                (pick as many as you like)
              </span>
            </label>
            <CuisineGrid
              cuisines={CUISINES}
              selected={selectedCuisines}
              onToggle={toggleCuisine}
            />
          </div>

          {/* Dietary */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Any dietary needs?{" "}
              <span className="text-text-muted font-normal">(optional)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map((d) => {
                const active = dietary.has(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDietary(d.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all
                      ${
                        active
                          ? "bg-primary/10 border-2 border-primary text-primary-dark"
                          : "bg-stone-100 border-2 border-transparent text-text-muted hover:border-stone-200"
                      }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price range */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Price range
            </label>
            <PriceSelector
              min={priceMin}
              max={priceMax}
              onChange={(min, max) => {
                setPriceMin(min);
                setPriceMax(max);
              }}
            />
          </div>

          {/* Error */}
          {formError && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
              {formError}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {submitting ? "Submitting…" : "Submit My Preferences 🎯"}
          </button>
        </form>
      ) : (
        /* ── Post-submit view ── */
        <div className="space-y-6">
          {/* Confirmation */}
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm text-center space-y-2">
            <div className="text-3xl">✅</div>
            <h2 className="text-lg font-bold">You&apos;re in!</h2>
            <p className="text-sm text-text-muted">
              Your preferences have been saved. Share the link to get more
              friends to join!
            </p>
          </div>

          {/* Participants */}
          {participants.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <span aria-hidden>👥</span> Who&apos;s in
              </h2>
              <div className="space-y-3">
                {participants.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-start gap-3 text-sm border-b border-border last:border-0 pb-3 last:pb-0"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary-dark font-bold text-xs shrink-0">
                      {p.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-text-muted text-xs mt-0.5">
                        {p.cuisines
                          .map((cId) => {
                            const c = CUISINES.find((x) => x.id === cId);
                            return c ? `${c.emoji} ${c.label}` : cId;
                          })
                          .join(", ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results section */}
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span aria-hidden>🎯</span> Results
            </h2>

            {results === null ? (
              <div className="text-center py-4 space-y-3">
                <p className="text-sm text-text-muted">
                  {participants.length < 2
                    ? "Waiting for at least 2 people to join before showing results…"
                    : "Ready to see what everyone agrees on?"}
                </p>
                <button
                  type="button"
                  onClick={handleGetResults}
                  disabled={loadingResults || participants.length < 2}
                  className="rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  {loadingResults ? "Calculating…" : "See Results 🏆"}
                </button>
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-6 space-y-2">
                <div className="text-3xl">😬</div>
                <p className="font-medium">No strong matches yet</p>
                <p className="text-sm text-text-muted">
                  Try inviting more friends or broadening your preferences!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Top matches */}
                {results
                  .filter((r) => r.score >= 50)
                  .map((r) => (
                    <ResultsCard
                      key={r.cuisine_id}
                      cuisine={r.cuisine_label}
                      emoji={r.emoji}
                      score={r.score}
                      matchedNames={r.matched_by}
                      priceMin={r.price_min}
                      priceMax={r.price_max}
                      area={meal.area}
                    />
                  ))}

                {/* Best compromises (lower scores) */}
                {results.some((r) => r.score < 50 && r.score > 0) && (
                  <div className="pt-4 border-t border-border">
                    <h3 className="text-sm font-semibold text-text-muted mb-2 flex items-center gap-1.5">
                      <span aria-hidden>🤝</span> Best compromises
                    </h3>
                    <p className="text-xs text-text-muted mb-3">
                      Not everyone&apos;s top pick, but could work for the
                      group:
                    </p>
                    <div className="space-y-3">
                      {results
                        .filter((r) => r.score < 50 && r.score > 0)
                        .map((r) => (
                          <ResultsCard
                            key={r.cuisine_id}
                            cuisine={r.cuisine_label}
                            emoji={r.emoji}
                            score={r.score}
                            matchedNames={r.matched_by}
                            priceMin={r.price_min}
                            priceMax={r.price_max}
                            area={meal.area}
                          />
                        ))}
                    </div>
                  </div>
                )}

                {/* Refresh */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={handleGetResults}
                    className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
                  >
                    ↻ Refresh results
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Share again */}
          <div className="text-center space-y-2">
            <p className="text-sm text-text-muted">
              Invite more friends to improve the match:
            </p>
            <CopyButton text={shareLink} />
          </div>
        </div>
      )}
    </div>
  );
}
