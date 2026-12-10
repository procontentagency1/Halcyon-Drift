# Halcyon Drift design: Harbor life and progression

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
The first season, progression, the Lively Harbor versions (0.5 to 0.7), walking Lantern Harbor, a day and resources. The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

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
| Upper floor | Boarded up | Galley and a second room | Spring |
| Engine | Coughing, home waters only | Patched, farther seas open | Days 5 to 7 |
| Hull | Leaky, capped at 70 | Hull 100 | Mid Spring |
| Mast and lamps | Dark | The Kettle glows at night; ties into Beacon One | End of Spring |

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
  (0.5.1). The numbers are estimates until the economy simulator checks them (0.7.1).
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
Spring.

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
- **Richer surprises (decided 8 December 2026),** from about 8 events today to about 15 by 0.7.5 and
  40 by 0.15: **morning surprises** after sleeping (a falling star lands on the raft with a rare
  material, sea glass washed up after a storm, a turtle lays eggs on the deck, a small gift from the
  Wayfin calf), **events of each route and season** (3 or 4 per new route), and **rare once-a-game
  events** that each open a logbook page. A **Seen** page in the logbook lists every event met. The
  radio operator sometimes gives a hint ("fishers saw a light on the Flats tonight").
  **Never in the way:** at most one daily event and one morning surprise a day (a rare event replaces
  the daily one, never adds to it); no pop-up during fishing, sailing or talking, only a mark on the
  chart and a line in the Log; the same event does not come back soon; small, pleasant rewards, so
  no one feels they must chase them.
- **Penny the gull postie** leaves a letter in the Kettle's mailbox each morning: lost letters from
  Grandpa Wren (collected in the Log; they also carry the story thread toward Beacon Two), requests,
  invitations, Tobi's funny bills. Unread letters stay in the mailbox and can be read in delivery
  order. Keep the full letters in the Journal's archive. A letter that points to an actionable goal
  has **View goal**. It opens that goal's details and leaves any current tracking choice in place.
  Today shows a short reminder when the task is relevant, with the same progress as Goals. A single
  Journal marker can draw attention to unread mail or something new to act on. **Decided**
  8 December 2026: Penny is the postie and Juno is the salvage diver.
- **Rusty**, Tobi's dog, dozes by the shed and can be patted. **Decided** 8 Dec 2026, so the puppy in
  0.6 has a mother players already know.
- **Save export and import** in the menu: copy a save code and paste it on another device or site.
  **Decided** 8 Dec 2026 (see Where the game lives).
- **Hidden playtest tools** behind `?debug=1`: skip to the next day, add coins, set the weather. For the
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
  - Mira's adoption house at Lantern Harbor: "adopt", not "buy", with a small donation in coins. Pick kind
    and colour: cats (orange, tabby, black, calico), dogs (small, fluffy, spotted), turtles (green,
    brown); later rabbits, a parrot, harbor chickens. Residents change each moon cycle. Small general
    bonuses (energy, comfort); special traits stay with story pets. Auntie Ondo sometimes brings a rare
    one (a sea parrot that repeats words).
  - Pets never die and never run away; a hungry pet only sulks. You name them, pet, feed and play.
    Pet beds, kennels and a small pond are furniture.
  - **Space, decided 8 Dec 2026:** 2 pets aboard at first; Tobi can build a **pet corner** (a
    restoration-style job: 450 coins before friendship discounts, 8 driftwood and 3 kelp, after a galley
    repair and four hearts, done overnight) for a 3rd. More space only when the Kettle
    grows (third floor, 0.11.1). Extra pets stay with Mira and come back any time. Pip does not count.
  - Pets are separate from the ranch animals (0.10), which stay original sea creatures.

**Early income and garden.** Garden sales are the dependable first income loop. Marisol gives ten
Bubble radish seeds, the cleared roof offers four pots, and the raft starts with six open plots.
A baseline ten-radish harvest sells for 320 coins after four watering days. Another ten seeds cost
150 coins, leaving 170 coins from the sale. Fishing and harbor requests can earn money the same day.
Show seed cost, watering days and crop sale price at the shop, and link from the Garden to the
produce sale. Each bed has a tab, available actions appear ahead of the plots, covered raft
sections can expand, and fertilizer goes in a collapsed section. New games opt in to fertilizer.

After the first produce sale, Tobi offers a roof sprinkler for 320 coins before friendship discounts
and two driftwood. It is an overnight job and waters four roof pots at dawn, with no raft effect.
Price, savings after early expenses, and a 20 coins recovery path are first-build playtest cases.
Larger irrigation, farming skills, processing and seasonal crops are planned for 0.9 (Homestead).
Ranching is planned for 0.10.

