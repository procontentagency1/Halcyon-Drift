# P7.5 · Items and resources

Approved plan · 15 December 2026 · [Visual roadmap](../visual-overhaul.md).
Players should recognize what they just gathered, caught, grew or made
when they find it again in a bag, recipe or sale. Frequent pickups should
stay legible without interrupting the next action.

## Scope and sequence

- **R7** uses Wren furniture to prove local coordinates, attachment points
  and detail levels through glass and in the cutaway. Keep furniture
  editable. Leave the catalog and inventory screens for their own stages.
- **P7** defines character poses and hand anchors. Test a held prop for
  scale and grip before producing tool variants.
- **P7.5** builds the item art and feedback for existing actions. Check
  icons in the current interface and preserve controls, counts and labels.
- **P8–P10** reuse the same art in other locations, weather and ambient
  detail passes. **P11** reviews the HUD and inventory, crafting and shop
  layouts using the approved icons.

## Coverage

Start with an inventory of actual IDs and display contexts from the data
and painters. Track the source, available views, variants, fallback and
review status per item. Pick the most frequently repeated actions first.

| Family | Visual comparison |
| --- | --- |
| Gathering and salvage | Driftwood, kelp and scrap metal in the world, collection feedback and bag |
| Mining and minerals | Distinguish raw ore, refined bars and gems by shape and finish when available |
| Fishing | Bait, catch silhouette, fish in the hold and sale art. Preserve species and supported size differences |
| Farming | Distinguish seed, growing plant and harvested crop. Reuse the crop identity in trade |
| Crafting | Show recognizable inputs alongside the result. Match placed furniture to its icon |
| Cooking | Keep ingredients distinct from prepared meals and drinks |
| Tools | Match grips, use poses and small icons for supported tools such as the fishing rod |
| Collectibles | Preserve distinctive markings on finds and rare objects at small sizes |
| Economy | Make currency, trade goods and rewards recognizable beside quantities |

These families organize visual work. Mark unavailable contexts as
inapplicable and future content as deferred. Mining examples, additional
tools and quality tiers do not authorize new mechanics. Preserve recipes,
drop rates, prices, item IDs, progression, interaction targets and saves.

## First comparisons

1. Follow Driftwood (`driftwood`) from collection to the Scale lamp
   (`lamp`) recipe in [the data](../../js/02-data.js). Keep the wood
   recognizable in the ingredient list and on the finished lamp. Match
   the lamp icon to the placed object with light off and on.
2. Compare Puffcod (`puffcod`) at catch, hold and sale. Check that a
   quick glance separates its round silhouette from a neighboring species.
3. Compare Bubble radish (`radish`) from [seed to harvest](../../js/03-legacy-data.js)
   and sale. Check the leaf and root colors against the planted version.

## Art and implementation

Use the [coastal direction](art-direction.md), [shared controls](visual-foundation.md)
and [material library](material-library.md). Keep a characteristic outline,
two or three broad value groups and one identifying detail per item.
Preserve natural asymmetry, colored contours and soft cel shading. Convey
supported quality and rarity with a shape or marking as well as color.

Resolve visual definitions from existing IDs. Share palette and silhouette
across inventory, world and held views where useful. Simplify geometry
for small views and define local pivots for hands, shelves and sockets.
Keep static art separate from highlights, pickup and use animation. Use
stable seeds for wear and variation. Cache by actual visual inputs, including
scale and revision, and reuse identical stacks. Draw quantities separately.
Keep the previous painter or readable label available for missing art.

## Review before P8

- Show matched PNGs at 390×844, 844×390 and 1280×720. Inspect real icon
  size first and enlarged drawings second. Compare similar items side by
  side and check world views at noon, dusk and night.
- Repeat pickup, catch, harvest, craft, use and sale where supported.
  Check pose alignment, layering, counts, rewards, reload and cancellation.
  Avoid queued effects during rapid collection. With Reduce Motion on,
  retain immediate confirmation without relying on movement.
- Demonstrate one shared material change, one local exception and reset.
  Check cache reuse, frame intervals and memory on a crowded screen.
  Separate browser results from physical Android measurements.
- Record coverage, deferred content and remaining readability risks in
  HANDOFF. Keep screenshots outside Git and follow [visual QA](visual-qa.md).
