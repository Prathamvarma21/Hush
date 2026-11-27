import path from "node:path";
import sharp from "sharp";

const OUT_OBJECTS = "/Users/mac/Caos Shop/public/images/objects";
const ARTIFACT_DIR =
  "/Users/mac/.gemini/antigravity/brain/63124e1c-c025-41cd-8aa7-60f761c2b62d";

const RENDER_SIZE = 768;
const FINAL_SIZE = 1024;
const SS = 2;

function knotPoint(t) {
  const x = Math.sin(t) + 2.0 * Math.sin(2.0 * t);
  const y = Math.cos(t) - 2.0 * Math.cos(2.0 * t);
  const z = -Math.sin(3.0 * t) * 1.12;
  const ax = 0.44;
  const ay = -0.36;
  const y1 = y * Math.cos(ax) - z * Math.sin(ax);
  const z1 = y * Math.sin(ax) + z * Math.cos(ax);
  const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
  const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
  return [x2 * 0.36, y1 * 0.36, z2 * 0.36];
}

// Precompute 40 coarse points to bracket global minimum on curve
const COARSE = 40;
const coarsePts = [];
for (let i = 0; i < COARSE; i++) {
  const t = (i / COARSE) * Math.PI * 2;
  coarsePts.push({ t, p: knotPoint(t) });
}

function distSqAt(px, py, pz, t) {
  const [kx, ky, kz] = knotPoint(t);
  const dx = px - kx, dy = py - ky, dz = pz - kz;
  return dx * dx + dy * dy + dz * dz;
}

// Exact smooth closest-point evaluation on parametric curve via coarse scan + ternary/golden refinement
function sdfKnot(px, py, pz) {
  const bound = Math.sqrt(px * px + py * py + pz * pz) - 1.54;
  if (bound > 0.3) return bound;

  // Find top 2 coarse candidates (in case knot crosses near itself)
  let bestI = 0, bestD2 = 1e9;
  let secI = 0, secD2 = 1e9;
  for (let i = 0; i < COARSE; i++) {
    const p = coarsePts[i].p;
    const dx = px - p[0], dy = py - p[1], dz = pz - p[2];
    const d2 = dx * dx + dy * dy + dz * dz;
    if (d2 < bestD2) {
      secD2 = bestD2; secI = bestI;
      bestD2 = d2; bestI = i;
    } else if (d2 < secD2) {
      secD2 = d2; secI = i;
    }
  }

  const refine = (centerIdx) => {
    const step = (Math.PI * 2) / COARSE;
    let a = coarsePts[centerIdx].t - step;
    let b = coarsePts[centerIdx].t + step;
    for (let it = 0; it < 7; it++) {
      const m1 = a + (b - a) * 0.382;
      const m2 = a + (b - a) * 0.618;
      if (distSqAt(px, py, pz, m1) < distSqAt(px, py, pz, m2)) {
        b = m2;
      } else {
        a = m1;
      }
    }
    const tOpt = 0.5 * (a + b);
    const d = Math.sqrt(distSqAt(px, py, pz, tOpt));
    const r = 0.215 + 0.03 * Math.sin(3.0 * tOpt + 0.5);
    return d - r;
  };

  const d1 = refine(bestI);
  // Only refine second candidate if it's potentially close
  if (Math.sqrt(secD2) - 0.55 < d1) {
    return Math.min(d1, refine(secI));
  }
  return d1;
}

function calcNormal(x, y, z) {
  const e = 0.0022;
  const dx = sdfKnot(x + e, y, z) - sdfKnot(x - e, y, z);
  const dy = sdfKnot(x, y + e, z) - sdfKnot(x, y - e, z);
  const dz = sdfKnot(x, y, z + e) - sdfKnot(x, y, z - e);
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
  return [dx / len, dy / len, dz / len];
}

function sampleStudioEnv(rx, ry, rz) {
  const up = Math.max(-1, Math.min(1, ry));
  let r, g, b;
  if (up > 0.06) {
    const t = Math.pow(up, 0.55);
    r = 0.16 + t * 0.72;
    g = 0.17 + t * 0.73;
    b = 0.19 + t * 0.75;
  } else if (up < -0.06) {
    const t = Math.pow(-up, 0.75);
    r = 0.10 + t * 0.80;
    g = 0.10 + t * 0.58;
    b = 0.12 + t * 0.66;
  } else {
    r = 0.07; g = 0.075; b = 0.085;
  }

  const d1 = rx * -0.58 + ry * 0.65 + rz * 0.49;
  if (d1 > 0.80) {
    const box = Math.pow((d1 - 0.80) / 0.20, 0.65) * 2.4;
    r += box; g += box; b += box * 1.02;
  }
  const d2 = rx * 0.86 + ry * 0.22 + rz * 0.46;
  if (d2 > 0.87) {
    const strip = Math.pow((d2 - 0.87) / 0.13, 0.8) * 2.1;
    r += strip * 1.02; g += strip * 0.98; b += strip;
  }
  const d3 = rx * 0.48 + ry * -0.62 + rz * 0.62;
  if (d3 > 0.72) {
    const fill = Math.pow((d3 - 0.72) / 0.28, 0.9) * 0.85;
    r += fill * 0.92; g += fill * 0.54; b += fill * 0.68;
  }
  return [r, g, b];
}

