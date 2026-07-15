# Nano Processor — NPSWS 002 Smart Scale · Marketing Site

A fast, SEO-first, bilingual (English + বাংলা) marketing website for the **Nano Processor
NPSWS 002 smart body composition scale**. Built with [Astro](https://astro.build) — ships as a
static site with near-zero JavaScript.

## Quick start

```bash
npm install
npm run dev        # local dev at http://localhost:4321
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Node 18+ required (developed on Node 20).

## What's inside

| Path | Purpose |
|---|---|
| `DESIGN.md` | **Design system** — colors, type, spacing, components, motion. Single source of truth. |
| `CONTENT.md` | **Content + SEO spec** — verified facts, page structure, SEO plan, legal guardrails. |
| `IMAGES.md` | **Image plan** — every photo slot with dimensions + art direction. |
| `src/i18n/en.json`, `bn.json` | All site copy. Edit here to change wording. English is default. |
| `src/data/site.ts` | Verified contact facts + product data (shared by UI and schema). |
| `src/data/schema.ts` | JSON-LD structured data (Product, Organization, FAQPage, Breadcrumb, WebSite). |
| `src/styles/global.css` | Design tokens + base styles. |
| `src/components/` | `Icon`, `Logo`, `ScaleIllustration`, `PlaceholderImage`, `Header`, `Footer`, `Seo` + `sections/`. |
| `src/pages/index.astro` | English home (site root). |
| `src/pages/bn/index.astro` | Bangla home (`/bn/`). |
| `public/` | Fonts (self-hosted WOFF2), images, favicon, robots.txt, `_headers`, manifest. |

## Languages

- **English** is the default, served at `/`. **Bangla** at `/bn/`.
- Add/adjust copy in `src/i18n/{en,bn}.json` — both files share the same shape.
- `hreflang` (en / bn / x-default), `og:locale`, per-locale fonts, and the language switcher are
  all wired automatically. The switcher links are reciprocal.

## SEO (already implemented)

- Per-locale `<title>`, meta description, keywords, canonical, `hreflang` cluster.
- Open Graph + Twitter cards with a 1200×630 cover (`public/images/og-cover.png`).
- JSON-LD: Product · Organization · FAQPage · BreadcrumbList · WebSite (validated).
- `sitemap-index.xml` with hreflang alternates + `robots.txt`.
- Fast Core Web Vitals: self-hosted fonts (`font-display: swap`, preloaded per locale),
  inline SVG icons/illustration, ~33 KB CSS, minimal JS. No layout shift.

> Before launch: set the real domain in `astro.config.mjs` (`SITE`) if it changes, verify the
> site in Google Search Console + Bing Webmaster, and submit the sitemap. See `CONTENT.md §5`.

## Replacing placeholders with real content

1. **Product photography / logo** — see `IMAGES.md`. Swap `<PlaceholderImage>` slots and the SVG
   `Logo`/`ScaleIllustration` for real assets via Astro's `<Image>` (auto AVIF/WebP + srcset).
2. **Retail link** — set `contact.retailUrl` in `src/data/site.ts` to the real Daraz product URL.
3. **Social links** — fill `socials[].href` in `src/data/site.ts` (empty ones stay hidden).
4. **Legal pages** — footer links are placeholders; add real Privacy/Terms/Warranty pages.
5. **Price / reviews** — intentionally omitted from schema until confirmed (avoids penalties).

## Deploy

Static output in `dist/` — host anywhere (Netlify, Cloudflare Pages, Vercel, S3+CDN, nginx).

- `public/_headers` sets long-lived immutable caching for hashed assets & fonts and revalidation
  for HTML (works on Netlify / Cloudflare Pages). For nginx/Vercel, mirror that policy.
- Enforce one host (301 `www` ↔ non-`www`) and HTTPS at the host/CDN level.

## Verified contact facts

Pulled from the live nanoprocessor.net site (see `CONTENT.md §2`): phone **+880 1792-156431**,
email **info@nanoprocessor.net**, Dhaka HQ address, hours Sun–Thu 8:00–17:00. International
(Europe / UK / Hong Kong manufacturing) entities are in the footer.
