// Nissan Skyline GT-R R34 (V·spec II) — second playable car.
// Model, atlases and PBR maps come from Diffusion Studio's "Fuji Drift" (MIT licence);
// see assets/touge/r34/README.md and LICENSE-fuji-drift.txt. The GLB was reduced from
// ~302k to ~101k triangles with gltfpack so it fits the same budget as the AE86.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getGlowTexture, makeHeadlightBeam } from './car.js';

const BASE = './assets/touge/r34/';
const WHEEL_RADIUS = 0.3266;

function glowSprite(color, size, opacity) {
  const mat = new THREE.SpriteMaterial({
    map: getGlowTexture(), color, blending: THREE.AdditiveBlending,
    depthWrite: false, transparent: true, opacity, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(size, size, 1);
  return s;
}

function loadDataTex(manager, file, repeat) {
  const t = new THREE.TextureLoader(manager).load(BASE + file);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}

// Rebuild the 28 GLB materials with the tuned Fuji Drift PBR look, simplified so they
// work with the scene PMREM environment instead of a per-car cube probe.
function finishR34(scene, maps) {
  const cache = new Map();
  const tailMats = [];
  const headMats = [];
  const usedNames = new Set();

  const make = (name, src) => {
    const vc = !!src.vertexColors;
    const map = src.map || null;
    const S = (o) => new THREE.MeshStandardMaterial(Object.assign({ name }, o));
    const P = (o) => new THREE.MeshPhysicalMaterial(Object.assign({ name }, o));
    switch (name) {
      case 'TV2 • Bayside blue':
      case 'TV2 • shoulder':
        return P({
          name: 'r34_paint', vertexColors: vc, color: new THREE.Color(0.022, 0.105, 0.44),
          metalness: 1.0, roughness: 1.0, metalnessMap: maps.metallic, roughnessMap: maps.metallic,
          clearcoat: 1.0, clearcoatRoughness: 0.105,
          clearcoatNormalMap: maps.lacquer, clearcoatNormalScale: new THREE.Vector2(0.014, 0.014),
          envMapIntensity: 0.86,
        });
      case 'Smoked glass':
        return P({
          name, color: 0x16283c, roughness: 0.055, metalness: 0.0, transparent: true, opacity: 0.52,
          depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2.1,
          clearcoat: 1.0, clearcoatRoughness: 0.03,
        });
      case 'Headlamp glass':
        return S({
          name, color: 0x1b2532, roughness: 0.07, metalness: 0.2, transparent: true, opacity: 0.3,
          depthWrite: false, envMapIntensity: 2.6,
        });
      case 'Reflector bowls': {
        const m = S({
          name, color: 0xe4e9ef, metalness: 0.95, roughness: 0.15, envMapIntensity: 1.6,
          emissive: 0xfff1d8, emissiveIntensity: 0.45,
        });
        headMats.push(m);
        return m;
      }
      case 'Clear optics': {
        const m = S({
          name, map, vertexColors: vc, color: 0xffffff, roughness: 0.13, metalness: 0.15, envMapIntensity: 1.4,
          emissive: 0xfff3de, emissiveMap: map, emissiveIntensity: 0.62,
        });
        headMats.push(m);
        return m;
      }
      case 'Stop • lens': {
        const m = S({
          name, map, vertexColors: vc, color: 0xffffff, roughness: 0.17, metalness: 0.0, envMapIntensity: 1.3,
          emissive: 0xff1208, emissiveMap: map, emissiveIntensity: 0.3,
        });
        tailMats.push([m, 0.3]);
        return m;
      }
      case 'Brake optics':
      case 'Ruby optics': {
        const m = S({
          name, map, vertexColors: vc, color: 0xffffff, roughness: 0.16, metalness: 0.0, envMapIntensity: 1.3,
          emissive: 0xff1608, emissiveMap: map, emissiveIntensity: 0.34,
        });
        tailMats.push([m, 0.34]);
        return m;
      }
      case 'High stop': {
        const m = S({
          name, color: 0x7c0508, roughness: 0.2, metalness: 0.0, envMapIntensity: 1.1,
          emissive: 0xff1408, emissiveIntensity: 0.22,
        });
        tailMats.push([m, 0.22]);
        return m;
      }
      case 'Indicator': {
        const m = S({
          name, map, color: 0xffffff, roughness: 0.2, metalness: 0.0, envMapIntensity: 1.2,
          emissive: 0xff8a1a, emissiveMap: map, emissiveIntensity: 0.2,
        });
        return m;
      }
      case 'Mirror silver':
        return S({ name, color: 0xdbe6ec, metalness: 1.0, roughness: 0.06, envMapIntensity: 1.8 });
      case 'Badge chrome':
        return S({ name, color: 0xf6f5f2, metalness: 0.96, roughness: 0.125, envMapIntensity: 1.8 });
      case 'Machined alloy':
        return S({
          name, color: 0xc6c9cb, metalness: 0.9, roughness: 0.2, envMapIntensity: 1.6,
          normalMap: maps.lacquer, normalScale: new THREE.Vector2(0.015, 0.015),
        });
      case 'Gunmetal':
        return S({ name, color: 0x8f8d87, metalness: 0.8, roughness: 0.3, envMapIntensity: 1.4 });
      case 'Stainless exhaust':
        return S({ name, color: 0xc4bcae, metalness: 0.9, roughness: 0.22, envMapIntensity: 1.5 });
      case 'Exhaust liner':
        return S({ name, color: 0x28231e, metalness: 0.37, roughness: 0.51, envMapIntensity: 0.8 });
      case 'Brembo • gold':
        return S({
          name, color: 0xe69725, emissive: 0x321a00, emissiveIntensity: 0.6,
          metalness: 0.52, roughness: 0.3, envMapIntensity: 1.2,
        });
      case 'Brake disc':
        return S({ name, color: 0x8d8b86, metalness: 0.8, roughness: 0.42, envMapIntensity: 1.3 });
      case 'Carbon twill':
        return P({
          name, vertexColors: vc, color: 0x353942, metalness: 0.5, roughness: 0.34,
          normalMap: maps.twill, normalScale: new THREE.Vector2(0.3, 0.3),
          clearcoat: 0.76, clearcoatRoughness: 0.17, envMapIntensity: 1.0,
        });
      case 'Sidewalls':
        return S({
          name, map, vertexColors: vc, bumpMap: map, bumpScale: 0.0016, roughness: 0.72,
          metalness: 0.0, color: 0x9c9c9c, envMapIntensity: 0.42,
        });
      case 'Rubber • tread':
        return S({
          name, color: 0x2a2929, roughness: 0.82, metalness: 0.0, vertexColors: vc,
          normalMap: maps.tread, normalScale: new THREE.Vector2(0.85, 0.85), envMapIntensity: 0.36,
        });
      case 'Graphite • aero':
        return S({ name, color: 0x28282a, roughness: 0.36, metalness: 0.15, vertexColors: vc, envMapIntensity: 0.95 });
      case 'Rubber • seals':
        return S({ name, color: 0x101114, roughness: 0.68, metalness: 0.0, envMapIntensity: 0.5 });
      case 'Window frames':
        return S({ name, color: 0x11151c, roughness: 0.2, metalness: 0.2, envMapIntensity: 1.25 });
      case 'Intake • shadow':
        return S({ name, color: 0x050607, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.3 });
      case 'Seat cloth':
        return S({ name, color: 0x1c1d21, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.35 });
      case 'Plate • porcelain':
      case 'Plate • enamel':
        return S({ name, map, color: 0xffffff, roughness: 0.45, metalness: 0.0, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.08, envMapIntensity: 0.7 });
      default:
        // unknown: keep the GLB material, just lift it to the scene environment
        if ('envMapIntensity' in src) src.envMapIntensity = 1.0;
        return src;
    }
  };

  scene.traverse((o) => {
    if (!o.isMesh) return;
    const src = o.material;
    if (!src) return;
    const name = src.name || '';
    usedNames.add(name);
    let m = cache.get(name);
    if (!m) { m = make(name, src); cache.set(name, m); }
    o.material = m;
    o.castShadow = true;
    o.receiveShadow = true;
    if (name === 'Smoked glass' || name === 'Headlamp glass') {
      o.castShadow = false; o.receiveShadow = false; o.renderOrder = 4;
    }
  });
  return { tailMats, headMats, usedNames };
}

export async function loadR34(manager) {
  const loader = new GLTFLoader(manager);
  const gltf = await loader.loadAsync(BASE + 'r34.glb');
  const maps = {
    lacquer: loadDataTex(manager, 'lacquer.webp', true),
    metallic: loadDataTex(manager, 'metallic.webp', true),
    twill: loadDataTex(manager, 'twill.webp', true),
    tread: loadDataTex(manager, 'tread.webp', true),
  };

  const root = new THREE.Group(); root.name = 'r34';
  // the GLB faces -Z; flip so the car faces +Z like the AE86 / our yaw convention
  const flip = new THREE.Group(); flip.name = 'r34Flip'; flip.rotation.y = Math.PI; root.add(flip);
  const model = new THREE.Group(); model.name = 'r34Model'; flip.add(model);
  gltf.scene.updateMatrixWorld(true);
  model.add(gltf.scene);

  const { tailMats, headMats } = finishR34(gltf.scene, maps);

  // wheels: Upright.XX steers (with caliper + disc), Wheel.XX spins on local X.
  // GLTFLoader strips dots from node names (Upright.FL -> UprightFL), so try both spellings.
  const byName = (n) => gltf.scene.getObjectByName(n) || gltf.scene.getObjectByName(n.replace(/\./g, ''));
  const wheels = {};
  for (const k of ['FL', 'FR', 'RL', 'RR']) {
    const steer = byName('Upright.' + k);
    const spin = byName('Wheel.' + k);
    if (!steer || !spin) console.warn('r34 rig: missing node', k);
    wheels[k] = { steer, spin, isFront: k[0] === 'F' };
  }

  let triCount = 0;
  gltf.scene.traverse((o) => {
    if (o.isMesh && o.geometry.index) triCount += o.geometry.index.count / 3;
  });

  // lights live in root space (+Z forward): quad round tail lamps, HID headlamps
  const headPos = [new THREE.Vector3(0.60, 0.70, 2.19), new THREE.Vector3(-0.60, 0.70, 2.19)];
  const tailPos = [new THREE.Vector3(0.63, 0.82, -2.26), new THREE.Vector3(-0.63, 0.82, -2.26)];
  const sprites = { head: [], tail: [] };
  const addGlow = (list, pos, color, size, opacity) => {
    const s = glowSprite(color, size, opacity);
    s.position.copy(pos); root.add(s); list.push(s);
    return s;
  };
  for (const p of headPos) {
    addGlow(sprites.head, p, 0xfff2da, 0.54, 0.72);
    addGlow(sprites.head, p, 0xfffaf0, 0.22, 0.92);
  }
  for (const p of tailPos) addGlow(sprites.tail, p, 0xff2410, 0.34, 0.42);

  const headlights = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const sl = new THREE.SpotLight(0xfff0d6, 26, 42, 0.52, 0.85, 1.4);
    sl.position.set(side * 0.60, 0.70, 2.16);
    sl.target.position.set(side * 0.63, 0.05, 22);
    root.add(sl); root.add(sl.target);
    const beam = makeHeadlightBeam(0xffe9c8);
    beam.position.set(side * 0.60, 0.70, 2.16);
    beam.rotation.x = 0.05;
    beam.rotation.y = side * -0.02;
    root.add(beam);
    headlights.push({ spot: sl, beam });
  }

  // soft contact shadow under the car
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sctx = sc.getContext('2d');
  const sg = sctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  sg.addColorStop(0, 'rgba(0,0,0,0.85)'); sg.addColorStop(0.55, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg; sctx.fillRect(0, 0, 128, 128);
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 6.0),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: 0.62, fog: false })
  );
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.028; blob.renderOrder = 1;
  root.add(blob);

  return {
    kind: 'r34', root, model, wheels, headlights, blob, triCount, tailMats, headMats, sprites,
    steerVis: 0, wheelSpin: 0, rearSpin: 0, rollS: 0, pitchS: 0,
  };
}

