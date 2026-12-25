# Touge - Endless Descent

A cinematic drift game built with Three.js. Drive a panda Toyota Sprinter Trueno AE86 or a Bayside Blue Nissan Skyline GT-R R34 down a wet mountain pass (Sekiyado Pass) that only ever goes downhill, with real switchbacks and hairpins. Pick one of three live scenery modes: **Rainy Pine Forest** (low cloud, wet asphalt, dense firs), **Cherry Blossom Pass** (pale blossom canopy, soft drizzle, petal drifts) or **Fuji Vista** (clear spring morning with snow-capped Mount Fuji on the horizon).

The title screen is a live, front-facing camera orbit around the active car: headlights and fog lamps on, wet asphalt reflecting the lamps and the sky, rain or petals falling. Clicking a scenery mode on the title screen rebuilds the scene behind the car immediately. START sweeps the camera around the flank into the chase view while the car rolls away down the pass.

## Run

Double-click `run.bat`, or serve the folder with any static HTTP server and open `index.html`. The game must be served over HTTP because it loads ES modules, textures and `.glb`/`.hdr` assets.

`index.html` is the shell (markup + HUD/title/pause/garage CSS) and loads the prebuilt bundle `dist/app.js`.

## Controls

- **W / Up** - Throttle
- **S / Down** - Brake / reverse
- **A / Left, D / Right** - Steer
- **SPACE** - Handbrake (flick the rear out; hold throttle to drift, release steering to hold the slide, steer the other way to straighten)
- **R** - Reset to the road at your current position (keeps the run clock)
- **C** - Cycle camera (chase / low chase / bumper)
- **M** - Mute / unmute
- **G** - White-studio garage (3D car viewer + spec sheet)
- **P / ESC** - Pause menu (biome reselect, resume, garage, restart, mute, quit to title); ESC closes the garage, or pauses during a run
- **ENTER** - Start from the title screen
- **Drag / wheel** in the garage - Orbit / zoom the studio camera

## Screens

- **Title**: live front 3/4 hero camera on the car, brand lockup, FUJI / TOUGE title, live biome cards (the scene switches as you click them), START DESCENT, GARAGE, controls legend and footer meta. The static `assets/title-bg.webp` / `title-fg.webp` poster is only used for the first paint before the first live frame.
- **Loading**: full-bleed poster with brand, coordinates, status line, track name and a rotating driving tip; the live hero scene renders and cross-fades in behind it as soon as the first frame is ready.
- **Pause**: frosted modal with RESUME, 3D GARAGE, live biome cards (switch the world while paused; the pause background re-renders through the new biome), RESTART RUN, sound level, QUIT TO TITLE. The run clock holds while paused.
- **Garage**: the real 3D car on a seamless white cyclorama (PMREM studio lighting, soft key shadow, contact shadow, turntable idle and drag-orbit), a light spec sheet with the AE86 / R34 selector, year, chassis, engine, power, weight, 0-100, top speed, torque, drive, gearbox and power/grip/drift/weight bars, plus sound and custom soundtrack controls. Reachable from the title, the pause menu or the in-run garage button.
- **Results**: run summary with score, distance, top speed, clean drifts; restart with a new seed or return to the title.

## Rebuild

The source lives in `src/` and is bundled by esbuild:

```
npm install
node node_modules/esbuild/bin/esbuild src/main.js --bundle --format=esm --target=es2020 --outfile=dist/app.js
```

### Source layout

