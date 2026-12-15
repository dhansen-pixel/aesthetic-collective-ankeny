// How long neuromodulators typically last. General and educational.
// Botox and Xeomin duration sentences stay with wording already used from
// the prescribing information on the comparison guide. Jeuveau is included
// only as a hedged general range, because its prescribing information does
// not state a duration. This page does not state a Daxxify duration.
// No prices, no Ankeny phone, no hours, no exact opening date, no studies.

import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  BOTOX_DURATION_GUIDE_PATH,
  NEUROMODULATOR_GUIDE_PATH,
  isComingSoonPublicPath,
} from "./prelaunch";
import { PRELAUNCH_SERVICES_INDEX, prelaunchPages } from "./prelaunch-pages";
import { sitemapEntries } from "./sitemap-entries";
import type { FAQ } from "./site";
import { SITE_URL } from "./site";
import { OPENING, WDM } from "./site-config";

export { BOTOX_DURATION_GUIDE_PATH };

export const GUIDE_TITLE = "How Long Does Botox Last? | Aesthetic Collective";

export const GUIDE_H1 =
  "How long does Botox last? What people typically expect from Botox, Xeomin, and Jeuveau";

export const GUIDE_META_DESCRIPTION =
  "How long Botox, Xeomin, and Jeuveau typically last for many people, what can affect it, and when people often rebook. Opening Spring 2027.";

export const GUIDE_PUBLISHED_ISO = "2026-12-15";
export const GUIDE_PUBLISHED_LABEL = "Published December 15, 2026.";

export const GUIDE_BREADCRUMB = "How long Botox lasts";
export const GUIDE_NAV_LABEL = "How long Botox lasts";
export const INJECTABLES_DURATION_LINK = "How long Botox, Xeomin, and Jeuveau typically last";
export const GUIDE_BOOK_LABEL = "Book in West Des Moines";
export const GUIDE_INJECTABLES_LABEL = "Injectables in Ankeny";

export const INJECTABLES_URL = `${SITE_URL}/services/injectables`;
export const COMPARISON_GUIDE_URL = `${SITE_URL}${NEUROMODULATOR_GUIDE_PATH}`;

export const GUIDE_LINK_URLS = [INJECTABLES_URL, COMPARISON_GUIDE_URL, WDM.bookUrl] as const;

export const GUIDE_INTRO: readonly string[] = [
  GUIDE_META_DESCRIPTION,
  "This is general information, not medical advice. An exact opening date is not set. A provider will tailor the plan at a consultation.",
];

export const GUIDE_COMING_NOTE = `Coming ${OPENING}. These neuromodulators are not available at the Ankeny location yet. An exact opening date is not set.`;

const DYSPORT_SENTENCE = "we don't carry Dysport";

const CONSULT = "A provider will tailor the plan at a consultation.";

