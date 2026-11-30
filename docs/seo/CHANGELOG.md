# SEO Overhaul — Per-Page Change Log

One entry per page (group) as it ships in Phase 2. Each entry records what
changed: meta, headings, copy, FAQ, schema, links, section moves.

---

## Homepage (`/`) — Phase 2, group 1

**Meta**
- Title → `Botox & Med Spa in West Des Moines, IA` (renders with the layout
  template as `… | Aesthetic Collective` — matches the brief's meta title).
- Description → brief's exact: "ICU-trained professionals offering Botox, dermal
  fillers, laser treatments, and hormone therapy in West Des Moines, IA. Book
  your free consultation today."
- Wired via the new `pageMeta()` helper (`src/lib/seo.ts`); apex canonical `/`.

**Headings / hero**
- H1 changed from a tiny eyebrow-styled line to a **prominent** white headline:
  "Botox & Med Spa Treatments in West Des Moines, IA" (user-approved).
- Added the brief's H3 subhead: "Expert care from ICU-trained nurses and advanced
  nurse practitioners. Natural results, every time."
- Services section H2 → "Services Our Medical Spa Offers" with H3 "Treatments &
  wellness, all in one place" (was a single H2).

**Copy**
- Why-Us ("Why Aesthetic Collective") heading → "You deserve to know who's
  holding the needle"; body rewritten to the brief's two paragraphs.
- Added Dr. Hansen **pull quote** ("I didn't want to run a med spa that just
  followed a checklist…") as a styled blockquote.

**Service cards (auto-correct, user-approved)**
- The brief's homepage cards had labels swapped against their descriptions. Kept
  the correct category labels and aligned each blurb to its matching description:
  - Facials & Skin Treatments → "Custom facials and skin care. …"
  - Functional Medicine & Wellness → "Hormone therapy and medical weight loss. …"
  - (Injectables / Laser blurbs updated to the brief's wording too.)
- Done in `CATEGORIES` (`src/lib/site.ts`); **no slug changes**.

**FAQ**
- Expanded homepage FAQ from 4 → **10** (the brief's full homepage set), new
  `HOME_FAQS` array in `site.ts`. Visible accordion + FAQPage schema both render
  from this one source.
- Hormone-therapy answer reworded **price-free** (dropped the brief's
  "$249/month") per the locked price-free decision.
- TRL laser / Forever Clear BBL kept as plain text in the laser FAQ (per "follow
  the brief on the main site"; no pages exist to link).

**Schema**
- FAQPage now reflects all 10 FAQs (was 4). MedicalBusiness + Physician unchanged
  from Phase 1 (live AggregateRating = 271 at build, nested reviews).

**Section order (brief MOVE notes)**
- Reordered to: Hero → TrustBar → Services → Featured → **Why-Us → Reviews →
  Booking CTA → FAQ → Location/metro**. (Reviews moved up after Why-Us; booking
  CTA after reviews; location/map kept.)

**Links / other**
- Instagram feed: **skipped** (optional in brief; documented default).
- No URL/route/slug changes. Live review count preserved.

**Verified (built HTML + a11y snapshot):** H1 + subhead render; 10 FAQs in both
accordion and schema; no `$249`; corrected card blurbs; live count 271; Tally
welcome popup + booking still work.

---

## About (`/about`) — Phase 2, group 2

**Meta**
- Title → brief's exact "About Aesthetic Collective | Botox & Med Spa in West Des
  Moines, IA". Since this title already includes the brand, used the new
  `pageMeta({ titleAbsolute: true })` so the layout template doesn't append the
  brand twice. (Also fixed the homepage title the same way — `app/page.tsx`
  shares the root layout segment, so the `%s | Aesthetic Collective` template
  doesn't apply to it; `titleAbsolute` makes it deterministic.)
- Description → brief's exact line.

**Headings / copy**
- H1 → brief's "About Aesthetic Collective | Botox & Med Spa in West Des Moines,
  IA"; hero subhead → "ICU-trained nurses and nurse practitioners committed to
  safe, natural results."
- **Our Story** section rewritten to the brief's 3 paragraphs (Dr. Hansen's
  ICU→aesthetics journey, founding, today's standard).
- **Meet Our Team** heading + intro added above the slider (slideshow kept
  as-is, per brief).
- **Our Commitment to Safety** NEW section: brief copy + 3 bullets (ICU-trained
  only / anatomy + complication training / conservative results).
- **Book a Visit in West Des Moines, IA** NEW section: brief copy + NAP + Book
  /Call CTAs + **Google Maps embed** (MapEmbed).

**Schema**
- Person × 11 (already wired in Phase 1) + BreadcrumbList. Dr. Hansen reuses the
  stable `#dr-darya-hansen` @id (shared with the homepage Physician). No
  MedicalBusiness re-declared (references the canonical entity).

**Links / other**
- Kept the existing stats band (live review count) and ReviewsStrip/BookCTA.
- No URL/route/slug changes.

**Verified (built HTML):** single-brand title; brief Story/Safety/Book copy
present; 11 Person nodes; map iframe present; live count 271; 0 MedicalBusiness
re-declares.

---

## Services hub (`/services`) — Phase 2, group 3

**Meta**
- Title → brief's "Med Spa Services in West Des Moines, IA | Aesthetic
  Collective" (`titleAbsolute`). Description → brief's exact line.

**Headings / copy**
- H1 → "Botox & Med Spa Services in West Des Moines, IA"; intro subhead → brief's
  "Injectables, laser, medical-grade skincare, and functional medicine, all
  under one roof…".
- Each of the 4 category sections now uses the brief's **hub-specific** blurb
  (distinct from the homepage card blurbs) via a page-local `HUB_BLURB` map —
  homepage `CATEGORIES.blurb` left unchanged. Per-treatment H3 cards already
  render under each category (unchanged).

**FAQ (new)**
- Added a 6-FAQ section + FAQPage schema. The brief's schema note asked for "all
  6 FAQs from the new copy" but provided **no** hub FAQ copy, so these 6 were
  drafted on-brand (user-approved): what we offer / who performs / how to choose
  / cost / financing / how to book. Visible accordion + schema share one source
  (`SERVICES_FAQS`).

**Schema**
- Service × 4 (one per category, brief hub blurbs, `provider` → canonical @id) +
  FAQPage (6) + BreadcrumbList. 0 MedicalBusiness re-declares.

**Other**
- No URL/slug changes. BookCTA retained ("Ready to look and feel your best?").

**Verified (built HTML):** single-brand title + brief desc; H1 + intro; 4
category H2s with hub blurbs; per-treatment cards present; 6 FAQs visible + in
schema; Service×4 + Breadcrumb; 0 business re-declares.

---

## Injectables group — Phase 2, group 4

Covers `/services/injectables` + 5 treatment pages
(botox-dysport-xeomin, dermal-fillers, lip-filler, rejuvenation-therapies,
hair-restoration). Data-driven via `site.ts` (per D3), rendered through the
existing `[category]` / `[category]/[service]` templates.

**Data model / template (infrastructure)**
- Extended `Service` and `Category` types with optional brief-content fields
  (metaTitle/Description, subhead, whatIs, subTreatments, treatmentAreas,
  benefitsTitle, whyChoose, pricing; category intro/whyChoose/faqs). Templates
  render them only when present — pages without them are unchanged.
- `pageMeta({ titleAbsolute })` now drives per-treatment + per-category meta from
  the brief (titles already include the brand).
- `serviceSchema` description now prefers the visible `whatIs[0]` lead paragraph
  so MedicalProcedure/Service schema matches on-page copy.

**Injectables category (`/services/injectables`)**
- Meta, H1 "Injectables in West Des Moines" + subhead, "Injectable Treatments at
  Aesthetic Collective" intro, treatment cards, "Why Choose…" section, 5 FAQs.
- Schema: Service (category) + MedicalProcedure ×5 + FAQPage(5) + Breadcrumb.

**5 treatment pages** — each now carries the brief's full body: What-Is,
sub-treatments (H3s), treatment areas/goals, benefits, 4-step what-to-expect,
why-choose, pricing (price-free), and the brief's 5 FAQs. Per-page brief meta.
- Schema: MedicalProcedure (clinical) + FAQPage + Breadcrumb; provider → @id.
- **D1 applied:** rejuvenation-therapies (growth factors) and hair-restoration
  (Exosome, scalp microneedling, "regenerative") follow the brief's wording on
  the main site, as decided.

**Other:** no URL/slug changes; live review count preserved.

**Verified (built HTML):** category + all 5 treatments build; single-brand brief
titles; category 5 MedicalProcedures + 1 Service + 5 FAQs + 0 business
re-declares; each treatment 1 MedicalProcedure + 5 FAQs; deep sections render
(What-Is, sub-treatments, areas, benefits, expect, why-choose, pricing); schema
description = visible whatIs lead.

---

## Laser & Skin Resurfacing group — Phase 2, group 5

Covers `/services/laser-treatments` + 7 treatment pages (bbl-photofacial,
moxi-laser, halo-laser, laser-genesis, laser-hair-removal, laser-peels,
vein-removal). Data-driven via `site.ts`, same template infrastructure as the
injectables group (no new code).

**Category (`/services/laser-treatments`)**
- Meta, H1 "Laser Treatments & Skin Resurfacing in West Des Moines", intro
  ("Laser Treatments at Aesthetic Collective"), Why-Choose, treatment cards, 5
  FAQs. Schema: Service (category) + MedicalProcedure ×7 + FAQPage + Breadcrumb.

**7 treatment pages** — each carries the brief's full body: What-Is, conditions/
areas treated (sub-treatments H3s), benefits, 3-step what-to-expect, why-choose,
price-free pricing, and the brief's 6 FAQs. Per-page brief meta. Schema:
MedicalProcedure + FAQPage + Breadcrumb; provider → @id; description = visible
What-Is lead.

**Other:** no URL/slug changes; live review count preserved. (Forever Clear BBL
and TRL laser remain mentioned only in the homepage FAQ as plain text — no pages,
per the documented default.)

**Verified (built HTML):** category + all 7 treatments build; single-brand brief
titles; category = 7 MedicalProcedures + 1 Service + 5 FAQs + 0 business
re-declares; each treatment = 1 MedicalProcedure + 6 FAQs; deep sections render;
schema description = visible whatIs lead.

---

## Skincare / Facials group — Phase 2, group 6

Covers `/services/skincare` + 5 treatment pages (custom-facials,
diamond-glow-facial, microneedling, medical-microneedling, dermaplaning).
Data-driven via `site.ts`; same template infrastructure (no new code).

**Category (`/services/skincare`)**
- Meta, H1 "Facials & Skin Treatments in West Des Moines", intro ("Skin
  Treatments at Aesthetic Collective"), Why-Choose, treatment cards, 6 FAQs.
- Schema: Service (category) + 2 MedicalProcedure (microneedling, medical) + 3
  Service (facials, diamondglow, dermaplaning) + FAQPage + Breadcrumb.

**5 treatment pages** — each carries the brief's full body: What-Is, concerns
addressed (sub-treatments H3s), benefits, 3-step what-to-expect, why-choose,
price-free pricing, and the brief's 6 FAQs. Per-page brief meta.

**Schema-type split (per brief, already wired in Phase 1):**
- custom-facials, diamond-glow-facial, dermaplaning → **Service** (non-clinical)
- microneedling, medical-microneedling → **MedicalProcedure** (clinical)
- VAMP/PDRN regenerative language kept on medical-microneedling per the brief.

**Other:** no URL/slug changes; live review count preserved.

**Verified (built HTML):** category + all 5 treatments build; single-brand brief
titles; category = 2 MedicalProcedure + 4 Service + 6 FAQs; per-treatment schema
type matches the split (facials/diamond/dermaplaning = Service; microneedling ×2
= MedicalProcedure); 6 FAQs each; deep sections render; schema desc = visible
whatIs lead.

---

## Functional Medicine group — Phase 2, group 7

Covers `/services/functional-medicine` + 2 treatment pages (hormone-therapy,
weight-loss). Data-driven via `site.ts`; same template infrastructure.

**Category (`/services/functional-medicine`)**
- Meta, H1 "Functional Medicine & Wellness in West Des Moines", intro
  ("Functional Medicine & Wellness Services at Aesthetic Collective"),
  Why-Choose, treatment cards, 5 FAQs. Schema: Service (category) + 2
  MedicalProcedure + FAQPage + Breadcrumb.

**2 treatment pages** — full brief bodies: What-Is, symptoms/challenges
addressed (sub-treatments), benefits, 3-step what-to-expect, why-choose,
price-free pricing, 6 FAQs each. Per-page brief meta. Both MedicalProcedure.
- hormone-therapy: stays **price-free** (no "$249/month" anywhere on the page).
- weight-loss: GLP-1 mention retained per the brief (medically-appropriate framing).

**Other:** no URL/slug changes; live review count preserved.

**Verified (built HTML):** category + both treatments build; single-brand brief
titles; category = 2 MedicalProcedure + 1 Service + 5 FAQs; each treatment = 1
MedicalProcedure + 6 FAQs; hormone page has no $249; deep sections render.

---

## Locations group — Phase 2, group 8 (final content group)

Covers `/west-des-moines-med-spa` + 5 suburb pages (clive, waukee, urbandale,
johnston, ankeny). Reconciled with the brief (brief wins) while keeping the
existing strong local content.

**Suburb pages (`/locations/[suburb]`)**
- Meta → brief's "Med Spa Near <X>, IA | Aesthetic Collective" + brief desc.
- Intro section now uses the brief's **"Why Clients From <X> Choose Aesthetic
  Collective"** copy; added the brief's **"Popular Treatments for <X> Clients"**
  section and the brief's **4 FAQs** (visible + FAQPage schema).
- **Kept** the existing unique local content (route / "Getting here" /
  neighborhoods / area testimonial / map) — strong local SEO the brief didn't
  ask to remove.
- Schema: location-specific MedicalBusiness (own @id, parentOrganization →
  canonical) + FAQPage + Breadcrumb.

**WDM page (`/west-des-moines-med-spa`)**
- Meta → brief's "Med Spa in West Des Moines, IA | Aesthetic Collective" + brief
  desc. Intro replaced with the brief's "Why Choose Aesthetic Collective" copy.
- Added the brief's 4 FAQs + FAQPage schema. References the canonical
  MedicalBusiness by @id (no re-declare) + Breadcrumb.
- Brief's "more than 270 five-star reviews" rendered with the **live** count
  (271 at build) instead of a hardcoded number — honors the live-count rule.

**Type:** `Location` extended with metaTitle/Description, whyChoose,
popularTreatments, faqs.

**Other:** no URL/slug changes; live review count preserved.

**Verified (built HTML):** WDM + all 5 suburbs build; single-brand brief titles;
each suburb = location MedicalBusiness (own @id) + 4 FAQs + Why-Choose +
Popular-Treatments, with route/neighborhoods/testimonial retained; WDM = 4 FAQs +
0 business re-declare + live count in copy.

---

## Phase 3 — Cleanup (separate from content)

Repo cleanup, kept in its own commit(s) apart from the Phase 2 content work.

**Dead code removed**
- `src/components/BookForm.tsx` — confirmed zero importers (only self-references),
  untouched since the initial commit; orphaned when booking moved to Boulevard /
  Tally. Removed.

**Lint tidy (SEO-scope warnings cleared)**
- Removed unused imports surfaced by `npm run lint`: `Btn`
  (`services/[category]/[service]`, `blog/[slug]`), `NAP` (`services` hub),
  `Stars` (`sections.tsx`). Lint went from 6 problems → 2.

**Schema consolidation**
- No work needed here — the single-MedicalBusiness / `@id`-reference model from
  Phase 1 already eliminated the per-page business re-declarations the plan
  flagged. Verified 0 duplicate business entities across Phase 2.

**Decisions / flags (no change made)**
- **`/faq` and `/reviews` standalone pages → KEPT.** The plan flagged these as
  possibly overlapping with homepage sections. Investigation: both are linked in
  the header nav AND footer, have distinct meta/H1, and carry their own SEO value
  (`/faq` = full FAQS + FAQPage schema; `/reviews` = live reviews). They are NOT
  orphans — removing them would break nav links and drop two indexable pages, and
  they're outside the brief's 33-page scope. Recommendation: keep as-is.
- **Pre-existing lint issues left as-is (out of SEO scope):** `HeroVideo.tsx`
  `set-state-in-effect` error and an unused var in `scripts/cloudinary-enrich/
  preflight.ts`. Both predate this overhaul; fixing the HeroVideo one changes hero
  runtime behavior — flag for a separate decision, not bundled into SEO cleanup.

**Gremlin guard:** already documented (CLAUDE.md "Gotcha" + HANDOFF.md build
section). No new doc needed.

**Verified:** `npm run build` green (gremlin guard); BookForm removed with no
dangling refs; no URL/slug changes; live reviews/booking/forms/map untouched.
