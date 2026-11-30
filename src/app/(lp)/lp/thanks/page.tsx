import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { NAP } from "@/lib/site";

// /lp/thanks — post-submit "thank you" page for landing-page lead forms. Its sole
// job is to be the redirect/success destination Tally sends users to, so form
// conversions can be tracked (a pageview / GTM event on this URL = a conversion).
// Standalone by design: no main-site header/footer/nav (SiteChrome omits chrome
// for /lp/*), and noindex so it never shows up in search.

export const metadata: Metadata = {
  // absolute so the root layout's "%s | Aesthetic Collective" template doesn't
  // append the brand a second time.
  title: { absolute: "Thank You | Aesthetic Collective" },
  description: "Your request has been received. We'll be in touch soon.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/lp/thanks" },
};

export default function ThanksPage() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        background: "var(--ac-ink)",
        color: "#fff",
        padding: "48px var(--ac-gutter)",
      }}
    >
      <Image
        src="/brand/logo-ac-blush.svg"
        alt="Aesthetic Collective"
        width={64}
        height={56}
        style={{ height: 56, width: "auto", marginBottom: 36 }}
        priority
        unoptimized
      />

      <span
        aria-hidden
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 72,
          height: 72,
          borderRadius: "50%",
          border: "2px solid var(--ac-gold)",
          marginBottom: 28,
        }}
      >
        <Check size={34} color="var(--ac-blush)" strokeWidth={2.2} />
      </span>

      <div
        style={{
          font: "600 13px/1 var(--ac-font)",
          letterSpacing: "3px",
          textTransform: "uppercase",
          color: "var(--ac-gold)",
          marginBottom: 16,
        }}
      >
        Request Received
      </div>

      <h1 style={{ font: "var(--ac-h1)", color: "#fff", margin: "0 0 16px" }}>
        Thank you
      </h1>

      <p
        style={{
          font: "var(--ac-lead)",
          color: "rgba(255,255,255,0.82)",
          margin: "0 0 36px",
          maxWidth: 520,
        }}
      >
        We&apos;ve received your request and will be in touch soon.
      </p>

      <a
        href={`tel:${NAP.phoneRaw}`}
        className="ac-btn ac-btn--outline-light"
        style={{ borderColor: "#fff", color: "#fff" }}
      >
        Or call {NAP.phone}
      </a>
    </section>
  );
}
