// Pre-launch copy for the coming-soon home page.
// Each PRELAUNCH_SERVICES entry has a public page at /services/<id>.
// STANDALONE_PRELAUNCH_PAGES are extra public pages that are not home cards
// (see ./prelaunch-pages.ts).
//
// Service names are the Ankeny list for this phase: no laser category, no
// Dysport, and no prices. Team credentials, titles, bios, and photo ids are
// copied from the West Des Moines repo (michaelforreal/aesthetic-collective):
//   - src/lib/site.ts — TEAM entries allie-arthur, diana-cavan, jaclyn-campioni
//   - src/lib/cloudinary.ts — TEAM_PHOTO.allie, TEAM_PHOTO.diana, TEAM_PHOTO.jaclyn
// Mia does not appear in that repo, so this page shows her first name only.
// Allie's and Jaclyn's specialty sentences omit laser and HydraFacial.

import { TEAM_PHOTO } from "./cloudinary";
import { NAP, SITE_URL } from "./site";
import { OPENING, WDM } from "./site-config";
import type { FAQ } from "./site";

/** Absolute URLs cited in the home FAQ. The page links them in place. */
export const PRELAUNCH_MWL_URL = `${SITE_URL}/services/medical-weight-loss`;
export const PRELAUNCH_OPENING_LIST_URL = `${SITE_URL}/#opening-list`;

export const PRELAUNCH_META_DESCRIPTION =
  "Opening Spring 2027 at 1345 SW Park Square Dr, Suite 102, Ankeny. Join the list for injectables, fillers, facials, and wellness, or book West Des Moines.";

export type PrelaunchService = {
  id: string;
  name: string;
  products: readonly string[];
  description: string;
};

export const PRELAUNCH_SERVICES: readonly PrelaunchService[] = [
  {
    id: "injectables",
    name: "Injectables",
    products: ["Botox", "Xeomin", "Daxxify", "Jeuveau"],
    description: "Injectables planned for Ankeny: Botox, Xeomin, Daxxify, and Jeuveau.",
  },
  {
    id: "fillers",
    name: "Dermal Fillers & Biostimulators",
    products: ["Belotero", "RHA", "Radiesse"],
    description: "Dermal fillers and biostimulators planned for Ankeny: Belotero, RHA, and Radiesse.",
  },
  {
    id: "lip-filler",
    name: "Lip Filler",
    products: [],
    description: "Lip filler is planned as its own treatment.",
  },
  {
    id: "facials",
    name: "Facials",
    products: ["Custom Facials", "Diamond Glow", "Medical Microneedling", "Dermaplaning"],
    description:
      "Facials and skin treatments planned for Ankeny: Custom Facials, Diamond Glow, Medical Microneedling, and Dermaplaning.",
  },
  {
    id: "wellness",
    name: "Functional Medicine & Wellness",
    products: ["Hormone Therapy", "Medical Weight Loss"],
    description: "Functional medicine and wellness planned for Ankeny: Hormone Therapy and Medical Weight Loss.",
  },
];

/**
 * Public coming-soon service pages that are not home-preview cards.
 * Medical weight loss stays a Functional Medicine & Wellness product and
 * also has its own page.
 */
export const STANDALONE_PRELAUNCH_PAGES: readonly { id: string; name: string }[] = [
  { id: "medical-weight-loss", name: "Medical Weight Loss" },
];

export type PrelaunchPerson = {
  id: string;
  /** Shown on the page. Last names are not displayed. */
  firstName: string;
  /** Present only when the West Des Moines profile includes it. */
  credentials?: string;
  role?: string;
  bio?: string;
  /** Cloudinary public id, only when the West Des Moines profile has a photo. */
  photoId?: string;
};

export const PRELAUNCH_TEAM: readonly PrelaunchPerson[] = [
  {
    id: "allie",
    firstName: "Allie",
    credentials: "BSN, RN",
    role: "Nurse Injector",
    photoId: TEAM_PHOTO.allie,
    bio: "Allie is a detail-oriented nurse injector with 5+ years of patient care, most recently in the neonatal ICU. She specializes in neurotoxins, dermal fillers and microneedling — always with a careful, natural touch.",
  },
  {
    id: "diana",
    firstName: "Diana",
    credentials: "RN",
    role: "Nurse Injector",
    photoId: TEAM_PHOTO.diana,
    bio: "A registered nurse with an acute-care and aesthetics background, Diana is pursuing her Doctor of Nursing Practice. She creates personalized, comfortable experiences across Botox, fillers, medical microneedling and skin-health treatments.",
  },
  {
    id: "jaclyn",
    firstName: "Jaclyn",
    credentials: "LE",
    role: "Licensed Esthetician",
    photoId: TEAM_PHOTO.jaclyn,
    bio: "Jaclyn is a licensed esthetician with a passion for helping patients feel confident in their own skin. A 2024 esthetics graduate, she specializes in microneedling, custom facials and targeted care for acne-prone skin.",
  },
  {
    id: "mia",
    firstName: "Mia",
  },
];

