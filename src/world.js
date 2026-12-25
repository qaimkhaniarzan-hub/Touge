import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoadPath } from './road.js';
import { MODES } from './modes.js';
import {
  MODELS, FUJI, createMetalMaterial, createFoliageMaterial, createBarkMaterial, createFarConiferMaterial,
  createRockMaterialFromGLTF, createRoadMaterial, createTerrainMaterial, createGravelMaterial,
  createBlossomMaterial, createSakuraBarkMaterial, createFarBlossomMaterial, createTuftMaterial, createPropsMaterial,
} from './materials.js';
import { buildConiferNear, buildConiferMid, buildConiferFar, buildShrubCard, buildSakuraNear, buildSakuraMid, buildSakuraFar } from './trees.js';
import { bakeScene, mergeGeos, normalizeToUnit, rng32, hash2, hash3, smoothstep, clamp } from './glb.js';

export const ROAD_HALF = 4.3;       // asphalt half width
export const BANK_EDGE = 4.5;       // where the cut bank / drop begins
export const GUARD_LAT = -4.27;     // guardrail centre line
export const CHUNK = 32;
export const AHEAD = 8 * CHUNK;     // 256 m of road kept streamed ahead (vanishes into the mist)
export const TERRAIN_STEP = 2.0;
export const START_S = 48;

const RIGHT_T = [0, 0.55, 1.3, 2.2, 3.3, 4.5, 5.8, 7.4, 9.4, 11.8, 14.8, 18.5, 23, 28.5, 35, 43, 53, 66, 82, 102, 128, 160, 198];
const LEFT_T = [0, 0.55, 1.3, 2.2, 3.4, 4.8, 6.5, 8.6, 11, 14, 17.6, 22, 27, 33, 40, 48, 58, 70, 86, 104, 126, 152, 186, 230];

function n2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// Height of terrain relative to road surface at lateral distance d from centreline.
// Right: steep cut bank easing into a forested mountain flank (peaks ~40 m above road).
// Left: drops into a deep wooded valley, rolling up gently on the far side.
export function groundOffset(d, s) {
  if (d >= -BANK_EDGE && d <= BANK_EDGE) return -0.075;
  if (d > BANK_EDGE) {
    const t = d - BANK_EDGE;
    let h = 38 * (1 - Math.exp(-t / 58)) + 2.6 * (1 - Math.exp(-t / 2.2));
    h += smoothstep(0, 12, t) * (n2(s * 0.027 + 3.1, 1.3) - 0.35) * 3.6;
    h += smoothstep(2, 8, t) * (n2(s * 0.11, t * 0.33 + 5.7) - 0.5) * 1.5;
    return h;
  }
  const t = -d - BANK_EDGE;
  let h = -(32 * (1 - Math.exp(-t / 42)) + 2.2 * (1 - Math.exp(-t / 2.0)));
  h += smoothstep(0, 12, t) * (n2(s * 0.03 + 7.1, 2.7) - 0.42) * 4.0;
  h += smoothstep(1.5, 6, t) * (n2(s * 0.1 + 2.2, t * 0.34) - 0.5) * 1.4;
  if (t > 60) h += smoothstep(60, 230, t) * 18 * (0.35 + 0.65 * n2(s * 0.018 + 4.4, 8.3));
  return h;
}

function rockiness(d, s, slope) {
  if (d >= -BANK_EDGE && d <= BANK_EDGE) return 0;
  let r = clamp((slope - 1.15) / 1.15, 0, 1) * 0.30;
  const n = n2(s * 0.075 + 31.0, d * 0.11 + 7.0);
  r += smoothstep(0.62, 0.9, n) * 0.44;
  if (d > BANK_EDGE) {
    // exposed cut-bank rock near the road shoulder, grassing over higher up
    const t = d - BANK_EDGE;
    r += (1 - smoothstep(0.5, 3.6, t)) * 0.40;
  }
  return clamp(r, 0, 1);
}

// ---------------------------------------------------------------- world assets
export async function loadPropAssets(manager) {
  const loader = new GLTFLoader(manager);
  const load = (url) => new Promise((res, rej) => loader.load(url, res, undefined, rej));
  const assets = { rockSets: [], fern: null, grass: null };

  // rocks: three Poly Haven sets, every mesh is a standalone variant
  for (const [file, kind] of [['rock_moss_set_01.glb', 'set01'], ['rock_moss_set_02.glb', 'set02'], ['rock_face_01.glb', 'face']]) {
    const gltf = await load(MODELS + file);
    const baked = bakeScene(gltf.scene);
    const variants = [];
    let mat = null;
    for (const m of baked.meshes) {
      mat = m.mat;
      const g = m.geo;
      normalizeToUnit(g);
      variants.push(g);
    }
    if (mat) createRockMaterialFromGLTF(mat);
    assets.rockSets.push({ kind, mat, variants });
  }
  // fern + grass clusters: each mesh becomes a normalised variant
  for (const [file, key] of [['fern_02.glb', 'fern'], ['grass_medium_01.glb', 'grass']]) {
    const gltf = await load(MODELS + file);
    const baked = bakeScene(gltf.scene);
    const variants = [];
    let mat = null;
    for (const m of baked.meshes) {
      mat = m.mat;
      const g = m.geo;
      // drop tiny stray cards
      g.computeBoundingBox();
      const sz = new THREE.Vector3(); g.boundingBox.getSize(sz);
      if (Math.max(sz.x, sz.y, sz.z) < 0.006) continue;
      normalizeToUnit(g);
      variants.push(g);
    }
    if (mat) {
      mat.side = THREE.DoubleSide;
      mat.envMapIntensity = 0.55;
      mat.color.multiplyScalar(0.8);
      if (mat.map) mat.map.anisotropy = 8;
    }
    assets[key] = { mat, variants };
  }
  return assets;
}

// ---------------------------------------------------------------- distant ridges
// Layered forested mountain silhouettes: ragged spruce-lined crests, cool misty
// bases and dark evergreen flanks. Real geometry, unlit so haze reads like depth.
function buildRidgeLayer(radius, hBase, hAmp, colLowHex, colHighHex, seed, segs = 192) {
  const pos = [], col = [], idx = [];
  const cLow = new THREE.Color(colLowHex), cHigh = new THREE.Color(colHighHex);
  const rowsF = [0.0, 0.36, 0.72, 1.0];
  for (let i = 0; i <= segs; i++) {
    const ia = i % segs;
    const a = (ia / segs) * Math.PI * 2;
    // broad mountain masses + secondary shoulders + fine conifer-forest crest
    let p = 0.52 + 0.30 * Math.sin(a * 2.0 + seed * 1.3) + 0.22 * Math.sin(a * 5.0 + seed * 0.71)
      + 0.34 * (n2(Math.cos(a) * 2.6 + seed * 3.1 + 10, Math.sin(a) * 2.6 + seed * 1.7 + 5) - 0.5)
      + 0.10 * (n2(a * 9.0 + seed, seed * 2.3) - 0.5);
    p = clamp(p, 0.14, 1.34);
    const treeLine = (n2(ia * 1.37 + seed * 7.0, 3.7) - 0.5) * 0.045 + (n2(ia * 3.9 + seed * 2.0, 8.3) - 0.5) * 0.055;
    const crest = hBase + hAmp * p + treeLine * radius * 0.15;
    const sx = Math.sin(a) * radius, sz = Math.cos(a) * radius;
    for (let r = 0; r < rowsF.length; r++) {
      const f = rowsF[r];
      const y = r === 0 ? -170 : crest * f;
      pos.push(sx, y, sz);
      // colour: misty pale base -> deep evergreen mid -> slightly hazy crest
      // (NEVER mutate the palette colours in place: each column must reuse the originals)
      let c;
      if (r === 0) c = cLow.clone().lerp(cHigh, 0.12);
      else if (r === 1) c = cLow.clone().lerp(cHigh, 0.52);
      else if (r === 2) c = cHigh.clone();
      else c = cHigh.clone().lerp(cLow, 0.30);
      // vertical striping for forested texture
      const stripe = 0.88 + 0.22 * n2(ia * 2.3 + seed, f * 9.0 + 1.0);
      c.multiplyScalar(stripe);
      col.push(c.r, c.g, c.b);
    }
  }
  const nR = rowsF.length;
  for (let i = 0; i < segs; i++) for (let r = 0; r < nR - 1; r++) {
    const a = i * nR + r, b = a + 1, c = a + nR, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: true });
  const m = new THREE.Mesh(g, mat);
  m.frustumCulled = false;
  m.renderOrder = -4;
  return m;
}

