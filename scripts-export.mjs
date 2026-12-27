/**
 * Post-export step: the pieces a plain static host needs that Next's export
 * cannot produce on its own.
 *
 *   out/index.html   meta refresh to /ar (no server redirect available)
 *   out/404.html     a small bilingual not-found page
 *   out/_redirects   Netlify rule so "/" goes to /ar before HTML loads
 */
import { writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
if (!existsSync(out)) {
  console.error("No out/ directory - run the export first.");
  process.exit(1);
}

const index = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Rafada</title>
    <meta http-equiv="refresh" content="0; url=/ar/" />
    <link rel="canonical" href="/ar/" />
    <link rel="alternate" hreflang="ar" href="/ar/" />
    <link rel="alternate" hreflang="en" href="/en/" />
    <link rel="alternate" hreflang="x-default" href="/ar/" />
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 2rem; text-align: center">
    <p>Redirecting to Arabic / جارٍ التحويل…</p>
    <p><a href="/ar/">العربية</a> · <a href="/en/">English</a></p>
  </body>
</html>
`;

const notFound = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>404</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 2rem; text-align: center">
    <p style="font-size: 3rem; margin: 0">404</p>
    <p>هذه الصفحة غير موجودة · Page not found</p>
    <p><a href="/ar/">العربية</a> · <a href="/en/">English</a></p>
  </body>
</html>
`;

writeFileSync(join(out, "index.html"), index);
writeFileSync(join(out, "404.html"), notFound);
writeFileSync(join(out, "_redirects"), "/   /ar/   302\n");
console.log("Static extras written: index.html, 404.html, _redirects");
