# Shared art

Start with HARBOR_PACK in js/03f-shore-data.js. Copy the nearest record into a draft and give it a stable ID, a kit supported by the painter, a deterministic seed and a distinctive functional feature. Choose separate sea and shore positions. Register interaction and place data separately. Verify both views before adding another kit.

| Need | Start here | Test |
| --- | --- | --- |
| Shop or house | 07c materials and 07d storefront, workshop or cottage | 26-harbor-materials, 34-harbor-render |
| Cabin | 11e facade, details, room and rebuild | 28-one-kettle, 35-kettle-growth |
| Item or resource | [P7.5 item guide](item-art.md) and existing data IDs | Compare world, bag and held art where supported |
| Person | 08b body kit, 11e traveler | idle, walk and ladder |
| Festival | 03f place IDs square and stall | keep paths and prompts clear |
| HUD | index.html control styles | short phone, portrait and left hand |

Keep paint local to its parent. Cache static ornaments inside its bounds. Put moving parts in the live pass. Add a new shared option when a second use demonstrates the need. Record provenance, dimensions, fallback, decoded bytes and reuse sites for new image files.

## Making the next facade

Open [Harbor Workshop](../../lab/harbor.html) directly. Select a kit, try the three lighting presets and export the draft as JSON. The workshop uses the actual painters with a local furniture registry. It never boots a voyage. Closed and lighting simulate runtime state, so they stay out of the exported definition. Some kits deliberately fix roof and wall colors. Preview the result before committing the record.

For example, add this field to a building definition to put two planters on the sill.

```js
planters: [[-46, 40, 32], [46, 40, 32]]
```

Each triple is horizontal offset from the building center, height above the base, and width, in game units. The shared windowBox painter anchors the pot near the baseline and leaves room below for trailing foliage. Keep the plants clear of a door and check the silhouette when cropped into adjacent tiles. The Kettle applies the same painter to eligible restored cabins. A kit still needs its own interaction, fixtures and identity.

## Local illustrations

Original generated artwork created for this branch with OpenAI image generation on 14 December 2026. The source paintings were exported as transparent WebP. No reference screenshots ship in the game.

| File under art | Dimensions | RGBA bytes per surface | Reuse |
| --- | --- | ---: | --- |
| cumulus.webp | 860 × 358 | 1,231,520 | Sea, shore, dive sky, workshop |
| terraces.webp | 1440 × 480 | 2,764,800 | Lantern Harbor and workshop |
| canopy.webp | 300 × 274 | 328,800 | Hillside trees, quay groves |
| flowers.webp | 320 × 107 | 136,960 | Marisol, twins, Guild and Kettle |
| headlands.webp | 960 × 960 | 3,686,400 | Green arches, coral cliffs and crystal spires |

Keep art names in sync with the allowlist in tests/helpers.js. Use the page-relative art directory. Reuse a single paintedLayer per file. A missing sheet leaves the procedural sky and terrace trees in place and skips optional trim. For a new seasonal prop, cache static paint on its host using an appearance version. Avoid encoding placement or weather into saves.

## Add a coastline

Add a row to ROUTE_LAYERS in js/06-world.js with a SEA_STOPS id, offset in world units, speed relative to the camera, sheet row, width and height. For example, Beacon One uses `['beacon', -65, 0.52, 0, -580, 118]`. Negative width flips the stamp. Use row -1 for the harbor terraces and 0 through 2 for the arch, mesa or crystal. The normalized COAST_ROWS in js/07-draw-world.js use the 1254 px master as a reference. Keep transparent gutters between crops.

The boat stays at 40% of the screen at sea. Place the ridge relative to that point and multiply distance by its speed. Moving the camera a hundred units moves the clouds nine units and the beacon ridge 52 units. Draw only visible stamps and use the same positions in the reflection. Keep playable docks, signs, NPCs and beacons in their own layers. Run node tests/run.js 40-coasts and node tests/tools/coasts.js to check both directions and inspect all six destinations.

## Lantern Harbor daylight

These are original generated illustrations guided by the owner's daylight example, encoded as WebP. The scenery is rendered from independent planes. The concept is only fetched on demand in the lab.

