"use client";

// TeamSlider.tsx — on-brand horizontal carousel of the Aesthetic Collective team.
// Sharp corners, charcoal/tan/blush palette, Figtree. Scroll-snap track with
// prev/next controls and keyboard support. Cards show photo, name, credentials,
// role, a short bio, service chips, and an Instagram link when available.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AtSign, ChevronLeft, ChevronRight } from "lucide-react";
import type { TeamMember } from "@/lib/site";
import { cld } from "@/lib/cloudinary";
import { Eyebrow, Rule } from "./ui";

export function TeamSlider({ members }: { members: TeamMember[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-team-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section style={{ background: "var(--ac-cream)" }}>
      <div style={{ maxWidth: 1500, margin: "0 auto", padding: "var(--ac-space-7) var(--ac-gutter)" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 24,
            flexWrap: "wrap",
            marginBottom: 48,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
            <Eyebrow>Meet Our Team</Eyebrow>
            <h2 style={{ font: "var(--ac-h2)", color: "var(--ac-ink)", margin: 0 }}>
              The injectors &amp; providers behind your results
            </h2>
            <Rule />
            <p style={{ font: "var(--ac-body-f)", color: "var(--ac-body)", margin: 0 }}>
              Every treatment at Aesthetic Collective is performed by ICU-trained nurses, nurse practitioners
              and licensed specialists. Get to know the team you can trust.
            </p>
          </div>
          {/* Desktop controls */}
          <div className="ac-team-controls" style={{ display: "flex", gap: 12 }}>
            <SliderButton dir="prev" disabled={!canPrev} onClick={() => scrollByCards(-1)} />
            <SliderButton dir="next" disabled={!canNext} onClick={() => scrollByCards(1)} />
          </div>
        </div>

        <div
          ref={trackRef}
          className="ac-team-track"
          role="list"
          aria-label="Team members"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollByCards(1);
            if (e.key === "ArrowLeft") scrollByCards(-1);
          }}
        >
          {members.map((m) => (
            <TeamCard key={m.slug} m={m} />
          ))}
        </div>

        {/* Mobile controls (below the track) */}
        <div className="ac-team-controls-mobile">
          <SliderButton dir="prev" disabled={!canPrev} onClick={() => scrollByCards(-1)} />
          <SliderButton dir="next" disabled={!canNext} onClick={() => scrollByCards(1)} />
        </div>
      </div>
    </section>
  );
}

function SliderButton({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous team members" : "Next team members"}
      onClick={onClick}
      disabled={disabled}
      className="ac-slider-btn"
    >
      <Icon size={22} strokeWidth={1.8} />
    </button>
  );
}

function TeamCard({ m }: { m: TeamMember }) {
  const src = cld(m.photo, { w: 640, h: 760, crop: "fill", gravity: "face" });
  return (
    <article data-team-card role="listitem" className="ac-team-card">
      <div className="ac-team-photo">
        {/* Plain <img> with an explicit Cloudinary face-cropped URL keeps the
            portrait framed on the subject across the fixed card aspect. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${m.name}, ${m.credentials || m.role} at Aesthetic Collective`} loading="lazy" />
        {m.instagram && (
          <a
            href={m.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${m.name} on Instagram`}
            className="ac-team-ig"
          >
            <AtSign size={18} strokeWidth={1.8} />
          </a>
        )}
      </div>
      <div className="ac-team-body">
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <h3 style={{ font: "300 22px/1.2 var(--ac-font)", color: "var(--ac-ink)", margin: 0 }}>
            <Link href={`/team/${m.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
              {m.name}
            </Link>
            {m.credentials && (
              <span style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-gold)", letterSpacing: ".5px" }}>
                {" "}
                {m.credentials}
              </span>
            )}
          </h3>
          <div
            style={{
              font: "700 11px/1.4 var(--ac-font)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "var(--ac-muted)",
            }}
          >
            {m.role}
          </div>
          {m.note && (
            <div style={{ font: "italic 300 12px/1.4 var(--ac-font)", color: "var(--ac-muted)" }}>
              {m.note}
            </div>
          )}
        </div>
        <p style={{ font: "var(--ac-small)", color: "var(--ac-body)", margin: 0, flex: 1 }}>{m.bio}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {m.tags.map((t) => (
            <span key={t} className="ac-team-chip">
              {t}
            </span>
          ))}
        </div>
        <Link
          href={`/team/${m.slug}`}
          style={{ font: "600 13px/1 var(--ac-font)", color: "var(--ac-gold)", textDecoration: "none", alignSelf: "flex-start" }}
        >
          Meet {m.name.split(" ")[0]} →
        </Link>
      </div>
    </article>
  );
}
