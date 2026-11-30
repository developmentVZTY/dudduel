/**
 * Builds every logo asset the site uses from the master file,
 * public/brand/Logo.png (gold crest, plum wordmark, tagline, transparent).
 *
 *   npm run brand
 *
 * Writes to public/brand:
 *   mark.png             the crest alone, in its own gold
 *   mark-ivory.png       the crest in ivory, for watermarks
 *   wordmark.png         "DUDDUEL Co." in the logo's plum, for light backgrounds
 *   wordmark-light.png   the same in ivory, for dark backgrounds
 *   logo-light.png       the full lockup with ivory lettering, for dark backgrounds
 * and also the browser icons (src/app/icon.png, apple-icon.png), the link
 * preview image (public/og.jpg) and src/lib/brand.generated.ts.
 *
 * To change the logo: replace Logo.png, keeping a transparent background, and
 * run the script again.
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BRAND = path.join(root, "public", "brand");
const IVORY = [0xf5, 0xf1, 0xe9];
const ESPRESSO = "#211A16";

const { data, info } = await sharp(path.join(BRAND, "Logo.png"))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

const at = (x, y) => (y * W + x) * 4;
const visible = (i) => data[i + 3] > 8;
/** The crest is the warm, gold part of the artwork; the lettering is not. */
const isGold = (i) => data[i] - data[i + 2] > 70 && data[i] > 140;

function bounds(test, y0 = 0, y1 = H - 1) {
  let left = W, top = H, right = -1, bottom = -1;
  for (let y = y0; y <= y1; y++) {
    for (let x = 0; x < W; x++) {
      const i = at(x, y);
      if (!visible(i) || !test(i)) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

/** Rows that contain lettering, grouped into runs: the wordmark, then the tagline. */
function letteringRuns() {
  const runs = [];
  let start = -1;
  for (let y = 0; y < H; y++) {
    let inked = false;
    for (let x = 0; x < W && !inked; x++) {
      const i = at(x, y);
      inked = visible(i) && !isGold(i);
    }
    if (inked && start < 0) start = y;
    if (!inked && start >= 0) {
      runs.push([start, y - 1]);
      start = -1;
    }
  }
  if (start >= 0) runs.push([start, H - 1]);
  // Join runs separated by a hairline gap (the raised "Co." sits slightly above the letters).
  return runs.reduce((joined, run) => {
    const last = joined[joined.length - 1];
    if (last && run[0] - last[1] < 12) last[1] = run[1];
    else joined.push([...run]);
    return joined;
  }, []);
}

/** A copy of the artwork keeping only the pixels that pass `keep`, optionally recoloured. */
function layer(keep, recolour) {
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    if (!visible(i) || !keep(i)) continue;
    const colour = recolour?.(i);
    out[i] = colour ? colour[0] : data[i];
    out[i + 1] = colour ? colour[1] : data[i + 1];
    out[i + 2] = colour ? colour[2] : data[i + 2];
    out[i + 3] = data[i + 3];
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } });
}

const pad = (box, by = 2) => ({
  left: Math.max(0, box.left - by),
  top: Math.max(0, box.top - by),
  width: Math.min(W - Math.max(0, box.left - by), box.width + by * 2),
  height: Math.min(H - Math.max(0, box.top - by), box.height + by * 2),
});

const [wordRows] = letteringRuns();
const markBox = pad(bounds(isGold));
const wordBox = pad(bounds((i) => !isGold(i), wordRows[0], wordRows[1]));
const fullBox = pad(bounds(() => true));

const manifest = {};
async function write(name, image, box, maxHeight) {
  const file = path.join(BRAND, `${name}.png`);
  const result = await image
    .extract(box)
    .resize({ height: Math.min(maxHeight, box.height) })
    .png({ compressionLevel: 9 })
    .toFile(file);
  manifest[name] = { src: `/brand/${name}.png`, width: result.width, height: result.height };
  console.log(`${name.padEnd(16)} ${result.width} x ${result.height}`);
  return file;
}

const markFile = await write("mark", layer(isGold), markBox, 360);
await write("mark-ivory", layer(isGold, () => IVORY), markBox, 480);
await write("wordmark", layer((i) => !isGold(i)), wordBox, 120);
await write("wordmark-light", layer((i) => !isGold(i), () => IVORY), wordBox, 120);
const lockupFile = await write(
  "logo-light",
  layer(() => true, (i) => (isGold(i) ? null : IVORY)),
  fullBox,
  640,
);

/* Browser icons: the crest on espresso. */
for (const [size, file] of [
  [512, "src/app/icon.png"],
  [180, "src/app/apple-icon.png"],
]) {
  const mark = await sharp(markFile).resize({ height: Math.round(size * 0.68) }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: ESPRESSO } })
    .composite([{ input: mark, gravity: "centre" }])
    .png()
    .toFile(path.join(root, file));
}

/* Link preview: a photograph, shaded, with the logo. */
const OG_W = 1200;
const OG_H = 630;
const photo = await sharp(path.join(root, "public/images/grooms-party-wide.jpg"))
  .resize(OG_W, OG_H, { fit: "cover", position: "centre" })
  .toBuffer();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ESPRESSO}" stop-opacity=".94"/><stop offset=".55" stop-color="${ESPRESSO}" stop-opacity=".55"/><stop offset="1" stop-color="${ESPRESSO}" stop-opacity=".25"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
);
const lockup = await sharp(lockupFile).resize({ height: 380 }).toBuffer();
await sharp(photo)
  .composite([{ input: shade }, { input: lockup, left: 96, top: Math.round((OG_H - 380) / 2) }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(root, "public/og.jpg"));

const camel = (name) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
await writeFile(
  path.join(root, "src/lib/brand.generated.ts"),
  `// Generated by scripts/brand-assets.mjs. Do not edit by hand.\n\nexport const brand = {\n${Object.entries(manifest)
    .map(([name, value]) => `  ${camel(name)}: ${JSON.stringify(value)},`)
    .join("\n")}\n} as const;\n`,
);
console.log("icons, og.jpg and src/lib/brand.generated.ts written");
