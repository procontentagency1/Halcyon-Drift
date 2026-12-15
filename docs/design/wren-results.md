# Wren window · R0.5 evidence · 15 December 2026

See [R0.75](wren-refinement.md) for the later lab default, output folder and cache changes.

**Review stop.** Retain A as the control. D is worth comparing on textiles
at close zoom. No production selection, R1 work or player changes.

## What to compare

Open [the standalone lab](../../lab/wren/index.html). Switch A–D before
changing light, lamp, insert, oak, offset or planter count. Run
`node tests/tools/wren.js` from the root for 36 DPR 2 Chromium captures
(390×844, 844×390, 1280×720, three light bands), 12 construction views
and 20 night edits in tests/out/wren. Reproduce the [clean voyage](raster-audit.md)
separately. Latest/Clean lab noon and night are additional historical controls.
Do not compare a cropped trial to the entire old ship as though the zoom matched.

The 640×400 drawing crops one bay. Its 460×265 glass (46×26.5 local)
has ratio 1.736 vs 1.742 from the guide. In the supplied 1280×720 view
the bedroom glass spans roughly x370–488, y253–321. Measure inside the wood.
The broad right pane keeps the lamp above the quilt, with books behind
left divisions. The painting inside the room is a small moon print. The
glass contains translucent color and glints only. The lab has no world clock,
phase simulation, cutaway, door or floor traversal. It cannot settle headroom.

Read kettle.view().z after restoredKettle at default helm zoom. Desktop,
landscape and portrait give 1.1067, 0.7307 and 0.585 CSS px per unit.
The lower canvas uses those samples (50.9, 33.6 and 26.9 px across glass).
It is a scale proof outside play. The upper canvas has 1280×800 backing.
The three light states approximate 12:30, 18:36 and 22:00. The lab varies
eave reach and exterior and interior tints independently of the pendant.
Use the production palette and weather only after review.

## Experiments and revisions

- A uses native paths, tapered filled accents, seeded leaf sprays and grain,
  bevels, folds, cast shadow, reflected sill edge and a movable cached bay.
  The first halo erased the brass rim. Moving it behind the shade, raising the
  bed 1.5 units, lifting the tie and clarifying the folds improved separation.
  Helm detail omits long glints and fine grain and enlarges the lamp core.
- B replaces the straight timber stroke only. The original transparent
  contours in lab/wren/wren.vx.js use 315° light and 4–5 unit ink. Default
  wobble made the lintel sag. Reducing it to 0.75 kept more weight than A.
  Run the [pinned Vex setup](asset-pipeline.md), copy the input to the tool
  root, run `node bin/vex.js build wren.vx.js` and use out/sprites/casement.png
  (560×328 at 2×, 1.9 s final offline build). MIT notices for uilianks and
  crsolver accompany the original output. Re-export after a geometry change.
  No upstream runtime or showcase art. Repainting still works under the ink.
- C adds local seeded plaster and longitudinal timber masks. The first
  streaks competed with bevels. Lowering alpha and retaining one canvas per
  distinct size removed the need to regenerate marks for lamp edits. The
  remaining speckle is barely visible at helm scale. No repeatable gap
  justified introducing Loom. Loom itself remains unmeasured.
- D swaps only the quilt and individual leaf shape for original hand-authored
  SVGs. Both retain their own positioning and the common light. Checked
  seams and leaf veins survive enlargement but lose much of their value at
  helm scale. Edit the SVG paths directly. No offline build for A, C or D.
  All four use the same drawing anchors, camera, lighting and layout seed.
  The first A render and final drawing edits were about 6 min 21 s apart
  on the workspace clock. B–D revisions overlapped testing. This interval
  excludes drafting A and is not a per-method labor estimate.

The first insert swap advanced the shared random sequence, changing grain
and plants. Each generator now resets its own seed. Foreground leaves and
mullions used to escape night grading where they crossed glass. Exterior
grading now follows their alpha. The shade is cooler with its bulb off.
The move test translates by 32 drawing units within a fixed crop. Edge
clipping is intentional. The test compares the overlap, bounds lamp,
shelf, finish and plant differences and demands byte-identical restoration.
The three time bands each check that switching on brightens the bulb.

## Visual judgment

Provisional 0–5 marks using [QA weights](visual-qa.md). These apply to
the bay only. Leave whole-cabin totals open until room and device evidence.

