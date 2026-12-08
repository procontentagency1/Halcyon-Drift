# Halcyon Drift: design document

**This file is the source of truth for design decisions.** It replaces the illustrated design document
artifact, which is retired and no longer updated.
Change a decision here only with the owner's agreement, and note the date. Status of what is built is in
`HANDOFF.md`, every shipped change in `CHANGELOG.md`, how the code works in `AGENTS.md`.

**Last updated: 8 December 2026.** The **Vision to 1.0** section below is the agreed direction for
the whole game (story, systems, roadmap); later sections give the details per system. When you change this file, update the date and add a line to the Decision log for every
decision.

Names, numbers and characters are proposals to try and tune by playing, unless marked **Decided**.
When a number here differs from the code, the code is what players have; fix whichever is wrong, with
the owner if it is a design choice.

Terms: a **day** is 12 real minutes; a **week** is 7 days counted from day 1 (days 1–7, 8–14, …; the game
has no weekday names); a **moon cycle** is also 7 days, but offset (the full moon falls on days 2, 9,
16, …); a **season** is 21 days; a **year** is 4 seasons, 84 days.

## The game in one paragraph

A cozy life-sim on a pastel ocean planet. You live on Grandpa Wren's old houseboat, the Kettle, restore
her, fish, grow a garden, make friends and slowly relight the beacons that once joined the floating
towns. Made for phones and PC equally. A personal side project, not for sale. Friendship only, no
romance. Two-player online co-op comes once the game is at least half finished.

## Five pillars

1. **The boat is home, and home goes with you.** The Kettle is the home you sail and restore. Grandpa's
   garden raft becomes part of her: farm and ranch are lashed to the Kettle and sail wherever you go
   (from 0.9; see Homestead).
2. **Cozy, never punishing.** Energy, fuel and hull matter, but nothing kills you and nothing is lost for
   good. Running out means a tow home. Cozy does not mean no challenge: optional combat, where sea
   creatures can be fought and defeated, fits as long as losing only sends you home (decided by the
   owner, 8 December 2026).
3. **Several ways to earn, one web.** Fishing, the garden, the ranch, the Deep Caves and trading each
   pay, and each feeds the others; a player can lean on one style and still progress.
4. **A world that notices you.** Friends keep routines and talk about what you did; weather, the moon
   and daily events make each day a little different.
5. **Anywhere, later together.** One thumb-friendly game on phone and PC, built so a friend can join later.

## What we take from reference games

