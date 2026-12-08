'use strict';
/* Halcyon Drift · 03b-life-data.js
   0.5 data: friends' daily routines, the short lines they say out loud, and Pip's breakfast finds.
   All files share one scope and load in order from index.html; see AGENTS.md. */

// Where each friend is through the day. h: [from, to) in hours; x: world x; pose: 'stand', 'sweep' (walks
// back and forth between x and x2), 'work' (hammer sparks), 'rod' (fishing). dir: which way they face (-1 left).
// A friend walks to the next spot when the hour changes. Outside every slot they are home asleep (npcAwake).
const ROUTINE = {
  marisol: [
    { h: [7, 11], x: HARBOR_X - 178, pose: 'stand' },
    { h: [11, 14], x: HARBOR_X - 200, x2: HARBOR_X - 140, pose: 'sweep' },
    { h: [14, 21], x: HARBOR_X - 178, pose: 'stand' }
  ],
  tobi: [
    { h: [8, 12], x: HARBOR_X - 120, pose: 'work' },
    { h: [12, 13.5], x: HARBOR_X - 245, pose: 'stand', dir: -1, lunch: 1 }, // lunch break at Marisol's fish tank
    { h: [13.5, 19.5], x: HARBOR_X - 120, pose: 'work' }
  ],
  pell: [
    { h: [6, 17], x: BEACON_X + 200, pose: 'stand' },
    { h: [17, 20.5], x: BEACON_X + 236, pose: 'rod' },
    { h: [20.5, 23.5], x: BEACON_X + 200, pose: 'stand' }
  ]
};

// Short lines said out loud when the Kettle is near. `when` (optional): am (6–11), pm (11–17), eve (17–21),
// night (21–). `if` (optional): a condition name from LIFE_IF in 12b-life.js. Lines with a condition are
// picked first when it holds, so friends notice what you have done.
const CHATTER = {
  marisol: [
    { t: 'Morning! The coffee is still hot.', when: 'am' },
    { t: 'Fresh bait came in at dawn.', when: 'am' },
    { t: 'This dock gathers sand like a beach.', when: 'pm' },
    { t: 'Busy day? Mine too. Mostly sweeping.', when: 'pm' },
    { t: 'The pink hour. My favourite.', when: 'eve' },
    { t: "Don't stay out too late, sailor.", when: 'eve' },
    { t: "There's a tarp-shaped boat at my dock.", if: 'tarp0' },
    { t: 'The Kettle looks happier already.', if: 'tarp1' },
    { t: 'Full moon tonight. Strange fish come up on the Flats.', if: 'moon' },
    { t: 'Beacon One! I cried a little. Do not tell Tobi.', if: 'beacon1' },
    { t: 'Did Pip get his breakfast? He sulks otherwise.', if: 'pip0' }
  ],
  tobi: [
    { t: 'Hm. Morning.', when: 'am' },
    { t: 'Measure twice. Cut once.', when: 'am' },
    { t: 'Lunch. Do not talk to me about hulls.', if: 'lunch' },
    { t: 'That striped one in the tank. I like him.', if: 'lunch' },
    { t: 'That stern still creaks.' },
    { t: 'Wood remembers the sea. So do I.', when: 'eve' },
    { t: 'Your galley is still boarded up. Bring wood.', if: 'galley0' },
    { t: 'That engine coughs like an old dog.', if: 'engine0' },
    { t: 'Engine sounds good. Of course it does.', if: 'engine1' },
    { t: 'Scrap. Glass. Bring me those, not compliments.' }
  ],
  pell: [
    { t: 'The gulls are loud today.', when: 'am' },
    { t: 'I count the waves. Gets me to lunch.', when: 'pm' },
    { t: 'Nothing bites before dusk. Then everything does.', when: 'eve' },
    { t: "Wren's grandchild, out on the water. He'd be glad.", if: 'beacon0' },
    { t: 'The light holds. I sleep better now.', if: 'beacon1' },
    { t: 'Moon fish tonight, if you have the patience.', if: 'moon' }
  ]
};

// Pip finds something the morning after a breakfast, now and then (weights add up to anything).
const PIP_FINDS = [
  { id: 'shell', w: 5 },
  { id: 'driftwood', w: 4 },
  { id: 'scales', w: 3 },
  { id: 'glass', w: 1 }
];
const PIP_FIND_CHANCE = 0.4;
// what Pip eats, in order of what he likes best: one of these from the Bag, or else the cheapest fish
const PIP_FOOD = ['kelp'];
