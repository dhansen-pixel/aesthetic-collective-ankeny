"use client";

// BookButton.tsx — the "Book" CTA (same ac-btn classes as the shared <Btn>).
//
// Ankeny: there is no Ankeny booking link yet. Until LAUNCH.bookingUrl is set
// in src/lib/site-config.ts, every Book button renders a clearly marked TODO
// (and points nowhere real) so it can't send people to another location's
// calendar by mistake. Once set, it opens that URL.

import type { CSSProperties, ReactNode } from "react";
import { LAUNCH, todo } from "@/lib/site-config";

type BookVariant = "primary" | "secondary" | "outline" | "outline-light";

export function BookButton({
  children,
  variant = "primary",
  style,
}: {
  children: ReactNode;
  variant?: BookVariant;
  style?: CSSProperties;
}) {
  if (!LAUNCH.bookingUrl) {
    return (
      <a
        className={`ac-btn ac-btn--${variant}`}
        href="#todo-booking"
        data-todo="booking-url"
        title="TODO: set LAUNCH.bookingUrl in src/lib/site-config.ts"
        style={{ cursor: "not-allowed", ...style }}
        onClick={(e) => e.preventDefault()}
      >
        {todo("booking link")}
      </a>
    );
  }
  return (
    <a
      className={`ac-btn ac-btn--${variant}`}
      href={LAUNCH.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{ cursor: "pointer", ...style }}
    >
      {children}
      <span className="ac-sr-only"> (opens in a new tab)</span>
    </a>
  );
}