| Game | We take | We leave |
|---|---|---|
| Stardew Valley | The day and energy budget, "one more day" pull, seasons, gifts and friendships, pacing (fast early, slower in the middle), farm economy | The land farm (ours floats), its names, characters, art and music |
| Spiritfarer | The boat as the base, rooms on a grid, free rearranging | Its grief theme, heavy platforming chores |
| Dredge | Go out, gather, sell, upgrade; richer catches at night | Horror, very short days |
| Orion Blue (owner's reference) | The mood: cozy fishing on a pastel alien world, side-view boat with cut-away rooms, fish to furniture | Its world, characters and art. Ours are original |

## Vision to 1.0 (agreed 8 December 2026)

Agreed with the owner in one brainstorm on 8 December 2026. Items marked *(to confirm)* still need the
owner's yes. Details per system are in the sections below; this section is how they fit together.

### What 1.0 means

**1.0 is the finished story**: the Moonwell and the ending, with a world worth staying in afterwards.
Everything before it is a chapter. Co-op comes after 1.0. *(to confirm: the owner has not yet said yes
to 1.0 = the ending, which moves the old 1.0 contents earlier.)*

### After the ending (decided 8 December 2026)

**The game goes on the morning after the Moonwell**, as Stardew does after the Community Center. The
ending changes the world and opens more to do:

| After the ending | Like Stardew's |
|---|---|
| The world changes: every beacon lit, the Tidefolk visit the harbor, a new yearly festival, Moonwell Night | The town after the Community Center |
| **The Trench:** endless cave floors, harder the deeper, with the Megalodon | Skull Cavern |
| **The keepers' challenges:** hard orders with rare rewards | Mr. Qi's challenges |
| **Completion:** every Collection and logbook page, a second round of legendary fish, a homestead and ranch at top quality | Perfection |
| **Big money projects:** luxury decor, Kettle customising, town projects | Robin's late projects |
| Year-two lines, later heart scenes, Wren's last letter on each anniversary | Year-two dialogue |
| Co-op, after 1.0 | Multiplayer |

### The story, built on Pixar and Disney principles

- **Theme: listening.** The beacons "shouted" (pushed brighter and louder) and hurt the sea; healing
  comes from listening. Wren listened to the sea, but nobody listened to Wren. Making friends is
  listening to people. Every main arc reflects the theme.
- **Story spine.** Once upon a time, Lumora's towns were joined by light. Every day since the Quiet,
  Lantern Harbor has got by alone. One day you arrive with Wren's Kettle. Because of that, Beacon One
  lights and the harbor hopes again. Because of that, the Beacon Guild wants every beacon brighter and
  faster. Because of that, the sea grows restless: fish keep away and the caves fill with static.
  Until finally you learn what Wren knew and retune the beacons with song instead of force. And ever
  since, people and the sea live side by side.
- **Want and need.** The player *wants* to finish Wren's work by lighting every beacon; the player
  *needs* to understand that Wren's real work was healing the sea.
- **Midpoint reversal (chapter 5, Saltmarrow):** the Ark wrecks prove the beacons caused the Quiet. The
  beacons you lit made things worse.
- **All is lost (chapter 7):** a Wayfin calf strands at Lantern Harbor, confused by the beacons' hum,
  and the harbor splits between "brighter is safer" and the truth. Nobody dies; the stakes are the
  people you care about.
- **Climax:** at the last Lantern Festival every friend you helped retunes a beacon from their own
  town. The friendships you built save the sea.
- **Grandpa Wren** is the mystery that pulls through the whole game: Penny's letters and the logbook
  reveal what he found, why nobody believed him, and where he went. *(to confirm)* He reached the
  Moonwell late in life, left a last letter there for the player, and died peacefully; warm, not sad.
- **A person on the other side, not a villain** *(to confirm)*: Director Vale of the Beacon Guild wants
  the beacons brighter because he is afraid. He is persuaded, not defeated.
- **Setups and payoffs**

  | Setup | Payoff |
  |---|---|
  | Wren hums a strange tune in his letters | It is a Tidefolk song, the key to the last retuning |
  | Pip's lantern flickers for no reason | It answers song-stones: Pip was a Tidefolk companion who sailed with Wren |
  | Wren towed Tobi home after the Quiet | At the climax Tobi tows the Kettle to the Moonwell when her engine fails |
  | The opening letter: "If you're reading this, the Kettle is yours" | Wren's last letter opens the same way, now proud |
  | The logbook's blank pages | The last page is written by the player |

- **Character arcs** (each friend's 2 to 10 heart scenes tell one): Tobi, gruff, learns to listen and
  admits he misses Wren; Pell forgives himself for the beacon going dark on his watch; Marisol, who
  looks after everyone, finds a dream of her own; Hum, who distrusts people, trusts you because you
  listened; Vale learns that safe is not the same as bright. Every new person gets a flaw and an arc.
- **Cave monsters fit the theme:** they are the beacons' static given shape (working name: static-touched
  creatures), not ordinary animals, so fighting them clears the noise. Defeated, they burst into light
  and song-shards. The Tidefolk and the Wayfins are never enemies.

### Chapters

| Chapter | Beacon and place | Key people | Story | New play |
|---|---|---|---|---|
| Prologue (built; 0.6.1 polishes it) | Beacon One, Lantern Harbor | Marisol, Tobi, Pell | Restore the Kettle, light Beacon One | Fishing, garden, friends, pets |
| 1 | Beacon Two, past Moonglass Flats | Dr. Anwen Ka | Anwen's data: fish leave whenever a beacon lights; the first hint something is wrong | Festivals, calendar, Wren's logbook pages, tidal cave |
| 2 | The Deep Caves under the harbor | Tobi, the aquarium keeper | Tobi rebuilds Wren's hidden submarine, the **Teacup**; the caves are full of static | Submarine combat, sea companions, tool upgrades |
| 3 | Beacon Three, Fernwick Floats | Nell, Director Vale | A song-stone under the beacon; the Guild arrives | The homestead aboard, coral trees, processing, ranch |
| 4 | Beacon Four, Coralcourt | Sora and Ilo | Glass for a tuning lens; a frightened Tidefolk child | The Kettle's third floor, free decorating, customising |
| 5 (midpoint) | Beacon Five, Saltmarrow Wrecks | Juno | The Ark wrecks: why the Quiet happened | Crane, dive bell, deeper caves |
| 6 | Beacon Six, Kelp Cathedral | Hum | Earning the Tidefolk's trust; retuning with song | Tidefolk barter, songs, the seabed farm |
| 7 (all is lost) | Beacon Seven, Spireback Atolls | The last keeper | Rough seas; the stranded Wayfin calf; the harbor divided | Rough-sea days, long routes |
| Finale | The Moonwell | Everyone | Wren's last letter; the Wayfins come home; the whole sea lights | The ending |
| After the ending | Everywhere | — | Year two and beyond | Endless deep floors, collections, festivals |

### What ties every system together: Wren's logbook

Like the bundles that rebuild a place in Stardew, but our own. Each blank page of Wren's logbook asks for
a small set of things from several systems (a fish, a crop, a cave material, a meal, a friend's gift).
A finished page **visibly restores something** at the harbor or on a route (a dock lamp, a bridge, a
tea stall, a current), people react to it, and it unlocks **one memory of Wren**. Players choose which
harbor project to finish first, so the harbor becomes theirs. The old "beacon offerings" become logbook
pages. **Song-shards** are narrower: only from cave bosses and the Tidefolk, used only to retune beacons.

### One web of systems

| Gives | Feeds |
|---|---|
| Fishing: TM, specimens for Anwen's research, cooking | Meals, logbook pages, the smoker |
| Garden and ranch: produce and goods | Sales, gifts, meals, pet food, processing, logbook pages |
| Deep Caves: ores, salvage, song-shards | Tool, Kettle and submarine upgrades; logbook pages; beacons |
| Cooking: meals with buffs | Energy, better bites, cave strength, a tougher hull |
| Friends: recipes, discounts, personal quests | Help at the climax, keepsakes |
| Decor: comfort | More energy each day |

### Missions and motivation

- **Five kinds of goals:** the main chapter goal (always one clear ★ step); Wren's logbook pages;
  friends' personal quests at 2, 4, 6, 8 and 10 hearts; the harbor notice board (daily and weekly
  requests); collections (fish for Anwen, cave creatures, recipes, sea companions).
- **A goal on every horizon:** today (water, one request, a surprise); this moon cycle (Moon Market,
  fishing contest, Ondo); this season (a festival, a harvest, a logbook page); this chapter (the next
  beacon); long term (the next cave floor, the Megalodon, full collections).
- **A hook for tomorrow:** the end-of-day summary always says what waits tomorrow (a crop ripens, Ondo
  arrives, a festival in two days, a letter from Penny). That is the "one more day".
- **Never a burden:** every side goal is optional and never timed against the player.

### Growing your character (RPG)

- **Skills:** Fishing, Sailing, Farming (crops and animals), Diving (caves and combat) and Crafting
  (salvage and cooking), each 1 to 10 on the existing XP table.
- **Choose a branch at levels 5 and 10** for every skill (Farming's choices are below as the model).
  Fishing and Sailing keep the level 5 and 8 abilities they already have; the choices come on top.
- **Gear:** submarine modules (weapon, hull, lamp, engine) and **sea-glass rings** crafted from what you find in the caves,
  in a few limited slots, so players pick a combination.
- **Meals give buffs**, so cooking is preparing for a voyage or a dive.
- **Character customising** at the start (hair, colours, clothes, name) and new clothes from Ondo and
  Coralcourt.
- **Pets and sea companions level up** and each grows one special skill.

### Building your own place

- **Free decorating** inside the Kettle on a snapping grid (floor and walls, move and turn), replacing
  the fixed slots; a big-button edit mode on phones.
- **Rooms with a purpose chosen by the player** on floors two and three (workshop, aquarium, small
  glasshouse, pet room). Still at most three floors.
- **Outside:** paint, sails, flags, lamps, a figurehead; the submarine too.
- **The homestead aboard:** raft sections lashed to the Kettle, laid out freely (see Homestead).
- **Harbor projects** chosen through Wren's logbook.

### Upgrading and building: who makes what

The same clarity as Stardew, in our own way. One person per kind of job, one ladder of materials, rules
the player can predict.

| Who | Makes | Like |
|---|---|---|
| **Tobi**, shipwright | Big builds: the Kettle's floors and rooms, raft sections, coops and pens, the Teacup | The builder |
| **The anchor-smith** (a new harbor resident, to design) | Tool, weapon and submarine-module upgrades, rings | The blacksmith |
| **You**, at the workbench | Small things from recipes: chests, processing machines, drip coils, gull scarecrows, bait, furniture | Crafting |

The first roof drip coil stays Tobi's job as a story moment (0.6); later drip coils are crafted.

**One ladder of materials** for tools, weapons, submarine modules, big chests and deluxe buildings:

| Tier | Material | From | Name on tools and weapons |
|---|---|---|---|
| Basic | Driftwood, scrap, glass, kelp, shells | The sea and the harbor | Plain |
| 1 | Reefcopper | Deep Caves floors 1–10 | Reef |
| 2 | Glimmer iron | Floors 11–20 | Glimmer |
| 3 | Moonsilver | Floors 21–30 (Saltmarrow) | Moonsilver |
| 4 | Songsteel | Bosses and the Tidefolk | Song |

No other currencies: TM, the basic materials, the four tiers, and song-shards for the beacons only.

**What unlocks what:** big builds and raft sections by **story chapter**; tool and weapon tiers by
**cave depth** (their material); machine and small-item recipes by **skill level**; discounts, special
goods and keepsakes by **hearts**.

**The flow**

1. **Tobi's job board**, one menu for the Kettle, the homestead and the submarine (it replaces the
   separate restoration list over time). Each job shows coin, materials, days, and why it is locked.
   One job at a time; done in 1 or 2 nights. Choose where a building goes on the raft; move it later
   for free; upgrade it in place. One job is marked **suggested**, and the ★ goal can point to it.
2. **Tool upgrades** at the anchor-smith take one night, and the tool is away meanwhile, as in Stardew
   (a rainy day is the right day for the watering can). A choice to plan, never a penalty.
3. **Crafting** at the workbench, from all chests aboard.
4. **Every upgrade shows** in the world: the watering can changes colour by tier, deluxe coops look
   richer, the Kettle gets prettier.
5. **Slots stay few:** 4 submarine modules, 2 rings, 6 processing machines.

Moving the existing 0.4 restoration jobs, the Pet Corner and the drip coil onto the job board needs a
careful save migration and a test.

### More taken from Stardew, our way

1. **Shipping crate:** a crate on the Kettle's deck. Put things in any time; at dawn **Penny** flies it
   to the harbor and the morning summary shows "Penny sold: …, +840 TM". Selling at Marisol's still pays
   the same day.
2. **A festival every season,** on top of the moon events: Bloomtide's Flower Festival (day 14), a
   Glimmertide regatta of decorated boats along a Lantern Route, a Driftfall harvest and catch show
   (judged), and the Lantern Festival closing Stillwater.
3. **Collections** in one tab of the Log (fish for Anwen's research, cave creatures, shells and pearls,
   recipes, sea companions, Wren's letters), with a reward at each milestone; an aquarium aboard shows
   live fish you caught.
4. **Seasonal finds:** floating finds and low-tide rock pools change by season (sea blossoms in
   Bloomtide, sweet kelp fruit in Glimmertide…), for meals, gifts and logbook pages.
5. **Fishing, deeper:** bait and tackle, seasonal fish, crab traps on the raft's edge, fish pens in the
   underwater layer that breed fish and give roe or pearls.
6. **Gifts and words:** a gift-taste table per person (loved, liked, neutral, disliked) plus a few
   things everyone loves; each person gets lines per season, weather, heart level and story event.
7. **Wren's secret notes:** hidden in odd places, found through bottles or Pip's finds, leading to small
   treasures, hidden spots or a legendary fish.
8. **Three kinds of animals, kept apart:** **pets** (home, comfort, little gifts), **sea companions**
   (helpers in the caves) and **ranch animals** (produce). Each has its own tab and its own rules.
9. **A calm screen:** one morning summary and one **Today** list in the Log gather everything; the
   main screen shows only the ★ goal; at most 3 new things are offered per day.
10. **Late money goals:** big harbor projects, rare decor, luxury Kettle customising, the Megalodon,
    festival donations.

**Not taken:** saving only at bedtime (autosave suits phones), losing items when you pass out in the
caves, and romance.

### Faith and kindness (agreed with the owner, 8 December 2026)

Halcyon Drift carries Islamic values, and it carries them **quietly**: through what people do, not
through rules, screens or sermons. The values belong to everyone (sharing, honesty, patience,
gratitude, caring for neighbours, not wasting, the sea held in trust), so any player feels at home.
Faith is **seasoning, not the meal**: the fun stays fishing, farming, sailing, the caves and friends.
A player who never notices the meaning still enjoys every mechanic below for its own sake.

**What is not in the game:** no prayer button or prayer mechanic, no religious points or streaks, no
lectures, no choice that forces belief, nothing that rewards worship with luck, drops or money.

**People of more than one faith, living well together.** Some harbor people are Muslim (a few wear a
hijab), some are Christian, and some never mention religion. All are equally kind and equally flawed;
no faith is ever the butt of a joke or the villain. The harbor has a small **musholla** and a small
**chapel** as part of town life: people walk there on their routines, as they walk to the market. The
player can greet them and get to know them but never worships or makes offerings. Tolerance is shown in
deeds: neighbours help prepare each other's gatherings.

**Kindness with real effects**, paid back through the world and its people, never as a trade:

| Kindness | What it changes |
|---|---|
| **Harbor giving projects** (a giving box at the harbor) | Named projects with a clear target, like Stardew's bundles: "Dock lamps for the night fishers", "A new boat for a family". Finished projects appear in the world and people use them. A goal, never a bottomless money sink. |
| **Quiet kindness** (food left at a door, a neighbour's boat mended) | No reaction at the time. Days later, an unexpected thank-you arrives with Penny: a family recipe, a rare seed, handmade furniture. Not every time, never predictable. |
| **Helping someone in need** | Opens scenes and quests, and that person helps back later (Tobi mends for free in an emergency, a fisher shares where a rare fish bites). |
| **Sharing a harvest** instead of letting it spoil | Hearts with several people at once; now and then seeds come back as a better crop. |
| **Releasing small fish** (an optional choice on a small catch) | Days later bigger fish, or more rare fish, at that spot. The sea held in trust, taught by a reward, never a scolding. |
| **Lost things** (a wallet, a ring, a letter found now and then) | Return it to its owner, who thanks you later through Penny. Lost things cannot be sold, so the game never tempts. |
| **Visiting a lonely or sick neighbour** | Bringing a meal opens that person's story. |
| **The Sharing Moon** (one moon cycle each Driftfall) | Suppers at sunset at the harbor, open to everyone; each family brings a dish from its own tradition. Recipes are swapped, everyone grows a little closer, and a community lantern is added to the Lantern Festival. |

**How the game answers.** A direct kindness gets a warm word and a small smile or heart from the person
helped ("Thank you, dear. May your nets be full."), never "+10" or any number. **Memories**, a page in
the Log, keeps thank-you letters and short stories told from the helped person's side: no count, no
percentage, no reward for filling it. Quiet kindness reaches Memories only later, by letter. **At the
ending**, the people in Memories come to the Moonwell and help; there is no bad ending, and repeating a
kindness never stacks (each person has one meaningful moment), so kindness cannot be farmed.

**Values in the right moment.** Rare, one or two lines at most, only when the moment fits, and never
stopping the player:

- A Muslim fisher says "Bismillah" softly when hauling nets, and "Alhamdulillah" at a good catch; it is
  simply his habit, never explained.
- After a storm wrecks a crop, an old neighbour remembers how the harbor shared through hard years
  (patience and gratitude).
- A letter from Wren: "A smile and a helping hand are charity too."
- The keeper or Anwen, when the player releases a fish: the sea is given to us in trust; take what you
  need. This ties into the theme of listening (the beacons' static is what happens when no one
  listens to the sea).
- A prayer mat is ordinary cabin furniture with the same Comfort as any other piece, and no bonus.

**Rules for writing:**

1. Show values through behaviour; never preach.
2. Lines that sound like a saying are a character's own words, not quotations. No verse of the Quran
   becomes an item, is sold or thrown away. **The owner reviews every line touching any faith** before a
   release.
3. Muslim characters have varied jobs (a doctor, a boatbuilder, a shopkeeper, a researcher), not only
   fishers and grandmothers.
4. **No amulets, offerings or worshipped creatures.** Gear gives bonuses through its materials and
   craft, never through luck or protection; the in-game word "offering" goes (Beacon One's
   "offerings" become "supplies" in 0.6.1); the great creatures (Hum, the Wayfin, the sea itself) are
   created beings, never gods.
5. The game has no alcohol, pork or gambling (checked 8 December 2026); keep it so.

**Rollout:** one small piece per version, never a big system of its own: 0.6.1 the word "offering"
replaced; 0.7 the Sharing Moon among the festivals, warm thanks and Memories; 0.8 lost things; 0.9 the
harbor giving projects with Tobi's job board; 0.10 releasing small fish with deeper fishing; neighbours'
stories and quiet kindness grow chapter by chapter, and the ending gathers them.

### Watch throughout

Phones first (one thumb, big targets, portrait and landscape); 60 fps with the near layer drawn twice
(cache the homestead, simplify it when sailing); Reduce motion for every new animation and shake; at
most one new big system per version; new ideas go into a queue for a later version, not into the
release being built.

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
3. **Every system feeds two others** (One web of systems, above): a cave find becomes a crafting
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
| Kelp | Meals, restoration, crafts, Pip's food | Compost, feed, kelp oil for fuel cells |
| Scrap metal | Engine upgrade, the glass tank | Smelted at the anchor-smith into salvage bars for chests, machines and drip coils |
| Moonglass shard | Two crafts, the mast lamps, selling | Coralcourt's glass commissions, windows, rings, lamps |
| Fish scales | The scale lamp, the mast lamps | Hull varnish (less wear in upkeep), sequins for festival boat decoration, bait |
| Shell | Ondo's seed trade, gifts | Lime for compost (better crop quality), decor, barter |
| Fish | Selling, fillets for cooking, gifts, the fish log | Quality stars that change the price, the smoker and dryer, Anwen's research, fish pens |
| **Crops** | **Selling and gifts only** | **Cooking** (soups, salads, bread from Saltwheat), processing, seeds, Nell's requests, the Driftfall show |
| Meals | Energy only | Buffs for voyages and dives (speed, finding things, Hull toughness), loved gifts |

**First step:** cooking with crops comes in 0.7.1, with the crops for every season and the new recipes.

### Counts: now, Stardew and our target

| System | Now (0.6.0) | Stardew (about) | Halcyon at 1.0 | Grows in |
|---|---|---|---|---|
| People to befriend | 7, plus Pip, Penny, Rusty, the cat | 30+ | 22–26 | every chapter |
| Lines per core person | 5–30 | 150–300 | about 190 (`docs/WRITING.md`) | 0.7 on |
| Heart scenes per core person | 0–2 | 5 to 7 | 5 | 0.7 on |
| Crops | 5, one season | 40+ and 8 fruit trees | 24 outdoor (8 in each of three seasons), Stillwater forage, underwater crops and 4 coral trees | 0.7, 0.9 |
| Fish | 13 | about 70 | 50, with 5 legendaries | every chapter |
| Cooking recipes | 4 | about 80 | 50 | every version |
| Crafting recipes | 5 | about 130 | 80 | every version |
| Processing machines | 0 | about 15 | 10 | 0.9, 0.10 |
| Ranch animals | 0 | about 10 | 7 | 0.10 |
| Cave floors | 0 | 120, then endless | 30 in three bands, then endless after 1.0 | 0.8, 0.12 |
| Cave creatures, weapons, rings | 0, 0, 0 | 40+, 50+, 30 | 24, 15, 16 | 0.8 on |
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
- **Farming:** 8 crops in each of Bloomtide, Glimmertide and Driftfall (Stillwater has forage and the
  Glasshouse, as in Stardew's winter), some regrowing, some spanning two seasons; quality from compost (made
  from kelp and scraps); drip coil tiers like sprinklers; giant crops; a seed maker; coral trees that
  fruit every season; the Glasshouse for any crop in year two.
- **Cooking:** recipes from friends' letters, Ondo, festivals and a weekly cooking programme on the
  cabin radio; meal buffs for voyages and dives; dishes as loved gifts.
- **Crafting:** recipes unlocked by skill levels (two or three per level), friends and the logbook.
  Families: storage, processing machines, drip coils, bait and tackle, blast charges for the caves,
  paths, fences and lights for the homestead, beacon flares that sail you straight to a lit beacon,
  furniture, field snacks. Every cave material has a use.
- **Processing:** about 10 machines (preserves, pickling, drying, smoking fish, kelp loom, pearl
  polisher, oil press and more, named in 0.9); processed goods sell for more and are the best gifts.
- **Deep Caves:** the way down is found by breaking rocks and coral (sometimes hidden); a stop every
  5 floors; treasure floors and swarm floors; ore nodes for the material ladder; **cave nodules** opened
  at the anchor-smith for minerals and Collections; cave-only fish in pools; three bands with their own
  look, creatures and ore; a boss every 10 floors; **hunting goals** from the aquarium keeper (defeat
  so many of a creature for a reward, like Stardew's guild); rings found and crafted.
- **Friends:** five heart scenes for core people, birthdays, gift tables, lines for every season,
  weather and heart band, a web of ties between people (`docs/WRITING.md`).
- **Festivals:** two a season with a game or contest, a shop with festival-only goods, every friend
  there with lines; names and contents decided per version.
- **Goals and quests:** Wren's logbook pages (bundles) with visible rewards in the world; daily
  requests; harbor orders with a deadline you choose to accept; Wren's secret notes; Collections
  milestones; late money goals.
- **Home:** about 150 pieces of furniture, walls and floors, outside decor, the Kettle's floors and
  rooms, the homestead layout.

### Order of work

1. **0.6.1:** the art pass (unchanged).
2. **0.7 becomes "year one complete"**, built in four parts (decided): 0.7.1 crops for every season (moved
   forward from 0.9) with more cooking and crafting recipes; 0.7.2 the harbor boardwalk (walking Lantern
   Harbor, stage A); 0.7.3 festivals, calendar, birthdays and the Lantern Harbor people's lines and heart
   scenes to the year-one target; 0.7.4 Beacon Two and
   chapter 1 with the logbook pages, the shipping crate and the Today list.
3. **From 0.8**, every version adds its share of the counts above, with the system it brings.
4. **A walkable Lantern Harbor** in two stages (decided): the boardwalk in 0.7.2, so festivals happen
   among the people; two or three walkable interiors in 0.11. From chapter 3 every new town gets a
   walkable dock street one screen long (decided 8 December 2026); after 1.0 one town is widened per
   update.

## World and story

**Lumora** is an ocean planet with a giant pale moon, **Ama**. Settlers built floating towns joined by
the **Lantern Routes**: glowing currents kept bright by seven beacons. Forty years ago the beacons went
dark in **the Quiet**; towns drifted apart and trade dried up. The coin is the Tidemark (**TM**).

**You** arrive to claim what your grandfather **Wren** left you: the Kettle and the garden raft. Grandpa
Wren (he/him) was a beacon keeper who never stopped trying. The Kettle has sat under a tarp for years.
His logbook has blank pages and a chart with seven circles.

**The goal:** relight the seven beacons with the keepers, one at a time, so the Lantern Routes glow and
the towns can visit again. Each beacon brings a town within reach. No deadline, no way to fail. A lit
route is a current that makes the boat faster and uses no fuel.

**The Lantern Festival** is held at the end of each year (end of Stillwater), and every beacon you have
lit makes it brighter.

**The secret:** the beacons stand on the song-stones of the **Tidefolk**, a shy amphibious people, and
drowned out the call of the **Wayfins**, huge whales whose migration keeps the currents alive. The ending
is no fight: you retune the beacons with the Tidefolk, the Wayfins come home, and the festival lights the
whole sea.

### Seasons and acts

Each season is **21 days** (three moon cycles of 7 days). A year is 84 days.

| Season | Act |
|---|---|
| Bloomtide | Patch the Kettle, learn to fish, meet Lantern Harbor, relight Beacon One |
| Glimmertide | Lantern Routes: beacons 2 to 4 open Fernwick and Coralcourt, the first trade runs |
| Driftfall | Salt and static: dive the Ark wrecks at Saltmarrow, learn why the Quiet happened |
| Stillwater | The festival: beacons 5 to 7, the voyage to the Moonwell, every town on the water at once |

These acts describe the full game. The builds reach them gradually (see Build plan); a player does not
need to finish an act within its season.

### People

| Who | Home | Role | When |
|---|---|---|---|
| **Marisol** | Lantern Harbor | Runs the general store; Wren's old friend; first buyer of your fish | In the game |
| **Tobi** | Lantern Harbor | Gruff shipwright; every repair and upgrade goes through his slipway. Wren towed him home after the Quiet | In the game |
| **Old Pell** | Beacon One | Wren's friend, keeper of the first beacon, tows you home | In the game |
| **Pip** | The Kettle | Grandpa Wren's lantern crab: breakfast, finds, follows you | In the game (0.5.1) |
| The harbor cat | Lantern Harbor | Naps on the crates; becomes a story pet | In the game (0.5.1); pet in 0.6 |
| **Rusty**, Tobi's dog | Tobi's shed | Dozes by the shed; later has puppies | 0.5.2 |
| **Penny**, the gull postie | Lantern Harbor | Brings a letter to the Kettle's mailbox each morning | 0.5.2 |
| **Auntie Ondo** | At sea | Travelling trader boat twice a moon cycle: recipes, rare seeds, furniture, barter | 0.6 |
| **Kiki and Bas** | Lantern Harbor | Twins with dock challenges, prizes of stickers and boat decorations; now and then mischievous | 0.6 |
| **Mira** | Lantern Harbor | Cheerful animal lover; runs the adoption house | 0.6 |
| **Nell** | Fernwick Floats | Botanist on the farm rafts: seeds for every season, garden tips, fabric | Chapter 3 |
| **Sora and Ilo** | Coralcourt | Twin glassmakers: windows, lamps, the aquarium | Chapter 4 |
| **Juno** | Saltmarrow | Salvage diver and friendly rival; teaches the crane and dive bell | Chapter 5 |
| **Dr. Anwen Ka** | Hush Atoll | Marine biologist; your fish logbook is her research | Chapter 1 |
| **Hum** | Kelp Cathedral | A Tidefolk singer; trades only by barter; holds the story's key | Chapter 6 |
| The aquarium keeper (to design) | Lantern Harbor | Sells sea companions; runs the creature collection | Chapter 2 |
| The anchor-smith (to design) | Lantern Harbor | Upgrades tools, weapons and submarine modules with cave ores | Chapter 2 |
| **Director Vale** (to confirm) | The Beacon Guild | Wants the beacons brighter because he is afraid; persuaded, not defeated | Chapter 3 |
| The last keeper (to design) | Spireback Atolls | Keeper of Beacon Seven | Chapter 7 |

Target by the ending: about 22 to 26 people. Lantern Harbor grows to 8 to 10 (two or three new
residents over the chapters), and each new town gets 3 or 4. Every person gets a distinct look
(silhouette, palette, clothes, hair, age, a prop from their work), a flaw and an arc. Fewer, deeper
people beat many shallow ones. People are of more than one faith, living well together (see Faith and
kindness).

### Every place worth returning to (decided 8 December 2026)

Today almost every person and every mission is at Lantern Harbor, so the other towns risk being
visited once for the story and then left. As Stardew's island has its own goals that keep players coming
back, **every place gets five things**: two to four people with a character sheet and an arc
(`docs/WRITING.md`); its own source of missions; a weekly reason to return (goods sold only there, a
local fish or forage, a local activity); a part in a festival; and one set of Wren's logbook pages.

| Place | People by 1.0 | Own missions and weekly reason | Chapter |
|---|---|---|---|
| Lantern Harbor | 9: Marisol, Tobi, Mira, Kiki and Bas, the aquarium keeper, the anchor-smith, two more | The request board, harbor orders, hunting goals, giving projects; the Moon Market and festivals | Prologue on |
| Beacon One | Pell | Beacon upkeep, Wren's old stories | Prologue |
| Hush Atoll | 2: Anwen and one more (to design) | Anwen's fish research: requests for rare fish, seasonal data | 1 |
| Fernwick Floats | 3: Nell and two more (to design); Director Vale visits | Seed swaps, a rare seed each week, Nell's trial garden | 3 |
| Coralcourt | 3: Sora, Ilo and one more (to design) | Glass commissions built in stages (windows, lamps, the aquarium) | 4 |
| Saltmarrow | 3: Juno and two more (to design) | Juno's salvage contracts; Ark relics for Collections | 5 |
| Kelp Cathedral | 2: Hum and one more Tidefolk (to design) | Song barter with the Tidefolk; song-pearls | 6 |
| Spireback Atolls | 2: the last keeper and one more (to design) | Big catches on rough-sea days; storm glass | 7 |
| At sea | Auntie Ondo | Her boat twice a moon cycle: recipes, rare seeds, barter | Prologue on |

That is about 26 people, inside the 22 to 26 target; about ten are still to design, two or three per
chapter.

- **Life at sea too:** each route has its own encounters (other fishers, a boat in trouble to help,
  which ties to Faith and kindness) and daily surprises of its own, so the crossing feels inhabited.
- **Towns become physical step by step (decided 8 December 2026):** from chapter 3 (Fernwick, 0.9) every
  new town gets a **walkable dock street one screen long**, built on the harbor boardwalk of 0.7.2, with
  its people standing and walking on their routines; shops and trades stay panels. Hush Atoll (chapter
  1, before the boardwalk is proven) gets its street with Fernwick. After 1.0 one town per update is
  widened (1.1 Fernwick, 1.2 Coralcourt, …). Town panels keep an illustration with the people in it.
- **Missions are spread on purpose:** a new chapter adds its town's mission source, so the harbor never
  holds every goal.

## The first season: Grandpa Wren's Kettle (built in 0.4)

**Decided:** the game starts from almost nothing, like Stardew, in our own way. The world is beautiful
from the first second; only the boat is a mess, so every repair is a visible before and after.

Rules that keep it engaging but never heavy:

- About 3 minutes of chores in a 12-minute day; the rest is sailing, fishing and friends.
- Nothing is lost for good: neglect means slower or smaller, never broken forever.
- Every chore pays (materials, crops). No busywork.
- A goal within 1 to 3 days: there is always a next repair, purchase or friend scene close by.
- One tap per action, with a thumb on a phone, and with Reduce motion on.

Day one: Grandpa's letter and key (skippable), arriving at Lantern Harbor at dusk with the Kettle half
under a tarp, Marisol's welcome ("You're Wren's grandchild? You have his eyes."), clearing the cabin
with Grandpa's scraper for the first materials, then finding the bed and sleeping (which saves).

**Decided:** medium damage. The Kettle putters around the home waters from day one; parts stay locked
until repaired. Saves from before 0.4 count the Kettle as restored.

| Part | At the start | Restored | Target |
|---|---|---|---|
| Cabin | Dirty and cluttered | Sleep, cooking and decorating | Day 1 |
| Roof pots | Grandpa's dead garden | Planting begins | Day 2 |
| Garden raft | Half covered in barnacles and driftwood | Plots cleared over time | Days 2 to 10 |
| Upper floor | Boarded up | Galley and a second room | Bloomtide |
| Engine | Coughing, home waters only | Patched, farther seas open | Days 5 to 7 |
| Hull | Leaky, capped at 70 | Hull 100 | Mid Bloomtide |
| Mast and lamps | Dark | The Kettle glows at night; ties into Beacon One | End of Bloomtide |

## Progression

- **Friendship hearts**, 0 to 10 per friend. Chat once a day, give gifts they love, finish requests.
  Hearts need 30, 70, 120, 180, 250, 340, 450, 580, 730 and 900 points in total; a chat gives 10, gifts
  40 / 20 / 8 / −10 (loved, liked, other, disliked); at most one gift a day and two a week per friend; a
  friend not chatted with for 3 days drifts 4 points a night, never below the hearts earned. 10 hearts
  take about two seasons. **Decided** (0.5.1).
  - Scenes at 2, 4, 6, 8 and 10 hearts. Perks at 3 and 6 (better fish prices from Marisol, cheaper
    repairs from Tobi, free tows from Pell). At 10 hearts each friend gives a one-of-a-kind keepsake
    (furniture). Hearts 1, 5, 7 and 9 are progress only. **Decided** 8 Dec 2026.
  - **Birthdays:** each friend has a birthday on the calendar; a gift that day gives triple points and
    does not count toward the weekly limit. **Decided** 8 Dec 2026, built in 0.7 with the calendar.
- **Skills** level 1 to 10, paced like Stardew: 100, 300, 650, 1,150, 1,900, 3,000, 4,600, 6,900 and
  10,000 XP in total; level 5 around day 5 of steady play, level 10 after about two seasons. Each level
  is a small boost; levels 5 and 8 add an ability. Fishing and Sailing now; Diving with the Deep Caves,
  Farming with the homestead, Crafting later; branch choices at 5 and 10 (Vision to 1.0). **Decided**
  (0.5.1). The numbers are estimates until the economy simulator checks them (0.8).
- **Wren's chart**: a map that fills in as you sail; the harbor, beacons, today's hotspots, lit routes,
  a star on the next goal, a row of seven beacon circles.
- **Little daily reasons**: three hotspots, one request, a morning summary with the moon and weather.
- **Wren's logbook pages** (replacing the older "beacon offerings"): small sets of things from several
  systems that visibly restore the harbor and routes (Vision to 1.0).
- **Decided:** towns stay panels (menus) for now. Lantern Harbor becomes walkable in two stages (decided 8
  December 2026; see Walking Lantern Harbor); other towns get a one-screen dock street from chapter 3.

## Lively Harbor (0.5 to 0.7)

**Decided** December 2026: before farming grows, the harbor and sea should feel alive.

Rules: every daily chore is optional and never punished; a few events done well beat many flat ones;
every tap gives something back (an item, a line, a laugh, a bit of story); new art goes through the
sprite cache and the performance budgets hold; events and letters work in every season, not only
Bloomtide.

### 0.5.1 Life (built)

Friends' routines (Marisol sweeps the dock at midday, Tobi hammers at the slipway and lunches at
Marisol's fish tank, Pell fishes at dusk, everyone home at night), chatter that notices what you did,
Pip, gulls on the harbor lamp and the mast, the harbor cat on the crates.

### 0.5.2 Surprises

- **Weather**, rolled each night: clear, cloudy, rain, morning fog. Rain (about 1 day in 5) waters the
  roof pots and the raft and makes fish bite more eagerly. Morning fog brings rarer fish and lifts
  by 10 AM. The new day grows yesterday’s watered crops before applying today’s rain.
  **Decided** 8 Dec 2026: **no storms for now.** Storms come with the far zones that need them
  (Spireback Atolls), as a gentle "rough sea" with richer catches, never damage you cannot avoid.
- **One random daily event**, picked by zone, weather and moon: dolphins to follow (faster, no fuel), a
  message in a bottle (a clue to a small treasure), a short rain, a stranded fisher to tow home (reward
  and friendship), a fish swirl (a super spot for one game hour), rare fish in morning fog, an evening
  rainbow. The Log gives the time and waters to watch, and Wren’s chart marks the location while it
  is active. Missing one costs nothing. An accepted tow can be finished on a later day.
- **Penny the gull postie** leaves a letter in the Kettle's mailbox each morning: lost letters from
  Grandpa Wren (collected in the Log; they also carry the story thread toward Beacon Two), requests,
  invitations, Tobi's funny bills. Unread letters stay in the mailbox and can be read in delivery
  order. **Decided** 8 Dec 2026: the postie is Penny; Juno stays the
  salvage diver.
- **Rusty**, Tobi's dog, dozes by the shed and can be patted. **Decided** 8 Dec 2026, so the puppy in
  0.6 has a mother players already know.
- **Save export and import** in the menu: copy a save code and paste it on another device or site.
  **Decided** 8 Dec 2026 (see Where the game lives).
- **Hidden playtest tools** behind `?debug=1`: skip to the next day, add TM, set the weather. For the
  owner's phone playtests; never visible otherwise.

### 0.6 Friends and pets

**First playable part.** Build the shared pet system, Mira's adoption house and the harbor cat's
story together. Both acquisition paths use the same capacity and boarding rules. A story pet
does not block adoption if a slot is available. When both slots are full, show capacity before
confirming and let the player board a pet with Mira or defer bringing the new one home. Test both
acquisition orders, a full boat, boarding and return, and reloads. The owner chose a single complete
0.6 playtest build that also includes the puppy, turtle, Pet Corner and the early garden changes.

**Pacing and appearance.** Give the harbor cat distinct encounters across several visits. Try an
invitation to come aboard after about one in-game week, with progress kept between visits. Start
Mira with a small rotating selection and tune the unlock and donation by playtesting. Six hearts
with Tobi is a candidate for his puppy offer. Story pets can have recognisable shapes or markings
and habits tied to their stories. Keep the practical benefits modest across both paths.

**Lantern Harbor layout proposal.** Put Mira's house on a quieter end of the pier, with a small
porch visible from the Kettle. Extend the dock enough to give her house an easy tap target.
Spread residents around their activities: Marisol at the shop, Tobi at the slipway, Mira by her
animals, and Kiki and Bas near the end of the pier or the buoy. Leave room for routines to cross.
Use the existing dock and panel interaction in 0.6. Over later versions, add homes, small bridges
and shared spaces as the harbor grows into a floating village.

- **Pip follows on request (decided 8 Dec 2026).** Pip stays in his usual spots aboard by default.
  Interacting with him offers **Follow me**. While he is following, the player can ask him to stay
  again. His breakfast and finds still work when he is staying.
- Auntie Ondo, Kiki and Bas, Mira (see People). All use the same hearts, gifts, cards and routines.
  Ondo stops at alternating Shallows anchorages on moon-cycle days 3 and 6, 8 AM to 7 PM.
  Her stock includes a shell barter for seeds, Shallows broth, a Stormglass lantern and a rare sea
  parrot on some visits. Kiki runs a timed trip to the buoy with no deadline. Bas shows interest
  in blue fish, then leaves a sticker by the Kettle's cabin bench.
- Heart scenes at 6 and 8 hearts for Marisol, Tobi and Pell.
- **Pets, two ways.** **Decided.**
  - Story pets, free and one of a kind, each with a special trait: the harbor cat (feed it for a few
    days and it moves aboard; small morning gifts; sleeps on the bed), one of Rusty's puppies (offered by
    Tobi after his six-heart scene; rides on the deck, barks at floating finds and fishing hotspots), a sea
    turtle rescued from a net in a daily event from day 9 onward (lazes in the roof garden, keeps roof moss off, finds shells).
  - Mira's adoption house at Lantern Harbor: "adopt", not "buy", with a small donation in TM. Pick kind
    and colour: cats (orange, tabby, black, calico), dogs (small, fluffy, spotted), turtles (green,
    brown); later rabbits, a parrot, harbor chickens. Residents change each moon cycle. Small general
    bonuses (energy, comfort); special traits stay with story pets. Auntie Ondo sometimes brings a rare
    one (a sea parrot that repeats words).
  - Pets never die and never run away; a hungry pet only sulks. You name them, pet, feed and play.
    Pet beds, kennels and a small pond are furniture.
  - **Space, decided 8 Dec 2026:** 2 pets aboard at first; Tobi can build a **pet corner** (a
    restoration-style job: 450 TM before friendship discounts, 8 driftwood and 3 kelp, after a galley
    repair and four hearts, done overnight) for a 3rd. More space only when the Kettle
    grows (third floor, 0.11). Extra pets stay with Mira and come back any time. Pip does not count.
  - Pets are separate from the ranch animals (0.10), which stay original sea creatures.

**Early income and garden.** Garden sales are the dependable first income loop. Marisol gives ten
Bubble radish seeds, the cleared roof offers four pots, and the raft starts with six open plots.
A baseline ten-radish harvest sells for 320 TM after four watering days. Another ten seeds cost
150 TM, leaving 170 TM from the sale. Fishing and harbor requests can earn money the same day.
Show seed cost, watering days and crop sale price at the shop, and link from the Garden to the
produce sale. Each bed has a tab, available actions appear ahead of the plots, covered raft
sections can expand, and fertilizer goes in a collapsed section. New games opt in to fertilizer.

After the first produce sale, Tobi offers a roof drip coil for 320 TM before friendship discounts
and two driftwood. It is an overnight job and waters four roof pots at dawn, with no raft effect.
Price, savings after early expenses, and a 20 TM recovery path are first-build playtest cases.
Larger irrigation, farming skills, processing and seasonal crops are planned for 0.9 (Homestead).
Ranching is planned for 0.10.

### 0.7 Festivals and Beacon Two

**Decided** 8 Dec 2026: 0.7 is built as "year one complete" in four parts (0.7.1 crops and recipes,
0.7.2 the harbor boardwalk, 0.7.3 festivals and lines, 0.7.4 Beacon Two); see the Build plan, the Depth
plan and Walking Lantern Harbor.

### Walking Lantern Harbor (decided 8 December 2026)

Built the way the cabin is (0.5.3): its own scene and camera, the same walking (`walkTo`), cached
people and buildings, the same action buttons.

- **Stage A, the boardwalk (0.7.2):** step off the Kettle when docked and walk left and right along a
  boardwalk about three screens long: Marisol's shop, Tobi's slipway, Mira's house, the request board,
  Penny's post nest, the musholla, the chapel and the festival square. Friends stand and walk there on
  their routines. Buying and selling stay in the panels (they work well on a phone); a door or a talk
  opens them.
- **Stage B, interiors (0.11):** two or three buildings to walk into, Marisol's shop first; the others
  stay panels with a picture.
- **Watch:** the canvas budget (cache the boardwalk like the cabin), tap targets for doors and people
  on a small phone, routines at every hour, Reduce motion.

**Decided** 8 Dec 2026: the game has no weekdays, only the 7-day moon cycle, so weekly events follow
the moon instead of named days.

- **The Moon Market**, a night market on every full moon: lanterns, food stalls, its own music, every
  friend there, rare goods, and it buys anything at a fair price.
- **The New Moon Fishing Contest**: on each new moon, the heaviest fish caught before noon wins a trophy
  for the cabin.
- **The Bloomtide Flower Festival on day 14**: the harbor decorated, a boat beauty contest judged on the
  roof pots and decorations, a petal-catching mini-game, exclusive furniture, and the rare seed stall
  (pearlberry). **Decided** 8 Dec 2026: this merges the older "Bloom Market on day 8" into one spring
  festival.
- **A calendar** in the Log: festivals, markets, contests and friends' birthdays.
- **The Sharing Moon** in Driftfall, warm thanks for kindness, and the **Memories** page in the Log (see
  Faith and kindness under Vision to 1.0).
- Birthdays and 10-heart scenes with keepsakes.
- **Beacon Two** and the first **Lantern Festival**. Penny's letters from Grandpa Wren lead the way past
  Moonglass Flats; lighting Beacon Two opens a second Lantern Route. At the end of Stillwater the harbor
  holds the Lantern Festival, as Marisol hoped in her 4-heart scene ("maybe we could have a little
  festival, just the harbor, to start"); each lit beacon makes it brighter. **Decided** 8 Dec 2026: the
  main story advances in this version so players are not stuck at "next update" for long.
- **Exploration prototype (proposed).** Extend the route past Moonglass Flats toward Beacon Two.
  Try one optional sea cave and trial full throttle on the new stretch. See
  [Exploration and repeat visits](#exploration-and-repeat-visits) and [Sailing speed](#sailing-speed).
  The cave is optional for the main story. Keep the festival and Beacon Two milestones in scope.

## Story steps in later versions

**Decided** 8 Dec 2026: every version from 0.7 on moves the main story one step, so the goal never
stalls. The chapters are in **Vision to 1.0**; which version builds which chapter is in the Build plan.

## Homestead: farming and ranching aboard (0.9 Homestead, 0.10 Ranch)

Goal: the same "one more day" pull as Stardew, from crops that grow while you sleep, goods you process
for more, and money you put back in. A day here is 12 minutes (Stardew about 14); seasons are 21 days
instead of 28, so milestones move about 0.75 times as many days. Roughly 1 TM ≈ 0.6 g, and each plot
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
  coop, machines  crops          crops          cabin, galley, workshop, storage
 ~~~~~~~~~~~~~~~~~~~~~~~ waterline ~~~~~~~~~~~~~~~~~~~~~~~
  ray pen, oyster cages, kelp lines              (the underwater layer, 0.10)
```

- **Walk it like the cabin.** Step from the cabin onto the deck and the raft in a zoomed view of its
  own (the same approach as the 0.5.3 interior): tap a plot to act, swipe along a row to water, a small
  tool bar at the bottom. The garden panel stays as a shortcut ("Water all").
- **Underwater layer** under each section: kelp lines, oyster and pearl cages, pens for water animals,
  reached by a dive ladder with a simple helmet. The deeper seabed is reached by submarine and belongs
  to the Deep Caves, not the daily farm.
- **Sections** are bought from Tobi one by one (coin plus materials, built in 1 to 2 days) and laid
  out freely (plots, coops, machines, chests, decorations). Grandpa's raft (24 spots in the game today)
  is the first; a Glasshouse section, safe from season change, comes in year two. At most 4 or 5
  sections, so the boat still reads well on a phone.
- **Where you anchor tonight matters:** Lantern Harbor (shops and friends, no bonus), Coral Mesas (warm
  water: tropical crops and oysters grow faster), Moonglass Flats (glowing crops and moon pearls),
  Fernwick Reeds (rich mud at low tide: bigger harvests, happier animals).
- **The sea in the garden:** high tide waters the lowest row, low tide uncovers rock pools with shells
  and rare seeds, rain waters everything, the full moon speeds glowing crops, fog lifts quality.
- **Layout puzzle:** drip coils with patterns (a row, then 3×3), gull scarecrows with a reach (the gulls
  already in the game nibble crops now and then), section shapes.
- **No penalty for size:** a bigger homestead does not slow the Kettle or burn more fuel. The camera
  pulls back a little as she grows; at sea the homestead is one cached picture, drawn simpler when far.
- **Storage:** chests made from driftwood, placed anywhere, coloured and labelled; a galley cupboard;
  crafting and cooking take from every chest aboard; "Stow all" sends items to chests that hold the
  same kind. The Bag and the fish hold stay and grow by upgrades. Never a new pressure (decision 14).

### Crops

Bloomtide. The first five are in the game since 0.4 (`CROPS` in `js/03-legacy-data.js`); pearlberry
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
Eight outdoor crops in each of three seasons, as in Stardew; Stillwater has forage, the underwater
crops and, from year two, the Glasshouse.

| Season | Crops |
|---|---|
| Bloomtide | The six above, plus **Sea pea** (regrows on a trellis net) and **Mist tulip** (a flower) |
| Glimmertide | **Sunmelon** (big), **Bramble berry** (regrows), **Glass tomato** (regrows), **Ember pepper** (regrows), **Tidecorn** (Glimmertide and Driftfall), **Saltwheat** (Glimmertide and Driftfall; flour for bread), **Starflower** (flower; flavours sea honey), **Lantern gourd** (festival lanterns) |
| Driftfall | **Moonpumpkin** (big), **Cran-kelp** (regrows), **Duskgrape** (regrows; cordial and jam), **Honey tuber**, **Copper beet**, **Ink aubergine** (regrows), **Pearl artichoke** (rare, from Ondo), and Tidecorn and Saltwheat carried over |
| Underwater (from 0.10) | Oyster cages (pearls), kelp lines (feed), sea grapes, a sponge garden (crafting), coral cuttings (decor and gifts), all year |
| Coral trees (from 0.9) | **Blushfruit**, **Lanternplum**, **Saltlime**, **Pearlfig**: planted once, they fruit in their season for years, like Stardew's fruit trees |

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
| Cordial press | Farming 8 | Fruit to cordial 3×, vegetables to juice 2.25× (no alcohol) | 4 to 6 days |
| Composter | Farming 1 | Kelp and scraps to compost (three grades) | 1 day |
| Dryer | Farming 3 | Fruit, mushrooms and fish dried, 1.5× and keeps | 1 day |
| Seed maker | Farming 5 | Any crop back to seeds | Overnight |
| Oil press | Farming 6 | Sea truffles and seeds to oil | 6 hours |
| Pearl polisher | Fishing 6 | Pearls to polished pearls (a top gift and Collection) | 1 day |

### Ranching (decided: original sea creatures with familiar roles)

Animals live on the homestead, some on deck and some in the water under it. They can be named, have a
nature (cuddly, shy, greedy), have young, swim out on sunny days, and never die or run away; an unfed
animal only makes nothing tomorrow. A short daily touch each (pet a Puffhen, brush a Fluffray, fill
the feeder) raises hearts and product quality.

| Animal | Lives in | Gives | Familiar role |
|---|---|---|---|
| Puffhen | Shell Coop (deck) | Puff egg | Chicken |
| Cloudhen (rare) | Shell Coop, upgraded | Cloud egg, very valuable | Rare chicken |
| Milk snail | Kelp Barn (deck, on the raft posts) | Snail milk | Cow |
| Fluffray | Ray pen (underwater) | Fluff for the loom | Sheep |
| Honeyjelly | Jelly bell (underwater) | Sea honey | Bees |
| Snoutseal | Seal pool (underwater) | Sea truffles and pearls dug from the seabed on fair days | Truffle pig |
| Lullatee (late) | Lagoon pen (underwater) | Sea cream | Large cow |

Oyster cages and kelp lines are underwater crops, not animals.

**Products, deeper (decided 8 December 2026):** every product has star quality from the animal's hearts
and care; at 5 hearts an animal also gives the large kind (large Puff egg, rich snail milk). Puffhens
now and then drop a puff feather (crafting, gifts). Sea honey takes the flavour of the nearest flower
(Starflower honey, Mist tulip honey) and the price with it. Sea truffles go to the oil press, sea cream
churns to butter, fluff goes to the loom for cloth that Ondo turns into clothes.

| Building | Upgrades |
|---|---|
| Shell Coop | Small (Puffhen), big, deluxe (Cloudhen, incubator, auto-feeder) |
| Kelp Barn | Small (Milk snail), big, deluxe |
| Ray pen, seal pool, lagoon pen | Each in two or three sizes |
| Jelly bell | One per section |
| Kelp feeder | Turns the kelp lines into feed automatically (like a silo) |

Earlier numbers to start from: Shell Coop 2,400 TM, 20 driftwood, 6 scrap; Kelp Barn 3,600 TM, 30
driftwood, 10 scrap, 2 glass; Puffhen 450 TM, grown in 3 days, then a Puff egg (28 TM) a day; Milk
snail 900 TM, grown in 5 days, then snail milk (70 TM) a day; at 5 hearts large products; 1 feed a day
from free kelp lines or 12 TM at Marisol's; a coop with four hens costs about 4,200 TM and pays back in
about 20 days when the eggs become custard. The simulator tunes them.

### Tools (upgraded at the anchor-smith's with cave ores, away one night)

Five tiers, as in Stardew: **basic, Reefcopper, Glimmer iron, Moonsilver, Songsteel** (the material
ladder in Vision to 1.0). From Reefcopper on, a tool can be **held to charge** and reach a bigger
area, and every tier costs less energy per use. Each tier looks different.

| Tool | Basic | Up to Songsteel |
|---|---|---|
| Watering can | 1 plot | 3 plots, 5, a 3×3 square, a 5×5 square; refilled from the sea at the raft's edge |
| Seed basket | 1 plot | A whole row at once |
| Kelp sickle (new) | Cuts one kelp line or weed | A wide sweep; harvests kelp lines and grass for feed |
| Scraper (already upgrades twice) | Debris | Coral and wreckage on new sections, faster |
| Brush and pail | One animal at a time | Faster, more hearts |
| Rod (already in the game) | Driftwood rod | Takes bait, then one tackle slot, then two |
| Submarine drill (a module, 0.8) | Soft coral and rock | Every ore band in the caves |

### Crafting recipes (target about 80 by 1.0, decided 8 December 2026)

Recipes come from skill levels (two or three per level), friends' letters, the logbook and Ondo. The
workbench takes materials from every chest aboard.

| Family | Examples |
|---|---|
| Storage | Chest, big chest, the galley icebox, seed box |
| Garden | Drip coil in three tiers (like sprinklers), compost in three grades, gull scarecrow and its deluxe kind, trellis net |
| Fishing | Bait, scent bait (draws one kind of fish), magnet bait (draws treasure), tackle (spinner, steady float, treasure hook), crab trap, fish pen |
| Caves | Blast charge (small, big), Hull repair kit, flare and torpedo ammunition, sonar buoy (shows the way down) |
| Travel | Beacon flare (sail straight to a lit beacon), fuel cell from kelp oil |
| Homestead | Paths, fences, lamps, bridges, signs |
| Rings | 16 sea-glass and metal rings: wider pick-up reach, a stronger Hull, light in the caves and more; bonuses come from material and craft |
| Food for the road | Sailor's biscuit and other field snacks |

### Farming skill (crops and animals together)

XP per harvest is about 1 + sell price ÷ 25. Level 1 kelp compost; 2 expanded irrigation and
custard churn; 3 tide feed; 4 pickle jar; **5 choose Tiller (+10% crop prices) or Rancher (+20% animal
goods)**; 6 large drip coil (a whole shelf) and cheese press; 8 cordial press; **10 a second choice**:
Tiller splits into Preserver (+30% processed goods) or Green Hand (crops grow 10% faster), Rancher into
Coop Keeper (animals warm up faster) or Sea Shepherd (chance of double goods). **Decided:** a choice can
be changed at Beacon One with Old Pell for about 1,500 TM.

### Making farming and ranching feel like Stardew (decided 8 December 2026)

Today the garden is played through a panel (4 roof pots, 24 raft spots, 5 Bloomtide crops, watering,
rain, withering, the drip coil); there is no quality, compost, giant crop or pest yet, and no ranch.
What makes Stardew's farm fun, and how ours gets it:

**Farming**

1. **Physical from 0.9:** walk the raft, tap a plot, hold the watering can to charge a wider area. The
   big-button panel stays as a choice on phones.
2. **A layout puzzle:** drip coils water 3×3, then 5×5; gull scarecrows cover a radius; trellis nets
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
9. **A physical routine:** walk into the coop, pet each animal, fill the feeder, pick up eggs and milk
   by hand.
10. **Small events:** a birth in the night (the player names the young), animals swimming out on fair
    days, the Snoutseal digging up sea truffles.
11. **Automation in steps:** the auto-feeder in deluxe buildings, a collecting net (like the
    auto-grabber), then the crab helpers' hut; the daily work starts full and grows lighter, as in
    Stardew.

### Year-one pacing targets

| Our day | What happens | Stardew equivalent |
|---|---|---|
| Bloomtide 1 | Arrive, clear the cabin, sleep | Spring 1 |
| Bloomtide 2 | Roof pots and the first raft plots, 10 radish seeds | Spring 1, 15 parsnips |
| Bloomtide 5–7 | First harvest; engine patched | Spring 5 |
| Bloomtide 6–10 | Clearing the raft; Save for the first roof drip coil | Spring 8–13 |
| Bloomtide 10–15 | Beacon One usually lit | |
| Bloomtide 14 | Flower Festival, pearlberry seeds | Egg Festival |
| Bloomtide 14–18 | Shell Coop; Farming 4, pickle jar (for a new game once 0.10 is out) | Late Spring |
| Glimmertide | Summer crops, Kelp Barn, Farming 6 | Summer |
| Driftfall | Farming 8, cordial presses, second raft extension; money flows | Fall |
| Stillwater | Crops rest; animals, fishing, the Lantern Festival | Winter |

Daily income targets: about 150 TM in week one, 600 in week three, 1,400 in Glimmertide, 2,600 in
Driftfall; the farm's share grows from about 20% to about 60%.

### How we keep it balanced

1. **Economy simulator**: a script plays 84 days as a farmer, a fisher and a mixed player, and checks
   each milestone lands within 3 days of its target, no loop makes endless money, and no style falls far
   behind. **Decided** 8 Dec 2026: built with 0.8 at the latest (the Deep Caves add a new money flow), and used to re-check the 0.5.1
   skill and friendship pacing.
2. All numbers in data tables.
3. Hidden playtest tools (0.5.2).
4. The owner's playtests: "too slow" or "too easy" and the numbers get tuned.

## Build catalogue (decided 8 December 2026)

Every building, every tier, what it adds, what it costs and when it opens, in one place, like Robin's
shop in Stardew; in the game it is **Tobi's job board** (one job at a time, Upgrading and building).
Costs are **starting numbers** scaled from Stardew's (about 0.6×); the economy simulator (0.8) sets the
real ones. "Bars" are salvage bars (smelted scrap) or the cave metals of the material ladder.

**The Kettle** (each stage opens something to do, not only a new look):

| Build | Adds | Cost (start) | Days | Opens |
|---|---|---|---|---|
| Restoration jobs | Galley, engine, hull, mast lamps, roof drip coil, Pet Corner | In the game | 1 | In the game |
| Stern deck | Room for the smoker and an outdoor workbench, 4 pots | 6,000 TM, 60 driftwood, 20 salvage bars | 2 | 0.9 |
| Loft (floor three) | A room of the player's choice and a terrace of pots | 25,000 TM, 120 driftwood, 30 salvage bars, 10 moonglass | 3 | 0.11 |
| Pantry cellar (in the hull) | Ages cheese and cordials for higher quality (no alcohol) | 40,000 TM, 20 Glimmer iron bars | 3 | Year two |
| Roof glasshouse | 12 pots safe from the season | A logbook reward, like Stardew's greenhouse | 2 | Year two |
| A room's purpose | Choose or change: workshop, aquarium, pet room, small glasshouse, study | 2,000 to 8,000 TM to build; changing a purpose later 500 TM | 1 | 0.11 |

**Rooms and their effects:** workshop (crafting uses a little less material), aquarium (live fish you
caught on show, Comfort), pet room (one more pet place), small glasshouse (pots safe from the season),
study (a little faster XP from reading Wren's notes).

**The homestead:**

| Build | Tiers and what they add | Cost (start) | Days | Opens |
|---|---|---|---|---|
| Grandpa's raft | 24 spots; lashed to the Kettle in the story | Free | 0 | 0.9 |
| Raft section | More room; 4 or 5 sections at most | 5,000, then 10,000, then 20,000 TM, with driftwood and salvage bars | 2 | 0.9 |
| Glasshouse section | Any crop in any season | A logbook reward | 2 | Year two |
| Shell Coop | Small (Puffhen) → big (more hens, incubator) → deluxe (Cloudhen, auto-feeder) | 2,400 → 6,000 → 12,000 TM, with driftwood and bars | 2 | 0.10 |
| Kelp Barn | Small (Milk snail) → big → deluxe (auto-feeder) | 3,600 → 7,500 → 15,000 TM | 2 | 0.10 |
| Ray pen | Two sizes (Fluffray) | 5,000 → 11,000 TM | 2 | 0.10 |
| Seal pool | Two sizes (Snoutseal) | 6,000 → 12,000 TM | 2 | 0.10 |
| Lagoon pen | Two sizes (Lullatee) | 9,000 → 18,000 TM | 2 | Late, 0.10 |
| Fish pen | Holds 3 fish, then 7, then 10, each step after the fish ask for an item (like Stardew's ponds) | 3,000 TM | 1 | 0.10 |
| Kelp feeder | Turns kelp lines into stored feed (like a silo) | 300 TM, 20 driftwood | 1 | 0.10 |
| Storage barge | Room for machines and chests (like a shed), then a big one | 9,000 → 18,000 TM | 2 | 0.9 |
| Crab helpers' hut | Pip's cousins harvest nearby crops and fill a chest (like junimo huts) | 20,000 TM, 20 Moonsilver bars | 2 | After the ending |

Crafted at the workbench, not built: the jelly bell (Honeyjelly), rain barrel (refills the watering
can), drip coils, chests, machines.

**Tools at the anchor-smith** (away one night): Reefcopper 1,200 TM, Glimmer iron 3,000, Moonsilver
6,000, Songsteel 15,000, each with 5 bars of that metal (Stardew: 2,000, 5,000, 10,000, 25,000).

**Rules:** buildings on the homestead **move freely at no cost**, can be **painted** in a few palettes
once built, and every tier looks different; build costs rise per section so growth is a choice.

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
hearts, free at 6). The scraper upgrades twice. *Later variety:* rust in Driftfall and Stillwater, a
rare seabird nest with an egg or feather to gift.

## A day

One day runs **12 real minutes**, from 6:00 to 2:00 (`S.time += dt / 0.6`). **Decided** 8 Dec 2026:
12 minutes stays; all pacing is tuned on it. Wake, eat, tend the boat and garden, sail out, fish and
gather, dock at the harbor to sell, gift and take requests, then craft, cook and decorate in the evening;
night fishing pays more. Sleep in a bed to save the day. Passing out at 2:00 means a tow home.

## Resources

- **Gather:** fishing (fish, kelp, scales, fillets), floating finds (driftwood, scrap, glass bottles,
  kelp), the garden, upkeep (shells, moss, guano), later trading.
- **Process aboard:** cooking and crafting now; smoker and the farm machines later.
- **Make:** meals that restore energy, materials, furniture, gear.
- **Spend:** repairs and upgrades, decor (Comfort), beacon offerings, pets, raft buildings.

**Soft pressures, decided 8 Dec 2026:** the game keeps **energy, fuel and hull** and nothing else. The
earlier ideas of a pantry, fresh water, a shaped hold grid and fish freshness are **dropped**: they add
bookkeeping and stress to a game that has become cozier, and they are awkward on a phone. Bag space can
grow through upgrades instead. If one comes back, it is as an optional upgrade, never a new way to lose.

**Prices (later, with trading):** selling more than 10 of one species in a day lowers its price 5% per
extra fish; demand recovers 20% a day. Commissions on the trade board pay 1.5 to 3×. The Moon Market
buys anything at a fair price.

| Town | Buys high | Sells |
|---|---|---|
| Lantern Harbor | All fish, meals | Bait, fuel, basic tools |
| Fernwick Floats | Fish, rope | Seeds, produce, cloth |
| Coralcourt | Shells, coral, pearls | Glass, lamps, pigments |
| Saltmarrow | Food, rope, oil | Scrap, engine parts |
| Hush Atoll | Rare specimens | Star charts, sonar |
| Tidefolk | Barter only | Song-pearls, recipes |

## Ship building

The Kettle grows at Tobi's slipway, a little and never into a giant; the homestead grows beside her
as raft sections (see Homestead). **Decided:** at most three floors
plus a usable roof, each narrower than the one below; the leftover roof of each floor becomes a terrace
for pots. A fourth floor would force the camera back and shrink everything on a phone. The third floor
gets a phone mock-up, upright and sideways, before it is built.

| Stage | Looks like | Usually |
|---|---|---|
| Inherited | Floor one dirty, floor two boarded up, roof garden dead | Day 1 |
| Restored | Floor two open, roof garden alive, mast lamps lit | Bloomtide |
| Stern deck | A little longer: room for the smoker and an outdoor workbench | Glimmertide |
| Loft (floor three) | A small loft or wheelhouse plus a terrace of pots | Late Driftfall |
| Pantry cellar | Ages cheese and cordials for quality | Year two |
| Roof glasshouse | 12 pots safe from season change | Year two |

Upgrade tracks: engine (patched, then the Tidal engine; a wind sail later), rod and line, lamp (night
fishing), sonar, crane and dive bell, nets and anchor (catch while idle), hull plating, bag space.

### Sailing speed

The engine patch already opens the waters past the Shallows. The Tidal engine already raises base
top speed by 35%. Lit Lantern Routes already boost speed and save fuel.

**Proposed for the 0.7 route playtest.** Give the Tidal engine a player-controlled full-throttle mode
for open crossings, with extra fuel cost. Cruise is the comfortable pace for spotting finds and
lining up for docks. Keep the dock prompt easy to catch when approaching at speed, support touch
and keyboard, and keep the same braking and control feedback with Reduce motion enabled. Running
low on fuel follows the existing sailing rules.

**Engines and boosts (decided 8 December 2026):**

| Engine | Speed | Comes with |
|---|---|---|
| Sputter engine | 1× | The start |
| Tidal engine | 1.35×, uses less fuel | In the game |
| Current engine | 1.6× | Reefcopper (0.8) |
| Gale engine | 1.85× | Glimmer iron |
| Moon engine | 2.1× | Moonsilver |
| Song engine | 2.4×, rides the beacons' light | Songsteel |

- **Full throttle:** hold to go faster for more fuel (the proposal above, from 0.7.4).
- **Kelp-oil boost:** a crafted fuel cell gives 5 to 10 seconds of turbo.
- **Current lanes:** visible streaks on the sea give free speed to whoever steers into them.
- **Sails:** on windy days the Kettle's mast carries a sail and sails without fuel (ties to weather).
- **Beacon flare:** sail straight to a lit beacon, like Stardew's totems.
- **Cozy rules:** at boost speed floating finds cannot be picked up (fast or curious, the player
  chooses); the dock prompt stays easy to catch; speed streaks are reduced with Reduce motion; the
  boost button appears only at sea, through `actions()`.

Measure the same crossing with the patched engine, the Tidal engine at cruise and full throttle,
and a lit route. Include time, fuel used, missed landmarks, and whether the player can dock on
the first approach. Tune the speed gain, fuel cost, and control placement after the phone playtest.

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

**Interior presentation (0.5.3).** The door switches to an interior camera, with warm lighting,
quieter waves, and the view outside contained within windows. The bedroom, galley, and workshop
keep their relative positions so the ladder and decoration slots stay easy to locate. The door in
the workshop leads outside, alongside the Go out button. Reduce motion removes the door fade.
Playtest how easily people find the exit, bed, and ladder on a small phone before trying a tighter
room-by-room camera.

## The sea

The 7-day moon cycle already shapes catches and appears in the HUD. The broader tide system is
planned for later. The sea cave is a proposal for testing tidal access at one location first.

| Zone | Opens with | Tide and moon | Signature finds |
|---|---|---|---|
| Lantern Shallows | Start | Always open | Glassfin, kelp, driftwood |
| Coral Mesas | In the game | Warm lagoons | Velvet ray, coral |
| Moonglass Flats | In the game | Glass blooms at night | Moonscale bream |
| Fernwick Reeds | A beacon | Low tide shows the mudflats | Puffcod, clams, seeds |
| Saltmarrow Wrecks | Crane | Low tide exposes the Ark hulls | Scrap, engine parts, relics |
| Kelp Cathedral | Dive bell | Dark below | Lantern eels, song-pearls |
| Spireback Atolls | Beacon 5 | Rough-sea days are rich | Starback tuna, storm glass |
| The Moonwell | Story | Only at the year's end | The Wayfins, the ending |

### The chart: a network of routes (decided 8 December 2026)

One long line would be too far: today the whole world is 6,400 units, under a minute end to end with
the Tidal engine; seven beacons on one line would take about seven minutes of a 12-minute day. So the
world becomes **short routes joined at junctions**, like Stardew's maps joined at their edges. Sailing
stays left and right.

```
                    Fernwick (B3, 0.9)
                         |
  Coralcourt (B4) — HARBOR — Beacon One — Mesas — Flats — Hush Atoll / Beacon Two (0.7.4)
        |                                         |
  Spireback (B7)                         Saltmarrow (B5) — Kelp Cathedral (B6)
                    … the Moonwell (1.0), open at the year's end
```

The East route is today's world, extended to Beacon Two. The Deep Caves open under the breakwater between
the harbor and Beacon One, so a dive needs no long trip. Positions are a proposal to tune.

**Rules that keep it easy:**

1. **Left is always toward home, right always onward**, on every route, without exception.
2. **Few junctions, two choices at most,** each a named buoy with a lantern. Sailing past goes straight
   on; turning needs a big button ("Turn to Fernwick", through `actions()`), so nobody turns by mistake.
   A turn plays a short fade and the chart's animation, about a second.
3. **Each route lasts about 1 to 1.5 minutes at cruise,** with something to find about every 20 seconds.
4. **A small route bar** at the top shows where you are, the next stop and the time to it
   (`Harbor ◀──●──▶ Beacon Two`); the ★ goal points the way ("← Harbor · 40 s", "Turn at the Twin Buoy").
5. **Sail from the chart:** tap a known place on Wren's chart and the Kettle sails there at cruise;
   stop any time; floating finds still pass by. This helps phones most.
6. **One new route per chapter**, so the player learns them one at a time.
7. **Each route has its own name banner on entry, sea colour, sky and music.**
8. Running out of fuel or energy still means a tow home.

**Not only left and right:** fishing, the homestead's underwater layer and the cave floors go down;
tides open shortcuts through reefs; wrecks, tidal caves and Wren's secret notes hide at route edges.

**What opens when (decided 8 December 2026).** As in Stardew, the home waters are open from the start and
special places are locked behind progress. Main places open with the story; side places open with
tools and upgrades, so an upgrade is rewarded with somewhere new.

| Place | Opens |
|---|---|
| Lantern Shallows, the harbor, Beacon One | From the start |
| Coral Mesas, Moonglass Flats | When the Kettle's engine is patched (in the game) |
| The tidal cave, Hush Atoll, Beacon Two | Chapter 1 (0.7.4), led by Wren's letters |
| The Deep Caves | Chapter 2 (0.8), with the Teacup; deeper bands by depth and material |
| Fernwick | Chapter 3, after Beacon Two is lit |
| Coralcourt | Chapter 4 |
| Saltmarrow Wrecks | Chapter 5, with the crane |
| Kelp Cathedral | Chapter 6, with the dive bell |
| Spireback Atolls | Chapter 7, after Beacon Five is lit |
| The Moonwell | The ending, only at the year's end |
| Side places (to design per route) | Tools and upgrades: a reef gap for the Reefcopper scraper, a wreck against the current for the Current engine, a hidden islet reached under sail |

**Less back and forth:** the homestead travels with you (anchor and sleep in any town), beacon flares,
lit routes 1.5× faster, and the engine ladder and boosts (Sailing speed).

**Code:** today one world (`WORLD`, `ZONES`); each route gets its own data (length, zones, docks,
junctions) and the save keeps the current route; old saves move to the East route. **Prototype first in
0.7.4 with 2 routes and 1 junction;** the owner checks on a phone: "can I reach Beacon Two and come home
without getting confused?" Only then do more routes follow the same pattern.

### Exploration and repeat visits

The goal is the familiar daily rhythm that makes Stardew's map satisfying. Let players learn a
place, make their own plans around it, and find a reason to return. Each stop should have a
recognisable landmark from the water, an activity worth the detour, and something that can vary
with time, tide, season, or the people there. Make clues available through existing systems such as
Wren's letters and dockside chatter. Record discovered stops on Wren's chart.

**Proposed rollout**

| Version | Exploration scope |
|---|---|
| 0.6 | Auntie Ondo's travelling boat as a changing stop within the existing waters (built). |
| 0.7 | One crossing beyond Moonglass Flats and one optional tidal cave on the way to Beacon Two. |
| 0.8 | The Deep Caves below the harbor, by submarine. |
| 0.9 | Fernwick Floats and Fernwick Reeds; anchorages for the homestead. |
| Later | One new stop per chapter, each with its own activity, as in Vision to 1.0. |

**First cave playtest.** A letter from Wren hints at a visible cave mouth. At low tide the player can
dock and visit one chamber, find shells or a note, and discover a reason to come back. At high tide
the outer cove stays available for fishing. Any visit already started keeps a safe exit, and missing
the tide costs nothing. Keep the clue optional for Beacon Two. Start with a dock interaction and
one small visit area, in line with the panel-first approach to settlements.

Check on a small phone in portrait and landscape, and on keyboard. Can a player spot the entrance
from the boat, understand when it opens, dock without overshooting, and find a useful alternative at
high tide? Test a reload near the cave, a tide change during a visit, and Beacon Two progression
without entering the cave. The exact location, tide window, finds, and presentation are playtest
choices. Other between-town stops can grow from the same pattern after the first crossing works.

### Underwater exploration (long-term proposal)

Start with a dive bell at one wreck, then consider a small submersible launched from the Kettle
for deeper routes. Prototype one wreck with a few connected rooms, salvage and one optional
encounter. Try creatures with readable patterns that the player can avoid, ward off with light,
or engage in a light encounter. If the player runs low on energy or gets overwhelmed, return
them to the Kettle with the materials they already gathered. Saltmarrow Wrecks and Kelp Cathedral
are possible settings. The submersible has no assigned release.

**Deep Caves: submarine combat and sea companions (decided with the owner, 8 December 2026).**
Inspired by the feel of Stardew's mines (not its content). Not the same as the 0.7 tidal cave, which
is a calm stop on the surface route.

- **Loop:** the submarine goes down a sea cave floor by floor. Each floor is a small cave with
  monsters, rocks and coral to break for materials, salvage chests and the way down. Deeper floors are
  harder and pay better. Every 5 floors a stop you can start from next time; every 10 floors a boss
  with clear attack patterns (for example a giant crab, an ink octopus, a lightning eel).
- **Health is the Hull** (decision 14: no new resource). Hull at zero tows the submarine home; what
  you carry is kept. No game over.
- **Controls:** shooting is **automatic** on every device: the submarine aims at the nearest target.
  Phone: move with the left thumb, hold the fire button to keep firing, a second button for the special
  weapon. PC: WASD or arrows to move, `Space` to fire, `G` for the special weapon.
- **What can be shot: only monsters and cave creatures.** Ordinary fish are never shot; they stay
  with the fishing mini-game, so fishing keeps its value. Caves have their own creatures and finds.
- **Weapons**, each upgradeable (damage, fire rate, a special effect): Harpoon gun (single strong
  shot, the first weapon), Bubble blaster (spread, for swarms), Sonar pulse (a ring that stuns),
  Flare (lights dark caves, scares light-shy creatures), Torpedo (very strong, ammo crafted from cave
  materials).
- **Submarine upgrades:** stronger Hull, faster engine, brighter lamps, more cargo. Paid with TM and
  cave materials, at Tobi's or a new submarine dock. The loop: go deeper, better materials, a stronger
  submarine and weapons.
- **Sea companions, bought** at an aquarium shop (a new person to design), and they level up as they
  come along. They ride in the submarine; how they relate to the pet places aboard (0.6) is settled
  when the version is planned.

  | Tier | Examples | Role |
  |---|---|---|
  | Common (cheap) | lantern fish, seahorse | picks up loot, lights the cave |
  | Middle | turtle, small octopus | slowly repairs the Hull, inks enemies |
  | Rare | reef shark, electric ray | attacks, shocks swarms |
  | Top | **Megalodon** | big attacks, small monsters flee |

  The Megalodon is expensive **and** only offered after beating a deep boss, so it feels earned. It may
  get a Lumora name and look so it feels like this world's own creature.
- **Start small:** a prototype with 10 floors, one boss, 2 weapons (Harpoon gun and Sonar pulse),
  4 monster kinds and 2 common sea companions. The owner plays it on a phone; if it is fun, grow it
  toward more floors, weapons, companions and the Megalodon.
- **Watch:** canvas budget underwater (cache cave tiles and creature poses), Reduce motion for
  shakes and flashes, tap targets and buttons on a small phone, readable telegraphs before attacks.
- **When:** 0.8, chapter 2 (the Teacup). Deeper floors come with Saltmarrow (chapter 5) and after the
  ending.
- **Where (decided 8 December 2026):** under the old breakwater cliffs between Lantern Harbor and Beacon
  One, closed by rubble since the Quiet; the mouth opens in chapter 2 when Tobi finishes the Teacup.
  Close enough for a short dive every day, like Stardew's mines. The caves are their own scene, like the
  cabin: each floor is a small cave seen from the side, and the Teacup moves freely in it.
- **Story:** the monsters are the beacons' static given shape (Vision to 1.0); bosses guard song-shards.
  The Megalodon keeps "Megalodon" as a working name until it gets a Lumora name and look.

## Fishing

Cast, and the camera drops into an underwater cross-section: lower the line through depth bands, watch
silhouettes that move in their own ways, then reel against a tension bar. On a full moon fish fight
harder and rare ones rise. Every species has size and quality stars in the logbook. *Later:* overnight
nets and crab pots, spear dives with the dive bell, an anchor mode where nets fill slowly. The legendary
fish is Ama's Daughter (abyss, full moon, once a year).

## Phones and PC

- Designed for thumbs first: left thumb steers, right thumb does everything else. A big action button
  for the nearest thing and a small one for the second (0.4); everything else is a tap on what you see.
- Landscape is the main phone layout; portrait works. HUD clear of notches; big touch targets.
- Smooth shapes stay crisp on any screen; menus in a larger UI layer.
- 60 fps on mid-range phones; adaptive quality; Reduce motion.

### Where the game lives (decided 8 Dec 2026)

**GitHub Pages is the main home** (https://procontentagency1.github.io/Halcyon-Drift/): a normal link
that works anywhere and updates on every push to `main`. The Claude artifacts are retired (see the Decision log).
Saves are per site and per device, so **save export and import** (0.5.2) let the owner move a save
between the phone and the PC. The repository stays public, which free GitHub Pages
needs.

## Online co-op (after the game is at least half finished)

Two players in the host's world, phone or PC, each with their own boat; boats can raft up side by side.
Shared: story, beacons, zones, calendar, weather, friendships, a crew chest. Yours alone: boat, rooms,
wallet, inventory, logbook, decor. Ideas: helm and line, a double hook for giant fish, a salvage team,
visiting a friend's cabin and leaving a note.

**Build for co-op now** (rules for new code): keep game rules apart from drawing and input; make every
change a small action (catch a fish, place a chair) a host could check and share; give every item, room
and fish a stable id; keep saves versioned with migrations.

## Art direction

Smooth, softly shaded 2D shapes with gentle outlines and a light film grain, not chunky pixels and not
plastic-smooth. Layers back to front: sky bands, the giant moon, pink cloud banks, hazy far mesas, mid
islands, the harbor, water that mirrors everything above, the boat, then foreground reeds. No pure black
(the darkest is deep violet). Clouds pink with lilac shadows. Time of day is a palette change.

Palette: sky deep #3a3bb3, sky haze #8f8aec, cloud pink #f5c6e7, cloud shadow #c9a3ea, moon #b4ebf5,
lagoon #4fd3e3, deep water #1b81b6, moss #7cc873, hull cream #efe8d4, hull stripe #c0563f, lamp gold
#ffd76a, darkest violet #1b1840.

## Build plan

| Version | Theme | Status |
|---|---|---|
| 0.1–0.3 | Fishing, harbor, cabin, friends, Beacon One | Done |
| 0.3.1 | Performance | Done |
| 0.4 | Legacy: Grandpa Wren's Kettle | Done |
| 0.5.1 | Lively Harbor part 1: pacing, cards, life | Done |
| 0.5.2 | Surprises: weather, daily events, Penny, Rusty, save export, playtest tools | Done |
| 0.5.3 | Cabin and Garden: separate interior, clearer plots, Sleep and Dock confirmations | Done |
| 0.6.0 | Friends and Pets: harbor life, companions, early income and garden | Done |
| 0.6.1 | Art pass: distinct people and more beautiful new buildings; fixes from the owner's phone playtest of 0.6.0; Beacon One's "offerings" renamed "supplies" | Next |
| 0.7.1 | Year one complete, part 1: crops for every season, cooking with crops, more cooking and crafting recipes, the item web test | Planned |
| 0.7.2 | Year one complete, part 2: the harbor boardwalk (walking Lantern Harbor, stage A) | Planned |
| 0.7.3 | Year one complete, part 3: festivals (two a season), calendar, birthdays, the Sharing Moon, Lantern Harbor's lines and heart scenes to the year-one target (`docs/WRITING.md`) | Planned |
| 0.7.4 | Chapter 1, Beacon Two: the route network prototype (2 routes, 1 junction), Wren's logbook pages, skill branches, the shipping crate, the Today list, Memories, the tidal cave | Planned |
| 0.8 | Chapter 2, the Deep Caves: the Teacup, auto-aim combat, 10 floors, a boss, 2 weapons, 2 sea companions, Diving skill, the anchor-smith and the material ladder, the economy simulator | Planned |
| 0.9 | Chapter 3, Homestead and Fernwick: Fernwick's and Hush Atoll's walkable dock streets, the raft lashed to the Kettle and walkable, tides and anchorages, coral trees, Farming skill, processing, chests, Tobi's job board, the Glimmertide regatta | Planned |
| 0.10 | Chapter 3 continued, the Ranch: the underwater layer, sea animals, coops and pens, fish pens, the Driftfall show | Planned |
| 0.11 | Chapter 4, Coralcourt: Beacon Four, Coralcourt's dock street, walkable harbor interiors, the third floor, free decorating, chosen rooms, outside and character customising | Planned |
| 0.12 | Chapter 5, Saltmarrow: Beacon Five, Saltmarrow's dock street, Juno, crane and dive bell, deeper caves, the midpoint | Planned |
| 0.13 | Chapter 6, Kelp Cathedral: Beacon Six, the Tidefolk's walkway, Hum and the Tidefolk, songs, the seabed farm | Planned |
| 0.14 | Chapter 7, Spireback Atolls: Beacon Seven, Spireback's dock street, rough-sea days, the stranded Wayfin calf | Planned |
| 1.0 | Finale, the Moonwell: the ending, Wren's last letter, the world after (After the ending: the Trench and the Megalodon, the keepers' challenges, completion, year two) | Planned |
| After 1.0 | Online co-op; one town widened per update (1.1 Fernwick, 1.2 Coralcourt, …) | Ideas |

Each version is playable and tested on its own, built in parts, and played by the owner on a phone.

## Decision log

Older decisions (2026, before December): the name stays Halcyon Drift; a personal side project; a web
app; friendship only; co-op for 2 players once the game is half finished; Grandpa Wren is the player's
grandfather; inherit the wrecked Kettle with medium damage; the raft at the harbor is the farm (replaced 8 December 2026: the farm travels aboard); original
sea creatures for the ranch; season change withers crops with three softeners; specializations at
Farming 5 and 10, changeable at Beacon One; light upkeep with four debris types; at most three floors;
towns as panels for now.

December 2026, with the owner: the roadmap order (0.5 Lively Harbor, 0.6 Friends and pets, 0.7
Festivals, 0.8 Garden, 0.9 Ranch, 1.0 Floating homestead); pets both ways (story and adoption at Mira's);
Stardew-like skill and friendship pacing; one friend card for everyone.

**8 December 2026**, decided by Claude at the owner's request ("help me decide the most logical"); the
owner can overturn any of them:

1. The design lives in this file (`docs/DESIGN.md`), readable by any AI agent; the artifact becomes an
   illustrated copy.
2. The gull postie is **Penny**; Juno stays the salvage diver.
3. No storms in 0.5.2; gentle rough-sea days later with the far zones.
4. Tobi's dog **Rusty** appears in 0.5.2.
5. Pet space: 2 aboard, a 3rd with Tobi's pet corner, more when the Kettle grows.
6. Heart scenes at 2, 4, 6, 8, 10; a keepsake at 10; hearts 1, 5, 7, 9 are progress only.
7. Birthdays with triple gift points, in 0.7 with the calendar.
8. One spring festival: the Flower Festival on day 14 includes the old Bloom Market's seed stall.
9. Weekly events follow the moon: the Moon Market on each full moon, the fishing contest on each new moon.
10. The Lantern Festival closes each year (end of Stillwater), first held in 0.7 with Beacon Two.
11. One story step per version from 0.7 on (table above).
12. A day stays 12 minutes.
13. GitHub Pages is the main home; save export and import in 0.5.2; the artifact is a mirror
    (replaced: the owner retired the artifacts, below).
14. Only energy, fuel and hull as pressures; pantry, water, hold grid and freshness are dropped.
15. The economy simulator comes with 0.8 at the latest; hidden playtest tools in 0.5.2.

**8 December 2026, approved by the owner:** unread letters accumulate in Penny's mailbox so the player
can read them in delivery order later. The initial delivery sequence interleaves four unique Wren
letters with notes from the harbor. The Log keeps the letters available after reading.

**8 December 2026, exploration proposal recorded with the owner:** expand by beacon routes and give
stops distinct reasons to revisit. Use 0.6's travelling trader in the present waters, then prototype
one optional tidal cave and a Tidal engine full-throttle mode on the 0.7 crossing to Beacon Two.
The amount of extra map space, tide timing, and speed and fuel balance are open until playtested.

**8 December 2026, interaction feedback:** test a cabin presentation that feels like entering a
room and make the basic garden loop clearer before adding farming depth. For 0.5.3, the dedicated
interior retains both floors in view, the garden shows the next action and progress, and everyday
confirmations use taps or clicks. Sustained input remains useful for steering and reeling.

**8 December 2026, by the owner:** the Claude artifacts (the game mirror and the illustrated
design) are retired, frozen at 0.5.1. GitHub is the only home; the owner starts a fresh save on Pages.
This replaces decision 13's "the artifact is a mirror".

**8 December 2026, by the owner:** Pip follows only when the player asks. Keep his usual places
aboard and add a follow command for 0.6.

**8 December 2026, planning update:** build both pet acquisition paths together, with Mira and
the harbor cat in the first playable part. Record the proposed dock layout, pet pacing and distinct
story-pet appearances for playtesting. Keep the dive bell and submersible exploration ideas for
later versions.


**8 December 2026, by the owner:** finish the remaining 0.6 content and the early garden and income
improvements in one playtest build. Lead with growing and selling crops, keep fishing as same-day
income, and bring a basic four-pot drip coil forward to give the first harvests a savings goal.

**8 December 2026, by the owner:** cozy does not mean no challenge. Optional combat in which creatures
are defeated is allowed, as long as there is no game over and nothing is lost for good (pillar 2). The
story's ending stays peaceful: the Tidefolk and the Wayfins are not enemies. Submarine caves with
combat and sea companions (up to a megalodon) are recorded as a proposal under Underwater exploration.

**8 December 2026, by the owner:** the Deep Caves plan under Underwater exploration is agreed:
automatic aiming, only monsters and cave creatures can be shot (never ordinary fish), weapons and the
submarine are upgradeable, sea companions are bought in tiers up to the Megalodon (offered after a deep
boss), starting with a small prototype after 0.7.

**8 December 2026, with the owner (one brainstorm), recorded in Vision to 1.0:** the theme is
listening and the story follows Pixar and Disney principles (spine, want and need, midpoint reversal,
all is lost, setups and payoffs, an arc for every friend); Wren's logbook pages tie every system
together and replace beacon offerings, song-shards only retune beacons; five kinds of goals and a goal
on every horizon; skills Fishing, Sailing, Farming, Diving and Crafting with branch choices at 5 and
10, gear slots, meal buffs, character customising; free decorating on a grid and rooms chosen by the
player; **the farm and ranch are lashed to the Kettle and travel with her** (replacing "the raft at the
harbor is the farm"), walkable like the cabin, with an underwater layer, anchorage bonuses, tides,
chests and the animal list in Ranching; tools upgraded with cave ores. The roadmap becomes one chapter
per version with the Deep Caves as 0.8 and 1.0 as the ending (to confirm), after an art pass (0.6.1).
Cave monsters are the beacons' static given shape. Still to confirm: 1.0 = the ending, Wren's fate,
and Director Vale.

**8 December 2026, by the owner (all agreed):** upgrading and building follow one set of rules under
Vision to 1.0: Tobi builds big things, a new anchor-smith upgrades tools, weapons and modules, the player
crafts small things; one ladder of four cave materials; unlocks by chapter, cave depth, skill level and
hearts; Tobi's job board, one job at a time; tools away for one night while upgraded (Stardew's way,
Claude's recommendation, the owner can change it). Also agreed: the shipping crate carried by Penny,
a festival every season, Collections, seasonal finds, deeper fishing, gift tables and more lines per
person, Wren's secret notes, three kinds of animals kept apart, a calm screen with a Today list, and
late money goals.

**8 December 2026, by the owner:** **Faith and kindness** under Vision to 1.0. Islamic values are woven
in quietly, through people and the world, never as a core mechanic, a prayer button or preaching;
people of more than one faith live well together (a musholla and a chapel only); kindness has real
effects paid back through the world (giving projects, quiet kindness, releasing small fish, lost
things, the Sharing Moon), warm thanks without numbers, a Memories page without counts, and the
people helped return at the ending. Sea-glass charms become sea-glass rings (same mechanic, bonuses
from material and craft); Beacon One's "offerings" become "supplies" in 0.6.1.

**8 December 2026, by the owner:** Stardew Valley is the close reference for depth. A writing guide,
`docs/WRITING.md` (character sheets, line kinds and counts, heart scenes, style rules, checklist), and the
**Depth plan** (counts now, in Stardew and at 1.0; what each system needs; year one complete first)
added. Proposed and still to confirm: 0.7 as "year one complete" in three parts, with crops for every
season moved forward from 0.9, and a walkable Lantern Harbor with 0.11.

**8 December 2026, by the owner (all agreed):** 0.7 is "year one complete" in four parts (0.7.1 crops
for every season and recipes, moved forward from 0.9; 0.7.2 the harbor boardwalk; 0.7.3 festivals,
birthdays and lines; 0.7.4 chapter 1 and Beacon Two). Lantern Harbor becomes walkable in two stages:
the boardwalk in 0.7.2, interiors in 0.11. Engines follow the material ladder up to the Song engine
(2.4×), with full throttle, a kelp-oil boost, current lanes, sails on windy days and beacon flares
(Sailing speed). Item lists for crops (8 in each
of three seasons, underwater crops, coral trees), ranch products, processing machines, five tool tiers
and about 80 crafting recipes are written into Homestead. The ferment cask becomes a **cordial press**
(no alcohol in the game).

**8 December 2026, by the owner:** the world becomes a network of short routes joined at junctions
(The chart, under The sea): left is always home, few junctions with a button to turn, a route bar,
sailing from the chart, one new route per chapter; a 2-route prototype in 0.7.4 is played on a phone
before more routes are built.

**8 December 2026, by the owner:** every place is worth returning to (Every place worth returning to,
under People): each town gets two to four people, its own missions, a weekly reason to return, a part in
a festival and a set of logbook pages; about 26 people by 1.0, about ten still to design; encounters on
every route; illustrated town panels.

**8 December 2026, by the owner (all agreed):** the Deep Caves open under the breakwater between the
harbor and Beacon One; main places open with the story and side places with tools and upgrades (What
opens when); the game goes on after the ending (After the ending: the Trench, the keepers' challenges,
completion, big projects, year two); from chapter 3 every new town gets a one-screen walkable dock
street, and after 1.0 one town per update is widened.

**8 December 2026, by the owner:** the item web (Depth plan): every item has at least three uses and a
late use, checked by a test; cooking with crops comes in 0.7.1.

**8 December 2026, by the owner:** the Build catalogue (every building, tier, cost, time and version in
one table, starting numbers about 0.6× Stardew's); every Kettle stage opens a function (stern deck,
loft, a pantry cellar for ageing without alcohol, roof glasshouse); room effects; Marisol's daily
furniture stock and town styles; homestead buildings move free and can be painted; utilities (kelp
feeder, rain barrel, storage barge, fish pen tiers, crab helpers' hut).

**8 December 2026, by the owner:** farming and ranching made to feel like Stardew (Homestead): physical
farming from 0.9 with the panel kept for phones, a layout puzzle, three composts, gulls as a light
threat, star quality, giant and moonlit crops, a satisfying harvest; Mira sells ranch animals, a physical
routine, births and small events, and automation in steps.