// Distant Mount Fuji vista (Fuji Drift "fuji" artwork, MIT): cropped, hazed and feathered
// onto a huge billboard on the +Z horizon so it rides the backdrop group.
function makeFujiMaterial(tex) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, fog: false, side: THREE.DoubleSide,
    uniforms: { uMap: { value: tex }, uHaze: { value: new THREE.Color(0xd2e6f4) } },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap; uniform vec3 uHaze; varying vec2 vUv;
      void main() {
        // crop to the cone and its cloud shoulders
        vec2 uv = vec2(0.12 + vUv.x * 0.76, 0.02 + vUv.y * 0.96);
        vec3 c = texture2D(uMap, uv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 0.94);
        // morning haze washes the foot of the mountain and softens the artwork's blue
        float foot = smoothstep(0.66, 0.0, vUv.y);
        c = mix(c, uHaze * 0.86, clamp(0.08 + foot * 0.55, 0.0, 0.74));
        c *= vec3(0.97, 0.98, 1.0);
        float ex = smoothstep(0.0, 0.13, vUv.x) * smoothstep(1.0, 0.87, vUv.x);
        float ey = smoothstep(1.0, 0.78, vUv.y);
        gl_FragColor = vec4(c * 0.96, ex * ey * 0.98);
      }
    `,
  });
}

// ---------------------------------------------------------------- roadside props helpers
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const PEBBLE_GEOS = [0, 1, 2].map((k) => {
  const rnd = rng32(9001 + k * 77);
  const g = new THREE.IcosahedronGeometry(1, 0);
  const p = g.attributes.position;
  const cache = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(2)},${p.getY(i).toFixed(2)},${p.getZ(i).toFixed(2)}`;
    let o = cache.get(key);
    if (!o) { o = [0.78 + rnd() * 0.42, 0.62 + rnd() * 0.42, 0.78 + rnd() * 0.42]; cache.set(key, o); }
    p.setXYZ(i, p.getX(i) * o[0], p.getY(i) * o[1], p.getZ(i) * o[2]);
  }
  g.computeVertexNormals();
  return g;
});

function appendProp(dst, geo, matrix, r, g, b) {
  const p = geo.attributes.position, n = geo.attributes.normal;
  const nm = new THREE.Matrix3().getNormalMatrix(matrix);
  const base = dst.pos.length / 3;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(matrix); dst.pos.push(v.x, v.y, v.z);
    v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); dst.nor.push(v.x, v.y, v.z);
    dst.col.push(r, g, b);
  }
  if (geo.index) { const ia = geo.index.array; for (let i = 0; i < ia.length; i++) dst.idx.push(base + ia[i]); }
  else for (let i = 0; i < p.count; i++) dst.idx.push(base + i);
}

// tufts.webp atlas: 2 columns x 4 rows of meadow grasses, weeds and wildflowers (v up)
const TUFT_REG = [
  { u0: 0.0, u1: 0.5, v0: 0.75, v1: 1.0 },   // tall meadow grass
  { u0: 0.5, u1: 1.0, v0: 0.75, v1: 1.0 },   // sedge
  { u0: 0.5, u1: 1.0, v0: 0.50, v1: 0.75 },  // mugwort
  { u0: 0.0, u1: 0.5, v0: 0.25, v1: 0.50 },  // daisies
  { u0: 0.5, u1: 1.0, v0: 0.25, v1: 0.50 },  // yellow alpine flowers
  { u0: 0.5, u1: 1.0, v0: 0.0, v1: 0.25 },   // lupins
];

