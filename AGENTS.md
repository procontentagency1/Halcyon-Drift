# AGENTS.md: working on Halcyon Drift

**Start here, whichever AI or tool you are.** This file is the entry point for every agent (Claude Code
reaches it through `CLAUDE.md`). Read only what the task needs; tokens and the owner's time are not free.

**Always, at the start of a conversation** (about 10k tokens together):

1. This file, to the end: how the code works, the rules, testing, releasing.
2. `HANDOFF.md`: where the project stands, what to do next, how the owner works.

**When the task needs it:**

3. `CHANGELOG.md`: only **Unreleased** and the latest version (up to the second `## 0.` heading). Older
   versions only when you hunt a bug that may have happened before.
4. `docs/DESIGN.md` (about 8k tokens): the index of the design, **Vision to 1.0** (the big picture)
   and the **Build plan**. Its table "Where the details are" names the topic file for every system in
   `docs/design/` (world, harbor, homestead, building, sea, depth; 3k to 6k tokens each). The Decision
   log is `docs/design/decisions.md`: read it only to check why something was decided. Read only the
   topic files the task needs, and only the sections in them you work on.
5. `docs/WRITING.md` (about 2k tokens): before you write any line, letter, scene or event.
6. The code: see "Reading the code cheaply" below. Never read all of `js/` (about 85k tokens).

Then follow "Starting a new conversation" in `HANDOFF.md`.

### Visual overhaul branch exception

For Halcyon Drift visual work on `visual-overhaul`, follow the
[continuation guide](docs/visual-continuity.md) after HANDOFF. The owner
authorized tested checkpoints on this branch only. This overrides the
general release instructions below. Keep `main` untouched. Publication of
the isolated preview belongs to P2.3F. A request to continue an agreed
checkpoint is sufficient to start it within the agreed scope.

## Which file owns what

Each kind of information has one home. Other files may summarize it, but if they disagree, the owner
below wins, and you fix the summary.

| Information | Owner file | Update it when |
|---|---|---|
| Design: world, people, systems, numbers, plans per version, every decision | `docs/DESIGN.md` (index, Vision, Build plan), its topic files in `docs/design/`, and the Decision log `docs/design/decisions.md` | A design decision is made or changed (with the owner), or a plan becomes concrete |
| How to write people, lines, letters and scenes | `docs/WRITING.md` | The way of writing changes (with the owner) |
| What changed for players, every fixed bug | `CHANGELOG.md` | In the same commit as the change |
| Current status, next step, open questions, open bugs, how the owner works | `HANDOFF.md` | At the end of every working session and every release |
| How the code works, rules, tests, release steps, lessons from bugs | `AGENTS.md` (this file) | The code's structure or a rule changes |
| What the game is, how to run it | `README.md` | Controls, setup or the current version change |
| Real numbers the game uses | the code (`js/02-data.js`, `js/03-legacy-data.js`, `js/03b-life-data.js`) | Always wins over any document; fix the document |

Documents are written in English (so any agent and any future contributor can read them); chat with the
owner is in Indonesian. Dates are written as "8 December 2026".

## What this is

Halcyon Drift is a cozy houseboat life-sim for phone and PC. The player inherits Grandpa Wren's
wrecked houseboat, the Kettle, at Lantern Harbor, fixes her up, grows a garden, fishes, makes friends,
and relights the beacons of the Lantern Routes. It is a personal side project by Ardy.

- **Static site, no build step.** `index.html` (markup and CSS) plus plain script files in `js/`.
  Double-click `index.html` and it runs, even from disk (no server needed).
  Any static host works (GitHub Pages, Cloudflare Pages, Netlify).
- **No dependencies at runtime.** Art is drawn in code on a `<canvas>`; music and sound are generated
  with Web Audio. Local illustrations augment procedural art.
- **Plain JavaScript, no modules.** The files share one scope (see "How the files fit together").
  `window.HD` is a debug handle used by the tests.
- **Text in the game is English.** The owner talks in Indonesian; write chat replies in Indonesian.

## Product rules (do not break these)

- Cozy, never stressful: no game over, no fail states, no timers that punish. Running out of energy or
  fuel means someone tows you home. Cozy is not the same as no challenge: optional combat is allowed
  (`docs/DESIGN.md`, pillar 2), but losing only sends you home with what you carried.
- **Friendship only, no romance.** Co-op is planned for later; keep that in mind, but do not build it yet.
- Grandpa Wren is the player's **grandfather** (he/him). He left the Kettle to the player. He has died
  peacefully; his letters are real things he wrote while alive, and no ghost or spirit ever appears.
- **Progress always feels good.** A sad moment is allowed only as the spark for a happier one; nothing
  the player cares for (pets, the Wayfin calf, animals) is ever a chore or is punished for neglect.
- **Content and values** (`docs/design/world.md`, Faith and kindness): no alcohol, pork or gambling; no
  amulets, offerings or worshipped creatures; faith shown through people's behaviour, never preached;
  the owner reviews every line touching any faith.
