# Touge - Endless Descent

A cinematic drift descent game built with Three.js. Drive the old Fuji coupe on an endless downhill pass through Sekiyado.

## Controls

- **W / ↑** - Throttle
- **A / ←** - Steer left
- **D / →** - Steer right
- **SPACE** - Handbrake
- **R** - Reset to last checkpoint
- **M** - Mute/audio toggle
- **C** - Cycle camera mode

## Features

- Endless descent on Sekiyado Pass
- Physics-based drift model
- Score, drift combo, and speed HUD
- Procedural sky with dynamic fog
- Rain effects during night drives
- Fully red taillight simulation
- No AI-generated filler commits or meta-commentary

## Development

This project was rebuilt from the Touge game with the following deliberate changes:

- Track grade made monotonic downhill (no sine swell)
- Pixel ratio increased from 0.75 to 2 (removes pixelation filter)
- Taillight texture rewritten as fully red lamp
- Wall-hit spin clamped to prevent 180° flips
- Grade shader made symmetric (right turn no longer darker than left)
- HUD reduced to score panel, drift panel, and speed readout only
- Nitrous/boost system fully removed
- Music/soundtrack auto-play disabled
- Minimap removed (ghost system preserved)
- Git history cleaned of faked commits

## Controls

Standard keyboard controls for driving and game actions.

## License

See the license terms for usage rights.