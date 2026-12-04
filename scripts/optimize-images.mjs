/**
 * Builds web-ready photography from the originals in /images.
 *
 *   npm run images
 *
 * Each source file is given an editorial name, resized to at most 2000 x 3000,
 * re-encoded as a progressive JPEG and written to /public/images. A typed
 * manifest (dimensions + blur placeholder) is written to
 * src/lib/images.generated.ts so that pages can only reference photographs
 * that exist.
 *
 * To add a photograph: drop it in /images, add a line to SOURCES, run the script.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "images");
const OUT = path.join(root, "public", "images");
const MANIFEST = path.join(root, "src", "lib", "images.generated.ts");

/**
 * key: [source file, output name, optional crop { left, top, width, height }]
 * A crop is measured on the upright photograph, either in pixels or, when
 * every value is 1 or less, as fractions of its width and height.
 */
const SOURCES = {
  // Suiting
  suitNoir01: ["IMG_9279.JPG", "black-suit-tie"],
  suitNoir02: ["IMG_9278.JPG", "black-suit-portrait"],
  suitNoir03: ["IMG_9287.JPG", "black-suit-full-length"],
  suitNoir04: ["IMG_9288.JPG", "black-suit-close"],

  // Campaign
  suitCheck01: ["checked-suit-with-horse.jpg", "checked-suit-with-horse"],
  suitIvoryDb02: ["Dudduel-148.jpg", "ivory-double-breasted-briefcase"],
  suitsSteps: ["Dudduel_-63.jpg", "suits-on-the-steps"],
  suitBrownDb: ["Dudduel-102.jpg", "brown-double-breasted-walking"],
  suitSofa: ["1.png", "taupe-suit-on-sofa"],
  suitTanStripe01: ["5B5A1992.JPG", "tan-pinstripe-suit-steps"],
  suitGreyMaroon: ["5B5A2417.JPG", "grey-suit-maroon-tie"],
  suitBlueCheck: ["Doduel_Campaign-29.jpg", "blue-check-three-piece"],
  suitGreyDoor: ["Doduel_Campaign-14.jpg", "pale-grey-suit-doorway"],
  // Cropped below the size tag pinned to the tailor's form.
  tuxedoBeaded: ["DSC00982.JPG", "black-tuxedo-beaded-lapel", { left: 0, top: 0.098, width: 1, height: 0.902 }],
  blazerTan: ["Dudduel-149.jpg", "tan-blazer-briefcase"],
  // Cropped to leave out the studio light at the left edge.
  suitNavyStripe: ["5B5A2814.JPG", "navy-pinstripe-double-breasted", { left: 0.19, top: 0.08, width: 0.81, height: 0.92 }],
  suitsStudio: ["5B5A2715.JPG", "three-suits-studio", { left: 0.085, top: 0.03, width: 0.915, height: 0.97 }],
  checkDetail: ["5B5A1824.JPG", "check-suiting-buttons"],
  blueDbDetail: ["Doduel_Campaign-42.jpg", "blue-double-breasted-tie"],
  brownStripeDetail: ["Dudduel-106.jpg", "brown-stripe-double-breasted"],
  coutureGroup: ["007-AA.jpg", "indian-couture-group"],

  noirShirt: ["IMG_9280.JPG", "black-shirt-trousers"],
  blazerRouge01: ["IMG_9281.JPG", "red-blazer-standing"],
  blazerRouge02: ["IMG_9282.JPG", "red-blazer-seated"],
  blazerRouge03: ["IMG_9283.JPG", "red-blazer-reclining"],
  suitsStreet01: ["IMG_9289.JPG", "suits-on-the-street"],
  suitsStreet02: ["IMG_9290.JPG", "suits-crossing"],
  suitDbIvory: ["IMG_9291.PNG", "ivory-double-breasted-suit", { left: 0, top: 0, width: 1320, height: 2540 }],
  stage01: ["File_079.png", "navy-double-breasted-on-stage"],
  stage02: ["File_080.png", "green-double-breasted-on-stage"],
  stage03: ["File_081.png", "navy-double-breasted-close"],
  stage04: ["IMG_9285.JPG", "double-breasted-stage-lights"],
  stageDetail: ["File_081.png", "navy-double-breasted-buttons", { left: 1000, top: 3700, width: 1900, height: 2300 }],

  // Ivory bandhgala
  ivoryPortrait: ["0024-AA-8302.JPEG", "ivory-bandhgala-portrait"],
  ivoryDetail01: ["IMG_9168.JPG", "ivory-bandhgala-buttoning"],
  ivoryDetail02: ["IMG_9169.JPG", "ivory-bandhgala-brooch"],
  ivoryDetail03: ["IMG_9170.JPG", "ivory-bandhgala-brooch-close"],
  ivoryGarden01: ["IMG_9172.JPG", "ivory-suit-garden-steps"],
  ivoryGarden02: ["IMG_9173.JPG", "ivory-bandhgala-garden"],
  ivoryGarden03: ["IMG_9174.JPG", "ivory-suit-lawn"],

  // Navy bandhgala
  navy01: ["IMG_0972.JPG", "navy-bandhgala-profile"],
  navy02: ["IMG_0973.JPG", "navy-bandhgala-steps"],
  navy03: ["IMG_0974.JPG", "navy-bandhgala-garden"],
  navyPortrait: ["IMG_0975.JPG", "navy-bandhgala-portrait"],
  navyDetail: ["IMG_0976.JPG", "navy-bandhgala-collar"],

  // Emerald Indo-western
  emerald01: ["0368-AA-9405.JPEG", "emerald-indo-western-doorway"],
  emerald02: ["IMG_0047.JPG", "emerald-indo-western-walking"],
  emerald03: ["IMG_0048.JPG", "emerald-indo-western-standing"],
  emerald04: ["IMG_0049.JPG", "emerald-indo-western-profile"],
  emerald05: ["IMG_0050.JPG", "emerald-indo-western-glass"],
  emeraldCol01: ["IMG_0045.JPG", "emerald-colonnade"],
  emeraldCol02: ["IMG_0046.JPG", "emerald-colonnade-near"],
  emeraldCol03: ["IMG_0051.JPG", "emerald-colonnade-light"],
  emeraldCol04: ["IMG_0052.JPG", "emerald-colonnade-far"],

  // Brocade half-jacket
  nehru01: ["IMG_0755.JPG", "brocade-half-jacket-staircase"],
  nehru02: ["IMG_0756.JPG", "brocade-half-jacket-seated"],
  nehruDetail01: ["IMG_0757.JPG", "brocade-half-jacket-hand"],
  nehruDetail02: ["IMG_0758.JPG", "brocade-half-jacket-pocket"],

  // Champagne sherwani
  champagne01: ["IMG_0007.JPG", "champagne-sherwani-chandelier"],
  champagne02: ["IMG_0008.JPG", "champagne-sherwani-portrait"],
  champagne03: ["IMG_0012.JPG", "champagne-sherwani-staircase"],
  champagne04: ["IMG_8668.JPG", "champagne-sherwani-descending"],
  champagne05: ["IMG_9321.JPG", "champagne-sherwani-stole"],
  champagne06: ["IMG_9322.JPG", "champagne-sherwani-full-length"],
  champagneDetail01: ["IMG_0009.JPG", "champagne-brocade-coral"],
  champagneDetail02: ["IMG_0010.JPG", "champagne-brocade-hands"],
  champagneDetail03: ["IMG_0011.JPG", "champagne-brocade-torso"],

  // Rose sherwani
  rose01: ["IMG_9196.JPG", "rose-sherwani-balcony"],
  rose02: ["IMG_9299.JPG", "rose-sherwani-chandelier"],
  rose03: ["IMG_9303.JPG", "rose-sherwani-leaning"],
  rose04: ["IMG_9303(1).JPG", "rose-sherwani-leaning-warm"],
  rose05: ["IMG_9304.JPG", "rose-sherwani-standing"],
  roseDetail01: ["IMG_9197.JPG", "rose-embroidery-torso"],
  roseDetail02: ["IMG_9198.JPG", "rose-embroidery-pocket-square"],
  roseDetail03: ["IMG_9300.JPG", "rose-embroidery-hands"],

  // Ivory floral sherwani
  floral01: ["IMG_0583.JPG", "floral-sherwani-garden"],
  floral02: ["IMG_0584.JPG", "floral-sherwani-lawn"],
  floral03: ["IMG_0585.JPG", "floral-sherwani-facade"],
  floral04: ["IMG_0587.JPG", "floral-sherwani-foliage"],
  floral05: ["IMG_0588.JPG", "floral-sherwani-window"],
  floralDetail: ["IMG_0589.JPG", "floral-sherwani-collar"],

  // Pearl sherwani
  pearl01: ["IMG_9498.JPG", "pearl-sherwani-walking"],
  pearl02: ["IMG_9499.JPG", "pearl-sherwani-portrait"],
  pearl03: ["IMG_9500.JPG", "pearl-sherwani-profile"],
  pearl04: ["IMG_9501.JPG", "pearl-sherwani-doorway"],
  pearlDetail01: ["IMG_9502.JPG", "pearl-embroidery-emerald"],
  pearlDetail02: ["IMG_9503.JPG", "pearl-embroidery-collar"],
  pearlDetail03: ["IMG_9504.JPG", "pearl-embroidery-close"],

  // The groom's party
  grooms01: ["IMG_0534.JPG", "grooms-party-safas"],
  grooms02: ["IMG_0535.JPG", "grooms-party-profile"],
  grooms03: ["IMG_8449.JPG", "grooms-party-laughing"],
  groomsSteps01: ["IMG_0582.JPG", "grooms-party-steps"],
  groomsSteps02: ["IMG_8448.JPG", "grooms-party-conversation"],
  groomsWalk01: ["IMG_0731.JPG", "grooms-party-descending"],
  groomsWalk02: ["IMG_0732.JPG", "grooms-party-walking"],
  groomsWalk03: ["IMG_0733.JPG", "grooms-party-arriving"],
  groomsWalk04: ["IMG_9316.JPG", "grooms-party-facade"],
  groomsWalk05: ["IMG_9317.JPG", "grooms-party-entrance"],
  groomsWide: ["IMG_8612.JPG", "grooms-party-wide"],
  groomsDoor: ["IMG_8613.JPG", "grooms-party-doorway"],
  groomsTrio: ["IMG_9167.JPG", "grooms-party-trio"],
  groomsTrioRose: ["IMG_9301.JPG", "grooms-party-garden"],
  groomsClose01: ["IMG_9318.JPG", "grooms-party-rose"],
  groomsClose02: ["IMG_9319.JPG", "grooms-party-ivory"],
  groomsClose03: ["IMG_9320.JPG", "grooms-party-champagne"],
};

