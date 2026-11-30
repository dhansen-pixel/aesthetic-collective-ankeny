// PayBadges.tsx — Cherry + Affirm + Klarna financing badges.
// Each logo renders inside a white rounded chip so the dark Cherry/Affirm
// wordmarks stay legible on any surface and all badges read as a matched set.
// Logos are delivered via the Cloudinary c_limit loader (aspect preserved,
// never cropped).

import { CldImage } from "./CldImage";
import { PAYMENT } from "@/lib/cloudinary";

type Size = "sm" | "md";

// Content (logo) height inside each chip, by size. Chip padding is added around it.
const LOGO_H: Record<Size, number> = { sm: 18, md: 24 };
const PAD: Record<Size, number> = { sm: 6, md: 8 };

function Chip({ logo, name, size }: { logo: { id: string; w: number; h: number }; name: string; size: Size }) {
  const h = LOGO_H[size];
  const w = Math.round((logo.w / logo.h) * h); // preserve aspect ratio
  const pad = PAD[size];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        borderRadius: 8,
        padding: `${pad}px ${pad + 2}px`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
        lineHeight: 0,
      }}
    >
      <CldImage
        publicId={logo.id}
        alt={`${name} financing logo`}
        width={w}
        height={h}
        style={{ height: h, width: "auto", display: "block" }}
      />
    </span>
  );
}

/**
 * Cherry + Affirm + Klarna badges with an optional lead-in label.
 * @param size    "sm" (footer / inline) or "md" (CTA blocks / financing).
 * @param label   optional lead-in text (e.g. "Flexible financing:"). Pass "" to hide.
 * @param align   flex justification of the row.
 * @param labelColor  override the label color (e.g. light on dark footer).
 * @param cherry  set false to show only the BNPL pair (Affirm + Klarna), e.g.
 *                in the financing page's dedicated Affirm/Klarna section.
 */
export function PayBadges({
  size = "sm",
  label = "Buy now, pay later with",
  align = "flex-start",
  labelColor = "var(--ac-muted)",
  cherry = true,
}: {
  size?: Size;
  label?: string;
  align?: "flex-start" | "center" | "flex-end";
  labelColor?: string;
  cherry?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={
        cherry
          ? "Financing options: Cherry, Affirm and Klarna"
          : "Buy now, pay later options: Affirm and Klarna"
      }
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: align,
        flexWrap: "wrap",
        gap: size === "sm" ? 10 : 12,
      }}
    >
      {label ? (
        <span
          style={{
            font: "var(--ac-meta)",
            letterSpacing: "0.5px",
            color: labelColor,
          }}
        >
          {label}
        </span>
      ) : null}
      {cherry && <Chip logo={PAYMENT.cherry} name="Cherry" size={size} />}
      <Chip logo={PAYMENT.affirm} name="Affirm" size={size} />
      <Chip logo={PAYMENT.klarna} name="Klarna" size={size} />
    </div>
  );
}
