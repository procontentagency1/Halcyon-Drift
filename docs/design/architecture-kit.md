# Coastal architecture sheet

**R1 target.** Use the [cel-shaded harbor](art-direction.md#p23-reference-guide).
The following approximate edge measurements are in reference pixels. Compare
ratios before deciding world units. Keep a consistent definition of each edge.

| Feature | Approximate bounds | Width / height |
| --- | --- | --- |
| Wren’s cabin from ridge to floor, excluding chimney and vines | x 448–735, y 220–456 | 1.22 |
| Wall below teal eave | x 448–735, y 318–456 | 2.08 |
| Bedroom glass inside timber | x 485–640, y 331–420 | 1.74 |
| Door including jamb | x 655–713, y 327–451 | 0.47 |

Try a 46×26.5 opening first. Align the lintels, leave plaster between the
sill and door and keep a circular four-pane gable light. Place tied linen
at left, shadowed shelves behind the left panes and a warm pendant over a
pink quilt at right. Keep mullions clear of the bulb. Compare the existing
96×84 bay with a free-proportion lab elevation. Measure the full silhouette
and headroom before fitting the bay. Never stretch the player or round fittings.
Document any required grid, camera or interaction changes before integration.

## Existing geometry and anchors

The existing cabin uses local coordinates in js/11e-kettle.js. The arch in
`cabinWindow` spans x = −39 to +7, centered at −16. Its sill is at y = −19.
Its sides meet the arch at y = −42. The curve reaches about −61.5.
The door threshold stays at x = +25. Preserve room anchors, floor, ladder,
headroom and roof swaps. Check the character standing at the door.

| Part | Shared cue | Independent variation |
| --- | --- | --- |
| Wall and beams | Quiet cream plaster, teal band and a thin shaded underside | Wear near joins, repair state |
| Window | Recess, timber edge, restrained reflection | Curtain, insert, lit state |
| Door | Aligned sill and visible jamb | Paint, hardware, room function |
| Roof | Sunlit upper edge and shadow beneath | Gable, slate, glazed or striped cover where appropriate |
| Decoration | Supported groups with a contact shadow | Pot, vine, lantern, seasonal color |

Keep hand-painted edges subtle. Align structural parts before adding asymmetric
plant growth. Use one upper-left light direction. Follow the palette in the
reference guide. Preserve workshop tools, garden beds and recognizable shore
silhouettes. A common frame can hold a different interior.

## Historical A1 · sheet.png · 14 December 2026

Local 1100×740 study, generated with the A0 painter, actual traveler and
door. At 0.74 px/unit the glass spans 34 CSS pixels. Construction at 4.5×
shows the eave and dashed clip. Mount at (−39,−54), 46×27, sill y −27.
Keep 1.4 unit mullions at insert x 15 and 23 with 0.5 lit edges.
The pendant center (34.5,10) clears the pillow. Use a 31 unit planter
centered at −22. Swap a shelf for the quilt inside the clip. Test lamp off
and the night wash separately. Upper-left light, cool #465251 book bay,
#bd895e back wall falling to #8e593f at night. Use the six reference
swatches for the shell. Native A needs zero external art bytes. The
[scorecard](visual-qa.md) records the choice. Re-evaluate under R0.5.

### Historical A · material trial

Compare labBefore750 and labA750 (also 1320), Latest Clean, 844×390 DPR 2.
The continuous #347775 beam now separates the #b85e48 roof from #e8d5aa
plaster. A narrow #895d3d lip and translucent #503b2d wedge fall down and
right. Retain player paint. Use #465251 glass and #ffd582 for the pendant.

## R1 elevation · 15 December 2026

[Open the study](../../lab/wren/cabin.html). The agent maintains the
art. Lead reviews with PNGs, including on phones. No Studio input required.
Use the full daytime harbor for silhouette and the owner's close-up for
honey oak, warm plaster, grouped foliage, off-white curtains and the
glowing gable. Keep outlines sharp. The live E window retains the lamp
and furniture switches. All scene parts are Canvas paths or cached layers.

| Measured edges in drawing pixels | Study ratio | Guide ratio |
|---|---:|---:|
| 960 wide, ridge y=91 to floor y=880 | 1.217 | 1.22 |
| 960 wide, beam underside y=420 to floor | 2.087 | 2.08 |
| Glass 460 × 265 | 1.736 | 1.74 |
| Jamb 198 × 423 | 0.468 | 0.47 |

Press 96 or 160 to overlay the 54-unit height proxy and a ladder with
8-unit rung spacing. The yellow figure is a dimensional guide only.
The drawing remains framed identically while units per pixel change.
At width 96 the outer jamb is 42.3 units high, already 11.7 short of
the walker. The clear opening between y=460 and 854 gives 39.4.
At 160 the clear opening gives 65.7, about 11.7 spare. However the
same threshold moves from +25 to +41.7. The existing 90-unit pitch,
18-unit gap and ladder cannot simply be scaled with the art. A 160-wide
room projects a 131.5-unit ridge height. Compare an intermediate width
and a separate view transform with actual deck and door targets before
any change to the fitted silhouette. Never shrink the walker to fit.

Run `node tests/tools/wren-cabin.js` for three viewport pairs of guide
captures, daylight, dusk, night, lamp and shelf changes, restoration and
offline HTML in tests/out/r1. The mobile preview failure matched a
JavaScript-disabled browser. Device cause remains unconfirmed. Downloads
embed only a first frame for script-free viewing. Source pages show a
message until JavaScript runs. No gameplay dependency or new production
raster. Check the real walker, navigation, deck, reflections, smoke motion,
phase lighting and Android performance separately. The backdrop here is
static staging. Next reduce repetitive roof tiles and regular smoke lobes,
improve edge contact at the sill and stop foliage obscuring the eave.

## R2 through R6 handoff

Hold the R1 anchors and measured proportions fixed for initial style tests.
Keep true geometry and decorative stroke excursions separate. Expose
attachment points for eaves, reveal, sill, hinge, climbing support and
planter. Test local transforms without changing door, walk or tap targets.
At R5 compose the candidate over the existing boat in a lab-only view with
the current hull, neighboring bay, player, deck, harbor and ladder. Compare
the same camera and a candidate fit before any close zoom. Include a width
between 96 and 160. Mark proxy figures and actual player evidence separately.
R6 validates the actual threshold. R8 owns integration and navigation checks.
