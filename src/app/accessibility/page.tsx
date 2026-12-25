import type { Metadata } from "next";
import { Eyebrow, Rule, TwoLine } from "@/components/ui";
import { JsonLd } from "@/components/snippets";
import { PrelaunchFrame } from "@/components/PrelaunchServicePage";
import { LAUNCH, IS_OPEN, WDM } from "@/lib/site-config";
import { NAP } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Accessibility Statement | Aesthetic Collective Ankeny",
  titleAbsolute: true,
  description:
    "How Aesthetic Collective Ankeny works to meet WCAG 2.1 AA on this website, and how to reach us if something doesn't work for you.",
  canonical: "/accessibility",
});

// Until Ankeny has its own phone, the coming-soon site sends people to the
// West Des Moines office, labeled as such (the same as the home page does).
const phone = IS_OPEN && LAUNCH.phone ? { label: NAP.phone, raw: NAP.phoneRaw } : { label: WDM.phone, raw: WDM.phoneRaw };
const phoneWhere = IS_OPEN && LAUNCH.phone ? "our Ankeny office" : "our West Des Moines office";

const SECTIONS: { h: string; p: string }[] = [
  {
    h: "Our commitment",
    p: "We want everyone, including people with disabilities, to be able to learn about our Ankeny clinic, join the opening list, and reach us. We aim for this website to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, and we review the site as we add pages.",
  },
  {
    h: "What we have done",
    p: "The site can be used with a keyboard alone, including menus, and has a skip-to-content link on every page. Images have text descriptions, forms have visible labels, and text colors are chosen for readable contrast. We test with automated checks and by hand.",
  },
  {
    h: "Third-party tools",
    p: "The map comes from Google Maps, which we do not control. If it, or anything else on the site, gives you trouble, call us and we will help by phone.",
  },
  {
    h: "Tell us about a problem",
    p: `If you have difficulty using any part of this website, or need information in another format, call ${phoneWhere} at ${phone.label}${LAUNCH.email ? ` or email ${LAUNCH.email}` : ""}. Please tell us the page and what happened. We aim to respond within two business days.`,
  },
];

function Statement() {
  return (
    <section
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "var(--ac-space-6) var(--ac-gutter) var(--ac-space-7)",
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      <Eyebrow>Accessibility</Eyebrow>
      <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>
        <TwoLine text="Accessibility Statement" />
      </h1>
      <Rule />
      {SECTIONS.map((s) => (
        <div key={s.h} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text={s.h} />
          </h2>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{s.p}</p>
        </div>
      ))}
      <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
        <a href={`tel:${phone.raw}`} style={{ color: "var(--ac-ink)", fontWeight: 600 }}>
          Call {phone.label}
        </a>
        {LAUNCH.email && (
          <>
            {" · "}
            <a href={`mailto:${LAUNCH.email}`} style={{ color: "var(--ac-ink)", fontWeight: 600 }}>
              Email {LAUNCH.email}
            </a>
          </>
        )}
      </p>
      <p style={{ font: "var(--ac-meta)", color: "var(--ac-muted)", margin: "16px 0 0" }}>
        Last reviewed: December 2026.
      </p>
    </section>
  );
}

export default function AccessibilityPage() {
  const data = (
    <JsonLd
      data={jsonLd(
        breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Accessibility Statement", href: "/accessibility" },
        ])
      )}
    />
  );
  if (IS_OPEN) {
    return (
      <>
        {data}
        <Statement />
      </>
    );
  }
  return (
    <PrelaunchFrame openingListHref="/#opening-list">
      {data}
      <main id="main-content" tabIndex={-1} style={{ background: "var(--ac-porcelain)" }}>
        <Statement />
      </main>
    </PrelaunchFrame>
  );
}
