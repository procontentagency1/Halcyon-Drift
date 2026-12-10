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

/* Lantern Harbor's new residents use the existing friendship and routine systems. */
Object.assign(NPCS, {
  mira: {
    name: 'Mira',
    role: 'Looks after the animals at the end of the pier.',
    loves: ['lettuce', 'tea'],
    likes: ['shell', 'radish'],
    hates: [],
    perks: { 3: 'Shares advice on settling in', 6: 'Shares a story about the harbor animals' },
    look: {
      kit: 1,
      id: 'mira',
      ph: 3.25,
      h: 'short',
      b: 'slim',
      age: 'adult',
      skin: '#f2c49c',
      hair: '#4d3652',
      hairStyle: 'curlypony',
      cloth: 'jumper',
      c1: '#a988c9',
      c2: '#e2d2f2',
      pants: '#4f5a78',
      sleeve: 'long',
      prop: 'tin',
      idle: 'bend'
    },
    lines: [
      ['Give them time. They will tell you when they are ready.'],
      ['A familiar voice is worth more than a fancy bed.'],
      ['The harbor cat used to sleep in an empty seed sack.'],
      ['I am glad the Kettle has some company again.']
    ]
  },
  kiki: {
    name: 'Kiki',
    role: 'Sets the course for buoy races.',
    loves: ['glassfin', 'shell'],
    likes: ['radish'],
    hates: [],
    perks: { 3: 'Shares a sailing tip', 6: 'Keeps your best race time on the pier' },
    look: {
      kit: 1,
      id: 'kiki',
      ph: 1.8,
      h: 'child',
      b: 'slim',
      age: 'child',
      skin: '#8d5a3c',
      hair: '#2b1d1d',
      hairStyle: 'pigtails',
      hat: '#ffcc85',
      cloth: 'tee',
      c1: '#f2a07b',
      c2: '#fff1c4',
      pants: '#5c7bb3',
      legs: 'shorts',
      sleeve: 'short',
      prop: 'kite',
      idle: 'hop'
    },
    lines: [
      ['I can see the race buoy from here. Can you?'],
      ['If the bow points east when you start, that counts as clever.'],
      ['Bas keeps the prizes. I keep the time.'],
      ['You make that old boat look quick.']
    ]
  },
  bas: {
    name: 'Bas',
    role: 'Collects fish stories and hides little surprises.',
    loves: ['glassfin', 'kelp'],
    likes: ['shell'],
    hates: [],
    perks: { 3: 'Shares a clue about his hiding places', 6: 'Remembers your blue fish' },
    look: {
      kit: 1,
      id: 'bas',
      ph: 4.8,
      h: 'child',
      b: 'round',
      age: 'child',
      skin: '#8d5a3c',
      hair: '#2b1d1d',
      hairStyle: 'shortgoggles',
      hat: '#7fd3c9',
      cloth: 'vest',
      c1: '#f6efe0',
      c2: '#4fa98f',
      pants: '#6b5a4a',
      legs: 'rolled',
      sleeve: 'short',
      prop: 'net',
      idle: 'skip'
    },
    lines: [
      ['Blue fish are the best kind of fish. I have a very good reason. They are blue.'],
      ['I hide things where people go to sit down.'],
      ['You can keep that fish. I just wanted to see the scales.'],
      ['Your cabin looks like a good place to hear a story.']
    ]
  },
  ondo: {
    name: 'Auntie Ondo',
    role: 'A wandering trader who follows the moon.',
    loves: ['moonbean', 'glass'],
    likes: ['tea', 'shell'],
    hates: [],
    perks: { 3: 'Takes one fewer shell for her seed trade', 6: 'Shares her sailing route' },
    look: {
      kit: 1,
      id: 'ondo',
      ph: 1.9,
      h: 'medium',
      b: 'round',
      age: 'elder',
      skin: '#7b4f35',
      hair: '#2a2228',
      hairStyle: 'headwrap',
      wrap: '#d9a441',
      wrapP: '#8a4f2a',
      cloth: 'longcoat',
      c1: '#6b4a6e',
      c2: '#a4cfbd',
      pants: '#3e3446',
      sleeve: 'long',
      prop: 'ledger',
      idle: 'count'
    },
    lines: [
      ['A good trade leaves us both with something we wanted.'],
      ['Follow the moon for a little while. Then come home.'],
      ['I keep seed packets dry inside a biscuit tin.'],
      ['When the water goes quiet, turn down the engine and listen.']
    ]
  }
});
Object.assign(ROUTINE, {
  mira: [{ h: [8, 20], x: HARBOR_X + 166, pose: 'stand', dir: -1 }],
  kiki: [
    { h: [9, 15], x: HARBOR_X + 97, pose: 'stand' },
    { h: [15, 18], x: HARBOR_X + 61, pose: 'stand' }
  ],
  bas: [
    { h: [9, 15], x: HARBOR_X + 70, pose: 'stand' },
    { h: [15, 18], x: HARBOR_X + 29, pose: 'stand' }
  ]
});
Object.assign(CHATTER, {
  mira: [{ t: 'Easy now. Let them come to you.' }],
  kiki: [{ t: 'East to the orange buoy!' }],
  bas: [{ t: 'Have you seen a blue fish today?' }]
});

Object.assign(NPCS.marisol.events, {
  6: [
    ['Marisol', "That moon painting was on Wren's wall for years."],
    ['Marisol', 'When the routes went dark, he said we ought to keep one light on at the harbor.'],
    ['You', 'Is that why your shop window is always lit?'],
    ['Marisol', 'It is now.']
  ],
  8: [
    ['Marisol', 'I put a second mug beside the till without thinking.'],
    ['You', 'We could use it now.'],
    ['Marisol', 'Yes. Tell me where you sailed today.']
  ]
});
Object.assign(NPCS.tobi.events, {
  6: [
    ['Tobi', 'Rusty has a pup. He keeps nosing the ramp when the Kettle comes in.'],
    ['Tobi', 'If you have the room, I think he would go with you. Come by the slipway whenever you are ready.'],
    ['You', 'Does he have a name?'],
    ['Tobi', 'That part is yours.']
  ],
  8: [
    ['Tobi', 'I finally found the squeak. It was the hinge on your cabin door.'],
    ['You', 'I think I would miss it if you fixed it.'],
    ['Tobi', "Good. I didn't bring the oil."]
  ]
});
Object.assign(NPCS.pell.events, {
  6: [
    ['Old Pell', 'Those lights beyond the Flats used to mark boats on their way home.'],
    ['Old Pell', 'Wren said the sea feels smaller when someone knows when to expect you.'],
    ['You', 'I can drop by again tomorrow.'],
    ['Old Pell', 'If the wind lets you. I will be here either way.']
  ],
  8: [
    ['Old Pell', 'I used to keep a list of every boat I could name by sound.'],
    ['Old Pell', 'The Kettle was the first. I have had to put her back on the list.'],
    ['You', 'I thought Tobi fixed the rattle.'],
    ['Old Pell', 'He did. I listen for the part after.']
  ]
});
