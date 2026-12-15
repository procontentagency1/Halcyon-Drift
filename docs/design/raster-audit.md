# R0 · Raster inventory

Clean visual-overhaul 8bdfd8b matches 7616058 for js, index, art and tests.
Fresh workspace, no previous checkout, stash or B plates available here.
Keep A0/A1/A in history. Any recovered B remains comparison only.
Tracked files include no PNG. The [asset library](asset-library.md) attributes
these sets to original generated branch artwork. Retain that provenance.
No separate third-party redistribution grant inferred.

| Path | Pixels | File B | RGBA8 B | Additional full tint B | Proposed action |
|---|---|---:|---:|---:|---|
| art/azure.webp | 1728×576 | 110950 | 3981312 | 0 | Keep distant sky, isolate gradients from daylight |
| art/canopy.webp | 300×274 | 37210 | 328800 | 328800 | Split tree crowns for cel edges and moving tips |
| art/cumulus.webp | 860×358 | 68330 | 1231520 | 1231520 | Keep drifting stamps, redraw bright lobes |
| art/flowers.webp | 320×107 | 20178 | 136960 | 136960 | Replace baked bouquet with editable clusters |
| art/headlands.webp | 960×960 | 182800 | 3686400 | 3686400 | Keep distant terrain for comparison |
| art/kettle-deck.webp | 1200×600 | 113962 | 2880000 | 0 | Split lit props from decking |
| art/kettle-ends.webp | 780×780 | 131736 | 2433600 | 0 | Rebuild structural ends and separate trim |
| art/kettle-hold.webp | 1008×336 | 78552 | 1354752 | 0 | Split submerged wall from contents |
| art/kettle-rooms.webp | 840×840 | 147566 | 2822400 | 0 | Rebuild walls, reveals and inserts first |
| art/lantern.webp | 1728×576 | 201814 | 3981312 | 0 | Separate painted town mass from active fronts |
| art/ridges.webp | 1152×384 | 41174 | 1769472 | 0 | Keep aerial depth plane |
| art/terraces.webp | 1440×480 | 196596 | 2764800 | 2764800 | Keep distant hills, simplify highlights |
| lab/noon.webp | 1672×941 | 335802 | 6293408 | 0 | Archive as lab-only historical concept |

Twelve gameplay sources total 1,330,868 B compressed and 27,371,328 B
decoded. Five lazy single-band tint canvases can add 8,148,480 B
(07-draw-world paintedLayer). Daylight sheets draw directly. Kettle crops
share boat caches (11e-kettle). These estimates exclude overlapping sprites,
GPU copies, reflections and browser overhead. Baked daylight and local
shadows within each sheet cannot move independently. Only placement, crops
and layer lighting are editable there. Missing daylight falls back to route
art, missing world and boat paintings to procedural layers or omitted
decoration (flowers). The optional old lab comparison has no gameplay role.

Control command from a clean tree is `node tests/tools/visual.js clean`.
Nine local restored harbor views, clear, fixed quality, at 750/1116/1320
minutes and widths 390/844/1280. Keep captures out of Git.
