// schema.ts — JSON-LD for the Ankeny site.
//
// Rules (Ankeny, pre-opening):
//   • ONE JSON-LD script per page. `jsonLd(...)` always prepends the business
//     identity (MedicalBusiness + WebSite), so every bare `{"@id"}` reference
//     resolves inside the same script.
//   • The MedicalBusiness carries ONLY confirmed facts: name, URL, address,
//     logo/image, map link. NO telephone, hours, geo, rating or reviews — add
//     telephone/openingHoursSpecification here once LAUNCH values exist (they
//     are picked up automatically when set in site-config.ts).
//   • Schema text comes from the same strings the page renders.

import { cld } from "./cloudinary";
import { PRELAUNCH_SERVICES, PRELAUNCH_TEAM, prelaunchDisplayName, prelaunchFaqs } from "./prelaunch";
import { FAQ, NAP, Service, SITE_URL, TEAM, TeamMember } from "./site";
import { LAUNCH } from "./site-config";

export const MEDBIZ_ID = `${SITE_URL}/#medspa`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_URL = `${SITE_URL}/brand/logo-ac-mono.svg`;

/** Reference to the single MedicalBusiness node (resolves within the page graph). */
export function bizRef() {
  return { "@id": MEDBIZ_ID };
}

export function medicalBusinessEntity() {
  return {
    "@type": "MedicalBusiness",
    "@id": MEDBIZ_ID,
    name: NAP.locationName,
    url: `${SITE_URL}/`,
    image: LOGO_URL,
    logo: LOGO_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.street,
      addressLocality: NAP.city,
      addressRegion: NAP.state,
      postalCode: NAP.zip,
      addressCountry: "US",
    },
    hasMap: NAP.mapUrl,
    // Only real values: these appear automatically once set in site-config.ts.
    ...(LAUNCH.phone ? { telephone: LAUNCH.phone } : {}),
    ...(LAUNCH.email ? { email: LAUNCH.email } : {}),
    sameAs: [NAP.facebook, ...(LAUNCH.instagram ? [LAUNCH.instagram] : [])],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: NAP.locationName,
    publisher: bizRef(),
  };
}

// Clinical treatments → MedicalProcedure; non-clinical (facials etc.) → Service.
const NON_CLINICAL_SLUGS = new Set(["custom-facials", "dermaplaning"]);

export function isClinical(s: Service): boolean {
  return !NON_CLINICAL_SLUGS.has(s.slug);
}

/** A single treatment — MedicalProcedure (clinical) or Service. */
export function serviceSchema(s: Service) {
  const url = `${SITE_URL}/services/${s.cat}/${s.slug}`;
  const description = s.whatIs?.[0] ?? s.overview;
  if (isClinical(s)) {
    // MedicalProcedure has no `provider`/`areaServed`; the business link is the
    // MedicalBusiness node in the same graph.
    return {
      "@type": "MedicalProcedure",
      name: s.name,
      description,
      url,
      procedureType: "https://schema.org/NoninvasiveProcedure",
    };
  }
  return {
    "@type": "Service",
    name: s.name,
    description,
    url,
    provider: bizRef(),
    areaServed: { "@type": "City", name: `${NAP.city}, ${NAP.state}` },
  };
}

/** A category-level Service (services hub + category pages). */
export function categoryService(name: string, description: string, slug: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}/services/${slug}`,
    provider: bizRef(),
    areaServed: { "@type": "City", name: `${NAP.city}, ${NAP.state}` },
  };
}

const APPROVED_STARTING_PRICE = "Starts at $399 every 4–6 weeks";

/**
 * Starting price for the approved string only. The 4–6 week interval stays in
 * the description. Schema.org has no billing duration for a 4–6 week range,
 * so this offer sets no unitCode and no billingDuration.
 */
function startingPriceOffer(priceText: string | undefined) {
  if (priceText !== APPROVED_STARTING_PRICE) return undefined;
  const amount = priceText.match(/^Starts at \$(\d+) every 4–6 weeks$/)?.[1];
  if (amount !== "399") return undefined;
  return {
    "@type": "Offer",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "USD",
      minPrice: Number(amount),
      description: priceText,
    },
  };
}

/** Pre-opening service page. Description must be text the page renders. */
export function prelaunchServiceNode(name: string, description: string, slug: string, priceText?: string) {
  const offers = startingPriceOffer(priceText);
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}/services/${slug}`,
    provider: bizRef(),
    areaServed: { "@type": "City", name: `${NAP.city}, ${NAP.state}` },
    ...(offers ? { offers } : {}),
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const PORTRAIT = { w: 800, h: 1000, crop: "fill", gravity: "face" } as const;

/** Absolute image URL. Files in /public are not Cloudinary public ids. */
function schemaImage(publicId: string): string {
  if (publicId.startsWith("/")) return `${SITE_URL}${publicId}`;
  return cld(publicId, PORTRAIT);
}

