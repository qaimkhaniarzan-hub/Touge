import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bakeMesh, mergeGeos } from './glb.js';
import { CAR_URL } from './materials.js';

// ---- glow sprite texture (shared) ----
let glowTex = null;
export function getGlowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.16, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.34, 'rgba(255,255,255,0.44)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.11)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  return glowTex;
}

function glowSprite(color, size, opacity) {
  const mat = new THREE.SpriteMaterial({
    map: getGlowTexture(), color, blending: THREE.AdditiveBlending,
    depthWrite: false, transparent: true, opacity, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(size, size, 1);
  return s;
}

// additive cone of light scattering in the wet mountain mist
export function makeHeadlightBeam(color = 0xffe9c4) {
  const LEN = 17;
  const geo = new THREE.CylinderGeometry(0.09, 2.35, LEN, 22, 6, true);
  geo.translate(0, -LEN / 2, 0);         // apex at origin, extends toward -Y
  geo.rotateX(-Math.PI / 2);            // now extends toward +Z
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const t = Math.min(1, Math.max(0, z / LEN));
    const w = Math.pow(1 - t, 1.6) * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5) * 0.9;
    col[i * 3] = c.r * w; col[i * 3 + 1] = c.g * w; col[i * 3 + 2] = c.b * w;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 6;
  mesh.frustumCulled = false;
  return mesh;
}

const WHEELS = {
  FL: new THREE.Vector3(0.680, 0.305, 1.275),
  FR: new THREE.Vector3(-0.680, 0.305, 1.275),
  RL: new THREE.Vector3(0.695, 0.305, -1.135),
  RR: new THREE.Vector3(-0.695, 0.305, -1.135),
};

function cleanName(mn) {
  return (mn || '').replace(/^(sprinterMAT_|truenoMAT_|tireMAT_)/, '');
}

function isWheelMaterial(mn) {
  return /Tyre_0014|Tire_Brake_265|Tire_Disk_089|Tire_Hub_07/.test(mn);
}

function makeBodyMat(kind, src) {
  const map = src.map || null;
  switch (kind) {
    case 'paint': {
      const m = new THREE.MeshPhysicalMaterial({
        map, normalMap: src.normalMap || null,
        color: map ? 0xc3c1bb : 0xbcbab5,
        metalness: 0.06, roughness: 0.38,
        clearcoat: 0.85, clearcoatRoughness: 0.07, envMapIntensity: 0.5,
        normalScale: src.normalScale ? src.normalScale.clone() : new THREE.Vector2(1, 1),
      });
      // the panda livery lives in the base colour map; keep it crisp and slightly bright
      return m;
    }
    case 'trim':
      return new THREE.MeshStandardMaterial({ map, color: 0xb4b2ad, roughness: 0.62, metalness: 0.1, envMapIntensity: 0.46 });
    case 'carbon':
      return new THREE.MeshStandardMaterial({ map, color: 0x8a8a8a, roughness: 0.36, metalness: 0.25, envMapIntensity: 1.1 });
    case 'glass':
      return new THREE.MeshPhysicalMaterial({
        color: 0x0b1418, roughness: 0.03, metalness: 0.0, transparent: true, opacity: 0.58,
        envMapIntensity: 2.0, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, side: THREE.DoubleSide,
      });
    case 'glassClear':
      return new THREE.MeshPhysicalMaterial({
        map, color: 0x6f7c84, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.42,
        envMapIntensity: 2.0, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, side: THREE.DoubleSide,
      });
    case 'frontLamp':
      return new THREE.MeshStandardMaterial({
        map, color: 0xf4f2ea, emissive: 0xfff1d6, emissiveMap: map, emissiveIntensity: 1.6,
        roughness: 0.16, metalness: 0.15, envMapIntensity: 1.4,
      });
    case 'frontAmber':
      return new THREE.MeshStandardMaterial({
        map, color: 0xffb548, emissive: 0xff8a1a, emissiveMap: map, emissiveIntensity: 0.85,
        roughness: 0.2, metalness: 0.0, envMapIntensity: 1.2,
      });
    case 'frontFog':
      return new THREE.MeshStandardMaterial({
        map, color: 0xffd684, emissive: 0xffb43a, emissiveMap: map, emissiveIntensity: 1.5,
        roughness: 0.22, metalness: 0.0, envMapIntensity: 1.1,
      });
    case 'tailLamp':
      return new THREE.MeshStandardMaterial({
        map, color: 0x3a0505, emissive: 0xff1c10, emissiveIntensity: 0.65,
        roughness: 0.18, metalness: 0.0, envMapIntensity: 1.3,
      });
    case 'tailAmber':
      return new THREE.MeshStandardMaterial({
        map, color: 0x4a1c04, emissive: 0xff5a14, emissiveIntensity: 0.15,
        roughness: 0.2, metalness: 0.0, envMapIntensity: 1.2,
      });
    case 'tire':
      return new THREE.MeshStandardMaterial({ map, color: 0x7a7a7a, roughness: 0.93, metalness: 0.0, envMapIntensity: 0.32 });
    case 'rim':
      return new THREE.MeshStandardMaterial({ map, color: 0xb4b8bc, metalness: 0.72, roughness: 0.34, envMapIntensity: 1.6 });
    case 'brake':
      return new THREE.MeshStandardMaterial({ map, color: 0x7e8286, metalness: 0.65, roughness: 0.46, envMapIntensity: 1.2 });
    case 'interior':
      return new THREE.MeshStandardMaterial({ map, color: 0x4a4642, roughness: 0.85, metalness: 0.0, envMapIntensity: 0.35 });
    default:
      return new THREE.MeshStandardMaterial({
        map, color: 0xffffff, roughness: 0.5, metalness: 0.25, envMapIntensity: 1.0,
      });
  }
}

function bodyKind(meshName, matName) {
  const n = meshName, mn = cleanName(matName);
  if (/Lights_093/.test(mn)) {
    if (/RearKit/.test(n)) return 'tailLamp';
    return 'frontLamp';
  }
  if (mn === 'orange_glass') return /RearKit/.test(n) ? 'tailAmber' : 'frontAmber';
  if (mn === 'yellow') return 'frontFog';
  if (mn === 'phong3') return 'tailLamp';
  if (/Carpaint_004/.test(mn)) return /SM_Interior/.test(n) ? 'interior' : 'paint';
  if (/Glass_203/.test(mn)) return 'glassClear';
  if (/Glass_056/.test(mn)) return 'glass';
  if (/Carbon1/.test(mn)) return 'carbon';
  return 'trim';
}

function wheelKind(mn) {
  if (/Tyre_0014/.test(mn)) return 'tire';
  if (/Tire_Hub_07/.test(mn)) return 'rim';
  if (/Tire_Brake_265/.test(mn)) return 'brake';
  return 'brake';
}

export async function loadCar(manager) {
  const gltf = await new Promise((res, rej) => new GLTFLoader(manager).load(CAR_URL, res, undefined, rej));
  gltf.scene.updateMatrixWorld(true);
  const S = new THREE.Matrix4().makeScale(100, 100, 100);

  const srcMats = new Map();     // "kind|srcUuid" -> material
  const getMat = (kind, srcMat, make) => {
    const key = kind + '|' + (srcMat ? srcMat.uuid : 'x');
    if (!srcMats.has(key)) {
      const m = make(kind, srcMat || {});
      m.name = kind;
      srcMats.set(key, m);
    }
    return srcMats.get(key);
  };

  const bodyLists = new Map();   // material -> geometries
  const wheelLists = { FL: new Map(), FR: new Map(), RL: new Map(), RR: new Map() };
  const v = new THREE.Vector3();

  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const mW = new THREE.Matrix4().multiplyMatrices(S, o.matrixWorld);
    const matName = o.material ? (o.material.name || '') : '';
    const g = bakeMesh(o, mW);
    g.computeBoundingBox();
    if (isWheelMaterial(matName)) {
      // which corner? nearest wheel centre to the mesh origin
      v.setFromMatrixPosition(mW);
      let best = 'FL', bd = 1e9;
      for (const k of ['FL', 'FR', 'RL', 'RR']) {
        const d = Math.abs(v.x - WHEELS[k].x) + Math.abs(v.z - WHEELS[k].z);
        if (d < bd) { bd = d; best = k; }
      }
      if (matName.includes('Tyre') && g.boundingBox.max.z - g.boundingBox.min.z > 0.9) {
        // safety: a stray multi-wheel tyre mesh would cover both sides; fall back to all corners
      }
      const c = WHEELS[best];
      g.translate(-c.x, -c.y, -c.z);
      g.computeBoundingBox();
      const kind = wheelKind(cleanName(matName));
      const mat = getMat(kind, o.material, makeBodyMat);
      const map = wheelLists[best];
      if (!map.has(mat)) map.set(mat, []);
      map.get(mat).push(g);
    } else {
      const name = (o.name || '') + '|' + ((o.parent && o.parent.name) || '');
      const kind = bodyKind(name, matName);
      const mat = getMat(kind, o.material, makeBodyMat);
      if (!bodyLists.has(mat)) bodyLists.set(mat, []);
      bodyLists.get(mat).push(g);
    }
  });

  // ---------------- assemble
  const root = new THREE.Group(); root.name = 'ae86';
  const model = new THREE.Group(); model.name = 'bodyModel';
  root.add(model);
  let triCount = 0;
  const addMerged = (lists, parent) => {
    for (const [mat, list] of lists) {
      const merged = mergeGeos(list);
      list.forEach((g) => g.dispose());
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      if (mat.name === 'glass' || mat.name === 'glassClear') {
        mesh.renderOrder = 4; mesh.castShadow = false; mesh.receiveShadow = false;
      }
      parent.add(mesh);
      triCount += merged.index.count / 3;
    }
  };
  addMerged(bodyLists, model);

  const wheels = {};
  for (const key of ['FL', 'FR', 'RL', 'RR']) {
    const center = WHEELS[key].clone();
    const steer = new THREE.Group(); steer.position.copy(center); steer.name = 'steer_' + key; model.add(steer);
    const spin = new THREE.Group(); spin.name = 'spin_' + key; steer.add(spin);
    addMerged(wheelLists[key], spin);
    wheels[key] = { steer, spin, center, isFront: key[0] === 'F' };
  }

  // ---------------- lamps: two pop-up headlights + amber corners + fogs + tails
  const lampInfo = {};
  for (const mat of srcMats.values()) {
    if (mat.name === 'frontLamp' || mat.name === 'frontAmber' || mat.name === 'frontFog' || mat.name === 'tailLamp') {
      lampInfo[mat.name] = mat;
    }
  }
  model.updateMatrixWorld(true);
  const headPos = [new THREE.Vector3(0.49, 0.555, 1.955), new THREE.Vector3(-0.49, 0.555, 1.955)];
  const fogPos = [new THREE.Vector3(0.305, 0.262, 2.07), new THREE.Vector3(-0.305, 0.262, 2.07)];
  const indPos = [new THREE.Vector3(0.66, 0.45, 2.035), new THREE.Vector3(-0.66, 0.45, 2.035)];
  const tailPos = [new THREE.Vector3(0.60, 0.705, -2.02), new THREE.Vector3(-0.60, 0.705, -2.02)];
  const sprites = { head: [], fog: [], ind: [], tail: [] };
  const addGlow = (list, pos, color, size, opacity) => {
    const s = glowSprite(color, size, opacity);
    s.position.copy(pos); model.add(s); list.push(s);
    return s;
  };
  for (const p of headPos) {
    addGlow(sprites.head, p, 0xfff2da, 0.78, 0.95);
    addGlow(sprites.head, p, 0xfffaf0, 0.30, 1.0);
  }
  for (const p of fogPos) addGlow(sprites.fog, p, 0xffb040, 0.36, 0.85);
  for (const p of indPos) addGlow(sprites.ind, p, 0xffa030, 0.22, 0.5);
  for (const p of tailPos) addGlow(sprites.tail, p, 0xff2a14, 0.36, 0.5);

  // two real spotlights so the wet road ahead catches twin beams
  const headlights = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const sl = new THREE.SpotLight(0xfff0d6, 26, 42, 0.52, 0.85, 1.4);
    sl.position.set(side * 0.49, 0.56, 1.98);
    sl.target.position.set(side * 0.52, 0.05, 22);
    model.add(sl); model.add(sl.target);
    const beam = makeHeadlightBeam(0xffe9c8);
    beam.position.set(side * 0.49, 0.56, 1.98);
    beam.rotation.x = 0.055;
    beam.rotation.y = side * -0.02;
    model.add(beam);
    headlights.push({ spot: sl, beam });
  }

  // soft contact shadow (ambient occlusion blob under car)
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sctx = sc.getContext('2d');
  const sg = sctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  sg.addColorStop(0, 'rgba(0,0,0,0.85)'); sg.addColorStop(0.55, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg; sctx.fillRect(0, 0, 128, 128);
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 5.6),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: 0.62, fog: false })
  );
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.028; blob.renderOrder = 1;
  root.add(blob);

  const mats = [...srcMats.values()];
  const car = {
    root, model, wheels, headlights, blob, triCount,
    mats,
    tailMats: mats.filter((m) => m.name === 'tailLamp' || m.name === 'tailAmber'),
    headMats: mats.filter((m) => m.name === 'frontLamp' || m.name === 'frontAmber' || m.name === 'frontFog'),
    sprites,
    paintMat: mats.find((m) => m.name === 'paint') || null,
    steerVis: 0, wheelSpin: 0,
    lampPositions: { headPos, fogPos, indPos, tailPos },
  };
  return car;
}