| Criterion | A | B | C | D |
|---|---|---|---|---|
| Harbor match | 4 clear warm planes | 4 livelier ink | 4 muted grain | 4 sewn quilt |
| Proportion | 4 measured reveal | 4 same reveal | 4 same reveal | 4 same reveal |
| Materials | 3 regular oak | 4 weighted edges | 4 plaster relief | 4 fabric seams |
| Light | 4 visible pool | 4 shared pool | 4 shared pool | 4 folds take tint |
| Consistency | 4 stiff rails | 3 loose rails vs straight bevels | 4 busy sill | 4 slightly finer leaves |
| Edits | 5 native paths | 4 geometry re-export | 5 local masks | 4 two asset sources |
| Phone | 3 books merge | 3 line gain small | 3 grain fades | 3 seams fade |
| Runtime evidence | 4 light payload | 3 large overlay | 3 mask cost | 4 small vectors |

The phone silhouette carries the curtain, hanging light and pink bedding.
At 27 px the pillow merges into the wall and the shelf reads as a dark
block. The reference has less rigid contour rhythm and more natural
overlap. Night light still softens the quilt too much. Revisit selective
edge contrast before adding more texture. Keep the same furniture data
for a future open view. No grid change follows from this sample.

## Cost and reproducibility

Run `node tests/tools/wren.js --bench` on an idle host. Chromium 156 Linux
headless, mobile emulation 844×390 DPR 2. ABCD then DCBA with a fresh page
per method. Each page boots the A control. The first switch clears slots,
loads any required art and renders both sizes. It includes local route and
decode delays, excludes site navigation and does not measure network speed.
The subsequent helm-only build resets masks and the small slot with
images already loaded. Each run switches the lamp 15 times, then samples
60 requestAnimationFrame intervals with 20 warm compositions per tick.
Times cover JS and Canvas submission, with no forced GPU readback in the
timed loops. Pixel reads belong to edit assertions outside the timed loop.
Short samples cannot rank frame rates. Under simultaneous game regression
load the same test showed p95 intervals up to 50 ms. Do not infer Android FPS.

| Trial | Extra image bytes | Additional surface estimate, bytes | Dependency |
|---|---:|---:|---|
| A | 0 | 0 | Native Canvas |
| B | 57,534 | 2,938,880 | Transparent 1120×656 ink overlay |
| C | 0 | 1,137,684 | Six distinct local mask sizes |
| D | 1,278 | 346,416 | Quilt 454×168, leaf 84×123 at intrinsic size |

The shared trial page and JS total 16,122 bytes before HTTP compression.
The lab loads image assets on first selection and keeps them when switching
back. No trial files load from the game. RGBA8 equivalents exclude browser
overhead and GPU copies. SVG rasterization can vary by browser and zoom.
A composite and a facade at 256×160 plus a room at 184×106 cost 405,696
bytes at helm scale. The same three construction layers cost 10,142,400
bytes. The plant scratch surface adds 516,096 bytes. Visible canvases
are extra. Avoid retaining the diagnostic scale per room. Share masks
only across identical surfaces and budget an eviction policy before reuse
at town scale. A mask per arbitrary wall width would grow without bound.

Isolated runs, ms (first pass / reverse pass). JS heap from CDP after
forced GC in each fresh page, distinct from the surface estimates.

| Trial | Switch both scales | Helm build | Lamp p50 | Lamp p95 | Interval p95 | JS heap bytes |
|---|---|---|---|---|---|---|
| A | 58.3 / 32.0 | 6.5 / 7.3 | 0.2 / 0.2 | 0.3 / 0.4 | 16.8 / 16.7 | 815892 |
| B | 92.5 / 92.0 | 30.7 / 7.1 | 0.2 / 0.1 | 0.4 / 0.4 | 16.8 / 16.8 | 823880 |
| C | 93.6 / 147.1 | 47.0 / 42.1 | 0.2 / 0.2 | 0.6 / 0.5 | 16.7 / 16.8 | 821212–821248 |
| D | 85.5 / 87.9 | 11.6 / 12.4 | 0.2 / 0.2 | 0.4 / 0.5 | 16.8 / 16.7 | 823972 |

Every interval median was 16.7 ms. Warm submission median was about
0.005 ms per stamp in batches, near timer resolution. Zero warm rebuilds
and zero static layer rebuilds for lamp edits. The B build spread needs
more runs. C consistently exceeds a 16.7 ms frame on initial helm build.
The split cache addresses repeat work only. Test incremental building before
scaling. No physical Android memory, startup, sustained frame or thermal data.

Verification on this branch: 889 game assertions passed, zero failures.
Acorn was missing in the full run, so structure was repeated with it (43
passed). The dedicated performance run passed 25 checks. Neither the lab
nor its optional assets are referenced by index.html, js or art.
