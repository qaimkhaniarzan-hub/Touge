import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { shared } from './materials.js';

export const FOG_COLOR = 0x87969a;
export const FOG_DENSITY = 0.0058;

const _rp = new THREE.Vector3(), _rn = new THREE.Vector3(0, 1, 0);
const _rcamPos = new THREE.Vector3(), _rlook = new THREE.Vector3(), _rtarget = new THREE.Vector3(), _rview = new THREE.Vector3();
const _rrot = new THREE.Matrix4(), _rplane = new THREE.Plane(), _rclip = new THREE.Vector4(), _rq = new THREE.Vector4();
const _rawSun = new THREE.Vector3();

const SkyShader = {
  uniforms: {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color(0x33424d) },
    uMid: { value: new THREE.Color(0x64747d) },
    uHorizon: { value: new THREE.Color(0x9fadae) },
    uSunDir: { value: new THREE.Vector3(-0.42, 0.52, 0.74).normalize() },
    uClear: { value: 0.0 },
    uGlow: { value: 1.0 },
    uGlowTint: { value: new THREE.Color(0.95, 0.88, 0.76) },
  },
  vertexShader: `
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_Position.z = gl_Position.w;
    }
  `,
  fragmentShader: `
    uniform float uTime, uClear, uGlow; uniform vec3 uTop, uMid, uHorizon, uSunDir, uGlowTint;
    varying vec3 vDir;
    float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; } return s; }
    void main() {
      vec3 d = normalize(vDir);
      float h = clamp(d.y, -0.08, 1.0);

      vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
      col = mix(col, uTop, smoothstep(0.16, 0.82, h));

      float cov = 1.0 - smoothstep(0.10, 0.95, uClear);
      vec2 cuv = d.xz / (max(d.y, 0.02) + 0.24);
      float c1 = fbm(cuv * 1.35 + vec2(uTime * 0.006, uTime * 0.003));
      float c2 = fbm(cuv * 2.9 - vec2(uTime * 0.009, 1.7));
      float cloud = smoothstep(0.34, 0.78, c1 * 0.72 + c2 * 0.28);
      vec3 cloudDark = uTop * 0.82;
      vec3 cloudLit = mix(uHorizon, vec3(0.92, 0.94, 0.93), 0.55);
      vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.3, 0.85, c2 * 0.55 + c1 * 0.45));
      float cloudAmt = cloud * smoothstep(0.0, 0.18, h) * 0.82 * cov;
      col = mix(col, cloudCol, cloudAmt);

      float wisp = smoothstep(0.54, 0.86, fbm(cuv * 1.15 + vec2(uTime * 0.004 + 3.2, 1.1)));
      wisp *= smoothstep(0.03, 0.24, h) * (1.0 - 0.55 * smoothstep(0.45, 0.9, h));
      col = mix(col, mix(uHorizon, vec3(1.0), 0.5), wisp * 0.34 * uClear);

      float sd = max(dot(d, uSunDir), 0.0);
      col += uGlowTint * (pow(sd, 6.0) * 0.14 + pow(sd, 48.0) * 0.20) * uGlow * (0.55 + 0.45 * (1.0 - cloud * cov));
      col += uGlowTint * pow(sd, 220.0) * 0.45 * uClear;
      col += vec3(1.0, 0.97, 0.90) * pow(sd, 1400.0) * 2.2 * uClear;

      col = mix(col, uHorizon, smoothstep(0.10, -0.06, d.y) * mix(0.9, 0.78, uClear));

      col = mix(col, uHorizon * mix(0.72, 0.90, uClear), smoothstep(0.0, -0.08, d.y));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

const VolumetricShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSun: { value: new THREE.Vector2(0.5, 0.5) },
    uStrength: { value: 0.0 },
    uMist: { value: 0.6 },
    uTime: { value: 0 },
    uAspect: { value: 16 / 9 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uStrength, uMist, uTime, uAspect;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    float h12(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uStrength <= 0.001) { gl_FragColor = vec4(base, 1.0); return; }
      vec2 delta = vUv - uSun;
      float dist = length(delta);
      const int N = 24;
      float jit = h12(gl_FragCoord.xy + fract(uTime * 3.17) * 61.0) - 0.5;
      vec3 acc = vec3(0.0); float wsum = 0.0;
      for (int i = 1; i <= N; i++) {
        float fi = (float(i) + jit) / float(N);
        vec2 uv = vUv - delta * fi * 0.88;
        vec3 s = texture2D(tDiffuse, clamp(uv, vec2(0.0), vec2(1.0))).rgb;
        float m = smoothstep(0.92, 1.9, lum(s));
        float w = 1.0 - fi; w *= w;
        acc += s * m * w; wsum += w;
      }
      acc /= max(wsum, 1e-4);

      float ang = atan(delta.y * uAspect, delta.x);
      float streak = 0.58 + 0.42 * sin(ang * 27.0 + uTime * 0.11) * sin(ang * 9.0 - uTime * 0.17 + 1.3);
      float mask = 1.0 - smoothstep(0.72, 1.45, dist);
      vec3 rays = acc * vec3(1.0, 0.965, 0.90) * streak * mask * uStrength * (0.35 + 0.75 * uMist);
      gl_FragColor = vec4(base + rays, 1.0);
    }
  `,
};

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uSpeed: { value: 0 },
    uClarity: { value: 0 },
    uGrain: { value: 0.022 },
    uVignette: { value: 1.0 },
    uAspect: { value: 16 / 9 },
    uSat: { value: 1.10 },
    uShadowTint: { value: new THREE.Vector3(0.90, 0.985, 1.075) },
    uHighTint: { value: new THREE.Vector3(1.045, 1.012, 0.955) },
    uLift: { value: new THREE.Vector3(0.004, 0.008, 0.010) },
    uContrast: { value: 1.045 },
    uVig: { value: 0.76 },
    uBloom: { value: 0.0 },
    uAberration: { value: 0.55 },
    uStreak: { value: 0.0 },
    uRes: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uGrain, uVignette, uAspect, uSat, uContrast, uVig;
    uniform float uAberration, uStreak, uBloom, uClarity;
    uniform vec2 uRes;
    uniform vec3 uShadowTint, uHighTint, uLift;
    varying vec2 vUv;
    float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec2 uv = clamp(vUv, vec2(0.001), vec2(0.999));
      vec2 c = uv - 0.5;
      float r = length(c * vec2(1.0, 0.82));

      vec2 ca = c * (uAberration * 0.0034) * (0.25 + r * r * 3.0);

      float blur = uSpeed * smoothstep(0.22, 0.72, r) * 0.028;
      vec3 col = vec3(0.0);
      if (blur > 0.0004) {
        float tot = 0.0;
        for (int i = 0; i < 6; i++) {
          float t = float(i) / 5.0;
          float w = 1.0 - 0.55 * t;
          vec2 o = uv - c * blur * t;
          col.r += texture2D(tDiffuse, o + ca + c * blur * t * 0.02).r * w;
          col.g += texture2D(tDiffuse, o).g * w;
          col.b += texture2D(tDiffuse, o - ca - c * blur * t * 0.02).b * w;
          tot += w;
        }
        col /= tot;
      } else {
        col.r = texture2D(tDiffuse, uv + ca).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv - ca).b;
      }

      if (uStreak > 0.001) {
        vec3 st = vec3(0.0); float ws = 0.0;
        for (int i = 1; i <= 8; i++) {
          float fi = float(i);
          float w = exp(-fi * 0.34);
          float o = fi * fi * 0.0021 * (1.0 + uStreak * 0.6);
          vec3 a = texture2D(tDiffuse, uv + vec2(o, 0.0)).rgb;
          vec3 b = texture2D(tDiffuse, uv - vec2(o, 0.0)).rgb;
          st += (max(a - 0.72, 0.0) + max(b - 0.72, 0.0)) * w;
          ws += w;
        }
        st /= ws;
        col += st * vec3(0.55, 0.72, 1.0) * uStreak * 0.42;
      }

      if (uClarity > 0.001) {
        vec2 tx = 1.0 / max(uRes, vec2(1.0));
        vec3 nb = texture2D(tDiffuse, uv + vec2(tx.x, 0.0)).rgb
                + texture2D(tDiffuse, uv - vec2(tx.x, 0.0)).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, tx.y)).rgb
                + texture2D(tDiffuse, uv - vec2(0.0, tx.y)).rgb;
        vec3 wide = (nb * 0.25 + texture2D(tDiffuse, uv + tx * vec2(2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv - tx * vec2(2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv + tx * vec2(-2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv - tx * vec2(-2.0, 2.0)).rgb) / 5.0;
        vec3 hi = col - wide;
        float lc = lum(col);
        col += hi * uClarity * (0.55 + 0.45 * smoothstep(0.04, 0.45, lc)) * (1.0 - 0.55 * smoothstep(0.72, 0.98, lc));
      }

      float l = lum(col);

      col *= mix(uShadowTint, uHighTint, smoothstep(0.08, 0.72, l));

      float l2 = lum(col);
      col = mix(vec3(l2), col, uSat);

      col = max(col, 0.0);
      col = col * (1.0 + col * 0.16) / (1.0 + col * 0.86);
      col = (col - 0.5) * uContrast + 0.5;
      col = max(col, vec3(0.006));
      col += uLift;

      float vd = length(c * vec2(1.04, 1.0));
      float vig = smoothstep(0.86, 0.24, vd);
      col *= mix(1.0, uVig, (1.0 - vig) * uVignette);

      float g = hash12(floor(uv * uRes * 0.5) + fract(uTime * 5.31) * 91.7) - 0.5;
      col += g * uGrain * (1.0 - 0.45 * l);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

const DofShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uTexel: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
    uNear: { value: 0.12 },
    uFar: { value: 1900 },
    uStart: { value: 18.0 },
    uEnd: { value: 108.0 },
    uMaxBlur: { value: 2.8 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse, tDepth;
    uniform vec2 uTexel;
    uniform float uNear, uFar, uStart, uEnd, uMaxBlur;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float d = texture2D(tDepth, vUv).x;
      float dist = (uNear * uFar) / max(uFar - d * (uFar - uNear), 1e-4);
      float k = smoothstep(uStart, uEnd, dist);
      if (k > 0.004) {
        float radius = uMaxBlur * k;
        vec3 sum = col * 0.20;
        float ws = 0.20;
        for (int i = 0; i < 10; i++) {
          float fi = float(i) + 0.5;
          float a = fi * 2.399963;
          float r = sqrt(fi / 10.0) * radius;
          vec2 off = vec2(cos(a), sin(a)) * r * uTexel;
          sum += texture2D(tDiffuse, clamp(vUv + off, vec2(0.0), vec2(1.0))).rgb * 0.08;
          ws += 0.08;
        }
        col = sum / ws;
      }
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

class TougeGTAOPass extends GTAOPass {
  constructor(scene, camera, width, height) {
    super(scene, camera, width, height);
    this._depthMats = new Map();
    this._foliage = [];
    this._hidden = [];
  }

  overrideVisibility() {
    const scene = this.scene, cache = this._visibilityCache;
    scene.traverse((o) => {
      cache.set(o, o.visible);
      if (!o.visible) return;
      if (o.isPoints || o.isLine || o.isSprite) { o.visible = false; return; }
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (!m || m.transparent || m.alphaTest > 0 || m.depthWrite === false || m.isShaderMaterial) { o.visible = false; return; }
      }
    });
  }

  _depthMatFor(src) {
    let dm = this._depthMats.get(src);
    if (dm) return dm;
    const useAlpha = !!src.alphaMap;
    dm = new THREE.MeshDepthMaterial({
      depthPacking: THREE.BasicDepthPacking,
      map: useAlpha ? null : (src.map || null),
      alphaMap: useAlpha ? src.alphaMap : null,
      alphaTest: src.alphaTest || 0.5,
      side: src.side,
    });
    dm.colorWrite = false;
    this._depthMats.set(src, dm);
    return dm;
  }

  _renderFoliageDepth(renderer) {
    const fol = this._foliage, hid = this._hidden;
    fol.length = 0; hid.length = 0;
    this.scene.traverse((o) => {
      if (!o.visible || o.isSprite || o.isPoints || o.isLine) return;
      if (!o.isMesh) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m) return;
      if (m.alphaTest > 0 && !m.transparent && m.isMeshStandardMaterial) fol.push(o);
      else hid.push(o);
    });
    if (!fol.length) return;
    const swapped = [];
    let any = false;
    for (const o of hid) if (o.visible) { o.visible = false; any = true; }
    for (const o of fol) {
      if (o === this.scene.sky) continue;
      const src = o.material;
      const mats = Array.isArray(src) ? src : [src];
      let changed = false;
      const next = Array.isArray(src) ? mats.slice() : null;
      for (let i = 0; i < mats.length; i++) {
        if (mats[i].alphaTest > 0) {
          const dm = this._depthMatFor(mats[i]);
          if (next) next[i] = dm; else { swapped.push([o, src]); o.material = dm; changed = true; }
        }
      }
      if (next) {
        let diff = false;
        for (let i = 0; i < next.length; i++) if (next[i] !== mats[i]) diff = true;
        if (diff) { swapped.push([o, src]); o.material = next; changed = true; }
      }
      if (changed) any = true;
    }
    if (!any) { for (const o of hid) o.visible = true; return; }
    const prevAuto = renderer.shadowMap.autoUpdate;
    const prevClear = renderer.autoClear;
    renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = false;
    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(this.normalRenderTarget);
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(prevTarget);
    renderer.autoClear = prevClear;
    renderer.shadowMap.autoUpdate = prevAuto;
    for (let i = swapped.length - 1; i >= 0; i--) swapped[i][0].material = swapped[i][1];
    for (const o of hid) o.visible = true;
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
    this._renderFoliageDepth(renderer);
  }

  dispose() {
    for (const dm of this._depthMats.values()) dm.dispose();
    this._depthMats.clear();
    this.gtaoMaterial.dispose();
    this.blendMaterial.dispose();
    super.dispose();
  }
}

export class StageRenderer {
  constructor(container) {
    this.container = container;
    const r = this.renderer = new THREE.WebGLRenderer({
      antialias: false, powerPreference: 'high-performance', stencil: false, alpha: false,
      depth: true, preserveDrawingBuffer: false,
    });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.80;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.info.autoReset = false;

    r.debug.checkShaderErrors = false;
    container.appendChild(r.domElement);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.0);
    this.quality = 1;
    this.width = 1; this.height = 1;
    this._msaa = null;
    this._shadowSize = 0;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(FOG_COLOR, FOG_DENSITY);
    this.camera = new THREE.PerspectiveCamera(57, 16 / 9, 0.12, 1900);
    this.camera.position.set(0, 3, 8);

    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(1200, 48, 24),
      new THREE.ShaderMaterial({
        ...SkyShader, side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false,
      })
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    this.sky.name = 'sky';
    this.scene.add(this.sky);

    const hemi = this.hemi = new THREE.HemisphereLight(0xc6d8e0, 0x2c3627, 1.22);
    this.scene.add(hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xe6eef0, 0.58);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.near = 1; sc.far = 112; sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26;
    sun.shadow.bias = -0.0007; sun.shadow.normalBias = 0.09; sun.shadow.radius = 2.2;
    this.scene.add(sun); this.scene.add(sun.target);

    this.rim = new THREE.DirectionalLight(0x93adbc, 0.30);
    this.rim.position.set(18, 10, -24);
    this.scene.add(this.rim);
    this.sunOffset = new THREE.Vector3(-17, 52, 15);
    this.hemi = hemi;

    this.grade = new ShaderPass(GradeShader);
    this.volPass = null;
    this.composer = null;
    this.bloomPass = null;
    this.smaaPass = null;
    this.aoPass = null;
    this.dofPass = null;
    this._volBoost = 1;
    this._mist = 0.6;
    this._sunDirW = new THREE.Vector3(-0.42, 0.52, 0.74).normalize();
    this.envRT = null;
    this.envTexture = null;

    this.reflection = {
      enabled: false, rt: null, w: 0, h: 0, scale: 0.42, every: 1, frame: 0, updates: 0,
      cam: new THREE.PerspectiveCamera(57, 16 / 9, 0.12, 250),
      matrix: new THREE.Matrix4(),
      planeY: 0, ox: 0, oz: 0, strength: 1.0, far: 250,
      hide: [], onHide: null, lastMs: 0,

    };

    this.probe = {
      ready: false, cubeRT: null, cam: null, pmrem: null, rt: null, texture: null,
      size: 64, interval: 0.65, timer: 0, lastX: 1e9, lastY: 1e9, lastZ: 1e9,
      hide: [], onHide: null, updates: 0, lastMs: 0, enabled: false,
    };
  }

  async loadEnvironment(url, manager) {
    const tex = await new Promise((res, rej) => new RGBELoader(manager).load(url, res, undefined, rej));
    tex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();

    const rt = pmrem.fromEquirectangular(tex);
    this.envRT = rt;
    this.envTexture = rt.texture;
    this.scene.environment = rt.texture;
    this.scene.background = null;
    tex.dispose();
    pmrem.dispose();
    return rt.texture;
  }

  _buildComposer() {
    const r = this.renderer, w = this.width, h = this.height, q = this.quality, ultra = q >= 2;
    if (this.composer) {
      for (const p of this.composer.passes) {
        if (p === this.grade || !p.dispose) continue;
        try { p.dispose(); } catch (e) {}
      }
      this.composer.dispose();
      this.composer = null;
    }
    this.aoPass = null; this.dofPass = null; this.bloomPass = null; this.smaaPass = null; this.volPass = null;
    this._msaa = ultra;
    const bw = Math.max(1, Math.round(w * this.pixelRatio)), bh = Math.max(1, Math.round(h * this.pixelRatio));
    let rt;
    if (ultra) {
      rt = new THREE.WebGLRenderTarget(bw, bh, {
        type: THREE.HalfFloatType, format: THREE.RGBAFormat, samples: 4,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true, stencilBuffer: false,
      });
      rt.texture.name = 'composerMsaa';
    }
    const composer = this.composer = new EffectComposer(r, rt);
    composer.setSize(w, h);
    composer.addPass(new RenderPass(this.scene, this.camera));

    if (ultra) {
      const ao = this.aoPass = new TougeGTAOPass(this.scene, this.camera, bw, bh);
      ao.output = 0;
      ao.blendIntensity = 0.88;
      ao.updateGtaoMaterial({ radius: 1.1, distanceExponent: 1.35, thickness: 1.25, distanceFallOff: 0.9, scale: 1.0, samples: 16, screenSpaceRadius: false });
      ao.updatePdMaterial({ lumaPhi: 8, depthPhi: 2.2, normalPhi: 2.6, radius: 5, radiusExponent: 2, rings: 2, samples: 16 });
      composer.addPass(ao);
    }

    this.volPass = new ShaderPass(VolumetricShader);
    composer.addPass(this.volPass);

    const bloom = this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.34, 0.62, 1.0);
    composer.addPass(bloom);
    if (ultra) {
      this.dofPass = new ShaderPass(DofShader);
      composer.addPass(this.dofPass);
    }
    composer.addPass(new OutputPass());
    this.grade.uniforms.uAspect.value = w / Math.max(1, h);
    this.grade.uniforms.uRes.value.set(bw, bh);
    this.volPass.uniforms.uAspect.value = w / Math.max(1, h);
    composer.addPass(this.grade);
    try {
      const smaa = this.smaaPass = new SMAAPass(w, h);
      composer.addPass(smaa);
    } catch (e) { console.warn('SMAA unavailable', e); this.smaaPass = null; }
    this._applyQuality();
  }

  _applyQuality() {
    const q = this.quality, ultra = q >= 2;
    const R = this.reflection;
    if (this.width > 2 && this.composer && this._msaa !== ultra) { this._buildComposer(); return; }
    if (this.bloomPass) {
      this.bloomPass.threshold = ultra ? 0.88 : 1.0;
      this.bloomPass.strength = (ultra ? 0.50 : (q === 1 ? 0.34 : 0)) * (this.bloomBase ?? 1);
      this.bloomPass.radius = ultra ? 0.85 : 0.62;
      this.bloomPass.enabled = q >= 1;
      this.bloomPass.visible = q >= 1;
    }
    if (this.smaaPass) this.smaaPass.enabled = q >= 1;
    if (this.grade) {
      const gu = this.grade.uniforms, m = this.mode;
      this.grade.enabled = q >= 1;
      gu.uGrain.value = ultra ? 0.026 : 0.020;
      gu.uAberration.value = ultra ? 0.85 : 0.38;
      gu.uStreak.value = ultra ? 1.35 : 0.70;
      gu.uClarity.value = ultra ? 0.42 : 0;
      if (m) {
        const g = m.grade;
        gu.uSat.value = g.sat * (ultra ? 1.07 : 1.0);
        gu.uContrast.value = (g.contrast ?? 1.045) + (ultra ? 0.045 : 0.0);
        gu.uVig.value = Math.max(0.5, (g.vig ?? 0.76) - (ultra ? 0.07 : 0.0));
      }
    }
    if (this.volPass) {
      this.volPass.enabled = q >= 1;
      this.volPass.uniforms.uMist.value = (this._mist ?? 0.6) * (ultra ? 1.45 : 1.0);
    }
    this._volBoost = ultra ? 1.55 : 1.0;
    this.renderer.shadowMap.enabled = true;
    if (this.sun) {
      this.sun.castShadow = true;
      const size = ultra ? 2048 : (q === 1 ? 1024 : 512);
      if (this._shadowSize !== size) {
        if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
        this._shadowSize = size;
      }
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.radius = ultra ? 2.6 : 2.2;
      this.sun.shadow.normalBias = ultra ? 0.065 : 0.09;
    }
    shared.uReflBoost.value = ultra ? 1 : 0;
    if (R) {
      R.scale = ultra ? 1.0 : (q === 1 ? 0.40 : 0.30);
      R.every = ultra ? 1 : (q === 1 ? 2 : 4);
      if (this.width > 2) this._sizeReflection();
    }
  }

  setQuality(q) { this.quality = Math.max(0, Math.min(2, q)); this._applyQuality(); }

  setMode(m) {
    if (!m) return;
    this.mode = m;
    const su = this.sky.material.uniforms;
    su.uTop.value.set(m.sky.top); su.uMid.value.set(m.sky.mid); su.uHorizon.value.set(m.sky.horizon);
    su.uClear.value = m.sky.clear; su.uGlow.value = m.sky.glow;
    su.uGlowTint.value.setRGB(m.sky.glowTint[0], m.sky.glowTint[1], m.sky.glowTint[2]);
    su.uSunDir.value.set(m.sky.sunDir[0], m.sky.sunDir[1], m.sky.sunDir[2]).normalize();
    this.scene.fog.color.set(m.fog); this.scene.fog.density = m.fogDensity;
    this.renderer.toneMappingExposure = m.exposure;
    this.hemi.color.set(m.hemi.sky); this.hemi.groundColor.set(m.hemi.ground); this.hemi.intensity = m.hemi.intensity;
    this.sun.color.set(m.sun.color); this.sun.intensity = m.sun.intensity;
    this.sunOffset.set(m.sun.offset[0], m.sun.offset[1], m.sun.offset[2]);
    this.rim.color.set(m.rim.color); this.rim.intensity = m.rim.intensity;
    this.rim.position.set(-m.sun.offset[0] * 0.9, 12, -24);
    const gu = this.grade.uniforms;
    gu.uShadowTint.value.set(m.grade.shadow[0], m.grade.shadow[1], m.grade.shadow[2]);
    gu.uHighTint.value.set(m.grade.high[0], m.grade.high[1], m.grade.high[2]);
    const lift = m.grade.lift || [0.004, 0.008, 0.010];
    gu.uLift.value.set(lift[0], lift[1], lift[2]);
    this.bloomBase = m.bloom ?? 1.0;
    this._mist = m.mistScale != null ? m.mistScale : 0.6;
    this._sunDirW.set(m.sky.sunDir[0], m.sky.sunDir[1], m.sky.sunDir[2]).normalize();
    this._applyQuality();
  }

  _sizeReflection() {
    const R = this.reflection;
    if (!R) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const w = Math.max(96, Math.round(size.x * R.scale));
    const h = Math.max(64, Math.round(size.y * R.scale));
    if (R.rt && R.w === w && R.h === h) return;
    if (R.rt) R.rt.dispose();
    R.rt = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType, format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      depthBuffer: true, stencilBuffer: false, generateMipmaps: false,
    });
    R.rt.texture.name = 'planarReflection';
    R.w = w; R.h = h;
    shared.uReflMap.value = R.rt.texture;
  }

  _renderReflection() {
    const R = this.reflection, cam = this.camera, rc = R.cam, r = this.renderer;
    if (!R.rt) this._sizeReflection();
    if (!R.rt) return;
    cam.updateMatrixWorld();
    _rp.set(R.ox, R.planeY, R.oz);
    cam.getWorldPosition(_rcamPos);
    _rrot.extractRotation(cam.matrixWorld);

    _rview.subVectors(_rp, _rcamPos).reflect(_rn).negate().add(_rp);
    _rlook.set(0, 0, -1).applyMatrix4(_rrot).add(_rcamPos);
    _rtarget.subVectors(_rp, _rlook).reflect(_rn).negate().add(_rp);
    rc.position.copy(_rview);
    rc.up.set(0, 1, 0).applyMatrix4(_rrot).reflect(_rn);
    rc.lookAt(_rtarget);
    rc.near = cam.near; rc.far = R.far;
    rc.updateMatrixWorld();
    rc.matrixWorldInverse.copy(rc.matrixWorld).invert();
    rc.projectionMatrix.copy(cam.projectionMatrix);

    _rplane.setFromNormalAndCoplanarPoint(_rn, _rp).applyMatrix4(rc.matrixWorldInverse);
    _rclip.set(_rplane.normal.x, _rplane.normal.y, _rplane.normal.z, _rplane.constant);
    const pm = rc.projectionMatrix.elements;
    _rq.x = (Math.sign(_rclip.x) + pm[8]) / pm[0];
    _rq.y = (Math.sign(_rclip.y) + pm[9]) / pm[5];
    _rq.z = -1.0;
    _rq.w = (1.0 + pm[10]) / pm[14];
    _rclip.multiplyScalar(2.0 / _rclip.dot(_rq));
    pm[2] = _rclip.x; pm[6] = _rclip.y; pm[10] = _rclip.z + 1.0 - 0.003; pm[14] = _rclip.w;
    rc.projectionMatrixInverse.copy(rc.projectionMatrix).invert();

    const hid = [];
    for (const o of R.hide) if (o && o.visible) { o.visible = false; hid.push(o); }
    if (R.onHide) R.onHide(true);
    const prevAuto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    const t0 = performance.now();
    r.setRenderTarget(R.rt);
    r.render(this.scene, rc);
    r.setRenderTarget(null);
    r.shadowMap.autoUpdate = prevAuto;
    if (R.onHide) R.onHide(false);
    for (const o of hid) o.visible = true;
    R.lastMs = performance.now() - t0;
    R.updates++;

    R.matrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    R.matrix.multiply(rc.projectionMatrix);
    R.matrix.multiply(rc.matrixWorldInverse);
    shared.uReflMatrix.value.copy(R.matrix);
    shared.uReflOrigin.value.set(R.ox, R.planeY, R.oz);
    shared.uReflParams.value.set(R.enabled ? R.strength : 0, 1 / R.w, 1 / R.h, R.planeY);
  }

  initProbe() {
    const P = this.probe;
    if (P.ready) return P.texture;
    const r = this.renderer, cs = P.size;
    P.cubeRT = new THREE.WebGLCubeRenderTarget(cs, {
      type: THREE.HalfFloatType, format: THREE.RGBAFormat, generateMipmaps: false,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    P.cubeRT.texture.name = 'probeCube';
    P.cam = new THREE.CubeCamera(0.35, 320, P.cubeRT);
    P.pmrem = new THREE.PMREMGenerator(r);

    const prev = r.getRenderTarget();
    for (let f = 0; f < 6; f++) { r.setRenderTarget(P.cubeRT, f); r.clear(true, true, true); }
    r.setRenderTarget(prev);
    P.rt = P.pmrem.fromCubemap(P.cubeRT.texture);
    P.texture = P.rt.texture;
    P.texture.name = 'probePMREM';
    P.ready = true;
    return P.texture;
  }

  updateProbe(scene, x, y, z) {
    const P = this.probe, r = this.renderer;
    if (!P.ready) return false;
    const t0 = performance.now();
    P.cam.position.set(x, y, z);
    P.cam.updateMatrixWorld(true);
    const hid = [];
    for (const o of P.hide) if (o && o.visible) { o.visible = false; hid.push(o); }
    if (P.onHide) P.onHide(true);
    const prevAuto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    const sx = this.sky.position.x, sz = this.sky.position.z;
    this.sky.position.set(x, 0, z);
    P.cam.update(r, scene);
    this.sky.position.set(sx, 0, sz);
    r.shadowMap.autoUpdate = prevAuto;
    if (P.onHide) P.onHide(false);
    for (const o of hid) o.visible = true;
    P.rt = P.pmrem.fromCubemap(P.cubeRT.texture, P.rt);
    P.texture = P.rt.texture;
    P.lastX = x; P.lastY = y; P.lastZ = z;
    P.updates++; P.lastMs = performance.now() - t0;
    return true;
  }

  resize(w, h) {
    this.width = w; this.height = h;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(w, h, false);
    if (!this.composer) this._buildComposer();
    else {
      this.composer.setPixelRatio(this.pixelRatio);
      this.composer.setSize(w, h);
      this.grade.uniforms.uAspect.value = w / Math.max(1, h);
    }
    const bw = Math.max(1, Math.round(w * this.pixelRatio)), bh = Math.max(1, Math.round(h * this.pixelRatio));
    this.grade.uniforms.uRes.value.set(bw, bh);
    if (this.volPass) this.volPass.uniforms.uAspect.value = w / Math.max(1, h);
    this._sizeReflection();
  }

  setPixelRatio(pr) { this.pixelRatio = pr; this.resize(this.width, this.height); }

  updateShadow(target) {
    const s = this.sun, o = this.sunOffset;
    s.target.position.set(target.x, target.y, target.z);
    s.position.set(target.x + o.x, target.y + o.y, target.z + o.z);
    s.target.updateMatrixWorld();
  }

  render(dt) {
    if (!this.composer) this._buildComposer();
    const t = performance.now() * 0.001;
    this.sky.material.uniforms.uTime.value = t;
    this.sky.position.set(this.camera.position.x, 0, this.camera.position.z);
    if (this.volPass) {
      this.volPass.uniforms.uTime.value = t;

      const cam = this.camera;
      cam.updateMatrixWorld();
      _rawSun.copy(this._sunDirW).transformDirection(cam.matrixWorldInverse);
      const vu = this.volPass.uniforms;
      if (_rawSun.z < -0.05) {
        const inv = 1 / Math.max(0.35, -_rawSun.z);
        vu.uSun.value.set(_rawSun.x * inv * 0.5 + 0.5, _rawSun.y * inv * 0.5 + 0.5);
        const facing = Math.min(1, Math.max(0, -_rawSun.z * 2.2));
        vu.uStrength.value = 0.34 * facing * (0.35 + 0.65 * (this._mist ?? 0.6)) * this._volBoost;
      } else vu.uStrength.value = 0;
    }
    if (this.dofPass && this.aoPass) {
      const du = this.dofPass.uniforms;
      const bw = Math.max(1, this.width * this.pixelRatio), bh = Math.max(1, this.height * this.pixelRatio);
      du.tDepth.value = this.aoPass.depthTexture;
      du.uTexel.value.set(1 / bw, 1 / bh);
      du.uNear.value = this.camera.near;
      du.uFar.value = this.camera.far;
      du.uEnd.value = 108;
      du.uStart.value = 18;
      du.uMaxBlur.value = 2.8 * Math.max(0.5, bh / 720);
    }
    this.renderer.info.reset();
    this.composer.render(dt);

    const R = this.reflection;
    if (R && R.enabled && R.rt) {

      const info = this.renderer.info.render;
      const calls = info.calls, tris = info.triangles, pts = info.points, lines = info.lines;
      if (R.every <= 1 || (R.frame % R.every) === 0) this._renderReflection();
      R.frame++;
      info.calls = calls; info.triangles = tris; info.points = pts; info.lines = lines;
    }
  }
}
