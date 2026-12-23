import * as THREE from 'three';

export const TEX = 'assets/touge/textures/';
export const MODELS = 'assets/touge/models_opt/';
export const CAR_URL = 'assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb';
export const SKY_URL = 'assets/touge/sky/kloofendal_misty_morning_puresky_4k.hdr';

export const NOISE_GLSL = /* glsl */`
vec2 hash22(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453123); }
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(12.0, 1.0)), d = hash21(i + vec2(13.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; }
  return s;
}
`;

// Shared time/weather uniforms (updated each frame from main).
export const shared = {
  uTime: { value: 0 },
  uRain: { value: 1 },       // 0..1 rain wetness
  uHeadlights: { value: 1 },
};

function loadTex(manager, url, srgb = false, repeat = true, aniso = 8) {
  const t = new THREE.TextureLoader(manager).load(url);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = aniso;
  return t;
}

export function createRoadMaterial(manager) {
  const map = loadTex(manager, TEX + 'asphalt_03_Diffuse_2k.jpg', true);
  const nor = loadTex(manager, TEX + 'asphalt_03_nor_gl_2k.jpg', false);
  const arm = loadTex(manager, TEX + 'asphalt_03_arm_2k.jpg', false);
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughnessMap: arm,
    color: 0x77828f,
    roughness: 1.0, metalness: 0.0, envMapIntensity: 0.8,
    normalScale: new THREE.Vector2(1.3, 1.3),
  });
  const uniforms = { uTime: shared.uTime, uRain: shared.uRain };
  mat.userData.uniforms = uniforms;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uRain = uniforms.uRain;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aRoad;\nvarying vec2 vRoad;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoad = aRoad;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uTime; uniform float uRain; varying vec2 vRoad;