| File | Responsibility |
| --- | --- |
| `src/main.js` | Boot (async shader warm-up with progress), fixed-timestep loop, input, hero/title camera, camera modes + START camera shift, pause state, garage/studio integration, run/score rules, effects emission, adaptive quality, scenery mode switching, tail-burn boost, `window.Touge` API + `Touge.debug` helpers |
| `src/render.js` | Renderer (ACES tone mapping, sRGB, PCF shadows on every tier at 1024/512), mode-driven sky dome, PMREM environment, composer (RenderPass, `TailBurnPass`, HDR bloom, OutputPass, lens grade, SMAA), quality tiers, planar reflection + probe cadence |
| `src/studio.js` | `CarStudio` + `SPECS`: white-studio 3D garage (PMREM RoomEnvironment, key/fill/rim lights, 1024 shadow, contact shadow, orbit/zoom/idle turntable, material env swap and restore), per-car spec data for the UI |
| `src/modes.js` | Scenery mode definitions (sky, fog, exposure, light, rain, wetness, petals, backdrop, ridge/terrain tints, grade, UI copy) |
| `src/road.js` | Seeded descending pass generator with switchback planner (hairpins), camber, grade, world-space heightfield terrain, `frameAt` / `locate` |
| `src/world.js` | Streaming world: road ribbon, tiled near/far terrain streamer (64 m / 128 m tiles), W-beam guardrail + posts + reflectors, chevron boards on hairpins, delineators, gutter drains, shoulder pebbles, 3-tier conifers, cherry trees, tufts, rocks, ridge silhouettes, Fuji vista billboard, per-mode rebuild |
| `src/physics.js` | Deterministic fixed-step single-track vehicle model in SI units: grip-limited steering lock, combined-slip tyres with friction ellipse, longitudinal/lateral load transfer, RWD/AWD torque split (ATTESA on the R34), auto gearbox, hill hold, handbrake, countersteer-widening drift assist, barrier collision + impact events. Covered by `test/physics.test.mjs` |
| `src/car.js` | AE86 GLB rig: material tuning, grouped wheels, steering, spin, prop rotation, pop-up headlights (both) with beam cones, fog lamps, brake/reverse lamps |
| `src/r34.js` | R34 GLB rig (model and maps from Fuji Drift, MIT): PBR material rebuild from the lacquer/metallic/twill/tread maps, `Upright.*` steering + `Wheel.*` spin nodes, brake lamps, HID headlights with beam cones and glows |
| `src/trees.js` | Procedural fir geometry (near/mid/far) and cherry tree geometry (near blossom boughs, mid, far blossom dome) |
| `src/materials.js` | Road, terrain, metal / foliage / blossom / far-conifer / tuft / rock materials with procedural and scanned texture maps, shared weather uniforms |
| `src/smoke.js` | Instanced billboard tyre smoke, tyre mist, rain spray, impact dust and sparks |
| `src/weather.js` | Instanced rain streaks, splash field, drifting mist sheets, falling petals and ground petal spill |
| `src/audio.js` | Synthesised engine, tyres, wind, impacts; optional custom soundtrack |
| `src/ui.js` | HUD updates (14-bar rpm ladder, gear, speed, rpm, clock, points, bar), screens, pause, garage spec sheet, results, toasts |
| `src/glb.js` | GLB bake/merge helpers, seeded RNG, math utils |

## Features

