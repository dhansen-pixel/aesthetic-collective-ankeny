// ComingSoon.tsx — the whole site while SITE_STATUS = "coming-soon".
//
// Deliberately simple: brand mark, "Coming Soon to Ankeny", the opening window,
// the address + an embedded map, and — instead of a booking button — a link to
// the West Des Moines site so people can book there in the meantime (WDM's
// existing contact methods only; no new forms). Built entirely from the shared
// design tokens/components so it matches the main site exactly.

import Image from "next/image";
import { AtSign, MapPin, Phone } from "lucide-react";
import { Btn, Eyebrow, Rule } from "./ui";
import { MapEmbed } from "./MapEmbed";
import { NAP } from "@/lib/site";
import { LAUNCH, OPENING, WDM } from "@/lib/site-config";

export function ComingSoon() {
  return (
    <main>
      <section style={{ background: "var(--ac-ink)", color: "#fff" }}>
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "72px var(--ac-gutter) 64px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <Image
            src="/brand/logo-ac-blush.svg"
            alt="Aesthetic Collective"
            width={64}
            height={55}
            style={{ height: 64, width: "auto" }}
            priority
            unoptimized
          />
          <Eyebrow color="var(--ac-blush)">Opening {OPENING}</Eyebrow>
          <h1 style={{ font: "var(--ac-h1)", color: "#fff", margin: 0 }}>Coming Soon to Ankeny</h1>
          <Rule style={{ margin: "0 auto" }} />
          <p style={{ font: "var(--ac-lead)", color: "rgba(255,255,255,.85)", margin: 0, maxWidth: 620 }}>
            Aesthetic Collective is opening its third location in Ankeny, Iowa — {OPENING}.
          </p>
          <a
            href={NAP.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              gap: 10,
              alignItems: "center",
              font: "var(--ac-body-f)",
              color: "var(--ac-cream-2)",
              textDecoration: "none",
            }}
          >
            <MapPin size={18} color="var(--ac-blush)" strokeWidth={1.8} style={{ flex: "none" }} />
            <span>
              {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}
            </span>
          </a>
          {LAUNCH.instagram && (
            <a
              href={LAUNCH.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                gap: 8,
                alignItems: "center",
                font: "var(--ac-small)",
                color: "var(--ac-blush)",
                textDecoration: "none",
                letterSpacing: ".5px",
              }}
            >
              <AtSign size={16} strokeWidth={1.8} style={{ flex: "none" }} />
              Follow @aestheticcollectiveankeny
            </a>
          )}
        </div>
      </section>

      <section style={{ background: "var(--ac-cream)" }}>
        <div
          className="ac-split"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "var(--ac-space-7) var(--ac-gutter)",
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow>In the meantime</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              Book at our West Des Moines location
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Until Ankeny opens, you can book with Aesthetic Collective in West Des Moines.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
              <Btn variant="primary" href={WDM.bookUrl} external>
                Book in West Des Moines
              </Btn>
              <a href={`tel:${WDM.phoneRaw}`} className="ac-btn ac-btn--outline">
                <Phone size={16} strokeWidth={1.8} style={{ marginRight: 8 }} />
                {WDM.phone}
              </a>
            </div>
            <a
              href={WDM.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ font: "var(--ac-small)", color: "var(--ac-navy)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              Visit aestheticcollectives.com
            </a>
          </div>
          <div style={{ borderRadius: 4, overflow: "hidden", boxShadow: "var(--ac-shadow-float)" }}>
            <MapEmbed height={340} />
          </div>
        </div>
      </section>

      <footer
        style={{
          background: "var(--ac-ink)",
          color: "rgba(255,255,255,0.45)",
          font: "var(--ac-small)",
          textAlign: "center",
          padding: "26px var(--ac-gutter)",
        }}
      >
        © 2026 Aesthetic Collective · Ankeny, IA
      </footer>
    </main>
  );
}
