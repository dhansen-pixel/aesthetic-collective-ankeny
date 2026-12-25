// SiteChrome.tsx — the open site's header + footer around page content.
// (Ankeny: no Boulevard script or welcome popup — those are wired to the
// West Des Moines booking/lead accounts. The Coming Soon page renders its own
// minimal chrome; see src/app/layout.tsx.)

import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