float g_puddle, g_wet, g_paint, g_rut, g_edge;
${NOISE_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
{
  float lat = vRoad.x, sd = vRoad.y;
  // ---- wetness: rain-soaked asphalt everywhere, shallow standing water in the hollows & ruts
  float wn1 = fbm(vec2(lat * 0.42 + 4.0, sd * 0.058));
  float wn2 = fbm(vec2(lat * 1.55 + 1.3, sd * 0.23) + 31.7);
  float wn = wn1 * 0.72 + wn2 * 0.28;
  float crown = smoothstep(0.0, 1.8, 3.9 - abs(lat));
  float rut = exp(-pow((abs(lat) - 1.55) / 0.48, 2.0)) * (0.45 + 0.55 * smoothstep(0.3, 0.62, fbm(vec2(lat * 1.8, sd * 0.1) + 5.0)));
  // puddles gather along the low crown edges and wheel ruts; broken up by fine noise
  float puddle = smoothstep(0.595, 0.665, wn + 0.045 * (1.0 - crown) + 0.065 * rut);
  puddle *= smoothstep(0.34, 0.58, wn2 + 0.16);
  puddle = clamp(puddle * uRain, 0.0, 1.0);
  float wet = clamp(uRain * (0.72 + 0.22 * rut + 0.12 * wn2), 0.0, 1.0);
  // ---- road paint: double yellow centre + yellow edge lines, procedural & crisp
  float aa = fwidth(lat) * 1.15 + 0.004;
  float mC = 1.0 - smoothstep(0.048, 0.048 + aa, abs(abs(lat) - 0.15));
  float mE = 1.0 - smoothstep(0.062, 0.062 + aa, abs(abs(lat) - 3.72));
  float wear = fbm(vec2(lat * 2.3, sd * 0.45) + 9.0);
  float chip = vnoise(vec2(lat * 13.0, sd * 2.8));
  float paint = clamp(mC + mE, 0.0, 1.0) * smoothstep(0.16, 0.42, wear + 0.34) * (0.72 + 0.28 * chip);
  // ---- colours: cold, dark rain-darkened asphalt
  vec3 asph = diffuseColor.rgb;
  float lum = dot(asph, vec3(0.30, 0.52, 0.18));
  asph = mix(asph, vec3(lum), 0.62) * vec3(0.62, 0.70, 0.80);
  asph *= mix(1.0, 0.56, wet);
  asph *= mix(1.0, 0.46, puddle);
  // damp gravel / moss creeping in from the very edges
  float edge = smoothstep(3.62, 4.24, abs(lat));
  float en = fbm(vec2(lat * 2.2, sd * 0.5) + 3.0);
  asph = mix(asph, asph * vec3(0.56, 0.66, 0.42) + vec3(0.008, 0.014, 0.004), edge * smoothstep(0.25, 0.7, en) * 0.9);
  vec3 paintCol = vec3(0.84, 0.49, 0.022) * (0.68 + 0.32 * wear);
  asph = mix(asph, paintCol, paint * 0.96);
  diffuseColor.rgb = asph;
  g_puddle = puddle; g_wet = wet; g_paint = paint; g_rut = rut; g_edge = edge;
}`)
      .replace('#include <roughnessmap_fragment>', /* glsl */`#include <roughnessmap_fragment>
{
  float base = roughnessFactor;
  float rough = base * 0.76 + 0.04;
  rough = mix(rough, 0.30 + 0.16 * (1.0 - vnoise(vRoad * vec2(0.8, 0.5))), g_wet);
  rough = mix(rough, 0.045 + 0.035 * (1.0 - g_wet), g_puddle);
  rough = mix(rough, 0.24, g_paint * 0.85);
  roughnessFactor = clamp(rough, 0.035, 1.0);
}`)
      .replace('#include <normal_fragment_maps>', /* glsl */`#include <normal_fragment_maps>
{
  vec3 gn = normalize(vNormal);
  normal = normalize(mix(normal, gn, clamp(g_puddle * 0.9 + g_wet * 0.22, 0.0, 0.95)));
  // rain rings + wind shimmer on standing water
  vec2 rp = vRoad;
  vec2 rgrad = vec2(0.0);
  float t = uTime;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 q = rp * vec2(2.1, 1.85) + vec2(fi * 17.3, fi * 9.7);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 h = hash22(id + fi * 3.1);
    vec2 c = (h - 0.5) * 0.55;
    float ph = fract(t * (0.55 + 0.45 * h.x) + h.y * 7.0);
    vec2 dv = f - c; float dl = length(dv) + 1e-4;
    float rad = ph * 0.44;
    float ring = sin((dl - rad) * 62.0) * smoothstep(0.07, 0.0, abs(dl - rad)) * (1.0 - ph) * step(0.45, h.y);
    rgrad += (dv / dl) * ring;
  }
  vec2 wsh = vec2(vnoise(vec2(rp.x * 2.6 + t * 0.22, rp.y * 2.2)) - 0.5,
                  vnoise(vec2(rp.x * 2.6 + 7.0, rp.y * 2.2 - t * 0.18)) - 0.5);
  vec3 pw = vec3(rgrad.x * 0.085 + wsh.x * 0.02, 0.0, rgrad.y * 0.085 + wsh.y * 0.02) * uRain;
  normal = normalize(normal + (viewMatrix * vec4(pw, 0.0)).xyz * (g_puddle * 1.0 + g_wet * 0.08));
}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  // wet-road sheen: standing water picks up a strong grazing-angle sky reflection
  reflectedLight.indirectSpecular *= 1.0 + g_puddle * 1.15 + g_wet * 0.18 + g_paint * 0.35;`);
  };
  mat.customProgramCacheKey = () => 'touge-road-v4';
  return mat;
}

export function createTerrainMaterial(manager) {
  const map = loadTex(manager, TEX + 'grass_ground_Diffuse_2k.jpg', true);
  const nor = loadTex(manager, TEX + 'grass_ground_nor_gl_2k.jpg', false);
  const arm = loadTex(manager, TEX + 'grass_ground_arm_2k.jpg', false);
  const rockMap = loadTex(manager, TEX + 'mossy_rock_Diffuse_2k.jpg', true);
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughnessMap: arm,
    roughness: 1.0, metalness: 0.0, envMapIntensity: 0.34,
    normalScale: new THREE.Vector2(1.45, 1.45),
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRockMap = { value: rockMap };
    shader.uniforms.uTime = shared.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aMix;\nvarying vec2 vMix;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uRockMap; uniform float uTime; varying vec2 vMix;
${NOISE_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
{
  // vMix.x = rockiness 0..1, vMix.y = hollow / occlusion darkening
  vec2 uv = vMapUv;
  float blotch = fbm(uv * 1.7 + 3.0);
  // lush rain-fed mountain grass: drive the scanned ground toward deep saturated greens
  vec3 grass = diffuseColor.rgb;
  float gl = dot(grass, vec3(0.3, 0.55, 0.15));
  grass = mix(grass, vec3(gl), 0.35);
  grass *= vec3(0.37, 0.59, 0.34);
  grass *= mix(vec3(0.70, 0.80, 0.72), vec3(1.14, 1.05, 0.90), blotch);
  // yellowed / dry tufts on the crest, dark moss in the hollows
  grass = mix(grass, grass * vec3(1.06, 0.96, 0.64), smoothstep(0.52, 0.9, blotch) * 0.35 * (1.0 - vMix.x));
  grass *= mix(1.0, 0.55, clamp(vMix.y, 0.0, 1.0));
  // mossy rock strata
  vec3 rock = texture2D(uRockMap, uv * vec2(0.86, 0.86) + vec2(0.13, 0.57)).rgb;
  float rl = dot(rock, vec3(0.3, 0.5, 0.2));
  rock = mix(rock, vec3(rl), 0.3) * vec3(0.36, 0.40, 0.385) * (0.7 + 0.5 * fbm(uv * 4.1));
  float rm = smoothstep(0.56, 0.9, vMix.x + 0.24 * (fbm(uv * 3.3 + 11.0) - 0.5));
  vec3 col = mix(grass, rock, rm);
  diffuseColor.rgb = col;
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor * 0.92, 0.42, 1.0);`);
  };
  mat.customProgramCacheKey = () => 'touge-terrain-v4';
  return mat;
}

