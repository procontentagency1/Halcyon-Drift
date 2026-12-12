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

### Land: the homestead aboard (decided 8 December 2026; the raft reshaped 12 December 2026)

Farm and ranch travel with the Kettle. Grandpa Wren left his garden raft in Tobi's care; Tobi hands
it over in year one, around week 2 or 3, half sunk at the slipway, and the player repairs it into a
field moored at the harbor (decided 12 December 2026; until then the first garden is the Kettle's
greenhouse, `building.md`, One Kettle). In chapter 3 Tobi lashes the raft to the Kettle ("now
everything Wren had sails with you"). **The Kettle is home, the raft is the farm and ranch** (Decision log, 12 December
2026): no farm animals live aboard the Kettle; her small greenhouse grows only special crops.

#### The raft (decided 12 December 2026)

The raft uses the same system as the Kettle (`docs/design/building.md`, One Kettle): a designed shape
with places of equal size, free contents that can be swapped, walked into and cared for by hand, the
panel only a helper. It is lashed at the Kettle's stern (left) and grows to the left, one section at a
time, to four or five sections. Each section has three deck places (as in the lab, `lab/raft.html`),
one waterline place along its edge, and places under water.

```
 [section 2]                 [section 1: Grandpa's]           == [ KETTLE ]
 deck:  place  place  place   deck:  place  place  place
 ~~~~~~ one waterline place ~~~~~~~~~~~~ one waterline place ~~~~~~~~~~~~
 under: place  place  place   under: place  place  place
```

**The deck (decided by the owner, 12 December 2026).** Three places of the same size per section, as
in the lab; any content fits any place and can be swapped:

| Content | What it gives |
|---|---|
| Field | A row of beds for seasonal crops, watered by walking along them |
| Coral tree | Sea peach, Lantern plum, Sea lime or Pearl fig: planted once, fruits in its season for years |
| Puffhen coop | Puff eggs |
| Goat barn | Milk (cheese and yoghurt in the galley) |
| Sea snail house | Snail slime for soap and lotion (gifts and crafts; never eaten) |
| Rabbit hutch | Wool for yarn and cloth |
| Drying rack, seat, decorations | Dried fruit and fish; comfort and looks |

- **Animals stay inside their house.** It is drawn cut away, as in the lab, so they are seen walking
  about inside; there is no yard. A house starts with **one animal and holds two after its upgrade**.
  Further upgrades make it lovelier and better (a loft, lamps, a little flag, better produce, an
  auto-feeder; the Golden puffhen only in a deluxe coop), not fuller.
- **Animals to scale:** a Puffhen about knee-high to the character (the lab's first one was far too
  big), a rabbit and a snail small, a goat about half the character's height.
- **Few, so each is personal:** animals can be named, and their nature shows in how they behave (a
  cuddly one comes to the glass, a shy one hides in the corner, a greedy one waits by the feeder). A
  goat likes to climb inside its barn; a Puffhen fluffs up when petted.
- **Grandpa's raft is the start, and it is not empty:** an overgrown field (his old beds, cleared as a
  first job) and his old Sea peach tree, which fruits again once tended. Old saves keep the garden
  they already grew. The first animal house comes later from Tobi.
- **Sections** are bought from Tobi one by one (coin plus materials, built in 1 to 2 days). A
  Glasshouse section, safe from season change, comes in year two.
- **Live, but daily:** animals move in real time when seen and crops always show their state (stage,
  wet or dry, ripe); growth and produce come overnight, as in Stardew. Nothing is punished: a dry crop
  waits, an animal not cared for only makes nothing tomorrow.
- **By hand:** hold the action and walk along a row to water; choose a seed once and walk to plant; tap
  or hold to harvest (it bounces and flies to the Bag); tap an animal and the character walks over,
  pets it and a heart rises, with a reaction of its own kind; collect eggs, fill the feeder once, hold
  to milk (never failed). A morning's round is about two minutes.

**The waterline (decided by the owner, 12 December 2026).** One place per section: a wide strip along
the raft's front edge, right at the water's surface, worked from the deck (the character kneels at the
edge; no swimming). The rest of the edge dresses itself (floats, rope, a little moss). Choose one:

| Content | What it gives | By hand |
|---|---|---|
| Salt pan | Shallow trays of sea water dry in the sun; sea salt for cheese, pickles, the smoker and cooking | Hold the action and walk along the pans to rake the salt, like watering |
| Trap line | Three traps hung from floats; each morning shrimp, small fish, a crab, now and then a small find (sea glass, driftwood). Bait is optional and improves the catch | Hold to pull the rope; the catch bounces to the Bag, like the oyster pull |
| Floating bed | Water plants (water spinach, lotus, water celery) whose roots sit in the sea, so they **never need watering**; lotus also scents soap | Plant and harvest like a field |

- Sun makes salt faster; rain only delays it, nothing is lost. Floating plants have their own seasons;
  salt is slower in Winter. Nothing is ever punished.
- One hold works the whole strip, so four or five sections stay a short round; later upgrades rake the
  salt and empty the traps into a chest on their own.
- The traps bob gently, gulls land on the floats, small fish nibble the roots, salt glints in the sun,
  and a small lantern hangs on a float at night (less motion with Reduce motion).
- **Phone checks:** the strip has its own touch band between the deck and the water, drawn above the
  reflections, and an action button appears when the character stands near it (one tap, one meaning).
  The repeated hold-to-pull (oysters, traps) is checked in the lab for monotony; the trap catch stays
  small and every item useful, so the Bag does not fill with junk. Crab is halal by MUI's fatwa; the
  owner reviews this line.

