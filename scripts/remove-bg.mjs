/**
 * Background remover for product photos shot on a plain white backdrop
 * (e.g. the NPSWS 002 studio render). Uses an edge flood-fill so only the
 * background-connected white is removed — interior light areas like the LCD
 * and the silver electrodes are preserved.
 *
 * Usage:
 *   node scripts/remove-bg.mjs <input> [output] [--tol=32] [--pad=24]
 *
 * Example:
 *   node scripts/remove-bg.mjs public/images/source/product-studio.jpg public/images/product-hero.png
 *
 * Output is a trimmed, transparent PNG ready to drop into the hero / specs.
 */
import sharp from 'sharp';
import path from 'node:path';

const args = process.argv.slice(2);
const opts = Object.fromEntries(
  args.filter((a) => a.startsWith('--')).map((a) => a.replace(/^--/, '').split('=')),
);
const positional = args.filter((a) => !a.startsWith('--'));
const input = positional[0];
const output = positional[1] || 'public/images/product-hero.png';
const TOL = Number(opts.tol ?? 32); // how far from pure white still counts as background
const PAD = Number(opts.pad ?? 24); // transparent padding around the trimmed subject

if (!input) {
  console.error('Provide an input image. See header for usage.');
  process.exit(1);
}

const WHITE = 255 - TOL;

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const idx = (x, y) => (y * width + x) * channels;
const isBgColor = (i) => data[i] >= WHITE && data[i + 1] >= WHITE && data[i + 2] >= WHITE;

// Flood-fill from every border pixel that is near-white.
const visited = new Uint8Array(width * height);
const stack = [];
const pushIf = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const p = y * width + x;
  if (visited[p]) return;
  if (!isBgColor(p * channels)) return;
  visited[p] = 1;
  stack.push(x, y);
};
for (let x = 0; x < width; x++) {
  pushIf(x, 0);
  pushIf(x, height - 1);
}
for (let y = 0; y < height; y++) {
  pushIf(0, y);
  pushIf(width - 1, y);
}
while (stack.length) {
  const y = stack.pop();
  const x = stack.pop();
  pushIf(x + 1, y);
  pushIf(x - 1, y);
  pushIf(x, y + 1);
  pushIf(x, y - 1);
}

// Erase flood-filled background; soften the 1px fringe for cleaner edges.
let removed = 0;
for (let p = 0; p < width * height; p++) {
  if (visited[p]) {
    data[idx(p % width, (p / width) | 0) + 3] = 0;
    removed++;
  }
}
// Simple edge feather: pixels adjacent to transparency get reduced alpha.
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const p = y * width + x;
    if (visited[p]) continue;
    const a = idx(x, y) + 3;
    if (data[a] === 0) continue;
    const neighbourTransparent =
      visited[p - 1] || visited[p + 1] || visited[p - width] || visited[p + width];
    if (neighbourTransparent) data[a] = Math.min(data[a], 180);
  }
}

const pct = ((removed / (width * height)) * 100).toFixed(1);
await sharp(data, { raw: { width, height, channels } })
  .png()
  .trim({ threshold: 0 }) // crop to the subject's bounding box
  .extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toFile(output);

console.log(`✓ ${path.basename(output)} — removed ${pct}% as background, transparent PNG written.`);
console.log('  Preview it, then wire it into Hero.astro / Specs.astro (see IMAGES.md).');
