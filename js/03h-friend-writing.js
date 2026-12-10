'use strict';
/* Seasonal conversation lines, ordered by season, then by heart band. */
const FRIEND_SEASONS = {
  marisol: [
    [
      'Put those radishes on the top shelf, love. They won’t get crushed there.',
      'First seedlings of the year. Everybody checks their pots twice.'
    ],
    [
      'Mira swears her lettuce looks better in sea air. I let her think it’s the air.',
      'Tobi came in for one nail. He left with lunch.'
    ],
    [
      'I saved Wren’s stool for the neighbors this morning. Somebody finally sat on it.',
      'If you bring more radishes than you can eat, I know a kitchen with room.'
    ],
    [
      'Put the melons in the shade. They can wait until I finish weighing this fish.',
      'The market smells of warm planks and tea after sunset.'
    ],
    [
      'Ondo tied up outside at noon. We traded shade for an extra bag of seeds.',
      'I asked Tobi for an awning. He measured three times and called it a fence.'
    ],
    [
      'Come back when it cools off. I’m leaving the door open for the evening crowd.',
      'Your Kettle has more color than my whole storefront this summer.'
    ],
    [
      'Leave the muddy roots in the basket. I’ll sort them after lunch.',
      'Bring an extra bowl to the supper if you can spare one.'
    ],
    [
      'Bas brought me a list of the fish he wants to meet. I asked which ones I can sell.',
      'The night cook has a spare stool. I’m practicing sitting in it.'
    ],
    [
      'I wrote down who brought the first dish last year. There were too many names for the margin.',
      'Keep the good beans for your galley. I’ll buy the rest.'
    ],
    [
      'Set your basket by the warm window, love. Your fingers look cold.',
      'The shop smells of kelp soup again. It works better than my little heater.'
    ],
    [
      'Mira brought a bundle of clean towels for the dock. I owed her a favor before she asked.',
      'Wren could count winter days by how crooked the light fell on the shelves.'
    ],
    [
      'Pell asked for a lantern cup. I set one on Wren’s stool with his name on it.',
      'Let somebody else lock up tonight. I’m going to see the lights.'
    ]
  ],
  tobi: [
    [
      'First dry plank of the year. Put a pencil to it before you put a saw to it.',
      'Check the hinge before you blame the door.'
    ],
    [
      'Marisol keeps feeding me at noon. Says I measure better afterward.',
      'Kiki asked for a shorter mast. Turned out she meant a kite.'
    ],
    [
      'Wren used to bring the bent nail back to show me where it failed.',
      'Your roof is busy. Leave room to reach the bolts.'
    ],
    ['Hot boards swell. Leave a bit of space.', 'Rusty found the only patch of shade I hadn’t put a toolbox in.'],
    [
      'Mira wanted a gate that opens with one elbow. Good specification.',
      'Bas heard a singing mooring ring. Loose pin. He asked me to leave it.'
    ],
    [
      'The new engine holds its note uphill on the swell. Listen next time.',
      'Leave the hot tools on the bench. I’ll lock up after the stall shuts.'
    ],
    ['Keep the leaves out of your bilge.', 'South wind leaves a different stain on the rail.'],
    [
      'Ondo brought two hinges that don’t match. I can use both.',
      'Marisol says there’s dinner on the square. I said I was stopping for a minute.'
    ],
    [
      'Wren used to steady the end of the plank and let me take credit for the straight cut.',
      'You’ve got the hang of easing off before the jetty.'
    ],
    [
      'A little lamp oil on the hinge. Wipe the excess.',
      'The ropes harden before dawn. Coil them while you still can.'
    ],
    [
      'Pell sent a note about the third step. I checked the fifth too.',
      'Rusty wants my mat. I’ve got another one under the bench.'
    ],
    [
      'I’ll take the loose stool to the square. You can carry the lantern.',
      'Think I’ll leave the shop light on tonight. Folks can get home by it.'
    ]
  ],
  pell: [
    [
      'A small fish came past the steps just as the pot boiled.',
      'Watch where you step. The third plank still dries last.'
    ],
    [
      'Bas asked what the fish do when we’re asleep. I told him I was asleep too.',
      'Tobi fixed the rail without telling me. New wood smells different in rain.'
    ],
    [
      'Wren taught me to set down my line when a visitor had something to say.',
      'You know what that light looks like from the low side of a wave now.'
    ],
    ['The morning bite finishes before the stones get hot.', 'Bring water if you’re staying out by the beacon.'],
    [
      'Ondo can tell a change of wind by the edge of her tea. I watch the gulls.',
      'Kiki’s kite hooked on the rail. I held the string while she climbed down.'
    ],
    [
      'Pull up a seat. The fish can take their time.',
      'You and your boat make a different shadow as you come up the route. I’m getting used to it.'
    ],
    ['Cold tea and a long wait. I’ve had good mornings on less.', 'The tide dropped early. Mind the exposed nails.'],
    [
      'Mira brought me a small bowl of soup. The lid stayed on the whole way.',
      'Marisol left a lantern at the landing. Says one good light is worth two letters.'
    ],
    [
      'I left the log open for another hand. First time the page looked wide enough.',
      'Wren could tell it was autumn by the swells between here and the Flats.'
    ],
    [
      'The wind catches the first word. Say the second one louder.',
      'Keep a little wick above the oil. Enough for a steady light.'
    ],
    [
      'Bas drew the beacon without its top. He was looking from the steps.',
      'Tobi stayed to check the rail again. I asked him to stay for tea instead.'
    ],
    [
      'You can keep watch from a chair. Took me forty years to find that out.',
      'I’ll look for your lantern when I go round the top.'
    ]
  ],
  mira: [
    ['Let them smell the sleeve first. Hands can wait.', 'I left a dish by the jetty. Every paw found it.'],
    [
      'Marisol sent lettuce wrapped like a parcel worth signing for.',
      'Kiki taught a pet her starting whistle. Now she has to start supper on time.'
    ],
    [
      'That quiet seat used to be for my first guest. You and your friend may borrow it.',
      'The little one comes up on their own now. Your patience helped.'
    ],
    [
      'Put a bowl in the shade before you take a second trip.',
      'The turtle likes a warm board and a cold patch of water. Both at once.'
    ],
    [
      'Tobi made a gate I can open with a tray in my arms. He called it a hinge repair.',
      'Pell sends the little shells with the edges already smooth.'
    ],
    [
      'Your companion checks where you’re going before deciding where to lie down.',
      'I’ve started leaving a fresh towel at your berth. Half the time I use it myself.'
    ],
    [
      'I put the feed tins under the broad roof. Rain on the lids makes some of them hide.',
      'The shy ones will still come out for a crunch of lettuce.'
    ],
    [
      'Bas drew a turtle under the bench. The turtle is about that size from Bas’s height.',
      'Ondo brought a dry sack through all that weather. I gave her a seat before I opened it.'
    ],
    [
      'Once I kept the old room empty for a whole season. I thought a happy animal might want to come back.',
      'We can look after each other and still choose different homes.'
    ],
    [
      'Mind the dry board by the gate. The rest are slick.',
      'Some mornings the turtles are the last to get up. So am I.'
    ],
    [
      'Marisol has spare soup if you bring her a bowl. I keep two clean here.',
      'The twins can fold a blanket better than they can agree how to carry it.'
    ],
    [
      'The quiet pet has picked the noisy house. I think quiet was what they grew out of.',
      'Walk your usual way. I want to see where your friend chooses to stop.'
    ]
  ],
  kiki: [
    ['I can get the kite over that post. Hold this.', 'First one to the other end gets to choose the next course.'],
    [
      'Bas moved my mark two steps. He says the sea did it.',
      'Pell says the string is long enough to cross the water. I say try it.'
    ],
    [
      'You can wave the start this time. I want to see what I’ve been doing.',
      'I put the mark where the little kids can see it now.'
    ],
    ['Race you as far as the shade.', 'The boats look faster from down here.'],
    [
      'Mira says the pet can choose the parade speed. I have to walk slower than a turtle.',
      'Tobi filed the sharp bit off my kite. It still flies the same.'
    ],
    [
      'Want to test the long course with me? Once around, then we let Bas try.',
      'I set a mark beside your Kettle. That’s where I’d stop if I were tired.'
    ],
    ['My pockets are full of wet string.', 'Go on, try the little turn. The rest of us missed it too.'],
    [
      'Bas would call that fog blue. I call it missing my course.',
      'Mum says I can do the start after I carry the bowls back.'
    ],
    [
      'I moved the last turn closer on purpose. I’ll tell Bas when he’s finished drawing it.',
      'We could leave the last place empty and see who comes.'
    ],
    [
      'Your hands fit round that lantern better than mine do.',
      'We need a shorter course. I get cold before the finish.'
    ],
    [
      'Pell said look for the low light, so I stood on the bottom step.',
      'Marisol told me to run quieter. I’m trying it on the loose boards.'
    ],
    [
      'I can shout for the others while you sail it.',
      'I put the first starting flag in your spot. It’s your turn if you want it.'
    ]
  ],
  bas: [
    [
      'A fish the color of the rail came right up under my boot.',
      'I counted four good spots to look down through the planks.'
    ],
    [
      'Kiki says the mark moved. I drew a line round it to see.',
      'Pell knows a small fish that hides under bigger ones. I want to draw that.'
    ],
    [
      'Look, I left your page blank so you can put down what you saw.',
      'Mira let me watch the pet she usually keeps out of sight.'
    ],
    ['The water under the shade looks a different blue.', 'One fish turned twice before I remembered to blink.'],
    [
      'Kiki’s kite looks like a sideways fish. She says that’s why it’s quick.',
      'Marisol gave me a dry bag for my drawings. I tested it with a pebble first.'
    ],
    [
      'I wrote where your boat was when I saw it. Maybe you drew the same fish.',
      'Some notes are better when two people can check them.'
    ],
    [
      'Rain makes circles the size of tiny mouths on the water.',
      'A fish at dusk can look silver on one side and pink on the other.'
    ],
    [
      'Pell said wait until the tail turns. Now I’m drawing the tails first.',
      'Mira says let the fish have a quiet minute. Then I start counting.'
    ],
    [
      'I can show both drawings even if the tails don’t match.',
      'Your catch from the Flats gets the next space in the book.'
    ],
    [
      'The good blue is hard to see in winter. Look just below the lamp.',
      'I have to take my glove off to draw the small fins.'
    ],
    [
      'Marisol gave me a light cup so I could see my drawing on the porch.',
      'Kiki had a good view and still missed the stripe I saw. I like that.'
    ],
    [
      'I used to keep the nicest notes at the bottom. You can pick the next one.',
      'There’s space beside my story for yours. I sharpened the pencil.'
    ]
  ],
  ondo: [
    [
      'I keep the spring seeds in the driest tin.',
      'Marisol put aside a string bag for me. Makes a good trade quicker.'
    ],
    [
      'Let the wind have the outside of the awning. The shade underneath is ours.',
      'Mira sent me back with an empty feed sack. It fit all the way under the seat.'
    ],
    [
      'I had tea at the lagoon while the squall went over. Best thing I did with the afternoon.',
      'Pell says you can see weather in the rim of a cup. Haven’t spilled mine yet.'
    ],
    [
      'Keep your seeds dry and your ledger somewhere you can find it.',
      'A windy crossing is a poor reason to miss the evening meal.'
    ]
  ]
};
const FRIEND_NOTES = {
  marisol: {
    rain: 'Move that basket inside, love. I’ve got dry paper under the counter.',
    night: 'I leave the little lamp on for the last boat.',
    birthday: 'I saved a slice for whoever remembered the day.',
    beacon: 'Pell has a light now. I’ll put another cup out.'
  },
  tobi: {
    rain: 'Wet wood can wait. There’s room under the roof.',
    night: 'Listen to the hull while nobody’s walking on it.',
    birthday: 'A day off? Hm. Could try it.',
    beacon: 'I can see Pell’s light from the last bolt on the slipway.'
  },
  pell: {
    rain: 'The wet steps tell you where the wind came from.',
    night: 'After dark the sea sounds closer.',
    birthday: 'I’ll put the big kettle on, then.',
    beacon: 'First full watch with a light I can see from the water.'
  },
  mira: {
    rain: 'There’s a dry corner in the run if you want to sit near them.',
    night: 'They all make their same little settling noises, one after another.',
    birthday: 'Come sit with me for a minute. The animals have already picked a chair.',
    beacon: 'I can follow your light out beyond the jetty now.'
  },
  kiki: {
    rain: 'We can race under the awning. It’s exactly four planks.',
    night: 'A lantern would make a much better finish line.',
    birthday: 'We get two turns today. One each.',
    beacon: 'I bet the old light can see our kite.'
  },
  bas: {
    rain: 'I’m taking the paper inside. The fish can stay wet.',
    night: 'That fish turned blue when it passed the light.',
    birthday: 'I’m saving a blank page for today.',
    beacon: 'Pell’s light left a long stripe on the water.'
  },
  ondo: {
    rain: 'Dry seeds are worth a minute under canvas.',
    night: 'I can see where to tie up without opening the chart.',
    birthday: 'Trade you a seat by the kettle for a little company.',
    beacon: 'Some crossings feel shorter when somebody leaves a light on.'
  }
};
const FRIEND_HEART_STORIES = {
  marisol: {
    6: [
      'I still put out Wren’s cup when there’s a slow morning.',
      'When nobody comes through the door, I count the crates just to keep moving.',
      'Come back after the next delivery. I could use somebody to hold the ledger.'
    ],
    8: [
      'I kept a sale agreement in the bottom of this drawer.',
      'The buyer would have cleared out Wren’s stool before the paint dried.',
      'I never signed. I’m starting to let other people help keep it that way.'
    ],
    10: [
      'Tobi opened up for me while I went down to the square.',
      'That was the first morning I didn’t reach for the shop keys.',
      'Here. The first copy of the shared ledger. Leave room for the next name.'
    ]
  },
  tobi: {
    10: [
      'Take the helm. Just a short run past the last post.',
      'You heard where she started to shake and eased off. Wren would have heard it too.',
      'Take this plane iron. Sharpen the back before you use it.'
    ]
  },
  pell: {
    6: [
      'I’ve started carrying less oil up the steps so my hands can keep hold of the rail.',
      'Some nights the climb takes twice as long.',
      'Come back when the wind drops. I’ll show you how I trim the wick.'
    ],
    8: [
      'Here is the watch log. See the space after the evening entry?',
      'I set it aside for another hand. Then I filled it in myself for a month.',
      'The blank part is staying blank tonight.'
    ],
    10: [
      'I sat on the lower step while someone else kept the light.',
      'Still counted the flashes. Couldn’t help it.',
      'Keep this mug. Tea tastes the same when it’s somebody else’s watch.'
    ]
  },
  mira: {
    6: [
      'I put food out for the shy one and moved it three times.',
      'They finally came out when I was busy helping someone else.',
      'I could stand to leave a little more room.'
    ],
    8: [
      'I kept a space ready for the first animal I found a home for.',
      'They came back exactly once. Spent the whole visit watching the gate for their person.',
      'After that I let somebody else have the blanket.'
    ],
    10: [
      'Show me where your companion stops on a normal walk.',
      'There. They’ve picked a spot you never would have picked for them.',
      'Take this tile from the old porch. A piece of both homes.'
    ]
  },
  kiki: {
    6: [
      'I shouted the rules until everybody stopped listening.',
      'Then I started over with one rule about where to turn.',
      'We got three more people to try.'
    ],
    8: [
      'I redrew the far mark after Bas missed it.',
      'He thought I wanted a harder turn. I wanted one he could see.',
      'Say it was your idea if he asks.'
    ],
    10: [
      'Somebody else can wave the flag today.',
      'I can show the new kids how to start while they wait.',
      'Here’s my first kite frame. Don’t stretch it too tight.'
    ]
  },
  bas: {
    6: [
      'Most of my notes say something like maybe a little blue.',
      'I keep the certain ones on top so people can see them.',
      'You can read underneath if you want.'
    ],
    8: [
      'Kiki and I drew the same fish. Look at the two different tails.',
      'I thought one of us had to be wrong.',
      'Pell says we both saw what we saw.'
    ],
    10: [
      'I made a space for someone else in my fish book.',
      'I don’t even have to see the next fish, if you can tell me about it.',
      'Keep the first box I used. There are no good notes stuck to the bottom anymore.'
    ]
  },
  ondo: {
    10: [
      'This line on the chart is the first trip I turned back from.',
      'I had enough to trade at the next stop. I went back because there was a seat for me.',
      'Take a copy. Leave some blank water around the edge.'
    ]
  }
};
for (const [id, stories] of Object.entries(FRIEND_HEART_STORIES)) {
  for (const [heart, lines] of Object.entries(stories)) {
    NPCS[id].events ||= {};
    NPCS[id].events[heart] ||= lines.map(line => [NPCS[id].name, line]);
  }
}

