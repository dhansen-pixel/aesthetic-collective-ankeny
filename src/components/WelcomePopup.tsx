"use client";

// WelcomePopup.tsx — first-visit lead-capture modal. Shows once per visitor
// (localStorage), after a short delay. The form is the WDM "$100 Gift Voucher"
// Tally form (Pd4L0P) embedded via TallyEmbed — it carries its own branded
// header (offer heading + copy) and submits to Tally with lead attribution
// (source=welcome_popup + UTM/kw/page_url/referrer). Replaced the old Go
// HighLevel iframe (2026-06-23).

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { TallyEmbed } from "./TallyEmbed";

const STORAGE_KEY = "ac_welcome_popup_seen_v1";
// Delay opening the popup until the page has settled: this keeps the Tally embed
// (~360 KB of third-party JS, loaded only when the popup mounts) out of the
// initial load / LCP window, and is less intrusive UX.
const SHOW_DELAY_MS = 4000;

export function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  // First-visit gate + delayed open.
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const t = setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  // Esc to close + lock scroll + focus the close button when open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="New patient $100 gift voucher offer"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="ac-welcome-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(41, 42, 38, 0.6)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <div className="ac-welcome-card" style={{ background: "#fff" }}>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={close}
          className="ac-welcome-close"
        >
          <X size={20} />
        </button>

        {/* The Tally form carries its own branded $100-voucher header + copy. */}
        <div className="ac-welcome-formwrap" style={{ background: "#fff" }}>
          <TallyEmbed
            formId="Pd4L0P"
            defaultSource="welcome_popup"
            title="Claim your $100 gift voucher – Aesthetic Collective"
            initialHeight={620}
          />
        </div>
      </div>
    </div>
  );
}