// Per-frame visual update. st: { steer, vLong, brake, hand, throttle, headlights, wheelspin (0..1) }
export function updateCarVisual(car, dt, st) {
  car.steerVis += ((st.steer || 0) - car.steerVis) * Math.min(1, dt * 20);
  car.wheelSpin += (st.vLong || 0) / 0.29 * dt;
  for (const k of ['FL', 'FR', 'RL', 'RR']) {
    const w = car.wheels[k];
    if (w.isFront) w.steer.rotation.y = -car.steerVis;
    w.spin.rotation.x = car.wheelSpin + (k === 'RL' || k === 'RR' ? (car.rearSpin || 0) : 0);
  }
  const brake = Math.max(st.brake || 0, (st.hand || 0) * 0.85);
  for (const m of car.tailMats) {
    if (m.userData.baseEm === undefined) m.userData.baseEm = m.emissiveIntensity;
    m.emissiveIntensity = m.userData.baseEm * (0.85 + brake * 3.6) * 1.7;
  }
  for (const s of car.sprites.tail) {
    if (s.userData.baseOp === undefined) s.userData.baseOp = s.material.opacity;
    s.material.opacity = s.userData.baseOp * (0.75 + brake * 1.1);
    const k = 0.78 + brake * 0.35;
    s.scale.set(k, k, 1);
  }
  // headlights toggle (always on for this gloomy pass, kept for garage API)
  const on = st.headlights !== false;
  for (const h of car.headlights) { h.spot.visible = on; h.beam.visible = on; }
  for (const s of car.sprites.head) s.visible = on;
  for (const s of car.sprites.fog) s.visible = on;
  for (const m of car.headMats) if (m.name !== 'frontAmber') m.visible = true;
}
