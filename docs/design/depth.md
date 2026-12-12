# Halcyon Drift design: Depth plan

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
Stardew as the close reference for depth: the item web, counts, what each system needs, order of work. The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

## Depth plan: every system as deep as Stardew (agreed 8 December 2026)

The owner asked for Stardew Valley as a **very close reference for depth**: how much there is in each
system and how the systems lock together. Structure, pacing and counts may follow Stardew closely;
names, creatures, people, words, art and music stay our own (product rules). The Stardew numbers below
are approximate, from memory of the game, not counted. Our 1.0 targets sit at roughly half to two
thirds of Stardew, because our world is smaller and this is a side project; they grow after 1.0.

**Principles.**

1. **Depth comes from content in data, not from new systems.** Most of the gap is entries: crops, fish,
   recipes, lines. Keep them in the data tables so any agent can add more without new code.
2. **Year one complete before the game grows wider.** A full first year (every season with crops,
   fish, a festival and lines for everyone) beats seven thin chapters.
3. **Every system feeds two others** (One web of systems, in the Vision in `docs/DESIGN.md`): a cave find becomes a crafting
   material, a ring, a Collection entry and a gift.
4. **If time runs short, cut breadth, never depth:** fewer towns or merged chapters, not thinner people.

### Every item has a use: the item web (decided 8 December 2026)

In Stardew almost every item has three uses or more, so nothing is junk and every find feels worth
something. Today ours mostly have one or two, and the basic materials lose their use once the Kettle is
restored. **Rules:**

