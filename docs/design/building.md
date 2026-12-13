# Halcyon Drift design: Building and upgrading

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
Who makes what, the material ladder, the Build catalogue, boat upkeep, ship building, visible progress, rooms and decor. The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

## Upgrading and building: who makes what

The same clarity as Stardew, in our own way. One person per kind of job, one ladder of materials, rules
the player can predict.

**Four places to upgrade, no more (decided 8 December 2026).** Stardew has about five (Clint, Robin,
Pierre, Willy, crafting) and the player always knows where to go. An earlier plan here had about ten
overlapping tracks (fittings and engines on the same metal, sonar in three places, hull plating beside
both), so they are folded into four:

| Where | Makes | Like |
|---|---|---|
| **Tobi**, shipwright (the job board) | Everything built: the Kettle's floors and rooms, the **Refits**, raft sections, coops and pens, the Teacup and its modules | Robin |
| **The blacksmith** (a new resident at the breakwater, by the harbor; their character sheet is written in the 0.8 spec) | Tools and weapons, five tiers each | Clint |
| **Shops**, three tiers each | Gear: the rod and line (Pell's tackle shop at Beacon One), the lamp and bag space (Ondo), the sonar (Hush Atoll) | Pierre, Willy |

**One rule tells them apart:** what is fixed to the Kettle (engine, hull, fish hold, rooms) is Tobi's;
what you carry in your hands (tools, rod, lamp, bag, sonar, weapons) comes from a shop or the
blacksmith. The rod is at Tobi's in the game today; it moves to Pell's tackle shop (decided 10 December 2026; earlier Marisol) with a line from Tobi ("Pell
sells rods now: he knows fish better than I do"). The fish hold stays with Tobi.

**Gear in year one** (so there is always something to save for before the caves): the bag and the rod's
move to Pell's tackle shop with the first tackle in 0.7.1 (the rod's three tiers are in the game), the lamp for night fishing in 0.7.5, the sonar in 0.7.6 when Hush Atoll opens.
Tools and Refits start in 0.8 with the caves' metals.
| **You**, at the workbench | Small things from recipes: chests, processing machines, the Furnace, sprinklers, scarecrows, rings, bait, furniture | Crafting |

**A Refit per metal.** Each metal of the ladder brings one Refit of the Kettle at Tobi's: a new engine
(the engine ladder in `docs/design/sea.md`), a tougher hull (less wear, so upkeep is lighter), a new
look outside and inside (Visible progress, below) and one small gain. One big, exciting job instead of
three small ones: the Kettle is faster, stronger and lovelier in the same morning, which is the moment
players remember. The Sputter and Tidal engines stay as they are in the game; the four Refits are the
other four engines.

**At most one new upgrade track per version**, so the player is never swamped; each spec says which. A
new Refit or a new tier on a track the player already knows does not count as a new track.

**The Furnace** (crafted at the workbench in 0.8, in the workshop, not one of the machine slots): smelts
scrap into scrap bars and cave ore into metal bars, burning driftwood, so the player smelts aboard
instead of sailing to the blacksmith (like Stardew's furnace). The blacksmith still smelts for a fee.

The greenhouse wicks keep Tobi's first watering job. Later field sprinklers are crafted.

**One ladder of materials** for tools, weapons, submarine modules, big chests and deluxe buildings:

| Tier | Material | From | Name on tools and weapons |
|---|---|---|---|
| Basic | Driftwood, scrap, glass, kelp, shells, coral stone (proposed, hands-on gathering spec) | The sea, the harbor and Gullrest Islet | Plain |
| 1 | Copper | Deep Caves floors 1–10 (0.8) | Copper |
| 2 | Iron | Floors 11–20 (0.10) | Iron |
| 3 | Silver | Floors 21–30 (Saltmarrow, 0.12) | Silver |
| 4 | Gold | Bosses and the Tidefolk | Gold |

No other currencies: coins, the basic materials, the four tiers, and song-shards for the beacons only.

**What unlocks what:** big builds and raft sections by **story chapter**; tool and weapon tiers by
**cave depth** (their material); machine and small-item recipes by **skill level**; discounts, special
goods and keepsakes by **hearts**.

**The flow**

1. **Tobi's job board**, one menu for the Kettle, the homestead and the submarine (it replaces the
   separate restoration list over time). Each job shows coin, materials, days, and why it is locked.
   One job at a time; done in 1 or 2 nights. Choose where a building goes on the raft; move it later
   for free; upgrade it in place. One job is marked **suggested**, and the ★ goal can point to it.
2. **Tool upgrades** at the blacksmith take one night, and the tool is away meanwhile, as in Stardew
   (a rainy day is the right day for the watering can). A choice to plan, never a penalty.
3. **Crafting** at the workbench, from all chests aboard.
4. **Every upgrade shows** in the world: the watering can changes colour by tier, deluxe coops look
   richer, the Kettle gets prettier (Visible progress, below).
5. **Slots stay few:** 4 submarine modules, 2 rings; processing machines stand in the Kettle's rooms,
   a few per room (`homestead.md`, Artisan goods; the Furnace is extra).

Moving the existing 0.4 restoration jobs, the Pet Corner and the watering aid onto the job board needs a
careful save migration and a test.

### Tracking an upgrade

Offer **Track goal** on a tool upgrade, job, known recipe or visible skill milestone. It creates a
personal goal in the [Journal](../DESIGN.md#missions-and-motivation), showing the unlock condition,
materials on hand and missing, and where to take the next step. Use the intended action's rules to
count eligible stock in the Bag and aboard. Show which materials are ready to use and which the
player needs to bring along for a hand-in ashore. Stock changes update the counts. Tracking leaves
materials available for other uses. Only confirming the craft, order or hand-in spends them.

**Paper walkthrough: a crafted sprinkler.** The player opens a known sprinkler recipe at the
workbench and chooses Track goal. The Journal shows the materials in the Bag and eligible chests,
what is missing, and a source for each missing material. After gathering the rest, the player
returns to the workbench and confirms the craft. They place the sprinkler in the garden and can see
its effect when it waters the plots. This path works the same after a reload.

## Build catalogue (decided 8 December 2026)

Every building, every tier, what it adds, what it costs and when it opens, in one place, like Robin's
shop in Stardew; in the game it is **Tobi's job board** (one job at a time, Upgrading and building).
Costs are **starting numbers** scaled from Stardew's (about 0.6×); the economy simulator (0.7.1) sets the
real ones. "Bars" are scrap bars (smelted scrap) or the cave metals of the material ladder.

**The Kettle.** See the [0.7.4 catalogue](#tobis-catalogue-and-growth) for every repair,
price, gate and duration. The greenhouse travels from day one. Tobi dries the hold and adds
a bow or stern in either order. Each extension includes its first room. Changing a layout or
paint is free. [Rooms and later boundaries](#rooms-and-later-boundaries) covers the Refits,
machine locations and loft. The year-two glasshouse belongs on the raft.

**The homestead:**

| Build | Tiers and what they add | Cost (start) | Days | Opens |
|---|---|---|---|---|
| Grandpa's raft | One section: an overgrown field, his old Sea peach tree and a torn net (`homestead.md`, The raft); handed over by Tobi in year one and repaired as a field at the harbor, lashed to the Kettle in 0.9 | Free | 0 | Year one (placed by the 0.7.4 spec); lashed in 0.9 |
| Raft section | Three deck places of equal size, with waterline and underwater places below (`homestead.md`, The raft); 4 or 5 sections at most | 5,000, then 10,000, then 20,000 coins, with driftwood and scrap bars | 2 | 0.9 |
| Glasshouse section | Any crop in any season | A logbook reward | 2 | Year two |
| Shell Coop | Small (Puffhen) → big (more hens, incubator) → deluxe (Golden puffhen, auto-feeder) | 2,400 → 6,000 → 12,000 coins, with driftwood and bars | 2 | 0.10 |
| Goat barn, sea snail house, rabbit hutch | One animal → two → deluxe (auto-feeder) | 3,600 → 7,500 → 15,000 coins (starting numbers, set per animal in the spec) | 2 | 0.10 |
| Oyster garden | Two or three sizes (more baskets) | Set in the 0.10 spec | 2 | 0.10 |
| Seaweed farm | Two or three sizes (more lines); fills the goat feeder | Set in the 0.10 spec | 2 | 0.10 |
| Fish pen | Holds 3 fish, then 7, then 10, each step after the fish ask for an item (like Stardew's ponds) | 3,000 coins | 1 | 0.10 |
| Otter pool | One otter → two → deluxe | 6,000 → 12,000 coins | 2 | 0.10 |
| Seagrass meadow | One manatee → two → deluxe | 9,000 → 18,000 coins | 2 | Late, 0.10 |
| Storage barge | Room for chests and extra machines (like a shed), then a big one | 9,000 → 18,000 coins | 2 | 0.9 |
| Crab helpers' hut | Pip's cousins harvest nearby crops and fill a chest (like junimo huts) | 20,000 coins, 20 Silver bars | 2 | After the ending |

Crafted at the workbench, not built: the rain barrel (refills the watering
can), sprinklers, chests, machines.

**Tools at the blacksmith** (away one night): Copper 1,200 coins, Iron 3,000, Silver
6,000, Gold 15,000, each with 5 bars of that metal (Stardew: 2,000, 5,000, 10,000, 25,000).

**Rules:** a place's contents on the Kettle and the raft **can be swapped at no cost** (One Kettle;
`homestead.md`, The raft), buildings can be **painted** in a few palettes
once built, and every tier looks different; build costs rise per section so growth is a choice.

## One Kettle (decided 12 December 2026)

The Kettle becomes a home explored like Spiritfarer's boat, in our own cozy look: one world where the
player walks the decks, climbs ladders and goes through doors into rooms, and where building the
Kettle is felt, not only bought (Decision log, 12 December 2026). Tried in `lab/kettle.html`
(`lab/KETTLE-NOTES.md`, three rounds) and `lab/motion.html` (`lab/NOTES.md`). The 0.7.4 spec turns
this into the game; the numbers below are the lab's and may be tuned there.

**Shape: fixed places, free contents.**
- The Kettle's shape is designed, with framed places: two floors above water, the hold below, and
  growth at the bow and stern. Grandpa's cabin keeps its place (top left).
- Growth goes in a few directions, in any order, with two or three designed templates per stage and
  part variants (roof shapes, chimneys), so every combination fits. At most three floors above water.
- A room is about twice the character's height (lab frame 96 × 84 units for a character of about 42),
  with headroom, a hero detail and furniture at the sides, leaving the middle for the character.
- Rooms can be swapped between places of the same kind (above water with above water, hold with hold).
- **Rooms of the Kettle:** Grandpa's cabin, galley, bedroom, workshop, a small greenhouse for special
  crops, a pet corner (Pip, the cat, the dog), a porch. No farm animals aboard (they live on the raft,
  `homestead.md`, The raft).
- **The hold** is an underwater floor with two or three places along the hull, joined by one walkway:
  aquarium, storage, a preserving room (no alcohol), an underwater bedroom with fish at the window, and
  a dive room (later the way down to the raft's pens and the dive sites).

**Looks.**
- The outside follows the function: same frame size, but each room shows its use through shape, one
  hero detail, an accent colour, its own night light and a small hanging sign (no big wall labels).
- Curated colours: hull, walls, trim and roof from preset palettes (the lab has three) and swatches;
  room accents adapt. This feeds the Kettle Style screen below.
- **Beauty rules:** one building grammar; a limited palette; the Kettle's silhouette always dominant;
  automatic connectors (posts, beams, ladders, roofs that disappear under a room above); a clutter
  limit; uniform materials; capped night light; variants designed as a set; every change checked on a
  contact sheet of combinations, by day and night.

**Camera and moving.**
- One world, three distances: **Build** (the whole boat), **Explore** (close follow) and **Room** (the
  room fills the screen; the world stays around it, dimmed). No separate cabin scene.
- Free pinch, wheel and keyboard zoom, remembered per distance; the camera helps on its own (closer on
  entering a room, wider in Build) and one control shows the whole boat again. Reduce motion makes
  camera moves instant.
- Walking, ladders and doors use the motion lab's character and animation. The Kettle stops when not
  steered. A jump may exist but is never required; falling in the sea is harmless.

**Decided for the 0.7.4 spec (by the owner, 12 December 2026):**
- **The inherited Kettle has four rooms**, all worn: Grandpa's cabin (top left; dusty and cluttered,
  but its bed works, so it is the player's bedroom at first), the galley (top right; boarded up, opened
  by the first restoration job), a **small greenhouse** (deck left; dull glass, dry beds) and the
  workshop (deck right; full of junk, its bench usable). The hold is flooded and dark, seen through a
  round window; pumping it dry later opens the first underwater room. Engine, hull and mast lamps stay
  repair jobs. The bow and stern are not built yet.
- **The first garden is the greenhouse**, not the roof: Grandpa's four roof pots and the roof
  sprinkler are dropped. Cleaning the greenhouse is the first project, and Marisol's radish seeds go
  there. The garden travels with the Kettle. Once the raft is the main field (0.9), the greenhouse
  turns to its special crops (out of season, rare).
- **Grandpa's raft is handed over by Tobi** in year one, around week 2 or 3, when the greenhouse feels
  small: Wren left it in Tobi's care, half sunk at the slipway. Repaired with Tobi, it is a field moored
  at the harbor until Tobi lashes it to the Kettle in 0.9 (`homestead.md`, Land).
- **Controls:** on foot (aboard, on the promenade, on the islet) the player taps a place to walk there
  and taps a thing to use it, as in the labs; the sailing lever stays for sailing; the keyboard works
  everywhere. Action buttons stay only for actions without a clear thing to tap (Cast, Dock).
- **Customization opens in steps**, as the Kettle grows: little choice at first, more with each stage.

### 0.7.4 One Kettle spec

**Approved for implementation by Ardy · 12 December 2026.** Numbers are tuning inputs.
One system, the walkable growing home. Six supporting changes cover the opening, garden, raft
handover, controls ashore, decoration recipes and save transfer. No new arc, town or festival.

Take the farmhouse principle from Stardew Valley (each improvement changes tomorrow's routine)
and the ship principle from Spiritfarer (you walk past your choices on the way to work).
Keep our own silhouette and Wren's clock as the landmark. Success on a phone means finding the
bed unaided, choosing to tidy one more thing, and knowing where a new room would go.

#### The first ten minutes

0.4 starts at 18:00 with Wren's letter, Marisol, the tarp, five piles including a blocked bed,
then four dead pots and an immediately available field. Keep the hour, scraper, ten Bubble radish
seeds and all five rewards. Times below describe a first playthrough, never deadlines.

| Minutes | What the player sees and does | Reason and risk to check |
|---|---|---|
| 0–2 | Read the letter, meet Marisol, pull the tarp. Brief whole view, then feet by the dull left deck window. A clear patch catches the last light. | One invitation. Keep it visible under the guide and large HUD. |
| 2–4 | Tap the greenhouse. Lift the stuck vent for free, wipe the first pane as part of clearing a dry bed. Each of six beds costs 2 energy to clear and gives the former moss yield. Each pair restores a pane. Water darkens soil and the first green shoot shows through glass. | The first project pays off inside and out. Any cleared bed works immediately. No six-tap gate. |
| 4–6 | Follow the clock up to Grandpa's cabin. Dust hides 25 coins, the box **beside** the usable bed holds two teas, the web hides note 0. Each cleared spot removes its own stain. Sleep still asks for confirmation. | A find, then a quiet night. Sleeping early never forfeits a reward. |
| 6–10 | Morning light falls on the beds. Plant six seeds and water, or tend yesterday's planting. Across the deck the bench works under a tangled net. Clear the net for two kelp and the broken crate for two driftwood. Cast from the rail or steer out. | Four seeds remain for another sowing. The five original piles still cost 2 energy each. No compulsory tour. |

The upper right galley has crossed boards and a cold stove. Tap to see Tobi's quote. Only that
door is blocked. Below, water sloshes behind one round window, the ladder ends at a shut hatch.
The engine sputters, patched seams leak and mast bulbs are dark. No end wings. Use two banks of three beds with a clear central path. Keep all debris
IDs, scraper tiers, played gestures and yields. Move any unreachable marks to the nearest
exposed rail, eave or hull patch with a reachable standing point. No jump required.

One ★ at a time, from tarp to first clear bed, sleep on evening one, sow, water, sell, then
existing objectives. Skip completed steps, offer fishing when out of season and keep unfinished
tidying in the Log. Day-one planting can harvest on day 5. No need to wait for morning.

#### Tobi's catalogue and growth

Use the Slipway's existing discounts, missing-material purchase and one paid job at a time.
Prices below are coins before discounts, followed by materials and nights. No new currency.
The first four repairs are available after uncovering. The galley is the first suggested paid
room repair. The player may still prioritize the engine.

| Work | Price · nights | Gate, visible reward and purpose |
|---|---|---|
| Galley | 150 + 6 driftwood · 1 | Boards come off, copper pans and a warm stove appear. Cook and decorate upstairs. |
| Engine | 250 + 4 driftwood + 3 kelp · 1 | Steady exhaust and travel beyond the Shallows. Keep Tidal and fish hold gear separate. |
| Hull | 350 + 10 driftwood · 1 | Dry seams, repair ceiling rises from 70 to 100. Keep patching. |
| Mast | 200 + 4 scales + 1 sea glass · 1 | Light the string from mast to clock. |
| Greenhouse wicks | 750 + 8 driftwood + 6 coral stone · 2 | Sell a harvest, light Beacon One and harvest 12 greenhouse beds cumulatively. Blue capillary strips water the six greenhouse beds at dawn. The raft stays manual. |
| Pet Corner | 450 + 8 driftwood + 3 kelp · 1 | Galley and four Tobi hearts. A third berth in the workshop immediately. Its own room is a free layout choice once an end exists. Never double capacity. |
| Restored · weeks 1–2 | Free · 0 | Galley open, all beds cleared and mast lit. Wash the siding and unlock Sunset, Bay and Plum presets. Hull and engine still show their actual condition. |
| Pump · late Spring | 360 + 6 driftwood + 2 scrap · 1 | Beacon One and repaired hull. Open the hatch and a dry corridor with one lit bay. Choose Storage or Aquarium and which side lights first. |
| Second hold bay | 480 + 8 driftwood + 2 sea glass · 1 | After pump. Light the opposite window and keep both functions. Unlock underwater swaps. |
| First end · aim for Summer | 950 + 12 driftwood + 4 scrap · 2 | Beacon One and patched engine. Choose bow or stern, deck or upper frame, and one eligible room. Unlock above-water swaps and three matching accents per room. |
| Other end · aim for Autumn | 1,550 + 18 driftwood + 6 scrap + 2 sea glass · 2 | First end complete. Another room and two roof profiles × two chimney shapes. Stern always adds a mooring cleat and smoker ledge, even if built first. |
| Third hold bay | 780 + 10 driftwood + 4 scrap · 2 | Two dry bays and either end. Fit under the stern if present, otherwise the bow. Add the sea bedroom option to the hold catalogue. |

Season labels are savings goals. Independent end and pump branches avoid a mandatory expensive
sequence. Pricing by number of ends avoids a cheaper preferred side. The lab's instant removal
would strand people and crops, so purchased space stays. Refit a template free at the harbor.
In 0.9 supply a basic stern tie even without a wing so the farm can always travel.

**Build** opens from Menu or Tobi. Pause, fit the whole hull and use a bottom sheet in portrait,
side sheet on wide screens. Repair / Grow / Rooms / Paint reveal only available tools and the
next locked step. Show one suggested job, reason, total, shortages, sources, nights and a day/night
preview. Tap frame then destination or use arrows, Tab, Enter and Escape. Preview anywhere at
rest. Confirm paid work at Lantern Harbor, recheck the quote, debit once, show scaffolding without
blocking use, finish at dawn even away. Show the change in the day summary and focus it once.
Cancel leaves coins, camera, position and layout untouched. No second queue. Use the same quote and job ID at the damaged object and at Tobi.

Free swaps stay within the same layer. Lock Grandpa's cabin and the boarded galley. Keep one
of each inherited room. Always offer Bedroom and Porch for the ends. Only extra frames can change purpose from the unlocked list, one of each
purpose. Remember the contents of inactive rooms by room ID, accessible in Build for retrieval.
Keep the berth active, return pets to the workshop and reset a displaced wake point to Grandpa's
bed. Never hide active production or stored stock behind a future purpose change. Preview conflicts
before applying. Relocate the player to the same door or the central deck and clear old routes.

#### Rooms and later boundaries

| Place | Available in 0.7.4 | Future use and reason to reserve space |
|---|---|---|
| Four inherited | Grandpa's cabin for sleep and notes, galley for meals, greenhouse for seasonal crops, workshop for crafts and sitting area | Furnace in 0.8. In 0.9 allow special off-season crops without deleting current crops. Keep the raft as the expansion. |
| Either end | Bedroom sets a preferred wake point. Pet Corner gathers companions and their existing care controls. Porch is the lab's open frame with direct deck fishing and a view of the catch list. | Keep the stern ledge outside the room so future smoker access survives a swap. |
| Hold | Storage sorts existing Bag stock by use and shows affordable recipes. Aquarium displays up to three species already caught from the collection record, consuming no fish. Sea bedroom sets a wake point beside passing fish. | Distinct choices without an early chest economy or duplicate fish. Test whether Storage saves taps. |
| Reserved hold purposes | No empty menu entries | Preserving room in 0.9 for the jar, cheese and juice presses and ripening. Dive room in 0.10 for pen and dive-site access. Provide a permanent corridor hatch then, so room choice cannot block diving. |

Ten playable purposes now, twelve including the two reserved. Propose one more in 0.7.7,
a **chart room** to pin a Journal destination and compare its route with remaining fuel before
sailing. Defer a study or music room until reading or playing has a distinct action. This limits
duplicate menus. Reserve galley edges for churn and oil press, workshop racks for soap pot,
spinning wheel, loom, seed maker and pearl polisher. Drying rack and composter go on the raft.
Follow Artisan goods for all 13 machines. No machines in this release.

Later Tobi estimates, subject to their own simulations, all two nights. Copper, Iron, Silver and
Gold Refits after the previous engine tier and corresponding metal cost 2,000 / 4,000 / 8,000 /
16,000 plus five matching bars each. Bundle speed, hull, visible metalwork and a convenience
(try batch cooking, larger fish storage, chart range, then cheaper fuel). In 0.9 fit the preserving
room for 900 + 8 driftwood + 3 scrap bars, in 0.10 the dive room for 1,200 + 4 Iron bars, each
once per purpose. In 0.11.1 add a narrow left or right loft with one room for 6,000 + 40 driftwood
+ 8 Iron bars and free decorating. No fourth floor. Full Style and shared job board stay in 0.9.

#### The field and the money

On day 12 or later, show a half-sunk raft at the Slipway and a persistent invitation at Tobi's
service entry. No sale or hearts required. In a short optional scene Tobi shows Wren's old knot,
the player pulls the torn net clear and Tobi braces the float. Tap or press Enter to secure it.
Free, immediate, independent of paid work. Resume after closing. Only completion reveals the
moored field, six ready plots and eighteen covered, using today's Garden at rest near Lantern
Harbor. No raft targets, growth, tips or watering before receipt. Keep selling and buying seeds
available independently of raft ownership. Reserve the tree, travelling sections, animals and
three layers for 0.9–0.10.

| 84-day model, three styles × seeds 31, 47, 83 | Harvest | Engine | Water aid | Beacon One |
|---|---|---|---|---|
| 0.7.3 baseline | 6 | 6 | 7–12 | 8–16 |
| Six fixed beds, day 12 field, proposed wicks | 6 | 6 | 21–42 | 8–13 |

**Earned watering (owner direction, 12 December).** Tend by hand until installation, with rain
through the vent. The first sale reveals Tobi's checklist. Count each harvested greenhouse cell
once per picking, including earlier harvests and bulk actions. Bonus produce gives no extra
credit. Save `kettle.bedsHarvested` capped at 12 across seasons and HD1. Start at zero when
history is unknown. Honor every paid coil immediately or on its original due date, bypassing
all gates. No streaks, expiry or mandatory automation. The materials make exploration worthwhile.
Three Gullrest boulders give six stones even with the basic scraper. Keep the first-sale gate,
shortfall, single charge and dawn checks in test 15. Add 11/12, 12/12, Beacon, two-night,
reload, rain and raft exclusion cases.

**D replay (13 December).** `npm run sim:economy` runs 36 voyages. Each row covers
three styles and three seeds. These are model dates, not guaranteed player outcomes.

| Scenario | Harvest / engine | Beacon One | Water aid | Both ends and three bays |
|---|---|---|---|---|
| Legacy | 6 / 6 | 8–16 | 7–12 | — |
| Greenhouse and raft | 6 / 6 | 8–13 | 21–42 | — |
| Expand, reserve for wicks at 8 pickings | 6 / 6 | 8–13 | 21–42 | 48–67 |
| Spend on growth whenever possible | 6 / 6 | 8–13 | 23–45 | 40–69 |

The replay charges fuel for a day-12 detour, assumes three boulders on that trip
and one glass find per week, and uses actual undiscounted job quotes
with one queue. The last row tests competing purchases against the three-day
tolerance. Saving at eight pickings is a simulated spending choice only. Buyers
who rush the hull can delay wicks, especially fishers. Keep the twelve-picking
gate and manual field care. No negative balance or lost winter income in these runs.

**Original estimate.** In a temporary `npm run sim:economy` model, limit the usual 8/2/5 plots to six until day 12,
sow on day two, sell harvests, allow one job at a time and assume three rocks on day 12
(9 energy, no travel overhead). Farmers finish wicks on days 21–22, mixed on 22 and fishers
on 42. At 18 required harvests the two-bed fisher missed the upgrade all year. Twelve keeps
the gardening requirement achievable. Six beds leave room to grow into the field.

The old sprinkler timing check fails by design. Keep its baseline regression and add separate
proposed pacing checks for earned wicks in the new model after approval. Preserve harvest,
engine, Beacon, solvency and winter checks. The model assumes daily fishing and gathering.
Test travel and competing purchases, especially the pump. Farmer cash at Spring end falls to
395–514 before hull and lights. Keep seasons, compost, grades, regrowth, moss protection and
dry-day pauses.

#### Walking, looking and listening

| Decision | Implementation and risk check |
|---|---|
| One physical boat | Use sea coordinates with local water 0 at world 252. Frames 96 × 84, feet −28/−118/+98, centres ±57 and ±153, hull −158…178 plus 96 per end. A single transform and inverse drive art, hits, effects, pets and HD helpers. Keep dock, source and ring distances measured from the existing origin so growth cannot shorten voyages. |
| Harbor and sea | At x470 even the base bow reaches 648 past the old raft start 628. Moor beyond the longest docked bow at x768, in a separate depth layer. Preserve access through Garden when obscured. Check the log at 715, NPCs, fog, shore return and sailing past the field. No boat on promenade. Helm fits mast to keel with 15% horizontal margin each side and forward look, using HUD-safe width and height. Keep water below the keel. |
| Cameras | Helm, Explore and Room follow different targets in one sailing world. Ease in and out without a fade or a new backdrop. Reduce Motion changes framing immediately. Explore follows feet across roughly 160 units. Room fits a 100 × 90 box. Build fits the complete silhouette. Whole boat / 0 restores overview, tap destination to return. Pinch, wheel, zoom buttons and +/− work from the helm too. Drag to inspect. Keep HUD slots fixed as the lever becomes Deck or Room. Remember bounded zoom per distance on device. Cancel taps after 8 CSS px, pinch or capture loss. Reserve 44 CSS px targets, offer a named chooser on overlap. Respect handedness, text size, Minimal, ring and rotation. |
| Feet and helm | Tap ground to walk or a thing to route, climb, open and use once. Arrows/WASD, E for door or helm, Space/Enter nearest use, G secondary, Q decorate, M chart. Use a focusable target list for distant objects. The wheel enters steering, a deck tap or E stops and walks. Release stops thrust, settle to zero before walking. No lever on foot including promenade and Gullrest. |
| Action priority | Keep `actions()` authoritative. Filter visible action buttons to unanchored actions such as Cast, Dock and tow. Give shore exits, Pip, mail, people, events and gathering real targets ahead of general taps. Preserve hold/release, tap alternative, fishing and Dock confirmation. Cast from deck at rest even at harbor. Keep Board access via a gangway and keyboard. |
| Movement | Reuse Kettle routing and motion poses, walk 58, climb 52 units/s, steps ≤1/120 s. Reduce Motion shortens guided travel from the wheel. Door 0.5 s, harvest 0.8, water 1.0. Queue latest destination through a climb. Revalidate on arrival and commit once through plotTap or existing handler. Keep large Garden controls and bulk care. No jump or swimming required. Central ladder and dry corridor only. Return any out-of-bounds actor to deck for free. No ocean exit until 0.10. |
| Readability and cost | Keep NPC kit measurements. Compute player headTop from the new pose including hair (about 42, old fallback 35), project the bubble gap into screen space, clamp above HUD edges and draw last, never reflected. Cache textured modules by wear, light, palette, fittings, debris and garden version. Stamp one pose twice, mask reflections around the hold. Cap live lights and fish, leave centre paths clear, hide covered roofs and add supports automatically. |
| Sound and guidance | Retain harbor and sea music. Muffle waves indoors, add a low glass-and-plucked-string hold variation, vent squeak, brush, ladder, door, water, pump and completion pair of notes. Honor volume and CALM/MO with instant camera, still water effects and no sway. Owner checks sound. First-use tips for travel, zoom, beds, Build, swaps, hatch and raft. Audit Wren, MARISOL_MEET, TUT, REST, objectives, tips, help, Bag, shops, rain, day summary and control prompts. Use WRITING and character sheets before dialogue. |

**Depth.** Keep 7 profiles, 13 fish, 16 cooking, 36 furniture and 0 festivals. Reach 21 workbench
recipes from 17 by giving four existing pieces repair-themed recipes after clearing the net.
Tea table takes 6 driftwood + 2 scrap, Brass clock 3 scrap + 1 glass, Star chart 3 scales +
2 glass, Moss armchair 8 driftwood + 6 moss. Keep price, Comfort and shop availability.
Check material value, item web (three uses) and resale. No new inventory IDs.

#### Save contract

- Branch on the raw save **before** merging defaults. Keep the old cabin and voyage keys untouched
  behind the switch during development. Copy to isolated preview keys once, including autosaves and
  imports. At release back up each original before its first write, validate the converted copy and
  commit atomically per voyage. On quota or validation failure leave the source intact and offer export.
- Add `S.kettle` with schema 1, end templates, dry bays, purpose by frame, unlocked fittings,
  palette, accents, roof, chimney, preferred bed, display species, vent, raft stage (hidden, offered,
  braced, moored) and last safe room/floor/x. Save stable IDs, never route, draft or transient pose.
  Restore shore first, otherwise clamp to a reachable floor. Keep `leg.pend` as job ID with nights
  left and selected template alongside it. Old paid jobs have one night left. Never charge twice.
- New voyages start hidden. Every pre-schema voyage keeps its raft as moored, even untouched.
  Preserve pre-0.4 restored grants. Keep all 24 cells in order. Copy four pots intact to beds 0–3,
  including dead, moss, wet, age, regrowth and fertilizer flags. Add two empty beds for old players.
  Open the vent for live gardens. Derive paint access from remaining dead beds and completed repairs. Convert owned or pending coil to wicks at no cost and retain
  first-sale status. Preserve partial cleanup, notes, debris, jobs, pet capacity and guide completion.
- Keep all eleven slot IDs, owned inventory and wallpapers. Map b_* and bed to Grandpa's cabin,
  l_* and living to the workshop sitting area, u_* and upper to the galley. Move anchors with rooms.
  Compare Comfort, tier and max energy exactly. Do not count stored decor twice.
- Validate legacy HD1 lengths (4/24) before conversion and schema 1 (6/24) after. Check enums,
  placement uniqueness, layer, bounds, paid jobs and receipt consistency. Reject corrupt imports
  before confirmation. Keep importId protection, three voyages and device preferences. Repeat
  load/export/import without new gifts or replaying the scene.

#### Build order and gates

| Part | Deliverable | Required checks in addition to new UI coverage |
|---|---|---|
| A | Isolated flag, frame graph, cache and camera | 00, 05, 06, 17, 22. Route every frame and invert taps at zoom extremes, compare day/night combinations and flag-off baseline. |
| B | Four worn rooms, movement, first night, garden, safe conversion | 01–04, 10, 11, 15, 24. Test early sleep plus all five finds, six clear/plant/water cycles, seasons, partial and full saves, owned and pending coil. |
| C · midway | Sailing and shore links, deck life, repairs, first paint and pump with both choices | 05–09, 12–14, 16–23, 25–27. Check twins' sticker, pets, Pip, mail, scrape, cooking, crafting, decor, fishing, tow, dock and keyboard. Offer a separate phone preview with fresh and funded test voyages. |
| D | Both ends, full Build, remaining bays, recipes, Tobi handover | 02–04, 10, 14–16, 24. Test both orders, cancelled previews, blocked swaps, two dawns, reload during scene, no early field, missed invitation and legacy field. Run economy with actual costs and optional jobs. |
| E | Switch default only after parity, polish sound, guide and performance | Full suite, format and diff checks, simulator, old and new HD1 round trips, release docs and owner release decision. |

Keep the legacy suite on the old path until cutover. Run migrated tests on the new path as each
feature lands. Never remove, skip or weaken coverage. At each checkpoint
run focused tests then the full suite. Compare before/after at 390×844, 844×390 and PC, plus
360×640 overlap checks. Run test:perf after visuals with unchanged ceilings (harbor 2,400,
sea 2,200, Mesas/Flats 2,500, Room 3,800, dive 1,200). Add maximum hull in rain at night,
moving, zoom and reflections. Profile frame intervals and cache spikes on a mid-range phone
against 60 fps. Browser call counts cannot certify that target. Update HANDOFF and push the
work branch after each part. Stop for Ardy at spec and midway. No main push without permission.

## Ship building

Follow the [growth catalogue](#tobis-catalogue-and-growth). The upper and lower core share a
footprint. Each end adds one framed place with automatic supports or an exposed roof terrace.
Keep the third floor narrower and mock it up in both phone orientations before building it.
The hold follows the hull. The raft grows to the left from the stern in 0.9.

Upgrade tracks (folded into the four places above, 8 December 2026): engine and hull plating are the
Refits; rod and line, lamp, sonar and bag space are gear from shops; crane and the Teacup's salvage drill (0.12) and nets
and anchor (catch while idle, 0.9) are Tobi's jobs; the wind sail is a craft.

## Visible progress (decided 8 December 2026)

What motivates most in Stardew is seeing progress: the farm grows bigger and tidier, the house gets
lovelier, the barns fill with animals. In Halcyon Drift the Kettle is the farmhouse, so she and her
homestead must visibly change at every stage, inside and out. The first clear greenhouse pane starts that change. Tobi's field follows in week two or later.

**Rules**

1. **No version ships without a visible change** to the Kettle, the homestead, the harbor or the sea.
   Its spec names the change, and the owner gets before and after screenshots on a phone.
2. **Advanced, but warm and handmade:** brass and copper, stained glass, glowing kelp lamps, wooden
   gears, a round sonar like an old clock. Never chrome or sci-fi; keep the soft pastel, textured look.
3. **Every stage reads on a phone by its silhouette**, not by small details. At most three floors and
   four or five raft sections (decided); the camera pulls back a little as the homestead grows.
4. **What you own is what you see:** the house shows its one or two residents (since
   12 December 2026). The panel lists every resident. Each upgrade shows on the tool, building or boat.
5. **Performance:** stages are cached sprites redrawn only when they change; live drawing is kept to
   moving animals, water and lights, and checked against the canvas budget (`AGENTS.md`).
6. **Style is the player's:** hull paint, trim colour, window shapes and a flag are chosen freely, so a
   better Kettle is also more *yours*, not only more expensive.

**The Kettle, outside and inside**

| Stage | Outside | Inside | When |
|---|---|---|---|
| Inherited | Peeling paint, dull panes, boarded galley | Dust, dry beds, flooded porthole, usable bed and bench | Day 1 |
| Restored | Chosen paint, glowing mast, green panes | Working stove, tidy shelves as each pile goes | Spring |
| Dry hold | Lit portholes one at a time | Clear walkway, chosen rooms | After pumping |
| Bow and stern | Longer silhouette, mooring cleat at stern | One furnished frame per end | Either order |
| Copper Refit | Copper trim, a tidy chimney, round portholes | A copper stove in the galley, a tool rack | 0.8 (cave floors 1–10) |
| Stern fittings | Raft tied alongside | Smoker on the open ledge | 0.9 |
| Iron Refit | Iron-banded hull, lantern brackets | A workshop corner with a wall chart | 0.10 (floors 11–20) |
| Loft (Build catalogue) | A narrow third floor with a terrace | The room the player chose | 0.11.1 |
| Silver Refit | Stained glass, silver railings | A wheelhouse with a round sonar and a telescope | 0.12 (floors 21–30) |
| Gold Refit | Route lights glowing along the hull, Wayfin motifs | Lamps shaped like fish, a Wayfin mobile | 0.13 to 0.14 |

The four metal stages are the **Refits** (Four places to upgrade, above): at Tobi's job board once that
metal is in reach, each with a new engine, a tougher hull, the new look and one small gain decided in
that version's spec (for example the copper stove cooks two dishes at once).

- **The engine shows:** every engine (`docs/design/sea.md`, Sailing speed) changes the stern:
  propeller, chimney, sail. Speed and looks rise together, in the same Refit.
- **Keepsakes from the story:** after each Beacon Night a keepsake from that beacon's keeper or the
  Wayfins hangs aboard (a lantern, a shell chime, a shed Wayfin scale), so the Kettle becomes the album
  of the journey. Seven in all by 1.0.
- **Night is the showcase:** more lit windows, hanging lights and glowing plants with every stage.

**The Kettle Style screen (decided 8 December 2026).** Where rule 6 happens. A large preview of the Kettle
on the left, with a day and night switch to see her lamps; big icon tabs on the right, framed in the
logbook-paper look:

1. **Paint:** hull, stripe, cabin walls, roof and trim.
2. **Parts:** window shapes, door, railings, chimney, flag.
3. **Deck and roof:** lamps, barrels, life rings and decorations in set slots.
4. **Name plate:** the lettering of "The Kettle".

- **Colour swatches, not RGB sliders:** 12 to 16 colours per part, chosen to sit well with the pastel
  palette, because sliders are fiddly on a phone and free colours easily spoil the look. More swatches
  come from the painter at Coralcourt, festivals and Ondo.
- **Painting is free** once a colour is unlocked, like painting buildings in Stardew, so trying costs
  nothing.
- **New parts are rewards:** from the Refits, Ondo, festivals, logbook pages and Legends.
- The Kettle is a cached sprite, so a change only redraws it once.
- **When:** the whole screen in 0.9 (moved from 0.7.7 on 10 December 2026): paint for hull, stripe
  and trim, the flag, the homestead's buildings, and the Parts and Deck and roof tabs. The Kettle
  album and the view at anchor stay in 0.7.7.

**The garden**

| Stage | What you see | When |
|---|---|---|
| Start | Clouded greenhouse panes and dry beds | Day 1 |
| Clean | Clear panes, wet soil, shoots and later optional blue wicks | From Spring |
| Field | Half-sunk raft raised into six open plots and eighteen to clear | From day 12 |
| Tended | Copper sprinklers that visibly sprinkle, scarecrows, rope fences | 0.9 |
| Lovely | Coral-stone beds, lamps strung over the rows, flowers along the edges, little bridges between sections | 0.11.1 to 0.12 |
| Peak | The glasshouse shining; coral trees in fruit; glowing crops lit at night | 0.13 to year two |

**Animal buildings** (the Shell Coop as the example; the others follow the same pattern):

| Tier | What you see |
|---|---|
| Small | A simple shell hut, one window, one nest; one Puffhen |
| Big | A little loft and ladder, a second nest; two Puffhens |
| Deluxe | A pearl-shell roof, lamps, a little flag, a glowing incubator, an auto-feeder that moves; two Puffhens, one may be a Golden puffhen |

**Changed 12 December 2026 (owner):** animals stay inside their house, drawn cut away so they are
seen walking about inside; there are no yards and no roaming on the raft. A house holds one animal,
then two after its upgrade (`homestead.md`, The raft). By day they peck, climb, nibble and doze inside;
at night they sleep in a heap. Keep animal and plot targets far enough apart for reliable taps on a
phone. All residents remain accessible from their
[habitat panel](homestead.md#ranching-decided-original-sea-creatures-with-familiar-roles).

**The underwater layer, seen from above** (0.10): seaweed floats and pen floats on the surface, an otter
on its back among the kelp, the shadow of a school of fish or a manatee under the water, and at night
pens glowing softly from below. From the surface you can tell the homestead is thriving.

**The world changes too**

- **Lantern Harbor livens up** as you help: repaired boats, dock lamps, new stalls, finished giving
  projects in place (`docs/design/world.md`), from the boardwalk in 0.7.2 on.
- **Every lit beacon** makes its route glow at night and fills the sky with a few more stars; the
  Wayfin family is seen more often in the distance.

**"Look what I built"**

- **The view at anchor** (0.7.7): anchor at dusk and the camera pulls slowly back to show the Kettle and
  her whole homestead as one picture; tap to return.
- **The Kettle album** (0.7.7, in Memories): a picture of the Kettle taken on day 1 and at the end of
  every season, side by side, so the player sees how far they came.

## Rooms and decor

In the [One Kettle spec](#074-one-kettle-spec), walking through a door brings the Room camera
closer. Nearby walls dim and waves soften. Tap the door to leave. Keep wallpaper and furniture
on stable slots until free decorating in 0.11.1. Test bed, exit and ladder discovery on small phones.

In the game now (`tier()` in `js/11-cabin.js`):

| Comfort | Points | Bonus |
|---|---|---|
| Bare | 0–9 | Nothing |
| Snug | 10–19 | +10 max energy |
| Homey | 20–34 | +20 max energy |
| Lovely | 35+ | +30 max energy |

*Later (decided 8 December 2026):* a Legendary tier where friends visit for tea; room purposes with
effects (Build catalogue); a set bonus (4 matching pieces of one town's style double their points).
**Where furniture comes from:** Marisol's stock of four pieces that changes daily (like Robin's), each
town's own style (Coralcourt glass, Fernwick cloth), festivals, gifts and rewards, and crafting; about
150 pieces by 1.0 (Depth plan).

## Boat upkeep (built in 0.4)

A few small things grow on the Kettle overnight. Clearing them takes a tap each and gives materials;
leaving them costs only a little.

| Grows overnight | Where | Clear it for | Left alone |
|---|---|---|---|
| Barnacles | Hull | Shells | Many of them slow the boat a little |
| Moss | Deck and roof | Moss, for compost | Can cover a greenhouse bed until cleared |
| Snagged driftwood | Anchor chain and raft | Driftwood | Nothing; a bonus |
| Seabird droppings | Roof | Guano, a fertilizer | Nothing; a bonus |

2 to 3 new spots a night, at most 8; one tap and 2 energy each. Hull wear comes from sailing. Two ways
to fix the hull: patch it yourself (2 driftwood, +10, up to 80) or Tobi's slipway (to 100; cheaper at 3
hearts, free at 6). The scraper upgrades twice. *Later variety:* rust in Autumn and Winter, a
rare seabird nest with an egg or feather to gift.
