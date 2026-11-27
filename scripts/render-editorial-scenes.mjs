import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_CAMPAIGN = "/Users/mac/Caos Shop/public/images/campaign";
const OUT_PRODUCTS = "/Users/mac/Caos Shop/public/images/products";
const OUT_OBJECTS = "/Users/mac/Caos Shop/public/images/objects";
const SCRATCH_DIR =
  "/Users/mac/.gemini/antigravity/brain/63124e1c-c025-41cd-8aa7-60f761c2b62d/scratch";

fs.mkdirSync(OUT_CAMPAIGN, { recursive: true });

function clamp(v, a = 0, b = 1) {
  return v < a ? a : v > b ? b : v;
}
function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}
function smin(a, b, k) {
  const h = clamp(0.5 + (0.5 * (b - a)) / k);
  return b * (1 - h) + a * h - k * h * (1 - h);
}

// Fast analytic SDF primitives
function sdSphere(px, py, pz, cx, cy, cz, r) {
  const dx = px - cx, dy = py - cy, dz = pz - cz;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}
function sdCylinderY(px, py, pz, cx, cy, cz, r, h) {
  const dx = px - cx, dz = pz - cz;
  const d1 = Math.sqrt(dx * dx + dz * dz) - r;
  const d2 = Math.abs(py - cy) - h;
  const ex = Math.max(d1, 0), ey = Math.max(d2, 0);
  return Math.min(Math.max(d1, d2), 0) + Math.sqrt(ex * ex + ey * ey);
}
function sdBox(px, py, pz, cx, cy, cz, bx, by, bz, r = 0) {
  const qx = Math.abs(px - cx) - bx + r;
  const qy = Math.abs(py - cy) - by + r;
  const qz = Math.abs(pz - cz) - bz + r;
  const ex = Math.max(qx, 0), ey = Math.max(qy, 0), ez = Math.max(qz, 0);
  return (
    Math.min(Math.max(qx, Math.max(qy, qz)), 0) +
    Math.sqrt(ex * ex + ey * ey + ez * ez) -
    r
  );
}
function sdCapsule(px, py, pz, ax, ay, az, bx, by, bz, r) {
  const pax = px - ax, pay = py - ay, paz = pz - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const h = clamp((pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz));
  const dx = pax - bax * h, dy = pay - bay * h, dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

function sampleStudioHDR(rx, ry, rz, palette = "pink") {
  let r, g, b;
  const up = clamp(ry, -1, 1);
  if (palette === "bw") {
    const t = smoothstep(-0.2, 0.9, up);
    r = g = b = 0.08 + t * 0.84;
    const s1 = rx * -0.55 + ry * 0.65 + rz * 0.52;
    if (s1 > 0.78) {
      const k = Math.pow((s1 - 0.78) / 0.22, 0.7) * 2.2;
      r += k; g += k; b += k;
    }
    const s2 = rx * 0.85 + ry * 0.25 + rz * 0.46;
    if (s2 > 0.86) {
      const k = Math.pow((s2 - 0.86) / 0.14, 0.8) * 1.9;
      r += k; g += k; b += k;
    }
    return [r, g, b];
  }

  if (palette === "chrome") {
    const t = smoothstep(-0.3, 0.95, up);
    r = 0.14 + t * 0.76;
    g = 0.15 + t * 0.75;
    b = 0.18 + t * 0.78;
    const s1 = rx * -0.55 + ry * 0.72 + rz * 0.42;
    if (s1 > 0.78) {
      const k = Math.pow((s1 - 0.78) / 0.22, 0.65) * 2.1;
      r += k; g += k; b += k * 1.02;
    }
    const s3 = rx * 0.5 + ry * -0.5 + rz * 0.7;
    if (s3 > 0.75) {
      const k = Math.pow((s3 - 0.75) / 0.25, 0.9) * 0.45;
      r += k * 0.95; g += k * 0.65; b += k * 0.76;
    }
    return [r, g, b];
  }

  // Blush pink + sunlit white studio dome
  const t = smoothstep(-0.4, 0.9, up);
  r = 0.92 + t * 0.08;
  g = 0.74 + t * 0.22;
  b = 0.80 + t * 0.17;
  const s1 = rx * -0.55 + ry * 0.72 + rz * 0.42;
  if (s1 > 0.75) {
    const k = Math.pow((s1 - 0.75) / 0.25, 0.7) * 1.4;
    r += k; g += k * 0.96; b += k * 0.98;
  }
  return [r, g, b];
}

function renderArchitecturalBackdrop(sceneCfg) {
  const { width, height, palette, mode } = sceneCfg;
  const rw = Math.round(width * 0.65);
  const rh = Math.round(height * 0.65);
  const buf = Buffer.alloc(rw * rh * 3);

  // Scene SDF: returns [dist, matId]
  // matId: 1 = matte plaster wall/floor, 2 = plinth, 3 = polished chrome object/mannequin, 4 = glass sphere
  function map(px, py, pz) {
    // Floor plane at y = -0.95
    let dFloor = py + 0.95;
    let bestD = dFloor;
    let mat = 1;

    // Curved back cyclorama wall at z = -2.45 (positive when camera at +z is in front)
    const dWall = (pz + 2.45) + 0.22 * Math.sin(px * 0.7);
    if (dWall < bestD) { bestD = dWall; mat = 1; }

    if (mode === "mannequin") {
      // Sculpted futuristic liquid chrome mannequin bust + torso on left-center
      let dMan = sdCapsule(px, py, pz, -0.34, -0.95, -0.42, -0.30, 0.35, -0.35, 0.33); // torso
      const dShoulder = sdCapsule(px, py, pz, -0.72, 0.36, -0.36, 0.12, 0.32, -0.30, 0.17);
      dMan = smin(dMan, dShoulder, 0.18);
      const dNeck = sdCapsule(px, py, pz, -0.30, 0.38, -0.34, -0.28, 0.82, -0.32, 0.11);
      dMan = smin(dMan, dNeck, 0.10);
      const dHead = sdSphere(px, py, pz, -0.27, 1.06, -0.30, 0.22);
      dMan = smin(dMan, dHead, 0.10);
      const dArm = sdCapsule(px, py, pz, 0.12, 0.32, -0.30, 0.28, -0.38, -0.15, 0.095);
      dMan = smin(dMan, dArm, 0.08);
      if (dMan < bestD) { bestD = dMan; mat = 3; }

      // Architectural chrome column on right
      const dCol = sdCylinderY(px, py, pz, 1.15, 0.1, -1.35, 0.34, 2.2);
      if (dCol < bestD) { bestD = dCol; mat = 2; }

      // Right pedestal
      const dPed = sdCylinderY(px, py, pz, 0.42, -0.78, -0.08, 0.44, 0.19);
      if (dPed < bestD) { bestD = dPed; mat = 2; }
    } else if (mode === "chrome-gallery") {
      // Mirror-chrome stepped pedestals & metallic monolith arches
      const dPed = sdCylinderY(px, py, pz, 0.0, -0.76, -0.05, 0.72, 0.20);
      if (dPed < bestD) { bestD = dPed; mat = 3; }
      const dMonL = sdBox(px, py, pz, -1.25, 0.3, -1.2, 0.42, 1.8, 0.28, 0.08);
      const dMonR = sdBox(px, py, pz, 1.25, 0.45, -1.4, 0.38, 1.9, 0.28, 0.08);
      const dArch = Math.min(dMonL, dMonR);
      if (dArch < bestD) { bestD = dArch; mat = 2; }
      const dOrb = sdSphere(px, py, pz, -0.78, 0.65, -0.55, 0.24);
      if (dOrb < bestD) { bestD = dOrb; mat = 3; }
    } else if (mode === "pink-plinth") {
      // Matte travertine/blush plinth + architectural curved column + glass spheres
      const dPed = sdCylinderY(px, py, pz, 0.0, -0.74, 0.0, 0.64, 0.22);
      if (dPed < bestD) { bestD = dPed; mat = 2; }
      const dCol = sdCylinderY(px, py, pz, -1.18, 0.3, -1.2, 0.36, 2.0);
      if (dCol < bestD) { bestD = dCol; mat = 2; }
      const dBlock = sdBox(px, py, pz, 1.15, 0.0, -1.15, 0.45, 1.4, 0.35, 0.06);
      if (dBlock < bestD) { bestD = dBlock; mat = 1; }
      const dOrb = sdSphere(px, py, pz, 0.72, -0.78, 0.22, 0.17);
      if (dOrb < bestD) { bestD = dOrb; mat = 3; }
    } else if (mode === "corridor") {
      // Deep gallery corridor with luminous central monolith and stepped riser
      const dMono = sdBox(px, py, pz, -0.15, 0.2, -1.35, 0.78, 1.55, 0.22, 0.06);
      if (dMono < bestD) { bestD = dMono; mat = 2; }
      const dPed = sdBox(px, py, pz, 0.38, -0.78, -0.10, 0.56, 0.18, 0.42, 0.04);
      if (dPed < bestD) { bestD = dPed; mat = 3; }
      const dSph = sdSphere(px, py, pz, -1.05, -0.68, -0.35, 0.27);
      if (dSph < bestD) { bestD = dSph; mat = 3; }
    } else {
      // Minimal curved studio pedestal & soft architectural pillar
      const dPed = sdCylinderY(px, py, pz, 0.0, -0.76, 0.0, 0.60, 0.20);
      if (dPed < bestD) { bestD = dPed; mat = 2; }
      const dArch = sdCylinderY(px, py, pz, 1.05, 0.4, -1.45, 0.48, 2.1);
      if (dArch < bestD) { bestD = dArch; mat = 1; }
      const dOrb = sdSphere(px, py, pz, -0.76, -0.80, 0.25, 0.15);
      if (dOrb < bestD) { bestD = dOrb; mat = 3; }
    }
    return [bestD, mat];
  }

  function calcNormal(x, y, z) {
    const e = 0.0025;
    const dx = map(x + e, y, z)[0] - map(x - e, y, z)[0];
    const dy = map(x, y + e, z)[0] - map(x, y - e, z)[0];
    const dz = map(x, y, z + e)[0] - map(x, y, z - e)[0];
    const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    return [dx / l, dy / l, dz / l];
  }

  function calcShadow(ox, oy, oz, lx, ly, lz) {
    let res = 1.0;
    let t = 0.03;
    for (let i = 0; i < 24; i++) {
      const h = map(ox + lx * t, oy + ly * t, oz + lz * t)[0];
      res = Math.min(res, (10.0 * h) / t);
      if (h < 0.002 || t > 3.2) break;
      t += Math.max(0.02, h);
    }
    return clamp(res, 0.22, 1.0);
  }

  const aspect = rw / rh;
  const rox = sceneCfg.camX ?? 0;
  const roy = sceneCfg.camY ?? 0.18;
  const roz = sceneCfg.camZ ?? 2.65;
  const lx = -0.45, ly = 0.78, lz = 0.43;
  const lLen = Math.sqrt(lx * lx + ly * ly + lz * lz);
  const Lx = lx / lLen, Ly = ly / lLen, Lz = lz / lLen;

  // Deterministic lightweight film grain hash
  let seed = sceneCfg.seed ?? 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) - 0.5;
  };

  for (let y = 0; y < rh; y++) {
    const v = -((y / rh) * 2 - 1);
    for (let x = 0; x < rw; x++) {
      const u = ((x / rw) * 2 - 1) * aspect;
      let rdx = u * 0.46, rdy = v * 0.46 - 0.06, rdz = -1.0;
      const inv = 1 / Math.sqrt(rdx * rdx + rdy * rdy + rdz * rdz);
      rdx *= inv; rdy *= inv; rdz *= inv;

      let t = 0.1;
      let hit = false;
      let mat = 1;
      for (let s = 0; s < 56; s++) {
        const [d, m] = map(rox + rdx * t, roy + rdy * t, roz + rdz * t);
        if (d < 0.0025) {
          hit = true;
          mat = m;
          break;
        }
        if (t > 8.5) break;
        t += d * 0.9;
      }

      let cr = 0.96, cg = 0.92, cb = 0.94;
      if (!hit) {
        [cr, cg, cb] = sampleStudioHDR(rdx, rdy, rdz, palette);
      } else {
        const px = rox + rdx * t, py = roy + rdy * t, pz = roz + rdz * t;
        const [nx, ny, nz] = calcNormal(px, py, pz);
        const ndotl = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
        const sh = calcShadow(px + nx * 0.01, py + ny * 0.01, pz + nz * 0.01, Lx, Ly, Lz);

        const rdotn = rdx * nx + rdy * ny + rdz * nz;
        const rx = rdx - 2 * rdotn * nx;
        const ry = rdy - 2 * rdotn * ny;
        const rz = rdz - 2 * rdotn * nz;
        const [er, eg, eb] = sampleStudioHDR(rx, ry, rz, palette);
        const ndotv = Math.max(0.01, -(rdx * nx + rdy * ny + rdz * nz));
        const fresnel = Math.pow(1 - ndotv, 4.0);

        // Ambient occlusion
        const ao = clamp(map(px + nx * 0.14, py + ny * 0.14, pz + nz * 0.14)[0] / 0.14, 0.35, 1.0);

        // Architectural sunlight louver pattern for editorial atmosphere
        const stripe = sceneCfg.sunStripes
          ? 0.85 + 0.18 * smoothstep(0.15, 0.85, Math.sin(px * 3.8 + py * 2.2))
          : 1.0;

        if (mat === 3) {
          // Polished liquid chrome
          const fChrome = 0.88 + 0.12 * fresnel;
          cr = er * fChrome * ao * 0.98;
          cg = eg * fChrome * ao * 0.98;
          cb = eb * fChrome * ao * 0.99;
        } else {
          // Material base color by palette & matId (high-key airy studio tones)
          let br, bg, bb;
          if (palette === "bw") {
            br = bg = bb = mat === 2 ? 0.84 : 0.94;
          } else if (palette === "chrome") {
            br = mat === 2 ? 0.88 : 0.97;
            bg = mat === 2 ? 0.89 : 0.96;
            bb = mat === 2 ? 0.91 : 0.98;
          } else if (palette === "white-gallery") {
            br = mat === 2 ? 0.98 : 0.99;
            bg = mat === 2 ? 0.93 : 0.97;
            bb = mat === 2 ? 0.95 : 0.98;
          } else {
            // Signature HUSH pink plaster palette (#FCE8EE / #F2B4C6 / #DB859F)
            br = mat === 2 ? 0.94 : 0.99;
            bg = mat === 2 ? 0.69 : 0.91;
            bb = mat === 2 ? 0.77 : 0.94;
          }

          const diff = (0.64 + 0.42 * ndotl * sh * stripe) * ao;
          const specAmt = mat === 2 ? 0.18 * fresnel : 0.05 * fresnel;
          cr = br * diff + er * specAmt;
          cg = bg * diff + eg * specAmt;
          cb = bb * diff + eb * specAmt;
        }
      }

      // Vignette & subtle 35mm organic film grain
      const dist2 = (x / rw - 0.5) ** 2 + (y / rh - 0.5) ** 2;
      const vig = 1.0 - dist2 * 0.24;
      const grain = rand() * 0.022;

      const idx = (y * rw + x) * 3;
      buf[idx] = clamp((Math.pow(clamp(cr * vig), 0.92) + grain) * 255, 0, 255);
      buf[idx + 1] = clamp((Math.pow(clamp(cg * vig), 0.92) + grain) * 255, 0, 255);
      buf[idx + 2] = clamp((Math.pow(clamp(cb * vig), 0.92) + grain) * 255, 0, 255);
    }
  }

  return sharp(buf, { raw: { width: rw, height: rh, channels: 3 } })
    .resize(width, height, { kernel: "lanczos3" })
    .png()
    .toBuffer();
}

