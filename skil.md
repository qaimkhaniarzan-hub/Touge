# skil.md - rules and changes

## Daily rules

- Change anything you want to keep saved between context shifts to this file
- Commits shouldn't look AI generated - they should look human made
  - Incomplete grammar, incomplete sentences, or just one-liners saying what got added
- Get rid of the faked commits (the 96 fake ones)

## Changes made to index.html

- Track grade: INF_GRADE raised to 0.045 and infRoadY simplified to a monotonic downhill (infRoadY - t * INF_GRADE), removing the sine swell that made parts rise
- maxPixelRatio changed from 0.75 to 2; adaptive-resolution downscale block removed from animate()
- Taillight texture rewritten as a fully red lamp (createTaillightTexture)
- Wall spin capped in applyBarrierImpulse (spin ±0.9, yaw rate ±2.2) to stop 180° flips
- Grade shader made symmetric (saturation boost 1.22 → 1.1) to address the turn-direction color bug
- HUD markup reduced to score panel, drift panel, and speed readout only; updateHud cleaned up; removed references to carChip, ghostChip, audioChip, cameraChip, garageBtn listener, minimap functions and call sites
- Boost system: deleted #boostWash div and CSS, the NITRO HUD row, the SHIFT NITRO key hint, NITRO_FORCE, player.nitro/player.boosting, controls.boost, the Shift binding, physics boost term and top-speed clamp override, boost camera/FOV/aberration terms, and the engine boosting argument
- Road/terrain mesh gap: grass verge offsets now align with terrain ribbon start at offset 9
- Pixelation filter removed (maxPixelRatio now 2; adaptive downscale block removed)
- Grade shader saturation: 1.22 → 1.1 (fixes right-turn darker / left-turn more saturated bug)
- Taillight: fully red solid lamp instead of dim brown/amber bar
- Wall spin: capped ±0.9 torque, ±2.2 yaw rate (stops 180° flips on barrier impact)
- HUD: score panel (total + best), speed readout (KM/H), drift panel only
- Nitrous/boost: completely removed from physics, UI, and camera
- Music: soundtrackUrl set to "" (disabled auto-load/autoplay; engine synth only)
- Ghost system preserved per instruction (keep the ghost system, remove only the minimap)

## Overcast/mist pass (latest)

- Fixed the boot crash: removed duplicated `hemiLight`/`fillLight` declarations and the duplicated night `loadSkyHDRI` block, so the module parses again
- Sky, fog and lighting switched from the leftover sunset/night grade to a flat grey overcast: new procedural cloud-deck sky shader, paler `#9aa6a7` fog, higher soft sun direction, cooler hemisphere/fill/ambient values, neutral canvas environment map
- Stopped loading the warm evening EXR sky; the procedural dome is the final sky
- Removed the pyramid Mount Fuji mesh and its call; horizon is fog + forest now
- Post FX: bloom halved in resolution with threshold 1.05 and strength 0.28 (only lamps bloom), night grade/scanlines/rain streaks removed, softer vignette/grain, `#cinemaBars` hidden
- Rain streak system disabled (points hidden, update call removed, `uRain` forced to 0)
- Road: darker, wetter PBR config; painted lines are now double solid yellow centre, white guardrail-side edge, yellow wall-side edge
- Terrain/grass/trees: deeper desaturated greens, grass verge uses the grass texture, darker cooler pine tints
- Car: tail glow pane softened and depth-tested, front grille + amber fog glow sprites added, headlight spot/beam and tail point light dialled down, brake emissive 6.0 -> 3.0
- Drift smoke: whiter, larger, longer-lived puffs
- Chase camera moved closer and more centred, lower side offset, FOV 47
- HUD rebuilt: top-left gear + 20-segment RPM ladder + padded km/h + rpm, top-centre starred clock `mm:ss:cs`, points with green bar, top-right circular reset button (wired to `resetToCheckpoint`), drift readout moved to bottom centre and only shows while sliding; old `.speed-number` orphan CSS removed
- Copy updated from night/rain to mist/overcast across loading, title and mode subtitles
- Deleted the trailing `// dev note` filler comments
- Note: this pass was syntax-checked and ID-checked only; the live browser preview was stopped before visual verification on this machine