**The underwater layer (decided by the owner, 12 December 2026).** **One wide place per section**, as
wide as the section, so animals have room to swim, it reads well on a phone and looks like open sea.
The player chooses **one package**; it fills three depths on its own (top, middle, seabed), so there is
no extra choice. A daily visit is welcome: it is one place per section and the routine is the fun.

| Package | Top | Middle | Seabed | What it gives |
|---|---|---|---|---|
| Oyster garden | Oyster baskets on ropes | Small reef fish (life) | Clams | Oysters, **pearls**, shells for lime |
| Seaweed farm | Seaweed lines | Small fish | Sea grapes | Agar for puddings, **goat feed filled on its own**, compost; sea grapes for the galley |
| Fish pen | Pen floats | A school of milkfish-like fish | Sea cucumbers that keep the pen clean | Fish for the galley and smoker, sea cucumbers |
| Otter pool | Kelp the otter sleeps in | A sea otter at play (one, two after the upgrade) | A clam bed | Each morning the otter brings a **gift**: clams, a shiny pebble, now and then a pearl |
| Seagrass meadow (late) | – | A manatee grazing slowly (ours) | Seagrass | Seagrass for compost; the **neighbouring sections do better** (fatter fish, fuller traps) |

- **By hand:** reach the water by the raft's ladder; a bubble helmet goes on by itself, with no breath
  limit and no danger. Swim with the same controls as walking (left, right, up, down; slower and
  floating, arms stroking, bubbles rising); on a phone a tap on a spot may swim there by itself. The
  one big action button follows the nearest thing (one tap, one meaning).
  - **Oysters:** pull a basket up by rope from the deck (as in the lab), or tap an oyster below to open
    it; the shell opens slowly and now and then a pearl glows.
  - **Seaweed:** hold and swim along a line; strands drift loose and float to the Bag, like watering.
  - **Fish pen:** tap to scatter feed and the school swirls in; now and then harvest with a scoop (a
    sweep like the 0.7.3 sickle, never failed).
  - **Otter:** pet it and it rolls onto its back for a belly scratch; toss a shell and it dives to bring
    it back; at night it sleeps on its back wrapped in kelp.
  - **Manatee:** pet it and it nudges back; hold on and ride slowly across the pen.
- **Three ideas that make one place enough (owner, 12 December 2026):** the three depths above; a few
  **links** with the layers above, always visible and only ever a bonus (seaweed fills the goat
  feeder, an oyster garden under a trap line improves its catch, the meadow helps its neighbours),
  shown with a small sparkle when two match; and **a window from the Kettle's hold** (the underwater
  bedroom looks into the raft's pens, so the animals can be enjoyed without diving). Also welcome: daily
  surprises (more pearls at full moon, finds after a storm, young in their season) and pens that grow
  deeper and glow at night when upgraded.
- **Life:** sun rays through the water, bubbles, swaying seaweed, schools of fish turning together, a
  soft glow at night; less motion with Reduce motion. The hold's dive room also takes the player
  diving at the dive sites (0.10); the Teacup still goes to the deeper seabed and the Deep Caves
  (`docs/design/sea.md`, Under the sea).
- **To check in the lab:** swimming up and down on a phone, schools of fish against the frame budget,
  many hold actions (watering, salt, traps, seaweed) each needing its own animation and sound, and the
  manatee's size in one pen. Oysters, clams, sea cucumbers and crab are halal by MUI's fatwas; the
  owner reviews these lines.

- **Lab:** `lab/raft.html` (`lab/RAFT-NOTES.md`). Round one: the shape is kept; the Puffhen was far too
  big and the raft looked like a grid of boxes rather than a raft of logs, rope and floats.

- **Where you anchor tonight matters:** Lantern Harbor (shops and friends, no bonus), Coral Mesas (warm
  water: tropical crops and oysters grow faster), Moonglass Flats (glowing crops and moon pearls),
  Fernwick Reeds (rich mud at low tide: bigger harvests, happier animals).
- **The sea in the garden:** high tide waters the lowest row, low tide uncovers rock pools with shells
  and rare seeds, rain waters everything, the full moon speeds glowing crops, fog lifts quality.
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

### The garden panel (approved 9 December 2026; changed 11 December 2026)

**Changed by the owner on 11 December 2026:** crops are cared for by hand in the world, on the roof from
0.7.4 and on the raft from 0.9. The panel below becomes a helper (overview, Water all, seed choice);
**Arrange Garden** keeps its role. See the Roof garden spec.

**Changed again on 12 December 2026:** the raft's field has fixed, ready-made beds inside its place
(The raft, above), so Arrange Garden is not planned for now; it returns only if the owner misses
arranging plots after playing. Tend stays as the helper's overview.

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

### 0.7.1 spec · Year one complete, part 1 (approved for implementation, 10 December 2026)

The player can earn and spend a living through three growing seasons and a winter at sea. The
release connects the garden, galley and workbench to the harbor economy. All prices, growth times
and rewards below are starting values for the economy simulation and owner review.

#### Content and scope

| Target | 0.7.1 |
|---|---:|
| Outdoor crops across the year | 24 unique seeds |
| Cooking and crafting recipes | 16 and 15 total |
| Furniture | 28 total |
| People, fish and festivals | 7, 13 and 0 |

Build on the existing five home-water stops, raft and roof plots. The changes are the seasonal
garden and economy, galley experiments, more crafts and furniture, reliable sources and the boat
hook, shop and Bag changes, daily requests and the actionable star, and the simulator and item
checks. Wrecks and rock pools ship with the new route in 0.7.6. Machines, the walkable homestead,
trees, and underwater crops keep their scheduled versions. This release adds no arc or town.

