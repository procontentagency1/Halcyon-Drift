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
