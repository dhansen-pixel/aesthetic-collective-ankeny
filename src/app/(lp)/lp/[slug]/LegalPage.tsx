import { NAP } from "@/lib/site";

// Shared, self-contained legal page for PPC landing pages. Lives inside the (lp)
// group so it inherits the isolated layout (no main-site nav/links). Only links
// back to its own landing page — never to the main website.

export function LegalPage({
  kind,
  backHref,
  offerTerms,
}: {
  kind: "privacy" | "terms";
  backHref: string;
  /** The landing page's offer fine print, rendered in the promo-offer section. */
  offerTerms?: string;
}) {
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Use";
  const sections =
    kind === "privacy"
      ? [
          {
            h: "Information we collect",
            p: "When you take the on-page quiz, submit the consultation request form, or call us, we may collect your name, phone number, email address, your quiz answers, and the treatment interest you select. We also collect standard analytics data (such as the ad and pages you interacted with) to measure and improve our campaigns.",
          },
          {
            h: "How we use your information",
            p: "We use your information solely to respond to your consultation request, schedule and confirm appointments, and — only with your consent — send you occasional updates or offers. We do not sell your personal information.",
          },
          {
            h: "Protected health information",
            p: "As a medical practice, any protected health information you share is handled in accordance with applicable healthcare privacy laws, including HIPAA. Clinical records are kept confidential and used only for your care.",
          },
          {
            h: "Messaging consent",
            p: "By taking the quiz or submitting the form, you agree to be contacted about your request by phone, text (SMS), or email — including a personalized treatment recommendation from a provider. Consent to receive texts is not a condition of any purchase. Standard message and data rates may apply, message frequency varies, and you can reply STOP to opt out of texts or unsubscribe from marketing at any time.",
          },
          {
            h: "Your choices",
            p: `You may request access to, correction of, or deletion of your personal information, or opt out of marketing, by contacting us at ${NAP.email} or ${NAP.phone}.`,
          },
        ]
      : [
          {
            h: "Use of this page",
            p: "This page is an advertisement for aesthetic services offered by Aesthetic Collective in West Des Moines, IA. It is provided for general informational purposes only and does not constitute medical advice or create a provider–patient relationship.",
          },
          {
            h: "No guaranteed results",
            p: "Aesthetic treatments are not appropriate for everyone, and individual experiences vary. Results are not guaranteed. A consultation is required to determine whether a treatment is right for you, and potential risks and side effects will be reviewed during your visit.",
          },
          {
            h: "Trademarks",
            p: "Botox® and any other product names are registered trademarks of their respective manufacturers. Aesthetic Collective is an independent practice and is not affiliated with, sponsored by, or endorsed by any product manufacturer.",
          },
          {
            h: "The form is not a diagnosis",
            p: "The on-page form or quiz collects your preferences so a provider can follow up with a personalized recommendation. It does not perform a medical assessment, is not a diagnosis, and does not replace a consultation. Any treatment plan is determined by your provider at your visit.",
          },
          {
            h: "Scheduling requests only",
            p: "The form on this page is for scheduling requests only and is not for medical emergencies. If you have a medical emergency, call 911.",
          },
          ...(offerTerms
            ? [
                {
                  h: "Promotional offer",
                  p: `${offerTerms} Additional restrictions may apply.`,
                },
              ]
            : []),
          {
            h: "Contact",
            p: `Questions about these terms? Contact us at ${NAP.email} or ${NAP.phone}.`,
          },
        ];

  return (
    <div style={{ fontFamily: "var(--ac-font)", color: "var(--ac-ink)", background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "clamp(40px, 7vw, 88px) clamp(20px, 5vw, 40px)", display: "flex", flexDirection: "column", gap: 22 }}>
        <a href={backHref} className="ac-eyebrow" style={{ color: "var(--ac-gold)" }}>← Back</a>
        <h1 style={{ fontWeight: 300, fontSize: "clamp(30px, 4.4vw, 48px)", color: "var(--ac-ink)", margin: 0 }}>{title}</h1>
        <hr className="ac-rule" />
        {sections.map((s) => (
          <div key={s.h} style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            <h2 style={{ fontWeight: 600, fontSize: 19, color: "var(--ac-ink)", margin: 0 }}>{s.h}</h2>
            <p style={{ fontWeight: 400, fontSize: 16, lineHeight: 1.65, color: "var(--ac-body)", margin: 0 }}>{s.p}</p>
          </div>
        ))}
        <p style={{ fontSize: 12.5, color: "var(--ac-muted)", marginTop: 12 }}>Last updated: October 2026.</p>
      </div>
    </div>
  );
}
