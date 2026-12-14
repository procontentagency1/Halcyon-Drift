# Shared art

Start with HARBOR_PACK in js/03f-shore-data.js. Copy the nearest record into a draft and give it a stable ID, a kit supported by the painter, a deterministic seed and a distinctive functional feature. Choose separate sea and shore positions. Register interaction and place data separately. Verify both views before adding another kit.

| Need | Start here | Test |
| --- | --- | --- |
| Shop or house | 07c materials and 07d storefront, workshop or cottage | 26-harbor-materials, 34-harbor-render |
| Cabin | 11e facade, details, room and rebuild | 28-one-kettle, 35-kettle-growth |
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

Keep art names in sync with the allowlist in tests/helpers.js. Use the page-relative art directory. Reuse a single paintedLayer per file. A missing sheet leaves the procedural sky and terrace trees in place and skips optional trim. For a new seasonal prop, cache static paint on its host using an appearance version. Avoid encoding placement or weather into saves.
