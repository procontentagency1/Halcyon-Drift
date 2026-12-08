# Halcyon Drift: design document

**This file is the source of truth for design decisions.** It replaces the illustrated design document
artifact, which is retired and no longer updated.
Change a decision here only with the owner's agreement, and note the date. Status of what is built is in
`HANDOFF.md`, every shipped change in `CHANGELOG.md`, how the code works in `AGENTS.md`.

**Last updated: 8 December 2026.** The **Vision to 1.0** section below is the agreed direction for
the whole game (story, systems, roadmap). The details per system live in `docs/design/` (table below).
When you change a design file, update its date here and add a line to the Decision log for every
decision.

**Where the details are** (a section named in any design file is found through this table):

| File | Sections |
|---|---|
| `docs/DESIGN.md` (this file) | The game in one paragraph, Five pillars, Vision to 1.0, Phones and PC, Online co-op, Art direction, **Build plan**, **Decision log** |
| `docs/design/world.md` | World and story, Seasons and acts, People (with the body kit and the cast), Every place worth returning to, Wren's writings, Story steps in later versions, Faith and kindness |
| `docs/design/harbor.md` | The first season, Progression, Lively Harbor (0.5 to 0.7, festivals), Walking Lantern Harbor, Shops and convenience, A day, Resources |
| `docs/design/homestead.md` | Homestead: land aboard, crops, processing, ranching, tools, crafting recipes, Farming skill, farming and ranching like Stardew, pacing, balance |
| `docs/design/building.md` | Upgrading and building (who makes what, material ladder), Build catalogue, Ship building, **Visible progress**, Rooms and decor, Boat upkeep |
| `docs/design/sea.md` | The sea, The chart (routes and navigation), What opens when, Exploration, the Deep Caves, Where every material comes from, Sailing speed (engines and boosts), Fishing |
| `docs/design/depth.md` | Depth plan: the item web, counts against Stardew, what each system needs, order of work |
| `docs/WRITING.md` | How to write people, lines, letters and scenes |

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
   (from 0.9; see `docs/design/homestead.md`).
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
owner's yes. Details per system are in `docs/design/`; this section is how they fit together.

### What 1.0 means

**1.0 is the finished story**: the Moonwell and the ending, with a world worth staying in afterwards.
Everything before it is a chapter. Co-op comes after 1.0. **Decided** by the owner, 8 December 2026: a
clear finish line for the project; the game goes on after the ending (After the ending), and updates
after 1.0 add towns and co-op without waiting for story.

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

### The story: "Love lets go" (decided by the owner, 8 December 2026)

Replaces the earlier "listening" story, whose midpoint ("the beacons you lit made things worse") made
the player's work feel wrong. Lighting a beacon is now **always good**.

- **In one sentence:** raise a lost Wayfin calf and relight the beacons that guide her family home,
  finishing the promise your grandfather gave his life to.
- **Theme, simple enough for a child:** love lets go, and what we love comes home. It covers the calf
  (letting her go), Tobi (letting go of anger), Pell and Vale (letting go of guilt) and the player
  (forgiving Wren).
- **The world's rules:** the **Wayfins**, huge gentle whales with glowing fin-lines, once guided ships
  between the towns; the Lantern Routes are their old migration paths and the beacons stand on their
  song-stones. Forty years ago, in a great storm, **the Long Dark**, every beacon failed: the Wayfins
  lost their way and vanished, and the towns drifted apart. That is **the Quiet**. Every beacon lit
  reconnects a town and calls the Wayfins closer.
- **The spine.** Once upon a time, Wayfins and beacons joined Lumora's towns. Every day since the
  Quiet, Lantern Harbor has got by alone. One day you arrive with Wren's Kettle and find the calf he
  left in your care. Because of that, you light the beacons one by one and she grows. Because of that,
  towns, friends and families find each other again, and old wounds open. Until finally, at the
  Moonwell, her family comes and you let her go. And ever since, she comes home to visit.