1. **Every item has at least three uses** among: selling, a gift (with each person's taste), a cooking
   or crafting recipe, a processing machine, a logbook page, a request or order, and Collections.
2. **Every material keeps a use late in the game,** so nothing only piles up.
3. **A test** (in `tests/00-structure.test.js`) fails when an item has fewer than three uses, so no
   agent can add a dead-end item.

| Item | Uses today | Uses to add |
|---|---|---|
| Driftwood | Kettle restoration, three crafts, selling | Paths, fences, chests, smoker fuel, homestead floats, Tobi's job board |
| Kelp | Meals, restoration, crafts, Pip's food | Compost and feed |
| Scrap metal | Engine upgrade, the glass tank | Smelted in the Furnace aboard (or at the blacksmith) into scrap bars for chests, machines and sprinklers |
| Sea moss | Selling (2 coins) | Compost, a green dye for paint and clothes, rope for nets and fences |
| Guano | Selling (1 coins) | Fertilizer (faster growth), compost, Fernwick buys it high for its reed beds |
| Sea glass | Two crafts, the mast lamps, selling | Coralcourt's glass commissions, windows, rings, lamps |
| Fish scales | The scale lamp, the mast lamps | Hull varnish (less wear in upkeep), sequins for festival boat decoration, bait |
| Shell | Ondo's seed trade, gifts | Lime for compost (better crop quality), decor, barter |
| Fish | Selling, fillets for cooking, gifts, the fish log | Quality stars that change the price, the smoker and drying rack, Anwen's research, fish pens |
| **Crops** | **Selling and gifts only** | **Cooking** (soups, salads, bread from Sea wheat), processing, seeds, Nell's requests, the Autumn show |
| Meals | Energy only | Buffs for voyages and dives (speed, finding things, Hull toughness), loved gifts |

**First step:** cooking with crops comes in 0.7.1, with the crops for every season and the new recipes.

### Counts: now, Stardew and our target

| System | Now (0.6.0) | Stardew (about) | Halcyon at 1.0 | Grows in |
|---|---|---|---|---|
| People to befriend | 7, plus Pip, Penny, Rusty, the cat | 30+ | 22–26 | every chapter |
| Lines per core person | 5–30 | 150–300 | about 190 (`docs/WRITING.md`) | 0.7 on |
| Heart scenes per core person | 0–2 | 5 to 7 | 5 | 0.7 on |
| Crops | 5, one season | 40+ and 8 fruit trees | 24 outdoor (8 in each of three seasons), Winter forage, underwater crops and 4 coral trees | 0.7, 0.9 |
| Fish | 13 | about 70 | 50, with 5 legendaries | every chapter |
| Cooking recipes | 4 | about 80 | 50 | every version |
| Crafting recipes | 5 | about 130 | 80 | every version |
| Processing machines | 0 | about 15 | 13 (Artisan goods in `homestead.md`) | 0.9, 0.10 |
| Ranch animals | 0 | about 10 | 7 | 0.10 |
| Cave floors | 0 | 120, then endless | 30 in three bands, then endless after 1.0 | 0.8, 0.10, 0.12 |
| Cave creatures, weapons, rings | 0, 0, 0 | 40+, 50+, 30 | 24, 15, 16 | 0.8 on |
| Random events and legends | 8 daily events | many nightly and rare events; Junimos, the mermaid, the lake monster | about 40 events and 10 legends | 0.7.7 on |
| Festivals a year | 0 (weekly moon events) | about 10 | 8 (2 a season) and the weekly moon events | 0.7 on |
| Logbook pages (like bundles) | Beacon One's 3 sets | 30 bundles | 30 pages | 0.7 on |
| Collections | fish log | museum of 95, shipping, fish, recipes | fish, cave creatures, minerals, wreck relics, shells, recipes, letters | 0.7 on |
| Requests and orders | small daily requests | Help Wanted, Special Orders | daily requests, 20 harbor orders, 20 Wren's secret notes | 0.7 on |
| Furniture and decor | 18 pieces, 6 walls | hundreds | about 150 | every version |
| Tool tiers | 4 upgrades | 5 tiers | 5 tiers (basic and the four materials) | 0.8 on |
| Skills | 2 | 5, choices at 5 and 10 | 5, choices at 5 and 10 | 0.7 on |

### What each system needs to feel deep

- **Fishing:** fish by season, weather, hour and place; quality stars that change the price; bait and
  tackle that change the mini-game; crab traps; cave-pool fish; five legendaries, one a season plus
  Ama's Daughter; fish pens that breed. A fish worth chasing every day of the year.
- **Farming:** 8 crops in each of Spring, Summer and Autumn (Winter has forage and the
  Glasshouse, as in Stardew's winter), some regrowing, some spanning two seasons; quality from compost (made
  from kelp and scraps); sprinkler tiers like sprinklers; giant crops; a seed maker; coral trees that
  fruit every season; the Glasshouse for any crop in year two.
- **Cooking:** recipes from friends' letters, Ondo, festivals and a weekly cooking programme on the
  cabin radio; meal buffs for voyages and dives; dishes as loved gifts.
- **Crafting:** recipes unlocked by skill levels (two or three per level), friends and the logbook.
  Families: storage, processing machines, sprinklers, bait and tackle, blast charges for the caves,
  paths, fences and lights for the homestead, beacon flares that sail you straight to a lit beacon,
  furniture, field snacks. Every cave material has a use.
- **Processing:** 13 machines in the Kettle's rooms (`homestead.md`, Artisan goods, decided 12 December
  2026); processed goods sell for more and are the best gifts.
