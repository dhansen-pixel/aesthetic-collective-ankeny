// site-config.ts — THE launch switch for the Ankeny site.
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  SITE_STATUS = "coming-soon"  → Coming Soon home, plus /services and   │
// │                                 one page per home-preview service.     │
// │                                 Unknown URLs 404. /about and /contact  │
// │                                 308 to /. /faq, /team, /opening-list    │
// │                                 308 to the matching homepage anchor.    │
// │  SITE_STATUS = "open"         → the full site (home, services,         │
// │                                 providers, contact/location)           │
// └──────────────────────────────────────────────────────────────────────┘
//
// Flipping this one value is the only code change needed to go live. Before
// you flip it, fill in the TODO values in LAUNCH below — while any are still
// null, the open site shows a visible "TODO" in their place (and the build
// prints a warning) so nothing invented ever goes live.

export type SiteStatus = "coming-soon" | "open";

export const SITE_STATUS: SiteStatus = "coming-soon";

export const IS_OPEN = SITE_STATUS === ("open" as SiteStatus);

/** Opening window shown on the Coming Soon page. */
export const OPENING = "Spring 2027";

/**
 * Launch details that don't exist yet. Leave as `null` until confirmed — they
 * are deliberately NOT copied from the West Des Moines site.
 */
export const LAUNCH = {
  /** TODO: Ankeny phone number, display format, e.g. "(515) 555-0123". */
  phone: null as string | null,
  /** TODO: Ankeny hours, one line per row, e.g. ["Mon–Fri: 9 AM – 5 PM"]. */
  hours: null as string[] | null,
  /** TODO: Ankeny online-booking URL (e.g. its Boulevard link). */
  bookingUrl: null as string | null,
  /** TODO: Ankeny contact email, if it has its own. */
  email: null as string | null,
  /** TODO: Ankeny Instagram URL, if it has its own. */
  instagram: null as string | null,
  /** TODO: Google Tag Manager container ID for Ankeny (e.g. "GTM-XXXXXXX"). */
  gtmId: null as string | null,
} as const;

/** Visible stand-in for a missing launch value. */
export const todo = (what: string) => `TODO: ${what}`;

/** Names of launch values still missing — logged at build time in open mode. */
export const MISSING_LAUNCH_VALUES = Object.entries(LAUNCH)
  .filter(([, v]) => v === null)
  .map(([k]) => k);

if (IS_OPEN && MISSING_LAUNCH_VALUES.length > 0 && typeof window === "undefined") {
  console.warn(
    `[site-config] SITE_STATUS is "open" but these launch values are still TODO: ${MISSING_LAUNCH_VALUES.join(", ")}`
  );
}

/**
 * The West Des Moines location — where people can book in the meantime (Coming
 * Soon page) and the sister-site link in the footer. These are WDM's existing,
 * live contact methods; nothing new.
 */
export const WDM = {
  name: "West Des Moines",
  url: "https://aestheticcollectives.com",
  bookUrl: "https://aestheticcollectives.com/book",
  phone: "(515) 220-1838",
  phoneRaw: "5152201838",
} as const;
