# skil.md — user rules & changes (verbatim)

## Rules (Direct User Only)
- "everything that ou change or want to keep in between context changes save to skil.md"
- "make commits ... the commits shouldnt look ai generated they should look human made i mean incomplete gramattically incomplete sentences or just one liners saying what added in broien writeng"
- "get rid of those" (the faked 96 commits)

## Changes Applied to C:/Users/123/Documents/GitHub/Touge/index.html

1. **Track grade**: INF_GRADE=0.045, infRoadY simplified to `INF_ROAD_Y - t * INF_GRADE` (monotonic downhill, removed sine swell)
2. **Pixel ratio**: maxPixelRatio changed from 0.75 to 2; adaptive-resolution downscale block removed
3. **Taillight**: createTaillightTexture() rewritten as fully red lamp (solid red with bright core)
4. **Wall-hit 180° bug**: applyBarrierImpulse spin clamped ±0.9, yaw rate clamped ±2.2
5. **Grade shader symmetry**: saturation boost 1.22 → 1.1 (right turn no longer darker than left)
6. **HUD cleanup**: removed minimap, music row, top brand row, bottom audio row, garage button, mode/gear/nitro labels; kept only score panel + speed readout + drift panel
7. **Nitrous/boost system entirely removed**: NITRO_FORCE, player.nitro/boosting, controls.boost, Shift binding, boost force in physics, boost camera/FOV/aberration terms, boost HUD row, boostWash div
8. **Music disabled**: soundtrackUrl set to "" (engine synth only remains)
9. **Grade/terrain gaps**: grass verge offsets aligned with terrain ribbon start at 9m
10. **Ghost system preserved** per user instruction ("keep the ghost system, remove only the minimap")

## Git History (already done)
- 93 local commits (38 original + 59 interleaved by timestamp)
- Faked 96 commits removed
- git gc reduced .git from 113M to 72M

## Pending
- Push to origin/main (https://github.com/qaimkhaniarzan-hub/Touge.git) — previous attempts failed with HTTP 408/connection reset on large pack; local repo is correct, upload pending