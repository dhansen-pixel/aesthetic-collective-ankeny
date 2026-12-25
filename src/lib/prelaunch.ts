// Pre-launch copy for the coming-soon home page.
// Each PRELAUNCH_SERVICES entry has a public page at /services/<id>.
// STANDALONE_PRELAUNCH_PAGES are extra public pages that are not home cards
// (see ./prelaunch-pages.ts).
//
// Service names are the Ankeny list for this phase: no laser category. Dysport
// appears only in the sentence "we don't carry Dysport". The only price is
// medical weight loss. Allie, Diana, and Jaclyn credentials, titles, and bios
// are copied from the West Des Moines repo. Diana's photo id is too; Allie's
// and Jaclyn's portraits are the local studio files.
// (michaelforreal/aesthetic-collective):
//   - src/lib/site.ts — TEAM entries allie-arthur, diana-cavan, jaclyn-campioni
//   - src/lib/cloudinary.ts — TEAM_PHOTO.allie, TEAM_PHOTO.diana, TEAM_PHOTO.jaclyn
// Mia does not appear in that repo, so this page shows her first name only.
// Allie's and Jaclyn's specialty sentences omit laser and HydraFacial.
// Cassidy Cox is listed with the Ankeny details provided for this site:
// full name, ARNP, Medical Director & Nurse Practitioner Injector, bio,
// photo /team/cassidy-cox.jpg, Instagram, and specialties.

import { TEAM_PHOTO } from "./cloudinary";
import { NAP, SITE_URL } from "./site";
import { OPENING, WDM } from "./site-config";
import type { FAQ } from "./site";

/** Absolute URLs cited in the home FAQ. The page links them in place. */
export const PRELAUNCH_MWL_URL = `${SITE_URL}/services/medical-weight-loss`;
export const PRELAUNCH_OPENING_LIST_URL = `${SITE_URL}/#opening-list`;
export const PRELAUNCH_INJECTABLES_URL = `${SITE_URL}/services/injectables`;
export const PRELAUNCH_LIP_FILLER_URL = `${SITE_URL}/services/lip-filler`;
export const PRELAUNCH_MICRONEEDLING_URL = `${SITE_URL}/services/medical-microneedling`;

/** The only price the coming-soon site may publish, and only for medical weight loss. */
export const MEDICAL_WEIGHT_LOSS_PRICE = "Starts at $399 every 4–6 weeks";

/** Shared wording so the home FAQ and the injectables FAQ stay identical. */
export const DYSPORT_SENTENCE = "we don't carry Dysport";
export const COMPLIMENTARY_CONSULT_QUESTION = "What should I expect at a complimentary consultation?";
export const COMPLIMENTARY_CONSULT_SENTENCE =
  "The West Des Moines booking page calls that visit a complimentary consultation.";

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
    products: ["Custom Facials", "Medical Microneedling", "Dermaplaning"],
    description:
      "Facials and skin treatments planned for Ankeny: Custom Facials, Medical Microneedling, and Dermaplaning.",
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
  { id: "medical-microneedling", name: "Medical Microneedling" },
];

export type PrelaunchPerson = {
  id: string;
  /** Shown on the page. Last names are not displayed unless `name` is set. */
  firstName: string;
  /** Full name, when the Ankeny listing uses it. */
  name?: string;
  /** Present only when the published profile includes it. */
  credentials?: string;
  role?: string;
  bio?: string;
  /** Cloudinary public id, only when a published photo exists. */
  photoId?: string;
  instagram?: string;
  tags?: readonly string[];
};

/** Shared opening-team sentence for the homepage, About, and /faq. */
export const OPENING_TEAM_SENTENCE =
  "Cassidy Cox, ARNP, is Medical Director & Nurse Practitioner Injector. Allie, Diana, Jaclyn, and Mia are joining from Aesthetic Collective West Des Moines.";

export function prelaunchDisplayName(person: PrelaunchPerson): string {
  return person.name ?? person.firstName;
}

