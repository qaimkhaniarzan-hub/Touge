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

export const ROAD_HALF = 4.3;
export const BANK_EDGE = 4.5;
export const CHUNK = 32;
export const AHEAD = 8 * CHUNK;
export const TERRAIN_STEP = 2.0;
export const START_S = 48;

const TILE = 64;
const TSTEP = 2;
const NEAR_RADIUS = 54;
const FAR_TILE = 128;
const FSTEP = 8;
const FAR_RADIUS = 384;
const tileKey = (tx, tz) => (tx + 4096) * 16384 + (tz + 4096);
const tileTX = (key) => Math.floor(key / 16384) - 4096;
const tileTZ = (key) => (key % 16384) - 4096;

const farKey = (tx, tz) => -(tileKey(tx, tz)) - 1;
const farTX = (k) => tileTX(-(k + 1));
const farTZ = (k) => tileTZ(-(k + 1));

const farMask = (tx, tz, near) => {
  let m = 0;
  for (let i = 0; i < 4; i++) {
    const nx = tx * 2 + (i & 1), nz = tz * 2 + (i >> 1);
    if (near.has(tileKey(nx, nz))) m |= 1 << i;
  }
  return m;
};

function aabbDist2(x0, z0, size, px, pz) {
  const dx = px < x0 ? x0 - px : (px > x0 + size ? px - x0 - size : 0);
  const dz = pz < z0 ? z0 - pz : (pz > z0 + size ? pz - z0 - size : 0);
  return dx * dx + dz * dz;
}

