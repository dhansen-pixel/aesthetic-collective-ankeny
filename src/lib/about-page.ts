// About page copy and JSON-LD.
//
// Facts are limited to what the three live sites already publish:
//   - https://www.ac-ankeny.com/ (third location, Spring 2027, Ankeny address,
//     planned services, first names joining from West Des Moines)
//   - https://aestheticcollectives.com/about (founder, West Des Moines address
//     and phone, Facebook)
//   - https://ac-plano.com/about (founder, Plano address and phone, Facebook)
// No Ankeny phone, hours, prices, laser services, reviews, results, or a
// "Medically reviewed by" line. Founder credentials are the sister sites'
// published name line, not an Ankeny provider listing.

import "server-only";
import { PRELAUNCH_SERVICES } from "./prelaunch";
import { breadcrumbSchema, medicalBusinessEntity, websiteSchema, MEDBIZ_ID } from "./schema";
import { NAP, SITE_URL } from "./site";
import { LAUNCH, OPENING, WDM } from "./site-config";

export const ABOUT_PATH = "/about";

/** <title>. Absolute so the layout template does not append the brand again. */
export const ABOUT_TITLE = "About Aesthetic Collective Ankeny";

export const ABOUT_H1 = ABOUT_TITLE;

export const ABOUT_CRUMB = "About";

export const ABOUT_META_DESCRIPTION =
  "Aesthetic Collective operates in West Des Moines, Iowa and Plano, Texas. The Ankeny location opens Spring 2027. See the services planned here.";

export const ABOUT_EYEBROW = `Opening ${OPENING}`;

/** Published on both sister about pages as the person who founded the practice. */
export const FOUNDER_SENTENCE = "Dr. Darya Hansen, DNP, ARNP, founded Aesthetic Collective.";

export const WHERE_HEADING = "Where Aesthetic Collective operates";

export const ANKENY_HEADING = "Planned for Ankeny";

/** Same sentence the Ankeny homepage already shows. */
export const ANKENY_INTRO = `Aesthetic Collective is opening its third location in Ankeny, Iowa — ${OPENING}. There is no exact opening date.`;

/** First names only, matching the Ankeny homepage. No credentials or bios. */
export const TEAM_SENTENCE =
  "Allie, Diana, Jaclyn, and Mia are joining from Aesthetic Collective West Des Moines.";

export const SERVICES_LINK_LABEL = "Services planned for Ankeny";

export const OPENING_LIST_TEXT = "Join the opening list to hear about the Ankeny opening.";

export const BOOK_LABEL = "Book in West Des Moines";

export const BOOK_TEXT = `Until Ankeny opens, book at West Des Moines: ${WDM.bookUrl}`;

/**
 * West Des Moines street address from that location's live about page.
 * Phone and website come from the existing WDM constant.
 */
export const WDM_LOCATION = {
  heading: "West Des Moines, Iowa",
  linkLabel: "Aesthetic Collective in West Des Moines",
  href: WDM.url,
  address: "6750 Westown Parkway, Suite 110, West Des Moines, IA 50266",
  phone: WDM.phone,
  phoneRaw: WDM.phoneRaw,
  phoneNote: "That phone number is West Des Moines, not Ankeny.",
} as const;

/** Plano address and phone from that location's live about page. */
export const PLANO_LOCATION = {
  heading: "Plano, Texas",
  linkLabel: "Aesthetic Collective in Plano",
  href: "https://ac-plano.com",
  address: "7800 Dallas Parkway, Suite 100, Plano, TX 75024",
  phone: "(469) 829-2975",
  phoneRaw: "4698292975",
  phoneNote: "That phone number is Plano, not Ankeny.",
} as const;

export const BRAND_ID = `${SITE_URL}/#organization`;

export type IdentityLink = { href: string; label: string };

/** URLs the page renders and that JSON-LD lists in sameAs. */
export function identityLinks(): IdentityLink[] {
  const links: IdentityLink[] = [
    { href: WDM_LOCATION.href, label: WDM_LOCATION.linkLabel },
    { href: PLANO_LOCATION.href, label: PLANO_LOCATION.linkLabel },
    { href: NAP.facebook, label: "Aesthetic Collective on Facebook" },
  ];
  if (LAUNCH.instagram) links.push({ href: LAUNCH.instagram, label: "Instagram" });
  return links;
}

/** Facebook (and Instagram, once Ankeny has one). The two studios are linked as locations. */
export function profileLinks(): IdentityLink[] {
  return identityLinks().filter(
    (link) => link.href !== WDM_LOCATION.href && link.href !== PLANO_LOCATION.href
  );
}

