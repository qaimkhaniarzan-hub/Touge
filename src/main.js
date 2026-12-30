import * as THREE from 'three';
import { StageRenderer, FOG_COLOR, FOG_DENSITY } from './render.js';
import { WorldStreamer, loadPropAssets, makeWorldKit, START_S, AHEAD, CHUNK } from './world.js';
import { loadCar, updateCarVisual } from './car.js';
import { loadR34, updateR34Visual } from './r34.js';
import { CarPhysics } from './physics.js';
import { Weather } from './weather.js';
import { SmokeSystem } from './smoke.js';
import { TailTrail } from './trails.js';
import { SkidMarks } from './skidmarks.js';
import { GameAudio } from './audio.js';
import { UI } from './ui.js';
import { MODES, MODE_ORDER } from './modes.js';
import { SKY_URL, shared } from './materials.js';
import { CarStudio, SPECS } from './studio.js';
import { clamp, lerp } from './glb.js';

const ui = new UI();
const stageEl = document.getElementById('stage');
const stage = new StageRenderer(stageEl);
stage.resize(window.innerWidth, window.innerHeight);
window.addEventListener('resize', () => stage.resize(window.innerWidth, window.innerHeight));
window.addEventListener('pointermove', (e) => {
  if (photoMode && photoLookDragging && camState.freeCam) {
    camState.freeCam.yaw -= e.movementX * 0.0032;
    camState.freeCam.pitch = clamp(camState.freeCam.pitch - e.movementY * 0.0026, -1.35, 1.35);
    return;
  }
  if (state !== 'title' || garageOpen) return;
  menuPointerTargetX = clamp((e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2, -1, 1);
  menuPointerTargetY = clamp((e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2, -1, 1);
  const back = document.querySelector('#titleBackdrop .tb-bg');
  const front = document.querySelector('#titleBackdrop .tb-fg');
  if (back) back.style.transform = `translate3d(${(-menuPointerTargetX * 9).toFixed(1)}px, ${(-menuPointerTargetY * 7).toFixed(1)}px, 0) scale(1.035)`;
  if (front) front.style.transform = `translate3d(${(-menuPointerTargetX * 15).toFixed(1)}px, ${(-menuPointerTargetY * 11).toFixed(1)}px, 0) scale(1.05)`;
});
window.addEventListener('pointerleave', () => {
  menuPointerTargetX = 0; menuPointerTargetY = 0;
  const back = document.querySelector('#titleBackdrop .tb-bg');
  const front = document.querySelector('#titleBackdrop .tb-fg');
  if (back) back.style.transform = 'translate3d(0, 0, 0) scale(1.035)';
  if (front) front.style.transform = 'translate3d(0, 0, 0) scale(1.05)';
});
stageEl.addEventListener('pointerdown', (e) => {
  if (!photoMode || e.button !== 0) return;
  photoLookDragging = true;
  stageEl.setPointerCapture(e.pointerId);
});
window.addEventListener('pointerup', () => { photoLookDragging = false; });

let ready = false;
let state = 'title';
let garageOpen = false;
let debugPaused = false;
let pausedGame = false;
let photoMode = false;
let photoLookDragging = false;
let menuPointerX = 0;
let menuPointerY = 0;
let menuPointerTargetX = 0;
let menuPointerTargetY = 0;
let studio = null;
let camShift = null;
let titleTime = 0;
let world, weather, smoke, trail, skid, car, cars, activeCar, audio, phys;
let debugInput = null;
let activeMode = 'pine';
const camLoc = {};

const IDLE_INPUT = { throttle: 0, brake: 0, hand: 0, steer: 0 };

const keys = Object.create(null);

const padState = {
  connected: false, id: '', steer: 0, throttle: 0, brake: 0, hand: 0, fast: 0,
  axes: [0, 0, 0, 0], dpadUp: 0, dpadDown: 0, prev: [],
};
function padDead(v, d) {
  const a = Math.abs(v);
  return a < d ? 0 : Math.sign(v) * (a - d) / (1 - d);
}
function pollGamepad() {
  let gp = null;
  try {
    const list = navigator.getGamepads ? navigator.getGamepads() : null;
    if (list) {
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p && p.connected !== false && p.buttons && p.axes) { gp = p; break; }
      }
    }
  } catch (e) { gp = null; }
  if (!gp) {
    padState.connected = false; padState.id = '';
    padState.steer = padState.throttle = padState.brake = padState.hand = padState.fast = 0;
    padState.axes[0] = padState.axes[1] = padState.axes[2] = padState.axes[3] = 0;
    padState.dpadUp = padState.dpadDown = 0;
    for (let i = 0; i < padState.prev.length; i++) padState.prev[i] = false;
    return;
  }
  padState.connected = true; padState.id = gp.id || 'GAMEPAD';
  const was = padState.prev;
  const val = (i) => {
    const b = gp.buttons[i];
    return b ? (typeof b === 'number' ? b : (typeof b.value === 'number' ? b.value : (b.pressed ? 1 : 0))) : 0;
  };
  const ax = (i) => { const a = gp.axes[i]; return typeof a === 'number' && isFinite(a) ? a : 0; };
  const press = (i) => val(i) > 0.5;
  const hit = (i) => press(i) && !was[i];
  const lx = padDead(ax(0), 0.12), ly = padDead(ax(1), 0.12), rx = padDead(ax(2), 0.14), ry = padDead(ax(3), 0.14);
  const dUp = press(12) ? 1 : 0, dDown = press(13) ? 1 : 0, dLeft = press(14) ? 1 : 0, dRight = press(15) ? 1 : 0;
  padState.axes[0] = lx; padState.axes[1] = ly; padState.axes[2] = rx; padState.axes[3] = ry;
  padState.steer = clamp(lx + dRight - dLeft, -1, 1);
  padState.throttle = clamp(Math.max(val(7), dUp), 0, 1);
  padState.brake = clamp(Math.max(val(6), dDown), 0, 1);
  padState.hand = press(0) || press(5) ? 1 : 0;
  padState.fast = press(4) || press(5) ? 1 : 0;
  padState.dpadUp = dUp; padState.dpadDown = dDown;
  if (ready) {
    if (hit(9)) {
      if (garageOpen) toggleGarage(false);
      else if (photoMode) togglePhotoMode(false);
      else if (state === 'title') startRun();
      else if (pausedGame) setPaused(false);
      else setPaused(true);
    }
    if (hit(8)) {
      if (garageOpen) toggleGarage(false);
      else if (photoMode) togglePhotoMode(false);
      else if (state === 'title') toggleGarage(true);
      else if (state === 'playing') setPaused(true);
    }
    if (hit(1)) {
      if (photoMode) togglePhotoMode(false);
      else if (garageOpen) toggleGarage(false);
      else if (pausedGame) setPaused(false);
    }
    if (hit(0) && !photoMode && !garageOpen) {
      if (state === 'title') startRun();
      else if (pausedGame) setPaused(false);
    }
    if (garageOpen) {
      if (hit(4)) cycleGarageCar(-1);
      if (hit(5)) cycleGarageCar(1);
    } else if (state === 'title' || (state === 'playing' && pausedGame)) {
      if (hit(4)) cycleMode(-1);
      if (hit(5)) cycleMode(1);
    }
    if (state === 'playing' && !pausedGame && !garageOpen) {
      if (photoMode) {
        if (hit(2) || hit(3)) togglePhotoMode(false);
      } else {
        if (hit(2)) cycleCamera(1);
        if (hit(3)) togglePhotoMode(true);
        if (hit(10) || hit(11)) resetToCheckpoint();
      }
    }
  }
  for (let i = 0; i < 16; i++) was[i] = press(i);
}

const CAMS = [
  { back: 4.45, height: 1.74, look: 4.6, lookUp: 0.82, fov: 54, side: 1.0, fovAdd: 9 },
  { back: 3.95, height: 1.34, look: 3.6, lookUp: 0.76, fov: 57, side: 0.72, fovAdd: 9 },
  { bumper: true, fov: 64, fovAdd: 8 },
];
const camState = {
  mode: 0, pos: new THREE.Vector3(0, 3, -8), look: new THREE.Vector3(0, 1, 0),
  camYaw: 0, fov: 57, shake: 0, snap: true, fovKick: 0, pitchKick: 0, rollCam: 0, buzz: 0,
};
const camSpring = { x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0 };

function angDiff(a, b) { return Math.atan2(Math.sin(a - b), Math.cos(a - b)); }

