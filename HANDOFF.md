# Handoff: Halcyon Drift

**Last updated: 8 December 2026** (0.5.3 Cabin and Garden release). Update this date and
the sections below at the end of every working session. Read `AGENTS.md` first.

## Where things are

| What | Where |
|---|---|
| **The game (main home)** | https://procontentagency1.github.io/Halcyon-Drift/, GitHub Pages, deployed from `main` |
| Code, docs, tests | https://github.com/procontentagency1/Halcyon-Drift (public), branch `main` |
| Design and every decision | `docs/DESIGN.md` |
| Every shipped change and fixed bug | `CHANGELOG.md` |
| Mirror of the game (Claude artifact) | https://claude.ai/artifact/GtonJRd9FL6bnGZU2v4EBf |
| Illustrated design (Claude artifact, private, may lag) | https://claude.ai/artifact/JbY2DbQLrEmzZaLXaLQcgE |

The repository is **public** (free GitHub Pages needs that), and the owner chose to keep the design
public in it. Never put saves, personal details or secrets in it.

### Claude artifacts (only for Claude sessions in the owner's claude.ai account)

Other agents cannot open or change these; skip this part and tell the owner if a task needs it.

- Game mirror: slug `80b4d78e-0b39-400c-8771-cef963c35f66`, title "Halcyon Drift Alpha", shared
  **public**. Every republish passes `shared_live: "public"` and `artifact_title: "Halcyon Drift Alpha"`,
  calls `list_files` before `publish_files`, and sends only `index.html` and the files in `js/`.
- Illustrated design: slug `8e7dc344-4e00-48ab-9fc7-b7b862cc4837`, private to the owner. Refresh it only
  when the owner asks; `docs/DESIGN.md` is what counts.
- The owner's progress lives in the artifact's browser storage. With the save transfer update on both
  copies, open **Menu → Export save** in the artifact, then **Menu → Import save** on Pages. Check the
  incoming day and TM before tapping **Replace save**. Keep the copied code until the new save has
  been checked after a reload. The artifact update is for the owner to request in Claude.

## Starting a new conversation

1. Read the files in the order `AGENTS.md` gives: `AGENTS.md`, this file, the top of `CHANGELOG.md`,
   `docs/DESIGN.md`.
2. Check the repository is clean and current: `git status`, `git log --oneline -5`, and whether any
   `work/…` branch holds unfinished work (`git branch -a`).
3. Run the tests once before changing anything (`npm test`, about 4 minutes; setup in `AGENTS.md`,
   Testing). They should all pass. If not, tell the owner before building on top.
4. Ask nothing the documents already answer. If the owner's request touches an open question below,
   ask that question first.
5. Before larger work, say the plan in a few lines (in Indonesian) and wait for a yes. Then build it in
   small parts on a branch, test each part, look at the screenshots on PC and phone, and release it
   following `AGENTS.md` when the owner says go.
6. At the end of the session, update this file (date, status, next step, open questions, known issues).

A prompt the owner can paste into any AI to start a new conversation:

> Lanjutkan pengerjaan game Halcyon Drift dari repo GitHub procontentagency1/Halcyon-Drift. Mulai dari
> AGENTS.md dan baca semua file yang diminta di sana (HANDOFF.md, bagian atas CHANGELOG.md,
> docs/DESIGN.md) sampai habis. Jalankan tesnya, lalu ringkas status, langkah berikutnya, dan rencanamu
> dalam bahasa Indonesia sebelum mengubah apa pun.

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
- **Git and releases:** commit and push only when the owner asks or approves a release. A push to
  `main` goes live on GitHub Pages at once, so `main` only gets finished, tested work (see `AGENTS.md`,
  Versions, branches and releasing).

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
- **0.5.1 Lively Harbor, part 1** Stardew-like pacing for skills and friendship, one friend
  card for everyone, friends' routines and chatter, Pip the lantern crab, gulls, the harbor cat.
  Numbers: skill levels need 100, 300, 650, 1,150, 1,900, 3,000, 4,600, 6,900 and 10,000 XP; hearts need
  30, 70, 120, 180, 250, 340, 450, 580, 730 and 900 points (tables `XPT`, `FR_AT`, `FR_GAIN` in
  `02-data.js`).
- **0.5.2 Surprises** Weather, one daily surprise, Penny and Grandpa Wren’s letters, Rusty,
  save export/import, and the hidden playtest tools.
- **0.5.3 Cabin and Garden (current)** Dedicated interior camera and quieter waves, a workshop
  exit, clearer garden tiles and bulk actions, and tap-to-confirm Sleep and Dock.

## What comes next

The full plan for each version is in `docs/DESIGN.md` (Lively Harbor, Story steps, Build plan). In short:

