@AGENTS.md

# Aesthetic Collective — Ankeny, IA (www.ac-ankeny.com)

Third location's site, forked from the West Des Moines site (same design system,
components and templates), separate from aestheticcollectives.com. `ARCHITECTURE.md` / `DECISIONS.md` are inherited from the
WDM repo and describe the shared design system; WDM-only integrations they mention
(Featurable reviews, Boulevard, GHL popup, Tally forms, GTM container, blog, /lp)
were deliberately NOT carried over.

## The launch switch
`src/lib/site-config.ts` → `SITE_STATUS` = `"coming-soon"` (default) | `"open"`.
- coming-soon: `/` renders `ComingSoon`. `/services`, one page per service in
 the home preview (`/services/<id>`), `/services/medical-weight-loss`
 (available now through virtual appointments; the Ankeny office opens Spring 2027),
 `/services/medical-microneedling`, `/about`, `/faq`, and the guides stay public. Unknown URLs return 404 (`src/app/not-found.tsx`).
 `/team`, `/contact`, and `/opening-list` permanently redirect (308)
 to the homepage and its anchors. Sitemap lists `/`, `/about`, `/faq`, `/services`,
 those service pages, `/services/medical-weight-loss`, `/services/medical-microneedling`, and the guides
 `/guides/botox-vs-xeomin-vs-jeuveau-vs-daxxify` and `/guides/how-long-does-botox-last`.
 Indexable (no noindex).
- open: full site (home, /about, /services tree minus Laser, /team, /contact).
- Launch-only values live in `LAUNCH` in the same file (phone, hours, booking URL,
  email, Instagram, GTM ID). While `null` they render as visible "TODO: …" text and
  the build warns. Never fill them with West Des Moines values.

## Rules
- Only real Ankeny facts. No ratings/reviews/hours/credentials until provided.
  No prices, except `/services/medical-weight-loss`, which may say "Starts at $399 every 4–6 weeks".
- Services = Injectables, Facials & Skin Treatments, Functional Medicine & Wellness
  (no Laser & Skin Resurfacing). Service copy is WDM verbatim with the city swapped.
- Titles ≤ 60 chars; every page has a meta description; one JSON-LD graph per page
  (`jsonLd()` in `src/lib/schema.ts` prepends the MedicalBusiness: name/URL/address).
- See `docs/ANKENY-LAUNCH.md` for the TODO list and domain steps.