- Creatures and fish are original, not copies of another game's.
- Phone and PC are equal. Every action works by tap and by keyboard. Tap targets on a phone are small
  in world space (about 0.8 px per world unit in portrait), so use generous hit radii and panels with big
  buttons instead of tiny world taps.
- Follow docs/design/art-direction.md, reuse docs/design/asset-library.md components and measure per docs/rendering.md.
  Do not trade beauty for speed: make it faster with caching instead (see Performance rules).
- Respect "Reduce motion" (the menu option; `CALM`, `MO(full, calm)`) for any new animation.
- `docs/DESIGN.md` and `docs/design/` are the source of truth for design decisions. Ask the owner before
  changing a decision in them.

## Files

```
index.html            markup, all CSS, the HUD and panel elements, and the list of scripts
js/                   the game, split by topic; loaded in file-name order
  01-utils.js         helpers: math, random, escaping HTML, shapes, textures
  02-data.js          game data tables: zones, fish, items, furniture, upgrades, recipes, goals, people
  03-legacy-data.js   0.4 data: crops, restoration jobs, debris spots, cabin clutter, starting state
  03b-life-data.js    0.5 data: friends' daily routines, the lines they say out loud, Pip's finds
  03c-surprises-data.js  0.5.2 weather odds, daily events, Penny’s letters
  03d-ring-data.js    0.6.3 home-water stops, ring distances and saved coordinate bounds
  03e-year-one.js     0.7.1 dishes, gear, sources and shared inventory rules
  03f-shore-data.js   promenade geometry, Harbor building pack, stall hours and furnishings
  04-state.js         the saved state S: newState(), save(), load() and migrations
  05-canvas.js        time-of-day colors, the canvases, screen size, the sprite cache cached()
  06-world.js         world generation and runtime variables (scene, boat motion, character, input)
  06b-ring-sea.js    0.6.3 cruise estimates, ring neighbors, arrivals and fog turns
  07-draw-world.js    sky, sea, islands, harbor, beacon, buoys, pickups
  07b-draw-ring.js   0.6.3 cached home-water landmarks and fog bands
  07c-harbor-materials.js  seeded material surfaces and wear for town building sprites
  07d-harbor-buildings.js  shared façade parts and building hero pieces
  08-draw-boat.js     the Kettle, its separate cabin view, and people
  08b-people.js       0.6.1 body kit: the seven people's bodies, clothes, hair, props, idle actions
  09-draw-sea.js      fish art, composing the sea scene, ambient life
  10-dive.js          the fishing mini-game
  11-cabin.js         legacy cabin: walking, taps, decorating, comfort
  11b-boardwalk.js    promenade movement, interactions and shore save migration
  11d-islet.js        0.7.3 Gullrest Islet: a variant of the shore scene, snags, boulders, glints, tide pool
  11c-draw-shore.js   cached promenade and lagoon art, illustrated service panels
  11e-kettle.js       released One Kettle frame layout, motion, sprite caches, camera and input
  12f-gather.js       0.7.3 played gathering: hook pull, sickle sweep, Bag flight, day line
  12-legacy.js        0.4 systems: restoration, upkeep, garden, raft, taps on the boat
  12b-life.js         0.5 life: friends' routines and chatter, Pip the lantern crab, gulls, the harbor cat
  12c-surprises.js    0.5.2 weather, events, mailbox, Penny, Rusty and playtest tools
  12d-pets.js         0.6 pet capacity, Mira's boarding and adoption, story pets
  12e-harbor-life.js  0.6 Ondo's trading boat and the twins' activities
  13-loop.js          update loop (sailing, new day, docking), render loop, adaptive quality
  14-hud.js           HUD and item icons
  15-panels.js        the modal panel and most panels (harbor, bag, cook, craft, sleep, helm, settings)
  15b-shore-services.js  night stall, service statuses and Mira’s relocation notice
  16-friends-days.js  friends, skills, logbook, Beacon One, map, day summary, dialogue scenes
  17-guide.js         first-voyage guide and one-time tips
  18-sound.js         generative music, ambience, sound effects
  19-input.js         keyboard, touch buttons, canvas taps
  20-boot.js          start-up, intro, window.HD, hot reload
tests/                browser tests (Playwright); run with `npm test`
  run.js              runs every *.test.js; `node tests/run.js garden` runs matching files only; -v for detail
  helpers.js          open the game, close panels, tap in world units, wait until, screenshots
  00-structure        script list and load order (see below)
  01-new-game         the 0.4 opening, played through on PC and phone
  02-save-migration   pre-0.4 saves and 0.4 save round-trip
  03-kettle-and-garden  restoration jobs, engine limit, hull patch, seed stall, season wither
  04-older-systems    harbor, cabin, decorating, sleeping, Beacon One, map, logbook, reduced motion
  05-performance      canvas calls per frame per scene, against a budget
  06-small-phone      bugs found on a real phone: the net on the deck, flicker on quality change
  07-controls         the action buttons, tapping friends, the boarded-up galley
  08-pace-and-cards   skill and friendship pacing, old-save conversion, gift limits, friend cards
  09-life             routines, chatter, Pip, the harbor cat
  10-save-transfer    copy and paste, invalid codes, confirmation, cross-browser progress, old saves
  11-weather          weather at daybreak, rain, fog, hidden playtest controls
  12-daily-surprises  the original daily events, controls, rewards and reload
  13-penny-and-rusty  mail, the small-phone tap targets and the Slipway
  14-pets             Pip's commands, adoption order, boarding, capacity and reload
  15-farm-economy     legacy crop income, historical sprinkler, phone garden layout
  16-harbor-life      Ondo, the twins, heart scenes, puppy, turtle and Pet Corner
  17-art              silhouettes differ, children shorter, elders, bubbles above heads
  18-interface        the HUD: clock and Menu chip, meters on top, sailing lever, helm, low meters, messages
  19-voyages-and-settings  save slots, Settings, text size
  20-fishing          forgiving common fish, Relaxed fishing, bait on landing
  21-ring-sea         coordinate seam, manual steering, fog turns, HD1, chart, phone HUD and audio gain
  22-hud-layout       0.6.3.1 Screen layout: Button size, Hand, Ring bar, Minimal screen, the one-time hint
  23-economy          0.6.3.2 fuel and hull use, the free tow, first-week fuel, quantity buttons, earned · spent, Bag place
  24-year-one         crops, shop, galley, requests, sources and save transfer
  25-boardwalk        shore entry and exit, touch walking, reload, stall and furniture
  26-harbor-materials  eight seeded materials, wear, day/night palette and clipping
  27-gathering        0.7.3 hook pull, sickle sweep, coral stone, Gullrest Islet
  28-one-kettle       historical preview isolation, frame graph, controls, camera and cache
  29-inheritance      first night, six beds, room actions and two-night irrigation
  30-kettle-transfer  old HD1, three voyages, crops, comfort and paid watering jobs
  31-kettle-deck      funded trial, paint, hold, fishing, deck objects and save isolation
  32-kettle-links     mirrored HUD, pets, galley, docking, landings and tow
  33-one-camera       helm/deck projection, zoom, touch gestures, fixed control slots and Reduce Motion
  34-harbor-render    single-pass harbor, live mirrors and staggered tile refresh in both voyages
  35-kettle-growth    room swaps, upgrades, raft launch and economy
  36-release-recovery original export, failed writes, migration and room audio
  37-public-voyage    public URLs, regular slots, version and Build
  38-painted          art loading, tints, cache reuse and procedural fallback
  39-harbor-workshop  building previews and template export
  40-coasts           six route anchors, zoom, parallax and return trip
  41-daylight         daylight layers, camera reversal, scene comparison and save isolation
  42-kettle-art       room crops, repairs, hull growth, cache reuse and sky motion
  43-coastal          room swaps, repairs, door finish and port alignment
  tools/visual.js     matched harbor captures at three times and three viewport sizes
  tools/coasts.js     captures at the six home arc stops
  tools/midway.js     two orientations, desktop and small-phone preview captures
  tools/              shots.js and panels.js: before/after pictures (not tests)
  out/                screenshots from the last run (ignored by git)
lab/                  standalone prototypes (not linked from the game): motion.html, kettle.html,
                      raft.html, each with its notes (NOTES.md, KETTLE-NOTES.md, RAFT-NOTES.md)
AGENTS.md             this file
docs/DESIGN.md        the design's index: Vision to 1.0, build plan, where the details are
docs/design/          the design per topic: world, harbor, homestead, building, sea, depth; decisions.md is the Decision log
docs/WRITING.md       how to write people, lines, letters and heart scenes, with line counts
CHANGELOG.md          every feature, change and fixed bug, per version; add to it with every change
HANDOFF.md            status, what's next, open questions, known issues, decisions, how the owner works
README.md             for people: what the game is, how to run, host and test it
CLAUDE.md             entry point for Claude Code; loads this file and HANDOFF.md
.nojekyll             tells GitHub Pages to serve the files as they are
.gitignore            node_modules, tests/out, logs, and stray screenshots in the root (/*.png)
package.json          dev scripts: test, format; dev tools only (nothing ships)
.prettierrc.json      code formatting rules (Prettier); .prettierignore keeps the data tables as tables
```

