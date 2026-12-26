import * as THREE from 'three';
import { StageRenderer, FOG_COLOR, FOG_DENSITY } from './render.js';
import { WorldStreamer, loadPropAssets, makeWorldKit, START_S, AHEAD, CHUNK } from './world.js';
import { loadCar, updateCarVisual } from './car.js';
import { loadR34, updateR34Visual } from './r34.js';
import { CarPhysics } from './physics.js';
import { Weather } from './weather.js';
import { SmokeSystem } from './smoke.js';
import { TailTrail } from './trails.js';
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

let ready = false;
let state = 'title';
let garageOpen = false;
let debugPaused = false;
let pausedGame = false;
let studio = null;
let camShift = null;          // front-hero → chase camera glide started by START DESCENT
let titleTime = 0;
let world, weather, smoke, trail, car, cars, activeCar, audio, phys;
let debugInput = null;
let activeMode = 'pine';
const camLoc = {};

const IDLE_INPUT = { throttle: 0, brake: 0, hand: 0, steer: 0 };

const keys = Object.create(null);

const CAMS = [
  { back: 5.45, height: 1.98, look: 5.0, lookUp: 0.86, fov: 59, side: 1.15, fovAdd: 9 },
  { back: 4.85, height: 1.52, look: 4.0, lookUp: 0.78, fov: 62, side: 0.8, fovAdd: 9 },
  { bumper: true, fov: 64, fovAdd: 8 },
];
const camState = {
  mode: 0, pos: new THREE.Vector3(0, 3, -8), look: new THREE.Vector3(0, 1, 0),
  camYaw: 0, fov: 57, shake: 0, snap: true, fovKick: 0, pitchKick: 0, rollCam: 0, buzz: 0,
};
const camSpring = { x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0 };

function angDiff(a, b) { return Math.atan2(Math.sin(a - b), Math.cos(a - b)); }

// ------------------------------------------------------------------ live hero camera (loading / title)
// Front three-quarter orbit around the parked car: the loading screen and title are the real game
// scene — rain, petals, mist, wet-road reflections and the tail lamps all live — viewed from ahead
// of the bonnet. Picking a biome on the title rebuilds the world behind this camera.
const HERO = { theta: 0.63, radius: 7.05, height: 1.42, lookAhead: 0.35, lookSide: 0.95, lookUp: 0.62, fov: 38 };
const _hcam = { px: 0, py: 0, pz: 0, lx: 0, ly: 0, lz: 0, fov: HERO.fov };
function heroPose(t, out) {
  const yaw = phys.yaw;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = -Math.cos(yaw), rz = Math.sin(yaw);      // car's right-hand side
  const base = phys.roadY;
  // slow live orbit: breathing distance and a gentle sway either side of the front-right quarter
  const wide = car && car.kind === 'r34' ? 1 : 0;
  const theta = HERO.theta + Math.sin(t * 0.23) * 0.14 + Math.sin(t * 0.11 + 1.2) * 0.05;
  const radius = HERO.radius + wide * 0.5 + Math.sin(t * 0.17 + 0.4) * 0.22;
  const height = HERO.height + wide * 0.06 + Math.sin(t * 0.29) * 0.045;
  const ahead = Math.cos(theta) * radius, side = Math.sin(theta) * radius;
  out.px = phys.x + fx * ahead + rx * side;
  out.pz = phys.z + fz * ahead + rz * side;
  out.py = base + height;
  // aim past the right flank so the car sits right of centre, clear of the title copy
  const ls = HERO.lookSide + wide * 0.08;
  out.lx = phys.x + fx * HERO.lookAhead + rx * ls;
  out.lz = phys.z + fz * HERO.lookAhead + rz * ls;
  out.ly = base + HERO.lookUp;
  out.fov = HERO.fov;
  return out;
}
function applyHeroCamera(t) {
  const hp = heroPose(t, _hcam), cam = stage.camera;
  cam.position.set(hp.px, hp.py, hp.pz);
  cam.lookAt(hp.lx, hp.ly, hp.lz);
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
  const gu = stage.grade.uniforms; gu.uSpeed.value = 0; gu.uTime.value = shared.uTime.value;
  const blur = gu.uFlash; blur.value = Math.max(0, blur.value - dt * 2.6);
  // let any trail left over from the run fade out on the tarmac behind the title car
  if (trail) trail.update(dt, null);
  stage.render(dt);
}
function startHeroCamShift() {
  // remember where the title orbit is right now; updateCamera() will swing round the flank from here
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
  wasDrifting: false, topSpeed: 0, banked: 0, smokeAcc: 0, drifts: 0, seedLabel: '',
};

