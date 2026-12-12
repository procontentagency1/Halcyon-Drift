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

The first roof sprinkler stays Tobi's job as a story moment (0.6); later sprinklers are crafted.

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

Moving the existing 0.4 restoration jobs, the Pet Corner and the sprinkler onto the job board needs a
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

**The Kettle** (each stage opens something to do, not only a new look; the 0.7.4 spec redesigns these rows around One Kettle's growth ladder):

| Build | Adds | Cost (start) | Days | Opens |
|---|---|---|---|---|
| Restoration jobs | Galley, engine, hull, mast lamps, roof sprinkler, Pet Corner (today); from 0.7.4 the greenhouse replaces the roof pots and sprinkler, and the pet corner becomes a room (One Kettle) | In the game | 1 | In the game |
| Stern deck | Room for the smoker and an outdoor workbench, 4 pots | 6,000 coins, 60 driftwood, 20 scrap bars | 2 | 0.9 |
| Loft (floor three) | A room of the player's choice and a terrace of pots | 25,000 coins, 120 driftwood, 30 scrap bars, 10 sea glass | 3 | 0.11.1 |
| Preserving room (in the hold) | Ripens cheese, keeps jams and juices (no alcohol); replaces the year-two pantry cellar (One Kettle, 12 December 2026) | Set in its spec | 2 | With the hold |
| Roof glasshouse | 12 pots safe from the season | A logbook reward, like Stardew's greenhouse | 2 | Year two |
| A room's purpose | Choose or change: workshop, aquarium, pet room, small glasshouse, study | 2,000 to 8,000 coins to build; changing a purpose later 500 coins | 1 | 0.11.1 |

**Rooms and their effects:** each room also holds its machines (Artisan goods in `homestead.md`): the
galley the churn and oil press, the hold's preserving room the cheese press, preserves jar and juice
press, the workshop the soap pot, spinning wheel, loom, seed maker and pearl polisher. Workshop
(crafting uses a little less material), aquarium (live fish you
caught on show, Comfort), pet room (one more pet place), small glasshouse (pots safe from the season),
study (a little faster XP from reading Wren's notes).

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
- **Draft growth ladder** (input for the spec, which designs the full upgrade system):

  | Stage | Roughly | The Kettle gains | Customization opens |
  |---|---|---|---|
  | Inherited | Day 1 | Four worn rooms | None; only tidying |
  | Restored | Weeks 1–2 | Galley open, greenhouse alive, mast lamps lit | Paint: one of three palettes |
  | Hold pumped | Late Spring | The first underwater room (storage or aquarium, the player's choice) | A hold room's purpose |
  | Bow | Summer | One new place: bedroom, pet corner or porch | Swapping rooms; colours per room |
  | Stern | Autumn | One new place and the raft's tie point (for 0.9) | Roof and chimney variants |
  | Refits | 0.8 on | Copper, Iron, Silver, Gold looks | With the cave tiers |
  | Floor three | 0.11.1 | The loft | Free decorating |

- **Rooms:** the twelve in the list above may be too few for decorating and for swapping to matter; the
  spec may propose more (a study, a music room, Grandpa's chart room), each with a use in play, not
  only looks.

**Open for the 0.7.4 spec:** the inherited Kettle in detail (what is broken in each room and how it is
mended); the full upgrade system (costs, materials, building days, unlocks, the Build menu, swapping,
painting) and what of it ships in 0.7.4; the Kettle's size and camera at the harbor and at sea; save
migration from today's cabin, roof pots and raft; the taller rooms against the speech bubble height
(`headTop`); the hold's way into the water.

## Ship building

How she grows is now [One Kettle](#one-kettle-decided-12-december-2026); the stages below are the
older plan and are folded into its templates in the 0.7.4 spec. The Kettle grows at Tobi's slipway,
a little and never into a giant; the homestead grows beside her
as raft sections (see `homestead.md`). **Decided:** at most three floors
plus a usable roof, each narrower than the one below; the leftover roof of each floor becomes a terrace
for pots. A fourth floor would force the camera back and shrink everything on a phone. The third floor
gets a phone mock-up, upright and sideways, before it is built.

| Stage | Looks like | Usually |
|---|---|---|
| Inherited | Four worn rooms, the galley boarded up, the greenhouse dull, the hold flooded (One Kettle) | Day 1 |
| Restored | Floor two open, roof garden alive, mast lamps lit | Spring |
| Stern deck | A little longer: room for the smoker and an outdoor workbench | Summer |
| Loft (floor three) | A small loft or wheelhouse plus a terrace of pots | Late Autumn |
| Preserving room | Now a room of the hold (One Kettle) | With the hold |
| Roof glasshouse | 12 pots safe from season change | Year two |

Upgrade tracks (folded into the four places above, 8 December 2026): engine and hull plating are the
Refits; rod and line, lamp, sonar and bag space are gear from shops; crane and the Teacup's salvage drill (0.12) and nets
and anchor (catch while idle, 0.9) are Tobi's jobs; the wind sail is a craft.

## Visible progress (decided 8 December 2026)

What motivates most in Stardew is seeing progress: the farm grows bigger and tidier, the house gets
lovelier, the barns fill with animals. In Halcyon Drift the Kettle is the farmhouse, so she and her
homestead must visibly change at every stage, inside and out. Today this works well in the opening
(the wrecked Kettle and the overgrown raft become clean and alive) and then stops; this section keeps
it going to the end.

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
| Inherited | Peeling paint, cracked windows, holed planks | Dark, dusty, broken furniture | In the game |
| Restored | Fresh paint, mast lamps lit, roof garden alive | Clean and warm, oil lamps | In the game |
| Copper Refit | Copper trim, a tidy chimney, round portholes | A copper stove in the galley, a tool rack | 0.8 (cave floors 1–10) |
| Stern deck (Build catalogue) | A longer stern; the engine turning in view | An outdoor workbench and the smoker | 0.9 |
| Iron Refit | Iron-banded hull, lantern brackets | A workshop corner with a wall chart | 0.10 (floors 11–20) |
| Loft (Build catalogue) | The third floor with its terrace of pots | The room the player chose | 0.11.1 |
| Silver Refit | Stained glass, silver railings | A wheelhouse with a round sonar and a telescope | 0.12 (floors 21–30) |
| Gold Refit | Route lights glowing along the hull, Wayfin motifs | Lamps shaped like fish, a Wayfin mobile | 0.13 to 0.14 |
| Year two | The roof glasshouse | | After 1.0 |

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
3. **Deck and roof:** lamps, pots, barrels, life rings and decorations in set slots.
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
| Start | Old crates, dry soil, piled driftwood (the raft today) | In the game |
| Clean | Neat wooden beds, plank paths between rows | 0.7.1 (raft and roof pots) |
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

Going through the cabin door opens a dedicated interior view. The view shows both floors of the
Kettle; you walk between them, cook, sleep and arrange furniture on a side-view grid. Rooms have purposes (galley, bedroom, living room, study, aquarium). Customise
wallpaper, floor, windows, lighting, and later the outside: paint, trim, flag, lamps, terrace pots.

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

**From 0.7.4 (One Kettle, above):** rooms are entered in the same world with the Room camera; the
separate interior view below is replaced once the new Kettle is ready.

**Interior presentation (0.5.3).** The door switches to an interior camera, with warm lighting,
quieter waves, and the view outside contained within windows. The bedroom, galley, and workshop
keep their relative positions so the ladder and decoration slots stay easy to locate. The door in
the workshop leads outside, alongside the Go out button. Reduce motion removes the door fade.
Playtest how easily people find the exit, bed, and ladder on a small phone before trying a tighter
room-by-room camera.

## Boat upkeep (built in 0.4)

A few small things grow on the Kettle overnight. Clearing them takes a tap each and gives materials;
leaving them costs only a little.

| Grows overnight | Where | Clear it for | Left alone |
|---|---|---|---|
| Barnacles | Hull | Shells | Many of them slow the boat a little |
| Moss | Deck and roof | Moss, for compost | Can cover a roof pot until cleared |
| Snagged driftwood | Anchor chain and raft | Driftwood | Nothing; a bonus |
| Seabird droppings | Roof | Guano, a fertilizer | Nothing; a bonus |

2 to 3 new spots a night, at most 8; one tap and 2 energy each. Hull wear comes from sailing. Two ways
to fix the hull: patch it yourself (2 driftwood, +10, up to 80) or Tobi's slipway (to 100; cheaper at 3
hearts, free at 6). The scraper upgrades twice. *Later variety:* rust in Autumn and Winter, a
rare seabird nest with an egg or feather to gift.
