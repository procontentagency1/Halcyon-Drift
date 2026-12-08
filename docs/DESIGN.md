# Halcyon Drift: design document

**This file is the source of truth for design decisions.** It replaces the illustrated design document
artifact, which is retired and no longer updated.
Change a decision here only with the owner's agreement, and note the date. Status of what is built is in
`HANDOFF.md`, every shipped change in `CHANGELOG.md`, how the code works in `AGENTS.md`.

**Last updated: 8 December 2026.** Includes the exploration and sailing proposals recorded in the
Decision log. When you change this file, update the date and add a line to the Decision log for every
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

1. **The boat is home, the raft is the farm.** The Kettle is the home you sail and restore; Grandpa's
   garden raft moored at the harbor is the farm you expand.
2. **Cozy, never punishing.** Energy, fuel and hull matter, but nothing kills you and nothing is lost for
   good. Running out means a tow home. Cozy does not mean no challenge: optional combat, where sea
   creatures can be fought and defeated, fits as long as losing only sends you home (decided by the
   owner, 8 December 2026).
3. **Several ways to earn.** Fishing, gathering, the garden and (later) trading each pay; a player can
   lean on one style and still progress.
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
| **Nell** | Fernwick Floats | Botanist on the farm rafts: seeds for every season, garden tips, fabric | 0.8 |
| **Sora and Ilo** | Coralcourt | Twin glassmakers: windows, lamps, the aquarium | Later |
| **Juno** | Saltmarrow | Salvage diver and friendly rival; teaches the crane and dive bell | Later |
| **Dr. Anwen Ka** | Hush Atoll | Marine biologist; your fish logbook is her research | Later |
| **Hum** | Kelp Cathedral | A Tidefolk singer; trades only by barter; holds the story's key | Later |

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
  is a small boost; levels 5 and 8 add an ability. Fishing and Sailing now; Farming in 0.8; others later.
  **Decided** (0.5.1). The numbers are estimates until the economy simulator checks them (0.8).
- **Wren's chart**: a map that fills in as you sail; the harbor, beacons, today's hotspots, lit routes,
  a star on the next goal, a row of seven beacon circles.
- **Little daily reasons**: three hotspots, one request, a morning summary with the moon and weather.
- **Beacon offerings**: each beacon needs a few bundles (a catch, materials, a bit of coin), given a
  little at a time.
- **Decided:** towns stay panels (menus) for now. Walkable towns come after the core loop is fun.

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
    grows (1.0). Extra pets stay with Mira and come back any time. Pip does not count.
  - Pets are separate from the ranch animals (0.9), which stay original sea creatures.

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
Larger irrigation, farming skills, processing and seasonal crops remain planned for 0.8. Ranching
remains in 0.9.

### 0.7 Festivals and Beacon Two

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
stalls.

| Version | Story step |
|---|---|
| 0.7 | Beacon Two, the first Lantern Festival |
| 0.8 Garden | The new route reaches **Fernwick Floats** (as a panel): Nell sells seeds for every season |
| 0.9 Ranch | Beacon Three; ranch animals come from Fernwick's farm rafts |
| 1.0 | Beacon Four and **Coralcourt**: Sora and Ilo's glass for the Kettle's new floor and the Glasshouse |
| After 1.0 | Driftfall's wrecks (Saltmarrow, Juno), beacons 5 to 7, the Tidefolk, the Moonwell, the ending |

*Parked idea:* a second beacon keeper or a marine researcher met at Moonglass Flats as the guide to
Beacon Two (Dr. Anwen Ka could fill that role early).

## Homestead raft: farming and ranching (0.8 Garden, 0.9 Ranch)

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

### Land (decided)

Grandpa Wren's garden raft at Lantern Harbor (24 spots in 0.4) plus 4 roof pots on the Kettle, and
terrace pots as she grows. The raft grows sideways, not up: Tobi joins new sections with little bridges.
Each section is a row of slots where plots, coops, sheds, paths and decorations go anywhere and can be
moved later. On a phone: tap a plot to do what it needs; drag along a shelf to water a row.

| Stage | Adds | Usually |
|---|---|---|
| Start | Grandpa's raft, a tool shed | Bloomtide 1 to 2 |
| Section 1 | A new section and the Shell Coop | Late Bloomtide |
| Section 2 | Kelp Barn and the fodder bin | Glimmertide |
| Section 3 | Processing shed (casks, loom) and more plots | Driftfall |
| Section 4 | Glasshouse raft, safe from season change | Stillwater or year two |

Each building costs coin plus materials; Tobi builds it in 1 to 2 days.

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

Other seasons follow the same pattern: Glimmertide melons, berries and corn; Driftfall pumpkins,
cran-kelp and grapes; Stillwater has no outdoor crops (the Glasshouse comes later). Watering costs 1
energy per plot. Crops have star quality like fish; Farming level raises the odds.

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
| Ferment cask | Farming 8 | Fruit 3×, vegetables 2.25× | 4 to 6 days |

### Ranching (decided: original sea creatures with familiar roles)

| | Shell Coop | Kelp Barn |
|---|---|---|
| Cost (Tobi builds it in 2 days) | 2,400 TM, 20 driftwood, 6 scrap | 3,600 TM, 30 driftwood, 10 scrap, 2 glass |
| Animal | Puffhen, 450 TM: grown in 3 days, then a Puff egg (28 TM) a day | Milk snail, 900 TM: grown in 5 days, then snail milk (70 TM) a day |
| Usually bought | Late Bloomtide | Mid Glimmertide |

