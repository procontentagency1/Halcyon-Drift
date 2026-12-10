# Halcyon Drift design: World, story and people

Part of the design; the index, the Vision and the Build plan are in `docs/DESIGN.md`, the Decision log in `docs/design/decisions.md`.
The world, its story, every person, every place, Wren's writings and the values the game carries (Faith and kindness). The rules of `docs/DESIGN.md` apply here: change a decision only with the owner, note the
date, and add a line to the Decision log.

## World and story

**Lumora** is an ocean planet with a giant pale moon, **Ama**. Settlers built floating towns joined by
the **Lantern Routes**: glowing currents kept bright by seven beacons. Forty years ago the beacons went
dark in **the Quiet**; towns drifted apart and trade dried up. The money is plain coins.

**You** arrive to claim what your grandfather **Wren** left you: the Kettle and the garden raft. Grandpa
Wren (he/him) was a beacon keeper who never stopped trying. The Kettle has sat under a tarp for years.
His logbook has blank pages and a chart with seven circles.

**The goal:** relight the seven beacons with the keepers, one at a time, so the Lantern Routes glow and
the towns can visit again. Each beacon wakes a town (Quiet towns, below). No deadline, no way to fail. A lit
route is a current that makes the boat faster and uses no fuel.

**The Lantern Festival** is held at the end of each year (end of Winter), and every beacon you have
lit makes it brighter.

**The story** is "Love lets go" in Vision to 1.0 (`docs/DESIGN.md`): the **Wayfins**, huge gentle whales
whose old migration paths are the Lantern Routes, vanished when every beacon failed in the storm of **the
Long Dark**. Wren left a lost Wayfin calf in the player's care; lighting the beacons calls her family
home. The **Tidefolk**, a shy amphibious people, keep the Wayfin songs and have avoided people since the
Long Dark. The ending is no fight: the beacons sing, the Wayfins come home, and the festival lights the
whole sea.

### The shape of the world (decided 10 December 2026)

The foundation every other section builds on. Written after an audit with the owner showed that the
relation between beacons, routes and towns was never stated, that the start was too narrow and too
centred on the harbor, and that "seven chapters in order" felt like an RPG campaign, not Stardew.

**Two principles:**

