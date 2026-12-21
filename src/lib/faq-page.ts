// Pre-launch FAQ page copy and JSON-LD for /faq.
//
// Facts are limited to what the Ankeny site already publishes: Coming Soon,
// Spring 2027, the Ankeny address, the opening list, West Des Moines in the
// meantime, virtual medical weight loss, planned services, and the opening
// opening team. No April date, no laser services, no Diamond Glow, no
// Plano or Texas, and no price other than medical weight loss.

import "server-only";
import {
  MEDICAL_WEIGHT_LOSS_PRICE,
  OPENING_TEAM_SENTENCE,
  PRELAUNCH_MWL_URL,
  PRELAUNCH_OPENING_LIST_URL,
} from "./prelaunch";
import { breadcrumbSchema, faqSchema, jsonLd } from "./schema";
import { NAP, SITE_URL, type FAQ } from "./site";
import { OPENING, WDM } from "./site-config";

export const FAQ_PATH = "/faq";

/** <title>. Absolute so the layout template does not append the brand again. */
export const FAQ_TITLE = "Ankeny Med Spa FAQ | Aesthetic Collective";

export const FAQ_H1 = "Ankeny Pre-Launch FAQ";

export const FAQ_CRUMB = "FAQ";

export const FAQ_META_DESCRIPTION =
  "Coming Soon to Ankeny for Spring 2027. Join the opening list, visit West Des Moines, and see planned services and the opening team.";

export const FAQ_EYEBROW = `Opening ${OPENING}`;

export const FAQ_INTRO = `Aesthetic Collective Ankeny is Coming Soon, planned for ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. These answers use only facts this site already publishes.`;

export const FAQ_SERVICES_URL = `${SITE_URL}/services`;

/**
 * Visible FAQ copy. The same strings are rendered on the page and emitted as
 * the page's FAQPage node, word for word.
 */
