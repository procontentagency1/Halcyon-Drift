# Changelog

Every change that a player could notice goes here: new features, changes, and fixed bugs.
Newest first. Write the entry in the same commit as the change, under **Unreleased**; when a version is
released, rename that heading to the version and date (see `AGENTS.md`, Versions, branches and
releasing). Bugs that are still open live in `HANDOFF.md`
(Known issues); when one is fixed, move it here under **Fixed** and add a regression test.

Each fixed bug says what the player saw, the cause, and the fix, so the same mistake is not made twice.
`AGENTS.md` (Lessons from past bugs) keeps the general lessons.

## Unreleased

- Wren lab R8 · Try the new cabin inside and outside on a local voyage, including Build previews. The normal game keeps the existing art.

- Wren lab R7 · Try the furnished cutaway in a disposable voyage and compare it through the glass. Released rooms unchanged.

- Wren lab R6 · Align the glass door with the traveler and compare a roof with a covered bay. Playable rooms unchanged.

- Wren lab R5 · Improve bedding, shelf and lamp readability at helm scale. Playable rooms unchanged.

- Wren lab R4 · Separate Wren light layers, ship services and adaptive roof placement. Playable rooms unchanged.

- Wren lab R3 · Reuse directional oak across the Wren facade. Playable rooms unchanged.

- Wren lab R2 · Share contours and refine the roof and vines. Playable rooms unchanged.

- Align the Wren roadmap and handoff with the foundation plan, style revisions and later foliage work.
- Document how to resume the Wren visual study across tools and reproduce the R1 controls.
- Show the full Wren proportion study in the lab and provide script-free first frames in offline bundles.
- Add direct Wren component editing and portable layout files to the standalone lab.
- Add a draggable Wren comparison and portable material settings to the lab.
- Refine the standalone Wren study with a fifth native Canvas treatment.
- Compare four Wren window treatments in a standalone lab.
- Record the R0 raster inventory and clean control without changing play.
- Keep the chimney and flag visible above the normal crop in Visual Lab’s closer landscape view.
- The six greenhouse beds now show through the glass. Look for brass workshop gears, new room signs and matching timber on the extensions. The striped hull gains four round ports with each extension.
- Wren’s cabin now shares the galley frame, with an arched window and a clock gable. Try a sea-green door under Layers. A pale daytime moon follows the lunar phase over turquoise water at Lantern Harbor.
- The galley has hanging copper pans, weathered wood, reflected window light and deeper eaves.
- The galley now has a timber door, copper pans and a striped canopy. Compare coral, sage and the previous facade in Visual Lab → Layers → Galley.
- Inspect floor and entrance alignment with the optional closer landscape view in Visual Lab → Layers.
- Restore the Kettle with painted rooms, a curved hull and a vine-covered roof. Each room keeps its facade when moved. Try the damaged galley, expanded hold and night crossing in the Visual Lab.
- Wind moves the clouds while the boat is still. Gulls and shooting stars now visit the lab too.
- Sail past a new painted sky, mountain ridges and hillside village in clear daylight at Lantern Harbor. Toggle Scenery to inspect the distance in the Visual Lab.

- Open the daylight Visual Lab with ?lab=1 to inspect the restored Kettle and compare the composition with a concept or local reference.

- Sail past green arches, Coral Mesas and Moonglass spires. The same landmarks slide back into view on the return voyage.

- Painted skies and hills, warm glass, sheltered windows and flower boxes in Lantern Harbor. The Kettle gains shaded planks, a colored waterline and upper-room awnings. Watch the changing light on the waves.
- A nautical HUD with brass edges, a coral life ring and a more compact route on short screens. Updated character and pet eyes.

## 0.7.4 One Kettle (December 2026)

One Kettle now opens on the main game link. Old trial links also open your regular
voyages. Trial balances and progress stay separate.

**One Kettle · sound and guidance.** Waves soften inside. The hold has its own music. Listen for the vent, ladder, doors, watering and completed jobs. Help and morning reports point to the new rooms.

**One Kettle · recovery.** Settings can export the original voyage after conversion. Storage failures keep the original intact. Unreadable saves pause autosaving.

**One Kettle · growing the boat.** Choose the bow or stern first at
Tobi's Slipway. Preview the new room in daylight or at night. Swap rooms on the
same floor, add a porch or a bedroom, fit a Pet Corner, and finish the hold with
a bed beside the fish. Pick accents, roof and chimney as the boat grows.
Clearing the torn net reveals four furniture plans. From day 12, Tobi can help
bring Wren's raft afloat. Older voyages keep their existing field.

**Touch controls.** The life ring returns for the main action.
Bag and coins share one button. The zoom controls take less visual space while
keeping full touch targets. Music continues without a track title on the HUD.

**Fixed · harbor sailing.** Crossing Lantern Harbor could stutter when the town
repainted several blocks at once. Both voyages now spread lighting changes across frames,
reuse daylight buildings and draw the islands once for the scene and water. The original
boat also shares its lit harbor with the reflection.

**One Kettle · one camera.** Explore eases in from the wheel and Helm pulls back
over the same harbor, sky, light and ripples. Pinch, use the zoom buttons or scroll while
sailing. The controls stay in place as the lever becomes Deck or Room. Reduce Motion skips
the camera glide and shortens guided walks from the wheel.

**One Kettle · exploration.** Explore opens a walkable four-room
boat with ladders, doors, close room views, drag, pinch and a whole-boat view.

**One Kettle · life aboard.** The helm and Explore now show the same hull, including
repairs, paint and the first dry bay. Cast from deck, tap to tend pets and Pip, collect mail
or scrape the hull. The Deck list also reaches small or overlapping targets. Tap to walk
ashore. Build at the helm menu or Tobi's slipway previews paint and either side of the hold
by day or night. Fit Storage or display three recorded species in the Aquarium.

