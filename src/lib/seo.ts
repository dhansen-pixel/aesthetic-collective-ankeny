// seo.ts — typed Metadata helper for the App Router Metadata API.
//
// Phase 1 plumbing: a single place to build a page's `{ title, description,
// alternates.canonical, openGraph }` so Phase 2 can feed the brief's exact
// per-page title/description without each page re-deriving the OG/canonical
// boilerplate. Pure helper — importing it changes nothing until a page calls it.
//
// Canonical URLs are apex-relative ("/services/..."); Next resolves them
// against `metadataBase` (SITE_URL) set in the root layout.

import type { Metadata } from "next";
import { NAP, SITE_URL } from "./site";
import { OG_IMAGE_ALT, OG_IMAGE_URL } from "./cloudinary";

export type PageMetaInput = {
  /** Page <title>. The root layout's template appends " | Aesthetic Collective". */
  title: string;
  description: string;
  /** Apex-relative canonical path, e.g. "/services/injectables". */
  canonical: string;
  /**
   * Set true when `title` already includes the brand (e.g. a brief title that
   * literally ends "… | Aesthetic Collective"). Uses `title.absolute` so the
   * layout template doesn't append the brand a second time.
   */
  titleAbsolute?: boolean;
  /** Optional OG overrides; default to the title/description + site OG image. */
  ogTitle?: string;
  ogDescription?: string;
  /** Override the OG/Twitter image URL (defaults to the site OG image). */
  image?: string;
  /** Alt for that image. Defaults to the branded card (place line included). */
  imageAlt?: string;
  /** Set false for thin/utility pages that should not be indexed. */
  index?: boolean;
};

/** Build a typed Metadata object for a page from brief title/description copy. */
export function pageMeta({
  title,
  description,
  canonical,
  titleAbsolute = false,
  ogTitle,
  ogDescription,
  image = OG_IMAGE_URL,
  imageAlt = OG_IMAGE_ALT,
  index = true,
}: PageMetaInput): Metadata {
  const ogT = ogTitle ?? (titleAbsolute ? title : `${title} | ${NAP.name}`);
  const ogD = ogDescription ?? description;
  // Root-relative files (studio headshots in /public) are not Cloudinary cards.
  const imageUrl = image.startsWith("/") ? `${SITE_URL}${image}` : image;
  const card = image.startsWith("/")
    ? { url: imageUrl, alt: imageAlt }
    : { url: imageUrl, width: 1200, height: 630, alt: imageAlt };
  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: ogT,
      description: ogD,
      url: canonical,
      siteName: NAP.name,
      type: "website",
      locale: "en_US",
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title: ogT,
      description: ogD,
      images: [card],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