const HERO = { theta: 0.63, radius: 7.05, height: 1.42, lookAhead: 0.35, lookSide: 0.95, lookUp: 0.62, fov: 38 };
const _hcam = { px: 0, py: 0, pz: 0, lx: 0, ly: 0, lz: 0, fov: HERO.fov };
function heroPose(t, out) {
  const yaw = phys.yaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = -Math.cos(yaw), rz = Math.sin(yaw);
  const base = phys.roadY;

  const wide = car && car.kind === 'r34' ? 1 : 0;
  const theta = HERO.theta + Math.sin(t * 0.23) * 0.14 + Math.sin(t * 0.11 + 1.2) * 0.05;
  const radius = HERO.radius + wide * 0.5 + Math.sin(t * 0.17 + 0.4) * 0.22;
  const height = HERO.height + wide * 0.06 + Math.sin(t * 0.29) * 0.045;
  const ahead = Math.cos(theta) * radius, side = Math.sin(theta) * radius;
  out.px = phys.x + fx * ahead + rx * side;
  out.pz = phys.z + fz * ahead + rz * side;
  out.py = base + height;

  const ls = HERO.lookSide + wide * 0.08;
  out.lx = phys.x + fx * HERO.lookAhead + rx * ls;
  out.lz = phys.z + fz * HERO.lookAhead + rz * ls;
  out.ly = base + HERO.lookUp;
  out.fov = HERO.fov;
  return out;
}
function applyHeroCamera(t) {
  const hp = heroPose(t, _hcam), cam = stage.camera;
  const rightX = -Math.cos(phys.yaw), rightZ = Math.sin(phys.yaw);
  menuPointerX += (menuPointerTargetX - menuPointerX) * 0.08;
  menuPointerY += (menuPointerTargetY - menuPointerY) * 0.08;
  cam.position.set(hp.px + rightX * menuPointerX * 0.34, hp.py - menuPointerY * 0.18, hp.pz + rightZ * menuPointerX * 0.34);
  cam.lookAt(hp.lx + rightX * menuPointerX * 0.18, hp.ly - menuPointerY * 0.1, hp.lz + rightZ * menuPointerX * 0.18);
  if (Math.abs(cam.fov - hp.fov) > 0.01) { cam.fov = hp.fov; cam.updateProjectionMatrix(); }
}
function renderTitle(dt) {
  titleTime += dt;
  updateCar(dt, IDLE_INPUT);
  applyHeroCamera(titleTime);
  const cam = stage.camera;
  world.update(phys.s);
  weather.update(dt, cam, world.road, phys.s);
  world.updateBackdrop(cam);
  smoke.update(dt * 0.5);
  stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
  syncReflection(dt);
  shared.uTime.value = performance.now() * 0.001;
  const gu = stage.grade.uniforms; gu.uSpeed.value = 0; gu.uTime.value = shared.uTime.value; gu.uPan.value.set(0, 0);

  if (trail) trail.update(dt, null);
  stage.render(dt);
}
function startHeroCamShift() {

  const hp = heroPose(titleTime, _hcam);
  const yaw = phys.yaw, fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
  const dx = hp.px - phys.x, dz = hp.pz - phys.z;
  let th0 = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz);
  if (th0 < 0) th0 += Math.PI * 2;
  camShift = { t: 0, dur: 1.8, theta0: th0, r0: Math.hypot(dx, dz), h0: hp.py - phys.roadY, fov0: hp.fov };
  camState.snap = true; camState.camYaw = phys.yaw; camState.fov = hp.fov;
}

const run = {
  seed: 1, time: 0, score: 0, chain: 0, chainTimer: 0, chainMax: 1.45, combo: 0, comboTimer: 0,
  wasDrifting: false, smokeAcc: 0, seedLabel: '', bestShown: false,
};
let bestScore = 0;
function loadBest() {
  try {
    const v = parseInt(localStorage.getItem('tougeBest'), 10);
    bestScore = Number.isFinite(v) && v > 0 ? v : 0;
  } catch (e) { bestScore = 0; }
}
function saveBest() {
  try { localStorage.setItem('tougeBest', String(bestScore)); } catch (e) {}
}
function commitBest() {
  const total = Math.round(run.score);
  if (total <= bestScore) return false;
  bestScore = total;
  saveBest();
  if (ui) ui.setBest(bestScore);
  return true;
}

async function boot() {
  loadBest();
  ui.setBest(bestScore);
  ui.showScreen('loadingScreen', true);
  ui.setLoading('LOADING');
  const manager = new THREE.LoadingManager();
  let loadedResolve = null;
  let loadedFired = false;
  const allLoaded = new Promise((res) => { loadedResolve = res; });
  manager.onLoad = () => { loadedFired = true; if (loadedResolve) loadedResolve(); };
  manager.onProgress = (url, loaded, total) => {
    const pct = total > 0 ? Math.round((loaded / total) * 100) : 0;
    if (pct > 0) ui.setLoading(`LOADING  ${Math.min(99, pct)}%`);
  };
  manager.onError = (url) => console.warn('asset failed:', url);

  const bootT0 = performance.now();
  const bootLog = (window.__bootLog = {});
  const envJob = stage.loadEnvironment(SKY_URL, manager);
  const assetJob = loadPropAssets(manager);
  const carJob = loadCar(manager);
  const kit = makeWorldKit(manager);
  bootLog.kit = Math.round(performance.now() - bootT0);
  const [env, assets, carAsset] = await Promise.all([envJob, assetJob, carJob]);
  bootLog.models = Math.round(performance.now() - bootT0);
  ui.setLoading('LOADING');
  if (!loadedFired) await allLoaded;
  bootLog.textures = Math.round(performance.now() - bootT0);

  const scene = stage.scene;
  world = new WorldStreamer(scene, kit, assets);
  weather = new Weather(scene);
  smoke = new SmokeSystem(scene, FOG_COLOR, FOG_DENSITY);
  trail = new TailTrail(scene);
skid = new SkidMarks(scene, FOG_COLOR, FOG_DENSITY);
  cars = { ae86: carAsset };
  scene.add(carAsset.root);
  audio = new GameAudio();
  phys = new CarPhysics();
  let savedCar = 'ae86';
  try { savedCar = localStorage.getItem('tougeCar') || 'ae86'; } catch (e) {}
  setCar(cars[savedCar] ? savedCar : 'ae86');

  const qs = new URLSearchParams(location.search);
  const seedParam = qs.get('seed');
  const initialSeed = seedParam !== null && seedParam !== '' ? (parseInt(seedParam, 10) >>> 0) : ((Math.random() * 0xffffffff) >>> 0);

  let savedMode = 'pine';
  try { savedMode = localStorage.getItem('tougeMode') || 'pine'; } catch (e) {}
  let storedQ = -1;
  try { const qp = parseInt(localStorage.getItem('tougeQuality'), 10); if (qp >= 0 && qp <= 2) storedQ = qp; } catch (e) {}
  qualityPreset = storedQ >= 0 ? storedQ : (detectStrongGpu() ? 2 : 1);
  const modeParam = (qs.get('mode') || '').toLowerCase();
  const initialMode = MODES[modeParam] ? modeParam : (MODES[savedMode] ? savedMode : 'pine');
  buildModeButtons();
  world.setMode(initialMode);

  newRun(initialSeed);
  applyMode(initialMode, { rebuild: false, silent: true });
  applyHeroCamera(0);
  wireUi();
  setupReflections();
  studio = new CarStudio(stage.renderer, stage.scene, stage.renderer.domElement);
  ui.setStudioSpecs(activeCar, SPECS[activeCar]);
  bootLog.world = Math.round(performance.now() - bootT0);
  applyQualityLevel();
  ui.setLoading('WARMING');
  await warmupRender([activeMode]);
  applyHeroCamera(0);

  try {
    for (const id of ['ae86', 'r34']) {
      if (!cars[id]) continue;
      studio.show(cars[id]); studio.render();
    }
    studio.hide();
  } catch (e) { console.warn('studio warm', e); try { studio.hide(); } catch (e2) {} }
  for (const k in cars) cars[k].root.visible = k === activeCar;
  bootLog.warm = Math.round(performance.now() - bootT0);

  window.Touge = api;
  window.__touge = api.debug;
  stage.resize(window.innerWidth, window.innerHeight);
  applyHeroCamera(0);
  titleTime = 0;
  ui.setLoading('READY');
  ui.showScreen('loadingScreen', false);
  ui.setTitleMode(true);
  ui.showScreen('startScreen', true);
  ui.showHud(false);
  ready = true;
  api.ready = true;
  window.TOUGE_READY = true;
  state = 'title';
  lastTime = performance.now() / 1000;
  requestAnimationFrame(frame);
  scheduleWarm();
  loadR34().then((asset) => {
    cars.r34 = asset;
    asset.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    scene.add(asset.root);
    asset.root.visible = activeCar === 'r34';
    if (stage.reflection && stage.reflection.hide) stage.reflection.hide.push(asset.root);
    if (stage.probe && stage.probe.hide) stage.probe.hide.push(asset.root);
    if (stage.probe && stage.probe.ready) applyProbeToCars();
    const r34Button = document.getElementById('carR34Btn');
    if (r34Button) r34Button.disabled = false;
    if (savedCar === 'r34' && state === 'title' && activeCar === 'ae86') setCar('r34');
    ui.setStudioSpecs(activeCar, SPECS[activeCar]);
  }).catch((e) => console.warn('R34 load failed', e));
}

function warmStageMode(id) {
  if (activeMode !== id) applyMode(id, { silent: true });
  for (const cid in cars) {
    for (const k in cars) {
      const c = cars[k], on = k === cid;
      c.root.visible = true;
      placeCarOnRoad(c.root, phys.x, phys.roadY + 0.028, phys.z, phys.yaw, phys.roadHeading ?? phys.yaw, phys.grade || 0);
      const st = { steer: 0, vLong: 0, brake: 0, hand: 0, headlights: on };
      if (c.kind === 'r34') updateR34Visual(c, 0.016, st); else updateCarVisual(c, 0.016, st);
    }
    world.updateLOD(phys.s, true);
    stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    stage.render(0.016);
  }
  stage.updateProbe(stage.scene, phys.x, phys.roadY + 1.15, phys.z);
}