| File | Pixels | Bytes | Use |
| --- | --- | ---: | --- |
| art/azure.webp | 1728 × 576 | 110,950 | Opaque sky with the large right cloud, camera factor 0.065 |
| art/ridges.webp | 1152 × 384 | 41,174 | Hazy blue slopes at 0.16 |
| art/lantern.webp | 1728 × 576 | 201,814 | Wooded slopes and houses at 0.32 |
| lab/noon.webp | 1672 × 941 | 335,802 | P0 composition study only |

The existing cumulus sheet supplies low moving clouds at 0.105. Paint large clouds into the sky and small buildings into the wooded hills to preserve their relative placement. The valley stays behind the ladder. Keep interactive signs and doors in the near layer. Do not add the composition study to the runtime art set.

## Kettle exterior · P2

The four original generated sheets use the daylight concept as art direction. They contain static paintings only. The timber above and below each wall, light, accents, smoke, damage, animated walker, fish and all playable cutaways remain separate. Do not put a full ship illustration on the camera.

| File | Delivery pixels | Bytes | Master width | Panels |
| --- | --- | ---: | ---: | --- |
| kettle-rooms.webp | 840 × 840 | 147,566 | 1254 | Cabin, galley, greenhouse, workshop |
| kettle-ends.webp | 780 × 780 | 131,736 | 1254 | Porch, pet corner, bedroom, boarded galley |
| kettle-deck.webp | 1200 × 600 | 113,962 | 1774 | Hull ends and insert, gable, ladder, flag |
| kettle-hold.webp | 1008 × 336 | 78,552 | 2171 | Aquarium, storage, sea bedroom |

Store the crop as sheet index, x, y, width and height in master pixels in js/11e-kettle.js. Index the crop by room type. Draw to a fixed width and calculate height from that crop. A circular window must stay circular. Leave timber to fill the vertical gap at the top of each 90-unit floor. A longer hull repeats three complete ports between fixed ends. Leave the 18-unit ladder gap open. Keep the live lamp and matching room-door targets aligned when adding a new type.

Use broad shapes, restrained color and a small set of strong silhouettes at phone size. The warm wash and shade are drawn into the boat cache. Canvas filters, where supported, soften the sprite colors only on rebuild. Avoid adding little props to every gap. Check a color change, alternate roof, repair, room swap and the nine-room hull with test 42 and the existing Kettle suites.

## Modular facade template

**P2 baseline.** In `js/11e-kettle.js`, `paintedWall(s)` stamped one
crop per room type. A door painted into that crop cannot be swapped independently.
Start with a clean wall beneath removable elements to avoid double doors or shadows.
Keep small fixed details together when they always change together.

| Template field | Example for the galley |
| --- | --- |
| Identity | Resolve by `s.type === 1`. Keep the existing slot ID and position. |
| Geometry | Use the 96-unit bay, 84-unit height and 90-unit floor pitch. Reserve the 18-unit ladder gap. Anchor the threshold to the existing entry point. |
| Back to front | Wall and shade, window and door, trim, awning with its shadow, repair overlay. Leave the existing lamp and moving effects separate. |
| Variants | Read `S.leg.rest.upper` for repair. Hide restored props while boarded. Read existing paint and accent choices. |
| Assets | Record sheet, source bounds, pivot, destination width and layer for each replaceable piece. Preserve aspect ratio. Use code for simple timber and local transparent art for painted accents. |
| Failure | Until every required part is available, draw a complete P2 facade if available, otherwise use the procedural painter. Respect `?paint=0`. |

For a new canopy, register its crop or painter and change only the galley canopy
reference. Keep the same mounting points. Compare before and after at fixed light and
zoom. Only the canopy and its shadow should change. For another building, reuse the
parts that fit and supply its own anchors and service identity. Adding gameplay for
a new room still requires separate design and logic.