## Modular rebuild (latest)

The monolith `index.html` was split into `src/*.js` and bundled to `dist/app.js`; `index.html` is now only markup + CSS + the module script tag.

- `src/road.js`: seeded descending pass generator (heading-limited bends/hairpins, grade 0-9.2%), then the old infinite-horizontal road was removed from the render path.
- `src/physics.js`: fixed-step RWD bicycle model with combined-slip tyres, rear friction ellipse, load transfer, auto gearbox, hill hold, handbrake, barrier collisions with impact events, and a keyboard drift-assist stabiliser (neutral throttle holds beta ~0.21-0.23 at ~70-85 km/h, steer into deepens, counter-steer exits).
- `src/trees.js` / `src/world.js`: procedural three-tier conifers (near bough cards + trunk, mid bough cards, far solid firs) replacing the old cones; edge-based LOD windows (near up to 52 m ahead / 22 m behind, mid to 136 m, far beyond) so trees do not pop; only nearby conifers cast shadows.
- Fixed black sky blob: `buildRidgeLayer` no longer mutates shared palette colours.
- Fixed terrain shader compile failure: GLSL reserved word `patch` renamed to `blotch`.
- `src/render.js`: exposure 0.80, overcast sky dome, HDR PMREM env, fog 0.0058, ACES tone mapping, subtle bloom, SMAA, PCF shadow map (1024 at tier 0, 512 at tier 1), `renderer.info.reset()` once per frame so stats are real.
- `src/car.js`: paint/trim toned down (no clipped white), both pop-up headlights + fog lamps + beam cones, grouped wheel rig, brake/reverse lamps.
- `src/smoke.js`: new ragged billowy puff texture, moderated emission (about 40-50 live puffs in a slide), instanced billboards.
- `src/weather.js`: shorter, subtler rain streaks (opacity 0.26).
- HUD: 14-bar tacho ladder with red top segment, fills bottom-up, idle shows one bar; green chain bar dimmed when empty; gear/speed/rpm/clock/points unchanged IDs.
- `src/main.js`: adaptive quality reworked (tier 0 full -> 1 medium -> 2 low, pixel ratio 1.0 -> 0.84 -> 0.72); car starts in the left lane at `d = 1.55`; HUD speed now reads live `vLong` so resets show 000 immediately; added `debug.freeCam` for QA shots.
- World budget: 256 m ahead, 25 right + 27 left + 3 landmark conifers per chunk, lighter rock variants (heavier sets/rock faces reduced), lighter fern/grass pools; chunk build ~18 ms (was 40-130 ms).
- Verified in browser: title -> start button, keyboard throttle/auto-shift, drift entry/hold/exit, collisions with sparks, camera cycle, garage open/close, mute, reset, new seeded run, both headlights from front view, 0 console errors; auto quality settles to tier 2 at ~60 fps on the GT 730M test GPU (tier 0 is ~18-30 fps there, intended for faster GPUs).

## Fuji Drift pass (latest)

- Studied Diffusion Studio's Fuji Drift (MIT, https://github.com/diffusionstudio/fuji-drift): R34 rig/material conventions (`src/skyline.ts`), chase camera (`src/chase.ts`), HDR/temporal pipeline (`src/lens.ts`, `src/resolution.ts`), driving model (`src/driving.ts`) and audio worklet (`src/motor.js`).
- Added the **Nissan Skyline GT-R R34 V·spec II** as a second playable car: `assets/touge/r34/r34.glb` (reduced 302k -> 101k tris with gltfpack `-kn -km -si 0.34 -se 0.03`) + `lacquer/metallic/twill/tread.webp` surface maps + upstream docs/licence.
- `src/r34.js`: rebuilds the 28 GLB materials with Three.js PBR (Bayside Blue clearcoat paint toned to 0.022/0.105/0.44 for our overcast sky, smoked glass, carbon twill, Brembo gold, tread normal map, emissive headlamp/stop optics), flips the -Z-forward model to our +Z yaw, drives `Upright.*` (steer, local Y) and `Wheel.*` (spin, local X), adds HID headlights with beam cones + glow sprites, brake/tail glow, contact blob.
- `src/main.js`: loads both cars in parallel, `setCar('ae86'|'r34')` switches visibility/state and persists in `localStorage['tougeCar']`, exposes `Touge.cars/activeCar/setCar` and `Touge.debug.setCar`, routes `updateCar` to the right visual updater.
- `index.html`: garage has `AE86 · PANDA` / `R34 · BAYSIDE BLUE` buttons, `FACTORY AE86` resets, active button gets a gold `.on` state.
- Verified: fresh tab restores saved car, R34 runs 60 fps at tier 2 (~218-220 calls, ~377k tris) and auto-quality settles to tier 2, drift repro holds beta 0.21 / 72 km/h / 114 PTS / gear 2, garage switching toggles roots + button states + status blurb, AE86 still 60 fps (172 calls, 346k tris), 0 console errors.
- Credits: R34 assets (c) 2026 Diffusion Studio Inc., MIT - upstream licence kept at `assets/touge/r34/LICENSE-fuji-drift.txt`.
- Not ported (too heavy for the GT 730M 60 fps target): Fuji Drift's temporal accumulation, motion blur, contact AO and per-car reflection probe; our PMREM sky environment covers reflections.

