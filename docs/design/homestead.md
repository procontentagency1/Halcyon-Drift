# Halcyon Drift design: The homestead: farming and ranching

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
Land aboard, crops, processing, ranching, tools, crafting, the Farming skill and balance. The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

## Homestead: farming and ranching aboard (0.9 Homestead, 0.10 Ranch)

Goal: the same "one more day" pull as Stardew, from crops that grow while you sleep, goods you process
for more, and money you put back in. A day here is 12 minutes (Stardew about 14); seasons are 21 days
instead of 28, so milestones move about 0.75 times as many days. Roughly 1 coins ≈ 0.6 g, and each plot
pays about twice Stardew's because there are fewer plots to tap on a phone.

Balance principles: always almost enough money for the next purchase; small losses, never fatal (an
unwatered crop skips a day; an unfed animal makes nothing tomorrow; nothing dies or runs away);
processing pays more but slower; the sea still matters (smoker, feed from kelp, friends ask for fish).

**Garden interaction (first polish in 0.5.3).** The clear, plant, water, harvest loop comes before
more crops and processing. Keep each plot's next action visible and show progress toward harvest
even when the plant is dry. Playtest the first radish harvest on a phone, then try ways to give
players different reasons to grow a crop, such as a meal, a village request, or saving for an upgrade.

### Land: the homestead aboard (decided 8 December 2026)

Farm and ranch travel with the Kettle. In chapter 3 Tobi lashes Grandpa Wren's garden raft to the
Kettle ("now everything Wren had sails with you"); until then it stays moored at the harbor as it is
in the game today, and the roof pots stay the first little garden.

```
 [section 3]    [section 2]    [section 1] ==[ KETTLE, at most 3 floors ]
 coop and yard   crops          crops          cabin, galley, workshop, storage
 ~~~~~~~~~~~~~~~~~~~~~~~ waterline ~~~~~~~~~~~~~~~~~~~~~~~
  ray pen, oyster cages, kelp lines              (the underwater layer, 0.10)
```

- **Walk it like the cabin.** Step from the cabin onto the deck and raft in a zoomed side view.
  Walk left or right to the garden or animal building and open its panel nearby. Close the panel
  to return to the same spot. Pots, crops, pens and animals in the world show the same state as
  their panels.
- **Underwater layer** under the raft sections: kelp lines, oyster and pearl cages and pens for water
  animals. The dive ladder is reached from a dry space inside the Kettle and opens with the underwater
  layer in 0.10. The first dive requires no separate room purchase. A larger or adjacent dry room
  remains a possible cabin expansion. Use the helmet and swim left or right between habitats. The
  same ladder takes the player diving at the dive sites (0.10). The Teacup still goes to the deeper
  seabed and the Deep Caves (`docs/design/sea.md`, Under the sea).
- **Sections** are bought from Tobi one by one (coin plus materials, built in 1 to 2 days) and laid
  out freely (plots, coops, machines, chests, decorations). Grandpa's raft (24 spots in the game today)
  is the first; a Glasshouse section, safe from season change, comes in year two. At most 4 or 5
  sections, so the boat still reads well on a phone.
- **Where you anchor tonight matters:** Lantern Harbor (shops and friends, no bonus), Coral Mesas (warm
  water: tropical crops and oysters grow faster), Moonglass Flats (glowing crops and moon pearls),
  Fernwick Reeds (rich mud at low tide: bigger harvests, happier animals).
- **The sea in the garden:** high tide waters the lowest row, low tide uncovers rock pools with shells
  and rare seeds, rain waters everything, the full moon speeds glowing crops, fog lifts quality.
- **Layout puzzle:** sprinkler patterns, scarecrow reach and the shapes of the raft sections matter.
  The layout panel shows which plots a proposed placement covers.
- **No penalty for size:** a bigger homestead does not slow the Kettle or burn more fuel. The camera
  pulls back a little as she grows; at sea the homestead is one cached picture, drawn simpler when far.