#### Seasonal garden

Seed and sale values are coins. Growth and regrowth count watered nights, and the sale value is
for one normal harvest unit. Rain and the existing roof sprinkler count as watering. Corn and
wheat continue across the Summer–Autumn boundary while they are in their valid seasons.

| Season | Crop | Seed | First harvest | Regrow | Sell |
|---|---|---:|---:|---:|---:|
| Spring | Bubble radish | 15 | 4 | — | 32 |
| Spring | Kelp lettuce | 30 | 5 | — | 55 |
| Spring | Tide potato | 40 | 6 | — | 68 |
| Spring | Moonbean | 50 | 9 | 3 | 24 |
| Spring | Coral cauliflower | 70 | 11 | — | 165 |
| Spring | Pearlberry | 90 | 7 | 4 | 55 |
| Spring | Sea pea | 36 | 6 | 3 | 22 |
| Spring | Mist tulip | 24 | 5 | — | 48 |
| Summer | Sunmelon | 65 | 9 | — | 133 |
| Summer | Bramble berry | 48 | 7 | 3 | 28 |
| Summer | Glass tomato | 42 | 6 | 3 | 25 |
| Summer | Ember pepper | 46 | 7 | 3 | 29 |
| Summer + Autumn | Sea corn | 55 | 8 | 3 | 30 |
| Summer + Autumn | Sea wheat | 20 | 4 | — | 39 |
| Summer | Starflower | 30 | 6 | — | 60 |
| Summer | Lantern gourd | 58 | 8 | — | 113 |
| Autumn | Moon pumpkin | 75 | 10 | — | 158 |
| Autumn | Kelp berry | 50 | 7 | 3 | 28 |
| Autumn | Dusk grape | 55 | 8 | 3 | 31 |
| Autumn | Sweet potato | 39 | 6 | — | 75 |
| Autumn | Red beet | 28 | 5 | — | 55 |
| Autumn | Ink eggplant | 48 | 7 | 4 | 36 |
| Autumn | Pearl artichoke | 90 | 10 | — | 188 |
| Autumn | Autumn shallot | 25 | 4 | — | 50 |

- **Crop count.** The named design list contains 23 unique crops when corn
  and wheat are counted once. Add Autumn shallot to reach 24. Autumn then stocks eight Autumn
  crops plus the two carryovers. Winter is for forage and fishing. Underwater crops and a Glasshouse
  enter in later versions.
- **Rare seed access.** Until the Flower Festival ships in 0.7.5, Ondo offers
  Pearlberry on her first two Spring visits (limit two per visit, 90 coins each). Ondo offers
  Pearl artichoke on her first two Autumn visits (limit two per visit, 90 coins each). Existing
  seed barter remains available. Visit stock refreshes by voyage/day, independent of shop reopening.
- Watering costs one energy per manual plot. Keep the current potato’s 25% second crop. At harvest
  roll 10% silver and 2% gold for regular plants, with sale multipliers 1.25 and 1.5 rounded per
  unit. Keep the crop quantity by quality in a small separate ledger, with the normal quantity
  already in inventory. Selling permits selection by quality. Recipes and requests consume normal
  units first, then silver, then gold, all shown before committing. A seed stores no quality.
  Farming skill bonuses, giants, and perennial crop systems follow their later upgrade specs.
- Calendar hints count the remaining watering nights, warn once three days before the change,
  and flag seeds that cannot ripen in time. An out-of-season standing plant becomes one Compost
  once at rollover. Already harvested items and bagged seeds persist. Apply one Compost to an
  empty plot for a one-night head start on the next seed, with a two-night minimum first harvest.
  Clear the applied flag when used. Manual watering, wither, collection, and the morning summary
  follow the same plot rules on the roof and raft. Marisol’s Winter seed tab shows stored seed
  counts and the next growing season. Keep Corn and Wheat listings only in their valid seasons.

#### Galley, workbench and material uses

Keep the four current recipes and their unlocks. Each new recipe row consumes one of the two
listed crops and the binder, and yields one named dish. Numbers are energy restored and sell value.

| Dish | Choose one crop | Binder | Energy | Sell |
|---|---|---|---:|---:|
| Spring slaw | Radish / Kelp lettuce | Kelp | 26 | 34 |
| Deckhand’s stew | Tide potato / Moonbean | Raw fillet | 44 | 44 |
| Garden fritter | Coral cauliflower / Sea pea | Kelp | 38 | 42 |
| Pearl tea | Pearlberry / Mist tulip | Kelp | 28 | 40 |
| Sunmelon cup | Sunmelon / Bramble berry | Kelp | 32 | 48 |
| Ember skillet | Glass tomato / Ember pepper | Raw fillet | 46 | 48 |
| Griddle cake | Sea corn / Sea wheat | Kelp | 34 | 44 |
| Lantern broth | Starflower / Lantern gourd | Kelp | 41 | 55 |
| Moon roast | Moon pumpkin / Kelp berry | Raw fillet | 48 | 51 |
| Dockside bake | Dusk grape / Sweet potato | Kelp | 45 | 57 |
| Autumn skillet | Red beet / Ink eggplant | Raw fillet | 42 | 48 |
| Shallot soup | Pearl artichoke / Autumn shallot | Kelp | 43 | 54 |

