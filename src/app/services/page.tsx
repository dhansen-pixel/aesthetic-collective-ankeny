import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, BookCTA } from "@/components/sections";
import { PrelaunchServicesIndex } from "@/components/PrelaunchServicePage";
import { JsonLd, ServiceCard } from "@/components/snippets";
import { Btn, Eyebrow, TwoLine } from "@/components/ui";
import { PRELAUNCH_SERVICES_INDEX } from "@/lib/prelaunch-pages";
import { CATEGORIES, servicesInCat } from "@/lib/site";
import { PROVIDER } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, categoryService, jsonLd } from "@/lib/schema";
import { IS_OPEN } from "@/lib/site-config";

export const metadata: Metadata = IS_OPEN
  ? pageMeta({
      title: "Med Spa Services in Ankeny, IA | Aesthetic Collective",
      titleAbsolute: true,
      description:
        "Explore Botox, dermal fillers, lip filler, facials & skin treatments, hormone therapy and medical weight loss at Aesthetic Collective Ankeny.",
      canonical: "/services",
    })
  : pageMeta({
      title: PRELAUNCH_SERVICES_INDEX.title,
      titleAbsolute: true,
      description: PRELAUNCH_SERVICES_INDEX.metaDescription,
      canonical: "/services",
    });

// Hub-level category blurbs from the brief's /services copy (distinct from the
// homepage card blurbs, which describe the same categories differently).
const HUB_BLURB: Record<string, string> = {
  injectables:
    "Wrinkle relaxers, fillers, and regenerative treatments placed by ICU-trained nurses for natural, balanced results.",
  skincare:
    "Custom facials, medical microneedling, and medical-grade skincare tailored to your skin's specific needs.",
  "functional-medicine":
    "Hormone therapy and medical weight loss support, guided by your provider and built around your goals.",
};

export default function ServicesHubPage() {
  if (!IS_OPEN) return <PrelaunchServicesIndex />;
  return (
    <>
      <JsonLd
        data={jsonLd(
          ...CATEGORIES.map((c) =>
            categoryService(c.name, HUB_BLURB[c.slug] ?? c.blurb, c.slug)
          ),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ])
        )}
      />
      <PageHero
        eyebrow="Treatments & Wellness"
        title="Botox & Med Spa Services in Ankeny, IA"
        sub="Injectables, facials & skin treatments, and functional medicine & wellness at Aesthetic Collective Ankeny."
        publicId={PROVIDER.injecting1}
        showBookCta
        trail={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {CATEGORIES.map((c, i) => (
        <section key={c.slug} style={{ background: i % 2 ? "var(--ac-surface-2)" : "var(--ac-porcelain)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-6) var(--ac-gutter)" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: 36,
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 620 }}>
                <Eyebrow>{["01", "02", "03", "04"][i]}</Eyebrow>
                <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
                  <Link href={`/services/${c.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <TwoLine text={c.name} />
                  </Link>
                </h2>
                <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
                  {HUB_BLURB[c.slug] ?? c.blurb}
                </p>
              </div>
              <Btn variant="outline" href={`/services/${c.slug}`}>
                View {c.name}
              </Btn>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 26,
              }}
            >
              {servicesInCat(c.slug).map((s) => (
                <ServiceCard key={s.slug} s={s} blurb={s.hubBlurb} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <BookCTA />
    </>
  );
}
