# Handoff: Halcyon Drift

**Last updated: 14 December 2026** (0.7.3 Hands-on gathering released; next, 0.7.4 One Kettle: growth and touch controls).
Update this date and the sections below at the end of every working session. Read `AGENTS.md` first.

## Where things are

| What | Where |
|---|---|
| **The game (main home)** | https://procontentagency1.github.io/Halcyon-Drift/, GitHub Pages, deployed from `main` |
| Code, docs, tests | https://github.com/procontentagency1/Halcyon-Drift (public), branch `main` |
| Design | `docs/DESIGN.md` (index) and `docs/design/` |
| Every decision | `docs/design/decisions.md` |
| Every shipped change and fixed bug | `CHANGELOG.md` |

The repository is **public** (free GitHub Pages needs that), and the owner chose to keep the design
public in it. Never put saves, personal details or secrets in it.

The game used to be published as a Claude artifact too. Since 8 December 2026 the artifacts are retired
(frozen at 0.5.1, not updated any more); GitHub is the only home. The artifact never got save export,
so the owner's progress there stays there; the owner starts fresh on Pages (decided 8 December 2026).

## Starting a new conversation

1. **Start each version in a new conversation** (`AGENTS.md`, Working efficiently). Read `AGENTS.md` and this file. Read the rest (`CHANGELOG.md`, `docs/DESIGN.md`, code) only as the
   task needs it, the way `AGENTS.md` says at the top.
2. Check the repository is clean and current: `git status`, `git log --oneline -5`, and whether any
   `work/…` branch holds unfinished work (`git branch -a`).
3. Do not run the full tests yet: `main` only gets work whose tests passed. Exception: if `git log`
   shows code commits (`js/`, `index.html`, `tests/`) newer than this file's last update, someone
   changed the game without this process, so run `npm test` once before building on it. Otherwise run
   the tests for what you change while you build, and the full suite before a merge or release
   (`AGENTS.md`, Testing).
4. Ask nothing the documents already answer. If the owner's request touches an open question below,
   ask that question first.
5. Before larger work, say the plan in a few lines (in Indonesian) and wait for a yes. **For a new
   version, write its spec first** ("How a version is built", under Build plan in `docs/DESIGN.md`).
   Then build it in small parts on a branch, test each part, look at the screenshots on PC and phone,
   and release it following `AGENTS.md` when the owner says go.
6. At the end of the session, update this file (date, status, next step, open questions, known issues).

A prompt the owner can paste into any AI to start a new conversation:

> Lanjutkan pengerjaan game Halcyon Drift dari repo GitHub procontentagency1/Halcyon-Drift. Baca
> AGENTS.md dan HANDOFF.md dulu, lalu bagian lain hanya sesuai kebutuhan seperti yang dijelaskan di
> AGENTS.md (jangan baca semua kode). Ringkas status, langkah berikutnya, dan rencanamu dalam bahasa
> Indonesia sebelum mengubah apa pun.

A prompt to build the next version:

> Bangun versi berikutnya Halcyon Drift sesuai Build plan di docs/DESIGN.md. Baca AGENTS.md dan
> HANDOFF.md dulu. Tulis spesifikasi versinya dulu (lihat "How a version is built"), ringkas dalam
> bahasa Indonesia, dan tunggu persetujuan saya sebelum mulai membangun.

## How the owner works

- **Language:** the owner, Ardy, writes in Indonesian, often casually. Reply in Indonesian; game text
  and code stay in English.
- **Careful over fast.** "Hati-hati, jangan sembrono": test properly, check screenshots on phone and PC,
  and say honestly what was and was not measured (for example, numbers from a simulation, not a real phone).
- **"Brainstorm dulu, jangan diubah dulu"** means ideas only: change no code and no documents until the
  owner agrees.
- **Plans first, then one release per version.** Big ideas get a short plan with options, pros and
  risks, and a recommendation. Once agreed, each version gets a spec, then is built in parts that are
  internal checkpoints (tests green before the next part), and released once for the owner to play on
  a phone. The owner plays midway only in 0.7.4 (One Kettle), 0.7.6 (the first quiet town on the ring), 0.8 (cave
  prototype) and 0.9 (walkable homestead). Small fixes go into the next version unless they block play (decided 8 December
  2026; `docs/DESIGN.md`, One version, one release).
- The owner plays on a phone and reports bugs with screenshots. Bugs found that way get a regression
  test (see `tests/06-small-phone` and `07-controls`).
- Stardew Valley is the reference for pacing and feel; Spiritfarer, Dredge and Orion Blue for other parts
  (see `docs/DESIGN.md`). Never copy another game's names, characters, art or music.
