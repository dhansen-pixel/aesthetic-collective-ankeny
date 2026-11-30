// schema.ts — JSON-LD structured data generators (typed, reusable).
//
// Architecture (per the SEO brief's Schema Guide):
//   • The business is defined ONCE, on the homepage, as a MedicalBusiness with
//     a canonical @id (MEDBIZ_ID). Every other page references it by @id via
//     `bizRef()` (in provider / worksFor / about) instead of re-declaring it.
//   • Dr. Darya Hansen has a single stable @id (DR_HANSEN_ID) reused on the
//     homepage (Physician) and the About page (Person), never duplicated.
//   • All schema text is sourced from the same data the page renders, so JSON-LD
//     can't drift from visible copy.
//   • AggregateRating + nested review[] use the LIVE Featurable values passed in
//     from the server component — never a hardcoded count.
//
// Sitewide Organization + WebSite live in the root layout; everything else is
// composed per page into one combined JSON-LD block via `jsonLd(...)`.

import { FAQ, NAP, Service, SITE_URL, TeamMember } from "./site";

/** Canonical @id of the single MedicalBusiness entity (defined on the homepage). */
export const MEDBIZ_ID = `${SITE_URL}/#medspa`;
/** Stable @id for Dr. Darya Hansen, reused on homepage (Physician) + About (Person). */
export const DR_HANSEN_ID = `${SITE_URL}/#dr-darya-hansen`;

/**
 * A reference to the canonical MedicalBusiness entity, used everywhere else
 * (provider / worksFor / parentOrganization / itemReviewed).
 *
 * Carries `@type` alongside `@id` so that on pages where the full business node
 * isn't in the same JSON-LD graph (category / service / about pages), validators
 * still recognize the reference as a MedicalBusiness target instead of an
 * unresolved id. Nodes sharing an `@id` merge, so this stays a single entity.
 */
export function bizRef() {
  return { "@type": "MedicalBusiness", "@id": MEDBIZ_ID };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: NAP.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-ac-mono.svg`,
    telephone: NAP.phone,
    email: NAP.email,
    sameAs: [NAP.instagram, NAP.facebook],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: NAP.name,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: NAP.street,
  addressLocality: NAP.city,
  addressRegion: NAP.state,
  postalCode: NAP.zip,
  addressCountry: "US",
} as const;

const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "09:00",
    closes: "14:00",
  },
] as const;

const AREA_SERVED = [
  "West Des Moines",
  "Clive",
  "Waukee",
  "Urbandale",
  "Johnston",
  "Ankeny",
  "Des Moines",
].map((n) => ({ "@type": "City", name: `${n}, IA` }));

export type ReviewStats = { reviewCount?: number; rating?: number };

/**
 * The single, canonical MedicalBusiness entity. Emit this ONCE, on the homepage,
 * with full NAP/geo/hours/rating and (optionally) the nested reviews shown on the
 * page. Everywhere else, reference it by @id via `bizRef()`.
 *
 * @param stats   live { reviewCount, rating } from Featurable (falls back to NAP).
 * @param reviews the reviews actually rendered on the homepage, nested as Review[].
 */
export function medicalBusinessEntity(
  stats: ReviewStats = {},
  reviews: { name: string; text: string; rating?: number }[] = []
) {
  const reviewCount = stats.reviewCount ?? NAP.reviewCount;
  const ratingValue = stats.rating ?? NAP.rating;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": MEDBIZ_ID,
    name: NAP.name,
    image: `${SITE_URL}/brand/logo-ac-mono.svg`,
    url: SITE_URL,
    telephone: NAP.phone,
    email: NAP.email,
    priceRange: "$$",
    address: ADDRESS,
    geo: {
      "@type": "GeoCoordinates",
      latitude: NAP.geo.lat,
      longitude: NAP.geo.lng,
    },
    openingHoursSpecification: OPENING_HOURS,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
    },
    ...(reviews.length
      ? {
          review: reviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating ?? 5,
              bestRating: 5,
            },
            reviewBody: r.text,
            itemReviewed: bizRef(),
          })),
        }
      : {}),
    areaServed: AREA_SERVED,
    hasMap: NAP.mapUrl,
    sameAs: [NAP.instagram, NAP.facebook],
  };
}

/**
 * A location-specific MedicalBusiness for the suburb landing pages. It carries
 * its own @id (one per suburb) but shares the same NAP/geo (single physical
 * location) and references the canonical business as its parent organization.
 */
export function locationBusiness(slug: string, areaName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/locations/${slug}#medspa`,
    name: `${NAP.name} — Serving ${areaName}, IA`,
    parentOrganization: bizRef(),
    image: `${SITE_URL}/brand/logo-ac-mono.svg`,
    url: `${SITE_URL}/locations/${slug}`,
    telephone: NAP.phone,
    email: NAP.email,
    priceRange: "$$",
    address: ADDRESS,
    geo: {
      "@type": "GeoCoordinates",
      latitude: NAP.geo.lat,
      longitude: NAP.geo.lng,
    },
    openingHoursSpecification: OPENING_HOURS,
    areaServed: { "@type": "City", name: `${areaName}, IA` },
    hasMap: NAP.mapUrl,
    sameAs: [NAP.instagram, NAP.facebook],
  };
}