## How the files fit together

The files in `js/` are classic scripts (not ES modules), so the game still runs from a double-clicked
`index.html`. Top-level `const`, `let` and `function` in one file are visible to every other file, as
if they were one big file. Two rules follow, and `tests/00-structure.test.js` checks both:

1. **`index.html` lists every file in `js/`, in name order.** A new file gets a number that puts it in the
   right place, a `<script>` tag, and starts with `'use strict';` and a one-line description.
2. **Code that runs while a file loads may only use names from the same or an earlier file.** That means
   top-level initializers like `const S = newState()`. Code inside functions can use anything, because
   functions run after every file has loaded.

Other things to know:

- Every top-level name lives in one shared scope, so names must be unique across all files.
- Each file starts with banner comments (`/* ===== name ===== */`) that mark sections; search for them.
- The table below says where to look for each topic. The drawing files (07, 08, 09) are long because
  art is drawn in code; find things by function name.

| Topic | File | Key names |
|---|---|---|
| Helpers | 01 | `$`, `clamp`, `lerp`, `rng(seed)`, `esc` (always escape text you put in HTML), `fmt`, `rr`, `circ`, `ell`, `speck`, `grain` |
| Data | 02, 03 | `ZONES`, `FISH`, `ITEMS`, `FURN`, `WALLS`, `SLOTS`/`ROOMS`/`INTER`/`FLOORS` (cabin), `UPG`, `GOALS`, `NOTES`, `SEASONS`, `DOCKS`, `NPCS`, `GIFTABLE`, `SKILLS`, `CROPS`, `REST`, `DSL`, `CLUT`, `newGarden`, `newLeg` |
| Saving | 04 | `KEY`, `newState()`, `save()`, `load()` |
| Drawing tools | 05 | `palette(time)`, `resize()`, `view()`, `cached()` (read its comment) |
| Art | 07, 08, 08b, 09 | `drawSky`, `drawIslands`, `drawHarbor`, `drawBeacon`, `drawBoat`, `boatBody`, `drawPerson2`, `personKit` (a look with `kit: 1`), `headTop`, `renderSea`, `paintNear` |
| Fishing | 10 | `startDive`, `updateDive`, `hook`, `catchFish` |
| Cabin | 11 | `cabinTap`, `walkTo`, `comfort`, `tier` |
| 0.5 life | 03b, 12b | `ROUTINE`, `CHATTER`, `npcAt`/`npcX`, `drawFriend`, `talk`/`speech`, `PIP`, `pipTap`, `pipNight`, `GULLS`, `CAT` |
| 0.4 systems | 12 | `scrapeAt`, `upkeepNight`, `gardenDay`, `plant`, `harvest`, `plotTap`, `openGarden`, `drawRaft`, `drawDebris`, `uncover`, `clearClutter`, `seaTap`, `kettleHTML`, `legacyObj` |
| Game loop | 13 | `update(dt)`, `updateSea`, `newDay`, `passOut`, `dock`, `render`, `frame` |
| Screens | 14, 15, 16 | `toast`, `icon(kind, id)`, `panel(title, html, close, kind)` (`'paper'` or glass), `closePanel()`, `openHelm`, `openSettings`, `recipeRows`/`jobBtn` (Buy · N), `openHarbor`, `openBag`, `openLog`, `openBeacon`, `openMap`, `daySummary`, `playScene`, `objective` |
| Guide | 17 | `TUT`, `guideTick`, `tips()`, `intro` |
| Sound | 18 | `AU` |
| Input and start | 19, 20 | `cvUp`, `start`, `window.HD` |

