import * as THREE from 'three';

export const SKID_CARS = {
  ae86: { lx: 0.695, lz: -1.135, half: 0.105, life: 26, power: 1.0 },
  r34: { lx: 0.745, lz: -1.33, half: 0.115, life: 24, power: 0.9 },
};

const CAP = 1200;
const LAMPS = 2;
const ROAD_HALF = 4.3;
const STEP = 0.09;
const MAX_GAP = 0.28;

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function surfY(f, d) {
  return f.y + 0.012 - Math.abs(d) * 0.006 + (1 - Math.min(1, Math.abs(d) / ROAD_HALF)) * 0.035 + 0.04;
}

const SKID_VERT = `
  attribute vec3 aData;
  uniform float uTime;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  varying float vFog;
  void main() {
    vUv = uv;
    float age = max(0.0, uTime - aData.x);
    float life = max(0.05, aData.z);
    float k = clamp(1.0 - age / life, 0.0, 1.0);
    vFade = smoothstep(0.0, 0.16, k);
    vInt = aData.y;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFog = length(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const SKID_FRAG = `
  uniform vec3 uColor;
  uniform vec3 fogColor;
  uniform float fogDensity;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  varying float vFog;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
               mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float x = vUv.x * 2.0 - 1.0;
    float ax = abs(x);
    float body = smoothstep(1.0, 0.8, ax) * smoothstep(0.0, 0.3, 1.0 - ax);
    float streak = 0.6 + 0.24 * vnoise(vec2(vUv.x * 8.0, vUv.y * 1.7));
    float grain = 0.8 + 0.2 * vnoise(vec2(vUv.x * 19.0, vUv.y * 9.0));
    float a = body * streak * grain * vFade * vInt;
    float fog = 1.0 - exp(-fogDensity * fogDensity * vFog * vFog);
    vec3 col = mix(uColor, fogColor, clamp(fog, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(a, 0.0, 0.82));
  }
