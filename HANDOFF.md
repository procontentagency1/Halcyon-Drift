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

Lumora, an ocean planet; Lantern Harbor; Grandpa Wren's Kettle; seven dark beacons to relight; no
deadline and no way to fail. Before writing letters, lines or events, read "World and story" and
"People" in `docs/DESIGN.md` (story, secret, every character, seasons), and Wren's opening letter in
the game (`intro` in `js/17-guide.js`).

## Current version

**0.6.0 Friends and Pets**, live on Pages. Every version and every fixed bug is in `CHANGELOG.md`; the
numbers are in the data files (`XPT`, `FR_AT`, `FR_GAIN` in `js/02-data.js`; 0.5.2 data in
`js/03c-surprises-data.js`).

## What comes next

The full plan for each version is in `docs/DESIGN.md` (Lively Harbor, Story steps, Build plan). In short:

| Version | Theme | Main contents |
|---|---|---|
| **0.7 (next)** | Festivals and Beacon Two | Moon Market on full moons, fishing contest on new moons, Flower Festival on day 14, calendar, birthdays, 10-heart scenes and keepsakes, Beacon Two, the first Lantern Festival at the end of Stillwater |
| 0.8 | Garden and Fernwick | Crops for every season (Nell's seeds), raft growth, expanded irrigation, Farming skill and specializations, processing; the economy simulator |
| 0.9 | Ranch and Beacon Three | Puffhens, Milk snails, Fluffrays, coops and barns on the raft |
| 1.0 | Floating homestead and Coralcourt | The Kettle's third floor, free raft layout, Glasshouse, exterior customising |

**Notes from 0.5.2 and 0.5.3 for the next session** (what shipped is in `CHANGELOG.md`):

- **Saved fields added in 0.5.2:** weather `S.wx`, the daily surprise `S.ev`, Penny's letters `S.mail`
  (delivery order, four unique Wren letters). Save transfer uses an `HD1:` code from Menu → Export save
  / Import save and runs the normal migrations. `?debug=1` shows the playtest tools in the Menu.
- **Watch in playtests:** whether players find the bed, ladder and workshop door on a phone in the new
  interior (0.5.3); the garden's next-action hints; tap-to-confirm Sleep and Dock.
- **Last full run:** 283 checks across 14 suites (0.5.3). Rain at the harbor is the tightest
  performance budget (about 2,313 of 2,400 canvas calls per frame); fog at sea about 1,615 of 2,200;
  the cabin interior about 58. Save transfer was also checked by hand with the Clipboard API between
  two separate HTTP origins, using a simulated save (not the owner's real one).

**0.6.0 release:** this release includes companions, the Garden interface and the early income loop. Mira's adoption and boarding share the
same capacity with the harbor cat, Rusty's puppy, and the rescued turtle. Two places are available
at first, with one more from Tobi's Pet Corner. Pip has his own place and follows only on request.
Ondo's ship trades in the Shallows on moon-cycle days 3 and 6. Kiki and Bas have a buoy run,
a blue-fish challenge and a hidden sticker. Marisol, Tobi and Pell have six- and eight-heart scenes.

**Economy tuning to watch on a phone:** Bubble radish seed is 15 TM, produce sells for 32 TM, and one crop
takes four watering days without fertilizer. After a sale Tobi can fit the roof coil for 320 TM and
two driftwood before the friendship discount. The basic adoption donation is 250 TM after the
galley repair. Confirm how these goals fit around reinvestment, hull repairs and fuel on a phone.

The final full run passed 340 checks across 17 suites. The dedicated performance run passed all
11 checks. Rain at the harbor measured 2,311 of 2,400
canvas calls per frame, and Ondo at sea with three pets measured 2,073 of 2,200. The mobile portrait
and landscape garden shots and the cabin with three pets were reviewed. Physical-phone feedback
on controls and the pace of saving and adoption is still welcome.

**Exploration plan.** In 0.6, Auntie Ondo is a changing stop within the existing waters. For 0.7,
plan a short crossing toward Beacon Two with one optional tidal cave and a Tidal engine
full-throttle prototype. Keep the cave optional for story progress and check on a phone that the
landmark, dock, and safe high-tide alternative are easy to understand. Tune travel time, fuel use,
tide timing and controls in playtest, then apply the approach to Fernwick in 0.8. The full proposal
and playtest questions are in `docs/DESIGN.md` under Exploration and repeat visits and Sailing speed.

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back; new art goes through the sprite cache; events
and letters work in every season. Play each version yourself before calling it fun.

## Open questions for the owner

None right now. The decisions of 8 December 2026 (including how unread letters accumulate, and the
owner's decision to retire the Claude artifacts) are in the Decision log at the end of `docs/DESIGN.md`.
The owner can overturn any of them: if they do, update `docs/DESIGN.md` and this file. New questions go
here, each with the version it blocks.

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
