// Copy for the pre-opening service pages (/services and /services/<id>).
//
// One page per PRELAUNCH_SERVICES entry — the home page preview is the list.
// STANDALONE_PRELAUNCH_PAGES are public too, but they are not home cards.
// Do not add a service here that is not in one of those lists. No prices,
// except the medical weight loss page, which may say "Starts at $399 every 4–6 weeks" and
// nothing else. No laser, no Dysport, no invented results, statistics,
// reviews, credentials, hours, or an exact opening date. Tie Ankeny only to
// West Des Moines.

import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  COMPLIMENTARY_CONSULT_QUESTION,
  COMPLIMENTARY_CONSULT_SENTENCE,
  DYSPORT_SENTENCE,
  MEDICAL_WEIGHT_LOSS_PRICE,
  PRELAUNCH_DURATION_GUIDE_URL,
  PRELAUNCH_INJECTABLES_URL,
  PRELAUNCH_LIP_FILLER_URL,
  PRELAUNCH_MICRONEEDLING_URL,
  PRELAUNCH_MWL_URL,
  PRELAUNCH_OPENING_LIST_URL,
  PRELAUNCH_SERVICES,
  STANDALONE_PRELAUNCH_PAGES,
} from "./prelaunch";
import { faqSchema } from "./schema";
import { OPENING, WDM } from "./site-config";
import { NAP, SITE_URL, type FAQ } from "./site";

export type PrelaunchComparison = {
  heading: string;
  intro: readonly string[];
  columns: readonly string[];
  rows: readonly { cells: readonly string[] }[];
};

export type PrelaunchQuickFacts = {
  heading: string;
  items: readonly { label: string; text: string }[];
};

export type PrelaunchWalkthrough = {
  heading: string;
  intro: readonly string[];
  steps: readonly { name: string; text: string }[];
};

export type PrelaunchOpeningCta = {
  heading: string;
  text: string;
};

export type PrelaunchPage = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  /** Rendered paragraphs. The first is also the Service schema description. */
  about: readonly string[];
  who: readonly string[];
  expect: readonly string[];
  options: readonly { name: string; text: string; href?: string }[];
  faqs: readonly FAQ[];
  related: readonly { slug: string; name: string }[];
  /** Short answer under the page title. Same facts as the rest of the page. */
  quickAnswer?: string;
  /** Top-of-page facts box. Same cream-and-gold styling as the quick answer. */
  quickFacts?: PrelaunchQuickFacts;
  /** Step-by-step section. Visible text only; FAQ schema stays on `faqs`. */
  walkthrough?: PrelaunchWalkthrough;
  /** Top-of-page opening and West Des Moines booking block. */
  openingCta?: PrelaunchOpeningCta;
  /** Category-and-role table. Cells are visible text, with no extra schema. */
  comparison?: PrelaunchComparison;
  /** Short line for the /services index. Home preview cards do not use this. */
  indexDescription?: string;
  /** Replaces the shared "not available yet" note. Other pages leave this unset. */
  lead?: string;
  /** Shown once near the top. Only the approved medical weight loss price. */
  priceLine?: string;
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
  options?: readonly { name: string; text: string; href?: string }[];
  faqs: readonly FAQ[];
  /** Other prelaunch slugs to link, including standalone pages. */
  related?: readonly string[];
  quickAnswer?: string;
  quickFacts?: PrelaunchQuickFacts;
  walkthrough?: PrelaunchWalkthrough;
  openingCta?: PrelaunchOpeningCta;
  comparison?: PrelaunchComparison;
  /** Shown on /services for standalone pages only. */
  indexDescription?: string;
  /** Replaces the shared "not available yet" note. */
  lead?: string;
  /** Shown once near the top. Only the approved medical weight loss price. */
  priceLine?: string;
};

const MEDICAL_WEIGHT_LOSS_COST_QUESTION = "How much does medical weight loss cost?";
const MEDICAL_WEIGHT_LOSS_FACTS_HEADING = "Quick Facts / At a Glance";
const MEDICAL_WEIGHT_LOSS_WALKTHROUGH_HEADING = "How virtual appointments work for Ankeny patients";
const OPENING_CTA_HEADING = `Opening ${OPENING} in Ankeny — book now at our West Des Moines studio`;
const PRELAUNCH_FACIALS_URL = `${SITE_URL}/services/facials`;
const PRELAUNCH_FILLERS_URL = `${SITE_URL}/services/fillers`;
const ANKENY_ADDRESS = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
const OPENING_CTA_TEXT = `Coming ${OPENING} at ${ANKENY_ADDRESS}. There is no exact opening date and no Ankeny booking link. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`;
const PRELAUNCH_WELLNESS_URL = `${SITE_URL}/services/wellness`;
const PRELAUNCH_FAQ_URL = `${SITE_URL}/faq`;