await mkdir(OUT, { recursive: true });

const entries = [];
for (const [key, [file, name, crop]] of Object.entries(SOURCES)) {
  let pipeline = sharp(path.join(SRC, file)).rotate();
  if (crop) {
    // Turn the photograph upright first, so the crop means what it says.
    const { data, info: upright } = await pipeline.raw().toBuffer({ resolveWithObject: true });
    const fractional = Object.values(crop).every((value) => value <= 1);
    const region = fractional
      ? {
          left: Math.round(crop.left * upright.width),
          top: Math.round(crop.top * upright.height),
          width: Math.round(crop.width * upright.width),
          height: Math.round(crop.height * upright.height),
        }
      : crop;
    pipeline = sharp(data, { raw: upright }).extract(region);
  }
  pipeline = pipeline
    .resize({ width: 2000, height: 3000, fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb");

  const out = path.join(OUT, `${name}.jpg`);
  const info = await pipeline
    .clone()
    .flatten({ background: "#211A16" })
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(out);

  const blur = await pipeline
    .clone()
    .flatten({ background: "#211A16" })
    .resize({ width: 16 })
    .jpeg({ quality: 45 })
    .toBuffer();

  entries.push(
    `  ${key}: { src: "/images/${name}.jpg", width: ${info.width}, height: ${info.height}, blur: "data:image/jpeg;base64,${blur.toString("base64")}" },`,
  );
  console.log(`${key.padEnd(20)} ${String(info.width).padStart(4)} x ${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(0).padStart(4)} KB`);
}

await writeFile(
  MANIFEST,
  `// Generated by scripts/optimize-images.mjs. Do not edit by hand.\n\nexport const images = {\n${entries.join("\n")}\n} as const;\n\nexport type ImageKey = keyof typeof images;\n`,
);

console.log(`\n${entries.length} photographs written to public/images`);