- **Pass**: seeded descending road generated on demand (seeded bends, hairpins, sweepers, chicanes, camber, 5.2-9.2% downhill grade). A switchback planner inserts real hairpins (seed 42 puts them around s = 212-235, 331-359, 429-457, 513-534 and 592-615 m) with chevron boards, guardrail and wider roadbed through the turn. Terrain is a world-space heightfield streamed as 64 m near tiles (35x35) and 128 m far tiles (19x19, budgeted per frame), so the mountain stays continuous on both sides of a hairpin; the roadbed is flattened into it.
- **Reflections**: planar road reflection pass plus a cube probe for car paint and glass, both refreshed on a tier-dependent cadence so the wet asphalt picks up lamps, sky and trees without doubling the frame cost.
- **Tail-lamp screen burn**: `TailBurnPass` extracts saturated red from the HDR frame, accumulates it with a fast build (~0.3 s) and slow decay (~2.4 s) in half-res ping-pong buffers and composites a soft halo back into the linear frame before bloom/grade. The AE86's red tail lamps burn in strongest and get a boost under braking / handbrake, then linger on screen for a few seconds after you release.
- **Driving**: fixed 60 Hz simulation decoupled from rendering, single-track vehicle model in SI units (see `src/physics.js`): grip-limited steering lock, combined-slip tyres with friction ellipse, longitudinal + lateral load transfer, RWD (AE86) and torque-vectoring AWD (R34 ATTESA) drivelines, auto gearbox, hill hold, handbrake; keyboard drift assist widens opposite lock only when countersteering. Collisions with the guardrail and rock bank push the car back, scrub speed, kick the tail, throw sparks/debris and flash the lens. The R34 is 200 kg heavier with 2.6x the power and AWD grip: faster on exit, harder to rotate, more planted on the throttle. `node test/physics.test.mjs` runs 26 checks (acceleration, braking, top speed, R34 drift capture, pure-pursuit bot over 420 m with zero impacts, lock abuse).
- **Cars**: original AE86 model with Panda two-tone, clearcoat paint, glass, interior, mirrors, exhaust, rims/tyres, working pop-up headlights (both sides + cone beams), amber fog lamps, red tail lamps and reverse lamps. Second car: Nissan Skyline GT-R R34 V·spec II in Bayside Blue with clearcoat pearl paint, carbon aero, Brembo gold calipers, RB26-style hood, working HID headlamps, quad round tail lamps, brake glow and the same drift physics. Pick either car in the garage or studio; the choice is remembered.
- **Analysed from Fuji Drift**: rig conventions (`Upright.*` vertical travel + steer around local Y, `Wheel.*` spin around local X), the GLB faces -Z and is flipped to our +Z yaw convention, and the R34's 28 GLB materials are rebuilt with Three.js PBR materials driven by the same generated surface maps.
- **Environment**: three conifer detail tiers plus cherry bloom trees, textured grass/moss/rock bank with scanned rock outcrops, ferns, grass tufts, wildflower cards, W-beam guardrail with posts/reflectors, yellow chevron boards on hairpins (pointing into the turn from the outside), white delineator posts, gutter slot drains, shoulder pebbles, layered ridge silhouettes + valley haze floor, Mount Fuji vista billboard.
- **Scenery modes**: Rainy Pine Forest, Cherry Blossom Pass and Fuji Vista. Each mode switches the sky, fog, exposure, lights, rain, wetness, petals, ridge/terrain tint, tree mix and backdrop; chosen mode persists in `localStorage['tougeMode']` and can be preset with `?mode=pine|sakura|fuji`.
- **Weather / atmosphere**: mode-driven cloud-deck sky, exponential fog, wet sheen and sky reflections on asphalt (puddles, tar seams, wheel tracks, gutter grit, procedural rain rings), light-to-heavy rain, splash field, drifting mist, falling petals with ground petal drifts, instanced tyre smoke, tyre mist and rain spray.
- **HUD**: tacho ladder (14 bars, bottom-up fill, red segment on top), italic gear, padded `km/h` + `rpm`, starred run clock with points and green chain bar, circular reset button. Hidden while paused.
- **Scoring**: drift chain grows with speed x slip angle, combo multiplier, banked on clean exit, lost on impact. Run ends after the timer runs out -> results screen with restart (random new seed) and return to garage.
- **Audio**: synthesised engine (RPM/load), tyre squeal, wind, impact thuds and drift scoring ticks; muted in title / garage / pause via a single `syncAudioMute` path even when the user muted the game.
- **Cover art**: `assets/itch-cover.png` / `.webp` (1920x1080) and `assets/itch-cover-630x500.png` / `.webp` (630x500, composed at 2x) are rendered from the in-game chase camera in the pine biome and laid out with the game's own Barlow / Matcha type.

## Quality tiers and performance

Auto quality only ever steps down, and only while actually driving; the title/hero and garage loops do not trigger it.

| Tier | Stage quality | Pixel ratio | Notes |
| --- | --- | --- | --- |
| 0 | 2 | min(dpr, 1.0) | SMAA + bloom + probe, 1024 shadow map, full effects |
| 1 | 1 | 0.84 x min(dpr,1) | no SMAA, lighter bloom + probe, 512 shadow map |
| 2 | 0 | 0.72 | no bloom/SMAA/probe, 512 shadow map, reflections refreshed every 4th frame |

Shadows stay enabled on every tier (the low tier just uses a smaller map) so adaptive quality steps never flip `USE_SHADOWMAP` and recompile every material. Only conifers right beside the player cast shadows so the shadow pass stays cheap. `Touge.setQuality(q)` sets the tier manually and disables auto quality for that session. Measured on the test machine (NVIDIA GeForce GT 730M, ANGLE D3D11): tier 0 ~18-30 fps (paused QA screenshots only), tier 1 ~58-60 fps, tier 2 ~58-60 fps. Headless QA numbers are not representative of real GPU performance.

