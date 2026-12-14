# Interface

How the game's screens look and work on phone and PC: the HUD, panels, toasts, the menu and settings.
The look itself was decided on 8 December 2026 ("the Kettle and Wren's logbook", `docs/DESIGN.md`,
Art direction); this file holds the specs that build it.

## 0.6.3.1 spec: a quieter screen (approved by the owner on 10 December 2026; built the same day)

The owner looked at 0.6.3 sideways on a phone and found the play screen far too full: a three-line
message over the top, the meters under it, a three-column ring bar on the Cast button, a big helm.
The owner asked for an audit, chose from a phone mock-up (a private Claude canvas, not in this
repository) and asked for the settings in the same release. It changes the 0.6.2 HUD below; where they
differ, this section wins.

**Rule:** show only what changes or can be used now.

1. **Meters at the very top.** A thin strip (24 px) at the top centre that never moves. A low meter
   turns pink and shows its word in its own cell ("Fuel low", "Energy low", "Hull worn"); a hidden
   live region still reads it out.
2. **One line under the meters:** the goal ribbon, or the newest message in its place on every screen.
   Messages never stack: only the newest shows, clamped to one line sideways and two upright, with a ›
   when cut and a longer stay (4.6 s instead of 3.4 s). A tap opens **Recent messages** (the last 30 of
   the session, not saved; also a button in the Menu sheet).
3. **Menu:** option C of three (text, a small helm, or both), a glass chip with the wheel and the
   word "Menu", 34 px tall with a 44 px tap area. The porthole clock is 56 px upright and 52 sideways.
4. **Ring bar:** one 28 px line centred under the goal (left stop and time, the current stop, right
   stop and time; short names on narrow phones). It shows in full for 4 seconds when the Kettle starts
   sailing or reaches a new stop, then shrinks to a chip with the current stop's name (the owner's
   idea, "muncul sebentar lalu minimized"). A tap on the chip opens the full bar for 6 seconds; a tap on
   the full bar opens Wren's chart. It never sits in the action column.
5. **Bottom row:** the lever on one side, Bag, Cabin, Cast and Dock on the other (Bag above Cabin since 0.6.3.2). Sizes upright:
   Dock 84, buttons 50, lever 136 by 60; sideways: Dock 76, buttons 46, lever 150 by 52.
6. **Settings → Screen layout** (device settings in `SETS`, like Text size): Button size (Small 0.85,
   Normal 1, Large 1.18, scaling every HUD size through `--hs`), Hand (Left mirrors the bottom row),
   Ring bar (Brief or Always), Minimal screen (after 6 s without input, not sailing and no message, the
   Menu, goal, ring bar, Cabin, Cast and the clock's caption fade out and cannot be hit, the lever and
   Bag dim to 30 %; the clock, the meters and Dock stay; any touch or key wakes them). Free dragging of
   each button was left for later, if the presets are not enough.
7. "Turn your phone sideways" shows once per device, for 9 seconds.

**Tests:** `tests/18-interface` (the top line, Menu chip, sizes, messages and Recent messages),
`tests/21-ring-sea` (the one-line bar fits at 390×844, 360×640 with large text and 844×390, its tap
area, the chip and the roof), and the new `tests/22-hud-layout` (Screen layout through the Settings
sheet, a reload, Minimal screen and the one-time hint).

## 0.6.2 spec: the Interface (look approved by the owner on 10 December 2026; built the same day)

The phone mock-up is a private Claude canvas (not in this repository). The owner reviewed it in
several rounds on 10 December 2026 and chose the layout below ("symmetric pairs"), the 60-30-10
colours, coloured meter icons, the sailing lever and the 0.6.1 placement of Cast and Cabin.

**Size:** one big system (the interface look) and six other items: playtest fixes, paper toasts,
the settings menu, save slots, "Buy what's missing", forgiving fishing with Relaxed fishing.
**Content targets:** none for 0.6.2 (`docs/design/depth.md` has no 0.6.2 row).

### 1. The HUD: symmetric pairs

Ideas taken from Apple's design rules: the interface defers to the world; one margin on every edge
(16 px upright, 12 px sideways); few shapes (circles, capsules, paper); few type sizes. Text stays
high-contrast and every control stays at least 44 px.

**Three levels, so nothing competes:**

1. **Loudest:** only the main action, Dock (the one pink life ring).
2. **Second:** the porthole clock and the helm (twin brass circles) and the ★ goal (cream paper).
3. **Quiet:** the meters, the sailing lever, Bag, Cast and Cabin, all in thin dark night glass with
   white text.