### Reading the code cheaply

The `js/` files are long (the drawing files are 23–36 KB each). To change something:

1. Find the file in the table above, then the exact spot by name:
   `grep -n "function openGarden\|S.gd" js/*.js`, or the section banners: `grep -n "/\* =====" js/12-legacy.js`.
2. Read only that range (a few dozen lines around the hit), not the whole file.
3. Look up data in the tables (`js/02-data.js`, `03-legacy-data.js`, `03b-life-data.js`) by key, the same way.
4. Read a whole file only when you restructure it.

## Short names (glossary)

The code uses some very short names for things used on almost every line:

| Name | Meaning |
|---|---|
| `S` | the saved game state (see `newState()`); `S.leg` the Kettle's restoration, `S.gd` the garden, `S.deb` debris on the boat, `S.fr` friendships, `S.sk` skill XP, `S.pip` Pip's breakfast and find |
| `P` | the color palette for the current time of day, from `palette(S.time)`; `P.li` is how much lamps glow (0 by day, 1 at night) |
| `T` | seconds since the game started (drives animation) |
| `B` | the boat's motion: speed `B.v`, `B.docked` |
| `CH` | the player character in the cabin: floor `f`, position `x`, walk target |
| `I` | input held right now: `l`, `r`, `u`, `d`, `act` |
| `D` | the fishing mini-game state |
| `W` | the generated world (clouds, mesas, islands, stars, pickups, hotspots) |
| `FX` | ambient effects (birds, shooting stars, jumping fish) |
| `G` | the first-voyage guide's state |
| `AU` | sound and music |
| `c` | the canvas 2D context being drawn on |
| `VW`, `VH`, `k`, `oy` | view width and height in world units, pixels per unit, vertical offset |
| `camX` | the camera's world x |
| `PV`, `LIQ` | palette and lamp-light steps; sprite versions use them so cached art follows the time of day |
| `MO(full, calm)` | pick an animation amount, smaller with Reduce motion on |
| `weekOf(day)` | the 7-day week a day belongs to (days 1–7, 8–14, …); the game has no weekday names |
| `gv()` | bump the garden version so the garden sprites redraw |
| `hrt(id)`, `slv(id)` | friendship hearts with a person, level of a skill |

