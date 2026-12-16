# Coastal visual review

## Match the evidence

Use [P2.3 verification](../rendering.md#p23-verification) for times, devices,
commands and performance gates. Capture a restored, clear Lantern Harbor voyage
at the same zoom and quality. In Visual Lab select Latest and Clean at noon
and night. Use the real voyage for dusk and HUD checks. Lab framing differs
from play. Compare each view against its own baseline.

Keep three columns together for each candidate. Show the whole scene, the
unaltered phone crop and an enlargement for diagnosis. Check the phone crop
first. At 844×390 the current bedroom window occupies roughly 34 CSS pixels
across in the voyage. Preserve a clear light curtain, a broad bed shape and a
single warm lamp. Simplify reflections or trim if they hide the interior.

## P2.3R review

Use the 1674×940 harbor. Check a normal phone crop before enlargement,
then the whole scene. Look for a legible bed, clear threshold, visible floor,
consistent shadow direction and a circular gable light.

| Criterion | Weight |
| --- | ---: |
| Match to the cel-shaded harbor | 20 |
| Architecture and proportion | 15 |
| Material definition and selective texture | 15 |
| Light and depth | 15 |
| Consistency across components | 10 |
| Independent edits and state changes | 10 |
| Phone readability | 5 |
| Runtime and memory | 10 |

Use the 0–5 scale below with one observation per mark. The proposed 85/100
is an internal target. Leave unknowns open. Block progression on broken
interactions, baked editable content, unreadable silhouettes, cache churn or
a confirmed regression. Show R5 to Ardy, then present the closed and open
cabin, swaps and device caveats at R9. Record approval before other rooms.

## Historical A0 scorecard

Give 0 for missing, 3 for usable with visible compromises and 5 for a clear
pass. Record one observation per rating. Leave unmeasured cells blank and
withhold the total until complete. Sum weight × rating / 5 for a score out of 100.

| Evidence | Weight | A | B | C |
| --- | ---: | --- | --- | --- |
| Leafy harbor palette, shape and line quality | 30 | | | |
| Eave shadow, frame thickness, interior depth | 20 | | | |
| Recognizable at normal phone size in both orientations | 15 | | | |
| Swap the insert and change the lamp independently | 15 | | | |
| Frame timings, decoded surfaces and transfer cost | 15 | | | |
| Time to revise, regenerate and review | 5 | | | |

A score cannot override a broken interaction, unreadable room, clipped neighbor,
missing fallback or reproducible performance regression. Mark device checks
pending until measured. No Android claim from browser emulation.

## Review loop

1. Record revision, candidate, viewport, DPR, weather, time, zoom, quality
   and scene. Note the affected part and location in the crop.
2. Describe the visible problem and the smallest change to try. Redraw,
   recapture and check the neighbor, whole boat and prior lighting states.
3. Keep one before/after pair and decision per finding outside Git. A marked
   screenshot is sufficient. Defer building an annotation editor.
4. At R9 show actual gameplay and the lab separately. Check sleep, return,
   ladder, cutaway, repair, decorative swaps and reload. Keep the HUD intact.
   Record Ardy's decision before extending to other rooms.

### A0 · 14 December 2026 · bb05ec4 (same game as 5c38146)

Local Chromium, restored voyage, clear 12:30, AQ off, default zoom, DPR 2.
Compare control-844-750 and control-390-750 to v2{A,B,C}{844,390}.
The first flower box masked the quilt. Raise all openings six units and narrow
the box from 47 to 31. The bed survives both orientations.

| Evidence | A | B | C |
|---|---|---|---|
| Palette | 4 warm pink, angular | 3 grey fabric | 4 warm, slight edge light |
| Depth | 4 distinct recess | 4 shaded folds | 4 graded rear wall |
| Phone | 4 clear quilt | 3 subdued lamp | 4 grain disappears |
| Swap | 5 two parameters | 4 four exports | 5 two parameters |
| Cost | 4 shared cache | 3 extra decode | 4 shared cache |
| Revision | 5 direct | 3 rebuild | 4 seeded pass to check |
| Weighted /100 | 84 | 67 | 83 |

Browser-only judgment. Two passes ABC then CBA, 15 idle intervals per view.
First medians 16.7 ms throughout. Second landscape 33.2/16.7/33.3 ms,
portrait 16.7/16.7/16.8. No idle rebuilds. Too short to rank speed.
A and C add no decoded surfaces. B adds 79,488 RGBA bytes per 184×108
PNG (21,524 bytes lit bed), 317,952 decoded for all four. Vex at the
pipeline revision (MIT, uilianks and crsolver), original polygons and ellipses,
315 degree ink and shade, depth .22, 4 pixels per unit, about 2.1 seconds
for four exports. All three rendered bed/shelf × off/on in the local fixture.
A0 favored A for readability and direct edits. No repeating material visible to
justify Loom. Physical Android and longer profiling remain open.

## Foundation regression matrix

Use the [maturity levels](visual-foundation.md#when-to-move-on) and the
existing weighted criteria together. The score is a diagnostic. Leave
unmeasured items open and keep the R9 decision with Ardy. Use the R1 lab
for early evidence. Repeat in the playable build once integrated.

| Comparison | Hold constant | Inspect |
|---|---|---|
| Prior vs candidate revision | Component IDs, seed, placement, time, camera, DPR, browser and quality | Silhouette, outline rhythm, joins, material readability and unrelated drift |
| Shared vs material vs individual | Same layout and lighting | Inheritance, explicit zero, local exception, removal and exact restoration |
| Noon, dusk, night × lamp off/on | Same furniture and view | Cool and warm separation, contact, cast reach and residual glow |
| Bed vs shelves, oak vs alternate finish | Same surrounding scene | Only intended areas change. Check clipping and neighboring components. |
| Close vs helm, fixed vs adaptive | Same design and scene | Color groups, lamp, curtain, door and sill survive reduction without shimmer. |
| Restore and repeat | Same renderer and deterministic lab inputs | No stale cache, accumulating surfaces or shifted seeds. Check live motion separately. |

Capture the baseline and candidate at 390×844, 844×390 and 1280×720.
Inspect phone crops at their intended CSS size first, then the enlarged
construction view and the composition. Repeat the relevant rows at each
stage. Exercise all rows before accepting a shared foundation. Compare
latency and memory per [rendering](../rendering.md#style-and-performance).
Exact pixel equality is useful for unchanged regions on a controlled host.
Allow for rasterizer differences between platforms and inspect visual
changes directly. Capture a representative frame or isolate moving layers
for comparisons. Never freeze the live game to make a test pass.

Record the component, maturity, style revision or control commit, tested
states, screenshot locations outside Git, measured costs, artistic defects,
deferred detail and next decision. Mark lab, integrated play and physical
Android results separately. The existing scripts cover subsets of this
matrix. Add assertions with each implemented feature.

## R9 candidate review

16 December 2026 · R8 local voyage. Await Ardy’s explicit decision before
P2.3C. See the [scale audit](architecture-kit.md#r8-integration-and-scale-audit)
and [reproduction notes](../rendering.md#r8-voyage-check). Compare R7
commit 221a87e and the updated voyage at the same helm scale.

| Criterion | Provisional /5 | Evidence |
| --- | ---: | --- |
| Harbor match | 3 | Red tiles, teal beam and cream wall read together. The reference has a broader horizontal silhouette. |
| Architecture and proportion | 3 | The traveler fits and the attic stays visible on entry. Window and door compete for width. |
| Materials | 3 | Glazing, oak and brick separate well close up. Plaster looks uniform at helm scale. |
| Light and depth | 3 | Dusk preserves amber light. Night still loses some cabinet contrast. |
| Consistency | 3 | The new facade and adjacent older rooms differ in line weight and trim. |
| Independent edits | 4 | Shared lamp, quilt and furnishing projection. Draft changes restore the base image. |
| Phone readability | 3 | Roof, door and lamp read. The planter masks bedding at portrait scale. |
| Runtime and memory | | Lamp invalidation remains expensive. Physical Android measurements pending. |

Withhold the total. Review Wren proportions and the greenhouse comparison
before enlarging any bays. Reserve deeper vegetation, cloth seams and
surface wear for later polish.