/**
 * Educational guides that stay public while SITE_STATUS is "coming-soon".
 * Each App Router page lives at the same path under src/app.
 */
export const NEUROMODULATOR_GUIDE_PATH =
  "/guides/botox-vs-xeomin-vs-jeuveau-vs-daxxify";

export const BOTOX_DURATION_GUIDE_PATH = "/guides/how-long-does-botox-last";

const PUBLIC_GUIDE_PATHS: readonly string[] = [NEUROMODULATOR_GUIDE_PATH, BOTOX_DURATION_GUIDE_PATH];

/** Paths that stay public while SITE_STATUS is "coming-soon". */
export function isComingSoonPublicPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/about") return true;
  if (path === "/services" || PUBLIC_GUIDE_PATHS.includes(path)) return true;
  if (PRELAUNCH_SERVICES.some((service) => path === `/services/${service.id}`)) return true;
  return STANDALONE_PRELAUNCH_PAGES.some((page) => path === `/services/${page.id}`);
}

function serviceList(): string {
  const parts = PRELAUNCH_SERVICES.map((s) =>
    s.products.length > 0 ? `${s.name} (${s.products.join(", ")})` : s.name
  );
  if (parts.length < 2) return parts.join("");
  return `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
}

/**
 * FAQ copy for the coming-soon home page. The same strings are rendered in
 * the HTML and emitted as the page's single FAQPage node.
 */
export function prelaunchFaqs(): FAQ[] {
  return [
    { q: "When does the Ankeny location open?", a: `${OPENING}.` },
    { q: "Where is it?", a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.` },
    {
      q: "Is it connected to Aesthetic Collective in West Des Moines?",
      a: `Yes. Ankeny is the third location of Aesthetic Collective and is connected to Aesthetic Collective in West Des Moines: ${WDM.url}.`,
    },
    {
      q: "Can I get care before it opens?",
      a: `Yes. Medical weight loss is available now to Ankeny patients through virtual appointments: ${PRELAUNCH_MWL_URL}. Injectables are available now at West Des Moines: ${WDM.url}.`,
    },
    {
      q: "Can I book now?",
      a: `Yes. Book at West Des Moines: ${WDM.bookUrl} or ${WDM.phone}.`,
    },
    {
      q: "Which services will be offered?",
      a: `The Services section on this page lists what Ankeny plans to offer, and each one links to its own page: ${serviceList()}.`,
    },
    {
      q: "How do I hear when it opens?",
      a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
    },
    {
      q: "How do I hear about opening specials?",
      a: "Join the opening list on this page.",
    },
  ];
}

const FAQ_BANNED: readonly RegExp[] = [
  /plano/i,
  /\blaser\b/i,
  /dysport/i,
  /\$/,
  /\bprices?\b/i,
  /\bpricing\b/i,
  /medically reviewed/i,
];

function assertPrelaunchFaqs() {
  const faqs = prelaunchFaqs();
  const questions = faqs.map((faq) => faq.q);
  if (new Set(questions).size !== questions.length) {
    throw new Error("Coming-soon home FAQ has a duplicate question");
  }

  const opening = faqs.find((faq) => faq.q === "When does the Ankeny location open?");
  if (opening?.a !== `${OPENING}.`) {
    throw new Error("Opening FAQ must answer with the season only");
  }

  const where = faqs.find((faq) => faq.q === "Where is it?");
  const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.`;
  if (where?.a !== address) throw new Error("Location FAQ must use the published address");

  const connected = faqs.find((faq) => faq.q === "Is it connected to Aesthetic Collective in West Des Moines?");
  if (!connected?.a.startsWith("Yes.") || !connected.a.includes(WDM.url)) {
    throw new Error("Connection FAQ must say yes and cite the West Des Moines site");
  }

  const care = faqs.find((faq) => faq.q === "Can I get care before it opens?");
  if (
    !care?.a.includes("available now") ||
    !care.a.includes("virtual appointments") ||
    !care.a.includes(PRELAUNCH_MWL_URL) ||
    !care.a.includes("Injectables are available now at West Des Moines")
  ) {
    throw new Error("Care FAQ must cite virtual medical weight loss and West Des Moines injectables");
  }

  const hear = faqs.find((faq) => faq.q === "How do I hear when it opens?");
  if (!hear?.a.includes(PRELAUNCH_OPENING_LIST_URL)) {
    throw new Error("Opening-list FAQ must cite the signup");
  }

  const blob = faqs.flatMap((faq) => [faq.q, faq.a]).join("\n");
  for (const pattern of FAQ_BANNED) {
    if (pattern.test(blob)) throw new Error(`Coming-soon home FAQ matches ${pattern}`);
  }
}

assertPrelaunchFaqs();