export const PRELAUNCH_TEAM: readonly PrelaunchPerson[] = [
  {
    id: "cassidy",
    firstName: "Cassidy",
    name: "Cassidy Cox",
    credentials: "ARNP",
    role: "Medical Director & Nurse Practitioner Injector",
    photoId: TEAM_PHOTO.cassidy,
    instagram: "https://www.instagram.com/injector_cassidy/",
    tags: ["Injectables", "Facial Balancing", "Functional Medicine"],
    bio: "With six years of acute-care nursing, most recently in the operating room, Cassidy is a board-certified nurse practitioner who brings a fresh passion for aesthetics and functional medicine. She's dedicated to a personalized experience built on precision, detail and facial harmony.",
  },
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

export const PRELAUNCH_DURATION_GUIDE_URL = `${SITE_URL}${BOTOX_DURATION_GUIDE_PATH}`;
export const PRELAUNCH_COMPARISON_GUIDE_URL = `${SITE_URL}${NEUROMODULATOR_GUIDE_PATH}`;

const PUBLIC_GUIDE_PATHS: readonly string[] = [NEUROMODULATOR_GUIDE_PATH, BOTOX_DURATION_GUIDE_PATH];

/** Paths that stay public while SITE_STATUS is "coming-soon". */
export function isComingSoonPublicPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/about" || path === "/faq" || path === "/accessibility") return true;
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
      a: `Yes. Book at West Des Moines: ${WDM.bookUrl} or ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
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
    {
      q: "Which neuromodulators are planned for Ankeny?",
      a: `Botox, Xeomin, Daxxify, and Jeuveau. The Ankeny list is those four, and ${DYSPORT_SENTENCE}. The injectables page is ${PRELAUNCH_INJECTABLES_URL}.`,
    },
    {
      q: "Is lip filler planned for Ankeny?",
      a: `Yes. Lip filler is planned as its own treatment: ${PRELAUNCH_LIP_FILLER_URL}. A specific product has not been named. Lip filler is separate from Botox, Xeomin, and Jeuveau.`,
    },
    {
      q: COMPLIMENTARY_CONSULT_QUESTION,
      a: `Ankeny does not take appointments yet. Book at West Des Moines: ${WDM.bookUrl} or ${WDM.phone}. That phone number is West Des Moines, not Ankeny. ${COMPLIMENTARY_CONSULT_SENTENCE} You can ask about Botox, Xeomin, Jeuveau, or lip filler. A provider decides whether treatment is appropriate. This is general information, not medical advice.`,
    },
    {
      q: "How do appointments work while Ankeny is coming soon?",
      a: `Coming ${OPENING}. There is no exact opening date and no Ankeny booking link. Book at West Des Moines: ${WDM.bookUrl} or ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
    },
    {
      q: "How far ahead of an event should I book Botox or lip filler?",
      a: `This page does not set a number of days. Book at West Des Moines and tell the provider the date: ${WDM.bookUrl} or ${WDM.phone}. That phone number is West Des Moines, not Ankeny. For many people, Botox typically lasts about 3 to 4 months. The Botox Cosmetic prescribing information says the duration of effect for frown lines is approximately 3 to 4 months. That figure is how long the effect is described as lasting. It is not a deadline for booking before an event. How any one person responds is individual. Temporary swelling is common after lip filler.`,
    },
    {
      q: "How long does Botox last?",
      a: `For many people, Botox typically lasts about 3 to 4 months. The Botox Cosmetic prescribing information says the duration of effect for frown lines between the eyebrows (glabellar lines) is approximately 3 to 4 months. How any one person responds is individual. This page does not say how long a Daxxify effect lasts. The guide is ${PRELAUNCH_DURATION_GUIDE_URL}.`,
    },
    {
      q: "How long do Xeomin and Jeuveau last?",
      a: `For many people, Xeomin and Jeuveau typically last about 3 to 4 months. The Xeomin prescribing information says the typical duration of effect of each treatment is up to 12 to 16 weeks, and that this may vary by person. Jeuveau's prescribing information does not state a duration, so this page does not treat about 3 to 4 months as a Jeuveau label claim. How any one person responds is individual. The guide is ${PRELAUNCH_DURATION_GUIDE_URL}.`,
    },
    {
      q: "How much does virtual medical weight loss cost?",
      a: `${MEDICAL_WEIGHT_LOSS_PRICE}. It is available now through virtual appointments: ${PRELAUNCH_MWL_URL}. The Ankeny office opens ${OPENING}.`,
    },
  ];
}

const FAQ_BANNED: readonly RegExp[] = [
  /plano/i,
  /\btexas\b/i,
  /\blaser\b/i,
  /dysport/i,
  /\$/,
  /\bprices?\b/i,
  /\bpricing\b/i,
  /medically reviewed/i,
];

function requireFaq(faqs: FAQ[], question: string): FAQ {
  const faq = faqs.find((item) => item.q === question);
  if (!faq) throw new Error(`Coming-soon home FAQ is missing: ${question}`);
  return faq;
}

