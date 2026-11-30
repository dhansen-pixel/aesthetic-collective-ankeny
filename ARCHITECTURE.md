# Architecture

_Last updated: 2026-06-05_

## Tech Stack

### Frameworks & languages
- **Next.js 16.2.7** (App Router) — Turbopack is the default bundler.
- **React 19.2** + **TypeScript 5**.
- **CSS:** plain global CSS + design tokens (no Tailwind). Inline styles for
  component-local styling; classed selectors in `globals.css` for hover/responsive.
- **Fonts:** `next/font/google` self-hosting **Figtree** (variable, weights 300–700).
- **Icons:** `lucide-react` (v1.x — note: brand glyphs like `Instagram` were
  removed in v1; `AtSign` is used for Instagram).

### Infrastructure
- **Hosting:** Vercel (project `aesthetic-collective`, team
  `team_okLtm5OGzXrw46moJ6qVjuTx` / "michaelforreals-projects").
- **Repo:** GitHub `michaelforreal/aesthetic-collective` (private, default `main`).
- **Domain:** `aestheticcollectives.com` (GoDaddy registrar/DNS; apex `A` →
  `76.76.21.21`, `www` CNAME → Vercel). Canonical = apex (non-www).
- **Deploy:** `npx vercel deploy --prod --yes --scope <team>` (CLI). The repo is
  also connected to Vercel's Git integration. See DECISIONS.md for the deploy gotcha.

### Third-party services
- **Cloudinary** (cloud `aesthetic-collectives`) — all images & hero video; `f_auto,q_auto`.
- **Featurable** — live Google Business Profile reviews (server-side REST v1).
- **Boulevard** — self-booking overlay (injector script + `blvd.openBookingWidget()`).
- **Go HighLevel** (links.injectmarketing.io) — embedded lead form → CRM.
- **Google Maps** — embedded location map (iframe).

## System Architecture

### High-level
A mostly-**static** marketing site. Pages are Server Components prerendered at
build, with **ISR** for the live-reviews data and a few **client components** for
interactivity (header menus, carousels, popups, booking triggers). There is **no
database and no custom backend** — dynamic data comes from third-party APIs/embeds.

### Data flow
- **Content/data layer:** `src/lib/site.ts` is the single source of truth for NAP,
  services, categories, locations, FAQs, blog posts, reviews (fallback), and the
  team roster. Pages and the sitemap are generated from it.
- **Live reviews:** Server Components call `getReviews()` / `getReviewStats()`
  (`src/lib/featurable.ts`) → `GET https://featurable.com/api/v1/widgets/{id}`
  with `X-API-Key`. `import "server-only"` keeps the key server-side. Cached via
  `fetch(..., { next: { revalidate: 21600, tags: ['featurable-reviews'] } })`
  (6h ISR). Falls back to curated `REVIEWS` on any failure / example data.
- **Booking:** `BoulevardScript` loads the injector site-wide; `BookButton`
  calls `blvd.openBookingWidget()` (falls back to `/book`, which auto-opens it).
- **Lead capture:** `WelcomePopup` (first visit, localStorage-gated) embeds the
  GHL form iframe; the form POSTs directly from inside the iframe to GHL — the
  site is not in that data path.
- **Images:** a custom `next/image` loader (`src/lib/image-loader.ts`) rewrites
  bare Cloudinary public_ids → optimized delivery URLs; local `/`-prefixed and
  `.svg` assets pass through untouched.

### API structure
- No REST endpoints authored in-app. The only "API" surface is the metadata file
  conventions: `sitemap.ts`, `robots.ts`, `manifest.ts` (and previously a
  generated `opengraph-image` route, now removed in favor of a Cloudinary OG URL).
- 301/308 redirects are declared in `next.config.ts` (`redirects()`): `/pricing`
  → `/services`, and renamed/removed service slugs.

### Major components (`src/components/`)
- `Header.tsx` (client) — utility bar, sticky nav, Services mega-menu, Locations
  dropdown, mobile drawer.
- `Footer.tsx` — NAP-rich footer.
- `sections.tsx` — reusable page sections (`Hero`, `TrustBar`, `CategoryGrid`,
  `SafetyStory`, `FeaturedTreatments`, `LocalArea`, `ReviewsStrip`, `BookCTA`,
  `PageHero`, `HomeFAQ`, `Breadcrumbs`); re-exports `ReviewCard`.
- `ReviewCard.tsx` / `ReviewsCarousel.tsx` — review card + auto-advancing
  carousel (client).
