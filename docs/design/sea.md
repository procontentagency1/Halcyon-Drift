# Halcyon Drift design: The sea

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
The chart of routes, sailing speed and engines, exploration, the Deep Caves and fishing. The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

## The sea

The 7-day moon cycle already shapes catches and appears in the HUD. The broader tide system is
planned for later. The sea cave is a proposal for testing tidal access at one location first.

| Zone | Opens with | Tide and moon | Signature finds |
|---|---|---|---|
| Lantern Shallows | Start | Always open | Glassfin, kelp, driftwood |
| Coral Mesas | In the game | Warm lagoons | Velvet ray, coral |
| Moonglass Flats | In the game | Glass blooms at night | Moonscale bream |
| Fernwick Reeds | Day one (Fernwick quiet until Beacon Three) | Low tide shows the mudflats | Puffcod, clams, seeds |
| Saltmarrow Wrecks | Day one (Saltmarrow quiet); the old wrecks with Beacon Five | Low tide exposes the old wrecks, Wren's first boat among them | Scrap, engine parts, relics |
| Kelp Cathedral | Beacon Six | Dark below | Lantern eels, song-pearls |
| Spireback Atolls | Beacon Seven | Rough-sea days are rich | Starback tuna, storm glass |
| The Moonwell | The first full moon after Beacon Seven | Behind an eternal storm until then | The Wayfins, the ending |

### The chart: one ring of sea (decided 10 December 2026)

*Replaces the network of routes and junctions decided on 8 December 2026.* The Kettle is home and
there is no centre (`docs/design/world.md`, The shape of the world), so the sea has no "home end"
either. It is **one ring**, sailed left and right by hand, like a long road that comes back to where
it started.

```
        Spireback (B7) ──── the top of the ring ──── Kelp Cathedral · the Tidefolk village (B6)
           /                                                    \
     Saltmarrow (B5)            ~ eternal storm ~            Coralcourt (B4)
          |                     ( the Moonwell )                  |
     Fernwick (B3)                                          Hush Atoll (B2)
           \                                                    /
          breakwater · Lantern Harbor · Beacon One · Mesas · Flats
                    (the home waters; the Kettle starts here)
```

Sailing right from the home waters: Hush Atoll (Beacon Two), Coralcourt (Beacon Four), Kelp
Cathedral and the Tidefolk village (Beacon Six), over the top of the ring to Spireback (Beacon Seven),
then Saltmarrow (Beacon Five) and Fernwick (Beacon Three), and back to the home waters from their left
end. **Three towns on each side** (balanced 10 December 2026, so neither direction feels empty):
on day one the left holds Fernwick and Saltmarrow, the right Hush Atoll and Coralcourt, and each side
ends in a secret's fog. Fernwick sits closest on the left because players go there most, for seeds;
Hush Atoll closest on the right as the first beacon after Beacon One. Beacons Three and Four lie in
opposite directions, so either can come first. The exact distances are a proposal to tune in the 0.6.3 foundation and the 0.7.6 arc.

**Rules that keep it easy:**

1. **Manual left and right, always.** Right leads on toward Hush Atoll and Coralcourt, left toward
   Fernwick and Saltmarrow, and both come round to the same places. There is no
   autopilot, no "Sail here", no "toward home" and no junction to choose at: you hold a direction and
   you get there, or you turn round.
2. **Every place is reachable both ways once the ring is open**, so the furthest stop is never more
   than half the ring away. Lit arcs carry a current (1.5×), and the engine ladder, Turbo and beacon
   flares cut the time further (Sailing speed).
3. **Each arc between two stops lasts about 1 to 1.5 minutes at cruise,** with something to find
   about every 30 to 60 seconds (Exploration that pulls you on).
4. **A ring bar** at the top shows the ring unrolled around the Kettle: the nearest known place in
   each direction and the time to it, for example `◀ Fernwick 40 s · ● Mesas · Hush Atoll 1 min ▶`.
   The ★ goal picks the shorter way ("→ Hush Atoll · 1 min").
5. **Wren's chart only shows; it never steers.** It draws the ring, the places found so far, the fog
   and the "?" in the middle. **Show on chart** in a goal's details highlights a place; **Track goal**
   changes the ★ and its directions.
6. **Each arc has its own name banner on entry, sea colour, sky and music.**
7. Running out of fuel or energy still means a friendly tow, as today.

**Quiet towns, not locked towns (decided 10 December 2026; first called "dark towns").** Like
Stardew's town before the Community Center is restored, every town **exists and can be visited from
day one**; its beacon wakes it. Hush Atoll, Fernwick, Coralcourt and Saltmarrow are **quiet towns**
until their beacon is lit: the player can sail there, dock, meet people, trade a little, fish, dive
and buy a can of fuel. The full picture is in `docs/design/world.md`, Quiet towns, not locked towns.
Without a lit beacon an arc has no current, so with the first engine a far town costs real time and
fuel: the engine ladder and the beacons make the trip easy, never a wall.

**Fog only around the secrets.** The fog is what is left of the Long Dark, and it now wraps only the
three places nobody believes in: the Tidefolk village (Beacon Six), Spireback (Beacon Seven) and the
Moonwell's storm. Sailing into it: the sky dims, the music softens, the view turns white, Pip or the
player says a line ("Too thick to see. Grandpa never sailed this blind."), and the Kettle slows and
turns back gently. No damage, no fuel lost, no cost of any kind; the player may sail to a fog edge
any time.