- **The owner's taste**, learned from feedback so far:
  - Art: soft pastel with a light texture, not plastic-smooth and not chunky pixels; characters with
    some detail. Beauty is never traded for speed.
  - Motion: calm and natural. Floppy walking and fast bobbing made the owner dizzy; walking was tuned
    faster twice. Always offer Reduce motion.
  - Game design: fun and "addictive" in the cozy, Stardew way; always a clear goal; engaging but never
    a burden; pacing quick at first and slower in the middle.
  - Simple to use but not too simple: controls should never block each other.
  - This is a personal side project, not for sale.
- **Git and releases:** Ardy gave standing approval on 13 December 2026 to push each tested
  update directly to `main` without a separate confirmation. Verify Pages after pushing. A push to
  `main` goes live on GitHub Pages at once, so `main` only gets finished, tested work (see `AGENTS.md`,
  Versions, branches and releasing).

## The world in brief

Lumora, an ocean planet; Lantern Harbor; Grandpa Wren's Kettle; seven dark beacons to relight; no
deadline and no way to fail. The story is "Love lets go": raise the Wayfin calf Wren left in your care
and relight the beacons that guide her family home (Vision to 1.0 in `docs/DESIGN.md`). Before writing letters, lines or events, read "World and story" and
"People" in `docs/design/world.md` (story, secret, every character, seasons), and Wren's opening letter in
the game (`intro` in `js/17-guide.js`). Then follow `docs/WRITING.md`, which sets how deep the
writing goes (Stardew as the close reference).

## Current version

**0.7.3 Hands-on gathering**, released on 11 December 2026 (before it, 0.7.2.3 One harbor, released the same day) on GitHub Pages. Every version and every fixed bug is in `CHANGELOG.md`; the
numbers are in the data files (`XPT`, `FR_AT`, `FR_GAIN` in `js/02-data.js`; 0.5.2 data in
`js/03c-surprises-data.js`; 0.6 routines and scenes in `js/03b-life-data.js`).

## What comes next

