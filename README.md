# Touge - Endless Descent

A cinematic drift game built with Three.js and Rapier. Drive a panda Toyota Sprinter Trueno AE86 or a Bayside Blue Nissan Skyline GT-R R34 down a wet mountain pass (Sekiyado Pass) under a low overcast, through dense firs, a W-beam guardrail and mossy rock banks.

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
| `src/main.js` | Boot, fixed-timestep loop, input, camera modes, run/score rules, effects emission, adaptive quality, `window.Touge` API + `Touge.debug` helpers |
| `src/render.js` | Renderer (ACES tone mapping, sRGB, shadows), procedural overcast sky dome with layered cloud deck, PMREM environment from an HDRI, composer (RenderPass, subtle HDR bloom, OutputPass, lens grade, SMAA), quality tiers |
| `src/world.js` | Seeded streaming world: descending road ribbon, banks/valley terrain with continuous `groundOffset`, W-beam guardrail + posts + reflectors, Poly Haven rock sets, edge-based 3-tier conifer LOD, ferns/grass/shrubs, layered distant ridges |
| `src/road.js` | Seeded descending pass generator (heading-limited bends, hairpins, camber, grade) and `frameAt` / `locate` |
| `src/physics.js` | Deterministic fixed-step vehicle model: RWD bicycle model with combined-slip tyres, friction ellipse, load transfer, auto gearbox, hill hold, handbrake, keyboard drift-assist stabiliser, road-side collision + impact events |
| `src/car.js` | AE86 GLB rig: material tuning, grouped wheels, steering, spin, prop rotation, pop-up headlights (both) with beam cones, fog lamps, brake/reverse lamps |
| `src/r34.js` | R34 GLB rig (model and maps from Fuji Drift, MIT): PBR material rebuild from the lacquer/metallic/twill/tread maps, `Upright.*` steering + `Wheel.*` spin nodes, brake lamps, HID headlights with beam cones and glows |
| `src/trees.js` | Procedural fir geometry: near (trunk + whorls of alpha-cut bough cards), mid (cheaper bough cards), far (solid tiered conifer) |
| `src/materials.js` | Road / terrain / metal / foliage / bark / far-conifer / rock materials with procedural and scanned texture maps |
| `src/smoke.js` | Instanced billboard tyre smoke, rain spray, impact dust and sparks |
| `src/weather.js` | Rain streaks, drifting mist sheets |
| `src/audio.js` | Synthesised engine, tyres, wind, impacts; optional custom soundtrack |
| `src/ui.js` | HUD updates (14-bar rpm ladder, gear, speed, rpm, clock, points, bar), screens, garage, results, toasts |
| `src/glb.js` | GLB bake/merge helpers, seeded RNG, math utils |

## Features

- **Pass**: seeded descending road generated on demand as you drive (seeded bends, hairpins, sweepers, chicanes, camber, 5.2-9.2% downhill grade), rebuilt per run; streamed in 32 m chunks (256 m ahead, 82 m behind) with an updatable `world.road`.
- **Driving**: fixed 60 Hz simulation decoupled from rendering; RWD drift model with progressive grip loss and keyboard-friendly drift assist (steer into the slide to deepen, neutral to hold, counter-steer to exit). Collisions with the guardrail and rock bank push the car back, scrub speed, kick the tail, throw sparks/debris and flash the lens.
- **Cars**: original AE86 model with Panda two-tone, clearcoat paint, glass, interior, mirrors, exhaust, rims/tyres, working pop-up headlights (both sides + cone beams), amber fog lamps, red tail lamps and reverse lamps. Second car: Nissan Skyline GT-R R34 V·spec II in Bayside Blue with clearcoat pearl paint, carbon aero, Brembo gold calipers, RB26-style hood, working HID headlamps, quad round tail lamps, brake glow and the same drift physics. Pick either car in the garage; the choice is remembered.
- **Analysed from Fuji Drift**: rig conventions (`Upright.*` vertical travel + steer around local Y, `Wheel.*` spin around local X), the GLB faces -Z and is flipped to our +Z yaw convention, and the R34's 28 GLB materials are rebuilt with Three.js PBR materials driven by the same generated surface maps.
- **Environment**: three conifer detail tiers (near boughs up to ~52 m ahead, cheaper card firs to ~136 m, misty cone firs beyond), textured grass bank with mossy rock strata, scanned rock outcrops, ferns, grass tufts and verges, W-beam guardrail with posts/reflectors, layered ridge silhouettes + valley haze floor.
- **Weather / atmosphere**: overcast cloud-deck sky, exponential fog, wet sheen on asphalt, light rain streaks, drifting mist, tyre smoke puffs with a soft billowy alpha texture, rain spray.
- **HUD**: tacho ladder (14 bars, bottom-up fill, red segment on top), italic gear, padded `km/h` + `rpm`, starred run clock with points and green chain bar, circular reset button.
- **Scoring**: drift chain grows with speed x slip angle, combo multiplier, banked on clean exit, lost on impact. Run ends after the timer runs out -> results screen with restart (random new seed) and return to garage.
- **Garage**: car selector (AE86 / R34), custom soundtrack file/URL, sound toggle, mute, volume, reset to road.