The P2.2B pilot uses the existing plank painter in `coastalFrame`. The galley composes
`galleyWindow`, `brassDoor(25)`, the existing boards or `galleyCanopy`, and a lamp on
the same cached surface. Add a cloth palette in `awnings` and a matching option in
`lab/visual.js` for a color trial. Keep the lamp bracket and window independent.
No new sheet is needed. Test 43 compares the cached pixels and the playable door.
Test 42 selects the P2 comparison for the original atlas checks.

P2.2C uses `coastalRoom` for types 4 and 1. The cabin arch and the galley sash share
`coastalFrame`, the doorway at +25, hardware, lighting and floor trim. The oak door
is the default. Only the lab can select sea-green paint. Keep the accent stripe
behind the door. The cabin uses the existing flower box. The clock is decorative.
The new gable belongs to the standard cabin roof. Keep alternate roof choices.

### Lower deck and hull

For the illustrated above-water rooms, keep the door, bracket, color trim and bevels
in `coastalRoom`. Select the insert by room type. The greenhouse uses `drawPlot`
on each existing bed at reduced scale, behind three panes. The workshop uses a
brass gear and a hammer sign. The fishing porch, pet berth and bedroom share the
same frame with a rail, shelter or curtained window. Keep the clutter and repair
layers tied to actual progress. Lab crops are fixture data only.

`coastalHull` follows the current left and right deck bounds. Both end margins
are 72 units to the first and last port centers. The pitch is 24 units, so a
96-unit extension adds four ports. The two rings sit 40 units from each end.
The P2 comparison still uses the three-port painted inserts. Keep both paths
inside the existing hull cache. Preserve the underwater cutaways and ladder.

## P2.3 window template

Start in `js/11e-kettle.js` at `coastalRoom`, `coastalFrame`, `cabinWindow`
and `brassDoor`. Keep the bay, ladder clearance, threshold at +25 and cutaway
transition aligned. Use a saved canvas state and clip to the selected aperture.
The P2.2D arch is the control. Use the [wider rectangular study](architecture-kit.md) for R0.5.
Paint back to front in the existing static boat cache.

1. Recess shadow and rear wall.
2. Room-specific silhouette, such as Wren's bed, a shelf or a workbench.
3. Curtain and lamp, respecting existing light, repair and room state.
4. Translucent glass with one restrained reflection, then mullions and sill.
5. Flowers and hardware with short cast shadows outside the opening.

Restore the clip before painting adjacent components. Keep moving parts separate.
Swap only the insert when testing reuse. Compare stationary pixels outside its
bounds, then test another position and allow for raster rounding. Preserve the
procedural fallback and old comparison mode. Reuse materials on shore with the
existing building anchors in `js/07c-harbor-materials.js` and
`js/07d-harbor-buildings.js`. No new save fields or customization menu.

## R0 audit and reuse

See the [committed inventory](raster-audit.md) and [lab-only additions](wren-results.md).

Inventory 7616058 and local trials separately. Record each asset’s path,
rights, bytes, decoded dimensions, cache copies, baked light, editable content,
fallback and keep/split/replace decision. Start with Kettle sheets, town
facades, clouds and trees. Treat local whole-room plates as comparison evidence.

A composite cache should regenerate from editable state. Keep separate inputs
for curtains, lamps, furniture, glazing and plants. See [materials](material-library.md)
and [lighting](lighting-system.md).

## Registering reusable components

Use this record when a new part reaches a second consumer. Keep old asset
records valid. Fill fields from actual implementation and mark gaps open.

| Record | Include |
|---|---|
| Identity | Stable ID, owner file and painter, users, maturity and evidence revision |
| Shape | Local bounds, origin, anchor, clipping, stroke and shadow padding |
| Appearance | Material role, inherited properties, local exceptions and seed source |
| State | Editable parts, shared furnishing data, animation hooks and separate hit geometry |
| Cost | Detail levels, cache dependencies, reuse, measured bytes and rebuild cost |
| Evidence | Matched captures, tests, fallback, rights and remaining issues |

The E bay in study.js supplies the R1 elevation and lab tools. Treat it
as a working control. The first shared style proof uses roof and chimney
in the same cabin. An eventual submerged window may reuse glazing and
lighting while retaining a round seal. No other room is in scope yet.
See the [style contract](visual-foundation.md).
