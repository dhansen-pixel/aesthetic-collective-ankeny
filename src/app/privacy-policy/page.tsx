import type { Metadata } from "next";
import { Eyebrow, Rule } from "@/components/ui";
import { JsonLd } from "@/components/snippets";
import { Breadcrumbs } from "@/components/sections";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${NAP.name} collects, uses and protects your information.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: false },
};

const SECTIONS: { h: string; p: string }[] = [
  {
    h: "Information we collect",
    p: "When you contact us, request an appointment, or book a consultation, we may collect your name, email address, phone number, and any details you choose to share about your treatment interests. We also collect standard analytics data (such as pages visited) to improve our website.",
  },
  {
    h: "How we use your information",
    p: "We use your information to respond to inquiries, schedule and confirm appointments, provide and improve our services, and—only with your consent—send you occasional updates or offers. We do not sell your personal information.",
  },
  {
    h: "Protected health information",
    p: "As a medical practice, any protected health information you share with us is handled in accordance with applicable healthcare privacy laws, including HIPAA. Clinical records are kept confidential and used only for your care.",
  },
  {
    h: "Cookies & analytics",
    p: "Our site uses cookies and analytics tools to understand how visitors use the site and to improve your experience. You can control cookies through your browser settings.",
  },
  {
    h: "Your choices",
    p: "You may opt out of marketing communications at any time, and you may request access to, correction of, or deletion of your personal information by contacting us.",
  },
  {
    h: "Contact us",
    p: `If you have questions about this policy or your information, contact us at ${NAP.email} or ${NAP.phone}, or write to us at ${NAP.street}, ${NAP.city}, ${NAP.state} ${NAP.zip}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy-policy" },
          ])
        )}
      />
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
        <div style={{ marginBottom: 6 }}>
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        </div>
        <Eyebrow>Legal</Eyebrow>
        <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>Privacy Policy</h1>
        <Rule />
        <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
          Aesthetic Collective respects your privacy. This policy explains what information we collect, how we
          use it, and the choices you have. By using our website, you agree to the practices described here.
        </p>
        {SECTIONS.map((s) => (
          <div key={s.h} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
            <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>{s.h}</h2>
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>{s.p}</p>
          </div>
        ))}
        <p style={{ font: "var(--ac-meta)", color: "var(--ac-muted)", margin: "16px 0 0" }}>
          Last updated: June 2026.
        </p>
      </section>
    </>
  );
}
