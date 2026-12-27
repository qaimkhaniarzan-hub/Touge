import * as THREE from 'three';

export const TEX = 'assets/touge/textures/';
export const FUJI = 'assets/touge/fuji/';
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
// one scattered elongated petal per cell: 0 outside, 1 at the petal body
float petalLayer(vec2 p, float sc) {
  vec2 q = p * sc;
  vec2 id = floor(q); vec2 f = fract(q) - 0.5;
  vec2 h = hash22(id);
  vec2 c = (h - 0.5) * 0.54;
  float r = 0.10 + 0.13 * h.x;
  float ang = h.y * 6.2831853;
  vec2 dv = f - c;
  dv = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * dv;
  float d = length(dv * vec2(1.0, 2.35)) / r;
  // smoothstep with edge0 > edge1 is undefined in GLSL; use the reciprocal form so petals are solid inside
  return 1.0 - smoothstep(0.52, 1.0, d);
}
`;

// Shared time/weather/mode uniforms (updated each frame or on mode change from main).
export const shared = {
  uTime: { value: 0 },
  uRain: { value: 1 },       // 0..1 falling-rain intensity (rings, shimmer)
  uWet: { value: 1 },        // 0..1 road wetness & standing water (rainy pine = 1, sakura = 0.86, fuji = 0.62)
  uPetal: { value: 0 },      // 0..1 blossom petal cover: drifts on tarmac, banks and verges
  uGrassTint: { value: new THREE.Color(1, 1, 1) },  // per-mode terrain albedo multiplier
  uBright: { value: 0 },     // per-mode albedo lift (sunlit fuji morning vs brooding rain)
  uHeadlights: { value: 1 },
  // planar reflection of the pass rendered by StageRenderer (bound to the composer's road shader)
  uReflMap: { value: null },
  uReflMatrix: { value: new THREE.Matrix4() },
  uReflOrigin: { value: new THREE.Vector3() },
  // x = strength (0 disables), y = 1/width, z = 1/height, w = mirror plane height
  uReflParams: { value: new THREE.Vector4(0, 1, 1, 0) },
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
  // Fuji Drift (MIT) cracked asphalt + tar repair sheet, overlaid in road space
  const patches = loadTex(manager, FUJI + 'patches.webp', true);
  patches.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughnessMap: arm,
    color: 0x77828f,
    roughness: 1.0, metalness: 0.0, envMapIntensity: 1.0,
    normalScale: new THREE.Vector2(1.3, 1.3),
  });
  const uniforms = {
    uTime: shared.uTime, uRain: shared.uRain, uWet: shared.uWet, uPetal: shared.uPetal, uBright: shared.uBright,
    uReflMap: shared.uReflMap, uReflMatrix: shared.uReflMatrix, uReflOrigin: shared.uReflOrigin, uReflParams: shared.uReflParams,
    uPatches: { value: patches },
  };
  mat.userData.uniforms = uniforms;
  mat.onBeforeCompile = (shader) => {
    for (const k of Object.keys(uniforms)) shader.uniforms[k] = uniforms[k];
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aRoad;\nvarying vec2 vRoad;\nvarying vec3 vReflW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoad = aRoad;\nvReflW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uTime, uRain, uWet, uPetal, uBright; uniform sampler2D uPatches;
uniform sampler2D uReflMap; uniform mat4 uReflMatrix; uniform vec3 uReflOrigin; uniform vec4 uReflParams;
varying vec2 vRoad; varying vec3 vReflW;
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo, g_petal, g_tar;
${NOISE_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
{
  float lat = vRoad.x, sd = vRoad.y;
  float al = abs(lat);
  float wetAmt = clamp(uWet, 0.0, 1.0);
  // ---- wetness: rain-soaked asphalt everywhere, shallow standing water in the hollows & ruts
  float wn1 = fbm(vec2(lat * 0.38 + 4.0, sd * 0.046));
  float wn2 = fbm(vec2(lat * 1.7 + 1.3, sd * 0.23) + 31.7);
  float wn = wn1 * 0.68 + wn2 * 0.32;
  float rut = exp(-pow((al - 1.55) / 0.5, 2.0)) * (0.45 + 0.55 * smoothstep(0.3, 0.62, fbm(vec2(lat * 1.8, sd * 0.1) + 5.0)));
  // puddles: elongated water films hugging the ruts & low crown edges (stretched along the road)
  float pn = fbm(vec2(lat * 0.92 + 2.0, sd * 0.075) + 11.0);
  float pool = wn * 0.55 + pn * 0.45 + 0.04 * (1.0 - smoothstep(0.0, 2.0, 3.9 - al)) + 0.075 * rut;
  // the road dries from the crown outwards: thresholds climb as uWet drops below 1
  float pThr = mix(0.775, 0.635, smoothstep(0.50, 1.0, wetAmt));
  float puddle = smoothstep(pThr, pThr + 0.06, pool) * smoothstep(0.36, 0.6, wn2 + 0.18);
  puddle *= smoothstep(0.40, 0.95, wetAmt);
  float halo = smoothstep(pThr - 0.05, pThr, pool) * (1.0 - smoothstep(pThr, pThr + 0.06, pool));
  float wet = clamp(wetAmt * (0.74 + 0.2 * rut + 0.12 * wn2), 0.0, 1.0);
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
  // ---- Fuji Drift tar-patch & crack sheet: mirrored tiling in road space so it never seams
  vec2 puv = abs(fract(vec2(lat * 0.078 + 0.21, sd * 0.047 + 0.37)) - 0.5) * 2.0;
  vec3 pt = texture2D(uPatches, puv).rgb;
  float ptL = dot(pt, vec3(0.30, 0.52, 0.18));
  // the sheet's very dark bands read as bitumen-sealed repair strips; lighter areas as worn resurfacing
  float tarZone = smoothstep(0.46, 0.64, fbm(vec2(lat * 0.36 + 1.0, sd * 0.055) + 2.0));
  float tar = smoothstep(0.055, 0.018, ptL) * tarZone;
  float rep = smoothstep(0.16, 0.34, ptL) * smoothstep(0.50, 0.72, fbm(vec2(lat * 0.29 + 4.0, sd * 0.041) + 9.0));
  asph *= 0.76 + 0.42 * smoothstep(0.02, 0.30, ptL);
  asph = mix(asph, asph * 0.42 + vec3(0.004, 0.005, 0.006), tar * 0.82);
  asph = mix(asph, asph * 1.15 + vec3(0.006, 0.007, 0.008), rep * 0.46);
  // polished wheel paths (darker, hold less water)
  float trk = exp(-pow((al - 1.55) / 0.42, 2.0));
  asph *= mix(1.0, 0.86, trk * (0.45 + 0.55 * wn2));
  // dry mornings lift the tarmac toward a paler, dusty grey
  asph *= mix(1.0, 1.14, (1.0 - wet) * 0.62);
  asph *= mix(1.0, 0.44, wet);
  asph *= mix(1.0, 0.40, puddle);
  asph *= mix(1.0, 0.87, halo * 0.75);
  // tar-sealed cracks & patch seams (ridgelines of low-frequency noise)
  float cn = fbm(vec2(lat * 1.05 + 9.0, sd * 0.12));
  float crack = 1.0 - smoothstep(0.0, 0.02, abs(cn - 0.5));
  crack *= smoothstep(0.44, 0.62, fbm(vec2(lat * 0.3 + 2.0, sd * 0.028) + 4.0));
  asph *= 1.0 - crack * 0.46;
  // damp grit, moss & broken tarmac creeping in from the very edges
  float edge = smoothstep(3.52, 4.26, al);
  float en = fbm(vec2(lat * 2.4, sd * 0.55) + 3.0);
  float eg = smoothstep(0.24, 0.62, en + (al - 3.52) * 0.62);
  vec3 grit = mix(vec3(0.050, 0.048, 0.041), vec3(0.105, 0.098, 0.082), grain);
  grit = mix(grit, grit * vec3(0.74, 0.88, 0.62), smoothstep(0.5, 0.8, en) * 0.5);
  float edgeMix = edge * clamp(eg * 0.85 + 0.25, 0.0, 1.0);
  asph = mix(asph, grit * mix(1.0, 1.7, uBright * 0.6), edgeMix);
  vec3 paintCol = vec3(0.86, 0.50, 0.02) * (0.66 + 0.34 * wear) * mix(1.0, 0.72, edge * 0.6);
  asph = mix(asph, paintCol, paint * 0.96);
  // ---- fallen blossom petals: soft drifts gather in the gutters and along the crown edges,
  //      with only a few wind-blown flecks reaching the middle of the lane
  float driftN = fbm(vec2(lat * 0.40 + 3.0, sd * 0.085) + 17.0);
  float gutter = smoothstep(2.50, 4.20, al) * (0.40 + 0.60 * fbm(vec2(lat * 0.85, sd * 0.21) + 2.0));
  float drift = smoothstep(0.54, 0.80, driftN + gutter * 0.34 + puddle * 0.07) * uPetal;
  // individual fallen petals, each with its own position, angle and size; three scales so drifts
  // break up into real petals instead of blocky noise patches
  vec2 rA = vec2(lat * 0.86 - sd * 0.51, lat * 0.51 + sd * 0.86);
  vec2 rB = vec2(lat * 0.94 + sd * 0.34, -lat * 0.34 + sd * 0.94);
  float pA = petalLayer(rA, 3.3);
  float pB = petalLayer(rB + 11.0, 6.6);
  float pC = petalLayer(rA.yx * vec2(-0.7, 1.0) + 23.0, 12.5);
  float fleck = clamp(pA * 0.85 + pB * 0.62 + pC * 0.42, 0.0, 1.0);
  float petalMask = clamp(drift * (0.16 + 0.84 * fleck), 0.0, 0.88);
  vec3 petalCol = mix(vec3(0.82, 0.50, 0.62), vec3(0.99, 0.84, 0.90), vnoise(vec2(lat * 8.5, sd * 6.2)));
  petalCol *= mix(1.0, 0.78, wet);
  float petalFade = petalMask * (1.0 - puddle * 0.5);
  asph = mix(asph, petalCol, petalFade);
  diffuseColor.rgb = asph;
  g_puddle = puddle * (1.0 - petalFade * 0.6); g_wet = wet; g_paint = paint * (1.0 - petalFade); g_rut = rut;
  g_edge = edge; g_trk = trk; g_halo = halo; g_petal = petalFade; g_tar = tar;
}`)
      .replace('#include <roughnessmap_fragment>', /* glsl */`#include <roughnessmap_fragment>
{
  float base = roughnessFactor;
  float wetDrive = smoothstep(0.30, 0.95, clamp(uWet, 0.0, 1.0));
  float rough = base * 0.74 + 0.04;
  float streak = vnoise(vec2(vRoad.x * 0.9 + 3.0, vRoad.y * 0.17));
  rough = mix(rough, 0.25 + 0.2 * streak, g_wet * (0.45 + 0.55 * wetDrive));
  rough = mix(rough, rough * 0.72, g_trk * g_wet * 0.5);
  rough = mix(rough, 0.085 + 0.05 * (1.0 - wetDrive), g_puddle);
  rough = mix(rough, 0.24 + 0.10 * (1.0 - wetDrive), g_tar * 0.65);
  rough = mix(rough, 0.20, g_paint * 0.85);
  rough = mix(rough, 0.86, g_edge * 0.55);
  rough = mix(rough, 0.56, g_petal * 0.82);
  roughnessFactor = clamp(rough, 0.035, 1.0);
}`)
      .replace('#include <normal_fragment_maps>', /* glsl */`#include <normal_fragment_maps>
{
  vec3 gn = normalize(vNormal);
  normal = normalize(mix(normal, gn, clamp(g_puddle * 0.9 + g_wet * 0.22, 0.0, 0.95)));
  // rain rings + wind shimmer on standing water (rain amount drives them, so dry mornings stay glassy)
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
  float calm = 1.0 - g_petal * 0.65;
  vec3 pw = vec3(rgrad.x * 0.085 + wsh.x * 0.02, 0.0, rgrad.y * 0.085 + wsh.y * 0.02) * uRain * calm;
  normal = normalize(normal + (viewMatrix * vec4(pw, 0.0)).xyz * (g_puddle * 1.0 + g_wet * 0.08));
}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  // wet-road mirror sheen: Fresnel-style grazing lift on top of the IBL, then the real-time planar
  // reflection (car, lamps, guardrail, trees, sky) is blended in where the film of water is strong.
  {
    vec3 Vw = normalize(vViewPosition);
    float NdotV = clamp(dot(Vw, normal), 0.0, 1.0);
    float grazing = pow(1.0 - NdotV, 3.0);
    float gloss = g_puddle * (0.95 + 0.55 * uWet) + g_wet * 0.18 + g_tar * g_wet * 0.45 + g_paint * 0.32;
    reflectedLight.indirectSpecular *= max(0.0, 1.0 + gloss * (0.50 + grazing * 0.80) - g_halo * 0.14 - g_edge * 0.42 - g_petal * 0.30);
    reflectedLight.indirectSpecular += vec3(0.80, 0.90, 1.0) * grazing * (g_puddle * 0.06 + g_wet * 0.02) * (0.45 + 0.55 * uWet);
    if (uReflParams.x > 0.001) {
      vec4 rc = uReflMatrix * vec4(vReflW, 1.0);
      vec2 ruv = rc.xy / max(rc.w, 0.0001);
      float dc = length(vReflW.xz - uReflOrigin.xz);
      float dy = abs(vReflW.y - uReflParams.w);
      float rFade = (1.0 - smoothstep(19.0, 46.0, dc)) * (1.0 - smoothstep(0.10, 1.15, dy));
      float wetN = g_puddle * 1.0 + g_wet * 0.50 + g_tar * g_wet * 0.55 + g_paint * g_wet * 0.28 + g_trk * g_wet * 0.20;
      wetN *= (1.0 - g_edge * 0.85) * (1.0 - g_petal * 0.72) * (1.0 - g_halo * 0.2);
      float Fw = 0.035 + 0.965 * pow(1.0 - NdotV, 3.4);
      float rW = clamp(wetN * rFade * uReflParams.x * (0.30 + 0.82 * Fw), 0.0, 0.93);
      if (rW > 0.002 && rc.w > 0.0) {
        // the surface normal bends the reflected ray (rain ripples, puddle waves, asphalt grain)
        vec2 rdist = normal.xy * vec2(0.024, 0.044) * (g_wet * 0.55 + g_puddle * 0.85);
        // standing water is glassy; thin wet film smears the mirror vertically
        float roughF = 1.0 - clamp(g_puddle * 1.3, 0.0, 1.0);
        float rBlur = mix(0.0032, 0.0240, roughF) * (1.15 - 0.30 * clamp(g_wet, 0.0, 1.0));
        vec2 ruv0 = ruv + rdist;
        // the mirror is small on this tier: never magnify its texels into blocks — the blur radius
        // has a floor of ~1.5 mirror texels and the tap pattern is jittered per screen pixel
        vec2 rt = uReflParams.yz;
        float rad = clamp(max(rBlur, rt.y * 1.35), 0.0, 0.045);
        vec2 jit = vec2(hash22(gl_FragCoord.xy).x, hash22(gl_FragCoord.yx + 7.3).y) - 0.5;
        vec2 rbase = ruv0 + jit * rt * 1.5;
        vec2 oxa = vec2(0.78, 1.32) * rad, oxb = vec2(-0.78, 1.32) * rad;
        vec3 refl = texture2D(uReflMap, clamp(rbase, vec2(0.0), vec2(1.0))).rgb * 0.30;
        float wsum = 0.30;
        for (int i = 0; i < 4; i++) {
          vec2 suv = rbase + (i == 0 ? oxa : (i == 1 ? -oxa : (i == 2 ? oxb : -oxb)));
          float inb = smoothstep(0.0, 0.03, suv.x) * smoothstep(0.0, 0.03, 1.0 - suv.x)
                    * smoothstep(0.0, 0.03, suv.y) * smoothstep(0.0, 0.03, 1.0 - suv.y);
          refl += texture2D(uReflMap, clamp(suv, vec2(0.0), vec2(1.0))).rgb * (0.175 * inb);
          wsum += 0.175 * inb;
        }
        refl /= max(wsum, 0.001);
        // the water film cools the image a touch; thick puddles mirror almost neutrally
        refl *= mix(vec3(0.80, 0.89, 1.0), vec3(0.96, 0.98, 1.0), clamp(g_puddle, 0.0, 1.0));
        reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, refl, rW);
      }
    }
  }`);
  };
  mat.customProgramCacheKey = () => 'touge-road-v13';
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
  // Fuji Drift (MIT) ground layers
  const turf = loadTex(manager, FUJI + 'turf.webp', true);
  const duff = loadTex(manager, FUJI + 'duff.webp', true);
  const ochiba = loadTex(manager, FUJI + 'ochiba.webp', true);
  const scree = loadTex(manager, FUJI + 'scree.webp', true);
  for (const t of [turf, duff, ochiba, scree]) t.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({
    map, normalMap: nor, roughnessMap: arm,
    roughness: 1.0, metalness: 0.0, envMapIntensity: 0.38,
    normalScale: new THREE.Vector2(1.45, 1.45),
  });
  const uniforms = {
    uRockMap: { value: rockMap }, uRockNor: { value: rockNor }, uRockArm: { value: rockArm }, uFloorMap: { value: floorMap },
    uTurf: { value: turf }, uDuff: { value: duff }, uOchiba: { value: ochiba }, uScree: { value: scree },
    uTime: shared.uTime, uPetal: shared.uPetal, uGrassTint: shared.uGrassTint, uBright: shared.uBright, uWet: shared.uWet,
  };
  mat.onBeforeCompile = (shader) => {
    for (const k of Object.keys(uniforms)) shader.uniforms[k] = uniforms[k];
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aMix;\nvarying vec3 vMix;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform sampler2D uTurf; uniform sampler2D uDuff; uniform sampler2D uOchiba; uniform sampler2D uScree;
uniform float uTime, uPetal, uBright, uWet; uniform vec3 uGrassTint; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock, g_petal;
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
  // ---- rain-fed mountain grass from the scanned turf
  vec3 grass = diffuseColor.rgb;
  float gl = dot(grass, vec3(0.3, 0.55, 0.15));
  grass = mix(grass, vec3(gl), 0.38);
  grass *= vec3(0.31, 0.46, 0.28);
  // broad colour masses: dark wet green -> paler wind-dried olive on the crests
  grass *= mix(vec3(0.54, 0.70, 0.60), vec3(1.16, 1.08, 0.82), smoothstep(0.30, 0.70, macro));
  grass *= mix(0.82, 1.15, smoothstep(0.34, 0.70, blotch));
  // a second copy of the scan at 2.7x scale breaks up visible tiling
  vec3 gd = texture2D(map, uv * 2.7 + vec2(0.37, 0.19)).rgb;
  float gdl = dot(gd, vec3(0.3, 0.55, 0.15));
  grass *= mix(1.0, clamp(gdl / max(gl, 0.03), 0.55, 1.55), 0.40);
  // Fuji Drift clover-rich turf: two scales layered over the scan for lush spring growth
  vec3 turfA = texture2D(uTurf, uv * 0.78 + vec2(0.13, 0.41)).rgb;
  vec3 turfB = texture2D(uTurf, uv * 1.93 + vec2(0.57, 0.09)).rgb;
  float tA = dot(turfA, vec3(0.3, 0.55, 0.15)), tB = dot(turfB, vec3(0.3, 0.55, 0.15));
  vec3 lush = turfA * vec3(0.27, 0.40, 0.26) * (0.75 + 0.55 * clamp(tB / max(tA, 0.04), 0.5, 1.6));
  float lushM = smoothstep(0.34, 0.66, fbm(uv * 0.9 + vec2(2.7, 5.1))) * 0.58 + 0.16;
  grass = mix(grass, lush, clamp(lushM, 0.0, 0.68));
  // fine tuft mottling + dry straw flecks
  grass *= mix(0.78, 1.16, tuft);
  grass = mix(grass, grass * vec3(1.10, 0.97, 0.62), smoothstep(0.58, 0.92, blotch) * 0.40 * (1.0 - vMix.x));
  // ---- needle litter, duff & fallen leaves under the trees
  vec3 floorC = texture2D(uFloorMap, uv * 1.35 + vec2(0.21, 0.47)).rgb;
  float fl = dot(floorC, vec3(0.3, 0.55, 0.15));
  floorC = mix(floorC, vec3(fl), 0.28) * vec3(0.44, 0.52, 0.40);
  floorC *= 0.72 + 0.56 * midn;
  vec3 duffT = texture2D(uDuff, uv * 1.55 + vec2(0.31, 0.63)).rgb;
  vec3 ochT = texture2D(uOchiba, uv * 1.12 + vec2(0.71, 0.14)).rgb;
  floorC = mix(floorC, duffT * vec3(0.46, 0.60, 0.44) * (0.78 + 0.4 * midn), 0.48);
  floorC = mix(floorC, ochT * vec3(0.56, 0.50, 0.42) * (0.8 + 0.35 * tuft), smoothstep(0.34, 0.70, blotch) * 0.56);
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
  // loose scree: rubble spills out of the cut bank and gathers below rock faces
  vec3 scr = texture2D(uScree, uv * 2.05 + vec2(0.41, 0.23)).rgb;
  vec3 scrB = texture2D(uScree, uv * 0.83 + vec2(0.17, 0.71)).rgb;
  vec3 screeC = scr * vec3(0.44, 0.42, 0.40) * (0.72 + 0.52 * dot(scrB, vec3(0.33))) * (0.78 + 0.5 * midn);
  float screeM = smoothstep(0.42, 0.70, fbm(uv * 1.35 + 12.0) + 0.38 * (rm - 0.3));
  vec3 rockMix = mix(rock, screeC, screeM * 0.62);
  // ---- wet earth & gravel at the verge and along the foot of the cut bank
  float toe = d > 0.0 ? 1.0 - smoothstep(-0.2, 2.8, t + (midn - 0.5) * 2.0)
                      : 1.0 - smoothstep(-0.25, 1.5, t + (blotch - 0.5) * 1.6);
  toe = clamp(toe, 0.0, 1.0);
  vec3 earth = mix(vec3(0.088, 0.074, 0.054), vec3(0.050, 0.058, 0.036), midn) * (0.66 + 0.72 * tuft);
  earth *= 0.86 + 0.5 * (macro - 0.5);
  // ---- compose layers
  vec3 col = mix(grass, floorC, floorMix);
  col = mix(col, rockMix, rm);
  col = mix(col, earth, toe * (1.0 - rm * 0.75) * 0.78);
  col *= mix(1.0, 0.52, clamp(vMix.y, 0.0, 1.0));
  // ---- fallen blossom carpet: soft drifts settle along the verges, in hollows and on the forest floor
  float pd = fbm(uv * 0.85 + vec2(3.3, 8.1));
  float nearRoad = 1.0 - smoothstep(1.0, 22.0, t + (blotch - 0.5) * 12.0);
  float hollowBoost = clamp(vMix.y, 0.0, 1.0) * 0.22;
  float petalDrift = smoothstep(0.56, 0.76, pd + 0.22 * nearRoad + hollowBoost) * uPetal;
  float petalSpeck = smoothstep(0.44, 0.72, fbm(uv * 5.5 + vec2(4.0, 1.0))) * 0.72
                   + smoothstep(0.58, 0.82, fbm(uv * 15.0 + 2.0)) * 0.38;
  petalDrift = clamp(petalDrift * (0.30 + 0.72 * petalSpeck) * (1.0 - vMix.x * 0.55), 0.0, 0.70);
  vec3 petalC = mix(vec3(0.80, 0.54, 0.64), vec3(0.98, 0.84, 0.89), fbm(uv * 7.5 + 1.0)) * 0.84;
  float petalApply = petalDrift * (1.0 - rm * 0.82);
  col = mix(col, petalC, petalApply);
  // ---- per-mode palette: tint + lift (clear sunlit morning vs brooding rain)
  col *= uGrassTint * (1.0 + 0.42 * uBright);
  diffuseColor.rgb = col;
  g_rm = rm; g_floorMix = clamp(floorMix * (1.0 - rm), 0.0, 1.0); g_toe = toe * (1.0 - rm * 0.75); g_roughRock = rm; g_petal = petalApply;
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{
  float rg = roughnessFactor;
  float rr = texture2D(uRockArm, vMapUv * 1.9 + vec2(0.13, 0.57)).g;
  float rough = mix(rg * 0.94, 0.58 + rr * 0.40, g_roughRock);
  rough = mix(rough, 0.92, g_floorMix * 0.5 + g_toe * 0.35);
  rough = mix(rough, 0.62, g_petal * 0.7);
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
  mat.customProgramCacheKey = () => 'touge-terrain-v8';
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
  const mat = new THREE.MeshStandardMaterial({
    map, bumpMap: bump, bumpScale: 0.045,
    color: 0x9aa09c, roughness: 0.82, metalness: 0.0, envMapIntensity: 0.42,
  });
  mat.userData.owned = true;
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
  mat.userData.owned = true;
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
  }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  // soft sky-bounce translucency: shadowed needles keep their texture instead of collapsing to a flat black cutout
  totalEmissiveRadiance += diffuseColor.rgb * (0.07 + 0.12 * clamp(vShade, 0.0, 1.0));`);
  };
  mat.customProgramCacheKey = () => 'touge-foliage-v5';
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

// Cherry blossom boughs (Fuji Drift "somei" atlas, alpha-cut cards). Vertex aShade = crown AO.
export function createBlossomMaterial(manager) {
  const map = loadTex(manager, FUJI + 'somei.webp', true, false);
  const mat = new THREE.MeshStandardMaterial({
    map, alphaTest: 0.36, side: THREE.DoubleSide,
    roughness: 0.86, metalness: 0.0, color: 0xffffff, envMapIntensity: 0.34,
    emissive: 0x32242a, emissiveIntensity: 0.42,
  });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aShade;\nvarying float vShade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShade = aShade;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vShade;')
      .replace('#include <map_fragment>', `#include <map_fragment>
  {
    // somei is a cool pale pink; warm it slightly and let the low boughs sink into shade
    float l = dot(diffuseColor.rgb, vec3(0.32, 0.5, 0.18));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(1.06, 0.82, 0.88), 0.22);
    diffuseColor.rgb *= mix(0.62, 1.10, clamp(vShade, 0.0, 1.2));
    // translucency lift so blossom clouds stay luminous against a dark conifer backdrop
    diffuseColor.rgb += vec3(0.055, 0.036, 0.042);
  }`);
  };
  mat.customProgramCacheKey = () => 'touge-blossom-v1';
  return mat;
}

// Wild cherry bark (Fuji Drift "yamazakura" scan): dark, lichen-flecked, horizontal lenticels.
export function createSakuraBarkMaterial(manager) {
  const map = loadTex(manager, FUJI + 'yamazakura.webp', true);
  map.repeat.set(1.4, 1.4);
  const mat = new THREE.MeshStandardMaterial({
    map, roughness: 0.88, metalness: 0.0, color: 0xf0e0d4, envMapIntensity: 0.3,
    emissive: 0x1a1210, emissiveIntensity: 1.0,
  });
  return mat;
}

// Distant cherry crowns: solid, alpha-free vertex-coloured blossom tiers (cheap LOD).
export function createFarBlossomMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.92, metalness: 0.0, color: 0xffffff, envMapIntensity: 0.26,
    side: THREE.DoubleSide, emissive: 0x2a1d22, emissiveIntensity: 0.35,
  });
  mat.customProgramCacheKey = () => 'touge-farblossom-v1';
  return mat;
}

// Roadside wildflowers & long grass (Fuji Drift "tufts" sheet, 2 columns x 4 rows).
export function createTuftMaterial(manager) {
  const map = loadTex(manager, FUJI + 'tufts.webp', true, false);
  const mat = new THREE.MeshStandardMaterial({
    map, alphaTest: 0.42, side: THREE.DoubleSide,
    roughness: 0.92, metalness: 0.0, color: 0xc9d2c2, envMapIntensity: 0.3,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.62, 0.86, 0.56), 0.30);
      }`);
  };
  mat.customProgramCacheKey = () => 'touge-tuft-v1';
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

// Plain vertex-coloured PBR material for merged roadside props (chevron boards, delineators, pebbles, drains).
export function createPropsMaterial() {
  return new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.58, metalness: 0.08, envMapIntensity: 0.5,
  });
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