**Colours, 60-30-10:** 60% night glass violet (every control's background); 30% brass and cream,
treated as one material (porthole, helm, lever knob, coins, goal ribbon, toasts; one brass gradient
for all of them); 10% pink, the only accent (Dock, the goal's pin, a switch that is on). The meter
icons and bars keep their own colours (green energy, orange fuel, cream hull with its red stripe),
because colour makes them quick to read (owner, 10 December 2026).

| Element | Today | 0.6.2 |
|---|---|---|
| Clock | A chip "Spring 1 · 5:00 PM · Waxing gibbous" | **Porthole clock** at the top left: a brass-rimmed round window (72 px upright, 64 px sideways) whose glass shows the sky's colour for the hour; inside, small moon-phase and weather icons and the time. The day and season sit under it as a caption ("Spring 1"). Tapping it opens the Map |
| Menu | A ☰ button | **The helm,** the porthole's twin at the top right: a brass ship's wheel, caption "Menu". It opens the helm sheet (4) |
| ★ goal | A gold-bordered chip | **A paper ribbon** in the top centre, on the axis of symmetry, with a pink pin; tap opens the Map |
| Meters | Energy, Fuel, Hull with words | **One glass capsule** under the ribbon: three equal columns, each a coloured icon (a lightning bolt, a fuel drop, a little boat) and a bar. When one runs low its bar turns pink-coral, blinks softly (still with Reduce motion on) and a small word appears under the capsule ("Fuel low"). Screen readers get the words and numbers |
| Map, Bag, Log | Text buttons | **Map** goes (the porthole and the ★ open it; `M` still works). **Log** moves into the helm sheet (`L` still works). **Bag** stays its own button: a glass circle above the sailing lever, coins beside it in brass |
| Arrows | Two round buttons | **The sailing lever** (5) in a glass capsule at the bottom left |
| Big action button | Pink circle, 94 px | **Life ring,** 88 px upright and 80 px sideways: pink and cream segments, the label on a cream centre; the gold "hot" state while fishing stays |
| Other actions | A pink pill and Cabin or Decorate as text buttons | **Glass capsules** placed as in 0.6.1: the second action (Cast) above Dock, centred on it; Cabin (or Decorate) left of Dock, level with its centre. Bag and Cast share one line, the lever, Cabin and Dock another |
| Track name | A chip | Unchanged; still hidden on short screens |

All drawn in CSS and inline SVG in `index.html` and `js/14-hud.js`: no image files, no new fonts, no
canvas cost. The porthole's sky colour and moon icon change only when the hour or phase changes, not
every frame.

### 2. Paper toasts

Toasts become a slip of cream paper with a torn edge, sliding in (a fade with Reduce motion on). Mail
toasts carry a small gull. **They never cover the meters or the Kettle:**

- **Upright:** a small slip (about 288 px wide, 13 px text) over the open water in the middle.
- **Sideways and on PC:** the message takes the goal ribbon's place for about three seconds, then the
  goal comes back. One place for words, so the boat is never covered. Messages that arrive together
  wait their turn.

This fixes the two known issues (a toast hid the Hull meter at 844×390; toasts sat on the top-left
chips when upright).

### 3. Panels: paper and night glass, as sheets

- **Two families:** *logbook paper* (cream, dark brown ink) for records: the Log, letters, the chart
  (Map), the day summary, Wren's notes and dialogue scenes. *Night glass* (violet, a thin rope
  border) for trades and menus: the harbor, shops, the galley stove, the workbench, the garden, the
  Bag, the helm and Settings.
- **On phones, panels are bottom sheets:** they rise from the bottom with a small grab handle and close
  with a swipe down, the ✕ button or Escape. On PC they stay centred windows.
- `panel(title, html, onClose)` gains an optional `kind` (`'paper'` or the default glass); each open
  function passes its kind. Inside paper panels the colours of `.btn`, `.sub`, `.row` borders and the
  hearts are re-tuned so text keeps at least 4.5:1 contrast.
- **The Log's tabs become an icon bar** at the bottom of the sheet, in reach of the thumb: Goals,
  Kettle, Friends, Fish and More (Skills, Letters, Pets, How to play). On PC the same five as a row.
- **The Log's Goals tab is calmer:** the pinned goal on top, then "Next up" with the next four goals
  and "Today" with the day's request; the rest behind **Show all goals**. Rewards are small labels
  on the right.
- **The galley stove and the workbench** show one button per row, grouped "Ready to cook" first, then
  "Missing something" (9).
- Panels unfold (a short rise and fade); off with Reduce motion. Sound: a soft wooden tap on
  buttons and a page turn when a paper panel opens (`AU.sfx`, generated like the others).

### 4. The helm sheet

Tapping the helm opens a small glass sheet, like a phone's control centre: three large tiles
(**Logbook**, **Map**, **Settings**) and four round quick switches (**Sound**, **Reduce motion**,
**Relaxed fishing**, **Save now**), with a line "Voyage 1 · saved a moment ago". A switch that is on is
pink.

### 5. The sailing lever

A brass knob in a glass track replaces the two arrow buttons (owner's idea, 10 December 2026):

- Drag the knob left or right to sail; the further it goes, the faster the Kettle sails, so docking
  can be slow and crossings quick. A gold wake line runs from the centre to the knob while sailing.
- Let go and the knob glides back to the centre; the Kettle slows down gently as today.
- A tap on either end of the track sails slowly that way (for players who would rather tap).
- Keyboard: ← → and A/D as today. For screen readers it is a slider.
- Touch must not scroll or zoom the page while dragging (checked on a real phone size in tests).
- Code: the lever writes an analog value into the input state (`I.l`/`I.r` gain a strength from 0
  to 1) that `update(dt)` uses for the boat's target speed.

### 6. Settings

Settings (a night glass sheet, opened from the helm) holds **Voyages** (save slots), **Sound** (Music, Sea, Effects as
today), **Comfort** (Reduce motion, Relaxed fishing, Text size), **More** (Export save, Import save,
Full screen, Show tips again, How to play, Playtest tools with `?debug=1`), the version line.

- **Text size:** Normal, Large (×1.15), Larger (×1.3). Scales the HUD text, panels, toasts and the
  speech bubbles drawn on the canvas. Panels keep fitting a 360×640 phone at Larger (tested).
- **Relaxed fishing:** see 8.
- **Where settings live:** device-wide in `localStorage['halcyon-drift-settings']`, which already holds
  `calm`; it gains `text` (1, 1.15, 1.3) and `relaxed` (0 or 1). Sound stays in its own key. Settings
  are not part of a save or an export code.

### 7. Save slots ("Voyages")

- **Three voyages** per browser. Voyage 1 is the existing key `halcyon-drift-alpha-1`, so every
  current save simply becomes Voyage 1 with nothing to migrate; Voyages 2 and 3 use
  `halcyon-drift-alpha-1:2` and `:3`. The chosen voyage is `localStorage['halcyon-drift-voyage']`.
- Each voyage shows its season and day, coins and how far the Kettle is restored, read from the
  stored save when Settings open. Buttons: **Load** (saves the current voyage, switches, reloads),
  **New voyage** on an empty slot (asks first, then starts the opening there), **Delete** behind a
  confirmation (replaces "Reset save").
- Export and Import act on the voyage being played. The `importId` check works per voyage.
- `KEY` stops being a constant: `save()`, `load()` and import use the chosen voyage's key.

### 8. Fishing that forgives (decided 10 December 2026, `docs/design/sea.md`, Fishing)

- **Common fish** are those worth under 75 coins: Glassfin, Puffcod, Ribbon minnow, Mossback, Lantern
  eel, Coral wrasse, Prism smelt (7 of 13). Marked in `FISH` with `easy: 1`, so a new fish is a data
  entry.
- For common fish: the hook window goes from 0.95 s to 1.6 s, and the line **does not snap**: tension
  stops just short of breaking (it still glows red, and reeling stalls until you ease off).
- Rare fish (Sunsnapper, Velvet ray, Moonscale bream, Glass jelly, Starback tuna) and Ama's Daughter
  keep today's challenge.
- **Losing a fish costs nothing:** glow bait is used when a fish is landed, not when it is hooked.
- **Relaxed fishing** (switch in the helm sheet and in Settings, off by default): every fish is treated as common, including rare
  ones, and a fish that runs pulls away at half speed. Whether Ama's Daughter is included is
  question 4 below.
- A one-time tip after the third lost fish points to Relaxed fishing at the helm.

### 9. "Buy what's missing" (`docs/design/harbor.md`, Shops and convenience)

- On the galley stove, the workbench, Tobi's upgrades and the restoration jobs: when a recipe or
  upgrade lacks only things a shop sells, its row shows one gold button **Buy · N** (the coins) in
  place of the greyed-out Cook; it buys exactly the missing amount and the button turns into Cook,
  Craft or the upgrade. **One button per row**, and rows are grouped "Ready to cook" first, then
  "Missing something".
- It works only while docked at Lantern Harbor (where Marisol's and Tobi's are). At sea the button is
  replaced by a line "Kelp is sold at Marisol's", so it never feels like a cheat.
- Today the shops sell only rice balls, tea, glow bait and seeds, so the button would rarely appear.
  **Proposal:** Marisol sells basic materials at a fallback price of about three times their sell
  price: kelp 9, driftwood 12, scrap metal 30 coins; sea glass stays a find (question 2). This is the
  start of 0.7.1's "Marisol as the one stop for basics", and the economy simulator in 0.7.1 tunes it.

### 10. Fixes from the owner's phone playtest

Reserved for what the owner finds when playing 0.6.0 and 0.6.1 on a phone (question 1). Until then,
the two known toast issues are fixed by 2, and the "Watch in playtests" items in `HANDOFF.md` (bed,
ladder and workshop door easy to find; garden hints; tap-to-confirm Sleep and Dock; pets faint in the
cabin) are checked in phone screenshots.

### Phone and PC

Every new control works by tap and keyboard: the porthole and ribbon open the Map (`M` as today);
the helm opens with `Esc` when no panel is open; the lever follows ← → and A/D; settings are
buttons and sliders reachable with Tab; the Log's icon bar responds to arrow keys. Checked at 390×844,
844×390, 360×640 and 1280×720, with the guide card, a second action button and a toast on screen at
the same time.

### Saved fields and migration

No new field in `S`. New `localStorage` keys: `halcyon-drift-voyage`, and `text` and `relaxed` inside
`halcyon-drift-settings`. Old saves load as Voyage 1 unchanged; `tests/02-save-migration` gains a case
for that. `FISH` entries gain `easy`.

### Music and sound

No new place or creature, so no new song. New effects: a wooden tap for buttons and a page turn for
paper panels, generated in `js/18-sound.js`; the owner judges them by ear.

### Tutorial

Tips (`tips()` in `js/17-guide.js`): the Relaxed fishing tip above; a one-time tip the first time the
Settings open with an empty voyage ("You can keep up to three voyages").

### Visible change

The whole HUD, the toasts and every panel. Before and after screenshots on a phone (upright and
sideways) and on PC, using a reusable script added under `tests/tools/` (`AGENTS.md`, Working efficiently).

### Tests

- New `tests/18-interface.test.js`: the porthole shows time, day, season and moon; a toast never
  overlaps the meters, the ★ or the action buttons at the four sizes above (sideways it takes the
  ribbon's place and gives it back); no two HUD controls overlap, and each keeps its size; Log,
  letters, Map and day summary open as paper, shops, helm and Settings as glass; sheets close with a
  swipe down, ✕ and Escape; the sailing lever sails left and right by drag, tap and keyboard, faster
  the further it is pushed, and springs back on release; every control is at least 44 px; Text size Larger still fits panels on 360×640; Reduce motion turns off the unfold.
- New `tests/19-voyages-and-settings.test.js`: an old save becomes Voyage 1; new, load, switch and
  delete voyages; export and import stay inside the current voyage; settings survive a reload.
- Fishing (in the same file or `04-older-systems`): a common fish never snaps and has the longer
  window; a rare fish still can snap; a lost fish keeps its bait; Relaxed fishing makes a rare fish
  forgiving.
- "Buy what's missing" (in `15-farm-economy`): buys exactly the missing amount, only when docked,
  refuses when coins are short.
- Performance: the HUD is HTML, so canvas calls should not change; `npm run test:perf` confirms it.

### Parts (internal checkpoints, tests green before the next)

- **A. HUD:** porthole clock and helm, goal ribbon, meter capsule, Bag and coins, Dock and the
  glass action capsules, the sailing lever; paper toasts and the sideways message slot.
- **B. Panels:** paper and glass families, bottom sheets on phones, the helm sheet, the Log's icon
  bar and calmer Goals, unfold, the two new sounds.
- **C. Settings and voyages:** the Settings sheet, Text size, three save slots.
- **D. Fishing and buying:** forgiving common fish, bait kept, Relaxed fishing, "Buy what's missing"
  with Marisol's fallback prices.
- **E. Playtest fixes** from the owner, then the full suite, screenshots, and the release.

### Questions for the owner (answered 10 December 2026)

1. **Playtest:** the owner chose to build 0.6.2 first and play 0.6.1 and 0.6.2 together ("Bangun 0.6.2
   dulu, nanti playtest sekaligus"). Fixes from that playtest go into the next version unless they
   block play.
2. **Marisol's fallback prices:** built with the recommended kelp 9, driftwood 12, scrap metal 30; sea
   glass is not sold. The owner can change them after playing; 0.7.1's economy simulator tunes them.
3. **Three voyages:** built with three.
4. **Ama's Daughter with Relaxed fishing:** stays a challenge (recommended default).

Questions 2 to 4 used the recommended defaults while the owner was away; the owner may overturn any.

## Painted visuals · 14 December 2026

Keep navigation and contextual actions visible on short screens. Reuse the brass rims and navy controls in the shared HUD. See [art direction](art-direction.md).