| Version | Theme | Main contents |
|---|---|---|
| **0.6 (next)** | Friends and pets | Auntie Ondo, Kiki and Bas, Mira's adoption house, story pets (cat, Rusty's puppy, turtle), heart scenes at 6 and 8, Tobi's pet corner for a 3rd pet |
| 0.7 | Festivals and Beacon Two | Moon Market on full moons, fishing contest on new moons, Flower Festival on day 14, calendar, birthdays, 10-heart scenes and keepsakes, Beacon Two, the first Lantern Festival at the end of Stillwater |
| 0.8 | Garden and Fernwick | Crops for every season (Nell's seeds), raft growth, drip coil, Farming skill and specializations, processing; the economy simulator |
| 0.9 | Ranch and Beacon Three | Puffhens, Milk snails, Fluffrays, coops and barns on the raft |
| 1.0 | Floating homestead and Coralcourt | The Kettle's third floor, free raft layout, Glasshouse, exterior customising |

**0.5.2 release notes for the next session:**

1. **Save transfer.** Menu export/import uses an `HD1:` code, reviews the incoming day and TM, and
   runs the normal migrations. For the owner’s real save, have Claude update the existing artifact
   before exporting there and importing on GitHub Pages.
2. **Weather and playtest tools.** Weather persists in `S.wx`. Rain waters the garden and helps
   bites, fog lifts at 10 AM, and Reduce motion freezes rain streaks. `?debug=1` enables the Menu
   controls for advancing a day, adding 500 TM and setting weather.
3. **Daily surprises.** One event is rolled at dawn into `S.ev`, weighted by zone, weather and moon.
   The Log offers the keyboard and touch interaction, Wren’s chart marks active events, and accepted
   tows can be completed the next day.
4. **Penny and Rusty.** `S.mail` keeps letters in delivery order, including four unique Wren letters.
   The deck mailbox and Log open the same archive. Rusty can be patted by the shed or in the Slipway.

The full suite passed all 269 checks. The standalone performance run passed all eight scenes, including rain at the harbor (2,313 canvas
calls per frame against 2,400) and fog at sea (1,615 against 2,200). The aquarium uses cached fish poses
and glass details. Screenshots were checked at PC, portrait phone and landscape phone sizes. The
preview also passed a Clipboard API transfer between two separate HTTP origins using a simulated save.

**Next build:** 0.6 Friends and pets. The Claude artifact mirror is updated separately by the owner’s
Claude session.

**Exploration plan.** In 0.6, Auntie Ondo is a changing stop within the existing waters. For 0.7,
plan a short crossing toward Beacon Two with one optional tidal cave and a Tidal engine
full-throttle prototype. Keep the cave optional for story progress and check on a phone that the
landmark, dock, and safe high-tide alternative are easy to understand. Tune travel time, fuel use,
tide timing and controls in playtest, then apply the approach to Fernwick in 0.8. The full proposal
and playtest questions are in `docs/DESIGN.md` under Exploration and repeat visits and Sailing speed.

**Interaction pass in 0.5.3.** Sleep and Dock use a tap or click followed by confirmation.
The garden displays the next action and crop progress and treats moss consistently in bulk and
individual actions. The cabin is rendered as a separate interior using the existing room layout.
Watch whether players find the bed, ladder, and workshop door on a phone. The 0.8 farming work
can build on this loop with more crop choices, requests, recipes, and processing.
The full 0.5.3 suite passed 283 checks across all 14 suites. Screenshots were checked on PC,
portrait phone, and small landscape phone layouts, including the furnished interior and workshop
door. The full-suite benchmark measured about 58 canvas calls per frame inside the cabin.

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back; new art goes through the sprite cache; events
and letters work in every season. Play each version yourself before calling it fun.

## Open questions for the owner

None right now. The decisions of 8 December 2026, including how unread letters accumulate,
are in the Decision log at the end of `docs/DESIGN.md`. The owner can overturn any of them: if they do,
update `docs/DESIGN.md` and this file. New questions go here, each with the version it blocks.

## Known issues and limits

Open bugs and limits. When one is fixed, move it to `CHANGELOG.md` under Fixed.

- Only Bloomtide crops exist. In the other seasons the seed stall says seeds arrive with the next update.
- On a phone held upright, toasts sit on top of the top-left chips for a few seconds. The game suggests
  turning the phone sideways; landscape has no overlap.
- Debris and raft taps are small on phones in portrait. Taps snap to the nearest spot within 24 units,
  and the garden is played through a panel of big buttons, which works, but landscape is nicer.

## Decisions already made (do not reopen without the owner)

All decisions are in the Decision log at the end of `docs/DESIGN.md`. The ones code touches most:
friendship only, no romance; cozy, no fail states; Grandpa Wren is the grandfather; original creatures;
the raft is the farm; at most 3 floors; towns as panels; one friend card for everyone; Stardew-like pacing;
only energy, fuel and hull as pressures; weekly events follow the moon (no weekdays); a day is 12 minutes;
GitHub Pages is the main home and the artifact a mirror.

## Backups and rollback

- Git history on GitHub is the main backup. The first commit (`bbb8b7b`) is alpha 0.5.1; from now on
  each release is a commit named `Release 0.x.y: Name` (`git log --grep "^Release"`).
- To roll the live game back: revert the bad commit on `main` (`git revert`, then push), and tell the
  owner. For the artifact mirror (Claude only), republish an earlier version's `index.html` and `js/`
  from git; the artifact also keeps its own history.
- Older versions (before 0.5.1) exist only in the artifact's history.
