import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

export const FOG_COLOR = 0x87969a;
export const FOG_DENSITY = 0.0092;

// ------------------------------------------------------------------ procedural overcast sky dome
const SkyShader = {
  uniforms: {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color(0x33424d) },
    uMid: { value: new THREE.Color(0x64747d) },
    uHorizon: { value: new THREE.Color(0x9fadae) },
    uSunDir: { value: new THREE.Vector3(-0.42, 0.52, 0.74).normalize() },
  },
  vertexShader: /* glsl */`
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_Position.z = gl_Position.w; // always at far plane
    }
  `,
  fragmentShader: /* glsl */`
    uniform float uTime; uniform vec3 uTop, uMid, uHorizon, uSunDir;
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
      // vertical gradient: horizon pale mist, zenith brooding slate
      vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
      col = mix(col, uTop, smoothstep(0.16, 0.82, h));
      // layered overcast cloud deck projected onto the dome
      vec2 cuv = d.xz / (max(d.y, 0.02) + 0.24);
      float c1 = fbm(cuv * 1.35 + vec2(uTime * 0.006, uTime * 0.003));
      float c2 = fbm(cuv * 2.9 - vec2(uTime * 0.009, 1.7));
      float cloud = smoothstep(0.34, 0.78, c1 * 0.72 + c2 * 0.28);
      vec3 cloudDark = uTop * 0.82;
      vec3 cloudLit = mix(uHorizon, vec3(0.92, 0.94, 0.93), 0.55);
      vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.3, 0.85, c2 * 0.55 + c1 * 0.45));
      float cloudAmt = cloud * smoothstep(0.0, 0.18, h) * 0.82;
      col = mix(col, cloudCol, cloudAmt);
      // veiled sun glow through the cloud deck
      float sd = max(dot(d, uSunDir), 0.0);
      col += vec3(0.95, 0.88, 0.76) * (pow(sd, 6.0) * 0.14 + pow(sd, 48.0) * 0.20) * (0.55 + 0.45 * (1.0 - cloud));
      // heavy horizon haze
      col = mix(col, uHorizon, smoothstep(0.10, -0.06, d.y));
      // below the horizon, fade to deep misty valley tone
      col = mix(col, uHorizon * 0.72, smoothstep(0.0, -0.08, d.y));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

// ------------------------------------------------------------------ final lens grade (post-sRGB)
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uSpeed: { value: 0 },
    uFlash: { value: 0 },
    uGrain: { value: 0.022 },
    uVignette: { value: 1.0 },
    uAspect: { value: 16 / 9 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uFlash, uGrain, uVignette, uAspect;
    varying vec2 vUv;
    float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec2 uv = clamp(vUv, vec2(0.001), vec2(0.999));
      vec2 c = uv - 0.5;
      // radial speed streaks toward the frame edges (wet-lens rush)
      float r = length(c * vec2(1.0, 0.82));
      float blur = uSpeed * smoothstep(0.22, 0.72, r) * 0.028;
      vec3 col = vec3(0.0);
      if (blur > 0.0004) {
        float tot = 0.0;
        for (int i = 0; i < 6; i++) {
          float t = float(i) / 5.0;
          float w = 1.0 - 0.55 * t;
          vec2 o = uv - c * blur * t;
          col.r += texture2D(tDiffuse, o + c * blur * t * 0.02).r * w;
          col.g += texture2D(tDiffuse, o).g * w;
          col.b += texture2D(tDiffuse, o - c * blur * t * 0.02).b * w;
          tot += w;
        }
        col /= tot;
      } else {
        col = texture2D(tDiffuse, uv).rgb;
      }
      // ---- filmic cinema grade: inky cool shadows, soft warm highlights, controlled contrast
      float l = lum(col);
      // split tone
      vec3 shadowTint = vec3(0.90, 0.985, 1.075);
      vec3 highTint = vec3(1.045, 1.012, 0.955);
      col *= mix(shadowTint, highTint, smoothstep(0.08, 0.72, l));
      // saturation lift (modest, cinematic)
      float l2 = lum(col);
      col = mix(vec3(l2), col, 1.10);
      // S-curve for rich blacks + punchy mids, never crushed to pure black
      col = clamp(col, 0.0, 1.0);
      vec3 sc = col * col * (3.0 - 2.0 * col);
      col = mix(col, sc, 0.22);
      col = (col - 0.5) * 1.045 + 0.5;
      col = max(col, vec3(0.006));
      col += vec3(0.004, 0.008, 0.010); // misty lifted toes
      // ---- vignette: soft lens falloff
      float vd = length(c * vec2(1.04, 1.0));
      float vig = smoothstep(0.86, 0.24, vd);
      col *= mix(1.0, 0.76, (1.0 - vig) * uVignette);
      // ---- fine film grain
      float g = hash12(uv * vec2(1920.0, 1080.0) + fract(uTime * 5.31) * 91.7) - 0.5;
      col += g * uGrain * (1.0 - 0.45 * l);
      // ---- impact flash
      col = mix(col, vec3(1.0, 0.93, 0.85), clamp(uFlash, 0.0, 1.0) * 0.42);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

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
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.info.autoReset = false;
    container.appendChild(r.domElement);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.35);
    this.quality = 2;
    this.width = 1; this.height = 1;
    this.effects = []; // {speed, flash} callbacks from gameplay (smoke etc. read camera)

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(FOG_COLOR, FOG_DENSITY);
    this.camera = new THREE.PerspectiveCamera(57, 16 / 9, 0.12, 1900);
    this.camera.position.set(0, 3, 8);

    // ---- procedural overcast sky dome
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

    // ---- lights: diffuse overcast dome; weak directional for form & soft contact shadows
    const hemi = this.hemi = new THREE.HemisphereLight(0xc6d5dc, 0x283224, 1.04);
    this.scene.add(hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xe6eef0, 0.66);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.near = 1; sc.far = 140; sc.left = -30; sc.right = 30; sc.top = 30; sc.bottom = -30;
    sun.shadow.bias = -0.0009; sun.shadow.normalBias = 0.085; sun.shadow.radius = 2.6;
    this.scene.add(sun); this.scene.add(sun.target);
    // cool rim from behind to separate silhouettes from the mist
    this.rim = new THREE.DirectionalLight(0x93adbc, 0.30);
    this.rim.position.set(18, 10, -24);
    this.scene.add(this.rim);
    this.sunOffset = new THREE.Vector3(-17, 52, 15);
    this.hemi = hemi;

    this.grade = new ShaderPass(GradeShader);
    this.composer = null;
    this.bloomPass = null;
    this.smaaPass = null;
    this.envRT = null;
    this.envTexture = null;
  }

  async loadEnvironment(url, manager) {
    const tex = await new Promise((res, rej) => new RGBELoader(manager).load(url, res, undefined, rej));
    tex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    // the raw misty morning HDRI is very bright: reduce it for reflection use only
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
    const r = this.renderer, w = this.width, h = this.height;
    if (this.composer) {
      this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose();
      this.composer = null;
    }
    const composer = this.composer = new EffectComposer(r);
    composer.setPixelRatio(this.pixelRatio);
    composer.setSize(w, h);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bloom = this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.18, 0.5, 0.95);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    this.grade.uniforms.uAspect.value = w / Math.max(1, h);
    composer.addPass(this.grade);
    try {
      const smaa = this.smaaPass = new SMAAPass(w, h);
      composer.addPass(smaa);
    } catch (e) { console.warn('SMAA unavailable', e); this.smaaPass = null; }
    this._applyQuality();
  }

  _applyQuality() {
    const q = this.quality;
    if (this.bloomPass) {
      this.bloomPass.strength = q === 2 ? 0.18 : (q === 1 ? 0.13 : 0.08);
      this.bloomPass.enabled = q >= 1;
    }
    if (this.smaaPass) this.smaaPass.enabled = q === 2;
    this.renderer.shadowMap.enabled = q >= 1;
    if (this.sun) {
      this.sun.castShadow = q >= 1;
      this.sun.shadow.mapSize.set(q === 2 ? 2048 : 1024, q === 2 ? 2048 : 1024);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
    this.grade.uniforms.uGrain.value = q === 0 ? 0.014 : 0.022;
  }

  setQuality(q) { this.quality = Math.max(0, Math.min(2, q)); this._applyQuality(); }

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
    this.renderer.info.reset();
    this.composer.render(dt);
  }
}