- **Want and need.** The player *wants* to light every beacon and keep the calf; the player *needs* to
  learn to let go, and to forgive Wren for leaving his family.
- **Three layers of secret**, each answering one question and raising the next:

  | Chapter | Revealed | The question that pulls the player on |
  |---|---|---|
  | 1 | Wren left the calf in a hidden cove: "Look after her for me." | Why did Wren care so much for this whale? |
  | 5 (midpoint) | Wren's journal in his first boat's wreck: on the night of the Long Dark the calf's mother died saving his boat; he promised to bring her calf home, and the promise cost him his family | But why did every beacon fail that night? |
  | 7 (all is lost) | **Director Vale confesses:** as a young keeper on duty that night he forced the beacons past their limit to cut through the storm, on the Guild's orders; they overloaded and all went dark. He buried Wren's name to hide it and has carried the guilt for forty years | Can the harbor forgive? |
  | Finale | Wren's last letter, and a letter from the player's parent | (answered) |

- **Director Vale** (decided): the Beacon Guild's friendly, very protective director. He helps the
  player with contracts, money and materials, but always urges "slowly, safely" and warns against the
  long voyages, which feels wise until it feels odd. His secret is only about the past: the player's
  beacons, lit Wren's way, are always good. Not a villain: he confesses, Tobi is angry for one scene and
  forgives at the festival, and Vale lights the last beacon himself to make amends.
- **Small conflicts between people** (subtle, through heart scenes and lines): Tobi resents Wren for
  leaving him to rebuild alone, then turns that anger on Vale, then forgives both; Pell believes his
  dark beacon was his fault and learns it was not; Marisol and Tobi argue whether the harbor should be
  rebuilt or left; Anwen (data) and Hum (songs) disagree about the Wayfins and both turn out right;
  Juno wants to sell Wayfin relics and changes her mind; Kiki wants to sail away while Bas wants to stay,
  a small mirror of letting go; the player's parent, never seen, writes now and then, still hurt by
  Wren, and at the end receives his journal page and makes peace.
- **Arcs kept from before:** Marisol, who looks after everyone, finds a dream of her own; Hum, who
  distrusts people, trusts the player because of the calf; every new person gets a flaw and an arc.
- **Progress always feels good.** Sad moments are allowed only as the spark for a happier one after
  them, as in *Up*. About nine tenths of the journey is light and joyful.

  | Sad moment | The happier moment it leads to |
  |---|---|
  | The mother's death (chapter 5), told as a brave rescue | Gratitude; the calf sings her mother's song for the first time |
  | The storm (chapter 7): the calf strands, frightened but not badly hurt | The whole harbor keeps her company all night with lamps, songs and food: the warmest scene in the game, where every kindness pays off |
  | Vale's confession | The harbor makes peace; Vale lights the last beacon |
  | Letting her go at the Moonwell, framed as a graduation | The next morning she greets the Kettle at the harbor mouth |