- **Crossing it:** when Beacon Six's or Seven's supplies are complete, the Wayfin calf leads the
  Kettle through the fog. That first crossing is the beacon's adventure; on arrival the beacon
  lights, Beacon Night begins, and that fog is gone for good.
- **The order keeps itself.** A beacon's supplies (Wren's logbook pages) appear only once the beacons
  before it are lit, so no wall or rule is needed: Saltmarrow's supplies appear after Fernwick and
  Coralcourt are lit, and so on. A player can visit dark Saltmarrow in the first week, but lights it
  fifth.
- **Beacon One is dim, not dark.** Pell kept it blinking weakly through all forty years; relighting
  it with its first supplies in Spring is how the player learns how beacons work. Pell is the one
  keeper who never gave up.
- **Secret places stay secret:** their fog carries no name on the ring bar or the chart until the
  player has heard of them.

**What the player can reach, step by step:**

| When | Open |
|---|---|
| Day one | The home waters (the harbor, Beacon One, the Mesas lagoon, Moonglass Flats, the breakwater); the sea **left past Fernwick and Saltmarrow** to an unnamed fog (Spireback), and **right past Hush Atoll and Coralcourt** to an unnamed fog (the Tidefolk village); the four towns quiet |
| Beacon Two lit | Hush Atoll wakes; the Moon Observatory, the forge and the Deep Caves in the home waters |
| Beacons Three and Four | Fernwick and Coralcourt wake, in either order |
| Beacon Five | Saltmarrow wakes; Beacon Six's supplies appear |
| Beacon Six | The calf leads the way through the fog to Kelp Cathedral and the Tidefolk village; the last fog, around Spireback, can be reached from both sides |
| Beacon Seven | Spireback: the ring is whole, and the seven beams cross above the storm in the middle |

**While the game is built,** a town that has not shipped yet stays behind fog (Fernwick until 0.9,
Coralcourt until 0.11.2, Saltmarrow until 0.12), and a stop that has not shipped stays boarded up
(the Observatory until 0.7.7, the forge and the Deep Caves until 0.8): a building scaffold, not the
design.

**The Moonwell, in the middle of the ring.** The middle is hidden by an eternal storm from day one:
the "?" on Wren's chart, where the lines between his seven circles meet. Inside is calm water, the
moon's light falling into a great well of light on the sea floor, and the oldest song-stone.

- **The way in:** once all seven beacons are lit, their beams cross over the storm; from the top of
  Spireback the player sees it. On **the first full moon after Beacon Seven** (at most 7 days later)
  the storm parts and a **path of light** opens from the top of the ring, between Kelp Cathedral and
  Spireback. One big button, "Turn to the Moonwell" (through `actions()`), and then left and right as
  always.
- **The ending** plays there (`docs/DESIGN.md`, Chapters: Finale).
- **After the ending** the storm calms for good and **paths of light open from every beacon** to the
  middle, so the centre of the ring becomes a shortcut to anywhere: a reward, never a requirement.
  **Moonwell Night** is held there every year at the year's end, and the calf comes with her family.
- **Proposed:** the Trench (after 1.0) opens from the bottom of the Moonwell, so the deepest place in
  the world lies under its middle.

**Not only left and right:** fishing, the homestead's underwater layer, dive sites and the cave floors
go down; beacon towers and the crow's nest go up (Three layers); tides open shortcuts through reefs;
wrecks, tidal caves and Wren's secret notes hide along the arcs.

