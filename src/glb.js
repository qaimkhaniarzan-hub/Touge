import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Convert any loaded mesh geometry (possibly quantized / normalized integers) into a
// plain float32 indexed BufferGeometry in world space of the loaded scene.
export function bakeMesh(mesh, includeMatrix = true) {
  const src = mesh.geometry;
  const pos = src.attributes.position;
  const nor = src.attributes.normal;
  const uv = src.attributes.uv;
  if (!pos) return null;
  let m;
  if (includeMatrix && includeMatrix.isMatrix4) m = includeMatrix;
  else if (includeMatrix) { mesh.updateWorldMatrix(true, false); m = mesh.matrixWorld; }
  else m = new THREE.Matrix4();
  const apply = includeMatrix === true || (includeMatrix && includeMatrix.isMatrix4);
  const P = new Float32Array(pos.count * 3);
  const N = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  const nm = new THREE.Matrix3().getNormalMatrix(m);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (apply) v.applyMatrix4(m);
    P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z;
    if (nor) {
      v.fromBufferAttribute(nor, i);
      if (apply) v.applyMatrix3(nm);
      v.normalize();
      N[i * 3] = v.x; N[i * 3 + 1] = v.y; N[i * 3 + 2] = v.z;
    } else {
      N[i * 3 + 1] = 1;
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  if (uv) {
    const UV = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) { UV[i * 2] = uv.getX(i); UV[i * 2 + 1] = uv.getY(i); }
    out.setAttribute('uv', new THREE.BufferAttribute(UV, 2));
  }
  if (src.index) {
    const idx = src.index.array;
    out.setIndex(new THREE.BufferAttribute(idx.slice(), 1));
  } else {
    const idx = pos.count > 65535 ? new Uint32Array(pos.count) : new Uint16Array(pos.count);
    for (let i = 0; i < pos.count; i++) idx[i] = i;
    out.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  if (out.index.array.length > 65535 && !(out.index.array instanceof Uint32Array)) {
    out.setIndex(new THREE.BufferAttribute(new Uint32Array(out.index.array), 1));
  }
  return out;
}

export function ensureIndexed(g) {
  if (g.index) return g;
  const n = g.attributes.position.count;
  const idx = n > 65535 ? new Uint32Array(n) : new Uint16Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

// Merge list of geometries (all must have same attribute set: position, normal, uv).
export function mergeGeos(list) {
  if (!list.length) return null;
  const clean = list.map((g) => ensureIndexed(g));
  // If any geometry is 32-bit indexed while others 16-bit, mergeGeometries handles
  // mixed index types? Make sure all are Uint32 to be safe.
  for (const g of clean) {
    const arr = g.index.array;
    if (!(arr instanceof Uint32Array)) g.setIndex(new THREE.BufferAttribute(new Uint32Array(arr), 1));
  }
  const merged = mergeGeometries(clean, false);
  if (merged && merged.index && !(merged.index.array instanceof Uint32Array) && merged.attributes.position.count > 65535) {
    merged.setIndex(new THREE.BufferAttribute(new Uint32Array(merged.index.array), 1));
  }
  return merged;
}

// Centre + scale a geometry to a unit bounding box (max dimension = 1), sitting on y=0.
export function normalizeToUnit(geo) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const size = new THREE.Vector3(); bb.getSize(size);
  const c = new THREE.Vector3(); bb.getCenter(c);
  const s = 1 / Math.max(size.x, size.y, size.z, 1e-6);
  const m = new THREE.Matrix4().makeScale(s, s, s).multiply(new THREE.Matrix4().makeTranslation(-c.x, -bb.min.y, -c.z));
  geo.applyMatrix4(m);
  return { sx: size.x * s, sy: size.y * s, sz: size.z * s };
}

// Collect the baked geometry + material of every mesh in a loaded GLTF/GLB scene,
// merging pieces that share a material. Also returns per-node pieces when `keepNodes`.
export function bakeScene(scene, { dropNames = null } = {}) {
  scene.updateMatrixWorld(true);
  const byMat = new Map();
  const meshes = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (dropNames && dropNames(o)) return;
    const g = bakeMesh(o, true);
    if (!g) return;
    meshes.push({ name: o.name, geo: g, mat: o.material });
    const key = o.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { mat: o.material, list: [] });
    byMat.get(key).list.push(g);
  });
  const merged = [];
  for (const { mat, list } of byMat.values()) {
    const geo = list.length === 1 ? list[0] : mergeGeos(list);
    if (geo) merged.push({ geo, mat });
  }
  return { merged, meshes };
}

// Deterministic RNG.
export function rng32(seed) {
  let a = (seed | 0) >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function hash3(x, y, z) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