const FIRST_FRIEND_STORIES = {
  mira: {
    2: [
      'I knock on the rail before bringing feed.',
      'Some of them hear that from the other end of the jetty.',
      'Go on, knock once. It’s nice when somebody comes just to visit.'
    ],
    4: [
      'That one took a whole week to choose a cushion.',
      'First morning on it, I left the shop shut for another minute.',
      'There are worse ways to start the day.'
    ]
  },
  kiki: {
    2: [
      'Count the marks before you go. I always count them twice.',
      'Once I forgot the finish. We raced all the way home instead.',
      'That was better than the race I planned.'
    ],
    4: [
      'I can tell the lever moved by the sound of the wake.',
      'I used to look for the hand. It made me miss the next turn.',
      'Come on, do the little turn once so I can hear it.'
    ]
  },
  bas: {
    2: [
      'I draw the tail first so it doesn’t get away.',
      'Sometimes the rest of the fish has to wait until tomorrow.',
      'It’s easier if I leave a space for the stripe.'
    ],
    4: [
      'See that little gap in the shoal?',
      'One fish can swim through it, and all the others follow.',
      'I like being there when the gap opens.'
    ]
  },
  ondo: {
    2: [
      'I tie each tin with a different knot.',
      'When the light’s gone, I can still find the dry seeds by touch.',
      'Feel this one. That’s the tin I’d take into fog.'
    ],
    6: [
      'A long crossing gives you time to decide what to sell.',
      'It also gives you time to think about who might be waiting on the other side.',
      'I used to finish the first list and leave the second one blank.'
    ]
  }
};
for (const [id, stories] of Object.entries(FIRST_FRIEND_STORIES))
  for (const [heart, lines] of Object.entries(stories))
    NPCS[id].events[heart] ||= lines.map(line => [NPCS[id].name, line]);
