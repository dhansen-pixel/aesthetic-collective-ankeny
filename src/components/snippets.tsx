// snippets.tsx — small shared pieces: ServiceChips, ServiceCard, JsonLd.

import Link from "next/link";
import { SERVICES, type Service } from "@/lib/site";
import { CldCover } from "./CldImage";

/** Inline JSON-LD <script> for a page's structured data. */
export function JsonLd({ data }: { data: string }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
  );
}

/** Quick-link chips to popular treatments (location / WDM pages). */
export function ServiceChips({ limit = 12 }: { limit?: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {SERVICES.slice(0, limit).map((s) => (
        <Link key={s.slug} href={`/services/${s.cat}/${s.slug}`} className="ac-chip">
          {s.name}
        </Link>
      ))}
    </div>
  );
}

/** Service card used on hub + category grids. `blurb` overrides the default
 *  tagline (the hub and category pages each carry their own card copy). */
export function ServiceCard({ s, blurb }: { s: Service; blurb?: string }) {
  return (
    <Link
      href={`/services/${s.cat}/${s.slug}`}
      className="ac-card ac-hover-card"
      style={{ overflow: "hidden", display: "flex", flexDirection: "column", textDecoration: "none" }}
    >
      <div className="ac-photo-slot" style={{ position: "relative", height: 200, overflow: "hidden" }}>
        <CldCover publicId={s.img} alt={s.name} sizes="(max-width: 700px) 100vw, 340px" />
      </div>
      <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <h3 style={{ font: "300 22px/1.2 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>{s.name}</h3>
        <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0, flex: 1 }}>{blurb ?? s.tagline}</p>
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginTop: 4 }}>
          <span
            style={{
              font: "700 12px/1 var(--ac-font)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "var(--ac-navy)",
            }}
          >
            Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