**0.7.4 One Kettle · E preview restored.** Continue development on `work/0.7.4-one-kettle`. Ardy approved
[the spec](docs/design/building.md#074-one-kettle-spec), including earned wicks. Ardy played C and requested the touch revision and D. On 12 December Ardy authorized publishing the opt-in midway build
on main. Normal play stays at 0.7.3. The script build key keeps the preview and cached
0.7.3 scripts from mixing. Remove the extra key when bumping the release version.
- A adds the opt-in Explore view (`?kettle=1`), rig, frame graph and camera. Preview saves
  copy once, separate from normal voyages. The ordinary game still uses the cabin.
- 718 checks passed including 23 performance checks. Reviewed DPR 2 portraits, landscape
  and desktop, day and night with `node tests/tools/kettle.js A`. Physical phone fps unmeasured.
- B connects the four inherited rooms, five finds, bed, galley, workbench, decorating and six
  manual beds. Roof coil ownership and pending work survive conversion, including HD1. The
  internal garden key remains `pots`. New voyages have no field until D. Legacy rafts stay moored.
- B tests 29–30 cover the phone opening and migration including owned and pending wicks.
  Reproduce both orientations and desktop with `node tests/tools/kettle.js B`. A hidden room
  control intercepted taps on the lever. Test 18 now checks visibility and the original tap.
  Test 20 measures the first bite frame before transport latency consumes the timer.
- All B checks passed across runs. The full run had 737 passes and three linked gathering failures under load. The unchanged gathering suite passed 51/51 on rerun.
- C links the helm, harbor, shore and deck. Menu → Build or Slipway previews the first paint
  and pump. Check `?kettle=1` for inheritance and `?kettle=1&midway=1` for a separate funded
  voyage in slot 1. The latter starts with repairs, Beacon One, materials, three fish records
  and 1,500 coins. Pages uses separate preview keys. The inheritance trial copies existing voyages once.
  Use an empty slot for a fresh start.
- Reviewed `node tests/tools/midway.js` at 390×844, 844×390, 360×640 and 1280×720. Also
  played the HTTP preview through sleep into a left Aquarium. Tests 31–32 exercise both bay
  choices, mail, Pip, pets, fishing, landings and larger mirrored controls. Test 21 waits for
  the first visible ring button after reload before focusing it. Performance 25/25 including
  2,161 calls at harbor and 1,462 at sea with rain, pets and a dry bay. No physical fps data.
- Midway verification on 12 December 2026 passed all 777 checks in 33 files in a single
  npm test run. Format and diff checks passed. The baseline economy replay is unchanged.
- 13 December: Ardy found the helm and Explore too different. Both now call renderSea()
  with one lens, one lit boat and one HUD grid. Zoom works while steering. Scenery stays
  cached at sailing resolution during zoom. Keep the new build key on the work branch.
  Ardy authorized publishing the camera revision on 13 December. Main advanced from
  4292908 to 731d928. Verified all three live Pages URLs at 390 × 844, including the
  separate save keys, 40 updated scripts, midway zoom and Explore without browser errors.
- Compare with `node tests/tools/one-camera.js after` and run the same script with
  `before` against 4292908. Clear harbor at 09:00 and 21:00, helm, 10/60 s after Explore
  and galley, both phone orientations and desktop. Keep the captures out of Git.
- Performance passed 25/25. Whole boat, climbing and room measured 1,844, 1,690 and 1,390
  canvas calls per frame respectively. Harbor and sea with rain and pets measured 1,374
  and 1,489. Physical phone frame rate remains unmeasured.
- Targeted checks passed across runs: 00, 05, 07, 28, 29 and 31–33. Run browser
  suites serially. The deck walk timed out under concurrent Chromium load and passed
  21/21 in isolation. Test 33 checks exact morning/night harbor strips after the sprite
  cache settles, projection continuity, real pinch input, controls and Reduce Motion.
  Full suite last run on the original midway build.
- 13 December, performance before D. Ardy reported stutter on both live paths. The work
  branch reuses the lit harbor and reflection sprites, staggers tile refreshes and keeps
  sprite density stable across adaptive resizes. See [measurements](tests/tools/harbor-profile.md).
  145 checks passed in 00, 05, 06, 17, 26, 33 and 34. Reviewed both phone orientations and
  desktop at 09:00 and 21:00. Phone stalls improved in emulation. Desktop timings varied
  and adaptive midway was slower on average. No confirmed 60 fps. Ardy approved the performance push on 13 December. Main advanced to 2715e8c.
  Verified the standard and opt-in Pages builds, separate save keys and midway zoom and Explore.
- Ardy approved D after the control revision. Restored the life ring, slim zoom, shared Bag
  and coins, hidden song title. The first control pass passed 63 checks (31–33).
- D adds both ends, both remaining bays, free refits, swaps, accents, roofs, chimney caps,
  bedroom wake points, Porch fishing, Pet Corner and the four plans from the workshop net.
  Tap Menu → Build or visit the Slipway. After day 11 Tobi offers Wren's raft, independently
  of paid work. The net and brace scene resumes after reload. Old rafts stay moored.
- Run test 35 to regenerate controls, growth and room screenshots at 390×844, 844×390
  and 1280×720. The added funds in that test are local to the test. The midway starter
  still has 1,500 coins. Use `?kettle=1&midway=1` on Pages for D (bda1da0).
- Verification: 00, 02, 03, 05, 10, 14–16, 24, 28–33 and 35 across runs. Test 31
  intermittently timed out on return from fishing at line 57. The original test passed
  in isolation with pointer tracing and again unmodified (21/21). Twelve short cycles did not reproduce
  it. Cause unconfirmed. Recheck during E. Test 35 has 27 checks including all growth
  orders, wake, refits, raft resume and material charges. All 36 economy runs passed.
  The modified JS files pass formatting. The repository-wide format check also flags
  unchanged 07c and 07d. No physical phone frame rate claim.
- E was reconstructed from chat after the old workspace disappeared. Save each checkpoint
  to the work branch before long tests. Never rely on an uncommitted workspace for recovery.
  The preview backs up four-pot saves before conversion and exports originals through Settings.
  Test 36 rehearses the release flag, three slots, storage failure, damaged data and room music.
  The prior 846 + 10 checks predate reconstruction. Repeat the full suite before release.
- **Next.** Keep KETTLE_RELEASED false until Ardy approves 0.7.4. Then enable it, retain
  legacy test coverage, retest the default, update release numbers and check Pages. The
  switch disables funded starts and uses ordinary voyage keys. Preview saves stay separate.

The labs (standalone pages in `lab/`, not linked from the game, live on Pages):
- `lab/motion.html` (`lab/NOTES.md`): the character's walk, ladders, doors and actions. The owner is
  happy with it for now.
- `lab/kettle.html` (`lab/KETTLE-NOTES.md`): three rounds; the owner likes the design and mechanics.
- `lab/raft.html` (`lab/RAFT-NOTES.md`): round two is on `main` (`b472038`); the owner's phone
  impressions are still to come. Round one looked odd, with a far too big Puffhen. Round two follows the raft as settled on 12 December (`docs/design/homestead.md`,
  The raft): the deck as in the lab, animals to scale, houses for one then two animals, the goat, sea
  snail and rabbit, one waterline place and one wide underwater pen per section. The design of all
  three layers is settled. The raft itself is 0.9 and 0.10, not 0.7.4.

Owner decisions on 12 December are in One Kettle and the Decision log. The owner's four worn
rooms, usable bed, greenhouse first, delayed raft, tap controls and gradual customization stand.
Use the approved spec for the new economy and migration. Older release notes below describe the
live game.

**0.7.3 Hands-on gathering (released 11 December 2026; full suite 658 checks, 0 failed).** Spec: `docs/design/homestead.md`
(Hands-on gathering spec). The Build plan and every doc reference were renumbered on 11 December 2026:
and again the same day for the roof garden (0.7.4): festivals and year-one writing are now **0.7.5**, Beacon Two **0.7.6**, the Journal **0.7.7** (the old
decision-log entries keep the numbers they were written with). Built so far, on branch
`claude/halcyon-drift-0-7-3-7x3cfq`:

1. **Played actions at sea** (`js/12f-gather.js`): the hook pull (hold, let go in the green, gold for a
   clean pull; Relaxed = all green; tap mode for taps on the picture) and the sickle sweep (tap at the
   top of the sway). The gather button is now the big button near a source; Cast is the small one.
   The Bag flight (`bagFly`) and the day-summary line (`S.td.gath`).
2. **Coral stone** (`coralstone` in `ITEMS`, two crafts, requests of 3 to 5 once `S.islet.seen`,
   `S.islet` saved and validated by `validIslet`).
3. **Gullrest Islet** (`js/11d-islet.js`): a variant of the shore scene (`S.shore.berth === 'islet'`),
   sixth stop on the ring bar and chart (`SEA_STOPS`, `x: 100`), Wade ashore through `actions()`, three
   snags, four boulders, daily glints, a tide pool, its own song and sea landmark.

**After release, for the owner's phone playtest:** the energy cost (1 per pull or chip), the hook
arc timing, and the islet's look from the sea in portrait. Not built from the spec / to polish: a tide-pool crab line check with the owner (`docs/WRITING.md`), more islet art (string of
gulls on the sand are static; no night glow), the islet's far view is a simple silhouette.

