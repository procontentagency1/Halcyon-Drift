# Halcyon Drift: design document

**This file is the source of truth for design decisions.** It replaces the illustrated design document
artifact, which is retired and no longer updated.
Change a decision here only with the owner's agreement, and note the date. Status of what is built is in
`HANDOFF.md`, every shipped change in `CHANGELOG.md`, how the code works in `AGENTS.md`.

**Last updated: 9 December 2026.** The **Vision to 1.0** section below is the agreed direction for
the whole game (story, systems, roadmap). The details per system live in `docs/design/` (table below).
When you change a design file, update its date here and add a line to the Decision log
(`docs/design/decisions.md`) for every decision.

**Where the details are** (a section named in any design file is found through this table):

| File | Sections |
|---|---|
| `docs/DESIGN.md` (this file) | The game in one paragraph, Five pillars, Vision to 1.0, Phones and PC, Online co-op, Art direction, **Build plan**, Decision log (a pointer) |
| `docs/design/world.md` | World and story, The shape of the world (places, people, homes, beacons as our Community Center, quiet towns, festivals and requests spread out), Seasons and acts, People (with the body kit and the cast, and the 0.6.1 spec), Every place worth returning to, The Tidefolk, Wren's writings, Story steps in later versions, Faith and kindness |
| `docs/design/harbor.md` | The first season, Progression, Lively Harbor (0.5 to 0.7, festivals), Walking Lantern Harbor, Shops and convenience, A day, Resources |
| `docs/design/homestead.md` | Homestead: land aboard, crops, processing, ranching, tools, crafting recipes, Farming skill, farming and ranching like Stardew, pacing, balance |
| `docs/design/building.md` | Upgrading and building (who makes what, material ladder), Build catalogue, Ship building, **Visible progress**, Rooms and decor, Boat upkeep |
| `docs/design/sea.md` | The sea, The chart (one ring of sea, quiet towns, fog around the secrets, the Moonwell, what the player can reach when), Exploration (and what pulls you on), Three layers, Under the sea (dive sites, diving, the Teacup), the Deep Caves, Where every material comes from, Sailing speed (engines and boosts), Fishing |
| `docs/design/interface.md` | Interface: the HUD, panels, toasts, settings and save slots (the 0.6.2 spec) |
| `docs/design/depth.md` | Depth plan: the item web, counts against Stardew, what each system needs, order of work |
| `docs/design/decisions.md` | The Decision log: every decision with its date |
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
  the light runs along the route, the calf sings and her family answers from far away; at once the
  town wakes (quiet towns, `docs/design/world.md`), new shop goods, new seeds and fish, a gift from the keeper, and the calf grows. **People gain
  too:** the lit route is fast and needs no fuel, trade returns with better goods and prices, a visitor from the newly joined town starts coming to the home waters (a visitor, not a new resident: decided 10 December 2026), more boats moor, houses light their windows, fish come back, and a bond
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

**The player never sees chapters (decided 10 December 2026).** The player sees beacons ("Beacons 3/7"); each is lit by filling its supplies, whenever they choose, and Beacons Three and Four come in either order. Chapters stay the working names for the design and the releases (`docs/design/world.md`, The shape of the world).

| Chapter | Beacon and place | Key people | Story | New play |
|---|---|---|---|---|
| Prologue (built; 0.6.1 polishes it) | Beacon One, Lantern Harbor | Marisol, Tobi, Pell | Restore the Kettle, light Beacon One | Fishing, garden, friends, pets |
| 1 | Beacon Two, past Moonglass Flats | Dr. Anwen Ka | **The calf** in a hidden cove with Wren's note; Anwen helps her grow strong | Festivals, calendar, Wren's logbook pages, the calf, tidal cave |
| 2 | The Deep Caves under the harbor | Tobi, the blacksmith | Tobi rebuilds Wren's hidden submarine, the **Teacup**; the calf senses song-stones and guides it; dark-touched creatures | Submarine combat, sea companions, tool upgrades |
| 3 | Beacon Three, Fernwick Floats | Nell, Director Vale | The Guild arrives, kind and cautious; Fernwick says Wren left his family; Tobi admits his resentment; the calf tows the raft | The homestead aboard, coral trees, processing, ranch |
| 4 | Beacon Four, Coralcourt | Sora and Ilo | Glass for the beacon's lens; a frightened Tidefolk child who becomes a friend; the calf finds a hidden route | The Kettle's third floor, free decorating, customising |
| 5 (midpoint) | Beacon Five, Saltmarrow Wrecks | Juno | Wren's first boat and journal: the mother's rescue and Wren's promise; the calf sings her mother's song | Crane, the Teacup's salvage drill, deeper caves |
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
- **A hook for tomorrow:** the end-of-day summary previews the next useful change (a crop ripens,
  Ondo arrives, a festival is two days away, or Penny is bringing a letter). Today shows what is
  relevant when the player wakes up. Both use the same dates and progress.
