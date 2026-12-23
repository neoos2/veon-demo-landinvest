// One-off: client photos (veon/research/images.json, downloaded to .img-src/) -> public/img/*.webp with srcset widths.
// Run manually: node scripts/optimize-images.mjs  (not part of `npm run build`).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve(".img-src");
const OUT = path.resolve("public/img");
fs.mkdirSync(OUT, { recursive: true });

/** name: output base, file: source, widths: srcset widths, sat: saturation multiplier */
const jobs = [
  { name: "plot-zubra", file: "znimok-ekrana-2026-12-01-174556-kontur-700x470-q80-gd.webp", widths: [360, 700] },
  { name: "plot-bryukhovychi", file: "znimok-ekrana-2025-05-12-151534-kontur-700x470-q80-gd.webp", widths: [160, 360, 700] },
  { name: "plot-pustomyty", file: "znimok-ekrana-2026-10-20-125800-kontur-700x470-q80-gd.webp", widths: [160, 360, 700] },
  { name: "house-northyard", file: "1-1-880x660-q80-gd.webp", widths: [160, 360, 600, 880] },
  { name: "house-townhouse", file: "1-700x470-q80-gd.webp", widths: [160, 360, 700] },
  { name: "build-video", file: "video-tna-sajt.00_41_37_04.still014-538x303-q80-gd.webp", widths: [360, 538] },
  { name: "build-render", file: "0002-538x303-q80-gd.webp", widths: [360, 538] },
  { name: "team-taras", file: "img_8496-657x876-q80-gd.webp", widths: [320, 657], sat: 0.85 },
  { name: "team-serhii", file: "img_8423-657x876-q80-gd.webp", widths: [320, 657], sat: 0.85 },
  { name: "team-volodymyr", file: "img_8462-1-657x876-q80-gd.webp", widths: [320, 657], sat: 0.85 },
  { name: "team-maryna", file: "img_8425-scaled-e1715162756585-657x876-q80-gd.webp", widths: [320, 657], sat: 0.85 },
];

const report = {};
for (const j of jobs) {
  const src = path.join(SRC, j.file);
  const meta = await sharp(src).metadata();
  report[j.name] = { w: meta.width, h: meta.height, widths: [] };
  for (const w of j.widths) {
    if (w > meta.width) continue;
    let p = sharp(src).resize({ width: w });
    if (j.sat) p = p.modulate({ saturation: j.sat });
    await p.webp({ quality: 74 }).toFile(path.join(OUT, `${j.name}-${w}.webp`));
    report[j.name].widths.push(w);
  }
}

// Logo: the original (white letters, yellow INVEST) for the dark footer, unchanged.
await sharp(path.join(SRC, "logo-h-new.webp")).webp({ lossless: true }).toFile(path.join(OUT, "logo-light.webp"));
// Logo for the light header: same shape, every pixel recoloured to ink #16211B, alpha kept.
// Reason: the original white letters disappear on #E9ECE4 (client decision pending, see concept.md).
const { data, info } = await sharp(path.join(SRC, "logo-h-new.webp")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) { data[i] = 0x16; data[i + 1] = 0x21; data[i + 2] = 0x1b; }
await sharp(data, { raw: info }).webp({ lossless: true }).toFile(path.join(OUT, "logo-ink.webp"));
report.logo = { w: info.width, h: info.height };

console.log(JSON.stringify(report, null, 1));
