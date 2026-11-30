"use client";

// BoulevardScript.tsx — loads the Boulevard self-booking overlay site-wide.
// After the injector loads, calls blvd.init() so any Book button can open the
// overlay via blvd.openBookingWidget(). Loaded once from the root layout.

import Script from "next/script";

const BUSINESS_ID = "f50eb2a9-392b-4333-8d8d-c11896b8c6c2";
const GA_MEASUREMENT_ID = "G-W49NF1X4DL";

export function BoulevardScript() {
  return (
    <Script
      id="blvd-injector"
      src="https://static.joinboulevard.com/injector.min.js"
      strategy="lazyOnload"
      onLoad={() => {
        const w = window as unknown as {
          blvd?: { init: (cfg: { businessId: string; gaMeasurementId: string }) => void };
        };
        try {
          w.blvd?.init({ businessId: BUSINESS_ID, gaMeasurementId: GA_MEASUREMENT_ID });
        } catch {
          /* overlay unavailable — Book buttons fall back to the /book page */
        }
      }}
    />
  );
}