- **Never a burden:** every side goal is optional and never timed against the player.

**Goals that pull you in without overwhelming you (decided 8 December 2026).** The plan above matches
Stardew's (logbook pages for bundles, the request board for Help Wanted, harbor orders for Special
Orders, heart quests, Collections for the museum). The risks are goals scattered over too many screens
and too many at once. The rules, with **addictive, intuitive and never overwhelming** as the test:

1. **One Journal, four tabs: Today, Goals, Collections, Legends** (0.7.7). Every kind of goal lives
   there, the Log included. A tab appears only once it has something in it, with a one-line tip the
   first time.
2. **One ★ on the main screen.** It shows the tracked goal. Today holds at most five lines, with up
   to three optional ☆ suggestions. Each goal shows its next action, progress, location when relevant,
   and reward or visible result. Tap Journal to open Today, or tap ★ to open the tracked goal's
   details. Use **Show on chart** from the details when the next step has a known location
   ([navigation](design/sea.md#the-chart-one-ring-of-sea-decided-10-december-2026)). Test `J` as the direct keyboard
   shortcut for Journal on PC when specifying the controls.
3. **New kinds of goals arrive one at a time**, each with its version, never several in the first days:
   the ★ and the daily request first, the logbook pages in 0.7.6, harbor orders and Collections later.
4. **Daily requests of five kinds** (0.7.1): a fish, a crop, a meal, a craft, or "take this to someone".
   One a day from the board, never more than two open.
5. **A beacon's goal is its supplies**, a short list with a count ("supplies 2/3"), filled when the player chooses (The shape of the world), never a
   vague task (0.7.6).
6. **At least one logbook page a chapter opens something useful** (a current shortcut, a new dock, a
   ferry), not only decoration, like Stardew's minecarts and greenhouse.
7. **Lanterns at year's end** (0.7.5): at the Winter festival the harbor lights one lantern for each thing
   you reached that year (friends, Collections, the Kettle, beacons, the garden), with gifts at 4 and 8
   lanterns. Never a score to fail, and no ghost: it is the harbor thanking you.
8. **Every milestone gets a small celebration:** a short fanfare and a stamp in the day summary.
9. **The ★ points to an available action.** **Track goal** lets the player choose a chapter step,
   harbor project or personal upgrade, with the available chapter step as the default. Keep the
   player's choice on reload until they change or complete it. When the chosen or default goal is
   waiting, Goals keeps its progress and explains what will make it ready. The ★ can show an available
   suggestion while that goal waits. If nothing is available, leave the HUD clear. When a waiting
   goal becomes ready, show it in Today without replacing an available goal the player chose.
10. **No pile of red dots:** at most one marker on the Journal button, never one per item; nothing is
   lost by ignoring any side goal.

**Journal links.** A letter with a task links to the existing goal through **View goal**. Today
shows the actionable part, with a separate link to Penny's letter archive within the tab. A stall
or workbench can open the same personal upgrade goal. See
[Penny's mail](design/harbor.md#lively-harbor-05-to-07) and
[upgrade tracking](design/building.md#tracking-an-upgrade).

### Growing your character (RPG)

- **Skills:** Fishing, Sailing, Farming (crops and animals), Diving (caves and combat) and Crafting
  (salvage and cooking), each 1 to 10 on the existing XP table.
- **Choose a branch at levels 5 and 10** for every skill (Farming's choices, in `docs/design/homestead.md`, are the model).
  Fishing and Sailing keep the level 5 and 8 abilities they already have; the choices come on top.
- **Turbo** is a Sailing skill unlock with its own control and a small fuel cost per burst. For
  Throttle Up, the glide and docking rules, see [Turbo](design/sea.md#turbo).
- **Gear:** submarine modules (weapon, hull, lamp, engine) and **sea-glass rings** crafted from what you find in the caves,
  in a few limited slots, so players pick a combination.
- **Meals give buffs**, so cooking is preparing for a voyage or a dive.
- **Character customising** at the start (hair, colours, clothes, name) and new clothes from Ondo and
  Coralcourt.
- **Pets and sea companions level up** and each grows one special skill.

### Building your own place

- **One Kettle** (decided 12 December 2026, `docs/design/building.md`): a designed shape with framed
  places whose rooms the player chooses and swaps, growth templates, the hold under water, and one
  world walked with Build, Explore and Room cameras. Still at most three floors above water.
- **Free decorating** inside the rooms on a snapping grid (floor and walls, move and turn); a
  big-button edit mode on phones.
- **Outside:** paint, sails, flags, lamps, a figurehead; the submarine too.
- **The homestead aboard:** walk the raft sections lashed to the Kettle, each with three deck places
  of equal size (fields, coral trees, animal houses) and places at the waterline and under water. Crops and animals are cared for by hand; each building and pen
  also has a panel as a helper. See [Homestead](design/homestead.md).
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
9. **A calm screen:** see Missions and motivation for the single ★, the Today list and the summary
   that previews what is coming. At most three new things are offered per day.
10. **Late money goals:** big harbor projects, rare decor, luxury Kettle customising, the Megalodon,
    festival donations.

**Not taken:** saving only at bedtime (autosave suits phones), losing items when you pass out in the
caves, and romance.

### Faith and kindness

How the game carries Islamic values quietly, people of more than one faith, and kindness with real
effects: `docs/design/world.md`.

### Watch throughout

**Daily-play design checks for 1.0 (proposed 9 December 2026).** A day aboard and a day at sea
should each give the player time for something they chose. Use the
[two day scenarios](design/harbor.md#daily-play-scenarios-for-10) to check for repetitive steering,
mandatory chores, awkward docking and fuel stops that interrupt local errands. The scenarios
inform the existing route and homestead playtests.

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

Use [Painted Lumora](design/art-direction.md) for color and composition, the [asset library](design/asset-library.md) for reusable parts and the [rendering guide](rendering.md) for performance. Keep the moon, terraces, lit water and foreground reeds.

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
6. **Portraits in dialogue**, three or four expressions per person, drawn in code (0.7.5).
7. **Toasts as a slip of paper** sliding in, a gull icon for mail, placed clear of the meters.
8. **Stamps in the day summary**, like a passport: one for each beacon, festival and legend (0.7.7).
9. **Sounds and motion:** a soft wooden tap, a page turning; panels unfold like paper, with Reduce
   motion respected. No new font files (Fredoka and Nunito stay).

The first five and the toasts come in 0.6.2 Interface, after the owner sees a phone mock-up.

## Build plan

**Live · 0.7.4 One Kettle.** See [the opening and upgrades](design/building.md#074-one-kettle-spec).
**Next · [P2.3R coastal architecture](visual-overhaul.md#p23-coastal-architecture).**
R2–R4 established the [shared visual foundation](design/visual-foundation.md).
R6 exterior is ready for review. Both study widths remain provisional. R7 prepares furniture anchors.
[P7.5 items and resources](design/item-art.md) follows P7 character poses and precedes P8 locations.
Complete the accepted Kettle sequence before P3 harbor facades. Keep the
visual overhaul before **0.7.5 · Festivals and year-one writing**. This
table owns version order. Internal style revisions do not change it.
Earlier proposals and dated decision entries retain the numbering used when written.

| Version | Theme | Status |
|---|---|---|
| 0.1–0.3 | Fishing, harbor, cabin, friends, Beacon One | Done |
| 0.3.1 | Performance | Done |
| 0.4 | Legacy: Grandpa Wren's Kettle | Done |
| 0.5.1 | Lively Harbor part 1: pacing, cards, life | Done |
| 0.5.2 | Surprises: weather, daily events, Penny, Rusty, save export, playtest tools | Done |
| 0.5.3 | Cabin and Garden: separate interior, clearer plots, Sleep and Dock confirmations | Done |
| 0.6.0 | Friends and Pets: harbor life, companions, early income and garden | Done |
| 0.6.1 | Art pass: fixes from the owner's phone playtest of 0.6.0; the body kit for people (height, build, age, hair, clothes, prop, idle action) and the silhouette test, redrawing the seven people in the game; more beautiful new buildings; Beacon One's "offerings" renamed "supplies", and Beacon One dim, not dark (Pell's line "Forty years dark" becomes that he kept her blinking, and the unlit beacon shows a weak blink); the clearer names in the game (Spring, Summer, Autumn, Winter; coins; sea glass; sprinkler); spec in `docs/design/world.md`, 0.6.1 spec | Done (0.6.1, December 2026; the playtest fixes move to 0.6.2) |
| 0.6.2 | Interface: fixes from the owner's phone playtest (moved from 0.6.1); the interface look (porthole clock, life-ring button, instrument plate, logbook paper and night glass panels, paper toasts clear of the meters), after a phone mock-up; save slots and a settings menu (volume, Reduce motion, text size, Relaxed fishing); "Buy what's missing"; forgiving fishing for common fish (a wider hook window, no early snaps, no lost bait) | Done (0.6.2, December 2026; the playtest fixes come after the owner plays 0.6.1 and 0.6.2 together) |
| 0.6.3 | The ring sea foundation (added 10 December 2026, so the riskiest design is tested early): today's world becomes the home waters, the bottom arc of the ring (`docs/design/sea.md`, The chart: one ring of sea), with its five stops (the breakwater with its boarded forge and cave mouth, Lantern Harbor, Beacon One, the Mesas lagoon, Moonglass Flats with its boarded Observatory); a position that can wrap round the ring; the ring bar in the HUD; the building fog at both ends of the home waters (the Kettle turns back gently); manual left and right as today; no new town yet | Done (0.6.3, December 2026) |
| 0.7.1 | Year one complete, part 1: crops for every season, cooking with crops, more cooking and crafting recipes, the item web test; every basic material gets a main source with a tool, storm wash-ups and shop fallbacks; the boat hook; the bag; Pell's tackle shop at Beacon One (the rod moves there with the first tackle); Marisol's general store as the one stop for basics; daily requests of five kinds; the ★ never says "wait"; experimenting in the galley; the economy simulator (moved from 0.8, so every season's crops are balanced as they arrive) | Done (0.7.1, December 2026) |
| 0.7.2 | Year one complete, part 2: the harbor boardwalk (walking Lantern Harbor, stage A); Mira's sanctuary moves to the Coral Mesas lagoon, and her house is redrawn there in the old harbor's look (moved from 0.6.1); pets follow you on the boardwalk; the harbor starts to visibly liven up as you help; the night cook's stall; open or closed on the map; rumours at the night cook's stall | [Done (0.7.2, December 2026)](design/harbor.md#072-lantern-harbor-boardwalk-spec) |
| 0.7.2.1 | A harbor worth walking: the promenade rebuilt on one level with the building kit, textured materials, open shopfronts and panels with a face (`docs/design/harbor.md`, 0.7.2.1 spec) | Done (0.7.2.1 to 0.7.2.3, December 2026): Marisol's shopfront and the terrace town, then one harbor in both views |
| 0.7.3 | Hands-on gathering: played hook, sickle and scraper actions, coral stone and Gullrest Islet (`docs/design/homestead.md`, Hands-on gathering spec) (approved by the owner, 11 December 2026; the rows below were renumbered the same day) | Done (0.7.3, December 2026) |
| 0.7.4 | One Kettle, the foundation: the Kettle rebuilt as one world to walk, with fixed places and free rooms, growth templates, curated colours, the hold as an underwater floor, the Build, Explore and Room cameras with free zoom, and the motion lab's character, ladders and doors, tap to walk and use; the inherited Kettle with four rooms and the greenhouse as the first garden (the roof pots dropped), Grandpa's raft handed over by Tobi in year one, and the Kettle's upgrade system (`docs/design/building.md`, One Kettle). All public links use regular voyages | [Released 14 December 2026](design/building.md#074-one-kettle-spec) |
| 0.7.5 | Year one complete, part 3: festivals (two a season, spread over the home waters), calendar, birthdays, the Sharing Moon, Lantern Harbor's lines and heart scenes to the year-one target (`docs/WRITING.md`); a pet parade at a festival, pets' birthdays; the lamp for night fishing; portraits in dialogue; lanterns at year's end | Planned |
| 0.7.6 | Chapter 1, Beacon Two (the owner also plays it midway: the first quiet town): the right arc of the ring to quiet Hush Atoll and its waking on Beacon Night, with Throttle Up; **Wren's logbook pages as the beacon supplies** (moved from 0.7.7, so Beacon Two is lit the way every later beacon is); the Wayfin calf and the first Beacon Night; the tidal cave with a whole shape; wrecks and rock pools; Wren's secret notes on the arc and his journal in fixed places; the sonar at Hush Atoll; beacon goals as short checklists; something on the horizon, no empty stretches, small stories at sea; climbable beacon towers that fill in the chart | Planned |
| 0.7.7 | Chapter 1 continued: the Journal with four tabs (Today, Goals, Collections, Legends); the Moon Observatory at Moonglass Flats opens (the library and museum: Collections donations, Wren's writings) with its keeper; skill branches (with Turbo, the Sailing skill's unlock), the shipping crate, Memories; the Legends page and three legends, morning surprises, the Seen page, stamps in the day summary; the crow's nest (moved from 0.7.6), the view at anchor and the Kettle album | Planned |
| 0.8 | Chapter 2, the Deep Caves: the Teacup (free in four directions; the harbor's dive site and its seabed; first Tidefolk glimpses), auto-aim combat, 10 floors, a boss, 2 weapons, 2 sea companions, Diving skill, the blacksmith and the material ladder (tools: the version's one new upgrade track), the first Kettle Refit (Copper), the Furnace; the blacksmith's character sheet | Planned |
| 0.9 | Chapter 3, Homestead and Fernwick: Fernwick's and Hush Atoll's walkable dock streets, the walkable raft lashed to the Kettle in the same system as the Kettle (sections of three equal deck places with fields, coral trees and animal houses for Puffhens, goats, sea snails and rabbits, `docs/design/homestead.md`, The raft), cared for by hand, tides and anchorages, coral trees, Farming skill, processing, chests, Tobi's job board, the Summer regatta; pet bonds and tricks; the Kettle Style screen (moved from 0.7.7: paint and flag, and the homestead's buildings with parts and deck decorations); dock streets built in tiers; Penny's catalogue (moved from 0.7.6, once a second town has shops); the Beacon Guild house opens with Vale | Planned |
| 0.10 | Chapter 3 continued, the Ranch: animal houses that hold two after an upgrade, the underwater pens (oyster garden, seaweed farm, fish pen, otter pool, seagrass meadow with a manatee), the hold's dive room (also used for diving at the dive sites: hand net, shells, pearls), underwater habitats and care panels, fish pens, the Autumn show; cave floors 11–20 and Iron | Planned |
| 0.11.1 | Chapter 4, part 1, at home (split from 0.11 on 10 December 2026): the Kettle's third floor, free decorating, more rooms and templates (the room system itself comes in 0.7.4) | Planned |
| 0.11.2 | Chapter 4, part 2, Coralcourt: Beacon Four, the Tidefolk child, Coralcourt's dock street, outside and character customising | Planned |
| 0.12 | Chapter 5, Saltmarrow: Beacon Five, Saltmarrow's dock street, Juno, the crane and the Teacup's salvage drill, deeper caves, the midpoint | Planned |
| 0.13 | Chapter 6, Kelp Cathedral: Beacon Six, the Tidefolk's walkway, Hum and the Tidefolk, their village under the sea, songs, the seabed farm | Planned |
| 0.14 | Chapter 7, Spireback Atolls: Beacon Seven, Spireback's dock street, rough-sea days, the stranded Wayfin calf | Planned |
| 0.15 | Polish: a full year balanced with the economy simulator, visuals and animation polished, tutorials checked end to end, credits, accessibility, and every content target (`docs/design/depth.md`, Content targets per version) met | Planned |
| 1.0 | Finale, the Moonwell: the ending, Wren's last letter, the world after (After the ending: the Trench and the Megalodon, the keepers' challenges, completion, year two) | Planned |
| After 1.0 | Online co-op; one town widened per update (1.1 Fernwick, 1.2 Coralcourt, …) | Ideas |
| Later (owner, 8 December 2026) | Offline install on phones (PWA) | Later |

**One version, one release (decided 8 December 2026).** Each row is one release: built, tested, pushed and
played by the owner on a phone. Its parts are internal checkpoints for the AI (tests green before the
next part), not separate releases. One Kettle had a midway playtest. Three more are planned
for the first quiet town on the ring (0.7.6), the cave prototype (0.8)
and the walkable homestead (0.9). The Kettle's third floor and chosen rooms are their own release (0.11.1); harbor interiors were dropped on 10 December 2026. Small fixes go into the next version unless they block play; a fix that blocks play
is its own fix release with a fourth number (0.6.1 → 0.6.1.1; `AGENTS.md`, Version numbers). Use the table above to count remaining releases.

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
   - **Side places:** a chapter's spec designs one or two side places per new arc
     (`docs/design/sea.md`, The chart: one ring of sea).
   - **A town's two states:** a version that builds a town builds it quiet and awake
     (`docs/design/world.md`, Quiet towns): its day-one reason, a can of fuel, then its pump, its
     notice post and its festival day.
   - **Size:** one big system and about six to eight other items per version (decided 10 December
     2026). If a spec grows past that, propose moving items to a neighbouring version, or splitting it
     in two parts like 0.11.1 and 0.11.2.
3. Show the owner a short summary in Indonesian and wait for a yes; then build it part by part
   (`AGENTS.md`, Versions, branches and releasing).

## Decision log

Every decision, with its date and who made it, is in `docs/design/decisions.md` (moved there on 8
December 2026 so this index stays short). Read it only to check why something was decided; add a line
there for every new decision.