export function ankenyFaqs(): FAQ[] {
  return [
    {
      q: "When does Aesthetic Collective Ankeny open?",
      a: `Coming Soon. Aesthetic Collective Ankeny is planned for ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
    },
    {
      q: "Where is the Ankeny location?",
      a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.`,
    },
    {
      q: "How do I join the Ankeny opening list?",
      a: `Join the opening list at ${PRELAUNCH_OPENING_LIST_URL} to get notified first about the Ankeny opening.`,
    },
    {
      q: "Can I visit Aesthetic Collective before Ankeny opens?",
      a: `Yes. Until Ankeny opens, visit Aesthetic Collective in West Des Moines at ${WDM.url}. You can book at ${WDM.bookUrl} or ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
    },
    {
      q: "Is virtual medical weight loss available now for Ankeny patients?",
      a: `Yes. Virtual medical weight loss is available now for Ankeny patients at ${PRELAUNCH_MWL_URL}. ${MEDICAL_WEIGHT_LOSS_PRICE}. The Ankeny office opens ${OPENING}.`,
    },
    {
      q: "Which services are planned for Ankeny?",
      a: `Planned services include injectables, facials and skin treatments (Custom Facials, Medical Microneedling, Dermaplaning), and functional medicine and wellness. The services page is ${FAQ_SERVICES_URL}.`,
    },
    {
      q: "Who is on the Ankeny opening team?",
      a: OPENING_TEAM_SENTENCE,
    },
  ];
}

export function faqPageJsonLd(): string {
  return jsonLd(
    faqSchema(ankenyFaqs()),
    breadcrumbSchema([
      { label: "Home", href: "/" },
      { label: FAQ_CRUMB, href: FAQ_PATH },
    ])
  );
}

const FAQ_BANNED: readonly RegExp[] = [
  /plano/i,
  /\btexas\b/i,
  /diamond glow/i,
  /\blaser\b/i,
  /dysport/i,
  /\$/,
  /\bprices?\b/i,
  /\bpricing\b/i,
  /medically reviewed/i,
  /\bapril\b/i,
  /\bTODO\b/,
];

function requireFaq(faqs: FAQ[], question: string): FAQ {
  const faq = faqs.find((item) => item.q === question);
  if (!faq) throw new Error(`Ankeny FAQ page is missing: ${question}`);
  return faq;
}

function assertFaqPage() {
  if (FAQ_PATH !== "/faq") throw new Error("FAQ path must be /faq");
  if (FAQ_TITLE.length > 60) throw new Error(`FAQ title is ${FAQ_TITLE.length} characters`);
  if (FAQ_META_DESCRIPTION.length < 50 || FAQ_META_DESCRIPTION.length > 160) {
    throw new Error(`FAQ meta description is ${FAQ_META_DESCRIPTION.length} characters`);
  }
  if (!FAQ_INTRO.includes("Coming Soon") || !FAQ_INTRO.includes(OPENING) || !FAQ_INTRO.includes(NAP.street)) {
    throw new Error("FAQ intro must say Coming Soon, Spring 2027, and the Ankeny address");
  }

  const faqs = ankenyFaqs();
  const questions = faqs.map((faq) => faq.q);
  if (new Set(questions).size !== questions.length) {
    throw new Error("Ankeny FAQ page has a duplicate question");
  }

  const opening = requireFaq(faqs, "When does Aesthetic Collective Ankeny open?");
  if (
    !opening.a.includes("Coming Soon") ||
    !opening.a.includes(OPENING) ||
    !opening.a.includes(`${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`)
  ) {
    throw new Error("Opening FAQ must say Coming Soon, Spring 2027, and the Ankeny address");
  }

  const where = requireFaq(faqs, "Where is the Ankeny location?");
  if (where.a !== `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.`) {
    throw new Error("Location FAQ must use the published address");
  }

  const list = requireFaq(faqs, "How do I join the Ankeny opening list?");
  if (!list.a.includes(PRELAUNCH_OPENING_LIST_URL) || !list.a.includes("notified first")) {
    throw new Error("Opening-list FAQ must cite the signup and getting notified first");
  }

  const visit = requireFaq(faqs, "Can I visit Aesthetic Collective before Ankeny opens?");
  if (!visit.a.includes(WDM.url) || !visit.a.includes("West Des Moines") || !visit.a.includes("not Ankeny")) {
    throw new Error("Visit FAQ must send people to West Des Moines");
  }

  const weight = requireFaq(faqs, "Is virtual medical weight loss available now for Ankeny patients?");
  if (
    !weight.a.includes("available now") ||
    !weight.a.includes(PRELAUNCH_MWL_URL) ||
    !weight.a.includes(MEDICAL_WEIGHT_LOSS_PRICE)
  ) {
    throw new Error("Weight-loss FAQ must cite virtual appointments and the approved price");
  }

  const services = requireFaq(faqs, "Which services are planned for Ankeny?");
  for (const name of [
    "injectables",
    "Custom Facials",
    "Medical Microneedling",
    "Dermaplaning",
    "functional medicine and wellness",
  ]) {
    if (!services.a.includes(name)) throw new Error(`Services FAQ must name ${name}`);
  }

  const team = requireFaq(faqs, "Who is on the Ankeny opening team?");
  for (const name of ["Cassidy Cox", "ARNP", "Medical Director & Nurse Practitioner Injector", "Allie", "Diana", "Jaclyn", "Mia"]) {
    if (!team.a.includes(name)) throw new Error(`Team FAQ must name ${name}`);
  }
  if (!team.a.includes("West Des Moines")) {
    throw new Error("Team FAQ must say Allie, Diana, Jaclyn, and Mia are from West Des Moines");
  }
  if (team.a !== OPENING_TEAM_SENTENCE) {
    throw new Error("Team FAQ must use the shared opening-team sentence");
  }

  const blob = [FAQ_TITLE, FAQ_H1, FAQ_META_DESCRIPTION, FAQ_INTRO, ...faqs.flatMap((faq) => [faq.q, faq.a])].join(
    "\n"
  );
  if (blob.split(MEDICAL_WEIGHT_LOSS_PRICE).length - 1 !== 1) {
    throw new Error("Ankeny FAQ page must mention the medical weight loss price once");
  }
  const scanned = blob.split(MEDICAL_WEIGHT_LOSS_PRICE).join("");
  for (const pattern of FAQ_BANNED) {
    if (pattern.test(scanned)) throw new Error(`Ankeny FAQ page matches ${pattern}`);
  }

  const graph = JSON.parse(faqPageJsonLd())["@graph"] as {
    "@type"?: string;
    mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
    itemListElement?: { name: string; item?: string }[];
  }[];
  const faqNodes = graph.filter((node) => node["@type"] === "FAQPage");
  if (faqNodes.length !== 1) {
    throw new Error(`Ankeny FAQ JSON-LD has ${faqNodes.length} FAQPage nodes`);
  }
  const entities = faqNodes[0].mainEntity ?? [];
  if (entities.length !== faqs.length) {
    throw new Error("FAQPage question count does not match the visible FAQ");
  }
  faqs.forEach((faq, i) => {
    if (entities[i].name !== faq.q || entities[i].acceptedAnswer.text !== faq.a) {
      throw new Error(`FAQPage item ${i} does not match the visible Q&A`);
    }
  });

  const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList")?.itemListElement ?? [];
  if (crumbs.length !== 2 || crumbs[0].name !== "Home" || crumbs[1].name !== FAQ_CRUMB) {
    throw new Error("FAQ breadcrumb must be Home → FAQ");
  }
  if (crumbs[0].item !== `${SITE_URL}/` || crumbs[1].item !== `${SITE_URL}${FAQ_PATH}`) {
    throw new Error("FAQ breadcrumb URLs must be the home page and /faq");
  }
}

assertFaqPage();