`;

export class SkidMarks {
  constructor(scene, fogColor, fogDensity) {
    this.time = 0;
    this.intensity = 0;
    this.emitting = false;
    this.pts = [[], []];
    this.travel = [0, 0];
    this.lastT = [-1, -1];
    this._loc = {};

    const V = LAMPS * CAP * 2;
    this.pos = new Float32Array(V * 3);
    this.uv = new Float32Array(V * 2);
    this.data = new Float32Array(V * 3);
    this.idx = new Uint16Array((CAP - 1) * LAMPS * 6);
    const g = this.geometry = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aData', new THREE.BufferAttribute(this.data, 3).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(this.idx, 1).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.012, 0.011, 0.009) },
        fogColor: { value: new THREE.Color(fogColor) },
        fogDensity: { value: fogDensity },
      },
      vertexShader: SKID_VERT, fragmentShader: SKID_FRAG,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.NormalBlending,
      side: THREE.DoubleSide, toneMapped: true,
    });
    this.mesh = new THREE.Mesh(g, this.material);
    this.mesh.name = 'skidMarks';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.matrixAutoUpdate = false;
    scene.add(this.mesh);
  }

  clear() {
    for (let l = 0; l < LAMPS; l++) {
      this.pts[l].length = 0;
      this.travel[l] = 0;
      this.lastT[l] = -1;
    }
    this.intensity = 0;
    this.emitting = false;
    this.geometry.setDrawRange(0, 0);
  }

  update(dt, info) {
    this.time += dt;
    this._prune();
    if (info) this._emit(info);
    if (this._dirty) { this._flush(); this._dirty = false; }
    this.material.uniforms.uTime.value = this.time;
  }

  _prune() {
    for (let l = 0; l < LAMPS; l++) {
      const pts = this.pts[l];
      while (pts.length && (this.time - pts[0].t > pts[0].life || pts.length > CAP)) {
        pts.shift();
        this._dirty = true;
      }
    }
  }

  _emit(info) {
    const cfg = SKID_CARS[info.car] || SKID_CARS.ae86;
    const vLat = Math.abs(info.vLat || 0);
    const spin = Math.max(0, info.wheelSpin || 0);
    const hand = Math.max(0, info.hand || 0);
    const brake = Math.max(0, info.brake || 0);
    const thr = Math.max(0, info.throttle || 0);
    const latSlip = Math.max(0, vLat - 0.85) / 4.2;
    const spinSkid = Math.max(0, spin - 0.08) * 0.85;
    const raw = latSlip + spinSkid + hand * 0.95 + Math.max(0, brake - 0.78) * 2.6;
    const speed = Math.max(0, info.speed || 0);
    const fade = speed > 1.2 ? clamp((speed - 1.2) / 4.0, 0.25, 1) : (spin > 0.25 && thr > 0.4 ? 0.7 : 0);
    const inten = clamp(raw * fade * cfg.power, 0, 1);
    this.intensity = inten;
    const on = inten > 0.06;
    this.emitting = on;
    if (!on) return;

    const road = info.road;
    const yaw = info.yaw;
    const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
    const half = cfg.half;
    const loc = this._loc;
    let any = false;

    for (let l = 0; l < LAMPS; l++) {
      const side = l === 0 ? -1 : 1;
      const wx = info.x + fx * cfg.lz + rx * (cfg.lx * side);
      const wz = info.z + fz * cfg.lz + rz * (cfg.lx * side);
      road.locate(wx, wz, info.s, loc);
      const fr = loc.frame;
      const dC = Math.max(-ROAD_HALF + 0.18, Math.min(ROAD_HALF - 0.18, loc.d));
      const dL = Math.max(-ROAD_HALF + 0.03, Math.min(ROAD_HALF - 0.03, dC - half));
      const dR = Math.max(-ROAD_HALF + 0.03, Math.min(ROAD_HALF - 0.03, dC + half));
      const cx = fr.x + fr.rx * dC, cz = fr.z + fr.rz * dC;
      const pts = this.pts[l];
      const last = pts[pts.length - 1];
      const gap = last ? Math.hypot(cx - last.cx, cz - last.cz) : 1e9;
      if (last && gap < STEP && this.time - last.t < MAX_GAP) continue;
      const brk = !last || this.time - last.t > MAX_GAP || gap > 6.0;
      if (last && brk) this.travel[l] = 0;
      else if (last) this.travel[l] += gap;
      pts.push({
        cx, cz,
        xl: fr.x + fr.rx * dL, yl: surfY(fr, dL), zl: fr.z + fr.rz * dL,
        xr: fr.x + fr.rx * dR, yr: surfY(fr, dR), zr: fr.z + fr.rz * dR,
        t: this.time, inten, life: cfg.life, brk, v: this.travel[l] * 0.5,
      });
      this.lastT[l] = this.time;
      any = true;
    }
    if (any) this._dirty = true;
  }

  _flush() {
    const pos = this.pos, uv = this.uv, data = this.data, idx = this.idx;
    let ic = 0;
    for (let l = 0; l < LAMPS; l++) {
      const pts = this.pts[l];
      const n = Math.min(pts.length, CAP);
      const start = pts.length - n;
      const base = l * CAP;
      for (let i = 0; i < n; i++) {
        const p = pts[start + i];
        const slot = (base + i) * 2;
        const k = slot * 3, ku = slot * 2;
        pos[k] = p.xl; pos[k + 1] = p.yl; pos[k + 2] = p.zl;
        pos[k + 3] = p.xr; pos[k + 4] = p.yr; pos[k + 5] = p.zr;
        uv[ku] = 0; uv[ku + 1] = p.v; uv[ku + 2] = 1; uv[ku + 3] = p.v;
        data[k] = p.t; data[k + 1] = p.inten; data[k + 2] = p.life;
        data[k + 3] = p.t; data[k + 4] = p.inten; data[k + 5] = p.life;
        if (i > 0 && !p.brk) {
          const a = (base + i - 1) * 2, b = (base + i) * 2;
          idx[ic++] = a; idx[ic++] = b; idx[ic++] = a + 1;
          idx[ic++] = a + 1; idx[ic++] = b; idx[ic++] = b + 1;
        }
      }
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.uv.needsUpdate = true;
    this.geometry.attributes.aData.needsUpdate = true;
    this.geometry.index.needsUpdate = true;
    this.geometry.setDrawRange(0, ic);
  }
}
