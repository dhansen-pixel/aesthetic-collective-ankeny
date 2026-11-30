import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { Btn, Eyebrow, Rule } from "@/components/ui";
import { BookButton } from "@/components/BookButton";
import { PayBadges } from "@/components/PayBadges";
import { CherryWidget } from "@/components/CherryWidget";
import { CldImage } from "@/components/CldImage";
import { INTERIOR, PAYMENT } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Financing & Payment Plans",
  description: `Flexible financing for treatments at ${NAP.name} in West Des Moines — pay over time with Cherry, Affirm, or Klarna, plus gift cards and a referral program.`,
  alternates: { canonical: "/financing" },
  openGraph: {
    title: `Financing & Payment Plans | ${NAP.name}`,
    description: "Pay over time with Cherry, Affirm, or Klarna. Flexible financing for Botox, fillers, laser and wellness in West Des Moines.",
    url: "/financing",
  },
};

export default function FinancingPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Financing", href: "/financing" },
          ])
        )}
      />
      <PageHero
        eyebrow="Financing"
        title="Flexible financing & payment plans"
        sub="Natural-looking results, on your timeline. Split your treatment into easy payments with Cherry — applying takes minutes and doesn't require a hard credit check."
        publicId={INTERIOR.lounge}
        trail={[{ label: "Home", href: "/" }, { label: "Financing" }]}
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
        <Eyebrow>Pay Over Time</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>Financing through Cherry</h2>
        <CldImage
          publicId={PAYMENT.cherry.id}
          alt="Cherry payment plans"
          width={Math.round((PAYMENT.cherry.w / PAYMENT.cherry.h) * 36)}
          height={36}
          style={{ height: 36, width: "auto", display: "block" }}
        />
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          We&apos;ve partnered with Cherry to offer simple, flexible monthly payment plans on your treatments.
          Apply in seconds with no impact to your credit score, then choose the plan that works for you — so you
          can start your treatment plan now and pay over time.
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            "Quick application — no hard credit check to see your options",
            "Flexible monthly payment plans to fit your budget",
            "Use toward injectables, laser, skincare and wellness",
            "Plus gift cards and a referral program for extra savings",
          ].map((f) => (
            <li key={f} style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", display: "flex", gap: 12 }}>
              <span style={{ color: "var(--ac-gold)" }}>—</span>
              {f}
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 14, marginTop: 8, flexWrap: "wrap" }}>
          <BookButton variant="primary">Book a Consultation</BookButton>
          <Btn variant="outline" href="/services">Browse Treatments</Btn>
        </div>
        {/* Cherry's embedded widget: payment calculator, how-it-works, and FAQ. */}
        <CherryWidget />
      </section>

      <section style={{ background: "var(--ac-cream)" }}>
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto",
            padding: "var(--ac-space-6) var(--ac-gutter)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <Eyebrow>Buy Now, Pay Later</Eyebrow>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            Also pay over time with Affirm &amp; Klarna
          </h2>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 620 }}>
            Prefer a familiar checkout? We also accept Affirm and Klarna, so you can split your treatment into
            simple, budget-friendly installments.
          </p>
          <PayBadges size="md" label="" align="flex-start" cherry={false} />
        </div>
      </section>

      <BookCTA />
    </>
  );
}
