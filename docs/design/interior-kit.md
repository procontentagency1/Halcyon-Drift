# Wren interior · R7 study

For [P7.5 item art](item-art.md), use one existing movable furnishing to
check a stable identity, local mount and simplified distant view. Move it
in the cutaway and verify its placement through glass. Keep R7 focused on Wren.

Give the closed window and open room one source of furnishing and lamp state.
Use simplified silhouettes at helm zoom and fuller shapes in the cutaway.
Build wall, floor, sea view, bed, pillow, quilt, cabinet, books, lamp and
curtain independently. Keep the exterior view appropriate to location, time
and weather. Preserve wallpaper, placed decorations, repairs and clutter.

Compare the existing 96×84 bay with 128×96, 144×108 and 160×112 lab interiors.
These are candidates. Keep the traveler at a consistent scale for the first
comparison. Measure headroom, visible floor, free walking distance and furniture
reach. Then test camera fit, both phone orientations and short screens.
A zoom change alone cannot enlarge the walkable area.

The committed controls use the +25 threshold, tap walking within ±38 and a
directional exit. Prototype a separate room transform and its inverse before
changing movement. Preserve explicit exit, keyboard and touch paths, ladder
access, pets and saved positions. Avoid trapping the player or intercepting
neighboring taps. Verify sleep, wake here, decorating, reload, room swaps,
door motion and return to deck. Keep this experiment separate from the
production grid until reviewed.

## Acceptance before detail

At R7 use one bed or shelf change and a lamp switch to prove the same
state drives both views. Repaint the material without changing furnishing
IDs, comfort, placement or reach. Detail levels can change the drawing.
Keep sleep, entry, decorating, walking, exit and reload independent of
style versions. The R1 exterior widths do not select the interior size.
Defer elaborate fabric seams, loose cloth motion and secondary clutter
until the room works. Repeat the checks in the integrated voyage at R8.

## R7 browser study · 16 December 2026

Run `node tests/tools/wren-room.js` with Playwright Chromium installed.
Use `--play` on a desktop with a display to stop in a disposable voyage.
Closing that window discards the test profile. The ordinary site still
uses the released art. Review PNGs under tests/out/r7, outside Git.

The script replaces the type 4 interior painter at request time. It
preserves the existing inner tile cache, door fade, clutter, controls and
save path. Check the three script substitutions if js/11e-kettle.js changes.
The R6 elevation is a separate comparison frame. Its glass clips the same
painter with simplified grain. The normal R5 insert remains the control.
The priority reference remains Ardy’s cel-shaded harbor with teal beams,
warm wood, a cream wall and an amber pendant.

The restored fixture grants one Scale lamp. Place it through Decorate at
b_small. Compare left and right at local x 17 and 32 on the cabinet, then
off and linen for pendant and quilt changes. These coordinates and finish
overrides are temporary art settings. Only the actual furnishing choice
persists. Check that repainting keeps the ID, comfort, feet and wallpaper.
Use the same snapshot for closed and open art at R8.

| Cutaway | Clearance below six-unit beam above idle traveler | Floor depth | Current tap span |
| --- | ---: | ---: | ---: |
| 96 × 84 | 36.25 | 12 | 76 |
| 128 × 96 | 48.25 | 12 | 76 |
| 144 × 108 | 60.25 | 12 | 76 |
| 160 × 112 | 64.25 | 12 | 76 |

Clearance uses the R6 idle height of 41.75. All sheets use five pixels
per unit and check a round trip through the room transform. Only 96 × 84
runs in the ship. Keep that size for integration trials. Larger sheets
add blank wall without extending the ±38 walk range. Sleep at −25 and
Wake here at +21 remain within reach. Check the 360, 390, 844 and 1280
captures for framing. Try another layout before changing the grid.

At R8 check actual exterior transitions, room exchanges where allowed,
pet paths, repairs, weather beyond the simple harbor/sea backdrop and
reflection updates. Test on physical Android. The cabinet lamp overlaps
the bookcase at its rightmost mount and the planter partly hides the
quilt through the glass. Refine those silhouettes before R9.