In the repaired galley, experiment with one crop and one unit of an eligible binder. Preview inputs
and then confirm. A matching combination adds the recipe identifier to learned recipes and cooks
one dish. An unmatched combination consumes both ingredients and yields one usable Plain dish
(18 energy, sells for 8). Plain dish is an experiment result. Keep existing
recipes accessible and expose one repeatable seasonal recipe at a time in the galley’s hint text so
players can start experimenting without losing access to known dishes. Repeat cooking uses the
ready/missing pattern and the same stock count as the Bag. Use harvest quality only for sell prices
in this release.

Ten new craft recipes add nine furniture entries and the first tackle. Marisol sells the tenth
furniture entry. Inputs are per craft and every craft yields one unit.

| Craft or shop item | Type | Inputs or cost | Comfort or effect |
|---|---|---|---|
| Harbor stool | Small | 4 driftwood + 1 scrap | 2 |
| Shell wind chime | Wall | 3 shells + 1 driftwood | 2 |
| Pressed tulip frame | Wall | 1 Mist tulip + 2 driftwood | 2 |
| Tidecloth mat | Rug | 3 kelp + 2 sea moss | 2 |
| Shallows planter | Plant | 2 driftwood + 1 Compost | 2 |
| Corn-braid basket | Small | 1 Sea corn + 2 kelp | 2 |
| Glass buoy lamp | Small | 2 sea glass + 2 scrap | 3, lights at night |
| Starflower jar | Plant | 1 Starflower + 1 sea glass | 2 |
| Deck lantern | Wall | 1 Lantern gourd + 2 fish scales | 3, lights at night |
| Steady float | Tackle | 2 driftwood + 1 scrap + 1 shell | 10% less tension gain while reeling |
| Tidal cushion | Small, Marisol | 160 coins | 2 |

For the first item-web check, validate real lookup paths in the released catalog for sales, liked
gifts, recipe inputs, restoration and upgrade inputs, supplies, and daily requests. Crops have
sales, an eligible gift recipient, and a reachable galley recipe. Each cooked meal can be sold,
given to at least one friend, and requested. Cover the remaining inventory ingredients by adding
sensible real lookup entries where their current uses fall short. For example, sea moss goes in
the mat and is a gift and sale. For guano, propose a Compost conversion of 2 guano and 1 kelp into
1 Compost via a repeatable garden action, plus its existing sale and a rotating supply request.
Compost has plot application, planter crafting, and a supply request. Maintain a dated report of
later-volume uses separately. **Item-web scope:** equipped gear, seed packets, and placed furnishings
keep their dedicated ownership and equip/plant/place actions. Do not count those objects as raw
ingredients or fabricate uses to reach the inventory target. Check the exceptional existing goods
against the real catalog and list any genuine shortfall before shipping.

#### Sources, shops and requests

| Source | Proposed rule |
|---|---|
| Two Shallows log jams | x = 715 and 1,350; boat hook, up to 3 driftwood per jam, renew after 3 dawns |
| Two Shallows kelp beds | x = 1,040 and 1,680; basic sickle, up to 3 kelp per bed, renew after 2 dawns |
| Kettle hull barnacles | Existing scraper, one shell per barnacle, existing upkeep renewal |
| Storm wash-up | On the first morning after storm/rain, add 3 driftwood at x = 760 once per day |
| Scrap and sea glass | Current floating finds, bottles and existing rewards. Wreck and rock-pool collection enters in 0.7.6 |

Use the existing encounter collision and action conventions. A jam and a bed are reachable on day
one after uncovering the Kettle. Learn the basic hook and sickle via Tobi’s existing restoration
UI after clearing the first debris, at no coin cost, with first-use tips when those nodes appear.
Harvesting a node takes one energy per unit. Show availability and use the existing secondary
action when Cast and a harvest action coincide. Use fixed nodes with a proposed interaction radius of 85 world units, tested against the
dock, Ondo and goal targets. Reuse the current rain state for the initial storm wash-up rule. The simulator checks that source renewal
and fallback costs still leave a viable early repair path.

Marisol sells eligible seasonal seeds, fuel, bait, simple food and the current fallback basics
(driftwood 12, kelp 9, scrap 30). Keep current food and fuel prices and the 5-for-25 bait pack
as the first simulation baseline. Shells stay findable. Keep sea glass out of the shop for this
release, as agreed for 0.6.2; dense stock and the permanent glass supplier are later. “Buy what's
missing” shows and charges the same totals in the shop, recipe and upgrade panels and checks the
full purchase before spending anything.

Move Reinforced rod (800 coins) and Deepline rod (2,400 coins and 4 glass) from Tobi to Pell.
The starter rod and already-owned upgrades remain usable. Pell teaches the Steady float recipe
on the first tackle-shop visit. The old rod has no slots; Reinforced has one; Deepline has two,
with only one Steady float equipped at a time. A second craft of the same tackle is inventory
stock. Keep pole depth and power, common-fish handling and Relaxed fishing behavior. A shaped icon
and a text label name the slot and equipped tackle.

Daily requests use a board entry in the existing harbor panel, with an equivalent Log shortcut.
Roll one deterministic offer per day from fish, crop, meal, craft, or parcel. A parcel uses the
board’s inventory-free delivery state and a reachable recipient. Accept or pass. Up to two accepted
requests remain open, with voluntary cancellation, and unaccepted offers rotate the next morning.
Choose only available seasons, known recipes, reachable recipients, and materials the voyage has
unlocked. Offer 1–3 common fish, 1–2 crops, one meal, craft or existing material-supply substitution
in its category, or one parcel. Give a parcel 35 coins, and items approximately 1.6 times normal
sale value plus 20, rounded to a whole coin. Keep equivalent rewards when migrating accepted fish
requests. Check stock and resolve one delivery plus payout atomically. Mark where to go on the
chart. If a goal awaits transport, a repair, or morning, keep its progress in the Log and show a
reachable next action on the HUD. Give priority to opening goals, available Beacon One work, accepted
requests, and actionable restoration. The star can clear when none is ready. The full Journal with
player tracking remains on its own roadmap row.

