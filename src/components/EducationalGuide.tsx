// Shared coming-soon guide frame. West Des Moines booking is the button and
// any FAQ URL. These pages do not render a phone number.

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { PrelaunchFrame } from "./PrelaunchServicePage";
import { OpeningListForm } from "./OpeningListForm";
import { JsonLd } from "./snippets";
import { Btn, Eyebrow, Rule, TwoLine } from "./ui";
import { openingListWebhookUrl } from "@/lib/opening-list";
import { articleSchema, breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import type { FAQ } from "@/lib/site";
import { NAP, SITE_URL } from "@/lib/site";
import { IS_OPEN, OPENING, WDM } from "@/lib/site-config";

const sectionPad: CSSProperties = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "var(--ac-space-7) var(--ac-gutter)",
};

const prose: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 16,
  maxWidth: 720,
};

const contentLink: CSSProperties = {
  color: "var(--ac-navy)",
  textDecoration: "underline",
  textUnderlineOffset: 3,
};

export type EducationalGuideSection = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export type EducationalGuideProps = {
  path: string;
  h1: string;
  metaDescription: string;
  publishedIso: string;
  publishedLabel: string;
  breadcrumb: string;
  comingNote: string;
  intro: readonly string[];
  sections: readonly EducationalGuideSection[];
  faqs: FAQ[];
  bookLabel: string;
  injectablesLabel: string;
  linkUrls: readonly string[];
};

function sitePath(url: string): string | null {
  if (url === SITE_URL) return "/";
  if (!url.startsWith(`${SITE_URL}/`)) return null;
  return url.slice(SITE_URL.length);
}

function LinkedText({ text, linkUrls }: { text: string; linkUrls: readonly string[] }) {
  const urls = [...linkUrls].sort((a, b) => b.length - a.length);
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length > 0) {
    let at = -1;
    let url = "";
    for (const candidate of urls) {
      const index = rest.indexOf(candidate);
      if (index !== -1 && (at === -1 || index < at)) {
        at = index;
        url = candidate;
      }
    }
    if (at === -1) {
      parts.push(rest);
      break;
    }
    if (at > 0) parts.push(rest.slice(0, at));
    const path = sitePath(url);
    if (path) {
      parts.push(
        <Link key={key++} href={path} style={contentLink}>
          {url}
        </Link>
      );
    } else {
      parts.push(
        <a key={key++} href={url} style={contentLink} target="_blank" rel="noopener noreferrer">
          {url}
          <span className="ac-sr-only"> (opens in a new tab)</span>
        </a>
      );
    }
    rest = rest.slice(at + url.length);
  }
  return <>{parts}</>;
}

function Crumbs({ breadcrumb }: { breadcrumb: string }) {
  return (
    <nav aria-label="Breadcrumb" style={{ font: "var(--ac-small)", color: "var(--ac-muted)" }}>
      <Link href="/" style={contentLink}>
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <Link href="/services/injectables" style={contentLink}>
        Injectables
      </Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{breadcrumb}</span>
    </nav>
  );
}

function OpeningListSection() {
  return (
    <section id="opening-list" className="ac-prelaunch-section" style={{ background: "var(--ac-cream)" }}>
      {openingListWebhookUrl() ? (
        <div className="ac-split" style={{ ...sectionPad, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow>Opening list</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text="Join the opening list" />
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Leave your name and email to hear about the Ankeny opening. Phone is optional.
            </p>
          </div>
          <OpeningListForm />
        </div>
      ) : (
        <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
          <Eyebrow>Opening list</Eyebrow>
          <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text="Join the opening list" />
          </h2>
          <Rule />
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            The Ankeny opening list is almost ready. You can still book at West Des Moines in the meantime.
          </p>
        </div>
      )}
    </section>
  );
}

function BookSection({ bookLabel, injectablesLabel }: { bookLabel: string; injectablesLabel: string }) {
  return (
    <section style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 18, maxWidth: 760 }}>
        <Eyebrow>In the meantime</Eyebrow>
        <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
          <TwoLine text="Can't wait? Book now at our West Des Moines location" />
        </h2>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Until Ankeny opens, you can book at Aesthetic Collective in West Des Moines:{" "}
          <a href={WDM.bookUrl} style={contentLink} target="_blank" rel="noopener noreferrer">
            {WDM.bookUrl}
            <span className="ac-sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
          <Btn variant="primary" href={WDM.bookUrl} external>
            {bookLabel}
          </Btn>
          <Btn variant="outline" href="/services/injectables">
            {injectablesLabel}
          </Btn>
        </div>
      </div>
    </section>
  );
}

function GuideArticle({
  h1,
  publishedIso,
  publishedLabel,
  breadcrumb,
  comingNote,
  intro,
  sections,
  linkUrls,
}: EducationalGuideProps) {
  return (
    <article style={{ background: "var(--ac-porcelain)" }}>
      <div style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: 28 }}>
        <Crumbs breadcrumb={breadcrumb} />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Eyebrow>Opening {OPENING}</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0, maxWidth: "18em" }}>
            <TwoLine text={h1} />
          </h1>
          <Rule />
          <p style={{ font: "var(--ac-small)", color: "var(--ac-muted)", margin: 0 }}>
            <time dateTime={publishedIso}>{publishedLabel}</time>
          </p>
          <p
            style={{
              margin: 0,
              padding: "14px 16px",
              background: "var(--ac-blush)",
              color: "var(--ac-ink)",
              font: "var(--ac-body-f)",
              maxWidth: 720,
            }}
          >
            {comingNote}
          </p>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
            <a href={NAP.mapUrl} target="_blank" rel="noopener noreferrer" style={contentLink}>
              {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
              <span className="ac-sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>

        <div style={prose}>
          {intro.map((paragraph) => (
            <p key={paragraph} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              {paragraph}
            </p>
          ))}
        </div>

        <nav aria-label="On this page" style={prose}>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            <TwoLine text="On this page" />
          </h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            {sections.map((section) => (
              <li key={section.id} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)" }}>
                <a href={`#${section.id}`} style={contentLink}>
                  {section.question}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="ac-prelaunch-section" style={prose} aria-labelledby={section.id + "-title"}>
            <h2 id={`${section.id}-title`} style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              <TwoLine text={section.question} />
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
                <LinkedText text={paragraph} linkUrls={linkUrls} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}

export function EducationalGuide(props: EducationalGuideProps) {
  const structuredData = (
    <JsonLd
      data={jsonLd(
        articleSchema({
          headline: props.h1,
          description: props.metaDescription,
          path: props.path,
          datePublished: props.publishedIso,
        }),
        faqSchema(props.faqs),
        breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Injectables", href: "/services/injectables" },
          { label: props.breadcrumb, href: props.path },
        ])
      )}
    />
  );

  const body = (
    <>
      <GuideArticle {...props} />
      {IS_OPEN ? null : <OpeningListSection />}
      <BookSection bookLabel={props.bookLabel} injectablesLabel={props.injectablesLabel} />
    </>
  );

  if (IS_OPEN) {
    return (
      <>
        {structuredData}
        {body}
      </>
    );
  }

  return (
    <PrelaunchFrame>
      {structuredData}
      <main id="main-content" tabIndex={-1}>{body}</main>
    </PrelaunchFrame>
  );
}
