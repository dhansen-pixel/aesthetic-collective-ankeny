import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, BookCTA, HomeFAQ } from "@/components/sections";
import { JsonLd, ServiceCard } from "@/components/snippets";
import { Btn, Eyebrow } from "@/components/ui";
import { CATEGORIES, servicesInCat, type FAQ } from "@/lib/site";
import { PROVIDER } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, categoryService, faqSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Med Spa Services in West Des Moines, IA | Aesthetic Collective",
  titleAbsolute: true, // brief title already includes the brand
  description:
    "Explore Botox, dermal fillers, laser treatments, facials, and hormone therapy at Aesthetic Collective in West Des Moines' ICU-trained med spa. Book free consultation.",
  canonical: "/services",
});

// Hub-level category blurbs from the brief's /services copy (distinct from the
// homepage card blurbs, which describe the same categories differently).
const HUB_BLURB: Record<string, string> = {
  injectables:
    "Wrinkle relaxers, fillers, and regenerative treatments placed by ICU-trained nurses for natural, balanced results.",
  "laser-treatments":
    "Advanced BBL, Moxi, Halo, and laser therapies to renew tone, texture, and clarity for every skin type.",
  skincare:
    "Custom facials, medical microneedling, and medical-grade skincare tailored to your skin's specific needs.",
  "functional-medicine":
    "Hormone therapy and medical weight loss support, guided by your provider and built around your goals.",
};

// 6 hub FAQs. The brief's schema note asks for "all 6 FAQs from the new copy"
// but no FAQ copy was provided for the hub; these are written on-brand and
// consistent with the rest of the site (user-approved). Visible accordion +
// FAQPage schema both render from this single source.
const SERVICES_FAQS: FAQ[] = [
  {
    q: "What services does Aesthetic Collective offer?",
    a: "We offer injectables (Botox, dermal fillers, lip filler, rejuvenation therapies and hair restoration), laser and skin resurfacing, medical-grade facials and skincare, and functional medicine including hormone therapy and medical weight loss — all under one roof in West Des Moines.",
  },
  {
    q: "Who performs the treatments?",
    a: "Our injectable and laser treatments are performed by ICU-trained nurses and advanced nurse practitioners, led by Dr. Darya Hansen, DNP, ARNP. Facials and skin treatments are performed by licensed estheticians.",
  },
  {
    q: "How do I know which treatment is right for me?",
    a: "Every new client starts with a complimentary consultation. We assess your skin and goals, then recommend the most appropriate treatment or combination — no pressure, just a personalized plan.",
  },
  {
    q: "How much do treatments cost?",
    a: "Pricing depends on the treatment and your individual plan, so we keep it personalized. You'll get an exact, no-pressure quote at your complimentary consultation.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes — we offer flexible financing through Cherry, plus gift cards and a referral program, so cost doesn't have to be a barrier to multi-session treatments.",
  },
  {
    q: "How do I book an appointment?",
    a: "Book online through Boulevard, or call or text us at (515) 220-1838. We're located at 6750 Westown Parkway, Suite 110, West Des Moines, IA 50266.",
  },
];

export default function ServicesHubPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          ...CATEGORIES.map((c) =>
            categoryService(c.name, HUB_BLURB[c.slug] ?? c.blurb, c.slug)
          ),
          faqSchema(SERVICES_FAQS),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ])
        )}
      />
      <PageHero
        eyebrow="Treatments & Wellness"
        title="Botox & Med Spa Services in West Des Moines, IA"
        sub="Injectables, laser, medical-grade skincare, and functional medicine, all under one roof, performed by ICU-trained nurses and nurse practitioners."
        publicId={PROVIDER.injecting1}
        showBookCta
        trail={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {CATEGORIES.map((c, i) => (
        <section key={c.slug} style={{ background: i % 2 ? "var(--ac-surface-2)" : "#fff" }}>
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
                    {c.name}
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

      <HomeFAQ faqs={SERVICES_FAQS} />
      <BookCTA />
    </>
  );
}
