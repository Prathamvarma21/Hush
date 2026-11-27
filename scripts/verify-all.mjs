import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "/Users/mac/Caos Shop";
const SCRATCH_DIR =
  "/Users/mac/.gemini/antigravity/brain/63124e1c-c025-41cd-8aa7-60f761c2b62d/scratch";

const EXPECTED_HTML_FILES = [
  ".next/server/app/index.html",
  ".next/server/app/shop.html",
  ".next/server/app/collections.html",
  ".next/server/app/collections/the-chrome-edit.html",
  ".next/server/app/collections/think-pink.html",
  ".next/server/app/collections/beyond-the-ordinary.html",
  ".next/server/app/product/sabrina.html",
  ".next/server/app/product/brielle.html",
  ".next/server/app/product/naomi.html",
  ".next/server/app/product/celeste.html",
  ".next/server/app/product/nova.html",
  ".next/server/app/about.html",
  ".next/server/app/wishlist.html",
  ".next/server/app/cart.html",
  ".next/server/app/search.html",
  ".next/server/app/contact.html",
  ".next/server/app/checkout.html",
  ".next/server/app/shipping-returns.html",
  ".next/server/app/privacy-policy.html",
];

let failed = 0;

console.log("--- 1. Static Prerendered HTML & Reference Audit ---");
const discoveredAssets = new Set();
for (const rel of EXPECTED_HTML_FILES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    console.error(`[FAIL] Missing prerendered page: ${rel}`);
    failed++;
    continue;
  }
  const html = fs.readFileSync(abs, "utf8");
  const hasError = html.includes("__next_error__");
  if (hasError) {
    console.error(`[FAIL] ${rel} contains __next_error__`);
    failed++;
  } else {
    console.log(`[PASS] ${rel} (${(html.length / 1024).toFixed(1)} KB)`);
  }

  for (const m of html.matchAll(/\/images\/[a-zA-Z0-9_./-]+/g)) {
    discoveredAssets.add(m[0]);
  }
}

console.log("\n--- 2. Referenced Asset File Verification ---");
const PUBLIC_ASSETS = [
  "/images/products/sabrina-front.webp",
  "/images/products/sabrina-side.webp",
  "/images/products/sabrina-editorial.webp",
  "/images/products/brielle-front.webp",
  "/images/products/brielle-side.webp",
  "/images/products/brielle-editorial.webp",
  "/images/products/naomi-front.webp",
  "/images/products/naomi-side.webp",
  "/images/products/naomi-detail.webp",
  "/images/products/naomi-editorial.webp",
  "/images/products/celeste-front.webp",
  "/images/products/celeste-side.webp",
  "/images/products/celeste-editorial.webp",
  "/images/products/nova-front.webp",
  "/images/products/nova-side.webp",
  "/images/products/nova-editorial.webp",
  "/images/objects/chrome-sculpture.webp",
  "/images/objects/pink-spiral.webp",
  "/images/objects/chrome-heart.webp",
  "/images/objects/chrome-ribbon.webp",
  "/images/objects/pink-bubbles.webp",
  "/images/objects/chrome-knot.webp",
  "/images/campaign/universe-chrome-mannequin.png",
  "/images/campaign/universe-pink-surreal.png",
  "/images/campaign/collection-chrome-edit.png",
  "/images/campaign/collection-think-pink.png",
  "/images/campaign/collection-beyond-ordinary.png",
  "/images/campaign/campaign-01.png",
  "/images/campaign/campaign-02.png",
  "/images/campaign/campaign-03.png",
  "/images/campaign/campaign-04.png",
  "/images/campaign/campaign-05.png",
  "/images/campaign/campaign-06.png",
];

for (const asset of new Set([...PUBLIC_ASSETS, ...discoveredAssets])) {
  const cleanAsset = asset.split("&")[0].split('"')[0];
  const diskPath = path.join(ROOT, "public", cleanAsset);
  if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size < 1000) {
    console.error(`[FAIL] Missing or empty asset: ${cleanAsset}`);
    failed++;
  } else {
    console.log(`[PASS] Asset ${cleanAsset}: ${(fs.statSync(diskPath).size / 1024).toFixed(1)} KB`);
  }
}

console.log("\n--- 3. Genuine Alpha Transparency Verification ---");
const ALPHA_ASSETS = [
  "public/images/products/sabrina-front.webp",
  "public/images/products/sabrina-side.webp",
  "public/images/products/brielle-front.webp",
  "public/images/products/brielle-side.webp",
  "public/images/products/naomi-front.webp",
  "public/images/products/naomi-side.webp",
  "public/images/products/naomi-detail.webp",
  "public/images/products/celeste-front.webp",
  "public/images/products/celeste-side.webp",
  "public/images/products/nova-front.webp",
  "public/images/products/nova-side.webp",
  "public/images/objects/chrome-sculpture.webp",
  "public/images/objects/pink-spiral.webp",
  "public/images/objects/chrome-heart.webp",
  "public/images/objects/chrome-ribbon.webp",
  "public/images/objects/pink-bubbles.webp",
  "public/images/objects/chrome-knot.webp",
];

for (const rel of ALPHA_ASSETS) {
  const abs = path.join(ROOT, rel);
  const { data, info } = await sharp(abs).raw().toBuffer({ resolveWithObject: true });
  const hasAlpha = info.channels === 4;
  const cornerA = hasAlpha ? data[3] : 255;
  let zeroCount = 0;
  if (hasAlpha) {
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) zeroCount++;
    }
  }
  const pct = ((zeroCount / (info.width * info.height)) * 100).toFixed(1);
  if (!hasAlpha || cornerA !== 0 || Number(pct) < 20) {
    console.error(`[FAIL] Alpha check ${rel}: channels=${info.channels}, cornerA=${cornerA}, alpha0=${pct}%`);
    failed++;
  } else {
    console.log(`[PASS] Alpha ${rel}: ${info.width}x${info.height}, cornerA=0, transparent=${pct}%`);
  }
}

console.log("\n--- 4. Render HUSH Wordmark Preview ---");
const wordmarkSrc = fs.readFileSync(
  path.join(ROOT, "src/components/brand/HushWordmark.tsx"),
  "utf8"
);
const pathsMatch = wordmarkSrc.match(/<path[\s\S]*?\/>/g) || [];
const pathsPink = pathsMatch.map((p) => p.replaceAll("{fill}", '"#DB859F"')).join("\n");
const pathsWhite = pathsMatch.map((p) => p.replaceAll("{fill}", '"#FFFFFF"')).join("\n");

const wordmarkSvg = `<svg width="940" height="520" viewBox="0 0 940 520" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="940" height="260" fill="#FFFFFF"/>
  <g transform="translate(52, 20)">
    <svg width="836" height="220" viewBox="0 0 836 220">${pathsPink}</svg>
  </g>
  <rect x="0" y="260" width="940" height="260" fill="#DB859F"/>
  <g transform="translate(52, 280)">
    <svg width="836" height="220" viewBox="0 0 836 220">${pathsWhite}</svg>
  </g>
</svg>`;
const wordmarkPreview = path.join(SCRATCH_DIR, "wordmark-preview.png");
await sharp(Buffer.from(wordmarkSvg)).png().toFile(wordmarkPreview);
console.log("Saved wordmark preview:", wordmarkPreview);

if (failed > 0) {
  console.error(`\nVERIFICATION FAILED: ${failed} issue(s)`);
  process.exit(1);
}
console.log("\nALL VERIFICATION CHECKS PASSED!");
