import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, ReviewsStrip, BookCTA, HomeFAQ } from "@/components/sections";
import { JsonLd, ServiceChips } from "@/components/snippets";
import { MapEmbed } from "@/components/MapEmbed";
import { Btn, Eyebrow, Rule, Stars } from "@/components/ui";
import { BookButton } from "@/components/BookButton";
import { INTERIOR } from "@/lib/cloudinary";
import { LOCATIONS, NAP, locationBySlug } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, jsonLd, locationBusiness } from "@/lib/schema";

type Params = { suburb: string };

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ suburb: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { suburb } = await params;
  const l = locationBySlug(suburb);
  if (!l) return {};
  if (l.metaTitle) {
    return pageMeta({
      title: l.metaTitle,
      titleAbsolute: true, // brief titles already include the brand
      description: l.metaDescription ?? `${l.blurb} ${l.drive} from ${l.name}.`,
      canonical: `/locations/${l.slug}`,
    });
  }
  // Fallback: locally distinct description from blurb + drive + neighborhood.
  const hood = l.neighborhoods[0];
  return {
    title: `Med Spa Near ${l.name}, IA`,
    description: `${l.blurb} ${l.drive} from ${l.name} — convenient to ${hood}. Book at ${NAP.name}.`,
    alternates: { canonical: `/locations/${l.slug}` },
    openGraph: {
      title: `Med Spa Near ${l.name}, IA | ${NAP.name}`,
      description: `${l.blurb} ${l.drive} from ${l.name}.`,
      url: `/locations/${l.slug}`,
    },
  };
}

export default async function LocationPage({ params }: { params: Promise<Params> }) {
  const { suburb } = await params;
  const l = locationBySlug(suburb);
  if (!l) notFound();

  return (
    <>
      <JsonLd
        data={jsonLd(
          locationBusiness(l.slug, l.name),
          ...(l.faqs && l.faqs.length > 0 ? [faqSchema(l.faqs)] : []),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Locations", href: "/west-des-moines-med-spa" },
            { label: l.name, href: `/locations/${l.slug}` },
          ])
        )}
      />
      <PageHero
        eyebrow={`Serving ${l.name}, IA`}
        title={`Med spa near ${l.name}, IA`}
        sub={l.blurb}
        publicId={INTERIOR.room1}
        trail={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/west-des-moines-med-spa" },
          { label: l.name },
        ]}
      />

      {/* Per QA: Popular Treatments comes right after the hero, followed by the
          "Why Choose" block (services chips + booking CTA), then local detail. */}
      {l.popularTreatments && l.popularTreatments.length > 0 && (
        <section
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            padding: "var(--ac-space-7) var(--ac-gutter) var(--ac-space-6)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <Eyebrow>{l.name} → West Des Moines</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            Popular Treatments for {l.name} Clients
          </h2>
          <Rule />
          {l.popularTreatments.map((p, i) => (
            <p key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              {p}
            </p>
          ))}
          <div style={{ marginTop: 8 }}>
            <ServiceChips />
          </div>
        </section>
      )}

      <section
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "0 var(--ac-gutter) var(--ac-space-7)",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
          Why Clients From {l.name} Choose Aesthetic Collective
        </h2>
        <Rule />
        {/* Brief's "Why Choose" copy (falls back to the unique local intro). */}
        {(l.whyChoose ?? [l.localIntro]).map((p, i) => (
          <p key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            {p}
          </p>
        ))}
        <div style={{ display: "flex", gap: 14, marginTop: 6, flexWrap: "wrap" }}>
          <BookButton variant="primary">Book From {l.name}</BookButton>
          <Btn variant="outline" href="/west-des-moines-med-spa">Our Location</Btn>
        </div>
      </section>

      {/* Getting here + neighborhoods — two-up local detail block */}
      <section
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "0 var(--ac-gutter) var(--ac-space-7)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
        }}
      >
        <div>
          <h3 style={{ font: "var(--ac-h4)", color: "var(--ac-ink)", margin: "0 0 10px" }}>
            Getting here from {l.name}
          </h3>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            {l.route}
          </p>
          <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: "12px 0 0" }}>
            <strong style={{ color: "var(--ac-ink)" }}>Find us:</strong>{" "}
            <a
              href={NAP.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--ac-navy)", textDecoration: "underline" }}
            >
              {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
            </a>{" "}
            — free parking at the door.
          </p>
        </div>
        <div>
          <h3 style={{ font: "var(--ac-h4)", color: "var(--ac-ink)", margin: "0 0 10px" }}>
            Serving {l.name} neighborhoods
          </h3>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: "0 0 10px" }}>
            Clients come to us from across {l.name}, including:
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: "flex",
              flexDirection: "column",
              gap: 6,
              font: "var(--ac-body-f)",
              color: "var(--ac-body)",
            }}
          >
            {l.neighborhoods.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ac-card" style={{ borderRadius: 0 }}>
        <MapEmbed height={360} />
      </section>

      {/* Area-specific testimonial */}
      <section
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          textAlign: "center",
        }}
      >
        <Stars n={5} />
        <blockquote
          style={{
            font: "var(--ac-lead)",
            color: "var(--ac-ink)",
            margin: "16px 0 14px",
            fontStyle: "italic",
          }}
        >
          &ldquo;{l.testimonial.quote}&rdquo;
        </blockquote>
        <cite style={{ font: "var(--ac-meta)", color: "var(--ac-body)", fontStyle: "normal" }}>
          — {l.testimonial.author}
        </cite>
      </section>

      {l.faqs && l.faqs.length > 0 && <HomeFAQ faqs={l.faqs} />}

      <ReviewsStrip count={3} />
      <BookCTA heading={`Book your visit from ${l.name}`} />
    </>
  );
}