const COPY: Record<string, PageCopy> = {
  injectables: {
    title: "Botox & Injectables, Ankeny | Aesthetic Collective",
    metaDescription: `Botox, Xeomin, Daxxify, and Jeuveau are planned at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    quickFacts: {
      heading: MEDICAL_WEIGHT_LOSS_FACTS_HEADING,
      items: [
        {
          label: "Planned wrinkle relaxers",
          text: "Botox, Xeomin, Daxxify, and Jeuveau. Botox is FDA-approved to temporarily improve the look of frown lines.",
        },
        {
          label: "Ankeny office",
          text: `Opening ${OPENING} at ${ANKENY_ADDRESS}. There is no exact opening date.`,
        },
        {
          label: "Book now",
          text: `Book at the West Des Moines studio: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
        },
      ],
    },
    openingCta: {
      heading: OPENING_CTA_HEADING,
      text: OPENING_CTA_TEXT,
    },
    about: [
      "Neuromodulators planned for Ankeny include Botox, Xeomin, Daxxify, and Jeuveau. They are medications placed with a small needle into muscles that crease the skin when you frown, squint, or lift your eyebrows. Botox is FDA-approved to temporarily improve the look of frown lines.",
      "Xeomin, Jeuveau, and Daxxify are other FDA-approved neuromodulators planned as options for the same kind of visit. A provider would help choose among them.",
      `These wrinkle relaxers are planned for the Ankeny office at ${ANKENY_ADDRESS}. Coming ${OPENING}. There is no exact opening date.`,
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
    comparison: {
      heading: "How they compare",
      intro: [
        "These four neuromodulators are planned for Ankeny. The lines below follow the FDA prescribing information already used on this site. A provider decides which, if any, is appropriate.",
      ],
      columns: ["Product", "What the FDA label says", "Duration on this page"],
      rows: [
        {
          cells: [
            "Botox",
            "Botox Cosmetic is FDA-approved to temporarily improve the look of frown lines.",
            "The Botox Cosmetic prescribing information says the duration of effect for frown lines is approximately 3 to 4 months.",
          ],
        },
        {
          cells: [
            "Xeomin",
            "Xeomin is an FDA-approved neuromodulator planned as an option alongside Botox.",
            "The Xeomin prescribing information says the typical duration of effect of each treatment is up to 12 to 16 weeks, and that this may vary by person.",
          ],
        },
        {
          cells: [
            "Daxxify",
            "Daxxify is an FDA-approved neuromodulator planned as an option alongside Botox.",
            "This page does not say how long a Daxxify effect lasts.",
          ],
        },
        {
          cells: [
            "Jeuveau",
            "Jeuveau is FDA-approved to temporarily improve the look of frown lines in adults.",
            "Jeuveau's prescribing information does not state a duration, so this page does not treat about 3 to 4 months as a Jeuveau label claim.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: COMPLIMENTARY_CONSULT_QUESTION,
        a: `Ankeny does not take appointments yet. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny. ${COMPLIMENTARY_CONSULT_SENTENCE} You talk about the lines you notice and whether Botox, Xeomin, or Jeuveau fits. Lip filler is a separate question a provider can answer at the same visit. A provider decides whether treatment is appropriate. This is general information, not medical advice.`,
      },
      {
        q: "How do appointments work while Ankeny is coming soon?",
        a: `Coming ${OPENING}. There is no exact opening date and no Ankeny booking link. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
      },
      {
        q: "How far ahead of an event should I schedule Botox, Xeomin, or Jeuveau?",
        a: `This page does not set a number of days. Until Ankeny opens, book at West Des Moines and tell the provider the date: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny. For many people, Botox typically lasts about 3 to 4 months. That figure is how long the effect is described as lasting. It is not a deadline for booking before an event. How any one person responds is individual. Temporary swelling is common after lip filler.`,
      },
      {
        q: "How long does Botox last?",
        a: `For many people, Botox typically lasts about 3 to 4 months. The Botox Cosmetic prescribing information says the duration of effect for frown lines between the eyebrows (glabellar lines) is approximately 3 to 4 months. How any one person responds is individual. This page does not say how long a Daxxify effect lasts. A longer explanation is at ${PRELAUNCH_DURATION_GUIDE_URL}.`,
      },
      {
        q: "How long do Xeomin and Jeuveau last?",
        a: "For many people, Xeomin and Jeuveau typically last about 3 to 4 months. The Xeomin prescribing information says the typical duration of effect of each treatment is up to 12 to 16 weeks, and that this may vary by person. Jeuveau's prescribing information does not state a duration, so this page does not treat about 3 to 4 months as a Jeuveau label claim. How any one person responds is individual.",
      },
      {
        q: "Is lip filler the same as Botox?",
        a: `No. Botox does not add volume. Lip filler is planned as its own treatment: ${PRELAUNCH_LIP_FILLER_URL}. A specific lip filler product has not been named for Ankeny. Botox, Xeomin, and Jeuveau are neuromodulators, not fillers.`,
      },
      {
        q: "What if I ask about a neuromodulator that is not Botox, Xeomin, Daxxify, or Jeuveau?",
        a: `The Ankeny list is those four, and ${DYSPORT_SENTENCE}.`,
      },
      {
        q: "When will injectables be available in Ankeny?",
        a: `Coming ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "Which injectables are planned?",
        a: "Botox, Xeomin, Daxxify, and Jeuveau.",
      },
      {
        q: "Is Botox FDA-approved?",
        a: "Botox is FDA-approved to temporarily improve the look of frown lines.",
      },
      {
        q: "Where will Ankeny Botox and wrinkle relaxer visits be?",
        a: `${ANKENY_ADDRESS}. Coming ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      {
        q: "Are Botox and dermal fillers the same?",
        a: `No. Botox, Xeomin, Daxxify, and Jeuveau are neuromodulators. They do not add volume. Dermal fillers are planned separately: ${PRELAUNCH_FILLERS_URL}.`,
      },
      {
        q: "Can I start medical weight loss before the Ankeny office opens?",
        a: `Yes. Medical weight loss is available now through virtual appointments: ${PRELAUNCH_MWL_URL}. ${MEDICAL_WEIGHT_LOSS_PRICE}. The Ankeny office opens ${OPENING}.`,
      },
      bookNow(),
    ],
    related: ["fillers", "lip-filler"],
  },
  fillers: {
    title: "Dermal Fillers in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Belotero, RHA, and Radiesse are planned at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    quickAnswer: `Dermal fillers and biostimulators planned for Ankeny are Belotero, RHA, and Radiesse. Belotero and RHA are FDA-approved hyaluronic acid fillers. Radiesse is an FDA-approved filler and the biostimulator planned for Ankeny. Coming ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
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
    comparison: {
      heading: "How they compare",
      intro: [
        "Belotero and RHA are hyaluronic acid fillers. Radiesse is the biostimulator planned for Ankeny.",
      ],
      columns: ["Product", "Category", "Role"],
      rows: [
        {
          cells: [
            "Belotero",
            "Hyaluronic acid filler",
            "An FDA-approved hyaluronic acid filler, placed under the skin as a gel to change volume or soften folds.",
          ],
        },
        {
          cells: [
            "RHA",
            "Hyaluronic acid filler",
            "An FDA-approved hyaluronic acid filler, placed under the skin as a gel to change volume or soften folds.",
          ],
        },
        {
          cells: [
            "Radiesse",
            "Biostimulator",
            "An FDA-approved filler and the biostimulator planned for Ankeny. The West Des Moines dermal filler page says Radiesse supports natural collagen production.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "When will dermal fillers be available in Ankeny?",
        a: `Coming ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "Which fillers are planned?",
        a: "Belotero, RHA, and Radiesse. Belotero and RHA are FDA-approved hyaluronic acid fillers. Radiesse is an FDA-approved filler and the biostimulator planned for Ankeny.",
      },
      {
        q: "What is the difference between Belotero, RHA, and Radiesse?",
        a: "Belotero and RHA are both FDA-approved hyaluronic acid fillers, placed under the skin as a gel to change volume or soften folds. Radiesse is an FDA-approved filler and the biostimulator planned for Ankeny. The West Des Moines dermal filler page says Radiesse supports natural collagen production. A provider decides which, if any, is appropriate.",
      },
      {
        q: "Is Radiesse a hyaluronic acid filler?",
        a: "No. Radiesse is an FDA-approved filler and the biostimulator planned for Ankeny. Belotero and RHA are the hyaluronic acid fillers planned for Ankeny.",
      },
      {
        q: "Is lip filler included here?",
        a: `Lip filler is planned as its own treatment: ${PRELAUNCH_LIP_FILLER_URL}. A specific lip filler product has not been named for Ankeny.`,
      },
      {
        q: "Where will Ankeny filler visits be?",
        a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. Coming ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      {
        q: "What can happen after filler is placed?",
        a: "Temporary swelling or bruising can happen. How any one person responds is individual. A provider decides whether filler is appropriate. This page is general information, not medical advice.",
      },
      bookNow(),
    ],
    related: ["lip-filler", "injectables"],
  },
  "lip-filler": {
    title: "Lip Filler in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Lip filler is planned as its own treatment at Aesthetic Collective Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    quickAnswer: `Lip filler is planned as its own treatment at Aesthetic Collective Ankeny. The West Des Moines lip filler page describes lip filler as a non-surgical treatment that uses hyaluronic acid fillers to add volume, improve symmetry, define the lip border, and create a smoother, more hydrated look. A specific lip filler product has not been named for Ankeny. Coming ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
    about: [
      "Lip filler is planned as its own treatment in Ankeny. It is a way to add volume to the lips. A specific product name has not been set for this location. A provider decides whether lip filler is appropriate.",
    ],
    who: [
      "This is for adults who want to ask about lip volume or lip shape. It is not for everyone. A provider decides whether lip filler is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The visit starts with a conversation about the change you want. If you and the provider decide to go ahead, filler is placed in the lips. Temporary swelling is common. How any one person responds is individual.",
    ],
    comparison: {
      heading: "Common lip filler goals",
      intro: [
        "The West Des Moines lip filler page describes these lip filler treatments. A specific lip filler product has not been named for Ankeny, and a provider decides which goal, if any, fits.",
      ],
      columns: ["Goal", "What the West Des Moines page says"],
      rows: [
        {
          cells: [
            "Lip Hydration",
            "Restore moisture and improve lip texture with subtle filler placement that enhances softness and smoothness.",
          ],
        },
        {
          cells: [
            "Lip Definition",
            "Refine the lip border and cupid's bow for improved shape and structure.",
          ],
        },
        {
          cells: [
            "Lip Volume Enhancement",
            "Add natural-looking fullness while maintaining balance and proportion.",
          ],
        },
        {
          cells: [
            "Lip Balancing & Symmetry",
            "Address asymmetry and create harmony between the upper and lower lips.",
          ],
        },
      ],
    },
    faqs: [
      when("lip filler"),
      {
        q: "Which lip filler product will Ankeny use?",
        a: "A specific lip filler product has not been named for Ankeny.",
      },
      {
        q: "What is lip filler?",
        a: "The West Des Moines lip filler page describes lip filler as a non-surgical cosmetic treatment that uses hyaluronic acid fillers to enhance lip volume, improve symmetry, define the lip border, and create a smoother, more hydrated appearance. A specific lip filler product has not been named for Ankeny.",
      },
      {
        q: "Is lip filler the same as Botox?",
        a: `No. Botox does not add volume. Lip filler is planned as its own treatment. Botox, Xeomin, and Jeuveau are neuromodulators, not fillers. The injectables page is ${PRELAUNCH_INJECTABLES_URL}.`,
      },
      {
        q: "Is lip filler separate from dermal fillers?",
        a: `Yes. Lip filler is planned as its own treatment, separate from the dermal fillers and biostimulators page: ${SITE_URL}/services/fillers.`,
      },
      {
        q: "Will lip filler look natural?",
        a: "The West Des Moines lip filler page says the goal is to enhance, not overwhelm, with subtle improvements that complement facial features while maintaining natural proportions and movement. How any one person responds is individual.",
      },
      {
        q: "What can happen after lip filler?",
        a: "Temporary swelling is common after lip filler. The West Des Moines lip filler page says mild swelling, tenderness, and bruising are common during the first few days. How any one person responds is individual. This page is general information, not medical advice.",
      },
      {
        q: "Where will Ankeny lip filler visits be?",
        a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. Coming ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      bookNow(),
    ],
    related: ["fillers", "injectables"],
  },
  facials: {
    title: "Facials in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Custom facials, medical microneedling, and dermaplaning are planned in Ankeny. Opening ${OPENING}. Join the list or book West Des Moines.`,
    quickAnswer: `Facials and skin treatments planned for Ankeny are custom facials, medical microneedling, and dermaplaning. The West Des Moines skincare pages describe custom facials as personalized treatments, medical microneedling as controlled microchannels with VAMP and PDRN, and dermaplaning as removal of dead skin cells and fine facial hair. Coming ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
    about: [
      "Facials and skin treatments planned for Ankeny are custom facials, medical microneedling, and dermaplaning. A provider decides which, if any, is appropriate.",
      "The West Des Moines skincare pages describe these as professional facial treatments and advanced skincare services tailored to skin type, concerns, and goals. This Ankeny page uses those descriptions. It does not add a treatment that is not on the Ankeny list.",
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
        text: "The West Des Moines custom facials page describes custom facials as personalized skincare treatments tailored to skin type, concerns, and goals, using professional techniques and medical-grade products.",
      },
      {
        name: "Medical Microneedling",
        text: "The West Des Moines medical microneedling page describes Medical Microneedling as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. Controlled microchannels are created in the skin. A provider decides if it is a fit.",
      },
      {
        name: "Dermaplaning",
        text: "The West Des Moines dermaplaning page describes dermaplaning as a non-invasive treatment that uses a specialized blade to remove dead skin cells and fine facial hair, often called peach fuzz.",
      },
    ],
    comparison: {
      heading: "How they compare",
      intro: [
        "These three treatments are planned for Ankeny. The lines below follow the matching West Des Moines skincare pages. A provider decides which, if any, is appropriate.",
      ],
      columns: ["Treatment", "What the West Des Moines page says"],
      rows: [
        {
          cells: [
            "Custom Facials",
            "Personalized skincare treatments tailored to skin type, concerns, and goals, using professional techniques and medical-grade products.",
          ],
        },
        {
          cells: [
            "Medical Microneedling",
            "Traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. Controlled microchannels are created in the skin.",
          ],
        },
        {
          cells: [
            "Dermaplaning",
            "A non-invasive treatment that uses a specialized blade to remove dead skin cells and fine facial hair, often called peach fuzz.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "When will facials be available in Ankeny?",
        a: `Coming ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "Which facials are planned?",
        a: "Custom Facials, Medical Microneedling, and Dermaplaning.",
      },
      {
        q: "What is a custom facial?",
        a: "The West Des Moines custom facials page describes custom facials as personalized skincare treatments tailored to skin type, concerns, and goals. Unlike one-size-fits-all treatments, every facial is customized using professional techniques and medical-grade products. A provider decides whether a custom facial is appropriate.",
      },
      {
        q: "What is medical microneedling?",
        a: "The West Des Moines medical microneedling page describes Medical Microneedling as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. During treatment, controlled microchannels are created in the skin. A provider decides whether it is appropriate. This page is general information, not medical advice.",
      },
      {
        q: "Is medical microneedling the same as a custom facial?",
        a: "No. A custom facial is a personalized skincare visit. Medical microneedling uses controlled microchannels in the skin. Both are planned for Ankeny. A provider decides which, if any, is appropriate.",
      },
      {
        q: "What is dermaplaning?",
        a: "The West Des Moines dermaplaning page describes dermaplaning as a non-invasive skincare treatment that uses a specialized blade to remove dead skin cells and fine facial hair, often called peach fuzz, from the surface of the skin.",
      },
      {
        q: "Does dermaplaning make facial hair grow back thicker?",
        a: "No. Dermaplaning does not change the color, thickness, or growth rate of facial hair.",
      },
      {
        q: "Where will Ankeny facial visits be?",
        a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. Coming ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      {
        q: "Are injectables or fillers the same as these facials?",
        a: `No. Facials and skin treatments are planned separately from injectables and dermal fillers. The injectables page is ${PRELAUNCH_INJECTABLES_URL}. The dermal fillers page is ${PRELAUNCH_FILLERS_URL}.`,
      },
      bookNow(),
    ],
    related: ["injectables", "fillers"],
  },
  wellness: {
    title: "Functional Medicine in Ankeny, IA | Aesthetic Collective",
    metaDescription: `Hormone therapy is planned in Ankeny for ${OPENING}. Virtual medical weight loss is available now. Join the list or book West Des Moines.`,
    quickAnswer: `Functional medicine and wellness planned for Ankeny are hormone therapy and medical weight loss. The West Des Moines functional medicine page describes hormone therapy as customized from symptoms, health history, and laboratory testing, and medical weight loss as a physician-guided program. Hormone therapy at the Ankeny office is planned for ${OPENING}. Medical weight loss is available now through virtual appointments. Coming ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
    about: [
      "Functional medicine and wellness planned for Ankeny are hormone therapy and medical weight loss. Both are medical conversations. A licensed provider decides whether either is appropriate.",
      "The West Des Moines functional medicine page describes functional medicine as focusing on identifying underlying factors that may be affecting energy, metabolism, hormone balance, and overall well-being. This Ankeny page uses that description. It does not add a service that is not on the Ankeny list.",
      `Hormone therapy at the Ankeny office is planned for ${OPENING}. Medical weight loss is available now through virtual appointments. This page does not name medications, and it does not promise a change in how you feel or in your weight.`,
    ],
    who: [
      "These visits are for adults who want to talk with a provider about hormones or weight. The West Des Moines functional medicine page says individuals experiencing symptoms that may be associated with hormonal changes, or who want a consultation about weight management, may benefit from a consultation. They are not for everyone, and they are not emergency care. This page is general information, not medical advice.",
    ],
    expect: [
      "The West Des Moines hormone therapy page says the visit starts with a review of symptoms, health history, lifestyle factors, and wellness goals to determine whether hormone therapy may be appropriate. Laboratory testing may be part of that evaluation.",
      "The West Des Moines medical weight loss page says the visit starts with a review of health history, lifestyle, weight management goals, and any factors that may be affecting progress. A provider decides whether hormone therapy or medical weight loss is appropriate. This page does not describe a protocol.",
    ],
    options: [
      {
        name: "Hormone Therapy",
        text: `The West Des Moines hormone therapy page describes hormone therapy as customized based on symptoms, health history, and laboratory testing. Any medication would be decided by a provider. None are named here. Hormone therapy at the Ankeny office is planned for ${OPENING}.`,
      },
      {
        name: "Medical Weight Loss",
        text: "The West Des Moines medical weight loss page describes medical weight loss as a physician-guided approach that goes beyond diet and exercise alone. This page does not name a medication or an amount of weight. Medical weight loss is available now through virtual appointments.",
        href: "/services/medical-weight-loss",
      },
    ],
    comparison: {
      heading: "How they compare",
      intro: [
        "These two services are planned for Ankeny. The lines below follow the matching West Des Moines pages. A provider decides which, if either, is appropriate.",
      ],
      columns: ["Service", "What the West Des Moines page says"],
      rows: [
        {
          cells: [
            "Hormone Therapy",
            "Customized based on symptoms, health history, and laboratory testing. The visit covers symptoms, health history, lifestyle factors, and wellness goals.",
          ],
        },
        {
          cells: [
            "Medical Weight Loss",
            "A physician-guided approach to weight management that goes beyond diet and exercise alone. Programs are tailored to health history, lifestyle, goals, and individual needs.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "When will hormone therapy be available in Ankeny?",
        a: `Coming ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "Is hormone therapy available before the Ankeny office opens?",
        a: `No. Hormone therapy at the Ankeny office is planned for ${OPENING}. There is no exact opening date. Medical weight loss is a separate service and is available now through virtual appointments: ${PRELAUNCH_MWL_URL}. Until Ankeny opens, you can also book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
      },
      {
        q: "When will medical weight loss be available?",
        a: `Medical weight loss is available now through virtual appointments: ${PRELAUNCH_MWL_URL}. ${MEDICAL_WEIGHT_LOSS_PRICE}. The Ankeny office opens ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "What wellness services are planned?",
        a: "Hormone Therapy and Medical Weight Loss.",
      },
      {
        q: "What is functional medicine?",
        a: "The West Des Moines functional medicine page says functional medicine focuses on identifying and addressing underlying factors that may contribute to health concerns rather than simply managing symptoms. A provider decides whether hormone therapy or medical weight loss is appropriate. This page is general information, not medical advice.",
      },
      {
        q: "What is hormone therapy?",
        a: `The West Des Moines hormone therapy page describes hormone therapy as customized based on symptoms, health history, and laboratory testing. Hormone levels naturally change over time and may contribute to symptoms such as fatigue, low energy, mood changes, sleep concerns, weight fluctuations, and reduced libido. A provider decides whether hormone therapy is appropriate. Hormone therapy at the Ankeny office is planned for ${OPENING}. This page does not name medications.`,
      },
      {
        q: "What is medical weight loss?",
        a: `The West Des Moines medical weight loss page describes medical weight loss as a physician-guided approach to weight management that goes beyond diet and exercise alone. Programs there are tailored to health history, lifestyle, goals, and individual needs. The Ankeny page is ${PRELAUNCH_MWL_URL}. This page does not name a medication or an amount of weight.`,
      },
      {
        q: "Is hormone therapy the same as medical weight loss?",
        a: `No. Hormone therapy is a visit about hormones. Medical weight loss is a visit about weight with a provider. Both are planned for Ankeny. Medical weight loss is available now through virtual appointments: ${PRELAUNCH_MWL_URL}. Hormone therapy at the Ankeny office is planned for ${OPENING}.`,
      },
      {
        q: "Are medications listed on this page?",
        a: "No. A provider would discuss any medication at a visit. None are named here.",
      },
      {
        q: "Where will Ankeny wellness visits be?",
        a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. Coming ${OPENING}. There is no exact opening date. Medical weight loss is available now through virtual appointments.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      {
        q: "Where can I read other Ankeny pre-launch answers?",
        a: `The Ankeny FAQ page is ${PRELAUNCH_FAQ_URL}. It covers the opening window, the Ankeny address, the opening list, West Des Moines visits, and virtual medical weight loss.`,
      },
      bookNow(),
    ],
    related: ["medical-weight-loss"],
  },
  "medical-weight-loss": {
    title: `Medical Weight Loss in Ankeny, IA (Opening ${OPENING})`,
    metaDescription: `Medical weight loss is available now through virtual appointments for Ankeny patients. ${MEDICAL_WEIGHT_LOSS_PRICE}. The Ankeny office opens ${OPENING}.`,
    indexDescription: `Available now through virtual appointments. The Ankeny office opens ${OPENING}.`,
    lead: `Medical weight loss is available now through virtual appointments. The Ankeny office opens ${OPENING}. There is no exact opening date.`,
    priceLine: MEDICAL_WEIGHT_LOSS_PRICE,
    quickFacts: {
      heading: MEDICAL_WEIGHT_LOSS_FACTS_HEADING,
      items: [
        {
          label: "Start now",
          text: "Ankeny patients can start medical weight loss now through virtual appointments.",
        },
        {
          label: "Starting amount",
          text: MEDICAL_WEIGHT_LOSS_PRICE,
        },
        {
          label: "Ankeny office",
          text: `Opening ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date.`,
        },
      ],
    },
    walkthrough: {
      heading: MEDICAL_WEIGHT_LOSS_WALKTHROUGH_HEADING,
      intro: [
        `Ankeny patients can start medical weight loss now through virtual appointments. The Ankeny office opens ${OPENING} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. There is no exact opening date and no Ankeny booking link.`,
      ],
      steps: [
        {
          name: "Get started virtually today",
          text: `There is no Ankeny phone number yet. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny. ${MEDICAL_WEIGHT_LOSS_PRICE}. A provider decides whether medical weight loss is appropriate. This page is general information, not medical advice.`,
        },
        {
          name: "What a virtual visit covers",
          text: "The West Des Moines medical weight loss page says the visit starts with a review of health history, lifestyle, weight management goals, and any factors that may be affecting progress. A provider may recommend laboratory testing and develop a customized treatment plan based on individual needs and goals. Follow-up visits help track progress, make adjustments when necessary, and provide continued support.",
        },
        {
          name: "Continue at the Ankeny office when it opens",
          text: `When the Ankeny office opens, patients who started with virtual appointments can continue medical weight loss care at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. The office opens ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
        },
      ],
    },
    about: [
      `Medical weight loss is available now through virtual appointments. The Ankeny office opens ${OPENING}. There is no exact opening date. The West Des Moines medical weight loss page describes it as a physician-guided program tailored to your health history, lifestyle, and goals, rather than diet and exercise alone. Plans may include nutritional guidance, lifestyle recommendations, ongoing monitoring, and medication when it is medically appropriate.`,
      "That page describes medical weight loss as a physician-guided approach to weight management that goes beyond diet and exercise alone. Programs there are tailored to health history, lifestyle, goals, and individual needs. Treatment plans may include nutritional guidance, lifestyle recommendations, ongoing monitoring, and medication options when medically appropriate. The stated goal is to help patients build sustainable habits and long-term strategies that support overall health and wellness.",
      "The same page says the program may address difficulty losing weight despite diet and exercise, weight regain, metabolic health concerns, and lifestyle and nutrition support. For weight regain, it says the program provides accountability and structured support designed to encourage long-term success. It also lists personalized treatment plans, physician-guided care, ongoing accountability and support, nutrition and lifestyle guidance, evidence-based treatment recommendations, medication options when appropriate, regular progress monitoring, and a focus on sustainable, long-term results.",
    ],
    who: [
      "The West Des Moines page says individuals who are struggling to achieve their weight management goals, or who are looking for structured professional support, may benefit from a consultation. It is not for everyone. A provider decides whether it is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "At West Des Moines, the visit starts with a review of health history, lifestyle, weight management goals, and any factors that may be affecting progress.",
      "A provider may recommend laboratory testing and develop a customized treatment plan based on individual needs and goals.",
      "Follow-up visits help track progress, make adjustments when necessary, and provide continued support.",
    ],
    faqs: [
      {
        q: "Can Ankeny patients start medical weight loss now?",
        a: `Yes. Ankeny patients can start medical weight loss now through virtual appointments. The Ankeny office opens ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do virtual appointments work for Ankeny patients?",
        a: `Ankeny patients can start medical weight loss now through virtual appointments. There is no Ankeny booking link and no Ankeny phone number yet. Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny. The West Des Moines medical weight loss page says the visit starts with a review of health history, lifestyle, weight management goals, and any factors that may be affecting progress. A provider may recommend laboratory testing and develop a customized treatment plan. Follow-up visits help track progress and provide continued support.`,
      },
      {
        q: "How do I get started with virtual medical weight loss today?",
        a: `Book at West Des Moines: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny. ${MEDICAL_WEIGHT_LOSS_PRICE}. A provider decides whether medical weight loss is appropriate.`,
      },
      {
        q: "What happens when the Ankeny office opens?",
        a: `When the Ankeny office opens, patients who started medical weight loss through virtual appointments can continue care at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. The office opens ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "Where will Ankeny medical weight loss visits be after the office opens?",
        a: `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}. Opening ${OPENING}. There is no exact opening date. Until then, medical weight loss is available through virtual appointments.`,
      },
      {
        q: "When does the Ankeny office open?",
        a: `The Ankeny office opens ${OPENING}. There is no exact opening date. Medical weight loss is available now through virtual appointments.`,
      },
      {
        q: MEDICAL_WEIGHT_LOSS_COST_QUESTION,
        a: MEDICAL_WEIGHT_LOSS_PRICE,
      },
      {
        q: "Are GLP-1 medications part of medical weight loss?",
        a: "The West Des Moines page says that, when medically appropriate, GLP-1 medications may be included as part of a comprehensive, physician-supervised weight loss program. Virtual appointments are available now.",
      },
      {
        q: "Who is a candidate for medical weight loss?",
        a: "The West Des Moines page says individuals who are struggling to achieve their weight management goals, or who are looking for structured professional support, may benefit from a consultation. A provider decides whether it is appropriate.",
      },
      {
        q: "How much weight can I expect to lose?",
        a: "The West Des Moines page says results vary based on the individual, treatment plan, lifestyle factors, and adherence to recommendations. A provider discusses expectations at a consultation. This page does not state an amount of weight.",
      },
      {
        q: "Are medications required?",
        a: "The West Des Moines page says no. Treatment plans are personalized, and medication recommendations are based on individual needs and medical appropriateness.",
      },
      {
        q: "Who oversees the medical weight loss program?",
        a: "The West Des Moines page says qualified healthcare providers oversee the program, monitor progress, and adjust recommendations. This page does not name an Ankeny provider.",
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Opening ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      bookNow(),
    ],
    related: ["wellness"],
  },
  "medical-microneedling": {
    title: "Medical Microneedling, Ankeny | Aesthetic Collective",
    metaDescription: `Medical microneedling with VAMP and PDRN is planned in Ankeny. Opening ${OPENING}. Join the opening list or book West Des Moines.`,
    indexDescription: `Medical microneedling is planned for Ankeny. Opening ${OPENING}.`,
    quickFacts: {
      heading: MEDICAL_WEIGHT_LOSS_FACTS_HEADING,
      items: [
        {
          label: "Planned treatment",
          text: "Medical Microneedling. The West Des Moines medical microneedling page describes it as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN.",
        },
        {
          label: "Ankeny office",
          text: `Opening ${OPENING} at ${ANKENY_ADDRESS}. There is no exact opening date.`,
        },
        {
          label: "Book now",
          text: `Book at the West Des Moines studio: ${WDM.bookUrl} or call ${WDM.phone}. That phone number is West Des Moines, not Ankeny.`,
        },
      ],
    },
    openingCta: {
      heading: OPENING_CTA_HEADING,
      text: OPENING_CTA_TEXT,
    },
    about: [
      "Medical Microneedling is planned for Ankeny. The West Des Moines medical microneedling page describes Medical Microneedling as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. During treatment, controlled microchannels are created in the skin.",
      "The same page says Medical Microneedling is often chosen by patients seeking a more advanced approach to skin renewal than traditional microneedling alone. A provider decides whether it is appropriate.",
      `This treatment is planned for the Ankeny office at ${ANKENY_ADDRESS}. Coming ${OPENING}. There is no exact opening date.`,
    ],
    who: [
      "This is for adults who want to ask about skin texture, hydration, or skin quality. It is not for everyone. A provider decides whether Medical Microneedling is appropriate. This page is general information, not medical advice.",
    ],
    expect: [
      "The West Des Moines medical microneedling page says the visit starts with a consultation: the provider evaluates skin concerns, discusses goals, and determines whether Medical Microneedling is the right treatment.",
      "That page says that after a topical numbing cream, microneedling is performed to create controlled microchannels in the skin. VAMP and PDRN are then incorporated into the treatment.",
    ],
    options: [
      {
        name: "Medical Microneedling",
        text: "The West Des Moines medical microneedling page describes Medical Microneedling as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. Controlled microchannels are created in the skin.",
      },
      {
        name: "VAMP and PDRN",
        text: "The West Des Moines medical microneedling page says VAMP and PDRN are regenerative ingredients used to support skin renewal, hydration, and overall skin quality as part of Medical Microneedling treatments.",
      },
    ],
    comparison: {
      heading: "How they compare",
      intro: [
        "Medical Microneedling is planned for Ankeny. The lines below follow the West Des Moines medical microneedling page. A provider decides whether it is appropriate.",
      ],
      columns: ["Treatment", "What the West Des Moines page says"],
      rows: [
        {
          cells: [
            "Traditional microneedling",
            "Traditional microneedling focuses on collagen stimulation and skin renewal.",
          ],
        },
        {
          cells: [
            "Medical Microneedling",
            "Medical Microneedling enhances the treatment with regenerative ingredients such as VAMP and PDRN. Controlled microchannels are created in the skin.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "When will medical microneedling be available in Ankeny?",
        a: `Coming ${OPENING}. There is no exact opening date. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
      },
      {
        q: "What is medical microneedling?",
        a: "The West Des Moines medical microneedling page describes Medical Microneedling as traditional microneedling combined with regenerative ingredients, including VAMP and PDRN. During treatment, controlled microchannels are created in the skin. A provider decides whether it is appropriate. This page is general information, not medical advice.",
      },
      {
        q: "What is the difference between microneedling and Medical Microneedling?",
        a: "The West Des Moines medical microneedling page says traditional microneedling focuses on collagen stimulation and skin renewal. Medical Microneedling enhances the treatment with regenerative ingredients such as VAMP and PDRN.",
      },
      {
        q: "What are VAMP and PDRN?",
        a: "The West Des Moines medical microneedling page says VAMP and PDRN are advanced regenerative ingredients used to support skin renewal, hydration, and overall skin quality as part of Medical Microneedling treatments.",
      },
      {
        q: "Is medical microneedling the same as a custom facial?",
        a: `No. A custom facial is a personalized skincare visit. Medical microneedling uses controlled microchannels in the skin. Both are planned for Ankeny. The facials page is ${PRELAUNCH_FACIALS_URL}.`,
      },
      {
        q: "Where will Ankeny medical microneedling visits be?",
        a: `${ANKENY_ADDRESS}. Coming ${OPENING}. There is no exact opening date.`,
      },
      {
        q: "How do I join the opening list?",
        a: `Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}. Coming ${OPENING}. There is no exact opening date and no Ankeny booking link.`,
      },
      {
        q: "Are injectables the same as medical microneedling?",
        a: `No. Medical microneedling is a skin treatment. Botox, Xeomin, Daxxify, and Jeuveau are neuromodulators. The injectables page is ${PRELAUNCH_INJECTABLES_URL}.`,
      },
      bookNow(),
    ],
    related: ["facials", "injectables"],
  },
};

/**
 * Live West Des Moines pages for the same service (each returned HTTP 200
 * with no redirect). The injectables slug contains "dysport"; that string
 * stays in the URL only and is kept out of the copy scan and visible text.
 */
const WDM_SERVICE_HREF: Record<string, string> = {
  injectables: "https://aestheticcollectives.com/services/injectables/botox-dysport-xeomin",
  "medical-microneedling": "https://aestheticcollectives.com/services/skincare/medical-microneedling",
  fillers: "https://aestheticcollectives.com/services/injectables/dermal-fillers",
  "lip-filler": "https://aestheticcollectives.com/services/injectables/lip-filler",
  facials: "https://aestheticcollectives.com/services/skincare",
  wellness: "https://aestheticcollectives.com/services/functional-medicine",
  // Confirmed HTTP 200 with no redirect on 2026-12-10. Canonical URL on the live site.
  "medical-weight-loss": "https://aestheticcollectives.com/services/functional-medicine/weight-loss",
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
  "medical-weight-loss": "/services/functional-medicine/weight-loss",
  "medical-microneedling": "/services/skincare/medical-microneedling",
};

export function openRedirectForSlug(slug: string): string | null {
  return OPEN_REDIRECT[slug] ?? null;
}

export const PRELAUNCH_SERVICES_INDEX = {
  title: "Services in Ankeny, IA | Aesthetic Collective",
  metaDescription: `Services planned for Aesthetic Collective in Ankeny, opening ${OPENING}: injectables, dermal fillers, lip filler, facials, and wellness.`,
};

/** Existing consultation description from the Ankeny injectables copy. */
export const CONSULTATION_DESCRIPTION =
  "Every treatment begins with a comprehensive consultation where we evaluate your concerns, discuss your desired results, and recommend the most appropriate options based on your unique anatomy and lifestyle.";

function plannedServicesAnswer(): string {
  const names = [
    ...PRELAUNCH_SERVICES.map((service) => service.name),
    ...STANDALONE_PRELAUNCH_PAGES.map((page) => page.name),
  ];
  return `Planned services are ${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}.`;
}

/**
 * Visible FAQ copy for /services. The same strings are rendered on the page
 * and emitted as the page's FAQPage node, word for word.
 */
export function prelaunchServicesIndexFaqs(): FAQ[] {
  return [
    {
      q: "When does Aesthetic Collective Ankeny open?",
      a: `${OPENING}. No exact opening date has been announced.`,
    },
    {
      q: "Where is Aesthetic Collective Ankeny?",
      a: `${ANKENY_ADDRESS}.`,
    },
    {
      q: "Which services are planned for Ankeny?",
      a: plannedServicesAnswer(),
    },
    {
      q: "Can I book now?",
      a: `Not yet. Join the opening list: ${PRELAUNCH_OPENING_LIST_URL}.`,
    },
    {
      q: "What happens at a consultation?",
      a: CONSULTATION_DESCRIPTION,
    },
  ];
}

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
  /plano/i,
  /\btexas\b/i,
  /medically reviewed/i,
];

function assertClean(label: string, text: string) {
  let scanned = text;
  if (label === "medical-weight-loss") {
    const priceCount = text.split(MEDICAL_WEIGHT_LOSS_PRICE).length - 1;
    if (priceCount < 1) throw new Error("medical-weight-loss must include the approved price");
    if (!text.includes(MEDICAL_WEIGHT_LOSS_COST_QUESTION)) {
      throw new Error("medical-weight-loss must ask the approved cost question");
    }
    const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
    if (!text.includes(address) || !text.includes(`Opening ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error("medical-weight-loss must keep the Spring 2027 opening and the Ankeny address");
    }
    if (!text.includes("Ankeny patients can start") || !text.includes("virtual appointments")) {
      throw new Error("medical-weight-loss must say Ankeny patients can start now through virtual appointments");
    }
    if (!text.includes(MEDICAL_WEIGHT_LOSS_FACTS_HEADING) || !text.includes(MEDICAL_WEIGHT_LOSS_WALKTHROUGH_HEADING)) {
      throw new Error("medical-weight-loss must include Quick Facts and the virtual appointment walkthrough");
    }
    if (!text.includes("continue medical weight loss care") && !text.includes("continue care")) {
      throw new Error("medical-weight-loss must say care can continue at the Ankeny office when it opens");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("medical-weight-loss must send booking to West Des Moines");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("medical-weight-loss must link the opening list");
    }
    if (!text.includes("no Ankeny booking link") || !text.includes("no Ankeny phone number")) {
      throw new Error("medical-weight-loss must not invent an Ankeny booking link or phone number");
    }
    // Drop only this page's approved price and its cost question. Any other
    // dollar amount, price word, or billing period still fails the scan.
    scanned = text.split(MEDICAL_WEIGHT_LOSS_PRICE).join("").split(MEDICAL_WEIGHT_LOSS_COST_QUESTION).join("");
    if (/\bper\s+(month|visit|week|year)\b/i.test(scanned) || /\bmonthly\b/i.test(scanned)) {
      throw new Error("medical-weight-loss price must not include a billing period");
    }
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const mwlLine = llms.split("\n").find((line) => line.startsWith(`- ${PRELAUNCH_MWL_URL}`));
    if (!mwlLine) throw new Error("llms.txt is missing the medical weight loss line");
    for (const required of [
      "virtual appointments",
      MEDICAL_WEIGHT_LOSS_PRICE,
      address,
      `Opening ${OPENING}`,
      WDM.bookUrl,
      WDM.phone,
    ]) {
      if (!mwlLine.includes(required)) throw new Error(`llms.txt medical weight loss line is missing: ${required}`);
    }
  }
  if (label === "injectables") {
    if (text.split(MEDICAL_WEIGHT_LOSS_PRICE).length - 1 !== 1) {
      throw new Error("injectables must mention the medical weight loss price once");
    }
    if (text.split(DYSPORT_SENTENCE).length - 1 !== 1) {
      throw new Error("injectables must say we don't carry Dysport once");
    }
    if (!text.includes(COMPLIMENTARY_CONSULT_QUESTION) || text.split(COMPLIMENTARY_CONSULT_SENTENCE).length - 1 !== 1) {
      throw new Error("injectables must attribute the complimentary consultation to West Des Moines");
    }
    if (!text.includes("does not set a number of days") || /\b\d+\s*(day|days)\b/i.test(text)) {
      throw new Error("injectables must not invent a number of days before an event");
    }
    if (!text.includes(PRELAUNCH_DURATION_GUIDE_URL) || !text.includes(PRELAUNCH_LIP_FILLER_URL)) {
      throw new Error("injectables FAQ must link the duration guide and lip filler");
    }
    if (!text.includes("12 to 16 weeks") || !text.includes("does not state a duration")) {
      throw new Error("injectables must keep the Xeomin and Jeuveau label limits");
    }
    if (!text.includes("does not say how long a Daxxify effect lasts")) {
      throw new Error("injectables must leave Daxxify duration unstated");
    }
    if (!text.includes(MEDICAL_WEIGHT_LOSS_FACTS_HEADING) || !text.includes(OPENING_CTA_HEADING)) {
      throw new Error("injectables must include Quick Facts and the opening booking block");
    }
    if (!text.includes(ANKENY_ADDRESS) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error("injectables must keep the Spring 2027 opening and the Ankeny address");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL) || !text.includes(PRELAUNCH_FILLERS_URL)) {
      throw new Error("injectables FAQ must link the opening list and dermal fillers");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("injectables FAQ must send booking to West Des Moines");
    }
    const llmsInjectables = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const injectablesLine = llmsInjectables
      .split("\n")
      .find((line) => line.startsWith(`- ${PRELAUNCH_INJECTABLES_URL}`));
    if (!injectablesLine) throw new Error("llms.txt is missing the injectables line");
    for (const required of [
      "Botox",
      "Xeomin",
      "Daxxify",
      "Jeuveau",
      ANKENY_ADDRESS,
      `Opening ${OPENING}`,
      PRELAUNCH_OPENING_LIST_URL,
      WDM.bookUrl,
      WDM.phone,
    ]) {
      if (!injectablesLine.includes(required)) throw new Error(`llms.txt injectables line is missing: ${required}`);
    }
    scanned = scanned
      .split(MEDICAL_WEIGHT_LOSS_PRICE)
      .join("")
      .split(DYSPORT_SENTENCE)
      .join("")
      .split(COMPLIMENTARY_CONSULT_QUESTION)
      .join("")
      .split(COMPLIMENTARY_CONSULT_SENTENCE)
      .join("");
  }
  if (label === "fillers") {
    const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
    if (!text.includes(address) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error("fillers must keep the Spring 2027 opening and the Ankeny address");
    }
    for (const name of ["Belotero", "RHA", "Radiesse"]) {
      if (!text.includes(name)) throw new Error(`fillers copy must name ${name}`);
    }
    if (!text.includes("hyaluronic acid filler") || !text.includes("biostimulator")) {
      throw new Error("fillers must distinguish hyaluronic acid filler from biostimulator");
    }
    if (!text.includes("supports natural collagen production")) {
      throw new Error("fillers must keep the West Des Moines collagen wording for Radiesse");
    }
    if (!text.includes(PRELAUNCH_LIP_FILLER_URL)) {
      throw new Error("fillers FAQ must link the lip filler page");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("fillers FAQ must link the opening list");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("fillers FAQ must send booking to West Des Moines");
    }
    if (/\bresults?\b/i.test(text) || /\blong-lasting\b/i.test(text) || /\b\d+\s*(month|months|week|weeks|year|years)\b/i.test(text)) {
      throw new Error("fillers must not state a duration or a result");
    }
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    for (const required of [
      `${SITE_URL}/services/fillers`,
      "Belotero",
      "RHA",
      "Radiesse",
      "hyaluronic acid",
      "biostimulator",
      PRELAUNCH_LIP_FILLER_URL,
      PRELAUNCH_OPENING_LIST_URL,
      WDM.bookUrl,
      WDM.phone,
    ]) {
      if (!llms.includes(required)) throw new Error(`llms.txt is missing fillers fact: ${required}`);
    }
  }
  if (label === "lip-filler") {
    const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
    if (!text.includes(address) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error('lip-filler must keep the Spring 2027 opening, the Ankeny address, and "no exact opening date"');
    }
    if (!text.includes("A specific lip filler product has not been named for Ankeny")) {
      throw new Error("lip-filler must keep that a specific lip filler product has not been named for Ankeny");
    }
    for (const name of ["Belotero", "RHA", "Radiesse"]) {
      if (text.includes(name)) throw new Error(`lip-filler must not name ${name}`);
    }
    if (!text.includes("West Des Moines lip filler page")) {
      throw new Error("lip-filler must attribute general facts to the West Des Moines lip filler page");
    }
    if (!text.includes(PRELAUNCH_INJECTABLES_URL)) {
      throw new Error("lip-filler FAQ must link the injectables page");
    }
    if (!text.includes(`${SITE_URL}/services/fillers`)) {
      throw new Error("lip-filler FAQ must link the fillers page");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("lip-filler FAQ must link the opening list");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("lip-filler FAQ must send booking to West Des Moines");
    }
    if (
      /\b(healing|downtime|recovery)\b/i.test(text) ||
      /\b(lasts|lasting)\b/i.test(text) ||
      /\blong-lasting\b/i.test(text) ||
      /\b\d+\s*(hour|hours|day|days|week|weeks|month|months|year|years)\b/i.test(text)
    ) {
      throw new Error("lip-filler must not state a duration or a healing timeline");
    }
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const lipLine = llms.split("\n").find((line) => line.startsWith(`- ${SITE_URL}/services/lip-filler`));
    if (!lipLine) throw new Error("llms.txt is missing the lip filler line");
    for (const required of [
      "hyaluronic acid fillers",
      `${SITE_URL}/services/fillers`,
      `${SITE_URL}/services/injectables`,
      PRELAUNCH_OPENING_LIST_URL,
    ]) {
      if (!lipLine.includes(required)) throw new Error(`llms.txt lip filler line is missing: ${required}`);
    }
  }
  if (label === "medical-microneedling") {
    if (!text.includes(ANKENY_ADDRESS) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error("medical-microneedling must keep the Spring 2027 opening, the Ankeny address, and \"no exact opening date\"");
    }
    if (!text.includes("VAMP") || !text.includes("PDRN")) {
      throw new Error("medical-microneedling must keep the West Des Moines VAMP and PDRN wording");
    }
    if (!text.includes("West Des Moines medical microneedling page")) {
      throw new Error("medical-microneedling must attribute general facts to the West Des Moines medical microneedling page");
    }
    if (!text.includes(MEDICAL_WEIGHT_LOSS_FACTS_HEADING) || !text.includes(OPENING_CTA_HEADING)) {
      throw new Error("medical-microneedling must include Quick Facts and the opening booking block");
    }
    if (!text.includes(PRELAUNCH_FACIALS_URL) || !text.includes(PRELAUNCH_INJECTABLES_URL)) {
      throw new Error("medical-microneedling FAQ must link the facials and injectables pages");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("medical-microneedling FAQ must link the opening list");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("medical-microneedling FAQ must send booking to West Des Moines");
    }
    if (
      /\b(healing|downtime|recovery)\b/i.test(text) ||
      /\b(lasts|lasting)\b/i.test(text) ||
      /\b\d+\s*(hour|hours|day|days|week|weeks|month|months|year|years)\b/i.test(text)
    ) {
      throw new Error("medical-microneedling must not state a duration or a healing timeline");
    }
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const line = llms.split("\n").find((entry) => entry.startsWith(`- ${PRELAUNCH_MICRONEEDLING_URL}`));
    if (!line) throw new Error("llms.txt is missing the medical microneedling line");
    for (const required of [
      "Medical Microneedling",
      "VAMP",
      "PDRN",
      PRELAUNCH_FACIALS_URL,
      PRELAUNCH_INJECTABLES_URL,
      PRELAUNCH_OPENING_LIST_URL,
      ANKENY_ADDRESS,
    ]) {
      if (!line.includes(required)) throw new Error(`llms.txt medical microneedling line is missing: ${required}`);
    }
  }
  if (label === "facials") {
    const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
    if (!text.includes(address) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error("facials must keep the Spring 2027 opening, the Ankeny address, and \"no exact opening date\"");
    }
    for (const name of ["Custom Facials", "Medical Microneedling", "Dermaplaning"]) {
      if (!text.includes(name)) throw new Error(`facials copy must name ${name}`);
    }
    if (!text.includes("VAMP") || !text.includes("PDRN")) {
      throw new Error("facials must keep the West Des Moines VAMP and PDRN wording for medical microneedling");
    }
    if (!text.includes("West Des Moines")) {
      throw new Error("facials must attribute general facts to the West Des Moines skincare pages");
    }
    if (!text.includes("does not change the color, thickness, or growth rate of facial hair")) {
      throw new Error("facials must keep the dermaplaning hair sentence");
    }
    if (!text.includes(PRELAUNCH_INJECTABLES_URL) || !text.includes(PRELAUNCH_FILLERS_URL)) {
      throw new Error("facials FAQ must link the injectables and fillers pages");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("facials FAQ must link the opening list");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("facials FAQ must send booking to West Des Moines");
    }
    if (
      /\b(healing|downtime|recovery)\b/i.test(text) ||
      /\b(lasts|lasting)\b/i.test(text) ||
      /\b\d+\s*(hour|hours|day|days|week|weeks|month|months|year|years)\b/i.test(text)
    ) {
      throw new Error("facials must not state a duration or a healing timeline");
    }
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const facialsLine = llms.split("\n").find((line) => line.startsWith(`- ${PRELAUNCH_FACIALS_URL}`));
    if (!facialsLine) throw new Error("llms.txt is missing the facials line");
    for (const required of [
      "Custom Facials",
      "Medical Microneedling",
      "Dermaplaning",
      "VAMP",
      "PDRN",
      PRELAUNCH_INJECTABLES_URL,
      PRELAUNCH_FILLERS_URL,
      PRELAUNCH_OPENING_LIST_URL,
    ]) {
      if (!facialsLine.includes(required)) throw new Error(`llms.txt facials line is missing: ${required}`);
    }
  }
  if (label === "wellness") {
    const address = `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
    if (!text.includes(address) || !text.includes(`Coming ${OPENING}`) || !text.includes("no exact opening date")) {
      throw new Error('wellness must keep the Spring 2027 opening, the Ankeny address, and "no exact opening date"');
    }
    for (const name of ["Hormone Therapy", "Medical Weight Loss"]) {
      if (!text.includes(name)) throw new Error(`wellness copy must name ${name}`);
    }
    if (!text.includes("West Des Moines functional medicine page") || !text.includes("West Des Moines hormone therapy page")) {
      throw new Error("wellness must attribute general facts to the West Des Moines functional medicine pages");
    }
    if (!text.includes("available now through virtual appointments")) {
      throw new Error("wellness must say medical weight loss is available now through virtual appointments");
    }
    if (!text.includes("Hormone therapy at the Ankeny office is planned")) {
      throw new Error("wellness must keep hormone therapy planned for the Ankeny office opening");
    }
    if (text.split(MEDICAL_WEIGHT_LOSS_PRICE).length - 1 !== 1) {
      throw new Error("wellness must mention the medical weight loss price once");
    }
    if (!text.includes(PRELAUNCH_MWL_URL)) {
      throw new Error("wellness FAQ must link the medical weight loss page");
    }
    if (!text.includes(PRELAUNCH_FAQ_URL)) {
      throw new Error("wellness FAQ must link the FAQ page");
    }
    if (!text.includes(PRELAUNCH_OPENING_LIST_URL)) {
      throw new Error("wellness FAQ must link the opening list");
    }
    if (!text.includes(WDM.bookUrl) || !text.includes(WDM.phone) || !text.includes("West Des Moines, not Ankeny")) {
      throw new Error("wellness FAQ must send booking to West Des Moines");
    }
    for (const name of ["GLP-1", "semaglutide", "tirzepatide", "testosterone", "estrogen", "HRT", "BHRT"]) {
      if (text.includes(name)) throw new Error(`wellness must not name ${name}`);
    }
    scanned = scanned.split(MEDICAL_WEIGHT_LOSS_PRICE).join("");
    const llms = readFileSync(join(process.cwd(), "public/llms.txt"), "utf8");
    const wellnessLine = llms.split("\n").find((line) => line.startsWith(`- ${PRELAUNCH_WELLNESS_URL}`));
    if (!wellnessLine) throw new Error("llms.txt is missing the wellness line");
    for (const required of [
      "Hormone Therapy",
      "Medical Weight Loss",
      "virtual appointments",
      PRELAUNCH_MWL_URL,
      PRELAUNCH_FAQ_URL,
      PRELAUNCH_OPENING_LIST_URL,
    ]) {
      if (!wellnessLine.includes(required)) throw new Error(`llms.txt wellness line is missing: ${required}`);
    }
  }
  for (const pattern of BANNED) {
    if (pattern.test(scanned)) {
      throw new Error(`Prelaunch copy for ${label} matches ${pattern}`);
    }
  }
}

function knownServiceName(slug: string): string | undefined {
  return (
    PRELAUNCH_SERVICES.find((service) => service.id === slug)?.name ??
    STANDALONE_PRELAUNCH_PAGES.find((page) => page.id === slug)?.name
  );
}

function buildOne(
  id: string,
  name: string,
  products: readonly string[],
  matchProducts: boolean
): PrelaunchPage {
  const copy = COPY[id];
  if (!copy) throw new Error(`No prelaunch page copy for ${id}`);
  const options = copy.options ?? [];
  const isStandalone = STANDALONE_PRELAUNCH_PAGES.some((page) => page.id === id);
  if (matchProducts) {
    if (options.length !== products.length) {
      throw new Error(`${id} must describe every product on the home preview`);
    }
    products.forEach((product, i) => {
      if (options[i]?.name !== product) {
        throw new Error(`${id} option ${i} must be "${product}"`);
      }
    });
  }
  if (isStandalone && !copy.indexDescription) throw new Error(`${id} needs an index description`);
  if (!isStandalone && copy.indexDescription) {
    throw new Error(`${id} index description is only for standalone pages`);
  }
  if (id === "medical-weight-loss") {
    if (copy.priceLine !== MEDICAL_WEIGHT_LOSS_PRICE) {
      throw new Error("medical-weight-loss price must be the approved string");
    }
    if (!copy.lead?.includes("available now through virtual appointments")) {
      throw new Error("medical-weight-loss must say virtual appointments are available now");
    }
    if (!copy.quickFacts || copy.quickFacts.heading !== MEDICAL_WEIGHT_LOSS_FACTS_HEADING) {
      throw new Error("medical-weight-loss needs the Quick Facts / At a Glance box");
    }
    const factLabels = copy.quickFacts.items.map((item) => item.label);
    if (factLabels.join("|") !== "Start now|Starting amount|Ankeny office") {
      throw new Error("medical-weight-loss Quick Facts must list start now, the starting amount, and the Ankeny office");
    }
    if (copy.quickFacts.items[1]?.text !== MEDICAL_WEIGHT_LOSS_PRICE) {
      throw new Error("medical-weight-loss Quick Facts must use the approved starting amount");
    }
    if (!copy.walkthrough || copy.walkthrough.heading !== MEDICAL_WEIGHT_LOSS_WALKTHROUGH_HEADING) {
      throw new Error("medical-weight-loss needs the virtual appointment walkthrough");
    }
    if (copy.walkthrough.steps.length !== 3) {
      throw new Error("medical-weight-loss walkthrough must have three steps");
    }
    const requiredQuestions = [
      "Can Ankeny patients start medical weight loss now?",
      "How do virtual appointments work for Ankeny patients?",
      "How do I get started with virtual medical weight loss today?",
      "What happens when the Ankeny office opens?",
      MEDICAL_WEIGHT_LOSS_COST_QUESTION,
    ];
    for (const question of requiredQuestions) {
      if (!copy.faqs.some((faq) => faq.q === question)) {
        throw new Error(`medical-weight-loss FAQ is missing: ${question}`);
      }
    }
  } else if (copy.priceLine || copy.lead) {
    throw new Error(`${id} cannot set a price or a custom lead`);
  }
  if (id === "injectables" || id === "medical-microneedling") {
    if (!copy.quickFacts || copy.quickFacts.heading !== MEDICAL_WEIGHT_LOSS_FACTS_HEADING) {
      throw new Error(`${id} needs the Quick Facts / At a Glance box`);
    }
    const factLabels = copy.quickFacts.items.map((item) => item.label);
    const expectedLabels =
      id === "injectables"
        ? "Planned wrinkle relaxers|Ankeny office|Book now"
        : "Planned treatment|Ankeny office|Book now";
    if (factLabels.join("|") !== expectedLabels) {
      throw new Error(`${id} Quick Facts must list the planned treatment, the Ankeny office, and booking`);
    }
    if (!copy.openingCta || copy.openingCta.heading !== OPENING_CTA_HEADING) {
      throw new Error(`${id} needs the opening and West Des Moines booking block`);
    }
    if (!copy.comparison) throw new Error(`${id} needs a comparison table`);
  } else if (id !== "medical-weight-loss" && (copy.quickFacts || copy.walkthrough || copy.openingCta)) {
    throw new Error(`${id} cannot set quick facts, a walkthrough, or an opening booking block`);
  }
  if (id === "fillers") {
    if (!copy.quickAnswer || !copy.comparison) {
      throw new Error("fillers needs a quick answer and a comparison table");
    }
    const { columns, rows } = copy.comparison;
    if (columns.length !== 3 || columns.join("|") !== "Product|Category|Role") {
      throw new Error("fillers comparison columns must be Product, Category, and Role");
    }
    const products = ["Belotero", "RHA", "Radiesse"];
    if (rows.length !== products.length) throw new Error("fillers comparison must have one row per planned option");
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) throw new Error(`fillers comparison row ${i} has the wrong number of cells`);
      if (row.cells[0] !== products[i]) throw new Error(`fillers comparison row ${i} must be ${products[i]}`);
    });
    if (rows[0].cells[1] !== "Hyaluronic acid filler" || rows[1].cells[1] !== "Hyaluronic acid filler") {
      throw new Error("Belotero and RHA must stay in the hyaluronic acid filler category");
    }
    if (rows[2].cells[1] !== "Biostimulator") {
      throw new Error("Radiesse must stay in the biostimulator category");
    }
  } else if (id === "lip-filler") {
    if (!copy.quickAnswer || !copy.comparison) {
      throw new Error("lip-filler needs a quick answer and a goals table");
    }
    const { columns, rows } = copy.comparison;
    if (columns.length !== 2 || columns.join("|") !== "Goal|What the West Des Moines page says") {
      throw new Error("lip-filler comparison columns must be Goal and What the West Des Moines page says");
    }
    const goals = ["Lip Hydration", "Lip Definition", "Lip Volume Enhancement", "Lip Balancing & Symmetry"];
    if (rows.length !== goals.length) throw new Error("lip-filler comparison must list the four goals in order");
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) throw new Error(`lip-filler comparison row ${i} has the wrong number of cells`);
      if (row.cells[0] !== goals[i]) throw new Error(`lip-filler comparison row ${i} must be ${goals[i]}`);
    });
  } else if (id === "facials") {
    if (!copy.quickAnswer || !copy.comparison) {
      throw new Error("facials needs a quick answer and a comparison table");
    }
    const { columns, rows } = copy.comparison;
    if (columns.length !== 2 || columns.join("|") !== "Treatment|What the West Des Moines page says") {
      throw new Error("facials comparison columns must be Treatment and What the West Des Moines page says");
    }
    const treatments = ["Custom Facials", "Medical Microneedling", "Dermaplaning"];
    if (rows.length !== treatments.length) throw new Error("facials comparison must list the three planned treatments in order");
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) throw new Error(`facials comparison row ${i} has the wrong number of cells`);
      if (row.cells[0] !== treatments[i]) throw new Error(`facials comparison row ${i} must be ${treatments[i]}`);
    });
    if (!rows[1].cells[1].includes("VAMP") || !rows[1].cells[1].includes("PDRN")) {
      throw new Error("facials comparison must keep VAMP and PDRN on the medical microneedling row");
    }
  } else if (id === "wellness") {
    if (!copy.quickAnswer || !copy.comparison) {
      throw new Error("wellness needs a quick answer and a comparison table");
    }
    const { columns, rows } = copy.comparison;
    if (columns.length !== 2 || columns.join("|") !== "Service|What the West Des Moines page says") {
      throw new Error("wellness comparison columns must be Service and What the West Des Moines page says");
    }
    const services = ["Hormone Therapy", "Medical Weight Loss"];
    if (rows.length !== services.length) throw new Error("wellness comparison must list the two planned services in order");
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) throw new Error(`wellness comparison row ${i} has the wrong number of cells`);
      if (row.cells[0] !== services[i]) throw new Error(`wellness comparison row ${i} must be ${services[i]}`);
    });
  } else if (id === "medical-weight-loss") {
    if (copy.quickAnswer || copy.comparison) {
      throw new Error("medical-weight-loss uses Quick Facts instead of a comparison table");
    }
  } else if (id === "injectables") {
    const { columns, rows } = copy.comparison!;
    if (columns.length !== 3 || columns.join("|") !== "Product|What the FDA label says|Duration on this page") {
      throw new Error("injectables comparison columns must be Product, What the FDA label says, and Duration on this page");
    }
    const products = ["Botox", "Xeomin", "Daxxify", "Jeuveau"];
    if (rows.length !== products.length) throw new Error("injectables comparison must have one row per planned option");
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) throw new Error(`injectables comparison row ${i} has the wrong number of cells`);
      if (row.cells[0] !== products[i]) throw new Error(`injectables comparison row ${i} must be ${products[i]}`);
    });
  } else if (id === "medical-microneedling") {
    if (copy.quickAnswer) throw new Error("medical-microneedling uses Quick Facts instead of a quick answer");
    const { columns, rows } = copy.comparison!;
    if (columns.length !== 2 || columns.join("|") !== "Treatment|What the West Des Moines page says") {
      throw new Error("medical-microneedling comparison columns must be Treatment and What the West Des Moines page says");
    }
    const treatments = ["Traditional microneedling", "Medical Microneedling"];
    if (rows.length !== treatments.length) {
      throw new Error("medical-microneedling comparison must list traditional microneedling and Medical Microneedling");
    }
    rows.forEach((row, i) => {
      if (row.cells.length !== columns.length) {
        throw new Error(`medical-microneedling comparison row ${i} has the wrong number of cells`);
      }
      if (row.cells[0] !== treatments[i]) throw new Error(`medical-microneedling comparison row ${i} must be ${treatments[i]}`);
    });
    if (!rows[1].cells[1].includes("VAMP") || !rows[1].cells[1].includes("PDRN")) {
      throw new Error("medical-microneedling comparison must keep VAMP and PDRN");
    }
  } else if (copy.quickAnswer || copy.comparison) {
    throw new Error(`${id} cannot set a quick answer or comparison`);
  }
  if (copy.about.length === 0) throw new Error(`${id} needs a description`);
  if (copy.title.length > 60) {
    throw new Error(`${id} title is ${copy.title.length} characters: ${copy.title}`);
  }

  const related = (copy.related ?? []).map((slug) => {
    if (slug === id) throw new Error(`${id} cannot relate to itself`);
    const targetName = knownServiceName(slug);
    if (!targetName) throw new Error(`${id} related slug "${slug}" is not a prelaunch page`);
    return { slug, name: targetName };
  });

  const wdmHref = WDM_SERVICE_HREF[id];
  if (!wdmHref) throw new Error(`${id} needs a West Des Moines service URL`);

  const page: PrelaunchPage = {
    slug: id,
    name,
    title: copy.title,
    metaDescription: copy.metaDescription,
    about: copy.about,
    who: copy.who,
    expect: copy.expect,
    options,
    faqs: copy.faqs,
    related,
    ...(copy.quickAnswer ? { quickAnswer: copy.quickAnswer } : {}),
    ...(copy.quickFacts ? { quickFacts: copy.quickFacts } : {}),
    ...(copy.walkthrough ? { walkthrough: copy.walkthrough } : {}),
    ...(copy.openingCta ? { openingCta: copy.openingCta } : {}),
    ...(copy.comparison ? { comparison: copy.comparison } : {}),
    wdmHref,
    ...(copy.indexDescription ? { indexDescription: copy.indexDescription } : {}),
    ...(copy.lead ? { lead: copy.lead } : {}),
    ...(copy.priceLine ? { priceLine: copy.priceLine } : {}),
  };

  const blob = [
    page.title,
    page.metaDescription,
    page.name,
    page.indexDescription ?? "",
    page.lead ?? "",
    page.priceLine ?? "",
    wdmServiceLinkText(page.name),
    ...page.about,
    ...page.who,
    ...page.expect,
    page.quickAnswer ?? "",
    page.quickFacts?.heading ?? "",
    ...(page.quickFacts?.items.flatMap((item) => [item.label, item.text]) ?? []),
    page.walkthrough?.heading ?? "",
    ...(page.walkthrough?.intro ?? []),
    ...(page.walkthrough?.steps.flatMap((step) => [step.name, step.text]) ?? []),
    page.openingCta?.heading ?? "",
    page.openingCta?.text ?? "",
    page.comparison?.heading ?? "",
    ...(page.comparison?.intro ?? []),
    ...(page.comparison?.columns ?? []),
    ...(page.comparison?.rows.flatMap((row) => row.cells) ?? []),
    ...page.options.flatMap((o) => [o.name, o.text, o.href ?? ""]),
    ...page.faqs.flatMap((f) => [f.q, f.a]),
    ...page.related.map((r) => r.name),
  ].join("\n");
  assertClean(id, blob);
  return page;
}

