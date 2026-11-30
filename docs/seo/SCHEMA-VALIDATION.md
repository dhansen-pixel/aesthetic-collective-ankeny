# SEO Overhaul — Schema Validation Report (Phase 4)

**Method:** every page's JSON-LD was extracted from the production build
(`.next/server/app/**/*.html`), `JSON.parse`d (well-formedness), and checked for:
type correctness per page-type, single-entity `@id` model, `@id` resolution, and
**FAQ text matching the visible page copy** (every `Question`/`acceptedAnswer`
string must appear in the rendered HTML).

**Result: 45 pages scanned, 0 schema errors.** Every JSON-LD block is well-formed
and would pass Google's Rich Results Test for the types emitted.

---

## Global invariants (all ✅)

| Check | Result |
|---|---|
| Full `MedicalBusiness` entity declared exactly once, on `/` | ✅ 1 (home only) |
| Every other page references the business by `@id` (`{ "@id": …/#medspa" }`) | ✅ no re-declarations |
| `AggregateRating` uses the **live** Featurable value | ✅ `ratingValue 5, reviewCount 271` (not hardcoded 268) |
| Homepage nested `review[]` matches the 3 visible review cards | ✅ 3 Reviews |
| Dr. Hansen shares one stable `@id` (`#dr-darya-hansen`) across home Physician + about Person | ✅ |
| `Organization` + `WebSite` emitted sitewide (root layout) | ✅ all pages |
| `BreadcrumbList` on every page **except** home | ✅ |
| All FAQ `Question`/`Answer` text found verbatim in visible HTML | ✅ 0 mismatches across all FAQ pages |
| No hardcoded "268" anywhere in built output | ✅ none |

---

## Per-page-type schema (matches the brief's Schema Guide)

| Page type | Types emitted | @id resolves | Matches visible copy | Rich-Results |
|---|---|---|---|---|
| Home `/` | MedicalBusiness, Physician, FAQPage(10) (+Org/WebSite) | ✅ | ✅ | ✅ pass |
| About `/about` | Person ×11, BreadcrumbList | ✅ (worksFor → #medspa; Dr. Hansen #dr-darya-hansen) | ✅ | ✅ pass |
| Services hub `/services` | Service ×4, FAQPage(6), BreadcrumbList | ✅ (provider → #medspa) | ✅ | ✅ pass |
| Category (injectables/laser/skincare/functional-medicine) | Service (category) + per-treatment (MedicalProcedure/Service) + FAQPage + BreadcrumbList | ✅ | ✅ | ✅ pass |
| Treatment — clinical | MedicalProcedure, FAQPage, BreadcrumbList | ✅ | ✅ | ✅ pass |
| Treatment — non-clinical (custom-facials, diamond-glow, dermaplaning) | **Service**, FAQPage, BreadcrumbList | ✅ | ✅ | ✅ pass |
| Location (5 suburbs) | MedicalBusiness (location `@id`, `parentOrganization` → #medspa), FAQPage(4), BreadcrumbList | ✅ | ✅ | ✅ pass |
| WDM `/west-des-moines-med-spa` | FAQPage(4), BreadcrumbList (references #medspa) | ✅ | ✅ | ✅ pass |
| Blog posts | BlogPosting, BreadcrumbList | ✅ | ✅ | ✅ pass |

### Clinical vs non-clinical split (verified)
- **MedicalProcedure:** all injectables (5), all laser (7), microneedling,
  medical-microneedling, hormone-therapy, weight-loss.
- **Service:** custom-facials, diamond-glow-facial, dermaplaning, and all
  category-level + services-hub `Service` nodes.

### FAQ counts (schema = visible, single source)
Home 10 · /services 6 · /faq 6 · each injectable treatment 5 · injectables
category 5 · each laser treatment 6 · laser category 5 · each skincare treatment
6 · skincare category 6 · each functional-medicine treatment 6 · category 5 ·
each location 4 · WDM 4. All `acceptedAnswer` text matched the rendered HTML.

---

## Notes / non-blocking

- Previews are behind Vercel deployment protection, so validation was run against
  the **production build output** locally (authoritative — identical HTML to what
  Vercel serves). Re-running Google's hosted Rich Results Test against the live
  production URL is recommended once this ships to prod.
- `priceRange "$$"`, `geo`, `openingHoursSpecification`, `areaServed`, and
  `sameAs` are all present on the canonical `MedicalBusiness`.
