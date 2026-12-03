# FUJI // TOUGE

A single-file, fog-drowned evening drift descent on a procedural Mount Fuji touge. Built with Three.js, WebGL and the Web Audio API.

## Demo

On Windows, double-click **play.bat** (or **run.bat**). It starts a local Python server on port 8000 (or reuses one already running) and opens **http://127.0.0.1:8000/**.

From this folder you can also run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open **http://127.0.0.1:8000/** and click **START DESCENT**. A local server is required because the page is an ES module and loads the car, road and sky textures with fetch. An internet connection is needed for the Three.js (r160) and Rapier CDN modules; the car, sky, forest, textures and soundtrack are local.

## Controls

| Key | Action |
| --- | --- |
| `W` / `↑` | Throttle |
| `A` `D` / `←` `→` | Steer |
| `Space` | Handbrake / initiate a slide |
| `Shift` | Nitro boost |
| `C` | Cycle camera (chase / cockpit) |
| `R` | Reset to last checkpoint (or start) |
| `M` | Mute |
| `G` / `Esc` | Open / close the garage |

Build speed on the straight, then hold the handbrake and steer to rotate the car. Modulate the steering and stay off the guardrail to keep the combo; straighten out to bank the drift score. The pass is procedurally infinite, so there is no finish line: the road keeps generating ahead as you drive.

The chase camera is a low cinematic boom. It lags the car's heading and side-slips through drifts, and kicks on every beat of the soundtrack at 130 BPM (only while music is playing and unmuted). Press `C` (or click the `CAM` chip) to drop into the right-hand cockpit: the wheel countersteers, the shifter moves and the speedometer needle follows the run. Chinese lanterns, red rear lenses and drifting tyre smoke complete the descent.

## The pass

The road is a barely two-car-wide mountain pass: one cramped metalled lane each side of a broken white centre line, gravel shoulders and a guardrail with no safety net. Oncoming traffic arrives in staggered waves, leaving one lane open in each formation for a slalom line. The challenge is the surface, the fog, the tight camber and your own entry speed.

Dense stylised pines are instanced along both sides of the road, with close hedge pines framing the tarmac and a broader forested slope behind them. The supplied hero car is auto-normalised and its split tyre, hub, brake and disc meshes are collected onto four live spin pivots, so the wheels roll and the front pair steers. Guardrails, checkpoints, roadside lamps and drifting atmospheric motes fill the pass. The HUD minimap shows the nearby road and your position/heading in real time.

## Minimap & ghost

The HUD minimap (top-left) is a rotating radar showing the nearby road and your position/heading.

Your best-scoring full descent is recorded automatically and saved to `localStorage` under `fuji-touge-ghost`. On later runs it replays as a translucent cyan silhouette you can chase; pass it and the ghost is replaced. Clear it (or your best score) with:

```powershell
# in the browser console on localhost
localStorage.removeItem("fuji-touge-ghost")
localStorage.removeItem("fuji-touge-best")
```

Ghost replay can be turned off with `gameplay.ghost: false` in the config.

## Drag and drop

Drop a `.glb` / `.gltf` anywhere in the window to load a car, or drop `.mp3` / `.ogg` / `.wav` to load a soundtrack. The Garage offers the same controls plus volume, play/pause, mute and the synthesized engine toggle.

## Included assets

- `assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb` — the hero AE86, auto-normalised to a 4.28 m footprint.
- `assets/touge/EveningSkyHDRI046B_4K_HDR.exr` — the primary evening sky, converted to an equirectangular environment and PMREM-filtered for reflections.
- `assets/touge/road_albedo.jpg`, `road_normal.png`, `road_orm.png` — the wet-look asphalt set, tiled along each lane.
- `assets/touge/pine_tree__low_poly_stylized_tree.glb` — the instanced pine forest.
- `assets/touge/road.glb` — the supplied road mesh, kept for reference.
- `assets/audio/boogie.mp3` — the 130 BPM soundtrack.
- `assets/fonts/Matcha Style.otf` — display face used by the title and HUD.

All are optional: delete or rename them and the game falls back to the procedural coupe and procedural sky.

## Physics

The car uses Rapier 3D with the Drop Zone-derived `DropzoneVehicle` controller: raycast suspension, combined-slip tyres, a six-speed gearbox, ABS/traction/stability assists and a fixed 120 Hz step. Guardrail contact projects the car's body box onto the rail, so an angled car meets the barrier at its corner rather than its centre; the outward hit is reflected with a little restitution while the car scrubs speed and yaw. Body roll/pitch is driven by lateral and longitudinal load.

The drift tune is deliberately loose: low stability/traction assistance, quicker steering, a rear-grip bias and a throttle/steering "power slide" term that lets the rear step out above ~30 km/h. `Space` adds rear brake torque and cuts rear grip further for initiation; countersteer and throttle hold the angle.

The chase camera keeps a low boom while the orbit heading and look target lag behind the car. A slow heading follow and a small side offset let drifts swing the frame without pushing the car far away, and the raised eye line shows the inside of left-handers. The cockpit camera sits behind the right-hand wheel, letting the body roll and impacts pitch the interior naturally.

The scene renders directly at an adaptive internal resolution. Additive sprites give the headlights and twin red rear lamps a hot glow without the cost of a full-screen bloom pass; radial motion blur with a touch of chromatic aberration, film grain and a warm/cool grade still run above ~50 km/h. Guardrail contact kicks direct yaw into the chassis, so an angled hit visibly rotates the car and throws sparks. Tyre smoke pours off the rear wheels under handbrake, heavy braking or a big slip angle. Cinematic letterbox bars are a fixed DOM overlay, so they never crop the HUD.

## Swap the car

Edit the config at the top of `index.html`:

```js
const TOUGE_CONFIG = {
 car: {
 modelUrl: "assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb",
 targetLength: 4.28,
 forwardAxis: "+Z",
 autoOrient: true,
 rideHeight: 0.02,
 wheelRadius: 0.29,
 },
};
```

The adapter auto-scales the model to `targetLength` and auto-orients the longest horizontal axis toward `+Z`. For animated wheels, use these node names (matching is fuzzy and case-insensitive):

- `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR` — wheel spin pivots
- `Steer_FL`, `Steer_FR` — optional steering pivots (fall back to the wheel pivots)
- `Chassis` — optional body group for roll/pitch/bounce
- `Exhaust_L`, `Exhaust_R` — optional exhaust tips
- `Brake_Light` — optional brake material hook

If a node is missing, the loader falls back to tyre/hub geometry detection, then a proxy wheel at the measured corner. Use the Garage picker or drag-and-drop to test a model without editing the file.

## Swap the soundtrack

```js
audio: {
 soundtrackUrl: "assets/audio/boogie.mp3",
 volume: 0.62,
 bpm: 130,
 synthEnabled: true,
 engineLevel: 0.55,
}
```

Local files and cross-origin URLs both work. The synthesized engine/tire layer can be kept underneath or disabled in the Garage.

## Notes

- Best score persists in `localStorage` under `fuji-touge-best`; the best-run ghost under `fuji-touge-ghost`.
- `window.Touge` exposes the scene, renderer, rig, audio, player, game state, `ghost`, `step(dt)`, `updateCamera(dt)` and `cameraState` for quick debugging.
- No build step. Three.js and Rapier are loaded from CDNs; all game code, car, sky, forest, road textures and soundtrack are local files.