## Core ideas you need

- **Voyages.** Three save slots: `KEY` is the active voyage's key (`voyKey(VOY)`; Voyage 1 is the old
  `halcyon-drift-alpha-1`). Device settings (`SETS`: calm, relaxed, text, and the 0.6.3.1 Screen layout
  `hs`, `hand`, `ring`, `minimal`, plus `sideHint`) are not in `S`.
- **HUD (0.6.3.1).** Top: the clock, the meter strip, one line for the goal or the newest `toast()`
  (all toasts of the session are in `MSGS`, shown by `openMessages()`), the Menu chip, and the ring bar
  (`ringHud()`: full for a few seconds via `ringExpand()`, then the `.mini` chip). Bottom: sailing lever, Bag with coins,
  Explore or Helm, Cast and Dock (`#hud.lefty` mirrors them). Every HUD size scales with `--hs` (Button size);
  `#hud.idle` is Minimal screen at rest (`lastInput`, `HUD_REST`).
- **State.** Everything saved is in one object `S`. `newState()` lists every field and its default.
  `save()` writes `S` as JSON to `localStorage[KEY]` (the active voyage; Voyage 1 is
  `halcyon-drift-alpha-1`). The game also saves when a panel
  closes, every 20 s, on sleep, and when the page is hidden.
- **Save transfer.** Settings (helm → Settings) exports the live `S` as an `HD1:` code with Base64-encoded UTF-8 JSON.
  `readSaveCode()` validates the code before confirmation. Only a successful write triggers a reload.
  On startup `load()` migrates the save and clears the one-time import marker. The saved `importId`
  identifies the imported voyage so an older exported snapshot cannot replace it on subsequent
  reloads. A snapshot of the same voyage may contain newer progress. Keep transfer validation and
  tests compatible with previous saves when you change the save schema.
- **Adding a saved field.** Add it to `newState()`. `load()` does `Object.assign(newState(), saved)`,
  so new top-level fields get their default automatically. Nested objects do not: if you add a key inside
  an existing object (for example `S.upg.scraper`), add a line in `load()` that fills it in for old saves.
  If old players should get something different from new players, branch on a field they lack
  (see the `if (!o.leg)` block). Add a case to `tests/02-save-migration.test.js`.
- **Time.** `S.time` is minutes after midnight of the current day; a day starts at 6:00 (360) and the
  player passes out at 2:00 AM (`26 * 60`). `S.day` counts from 1. Seasons are 21 days (`SEASON_LEN`),
  four of them (`SEASONS`). `newDay()` runs every overnight system: the garden, upkeep, Tobi's job,
  new pickups and requests. `daySummary()` shows what happened.
- **Coordinates.** World units, not pixels. The view is 360 units tall (`VH0`); its width depends on the
  screen (at least 480). The waterline is `WL = 252`. `S.boatX` is the boat's world x; the camera follows it.
  It is signed in the home waters. Use `ringPosition(x)` for the wrapped coordinate and
  `ringDistance(from, to, direction)` for distance around the ring. Use `seaCameraX()` for the sea
  camera. The legacy `WORLD` still defines the original generation span and the upper HD1 import bound.
  Boat art is drawn in **boat-local** units: the hull spans x −120 to 140, the deck is at y −28, the lower
  floor at y −88 to −28, the upper floor at −131 to −88, the roof at −138, the mast at x 110.
  `HD.toScreen(x, y)` and `HD.toLocal(px, py)` convert boat-local units to screen pixels and back.
- **Scenes.** `scene` is `'sea'`, `'dive'`, `'shore'`, `'cabin'` or `'aboard'`.
  Explore enters `aboard`. The old `cabin` scene remains for historical fixtures.
  `KETTLE_RELEASED` is true. All public URLs use standard voyage keys. Preserve the original
  four-pot save under the slot's `:before-kettle` key before writing a conversion.
  Never seed public slots from `midway:` or `one-kettle:` trial data.
  In One Kettle, sea and aboard are input contexts sharing renderSea() and kettle.project().
  The helm and deck retain one camera across handovers. Keep reflections and taps on its transform.
- **Panels.** `panel(title, html, onClose, kind)` opens the modal and pauses the game. `kind` is
  `'paper'` for records (Log, letters, chart, day summary, scenes) or glass by default (shops, menus);
  on phones every panel is a bottom sheet. Buttons inside use
  `data-act` / `data-id` attributes and one delegated `pB.onclick` handler per panel. Re-render a panel by
  calling its open function again (keep the scroll position if the list is long, as `openGarden` does).
  `playScene(title, lines, done)` shows dialogue one line at a time. `toast(msg)` shows a short message.
