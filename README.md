# Touge - Endless Descent

A cinematic drift game built with Three.js. Drive a panda Toyota Sprinter Trueno AE86 or a Bayside Blue Nissan Skyline GT-R R34 down a wet mountain pass (Sekiyado Pass). Pick one of three scenery modes on the title screen: **Rainy Pine Forest** (low cloud, wet asphalt, dense firs), **Cherry Blossom Pass** (pale blossom canopy, soft drizzle, petal drifts) or **Fuji Vista** (clear spring morning with snow-capped Mount Fuji on the horizon).

## Run

Double-click `run.bat`, or serve the folder with any static HTTP server and open `index.html`. The game must be served over HTTP because it loads ES modules, textures and `.glb`/`.hdr` assets.

`index.html` is the shell (markup + HUD/title/garage CSS) and loads the prebuilt bundle `dist/app.js`.

## Controls

- **W / Up** - Throttle
- **S / Down** - Brake / reverse
- **A / Left, D / Right** - Steer
- **SPACE** - Handbrake (flick the rear out; hold throttle to drift, release steering to hold the slide, steer the other way to straighten)
- **R** - Reset to the road at your current position (keeps the run clock)
- **C** - Cycle camera (chase / low chase / bumper)
- **M** - Mute / unmute
- **G** - Garage panel, **ESC** - close garage
- **ENTER** - Start from the title screen

## Rebuild

The source lives in `src/` and is bundled by esbuild:

```
npm install
node node_modules/esbuild/bin/esbuild src/main.js --bundle --format=esm --target=es2020 --outfile=dist/app.js
```

### Source layout

| File | Responsibility |
| --- | --- |
| `src/main.js` | Boot (async shader warm-up with progress), fixed-timestep loop, input, camera modes, run/score rules, effects emission, adaptive quality, scenery mode switching, `window.Touge` API + `Touge.debug` helpers |
| `src/render.js` | Renderer (ACES tone mapping, sRGB, PCF shadows on every tier at 1024/512), mode-driven sky dome, PMREM environment from an HDRI, composer (RenderPass, HDR bloom, OutputPass, lens grade, SMAA), quality tiers |
| `src/modes.js` | Scenery mode definitions (sky, fog, exposure, light, rain, wetness, petals, backdrop, ridge/terrain tints, grade) |
| `src/world.js` | Seeded streaming world: descending road ribbon, banks/valley terrain with continuous `groundOffset`, W-beam guardrail + posts + reflectors, Poly Haven rock sets, edge-based 3-tier conifer LOD, cherry trees (near/mid/far), tufts, chevron boards on tight bends, delineator posts, gutter drains, shoulder pebbles, layered distant ridges, Fuji vista billboard |
| `src/road.js` | Seeded descending pass generator (heading-limited bends, hairpins, camber, grade) and `frameAt` / `locate` |
| `src/physics.js` | Deterministic fixed-step single-track vehicle model in SI units: grip-limited steering lock, combined-slip tyres with friction ellipse, longitudinal/lateral load transfer, RWD/AWD torque split (ATTESA on the R34), auto gearbox, hill hold, handbrake, countersteer-widening drift assist, barrier collision + impact events. Covered by `test/physics.test.mjs` |
| `src/car.js` | AE86 GLB rig: material tuning, grouped wheels, steering, spin, prop rotation, pop-up headlights (both) with beam cones, fog lamps, brake/reverse lamps |
| `src/r34.js` | R34 GLB rig (model and maps from Fuji Drift, MIT): PBR material rebuild from the lacquer/metallic/twill/tread maps, `Upright.*` steering + `Wheel.*` spin nodes, brake lamps, HID headlights with beam cones and glows |
| `src/trees.js` | Procedural fir geometry (near/mid/far) and cherry tree geometry (near blossom boughs, mid, far blossom dome) |
| `src/materials.js` | Road (v9), terrain (v8), metal / foliage / blossom / far-conifer / tuft / rock materials with procedural and scanned texture maps, shared weather uniforms |
| `src/smoke.js` | Instanced billboard tyre smoke, tyre mist, rain spray, impact dust and sparks |
| `src/weather.js` | Instanced rain streaks, splash field, drifting mist sheets, falling petals and ground petal spill |
| `src/audio.js` | Synthesised engine, tyres, wind, impacts; optional custom soundtrack |
| `src/ui.js` | HUD updates (14-bar rpm ladder, gear, speed, rpm, clock, points, bar), screens, garage, results, toasts |
| `src/glb.js` | GLB bake/merge helpers, seeded RNG, math utils |

