// Builds web-ready art from the generated contact sheets.
// Source: ../vibe_images (AI-generated staging folder), output: public/art + public/mascot.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = path.resolve(root, "../vibe_images");
const artDir = path.resolve(root, "public/art");
const mascotDir = path.resolve(root, "public/mascot");
fs.mkdirSync(artDir, { recursive: true });
fs.mkdirSync(mascotDir, { recursive: true });

const file = (prefix) => {
  const match = fs.readdirSync(src).find((name) => name.startsWith(prefix + "_"));
  if (!match) throw new Error(`missing source ${prefix}`);
  return path.join(src, match);
};

const jpeg = (pipeline) =>
  pipeline.jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" });

async function cell(prefix, cols, rows, col, row, out, { inset = 5, width, height } = {}) {
  const input = file(prefix);
  const meta = await sharp(input).metadata();
  const cw = meta.width / cols;
  const ch = meta.height / rows;
  let pipeline = sharp(input).extract({
    left: Math.round(col * cw + inset),
    top: Math.round(row * ch + inset),
    width: Math.round(cw - inset * 2),
    height: Math.round(ch - inset * 2),
  });
  if (width && height) {
    pipeline = pipeline.resize(width, height, { fit: "cover", position: "centre" });
  }
  await jpeg(pipeline).toFile(path.join(artDir, out));
  console.log("art/" + out);
}

async function single(prefix, out, { width, height } = {}) {
  let pipeline = sharp(file(prefix));
  if (width && height) pipeline = pipeline.resize(width, height, { fit: "cover", position: "centre" });
  await jpeg(pipeline).toFile(path.join(artDir, out));
  console.log("art/" + out);
}

// portrait / books / photos / promotions
await single("portrait-intro", "intro.jpg", { width: 900, height: 1125 });
await single("jar-photo", "jar.jpg", { width: 900, height: 900 });
await single("book-a", "book-wild-bloom.jpg", { width: 700, height: 1050 });
await single("book-b", "book-midnight-garden.jpg", { width: 700, height: 1050 });
await single("book-c", "book-coastlines.jpg", { width: 700, height: 1050 });
await single("digital-portrait", "digital-portrait.jpg", { width: 880, height: 1100 });
await single("digital-beach", "digital-beach.jpg", { width: 1200, height: 750 });
await single("digital-city", "digital-city.jpg", { width: 1200, height: 750 });
await single("media-headphones", "media-headphones.jpg", { width: 820, height: 1025 });
await single("media-watch", "media-watch.jpg", { width: 820, height: 1025 });
await single("media-sneaker", "media-sneaker.jpg", { width: 820, height: 1025 });

const promos = [
  ["promo-1", "promo-night-run.jpg"],
  ["promo-2", "promo-drop.jpg"],
  ["promo-3", "promo-signal.jpg"],
  ["promo-4", "promo-motion.jpg"],
];
for (const [prefix, out] of promos) await single(prefix, out, { width: 720, height: 960 });

// illustration sheet: 4 x 2 (each cell 3:4)
for (let i = 0; i < 8; i += 1) {
  await cell("illustration-sheet", 4, 2, i % 4, Math.floor(i / 4), `illustration-${i + 1}.jpg`);
}

// typography sheet: 3 x 2 square lettering panels (kept square — artwork bleeds to the edges)
for (let i = 0; i < 6; i += 1) {
  await cell("typography-sheet", 3, 2, i % 3, Math.floor(i / 3), `type-${i + 1}.jpg`, {
    width: 512,
    height: 512,
  });
}

// brand book: 2 x 2 spreads
for (let i = 0; i < 4; i += 1) {
  await cell("brand-sheet", 2, 2, i % 2, Math.floor(i / 2), `brand-${i + 1}.jpg`, {
    width: 900,
    height: 600,
  });
}

// internship: 3 x 2 illustration scenes
for (let i = 0; i < 6; i += 1) {
  await cell("internship-sheet", 3, 2, i % 3, Math.floor(i / 3), `internship-${i + 1}.jpg`, {
    width: 600,
    height: 600,
  });
}

// feed: 2 x 2 flatlays
for (let i = 0; i < 4; i += 1) {
  await cell("feed-sheet", 2, 2, i % 2, Math.floor(i / 2), `feed-${i + 1}.jpg`, {
    width: 700,
    height: 700,
  });
}

// packaging row: 3 packshots
const packshots = ["product-botanica.jpg", "product-jar.jpg", "product-carton.jpg"];
for (let i = 0; i < 3; i += 1) {
  await cell("product-sheet", 3, 1, i, 0, packshots[i], { width: 560, height: 1000 });
}

// mascot: chroma-key the flat magenta background, despill edges, trim, save transparent PNG
{
  const input = file("mascot-chroma");
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  const [mr, mg, mb] = [255, 0, 255];
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const d = Math.sqrt((r - mr) ** 2 + (g - mg) ** 2 + (b - mb) ** 2);
    let alpha = 255;
    if (d < 135) alpha = 0;
    else if (d < 245) alpha = Math.round(((d - 135) / 110) * 255);
    if (alpha < 255) {
      // despill: pull magenta bleed out of semi-transparent edge pixels
      const bleed = Math.min(r, b) - g;
      if (bleed > 0) {
        out[i] = Math.max(0, r - bleed);
        out[i + 2] = Math.max(0, b - bleed);
      }
      out[i + 3] = alpha < 40 ? 0 : alpha;
    }
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .resize({ height: 1400 })
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(mascotDir, "mascot.png"));
  console.log("mascot/mascot.png");
}

console.log("done");
