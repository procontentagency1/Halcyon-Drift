# Handoff: Halcyon Drift

Status as of 8 December 2026. Read `AGENTS.md` first for how the code works and the rules.

## Where things are

| What | Where |
|---|---|
| Playable alpha (published from this repository) | https://claude.ai/artifact/GtonJRd9FL6bnGZU2v4EBf (artifact slug `80b4d78e-0b39-400c-8771-cef963c35f66`) |
| Design document (source of truth for design) | https://claude.ai/artifact/JbY2DbQLrEmzZaLXaLQcgE (slug `8e7dc344-4e00-48ab-9fc7-b7b862cc4837`), v0.8, updated for 0.5.1 and the new roadmap |
| Playable game on GitHub Pages | https://procontentagency1.github.io/Halcyon-Drift/ (deployed automatically from `main`) |
| Code (GitHub) | https://github.com/procontentagency1/Halcyon-Drift, branch `main`: `index.html` and `js/` (22 script files) |
| Tests | `tests/`, run with `npm test` (see AGENTS.md, Testing, for cloud sessions) |

The game artifact is **public** (anyone with the link): every republish must pass `shared_live: "public"` and
`artifact_title: "Halcyon Drift Alpha"`, and call `list_files` before `publish_files`. Publish only
`index.html` and the files in `js/`. The design document is private to the owner (no `shared_live`).
**This repository is public**: never copy the design document, saves, personal details or secrets into it.
If you cannot open the design document, this file has what the code needs from it.
Both artifacts belong to the owner's claude.ai account: a session signed in elsewhere cannot publish to
them. If you cannot reach them, work in the repository and tell the owner.

## Starting a new conversation

1. Read `AGENTS.md`, then this file to the end. Claude Code loads both through `CLAUDE.md`.
2. Check the repository is clean and current: `git status`, `git log --oneline -5`.
3. Run the tests once before changing anything (`node tests/run.js`, about 3 minutes; see AGENTS.md for
   cloud sessions). They should all pass. If not, tell the owner before building on top.
4. Ask nothing the documents already answer. If the owner's request touches an open question below,
   ask that question first.
5. Before larger work, say the plan in a few lines (in Indonesian) and wait for a yes. Then build it in
   small parts, test each part, look at the screenshots on PC and phone, and publish.

A prompt the owner can paste to start a new conversation:

> Lanjutkan pengerjaan Halcyon Drift dari repo procontentagency1/Halcyon-Drift. Baca CLAUDE.md,
> AGENTS.md dan HANDOFF.md dulu sampai habis, jalankan tesnya, lalu ringkas statusnya dan langkah
> berikutnya dalam bahasa Indonesia sebelum mengubah apa pun.

## How the owner works

- **Language:** the owner, Ardy, writes in Indonesian, often casually. Reply in Indonesian; game text
  and code stay in English.
- **Careful over fast.** "Hati-hati, jangan sembrono": test properly, check screenshots on phone and PC,
  and say honestly what was and was not measured (for example, numbers from a simulation, not a real phone).
- **"Brainstorm dulu, jangan diubah dulu"** means ideas only: change no code and no documents until the
  owner agrees.
- **Plans first, then parts.** Big ideas get a short plan with options, pros and risks, and a
  recommendation. Once agreed, each version is built in parts; each part is tested, published and
  played by the owner on a phone before the next. Merging two small parts is fine with internal
  checkpoints (tests green before the next part), as 0.5.1 did.
- The owner plays on a phone and reports bugs with screenshots. Bugs found that way get a regression
  test (see `tests/06-small-phone` and `07-controls`).
- Stardew Valley is the reference for pacing and feel; Spiritfarer, Dredge and Orion Blue for other parts
  (see the design document). Never copy another game's names, characters, art or music.
- Git: push only when asked. A push to `main` goes live on GitHub Pages, and the game artifact is public,
  so both get only finished, tested work.

## The world in brief (from the design document)

Useful for writing letters, lines and events that fit the story.

- **Lumora** is an ocean planet with a giant pale moon, **Ama**. Floating towns were joined by the
  **Lantern Routes**, glowing currents kept bright by seven beacons. Forty years ago the beacons went dark
  (**the Quiet**); towns drifted apart. The coin is the Tidemark (**TM**).
