import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { BookButton } from "@/components/BookButton";
import { PostDate } from "@/components/BlogArticle";
import { NAP, POSTS, SITE_URL, postBySlug } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

type Params = { slug: string };

// Posts with dedicated full-article routes (src/app/blog/<slug>/page.tsx).
// Those static segments take precedence over this dynamic stub; keep them out
// of the params here so this route only builds the placeholder posts.
const FULL_ARTICLE_SLUGS = new Set([
  "what-is-botox",
  "how-does-botox-work",
  "laser-hair-removal-vs-waxing",
  "how-long-do-fillers-last",
  "moxi-laser-before-and-after",
  "low-estrogen-symptoms",
  "baby-botox",
  "does-laser-hair-removal-hurt",
  "chin-and-jawline-filler",
  "lower-face-botox",
]);

export function generateStaticParams() {
  return POSTS.filter((p) => !FULL_ARTICLE_SLUGS.has(p.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: `${p.title} | ${NAP.name}`,
      description: p.excerpt,
      url: `/blog/${p.slug}`,
    },
  };
}

function articleSchema(slug: string) {
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    articleSection: p.cat,
    datePublished: p.date,
    url: `${SITE_URL}/blog/${p.slug}`,
    publisher: { "@type": "Organization", name: NAP.name, "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <JsonLd
        data={jsonLd(
          articleSchema(slug),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: p.cat, href: `/blog/${p.slug}` },
          ])
        )}
      />
      <PageHero
        eyebrow={p.cat}
        title={p.title}
        publicId={p.img}
        trail={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: p.cat },
        ]}
      />

      <article
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "var(--ac-space-7) var(--ac-gutter)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <PostDate date={p.date} />
        <p style={{ font: "var(--ac-lead)", color: "var(--ac-ink)", margin: 0 }}>{p.excerpt}</p>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          At Aesthetic Collective in West Des Moines, we believe an informed client is a confident client. This
          guide walks through what to expect, how pricing works, and how our ICU-trained injectors approach
          treatment so you get safe, natural-looking results.
        </p>
        <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "12px 0 0" }}>The short answer</h2>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Every plan is personalized at a complimentary consultation. We&apos;ll assess your goals, explain your
          options, and give you transparent pricing before anything begins — no pressure, ever.
        </p>
        <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "12px 0 0" }}>Talk to an expert</h2>
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          The best way to get accurate, personalized answers is a quick consultation. Book online or text us at{" "}
          {NAP.phone}.
        </p>
        <div style={{ marginTop: 10 }}>
          <BookButton variant="primary">Book a Free Consultation</BookButton>
        </div>
      </article>

      <BookCTA />
    </>
  );
}
