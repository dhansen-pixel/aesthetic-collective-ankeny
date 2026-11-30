import {
  Hero,
  TrustBar,
  CategoryGrid,
  SafetyStory,
  FeaturedTreatments,
  LocalArea,
  ReviewsStrip,
  HomeFAQ,
  BookCTA,
} from "@/components/sections";
import type { Metadata } from "next";
import { JsonLd } from "@/components/snippets";
import { HOME_FAQS, TEAM, teamBySlug } from "@/lib/site";
import { getReviews } from "@/lib/featurable";
import { pageMeta } from "@/lib/seo";
import {
  faqSchema,
  jsonLd,
  medicalBusinessEntity,
  physicianSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Botox & Med Spa in West Des Moines, IA | Aesthetic Collective",
  titleAbsolute: true, // brief's homepage title already includes the brand
  description:
    "ICU-trained professionals offering Botox, dermal fillers, laser treatments, and hormone therapy in West Des Moines, IA. Book your free consultation today.",
  canonical: "/",
});

// Reviews shown on the homepage (ReviewsStrip count) — nested into the
// MedicalBusiness entity's review[] so schema matches the visible cards.
const HOME_REVIEW_COUNT = 3;

export default async function HomePage() {
  const { reviews, totalCount, averageRating } = await getReviews();
  const shownReviews = reviews.slice(0, HOME_REVIEW_COUNT);
  const darya = teamBySlug("darya-hansen") ?? TEAM[0];
  return (
    <>
      {/* The single, canonical MedicalBusiness entity is defined here (homepage
          only), with live rating + nested reviews. Physician shares Dr. Hansen's
          stable @id. Home has no BreadcrumbList per the brief. */}
      <JsonLd
        data={jsonLd(
          medicalBusinessEntity(
            { reviewCount: totalCount, rating: averageRating },
            shownReviews.map((r) => ({ name: r.name, text: r.text, rating: r.rating }))
          ),
          physicianSchema(darya),
          faqSchema(HOME_FAQS)
        )}
      />
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <FeaturedTreatments />
      {/* Section order per the brief's MOVE notes: Why-Us → Reviews → Booking
          CTA → FAQ → location/metro. */}
      <SafetyStory />
      <ReviewsStrip count={3} />
      <BookCTA />
      <HomeFAQ faqs={HOME_FAQS} />
      <LocalArea />
    </>
  );
}