export function createMetalMaterial(manager) {
  // procedural galvanised spangle + streaked weathering roughness map
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(128, 128);
  let s = 1234567;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return ((s >>> 8) & 0xffff) / 0xffff; };
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const i = (y * 128 + x) * 4;
    const streak = (Math.sin(y * 0.9 + Math.sin(x * 0.11) * 3.0) * 0.5 + 0.5) * 0.25;
    const v = Math.max(0, Math.min(1, 0.62 + streak + (rnd() - 0.5) * 0.35));
    img.data[i] = 255; img.data[i + 1] = Math.round(v * 255); img.data[i + 2] = 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const roughTex = new THREE.CanvasTexture(c);
  roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;
  roughTex.repeat.set(1, 3);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x7f8b91, metalness: 0.82, roughness: 0.62, roughnessMap: roughTex,
    envMapIntensity: 1.0, side: THREE.DoubleSide,
  });
  return mat;
}

// Foliage material for the custom-built conifers (fir twig atlas, alpha-cut cards).
export function createFoliageMaterial(manager) {
  const dir = TEX + 'foliage/';
  const map = loadTex(manager, dir + 'fir_tree_01_twig_diff_2k.jpg', true, false);
  const nor = loadTex(manager, dir + 'fir_tree_01_twig_nor_gl_2k.jpg', false, false);
  const alpha = loadTex(manager, dir + 'fir_tree_01_twig_alpha_2k.jpg', false, false);
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, alphaMap: alpha, alphaTest: 0.42, side: THREE.DoubleSide,
    roughness: 0.9, metalness: 0.0, color: 0x8da58e, envMapIntensity: 0.36,
    normalScale: new THREE.Vector2(0.7, 0.7),
  });
  mat.onBeforeCompile = (shader) => {
    // darken the underside / lower branch tiers for depth (uses vertex colour as AO)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aShade;\nvarying float vShade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShade = aShade;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vShade;')
      .replace('#include <map_fragment>', `#include <map_fragment>
  {
    // deep evergreen: pull the scanned lime-green toward cold fir green & apply crown AO
    float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.84, 0.55), 0.44);
    diffuseColor.rgb *= mix(0.68, 1.24, vShade);
  }`);
  };
  mat.customProgramCacheKey = () => 'touge-foliage-v4';
  return mat;
}

export function createBarkMaterial(manager) {
  const dir = TEX + 'foliage/';
  const map = loadTex(manager, dir + 'fir_tree_01_bark_diff_2k.jpg', true);
  const nor = loadTex(manager, dir + 'fir_tree_01_bark_nor_gl_2k.jpg', false);
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughness: 0.9, metalness: 0.0, color: 0x746a5f, envMapIntensity: 0.4,
  });
  return mat;
}

// Distant LOD conifer material: solid, alpha-free tiers shaded dark evergreen with needle texture.
export function createFarConiferMaterial(manager) {
  const dir = TEX + 'foliage/';
  const map = loadTex(manager, dir + 'fir_tree_01_twig_diff_2k.jpg', true, false);
  const mat = new THREE.MeshStandardMaterial({
    map, roughness: 0.95, metalness: 0.0, color: 0x768c7c, envMapIntensity: 0.32,
    vertexColors: true, side: THREE.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.86, 0.56), 0.38);
      }`);
  };
  mat.customProgramCacheKey = () => 'touge-farconifer-v4';
  return mat;
}

export function createRockMaterialFromGLTF(mat) {
  // scanned mossy rock: damp, cool stone with lichen green, gently lifted for overcast light
  mat.envMapIntensity = 0.5;
  if (mat.map) mat.map.anisotropy = 8;
  mat.roughness = 0.88;
  mat.metalness = 0.0;
  mat.color.multiply(new THREE.Color(0.72, 0.75, 0.72));
  return mat;
}