- **Controls.** The action buttons come from `actions()` (`13-loop.js`): a list of `{ label, run }` for what
  is in reach, best first. The big button runs `[0]`, the small one `[1]`. Add a new action there, not as a
  special case in `onAction` or the HUD. Everything else is a tap: `cabinTap`, `seaTap` and `friendTap`.
  Sleep and Dock confirm after a normal click or tap. The fishing button handles the press and
  release separately while hooking or reeling.
- **Friends.** Hearts come from points (`FR_AT`), skills from XP (`XPT`), both in `02-data.js`; what a chat
  or gift gives is `FR_GAIN`. Show a friend with `npcCard(id)` (short, at their place) or `npcHTML(id)`
  (full, Friends tab), never a new card. A new friend needs: `NPCS` and `S.fr` entries, a `ROUTINE` and
  `CHATTER` list, a spot in `FRIEND_SPOTS`, and a `drawFriend` call where they stand.
- **Panels from taps.** Pass a CSS selector as the last argument (`openHarbor('tobi', '#rest-upper')`) to
  scroll to it and make it glow (`focusIn`). Give rows that can be pointed at an `id`.
- **Objective.** `objective()` decides the goal shown on the ribbon at the top centre and on the map. 0.4 goals come
  first through `legacyObj()`. Keep exactly one clear next step.
- **Guide.** `TUT` is the first-voyage tip list; each step has `done()`. The tip counter is computed from
  `TUT.length`. One-time contextual tips live in `tips()`, as `once(id, condition, text)` lines.

## Performance rules

The game targets 60 fps on mid-range phones. In 0.3.1 drawing went from about 16,000 canvas calls per
frame to about 1,700–3,000 without changing the look. Keep it there:

1. **Anything that does not change every frame goes in a sprite** with
   `cached(c, id, ver, x0, y0, w, h, paint)`. It is painted once into an offscreen canvas and stamped.
   `ver` must change whenever the picture should change (for example the boat's `ver` includes the
   restoration state, the garden version `S.gd.ver`, and the debris list). `x0, y0, w, h` is the box the
   painting fits in, in local units: anything drawn outside it is cut off.
2. **When you change data that a sprite shows, bump its version.** For the garden call `gv()`.
3. **Animated details are drawn live on top** of the cached sprite (smoke, flags, sparkles, glowing panes).
4. **People** use `drawPerson2`, which caches the idle pose. Do not draw people with raw paths each frame.
5. Draw the lit near layer once. Mirror its visible region at half size before adding speech.
   Stamp the distant sprites into both targets during one traversal. Keep harbor tile refreshes
   staggered. For real frame intervals run `node tests/tools/harbor-profile.js` on an idle host.
   Set `PROFILE=1` for inclusive timings. Canvas counts alone cannot detect slow rasterization.
6. Run `npm run test:perf` after visual changes. Budgets are in `tests/05-performance.test.js`.
7. `?aq=0` turns off adaptive quality (useful for measuring). `?tex=0`, `?pix=N`, `?chr=0` are art-lab flags.

## Code style

- Formatting is automatic: run `npm run format` (Prettier, settings in `.prettierrc.json`) before you
  finish. The data files 02 and 03, and the palette table, stay one entry per line on purpose.
- Prefer clear names for new code. Do not rename the short names in the glossary; they are everywhere.
- Comment the *why*, not the *what*: hidden rules, units, and anything a reader could get wrong.
- Escape every player-visible string that goes into HTML with `esc()`.
- In-game copy: warm, short, plain English. Use `·` as a separator.
- Keep data (tables at the top) apart from logic. A new crop, fish or item should be a data entry,
  not new code paths.
- Do not add a framework, bundler or runtime dependency without asking.

## When the owner reports a bug

1. Reproduce it in a test first (usually in the matching test file, or `06-small-phone` for phone layout).
   Look at the owner's screenshot carefully: note the device shape (portrait or landscape) and what is on
   screen.
2. Find the cause before changing anything, and explain it to the owner in plain Indonesian.
3. Fix it, run the full tests, check screenshots, and add an entry under **Fixed** in `CHANGELOG.md`:
   what the player saw, the cause, the fix. If it teaches something general, add a line to "Lessons from
   past bugs" below.
4. A bug you cannot fix now goes to Known issues in `HANDOFF.md`.

## Testing

```
npm install              # once; installs Playwright, Prettier and acorn (dev only)
npx playwright install chromium   # once, on a new machine
npm test                 # all tests, about 5 minutes
node tests/run.js save   # only files whose name contains "save" (seconds to a minute)
node tests/run.js -v     # also print every passing check (the default prints one line per file)
npm run format           # format js/ with Prettier
```

**When to run what** (duration depends on the machine):

