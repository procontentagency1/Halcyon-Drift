# Coastal visual overhaul · branch specification · 15 December 2026

The branch began at 36ab3c7. Current work follows [P2.3R](#p23-coastal-architecture) on `visual-overhaul`. Keep 0.7.4 playable and the festival checkpoint 7142904 intact. No migration, new game rules or release in this pass.

| Checkpoint | Playable evidence |
| --- | --- |
| V0 | Record 12:30, 18:36 and 22:00 in the restored harbor at 1280×720, 844×390 and 390×844. |
| V1 | Compare illustrated sky with the procedural fallback on the same voyage. |
| V2 | Use one reusable painter or prop on two distinct structures. |
| V3 | Check sky, atmospheric depth, moon phase and moving water across daylight and dusk. |
| V4 | Board, climb, enter and leave a room. Check tarp, repairs, expansion and submerged rooms. |
| V5 | Verify sea and promenade views, shop, workshop and stall. Keep the square clear. |
| V6 | Check moving people, pets and foliage at actual phone size. |
| V7 | Check the clock, route, goal, menus, left-handed controls, keyboard and touch. |
| V8 | Run the performance and gameplay suites, compare matched captures and record remaining device checks. |

Choose the smallest art set that improves silhouettes and depth. Remove an asset if it fails the phone comparison. Never make a save depend on an image. Before release play a three-minute crossing on Android, compare cold start and repeated harbor visits, and get owner review. Keep working images and saves outside Git.

## Route acceptance

Check Breakwater, Gullrest, Lantern Harbor, Beacon One, Coral Mesas Lagoon and Moonglass Flats. Reuse the green shoreline with different orientations through the Shallows. Leave open sea between groups. Landmarks must return at the same position with no swap when the nearest stop changes. Keep the foreground interaction coordinates unchanged. See [coastline recipe](design/asset-library.md#add-a-coastline).

## Daylight milestone · 14 December 2026

The V series proved technical systems. It did not establish visual acceptance. Judge each P milestone at 12:30 in Lantern Harbor with controls hidden, both alone and in context. Use the [P2.3 reference hierarchy](design/art-direction.md#p23-reference-guide) for new work. See [art direction](design/art-direction.md). The lab concept is a generated study, never a gameplay backdrop.

| Phase | Acceptance |
| --- | --- |
| P0 | Open ?lab=1 without loading a voyage. Compare clean, matched frames and inspect layers. |
| P1 | Sky, distant clouds, ridges, forest and hillside town read as a painted panorama while panning. |
| P2 | Rebuild the Kettle as interchangeable illustrated modules. Check repair states and ladders. |
| P2.2 | [Coastal Kettle](#p22-coastal-kettle) · Prove part swaps and proportions on the galley before converting the boat. |
| P2.3 | [Unify boat and harbor architecture](#p23-coastal-architecture). Start with one cabin. |
| P3 | Replace harbor facades with distinct functional shops and civic buildings. |
| P4 | Establish quay, tree masses and vegetation. |
| P5 | Tune water, wave scale and broken reflections. |
| P6 | Unify directional light and atmosphere. |
| P7 | Redraw people and animated poses. Check hand anchors for tools. |
| P7.5 | [Items and resources](design/item-art.md) · Match world, held and inventory art with pickup and use feedback for existing activities. |
| P8 | Extend the approved scene language to other stops and beacons. |
| P9 | Validate weather, seasons and time transitions. |
| P10 | Add small decorations and ambient animation. |
| P11 | Revisit the HUD, inventory, crafting and shop layouts with the P7.5 art. |

For the P0–P2 comparison baseline at 16:9 center the hull around 43.5% across, 32–35% wide, 40–44% tall with the mast, waterline at 70%, actors 7–9% high. In the lab apply a framing adjustment only to the existing Kettle. Keep gameplay projection and touch targets intact. Allow extra horizontal reach on ultrawide phones and keep the Kettle centered in portrait. Light comes from the upper left. Set warm ivory edges against blue shadows and keep the darkest lines in the foreground. Retain source resolution up to 2× the intended phone display size where practical. Measure memory and frame time before expanding beyond the harbor.

### Inspect P1

Open [the daylight lab](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1) or append &scenery to open with the near plane hidden. Toggle Original for the previous painted renderer in the same framing. Latest uses the new planes. Reference displays the generated study or a locally selected image. It pauses rendering. Layers controls the camera, skyline, guides and frame meter. Clean hides the tools until a tap. Play opens the regular preview.

The same panorama is active at sea by Lantern Harbor in clear daylight. The contrast between painted hills and the current procedural facades is expected until P2 and P3. Shore mode, other stops and weather art are outside this pass.

### Inspect P2 · 14 December 2026

Open [Latest](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1) and compare Original. Use Layers → Kettle for Restored, Under repair and Expanded. Use Night for the moon, lanterns and a passing meteor. The direct night link adds &night=1. The controls only change the lab fixture. Play uses ordinary voyage rules in the preview save slots.

P2 covers the exterior and its assembly. Existing interiors, characters, helm, repairs and paths keep their game logic. Check doors while entering and leaving, ladder travel, lamp positions, plate seams and natural proportions at normal zoom. The game and lab use the same sky animation routine. It advances small flocks, wingbeats and short downward meteor trails independently of sailing. Wind drifts the broad painted sky and the low cloud bank at different rates while the land stays anchored. Reduce Motion limits drift and spaces out sky events. A daytime sky still contains a painted-in cloud mass, not a volumetric simulation.

Review the boat at phone scale during P2.3 before the P3 harbor facades. Leave the gameplay HUD and decorative polish for later.

## P2.2 Coastal Kettle

**A through C implemented on visual-overhaul · 14 December 2026.** P2 at `4042224` already swaps whole painted facades.
The next test is whether a contributor can change one part without repainting its neighbors.
Player customization menus, new room rules and save fields are outside this pass.

| Order | Work | Evidence before moving on |
| --- | --- | --- |
| A · Proportions | Capture P2 in the lab and a normal voyage at the V0 sizes. At noon overlay floor, door, ladder and character guides. Compare the current framing with a closer lab view inspired by the coastal study (boat about 44% of a 16:9 frame's width). | Compare at equal zoom first. Check portrait and landscape with controls visible too. Correct cramped wall art inside the existing frame. Keep gameplay camera and touch geometry unchanged. |
| B · Galley | Build one [modular facade](design/asset-library.md#modular-facade-template) for the galley. It already has two repair states and a distinctive canopy. | Show the boarded galley, the repaired version and the same repaired version with just the canopy changed. Check that the player can enter only when repaired. Compare against P2 before drawing more rooms. |
| C · Reuse | Reuse the frame and door on a second room. Then adapt the other above-water types, roof variants and hull trim. Keep the existing submerged art unless a seam needs correction. | Change one door variant in one recipe. Move a swappable room through Build. Check its identity, lamp and entrance after reload. Inspect the restored, damaged and nine-room boats for gaps, clipped roofs or oval ports. |
| D · Play and measure | Check boarding, walking, climbing, entering, leaving, fishing and sailing by tap and keyboard. Verify night lighting, reflections, drifting clouds, birds, occasional meteors and Reduce Motion. | Record matched captures and [measurements](rendering.md#p22-comparison). Run the full suite before publishing the playable preview. Verify /visual/ after deployment. Record any pending phone checks separately. |

Commit and push each verified checkpoint to `visual-overhaul`. Keep the P2 drawing path
available during the pilot. If the pilot loses clarity or slows down play, revise the
galley before converting more rooms. Review the result at phone size before P3.
After P2.3, start P3 with Marisol's and the Beacon Guild. Reuse suitable materials and components
while keeping shore interactions and the six existing route anchors intact. Continue
P4–P11 in the table above. Leave HUD redesign and fine decoration until then.

### Inspect the pilot locally

Open `index.html?lab=1` on this branch. In Layers choose Boat style → Previous P2, then
Coral stripes at the same zoom. Switch to Sage stripes to isolate the canopy.
Choose Under repair to inspect the boards. Night toggles the lamps. The closer view
and floor guides are optional. Turn them off to compare at P2 scale. Original switches
the entire renderer, so use Previous P2 to compare the boat artwork. Play uses coral.
These choices are local to the lab and never enter a voyage save.

### Inspect the upper pair

Use Layers → Boat style → Coral stripes. Toggle Sea-green cabin door at a fixed
zoom. The cabin's porthole, handle, threshold, flowers and the neighboring kitchen
must stay in place. The door defaults to warm timber in Play. Previous P2 restores
the P2 panels, roof treatments and hull. Compare sky and water against the
P2.2B build at 956c9b6 because room controls do not change the environment.

### Inspect the lower deck and hull

In Layers → Greenhouse switch between Spring harvest, Empty and Wilted. The lab
starts with example crops. Play shows the actual six beds, including the wilted
starter garden. Check the lamp and the leaf or hammer sign at normal zoom.
Choose Under repair for the repair boards and patches. Expanded shows both
extensions, the longer hull and three submerged rooms. In Play, try a valid
same-level swap in Build, reload and check the plant and crafting actions.
Use the same time, camera and orientation for comparisons with 9c81080.

### P2.2D preview · 14 December 2026

[Play the preview](https://procontentagency1.github.io/Halcyon-Drift/visual/?build=P22D1)
or [inspect the lab](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1&build=P22D1).
The preview keeps separate voyage, settings and audio keys. The main game remains
unchanged. Desktop Chromium coverage does not replace the Android crossing check.

## P2.3 Coastal architecture

**P2.3R · revised 15 December 2026.** The [new harbor](design/art-direction.md#p23-reference-guide)
replaces the painterly production target. R0–R9 supersede A0–B. Use Wren’s
bedroom as the only pilot. Keep the JavaScript Canvas 2D runtime, mobile
controls, saves, room functions and environment intact.

For a new conversation or model, use the [continuation workflow](visual-continuity.md)
and [technical art guide](design/technical-art.md). [R8 voyage](rendering.md#r8-voyage-check) ready for [R9 review](design/visual-qa.md#r9-candidate-review). Hold P2.3C for Ardy. Keep the R5 window as a control.

**Current priority.** The agent edits the art directly and shows matched
images first. Text feedback is sufficient. Freeze editor feature work.
The R1 elevation is a free architectural sketch using the actual E window,
not an accepted R6 facade. Carry this sketch through R2–R4 to judge
contours, materials and lighting together. Preserve R5 and R9 reviews.

### Delivery phases

Use [the foundation plan](design/visual-foundation.md) for the four
maturity levels, style ownership, future foliage and rollback. These
phases group the existing milestones. Always use the original checkpoint
IDs for commits and handoffs. In particular, P2.3D and P2.3E still mean
exterior and composition. Historical A0–B remain comparison evidence.

| Phase | Checkpoints | Outcome |
|---|---|---|
| A · Rendering foundation | R2 → R3 → R4 | One tested commit per stage, using the same Wren elevation. Establish the shared controls and visual identity. |
| B · First complete cabin | R5 → R9 | Verify the window, facade, playable room and integration. Review the cabin in ship context before locking dimensions. R9 requires owner acceptance. |
| C · Complete Kettle | P2.3C → P2.3F after R9 | Expand to the remaining rooms, deck, hull, ladder, machinery, greenhouse, submerged spaces and props. Check composition and isolated preview. |
| D · World foundation | P3–P10 | Apply accepted principles to harbor, water, vegetation, people, P7.5 items and resources, creatures, islands and underwater settings within the existing feature scope. Keep P11 for the HUD. |
| E · Progressive polish | Periodic passes from phase B onward | Revisit details in context, then harmonize the wider world. Preserve the reference and avoid delaying foundations for optional embellishments. |

### Wren checkpoints

| Step | Deliverable | Evidence required to proceed |
| --- | --- | --- |
| R0 | Recovery and audit | [Audit and captures complete](design/raster-audit.md). Local B unavailable. |
| R0.5 | [Feasibility study](design/visual-feasibility.md) | [Four trials complete](design/wren-results.md). A retained as control. |
| R0.75 | [Refined Wren bay](design/wren-refinement.md) | E used in the cabin study. |
| R0.8 | [Wren layout editor](design/wren-editor.md) | Optional only. Send images with offline previews. |
| R1 | [Proportions](design/architecture-kit.md) | 96 and 160 diagnostic overlays captured. Neither changes the game. Validate actual walker and ladder fit before adoption. |
| R2 | [Shared style and geometry](design/technical-art.md#r2-starting-procedure) | Establish palette and stroke defaults, material and instance overrides, stable seeds and a recorded preset revision. Exercise two consumers at helm and close zoom. Defer broken outlines and dense plant layers. |
| R3 | [Materials](design/material-library.md) | Reuse directional oak on frame, sill and door. Verify inherited changes, one local finish, stable grain and restoration. |
| R4 | [Lighting](design/lighting-system.md) | Demonstrate contact, cast and reflected light in three bands with lamp off/on. Measure reuse. Check the playable reflection at R8. |
| R5 | Master window | Show Ardy matched phone captures, an insert swap and a lamp change. Compare an early lab-only ship composition and resolve readability issues before finalizing the facade. |
| R6 | Cabin exterior | Validate exposed and covered modules, independent stack, mounted plants, repair and paint variants with the player at the threshold. |
| R7 | [Playable interior](design/interior-kit.md) | Demonstrate walking, decorating, sleep, exit and reload. Compare the same furnishings through the glass and prepare [reusable item anchors](design/item-art.md). |
| R8 | Integration | Implement [adaptive placement](design/architecture-kit.md#configurable-vessel-ownership) for Build and play. Run [verification](rendering.md#p23-verification), check cache invalidation, fallback, weather, motion and sailing. Separate emulation and hardware evidence. |
| R9 | [Visual acceptance](design/visual-qa.md) | Present matched lab and voyage evidence, functional checks, costs and deferred polish. Require Foundation and Visual Identity across the pilot. Stop for Ardy’s explicit approval before C. |

### Deferred work after acceptance

| Step | Deliverable | Pass condition |
| --- | --- | --- |
| C · Other rooms | Apply the accepted pieces to the galley, greenhouse, workshop and extensions. | Distinguish functions without labels. Verify six beds, swapped rooms, repairs, clutter, alternate colors, cutaways and reload. |
| D · Exterior | Add depth to hull trim, rails, roof edges and chimney. Group trailing plants around supports. | Standard and extended hulls keep round ports. No blocked ladder, helm, doors or fishing stance. Preserve smoke, wind and Reduce Motion. |
| E · Composition | Compare default framing, the 44% study and a lab-only trial near 52% hull width at 16:9. Harmonize daylight and reflections. | Keep the full mast, waterline, route cues and touch controls readable. Check both phone orientations and expanded layouts. Retain gameplay framing if the trial crowds the screen. |
| F · Verification | Follow [the measurement plan](rendering.md#p23-verification). Record results and outstanding device checks. | After the full suite passes, publish only the isolated preview. Verify live lab, normal play, reload and independent saves. Leave production unchanged. |

Save evidence outside Git. Update HANDOFF.md and push each tested checkpoint on
`visual-overhaul`. Revise the pilot until accepted. P3 starts with Marisol's and Beacon Guild, checking both sea and shore.
P4–P11 retain their order. Character proportions belong to P7 and HUD work to P11.
