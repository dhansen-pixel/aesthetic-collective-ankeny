// Educational comparison of the four neuromodulators planned for Ankeny.
// Fresh copy for this location. Duration sentences are limited to wording
// that appears in the FDA prescribing information, and the page says so.
// No prices, no Ankeny phone, no hours, no exact opening date.

import "server-only";
import { BOTOX_DURATION_GUIDE_PATH, NEUROMODULATOR_GUIDE_PATH } from "./prelaunch";
import { PRELAUNCH_SERVICES_INDEX, prelaunchPages } from "./prelaunch-pages";
import type { FAQ } from "./site";
import { SITE_URL } from "./site";
import { OPENING, WDM } from "./site-config";

export { NEUROMODULATOR_GUIDE_PATH };

export const GUIDE_TITLE = "Botox, Xeomin, Jeuveau & Daxxify | Aesthetic Collective";

export const GUIDE_H1 =
  "Botox, Xeomin, Jeuveau and Daxxify: how the four neuromodulators planned for Ankeny compare";

export const GUIDE_META_DESCRIPTION =
  "Botox, Xeomin, Jeuveau, and Daxxify compared for Ankeny. Opening Spring 2027. Facts are limited to the FDA prescribing information.";

export const GUIDE_PUBLISHED_ISO = "2026-12-09";
export const GUIDE_PUBLISHED_LABEL = "Published December 9, 2026.";

export const GUIDE_BREADCRUMB = "Neuromodulator comparison";
export const GUIDE_NAV_LABEL = "Botox, Xeomin, Jeuveau, and Daxxify";
export const INJECTABLES_GUIDE_LINK = "Compare Botox, Xeomin, Jeuveau, and Daxxify";
export const GUIDE_BOOK_LABEL = "Book in West Des Moines";
export const GUIDE_INJECTABLES_LABEL = "Injectables in Ankeny";

export const INJECTABLES_URL = `${SITE_URL}/services/injectables`;
export const DURATION_GUIDE_URL = `${SITE_URL}${BOTOX_DURATION_GUIDE_PATH}`;

export const GUIDE_LINK_URLS = [INJECTABLES_URL, DURATION_GUIDE_URL, WDM.bookUrl] as const;

export const GUIDE_INTRO: readonly string[] = [
  GUIDE_META_DESCRIPTION,
  "This is general information, not medical advice. An exact opening date is not set. A provider decides whether any of these medicines is appropriate.",
];

export const GUIDE_COMING_NOTE = `Coming ${OPENING}. These neuromodulators are not available at the Ankeny location yet. An exact opening date is not set.`;

const DYSPORT_SENTENCE = "we don't carry Dysport";

export type GuideSection = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "what-they-are",
    question: "What are these four products?",
    paragraphs: [
      "Botox, Xeomin, Jeuveau, and Daxxify are botulinum toxin type A medicines. A provider places them with a small needle into muscles that crease the skin, including the muscles used to frown. They are not fillers, and they do not add volume.",
      "They are prescription medicines. They are not right for everyone. A provider decides whether treatment is appropriate.",
    ],
  },
  {
    id: "botox",
    question: "What does the Botox label say?",
    paragraphs: [
      "Botox Cosmetic (onabotulinumtoxinA) is FDA-approved to temporarily improve the look of moderate to severe frown lines, forehead lines, lines at the outer corners of the eyes, and platysma bands.",
      "The Botox Cosmetic prescribing information says the duration of effect for frown lines between the eyebrows (glabellar lines) is approximately 3 to 4 months. How any one person responds is individual.",
    ],
  },
  {
    id: "xeomin",
    question: "How is Xeomin different?",
    paragraphs: [
      "Xeomin (incobotulinumtoxinA) is botulinum toxin type A as well. The Xeomin prescribing information says the active ingredient is separated from accessory proteins, leaving a 150 kDa neurotoxin without those accessory proteins.",
      "Xeomin is FDA-approved to temporarily improve the look of frown lines, horizontal forehead lines, and lines at the outer corners of the eyes.",
      "The same prescribing information says the typical duration of effect of each treatment is up to 12 to 16 weeks, and that this may vary by person.",
    ],
  },
  {
    id: "jeuveau",
    question: "What does the Jeuveau label say?",
    paragraphs: [
      "Jeuveau (prabotulinumtoxinA-xvfs) is FDA-approved to temporarily improve the look of moderate to severe frown lines in adults.",
      "This page does not say how long a Jeuveau effect lasts. The Jeuveau prescribing information does not state a duration for that use.",
    ],
  },
  {
    id: "daxxify",
    question: "How is Daxxify different?",
    paragraphs: [
      "Daxxify (daxibotulinumtoxinA-lanm) is FDA-approved to temporarily improve the look of moderate to severe frown lines in adults.",
      "The Daxxify prescribing information says it is a 150 kDa botulinum toxin without accessory proteins, formulated with a peptide excipient (RTP004) that prevents surface adsorption and promotes thermal stability.",
      "This page does not say how long a Daxxify effect lasts. The label sections used here do not state a duration for frown lines.",
    ],
  },
  {
    id: "other-brands",
    question: "What if I ask about a neuromodulator that is not one of these four?",
    paragraphs: [`The Ankeny list is the four on this page, and ${DYSPORT_SENTENCE}.`],
  },
  {
    id: "units",
    question: "Are the units the same?",
    paragraphs: [
      "No. A unit of one brand is not a unit of another. The Botox Cosmetic prescribing information says its units cannot be compared to or converted into units of any other botulinum toxin product. Jeuveau's prescribing information says its units are not interchangeable with other botulinum toxin products.",
      "A provider chooses the product and the amount at a visit. This page does not list amounts.",
    ],
  },
  {
    id: "which",
    question: "Which of the four will Ankeny offer?",
    paragraphs: [
      `All four: Botox, Xeomin, Jeuveau, and Daxxify. The injectables page lists them: ${INJECTABLES_URL}.`,
    ],
  },
  {
    id: "when",
    question: "When will they be available in Ankeny?",
    paragraphs: [`Coming ${OPENING}. There is no exact opening date.`],
  },
  {
    id: "book",
    question: "Can I book before Ankeny opens?",
    paragraphs: [
      `Yes. Until Ankeny opens, book at the West Des Moines studio: ${WDM.bookUrl}`,
    ],
  },
  {
    id: "how-long",
    question: "Where can I read how long treatment typically lasts?",
    paragraphs: [
      `A separate guide covers how long Botox, Xeomin, and Jeuveau typically last, what can affect that, and when many people rebook: ${DURATION_GUIDE_URL}. A provider will tailor the plan at a consultation.`,
    ],
  },
];

