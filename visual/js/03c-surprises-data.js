'use strict';
/* Halcyon Drift · weather odds, daily surprises and Penny's deliveries. */

// One in five days is rainy. The first evening keeps the opening's original lighting.
const WEATHER = {
  clear: { name: 'Clear', weight: 45 },
  cloudy: { name: 'Cloudy', weight: 20 },
  rain: { name: 'Rain', weight: 20 },
  fog: { name: 'Morning fog', weight: 15 }
};
const FOG_END = 10 * 60;
const RAIN_BITE = 1.5;
const SURPRISES = {
  turtle: { name: 'Turtle in a drift net', from: 7 * 60, to: 20 * 60, weights: [2, 3, 2] },
  dolphins: { name: 'Passing dolphins', from: 8 * 60, to: 17 * 60, weights: [3, 5, 3] },
  bottle: { name: 'Message in a bottle', from: 6 * 60, to: 22 * 60, weights: [5, 3, 4] },
  shower: { name: 'Passing shower', from: 12 * 60, to: 13 * 60, weights: [3, 4, 2] },
  fisher: { name: 'Stranded fisher', from: 7 * 60, to: 19 * 60, weights: [5, 3, 2] },
  swirl: { name: 'Fish swirl', from: 13 * 60, to: 14 * 60, weights: [4, 5, 4] },
  fogfish: { name: 'Fish in the mist', from: 6 * 60, to: FOG_END, weights: [5, 6, 7] },
  rainbow: { name: 'Evening rainbow', from: 17 * 60, to: 19 * 60, weights: [4, 3, 4] }
};
const SURPRISE_REACH = 155;
const SURPRISE_PRIZES = { treasure: 75, tow: 90, friendship: 20 };
const DOLPHIN_SPEED = 1.35;
const MAILBOX = ONE_KETTLE ? { x: -126, y: -43 } : { x: 55, y: -48 };
const RUSTY = { x: HARBOR_X - 91, y: 225 };
const WREN_LETTERS = [
  {
    id: 'wren-1',
    title: 'The second circle',
    text: 'Little sailor, the empty circles on my chart are on purpose. Light the first lamp with Pell, then look east. A lit route is a current. You will feel the Kettle lean into it before you see the glow.'
  },
  {
    id: 'wren-2',
    title: 'Beyond the glass',
    text: 'When you reach the Flats, wait for the sky to turn violet. The glass there holds the last light. Look just past it for a lamp that has been dark so long it looks like another rock.'
  },
  {
    id: 'wren-3',
    title: 'A song under the water',
    text: 'I used to think the beacons were the loudest things out there. Turn the engine off once in a while. There is an old song underneath the water, and a keeper knows how to listen.'
  },
  {
    id: 'wren-4',
    title: 'Room at the table',
    text: 'Nobody relights a route alone. Marisol will tell you I tried. Before you go, have something hot and leave the kettle on. There is always room at our table for one more.'
  }
];
const HARBOR_MAIL = [
  {
    id: 'marisol-request',
    title: 'A note from Marisol',
    text: 'Morning, sailor. Would you check the request in your log when you get a moment? I can make do either way. Swing by if you fancy a chat.'
  },
  {
    id: 'pell-invitation',
    title: 'Pell leaves the light on',
    text: 'There is a bench at Beacon One and a cup with your name on it. Stop by whenever the water takes you this way. No need to bring anything.'
  },
  {
    id: 'tobi-bill',
    title: 'An invoice from Tobi',
    text: 'For looking at the Kettle and muttering: 0 coins. For Rusty supervising the looking and muttering: also 0 coins. I can put it on your tab.'
  },
  {
    id: 'marisol-invitation',
    title: 'An invitation from Marisol',
    text: 'Come see the fish tank when you are in the harbor. Tobi claims the little one is judging him. I think it just likes the sound of his hammer.'
  }
];
