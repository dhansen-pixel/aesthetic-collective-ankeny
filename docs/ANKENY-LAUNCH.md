# Ankeny launch checklist

## 1. Values to fill in (`src/lib/site-config.ts` → `LAUNCH`)
| Key | What | Shown where while missing |
|---|---|---|
| `phone` | Ankeny phone number | header, footer, contact, CTAs ("TODO: Ankeny phone") |
| `hours` | Ankeny hours (one string per line) | footer, contact, location section |
| `bookingUrl` | Ankeny online-booking link (e.g. Boulevard) | every Book button ("TODO: booking link") |
| `email` | Ankeny email (optional) | hidden until set |
| `instagram` | Ankeny Instagram (optional) | hidden until set |
| `gtmId` | Google Tag Manager container ID | GTM not loaded until set |

## 2. Content questions (in code as `TODO` comments)
- **Mia Mattingly, Client Coordinator** (`src/lib/site.ts`, TEAM): headshot (coming
  later — the brand mark shows until then) and a short bio.
- **Cassidy Cox, ARNP**: Medical Director & Nurse Practitioner Injector. Bio,
  photo (`/team/cassidy-cox.jpg`), Instagram (`@injector_cassidy`), and specialties
  (Injectables, Facial Balancing, Functional Medicine) are on the coming-soon
  team section, About, `/faq`, and `llms.txt`.
- **Providers**: roles confirmed (Allie + Diana injectors, Jaclyn esthetician). Their
  bios are verbatim WDM bios; Allie's and Jaclyn's mention laser services, which
  Ankeny won't offer — edit if you want Ankeny-specific bios. Allie's and
  Jaclyn's portraits are `/team/allie-arthur.jpg` and `/team/jaclyn-campioni.jpg`.
- **Medical reviewer**: WDM service pages say "Medically reviewed by <Medical
  Director>". Who should it be for Ankeny? (Line is omitted until confirmed.)
- **Claims in the copied WDM service copy** (kept verbatim, please confirm for
  Ankeny): "ICU-trained nurses and nurse practitioners", "complimentary consultation".
- **Pricing**: decided — no per-unit Botox price on the Ankeny site (WDM's "$12 per
  unit" lines were removed).
- **Photos**: hero, page heroes and OG image use WDM treatment photos (no WDM interior
  shots). Swap in Ankeny photos when available.
- **Privacy policy**: an Ankeny privacy policy page (the WDM one names the WDM practice).

## 3. Pointing www.ac-ankeny.com at the site (do not do until approved)
1. GitHub: the repo is `michaelforreal/aesthetic-collective-ankeny`.
2. Vercel: **Add New → Project → Import** that repo (framework: Next.js, defaults).
   No environment variables are required.
3. Vercel → Project → **Settings → Domains**: add `www.ac-ankeny.com` and
   `ac-ankeny.com`; set `ac-ankeny.com` to **redirect to** `www.ac-ankeny.com`
   (the site's canonical URLs use `www`).
4. At the domain registrar's DNS:
   - `www` → **CNAME** → the value Vercel shows (typically `cname.vercel-dns.com`)
   - apex `@` → **A** → the IP Vercel shows (typically `76.76.21.21`)
   - Remove any conflicting existing A/CNAME records for `@` / `www`.
5. Wait for Vercel to show both domains as "Valid Configuration" (SSL is automatic).
6. Google Search Console: add the `https://www.ac-ankeny.com` property and submit
   `https://www.ac-ankeny.com/sitemap.xml`.

## 4. Going live
Fill section 1, then set `SITE_STATUS = "open"` in `src/lib/site-config.ts`, push, deploy.
