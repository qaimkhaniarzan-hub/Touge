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
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo;
${NOISE_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
{
  float lat = vRoad.x, sd = vRoad.y;
  float al = abs(lat);
  // ---- wetness: rain-soaked asphalt everywhere, shallow standing water in the hollows & ruts
  float wn1 = fbm(vec2(lat * 0.38 + 4.0, sd * 0.046));
  float wn2 = fbm(vec2(lat * 1.7 + 1.3, sd * 0.23) + 31.7);
  float wn = wn1 * 0.68 + wn2 * 0.32;
  float rut = exp(-pow((al - 1.55) / 0.5, 2.0)) * (0.45 + 0.55 * smoothstep(0.3, 0.62, fbm(vec2(lat * 1.8, sd * 0.1) + 5.0)));
  // puddles: elongated water films hugging the ruts & low crown edges (stretched along the road)
  float pn = fbm(vec2(lat * 0.92 + 2.0, sd * 0.075) + 11.0);
  float pool = wn * 0.55 + pn * 0.45 + 0.04 * (1.0 - smoothstep(0.0, 2.0, 3.9 - al)) + 0.075 * rut;
  float puddle = smoothstep(0.605, 0.665, pool) * smoothstep(0.36, 0.6, wn2 + 0.18);
  float halo = smoothstep(0.555, 0.605, pool) * (1.0 - smoothstep(0.605, 0.665, pool));
  puddle = clamp(puddle * uRain, 0.0, 1.0);
  float wet = clamp(uRain * (0.74 + 0.2 * rut + 0.12 * wn2), 0.0, 1.0);
  // ---- road paint: double yellow centre + yellow edge lines, procedural & crisp
  float aa = fwidth(lat) * 1.15 + 0.004;
  float mC = 1.0 - smoothstep(0.048, 0.048 + aa, abs(abs(lat) - 0.15));
  float mE = 1.0 - smoothstep(0.062, 0.062 + aa, abs(abs(lat) - 3.72));
  float wear = fbm(vec2(lat * 2.3, sd * 0.45) + 9.0);
  float chip = vnoise(vec2(lat * 13.0, sd * 2.8));
  float grain = vnoise(vec2(lat * 27.0, sd * 24.0));
  float paint = clamp(mC + mE, 0.0, 1.0) * smoothstep(0.16, 0.42, wear + 0.34) * (0.72 + 0.28 * chip);
  // ---- colours: cold, dark rain-darkened asphalt with visible aggregate
  vec3 asph = diffuseColor.rgb;
  float lum = dot(asph, vec3(0.30, 0.52, 0.18));
  asph = mix(asph, vec3(lum), 0.62) * vec3(0.59, 0.67, 0.78);
  asph *= 0.87 + 0.26 * grain;
  // polished wheel paths (darker, hold less water)
  float trk = exp(-pow((al - 1.55) / 0.42, 2.0));
  asph *= mix(1.0, 0.86, trk * (0.45 + 0.55 * wn2));
  asph *= mix(1.0, 0.55, wet);
  asph *= mix(1.0, 0.42, puddle);
  asph *= mix(1.0, 0.87, halo * 0.75);
  // tar-sealed cracks & patch seams (ridgelines of low-frequency noise)
  float cn = fbm(vec2(lat * 1.05 + 9.0, sd * 0.12));
  float crack = 1.0 - smoothstep(0.0, 0.02, abs(cn - 0.5));
  crack *= smoothstep(0.44, 0.62, fbm(vec2(lat * 0.3 + 2.0, sd * 0.028) + 4.0));
  asph *= 1.0 - crack * 0.52;
  // damp grit, moss & broken tarmac creeping in from the very edges
  float edge = smoothstep(3.52, 4.26, al);
  float en = fbm(vec2(lat * 2.4, sd * 0.55) + 3.0);
  float eg = smoothstep(0.24, 0.62, en + (al - 3.52) * 0.62);
  vec3 grit = mix(vec3(0.050, 0.048, 0.041), vec3(0.105, 0.098, 0.082), grain);
  grit = mix(grit, grit * vec3(0.74, 0.88, 0.62), smoothstep(0.5, 0.8, en) * 0.5);
  float edgeMix = edge * clamp(eg * 0.85 + 0.25, 0.0, 1.0);
  asph = mix(asph, grit, edgeMix);
  vec3 paintCol = vec3(0.86, 0.50, 0.02) * (0.66 + 0.34 * wear) * mix(1.0, 0.72, edge * 0.6);
  asph = mix(asph, paintCol, paint * 0.96);
  diffuseColor.rgb = asph;
  g_puddle = puddle; g_wet = wet; g_paint = paint; g_rut = rut; g_edge = edge; g_trk = trk; g_halo = halo;
}`)
      .replace('#include <roughnessmap_fragment>', /* glsl */`#include <roughnessmap_fragment>
{
  float base = roughnessFactor;
  float rough = base * 0.74 + 0.04;
  float streak = vnoise(vec2(vRoad.x * 0.9 + 3.0, vRoad.y * 0.17));
  rough = mix(rough, 0.25 + 0.2 * streak, g_wet);
  rough = mix(rough, rough * 0.72, g_trk * g_wet * 0.5);
  rough = mix(rough, 0.045 + 0.035 * (1.0 - g_wet), g_puddle);
  rough = mix(rough, 0.20, g_paint * 0.85);
  rough = mix(rough, 0.86, g_edge * 0.55);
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
  reflectedLight.indirectSpecular *= max(0.0, 1.0 + g_puddle * 0.98 + g_wet * 0.16 + g_paint * 0.32 - g_halo * 0.14 - g_edge * 0.42);`);
  };
  mat.customProgramCacheKey = () => 'touge-road-v6';
  return mat;
}

export function createTerrainMaterial(manager) {
  const map = loadTex(manager, TEX + 'grass_ground_Diffuse_2k.jpg', true);
  const nor = loadTex(manager, TEX + 'grass_ground_nor_gl_2k.jpg', false);
  const arm = loadTex(manager, TEX + 'grass_ground_arm_2k.jpg', false);
  const rockMap = loadTex(manager, TEX + 'mossy_rock_Diffuse_2k.jpg', true);
  const rockNor = loadTex(manager, TEX + 'mossy_rock_nor_gl_2k.jpg', false);
  const rockArm = loadTex(manager, TEX + 'mossy_rock_arm_2k.jpg', false);
  const floorMap = loadTex(manager, TEX + 'forest_floor_Diffuse_2k.jpg', true);
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughnessMap: arm,
    roughness: 1.0, metalness: 0.0, envMapIntensity: 0.34,
    normalScale: new THREE.Vector2(1.45, 1.45),
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRockMap = { value: rockMap };
    shader.uniforms.uRockNor = { value: rockNor };
    shader.uniforms.uRockArm = { value: rockArm };
    shader.uniforms.uFloorMap = { value: floorMap };
    shader.uniforms.uTime = shared.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aMix;\nvarying vec3 vMix;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform float uTime; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock;
${NOISE_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
{
  // vMix.x = rockiness 0..1, vMix.y = hollow / occlusion darkening, vMix.z = lateral offset (m)
  vec2 uv = vMapUv;
  float d = vMix.z;
  float t = abs(d) - 4.5;                 // distance beyond the asphalt edge
  float macro = fbm(uv * 0.33 + vec2(4.1, 1.7));
  float blotch = fbm(uv * 1.7 + 3.0);
  float midn = fbm(uv * 2.9 + 7.4);
  float tuft = fbm(uv * 7.5 + 19.0);
  // ---- rain-fed mountain grass
  vec3 grass = diffuseColor.rgb;
  float gl = dot(grass, vec3(0.3, 0.55, 0.15));
  grass = mix(grass, vec3(gl), 0.38);
  grass *= vec3(0.375, 0.585, 0.345);
  // broad colour masses: dark wet green -> paler wind-dried olive on the crests
  grass *= mix(vec3(0.54, 0.70, 0.60), vec3(1.16, 1.08, 0.82), smoothstep(0.30, 0.70, macro));
  grass *= mix(0.82, 1.15, smoothstep(0.34, 0.70, blotch));
  // a second copy of the scan at 2.7x scale breaks up visible tiling
  vec3 gd = texture2D(map, uv * 2.7 + vec2(0.37, 0.19)).rgb;
  float gdl = dot(gd, vec3(0.3, 0.55, 0.15));
  grass *= mix(1.0, clamp(gdl / max(gl, 0.03), 0.55, 1.55), 0.40);
  // fine tuft mottling + dry straw flecks
  grass *= mix(0.78, 1.16, tuft);
  grass = mix(grass, grass * vec3(1.10, 0.97, 0.62), smoothstep(0.58, 0.92, blotch) * 0.40 * (1.0 - vMix.x));
  // ---- needle litter & moss carpets under the conifers (rainforest floor scan)
  vec3 floorC = texture2D(uFloorMap, uv * 1.35 + vec2(0.21, 0.47)).rgb;
  float fl = dot(floorC, vec3(0.3, 0.55, 0.15));
  floorC = mix(floorC, vec3(fl), 0.28) * vec3(0.44, 0.52, 0.40);
  floorC *= 0.72 + 0.56 * midn;
  float floorMix = smoothstep(3.2, 16.0, t) * (0.36 + 0.46 * smoothstep(0.38, 0.72, midn + 0.28 * macro));
  floorMix = clamp(floorMix + clamp(vMix.y, 0.0, 1.0) * 0.95, 0.0, 0.9);
  // ---- mossy rock strata (second scale + damp moss veining)
  vec2 ruv = uv * 1.9 + vec2(0.13, 0.57);
  vec3 rock = texture2D(uRockMap, ruv).rgb;
  float rl = dot(rock, vec3(0.3, 0.5, 0.2));
  rock = mix(rock, vec3(rl), 0.34) * vec3(0.40, 0.43, 0.41) * (0.64 + 0.66 * fbm(uv * 4.1));
  float mossM = smoothstep(0.46, 0.72, fbm(uv * 3.2 + 23.0));
  rock = mix(rock, rock * vec3(0.62, 0.86, 0.52) + vec3(0.006, 0.016, 0.004), mossM * 0.55);
  float rm = smoothstep(0.54, 0.88, vMix.x + 0.30 * (midn - 0.5) + 0.16 * (tuft - 0.5));
  // ---- wet earth & gravel at the verge and along the foot of the cut bank
  float toe = d > 0.0 ? 1.0 - smoothstep(-0.2, 2.8, t + (midn - 0.5) * 2.0)
                      : 1.0 - smoothstep(-0.25, 1.5, t + (blotch - 0.5) * 1.6);
  toe = clamp(toe, 0.0, 1.0);
  vec3 earth = mix(vec3(0.088, 0.074, 0.054), vec3(0.050, 0.058, 0.036), midn) * (0.66 + 0.72 * tuft);
  earth *= 0.86 + 0.5 * (macro - 0.5);
  // ---- compose layers
  vec3 col = mix(grass, floorC, floorMix);
  col = mix(col, rock, rm);
  col = mix(col, earth, toe * (1.0 - rm * 0.75) * 0.78);
  col *= mix(1.0, 0.52, clamp(vMix.y, 0.0, 1.0));
  diffuseColor.rgb = col;
  g_rm = rm; g_floorMix = clamp(floorMix * (1.0 - rm), 0.0, 1.0); g_toe = toe * (1.0 - rm * 0.75); g_roughRock = rm;
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{
  float rg = roughnessFactor;
  float rr = texture2D(uRockArm, vMapUv * 1.9 + vec2(0.13, 0.57)).g;
  float rough = mix(rg * 0.94, 0.58 + rr * 0.40, g_roughRock);
  rough = mix(rough, 0.92, g_floorMix * 0.5 + g_toe * 0.35);
  roughnessFactor = clamp(rough, 0.45, 1.0);
}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{
  #ifdef USE_NORMALMAP_TANGENTSPACE
    vec2 ruvN = vMapUv * 1.9 + vec2(0.13, 0.57);
    vec3 gy = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
    gy.xy *= normalScale;
    vec3 rn = texture2D(uRockNor, ruvN).xyz * 2.0 - 1.0;
    rn.xy *= 1.2;
    // rock strata take their own relief; grass and soil flatten toward the surface normal
    float gk = (1.0 - g_rm) * (1.0 - 0.55 * g_toe);
    vec3 mapN = normalize(mix(vec3(rn.xy, max(rn.z, 0.35)), vec3(gy.xy, 1.0), gk));
    normal = normalize(tbn * mapN);
  #endif
}`);
  };
  mat.customProgramCacheKey = () => 'touge-terrain-v6';
  return mat;
}