1. **The Kettle is home; there is no centre.** The player sleeps, cooks, farms and works aboard,
   wherever they anchor (sleeping in the cabin's bed already works anywhere). Every place is a port of
   call with its own job. Lantern Harbor is the first and largest town, like Pelican Town, but not the
   one place that matters. Where the Kettle anchors tonight gives a bonus tomorrow
   (`docs/design/homestead.md`); Penny's letters reach her anywhere; the shipping crate (0.7.5) sells
   from anywhere at the base price, while towns that want a good pay more.
2. **Beacons are our Community Center.** A beacon is lit by filling its **supplies** (Wren's logbook
   pages: fish, crops, meals, cave materials), whenever the player chooses. Full supplies bring
   **Beacon Night**: its town wakes up, its current lights, the
   calf grows, and the story scenes for it play. Story scenes come by themselves (arriving in a town,
   lighting a beacon, hearts), as Stardew's events do, never as a chain of tasks. The player sees
   **"Beacons 3/7"**, never the word "chapter", which stays a working term for the design and the
   releases. No time pressure: a relaxed player may take two or three years; the calf always waits.

**Order:** Beacon One → Beacon Two → **Beacon Three and Four in either order** → Five → Six → Seven →
the Moonwell. Only the climax is fixed, because its secrets build on each other. Scenes in Fernwick
and Coralcourt are written so they make sense in either order. Build versions do not change (Fernwick
is built in 0.9, Coralcourt in 0.11.2).

**How the world fits together:**

```
WORLD (Lumora)
 └─ THE RING SEA .... one loop sailed left and right by hand, with fishing zones
     ├─ SIDE PLACES ... tidal caves, rock pools, wrecks, dive sites, islets
     └─ DESTINATIONS .. along the ring, three kinds:
          ├─ the first town: Lantern Harbor
          ├─ a beacon with a town (4): Fernwick, Coralcourt, Saltmarrow, the Tidefolk village
          └─ a beacon with an outpost (3): Beacon One, Hush Atoll, Spireback
               └─ BUILDINGS inside a town: homes, shops, workshops, a square, the musholla and chapel
THE DEEP CAVES ...... under the breakwater, like Stardew's mines
THE KETTLE + RAFT ... the player's home, which travels everywhere
THE MOONWELL ........ the end of the story
```

**The sea is one ring, sailed left and right by hand** (decided 10 December 2026, replacing "a lit
half and a dark half" on each route; details in `docs/design/sea.md`, The chart: one ring of sea).
From day one the player can sail to the home waters and to **four quiet towns**: Fernwick and
Saltmarrow on the left, Hush Atoll and Coralcourt on the right. Fog wraps only the three secrets: the Tidefolk
village, Spireback and the Moonwell. At a fog edge the Kettle turns back gently, without any cost;
once Beacon Six's or Seven's supplies are complete, the Wayfin calf leads the first crossing.

### Quiet towns, not locked towns (decided 10 December 2026)

*First called "dark towns"; renamed the same day, because the difference is how lively a town is,
not how much light it has.* The Kettle's promise is "sail anywhere", so towns are never locked away.
As Pelican Town is there before the Community Center is restored, every town can be visited from day
one, and **its beacon wakes it**.

**Why the towns grew quiet.** Without the beacons nobody dared the long crossings any more: ordinary
boats stopped, families stopped visiting, regular trade dried up. Two threads never broke: **Auntie
Ondo**, who kept sailing her rounds all forty years, and **Penny**, whose gulls still carry letters.
That is how the player hears of the towns before seeing them, and it gives Ondo a warm part in the
story: the trader who never stopped (Grandpa Wren was the only one **from the harbor** who kept
sailing out, as Marisol says). The Kettle is the first **visiting boat** in years.

**Quiet is sleepy and cozy, never sad and never horror.** The art is **as bright as anywhere else**
(soft pastel, readable on a phone in sunlight); only the bustle differs:

| | A quiet town (before its beacon) | An awake town (after) |
|---|---|---|
| Day | Normal pastel colours; stalls under cloth covers, boats hauled up on the shore, no bunting, one or two people about, laundry on the lines, cats on the steps | The market open, bunting, boats out, everyone about |
| Night | A few warm windows lit; the beacon on its height unlit | Lanterns on every roof; the beacon sweeping the sea |
| Music | A soft, slower version of the town's tune | The full tune |
| People | Kind but shy of strangers ("A boat? From Lantern Harbor? Well, come in, come in") | Open; their stories and heart scenes begin |

No ruins, no ghosts, no gloomy music, no dark screens: a small town on a quiet Sunday morning, waiting,
not dying. The player feels "this place could shine", never "this place is lost". (Product rule: a sad
moment only sparks a happier one.) Art-wise the awake town is the quiet one plus overlays (bunting,
lanterns, boats, people), so each town is drawn once and cached.

**What a quiet town has:** its dock, a little fuel ("we can spare a can"), its fishing spots and its
dive site; one or two people out and about, who can be befriended from the first visit; and **one
strong reason to come from day one**:

| Town | Reason to sail there from day one |
|---|---|
| Hush Atoll | A rare-fish spot (fish found nowhere else), and Anwen's first questions about your catches |
| Fernwick | Nell's small stall with this season's seeds, a few kinds Marisol does not stock |
| Coralcourt | Ilo sells sea-glass beads for crafting and decorations |
| Saltmarrow | Juno buys scrap and driftwood at a good price |

Its other people, homes, the town's big job and heart scenes from four hearts wait for its beacon.

**What lighting the beacon brings (the reward and the motivation):**

| Every beacon | |
|---|---|
| The town wakes | Beacon Night: lanterns on every roof, music in full, everyone out on the dock to welcome the Kettle; a fuel pump at the dock |
| A current | The arc to the town gets a current, about 1.5× faster and no fuel |
| The town's big job | Its full shop, its people, homes and heart scenes; a notice post with its people's own requests |
| A visitor and a festival | Someone from the town starts visiting the home waters; the town hosts its own yearly festival day |
| The calf grows | And sings a new note of her mother's song |
| Story and mystery | The Beacon Night scene, a piece of Wren's secret, the next beacon's supplies |

| Beacon | The town wakes with | Something new to find |
|---|---|---|
| Two: Hush Atoll | Anwen's research station: the sonar, forecasts, fish research | In the home waters, the Moon Observatory, the forge and the Deep Caves open |
| Three: Fernwick | Seeds for every season and trees, the tailor, the mill | The low-tide mudflats' rare clams |
| Four: Coralcourt | Glass, lamps and windows, the painter, the aquarium | The aquarium's back room and Wren's sketches |
| Five: Saltmarrow | Salvage contracts and the crane, the engine parts, the relic market | The old wrecks at low tide, Wren's first boat among them |
| Six: the Tidefolk village | (behind fog until lit) | The singers under the sea are real |
| Seven: Spireback | (behind fog until lit) | The climb above the clouds and the Moonwell's light |

**The mystery stays.** Three places stay hidden in fog (the Tidefolk village, Spireback, the
Moonwell), and every quiet town keeps one secret that only its beacon reveals (the right-hand column
above). Wren's secret and Vale's are told a piece per Beacon Night, as before.

**Festivals are spread out too** (decided 10 December 2026), as Stardew holds its Flower Dance in
the forest and the Luau on the beach. The year's eight festivals (two a season: six in 0.7.3,
the Summer regatta in 0.9 and the Autumn show in 0.10) are spread over the home waters: at most half
at the harbor (for example the Flower Festival and the Lantern Festival; the Sharing Moon suppers are
a moon cycle, not a festival), the rest at the Mesas lagoon, Moonglass Flats and Beacon One; each
spec places its festivals. Every town that wakes adds **its own yearly festival day**, on top of the
eight: Hush Atoll a night of the glowing fish count, Fernwick a spring planting fair, Coralcourt a
glass-blowing fair, Saltmarrow a lantern-lit relic fair, the Tidefolk village a song night,
Spireback the storm-fish contest. Each is written in the version that builds the town (Hush Atoll's
with its dock street in 0.9).

**Requests are spread out too.** The request board at the harbor (like Stardew's Help Wanted) and
Vale's harbor orders (like Special Orders) stay; every awake town adds a **notice post** with its own
people's requests, so a request can be a reason to sail somewhere.

**Mystery in three levels:**

| Level | What the player knows | Places |
|---|---|---|
| Known | Visited | The home waters, and every quiet town once the player has docked there |
| Heard of | Name, a silhouette on the horizon, stories, goods from there (Ondo, Penny's letters); reachable as a quiet town from day one | Hush Atoll, Fernwick, Coralcourt, Saltmarrow |
| Secret | Not on the chart at all | The Tidefolk village (the "singers under the sea" are a fairy tale), Spireback (the seventh circle on Wren's chart is blotted with ink), the Moonwell, the sunken town of the bell legend |

**The twist at the top:** Beacon Seven stands on Spireback's tallest sea spire, above the storm clouds,
and the last chapter is a climb (the "up" layer at its peak; no flying, no magic). From the top the
player sees the Moonwell where the seven beacons' beams cross: the point Wren marked "?" on his
chart, where the lines between his seven circles meet, from day one. It lies in the middle of the
ring behind an eternal storm; on the first full moon after Beacon Seven a path of light opens to it
from the top of the ring, and after the ending paths of light open from every beacon
(`docs/design/sea.md`).

**The home waters, open from day one, with the essentials spread out** (as Stardew spreads Willy,
Marnie and Robin around the town's edges; a few seconds to a minute of sailing apart). In 0.6.3,
the opening engine patch lets the Kettle reach the two eastern stops.

| Stop | Essentials | Anchoring bonus |
|---|---|---|
| **Lantern Harbor** | Marisol (this season's seeds, basics, buys fish), Tobi's slipway (big builds: the Kettle berths there), the request board, the night cook's stall, festivals, fuel | Near friends and festivals |
| **Beacon One** | **Pell's tackle shop:** rods, tackle, bait, fuel | Near the dawn fishing spots |
| **Coral Mesas lagoon** | **Mira's animal sanctuary** (pets now, sea animals later); **Ondo anchors here** twice a moon cycle | Tropical crops grow faster |
| **Moonglass Flats** | **The Moon Observatory:** the library and museum (boarded from day one, opens after Beacon Two in 0.7.5); night fishing | Glowing crops |
| **The breakwater** | Visible from day one. The boarded forge and cave mouth open after Beacon Two in 0.8 | — |

Fuel is sold at the harbor and at Beacon One, so no day needs a refuelling errand; quiet towns can
spare a can, and an awake town has a pump at its dock. Mira moves from the harbor to the
lagoon in 0.7.2, when the harbor is redrawn as the boardwalk; Pell's tackle shop opens in 0.7.1, when
the rod leaves Tobi's.

**Every place, its people, their homes and work** (26 people and Director Vale):

| Place | Kind | Opens | People | Homes | Work |
|---|---|---|---|---|---|
| Lantern Harbor | First town (3 screens, 2 tiers) | Start | Marisol, Tobi, Kiki and Bas, the night cook, Vale | Marisol above her shop; Tobi in the slipway loft; **the night cook is the twins' mother**, and the three live on a houseboat moored at the pier; Vale in the **Beacon Guild house** | General store, slipway, the evening stall, Vale's harbor orders (the Guild house is boarded up from day one and opens in chapter 3; Vale confesses there in chapter 7) |
| Beacon One | Outpost | Start | Pell | In his beacon tower (climbable) | Tackle shop |
| Coral Mesas | Lagoon stop | Start | Mira | Her house at the sanctuary | Pets, sea companions, ranch animals |
| Moonglass Flats | Stop | Start (the Observatory after Beacon Two) | The library and museum keeper | Above the Observatory | Collections donations, Wren's writings, teaches the twins |
| The breakwater | Stop | Start (forge and caves after Beacon Two) | The blacksmith | Behind the forge | Tools, weapons, smelting |
| Hush Atoll | Outpost (B2) | Day one, quiet; wakes with Beacon Two | Anwen, the radio operator | The research station | Fish research, the sonar, forecasts |
| Fernwick Floats | Town (B3) | Day one, quiet; wakes with Beacon Three | Nell, the tailor, the miller | Above or behind their work | Seeds for every season and trees, clothes, the mill (flour, buys harvests) |
| Coralcourt | Town (B4) | Day one, quiet; wakes with Beacon Four | Sora, Ilo, the painter | Ilo lives with Sora | Glass, lamps, windows, the aquarium; furniture, wallpaper, paint |
| Saltmarrow | Town (B5) | Day one, quiet; wakes with Beacon Five | Juno, the mechanic, the salvage captain | The captain in a beached hull | Salvage contracts and the crane, engine parts, the relic market |
| The Tidefolk village | Town under the sea (B6) | Beacon Six (behind fog) | Hum, the song teacher, the Tidefolk child | Coral houses; **the child is the song teacher's grandchild** | The barter (an old octopus helps), the songs |
| Spireback | Outpost (B7) | Beacon Seven (behind fog) | The last keeper, the storm fisher | The beacon tower, a hut | Legendary fish, the rough-sea contest |
| At sea | — | Start | Auntie Ondo | Her boat | Travelling trader, the trader who never stopped sailing through the Quiet; anchors at Coral Mesas, and her rounds take in every town |

Each place adds only two to four new people, so names never pile up. **Every town has one big job the
player needs again and again** (seeds, decor, salvage, research), and **better prices for its own
wants**, while the home waters keep the basics: growing means sailing.

**A visitor, not a resident, on each Beacon Night** (replaces "a new resident moves to the harbor"):
someone from the newly joined town starts visiting the home waters on a set day (Nell brings seeds to
the Moon Market), and more boats moor, so the sea fills up without shallow new people.

**A story animal in each town:** for example a cat with a glass-bead collar at Coralcourt, an old dog
guarding the wrecks at Saltmarrow. It lives in its town, can be befriended, and comes aboard only when
there is a free pet place, through Mira as always.

**Under the sea, one rule:** every place has one dive site, opened with its beacon; diving reaches the
shallow ones (0.10), the Teacup the deep ones (from 0.8).

| Dive site | Kind |
|---|---|
| The harbor seabed | Shallow, the first one |
| Coral Mesas reef | Shallow |
| Moonglass Flats glass gardens | Deep |
| Hush Atoll research reef | Shallow |
| Fernwick reed beds | Shallow |
| Coralcourt drop-off | Shallow and deep |
| Saltmarrow wreck field (Wren's first boat) | Deep |
| The kelp forest and the Tidefolk village | Deep |
| Spireback cliffs | The deepest |

**The Teacup** is Wren's hidden submarine, kept in an old boathouse at the harbor; Tobi restores it
after Beacon Two (0.8). It is lowered from the Kettle and works in the Deep Caves and at deep dive sites.

**Fixes from the same audit:** Juno teaches the crane and the Teacup's salvage drill (the dive bell is
dropped: diving and the Teacup cover it); the sunken town of the bell legend is reached by the Teacup
with the pressure hull; sea companions come through Mira, not a new aquarium shop; the zone table in
`docs/design/sea.md` follows the beacon order.

### Seasons and acts

Each season is **21 days** (three moon cycles of 7 days). A year is 84 days.

| Season | Act |
|---|---|
| Spring | Patch the Kettle, learn to fish, meet Lantern Harbor, relight Beacon One |
| Summer | Lantern Routes: beacons 2 to 4 wake Hush Atoll, Fernwick and Coralcourt, the first trade runs |
| Autumn | Salt and wrecks: dive the wrecks at Saltmarrow, find Wren's first boat and his journal |
| Winter | The festival: beacons 5 to 7, the voyage to the Moonwell, every town on the water at once |

These acts describe the full game. The builds reach them gradually (see Build plan); a player does not
need to finish an act within its season.

### People

| Who | Home | Role | When |
|---|---|---|---|
| **Marisol** | Lantern Harbor | Runs the general store; Wren's old friend; first buyer of your fish | In the game |
| **Tobi** | Lantern Harbor | Gruff shipwright; every repair and upgrade goes through his slipway. Wren towed him home after the Quiet | In the game |
| **Old Pell** | Beacon One | Wren's friend, keeper of the first beacon, tows you home; runs the tackle shop (0.7.1) | In the game |
| **Pip** | The Kettle | Grandpa Wren's lantern crab: breakfast, finds, follows you | In the game (0.5.1) |
| The harbor cat | Lantern Harbor | Naps on the crates; becomes a story pet | In the game (0.5.1); pet in 0.6 |
| **Rusty**, Tobi's dog | Tobi's shed | Dozes by the shed; later has puppies | 0.5.2 |
| **Penny**, the gull postie | Lantern Harbor | Brings a letter to the Kettle's mailbox each morning | 0.5.2 |
| **Auntie Ondo** | At sea | Travelling trader boat twice a moon cycle: recipes, rare seeds, furniture, barter | 0.6 |
| **Kiki and Bas** | Lantern Harbor | Twins with dock challenges, prizes of stickers and boat decorations; now and then mischievous; they host the festival games, and their sticker album becomes the Collections book | 0.6 |
| **Mira** | Coral Mesas lagoon (from 0.7.2; the harbor until then) | Cheerful animal lover; runs the animal sanctuary; every animal comes through her: pets, sea companions (0.8) and ranch animals (0.10), like Marnie | 0.6 |
| **Nell** | Fernwick Floats | Botanist on the farm rafts: seeds for every season, garden tips, fabric | Chapter 3 |
| **Sora and Ilo** | Coralcourt | Glassmakers, an old master and her young apprentice (not twins: the harbor already has Kiki and Bas): windows, lamps, the aquarium | Chapter 4 |
| **Juno** | Saltmarrow | Salvage diver and friendly rival; teaches the crane and the Teacup's salvage drill | Chapter 5 |
| **Dr. Anwen Ka** | Hush Atoll | Marine biologist; your fish logbook is her research | Chapter 1 |
| **Hum** | Kelp Cathedral | A Tidefolk singer; trades only by barter; holds the story's key | Chapter 6 |
| The Tidefolk child (named in the 0.11.2 spec) | The Tidefolk village under Kelp Cathedral | Frightened when first met; once helped, the player's first Tidefolk friend: turns up at dive sites, shows rare shells, a bridge to Hum before chapter 6 | Chapter 4 |
| The blacksmith (to design in the 0.8 spec) | The breakwater, behind the forge, a short sail from the harbor | Tools and weapons with cave metals; the cave hunting goals, like Marlon | Chapter 2 |
| The keeper of the library and museum (to design) | The Moon Observatory, Moonglass Flats | Takes Collections donations, keeps Wren's writings, teaches the twins | Chapter 1 (0.7.5) |
| The night cook | Lantern Harbor | Kiki and Bas's mother; runs the evening stall for soup, tea and rumours. Noodles and recipes follow with a cooking batch; she hosts the Sharing Moon | 0.7.2 |
| **Director Vale** | The Beacon Guild | Kind, very protective; secretly caused the Long Dark's blackout as a young keeper and buried Wren's name; confesses and makes amends. Runs the Guild's harbor orders board; after the ending, the keepers' challenges | Chapter 3 |
| **The Wayfin calf** (named by the player) | The Kettle | Left in the player's care by Wren; grows on every Beacon Night; goes home at the Moonwell and visits after | Chapter 1 |
| The last keeper (to design) | Spireback Atolls | Keeper of Beacon Seven | Chapter 7 |

**Every person has a purpose (decided 8 December 2026).** No one is "only a friend". Each person has at
least three of five roles: (1) a service (a shop, teaching, building), (2) a source of missions or
requests, (3) an arc tied to the main story, (4) a part in a festival, (5) something they open in the
game's systems (recipes, items, places). A character sheet (`docs/WRITING.md`) names which.

Target by the ending: about 22 to 26 people. Lantern Harbor grows to 8 to 10 (two or three new
residents over the chapters), and each new town gets 3 or 4. Every person gets a distinct look
(silhouette, palette, clothes, hair, age, a prop from their work), a flaw and an arc. Fewer, deeper
people beat many shallow ones. People are of more than one faith, living well together (see Faith and
kindness).

#### Night cook character sheet (0.7.2 proposal)

| Field | Proposal |
|---|---|
| Role and place | The twins' mother runs the evening stall beside her family's houseboat at Lantern Harbor. Her roles are food service, a source of local rumours, recipe teaching as the roster expands, and hosting the later Sharing Moon. The stall sign uses Night Stall. Her name is a writing decision before implementation. |
| Voice | Dry, attentive and matter-of-fact. She asks short questions and notices who else has come in. |
| Vocabulary | Kitchen and pier words, especially broth, tide and bowl. She avoids grand speeches and formal titles. |
| Want and need | She wants regular customers through the cold months and needs to let the neighbors help when the stall gets busy. |
| Private weight and secret | The stall is financed by a rainy-day fund she thought she would need to leave town. She keeps the old folded passage ticket in her apron pocket. A later heart scene can tell that story. |
| Ties | Mother of Kiki and Bas. Marisol sends her produce and Tobi repairs the stove when he can. |
| Daily life | From 06:00 to 15:00 she is at home with her household or getting supplies. Prepares the stall from 15:00 to 17:00, serves from 17:00 to midnight, then heads home. Moves behind the awning when raining and leaves the service prompt reachable. |
| Gift tastes for the later friendship arc | Loves Moonleaf tea for a slow evening, likes Sea wheat for noodles, feels neutral about Driftwood, and dislikes Scrap metal near food. |
| Faith | She serves neighbors of both faiths, including people who arrive alone, through ordinary acts of hospitality. |
| Later heart arc | Moves from doing every closing shift herself to asking a neighbor to run the kettle at the Sharing Moon. |
| Look | Adult, short and broad, deep indigo headscarf and ochre apron with rolled sleeves. The silhouette reads by a ladle and apron pocket. Her idle motion is setting out a cup. |

#### Year One character sheets (0.7.3 proposal)

These sheets extend the existing cast, gift tables and body kit. Each birthday and newly proposed
private detail is for review. Use the current shelter/pose data where it exists, and fall back to
the shelter listed below in rain. Neutral gifts are the standard fallback and existing gift tastes
remain authoritative. Faith is expressed through hospitality, help and personal habits.

| Friend, service and birthday | Voice and vocabulary | Want, need, private weight and secret | Relationships, routine and shelter | Taste, art and 10-heart resolution |
|---|---|---|---|---|
| **Marisol** · sells and buys at the Harbor shop · Spring 4 | Brisk, affectionate, dry. “Love,” “sailor,” prices and coffee. Avoid grand speeches. | Wants a busy harbor; needs to let neighbors share the work. Fears the store will outlast the harbor. At eight hearts she admits that she kept a sale agreement in the ledger and nearly signed it after Wren left. | Wren was her oldest friend; she bickers with Tobi and looks out for Mira and the twins. Shop at 07:00–11:00 and 14:00–21:00; sweeps the pier at midday. Uses the shop awning in rain. | Loves the bright fish she remembers cleaning with Wren; likes tea; dislikes scrap and loose scales by the counter. Round adult, teal clothes, kerchief and a mug. At ten hearts she starts a ledger of shifts shared with neighbors and gives the player its first copy. |
| **Tobi** · shipwright and upgrade jobs · Autumn 3 | Terse, exact, quietly amused. Joints, grain, sound and tools. Avoid flowery praise. | Wants a hull he can trust; needs to trust the person at its helm. Remembers drifting in the blackout. He admits at eight hearts that he kept a tool from the night Wren towed him back because he was afraid to sail again. | Wren brought him home; Marisol draws him out at lunch; he looks after Rusty and quietly repairs the twins' toys. Slipway 08:00–12:00 and 13:30–19:30, fish tank at lunch; works under the slipway roof in rain. | Loves scrap and glass he can turn into a repair; likes driftwood; dislikes tea and kelp in the workshop. Broad, bearded adult in workwear. At ten he asks the player to take the helm for a short trip and passes on his first plane iron. |
| **Pell** · beacon and tackle · Spring 18 | Patient, laconic, observant. Planks, catches and lamp oil. Avoid dramatic predictions. | Wants the light tended every night; needs to hand over parts of the watch. Worried he cannot keep climbing forever. At eight hearts he admits he practiced leaving a watch log with space for somebody else's handwriting. | Wren kept him company; Tobi mends the railings; Bas brings questions about fish. Beacon 06:00–17:00, fish at dusk, beacon again 20:30–23:30; under the landing shelter when wet. | Loves tea, soup and Lantern eel; likes common catches; dislikes hauling scrap and glass up the beacon. Elder, coat and lantern. He shares the first watch he didn't keep alone and gives the player his favorite watch mug. |
| **Mira** · sanctuary, adoption and boarding · Summer 8 | Gentle, practical, slyly funny. Knees, paws and second chances. Avoid diminutives for every animal. | Wants a settled home for her animals; needs to let each animal choose its own home. Worries about a shy resident who refuses her best efforts. At eight hearts she reveals the small empty space she kept ready for the first rehomed animal to return. | Marisol sends seeds; Tobi builds gates; the twins help with treats. Sanctuary 08:00–20:00; feeding and welcome under the roof in rain. | Loves lettuce and tea, likes shells and radish, with the current table for other gifts. Short adult, curly ponytail, lavender clothes and feed tin. At ten she invites the player to show a pet its new routine and gives a tile from the old porch. |
| **Kiki** · course setter and festival co-host · Autumn 13 | Quick, competitive, generous in bursts. “Again,” “my turn,” buoy colors. Avoid adult seamanship lectures. | Wants to win the first organized race; needs to learn to host without having to compete. Fears a course nobody wants to try. At eight she admits she redrew her best course because Bas couldn't see the far mark. | Bas keeps the records; their mother times trials; Pell lends a steady hand for kites. Play spot 09:00–15:00, nearer the houseboat to 18:00; under the houseboat awning in rain. | Loves Glassfin and shells, likes radish and keeps the existing table. Child, peaked cap and kite silhouette. At ten she hands the first starting signal to another child and gifts a frame from her practice kite. |
| **Bas** · fish stories, clues and festival co-host · Autumn 13 | Curious, precise about odd details, easily delighted. Small measurements and sea colors. Avoid bragging about winning. | Wants to prove he spotted a fish nobody else saw; needs to share the story even without proof. Keeps his uncertain notes under the good drawings. At eight he shows the page where he and Kiki drew the same fish differently. | Kiki sets the races; Pell supplies real fish names; Mira lets him watch the rescue tanks. Play spot 09:00–15:00, houseboat side to 18:00; porch seat in rain. | Loves Glassfin and kelp, likes shells and keeps the existing table. Round child, goggles, teal vest and a net. At ten he makes room in his collection for someone else's story and gifts the box where he kept his first notes. |
| **Ondo** · moon-cycle trader, barter and recipes · Winter 12 | Observant, economical, understated. “Good trade,” dry seeds and moon days. Avoid sales pitches. | Wants each voyage to pay for itself; needs to let someone save her a berth. Counts the harbors she once passed without stopping. At the last scene she shows the place on her chart where she first turned around for company. | Barters with Marisol; brings feed to Mira; trusts Pell's weather eye. Uses her existing moon days, with the lagoon berth once unlocked, and stays under canvas in rain. | Loves Moonbean and sea glass, likes tea and shells; keeps the existing table. Adult, traveler’s long coat and ledger. At ten she leaves the player a copy of her small atlas with room for their own marks. |

**Sample for owner review · Flower Festival, after an attempt**

> **Kiki:** Eight is plenty. I only caught seven when Bas was counting.

> **Bas:** Six. The last one was on your sleeve.

> **Marisol:** Bring the sleeve to the stall, love. I can find it a saucer.

### How people look: the body kit and the cast (decided 8 December 2026)

Until 0.6.0 every person is drawn from one body (`personRaw` in `js/08-draw-boat.js`): the same height,
build and pose, with only colours and a bun, cap, beard or scarf changing. That is why the new people
look alike. From the 0.6.1 art pass, people are put together from a **body kit**:

1. **Height:** child, short, medium, tall. **Build:** slim, round, broad. **Age:** child, adult, elder
   (a slight stoop, sometimes a stick).
2. **Hair and headwear**, about 12: bun, braid, curls, short, bald, long, ponytail, hijab, fisher's cap,
   straw hat, bandana, diving goggles.
3. **Clothes**, about 10: shirt, overalls, apron, coat, long dress or robe, vest, diving suit, lab coat,
   knitted jumper, Tidefolk wraps.
4. **A prop from their work**, always with them, and **an idle action of their own**, so a person is known
   from afar.
5. **One signature colour each**, not shared with anyone else in the same town.
6. **A touch of the town** on its people, each still distinct: Fernwick woven reed and straw hats,
   Coralcourt glass beads and bright colours, Saltmarrow rugged clothes, oil stains and goggles, Hush
   Atoll research gear, the Tidefolk not human at all (fins, glowing patterns).
7. **Variety that feels natural:** skin tones, ages (children and elders), body shapes, and clothes that
   show faith, such as some Muslim women in a hijab and modest dress, never pointed at (Faith and
   kindness). The owner reviews these.
8. **Never two alike:** no two people in a town share the same height, build, hair and clothes.
9. **The silhouette test:** every version that adds people makes one screenshot of everyone in a row as
   flat dark shapes (in `tests/out/`); each must still be known by shape alone. The portraits (0.7.3)
   come from the same data, so a person looks the same in the world and in dialogue.

The kit is drawn once into cached sprites, so it costs no speed on a phone.

**The cast** (looks for the seven in the game are redrawn in 0.6.1; the rest are proposals, set in each
chapter's character sheet; names of new people come later):

| Person | Town | Age, height, build | Hair, clothes | Colour | Prop · idle |
|---|---|---|---|---|---|
| Marisol | Lantern Harbor | Adult, medium, round | Bun with a scarf, apron over a shirt | Teal | Coffee pot · wipes a cup |
| Tobi | Lantern Harbor | Adult, tall, broad | Fisher's cap, beard, overalls | Rust | Hammer · taps the hull |
| Mira | Lantern Harbor | Young adult, short, slim | Curly ponytail, knitted jumper | Lilac | Treat tin · kneels to pet an animal |
| Kiki | Lantern Harbor | Child | Pigtails and a cap, shorts | Peach | Kite · hops |
| Bas | Lantern Harbor | Child, round | Short hair, goggles on the forehead, vest | Sea green | Hand net · skips a pebble |
| The blacksmith | The breakwater | Adult, medium, broad | Bald with a bandana, leather apron | Ember orange | Tongs · wipes their brow |
| The library and museum keeper | Moonglass Flats | Elder, tall, slim | Glasses, long cardigan | Plum | A stack of books · reads |
| The night cook | Lantern Harbor | Adult, short, round | Hijab, apron over a long dress | Warm red | Ladle · stirs the pot |
| Pell | Beacon One | Elder, medium, slim, stooped | White hair and beard, keeper's coat | Navy | Lantern · leans on it |
| Auntie Ondo | At sea | Elder, medium, round | Head wrap, long coat and scarf | Ochre | Ledger · counts coins |
| Anwen | Hush Atoll | Adult, tall, slim | Short bob, lab coat | Seafoam | Notebook · writes |
| The radio operator | Hush Atoll | Young adult, medium, slim | Curls under headphones, vest | Sunny yellow | Microphone · turns a dial |
| Nell | Fernwick | Adult, short, round | Hijab under a straw hat, gardening dress | Moss green | Trowel · waters a pot |
| The tailor | Fernwick | Adult, tall, slim | Long braid, patterned vest | Coral | Tape measure · sews |
| The miller | Fernwick | Elder, medium, broad | Flour-dusted, rolled sleeves | Wheat | Sack · lifts it |
| Sora | Coralcourt | Elder, short, round | Silver bun, glass-bead necklace | Cobalt | Blowpipe · turns it |
| Ilo | Coralcourt | Teenager, tall, slim | Messy hair, goggles, apron | Turquoise | Glass jar · polishes it |
| The painter | Coralcourt | Adult, medium, slim | Beret, paint-spattered smock | Magenta | Brush · paints in the air |
| Juno | Saltmarrow | Young adult, medium, broad | Short hair, diving suit rolled down | Orange | Diving helmet · stretches |
| The engine mechanic | Saltmarrow | Adult, short, broad | Bandana, oil-stained overalls | Steel blue | Wrench · wipes it |
| The salvage captain | Saltmarrow | Elder, tall, broad | Big beard, captain's coat and hat | Burgundy | Spyglass · looks through it |
| Hum | Kelp Cathedral | Tidefolk, medium | Fins, glowing patterns, wraps | Sea teal | Shell horn · sways, singing |
| The song teacher | Kelp Cathedral | Tidefolk elder, tall | Long fins, wraps | Pale violet | Chime staff · hums |
| The Tidefolk child | Kelp Cathedral | Tidefolk child, small | Short fins, a shell-bead wrap, glowing freckles | Soft aqua | A net bag of shells · peeks from behind things |
| The last keeper | Spireback Atolls | Adult, tall, slim | Hood, oilskin coat | Storm grey | Lantern key · watches the sky |
| The storm fisher | Spireback Atolls | Adult, medium, broad | Knitted cap, thick jumper | Deep red | Heavy rod · casts |
| Director Vale | The Beacon Guild | Elder, tall, slim, very upright | Long Guild coat with silver trim | Midnight blue | Pocket watch · checks it |

Spread: 3 children and a teenager, 7 elders, 3 Tidefolk (one elder, one child), 2 hijabs, 3 beards, every height and build.

### 0.6.1 spec: the Art pass (approved by the owner, 10 December 2026)

**Why.** The owner's feedback (8 December 2026): the people look too much alike and the new buildings
are not as beautiful as the old harbor. A check on 10 December 2026 confirms it: all seven people and the
player share one body (`personRaw`), the same height, the same overalls and scarf, so their silhouettes
are almost identical; Kiki and Bas, who are children, stand as tall as Tobi; Auntie Ondo, an elder, looks
young; Mira's house is flat colour without the outlines and plank texture of Marisol's shop and Tobi's
shed. 0.6.1 fixes the look before 0.7 adds more people and buildings, and brings the game's words in
line with the decisions (clearer names, supplies, Beacon One dim).

**Not in 0.6.1:** the interface look (0.6.2), new people (0.7 on), the player's own customising
(0.11.2), the body kit's parts for people who are not in the game yet (each arrives with its person).

#### What changes

1. **The body kit, for the people in the game.** `personRaw` is driven by a look record instead of one
   fixed body. Only the parts the seven need are built now; later people add their parts in their own
   version.

   | Part | Built in 0.6.1 |
   |---|---|
   | Height | child (about 0.75 of medium), short (0.92), medium, tall (1.08) |
   | Build | slim, round, broad (torso and shoulder width) |
   | Age | adult; elder (a slight stoop, slower idle); child (bigger head for the body) |
   | Hair and headwear | bun with a scarf, fisher's cap with a beard, white hair and beard, curly ponytail, pigtails with a cap, short hair with goggles, head wrap |
   | Clothes | apron over a shirt, overalls, keeper's coat, knitted jumper, shorts and shirt, vest, long coat with a scarf |
   | Props | coffee pot, hammer, lantern, treat tin, kite, hand net, ledger |
   | Idle actions | wipes a cup, taps the hull, leans on the lantern, kneels to pet, hops, skips a pebble, counts coins |

2. **The seven people redrawn** as in the cast table above: Marisol (medium, round, bun and scarf,
   apron, teal, coffee pot), Tobi (tall, broad, cap and beard, overalls, rust, hammer), Pell (elder,
   stooped, white hair and beard, keeper's coat, navy, leans on his lantern), Mira (short, slim, curly
   ponytail, knitted jumper, lilac, treat tin), Kiki (child, pigtails and cap, shorts, peach, kite), Bas
   (child, round, goggles on the forehead, vest, sea green, hand net), Auntie Ondo (elder, round, head
   wrap, long coat and scarf, ochre, ledger). **The player keeps today's look** (overalls and scarf);
   no one else wears that pair, so the player is still known at a glance.
   **Clothes vary in shape and colour** (the owner, 10 December 2026): no two of the seven share a
   garment's shape or their main colours; long and short, loose and fitted, dresses, coats, jumpers,
   aprons and shorts, so each person reads differently even in a crowd.

3. **Idle actions without motion sickness or lost speed.** Standing people keep today's slow breath.
   Every 8 to 14 seconds a person plays their idle action once (about a second, a few cached frames);
   with Reduce motion it is shorter and smaller (`MO`). Props are part of the cached sprite.

4. **People's sprite cache per person.** Today's cache key is the breathing phase (`'pp' + ph…`);
   it becomes the person's id plus pose and frame, so two people can never share a picture.

5. **Height-aware details:** speech bubbles and the "…" chat cue sit above each person's real head;
   **tap areas stay as big as today** for everyone (children are not harder to tap: phones first).

6. **New buildings brought up to the old harbor's look.** First an audit with before screenshots on a
   phone and PC of everything drawn since 0.5.2: Ondo's boat, the mailbox and Penny,
   Rusty and Tobi's shed, the Pet Corner aboard, the twins' things, the turtle. Each that falls short
   gets the old harbor's touches: dark outlines, plank, shingle or canvas texture, one or two
   lived-in details (a flower box, a lantern, a rope, a sign), and windows that glow at night. **Mira's
   house waits** (owner, 10 December 2026): it is redrawn once, in 0.7.2, when it moves to the Coral
   Mesas lagoon, so the work is not done twice. All of it stays in cached sprites. **Pets in the cabin** look faint next to people in the
   PC screenshot (`pets-cabin-pc.png`): give them the same outline weight as people.

7. **Beacon One dim, not dark.** The unlit beacon shows a weak, slow blink at its top (a small live
   glow; with Reduce motion a steady dim light). Pell's first-meeting line "Forty years dark." becomes
   **"Forty years I've kept her blinking. Barely."**

8. **Clearer names in the game's text** (Decision log, 8 December 2026): Bloomtide, Glimmertide,
   Driftfall, Stillwater → **Spring, Summer, Autumn, Winter**; TM → **coins** (the chip reads
   "150 coins", prices "Buy · 180 coins"); Moonglass shard → **Sea glass**; drip coil → **sprinkler**
   (the roof sprinkler); Beacon One's **offerings → supplies** ("★ Relight Beacon One · 2/3 supplies",
   "Supplies complete: …"). **Only text changes:** item ids, upgrade ids and saved fields keep their
   names, so every save keeps working.

9. **One line brought in line with the story:** Marisol's "When the beacons went dark he was the only
   one who kept sailing out" becomes **"…he was the only one from the harbor who kept sailing out"**,
   because Auntie Ondo also kept sailing her rounds through the Quiet (Quiet towns, above).

10. **Fixes from the owner's phone playtest of 0.6.0**, as soon as the owner has played it. If the
    report comes late, they join before the release; anything big moves to 0.6.2.

#### Phone and PC

Nothing new to tap or press: every control stays as it is. Check every change on a small phone in
portrait and landscape and on PC, at morning, midday, dusk and night (people move; Lessons from past
bugs).

#### Saving

No new saved field and no migration: the looks live in the data (`NPCS[id].look`), names are text only.
A save from 0.6.0 loads unchanged (checked in `02-save-migration`).

#### Tests

- **New `tests/17-art.test.js`:**
  - **The silhouette test:** draw everyone in a row as flat dark shapes into `tests/out/silhouettes.png`,
    and check that every pair of silhouettes differs by a clear margin of pixels (the number is set in
    part A from today's lineup, which fails it).
  - Children are shorter than every adult; Pell and Ondo are drawn as elders.
  - Speech bubbles sit above each head; taps on Kiki and Bas still open them on a small phone.
  - No old name is left in the visible text (Bloomtide and the other season names, TM, Moonglass
    shard, drip coil, offering), checked on the HUD and the main panels.
- Existing tests that read the old words are updated to the new ones (seven files today).
- **Performance:** `npm run test:perf` stays inside today's budgets (harbor 2,400, sea 2,200, cabin
  3,800 canvas calls).
- The full suite before the release; it adds to 340 passed, 0 failed.

#### Parts (internal checkpoints, tests green after each)

| Part | Contents | What the owner sees |
|---|---|---|
| A | The body kit in `personRaw`, the cache per person, the silhouette test (failing) | — |
| B | The seven people redrawn; idle actions; bubbles and taps by height; silhouette test passes | **A lineup screenshot of the seven, before and after, for the owner's yes before part C** |
| C | The building audit and the redrawn buildings (not Mira's house, which waits for 0.7.2); pets' outlines in the cabin; Beacon One's blink | Before and after screenshots on a phone |
| D | Clearer names, supplies, Pell's and Marisol's lines; tests updated | — |
| E | Fixes from the owner's playtest; performance check; full suite; release | The release on Pages |

#### Content targets, music, tutorial, visible change

- **Content targets:** none for 0.6.1 (`docs/design/depth.md`): it changes looks, not counts.
- **Music and sound:** none new.
- **Tutorial:** no new tips; the existing tips use the new words.
- **Visible change:** every person, the new buildings and Beacon One, shown before and after on a phone.

**Size:** one big system (the body kit) and seven other items, within the rule (How a version is built).

### Every place worth returning to (decided 8 December 2026)

Today almost every person and every mission is at Lantern Harbor, so the other towns risk being
visited once for the story and then left. As Stardew's island has its own goals that keep players coming
back, **every place gets five things**: two to four people with a character sheet and an arc
(`docs/WRITING.md`); its own source of missions; a weekly reason to return (goods sold only there, a
local fish or forage, a local activity); a part in a festival; and one set of Wren's logbook pages.

| Place | People by 1.0 | Own missions and weekly reason | Chapter |
|---|---|---|---|
| The home waters (Lantern Harbor, Coral Mesas, Moonglass Flats, the breakwater) | 8: Marisol, Tobi, Mira, Kiki and Bas, the blacksmith, the keeper of the library and museum, the night cook (where each lives: The shape of the world) | The request board, harbor orders, hunting goals, giving projects; the Moon Market and festivals | Prologue on |
| Beacon One | Pell | Beacon upkeep, Wren's old stories | Prologue |
| Hush Atoll | 2: Anwen and the radio operator (weather and tide forecasts, radio shows with recipes, like Stardew's TV) | Anwen's fish research: a weekly request for rare fish, seasonal data | 1 |
| Fernwick Floats | 3: Nell, the tailor (clothes and character customising, 0.11.2) and the miller (Sea wheat flour, buys harvests in bulk); Director Vale visits | Seed swaps, a rare seed each week, Nell's trial garden | 3 |
| Coralcourt | 3: Sora, Ilo and the painter (wallpaper, the furniture catalogue, paint for buildings) | Glass commissions built in stages (windows, lamps, the aquarium) | 4 |
| Saltmarrow | 3: Juno, the engine mechanic (sells engine parts, the materials Tobi fits in the Refits; he builds nothing himself, so the four places to upgrade stay four) and an old salvage captain (wreck relics, the story of Wren's first boat) | Juno's salvage contracts; wreck relics for Collections | 5 |
| Kelp Cathedral | 3: Hum, a Tidefolk song teacher (the songs) and the Tidefolk child (met in chapter 4) | Song barter with the Tidefolk; song-pearls | 6 |
| Spireback Atolls | 2: the last keeper and a storm fisher (legendary fish hints, a rough-sea contest) | Big catches on rough-sea days; storm glass | 7 |
| At sea | Auntie Ondo | Her boat twice a moon cycle: recipes, rare seeds, barter | Prologue on |

That is 26 people and Director Vale, inside the target (the Tidefolk child added 10 December 2026). About ten still need a character sheet, two or
three per chapter, but each already has a role; their names and natures are written in the chapter's spec.

- **Life at sea too:** each route has its own encounters (other fishers, a boat in trouble to help,
  which ties to Faith and kindness) and daily surprises of its own, so the crossing feels inhabited.
- **Towns become physical step by step (decided 8 December 2026):** from chapter 3 (Fernwick, 0.9) every
  new town gets a **walkable dock street one screen long**, built on the harbor boardwalk of 0.7.2, with
  its people standing and walking on their routines; shops and trades stay panels. Streets are built
  in **tiers** (decided 10 December 2026): stairs and ladders up to walkways, a roof garden or a
  lookout, so a town is explored up as well as along. Hush Atoll (chapter
  1, before the boardwalk is proven) gets its street with Fernwick. After 1.0 one town per update is
  widened (1.1 Fernwick, 1.2 Coralcourt, …). Town panels keep an illustration with the people in it.
- **Missions are spread on purpose:** a new chapter adds its town's mission source, so the harbor never
  holds every goal.

### The Tidefolk (decided 10 December 2026)

The Tidefolk are amphibious: their real home is under the sea, and they come on land when they choose.
They need no helmet and swim freely, which is also why people need one.

- **Their village** lies on the seabed under Kelp Cathedral: houses of coral and shell, song lanterns, a
  kelp garden. The only town under the sea, as small as a dive site (2 to 3 screens), opened in chapter
  6 (0.13).
- **On land they like wet places:** they sit at the end of a jetty with their feet in the water, rest in
  tide pools, and come more often in rain and morning fog. They keep routines like everyone else (Hum:
  mornings in the village, the harbor jetty at midday, home to the sea at dusk). The body kit gets a
  **swimming pose** (fins moving) beside the walking one, in that version's art.
- **They swim beside the player:** Hum and the child now and then keep the Teacup or the diver company.
- **A mystery built slowly,** so they never appear out of nowhere (the legends' rule: a myth that turns
  out true):

  | When | What the player sees |
  |---|---|
  | 0.8, the harbor seabed | A quick shadow in the distance that darts away; faint singing |
  | 0.10, diving | Wet webbed footprints on the jetty some mornings; small shells left on a song-stone |
  | Chapter 4 (0.11.2) | The frightened Tidefolk child; the player helps them home |
  | Chapter 6 (0.13) | The village opens; Hum, the barter, the songs |
  | After the ending | They visit the harbor and join the festivals |

- **The Tidefolk child** (cast table above) is the player's friend under the sea from chapter 4, the
  first bridge to the Tidefolk before Hum.
- **The Tidefolk barter** (the secret shop, `docs/design/harbor.md`) is in the village; an old octopus
  helps behind the counter, a small funny touch, not a shop of its own.
- **No other sea peoples** (no merfolk of other kinds): one people drawn deeply beats several thin ones.

### Wren's writings (decided 8 December 2026)

Until 0.6.0 Wren's seven journal notes came from bottles at random (a 70% chance each, in order), so
they could all be found in the first week, anywhere, tied to nothing. From 0.7.4 his writings are of
three kinds, each placed on purpose:

1. **Wren's journal (story).** Placed by hand in one place each: under a floorboard during the
   restoration, in a drawer at Beacon One, left with Pell, one at every beacon. Each sets up the next
   chapter and pays off in it (the story's setups and payoffs). Locked to its chapter, so it never spoils
   the story, and never from a random bottle. The seven notes in the game move to fixed places.
2. **Secret notes (treasure hunts, about 20 by 1.0).** Two or three per route plus the harbor. Each is a
   riddle pointing to a real landmark ("at full moon, behind the Mesas' twin rocks") and leads to
   something real: a treasure, a hidden spot, a hint for a legendary fish. Found in bottles, Pip's finds,
   fishing junk and cave chests, **only for routes already open**, and at least one a week until the
   open ones are found, so luck never starves the player.
3. **Logbook pages (bundles, 3 to 5 per chapter).** Each page mixes the chapter's new system with things
   from the last one or two chapters, so it also guides the player back through what they know. Every
   wanted item shows where it comes from ("Sunsnapper · Mesas, dawn"); a finished page visibly restores
   something (Vision to 1.0, What ties every system together).

**When:** 0.7.4 secret notes on the first arc, the journal moved to fixed places, and the logbook
pages with their source hints (moved from 0.7.5 on 10 December 2026, so Beacon Two is lit with them).

### Legends of the Lantern Routes (decided 8 December 2026)

Like Stardew's Junimos or the monster in the lake, the best lore is a tale everyone calls a myth that
turns out to be true. About ten legends, each in four steps, kept on a **Legends** page of the logbook:

1. **Rumour:** a person tells it (one of their roles, Every person has a purpose).
2. **Clue:** a letter, a secret note or the radio.
3. **Sighting:** a rare event.
4. **Proof:** the player catches, finds or meets it.

| Legend | Told by | Turns out to be |
|---|---|---|
| The Wayfins, the great guiding fish | Wren | The calf and her family (the main story) |
| Ama's Daughter, the full-moon fish | Pell | The legendary fish |
| Singers under the sea | Wren's journal | The Tidefolk (chapter 6) |
| The drowned bell that rings in fog | The salvage captain | An old sunken town, reached by the Teacup with the pressure hull |
| The glass whale | A Coralcourt children's tale | A clear whale that passes the Flats once a year in Winter |
| The lantern crabs' parade | Pip and Mira | Pip's kin march on the longest night; after the ending they help in the garden (the crab helpers' hut) |
| The floating garden | Nell | A drifting islet that shows in fog, with rare seeds |
| The giant tooth | Sailors | The Megalodon deep in the caves |
| Wren's first boat | The salvage captain | Its wreck, found in the Autumn act |
| The Moonwell | Everyone calls it a fairy tale | Where the story ends |

- **Wonders of creation, never magic:** every legend is a living creature or a natural wonder of
  Lumora; no ghosts, spirits, spells or anything worshipped. The quiet message is awe at creation (Faith
  and kindness).
- **Never pushed:** a legend moves on only when the player happens to hear or see something; it never
  becomes the ★ goal, and nothing is lost by ignoring it. Rewards are small and delightful (a page, a
  memory, a Collection entry, a rare seed), never bigger than the main game's.
- **When:** the Legends page and the first three legends in 0.7.5; each later chapter adds its own.

## Story steps in later versions

**Decided** 8 Dec 2026: every version from 0.7 on moves the main story one step, so the goal never
stalls. The chapters are in **Vision to 1.0**; which version builds which chapter is in the Build plan.

## Faith and kindness (agreed with the owner, 8 December 2026)

Halcyon Drift carries Islamic values, and it carries them **quietly**: through what people do, not
through rules, screens or sermons. The values belong to everyone (sharing, honesty, patience,
gratitude, caring for neighbours, not wasting, the sea held in trust), so any player feels at home.
Faith is **seasoning, not the meal**: the fun stays fishing, farming, sailing, the caves and friends.
A player who never notices the meaning still enjoys every mechanic below for its own sake.

**What is not in the game:** no prayer button or prayer mechanic, no religious points or streaks, no
lectures, no choice that forces belief, nothing that rewards worship with luck, drops or money.

**People of more than one faith, living well together.** Some harbor people are Muslim (a few wear a
hijab), some are Christian, and some never mention religion. All are equally kind and equally flawed;
no faith is ever the butt of a joke or the villain. The harbor has a small **musholla** and a small
**chapel** as part of town life: people walk there on their routines, as they walk to the market. The
player can greet them and get to know them but never worships or makes offerings. Tolerance is shown in
deeds: neighbours help prepare each other's gatherings.

**Kindness with real effects**, paid back through the world and its people, never as a trade:

| Kindness | What it changes |
|---|---|
| **Harbor giving projects** (a giving box at the harbor) | Named projects with a clear target, like Stardew's bundles: "Dock lamps for the night fishers", "A new boat for a family". Finished projects appear in the world and people use them. A goal, never a bottomless money sink. |
| **Quiet kindness** (food left at a door, a neighbour's boat mended) | No reaction at the time. Days later, an unexpected thank-you arrives with Penny: a family recipe, a rare seed, handmade furniture. Not every time, never predictable. |
| **Helping someone in need** | Opens scenes and quests, and that person helps back later (Tobi mends for free in an emergency, a fisher shares where a rare fish bites). |
| **Sharing a harvest** instead of letting it spoil | Hearts with several people at once; now and then seeds come back as a better crop. |
| **Releasing small fish** (an optional choice on a small catch) | Days later bigger fish, or more rare fish, at that spot. The sea held in trust, taught by a reward, never a scolding. |
| **Lost things** (a wallet, a ring, a letter found now and then) | Return it to its owner, who thanks you later through Penny. Lost things cannot be sold, so the game never tempts. |
| **Visiting a lonely or sick neighbour** | Bringing a meal opens that person's story. |
| **The Sharing Moon** (one moon cycle each Autumn) | Suppers at sunset at the harbor, open to everyone; each family brings a dish from its own tradition. Recipes are swapped, everyone grows a little closer, and a community lantern is added to the Lantern Festival. |

**How the game answers.** A direct kindness gets a warm word and a small smile or heart from the person
helped ("Thank you, dear. May your nets be full."), never "+10" or any number. **Memories**, a page in
the Log, keeps thank-you letters and short stories told from the helped person's side: no count, no
percentage, no reward for filling it. Quiet kindness reaches Memories only later, by letter. **At the
ending**, the people in Memories come to the Moonwell and help; there is no bad ending, and repeating a
kindness never stacks (each person has one meaningful moment), so kindness cannot be farmed.

**Values in the right moment.** Rare, one or two lines at most, only when the moment fits, and never
stopping the player:

- A Muslim fisher says "Bismillah" softly when hauling nets, and "Alhamdulillah" at a good catch; it is
  simply his habit, never explained.
- After a storm wrecks a crop, an old neighbour remembers how the harbor shared through hard years
  (patience and gratitude).
- A letter from Wren: "A smile and a helping hand are charity too."
- The keeper or Anwen, when the player releases a fish: the sea is given to us in trust; take what you
  need.
- A prayer mat is ordinary cabin furniture with the same Comfort as any other piece, and no bonus.

**Rules for writing:**

1. Show values through behaviour; never preach.
2. Lines that sound like a saying are a character's own words, not quotations. No verse of the Quran
   becomes an item, is sold or thrown away. **The owner reviews every line touching any faith** before a
   release.
3. Muslim characters have varied jobs (a doctor, a boatbuilder, a shopkeeper, a researcher), not only
   fishers and grandmothers.
4. **No amulets, offerings or worshipped creatures.** Gear gives bonuses through its materials and
   craft, never through luck or protection; the in-game word "offering" goes (Beacon One's
   "offerings" become "supplies" in 0.6.1); the great creatures (Hum, the Wayfin, the sea itself) are
   created beings, never gods.
5. The game has no alcohol, pork or gambling (checked 8 December 2026); keep it so.

**Rollout:** one small piece per version, never a big system of its own: 0.6.1 the word "offering"
replaced; 0.7 the Sharing Moon among the festivals, warm thanks and Memories; 0.8 lost things; 0.9 the
harbor giving projects with Tobi's job board; 0.10 releasing small fish with deeper fishing; neighbours'
stories and quiet kindness grow chapter by chapter, and the ending gathers them.
