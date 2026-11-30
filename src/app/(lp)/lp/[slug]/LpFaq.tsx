"use client";

// LpFaq — accordion for the PPC landing page. Self-contained (no site imports).

import { useState } from "react";

export type LpFaqItem = { q: string; a: string };

export function LpFaq({ items }: { items: LpFaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ borderTop: "1px solid var(--ac-border)" }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} style={{ borderBottom: "1px solid var(--ac-border)" }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                textAlign: "left",
                background: "none",
                border: 0,
                cursor: "pointer",
                padding: "24px 4px",
                fontFamily: "var(--ac-font)",
              }}
            >
              <span style={{ fontWeight: 600, fontSize: "clamp(16px, 2vw, 18px)", color: "var(--ac-ink)" }}>
                {item.q}
              </span>
              <span style={{ flex: "none", color: "var(--ac-gold)", fontSize: 22, fontWeight: 300, lineHeight: 1 }}>
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {isOpen && (
              <p style={{ fontWeight: 400, fontSize: 16, lineHeight: 1.65, color: "var(--ac-body)", margin: 0, padding: "0 40px 26px 4px" }}>
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