// Per-frame R34 visual update (same contract as updateCarVisual in car.js).
export function updateR34Visual(car, dt, st) {
  car.steerVis += ((st.steer || 0) - car.steerVis) * Math.min(1, dt * 20);
  car.wheelSpin += (st.vLong || 0) / WHEEL_RADIUS * dt;
  for (const k of ['FL', 'FR', 'RL', 'RR']) {
    const w = car.wheels[k];
    if (!w || !w.steer || !w.spin) continue;
    if (w.isFront) w.steer.rotation.y = -car.steerVis;
    // the car was authored facing -Z, so forward roll is a negative rotation about local X
    w.spin.rotation.x = -(car.wheelSpin + (k === 'RL' || k === 'RR' ? (car.rearSpin || 0) : 0));
  }
  const brake = Math.max(st.brake || 0, (st.hand || 0) * 0.85);
  for (const [m, base] of car.tailMats) {
    m.emissiveIntensity = base * (0.9 + brake * 4.6);
  }
  for (const s of car.sprites.tail) {
    if (s.userData.baseOp === undefined) s.userData.baseOp = s.material.opacity;
    s.material.opacity = s.userData.baseOp * (0.8 + brake * 1.5);
    const k = 0.8 + brake * 0.4;
    s.scale.set(k, k, 1);
  }
  const on = st.headlights !== false;
  for (const h of car.headlights) { h.spot.visible = on; h.beam.visible = on; }
  for (const s of car.sprites.head) s.visible = on;
  for (const m of car.headMats) {
    if (m.userData.baseEm === undefined) m.userData.baseEm = m.emissiveIntensity;
    m.emissiveIntensity = m.userData.baseEm * (on ? 1 : 0.12);
  }
}