**0.7.2.3 (11 December 2026).** One harbor for both views: the sea view draws the promenade's buildings
from `HARBOR_PACK` (`sea` positions, `drawSeaHarborRow` in `js/11c-draw-shore.js`, tiles repainted every
20 game minutes); the slipway, twins' houseboat, Guild house, Night Stall, musholla and chapel were
rebuilt with their own painters in `js/07d-harbor-buildings.js`; Marisol's aquarium is back; ashore a
fixed Kettle button boards the boat. **The owner should still check the musholla and chapel art**
(faith rule). Remaining art: hill houses are dim at night in portrait, terrace houses look flat, string
lights and lamp posts are not in yet. The owner also asked (not yet planned): the Kettle's outside deck
explorable and decoratable again, Marisol's aquarium as a decoration for the Kettle, and building
underwater (options A, B, C discussed in chat; no decision).

**0.7.2.2 (10 December 2026).** The owner judged the 0.7.2.1 promenade far from the mock-up and the
reference (small boxes, big wall labels, flat colour, an empty upright view). The rebuild now happens
in the game itself, one area at a time, with phone screenshots to the owner after each round.
Round one is Marisol's store (`paintStorefront` in `js/07d-harbor-buildings.js`, `kit: 'storefront'`
in `HARBOR_PACK`), the terrace and hill streets (`HARBOR_TERRACE`, `HARBOR_HILLTOWN`,
`HARBOR_HILLTOP`, `drawShoreTerrace`), amber night windows, lantern glow and the new framing
(`shoreZoom`, `shoreScreenY`). Pictures: `node tests/tools/shore.js <name> 2 <place> <hour>`.
**Next round:** bring Tobi's slipway, the twins' houseboat, the Guild house, the Night Stall, the
musholla and the chapel, and the Requests, Penny's post and square signs up to the same level (small
hanging signs instead of wall labels); add string lights and lamp posts; fill the upright view's hill
more densely. The owner asked not to draw the moored Kettle on the promenade; Board the Kettle is
always one button away instead.

The 0.7.2.1 promenade has a single walkable level, an east festival square, and shop and
service entry points in the shared Harbor layout. Docking still opens Lantern Harbor’s quick
service panel on the Kettle. Old shore saves migrate to the nearest landmark, with the old
upper walk restoring at the square. The promenade averaged 175 canvas calls per frame at
Marisol's in the morning, 784 at the gangway at noon, 634 at the Night Stall at rainy dusk,
and 324 at the square at night (budget 2,400 per scene). The full browser suite passed 640 checks
across 27 files. The economy simulator passed for all nine year-one runs. Touch and keyboard were
checked at all 12 promenade destinations in Chromium. Physical-phone play remains an owner check.