#### Interface, save and verification

- **Tap and keyboard.** Reuse garden, Bag, galley, workbench, harbor and Beacon panels. Garden shows
  the available seasonal seeds, growth days, and ready actions first. The Bag groups Fish, Crops &
  Seeds, Materials, and Meals & Gear. Preserve the active group and scroll while buying, eating and
  selling. Each experiment, harvest, equip/unequip, and request can be reached by Tab and activated
  with Enter or Space. Keep action-button priorities, porthole/map shortcuts and reduced motion.
  Use text icons with labels, existing sheet colors and touch targets. Test 390×844, 360×640 and
  844×390, plus desktop and the 560×283 in-app landscape. The garden keeps direct tap access.
- **Save.** Keep existing crop IDs, quantities, plot flags and voyage keys. Default old crop quality
  to normal and clamp the quality ledger to the matching total. Default Compost treatment, source
  cooldowns and wash-up, seasonal visit stock, learned recipes and equipped tackle to empty or zero
  as appropriate. Migrate the legacy single fish request without duplicating payouts. An incomplete
  legacy request for today becomes an accepted fish request and retains progress; completed
  requests retain their history and cannot be paid again. Test all three voyages, HD1 export/import
  in both relevant schemas, invalid item IDs and ranges, day/season rollover, and repeated taps.
- **Sound, tutorial and visible change.** Keep each current location’s music. Reuse the soft
  harvest pop and add a brief wood sound for log work and a soft chime on recipe discovery. Add one
  contextual tip each for seasonal seeds, sources, experimenting, tackle and the board, using
  in-game English and the existing resettable tip flags. Show clean wooden beds on the raft and
  roof, seasonal crop silhouettes, and visible Shallows harvest nodes. Capture before and after
  on a phone and check the canvas budget. The owner checks sound and controls on a physical phone.

#### Build checkpoints

1. **Economy model and garden.** Add deterministic shared data and an 84-day runner for farmer,
   fisher, and mixed play on equal starting conditions. Record daily earnings, fuel and seed burn,
   days to first harvest, engine patch, sprinkler and Beacon One, and winter income. Calibrate
   against the pacing targets for shipped milestones, with a three-day tolerance. Run repeatable
   seeds across all three play styles. Compare repeatable buy/sell and conversion cycles, safe
   starting cash, request pay, and seasonal income. Keep historical 0.5.1 friendship and skill
   checks and the 0.6.3.3 running costs, including the free fuel top-ups in week one.
   Cover crop growth, dry and sprinkler nights, rollover,
   Winter UI, two-season plants, compost and quality.
2. **Cooking, crafting and sources.** Add the recipes, furniture, harvest nodes and tool actions.
   Test matching and fallback experiments, exact debits and one output, crafted placement, renewals,
   costs, and the item web. Audit any net gain from bought inputs before tuning prices.
3. **Bag, shops and tasks.** Move the rod, wire tackle and request states, and update the star.
   Test keyboard and touch, checkout and equip validation, failed payments, all five types of
   requests, reload and save transfer. Document the 23-to-24 crop reconciliation, temporary
   Pearlberry source, and item-web scope after owner review.
4. **Release check.** Run the full browser and performance suites and record simulated milestone
   dates and all content counts. Review before/after phone screenshots, the 0.6.3 phone feedback if
   available, and the owner’s approval before the public release.

### Hands-on gathering spec (0.7.3, approved by the owner on 11 December 2026)

The owner found gathering too easy and flat: today a source is "stop nearby, press the button, +1"
(`YEAR_SOURCES`, `gatherYearSource` in `js/03e-year-one.js`). The owner chose the middle option of
three (11 December 2026, Decision log): **keep every existing material, tool, recipe, price and
save; make each piece come from a short played action; add one new basic material, coral stone,
and one small islet to walk and gather on.** Nothing is removed. Sea moss, guano and fish scales
stay as they are.

**Version number:** 0.7.3 (owner, 11 December 2026). Festivals and the rest of the year-one writing
moved back (now 0.7.5, after the roof garden). The saved festival checkpoint (`work/0.7.3-festivals`) is not affected either way.

#### The materials, one tool and one place each

The same clarity as Stardew: a player can tell at a glance where a material comes from and what
takes it.

| Material | Where | Tool and action | Main uses | How common |
|---|---|---|---|---|
| Driftwood | Log jams at sea, snags on the islet, storm wash-up | Boat hook: hold and release to pull | Repairs, crafting, furniture, the Furnace's fuel (0.8) | Plenty |
| Kelp | Kelp beds at sea | Sickle: a sweep per tap | Cooking, rugs, rope-like recipes | Plenty, renews fast |
| **Coral stone (new)** | Coral boulders on the islet | Scraper: chip until it splits | Two new crafts now; the Furnace (0.8), raft paving (0.9) | Steady, one place only |
| Shells | Islet sand, barnacles on the hull, tide pool | Hand, scraper | Gifts, decoration | Easy, a stroll |
| Scrap metal | Floating finds, a lucky hook pull, the tide pool; wrecks in 0.7.6 | Hook, hand | Engine, sprinkler, upgrades | Scarce early: the material to plan around |
| Sea glass | Glints on the islet sand (more after rain), a split boulder | Hand, scraper | Lamps, tank, Deepline rod | Rare and shiny |

