import type { Metadata } from "next";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { BookButton } from "@/components/BookButton";
import { MapEmbed } from "@/components/MapEmbed";
import { PROVIDER } from "@/lib/cloudinary";
import { NAP, telHref } from "@/lib/site";
import { LAUNCH } from "@/lib/site-config";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

// Contact & location. No contact form: the West Des Moines Tally form routes
// leads to that location, and new forms need sign-off. Phone/hours/booking are
// visible TODOs until set in src/lib/site-config.ts.
export const metadata: Metadata = pageMeta({
  title: "Contact & Location | Aesthetic Collective Ankeny",
  titleAbsolute: true,
  description: `Visit ${NAP.locationName} at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip} — directions, map, and how to reach us.`,
  canonical: "/contact",
});

const label: React.CSSProperties = { font: "var(--ac-body-f)", color: "var(--ac-ink)", textDecoration: "none" };

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Contact & Location", href: "/contact" },
          ])
        )}
      />
      <PageHero
        eyebrow="Contact & Location"
        title="Visit Aesthetic Collective in Ankeny"
        sub={`${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}`}
        publicId={PROVIDER.consult}
        trail={[{ label: "Home", href: "/" }, { label: "Contact & Location" }]}
      />

      <section
        className="ac-contact-grid"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div>
            <div className="ac-label">Address</div>
            <a href={NAP.mapUrl} target="_blank" rel="noopener noreferrer" style={label}>
              {NAP.street}
              <br />
              {NAP.city}, {NAP.state} {NAP.zip}
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div>
            <div className="ac-label">Phone</div>
            <a href={telHref()} style={label}>
              {NAP.phone}
            </a>
          </div>
          {LAUNCH.email && (
            <div>
              <div className="ac-label">Email</div>
              <a href={`mailto:${LAUNCH.email}`} style={label}>
                {LAUNCH.email}
              </a>
            </div>
          )}
          <div>
            <div className="ac-label">Hours</div>
            <div style={{ ...label, lineHeight: 1.8 }}>
              {NAP.hours.map((h) => (
                <div key={h}>{h}</div>
              ))}
            </div>
          </div>
          <div>
            <BookButton variant="primary">Book Now</BookButton>
          </div>
        </div>
        <div style={{ borderRadius: 4, overflow: "hidden", minHeight: 420 }}>
          <MapEmbed height={460} />
        </div>
      </section>

      <BookCTA />
    </>
  );
}
