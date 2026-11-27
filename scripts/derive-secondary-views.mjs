import path from "node:path";
import sharp from "sharp";

const OUT_PRODUCTS = "/Users/mac/Caos Shop/public/images/products";

/**
 * Generates seamless transparent macro detail & elevated studio crop views
 * with radial/edge alpha feathering so zero rectangular crop lines appear on
 * curved arches or blush backgrounds.
 */
async function createDetailView(sourceName, outName, cropRect, mode = "side") {
  const srcPath = path.join(OUT_PRODUCTS, `${sourceName}.png`);
  const { data, info } = await sharp(srcPath)
    .extract(cropRect)
    .resize(1024, 1024, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = new Uint8ClampedArray(data);
  const { width, height, channels } = info;

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const o = (y * width + x) * channels;
      if (rgba[o + 3] === 0) continue;

      let mask = 1;
      if (mode === "loupe") {
        // Circular atelier macro loupe: full crisp detail in center, smooth melt to alpha 0 before edges
        const dx = nx - 0.5;
        const dy = ny - 0.5;
        const r = Math.sqrt(dx * dx + dy * dy);
        if (r > 0.34) {
          const t = Math.min(1, (r - 0.34) / 0.14);
          mask = Math.pow(Math.max(0, 1 - t), 1.7);
        }
      } else {
        // Upper silhouette elevated crop: fade left/right/bottom smoothly where bag reaches crop edge
        const edgeX = Math.min(nx, 1 - nx);
        const edgeBottom = 1 - ny;
        if (edgeX < 0.14) {
          mask *= Math.pow(edgeX / 0.14, 1.5);
        }
        if (edgeBottom < 0.22) {
          mask *= Math.pow(edgeBottom / 0.22, 1.7);
        }
      }
      rgba[o + 3] = Math.round(rgba[o + 3] * mask);
    }
  }

  const buf = await sharp(Buffer.from(rgba), {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp(buf)
    .webp({ quality: 95, alphaQuality: 100 })
    .toFile(path.join(OUT_PRODUCTS, `${outName}.webp`));
  await sharp(buf)
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_PRODUCTS, `${outName}.png`));

  console.log(`[DETAIL OK] ${outName} (${mode})`);
}

await createDetailView("naomi-front", "naomi-side", { left: 110, top: 20, width: 800, height: 800 }, "side");
await createDetailView("naomi-front", "naomi-detail", { left: 260, top: 320, width: 520, height: 520 }, "loupe");
await createDetailView("sabrina-front", "sabrina-side", { left: 110, top: 30, width: 800, height: 800 }, "side");
await createDetailView("brielle-front", "brielle-side", { left: 110, top: 30, width: 800, height: 800 }, "side");
await createDetailView("celeste-front", "celeste-side", { left: 160, top: 40, width: 780, height: 780 }, "side");
await createDetailView("nova-front", "nova-side", { left: 120, top: 30, width: 780, height: 780 }, "side");