const warmQueue = [];
let warmBuilt = false;
let warmTimer = 0;
function scheduleWarm() {
  clearTimeout(warmTimer); warmTimer = 0;
  if (!warmBuilt) {
    warmBuilt = true;
    for (const id of MODE_ORDER) if (id !== activeMode) warmQueue.push(id);
  }
  if (!warmQueue.length) return;
  warmTimer = setTimeout(warmNextMode, 900);
}
function warmNextMode() {
  warmTimer = 0;
  if (!ready || state !== 'title' || garageOpen || document.hidden) return;
  const id = warmQueue.shift();
  if (!id) return;
  const back = activeMode;
  try {
    warmStageMode(id);
    if (activeMode !== back) applyMode(back, { silent: true });
    applyQualityLevel();
    for (const k in cars) cars[k].root.visible = k === activeCar;
    camState.snap = true;
    updateCar(0.016, IDLE_INPUT);
    world.updateLOD(phys.s, true);
    stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    applyHeroCamera(titleTime);
  } catch (e) {
    console.warn('warm', e);
    if (activeMode !== back) { try { applyMode(back, { silent: true, rebuild: false }); } catch (e2) {} }
  }
  if (warmQueue.length) warmTimer = setTimeout(warmNextMode, 1100);
}

async function warmupRender(warmModes = [activeMode]) {
  const tw = performance.now();
  const wlog = (window.__warmLog = []);
  const mark = (k) => wlog.push([k, Math.round(performance.now() - tw), stage.renderer.info.programs.length]);
  const r = stage.renderer;
  const extra = [];
  const dropExtra = () => {
    for (const mesh of extra) {
      if (mesh.parent) mesh.parent.remove(mesh);
      mesh.geometry.dispose();
    }
    extra.length = 0;
  };
  try {
    applyHeroCamera(0);
    world.updateLOD(phys.s, true);
    stage.scene.traverse((o) => {
      if (o.isLight && o.castShadow) stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    });
    const warmMats = new Set();
    for (const m of Object.values(world.kit)) if (m && m.isMaterial) warmMats.add(m);
    stage.scene.traverse((o) => {
      const mm = o.material;
      if (!mm) return;
      for (const m of Array.isArray(mm) ? mm : [mm]) if (m && m.isMaterial) warmMats.add(m);
    });
    for (const m of warmMats) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), m);
      mesh.name = 'warmKit';
      mesh.frustumCulled = false;
      stage.scene.add(mesh);
      extra.push(mesh);
    }
    stage.scene.updateMatrixWorld(true);
    stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    weather.update(0.008, stage.camera, world.road, phys.s);
    stage.scene.updateMatrixWorld(true);
    mark('setup');
    if (!stage.composer) stage._buildComposer();
    r.setRenderTarget(stage.composer.readBuffer);
    const mats = r.compile(stage.scene, stage.camera);
    const total = Math.max(1, mats.size);
    let polled = false;
    const tStart = performance.now();
    while (mats.size) {
      for (const m of [...mats]) {
        const pr = r.properties.get(m).currentProgram;
        if (!pr || !pr.program) { mats.delete(m); continue; }
        let ok = false;
        try { ok = pr.isReady(); } catch (e) { ok = true; }
        if (ok) mats.delete(m);
      }
      if (!polled) { polled = true; mark('queued'); wlog[wlog.length - 1].push(total); }
      if (!mats.size) break;
      if (performance.now() - tStart > 45000) { wlog.push(['timeout', Math.round(performance.now() - tw), mats.size]); break; }
      ui.setLoading(`WARMING  ${Math.round(((total - mats.size) / total) * 100)}%`);
      await new Promise((res) => setTimeout(res, 16));
    }
    dropExtra();
    r.setRenderTarget(null);
    mark('linked');
    ui.setLoading('WARMING');
    applyHeroCamera(0);
    stage.setQuality(2);
    const startMode = activeMode;
    for (const id of warmModes) warmStageMode(id);
    if (activeMode !== startMode) applyMode(startMode, { silent: true });
    applyQualityLevel();
    for (const k in cars) cars[k].root.visible = k === activeCar;
    updateCar(0.016, IDLE_INPUT);
    world.updateLOD(phys.s, true);
    stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    syncReflection(0);
    applyHeroCamera(0.4);
    document.body.classList.add('hero-live');
    mark('render1');
    stage.render(0.016);
    mark('render2');
  } catch (e) { console.warn('warmup', e); try { r.setRenderTarget(null); applyQualityLevel(); } catch (e2) {} }
  dropExtra();
  world.updateLOD(phys.s, true);
  stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
  applyHeroCamera(0);
}

function applyProbeToCars() {
  for (const id of ['ae86', 'r34']) {
    const c = cars[id]; if (!c) continue;
    c.root.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (m && m.isMeshStandardMaterial && !m.userData.probeApplied) {
          m.userData.probeApplied = true;
          m.userData.baseEnvIntensity = m.envMapIntensity;
          m.envMap = stage.probe.texture;
          m.envMapIntensity = m.envMapIntensity * 1.18;
        }
      }
    });
  }
}

function setupReflections() {
  const R = stage.reflection;
  R.enabled = true;
  R.onHide = (on) => {
    world.setReflectionPass(on);
    weather.group.visible = !on;
    smoke.mesh.visible = !on; smoke.sparkPoints.visible = !on;
    if (trail) trail.mesh.visible = !on;
    if (skid) skid.mesh.visible = !on;
    if (car && car.blob) car.blob.visible = !on;
  };
  const P = stage.probe;
  const tex = stage.initProbe();
  if (tex) applyProbeToCars();
  P.enabled = true;
  P.hide = [cars.ae86.root, weather.group, smoke.mesh, smoke.sparkPoints, trail.mesh, skid.mesh];
  if (cars.r34) P.hide.push(cars.r34.root);
  P.onHide = (on) => world.setProbePass(on);
  syncReflection(0);
}

let reflMul = 1;
function syncReflection(dt) {
  const R = stage.reflection, P = stage.probe;
  const tier = effTier();
  const ultra = tier === 2;
  R.planeY = phys.roadY + 0.028; R.ox = phys.x; R.oz = phys.z;
  R.strength = (MODES[activeMode].refl ?? 1.0) * reflMul * (ultra ? 0.92 : 1.0);
  R.enabled = reflMul > 0 && tier >= 1;
  shared.uReflParams.value.x = R.enabled ? R.strength : 0;
  shared.uReflBoost.value = ultra ? 0.55 : 0;
  if (P.enabled && P.ready) {
    P.timer += dt;
    const interval = ultra ? 0.4 : 0.9;
    const reach = ultra ? 3.0 : 14;
    const moved = Math.hypot(phys.x - P.lastX, phys.z - P.lastZ);
    if (P.timer >= interval || moved > reach) {
      if (stage.updateProbe(stage.scene, phys.x, phys.roadY + 1.15, phys.z)) P.timer = 0;
    }
  }
}

function buildModeButtons() {
  for (const boxId of ['modeSelect', 'pauseModes']) {
    const box = document.getElementById(boxId);
    if (!box) continue;
    box.innerHTML = '';
    for (const id of MODE_ORDER) {
      const m = MODES[id];
      const b = document.createElement('button');
      b.className = 'mode-btn jag' + (id === activeMode ? ' is-active' : '');
      b.dataset.mode = id;
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', id === activeMode ? 'true' : 'false');
      b.title = m.name;
      b.innerHTML = `<span class="mode-num">${m.num}</span><span class="mode-name">${m.name}</span>`;
      b.addEventListener('click', () => { applyMode(id); b.blur(); });
      box.appendChild(b);
    }
  }
}

function syncModeUi() {
  for (const b of document.querySelectorAll('.mode-btn')) {
    const on = b.dataset.mode === activeMode;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  }
}

function applyMode(id, opts = {}) {
  if (!MODES[id]) return;
  const prev = activeMode;
  const changed = prev !== id;
  activeMode = id;
  const m = MODES[id];
  if (stage) stage.setMode(m);
  if (world) world.setMode(id, phys ? phys.s : undefined, { rebuild: opts.rebuild !== false });
  if (weather) weather.setMode(m);
  if (smoke) smoke.setFog(m.fog, m.fogDensity);
  if (shared) {
    shared.uRain.value = m.rain;
    shared.uWet.value = m.wet;
    shared.uPetal.value = m.petalFloor ?? 0;
    shared.uGrassTint.value.setRGB(m.terrainTint[0], m.terrainTint[1], m.terrainTint[2]);
    shared.uBright.value = m.bright ?? 0;
  }
  syncModeUi();
  if (stage && stage.probe && stage.probe.ready) stage.probe.timer = 1e9;
  try { localStorage.setItem('tougeMode', id); } catch (e) {}

  if (changed && state !== 'title' && !opts.silent && ui) ui.toast(m.name, true, 1.4);
}