export function plannedServiceLines(): { href: string; text: string }[] {
  return PRELAUNCH_SERVICES.map((service) => ({
    href: `/services/${service.id}`,
    text:
      service.products.length > 0 ? `${service.name}: ${service.products.join(", ")}` : service.name,
  }));
}

export function ankenyAddressLine(): string {
  return `${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`;
}

/**
 * One JSON-LD graph: the existing MedicalBusiness (with parentOrganization),
 * WebSite, an Organization for the practice, AboutPage, and the breadcrumb.
 */
export function aboutJsonLd(): string {
  const website = websiteSchema();
  const sameAs = identityLinks().map((link) => link.href);
  const organization = {
    "@type": "Organization",
    "@id": BRAND_ID,
    name: NAP.name,
    url: WDM.url,
    description: FOUNDER_SENTENCE,
    sameAs,
    subOrganization: { "@id": MEDBIZ_ID },
  };
  const business = {
    ...medicalBusinessEntity(),
    description: ANKENY_INTRO,
    parentOrganization: { "@id": BRAND_ID },
    sameAs,
  };
  const aboutPage = {
    "@type": "AboutPage",
    "@id": `${SITE_URL}${ABOUT_PATH}#webpage`,
    url: `${SITE_URL}${ABOUT_PATH}`,
    name: ABOUT_H1,
    description: ABOUT_META_DESCRIPTION,
    isPartOf: { "@id": website["@id"] },
    mainEntity: { "@id": MEDBIZ_ID },
    about: { "@id": BRAND_ID },
    publisher: { "@id": MEDBIZ_ID },
  };

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      business,
      website,
      organization,
      aboutPage,
      breadcrumbSchema([
        { label: "Home", href: "/" },
        { label: ABOUT_CRUMB, href: ABOUT_PATH },
      ]),
    ],
  }).replace(/</g, "\\u003c");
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
  /\breviews?\b/i,
  /\bstars?\b/i,
  /\bhours\b/i,
  /medically reviewed/i,
  /\bresults?\b/i,
  /before and after/i,
  /\bTODO\b/,
];

function assertAboutCopy() {
  if (ABOUT_PATH !== "/about") throw new Error("About path must be /about");
  if (ABOUT_TITLE.length > 60) throw new Error(`About title is ${ABOUT_TITLE.length} characters`);
  if (ABOUT_H1 !== ABOUT_TITLE) throw new Error("About H1 must match the title");
  if (ABOUT_META_DESCRIPTION.length < 50 || ABOUT_META_DESCRIPTION.length > 160) {
    throw new Error(`About meta description is ${ABOUT_META_DESCRIPTION.length} characters`);
  }
  if (!ABOUT_META_DESCRIPTION.includes("Spring 2027") || !ANKENY_INTRO.includes(OPENING)) {
    throw new Error("About copy must say Spring 2027");
  }
  if (!FOUNDER_SENTENCE.includes("founded")) throw new Error("About copy must say who founded the practice");

  const links = identityLinks();
  if (!links.some((link) => link.href === "https://aestheticcollectives.com")) {
    throw new Error("About page must link the West Des Moines site");
  }
  if (!links.some((link) => link.href === "https://ac-plano.com")) {
    throw new Error("About page must link the Plano site");
  }

  const blob = [
    ABOUT_TITLE,
    ABOUT_META_DESCRIPTION,
    ABOUT_EYEBROW,
    FOUNDER_SENTENCE,
    WHERE_HEADING,
    ANKENY_HEADING,
    ANKENY_INTRO,
    TEAM_SENTENCE,
    SERVICES_LINK_LABEL,
    OPENING_LIST_TEXT,
    BOOK_LABEL,
    BOOK_TEXT,
    WDM_LOCATION.heading,
    WDM_LOCATION.linkLabel,
    WDM_LOCATION.address,
    WDM_LOCATION.phone,
    WDM_LOCATION.phoneNote,
    PLANO_LOCATION.heading,
    PLANO_LOCATION.linkLabel,
    PLANO_LOCATION.address,
    PLANO_LOCATION.phone,
    PLANO_LOCATION.phoneNote,
    ankenyAddressLine(),
    ...plannedServiceLines().map((line) => line.text),
    ...links.map((link) => link.label),
  ].join("\n");

  if (!blob.includes(WDM.phone)) throw new Error("West Des Moines phone must stay labeled on the page");
  const withoutKnownPhones = blob.replaceAll(WDM.phone, "").replaceAll(PLANO_LOCATION.phone, "");
  if (/\(\d{3}\)/.test(withoutKnownPhones)) {
    throw new Error("About copy has a phone number that is not West Des Moines or Plano");
  }

  for (const pattern of BANNED) {
    if (pattern.test(blob)) throw new Error(`About copy matches ${pattern}`);
  }
}

assertAboutCopy();
