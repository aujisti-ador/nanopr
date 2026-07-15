# Nano Processor — Smart Scale Website · Design System

Single source of truth for the visual language. **Every component must reference these tokens.**
Do not introduce ad-hoc colors, font sizes, or spacing — extend this file instead.

---

## 1. Brand foundation

The identity is derived directly from the physical product: a **deep navy tempered-glass**
platform with **brushed-steel electrodes** and a cool backlit LCD. The site translates that
into a premium, clinical-yet-approachable health-tech look — "medical-grade precision, made
for the home."

- **Personality:** precise, trustworthy, modern, calm, premium.
- **Not:** loud, gimmicky, neon, cluttered.
- **Motivation refs:** dark hero + product-in-spotlight, generous whitespace, soft ambient
  glows behind the device, crisp metric cards, one confident accent color.

---

## 2. Color tokens

Semantic tokens are defined in `src/styles/global.css`. Never hard-code hex in components.

### Core palette
| Token | Hex | Use |
|---|---|---|
| `--ink`        | `#081427` | Near-black navy. Primary dark bg, hero. |
| `--navy`       | `#0C2143` | Section dark bg, cards on dark. |
| `--navy-2`     | `#123163` | Gradient partner, hovers on dark. |
| `--steel-050`  | `#F5F7FA` | App background (light sections). |
| `--steel-100`  | `#EAEEF3` | Card bg, dividers on light. |
| `--steel-200`  | `#D6DEE7` | Borders, hairlines. |
| `--steel-400`  | `#9AA7B6` | Muted icons, brushed metal mid. |
| `--steel-600`  | `#5A6B7E` | Secondary text on light. |
| `--slate-800`  | `#1E2A3A` | Body text on light. |
| `--white`      | `#FFFFFF` | Surfaces, text on dark. |

### Accents — dual system (navy + coral + teal, per the client color reference)
**Teal = health/data signature. Coral = action/energy.** Navy is the base.
| Token | Hex | Use |
|---|---|---|
| `--accent`      | `#00C2C7` | Teal signature — eyebrows, BIA wave, logo mark, metric/data tints, focus rings. |
| `--accent-600`  | `#00A0A6` | Teal on light (AA text), hover. |
| `--accent-glow` | `rgba(0,194,199,.35)` | Teal ambient glow. |
| `--electric`    | `#3B82F6` | Tertiary — links, subtle data highlights (sparingly). |
| `--warm`        | `#FF6A3D` | Coral — floating stat badges, glows, highlights. |
| `--warm-600`    | `#EC5124` | **Primary button fill** (AA-large w/ white text). |
| `--warm-700`    | `#D8451A` | Coral button hover/pressed. |
| `--warm-glow`   | `rgba(255,106,61,.4)` | Coral ambient glow / badge shadow. |

**Button rule:** `.btn--primary` = coral (`--warm-600`, white text). `.btn--accent` = teal
(for the rare teal CTA). Keep eyebrows teal; keep primary actions coral.

**Signature moments (from the reference):** floating coral stat card on the hero product,
a numbered **stats band** (colored top-tick per figure), circular colored metric icons.

### Metric semantic colors (for the 13 metrics + charts — accessible, consistent)
`--m-fat #F4A23B` · `--m-muscle #E4572E` · `--m-water #12B5D6` · `--m-bone #8B9DB0` ·
`--m-bmr #7C5CFF` · `--m-visceral #FF6B6B` · `--m-protein #34C77B` · `--m-heart #FF4D6D`
Use only for icon tints / small accents, never large fills. Pair with text label (never color-only).

### Status
`--success #2FB574` · `--warning #F5A623` · `--danger #E5484D`

**Contrast rule:** all text ≥ 4.5:1 (AA). Accent `#00C2C7` is a *graphic* color — for text on
white use `--accent-600` or darker. White text sits on `--ink`/`--navy` only.

---

## 3. Typography

- **Display / headings:** `Sora` (geometric, techy, confident). Weights 600/700.
- **Body / UI:** `Inter` (neutral, legible at small sizes). Weights 400/500/600.
- **Bangla:** `Noto Sans Bengali` (matched x-height, weights 400/500/700). Applied automatically
  under `:lang(bn)`.
- Fonts are **self-hosted** (`/public/fonts`) with `font-display: swap`, preloaded WOFF2 subset.