/** Person node for a provider — only fields that are filled in (no TODO text). */
export function personSchema(m: TeamMember) {
  const isTodo = (v: string) => v.startsWith("TODO");
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/team/${m.slug}#person`,
    name: m.name,
    url: `${SITE_URL}/team/${m.slug}`,
    ...(m.credentials ? { honorificSuffix: m.credentials } : {}),
    ...(!isTodo(m.role) ? { jobTitle: m.role } : {}),
    ...(!isTodo(m.bio) ? { description: m.bio } : {}),
    ...(m.photo ? { image: schemaImage(m.photo) } : {}),
    worksFor: bizRef(),
    ...(m.instagram ? { sameAs: [m.instagram] } : {}),
  };
}

export type Crumb = { label: string; href?: string };

export function breadcrumbSchema(trail: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.label,
      ...(t.href ? { item: `${SITE_URL}${t.href}` } : {}),
    })),
  };
}

/**
 * Article node for an educational guide. Headline and description must be
 * strings the page renders. No reviewer, no patient image.
 */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    author: {
      "@type": "Organization",
      name: NAP.name,
      url: `${SITE_URL}/`,
    },
    publisher: bizRef(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${opts.path}`,
    },
  };
}

/**
 * The page's single JSON-LD payload: business identity + the page's nodes in
 * one `@graph`. Escapes `<` so data strings can't close the <script>.
 */
export function jsonLd(...nodes: object[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [medicalBusinessEntity(), websiteSchema(), ...nodes],
  }).replace(/</g, "\\u003c");
}

/**
 * Coming-soon home graph: the existing MedicalBusiness, plus employees and
 * makesOffer drawn only from the pre-launch page. Offers carry no price.
 * Person fields are omitted when the published profile doesn't have them.
 */
export function prelaunchJsonLd(): string {
  const people = PRELAUNCH_TEAM.map((m) => ({
    "@type": "Person",
    "@id": `${SITE_URL}/#${m.id}`,
    name: prelaunchDisplayName(m),
    ...(m.credentials ? { honorificSuffix: m.credentials } : {}),
    ...(m.role ? { jobTitle: m.role } : {}),
    ...(m.bio ? { description: m.bio } : {}),
    ...(m.photoId ? { image: schemaImage(m.photoId) } : {}),
    ...(m.instagram ? { sameAs: [m.instagram] } : {}),
    worksFor: bizRef(),
  }));

  const makesOffer = PRELAUNCH_SERVICES.map((s) => ({
    "@type": "Offer",
    url: `${SITE_URL}/services/${s.id}`,
    itemOffered: prelaunchServiceNode(s.name, s.description, s.id),
  }));

  const business = {
    ...medicalBusinessEntity(),
    employee: people.map((p) => ({ "@id": p["@id"] })),
    makesOffer,
  };

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [business, websiteSchema(), ...people, faqSchema(prelaunchFaqs())],
  }).replace(/</g, "\\u003c");
}

type FaqPageNode = {
  "@type"?: string;
  mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
};

/** The home graph carries one FAQPage, and its text is the visible Q&A. */
function assertPrelaunchFaqPage() {
  const faqs = prelaunchFaqs();
  const graph = JSON.parse(prelaunchJsonLd())["@graph"] as FaqPageNode[];
  const faqNodes = graph.filter((node) => node["@type"] === "FAQPage");
  if (faqNodes.length !== 1) {
    throw new Error(`Coming-soon home JSON-LD has ${faqNodes.length} FAQPage nodes`);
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
}

assertPrelaunchFaqPage();

/** Cassidy, Allie, and Jaclyn use local studio files. Other portraits stay on Cloudinary. */
function assertLocalHeadshots() {
  const graph = JSON.parse(prelaunchJsonLd())["@graph"] as { image?: string }[];
  const images = graph.flatMap((node) => (node.image ? [node.image] : []));
  for (const file of ["/team/cassidy-cox.jpg", "/team/allie-arthur.jpg", "/team/jaclyn-campioni.jpg"]) {
    if (!images.includes(`${SITE_URL}${file}`)) {
      throw new Error(`Coming-soon JSON-LD image must be ${SITE_URL}${file}`);
    }
  }
  if (images.some((image) => image.startsWith("/"))) {
    throw new Error("JSON-LD images must be absolute URLs");
  }
  for (const slug of ["cassidy-cox", "allie-arthur", "jaclyn-campioni"]) {
    const member = TEAM.find((person) => person.slug === slug);
    if (!member?.photo.startsWith("/team/")) throw new Error(`${slug} photo must live in /team`);
    const image = (personSchema(member) as { image?: string }).image;
    if (image !== `${SITE_URL}${member.photo}`) {
      throw new Error(`${slug} Person image must be ${SITE_URL}${member.photo}`);
    }
  }
  const diana = images.find((image) => image.endsWith("/young-woman-smiling-med-spa-team"));
  if (!diana?.startsWith("https://res.cloudinary.com/")) {
    throw new Error("Diana's portrait must stay on Cloudinary");
  }
}

assertLocalHeadshots();
