# SEO Overhaul — HANDOFF / Resume Guide

> **If you are a fresh session picking this up: read this file first, then `docs/seo/PHASE-0-PLAN.md`, then `docs/seo/BRIEF.extracted.md`.**
> The user APPROVED the Phase 0 plan. Phase 1 is the next action. Do NOT start coding until you've loaded the three docs above.

---

## Where things stand (as of Phase 0 approval)

- **Branch:** `seo-overhaul` (created off `main`). All work happens here. **Never deploy prod or merge to main without explicit user approval.** Preview deploys only.
- **Committed so far (docs only, no app code):** `docs/seo/PHASE-0-PLAN.md`, `docs/seo/BRIEF.extracted.md`, `CLAUDE.md` (context block). Commit message starts "SEO overhaul Phase 0".
- **Nothing in `src/` has been changed yet.** The repo was cleaned of filesystem-gremlin stray files at Phase 0 start and builds green from a clean `main` baseline.
- **Task tracker:** Phase 0 = in progress (mark complete when this handoff is committed). Phases 1–4 are pending tasks.

## Build / deploy facts (do not relearn the hard way)

- **Build:** `rm -rf .next && npm run build`. **Before every build**, run the gremlin guard:
  ```bash
  [ -f src/app/layout ] && [ ! -f src/app/layout.tsx ] && mv src/app/layout src/app/layout.tsx
  find src -name "* 2.*" -type f -delete
  [ -f src/app/opengraph-image.tsx ] && rm -f src/app/opengraph-image.tsx   # stale, OG is a Cloudinary URL
  find src -type f ! -name "*.*" | grep -v "/\."   # should be empty
  ```
- **Commit author MUST be** `mjh.hansen@outlook.com` (else Vercel marks deploys BLOCKED). `git config user.email` is already set to this.
- **Preview deploy:** `npx vercel deploy --yes --scope team_okLtm5OGzXrw46moJ6qVjuTx` (NO `--prod`). Production is `--prod` and is **gated on user approval only**.
- **Next.js 16 (Turbopack).** Per `AGENTS.md`, read `node_modules/next/dist/docs/` before using a Next API. Use the **Metadata API** (`metadata` export / `generateMetadata`), not hand-rolled `<head>`.
- Dev-server screenshots of cross-origin iframes are flaky; verify rendered output via `curl` of a local prod server or the built HTML in `.next/server/app/*.html`.

## Hard rules (from the user — non-negotiable)

