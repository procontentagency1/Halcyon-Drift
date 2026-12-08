# Handoff: Halcyon Drift

Status as of 8 December 2026. Read `AGENTS.md` first for how the code works and the rules.

## Where things are

| What | Where |
|---|---|
| Playable alpha (published from this folder) | https://claude.ai/artifact/GtonJRd9FL6bnGZU2v4EBf (artifact slug `80b4d78e-0b39-400c-8771-cef963c35f66`) |
| Design document (source of truth for design) | https://claude.ai/artifact/JbY2DbQLrEmzZaLXaLQcgE (slug `8e7dc344-4e00-48ab-9fc7-b7b862cc4837`), currently v0.7 |
| Code | this folder: `index.html` and `js/` (22 script files) |
| Tests | `tests/`, run with `npm test` |

The game artifact is **public** (anyone with the link): every republish must pass `shared_live: "public"` and
`artifact_title: "Halcyon Drift Alpha"`. The design document is private. Publish only `index.html` and the files in `js/`.

## Version history

- **0.1–0.3** The sea in three zones, sailing, the fishing mini-game, the harbor (Marisol's shop,
  Tobi's slipway), the cabin with cooking, crafting and decorating, friends (Marisol, Tobi, Old Pell),
  skills, Beacon One and its lighting, map, logbook, day summary, requests, generative music,
  the first-voyage guide, reduced motion, phone layout.
- **0.3.1** Performance: sprite cache, cached people poses, half-size reflections, adaptive quality.
  About 10× fewer canvas calls per frame with the same look.
- **0.4 Legacy** The game now starts with Grandpa Wren's letter and a wrecked Kettle:
  - Opening: letter, Marisol's welcome scene, tarp over the boat, five piles of clutter in the cabin
    (each gives something), a boarded-up upper floor.
  - Restoration at Tobi's slipway, one job at a time, finished overnight: open the galley (needed to cook),
    patch the engine (until then the Kettle cannot leave the Shallows), re-plank the hull (until then
    repairs stop at 70), rewire the mast lamps.
  - Upkeep: barnacles, moss, snagged driftwood and guano appear on the boat, 2–3 per night, at most 8.
    Tap to scrape (2 energy); each gives a material. Many barnacles slow the boat a little.
    Self-patch the hull with 2 driftwood (+10, up to 80) from the logbook's Kettle tab; Tobi repairs to 100.
    The scraper can be upgraded twice (Copper, Brass).
  - Garden: 4 roof pots (tend anywhere) and a 24-spot raft beside the harbor dock (tend when stopped at
    the harbor). Five Bloomtide crops, seeds at Marisol's with a "won't ripen in time" warning.
    A crop grows one day per watered day. Guano fertilizer: one day faster. Moss compost: 50% chance of one extra crop at harvest.
    Season turn: crops still in the ground wither into sea moss, with a 3-day warning.
  - Old saves load as a fully restored Kettle and get the pots, the raft and 10 radish seeds as a gift.
  - Tests moved into `tests/` with one runner; `AGENTS.md` and this file added.
  - Code split from one `game.js` into 20 files in `js/`, formatted with Prettier; no change for players.
  - Fixes from playing on a phone: the net on the deck could not be cleared on small screens, and the
    screen flickered when auto quality changed resolution (tests in `tests/06-small-phone.test.js`).
  - On phones held upright, the tip card now sits low on the screen so it never covers the boat.
  - Cabin speed: the cut-away cabin is drawn once into the sprite cache and only what moves (stove flame,
    tank fish, lamp glows) is drawn each frame: about 45% fewer canvas calls. Below 20 fps the game now
    takes two small steps per frame, so a slow phone no longer plays in slow motion. Deck debris is no
    longer drawn on the cabin floors (it could not be scraped from inside).
  - Controls reworked (tests in `tests/07-controls.test.js`):
    - `actions()` in `13-loop.js` lists what is in reach, nearest first. The big button runs the first;
      a small pink button above it runs the second (`G` on a keyboard). So Dock no longer hides Cast near
      the harbor, and Clear no longer hides Sleep at the buried bed.
    - In the cabin the Cabin button reads Go out. The big button hides when nothing is in reach, so it can
      no longer throw you outside by accident.
    - Friends are tappable (`friendTap` in `16-friends-days.js`): Marisol opens Friends, Tobi or his shed
      opens the Slipway (now with his chat and gift card on top), Old Pell opens his tab. A speech bubble
      shows over friends who have not been chatted with today. Tapping the boarded-up galley asks Tobi.
    - Tap order: the Kettle's own things (junk, furniture, debris) first, then friends, then the rest.
- **0.5.1 Lively Harbor, part 1 (current)**
  - Pacing like other farming games (tables in `02-data.js`): skill levels need 100, 300, 650, 1,150,
    1,900, 3,000, 4,600, 6,900 and 10,000 XP in total, so level 5 comes around day 5 of steady fishing and
    level 10 after about two seasons. Hearts need 30, 70, 120, 180, 250, 340, 450, 580, 730 and 900 points.
    A chat gives 10, gifts 40 / 20 / 8 / −10 (loved / liked / other / disliked), at most one gift a day and
    two a week per friend. A friend not chatted with for 3 days drifts 4 points a night, never below the
    hearts earned. Sailing XP: 1 per 50 units and 2 per pickup. Older saves keep every level and heart
    (converted once; `S.pace`).
  - One friend card for everyone (`npcCard` in `16-friends-days.js`): a short card at each friend's place
    (Marisol on Sell, Tobi on the Slipway, Pell on the beacon tab), the full card in the Friends tab.
    Panels opened from a tap scroll to and highlight what was tapped (`focusIn`); the boarded-up galley
    goes straight to "Open up the galley". New panels open at the top.
  - Life (`12b-life.js`, data in `03b-life-data.js`): friends follow a daily routine (Marisol sweeps the
    dock at midday, Tobi hammers at the slipway and takes lunch at Marisol's fish tank, Pell fishes at
    dusk) and say short lines out loud that notice what you have done. Pip the lantern crab wants
    breakfast each morning (kelp, or the cheapest fish), sometimes finds something the morning after,
    follows you indoors, sleeps by the bed at night and dances after a great catch. Gulls perch on the
    harbor lamp and the mast and fly off when the Kettle rushes past. The harbor cat naps on the crates
    (the start of the cat's story in 0.6).
  - Tests: `08-pace-and-cards`, `09-life`.

## What comes next

The owner reordered the roadmap in December 2026: the world should feel alive before farming grows.
One version is one theme; each is built in parts, and each part is tested and published on its own.

1. **0.5 Lively Harbor** (in progress)
   - 0.5.1 Foundations and life: **done** (see Version history).
   - 0.5.2 Surprises: simple weather (clear, cloudy, rain, morning fog; small effects on fish and the
     garden), one random daily event (dolphins to follow, a message in a bottle, a short rain, a stranded
     fisher to tow, a fish swirl, rare fish in fog), and Juno the gull postie, who leaves a letter in the
     Kettle's mailbox each morning: lost letters from Grandpa Wren (a collection in the Log), requests,
     invitations, Tobi's funny bills.
2. **0.6 Friends and pets.** New friends: Auntie Ondo (a travelling trader boat at sea twice a week:
   recipes, rare seeds, furniture, barter) and the twins Kiki and Bas (dock games and small challenges).
   Heart events up to 8 hearts. Pets, two ways:
   - Story pets, free and one of a kind with a special trait: the harbor cat (feed it for a few days and it
     moves aboard; brings morning "gifts"), one of Tobi's dog's puppies (offered at a good friendship;
     barks at rare fish and floating finds), a sea turtle rescued from a net in a daily event (guards the
     roof garden from pests, finds shells).
   - Adoption: an adoption house at Lantern Harbor run by **Mira**, a cheerful animal lover. "Adopt", not
     "buy", with a small donation in TM. Pick kind and colour (cats, dogs, turtles; later rabbits, a parrot,
     harbor chickens); the residents change weekly. Adopted pets give small general bonuses; special traits
     stay with the story pets. Auntie Ondo sometimes brings a rare one (a sea parrot that repeats words).
   - Rules: pets never die and never run away; you name them; pet beds, kennels, a small pond as
     furniture; the number aboard is limited by the Kettle's space (2 at first, more as she grows);
     extra pets can stay with Mira and come back any time.
3. **0.7 Festivals.** Friday night market at the harbor, Sunday fishing contest, the Bloomtide Flower
   Festival on day 14 (boat beauty contest, a petal-catching mini-game, exclusive furniture), and a
   calendar in the Log.
4. **0.8 Garden** (was 0.5). Crops for the other three seasons, raft growth (more rows sideways),
   sprinklers or a watering upgrade, Farming skill with level-5 and level-10 specializations (respec at
   Beacon One for about 1,500 TM). Its crops feed the festivals, markets and requests.
5. **0.9 Ranch** (was 0.6). Original sea creatures with familiar roles: Puffhens (eggs), Milk snails
   (milk), Fluffrays (fluff). Coops and pens are raft buildings bought from Tobi.
6. **1.0 Floating homestead** (was 0.7). The Kettle grows: at most 3 floors, each narrower than the one
   below, with terraces. More raft buildings.

Design rules for the life features: every daily chore is optional and never punished; a few events done
well beat many flat ones; every tap gives something back (an item, a line, a laugh, a bit of story).

The design document has the details, numbers and the reasons behind each decision. It does not have the
new order above yet: update its build order and progress section. Ask the owner before changing a
decision recorded there.

**Done before 0.5:** the old single `game.js` was split into 20 files in `js/` and formatted with
Prettier. The split was proven to change nothing: at 51 checkpoints (PC, phone portrait, phone landscape,
with a frozen clock and fixed random numbers) every canvas pixel, all HUD and panel text and the whole
saved state were byte-for-byte the same as before, and all tests passed.

## Known issues and limits

- Only Bloomtide crops exist. In the other seasons the seed stall says seeds arrive with the next update.
- On a phone held upright, toasts sit on top of the top-left chips for a few seconds. The game suggests
  turning the phone sideways; landscape has no overlap.
- Debris and raft taps are small on phones in portrait. Taps snap to the nearest spot within 24 units,
  and the garden is played through a panel of big buttons, which works, but landscape is nicer.
- The design document's progress section still lists 0.4 as planned, and its build order is the old one;
  update both (see What comes next).
- The drawing files (07, 08, 09) are long, because art is drawn in code. Find things by function name.

## Decisions already made (do not reopen without the owner)

- Inherit Grandpa Wren's wrecked Kettle with medium damage and a restoration track.
- Land is a raft moored at the harbor that grows sideways, plus roof and terrace pots.
- Animals are original sea creatures with familiar farm roles.
- Season change withers crops (like other farming games), softened three ways: the seed stall warns,
  a 3-day warning, and withered crops become compost.
- Specializations at Farming 5 and 10, changeable at Beacon One.
- Upkeep is light: four debris types, small penalties, never a fail state.
- The Kettle grows to at most 3 floors; the raft is the farm.
- Friendship only, no romance. Co-op later.

## Backups

Before each larger change the previous code was kept in the working session's
scratch folder; that folder is temporary. Each published version is kept in the artifact's history, so
the safest rollback is to republish an earlier version from there.
