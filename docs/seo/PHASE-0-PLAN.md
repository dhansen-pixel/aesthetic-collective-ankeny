# SEO Overhaul — Phase 0 Plan (Audit & Plan, no code)

**Branch:** `seo-overhaul` · **Source of truth:** the brief (`docs/seo/BRIEF.extracted.md`, extracted from `aestheticcollectives.com (2).docx`).
**Status:** Phase 0 complete — awaiting your approval before any code (Phase 1).

This document is the reviewable artifact for Phase 0. It covers: the headline findings, the per-page change list, the schema component design, the repo-cleanup list, the locked decisions, and the open questions I still need from you.

---

## 0. Headline findings (the good news)

- **All 33 brief pages already have matching routes.** Nothing in the brief requires a new URL, rename, or redirect. The hard "no URL changes" rule is satisfied by default.
- **Every service slug (18) and location slug (6) in the brief matches `site.ts` exactly.** No slug conflicts.
- **NAP / hours / geo are already correct** in `site.ts` and match the brief (6750 Westown Parkway Ste 110, WDM IA 50266; (515) 220-1838; M–F 9–5, Sat 9–2, Sun by appt; geo 41.5944906, -93.8029454).
- **No `/lp/*` landing pages exist in this repo.** (Those are in the Plano repo.) → Your two hard landing-page rules — *no risky terms on landing pages* and *landing pages must not link to the main site* — have **nothing to protect in this repo**. I'll honor them if landing pages are ever added here, but they don't constrain this work.
- This is therefore a **content + JSON-LD overhaul on a stable URL structure**, not a restructure. Low structural risk.

---

## 1. Locked decisions (from you)

1. **PRF / Forever Clear BBL / TRL laser → follow the brief exactly** on the main site. Hard rule: these risky terms must **never** appear on any `/lp/*` landing page, and landing pages must never link to the main site. (No landing pages in this repo, so this is a guardrail for the future, not a task here.)
2. **Review count → live/dynamic.** Keep pulling rating + count from Featurable everywhere (visible copy AND schema `AggregateRating`). Ignore the brief's hardcoded "268+". Never hardcode. This also satisfies the "live reviews must not break" rule.
3. **Per-treatment content → data-driven in `site.ts`.** Extend the `SERVICES`/`CATEGORIES` data model with the brief's fields and render through the existing dynamic `[category]/[service]` template. One template, typed data, easy to diff.

---

## 2. The render & data architecture (what we're building on)

- **Routing:** App Router. Service tiers are **dynamic templates**, not per-page files:
  - `/services/[category]/page.tsx` (filters `SERVICES` by `cat`) — 4 categories
  - `/services/[category]/[service]/page.tsx` (`SERVICE_BY_SLUG`) — 18 services
  - `/locations/[suburb]/page.tsx` — 6 locations
  - Static: `/`, `/about`, `/services`, `/west-des-moines-med-spa`
  - All use `generateStaticParams()` + `generateMetadata()` (category/service/location) or static `metadata` (home/about/services). Good — we'll extend, not replace.
- **Data layer:** `src/lib/site.ts` is the single content source (NAP, CATEGORIES, SERVICES, LOCATIONS, FAQS, TEAM, REVIEWS fallback). Service objects today have: `slug, cat, name, kw, img, tagline, overview, benefits[], expect[], faqs[], related[]`.
- **Schema:** `src/lib/schema.ts` generators + a `JsonLd` component. Today emits: Organization + WebSite (layout), MedicalBusiness (every page), MedicalProcedure (service pages), FAQPage (home/category/service), BreadcrumbList (most pages).
- **Live reviews:** `src/lib/featurable.ts` → `getReviews()` / `getReviewStats()` (server-side, 6h ISR, falls back to curated `REVIEWS` + `NAP.reviewCount`). Rendered by `ReviewsStrip` / `TrustBar`. **This is the thing we must not break.**

---

## 3. Per-page change list

Legend: **M** = metadata, **H** = headings/H1-H3, **C** = body copy, **F** = FAQ (content + FAQPage schema), **S** = schema (non-FAQ), **L** = internal links, **MOVE** = section reorder.

### Core

