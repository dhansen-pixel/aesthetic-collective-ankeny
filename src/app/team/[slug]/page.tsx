import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AtSign, MapPin } from "lucide-react";
import { BookCTA } from "@/components/sections";
import { JsonLd } from "@/components/snippets";
import { BookButton } from "@/components/BookButton";
import { NAP, TEAM, teamBySlug, telHref } from "@/lib/site";
import { cld, cldOgCard, OG_IMAGE_URL } from "@/lib/cloudinary";
import { pageMeta } from "@/lib/seo";
import { IS_OPEN } from "@/lib/site-config";
import { breadcrumbSchema, jsonLd, personSchema } from "@/lib/schema";

// /team/<slug> — individual provider bio page. A medical trust-signal (E-E-A-T)
// page: the provider's real name, credentials, role, photo, bio, and specialty
// links to the services they perform. Person JSON-LD via personSchema (Dr.
// Hansen keeps her stable DR_HANSEN_ID there).

type Params = { slug: string };

// Provider bios stay unpublished during coming-soon. /team itself 308s home.
export function generateStaticParams() {
  if (!IS_OPEN) return [];
  return TEAM.map((m) => ({ slug: m.slug }));
}

// Specialty chips that map cleanly to a service page become internal links;
// anything unmapped renders as a plain chip.
const TAG_LINKS: Record<string, string> = {
  Botox: "/services/injectables/botox-xeomin",
  Neurotoxins: "/services/injectables/botox-xeomin",
  "Dermal Fillers": "/services/injectables/dermal-fillers",
  Fillers: "/services/injectables/dermal-fillers",
  Sculptra: "/services/injectables/dermal-fillers",
  "Facial Balancing": "/services/injectables/dermal-fillers",
  Injectables: "/services/injectables",
  Regenerative: "/services/injectables/rejuvenation-therapies",
  Microneedling: "/services/skincare/medical-microneedling",
  "Medical Microneedling": "/services/skincare/medical-microneedling",
  Facials: "/services/skincare/custom-facials",
  Hydrafacials: "/services/skincare",
  Skincare: "/services/skincare",
  Acne: "/services/skincare",
  "Weight Loss": "/services/functional-medicine",
  "Functional Medicine": "/services/functional-medicine",
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const m = teamBySlug(slug);
  if (!m) return {};
  const creds = m.credentials ? `, ${m.credentials}` : "";
  const desc = m.bio.length > 152 ? `${m.bio.slice(0, 152).replace(/\s+\S*$/, "")}…` : m.bio;
  return pageMeta({
    // ≤ 60 chars: "Allie Arthur, BSN, RN | Aesthetic Collective Ankeny" (52).
    title: `${m.name}${creds} | ${NAP.locationName}`,
    titleAbsolute: true,
    description: m.bio.startsWith("TODO")
      ? `${m.name}, provider at ${NAP.locationName} in Ankeny, IA.`
      : desc,
    canonical: `/team/${m.slug}`,
    image: m.photo ? cldOgCard(m.photo) : OG_IMAGE_URL,
    imageAlt: m.photo?.startsWith("/")
      ? `${m.name}, ${m.credentials || m.role} at Aesthetic Collective Ankeny`
      : undefined,
  });
}

export default async function TeamMemberPage({ params }: { params: Promise<Params> }) {
  if (!IS_OPEN) notFound();
  const { slug } = await params;
  const m = teamBySlug(slug);
  if (!m) notFound();

  // Providers without a headshot yet (m.photo === "") show the brand mark.
  const portrait = m.photo
    ? cld(m.photo, { w: 900, h: 1100, crop: "fill", gravity: "face" })
    : "/brand/logo-ac-mono.svg";
  const firstName = m.name.split(" ")[0];

  return (
    <>
      <JsonLd
        data={jsonLd(
          personSchema(m),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Team", href: "/team" },
            { label: m.name, href: `/team/${m.slug}` },
          ])
        )}
      />

      <section
        className="ac-detail-grid"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "var(--ac-space-6) var(--ac-gutter) var(--ac-space-7)",
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: 64,
          alignItems: "start",
        }}
      >
        {/* Portrait */}
        <div style={{ position: "relative" }}>
          <div className="ac-card" style={{ padding: 0, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait}
              alt={m.photo ? `${m.name}, ${m.credentials || m.role} at Aesthetic Collective Ankeny` : `TODO: photo of ${m.name}`}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                aspectRatio: "9 / 11",
                objectFit: m.photo ? "cover" : "contain",
                ...(m.photo ? {} : { padding: "25%", background: "var(--ac-cream)", boxSizing: "border-box" }),
              }}
            />
          </div>
        </div>

        {/* Bio */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <nav aria-label="Breadcrumb" style={{ font: "var(--ac-meta)", color: "var(--ac-muted)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link href="/team" style={{ color: "inherit", textDecoration: "none" }}>Team</Link>
            {" / "}
            <span style={{ color: "var(--ac-gold)" }}>{m.name}</span>
          </nav>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <h1 style={{ font: "var(--ac-h1, 400 clamp(34px,4vw,52px)/1.1 var(--ac-font))", color: "var(--ac-ink)", margin: 0 }}>
              {m.name}
              {m.credentials && (
                <span style={{ font: "600 0.42em/1 var(--ac-font)", color: "var(--ac-gold)", letterSpacing: "1px" }}>
                  {" "}
                  {m.credentials}
                </span>
              )}
            </h1>
            <div style={{ font: "600 12px/1.4 var(--ac-font)", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--ac-muted)" }}>
              {m.role} · Aesthetic Collective, Ankeny
            </div>
            {m.note && (
              <div style={{ font: "italic 400 14px/1.4 var(--ac-font)", color: "var(--ac-muted)" }}>{m.note}</div>
            )}
          </div>

          <hr className="ac-rule" />

          <p style={{ font: "var(--ac-lead)", color: "var(--ac-body)", margin: 0 }}>{m.bio}</p>

          {m.tags.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ font: "600 12px/1 var(--ac-font)", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--ac-muted)" }}>
                Specialties
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {m.tags.map((t) =>
                  TAG_LINKS[t] ? (
                    <Link key={t} href={TAG_LINKS[t]} className="ac-team-chip" style={{ textDecoration: "none", color: "var(--ac-ink)" }}>
                      {t} →
                    </Link>
                  ) : (
                    <span key={t} className="ac-team-chip">
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

          {m.instagram && (
            <a
              href={m.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, font: "600 14px/1 var(--ac-font)", color: "var(--ac-gold)", textDecoration: "none", alignSelf: "flex-start" }}
            >
              <AtSign size={16} strokeWidth={1.8} /> Follow {firstName} on Instagram
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {/* Booking card */}
          <div className="ac-card ac-card--bordered" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16, marginTop: 10 }}>
            <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0 }}>
              Every visit starts with a complimentary consultation — tell us your goals and{" "}
              {m.group === "Operations" ? "our team" : firstName} will help build your plan.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <BookButton variant="primary">Book a Consultation</BookButton>
              <a href={telHref()} className="ac-btn ac-btn--outline">Call {NAP.phone}</a>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", font: "var(--ac-small)", color: "var(--ac-body)" }}>
              <MapPin size={15} color="var(--ac-gold)" />
              {NAP.street}, {NAP.city}, {NAP.state}
            </div>
          </div>
        </div>
      </section>

      <BookCTA
        heading={m.group === "Operations" ? "Come say hello" : `Book with ${firstName}`}
        sub="Book your visit at Aesthetic Collective Ankeny."
      />
    </>
  );
}
