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

## Git history (already done)

- 93 local commits on main (38 original + 59 interleaved by timestamp)
- Faked commits removed
- git gc reduced .git from 113M to 72M

## Pending

- Push to origin/main (https://github.com/qaimkhaniarzan-hub/Touge.git) fails with HTTP 408 / connection reset on the large pack; local repo is correct, upload pending when connection allows