A third creature, the **Fluffray**, gives fluff for the loom, like a sheep. Pet each animal daily to
raise its hearts; at 5 hearts it gives large products. Each eats 1 fodder a day, from free kelp lines
under the raft or 12 TM at Marisol's. A fodder bin stores feed and fills the troughs. A coop with four
hens costs about 4,200 TM and pays back in about 20 days when the eggs become custard.

### Farming skill (crops and animals together)

XP per harvest is about 1 + sell price ÷ 25. Level 1 kelp compost; 2 expanded irrigation and
custard churn; 3 tide feed; 4 pickle jar; **5 choose Tiller (+10% crop prices) or Rancher (+20% animal
goods)**; 6 large drip coil (a whole shelf) and cheese press; 8 ferment cask; **10 a second choice**:
Tiller splits into Preserver (+30% processed goods) or Green Hand (crops grow 10% faster), Rancher into
Coop Keeper (animals warm up faster) or Sea Shepherd (chance of double goods). **Decided:** a choice can
be changed at Beacon One with Old Pell for about 1,500 TM.

### Year-one pacing targets

| Our day | What happens | Stardew equivalent |
|---|---|---|
| Bloomtide 1 | Arrive, clear the cabin, sleep | Spring 1 |
| Bloomtide 2 | Roof pots and the first raft plots, 10 radish seeds | Spring 1, 15 parsnips |
| Bloomtide 5–7 | First harvest; engine patched | Spring 5 |
| Bloomtide 6–10 | Clearing the raft; Save for the first roof drip coil | Spring 8–13 |
| Bloomtide 10–15 | Beacon One usually lit | |
| Bloomtide 14 | Flower Festival, pearlberry seeds | Egg Festival |
| Bloomtide 14–18 | Shell Coop; Farming 4, pickle jar | Late Spring |
| Glimmertide | Summer crops, Kelp Barn, Farming 6 | Summer |
| Driftfall | Farming 8, casks, second raft extension; money flows | Fall |
| Stillwater | Crops rest; animals, fishing, the Lantern Festival | Winter |

Daily income targets: about 150 TM in week one, 600 in week three, 1,400 in Glimmertide, 2,600 in
Driftfall; the farm's share grows from about 20% to about 60%.

### How we keep it balanced

1. **Economy simulator**: a script plays 84 days as a farmer, a fisher and a mixed player, and checks
   each milestone lands within 3 days of its target, no loop makes endless money, and no style falls far
   behind. **Decided** 8 Dec 2026: built with 0.8 Garden at the latest, and used to re-check the 0.5.1
   skill and friendship pacing.
2. All numbers in data tables.
3. Hidden playtest tools (0.5.2).
4. The owner's playtests: "too slow" or "too easy" and the numbers get tuned.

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

The Kettle grows at Tobi's slipway, a little and never into a giant. **Decided:** at most three floors
plus a usable roof, each narrower than the one below; the leftover roof of each floor becomes a terrace
for pots. A fourth floor would force the camera back and shrink everything on a phone. The third floor
gets a phone mock-up, upright and sideways, before it is built.

| Stage | Looks like | Usually |
|---|---|---|
| Inherited | Floor one dirty, floor two boarded up, roof garden dead | Day 1 |
| Restored | Floor two open, roof garden alive, mast lamps lit | Bloomtide |
| Stern deck | A little longer: room for the smoker and an outdoor workbench | Glimmertide |
| Loft (floor three) | A small loft or wheelhouse plus a terrace of pots | Late Driftfall |
| Roof glasshouse | A few pots safe from season change | Year two |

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

*Later:* a Legendary tier where friends visit for tea, room purposes that matter, and a set bonus (4 matching pieces from one town style double their points).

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

### Exploration and repeat visits

The goal is the familiar daily rhythm that makes Stardew's map satisfying. Let players learn a
place, make their own plans around it, and find a reason to return. Each stop should have a
recognisable landmark from the water, an activity worth the detour, and something that can vary
with time, tide, season, or the people there. Make clues available through existing systems such as
Wren's letters and dockside chatter. Record discovered stops on Wren's chart.

**Proposed rollout**

| Version | Exploration scope |
|---|---|
| 0.6 | Use Auntie Ondo's travelling boat as a changing stop within the existing waters. |
| 0.7 | Add one crossing beyond Moonglass Flats and prototype one optional sea cave on the way to Beacon Two. |
| 0.8 | Reuse docking and discovery for Fernwick Floats. Try broader tidal variety at Fernwick Reeds once the cave's access rule feels clear. |
| 0.9–1.0 | Expand through the existing Beacon Three and Coralcourt milestones. Give new stops their own activities, such as ranch supplies and glasswork. |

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
- **When:** after 0.7 and before 0.8; the version number is set when it is planned.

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
| 0.7 | Festivals and Beacon Two, with a proposed route and sea-cave prototype | Planned |
| After 0.7 | Deep Caves prototype: submarine, auto-aim combat, 10 floors, a boss, 2 weapons, 2 sea companions | Planned |
| 0.8 | Garden and Fernwick | Planned |
| 0.9 | Ranch and Beacon Three | Planned |
| 1.0 | Floating homestead and Coralcourt | Planned |
| Later | Walkable towns, more beacons and the ending, tides, co-op | Ideas |

Each version is playable and tested on its own, built in parts, and played by the owner on a phone.

## Decision log

Older decisions (2026, before December): the name stays Halcyon Drift; a personal side project; a web
app; friendship only; co-op for 2 players once the game is half finished; Grandpa Wren is the player's
grandfather; inherit the wrecked Kettle with medium damage; the raft at the harbor is the farm; original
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
