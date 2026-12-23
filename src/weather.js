import * as THREE from 'three';
import { rng32 } from './glb.js';

// ---------------------------------------------------------------- rain streaks
function makeRain(count = 2400) {
  const rng = rng32(4242);
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute('position', base.attributes.position);
  geo.setAttribute('uv', base.attributes.uv);
  const off = new Float32Array(count * 3), sp = new Float32Array(count), ln = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    off[i * 3] = rng() * 36; off[i * 3 + 1] = rng() * 20; off[i * 3 + 2] = rng() * 40;
    sp[i] = rng(); ln[i] = 0.35 + rng() * 0.75;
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
      uWind: { value: new THREE.Vector3(2.6, 0, 1.1) }, uOpacity: { value: 0.34 },
      uColor: { value: new THREE.Color(0xc7d4dc) },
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
        float len = aLen * (0.55 + aSpeed * 0.6);
        float wid = 0.011 + aLen * 0.009;
        vec3 vp = vc.xyz + side * position.x * wid + vdir * (position.y - 0.5) * len;
        float d = length(vc.xyz);
        vFade = smoothstep(0.6, 2.2, d) * (1.0 - smoothstep(22.0, 34.0, d) * 0.5);
        gl_Position = projectionMatrix * vec4(vp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uOpacity; uniform vec3 uColor;
      varying vec2 vUv; varying float vFade;
      void main() {
        float a = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        a *= 1.0 - abs(vUv.x - 0.5) * 1.6;
        gl_FragColor = vec4(uColor, a * uOpacity * vFade);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  mesh.name = 'rain';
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
    this.rain = makeRain(2400);
    this.group.add(this.rain);
    this.time = 0;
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

  setRainAmount(v) { this.rain.material.uniforms.uOpacity.value = 0.34 * v; }

  update(dt, camera) {
    this.time += dt;
    const ru = this.rain.material.uniforms;
    ru.uTime.value = this.time;
    ru.uCam.value.copy(camera.position);
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    for (const m of this.mists) {
      m.x += m.vx * dt; m.z += m.vz * dt;
      if (m.x > 26) m.x -= 52;
      if (m.z < -46) m.z += 72;
      const s = m.s;
      s.position.set(cx + m.x, cy + m.y + Math.sin(this.time * 0.21 + m.ph) * 0.6, cz + m.z);
      s.material.opacity = m.base * (0.8 + 0.2 * Math.sin(this.time * 0.33 + m.ph));
    }
  }
}
