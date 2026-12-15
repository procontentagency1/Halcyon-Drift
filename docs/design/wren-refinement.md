# R0.75 · Wren bay · 15 December 2026

Open [the lab](../../lab/wren/index.html) and switch between A (R0.5 control)
and E (refinement). B–D remain available. The owner's portrait close-up
guides shapes and colors. Ignore its blur and phone overlay. Retain crisp
edges and the original harbor's broader direction. The source photo is not
bundled. This is a manual comparison, without pixel registration.

The opening stays 46×26.5. E uses native Canvas and adds no art download.
The lighting and furniture controls are shared across all trials.

- Honey oak with tapered streaks, cooler teal, cream plaster chips and a
  broken cast shadow replace the high-contrast orange and clean white.
- Left panes group the shaded bookcase behind ivory folds. The right pane
  frames a front-facing bed, low dusty rose quilt and gathered pillow.
  The upper shelf and brass pendant sit on different layers.
- The amber pool uses screen blending near the bulb. The lower spill is
  reduced to retain fabric value changes. Off leaves a dim glass bulb.
- Seeded shoots carry leaves and irregular flower clusters. The first
  revised sill clipped the trailing spray. The shared temporary plant
  canvas now measures 448×356 (637,952 RGBA bytes, up 121,856). The
  405,696-byte helm cache is unchanged. The temporary canvas is shared
  across scales. Trim it before considering a phone-only implementation.

Run `node tests/tools/wren.js` for 45 viewport screenshots, 15 construction
exports and 25 night edits under tests/out/wren75. Use the lower canvas
for the measured helm scales and the upper one for detail. Compare the
new default with A in the same run. Use `node tests/tools/wren.js --bench`
for separate Chromium pages in ABCDE then EDCBA order. E now boots first.
The [previous protocol](wren-results.md) explains timing and limitations.

## Evidence and review stop

Two isolated 844×390 DPR 2 Chromium passes, times in ms.

| Method | Helm build | Lamp median | Lamp p95 | Frame median | Frame p95 |
|---|---|---|---|---|---|
| A | 5.4 / 8.2 | 0.2 / 0.3 | 0.3 / 33.4 | 16.7 / 16.7 | 16.7 / 16.7 |
| E | 7.0 / 25.9 | 0.3 / 0.2 | 0.5 / 0.4 | 16.7 / 16.7 | 16.8 / 16.8 |

No warm rebuilds or lamp-triggered static repaints. The second E build
exceeded a frame budget. The A lamp tail was noisy too. Repeat on physical
Android before adoption. E adds zero external images. Shared HTML and JS
total 25,365 bytes before compression. Post-GC live JS heap for E was
910,852 bytes, excluding the estimated canvas costs.

At helm scale the glass has better cool/warm separation and the lamp is
clear of the muntins. Fine leaf veins and shelf details recede in portrait.
The night pool still masks some pillow contrast. No game integration,
production decision or R1 work. Review the rendering with Ardy first.

## Interactive review before R1

Open [Compare and tune E](../../lab/wren/review.html). The left side is
A or the untouched E. The right side and the helm thumbnail show edited E.
Drag the divider or use the arrow keys. The helm selector uses the three
recorded zoom samples. Time, lamp, bed and second pot are shared. Adjust
plaster, beam, oak, contour weight, wear density and reflected light on E.
Lamp spill affects the pool and halo while the bulb stays lit.

Copy the W1 code to preserve the six material and lighting parameters,
time, lamp, furniture and planting. Paste and apply to reproduce them.
The comparison divider, zoom and control are viewing preferences and stay
local. No game save, persistence or network is involved. Changes are
coalesced to the next animation frame. The split only clips a cached image.
Run `node tests/tools/wren-review.js` for viewport, pixel and code checks.
No production selection or approval for R1 is implied.