- **Grandpa Wren** was a beacon keeper who never stopped trying. He left the player the Kettle, the garden
  raft, his logbook with blank pages and a chart with seven circles. The goal is to relight the beacons
  with the keepers, one at a time. No deadline, no way to fail. The yearly Lantern Festival grows brighter
  with each beacon.
- **The secret** (late story): the beacons stand on the song-stones of the shy **Tidefolk** and drowned out
  the call of the **Wayfins**, huge whales whose migration keeps the currents alive. The ending is no
  fight: the beacons are retuned, the Wayfins come home. Pell already hints at it in his 2-heart scene.
- **People now in the game:** Marisol (general store, Wren's old friend), Tobi (gruff shipwright; Wren once
  towed him home after the Quiet), Old Pell (keeper of Beacon One, tows you home), Pip the lantern crab,
  the harbor cat. **Planned in the design document:** Nell (botanist, Fernwick Floats), Sora and Ilo
  (glassmaker twins, Coralcourt), Juno (salvage diver, Saltmarrow), Dr. Anwen Ka (marine biologist, Hush
  Atoll), Hum (a Tidefolk singer). **Planned in the roadmap:** the gull postie, Auntie Ondo, Kiki and Bas,
  Mira.
- **Seasons** of 21 days: Bloomtide (patch the Kettle, Beacon One), Glimmertide (beacons 2–4, trade),
  Driftfall (the Ark wrecks, why the Quiet happened), Stillwater (beacons 5–7, the festival).
- **Sea zones in the game:** Lantern Shallows, Coral Mesas, Moonglass Flats. More zones and towns later.

## Version history

