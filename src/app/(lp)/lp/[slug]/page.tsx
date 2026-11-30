import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, landingPageBySlug } from "@/lib/site";
import { cldOg } from "@/lib/cloudinary";
import { getReviews } from "@/lib/featurable";
import { ClassicLanding } from "./ClassicLanding";
import { ListicleLanding } from "./ListicleLanding";

// ───────────────────────────────────────────────────────────────────────────
// PPC landing page route (isolated under /lp/<slug>). Loads shared data (live
// reviews, DKI params) then dispatches to the right design:
//   • design: "listicle" → numbered "Top 5" design (lip-filler)
//   • otherwise          → classic treatment-blocks design (botox)
//
// Google Ads healthcare-policy isolation: NO links to the main site — only
// on-page conversion actions + the LP's own isolated Privacy/Terms routes.
//
// DYNAMIC KEYWORD INSERTION: the H1 adapts to a `?kw=` query param (the ad's
// keyword). Optional `?service=` / `?location=` override parts. The URL PATH
// stays stable (/lp/botox) so each URL is unique for ad tracking.
// ───────────────────────────────────────────────────────────────────────────

type Params = { slug: string };
type Search = { kw?: string | string[]; service?: string | string[]; location?: string | string[] };

export function generateStaticParams() {
  return LANDING_PAGES.map((l) => ({ slug: l.slug }));
}

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v)?.trim() || "";

// Light sanitizer for DKI text coming from a query param (defense-in-depth;
// React already escapes, but we cap length and strip control/markup chars).
function cleanKw(s: string): string {
  return s.replace(/[<>{}]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const lp = landingPageBySlug(slug);
  if (!lp) return {};
  const ogUrl = cldOg(lp.ogImg);
  const ogImages = [{ url: ogUrl, width: 1200, height: 630, alt: lp.title }];
  return {
    title: { absolute: lp.title },
    description: lp.description,
    // NOINDEX is also set on the (lp) layout, but on this dynamic route the
    // layout's robots metadata does not reliably merge into the page <head>, so
    // we set it explicitly here too. These PPC pages must never be indexed —
    // they'd cannibalize the main site's West Des Moines SEO.
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: { canonical: `/lp/${lp.slug}` },
    openGraph: { title: lp.title, description: lp.description, url: `/lp/${lp.slug}`, images: ogImages },
    twitter: { card: "summary_large_image", title: lp.title, description: lp.description, images: [ogUrl] },
  };
}

export default async function LandingPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Search>;
}) {
  // params, searchParams, and the reviews fetch are independent — run in parallel.
  const [{ slug }, sp, { reviews, totalCount, averageRating }] = await Promise.all([params, searchParams, getReviews()]);

  const lp = landingPageBySlug(slug);
  if (!lp) notFound();

  const location = cleanKw(first(sp.location)) || "West Des Moines, IA";
  // `?kw=` is the canonical DKI param; `?service=` is also accepted.
  const kw = cleanKw(first(sp.kw) || first(sp.service));

  const shared = { lp, reviews, totalCount, averageRating, kw, location };

  return lp.design === "listicle" ? <ListicleLanding {...shared} /> : <ClassicLanding {...shared} />;
}
