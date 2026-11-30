import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { TallyContactForm } from "@/components/TallyContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { INTERIOR } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description: `Call ${NAP.phone} or visit ${NAP.name} at ${NAP.street}, West Des Moines, IA.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact & Visit | ${NAP.name}, West Des Moines`,
    description: "Questions, bookings, or not sure where to start? Send us a note or book online — we're quick to reply.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ])
        )}
      />
      <PageHero
        eyebrow="Contact"
        title="Visit Aesthetic Collective in West Des Moines"
        sub="Questions, bookings, or not sure where to start? Send us a note or book online — we're quick to reply."
        publicId={INTERIOR.waitingMoxi}
        trail={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section
        className="ac-contact-grid"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div>
            <div className="ac-label">Address</div>
            <a
              href={NAP.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", textDecoration: "none" }}
            >
              {NAP.street}
              <br />
              {NAP.city}, {NAP.state} {NAP.zip}
            </a>
          </div>
          <div>
            <div className="ac-label">Phone / Text</div>
            <a href={`tel:${NAP.phoneRaw}`} style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", textDecoration: "none" }}>
              {NAP.phone}
            </a>
          </div>
          <div>
            <div className="ac-label">Email</div>
            <a href={`mailto:${NAP.email}`} style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", textDecoration: "none" }}>
              {NAP.email}
            </a>
          </div>
          <div>
            <div className="ac-label">Hours</div>
            <div style={{ font: "var(--ac-body-f)", color: "var(--ac-ink)", lineHeight: 1.8 }}>
              {NAP.hours.map((h) => (
                <div key={h}>{h}</div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 6 }}>
            <MapEmbed height={260} />
          </div>
        </div>
        <TallyContactForm />
      </section>

      <BookCTA />
    </>
  );
}
