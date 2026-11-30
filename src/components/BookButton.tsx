"use client";

// BookButton.tsx — a Book CTA that opens the Boulevard self-booking overlay.
// Visually identical to the shared <Btn> (same ac-btn classes). On click it
// calls blvd.openBookingWidget(); if the overlay script hasn't loaded yet, it
// falls back to the /book page (which itself auto-opens the overlay).

import { useRouter } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";

type BookVariant = "primary" | "secondary" | "outline" | "outline-light";

export function openBoulevard(): boolean {
  const w = window as unknown as { blvd?: { openBookingWidget?: () => void } };
  if (typeof w.blvd?.openBookingWidget === "function") {
    w.blvd.openBookingWidget();
    return true;
  }
  return false;
}

export function BookButton({
  children,
  variant = "primary",
  style,
}: {
  children: ReactNode;
  variant?: BookVariant;
  style?: CSSProperties;
}) {
  const router = useRouter();
  return (
    <a
      className={`ac-btn ac-btn--${variant}`}
      href="/book"
      style={{ cursor: "pointer", ...style }}
      onClick={(e) => {
        // Open the overlay in place; only navigate to /book if it isn't ready.
        if (openBoulevard()) {
          e.preventDefault();
        } else {
          e.preventDefault();
          router.push("/book");
        }
      }}
    >
      {children}
    </a>
  );
}