| Page | Changes |
|---|---|
| `/` (home) | **M** title → "Botox & Med Spa in West Des Moines, IA \| Aesthetic Collective"; desc per brief. **H** confirm single H1 "Botox & Med Spa Treatments in West Des Moines, IA" + H3 subhead. **C** rewrite Why-Us copy + pull-quote (Dr. Hansen); update services-grid blurbs (brief reorders/relabels the 4 cards — note the brief's card labels mismatch their descriptions; I'll map to the correct 4 categories). **F** expand homepage FAQ from 4 → **all 10** brief FAQs, with FAQPage schema matching visible copy. **MOVE** brief says: move the **reviews "What Our Patients Say"** section up (after Why-Us), move the **booking CTA** section, keep map/location section. **S** add **Physician** (Dr. Hansen) + ensure **AggregateRating** (live values) nested in MedicalBusiness. **L** FAQ links → injectables, laser, functional-medicine, financing, booking, location section. Optional Instagram feed (flag). |
| `/about` | **M** title/desc per brief. **H** H1 "About Aesthetic Collective \| Botox & Med Spa in West Des Moines, IA", "Our Story", "Meet Our Team", "Our Commitment to Safety", "Book a Visit". **C** rewrite Story + Safety copy per brief. Keep team slideshow **as-is**. **S** add **Person** schema per team member (11) with `worksFor` @id → MedicalBusiness; add **BreadcrumbList**. Map embed (already present). |
| `/services` | **M** title/desc per brief. **H** H1 "Botox & Med Spa Services in West Des Moines, IA" + 4 category H2s with brief blurbs + per-treatment H3 cards. **C** category intros per brief. **F** add the **6 FAQs** the brief specifies (currently none) + FAQPage schema. **S** add **Service** (×4, one per category) referencing MedicalBusiness @id; BreadcrumbList. **L** category CTAs. |

### Injectables (category + 5 treatments)

| Page | Changes |
|---|---|
| `/services/injectables` | **M** desc → brief's keyword-rich version (currently uses short category blurb). **C** add "Injectable Treatments at Aesthetic Collective" intro + "Why Choose" + the 5 treatment cards. **F** 5 FAQs per brief. **S** **Service** per treatment in category + BreadcrumbList. |
| `…/botox-dysport-xeomin` | Already good match. **C** add full body: "What Are…", per-product H3s (Botox/Dysport/Xeomin/Daxxify), treatment areas, benefits list, "What to Expect" 4 steps, "Why Choose", Pricing. **F** 5 FAQs. **S** MedicalProcedure (clinical) + BreadcrumbList. |
| `…/dermal-fillers` | **C** full body per brief (areas, biostimulators, what-to-expect, why-choose, pricing). **F** 5 FAQs. **S** MedicalProcedure + Breadcrumb. |
| `…/lip-filler` | **C/F/S** per brief. |
| `…/rejuvenation-therapies` | **C/F/S** per brief. ⚠️ contains regenerative/PRF-adjacent language — per decision, follow brief on main site. |
| `…/hair-restoration` | **C/F/S** per brief. ⚠️ brief uses "PRF-based" — follow brief. |

### Laser & Skin Resurfacing (category + 7 treatments)

| Page | Changes |
|---|---|
| `/services/laser-treatments` | **M** desc per brief. **C** category intro + 7 treatment cards. **F/S** per brief. |
| `…/bbl-photofacial` | **C** full body (What Is, conditions, what-to-expect, why-choose, pricing) + **F** 6 FAQs + **S** MedicalProcedure. |
| `…/moxi-laser` | Same pattern (incl. "Moxi vs Halo" FAQ). |
| `…/halo-laser` | Same pattern. |
| `…/laser-genesis` | Same pattern. |
| `…/laser-hair-removal` | Same pattern. |
| `…/laser-peels` | H1 "Micro & Nano Laser Peel…". Same pattern. |
| `…/vein-removal` | H1 "Leg & Facial Vein Laser…". Same pattern. |

### Skincare / Facials (category + 5 treatments)

| Page | Changes |
|---|---|
| `/services/skincare` | **M** desc per brief. **C** intro + 5 cards. **F/S** per brief. |
| `…/custom-facials` | **C/F** per brief. **S** → brief says **Service** (not MedicalProcedure) for facials. |
| `…/diamond-glow-facial` | **C/F** per brief. **S** → **Service**. |
| `…/microneedling` | **C/F** per brief. **S** MedicalProcedure (clinical). |
| `…/medical-microneedling` | **C/F** per brief (VAMP/PDRN infusion). **S** MedicalProcedure. |
| `…/dermaplaning` | **C/F** per brief. **S** → **Service**. |

### Functional Medicine (category + 2)

