# Halcyon Drift

A cozy houseboat life-sim for phone and PC. You inherit Grandpa Wren's wrecked houseboat, the Kettle,
at Lantern Harbor on the ocean planet Lumora. You fix her up, fish, grow crops in a greenhouse and on a raft, make
friends, and relight the beacons of the Lantern Routes. Nothing can kill you and nothing is lost for good.

A personal side project by Ardy. Current version: **alpha 0.7.4 "One Kettle"**.

- **Play:** https://procontentagency1.github.io/Halcyon-Drift/ (GitHub Pages, built from `main`), or open `index.html` from this repository.
- **For AI agents and developers: start with `AGENTS.md`.** It gives the reading order.
- **Status, next step and open questions:** `HANDOFF.md`
- **How the code works and the rules for changing it:** `AGENTS.md`
- **What changed in each version:** `CHANGELOG.md`
- **Design (the full game plan and every decision):** `docs/DESIGN.md`

Explore the Kettle from the helm. Tap to walk or use an object, and pinch to zoom.
Open Build to plan extensions and arrange rooms. All links now use the regular
voyage slots. Trial saves remain separate. In Settings, export progress before deleting a voyage.
Export original save retrieves a pre-conversion copy when available.

## Walking Lantern Harbor

Dock at Lantern Harbor and choose **Step ashore**. Tap the promenade, or use A/D or
the arrow keys. F or Space uses the closest action and G uses the secondary action. Return to the
gangway and choose **Board the Kettle**.

## Run it

No build step and no runtime dependencies. Canvas combines procedural scenes and local WebP artwork in `art/`. Web Audio generates sound. Add `?paint=0` to compare procedural scenery. See the [visual plan](docs/visual-overhaul.md) and [optional art workflow](docs/design/asset-pipeline.md). Playing requires no art tools.

- **Quickest:** double-click `index.html`. It runs straight from disk.
- **Local server** (optional): `npm run serve`, then open http://localhost:8080.
- **Host it:** any static host works. This repository is served by GitHub Pages from `main`, folder
  `/ (root)`; `.nojekyll` makes Pages serve the files as they are. Cloudflare Pages and Netlify work the
  same way with no build command.

Progress is saved in the browser (`localStorage`), per device and per site: a save on the phone is
separate from a save on the PC. Use **Menu → Settings → Export save** on one device and **Import save** on
the other to move your progress. Settings keeps up to three voyages (save slots) per browser.

## Controls

| Action | Phone | Keyboard |
|---|---|---|
| Sail | brass lever at the bottom left: push further to go faster | `A` `D` or ← → |
| Main action (Cast, Dock, Feed Pip, Sleep…) | pink life ring | `Space`, `F` or `Enter` |
| Second action in reach | small button above it | `G` |
| Fishing: line up or down; reel | the lever or drag; hold the ring | `W` `S` or ↑ ↓; hold `Space` |
| Explore the boat / return to sailing | Explore / Helm | `E` from the helm or beside the wheel on deck |
| Walk aboard | tap a destination or object | `A` `D` or ← → |
| Change floors or enter a room | tap a ladder or door | ↑ ↓ or `W` `S` for floors, `E` for doors |
| Zoom | pinch or tap + / − | mouse wheel or `+` `−` aboard |
| Wren's chart | the porthole clock, the goal ribbon, or the ring bar (tap its chip first to open it) | `M` |
| Bag | tap the bag and coin display | `B` |
| Logbook, Settings, Recent messages | the Menu chip (top right); tap a message to read it in full | `L`, `Esc` |
| Decorate a supported room | Room → Decorate | `Q` |
| Close a panel | ✕ or swipe it down | `Esc` |
| Tend things, chat with friends | tap them | click them |

Tap or press the action once to open the **Sleep** or **Dock** confirmation. In the garden, each
plot shows its next action and growth progress. Clear moss before watering or harvesting a covered plot.
The ring bar shows the Kettle’s position and estimated sailing times to either side for a few
seconds when you set off or arrive, then just the stop's name. **Settings → Screen layout** sets the
button size, left or right hand, the ring bar (Brief or Always) and a Minimal screen. At the edge of
the home waters, fog turns the Kettle back gently without using fuel.

## Develop

```
npm install                      # dev tools only: Playwright, Prettier, acorn
npx playwright install chromium  # once per machine
npm test                         # every browser test (about 5 minutes)
node tests/run.js life           # only test files whose name contains "life"
npm run test:perf                # canvas calls per frame against a budget
npm run sim:economy               # seeded 84-day economy scenarios
npm run format                   # Prettier on js/
```

Read `AGENTS.md` before changing code. It explains the file layout, the shared scope of the
scripts, the save format and its migrations, the performance rules and the product rules.

## Repository layout

```
index.html     markup, CSS, HUD and panel elements, and the ordered list of scripts
js/            the game, classic scripts loaded in file-name order (see AGENTS.md)
tests/         browser tests (Playwright) and their runner
docs/DESIGN.md the design's index: vision, build plan (details and the decision log in docs/design/)
CHANGELOG.md   every feature, change and fixed bug
AGENTS.md      start here: reading order, how the code works, rules, testing, releasing
HANDOFF.md     where the project stands, what comes next, known issues, decisions
CLAUDE.md      for Claude Code: points to AGENTS.md and loads it with HANDOFF.md
```

## Rules in one breath

Cozy and never stressful. Friendship only, no romance. Grandpa Wren is the player's grandfather.
Creatures, characters and art are original. Phone and PC are equal. Keep the soft pastel look, and keep
it fast with caching rather than by making it plainer. Details in `AGENTS.md`.

## Art tools

Open [Harbor Workshop](lab/harbor.html) to preview seven facades with the game painters and export a draft building record. See [asset placement](docs/design/asset-library.md) for the coordinate system and reuse examples.

### Daylight Visual Lab

[See Lantern Harbor at noon](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1&scenery). On the visual branch use index.html?lab=1. The lab starts with a restored boat and does not write a voyage. Compare the previous preview and new scenery, or open the reference study. Use Layers to inspect the parallax and measure actual frame intervals on your device.

In the [Kettle study](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1), open Layers to compare three repair and expansion states. Select [Night](https://procontentagency1.github.io/Halcyon-Drift/visual/?lab=1&night=1) for lanterns and shooting stars. Tap Clean, then tap anywhere to bring back the controls.
