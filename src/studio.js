import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { clamp } from './glb.js';

// ------------------------------------------------------------------ white-studio car showcase
// The garage is not a menu over the forest: the active car is lifted out of the stage and parked
// in a seamless white photo studio (soft studio IBL via RoomEnvironment + key/fill/rim lights,
// shadow catcher + contact shadow), slowly turning on a turntable. Drag to orbit, wheel to zoom.
export const SPECS = {
  ae86: {
    name: 'SPRINTER TRUENO AE86', title: 'TRUENO AE86', year: '1985', code: 'AE86', chassis: 'GT-APEX · 3-door liftback',
    power: 128, torque: 149, weight: 940, zero: 6.57, top: 198, drive: 'RWD', gearbox: '5MT',
    engine: '4A-GE 1.6L NA · 16V DOHC', livery: 'Panda / High-Tech Two-Tone', tag: 'THE PASS ORIGINAL',
    blurb: 'Featherweight notchback with a welded rear diff and a 7,600 rpm 4A-GE. Slow in a straight line, untouchable in the hairpins: lift, flick, hold the slide with the throttle and countersteer.',
    weights: { power: 0.42, zero: 0.50, grip: 0.72, drift: 0.94, weight: 1.0 },
  },
  r34: {
    name: 'SKYLINE GT-R R34 V·spec II', title: 'SKYLINE GT-R R34', year: '2001', code: 'BNR34', chassis: 'V·spec II · Bayside Blue',
    power: 328, torque: 392, weight: 1570, zero: 4.02, top: 256, drive: 'AWD ATTESA E-TS', gearbox: '6MT',
    engine: 'RB26DETT 2.6L Twin-Turbo I6', livery: 'Bayside Blue Pearl', tag: 'TWIN-TURBO HEAVYWEIGHT',
    blurb: 'Twin-turbo straight-six, Super HICAS rear steer and ATTESA torque split. Far more power and grip than the hatchback: it pulls out of the hairpins like a slingshot, but it is 630 kg heavier and needs a firmer hand to break traction.',
    weights: { power: 0.92, zero: 0.88, grip: 0.86, drift: 0.66, weight: 0.56 },
  },
};

function contactShadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0.0, 'rgba(10, 12, 16, 0.62)');
  grad.addColorStop(0.42, 'rgba(10, 12, 16, 0.42)');
  grad.addColorStop(0.74, 'rgba(10, 12, 16, 0.13)');
  grad.addColorStop(1.0, 'rgba(10, 12, 16, 0.0)');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class CarStudio {
  constructor(renderer, stageScene, domElement) {
    this.renderer = renderer; this.stageScene = stageScene; this.dom = domElement;
    this.active = false; this.car = null; this.kind = 'ae86';
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(29, 16 / 9, 0.1, 160);
    this.scene.add(this.camera);

    // studio IBL: a neutral white room with large soft boxes
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    this.envRT = pmrem.fromScene(room, 0.035);
    this.envTex = this.envRT.texture; this.envTex.name = 'studioEnv';
    pmrem.dispose();
    room.traverse?.((o) => { if (o.geometry) o.geometry.dispose?.(); if (o.material) o.material.dispose?.(); });

    // lights: neutral key from front-left, cool fill from the right, hot rim from behind
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xcfcbc4, 0.62); this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight(0xfff8ef, 2.35);
    this.key.position.set(4.2, 6.4, 5.2); this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    const sc = this.key.shadow.camera;
    sc.near = 1; sc.far = 26; sc.left = -5.2; sc.right = 5.2; sc.top = 5.2; sc.bottom = -5.2;
    this.key.shadow.bias = -0.0009; this.key.shadow.normalBias = 0.03; this.key.shadow.radius = 5;
    this.scene.add(this.key); this.scene.add(this.key.target);
    this.fill = new THREE.DirectionalLight(0xdfe9ff, 0.85);
    this.fill.position.set(-6, 3.8, 3.2); this.scene.add(this.fill);
    this.rim = new THREE.DirectionalLight(0xffffff, 2.9);
    this.rim.position.set(-2.4, 4.6, -6.2); this.scene.add(this.rim);
    this.low = new THREE.DirectionalLight(0xfff3e2, 0.42);
    this.low.position.set(3.2, 0.7, 2.0); this.scene.add(this.low);

    // shadow catcher (real cast shadow on invisible floor) + soft contact pool
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.17 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; floor.name = 'studioFloor';
    this.scene.add(floor);
    this.contact = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 6.2),
      new THREE.MeshBasicMaterial({ map: contactShadowTexture(), transparent: true, depthWrite: false, opacity: 0.72, fog: false, toneMapped: false })
    );
    this.contact.rotation.x = -Math.PI / 2; this.contact.position.y = 0.003; this.contact.renderOrder = 1;
    this.scene.add(this.contact);

    // orbit / turntable state
    this.orbit = { yaw: 0.62, pitch: 0.215, zoom: 1.0, idle: 0, dragging: false, lx: 0, ly: 0 };
    this.view = { dist: 10.9, ty: 0.52, phone: 0 };
    this.autoRotate = 0.17;
    this.resetView(true);

    // pointer orbit + wheel zoom (only while the studio is active)
    this.dom.addEventListener('pointerdown', (e) => {
      if (!this.active || e.button !== 0) return;
      this.orbit.dragging = true; this.orbit.lx = e.clientX; this.orbit.ly = e.clientY; this.orbit.idle = 0;
      this.dom.style.cursor = 'grabbing';
      try { this.dom.setPointerCapture(e.pointerId); } catch (err) {}
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.orbit.dragging) return;
      const dx = e.clientX - this.orbit.lx, dy = e.clientY - this.orbit.ly;
      this.orbit.lx = e.clientX; this.orbit.ly = e.clientY; this.orbit.idle = 0;
      this.orbit.yaw -= dx * 0.0062;
      this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.0032, 0.035, 0.62);
    });
    const endDrag = () => { if (this.orbit.dragging) { this.orbit.dragging = false; this.dom.style.cursor = ''; } };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    this.dom.addEventListener('wheel', (e) => {
      if (!this.active) return;
      e.preventDefault();
      this.orbit.zoom = clamp(this.orbit.zoom * (1 + e.deltaY * 0.00085), 0.72, 1.5);
      this.orbit.idle = 0;
    }, { passive: false });
  }

  resetView(snap = false) {
    const v = this.kind === 'r34' ? { dist: 11.8, ty: 0.58 } : { dist: 10.9, ty: 0.52 };
    this.view.dist = v.dist; this.view.ty = v.ty;
    this.orbit.yaw = 0.66; this.orbit.pitch = 0.215; this.orbit.zoom = 1.0; this.orbit.idle = 0;
    if (snap) this.orbit.idle = 1.0;
  }
  setView(yaw, pitch, zoom = 1.0) {
    if (yaw !== undefined) this.orbit.yaw = yaw;
    if (pitch !== undefined) this.orbit.pitch = pitch;
    this.orbit.zoom = zoom; this.orbit.idle = 0;
  }

  _studioize(car) {
    this.car = car; this.kind = car.kind === 'r34' ? 'r34' : 'ae86';
    this.envStates = []; this.hidden = [];
    car.root.getWorldPosition?.(new THREE.Vector3());
    // lift the car out of the fogged mountain and into the studio
    this.scene.add(car.root);
    car.root.position.set(0, 0, 0); car.root.rotation.set(0, 0, 0);
    car.root.visible = true;
    if (car.model) {
      car.model.rotation.set(0, 0, 0);
      car.model.position.set(0, 0, 0);
      car.model.rotation.y = 0;
    }
    if (car.blob) { this.hidden.push([car.blob, car.blob.visible]); car.blob.visible = false; }
    car.root.traverse((o) => {
      if (o.isSprite || o.isLight) { this.hidden.push([o, o.visible]); o.visible = false; return; }
      if (o.isMesh && o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (!m) continue;
          if (m.blending === THREE.AdditiveBlending) { this.hidden.push([o, o.visible]); o.visible = false; continue; }
          if (m.isMeshStandardMaterial && !this.envStates.some((s) => s.m === m)) {
            this.envStates.push({ m, envMap: m.envMap, envMapIntensity: m.envMapIntensity });
            m.envMap = this.envTex;
            m.envMapIntensity = (m.userData.baseEnvIntensity ?? m.envMapIntensity ?? 1.0) * 0.86;
            m.needsUpdate = true;
          }
        }
      }
    });
    // reset wheel steer/spin so the car sits square on its turntable
    for (const k of ['FL', 'FR', 'RL', 'RR']) {
      const w = car.wheels && car.wheels[k];
      if (!w) continue;
      if (w.steer) w.steer.rotation.y = 0;
      if (w.spin) w.spin.rotation.x = 0;
    }
    this.contact.scale.set(this.kind === 'r34' ? 1.10 : 1.0, this.kind === 'r34' ? 1.08 : 1.0, 1);
    this.resetView(false);
  }

  _restore() {
    const car = this.car;
    if (!car) return;
    for (const s of this.envStates || []) {
      s.m.envMap = s.envMap; s.m.envMapIntensity = s.envMapIntensity; s.m.needsUpdate = true;
    }
    for (const [o, v] of this.hidden || []) o.visible = v;
    this.envStates = []; this.hidden = [];
    this.stageScene.add(car.root);
    car.root.visible = false;
    if (car.blob) car.blob.visible = true;
    this.car = null;
  }

  // Show `car` in the studio (call when the garage opens or the selected car changes).
  show(car) {
    if (!car) return;
    if (this.active && this.car === car) return;
    if (this.active) this._restore();
    this.active = true;
    this._studioize(car);
  }

  hide() {
    if (!this.active) return;
    this._restore();
    this.active = false;
    this.orbit.dragging = false;
    this.dom.style.cursor = '';
  }

  switchCar(car) {
    if (!this.active || !car) return;
    if (this.car === car) return;
    this._restore();
    this._studioize(car);
  }

  update(dt) {
    if (!this.active) return;
    const o = this.orbit;
    o.idle += dt;
    if (!o.dragging && o.idle > 2.6) o.yaw += this.autoRotate * dt;
  }

  render() {
    if (!this.active) return;
    const r = this.renderer, cam = this.camera, o = this.orbit;
    const size = r.getSize(new THREE.Vector2());
    const vw = Math.max(1, size.x), vh = Math.max(1, size.y);
    cam.aspect = vw / vh;
    cam.fov = vh < 560 ? 36 : 31;
    cam.updateProjectionMatrix();
    // on wide screens the spec panel covers the right side: shift the framing so the car sits in
    // the centre of the free area on the left
    const panelW = Math.min(410, vw * 0.94);
    const panelFrac = clamp(vw > 720 ? panelW / vw : 0, 0, 0.5);
    const dist = this.view.dist * o.zoom * (vw < 760 ? 1.32 : 1.0);
    const cp = Math.cos(o.pitch), sp = Math.sin(o.pitch);
    const cx = Math.sin(o.yaw) * cp * dist, cz = Math.cos(o.yaw) * cp * dist, cy = this.view.ty + sp * dist;
    cam.position.set(cx, cy, cz);
    // camera-right vector and horizontal half extent at the target distance
    const rx = Math.cos(o.yaw), rz = -Math.sin(o.yaw);
    const halfW = Math.tan((cam.fov * Math.PI / 180) * 0.5) * cam.aspect * dist;
    const tx = panelFrac * halfW * 1.0 * rx;
    const tz = panelFrac * halfW * 1.0 * rz;
    cam.lookAt(tx, this.view.ty - 0.04, tz);
    this.key.target.position.set(tx * 0.35, this.view.ty * 0.6, tz * 0.35);

    const prevTarget = r.getRenderTarget();
    const prevAutoClear = r.autoClear;
    const prevShadowAuto = r.shadowMap.autoUpdate;
    r.getClearColor(this._cc || (this._cc = new THREE.Color()));
    const prevAlpha = r.getClearAlpha();
    r.setRenderTarget(null);
    r.autoClear = true;
    r.shadowMap.autoUpdate = true;
    r.setClearColor(0xffffff, 1);
    r.info.reset();
    r.render(this.scene, cam);
    r.setClearColor(this._cc, prevAlpha);
    r.autoClear = prevAutoClear;
    r.shadowMap.autoUpdate = prevShadowAuto;
    r.setRenderTarget(prevTarget);
  }
}
