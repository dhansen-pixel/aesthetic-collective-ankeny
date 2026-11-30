// GoogleTagManager.tsx — loads the GTM container (client-side) via next/script.
// Ankeny: renders nothing until LAUNCH.gtmId is set in site-config.ts (the West
// Des Moines container is deliberately not reused, so its analytics stay clean).

import Script from "next/script";
import { LAUNCH } from "@/lib/site-config";

export const GTM_ID = LAUNCH.gtmId;

export function GoogleTagManager() {
  if (!GTM_ID) return null;
  return (
    <Script
      id="gtm-base"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}