**Side places** (one or two per arc, designed in each chapter's spec) open with tools and upgrades,
so an upgrade is rewarded with somewhere new: a reef gap for the Copper scraper, a wreck against the
current for the Current engine, a hidden islet reached under sail. The tidal cave on the way to Hush
Atoll comes in 0.7.6, led by Wren's letters; the Deep Caves after Beacon Two (0.8), with the Teacup.

**Code:** today's world (`WORLD`, `ZONES`, about 6,400 units) becomes the bottom arc, the home waters.
The ring is one coordinate that wraps round (position modulo the ring's length), with zones and docks
laid along it and each fog an edge the Kettle turns back from. That is simpler than separate routes
and junctions. Unbuilt parts of the ring simply stay in fog until their version ships, so every
release keeps a whole, playable sea. **Built in two steps:** **0.6.3** turns today's world into the
home waters, the bottom arc, with its five stops, the ring bar and the building fog at both ends;
**0.7.6** adds the right arc to quiet Hush Atoll and its waking. The owner checks on a phone (0.6.3,
and midway in 0.7.6): "can I find every stop in the home waters, reach Beacon Two and sail back
without getting confused, does quiet Hush feel cozy, and does its waking feel like a reward?"

### 0.6.3 spec: The ring sea foundation (approved 10 December 2026)

**Player outcome.** Sail the Kettle by hand through five readable stops in the home waters, tell
what lies on either side at a glance, and come back safely from either fog bank. Keep the opening,
Beacon One, fishing, collecting, the two existing dock interactions and life aboard playable through
the normal controls. This version builds one system. Its visible additions are three landmarks, the
ring bar, Wren's ring chart, the two fog edges, arrival sounds and first-time guidance.

#### Sea, stops and travel

The ring uses a continuous signed sailing coordinate for motion, rendering and the existing save
format. Derive its canonical position with positive modulo; use a provisional circumference of
44,800 world units (seven times the old canvas world width). This is internal until the remaining
arcs are laid out. With a seam at x = 0, the west part of the home waters is on the high side of the
canonical coordinate. Sailing over zero in either direction keeps the camera, wake, collision,
distance, fuel and chart continuous. Use directional distances on the ring and put a limit at the
nearest unavailable edge before considering candidates beyond it. Keep the existing zone boundaries
at 2,200 and 4,300, and extend the Shallows art and camera to the west. Keep dock, NPC, pickup IDs
and generated positions stable by keeping the legacy generation span and seed.

| West to east | Proposed x | What players can see and do |
|---|---:|---|
| Breakwater | −260 | Low stone wall, boarded amber-roofed forge and barred rock mouth. Sail up to the landmark and fish in the Shallows. No new dock action. |
| Lantern Harbor | 470 | Same dock, shop, characters, repairs and fuel. |
| Beacon One | 1,940 | Same landing and Visit Pell. Its weak blink and the reward for lighting it retain their existing states and current. |
| Coral Mesas Lagoon | 3,600 | Sheltered coral-pink inlet, with open fishing water. Mira and Ondo retain their 0.6.2 locations and behavior. |
| Moonglass Flats | 5,650 | Low pale dome and boarded Moon Observatory with a readable silhouette. Keep night fishing. |

Landmark coordinates refer to the sailing position at the stop; keep existing draw offsets for
the two old docks. Treat a stop as local within 150 units, breaking equal distances by the ordered
stop table. Use the existing zone name in open water. The 0.6.2 full-input, restored base engine
starts at 92 units/s, so the four neighboring legs have about 8, 16, 18 and 22 seconds of base
cruise before acceleration, current and other modifiers. Keep the existing speeds and fuel/wear
rates. Keep the existing tarp onboarding and the temporary engine-patch limit at x = 2,110 (Tobi
can patch it on day one). The west stop is reachable after uncovering the Kettle; the east two
stops are reachable after the patch, without lighting any beacon. Where the patch blocks an ETA,
show the local engine limit and repair hint instead. Future open-ocean arcs use their own playtests.
Record landmark visibility, return travel, fuel and first-attempt docking in the home waters.

#### Ring bar, chart and controls

- At sea, a three-cell night-glass bar shows the nearest reachable known stop left, the Kettle's
  current stop or zone in the center, and the nearest reachable known stop right. A stop in the
  center is omitted from the side cells. Where a direction has no reachable stop before fog, show
  an unnamed “Fog” edge and its estimated time. The engine limit reads “Engine limit” when
  applicable. Use arrow glyphs with text and a fixed boat mark. Use full names on the chart and
  readable short names in the bar (for example “Mesas Lagoon”, or “Flats” at larger text sizes).
- Show a cruise estimate at full lever using the Kettle's engine, skill, load, fuel state (a worn hull no longer slows the Kettle since 0.6.3.2)
  and known route current. Use the effective current only for the portion of the trip it covers. Temporary
  dolphin assistance, throttle position, braking and idle time are outside the estimate.
  Round up to seconds below 60, then to whole minutes, with “< 1 s” just before a fog edge.
  Use “Turning back” in the blocked direction during the turn and “Engine limit” without an ETA
  if the patch blocks travel. Update only on display changes, with no live announcement for each
  elapsed second. On a directional goal the existing ★ ribbon uses the same reachable direction
  and estimate; retain the existing local goal wording and omit direction for a local or non-spatial
  goal. Once both directions open in a future arc, choose the shorter navigable direction.
- Place the bar immediately below the lowest of the ribbon/meter stack (including “Fuel low”) and
  the porthole/helm captions, separated by 8 px. Use a minimum 44 px height and safe-area side
  margins, with a 440 px maximum width. On short landscape screens align the bar at the right with
  a 340 px maximum so the Kettle's roof remains tappable. At 560×283 use a compact strip beside the
  meters to keep people at the dock in reach. The bar grows for Large/Larger text and may use shorter
  display names. Keep the full names in its accessible label. Give the existing zone banner space
  below the bar; move it to the existing message slot on short screens if the two would overlap.
  Keep the ring bar visible through a sideways/PC toast, which owns the ribbon slot. In portrait,
  keep messages in the existing paper-toast area. Hide the bar during casting, in the cabin and
  under modal panels so the fishing display and sheets have their full space.
- The entire bar is one Chart button (tap, Tab then Enter/Space). Side cells are information.
  Preserve the clock, ribbon, helm and M shortcuts, the left/right keys, the analog lever and
  the existing Dock confirmations. Focus returns to the entry control when dismissing the chart.
  The chart is paper with a drawn ring, a solid bottom arc with five labeled stop icons, patterned
  unnamed fog continuing at both ends, and “?” inside. Keep ★, the Kettle, Beacon One's lit current,
  visible fish hotspots, voyage event markers and Ondo where eligible under existing rules.
  On a narrow sheet provide an ordered five-stop legend and a text equivalent for map markers;
  the chart and its labels issue no steering commands.

#### Fog, sound, first use and visible change

- Proposed steering limits are x = −620 and x = 6,100. The last 240 units at each end blend from
  wisps to dense pale lilac fog in the outward direction. Reduce visibility ahead, dim the sky
  softly and leave the Kettle silhouette, near wake and UI readable. Use the same distance cues
  at night and in weather fog. Combine opacities with a ceiling so the vessel remains readable.
  Draw cached bands once per sea frame, over the world and below HUD/speech, outside the reflected
  near layer. Reduce motion makes bands stationary and removes extra turn roll/camera motion.
- At the hard edge, ease the outward speed to zero and face the Kettle inwards, then glide up to
  64 units back over roughly 1.2 s total (brief stop, slower return). Sufficient inward input
  hands back control at once. Holding outward cannot repeat the bounce: re-arm that side after
  neutral or inward steering and leaving its 240-unit band. Keep the hazard out of dock and
  fishing actions during automatic movement; allow normal casting once the boat settles. Account
  for normal travel before the band; moving in the band and turning costs zero fuel, hull or energy
  and earns no distance XP. Keep ordinary clock, day and tow rules (fog itself never initiates a
  tow). Preserve existing nearby pickups with their one-time IDs. Gate removal in a future release
  is data-driven and independent of the secret fog mechanic.
- On first sea use, `tips()` points to the chart (“The ring bar shows what lies either way. Tap it
  to open Wren's chart.”). At the turn, show “Too thick to see. Let's turn back.” using the existing
  paper message channel. One message per approach; on the first encounter the text is sufficient
  to explain the automatic return. Both messages stay in plain English. Neither names anything
  beyond the fog. Keep tips compatible with Show tips again.
- Keep the existing three zone tracks and Beacon One music. Add a quiet generated arrival phrase
  for each of the three new landmarks: muted low notes at the Breakwater, a two-note rising pluck
  at the lagoon, two soft high bell notes at the Observatory. Play once per arrival; re-arm on
  leaving a 220-unit radius. In fog lower the music to 65% of the configured level at the edge
  and recover smoothly outside, with a single soft airy sound during the automatic turn.
  Use existing music/effects preferences and pause behavior. Check gain and triggering
  automatically and leave the final by-ear check for the owner on a phone.
- Capture 0.6.2 before and 0.6.3 after on a phone at both fog edges, the five stops, the chart
  and the HUD at 390×844, 844×390 and 360×640. Include a low meter, an active toast, night and
  Reduce motion. The visible changes are at sea: an extended western shoreline, the forge and
  cave silhouettes, the lagoon inlet and the Observatory, and fog that thickens ahead.

#### Saves, scope and design audit

- Keep `HD1`, voyage keys and the `boatX` field as the single saved sailing coordinate. Load and
  import share coordinate validation. Preserve finite legacy positions in the old valid [0, 6,400]
  span and normalize any position outside this release's reachable limits back to the nearest safe
  side; retain valid positions inside the reachable arc, including negative x in the new western
  water. Restore a snapshot in the outermost 64 units to that 64-unit turn-back point at rest, with
  no running transition. Imported non-finite/out-of-domain coordinates are rejected. For an unusable
  local position use the existing harbor spawn as a fallback. Legacy `chart` remains the high-water
  mark for existing optional markers; a turn or seam never inflates it. Home-water landmarks are
  already known on Wren's chart, so there is no new visited collection. Add only the one-time
  ring-tip flag under `S.tips`, default unseen for old voyages; keep fog, sound and input runtime-only.
  Preserve inventory, restoration, quests, pets, progress and all three save slots.
- No inventory items, prices, recipes, currencies or sources change. Item-web work stays with
  0.7.1. The Depth plan has no 0.6.3 content increment: preserve seven people, 13 fish, four cooking
  recipes, five crafting recipes, 18 furniture entries and zero festivals. The existing home arc
  gets a visible future cave entrance; the optional tidal
  side cave on the first **new** arc is part of 0.7.6. The quiet/awake checklist first applies to
  Hush Atoll in 0.7.6 (quiet landing and fuel can, then Beacon Night and the awake services on
  their scheduled releases).
- **Fog and access.** The temporary unbuilt-arc fog in the Sea design is a release scaffold.
  In the finished world, the Tidefolk village, Spireback and the Moonwell are the three secrets;
  the first four quiet towns are visitable when their arcs ship, before their beacons are lit.
  Beacon One stays dim until lit and does not remove either 0.6.3 edge. Lantern Harbor is the
  first stop with services; the Kettle is home. The ring remains manual without junctions.
- **Breakwater and Observatory.** The world destinations table says the Breakwater opens after
  Beacon Two; its day-one boarded art and the 0.6.3 Build plan put the shoreline on the open
  home arc. Treat the Beacon Two requirement as applying to the forge and cave access. The
  playable opening follows the Build plan: Moon Observatory in 0.7.7, forge and Deep Caves in
  0.8. The story unlock still belongs after Beacon Two. The home-water time scale (seconds to
  about a minute in World) takes precedence here over the Sea's 1–1.5 minute guideline for the
  later crossings. Keep the current short legs and verify the feel.
- **Existing opening.** “Open from day one” describes the world and current restoration
  prerequisites still apply to this release. The engine patch gates the far east briefly as in
  0.6.2. The owner approved this interpretation with the spec.
  Pell's shop and Mira's move stay on their Build plan rows (0.7.1 and 0.7.2).

#### Verification and internal checkpoints

1. **Coordinate and stops.** Add a focused ring-sea browser test for positive modulo (negative
   position and both seam directions), signed distance and reachable direction with edges, manual
   steering across the seam without glitches, the opening patch, all five landmarks and both
   existing docks. Test migration and save transfer for old finite positions, negative positions,
   an invalid import, and a voyage near each edge; verify tips, other voyage slots and progress.
2. **Chart and HUD.** Add ring-UI cases for all three specified phone viewports and desktop:
   center/side handoff; correct ETA on the lit current and at an engine gate; keyboard and tap
   chart access and focus return; goal/star, event and Ondo markers; large text, safe-area insets,
   low meters, zone banner and the toast lane. Verify that cabin, fishing, Dock and ordinary
   touch and keyboard controls remain usable. Check before/after screenshots at each size.
3. **Fog, audio and polish.** Test both edges with held, released and reversed touch/key input;
   high incoming speed; no retrigger while held; no crossing, fog travel cost, XP or duplicate
   pickups; clear weather/day fog, night and Reduce motion; arrival/fog audio and mute settings;
   and the existing tow fallback. Test save/reload during the turn, first-use tip reset and return
   navigation. Run targeted tests while working, the performance suite after drawing changes,
   and the full suite at each completed checkpoint. Compare canvas calls to the existing scene
   budgets, including weather plus edge fog. Finish on PC and phone screenshots and document
   route times and fuel. Release once after the owner's release approval.

### Exploration and repeat visits

The goal is the familiar daily rhythm that makes Stardew's map satisfying. Let players learn a
place, make their own plans around it, and find a reason to return. Each stop should have a
recognisable landmark from the water, an activity worth the detour, and something that can vary
with time, tide, season, or the people there. Make clues available through existing systems such as
Wren's letters and dockside chatter. Record discovered stops on Wren's chart.

**Proposed rollout**

| Version | Exploration scope |
|---|---|
| 0.6 | Auntie Ondo's travelling boat as a changing stop within the existing waters (built). |
| 0.7 | One crossing beyond Moonglass Flats and one optional tidal cave on the way to Beacon Two. |
| 0.8 | The Deep Caves below the harbor, by submarine. |
| 0.9 | Fernwick Floats and Fernwick Reeds; anchorages for the homestead. |
| Later | One new stop per chapter, each with its own activity, as in Vision to 1.0. |

**First cave playtest.** A letter from Wren hints at a visible cave mouth. At low tide the player can
dock and visit one chamber, find shells or a note, and discover a reason to come back. At high tide
the outer cove stays available for fishing. Any visit already started keeps a safe exit, and missing
the tide costs nothing. Keep the clue optional for Beacon Two. Start with a dock interaction and
one small visit area, in line with the panel-first approach to settlements.

Check on a small phone in portrait and landscape, and on keyboard. Can a player spot the entrance
from the boat, understand when it opens, dock without overshooting, and find a useful alternative at
high tide? Test a reload near the cave, a tide change during a visit, and Beacon Two progression
without entering the cave. The exact location, tide window, finds, and presentation are playtest
choices. Other between-town stops can grow from the same pattern after the first crossing works.

### Exploration that pulls you on (decided 8 December 2026)

What keeps players in Skyrim, apart from its story, is curiosity that always pays off, at their own
pace. We take its loops, not its size, and keep them light (never overwhelming):

1. **Something on the horizon.** The far layer always shows the silhouette of somewhere to go next (a
   lighthouse, an islet, a wreck), so the player wants to sail toward it, and finds other things on the
   way (0.7.6).
2. **No empty stretches.** On every route something can be found every 30 to 60 seconds of sailing: a
   wreck, a rock pool, a flock of birds, another fisher, a bottle (0.7.6, then every new route).
3. **Small stories at sea, without markers:** an empty raft with a note, words on a buoy, an old boat
   moored alone. A few lines each, found, never assigned (0.7.6 on).
4. **Experimenting in the galley,** like Skyrim's alchemy: mix ingredients to discover a recipe, which is
   then saved; a wrong mix gives a plain dish, never waste. Every ingredient becomes something to try
   (the item web), and recipes still also come from friends, letters and Ondo (0.7.1).
5. **Side caves with a whole shape:** a way in, something inside, a unique reward at the end and a
   shortcut back out (the tidal cave in 0.7.6 first).
6. **Rumours at the night cook's stall,** like an innkeeper's: a hint of a place, a fish or a legend,
   once a day if asked (0.7.2).

### Three layers: up, along and down (decided 10 December 2026)

A 2D game can still feel wide. Exploration goes three ways, each small and full, never endless:

- **Up:** the **beacon towers** can be climbed; from the top the chart around them fills in and the
  horizon shows the next place to go (from 0.7.6, Beacon Two first; Beacon One gets its stair in the
  same version). The Kettle's mast gets a **crow's nest** (0.7.7): climb it at sea to see further ahead
  for a moment. Towns are built in **tiers** with stairs and ladders (upper walkways, a roof garden, a
  lookout), from the first dock street in 0.9 on (`docs/design/world.md`, Every place worth returning
  to).
- **Along:** the routes of the chart (above).
- **Down:** dive sites, diving and the Teacup (below), and the Deep Caves.

### Under the sea: dive sites, diving and the Teacup (decided 10 December 2026)

Replaces the earlier long-term proposal (a dive bell at one wreck, then a submersible).

**Dive sites, not a second world.** The seabed is not as wide as the surface. Each route has one or two
**dive sites**, marked by a special buoy, plus one by Lantern Harbor: about 10 to 12 by 1.0. A shallow
site (diving) is 2 to 3 screens wide and 1 deep; a deep site (the Teacup) 2 to 3 wide and 3 to 4 deep.
Reef or cliff walls close the edges, so no one swims off and gets lost.

**The Kettle can't be lost.** Every dive starts from the Kettle anchored right above the site, with a
guide line hanging down to it. Surfacing always returns the player to the Kettle, and a "Back to
Kettle" button works at any time. The Teacup is lowered from the Kettle and comes back to her too.

**Two ways down, two different jobs:**

| | **Diving** (snorkel, then helmet) | **The Teacup** (the submarine) |
|---|---|---|
| Role | The hands: shallow, close, by hand | The reach: deep, dark, far |
| Gets | Small critters with a hand net (crabs, seahorses, sea cucumbers), shells, pearls, seaweed | Deep fish shoals with the rod (the same fishing mini-game), scans of large creatures and legends, deep salvage |
| Fish | **Never.** Fish come only from the rod, so diving never replaces fishing | Only with the rod, at deep shoals |
| Limit | Depth only; no oxygen meter; uses energy; tired means a safe return to the Kettle | Hull, lamp, pressure; upgrades open each band |
| Controls | Free in four directions, the same as the Teacup | Free in four directions |
| When | From the Kettle in 0.10 (the hold's dive room, `docs/design/building.md`, One Kettle, which also reaches the raft's underwater pens) | 0.8: free movement and a small seabed under the harbor; then each chapter adds its route's sites |

One **Diving** skill covers both. The Teacup's claw arm is dropped: what it would grab is the diver's
job. Each later chapter adds its route's sites and one key Teacup upgrade (a brighter lamp, the pressure
hull, the drill, the sonar, the propeller), at most one new track per version as always. The **Deep
Caves** stay the combat "mine" (below); dive sites have no monsters.

**Bounded depth, in bands:** shallow (diving), twilight (the Teacup), midnight (the pressure hull), and
the Trench (after 1.0). Each site shows "Explored 80%" on the chart. Only the Deep Caves' floors go on
without end, and only after the ending.

**Never empty: location kits.** Every site is built from the same small kits, repeated on purpose, so it
is easy to make and never lonely:

- **Wayfin song-stones**, the repeated monument: each holds a few notes of the Wayfin song; collect a
  route's notes to open something there (a hidden grotto, a legend, a memory of Wren).
- Wrecks in three sizes, air-pocket grottos, Tidefolk lantern posts (lights to find the way, never
  shrines), coral and kelp gardens, glowing vents, pearl beds, old research posts.
- **Density:** something to find every 15 to 20 seconds. At least one song-stone, one wreck, one shoal,
  one critter patch and one small story per site.
- **Each day is a little different:** shoals move, currents follow the tide.

**Who is down there** (no new people, except one Tidefolk child; see below):

- **Juno's salvage contracts** (chapter 5) and **Anwen's research buoys and scans** (from chapter 1).
- **The Wayfin calf** swims alongside and guides the player to song-stones.
- **An old turtle** who shows the way at the first sites.
- **The Tidefolk** (`docs/design/world.md`, The Tidefolk): glimpses from 0.8, their village in chapter 6.

**Missions under the sea:** salvage, research, freeing creatures caught in old nets, lost things to
return, secret notes and legends.

### The Tidefolk at sea and on land (decided 10 December 2026)

See `docs/design/world.md`, The Tidefolk: their village under Kelp Cathedral, their life on land, the
clues before chapter 6 and the named Tidefolk child.

### The Deep Caves

**Deep Caves: submarine combat and sea companions (decided with the owner, 8 December 2026).**
Inspired by the feel of Stardew's mines (not its content). Not the same as the 0.7 tidal cave, which
is a calm stop on the surface route.

- **Loop:** the submarine goes down a sea cave floor by floor. Each floor is a small cave with
  monsters, rocks and coral to break for materials, salvage chests and the way down. Deeper floors are
  harder and pay better. Every 5 floors a stop you can start from next time; every 10 floors a boss
  with clear attack patterns (for example a giant crab, an ink octopus, a lightning eel).
- **Health is the Hull** (decision 14: no new resource). Hull at zero tows the submarine home; what
  you carry is kept. No game over.
- **Controls:** shooting is **automatic** on every device: the submarine aims at the nearest target.
  Phone: move with the left thumb, hold the fire button to keep firing, a second button for the special
  weapon. PC: WASD or arrows to move, `Space` to fire, `G` for the special weapon.
- **What can be shot: only monsters and cave creatures.** Ordinary fish are never shot; they stay
  with the fishing mini-game, so fishing keeps its value. Caves have their own creatures and finds.
- **Weapons**, each upgradeable (damage, fire rate, a special effect): Harpoon gun (single strong
  shot, the first weapon), Bubble blaster (spread, for swarms), Sonar pulse (a ring that stuns),
  Flare (lights dark caves, scares light-shy creatures), Torpedo (very strong, ammo crafted from cave
  materials).
- **Submarine upgrades:** stronger Hull, faster engine, brighter lamps, more cargo. Paid with coins and
  cave materials, at Tobi's or a new submarine dock. The loop: go deeper, better materials, a stronger
  submarine and weapons.
- **Sea companions, bought** through Mira (decided 10 December 2026; earlier an aquarium shop), and they level up as they
  come along. They ride in the submarine; how they relate to the pet places aboard (0.6) is settled
  when the version is planned.

  | Tier | Examples | Role |
  |---|---|---|
  | Common (cheap) | lantern fish, seahorse | picks up loot, lights the cave |
  | Middle | turtle, small octopus | slowly repairs the Hull, inks enemies |
  | Rare | reef shark, electric ray | attacks, shocks swarms |
  | Top | **Megalodon** | big attacks, small monsters flee |

  The Megalodon is expensive **and** only offered after beating a deep boss, so it feels earned. It may
  get a Lumora name and look so it feels like this world's own creature.
- **Start small:** a prototype with 10 floors, one boss, 2 weapons (Harpoon gun and Sonar pulse),
  4 monster kinds and 2 common sea companions. The owner plays it on a phone; if it is fun, grow it
  toward more floors, weapons, companions and the Megalodon.
- **Watch:** canvas budget underwater (cache cave tiles and creature poses), Reduce motion for
  shakes and flashes, tap targets and buttons on a small phone, readable telegraphs before attacks.
- **When:** 0.8, chapter 2 (the Teacup), floors 1–10 (Copper). Floors 11–20 (Iron) come
  with 0.10 (decided 8 December 2026), floors 21–30 (Silver) with Saltmarrow in 0.12, and endless
  floors after the ending.
- **Where (decided 8 December 2026):** under the old breakwater cliffs between Lantern Harbor and Beacon
  One, closed by rubble since the Quiet; the mouth opens in chapter 2 when Tobi finishes the Teacup.
  Close enough for a short dive every day, like Stardew's mines. The caves are their own scene, like the
  cabin: each floor is a small cave seen from the side, and the Teacup moves freely in it.
- **Story:** the monsters are creatures twisted by the dark of the Long Dark (Vision to 1.0); bosses
  guard song-shards, pieces of the Wayfin song. The calf senses song-stones and guides the Teacup.
  The Megalodon keeps "Megalodon" as a working name until it gets a Lumora name and look.

## Where every material comes from (decided 8 December 2026)

In Stardew the player always knows where to go: wood from trees with the axe, stone from rocks with the
pickaxe, fibre from weeds, Robin's shop when short, machines later. Until 0.6.0 almost every basic
material here came from one place: 30 random floating finds a day. From 0.7.1 every basic material has
**four ways in**:

1. **A main source** worked with a tool, reliable and renewing (like chopping trees).
2. **Random finds**, a bonus (floating finds, Pip, fishing junk, cave chests).
3. **A shop fallback** at a fixed, fairly high price, so a shortage is never a wall.
4. **Automation later**, so the late game is about choices, not grinding.

| Material | Main source (tool) | Random finds | Shop fallback | Automation |
|---|---|---|---|---|
| Driftwood | Log jams on island shores, pulled free with the boat hook; they come back every few days | Floating; many more the morning after a storm | Tobi | An anchor net while anchored (0.9) |
| Scrap | Wrecks at route edges, worked with the hook, later the crane | Floating, cave chests | Saltmarrow | A salvage crew (late); the Furnace turns it into scrap bars (0.8) |
| Sea glass | Shards in rock pools at low tide, richest on the Flats | Bottles | Coralcourt | A glass-bloom pot from the Flats that grows a shard every few nights (0.9) |
| Kelp | Kelp beds cut with the kelp sickle | Floating | Marisol | Kelp lines under the homestead (0.10) |
| Shells | Barnacles scraped off the hull, rock pools | Floating | Not sold: always found | Oyster cages (0.10) |
| Sea moss, guano | Upkeep on the Kettle (deck and roof) | The turtle's finds | Not sold | None needed: by-products |

- **Every area has a signature material**, most common there, so the player learns "need glass: the
  Flats at low tide". New areas keep the rule (each town's local find, `docs/design/world.md`).
- **Weather and tide matter**, like rain in Stardew: a storm washes driftwood up, low tide opens rock
  pools, fog brings more bottles.
- **Better tools give more**, as the Copper scraper already does.
- **No stone:** driftwood and scrap bars do stone's job in building (Build catalogue); no new basic
  material is added for it. Cave metals follow the material ladder (`docs/design/building.md`).
- Numbers (how many per log jam, how fast they return, shop prices) are set in each version's spec and
  tuned by the economy simulator (0.7.1).

**When:** 0.7.1 the table's first column for the Shallows and the harbor (log jams, barnacles, kelp
beds), storm wash-ups and the shop fallbacks; 0.7.6 wrecks and rock pools on the first routes; later
places add theirs as they open.

## Sailing speed

The engine patch already opens the waters past the Shallows. The Tidal engine already raises base
top speed by 35%. Cruising along a lit Lantern Route gives a speed boost and uses no fuel.

**Proposed for the 0.7 route playtest.** Give the Tidal engine a **Throttle Up** control
for open crossings. Hold it to sustain a higher speed at extra fuel cost and release it to cruise.
Cruise is the comfortable pace for spotting finds and
lining up for docks. Keep the dock prompt easy to catch when approaching at speed, support touch
and keyboard, and keep the same braking and control feedback with Reduce motion enabled. Running
low on fuel follows the existing sailing rules.

**Engines and boosts (decided 8 December 2026):**

| Engine | Speed | Comes with |
|---|---|---|
| Sputter engine | 1× | The start |
| Tidal engine | 1.35×, uses less fuel | In the game |
| Current engine | 1.6× | Copper Refit (0.8) |
| Gale engine | 1.85× | Iron Refit (0.10) |
| Moon engine | 2.1× | Silver Refit (0.12) |
| Song engine | 2.4×, rides the beacons' light | Gold Refit (0.13 to 0.14) |

- **Current lanes:** visible streaks on the sea give free speed to whoever steers into them.
- **Sails:** on windy days the Kettle's mast carries a sail and sails without fuel (ties to weather).
- **Beacon flare:** sail straight to a lit beacon, like Stardew's totems.
- **High-speed travel:** floating finds are out of reach at boost speed. Keep the dock prompt easy
  to catch and soften speed effects with Reduce motion.

### Turbo

**Decided 9 December 2026.** A Sailing skill unlocks a dedicated **Turbo** button at sea. One tap
gives a short burst of acceleration, most useful from low speed after a stop or in a patch of adverse
current. The bow lifts slightly, the wake stretches, and the Kettle glides briefly as it slows.
With Reduce motion, use the wake and sound to communicate the burst. Braking stays responsive and
Dock takes priority near a landing.

- Each successful activation spends a small amount from the normal fuel tank, including on lit
  Lantern Routes where cruise is free. Reuse the existing fuel meter.
- The button dims until the burst and glide are over. Attempts while it is dimmed, or with too
  little fuel, leave the tank unchanged.
- Turbo and Throttle Up do not stack. If the player keeps holding Throttle Up during a burst, its
  speed and extra fuel use resume after the burst and glide. Otherwise the Kettle returns to cruise.
  Use Turbo for acceleration and Throttle Up for sustained speed.
- **Beacon Flare** stays the crafted fast-travel option to a lit beacon. Turbo is a skill and uses
  the fuel tank. It replaces the earlier concept of a crafted kelp-oil boost.

**Prototype example:** after collecting driftwood, the Kettle is nearly stopped. Tap Turbo at 40 fuel
and immediately see 37, then feel the burst and glide. Holding Throttle Up carries on after the boost.
Start by testing a 1–2 second burst and a cost of 3 fuel per use. The cost, duration, Sailing unlock
level, and control binding are for the sailing spec and playtest. Support touch and keyboard.

Compare the same crossing at cruise, with Throttle Up, with Turbo after a stop, and on a lit route.
Measure travel time, fuel used, missed landmarks, and docking on the first approach. Compare holding
Throttle Up with repeated Turbo taps across open water. Throttle Up should be the practical choice
for maintaining speed. Check that a rejected tap uses no fuel and that braking or docking after a
successful activation does not charge a second time.

### Everyday sailing checks

- **The trip out gives the player a choice.** Test a visible optional stop linked to the route's
  tide, weather or local activity. Keep the direct trip available when the player has a destination.
  Returning along a known route should work with cruise and a stop when the player wants one.
- **Docking is predictable at speed.** Test whether the player can see the destination and
  catch the Dock action on the first approach at cruise and after using Throttle Up or Turbo. Compare on
  a small phone and with keyboard controls. Count failed approaches separately from travel time.
- **Fuel gives advance notice of a choice.** Start tuning with a full basic tank covering one
  ordinary local round trip at cruise and one short detour, without an engine upgrade or a free
  current. Compare that with a longer crossing and Throttle Up. Try a simple return-range hint
  on the chart. Record forced refuelling stops and whether a low-fuel player understands the tow-home
  fallback. This is a test target. The actual reserve and costs come from the route playtest.

## Fishing

Cast, and the camera drops into an underwater cross-section: lower the line through depth bands, watch
silhouettes that move in their own ways, then reel against a tension bar. On a full moon fish fight
harder and rare ones rise. Every species has size and quality stars in the logbook. *Later:* overnight
nets and crab pots, spear dives, an anchor mode where nets fill slowly. The legendary
fish is Ama's Daughter (abyss, full moon, once a year).

**Fish come only from the rod (decided 10 December 2026),** from the Kettle or from the Teacup at deep
shoals; diving never catches fish, so fishing always stays the way to get them.

**Easier and better fishing (decided 10 December 2026).** The mini-game has three ways to lose a fish
today: hooking too late, the line snapping under tension, and the fish slipping away. Fishing is the
first thing the player does every day, so it must feel good from the first cast:

- **Common fish are forgiving:** a wider window to hook, and the line does not snap early in the game
  (0.6.2).
- **The challenge is kept for rare and legendary fish,** so "I got it!" still means something.
- **Losing a fish costs nothing:** the bait is not used up; cast again.
- **"Relaxed fishing"** in the settings menu (0.6.2) for players who want it fully calm.
- **The Fishing skill makes it easier,** for example small fish are caught at once at a high level.
- **Richer catches:** quality stars, size and tackle that changes the game (already planned).

## Painted visuals · 14 December 2026

Use painted cloud banks behind landmarks. Preserve the live mirror, weather, moon phase and reduced motion. See [art direction](art-direction.md).