// Damp gravel / dirt shoulder: procedural pebble albedo + height bump, tiled along the verge.
export function createGravelMaterial() {
  const S = 256;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const ctx = c.getContext('2d');
  const hc = document.createElement('canvas'); hc.width = hc.height = S;
  const hx = hc.getContext('2d');
  let s = 90210;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return ((s >>> 8) & 0xffffff) / 0xffffff; };
  const cl = (v) => Math.max(0, Math.min(255, v | 0));
  ctx.fillStyle = '#1d1c18'; ctx.fillRect(0, 0, S, S);
  hx.fillStyle = '#3c3c3c'; hx.fillRect(0, 0, S, S);
  const wraps = [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]];
  for (let i = 0; i < 1500; i++) {
    const x = rnd() * S, y = rnd() * S;
    const r = 1.3 + rnd() * rnd() * 6.6;
    const tone = 40 + rnd() * 76;
    const warm = rnd() * 12;
    const hi = [cl(tone + 62 + warm), cl(tone + 57 + warm * 0.4), cl(tone + 48)];
    const mid = [cl(tone + 24 + warm), cl(tone + 22 + warm * 0.4), cl(tone + 18)];
    const lo = [cl(tone * 0.52), cl(tone * 0.50), cl(tone * 0.46)];
    for (const [ox, oy] of wraps) {
      const g = ctx.createRadialGradient(x + ox - r * 0.32, y + oy - r * 0.36, r * 0.08, x + ox, y + oy, r);
      g.addColorStop(0, `rgb(${hi[0]},${hi[1]},${hi[2]})`);
      g.addColorStop(0.62, `rgb(${mid[0]},${mid[1]},${mid[2]})`);
      g.addColorStop(1, `rgb(${lo[0]},${lo[1]},${lo[2]})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, 6.2832); ctx.fill();
      const hg = hx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      hg.addColorStop(0, '#e6e6e6'); hg.addColorStop(0.68, '#8e8e8e'); hg.addColorStop(1, '#343434');
      hx.fillStyle = hg; hx.beginPath(); hx.arc(x + ox, y + oy, r, 0, 6.2832); hx.fill();
    }
  }
  const im = ctx.getImageData(0, 0, S, S);
  for (let i = 0; i < im.data.length; i += 4) {
    const n = (rnd() - 0.5) * 30;
    im.data[i] = cl(im.data[i] + n); im.data[i + 1] = cl(im.data[i + 1] + n); im.data[i + 2] = cl(im.data[i + 2] + n);
  }
  ctx.putImageData(im, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
  const bump = new THREE.CanvasTexture(hc);
  bump.colorSpace = THREE.NoColorSpace; bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshStandardMaterial({
    map, bumpMap: bump, bumpScale: 0.045,
    color: 0x9aa09c, roughness: 0.82, metalness: 0.0, envMapIntensity: 0.42,
  });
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
    map, roughness: 0.95, metalness: 0.0, color: 0x4c6153, envMapIntensity: 0.3,
    vertexColors: true, side: THREE.DoubleSide,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.46, 0.76, 0.50), 0.5);
      }`);
    // distant conifers hold their dark green a little longer before dissolving into the mist
    shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', `#ifdef USE_FOG
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      fogFactor *= 0.78;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
    #endif`);
  };
  mat.customProgramCacheKey = () => 'touge-farconifer-v6';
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
