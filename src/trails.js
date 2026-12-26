// World-space tail-lamp light trail.
//
// Two additive ribbon strips live on the wet tarmac under the car's rear lamps and follow the lamps
// as the car drives: every frame the lamp contact points on the road are appended as a new
// cross-section, connected to the previous one. Cross-sections fade out over a short lifetime
// (AE86 lamps are stronger and linger a little longer than the R34's). Braking / handbrake boosts
// intensity and width so the trail flares as the tail lamps brighten. Nothing is done in screen
// space: the trail is real geometry hugging the road surface, so it bends with the road, sweeps
// sideways in a drift and vanishes behind the car as it fades.
import * as THREE from 'three';

export const TRAIL_CARS = {
  ae86: { lz: -2.30, lx: 0.60, half: 0.25, life: 0.78, power: 0.46 },
  r34: { lz: -2.48, lx: 0.62, half: 0.21, life: 0.62, power: 0.26 },
};

const CAP = 96;             // max cross-sections per lamp ribbon
const LAMPS = 2;
const ROAD_HALF = 4.3;
const STEP = 0.045;         // minimum lamp travel (m) before a new cross-section is appended

function surfY(f, d) {
  // road ribbon surface: camber fall + centre crown, lifted a few centimetres clear of the tarmac
  return f.y + 0.012 - Math.abs(d) * 0.006 + (1 - Math.min(1, Math.abs(d) / ROAD_HALF)) * 0.035 + 0.034;
}

const TRAIL_VERT = /* glsl */`
  attribute vec3 aData;       // x = birth time, y = emission intensity, z = lifetime (s)
  uniform float uTime;
  uniform vec2 uHead;          // newest section's travel coordinate per lamp (uv units)
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  void main() {
    vUv = uv;
    float age = max(0.0, uTime - aData.x);
    float life = max(0.05, aData.z);
    float k = clamp(1.0 - age / life, 0.0, 1.0);
    // soft tail-off: the smear is strongest right behind the lamp and dissolves quickly behind it;
    // the head itself feathers in over the first ~2 m of travel so there is no hard cut edge
    float rise = smoothstep(0.0, 0.05, age);
    float head = mix(uHead.x, uHead.y, step(0.5, uv.x));
    float lead = smoothstep(0.0, 1.15, head - uv.y);
    vFade = (0.55 + 0.45 * rise) * k * k * k * lead;
    vInt = aData.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TRAIL_FRAG = /* glsl */`
  uniform vec3 uColor;
  uniform float uTime;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
               mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float x = vUv.x * 2.0 - 1.0;
    float across = clamp(1.0 - abs(x), 0.0, 1.0);
    float body = smoothstep(0.0, 0.94, across);
    float core = body * body * body;
    float halo = across * across * 0.34;
    // wet-asphalt breakup: fine longitudinal streaks that drift slowly along the smear
    float n = vnoise(vec2(vUv.x * 6.0 + 2.3, vUv.y * 2.2 - uTime * 0.45));
    float n2 = vnoise(vec2(vUv.x * 17.0 + 5.1, vUv.y * 5.5 - uTime * 0.8));
    float streak = 0.66 + 0.26 * n + 0.14 * n2;
    float a = (core * 0.86 + halo * 0.56) * streak * vFade * vInt;
    vec3 col = mix(uColor, vec3(1.0, 0.25, 0.085), core * 0.45);
    gl_FragColor = vec4(col, a);
  }
