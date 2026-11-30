import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { FAQAccordion } from "@/components/FAQAccordion";
import { INTERIOR } from "@/lib/cloudinary";
import { FAQS, NAP } from "@/lib/site";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Med Spa FAQ",
  description: `Answers about treatments, pricing, providers and visiting ${NAP.name} in West Des Moines.`,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `Med Spa FAQ | ${NAP.name}, West Des Moines`,
    description: "Everything you need to know about treatments, pricing and visiting our West Des Moines med spa.",
    url: "/faq",
  },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          faqSchema(FAQS),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "FAQ", href: "/faq" },
          ])
        )}
      />
      <PageHero
        eyebrow="Help & Info"
        title="Frequently asked questions"
        sub="Everything you need to know about treatments, pricing and visiting our West Des Moines med spa."
        publicId={INTERIOR.detail}
        trail={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section style={{ maxWidth: 980, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <FAQAccordion faqs={FAQS} />
      </section>

      <BookCTA />
    </>
  );
}
