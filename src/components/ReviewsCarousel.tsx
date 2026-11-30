"use client";

// ReviewsCarousel.tsx — auto-advancing carousel of live Google reviews.
// Shows 6 at a time (two rows of three), pages through all reviews, and loops.
// Branding matches the rest of the site (AC cards, tan accents). Data is fetched
// server-side (Featurable) and passed in as props — this component is display-only.

import { useCallback, useEffect, useState } from "react";
import type { LiveReview } from "@/lib/featurable";
import { ReviewCard } from "./ReviewCard";

const PAGE_SIZE = 6;
const INTERVAL_MS = 6000;

export function ReviewsCarousel({ reviews }: { reviews: LiveReview[] }) {
  const pageCount = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next: number) => setPage(((next % pageCount) + pageCount) % pageCount),
    [pageCount]
  );

  // Auto-advance (respects reduced-motion + hover/focus pause).
  useEffect(() => {
    if (pageCount <= 1) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const t = setInterval(() => setPage((p) => (p + 1) % pageCount), INTERVAL_MS);
    return () => clearInterval(t);
  }, [pageCount, paused]);

  const start = page * PAGE_SIZE;
  const current = reviews.slice(start, start + PAGE_SIZE);
  // Pad the last page so the grid keeps its shape (wrap from the front).
  while (current.length < PAGE_SIZE && reviews.length > PAGE_SIZE) {
    current.push(reviews[current.length % reviews.length]);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* key on page → re-triggers the fade/rise reveal each advance */}
      <div
        key={page}
        className="reveal ac-grid-3"
        style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}
      >
        {current.map((r, i) => (
          <ReviewCard key={`${r.id}-${i}`} name={r.name} text={r.text} avatarUrl={r.avatarUrl} />
        ))}
      </div>

      {pageCount > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            marginTop: 44,
          }}
        >
          <button
            type="button"
            aria-label="Previous reviews"
            onClick={() => go(page - 1)}
            className="ac-slider-btn"
          >
            ‹
          </button>
          <div style={{ display: "flex", gap: 9 }}>
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review page ${i + 1}`}
                aria-current={i === page}
                onClick={() => go(i)}
                style={{
                  width: i === page ? 26 : 9,
                  height: 9,
                  border: 0,
                  padding: 0,
                  cursor: "pointer",
                  background: i === page ? "var(--ac-gold)" : "var(--ac-border)",
                  transition: "all 0.4s var(--ac-ease)",
                }}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next reviews"
            onClick={() => go(page + 1)}
            className="ac-slider-btn"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
