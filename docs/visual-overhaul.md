# Painterly update · branch specification · 14 December 2026

Work from 36ab3c7 on a separate branch. Keep 0.7.4 playable and the festival checkpoint 7142904 intact. No migration, new game rules or release in this pass.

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

The V series proved technical systems. It did not establish visual acceptance. Judge each P milestone at 12:30 in Lantern Harbor with controls hidden, both alone and in context. Use the owner's original as the target. The lab concept is a generated study, never a gameplay backdrop.

| Phase | Acceptance |
| --- | --- |
| P0 | Open ?lab=1 without loading a voyage. Compare clean, matched frames and inspect layers. |
| P1 | Sky, distant clouds, ridges, forest and hillside town read as a painted panorama while panning. |
| P2 | Rebuild the Kettle as interchangeable illustrated modules. Check repair states and ladders. |
| P3 | Replace harbor facades with distinct functional shops and civic buildings. |
| P4 | Establish quay, tree masses and vegetation. |
| P5 | Tune water, wave scale and broken reflections. |
| P6 | Unify directional light and atmosphere. |
| P7 | Redraw people and animated poses. |
| P8 | Extend the approved scene language to other stops and beacons. |
| P9 | Validate weather, seasons and time transitions. |
| P10 | Add small decorations and ambient animation. |
| P11 | Revisit the HUD after the scene works on its own. |

At 16:9 center the hull around 43.5% across, 32–35% wide, 40–44% tall with the mast, waterline at 70%, actors 7–9% high. In the lab apply a framing adjustment only to the existing Kettle. Keep gameplay projection and touch targets intact. Allow extra horizontal reach on ultrawide phones and keep the Kettle centered in portrait. Light comes from the upper left. Set warm ivory edges against blue shadows and keep the darkest lines in the foreground. Retain source resolution up to 2× the intended phone display size where practical. Measure memory and frame time before expanding beyond the harbor.

### Inspect P1

Open [the daylight lab](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1) or append &scenery to open with the near plane hidden. Toggle Original for the previous painted renderer in the same framing. Latest uses the new planes. Reference displays the generated study or a locally selected image. It pauses rendering. Layers controls the camera, skyline, guides and frame meter. Clean hides the tools until a tap. Play opens the regular preview.

The same panorama is active at sea by Lantern Harbor in clear daylight. The contrast between painted hills and the current procedural facades is expected until P2 and P3. Shore mode, other stops and weather art are outside this pass.

### Inspect P2 · 14 December 2026

Open [Latest](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1) and compare Original. Use Layers → Kettle for Restored, Under repair and Expanded. Use Night for the moon, lanterns and a passing meteor. The direct night link adds &night=1. The controls only change the lab fixture. Play uses ordinary voyage rules in the preview save slots.

P2 covers the exterior and its assembly. Existing interiors, characters, helm, repairs and paths keep their game logic. Check doors while entering and leaving, ladder travel, lamp positions, plate seams and natural proportions at normal zoom. The game and lab use the same sky animation routine. It advances small flocks, wingbeats and short downward meteor trails independently of sailing. Wind drifts the broad painted sky and the low cloud bank at different rates while the land stays anchored. Reduce Motion limits drift and spaces out sky events. A daytime sky still contains a painted-in cloud mass, not a volumetric simulation.

Next review the boat at phone scale before the P3 harbor facades. Leave the gameplay HUD and decorative polish for later.
