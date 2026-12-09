// Copy for the pre-opening service pages (/services and /services/<id>).
//
// One page per PRELAUNCH_SERVICES entry — the home page preview is the list.
// Do not add a service here that is not in that list. No prices, no laser,
// no Dysport, no invented results, statistics, reviews, credentials, hours,
// or an exact opening date.

import "server-only";
import { PRELAUNCH_SERVICES } from "./prelaunch";
import { OPENING, WDM } from "./site-config";
import type { FAQ } from "./site";

export type PrelaunchPage = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  /** Rendered paragraphs. The first is also the Service schema description. */
  about: readonly string[];
  who: readonly string[];
  expect: readonly string[];
  options: readonly { name: string; text: string }[];
  faqs: readonly FAQ[];
  related: readonly { slug: string; name: string }[];
  /**
   * Matching live page on the West Des Moines site. Shown as a link; the
   * Ankeny Book button stays on https://aestheticcollectives.com/book.
   */
  wdmHref: string;
};

const when = (subject: string): FAQ => ({
  q: `When will ${subject} be available in Ankeny?`,
  a: `Coming ${OPENING}. There is no exact opening date.`,
});

const bookNow = (): FAQ => ({
  q: "Can I book before Ankeny opens?",
  a: `Yes. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
});

type PageCopy = {
  title: string;
  metaDescription: string;
  about: readonly string[];
  who: readonly string[];
  expect: readonly string[];
  options?: readonly { name: string; text: string }[];
  faqs: readonly FAQ[];
  /** Other preview slugs to link. */
  related?: readonly string[];
};

const COPY: Record<string, PageCopy> = {
  injectables: {
    title: "Botox & Injectables, Ankeny | Aesthetic Collective",
    metaDescription: `Botox, Xeomin, Daxxify, and Jeuveau are planned at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    about: [
      "Neuromodulators planned for Ankeny include Botox, Xeomin, Daxxify, and Jeuveau. They are medications placed with a small needle into muscles that crease the skin when you frown, squint, or lift your eyebrows. Botox is FDA-approved to temporarily improve the look of frown lines.",
      "Xeomin, Jeuveau, and Daxxify are other FDA-approved neuromodulators planned as options for the same kind of visit. A provider would help choose among them.",
    ],
    who: [
      "This is for adults who want to ask about frown lines and other expression lines. It is not for everyone. A provider decides whether treatment is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit starts with a conversation about the lines you notice and whether a neuromodulator fits. If you and the provider decide to go ahead, the medication is placed with small injections. You can ask at that visit what to do afterward. How any one person responds is individual.",
    ],
    options: [
      {
        name: "Botox",
        text: "Botox is FDA-approved to temporarily improve the look of frown lines. Whether to use it, and where, is decided at a visit.",
      },
      {
        name: "Xeomin",
        text: "Xeomin is an FDA-approved neuromodulator planned as an option alongside Botox.",
      },
      {
        name: "Daxxify",
        text: "Daxxify is an FDA-approved neuromodulator planned as an option alongside Botox.",
      },
      {
        name: "Jeuveau",
        text: "Jeuveau is an FDA-approved neuromodulator planned as an option alongside Botox.",
      },
    ],
    faqs: [
      when("injectables"),
      {
        q: "Which injectables are planned?",
        a: "Botox, Xeomin, Daxxify, and Jeuveau.",
      },
      {
        q: "Is Botox FDA-approved?",
        a: "Botox is FDA-approved to temporarily improve the look of frown lines.",
      },
      bookNow(),
    ],
    related: ["fillers", "lip-filler"],
  },
  fillers: {
    title: "Dermal Fillers in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Belotero, RHA, and Radiesse are planned at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    about: [
      "Dermal fillers and biostimulators planned for Ankeny are Belotero, RHA, and Radiesse. Fillers are gels or other materials placed under the skin to change volume or soften folds. A provider decides whether filler is appropriate.",
    ],
    who: [
      "This is for adults who want to ask about facial volume or deeper folds. It is not for everyone. A provider decides whether filler is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit starts with a look at the area you want to talk about and whether filler fits. If you go ahead, the product is placed under the skin. Temporary swelling or bruising can happen. How any one person responds is individual.",
    ],
    options: [
      { name: "Belotero", text: "Belotero is an FDA-approved hyaluronic acid filler." },
      { name: "RHA", text: "RHA is an FDA-approved hyaluronic acid filler." },
      {
        name: "Radiesse",
        text: "Radiesse is an FDA-approved filler. It is the biostimulator planned for Ankeny.",
      },
    ],
    faqs: [
      when("dermal fillers"),
      {
        q: "Which fillers are planned?",
        a: "Belotero, RHA, and Radiesse.",
      },
      {
        q: "Is lip filler included here?",
        a: "Lip filler is planned as its own treatment and has its own page.",
      },
      bookNow(),
    ],
    related: ["lip-filler", "injectables"],
  },
  "lip-filler": {
    title: "Lip Filler in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Lip filler is planned as its own treatment at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    about: [
      "Lip filler is planned as its own treatment in Ankeny. It is a way to add volume to the lips. A specific product name has not been set for this location. A provider decides whether lip filler is appropriate.",
    ],
    who: [
      "This is for adults who want to ask about lip volume or lip shape. It is not for everyone. A provider decides whether lip filler is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit starts with a conversation about the change you want. If you and the provider decide to go ahead, filler is placed in the lips. Temporary swelling is common. How any one person responds is individual.",
    ],
    faqs: [
      when("lip filler"),
      {
        q: "Which lip filler product will Ankeny use?",
        a: "A specific lip filler product has not been named for Ankeny.",
      },
      bookNow(),
    ],
    related: ["fillers"],
  },
  facials: {
    title: "Facials in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Custom facials, Diamond Glow, medical microneedling, and dermaplaning are planned in Ankeny. Opening ${OPENING}. Join the list or book West Des Moines.`,
    about: [
      "Facials and skin treatments planned for Ankeny are custom facials, Diamond Glow, medical microneedling, and dermaplaning. A provider decides which, if any, is appropriate.",
    ],
    who: [
      "These visits are for adults who want to ask about skin texture, dryness, or a facial. A provider decides what is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit starts with a look at your skin and a choice among the treatments on this page. What happens next depends on which one you and the provider choose.",
    ],
    options: [
      {
        name: "Custom Facials",
        text: "A custom facial is a skincare visit planned around the skin that day. The steps vary by person.",
      },
      {
        name: "Diamond Glow",
        text: "Diamond Glow is a facial that exfoliates the skin and applies a serum in the same visit.",
      },
      {
        name: "Medical Microneedling",
        text: "Medical microneedling uses very small needles on the skin. It is used for skin texture. A provider decides if it is a fit.",
      },
      {
        name: "Dermaplaning",
        text: "Dermaplaning uses a sterile blade to remove dead skin and fine vellus hair from the face.",
      },
    ],
    faqs: [
      when("facials"),
      {
        q: "Which facials are planned?",
        a: "Custom Facials, Diamond Glow, Medical Microneedling, and Dermaplaning.",
      },
      {
        q: "Does dermaplaning make facial hair grow back thicker?",
        a: "No. Dermaplaning does not change the color, thickness, or growth rate of facial hair.",
      },
      bookNow(),
    ],
    related: [],
  },
  wellness: {
    title: "Functional Medicine in Ankeny | Aesthetic Collective",
    metaDescription: `Hormone therapy and medical weight loss are planned at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the list or book West Des Moines.`,
    about: [
      "Functional medicine and wellness planned for Ankeny are hormone therapy and medical weight loss. Both are medical conversations. A licensed provider decides whether either is appropriate.",
      "This page does not name medications, and it does not promise a change in how you feel or in your weight.",
    ],
    who: [
      "These visits are for adults who want to talk with a provider about hormones or weight. They are not for everyone, and they are not emergency care. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit is a medical conversation about your history and goals. A provider decides whether hormone therapy or medical weight loss is appropriate. This page does not describe a protocol.",
    ],
    options: [
      {
        name: "Hormone Therapy",
        text: "Hormone therapy is a visit about hormones. Any medication would be decided by a provider. None are named here.",
      },
      {
        name: "Medical Weight Loss",
        text: "Medical weight loss is a visit about weight with a provider. This page does not name a medication or an amount of weight.",
      },
    ],
    faqs: [
      when("hormone therapy and medical weight loss"),
      {
        q: "What wellness services are planned?",
        a: "Hormone therapy and medical weight loss.",
      },
      {
        q: "Are medications listed on this page?",
        a: "No. A provider would discuss any medication at a visit. None are named here.",
      },
      bookNow(),
    ],
    related: [],
  },
};