| Moment | Run |
|---|---|
| Start of a conversation | Nothing, or `node tests/run.js structure` (under a second). `main` only gets green work; the exception is in `HANDOFF.md`, Starting a new conversation. |
| While building a part | The files for what you touch (`node tests/run.js garden life`), plus your new test |
| End of a part, before a merge to `main`, before a release | The full suite (`npm test`) |
| After a visual change | `npm run test:perf` (prints canvas calls per scene), and look at the screenshots |

The output is short on purpose: one line per test file, every failure in full, and the total. Add `-v`
only to see which checks ran.

- Every test fails on any page error or console error.
- Screenshots of each step land in `tests/out/`. **Look at them** after a visual change, on PC and phone.
- Write a test for every new system: play it through the real UI where possible
  (`H.tapLocal`, button clicks), and use `HD` only to set up state or read results.
- Wait for something that takes a variable time (a walk, a panel opening) with
  `H.until(page, fn, arg, max)` (for example `H.until(p, H.PANEL)`), not a long fixed `H.wait`.
- `H.restoredKettle(page)` skips the 0.4 opening for tests about other systems (it also feeds Pip, so
  his breakfast does not add a second action button).
- Tests 29 and 37 play the public build. Test 36 converts historical saves with the release code.
  Check the historical fixture selection in `tests/run.js` and `tests/helpers.js` before comparing results.
  New tests default to the public build. Keep legacy assertions for compatibility.
- Canvas call ceilings per frame are harbor 2,400, sea 2,200, Mesas and Flats 2,500,
  cabin 3,800, dive 1,200 (`tests/05-performance.test.js`).

**In a Claude Code cloud session** (claude.ai/code), the container already has Chromium and Playwright:
`require('playwright')` works from anywhere. **Do not run `npx playwright install`** (it fetches a browser
the preinstalled Playwright cannot use), and you do not need `npm install` to run the tests:
`node tests/run.js` works as it is. Two dev tools are not preinstalled:

- acorn, for the load-order check in `00-structure` (without it that check is skipped, with a note):
  `npm install --no-save --prefix /tmp/hd-tools acorn` and then
  `NODE_PATH=$NODE_PATH:/tmp/hd-tools/node_modules node tests/run.js` (append to `NODE_PATH`, do not
  replace it, or Playwright is no longer found).
- Prettier: `npx --yes prettier --check js/*.js` (or `--write`), which fetches it on the fly.

Screenshots for your own checks belong in `tests/out/` or a scratch folder, never in the repository root.

## Working efficiently (without losing quality)

Agreed with the owner on 10 December 2026, after 0.6.1 cost more time and tokens than it needed.
The savings come from less repeated work, never from fewer checks.

**Save here:**

- **One conversation per version.** A long conversation re-sends everything said before on every
  turn. Start each version in a new conversation (the prompts in `HANDOFF.md`). Nothing is lost if
  `HANDOFF.md` is updated at the end of every session with every decision the owner made in chat.
- **Screenshots for your own checks are small.** Use `deviceScaleFactor: 1` and crop to the part you
  check; zoom into a crop only where a fine detail matters. Screenshots the owner sees stay sharp
  (`deviceScaleFactor: 2`, phone sizes).
- **One reusable before/after screenshot script.** The first version that needs one adds it under
  `tests/tools/` (not a test: it only takes pictures into `tests/out/`); later versions reuse it.
- **Read the code you change before changing it** (`Reading the code cheaply`): a few dozen lines
  read first are cheaper than several render-and-fix rounds.
- **While building, run only the tests for what you touch** plus the new test (Testing, When to run what).
- **Small versions get a short spec**: what changes, the tests, the parts.

**Never save here:**

- The full suite passes **after the last code change** and before anything reaches `main`.
- Before and after screenshots on a phone for the owner, for every visible change.
- A full spec and a check for conflicts with the design documents for every version that brings a
  new system (0.6.3, 0.7.x, 0.8 and on).
- After a release, open the Pages URL and check the version and the console.
- Nothing reaches `main` without the owner's go.

## Lessons from past bugs

Each of these cost a round trip with the owner. Details per bug are in `CHANGELOG.md`.

- **Phones first.** Most bugs were found on a small phone: a button covering a world object, a tap target
  too small, a reach distance too short. Check every new tappable thing in `06-small-phone` sizes, in
  landscape and portrait, and with the HUD buttons that can appear at the same time.
- **One tap, one meaning.** Specific targets win over opening a general panel.
  Test overlaps with deck objects, doors, friends, events and the moored raft. Context actions go
  through `actions()`; optional events also have a keyboard-accessible button in the Log.
- **A second action button can appear** (for example a hungry Pip adds "Feed Pip"). Tests that count
  buttons must set up state for it (`H.restoredKettle` feeds Pip).
- **Hidden elements cannot be changed visibly.** Resetting the scroll of a panel that is already hidden
  did nothing; do it when the panel opens.
- **Canvas resizes clear the canvas.** Change the resolution before drawing a frame, never after
  (this caused the cabin flicker).