- **Storage:** driftwood chests can be placed, coloured and labelled. The Bag is for carried items,
  the fish hold keeps catches, and both can grow through upgrades. Chests and specialised containers
  are described in [Storage aboard](#storage-aboard).

**Day aboard check.** Give each space a purpose the player can see. The deck is for preparing the
next outing, the galley for meals, the workshop for projects, and the raft for growing and tending.
Try the same morning with individual actions, then with sprinklers and later collection tools.
Use the [day aboard scenario](harbor.md#daily-play-scenarios-for-10) to check whether those upgrades
leave time for something the player chose that day.

### The garden panel (approved 9 December 2026)

From 0.9, approach a garden in the side view and choose **Open Garden**. Its top-down plan is the
main place to grow crops. The early garden uses the same interaction pattern when the new panel
replaces the current one.

- **Tend** opens first. Show the built plots, the selected seed and its count together on a phone.
  A seed stays selected across plots. Tap **Plant** on an empty plot, **Water** when a planted plot is
  dry, and **Harvest** when ripe. Show crop progress and readiness even when the soil is dry. Dark
  soil plus a status cue marks a watered plot. Watering counts once per day toward overnight growth.
  Crop stages and the effects of watering or harvesting are visible on the raft after closing.
- **Arrange Garden** shows the same physical plan. Use one built raft module at a time as needed,
  with planting spaces belonging to those modules. Place plots and equipment in eligible spaces,
  preview sprinkler coverage, and confirm layout edits. Opening this mode preserves the crops,
  watering and selection state until the player applies an edit. Show new modules as they are built.
- Keep bulk care and upgraded tools available where they save time. For a wider watering-can
  action, show which dry plots it will reach before applying it. The watering-can tiers,
  sprinkler progression and the economy keep their planned roles.

### Storage aboard

- **General chests** hold the stock the player wants to organise. The **seed box** holds seeds. The
  **galley icebox** is a container for cooking ingredients, available once the galley works and the
  storage system is available. Choose its recipe and capacity in the storage spec.
- **Stow all** moves items into eligible aboard containers already holding the same item. If no
  matching container has room or an item has no match, the remainder stays in the Bag and the
  transfer summary shows what stayed. Individual transfers remain available for sorting by hand.
- **Cook and craft from stock aboard.** The stove can use eligible ingredients in the Bag and in
  aboard storage, including the icebox. The workbench can use eligible materials in the Bag and
  aboard storage. Show the available total and where it is stored. The icebox makes ingredients
  convenient to find and use. The existing design drops freshness management
  ([decision 14](decisions.md)).

### Crops

Spring. The first five are in the game since 0.4 (`CROPS` in `js/03-legacy-data.js`); pearlberry
comes with the Flower Festival in 0.7:

| Crop | Seed | Grows | Sells | Profit per plot per day | Role |
|---|---|---|---|---|---|
| Bubble radish | 15 | 4 days | 32 | 4.3 | Starter; 10 seeds at the start |
| Kelp lettuce | 30 | 5 days | 55 | 5 | Safe pick |
| Tide potato | 40 | 6 days | 68 | 7.5 | Most efficient; 25% chance of two |
| Moonbean | 50 | 9 days, then every 3 | 24 | 3.5 | Climber, little work |
| Coral cauliflower | 70 | 11 days | 165 | 8.6 | Big bet; three in a row can grow a giant |
| Pearlberry | 90 | 7 days, then every 4 | 55 | 6.5 in year two | Only at the Flower Festival's seed stall; an investment |

**Crops for every season (decided 8 December 2026; they come in 0.7.1, numbers set by the simulator).**
Eight outdoor crops in each of three seasons, as in Stardew; Winter has forage, the underwater
crops and, from year two, the Glasshouse.

| Season | Crops |
|---|---|
| Spring | The six above, plus **Sea pea** (regrows on a trellis net) and **Mist tulip** (a flower) |
| Summer | **Sunmelon** (big), **Bramble berry** (regrows), **Glass tomato** (regrows), **Ember pepper** (regrows), **Sea corn** (Summer and Autumn), **Sea wheat** (Summer and Autumn; flour for bread), **Starflower** (flower; flavours sea honey), **Lantern gourd** (festival lanterns) |
| Autumn | **Moon pumpkin** (big), **Kelp berry** (regrows), **Dusk grape** (regrows; juice and jam), **Sweet potato**, **Red beet**, **Ink eggplant** (regrows), **Pearl artichoke** (rare, from Ondo), and Sea corn and Sea wheat carried over |
| Underwater (from 0.10) | Oyster cages (pearls), kelp lines (feed), sea grapes, a sponge garden (crafting), coral cuttings (decor and gifts), all year |
| Coral trees (from 0.9) | **Sea peach**, **Lantern plum**, **Sea lime**, **Pearl fig**: planted once, they fruit in their season for years, like Stardew's fruit trees |

Watering costs 1 energy per plot. Crops have star quality like fish; Farming level raises the odds.

**Season change, decided:** crops still growing wither when the season turns, softened three ways: the
seed stall warns when a crop cannot ripen in time, a warning 3 days before, and withered crops become
compost.

### Processing

| Machine | Unlocks at | Makes | Time |
|---|---|---|---|
| Smoker | Fishing 3 | Fish at 2× price | Overnight |
| Custard churn | Farming 2 | Egg to custard, about 3× | 3 hours |
| Pickle jar | Farming 4 | 2× price + 30 | 2.5 days |
| Cheese press | Farming 6 | Milk to cheese, about 1.9× | 3 hours |
| Loom | Farming 7 | Fluff to cloth | 4 hours |
| Juice press | Farming 8 | Fruit juice 3×, vegetable juice 2.25× (no alcohol) | 4 to 6 days |
| Composter | Farming 1 | Kelp and scraps to compost (three grades) | 1 day |
| Dryer | Farming 3 | Fruit, mushrooms and fish dried, 1.5× and keeps | 1 day |
| Seed maker | Farming 5 | Any crop back to seeds | Overnight |
| Oil press | Farming 6 | Sea truffles and seeds to oil | 6 hours |
| Pearl polisher | Fishing 6 | Pearls to polished pearls (a top gift and Collection) | 1 day |

### Ranching (decided: original sea creatures with familiar roles)

Animals live on the homestead, some on deck and some in the water under it. They can be named, have a
nature (cuddly, shy, greedy), have young, swim out on sunny days, and never die or run away; an unfed
animal only makes nothing tomorrow. A short daily touch each (pet a Puffhen, brush a Wool ray, fill
the feeder) raises hearts and product quality.

| Animal | Lives in | Gives | Familiar role |
|---|---|---|---|
| Puffhen | Shell Coop (deck) | Puff egg | Chicken |
| Golden puffhen (rare) | Shell Coop, upgraded | Cloud egg, very valuable | Rare chicken |
| Milk snail | Kelp Barn (deck, on the raft posts) | Snail milk | Cow |
| Wool ray | Ray pen (underwater) | Fluff for the loom | Sheep |
| Honey jellyfish | Jelly bell (underwater) | Sea honey | Bees |
| Truffle seal | Seal pool (underwater) | Sea truffles and pearls dug from the seabed on fair days | Truffle pig |
| Moon manatee (late) | Lagoon pen (underwater) | Sea cream | Large cow |

Oyster cages and kelp lines are underwater crops, not animals.

**Coop and yard.** Approach the Shell Coop and open one panel for the building and its attached yard.
Tap a feeder to fill it, a nest to collect a ready egg, or a Puffhen to pet it. Every resident can be
selected, with its location shown (for example, **In the yard**). An animal outside responds there.
On the raft, tapping a nearby Puffhen shows **Pet** and the character approaches it. The two entry
points show the same daily petting status and give that day's care benefit once. Opening the panel
leaves the animals where they are. The Kelp Barn follows the same pattern with its own care and
products. Roaming and visible upgrades are described in [Visible progress](building.md#visible-progress-decided-8-december-2026).

**Underwater work (0.10).** Swim to a habitat and open its own panel. A Ray Pen shows the feeder,
the Wool ray and ready fluff. Fill the feeder, brush the ray or collect the fluff. An Oyster Cage
shows empty, growing and ready cages. Select the available stock to fill an empty cage, check its
growth and harvest when ready. One dive can visit several habitats near the raft. Each panel uses
the actions appropriate to that habitat, and closing it returns the player to the same dive spot.

**Products, deeper (decided 8 December 2026):** every product has star quality from the animal's hearts
and care; at 5 hearts an animal also gives the large kind (large Puff egg, rich snail milk). Puffhens
now and then drop a puff feather (crafting, gifts). Sea honey takes the flavour of the nearest flower
(Starflower honey, Mist tulip honey) and the price with it. Sea truffles go to the oil press, sea cream
churns to butter, fluff goes to the loom for cloth that Ondo turns into clothes.

| Building | Upgrades |
|---|---|
| Shell Coop | Small (Puffhen), big, deluxe (Golden puffhen, incubator, auto-feeder) |
| Kelp Barn | Small (Milk snail), big, deluxe |
| Ray pen, seal pool, lagoon pen | Each in two or three sizes |
| Jelly bell | One per section |
| Kelp feeder | Turns the kelp lines into feed automatically (like a silo) |

Earlier numbers to start from: Shell Coop 2,400 coins, 20 driftwood, 6 scrap; Kelp Barn 3,600 coins, 30
driftwood, 10 scrap, 2 glass; Puffhen 450 coins, grown in 3 days, then a Puff egg (28 coins) a day; Milk
snail 900 coins, grown in 5 days, then snail milk (70 coins) a day; at 5 hearts large products; 1 feed a day
from free kelp lines or 12 coins at Marisol's; a coop with four hens costs about 4,200 coins and pays back in
about 20 days when the eggs become custard. The simulator tunes them.

### Tools (upgraded at the blacksmith's with cave ores, away one night)

Five tiers, as in Stardew: **basic, Copper, Iron, Silver, Gold** (the material
ladder in `building.md`). From Copper on, tools reach farther and cost less energy per use.
World tools can be **held to charge** a wider action where applicable. In the garden panel, show
the upgraded watering can's reach and apply the wider action with a tap. Each tier looks different.

| Tool | Basic | Up to Gold |
|---|---|---|
| Watering can | 1 plot | 3 plots, 5, a 3×3 square, a 5×5 square; refilled from the sea at the raft's edge |
| Boat hook (new, 0.7.1) | Pulls driftwood from a log jam, one piece a pull | More per pull, then whole jams, then wrecks for scrap (like Stardew's axe) |
| Kelp sickle (new) | Cuts one kelp line or weed | A wide sweep; harvests kelp lines and grass for feed |
| Scraper (two tiers in the game, at Tobi's until the blacksmith opens in 0.8) | Debris | Coral and wreckage on new sections, faster |
| Brush and pail | One animal at a time | Faster, more hearts |

Five tools, five tiers each, all at the blacksmith (decided 8 December 2026). Planting uses the seed
selected in the garden panel. The rod is gear from Pell's tackle shop (old
rod, reinforced, deepline; tackle is crafted: no slot, then one, then two), and the submarine drill is a
module built by Tobi (soft coral and rock, then every ore band).

### Crafting recipes (target about 80 by 1.0, decided 8 December 2026)

Recipes come from skill levels (two or three per level), friends' letters, the logbook and Ondo. The
workbench uses eligible stock from [storage aboard](#storage-aboard) and can make 1, 5 or 10 at once.

| Family | Examples |
|---|---|
| Storage | Chest, big chest, the galley icebox, seed box |
| Garden | Sprinkler in three tiers (like sprinklers), compost in three grades, scarecrow and its deluxe kind, trellis net |
| Fishing | Bait, scent bait (draws one kind of fish), magnet bait (draws treasure), tackle (spinner, steady float, treasure hook), crab trap, fish pen |
| Caves | Blast charge (small, big), Hull repair kit, flare and torpedo ammunition, sonar buoy (shows the way down) |
| Travel | Beacon flare (sail straight to a lit beacon) |
| Homestead | Paths, fences, lamps, bridges, signs |
| Rings | 16 sea-glass and metal rings: wider pick-up reach, a stronger Hull, light in the caves and more; bonuses come from material and craft |
| Food for the road | Sailor's biscuit and other field snacks |
| Machines | The processing machines (Processing, above) and the Furnace |

### Farming skill (crops and animals together)

XP per harvest is about 1 + sell price ÷ 25. Level 1 kelp compost; 2 expanded irrigation and
custard churn; 3 tide feed; 4 pickle jar; **5 choose Tiller (+10% crop prices) or Rancher (+20% animal
goods)**; 6 large sprinkler (a whole shelf) and cheese press; 8 juice press; **10 a second choice**:
Tiller splits into Preserver (+30% processed goods) or Green Hand (crops grow 10% faster), Rancher into
Coop Keeper (animals warm up faster) or Sea Shepherd (chance of double goods). **Decided:** a choice can
be changed at Beacon One with Old Pell for about 1,500 coins.

### Making farming and ranching feel like Stardew (decided 8 December 2026)

Today the garden is played through a panel (4 roof pots, 24 raft spots, 5 Spring crops, watering,
rain, withering, the sprinkler); there is no quality, compost, giant crop or pest yet, and no ranch.
What makes Stardew's farm fun, and how ours gets it:

**Farming**

1. **Physical from 0.9:** walk to the garden and see each crop on the raft. Use the interactive
   plan to care for individual plots or apply an upgraded tool to its previewed area.
2. **A layout puzzle:** sprinklers water 3×3, then 5×5; scarecrows cover a radius; trellis nets
   block the path.
3. **Three kinds of compost:** quality compost (better with shell lime), tide feed (faster growth), moss
   mulch (keeps the water).
4. **Gulls as a light threat:** without a scarecrow, now and then a gull pecks one crop; never more than
   one a day.
5. **Star quality** (normal, silver, gold, pearl) raises the price; Farming level and compost raise the
   odds.
6. **Surprises:** giant crops for three kinds, mixed seeds from forage, and crops that ripen under a full
   moon are sometimes "moonlit", a rare shimmering kind.
7. **A satisfying harvest:** crops hop into the bag with a soft pop, and the morning summary says what is
   ready ("Garden: 12 ready").

**Ranching**

8. **Mira sells ranch animals** from 0.10 (she already looks after the harbor's animals), as Marnie does.
9. **A physical routine:** visit the coop and yard or swim to a pen. Pet a nearby animal or use
   its habitat panel, which shows feeders and ready products at their visible locations.
10. **Small events:** a birth in the night (the player names the young), animals swimming out on fair
    days, the Truffle seal digging up sea truffles.
11. **Automation in steps:** the auto-feeder in deluxe buildings, a collecting net (like the
    auto-grabber), then the crab helpers' hut; the daily work starts full and grows lighter, as in
    Stardew.

### Compare the new routine in playtests

The earlier plan used direct raft taps with an optional shortcut panel and a walk up to each
animal in the coop. Keep that as a comparison in a small mock-up or a paper walkthrough.
Start from the same location with the same tools and crops. Measure time, taps, movement and
mistaps separately, including opening or closing panels. Check portrait and landscape phones
and keyboard access.

On paper, one ripe plot within reach takes one direct tap or two taps from the side view with
the new panel (open and harvest), before returning to the walk. For several reachable plots
that use the same seed, both can use one seed selection and one tap per plot, with the panel's
opening cost shared across those actions. The old row swipe may take fewer gestures on a
clear row. The panel's win to verify is seeing more of the current work at once, avoiding
wrong taps and cutting walks or searches on larger rafts.

| Scenario | What to check |
|---|---|
| Early garden: plant, water and harvest one plot | A single job may take an extra panel tap. See which flow lets a first-time player pick the right action and recognise dry, watered and ripe plots faster. |
| Expanded raft: mixed crop states and an upgraded sprinkler | Compare a morning tending the same plots. Check that the built layout and sprinkler preview are legible, that little scrolling or reselection is needed, and that the sprinkler saves work in either flow. |
| Upgraded coop: eight Puffhens, with some outside | Walk past the garden and pet one Puffhen, then find and pet an outside animal from the panel. Check that both methods share the day's status, the path is clear and taps reach the intended target. Compare finding the same animal by walking alone. |
| Dive: Wool ray and three oyster cages at different stages | Visit both habitats once. Check that a first-time player can distinguish feeding and brushing from stocking, growing and harvesting, and returns to the expected spot when a panel closes. |

After each scenario, ask which moment the player enjoyed and what they would look forward to
tomorrow. Check before-and-after views of the garden and coop on a phone, including the raft
with the panel closed. A clearer layout and fewer repeated actions are measurable. Whether the
player prefers the rhythm or wants another day needs a playtest.

### Year-one pacing targets

| Our day | What happens | Stardew equivalent |
|---|---|---|
| Spring 1 | Arrive, clear the cabin, sleep | Spring 1 |
| Spring 2 | Roof pots and the first raft plots, 10 radish seeds | Spring 1, 15 parsnips |
| Spring 5–7 | First harvest; engine patched | Spring 5 |
| Spring 6–10 | Clearing the raft; Save for the first roof sprinkler | Spring 8–13 |
| Spring 10–15 | Beacon One usually lit | |
| Spring 14 | Flower Festival, pearlberry seeds | Egg Festival |
| Spring 14–18 | Shell Coop; Farming 4, pickle jar (for a new game once 0.10 is out) | Late Spring |
| Summer | Summer crops, Kelp Barn, Farming 6 | Summer |
| Autumn | Farming 8, juice presses, second raft extension; money flows | Fall |
| Winter | Crops rest; animals, fishing, the Lantern Festival | Winter |

Daily income targets: about 150 coins in week one, 600 in week three, 1,400 in Summer, 2,600 in
Autumn; the farm's share grows from about 20% to about 60%.

### How we keep it balanced

1. **Economy simulator**: a script plays 84 days as a farmer, a fisher and a mixed player, and checks
   each milestone lands within 3 days of its target, no loop makes endless money, and no style falls far
   behind. Build it in 0.7.1 to balance the crops as they ship and re-check the 0.5.1 skill and
   friendship pacing. Extend the simulation in 0.8 when the Deep Caves add a new source of income
   (Decision log, 10 December 2026).
2. All numbers in data tables.
3. Hidden playtest tools (0.5.2).
4. The owner's playtests: "too slow" or "too easy" and the numbers get tuned.
