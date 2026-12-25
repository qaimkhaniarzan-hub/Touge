import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { shared } from './materials.js';

export const FOG_COLOR = 0x87969a;
export const FOG_DENSITY = 0.0058;

// scratch objects for the planar-reflection camera (mirror across the local road plane) and the probe
const _rp = new THREE.Vector3(), _rn = new THREE.Vector3(0, 1, 0);
const _rcamPos = new THREE.Vector3(), _rlook = new THREE.Vector3(), _rtarget = new THREE.Vector3(), _rview = new THREE.Vector3();
const _rrot = new THREE.Matrix4(), _rplane = new THREE.Plane(), _rclip = new THREE.Vector4(), _rq = new THREE.Vector4();

// ------------------------------------------------------------------ procedural overcast sky dome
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
      // vertical gradient: horizon pale mist, zenith brooding slate
      vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
      col = mix(col, uTop, smoothstep(0.16, 0.82, h));
      // layered cloud deck projected onto the dome (fades out as the mode turns clear)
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
      // fair-weather wisps & a thin veil drifting high across the clear blue
      float wisp = smoothstep(0.54, 0.86, fbm(cuv * 1.15 + vec2(uTime * 0.004 + 3.2, 1.1)));
      wisp *= smoothstep(0.03, 0.24, h) * (1.0 - 0.55 * smoothstep(0.45, 0.9, h));
      col = mix(col, mix(uHorizon, vec3(1.0), 0.5), wisp * 0.34 * uClear);
      // sun glow (veiled by cloud when overcast) and a clean disc on clear mornings
      float sd = max(dot(d, uSunDir), 0.0);
      col += uGlowTint * (pow(sd, 6.0) * 0.14 + pow(sd, 48.0) * 0.20) * uGlow * (0.55 + 0.45 * (1.0 - cloud * cov));
      col += uGlowTint * pow(sd, 220.0) * 0.45 * uClear;
      col += vec3(1.0, 0.97, 0.90) * pow(sd, 1400.0) * 2.2 * uClear;
      // heavy horizon haze
      col = mix(col, uHorizon, smoothstep(0.10, -0.06, d.y) * mix(0.9, 0.78, uClear));
      // below the horizon, fade to deep misty valley tone
      col = mix(col, uHorizon * mix(0.72, 0.90, uClear), smoothstep(0.0, -0.08, d.y));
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
    uSat: { value: 1.10 },
    uShadowTint: { value: new THREE.Vector3(0.90, 0.985, 1.075) },
    uHighTint: { value: new THREE.Vector3(1.045, 1.012, 0.955) },
    uLift: { value: new THREE.Vector3(0.004, 0.008, 0.010) },
    uContrast: { value: 1.045 },
    uVig: { value: 0.76 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uFlash, uGrain, uVignette, uAspect, uSat, uContrast, uVig;
    uniform vec3 uShadowTint, uHighTint, uLift;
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
      // split tone (per-mode palette)
      col *= mix(uShadowTint, uHighTint, smoothstep(0.08, 0.72, l));
      // saturation lift (modest, cinematic)
      float l2 = lum(col);
      col = mix(vec3(l2), col, uSat);
      // S-curve for rich blacks + punchy mids, never crushed to pure black
      col = clamp(col, 0.0, 1.0);
      vec3 sc = col * col * (3.0 - 2.0 * col);
      col = mix(col, sc, 0.22);
      col = (col - 0.5) * uContrast + 0.5;
      col = max(col, vec3(0.006));
      col += uLift; // misty lifted toes
      // ---- vignette: soft lens falloff
      float vd = length(c * vec2(1.04, 1.0));
      float vig = smoothstep(0.86, 0.24, vd);
      col *= mix(1.0, uVig, (1.0 - vig) * uVignette);
      // ---- fine film grain
      float g = hash12(uv * vec2(1920.0, 1080.0) + fract(uTime * 5.31) * 91.7) - 0.5;
      col += g * uGrain * (1.0 - 0.45 * l);
      // ---- impact flash
      col = mix(col, vec3(1.0, 0.93, 0.85), clamp(uFlash, 0.0, 1.0) * 0.42);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

// ------------------------------------------------------------------ tail-light screen burn-in
// The AE86's red tail lamps leave a phosphor-like afterglow on the frame: a half-resolution HDR
// feedback buffer extracts the saturated red (in linear light, before the grade), lets it spread
// slowly like burn-in on an OLED panel and fades it over a couple of seconds. The glow is added
// back to the linear frame so Bloom picks it up too, and it lives in screen space, so it lingers
// where the lamps were even after the car slides or the camera swings round.
const BurnExtractShader = {
  uniforms: {
    tScene: { value: null }, tPrev: { value: null },
    uTexel: { value: new THREE.Vector2(1 / 512, 1 / 256) },
    uDecay: { value: 0.99 }, uInject: { value: 0.05 }, uSpread: { value: 1.0 }, uMix: { value: 0.16 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tScene, tPrev;
    uniform vec2 uTexel;
    uniform float uDecay, uInject, uSpread, uMix;
    varying vec2 vUv;
    vec3 extractRed(vec2 uv) {
      vec3 c = texture2D(tScene, uv).rgb;
      float m = max(c.g, c.b);
      // only genuinely red, bright light counts: tail lamps, not the orange of brake discs or sky
      float r = max(0.0, c.r - m * 2.3 - 0.30);
      r = min(r, 3.2);
      return vec3(r, r * 0.14, r * 0.045);
    }
    vec3 blur9(sampler2D t, vec2 uv, vec2 px) {
      vec3 s = texture2D(t, uv).rgb * 0.25;
      s += (texture2D(t, uv + vec2(px.x, 0.0)).rgb + texture2D(t, uv - vec2(px.x, 0.0)).rgb
          + texture2D(t, uv + vec2(0.0, px.y)).rgb + texture2D(t, uv - vec2(0.0, px.y)).rgb) * 0.125;
      s += (texture2D(t, uv + px).rgb + texture2D(t, uv - px).rgb
          + texture2D(t, uv + vec2(px.x, -px.y)).rgb + texture2D(t, uv + vec2(-px.x, px.y)).rgb) * 0.0625;
      return s;
    }
    void main() {
      vec2 px = uTexel * uSpread;
      vec3 prev = texture2D(tPrev, vUv).rgb;
      vec3 blurred = blur9(tPrev, vUv, px);
      prev = mix(prev, blurred, uMix);
      vec3 src = extractRed(vUv) * 0.40
        + (extractRed(vUv + vec2(uTexel.x, 0.0)) + extractRed(vUv - vec2(uTexel.x, 0.0))
         + extractRed(vUv + vec2(0.0, uTexel.y)) + extractRed(vUv - vec2(0.0, uTexel.y))) * 0.15;
      vec3 burn = prev * uDecay + src * uInject;
      burn = min(burn, vec3(5.5));
      gl_FragColor = vec4(burn, 1.0);
    }
  `,
};
const BurnCompositeShader = {
  uniforms: {
    tScene: { value: null }, tGlow: { value: null },
    uTexel: { value: new THREE.Vector2(1 / 512, 1 / 256) },
    uStrength: { value: 0.9 }, uRadius: { value: 2.4 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tScene, tGlow;
    uniform vec2 uTexel;
    uniform float uStrength, uRadius;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tScene, vUv).rgb;
      vec2 px = uTexel * uRadius;
      vec3 g = texture2D(tGlow, vUv).rgb * 0.36;
      g += (texture2D(tGlow, vUv + vec2(px.x, 0.0)).rgb + texture2D(tGlow, vUv - vec2(px.x, 0.0)).rgb
          + texture2D(tGlow, vUv + vec2(0.0, px.y)).rgb + texture2D(tGlow, vUv - vec2(0.0, px.y)).rgb) * 0.12;
      g += (texture2D(tGlow, vUv + px).rgb + texture2D(tGlow, vUv - px).rgb
          + texture2D(tGlow, vUv + vec2(px.x, -px.y)).rgb + texture2D(tGlow, vUv + vec2(-px.x, px.y)).rgb) * 0.04;
      c += g * uStrength;
      gl_FragColor = vec4(c, 1.0);
    }
  `,
};

class TailBurnPass extends Pass {
  constructor() {
    super();
    this.needsSwap = true;
    this.enabled = true;
    this.gain = 1.0;              // master multiplier (debug / pause)
    this.carGain = 1.0;           // per-car lamp strength (AE86 1.0, R34 ~0.6)
    this.boost = 1.0;             // transient boost while braking hard
    this.aw = 0; this.ah = 0; this.read = 0;
    this.accum = [null, null];
    this.extractMat = new THREE.ShaderMaterial({ ...BurnExtractShader, depthTest: false, depthWrite: false });
    this.compositeMat = new THREE.ShaderMaterial({ ...BurnCompositeShader, depthTest: false, depthWrite: false });
    this.fsq = new FullScreenQuad(this.extractMat);
    this.fsq2 = new FullScreenQuad(this.compositeMat);
  }

  setSize(w, h) {
    const aw = Math.max(64, Math.ceil(w * 0.5)), ah = Math.max(36, Math.ceil(h * 0.5));
    if (aw === this.aw && ah === this.ah && this.accum[0]) return;
    for (let i = 0; i < 2; i++) {
      if (this.accum[i]) this.accum[i].dispose();
      this.accum[i] = new THREE.WebGLRenderTarget(aw, ah, {
        type: THREE.HalfFloatType, format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
        depthBuffer: false, stencilBuffer: false, generateMipmaps: false,
      });
      this.accum[i].texture.name = 'tailBurn' + i;
    }
    this.aw = aw; this.ah = ah; this.read = 0;
    const inv = new THREE.Vector2(1 / aw, 1 / ah);
    this.extractMat.uniforms.uTexel.value.copy(inv);
    this.compositeMat.uniforms.uTexel.value.copy(inv);
  }

  render(renderer, writeBuffer, readBuffer, deltaTime) {
    if (!this.accum[0]) this.setSize(readBuffer.width, readBuffer.height);
    const dt = Math.min(Math.max(deltaTime || 0.016, 0.001), 0.1);
    const a = this.accum[this.read], b = this.accum[1 - this.read];
    // slow phosphor decay (≈2.4 s time constant) with a much quicker build-up (≈0.3 s) so brakes
    // light the halo immediately while the afterglow hangs around for a few seconds afterwards
    const tauDecay = 2.4, tauBuild = 0.30;
    const decay = Math.exp(-dt / tauDecay);
    // steady state = src * inject / (1 - decay) = src * gain when inject = gain * (1 - decay) * tauDecay / tauBuild
    const gain = this.gain * this.carGain * this.boost;
    const eu = this.extractMat.uniforms;
    eu.tScene.value = readBuffer.texture; eu.tPrev.value = a.texture;
    eu.uDecay.value = decay;
    eu.uInject.value = gain * (1 - decay) * (tauDecay / tauBuild);
    eu.uMix.value = 0.16;
    eu.uSpread.value = 1.0;
    this.fsq.material = this.extractMat;
    renderer.setRenderTarget(b);
    this.fsq.render(renderer);
    const cu = this.compositeMat.uniforms;
    cu.tScene.value = readBuffer.texture; cu.tGlow.value = b.texture;
    cu.uStrength.value = 0.72;
    cu.uRadius.value = 2.4;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.fsq2.material = this.compositeMat;
    this.fsq2.render(renderer);
    this.read = 1 - this.read;
  }

  dispose() {
    for (let i = 0; i < 2; i++) if (this.accum[i]) { this.accum[i].dispose(); this.accum[i] = null; }
    this.extractMat.dispose(); this.compositeMat.dispose();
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
    // Linking ~70 programs is expensive on older D3D11 drivers and the default per-program info-log
    // query forces ANGLE to finish each link one by one (multi-second stalls). We validate shaders in
    // development; shipping with this off lets the driver batch links and start much faster.
    r.debug.checkShaderErrors = false;
    container.appendChild(r.domElement);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.0);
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
    const hemi = this.hemi = new THREE.HemisphereLight(0xc6d8e0, 0x2c3627, 1.22);
    this.scene.add(hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xe6eef0, 0.58);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.near = 1; sc.far = 112; sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26;
    sun.shadow.bias = -0.0007; sun.shadow.normalBias = 0.09; sun.shadow.radius = 2.2;
    this.scene.add(sun); this.scene.add(sun.target);
    // cool rim from behind to separate silhouettes from the mist
    this.rim = new THREE.DirectionalLight(0x93adbc, 0.30);
    this.rim.position.set(18, 10, -24);
    this.scene.add(this.rim);
    this.sunOffset = new THREE.Vector3(-17, 52, 15);
    this.hemi = hemi;

    this.grade = new ShaderPass(GradeShader);
    this.tailBurn = new TailBurnPass();
    this.composer = null;
    this.bloomPass = null;
    this.smaaPass = null;
    this.envRT = null;
    this.envTexture = null;

    // ---- planar reflection for the wet road: the pass is mirrored about the road plane under the car
    // and rendered into a small HDR target after the main pass; the road shader samples it next frame
    // with ripple distortion and a roughness-dependent vertical smear.
    this.reflection = {
      enabled: false, rt: null, w: 0, h: 0, scale: 0.42, every: 1, frame: 0, updates: 0,
      cam: new THREE.PerspectiveCamera(57, 16 / 9, 0.12, 250),
      matrix: new THREE.Matrix4(),
      planeY: 0, ox: 0, oz: 0, strength: 1.0, far: 250,
      hide: [], onHide: null, lastMs: 0,
    };
    // ---- dynamic environment probe for car paint / glass: a tiny cube capture turned into a PMREM
    // (CubeUV height 256, material envMap swapped before warm-up so nothing recompiles at runtime)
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
    if (this.tailBurn) composer.addPass(this.tailBurn);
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
      this.bloomPass.strength = (q === 2 ? 0.18 : (q === 1 ? 0.13 : 0.08)) * (this.bloomBase ?? 1);
      this.bloomPass.enabled = q >= 1;
    }
    if (this.smaaPass) this.smaaPass.enabled = q === 2;
    // Shadows stay enabled on every tier: toggling them flips USE_SHADOWMAP in every material and
    // would force the driver to recompile the whole scene when adaptive quality steps down.
    // Low tier simply renders a smaller shadow map.
    this.renderer.shadowMap.enabled = true;
    if (this.sun) {
      this.sun.castShadow = true;
      const size = q === 2 ? 1024 : 512;
      if (this._shadowSize !== size) {
        if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
        this._shadowSize = size;
      }
      this.sun.shadow.mapSize.set(size, size);
    }
    this.grade.uniforms.uGrain.value = q === 0 ? 0.014 : 0.022;
    const R = this.reflection;
    if (R) {
      // the mirror is blurred by the road shader, so it is rendered small and refreshed at 1/2..1/4 cadence
      R.scale = q === 2 ? 0.40 : (q === 1 ? 0.34 : 0.28);
      R.every = q === 2 ? 2 : (q === 1 ? 3 : 4);
      if (this.width > 2) this._sizeReflection();
    }
  }

  setQuality(q) { this.quality = Math.max(0, Math.min(2, q)); this._applyQuality(); }

  // Apply a complete look (sky, fog, exposure, lights, lens grade) from a MODES entry.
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
    gu.uSat.value = m.grade.sat;
    gu.uShadowTint.value.set(m.grade.shadow[0], m.grade.shadow[1], m.grade.shadow[2]);
    gu.uHighTint.value.set(m.grade.high[0], m.grade.high[1], m.grade.high[2]);
    const lift = m.grade.lift || [0.004, 0.008, 0.010];
    gu.uLift.value.set(lift[0], lift[1], lift[2]);
    gu.uContrast.value = m.grade.contrast ?? 1.045;
    gu.uVig.value = m.grade.vig ?? 0.76;
    this.bloomBase = m.bloom ?? 1.0;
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
    // mirror the camera position, view target and up vector across the plane y = planeY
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
    // oblique near plane at the mirror: geometry below the road is clipped, not mirrored on top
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
    shared.uReflParams.value.set(R.strength, 1 / R.w, 1 / R.h, R.planeY);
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
    // touch every face so the cube texture exists, then prime the CubeUV target so the car materials can
    // be compiled against its texture during warm-up (same 256 px CubeUV layout on every later update)
    const prev = r.getRenderTarget();
    for (let f = 0; f < 6; f++) { r.setRenderTarget(P.cubeRT, f); r.clear(true, true, true); }
    r.setRenderTarget(prev);
    P.rt = P.pmrem.fromCubemap(P.cubeRT.texture);
    P.texture = P.rt.texture;
    P.texture.name = 'probePMREM';
    P.ready = true;
    return P.texture;
  }

  // Capture the surroundings around (x, y, z) into the car paint probe. Call at a modest cadence.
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
    this.renderer.info.reset();
    this.composer.render(dt);
    // planar mirror for the next frame (kept out of the main HDR buffer's pass list on purpose)
    const R = this.reflection;
    if (R && R.enabled && R.rt) {
      // the mirror is auxiliary work: keep renderer.info reporting the visible frame only
      const info = this.renderer.info.render;
      const calls = info.calls, tris = info.triangles, pts = info.points, lines = info.lines;
      if (R.every <= 1 || (R.frame % R.every) === 0) this._renderReflection();
      R.frame++;
      info.calls = calls; info.triangles = tris; info.points = pts; info.lines = lines;
    }
  }
}
