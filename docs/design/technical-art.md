# Technical art guide for Wren

Use [art direction](art-direction.md#p23-reference-guide) for appearance,
[architecture](architecture-kit.md) for dimensions and [visual QA](visual-qa.md)
for acceptance. The first reproducible full elevation is commit `39b7a30`.
The playable rooms at that checkpoint still match `7616058`.

## Where to work

| Task | Entry point | Keep intact |
|---|---|---|
| Elevation | [cabin.html](../../lab/wren/cabin.html) and [cabin.js](../../lab/wren/cabin.js) | `draw` composes the shell, E insert, foreground and backdrop. `guide` overlays proportions. |
| Window | [study.js](../../lab/wren/study.js) | `paint` builds editable components. `compose` caches the two window scales. A is the native control, E the refined starting point. |
| Comparison | [review.html](../../lab/wren/review.html) | Left control, right live E, helm thumbnail. Preserve identical defaults and W1 import. |
| Optional layout | [editor.html](../../lab/wren/editor.html) | Fixed depth order, Wren.json, independent lamp anchor. Editor expansion is frozen. |
| Playable geometry | [11e-kettle.js](../../js/11e-kettle.js) | Inspect `geometry`, `cabinWindow`, `track` and `project` before integration. Keep the lab isolated. |

## R2 starting procedure

**First change.** Follow the [style contract](visual-foundation.md#style-ownership-and-resolution).
Preserve the last R1 render before touching the painters. Introduce the
smallest set of palette and contour controls needed by roof and chimney.
Start with default values matching their current appearance. Exercise an
inherited width, a material override, one local exception and a reset.
Keep A and E, W1 and the optional layout reader usable. Record the first
actual preset revision only once implemented. Add a deterministic regression
test alongside the new consumers. Compare affected pixels and a stable
neighbor before making intentional silhouette changes.

**Scope.** Keep R2 geometry, edges and placement independent of later
texture and light. Prioritize reusable contours over perfecting individual
tiles. Retain the current simple foliage grouping. Reserve interrupted
leaf strokes and dense depth layers for [later polish](visual-foundation.md#foliage-after-the-foundation).
Capture a true helm-scale sample as well as a fit-to-screen lab image.
The R1 page alone does not prove gameplay readability.

1. Compare clean R1 at portrait, landscape and desktop. Inspect the roof
   silhouette and spacing first. Record what survives reduction. The lab
   scales a whole composition for inspection. Check true helm sizes
   independently using the [recorded zoom samples](wren-results.md).
2. In `shingles`, keep the ridge and projected pitch fixed. Vary individual
   cap lips and overlap in local coordinates. Use quadratic or cubic
   Béziers between shared endpoints. For tapered ink, close the return
   curve at the tip and fill the narrow shape. Give shade-side joins more
   weight and use a lighter edge where the top catches sunlight.
3. In `vine`, group leaves along stems, vary overlap and keep clear space
   around the round light and door. R1 shares a random sequence between
   several parts. Give a revised generator its own stable seed so adding a
   leaf cannot change unrelated masonry. Repeat a capture after toggling
   settings back to catch accidental variation.
4. The smoke is drawn inside `draw` behind the chimney. Test joined,
   asymmetric silhouettes and negative space instead of regular circles.
   Keep the plume separate from the roof. In play, respect wind and Reduce
   Motion. R1 has no live voyage animation.
5. At the sill, check the insert clipping path and hanging spray at both
   scales. Use small contact shadows where objects meet and a broader
   cast shape following the upper-left light. Inspect dusk and night
   for visible rectangular tint edges. Show the improvement next to R1.

## Contracts for later stages

- Keep the 640×400 bay and 460×265 inner glass in drawing coordinates.
  The R1 elevation places the bay at (114, 389) before the view transform.
  The 96 and 160 overlays are dimension checks. Measure the real player
  and ladder at the threshold before changing any anchor or camera.
- Use [materials](material-library.md) for local grain, bevels, chips
  and cloth folds. Favor a few broad planes at phone size. Drop tiny
  seams and glints that obscure bedding. Reserve hero detail for close zoom.
- Follow [lighting](lighting-system.md). Paint room and furnishings,
  grade the room, add the anchored lamp and spill, then transparent glass,
  mullions and exterior foliage. Turn off the bulb and pool together.
  Share furnishing data with the future [cutaway](interior-kit.md).
- Key each cached surface on its actual inputs. A furniture change should
  leave the shell intact. A lamp toggle should reuse static layers.
  Translation can reuse the composite. Include dimensions and resolution
  in cache decisions. Profile first build, warm stamps and frame intervals
  separately. Count RGBA bytes as backing width × height × 4 per surface.
  Do not extrapolate JS heap to GPU memory.
- In play retain moving sky, smoke, birds, wind, meteors and water.
  Reflect the lit near scene before speech and HUD. Preserve original room
  functions, saves, navigation and mobile controls. No new runtime dependency.

## Lab checkpoints

Run node tests/tools/wren-foundation.js and node tests/tools/wren-cabin.js with Playwright. Compare the previous Git control in a separate checkout. Use elevation.apply({}, true) for reduced detail at 1240 × zoom / 8.8 CSS pixels, elevation.apply() for clean close defaults. PNGs stay local.

### coast-2 · R2 from c119d69

The initial palette extraction matched R1 day PNG bytes. Global width and ink flow to tile and brick then roof and stack exceptions. Independent cap and spray streams, tapered lips, rounded ridge and connected smoke replace repeated shapes. The portrait helm sample keeps the gable and lamp clear but flowers merge. E remains the standalone control. Reuse E layers between changes at one detail level. Shell still redraws on lab input.

### coast-3 · R3 from e1ca16b

Oak uses local length and depth, with a clockwise turn for posts and a scene-left bevel. Grain paths cache by member and depth with one density per size. Flat marks at zero density or intensity, teal oak everywhere, a retained door finish and reset pass at both levels. Cream plaster, painted timber, glint, brass, linen and foliage expose selected swatches. Fine knots are deferred. At portrait helm scale the door reads by its inset and bright rim. The shell still rebuilds on every switch.

### coast-4 · R4 from 847b361

Discrete noon, evening and night bands grade the shell and interior separately. The back canvas caches the exterior and backdrop. Lamp visibility, position and local spill reuse both E tiles and that exterior. Furniture replaces only the room. A time switch replaces all three. The plaster, gable and sill receive projected shade. The linked attic light is a separate fixture. No game assets, saves or weather code changed.

The standalone E page still paints its own backdrop. In the elevation,
the window now supplies transparent joinery and the wall receives one
sill shadow. The overlapping leaf stays in front of that shadow.
Keep the lower room, roof and independent flue separate per the
[ownership audit](architecture-kit.md#configurable-vessel-ownership).
The R5 fit fixture is disposable and its source substitutions depend on
the current kettle painter. Recheck those hooks after painter edits.

Example in the cabin page console, followed by a reset:

```js
elevation.apply({
  global: { width: 1.2 },
  materials: { oak: { oak: '#448587', intensity: 0.4 } },
  objects: { door: { oak: '#ae7043' } },
  light: { contact: 0.26 }
});
elevation.apply();
```

On the Cloud system Chromium with local font fallback, one isolated run of
the foundation test measured the following milliseconds. Build includes a
band switch. Warm samples use the seventh sorted value of 12 synchronous
lamp draws in shelf mode. Frame intervals use 30 separate animation frames
with alternating lamp state. These are lab timings, not phone or voyage FPS.

| Detail | Build day / dusk / night | Warm day / dusk / night | Frame p50 / p95 | Canvas RGBA bytes |
| --- | --- | --- | --- | --- |
| Close | 59.3 / 58.3 / 57.4 | 4.3 / 4.4 / 4.2 | 16.7 / 16.8 | 22,089,152 |
| Reduced | 44.9 / 39.0 / 39.7 | 0.5 / 0.4 / 0.5 | 16.7 / 50.0 | 12,352,448 |

Bytes count two 1240×1140 canvases, flowers 448×356, the bay, glazing
and inset at 2 or 0.4 scale in one elevation, excluding Path2D, browser
and GPU copies. Reduced detail still composites the full lab stage.
Avoid rebuilding on a frame deadline. Reprofile the interval tail, use
bounded shared shell surfaces and stagger band transitions at integration.
Five lab JS files total 50,135 raw bytes versus 39,359 at R1. No playable
transfer increase. Tests write the two detail levels and six lamp states
under tests/out/wren-foundation. See tests/out/r1 for fit-to-screen and
tests/out/wren-fit for matched ship context. Do not commit those artifacts.

QA on this host used system Chromium via a temporary Playwright launch
override. A Google Fonts certificate error required local font fallback
for game tests. Performance passed 25/25 and structure plus coastal 52/52.
One full run reported 914 passes and five failures across 12-daily-surprises
and 15-farm-economy. Both files passed separately on the candidate and an
archive of c119d69 (48/48 each). The cause remains unconfirmed. Wren
foundation, cabin, fit, review and editor checks passed. No physical
Android, sailing integration or release acceptance was tested.

## R5 master window review

The lab-only candidate follows remote R4 `8a567f1` with the same coast-4
style controls, bay bounds and doorway. The local study.js changes apply
to the elevation. Keep standalone E, W1 and the editor as controls.
The planter center moves from 296 to 252 to expose the bedding. Warm
cream at the folded edge separates coral fabric from the pillow. Two
broad shelves and alternating spines replace the fine insert at this bay.
The bulb has a larger core at distance, with less spill across the quilt.
Two thicker vertical bars replace three fine bars at helm detail only.

Run `node tests/tools/wren-fit.js` after installing the development tools.
In tests/out/wren-fit, compare window-WIDTH-bed, shelf, off and restored
PNGs for 390, 844 and 1280. The fixture holds the camera and width 128
constant. It checks distinct changes and byte-identical restoration for
each viewport. Keep the 96, 160 and lower probes. The 128 option gives
about 36 CSS pixels of glass at portrait helm zoom. Judge the lit pool,
pale pillow and shelf bands at that scale. Individual titles and folds are
close-view details. The candidate still crowds the neighboring roof.
Do not lock dimensions or change the playable camera before checking
threshold and ladder clearance with the walker at R6.

The R5 edits add 1,939 raw bytes to study.js and no extra canvas. In one
Cloud Chromium run of tests/tools/wren-foundation.js the reduced-detail
warm lamp draw took 0.5–0.7 ms and a band switch took 48–51 ms. These
samples cover the lab alone. Run the device checks again at integration.
The R6 study below retains this window for comparison.

## R6 exterior fit

16 December 2026. Open lab/wren/cabin.html?facade=96 or ?facade=128.
Omit the parameter for the R5 control. Toggle the roof, repair boards,
lamp, furniture and time. The narrow apron carries a flower box. The
covered bay replaces the gable and eave blossoms with a braced seam.
The vessel supplies its own stack in the composite.

Run `node tests/tools/wren-fit.js`. Compare fit390-96.png with
r6-390-96-clear.png in tests/out/wren-fit. Check actor and covered views,
then repeat at 844 and 1280. Portrait also exports detail, paint and repair
samples. The reset check compares ship pixels below the animated status
bar. Keep full screenshots for visual review.

Both candidates keep the door center at +25. At four samples per unit,
the idle figure spans −9.5 to +7.5 from center and stands 41.75 high
inside a nominal 24.75 × 59.1 opening. Right trim reaches +45.2 before
the ladder edge at +47. This measures the upright wall, excluding high
eaves. The 96 study already shifts the left edge four units beyond the
original slot. The wider window costs another 32 units toward the stern.
Prefer 96 for testing. Check side clearance, roof neighbors and moving
poses during integration before accepting bounds.

The fixture draws a copy of the traveler and swaps paint assignments for
the lower-floor example. Wren remains locked in Build. No pathfinding,
collision or save changes. The close-up reads more clearly than the
portrait window, where the bed and shelf still rely on color blocks.