**One Kettle · inheritance.** Lift the tarp and walk into four worn rooms.
Grandpa's bed and the workshop bench work from the first evening. Clear six greenhouse
beds, plant Marisol's seeds and water by hand. Selling a harvest, picking twelve greenhouse
beds and lighting Beacon One unlock Tobi's two-night wick installation. Older voyages
keep their raft, crops, furnishings and watering orders. New voyages await Tobi's handover.

**Fixed.** A hidden Room button could intercept steering on a phone. Its
display rule now applies in every scene, including ordinary sailing.

**Fixed.** Gullrest's flying gulls could lose their wing motion because the harbor gull
painter replaced the islet function. The two painters now have distinct names.

## 0.7.3 Hands-on gathering (December 2026)

Spec: `docs/design/homestead.md`. Every material, tool, recipe, price and save stays; each piece now
comes from a short played action that can never fail you.

### Added

- **Hook pull.** Near a log jam the big button is "Pull wood": hold it (or Space), a tension arc fills
  over about a second, and letting go in the green lands one driftwood; the gold centre is a clean
  pull with a chance of a second piece or something tangled in the line (a shell, scrap or sea glass).
  Letting go too soon, or holding to the end, spends nothing and can be retried at once. With Relaxed
  fishing the whole arc is green. A tap on the log jam starts a pull and the next tap lets go.
- **Sickle sweep.** Each tap on a kelp bed cuts one kelp; a tap at the top of the sway (a glint shows
  it) is a clean cut, with a 20% chance of a shell caught in the kelp.
- The gathered item flies to the Bag, which gives a small pulse (a fade with Reduce motion), and the day
  summary says what you gathered ("Gathered today: 9 driftwood · 4 kelp").
- **Coral stone**: a new basic material (sells for 3, Marisol stocks it at 10), two crafts (Coral
  planter, Stone lantern), and requests for 3 to 5 stone once the islet has been seen. New saved field
  `S.islet`; old saves and save codes without it load with the defaults.

- **Gullrest Islet**, west of the harbor (x = 100), the sixth stop on the ring bar and the chart. Anchor
  nearby and Wade ashore; the Kettle button takes you back. Three driftwood snags (three pulls topple
  one for 3 to 4 driftwood, back after 3 dawns), four coral boulders (three chips split one into 2
  coral stone, 15% sea glass; Copper adds a stone, Brass chips twice per tap; back after 4 dawns),
  3 to 5 shell glints a day, sea glass now and then (one more after rain), and a tide pool to turn
  once a day. Its own song, gulls and a landmark seen from the sea. Reloading on the islet returns
  you to it.

### Changed

- Near a gathering spot the gather button is the big one and Cast is one press away on the small one.
- Anchored at the islet, the second button reads "Go ashore" (short, so it clears the Bag).
- The Build plan was renumbered: festivals are 0.7.4, Beacon Two 0.7.5, the Journal 0.7.6.

## 0.7.2.3 One harbor (December 2026)

The owner noticed that Lantern Harbor looked like two different towns: one seen from the sea, another
when walking the promenade, with buildings in another order and shape. This release draws one harbor
for both views and steadies the buttons ashore.

### Changed

- The harbor seen from the Kettle is now the promenade itself, at sea scale: the same buildings in the
  same order, the terrace street and the hill town behind them, and the same evening glow.
- Rebuilt the other harbor buildings in the shopfront's style: Tobi's slipway with its workshop bay,
  tool wall and a skiff on the cradle; the twins' houseboat cottage with round windows, a kite and
  bunting; the boarded Beacon Guild house; the Night Stall with paper lanterns and stools; the
  musholla with its dome and a tap for washing; and the chapel with its bell gable. Each has a small
  hanging sign instead of a big wall label.
- The promenade follows the order seen from the sea: Marisol's store at the west end, then the harbor
  cat, Rusty, Tobi's slipway, the gangway and the rest. Old shore saves keep their nearest landmark.
- Marisol's aquarium is back on her counter, with live fish swimming in it.
- Ashore, the Cabin button becomes a fixed **Kettle** button (also the E key) that takes you back
  aboard. The big action button only offers what is in reach, so it no longer swaps between Board
  the Kettle and Check requests. The Bag sits above the Kettle button, as at sea.
- Shelves show tea and spice tins instead of bottles.

### Fixed

- **The harbor at sea and on foot did not match** (owner, 0.7.2.2). Cause: the sea view still drew
  the old harbor body, while the promenade had its own layout. Fix: both views draw the same
  buildings from one shared layout (`HARBOR_PACK` with a `sea` position for each building); the sea
  view caches the row in tiles that repaint every 20 game minutes, keeping the harbor at about 1,600
  canvas calls per frame (budget 2,400).
- **The big button swapped meaning ashore** (owner, 0.7.2.3). Cause: Board the Kettle was one of the
  reachable actions, so it moved between the first and second button as the player walked. Fix:
  boarding has its own fixed button.

## 0.7.2.2 A warmer harbor (December 2026)

The owner found the 0.7.2.1 promenade plain and far from the approved mock-up. This release is the
first round of the visual rebuild, done directly in the game; the other buildings follow.

### Changed

- Rebuilt Marisol's store as a two-storey shopfront: an open stall with stocked shelves, drying
  herbs, produce baskets, a scale and a sweet jar, a striped scalloped awning that casts shade,
  shuttered windows with flower boxes, a carved sign, a dormer, a chimney, a lean-to store, crates,
  sacks, potted plants and wall lanterns.
- Added a terrace street of varied houses behind the quay, on a stone retaining wall with a hedge,
  and a hill town that drifts slowly behind it. Upright phones see a second, higher street.
- Evenings glow: window panes turn amber after dusk, the shop's lanterns light up, and warm light
  spills across the boards.