- **Deep Caves:** the way down is found by breaking rocks and coral (sometimes hidden); a stop every
  5 floors; treasure floors and swarm floors; ore nodes for the material ladder; **cave nodules** opened
  at the blacksmith for minerals and Collections; cave-only fish in pools; three bands with their own
  look, creatures and ore; a boss every 10 floors; **hunting goals** from the blacksmith (defeat
  so many of a creature for a reward, like Stardew's guild); rings found and crafted.
- **Friends:** five heart scenes for core people, birthdays, gift tables, lines for every season,
  weather and heart band, a web of ties between people (`docs/WRITING.md`).
- **Festivals:** two a season with a game or contest, a shop with festival-only goods, every friend
  there with lines; names and contents decided per version. Year one's are spread over the home
  waters, and each town that wakes adds its own yearly festival day (`docs/design/world.md`).
- **Goals and quests:** Wren's logbook pages (bundles) with visible rewards in the world; daily
  requests; harbor orders with a deadline you choose to accept; Wren's secret notes; Collections
  milestones; late money goals.
- **Home:** about 150 pieces of furniture, walls and floors, outside decor, the Kettle's floors and
  rooms, the homestead layout.

### Content targets per version

Cumulative totals the game should hold when each version ships (decided 8 December 2026). Each spec
names its share; 0.15 checks them all. They are targets, not quotas to pad: a smaller number of good
items beats filler, and the owner can move a number.

| Version | People | Fish | Cooking | Crafting | Furniture | Festivals |
|---|---|---|---|---|---|---|
| 0.6.0 (now) | 7 | 13 | 4 | 5 | 18 | 0 |
| 0.7.1 | 7 | 13 | 16 | 15 | 28 | 0 |
| 0.7.2 | 7 friendship profiles + the stallkeeper | 13 | 16 | 15 | 34 | 0 |
| 0.7.3 | 7 | 13 | 16 | 17 | 36 | 0 |
| 0.7.4 | 7 | 13 | 16 | 21 | 36 | 0 |
| 0.7.5 | 7 | 13 | 20 | 21 | 44 | 6 |
| 0.7.6 | 8 (Anwen) | 19 | 20 | 21 | 44 | 6 |
| 0.7.7 | 8 | 19 | 22 | 24 | 48 | 6 |
| 0.8 | 10 | 23 | 26 | 35 | 52 | 6 |
| 0.9 | 15 (with Vale) | 28 | 32 | 50 | 67 | 7 |
| 0.10 | 16 | 32 | 38 | 60 | 75 | 8 |
| 0.11.1 | 16 | 32 | 38 | 60 | 100 | 8 |
| 0.11.2 | 19 | 36 | 40 | 65 | 115 | 8 |
| 0.12 | 22 | 40 | 43 | 70 | 125 | 8 |
| 0.13 | 24 | 44 | 46 | 74 | 135 | 8 |
| 0.14 | 26 (25 and Vale) | 48 | 48 | 77 | 142 | 8 |
| 0.15 | 26 | 50 | 50 | 80 | 150 | 8 |

Also:
- **Crops:** all 24 outdoor crops in 0.7.1; the 4 coral trees in 0.9; underwater crops in 0.10.
- **Animals and machines:** the Furnace in 0.8; in 0.9 the crop machines (preserves jar, juice press,
  drying rack, smoker, composter, seed maker); in 0.10 the animal machines (churn, cheese press, soap
  pot, spinning wheel, loom, oil press, pearl polisher) with the four deck animals and the underwater
  ones once reviewed.
- **Caves:** creatures, weapons and rings come in 0.8, 0.10, 0.12 and 0.14, reaching 24, 15 and 16.
- **Town festival days:** one per awake town on top of the eight festivals above, in the version that
  builds the town (Hush Atoll and Fernwick in 0.9, Coralcourt in 0.11.2, then one per chapter).
- **Lines:** each person reaches about half their `docs/WRITING.md` target in the version they arrive,
  and the full target by 0.15.

### Order of work

1. **0.6.1:** the art pass; **0.6.2:** the interface (split from 0.6.1, 8 December 2026); **0.6.3:** the
   ring sea's foundation, the home waters (added 10 December 2026).
2. **0.7 becomes "year one complete"**, built in five parts (decided): 0.7.1 crops for every season (moved
   forward from 0.9) with more cooking and crafting recipes; 0.7.2 the harbor boardwalk (walking Lantern
   Harbor, stage A); 0.7.5 festivals, calendar, birthdays and the Lantern Harbor people's lines and heart
   scenes to the year-one target; 0.7.6 Beacon Two, the ring's arc to Hush Atoll, the logbook pages and
   the Wayfin calf; 0.7.7 the Journal (with Today), the Observatory, skill branches, the shipping crate
   and Memories.
3. **From 0.8**, every version adds its share of the counts above, with the system it brings.
4. **A walkable Lantern Harbor** in two stages (decided): the boardwalk in 0.7.2, so festivals happen
   among the people; no walkable interiors (dropped 10 December 2026): open shopfronts and panels with a face instead. From chapter 3 every new town gets a
   walkable dock street one screen long (decided 8 December 2026); after 1.0 one town is widened per
   update.
