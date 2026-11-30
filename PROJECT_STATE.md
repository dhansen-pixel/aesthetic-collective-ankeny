# Project State

_Last updated: 2026-06-06_

## Project Overview

**Aesthetic Collective** — the production marketing website for a luxury medical
spa at 6750 Westown Parkway, Suite 110, West Des Moines, IA. The site markets
the practice's treatments (injectables, laser/skin resurfacing, facials/skincare,
functional medicine), captures leads, and drives bookings.

- **What it does:** SEO-optimized, content-rich marketing site with live Google
  reviews, online booking (Boulevard overlay), and a first-visit lead-capture
  popup that feeds a CRM (Go HighLevel).
- **Current stage:** **Live in production** on the client's custom domain
  (`aestheticcollectives.com`) via Vercel. Built from a Claude Design handoff
  bundle, then iterated heavily with client feedback.
- **Key business goals:**
  1. Win local + non-branded organic SEO across the Des Moines metro (treatment
     + geo terms), per the original SEO audit.
  2. Convert visitors into booked consultations (Boulevard) and leads (GHL form).
  3. Project a premium, trustworthy, "nurse-led" brand (ICU-trained injectors).

## Current Status

### Recently completed
- **Cloudinary AI Vision enrichment shipped** (2026-06-06): analyzed all 246
  images, wrote SEO tags + ≤125-char alt text + 6 structured-metadata fields to
  every asset, and **renamed 245 public_ids** to geo-targeted SEO slugs
  (e.g. `west-des-moines-moxi-laser-treatment`). All hardcoded ids in
  `src/lib/cloudinary.ts` were synced; OG image id kept unchanged (preserve
  shared-link unfurls); Dr. Darya About-hero portrait overridden to
  `west-des-moines-dr-darya-hansen-headshot`. Verified: build passes, every new
  delivery URL 200s, old ids 404, OG + hero video intact. **Never deletes assets.**
  Deployed to prod (`2332e4d` → dpl_EWWEcFmPbmb2GAM5rVLnX2orGiSD).
- Full site built & deployed (18 routes / ~54 generated pages).
- **Live Google reviews** via Featurable (server-side, cached) — counts + review
  cards + an auto-advancing carousel on `/reviews`.
- **Boulevard self-booking overlay** wired to every "Book" CTA.
- **First-visit welcome popup** embedding the Go HighLevel `$100 voucher` form
  (lead → CRM); hardened + made full-screen/scrollable on mobile.
- **Custom domain live** (`aestheticcollectives.com`, apex A → Vercel `76.76.21.21`).
- Content corrections: removed IV Therapy; renamed PRF & PRP → "Rejuvenation
  Therapies" and PRP Microneedling → "Medical Microneedling" (Google PPC safety);
  added "Diamond Glow Facial"; swapped many service photos to named Cloudinary
  assets; added provider Instagram links; OG/link-preview image is the lounge photo.
- Mobile polish: utility bar no longer jumbles; hero content anchored low so the
  video is visible.

### In progress
- None actively in code. Site is stable and live.

### Known blockers / watch-items
- **Boulevard allowed-domains:** the booking overlay only renders on domains
  whitelisted in the Boulevard dashboard. Confirm `aestheticcollectives.com` is
  whitelisted (Manage Business → Client Experience), or the overlay silently
  won't open. It is verified working when hitting Vercel directly.
- **DNS cache:** apex cutover is correct, but some networks/resolvers may serve
  the old WordPress host until TTL (600s) expires. Cellular/incognito shows the
  new site; resolves on its own.
- **GHL form heading is in-iframe:** the "$100 GIFT VOUCHER / WEST DES MOINES"
  text inside the form is rendered by Go HighLevel (cross-origin) and can only
  be edited in the GHL form builder, not in this codebase.

## Active Priorities (top 5)

1. Confirm `aestheticcollectives.com` is in Boulevard's allowed-domains list so
   the booking overlay works on the live domain.
2. Verify lead flow end-to-end in Go HighLevel (form submissions arriving in the
   right pipeline).
3. Monitor SEO: submit `sitemap.xml` in Google Search Console; confirm canonical
   domain + 301s for renamed/removed pages.
4. Replace remaining placeholder/shared photos where the client wants
   service-specific imagery (Diamond Glow uses the generic facial photo; Laser
   Hair Removal / Vein / Peels kept legacy shots — no named uploads yet).
5. Keep these four project-memory docs current after each session.

## Next Recommended Actions

- Whitelist the live domain in Boulevard; re-test "Book Now" on the apex.
- Connect GA4 + Google Search Console (the original audit calls for this).
- When the client uploads named images for Diamond Glow / Laser Hair Removal /
  Vein / Peels, swap them in (`TREATMENT` map in `src/lib/cloudinary.ts`).
- Optionally connect GitHub→Vercel auto-deploy intentionally (currently deploys
  are done via CLI; the Git integration also exists — see DECISIONS.md).