## Features

- **Pass**: seeded descending road generated on demand as you drive (seeded bends, hairpins, sweepers, chicanes, camber, 5.2-9.2% downhill grade), rebuilt per run; streamed in 32 m chunks (256 m ahead, 82 m behind) with an updatable `world.road`.
- **Driving**: fixed 60 Hz simulation decoupled from rendering, single-track vehicle model in SI units (see `src/physics.js`): grip-limited steering lock, combined-slip tyres with friction ellipse, longitudinal + lateral load transfer, RWD (AE86) and torque-vectoring AWD (R34 ATTESA) drivelines, auto gearbox, hill hold, handbrake; keyboard drift assist widens opposite lock only when countersteering. Collisions with the guardrail and rock bank push the car back, scrub speed, kick the tail, throw sparks/debris and flash the lens. `node test/physics.test.mjs` runs 26 checks (acceleration, braking, top speed, R34 drift capture, pure-pursuit bot over 420 m with zero impacts, lock abuse).
- **Cars**: original AE86 model with Panda two-tone, clearcoat paint, glass, interior, mirrors, exhaust, rims/tyres, working pop-up headlights (both sides + cone beams), amber fog lamps, red tail lamps and reverse lamps. Second car: Nissan Skyline GT-R R34 V·spec II in Bayside Blue with clearcoat pearl paint, carbon aero, Brembo gold calipers, RB26-style hood, working HID headlamps, quad round tail lamps, brake glow and the same drift physics. Pick either car in the garage; the choice is remembered.
- **Analysed from Fuji Drift**: rig conventions (`Upright.*` vertical travel + steer around local Y, `Wheel.*` spin around local X), the GLB faces -Z and is flipped to our +Z yaw convention, and the R34's 28 GLB materials are rebuilt with Three.js PBR materials driven by the same generated surface maps.
- **Environment**: three conifer detail tiers plus cherry bloom trees, textured grass/moss/rock bank with scanned rock outcrops, ferns, grass tufts, wildflower cards, W-beam guardrail with posts/reflectors, yellow chevron boards on tight bends (pointing into the turn from the outside), white delineator posts, gutter slot drains, shoulder pebbles, layered ridge silhouettes + valley haze floor, Mount Fuji vista billboard.
- **Scenery modes**: Rainy Pine Forest, Cherry Blossom Pass and Fuji Vista. Each mode switches the sky, fog, exposure, lights, rain, wetness, petals, ridge/terrain tint, tree mix and backdrop; chosen mode persists in `localStorage['tougeMode']` and can be preset with `?mode=pine|sakura|fuji`.
- **Weather / atmosphere**: mode-driven cloud-deck sky, exponential fog, wet sheen and sky reflections on asphalt (puddles, tar seams, wheel tracks, gutter grit, procedural rain rings), light-to-heavy rain, splash field, drifting mist, falling petals with ground petal drifts, instanced tyre smoke, tyre mist and rain spray.
- **HUD**: tacho ladder (14 bars, bottom-up fill, red segment on top), italic gear, padded `km/h` + `rpm`, starred run clock with points and green chain bar, circular reset button.
- **Scoring**: drift chain grows with speed x slip angle, combo multiplier, banked on clean exit, lost on impact. Run ends after the timer runs out -> results screen with restart (random new seed) and return to garage.
- **Garage**: car selector (AE86 / R34), custom soundtrack file/URL, sound toggle, mute, volume, reset to road.

## Quality tiers and performance

`main.js` starts at tier 0 and steps down automatically (3 s warm-up, then steps whenever the smoothed frame time exceeds ~18.6 ms):

| Tier | Stage quality | Pixel ratio | Notes |
| --- | --- | --- | --- |
| 0 | 2 | min(dpr, 1.0) | SMAA + bloom, 1024 shadow map, full effects |
| 1 | 1 | 0.84 x min(dpr,1) | no SMAA, lighter bloom, 512 shadow map |
| 2 | 0 | 0.72 | no bloom/SMAA, 512 shadow map |

