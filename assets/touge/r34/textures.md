# R34 materials

## Generated PBR maps

Run `node scripts/r34-surfaces.mjs` from the repository root with ImageMagick and WebP support. The [generator](../../scripts/r34-surfaces.mjs) uses a fixed seed and writes lossless RGBA data. Keep these maps in linear space. Paint and carbon use 144 mm tiles. The tire tread repeats eight times around the axle. Each lamp has its own centered prism projection.

| Map | Size | Channels |
| --- | --- | --- |
| [Lacquer](lacquer.webp) | 512² | RGB tangent normal, A clearcoat variation |
| [Metallic](metallic.webp) | 512² | R flake mask, G roughness, B metalness, A flake orientation |
| [Prisms](prisms.webp) | 768² | RG facet slopes, B transmission, A reflector intensity |
| [Twill](twill.webp) | 512² | RGB carbon weave normal, A yarn relief |
| [Tread](tread.webp) | 512² | RGB tread normal, A block depth |

## Original texture prompts

The GLB embeds the optics and tire atlases. The game loads the grayscale spray mask separately. The original maps were generated with the built-in image generation tool and encoded as WebP at quality 94 for the atlases and 93 for the spray mask. The square maps measure 1254 × 1254 pixels and the wide map measures 1774 × 887.

## [spray.webp](spray.webp)

Use case: stylized-concept. A high resolution wide 2:1 2048x1024 grayscale game texture. Pure BLACK background, WHITE is dirt. A single seamless wide horizontal dirt and dried mud splatter opacity mask for projecting onto the lower bodywork of a rally car. Only the abstract texture itself. Absolutely no visible car or surface or scenery, no boundaries, no letters.
The bottom edge is very dense irregular white and pale gray dried grit, with organic patches, little gaps, ragged grainy buildup of dusty dried mud clods. From this dense strip at bottom, wild dynamic arcing sprays of white and gray dirt and hundreds of individual droplets in varying sizes and very fine spatters streak diagonally upwards towards the RIGHT across the frame. Some heavier chunky flattened globs, spindle and teardrop shaped spatter, needle thin trailing lines, some faint soft grey powdery dust in patches between. Layered, unequal clumps, random distribution like the chaotic natural patterns of real sandy gravel spray kicked up by rally tires. White details on black at every scale. The full bottom 12% of the image is caked and bright. At 1/3 up from bottom medium dense splatter with distinct droplets on black. At halfway up scattered streaks and freckles. At 3/4 up just a few isolated specks. Fades up to pure black for the top 10%. Continuous left to right with same density at both edges. Sharp ultra detailed realistic ink splatter stencil with strong contrast for use as a PBR texture mask. No shading or highlights. No horizon, no shapes except the spray, no tire tracks, no smoke, zero color.

## [optics.webp](optics.webp)

Use case: stylized-concept. A high resolution square 2048x2048 game texture atlas, precise Japanese anime automotive illustration of four separate light lens textures from a stock 1999 Japanese Skyline GT-R R34. All depicted flat in exact dead-on orthographic front view, ready to UV map. Fill square with exactly two columns of equal width and two rows of equal height. Pure near black background throughout. No titles, text, labels, borders, car body, sky or ground.
TOP LEFT centered in quadrant, a SINGLE perfectly circular large red outer tail lamp lens, filling the quadrant, thin black gasket, luminous bright vermilion red annular ring, deep candy ruby red inset center disc about half total diameter, segmented prismatic radial fluting, fine radial grooves, slight crescent white glint near upper left and tiny star sparkles catching on crystalline lower facets, rich red chromatic depth. TOP RIGHT identical SINGLE perfectly circular red ring inner taillamp, same size but with a golden orange amber center disc turn signal. No other lamps in top half. Both lamps same size with black surrounding.
BOTTOM LEFT a horizontal rectangular R34 front headlamp full cluster in clear glass, 3:1 aspect ratio, flat straight across top and bottom, chrome complex multi reflector bowls with a large circular projector on left, rectangular faceted smaller lamp middle and narrow clear corner lamp on right, smoked black internal trim. BOTTOM RIGHT two horizontal separate rectangular lenses stacked vertically, top a white reverse light with cut crystal reflector, bottom red rectangular rear fog light, both 2:1 full width of their quadrant.
Ultra detailed premium hand-painted racing game art, fine dark ink line work, crisp broken facets with sharp cel shaded shapes, vibrant saturated colors and sparkling white specular accents, subtle glass reflections. No perspective, no tilting or rotation, no drop shadows. Keep each component isolated, uncropped, tiny black margins.

## [rubber.webp](rubber.webp)

Use case: stylized-concept. Square ultra high resolution 2048x2048 game texture of a single black rubber high performance 245/40 ZR18 Japanese sports car tire seen exactly face on from the side. Perfectly circular ring filling frame on pure black, wheel removed, large perfectly circular black empty hole centered, diameter 70 percent of total. No rim, no hub, no spokes. Smooth curved anthracite sidewall with realistic molded relief, concentric raised ribs, fine crosshatching on details, tiny wear bars and tread shoulder blocks, many tiny rubber manufacturing marks. Embossed readable dark graphite raised rubber lettering "245/40 ZR18" and small "RADIAL" around circumference. No brand names or colored lettering. Subtle road worn charcoal warm grey tread edge, faint pale gravel dust, just a few tiny sand flecks. Precise beautifully detailed Japanese animation studio automotive illustration, fine varied ink linework and rich cool toned cel shaded dark greys. Uniform diffuse ambient light, no cast shadows or directional glare, no lighting gradient. Perfect flat orthographic centered alignment and equal thin black margin on all four sides. No perspective.
