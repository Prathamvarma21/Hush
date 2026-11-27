import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "/Users/mac/.gemini/antigravity/brain/63124e1c-c025-41cd-8aa7-60f761c2b62d";
const OUT_PRODUCTS = "/Users/mac/Caos Shop/public/images/products";
const OUT_OBJECTS = "/Users/mac/Caos Shop/public/images/objects";
const SCRATCH_DIR = path.join(ARTIFACT_DIR, "scratch");

fs.mkdirSync(OUT_PRODUCTS, { recursive: true });
fs.mkdirSync(OUT_OBJECTS, { recursive: true });
fs.mkdirSync(SCRATCH_DIR, { recursive: true });

async function extractTransparentAsset(job) {
  const inputPath = path.join(ARTIFACT_DIR, job.input);
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const total = width * height;
  const rgba = new Uint8ClampedArray(data);

  const corners = [
    0,
    (width - 1) * channels,
    (height - 1) * width * channels,
    ((height - 1) * width + (width - 1)) * channels,
  ];
  let bgR = 0,
    bgG = 0,
    bgB = 0;
  for (const idx of corners) {
    bgR += rgba[idx];
    bgG += rgba[idx + 1];
    bgB += rgba[idx + 2];
  }
  bgR /= 4;
  bgG /= 4;
  bgB /= 4;
  if (job.bgColor) {
    [bgR, bgG, bgB] = job.bgColor;
  }

  const colorDist = (pIdx) => {
    const o = pIdx * channels;
    const dr = rgba[o] - bgR;
    const dg = rgba[o + 1] - bgG;
    const db = rgba[o + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const luma = (pIdx) => {
    const o = pIdx * channels;
    return 0.299 * rgba[o] + 0.587 * rgba[o + 1] + 0.114 * rgba[o + 2];
  };

  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0,
    tail = 0;

  const trySeed = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const p = y * width + x;
    if (visited[p]) return;
    if (colorDist(p) <= job.floodTol) {
      visited[p] = 1;
      isBg[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < width; x++) {
    trySeed(x, 0);
    trySeed(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    trySeed(0, y);
    trySeed(width - 1, y);
  }

  if (job.extraSeeds) {
    for (const [sxNorm, syNorm] of job.extraSeeds) {
      trySeed(Math.round(sxNorm * width), Math.round(syNorm * height));
    }
  }

  if (job.autoHoles) {
    for (let y = Math.round(height * 0.14); y < Math.round(height * 0.84); y += 6) {
      for (let x = Math.round(width * 0.18); x < Math.round(width * 0.82); x += 6) {
        const p = y * width + x;
        if (!visited[p] && colorDist(p) <= job.holeTol) {
          let maxLocalDist = 0;
          for (let dy = -2; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
              const np = (y + dy) * width + (x + dx);
              const d = colorDist(np);
              if (d > maxLocalDist) maxLocalDist = d;
            }
          }
          if (maxLocalDist <= job.holeTol) {
            trySeed(x, y);
          }
        }
      }
    }
  }

  const dirs = [-1, 1, -width, width];
  while (head < tail) {
    const p = queue[head++];
    const px = p % width;
    const py = (p - px) / width;
    for (let d = 0; d < 4; d++) {
      if (d === 0 && px === 0) continue;
      if (d === 1 && px === width - 1) continue;
      if (d === 2 && py === 0) continue;
      if (d === 3 && py === height - 1) continue;
      const np = p + dirs[d];
      if (visited[np]) continue;
      const dist = colorDist(np);
      if (dist <= job.floodTol) {
        if (job.gradStop && Math.abs(luma(p) - luma(np)) > job.gradStop && dist > job.floodTol * 0.35) {
          continue;
        }
        visited[np] = 1;
        isBg[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  // Optional 1-2px erosion into residual edge halo (useful for gradient rim like chrome-heart)
  if (job.erodeSteps && job.erodeSteps > 0) {
    for (let step = 0; step < job.erodeSteps; step++) {
      const toClear = [];
      for (let p = 0; p < total; p++) {
        if (isBg[p]) continue;
        const px = p % width;
        const py = (p - px) / width;
        let touchesBg = false;
        if (px > 0 && isBg[p - 1]) touchesBg = true;
        else if (px < width - 1 && isBg[p + 1]) touchesBg = true;
        else if (py > 0 && isBg[p - width]) touchesBg = true;
        else if (py < height - 1 && isBg[p + width]) touchesBg = true;
        if (touchesBg && colorDist(p) < (job.erodeTol ?? 85)) {
          toClear.push(p);
        }
      }
      for (const p of toClear) isBg[p] = 1;
    }
  }

  const feather = job.feather ?? 3;
  const distToBg = new Uint8Array(total);
  distToBg.fill(255);
  const fQueue = [];
  for (let p = 0; p < total; p++) {
    if (isBg[p]) {
      distToBg[p] = 0;
      fQueue.push(p);
    }
  }

  let ringStart = 0;
  for (let step = 1; step <= feather; step++) {
    const ringEnd = fQueue.length;
    for (let i = ringStart; i < ringEnd; i++) {
      const p = fQueue[i];
      const px = p % width;
      const py = (p - px) / width;
      for (let d = 0; d < 4; d++) {
        if (d === 0 && px === 0) continue;
        if (d === 1 && px === width - 1) continue;
        if (d === 2 && py === 0) continue;
        if (d === 3 && py === height - 1) continue;
        const np = p + dirs[d];
        if (distToBg[np] === 255) {
          distToBg[np] = step;
          fQueue.push(np);
        }
      }
    }
    ringStart = ringEnd;
  }

  for (let p = 0; p < total; p++) {
    const o = p * channels;
    const dBg = distToBg[p];
    if (dBg === 0) {
      rgba[o + 3] = 0;
      continue;
    }

    const dist = colorDist(p);
    let alpha = 255;

    if (job.translucentGlass && dist < job.glassFadeMax) {
      const t = Math.max(0, Math.min(1, (dist - job.glassFadeMin) / (job.glassFadeMax - job.glassFadeMin)));
      alpha = Math.round(75 + t * 180);
    }

    if (dBg <= feather) {
      const ringFactor = dBg / (feather + 1);
      const colorFactor = Math.min(1, Math.max(0, (dist - job.edgeMin) / Math.max(1, job.edgeMax - job.edgeMin)));
      const blended = Math.min(1, ringFactor * 0.55 + colorFactor * 0.65);
      alpha = Math.min(alpha, Math.round(blended * 255));

      if (alpha > 8 && alpha < 245) {
        const aNorm = alpha / 255;
        for (let c = 0; c < 3; c++) {
          const bgC = c === 0 ? bgR : c === 1 ? bgG : bgB;
          const fgC = (rgba[o + c] - (1 - aNorm) * bgC) / Math.max(0.28, aNorm);
          rgba[o + c] = Math.max(0, Math.min(255, Math.round(fgC)));
        }
      }
    }

    rgba[o + 3] = alpha;
  }

  if (job.trimBottomShadow) {
    const yStart = Math.round(height * job.trimBottomShadow.yStart);
    for (let y = yStart; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const p = y * width + x;
        const o = p * channels;
        if (rgba[o + 3] === 0) continue;
        const r = rgba[o], g = rgba[o + 1], b = rgba[o + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        if (mx - mn < 14 && (r + g + b) / 3 > job.trimBottomShadow.lumaMin) {
          rgba[o + 3] = 0;
        }
      }
    }
  }

  const rawBuffer = Buffer.from(rgba);
  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = rgba[(y * width + x) * channels + 3];
      if (a > 12) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = Math.max(1, maxX - minX + 1);
  const cropH = Math.max(1, maxY - minY + 1);
  const outSize = job.outSize ?? 1024;
  const innerSize = Math.round(outSize * 0.88);

  const croppedBuf = await sharp(rawBuffer, {
    raw: { width, height, channels: 4 },
  })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .resize(innerSize, innerSize, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const meta = await sharp(croppedBuf).metadata();
  const padL = Math.floor((outSize - meta.width) / 2);
  const padR = outSize - meta.width - padL;
  const padT = Math.floor((outSize - meta.height) / 2);
  const padB = outSize - meta.height - padT;

  const finalSquare = await sharp(croppedBuf)
    .extend({
      top: padT,
      bottom: padB,
      left: padL,
      right: padR,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const outWebp = path.join(job.outDir, `${job.name}.webp`);
  const outPng = path.join(job.outDir, `${job.name}.png`);

  await sharp(finalSquare).webp({ quality: 95, alphaQuality: 100 }).toFile(outWebp);
  await sharp(finalSquare).png({ compressionLevel: 9 }).toFile(outPng);

  const check = await sharp(outWebp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let transparentCount = 0;
  for (let i = 3; i < check.data.length; i += 4) {
    if (check.data[i] === 0) transparentCount++;
  }
  const pct = ((transparentCount / (check.info.width * check.info.height)) * 100).toFixed(1);
  console.log(
    `[OK] ${job.name}: ${check.info.width}x${check.info.height}, alpha0=${pct}%, cornerAlpha=${check.data[3]}`
  );
  return outPng;
}

async function buildAuditContactSheet(items) {
  const cell = 360;
  const cols = 4;
  const rows = items.length;
  const W = cols * cell;
  const H = rows * cell;

  let rects = "";
  for (let r = 0; r < rows; r++) {
    const y = r * cell;
    rects += `<rect x="0" y="${y}" width="${cell}" height="${cell}" fill="#FFFFFF"/>`;
    rects += `<rect x="${cell}" y="${y}" width="${cell}" height="${cell}" fill="#DB859F"/>`;
    rects += `<rect x="${cell * 2}" y="${y}" width="${cell}" height="${cell}" fill="#111111"/>`;
    const cs = 20;
    for (let cy = 0; cy < cell; cy += cs) {
      for (let cx = 0; cx < cell; cx += cs) {
        const dark = ((cx / cs + cy / cs) % 2) === 0;
        rects += `<rect x="${cell * 3 + cx}" y="${y + cy}" width="${cs}" height="${cs}" fill="${dark ? "#D6D8DC" : "#F5F5F7"}"/>`;
      }
    }
  }
  const bgSvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`
  );

  const composites = [];
  for (let r = 0; r < rows; r++) {
    const resized = await sharp(items[r].path)
      .resize(cell - 24, cell - 24, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();
    for (let c = 0; c < cols; c++) {
      composites.push({ input: resized, left: c * cell + 12, top: r * cell + 12 });
    }
  }

  const outAudit = path.join(SCRATCH_DIR, "cutout-audit.png");
  await sharp(bgSvg).composite(composites).png().toFile(outAudit);
  console.log("Audit sheet saved:", outAudit);
}

const JOBS = [
  {
    name: "naomi-front",
    input: "naomi_front_clean_1795761997378.jpg",
    outDir: OUT_PRODUCTS,
    floodTol: 30,
    holeTol: 18,
    autoHoles: true,
    extraSeeds: [[0.5, 0.24]],
    edgeMin: 16,
    edgeMax: 44,
    feather: 3,
    trimBottomShadow: { yStart: 0.85, lumaMin: 205 },
  },
  {
    name: "sabrina-front",
    input: "sabrina_front_1795761984832.jpg",
    outDir: OUT_PRODUCTS,
    floodTol: 26,
    holeTol: 16,
    autoHoles: true,
    extraSeeds: [[0.5, 0.25]],
    gradStop: 18,
    edgeMin: 14,
    edgeMax: 40,
    feather: 2,
    trimBottomShadow: { yStart: 0.87, lumaMin: 210 },
  },
  {
    name: "brielle-front",
    input: "brielle_front_1795761986498.jpg",
    outDir: OUT_PRODUCTS,
    floodTol: 42,
    holeTol: 0,
    autoHoles: false,
    extraSeeds: [
      [0.52, 0.28],
      [0.42, 0.30],
      [0.58, 0.25],
    ],
    gradStop: 22,
    edgeMin: 18,
    edgeMax: 52,
    feather: 3,
  },
  {
    name: "celeste-front",
    input: "celeste_front_final_1795762021386.jpg",
    outDir: OUT_PRODUCTS,
    floodTol: 28,
    holeTol: 16,
    autoHoles: true,
    extraSeeds: [[0.5, 0.34]],
    edgeMin: 14,
    edgeMax: 42,
    feather: 3,
    trimBottomShadow: { yStart: 0.82, lumaMin: 215 },
  },
  {
    name: "nova-front",
    input: "nova_front_1795761987386.jpg",
    outDir: OUT_PRODUCTS,
    floodTol: 28,
    holeTol: 18,
    autoHoles: true,
    extraSeeds: [[0.5, 0.26]],
    edgeMin: 14,
    edgeMax: 42,
    feather: 2,
    trimBottomShadow: { yStart: 0.84, lumaMin: 205 },
  },
  {
    name: "chrome-sculpture",
    input: "obj_chrome_sculpture_1795761990031.jpg",
    outDir: OUT_OBJECTS,
    floodTol: 26,
    holeTol: 16,
    autoHoles: true,
    gradStop: 16,
    erodeSteps: 1,
    erodeTol: 36,
    edgeMin: 18,
    edgeMax: 48,
    feather: 3,
  },
  {
    name: "pink-spiral",
    input: "obj_pink_spiral_1795762027540.jpg",
    outDir: OUT_OBJECTS,
    floodTol: 26,
    holeTol: 16,
    autoHoles: true,
    edgeMin: 12,
    edgeMax: 42,
    feather: 3,
    translucentGlass: true,
    glassFadeMin: 14,
    glassFadeMax: 78,
  },
  {
    name: "chrome-heart",
    input: "obj_chrome_heart_1795762027944.jpg",
    outDir: OUT_OBJECTS,
    floodTol: 48,
    holeTol: 18,
    autoHoles: false,
    erodeSteps: 4,
    erodeTol: 68,
    edgeMin: 30,
    edgeMax: 78,
    feather: 4,
  },
  {
    name: "chrome-ribbon",
    input: "obj_chrome_ribbon_1795762029605.jpg",
    outDir: OUT_OBJECTS,
    floodTol: 24,
    holeTol: 14,
    autoHoles: true,
    gradStop: 15,
    edgeMin: 12,
    edgeMax: 36,
    feather: 2,
  },
  {
    name: "pink-bubbles",
    input: "obj_pink_bubbles_1795762031012.jpg",
    outDir: OUT_OBJECTS,
    floodTol: 25,
    holeTol: 14,
    autoHoles: true,
    edgeMin: 12,
    edgeMax: 40,
    feather: 3,
    translucentGlass: true,
    glassFadeMin: 12,
    glassFadeMax: 72,
  },
];

const results = [];
for (const job of JOBS) {
  const outPath = await extractTransparentAsset(job);
  results.push({ name: job.name, path: outPath });
}
await buildAuditContactSheet(results);
