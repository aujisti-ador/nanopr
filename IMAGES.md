# Image assets — plan & slots

The site ships **complete** using a crafted SVG product illustration + the brand logo mark, so
nothing is broken before real photography arrives. Every raster slot is a labeled
`<PlaceholderImage>` in the UI. Replace them with Astro's `<Image>` for automatic AVIF/WebP,
responsive `srcset`, and no layout shift.

Drop real files into `public/images/` (or `src/assets/` to run them through Astro's optimizer)
and swap the placeholder component for `<Image src={...} />`.

## Priority slots (have real photos → replace first)

| Slot | Component | Ratio | Recommended | Art direction |
|---|---|---|---|---|
| **Hero product** | `Hero.astro` → `<ScaleIllustration>` | free | 1600×1600 PNG (transparent) | The navy scale, angled, glass catching light, on transparent/dark. The user's studio render (image 1) is ideal — cut out on transparent bg. |
| **OG / social cover** | `public/images/og-cover.png` | 1.91:1 | 1200×630 | Product + headline "13 body metrics, one step". Used by `Seo.astro`. A source `og-cover.svg` is provided to export from. |
| **Logo** | `Logo.astro` (SVG interpretation) | — | SVG preferred | Replace the monogram `<path>` with the official Nano Processor logo (image 4). Keep it monochrome so it inverts on dark/light. |
| **Body-map / app body view** | `BodyMap.astro` | 4:5 | 900×1125 | App screen showing a colour-coded body composition map, or a 3D body render. |
| **App screens ×2** | `AppShowcase.astro` | 9:19 | 1080×2280 | Real companion-app screenshots: (1) dashboard with the 13 metrics, (2) trend graphs. |
| **Lifestyle** | `Lifestyle.astro` | 4:3 | 1200×900 | Warm, natural-light home scene — bare feet stepping onto the scale; diverse, aspirational-but-real. |

## Product / retail photography (from the user's supplied shots)

The user shared: (1) studio render on white, (2)(3) retail box front, (4) logo, (5) box back with
specs. For an e-commerce-grade gallery later, produce: product on pure white (hero, 3/4 angle),
top-down flat lay, close-up of electrodes + display, in-scene lifestyle, and the app in hand.
Keep a consistent light, shadow, and 1:1 or 4:5 framing (Daraz/marketplace friendly).

## Rules (from DESIGN.md §8)

- Serve AVIF/WebP; set explicit `width`/`height`; `loading="lazy"` except the hero (`eager` +
  `fetchpriority="high"`).
- Descriptive, keyword-aware, **localized** `alt` (EN + BN strings already exist in the i18n dicts:
  `hero.imageAlt`, `bodyMap.imageAlt`, `app.screensAlt`, `lifestyle.imageAlt`).
- Descriptive filenames: `npsws-002-smart-scale.webp`, not `IMG_1234.jpg`.

## Still needed (generate before launch)

- `public/images/og-cover.png` (1200×630) — export from `og-cover.svg`.
- `public/images/logo.png` (512×512, for schema `Organization.logo`).
- `public/apple-touch-icon.png` (180×180), `android-chrome-192.png`, `android-chrome-512.png`.
- `public/images/product-front.png` — cut-out product for schema `Product.image`.