- New camera framing: sideways screens frame the shop under the HUD; upright phones zoom closer and
  fill the space above the roofs with the hill town.
- The quay's tall posts, which stood in front of people, became small iron bollards and mooring rings.
- The tiny moored Kettle is no longer drawn beside the gangway. **Board the Kettle** is now always
  one button away anywhere on the promenade (the second action button away from the gangway).

## 0.7.2.1 A harbor worth walking (December 2026)

### Changed

- Rebuilt Lantern Harbor as a wider single-level promenade with a closer camera, a stone quay,
  legible signs, open shopfronts and the festival square at the east end.
- Replaced the plain façades with a shared building kit and eight seeded materials. Shops, the
  twins and Penny’s post have illustrated service headers.
- Mapped 0.7.2 pier saves to the corresponding promenade landmarks, and upper-walk saves to the
  east square. Quick services are available aboard after docking.

## 0.7.2 The harbor boardwalk (December 2026)

The spec is in `docs/design/harbor.md`.

### Added

- Step ashore at Lantern Harbor and walk the two levels of the boardwalk. Visit shops, the request
  board and Penny’s post from the pier, then reboard at the gangway.
- A selectable walking companion, harbor upgrades visible at the pier and six pieces of furniture.
- The Night Stall with food and a daily rumour, and service availability on Wren’s chart.
- Save and restore the player’s position on the pier, choice of companion and current rumour.

### Changed

- Mira’s adoption and boarding services moved to a new landing at Coral Mesas Lagoon. Existing
  pets, their care state and requests carry forward.

### Fixed

- When the moored Kettle hid the twins or Mira’s entrance, the hull intercepted taps. The twins
  now have boardwalk interactions and Mira has a separate lagoon berth.

## 0.7.1 Year one complete, part 1 (December 2026)

The spec is in `docs/design/homestead.md`.

### Added

- A seasonal garden with 24 crops, crop quality, Compost and Summer–Autumn carryover crops.
- Galley experiments, 12 new recipes, 10 crafts and ten furniture options.
- Renewable log jams and kelp beds in the Shallows, a boat hook and sickle, and rainy-morning wash-ups.
- Five types of board requests with up to two active at once.
- A seeded 84-day economy simulator for farming, fishing and mixed play.

### Changed

- Marisol stocks seasonal basics and buys crops by quality. The Bag separates crops, materials,
  meals and gear.
- Rod upgrades moved to Pell at Beacon One. His Steady float lowers line tension when equipped.
- Saves and HD1 transfers carry crop quality, discoveries, gear, sources and accepted requests.

### Fixed

- Disabled purchases and upgrades explain missing coins, materials and unlocks. Tobi distinguishes
  buying the missing materials from paying for the job. The material purchase keeps the full job
  price visible. Shop hints point to sources when known.
- Cooking, crafting and crop requests preview the grades they will use. Cast stays the primary
  action at harvest nodes, with Gather on the secondary button when available.

## 0.6.3.3 Crawl home (December 2026)

### Changed