## Quality tiers and performance

`main.js` starts at tier 0 and steps down automatically (3 s warm-up, then steps whenever the smoothed frame time exceeds ~18.6 ms):

| Tier | Stage quality | Pixel ratio | Notes |
| --- | --- | --- | --- |
| 0 | 2 | min(dpr, 1.0) | SMAA + bloom, 1024 shadow map, full effects |
| 1 | 1 | 0.84 x min(dpr,1) | no SMAA, lighter bloom, 512 shadow map |
| 2 | 0 | 0.72 | no bloom/SMAA/shadows |

Only conifers right beside the player (roughly 38 m ahead / 26 m behind) cast shadows so the shadow pass stays cheap. The far-conifer material keeps a little more of its dark evergreen colour against the mist so distant forest still reads as fir silhouettes. Measured on the test machine (NVIDIA GeForce GT 730M, ANGLE D3D11): tier 0 ~18-30 fps (8-45 across runs, very noisy), tier 1 ~60 fps, tier 2 ~60 fps at ~350k tris / ~160 draw calls (AE86) or ~377k tris / ~220 draw calls (R34). `Touge.setQuality(q)` sets the tier manually and disables auto quality for that session.

## Debug / API

`window.Touge`: `ready`, `state`, `seed`, `physics`, `world`, `camera`, `renderer`, `car`, `cars`, `activeCar`, `setCar('ae86' | 'r34')`, `audio`, `scene`, `ui`, `start()`, `restart()`, `reset()`, `newRun(seed)`, `teleport(s, d, headingOffset, speed)`, `setQuality(q)`.

`Touge.debug`: `drive(input)`, `release()`, `pause(v)`, `camera(mode)`, `setCar(id)`, `freeCam({px,py,pz,lx,ly,lz})`, `run`, `stage`, `camState`, `input`, `stats()` (`fps`, `calls`, `tris`, `qLevel`, `pixelRatio`, `chunks`, `buildMs`...), `snapshot()`, `setAutoQuality(v)`.

## Credits / assets

- Three.js (MIT)
- Rapier 3D (`@dimforge/rapier3d-compat`, Apache-2.0) - dependency available for vehicle/scene tooling
- Poly Haven rock, grass/ground, fir foliage/bark textures and `kloofendal_misty_morning_puresky_4k.hdr` (CC0)
- AE86 model, twig/rock/fern/grass GLBs and sky HDRI live under `assets/touge/` and retain their original notices.
- **Nissan Skyline GT-R R34 V·spec II** model, embedded optics/rubber atlases, generated PBR surface maps (`lacquer`, `metallic`, `twill`, `tread`) and the material conventions in `src/r34.js` come from **Fuji Drift** by Diffusion Studio Inc. (MIT licence, https://github.com/diffusionstudio/fuji-drift). Files live in `assets/touge/r34/` together with the upstream licence text (`LICENSE-fuji-drift.txt`). The GLB was reduced from ~302k to ~101k triangles with `gltfpack` (`-kn -km -si 0.34 -se 0.03`).