function pushTuftCard(pos, nor, uv, idx, m, w, h, reg, ny) {
  const base = pos.length / 3;
  const v = new THREE.Vector3();
  const corners = [[-w * 0.5, 0, 0], [w * 0.5, 0, 0], [w * 0.5, h, 0], [-w * 0.5, h, 0]];
  for (let i = 0; i < 4; i++) {
    v.set(corners[i][0] + (i >= 2 ? w * 0.06 : 0), corners[i][1], corners[i][2]).applyMatrix4(m);
    pos.push(v.x, v.y, v.z);
    nor.push(ny.x, ny.y, ny.z);
  }
  uv.push(reg.u0, reg.v0, reg.u1, reg.v0, reg.u1, reg.v1, reg.u0, reg.v1);
  idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

function roadSurfaceY(f, d) {
  return f.y + 0.012 - Math.abs(d) * 0.006 + (1 - Math.min(1, Math.abs(d) / ROAD_HALF)) * 0.035;
}

export function makeWorldKit(manager, assets) {
  const fujiTex = new THREE.TextureLoader(manager).load(FUJI + 'fuji.webp');
  fujiTex.colorSpace = THREE.SRGBColorSpace;
  fujiTex.wrapS = fujiTex.wrapT = THREE.ClampToEdgeWrapping;
  fujiTex.anisotropy = 4;
  const kit = {
    roadMat: createRoadMaterial(manager),
    terrainMat: createTerrainMaterial(manager),
    gravelMat: createGravelMaterial(),
    metalMat: createMetalMaterial(manager),
    foliageMat: createFoliageMaterial(manager),
    barkMat: createBarkMaterial(manager),
    farMat: createFarConiferMaterial(manager),
    blossomMat: createBlossomMaterial(manager),
    sakuraBarkMat: createSakuraBarkMaterial(manager),
    farBlossomMat: createFarBlossomMaterial(),
    tuftMat: createTuftMaterial(manager),
    propsMat: createPropsMaterial(),
    fujiTex,
    near: buildConiferNear(7),
    mid: buildConiferMid(9),
    far: buildConiferFar(11),
    shrub: buildShrubCard(),
    sakuraNear: buildSakuraNear(21),
    sakuraMid: buildSakuraMid(23),
    sakuraFar: buildSakuraFar(27),
  };
  // shared kit geometries: owned by the kit, never disposed with a chunk
  kit.near.foliage.userData.owned = false; kit.near.trunk.userData.owned = false;
  kit.mid.foliage.userData.owned = false;
  kit.far.userData.owned = false;
  kit.shrub.userData.owned = false;
  kit.sakuraNear.foliage.userData.owned = false; kit.sakuraNear.trunk.userData.owned = false;
  kit.sakuraMid.foliage.userData.owned = false; kit.sakuraMid.trunk.userData.owned = false;
  kit.sakuraFar.userData.owned = false;
  // base colours for per-mode tinting
  kit._baseGravel = kit.gravelMat.color.clone();
  kit._baseFoliage = kit.foliageMat.color.clone();
  kit._baseFar = kit.farMat.color.clone();
  kit._baseBark = kit.barkMat.color.clone();
  kit._baseBlossom = kit.blossomMat.color.clone();
  return kit;
}

export class WorldStreamer {
  constructor(scene, kit, assets) {
    this.scene = scene; this.kit = kit; this.assets = assets;
    this.mode = 'pine';
    this.group = new THREE.Group(); this.group.name = 'world';
    scene.add(this.group);
    this.chunks = new Map();
    this.queue = [];
    this.roadMeshes = new Set();   // road ribbons hidden while the planar road mirror is rendered
    this.seed = 0; this.road = null;
    this._rf = {};
    this._rf2 = {};
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3();
    this._e = new THREE.Euler();
    this.lodNearS = 50;
    this.quality = { treeChance: 1, fernChance: 1 };
    this.buildCount = 0; this.buildMs = 0;

    // ---- distant layered mountain ridges + valley haze floor (skybox-like, follows camera)
    this.ridges = new THREE.Group(); this.ridges.name = 'ridges';
    scene.add(this.ridges);
    const r1 = buildRidgeLayer(520, 44, 58, 0x71868a, 0x2c4143, 3, 224);
    const r2 = buildRidgeLayer(820, 88, 98, 0x819597, 0x3d5255, 7, 192);
    const r3 = buildRidgeLayer(1160, 152, 150, 0x93a5a6, 0x566a6e, 13, 160);
    this.ridgeMats = [r1.material, r2.material, r3.material];
    this.ridges.add(r1, r2, r3);
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(1500, 40),
      new THREE.MeshBasicMaterial({ color: 0x62777a, fog: false, depthWrite: false })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.y = -150; floor.renderOrder = -5;
    this.ridges.add(floor);
    this.floor = floor;

    // ---- Mount Fuji vista (only shown in Fuji mode)
    this.fuji = new THREE.Mesh(new THREE.PlaneGeometry(1780, 800), makeFujiMaterial(kit.fujiTex));
    this.fuji.position.set(180, 262, 1230);
    this.fuji.frustumCulled = false;
    this.fuji.renderOrder = -6;
    this.fuji.visible = false;
    this.fuji.name = 'fujiVista';
    this.ridges.add(this.fuji);
    this._applyBackdrop('pine');
  }

  updateBackdrop(camera) {
    if (!this.ridges) return;
    this.ridges.position.set(camera.position.x, camera.position.y - 12, camera.position.z);
  }

  _applyBackdrop(id) {
    const m = MODES[id] || MODES.pine, k = this.kit, tint = m.ridgeTint || [1, 1, 1];
    for (const mat of this.ridgeMats) mat.color.setRGB(tint[0], tint[1], tint[2]);
    this.ridges.scale.set(1, m.ridgeScale ?? 1, 1);
    this.floor.material.color.set(m.floor ?? 0x62777a);
    if (this.fuji) {
      this.fuji.visible = !!m.fuji;
      this.fuji.material.uniforms.uHaze.value.set(m.fog);
    }
    const tt = m.terrainTint || [1, 1, 1], br = m.bright || 0;
    k.gravelMat.color.copy(k._baseGravel).multiply(new THREE.Color(tt[0], tt[1], tt[2])).multiplyScalar(1 + 0.42 * br);
    const fol = 1 + 0.20 * br;
    k.foliageMat.color.copy(k._baseFoliage).multiplyScalar(fol);
    k.farMat.color.copy(k._baseFar).multiplyScalar(fol);
    k.barkMat.color.copy(k._baseBark).multiplyScalar(1 + 0.25 * br);
    k.blossomMat.color.copy(k._baseBlossom);
  }

  // Switch scenery mode: repaint the backdrop and rebuild streamed chunks around the player.
  setMode(id, playerS = START_S) {
    if (!MODES[id]) return;
    const changed = this.mode !== id;
    this.mode = id;
    this._applyBackdrop(id);
    if (!changed || !this.road) return;
    for (const ch of this.chunks.values()) this._disposeChunk(ch);
    this.chunks.clear();
    this.queue.length = 0;
    const ci0 = Math.floor(playerS / CHUNK);
    for (let ci = Math.max(0, ci0 - 2); ci <= ci0 + Math.ceil(AHEAD / CHUNK) + 1; ci++) this._buildChunk(ci);
    this.updateLOD(playerS, true);
  }

  setSeed(seed, startS = START_S) {
    this.seed = seed >>> 0;
    this.road = new RoadPath(this.seed);
    this.road.ensure(AHEAD + startS + 256);
    // clear existing chunks
    for (const ch of this.chunks.values()) this._disposeChunk(ch);
    this.chunks.clear();
    this.queue.length = 0;
    const ci0 = Math.floor(startS / CHUNK);
    const all = [];
    for (let ci = Math.max(0, ci0 - 2); ci <= ci0 + Math.ceil(AHEAD / CHUNK) + 1; ci++) all.push(ci);
    // Build every chunk for the prepared stretch up front so driving never hitches.
    for (const ci of all) this._buildChunk(ci);
    this.updateLOD(startS, true);
  }

  update(playerS, cameraS) {
    if (!this.road) return;
    // stream ahead
    const wantTo = Math.floor((playerS + AHEAD) / CHUNK) + 1;
    for (let ci = Math.max(0, Math.floor(playerS / CHUNK)); ci <= wantTo; ci++) {
      if (!this.chunks.has(ci) && !this.queue.includes(ci)) this.queue.push(ci);
    }
    if (this.queue.length) {
      // build at most 1 chunk per frame; queue is sorted by distance
      const ci = this.queue.shift();
      if (!this.chunks.has(ci)) this._buildChunk(ci);
    }
    // dispose far behind
    const behindCi = Math.floor((playerS - 82) / CHUNK);
    for (const [ci, ch] of this.chunks) {
      if (ci < behindCi || ci > wantTo + 2) { this._disposeChunk(ch); this.chunks.delete(ci); }
    }
    this.updateLOD(playerS, false);
  }

  updateLOD(playerS) {
    for (const [ci, ch] of this.chunks) {
      // three-tier tree LOD: near (dense boughs + trunk), mid (fewer cards), far (cheap crowns in the mist)
      const near = ch.c1 > playerS - 22 && ch.c0 < playerS + 52;
      const mid = ch.c1 > playerS - 60 && ch.c0 < playerS + 136;
      // only trees right beside the player need to feed the small shadow frustum
      const shadowed = ch.c1 > playerS - 26 && ch.c0 < playerS + 38;
      if (ch.lods) {
        for (const set of ch.lods) {
          for (const o of set.near) { o.im.visible = near; if (o.cast) o.im.castShadow = shadowed; }
          for (const o of set.mid) o.im.visible = !near && mid;
          for (const o of set.far) o.im.visible = !near && !mid;
        }
      }
      for (const m of ch.nearOnly) m.visible = near;
      ch.nearFlag = near; ch.midFlag = mid;
    }
  }

  // Reflection / probe passes are tiny and heavily blurred, so drop the expensive near-field dressing
  // (dense boughs, ferns, grass tufts, small rocks) and keep the mid/far silhouettes, guardrail,
  // terrain and sky. Cuts the auxiliary passes to roughly a third of the visible triangle load.
  _applyAuxLods(active) {
    for (const [, ch] of this.chunks) {
      for (const m of ch.nearOnly) m.visible = active ? false : !!ch.nearFlag;
      if (!ch.lods) continue;
      for (const set of ch.lods) {
        for (const o of set.near) o.im.visible = active ? false : !!ch.nearFlag;
        for (const o of set.mid) o.im.visible = active ? !!ch.midFlag : (!ch.nearFlag && !!ch.midFlag);
        for (const o of set.far) o.im.visible = active ? !ch.midFlag : (!ch.nearFlag && !ch.midFlag);
      }
    }
  }

  _frameAt(s, out) { return this.road.frameAt(s, out); }

  _disposeChunk(ch) {
    this.group.remove(ch.group);
    ch.group.traverse((o) => {
      if (o.name === 'road') this.roadMeshes.delete(o);
      if (o.isInstancedMesh) o.dispose();
      if (o.isMesh && o.geometry && o.geometry.userData && o.geometry.userData.owned !== false && !o.geometry.userData.shared) o.geometry.dispose();
    });
  }

  // Hide the road ribbons while the mirrored reflection pass is rendered (avoids sampling the
  // reflection target from inside the road shader and keeps the wet film out of the mirror image).
  setReflectionPass(on) {
    this._applyAuxLods(on);
    for (const m of this.roadMeshes) m.visible = !on;
    this.auxRefl = on;
  }

  // Lighter dressing while the car environment cube is captured (keeps the road so the probe's
  // lower hemisphere is not black, but drops the near-field vegetation the 64 px faces can't show).
  setProbePass(on) {
    this._applyAuxLods(on);
    if (!this.auxRefl) for (const m of this.roadMeshes) m.visible = true;
  }

  // Instanced three-tier tree set (near cards + trunk / mid cards / far solid crowns).
  _addTreeSet(group, trees, spec) {
    const n = trees.length;
    if (!n) return null;
    const m = this._m, q = this._q, e = this._e, v = this._v, sc = this._s;
    const mk = (geo, mat, cast) => {
      const im = new THREE.InstancedMesh(geo, mat, n);
      im.castShadow = !!cast; im.receiveShadow = false;
      return im;
    };
    const near = (spec.near || []).map((p) => ({ im: mk(p.geo, p.mat, spec.castShadow && p.cast !== false), cast: !!(spec.castShadow && p.cast !== false) }));
    const mid = (spec.mid || []).map((p) => ({ im: mk(p.geo, p.mat, false) }));
    const far = spec.far ? [{ im: mk(spec.far.geo, spec.far.mat, false) }] : [];
    const all = [...near, ...mid, ...far];
    for (let i = 0; i < n; i++) {
      const t = trees[i];
      q.setFromEuler(e.set(t.tx, t.rot, t.tz, 'YXZ'));
      v.set(t.x, t.y, t.z);
      sc.set(t.h * t.w, t.h, t.h * t.w);
      m.compose(v, q, sc);
      for (const o of all) o.im.setMatrixAt(i, m);
    }
    for (const o of all) {
      o.im.instanceMatrix.needsUpdate = true;
      o.im.computeBoundingSphere?.();
      o.im.visible = false; // updateLOD turns them on
      group.add(o.im);
    }
    return { near, mid, far };
  }

  // ------------------------------------------------------------ chunk construction
  _buildChunk(ci) {
    const t0 = performance.now();
    let tm = t0;
    const timing = this.timing || (this.timing = {});
    const lap = (k) => { const n = performance.now(); timing[k] = (timing[k] || 0) + (n - tm); tm = n; };
    const road = this.road, kit = this.kit;
    const c0 = ci * CHUNK, c1 = c0 + CHUNK;
    const group = new THREE.Group(); group.name = 'chunk' + ci;
    const nearOnly = [];
    const lods = [];
    const rng = rng32(((this.seed ^ 0x9e3779b9) + Math.imul(ci + 1, 0x85ebca6b)) >>> 0);
    road.ensure(c1 + 8);
    const mode = this.mode;
    const sakuraMode = mode === 'sakura';
    const fujiMode = mode === 'fuji';

    // ---------------- road ribbon
    {
      const STEP = 1.6, rows = Math.ceil(CHUNK / STEP);
      const lat = [-ROAD_HALF, -ROAD_HALF * 0.74, -ROAD_HALF * 0.38, 0, ROAD_HALF * 0.38, ROAD_HALF * 0.74, ROAD_HALF];
      const cols = lat.length;
      const nRow = rows + 1;
      const pos = new Float32Array(nRow * cols * 3), uv = new Float32Array(nRow * cols * 2), aRoad = new Float32Array(nRow * cols * 2);
      const idx = [];
      const f = {};
      for (let r = 0; r < nRow; r++) {
        const s = c0 + (r / rows) * CHUNK;
        road.frameAt(s, f);
        for (let j = 0; j < cols; j++) {
          const d = lat[j];
          const k = (r * cols + j);
          pos[k * 3] = f.x + f.rx * d; pos[k * 3 + 1] = f.y + 0.012 - Math.abs(d) * 0.006; pos[k * 3 + 2] = f.z + f.rz * d;
          // crown: tiny camber so the centre sits a hair higher (rain runs off)
          pos[k * 3 + 1] += (1 - Math.abs(d) / ROAD_HALF) * 0.035;
          uv[k * 2] = d / 4.6 + 0.5; uv[k * 2 + 1] = s / 4.6;
          aRoad[k * 2] = d; aRoad[k * 2 + 1] = s;
        }
      }
      for (let r = 0; r < rows; r++) for (let j = 0; j < cols - 1; j++) {
        const a = r * cols + j, b = a + 1, c = a + cols, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('aRoad', new THREE.BufferAttribute(aRoad, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, kit.roadMat);
      mesh.receiveShadow = true; mesh.name = 'road';
      group.add(mesh);
      this.roadMeshes.add(mesh);
    }
    lap('road');

    // ---------------- gravel / dirt shoulders (both sides: road edge -> bank toe / valley lip)
    {
      const STEP = 1.6, rows = Math.ceil(CHUNK / STEP), nR = rows + 3;
      const f = {};
      for (const side of [-1, 1]) {
        const pos = [], uv = [], idx = [];
        for (let r = 0; r < nR; r++) {
          const s = c0 + (r - 1) * STEP;
          road.frameAt(s, f);
          // ragged outer edge so the shoulder does not read as a ruler line
          const j2 = (n2(s * 0.37 + side * 7.1, 3.3) - 0.5) * 0.42;
          const j3 = (n2(s * 0.23 + side * 2.9, 8.7) - 0.5) * 0.8;
          const dList = [ROAD_HALF - 0.02, ROAD_HALF + 0.15, BANK_EDGE + 0.22 + j2, BANK_EDGE + 0.6 + j3];
          const uList = [0.0, 0.17, 0.42, 0.86];
          for (let j = 0; j < 4; j++) {
            const d = side * dList[j];
            let y;
            if (j === 0) y = 0.012 - Math.abs(d) * 0.006 - 0.002;              // tucked just under the road edge
            else if (j === 1) y = -0.028 + (n2(s * 1.1, side * 4.4) - 0.5) * 0.02;
            else if (j === 2) y = groundOffset(d, s) + 0.035;
            else y = groundOffset(d, s) - 0.03;                                 // dips into the hillside
            pos.push(f.x + f.rx * d, f.y + y, f.z + f.rz * d);
            uv.push(uList[j] * 1.25, s * 0.95);
          }
        }
        for (let r = 0; r < nR - 1; r++) for (let j = 0; j < 3; j++) {
          const a = r * 4 + j, b = a + 1, c = a + 4, d = c + 1;
          // winding: columns progress toward -X on the valley side (like the road), +X on the bank side
          if (side > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        const mesh = new THREE.Mesh(g, kit.gravelMat);
        mesh.receiveShadow = true; mesh.name = 'shoulder';
        group.add(mesh);
      }
    }
    lap('shoulder');

    // ---------------- terrain (banks + valley)
    {
      const rows = Math.ceil(CHUNK / TERRAIN_STEP);
      const f = {};
      // profile columns: left far -> right far
      const cols = [];
      for (let i = LEFT_T.length - 1; i >= 0; i--) cols.push({ side: -1, t: LEFT_T[i], d: -(BANK_EDGE + LEFT_T[i]) });
      for (let i = 0; i < RIGHT_T.length; i++) cols.push({ side: 1, t: RIGHT_T[i], d: BANK_EDGE + RIGHT_T[i] });
      const nCols = cols.length;
      // arc length along cross-section for undistorted UVs
      {
        let acc = 0; let prevH = 0, prevD = cols[0].d;
        for (let j = 0; j < nCols; j++) {
          const c = cols[j];
          const h = groundOffset(c.d, c0 + CHUNK * 0.5);
          if (j > 0) acc += Math.hypot(c.d - prevD, h - prevH);
          c.u = acc; c.h0 = h;
          prevH = h; prevD = c.d;
        }
      }
      // extra overlap row on each side so normals are continuous across chunk seams
      const rowList = [];
      for (let r = -1; r <= rows + 1; r++) rowList.push(c0 + r * TERRAIN_STEP);
      const nRows = rowList.length;
      const pos = new Float32Array(nRows * nCols * 3), uv = new Float32Array(nRows * nCols * 2), aMix = new Float32Array(nRows * nCols * 3);
      const idx = [];
      for (let r = 0; r < nRows; r++) {
        const s = rowList[r];
        road.frameAt(s, f);
        for (let j = 0; j < nCols; j++) {
          const c = cols[j];
          const h = groundOffset(c.d, s);
          const k = r * nCols + j;
          pos[k * 3] = f.x + f.rx * c.d; pos[k * 3 + 1] = f.y + h; pos[k * 3 + 2] = f.z + f.rz * c.d;
          uv[k * 2] = c.u * 0.3; uv[k * 2 + 1] = s * 0.3;
          // rockiness from local slope
          const slope = Math.abs(groundOffset(c.d + 0.6, s) - groundOffset(c.d - 0.6, s)) / 1.2;
          const rock = rockiness(c.d, s, slope);
          const hollow = c.d < -BANK_EDGE ? smoothstep(6, 36, -c.d - BANK_EDGE) * 0.42 : 0.0;
          aMix[k * 3] = rock; aMix[k * 3 + 1] = hollow; aMix[k * 3 + 2] = c.d;
        }
      }
      for (let r = 0; r < nRows - 1; r++) for (let j = 0; j < nCols - 1; j++) {
        const a = r * nCols + j, b = a + 1, c = a + nCols, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('aMix', new THREE.BufferAttribute(aMix, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, kit.terrainMat);
      mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = 'terrain';
      group.add(mesh);
    }
    lap('terrain');

    // ---------------- guardrail (W-beam) + posts
    {
      const prof = [[0.0, 0.0], [0.08, 0.05], [0.22, 0.082], [0.36, 0.058], [0.5, 0.014], [0.64, 0.058], [0.78, 0.082], [0.92, 0.05], [1.0, 0.0]];
      const stepS = 1.0;
      const rows = Math.ceil(CHUNK / stepS);
      const rowS = [];
      for (let r = -1; r <= rows + 1; r++) rowS.push(c0 + r * stepS);
      const nR = rowS.length, nC = prof.length;
      const pos = new Float32Array(nR * nC * 3), uv = new Float32Array(nR * nC * 2);
      const idx = [];
      const f = {};
      for (let r = 0; r < nR; r++) {
        const s = rowS[r]; road.frameAt(s, f);
        for (let j = 0; j < nC; j++) {
          const fy = prof[j][0], bulge = prof[j][1];
          const d = GUARD_LAT + bulge;
          const y = 0.40 + fy * 0.33;
          const k = r * nC + j;
          pos[k * 3] = f.x + f.rx * d; pos[k * 3 + 1] = f.y + y; pos[k * 3 + 2] = f.z + f.rz * d;
          uv[k * 2] = s * 0.4; uv[k * 2 + 1] = fy;
        }
      }
      for (let r = 0; r < nR - 1; r++) for (let j = 0; j < nC - 1; j++) {
        const a = r * nC + j, b = a + 1, c = a + nC, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const rail = new THREE.Mesh(g, kit.metalMat);
      rail.castShadow = true; rail.receiveShadow = true; rail.name = 'guardrail';
      group.add(rail);

      // posts every 4 m
      const postGeo = new THREE.BoxGeometry(0.085, 0.86, 0.15);
      const nPost = Math.floor(CHUNK / 4);
      const posts = new THREE.InstancedMesh(postGeo, kit.metalMat, nPost);
      const m = this._m;
      for (let k = 0; k < nPost; k++) {
        const s = c0 + 1.3 + k * 4;
        road.frameAt(s, f);
        const d = GUARD_LAT - 0.075;
        const fx = f.x + f.rx * d, fz = f.z + f.rz * d;
        // world-axis oriented post; lean along the local frame
        this._q.setFromEuler(this._e.set(0, f.h, 0));
        m.compose(this._v.set(fx, f.y + 0.27, fz), this._q, this._s.set(1, 1, 1));
        posts.setMatrixAt(k, m);
      }
      posts.instanceMatrix.needsUpdate = true;
      posts.castShadow = true; posts.receiveShadow = true;
      posts.computeBoundingSphere?.();
      group.add(posts);

      // reflector plates every 16 m on the rail crest
      const reflGeo = new THREE.BoxGeometry(0.06, 0.09, 0.03);
      if (!kit.reflMat) kit.reflMat = new THREE.MeshStandardMaterial({ color: 0xd9dde0, roughness: 0.35, metalness: 0.2, emissive: 0x222426 });
      const nRefl = Math.floor(CHUNK / 16);
      const refl = new THREE.InstancedMesh(reflGeo, kit.reflMat, nRefl);
      for (let k = 0; k < nRefl; k++) {
        const s = c0 + 5.3 + k * 16;
        road.frameAt(s, f);
        const d = GUARD_LAT + 0.085;
        const fx = f.x + f.rx * d, fz = f.z + f.rz * d;
        this._q.setFromEuler(this._e.set(0, f.h, 0));
        m.compose(this._v.set(fx, f.y + 0.62, fz), this._q, this._s.set(1, 1, 1));
        refl.setMatrixAt(k, m);
      }
      refl.instanceMatrix.needsUpdate = true;
      group.add(refl);
    }
    lap('rail');

    // ---------------- roadside furniture: chevron boards on tight bends, white delineators,
    // drainage grates on the bank gutter and pebbles along the shoulders (one merged draw call)
    {
      const props = { pos: [], nor: [], col: [], idx: [] };
      const f = {};
      const basis = new THREE.Matrix4(), loc = new THREE.Matrix4(), out = new THREE.Matrix4();
      const X = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(), P = new THREE.Vector3();
      const IDQ = new THREE.Quaternion(), IDS = new THREE.Vector3(1, 1, 1);
      const frameMatrix = (fr) => {
        X.set(fr.rx, 0, fr.rz); Z.set(-Math.sin(fr.h), 0, -Math.cos(fr.h));
        basis.makeBasis(X, Y, Z);
        return basis;
      };
      const addLocal = (fr, wx, wy, wz, lx, ly, lz, sx, sy, sz, rz, col, geo = UNIT_BOX) => {
        frameMatrix(fr);
        P.set(wx, wy, wz);
        basis.setPosition(P);
        loc.compose(new THREE.Vector3(lx, ly, lz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, rz || 0)), new THREE.Vector3(sx, sy, sz));
        out.multiplyMatrices(basis, loc);
        appendProp(props, geo, out, col[0], col[1], col[2]);
      };
      // --- chevron boards around bends tighter than ~22 m radius, on the outside of the turn
      let lastBoardS = -1e9;
      for (let s = c0 - 3; s <= c1 + 3; s += 1.5) {
        road.frameAt(s, f);
        if (Math.abs(f.k) < 0.044 || s - lastBoardS < 5.6) continue;
        lastBoardS = s;
        const turnLeft = f.k > 0;                 // heading increasing = left-hand bend
        const side = turnLeft ? 1 : -1;           // outside of the bend: bank (+) or valley (-)
        const d = side > 0 ? BANK_EDGE + 0.62 : -(BANK_EDGE + 0.22);
        const wx = f.x + f.rx * d, wz = f.z + f.rz * d;
        const wy = f.y + (side > 0 ? 1.04 : 1.16);
        // board + posts
        addLocal(f, wx, wy, wz, 0, 0, 0, 0.98, 0.52, 0.05, 0, [0.78, 0.78, 0.74]);
        addLocal(f, wx, wy, wz, -0.33, -0.55, -0.02, 0.06, 1.35, 0.06, 0, [0.30, 0.31, 0.32]);
        addLocal(f, wx, wy, wz, 0.33, -0.55, -0.02, 0.06, 1.35, 0.06, 0, [0.30, 0.31, 0.32]);
        // black border strips top/bottom
        addLocal(f, wx, wy, wz, 0, 0.245, 0.028, 0.96, 0.035, 0.012, 0, [0.06, 0.06, 0.06]);
        addLocal(f, wx, wy, wz, 0, -0.245, 0.028, 0.96, 0.035, 0.012, 0, [0.06, 0.06, 0.06]);
        // three chevrons pointing into the turn
        const dir = turnLeft ? 1 : -1;
        for (let j = 0; j < 3; j++) {
          const cx = -0.29 + j * 0.29;
          addLocal(f, wx, wy, wz, cx - dir * 0.045, 0.072, 0.034, 0.25, 0.062, 0.014, 0.86 * dir, [1.05, 0.36, 0.02]);
          addLocal(f, wx, wy, wz, cx - dir * 0.045, -0.072, 0.034, 0.25, 0.062, 0.014, -0.86 * dir, [1.05, 0.36, 0.02]);
        }
      }
      // --- white delineator posts with orange reflectors along the bank verge every 16 m
      for (let k = 0; k < Math.ceil(CHUNK / 16); k++) {
        const s = c0 + 6 + k * 16;
        road.frameAt(s, f);
        const d = BANK_EDGE + 0.30;
        const gy = f.y + groundOffset(d, s);
        const wx = f.x + f.rx * d, wz = f.z + f.rz * d;
        addLocal(f, wx, gy + 0.33, wz, 0, 0, 0, 0.075, 0.86, 0.075, 0, [0.80, 0.81, 0.78]);
        addLocal(f, wx, gy + 0.60, wz, 0, 0, 0.040, 0.078, 0.10, 0.012, 0, [1.0, 0.30, 0.02]);
        addLocal(f, wx, gy + 0.60, wz, 0, 0, 0.0, 0.08, 0.03, 0.082, 0, [0.10, 0.10, 0.10]);
      }
      // --- slot drains set into the bank-side gutter every 9 m
      for (let k = 0; k < 4; k++) {
        const s = c0 + 3.2 + k * 9 + (rng() - 0.5) * 1.5;
        road.frameAt(s, f);
        const d = 3.94, wx = f.x + f.rx * d, wz = f.z + f.rz * d, wy = roadSurfaceY(f, d) + 0.008;
        addLocal(f, wx, wy, wz, 0, 0, 0, 0.46, 0.016, 0.32, 0, [0.16, 0.165, 0.175]);
        for (let j = 0; j < 4; j++) addLocal(f, wx, wy, wz, 0, 0.010, -0.105 + j * 0.07, 0.36, 0.010, 0.032, 0, [0.025, 0.027, 0.030]);
      }
      // --- pebbles & broken tarmac chips scattered along both shoulders
      for (let i = 0; i < 15; i++) {
        const s = c0 + rng() * CHUNK;
        const side = rng() < 0.66 ? 1 : -1;
        const t = 0.14 + rng() * rng() * 1.15;
        const d = side * (ROAD_HALF + t * 0.55);
        road.frameAt(s, f);
        const gy = f.y + groundOffset(d, s) - 0.005 + (t < 0.35 ? 0.03 : 0);
        const sc = 0.045 + rng() * rng() * 0.13;
        this._q.setFromEuler(this._e.set(rng() * 6.28, rng() * 6.28, rng() * 6.28));
        this._m.compose(this._v.set(f.x + f.rx * d, gy, f.z + f.rz * d), this._q, this._s.set(sc, sc * (0.55 + rng() * 0.35), sc * (0.8 + rng() * 0.4)));
        const g = 0.20 + rng() * 0.26;
        appendProp(props, PEBBLE_GEOS[i % 3], this._m, g * 1.06, g, g * 0.90);
      }
      if (props.idx.length) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(props.pos, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(props.nor, 3));
        g.setAttribute('color', new THREE.Float32BufferAttribute(props.col, 3));
        g.setIndex(props.idx);
        const mesh = new THREE.Mesh(g, kit.propsMat);
        mesh.castShadow = false; mesh.receiveShadow = true; mesh.name = 'props';
        group.add(mesh);
      }
    }
    lap('props');

    // ---------------- rocks (merged static geometry per material set)
    {
      const lists = new Map(); // mat -> geo list
      const f = {};
      const place = (setIdx, variantIdx, s, d, scale, rotY, tiltX, tiltZ, sink) => {
        const set = this.assets.rockSets[setIdx];
        const base = set.variants[variantIdx % set.variants.length];
        road.frameAt(s, f);
        const gy = f.y + groundOffset(d, s);
        const x = f.x + f.rx * d, z = f.z + f.rz * d;
        this._q.setFromEuler(this._e.set(tiltX, rotY, tiltZ, 'YXZ'));
        this._m.compose(this._v.set(x, gy - sink, z), this._q, this._s.set(scale, scale * (0.85 + 0.3 * rng()), scale));
        const g = base.clone().applyMatrix4(this._m);
        g.userData = {};
        if (!lists.has(set.mat)) lists.set(set.mat, []);
        lists.get(set.mat).push(g);
      };
      // big cut-bank outcrops
      const nOut = rng() < 0.72 ? 1 : 2;
      for (let i = 0; i < nOut; i++) {
        const s = c0 + 2 + rng() * (CHUNK - 4);
        const t = 1.4 + rng() * 5.4;
        const setIdx = rng() < 0.6 ? 0 : 1;
        // pick the lighter meshes from each Poly Haven set for real-time budget
        const v = setIdx === 0 ? (rng() < 0.62 ? 2 : 1) : (rng() < 0.5 ? 1 : 3);
        place(setIdx, v, s, BANK_EDGE + t, 2.0 + rng() * 2.8, rng() * 6.28, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.4, 0.55);
      }
      // rock face slab occasionally
      if (rng() < 0.3) {
        const s = c0 + 8 + rng() * (CHUNK - 16);
        const setIdx = 2;
        const set = this.assets.rockSets[setIdx];
        road.frameAt(s, f);
        const d = BANK_EDGE + 3.4;
        const scale = 4.2 + rng() * 3.2;
        const gy = f.y + groundOffset(d, s);
        // baked rock face is rotated so its long axis runs along the road
        this._q.setFromEuler(this._e.set((rng() - 0.5) * 0.25, -f.h + Math.PI * 0.5 + (rng() - 0.5) * 0.5, 0, 'YXZ'));
        this._m.compose(this._v.set(f.x + f.rx * d, gy - scale * 0.34, f.z + f.rz * d), this._q, this._s.set(scale * 1.15, scale, scale * 0.8));
        const g = set.variants[0].clone().applyMatrix4(this._m);
        if (!lists.has(set.mat)) lists.set(set.mat, []);
        lists.get(set.mat).push(g);
      }
      // scattered boulders: bank and valley shoulder
      const nB = 3 + Math.floor(rng() * 2);
      for (let i = 0; i < nB; i++) {
        const s = c0 + rng() * CHUNK;
        const right = rng() < 0.76;
        const t = right ? 0.45 + rng() * 7.5 : 0.8 + rng() * 4.5;
        const d = right ? BANK_EDGE + t : -(BANK_EDGE + t);
        const sc = 0.5 + rng() * rng() * 1.9;
        const setIdx = rng() < 0.55 ? 0 : 1;
        const v = setIdx === 0 ? 2 : (rng() < 0.5 ? 1 : 3);
        place(setIdx, v, s, d, sc, rng() * 6.28, (rng() - 0.5) * 0.5, (rng() - 0.5) * 0.5, sc * 0.22);
      }
      for (const [mat, glist] of lists) {
        const merged = mergeGeos(glist);
        glist.forEach((g) => g.dispose());
        if (!merged) continue;
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = false; mesh.receiveShadow = true; mesh.name = 'rocks';
        group.add(mesh);
      }
    }
    lap('rocks');

    // ---------------- ferns, grass & twiggy shrubs (near-only, merged geometry)
    {
      const f = {};
      const buildVeg = (asset, count, bands, sMin, sScale, spread) => {
        if (!asset || !asset.variants.length || count <= 0) return;
        // use only light hero variants (< 360 tris) so roadside foliage stays cheap
        const light = asset.variants.filter((g) => ((g.index ? g.index.count : g.attributes.position.count) / 3) < 360);
        const pool = light.length ? light : asset.variants;
        const glist = [];
        for (let i = 0; i < count; i++) {
          const s = c0 + rng() * CHUNK;
          const band = bands[Math.floor(rng() * bands.length)];
          const side = rng() < 0.62 ? 1 : -1;
          const jitter = (rng() - 0.5) * 2.6;
          const t = Math.max(0.25, band + jitter * 0.5 + 0.2);
          const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t * 0.92);
          road.frameAt(s, f);
          const gy = f.y + groundOffset(d, s);
          // slight outward lean following the bank
          const lean = side > 0 ? -0.25 - rng() * 0.25 : 0.18 + rng() * 0.25;
          const scale = sScale * (0.7 + rng() * 0.7) * spread;
          const base = pool[Math.floor(rng() * pool.length)];
          this._q.setFromEuler(this._e.set(lean * (side > 0 ? 1 : -1) * 0.8, rng() * 6.28, lean * 0.5, 'YXZ'));
          this._m.compose(this._v.set(f.x + f.rx * d, gy - 0.04, f.z + f.rz * d), this._q, this._s.set(scale, scale, scale));
          glist.push(base.clone().applyMatrix4(this._m));
        }
        const merged = mergeGeos(glist);
        glist.forEach((g) => g.dispose());
        if (!merged) return;
        const mesh = new THREE.Mesh(merged, asset.mat);
        mesh.castShadow = false; mesh.receiveShadow = true; mesh.name = 'veg';
        mesh.visible = false;
        group.add(mesh); nearOnly.push(mesh);
      };
      const fernC = this.quality.fernChance * (sakuraMode ? 0.75 : 1);
      buildVeg(this.assets.fern, Math.round((10 + Math.floor(rng() * 5)) * fernC), [0.35, 1.2, 2.4, 3.8, 5.4, 7.2], 0, 1.0, 1.0);
      buildVeg(this.assets.grass, Math.round((18 + Math.floor(rng() * 7)) * fernC), [0.15, 0.6, 1.3, 2.2, 3.5, 5.2], 0, 0.66, 1.0);
      // low twiggy shrubs on the verge (also near-only)
      const nShrub = sakuraMode ? 3 : 7;
      const sList = [];
      for (let i = 0; i < nShrub; i++) {
        const s = c0 + rng() * CHUNK;
        const side = rng() < 0.66 ? 1 : -1;
        const t = 0.3 + rng() * 1.8;
        const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t);
        road.frameAt(s, f);
        const gy = f.y + groundOffset(d, s);
        const sc = 0.8 + rng() * 1.1;
        this._q.setFromEuler(this._e.set(0, rng() * 6.28, (rng() - 0.5) * 0.3, 'YXZ'));
        this._m.compose(this._v.set(f.x + f.rx * d, gy - 0.06, f.z + f.rz * d), this._q, this._s.set(sc, sc, sc));
        sList.push(kit.shrub.clone().applyMatrix4(this._m));
      }
      const mergedShrub = mergeGeos(sList);
      sList.forEach((g) => g.dispose());
      if (mergedShrub) {
        const m = new THREE.Mesh(mergedShrub, kit.foliageMat);
        m.visible = false; m.name = 'shrubs';
        group.add(m); nearOnly.push(m);
      }
      // wildflower & meadow-grass cards for the spring modes (sakura drizzle, clear Fuji morning)
      if (sakuraMode || fujiMode) {
        const tp = [], tn = [], tuv = [], ti = [];
        const tmp = new THREE.Matrix4(), rot = new THREE.Matrix4(), nrm = new THREE.Vector3();
        const regs = [TUFT_REG[0], TUFT_REG[1], TUFT_REG[2], TUFT_REG[3], TUFT_REG[4], TUFT_REG[4], TUFT_REG[5]];
        const nT = sakuraMode ? 16 : Math.round(9 + rng() * 4);
        for (let i = 0; i < nT; i++) {
          const s = c0 + rng() * CHUNK;
          const side = rng() < 0.7 ? 1 : -1;
          const t = 0.35 + rng() * rng() * 4.4;
          const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t * 0.9);
          road.frameAt(s, f);
          const gy = f.y + groundOffset(d, s) - 0.03;
          const h = 0.55 + rng() * 0.5;
          const reg = regs[Math.floor(rng() * regs.length)];
          const yaw0 = rng() * 6.28;
          for (let c = 0; c < 2; c++) {
            const yaw = yaw0 + c * 1.5708;
            tmp.makeTranslation(f.x + f.rx * d, gy, f.z + f.rz * d);
            rot.makeRotationY(yaw);
            tmp.multiply(rot);
            nrm.set(Math.sin(yaw) * 0.25, 0.92, Math.cos(yaw) * 0.25).normalize();
            pushTuftCard(tp, tn, tuv, ti, tmp, h * 1.15, h, reg, nrm);
          }
        }
        const tg = new THREE.BufferGeometry();
        tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3));
        tg.setAttribute('normal', new THREE.Float32BufferAttribute(tn, 3));
        tg.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
        tg.setIndex(ti);
        const tm = new THREE.Mesh(tg, kit.tuftMat);
        tm.castShadow = false; tm.receiveShadow = true; tm.name = 'tufts'; tm.visible = false;
        group.add(tm); nearOnly.push(tm);
      }
    }
    lap('veg');

    // ---------------- trees: conifers (pine / fuji / sparse in sakura) + wild cherry (sakura / accents in fuji)
    {
      const f = {};
      const trees = [];
      const addTree = (s, d, height, widthMul = 1) => {
        road.frameAt(s, f);
        const gy = f.y + groundOffset(d, s);
        const x = f.x + f.rx * d, z = f.z + f.rz * d;
        trees.push({ x, y: gy - 0.15, z, h: height, w: widthMul, rot: rng() * 6.28, tx: (rng() - 0.5) * 0.07, tz: (rng() - 0.5) * 0.07 });
      };
      const tc = this.quality.treeChance;
      // ---- conifer plantation
      if (!sakuraMode) {
        // right bank: dense fir forest climbing the cut slope
        const nRight = Math.round((fujiMode ? 22 : 25) * tc);
        for (let i = 0; i < nRight; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 3.1 + Math.pow(rng(), 1.5) * 68;
          const d = BANK_EDGE + t;
          const height = 11.5 + rng() * 10 + smoothstep(14, 55, t) * 2.5;
          addTree(s, d, height, 1.0 + rng() * 0.28);
        }
        // left valley: taller firs dropping below the guardrail
        const nLeft = Math.round((fujiMode ? 20 : 27) * tc);
        for (let i = 0; i < nLeft; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 3.0 + Math.pow(rng(), 1.42) * 112;
          const d = -(BANK_EDGE + t);
          const deep = smoothstep(8, 46, t);
          const height = 15 + rng() * 11 + deep * 8;
          addTree(s, d, height, 1.0 + rng() * 0.28);
        }
        // landmark firs tucked into the verge to frame the road
        for (let i = 0; i < 3; i++) {
          const side = i < 2 ? 1 : -1;
          const s = c0 + rng() * CHUNK;
          const t = 2.8 + rng() * 4.2;
          const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t);
          addTree(s, d, 13 + rng() * 8, 1.05 + rng() * 0.25);
        }
      } else {
        // sakura pass: a few dark firs stay standing deep on the slopes for contrast
        const nR = Math.round(8 * tc), nL = Math.round(7 * tc);
        for (let i = 0; i < nR; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 6.5 + Math.pow(rng(), 1.3) * 62;
          addTree(s, BANK_EDGE + t, 12 + rng() * 9, 1.0 + rng() * 0.24);
        }
        for (let i = 0; i < nL; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 9 + Math.pow(rng(), 1.35) * 104;
          addTree(s, -(BANK_EDGE + t), 16 + rng() * 11 + smoothstep(10, 46, t) * 6, 1.0 + rng() * 0.24);
        }
      }
      const coniferLod = this._addTreeSet(group, trees, {
        near: [{ geo: kit.near.foliage, mat: kit.foliageMat }, { geo: kit.near.trunk, mat: kit.barkMat }],
        castShadow: true,
        mid: [{ geo: kit.mid.foliage, mat: kit.foliageMat }],
        far: { geo: kit.far, mat: kit.farMat },
      });
      if (coniferLod) lods.push(coniferLod);

      // ---- wild cherry trees (yamazakura) for the blossom pass, accents for Fuji morning
      if (sakuraMode || fujiMode) {
        const sk = [];
        const addSakura = (s, d, height, widthMul = 1) => {
          road.frameAt(s, f);
          const gy = f.y + groundOffset(d, s);
          sk.push({ x: f.x + f.rx * d, y: gy - 0.12, z: f.z + f.rz * d, h: height, w: widthMul, rot: rng() * 6.28, tx: (rng() - 0.5) * 0.08, tz: (rng() - 0.5) * 0.08 });
        };
        if (sakuraMode) {
          const nR = Math.round(21 * tc), nL = Math.round(23 * tc);
          // right bank: blossom boughs spilling over the cut slope
          for (let i = 0; i < nR; i++) {
            const s = c0 + rng() * CHUNK;
            const t = 2.5 + Math.pow(rng(), 1.45) * 54;
            addSakura(s, BANK_EDGE + t, 7.2 + rng() * 4.2 + smoothstep(12, 50, t) * 1.8, 0.92 + rng() * 0.32);
          }
          // left valley: cherry crowns rising out of the gorge to guardrail height
          for (let i = 0; i < nL; i++) {
            const s = c0 + rng() * CHUNK;
            const t = 2.3 + Math.pow(rng(), 1.4) * 92;
            addSakura(s, -(BANK_EDGE + t), 8.4 + rng() * 4.6 + smoothstep(8, 46, t) * 3.4, 0.92 + rng() * 0.32);
          }
          // landmark trees leaning right over the verge
          for (let i = 0; i < 4; i++) {
            const side = i < 3 ? -1 : 1;
            const s = c0 + (i + 0.22 + rng() * 0.6) * (CHUNK / 4.2);
            const t = 1.75 + rng() * 2.1;
            addSakura(s, side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t), 8.6 + rng() * 2.6, 1.02 + rng() * 0.24);
          }
        } else {
          for (let i = 0; i < 6; i++) {
            const s = c0 + rng() * CHUNK;
            const right = i < 4;
            const t = 2.4 + rng() * (right ? 24 : 42);
            addSakura(s, right ? BANK_EDGE + t : -(BANK_EDGE + t), 6.8 + rng() * 3.6, 0.9 + rng() * 0.28);
          }
          for (let i = 0; i < 2; i++) {
            const side = i === 0 ? 1 : -1;
            const s = c0 + rng() * CHUNK;
            const t = 2.0 + rng() * 2.2;
            addSakura(s, side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t), 7.6 + rng() * 2.4, 1.0 + rng() * 0.22);
          }
        }
        const sakuraLod = this._addTreeSet(group, sk, {
          near: [{ geo: kit.sakuraNear.foliage, mat: kit.blossomMat }, { geo: kit.sakuraNear.trunk, mat: kit.sakuraBarkMat }],
          castShadow: true,
          mid: [{ geo: kit.sakuraMid.foliage, mat: kit.blossomMat }, { geo: kit.sakuraMid.trunk, mat: kit.sakuraBarkMat }],
          far: { geo: kit.sakuraFar, mat: kit.farBlossomMat },
        });
        if (sakuraLod) lods.push(sakuraLod);
      }
      const ch = { ci, c0, c1, group, nearOnly, lods };
      this.chunks.set(ci, ch);
    }

    lap('trees');
    this.group.add(group);
    this.buildCount++; this.buildMs += performance.now() - t0;
  }
}