// ------------------------------------------------------------------ boot
async function boot() {
  ui.showScreen('loadingScreen', true);
  ui.setLoading('LOADING THE PASS');
  const manager = new THREE.LoadingManager();
  let loadedResolve = null;
  let loadedFired = false;
  const allLoaded = new Promise((res) => { loadedResolve = res; });
  manager.onLoad = () => { loadedFired = true; if (loadedResolve) loadedResolve(); };
  manager.onProgress = (url, loaded, total) => {
    const pct = total > 0 ? Math.round((loaded / total) * 100) : 0;
    if (pct > 0) ui.setLoading(`LOADING THE PASS  ·  ${Math.min(99, pct)}%`);
  };
  manager.onError = (url) => console.warn('asset failed:', url);

  const bootT0 = performance.now();
  const bootLog = (window.__bootLog = {});
  const [env, assets, carAsset, r34Asset] = await Promise.all([
    stage.loadEnvironment(SKY_URL, manager),
    loadPropAssets(manager),
    loadCar(manager),
    loadR34(manager),
  ]);
  bootLog.models = Math.round(performance.now() - bootT0);
  ui.setLoading('PLANTING THE PINES');
  const kit = makeWorldKit(manager, assets);
  bootLog.kit = Math.round(performance.now() - bootT0);
  if (!loadedFired) await Promise.race([allLoaded, new Promise((r) => setTimeout(r, 9000))]);
  bootLog.textures = Math.round(performance.now() - bootT0);

  const scene = stage.scene;
  world = new WorldStreamer(scene, kit, assets);
  weather = new Weather(scene);
  smoke = new SmokeSystem(scene, FOG_COLOR, FOG_DENSITY);
  trail = new TailTrail(scene);
  cars = { ae86: carAsset, r34: r34Asset };
  scene.add(carAsset.root, r34Asset.root);
  audio = new GameAudio();
  phys = new CarPhysics();
  let savedCar = 'ae86';
  try { savedCar = localStorage.getItem('tougeCar') || 'ae86'; } catch (e) {}
  setCar(cars[savedCar] ? savedCar : 'ae86');

  const qs = new URLSearchParams(location.search);
  const seedParam = qs.get('seed');
  const initialSeed = seedParam !== null && seedParam !== '' ? (parseInt(seedParam, 10) >>> 0) : ((Math.random() * 0xffffffff) >>> 0);
  // scenery mode: ?mode=first, then the last choice saved in this browser, else the rainy pines
  let savedMode = 'pine';
  try { savedMode = localStorage.getItem('tougeMode') || 'pine'; } catch (e) {}
  const modeParam = (qs.get('mode') || '').toLowerCase();
  const initialMode = MODES[modeParam] ? modeParam : (MODES[savedMode] ? savedMode : 'pine');
  buildModeButtons();
  world.setMode(initialMode);             // picks the tree species & backdrop before the first chunks build
  // prepare the first run so START DESCENT is instantaneous
  newRun(initialSeed);
  applyMode(initialMode, { rebuild: false, silent: true });
  applyHeroCamera(0);
  wireUi();
  setupReflections();
  studio = new CarStudio(stage.renderer, stage.scene, stage.renderer.domElement);
  ui.setStudioSpecs(activeCar, SPECS[activeCar]);
  bootLog.world = Math.round(performance.now() - bootT0);
  ui.setLoading('WARMING THE ENGINE');
  await warmupRender();
  stage.updateProbe(stage.scene, phys.x, phys.roadY + 1.15, phys.z);
  stage.probe.timer = 0;
  applyHeroCamera(0);
  // compile the white-studio programme once while the loading screen is up, so the garage opens instantly
  try {
    studio.show(cars[activeCar]); studio.render();
    studio.hide();
    if (cars[activeCar]) cars[activeCar].root.visible = true;
  } catch (e) { console.warn('studio warm', e); try { studio.hide(); } catch (e2) {} }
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
  const audioStatus = document.getElementById('garageAudioStatus');
  if (audioStatus) audioStatus.textContent = 'Synth engine, wind and tyres.';
  ready = true;
  api.ready = true;
  window.TOUGE_READY = true;
  state = 'title';
  lastTime = performance.now() / 1000;
  requestAnimationFrame(frame);
}

async function warmupRender() {
  // Warm only the programs the active quality tier will actually draw on the grid, and do it
  // without freezing the loading screen: every material is queued into ANGLE's parallel shader
  // compiler, then we poll KHR_parallel_shader_compile for progress instead of blocking on the
  // first draw. Passing the composer's render target makes three generate the linear-output /
  // no-tone-map variants the post chain really uses (compiling against the screen used to create
  // a whole second, unused set of sRGB + ACES programs).
  const tw = performance.now();
  const wlog = (window.__warmLog = []);
  const mark = (k) => wlog.push([k, Math.round(performance.now() - tw), stage.renderer.info.programs.length]);
  const r = stage.renderer;
  const detached = [];
  const detach = (o, par) => { if (o && par) { par.remove(o); detached.push([par, o]); } };
  try {
    // the loading screen already shows the live scene from ahead of the bonnet
    applyHeroCamera(0);
    world.updateLOD(phys.s, true);
    // temporarily drop every invisible subtree (hidden cars, inactive LOD tiers, other modes'
    // backdrop, dormant particle emitters): three's compile() walks invisible objects too
    const hidden = [];
    stage.scene.traverse((o) => {
      if (o.parent && o.visible === false && o.name !== 'sun.target') hidden.push([o.parent, o]);
      if (o.isLight && o.castShadow) stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    });
    stage.scene.updateMatrixWorld(true);
    // collect only top-most hidden roots
    const skip = new Set();
    for (const [par, o] of hidden) { if (skip.has(o)) continue; detach(o, par); o.traverse((c) => skip.add(c)); }
    stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
    weather.update(0.008, stage.camera, world.road, phys.s);
    stage.scene.updateMatrixWorld(true);
    mark('setup');
    if (!stage.composer) stage._buildComposer();
    r.setRenderTarget(stage.composer.readBuffer);
    const mats = r.compile(stage.scene, stage.camera);
    const total = Math.max(1, mats.size);
    let polled = false;
    while (mats.size) {
      for (const m of [...mats]) {
        const pr = r.properties.get(m).currentProgram;
        if (!pr || !pr.program) { mats.delete(m); continue; }
        let ok = false;
        try { ok = pr.isReady(); } catch (e) { ok = true; }
        if (ok) mats.delete(m);
      }
      if (!polled) { polled = true; mark('queued'); wlog[wlog.length - 1].push(total); }
      if (mats.size) {
        ui.setLoading(`WARMING THE ENGINE  ·  ${Math.round(((total - mats.size) / total) * 100)}%`);
        await new Promise((res) => setTimeout(res, 16));
      }
    }
    r.setRenderTarget(null);
    mark('linked');
    ui.setLoading('LIGHTING THE PIT LANE');
    applyHeroCamera(0);
    stage.render(0.016);
    // first real frame is live: fade the static artwork away and let the mountain show through
    document.body.classList.add('hero-live');
    mark('render1');
    applyHeroCamera(0.4);
    stage.render(0.016);
    mark('render2');
  } catch (e) { console.warn('warmup', e); try { r.setRenderTarget(null); } catch (e2) {} }
  for (const [p, o] of detached) p.add(o);
  world.updateLOD(phys.s, true);
  stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
  applyHeroCamera(0);
}
let warmActive = null;
function queueWarmup() {
  // a title-screen mode click rebuilds the world with different visible materials: warm them
  // before START is pressed. Chain requests so rapid mode clicks never overlap.
  const prev = warmActive || Promise.resolve();
  const p = prev.then(() => (state === 'title' && ready ? warmupRender() : null)).finally(() => { if (warmActive === p) warmActive = null; });
  warmActive = p;
  return p;
}

