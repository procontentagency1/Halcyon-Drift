# Roof garden proposal · archived

The [released greenhouse](../design/building.md#074-one-kettle-spec) supersedes this proposal. Keep these ideas for reference only.

### Roof garden spec (0.7.4, approved by the owner on 11 December 2026; paused 12 December 2026)

**Paused (Decision log, 12 December 2026):** 0.7.4 became the One Kettle foundation. This spec stays as
a source of ideas (care by hand, tiers from sun to shade, water flowing down, this week's wish, giant
crops); the One Kettle and 0.9 specs decide which parts return, on the Kettle's roof and greenhouse or
on the raft's fields.

The owner found the first garden, Grandpa's four roof pots, far too simple and no fun: today a tap on
a pot opens the Garden panel, and planting, watering and harvesting are buttons in a list
(`openGarden`, `plotTap` in `js/12-legacy.js`). The player never stands in the garden. The owner and
the AI agreed what makes a farm fun (11 December 2026, Decision log): the garden **grows** from small
to big, **choices** matter, the harvest is **used** for many things, the layout is **yours**, the
daily routine is **short** and then automated, and there are **surprises**. The feel of each action
is the seasoning, not the meal.

**Use the side view's strength, not fight it (owner, 11 December 2026).** A row of pots seen from the
side has no room for Stardew's grid, so the roof garden does not copy it. Side-view games that farm
well (Spiritfarer's boat, Rusty's Retirement) grow **upward and outward** and reward automation. Ours
is a **vertical garden on a houseboat**: three tiers from sunny to shady, and rainwater that **flows
down** through gutters and drip lines. The Kettle turns into a green garden boat that the player can
see from the sea.

**One garden system for the whole Kettle (owner, 11 December 2026).** Crops are cared for by hand in
the world; the Garden panel becomes a helper (overview, Water all, seed choice, Arrange). Grandpa's
raft at the harbor keeps its panel until 0.9. The raft's and the ranch's view (all from the side, or
the raft's field from above) is decided in the 0.9 spec, after the owner has played this version.

**Version number:** 0.7.4. Festivals and year-one writing are 0.7.5, Beacon Two 0.7.6 and the Journal
0.7.7 (renumbered 11 December 2026).

#### Three tiers, from sun to shade

| Tier | Where (boat-local) | Light | Slots | Holds |
|---|---|---|---|---|
| **Roof** | On the roof, y about −138 | Sun | 6: Grandpa's four pots and two free slots | Pots, boxes, beds |
| **Rail** | Along the upper floor's outer ledge, y about −88 | Half shade | 3 | Boxes, beds |
| **Eaves** | Hooks under the upper floor's overhang, above the main deck | Shade | 4 | Hanging baskets |

The exact positions are set in the first checkpoint with phone screenshots. With every slot filled
the Kettle holds about 18 plants (4 pots, 2 roof boxes, 3 rail boxes, 4 baskets); the simulator
decides whether to trim this.

**Light.** Each crop gets a `light` field: `sun`, `shade` or `any`. A crop in its liked tier gets a
quality bonus (silver +10%, gold +3%) and sways happily; anywhere else it grows normally. No crop is
ever punished for its place. Proposed: **sun** for Sunmelon, Starflower, Glass tomato, Ember pepper,
Sea corn, Lantern gourd, Moon pumpkin and Coral cauliflower; **shade** for Kelp lettuce, Mist tulip,
Ink eggplant, Autumn shallot, Red beet and Sea pea; **any** for the rest. Hanging baskets take small
crops only (not Sunmelon, Lantern gourd, Moon pumpkin, Coral cauliflower or Sea corn).

#### Water flows down

```
 [rain barrel] ─ roof drip line ─ downspout ─ rail drip line ─ downspout ─ eaves misters
```

- **The rain barrel** sits at the roof's stern end. Rain fills it; each dawn it waters every plant on
  a connected drip line and uses one charge. It holds **4 dawns**. Rain fills it again (rain is about
  one day in five in the weather table).
- **A drip line** belongs to one tier and waters every plant on it, but only if water reaches it: the
  roof line from the barrel, each lower line from the line above. Building them in order is the small
  puzzle, and the reward is visible: water runs down the Kettle at dawn.
- **Tobi's roof sprinkler job** (320 coins and 2 driftwood, after the first harvest sale) becomes
  **Grandpa's rain barrel and roof line**. Saves that bought it get both.
- An empty barrel only means watering by hand again. Nothing wilts for good.
- **Automation in steps:** water by hand → the roof line → the rail line → the eaves misters →
  (later) a crab helper. The routine starts short and keeps getting shorter as the garden grows.

#### Doing it by hand (the same pattern as 0.7.3)

The garden view frames all three tiers. Walk left and right; go up and down between tiers with the
lever, the arrow keys or a tap on a tier. The big action button offers what the nearest plant needs
(through `actions()`), the small one the next. A tap on a plant does the same. Energy costs stay as
they are (clear 2, water 1, plant and harvest free).

| Action | What the player sees and does |
|---|---|
| Clear | The scraper chips moss or a dead plant; flakes fly (Copper scraper bonus as today) |
| Plant | The seed is pressed in; the soil puffs. The seed chip in the HUD shows the seed, its count and its liked light |
| Water | Tap: the can tilts, water splashes, the soil darkens. **Hold and walk**: every dry plant passed is watered |
| Harvest | The plant is pulled and pops free; the crop flies to the Bag with "+N"; a star sparkles on quality |

Every morning each plant is visibly bigger. A dry plant droops slightly (it never dies of thirst); a
ripe one glints.

#### Growing the garden

| Piece | Tier | Holds | Recipe (workbench) | Learned |
|---|---|---|---|---|
| Grandpa's pot | Roof | 1 | The four you start with | Day one |
| Driftwood box | Roof, rail | 2 | 6 driftwood, 2 kelp | After the pots are cleared |
| Coral bed | Roof, rail | 2; keeps water, so a watered day also counts the next day | 6 coral stone, 2 driftwood | After the first visit to Gullrest Islet |
| Hanging basket | Eaves | 1 (small crops) | 3 kelp, 1 driftwood | After the first harvest |
| Drip line | One tier | Waters the tier | 1 scrap, 3 driftwood, 2 coral stone | After the barrel and roof line |

**Arrange** in the Garden panel moves pieces between slots of their tiers (crops move with them).
Every piece shows from the sea: the Kettle gets greener tier by tier.

#### Choices, uses and surprises

- **This week's wish.** Each moon-week one in-season crop is wanted at the harbor: Marisol pays half
  again for it, and it appears as a daily request more often. Shown in the Garden panel and the shop,
  chosen from the week (`weekOf`), never a crop the player cannot buy.
- **Quality that responds to care.** Today a harvest rolls silver at 10% and gold at 2%. Add the light
  bonus above, and +5% silver for a plant watered on every growing day; values to tune.
- **Giant crops.** Two fully grown Coral cauliflower, Sunmelon or Moon pumpkin side by side in one box
  or bed have a 5% chance each morning to merge into a giant crop: three pulls, 4 to 6 of the crop.
- **A gull visit.** At most once a day a gull lands by a ripe plant. Tap it or walk up and it flaps
  off, leaving a guano (fertilizer). Left alone it leaves at dusk. It never takes a crop.

#### Interface, save and verification

- **Getting there:** tap the garden at sea, or **Garden** at the galley ladder in the cabin. The fixed
  Kettle button takes the player back down. Its own camera, like the cabin, with sky, sea, gulls and
  the mast behind, the time-of-day palette, film grain and Reduce motion. Pieces are cached sprites
  (their version follows `gv()` and the water state); splashes, drips and sways are drawn live.
- **Saved fields:** `S.gd.tiers = { roof: [6], rail: [3], eaves: [4] }`, each slot `null` or
  `{ k: 'pot' | 'box' | 'coral' | 'basket', cells }` (a pot keeps its cell from `S.gd.pots`), and
  `S.gd.water = { barrel: 0..4, roof: 0|1, rail: 0|1, eaves: 0|1 }`. Old saves put the pots in roof
  slots 0 to 3; a save with the roof sprinkler gets the barrel (full) and the roof line.
  `gardenDay()` covers every cell and runs the water chain at dawn. `readSaveCode()` validates both.
  Add cases to `tests/02-save-migration.test.js` and `tests/10-save-transfer.test.js`.
- **Garden panel:** opens from the HUD in the garden and from the Log. Tabs: **Kettle** (the three
  tiers as an overview, the barrel, Water all, seed choice, this week's wish), **Raft** (at the harbor,
  as today) and **Arrange**.
- **Tutorial:** one-time tips for the first visit, hold-to-water, light, the barrel, the first drip
  line. The objective's garden lines point to the garden view.
- **Phone and PC:** generous hit radii on every tier in portrait and landscape; the big button never
  takes the Kettle button's job.
- **Economy:** add the tiers, pieces and barrel to `npm run sim:economy`; keep the milestone days
  (first harvest, engine, sprinkler, Beacon One) within two days of 0.7.3 and trim slots if income
  runs ahead.
- **Content targets:** crafting 17 → 21 (box, coral bed, basket, drip line).
- **Music and sound:** wind in the rigging and gulls, splash, puff, pull, pop, and dripping water at
  dawn; the garden mood in `SONGS`.
- **Tests:** a new `tests/28-roof-garden.test.js`: reaching and leaving the garden by tap and keyboard,
  moving between tiers, each action by hand and through `actions()`, hold-and-walk watering, energy,
  the light bonus, each piece and its rules, the water chain (barrel charges, rain refill, a broken
  chain), Arrange, the wish's price, the giant crop, the gull, phone sizes, Reduce motion, reload and
  save transfer. A performance case for the garden view (budget 2,400).

#### Build checkpoints

1. **The garden view and the hands**: camera, the three tiers, walking and moving between tiers, the
   four pots cared for by hand, the seed chip, the panel as a helper. Phone screenshots to the owner.
2. **Growing and water**: slots and pieces, Arrange, light, the barrel and drip lines, saved fields
   and migration, the simulator.
3. **Choices and surprises**: the wish, quality, giant crops, the gull, tips and sounds.
4. **Release check**: full suite, performance, simulator, before and after phone screenshots, the
   owner's go.
