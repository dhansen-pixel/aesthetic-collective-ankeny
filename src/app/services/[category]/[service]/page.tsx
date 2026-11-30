import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { PageHero, ReviewsStrip, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CldCover } from "@/components/CldImage";
import { BookButton } from "@/components/BookButton";
import { PayBadges } from "@/components/PayBadges";
import {
  CONTENT_REVIEWED,
  MEDICAL_REVIEWER,
  NAP,
  SERVICES,
  SERVICE_BY_SLUG,
  catBySlug,
} from "@/lib/site";
import { cldOgCard } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLd,
  serviceSchema,
} from "@/lib/schema";

type Params = { category: string; service: string };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ category: s.cat, service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = SERVICE_BY_SLUG[service];
  if (!s) return {};
  // Branded per-category OG card (each category's own photo), not the shared
  // site-wide image.
  const ogImage = cldOgCard(catBySlug(s.cat)?.img ?? s.img);
  // Prefer the brief's per-page meta when present; else the generic default.
  if (s.metaTitle) {
    return pageMeta({
      title: s.metaTitle,
      titleAbsolute: true, // brief titles already include the brand
      description:
        s.metaDescription ??
        `${s.tagline} ${s.name} at ${NAP.name}, West Des Moines. Book a free consultation.`,
      canonical: `/services/${s.cat}/${s.slug}`,
      image: ogImage,
    });
  }
  return {
    title: `${s.name} in West Des Moines, IA`,
    description: `${s.tagline} ${s.name} at ${NAP.name}, West Des Moines. Book a free consultation.`,
    alternates: { canonical: `/services/${s.cat}/${s.slug}` },
    openGraph: {
      title: `${s.name} in West Des Moines, IA | ${NAP.name}`,
      description: `${s.tagline} Performed by ICU-trained nurses in West Des Moines.`,
      url: `/services/${s.cat}/${s.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${s.name} at ${NAP.name}` }],
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>{title}</h2>
      {children}
    </div>
  );
}

