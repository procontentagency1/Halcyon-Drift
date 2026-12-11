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
- **Richer surprises (decided 8 December 2026),** from about 8 events today to about 15 by 0.7.6 and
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
| **A pet parade** at one festival and **pets' birthdays** (the day they came aboard: a treat and a line from Mira) | 0.7.4 |
| **Moments with the calf** on calm days: the cat naps on her back, the puppy swims beside her, the parrot copies her song | 0.7.5 |
| **Bonds and tricks:** playing grows a bond; each level teaches a trick and opens a bed, collar or scarf (looks only, never an amulet); pets roam the walkable homestead | 0.9 |
| **The pet room** (Build catalogue) for more space and pet furniture | 0.11.1 |

**In the story** they are who stays: at the player's side on the storm night and comforting them the
morning after the farewell. **Never a chore:** no hunger or sadness penalties beyond today's small
sulk, no timers. **Watch:** a following pet uses cached poses (canvas budget), stays out of the way of
taps on a small phone, and respects Reduce motion.

### 0.7 Festivals and Beacon Two

**Decided** 8 Dec 2026: 0.7 is built as "year one complete" in five parts (0.7.1 crops and recipes,
0.7.2 the harbor boardwalk, 0.7.4 festivals and lines, 0.7.5 Beacon Two, the logbook pages and the
Wayfin calf, 0.7.6 the Journal, the Observatory, skill branches, shipping crate and Memories; the ring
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
- **Stage A details:** see the [0.7.2 boardwalk spec](#072-lantern-harbor-boardwalk-spec).
- **Stage B, interiors (0.11.1):** dropped on 10 December 2026 by the owner. Services stay panels with
  the person's face, opened at their place; open shopfronts show each trade from outside (see the
  0.7.2.1 promenade spec below).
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

### 0.7.2 Lantern Harbor boardwalk spec

**Approved by the owner on 10 December 2026.**

One new playable system: a walkable harbor. The other pieces are the sanctuary move, a walking
pet, visible town progress, the night stall, map hours, rumours, and six pieces of furniture.
Scope follows the [Build plan](../DESIGN.md#build-plan), [the home waters](world.md#the-shape-of-the-world-decided-10-december-2026),
[Visible progress](building.md#visible-progress-decided-8-december-2026) and [Content targets](depth.md#content-targets-per-version).

#### Arrival, walking and leaving

1. Sail into the existing Lantern Harbor berth and choose **Dock**. Confirming moors the Kettle and
   opens the harbor sheet with a prominent **Step ashore** button. After closing the sheet,
   the same action remains available while moored. Treat the starting berth as moored once the
   opening letter closes. Offer the same secondary action there while keeping Uncover as the
   primary action until the tarp comes off. Keep the direct service tabs available while moored.
2. **Step ashore** spawns the player at the gangway on the lower pier. Keep the Kettle visible at
   its berth from the gangway. The walkable space uses its own side-on camera and local coordinates.
   Use a lower pier from x=0 to x=600, the gangway at x=300, and an upper walk from x=420 to
   x=560 linked by stairs at x=430. At the default phone scale, aim for roughly 200 world units
   in view. Start with the cabin’s 40 world units per second walking speed, so the full pier takes
   roughly 15 seconds to cross. The camera scrolls through all three connected sections.

   | West to east | Landmarks and what they do |
   |---|---|
   | West pier | Tobi's slipway opens the existing job sheet. Rusty and Tobi use their current interactions. Put a repaired skiff and lamps in view here. |
   | Central pier | The Kettle gangway, Marisol's shop, the existing request board and Penny's post nest. The board opens the same Requests tab. Tapping Penny's nest opens existing mail, without redelivering it. |
   | East pier | Kiki and Bas's moored houseboat, their usual play spot, the evening stall and the festival square. A short upper walkway reached by one signed staircase holds the boarded Beacon Guild house, the musholla and the chapel. The scenery and signs establish the places through ordinary daily life. The square is a walkable meeting spot ahead of the festivals in 0.7.4. |

3. On phone, move with the left lever and act with the right ring. Tap the path to walk there,
   or tap a door or person to approach them and interact on arrival. PC uses A/D or left/right
   and click-to-walk. F or Space operates the primary action, and G operates the secondary. At the stairs offer **Go up** / **Go down**.
   The camera follows horizontally, stops at both ends and frames the stairs and landings. A new tap,
   steering, a panel or a scene change cancels a queued interaction. Validate the target again on
   arrival so a resident who has moved or a shop that has closed cannot be opened from stale input.
4. Use one primary action and one secondary where eligible. At the gangway, **Board the Kettle**
   has priority. When two services overlap, the direct tap chooses the intended service and the
   secondary action remains reachable. Use the existing bottom sheets for shops, conversation,
   gifts and requests. Close the sheet to the same position and return keyboard focus to the
   interaction when possible. Door signs show where the service is and when it opens if closed.
   (Stage B interiors were dropped on 10 December 2026; see the 0.7.2.1 promenade spec.)
5. Walk back to the gangway and choose **Board the Kettle**. Resume aboard, stationary at the same
   berth. Walking uses the existing day clock while sheets pause it. Walking carries no fuel,
   hull wear or stamina charge. At 2:00 the existing late-night recovery handles the player once
   and clears any queued walk or interaction. The gangway remains usable at every hour and while
   Tobi has an upgrade pending. The Menu, Bag, Log and Map still work with their existing shortcuts.

Phone layout sketch, landscape. The labels below identify the corresponding controls and world art.

```text
╭─────────────────────────────────────────────────────────╮
│ [11:40 AM]         [energy · fuel · hull]         [Menu] │
│                                                         │
│          Tobi's          Marisol's         Request board│
│                            ▾                            │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━👤━━🐾━━━━━━━━━━━━━━━ pier ━━━━━━ │
│    Kettle ← gangway            [Talk to Marisol]         │
│    [◀ lever ▶]                            [Open shop]   │
╰─────────────────────────────────────────────────────────╯
```

Keep the existing safe-area HUD and settings for left-hand play, large controls, text size and
Minimal screen. Give interactive objects touch targets of at least 44 CSS pixels and prioritize them
above the path, scenery and pets. At 360×640 stack action labels if needed and keep the walkable
strip visible. At 844×390 and 560×283 keep both thumbs clear of the sheet close control. Provide a
text name for each action and use the same focus and Escape rules as the existing sheets.

#### Services and people

- **Existing routines.** Marisol, Tobi and the twins keep their daily work, weather and heart
  scene data. Map their existing routine stops onto boardwalk positions, including sheltered ones.
  Conversations follow the resident. Service availability follows the business, using one schedule
  to decide both chart status and commerce. In Stage A, preserve unrestricted hours already offered
  by existing shops. Mark the request board and fuel service as available whenever their current
  game rules allow access. Keep breakwater and Observatory signs as **Boarded** until their scheduled
  versions. Keep the harbor's favor, gifting and quest progress tied to the existing resident IDs.
- **Mira at Coral Mesas Lagoon.** Use the existing stop at sea coordinate 3600 and give it a visible
  short jetty with a safe centered berth. The restored engine is still required to reach the eastern
  home waters. Open her adoption and care sheet from that berth, with the same pet roster, capacity,
  adoption dates, prices and conditions. Move her meeting, gifts and request delivery there.
  Split the current shared proximity rule so Harbor cat visits, Rusty’s puppy and the twins
  continue at Lantern Harbor. Keep a prior Mira request in the accepted list and route it to the
  lagoon when the engine is ready. Give the old Harbor Adoption entry a location marker and
  **Show on chart** route until the first lagoon visit. Start offering new Mira requests when
  the engine patch is complete. Redraw her house with plank texture, shingled roof, window
  glow, a shallow fenced run and a shelter by the dock. Keep a clear passage for Ondo on her
  existing visit days. Ondo keeps her earlier Shallows stops until the first sanctuary visit, then
  trades west of the new jetty on the same schedule. This version adds a landing and adoption
  sheet at the lagoon.
- **One companion ashore.** The first aboard adopted pet follows by default. The player can choose
  one aboard pet, Pip or Stay aboard from the existing Pets panel. If a chosen pet is with Mira,
  use the next aboard companion or Pip when his existing Follow me setting is enabled. With
  Stay aboard or with no eligible companion the player walks alone. After stair transitions the
  companion catches up from offscreen. It stays out of hit areas and residents can greet it by name. Rate-limit those
  greetings with the existing daily conversation rules. Reuse hunger, care and placement data.
- **Visible progress.** When Tobi's first overnight restoration completes, add a finished skiff and
  clear the slipway's work clutter. When the engine patch completes, hang lanterns at the gangway and
  along the east pier. At Beacon One's lighting, switch on a second row of warm lamps on the upper
  walk and set out a communal bench. Read those existing milestones directly, including after
  importing an old save. Unlock no trade or route through the decorations. Named giving projects and
  their giving box follow the existing 0.9 rollout.

#### Evening stall and chart

- **Evening service.** The night cook lives on the houseboat with Kiki and Bas. Her
  [proposed character sheet](world.md#night-cook-character-sheet-072-proposal) is in World. The stall
  serves from 17:00 inclusive to 00:00 exclusive, including rain under its canvas. During opening hours
  an exterior **Visit night stall** panel offers existing Moonleaf tea for 12 coins (+15 energy)
  and Kelp soup for 65 (+50). Buying adds one existing item to the Bag. Its price exceeds the sale
  price, and purchases grant no cooking unlock. The menu sign shows the next opening when closed.
  World describes a noodle stall. Offer the existing soup as its first hot bowl and schedule noodles
  and recipe gifts with a later recipe batch. This preserves the cooking recipe count.
- **Rumours.** While the stall is open, ask once per game day for a free hint from a small eligible
  pool. Select deterministically by voyage and day. Store the day and ID so repeated visits and
  reloads show that day's answer. The six starting topics cover Shallows fishing after the opening,
  Pell’s tackle at Beacon One,
  full-moon fish on the Flats after the engine patch, log jams and kelp beds as separate tips once
  the player has the tools, and the lagoon adoption stop once reachable. Validate the
  truth of each hint at writing time. Show a place or a fish name only when the player can learn it
  in the current story. A rumour makes no purchase, map reveal, tracked goal or unlock. The later
  Legends page can use the stable IDs. Write the actual lines after character review.
- **Chart.** On Wren's chart, each discovered stop gets a compact service list with **Open**,
  **Closed · opens [time]**, **Only on [visit days]**, or **Boarded**. Use text as well as a color
  cue. Calculate next opening and local signs from the same service record. Show the known Mira
  destination as soon as the old adoption sign points to it and keep the chart's manual sailing.
  Show the full status in the expanded stop detail and keep the ring bar focused on navigation.
  Update at the clock boundary and when a sheet is reopened. A closed shop leaves the corresponding
  harbor gangway, roaming conversations and other services accessible.

#### Content, presentation and first visit

| Count | 0.7.2 target |
|---|---:|
| Existing friendship profiles | 7 |
| Distinct people visible, including the new stallkeeper | 8 |
| Fish | 13 |
| Cooking recipes | 16 |
| Crafting recipes | 15 |
| Furniture | 34 |
| Festivals | 0 |

The Depth plan currently says 7 people and World introduces the twins' mother here. Count the 7 friendship profiles and record the stallkeeper as an eighth person on screen, with her
friendship arc scheduled separately. The terrain
and content use the five shipped home-water stops. New ring arcs, side places and quiet/awake town
builds begin in their scheduled chapter releases. Lantern Harbor already offers a staffed harbor,
fuel and a notice board. Its first festival follows in 0.7.4.

| Furniture ID and label | Slot | Price | Comfort | Shop |
|---|---|---:|---:|---|
| `pierbookend` · Pier bookends | small | 120 | +1 | Marisol |
| `awningrunner` · Awning runner | rug | 175 | +2 | Marisol |
| `harborchartframe` · Framed harbor chart | wall | 180 | +2 | Marisol |
| `jettypot` · Glazed jetty pot | plant | 190 | +2 | Marisol |
| `teatray` · Stall tea tray | small | 145 | +2 | Marisol |
| `wharflamp` · Wharf wall lamp | wall | 270 | +3 | Marisol |

All six use compatible cabin slots, one purchase per tap and the existing price shortfall hints.
The wharf lamp adds one light. Add an inventory icon and a placed sprite for each.

Use existing harbor music as the base boardwalk cue, blending to a short brushed-plank and kettle
motif while the evening stall is open. Give the lagoon a soft water-and-reed motif in the zone music
because the landing is new. Compose both motifs in the existing sound system and preserve the user's
volume settings. Add a short wood step on direction changes at walking cadence, a gangway creak at
transition and a cup clink when opening the stall. Reduce motion uses steady lantern lights, cuts
idle movement and snaps camera recenters. Keep any decorative panning out of required interactions.

First-time tips use the existing guide with one at each first encounter: after mooring (walk ashore),
on the pier (move, interact, and reboard) and at the first closed door (hours on the chart). Show
Mira's move through the existing adoption entry and a short note from her for prior Harbor visitors.
Gate tips so day-one restoration prompts still come first. Record one clear before/after phone view
of the slipway and old sanctuary, then compare the same pier at dawn, dusk and after the milestones.

#### Save, validation and build sequence

- Save an optional `shore: { berth: "harbor", floor, x }` record with a stable berth ID and
  finite local x. The saved boat position continues to use the existing field. Reload ashore only
  when the record names Lantern Harbor and the saved boat position resolves to its berth. Clamp the local x to the floor bounds and fall back to
  the gangway for an unknown floor in an otherwise valid harbor save. With invalid mooring data,
  clear shore state and use normal boat resume. Save no open sheets, pending tap path or camera state.
- Save the optional chosen companion ID, first lagoon visit / move notice state and
  `stallRumour: { day, id }` in each voyage. Default new fields when loading older saves, keep
  existing adoption dates and location-independent progress, and validate day, floor, IDs and
  values on import. If the rumour or selected pet is absent or unavailable, resume with today's
  eligible list or the companion fallback. Verify separate voyages do not share any of these flags.
- **Part A, movement.** Moor, disembark, walk both tiers, interact with existing services, reboard
  and reload. Test a new voyage and a pre-0.7.2 save, near and far taps, two overlapping targets,
  resize, keyboard, leaving while an upgrade is pending, and passing out close to 2:00.
- **Part B, harbor life.** Move Mira, run her adoption and request flow, add the follower and the
  visible milestones. Test the early engine gate, old saves with all pet slots occupied, companion
  fallback, shelter routines, cat and puppy events at the harbor, existing heart scenes and every
  map-to-dock route. Compare screenshots
  before and after all three harbor milestones.
- **Part C, stall, hours and content.** Test 16:59/17:00/23:59/00:00 and rain, closed chart text,
  one rumour per day including reload/export/import, shortfalls, two meals added to the Bag one at
  a time, furniture placement and save. Run the item-web and the full Playwright suite at internal
  checkpoints. Keep each active boardwalk view under the existing harbor budget of 2,400 canvas
  calls per frame, using cached architecture, people and pet poses. Test 390×844, 360×640,
  844×390, 560×283 and 1280×720, including both hand settings and Reduce motion. The owner checks
  legibility, walking feel and sound on a physical phone before the single 0.7.2 release.

### 0.7.2.1 A harbor worth walking: promenade rebuild and building kit (spec, approved 10 December 2026)

Status: **released in 0.7.2.1**. The owner approved the spec on 10 December 2026 (see the answered
questions at the end). The owner played 0.7.2 on a phone and found the
boardwalk "very small and cramped", the buildings "too small, very plain". Their reference was a
side-view harbor game with a close camera and rich shopfronts (composition only: we take none of its
art, names or pixel style). A one-screen mock-up of the rebuilt harbor was made in code and shown to
the owner (Claude artifact "Halcyon Drift harbor promenade mock-up", 10 December 2026).

**What prompted the rebuild.** The 0.7.2 pier was 600 shore units long and drawn at `shoreZoom()` 2 to
2.85, so a phone showed about 207 to 270 units. Every building used one `shoreBuilding()` template 34 to 64
units wide: a box, a triangle roof, one window, one door and a UI-style label. Two levels and nine
places shared about two screens. Upright, half the screen was empty water.

#### What changes

1. **One level, a close camera.** The upper walk goes; the promenade is one quay about five screens
   long. Hero buildings fill about 60 to 70% of the visible height sideways and the middle band
   upright, where roofs, a big tree and sky fill the top and the stone quay, reeds and reflections the
   bottom. No screen is more than a third empty water.
2. **Open shopfronts instead of interiors.** Every trade shows its work from outside: Marisol's
   shelves, jars, crates and counter; Tobi's tool wall and a skiff on the cradle. Services stay panels:
   greet the person at their place, and their panel opens. Stage B interiors are dropped (Decision log,
   10 December 2026).
3. **One label at a time.** Names live in the world as painted signs. The only UI label is the prompt
   near the person or place in reach ("Marisol · Talk"), and the big button names the action.
4. **People at their places.** Residents stand at counters, doors and benches on their routines;
   the harbor cat, Rusty, Pip and the companion keep their 0.7.2 rules.
5. **Places, west to east** (about five screens; exact x in `js/03f-shore-data.js`): Tobi's slipway;
   the cat and Rusty corner; Marisol's general store; the gangway to the Kettle in the middle; the
   request board and Penny's post; the twins' houseboat moored at the quay; the boarded Guild house
   with its old tower; the Night Stall; the festival square at the east end. The musholla and the
   chapel stand on a quiet rise in the back row above the square, drawn with care and shown to the
   owner before release; tapping them gives a short, respectful line (Faith and kindness,
   `docs/design/world.md`).

#### The building kit (two layers)

- **Shared core**, the same in every town: the outline colour and weight of the Kettle, speckle
  texture, film grain, `palette(time)` shading (sprite versions include `PV` and `LIQ`), reflections,
  and basic parts. Parts have variants: walls (horizontal or vertical planks, shingle siding, plaster,
  stone base), roofs (gable, hip, shed, flat with a roof garden, tower), windows (square, arched,
  round, bay; shutters and flower boxes), doors, awnings (striped scalloped, plain canvas, tarp),
  shopfront fillings (shelves with jars, crates of fish, seed sacks, tools, counter), signs (hanging,
  board, painted), props (pots, lanterns, string lights, benches, barrels, ropes, nets, crates) and
  weathering (moss, patched boards, faded paint, a crooked shingle).
- **A building is data:** an entry with id, x, width, floors, wall and roof parts, front type,
  palette family, seed, props, its hero piece and its states (dusk, closed, progress). New buildings
  are entries, not new drawing code; only hero pieces are drawn by hand.
- **The 80/20 rule:** about 80% of a place comes from the kit and 20% from one hand-drawn **hero piece**
  that makes it memorable: Marisol's fish sign and awning, Tobi's half-built skiff, Penny's nest box
  with the gull, the Guild house tower, the Night Stall's lanterns.
- **Variety rules:** each building has its own seed, so weathering and small props differ but never
  change between visits; two neighbours never share both roof type and colour family; every place
  has its own silhouette (height, roof line, overhang, tower or terrace). A test checks the
  neighbour rule.
- **Town style packs** sit on top of the core: materials, roof forms, palette, ground, props, the
  layout's shape (a row, floating rafts, cliff terraces, a maze of wrecks), landmark, life, night
  light and sound. 0.7.2.1 builds the core and the **Lantern Harbor** pack (warm mint, coral and
  lantern light; plank quay and stone wall; a row of shops). Each other town gets its pack in the
  version that builds it (Hush Atoll in 0.7.5), and each has a **quiet** and an **awake** state.

#### Materials and texture

Every surface is a **material** of the shared core, usable on any wall, roof or floor. Textures stay
light and soft (the owner's taste: pastel with a light texture, never photo-real or chunky pixels),
are painted once into the cached sprite, follow `palette(time)`, and are seeded so a wall keeps its
own grain, cracks and moss on every visit. Front buildings carry the most detail; the back row is
simpler.

| Material | Detail |
|---|---|
| Wooden planks | Fine grain, an occasional knot, nail heads, board joints, a slight shade change per board, peeling paint when old |
| Brick | Running bond, lighter mortar lines, a shade change per brick, a few chipped or mossy bricks |
| Field stone (the quay) | Rounded irregular stones, moss in the joints, a damp band near the water |
| Plaster or painted wall | Soft blotches, hairline cracks, faded paint under the eaves, rain streaks |
| Shingles and tiles | Overlapping rows, one or two crooked or off-colour, moss at the edges |
| Corrugated metal | Ridges and rust runs from the nails (for Saltmarrow later) |
| Awning canvas | A fine weave, folds, slightly worn edges |
| Glass | A slanted gleam, the sky's reflection, warm light from inside at night |

Each material takes a **wear** setting from new and tidy to old and mossy: Marisol's store is kept up,
the boarded Guild house is very old, and in the quiet towns wear eases when a town wakes. Part A
starts with a **material sheet**: every material at three levels of wear in one picture, for the
owner to judge before Marisol's store uses them.

#### Layers and life

- Back: sky and Lumora's moon, the far islands with Beacon One, big trees and the back-row roofs.
  Middle: the buildings. Front: the quay's stone wall, posts, ropes, reeds and lily pads. Water with
  reflections below, as at sea.
- Live details over the cached sprites: chimney smoke, flags, lantern glow at dusk, string lights,
  birds, people. All follow Reduce motion.
- 0.7.2's visible progress stays and becomes part of the buildings: the finished skiff and clean
  slipway after Tobi's first restoration, gangway and pier lanterns after the engine patch, warm lamps
  and the bench after Beacon One.

#### Unchanged from 0.7.2

Arrival at the berth, Board the Kettle, walking rules and the day clock, the companion ashore, the
Night Stall menu and rumour, chart availability, Mira at the lagoon, requests, mail and every service
panel. **Saves:** `S.shore` keeps its shape; an old position on the 600-unit pier maps to the nearest
place on the new promenade, and the old `upper` floor maps to the square.

#### Panels with a face (light touch)

The service panels keep their content. Each gets a header with the person at their place and their
colour family (Marisol, Tobi, the night cook, Penny's post, the twins). Deeper per-person panels are
later work.

#### Performance

Each building is its own cached sprite, so only those on screen are stamped; the far layer is one
cached strip. The boardwalk scene must stay within the harbor budget (2,400 canvas calls per frame)
by day and at night. Compare screenshots before and after any speed-up.

#### Tests

- Update `tests/25-boardwalk.test.js` to the new places and one level.
- Composition: sideways (844×390) and upright (390×844, 360×640) the hero building at each place
  fills the target share of the height and no screen is more than a third empty water.
- Every place can be reached and used by tap and by keyboard; hit targets do not overlap; the prompt
  names the right person.
- The neighbour variety rule; buildings draw the same after a reload (seeded).
- Old saves: a 0.7.2 `S.shore` on the pier and on the upper walk loads to the nearest place.
- Performance at morning, noon, dusk and night; screenshots at those hours on PC and phone.

#### Build checkpoints

1. **A. Kit and one place:** the material sheet (shown to the owner first), the shared core parts and
   Marisol's store, matching the mock-up in the game's real style. Show the owner phone screenshots
   before going on.
2. **B. The promenade:** all places, one level, the new layout and camera, save mapping.
3. **C. Life and progress:** people at their places, live details, night, visible progress.
4. **D. Panel headers.**
5. **E.** Tests, performance, screenshots, documentation, then the release with the owner's go.

#### Answered by the owner (10 December 2026)

1. Released as **0.7.2.1**, before 0.7.4's festivals use the square.
2. One level, without the upper walk.
3. The musholla and the chapel on a quiet rise behind the square; their look is shown to the owner
   before release.
4. About five screens long, tuned after a phone playtest.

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