/**
 * Live West Des Moines pages for the same service (each returned HTTP 200
 * with no redirect). The injectables slug contains "dysport"; that string
 * stays in the URL only and is kept out of the copy scan and visible text.
 */
const WDM_SERVICE_HREF: Record<string, string> = {
  injectables: "https://aestheticcollectives.com/services/injectables/botox-dysport-xeomin",
  fillers: "https://aestheticcollectives.com/services/injectables/dermal-fillers",
  "lip-filler": "https://aestheticcollectives.com/services/injectables/lip-filler",
  facials: "https://aestheticcollectives.com/services/skincare",
  wellness: "https://aestheticcollectives.com/services/functional-medicine",
};

/** Lead-in on each service page. The following clause is the link. */
export const WDM_SERVICE_LINK_LEAD = "Want it before Ankeny opens?";

/** Link text on each service page: "See [service] in West Des Moines". */
export function wdmServiceSeeLabel(name: string): string {
  return `See ${name} in West Des Moines`;
}

/** Full visible line. Scanned with the rest of the prelaunch copy. */
export function wdmServiceLinkText(name: string): string {
  return `${WDM_SERVICE_LINK_LEAD} ${wdmServiceSeeLabel(name)}`;
}

/**
 * After launch, preview-only URLs should keep working. `/services/injectables`
 * is already the open-site category page, so it is not in this map.
 */