### Startup

Boot loads both cars and the world kit in parallel, builds the first tiles synchronously and starts the studio warm-up (compile the studio materials + PMREM on the active car), then warms shaders for the active car and the visible LOD/material set only. `warmupRender()` frames the hero camera so the loading overlay can render the live front 3/4 car behind it while `KHR_parallel_shader_compile` polling keeps the progress bar moving; far terrain tiles are queued and pumped a couple per frame after boot instead of stalling the first frame. `window.__bootLog` / `window.__warmLog` record the phase timings.

## Debug / API

`window.Touge`: `ready`, `version`, `state`, `seed`, `mode`, `setMode('pine' | 'sakura' | 'fuji')`, `physics`, `world`, `camera`, `renderer`, `car`, `cars`, `activeCar`, `setCar('ae86' | 'r34')`, `audio`, `scene`, `ui`, `start()`, `restart()`, `reset()`, `newRun(seed)`, `teleport(s, d, headingOffset, speed)`, `setQuality(q)`.

`Touge.debug`: `drive(input)`, `release()`, `pause(v)` (freeze sim, keeps HUD), `setPause(v)` (real pause menu), `quitToTitle()`, `openGarage(v)`, `setView(yaw, pitch, zoom)`, `setBurn(v)`, `setCarGain(id, v)`, `setRefl(v)`, `camera(mode)`, `setCar(id)`, `setMode(id)`, `freeCam({px,py,pz,lx,ly,lz})`, `run`, `stage`, `camState`, `input`, `smoke`, `weatherObj`, `audioObj`, `keys`, `frameLog`, `studio`, `pausedGame`, `camShift`, `titleTime`, `setTitleTime(v)`, `setAutoQuality(v)`, `stats()` (fps, ms, calls, tris, qLevel, pixelRatio, chunks, tiles, farQ, buildMs, tileMs, state, paused, pauseMenu, garage, car, mode, camShift, burn, refl, probe...), `snapshot()`.

## Credits / assets

- Three.js (MIT)
- Rapier 3D (`@dimforge/rapier3d-compat`, Apache-2.0) - dependency available for vehicle/scene tooling
- Poly Haven rock, grass/ground, fir foliage/bark textures and `kloofendal_misty_morning_puresky_4k.hdr` (CC0)
- AE86 model, twig/rock/fern/grass GLBs and sky HDRI live under `assets/touge/` and retain their original notices.
- **Nissan Skyline GT-R R34 V·spec II** model, embedded optics/rubber atlases, generated PBR surface maps (`lacquer`, `metallic`, `twill`, `tread`) and the material conventions in `src/r34.js` come from **Fuji Drift** by Diffusion Studio Inc. (MIT licence, https://github.com/diffusionstudio/fuji-drift). Files live in `assets/touge/r34/` together with the upstream licence text (`LICENSE-fuji-drift.txt`). The GLB was reduced from ~302k to ~101k triangles with `gltfpack` (`-kn -km -si 0.34 -se 0.03`).
- **Fuji Drift texture sheets** used for the cherry-blossom, Fuji vista and terrain/prop detail (`assets/touge/fuji/`: `patches`, `turf`, `duff`, `ochiba`, `scree`, `tufts`, `canopy`, `sprays`, `somei`, `yamazakura`, `shida`, `sugi`, `understory`, `spindrift`, `fuji`, `summit`) also come from Fuji Drift by Diffusion Studio Inc. (MIT). Licence text: `assets/touge/fuji/LICENSE-fuji-drift.txt`; per-file mapping: `assets/touge/fuji/CREDITS.md`.
- **Fonts**: Barlow and Barlow Condensed (SIL Open Font License 1.1, licence texts in `assets/fonts/barlow/`) and Matcha Style (`assets/fonts/`, with its bundled readme/info).
- Cover art and title poster assets (`assets/itch-cover*.png|webp`, `assets/title-bg.webp`, `assets/title-fg.webp`, `assets/icon.svg`) are rendered / drawn for this project from the in-game scene and UI.
