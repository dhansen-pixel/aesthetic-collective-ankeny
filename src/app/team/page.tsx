import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, BookCTA } from "@/components/sections";
import { TwoLine } from "@/components/ui";
import { JsonLd } from "@/components/snippets";
import { NAP, TEAM, type TeamMember } from "@/lib/site";
import { cld, PROVIDER } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, jsonLd, personSchema } from "@/lib/schema";

// /team — the provider directory. Every card links to that provider's bio page
// (/team/<slug>), grouped the same way the About slider groups them. A medical
// trust-signal page: real names, credentials, and photos, indexed and linked.

export const metadata: Metadata = pageMeta({
  title: "Our Providers in Ankeny, IA | Aesthetic Collective",
  titleAbsolute: true,
  description:
    "Meet the medical director, nurse injectors, and licensed esthetician at Aesthetic Collective Ankeny — credentials, specialties, and bios.",
  canonical: "/team",
});

const GROUPS: TeamMember["group"][] = ["Leadership", "Injectors", "Estheticians", "Operations"];

function MemberCard({ m }: { m: TeamMember }) {
  // No headshot yet (m.photo === "") → the brand mark on cream.
  const src = m.photo ? cld(m.photo, { w: 640, h: 760, crop: "fill", gravity: "face" }) : "/brand/logo-ac-mono.svg";
  return (
    <Link
      href={`/team/${m.slug}`}
      className="ac-card ac-card--bordered ac-hover-card"
      style={{ padding: 0, overflow: "hidden", textDecoration: "none", display: "flex", flexDirection: "column" }}
    >
      <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", background: "var(--ac-cream)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={m.photo ? `${m.name}, ${m.credentials || m.role} at Aesthetic Collective Ankeny` : `TODO: photo of ${m.name}`}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: m.photo ? "cover" : "contain",
            display: "block",
            ...(m.photo ? {} : { padding: "25%", boxSizing: "border-box" }),
          }}
        />
      </div>
      <div style={{ padding: "18px 20px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ font: "var(--ac-h4)", color: "var(--ac-ink)", margin: 0 }}>
          {m.name}
          {m.credentials && (
            <span style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-gold)", letterSpacing: ".5px" }}>
              {" "}
              {m.credentials}
            </span>
          )}
        </h3>
        <div style={{ font: "600 11px/1.4 var(--ac-font)", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--ac-muted)" }}>
          {m.role}
        </div>
        <span style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-gold)", marginTop: 6 }}>
          Read bio →
        </span>
      </div>
    </Link>
  );
}

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          ...TEAM.map((m) => personSchema(m)),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Providers", href: "/team" },
          ])
        )}
      />
      <PageHero
        eyebrow="Aesthetic Collective Ankeny"
        title="Our Ankeny providers"
        sub="The people holding the needle matter, so here's exactly who they are."
        publicId={PROVIDER.injecting5}
        trail={[{ label: "Home", href: "/" }, { label: "Providers" }]}
      />

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)", display: "flex", flexDirection: "column", gap: 56 }}>
        {GROUPS.map((g) => {
          const members = TEAM.filter((m) => m.group === g);
          if (members.length === 0) return null;
          return (
            <div key={g}>
              <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 24px" }}>
                <TwoLine text={g} />
              </h2>
              <div className="ac-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
                {members.map((m) => (
                  <MemberCard key={m.slug} m={m} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <BookCTA
        heading="Book with the team"
        sub={`Book online or call ${NAP.phone}.`}
      />
    </>
  );
}