1. **No URL / route / slug changes. No new redirects.** (Audit confirmed all 33 brief pages already exist with matching slugs — so this is easy to honor; just don't rename anything.)
2. **Never break:** live Google reviews (Featurable: `src/lib/featurable.ts`, `getReviews`/`getReviewStats`, rendered by `ReviewsStrip`/`TrustBar`), booking (Boulevard `BookButton`/`BoulevardScript`), the Tally `/contact` + welcome-popup forms, map embeds, analytics (GTM `GTM-MCCVMX68`).
3. **Preview only.** No prod deploy / no merge to main without explicit user go-ahead. Per-phase: PR + preview URL + plain-English diff summary + wait for review.
4. **Keep the design system.** SEO + structure only; only move/restructure sections where the brief explicitly says so.
5. **Separate commits:** content/schema changes vs. repo-cleanup changes must be in different, clearly-labeled commits/PRs.
6. **Don't invent facts** (address, phone, hours, credentials, geo, review count). Use the brief; flag/ask when missing.
7. **Landing-page guardrail (future):** risky terms (PRF, Forever Clear BBL, TRL laser) must NEVER appear on any `/lp/*` landing page, and landing pages must not link to the main site. **No `/lp/*` pages exist in THIS repo** (they're in the Plano repo), so nothing to do now — just never violate this if landing pages are added.

## Locked decisions (from the user)

- **D1 — PRF/Forever-Clear/TRL:** follow the brief's wording on the MAIN site (these may appear in main-site copy). Guardrail above still applies to `/lp/*`.
- **D2 — Review count:** stays LIVE from Featurable everywhere (visible copy AND schema `AggregateRating`). NEVER hardcode "268". Render the real live number.
- **D3 — Per-treatment content:** data-driven in `src/lib/site.ts`. Extend the `SERVICES`/`CATEGORIES` objects with the brief's fields and render through the EXISTING dynamic templates (`src/app/services/[category]/page.tsx`, `src/app/services/[category]/[service]/page.tsx`). Do NOT create per-page files. One template, typed data.

## Open questions still owed by the user (block specific Phase 2 pages, NOT Phase 1)

Ask these again before implementing the affected pages if not yet answered:
1. Homepage 4 service cards: brief labels are mismatched to their descriptions (copy-paste slip). Default plan = auto-correct each card to its correct category. Confirm or hand-fix.
2. Pricing: brief is price-free EXCEPT "hormone therapy starting at $249/month" (homepage FAQ). User previously scrubbed all prices. Keep $249 or stay price-free?
3. Team bios: are the current `TEAM` bios in `site.ts` final, or are updated bios coming? (Person schema text must match the final visible bio.)
4. Instagram feed (brief: optional). Add live IG embed or skip? (Recommend skip — token/dependency/perf.)
5. Forever Clear BBL / TRL laser appear in homepage-FAQ copy but have no pages. List as plain text (default) or omit?
6. (low) Maps/hours already exist — confirm existing are fine.

---

## PHASE 1 — exact scope ✅ DONE (commit `c2cb049`) — see "PHASE 1 — done" section below

**Goal:** typed, reusable JSON-LD foundation + Metadata API plumbing. NO page-content rewrites yet (that's Phase 2). Output: a PR + preview, then stop for review.

### Files
- `src/lib/schema.ts` — refactor to the `@id` model below.
- `src/lib/site.ts` — add the data fields the schema/metadata need (see "data model" below). Adding fields is safe; don't change existing slugs/values.
- Page files only get **wiring** changes in Phase 1 if needed to emit the homepage MedicalBusiness entity once + `@id` refs elsewhere. Heavy content edits are Phase 2.

### Schema design (the core of Phase 1)
Per the brief's Schema Guide (`BRIEF.extracted.md` lines ~2–27): **define the business once, reference by `@id`, all schema text matches visible copy.**

- `export const MEDBIZ_ID = `${SITE_URL}/#medspa`` — canonical MedicalBusiness @id.
- `medicalBusinessEntity()` → full `MedicalBusiness` (subtype of LocalBusiness): name, `address` (PostalAddress), telephone, url, `geo` (GeoCoordinates from `NAP.geo`), `openingHoursSpecification` (M–F 09:00–17:00, Sat 09:00–14:00, Sun by appt), `priceRange` "$$", `areaServed`, `sameAs` (IG/FB), and **`aggregateRating`** built from LIVE `getReviewStats()` values + nested `review[]` for the reviews actually shown on the homepage. Emit this entity **once, on the homepage only**, with `@id: MEDBIZ_ID`.
- Everywhere else, the business is referenced as `{ "@id": MEDBIZ_ID }` (in `provider`, `worksFor`, `about`) — never re-declared.
- `medicalProcedure(service)` vs `service(service)`: choose by category. **Clinical → `MedicalProcedure`** (injectables: botox/fillers/lip/rejuvenation/hair-restoration; laser: all; functional-medicine: hormone-therapy, weight-loss; skincare: microneedling, medical-microneedling). **Non-clinical → `Service`** (skincare: custom-facials, diamond-glow-facial, dermaplaning). Fields: name + description from the visible page copy, `provider: { @id }`, `url`, `areaServed` (West Des Moines, IA).
- `faqPage(faqs)` → one `Question`/`acceptedAnswer` per FAQ, **text sourced from the same data the page renders** so they can't drift. Add wherever a visible FAQ exists (home, /services, every category, every treatment that has FAQs, locations).
- `person(member)` → per `TEAM` member on /about: name, `hasCredential` or `honorificSuffix` (credentials), `jobTitle` (role), `worksFor: { @id }`, `description` (bio). Dr. Hansen gets a stable `@id` reused on homepage + about.
- `physician(drHansen)` → Dr. Hansen as `Physician` (fall back to `Person` + `medicalSpecialty` if Physician won't validate cleanly), `worksFor: { @id }`, `medicalSpecialty` Aesthetic Medicine/Dermatology, stable `@id`.
- `breadcrumb(trail)` → `BreadcrumbList` on every page EXCEPT home; path mirrors URL (Home > Services > Injectables > Botox…).
- Keep the `JsonLd` component; each page composes ONE combined JSON-LD block.

### Metadata API
- Confirm home/about/services use static `metadata`; category/service/location use `generateMetadata`. Add a small typed helper for building `{ title, description, alternates.canonical, openGraph }` so Phase 2 can feed brief title/desc per page cleanly. Canonical = apex (`https://aestheticcollectives.com/...`).

### Phase 1 acceptance
- `npm run build` green (with gremlin guard).
- Homepage emits exactly one MedicalBusiness entity with `@id`; a sample service page references `{ "@id": MEDBIZ_ID }` (no duplicated business block).
- AggregateRating reflects LIVE Featurable values (not a hardcoded 268).
- No visible content changed yet (Phase 1 is plumbing); no URL/slug changes.
- Commit (content/schema-labeled), preview deploy, summarize diff, STOP for user review.

### After Phase 1: update docs
- Append a "Phase 1 done" note to this HANDOFF + `PHASE-0-PLAN.md` + the CLAUDE.md SEO block (what changed, any new decisions), then mark the Phase 1 task complete and Phase 2 in progress.

---

## Phase 2 / 3 / 4 (summary — full detail in PHASE-0-PLAN.md)

- **Phase 2:** page-by-page content + schema in brief order (home → about → /services → injectables → laser → skincare → functional-medicine → locations). Data-driven via `site.ts`. One PR per logical group. Preview each. Reconcile the already-deepened location pages with the brief's exact copy (brief wins). Expand homepage FAQ 4→10 and apply the brief's MOVE notes (reviews up, booking CTA placement, keep map). Keep live reviews working.
- **Phase 3:** cleanup PR (separate): remove dead `src/components/BookForm.tsx`, consolidate the now-`@id` business schema call sites, tidy types/lint, document the gremlin guard. Separate labeled commits.
- **Phase 4:** testing sub-agent on the preview — crawl all routes (no 404/500, no URL changes), live reviews render, validate every page's JSON-LD (well-formed, `@id` resolves, matches visible copy, would pass Google Rich Results), one H1/page + heading order, meta matches brief, forms/booking/map/CTAs work, responsive + console-error + basic Lighthouse/CWV. Pass/fail report w/ screenshots. Nothing merges/deploys until pass + user approval.

## Per-page change list + schema design + cleanup list

→ See `docs/seo/PHASE-0-PLAN.md` (§3 per-page table, §4 schema design, §5 cleanup, §6 open questions). The full brief copy (exact meta/headings/FAQ text per page) is in `docs/seo/BRIEF.extracted.md`, indexed by `# <url>` headers.

---

## Required deliverables (the user asked for ALL of these)

Maintain these as files in `docs/seo/` so they survive across sessions:
- **`PHASE-0-PLAN.md`** — the plan. ✅ done.
- **`CHANGELOG.md`** — a per-page change log (per page: what changed — meta, headings, copy, FAQ, schema, links, moves). **Create it in Phase 2 and append to it as each page group ships.** Does not exist yet.
- **`SCHEMA-VALIDATION.md`** — Phase 4 schema validation report (per page: types emitted, `@id` resolves y/n, matches-visible-copy y/n, Rich-Results pass/fail). Create in Phase 4.
- **`TEST-REPORT.md`** — Phase 4 testing-sub-agent pass/fail report with screenshots/notes. Create in Phase 4.
- **Per-phase:** a PR + a **preview URL** + a plain-English diff summary posted to the user, then STOP for review.
- **Running open-questions list** — keep §6 of `PHASE-0-PLAN.md` (mirrored in this file) current as answers come in.

## Process rules a fresh session MUST follow

- **Task tracker is session-local — rebuild it.** The TaskCreate/TaskUpdate list from the planning session does NOT persist to a new session. On resume, recreate tasks for Phases 1–4 from this doc (or just work the phases in order); do not assume prior task state exists. The repo docs are the source of truth, not the task list.
- **Ask, don't assume, on the open questions.** The 7 items in §6 of `PHASE-0-PLAN.md` are BLOCKING for the specific Phase-2 pages they touch (homepage service-card labels; the $249/mo hormone-therapy price vs. price-free; final team bios for Person schema; Instagram feed yes/no; Forever-Clear/TRL list-or-omit). When you reach a page gated by an unanswered question, ASK the user before writing that page's copy/schema — do not silently apply the documented default. (Phase 1 is NOT gated by any of these.)
- **One logical group per PR in Phase 2**, in brief order. Keep content/schema commits separate from Phase-3 cleanup commits.
- **End every phase by updating docs:** append a "Phase N done" note here + in `PHASE-0-PLAN.md` + the CLAUDE.md SEO block (what changed, new decisions, new open questions), so the next session resumes cleanly.

## Quick "am I set up right?" checklist for a resuming session
1. `git branch --show-current` → `seo-overhaul`. `git status` → clean (or only intended WIP).
2. Read this file → `PHASE-0-PLAN.md` → skim `BRIEF.extracted.md`.
3. Confirm which phase is next (check the "Phase N done" notes at the bottom of this file; if none past Phase 0, do Phase 1).
4. Run the gremlin guard, `npm run build` → green, before changing code.
5. Work the phase; preview-deploy only; summarize; update docs; STOP for review.

## Phase completion log (append one line per phase as it finishes)
- Phase 0 — DONE (audit + plan approved; docs committed; branch pushed). Next: Phase 1.
- Phase 1 — DONE (commit `c2cb049`, approved). Typed `@id` JSON-LD foundation + `pageMeta()` helper. Verified via local `.next/server/app/*.html`. See "PHASE 1 — done" below.
- **Phase 2 — DONE (approved per-group). All 33 brief pages have brief copy + schema.** Shipped in 8 preview-deployed groups: home (`d4a279d`) · about (`c5106f0`) · services hub (`51816ac`) · injectables ×6 (`4556b44`) · laser ×8 (`e86a678`) · skincare ×6 (`bbca9c0`) · functional-medicine ×3 (`9d76944`) · locations ×6 (`9703194`). Also fixed the live-review-count endpoint (Featurable moved to `api.featurable.com/v1`). See "PHASE 2 — done" below.
- **Phase 3 — DONE (`7bf94fa`).** Cleanup: removed dead `BookForm.tsx`; cleared SEO-scope unused-import lint (6→2 problems); kept `/faq`+`/reviews` (linked, indexable, not orphans); flagged 2 pre-existing non-SEO lint issues. CHANGELOG "Phase 3 — Cleanup".
- **Phase 4 — DONE.** Full QA on the production build: 45 routes, **0 schema errors**, one H1/page, headings ordered, meta matches brief, all integrations intact (live reviews 271, booking, Tally, map, GTM), no URL changes. Reports: `docs/seo/SCHEMA-VALIDATION.md` + `docs/seo/TEST-REPORT.md`. **Overall PASS.** Remaining checks are env-gated (hosted Rich-Results + Lighthouse/CWV need the live prod URL or an unprotected preview). **Overhaul work complete — awaiting user review + prod-deploy decision (prod is gated on explicit user approval only).**

---

## PHASE 2 — done (8 groups, all approved)

Page-by-page content + schema from the brief, data-driven via `src/lib/site.ts`
(D3) rendered through the existing templates. **No URL/slug changes; live review
count preserved everywhere; booking/forms/map untouched.**

- **Infrastructure:** extended `Service`/`Category`/`Location` types with optional
  brief-content fields (whatIs, subTreatments, treatmentAreas, whyChoose, pricing,
  per-page meta, category/location intro/FAQs). Templates render them only when
  present (back-compatible). `pageMeta({ titleAbsolute })` drives per-page meta;
  `serviceSchema` description = visible `whatIs[0]` so schema matches copy.
- **Per group:** brief meta (single-brand titles), H1/subhead, deep body sections,
  FAQs (visible + FAQPage from one source), correct schema type per page
  (MedicalBusiness once on home; MedicalProcedure vs Service split; Person×11 +
  Physician on about; location MedicalBusiness per suburb; Breadcrumb everywhere
  but home).
- **Decisions applied:** service cards auto-corrected; homepage FAQ 4→10; hormone
  therapy price-free (no $249); D1 PRF/regenerative/Exosome/VAMP wording followed
  on the main site; Forever Clear BBL / TRL laser remain plain-text in the homepage
  FAQ only (no pages); Instagram feed skipped.
- **`/services` hub FAQs (6):** the brief named 6 hub FAQs but gave no copy — these
  were drafted on-brand (user-approved). Worth a copy review.
- **CHANGELOG.md:** one detailed entry per group (the per-page change log).

**Verified per group via built HTML** (`.next/server/app/*.html`): titles/desc,
H1, sections, FAQ counts (visible + schema), schema types, 0 duplicate business
entities, live count. Previews behind Vercel deployment protection.

---

## PHASE 1 — done (commit `c2cb049`)

**What changed (plumbing only — no visible content, no URL/slug changes):**
- `src/lib/schema.ts` refactored to the brief's define-once/reference-by-`@id` model:
  - `MEDBIZ_ID` + `medicalBusinessEntity(stats, reviews)` — the single `MedicalBusiness`, emitted **once on the homepage**, with **live** Featurable `aggregateRating` + nested `review[]` matching the 3 visible ReviewsStrip cards.
  - `bizRef()` → `{ "@id": MEDBIZ_ID }`, used in `provider` / `worksFor` / `parentOrganization` everywhere else. **No page re-declares the business.**
  - `serviceSchema(s)` splits **clinical → `MedicalProcedure`** vs **non-clinical → `Service`** by slug (`NON_CLINICAL_SLUGS` = custom-facials, diamond-glow-facial, dermaplaning). `categoryService()` = category-level `Service` for `/services` + category pages.
  - `personSchema(m)` / `physicianSchema(m)` share a stable `DR_HANSEN_ID` (homepage `Physician` + About `Person` reuse the same `@id`); `medicalSpecialty` = Aesthetic Medicine / Dermatology.
  - `locationBusiness(slug, name)` — each suburb gets its own `@id` but `parentOrganization` → canonical.
  - `breadcrumbSchema` on every page **except home** (the old 1-item Home crumb on `/` was removed — intentional).
- Call sites rewired: home, `/services` hub, `[category]`, `[category]/[service]`, about, `[suburb]`, WDM, and utility pages (book/contact/faq/financing/blog/blog[slug]/gift-cards/referral/reviews — these dropped their re-declared business block; they keep breadcrumb/FAQ only, matching the brief's page-type map).
- `src/lib/seo.ts` NEW — `pageMeta({title, description, canonical, ...})` typed Metadata helper. **Not yet wired into pages** (opt-in); Phase 2 feeds brief title/desc through it. Apex-relative canonicals resolve against `metadataBase` in the layout.

**Verified from built HTML (`.next/server/app/*.html`):** home = exactly 1 `MedicalBusiness` decl + 1 `Physician` + 3 nested `Review` + live `reviewCount` (271 at build time, NOT 268); botox = 0 business re-declare + 1 `MedicalProcedure` w/ `provider:{@id}`; custom-facials = `Service` (not procedure); injectables category = 1 categoryService + 5 procedures + 0 business; about = 11 `Person` + 0 business + `#dr-darya-hansen` reused; clive = own `locations/clive#medspa` @id + `parentOrganization` ref; WDM = references canonical (0 re-declare) + breadcrumb. Build green via gremlin guard.

**Gremlin note:** during this phase the filesystem stripped `about/page.tsx`→`about/page` and spawned `services/page 2.tsx`. Restored/deleted via the guard. Run the guard before every build.

**Not done in Phase 1 (Phase 2):** homepage FAQ still `FAQS.slice(0,4)` (expand to 10 in Phase 2); per-page brief titles/descriptions not yet applied (helper is ready); category/service page *content* unchanged.
