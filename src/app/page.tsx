"use client";

import { useState, type FormEvent } from "react";
import CopyButton from "@/components/CopyButton";

export default function HomePage() {
  const [mealName, setMealName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [area, setArea] = useState("");
  const [loading, setLoading] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: mealName, date, time, area }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to create meal");
      }

      const data = await res.json();
      const link = `${window.location.origin}/meal/${data.code}`;
      setShareLink(link);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:py-20">
      {/* ── Hero ── */}
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Stop arguing about
          <br />
          <span className="text-primary">where to eat</span>
        </h1>
        <p className="text-lg text-text-muted max-w-md mx-auto">
          Create a meal, share the link, everyone votes.
          <br />
          We&apos;ll find the perfect match.
        </p>
      </div>

      {/* ── Success state ── */}
      {shareLink ? (
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm text-center space-y-4">
          <div className="text-4xl mb-2">🎉</div>
          <h2 className="text-xl font-bold">Your meal is ready!</h2>
          <p className="text-text-muted text-sm">
            Share this link with your friends so they can submit their
            preferences:
          </p>

          <div className="bg-stone-50 rounded-xl p-4 break-all text-sm font-mono text-primary-dark">
            {shareLink}
          </div>

          <CopyButton text={shareLink} />

          <div className="pt-4 border-t border-border">
            <button
              type="button"
              onClick={() => {
                setShareLink(null);
                setMealName("");
                setDate("");
                setTime("");
                setArea("");
              }}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              ← Create another meal
            </button>
          </div>
        </div>
      ) : (
        /* ── Create form ── */
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm space-y-5"
        >
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span aria-hidden>📝</span> Create a Meal
          </h2>

          {/* Meal name */}
          <div>
            <label
              htmlFor="mealName"
              className="block text-sm font-medium mb-1.5"
            >
              What&apos;s the occasion?
            </label>
            <input
              id="mealName"
              type="text"
              required
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              placeholder="e.g. Friday Night Dinner"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
            />
          </div>

          {/* Date & Time row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium mb-1.5"
              >
                Date
              </label>
              <input
                id="date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-sm font-medium mb-1.5"
              >
                Time
              </label>
              <input
                id="time"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
            </div>
          </div>

          {/* Area */}
          <div>
            <label htmlFor="area" className="block text-sm font-medium mb-1.5">
              Neighborhood / Area
            </label>
            <input
              id="area"
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Back Bay, Boston"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {loading ? "Creating…" : "Create Meal & Get Link 🔗"}
          </button>
        </form>
      )}

      {/* ── How it works ── */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[
          {
            emoji: "📝",
            title: "Create",
            desc: "Set up a meal with date, time, and neighborhood",
          },
          {
            emoji: "📤",
            title: "Share",
            desc: "Send the link to your friends",
          },
          {
            emoji: "🎯",
            title: "Match",
            desc: "Everyone votes, we find the best restaurant fit",
          },
        ].map((step) => (
          <div key={step.title}>
            <div className="text-3xl mb-2">{step.emoji}</div>
            <h3 className="font-semibold mb-1">{step.title}</h3>
            <p className="text-sm text-text-muted">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