function acesToneMap(x) {
  const a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return Math.max(0, Math.min(1, (x * (a * x + b)) / (x * (c * x + d) + e)));
}

function tracePixel(u, v) {
  const rox = 0, roy = 0, roz = 3.65;
  const fov = 0.42;
  let rdx = u * fov, rdy = v * fov, rdz = -1.0;
  const invLen = 1 / Math.sqrt(rdx * rdx + rdy * rdy + rdz * rdz);
  rdx *= invLen; rdy *= invLen; rdz *= invLen;

  let t = 1.4;
  let hit = false;
  for (let step = 0; step < 54; step++) {
    const d = sdfKnot(rox + rdx * t, roy + rdy * t, roz + rdz * t);
    if (d < 0.0016) { hit = true; break; }
    if (t > 5.8) break;
    t += d * 0.88;
  }
  if (!hit) return [0, 0, 0, 0];

  const px = rox + rdx * t, py = roy + rdy * t, pz = roz + rdz * t;
  const [nx, ny, nz] = calcNormal(px, py, pz);
  const ndotv = Math.max(0.001, -(rdx * nx + rdy * ny + rdz * nz));
  const rdotn = rdx * nx + rdy * ny + rdz * nz;
  const rx = rdx - 2 * rdotn * nx;
  const ry = rdy - 2 * rdotn * ny;
  const rz = rdz - 2 * rdotn * nz;

  const ao = Math.max(0.42, Math.min(1, 0.42 + 0.58 * (sdfKnot(px + nx * 0.16, py + ny * 0.16, pz + nz * 0.16) / 0.16)));
  const [er, eg, eb] = sampleStudioEnv(rx, ry, rz);
  const fresnel = 0.88 + 0.12 * Math.pow(1.0 - ndotv, 5.0);

  return [
    Math.pow(acesToneMap(er * ao * fresnel * 1.05), 1 / 2.2) * 255,
    Math.pow(acesToneMap(eg * ao * fresnel * 1.05), 1 / 2.2) * 255,
    Math.pow(acesToneMap(eb * ao * fresnel * 1.06), 1 / 2.2) * 255,
    255,
  ];
}

const buf = Buffer.alloc(RENDER_SIZE * RENDER_SIZE * 4);
const start = Date.now();
for (let y = 0; y < RENDER_SIZE; y++) {
  for (let x = 0; x < RENDER_SIZE; x++) {
    let accR = 0, accG = 0, accB = 0, accA = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const u = ((x + (sx + 0.5) / SS) / RENDER_SIZE) * 2 - 1;
        const v = -(((y + (sy + 0.5) / SS) / RENDER_SIZE) * 2 - 1);
        const [r, g, b, a] = tracePixel(u, v);
        if (a > 0) { accR += r; accG += g; accB += b; accA += a; }
      }
    }
    const idx = (y * RENDER_SIZE + x) * 4;
    if (accA === 0) {
      buf[idx] = 0; buf[idx + 1] = 0; buf[idx + 2] = 0; buf[idx + 3] = 0;
    } else {
      const hits = accA / 255;
      buf[idx] = Math.round(Math.min(255, accR / hits));
      buf[idx + 1] = Math.round(Math.min(255, accG / hits));
      buf[idx + 2] = Math.round(Math.min(255, accB / hits));
      buf[idx + 3] = Math.round(accA / (SS * SS));
    }
  }
}

const upscaled = await sharp(buf, { raw: { width: RENDER_SIZE, height: RENDER_SIZE, channels: 4 } })
  .resize(FINAL_SIZE, FINAL_SIZE, { kernel: "lanczos3" })
  .png()
  .toBuffer();

await sharp(upscaled).webp({ quality: 95, alphaQuality: 100 }).toFile(path.join(OUT_OBJECTS, "chrome-knot.webp"));
await sharp(upscaled).png({ compressionLevel: 9 }).toFile(path.join(OUT_OBJECTS, "chrome-knot.png"));
await sharp(upscaled).png().toFile(path.join(ARTIFACT_DIR, "scratch", "chrome-knot-preview.png"));
console.log(`C-infinity smooth chrome-knot rendered in ${((Date.now() - start) / 1000).toFixed(2)}s`);