No new tool and no new upgrade track: the hook, sickle and scraper already exist, and the Copper and
Brass scrapers (`UPG.scraper`) also work on coral boulders (one more stone; one tap chips twice).

#### The played actions (every action also works by keyboard and is never failed)

Each action takes two to four seconds. One energy is still spent per piece gathered (as now); a
slip or a miss spends nothing and can be retried at once.

1. **Hook pull** (log jams at sea and snags on the islet). Hold the big action button (or its key):
   the hook flies out, and a tension arc fills over about 1.2 seconds. Release in the green band
   (about 60% of the arc) and a piece swings onto the deck. Release in the small gold centre (about
   15%) for a **clean pull**: a 25% chance of a second piece, or of a tangled extra (shell 60%,
   scrap 30%, sea glass 10%). Holding past the end lets the line slip: no energy, no item, try
   again. With **Relaxed fishing** on (`SETS.relaxed`) the whole arc counts as green. An islet snag
   takes three pulls, shakes on each and topples on the third, dropping 3 or 4 driftwood.
2. **Sickle sweep** (kelp beds). Each tap is one sweep and always cuts one kelp; the strands sway,
   and a tap near the top of the sway is a **clean cut** (a sparkle, and a 20% chance of a shell
   caught in the kelp).
3. **Scraper chip** (coral boulders). Each tap chips; cracks grow on the first and second tap, and the
   third splits the boulder: 2 coral stone bounce out, and 15% of the time a piece of sea glass. The
   Copper scraper adds one stone; the Brass scraper chips twice per tap.
4. **Picking up** (shells and glints on the sand). Walk over or tap: the item hops into the Bag.
5. **The tide pool** (one per islet). Once a day, tap to turn a stone: a small find from a short table
   (a shell, a crab that scuttles away with a line, now and then scrap or sea glass).

**The reward each time:** the item flies to the Bag icon with "+N" and the Bag gives a small pulse
(with Reduce motion: a fade and no flight). The day summary adds one line, for example "Gathered
today: 9 driftwood · 4 coral stone · 1 sea glass". Sounds: hook whirr and line creak, a wooden
thunk, a kelp swish, a stone crack, a glass chime.

#### Gullrest Islet (the one big system)

