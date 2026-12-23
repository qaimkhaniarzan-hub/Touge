# Nissan Skyline GT-R · BNR34

[Game model](r34.glb) · [Editable Blender scene](r34-studio.blend) · [Model sheet](../../concept/r34-model-sheet.png) · [Texture sources](textures.md)

[Rear quarter](../../concept/r34/rear-quarter.jpg) · [Lamp detail](../../concept/r34/lamps.jpg) · [Side](../../concept/r34/side.jpg) · [Studio render](../../concept/r34/studio.png)

Open [the chase view](http://127.0.0.1:5173/#chase) to see the car. The three in-game captures use temporary exterior inspection angles. The game retains its normal driving and replay cameras.

The hand-shaped panels follow the model sheet, with [rear](https://jdm-expo.com/29145/nissan-skyline-sale.jpg), [wheel](https://toprankglobal.jp/picture/vehicle/15313_57.jpg) and [headlight](https://toprankglobal.jp/picture/vehicle/23844_576.jpg) photos guiding smaller details. The single left exhaust and silver SKYLINE lettering follow the project's sheet.

The [Three.js materials](../../src/skyline.ts) use a moving reflection probe and five generated surface maps. The GLB carries base PBR settings, clearcoat, contact shading and two embedded color atlases. The game loads the additional maps alongside it. The [spray mask](spray.webp) follows the panels and turning wheels as dirt collects. The [driver](driver.glb) attaches separately to the chassis.

## Rebuild

Run from the repository root with Blender 5.2. The plate uses Arial Unicode on macOS. Set `R34_FONT` to a Japanese-capable font file elsewhere. The first command regenerates the checked-in material maps with ImageMagick. The next two write the game and studio files separately and leave the [blockout](r34-blockout.blend) unchanged.

```sh
node scripts/r34-surfaces.mjs
blender -b assets/r34/r34-blockout.blend --python-exit-code 1 -P assets/r34/finish.py
blender -b assets/r34/r34-blockout.blend --python-exit-code 1 -P assets/r34/finish.py -- --studio
```

[Coachwork](coachwork.py) shapes the body, arches, roof and openings. [Details](details.py) builds the wheels, brakes, mirrors, wipers, handles and wing. [Tail](tail.py), [headlamps](headlamps.py) and [emblems](emblems.py) build the remaining exterior fittings. The [exporter](finish.py) applies UVs, batches by attachment and [bakes local contact shadows](occlusion.py). Wheels on the same side share geometry and retain independent transforms.

The [studio builder](studio.py) keeps the parts editable, packs the maps and sets up Cycles lighting. Open `r34-studio.blend` and press **F12** for the rear three-quarter view. The Cameras collection includes close-ups of the rear lamps, quarter panel, door and wheel. Rebuild the separate driver with `blender -b --factory-startup --python-exit-code 1 -P assets/r34/driver.py`.

## Dimensions

The exterior blockout uses [Nissan's V·spec II dimensions](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/280_skyline_gt-r_v-spec_ii.html). The car measures 4.600 × 1.780 × 1.360 m excluding mirrors, with a 2.665 m wheelbase and 1.480 / 1.490 m front / rear track. The 245/40ZR18 tires have an unloaded radius of 0.3266 m. The bumper overhangs are equal by approximation. The sheet guides the roofline, panels, wing, and trim.

## In Blender

The origin of `R34` sits on the road halfway between the axles. +Y points forward and +Z points up. The model sheet is packed under **R34 • Model sheet** in the Image Editor. The studio and cameras are hidden from the modeling viewport. The default render uses the rear three-quarter camera. The chase camera sits 6 m behind the bumper and 2.3 m high with a 76° horizontal field of view.

## In Three.js

The GLB contains only the vehicle. It faces −Z with +Y up. Scale the loaded scene by `1 / meters` using [the map conversion](../../src/map.ts) when placing it on the road. Keep steering and rotation on separate nodes so the brake calipers turn with the uprights and stay still when the wheels spin.

| Three.js node | Motion |
| --- | --- |
| `R34` | Whole vehicle position and heading |
| `Chassis` | Body roll and pitch |
| `UprightFL`, `UprightFR`, `UprightRL`, `UprightRR` | Vertical travel and steering around local Y |
| `WheelFL`, `WheelFR`, `WheelRL`, `WheelRR` | Spin around local X |

Blender uses a period before each corner suffix, as in `Wheel.FL`. Three.js removes the period on import. The blockout has simple preview materials and no physics or collision model.