- **The calf is a joy, never a chore.** The player names her. She grows on every Beacon Night and learns
  a new trick (splashing, jumping, following the Kettle, bringing finds from the sea such as treasure or where a rare fish bites; home
  gifts stay the pets' job) and a new
  ability: herding fish toward the line, pushing the Kettle faster, finding treasure, guiding the way
  in the caves, towing the homestead raft, singing. She is never sick, hungry or sad from neglect;
  feeding and play are optional and give hearts and small gifts; after an absence she is glad, never
  reproachful. Small weekly moments (a new trick through play) keep her growth visible between beacons,
  and Wren's logbook keeps a "growing up" page with a picture per chapter. No timer ever: she waits.
- **Pets are who stays.** The calf goes and comes back; the pets are home. On the storm night they stay
  at the player's side, and the morning after the farewell the cat sleeps on the player's lap and the
  puppy waits on deck. Pets keep their own role and grow too (`docs/design/harbor.md`, Pets after 0.6).
- **Beacon Night: every beacon is a celebration** (like the Junimo scene after a Community Center room):
  the light runs along the route, the calf sings and her family answers from far away; at once a new
  town, new shop goods, new seeds and fish, a gift from the keeper, and the calf grows. **People gain
  too:** the lit route is fast and needs no fuel, trade returns with better goods and prices, a new
  resident moves to the harbor, more boats moor, houses light their windows, fish come back, and a bond
  between towns is mended. The next morning's summary shows the harbor changed ("Lantern Harbor: two
  new boats moored"), a lantern is added for the Lantern Festival, and a letter from Wren points to the
  next beacon with one more clue.
- **Climax:** in the worst storm of the Long Dark season the Kettle's engine fails on the way to the
  Moonwell and **Tobi tows her**, as Wren once towed him home. Every friend's town lights its beacon;
  the beacons sing; the Wayfins come.
- **Setups and payoffs**

  | Setup | Payoff |
  |---|---|
  | Wren hums a strange tune in his letters | It is the calf's mother's song; the calf sings it at the midpoint and at the Moonwell |
  | Pip's lantern flickers for no reason | It answers song-stones: Pip sailed with Wren and the Tidefolk |
  | Wren towed Tobi home after the Quiet | At the climax Tobi tows the Kettle to the Moonwell |
  | Vale always says "slowly, safely" | His confession: he once pushed too hard, and everyone paid |
  | The opening letter: "If you're reading this, the Kettle is yours" | Wren's last letter opens the same way: "I chose the sea and missed you growing up. You chose both. I'm proud." |
  | The logbook's blank pages | The last page is written by the player |

- **Cave monsters:** creatures twisted by the dark of the Long Dark (working name: dark-touched),
  drawn to the deep caves; defeated, they burst into light and song-shards. The Tidefolk, keepers of
  the Wayfin songs who have avoided people since the Long Dark, and the Wayfins are never enemies.
- **Grandpa Wren** (decided): he reached the Moonwell late in life, came home, wrote his letters for his
  grandchild and died peacefully; his last letter waits at the Moonwell. It agrees with the game's text
  ("since he passed"). His letters are real things he wrote while alive: **no ghost or spirit ever
  appears or speaks** (Faith and kindness); death is treated with respect and grief gently.
- **After the ending:** the calf, grown, visits the harbor mouth at every new moon; on every Moonwell
  Night she comes with her family, and one year with a calf of her own. What we love comes home.

### Chapters

| Chapter | Beacon and place | Key people | Story | New play |
|---|---|---|---|---|
| Prologue (built; 0.6.1 polishes it) | Beacon One, Lantern Harbor | Marisol, Tobi, Pell | Restore the Kettle, light Beacon One | Fishing, garden, friends, pets |
| 1 | Beacon Two, past Moonglass Flats | Dr. Anwen Ka | **The calf** in a hidden cove with Wren's note; Anwen helps her grow strong | Festivals, calendar, Wren's logbook pages, the calf, tidal cave |
| 2 | The Deep Caves under the harbor | Tobi, the blacksmith | Tobi rebuilds Wren's hidden submarine, the **Teacup**; the calf senses song-stones and guides it; dark-touched creatures | Submarine combat, sea companions, tool upgrades |
| 3 | Beacon Three, Fernwick Floats | Nell, Director Vale | The Guild arrives, kind and cautious; Fernwick says Wren left his family; Tobi admits his resentment; the calf tows the raft | The homestead aboard, coral trees, processing, ranch |
| 4 | Beacon Four, Coralcourt | Sora and Ilo | Glass for the beacon's lens; a frightened Tidefolk child; the calf finds a hidden route | The Kettle's third floor, free decorating, customising |
| 5 (midpoint) | Beacon Five, Saltmarrow Wrecks | Juno | Wren's first boat and journal: the mother's rescue and Wren's promise; the calf sings her mother's song | Crane, dive bell, deeper caves |
| 6 | Beacon Six, Kelp Cathedral | Hum | Earning the Tidefolk's trust; Hum teaches the Wayfin song; her family answers for the first time | Tidefolk barter, songs, the seabed farm |
| 7 (all is lost) | Beacon Seven, Spireback Atolls | The last keeper, Vale | The worst storm; the calf strands at the harbor and everyone keeps her company; Vale confesses | Rough-sea days, long routes |
| Finale | The Moonwell | Everyone | Tobi tows the Kettle; Vale lights the last beacon; the Wayfins come; letting her go; Wren's last letter | The ending |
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
| Fishing: coins, specimens for Anwen's research, cooking | Meals, logbook pages, the smoker |
| Garden and ranch: produce and goods | Sales, gifts, meals, pet food, processing, logbook pages |
| Deep Caves: ores, salvage, song-shards (pieces of the Wayfin song) | Tool, Kettle and submarine upgrades; logbook pages; beacons |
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
- **Choose a branch at levels 5 and 10** for every skill (Farming's choices, in `docs/design/homestead.md`, are the model).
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
- **The homestead aboard:** raft sections lashed to the Kettle, laid out freely (see `docs/design/homestead.md`).
- **Harbor projects** chosen through Wren's logbook.

### Upgrading and building

Who makes what, the material ladder, unlock rules and Tobi's job board: `docs/design/building.md`.

### More taken from Stardew, our way

1. **Shipping crate:** a crate on the Kettle's deck. Put things in any time; at dawn **Penny** flies it
   to the harbor and the morning summary shows "Penny sold: …, +840 coins". Selling at Marisol's still pays
   the same day.
2. **A festival every season,** on top of the moon events: Spring's Flower Festival (day 14), a
   Summer regatta of decorated boats along a Lantern Route, a Autumn harvest and catch show
   (judged), and the Lantern Festival closing Winter.
3. **Collections** in one tab of the Log (fish for Anwen's research, cave creatures, shells and pearls,
   recipes, sea companions, Wren's letters), with a reward at each milestone; an aquarium aboard shows
   live fish you caught.
4. **Seasonal finds:** floating finds and low-tide rock pools change by season (sea blossoms in
   Spring, sweet kelp fruit in Summer…), for meals, gifts and logbook pages.
5. **Fishing, deeper:** bait and tackle, seasonal fish, crab traps on the raft's edge, fish pens in the
   underwater layer that breed fish and give roe or pearls.
6. **Gifts and words:** a gift-taste table per person (loved, liked, neutral, disliked) plus a few
   things everyone loves; each person gets lines per season, weather, heart level and story event.
7. **Wren's secret notes:** hidden in odd places, found through bottles or Pip's finds, leading to small
   treasures, hidden spots or a legendary fish.
8. **Four kinds of animals, kept apart** (decided 8 December 2026): **pets** (home and daily life,
   many and small, they stay for good), **the Wayfin calf** (story and adventure at sea, only one, grows
   by chapter, goes home and visits), **sea companions** (helpers in the caves, bought and levelled up
   to the Megalodon) and **ranch animals** (produce). Each has its own tab and its own rules, and none
   does another's job.
9. **A calm screen:** one morning summary and one **Today** list in the Log gather everything; the
   main screen shows only the ★ goal; at most 3 new things are offered per day.
10. **Late money goals:** big harbor projects, rare decor, luxury Kettle customising, the Megalodon,
    festival donations.

**Not taken:** saving only at bedtime (autosave suits phones), losing items when you pass out in the
caves, and romance.

### Faith and kindness

How the game carries Islamic values quietly, people of more than one faith, and kindness with real
effects: `docs/design/world.md`.

### Watch throughout

Phones first (one thumb, big targets, portrait and landscape); 60 fps with the near layer drawn twice
(cache the homestead, simplify it when sailing); Reduce motion for every new animation and shake; at
most one new big system per version; new ideas go into a queue for a later version, not into the
release being built.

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

**The look of the interface: the Kettle and Wren's logbook (decided 8 December 2026).** Today the UI is
clean and readable but could belong to any web app; only Wren's cream notes and the chart feel like this
game. Ease comes first: contrast stays high, buttons stay at least 44 px, and decoration lives only on
frames, never inside lists or text.

1. **A porthole clock** at the top left, the game's signature like Stardew's clock: moon phase, weather,
   time, day and season in one round window; coins in a small purse under it.
2. **The big action button as a life ring**, pink and white like the Kettle's hull stripe; same size,
   label in the middle.
3. **Energy, fuel and hull** stay bars, on a small brass-rimmed instrument plate, each with an icon.
4. **Two families of panels:** *logbook paper* (cream, softly textured) for everything that is a record:
   the Log, letters, the chart, Memories, Legends, the day summary; *night glass* (today's violet, with a
   thin rope border) for shops and menus. The player knows at a glance "a record" or "a trade".
5. **Tabs like small luggage tags**; the ★ goal like a pin on the chart.
6. **Portraits in dialogue**, three or four expressions per person, drawn in code (0.7.3).
7. **Toasts as a slip of paper** sliding in, a gull icon for mail, placed clear of the meters.
8. **Stamps in the day summary**, like a passport: one for each beacon, festival and legend (0.7.5).
9. **Sounds and motion:** a soft wooden tap, a page turning; panels unfold like paper, with Reduce
   motion respected. No new font files (Fredoka and Nunito stay).

The first five and the toasts come in the 0.6.1 art pass, after the owner sees a phone mock-up.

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
| 0.6.1 | Art pass: distinct people and more beautiful new buildings; fixes from the owner's phone playtest of 0.6.0; Beacon One's "offerings" renamed "supplies"; the clearer names in the game (Spring, Summer, Autumn, Winter; coins; sea glass; sprinkler; Decision log, 8 December 2026); the interface look (porthole clock, life-ring button, instrument plate, logbook paper and night glass panels, paper toasts), after a phone mock-up; the body kit for people (height, build, age, hair, clothes, prop, idle action) and the silhouette test, redrawing the seven people in the game | Next |
| 0.7.1 | Year one complete, part 1: crops for every season, cooking with crops, more cooking and crafting recipes, the item web test; save slots and a settings menu (volume, Reduce motion, text size); every basic material gets a main source with a tool, storm wash-ups and shop fallbacks; the boat hook; the bag, and the rod moving to Marisol's with the first tackle; Marisol's general store as the one stop and "Buy what's missing" | Planned |
| 0.7.2 | Year one complete, part 2: the harbor boardwalk (walking Lantern Harbor, stage A); pets follow you on the boardwalk; the harbor starts to visibly liven up as you help; the night cook's stall; open or closed on the map | Planned |
| 0.7.3 | Year one complete, part 3: festivals (two a season), calendar, birthdays, the Sharing Moon, Lantern Harbor's lines and heart scenes to the year-one target (`docs/WRITING.md`); a pet parade at a festival, pets' birthdays; the lamp for night fishing; portraits in dialogue | Planned |
| 0.7.4 | Chapter 1, Beacon Two: the route network prototype (2 routes, 1 junction), the Wayfin calf and the first Beacon Night, the tidal cave; wrecks and rock pools; Wren's secret notes on the routes and his journal in fixed places; the sonar at Hush Atoll; Penny's catalogue | Planned |
| 0.7.5 | Chapter 1 continued: Wren's logbook pages, skill branches, the shipping crate, the Today list, Memories; the view at anchor and the Kettle album; the Legends page and three legends, morning surprises, the Seen page, stamps in the day summary | Planned |
| 0.8 | Chapter 2, the Deep Caves: the Teacup, auto-aim combat, 10 floors, a boss, 2 weapons, 2 sea companions, Diving skill, the blacksmith and the material ladder (tools: the version's one new upgrade track), the first Kettle Refit (Copper), the Furnace, the economy simulator; the blacksmith's character sheet | Planned |
| 0.9 | Chapter 3, Homestead and Fernwick: Fernwick's and Hush Atoll's walkable dock streets, the raft lashed to the Kettle and walkable, tides and anchorages, coral trees, Farming skill, processing, chests, Tobi's job board, the Summer regatta; pet bonds and tricks | Planned |
| 0.10 | Chapter 3 continued, the Ranch: the underwater layer, sea animals, coops and pens, fish pens, the Autumn show; cave floors 11–20 and Iron | Planned |
| 0.11 | Chapter 4, Coralcourt: Beacon Four, Coralcourt's dock street, walkable harbor interiors, the third floor, free decorating, chosen rooms, outside and character customising | Planned |
| 0.12 | Chapter 5, Saltmarrow: Beacon Five, Saltmarrow's dock street, Juno, crane and dive bell, deeper caves, the midpoint | Planned |
| 0.13 | Chapter 6, Kelp Cathedral: Beacon Six, the Tidefolk's walkway, Hum and the Tidefolk, songs, the seabed farm | Planned |
| 0.14 | Chapter 7, Spireback Atolls: Beacon Seven, Spireback's dock street, rough-sea days, the stranded Wayfin calf | Planned |
| 0.15 | Polish: a full year balanced with the economy simulator, visuals and animation polished, tutorials checked end to end, credits, accessibility, and every content target (`docs/design/depth.md`, Content targets per version) met | Planned |
| 1.0 | Finale, the Moonwell: the ending, Wren's last letter, the world after (After the ending: the Trench and the Megalodon, the keepers' challenges, completion, year two) | Planned |
| After 1.0 | Online co-op; one town widened per update (1.1 Fernwick, 1.2 Coralcourt, …) | Ideas |
| Later (owner, 8 December 2026) | Offline install on phones (PWA) | Later |

**One version, one release (decided 8 December 2026).** Each row is one release: built, tested, pushed and
played by the owner on a phone. Its parts are internal checkpoints for the AI (tests green before the
next part), not separate releases. The owner plays a version midway only in three places where a
wrong feel is costly to fix late: the cave prototype (0.8), the walkable homestead (0.9) and the harbor
interiors (0.11). Small fixes go into the next version unless they block play; a fix that blocks play
is its own fix release (0.x.y+1). About 15 versions from 0.6.1 to 1.0, so about 18 playtests in all.

**How a version is built (decided 8 December 2026).** The plan above is deliberately detailed only for
the next versions; later ones are outlines, because playtests change them. Before building a version:

1. Read its row here, its sections in the topic files, the Depth plan counts and the item web. Plans
   for one version are spread over several files (for example kindness, pets and engines each list
   their own versions), so also search for its number: `grep -rn "0\.8" docs/`.
2. Write a **spec** for it in the topic file where it belongs (for example "0.7.1 spec" in
   `docs/design/homestead.md`): every new item with its numbers, screens and controls on phone and PC,
   saved fields and migration, the tests to add, and how it is split into parts. Ask the owner only what
   the documents do not answer. Every spec also covers:
   - **Content targets:** the counts this version must reach (`docs/design/depth.md`, Content targets
     per version).
   - **Music and sound:** every new place, creature and festival brings its own. The AI composes them in
     code: generative moods in `SONGS` (`js/18-sound.js`), plus fixed composed motifs for key themes
     (the Wayfin's song, Wren's tune, Beacon Night). The AI cannot hear them, so the owner judges them
     by ear in each playtest; recorded tracks are optional, later.
   - **Tutorial:** every new system brings its own first-time tips (`tips()` in `js/17-guide.js`).
   - **Visible change:** what visibly changes on the Kettle, the homestead, the harbor or the sea
     (`docs/design/building.md`, Visible progress), with before and after screenshots on a phone.
   - **Side places:** a chapter's spec designs one or two side places per new route
     (`docs/design/sea.md`, What opens when).
3. Show the owner a short summary in Indonesian and wait for a yes; then build it part by part
   (`AGENTS.md`, Versions, branches and releasing).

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
10. The Lantern Festival closes each year (end of Winter), first held in 0.7 with Beacon Two.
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
income, and bring a basic four-pot sprinkler forward to give the first harvests a savings goal.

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
Vision to 1.0: Tobi builds big things, a new blacksmith upgrades tools, weapons and modules, the player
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
and about 80 crafting recipes are written into Homestead. The ferment cask becomes a **juice press**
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

**8 December 2026, by the owner:** 1.0 is the ending (the finished story; the game goes on after it).
Grandpa Wren reached the Moonwell late in life, came home, wrote his letters and died peacefully; his
letters are real, and no ghost or spirit appears. Director Vale is still open. The design is split into
an index (`docs/DESIGN.md`: Vision, Build plan, Decision log) and topic files in `docs/design/`, so an
agent reads only what a task needs; nothing in the content changed.

**8 December 2026, by the owner:** the story becomes **"Love lets go"** (Vision to 1.0): the player
raises a lost Wayfin calf that Wren left in their care and relights the beacons that guide her family
home; lighting a beacon is always good; the Quiet came from the Long Dark storm, when the beacons were
forced past their limit; three layers of secret (the calf, Wren's promise, Vale's confession); Director
Vale is decided as a kind, protective director who hid his guilt and makes amends; small conflicts
between people; sad moments only as the spark for happier ones; the calf is a joy, never a chore;
Beacon Night celebrates every beacon with gains for people too; she visits after the ending. Replaces
the "listening" story and the Guild's amplifiers.

**8 December 2026, by the owner:** four kinds of animals with separate roles: pets (home, they stay),
the Wayfin calf (story at sea), sea companions (caves) and ranch animals (produce); the calf's gifts are
sea finds, home gifts stay the pets'. Pets are "who stays" in the story and grow too: they walk with
the player on the boardwalk (0.7.2), a pet parade and birthdays (0.7.3), moments with the calf (0.7.4),
bonds and tricks (0.9), the pet room (0.11); never a chore (Pets after 0.6 in `docs/design/harbor.md`).

**8 December 2026, by the owner:** 0.7.4 was too full for "at most one new big system per version", so
it is split: 0.7.4 the route network, Beacon Two, the Wayfin calf, the first Beacon Night and the tidal
cave; 0.7.5 Wren's logbook pages, skill branches, the shipping crate, the Today list and Memories. 0.7 now
has five parts.

**8 December 2026, by the owner:** one version, one release: the parts of a version are internal
checkpoints, and the owner plays midway only in 0.8, 0.9 and 0.11. A 0.15 Polish version before 1.0.
Every spec covers its content targets, music and sound (composed in code by the AI, judged by the
owner's ear), tutorials and side places. A table of content targets per version in
`docs/design/depth.md`. Save slots and a settings menu go in 0.7.1.

**8 December 2026, by the owner:** Visible progress (`docs/design/building.md`): no version ships without
a visible change; the Kettle gets more beautiful and more advanced (warm and handmade, never sci-fi)
inside and out with each metal of the material ladder, through a Refit with one small gain;
the garden, the animal buildings and the underwater layer each have a visible ladder; every animal
owned is drawn; the harbor and the lit routes change too; the view at anchor and the Kettle album in 0.7.5.

**8 December 2026, by the owner:** every basic material has four ways in (a main source with a tool,
random finds, a shop fallback, automation later) and every area a signature material (`docs/design/sea.md`,
Where every material comes from). Wren's writings are of three kinds, each placed on purpose: the
journal in fixed places per chapter, about 20 secret notes per open route with a weekly guarantee, and
logbook pages that show where each item comes from (`docs/design/world.md`). Cave floors 11–20 and
Iron come in 0.10, so the metals arrive one every two versions (0.8, 0.10, 0.12, 0.13 to 0.14).

**8 December 2026, by the owner:** four places to upgrade, no more: Tobi (everything built, including
a **Refit** of the Kettle per metal: engine, hull, look and one small gain together), the blacksmith
(tools and weapons), shops (gear in three tiers: rod, lamp, bag, sonar) and the workbench (crafts, the
**Furnace** to smelt aboard from 0.8). At most one new upgrade track per version. Sea moss and guano get
real uses. The goal stays fun and addictive: fewer, bigger upgrade moments, always clear where to go.

**8 December 2026, by the owner:** clearer, common names everywhere. Seasons: Bloomtide, Glimmertide,
Driftfall, Stillwater become **Spring, Summer, Autumn, Winter**. Metals: Reefcopper, Glimmer iron,
Moonsilver, Songsteel become **Copper, Iron, Silver, Gold**. The Tidemark (TM) becomes **coins**; the
anchor-smith the **blacksmith**; the kiln the **Furnace**; drip coils **sprinklers**; gull scarecrows
**scarecrows**; the moonglass shard **sea glass**; salvage bars **scrap bars**; the cordial press the
**juice press**. Animals: Lullatee, Snoutseal, Fluffray, Cloudhen, Honeyjelly become Moon manatee, Truffle
seal, Wool ray, Golden puffhen, Honey jellyfish. Crops: Cran-kelp, Ink aubergine, Honey tuber, Copper
beet, Saltwheat, Tidecorn, Blushfruit, Saltlime become Kelp berry, Ink eggplant, Sweet potato, Red beet,
Sea wheat, Sea corn, Sea peach, Sea lime, and run-together names get a space (Moon pumpkin, Dusk grape,
Lantern plum, Pearl fig). Places, people, fish, the Wayfins, the Kettle and the Teacup keep their names.
The game still shows the old names until 0.6.1 changes its text (only text: saves keep working).
Tools: five at the blacksmith, five tiers each (watering can, boat hook, kelp sickle, scraper, brush and
pail); the seed basket is dropped for swiping a row; the rod is gear and the drill a module. What is
fixed to the Kettle is Tobi's, what you carry comes from a shop or the blacksmith. Gear in year one
(0.7.1, 0.7.3, 0.7.4). A Machines family in crafting; make 1, 5 or 10 at once.

**8 December 2026, by the owner:** every person has a purpose: at least three of five roles (a service,
missions, a story arc, a festival part, something they open). Roles tidied: Mira handles every animal
(the aquarium keeper is dropped), the blacksmith gives the cave hunting goals, Sora and Ilo are master
and apprentice instead of twins, Kiki and Bas host festival games and their album is the Collections
book, Vale runs the harbor orders board. Every open slot has a role (Lantern Harbor's library and museum
keeper and night cook; Hush Atoll's radio operator; Fernwick's tailor and miller; Coralcourt's painter;
Saltmarrow's mechanic and salvage captain; a Tidefolk song teacher; a storm fisher), 25 people and Vale
by 1.0. Shops and convenience: no supermarket villain; Marisol as the one stop, "Buy what's missing",
Penny's catalogue by mail, open or closed on the map.

**8 December 2026, by the owner:** Legends of the Lantern Routes (about ten myths that turn out true, in
four steps, wonders of creation and never magic, never pushed on the player) and richer surprises (about
40 by 0.15) that never get in the way: at most one daily event and one morning surprise, no pop-ups
during play, small rewards. The interface gets its own look, "the Kettle and Wren's logbook", with ease
first: a porthole clock, a life-ring action button, logbook paper and night glass panels, portraits,
stamps.

**8 December 2026, by the owner:** how people look: a body kit (height, build, age, about 12 kinds of
hair and headwear, about 10 kinds of clothes, a prop and an idle action each, one signature colour per
town), natural variety (skin tones, ages, body shapes, some Muslim women in a hijab), never two alike in a
town, a silhouette test for every version that adds people, and a cast table for all 26
(`docs/design/world.md`). Built in the 0.6.1 art pass for the seven people in the game.
