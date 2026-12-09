import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.resolve(root, "../vibe_images");
const outDir = path.join(root, "public/art");

const order = ["maple", "citrus", "berry", "cocoa", "honey", "fig", "green", "tropic"];

const source = (name) => {
  const hit = fs.readdirSync(srcDir).find((file) => file.startsWith(`label-${name}_`));
  if (!hit) throw new Error(`missing source for ${name}`);
  return path.join(srcDir, hit);
};

const CREAM = { r: 243, g: 230, b: 205 };
const MAGENTA = [255, 0, 255];

async function keyed(input, out) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = info.width * info.height;
  for (let i = 0; i < px; i++) {
    const o = i * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const d = Math.hypot(r - MAGENTA[0], g - MAGENTA[1], b - MAGENTA[2]);
    let alpha = 255;
    if (d < 120) alpha = 0;
    else if (d < 200) alpha = Math.round(((d - 120) / 80) * 255);
    data[o] = CREAM.r;
    data[o + 1] = CREAM.g;
    data[o + 2] = CREAM.b;
    data[o + 3] = alpha;
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .resize({ height: 640 })
    .png({ compressionLevel: 9 })
    .toFile(out);
}

for (const [index, name] of order.entries()) {
  const out = path.join(outDir, `label-logo-${index + 1}.png`);
  await keyed(source(name), out);
  console.log(`label-logo-${index + 1}.png <- label-${name}`);
}