| Page | Changes |
|---|---|
| `/services/functional-medicine` | **M** desc per brief. **C** intro + 2 cards. **F/S** per brief. |
| `…/hormone-therapy` | **C/F** per brief. **S** MedicalProcedure. |
| `…/weight-loss` | **C/F** per brief. **S** MedicalProcedure. |

### Location landers

| Page | Changes |
|---|---|
| `/west-des-moines-med-spa` | **C** expand to brief's "Why Choose" + FAQ (currently minimal). **M** title already matches. **S** MedicalBusiness (location) + Breadcrumb. |
| `/locations/{clive,waukee,urbandale,johnston,ankeny}` | **M/C/F** per brief (each has Why-Choose, Popular-Treatments, 4 FAQs). These pages were already deepened in a prior task — I'll reconcile the existing local content with the brief's exact copy (brief wins where they differ). **S** location MedicalBusiness + Breadcrumb. |

---

## 4. Schema component design (Phase 1 foundation)

Goal (from the brief's Schema Guide): **define the business once, reference by `@id` everywhere; all schema text matches visible copy.**

Plan for `src/lib/schema.ts` (typed, reusable):

- **`MEDBIZ_ID = ${SITE_URL}/#medspa`** — the canonical MedicalBusiness `@id`.
- `medicalBusinessEntity()` — the full MedicalBusiness object (NAP, geo, hours, priceRange, areaServed, `sameAs`, **`aggregateRating` from live Featurable values**, nested `review[]` from the embedded homepage reviews). Emitted **once on the homepage**.
- Everywhere else: emit a **stub reference** `{ "@id": MEDBIZ_ID }` for `provider` / `worksFor` / `about`, instead of re-declaring the business.
- `medicalProcedure(service)` / `service(service)` — pick type by service category (clinical → MedicalProcedure; facials/dermaplaning/diamond-glow → Service), `provider: { @id }`, name/description from visible copy, `url`, `areaServed`.
- `faqPage(faqs)` — Q/acceptedAnswer; **text pulled from the same data the page renders** (single source → guaranteed match).
- `person(member)` — per team member; `worksFor: { @id }`, `hasCredential`/`honorificSuffix`, `jobTitle`, `description` from bio.
- `physician(drHansen)` — Dr. Hansen as Physician (or Person w/ medicalSpecialty if Physician won't validate cleanly), reusable `@id` so homepage + about reference the same entity.
- `breadcrumb(trail)` — every page except home.
- `JsonLd` component stays; pages compose one combined block.

**Validation:** every page's JSON-LD checked against Google Rich Results Test in Phase 4 (via the testing sub-agent), confirming well-formed + `@id` resolves + matches visible copy.

---

## 5. Repo cleanup list (Phase 3 — SEPARATE PR)

- **Dead code:** `src/components/BookForm.tsx` — confirmed only self-referential (unused since the Tally swap). Remove.
- **Schema duplication:** `medicalBusiness` currently fully re-declared on every page → switch to single homepage entity + `@id` refs (this is also a Phase 1 content goal, but the cleanup is consolidating call sites).
- **Filesystem gremlin:** recurring stray `* 2.tsx` / extension-stripped files (`layout`, `Header`). Already cleaned at Phase 0 start; add a guard note to CLAUDE.md.
- **Type/lint:** `breadcrumbSchema` Crumb `href` optionality; `SITE_URL` hardcoded; no typed Review output. Tidy.
- **Possible orphans to review (not auto-remove):** `/faq` and `/reviews` standalone pages overlap with homepage sections — confirm intent before touching (out of brief scope; flag only).

All cleanup in clearly-labeled commits, separate from content/schema, so you can review each independently.

---

## 6. Open questions / data I need from you

**ANSWERED (2026-06-30, before Phase 2):**
- **Q1 Homepage service-card labels → AUTO-CORRECT.** Map each of the 4 cards to its correct category by its description; use the real category names. (Fixes the brief's copy-paste slip.)
- **Q2 "268+" review count → LIVE number.** Render the real Featurable count in the hero (and everywhere). Confirms D2. Never hardcode 268.
- **Q3 Team bios → EXISTING bios in `site.ts` are FINAL.** Generate `Person` schema directly from them; no updated bios coming.
- **Q6 Hormone "$249/month" → KEEP PRICE-FREE.** Stay consistent with the sitewide price scrub; phrase hormone pricing as personalized/at-consultation, omit the $249 figure even though the brief's FAQ shows it.

**Still open (ask when reached):** Q4 Instagram feed (default: skip), Q5 Maps/hours (default: existing are fine), Q7 Forever-Clear BBL / TRL laser with no pages (default per "follow the brief": list as plain text, no link).

Original list (don't block Phase 1; needed before the related Phase 2 pages):

1. **Homepage services-grid labels (brief inconsistency).** In the brief, the 4 homepage service cards have **labels that don't match their descriptions** (e.g. a card labeled "Facials & Skin Treatments" describes hormone therapy/weight loss; one labeled "Functional Medicine" describes facials). I'll map each card to the **correct** category by its description and use the real category names — flagging it here so you know I'm correcting an apparent copy-paste slip in the brief, not following it literally. **OK to auto-correct, or do you want to hand-fix the 4 card labels?**
2. **"268+" review count** — confirmed we keep it **live**. But the brief's *visible* hero line is literally "5.0 from 268+ Google reviews." Live count is ~262. I'll render the **live** number (e.g. "5.0 from 262+ reviews"). Just confirming you're fine seeing the real live number rather than "268" in the hero. (Assumed yes per your answer.)
3. **Team bios for Person schema.** The brief says "source bios from the live page once team bios are added." The `TEAM` array has 11 members with short bios already. I'll generate Person schema from those. **Are the existing bios final, or are updated bios coming?** (If coming, schema text should match the final visible bio.)
4. **Instagram feed (homepage + about).** Brief marks it "OPTIONAL — ADD INSTAGRAM FEED." Do you want a live IG feed embed (needs an IG/Meta token or a third-party widget), or skip it? (I'd recommend skip for now / revisit — it's optional and adds a dependency + perf cost.)
5. **Maps/hours.** Brief dev-notes ask to "add Google Maps embed + business hours." Both already exist on the site (MapEmbed + NAP.hours). Confirm the existing map/hours are what you want, or provide a new embed/GMB link.
6. **Pricing specifics.** Brief pages have "Pricing" sections written as *non-numeric* ("priced per syringe / per unit, quoted at consultation") — **except hormone therapy "starting at $249/month"** appears in the homepage FAQ. You previously removed all prices sitewide. **Keep the $249/month figure (it's in the brief), or keep prices fully scrubbed?**
7. **Forever Clear BBL / TRL laser** appear only in the homepage FAQ list of "lasers we offer," but have **no pages**. Listing them in copy with no page to link is fine, but slightly odd for SEO. **List them as plain text (no link), or omit them?** (Per your "follow the brief" answer, default = list as plain text.)

---

## 7. Proposed phase flow (recap)

- **Phase 1** — schema foundation + Metadata API plumbing. ✅ **DONE** (commit `c2cb049`, preview deployed, awaiting review). `schema.ts` now uses the `MEDBIZ_ID` single-entity / `bizRef()` `@id` model; clinical/non-clinical `MedicalProcedure`-vs-`Service` split; `personSchema`/`physicianSchema` share `DR_HANSEN_ID`; `locationBusiness()` per suburb; breadcrumb everywhere except home. New `src/lib/seo.ts` `pageMeta()` helper (opt-in, ready for Phase 2). No visible content / URL changes; live review count preserved (built HTML showed 271, not 268). Details in HANDOFF "PHASE 1 — done".
- **Phase 2** — ✅ **DONE** (8 preview-deployed groups, approved per-group). All 33 brief pages have brief copy + schema, data-driven via `site.ts`. Homepage FAQ 4→10; service cards auto-corrected; hormone price-free; D1 wording followed; `/services` 6 hub FAQs drafted on-brand. Live count fix (Featurable endpoint moved). Detail per-page in `CHANGELOG.md`; summary in HANDOFF "PHASE 2 — done".
- **Phase 3** — ✅ **DONE** (`7bf94fa`). Removed dead `BookForm.tsx`; cleared SEO-scope lint; kept `/faq`+`/reviews`. CHANGELOG "Phase 3 — Cleanup".
- **Phase 4** — ✅ **DONE**. Full QA on the production build: 45 routes, 0 schema errors, headings/meta/integrations all pass. Reports in `SCHEMA-VALIDATION.md` + `TEST-REPORT.md`. Overall PASS; env-gated checks (hosted Rich-Results + Lighthouse) pending the live prod URL.

Every phase: PR, **preview deploy only (never prod)**, diff + plain-English summary, your review before continuing. CLAUDE files updated each phase. Nothing merges to `main` or deploys to prod without your explicit go-ahead.

---

**Awaiting your review of this Phase 0 plan + answers to Section 6. Nothing has been coded.**
