# Nano Processor NPSWS 002 — Content, SEO & Facts Spec

Companion to `DESIGN.md`. This is the **content source of truth**: verified facts, page
structure, SEO plan, and copy intent. Actual localized strings live in `src/i18n/en.json` +
`src/i18n/bn.json` (EN is default). Keep this file in sync when copy changes.

---

## 1. Product facts (from packaging — verified against the physical box)

- **Brand:** Nano Processor (Biomedical Research and Development Co.)
- **Product:** Smart Body Composition Analyzer / Scale
- **Model:** NPSWS 002
- **Capacity:** 200 g – 180 kg (0.4 – 400 lb)
- **Resolution / graduation:** 0.05 kg / 0.1 lb
- **Units:** kg / lb / st
- **Platform:** High-durability medical-grade toughened glass
- **Sensors:** Advanced Tetra-Polar (4-electrode) sensor array — bioelectrical impedance analysis (BIA)
- **Display:** Integrated dual-band, large-format luminous LED, backlit LCD
- **Connectivity:** Bluetooth 5.0 + dual-band smart Wi-Fi
- **OS compatibility:** Android 6.0+ / iOS 11.0+
- **Power:** 2 × AAA alkaline; auto-termination 30 s; overload & low-voltage indicators
- **Environment:** Operating 5–35 °C (41–95 °F); humidity ≤ 90% RH non-condensing; storage −20–60 °C
- **Warranty:** 3 years (per box "3 YEARS GUARANTEE")
- **Regulatory marks shown on box:** CE, UKCA, FCC, RoHS, FDA, WEEE (crossed-bin). Treat as
  **printed-on-box claims** — present factually ("carries CE / FCC / RoHS markings"); do NOT
  assert FDA *clearance* or medical certification we can't document.

### Measured metrics (13 headline "measurements" = weight + 12 body-composition metrics)
Weight · BMI · Body Fat % · Muscle Mass · Visceral Fat · BMR (Basal Metabolic Rate) ·
Body Score · Physique / Body Type · Heart Rate · Protein · Hydration (Body Water) · Bone Mass.
Plus feature: **Multi-user profiles** (whole family).

> Note: box also lists lean body mass, subcutaneous fat, metabolic age, skeletal muscle in the
> BIA feature paragraph — these can be mentioned as app-derived insights, but the hero count is
> **13 measurements** to stay honest and match the on-device icon set.

---

## 2. Verified contact facts (from live nanoprocessor.net — use these exactly)