/** Renders a list of named items (sub-treatments / treatment areas) with H3s. */
function NamedList({ items }: { items: { name: string; desc: string }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {items.map((it) => (
        <div key={it.name} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <h3 style={{ font: "600 17px/1.3 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>
            {it.name}
          </h3>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

/** Renders one or more paragraphs. */
function Paras({ items }: { items: string[] }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          {p}
        </p>
      ))}
    </>
  );
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { service } = await params;
  const s = SERVICE_BY_SLUG[service];
  if (!s) notFound();
  const c = catBySlug(s.cat);
  if (!c) notFound();
  const related = s.related.map((r) => SERVICE_BY_SLUG[r]).filter(Boolean);

  return (
    <>
      <JsonLd
        data={jsonLd(
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: c.name, href: `/services/${c.slug}` },
            { label: s.name, href: `/services/${c.slug}/${s.slug}` },
          ])
        )}
      />
      <PageHero
        eyebrow={c.name}
        title={`${s.name} in West Des Moines`}
        sub={s.subhead ?? s.tagline}
        publicId={s.img}
        showBookCta
        trail={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: c.name, href: `/services/${c.slug}` },
          { label: s.name },
        ]}
      />

      <section
        className="ac-detail-grid"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "grid",
          gridTemplateColumns: "1.7fr 1fr",
          gap: 64,
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {/* Clinical-accountability line (E-E-A-T): who stands behind the copy
              and when it was last reviewed. Data lives in site.ts. */}
          <p
            style={{
              font: "var(--ac-small)",
              color: "var(--ac-muted)",
              margin: 0,
              paddingBottom: 18,
              borderBottom: "1px solid var(--ac-border)",
            }}
          >
            Medically reviewed by {MEDICAL_REVIEWER.name}, {MEDICAL_REVIEWER.credentials} —{" "}
            {MEDICAL_REVIEWER.role} · Last updated {CONTENT_REVIEWED}
          </p>

          <Block title={s.whatIsTitle ?? `What is ${s.name}?`}>
            {s.whatIs && s.whatIs.length > 0 ? (
              <Paras items={s.whatIs} />
            ) : (
              <p style={{ font: "var(--ac-lead)", color: "var(--ac-ink)", margin: 0 }}>{s.overview}</p>
            )}
          </Block>

          {s.subTreatments && s.subTreatments.length > 0 && (
            <Block title={s.subTreatmentsTitle ?? "Treatments we offer"}>
              <NamedList items={s.subTreatments} />
            </Block>
          )}

          {((s.treatmentAreas && s.treatmentAreas.length > 0) ||
            (s.treatmentAreasIntro && s.treatmentAreasIntro.length > 0)) && (
            <Block title={s.treatmentAreasTitle ?? "Treatment areas"}>
              {s.treatmentAreasIntro && s.treatmentAreasIntro.length > 0 && (
                <Paras items={s.treatmentAreasIntro} />
              )}
              {s.treatmentAreas && s.treatmentAreas.length > 0 && (
                <NamedList items={s.treatmentAreas} />
              )}
            </Block>
          )}

          <Block title={s.benefitsTitle ?? "Benefits"}>
            <div className="ac-benefits-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {s.benefits.map((b) => (
                <div
                  key={b}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                    font: "var(--ac-body-f)",
                    color: "var(--ac-ink)",
                  }}
                >
                  <Check size={18} color="var(--ac-gold)" style={{ marginTop: 4, flex: "none" }} />
                  {b}
                </div>
              ))}
            </div>
          </Block>

          <Block title="What to expect">
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {s.expect.map((e, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 18,
                    padding: "16px 0",
                    borderBottom: i < s.expect.length - 1 ? "1px solid var(--ac-border)" : 0,
                  }}
                >
                  <span style={{ font: "300 28px/1 var(--ac-font)", color: "var(--ac-gold)", minWidth: 36 }}>
                    {i + 1}
                  </span>
                  <span style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", alignSelf: "center" }}>{e}</span>
                </div>
              ))}
            </div>
          </Block>

          {s.whyChoose && s.whyChoose.length > 0 && (
            <Block title={s.whyChooseTitle ?? `Why choose ${NAP.name}`}>
              <Paras items={s.whyChoose} />
            </Block>
          )}

          {s.pricing && s.pricing.length > 0 && (
            <Block title="Pricing">
              <Paras items={s.pricing} />
            </Block>
          )}

          <Block title="Frequently asked questions">
            <FAQAccordion faqs={s.faqs} />
          </Block>

          {related.length > 0 && (
            <div>
              <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 24px" }}>
                Related treatments
              </h2>
              <div className="ac-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/services/${r.cat}/${r.slug}`}
                    className="ac-card ac-card--bordered ac-hover-card"
                    style={{ padding: 0, overflow: "hidden", textDecoration: "none" }}
                  >
                    <div className="ac-photo-slot" style={{ position: "relative", height: 110, overflow: "hidden" }}>
                      <CldCover publicId={r.img} alt={r.name} sizes="200px" />
                    </div>
                    <div style={{ padding: 16 }}>
                      <div style={{ font: "600 14px/1.3 var(--ac-font)", color: "var(--ac-ink)" }}>{r.name}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky booking sidebar */}
        <aside>
          <div
            className="ac-card"
            style={{ padding: 34, display: "flex", flexDirection: "column", gap: 18, position: "sticky", top: 140 }}
          >
            <div
              style={{
                font: "var(--ac-meta)",
                color: "var(--ac-muted)",
                textTransform: "uppercase",
                letterSpacing: "2px",
              }}
            >
              {s.name}
            </div>
            <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0 }}>
              Every treatment starts with a complimentary consultation, where we&apos;ll build a personalized
              plan around your goals.
            </p>
            <BookButton variant="primary">Book This Treatment</BookButton>
            <a href={`tel:${NAP.phoneRaw}`} className="ac-btn ac-btn--outline">Call {NAP.phone}</a>
            {/* Financing reassurance right at the booking decision point. */}
            <PayBadges size="sm" label="Buy now, pay later with" align="flex-start" />
            <div
              style={{
                borderTop: "1px solid var(--ac-border)",
                paddingTop: 16,
                font: "var(--ac-small)",
                color: "var(--ac-body)",
                lineHeight: 1.7,
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                <MapPin size={15} color="var(--ac-gold)" />
                {NAP.city}, {NAP.state}
              </div>
              {NAP.hours.map((h) => (
                <div key={h} style={{ color: "var(--ac-muted)" }}>
                  {h}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <ReviewsStrip count={3} />
      <BookCTA
        heading={s.ctaHeading ?? `Book your ${s.name.toLowerCase()}`}
        sub={s.ctaSub}
      />
    </>
  );
}
