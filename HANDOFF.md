# Handoff: Halcyon Drift

**Last updated: 8 December 2026** (0.6.0 Friends and Pets release). Update this date and
the sections below at the end of every working session. Read `AGENTS.md` first.

## Where things are

| What | Where |
|---|---|
| **The game (main home)** | https://procontentagency1.github.io/Halcyon-Drift/, GitHub Pages, deployed from `main` |
| Code, docs, tests | https://github.com/procontentagency1/Halcyon-Drift (public), branch `main` |
| Design and every decision | `docs/DESIGN.md` |
| Every shipped change and fixed bug | `CHANGELOG.md` |

The repository is **public** (free GitHub Pages needs that), and the owner chose to keep the design
public in it. Never put saves, personal details or secrets in it.

The game used to be published as a Claude artifact too. Since 8 December 2026 the artifacts are retired
(frozen at 0.5.1, not updated any more); GitHub is the only home. The artifact never got save export,
so the owner's progress there stays there; the owner starts fresh on Pages (decided 8 December 2026).

## Starting a new conversation

1. Read `AGENTS.md` and this file. Read the rest (`CHANGELOG.md`, `docs/DESIGN.md`, code) only as the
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
5. Before larger work, say the plan in a few lines (in Indonesian) and wait for a yes. Then build it in
   small parts on a branch, test each part, look at the screenshots on PC and phone, and release it
   following `AGENTS.md` when the owner says go.
6. At the end of the session, update this file (date, status, next step, open questions, known issues).

A prompt the owner can paste into any AI to start a new conversation:

> Lanjutkan pengerjaan game Halcyon Drift dari repo GitHub procontentagency1/Halcyon-Drift. Baca
> AGENTS.md dan HANDOFF.md dulu, lalu bagian lain hanya sesuai kebutuhan seperti yang dijelaskan di
> AGENTS.md (jangan baca semua kode). Ringkas status, langkah berikutnya, dan rencanamu dalam bahasa
> Indonesia sebelum mengubah apa pun.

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
  checkpoints (tests green before the next part), as 0.5.1 did. Sometimes the owner asks for one
  large release on purpose (0.6.0): that is the owner's call; name the risk once, then do it well.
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

Lumora, an ocean planet; Lantern Harbor; Grandpa Wren's Kettle; seven dark beacons to relight; no
deadline and no way to fail. Before writing letters, lines or events, read "World and story" and
"People" in `docs/DESIGN.md` (story, secret, every character, seasons), and Wren's opening letter in
the game (`intro` in `js/17-guide.js`).

## Current version

**0.6.0 Friends and Pets**, live on Pages. Every version and every fixed bug is in `CHANGELOG.md`; the
numbers are in the data files (`XPT`, `FR_AT`, `FR_GAIN` in `js/02-data.js`; 0.5.2 data in
`js/03c-surprises-data.js`; 0.6 routines and scenes in `js/03b-life-data.js`).

## What comes next

The full plan for each version is in `docs/DESIGN.md` (Lively Harbor, Story steps, Build plan). In short:

| Version | Theme | Main contents |
|---|---|---|
| **0.7 (next)** | Festivals and Beacon Two | Moon Market on full moons, fishing contest on new moons, Flower Festival on day 14, calendar, birthdays, 10-heart scenes and keepsakes, Beacon Two, the first Lantern Festival at the end of Stillwater |
| After 0.7 | Deep Caves prototype | Submarine caves with auto-aim combat (only monsters), upgradeable weapons and submarine, sea companions bought in tiers up to the Megalodon; start with 10 floors (`docs/DESIGN.md`, Underwater exploration) |
| 0.8 | Garden and Fernwick | Crops for every season (Nell's seeds), raft growth, expanded irrigation, Farming skill and specializations, processing; the economy simulator |
| 0.9 | Ranch and Beacon Three | Puffhens, Milk snails, Fluffrays, coops and barns on the raft |
| 1.0 | Floating homestead and Coralcourt | The Kettle's third floor, free raft layout, Glasshouse, exterior customising |

**Notes for the next session** (what shipped is in `CHANGELOG.md`, the numbers in the code):

- **Saved fields by version:** 0.5.2 weather `S.wx`, the daily surprise `S.ev`, Penny's letters
  `S.mail`; 0.6.0 pets `S.pets` (companions, the cat's and turtle's story), the twins `S.twins`,
  `S.pip.follow`. Each is checked and filled in by `load()` and by save import (`readSaveCode()`).
- **Save transfer:** Menu → Export save / Import save with an `HD1:` code; `?debug=1` shows the
  playtest tools in the Menu.
- **Pets (0.6.0):** two places aboard, a third from Tobi's Pet Corner; Mira's adoptions, the harbor
  cat, Rusty's puppy and the rescued turtle share them. Pip has his own place and follows on request.
- **Economy to tune by playing on a phone:** Bubble radish seed 15 TM, sells for 32 TM, four watering
  days; Tobi's roof drip coil 320 TM and two driftwood after the first sale; adoption 250 TM after the
  galley repair. Check that these goals fit around hull repairs and fuel.
- **Watch in playtests:** whether the bed, ladder and workshop door are easy to find on a phone; the
  garden's next-action hints; tap-to-confirm Sleep and Dock; pets in the cabin look faint next to the
  people in the PC screenshot (`pets-cabin-pc.png`), so check them on a phone.
- **0.6.0 was one large release at the owner's request**, including some of the owner's own garden
  and income ideas (Decision log, 8 December 2026). Nothing in it has been played on a real phone yet,
  so expect feedback on it before 0.7.

**Exploration plan.** For 0.7, plan a short crossing toward Beacon Two with one optional tidal cave and
a Tidal engine full-throttle prototype. Keep the cave optional for story progress and check on a phone
that the landmark, dock, and safe high-tide alternative are easy to understand. Tune travel time, fuel
use, tide timing and controls in playtest, then apply the approach to Fernwick in 0.8. The full proposal
and playtest questions are in `docs/DESIGN.md` under Exploration and repeat visits and Sailing speed.

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back; new art goes through the sprite cache; events
and letters work in every season. Play each version yourself before calling it fun.

## Open questions for the owner

None right now. The decisions of 8 December 2026 (including how unread letters accumulate, and the
owner's decision to retire the Claude artifacts) are in the Decision log at the end of `docs/DESIGN.md`.
The owner can overturn any of them: if they do, update `docs/DESIGN.md` and this file. New questions go
here, each with the version it blocks.

## Owner feedback to act on

- **Art pass before 0.7 adds more people and buildings** (owner, 8 December 2026, after 0.6.0): the
  new characters look too much alike, and the new buildings are not beautiful enough. Give each person
  a distinct silhouette, palette, clothes, hair, age and a prop from their job; bring the new buildings
  (Mira's house, Ondo's boat and the like) up to the soft, textured look of the old harbor. Show the
  owner before and after screenshots on a phone, and propose the plan first.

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
GitHub Pages is the only home (the Claude artifacts are retired).

## Backups and rollback

- Git history on GitHub is the main backup. The first commit (`bbb8b7b`) is alpha 0.5.1; from now on
  each release is a commit named `Release 0.x.y: Name` (`git log --grep "^Release"`).
- To roll the live game back: revert the bad commit on `main` (`git revert`, then push), and tell the
  owner.
- Versions before 0.5.1 exist only in the retired Claude artifact's history.
