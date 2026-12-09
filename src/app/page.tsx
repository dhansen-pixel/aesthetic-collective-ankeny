import type { Metadata } from "next";
import {
  Hero,
  CategoryGrid,
  FeaturedTreatments,
  LocationSection,
  BookCTA,
} from "@/components/sections";
import { ComingSoon } from "@/components/ComingSoon";
import { JsonLd } from "@/components/snippets";
import { pageMeta } from "@/lib/seo";
import { PRELAUNCH_META_DESCRIPTION } from "@/lib/prelaunch";
import { jsonLd, prelaunchJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { IS_OPEN } from "@/lib/site-config";

// Next strips the trailing slash from a root canonical, so the home page renders
// its own <link> to match the sitemap's <loc> (https://www.ac-ankeny.com/).
const withOwnCanonical = (m: Metadata): Metadata => ({ ...m, alternates: { canonical: null } });

// While SITE_STATUS = "coming-soon", this page is the coming-soon home.
// /services, the home-preview service pages, and /about stay public (src/proxy.ts).
// /contact, /faq, /team, and /opening-list permanently redirect here.
// Unknown URLs render not-found.tsx with a 404.
export const metadata: Metadata = withOwnCanonical(IS_OPEN
  ? pageMeta({
      title: "Med Spa in Ankeny, IA | Aesthetic Collective",
      titleAbsolute: true,
      description:
        "Aesthetic Collective Ankeny: Botox, dermal fillers, lip filler, facials & skin treatments, and functional medicine & wellness at 1345 SW Park Square Dr.",
      canonical: "/",
    })
  : pageMeta({
      title: "Coming Soon: Med Spa in Ankeny, IA | Aesthetic Collective",
      titleAbsolute: true,
      description: PRELAUNCH_META_DESCRIPTION,
      canonical: "/",
    }));

export default function HomePage() {
  // The business node (name, URL, address only) is prepended by jsonLd().
  if (!IS_OPEN) {
    return (
      <>
        <link rel="canonical" href={`${SITE_URL}/`} />
        <JsonLd data={prelaunchJsonLd()} />
        <ComingSoon />
      </>
    );
  }
  return (
    <>
      <link rel="canonical" href={`${SITE_URL}/`} />
      <JsonLd data={jsonLd()} />
      <Hero />
      <CategoryGrid />
      <FeaturedTreatments />
      <LocationSection />
      <BookCTA />
    </>
  );
}