function newRun(seed) {
  run.seed = (seed >>> 0) || 1;
  run.seedLabel = run.seed.toString(16).toUpperCase().padStart(8, '0');
  run.time = 0; run.score = 0; run.chain = 0; run.chainTimer = 0; run.combo = 0; run.comboTimer = 0;
  run.wasDrifting = false; run.smokeAcc = 0; run.bestShown = false;
  world.setSeed(run.seed, START_S);
  const f = world.road.frameAt(START_S, {});
  phys.resetOnRoad(f, 1.55);
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0; camState.fov = CAMS[camState.mode].fov;
  camState.fovKick = 0; camState.rollCam = 0; camState._wasShifting = false;
  if (smoke) smoke.clear();
  if (trail) trail.clear();
  if (skid) skid.clear();
  if (ui) {
    ui._last.score = ''; ui._last.time = ''; ui._last.runFill = -1; ui._last.rpm = ''; ui._last.speed = ''; ui._last.gear = '';
    ui.updateHud({ rpm: phys.rpm, gear: phys.gear, kmh: 0, time: 0, score: 0, best: bestScore, runFill: 0, reverse: false, throttle: 0 });
  }
}

function startRun() {
  if (!ready || state === 'playing') return;
  audio.start();
  if (state !== 'title') return;
  if (garageOpen) toggleGarage(false);
  if (pausedGame) setPaused(false);

  startHeroCamShift();
  ui.setTitleMode(false);
  ui.showScreen('startScreen', false);
  ui.showHud(true);
  state = 'playing';
  syncAudioMute();
  acc = 0; lastTime = performance.now() / 1000; fpsEMA = 16.7; qualityTimer = 0; activeSeconds = 0;
  ui.showMessage('DESCENT', `SEED ${run.seedLabel}`, '', 2.0);
}

function setPaused(on) {
  if (!ready) return;
  on = !!on && state === 'playing' && !garageOpen;
  if (pausedGame === on) return;
  pausedGame = on;
  document.body.classList.toggle('is-paused', on);
  ui.showScreen('pauseScreen', on);
  syncAudioMute();
  lastTime = performance.now() / 1000;
  if (on) ui.toast('PAUSED', false, 0.9);
}
function togglePhotoMode(on = !photoMode) {
  if (!ready || state !== 'playing' || garageOpen || (pausedGame && on)) return;
  on = !!on;
  if (photoMode === on) return;
  photoMode = on;
  photoLookDragging = false;
  if (on) {
    const dir = stage.camera.getWorldDirection(new THREE.Vector3());
    camState.freeCam = {
      px: stage.camera.position.x,
      py: stage.camera.position.y,
      pz: stage.camera.position.z,
      yaw: Math.atan2(dir.x, dir.z),
      pitch: Math.asin(clamp(dir.y, -1, 1)),
    };
  } else {
    camState.freeCam = null;
    camState.snap = true;
  }
  document.body.classList.toggle('photo-mode', on);
  syncAudioMute();
  lastTime = performance.now() / 1000;
  ui.toast(on ? 'PHOTO MODE' : 'PHOTO MODE OFF', false, 1.2);
}

function quitToTitle() {
  if (!ready) return;
  if (photoMode) togglePhotoMode(false);
  if (garageOpen) toggleGarage(false);
  pausedGame = false;
  document.body.classList.remove('is-paused');
  ui.showScreen('pauseScreen', false);
  state = 'title';
  newRun(run.seed);
  camShift = null; titleTime = 0;
  ui.setTitleMode(true);
  ui.showHud(false);
  ui.showScreen('startScreen', true);
  applyHeroCamera(0);
  syncAudioMute();
  lastTime = performance.now() / 1000;
  scheduleWarm();
}
function restartRun() {
  audio.start();
  if (pausedGame) setPaused(false);
  if (garageOpen) toggleGarage(false);
  newRun((Math.random() * 0xffffffff) >>> 0);
  ui.showScreen('pauseScreen', false);
  ui.showHud(true);
  state = 'playing';
  syncAudioMute();
  if (camShift) camShift = null;
  camState.snap = true;
  acc = 0; lastTime = performance.now() / 1000; fpsEMA = 16.7; qualityTimer = 0; activeSeconds = 0;
  ui.showMessage('RUN', `SEED ${run.seedLabel}`, '', 1.8);
}

function resetToCheckpoint() {
  if (state !== 'playing' || !ready || pausedGame) return;
  const s = clamp(phys.s, START_S - 16, phys.s + 0.01);
  const f = world.road.frameAt(s, {});
  phys.resetOnRoad(f, 0);
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0;
  run.chain = 0; run.chainTimer = 0; run.combo = 0; run.wasDrifting = false;
  acc = 0;
  ui.toast('RESET', true, 1.5);
}

function getInput() {
  if (debugInput) {
    return {
      throttle: clamp(debugInput.throttle || 0, 0, 1), brake: clamp(debugInput.brake || 0, 0, 1),
      hand: clamp(debugInput.hand || 0, 0, 1), steer: clamp(debugInput.steer || 0, -1, 1),
    };
  }
  const up = keys.KeyW || keys.ArrowUp, down = keys.KeyS || keys.ArrowDown;
  const left = keys.KeyA || keys.ArrowLeft, right = keys.KeyD || keys.ArrowRight;
  const kbSteer = (right ? 1 : 0) - (left ? 1 : 0);
  const p = padState.connected ? padState : null;
  return {
    throttle: clamp(Math.max(up ? 1 : 0, p ? p.throttle : 0), 0, 1),
    brake: clamp(Math.max(down ? 1 : 0, p ? p.brake : 0), 0, 1),
    hand: clamp(Math.max(keys.Space ? 1 : 0, p ? p.hand : 0), 0, 1),
    steer: clamp(kbSteer !== 0 ? kbSteer : (p ? p.steer : 0), -1, 1),
  };
}

function isTypingTarget(t) {
  if (!t) return false;
  const tag = t.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
}

function cycleCamera(dir = 1) {
  if (state !== 'playing' || pausedGame || garageOpen || photoMode) return;
  const n = CAMS.length;
  camState.mode = (camState.mode + (dir > 0 ? 1 : n - 1)) % n;
  camState.snap = true;
  ui.toast(['CHASE CAM', 'LOW CHASE CAM', 'BUMPER CAM'][camState.mode], false, 1.1);
}
function cycleMode(dir = 1) {
  if (!ready || garageOpen) return;
  const n = MODE_ORDER.length;
  const id = MODE_ORDER[(MODE_ORDER.indexOf(activeMode) + (dir > 0 ? 1 : n - 1)) % n];
  if (id === activeMode) return;
  applyMode(id, { silent: true });
  ui.toast(MODES[id].name, true, 1.2);
}
function cycleGarageCar(dir = 1) {
  if (!garageOpen || !cars) return;
  const ids = ['ae86', 'r34'].filter((id) => cars[id]);
  if (ids.length < 2) return;
  const next = ids[(ids.indexOf(activeCar) + (dir > 0 ? 1 : ids.length - 1) + ids.length) % ids.length];
  if (next === activeCar) return;
  setCar(next);
  ui.toast(next === 'r34' ? 'R34 SELECTED' : 'AE86 SELECTED', true, 1.1);
}