export type GuideSection = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "how-long-botox",
    question: "How long does Botox typically last?",
    paragraphs: [
      "For many people, Botox typically lasts about 3 to 4 months. The Botox Cosmetic prescribing information says the duration of effect for frown lines between the eyebrows (glabellar lines) is approximately 3 to 4 months.",
      `That statement is about frown lines. How any one person responds is individual. ${CONSULT}`,
    ],
  },
  {
    id: "xeomin-jeuveau",
    question: "How long do Xeomin and Jeuveau typically last?",
    paragraphs: [
      "For many people, Xeomin and Jeuveau typically last about 3 to 4 months. The Xeomin prescribing information says the typical duration of effect of each treatment is up to 12 to 16 weeks, and that this may vary by person.",
      `Jeuveau is a botulinum toxin type A medicine as well. Its prescribing information does not state a duration, so this page does not treat about 3 to 4 months as a Jeuveau label claim. How any one person responds is individual. ${CONSULT}`,
    ],
  },
  {
    id: "what-affects",
    question: "What can affect how long it lasts?",
    paragraphs: [
      "How long a treatment lasts can differ from person to person. Things that can affect it include the area treated, how much that area moves, the product and amount a provider chooses, and the person's own response.",
      `This page does not list amounts, and none of these factors sets an exact date. ${CONSULT}`,
    ],
  },
  {
    id: "rebook",
    question: "When do people typically rebook?",
    paragraphs: [
      "Many people rebook around 3 to 4 months, often as movement starts to return. Some people come back sooner, and some later.",
      `There is no set schedule on this page. ${CONSULT}`,
    ],
  },
  {
    id: "daxxify",
    question: "What about Daxxify?",
    paragraphs: [
      `Daxxify is planned for Ankeny along with Botox, Xeomin, and Jeuveau. This page does not say how long a Daxxify effect lasts. ${CONSULT}`,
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
    id: "other-brands",
    question: "What if I ask about a neuromodulator that is not one of these four?",
    paragraphs: [`The Ankeny list is Botox, Xeomin, Jeuveau, and Daxxify, and ${DYSPORT_SENTENCE}.`],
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
    id: "compare",
    question: "Where can I compare Botox, Xeomin, Jeuveau, and Daxxify?",
    paragraphs: [
      `The comparison of Botox, Xeomin, Jeuveau, and Daxxify is at ${COMPARISON_GUIDE_URL}.`,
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
  /\b9 months\b/i,
  /\bnine months\b/i,
  /\bplano\b/i,
  /\btexas\b/i,
  /\bstud(?:y|ies)\b/i,
  /\btrials?\b/i,
  /\bpercent\b/i,
  /%/,
  /\bspecials?\b/i,
  /\bdr\.?\b/i,
  /\ballie\b/i,
  /\bdiana\b/i,
  /\bjaclyn\b/i,
  /\bmia\b/i,
  /\bdarya\b/i,
  /\bhansen\b/i,
];

function assertGuideCopy() {
  if (BOTOX_DURATION_GUIDE_PATH !== "/guides/how-long-does-botox-last") {
    throw new Error("Duration guide path does not match the App Router page");
  }
  if (!isComingSoonPublicPath(BOTOX_DURATION_GUIDE_PATH)) {
    throw new Error("Duration guide must stay public during coming-soon");
  }
  for (const open of [false, true]) {
    if (!sitemapEntries(open).some((entry) => entry.path === BOTOX_DURATION_GUIDE_PATH)) {
      throw new Error(`Duration guide is missing from the sitemap (open=${open})`);
    }
  }
  const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
  if (!llms.includes(`${SITE_URL}${BOTOX_DURATION_GUIDE_PATH}`)) {
    throw new Error("llms.txt must list the duration guide");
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
  if (!GUIDE_PUBLISHED_LABEL.includes("December 15, 2026")) {
    throw new Error("Published label must match the article date");
  }
  if (!GUIDE_INTRO.some((paragraph) => paragraph.includes("tailor the plan at a consultation"))) {
    throw new Error("Guide intro must say a provider will tailor the plan at a consultation");
  }

  const taken = new Set([
    PRELAUNCH_SERVICES_INDEX.title,
    ...prelaunchPages().map((page) => page.title),
  ]);
  if (taken.has(GUIDE_TITLE)) {
    throw new Error("Guide title collides with a pre-opening page title");
  }

  const ids = GUIDE_SECTIONS.map((section) => section.id);
  if (new Set(ids).size !== ids.length) throw new Error("Guide section ids must be unique");
  const questions = GUIDE_SECTIONS.map((section) => section.question);
  if (new Set(questions).size !== questions.length) throw new Error("Guide questions must be unique");

  const blob = [
    GUIDE_TITLE,
    GUIDE_H1,
    GUIDE_META_DESCRIPTION,
    GUIDE_PUBLISHED_LABEL,
    GUIDE_BREADCRUMB,
    GUIDE_NAV_LABEL,
    INJECTABLES_DURATION_LINK,
    GUIDE_BOOK_LABEL,
    GUIDE_INJECTABLES_LABEL,
    GUIDE_COMING_NOTE,
    ...GUIDE_INTRO,
    ...GUIDE_SECTIONS.flatMap((section) => [section.question, ...section.paragraphs]),
  ].join("\n");

  if (!blob.includes(COMPARISON_GUIDE_URL)) {
    throw new Error("Duration guide must link to the comparison guide");
  }
  if (!blob.includes("typically") || !blob.includes("for many people")) {
    throw new Error("Duration guide must keep hedged wording");
  }
  if (!blob.includes("3 to 4 months") || !blob.includes("12 to 16 weeks")) {
    throw new Error("Duration guide is missing the general ranges");
  }
  if (!blob.includes("does not state a duration")) {
    throw new Error("Jeuveau must not be given a label duration");
  }
  if (!blob.includes("does not say how long a Daxxify effect lasts")) {
    throw new Error("Daxxify duration must stay unstated");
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
