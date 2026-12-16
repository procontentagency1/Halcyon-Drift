# Handoff: Halcyon Drift

**Last updated: 15 December 2026** (0.7.4 One Kettle released. Next, painted visuals before 0.7.5).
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

## Visual work · read first

Use [the cross-agent workflow](docs/visual-continuity.md). Push tested
checkpoints only to `visual-overhaul`. Preserve `main`. Ardy has already
approved the staged visual roadmap. Resume an explicitly requested stage
without repeating the general planning interview below. Keep the R5 review
and R9 acceptance gates. Check [current work](#what-comes-next) before coding.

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
  a phone. Remaining midway playtests cover 0.7.6 (the first quiet town on the ring), 0.8 (cave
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
- **Git and releases.** The 13 December 2026 general release approval
  excludes this visual branch. Only push visual work to `visual-overhaul`. Verify Pages after pushing. A push to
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

**0.7.4 One Kettle**, released on 14 December 2026 on GitHub Pages. Every version and every fixed bug is in `CHANGELOG.md`; the
numbers are in the data files (`XPT`, `FR_AT`, `FR_GAIN` in `js/02-data.js`; 0.5.2 data in
`js/03c-surprises-data.js`; 0.6 routines and scenes in `js/03b-life-data.js`).

## What comes next

**16 December 2026 · R8 integrated study, R9 awaiting Ardy.** Stop before
P2.3C. Show the [review](docs/design/visual-qa.md#r9-candidate-review),
including [greenhouse and Wren scale](docs/design/architecture-kit.md#r8-integration-and-scale-audit).
Follow [voyage checks](docs/rendering.md#r8-voyage-check) to reproduce.
R7 control is 221a87e. Default game and saves retain released behavior.
Keep Wren locked in Build, revisit lamp rebuild cost before integration
into the default renderer and verify Android. No deployment before F.

**15 December 2026 · Planning update.** Ardy approved [P7.5 items and resources](docs/design/item-art.md)
between P7 and P8. Prepare furniture mounts in R7 and hand anchors in P7.
P11 owns interface layout. No new mechanics or art implementation in this update.
R5 drawing control was `7243270`.

**15 December 2026 · R5 master window candidate (historical).** Compare
against remote R4 `8a567f1`. See [the review](docs/design/technical-art.md#r5-master-window-review).
Run `node tests/tools/wren-fit.js` for matched phone and desktop captures.
Keep 128 diagnostic. Preserve
[vessel ownership](docs/design/architecture-kit.md#configurable-vessel-ownership)
and the covered-room probe. No Build, save, HUD or playable changes.
No deployment before F.

**14 December 2026 · P2.3R0 documentation updated on visual-overhaul.**
Ardy selected the 1674×940 cel-shaded harbor. Read the [reference guide](docs/design/art-direction.md#p23-reference-guide)
and [roadmap](docs/visual-overhaul.md#p23-coastal-architecture). These supersede
the dated work below. The built-in lab concept is older.

A0 (17bba29), A1 (30c6f17) and A (7616058) are historical comparisons.
A0 compared one small window. Its Canvas result does not settle production.
The uncommitted B experiments included procedural facades and whole painted
bedroom and facade plates. Ardy flagged proportions, flat interiors, inconsistent
lighting and limited customization. Preserve these trials separately as evidence.
Do not publish them or assume they exist in a fresh checkout. The latest
committed game baseline is 7616058. Production remains 0.7.4 on main.

**15 December 2026 · R1 proportion study on visual-overhaul.** Ardy wants
the agent to do the editing. Show actual images directly in chat. Treat
Studio Wren and W1 as optional tools. No editor expansion or configuration
handoff is needed. The old HTML preview appeared empty on his phone.
Script-disabled Chromium reproduced it. Use the downloadable fallback
from `node tests/tools/wren-cabin.js` and always include PNG evidence.

**Historical R1 handoff.** Read [the current roadmap](docs/visual-overhaul.md#p23-coastal-architecture)
and [R1 findings](docs/design/architecture-kit.md). Follow the [R2 procedure](docs/design/technical-art.md#r2-starting-procedure). Commit and test each of R2–R4 separately on
the Wren elevation, then show R5 in context. Compare player clearance and
the actual ship silhouette before choosing a width. The 160-unit study is
a diagnostic only. No grid, camera, save or movement change approved.
The playable branch still uses the 7616058 rooms. Keep the HUD and other
rooms untouched. Pause for review at R5. Require explicit R9 acceptance before P2.3C. Reserve isolated preview for P2.3F. Defer broken leaf contours and dense layers until the main foundation is in place.

Previous evidence includes the [inventory](docs/design/raster-audit.md),
[method comparison](docs/design/wren-results.md), [E refinement](docs/design/wren-refinement.md)
and [optional editor](docs/design/wren-editor.md). Physical Android tests
and in-game integration remain open.

**New conversation starter**

> Bismillah. Resume Halcyon Drift from the latest visual-overhaul on
> https://github.com/procontentagency1/Halcyon-Drift. Speak Indonesian.
> Read docs/visual-continuity.md and start the next agreed checkpoint.
> Test and push completed checkpoints to visual-overhaul only.
> Read AGENTS.md, HANDOFF.md and the current roadmap. Use the cel-shaded
> harbor for composition and the close-up for warm colors and shapes.
> Prioritize the actual art and matched screenshots. No editor prerequisite.

**0.7.5 Festivals and year-one writing.** Review the festival checkpoint below and adapt it
to the released Kettle. Do not replace the current game with the checkpoint.

**0.7.4 One Kettle.** Ardy approved release on 14 December. All URLs use normal voyage keys.
Preview balances stay separate. Settings can export the original four-pot save after conversion.
Test 29 plays the public opening. Test 36 converts historical saves in the release build.
Test files 00–36 passed 856 checks, plus 10 in file 37 run separately. All 36 economy scenarios passed.
Historical fixtures use a browser-only route in tests/helpers.js. No public downgrade flag.
Harbor rendering improved, but 60 fps on a physical mid-range phone remains unconfirmed.
See [the spec](docs/design/building.md#074-one-kettle-spec) and CHANGELOG.md for details.

The labs (standalone pages in `lab/`, not linked from the game, live on Pages):
- `lab/motion.html` (`lab/NOTES.md`): the character's walk, ladders, doors and actions. The owner is
  happy with it for now.
- `lab/kettle.html` (`lab/KETTLE-NOTES.md`): three rounds; the owner likes the design and mechanics.
- `lab/raft.html` (`lab/RAFT-NOTES.md`): round two is on `main` (`b472038`); the owner's phone
  impressions are still to come. Round one looked odd, with a far too big Puffhen. Round two follows the raft as settled on 12 December (`docs/design/homestead.md`,
  The raft): the deck as in the lab, animals to scale, houses for one then two animals, the goat, sea
  snail and rabbit, one waterline place and one wide underwater pen per section. The design of all
  three layers is settled. Those layers are planned for 0.9 and 0.10.

The greenhouse is the first garden. Tobi offers the moored field from day 12.
The travelling farm and ranch remain future work.

The festival checkpoint (now 0.7.5) is `7142904` on `work/0.7.3-festivals`. Adapt its venue data, Night Stall
access, scene staging and test fixtures to the new promenade before continuing the feature work.
Use the shared place IDs in `js/03f-shore-data.js` and keep the festival runtime separate from
the promenade release. Use `square` at the east end for Flower Festival, the harbor lanterns
and Sharing Moon, and `stall` for Moon Market by the Night Stall. Keep the supper and market
actions distinct on overlapping evenings. Check host positions, touch and keyboard prompts, and
the 0.7.2 shore save migration when porting the checkpoint's tests.

Use the [Build plan](docs/DESIGN.md#build-plan) for release order. The
[pre-cleanup handoff](https://github.com/procontentagency1/Halcyon-Drift/blob/v0.7.4/HANDOFF.md#what-comes-next) preserves previous release
notes, phone measurements and early economy assumptions. Current simulations cover 36 scenarios.

**Playtest priorities.** Check harbor frame pacing, navigation in fog, short screens,
left-handed controls, the greenhouse opening and the two-night wick upgrade.

- **Before 0.7.5** (lines and heart scenes): write a character sheet (`docs/WRITING.md`) for each of the
  seven people already in the game (Marisol, Tobi, Pell, Mira, Kiki, Bas, Ondo), consistent with the
  story's conflicts in Vision to 1.0, and show the owner a sample.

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
December 2026 (Decision log in `docs/design/decisions.md`). Offline installation is deferred.
Settings and three voyage slots shipped in 0.6.2. Cave floors 11–20 are planned for 0.10.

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

### Painted branch checkpoint · 14 December 2026

The visual-overhaul branch holds the first playable painted pass and lab/harbor.html. V0 through V7 have working examples. V8 remains open for performance, the route and device acceptance. The targeted suites covered 436 distinct checks including the workshop. Median of three phone-stress medians rose from 83.4 to 100 ms at fixed quality. Investigate before publishing. Leave main and the festival checkpoint unchanged.

The next checkpoint covers the six current SEA_STOPS with one shared headlands atlas. The harbor, ring, workshop and painted tests passed (74 checks) and 40-coasts passed (19 checks). See docs/design/asset-library.md for the placement recipe and docs/rendering.md for measurements. V8 remains open.

### Verification · 14 December 2026

The route pass is on visual-overhaul at 41e70ab. All 25 canvas budget checks passed on that version. The cloud bank experiment used extra memory without improving fixed medians and was discarded. The follow-up timings are in docs/rendering.md. The branch remains a preview. Keep the Android crossing, cold start, memory, complete regression suite and owner visual review open before a release. The six screenshots in tests/out are local artifacts. Regenerate them with node tests/tools/coasts.js.

### P0 · 14 December 2026

The visual branch adds ?lab=1. It uses a fresh in-memory scene with the game renderer, skips voyage loading and keeps saving disabled. Original is the previous painted pass. Reference is a generated composition study, with a local file option. See docs/visual-overhaul.md for the new P milestones.

### P1 · 14 December 2026

Use ?lab=1&scenery for the distance alone. The clear daytime sailing renderer fades back to the previous coast 430–730 units from Lantern Harbor and towards dusk. The four independently moving groups cover the first six depth roles. Tests 00, 34 and 38 through 41 passed (100 checks) plus 25 performance checks. See docs/rendering.md for the stress regression. Inspect Android frame time, portrait and the transition band before broadening the rollout. P2 is the illustrated Kettle. The harbor facades and water still use the earlier art.

### P2 · 14 December 2026

The illustrated exterior now follows room purpose, includes an unrepaired galley and uses fixed hull ends with repeatable port inserts. The lab offers three states through Layers plus a Night switch. At rest the sky drifts independently of sailing. Both lab and game run bird and shooting-star motion. Use tests/42-kettle-art.test.js for aspect ratios, room swaps and idle cache reuse. Check the preview on a real handset before release. Static paintings should remain muted and broad. Preserve crop ratios and fill the rest with code-drawn structure. P3 is still open.

### P2.2A · 14 December 2026

Captured P2 at the three V0 sizes in the lab and voyage. Layers now offers a closer
landscape study (44% width at 1280×720, capped for headroom) and guides for the bay,
door transition and nominal character height. Portrait and expanded framing stay fixed.
The painted galley door sits to the right of the actual entrance. Align the pilot to
the existing local center +25. Tests 41 and 43 passed.

### P2.2B · 14 December 2026

The galley is the first modular facade. Layers → Galley compares Previous P2, coral
and sage. Tests 00, 28, 32–35, 38 and 41–43 passed (179 checks). Compared the lab
and voyage at all three V0 sizes. Test 43 also checks the cached hull pixel by pixel
and visits the locked and repaired galley. No website deployment at this checkpoint.
Next, review the pilot on a phone and reuse the frame and door on a second room.

### Galley finish · 14 December 2026

Compared the P2.2B galley with identical framing. Seeded scuffs, inset brass, copper
pans and cast shadows are static boat-cache details. Tests 42 and 43 passed (18 checks).

### P2.2C · upper pair · 14 December 2026

The cabin and galley now share the frame, door, lamp and wash. Compare 956c9b6 to
the upper pair at fixed zoom. A small cached moon and local daylight tint bring
the harbor closer to the coastal study. Tests 00, 34, 38 and 41–43 passed (96 checks).
Continue with the greenhouse and workshop, then the remaining above-water types and
hull trim. Check the expanded layout and roof variants before D. The current lab
comparison switches room art only. Phone hardware review and deployment remain open.

### P2.2C · lower rooms and hull · 14 December 2026

The seven above-water types now share the same coastal frame. Build still owns
placement, repair and access. The lab garden selector changes fixture data only.
Inspect the 9, 13 and 17-port hulls and six planting positions with test 43.
The room swap comparison allows sub-unit mean channel variation on translated
gradients. Fixed-position changes are checked pixel for pixel. Tests 00, 28,
32–35, 38 and 41–43 passed (181 checks). Inspected three matched viewport sizes,
repair, nighttime and expanded views. Before publishing /visual/, complete D
including the full suite, voyage checks and verification of the deployed build.

### P2.2D · 14 December 2026

Published the isolated preview under /visual/ in 70405d7. The complete suite passed
929 checks. Verified lab controls, no lab writes, distinct voyage storage, reload
and sailing in rain on GitHub Pages. The 844 × 390 close view exposed clipping
above the main near-layer crop. Include the full top in the optional lab view.
Production remains 0.7.4. Physical Android testing, including the three-minute
crossing and memory profile, remains open. The subsequent P2.3 decision above revises the order.

### P2.3 preparation · 14 December 2026

The P2.2D renderer is unchanged at dd45abb relative to 5c38146. Captured nine
voyage and six clean lab views locally, DPR 1. The built-in reference is older.
Reattach the leafy harbor in a new chat. Vex exported its upstream hand-drawn
sample outside the project. This does not assess a game asset. Recreate evidence
with the [verification guide](docs/rendering.md#p23-verification) as needed.
Keep Android timing, memory, cold start and crossing checks open.