window.addEventListener('keydown', (e) => {
  if (isTypingTarget(e.target)) return;
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    if (state !== 'title' || e.code === 'Space') e.preventDefault();
  }
  if (e.repeat) return;
  if (e.code === 'Enter' && state === 'title' && !garageOpen) { startRun(); return; }
  if (e.code === 'Escape') {
    if (photoMode) { togglePhotoMode(false); return; }
    if (garageOpen) { toggleGarage(false); return; }
    if (pausedGame) { setPaused(false); return; }
    if (state === 'playing') { setPaused(true); return; }
    return;
  }
  if (e.code === 'KeyF' && state === 'playing' && !garageOpen && !pausedGame) { togglePhotoMode(); return; }
  if (photoMode) return;
  if (e.code === 'KeyP') {
    if (garageOpen || state !== 'playing') return;
    setPaused(!pausedGame);
    return;
  }
  if (state !== 'playing' || pausedGame) return;
  if (e.code === 'KeyR') { resetToCheckpoint(); return; }
  if (e.code === 'KeyC') { cycleCamera(1); return; }
  if (e.code === 'KeyM') { toggleMute(); return; }
  if (e.code === 'KeyG') { toggleGarage(); return; }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
window.addEventListener('gamepadconnected', () => { if (ready) ui.toast('CONTROLLER CONNECTED', true, 1.4); });
window.addEventListener('gamepaddisconnected', () => { if (ready) ui.toast('CONTROLLER DISCONNECTED', false, 1.4); });

const TRAIL_DEFAULT = { ae86: 1.0, r34: 0.55 };
const trailGainOverride = {};
function carTrailGain(id) {
  const g = trailGainOverride[id];
  return typeof g === 'number' ? g : (TRAIL_DEFAULT[id] ?? 0.75);
}
function setCarShadow(target, on) {
  if (!target || !target.root) return;
  target.root.traverse((o) => { if (o.isMesh) o.castShadow = !!on; });
}
function setCar(id) {
  if (!cars || !cars[id]) return;
  activeCar = id;
  car = cars[id];
  if (phys) phys.setProfile(id);
  for (const k in cars) {
    const on = k === id;
    cars[k].root.visible = on;
    setCarShadow(cars[k], on && garageOpen);
    if (on) {
      cars[k].steerVis = 0; cars[k].wheelSpin = 0; cars[k].rearSpin = 0;
      cars[k].rollS = 0; cars[k].pitchS = 0;
    }
  }
  if (studio && garageOpen) studio.switchCar(car);
  if (trail) { trail.setCar(id); trail.carGain = carTrailGain(id); }
if (skid) skid.clear();
  const ae = document.getElementById('carAe86Btn'), r34 = document.getElementById('carR34Btn');
  if (ae) ae.classList.toggle('on', id === 'ae86');
  if (r34) r34.classList.toggle('on', id === 'r34');
  document.body.classList.toggle('car-r34', id === 'r34');
  if (ui && ui.setStudioSpecs && SPECS[id]) ui.setStudioSpecs(id, SPECS[id]);
  camState.snap = true;
  if (stage.probe && stage.probe.ready) stage.probe.timer = 1e9;
  try { localStorage.setItem('tougeCar', id); } catch (e) {}
}
let muted = false;
const uiSfx = {
  hover: new Audio('assets/audio/ui-hover.mp3'),
  click: new Audio('assets/audio/ui-click.mp3'),
};
uiSfx.hover.preload = 'auto'; uiSfx.hover.volume = 0.42;
uiSfx.click.preload = 'auto'; uiSfx.click.volume = 0.55;
function playUiSfx(kind) {
  if (muted) return;
  const a = uiSfx[kind];
  try {
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}
document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return;
  const btn = e.target && e.target.closest ? e.target.closest('.jag') : null;
  if (!btn || btn.disabled || (e.relatedTarget && btn.contains(e.relatedTarget))) return;
  playUiSfx('hover');
});
document.addEventListener('click', (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('.jag') : null;
  if (!btn || btn.disabled) return;
  playUiSfx('click');
});
function syncAudioMute() {

  const silent = muted || garageOpen || pausedGame || photoMode || state === 'title';
  if (audio) audio.setMuted(silent);
  const label = muted ? 'UNMUTE AUDIO' : 'MUTE AUDIO';
  const pm = document.getElementById('pauseMuteBtn');
  if (pm) { pm.textContent = muted ? 'AUDIO OFF' : 'AUDIO ON'; pm.title = label; }
}
function toggleMute() {
  muted = !muted;
  syncAudioMute();
  ui.toast(muted ? 'AUDIO MUTED' : 'AUDIO ON', false, 1.1);
}
function toggleGarage(force) {
  if (!ready) return;
  const on = force === undefined ? !garageOpen : !!force;
  if (garageOpen === on) return;

  garageOpen = on;
  document.body.classList.toggle('garage-open', on);
  ui.openGarage(on);
  setCarShadow(car, on);
  if (on) {
    if (pausedGame) ui.showScreen('pauseScreen', false);
    if (studio) studio.show(car);
    if (ui.setStudioSpecs && SPECS[activeCar]) ui.setStudioSpecs(activeCar, SPECS[activeCar]);
  } else {
    if (studio) studio.hide();
    if (car) car.root.visible = true;
    camState.snap = true; acc = 0;
    if (state === 'playing' && pausedGame) ui.showScreen('pauseScreen', true);
  }
  syncAudioMute();
}

function wireUi() {
  const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
  on('startBtn', 'click', () => startRun());
  on('titleGarageBtn', 'click', () => toggleGarage(true));
  on('resetBtn', 'click', () => resetToCheckpoint());
  on('pauseResumeBtn', 'click', () => setPaused(false));
  on('pauseGarageBtn', 'click', () => { if (pausedGame) toggleGarage(true); });
  on('pauseRestartBtn', 'click', () => restartRun());
  on('pauseQuitBtn', 'click', () => quitToTitle());
  on('pauseMuteBtn', 'click', () => toggleMute());
  on('photoExitBtn', 'click', () => togglePhotoMode(false));
  on('garageClose', 'click', () => toggleGarage(false));
  on('carAe86Btn', 'click', () => { setCar('ae86'); ui.toast('AE86 SELECTED', true, 1.1); });
  on('carR34Btn', 'click', () => { setCar('r34'); ui.toast('R34 SELECTED', true, 1.1); });
  document.querySelectorAll('.auto-quality-toggle').forEach((b) => b.addEventListener('click', () => setAutoQualityEnabled(!autoQuality)));
  document.querySelectorAll('.q-chip').forEach((b) => {
    b.addEventListener('click', () => {
      const p = clamp(parseInt(b.dataset.q, 10) || 0, 0, 2);
      api.setQuality(p);
      ui.toast(`QUALITY ${PRESET_NAMES[p]}`, false, 0.9);
    });
  });

  document.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => b.blur()));
}

let lastTime = performance.now() / 1000;
let acc = 0;
let fpsEMA = 16.7;
let qualityTimer = 0;
let qualityPreset = 1;
let qLevel = 0;
let autoQuality = true;
const PRESET_TIER = [0, 1, 2];
const PRESET_NAMES = ['LOW', 'NORMAL', 'ULTRA'];
function effTier() {
  return Math.max(0, PRESET_TIER[qualityPreset] - qLevel);
}
function setAutoQualityEnabled(on) {
  autoQuality = !!on;
  qualityTimer = 0;
  qLevel = 0;
  applyQualityLevel();
}
function detectStrongGpu() {
  try {
    const gl = stage.renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || '');
    if (!name || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)) return false;
    return /(rtx\s?\d|geforce\s?(gtx\s?)?(10[6-9]0|1[6-9]\d0|2\d{3}|3\d{3}|4\d{3})|radeon\s?(rx\s?)?(\d{3,4}|vii)|apple\s?m[1-9]|arc\s?a\d{3}|adreno\s?(7|8)\d\d)/i.test(name);
  } catch (e) { return false; }
}
let activeSeconds = 0;
let frameCounter = 0;

function handleImpactEvents() {
  for (const ev of phys.events) {
    if (ev.type !== 'impact') continue;
    const s = ev.strength;
    camState.shake = Math.min(1.4, Math.max(camState.shake, 0.18 + s * 0.075));
    const yaw = phys.yaw;
    const rx = -Math.cos(yaw), rz = Math.sin(yaw);
    const nx = ev.side < 0 ? rx : -rx, nz = ev.side < 0 ? rz : -rz;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    smoke.sparkBurst(ev.x, phys.roadY + 0.55, ev.z, nx * 0.7 + fx * 0.3, nz * 0.7 + fz * 0.3, s);
    smoke.burst(ev.x, phys.roadY + 0.3, ev.z, nx, nz, s);
    ui.showMessage('U HIT THE WALL!!!', '', 'crash', 1.6);
    if (s > 3.2) {
      run.chain = 0; run.chainTimer = 0; run.combo = 0; run.wasDrifting = false;
    } else if (s > 1.5 && run.chain > 30) {
      run.chain *= 0.6;
    }
  }
}

function bankChain() {
  if (run.chain < 1) { run.chain = 0; run.chainTimer = 0; run.wasDrifting = false; return; }
  const mult = 1 + Math.min(5, run.combo) * 0.12;
  const pts = Math.round(run.chain * mult);
  run.score += pts;
  const firstBest = commitBest() && !run.bestShown;
  if (firstBest) run.bestShown = true;
  ui.showMessage(firstBest ? 'NEW BEST' : 'BANKED', `+${pts} PTS${run.combo > 0 ? `  ·  x${mult.toFixed(2)} CHAIN` : ''}${firstBest ? '  ·  BEST RUN' : ''}`, 'gold', firstBest ? 1.9 : 1.55);
  run.chain = 0; run.chainTimer = 0; run.comboTimer = 3.4; run.wasDrifting = false;
}

function scoreUpdate(dt) {
  const t = phys.telemetry;
  const drifting = !!t.drifting && t.vLong > 3 && !t.reverse;
  if (drifting && !run.wasDrifting) {
    run.combo = run.comboTimer > 0 ? run.combo + 1 : 0;
  }
  run.wasDrifting = drifting;
  if (drifting) {
    const angle = Math.min(1.05, Math.abs(t.beta));
    const spd = clamp(t.speed, 0, 46);
    run.chain += spd * angle * 36 * dt;
    run.chainTimer = run.chainMax;
    run.comboTimer = 0;
  } else if (run.chain > 0.5) {
    run.chainTimer -= dt;
    if (run.chainTimer <= 0) bankChain();
  } else {
    run.chain = 0; run.chainTimer = 0;
  }
  if (run.comboTimer > 0) run.comboTimer -= dt;
}

