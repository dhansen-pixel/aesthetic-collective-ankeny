"use client";

// CherryWidget.tsx — Cherry's embedded financing widget (payment calculator,
// how-it-works, FAQ) for the /financing page. Client-provided embed code,
// adapted for React: the loader snippet runs once after hydration and mounts
// Cherry's UI into the placeholder divs below. Only the Montserrat family from
// the embed's font link is loaded — it's the only face the widget config uses.

import Script from "next/script";

const CHERRY_INIT = `
(function (w, d, s, o, f, js, fjs) {
    w[o] = w[o] || function () {
        (w[o].q = w[o].q || []).push(arguments);
    };
    (js = d.createElement(s)), (fjs = d.getElementsByTagName(s)[0]);
    js.id = o;
    js.src = f;
    js.async = 1;
    fjs.parentNode.insertBefore(js, fjs);
})(window, document, "script", "_hw", "https://files.withcherry.com/widgets/widget.js");
_hw("init", {
    debug: false,
    variables: {
        slug: 'aesthetic-collective',
        name: "Aesthetic Collective",
        images: [26],
        customLogo: '',
        defaultPurchaseAmount: 750,
        customImage: '',
        imageCategory: 'medspa',
        language: 'en',
    },
    styles: {
        primaryColor: '#ba9a87',
        secondaryColor: '#ba9a8710',
        fontFamily: 'Montserrat',
        headerFontFamily: 'Montserrat',
    }
}, ['hero','calculator','howitworks','faq']);
`;

export function CherryWidget() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- widget-scoped font, financing page only */}
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap"
        rel="stylesheet"
      />
      <Script id="cherry-widget-init" strategy="afterInteractive">
        {CHERRY_INIT}
      </Script>
      <div id="all" />
      <div id="hero" />
      <div id="calculator" />
      <div id="howitworks" />
      <div id="testimony" />
      <div id="faq" />
    </>
  );
}