export function guideFaqs(): FAQ[] {
  return GUIDE_SECTIONS.map((section) => ({
    q: section.question,
    a: section.paragraphs.join(" "),
  }));
}

const BANNED: readonly RegExp[] = [
  /\$/,
  /\bprices?\b/i,
  /\bpricing\b/i,
  /\bcosts?\b/i,
  /\bper unit\b/i,
  /\b\d+\s*units\b/i,
  /\blaser\b/i,
  /\bbbl\b/i,
  /\bhalo\b/i,
  /\bmoxi\b/i,
  /juvederm/i,
  /restylane/i,
  /sculptra/i,
  /hydrafacial/i,
  /letybo/i,
  /\bresults?\b/i,
  /\breviews?\b/i,
  /\bratings?\b/i,
  /\bstars\b/i,
  /\bhours\b/i,
  /medically reviewed/i,
  /\bcomplimentary\b/i,
  /\bicu-trained\b/i,
  /\bphotos?\b/i,
  /before and after/i,
  /\b6 months\b/i,
  /\bnine months\b/i,
  /\bplano\b/i,
  /\btexas\b/i,
];

function assertGuideCopy() {
  if (NEUROMODULATOR_GUIDE_PATH !== "/guides/botox-vs-xeomin-vs-jeuveau-vs-daxxify") {
    throw new Error("Neuromodulator guide path does not match the App Router page");
  }
  if (GUIDE_TITLE.length > 60) {
    throw new Error(`Guide title is ${GUIDE_TITLE.length} characters`);
  }
  if (GUIDE_META_DESCRIPTION.length < 50 || GUIDE_META_DESCRIPTION.length > 170) {
    throw new Error(`Guide meta description is ${GUIDE_META_DESCRIPTION.length} characters`);
  }
  if (GUIDE_INTRO[0] !== GUIDE_META_DESCRIPTION) {
    throw new Error("Guide meta description must be the first paragraph on the page");
  }
  if (!GUIDE_PUBLISHED_LABEL.includes("December 9, 2026")) {
    throw new Error("Published label must match the article date");
  }

  const taken = new Set([
    PRELAUNCH_SERVICES_INDEX.title,
    ...prelaunchPages().map((page) => page.title),
  ]);
  if (taken.has(GUIDE_TITLE)) {
    throw new Error("Guide title collides with a pre-opening page title");
  }

  const blob = [
    GUIDE_TITLE,
    GUIDE_H1,
    GUIDE_META_DESCRIPTION,
    GUIDE_PUBLISHED_LABEL,
    GUIDE_BREADCRUMB,
    GUIDE_NAV_LABEL,
    INJECTABLES_GUIDE_LINK,
    GUIDE_BOOK_LABEL,
    GUIDE_INJECTABLES_LABEL,
    GUIDE_COMING_NOTE,
    ...GUIDE_INTRO,
    ...GUIDE_SECTIONS.flatMap((section) => [section.question, ...section.paragraphs]),
  ].join("\n");

  if (!blob.includes(DURATION_GUIDE_URL)) {
    throw new Error("Comparison guide must link to the duration guide");
  }

  const urls = blob.match(/https:\/\/[^\s)]+/g) ?? [];
  for (const found of urls) {
    const url = found.replace(/[.,]+$/, "");
    if (!(GUIDE_LINK_URLS as readonly string[]).includes(url)) {
      throw new Error(`Guide copy URL is not linked: ${url}`);
    }
  }

  if (blob.includes(WDM.phone) || blob.includes(WDM.phoneRaw) || blob.includes("515")) {
    throw new Error("Guide copy must not include a phone number");
  }

  const dysportPhraseCount = blob.split(DYSPORT_SENTENCE).length - 1;
  if (dysportPhraseCount !== 1) {
    throw new Error(`Dysport sentence appears ${dysportPhraseCount} times`);
  }
  if (/dysport/i.test(blob.replace(DYSPORT_SENTENCE, ""))) {
    throw new Error("Dysport may appear only inside the sentence we don't carry Dysport");
  }

  const withoutPublished = blob.replaceAll(GUIDE_PUBLISHED_LABEL, "");
  if (/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/.test(withoutPublished)) {
    throw new Error("Guide copy has a month other than the published line");
  }
  for (const year of withoutPublished.match(/\b20\d{2}\b/g) ?? []) {
    if (year !== "2027") throw new Error(`Guide copy has an unexpected year: ${year}`);
  }
  if (!blob.includes(OPENING)) {
    throw new Error("Guide copy must say Spring 2027");
  }

  for (const pattern of BANNED) {
    if (pattern.test(blob)) throw new Error(`Guide copy matches ${pattern}`);
  }
}

assertGuideCopy();
