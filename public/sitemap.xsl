<?xml version="1.0" encoding="UTF-8"?>
<!--
  sitemap.xsl — human-friendly rendering of /sitemap.xml in a browser.
  Referenced by the sitemap's <?xml-stylesheet?> instruction. Search engines
  ignore this and read the raw XML; this is purely for people who open the file.
  XSLT 1.0 so it runs in browsers. Brand colors mirror tokens.css.
-->
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>Aesthetic Collective — XML Sitemap</title>
        <style>
          :root {
            --ink: #33342F; --tan: #BA9A87; --tan-deep: #A8826D;
            --cream: #F6F2E9; --border: #EAE6E7; --body: #6B6668;
            --surface-2: #F4F4F1; --white: #fff;
          }
          * { box-sizing: border-box; }
          body {
            margin: 0; background: var(--cream); color: var(--ink);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
            font-size: 15px; line-height: 1.55; -webkit-font-smoothing: antialiased;
          }
          .wrap { max-width: 1040px; margin: 0 auto; padding: 48px 24px 80px; }
          header { border-bottom: 1px solid var(--border); padding-bottom: 24px; margin-bottom: 28px; }
          .eyebrow {
            text-transform: uppercase; letter-spacing: 0.16em; font-size: 12px;
            font-weight: 600; color: var(--tan-deep); margin: 0 0 10px;
          }
          h1 { margin: 0 0 8px; font-size: 30px; font-weight: 300; letter-spacing: -0.4px; }
          .sub { margin: 0; color: var(--body); font-size: 15px; }
          .count { font-weight: 600; color: var(--ink); }
          table { width: 100%; border-collapse: collapse; background: var(--white);
            border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
          thead th {
            text-align: left; font-size: 11px; text-transform: uppercase;
            letter-spacing: 0.1em; color: var(--body); font-weight: 600;
            background: var(--surface-2); padding: 12px 16px; border-bottom: 1px solid var(--border);
          }
          th.num, td.num { text-align: right; white-space: nowrap; }
          tbody td { padding: 11px 16px; border-bottom: 1px solid var(--border); vertical-align: middle; }
          tbody tr:last-child td { border-bottom: 0; }
          tbody tr:hover { background: #FBF9F4; }
          a { color: var(--tan-deep); text-decoration: none; word-break: break-all; }
          a:hover { color: var(--ink); text-decoration: underline; }
          .path { color: var(--body); font-size: 12px; }
          .badge {
            display: inline-block; font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
            padding: 3px 9px; border-radius: 999px; background: var(--cream);
            border: 1px solid var(--border); color: var(--body); text-transform: capitalize;
          }
          .pri { font-variant-numeric: tabular-nums; color: var(--ink); font-weight: 600; }
          .bar { display: inline-block; height: 6px; border-radius: 3px; background: var(--tan);
            vertical-align: middle; margin-left: 8px; }
          footer { margin-top: 24px; color: var(--body); font-size: 12.5px; }
          footer code { background: var(--white); border: 1px solid var(--border);
            padding: 1px 6px; border-radius: 5px; font-size: 12px; }
          @media (max-width: 640px) {
            .wrap { padding: 28px 14px 56px; }
            th.cf, td.cf { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <header>
            <p class="eyebrow">Aesthetic Collective · West Des Moines, IA</p>
            <h1>XML Sitemap</h1>
            <p class="sub">
              <span class="count"><xsl:value-of select="count(s:urlset/s:url)"/></span>
              pages listed for search engines. This page is a friendly view of
              the machine-readable sitemap.
            </p>
          </header>

          <table>
            <thead>
              <tr>
                <th class="num">#</th>
                <th>URL</th>
                <th class="cf">Frequency</th>
                <th class="num">Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td class="num"><xsl:value-of select="position()"/></td>
                  <td>
                    <a href="{s:loc}"><xsl:value-of select="s:loc"/></a>
                  </td>
                  <td class="cf">
                    <span class="badge"><xsl:value-of select="s:changefreq"/></span>
                  </td>
                  <td class="num">
                    <span class="pri"><xsl:value-of select="s:priority"/></span>
                    <span class="bar">
                      <xsl:attribute name="style">
                        width: <xsl:value-of select="number(s:priority) * 40"/>px;
                      </xsl:attribute>
                    </span>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <footer>
            Raw XML lives at <code>/sitemap.xml</code> — submit that URL in Google
            Search Console. Priorities and change frequencies are hints for crawlers.
          </footer>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