const OPEN_REDIRECT: Record<string, string> = {
  fillers: "/services/injectables/dermal-fillers",
  "lip-filler": "/services/injectables/lip-filler",
  facials: "/services/skincare",
  wellness: "/services/functional-medicine",
};

export function openRedirectForSlug(slug: string): string | null {
  return OPEN_REDIRECT[slug] ?? null;
}

export const PRELAUNCH_SERVICES_INDEX = {
  title: "Services in Ankeny, IA | Aesthetic Collective",
  metaDescription: `Services planned for Aesthetic Collective in Ankeny, opening ${OPENING}: injectables, dermal fillers, lip filler, facials, and wellness.`,
};

const BANNED: readonly RegExp[] = [
  /dysport/i,
  /\blaser\b/i,
  /\bbbl\b/i,
  /\bhalo\b/i,
  /\bmoxi\b/i,
  /juvederm/i,
  /restylane/i,
  /sculptra/i,
  /hydrafacial/i,
  /\$/,
  /\bprices?\b/i,
  /\bpricing\b/i,
  /\bcosts?\b/i,
  /\bper unit\b/i,
  /\bcomplimentary\b/i,
  /\bicu-trained\b/i,
  /\bratings?\b/i,
  /\breviews\b/i,
  /\bstars\b/i,
  /\bhours\b/i,
];

function assertClean(label: string, text: string) {
  for (const pattern of BANNED) {
    if (pattern.test(text)) {
      throw new Error(`Prelaunch copy for ${label} matches ${pattern}`);
    }
  }
}

function buildPages(): PrelaunchPage[] {
  const known = new Set(PRELAUNCH_SERVICES.map((s) => s.id));
  for (const id of Object.keys(COPY)) {
    if (!known.has(id)) throw new Error(`Prelaunch page "${id}" is not on the home preview`);
  }

  const titles = [PRELAUNCH_SERVICES_INDEX.title];
  assertClean("services index", `${PRELAUNCH_SERVICES_INDEX.title}\n${PRELAUNCH_SERVICES_INDEX.metaDescription}`);
  if (PRELAUNCH_SERVICES_INDEX.title.length > 60) {
    throw new Error(`Services index title is ${PRELAUNCH_SERVICES_INDEX.title.length} characters`);
  }

  const pages = PRELAUNCH_SERVICES.map((service) => {
    const copy = COPY[service.id];
    if (!copy) throw new Error(`No prelaunch page copy for ${service.id}`);
    const options = copy.options ?? [];
    if (options.length !== service.products.length) {
      throw new Error(`${service.id} must describe every product on the home preview`);
    }
    service.products.forEach((product, i) => {
      if (options[i]?.name !== product) {
        throw new Error(`${service.id} option ${i} must be "${product}"`);
      }
    });
    if (copy.about.length === 0) throw new Error(`${service.id} needs a description`);
    if (copy.title.length > 60) {
      throw new Error(`${service.id} title is ${copy.title.length} characters: ${copy.title}`);
    }
    titles.push(copy.title);

    const related = (copy.related ?? []).map((slug) => {
      if (slug === service.id) throw new Error(`${service.id} cannot relate to itself`);
      const target = PRELAUNCH_SERVICES.find((s) => s.id === slug);
      if (!target) throw new Error(`${service.id} related slug "${slug}" is not on the home preview`);
      return { slug, name: target.name };
    });

    const wdmHref = WDM_SERVICE_HREF[service.id];
    if (!wdmHref) throw new Error(`${service.id} needs a West Des Moines service URL`);

    const page: PrelaunchPage = {
      slug: service.id,
      name: service.name,
      title: copy.title,
      metaDescription: copy.metaDescription,
      about: copy.about,
      who: copy.who,
      expect: copy.expect,
      options,
      faqs: copy.faqs,
      related,
      wdmHref,
    };

    const blob = [
      page.title,
      page.metaDescription,
      page.name,
      wdmServiceLinkText(page.name),
      ...page.about,
      ...page.who,
      ...page.expect,
      ...page.options.flatMap((o) => [o.name, o.text]),
      ...page.faqs.flatMap((f) => [f.q, f.a]),
      ...page.related.map((r) => r.name),
    ].join("\n");
    assertClean(service.id, blob);
    return page;
  });

  if (new Set(titles).size !== titles.length) {
    throw new Error("Prelaunch page titles must be unique");
  }
  return pages;
}

const PAGES = buildPages();

export function prelaunchPages(): readonly PrelaunchPage[] {
  return PAGES;
}

export function prelaunchPageBySlug(slug: string): PrelaunchPage | undefined {
  return PAGES.find((p) => p.slug === slug);
}
