# Decision Log

_Last updated: 2026-06-06. Newest first._

Each entry: **Date · Decision · Reasoning · Alternatives · Impact.**

---

### 2026-06-06 · Execute AI Vision enrichment: enrich all + rename all public_ids
- **Decision:** Ran the enrichment tool in full across all 246 images — wrote
  tags + ≤125-char alt + 6 structured-metadata fields, and **renamed 245
  public_ids** to SEO slugs (`--rename-public-ids --write`), syncing every
  hardcoded id in `src/lib/cloudinary.ts`. Two overrides: kept the OG image id
  (`Screenshot_2024-...hyobd8`) unchanged, and forced Dr. Darya's About-hero
  portrait to `west-des-moines-dr-darya-hansen-headshot` (the AI gave it a
  generic name). Client upgraded the AI Vision add-on to a 2.5M-token quota
  (the included 100k only covered ~28 images at ~3.3k tokens/image).
- **Reasoning:** Client explicitly asked to "run them all... and change the
  public ids of them all as well and update the entire website to match so
  nothing is broken." SEO slugs help image search; metadata/alt help a11y + SEO.
  OG id kept so already-shared links keep their unfurl. Hardened the tool first
  (crash-safe report writes + `--resume`, a read-only `preflight.ts` collision
  audit, and `verifySync()` that fails loudly on any stale/missing id) because
  background runs in this environment were being reaped ~every 10 min and a
  rename that doesn't sync to code = a broken live image.
- **Alternatives:** Tags+alt+metadata only, no renames (safer, was the earlier
  plan); rename without geo prefixes; enum metadata fields (rejected — would
  reject the AI's free-form values, so used `string` fields).
- **Impact:** All delivery URLs are now descriptive SEO slugs; verified live
  (build passes, new URLs 200, old ids 404, OG + hero video intact). Collisions
  de-duped with numeric suffixes (e.g. 23 `…team-member`, 18 `…lip-filler-
  before-after`). **Never deletes** — `rename` is non-destructive; a new→old
  rollback map exists. Future image edits: edit ids in `src/lib/cloudinary.ts`.

### 2026-06-06 · Cloudinary AI Vision enrichment as a standalone TS CLI
- **Decision:** Build the AI Vision asset enrichment as an admin **CLI** in
  `scripts/cloudinary-enrich/` (its own ESM `package.json`, run via `tsx`), with
  `analyze` (read-only report) and `apply` (write-back) modes. Analysis uses the
  AI Vision REST endpoint directly (`ai_vision_general` + `ai_vision_tagging`);
  write-back uses the Cloudinary Node SDK Admin API (`update`, optional `rename`).
- **Reasoning:** AI Vision's `analyze` is **not** in the Node SDK or the
  read-only Cloudinary MCP, and it requires API key+secret (admin creds) — which
  the website does not have and should not. A separate CLI keeps those creds out
  of the Next runtime. The add-on only *returns* analysis (no auto-persist), so a
  dedicated apply step is required anyway. Docs:
  cloudinary.com/documentation/cloudinary_ai_vision_addon.
- **Alternatives:** Use the MCP `asset-update` interactively (no AI Vision access,
  not repeatable/scalable for ~291 assets); a Next API route (would expose admin
  creds in the app); Imagga/Google auto-tagging add-ons (less brand-specific than
  AI Vision tag_definitions + prompts).
- **Impact:** Repeatable, safe (dry-run default, never deletes, confidence-gated,
  125-char alt, token-quota aware), images-only. Needs the client to supply
  `CLOUDINARY_API_KEY/SECRET` and to create 6 structured-metadata fields for the
  metadata write-back. `--rename-public-ids` also syncs hardcoded IDs in
  `src/lib/*` so the live site never breaks.

---

### 2026-06-05 · Embed Go HighLevel lead form in a first-visit popup
- **Decision:** Add a `WelcomePopup` (client, localStorage-gated, ~1.5s delay)
  that embeds the GHL `$100 voucher` form iframe; on mobile it's full-screen and
  the whole popup scrolls (overlay is the scroll container), iframe stays mounted.
- **Reasoning:** Capture new-patient leads into the CRM on first visit, mirroring
  the old WP site's voucher popup but on-brand. Iframe kept mounted so a submit
  in progress is never torn down. Full-screen mobile + whole-popup scroll fixes
  users getting stuck on a fixed header.
- **Alternatives:** Build a native form posting to GHL's API (more work, more to
  maintain, loses GHL's built-in automations); show the form only on a page.
- **Impact:** Leads flow to GHL. The form's internal heading/fields are styled by
  GHL inside the iframe and can only be changed in the GHL form builder.

### 2026-06-05 · Use a Cloudinary photo as the OG / link-preview image
- **Decision:** Point `og:image`/`twitter:image` at a Cloudinary URL
  (`OG_IMAGE_URL`, the "link_preview_space_wide" lounge photo cropped to 1200×630)
  and remove the generated `opengraph-image.tsx` route.
- **Reasoning:** Client wanted shared links to unfurl with a real photo of the
  space, not a generated text card. Cloudinary crops a tall source to OG size.
- **Alternatives:** Keep the generated `ImageResponse` card; use a static file in
  `/public`.
- **Impact:** Cleaner, recognizable link previews. One OG image, no duplicate tags.

### 2026-06-05 · Boulevard booking via overlay on every Book CTA
- **Decision:** Load Boulevard's injector site-wide (`BoulevardScript`, lazyOnload
  → `blvd.init`) and make every Book button call `blvd.openBookingWidget()`
  (`BookButton`), falling back to `/book` (which auto-opens the overlay).