## Visual / handling / modes pass (round 2)

- `src/physics.js` rewritten as a single-track SI-unit model (grip-limited steering lock, combined-slip tyres, friction ellipse, load transfer, ATTESA front torque share on the R34, per-substep brake budget, auto-reverse, hill-hold, countersteer-only assist, barrier restitution + yaw kick, per-road wall overrides). `test/physics.test.mjs`: 26/26 checks (AE86 0-100 6.57 s, R34 4.02 s; braking 100-0 27.5/25.6 m; R34 drift capture beta 0.217 holds 0.63 s; pure-pursuit bot 420 m zero impacts).
- `src/modes.js`: three scenery modes (`pine`, `sakura`, `fuji`) driving sky/fog/exposure/lights/rain/wetness/petals/ridge+terrain tints/grade; title-screen mode buttons (`#modeSelect`), `localStorage['tougeMode']`, `?mode=`, `Touge.setMode` / `debug.setMode`.
- `src/render.js`: mode-driven sky (clear/glow/glow-tint), uniform-driven lens grade, `setMode`, `checkShaderErrors=false` (kills per-program info-log stalls), shadows enabled on every tier (1024/512 map) so adaptive quality never flips `USE_SHADOWMAP`.
- `src/materials.js`: road v9 (procedural paint, ruts, puddles, rain rings, Fresnel wet sheen, tar seams, petal drifts) and terrain v8 (scanned turf/duff/ochiba/scree/rock layering, petal carpet, mode palette); blossom, sakura bark, far-blossom dome, tuft card, props and fuji vista materials; puddles softened (higher threshold, rougher water, lower additive sheen); grass green desaturated.
- `src/world.js`: chevron boards on bends `|k| > 0.044` (outside of the turn, arrows point into the turn - direction sign fixed so left bends show `<`, right bends show `>`), white delineator posts with orange reflectors every 16 m, gutter slot drains, shoulder pebbles merged into the shared props mesh, tuft cards in spring modes, mode-aware tree mix, Fuji vista billboard, `WorldStreamer.setMode`.
- `src/trees.js`: cherry near/mid/far builders (5-tier vertex-coloured far dome), shared firs.
- `src/weather.js` / `src/smoke.js`: instanced petals + ground drift wrap, mode-driven rain/petal/mist amounts, fog updates, smoke `clear()`.
- `src/main.js`: mode UI + applyMode (title click re-warms queued via `queueWarmup`, `startRun` waits for an in-flight warm), rewritten chase camera (velocity-course blend, critically damped springs, road-height lookup, FOV/shift kicks, roll/buzz), startup warm-up redesign: bind composer render target, `renderer.compile()` only on visible roots, poll `KHR_parallel_shader_compile` with loading %, no synchronous compile against the screen; `__bootLog`/`__warmLog` keep phase timings.
- `index.html`: title-screen mode selector markup/CSS.
- Verified: chevron arrows point into left and right bends in close-up QA shots; Fuji visible on the horizon in Fuji mode at s=150; sakura blossom canopy + petals render; low tier (q=2) first frame after START ~8 ms CPU, ~58-60 fps, ~240 calls / ~463-485k tris; boot console clean (0 errors/warnings). Cold driver cache boot ~15-40 s worst case but progress stays live (no single 30-45 s freeze); warm boot ~8 s.
- Credits: `assets/touge/fuji/CREDITS.md` + `LICENSE-fuji-drift.txt` for the 16 Fuji Drift texture sheets.

