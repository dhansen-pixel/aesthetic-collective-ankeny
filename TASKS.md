# Tasks

_Last updated: 2026-06-06. Owner shorthand: **client** = Aesthetic Collective /
account owner (dashboard/DNS actions); **dev** = engineering on this repo._

## Current Sprint (active)

| Task | Status | Owner |
|---|---|---|
| **Cloudinary AI Vision enrichment** — ✅ DONE (2026-06-06): all 246 images enriched (tags + ≤125-char alt + 6 metadata fields) and 245 public_ids renamed to SEO slugs; site synced + deployed (`2332e4d`). The 6 metadata fields were created via Admin API; AI Vision quota was upgraded to 2.5M to finish. | **Done** | dev |
| Re-submit `sitemap.xml` to Google Search Console after the recrawl picks up new alt text / public_ids; spot-check rankings | To do | client → dev |
| Whitelist `aestheticcollectives.com` in Boulevard (Manage Business → Client Experience) so the booking overlay opens on the live domain | **Blocked on client** | client |
| Verify Go HighLevel leads from the welcome popup land in the correct CRM pipeline | To do | client |
| Confirm apex DNS fully propagated everywhere (old WP host stops answering once 600s TTL caches expire) | Monitoring | client |
| Keep PROJECT_STATE / ARCHITECTURE / DECISIONS / TASKS current each session | Ongoing | dev |

## Backlog (future work)

- Connect **GA4 + Google Search Console**; submit `sitemap.xml`; track keyword
  rankings (per the original SEO audit).
- Swap in service-specific photos when the client uploads named Cloudinary assets:
  **Diamond Glow** (currently the shared `facial` photo), **Laser Hair Removal**,
  **Leg & Facial Vein Laser**, **Micro/Nano Laser Peels** (kept legacy shots).
- Decide on **GitHub→Vercel auto-deploy** (push-to-deploy) vs. continuing manual
  CLI deploys; if enabling, ensure commit-author email rule is respected.
- Wire the **booking form on `/contact`** to a real backend or to Boulevard/GHL
  (currently a cosmetic success-state form).
- Consider deepening the 5 suburb location landers with genuinely local content
  (neighborhoods, drive routes, area reviews) for ranking durability.
- Add real blog content / `Article` posts (the months-3–6 content engine).
- Optional: split the single dark tone (`#33342F`) into two steps if larger dark
  sections should be darker than the nav (noted in the original design handoff).
- Optional: hook up a custom-domain email-capture confirmation / thank-you UX.

## Completed Recently

- Anchored homepage hero content (text, buttons, reviews) to the bottom of the
  video so more of the video shows (`0edf375`).
- Welcome popup mobile fix: full-screen, whole-popup scroll, bigger close button,
  removed duplicate headline on mobile (`1ed70cc`); voucher-focused copy + iframe
  kept mounted on close (`3fce213`, `48a4aa3`).
- Hero text cleanup (removed big white H1 → small beige line), removed Boulevard
  "Login" link, swapped DaryaNov7 → "elena-patient" photo (permission) (`bdd126b`).
- Lounge photo as OG/link-preview image (`9076c10`).
- Utility bar no longer jumbles on phones (`6d0a02f`).
- Boulevard booking overlay on all Book CTAs (`0831c51`).
- Live Google reviews via Featurable, server-side + carousel (`c16287a`).
- Removed `/pricing` + all prices sitewide (`abaf30d`).
- Service/content batch: IV removed, PRF/PRP & PRP-microneedling renamed, Diamond
  Glow added, photos swapped, provider Instagram links (`85e294a`).
- Brand favicon set + removed hero subheading (`c9b56c5`).
- About: correct Darya photo; provider team slider (earlier session).
- Initial full build + deploy + custom domain live (earlier session).

## Technical Debt

- **Build cache artifacts:** stale `.next/* 2.ts` / `* 2.d.ts` duplicate files can
  appear and trip `tsc --noEmit` with spurious "duplicate identifier" errors. Fix:
  `rm -rf .next` then rebuild. Not a real type error. (A bare `src/app/2.tsx` was
  seen in an `ls` glob once but is **not** a tracked file.)
- **`NAP.reviewCount` (262)** is a hardcoded fallback; real count is live from
  Featurable. Keep the fallback roughly in sync if Featurable is ever removed.
- **`/contact` `BookForm`** is cosmetic (no backend). Either wire it up or replace
  with the booking/GHL flow for consistency.
- **`BookForm.tsx`** is now only used on `/contact` (since `/book` auto-opens the
  Boulevard overlay) — confirm it's still wanted, else remove.
- **Shared/placeholder imagery:** several services share photos (see Backlog) —
  swap to dedicated shots when available.
- **Image gravity on category heroes:** the laser-treatments category hero uses a
  banner-heavy marketing graphic (`PRODUCT.moxiGraphic`); could be swapped for a
  cleaner room/treatment shot if desired.
- **Mixed styling approach:** heavy inline styles + a growing `globals.css`. Fine
  at this size; if it grows, consider CSS modules or a token-driven utility layer.
