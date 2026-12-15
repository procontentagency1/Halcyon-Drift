# Coastal materials · R3 study

Use the [starting swatches](art-direction.md#p23-reference-guide) under a
common light. Give each material a local origin, grain direction, seed,
base color, lit face, shade, joint color and optional highlight.
Start with broad cel-shaded planes. Test detail at gameplay scale.

| Surface | Defining marks | Reuse test |
| --- | --- | --- |
| Oak | Long grain, pale bevel and dark joints | Rotate grain from post to sill |
| Plaster | Quiet cream face and occasional chips near seams | Repaint without moving wear |
| Glass | Recessed edge and one weak glint | Read quilt and unlit lamp through it |
| Linen | Curved folds tapering toward the tie | Change curtain color independently |
| Brass | Dark rim and small warm highlight | Match latch and pendant |
| Roof and brick | Overlap shade, staggered mortar | Keep round gable and moving smoke clear |
| Foliage | Dark mass, mid-green clusters and a few lit tips | Vary sprays without moving the support |

Cache seeded marks in object space. Avoid uniform noise and permanent
directional shadows. Review individual samples beside their neighbors in
three light states before expanding the library.

## R3 proof and limits

Build on [R2 inheritance](visual-foundation.md#style-ownership-and-resolution).
For the same oak, test a horizontal sill and vertical jamb, then the door.
Rotate grain in local coordinates while keeping incident light in scene
coordinates. Change a shared color and verify all inheriting surfaces.
Override one door finish and repeat. Clear the override and compare to the
control. A density change must leave joints, fixture positions and plant
seeds stable. A zero intensity must suppress the relevant marks.

Keep broad bevels, face separation and local contacts at helm scale.
Defer intricate knots, dense noise, moss and complex aging. For foliage
separate fill, edge and accent placement now. See the [later leaf study](visual-foundation.md#foliage-after-the-foundation).
Check texture build and reuse costs before introducing additional masks.