function emitEffects(dt) {
  const t = phys.telemetry, yaw = phys.yaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
  const y = phys.roadY + 0.03;
  const slipAmt = Math.abs(t.beta);
  const burnout = t.throttle > 0.6 && t.wheelSpin > 0.22 && t.vLong > 0.4;
  const lockSlide = t.hand > 0.1 && t.speed > 3.2;
  const driftSmoke = (t.sliding || burnout || lockSlide) && t.speed > 2.4 && t.vLong > 0.6;
  if (driftSmoke) {
    const strength = clamp(slipAmt * 1.75 + Math.max(0, t.wheelSpin) * 0.55 + (lockSlide ? 0.4 : 0) + (burnout ? 0.25 : 0), 0.22, 1.2);

    const pace = clamp((t.speed - 2.2) / 7.5, 0.22, 1);
    const rate = (14 + 25 * strength * (t.hand > 0.1 ? 1.2 : 1)) * pace;
    run.smokeAcc += rate * dt;
    let guard = 0;
    while (run.smokeAcc >= 1 && guard++ < 6) {
      run.smokeAcc -= 1;
      const side = Math.random() < 0.5 ? 1 : -1;
      const wx = phys.x + fx * -1.16 + rx * (side * 0.70);
      const wz = phys.z + fz * -1.16 + rz * (side * 0.70);
      const out = (t.vLat >= 0 ? 1 : -1) * (0.35 + 0.55 * strength) * (side * 0.35 + 0.65);
      const sx = rx * out - fx * 0.25 * (side), sz = rz * out - fz * 0.25 * (side);
      smoke.tyreSmoke(wx, y, wz, phys.vx, phys.vz, sx, sz, strength);

      if (Math.random() < 0.34) smoke.tyreMist(wx, y, wz, phys.vx, phys.vz, sx * 0.6, sz * 0.6, strength);
    }
  } else {
    run.smokeAcc = Math.min(run.smokeAcc, 0.5);
  }

  if (t.speed > 7.5 && t.vLong > 4) {
    const sprayRate = clamp((t.speed - 6) * 0.11, 0, 1.05) * 34;
    run.sprayAcc = (run.sprayAcc || 0) + sprayRate * dt;
    while (run.sprayAcc >= 1) {
      run.sprayAcc -= 1;
      const side = Math.random() < 0.5 ? 1 : -1;
      const front = Math.random() < 0.3;
      const lz = front ? 1.27 : -1.16;
      const wx = phys.x + fx * lz + rx * (side * 0.70);
      const wz = phys.z + fz * lz + rz * (side * 0.70);
      smoke.spray(wx, y, wz, phys.vx, phys.vz, clamp(t.speed / 26, 0.3, 1.15) * (front ? 0.72 : 1));
    }
  }

  if (t.scrape > 0.3 && phys.speed > 3.2 && phys.contactSide) {
    camState.shake = Math.max(camState.shake, 0.04 + t.scrape * 0.09);
    run.scrapeAcc = (run.scrapeAcc || 0) + dt * (16 + 30 * t.scrape);
    const side = phys.contactSide;
    while (run.scrapeAcc >= 1) {
      run.scrapeAcc -= 1;
      const jitter = (Math.random() - 0.35) * 0.6;
      const nx = -side * rx + fx * jitter, nz = -side * rz + fz * jitter;
      smoke.sparkBurst(phys.contactX, phys.roadY + 0.40, phys.contactZ, nx, nz, 0.35 + t.scrape * 0.85);
    }
  } else {
    run.scrapeAcc = 0;
  }
}

function placeCarOnRoad(root, x, y, z, yaw, heading, grade) {
  const dh = yaw - heading;
  root.position.set(x, y, z);
  root.rotation.order = 'YXZ';
  root.rotation.set(Math.atan(grade * Math.cos(dh)), yaw, Math.atan(grade * Math.sin(dh)));
}

function updateCar(dt, input) {
  const t = phys.telemetry;
  placeCarOnRoad(car.root, phys.x, phys.roadY + 0.028, phys.z, phys.yaw, phys.roadHeading ?? phys.yaw, phys.grade || 0);

  const heave = clamp(phys.heave || 0, -0.05, 0.05);
  car.rollS = phys.roll || 0;
  car.pitchS = phys.pitch || 0;
  car.model.rotation.z = 0;
  car.model.rotation.x = 0;
  const pitch = clamp(car.pitchS * 1.12, -0.08, 0.072);
  const roll = clamp(car.rollS * 1.15, -0.085, 0.085);
  if (car.bodyTilt) {
    car.bodyTilt.rotation.x = car.kind === 'r34' ? -pitch : pitch;
    car.bodyTilt.rotation.z = car.kind === 'r34' ? -roll : roll;
  }
  car.model.position.y = heave + Math.sin(run.time * 10.7) * 0.0022 + Math.sin(run.time * 17.3) * 0.001;

  car.rearSpin = (car.rearSpin || 0) + clamp(phys.wheelSpin, 0, 2.2) * 22 * dt;

  const vis = { steer: phys.steer, vLong: phys.vLong, brake: t.brake, hand: t.hand, headlights: true };
  if (car.kind === 'r34') updateR34Visual(car, dt, vis);
  else updateCarVisual(car, dt, vis);
}

function updatePhotoCamera(dt) {
  const c = camState.freeCam;
  if (!photoMode || !c) return;
  const fast = keys.ShiftLeft || keys.ShiftRight || padState.fast ? 3.2 : 1;
  const step = 7.5 * fast * dt;
  const cp = Math.cos(c.pitch);
  const fx = Math.sin(c.yaw) * cp, fy = Math.sin(c.pitch), fz = Math.cos(c.yaw) * cp;
  const rx = Math.cos(c.yaw), rz = -Math.sin(c.yaw);
  let forward = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
  let side = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  let vertical = (keys.KeyE ? 1 : 0) - (keys.KeyQ ? 1 : 0);
  let lookX = 0, lookY = 0;
  if (padState.connected) {
    forward -= padState.axes[1];
    side += padState.axes[0];
    vertical += padState.dpadUp - padState.dpadDown;
    lookX = padState.axes[2];
    lookY = padState.axes[3];
  }
  forward = clamp(forward, -1, 1); side = clamp(side, -1, 1); vertical = clamp(vertical, -1, 1);
  c.px += (fx * forward + rx * side) * step;
  c.py += (fy * forward + vertical) * step;
  c.pz += (fz * forward + rz * side) * step;
  if (lookX || lookY) {
    c.yaw -= lookX * 1.9 * dt;
    c.pitch = clamp(c.pitch - lookY * 1.5 * dt, -1.35, 1.35);
  }
}