function n2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export async function loadPropAssets(manager) {
  const loader = new GLTFLoader(manager);
  const load = (url) => new Promise((res, rej) => loader.load(url, res, undefined, rej));
  const assets = { rockSets: [], fern: null, grass: null };
  const [set01, set02, face, fern, grass] = await Promise.all([
    load(MODELS + 'rock_moss_set_01.glb'),
    load(MODELS + 'rock_moss_set_02.glb'),
    load(MODELS + 'rock_face_01.glb'),
    load(MODELS + 'fern_02.glb'),
    load(MODELS + 'grass_medium_01.glb'),
  ]);

  for (const [kind, gltf] of [['set01', set01], ['set02', set02], ['face', face]]) {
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

  for (const [key, gltf] of [['fern', fern], ['grass', grass]]) {
    const baked = bakeScene(gltf.scene);
    const variants = [];
    let mat = null;
    for (const m of baked.meshes) {
      mat = m.mat;
      const g = m.geo;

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

function buildRidgeLayer(radius, hBase, hAmp, colLowHex, colHighHex, seed, segs = 192) {
  const pos = [], col = [], idx = [];
  const cLow = new THREE.Color(colLowHex), cHigh = new THREE.Color(colHighHex);
  const rowsF = [0.0, 0.36, 0.72, 1.0];
  for (let i = 0; i <= segs; i++) {
    const ia = i % segs;
    const a = (ia / segs) * Math.PI * 2;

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

      let c;
      if (r === 0) c = cLow.clone().lerp(cHigh, 0.12);
      else if (r === 1) c = cLow.clone().lerp(cHigh, 0.52);
      else if (r === 2) c = cHigh.clone();
      else c = cHigh.clone().lerp(cLow, 0.30);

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

function makeFujiMaterial(tex) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, fog: false, side: THREE.DoubleSide,
    uniforms: { uMap: { value: tex }, uHaze: { value: new THREE.Color(0xd2e6f4) } },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D uMap; uniform vec3 uHaze; varying vec2 vUv;
      void main() {

        vec2 uv = vec2(0.12 + vUv.x * 0.76, 0.02 + vUv.y * 0.96);
        vec3 c = texture2D(uMap, uv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 0.94);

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

const UNIT_CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 7, 1, false);
const POLE_GEO = new THREE.CylinderGeometry(0.36, 0.5, 1, 6, 1, false);
const LOG_GEO = new THREE.CylinderGeometry(0.44, 0.5, 1, 7, 1, false);
const DISC_GEO = new THREE.CylinderGeometry(0.5, 0.5, 1, 16, 1, false);

const POLE_SP = 34;
function poleSite(road, seed, k) {
  const s = k * POLE_SP + 11 + ((hash2(seed & 0xffff, k * 7 + 3) - 0.5) * 5);
  const f = road.frameAt(s, {});
  const side = -road.valleySide(s) || 1;
  const d = side * (6.35 + hash2(seed & 0xffff, k * 13 + 1) * 0.9);
  const x = f.x + f.rx * d, z = f.z + f.rz * d;
  const t = road.terrainAt(x, z, {});
  if (t.near && t.dist < 6.0) return null;
  if (Math.abs(t.y - f.y) > 4.2) return null;
  return { s, x, z, y: t.y, f, side, h: 8.1 + hash2(seed & 0xffff, k * 5 + 9) * 1.2 };
}

const _spanY = new THREE.Vector3();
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

const TUFT_CELL = [
  [0.0, 0.75], [0.5, 0.75],
  [0.0, 0.50], [0.5, 0.50],
  [0.0, 0.25], [0.5, 0.25],
  [0.0, 0.0], [0.5, 0.0],
];
const TUFT_SPECIES = {
  sakura: [0, 1, 1, 2, 3, 4, 5, 5, 4, 5, 5, 6, 7, 0, 1, 5],
  fuji: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 0],
  pine: [0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 4, 4, 6, 0, 1, 2],
};
const TUFT_HEIGHT = [0.42, 0.62, 0.86, 0.5, 0.42, 0.45, 0.46, 0.58];

function makeTuftCardGeometry(max) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 0.94, 0.34, 0, 0.94, 0.34, 0, 0.94, 0.34, 0, 0.94, 0.34]), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
  g.setAttribute('aUvOff', new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}

function roadSurfaceY(f, d) {
  return f.y + 0.012 - Math.abs(d) * 0.006 + (1 - Math.min(1, Math.abs(d) / ROAD_HALF)) * 0.035;
}

export function makeWorldKit(manager) {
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

  kit.metalDS = kit.metalMat.clone();
  kit.metalDS.side = THREE.DoubleSide;
  kit.metalDS.envMap = kit.metalMat.envMap;
  kit.reflMat = new THREE.MeshStandardMaterial({ color: 0xd9dde0, roughness: 0.35, metalness: 0.2, emissive: 0x222426 });
  kit.near.foliage.userData.owned = false; kit.near.trunk.userData.owned = false;
  kit.mid.foliage.userData.owned = false;
  kit.far.userData.owned = false;
  kit.shrub.userData.owned = false;
  kit.sakuraNear.foliage.userData.owned = false; kit.sakuraNear.trunk.userData.owned = false;
  kit.sakuraMid.foliage.userData.owned = false; kit.sakuraMid.trunk.userData.owned = false;
  kit.sakuraFar.userData.owned = false;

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
    this.roadMeshes = new Set();
    this._reflectionRoadVisibility = null;
    this.seed = 0; this.road = null;
    this._rf = {};
    this._rf2 = {};
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3();
    this._e = new THREE.Euler();
    this._col = new THREE.Color();
    this.lodNearS = 50;
    this.quality = { treeChance: 1, fernChance: 1 };
    this.buildCount = 0; this.buildMs = 0;
    this._tileMs = 0;
    this._initTerrain();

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
    if (id === 'sakura') k.blossomMat.color.setRGB(1.04, 0.89, 0.94);
  }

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
    this.road.ensure(AHEAD + startS + 420);

    for (const ch of this.chunks.values()) this._disposeChunk(ch);
    this.chunks.clear();
    this.queue.length = 0;
    this._clearTerrain();
    this._tileMs = 0;
    const ci0 = Math.floor(startS / CHUNK);
    const lo = Math.max(0, ci0 - 2), hi = ci0 + Math.ceil(AHEAD / CHUNK) + 1;

    for (let ci = lo; ci <= hi; ci++) this._buildChunk(ci);

    this._syncTiles(Math.max(0, lo * CHUNK - 16), (hi + 1) * CHUNK + 16, false);
    this._terrainRange = [Math.floor((startS - 82) / CHUNK), Math.floor((startS + AHEAD) / CHUNK) + 1];
    this.updateLOD(startS, true);
  }

  update(playerS, cameraS) {
    if (!this.road) return;
    let changed = false;

    const wantTo = Math.floor((playerS + AHEAD) / CHUNK) + 1;
    for (let ci = Math.max(0, Math.floor(playerS / CHUNK)); ci <= wantTo; ci++) {
      if (!this.chunks.has(ci) && !this.queue.includes(ci)) this.queue.push(ci);
    }
    if (this.queue.length) {

      const ci = this.queue.shift();
      if (!this.chunks.has(ci)) { this._buildChunk(ci); changed = true; }
    }

    const behindCi = Math.floor((playerS - 82) / CHUNK);
    for (const [ci, ch] of this.chunks) {
      if (ci < behindCi || ci > wantTo + 2) { this._disposeChunk(ch); this.chunks.delete(ci); changed = true; }
    }
    const tr = this._terrainRange;
    if (changed || !tr || tr[0] !== behindCi || tr[1] !== wantTo) {
      this._terrainRange = [behindCi, wantTo];
      this.road.ensure((wantTo + 3) * CHUNK + 240);
      this._syncTiles(Math.max(0, behindCi * CHUNK - 16), (wantTo + 2) * CHUNK + 16, false);
    }

    for (let i = 0; i < 2; i++) if (!this._pumpTile()) break;
    this.updateLOD(playerS, false);
  }

  updateLOD(playerS) {
    for (const [ci, ch] of this.chunks) {

      const near = ch.c1 > playerS - 22 && ch.c0 < playerS + 52;
      const mid = ch.c1 > playerS - 60 && ch.c0 < playerS + 136;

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

  _initTerrain() {
    this.terrainGroup = new THREE.Group(); this.terrainGroup.name = 'terrainTiles';
    this.group.add(this.terrainGroup);
    this.tiles = new Map();
    this._farQueue = [];
    this._terrainRange = null;
  }

  _disposeTile(key) {
    const t = this.tiles.get(key);
    if (!t) return;
    this.terrainGroup.remove(t.mesh);
    t.mesh.geometry.dispose();
    this.tiles.delete(key);
  }

  _clearTerrain() {
    for (const key of [...this.tiles.keys()]) this._disposeTile(key);
    this._farQueue.length = 0;
  }

  _snapFor(tx, tz, near) {
    return {
      l: !near.has(tileKey(tx - 1, tz)),
      r: !near.has(tileKey(tx + 1, tz)),
      b: !near.has(tileKey(tx, tz - 1)),
      t: !near.has(tileKey(tx, tz + 1)),
    };
  }

  _buildNearTile(tx, tz, snap) {
    const t0 = performance.now();
    const road = this.road, q = {};
    const cs = TILE / TSTEP;
    const V = cs + 3;
    const ox = tx * TILE, oz = tz * TILE;
    const hs = new Float32Array(V * V);
    const rocks = new Float32Array(V * V), hollows = new Float32Array(V * V), signs = new Float32Array(V * V);
    for (let r = 0; r < V; r++) {
      const wz = oz + (r - 1) * TSTEP;
      for (let c = 0; c < V; c++) {
        const wx = ox + (c - 1) * TSTEP;
        const t = road.terrainAt(wx, wz, q);
        const k = r * V + c;
        hs[k] = t.y;
        if (t.near) {
          signs[k] = t.dy >= 0 ? t.dist : -t.dist;
          const tE = t.dist - 5.2;
          if (tE > 0) {
            if (t.dy > 0) rocks[k] = (1 - smoothstep(0.6, 4.6, tE)) * 0.40;
            else hollows[k] = smoothstep(0.4, 2.6, -t.dy) * (1 - smoothstep(0.8, 7.5, tE)) * 0.5;
          }
        } else signs[k] = 1000;
      }
    }

    if (snap.b || snap.t) {
      const rr = snap.b ? 1 : cs + 1;
      const wz = oz + (rr - 1) * TSTEP;
      for (let c = 1; c <= cs + 1; c++) {
        const wx = ox + (c - 1) * TSTEP;
        const x0 = Math.floor(wx / FSTEP) * FSTEP, fr = (wx - x0) / FSTEP;
        if (fr > 1e-9 && fr < 1 - 1e-9) {
          hs[rr * V + c] = road.naturalHeight(x0, wz) * (1 - fr) + road.naturalHeight(x0 + FSTEP, wz) * fr;
        }
      }
    }
    if (snap.l || snap.r) {
      const cc = snap.l ? 1 : cs + 1;
      const wx = ox + (cc - 1) * TSTEP;
      for (let r = 1; r <= cs + 1; r++) {
        const wz = oz + (r - 1) * TSTEP;
        const z0 = Math.floor(wz / FSTEP) * FSTEP, fr = (wz - z0) / FSTEP;
        if (fr > 1e-9 && fr < 1 - 1e-9) {
          hs[r * V + cc] = road.naturalHeight(wx, z0) * (1 - fr) + road.naturalHeight(wx, z0 + FSTEP) * fr;
        }
      }
    }
    const pos = new Float32Array(V * V * 3), uv = new Float32Array(V * V * 2), aMix = new Float32Array(V * V * 3);
    for (let r = 0; r < V; r++) {
      const wz = oz + (r - 1) * TSTEP;
      for (let c = 0; c < V; c++) {
        const wx = ox + (c - 1) * TSTEP;
        const k = r * V + c;
        pos[k * 3] = wx; pos[k * 3 + 1] = hs[k]; pos[k * 3 + 2] = wz;
        uv[k * 2] = wx * 0.3; uv[k * 2 + 1] = wz * 0.3;
        const r0 = r > 0 ? r - 1 : r, r1 = r < V - 1 ? r + 1 : r;
        const c0 = c > 0 ? c - 1 : c, c1 = c < V - 1 ? c + 1 : c;
        const sx = (hs[r * V + c1] - hs[r * V + c0]) / ((c1 - c0) * TSTEP);
        const sz = (hs[r1 * V + c] - hs[r0 * V + c]) / ((r1 - r0) * TSTEP);
        const slope = Math.hypot(sx, sz);
        const rock = clamp((slope - 0.85) / 1.2, 0, 1) * 0.34 + smoothstep(0.62, 0.9, n2(wx * 0.075 + 31.0, wz * 0.075 + 7.0)) * 0.44;

        let ri = r < 1 ? 1 : (r > cs + 1 ? cs + 1 : r), ci = c < 1 ? 1 : (c > cs + 1 ? cs + 1 : c);
        const ki = ri * V + ci;
        aMix[k * 3] = clamp(rock + rocks[ki], 0, 1);
        aMix[k * 3 + 1] = hollows[ki];
        aMix[k * 3 + 2] = signs[ki];
      }
    }
    const idx = new Uint16Array(cs * cs * 6);
    let ii = 0;
    for (let r = 1; r <= cs; r++) for (let c = 1; c <= cs; c++) {
      const a = r * V + c, b = a + 1, c2 = a + V, d = c2 + 1;
      idx[ii++] = a; idx[ii++] = c2; idx[ii++] = b;
      idx[ii++] = b; idx[ii++] = c2; idx[ii++] = d;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('aMix', new THREE.BufferAttribute(aMix, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.kit.terrainMat);
    mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.name = 'terrain';
    this.terrainGroup.add(mesh);
    this._tileMs += performance.now() - t0;
    return { kind: 'near', tx, tz, mesh, snap };
  }

  _buildFarTile(tx, tz, mask = 0) {
    const t0 = performance.now();
    const road = this.road;
    const cs = FAR_TILE / FSTEP;
    const V = cs + 3;
    const ox = tx * FAR_TILE, oz = tz * FAR_TILE;
    const hs = new Float32Array(V * V);
    for (let r = 0; r < V; r++) {
      const wz = oz + (r - 1) * FSTEP;
      for (let c = 0; c < V; c++) hs[r * V + c] = road.naturalHeight(ox + (c - 1) * FSTEP, wz);
    }
    const pos = new Float32Array(V * V * 3), uv = new Float32Array(V * V * 2), aMix = new Float32Array(V * V * 3);
    for (let r = 0; r < V; r++) {
      const wz = oz + (r - 1) * FSTEP;
      for (let c = 0; c < V; c++) {
        const wx = ox + (c - 1) * FSTEP, k = r * V + c;
        pos[k * 3] = wx; pos[k * 3 + 1] = hs[k]; pos[k * 3 + 2] = wz;
        uv[k * 2] = wx * 0.3; uv[k * 2 + 1] = wz * 0.3;
        const r0 = r > 0 ? r - 1 : r, r1 = r < V - 1 ? r + 1 : r;
        const c0 = c > 0 ? c - 1 : c, c1 = c < V - 1 ? c + 1 : c;
        const sx = (hs[r * V + c1] - hs[r * V + c0]) / ((c1 - c0) * FSTEP);
        const sz = (hs[r1 * V + c] - hs[r0 * V + c]) / ((r1 - r0) * FSTEP);
        const slope = Math.hypot(sx, sz);
        const rock = clamp((slope - 0.8) / 1.2, 0, 1) * 0.42 + smoothstep(0.6, 0.9, n2(wx * 0.075 + 31.0, wz * 0.075 + 7.0)) * 0.5;
        aMix[k * 3] = clamp(rock, 0, 1); aMix[k * 3 + 1] = 0; aMix[k * 3 + 2] = 1000;
      }
    }
    const idx = mask ? [] : new Uint16Array(cs * cs * 6);
    let ii = 0;
    for (let r = 1; r <= cs; r++) for (let c = 1; c <= cs; c++) {
      if (mask) {

        const lx = (c - 0.5) * FSTEP, lz = (r - 0.5) * FSTEP;
        const bit = (lz >= FAR_TILE / 2 ? 2 : 0) + (lx >= FAR_TILE / 2 ? 1 : 0);
        if (mask & (1 << bit)) continue;
      }
      const a = r * V + c, b = a + 1, c2 = a + V, d = c2 + 1;
      if (mask) { idx.push(a, c2, b, b, c2, d); }
      else { idx[ii++] = a; idx[ii++] = c2; idx[ii++] = b; idx[ii++] = b; idx[ii++] = c2; idx[ii++] = d; }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('aMix', new THREE.BufferAttribute(aMix, 3));
    g.setIndex(new THREE.BufferAttribute(mask ? new Uint16Array(idx) : idx, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.kit.terrainMat);
    mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.name = 'terrainFar';
    this.terrainGroup.add(mesh);
    this._tileMs += performance.now() - t0;
    return { kind: 'far', tx, tz, mesh, mask };
  }

  _syncTiles(sMin, sMax, immediate) {
    const road = this.road;
    const near = new Set(), far = new Set();
    const nf = {};
    for (let s = sMin; s <= sMax + 0.01; s += 3) {
      road.frameAt(s, nf);
      let x0 = Math.floor((nf.x - FAR_RADIUS) / FAR_TILE), x1 = Math.floor((nf.x + FAR_RADIUS) / FAR_TILE);
      let z0 = Math.floor((nf.z - FAR_RADIUS) / FAR_TILE), z1 = Math.floor((nf.z + FAR_RADIUS) / FAR_TILE);
      for (let tz = z0; tz <= z1; tz++) for (let tx = x0; tx <= x1; tx++) {
        const fk = farKey(tx, tz);
        if (far.has(fk)) continue;
        if (aabbDist2(tx * FAR_TILE, tz * FAR_TILE, FAR_TILE, nf.x, nf.z) <= FAR_RADIUS * FAR_RADIUS) far.add(fk);
      }
      x0 = Math.floor((nf.x - NEAR_RADIUS) / TILE); x1 = Math.floor((nf.x + NEAR_RADIUS) / TILE);
      z0 = Math.floor((nf.z - NEAR_RADIUS) / TILE); z1 = Math.floor((nf.z + NEAR_RADIUS) / TILE);
      for (let tz = z0; tz <= z1; tz++) for (let tx = x0; tx <= x1; tx++) {
        const k = tileKey(tx, tz);
        if (near.has(k)) continue;
        if (aabbDist2(tx * TILE, tz * TILE, TILE, nf.x, nf.z) <= NEAR_RADIUS * NEAR_RADIUS) near.add(k);
      }
    }

    this._nearKeys = near;

    for (const [k, t] of [...this.tiles]) {
      if (t.kind === 'near') {
        if (!near.has(k)) { this._disposeTile(k); continue; }
        const want = this._snapFor(t.tx, t.tz, near);
        if (want.l !== t.snap.l || want.r !== t.snap.r || want.b !== t.snap.b || want.t !== t.snap.t) this._disposeTile(k);
      } else if (!far.has(k) || t.mask !== farMask(t.tx, t.tz, near)) this._disposeTile(k);
    }

    for (const k of near) {
      if (this.tiles.has(k)) continue;
      const tx = tileTX(k), tz = tileTZ(k);
      this.tiles.set(k, this._buildNearTile(tx, tz, this._snapFor(tx, tz, near)));
    }

    const q = this._farQueue;
    q.length = 0;
    const mid = (sMin + sMax) * 0.5; road.frameAt(mid, nf);
    for (const k of far) {
      if (this.tiles.has(k)) continue;
      q.push(k);
    }
    const fx = nf.x, fz = nf.z;
    const d2 = (k) => {
      const cx = (farTX(k) + 0.5) * FAR_TILE - fx, cz = (farTZ(k) + 0.5) * FAR_TILE - fz;
      return cx * cx + cz * cz;
    };
    q.sort((a, b) => d2(b) - d2(a));
    if (immediate) while (this._pumpTile()) {  }
  }

  _farMaskNow(tx, tz) {
    return farMask(tx, tz, this._nearKeys || new Set());
  }

  _pumpTile() {
    const q = this._farQueue;
    while (q.length) {
      const k = q.pop();
      if (this.tiles.has(k)) continue;
      const tx = farTX(k), tz = farTZ(k);

      this.tiles.set(k, this._buildFarTile(tx, tz, this._farMaskNow(tx, tz)));
      return true;
    }
    return false;
  }

  _disposeChunk(ch) {
    this.group.remove(ch.group);
    ch.group.traverse((o) => {
      if (o.name === 'road') this.roadMeshes.delete(o);
      if (o.isInstancedMesh) o.dispose();
      if (o.isMesh && o.geometry && o.geometry.userData && o.geometry.userData.owned !== false && !o.geometry.userData.shared) o.geometry.dispose();
    });
  }

  setReflectionPass(on) {
    this._applyAuxLods(on);
    if (on) {
      if (!this._reflectionRoadVisibility) this._reflectionRoadVisibility = new Map();
      for (const m of this.roadMeshes) {
        if (!this._reflectionRoadVisibility.has(m)) this._reflectionRoadVisibility.set(m, m.visible);
        m.visible = false;
      }
      this.auxRefl = true;
      return;
    }
    if (this._reflectionRoadVisibility) {
      for (const [m, visible] of this._reflectionRoadVisibility) if (this.roadMeshes.has(m)) m.visible = visible;
      this._reflectionRoadVisibility.clear();
    }
    this.auxRefl = false;
  }

  setProbePass(on) {
    this._applyAuxLods(on);
  }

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
      o.im.visible = false;
      group.add(o.im);
    }
    return { near, mid, far };
  }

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
    road.ensure(c1 + 240);
    const mode = this.mode;
    const sakuraMode = mode === 'sakura';
    const fujiMode = mode === 'fuji';

    const tq = {};
    const gnd = { x: 0, y: 0, z: 0, dist: 0, dy: 0, near: false };
    const sampleGround = (d, fr) => {
      const x = fr.x + fr.rx * d, z = fr.z + fr.rz * d;
      const t = road.terrainAt(x, z, tq);
      gnd.x = x; gnd.z = z; gnd.y = t.y; gnd.dist = t.near ? t.dist : 1e9; gnd.dy = t.dy; gnd.near = t.near;
      return gnd;
    };
    const upSide = (s) => -road.valleySide(s);

    const sq = {};
    const groundSlope = (x, z) => {
      const e = 0.9;
      const dx = road.terrainAt(x + e, z, sq).y - road.terrainAt(x - e, z, sq).y;
      const dz = road.terrainAt(x, z + e, sq).y - road.terrainAt(x, z - e, sq).y;
      return Math.hypot(dx, dz) / (2 * e);
    };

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

    {
      const STEP = 1.6, rows = Math.ceil(CHUNK / STEP), nR = rows + 3;
      const f = {};
      for (const side of [-1, 1]) {
        const pos = [], uv = [], idx = [];
        for (let r = 0; r < nR; r++) {
          const s = c0 + (r - 1) * STEP;
          road.frameAt(s, f);

          const j2 = (n2(s * 0.37 + side * 7.1, 3.3) - 0.5) * 0.30;
          const j3 = (n2(s * 0.23 + side * 2.9, 8.7) - 0.5) * 0.5;
          const dList = [ROAD_HALF - 0.02, ROAD_HALF + 0.15, 5.02 + j2, 5.66 + j3 + j2 * 0.6];
          const uList = [0.0, 0.17, 0.42, 0.86];
          for (let j = 0; j < 4; j++) {
            const d = side * dList[j];
            let px, py, pz;
            if (j === 0) { px = f.x + f.rx * d; pz = f.z + f.rz * d; py = f.y + 0.012 - Math.abs(d) * 0.006 - 0.002; }
            else if (j === 1) { px = f.x + f.rx * d; pz = f.z + f.rz * d; py = f.y - 0.028 + (n2(s * 1.1, side * 4.4) - 0.5) * 0.02; }
            else {
              const g = sampleGround(d, f); px = g.x; pz = g.z;

              py = Math.max(g.y + 0.045, f.y - 0.15);
            }
            pos.push(px, py, pz);
            uv.push(uList[j] * 1.25, s * 0.95);
          }
        }
        for (let r = 0; r < nR - 1; r++) for (let j = 0; j < 3; j++) {
          const a = r * 4 + j, b = a + 1, c = a + 4, d = c + 1;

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

    {
      const GUARD_MAG = 4.27;
      const prof = [[0.0, 0.0], [0.08, 0.05], [0.22, 0.082], [0.36, 0.058], [0.5, 0.014], [0.64, 0.058], [0.78, 0.082], [0.92, 0.05], [1.0, 0.0]];
      const stepS = 1.0, EXT = 4;
      const rows = Math.ceil(CHUNK / stepS);
      const rLo = -EXT - 2, rHi = rows + EXT + 2, span = rHi - rLo + 1;
      const idxOf = (r) => r - rLo;
      const rowS = new Array(span), sideAt = new Int8Array(span), cov = new Int8Array(span), prevD = new Int16Array(span), nextD = new Int16Array(span);
      for (let i = 0; i < span; i++) {
        const s = c0 + (rLo + i) * stepS;
        rowS[i] = s;
        sideAt[i] = road.valleySide(s) > 0 ? 1 : -1;
      }
      const nC = prof.length;
      const pos = [], uv = [], idx = [];
      const postXf = [], reflXf = [];
      const f = {};
      const emitRow = (side, s, terminal) => {
        road.frameAt(s, f);
        for (let j = 0; j < nC; j++) {
          const fy = prof[j][0], bulge = prof[j][1] * (terminal ? 0.5 : 1);
          const d = side * (GUARD_MAG - bulge);
          const hgt = terminal ? 0.045 + fy * 0.07 : 0.40 + fy * 0.33;
          pos.push(f.x + f.rx * d, f.y + hgt, f.z + f.rz * d);
          uv.push(s * 0.4, fy * (terminal ? 0.22 : 1));
        }
      };
      for (const side of [-1, 1]) {
        let last = -1e9;
        for (let i = 0; i < span; i++) {
          if (sideAt[i] === side) last = i;
          prevD[i] = last;
        }
        last = 1e9;
        for (let i = span - 1; i >= 0; i--) {
          if (sideAt[i] === side) last = i;
          nextD[i] = last;
        }
        for (let i = 0; i < span; i++) cov[i] = (i - prevD[i] <= EXT || nextD[i] - i <= EXT) ? 1 : 0;
        let i = 0;
        while (i < span) {
          if (!cov[i]) { i++; continue; }
          let j = i;
          while (j + 1 < span && cov[j + 1]) j++;
          const e0 = Math.max(i, idxOf(-1)), e1 = Math.min(j, idxOf(rows + 1));
          if (e1 - e0 >= 1) {
            const base = pos.length / 3;
            const outRows = [];
            const startInside = i >= idxOf(2);
            const endInside = j <= idxOf(rows - 2);
            if (startInside) outRows.push([rowS[e0] - stepS, true]);
            for (let k = e0; k <= e1; k++) outRows.push([rowS[k], false]);
            if (endInside) outRows.push([rowS[e1] + stepS, true]);
            for (let q = 0; q < outRows.length; q++) emitRow(side, outRows[q][0], outRows[q][1]);
            for (let r = 0; r < outRows.length - 1; r++) for (let q = 0; q < nC - 1; q++) {
              const a = base + r * nC + q, b = a + 1, c = a + nC, d = c + 1;
              if (side < 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
            }
            const sA = rowS[e0], sB = rowS[e1];
            for (let s = sA + 0.35; s <= sB - 0.05; s += 4) {
              road.frameAt(s, f);
              postXf.push(f.x + f.rx * side * (GUARD_MAG + 0.075), f.y + 0.27, f.z + f.rz * side * (GUARD_MAG + 0.075), f.h);
            }
            for (let s = sA + 1.2; s <= sB - 0.4; s += 16) {
              road.frameAt(s, f);
              reflXf.push(f.x + f.rx * side * (GUARD_MAG - 0.085), f.y + 0.62, f.z + f.rz * side * (GUARD_MAG - 0.085), f.h);
            }
          }
          i = j + 1;
        }
      }
      if (pos.length) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        const rail = new THREE.Mesh(g, kit.metalDS);
        rail.castShadow = true; rail.receiveShadow = true; rail.name = 'guardrail';
        group.add(rail);

        const postGeo = new THREE.BoxGeometry(0.085, 0.86, 0.15);
        const posts = new THREE.InstancedMesh(postGeo, kit.metalMat, postXf.length);
        const m = this._m;
        for (let k = 0; k < postXf.length; k++) {
          const p = postXf[k];
          this._q.setFromEuler(this._e.set(0, p[3], 0));
          m.compose(this._v.set(p[0], p[1], p[2]), this._q, this._s.set(1, 1, 1));
          posts.setMatrixAt(k, m);
        }
        posts.instanceMatrix.needsUpdate = true;
        posts.castShadow = true; posts.receiveShadow = true;
        posts.computeBoundingSphere?.();
        posts.name = 'railPosts';
        group.add(posts);

        const reflGeo = new THREE.BoxGeometry(0.06, 0.09, 0.03);
        const refl = new THREE.InstancedMesh(reflGeo, kit.reflMat, reflXf.length);
        for (let k = 0; k < reflXf.length; k++) {
          const p = reflXf[k];
          this._q.setFromEuler(this._e.set(0, p[3], 0));
          m.compose(this._v.set(p[0], p[1], p[2]), this._q, this._s.set(1, 1, 1));
          refl.setMatrixAt(k, m);
        }
        refl.instanceMatrix.needsUpdate = true;
        refl.computeBoundingSphere?.();
        group.add(refl);
      }
    }
    lap('rail');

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
      const addLocal = (fr, wx, wy, wz, lx, ly, lz, sx, sy, sz, rz, col, geo = UNIT_BOX, ry = 0, rx = 0) => {
        frameMatrix(fr);
        P.set(wx, wy, wz);
        basis.setPosition(P);
        loc.compose(new THREE.Vector3(lx, ly, lz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new THREE.Vector3(sx, sy, sz));
        out.multiplyMatrices(basis, loc);
        appendProp(props, geo, out, col[0], col[1], col[2]);
      };

      const addSpan = (ax, ay, az, bx, by, bz, th, col) => {
        const dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.hypot(dx, dy, dz);
        if (L < 1e-4) return;
        X.set(dx / L, dy / L, dz / L);

        Z.crossVectors(X, Y); if (Z.lengthSq() < 1e-8) Z.set(1, 0, 0); Z.normalize();
        const yv = _spanY.crossVectors(Z, X).normalize();
        basis.makeBasis(X, yv, Z);
        basis.setPosition((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
        loc.makeScale(L, th, th);
        out.multiplyMatrices(basis, loc);
        appendProp(props, UNIT_BOX, out, col[0], col[1], col[2]);
      };

      let lastBoardS = -1e9;
      for (let s = c0 - 3; s <= c1 + 3; s += 1.5) {
        road.frameAt(s, f);
        if (Math.abs(f.k) < 0.044 || s - lastBoardS < 5.6) continue;
        lastBoardS = s;
        const turnLeft = f.k > 0;
        const side = turnLeft ? 1 : -1;
        const d = side * 5.45;
        const g = sampleGround(d, f);
        const wx = g.x, wz = g.z;

        const wy = Math.max(g.y, f.y - 0.09) + 1.16;

        addLocal(f, wx, wy, wz, 0, 0, 0, 0.98, 0.52, 0.05, 0, [0.78, 0.78, 0.74]);
        addLocal(f, wx, wy, wz, -0.33, -0.55, -0.02, 0.06, 1.35, 0.06, 0, [0.30, 0.31, 0.32]);
        addLocal(f, wx, wy, wz, 0.33, -0.55, -0.02, 0.06, 1.35, 0.06, 0, [0.30, 0.31, 0.32]);

        addLocal(f, wx, wy, wz, 0, 0.245, 0.028, 0.96, 0.035, 0.012, 0, [0.06, 0.06, 0.06]);
        addLocal(f, wx, wy, wz, 0, -0.245, 0.028, 0.96, 0.035, 0.012, 0, [0.06, 0.06, 0.06]);

        const dir = turnLeft ? 1 : -1;
        for (let j = 0; j < 3; j++) {
          const cx = -0.29 + j * 0.29;
          addLocal(f, wx, wy, wz, cx - dir * 0.045, 0.072, 0.034, 0.25, 0.062, 0.014, 0.86 * dir, [1.05, 0.36, 0.02]);
          addLocal(f, wx, wy, wz, cx - dir * 0.045, -0.072, 0.034, 0.25, 0.062, 0.014, -0.86 * dir, [1.05, 0.36, 0.02]);
        }
      }

      for (let k = 0; k < Math.ceil(CHUNK / 16); k++) {
        const s = c0 + 6 + k * 16;
        road.frameAt(s, f);
        const d = upSide(s) * 4.86;
        const g = sampleGround(d, f);
        const gy = Math.max(g.y, f.y - 0.09);
        const wx = g.x, wz = g.z;
        addLocal(f, wx, gy + 0.33, wz, 0, 0, 0, 0.075, 0.86, 0.075, 0, [0.80, 0.81, 0.78]);
        addLocal(f, wx, gy + 0.60, wz, 0, 0, 0.040, 0.078, 0.10, 0.012, 0, [1.0, 0.30, 0.02]);
        addLocal(f, wx, gy + 0.60, wz, 0, 0, 0.0, 0.08, 0.03, 0.082, 0, [0.10, 0.10, 0.10]);
      }

      for (let k = 0; k < 4; k++) {
        const s = c0 + 3.2 + k * 9 + (rng() - 0.5) * 1.5;
        road.frameAt(s, f);
        const d = upSide(s) * 3.94, wx = f.x + f.rx * d, wz = f.z + f.rz * d, wy = roadSurfaceY(f, d) + 0.008;
        addLocal(f, wx, wy, wz, 0, 0, 0, 0.46, 0.016, 0.32, 0, [0.16, 0.165, 0.175]);
        for (let j = 0; j < 4; j++) addLocal(f, wx, wy, wz, 0, 0.010, -0.105 + j * 0.07, 0.36, 0.010, 0.032, 0, [0.025, 0.027, 0.030]);
      }

      for (let i = 0; i < 15; i++) {
        const s = c0 + rng() * CHUNK;
        const side = rng() < 0.64 ? upSide(s) : -upSide(s);
        const t = 0.14 + rng() * rng() * 1.15;
        const d = side * (ROAD_HALF + t * 0.55);
        road.frameAt(s, f);
        const g0 = sampleGround(d, f);
        const gy = Math.max(g0.y, f.y - 0.1) - 0.005 + (t < 0.35 ? 0.03 : 0);
        const sc = 0.045 + rng() * rng() * 0.13;
        this._q.setFromEuler(this._e.set(rng() * 6.28, rng() * 6.28, rng() * 6.28));
        this._m.compose(this._v.set(g0.x, gy, g0.z), this._q, this._s.set(sc, sc * (0.55 + rng() * 0.35), sc * (0.8 + rng() * 0.4)));
        const g = 0.20 + rng() * 0.26;
        appendProp(props, PEBBLE_GEOS[i % 3], this._m, g * 1.06, g, g * 0.90);
      }

      {
        const colPole = [0.21, 0.185, 0.155], colArm = [0.18, 0.165, 0.15], colIns = [0.60, 0.61, 0.58], colWire = [0.032, 0.036, 0.044];
        const memo = new Map();
        const site = (k) => {
          if (memo.has(k)) return memo.get(k);
          const p = poleSite(road, this.seed, k);
          const out = p ? Object.assign(p, { fr: p.f, top: p.y + p.h }) : null;
          memo.set(k, out);
          return out;
        };
        const attach = (p, lateral) => ({ x: p.x + p.fr.rx * lateral, y: p.top - 0.62, z: p.z + p.fr.rz * lateral });
        const k0 = Math.ceil((c0 - 14) / POLE_SP), k1 = Math.floor((c1 + 14) / POLE_SP);
        for (let k = k0; k <= k1; k++) {
          const p = site(k), fr = p && p.fr;
          if (!p || p.s < c0 || p.s >= c1) continue;
          addLocal(fr, p.x, p.y - 0.3, p.z, 0, (p.h + 0.3) * 0.5, 0, 0.26, p.h + 0.3, 0.26, 0, colPole, POLE_GEO);
          addLocal(fr, p.x, p.y, p.z, 0, p.h - 0.72, 0, 2.04, 0.11, 0.10, 0, colArm);
          for (const lx of [-0.86, -0.30, 0.30, 0.86]) addLocal(fr, p.x, p.y, p.z, lx, p.h - 0.65, 0, 0.09, 0.18, 0.09, 0, colIns, UNIT_CYL);
        }

        const kb0 = Math.floor((c0 - POLE_SP - 40) / POLE_SP), kb1 = Math.ceil((c1 + 40) / POLE_SP);
        for (let k = kb0; k < kb1; k++) {
          const mid = (k + 0.5) * POLE_SP + 11;
          if (mid < c0 || mid >= c1) continue;
          const a = site(k), b = site(k + 1);
          if (!a || !b) continue;
          for (let w = 0; w < 4; w++) {
            const lat = [-0.86, -0.30, 0.30, 0.86][w];
            const A = attach(a, lat), B = attach(b, lat);
            const sag = 0.5 + hash2(k * 11 + 7 + w * 3, w * 13 + 2) * 0.4;
            const SEG = 7;
            let px = A.x, py = A.y, pz = A.z;
            for (let j = 1; j <= SEG; j++) {
              const u = j / SEG;
              const x = A.x + (B.x - A.x) * u, z = A.z + (B.z - A.z) * u;
              const y = A.y + (B.y - A.y) * u - 4 * sag * u * (1 - u);
              addSpan(px, py, pz, x, y, z, 0.024, colWire);
              px = x; py = y; pz = z;
            }
          }
        }
      }

      if (road._planLog) {
        for (const hp of road._planLog) {
          if (hp.kind !== 'hairpin') continue;
          const mid = (hp.s0 + hp.s1) * 0.5;
          if (mid < c0 || mid >= c1) continue;
          road.frameAt(Math.max(4, hp.s0 - 3.5), f);
          const side = hp.h1 > hp.h0 ? 1 : -1;
          const g = sampleGround(side * 5.5, f);
          if (g.dist < 5.2 || Math.abs(g.y - f.y) > 2.4) continue;
          const gy = Math.max(g.y, f.y - 0.1), wx = g.x, wz = g.z;
          addLocal(f, wx, gy, wz, 0, 1.42, 0, 0.085, 2.95, 0.085, 0, [0.50, 0.52, 0.52], UNIT_CYL);
          const yaw = -side * 0.58;
          addLocal(f, wx, gy, wz, 0, 2.30, 0.03, 0.84, 0.84, 0.05, 0, [0.86, 0.30, 0.05], DISC_GEO, yaw, Math.PI / 2);
          addLocal(f, wx, gy, wz, 0, 2.30, 0.058, 0.65, 0.65, 0.04, 0, [0.66, 0.72, 0.78], DISC_GEO, yaw, Math.PI / 2);
        }
      }

      for (let k = Math.ceil((c0 - 60) / 100); k <= Math.floor((c1 - 60) / 100); k++) {
        const s = 60 + k * 100;
        if (s < c0 || s >= c1) continue;
        road.frameAt(s, f);
        const g = sampleGround(upSide(s) * 5.02, f);
        if (g.dist < 4.9 || Math.abs(g.y - f.y) > 1.2) continue;
        const gy = Math.min(Math.max(g.y, f.y - 0.1), f.y + 1.1), wx = g.x, wz = g.z;
        addLocal(f, wx, gy, wz, 0, 0.36, 0, 0.17, 0.80, 0.13, 0, [0.74, 0.75, 0.71]);
        addLocal(f, wx, gy, wz, 0, 0.80, 0, 0.19, 0.10, 0.15, 0, [0.62, 0.14, 0.06]);
        addLocal(f, wx, gy, wz, 0, 0.42, 0.068, 0.11, 0.34, 0.012, 0, [0.15, 0.16, 0.17]);
      }

      for (let i = 0; i < 3; i++) {
        const s = c0 + rng() * CHUNK;
        road.frameAt(s, f);
        const side = rng() < 0.6 ? upSide(s) : -upSide(s);
        const g0 = sampleGround(side * (BANK_EDGE + 1.5 + rng() * 6.2), f);
        if (g0.dist < 5.9 || Math.abs(g0.y - f.y) > 5 || groundSlope(g0.x, g0.z) > 0.86) continue;
        const e = 0.9;
        const gx = (road.terrainAt(g0.x + e, g0.z, sq).y - road.terrainAt(g0.x - e, g0.z, sq).y) / (2 * e);
        const gz = (road.terrainAt(g0.x, g0.z + e, sq).y - road.terrainAt(g0.x, g0.z - e, sq).y) / (2 * e);
        const yaw = Math.atan2(gx, gz) + (rng() - 0.5) * 0.55;
        const len = 2.1 + rng() * 2.7, rad = 0.17 + rng() * 0.13, tone = 0.20 + rng() * 0.10;
        this._q.setFromEuler(this._e.set((rng() - 0.5) * 0.12, yaw, Math.PI / 2, 'YXZ'));
        this._m.compose(this._v.set(g0.x, g0.y + rad * 0.52, g0.z), this._q, this._s.set(rad * 2, len, rad * 2));
        appendProp(props, LOG_GEO, this._m, tone * 1.12, tone * 0.98, tone * 0.84);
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

    {
      const lists = new Map();
      const f = {};

      const place = (setIdx, variantIdx, s, d, scale, rotY, tiltX, tiltZ, sink, minDist, minDy, maxSlope) => {
        road.frameAt(s, f);
        const g0 = sampleGround(d, f);
        if (g0.dist < minDist) return false;
        if (minDy !== undefined && g0.dy < minDy) return false;
        if (maxSlope !== undefined && groundSlope(g0.x, g0.z) > maxSlope) return false;
        const set = this.assets.rockSets[setIdx];
        const base = set.variants[variantIdx % set.variants.length];
        this._q.setFromEuler(this._e.set(tiltX, rotY, tiltZ, 'YXZ'));
        this._m.compose(this._v.set(g0.x, g0.y - sink, g0.z), this._q, this._s.set(scale, scale * (0.85 + 0.3 * rng()), scale));
        const g = base.clone().applyMatrix4(this._m);
        g.userData = {};
        if (!lists.has(set.mat)) lists.set(set.mat, []);
        lists.get(set.mat).push(g);
        return true;
      };

      const nOut = rng() < 0.72 ? 1 : 2;
      for (let i = 0; i < nOut; i++) {
        const s = c0 + 2 + rng() * (CHUNK - 4);
        const up = upSide(s);
        const t = 1.4 + rng() * 5.4;
        const setIdx = rng() < 0.6 ? 0 : 1;

        const v = setIdx === 0 ? (rng() < 0.62 ? 2 : 1) : (rng() < 0.5 ? 1 : 3);
        const sc = 2.0 + rng() * 2.8;
        place(setIdx, v, s, up * (BANK_EDGE + t), sc, rng() * 6.28, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.4, 0.55 + sc * 0.12, 5.7, 0.2);
      }

      if (rng() < 0.22) {
        const s = c0 + 8 + rng() * (CHUNK - 16);
        const setIdx = 2;
        const set = this.assets.rockSets[setIdx];
        road.frameAt(s, f);
        const up = upSide(s);
        const d = up * (BANK_EDGE + 4.2);
        const g0 = sampleGround(d, f);
        if (g0.dist > 7.2 && g0.dy > 1.4 && g0.dy < 5.5 && groundSlope(g0.x, g0.z) < 0.95) {
          const scale = 2.2 + rng() * 1.2;

          this._q.setFromEuler(this._e.set((rng() - 0.5) * 0.2, -f.h + Math.PI * 0.5 + (rng() - 0.5) * 0.5, 0, 'YXZ'));
          this._m.compose(this._v.set(g0.x, g0.y - scale * 0.46, g0.z), this._q, this._s.set(scale * 1.2, scale * 0.72, scale * 0.8));
          const g = set.variants[0].clone().applyMatrix4(this._m);
          if (!lists.has(set.mat)) lists.set(set.mat, []);
          lists.get(set.mat).push(g);
        }
      }

      const nB = 3 + Math.floor(rng() * 2);
      for (let i = 0; i < nB; i++) {
        const s = c0 + rng() * CHUNK;
        const up = upSide(s);
        const bank = rng() < 0.7;
        const t = bank ? 0.45 + rng() * 7.5 : 0.8 + rng() * 4.5;
        const d = bank ? up * (BANK_EDGE + t) : -up * (BANK_EDGE + t);
        const sc = 0.5 + rng() * rng() * 1.9;
        const setIdx = rng() < 0.55 ? 0 : 1;
        const v = setIdx === 0 ? 2 : (rng() < 0.5 ? 1 : 3);
        place(setIdx, v, s, d, sc, rng() * 6.28, (rng() - 0.5) * 0.5, (rng() - 0.5) * 0.5, sc * 0.22 + 0.08, 5.4, undefined, 1.02);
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

    {
      const f = {};
      const buildVeg = (asset, count, bands, sMin, sScale, spread) => {
        if (!asset || !asset.variants.length || count <= 0) return;

        const light = asset.variants.filter((g) => ((g.index ? g.index.count : g.attributes.position.count) / 3) < 360);
        const pool = light.length ? light : asset.variants;
        const glist = [];
        for (let i = 0; i < count; i++) {
          const s = c0 + rng() * CHUNK;
          const band = bands[Math.floor(rng() * bands.length)];
          const up = upSide(s);
          const side = rng() < 0.62 ? up : -up;
          const jitter = (rng() - 0.5) * 2.6;
          const t = Math.max(0.25, band + jitter * 0.5 + 0.2);
          const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t * 0.92);
          road.frameAt(s, f);
          const g0 = sampleGround(d, f);
          const scale = sScale * (0.7 + rng() * 0.7) * spread;
          const base = pool[Math.floor(rng() * pool.length)];
          const yaw = rng() * 6.28;
          const lean = side === up ? -0.25 - rng() * 0.25 : 0.18 + rng() * 0.25;
          if (g0.dist < 5.35 || Math.abs(g0.y - f.y) > 7) continue;
          if (groundSlope(g0.x, g0.z) > 0.86) continue;
          this._q.setFromEuler(this._e.set(lean * 0.8, yaw, lean * 0.5, 'YXZ'));
          this._m.compose(this._v.set(g0.x, g0.y - 0.04, g0.z), this._q, this._s.set(scale, scale, scale));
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
      const fernC = this.quality.fernChance;
      buildVeg(this.assets.fern, Math.round((sakuraMode ? 16 : 10) + Math.floor(rng() * 5)) * fernC, [0.35, 1.2, 2.4, 3.8, 5.4, 7.2], 0, 1.0, 1.0);
      buildVeg(this.assets.grass, Math.round((sakuraMode ? 32 : 18) + Math.floor(rng() * 7)) * fernC, [0.15, 0.6, 1.3, 2.2, 3.5, 5.2], 0, sakuraMode ? 0.78 : 0.66, 1.0);

      const nShrub = sakuraMode ? 8 : 7;
      const sList = [];
      for (let i = 0; i < nShrub; i++) {
        const s = c0 + rng() * CHUNK;
        const up = upSide(s);
        const side = rng() < 0.66 ? up : -up;
        const t = 0.3 + rng() * 1.8;
        const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t);
        road.frameAt(s, f);
        const g0 = sampleGround(d, f);
        const sc = 0.8 + rng() * 1.1;
        const yaw = rng() * 6.28, tilt = (rng() - 0.5) * 0.3;
        if (g0.dist < 5.25 || groundSlope(g0.x, g0.z) > 0.88) continue;
        this._q.setFromEuler(this._e.set(0, yaw, tilt, 'YXZ'));
        this._m.compose(this._v.set(g0.x, g0.y - 0.06, g0.z), this._q, this._s.set(sc, sc, sc));
        sList.push(kit.shrub.clone().applyMatrix4(this._m));
      }
      const mergedShrub = mergeGeos(sList);
      sList.forEach((g) => g.dispose());
      if (mergedShrub) {
        const m = new THREE.Mesh(mergedShrub, kit.foliageMat);
        m.visible = false; m.name = 'shrubs';
        group.add(m); nearOnly.push(m);
      }

      {
        const species = TUFT_SPECIES[mode] || TUFT_SPECIES.pine;
        const tufts = Math.round((sakuraMode ? 2100 : fujiMode ? 1400 : 1000) * this.quality.fernChance);
        const max = tufts * 2;
        const geo = makeTuftCardGeometry(max);
        const im = new THREE.InstancedMesh(geo, kit.tuftMat, max);
        const uvOff = geo.attributes.aUvOff.array;
        let n = 0;
        for (let i = 0; i < tufts; i++) {
          const s = c0 + rng() * CHUNK;
          const side = rng() < 0.56 ? upSide(s) : -upSide(s);
          const t = 0.14 + Math.pow(rng(), 1.55) * (sakuraMode ? 9.2 : 7.4);
          const d = side > 0 ? BANK_EDGE + t : -(BANK_EDGE + t * 0.93);
          road.frameAt(s, f);
          const g0 = sampleGround(d, f);
          if (g0.dist < 5.12 || Math.abs(g0.y - f.y) > 9) continue;
          const gx = g0.x, gy = g0.y - 0.035, gz = g0.z;
          const sp = species[Math.floor(rng() * species.length)];
          const cell = TUFT_CELL[sp];
          const clump = 0.76 + 0.44 * n2(gx * 0.13 + 5.3, gz * 0.13 + 2.7);
          const h = (TUFT_HEIGHT[sp] + rng() * 0.42) * clump * (sakuraMode ? 1.14 : fujiMode ? 1.02 : 0.94);
          const w = h * (1.08 + rng() * 0.46);
          const yaw = rng() * 6.2832;
          const lean = (rng() - 0.5) * 0.24;
          const shade = (0.8 + rng() * 0.3) * (0.9 + 0.18 * clump);
          const warm = sp >= 4 ? 1.03 : 1.0;
          this._col.setRGB(shade * warm, shade * (0.97 + rng() * 0.06), shade * (0.90 + rng() * 0.08));
          for (let c = 0; c < 2; c++) {
            this._q.setFromEuler(this._e.set(lean, yaw + c * 1.5708, lean * 0.5, 'YXZ'));
            this._m.compose(this._v.set(gx, gy, gz), this._q, this._s.set(w, h, 1));
            im.setMatrixAt(n, this._m);
            im.setColorAt(n, this._col);
            uvOff[n * 2] = cell[0];
            uvOff[n * 2 + 1] = cell[1];
            n++;
          }
        }
        im.count = n;
        geo.attributes.aUvOff.needsUpdate = true;
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; im.name = 'tufts'; im.visible = false;
        group.add(im); nearOnly.push(im);
      }
    }
    lap('veg');

    {
      const f = {};
      const trees = [];
      const addTree = (s, d, height, widthMul = 1) => {
        const crown = 0.30 * height * widthMul;
        const sign = d < 0 ? -1 : 1;
        const ad = Math.max(Math.abs(d), 5.0 + crown);
        road.frameAt(s, f);
        const g0 = sampleGround(sign * ad, f);
        if (g0.dist < 4.85 + crown * 0.9 || groundSlope(g0.x, g0.z) > 0.86) return false;
        trees.push({ x: g0.x, y: g0.y - 0.28, z: g0.z, h: height, w: widthMul, rot: rng() * 6.28, tx: (rng() - 0.5) * 0.07, tz: (rng() - 0.5) * 0.07 });
        return true;
      };
      const tc = this.quality.treeChance;

      if (!sakuraMode) {

        const nUp = Math.round((fujiMode ? 22 : 25) * tc);
        for (let i = 0; i < nUp; i++) {
          const s = c0 + rng() * CHUNK;
          const up = upSide(s);
          const t = 3.1 + Math.pow(rng(), 1.5) * 68;
          const height = 11.5 + rng() * 10 + smoothstep(14, 55, t) * 2.5;
          addTree(s, up * (BANK_EDGE + t), height, 1.0 + rng() * 0.28);
        }

        const nVal = Math.round((fujiMode ? 20 : 27) * tc);
        for (let i = 0; i < nVal; i++) {
          const s = c0 + rng() * CHUNK;
          const up = upSide(s);
          const t = 3.0 + Math.pow(rng(), 1.42) * 112;
          const deep = smoothstep(8, 46, t);
          const height = 15 + rng() * 11 + deep * 8;
          addTree(s, -up * (BANK_EDGE + t), height, 1.0 + rng() * 0.28);
        }

        for (let i = 0; i < 3; i++) {
          const s = c0 + rng() * CHUNK;
          const up = upSide(s);
          const side = i < 2 ? up : -up;
          const t = 2.8 + rng() * 4.2;
          addTree(s, side * (BANK_EDGE + t), 13 + rng() * 8, 1.05 + rng() * 0.25);
        }
      } else {

        const nUp = Math.round(13 * tc), nVal = Math.round(11 * tc);
        for (let i = 0; i < nUp; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 6.5 + Math.pow(rng(), 1.3) * 62;
          addTree(s, upSide(s) * (BANK_EDGE + t), 12 + rng() * 9, 1.0 + rng() * 0.24);
        }
        for (let i = 0; i < nVal; i++) {
          const s = c0 + rng() * CHUNK;
          const t = 9 + Math.pow(rng(), 1.35) * 104;
          addTree(s, -upSide(s) * (BANK_EDGE + t), 16 + rng() * 11 + smoothstep(10, 46, t) * 6, 1.0 + rng() * 0.24);
        }
      }
      const coniferLod = this._addTreeSet(group, trees, {
        near: [{ geo: kit.near.foliage, mat: kit.foliageMat }, { geo: kit.near.trunk, mat: kit.barkMat }],
        castShadow: true,
        mid: [{ geo: kit.mid.foliage, mat: kit.foliageMat }],
        far: { geo: kit.far, mat: kit.farMat },
      });
      if (coniferLod) lods.push(coniferLod);

      if (sakuraMode || fujiMode) {
        const sk = [];
        const addSakura = (s, d, height, widthMul = 1) => {
          const crown = 0.58 * height * widthMul;
          const sign = d < 0 ? -1 : 1;
          const ad = Math.max(Math.abs(d), 5.5 + crown * 0.62);
          road.frameAt(s, f);
          const g0 = sampleGround(sign * ad, f);
          if (g0.dist < 5.2 + crown * 0.55 || groundSlope(g0.x, g0.z) > 0.86) return false;
          sk.push({ x: g0.x, y: g0.y - 0.14, z: g0.z, h: height, w: widthMul, rot: rng() * 6.28, tx: (rng() - 0.5) * 0.08, tz: (rng() - 0.5) * 0.08 });
          return true;
        };
        if (sakuraMode) {
          const nUp = Math.round(26 * tc), nVal = Math.round(29 * tc);

          for (let i = 0; i < nUp; i++) {
            const s = c0 + rng() * CHUNK;
            const up = upSide(s);
            const t = 2.5 + Math.pow(rng(), 1.45) * 54;
            addSakura(s, up * (BANK_EDGE + t), 7.2 + rng() * 4.2 + smoothstep(12, 50, t) * 1.8, 0.92 + rng() * 0.32);
          }

          for (let i = 0; i < nVal; i++) {
            const s = c0 + rng() * CHUNK;
            const up = upSide(s);
            const t = 2.3 + Math.pow(rng(), 1.4) * 92;
            addSakura(s, -up * (BANK_EDGE + t), 8.4 + rng() * 4.6 + smoothstep(8, 46, t) * 3.4, 0.92 + rng() * 0.32);
          }

          for (let i = 0; i < 4; i++) {
            const s = c0 + (i + 0.22 + rng() * 0.6) * (CHUNK / 4.2);
            const up = upSide(s);
            const side = i < 3 ? -up : up;
            const t = 1.75 + rng() * 2.1;
            addSakura(s, side * (BANK_EDGE + t), 8.6 + rng() * 2.6, 1.02 + rng() * 0.24);
          }
        } else {
          for (let i = 0; i < 6; i++) {
            const s = c0 + rng() * CHUNK;
            const up = upSide(s);
            const bankSide = i < 4;
            const t = 2.4 + rng() * (bankSide ? 24 : 42);
            addSakura(s, bankSide ? up * (BANK_EDGE + t) : -up * (BANK_EDGE + t), 6.8 + rng() * 3.6, 0.9 + rng() * 0.28);
          }
          for (let i = 0; i < 2; i++) {
            const s = c0 + rng() * CHUNK;
            const up = upSide(s);
            const side = i === 0 ? up : -up;
            const t = 2.0 + rng() * 2.2;
            addSakura(s, side * (BANK_EDGE + t), 7.6 + rng() * 2.4, 1.0 + rng() * 0.22);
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
