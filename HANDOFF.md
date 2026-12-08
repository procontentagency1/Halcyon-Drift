# Handoff: Halcyon Drift

Status as of 8 December 2026. Read `AGENTS.md` first for how the code works and the rules.

## Where things are

| What | Where |
|---|---|
| Playable alpha (published from this repository) | https://claude.ai/artifact/GtonJRd9FL6bnGZU2v4EBf (artifact slug `80b4d78e-0b39-400c-8771-cef963c35f66`) |
| **Design (source of truth)** | `docs/DESIGN.md` in this repository |
| Illustrated design document (copy, may lag) | https://claude.ai/artifact/JbY2DbQLrEmzZaLXaLQcgE (slug `8e7dc344-4e00-48ab-9fc7-b7b862cc4837`), private to the owner |
| Playable game on GitHub Pages | https://procontentagency1.github.io/Halcyon-Drift/ (deployed automatically from `main`) |
| Code (GitHub) | https://github.com/procontentagency1/Halcyon-Drift, branch `main`: `index.html` and `js/` (22 script files) |
| Tests | `tests/`, run with `npm test` (see AGENTS.md, Testing, for cloud sessions) |

The game artifact is **public** (anyone with the link): every republish must pass `shared_live: "public"` and
`artifact_title: "Halcyon Drift Alpha"`, and call `list_files` before `publish_files`. Publish only
`index.html` and the files in `js/`. The illustrated design artifact is private to the owner (no `shared_live`).
**This repository is public** (free GitHub Pages needs that): never put saves, personal details or
secrets in it. The design itself is public here by the owner's choice (8 December 2026).
Both artifacts belong to the owner's claude.ai account: a session signed in elsewhere cannot publish to
them. If you cannot reach them, work in the repository and tell the owner.

## Starting a new conversation

1. Read `AGENTS.md`, then this file to the end (Claude Code loads both through `CLAUDE.md`), then the
   top of `CHANGELOG.md` (Unreleased and the latest version), then `docs/DESIGN.md` (at least the
   sections for the version you are building, and its Decision log).
