import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { Btn, Eyebrow, Rule } from "@/components/ui";
import { BookButton } from "@/components/BookButton";
import { INTERIOR } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Referral Program",
  description: `Refer a friend to ${NAP.name} in West Des Moines and you both earn rewards toward your next treatment.`,
  alternates: { canonical: "/referral-program" },
  openGraph: {
    title: `Referral Program | ${NAP.name}`,
    description: "Bring a friend into the Collective — you'll both earn rewards toward your next treatment.",
    url: "/referral-program",
  },
};

export default function ReferralProgramPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Referral Program", href: "/referral-program" },
          ])
        )}
      />
      <PageHero
        eyebrow="Refer a Friend"
        title="Share the love, earn rewards"
        sub="Nothing beats word of mouth. Introduce a friend to Aesthetic Collective and you'll each earn rewards to use on a future visit."
        publicId={INTERIOR.detail}
        trail={[{ label: "Home", href: "/" }, { label: "Referral Program" }]}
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
        <Eyebrow>How It Works</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>A reward for you and your friend</h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Tell your friends about your experience at Aesthetic Collective. When they book and complete their
          first treatment, you&apos;ll both receive a credit toward future services. It&apos;s our way of saying
          thank you for trusting us — and for helping the metro discover safer, nurse-led aesthetics.
        </p>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Ask our front desk or your provider for details on current referral rewards at your next visit, or
          call or text us at {NAP.phone}.
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 8, flexWrap: "wrap" }}>
          <BookButton variant="primary">Book a Visit</BookButton>
          <Btn variant="outline" href="/contact">Ask Us</Btn>
        </div>
      </section>

      <BookCTA />
    </>
  );
}
