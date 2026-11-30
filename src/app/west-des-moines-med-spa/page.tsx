import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageHero, ReviewsStrip, BookCTA, HomeFAQ } from "@/components/sections";
import { JsonLd, ServiceChips } from "@/components/snippets";
import { MapEmbed } from "@/components/MapEmbed";
import { Btn, Eyebrow, Rule } from "@/components/ui";
import { BookButton } from "@/components/BookButton";
import { INTERIOR } from "@/lib/cloudinary";
import { NAP, type FAQ } from "@/lib/site";
import { getReviewStats } from "@/lib/featurable";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Med Spa in West Des Moines, IA | Aesthetic Collective",
  titleAbsolute: true, // brief title already includes the brand
  description:
    "Visit Aesthetic Collective in West Des Moines for Botox, fillers, laser treatments, facials, wellness, and personalized aesthetic care.",
  canonical: "/west-des-moines-med-spa",
});

const WDM_FAQS: FAQ[] = [
  {
    q: "What services does your West Des Moines med spa offer?",
    a: "We offer Botox, Dysport, Xeomin, dermal fillers, lip fillers, laser treatments, facials, skin rejuvenation therapies, medical weight loss, hormone optimization, and other aesthetic services customized to your goals.",
  },
  {
    q: "Who performs treatments?",
    a: "Treatments are performed by experienced ICU-trained nurses and nurse practitioners with advanced training in medical aesthetics.",
  },
  {
    q: "Do I need a consultation before treatment?",
    a: "Yes. Every new patient begins with a consultation so we can understand your concerns, review your medical history, and recommend the treatments that best fit your goals.",
  },
  {
    q: "Where are you located?",
    a: "Our West Des Moines med spa is located at 6750 Westown Parkway, Suite 110, West Des Moines, IA 50266, serving clients throughout West Des Moines, Clive, Waukee, Urbandale, Johnston, Ankeny, and the surrounding communities.",
  },
];

export default async function WdmPage() {
  const { totalCount } = await getReviewStats();
  return (
    <>
      {/* This page IS the canonical West Des Moines location — reference the
          single MedicalBusiness entity by @id rather than re-declaring it. */}
      <JsonLd
        data={jsonLd(
          faqSchema(WDM_FAQS),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "West Des Moines", href: "/west-des-moines-med-spa" },
          ])
        )}
      />
      <PageHero
        eyebrow="Visit Us"
        title="Med spa in West Des Moines, IA"
        sub="On Westown Parkway, Aesthetic Collective is a 5.0-star Google-rated medical spa — Botox, fillers, laser, facials and wellness, led by ICU-trained nurses."
        publicId={INTERIOR.waitingMoxi}
        trail={[{ label: "Home", href: "/" }, { label: "West Des Moines" }]}
      />

      <section
        className="ac-split"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Eyebrow>Your West Des Moines Med Spa</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            Why Choose Aesthetic Collective
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            Choosing a med spa is about more than the treatments offered. It&apos;s about trusting the people
            performing them. At Aesthetic Collective, every injectable and aesthetic treatment is performed by
            experienced ICU-trained nurses and nurse practitioners who prioritize safety, precision, and
            natural-looking outcomes.
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            Rather than following trends or one-size-fits-all treatment plans, we focus on enhancing your
            natural features with customized recommendations tailored to your goals. With more than{" "}
            {totalCount} five-star reviews and a reputation for honest guidance, we&apos;ve become a trusted
            destination for aesthetic care throughout the Des Moines metro.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, font: "var(--ac-body-f)", color: "var(--ac-ink)" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <MapPin size={18} color="var(--ac-gold)" />
              <a
                href={NAP.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ac-ink)", textDecoration: "none" }}
              >
                {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
              </a>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Phone size={18} color="var(--ac-gold)" />
              <a href={`tel:${NAP.phoneRaw}`} style={{ color: "var(--ac-ink)", textDecoration: "none" }}>
                {NAP.phone}
              </a>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Clock size={18} color="var(--ac-gold)" style={{ marginTop: 3 }} />
              <span>{NAP.hours.join(" · ")}</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
            <BookButton variant="primary">Book a Visit</BookButton>
            <Btn variant="outline" href="/contact">Contact</Btn>
          </div>
        </div>
        <div className="ac-card" style={{ overflow: "hidden" }}>
          <MapEmbed height={420} />
        </div>
      </section>

      <section style={{ background: "var(--ac-surface-2)" }}>
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "var(--ac-space-6) var(--ac-gutter)",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            Popular treatments at our West Des Moines location
          </h2>
          <ServiceChips />
        </div>
      </section>

      <HomeFAQ faqs={WDM_FAQS} />

      <ReviewsStrip count={3} />
      <BookCTA />
    </>
  );
}
