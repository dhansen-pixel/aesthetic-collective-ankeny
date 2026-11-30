import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { CldCover } from "@/components/CldImage";
import { Eyebrow } from "@/components/ui";
import { formatPostDate } from "@/components/BlogArticle";
import { PRODUCT } from "@/lib/cloudinary";
import { NAP, POSTS } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description: `Guides on Botox, fillers, laser and skincare from the ${NAP.name} team in West Des Moines.`,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog & Resources | ${NAP.name}`,
    description: "Straight answers from our nurses and providers — everything you need to feel confident about your care.",
    url: "/blog",
  },
};

export default function BlogHubPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
          ])
        )}
      />
      <PageHero
        eyebrow="Blog & Resources"
        title="Aesthetic medicine, explained"
        sub="Straight answers from our nurses and providers — everything you need to feel confident about your care."
        publicId={PRODUCT.bottles2}
        trail={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <div className="ac-grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 32 }}>
          {/* Newest first — POSTS is append-ordered, so sort by date here. */}
          {[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="ac-card ac-hover-card ac-blog-card"
              style={{ overflow: "hidden", display: "flex", textDecoration: "none" }}
            >
              <div className="ac-photo-slot ac-blog-thumb" style={{ position: "relative", width: 200, flex: "none", overflow: "hidden" }}>
                <CldCover publicId={p.img} alt={p.title} sizes="200px" />
              </div>
              <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                <Eyebrow>{p.cat}</Eyebrow>
                <h2 style={{ font: "300 22px/1.25 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>{p.title}</h2>
                <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0 }}>
                  <time dateTime={p.date}>{formatPostDate(p.date)}</time>
                </p>
                <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0 }}>{p.excerpt}</p>
                <span
                  style={{
                    font: "700 12px/1 var(--ac-font)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "var(--ac-navy)",
                    marginTop: 4,
                  }}
                >
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <BookCTA />
    </>
  );
}
