'use strict';
/* Halcyon Drift · 17-guide.js
   The first-voyage guide (TUT) and one-time tips.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= first-voyage guide & one-time tips ================= */
const TUT = [
  { t: 'Uncover', txt: 'Tap the Kettle, or press Uncover, to pull off the tarp.', done: () => !!S.leg.tarp },
  {
    t: ONE_KETTLE ? 'Greenhouse' : 'Clean up',
    txt: ONE_KETTLE
      ? 'Tap the glass room on the left, then a dry bed. Whole boat shows every door.'
      : "Press Cabin, then tap Grandpa's junk to clear it. Each pile gives you something.",
    done: () => (ONE_KETTLE ? S.kettle.vent : !S.leg.clutter.length)
  },
  { t: 'Rest', txt: 'Tap the bed to sleep. Sleeping saves and restores energy.', done: () => S.day > 1 },
  {
    t: 'Garden',
    txt: ONE_KETTLE
      ? 'Plant Marisol’s seeds in a cleared bed. Tap again to water.'
      : 'Clear the roof pots, plant and water Marisol’s free seeds. There are six open plots on the raft beside the dock. Sell your first harvest to buy more seeds.',
    done: () => !!S.leg.watered
  },
  {
    t: 'Sail',
    txt: 'Push the brass lever right (or hold D) to sail east. Float over driftwood and kelp to scoop them up.',
    done: () => S.picked.length > 0 || S.day > 2
  },
  {
    t: 'Fish',
    txt: 'Tap Cast. Move the hook to a fish, tap Hook! when the ! appears, then hold to reel. Let go when the line glows red.',
    done: () => !!S.goals.firstfish
  },
  {
    t: 'Sell',
    txt: ONE_KETTLE
      ? 'Dock at Lantern Harbor. Sell a harvest to Marisol to see Tobi’s plans for greenhouse wicks.'
      : "Sail back west to the harbor and tap Dock. Sell your fish or garden harvest at Marisol's. Use some of the coins for seeds, then save for a roof sprinkler at Tobi's.",
    done: () => S.soldTotal > 0 || !!S.leg.farmSold
  },
  {
    t: 'Your voyage',
    txt: 'That’s the basics. Fix up the Kettle at Tobi’s, keep the garden watered, scrape what grows on her, and help Old Pell relight Beacon One. The ★ line shows what’s next.',
    end: true
  }
];
const G = { el: $('#guide'), step: -2 };
function guideTick() {
  let i = -1;
  if (S.intro && !S.tutDone) {
    i = TUT.findIndex(x => !x.end && !x.done());
    if (i < 0) i = TUT.length - 1;
  }
  if (i === G.step) return;
  const first = G.step === -2;
  G.step = i;
  const e = G.el;
  if (!e) return;
  if (i < 0) {
    e.hidden = true;
    return;
  }
  const st = TUT[i];
  e.querySelector('b').textContent = st.end ? st.t : `Tip ${i + 1} of ${TUT.length - 1} · ${st.t}`;
  e.querySelector('p').textContent = st.txt;
  e.querySelector('.gok').hidden = !st.end;
  e.hidden = false;
  e.classList.remove('new');
  void e.offsetWidth;
  e.classList.add('new');
  if (!first && i > 0) AU.sfx('goal');
}
function hideGuide(msg) {
  S.tutDone = 1;
  save();
  guideTick();
  if (msg) toast('Tips hidden. You can bring them back from the Menu.');
}
if (G.el) {
  G.el.querySelector('.gx').addEventListener('click', () => hideGuide(true));
  G.el.querySelector('.gok').addEventListener('click', () => hideGuide(false));
}
function tips() {
  if (paused || !S.intro) return;
  const tp = S.tips || (S.tips = {});
  const once = (id, cond, msg) => {
    if (!tp[id] && cond) {
      tp[id] = 1;
      toast(msg);
    }
  };
  once(
    'step-ashore',
    canStepAshore() && B.docked && S.leg.tarp && !G.el?.matches(':not([hidden])'),
    'At the harbor berth, choose Step ashore to walk the pier.'
  );
  once(
    'shore-walk',
    scene === 'shore' && S.leg.tarp && !G.el?.matches(':not([hidden])'),
    ONE_KETTLE
      ? 'Tap to walk or use something. Kettle takes you back aboard.'
      : 'Use the lever or tap to walk. The Kettle button takes you back aboard.'
  );
  once(
    'ring',
    scene === 'sea' && S.leg.tarp && !G.el?.matches(':not([hidden])'),
    "The ring bar shows what lies either way. Tap it to open Wren's chart."
  );
  once(
    'season-seeds',
    S.day === 22,
    'Summer seeds are in Marisol’s shop. Check how many watering days each seed needs.'
  );
  once(
    'year-sources',
    S.year.tools && !!nearbyYearSource(),
    'Slow beside log jams and kelp beds to gather with your new tools.'
  );
  once('year-galley', S.leg.rest.upper && !!S.items.radish, 'Try a crop with kelp or a fillet in the galley.');
  once('year-tackle', !!S.items.steadyfloat, 'Visit Pell to fit the Steady float to an upgraded rod.');
  once(
    'year-board',
    S.day > 2 && S.leg.planted && nearDock()?.id === 'harbor',
    'The harbor request board offers one job a day.'
  );
  once(
    'fuel',
    S.fuel < 25,
    "Fuel is getting low. Refill at Marisol's; if the tank runs dry, crawl slowly or Old Pell tows you home for free."
  );
  once('tired', S.stamina < 20, "You're getting tired. Eat something from your Bag, or head to bed.");
  once(
    'hull',
    S.hull < 40,
    'The hull is getting worn. Patch it with driftwood (tap the Kettle) or ask Tobi to mend it.'
  );
  once(
    'scrape',
    S.day >= 2 && S.leg.tarp && S.deb.length >= 3 && scene === 'sea',
    ONE_KETTLE
      ? 'Open Explore and tap a patch to scrape it. Deck lists every spot.'
      : 'Things grew on the Kettle overnight. Stop and tap them to scrape. They give materials.'
  );
  once(
    'pip',
    S.leg.tarp && pipHungry() && scene === 'sea',
    ONE_KETTLE
      ? 'Pip waits on deck. Tap Explore, then Pip, to share some kelp or a fish.'
      : 'Pip the lantern crab lives on the roof. He would like breakfast every morning: tap him, with kelp or a fish aboard.'
  );
  if (ONE_KETTLE && scene === 'aboard' && !G.el?.matches(':not([hidden])')) {
    once('boat-zoom', S.leg.tarp, 'Pinch or tap − and + to zoom. Whole boat brings every room into view.');
    once('wren-raft', raftDue(), 'Tobi found Grandpa’s raft. Visit the Slipway when you’re ready.');
    once(
      'swap-room',
      S.leg.rest.firstEnd || S.leg.rest.secondBay,
      'Open Build, then Rooms to swap rooms on the same floor.'
    );
    once('first-build', S.leg.tarp && !S.leg.rest.pump, 'Open Menu, then Build to see the paint and hold plans.');
    once('dry-hold', S.leg.rest.pump, 'The hatch is open. Choose Whole boat and tap the lit window below deck.');
  }
  once('late', S.time >= 24 * 60, "It's midnight. Get to bed before 2 AM, or you'll fall asleep at the wheel.");
}
function intro() {
  panel(
    'A letter from Grandpa Wren',
    `<div class="wren">If you're reading this, the Kettle is yours. I'm sorry to leave her in such a state.<br><br>She's under a tarp at Lantern Harbor. The engine coughs, the hull weeps a little, and ${ONE_KETTLE ? 'I left the greenhouse vent stuck again' : 'my roof garden has surely given up'}. But she floats, and she was always kind to me. Pip the lantern crab still expects breakfast.<br><br>Long ago seven beacons lit the Lantern Routes, and every year the sea towns sailed to one another for the Lantern Festival. Old Pell still keeps Beacon One. Help him light it, and the first route will glow again.<br><br>Marisol will look after you. Tobi will grumble, then fix anything.<br>· Grandpa Wren</div>
  <p>Bring the Kettle back to life, grow a garden, fish and make friends. There's no rush and no game over. If you run out of energy or fuel, someone tows you home.</p>
  <p><b>Sail</b> with the brass lever · <b>Cast</b> to fish · <b>${ONE_KETTLE ? 'Explore' : 'Cabin'}</b> to go inside · tap things on the Kettle to tend them, and tap friends to chat. On a keyboard: <kbd>A</kbd> <kbd>D</kbd>, <kbd>Space</kbd>, <kbd>E</kbd>, <kbd>M</kbd>.</p>
  <button class="btn big" data-close>Take the key</button>`,
    () =>
      playScene('Lantern Harbor', MARISOL_MEET, () => {
        if (S.intro) return;
        S.intro = 1;
        S.leg.met = 1;
        S.seeds.radish = (S.seeds.radish || 0) + 10;
        toast("Marisol gave you 10 bubble radish seeds and Grandpa's old scraper.");
        save();
      }),
    'paper'
  );
}
