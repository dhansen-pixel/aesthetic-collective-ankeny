"use client";

// FAQAccordion.tsx — accessible expand/collapse FAQ list (ported from sections.jsx).
// First item open by default; visual JSON-LD FAQPage schema is emitted separately.

import { useState } from "react";
import type { FAQ } from "@/lib/site";

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0, border: "1px solid var(--ac-border)" }}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderBottom: i < faqs.length - 1 ? "1px solid var(--ac-border)" : 0 }}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              style={{
                all: "unset",
                cursor: "pointer",
                width: "100%",
                boxSizing: "border-box",
                padding: "22px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ font: "var(--ac-h4)", color: "var(--ac-ink)" }}>{f.q}</span>
              <span
                style={{
                  color: "var(--ac-gold)",
                  fontSize: 22,
                  lineHeight: 1,
                  flex: "none",
                }}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div style={{ padding: "0 26px 24px", font: "var(--ac-body-f)", color: "var(--ac-body)", maxWidth: 760 }}>
                {f.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
