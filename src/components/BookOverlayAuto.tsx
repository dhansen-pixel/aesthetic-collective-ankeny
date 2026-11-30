"use client";

// BookOverlayAuto.tsx — auto-opens the Boulevard booking overlay when the /book
// page loads. Retries briefly in case the injector is still loading. Also renders
// an "Open Booking" button so it's reachable if auto-open is blocked.

import { useEffect, useState } from "react";
import { openBoulevard } from "./BookButton";

export function BookOverlayAuto() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    let tries = 0;
    const t = setInterval(() => {
      tries += 1;
      if (openBoulevard()) {
        setOpened(true);
        clearInterval(t);
      } else if (tries > 40) {
        clearInterval(t); // ~10s — give up auto-open, keep the manual button
      }
    }, 250);
    return () => clearInterval(t);
  }, []);

  return (
    <button
      type="button"
      className="ac-btn ac-btn--primary"
      onClick={() => openBoulevard()}
      style={{ border: 0 }}
    >
      {opened ? "Reopen Booking" : "Open Booking"}
    </button>
  );
}
