import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { JsonLd } from "@/components/snippets";
import { BookOverlayAuto } from "@/components/BookOverlayAuto";
import { CldCover } from "@/components/CldImage";
import { INTERIOR } from "@/lib/cloudinary";
import { NAP } from "@/lib/site";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: `Book your complimentary consultation at ${NAP.name} in West Des Moines. Botox, fillers, laser & wellness.`,
  alternates: { canonical: "/book" },
  openGraph: {
    title: `Book a Consultation | ${NAP.name}`,
    description: "Book your complimentary consultation in West Des Moines. We'll build a personalized plan around your goals.",
    url: "/book",
  },
};

export default function BookPage() {
  return (
    <div style={{ background: "var(--ac-cream)", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
      <JsonLd
        data={jsonLd(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Book", href: "/book" },
          ])
        )}
      />
      <div
        className="ac-book-split"
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          boxShadow: "var(--ac-shadow-card)",
        }}
      >
        <div
          style={{
            position: "relative",
            padding: 56,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 16,
            color: "#fff",
            minHeight: 580,
            overflow: "hidden",
          }}
        >
          <CldCover publicId={INTERIOR.room1} alt="Aesthetic Collective treatment suite" sizes="(max-width: 900px) 100vw, 590px" />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(rgba(51,52,47,.4),rgba(51,52,47,.66))",
            }}
          />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16 }}>
            <Image
              src="/brand/logo-ac-blush.svg"
              alt="Aesthetic Collective"
              width={56}
              height={48}
              style={{ height: 56, width: "auto", marginBottom: 12 }}
              unoptimized
            />
            <h1 style={{ font: "var(--ac-h2)", color: "#fff", margin: 0 }}>
              Book your complimentary consultation
            </h1>
            <p style={{ font: "var(--ac-body-f)", color: "rgba(255,255,255,.9)", margin: 0, maxWidth: 360 }}>
              Choose your treatment, provider and time in our secure booking system — it opens right here on
              this page.
            </p>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8, font: "var(--ac-small)" }}>
              <Phone size={16} color="var(--ac-blush)" />
              <a href={`tel:${NAP.phoneRaw}`} style={{ color: "var(--ac-blush)", textDecoration: "none" }}>
                {NAP.phone}
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 20,
            padding: 56,
          }}
        >
          <div
            style={{
              font: "700 13px/1 var(--ac-font)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "var(--ac-gold)",
            }}
          >
            Online Booking
          </div>
          <h2 style={{ font: "var(--ac-h3)", color: "var(--ac-ink)", margin: 0 }}>
            Your booking is opening…
          </h2>
          <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0, maxWidth: 340 }}>
            Our scheduling window should appear automatically. If it doesn&apos;t, tap below — or call us at{" "}
            {NAP.phone}.
          </p>
          <BookOverlayAuto />
        </div>
      </div>
    </div>
  );
}