### Pets after 0.6: the home side (decided 8 December 2026)

With the Wayfin calf in the story, pets get a role of their own instead of being outshone: **the calf is
adventure and goes; pets are home and stay.** Each pet keeps the trait it has today (the cat's morning
gifts, the puppy barking at floating finds and hotspots, the turtle keeping roof moss off and finding
shells, the parrot repeating words) and gains more, step by step:

| What | Version |
|---|---|
| **Walk with you:** one pet follows on the harbor boardwalk (and later the towns' dock streets), as Pip follows today; people greet it by name | 0.7.2 |
| **A pet parade** at one festival and **pets' birthdays** (the day they came aboard: a treat and a line from Mira) | 0.7.3 |
| **Moments with the calf** on calm days: the cat naps on her back, the puppy swims beside her, the parrot copies her song | 0.7.4 |
| **Bonds and tricks:** playing grows a bond; each level teaches a trick and opens a bed, collar or scarf (looks only, never an amulet); pets roam the walkable homestead | 0.9 |
| **The pet room** (Build catalogue) for more space and pet furniture | 0.11.1 |

**In the story** they are who stays: at the player's side on the storm night and comforting them the
morning after the farewell. **Never a chore:** no hunger or sadness penalties beyond today's small
sulk, no timers. **Watch:** a following pet uses cached poses (canvas budget), stays out of the way of
taps on a small phone, and respects Reduce motion.

### 0.7 Festivals and Beacon Two

**Decided** 8 Dec 2026: 0.7 is built as "year one complete" in five parts (0.7.1 crops and recipes,
0.7.2 the harbor boardwalk, 0.7.3 festivals and lines, 0.7.4 Beacon Two, the logbook pages and the
Wayfin calf, 0.7.5 the Journal, the Observatory, skill branches, shipping crate and Memories; the ring
sea's foundation comes before them in 0.6.3); see the Build plan, the Depth
plan and Walking Lantern Harbor.

### Walking Lantern Harbor (decided 8 December 2026)

Built the way the cabin is (0.5.3): its own scene and camera, the same walking (`walkTo`), cached
people and buildings, the same action buttons.

- **Stage A, the boardwalk (0.7.2):** step off the Kettle when docked and walk left and right along a
  boardwalk about three screens long: Marisol's shop, Tobi's slipway, the twins' houseboat, the boarded-up Beacon Guild house, the request board,
  Penny's post nest, the musholla, the chapel and the festival square. Friends stand and walk there on
  their routines. Buying and selling stay in the panels (they work well on a phone); a door or a talk
  opens them.
- **Stage A arrival and controls, proposed for the 0.7.2 spec.** Approach the dock and confirm
  Dock as usual. Once the Kettle is moored, an explicit Step ashore action starts the boardwalk
  scene at her gangway. Reuse the cabin movement controls (lever on phone, left and right on
  keyboard) and walk-to for taps on the pier. A visible prompt or a tap near a person or shop
  entrance opens their interaction sheet. Close it to resume at the same point on the pier.
  Return to the gangway and choose Board the Kettle to get back. The boat remains moored until
  the player boards, and daily routines continue while walking.
- **Stage B, interiors (0.11.1):** two or three buildings to walk into, Marisol's shop first; the others
  stay panels with a picture.
- **Watch:** the canvas budget (cache the boardwalk like the cabin), tap targets for doors and people
  on a small phone, routines at every hour, Reduce motion.

**Decided** 8 Dec 2026: the game has no weekdays, only the 7-day moon cycle, so weekly events follow
the moon instead of named days.

- **The Moon Market**, a night market on every full moon: lanterns, food stalls, its own music, every
  friend there, rare goods, and it buys anything at a fair price.
- **The New Moon Fishing Contest**: on each new moon, the heaviest fish caught before noon wins a trophy
  for the cabin.
- **The Spring Flower Festival on day 14**: the harbor decorated, a boat beauty contest judged on the
  roof pots and decorations, a petal-catching mini-game, exclusive furniture, and the rare seed stall
  (pearlberry). **Decided** 8 Dec 2026: this merges the older "Bloom Market on day 8" into one spring
  festival.
- **A calendar** in the Log: festivals, markets, contests and friends' birthdays.
- **The Sharing Moon** in Autumn, warm thanks for kindness, and the **Memories** page in the Log (see
  Faith and kindness in `world.md`).
- Birthdays and 10-heart scenes with keepsakes.
- **Beacon Two** and the first **Lantern Festival**. Penny's letters from Grandpa Wren lead the way past
  Moonglass Flats; lighting Beacon Two opens a second Lantern Route. At the end of Winter the harbor
  holds the Lantern Festival, as Marisol hoped in her 4-heart scene ("maybe we could have a little
  festival, just the harbor, to start"); each lit beacon makes it brighter. **Decided** 8 Dec 2026: the
  main story advances in this version so players are not stuck at "next update" for long.
- **Exploration prototype (proposed).** Extend the route past Moonglass Flats toward Beacon Two.
  Try one optional sea cave and trial Throttle Up on the new stretch. See
  [Exploration and repeat visits](sea.md#exploration-and-repeat-visits) and [Sailing speed](sea.md#sailing-speed).
  The cave is optional for the main story. Keep the festival and Beacon Two milestones in scope.

## Shops and convenience (decided 8 December 2026)

The four places to upgrade (`docs/design/building.md`) are only for upgrades; ordinary shops stay many,
one per trade, like Stardew's. What Stardew's supermarket gives (one stop for everything) is taken
without its corporate villain, which would fight the cozy tone and the story:

1. **Marisol's general store** is the one stop for basics (the essentials are spread over the home waters: `docs/design/world.md`, The shape of the world): this season's seeds, basic materials at
   the fallback price, fuel, bait and simple food (0.7.1).
2. **"Buy what's missing":** when a recipe or an upgrade lacks something a shop sells, one tap buys all
   of it (0.6.2). Made for phones.
3. **Penny's catalogue:** basic goods of any shop you have visited can be ordered from the Kettle by mail,
   about 15% dearer, delivered the next morning (0.9, once Fernwick's shops are built). Rare and weekly goods
   are bought in person only, so every town keeps its reason to visit.
4. **Open or closed on the map**, so no one sails to a shut door (0.7.2, with the boardwalk).

| Trade (Stardew) | Halcyon Drift |
|---|---|
| General store and seeds (Pierre) | Marisol; Nell's rare seeds; Ondo |
| Builder (Robin) | Tobi |
| Blacksmith (Clint) | The blacksmith (0.8) |
| Fish shop (Willy) | Pell's tackle shop at Beacon One (the rod moves there in 0.7.1); Marisol buys fish |
| Animals (Marnie) | Mira, at the Coral Mesas lagoon from 0.7.2 |
| Travelling cart | Ondo |
| Saloon | The night cook (0.7.2) |
| Clothes | The tailor at Fernwick (0.11.2) |
| Furniture | Marisol, then the painter at Coralcourt (0.11.2) |
| Secret shop (Krobus) | Tidefolk barter, in their village under Kelp Cathedral (an old octopus helps behind the counter) |
| Night market | The Moon Market, every full moon |

## A day

One day runs **12 real minutes**, from 6:00 to 2:00 (`S.time += dt / 0.6`). **Decided** 8 Dec 2026:
12 minutes stays; all pacing is tuned on it. Wake, eat, tend the boat and garden, sail out, fish and
gather, dock at the harbor to sell, gift and take requests, then craft, cook and decorate in the evening;
night fishing pays more. Sleep in a bed to save the day. Passing out at 2:00 means a tow home.

### Daily-play scenarios for 1.0

Use the same mid-game save for both scenarios, with a working galley, a garden aboard, and a known
route to Fernwick. Walk through the choices on paper first. Use the existing route prototype for
the sailing checks and the homestead playtest for the full day.

- **Day at sea.** Harvest a crop and sail to Fernwick to sell it. On the way, offer a choice between
  stopping at a cove at low tide or taking the produce straight to town. At high tide the cove's
  outside fishing spot remains available. From Fernwick, compare cruising straight back to the harbor with taking
  one optional salvage stop. Record sailing time, fuel, attention spent steering, failed dock
  approaches and what time remains for the evening. See
  [Everyday sailing checks](sea.md#everyday-sailing-checks).
- **Day aboard.** Stay anchored. Harvest, stow part of the produce, prepare a meal and make progress
  on a chosen upgrade. Walk to the garden panel and compare individual care with bulk actions
  and installed upgrades. Record required taps, repeated trips and time left for a chosen activity.
  Use the [homestead checks](homestead.md#compare-the-new-routine-in-playtests) for the direct-tap
  comparison and the ranch and dive routines.

Repeat with a familiar route and a larger homestead. Ask what was worth doing again and what the
player would skip tomorrow. Investigate any compulsory refuelling errand, missed docking prompt,
stretch of held steering without a decision, or growing chore list that crowds out the player's plans.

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