- **Phone (local, Bangladesh):** +880 1792-156431  *(live site number; the box's +880 17888 72884 differs — use the live one)*
- **Emails:** info@nanoprocessor.net (primary), ferdous@nanoprocessor.net
- **Bangladesh HQ:** Level-9, Al-Haz Shamsuddin Mansion, 17 Moghbazar, New Eskaton Road, Dhaka, Bangladesh
- **Hours:** 8:00 AM – 5:00 PM
- **Social / WhatsApp:** none currently exist (old site had dead `#` links) → omit or leave
  clearly-labeled placeholders wired to `#` that are easy to fill later.

### Corporate entities (from box — secondary, show in an "International" footer block)
- **Nano Processor Europe:** Osterholzallee 144, 71636 Ludwigsburg, Germany · +49 741 6432236 · info@nanoprocessor.net
- **Nano Processor UK Ltd:** Beacon House, Stokenchurch Business Park, Ibstone Road, Stokenchurch, High Wycombe, HP14 3FE, United Kingdom · support@nanoprocessor.net
- **Manufacturing (CMF Research & Development Co., Ltd):** Unit 020, 3/F, Phase-2, Kwai Shing Industrial Building, 42–46 Tai Lin Pai Road, Kwai Chung, Hong Kong

---

## 3. Positioning & voice

- **Positioning:** "Medical-grade precision, made for home." More metrics + presentation ambition
  than Renpho/Xiaomi, at an accessible price. Premium-but-approachable health-tech.
- **Primary audience:** health-conscious individuals & families in Bangladesh/South Asia; fitness
  and weight-management users; gifting.
- **Voice:** confident, clear, warm, evidence-based. Real numbers, honest claims, no hype.
- **CTA strategy (not a direct-checkout site):** primary = **"Where to buy"** (scrolls to a buy
  band with phone + Daraz/retail link placeholder + enquiry); secondary = **"Explore features"**.
  Sticky header keeps one primary button.

---

## 4. Page structure (one-page + anchors) — order backed by competitor synthesis

1. **Sticky header** — logo · nav (Features · How it works · App · Specs · FAQ) · language toggle (EN/বাংলা) · primary CTA.
2. **Hero** — product spotlight on dark ambient glow. H1 + emotion-plus-number sub + spec badge strip + primary/secondary CTA + trust line (3-yr warranty).
3. **Reframe band** — "More than a number." One-liner: it's a health tool, not a bathroom scale.
4. **13 Metrics grid** — the centerpiece. Big "13" stat + icon cards, each with a one-line "why it matters". Count-up on scroll (reduced-motion safe).
5. **Body-mapping visual** — stylized body diagram showing where fat / muscle / water map (premium differentiator). *(Image slot: 3D/anatomical render or app body view.)*
6. **How it works** — 3 steps: Step on → Tetra-polar BIA reads your body → Results in the app in ~30s. Small BIA credibility callout.
7. **App showcase** — 2–3 device-framed screenshots (dashboard · trends day/week/month/year · multi-user). Free app, unlimited family profiles, Apple Health / Google Health Connect sync, app-store badges. *(Image slots.)*
8. **Trust & precision** — precision (0.05 kg / 0.1 lb), tetra-polar 4-electrode BIA, medical-grade toughened glass, 180 kg / 400 lb, Bluetooth 5.0 + Wi-Fi, 3-year warranty, regulatory marks row.
9. **Specs table** — clean two-column.
10. **Lifestyle band** — warm photo + healthy-habits line. *(Image slot.)*
11. **FAQ** — accordion, FAQPage schema (accuracy, how BIA works, multi-user, app compatibility, pregnancy/pacemaker caveat, warranty, availability/price BD).
12. **Buy / Where-to-buy band** — repeat promise, big CTA, phone + Daraz/retail placeholder + enquiry.
13. **Footer** — brand, quick links, contact (BD), international entities, language, legal placeholders, copyright.

---

## 5. SEO plan (from keyword research)

- **Primary target:** "smart body composition scale" + "body composition analyzer" globally;
  win decisively on BD/South-Asia geo terms (thin SERP).
- **Title (EN home, 55):** `Nano Processor Smart Body Composition Scale | NPSWS 002`
- **Meta (EN, 150):** `Nano Processor NPSWS 002 smart scale measures weight, body fat, BMI, muscle & visceral fat via Bluetooth/WiFi with a free iOS & Android app.`
- **H1:** `Nano Processor NPSWS 002 — Smart Body Composition Scale`
- **Heading map:** see `en.json`; mirror on `/bn/`.
- **Bangla page title:** `স্মার্ট বডি কম্পোজিশন স্কেল | Nano Processor NPSWS 002`. Mirror Daraz
  category phrasing "স্কেল ও শরীরের চর্বি বিশ্লেষক".
- **Schema (JSON-LD):** Product (name, brand, model NPSWS 002, image[], additionalProperty specs,
  offers priceCurrency BDT availability), Organization (logo, contactPoint en+bn, addresses),
  FAQPage (mark up the FAQ), BreadcrumbList, WebSite. **No aggregateRating/review until genuine.**
- **i18n SEO:** hreflang cluster en / bn / x-default on every page; self-canonical; OG (1200×630)
  + Twitter summary_large_image; og:locale en_US + alternate bn_BD.
- **Keywords to weave** (natural, not stuffed): smart body composition scale, body fat scale,
  bluetooth weight scale, smart scale with app, body composition analyzer, wifi smart scale,
  visceral fat, muscle mass, BMR, BIA, 180kg / 400lb; BD long-tails + Bangla terms in `/bn/`.
- **Core Web Vitals targets:** LCP < 2.5s, INP < 200ms, CLS < 0.1. Self-host fonts, AVIF/WebP,
  dimensioned media, inline critical CSS, minimal JS.

---

## 6. Legal / honesty guardrails

- No unearned medical claims. "Professional-grade insight," not "medically diagnose."
- BIA readings are **estimates**; state trend-tracking value. Include pacemaker/pregnancy caveat.
- Regulatory marks presented as "carries CE / UKCA / FCC / RoHS markings" (box-printed), not as
  active certifications/clearances.
- Price/offers left as a clearly-marked placeholder until confirmed (avoid schema price mismatch).
- Legal pages (Privacy/Terms/Warranty) don't exist yet → footer links are placeholders/anchors
  with a note; do not fabricate policy text.

---

## 7. Image plan → see `IMAGES.md`

Real product photography from the user's shots is preferred. Where absent, use the SVG product
illustration + clearly-labeled placeholder slots with dimensions & art-direction notes.
