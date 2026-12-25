// ui.tsx — Aesthetic Collective primitives (ported from the design's ui.jsx).
// Server-renderable building blocks: Btn, Tag, Eyebrow, Rule, Stars, SectionTitle.

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { type LucideIcon } from "lucide-react";

type BtnVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-light"
  | "text";

export function Btn({
  variant = "primary",
  children,
  href,
  external,
  style,
}: {
  variant?: BtnVariant;
  children: ReactNode;
  href: string;
  external?: boolean;
  style?: CSSProperties;
}) {
  const cls = `ac-btn ac-btn--${variant}`;
  if (external) {
    return (
      <a className={cls} href={href} style={style} target="_blank" rel="noopener noreferrer">
        {children}
        {href.startsWith("http") && <span className="ac-sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link className={cls} href={href} style={style}>
      {children}
    </Link>
  );
}

/** Roman line, then italic line. Splits at the first sentence boundary.
 *  A single sentence is returned unchanged — no new copy, no inserted periods. */
export function TwoLine({ text }: { text: string }) {
  const match = text.match(/^(.+?[.?!])\s+(.+)$/);
  if (!match) return text;
  return (
    <>
      {match[1]}
      <br />
      <em>{match[2]}</em>
    </>
  );
}

export function Eyebrow({
  children,
  color = "var(--ac-tan-text)",
  style,
}: {
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <div className="ac-eyebrow" style={{ color, ...style }}>
      {children}
    </div>
  );
}

export function Rule({
  color = "var(--ac-gold)",
  width = 60,
  style,
}: {
  color?: string;
  width?: number;
  style?: CSSProperties;
}) {
  return (
    <hr className="ac-rule" style={{ width, background: color, margin: 0, ...style }} />
  );
}

export function Tag({
  tone = "",
  children,
  style,
}: {
  tone?: "" | "blush" | "navy";
  children: ReactNode;
  style?: CSSProperties;
}) {
  const cls = tone ? `ac-tag ac-tag--${tone}` : "ac-tag";
  return (
    <span className={cls} style={style}>
      {children}
    </span>
  );
}

export function Stars({ n = 5, size = 16 }: { n?: number; size?: number }) {
  return (
    <span
      aria-label={`${n} out of 5 stars`}
      style={{ color: "var(--ac-gold)", letterSpacing: 3, fontSize: size, lineHeight: 1 }}
    >
      {"★".repeat(n)}
    </span>
  );
}

/** Icon wrapper — pass a Lucide component for consistent stroke styling. */
export function Icon({
  as: Comp,
  size = 20,
  color = "currentColor",
  stroke = 1.6,
  style,
}: {
  as: LucideIcon;
  size?: number;
  color?: string;
  stroke?: number;
  style?: CSSProperties;
}) {
  return (
    <Comp
      size={size}
      color={color}
      strokeWidth={stroke}
      style={{ display: "inline-flex", flex: "none", ...style }}
      aria-hidden
    />
  );
}

/** Eyebrow + heading + rule cluster used by many sections. */
export function SectionTitle({
  kicker,
  title,
  kickerColor,
  titleColor = "var(--ac-ink)",
  align = "left",
  caps: _caps,
  max,
}: {
  kicker?: string;
  title: string;
  kickerColor?: string;
  titleColor?: string;
  align?: "left" | "center";
  caps?: boolean;
  max?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 18,
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        maxWidth: max,
        ...(align === "center" ? { marginLeft: "auto", marginRight: "auto" } : {}),
      }}
    >
      {kicker && <Eyebrow color={kickerColor}>{kicker}</Eyebrow>}
      <h2
        style={{
          font: "var(--ac-h2)",
          color: titleColor,
          margin: 0,
          textTransform: "none",
          letterSpacing: 0,
        }}
      >
        <TwoLine text={title} />
      </h2>
      <Rule style={align === "center" ? { marginLeft: "auto", marginRight: "auto" } : undefined} />
    </div>
  );
}