2. Check the repository is clean and current: `git status`, `git log --oneline -5`.
3. Run the tests once before changing anything (`node tests/run.js`, about 4 minutes; see AGENTS.md for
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
- Git: push only when asked. A push to `main` goes live on GitHub Pages, and the game artifact is public,
  so both get only finished, tested work.

## The world in brief

Useful for writing letters, lines and events that fit the story. The full version is in `docs/DESIGN.md`.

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
  the harbor cat. **Planned for later:** Nell (botanist, Fernwick Floats), Sora and Ilo
  (glassmaker twins, Coralcourt), Juno (salvage diver, Saltmarrow), Dr. Anwen Ka (marine biologist, Hush
  Atoll), Hum (a Tidefolk singer). **Planned in the roadmap:** Penny the gull postie and Rusty, Tobi's
  dog (0.5.2), Auntie Ondo, Kiki and Bas, Mira (0.6).
- **Seasons** of 21 days: Bloomtide (patch the Kettle, Beacon One), Glimmertide (beacons 2–4, trade),
  Driftfall (the Ark wrecks, why the Quiet happened), Stillwater (beacons 5–7, the festival).
- **Sea zones in the game:** Lantern Shallows, Coral Mesas, Moonglass Flats. More zones and towns later.

## Version history

Full details, including every fixed bug, are in `CHANGELOG.md`. In short:

- **0.1–0.3** Sailing, fishing, the harbor, the cabin with cooking, crafting and decorating; the textured
  art style, music, Reduce motion and the first-voyage guide; the beacon goal, friends, skills, map,
  logbook, hotspots, requests and the morning summary.
- **0.3.1** About 10× fewer canvas calls per frame with the same look.
- **0.4 Legacy** Grandpa Wren's wrecked Kettle: the opening, restoration at Tobi's, upkeep, roof pots and
  the raft garden; the code split into `js/`; the two-button controls; phone fixes.
- **0.5.1 Lively Harbor, part 1 (current, live)** Stardew-like pacing for skills and friendship, one friend
  card for everyone, friends' routines and chatter, Pip the lantern crab, gulls, the harbor cat.
  Numbers: skill levels need 100, 300, 650, 1,150, 1,900, 3,000, 4,600, 6,900 and 10,000 XP; hearts need
  30, 70, 120, 180, 250, 340, 450, 580, 730 and 900 points (tables `XPT`, `FR_AT`, `FR_GAIN` in
  `02-data.js`).

## What comes next

The full plan for each version is in `docs/DESIGN.md` (Lively Harbor, Story steps, Build plan). In short:

| Version | Theme | Main contents |
|---|---|---|
| **0.5.2 (next)** | Surprises | Weather (clear, cloudy, rain, morning fog; no storms), one daily event, Penny the gull postie with Grandpa Wren's lost letters, Rusty (Tobi's dog), save export and import, hidden playtest tools (`?debug=1`) |
| 0.6 | Friends and pets | Auntie Ondo, Kiki and Bas, Mira's adoption house, story pets (cat, Rusty's puppy, turtle), heart scenes at 6 and 8, Tobi's pet corner for a 3rd pet |
| 0.7 | Festivals and Beacon Two | Moon Market on full moons, fishing contest on new moons, Flower Festival on day 14, calendar, birthdays, 10-heart scenes and keepsakes, Beacon Two, the first Lantern Festival at the end of Stillwater |
| 0.8 | Garden and Fernwick | Crops for every season (Nell's seeds), raft growth, drip coil, Farming skill and specializations, processing; the economy simulator |
| 0.9 | Ranch and Beacon Three | Puffhens, Milk snails, Fluffrays, coops and barns on the raft |
| 1.0 | Floating homestead and Coralcourt | The Kettle's third floor, free raft layout, Glasshouse, exterior customising |

**How to start 0.5.2:** propose a short plan to the owner first (parts, new saved fields, new files,
tests), as in "Starting a new conversation". Suggested parts: (a) weather and the debug tools,
(b) daily events, (c) Penny, the mailbox and the letters, plus Rusty, (d) save export and import.
Things to settle in the plan: which fields go in `S` (for example `S.wx`, `S.ev`, `S.mail`) with a
migration test; where the mailbox sits on the Kettle (cached art, a generous tap target, its place in the
tap order); how rain and fog look within the performance budget and with Reduce motion; and how each
event is offered (a speech bubble, a toast, an action button) without blocking other actions. The
letters need writing in Grandpa Wren's warm voice (see his opening letter in the game and "The world in
brief").

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back; new art goes through the sprite cache; events
and letters work in every season. Play each version yourself before calling it fun.

**Done before 0.5:** the old single `game.js` was split into 20 files in `js/` and formatted with
Prettier. The split was proven to change nothing: at 51 checkpoints every canvas pixel, all HUD and panel
text and the whole saved state were byte-for-byte the same as before, and all tests passed.

## Open questions for the owner

None right now. On 8 December 2026 the owner asked Claude to decide the open questions; the 15 decisions
are in the Decision log at the end of `docs/DESIGN.md`. The owner can overturn any of them: if they do,
update `docs/DESIGN.md` and this file. New questions go here, each with the version it blocks.

## Known issues and limits

Open bugs and limits. When one is fixed, move it to `CHANGELOG.md` under Fixed.

- Only Bloomtide crops exist. In the other seasons the seed stall says seeds arrive with the next update.
- On a phone held upright, toasts sit on top of the top-left chips for a few seconds. The game suggests
  turning the phone sideways; landscape has no overlap.
- Debris and raft taps are small on phones in portrait. Taps snap to the nearest spot within 24 units,
  and the garden is played through a panel of big buttons, which works, but landscape is nicer.
- The drawing files (07, 08, 09) are long, because art is drawn in code. Find things by function name.

## Decisions already made (do not reopen without the owner)

All decisions are in the Decision log at the end of `docs/DESIGN.md`. The ones code touches most:
friendship only, no romance; cozy, no fail states; Grandpa Wren is the grandfather; original creatures;
the raft is the farm; at most 3 floors; towns as panels; one friend card for everyone; Stardew-like pacing;
only energy, fuel and hull as pressures; weekly events follow the moon (no weekdays); a day is 12 minutes;
GitHub Pages is the main home and the artifact a mirror.

## Backups and rollback

- Git history on GitHub is the main backup. The first commit is alpha 0.5.1.
- To roll the live game back: on GitHub Pages, revert the commit on `main` (`git revert`, then push);
  for the artifact, republish an earlier version's `index.html` and `js/` from git. The artifact also
  keeps its own version history.
- Older versions (before 0.5.1) exist only in the artifact's history.
