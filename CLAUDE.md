@AGENTS.md
permissions:
  allow:
    - Agent

# Active project: SEO overhaul (branch `seo-overhaul`)

A full SEO overhaul is **COMPLETE on the `seo-overhaul` branch (Phases 0–4 all done). Awaiting user review + a prod-deploy decision — prod/merge-to-main is gated on explicit user approval only.**

**Phase 3 (`7bf94fa`):** removed dead `BookForm.tsx`; cleared SEO-scope unused-import lint; kept `/faq`+`/reviews` (linked, indexable). **Phase 4:** full QA on the production build — 45 routes, 0 schema errors, one H1/page, headings ordered, meta matches brief, all integrations intact (live reviews 271, booking, Tally, map, GTM), no URL changes. Reports: `docs/seo/SCHEMA-VALIDATION.md` + `docs/seo/TEST-REPORT.md`. Env-gated checks (hosted Google Rich-Results test + Lighthouse/CWV) still need the live prod URL or an unprotected preview.

**Phase 1 result:** `src/lib/schema.ts` follows the define-once/`@id`-reference model — `medicalBusinessEntity()` (homepage only, live AggregateRating + nested reviews), `bizRef()` everywhere else, `MedicalProcedure` vs `Service` split by slug, `personSchema`/`physicianSchema` sharing `DR_HANSEN_ID`, `locationBusiness()` per suburb, breadcrumb on all pages except home. `src/lib/seo.ts` exports `pageMeta({ titleAbsolute })`.

**Phase 2 result:** all 33 brief pages now have brief copy + schema, data-driven via `src/lib/site.ts` (extended `Service`/`Category`/`Location` types) through the existing templates. Shipped in 8 approved, preview-deployed groups (home/about/services-hub/injectables/laser/skincare/functional-medicine/locations). Per-page detail in `docs/seo/CHANGELOG.md`; summary in `docs/seo/HANDOFF.md` "PHASE 2 — done". Live review count was also fixed (Featurable moved to `api.featurable.com/v1`). No URL/slug changes; live count preserved. **Phase 3 = cleanup PR (separate labeled commits): dead `BookForm.tsx`, type/lint tidy, gremlin-guard doc, `/faq`+`/reviews` overlap review. Phase 4 = testing sub-agent on preview + schema validation.**

Read these IN ORDER before working on it:
- **`docs/seo/HANDOFF.md`** — resume guide: current state, build/deploy facts, exact Phase 1 scope. START HERE.
- **`docs/seo/PHASE-0-PLAN.md`** — per-page change list, schema design, cleanup list, open questions.
- **`docs/seo/BRIEF.extracted.md`** — the client brief (source of truth), indexed by `# <url>` headers.

**Hard rules:** no URL/route/slug changes; never break live Google reviews (Featurable) or
booking/forms/maps; all work on `seo-overhaul` with PREVIEW deploys only — never deploy prod
or merge to main without explicit user approval; keep the existing design system (SEO + structure,
not a redesign); separate content/schema commits from cleanup commits.

**Locked decisions:** (1) follow the brief's copy on the MAIN site incl. PRF/Forever-Clear/TRL —
but those risky terms must NEVER appear on any `/lp/*` landing page and landing pages must not link
to the main site (note: no `/lp/*` pages exist in THIS repo — they're in the Plano repo).
(2) review count stays LIVE from Featurable (never hardcode "268"). (3) per-treatment content is
data-driven in `src/lib/site.ts` rendered through the dynamic `[category]/[service]` template.

**Schema approach:** define MedicalBusiness once on the homepage with `@id = ${SITE_URL}/#medspa`;
reference it by `@id` everywhere (provider/worksFor/about) instead of re-declaring; all JSON-LD text
must match visible copy. See `src/lib/schema.ts`.

**Gotcha:** this workspace has a recurring filesystem issue that strips file extensions
(`layout.tsx`→`layout`) and creates `* 2.tsx` duplicates. If a build fails with "Cannot find module"
or "duplicate identifier", restore tracked files via git and delete the strays before building.
The strays can also appear INSIDE `.git` (e.g. `refs/heads/main 2`, `index 2`): the symptom is
`git fetch` failing with "bad object refs/heads/main 2" / "did not send all necessary objects".
Fix: delete the space-suffixed stray files under `.git` (never the real refs), then fetch again —
`find .git -not -path "*/objects/*" \( -name "* 2" -o -name "* 3" \) -type f -delete`.

Update this section + `docs/seo/PHASE-0-PLAN.md` at the end of each phase.
