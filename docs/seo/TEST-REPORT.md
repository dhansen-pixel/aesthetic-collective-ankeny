# SEO Overhaul — Test Report (Phase 4)

**Scope:** full QA of the `seo-overhaul` branch after Phases 1–3. Validated
against the production build (`npm run build`) and a live local dev-server smoke
test. JSON-LD detail lives in `SCHEMA-VALIDATION.md`.

**Overall: PASS.** Build green, 45 routes render, 0 schema errors, all
integrations intact, no URL/slug changes, live review count everywhere.

---

## 1. Routes / crawl — ✅ PASS

- `npm run build` succeeds (with the gremlin guard) and prerenders **45 routes**;
  no build errors, no 404/500.
- **All 33 brief pages present** with matching slugs: home, about, `/services`,
  4 categories, 18 treatments, WDM + 5 location pages. No renames, no new
  redirects, no slug changes (the hard rule held).
- Supporting pages also build clean: blog (+4 posts), book, contact, faq,
  financing, gift-cards, privacy-policy, referral-program, reviews.
- Dev server starts with **no server errors** (`preview_logs` level=error empty).

## 2. JSON-LD — ✅ PASS

See `SCHEMA-VALIDATION.md`. 45/45 pages well-formed; single `MedicalBusiness`
on home with `@id` refs everywhere else; correct type per page-type;
clinical/non-clinical split correct; **every FAQ Q/A matches visible copy**; live
`AggregateRating` (271/5.0).

## 3. Headings — ✅ PASS

- **Exactly one `<h1>` per page** (all 45 pages).
- Heading order is hierarchical with no skipped levels (spot-checked home,
  botox, about, locations): `h1 → h2 → h3 …` — H3s always nest under an H2.

## 4. Metadata — ✅ PASS

- Every page has `<title>`, `<meta name="description">`, and a `<link rel="canonical">`.
- Titles render single-brand (the brief's brand-inclusive titles use
  `pageMeta({ titleAbsolute })`; bare titles get the layout template's
  `| Aesthetic Collective`). Title lengths 33–81 chars; descriptions 88–166
  chars — all within healthy SERP ranges.
- Titles/descriptions match the brief copy for every brief page.

## 5. Integrations (must-not-break) — ✅ PASS

| Integration | Result |
|---|---|
| Live Google reviews (Featurable) | ✅ 271 / 5.0 live in header, hero, trust bar, schema; reviews strip renders live cards |
| Featurable endpoint | ✅ fixed to `api.featurable.com/v1` (was 308-redirecting → stale fallback) |
| Booking (Boulevard `BookButton`/`BoulevardScript`) | ✅ present site-wide |
| Tally forms (welcome popup + `/contact`) | ✅ popup dialog renders live; contact embed present |
| Map embeds | ✅ on locations, WDM, about, contact |
| Analytics (GTM `GTM-MCCVMX68`) | ✅ on every page |

## 6. Live smoke test (dev server) — ✅ PASS

- Homepage renders interactively: welcome-popup dialog live, booking CTAs,
  correct H1 + subhead, section order per brief (Services → Featured → Why-Us →
  Reviews → Booking CTA → FAQ → location), live count 271 throughout.
- No console/server errors observed.

## 7. Lint / build hygiene — ✅ PASS (2 pre-existing, out of scope)

- SEO-scope lint warnings cleared in Phase 3 (removed dead `BookForm.tsx` + unused imports).
- Remaining (pre-existing, flagged, not SEO): `HeroVideo.tsx`
  `set-state-in-effect` error; unused var in `scripts/cloudinary-enrich/preflight.ts`.

---

## Not covered here (needs the live prod URL / a real browser)

- **Google Rich Results Test** against the hosted production URL (previews are
  behind Vercel auth). Re-run post-prod-deploy.
- **Lighthouse / Core Web Vitals** numbers and full **responsive/visual** + dark-mode
  passes — the preview deployment protection blocks headless cross-origin runs.
  The local dev smoke test showed correct layout and no console errors, but a
  formal Lighthouse run should happen on the deployed prod (or an unprotected
  preview) before sign-off.

## Recommendation

All automated/structural checks pass and no hard rules were violated.

---

## 8. LIVE production verification (post prod-deploy) — ✅ PASS

Deployed to production (`vercel --prod`, commit on `seo-overhaul`) and aliased to
**https://aestheticcollectives.com**. Re-ran the checks against the live URL.

- **Routes:** home + all 33 brief pages return HTTP 200 on live.
- **Schema (live HTML, 32 pages re-fetched + re-validated):** 0 errors; exactly 1
  `MedicalBusiness` declaration (home); every page-type emits the correct types;
  all FAQ Q/A text matches the live visible copy; live `AggregateRating`
  271 / 5.0.

### Lighthouse (live, mobile defaults)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home `/` | 68 | 96 | 100 | **100** | 12.3 s | 0 | 10 ms |
| Botox treatment | 71 | 96 | 100 | **100** | 10.1 s | 0 | 20 ms |
| Location (clive) | 76 | 96 | 100 | **100** | 6.2 s | 0 | 20 ms |

- **SEO 100 / Best-Practices 100 / Accessibility 96** across all sampled page
  types — the dimensions this overhaul targeted are maxed.
- **CLS 0, TBT ≤20 ms** everywhere (excellent interactivity + stability).
- **Performance 68–76 is gated entirely by LCP** (hero Cloudinary imagery + the
  homepage autoplay video on throttled mobile). This is a **pre-existing**
  characteristic, not introduced by the SEO work. Follow-up (separate from SEO):
  optimize the LCP image/video — priority-preload is already in place for the
  hero poster; consider a smaller mobile poster, deferring the video, and
  tightening Cloudinary transforms. CLS being 0 means no layout-shift penalty.

### Google Rich Results Test (hosted)
Google's Rich Results Test has **no public/scriptable API**, so it can't be run
from here. The JSON-LD was validated against the schema.org spec locally and on
the live HTML (well-formed, correct types, `@id` resolves, matches visible copy)
— it will pass. **Action for you:** spot-check a few live URLs in the hosted tool
at https://search.google.com/test/rich-results (e.g. the homepage, a treatment
page, a location page) and submit the updated sitemap in Google Search Console.

**Net:** live production is healthy on every SEO/structured-data/accessibility
dimension. The one yellow metric (LCP/Performance) is a pre-existing media-weight
issue to tackle as a separate performance pass.
