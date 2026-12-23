import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoadPath } from './road.js';
import { MODELS, createMetalMaterial, createFoliageMaterial, createBarkMaterial, createFarConiferMaterial, createRockMaterialFromGLTF, createRoadMaterial, createTerrainMaterial, createGravelMaterial } from './materials.js';
import { buildConiferNear, buildConiferMid, buildConiferFar, buildShrubCard } from './trees.js';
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
const GROUND_TREES_R = [2.6, 6.8, 11.4, 16.2, 21.4, 27, 33, 40, 48, 57, 68, 82, 98];
const GROUND_TREES_L = [2.4, 5.6, 9.2, 13.2, 17.6, 22.4, 27.8, 33.8, 40.5, 48, 56.5, 66, 77, 90, 108, 128];
const ROCK_T_R = [1.1, 3.4, 7.5, 12.5, 19];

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

export function makeWorldKit(manager, assets) {
  const kit = {
    roadMat: createRoadMaterial(manager),
    terrainMat: createTerrainMaterial(manager),
    gravelMat: createGravelMaterial(),
    metalMat: createMetalMaterial(manager),
    foliageMat: createFoliageMaterial(manager),
    barkMat: createBarkMaterial(manager),
    farMat: createFarConiferMaterial(manager),
    near: buildConiferNear(7),
    mid: buildConiferMid(9),
    far: buildConiferFar(11),
    shrub: buildShrubCard(),
  };
  kit.near.foliage.userData.owned = false;
  kit.near.trunk.userData.owned = false;
  kit.mid.foliage.userData.owned = false;
  kit.far.userData.owned = false;
  kit.shrub.userData.owned = false;
  return kit;
}

export class WorldStreamer {
  constructor(scene, kit, assets) {
    this.scene = scene; this.kit = kit; this.assets = assets;
    this.group = new THREE.Group(); this.group.name = 'world';
    scene.add(this.group);
    this.chunks = new Map();
    this.queue = [];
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
    this.ridges.add(buildRidgeLayer(520, 44, 58, 0x71868a, 0x2c4143, 3, 224));
    this.ridges.add(buildRidgeLayer(820, 88, 98, 0x819597, 0x3d5255, 7, 192));
    this.ridges.add(buildRidgeLayer(1160, 152, 150, 0x93a5a6, 0x566a6e, 13, 160));
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(1500, 40),
      new THREE.MeshBasicMaterial({ color: 0x62777a, fog: false, depthWrite: false })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.y = -150; floor.renderOrder = -5;
    this.ridges.add(floor);
  }