A small islet west of the harbor at about x = 100, between Lantern Harbor (470) and the Breakwater
(−260), reachable from day one before the engine is fixed (moved from x = 1,200 with the owner, 11
December 2026). The route from the harbor to Beacon One already holds the log jams, kelp beds and
wash-up, so the islet gives the empty west side a purpose: **west is stone** (the islet now, the
Breakwater's forge and the Deep Caves in 0.8), **east is wood, kelp and the beacon**. It is a short,
cheap trip from the harbor, and a deliberate detour, not on the way to Beacon One. It becomes a sixth home-water stop on
the ring bar and the chart. Anchor nearby and **Wade ashore** (through `actions()`); the Kettle button
takes the player back aboard, as on the promenade, and the Kettle is not drawn offshore (the owner's
rule for the promenade).

- About three screens wide, walked with the promenade's movement, camera, tap-to-walk and lever.
- Three driftwood snags (renew one at a time, after 3 dawns), four coral boulders (renew after 4
  dawns), three to five shell glints a day plus a 30% chance of a sea-glass glint (one more after
  rain or a storm), and one tide pool.
- Art in the promenade's style: pale sand, a few wind-bent shrubs, a rock arch, gulls, tide lines,
  driftwood bleached silver, pink and coral boulders. Morning, day, dusk and night palettes and the
  film grain. Cached sprites; the snag and boulder states are part of their sprite versions.
- Its own calm music mood in `SONGS` and an ambience of surf on sand and gulls.
- Seen from the sea in the far layer, so it is something on the horizon from the harbor.

#### Coral stone uses in this version

| What | Recipe | Notes |
|---|---|---|
| Coral planter (furniture, plant slot, comfort 3) | 4 coral stone, 1 kelp | Crafted at the workbench |
| Stone lantern (furniture, small slot, comfort 3, light) | 3 coral stone, 1 sea glass | Crafted at the workbench |
| Marisol's fallback stock | 10 coins each | Like the other basics |
| Daily requests | 3 to 5 coral stone | Only once the islet has been visited |
| Sell price | 3 coins | Low on purpose: it is worth more used |

No existing cost changes. Later versions give it weight: the Furnace (0.8) and raft paving and
garden beds (0.9).

#### Interface, save and verification

- **Saved fields:** `S.islet` = `{ seen, snags: {id: {day, left}}, rocks: {id: {day, left}},
  glints: {day, taken: []}, pool }`; coral stone lives in `S.items` like the others. Old saves get
  the defaults from `newState()`; `readSaveCode()` validates `S.islet`. Add cases to
  `tests/02-save-migration.test.js` and `tests/10-save-transfer.test.js`.
- **Tutorial:** one-time tips for the first hook pull, the first boulder and the first visit
  (`tips()`); the objective points to the islet once after the hook is learned.
- **Phone and PC:** every target has a generous hit radius on a phone in portrait and landscape; the
  big button never swaps to Board (the Kettle button stays put, as in 0.7.2.3).
- **Economy:** `npm run sim:economy` before and after. Gathering counts per day stay about the same,
  so milestone days (first harvest, engine, sprinkler, Beacon One) should move by no more than one
  day; coral stone is required by no existing milestone.
- **Content targets:** crafting 15 → 17, furniture +2; people, fish and festivals unchanged.
- **Tests:** a new `tests/27-gathering.test.js`: hold and release in each band, the slip spends
  nothing, Relaxed, clean-cut extras, three chips split a boulder, scraper upgrades, renewals by
  dawn, islet entry and exit by tap and keyboard, phone sizes, reload, Reduce motion, the day
  summary line. A performance case for the islet scene (budget 2,400).

#### Build checkpoints

1. **Played actions at the existing sea sources**, the Bag flight and the day's gathering line.
2. **Coral stone**, the two crafts, requests, fallback stock, saved fields and migration.
3. **Gullrest Islet**: place, walking, snags, boulders, glints, tide pool, art, music and tips.
4. **Release check**: full suite, performance, economy simulator, before and after phone screenshots,
   and the owner's go.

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

### Artisan goods: the raft gives, the Kettle makes (decided 12 December 2026)

What Stardew's best animals give is not the egg but what the egg becomes. Ours goes one step further
with the One Kettle: **the raft grows the ingredients, the Kettle's rooms are the workshops.** Machines
stand in rooms and are seen working through the cut-away walls (steam from the churn, the spinning
wheel turning, cheeses ripening on a shelf), so a well-run homestead also makes a livelier home. Each
machine is a cached picture with only its small moving part drawn live.

| Machine | Where | Unlocks at | Makes | Time |
|---|---|---|---|---|
| Churn | Galley | Farming 2 | Egg to custard (about 3×); milk to yoghurt or butter | 3 hours |
| Preserves jar | Preserving room (hold) | Farming 4 | Fruit to jam, vegetables to pickles (2× + 30) | 2.5 days |
| Cheese press | Preserving room (hold) | Farming 6 | Milk to cheese (about 1.9×); a cheese left on the shelf gains a star over the days | 3 hours, then ripens |
| Juice press | Preserving room (hold) | Farming 8 | Fruit juice 3×, vegetable juice 2.25× (no alcohol) | 4 to 6 days |
| Drying rack | A raft deck place | Farming 3 | Fruit and fish dried, 1.5× and keeps | 1 day |
| Smoker | The stern deck | Fishing 3 | Fish at 2× | Overnight |
| Soap pot | Workshop | Farming 4 | Snail slime with oil or goat milk, scented with a flower or herb: soap or lotion, named by its scent (Starflower soap, Sea lime lotion) | 6 hours |
| Spinning wheel | Workshop | Farming 5 | Rabbit wool to yarn | 2 hours |
| Loom | Workshop | Farming 7 | Yarn to cloth; add a dye crop (red beet, and others named in 0.10) for coloured cloth | 4 hours |
| Oil press | Galley | Farming 6 | Seeds to oil (for cooking and the soap pot) | 6 hours |
| Seed maker | Workshop | Farming 5 | Any crop back to seeds | Overnight |
| Pearl polisher | Workshop | Fishing 6 | Pearls to polished pearls (a top gift and Collection) | 1 day |
| Composter | A raft deck place | Farming 1 | Kelp and scraps to compost (three grades) | 1 day |

**What the animals' goods become:**

| Animal | Raw | Artisan goods and uses |
|---|---|---|
| Puffhen | Egg, now and then a feather | Custard and baking in the galley; feathers for cushions and pillows (furniture) |
| Goat | Milk | Yoghurt, butter, cheese that ripens in the hold; goat-milk soap |
| Sea snail | Slime | Soap and lotion, scented from the garden |
| Rabbit | Wool | Yarn, then cloth: coloured with dye crops, tailored by Ondo into clothes, sewn into cushions and rugs |

**Rules**
1. **At most two steps** (wool to yarn to cloth); most goods take one.
2. **Machines work on their own:** put the input in, take the result out. Nothing spoils, nothing is
   lost, nothing waits on the player.
3. **Your garden flavours your goods:** the scent of soap and lotion, the colour of cloth and the fruit
   of a jam come from what the player grew, and give the product its name.
4. **Recipes across animals:** some of the best goods need two kinds of animal (goat-milk lotion needs
   goat milk and snail slime), which gives a reason to keep several.
5. **Quality runs down the chain:** a loved animal gives better raw goods, better raw goods make better
   artisan goods, and cheese gains stars while it ripens in the hold. Patience is rewarded, never
   required.
6. **Uses everywhere:** gifts (lotion for Marisol), daily requests, festival contests (the best cheese,
   the finest cloth), Ondo's tailoring, furniture, and selling (processed goods sell for more).
7. **Room is the limit:** a room holds a few machines (the number is set in the 0.9 and 0.10 specs), so
   choosing which rooms to build is part of the plan, but it must never feel cramped.

From the waterline (12 December 2026): **sea salt** goes into cheese, pickles, the smoker and cooking,
so it feeds most of the table above; **lotus** is one of the soap pot's scents; shrimp and small fish
from the traps go to the galley and the smoker. From under water: **seaweed** becomes agar in the galley
(puddings) and fills the goat feeder; **pearls** go to the pearl polisher; **shells** to lime for
crafting; fish and sea cucumbers to the galley and smoker; seagrass to the composter. Honey has no
source for now (the Honey jellyfish was dropped); bees on the raft's flowers can be added later if the
owner wants them.

### Ranching (decided: original sea creatures with familiar roles)

Animals live on the homestead, some on deck and some in the water under it. They can be named, have a
nature (cuddly, shy, greedy), have young, swim out on sunny days, and never die or run away; an unfed
animal only makes nothing tomorrow. A short daily touch each (pet a Puffhen, scratch the otter's
belly, fill the feeder) raises hearts and product quality.

| Animal | Lives in | Gives | Familiar role |
|---|---|---|---|
| Puffhen | Shell Coop (deck) | Puff egg | Chicken |
| Golden puffhen (rare) | Shell Coop, upgraded | Cloud egg, very valuable | Rare chicken |
| Goat | Goat barn (deck) | Milk | Cow (replaces the Milk snail, 12 December 2026) |
| Sea snail | Sea snail house (deck) | Snail slime for soap and lotion | (new, 12 December 2026) |
| Rabbit | Rabbit hutch (deck) | Wool | Sheep (new, 12 December 2026) |
| Sea otter | Otter pool (underwater) | A morning gift: clams, shiny pebbles, now and then a pearl | (new, 12 December 2026) |
| Manatee (late) | Seagrass meadow (underwater) | Seagrass; helps the neighbouring sections | (12 December 2026) |

**12 December 2026:** every animal now gives something that makes sense for it. The Wool ray, Truffle
seal and Honey jellyfish were dropped (their products copied land animals); the Moon manatee became a
meadow's grazer. Oysters, seaweed, the fish pen and sea cucumbers are underwater farming, not animals
(The raft, The underwater layer).

**Animal houses (no yards since 12 December 2026).** Tap a Puffhen in its cut-away coop and the
character walks over and pets it; tap the feeder to fill it, the nest to collect a ready egg. The
optional panel shows the same daily care state and gives that day's care benefit once. The goat barn
(hold to milk), the sea snail house (collect slime) and the rabbit hutch (brush, collect wool) follow
the same pattern. Roaming and visible upgrades are described in [Visible progress](building.md#visible-progress-decided-8-december-2026).

**Underwater work (0.10).** Swim to a pen and care for it by hand (The raft, The underwater layer);
each pen also has an optional panel showing its state, and closing it returns the player to the same
spot. One dive can visit several pens.

**Products, deeper (decided 8 December 2026; updated 12 December 2026):** every product has star
quality from the animal's hearts and care; at 5 hearts an animal also gives the large kind (large Puff
egg, rich milk, fine wool). What each becomes is in Artisan goods, above. A honey whose flavour follows
the nearest flower stays an idea for bees, if the owner adds them later.

| Building | Upgrades |
|---|---|
| Shell Coop | Small (Puffhen), big, deluxe (Golden puffhen, incubator, auto-feeder) |
| Goat barn, sea snail house, rabbit hutch | One animal, then two, then deluxe |
| Otter pool, seagrass meadow | One animal, then two, then deluxe (deeper, glowing at night) |
| Oyster garden, seaweed farm, fish pen | Two or three sizes: more baskets, lines or fish |

Earlier numbers to start from (before houses held one or two animals; the 0.10 spec and the simulator
retune them): Shell Coop 2,400 coins, 20 driftwood, 6 scrap; a barn 3,600 coins, 30 driftwood, 10
scrap, 2 glass; Puffhen 450 coins, grown in 3 days, then a Puff egg (28 coins) a day; a goat 900 coins,
grown in 5 days, then milk (70 coins) a day; at 5 hearts large products; 1 feed a day from free kelp
lines or 12 coins at Marisol's.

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
| Machines | The processing machines (Artisan goods, above) and the Furnace |

### Farming skill (crops and animals together)

XP per harvest is about 1 + sell price ÷ 25. Level 1 kelp compost; 2 expanded irrigation and
churn; 3 tide feed and drying rack; 4 preserves jar and soap pot; **5 choose Tiller (+10% crop prices) or Rancher (+20% animal
goods)**; 6 large sprinkler (a whole shelf), cheese press and oil press; 7 loom; 8 juice press; **10 a second choice**:
Tiller splits into Preserver (+30% processed goods) or Green Hand (crops grow 10% faster), Rancher into
Coop Keeper (animals warm up faster) or Sea Shepherd (chance of double goods). **Decided:** a choice can
be changed at Beacon One with Old Pell for about 1,500 coins.

### Making farming and ranching feel like Stardew (decided 8 December 2026)

Today the garden is played through a panel (4 roof pots, 24 raft spots, 5 Spring crops, watering,
rain, withering, the sprinkler); there is no quality, compost, giant crop or pest yet, and no ranch.
What makes Stardew's farm fun, and how ours gets it:

**Farming**

1. **Physical, on the raft from 0.9** (and in the Kettle's small greenhouse): walk to a plant and care
   for it by hand; the panel is a helper (overview, Water all). See The raft, above.
2. **Choices instead of a layout puzzle** (changed 12 December 2026): what fills each place (field,
   orchard, coop, barn, pen), the crops in the field, and tools that save time (sprinklers, the rain
   barrel). Water flowing down and scarecrows return where the 0.9 spec finds room for them.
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
9. **A physical routine:** visit the animal houses on deck or go down to a pen. Pet a nearby animal or use
   its habitat panel, which shows feeders and ready products at their visible locations.
10. **Small events:** a birth in the night (the player names the young), animals swimming out on fair
    days, the otter's morning gift.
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
| Dive: an otter pool and an oyster garden at different stages | Visit both pens once. Check that a first-time player can tell petting and the otter's gift from opening oysters, and returns to the expected spot when a panel closes. |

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
| Spring 14–18 | Shell Coop; Farming 4, preserves jar (for a new game once 0.10 is out) | Late Spring |
| Summer | Summer crops, the goat barn, Farming 6 | Summer |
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
