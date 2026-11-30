// featurable.ts — server-side fetch of live Google Business Profile reviews
// via Featurable (https://featurable.com). The API key MUST stay server-side
// (Featurable forbids client fetch), so this module is import-only in Server
// Components / route handlers, never in "use client" files.
//
// Uses the v1 widget endpoint, which returns Google's native review shape plus
// live `totalReviewCount` / `averageRating`. Results are cached and revalidated
// so the site updates as Google updates, without hammering the API.

import "server-only";
import { REVIEWS as CURATED, NAP, type Review as CuratedReview } from "./site";

// Featurable's canonical API host. The legacy `featurable.com/api/v1` path now
// 308-redirects here; we call the final URL directly so a dropped redirect
// (which yields a non-2xx empty body → curated fallback → stale count) can't
// silently downgrade the live review count.
const API_BASE = "https://api.featurable.com/v1/widgets";

// Revalidate the reviews cache every 6 hours (GBP reviews change slowly).
const REVALIDATE_SECONDS = 60 * 60 * 6;

export type LiveReview = {
  id: string;
  name: string;
  avatarUrl: string | null;
  rating: number;
  text: string;
  /** ISO date string, or null. */
  date: string | null;
};

export type ReviewsData = {
  reviews: LiveReview[];
  /** Live total number of Google reviews. */
  totalCount: number;
  /** Live average star rating (e.g. 5). */
  averageRating: number;
  /** True when data came from Featurable; false when we fell back to curated. */
  isLive: boolean;
};

// ---- Featurable v1 payload types (only the fields we use) ----
type FeaturableReview = {
  reviewId?: string;
  reviewer?: { displayName?: string; profilePhotoUrl?: string | null };
  starRating?: number;
  comment?: string;
  createTime?: string;
};
type FeaturablePayload = {
  success?: boolean;
  reviews?: FeaturableReview[];
  totalReviewCount?: number;
  averageRating?: number;
  isExampleReviews?: boolean;
};

/** Curated fallback, normalized to the same shape (no fake avatars/counts). */
function curatedFallback(): ReviewsData {
  return {
    reviews: CURATED.map((r: CuratedReview, i) => ({
      id: `curated-${i}`,
      name: r.name,
      avatarUrl: null,
      rating: 5,
      text: r.text,
      date: null,
    })),
    totalCount: NAP.reviewCount,
    averageRating: NAP.rating,
    isLive: false,
  };
}

function normalize(payload: FeaturablePayload): ReviewsData | null {
  if (!payload?.success || payload.isExampleReviews) return null;
  const raw = Array.isArray(payload.reviews) ? payload.reviews : [];

  const reviews: LiveReview[] = raw
    .map((r) => ({
      id: r.reviewId ?? "",
      name: r.reviewer?.displayName?.trim() || "Google reviewer",
      avatarUrl: r.reviewer?.profilePhotoUrl ?? null,
      rating: typeof r.starRating === "number" ? r.starRating : 5,
      text: (r.comment ?? "").trim(),
      date: r.createTime ?? null,
    }))
    // Only keep reviews that actually have text to display.
    .filter((r) => r.text.length > 0);

  if (reviews.length === 0) return null;

  return {
    reviews,
    totalCount:
      typeof payload.totalReviewCount === "number"
        ? payload.totalReviewCount
        : reviews.length,
    averageRating:
      typeof payload.averageRating === "number" && payload.averageRating > 0
        ? payload.averageRating
        : 5,
    isLive: true,
  };
}

/**
 * Fetch live reviews from Featurable. Always resolves — on any failure
 * (missing env, network error, example data, empty), returns the curated
 * fallback so the site never breaks or shows placeholder text.
 */
export async function getReviews(): Promise<ReviewsData> {
  const key = process.env.FEATURABLE_API_KEY;
  const widgetId = process.env.FEATURABLE_WIDGET_ID;
  if (!key || !widgetId) return curatedFallback();

  try {
    const res = await fetch(`${API_BASE}/${widgetId}`, {
      headers: { accept: "application/json", "X-API-Key": key },
      next: { revalidate: REVALIDATE_SECONDS, tags: ["featurable-reviews"] },
    });
    if (!res.ok) return curatedFallback();
    const payload = (await res.json()) as FeaturablePayload;
    return normalize(payload) ?? curatedFallback();
  } catch {
    return curatedFallback();
  }
}

/**
 * Just the aggregate numbers (live count + rating), for the many small
 * "5.0 ★ · NNN reviews" spots. Shares the same cached fetch as getReviews().
 */
export async function getReviewStats(): Promise<{ totalCount: number; averageRating: number; isLive: boolean }> {
  const { totalCount, averageRating, isLive } = await getReviews();
  return { totalCount, averageRating, isLive };
}