The festival checkpoint (now 0.7.5) is `7142904` on `work/0.7.3-festivals`. Adapt its venue data, Night Stall
access, scene staging and test fixtures to the new promenade before continuing the feature work.
Use the shared place IDs in `js/03f-shore-data.js` and keep the festival runtime separate from
the promenade release. Use `square` at the east end for Flower Festival, the harbor lanterns
and Sharing Moon, and `stall` for Moon Market by the Night Stall. Keep the supper and market
actions distinct on overlapping evenings. Check host positions, touch and keyboard prompts, and
the 0.7.2 shore save migration when porting the checkpoint's tests.

The whole direction to 1.0 (story, systems, chapters) is **Vision to 1.0** in `docs/DESIGN.md`; the
version table is its Build plan. In short:

The 1.0 design now links Penny's letters, Today, the tracked ★ and the chart. Personal upgrade goals
use eligible Bag and onboard stock counts. See Missions and motivation, Tracking an upgrade, and
Storage aboard. These are design updates for the planned systems below.

**The shape of the world was settled with the owner on 10 December 2026** (Decision log): the Kettle is
home and there is no centre; the essentials are spread over the home waters; the sea is **one ring**
sailed left and right by hand; four **quiet towns** (Hush Atoll, Coralcourt on the right; Fernwick,
Saltmarrow on the left) can be visited from day one and **wake** when their beacon is lit, like
Stardew's Community Center; fog only around the three secrets (the Tidefolk village, Spireback, the
Moonwell); festivals, requests and fuel spread over the world. Read `docs/design/world.md` (The shape
of the world, Quiet towns) and `docs/design/sea.md` (The chart: one ring of sea) before any version
that touches places, sailing or people.

The 1.0 daily-play scenarios in `docs/design/harbor.md` cover sailing to Fernwick and a day spent
aboard. They carry proposed checks for repetitive steering, docking, fuel and chores into the
existing route and homestead playtests. Use them to discuss the daily rhythm with the owner.

