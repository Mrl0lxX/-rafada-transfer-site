# Rafada — airport transfer landing site

A production-ready Next.js 16 (App Router) + Tailwind v4 site for a private
transfer operator between Jeddah Airport, Makkah and Madinah. Arabic first,
right-to-left, 16 languages, mobile-first.

```bash
npm install
npm run dev     # http://localhost:3000  (redirects to /ar)
npm run build   # production build
npm start       # serve the build
```

Node 20+. No database, no API keys. The booking form composes a WhatsApp
message, so the site works as a static build on Vercel, Netlify or any Node host.

## Static export (Netlify Drop, no account)

```bash
npm run export     # writes ./out, plus index.html, 404.html and _redirects
```

Drag the **out** folder into https://app.netlify.com/drop. It is plain HTML:
`/ar/index.html`, `/en/index.html`, one directory per language, fonts and the
hero video under `/fonts` and `/media`. The root `index.html` is a meta refresh
to `/ar/` (and `_redirects` does the same on Netlify before HTML loads), so the
site needs no server. Serve it at the domain root; asset paths are absolute.

The normal `npm run build` still produces a server build with a real `/`
redirect for Vercel or a Node host. Both come from the same source.

## Replace before launch

1. **WhatsApp number** — `src/config/brand.ts` → `contact.whatsapp`, digits only
   with country code, no `+` and no leading zero (e.g. `9665XXXXXXXX`). This one
   value drives the header button, the sticky mobile bar, the contact block and
   the booking form. `contact.phone` (same number, `+` form) drives every `tel:`
   link and the printed number.
2. **Phone / email / address / hours / VAT** — same file, `contact`.
3. **Brand** — `brand.name`, `brand.legalName`, `brand.monogram`, or set
   `brand.logo` to a file in `/public` to replace the built-in monogram.
4. **Prices** — `src/config/prices.ts`. Route × vehicle class, in SAR. Each cell
   carries a `source` note. `null` renders a marked placeholder instead of a
   number, so the site never shows an invented price.
5. **Trust signals** — `src/config/brand.ts` → `trust`. Rating, review count,
   licence number, years of service. All empty on purpose: nothing renders until
   you add a verified value.
6. **Testimonials** — `src/config/brand.ts` → `placeholders.showSampleTestimonials`.
   While `true`, review cards are dashed and labelled "sample — replace with a
   real review". Set to `false` after adding real ones (the cards read from
   `dict.reviews`; put each quote in the dictionary for that language, or move
   them into config if you prefer one language for all).
7. **Legal page** — `/ar/legal` text lives in each dictionary under `legal`. It is
   a draft and says so on the page; have a lawyer review it.
8. **Site URL** — set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) so canonical
   links, `sitemap.xml` and social previews point at the real domain.

## Hero video and motion

The hero clip is a placeholder. Replace it with the client's own footage:

- Drop a file in `public/media/` as `hero.mp4` (H.264) and `hero.webm` (VP9), plus
  a `poster.jpg` frame. Keep the loop 8-12 s and under about 3 MB; the shipped
  clip is 333 KB (mp4) / 381 KB (webm) at 1280x720.
- Credit and licence for the shipped clip: "Drone Shot of the Highway at Night",
  Pexels video 4062948, https://www.pexels.com/video/drone-shot-of-the-highway-at-night-4062948/
  — Pexels License, free for commercial use, no attribution required. It was
  downloaded (not hotlinked), trimmed to 10 s and re-encoded for the web.
- The video never autoplays for prefers-reduced-motion, Save-Data, or a 2g/3g
  connection: those visitors get the poster image instead.
- Motion is transform/opacity only, no animation library: scroll reveals
  (Reveal), a hero parallax (HeroVideo), animated counters (Counter) and two
  snap carousels (Carousel). All of it switches off with reduced motion.

## Where things are

```
src/config/brand.ts        brand, contacts, trust signals, placeholder flags
src/config/prices.ts       every price, keyed by route and vehicle class
src/i18n/config.ts         locale list, direction (rtl/ltr), native names
src/i18n/dictionaries/*.json  all copy, one file per language
src/components/            Header, Hero, BookingForm, Sections, Footer, MobileBar
src/app/[locale]/          layout (lang/dir/metadata), page, legal page, 404
```

Components never contain copy. Adding a language: add the code and metadata in
`src/i18n/config.ts`, add the JSON dictionary, register it in
`src/i18n/getDictionary.ts`. TypeScript fails the build if a dictionary is
missing a key or has an extra one.

## Languages

`ar` (default, RTL) · `en` · `ur` (RTL) · `id` · `ms` · `tr` · `bn` · `fr` ·
`hi` · `ru` · `fa` (RTL) · `fil` · `ne` · `es` · `de` · `zh`

Arabic and English are the reviewed source texts. **The other fourteen are
first-pass translations and need a native speaker's review before launch**,
particularly `ur`, `fa`, `bn`, `hi`, `ne` and `zh` for tone and honorifics.

## Accessibility and performance notes

- Semantic landmarks, one `h1`, skip link, labelled inputs, `aria-invalid` +
  text (not colour-only) error messages, `role="status"` confirmation.
- Body text 16px, 1.85 line height, AA contrast, 44px minimum tap targets,
  visible focus rings, keyboard-operable accordion (`<details>`).
- Fonts are self-hosted woff2 (Arabic + Latin subsets) with `preload`, so there
  is no third-party request on first paint. No analytics or tracking scripts.
- No photographs are shipped: the design is typographic, so the page has no
  large image payload. If you add photos, use `next/image` with `sizes` and let
  Next serve AVIF/WebP.
- Verified with Chrome at 360, 390, 414, 768, 1024 and 1440 px in Arabic,
  English, German and Russian: no horizontal scroll, no clipped strings, no
  console errors.