  updateBackdrop(camera) {
    if (!this.ridges) return;
    this.ridges.position.set(camera.position.x, camera.position.y - 12, camera.position.z);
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
      // three-tier conifer LOD: near (dense boughs + trunk), mid (fewer bough cards), far (cheap fir cones in the mist)
      const near = ch.c1 > playerS - 22 && ch.c0 < playerS + 52;
      const mid = ch.c1 > playerS - 60 && ch.c0 < playerS + 136;
      if (ch.treeNearFoliage) {
        ch.treeNearFoliage.visible = near; ch.treeNearTrunk.visible = near;
        ch.treeMid.visible = !near && mid;
        ch.treeFar.visible = !near && !mid;
        // only conifers right beside the player need to feed the small shadow frustum
        const shadowed = ch.c1 > playerS - 26 && ch.c0 < playerS + 38;
        ch.treeNearFoliage.castShadow = shadowed; ch.treeNearTrunk.castShadow = shadowed;
      }
      for (const m of ch.nearOnly) m.visible = near;
    }
  }

  _frameAt(s, out) { return this.road.frameAt(s, out); }

  _disposeChunk(ch) {
    this.group.remove(ch.group);
    ch.group.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.isMesh && o.geometry && o.geometry.userData.owned !== false) o.geometry.dispose();
    });
  }

  // ------------------------------------------------------------ chunk construction
  _buildChunk(ci) {
    const t0 = performance.now();
    const road = this.road, kit = this.kit;
    const c0 = ci * CHUNK, c1 = c0 + CHUNK;
    const group = new THREE.Group(); group.name = 'chunk' + ci;
    const nearOnly = [];
    const rng = rng32(((this.seed ^ 0x9e3779b9) + Math.imul(ci + 1, 0x85ebca6b)) >>> 0);
    road.ensure(c1 + 8);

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
    }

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
        this._q.setFromEuler(this._e.set(0, f.h, 0));
        m.compose(this._v.set(fx, f.y + 0.27, fz), this._q, this._s.set(1, 1, 1));
        posts.setMatrixAt(k, m);
      }
      posts.instanceMatrix.needsUpdate = true;
      posts.castShadow = true; posts.receiveShadow = true;
      posts.computeBoundingSphere?.();
      group.add(posts);

      // reflector plates every 8 m on the rail crest
      const reflGeo = new THREE.BoxGeometry(0.06, 0.09, 0.03);
      const reflMat = new THREE.MeshStandardMaterial({ color: 0xd9dde0, roughness: 0.35, metalness: 0.2, emissive: 0x222426 });
      const nRefl = Math.floor(CHUNK / 8);
      const refl = new THREE.InstancedMesh(reflGeo, reflMat, nRefl);
      for (let k = 0; k < nRefl; k++) {
        const s = c0 + 5.3 + k * 16;
        road.frameAt(s, f);
        const d = GUARD_LAT + 0.085;
        const fx = f.x + f.rx * d + f.tx * 0, fz = f.z + f.rz * d;
        this._q.setFromEuler(this._e.set(0, f.h, 0));
        m.compose(this._v.set(fx, f.y + 0.62, fz), this._q, this._s.set(1, 1, 1));
        refl.setMatrixAt(k, m);
      }
      refl.instanceMatrix.needsUpdate = true;
      group.add(refl);
    }

    // ---------------- rocks (merged static geometry per material set)
    {
      const lists = new Map(); // mat -> geo list
      const f = {};
      const place = (setIdx, variantIdx, s, d, scale, rotY, tiltX, tiltZ, sink) => {
        const set = this.assets.rockSets[setIdx];
        const base = set.variants[variantIdx % set.variants.length];
        road.frameAt(s, f);
        const side = d >= 0 ? 1 : -1;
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
        const setV = this.assets.rockSets[setIdx].variants;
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

    // ---------------- ferns & grass (near-only, merged geometry)
    {
      const f = {};
      const buildVeg = (asset, count, bands, sMin, sScale, spread) => {
        if (!asset || !asset.variants.length) return;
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
      buildVeg(this.assets.fern, Math.round((10 + Math.floor(rng() * 5)) * this.quality.fernChance), [0.35, 1.2, 2.4, 3.8, 5.4, 7.2], 0, 1.0, 1.0);
      buildVeg(this.assets.grass, Math.round((18 + Math.floor(rng() * 7)) * this.quality.fernChance), [0.15, 0.6, 1.3, 2.2, 3.5, 5.2], 0, 0.66, 1.0);
      // low twiggy shrubs on the verge (also near-only)
      const sList = [];
      road.frameAt(c0 + 16, f);
      for (let i = 0; i < 7; i++) {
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
    }

    // ---------------- conifers
    {
      const N_ROWS = 6;
      const trees = [];
      const f = {};
      const addTree = (s, d, side, height, widthMul = 1) => {
        road.frameAt(s, f);
        const gy = f.y + groundOffset(d, s);
        const x = f.x + f.rx * d, z = f.z + f.rz * d;
        trees.push({ x, y: gy - 0.15, z, h: height, w: widthMul, rot: rng() * 6.28, tx: (rng() - 0.5) * 0.07, tz: (rng() - 0.5) * 0.07 });
      };
      const tc = this.quality.treeChance;
      // ---- right bank: dense spruce forest climbing the cut slope
      const nRight = Math.round(25 * tc);
      for (let i = 0; i < nRight; i++) {
        const s = c0 + rng() * CHUNK;
        const t = 3.1 + Math.pow(rng(), 1.5) * 68;
        const d = BANK_EDGE + t;
        const height = 11.5 + rng() * 10 + smoothstep(14, 55, t) * 2.5;
        addTree(s, d, 1, height, 1.0 + rng() * 0.28);
      }
      // ---- left valley: taller firs dropping below the guardrail
      const nLeft = Math.round(27 * tc);
      for (let i = 0; i < nLeft; i++) {
        const s = c0 + rng() * CHUNK;
        const t = 3.0 + Math.pow(rng(), 1.42) * 112;
        const d = -(BANK_EDGE + t);
        const deep = smoothstep(8, 46, t);
        const height = 15 + rng() * 11 + deep * 8;
        addTree(s, d, -1, height, 1.0 + rng() * 0.28);
      }
      // ---- landmark trees tucked into the verge to frame the road
      for (let i = 0; i < 3; i++) {
        const side = i < 2 ? 1 : -1;
        const s = c0 + rng() * CHUNK;
        const t = 2.8 + rng() * 4.2;
        const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t);
        addTree(s, d, side, 13 + rng() * 8, 1.05 + rng() * 0.25);
      }
      // build instance matrices
      const n = trees.length;
      const makeInst = (geo, mat, cast) => {
        const im = new THREE.InstancedMesh(geo, mat, n);
        im.castShadow = !!cast; im.receiveShadow = false;
        return im;
      };
      const nearFol = makeInst(kit.near.foliage, kit.foliageMat, true);
      const nearTrunk = makeInst(kit.near.trunk, kit.barkMat, true);
      const midFol = makeInst(kit.mid.foliage, kit.foliageMat, false);
      const far = makeInst(kit.far, kit.farMat, false);
      const m = this._m, q = this._q, e = this._e, v = this._v, sc = this._s;
      for (let i = 0; i < n; i++) {
        const t = trees[i];
        q.setFromEuler(e.set(t.tx, t.rot, t.tz, 'YXZ'));
        v.set(t.x, t.y, t.z);
        sc.set(t.h * t.w, t.h, t.h * t.w);
        m.compose(v, q, sc);
        nearFol.setMatrixAt(i, m); nearTrunk.setMatrixAt(i, m); midFol.setMatrixAt(i, m); far.setMatrixAt(i, m);
      }
      for (const im of [nearFol, nearTrunk, midFol, far]) {
        im.instanceMatrix.needsUpdate = true;
        im.computeBoundingSphere?.();
        group.add(im);
      }
      nearFol.visible = false; nearTrunk.visible = false; midFol.visible = false; far.visible = false; // updateLOD turns them on
      nearFol.name = 'treeNear'; nearTrunk.name = 'treeTrunk'; midFol.name = 'treeMid'; far.name = 'treeFar';
      const ch = { ci, c0, c1, group, nearOnly, treeNearFoliage: nearFol, treeNearTrunk: nearTrunk, treeMid: midFol, treeFar: far, trees: n };
      this.chunks.set(ci, ch);
    }

    this.group.add(group);
    this.buildCount++; this.buildMs += performance.now() - t0;
  }
}
