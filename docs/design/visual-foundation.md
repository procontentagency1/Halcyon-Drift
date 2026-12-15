# Visual foundation and progressive refinement

**Design agreement · 15 December 2026.** This is the implementation plan
for R2 onward. At R1 (`39b7a30`), the standalone window already has local
style controls and cached layers. The elevation still contains local colors,
widths and a shared random sequence. A game-wide style resolver, versioned
presets and advanced vegetation are future work. No game data migration,
runtime dependency or editor expansion is authorized by this plan.

Use the [roadmap](../visual-overhaul.md#p23-coastal-architecture) for delivery
order, [art direction](art-direction.md#visual-reference-hierarchy) for visual
authority and [technical art](technical-art.md) for implementation locations.
Scope stays on Grandpa Wren through R9.

## When to move on

Assess each asset at four levels. Record the highest level actually demonstrated,
the visual evidence and remaining issues. A checkpoint number alone proves none
of these. The same asset can be usable in the lab while integration is open.

| Level | Evidence | Decision |
|---|---|---|
| Foundation | Stable silhouette, local dimensions, anchors and clipping. Editable parts have deterministic defaults and a working fallback. | Test the same asset with real material and lighting inputs. |
| Visual identity | At phone scale the purpose reads, the palette and outline hierarchy match the harbor, depth survives all three light bands and interaction cues remain clear. | Proceed within the authorized scope after the relevant checks and reviews. |
| Detail | Selective wear, seams, veins and irregularities improve the intended zoom without crowding it. | Add only where a matched comparison shows a gain. |
| Polish | The scene works together in motion with atmospheric effects, transitions, acceptable device cost and consistent detail. | Revisit periodically after the first cabin and during world passes. |

Prioritize the first two levels. Do not hold up a usable component for a
perfect individual leaf or roof chip. Do stop for a broken silhouette,
illegible opening, inaccessible action, baked editable state, unstable
placement or confirmed regression. A prototype without gameplay can report
visual evidence only. R5 review, R9 owner acceptance and F verification
remain separate decisions. Passing a technical test never approves the art.

## Style ownership and resolution

Introduce a small shared style definition in the Wren lab at R2. Grow it
only as each field acquires a real consumer. Resolve values outside the hot
draw loop. A component receives geometry, a resolved appearance, local seed,
scene light and detail level. Keep the same inputs usable by close and distant
views. The following names describe responsibilities, not a shipped API.

| Area | Shared policy | First proof |
|---|---|---|
| Palette | Semantic roles for cream, teal, coral, timber, brass, ink and light | R2 changes a role on two pieces while preserving a local exception. |
| Linework | Width, taper, contour hierarchy and variation in local units | R2 tests eaves and chimney at two scales. |
| Materials | Lit, middle, shaded and joint colors, grain axis and edge behavior | R3 reuses oak on the frame, sill and door. |
| Texture | Density, intensity, wear and stable placement | R3 changes grain without moving the plant or joints. |
| Shadows | Contact strength, cast direction, reach and receiver | R4 separates contact, roof shade and local lamp spill. |
| Lighting | Time, weather, phase, warmth, reflected light and lamp state | R4 checks lit and unlit inserts in three bands. |
| Atmosphere | Distance contrast, particles, smoke and wind | Preserve live systems at integration. Extend during world work. |
| Level of detail | Detail visibility, cache scale and update cadence | Check phone and close views from R2. Profile before expanding. |

Resolve each supported property from shared default to material to individual
override. A missing property inherits. Explicit zero and false remain valid.
For example, a global stroke width of 2, oak width of 1.8 and a sill override
of 2.2 yield 1.8 on the oak door and 2.2 on the sill. Removing the sill
override restores 1.8. Changing the global default affects only inheriting
properties. Apply scene lighting to those resolved colors and choose visible
detail separately. Never mutate the shared source during a draw.

Keep the existing E defaults reproducible. Convert W1 values at the lab
boundary where relevant. W1 uses percentages and color strings. Preserve
the meaning of old W1 and Wren.json inputs without adding new fields to
game saves. A saved finish or repair remains gameplay state. A style
preset only determines how it appears.

## Non-destructive composition

1. Keep paths, bounds, attachment points and transforms distinct from fill,
   ink and surface marks. Store a component's material identity independently
   of its location. A tint or stroke change must leave tap and collision
   geometry intact. Allow padding for wider ink and projecting shadows.
2. Give each component stable local randomness. Separate placement, geometry
   and surface variation so changing grain density cannot shift flowers or
   advance another generator. Derive seeds from stable identities rather
   than array order, clock time, camera, quality or style revision.
3. Compose replaceable furnishings, lighting, transparent glass and the
   exterior in depth order. Keep live animation and interaction independent
   of the static surfaces. Logical separation does not require an offscreen
   canvas for every layer. Cache together where invalidation matches.
4. Reuse through parameters when a second real use appears. For a window,
   separate opening and reveal geometry, subdivisions, curtain, insert,
   glass response and planter anchors. A future porthole may share glazing
   and light behavior while keeping its own round geometry.
5. A shared style cannot repair incorrect perspective, missing shadow
   receivers or an unsuitable silhouette. Revise the affected geometry
   deliberately when needed. Do not promise one control will restyle every
   legacy painter or raster sheet.

## Style revisions and rollback

Start the internal style history with the first implemented shared preset.
Use a stable identifier and revision distinct from checkpoint, release,
W1, layout format and save versions. Example labels such as coastal 1.0
are illustrative. No style version has shipped. For a deliberate appearance
change record the previous and new revisions, affected consumers, default
changes, Git control, matched views, costs and open issues in the checkpoint
notes. Increment the revision for an intentional shared appearance change,
not a local edit, time tick or device quality switch.

Reproduce the old preset from its Git control or a retained lab fixture.
Compare one change at a time with the same camera, seed and room state.
Roll back by restoring the prior appearance and invalidating affected
surfaces. Keep player progress and geometry unchanged. Never reset a shared
branch to roll back a style. See [cache policy](../rendering.md#style-and-performance)
and [review matrix](visual-qa.md#foundation-regression-matrix).

## Foliage after the foundation

**Explicit owner target for later detail and polish.** Future foliage should
sometimes lose sections of its ink contour and form dense, overlapping masses.
This is about interrupted strokes along a filled leaf. Keep the fill intact.
Avoid uniform dashes and random holes. Do not make these effects R2 exit tests.

| When | Work | Check |
|---|---|---|
| R2 foundation | Preserve branch anchors, leaf silhouettes, local orientation, stable grouping and an independent stroke pass. | Seeded rerenders match. A change in one spray leaves distant groups still. |
| R3–R4 identity | Establish dark masses, readable midtones, lit tips, contact with the support and shared light direction. | Clusters read at helm scale without covering the door, lamp or ladder. |
| Later detail | Introduce selective broken outlines, tapered stroke ends, folded edges and sparse veins. Let a lit edge disappear where value separation already defines it. | Preserve outer silhouettes and shaded overlap edges where contrast is weak. No flickering gaps as zoom changes. |
| Later polish | Build rear shadow clusters, middle volume and selected foreground leaves, then flowers and buds. Add contact shadows, transmitted light and restrained wind where measured. | Increasing density preserves root anchors and existing leaf identities. Keep Reduce Motion, stable bounds and phone readability. |

Potential controls include density, depth layers, size and angle variation,
stroke continuity, taper, light sensitivity, translucency and shadow depth.
Introduce only controls that drive visible behavior. For a later prototype
compare continuous and selective ink at the same density, then sparse and
layered foliage with identical ink. Test the same seed in daylight, dusk and
night. At distance merge small details into the same masses. Keep essential
gaps, color groups and the silhouette. Record cache and animation costs.

Other later passes can deepen wood grain and wear, plaster cracks, roof
weathering, cloth stitching, character expression, clouds, caustics and
reflections. These are opportunities within their existing milestones.
They do not expand the current pilot or add gameplay requirements.

## Implemented lab scope

The [checkpoint record](technical-art.md#lab-checkpoints) tracks coast-2
through coast-4. WrenStyle is local to the elevation. Existing W1,
standalone E and the game remain independent. Keep style, room identity,
ship services, occupancy and mounting separate when promoting components.
See [configurable vessel ownership](architecture-kit.md#configurable-vessel-ownership).
