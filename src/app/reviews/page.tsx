import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { INTERIOR } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { getReviews } from "@/lib/featurable";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

const MAX_REVIEWS = 24;

export async function generateMetadata(): Promise<Metadata> {
  const { totalCount } = await getReviews();
  return {
    title: "Reviews — 5.0★ Med Spa in West Des Moines",
    description: `Read why ${totalCount}+ clients rate ${NAP.name} 5.0 stars. The metro's most-trusted med spa.`,
    alternates: { canonical: "/reviews" },
    openGraph: {
      title: `Reviews — 5.0★ Med Spa in West Des Moines | ${NAP.name}`,
      description: `${totalCount}+ five-star Google reviews. See why the Des Moines metro trusts Aesthetic Collective.`,
      url: "/reviews",
    },
  };
}

export default async function ReviewsPage() {
  const { reviews, totalCount } = await getReviews();

  // Newest first, then cap at 24 so new reviews populate the front of the carousel.
  const sorted = [...reviews].sort((a, b) => {
    const ad = a.date ? Date.parse(a.date) : 0;
    const bd = b.date ? Date.parse(b.date) : 0;
    return bd - ad;
  });
  const carouselReviews = sorted.slice(0, MAX_REVIEWS);

  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Reviews", href: "/reviews" },
          ])
        )}
      />
      <PageHero
        eyebrow="Reviews"
        title="What Des Moines says about us"
        sub={`5.0 stars from ${totalCount}+ Google reviews. Here's why clients across the metro trust Aesthetic Collective.`}
        publicId={INTERIOR.room1}
        trail={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
      />

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <ReviewsCarousel reviews={carouselReviews} />
      </section>

      <BookCTA />
    </>
  );
}