- **An empty tank lets the Kettle crawl again** (the owner's request): at speed 30, about a third of a
  normal cruise, without fuel. **Call a tow** stays on the big button for a free trip to Lantern Harbor,
  so crawling is a choice for short hops, never the only way home. The ring bar shows the real, slower
  times instead of "no fuel".

## 0.6.3.2 Easier running costs (December 2026)

A fix release after the owner's economy audit: fuel ran out too fast at the start, and running costs ate
most of what a day of fishing earned. Bigger economy work (a shipping crate, a crop ladder per season,
fish prices, the upgrade curve) waits for the economy simulator in 0.7.1.

### Changed

- **Fuel lasts a third longer and costs less.** One unit carries the Kettle 200 units of sea (was 150),
  and Marisol sells it at 0.8 coins a unit (was 1.2). Sailing the whole home waters end to end uses about
  30 fuel instead of 40.
- **Free fuel in the first week.** For the first 7 mornings Marisol tops up the tank for free; the day
  summary says so and counts the mornings left.
- **The hull wears three times slower** (one point per 1,560 units of sea, was 520), and a worn hull no
  longer slows the Kettle.
- **An empty tank offers a free tow.** The engine stops instead of crawling home, and the big button
  becomes **Call a tow**: Old Pell brings the Kettle to Lantern Harbor for nothing, which takes half an
  hour of the day. The fuel tip says so before the tank is dry.
- **Buy and sell in quantities.** Fish, crops and materials sell 1, 5 or All; bait, food and seeds buy
  1, 5 or 10 at a time; fuel comes as +25 or Fill up, each with its price on the button.
- **The day summary shows coins earned and spent** ("+60 · −25").
- **The Bag sits above Cabin**, next to Cast and Dock, instead of beside the sailing lever (mirrored with
  the left hand).

### Fixed

- **The ring bar said "Infinity min"** with an empty tank (found while building this release): the cruise
  estimate divided by a speed of zero. It now says "no fuel".

## 0.6.3.1 A quieter screen (December 2026)

A fix release after the owner's first look at 0.6.3 on a phone: the play screen showed too much at once.
The spec is in `docs/design/interface.md` (0.6.3.1 spec).

### Changed

- **The meters sit at the very top** in a thin strip, and nothing moves them any more. A low meter turns
  pink and names itself inside the strip ("Fuel low") instead of under it.
- **One line under the meters:** the goal, or the newest message in its place. Only one message shows
  at a time; a long one is cut to one line sideways (two upright) with a ›, stays a little longer, and a
  tap opens **Recent messages** with every message of this session in full (also in the Menu sheet).
  Upright, messages no longer float over the water.
- **Menu is a small chip** with the helm's wheel and the word "Menu", instead of a brass circle as big
  as the clock. The porthole clock is smaller too (56 upright, 52 sideways).
- **The ring bar is one thin line** under the goal, centred, instead of a three-column box that sat on
  the Cast button sideways. It shows in full for about four seconds when the Kettle sets off or reaches
  a new stop, then shrinks to a chip with the stop's name; tap the chip to see the stops either way,
  tap the full bar for Wren's chart.
- Buttons are a little smaller on phones (Dock 84 upright, 76 sideways; the lever 150 by 52 sideways).
- "Turn your phone sideways" shows once on a device, for a few seconds.

### Added

- **Settings → Screen layout:** Button size (Small, Normal, Large), Hand (Left mirrors the bottom row:
  the actions on the left, the lever and Bag on the right), Ring bar (Brief or Always) and **Minimal
  screen** (after a quiet moment only the clock, the meters and the big action stay; a touch or a key
  brings the rest back). These are device settings, like Text size, and are not part of a voyage.

### Fixed

- **Sideways, the ring bar covered the Cast button** (0.6.3). Cause: the bar was moved to the right
  column on short landscape screens to keep the roof pots clear, which is where Cast sits above Dock.
  Fix: the bar is a single 28 px line centred under the goal (with a 40 px tap area), clear of both
  the roof and the action column, and it shrinks to a chip after a few seconds.
- **Sideways, a long message pushed the meters down** (0.6.2). Cause: the message took the goal's
  place above the meters and wrapped to several lines. Fix: the meters come first and the message is
  clamped to one line.

## 0.6.3 The ring sea foundation (December 2026)

See the [sea design and version spec](docs/design/sea.md#063-spec-the-ring-sea-foundation-approved-10-december-2026).

### Added

- Sail the home stretch of the ring past the Breakwater, Lantern Harbor, Beacon One, Coral Mesas
  Lagoon and Moonglass Flats. The boarded forge, cave mouth and Moon Observatory mark future visits.
- The ring bar shows where the Kettle is, what lies left and right, and the estimated sailing times.
  Tap it or press M to open Wren's ring chart. The chart shows the Kettle, the goal and local markers.
- Pale fog builds near either edge of the home waters. The Kettle slows and turns back gently without
  using fuel or wearing the hull. The banks soften the music, and new landmarks have arrival sounds.

### Changed

- Signed sailing coordinates let the Kettle cross the ring's coordinate seam without a camera jump.
  Existing voyages and HD1 saves remain usable, including saves from before 0.6.2.

## 0.6.2 Interface (December 2026)

The spec is in `docs/design/interface.md`.

### Added

- A new HUD in symmetric pairs: a brass **porthole clock** at the top left (time, moon and weather; the
  day under it; tap for the map) and the **helm** at the top right (Menu). Between them a cream **goal
  ribbon** with a pink pin (tap for the map) and a slim **meter capsule** with coloured icons; a meter at
  a quarter or less turns pink and names itself ("Fuel low").
- The **sailing lever** replaces the arrow buttons: drag the brass knob, and the further it goes the
  faster the Kettle sails; it springs back when let go, and a quick tap on an end nudges her that way.
  While fishing it moves the line up and down. The arrow keys work as before.
- **Dock** (or whatever the main action is) is a pink life ring; Cast sits above it and Cabin to its left.
- **The helm sheet**: Logbook, Map and Settings, and quick switches for Sound, Reduce motion, Relaxed
  fishing and Save now, with the voyage and when it last saved.
- **Paper toasts**: a torn cream slip over the water on an upright phone (two at most); sideways and on
  PC the newest message takes the goal ribbon's place for a moment.
- **Paper and night glass panels.** Records (the Logbook, letters, Wren's chart, the day's summary,
  Wren's notes and scenes) are cream logbook paper with a page-turn sound; shops, the galley, the
  workbench, the garden, the Bag, the helm and Settings are night glass with a thin brass edge. On
  phones every panel is a bottom sheet with a grab handle: swipe it down, tap ✕ or press Escape.
- **The Logbook's icon bar** at the bottom: Goals, Kettle, Friends, Fish and More (Skills, Letters, Pets,
  How to play). The Goals tab is calmer: the pinned goal, Today, the next four goals with their
  rewards as small labels, and Show all goals.
- **The galley stove and the workbench** show one button per row, "Ready to cook" first, then
  "Missing something" with what is missing. **Buy · N**: when only kelp, driftwood or scrap metal is
  missing and the Kettle is moored at Lantern Harbor, one gold button buys exactly the missing amount
  (Marisol's fallback prices: kelp 9, driftwood 12, scrap metal 30 coins). At sea the row says where
  it is sold.
- **Fishing that forgives.** The seven common fish (under 75 coins) give a longer moment to hook
  (1.6 s instead of 0.95 s) and never snap the line: its tension stops just short and reeling stalls
  until you ease off. Rare fish and Ama's Daughter keep their challenge. **Relaxed fishing** (helm or
  Settings) treats every fish but Ama's Daughter as common, and a runaway pulls at half speed. After
  the third lost fish a one-time tip points to it.
- Buy · N also on Tobi's restoration jobs and upgrades.
- `tests/19-voyages-and-settings.test.js` and `tests/20-fishing.test.js`.
- **Settings** (from the helm): Voyages, Sound, Comfort (Reduce motion, Relaxed fishing, Text size)
  and More (Export and Import save, Full screen, Show tips again, How to play).
- **Three voyages** (save slots) per browser. Your current save is Voyage 1, unchanged. Each voyage
  shows its day, coins and how much of the Kettle is mended; Load, New voyage and Delete ask first
  where it matters. Export and Import act on the voyage being played.
- **Text size**: Normal, Large and Larger scale the panels, the HUD's words, toasts and the speech
  bubbles. Settings stay on the device and are not part of a voyage.
- A soft wooden tap for buttons. Escape opens the helm when no panel is open.
- `tests/18-interface.test.js`, and `tests/tools/shots.js` and `tests/tools/panels.js` for before and
  after pictures of the HUD and the panels.

### Changed

- Glow bait is used when a fish is landed, not when it is hooked, so a lost fish costs nothing.
- Reset save is now Delete on the voyage being played, in Settings.
- The Map and Log buttons are gone: the map opens from the porthole or the ribbon (or `M`), the Logbook
  from the helm (or `L`).

### Fixed

- Toasts no longer cover the meters (Known issues since 0.6.0).

Documentation: `AGENTS.md` gained Working efficiently (without losing quality), agreed with the
owner: one conversation per version, small screenshots for own checks, and what is never saved on.

## 0.6.1 Art Pass (December 2026)

The game changes are under Changed and Fixed below. Documentation since 0.6.0: current test and performance numbers in `AGENTS.md`;
`HANDOFF.md` notes shortened and brought up to 0.6.0. The owner's decision that cozy allows real
challenge and combat, and the Deep Caves plan (submarine combat, weapons, sea companions), recorded in `docs/DESIGN.md`; the
art pass for new people and buildings recorded in `HANDOFF.md`.
The whole direction to 1.0 agreed with the owner and written as **Vision to 1.0** in `docs/DESIGN.md`:
the story on Pixar principles, Wren's logbook as the thread through every system, missions and
motivation, skills and building, the farm and ranch aboard the Kettle, sea animals, storage and tools,
and a roadmap of one chapter per version.
Upgrading and building rules (who makes what, one material ladder, unlock rules, Tobi's job board) and
ten more agreed ideas, from the shipping crate to a calm screen, added to Vision to 1.0.
Faith and kindness added to Vision to 1.0: Islamic values woven in quietly, people of more than one
faith, kindness with real effects, the Sharing Moon and Memories; charms renamed rings in the plan.
New writing guide `docs/WRITING.md`, and a Depth plan in `docs/DESIGN.md` with Stardew as the close
reference for how much each system holds; 0.7 split into three parts (year one complete), item lists for
crops, ranch products, machines, tools and crafting, the ferment cask renamed cordial press, and a
walkable Lantern Harbor in two stages (the boardwalk in 0.7.2, interiors in 0.11); an engine ladder
up to the Song engine with full throttle, a kelp-oil boost, current lanes, sails and beacon flares; the world planned as a network of short routes with simple navigation rules. People and missions
planned for every town, not only the harbor, each with a reason to return.
Where the Deep Caves are, what opens when, what to do after the ending, and walkable dock streets
for every town from chapter 3 added to the design.
The item web: every item gets at least three uses, checked by a test; cooking with crops in 0.7.1.
A Build catalogue with every building, tier, cost and version; room effects and furniture sources.
Farming and ranching made to feel like Stardew: physical farming, layout, compost, quality, events.
1.0 is the ending and Grandpa Wren's fate decided; `docs/DESIGN.md` split into an index and topic files
in `docs/design/`, so an agent reads only what a task needs.
The story becomes "Love lets go": a Wayfin calf to raise, beacons that are always good to light,
three layers of secret with Director Vale, and Beacon Night for every beacon.
One version, one release (parts are internal checkpoints; the owner plays midway only in 0.8, 0.9
and 0.11); a 0.15 Polish version; every spec covers content targets, music and sound, tutorials and
side places; a table of content targets per version; save slots and a settings menu in 0.7.1.
Visible progress: the Kettle, the garden, the animal buildings, the underwater layer, the harbor and
the routes each get a ladder of visible stages; every version must show a visible change.
Where every material comes from (a main source with a tool, random finds, a shop fallback, automation
later); Wren's writings placed on purpose (journal, secret notes, logbook pages); cave floors 11–20 and
Glimmer iron in 0.10.
Upgrades folded into four places (Tobi with a Refit of the Kettle per metal, the anchor-smith, shops,
the workbench with a Kiln), at most one new upgrade track per version; uses for sea moss and guano.
Clearer names in the design (Spring to Winter, Copper to Gold, coins, blacksmith, sprinkler, sea glass
and more; the game's own text follows in 0.6.1); five tools at the blacksmith with the new boat hook;
gear to save for in year one; crafting 1, 5 or 10 at once.
Every person has a purpose (three of five roles), roles tidied and every open slot given one; shops and
convenience (Marisol as the one stop, "Buy what's missing", Penny's catalogue, open or closed on the map).
Legends of the Lantern Routes and richer surprises that never get in the way; the interface's own look
("the Kettle and Wren's logbook"): porthole clock, life-ring button, two families of panels, portraits.
How people look: a body kit, a cast table for all 26 people, natural variety and a silhouette test.
0.6.1 split into 0.6.1 Art pass and 0.6.2 Interface (16 versions to 1.0); the Decision log moved to
`docs/design/decisions.md`.
Goals that pull you in without overwhelming you: one Journal, one ★ and at most three ☆, new kinds of
goals one version at a time, varied daily requests, chapter checklists, lanterns at year's end.
The Kettle Style screen: paint, parts, deck and roof, and the name plate, with swatches (0.7.5, 0.9).
Exploration that pulls you on: the horizon, no empty stretches, small stories at sea, experimenting in
the galley, side caves with a whole shape, rumours at the night cook's stall.
Four kinds of animals with separate roles; pets become "who stays" and grow from 0.7.2 to 0.11.
How a version is built (a spec first), a prompt to build the next version, product rules for values
and feel-good progress in `AGENTS.md`, and the handoff brought up to date.
0.7.4 split in two (0.7.5 holds the logbook pages, skill branches, shipping crate, Today list and Memories).
Clarified the 1.0 design for Journal access, reminders and letters, tracking and chart actions,
personal upgrade goals, and storage aboard including the galley icebox.
Added proposed 1.0 daily-play scenarios and checks for repetitive sailing, docking, fuel and chores.
Recorded the approved Sailing skill Turbo and its fuel, glide and Throttle Up rules in the 1.0 design.
Recorded the approved 0.9 garden plan and 0.10 ranch design: walk-up care panels, visible roaming
animals, a cabin dive ladder and habitat-specific underwater work. Added comparisons for the phone playtests.
Design (10 December 2026): three layers of exploration, dive sites, diving and the Teacup, easier fishing,
and the Tidefolk living under the sea (`docs/design/sea.md`, `docs/design/world.md`).
The shape of the world (10 December 2026): the Kettle as home with no centre, the essentials spread over
the home waters, beacons lit like Stardew's Community Center, every place with its people and homes, fog
on each route's far half, three levels of mystery, one dive site per place (`docs/design/world.md`).
The sea as one ring sailed left and right by hand, fog around every dark beacon, and the way to the
Moonwell in its middle (10 December 2026; `docs/design/sea.md`, `docs/design/world.md`).
Dark towns, not locked towns: four towns open from day one and wake when their beacon is lit; fog
only around the three secrets (10 December 2026; `docs/design/world.md`, `docs/design/sea.md`).
Quiet towns (renamed from dark towns), the ring balanced to three towns a side, festivals and requests
spread over the world, fuel in every town, and small fixes to who lives and works where (10 December 2026).
Build plan audited (10 December 2026): 0.6.3 the ring sea foundation added, 0.11 split in two, Wren's
logbook pages before Beacon Two, the economy simulator in 0.7.1, at most one big system per version.
The 0.6.1 Art pass spec written (`docs/design/world.md`), with a check of today's people and buildings.
Mira's house is redrawn in 0.7.2, when it moves to the Coral Mesas lagoon, not in 0.6.1 (owner, 10 December 2026).

### Changed

- **Seven distinct people** (0.6.1, Art pass, parts A and B): a new body kit (`js/08b-people.js`) gives
  Marisol, Tobi, Pell, Mira, Kiki, Bas and Auntie Ondo their own height, build, age, hair, clothes,
  colours and a prop from their life (a coffee pot, a hammer, a lantern on a staff, a treat tin, a kite,
  a net, a ledger). The twins are now clearly children, Pell and Ondo clearly elders. Each person has a
  small idle action every 8 to 14 seconds (smaller with Reduce motion), drawn from the sprite cache.
  Pell holds a real fishing rod when he fishes at dusk. Speech bubbles and chat cues follow each head's
  height. The player keeps the overalls and scarf. New test `tests/17-art.test.js`: every two people
  must differ in shape by at least 20% (Marisol and Mira had the same shape before).
- **Buildings and pets brought up to the old harbor's look** (0.6.1, part C): Auntie Ondo's boat
  redrawn with outlines, planks, a patched sail, a pennant, cargo, rope fenders and a lantern that glows
  at dusk (she now stands on deck live, so her idle action plays). Pets have outlines and real shapes:
  cats curled with their tails round, dogs lying chin up, turtles with plated shells, the parrot on its
  feet. The Pet Corner is a wicker basket; the mailbox has outlines and a painted gull.
  **Beacon One is dim, not dark:** a weak, slow blink at its top (steady with Reduce motion).
- **Clearer names** (0.6.1, part D; text only, so every save keeps working): the seasons are Spring,
  Summer, Autumn and Winter; TM is now coins ("150 coins", "Buy · 180 coins"); the Moonglass shard is
  Sea glass; the roof drip coil is the roof sprinkler; Beacon One's offerings are supplies
  ("★ Relight Beacon One · 2/3 supplies", "Supplies complete: …").
- Pell's first words: "I keep Beacon One. Forty years I've kept her blinking. Barely." Marisol on
  Wren: "…he was the only one from the harbor who kept sailing out", since Auntie Ondo sailed on too.
- `tests/17-art.test.js` also taps Kiki and Bas on a small phone, and checks that no old name is left
  in the HUD, the Bag, the harbor and Beacon One.

### Fixed

- The rescued turtle on the roof floated in the air past the roof's end. It now suns itself beside
  the roof pots.

## 0.6.0 Friends and Pets (December 2026)

### Added

- Pip can follow or stay on request. His commands are in the Log's Pets tab.
- Mira's adoption house opens at Lantern Harbor. Players can name a pet, bring it aboard, and
  board or retrieve pets with Mira. A boat starts with two pet places, plus Pip.
- The harbor cat warms up across several visits. Its free story adoption shares the same boat
  space as Mira's adoptions, and it sometimes leaves a shell aboard.
- Rusty's puppy can join after Tobi's six-heart scene. A drifting net may bring a turtle rescue
  and an adoption offer at Mira's house. Tobi can build a permanent third berth overnight.
- Auntie Ondo visits twice a moon cycle for seed barter, a recipe and a cabin lantern. Kiki and
  Bas offer a buoy run, a blue-fish challenge and a hidden sticker. Marisol, Tobi and Pell each
  have six- and eight-heart scenes.
- Selling a garden harvest unlocks the roof drip coil at Tobi's. It waters the four roof pots
  each morning.

### Changed

- Garden beds have separate tabs with ready and dry counts, a clear watering status, and
  covered raft plots grouped out of the way. The fertility controls are optional and folded away.
- The Garden shows what your harvest is worth and links to Marisol's Sell and seed counters in
  harbor. The shop shows seed cost, growing time and sale value together.

### Documentation and tests

- Cheaper to pick up: agents read `AGENTS.md` and `HANDOFF.md` always and the rest only as needed
  (DESIGN by section, code by `grep` and line ranges); `HANDOFF.md` no longer repeats the world and the
  version history; no full test run at the start of a conversation.
- Tests: `tests/run.js` prints one line per file and every failure (`-v` for every check, about 2k
  tokens fewer per run); `H.until` waits for walks and panels instead of fixed sleeps (about 8 s faster).
- The Claude artifacts are retired; GitHub is the only home (Decision log in `docs/DESIGN.md`).

### Fixed

- Tapping Tobi could select the harbor cat where their tap areas overlap. Cause: Tobi stands beside
  the cat's crate, and the friend tap and the cat tap were checked one after the other without
  comparing distance. Fix: when a tap hits both, the closer one wins (`friendTap` in
  `16-friends-days.js`), so both the slipway and the cat's story are accessible on small screens.

## 0.5.3 Cabin and Garden (December 2026)

### Changed

- The Kettle now has a dedicated interior view with separate lighting, windows, and quieter waves.
  Enter with Cabin or E, and leave from the workshop door or with Go out. Reduce motion removes
  the door fade.

- The main action button responds to a tap or click for everyday actions. Dock and Visit Pell open
  a destination confirmation, and Sleep opens its morning confirmation. Fishing still uses hold
  to reel.
- The garden shows each plot's next action and the crop's progress together. Plot buttons are wider
  on small screens, the panel explains the basic planting loop, and bulk actions sit above the plots.

### Fixed

- Versioned script URLs help phones load the current cabin and controls when refreshing after an update.
- Water all and Harvest all could act on crops covered by moss even though a single plot tap made
  the player clear the moss first. Bulk actions now follow the same rule as individual plots.

## 0.5.2 Surprises (December 2026)

### Added

- **Save transfer** in the Menu. Copy a code from Export save, then paste it into Import save in
  another browser, device, or copy of the game. Review the incoming day and TM before replacing your
  local progress. Import uses the same migrations as loading an older save.

- **Weather and fishing.** Every morning can bring clear skies, clouds, rain or fog. Rain waters
  the roof pots and raft and helps fish bite. Morning fog lifts at 10 AM and improves the chance of
  rarer fish. Kettle Radio reports the weather, and Reduce motion holds the rain streaks still.
- **Playtest tools.** With `?debug=1`, the Menu can advance to the next day, add 500 TM or set weather.
- **Daily surprises.** Look in the Log and on Wren's chart for passing dolphins, a message in a
  bottle and its cache, a shower, a stranded fisher, a one-hour fish swirl, fish in morning fog, or
  an evening rainbow. Each is optional. Accepting a tow lets you finish it after sleeping or reloading.
- **Penny's post.** Penny brings mail in the morning. Unread letters wait in the deck mailbox in
  delivery order. Read them in the Log, including four lost letters from Grandpa Wren that hint at
  Beacon Two.
- **Rusty** dozes by Tobi's shed. Pat her on the dock or in the Slipway panel.

### Changed

- The harbor aquarium reuses small sprites for its fish and glass details to keep the dock within
  the canvas budget in rain. The fish still swim along the same paths.

### Documentation

- `README.md`, `CLAUDE.md`, this changelog and `docs/DESIGN.md` (the design, moved out of the Claude
  artifact, with the decisions of 8 December 2026) added.
- `AGENTS.md` is the entry point for any AI agent, with a reading order, "Which file owns what", the
  bug workflow, lessons from past bugs, and versions, branches and releasing.
- `HANDOFF.md` rewritten for new conversations; GitHub Pages is the game's main home (`.nojekyll`).

## 0.5.1 Lively Harbor, part 1 (December 2026)

### Added
- Friends keep a daily routine (`ROUTINE` in `03b-life-data.js`): Marisol sweeps the dock at midday,
  Tobi hammers at the slipway (with sparks) and lunches at Marisol's fish tank, Pell fishes at dusk;
  everyone goes home at night.
- Friends say short lines out loud in speech bubbles (`CHATTER`), some of them about what the player has
  done (for example the boarded-up galley).
- Pip the lantern crab: wants breakfast each morning (a fish bubble shows; feed kelp or the cheapest fish
  by tapping him or the "Feed Pip" action), sometimes brings a find the next morning, follows the player
  indoors, sleeps by the bed at night, dances after a great catch.
- Gulls perch on the harbor lamp and the mast and fly off when the Kettle rushes past.
- The harbor cat naps on the crates and can be tapped (its story continues in 0.6).
- One friend card for everyone (`npcCard`): short at the friend's place (Marisol on Sell, Tobi on the
  Slipway, Pell on the beacon tab), full in the Friends tab.
- Panels opened from a tap scroll to what was tapped and make it glow (`focusIn`).

### Changed
- Skill pacing like Stardew: levels need 100, 300, 650, 1,150, 1,900, 3,000, 4,600, 6,900 and 10,000 XP
  in total (was `60 × (L−1)^1.6`, which reached level 10 in about 6 days). Sailing XP: 1 per 50 units
  and 2 per pickup (was 1 per 30 and 3).
- Friendship pacing: hearts need 30 … 900 points (was 20 per heart); a chat gives 10, gifts 40 / 20 / 8
  / −10; at most one gift a day and two a week per friend; 3 days without a chat drifts 4 points a
  night, never below hearts already earned. 10 hearts take about two seasons (was about 7 days).
- Old saves keep every level and heart, converted once (`S.pace`).
- A newly opened panel starts at the top.

### Fixed
- **Confusing Slipway on phones** (owner could not find how to open the boarded-up floor): Tobi's card
  pushed the restoration list off screen. Now his card is one short row, and tapping "Boarded up" goes
  straight to "Open up the galley" and highlights it.
- **Panel kept the old scroll position** when opened again. Resetting it in `closePanel()` did nothing
  because the panel was already hidden; it is now reset in `panel()` when a panel opens fresh.
- **Small phone: the net on the deck could not be tapped again.** The stack of small buttons grew and
  covered it; they now sit in a row (a column again in portrait). Pip standing in front of it could
  catch the tap; taps now go to the Kettle's clutter and furniture first, then Pip, then friends.
- **Phone held upright: the hint covered the second action button.** The hint and the guide card moved up.
- **Tobi disappeared at lunch** (stood behind the boat, then in Marisol's sweeping path). His lunch spot
  is now Marisol's fish tank.
- **Speech bubbles** were too small to read (now 9 px text), were cut off in the zoomed cabin (now kept
  inside the view at any zoom), and could be covered by other art (now drawn last, `drawSaying`).

## 0.4 Legacy (December 2026)

### Added
- A new opening: Grandpa Wren's letter, Marisol's welcome scene, the Kettle under a tarp, five piles of
  clutter in the cabin (each gives something), a boarded-up upper floor.
- Restoration at Tobi's slipway, one job a night: open the galley (needed to cook), patch the engine
  (until then the Kettle cannot leave the Shallows), re-plank the hull (until then repairs stop at 70),
  rewire the mast lamps.
- Upkeep: barnacles, moss, snagged driftwood and guano grow on the boat, 2–3 a night, at most 8; tap to
  scrape for materials (2 energy). Self-patch the hull with driftwood. Scraper upgrades (Copper, Brass).
- Garden: 4 roof pots and a 24-spot raft at the harbor, five Bloomtide crops, Marisol's seed stall with a
  "won't ripen in time" warning, guano fertilizer, moss compost, withering at the season turn with a
  3-day warning.
- Old saves load as a restored Kettle and get the pots, the raft and 10 radish seeds.
- Controls: `actions()` lists what is in reach; the big button runs the first, a small pink button the
  second (`G`). Friends can be tapped. A bubble shows over friends not yet chatted with today.

### Changed
- The code was split from one `game.js` into 20 files in `js/` and formatted with Prettier. Proven
  pixel-identical at 51 checkpoints. Tests moved into `tests/` with one runner.
- In the cabin the Cabin button reads "Go out", and the big button hides when nothing is in reach.
- On phones held upright, the tip card sits low on the screen so it never covers the boat.

### Fixed
- **The fifth clutter pile, the net on the deck, could not be cleared even when standing next to it**:
  on small phones it sat right under the "Go out" button, so taps hit the button; and walking right
  stopped the character just past the net, outside the reach distance. The net moved a little left,
  reach distances were loosened, and the end of the deck counts as near the net. Checked on 5 screen
  sizes; regression test in `06-small-phone`.
- **The screen flickered in the cabin**: adaptive quality resized the canvas after a frame was drawn, so
  one frame showed black, and the resolution kept going down and up. Fixed, with a test in
  `06-small-phone`.
- **The cabin lagged and played in slow motion** on a phone: the cut-away cabin was redrawn every frame.
  It is now cached, and only moving parts (stove flame, tank fish, lamp glows) are drawn live: about
  45% fewer canvas calls. Below 20 fps the game takes two small steps per frame instead of slowing down.
- **A glowing thing in the middle of the cabin could not be used**: deck debris was also drawn on the
  cabin floors, where it could not be scraped. It is no longer drawn indoors.
- **"Boarded up · ask Tobi" did nothing when tapped**: it now opens Tobi's Slipway.
- **Tobi could not be talked to**: friends are now tappable, and Tobi or his shed opens the Slipway with
  his chat and gift card.
- **Tapping the net hit Tobi standing behind it** once friends became tappable: things on the boat now
  win a tap over people behind them, at sea and in the cabin.
- **Dock hid Cast near the harbor, and Clear hid Sleep at the buried bed**: one button could only show
  one action. The second action now has its own button.
- **The action button threw the player out of the cabin** when nothing else was in reach: it now hides.

## 0.3.1 Performance

### Changed
- About 10× fewer canvas calls per frame (harbor 16,434 → 1,734; sea 16,075 → 1,572; cabin 17,496 →
  2,918) with the same look: static art is drawn once into sprites (`cached()`), idle people are cached
  in 16 poses, reflections and ripples are drawn at half size, lamp glows are pre-made, adaptive quality
  lowers the resolution to at most 70% on a slow device, and the HUD lost its background blur.
- Two cheaper ideas were tried and rejected because they looked worse: a plain silhouette for
  reflections (Marisol vanished) and a lighter grain texture (colours went pale).

The entries for 0.1 to 0.3 were written afterwards from the design document and the chat history, so
they are less detailed than the later ones.

## 0.3

### Added
- A main goal: relight the beacons of the Lantern Routes, starting with Old Pell's Beacon One (bundles
  of fish, materials and coin), with the ★ objective line always showing the next step.
- Friends with hearts, gifts, requests, perks at 3 and 6 hearts and scenes at 2 and 4: Marisol, Tobi,
  Old Pell. Fishing and Sailing skills with perks at levels 5 and 8.
- Wren's chart (map), the logbook, three fishing hotspots a day, a daily request, a morning summary.
- Towns are panels (menus) for now.

## 0.2 Look, sound and comfort

### Added
- The textured art style (light grain instead of plastic-smooth shapes) and a more detailed character.
- Gentle animation everywhere, generative relaxing music, ambience and sound effects.
- A short first-voyage guide with the key mechanics, not overwhelming.
- "Reduce motion" in the menu.

### Fixed
- **Walking looked floppy and made the owner dizzy**: feet slid without stepping, arms swung too wide,
  the head bobbed fast in the zoomed cabin, and starts and stops were sudden. Now a real walk cycle
  with smaller, smoother bobbing, easing in and out, and a scarf that follows gently. Walking was then
  made a bit faster, and 15% faster again at the owner's request.

## 0.1 First alpha

### Added
- Sailing a side-view sea, the fishing mini-game (depth bands, tension reel) and the first fish, the
  Kettle with its cut-away cabin, day and night, phone and PC controls, saving in the browser. By 0.3
  this had grown to three zones, 13 fish, Lantern Harbor (Marisol's shop, Tobi's slipway), and cooking,
  crafting and decorating in the cabin.
