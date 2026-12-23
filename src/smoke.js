import * as THREE from 'three';
import { rng32, clamp } from './glb.js';

const MAX = 190;

function makePuffTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const rng = rng32(1337);
  // build a billowy puff from many soft blobs, weighted toward the centre
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * 30;
    const x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r;
    const rad = 12 + rng() * 20;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const al = 0.10 + rng() * 0.16;
    g.addColorStop(0, `rgba(255,255,255,${al})`);
    g.addColorStop(0.55, `rgba(255,255,255,${al * 0.55})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
  }
  // radial falloff mask
  ctx.globalCompositeOperation = 'destination-in';
  const m = ctx.createRadialGradient(64, 64, 6, 64, 64, 63);
  m.addColorStop(0, 'rgba(255,255,255,1)');
  m.addColorStop(0.62, 'rgba(255,255,255,0.82)');
  m.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = m; ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export class SmokeSystem {
  constructor(scene, fogColor, fogDensity) {
    this.scene = scene;
    this.rng = rng32(2024);
    // ---------- smoke puffs
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = this.geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    geo.setAttribute('uv', base.attributes.uv);
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    this.aData = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
    this.aTint = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    this.aPos.setUsage(THREE.DynamicDrawUsage); this.aData.setUsage(THREE.DynamicDrawUsage); this.aTint.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('iPos', this.aPos);
    geo.setAttribute('iData', this.aData);
    geo.setAttribute('iTint', this.aTint);
    geo.instanceCount = 0;
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: true, fog: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uMap: { value: makePuffTexture() },
        uFogColor: { value: new THREE.Color(fogColor) },
        uFogDensity: { value: fogDensity },
        uAmbient: { value: new THREE.Color(0xa9b0b0) },
        uSun: { value: new THREE.Color(0xf2f4f0) },
      },
      vertexShader: /* glsl */`
        attribute vec3 iPos; attribute vec4 iData; attribute vec3 iTint;
        uniform float uFogDensity;
        varying vec2 vUv; varying float vAlpha; varying vec3 vTint; varying float vFog;
        void main() {
          vUv = uv; vAlpha = iData.z; vTint = iTint;
          vec4 mv = viewMatrix * vec4(iPos, 1.0);
          float c = cos(iData.y), s = sin(iData.y);
          vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
          mv.xy += q * iData.x;
          gl_Position = projectionMatrix * mv;
          float d = length(mv.xyz);
          vFog = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
        }
      `,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; uniform vec3 uFogColor; uniform vec3 uAmbient; uniform vec3 uSun;
        varying vec2 vUv; varying float vAlpha; varying vec3 vTint; varying float vFog;
        void main() {
          float shape = texture2D(uMap, vUv).a;
          if (shape < 0.004) discard;
          // soft top-lit volume shading
          float lit = 0.70 + 0.30 * smoothstep(0.15, 0.9, vUv.y);
          vec3 albedo = vTint * lit;
          // fade thin edges into the mist
          vec3 col = mix(uFogColor, albedo, 0.86);
          col = mix(col, uFogColor, vFog * 0.82);
          float a = shape * vAlpha * (1.0 - vFog * 0.55);
          gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        }
      `,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
    this.mesh.name = 'smoke';
    scene.add(this.mesh);

    // particle pool (structure of arrays for speed)
    this.P = [];
    for (let i = 0; i < MAX; i++) {
      this.P.push({ alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1, s0: 0.5, s1: 2, a0: 0.4, rot: 0, rotV: 0, drag: 1.8, rise: 0.4, r: 1, g: 1, b: 1, grow: 0.7, fadeIn: 0.12 });
    }
    this.cursor = 0;

    // ---------- sparks
    const N_SP = 140;
    this.sparks = { N: N_SP, list: [], cursor: 0 };
    const sg = new THREE.BufferGeometry();
    this.spPos = new Float32Array(N_SP * 3).fill(-9999);
    sg.setAttribute('position', new THREE.BufferAttribute(this.spPos, 3));
    this.sparkPoints = new THREE.Points(sg, new THREE.PointsMaterial({
      color: 0xffb04a, size: 0.075, sizeAttenuation: true, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    }));
    this.sparkPoints.frustumCulled = false;
    this.sparkPoints.renderOrder = 8;
    scene.add(this.sparkPoints);
    for (let i = 0; i < N_SP; i++) this.sparks.list.push({ alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 0.5 });
  }

  clear() {
    for (const p of this.P) p.alive = false;
    this.geo.instanceCount = 0;
    for (const s of this.sparks.list) { s.alive = false; }
    const arr = this.spPos;
    for (let i = 0; i < arr.length; i++) arr[i] = -9999;
    this.sparkPoints.geometry.attributes.position.needsUpdate = true;
  }

  _emit(x, y, z, vx, vy, vz, o) {
    let p = null;
    for (let k = 0; k < MAX; k++) {
      const q = this.P[this.cursor]; this.cursor = (this.cursor + 1) % MAX;
      if (!q.alive) { p = q; break; }
    }
    if (!p) { p = this.P[this.cursor]; this.cursor = (this.cursor + 1) % MAX; }
    p.alive = true; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz;
    p.age = 0; p.life = o.life; p.s0 = o.s0; p.s1 = o.s1; p.a0 = o.a0;
    p.rot = (o.rot ?? this.rng() * 6.28); p.rotV = o.rotV ?? (this.rng() - 0.5) * 0.8;
    p.drag = o.drag ?? 1.9; p.rise = o.rise ?? 0.55; p.grow = o.grow ?? 0.72; p.fadeIn = o.fadeIn ?? 0.1;
    const t = o.tint || [1, 1, 1];
    p.r = t[0]; p.g = t[1]; p.b = t[2];
    return p;
  }

  // thick white tyre smoke from a wheel contact patch
  tyreSmoke(x, y, z, carVx, carVz, sidex, sidez, strength = 1) {
    const r = this.rng;
    const n = strength > 0.7 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const spread = 0.55 + r() * 1.25;
      this._emit(
        x + (r() - 0.5) * 0.34, y + 0.10 + r() * 0.12, z + (r() - 0.5) * 0.4,
        carVx * 0.22 + sidex * spread + (r() - 0.5) * 0.9,
        0.35 + r() * 0.75,
        carVz * 0.22 + sidez * spread + (r() - 0.5) * 0.9,
        {
          life: 1.25 + r() * 1.35, s0: 0.42 + r() * 0.25, s1: 2.5 + r() * 2.3, a0: (0.30 + r() * 0.22) * (0.55 + 0.45 * strength),
          tint: [0.94 + r() * 0.05, 0.95 + r() * 0.04, 0.97 + r() * 0.03],
          drag: 1.75 + r() * 0.5, rise: 0.42 + r() * 0.4, grow: 0.66, fadeIn: 0.07, rotV: (r() - 0.5) * 0.9,
        }
      );
    }
  }

  // fine rain spray thrown up behind the tyres at speed (rooster tails)
  spray(x, y, z, carVx, carVz, strength = 1) {
    const r = this.rng;
    this._emit(
      x + (r() - 0.5) * 0.3, y + 0.06, z + (r() - 0.5) * 0.3,
      carVx * 0.32 + (r() - 0.5) * 0.8, 0.55 + r() * 0.8 * strength, carVz * 0.32 + (r() - 0.5) * 0.8,
      {
        life: 0.55 + r() * 0.6, s0: 0.22 + r() * 0.18, s1: 1.15 + r() * 1.0, a0: 0.11 + r() * 0.07,
        tint: [0.86, 0.90, 0.95], drag: 2.3, rise: 0.25, grow: 0.8, fadeIn: 0.08, rotV: (r() - 0.5) * 0.6,
      }
    );
  }

  // impact dust / debris puff
  burst(x, y, z, nx, nz, strength = 1) {
    const r = this.rng;
    const n = Math.min(10, 3 + Math.floor(strength * 1.6));
    for (let i = 0; i < n; i++) {
      const sp = (0.8 + r() * 2.6) * (0.5 + strength);
      this._emit(x, y + 0.1 + r() * 0.3, z,
        nx * sp + (r() - 0.5) * 2.2, 0.6 + r() * 1.8, nz * sp + (r() - 0.5) * 2.2,
        {
          life: 0.7 + r() * 0.7, s0: 0.3 + r() * 0.25, s1: 1.4 + r() * 1.3, a0: 0.20 + r() * 0.14,
          tint: [0.88, 0.88, 0.86], drag: 2.4, rise: 0.15, grow: 0.74, fadeIn: 0.03, rotV: (r() - 0.5) * 1.8,
        });
    }
  }

  sparkBurst(x, y, z, nx, nz, strength = 1) {
    const r = this.rng, S = this.sparks;
    const n = Math.min(26, 6 + Math.floor(strength * 8));
    for (let i = 0; i < n; i++) {
      const s = S.list[S.cursor]; S.cursor = (S.cursor + 1) % S.N;
      s.alive = true; s.age = 0; s.life = 0.28 + r() * 0.5;
      s.x = x; s.y = y + r() * 0.15; s.z = z;
      const sp = 1.2 + r() * 4.5 * Math.min(2.4, 0.6 + strength);
      s.vx = (nx + (r() - 0.5) * 1.3) * sp; s.vy = 0.8 + r() * 2.8; s.vz = (nz + (r() - 0.5) * 1.3) * sp;
    }
  }

  update(dt) {
    // ---- puffs
    let n = 0;
    const ap = this.aPos.array, ad = this.aData.array, at = this.aTint.array;
    for (let i = 0; i < MAX; i++) {
      const p = this.P[i];
      if (!p.alive) continue;
      p.age += dt;
      if (p.age >= p.life) { p.alive = false; continue; }
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vz *= k; p.vy = p.vy * k + p.rise * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.rot += p.rotV * dt;
      const t = p.age / p.life;
      const grow = 1 - Math.pow(1 - t, 1.9);
      const size = p.s0 + (p.s1 - p.s0) * grow * (0.6 + 0.4 * p.grow + (1 - p.grow) * 0.5);
      const inA = Math.min(1, t / Math.max(0.001, p.fadeIn));
      const outA = Math.pow(Math.max(0, 1 - t), 1.55);
      const alpha = p.a0 * inA * outA;
      if (alpha < 0.003) continue;
      ap[n * 3] = p.x; ap[n * 3 + 1] = p.y; ap[n * 3 + 2] = p.z;
      ad[n * 4] = size; ad[n * 4 + 1] = p.rot; ad[n * 4 + 2] = alpha; ad[n * 4 + 3] = 0;
      at[n * 3] = p.r; at[n * 3 + 1] = p.g; at[n * 3 + 2] = p.b;
      n++;
    }
    this.geo.instanceCount = n;
    this.aPos.needsUpdate = true; this.aData.needsUpdate = true; this.aTint.needsUpdate = true;
    this.aPos.addUpdateRange?.(0, n * 3); // harmless if unsupported
    // ---- sparks
    const S = this.sparks, arr = this.spPos;
    for (let i = 0; i < S.N; i++) {
      const s = S.list[i];
      if (!s.alive) { arr[i * 3 + 1] = -9999; continue; }
      s.age += dt;
      if (s.age >= s.life) { s.alive = false; arr[i * 3 + 1] = -9999; continue; }
      s.vy -= 12.5 * dt; s.vx *= 0.985; s.vz *= 0.985;
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      if (s.y < 0.03) { s.y = 0.03; s.vy = Math.abs(s.vy) * 0.35; s.vx *= 0.6; s.vz *= 0.6; }
      arr[i * 3] = s.x; arr[i * 3 + 1] = s.y; arr[i * 3 + 2] = s.z;
    }
    this.sparkPoints.geometry.attributes.position.needsUpdate = true;
  }
}
