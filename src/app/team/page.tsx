import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { NAP, TEAM, type TeamMember } from "@/lib/site";
import { cld, INTERIOR } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, jsonLd, personSchema } from "@/lib/schema";

// /team — the provider directory. Every card links to that provider's bio page
// (/team/<slug>), grouped the same way the About slider groups them. A medical
// trust-signal page: real names, credentials, and photos, indexed and linked.

export const metadata: Metadata = pageMeta({
  title: "Meet the Team | Aesthetic Collective — West Des Moines",
  titleAbsolute: true,
  description:
    "Meet the ICU-trained nurses, nurse practitioners, and licensed estheticians behind Aesthetic Collective in West Des Moines — credentials, specialties, and bios.",
  canonical: "/team",
});

const GROUPS: TeamMember["group"][] = ["Leadership", "Injectors", "Estheticians", "Operations"];

function MemberCard({ m }: { m: TeamMember }) {
  const src = cld(m.photo, { w: 640, h: 760, crop: "fill", gravity: "face" });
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
          alt={`${m.name}, ${m.credentials || m.role} at Aesthetic Collective`}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "18px 20px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ font: "300 21px/1.2 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>
          {m.name}
          {m.credentials && (
            <span style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-gold)", letterSpacing: ".5px" }}>
              {" "}
              {m.credentials}
            </span>
          )}
        </h3>
        <div style={{ font: "700 11px/1.4 var(--ac-font)", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--ac-muted)" }}>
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
            { label: "Team", href: "/team" },
          ])
        )}
      />
      <PageHero
        eyebrow="The Collective"
        title="Meet the team"
        sub="ICU-trained nurses, nurse practitioners, and licensed estheticians — the people holding the needle matter, so here's exactly who they are."
        publicId={INTERIOR.waitingArea}
        trail={[{ label: "Home", href: "/" }, { label: "Team" }]}
      />

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)", display: "flex", flexDirection: "column", gap: 56 }}>
        {GROUPS.map((g) => {
          const members = TEAM.filter((m) => m.group === g);
          if (members.length === 0) return null;
          return (
            <div key={g}>
              <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: "0 0 24px" }}>{g}</h2>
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
        sub={`Every visit starts with a complimentary consultation. Book online or call ${NAP.phone}.`}
      />
    </>
  );
}
