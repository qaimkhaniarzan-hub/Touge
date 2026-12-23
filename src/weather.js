import * as THREE from 'three';
import { rng32 } from './glb.js';

// ---------------------------------------------------------------- rain streaks
function makeRain(count = 2800) {
  const rng = rng32(4242);
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute('position', base.attributes.position);
  geo.setAttribute('uv', base.attributes.uv);
  const off = new Float32Array(count * 3), sp = new Float32Array(count), ln = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    off[i * 3] = rng() * 36; off[i * 3 + 1] = rng() * 20; off[i * 3 + 2] = rng() * 40;
    sp[i] = rng(); ln[i] = 0.2 + rng() * rng() * 0.72;
  }
  geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(off, 3));
  geo.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(sp, 1));
  geo.setAttribute('aLen', new THREE.InstancedBufferAttribute(ln, 1));
  geo.instanceCount = count;
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, fog: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 }, uCam: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector3(2.6, 0, 1.1) }, uOpacity: { value: 0.26 },
      uColor: { value: new THREE.Color(0xbccad2) },
    },
    vertexShader: /* glsl */`
      attribute vec3 aOffset; attribute float aSpeed; attribute float aLen;
      uniform float uTime; uniform vec3 uCam; uniform vec3 uWind;
      varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv;
        float fall = 19.0 + aSpeed * 13.0;
        vec3 vel = vec3(uWind.x, -fall, uWind.z);
        vec3 p = aOffset + vel * uTime;
        p.x = mod(p.x, 36.0) - 18.0;
        p.z = mod(p.z, 40.0) - 20.0;
        p.y = mod(p.y, 20.0) - 6.0;
        vec3 world = uCam + p;
        vec4 vc = viewMatrix * vec4(world, 1.0);
        vec3 vdir = normalize((viewMatrix * vec4(vel, 0.0)).xyz);
        vec3 side = normalize(cross(vdir, vec3(0.0, 0.0, 1.0)) + vec3(1e-5, 0.0, 0.0));
        float len = aLen * (0.6 + aSpeed * 0.62);
        float wid = 0.008 + aLen * 0.0085;
        vec3 vp = vc.xyz + side * position.x * wid + vdir * (position.y - 0.5) * len;
        float d = length(vc.xyz);
        // fade at the lens, soften into the mist far ahead
        vFade = smoothstep(0.7, 2.4, d) * (1.0 - smoothstep(24.0, 36.0, d) * 0.55);
        gl_Position = projectionMatrix * vec4(vp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uOpacity; uniform vec3 uColor;
      varying vec2 vUv; varying float vFade;
      void main() {
        // tapered streak: bright head, thin tail
        float a = smoothstep(0.0, 0.34, vUv.y) * smoothstep(1.0, 0.58, vUv.y);
        float across = 1.0 - abs(vUv.x - 0.5) * 2.0;
        a *= across * across;
        vec3 col = uColor * (0.82 + 0.34 * vUv.y);
        gl_FragColor = vec4(col, a * uOpacity * vFade);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  mesh.name = 'rain';
  return mesh;
}

// ---------------------------------------------------------------- rain impact ripples on the tarmac
class SplashField {
  constructor(scene, count = 90) {
    this.N = count;
    this.rng = rng32(771);
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = this.geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    geo.setAttribute('uv', base.attributes.uv);
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    this.aData = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3); // size, age01, alpha
    this.aPos.setUsage(THREE.DynamicDrawUsage); this.aData.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('iPos', this.aPos);
    geo.setAttribute('iData', this.aData);
    geo.instanceCount = 0;
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: true, fog: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: {},
      vertexShader: /* glsl */`
        attribute vec3 iPos; attribute vec3 iData;
        varying vec2 vUv; varying float vAge; varying float vAlpha;
        void main() {
          vUv = uv; vAge = iData.y; vAlpha = iData.z;
          // flat ring lying on the road surface (plane x -> x, plane y -> z)
          vec3 wp = iPos + vec3(position.x, 0.0, position.y) * iData.x;
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }
      `,
      fragmentShader: /* glsl */`
        varying vec2 vUv; varying float vAge; varying float vAlpha;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float k = vAge;
          float rad = mix(0.10, 0.84, sqrt(k));
          // expanding ring + quick central crown that dies early
          float ring = smoothstep(0.24, 0.0, abs(d - rad)) * (1.0 - smoothstep(0.78, 1.0, rad));
          float core = (1.0 - smoothstep(0.0, rad + 0.02, d)) * (1.0 - smoothstep(0.0, 0.42, k));
          float fade = (1.0 - k) * (1.0 - k);
          float a = (ring * 0.9 + core * 0.55) * fade * vAlpha;
          gl_FragColor = vec4(vec3(0.70, 0.80, 0.86), a);
        }
      `,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    this.mesh.name = 'rainSplash';
    scene.add(this.mesh);
    this.list = [];
    for (let i = 0; i < count; i++) this.list.push({ alive: false, x: 0, y: 0, z: 0, age: 0, life: 0.4, size: 0.2, alpha: 0.7 });
    this.cursor = 0;
  }

  spawn(x, y, z) {
    const r = this.rng;
    let p = null;
    for (let k = 0; k < this.N; k++) {
      const q = this.list[this.cursor]; this.cursor = (this.cursor + 1) % this.N;
      if (!q.alive) { p = q; break; }
    }
    if (!p) return;
    p.alive = true; p.x = x; p.y = y; p.z = z; p.age = 0;
    p.life = 0.24 + r() * 0.24;
    p.size = 0.11 + r() * 0.15;
    p.alpha = 0.34 + r() * 0.28;
  }

  update(dt) {
    let n = 0;
    const ap = this.aPos.array, ad = this.aData.array;
    for (let i = 0; i < this.N; i++) {
      const p = this.list[i];
      if (!p.alive) continue;
      p.age += dt;
      if (p.age >= p.life) { p.alive = false; continue; }
      ap[n * 3] = p.x; ap[n * 3 + 1] = p.y; ap[n * 3 + 2] = p.z;
      ad[n * 3] = p.size; ad[n * 3 + 1] = p.age / p.life; ad[n * 3 + 2] = p.alpha;
      n++;
    }
    this.geo.instanceCount = n;
    this.aPos.needsUpdate = true; this.aData.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- drifting blossom petals
// Soft pink petal flakes tumbling through the near field: a single instanced draw, fully GPU animated
// (no per-frame CPU loop), wrapping in a box around the camera.
function makePetals(count = 520) {
  const rng = rng32(31337);
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute('position', base.attributes.position);
  geo.setAttribute('uv', base.attributes.uv);
  const off = new Float32Array(count * 3), sd = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    off[i * 3] = rng() * 32; off[i * 3 + 1] = rng() * 14; off[i * 3 + 2] = rng() * 32;
    sd[i * 4] = rng();                 // fall speed / phase
    sd[i * 4 + 1] = 0.055 + rng() * 0.075; // size
    sd[i * 4 + 2] = rng();             // spin phase
    sd[i * 4 + 3] = rng();             // sway / brightness
  }
  geo.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 3));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(sd, 4));
  geo.instanceCount = count;
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, fog: false,
    blending: THREE.NormalBlending, side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uAmount: { value: 0 },
      uTint: { value: new THREE.Color(1.0, 0.82, 0.88) },
    },
    vertexShader: /* glsl */`
      attribute vec3 aOff; attribute vec4 aSeed;
      uniform float uTime, uAmount; uniform vec3 uCam;
      varying vec2 vUv; varying float vShade; varying float vAlpha;
      void main() {
        vUv = uv;
        float ph = aSeed.x * 6.283;
        float sz = aSeed.y;
        float fall = 0.55 + aSeed.x * 0.75;
        vec3 p = aOff;
        // wind drift + sinusoidal flutter; wrap in a 32 x 14 x 32 box centred on the camera
        p.x += sin(uTime * (0.7 + aSeed.w * 0.5) + ph) * 0.85 + uTime * 0.55;
        p.z += cos(uTime * (0.55 + aSeed.x * 0.4) + ph * 1.7) * 0.7 + uTime * 0.28;
        p.y -= uTime * fall;
        p.x = mod(p.x, 32.0) - 16.0;
        p.z = mod(p.z, 32.0) - 16.0;
        p.y = mod(p.y, 14.0) - 3.5;
        vec3 world = uCam + p;
        vec4 vc = viewMatrix * vec4(world, 1.0);
        // tumble: spin the quad around its normal and flutter the ribbon in 3D
        float sp = uTime * (1.6 + aSeed.z * 2.6) + aSeed.z * 6.283;
        vec3 lp = vec3(position.x, position.y, 0.0);
        lp.y *= 0.62 + 0.25 * sin(sp * 0.7);
        lp = vec3(lp.x * cos(sp) - lp.y * sin(sp) * 0.75, lp.x * sin(sp) * 0.45 + lp.y * cos(sp), lp.x * sin(sp * 0.9) * 0.35);
        vc.xyz += lp * sz * 1.5;
        float d = length(vc.xyz);
        float vis = step(aSeed.x, max(uAmount, 0.001) + 0.02);
        vAlpha = vis * smoothstep(0.7, 1.9, d) * (1.0 - smoothstep(12.0, 18.0, d)) * (0.62 + 0.34 * aSeed.w);
        vShade = 0.72 + 0.28 * sin(sp * 1.3 + ph);
        gl_Position = projectionMatrix * vc;
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uTint;
      varying vec2 vUv; varying float vShade; varying float vAlpha;
      void main() {
        // petal: rounded teardrop with a pinch at the base
        vec2 q = (vUv - 0.5) * 2.0;
        float r = length(q * vec2(1.0, 0.86));
        float notch = smoothstep(0.10, 0.0, length(q - vec2(0.0, 0.62))) * 0.35;
        float a = smoothstep(0.86, 0.34, r + notch);
        vec3 col = mix(vec3(0.86, 0.60, 0.70), vec3(1.0, 0.93, 0.95), smoothstep(-0.4, 0.6, q.y)) * uTint;
        col *= 0.76 + 0.34 * vShade;
        gl_FragColor = vec4(col, a * vAlpha);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 8;
  mesh.name = 'petals';
  return mesh;
}

// ---------------------------------------------------------------- low mist sheets
let mistTex = null;
function getMistTexture() {
  if (mistTex) return mistTex;
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 64, 4, 128, 64, 124);
  g.addColorStop(0, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.26)');
  g.addColorStop(0.8, 'rgba(255,255,255,0.07)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.save(); ctx.translate(128, 64); ctx.scale(1, 0.5); ctx.translate(-128, -64);
  ctx.fillRect(0, 0, 256, 128);
  ctx.restore();
  mistTex = new THREE.CanvasTexture(c);
  return mistTex;
}

export class Weather {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group(); this.group.name = 'weather';
    scene.add(this.group);
    this.rain = makeRain(2800);
    this.group.add(this.rain);
    this.petals = makePetals(520);
    this.group.add(this.petals);
    this.splashes = new SplashField(scene, 90);
    this.rainAmt = 1; this.petalAmt = 0; this.mistScale = 1;
    this.time = 0;
    this.spawnAcc = 0;
    this._f = {};
    // drifting mist sheets
    const rng = rng32(909);
    this.mists = [];
    const tex = getMistTexture();
    for (let i = 0; i < 18; i++) {
      const m = new THREE.SpriteMaterial({
        map: tex, color: 0xdfe5e4, transparent: true, opacity: 0.05 + rng() * 0.065,
        depthWrite: false, depthTest: true, fog: false, blending: THREE.NormalBlending,
        rotation: (rng() - 0.5) * 0.5,
      });
      const s = new THREE.Sprite(m);
      const sx = 16 + rng() * 22, sy = sx * (0.32 + rng() * 0.16);
      s.scale.set(sx, sy, 1);
      s.renderOrder = 5;
      this.group.add(s);
      this.mists.push({
        s, x: (rng() - 0.5) * 46, y: -1.5 + rng() * 9, z: -40 + rng() * 62,
        vx: 0.5 + rng() * 1.1, vz: -0.25 - rng() * 0.5, base: s.material.opacity,
        ph: rng() * 6.28,
      });
    }
  }

  setRainAmount(v) {
    this.rainAmt = Math.max(0, Math.min(1, v));
    this.rain.material.uniforms.uOpacity.value = 0.26 * this.rainAmt;
    this.rain.visible = this.rainAmt > 0.01;
  }

  // Apply a MODES entry: rain streaks, splash spawn rate, mist tint/coverage and airborne petals.
  setMode(m) {
    if (!m) return;
    this.setRainAmount(m.rain);
    this.petalAmt = m.petals || 0;
    const pu = this.petals.material.uniforms;
    pu.uAmount.value = this.petalAmt;
    this.petals.visible = this.petalAmt > 0.01;
    if (m.id === 'fuji') pu.uTint.value.setRGB(1.0, 0.86, 0.90);
    else if (m.id === 'sakura') pu.uTint.value.setRGB(1.0, 0.80, 0.87);
    else pu.uTint.value.setRGB(1.0, 0.82, 0.88);
    this.mistScale = m.mistScale ?? 1;
    for (const mm of this.mists) {
      mm.s.material.color.set(m.mist ?? 0xdfe5e4);
      mm.s.material.opacity = mm.base * this.mistScale;
    }
  }

  update(dt, camera, road, playerS) {
    this.time += dt;
    const ru = this.rain.material.uniforms;
    ru.uTime.value = this.time;
    ru.uCam.value.copy(camera.position);
    const ptu = this.petals.material.uniforms;
    ptu.uTime.value = this.time;
    ptu.uCam.value.copy(camera.position);
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    for (const m of this.mists) {
      m.x += m.vx * dt; m.z += m.vz * dt;
      if (m.x > 26) m.x -= 52;
      if (m.z < -46) m.z += 72;
      const s = m.s;
      s.position.set(cx + m.x, cy + m.y + Math.sin(this.time * 0.21 + m.ph) * 0.6, cz + m.z);
      s.material.opacity = m.base * this.mistScale * (0.8 + 0.2 * Math.sin(this.time * 0.33 + m.ph));
    }
    // rain impacts on the tarmac ahead of the car (uses the real road frame, so rings sit on the surface)
    if (road && playerS !== undefined) {
      this.spawnAcc += dt * 78 * this.rainAmt;
      let guard = 0;
      const r = this.splashes.rng, f = this._f;
      while (this.spawnAcc >= 1 && guard++ < 5) {
        this.spawnAcc -= 1;
        const s = playerS - 3 + r() * r() * 34;
        const lat = -4.15 + r() * 8.3;
        road.frameAt(s, f);
        const d = lat;
        const y = f.y + 0.012 - Math.abs(d) * 0.006 + (1 - Math.abs(d) / 4.3) * 0.035 + 0.012;
        this.splashes.spawn(f.x + f.rx * d, y, f.z + f.rz * d);
      }
    }
    this.splashes.update(dt);
  }
}
