import * as THREE from 'three';
import { rng32 } from './glb.js';

// Atlas regions of the Poly Haven fir twig sheet (2048px, v up):
//  - big branch fan (lower centre cluster): a complete drooping bough
//  - narrow upright sprig (top centre): leader / tip growth
const UV_BOUGH = { u0: 0.298, u1: 0.648, vBot: 0.192, vTop: 0.603 };
const UV_BOUGH_B = { u0: 0.612, u1: 0.966, vBot: 0.192, vTop: 0.603 };
const UV_SPRIG = { u0: 0.528, u1: 0.594, vBot: 0.754, vTop: 0.918 };

function pushCard(pos, nor, uv, shade, idx, quads, matrix, normal, region, sh) {
  const base = pos.length / 3;
  const v = new THREE.Vector3();
  for (let i = 0; i < 4; i++) {
    v.copy(quads[i]).applyMatrix4(matrix);
    pos.push(v.x, v.y, v.z);
    nor.push(normal.x, normal.y, normal.z);
    shade.push(sh);
  }
  uv.push(region.u0, region.vBot, region.u1, region.vBot, region.u1, region.vTop, region.u0, region.vTop);
  idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

// Detailed conifer: tapered trunk + whorls of drooping alpha-cut branch fans (two crossed cards each)
// + a dense leader sprig. Normalised: base y=0, tip y~1.03, bottom crown radius ~0.34.
export function buildConiferNear(seed = 7) {
  const rnd = rng32(seed);
  const fpos = [], fnor = [], fuv = [], fshade = [], fidx = [];
  const tpos = [], tnor = [], tuv = [], tidx = [];

  const mT = new THREE.Matrix4(), mRy = new THREE.Matrix4(), mRz = new THREE.Matrix4(), mRx = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const q = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const n = new THREE.Vector3();

  function addBough(y, phi, len, droop, roll, region, shade) {
    const W = len * 1.22;
    // quad: stem at origin, spreads along +X, fan width along Y (before roll)
    q[0].set(0.0, -W * 0.5, 0); q[1].set(0.0, W * 0.5, 0);
    q[2].set(len, W * 0.5, 0); q[3].set(len, -W * 0.5, 0);
    mT.makeTranslation(0, y, 0);
    mRy.makeRotationY(phi);
    mRz.makeRotationZ(-droop);
    mRx.makeRotationX(roll);
    m.copy(mT).multiply(mRy).multiply(mRz).multiply(mRx);
    // soft outward/upward shading normal (trees read as volume, not flat cards)
    n.set(0.16, 0.86, 0.28).applyMatrix4(mRx); n.applyMatrix4(mRz); n.applyMatrix4(mRy).normalize();
    pushCard(fpos, fnor, fuv, fshade, fidx, q, m, n, region, shade);
  }

  const WHORLS = 11;
  for (let i = 0; i < WHORLS; i++) {
    const t = i / (WHORLS - 1);
    const y = 0.06 + 0.92 * Math.pow(t, 0.97);
    // classic fir silhouette: dense full skirt, widest low down, tapering to a spire
    const R = 0.20 * Math.pow(1 - t * 0.93, 0.82) * (0.88 + 0.12 * (1 - t));
    const nB = i < 2 ? 7 : (i < 6 ? 6 : (i < 9 ? 5 : 4));
    const phase = i * 1.17 + rnd() * 0.7;
    for (let k = 0; k < nB; k++) {
      const phi = phase + (k / nB) * Math.PI * 2 + (rnd() - 0.5) * 0.36;
      const len = R * (0.94 + 0.32 * rnd());
      const droop = 0.10 + 0.18 * rnd() + 0.25 * t + (i === 0 ? 0.10 : 0);
      const roll = 0.68 + 0.36 * rnd();
      const region = rnd() < 0.5 ? UV_BOUGH : UV_BOUGH_B;
      const shade = 0.52 + 0.42 * Math.min(1, t * 1.55) + (rnd() - 0.5) * 0.16;
      addBough(y + (rnd() - 0.5) * 0.022, phi, len, droop, roll, region, shade);
      addBough(y + (rnd() - 0.5) * 0.022, phi + 0.11, len * (0.86 + 0.18 * rnd()), droop + 0.09, -roll, region, shade * 0.9);
    }
  }
  // leader tip: crossed upright sprigs
  for (let c = 0; c < 2; c++) {
    const phi = c * Math.PI * 0.5 + 0.3;
    q[0].set(0, 0, -0.06); q[1].set(0, 0, 0.06); q[2].set(0.005, 0.26, 0.052); q[3].set(0.005, 0.26, -0.052);
    mT.makeTranslation(0, 0.755, 0);
    mRy.makeRotationY(phi);
    m.copy(mT).multiply(mRy);
    n.set(0, 0.72, 0.69).applyMatrix4(mRy).normalize();
    pushCard(fpos, fnor, fuv, fshade, fidx, q, m, n, UV_SPRIG, 1.05);
  }

  // trunk: tapered 7-gon with a gentle organic bend
  const SIDES = 7, RINGS = 6;
  const radii = [0.046, 0.032, 0.023, 0.016, 0.011, 0.006, 0.0035];
  const ys = [0.0, 0.14, 0.34, 0.55, 0.74, 0.9, 1.0];
  for (let r = 0; r <= RINGS; r++) {
    const y = ys[r], rad = radii[r];
    const bx = Math.sin(y * 2.1) * 0.008, bz = Math.cos(y * 1.7) * 0.006;
    for (let s = 0; s <= SIDES; s++) {
      const a = (s / SIDES) * Math.PI * 2;
      const cx = Math.cos(a), cz = Math.sin(a);
      tpos.push(cx * rad + bx, y, cz * rad + bz);
      tnor.push(cx, 0.15, cz);
      tuv.push((s / SIDES) * 2.0, y * 3.2);
    }
  }
  for (let r = 0; r < RINGS; r++) for (let s = 0; s < SIDES; s++) {
    const a = r * (SIDES + 1) + s, b = a + SIDES + 1;
    tidx.push(a, b, a + 1, a + 1, b, b + 1);
  }

  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
  foliage.setAttribute('normal', new THREE.Float32BufferAttribute(fnor, 3));
  foliage.setAttribute('uv', new THREE.Float32BufferAttribute(fuv, 2));
  foliage.setAttribute('aShade', new THREE.Float32BufferAttribute(fshade, 1));
  foliage.setIndex(fidx);
  foliage.computeBoundingSphere();

  const trunk = new THREE.BufferGeometry();
  trunk.setAttribute('position', new THREE.Float32BufferAttribute(tpos, 3));
  trunk.setAttribute('normal', new THREE.Float32BufferAttribute(tnor, 3));
  trunk.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
  trunk.setIndex(tidx);
  trunk.normalizeNormals();
  trunk.computeBoundingSphere();
  return { foliage, trunk };
}

export function buildConiferMid(seed = 9) {
  // medium-distance fir: same drooping bough cards, fewer whorls/branches per whorl
  const rnd = rng32(seed);
  const fpos = [], fnor = [], fuv = [], fshade = [], fidx = [];
  const mT = new THREE.Matrix4(), mRy = new THREE.Matrix4(), mRz = new THREE.Matrix4(), mRx = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const q = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const n = new THREE.Vector3();
  function addBough(y, phi, len, droop, roll, region, shade) {
    const W = len * 1.42;
    q[0].set(0.0, -W * 0.5, 0); q[1].set(0.0, W * 0.5, 0);
    q[2].set(len, W * 0.5, 0); q[3].set(len, -W * 0.5, 0);
    mT.makeTranslation(0, y, 0); mRy.makeRotationY(phi); mRz.makeRotationZ(-droop); mRx.makeRotationX(roll);
    m.copy(mT).multiply(mRy).multiply(mRz).multiply(mRx);
    n.set(0.16, 0.86, 0.28).applyMatrix4(mRx); n.applyMatrix4(mRz); n.applyMatrix4(mRy).normalize();
    pushCard(fpos, fnor, fuv, fshade, fidx, q, m, n, region, shade);
  }
  const WHORLS = 7;
  for (let i = 0; i < WHORLS; i++) {
    const t = i / (WHORLS - 1);
    const y = 0.065 + 0.905 * Math.pow(t, 0.97);
    const R = 0.232 * Math.pow(1 - t * 0.93, 0.82) * (0.9 + 0.12 * (1 - t));
    const nB = i < 3 ? 4 : 3;
    const phase = i * 1.37 + rnd() * 0.7;
    for (let k = 0; k < nB; k++) {
      const phi = phase + (k / nB) * Math.PI * 2 + (rnd() - 0.5) * 0.4;
      const len = R * (0.98 + 0.3 * rnd());
      const droop = 0.10 + 0.16 * rnd() + 0.25 * t + (i === 0 ? 0.10 : 0);
      const roll = 0.66 + 0.34 * rnd();
      const region = rnd() < 0.5 ? UV_BOUGH : UV_BOUGH_B;
      const shade = 0.50 + 0.44 * Math.min(1, t * 1.55) + (rnd() - 0.5) * 0.16;
      addBough(y + (rnd() - 0.5) * 0.02, phi, len, droop, roll, region, shade);
    }
  }
  for (let c = 0; c < 2; c++) {
    const phi = c * Math.PI * 0.5 + 0.3;
    q[0].set(0, 0, -0.07); q[1].set(0, 0, 0.07); q[2].set(0.005, 0.27, 0.06); q[3].set(0.005, 0.27, -0.06);
    mT.makeTranslation(0, 0.755, 0); mRy.makeRotationY(phi); m.copy(mT).multiply(mRy);
    n.set(0, 0.72, 0.69).applyMatrix4(mRy).normalize();
    pushCard(fpos, fnor, fuv, fshade, fidx, q, m, n, UV_SPRIG, 1.05);
  }
  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
  foliage.setAttribute('normal', new THREE.Float32BufferAttribute(fnor, 3));
  foliage.setAttribute('uv', new THREE.Float32BufferAttribute(fuv, 2));
  foliage.setAttribute('aShade', new THREE.Float32BufferAttribute(fshade, 1));
  foliage.setIndex(fidx);
  foliage.computeBoundingSphere();
  return { foliage };
}

// Distant conifer: 8 ragged, drooping skirt tiers + apex, vertex-shaded dark evergreen.
export function buildConiferFar(seed = 11) {
  const rnd = rng32(seed);
  const pos = [], nor = [], uv = [], col = [], idx = [];
  const SEG = 6, TIERS = 6;
  for (let k = 0; k < TIERS; k++) {
    const t = k / (TIERS - 1);
    const yBot = 0.06 + 0.86 * t;
    const yTop = yBot + 0.235;
    const rBot = 0.205 * Math.pow(1 - 0.9 * t, 0.92) * (0.9 + 0.16 * (1 - t));
    const rTop = rBot * 0.22;
    const base = pos.length / 3;
    const shadeBot = 0.42 + 0.34 * t, shadeTop = 0.68 + 0.32 * t;
    for (let s = 0; s <= SEG; s++) {
      const a = (k * 0.52 + s / SEG) * Math.PI * 2;
      const cx = Math.cos(a), sz = Math.sin(a);
      const rr = rBot * (0.86 + 0.24 * rnd());
      const droop = 0.02 + 0.04 * rnd();
      pos.push(cx * rr, yBot - droop, sz * rr); nor.push(cx * 0.85, 0.5, sz * 0.85);
      uv.push((s / SEG) * 1.6 + k * 0.37, 0.25 + t * 0.55);
      col.push(shadeBot * 0.86, shadeBot * 0.98, shadeBot * 0.82);
      pos.push(cx * rTop, yTop - droop * 0.3, sz * rTop); nor.push(cx * 0.55, 0.85, sz * 0.55);
      uv.push((s / SEG) * 1.1 + k * 0.37, 0.5 + t * 0.5);
      col.push(shadeTop, shadeTop * 1.04, shadeTop * 0.88);
    }
    for (let s = 0; s < SEG; s++) {
      const a = base + s * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
    const apex = pos.length / 3;
    pos.push(0, yTop + (k === TIERS - 1 ? 0.045 : 0.0), 0); nor.push(0, 1, 0); uv.push(0.5, 0.9 + t * 0.3);
    col.push(shadeTop, shadeTop * 1.04, shadeTop * 0.88);
    for (let s = 0; s < SEG; s++) idx.push(base + s * 2 + 1, base + (s + 1) * 2 + 1, apex);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.normalizeNormals();
  g.computeBoundingSphere();
  return g;
}

// ====================================================================== cherry / sakura
// Fuji Drift "somei" sheet (1254px, alpha): two painted boughs, top half = full bough,
// bottom half = airy drooping spray. Regions are in UV space (v up).
const BLOSSOM_REG = [
  { vBot: 0.505, vTop: 0.995 },
  { vBot: 0.005, vTop: 0.495 },
];

// Curved 3-column card: stem at the local origin, arching out along +X, u 0..1 across the bough.
function pushBlossom(pos, nor, uv, shade, idx, len, w, lift, matrix, normal, reg, sh) {
  const base = pos.length / 3;
  const v = new THREE.Vector3();
  const cols = [0, 0.5, 1];
  for (let c = 0; c < 3; c++) {
    const t = cols[c];
    const arch = lift * len * Math.sin(Math.PI * t * 0.85);
    for (let r = 0; r < 2; r++) {
      const y = r === 0 ? -w * 0.24 : w * 0.76;
      v.set(t * len, y + arch, 0).applyMatrix4(matrix);
      pos.push(v.x, v.y, v.z);
      nor.push(normal.x, normal.y, normal.z);
      shade.push(sh);
    }
  }
  uv.push(0, reg.vBot, 0, reg.vTop, 0.5, reg.vBot, 0.5, reg.vTop, 1, reg.vBot, 1, reg.vTop);
  for (let c = 0; c < 2; c++) {
    const a = base + c * 2, b = a + 1, d = a + 2, e = a + 3;
    idx.push(a, d, b, b, d, e);
  }
}

function sakuraCrown(rnd, fpos, fnor, fuv, fshade, fidx, cards, radius, liftBias) {
  const mT = new THREE.Matrix4(), mRy = new THREE.Matrix4(), mRz = new THREE.Matrix4(), mRx = new THREE.Matrix4();
  const m = new THREE.Matrix4(), n = new THREE.Vector3();
  const addCard = (y, phi, len, droop, roll, region, shade) => {
    mT.makeTranslation(0, y, 0);
    mRy.makeRotationY(phi);
    mRz.makeRotationZ(-droop);
    mRx.makeRotationX(roll);
    m.copy(mT).multiply(mRy).multiply(mRz).multiply(mRx);
    n.set(0.12, 0.80, 0.38).applyMatrix4(mRx); n.applyMatrix4(mRz); n.applyMatrix4(mRy).normalize();
    const w = len * (0.86 + 0.24 * rnd());
    pushBlossom(fpos, fnor, fuv, fshade, fidx, len, w, 0.20 + liftBias * 0.18, m, n, region, shade);
  };
  for (let i = 0; i < cards; i++) {
    const t = i / (cards - 1);
    const y = 0.40 + 0.44 * Math.pow(t, 0.92) + (rnd() - 0.5) * 0.035;
    const R = radius * (0.34 + 0.66 * (1 - t)) * (0.86 + 0.22 * (1 - t));
    const phi = i * 2.39996 + rnd() * 0.5;
    const len = R * (0.84 + 0.34 * rnd());
    const droop = 0.02 + 0.20 * rnd() + 0.12 * (t - 0.42);
    const roll = (rnd() < 0.5 ? -1 : 1) * (0.42 + 0.46 * rnd());
    const region = i % 3 === 0 ? BLOSSOM_REG[1] : BLOSSOM_REG[0];
    const shade = 0.52 + 0.46 * t + (rnd() - 0.5) * 0.16;
    addCard(y, phi, len, droop, roll, region, shade);
  }
  // upright sprays that close the crown dome
  const tops = Math.max(3, Math.round(cards * 0.22));
  for (let k = 0; k < tops; k++) {
    const phi = k * 2.1 + 0.4 + rnd() * 0.5;
    const len = radius * (0.34 + 0.16 * rnd());
    addCard(0.80 + 0.09 * rnd(), phi, len, -0.52 - 0.2 * rnd(), (rnd() - 0.5) * 0.5, k % 2 ? BLOSSOM_REG[1] : BLOSSOM_REG[0], 1.02 + 0.12 * rnd());
  }
}

function sakuraTrunk(tpos, tnor, tuv, tidx, ys, radii, sides, bendX, bendZ) {
  const RINGS = ys.length - 1;
  for (let r = 0; r <= RINGS; r++) {
    const y = ys[r], rad = radii[r];
    const bx = Math.sin(y * 3.3) * bendX, bz = Math.cos(y * 2.4) * bendZ;
    for (let s = 0; s <= sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      const cx = Math.cos(a), cz = Math.sin(a);
      // buttressed roots flare at the base
      const flare = r === 0 ? 1 + 0.22 * Math.sin(a * 5.0 + 0.7) : 1.0;
      tpos.push(cx * rad * flare + bx, y, cz * rad * flare + bz);
      tnor.push(cx, 0.12, cz);
      tuv.push((s / sides) * 2.2, y * 3.8);
    }
  }
  for (let r = 0; r < RINGS; r++) for (let s = 0; s < sides; s++) {
    const a = r * (sides + 1) + s, b = a + sides + 1;
    tidx.push(a, b, a + 1, a + 1, b, b + 1);
  }
}

// Wild mountain cherry, near LOD: gnarled trunk + airy tiers of blossom boughs.
// Normalised: base y=0, crown top ~1.05, crown radius ~0.40.
export function buildSakuraNear(seed = 21) {
  const rnd = rng32(seed);
  const fpos = [], fnor = [], fuv = [], fshade = [], fidx = [];
  const tpos = [], tnor = [], tuv = [], tidx = [];
  sakuraCrown(rnd, fpos, fnor, fuv, fshade, fidx, 20, 0.43, 0.0);
  sakuraTrunk(tpos, tnor, tuv, tidx,
    [0.0, 0.09, 0.20, 0.31, 0.42, 0.52, 0.60], [0.074, 0.060, 0.051, 0.044, 0.037, 0.031, 0.024], 8, 0.032, 0.02);
  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
  foliage.setAttribute('normal', new THREE.Float32BufferAttribute(fnor, 3));
  foliage.setAttribute('uv', new THREE.Float32BufferAttribute(fuv, 2));
  foliage.setAttribute('aShade', new THREE.Float32BufferAttribute(fshade, 1));
  foliage.setIndex(fidx);
  foliage.computeBoundingSphere();
  const trunk = new THREE.BufferGeometry();
  trunk.setAttribute('position', new THREE.Float32BufferAttribute(tpos, 3));
  trunk.setAttribute('normal', new THREE.Float32BufferAttribute(tnor, 3));
  trunk.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
  trunk.setIndex(tidx);
  trunk.normalizeNormals();
  trunk.computeBoundingSphere();
  return { foliage, trunk };
}

export function buildSakuraMid(seed = 23) {
  const rnd = rng32(seed);
  const fpos = [], fnor = [], fuv = [], fshade = [], fidx = [];
  const tpos = [], tnor = [], tuv = [], tidx = [];
  sakuraCrown(rnd, fpos, fnor, fuv, fshade, fidx, 11, 0.46, 1.0);
  sakuraTrunk(tpos, tnor, tuv, tidx, [0.0, 0.2, 0.42, 0.56], [0.070, 0.050, 0.038, 0.028], 5, 0.03, 0.02);
  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
  foliage.setAttribute('normal', new THREE.Float32BufferAttribute(fnor, 3));
  foliage.setAttribute('uv', new THREE.Float32BufferAttribute(fuv, 2));
  foliage.setAttribute('aShade', new THREE.Float32BufferAttribute(fshade, 1));
  foliage.setIndex(fidx);
  foliage.computeBoundingSphere();
  const trunk = new THREE.BufferGeometry();
  trunk.setAttribute('position', new THREE.Float32BufferAttribute(tpos, 3));
  trunk.setAttribute('normal', new THREE.Float32BufferAttribute(tnor, 3));
  trunk.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
  trunk.setIndex(tidx);
  trunk.normalizeNormals();
  trunk.computeBoundingSphere();
  return { foliage, trunk };
}

// Distant cherry: a dome of overlapping vertex-coloured blossom puffs, alpha-free and cheap.
export function buildSakuraFar(seed = 27) {
  const rnd = rng32(seed);
  const pos = [], nor = [], uv = [], col = [], idx = [];
  const SEG = 10, TIERS = 5;
  for (let k = 0; k < TIERS; k++) {
    const t = k / (TIERS - 1);
    const cy = 0.43 + 0.50 * t;
    const rad = 0.50 * Math.pow(1.0 - 0.82 * t, 0.62);
    const yBot = cy - 0.055, yTop = cy + 0.085;
    const base = pos.length / 3;
    for (let s = 0; s <= SEG; s++) {
      const a = (k * 0.57 + s / SEG) * Math.PI * 2;
      const cx = Math.cos(a), sz = Math.sin(a);
      const rr = rad * (0.82 + 0.30 * rnd());
      const rTop = rr * 0.72;
      pos.push(cx * rr, yBot - 0.025 * rnd(), sz * rr); nor.push(cx * 0.86, -0.32, sz * 0.86);
      uv.push((s / SEG) * 1.4 + k * 0.31, 0.2 + t * 0.5);
      const sh = 0.56 + 0.34 * t + (rnd() - 0.5) * 0.14;
      col.push(0.62 * sh, 0.42 * sh, 0.50 * sh);
      pos.push(cx * rTop, yTop + 0.022 * rnd(), sz * rTop); nor.push(cx * 0.46, 0.88, sz * 0.46);
      uv.push((s / SEG) * 1.0 + k * 0.31, 0.5 + t * 0.5);
      col.push(0.97 * sh, 0.82 * sh, 0.89 * sh);
    }
    for (let s = 0; s < SEG; s++) {
      const a = base + s * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
    const apex = pos.length / 3;
    pos.push(0, cy + 0.135, 0); nor.push(0, 1, 0); uv.push(0.5, 0.8 + t * 0.2);
    col.push(0.92, 0.74, 0.82);
    for (let s = 0; s < SEG; s++) idx.push(base + s * 2 + 1, base + (s + 1) * 2 + 1, apex);
  }
  // dark heart under the canopy so the tiers read as one volume from below
  for (let s = 0; s <= SEG; s++) {
    const a = (s / SEG) * Math.PI * 2, cx = Math.cos(a), sz = Math.sin(a);
    pos.push(cx * 0.30, 0.46, sz * 0.30); nor.push(cx * 0.2, -1, sz * 0.2); uv.push(s / SEG, 0.1); col.push(0.30, 0.17, 0.22);
  }
  {
    const base = pos.length / 3 - (SEG + 1), apex = base;
    // fan from a centre point slightly below (append centre, then fan)
    pos.push(0, 0.415, 0); nor.push(0, -1, 0); uv.push(0.5, 0.1); col.push(0.26, 0.14, 0.19);
    for (let s = 0; s < SEG; s++) idx.push(apex + SEG + 1, base + s + 1, base + s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.normalizeNormals();
  g.computeBoundingSphere();
  return g;
}

// Low twiggy shrub card cluster (alpha-cut fir sprigs) for road verges.
export function buildShrubCard() {
  const pos = [], nor = [], uv = [], shade = [], idx = [];
  const q = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const m = new THREE.Matrix4(), mr = new THREE.Matrix4(), mt = new THREE.Matrix4();
  const n = new THREE.Vector3(0.1, 0.92, 0.35).normalize();
  const cards = [[0.2, 0.55, 0.95, 0.16, UV_BOUGH], [0.2 + Math.PI / 2, 0.55, 0.9, 0.14, UV_BOUGH_B], [-0.7, 0.42, 0.78, 0.1, UV_BOUGH]];
  for (const [phi, w, h, tilt, region] of cards) {
    q[0].set(-w, 0, 0); q[1].set(w, 0, 0); q[2].set(w * 0.9, h, 0.05); q[3].set(-w * 0.9, h, 0.05);
    mt.makeTranslation(0, 0, 0); mr.makeRotationY(phi); m.copy(mt).multiply(mr);
    const mrz = new THREE.Matrix4().makeRotationZ(tilt * (phi > 0.5 ? -1 : 1));
    m.multiply(mrz);
    pushCard(pos, nor, uv, shade, idx, q, m, n, region, 0.95);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aShade', new THREE.Float32BufferAttribute(shade, 1));
  g.setIndex(idx);
  g.computeBoundingSphere();
  return g;
}