// ------------------------------------------------------------------ reflections (planar road mirror + car probe)
function applyProbeToCars(tex) {
  // Swap the car materials' environment from the misty HDRI to the live cube probe captured around
  // the car. Done before warm-up so the smaller CubeUV layout compiles once and never recompiles.
  for (const id of ['ae86', 'r34']) {
    const c = cars[id]; if (!c) continue;
    c.root.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (m && m.isMeshStandardMaterial && !m.userData.probeApplied) {
          m.userData.probeApplied = true;
          m.userData.baseEnvIntensity = m.envMapIntensity;
          m.envMap = tex;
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
    if (car && car.blob) car.blob.visible = !on;
  };
  const P = stage.probe;
  const tex = stage.initProbe();
  if (tex) applyProbeToCars(tex);
  P.enabled = qLevel < 2;
  P.hide = [cars.ae86.root, cars.r34.root, weather.group, smoke.mesh, smoke.sparkPoints, trail.mesh];
  P.onHide = (on) => world.setProbePass(on);
  syncReflection(0);
}

let reflMul = 1;
function syncReflection(dt) {
  const R = stage.reflection, P = stage.probe;
  R.planeY = phys.roadY + 0.028; R.ox = phys.x; R.oz = phys.z;
  R.strength = (MODES[activeMode].refl ?? 1.0) * reflMul;
  R.enabled = reflMul > 0;
  shared.uReflParams.value.x = R.strength;
  if (P.enabled && P.ready) {
    P.timer += dt;
    const interval = qLevel === 0 ? 0.9 : 1.9;
    const reach = qLevel === 0 ? 14 : 24;
    const moved = Math.hypot(phys.x - P.lastX, phys.z - P.lastZ);
    if (P.timer >= interval || moved > reach) {
      if (stage.updateProbe(stage.scene, phys.x, phys.roadY + 1.15, phys.z)) P.timer = 0;
    }
  }
}

// ------------------------------------------------------------------ scenery modes
function buildModeButtons() {
  for (const boxId of ['modeSelect', 'pauseModes']) {
    const box = document.getElementById(boxId);
    if (!box) continue;
    box.innerHTML = '';
    for (const id of MODE_ORDER) {
      const m = MODES[id];
      const b = document.createElement('button');
      b.className = 'mode-btn' + (id === activeMode ? ' is-active' : '');
      b.dataset.mode = id;
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', id === activeMode ? 'true' : 'false');
      b.title = m.desc;
      b.innerHTML = `<span class="mode-num">${m.num}</span><span class="mode-name">${m.name}</span><span class="mode-desc">${m.short}</span>`;
      b.addEventListener('click', () => { applyMode(id); b.blur(); });
      box.appendChild(b);
    }
  }
}

function syncModeUi() {
  const m = MODES[activeMode];
  for (const b of document.querySelectorAll('.mode-btn')) {
    const on = b.dataset.mode === activeMode;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  }
  const kick = document.querySelector('#startScreen .kicker');
  if (kick) kick.innerHTML = `<i></i> ${m.kicker}`;
  const sub = document.getElementById('startSub');
  if (sub) sub.textContent = m.sub;
  const foot = document.querySelector('#startScreen .start-footer .meta');
  if (foot) foot.innerHTML = `<span class="accent">FUJI TOUGE</span> &nbsp; / &nbsp; ${m.short}`;
  const pm = document.getElementById('pauseModeName');
  if (pm) pm.textContent = `${m.name} · ${m.short}`;
  const pose = document.getElementById('pauseModeSub');
  if (pose) pose.textContent = m.desc;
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
  // the title and loading screens render the live scene, so a biome click switches the view
  // immediately; the header copy follows the mode straight away as well.
  if (changed && state !== 'title' && !opts.silent && ui) ui.toast(`${m.name} · ${m.short}`, true, 1.6);
}

// ------------------------------------------------------------------ run control
function newRun(seed) {
  run.seed = (seed >>> 0) || 1;
  run.seedLabel = run.seed.toString(16).toUpperCase().padStart(8, '0');
  run.time = 0; run.score = 0; run.chain = 0; run.chainTimer = 0; run.combo = 0; run.comboTimer = 0;
  run.wasDrifting = false; run.topSpeed = 0; run.banked = 0; run.smokeAcc = 0; run.drifts = 0;
  world.setSeed(run.seed, START_S);
  const f = world.road.frameAt(START_S, {});
  phys.resetOnRoad(f, 1.55);
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0; camState.fov = CAMS[camState.mode].fov;
  camState.fovKick = 0; camState.rollCam = 0; camState._wasShifting = false;
  if (smoke) smoke.clear();
  if (trail) trail.clear();
  if (ui) {
    ui._last.score = ''; ui._last.time = ''; ui._last.runFill = -1; ui._last.rpm = ''; ui._last.speed = ''; ui._last.gear = '';
    ui.updateHud({ rpm: phys.rpm, gear: phys.gear, kmh: 0, time: 0, score: 0, runFill: 0, reverse: false, throttle: 0 });
  }
}

function startRun() {
  if (state === 'playing') return;
  audio.start();
  if (warmActive) { const p = warmActive; p.then(() => { if (warmActive === p) warmActive = null; startRun(); }); return; }
  if (state !== 'title') return;
  if (garageOpen) toggleGarage(false);
  if (pausedGame) setPaused(false);
  // capture the live front-orbit and let the camera sweep round the flank into the chase seat
  startHeroCamShift();
  ui.setTitleMode(false);
  ui.showScreen('startScreen', false);
  ui.showScreen('resultsScreen', false);
  ui.showHud(true);
  state = 'playing';
  syncAudioMute();
  acc = 0; lastTime = performance.now() / 1000; fpsEMA = 16.7; qualityTimer = 0; activeSeconds = 0;
  const mm = MODES[activeMode].message;
  ui.showMessage(mm[0], `DESCENT ${run.seedLabel}  ·  ${mm[1]}`, '', 2.3);
}

// ------------------------------------------------------------------ pause menu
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
function quitToTitle() {
  if (!ready) return;
  if (garageOpen) toggleGarage(false);
  pausedGame = false;
  document.body.classList.remove('is-paused');
  ui.showScreen('pauseScreen', false);
  ui.showScreen('resultsScreen', false);
  hideResults();
  state = 'title';
  newRun(run.seed);
  camShift = null; titleTime = 0;
  ui.setTitleMode(true);
  ui.showHud(false);
  ui.showScreen('startScreen', true);
  applyHeroCamera(0);
  syncAudioMute();
  lastTime = performance.now() / 1000;
}
function hideResults() {
  if (resultsTimer) { clearTimeout(resultsTimer); resultsTimer = null; }
}
let resultsTimer = null;

function restartRun() {
  audio.start();
  if (pausedGame) setPaused(false);
  if (garageOpen) toggleGarage(false);
  newRun((Math.random() * 0xffffffff) >>> 0);
  ui.showScreen('resultsScreen', false);
  ui.showScreen('pauseScreen', false);
  ui.showHud(true);
  state = 'playing';
  syncAudioMute();
  if (camShift) camShift = null;
  camState.snap = true;
  acc = 0; lastTime = performance.now() / 1000; fpsEMA = 16.7; qualityTimer = 0; activeSeconds = 0;
  ui.showMessage('NEW DESCENT', `DESCENT ${run.seedLabel}  ·  ${MODES[activeMode].short}`, '', 2.0);
}

function resetToCheckpoint() {
  if (state !== 'playing' || !ready || pausedGame) return;
  const s = clamp(phys.s, START_S - 16, phys.s + 0.01);
  const f = world.road.frameAt(s, {});
  phys.resetOnRoad(f, 0);
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0;
  if (run.chain > 20) run.banked = run.banked, run.chain = 0;
  run.chain = 0; run.chainTimer = 0; run.combo = 0; run.wasDrifting = false;
  acc = 0;
  ui.toast('RETURNED TO THE ROAD', true, 1.5);
}

// ------------------------------------------------------------------ input
function getInput() {
  if (debugInput) {
    return {
      throttle: clamp(debugInput.throttle || 0, 0, 1), brake: clamp(debugInput.brake || 0, 0, 1),
      hand: clamp(debugInput.hand || 0, 0, 1), steer: clamp(debugInput.steer || 0, -1, 1),
    };
  }
  const up = keys.KeyW || keys.ArrowUp, down = keys.KeyS || keys.ArrowDown;
  const left = keys.KeyA || keys.ArrowLeft, right = keys.KeyD || keys.ArrowRight;
  return { throttle: up ? 1 : 0, brake: down ? 1 : 0, hand: keys.Space ? 1 : 0, steer: (right ? 1 : 0) - (left ? 1 : 0) };
}

function isTypingTarget(t) {
  if (!t) return false;
  const tag = t.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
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
    if (garageOpen) { toggleGarage(false); return; }
    if (pausedGame) { setPaused(false); return; }
    if (state === 'playing') { setPaused(true); return; }
    return;
  }
  if (e.code === 'KeyP') {
    if (garageOpen || state !== 'playing') return;
    setPaused(!pausedGame);
    return;
  }
  if (state !== 'playing' || pausedGame) return;
  if (e.code === 'KeyR') { resetToCheckpoint(); return; }
  if (e.code === 'KeyC') {
    camState.mode = (camState.mode + 1) % CAMS.length;
    camState.snap = true;
    ui.toast(['CHASE CAM', 'LOW CHASE CAM', 'BUMPER CAM'][camState.mode], false, 1.1);
    return;
  }
  if (e.code === 'KeyM') { toggleMute(); return; }
  if (e.code === 'KeyG') { toggleGarage(); return; }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// ------------------------------------------------------------------ garage / audio wiring
const CAR_BLURB = {
  ae86: () => {
    return '1985 <b>Sprinter Trueno AE86</b> · panda livery, welded diff.';
  },
  r34: () => {
    return '2001 <b>Skyline GT-R R34</b> · Bayside Blue. Model &amp; maps: Diffusion Studio (MIT).';
  },
};
// per-car strength of the tail-lamp light trail (the AE86's red lamps leave the strongest smear)
const TRAIL_DEFAULT = { ae86: 1.0, r34: 0.55 };
const trailGainOverride = {};
function carTrailGain(id) {
  const g = trailGainOverride[id];
  return typeof g === 'number' ? g : (TRAIL_DEFAULT[id] ?? 0.75);
}
function setCar(id) {
  if (!cars || !cars[id]) return;
  activeCar = id;
  car = cars[id];
  if (phys) phys.setProfile(id);
  for (const k in cars) {
    const on = k === id;
    cars[k].root.visible = on;
    if (on) {
      cars[k].steerVis = 0; cars[k].wheelSpin = 0; cars[k].rearSpin = 0;
      cars[k].rollS = 0; cars[k].pitchS = 0;
    }
  }
  if (studio && garageOpen) studio.switchCar(car);
  if (trail) { trail.setCar(id); trail.carGain = carTrailGain(id); }
  const ae = document.getElementById('carAe86Btn'), r34 = document.getElementById('carR34Btn');
  if (ae) ae.classList.toggle('on', id === 'ae86');
  if (r34) r34.classList.toggle('on', id === 'r34');
  document.body.classList.toggle('car-r34', id === 'r34');
  const st = document.getElementById('garageCarStatus');
  if (st) st.innerHTML = CAR_BLURB[id]();
  if (ui && ui.setStudioSpecs && SPECS[id]) ui.setStudioSpecs(id, SPECS[id]);
  camState.snap = true;
  if (stage.probe && stage.probe.ready) stage.probe.timer = 1e9;
  try { localStorage.setItem('tougeCar', id); } catch (e) {}
}
let muted = false;
function syncAudioMute() {
  // the engine mix is silent on the title, while paused and while the studio is open;
  // the user's own mute toggle sits on top of all of that.
  const silent = muted || garageOpen || pausedGame || state === 'title';
  if (audio) audio.setMuted(silent);
  const label = muted ? 'UNMUTE AUDIO' : 'MUTE AUDIO';
  const b = document.getElementById('garageMuteBtn'); if (b) b.textContent = muted ? 'AUDIO MUTED · UNMUTE' : label;
  const pm = document.getElementById('pauseMuteBtn'); if (pm) pm.textContent = muted ? 'AUDIO OFF' : 'AUDIO ON';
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
  // the studio showcases the car: never open it while the results card is up
  if (on) ui.showScreen('resultsScreen', false);
  garageOpen = on;
  document.body.classList.toggle('garage-open', on);
  ui.openGarage(on);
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
  on('restartBtn', 'click', () => restartRun());
  on('resetBtn', 'click', () => resetToCheckpoint());
  on('pauseResumeBtn', 'click', () => setPaused(false));
  on('pauseGarageBtn', 'click', () => { if (pausedGame) toggleGarage(true); });
  on('pauseRestartBtn', 'click', () => restartRun());
  on('pauseQuitBtn', 'click', () => quitToTitle());
  on('pauseMuteBtn', 'click', () => toggleMute());
  on('garageResetBtn', 'click', () => { toggleGarage(false); resetToCheckpoint(); });
  on('garageClose', 'click', () => toggleGarage(false));
  on('garageShade', 'click', () => toggleGarage(false));
  on('garageMuteBtn', 'click', () => toggleMute());
  on('carAe86Btn', 'click', () => { setCar('ae86'); ui.toast('AE86 PANDA SELECTED', true, 1.1); });
  on('carR34Btn', 'click', () => { setCar('r34'); ui.toast('SKYLINE GT-R R34 SELECTED', true, 1.1); });
  on('carResetBtn', 'click', () => { setCar('ae86'); ui.toast('AE86 PANDA SELECTED', true, 1.1); });
  on('carFileBtn', 'click', () => document.getElementById('carFileInput')?.click());
  on('carFileInput', 'change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) ui.toast('CUSTOM RIG IMPORT IS DISABLED IN THIS BUILD', false, 2.2);
    e.target.value = '';
  });

  // ---- audio
  on('audioFileBtn', 'click', () => document.getElementById('audioFileInput')?.click());
  on('audioFileInput', 'change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    audio.start(); audio.loadMusicFile(f);
    document.getElementById('garageAudioStatus').textContent = `Now playing: ${f.name}`;
    ui.toast('SOUNDTRACK LOADED', true);
    e.target.value = '';
  });
  on('audioUrlBtn', 'click', () => {
    const inp = document.getElementById('audioUrlInput');
    const url = inp && inp.value.trim();
    if (!url) { ui.toast('PASTE AN AUDIO URL FIRST'); return; }
    audio.start();
    audio.onMusicError = (m) => ui.toast(m.toUpperCase());
    audio.loadMusicUrl(url);
    document.getElementById('garageAudioStatus').textContent = `Streaming: ${url}`;
    ui.toast('STREAMING SOUNDTRACK', true);
  });
  on('audioSynthBtn', 'click', () => {
    audio.start();
    audio.stopMusic();
    ui.toast('SYNTH ENGINE ONLY', true);
    document.getElementById('garageAudioStatus').textContent = 'Synth engine, wind and tyres.';
  });
  on('musicPlayBtn', 'click', () => { audio.start(); audio.playMusic(); });
  on('musicPauseBtn', 'click', () => audio.pauseMusic());
  on('volumeSlider', 'input', (e) => {
    const v = parseFloat(e.target.value) || 0;
    audio.setVolume(v);
    document.getElementById('volumeValue').textContent = Math.round(v * 100) + '%';
  });
  on('synthToggle', 'change', (e) => audio.setSynth(e.target.checked));
  on('resultsGarageBtn', 'click', () => { ui.showScreen('resultsScreen', false); toggleGarage(true); });

  // drag & drop audio files
  const drop = document.getElementById('dropOverlay');
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => { e.preventDefault(); dragDepth++; if (drop) drop.classList.add('active'); });
  window.addEventListener('dragover', (e) => { e.preventDefault(); });
  window.addEventListener('dragleave', (e) => { dragDepth = Math.max(0, dragDepth - 1); if (dragDepth === 0 && drop) drop.classList.remove('active'); });
  window.addEventListener('drop', (e) => {
    e.preventDefault(); dragDepth = 0; if (drop) drop.classList.remove('active');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!file) return;
    if (/^audio\//.test(file.type) || /\.(mp3|ogg|wav|m4a|flac)$/i.test(file.name)) {
      audio.start(); audio.loadMusicFile(file);
      document.getElementById('garageAudioStatus').textContent = `Now playing: ${file.name}`;
      ui.toast('SOUNDTRACK LOADED', true);
    } else {
      ui.toast('DROP AN AUDIO FILE (.MP3 / .OGG / .WAV)', false, 2.2);
    }
  });
  // keep keyboard focus on the game after button clicks
  document.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { if (b.id !== 'carFileBtn' && b.id !== 'audioFileBtn') b.blur(); }));
}