function updateCamera(dt) {
  const cam = stage.camera, cs = camState;
  const wasSnap = cs.snap;
  const mode = CAMS[cs.mode];
  const t = phys.telemetry || {};
  const yaw = phys.yaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
  const speed = phys.speed;
  const sn = clamp(speed / 40, 0, 1);
  const baseY = phys.roadY;
  const tt = performance.now() * 0.001;
  const beta = clamp(t.beta || 0, -1.05, 1.05);
  const slide = clamp(Math.abs(beta) / 0.45, 0, 1);

  let courseYaw = yaw;
  if (t.vLong > 2.2 && !phys.reverse) courseYaw = Math.atan2(phys.vx, phys.vz);
  const slideBlend = clamp(slide * 1.15, 0, 1);
  const targetYaw = yaw + angDiff(courseYaw, yaw) * (0.16 + 0.42 * slideBlend);
  if (cs.snap) cs.camYaw = targetYaw;
  const yawRate = cs.mode === 0 ? 4.6 : 6.2;
  cs.camYaw += angDiff(targetYaw, cs.camYaw) * (1 - Math.exp(-dt * yawRate));

  if (t.shifting && !cs._wasShifting) { cs.fovKick = -1.7; cs.pitchKick = 0.0022; }
  cs._wasShifting = !!t.shifting;
  cs.fovKick *= Math.exp(-dt * 9);
  cs.pitchKick *= Math.exp(-dt * 7);

  const crx = -Math.cos(cs.camYaw), crz = Math.sin(cs.camYaw);
  if (mode.bumper) {

    const px = phys.x + fx * 1.62, pz = phys.z + fz * 1.62;
    const py = baseY + 0.92 + heaveClamped() * 0.8 + (phys.heave || 0) * 0.0;
    const lyaw = cs.camYaw + angDiff(yaw, cs.camYaw) * 0.35;
    const lx = phys.x + Math.sin(lyaw) * 18, lz = phys.z + Math.cos(lyaw) * 18, ly = baseY + 0.62 + (phys.pitch || 0) * 4.0;
    if (cs.snap) { cs.pos.set(px, py, pz); cs.look.set(lx, ly, lz); cs.snap = false; cs.fov = mode.fov; cs.rollCam = 0; }
    else {
      const kp = 1 - Math.exp(-dt * 30), kl = 1 - Math.exp(-dt * 22);
      cs.pos.x += (px - cs.pos.x) * kp; cs.pos.y += (py - cs.pos.y) * kp; cs.pos.z += (pz - cs.pos.z) * kp;
      cs.look.x += (lx - cs.look.x) * kl; cs.look.y += (ly - cs.look.y) * kl; cs.look.z += (lz - cs.look.z) * kl;
    }
    cs.rollCam = lerp(cs.rollCam, clamp((phys.roll || 0) * 1.35, -0.075, 0.075), 1 - Math.exp(-dt * 8));
    cs.fov = lerp(cs.fov, mode.fov + sn * mode.fovAdd * 0.85 + slideBlend * 3.2 + cs.fovKick, 1 - Math.exp(-dt * 3.4));
  } else {

    const sideLag = clamp(beta * 1.25, -0.62, 0.62);
    const distBack = mode.back + sn * 0.95 + slideBlend * 0.42;
    const px = phys.x - Math.sin(cs.camYaw) * distBack + crx * sideLag * mode.side * 0.72;
    const pz = phys.z - Math.cos(cs.camYaw) * distBack + crz * sideLag * mode.side * 0.72;

    let camBase = baseY;
    if (world && world.road) {
      const loc = world.road.locate(px, pz, phys.s, camLoc);
      if (loc && loc.frame) camBase = loc.frame.y;
    }
    const groundLift = clamp(camBase - baseY, -2.2, 2.2);
    const py = camBase + mode.height + sn * 0.1 - groundLift * 0.22 + (phys.heave || 0) * 0.35
      + Math.sin(cs.camYaw * 3.1 + run.time * 0.7) * 0.012;

    const lyaw = cs.camYaw + angDiff(yaw, cs.camYaw) * 0.55;
    const lookDist = mode.look + sn * 2.6;
    const lx = phys.x + Math.sin(lyaw) * lookDist + rx * sideLag * 0.55 * mode.side;
    const lz = phys.z + Math.cos(lyaw) * lookDist + rz * sideLag * 0.55 * mode.side;
    const ly = baseY + mode.lookUp + sn * 0.08 + cs.pitchKick;
    if (cs.snap) {
      cs.pos.set(px, py, pz); cs.look.set(lx, ly, lz);
      camSpring.x = px; camSpring.z = pz; camSpring.y = py; camSpring.vx = camSpring.vz = camSpring.vy = 0;
      cs.snap = false; cs.fov = mode.fov; cs.rollCam = 0;
    } else {

      const om = cs.mode === 0 ? 10.5 : 12.5;
      const zeta = 0.92;
      const k = om * om, c = 2 * zeta * om;
      camSpring.vx += (k * (px - camSpring.x) - c * camSpring.vx) * dt;
      camSpring.vz += (k * (pz - camSpring.z) - c * camSpring.vz) * dt;
      camSpring.vy += (k * 0.72 * (py - camSpring.y) - c * 0.85 * camSpring.vy) * dt;
      camSpring.x += camSpring.vx * dt; camSpring.z += camSpring.vz * dt; camSpring.y += camSpring.vy * dt;
      cs.pos.set(camSpring.x, camSpring.y, camSpring.z);
      const kl = 1 - Math.exp(-dt * 11.5), kly = 1 - Math.exp(-dt * 9.0);
      cs.look.x += (lx - cs.look.x) * kl; cs.look.z += (lz - cs.look.z) * kl;
      cs.look.y += (ly - cs.look.y) * kly;
    }

    cs.rollCam = lerp(cs.rollCam, clamp((phys.roll || 0) * 0.42 + beta * 0.035, -0.05, 0.05), 1 - Math.exp(-dt * 6));
    cs.fov = lerp(cs.fov, mode.fov + sn * mode.fovAdd + slideBlend * 4.4 + cs.fovKick, 1 - Math.exp(-dt * 3.0));
  }

  cs.shake = Math.max(0, cs.shake - dt * 2.4);
  const sh = cs.shake * cs.shake;
  const buzz = (0.0016 + 0.0052 * sn * sn) * (cs.mode === 2 ? 1.5 : 1.0);
  const ox = (Math.sin(tt * 61.3) + Math.sin(tt * 37.1)) * 0.045 * sh + Math.sin(tt * 74.0) * buzz;
  const oy = (Math.sin(tt * 53.7) + Math.sin(tt * 29.3)) * 0.05 * sh + Math.sin(tt * 91.0) * buzz * 1.15;
  cam.position.set(cs.pos.x + crx * ox * 0.55, cs.pos.y + oy, cs.pos.z + crz * ox * 0.55);
  cam.lookAt(cs.look.x + ox * 0.55, cs.look.y + oy * 0.8, cs.look.z);
  if (Math.abs(cs.rollCam) > 1e-4) cam.rotateZ(cs.rollCam);

  if (camShift) {
    camShift.t += Math.min(dt, 0.05);
    const s = clamp(camShift.t / camShift.dur, 0, 1);
    const e = s * s * s * (s * (s * 6 - 15) + 10);
    const yaw = phys.yaw, fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
    const dx = cs.pos.x - phys.x, dz = cs.pos.z - phys.z;
    let th1 = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz);
    if (th1 < 0) th1 += Math.PI * 2;
    if (th1 < Math.PI * 0.6) th1 = Math.PI;
    const r1 = Math.hypot(dx, dz), h1 = cs.pos.y - phys.roadY;
    const bump = Math.sin(Math.PI * e);
    const th = lerp(camShift.theta0, th1, e) + bump * 0.32;
    const rr = lerp(camShift.r0, r1, e) + bump * 0.65;
    const hh = lerp(camShift.h0, h1, e) + bump * 0.28;
    cam.position.set(
      phys.x + fx * Math.cos(th) * rr + rx * Math.sin(th) * rr,
      phys.roadY + hh,
      phys.z + fz * Math.cos(th) * rr + rz * Math.sin(th) * rr
    );
    const lx0 = phys.x + fx * 0.5 + rx * 0.85, lz0 = phys.z + fz * 0.5 + rz * 0.85, ly0 = phys.roadY + 0.56;
    cam.lookAt(lerp(lx0, cs.look.x, e), lerp(ly0, cs.look.y, e), lerp(lz0, cs.look.z, e));
    const roll = bump * 0.055;
    if (roll > 1e-4) cam.rotateZ(roll);
    cs.fov = lerp(camShift.fov0, cs.fov, e);
    if (s >= 1) { camShift = null; cs.snap = false; }
    cam.fov = cs.fov; cam.updateProjectionMatrix();
  }
  if (photoMode && cs.freeCam) {
    const c = cs.freeCam, cp = Math.cos(c.pitch);
    cam.position.set(c.px, c.py, c.pz);
    cam.lookAt(c.px + Math.sin(c.yaw) * cp * 12, c.py + Math.sin(c.pitch) * 12, c.pz + Math.cos(c.yaw) * cp * 12);
  }
  if (Math.abs(cam.fov - cs.fov) > 0.008) { cam.fov = cs.fov; cam.updateProjectionMatrix(); }

  const gu = stage.grade.uniforms;
  gu.uSpeed.value = photoMode ? 0 : clamp((speed - 12) / 42, 0, 1) * 0.8;
  gu.uTime.value = tt;
  if (dt > 0.0005 && !photoMode && !wasSnap) {
    cam.updateMatrixWorld();
    const me = cam.matrixWorld.elements;
    const cyaw = Math.atan2(-me[8], -me[10]);
    const cpitch = Math.asin(clamp(-me[9], -1, 1));
    if (cs._mbYaw !== undefined) {
      const dy = angDiff(cyaw, cs._mbYaw), dp = cpitch - cs._mbPitch;
      const vf = (cam.fov * Math.PI) / 180;
      const hf = 2 * Math.atan(Math.tan(vf * 0.5) * cam.aspect);
      let px = (dy / hf) * 0.85, py = -(dp / vf) * 0.85;
      const pm = Math.hypot(px, py);
      if (pm > 0.036) { px *= 0.036 / pm; py *= 0.036 / pm; }
      const k = Math.min(1, dt * 24);
      gu.uPan.value.x += (px - gu.uPan.value.x) * k;
      gu.uPan.value.y += (py - gu.uPan.value.y) * k;
    }
    cs._mbYaw = cyaw; cs._mbPitch = cpitch;
  } else {
    cs._mbYaw = undefined; cs._mbPitch = undefined;
    gu.uPan.value.set(0, 0);
  }
}
function heaveClamped() { return clamp(phys.heave || 0, -0.05, 0.05); }

const frameLog = [];
function frame(nowMs) {
  requestAnimationFrame(frame);
  if (!ready) return;
  pollGamepad();
  const now = nowMs / 1000;
  const frameGap = Math.max(0, now - lastTime) * 1000;
  let rawDt = now - lastTime; lastTime = now;
  if (!(rawDt > 0)) rawDt = 0.016;
  if (rawDt > 0.1) rawDt = 0.1;
  const dt = Math.min(rawDt, 0.05);

  if (garageOpen) {
    if (studio) { studio.update(dt); studio.render(); }
    return;
  }

  if (state === 'title') {
    renderTitle(dt);
    return;
  }
  const fT0 = performance.now();

  const paused = debugPaused || pausedGame || photoMode;
  const input = paused ? { throttle: 0, brake: 0, hand: 0, steer: 0 } : getInput();

  let simInput = input;
  if (camShift && !paused && !debugInput) {
    const k = camShift.t / camShift.dur;
    if (k < 0.8) simInput = { ...input, throttle: Math.max(input.throttle, 0.42 + 0.08 * Math.sin(k * Math.PI)) };
  }

  if (!paused) {
    acc += dt;
    const FIXED = 1 / 60;
    let steps = 0;
    while (acc >= FIXED && steps < 4) {
      phys.step(FIXED, simInput, world.road, phys.s);
      handleImpactEvents();
      acc -= FIXED; steps++;
    }
    if (acc > FIXED * 4) acc = 0;
    run.time += dt;
    scoreUpdate(dt);
    emitEffects(dt);
  }

  world.update(phys.s);
  updateCar(paused ? 0 : dt, simInput);
  smoke.floorY = phys.roadY + 0.03;
  smoke.update(paused ? 0 : dt);
  updatePhotoCamera(dt);
  updateCamera(photoMode ? 0 : (paused ? 0.0001 : dt));
  weather.update(paused ? 0 : dt, stage.camera, world.road, phys.s);
  world.updateBackdrop(stage.camera);
  stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
  syncReflection(paused ? 0 : dt);
  shared.uTime.value = performance.now() * 0.001;

  const t = phys.telemetry;
  const mult = 1 + Math.min(5, run.combo) * 0.12;
  ui.updateHud({
    rpm: phys.rpm, gear: phys.gear, kmh: Math.max(0, phys.reverse ? 0 : phys.vLong) * 3.6, time: run.time,
    score: run.score + run.chain * mult, best: bestScore, runFill: run.chain > 0.5 ? run.chainTimer / run.chainMax : 0,
    reverse: phys.reverse, throttle: simInput.throttle,
  });
  audio.update({
    rpm: phys.rpm, throttle: simInput.throttle, speed: phys.speed, brake: simInput.brake, car: activeCar,
    slip: Math.abs(t.beta) * 2.4 + Math.max(0, t.wheelSpin) * 0.5 + (t.hand > 0.1 && phys.speed > 2 ? 0.45 : 0),
    reverse: phys.reverse,
  }, dt);

  if (trail && !paused) {
    trail.carGain = carTrailGain(activeCar);
    trail.update(dt, {
      car: activeCar, road: world.road, s: phys.s, x: phys.x, z: phys.z, yaw: phys.yaw,
      speed: phys.speed, brake: t.brake || 0, hand: t.hand || 0,
    });
  }
  if (skid && !paused) {
    skid.update(dt, {
      car: activeCar, road: world.road, s: phys.s, x: phys.x, z: phys.z, yaw: phys.yaw,
      speed: phys.speed, vLat: phys.vLat || 0, wheelSpin: t.wheelSpin || 0,
      brake: t.brake || 0, hand: t.hand || 0, throttle: t.throttle || 0,
    });
  }
  stage.render(dt);
  frameLog.push({ gap: +frameGap.toFixed(1), cpu: +(performance.now() - fT0).toFixed(1) });
  if (frameLog.length > 60) frameLog.shift();

  fpsEMA = lerp(fpsEMA, rawDt * 1000, 0.04);
  activeSeconds += rawDt;
  qualityTimer += rawDt;
  if (state === 'playing' && !paused && autoQuality && qualityTimer > 1.0 && activeSeconds > 1.0) {
    qualityTimer = 0;
    const maxSteps = qualityPreset === 2 ? 3 : 2;
    if (fpsEMA > 18.6 && qLevel < maxSteps) {
      qLevel++;
      applyQualityLevel();
      ui.toast(`AUTO QUALITY · ${PRESET_NAMES[effTier()]} · ${Math.round(stage.pixelRatio * 100)}%`, false, 1.15);
    }
  }
  frameCounter++;
}