- **Reuse the lit boat and harbor.** Painting a second town for the water doubles expensive
  cache misses. Test 34 checks that both voyages share one near pass with their reflection.
- **Draw words last.** Speech bubbles are drawn after everything else (`drawSaying`) and clamped to the
  view at the current zoom, or the cabin cuts them off.
- **People move; check where they stand at every hour.** A routine spot can hide a friend behind the
  boat or put two people on top of each other. Look at screenshots at morning, midday, dusk and night.
- **Do not draw what cannot be used.** Deck debris drawn inside the cabin glowed but could not be
  scraped, and confused the owner.
- **Cheaper art must not look worse.** Two speed-ups were reverted because they looked worse (silhouette
  reflections, a lighter grain). Compare screenshots before and after any performance change.
- **Slow phones must not play in slow motion.** Below 20 fps the loop takes two steps per frame; keep that.

## Versions, branches and releasing

**Version numbers.** `0.x` is a theme (0.5 Lively Harbor, 0.6 Friends and pets…); `0.x.y` is one part of
it (0.5.1, 0.5.2…). From 0.6.1 on, each Build plan row is one release the owner plays; its parts are
internal checkpoints with green tests (`docs/DESIGN.md`, One version, one release). A fix-only release
adds a fourth number (0.6.1 → 0.6.1.1), because the next third number is usually a planned version
already (decided 10 December 2026; before that, 0.5.2 → 0.5.3); `package.json` needs three numbers, so
there it is written `0.6.1+fix.1`. 0.6.3 is the ring sea's foundation; after 0.9 comes 0.10, then 0.11
to 0.14 (one chapter each; 0.11 in two parts, 0.11.1 and 0.11.2), 0.15 Polish, and 1.0. The plan for
each version is in `docs/DESIGN.md` (Build plan).

**Where the version appears** (change all of them together):
`js/15-panels.js` (the menu's "Halcyon Drift alpha 0.x.y" line), `package.json` (`version`),
the `?v=` script URLs in `index.html` (to refresh cached scripts), `README.md` ("Current version"), `CHANGELOG.md` (the heading), `HANDOFF.md` ("Current version"), and
the subject of the release commit: `Release 0.x.y: Name`. That commit subject is how a release is found
in the history (`git log --grep "^Release"`). A git tag `v0.x.y` is welcome where your environment can
push tags (Claude Code cloud sessions cannot: the push is refused); the owner can also add one later
under Releases on GitHub.

**Branches.** `main` is what players get: GitHub Pages serves it at
https://procontentagency1.github.io/Halcyon-Drift/ about a minute after each push. Work in progress
goes on its own branch (for example `work/0.5.2-weather`); on 13 December 2026 Ardy gave standing
approval for routine releases. This excludes work on `visual-overhaul`. Verify Pages
after pushing. Keep previews opt-in until the owner approves the version release.

**Commits.** English, short imperative subject ("Add morning fog"), one topic per commit, with its
`CHANGELOG.md` entry in the same commit. Never commit screenshots, saves, `node_modules`, `tests/out`
or secrets: the repository is public.

**Release checklist**

1. Full tests pass (`npm test`), and you have looked at the screenshots on PC and phone.
2. Bump the version everywhere listed above. In `CHANGELOG.md` rename **Unreleased** to
   `0.x.y Name (Month Year)` and start a new empty **Unreleased**.
3. Update `HANDOFF.md` (date, current version, what comes next, known issues) and the Build plan
   status in `docs/DESIGN.md`.
4. With the owner's go: merge to `main` with the release commit `Release 0.x.y: Name`, and push.
5. Open the Pages URL and check that the game starts without errors (a page with the right version in
   the menu, no errors in the console).
6. Tell the owner, in Indonesian, what changed and what to try on the phone.

### Painted art workflow

Use [art direction](docs/design/art-direction.md), [asset library](docs/design/asset-library.md) and [rendering](docs/rendering.md) before visual edits. Compare matched captures with node tests/tools/visual.js LABEL. Keep local WebP files in art/ alongside index.html and retain the fallback. lab/harbor.html uses production painters with no game boot. Run tests 26, 34, 38 and 39 for kit changes. Check new coastline anchors with 40 and tests/tools/coasts.js. The screenshots in tests/out stay local.

For P2.3 use the [asset workflow](docs/design/asset-pipeline.md) and
[review checklist](docs/design/visual-qa.md). Capture before editing.
Keep experimental tools outside the site. Record source revisions and licenses.
Use the [foundation guide](docs/design/visual-foundation.md) for style inheritance, revisions and deferred polish.
Follow the [P2.3R roadmap](docs/visual-overhaul.md#p23-coastal-architecture).
Use the 1674×940 cel-shaded harbor as primary. Continue from the current Wren
checkpoint in HANDOFF. Keep furniture, glazing, lamps and moving parts independently editable
even when cached together. No baked interactive rooms. Review the window at
R5 and stop at R9 for Ardy’s acceptance before C. Keep publication at F.