// ------------------------------------------------------------------ per-frame logic
let lastTime = performance.now() / 1000;
let acc = 0;
let fpsEMA = 16.7;
let qualityTimer = 0;
let qLevel = 0;       // 0 = full, 1 = reduced, 2 = low
let autoQuality = true;
let activeSeconds = 0;
let frameCounter = 0;

function handleImpactEvents() {
  for (const ev of phys.events) {
    if (ev.type !== 'impact') continue;
    const s = ev.strength;
    camState.shake = Math.min(1.4, Math.max(camState.shake, 0.18 + s * 0.075));
    ui.flash(clamp(s / 8, 0.12, 1));
    const yaw = phys.yaw;
    const rx = -Math.cos(yaw), rz = Math.sin(yaw);
    const nx = ev.side < 0 ? rx : -rx, nz = ev.side < 0 ? rz : -rz;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    smoke.sparkBurst(ev.x, phys.roadY + 0.55, ev.z, nx * 0.7 + fx * 0.3, nz * 0.7 + fz * 0.3, s);
    smoke.burst(ev.x, phys.roadY + 0.3, ev.z, nx, nz, s);
    if (s > 3.2) {
      if (run.chain > 25) ui.showMessage('CHAIN BROKEN', 'IMPACT ON THE BARRIER', 'crash', 1.5);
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
  run.score += pts; run.banked += pts; run.drifts++;
  ui.showMessage('DRIFT BANKED', `+${pts} PTS${run.combo > 0 ? `  ·  x${mult.toFixed(2)} CHAIN` : ''}`, 'gold', 1.55);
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
  run.topSpeed = Math.max(run.topSpeed, t.speed * 3.6);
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
    // slow slides shed far less smoke, otherwise the plume piles up into a white wall behind a bogged car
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
      // low rolling wisps that hang over the tarmac and stretch the smoke plume out behind the car
      if (Math.random() < 0.34) smoke.tyreMist(wx, y, wz, phys.vx, phys.vz, sx * 0.6, sz * 0.6, strength);
    }
  } else {
    run.smokeAcc = Math.min(run.smokeAcc, 0.5);
  }
  // fine rain spray thrown off the tyres at speed (rooster tails on the wet road)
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
  // grinding along the guardrail / rock cut: a light steering-wheel shudder and a trail of sparks
  if (t.scrape > 0.3 && phys.speed > 3.2 && phys.contactSide) {
    camState.shake = Math.max(camState.shake, 0.04 + t.scrape * 0.09);
    run.scrapeAcc = (run.scrapeAcc || 0) + dt * (16 + 30 * t.scrape);
    const side = phys.contactSide;                      // -1 = guardrail (left), +1 = rock bank (right)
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

function updateCar(dt, input) {
  const t = phys.telemetry;
  const y = phys.roadY + 0.028;
  car.root.position.set(phys.x, y, phys.z);
  car.root.rotation.y = phys.yaw;
  // body attitude straight from the spring-damper ride model: squat on power, dive on the brakes,
  // roll out of the bend and chatter over the tarmac's micro-relief (four contact patches)
  const heave = clamp(phys.heave || 0, -0.05, 0.05);
  car.rollS = phys.roll || 0;
  car.pitchS = phys.pitch || 0;
  car.model.rotation.z = car.rollS;
  car.model.rotation.x = car.pitchS;
  car.model.position.y = heave + Math.sin(run.time * 10.7) * 0.0022 + Math.sin(run.time * 17.3) * 0.001;
  // rear wheel overspin while the tail is lit
  car.rearSpin = (car.rearSpin || 0) + clamp(phys.wheelSpin, 0, 2.2) * 22 * dt;
  // front wheels follow the physical road-wheel angle (already rate-limited in the tyre model)
  const vis = { steer: phys.steer, vLong: phys.vLong, brake: t.brake, hand: t.hand, headlights: true };
  if (car.kind === 'r34') updateR34Visual(car, dt, vis);
  else updateCarVisual(car, dt, vis);
}

function updateCamera(dt) {
  const cam = stage.camera, cs = camState;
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
  // travel heading: when the car is sliding the nose points inside the bend, the velocity vector
  // points where the car is actually going. The camera sits between the two, so the drift angle
  // reads as the flank of the car sweeping across the frame while the road stays centred.
  let courseYaw = yaw;
  if (t.vLong > 2.2 && !phys.reverse) courseYaw = Math.atan2(phys.vx, phys.vz);
  const slideBlend = clamp(slide * 1.15, 0, 1);
  const targetYaw = yaw + angDiff(courseYaw, yaw) * (0.16 + 0.42 * slideBlend);
  if (cs.snap) cs.camYaw = targetYaw;
  const yawRate = cs.mode === 0 ? 4.6 : 6.2;
  cs.camYaw += angDiff(targetYaw, cs.camYaw) * (1 - Math.exp(-dt * yawRate));

  // subtle lens kick on up/down shifts
  if (t.shifting && !cs._wasShifting) { cs.fovKick = -1.7; cs.pitchKick = 0.0022; }
  cs._wasShifting = !!t.shifting;
  cs.fovKick *= Math.exp(-dt * 9);
  cs.pitchKick *= Math.exp(-dt * 7);

  const crx = -Math.cos(cs.camYaw), crz = Math.sin(cs.camYaw);
  if (mode.bumper) {
    // bonnet cam: rigidly mounted just ahead of the windscreen, leaning with the body and the G-load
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
    // ---------------- chase camera
    const sideLag = clamp(beta * 1.25, -0.62, 0.62);
    const distBack = mode.back + sn * 0.95 + slideBlend * 0.42;
    const px = phys.x - Math.sin(cs.camYaw) * distBack + crx * sideLag * mode.side * 0.72;
    const pz = phys.z - Math.cos(cs.camYaw) * distBack + crz * sideLag * mode.side * 0.72;
    // ride height follows the actual road surface under the camera (so slopes never clip or float)
    let camBase = baseY;
    if (world && world.road) {
      const loc = world.road.locate(px, pz, phys.s, camLoc);
      if (loc && loc.frame) camBase = loc.frame.y;
    }
    const groundLift = clamp(camBase - baseY, -2.2, 2.2);
    const py = camBase + mode.height + sn * 0.1 - groundLift * 0.22 + (phys.heave || 0) * 0.35
      + Math.sin(cs.camYaw * 3.1 + run.time * 0.7) * 0.012;
    // look target: slightly inside the car's nose so the apex opens up ahead of the bonnet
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
      // critically-damped springs: planted in the corners, soft enough to soak up kerbs and gradient changes
      const om = cs.mode === 0 ? 10.5 : 12.5;       // natural frequency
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
    // camera rolls a hair into the slide so the horizon banks with the corner
    cs.rollCam = lerp(cs.rollCam, clamp((phys.roll || 0) * 0.42 + beta * 0.035, -0.05, 0.05), 1 - Math.exp(-dt * 6));
    cs.fov = lerp(cs.fov, mode.fov + sn * mode.fovAdd + slideBlend * 4.4 + cs.fovKick, 1 - Math.exp(-dt * 3.0));
  }

  // collision shake + faint high-speed road buzz (keeps the frame alive without ever feeling loose)
  cs.shake = Math.max(0, cs.shake - dt * 2.4);
  const sh = cs.shake * cs.shake;
  const buzz = (0.0016 + 0.0052 * sn * sn) * (cs.mode === 2 ? 1.5 : 1.0);
  const ox = (Math.sin(tt * 61.3) + Math.sin(tt * 37.1)) * 0.045 * sh + Math.sin(tt * 74.0) * buzz;
  const oy = (Math.sin(tt * 53.7) + Math.sin(tt * 29.3)) * 0.05 * sh + Math.sin(tt * 91.0) * buzz * 1.15;
  cam.position.set(cs.pos.x + crx * ox * 0.55, cs.pos.y + oy, cs.pos.z + crz * ox * 0.55);
  cam.lookAt(cs.look.x + ox * 0.55, cs.look.y + oy * 0.8, cs.look.z);
  if (Math.abs(cs.rollCam) > 1e-4) cam.rotateZ(cs.rollCam);
  // front-orbit → chase seat: sweep round the car's flank while rolling off the line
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
  if (cs.freeCam) { cam.position.set(cs.freeCam.px, cs.freeCam.py, cs.freeCam.pz); cam.lookAt(cs.freeCam.lx, cs.freeCam.ly, cs.freeCam.lz); }
  if (Math.abs(cam.fov - cs.fov) > 0.008) { cam.fov = cs.fov; cam.updateProjectionMatrix(); }
  // post-process drives
  const gu = stage.grade.uniforms;
  gu.uSpeed.value = clamp((speed - 12) / 42, 0, 1) * 0.8;
  gu.uTime.value = tt;
}
function heaveClamped() { return clamp(phys.heave || 0, -0.05, 0.05); }

const frameLog = [];
function frame(nowMs) {
  requestAnimationFrame(frame);
  if (!ready) return;
  const now = nowMs / 1000;
  const frameGap = Math.max(0, now - lastTime) * 1000;
  let rawDt = now - lastTime; lastTime = now;
  if (!(rawDt > 0)) rawDt = 0.016;
  if (rawDt > 0.1) rawDt = 0.1;
  const dt = Math.min(rawDt, 0.05);

  // ---- garage: the car has been lifted into the white photo studio
  if (garageOpen) {
    if (studio) { studio.update(dt); studio.render(); }
    return;
  }
  // ---- loading-complete title: the live front hero orbit keeps rendering the real mountain
  if (state === 'title') {
    renderTitle(dt);
    return;
  }
  const fT0 = performance.now();

  const paused = debugPaused || pausedGame;
  const input = paused ? { throttle: 0, brake: 0, hand: 0, steer: 0 } : getInput();
  // while the camera glides front → rear on START the car eases off the line by itself;
  // the controls take over fully as soon as the chase seat settles.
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

  // world streaming, visuals
  world.update(phys.s);
  updateCar(dt, simInput);
  smoke.floorY = phys.roadY + 0.03;
  smoke.update(paused ? dt * 0.4 : dt);
  const cameraUpdateDt = Math.max(dt, 0.0001);
  if (!camState._init) { camState._init = true; }
  updateCamera(paused ? 0.0001 : dt * 1.0);
  if (paused) {
    // keep camera fixed while in the garage (no dt drift)
  }
  weather.update(paused ? 0 : dt, stage.camera, world.road, phys.s);
  world.updateBackdrop(stage.camera);
  stage.updateShadow({ x: phys.x, y: phys.roadY, z: phys.z });
  syncReflection(paused ? 0 : dt);
  shared.uTime.value = performance.now() * 0.001;
  const blur = stage.grade.uniforms.uFlash;
  blur.value = Math.max(0, blur.value - dt * 2.6);

  const t = phys.telemetry;
  const mult = 1 + Math.min(5, run.combo) * 0.12;
  ui.updateHud({
    rpm: phys.rpm, gear: phys.gear, kmh: Math.max(0, phys.reverse ? 0 : phys.vLong) * 3.6, time: run.time,
    score: run.score + run.chain * mult, runFill: run.chain > 0.5 ? run.chainTimer / run.chainMax : 0,
    reverse: phys.reverse, throttle: simInput.throttle,
  });
  audio.update({
    rpm: phys.rpm, throttle: simInput.throttle, speed: phys.speed,
    slip: Math.abs(t.beta) * 2.4 + Math.max(0, t.wheelSpin) * 0.5 + (t.hand > 0.1 && phys.speed > 2 ? 0.45 : 0),
    reverse: phys.reverse,
  }, dt);

  // tail-lamp light trail smeared on the wet tarmac: flares while braking / handbraking, frozen in pause
  if (trail && !paused) {
    trail.carGain = carTrailGain(activeCar);
    trail.update(dt, {
      car: activeCar, road: world.road, s: phys.s, x: phys.x, z: phys.z, yaw: phys.yaw,
      speed: phys.speed, brake: t.brake || 0, hand: t.hand || 0,
    });
  }
  stage.render(dt);
  frameLog.push({ gap: +frameGap.toFixed(1), cpu: +(performance.now() - fT0).toFixed(1) });
  if (frameLog.length > 60) frameLog.shift();

  // ---------------- adaptive quality (only ever steps down, and only after warm-up)
  fpsEMA = lerp(fpsEMA, rawDt * 1000, 0.04);
  activeSeconds += rawDt;
  qualityTimer += rawDt;
  if (autoQuality && qualityTimer > 2.6 && activeSeconds > 2.6) {
    qualityTimer = 0;
    if (fpsEMA > 18.6 && qLevel < 2) {
      qLevel++;
      applyQualityLevel();
    }
  }
  frameCounter++;
}

function applyQualityLevel() {
  const dpr = window.devicePixelRatio || 1;
  if (qLevel === 0) { stage.setPixelRatio(Math.min(dpr, 1.0)); stage.setQuality(2); }
  else if (qLevel === 1) { stage.setPixelRatio(Math.min(dpr, 1.0) * 0.84); stage.setQuality(1); }
  else { stage.setPixelRatio(0.72); stage.setQuality(0); }
  // low tier rides on the baked pass environment (the cube probe is too costly per update there)
  if (stage.probe) {
    stage.probe.enabled = qLevel < 2;
    if (stage.probe.enabled) stage.probe.timer = 1e9;
  }
  if (window.__touge) window.__touge.quality = qLevel;
}

function camYawSnap() {
  camState.camYaw = phys.yaw; camState.snap = true; camState.shake = 0;
  camShift = null;
}

// ------------------------------------------------------------------ public API / debug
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
  setMode: (id) => applyMode(id),
  setCar,
  get audio() { return audio; },
  get scene() { return stage.scene; },
  get ui() { return ui; },
  start: startRun,
  restart: restartRun,
  reset: resetToCheckpoint,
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
    // make sure the surrounding world is streamed
    world.update(s);
    acc = 0;
  },
  setQuality(q) { autoQuality = false; qLevel = clamp(q, 0, 2); applyQualityLevel(); },
  debug: {
    keys,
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
    setAutoQuality(v) { autoQuality = !!v; },
    stats() {
      return {
        fps: +(1000 / Math.max(0.01, fpsEMA)).toFixed(1), ms: +fpsEMA.toFixed(1),
        calls: stage.renderer.info.render.calls, tris: stage.renderer.info.render.triangles,
        chunks: world.chunks.size, queue: world.queue.length, qLevel, pixelRatio: stage.pixelRatio,
        tiles: world.tiles ? world.tiles.size : 0, farQ: world._farQueue ? world._farQueue.length : 0,
        buildMs: Math.round(world.buildMs), tileMs: Math.round(world._tileMs || 0), builds: world.buildCount,
        state, paused: garageOpen || pausedGame || debugPaused, pauseMenu: pausedGame, garage: garageOpen,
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