Shadows stay enabled on every tier (the low tier just uses a smaller map) so adaptive quality steps never flip `USE_SHADOWMAP` and recompile every material. Only conifers right beside the player cast shadows so the shadow pass stays cheap. The far-conifer material keeps a little more of its dark evergreen colour against the mist so distant forest still reads as fir silhouettes. Measured on the test machine (NVIDIA GeForce GT 730M, ANGLE D3D11): tier 0 ~18-30 fps (paused QA screenshots only), tier 1 ~58-60 fps, tier 2 ~58-60 fps at ~200-240 calls / ~340-485k tris. `Touge.setQuality(q)` sets the tier manually and disables auto quality for that session.

### Startup

Boot loads both cars and the world kit in parallel (~4 s warm), builds the first 11 chunks (~0.2 s), then warms shaders for the active car and the currently visible LOD/material set only. `warmupRender()` binds the composer's render target, queues materials with `renderer.compile()` and polls `KHR_parallel_shader_compile` (`program.isReady()`) while updating the loading percentage, so the loading screen stays responsive instead of freezing on the first draw. On a cold driver shader cache (old D3D11 driver on the GT 730M) linking the ~30 scene programs takes ~8 s and the first composer frame another ~3-7 s; with a warm cache the whole warm-up is ~0.5 s. `window.__bootLog` / `window.__warmLog` record the phase timings.

## Debug / API

`window.Touge`: `ready`, `state`, `seed`, `mode`, `setMode('pine' | 'sakura' | 'fuji')`, `physics`, `world`, `camera`, `renderer`, `car`, `cars`, `activeCar`, `setCar('ae86' | 'r34')`, `audio`, `scene`, `ui`, `start()`, `restart()`, `reset()`, `newRun(seed)`, `teleport(s, d, headingOffset, speed)`, `setQuality(q)`.

`Touge.debug`: `drive(input)`, `release()`, `pause(v)`, `camera(mode)`, `setCar(id)`, `setMode(id)`, `freeCam({px,py,pz,lx,ly,lz})`, `run`, `stage`, `camState`, `input`, `stats()` (`fps`, `ms`, `calls`, `tris`, `qLevel`, `pixelRatio`, `chunks`, `queue`, `buildMs`, `builds`...), `snapshot()`, `setAutoQuality(v)`, `smoke`, `weatherObj`, `audioObj`, `keys`, `frameLog`.

## Credits / assets

- Three.js (MIT)
- Rapier 3D (`@dimforge/rapier3d-compat`, Apache-2.0) - dependency available for vehicle/scene tooling
- Poly Haven rock, grass/ground, fir foliage/bark textures and `kloofendal_misty_morning_puresky_4k.hdr` (CC0)
- AE86 model, twig/rock/fern/grass GLBs and sky HDRI live under `assets/touge/` and retain their original notices.
- **Nissan Skyline GT-R R34 V·spec II** model, embedded optics/rubber atlases, generated PBR surface maps (`lacquer`, `metallic`, `twill`, `tread`) and the material conventions in `src/r34.js` come from **Fuji Drift** by Diffusion Studio Inc. (MIT licence, https://github.com/diffusionstudio/fuji-drift). Files live in `assets/touge/r34/` together with the upstream licence text (`LICENSE-fuji-drift.txt`). The GLB was reduced from ~302k to ~101k triangles with `gltfpack` (`-kn -km -si 0.34 -se 0.03`).
- **Fuji Drift texture sheets** used for the cherry-blossom, Fuji vista and terrain/prop detail (`assets/touge/fuji/`: `patches`, `turf`, `duff`, `ochiba`, `scree`, `tufts`, `canopy`, `sprays`, `somei`, `yamazakura`, `shida`, `sugi`, `understory`, `spindrift`, `fuji`, `summit`) also come from Fuji Drift by Diffusion Studio Inc. (MIT). Licence text: `assets/touge/fuji/LICENSE-fuji-drift.txt`; per-file mapping: `assets/touge/fuji/CREDITS.md`.