// Clinical treatments → MedicalProcedure (more E-E-A-T weight for YMYL/medical).
// Non-clinical (facials, dermaplaning, diamond glow) → Service. Everything that
// isn't in this set is treated as clinical (MedicalProcedure).
const NON_CLINICAL_SLUGS = new Set([
  "custom-facials",
  "diamond-glow-facial",
  "dermaplaning",
]);

export function isClinical(s: Service): boolean {
  return !NON_CLINICAL_SLUGS.has(s.slug);
}

/** Schema for a single treatment — MedicalProcedure (clinical) or Service. */
export function serviceSchema(s: Service) {
  const url = `${SITE_URL}/services/${s.cat}/${s.slug}`;
  // Prefer the visible "What Is" lead paragraph so schema matches page copy;
  // fall back to the short overview for treatments without deep brief content.
  const description = s.whatIs?.[0] ?? s.overview;
  if (isClinical(s)) {
    // MedicalProcedure does NOT define `provider` or `areaServed` (schema.org),
    // so those are omitted here to validate cleanly. The business link is
    // carried by the page's other nodes (MedicalBusiness @id sitewide).
    return {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: s.name,
      description,
      url,
      procedureType: "https://schema.org/NoninvasiveProcedure",
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description,
    url,
    provider: bizRef(),
    areaServed: { "@type": "City", name: `${NAP.city}, IA` },
  };
}

/** A category-level Service (one per category on the /services hub + category pages). */
export function categoryService(name: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}/services/${slug}`,
    provider: bizRef(),
    areaServed: { "@type": "City", name: `${NAP.city}, IA` },
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Person schema for a team member; Dr. Hansen reuses the stable DR_HANSEN_ID. */
export function personSchema(m: TeamMember) {
  const isDarya = m.slug === "darya-hansen";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    ...(isDarya ? { "@id": DR_HANSEN_ID } : {}),
    name: m.name,
    ...(m.credentials ? { honorificSuffix: m.credentials } : {}),
    jobTitle: m.role,
    worksFor: bizRef(),
    description: m.bio,
    ...(m.instagram ? { sameAs: [m.instagram] } : {}),
  };
}

/**
 * Dr. Darya Hansen, sharing the stable DR_HANSEN_ID (reused on the homepage +
 * About). Modeled as Person (not Physician): honorificSuffix / jobTitle /
 * worksFor are valid Person properties. Her medical background is expressed via
 * `knowsAbout` — `medicalSpecialty` is not valid on Person (it's reserved for
 * Physician/MedicalClinic/etc., per validator.schema.org) — while still carrying
 * the E-E-A-T signal.
 */
export function physicianSchema(m: TeamMember) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": DR_HANSEN_ID,
    name: m.name,
    ...(m.credentials ? { honorificSuffix: m.credentials } : {}),
    jobTitle: m.role,
    knowsAbout: [
      "Dermatology",
      "Medical Aesthetics",
      "Plastic Surgery",
      "Botox",
      "Dermal Fillers",
    ],
    worksFor: bizRef(),
    description: m.bio,
    ...(m.instagram ? { sameAs: [m.instagram] } : {}),
  };
}

export type Crumb = { label: string; href?: string };

export function breadcrumbSchema(trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.label,
      ...(t.href ? { item: `${SITE_URL}${t.href}` } : {}),
    })),
  };
}

/** Render a list of schema objects as a single JSON-LD script tag payload. */
export function jsonLd(...objects: object[]): string {
  return JSON.stringify(objects.length === 1 ? objects[0] : objects);
}
