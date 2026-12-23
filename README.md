# Touge - Endless Descent

A cinematic drift game built with Three.js. Drive a panda Toyota Sprinter Trueno AE86 down an endless wet mountain pass through Sekiyado, under a low grey overcast and a hillside of dark pines.

## Run

Double-click `run.bat`, or serve the folder with any static HTTP server and open `index.html` (the game needs HTTP for the ES modules and assets).

## Controls

- **W / ↑** - Throttle
- **S / ↓** - Brake / reverse
- **A / ←** - Steer left
- **D / →** - Steer right
- **SPACE** - Handbrake
- **R** - Reset to last checkpoint
- **M** - Mute/audio toggle
- **C** - Cycle camera (chase / cockpit)
- **G** - Garage, **ESC** - close garage

## Features

- Endless descending pass: switchback hairpins on an infinite streaming road (no two chunks alike)
- Rapier physics drift model with 6-speed drivetrain, auto shift and handbrake slides
- Panda AE86 with black bumpers and trim, amber fog lamps and red tail lamps
- Wet asphalt with double-yellow centre line, white guardrail-side line and yellow wall-side line
- W-beam guardrail on the valley side, stone retaining wall on the hill side
- Dense instanced pine forest, grass tufts, rock outcrops and misty distance fog
- Billowing tyre smoke and skid marks on drift and handbrake slides
- HUD: gear number with RPM bar ladder, speed, rpm, starred run clock and points with progress bar, reset button, active drift readout
- Drift scoring with combo multiplier, banked on a clean exit and lost on impact
- Optional custom car import (`.glb`/`.gltf`) and custom soundtrack from the garage
- No nitro/boost system, no minimap, no auto-playing music (engine synth only)

## Notes

- Built as a single self-contained `index.html` (Three.js + Rapier loaded through the import map).
- The sky and lighting are overcast by design: the old sunset HDRI grade, rain streaks, night colour grade, scanlines and cinematic bars are gone.
- Ghost system is kept; ambient traffic is loaded for the pass.

## License

See the license terms for usage rights.