- **0.1–0.3** The sea in three zones, sailing, the fishing mini-game, the harbor (Marisol's shop,
  Tobi's slipway), the cabin with cooking, crafting and decorating, friends (Marisol, Tobi, Old Pell),
  skills, Beacon One and its lighting, map, logbook, day summary, requests, generative music,
  the first-voyage guide, reduced motion, phone layout.
- **0.3.1** Performance: sprite cache, cached people poses, half-size reflections, adaptive quality.
  About 10× fewer canvas calls per frame with the same look.
- **0.4 Legacy** The game now starts with Grandpa Wren's letter and a wrecked Kettle:
  - Opening: letter, Marisol's welcome scene, tarp over the boat, five piles of clutter in the cabin
    (each gives something), a boarded-up upper floor.
  - Restoration at Tobi's slipway, one job at a time, finished overnight: open the galley (needed to cook),
    patch the engine (until then the Kettle cannot leave the Shallows), re-plank the hull (until then
    repairs stop at 70), rewire the mast lamps.
  - Upkeep: barnacles, moss, snagged driftwood and guano appear on the boat, 2–3 per night, at most 8.
    Tap to scrape (2 energy); each gives a material. Many barnacles slow the boat a little.
    Self-patch the hull with 2 driftwood (+10, up to 80) from the logbook's Kettle tab; Tobi repairs to 100.
    The scraper can be upgraded twice (Copper, Brass).
  - Garden: 4 roof pots (tend anywhere) and a 24-spot raft beside the harbor dock (tend when stopped at
    the harbor). Five Bloomtide crops, seeds at Marisol's with a "won't ripen in time" warning.
    A crop grows one day per watered day. Guano fertilizer: one day faster. Moss compost: 50% chance of one extra crop at harvest.
    Season turn: crops still in the ground wither into sea moss, with a 3-day warning.
  - Old saves load as a fully restored Kettle and get the pots, the raft and 10 radish seeds as a gift.
  - Tests moved into `tests/` with one runner; `AGENTS.md` and this file added.
  - Code split from one `game.js` into 20 files in `js/`, formatted with Prettier; no change for players.
  - Fixes from playing on a phone: the net on the deck could not be cleared on small screens, and the
    screen flickered when auto quality changed resolution (tests in `tests/06-small-phone.test.js`).
  - On phones held upright, the tip card now sits low on the screen so it never covers the boat.
  - Cabin speed: the cut-away cabin is drawn once into the sprite cache and only what moves (stove flame,
    tank fish, lamp glows) is drawn each frame: about 45% fewer canvas calls. Below 20 fps the game now
    takes two small steps per frame, so a slow phone no longer plays in slow motion. Deck debris is no
    longer drawn on the cabin floors (it could not be scraped from inside).
  - Controls reworked (tests in `tests/07-controls.test.js`):
    - `actions()` in `13-loop.js` lists what is in reach, nearest first. The big button runs the first;
      a small pink button above it runs the second (`G` on a keyboard). So Dock no longer hides Cast near
      the harbor, and Clear no longer hides Sleep at the buried bed.
    - In the cabin the Cabin button reads Go out. The big button hides when nothing is in reach, so it can
      no longer throw you outside by accident.
    - Friends are tappable (`friendTap` in `16-friends-days.js`): Marisol opens Friends, Tobi or his shed
      opens the Slipway (now with his chat and gift card on top), Old Pell opens his tab. A speech bubble
      shows over friends who have not been chatted with today. Tapping the boarded-up galley asks Tobi.
    - Tap order: the Kettle's own things (junk, furniture, debris) first, then friends, then the rest.
- **0.5.1 Lively Harbor, part 1 (current)**
  - Pacing like other farming games (tables in `02-data.js`): skill levels need 100, 300, 650, 1,150,
    1,900, 3,000, 4,600, 6,900 and 10,000 XP in total, so level 5 comes around day 5 of steady fishing and
    level 10 after about two seasons. Hearts need 30, 70, 120, 180, 250, 340, 450, 580, 730 and 900 points.
    A chat gives 10, gifts 40 / 20 / 8 / −10 (loved / liked / other / disliked), at most one gift a day and
    two a week per friend. A friend not chatted with for 3 days drifts 4 points a night, never below the
    hearts earned. Sailing XP: 1 per 50 units and 2 per pickup. Older saves keep every level and heart
    (converted once; `S.pace`).
  - One friend card for everyone (`npcCard` in `16-friends-days.js`): a short card at each friend's place
    (Marisol on Sell, Tobi on the Slipway, Pell on the beacon tab), the full card in the Friends tab.
    Panels opened from a tap scroll to and highlight what was tapped (`focusIn`); the boarded-up galley
    goes straight to "Open up the galley". New panels open at the top.
  - Life (`12b-life.js`, data in `03b-life-data.js`): friends follow a daily routine (Marisol sweeps the
    dock at midday, Tobi hammers at the slipway and takes lunch at Marisol's fish tank, Pell fishes at
    dusk) and say short lines out loud that notice what you have done. Pip the lantern crab wants
    breakfast each morning (kelp, or the cheapest fish), sometimes finds something the morning after,
    follows you indoors, sleeps by the bed at night and dances after a great catch. Gulls perch on the
    harbor lamp and the mast and fly off when the Kettle rushes past. The harbor cat naps on the crates
    (the start of the cat's story in 0.6).
  - Tests: `08-pace-and-cards`, `09-life`.

## What comes next

The owner reordered the roadmap in December 2026: the world should feel alive before farming grows.
One version is one theme; each is built in parts, and each part is tested and published on its own.
The plans below are agreed in outline. Details marked *idea* were proposed but not yet confirmed.

### 1. 0.5 Lively Harbor (in progress)

- **0.5.1 Foundations and life: done** (see Version history).
- **0.5.2 Surprises: next.** Every morning should feel like "what happens today?".
  - **Weather**, picked overnight in `newDay()` and shown in the day summary and the HUD: clear, cloudy,
    rain, morning fog (*idea:* wind). Small effects only: rain waters the roof pots and raft (the design
    document says about 1 day in 5) and makes fish bite more eagerly; fog brings rarer fish and a misty
    look. Respect Reduced motion for rain and fog.
  - **One random daily event**, chosen by zone, weather and moon:

    | Event | What happens |
    |---|---|
    | Dolphins | Follow them: the Kettle goes faster and uses no fuel |
    | Message in a bottle | A clue to a small treasure spot |
    | Short rain | Fish bite more, the garden is watered |
    | Stranded fisher | Tow them to the harbor for a reward and friendship |
    | Fish swirl | A super fishing spot for one game hour |
    | Morning fog | Rare fish and a mysterious mood |
    | *idea:* evening rainbow | Just beautiful, maybe a line from a friend |

    Missing an event costs nothing; it comes back another day.
  - **Juno the gull postie** (name clash, see Open questions): a letter waits in a mailbox on the
    Kettle each morning; tap it to read. Letters are lost letters from Grandpa Wren (collected in the
    Log as a story), friends' requests, invitations to events, and Tobi's funny bills.
  - Build notes: data (weather table, events, letters) in `03b-life-data.js` or a new data file;
    logic in `12b-life.js` or a new `12c-…` file (keep load order; see AGENTS.md); new saved fields
    with a migration test; new art cached; a new test file (for example `10-surprises`); performance
    budgets must hold.

### 2. 0.6 Friends and pets

- **Auntie Ondo**, a travelling trader boat: at sea twice a week, in a different place each time.
  Sells recipes, rare seeds and unique furniture, and takes barter.
- **The twins Kiki and Bas** play on the dock and set small challenges ("Show us a blue fish!", "Race
  you to the buoy!"); prizes are stickers and boat decorations. *Idea:* now and then they mischievously
  hide something on the Kettle.
- All new friends use the same hearts, gifts, `npcCard` and routines as the others.
- **Heart events up to 6 and 8 hearts** (today they exist for 2 and 4). *Ideas:* friends talking to each
  other; birthdays with a bigger gift bonus (proposed with the pacing change in 0.5.1, not yet decided).
- **Pets, two ways.**
  - Story pets: free, one of a kind, each with a special trait.
    - The harbor cat (already napping on the crates since 0.5.1): feed it for a few days and it moves
      aboard. Brings small morning "gifts" (a little fish or an odd find) and sleeps on the bed.
    - A puppy from Tobi's dog, offered at a good friendship with Tobi: rides on the deck and barks at
      floating finds and rare fish nearby. Tobi has no dog in the game yet; it has to be introduced first.
    - A sea turtle rescued from a net in a daily event: lazes in the roof garden, keeps pests away, finds
      shells.
  - Adoption house at Lantern Harbor, run by **Mira**, a cheerful animal lover. "Adopt", not "buy",
    with a small donation in TM. Pick kind and colour: cats (orange, tabby, black, calico), dogs (small,
    fluffy, spotted), turtles (green, brown); later rabbits, a parrot, harbor chickens. Residents change
    weekly. Adopted pets give small general bonuses (energy, comfort); special traits stay with the
    story pets. Auntie Ondo sometimes brings a rare one, such as a sea parrot that repeats words.
  - Rules: pets never die and never run away; a hungry pet only sulks briefly. You name them; you can
    pet, feed and play with them. Pet beds, kennels and a small pond are furniture. The number aboard
    is limited by the Kettle's space (2 at first, more as she grows); extra pets stay with Mira and come
    back any time. Pip stays as Grandpa Wren's companion and does not count.
  - Pets are separate from the ranch animals of 0.9, which stay original sea creatures.

### 3. 0.7 Festivals

- **Friday night market** at the harbor: lanterns, food stalls, its own music; every friend is there.
- **Sunday fishing contest:** the heaviest fish before noon wins a trophy for the cabin.
- **Bloomtide Flower Festival on day 14:** the harbor decorated, a boat beauty contest judged on the
  roof pots and decorations, a petal-catching mini-game, exclusive furniture as prizes.
- A calendar in the Log with what is coming.

### 4. Later

- **0.8 Garden** (was 0.5). Crops for the other three seasons, raft growth (more rows sideways),
  a watering upgrade (the design document's drip coil), Farming skill with level-5 and level-10
  specializations (respec at Beacon One for about 1,500 TM), processing (smoker, pickle jar), a
  selling crate on the dock. Its crops feed the festivals, markets and requests.
- **0.9 Ranch** (was 0.6). Original sea creatures with familiar roles: Puffhens (eggs), Milk snails
  (milk), Fluffrays (fluff). Coops and pens are raft buildings bought from Tobi; fodder from kelp lines.
- **1.0 Floating homestead** (was 0.7). The Kettle grows: at most 3 floors, each narrower than the one
  below, with terraces. Free raft layout with movable buildings, the Glasshouse, exterior customising.
- **After 1.0, from the design document:** more towns and beacons (Fernwick, Coralcourt, Saltmarrow…),
  the hold grid and freshness, tides and the moon, the story to the Moonwell, and 2-player co-op once
  the game is at least half finished.
- *Parked idea:* a second beacon keeper or a marine researcher met at Moonglass Flats, as the bridge to
  Beacon Two (the design document already has Dr. Anwen Ka at Hush Atoll).

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back (an item, a line, a laugh, a bit of story);
new art goes through the sprite cache. Play each version yourself before calling it fun.

The design document has the details, numbers and the reasons behind each decision, and its build plan
now follows the order above. Ask the owner before changing a decision recorded there.

**Done before 0.5:** the old single `game.js` was split into 20 files in `js/` and formatted with
Prettier. The split was proven to change nothing: at 51 checkpoints (PC, phone portrait, phone landscape,
with a frozen clock and fixed random numbers) every canvas pixel, all HUD and panel text and the whole
saved state were byte-for-byte the same as before, and all tests passed.

## Open questions for the owner

Ask these before building the part they affect. Do not decide them alone.

1. **Two Junos.** The design document already has Juno, a salvage diver and friendly rival at
   Saltmarrow. The roadmap's gull postie is also called Juno. One of them needs another name (or the
   postie is the diver's gull). Ask before 0.5.2.
2. **Two spring festivals.** The design document has a Bloom Market on Bloomtide day 8 (pearlberry
   seeds, like Stardew's Egg Festival); the roadmap has the Flower Festival on day 14. Keep both, merge
   them, or move one? Ask before 0.7.
3. **Friends' birthdays** with a gift bonus: in or out? Ask before 0.6.
4. **Festival days:** Friday for the market and Sunday for the contest were proposed; the owner has not
   confirmed. Ask before 0.7.

## Known issues and limits

- Only Bloomtide crops exist. In the other seasons the seed stall says seeds arrive with the next update.
- On a phone held upright, toasts sit on top of the top-left chips for a few seconds. The game suggests
  turning the phone sideways; landscape has no overlap.
- Debris and raft taps are small on phones in portrait. Taps snap to the nearest spot within 24 units,
  and the garden is played through a panel of big buttons, which works, but landscape is nicer.
- The drawing files (07, 08, 09) are long, because art is drawn in code. Find things by function name.

## Decisions already made (do not reopen without the owner)

- Inherit Grandpa Wren's wrecked Kettle with medium damage and a restoration track.
- Land is a raft moored at the harbor that grows sideways, plus roof and terrace pots.
- Animals are original sea creatures with familiar farm roles.
- Season change withers crops (like other farming games), softened three ways: the seed stall warns,
  a 3-day warning, and withered crops become compost.
- Specializations at Farming 5 and 10, changeable at Beacon One.
- Upkeep is light: four debris types, small penalties, never a fail state.
- The Kettle grows to at most 3 floors; the raft is the farm.
- Friendship only, no romance. Co-op later (2 players).
- Roadmap order (December 2026): 0.5 Lively Harbor, 0.6 Friends and pets, 0.7 Festivals, 0.8 Garden,
  0.9 Ranch, 1.0 Floating homestead.
- Pets come both ways: story pets with special traits, and adoption at Mira's with small general bonuses.
- Pacing follows Stardew: fast early levels, slower in the middle (numbers in Version history, 0.5.1).
- The game ships in two places from the same files: GitHub Pages (from `main`) and the Claude artifact.
- One friend card for everyone (`npcCard`), short at their place and full in the Friends tab.
- Towns stay panels (menus) for now; walkable towns come later.

## Backups and rollback

- Git history on GitHub is the main backup. The first commit is alpha 0.5.1.
- To roll the live game back: on GitHub Pages, revert the commit on `main` (`git revert`, then push);
  for the artifact, republish an earlier version's `index.html` and `js/` from git. The artifact also
  keeps its own version history.
- Older versions (before 0.5.1) exist only in the artifact's history.