- `TeamSlider.tsx` (client) — provider carousel on `/about`.
- `BoulevardScript.tsx`, `BookButton.tsx`, `BookOverlayAuto.tsx` — booking overlay.
- `WelcomePopup.tsx` (client) — first-visit GHL lead popup.
- `HeroVideo.tsx` (client) — autoplay muted Cloudinary hero video + poster fallback.
- `CldImage.tsx` (`CldImage`/`CldCover`), `MapEmbed.tsx`, `FAQAccordion.tsx`,
  `ui.tsx` (Btn/Eyebrow/Rule/Tag/Stars/SectionTitle/Icon), `snippets.tsx`
  (JsonLd/ServiceChips/ServiceCard), `BookForm.tsx` (cosmetic form on `/contact`).

## Admin tooling (not part of the website runtime)

- **Cloudinary AI Vision enrichment CLI** — `scripts/cloudinary-enrich/`
  (TypeScript, run via `tsx`; its own `package.json` is `type: module`). Analyzes
  every image with the Cloudinary **AI Vision add-on** (`ai_vision_general` +
  `ai_vision_tagging`, REST endpoint `…/v2/analysis/<cloud>/analyze/<method>`,
  HTTP-basic key:secret) and enriches assets: tags, alt text (`context.alt`),
  SEO public_id suggestions, structured metadata, asset category.
  - **Modes:** `analyze` (read-only → `output/report.json`), `apply` (write-back
    via Cloudinary Admin API; dry-run unless `--write`; optional
    `--rename-public-ids` which also rewrites hardcoded IDs in `src/lib/*` so the
    site doesn't break).
  - **Needs** `CLOUDINARY_API_KEY`/`SECRET` (admin creds — separate from the
    website, which only reads delivery URLs). AI Vision add-on is enabled
    (100k-token quota). Never deletes; confidence-gated; videos skipped.
  - npm scripts: `enrich:analyze`, `enrich:apply:dry`, `enrich:apply`.

## Directory Structure

```
aesthetic-collective/
├─ src/
│  ├─ app/                      # App Router
│  │  ├─ layout.tsx             # root layout: fonts, metadata, OG, Header/Footer,
│  │  │                         #   BoulevardScript, WelcomePopup, org/website JSON-LD
│  │  ├─ page.tsx               # homepage
│  │  ├─ globals.css            # global CSS + all component/responsive classes
│  │  ├─ tokens.css             # brand design tokens (colors, type, spacing, motion)
│  │  ├─ sitemap.ts robots.ts manifest.ts not-found.tsx
│  │  ├─ about/ contact/ book/ faq/ reviews/ financing/
│  │  ├─ referral-program/ gift-cards/ privacy-policy/
│  │  ├─ west-des-moines-med-spa/
│  │  ├─ services/  → [category]/ → [category]/[service]/
│  │  ├─ locations/[suburb]/
│  │  └─ blog/ → [slug]/
│  ├─ components/               # see "Major components" above
│  └─ lib/
│     ├─ site.ts                # content/data SOURCE OF TRUTH (NAP, services, team…)
│     ├─ cloudinary.ts          # asset map + URL helpers (PROVIDER/INTERIOR/TREATMENT/
│     │                         #   TEAM_PHOTO/VIDEO/OG_IMAGE_URL)
│     ├─ image-loader.ts        # custom next/image loader (Cloudinary)
│     ├─ featurable.ts          # server-only live reviews fetch + cache + fallback
│     └─ schema.ts              # JSON-LD generators (MedicalBusiness, Service, FAQ…)
├─ public/brand/                # logos (SVG) + marble texture
├─ next.config.ts               # images loader/remotePatterns, turbopack.root, redirects
├─ .env.local                   # FEATURABLE_* (gitignored)  ·  .env.example committed
└─ PROJECT_STATE / ARCHITECTURE / DECISIONS / TASKS .md
```

## Integrations

- **Cloudinary (images/video):** cloud `aesthetic-collectives`. Delivery via custom loader +
  `cld()`/`cldVideo()` helpers. Named asset maps in `src/lib/cloudinary.ts`.
  Gotcha: the "Headshots" folder is display-only — delivery public_ids do **not**
  include the `Headshots/` path. Team photos matched by Cloudinary `display_name`.
- **Featurable (reviews):** REST **v1** widget `58c1e2b3-04c5-4641-9736-90c5b0f51ab2`.
  Env: `FEATURABLE_API_KEY`, `FEATURABLE_WIDGET_ID` (server-side only; set in
  `.env.local` and in Vercel env). v2 endpoint 404s for this widget — use v1.
- **Boulevard (booking):** businessId `f50eb2a9-392b-4333-8d8d-c11896b8c6c2`,
  gaMeasurementId `G-W49NF1X4DL`. Overlay is **domain-gated** in Boulevard's
  dashboard.
- **Go HighLevel (CRM lead form):** form id `pWjEMDMEjO7FhkjpUGRC` on
  `links.injectmarketing.io`; loaded with their `form_embed.js`.
- **Auth:** none in-app (no user accounts). "Booking" is external (Boulevard).
- **Database / storage:** none. Content is in-repo (`site.ts`); media is on
  Cloudinary; leads/reviews live in GHL/Google respectively.