`;

export class TailTrail {
  constructor(scene) {
    this.time = 0;
    this.gain = 1.0;            // master multiplier (debug)
    this.carGain = 1.0;         // per-car multiplier
    this.carId = 'ae86';
    this.pts = [[], []];        // per-lamp cross-section history
    this.travel = [0, 0];       // cumulative distance for uv.v
    this.intensity = 0;
    this.boostVis = 0;

    const V = LAMPS * CAP * 2;
    this.pos = new Float32Array(V * 3);
    this.uv = new Float32Array(V * 2);
    this.data = new Float32Array(V * 3);
    for (let i = 0; i < V; i++) this.data[i * 3] = -1000;   // birth far in the past → fully faded
    const idx = new Uint16Array((CAP - 1) * LAMPS * 6);
    let ii = 0;
    for (let i = 0; i < CAP - 1; i++) {
      for (let l = 0; l < LAMPS; l++) {
        const base = l * CAP * 2 + i * 2;
        idx[ii++] = base; idx[ii++] = base + 2; idx[ii++] = base + 1;
        idx[ii++] = base + 1; idx[ii++] = base + 2; idx[ii++] = base + 3;
      }
    }
    const g = this.geometry = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aData', new THREE.BufferAttribute(this.data, 3).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.setDrawRange(0, 0);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

    this.material = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.86, 0.045, 0.02) }, uHead: { value: new THREE.Vector2(0, 0) } },
      vertexShader: TRAIL_VERT, fragmentShader: TRAIL_FRAG,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, fog: false, toneMapped: true,
    });
    this.mesh = new THREE.Mesh(g, this.material);
    this.mesh.name = 'tailTrail';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.matrixAutoUpdate = false;
    scene.add(this.mesh);
    this._loc = {};
  }

  setCar(id) {
    if (TRAIL_CARS[id]) { this.carId = id; this.clear(); }
  }

  clear() {
    for (let l = 0; l < LAMPS; l++) { this.pts[l].length = 0; this.travel[l] = 0; }
    this.intensity = 0;
    this.geometry.setDrawRange(0, 0);
  }

  // Advance the fade clock. `info` null = just let existing trail fade (title / results).
  update(dt, info) {
    this.time += dt;
    if (info) this._emit(dt, info);
    this._flush();
    this.material.uniforms.uTime.value = this.time;
  }

  _emit(dt, info) {
    const cfg = TRAIL_CARS[info.car] || TRAIL_CARS.ae86;
    const speed = Math.max(0, info.speed || 0);
    const brake = Math.max(0, info.brake || 0), hand = Math.max(0, info.hand || 0);
    const boost = 1 + Math.min(1.5, brake * 0.85 + hand * 0.6);
    this.boostVis = boost;
    const move = Math.min(1, speed / 6.5);
    const inten = this.gain * this.carGain * cfg.power * move * move * (0.42 + 0.36 * boost + 0.16 * move);
    this.intensity = inten;
    if (move <= 0.001) return;

    const road = info.road, sHint = info.s - 1.8;
    const yaw = info.yaw, fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = Math.sin(yaw);
    const half = cfg.half * (0.82 + 0.14 * boost + 0.10 * Math.min(1, speed / 26));
    const cxp = info.x + fx * cfg.lz, czp = info.z + fz * cfg.lz;
    const loc = this._loc;
    let any = false;

    for (let l = 0; l < LAMPS; l++) {
      const side = l === 0 ? -1 : 1;
      // contact point under this lamp, projected onto the road
      const lx = cxp + rx * (cfg.lx * side), lz = czp + rz * (cfg.lx * side);
      road.locate(lx, lz, sHint, loc);
      const fr = loc.frame, dC = loc.d;
      const dL = Math.max(-4.26, Math.min(4.26, dC - half)), dR = Math.max(-4.26, Math.min(4.26, dC + half));
      const cx = fr.x + fr.rx * dC, cz = fr.z + fr.rz * dC;
      const pts = this.pts[l];
      const head = pts[pts.length - 1];
      const jump = head ? Math.hypot(cx - head.cx, cz - head.cz) : 1e9;
      if (head && (jump > 5.5 || this.time - head.t > 0.7)) pts.length = 0;    // teleport / long stop
      const last = pts[pts.length - 1];
      if (last && jump < STEP) continue;
      if (last) this.travel[l] += jump;
      pts.push({
        cx, cz, xl: fr.x + fr.rx * dL, zl: fr.z + fr.rz * dL, yl: surfY(fr, dL),
        xr: fr.x + fr.rx * dR, zr: fr.z + fr.rz * dR, yr: surfY(fr, dR),
        t: this.time, inten, life: cfg.life, v: this.travel[l] * 0.55,
      });
      while (pts.length > CAP) pts.shift();
      any = true;
    }
    if (any) this._dirty = true;
  }

  _flush() {
    const n = Math.min(this.pts[0].length, this.pts[1].length);
    if (n < 2) { this.geometry.setDrawRange(0, 0); return; }
    const pos = this.pos, uv = this.uv, data = this.data;
    for (let l = 0; l < LAMPS; l++) {
      const pts = this.pts[l];
      const off = l * CAP * 2;
      // pts array shifts as it fills: take the last n entries, oldest first
      const start = pts.length - n;
      for (let i = 0; i < n; i++) {
        const p = pts[start + i];
        const k = (off + i * 2) * 3, ku = (off + i * 2) * 2;
        pos[k] = p.xl; pos[k + 1] = p.yl; pos[k + 2] = p.zl;
        pos[k + 3] = p.xr; pos[k + 4] = p.yr; pos[k + 5] = p.zr;
        uv[ku] = 0; uv[ku + 1] = p.v;
        uv[ku + 2] = 1; uv[ku + 3] = p.v;
        data[k] = p.t; data[k + 1] = p.inten; data[k + 2] = p.life;
        data[k + 3] = p.t; data[k + 4] = p.inten; data[k + 5] = p.life;
      }
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.uv.needsUpdate = true;
    this.geometry.attributes.aData.needsUpdate = true;
    this.geometry.setDrawRange(0, (n - 1) * LAMPS * 6);
    const head = this.material.uniforms.uHead.value;
    head.x = this.travel[0] * 0.55; head.y = this.travel[1] * 0.55;
  }
}
