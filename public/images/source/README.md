# Drop your original product photos here

I can't pull the photos you shared in chat onto disk — please save them into this folder so I
(or you) can process them into transparent-background product images.

## What to add

Save the studio render (the clean shot of the scale on a white background — best for cut-out) as:

```
public/images/source/product-studio.jpg
```

Optional extras (used later for a gallery / feature shots):
- `product-angle.jpg` — 3/4 angle
- `product-top.jpg` — top-down
- `box-front.jpg`, `box-back.jpg` — retail box
- `logo.png` — official logo (transparent, to replace the SVG interpretation)

## Then run the background remover

```bash
npm run bg -- public/images/source/product-studio.jpg public/images/product-hero.png
# tweak edge tolerance if needed:  --tol=40   (higher = removes more near-white)
```

This flood-fills the white background (keeping the LCD + silver electrodes) and writes a trimmed,
transparent PNG to `public/images/product-hero.png`.

After that, the hero + specs will use the real photo (I'll swap `<ScaleIllustration>` for Astro's
`<Image src=".../product-hero.png">` — see `IMAGES.md`). Until then the site uses the vector
illustration so nothing looks broken.