function buildPages(): PrelaunchPage[] {
  const standaloneIds = new Set(STANDALONE_PRELAUNCH_PAGES.map((page) => page.id));
  const previewIds = new Set(PRELAUNCH_SERVICES.map((service) => service.id));
  for (const id of standaloneIds) {
    if (previewIds.has(id)) {
      throw new Error(`${id} cannot be both a home preview service and a standalone page`);
    }
  }
  const known = new Set([...previewIds, ...standaloneIds]);
  for (const id of Object.keys(COPY)) {
    if (!known.has(id)) throw new Error(`Prelaunch page "${id}" is not a public coming-soon service`);
  }
  for (const id of known) {
    if (!COPY[id]) throw new Error(`No prelaunch page copy for ${id}`);
  }

  const titles = [PRELAUNCH_SERVICES_INDEX.title];
  assertClean("services index", `${PRELAUNCH_SERVICES_INDEX.title}\n${PRELAUNCH_SERVICES_INDEX.metaDescription}`);
  if (PRELAUNCH_SERVICES_INDEX.title.length > 60) {
    throw new Error(`Services index title is ${PRELAUNCH_SERVICES_INDEX.title.length} characters`);
  }

  const pages = [
    ...PRELAUNCH_SERVICES.map((service) => buildOne(service.id, service.name, service.products, true)),
    ...STANDALONE_PRELAUNCH_PAGES.map((page) => buildOne(page.id, page.name, [], false)),
  ];
  for (const page of pages) titles.push(page.title);

  if (new Set(titles).size !== titles.length) {
    throw new Error("Prelaunch page titles must be unique");
  }
  return pages;
}

