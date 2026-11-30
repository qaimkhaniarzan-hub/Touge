# FUJI // TOUGE

A single-file, golden-hour drift descent on a procedural Mount Fuji touge. Built with Three.js, WebGL and the Web Audio API.

## Demo

On Windows, double-click **run.bat**. It starts a local Python server on port 8000 (or reuses one already running) and opens **http://127.0.0.1:8000/**.

From this folder you can also run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open **http://127.0.0.1:8000/** and click **START DESCENT**. A local server is required because the page is an ES module and loads the car/sky textures with fetch. An internet connection is needed for the Three.js (r160) and Rapier CDN modules; the car, sky and game code are local.

## Controls

| Key | Action |
| --- | --- |
| `W` / `↑` | Throttle |
| `A` `D` / `←` `→` | Steer |
| `Space` | Handbrake / initiate a slide |
| `Shift` | Nitro boost |
| `R` | Reset to last checkpoint (or start) |
| `M` | Mute |
| `G` / `Esc` | Open / close the garage |

Build speed on the straight, then hold the handbrake and steer to rotate the car. Modulate the steering and stay off the guardrail to keep the combo; straighten out to bank the drift score. The pass is a closed loop, so there is no finish line: cross the start gate to begin another lap and keep banking score.

The camera is a single close cinematic chase. It lags the car's heading and side-slips through drifts, and kicks hard on every beat of the soundtrack at 130 BPM (only while music is playing and unmuted).

## Traffic & scenery

Seventeen ambient cars from nine low-poly models (kei cars, vans, a pickup, a sport coupe, an SUV and a wagon) circulate in both directions. They are kinematic colliders with live wheel-spin and steering bones, so they read as traffic rather than parked props. Cherry-blossom trees, cedars, guardrails and checkpoints are instanced along the pass.

## Minimap & ghost

The HUD minimap (top-left) shows the whole pass, the three checkpoints and your position/heading in real time.

Your best-scoring full descent is recorded automatically and saved to `localStorage` under `fuji-touge-ghost`. On later runs it replays as a translucent cyan silhouette you can race against; beat it and the ghost is replaced. Clear it (or your best score) with:

```powershell
# in the browser console on localhost
localStorage.removeItem("fuji-touge-ghost")
localStorage.removeItem("fuji-touge-best")
```

Ghost replay can be turned off with `gameplay.ghost: false` in the config.

## Drag and drop

Drop a `.glb` / `.gltf` anywhere in the window to load a car, or drop `.mp3` / `.ogg` / `.wav` to load a soundtrack. The Garage offers the same controls plus volume, play/pause, mute and the synthesized engine toggle.

## Included assets

- `assets/car.glb` — the drift coupe (auto-normalised to 4.45 m).
- `assets/evening_sky.exr` — primary sky: the supplied 4K **EveningSkyHDRI046B** equirectangular HDRI, framed so its sunset sits ahead-right of the starting descent.
- `assets/fuji_sky.jpg` — Mount Fuji panorama fallback, remapped so its low horizon sits on the sky-dome equator.
- `assets/fuji_sky.exr` — original half-float Fuji panorama, kept as a fallback if the JPEG is missing.
- `assets/sky.hdr` — last-resort golden-hour sky if both panoramas are missing.
- `assets/npc/*.glb` — ten rigged traffic cars with `Root`, `Chassis`, `Steer_FL/FR` and `Wheel_FL/FR/RL/RR` bones.
- `assets/audio/boogie.mp3` — the 130 BPM soundtrack.
- `assets/fonts/Matcha Style.otf` — display face used by the title and HUD.

All are optional: delete or rename them and the game falls back to the procedural coupe and procedural sky.

## Physics

The car uses Rapier 3D with the Drop Zone-derived `DropzoneVehicle` controller: raycast suspension, combined-slip tyres, a six-speed gearbox, ABS/traction/stability assists and a fixed 120 Hz step. Guardrails are real trimesh colliders, so angled impacts scrub speed, yaw the car and throw sparks instead of behaving like an invisible wall. Body roll/pitch is driven by lateral and longitudinal load.

The drift tune is deliberately loose: low stability/traction assistance, quicker steering, a rear-grip bias and a throttle/steering "power slide" term that lets the rear step out above ~30 km/h. `Space` adds rear brake torque and cuts rear grip further for initiation; countersteer and throttle hold the angle.

The single chase camera keeps a close boom while the orbit heading and look target lag behind the car. A slow heading follow and a side offset let drifts swing the frame without pushing the car far away.

Post-processing renders the scene to a linear HDR target, adds highlight bloom, radial motion blur with a touch of chromatic aberration, film grain and a warm/cool grade, then applies the sRGB output transfer. This keeps the sunset colours saturated instead of clipping to white.

## Swap the car

Edit the config at the top of `index.html`:

```js
const TOUGE_CONFIG = {
  car: {
    modelUrl: "assets/my-car.glb", // empty = procedural coupe
    targetLength: 4.45,
    forwardAxis: "+Z",             // "+Z", "-Z", "+X" or "-X"
    autoOrient: true,
    rideHeight: 0.02,
    wheelRadius: 0.34,
  },
};
```

The adapter auto-scales the model to `targetLength` and auto-orients the longest horizontal axis toward `+Z`. For animated wheels, use these node names (matching is fuzzy and case-insensitive):

- `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR` — wheel spin pivots
- `Steer_FL`, `Steer_FR` — optional steering pivots (fall back to the wheel pivots)
- `Chassis` — optional body group for roll/pitch/bounce
- `Exhaust_L`, `Exhaust_R` — optional exhaust tips
- `Brake_Light` — optional brake material hook

If a node is missing, the loader falls back to a proxy wheel at the measured corner, or leaves the static mesh in place. Use the Garage picker or drag-and-drop to test a model without editing the file.

## Swap the soundtrack

```js
audio: {
  soundtrackUrl: "assets/audio/boogie.mp3", // empty = synth only
  volume: 0.62,
  bpm: 130,                 // drives the camera beat pulse
  synthEnabled: true,
  engineLevel: 0.55,
}
```

Local files and cross-origin URLs both work. The synthesized engine/tire layer can be kept underneath or disabled in the Garage.

## Notes

- Best score persists in `localStorage` under `fuji-touge-best`; the best-run ghost under `fuji-touge-ghost`.
- `window.Touge` exposes the scene, renderer, rig, audio, player, game state, `ghost`, `step(dt)`, `updateCamera(dt)` and `cameraState` for quick debugging.
- No build step. Three.js and Rapier are loaded from CDNs; all game code, cars, sky and soundtrack are local files.
