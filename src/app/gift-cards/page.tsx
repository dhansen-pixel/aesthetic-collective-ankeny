import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { Btn, Eyebrow, Rule } from "@/components/ui";
import { PRODUCT } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Gift Cards",
  description: `Give the gift of confidence. ${NAP.name} gift cards are perfect for any occasion — redeemable toward any treatment in West Des Moines.`,
  alternates: { canonical: "/gift-cards" },
  openGraph: {
    title: `Gift Cards | ${NAP.name}`,
    description: "Give the gift of confidence — redeemable toward any treatment at our West Des Moines med spa.",
    url: "/gift-cards",
  },
};

export default function GiftCardsPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Gift Cards", href: "/gift-cards" },
          ])
        )}
      />
      <PageHero
        eyebrow="Gift Cards"
        title="Give the gift of confidence"
        sub="A gift card to Aesthetic Collective is perfect for birthdays, holidays, or just because — redeemable toward any treatment in West Des Moines."
        publicId={PRODUCT.bottles}
        trail={[{ label: "Home", href: "/" }, { label: "Gift Cards" }]}
      />

      <section
        style={{
          maxWidth: 880,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <Eyebrow>The Perfect Gift</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>For someone you love</h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Treat someone special to Botox, fillers, a custom facial, laser, or a wellness service — or let them
          choose. Aesthetic Collective gift cards can be applied toward any of our treatments and never expire,
          so they can plan the perfect visit on their own time.
        </p>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          To purchase a gift card, stop by our West Des Moines location or call or text us at {NAP.phone} and
          we&apos;ll take care of the rest.
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 8, flexWrap: "wrap" }}>
          <Btn variant="primary" href={`tel:${NAP.phoneRaw}`} external>Call to Purchase</Btn>
          <Btn variant="outline" href="/services">Browse Treatments</Btn>
        </div>
      </section>

      <BookCTA />
    </>
  );
}