function applyQualityLevel() {
  const dpr = window.devicePixelRatio || 1;
  const tier = effTier();
  let pr;
  if (tier === 2) pr = Math.min(dpr, 1.35);
  else if (tier === 1) pr = Math.min(dpr, 1);
  else pr = Math.min(dpr, 1) * (qLevel > PRESET_TIER[qualityPreset] ? 0.72 : 0.85);
  stage.setPixelRatio(pr);
  stage.setQuality(tier);
  if (stage.probe) {
    stage.probe.enabled = tier >= 1;
    if (stage.probe.enabled) stage.probe.timer = 1e9;
  }
  if (phys) syncReflection(0);
  syncQualityUi();
}

function syncQualityUi() {
  document.querySelectorAll('.q-chip').forEach((b) => {
    const on = (parseInt(b.dataset.q, 10) || 0) === qualityPreset;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  document.querySelectorAll('.auto-quality-toggle').forEach((b) => {
    b.textContent = `AUTO ${autoQuality ? 'ON' : 'OFF'} · ${PRESET_NAMES[effTier()]}`;
    b.classList.toggle('off', !autoQuality);
    b.setAttribute('aria-pressed', autoQuality ? 'true' : 'false');
    b.title = 'Step down when frame time exceeds 18.6 ms';
  });
}

function camYawSnap() {
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0;
  camShift = null;
}

const api = {
  ready: false,
  version: '2.0',
  get state() { return state; },
  get seed() { return run.seed; },
  get physics() { return phys; },
  get world() { return world; },
  get camera() { return stage.camera; },
  get renderer() { return stage.renderer; },
  get car() { return car; },
  get cars() { return cars; },
  get activeCar() { return activeCar; },
  get mode() { return activeMode; },
  get best() { return bestScore; },
  get gamepad() { return padState; },
  setMode: (id) => applyMode(id),
  setCar,
  get audio() { return audio; },
  get scene() { return stage.scene; },
  get ui() { return ui; },
  start: startRun,
  restart: restartRun,
  reset: resetToCheckpoint,
  photoMode: togglePhotoMode,
  newRun: (seed) => newRun(seed),
  teleport(s, d = 0, headingOffset = 0, speed = 0) {
    if (!ready) return;
    const f = world.road.frameAt(s, {});
    phys.resetOnRoad(f, d);
    phys.yaw = f.h + headingOffset;
    phys.vx = Math.sin(phys.yaw) * speed; phys.vz = Math.cos(phys.yaw) * speed;
    phys.s = s; phys.d = d;
    camYawSnap();
    if (trail) trail.clear();
    if (skid) skid.clear();

    world.update(s);
    acc = 0;
  },
  setQuality(q) {
    qualityPreset = clamp(Math.round(+q || 0), 0, 2);
    qLevel = 0; qualityTimer = 0; activeSeconds = 0;
    applyQualityLevel();
    try { localStorage.setItem('tougeQuality', String(qualityPreset)); } catch (e) {}
  },
  getQuality() { return { preset: qualityPreset, name: PRESET_NAMES[qualityPreset], tier: effTier(), auto: autoQuality }; },
  debug: {
    keys,
    get pad() { return padState; },
    get uiSfx() { return uiSfx; },
    drive(inp) { debugInput = inp; },
    release() { debugInput = null; },
    pause(v) { debugPaused = !!v; },
    setPause(v) { setPaused(!!v); },
    quitToTitle() { quitToTitle(); },
    openGarage(v) { toggleGarage(v === undefined ? true : !!v); },
    setView(yaw, pitch, zoom) { if (studio) studio.setView(yaw, pitch, zoom); },
    setBurn(v) { if (trail) trail.gain = Math.max(0, +v || 0); },
    setCarGain(id, v) { if (!(id in TRAIL_DEFAULT)) return; trailGainOverride[id] = Math.max(0, +v || 0); if (trail && activeCar === id) trail.carGain = trailGainOverride[id]; },
    setRefl(v) { reflMul = +v || 0; },
    camera(m) { camState.mode = clamp(m, 0, 2); camState.snap = true; },
    setCar(id) { setCar(id); },
    setMode(id) { applyMode(id); },
    freeCam(o) { camState.freeCam = o || null; },
    get run() { return run; },
    get stage() { return stage; },
    get camState() { return camState; },
    get audioObj() { return audio; },
    get smoke() { return smoke; },
    get trail() { return trail; },
    get weatherObj() { return weather; },
    get input() { return debugInput; },
    get frameLog() { return frameLog; },
    get studio() { return studio; },
    get pausedGame() { return pausedGame; },
    get camShift() { return camShift; },
    get titleTime() { return titleTime; },
    setTitleTime(v) { titleTime = +v || 0; },
    setAutoQuality(v) { setAutoQualityEnabled(v); },
    get quality() { return qLevel; },
    get preset() { return qualityPreset; },
    get tier() { return effTier(); },
    stats() {
      return {
        fps: +(1000 / Math.max(0.01, fpsEMA)).toFixed(1), ms: +fpsEMA.toFixed(1),
        calls: stage.renderer.info.render.calls, tris: stage.renderer.info.render.triangles,
        chunks: world.chunks.size, queue: world.queue.length, qLevel, preset: qualityPreset, presetName: PRESET_NAMES[qualityPreset], tier: effTier(), pixelRatio: stage.pixelRatio,
        tiles: world.tiles ? world.tiles.size : 0, farQ: world._farQueue ? world._farQueue.length : 0,
        buildMs: Math.round(world.buildMs), tileMs: Math.round(world._tileMs || 0), builds: world.buildCount,
        state, paused: garageOpen || pausedGame || debugPaused || photoMode, photoMode, pauseMenu: pausedGame, garage: garageOpen,
        car: activeCar, mode: activeMode, camShift: !!camShift,
        trail: trail ? +(trail.gain * trail.carGain).toFixed(2) : 0,
        trailPts: trail ? trail.pts[0].length : 0, trailI: trail ? +trail.intensity.toFixed(2) : 0,
        refl: `${stage.reflection.w}x${stage.reflection.h}@${stage.reflection.every} ${stage.reflection.lastMs.toFixed(1)}ms`,
        probe: `${stage.probe.lastMs.toFixed(1)}ms x${stage.probe.updates}`,
      };
    },
    snapshot() {
      const t = phys.telemetry;
      return {
        s: phys.s, d: phys.d, x: phys.x, y: phys.roadY, z: phys.z, yaw: phys.yaw, speed: phys.speed,
        vLong: phys.vLong, vLat: phys.vLat, beta: t.beta, rpm: phys.rpm, gear: phys.gear,
        drifting: t.drifting, sliding: t.sliding, wheelSpin: t.wheelSpin, steer: phys.steer,
        score: run.score, chain: run.chain, time: run.time, chainTimer: run.chainTimer, seed: run.seed,
      };
    },
  },
};
window.Touge = api;
window.__touge = api.debug;

boot().catch((e) => {
  console.error('BOOT FAILED', e);
  const s = document.getElementById('loadStatus');
  if (s) s.textContent = 'BOOT FAILED: ' + (e && e.message ? e.message : e);
});