/**
 * Composites real transparent handbag & 3D sculpture assets seamlessly into the
 * raytraced studio set with realistic soft contact shadow + subtle pedestal reflection.
 */
async function composeEditorialScene(cfg) {
  const bgBuf = await renderArchitecturalBackdrop(cfg);
  const layers = [];

  for (const item of cfg.items) {
    const assetPath = path.join(item.dir, `${item.file}.png`);
    const targetH = Math.round(cfg.height * item.scale);
    const resized = await sharp(assetPath)
      .resize(targetH, targetH, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();
    const meta = await sharp(resized).metadata();

    const left = Math.round(cfg.width * item.x - meta.width / 2);
    const top = Math.round(cfg.height * item.y - meta.height / 2);

    // Optional soft ground shadow beneath bag resting on pedestal
    if (item.shadow) {
      const sw = Math.round(meta.width * 0.68);
      const sh = Math.round(meta.height * 0.09);
      const shadowSvg = Buffer.from(
        `<svg width="${sw}" height="${sh}" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="g"><stop offset="0%" stop-color="rgba(17,17,17,0.34)"/><stop offset="100%" stop-color="rgba(17,17,17,0)"/></radialGradient></defs>
          <ellipse cx="${sw / 2}" cy="${sh / 2}" rx="${sw / 2}" ry="${sh / 2}" fill="url(#g)"/>
        </svg>`
      );
      layers.push({
        input: shadowSvg,
        left: Math.round(cfg.width * item.x - sw / 2),
        top: Math.round(top + meta.height * 0.89),
      });
    }

    // Optional subtle mirror pedestal reflection under bag
    if (item.reflect) {
      const refl = await sharp(resized)
        .flip()
        .modulate({ brightness: 0.72 })
        .blur(2.5)
        .raw()
        .toBuffer({ resolveWithObject: true });
      const rd = Uint8ClampedArray.from(refl.data);
      const rW = refl.info.width, rH = refl.info.height;
      for (let ry = 0; ry < rH; ry++) {
        const fade = Math.max(0, 0.24 * (1 - ry / (rH * 0.45)));
        for (let rx = 0; rx < rW; rx++) {
          const idx = (ry * rW + rx) * 4 + 3;
          rd[idx] = Math.round(rd[idx] * fade);
        }
      }
      const reflBuf = await sharp(Buffer.from(rd), { raw: { width: rW, height: rH, channels: 4 } })
        .png()
        .toBuffer();
      layers.push({
        input: reflBuf,
        left,
        top: Math.round(top + meta.height * 0.86),
      });
    }

    let finalItem = resized;
    if (cfg.monochromeItems) {
      finalItem = await sharp(resized).grayscale().modulate({ brightness: 1.05 }).toBuffer();
    }

    layers.push({ input: finalItem, left, top });
  }

  let output = sharp(bgBuf).composite(layers);
  if (cfg.grayscaleScene) {
    output = output.grayscale().linear(1.08, -6);
  }

  if (cfg.outFormat === "webp") {
    await output.webp({ quality: 92 }).toFile(cfg.outPath);
  } else {
    await output.png({ compressionLevel: 8 }).toFile(cfg.outPath);
  }
  console.log("[SCENE OK]", path.relative("/Users/mac/Caos Shop/public", cfg.outPath));
}

const SCENES = [
  // Section 05: Universe
  {
    outPath: path.join(OUT_CAMPAIGN, "universe-chrome-mannequin.png"),
    width: 960,
    height: 1200,
    palette: "bw",
    mode: "mannequin",
    grayscaleScene: true,
    monochromeItems: true,
    seed: 101,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-sculpture", x: 0.28, y: 0.34, scale: 0.28 },
      { dir: OUT_PRODUCTS, file: "sabrina-front", x: 0.62, y: 0.56, scale: 0.46, shadow: true, reflect: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "universe-pink-surreal.png"),
    width: 960,
    height: 1200,
    palette: "pink",
    mode: "pink-plinth",
    sunStripes: true,
    seed: 202,
    items: [
      { dir: OUT_OBJECTS, file: "pink-bubbles", x: 0.24, y: 0.30, scale: 0.34 },
      { dir: OUT_OBJECTS, file: "pink-spiral", x: 0.78, y: 0.34, scale: 0.30 },
      { dir: OUT_PRODUCTS, file: "naomi-front", x: 0.50, y: 0.55, scale: 0.48, shadow: true },
    ],
  },
  // Section 06: 3 Collections
  {
    outPath: path.join(OUT_CAMPAIGN, "collection-chrome-edit.png"),
    width: 960,
    height: 1200,
    palette: "chrome",
    mode: "chrome-gallery",
    seed: 301,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-ribbon", x: 0.24, y: 0.28, scale: 0.34 },
      { dir: OUT_PRODUCTS, file: "sabrina-front", x: 0.46, y: 0.56, scale: 0.48, shadow: true, reflect: true },
      { dir: OUT_OBJECTS, file: "chrome-knot", x: 0.78, y: 0.38, scale: 0.26 },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "collection-think-pink.png"),
    width: 960,
    height: 1200,
    palette: "pink",
    mode: "pink-plinth",
    sunStripes: true,
    seed: 302,
    items: [
      { dir: OUT_OBJECTS, file: "pink-spiral", x: 0.22, y: 0.28, scale: 0.34 },
      { dir: OUT_PRODUCTS, file: "naomi-front", x: 0.38, y: 0.57, scale: 0.44, shadow: true },
      { dir: OUT_PRODUCTS, file: "celeste-front", x: 0.72, y: 0.55, scale: 0.36, shadow: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "collection-beyond-ordinary.png"),
    width: 960,
    height: 1200,
    palette: "white-gallery",
    mode: "corridor",
    seed: 303,
    items: [
      { dir: OUT_OBJECTS, file: "pink-bubbles", x: 0.74, y: 0.27, scale: 0.30 },
      { dir: OUT_PRODUCTS, file: "brielle-front", x: 0.44, y: 0.55, scale: 0.48, shadow: true },
      { dir: OUT_PRODUCTS, file: "nova-front", x: 0.74, y: 0.62, scale: 0.30, shadow: true, reflect: true },
    ],
  },
  // Section 08: Campaign Gallery (6 varied sizes)
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-01.png"),
    width: 960,
    height: 1200,
    palette: "pink",
    mode: "pink-plinth",
    sunStripes: true,
    seed: 401,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-sculpture", x: 0.74, y: 0.26, scale: 0.32 },
      { dir: OUT_PRODUCTS, file: "naomi-front", x: 0.48, y: 0.56, scale: 0.52, shadow: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-02.png"),
    width: 900,
    height: 1200,
    palette: "chrome",
    mode: "chrome-gallery",
    seed: 402,
    items: [
      { dir: OUT_PRODUCTS, file: "celeste-front", x: 0.30, y: 0.55, scale: 0.37, shadow: true, reflect: true },
      { dir: OUT_PRODUCTS, file: "sabrina-front", x: 0.68, y: 0.57, scale: 0.41, shadow: true, reflect: true },
      { dir: OUT_OBJECTS, file: "chrome-knot", x: 0.50, y: 0.23, scale: 0.25 },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-03.png"),
    width: 1200,
    height: 900,
    palette: "pink",
    mode: "corridor",
    sunStripes: true,
    seed: 403,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-ribbon", x: 0.24, y: 0.36, scale: 0.42 },
      { dir: OUT_PRODUCTS, file: "celeste-front", x: 0.64, y: 0.56, scale: 0.54, shadow: true, reflect: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-04.png"),
    width: 960,
    height: 1200,
    palette: "white-gallery",
    mode: "pink-plinth",
    seed: 404,
    items: [
      { dir: OUT_OBJECTS, file: "pink-bubbles", x: 0.30, y: 0.30, scale: 0.36 },
      { dir: OUT_PRODUCTS, file: "brielle-front", x: 0.52, y: 0.56, scale: 0.50, shadow: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-05.png"),
    width: 1000,
    height: 1000,
    palette: "pink",
    mode: "chrome-gallery",
    seed: 405,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-sculpture", x: 0.72, y: 0.34, scale: 0.34 },
      { dir: OUT_PRODUCTS, file: "nova-front", x: 0.46, y: 0.56, scale: 0.52, shadow: true, reflect: true },
    ],
  },
  {
    outPath: path.join(OUT_CAMPAIGN, "campaign-06.png"),
    width: 1200,
    height: 900,
    palette: "white-gallery",
    mode: "corridor",
    sunStripes: true,
    seed: 406,
    items: [
      { dir: OUT_OBJECTS, file: "pink-spiral", x: 0.20, y: 0.44, scale: 0.42 },
      { dir: OUT_PRODUCTS, file: "naomi-front", x: 0.44, y: 0.56, scale: 0.48, shadow: true },
      { dir: OUT_PRODUCTS, file: "sabrina-front", x: 0.72, y: 0.56, scale: 0.46, shadow: true, reflect: true },
      { dir: OUT_OBJECTS, file: "chrome-heart", x: 0.84, y: 0.26, scale: 0.24 },
    ],
  },
  // 5 Product Editorial Views (4:5 WebP)
  {
    outPath: path.join(OUT_PRODUCTS, "sabrina-editorial.webp"),
    outFormat: "webp",
    width: 960,
    height: 1200,
    palette: "chrome",
    mode: "chrome-gallery",
    seed: 501,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-ribbon", x: 0.75, y: 0.25, scale: 0.30 },
      { dir: OUT_PRODUCTS, file: "sabrina-front", x: 0.50, y: 0.56, scale: 0.52, shadow: true, reflect: true },
    ],
  },
  {
    outPath: path.join(OUT_PRODUCTS, "brielle-editorial.webp"),
    outFormat: "webp",
    width: 960,
    height: 1200,
    palette: "white-gallery",
    mode: "pink-plinth",
    seed: 502,
    items: [
      { dir: OUT_OBJECTS, file: "pink-bubbles", x: 0.25, y: 0.28, scale: 0.28 },
      { dir: OUT_PRODUCTS, file: "brielle-front", x: 0.50, y: 0.56, scale: 0.52, shadow: true },
    ],
  },
  {
    outPath: path.join(OUT_PRODUCTS, "naomi-editorial.webp"),
    outFormat: "webp",
    width: 960,
    height: 1200,
    palette: "pink",
    mode: "pink-plinth",
    sunStripes: true,
    seed: 503,
    items: [
      { dir: OUT_OBJECTS, file: "pink-spiral", x: 0.76, y: 0.26, scale: 0.32 },
      { dir: OUT_PRODUCTS, file: "naomi-front", x: 0.50, y: 0.56, scale: 0.52, shadow: true },
    ],
  },
  {
    outPath: path.join(OUT_PRODUCTS, "celeste-editorial.webp"),
    outFormat: "webp",
    width: 960,
    height: 1200,
    palette: "pink",
    mode: "corridor",
    sunStripes: true,
    seed: 504,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-heart", x: 0.24, y: 0.26, scale: 0.26 },
      { dir: OUT_PRODUCTS, file: "celeste-front", x: 0.52, y: 0.55, scale: 0.50, shadow: true, reflect: true },
    ],
  },
  {
    outPath: path.join(OUT_PRODUCTS, "nova-editorial.webp"),
    outFormat: "webp",
    width: 960,
    height: 1200,
    palette: "chrome",
    mode: "corridor",
    seed: 505,
    items: [
      { dir: OUT_OBJECTS, file: "chrome-sculpture", x: 0.26, y: 0.26, scale: 0.28 },
      { dir: OUT_PRODUCTS, file: "nova-front", x: 0.52, y: 0.56, scale: 0.52, shadow: true, reflect: true },
    ],
  },
];

const t0 = Date.now();
for (const cfg of SCENES) {
  await composeEditorialScene(cfg);
}

// Build a quick 4x4 contact sheet in scratch/ for visual verification
const thumbs = [];
for (let i = 0; i < 12; i++) {
  const resized = await sharp(SCENES[i].outPath)
    .resize(320, 320, { fit: "cover" })
    .toBuffer();
  thumbs.push({
    input: resized,
    left: (i % 4) * 320,
    top: Math.floor(i / 4) * 320,
  });
}
await sharp({
  create: { width: 1280, height: 960, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } },
})
  .composite(thumbs)
  .png()
  .toFile(path.join(SCRATCH_DIR, "campaign-audit.png"));

console.log(`All 16 scenes rendered in ${((Date.now() - t0) / 1000).toFixed(2)}s`);