- **Reasoning:** Real booking flow into Boulevard; programmatic open is more
  reliable than `#book-now` href binding with client-side routing.
- **Alternatives:** Link to the hosted `blvd.me/...` page (leaves the site);
  Boulevard's `#book-now` data-href.
- **Impact:** Unified booking UX. **Caveat:** Boulevard gates the overlay by
  allowed domain — the live domain must be whitelisted in their dashboard.

### 2026-06-05 · Rename PRF/PRP & PRP-Microneedling; remove IV; add Diamond Glow
- **Decision:** "PRF & PRP" → **Rejuvenation Therapies** and "PRP Microneedling"
  → **Medical Microneedling** (scrub PRF/PRP from visible copy); remove **IV
  Therapy** entirely; add **Diamond Glow Facial**. 301-redirect old slugs.
- **Reasoning:** Client requirement — Google Ads (PPC) flags PRF/PRP terms,
  risking account suspension; they don't offer IV. Diamond Glow is a real service.
- **Alternatives:** Keep names and risk PPC; leave dead pages (SEO 404s).
- **Impact:** Safer PPC, accurate menu. Redirects preserve SEO equity. Data-driven
  sitemap auto-updated.

### 2026-06-05 · Custom domain on Vercel via GoDaddy A record (apex)
- **Decision:** Keep GoDaddy nameservers; point apex `A` → Vercel `76.76.21.21`,
  `www` CNAME → Vercel. Canonical = apex (non-www).
- **Reasoning:** Minimal change; avoids re-creating email/DMARC records that a
  nameserver switch to Vercel would require.
- **Alternatives:** Switch nameservers to Vercel (auto-apex but must re-add all
  DNS incl. MX/DMARC — higher risk).
- **Impact:** Live on the real domain. Cutover delayed only by DNS cache (600s TTL,
  GoDaddy minimum). The site's metadata canonical already used this domain.

### 2026-06-05 · Live Google reviews via Featurable v1, server-side
- **Decision:** Fetch reviews server-side from Featurable's **v1** widget API with
  `import "server-only"`; ISR-cache 6h; fall back to curated `REVIEWS`.
- **Reasoning:** Featurable docs require server-side fetch (key must stay secret).
  Server-side lets us render through our own AC-branded cards (SDK would impose
  Featurable's styling). v2 returns example data for this widget; v1 has real data.
- **Alternatives:** `@featurable/react` SDK (client-side, exposes key, off-brand);
  hardcode review counts.
- **Impact:** Counts + review cards update as Google updates (~6h). Hardcoded "259"
  replaced by live `totalReviewCount` (~262). `NAP.reviewCount` kept as fallback.

### 2026-06-04 · Custom next/image loader for Cloudinary; local assets pass through
- **Decision:** `loaderFile: ./src/lib/image-loader.ts` routes bare public_ids
  through Cloudinary `f_auto,q_auto`; `/`-prefixed and `.svg` paths return as-is.
- **Reasoning:** All photography lives on Cloudinary (already optimized); local
  brand SVGs in `/public` are not on Cloudinary and 404 if rewritten.
- **Alternatives:** `unoptimized` everywhere; per-image full URLs.
- **Impact:** One delivery path. Local `<Image>` for `/brand/*.svg` needs
  `unoptimized` to avoid a loader-width warning.

### 2026-06-04 · Recreate the design in Next.js (not copy the prototype)
- **Decision:** Build a fresh Next.js 16 App-Router app from the Claude Design
  handoff (React/Babel prototype + tokens), porting tokens/components, not the
  prototype's internals. Content/data centralized in `src/lib/site.ts`.
- **Reasoning:** Handoff readme said recreate pixel-faithfully in production tech;
  prototype was throwaway. A typed data layer keeps the large content set + SEO
  in sync (sitemap, schema generated from it).
- **Alternatives:** WordPress (the old stack); ship the prototype as-is.
- **Impact:** Maintainable, SEO-strong site. Figtree self-hosted (was a CDN
  substitution in the prototype); Lucide kept as the icon set.

### 2026-06-04 · Deploy via Vercel CLI; commit author must be the GitHub email
- **Decision:** Deploy with `vercel deploy --prod` (CLI). Commit author email
  **must** be `mjh.hansen@outlook.com` (the GitHub-account email).
- **Reasoning:** The `deploy_to_vercel` MCP only instructs to run the CLI. Commits
  authored as `...@users.noreply.github.com` cause Vercel's Git integration to
  mark deploys **BLOCKED** (can't identify author), with zero build events.
- **Alternatives:** Rely solely on the Git integration (races/blocks); other auth.
- **Impact:** Reliable deploys. Push first, then CLI-deploy (don't race the two).