const PAGES = buildPages();

function assertFaqPageMatches(slug: string) {
  const page = PAGES.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`${slug} page is missing`);
  const node = faqSchema([...page.faqs]);
  const entities = node.mainEntity ?? [];
  if (entities.length !== page.faqs.length) {
    throw new Error(`${slug} FAQPage question count does not match the visible FAQ`);
  }
  page.faqs.forEach((faq, i) => {
    if (entities[i]?.name !== faq.q || entities[i]?.acceptedAnswer.text !== faq.a) {
      throw new Error(`${slug} FAQPage item ${i} does not match the visible Q&A`);
    }
  });
}

function assertServicesIndexFaqs() {
  const faqs = prelaunchServicesIndexFaqs();
  if (faqs.length !== 5) throw new Error("Services index FAQ must have five questions");
  const questions = faqs.map((faq) => faq.q);
  if (new Set(questions).size !== questions.length) {
    throw new Error("Services index FAQ has a duplicate question");
  }

  const opening = faqs.find((faq) => faq.q === "When does Aesthetic Collective Ankeny open?");
  if (!opening?.a.includes(OPENING) || !opening.a.includes("No exact opening date has been announced")) {
    throw new Error("Services opening FAQ must say Spring 2027 and that no exact date has been announced");
  }

  const where = faqs.find((faq) => faq.q === "Where is Aesthetic Collective Ankeny?");
  if (where?.a !== `${ANKENY_ADDRESS}.`) {
    throw new Error("Services location FAQ must use the published address");
  }

  const services = faqs.find((faq) => faq.q === "Which services are planned for Ankeny?");
  for (const name of [
    ...PRELAUNCH_SERVICES.map((service) => service.name),
    ...STANDALONE_PRELAUNCH_PAGES.map((page) => page.name),
  ]) {
    if (!services?.a.includes(name)) throw new Error(`Services FAQ must name ${name}`);
  }

  const book = faqs.find((faq) => faq.q === "Can I book now?");
  if (!book?.a.startsWith("Not yet.") || !book.a.includes(PRELAUNCH_OPENING_LIST_URL)) {
    throw new Error("Services booking FAQ must say not yet and link the opening list");
  }

  const consult = faqs.find((faq) => faq.q === "What happens at a consultation?");
  if (consult?.a !== CONSULTATION_DESCRIPTION) {
    throw new Error("Services consultation FAQ must reuse the existing consultation description");
  }
  const siteCopy = readFileSync(join(process.cwd(), "src/lib/site.ts"), "utf8");
  if (!siteCopy.includes(CONSULTATION_DESCRIPTION)) {
    throw new Error("Consultation FAQ must reuse the existing site consultation description");
  }

  const blob = faqs.flatMap((faq) => [faq.q, faq.a]).join("\n");
  if (/\$/.test(blob) || /\bprices?\b/i.test(blob) || /\bpricing\b/i.test(blob) || /\bcosts?\b/i.test(blob)) {
    throw new Error("Services index FAQ must not include a price question");
  }
  if (/\(\d{3}\)/.test(blob) || /\b515\b/.test(blob)) {
    throw new Error("Services index FAQ must not add a phone number");
  }
  if (/\bhours\b/i.test(blob) || /plano/i.test(blob) || /diamond glow/i.test(blob) || /dysport/i.test(blob) || /\blaser\b/i.test(blob) || /icu-trained/i.test(blob)) {
    throw new Error("Services index FAQ matches a banned phrase");
  }
  assertClean("services index faq", blob);

  const node = faqSchema([...faqs]);
  const entities = node.mainEntity ?? [];
  if (entities.length !== faqs.length) {
    throw new Error("Services index FAQPage question count does not match the visible FAQ");
  }
  faqs.forEach((faq, i) => {
    if (entities[i]?.name !== faq.q || entities[i]?.acceptedAnswer.text !== faq.a) {
      throw new Error(`Services index FAQPage item ${i} does not match the visible Q&A`);
    }
  });
}

assertFaqPageMatches("medical-weight-loss");
assertFaqPageMatches("injectables");
assertFaqPageMatches("medical-microneedling");
assertServicesIndexFaqs();

export function prelaunchPages(): readonly PrelaunchPage[] {
  return PAGES;
}

export function prelaunchPageBySlug(slug: string): PrelaunchPage | undefined {
  return PAGES.find((p) => p.slug === slug);
}

export type StandaloneIndexCard = { id: string; name: string; description: string };

/** Cards for /services only. The home preview stays on PRELAUNCH_SERVICES. */
export function standaloneIndexCards(): readonly StandaloneIndexCard[] {
  return STANDALONE_PRELAUNCH_PAGES.map((item) => {
    const page = PAGES.find((entry) => entry.slug === item.id);
    if (!page?.indexDescription) throw new Error(`${item.id} is missing an index description`);
    return { id: page.slug, name: page.name, description: page.indexDescription };
  });
}