Since 12 December 2026 the raft's deck is settled (`docs/design/homestead.md`, The raft): three
equal places per section as in the lab, animal houses without yards for one then two animals
(Puffhen, goat, sea snail, rabbit); the waterline is one place per section (salt pan, trap line or
floating bed); the underwater layer is one wide pen per section (oyster garden, seaweed farm,
fish pen, otter pool, or a seagrass meadow with a manatee); Arrange
Garden is on hold. Artisan goods (same day): the raft gives, the Kettle's rooms make (`docs/design/homestead.md`,
Artisan goods). Crops and animals are cared for by hand
in the world, and the panels (Tend, habitat) are helpers.
See the [homestead playtest comparisons](docs/design/homestead.md#compare-the-new-routine-in-playtests).
Tune roaming density and the exact ladder layout in the version specs. The visual upgrade ladder,
housing capacity and Deep Caves progression still apply.

| Version | Chapter and theme | Main contents |
|---|---|---|
| 0.6.1 (released) | Art pass | The body kit and seven distinct people, Ondo's boat and the pets redrawn, Beacon One dim, the clearer names (Spring to Winter, coins, sea glass, sprinkler, supplies); Mira's house waits for 0.7.2 |
| 0.6.2 (released) | Interface | The interface look (porthole clock, life-ring button, paper and night glass panels, paper toasts), save slots and a settings menu, "Buy what's missing" |
| 0.6.3 (released) | The ring sea foundation | Today's world becomes the home waters (the ring's bottom arc) with five stops, the ring bar, the building fog at both ends |
| 0.6.3.1 (released) | A quieter screen (fix) | Meters on top, one line for goal or message, Menu chip, the ring bar brief then a chip, Settings → Screen layout |
| 0.6.3.2 (released) | Easier running costs (fix) | Fuel lasts longer and costs less, free fuel in week one, slower hull wear, a free tow, buy and sell in quantities, earned · spent, Bag above Cabin |
| 0.6.3.3 (released) | Crawl home (fix) | An empty tank crawls at speed 30; the free tow stays a choice |
| 0.7.1 (released) | Year one, part 1 | Crops for every season, cooking with crops, more cooking and crafting recipes, the item web test, material sources and the boat hook, Pell's tackle shop, the economy simulator |
| 0.7.2 (released) | Year one, part 2 | The harbor boardwalk: walk Lantern Harbor among the people (stage A); Mira moves to the Mesas lagoon |
| 0.7.2.1 to 0.7.2.3 (released) | A harbor worth walking, a warmer harbor, then one harbor (the same buildings from the sea and on foot) | The promenade rebuilt on one level with the building kit, materials, open shopfronts and panels with a face ([spec](docs/design/harbor.md#0721-a-harbor-worth-walking-promenade-rebuild-and-building-kit-spec-approved-10-december-2026)) |
| 0.7.3 (released) | Hands-on gathering | Played hook, sickle and scraper actions, coral stone, Gullrest Islet ([spec](docs/design/homestead.md)) |
| **0.7.4 (next)** | One Kettle, the foundation | The Kettle as one world to walk, fixed places with free rooms, growth templates, colours, the hold, three camera distances, the new character ([direction](docs/design/building.md#one-kettle-decided-12-december-2026)); played midway |
| 0.7.5 | Year one, part 3 | Festivals (spread over the home waters), calendar, birthdays, the Sharing Moon, lines and heart scenes (`docs/WRITING.md`) |
| 0.7.6 | 1: Beacon Two | The ring's arc to quiet Hush Atoll, Wren's logbook pages as beacon supplies, the Wayfin calf and the first Beacon Night, the tidal cave (played midway) |
| 0.7.7 | 1, continued | The Journal (Today, Goals, Collections, Legends), the Moon Observatory, skill branches, the shipping crate, Memories, the crow's nest, the view at anchor and the Kettle album |
| 0.8 | 2: the Deep Caves | The Teacup submarine, auto-aim combat, sea companions, Diving skill, the blacksmith and material ladder |
| 0.9 | 3: Homestead and Fernwick | The walkable raft lashed to the Kettle in the One Kettle system (three equal deck places per section; Puffhens, goats, sea snails and rabbits), cared for by hand, tides and anchorages, coral trees, processing, chests, the Kettle Style screen, Penny's catalogue, the Guild house |
| 0.10 | 3: the Ranch | Animal houses for one then two animals, the underwater pens (oysters, seaweed, fish, otter, manatee), the hold's dive room and the underwater pens, cave floors 11–20 (Iron) |
| 0.11.1 | 4, part 1 | The Kettle's third floor, free decorating, chosen rooms (harbor interiors dropped 10 December 2026) |
| 0.11.2 to 0.14 | 4 to 7 | Coralcourt, Saltmarrow (midpoint), Kelp Cathedral, Spireback Atolls |
| 0.15 | Polish | A full year balanced, visuals, tutorials, credits, accessibility, every content target met |
| 1.0 | Finale | The Moonwell and the ending |

The 0.7.1 spec is in `docs/design/homestead.md`. The release includes the extra Autumn crop,
temporary Pearlberry access through Ondo, and the inventory item-web check. The 0.6.3 physical-phone
feedback on sailing is still open. Run `npm run sim:economy` for the nine seeded 84-day
scenarios. The current run reached first harvest and the engine on day 6, the sprinkler on days
7–12, and Beacon One on days 8–16. These are modeled outcomes. The Stage 0.7.1 phone playtest
should check seasonal seed warnings, galley input choices, and the first trip to buy a rod from Pell.
In seed 31, the modeled end-of-year purse was 7,195 coins for farming, 12,137 for fishing, and
9,747 for mixed play. The Playwright suite passed 593 checks across 25 files after merging the fixes
through 0.6.3.3, with all scenes within
the canvas budgets. Shop and galley captures were checked at 390×844, 360×640, 844×390 and 1280×720.
The owner’s 0.6.3 phone screenshot showed that a disabled Slipway job displayed its total cost
without the coin and material shortfalls. The 0.7.1 follow-up adds these hints to shop, Slipway,
Pell and Ondo panels. The release includes the HUD and running-cost fixes through 0.6.3.3.
The owner approved the public 0.7.1 release. GitHub Pages deployed commit `4670e8b`. A public
browser check confirmed the menu version, Screen layout and engine purchase hints. Physical phone
feedback on the new economy is still open.

**Notes for the next session** (what shipped is in `CHANGELOG.md`, the numbers in the code):

- **Saved fields by version:** 0.5.2 weather `S.wx`, the daily surprise `S.ev`, Penny's letters
  `S.mail`; 0.6.0 pets `S.pets` (companions, the cat's and turtle's story), the twins `S.twins`,
  `S.pip.follow`. Each is checked and filled in by `load()` and by save import (`readSaveCode()`).
- **Save transfer and voyages (0.6.2):** helm → Settings → Export save / Import save with an `HD1:`
  code, acting on the voyage being played; three voyages per browser (`KEY` = `voyKey(VOY)`);
  `?debug=1` shows the playtest tools in Settings. Device settings (`SETS`) are not in a save.
- **HUD (0.6.2, quieter in 0.6.3.1):** porthole clock and ribbon open the map, the Menu chip opens the
  helm sheet (Logbook, Map, Settings, Recent messages), the sailing lever sets `I.l`/`I.r` from 0 to 1.
  0.6.3.1: meters always on top, one line for the goal or the newest message, the ring bar brief then a
  chip, Settings → Screen layout (`AGENTS.md`, Core ideas, HUD; spec in `docs/design/interface.md`). Before/after pictures: `node tests/tools/shots.js
  <name> 2` and `tests/tools/panels.js`.
- **Pets (0.6.0):** two places aboard, a third from Tobi's Pet Corner; Mira's adoptions, the harbor
  cat, Rusty's puppy and the rescued turtle share them. Pip has his own place and follows on request.
- **Economy to tune by playing on a phone:** Bubble radish seed 15 coins, sells for 32 coins, four watering
  days; Tobi's roof sprinkler 320 coins and two driftwood after the first sale; adoption 250 coins after the
  galley repair. Check that these goals fit around hull repairs and fuel.
- **Watch in playtests:** whether the bed, ladder and workshop door are easy to find on a phone; the
  garden's next-action hints; tap-to-confirm Sleep and Dock; pets in the cabin look faint next to the
  people in the PC screenshot (`pets-cabin-pc.png`), so check them on a phone.
- **0.6.3 phone playtest:** since 0.6.3.1 the ring bar is one line under the goal, centred, and
  shrinks to a chip after a few seconds. On a physical phone, check navigation, both fog turns and the
  arrival sounds, and that the bar and the chip are clear of the roof pots sideways.
- **0.6.3.1 phone playtest:** ask the owner whether the screen now feels calm enough; whether the
  Menu chip, the one-line messages and Recent messages are easy to find; how Large buttons, the left
  hand and Minimal screen feel. Free dragging of buttons waits for this answer.
- **0.6.3 route measurement:** fixed 60 Hz browser simulation, steering from rest with a restored
  base engine, full fuel and hull, and no lit current. Between neighboring stops, west to east:
  8.3 s and 4.9 fuel, 16.3 s and 9.8 fuel, 18.4 s and 11.1 fuel, 22.6 s and 13.7 fuel. Travel
  in reverse gave the same figures. With Beacon One lit, Harbor to Beacon One took 11.8 s and 1.4 fuel.
- **0.6.3 canvas measurements:** harbor 1,693 calls/frame, sea 1,405, Mesas 1,405, Flats 1,395,
  west edge with weather fog 1,063, east edge at night 1,610, and Ondo with three pets 1,280.
  All were within the existing scene budgets. Numbers are browser measurements.
- **0.6.3.2 (10 December 2026):** fuel `FUEL_DIST` 200 and `FUEL_PRICE` 0.8, `FREE_FUEL_DAYS` 7,
  hull `HULL_DIST` 1,560, and since 0.6.3.3 `CRAWL_SPEED` 30 on an empty tank (`js/02-data.js`); the 0.6.3 route figures above shrink to about 3.7, 7.4,
  8.3 and 10.3 fuel. Full suite 560 passed, 0 failed across 24 files after the last code change.
  Ask the owner after a phone playtest whether fuel and coins now feel right; the shipping crate, the
  crop ladder, fish prices and the upgrade curve are modeled in the 0.7.1 economy simulator.
- **0.6.3.1 checks (10 December 2026):** full suite 529 passed, 0 failed across 23 files after the last
  code change; canvas calls unchanged (sea 1,407, rain at harbor 1,811; the HUD is HTML). Phone views
  checked in Chromium emulation at 390×844, 844×390, 360×640 and PC, not on a real phone.
- **0.6.3 checks:** full Playwright release suite, 498 passed and 0 failed across 22 files.
  Format and diff checks passed. The phone views were checked in Chromium emulation. The GitHub
  Pages deployment of release commit `8f01de8` succeeded, and browser verification found alpha 0.6.3
  in Settings with no startup errors.
- **Before 0.7.5** (lines and heart scenes): write a character sheet (`docs/WRITING.md`) for each of the
  seven people already in the game (Marisol, Tobi, Pell, Mira, Kiki, Bas, Ondo), consistent with the
  story's conflicts in Vision to 1.0, and show the owner a sample.
- **0.6.0 was one large release at the owner's request**, including some of the owner's own garden
  and income ideas (Decision log, 8 December 2026). Nothing in it has been played on a real phone yet,
  so expect feedback on it before 0.7.

**Exploration plan.** The ring sea is built in two steps (`docs/design/sea.md`, The chart: one ring
of sea). **0.6.3** established the home waters with its five stops, the ring bar and the
building fog at both ends. **0.7.6** adds the right arc to quiet Hush Atoll and its waking with Beacon
Two, one optional tidal cave and Throttle Up; the owner plays it midway. Keep the cave optional for
story progress and check on a phone that the ring bar, the fog, the landmark, the dock and the
safe high-tide alternative are easy to understand. Tune travel time, fuel use, tide timing and controls
in playtest, then apply the same pattern to Fernwick in 0.9. The full proposal
and playtest questions are in `docs/design/sea.md` under Exploration and repeat visits and Sailing speed.
Turbo is an approved Sailing skill with its own button and a small fuel cost per burst. See Turbo
in the sea design for the interaction with Throttle Up and the prototype values to tune.

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back; new art goes through the sprite cache; events
and letters work in every season. Play each version yourself before calling it fun.

## Open questions for the owner

The story ("Love lets go"), 1.0 as the ending, Grandpa Wren's fate and Director Vale were decided on 8
December 2026 (Decision log in `docs/design/decisions.md`). Offline install (PWA) comes later, at the owner's
wish. Save slots and a settings menu go in 0.6.2, and cave floors 11–20 with Iron in 0.10
(both decided 8 December 2026).

- **Phone playtest of the shipped art, interface and ring sea** (owner, 10 December 2026): Questions
  2 to 4 of its spec used the recommended defaults (Decision log, 10 December 2026); ask the owner
  after the playtest whether to keep them.
- **After the phone playtest:** fixes go into the next version unless they block play. Check
  especially the sailing lever's feel (dead zone 0.12, speed 0.3 to 1), the helm, the bottom sheets
  and the swipe down, the Buy · N button, and Relaxed fishing.

The other decisions of 8 December 2026 (including how unread letters accumulate, and the
owner's decision to retire the Claude artifacts) are in the Decision log (`docs/design/decisions.md`).
The owner can overturn any of them: if they do, update the design files and this file. New questions go
here, each with the version it blocks.

## Owner feedback to act on

- **The play screen is far too full** (owner, 10 December 2026, from 0.6.3 sideways on a phone): fewer
  things at once, a smaller text Menu, meters always at the very top, and the player able to arrange
  the buttons. **Done in 0.6.3.1** with presets (Button size, Hand, Ring bar, Minimal screen); free
  dragging waits for the owner's playtest.

- **Art pass as 0.6.1, before 0.7 adds more people and buildings** (owner, 8 December 2026): the
  new characters look too much alike, and the new buildings are not beautiful enough. Give each person
  a distinct silhouette, palette, clothes, hair, age and a prop from their job, using the body kit and
  the cast table (`docs/design/world.md`, How people look); bring the new buildings
  (Ondo's boat and the like; Mira's house in 0.7.2, when it moves) up to the soft, textured look of the old harbor.
  **Done in 0.6.1** for the harbor cast and in 0.7.2 for Mira’s house.

## Known issues and limits

Open bugs and limits. When one is fixed, move it to `CHANGELOG.md` under Fixed.

- On a very short view (about 560×283, the game inside another app), the first-voyage tip card can
  cover the Bag button until it is closed (0.6.2). Normal phones are clear.
- `backdrop-filter` blurs behind the glass HUD pieces; check on a slow phone that it costs nothing
  visible (0.6.2).
- Debris and raft taps are small on phones in portrait. Taps snap to the nearest spot within 24 units,
  and the garden is played through a panel of big buttons, which works, but landscape is nicer.

## Decisions already made (do not reopen without the owner)

All decisions are in the Decision log, `docs/design/decisions.md`. The ones code touches most:
friendship only, no romance; cozy, no fail states; Grandpa Wren is the grandfather; original creatures;
the farm and ranch travel aboard the Kettle (from 0.9); at most 3 floors; towns as panels; one friend card for everyone; Stardew-like pacing;
only energy, fuel and hull as pressures; weekly events follow the moon (no weekdays); a day is 12 minutes;
GitHub Pages is the only home (the Claude artifacts are retired); Islamic values woven in quietly,
never as a core mechanic, with people of more than one faith (Faith and kindness in `docs/design/world.md`).
The story is "Love lets go" (a Wayfin calf to raise; lighting a beacon is always good; progress
always feels good); four kinds of animals with separate roles (pets stay, the calf goes and visits).

## Backups and rollback

- Git history on GitHub is the main backup. The first commit (`bbb8b7b`) is alpha 0.5.1; from now on
  each release is a commit named `Release 0.x.y: Name` (`git log --grep "^Release"`).
- To roll the live game back: revert the bad commit on `main` (`git revert`, then push), and tell the
  owner.
- Versions before 0.5.1 exist only in the retired Claude artifact's history.