### Type scale (fluid, `clamp()`)
| Token | clamp | Role |
|---|---|---|
| `--fs-display` | `clamp(2.5rem, 6vw, 4.5rem)` | Hero H1 |
| `--fs-h1` | `clamp(2rem, 4vw, 3rem)` | Section titles |
| `--fs-h2` | `clamp(1.5rem, 3vw, 2rem)` | Sub-section |
| `--fs-h3` | `clamp(1.15rem, 2vw, 1.375rem)` | Card titles |
| `--fs-lead` | `clamp(1.05rem, 1.6vw, 1.25rem)` | Lead paragraphs |
| `--fs-body` | `1rem` | Body |
| `--fs-sm` | `0.875rem` | Meta, captions |
| `--fs-xs` | `0.75rem` | Labels, eyebrows |

- Line-height: headings `1.1`, body `1.65`.
- Letter-spacing: display `-0.02em`; eyebrow labels `0.14em` uppercase.
- `max-width` for reading text: `65ch`.

---

## 4. Spacing & layout

- **Base unit:** 4px. Scale: `--sp-1:4 · 2:8 · 3:12 · 4:16 · 5:24 · 6:32 · 7:48 · 8:64 · 9:96 · 10:128`.
- **Container:** `--container: 1200px`, side gutter `clamp(1rem, 5vw, 2rem)`.
- **Section vertical rhythm:** `clamp(4rem, 10vw, 8rem)` top/bottom.
- **Grid:** 12-col on desktop, collapses to 1–2 col on mobile. Metric grid: 4 → 2 → 1.
- **Radius:** `--r-sm:8px · --r-md:14px · --r-lg:22px · --r-xl:32px · --r-pill:999px`.
- **Breakpoints:** `sm 480 · md 768 · lg 1024 · xl 1280`. Mobile-first.

---

## 5. Elevation & surfaces

- `--shadow-sm: 0 1px 2px rgba(8,20,39,.06)`
- `--shadow-md: 0 8px 24px rgba(8,20,39,.10)`
- `--shadow-lg: 0 24px 60px rgba(8,20,39,.16)`
- `--shadow-glow: 0 0 60px var(--accent-glow)` (product spotlight on dark)
- Cards: 1px `--steel-200` border + `--shadow-sm`, hover lifts to `--shadow-md`.
- Dark cards: `--navy` fill, `rgba(255,255,255,.08)` border.
- **Glassmorphism** used sparingly for the sticky header only.

---

## 6. Components (canonical)

- **Buttons:** pill (`--r-pill`), 3 variants — `primary` (accent fill, ink text), `ghost`
  (border, current color), `link` (accent-600 underline on hover). Min tap target 44px. Focus:
  2px accent ring + 2px offset.
- **Eyebrow:** uppercase `--fs-xs`, letter-spaced, accent color, above section titles.
- **Metric card:** icon (24px, metric tint) + title + one-line description; light card.
- **Spec row:** label (steel-600) / value (slate-800), hairline divider.
- **Trust badge:** monochrome icon + short label, in a horizontal marquee/row.
- **FAQ:** native `<details>/<summary>` accordion (works without JS, SEO-friendly).
- **Language switcher:** EN / বাংলা segmented toggle in header; persists via URL + `localStorage`.

---

## 7. Motion

- Durations: micro `120ms`, standard `220ms`, entrance `420ms`. Easing `cubic-bezier(.22,.61,.36,1)`.
- Scroll-reveal: fade + 12px rise, IntersectionObserver, staggered ≤ 80ms.
- Product hero: slow ambient float (6s) + accent glow pulse.
- **All motion respects `prefers-reduced-motion: reduce`** → transitions disabled.

---

## 8. Imagery

- Product on **white** for spec/feature zones; product on **dark ambient glow** for hero.
- Lifestyle shots warm, natural light, aspirational-but-real (bathroom/bedroom/gym).
- Every raster asset: served as AVIF/WebP via Astro `<Image>`, explicit width/height (no CLS),
  descriptive `alt` (localized), `loading="lazy"` except LCP hero (`eager` + `fetchpriority=high`).
- Missing real photography is represented by a labeled **placeholder slot** component with the
  required dimensions + art-direction note (see `IMAGES.md`).

---

## 9. Accessibility (non-negotiable)

- Semantic landmarks, one `<h1>` per page, logical heading order.
- Color never the sole signal. AA contrast. Visible focus.
- Full keyboard operability; skip-to-content link.
- `lang` + `dir` correct per locale. Alt text localized.
- Respect reduced motion & forced-colors.

---

## 10. Do / Don't

✅ One accent, lots of whitespace, real numbers, honest claims, fast.
❌ Rainbow gradients everywhere, stock-photo overload, autoplay audio/video, layout shift,
color-only meaning, medical claims we can't back (see legal note in CONTENT.md).
