import { Btn, Eyebrow } from "@/components/ui";
import { NAP } from "@/lib/site";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 22,
        padding: "var(--ac-space-7) var(--ac-gutter)",
        background: "var(--ac-cream)",
      }}
    >
      <Eyebrow>404</Eyebrow>
      <h1 style={{ font: "var(--ac-h1)", color: "var(--ac-ink)", margin: 0 }}>Page not found</h1>
      <p style={{ font: "var(--ac-lead)", color: "var(--ac-body)", margin: 0, maxWidth: 520 }}>
        The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back to caring for
        your skin.
      </p>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <Btn variant="primary" href="/">Back Home</Btn>
        <Btn variant="outline" href="/services">Browse Treatments</Btn>
        <Btn variant="text" href={`tel:${NAP.phoneRaw}`} external>Call {NAP.phone}</Btn>
      </div>
    </section>
  );
}