function assertPrelaunchFaqs() {
  const faqs = prelaunchFaqs();
  const questions = faqs.map((faq) => faq.q);
  if (new Set(questions).size !== questions.length) {
    throw new Error("Coming-soon home FAQ has a duplicate question");
  }

  const opening = requireFaq(faqs, "When does the Ankeny location open?");
  if (opening.a !== `${OPENING}.`) {
    throw new Error("Opening FAQ must answer with the season only");
  }

  const where = requireFaq(faqs, "Where is it?");
  const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.`;
  if (where.a !== address) throw new Error("Location FAQ must use the published address");

  const connected = requireFaq(faqs, "Is it connected to Aesthetic Collective in West Des Moines?");
  if (!connected.a.startsWith("Yes.") || !connected.a.includes(WDM.url)) {
    throw new Error("Connection FAQ must say yes and cite the West Des Moines site");
  }

  const care = requireFaq(faqs, "Can I get care before it opens?");
  if (
    !care.a.includes("available now") ||
    !care.a.includes("virtual appointments") ||
    !care.a.includes(PRELAUNCH_MWL_URL) ||
    !care.a.includes("Injectables are available now at West Des Moines")
  ) {
    throw new Error("Care FAQ must cite virtual medical weight loss and West Des Moines injectables");
  }

  const hear = requireFaq(faqs, "How do I hear when it opens?");
  if (!hear.a.includes(PRELAUNCH_OPENING_LIST_URL)) {
    throw new Error("Opening-list FAQ must cite the signup");
  }

  const neuromodulators = requireFaq(faqs, "Which neuromodulators are planned for Ankeny?");
  for (const name of ["Botox", "Xeomin", "Jeuveau", "Daxxify"]) {
    if (!neuromodulators.a.includes(name)) throw new Error(`Neuromodulator FAQ must name ${name}`);
  }
  if (!neuromodulators.a.includes(DYSPORT_SENTENCE) || !neuromodulators.a.includes(PRELAUNCH_INJECTABLES_URL)) {
    throw new Error("Neuromodulator FAQ must cite the injectables page and the Dysport sentence");
  }

  const lips = requireFaq(faqs, "Is lip filler planned for Ankeny?");
  if (!lips.a.startsWith("Yes.") || !lips.a.includes(PRELAUNCH_LIP_FILLER_URL)) {
    throw new Error("Lip filler FAQ must say yes and cite its page");
  }

  const consult = requireFaq(faqs, COMPLIMENTARY_CONSULT_QUESTION);
  if (
    !consult.a.includes("Ankeny does not take appointments yet") ||
    !consult.a.includes(COMPLIMENTARY_CONSULT_SENTENCE) ||
    !consult.a.includes(WDM.bookUrl) ||
    !consult.a.includes("not Ankeny")
  ) {
    throw new Error("Consultation FAQ must attribute the complimentary visit to West Des Moines");
  }

  const appointments = requireFaq(faqs, "How do appointments work while Ankeny is coming soon?");
  if (!appointments.a.includes(OPENING) || !appointments.a.includes(WDM.bookUrl) || !appointments.a.includes("not Ankeny")) {
    throw new Error("Appointments FAQ must send people to West Des Moines until Spring 2027");
  }

  const event = requireFaq(faqs, "How far ahead of an event should I book Botox or lip filler?");
  if (!event.a.includes("does not set a number of days") || !event.a.includes("3 to 4 months")) {
    throw new Error("Event FAQ must refuse a day count and keep the Botox label range");
  }
  if (/\b\d+\s*(day|days)\b/i.test(event.a)) {
    throw new Error("Event FAQ must not invent a number of days");
  }

  const botox = requireFaq(faqs, "How long does Botox last?");
  if (!botox.a.includes("approximately 3 to 4 months") || !botox.a.includes(PRELAUNCH_DURATION_GUIDE_URL)) {
    throw new Error("Botox duration FAQ must cite the label and the guide");
  }
  if (!botox.a.includes("does not say how long a Daxxify effect lasts")) {
    throw new Error("Botox duration FAQ must leave Daxxify duration unstated");
  }

  const xeomin = requireFaq(faqs, "How long do Xeomin and Jeuveau last?");
  if (!xeomin.a.includes("12 to 16 weeks") || !xeomin.a.includes("does not state a duration")) {
    throw new Error("Xeomin and Jeuveau FAQ must keep the label limits");
  }

  const weight = requireFaq(faqs, "How much does virtual medical weight loss cost?");
  if (!weight.a.startsWith(MEDICAL_WEIGHT_LOSS_PRICE) || !weight.a.includes(PRELAUNCH_MWL_URL)) {
    throw new Error("Weight-loss FAQ must lead with the approved price and cite the page");
  }

  const blob = faqs.flatMap((faq) => [faq.q, faq.a]).join("\n");
  if (blob.split(MEDICAL_WEIGHT_LOSS_PRICE).length - 1 !== 1) {
    throw new Error("Coming-soon home FAQ must mention the medical weight loss price once");
  }
  if (blob.split(DYSPORT_SENTENCE).length - 1 !== 1) {
    throw new Error("Coming-soon home FAQ must use the Dysport sentence once");
  }
  if (blob.split(COMPLIMENTARY_CONSULT_SENTENCE).length - 1 !== 1) {
    throw new Error("Coming-soon home FAQ must attribute the complimentary consultation once");
  }

  const scanned = blob
    .split(MEDICAL_WEIGHT_LOSS_PRICE)
    .join("")
    .split(DYSPORT_SENTENCE)
    .join("")
    .split(COMPLIMENTARY_CONSULT_QUESTION)
    .join("")
    .split(COMPLIMENTARY_CONSULT_SENTENCE)
    .join("");
  if (/complimentary/i.test(scanned)) {
    throw new Error("Coming-soon home FAQ has complimentary outside the West Des Moines consultation lines");
  }
  for (const pattern of FAQ_BANNED) {
    if (pattern.test(scanned)) throw new Error(`Coming-soon home FAQ matches ${pattern}`);
  }
}

assertPrelaunchFaqs();