## AAA pass (live title hero, pause, white studio, tail-burn, hairpins, cover) - latest

- `src/road.js` + `src/world.js`: switchback planner (seed 42 -> 5 hairpins at s ~ 212-235, 331-359, 429-457, 513-534, 592-615); road always descends. Terrain is now a world-space heightfield flat-blended under the roadbed and streamed as 64 m near / 128 m far tiles (pumped 2 per frame); `setMode` rebuilds synchronously.
- `src/render.js`: new `TailBurnPass` in the composer between RenderPass and bloom - extracts saturated red from linear HDR, half-res ping-pong accumulation (build ~0.3 s, decay ~2.4 s, clamp 3.2), 9-tap halo composite (strength 0.72). AE86 gain 1.0, R34 0.55, boost while braking/handbraking. Reflections cadence 0.40 s/2, 0.34 s/3, 0.28 s/4; probe off at low tier.
- `src/studio.js` (new): `CarStudio` white cyclorama garage - PMREM studio env swapped onto the real car materials (restored on close), key/fill/rim lights + 1024 shadow, contact shadow, drag orbit / wheel zoom / idle turntable, car framed left of the spec sheet. `SPECS` holds AE86/R34 spec data. Warmed at boot so opening it never hitches.
- `src/main.js`: live title hero camera orbiting the car's front-right quarter (`HERO`, `heroPose`, `renderTitle`), title renders the live scene continuously behind the copy; START runs a 1.8 s camera sweep around the flank while auto-throttling into the run. New pause state (`setPaused`, `KeyP`/Escape, pause GUI wiring, audio muted while paused), `quitToTitle`, `restartRun` clears pause; garage (`toggleGarage`) works from title and pause, keeps pause state while the studio is open. Debug additions: `setPause`, `quitToTitle`, `openGarage`, `setView`, `setBurn`, `setCarGain`, `titleTime`, `setTitleTime`, `studio`, stats fields for tiles/farQ/tileMs/pause/garage/car/mode/burn/refl/probe.
- `index.html` + `src/ui.js` rewritten: warm-paper / near-black / red / amber / green system, Barlow + Barlow Condensed (OFL) + Matcha Style; live loading overlay with brand/coords/status/tip; title layout (brand, kicker, FUJI/TOUGE lockup, biome cards, START, GARAGE, controls, footer); pause modal with biome reselect cards, resume, garage, restart, mute, quit; white-studio caption + light garage side sheet with spec grid/bars and AE86/R34 cards; HUD markup kept to the reference; all previous IDs preserved.
- Cover art rendered from the chase camera in pine mode: `assets/itch-cover.png|webp` 1920x1080 (zoomed crop + dark-left grade + type lockup) and `assets/itch-cover-630x500.png|webp` (630x500 @2x).
- Verified headless (Chromium, `?v=123`): title hero front 3/4 AE86 with lamps + wet reflection in pine/sakura/fuji, biome clicks swap the live scene, START camera sweep + chase HUD, tail glow after braking, pause GUI + pause biome click (fuji -> pine live), garage white studio AE86 <-> R34 + spec panel + close restores car to the title hero, 0 console errors/warnings. Physics suite still 26/26.
- Perf caveat: headless software GL is slow (~13-21 fps at low tier, ~46-75 ms, 260-450 calls, 317-450k tris); auto-quality only steps down in play, title/studio run at 60 fps (16.7 ms). Real-GPU numbers not re-measured this pass.

## Git history (already done)

- 93 local commits on main (38 original + 59 interleaved by timestamp)
- Faked commits removed
- git gc reduced .git from 113M to 72M

## Pending

- Push to origin/main (https://github.com/qaimkhaniarzan-hub/Touge.git) fails with HTTP 408 / connection reset on the large pack; local repo is correct, upload pending when connection allows