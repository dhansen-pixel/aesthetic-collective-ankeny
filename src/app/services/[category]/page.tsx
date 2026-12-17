import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { PageHero, BookCTA } from "@/components/sections";
import { PrelaunchServicePage } from "@/components/PrelaunchServicePage";
import { JsonLd, ServiceCard } from "@/components/snippets";
import { FAQAccordion } from "@/components/FAQAccordion";
import { TwoLine } from "@/components/ui";
import { INJECTABLES_DURATION_LINK } from "@/lib/botox-duration-guide";
import { INJECTABLES_GUIDE_LINK } from "@/lib/neuromodulator-guide";
import { BOTOX_DURATION_GUIDE_PATH, NEUROMODULATOR_GUIDE_PATH } from "@/lib/prelaunch";
import { openRedirectForSlug, prelaunchPageBySlug, prelaunchPages } from "@/lib/prelaunch-pages";
import { CATEGORIES, NAP, catBySlug, servicesInCat } from "@/lib/site";
import { cldOgCard } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  categoryService,
  faqSchema,
  jsonLd,
  serviceSchema,
} from "@/lib/schema";
import { IS_OPEN } from "@/lib/site-config";

type Params = { category: string };

export function generateStaticParams() {
  if (!IS_OPEN) return prelaunchPages().map((page) => ({ category: page.slug }));
  const slugs = new Set(CATEGORIES.map((c) => c.slug));
  for (const page of prelaunchPages()) {
    if (openRedirectForSlug(page.slug)) slugs.add(page.slug);
  }
  return [...slugs].map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!IS_OPEN) {
    const page = prelaunchPageBySlug(category);
    if (!page) return {};
    return pageMeta({
      title: page.title,
      titleAbsolute: true,
      description: page.metaDescription,
      canonical: `/services/${page.slug}`,
    });
  }
  if (openRedirectForSlug(category)) return {};
  const c = catBySlug(category);
  if (!c) return {};
  if (c.metaTitle) {
    return pageMeta({
      title: c.metaTitle,
      titleAbsolute: true, // brief titles already include the brand
      description: c.metaDescription ?? c.blurb,
      canonical: `/services/${c.slug}`,
      image: cldOgCard(c.img),
    });
  }
  return {
    title: `${c.name} in Ankeny, IA`,
    description: c.blurb,
    alternates: { canonical: `/services/${c.slug}` },
    openGraph: {
      title: `${c.name} in Ankeny, IA | ${NAP.name}`,
      description: c.blurb,
      url: `/services/${c.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  if (!IS_OPEN) {
    const page = prelaunchPageBySlug(category);
    if (!page) notFound();
    return <PrelaunchServicePage page={page} />;
  }
  const redirectTo = openRedirectForSlug(category);
  if (redirectTo) permanentRedirect(redirectTo);
  const c = catBySlug(category);
  if (!c) notFound();
  const services = servicesInCat(category);
  // Prefer brief category FAQs; else derive from the treatments in the category.
  const catFaqs = c.faqs && c.faqs.length > 0 ? c.faqs : services.flatMap((s) => s.faqs).slice(0, 5);

  return (
    <>
      <JsonLd
        data={jsonLd(
          categoryService(c.name, c.blurb, c.slug),
          ...services.map((s) => serviceSchema(s)),
          faqSchema(catFaqs),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: c.name, href: `/services/${c.slug}` },
          ])
        )}
      />
      <PageHero
        eyebrow="Services"
        title={c.h1 ?? `${c.name} in Ankeny`}
        sub={c.subhead ?? c.blurb}
        publicId={c.img}
        showBookCta
        trail={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: c.name },
        ]}
      />

      {c.intro && c.intro.length > 0 && (
        <section style={{ maxWidth: 980, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter) 0" }}>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: "0 0 20px" }}>
            <TwoLine text={c.introTitle ?? `${c.name} at ${NAP.name}`} />
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {c.intro.map((p, i) => (
              <p key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        {category === "injectables" ? (
          <nav
            aria-label="Guides"
            style={{ display: "flex", flexDirection: "column", gap: 10, margin: "0 0 28px" }}
          >
            <Link
              href={NEUROMODULATOR_GUIDE_PATH}
              style={{ color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              {INJECTABLES_GUIDE_LINK}
            </Link>
            <Link
              href={BOTOX_DURATION_GUIDE_PATH}
              style={{ color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              {INJECTABLES_DURATION_LINK}
            </Link>
          </nav>
        ) : null}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 30 }}>
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} blurb={s.catBlurb} />
          ))}
        </div>
      </section>

      {c.whyChoose && c.whyChoose.length > 0 && (
        <section style={{ maxWidth: 980, margin: "0 auto", padding: "0 var(--ac-gutter) var(--ac-space-6)" }}>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 16px" }}>
            <TwoLine text={c.whyChooseTitle ?? `Why choose ${NAP.name}`} />
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {c.whyChoose.map((p, i) => (
              <p key={i} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section style={{ background: "var(--ac-cream)" }}>
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "var(--ac-space-6) var(--ac-gutter)" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text={`Questions about ${c.name.toLowerCase()}?`} />
            </h2>
          </div>
          <FAQAccordion faqs={catFaqs} />
        </div>
      </section>

      <BookCTA
        heading={c.ctaHeading ?? `Considering ${c.name.toLowerCase()}?`}
        sub={c.ctaSub}
      />
    </>
  );
}
