'use strict';
/* Calendar, festival activities, evening stalls and birthday panels. */
let calendarDay = null;
let festivalPlay = null;

function festivalTime(minutes) {
  return String(Math.floor(minutes / 60) % 24).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
}
function festivalLocation(event) {
  return festivalStop(event).name + ' · ' + festivalTime(event.start) + '–' + festivalTime(event.end);
}
function festivalIntroHTML() {
  return localFestivals()
    .map(event => `<button class="btn alt wide" data-festival-open="${event.id}">${event.name}</button>`)
    .join('');
}
function festivalById(id) {
  return [...FESTIVALS, ...MOON_EVENTS].find(event => event.id === id);
}
function calendarHTML() {
  const day = calendarDay || S.day;
  const first = day - ((day - 1) % SEASON_LEN);
  const birthday = d => Object.keys(FRIEND_BIRTHDAYS).filter(id => FRIEND_BIRTHDAYS[id] === festivalDate(d));
  const cells = Array.from({ length: SEASON_LEN }, (_, i) => {
    const date = first + i;
    const names = [
      ...festivalsOn(date).map(event => event.name),
      ...birthday(date).map(id => NPCS[id].name + '’s birthday')
    ];
    return `<button class="btn alt" data-calendar-day="${date}" aria-pressed="${date === day}" aria-current="${date === S.day ? 'date' : 'false'}" aria-label="Day ${i + 1}${names.length ? ' · ' + esc(names.join(', ')) : ''}">${i + 1}${names.length ? '<i></i>' : ''}</button>`;
  }).join('');
  const events = festivalsOn(day)
    .map(
      event => `<article class="npc"><strong>${event.name}</strong>
    <p>${festivalLocation(event)}</p><p>${event.reward}</p>
    ${festivalReachable(event) ? '' : '<p class="note">Patch the engine to reach this stop.</p>'}
    <button class="btn alt" data-event-chart="${event.stop}">Show on chart</button>
    ${day === S.day && localFestivals().includes(event) ? `<button class="btn" data-festival-open="${event.id}">Visit</button>` : ''}</article>`
    )
    .join('');
  const birthdays = birthday(day)
    .map(
      id => `<p>${NPCS[id].name}’s birthday · gifts earn triple friendship.
    ${id === 'ondo' && day === S.day && !canVisitOndo() && !giftWhy(id) ? '<button class="btn alt" data-birthday-post>Send a gift with Penny</button>' : ''}</p>`
    )
    .join('');
  const pets = S.pets.companions
    .filter(pet => petBirthday(pet.type, day))
    .map(pet => `<p>${esc(pet.name)}’s birthday · Visit Mira for a treat.</p>`)
    .join('');
  const contest = S.yearEvents.contest;
  return `<div class="acts"><button class="btn alt" data-calendar-day="${Math.max(1, first - SEASON_LEN)}" ${first === 1 ? 'disabled' : ''}>Previous</button>
    <b>${SEASONS[seasonOf(day)]} · Year ${festivalYear(day) + 1}</b>
    <button class="btn alt" data-calendar-day="${first + SEASON_LEN}">Next</button></div><div class="festival-grid">${cells}</div>
    <h3>${SEASONS[seasonOf(day)]} ${day - first + 1}</h3>${events + birthdays + pets || '<p>No events today.</p>'}
    ${
      contest && !contest.claimed && contest.grams >= 600 && (contest.day < S.day || S.time >= 720)
        ? '<button class="btn" data-festival-claim>Claim fishing trophy</button>'
        : ''
    }`;
}
function calendarAct(button) {
  if (button.dataset.calendarDay) {
    const day = Number(button.dataset.calendarDay);
    if (Number.isSafeInteger(day) && day > 0) calendarDay = day;
    openLog('calendar');
  } else if (button.dataset.eventChart) openMap(undefined, button.dataset.eventChart);
  else if (button.hasAttribute('data-birthday-post')) {
    if (!friendBirthday('ondo') || giftWhy('ondo')) return true;
    const reopen = () => openLog('calendar');
    panel('A gift for Ondo', giftHTML('ondo'), null, 'paper');
    pB.onclick = e => {
      const choice = e.target.closest('[data-act]');
      if (choice && !choice.disabled && friendBirthday('ondo')) npcAct(choice, reopen, reopen);
    };
  } else if (button.hasAttribute('data-festival-claim')) {
    claimFishingPrize();
    openLog('calendar');
  } else return false;
  return true;
}
function petBirthday(id, day = S.day) {
  const adopted = S.yearEvents.pets[id];
  return !!adopted && day >= adopted + FEST_DAYS && festivalDate(day) === festivalDate(adopted);
}
function claimFishingPrize() {
  const contest = S.yearEvents.contest;
  if (!contest || contest.claimed || contest.grams < 600 || (contest.day === S.day && S.time < 720)) return;
  contest.claimed = true;
  festivalFurnish('catchtrophy');
  save();
  toast('Moon catch trophy added to your Bag.');
}
function festivalProgressHTML(event) {
  if (event.id === 'contest') {
    const contest = S.yearEvents.contest?.day === S.day ? S.yearEvents.contest : null;
    return contest
      ? `<p>Best catch: ${contest.grams} g${contest.grams >= 200 ? ' · Ribbon earned' : ''}</p>
      <p>Claim the trophy in the Calendar after noon if you reach 600 g.</p>`
      : '<button class="btn big" data-fest-do="contest">Enter contest</button><p>Land a fish near Beacon One before noon. A 600 g catch earns the trophy.</p>';
  }
  if (event.id === 'sharing') {
    const meals = Object.keys(ITEMS).filter(id => ITEMS[id].food && S.items[id] > 0);
    return festivalFacts().shared
      ? '<p>Your dish is already on the table this year.</p>'
      : '<p>There is a seat for you. Bring a dish if you like.</p>' +
          meals
            .map(id => `<button class="btn alt" data-fest-do="share" data-id="${id}">Share ${ITEMS[id].name}</button>`)
            .join('');
  }
  if (event.id === 'lantern') {
    const lights = lanternLights();
    return (
      '<ul class="festival-lights">' +
      lights.map(([name, on]) => `<li><b>${on ? 'Lit' : 'Waiting'}</b> · ${name}</li>`).join('') +
      '</ul>' +
      [4, 8]
        .map(
          n =>
            `<button class="btn" data-fest-do="lantern" data-id="${n}" ${lights.filter(([, on]) => on).length < n || festivalFacts()['gift' + n] ? 'disabled' : ''}>Claim ${n}-lantern gift</button>`
        )
        .join('')
    );
  }
  if (event.id === 'market') {
    const goods = ['tea', 'riceball', 'soup'];
    const sell = [
      ...Object.keys(ITEMS).filter(id => (S.items[id] || 0) > 0 && Number.isFinite(ITEMS[id].sell)),
      ...(S.hold.length ? ['fish'] : [])
    ];
    return (
      '<h3>Market counter</h3>' +
      goods
        .map(
          id => `<p>${ITEMS[id].name} · ${marketPrice(id)} coins ${costHint(marketPrice(id))}
      <button class="btn" data-fest-do="food" data-id="${id}" ${S.coins < marketPrice(id) ? 'disabled' : ''}>Buy</button></p>`
        )
        .join('') +
      sell
        .map(
          id =>
            `<button class="btn alt" data-fest-do="sell" data-id="${id}">Sell ${id === 'fish' ? 'first fish' : esc(ITEMS[id].name)}</button>`
        )
        .join('') +
      '<details><summary>At the market</summary>' +
      Object.keys(NPCS)
        .map(id => `<p><b>${NPCS[id].name}</b> · ${esc(festivalGreeting(id))}</p>`)
        .join('') +
      '</details>'
    );
  }
  if (!event.game) return '';
  const result = festivalResult(event);
  return (
    `${result.won ? '<p>Activity complete.</p>' : ''}
  <div class="acts"><button class="btn big" data-fest-do="play">Start ${GAME_LABEL[event.game]}</button>
    ${event.game === 'petals' ? '<button class="btn alt" data-fest-do="rest">Untimed prompts</button>' : ''}</div>` +
    (event.id === 'flower'
      ? `<button class="btn alt" data-fest-do="show">Show the Kettle</button>${result.show ? '<p>Boat show commendation earned.</p>' : ''}`
      : '')
  );
}
const GAME_LABEL = {
  turn: 'kite turns',
  petals: 'petal catch',
  parade: 'parade',
  pairs: 'glass matching',
  signals: 'signal watch'
};
const marketPrice = id => ITEMS[id].buy ?? (id === 'soup' ? 65 : 0);
function festivalStall(event) {
  const result = festivalResult(event);
  const mat = ['flower', 'lagoon', 'glass', 'market'].includes(event.id) && !result.mat;
  const seeds = event.id === 'flower' ? Math.max(0, 2 - pearlFestivalUsed()) : 0;
  return (
    (mat
      ? `<p>Petal mat · 180 coins ${costHint(180)}<button class="btn" data-fest-do="mat" ${S.coins < 180 ? 'disabled' : ''}>Buy mat</button></p>`
      : '') +
    (seeds
      ? `<p>Pearlberry seed · 90 coins · ${seeds} left ${costHint(90)}
    <button class="btn" data-fest-do="seed" ${S.coins < 90 ? 'disabled' : ''}>Buy seed</button></p>`
      : event.id === 'flower'
        ? '<p>Pearlberry seeds sold out today.</p>'
        : '')
  );
}
function pearlFestivalUsed() {
  return festivalFacts().pearls || 0;
}
function festivalRecipeFor(event) {
  return FEST_RECIPES.find(recipe => recipe.event === event.id)?.id;
}
function openFestival(id) {
  const event = festivalById(id);
  if (!event || !localFestivals().includes(event)) return;
  festivalPlay = null;
  const record = festivalResult(event);
  if (!record.visit) {
    record.visit = 1;
    if (event.date) festivalFact('joined');
    if (event.id === 'flower') festivalLearn(festivalRecipeFor(event));
    save();
  }
  panel(
    event.name,
    `<p>${festivalLocation(event)} · with ${event.host}</p>
    ${festivalProgressHTML(event)}${festivalStall(event)}`,
    () => {
      festivalPlay = null;
    },
    'paper'
  );
  pB.onclick = e => {
    const button = e.target.closest('[data-fest-do]');
    if (!button || button.disabled || !localFestivals().includes(event)) return;
    festivalAction(event, button.dataset.festDo, button.dataset.id);
  };
}
function festivalAction(event, action, id) {
  const record = festivalResult(event);
  if (action === 'play' || action === 'rest') return startFestivalPlay(event, action === 'rest');
  if (action === 'contest' && S.yearEvents.contest?.day !== S.day)
    S.yearEvents.contest = { day: S.day, grams: 0, claimed: false };
  else if (action === 'share' && !festivalFacts().shared && ITEMS[id]?.food && spendItem(id, 1)) {
    festivalFact('shared');
    festivalLearn(festivalRecipeFor(event));
  } else if (action === 'lantern') {
    const n = Number(id);
    const facts = festivalFacts();
    if (![4, 8].includes(n) || lanternLights().filter(([, on]) => on).length < n || facts['gift' + n]) return;
    facts['gift' + n] = 1;
    if (n === 4) {
      S.items.tea = (S.items.tea || 0) + 2;
      S.items.soup = (S.items.soup || 0) + 1;
    } else {
      festivalFurnish('beaconribbon');
      S.yearEvents.ribbonWinter = true;
    }
  } else if (action === 'show' && event.id === 'flower') {
    const score =
      Math.min(4, S.gd.pots.filter(pot => pot?.crop).length) +
      Math.min(2, Object.keys(S.placed).filter(slot => slot.startsWith('ext')).length);
    if (score >= 3) record.show = 1;
    toast(
      score >= 3 ? 'A commendation for the Kettle.' : 'Grow three roof pots or add exterior decorations for the show.'
    );
  } else if (action === 'mat' && !record.mat && S.coins >= 180) {
    S.coins -= 180;
    S.furn.petalmat = (S.furn.petalmat || 0) + 1;
    record.mat = 1;
  } else if (action === 'seed' && event.id === 'flower' && pearlFestivalUsed() < 2 && S.coins >= 90) {
    S.coins -= 90;
    S.seeds.pearlberry = (S.seeds.pearlberry || 0) + 1;
    festivalFacts().pearls = pearlFestivalUsed() + 1;
    record.seed = (record.seed || 0) + 1;
  } else if (
    event.id === 'market' &&
    action === 'food' &&
    ['tea', 'riceball', 'soup'].includes(id) &&
    S.coins >= marketPrice(id)
  ) {
    S.coins -= marketPrice(id);
    S.items[id] = (S.items[id] || 0) + 1;
  } else if (event.id === 'market' && action === 'sell') {
    if (id === 'fish' && S.hold.length) sellFish(S.hold.shift());
    else if (Number.isFinite(ITEMS[id]?.sell)) {
      const grade = CROPS[id] ? Object.keys(cropLots(id)).find(key => cropLots(id)[key]) : undefined;
      if (spendItem(id, 1, grade)) S.coins += grade ? cropPrice(id, grade) : ITEMS[id].sell;
    }
  }
  save();
  openFestival(event.id);
}
function startFestivalPlay(event, untimed) {
  if (!event.game) return;
  const rand = rng(S.day * 173 + event.date);
  const cards = [0, 0, 1, 1, 2, 2];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  festivalPlay = {
    event,
    untimed,
    shots: 0,
    score: 0,
    left: 25000,
    stamp: performance.now(),
    cards,
    exposed: [],
    matched: [],
    prompts: Array.from({ length: 12 }, () => Math.floor(rand() * 3))
  };
  festivalGameFrame();
}
function festivalGameFrame() {
  const game = festivalPlay;
  if (!game) return;
  const { event } = game;
  const colors = ['Rose', 'Amber', 'Blue'];
  const pos = game.prompts[game.shots];
  const prompt =
    event.game === 'pairs'
      ? 'Turn over two matching pieces.'
      : event.game === 'parade'
        ? 'Follow the next marker with your companion.'
        : event.game === 'signals'
          ? 'Choose the number of flashes: ' + (pos + 1)
          : 'Next marker · ' + ['Left', 'Center', 'Right'][pos];
  const choices =
    event.game === 'pairs'
      ? game.cards.map(
          (value, i) =>
            `<button class="btn alt" data-fest-choice="${i}" ${game.matched.includes(i) || game.exposed.includes(i) ? 'disabled' : ''}>${game.matched.includes(i) || game.exposed.includes(i) ? colors[value] : 'Glass ' + (i + 1)}</button>`
        )
      : (event.game === 'signals' ? ['1', '2', '3'] : ['Left', 'Center', 'Right']).map(
          (label, i) => `<button class="btn alt" data-fest-choice="${i}">${label}</button>`
        );
  const seconds = event.game === 'petals' && !game.untimed;
  panel(
    event.name,
    `<p>${prompt}</p><p>Progress ${game.score}/${event.target}
    ${seconds ? ' · <span id="festival-time">' + Math.ceil(game.left / 1000) + '</span>s' : ''}</p>
    <div class="acts">${choices.join(' ')}</div><button class="btn alt" data-fest-stop>Back</button>`,
    () => {
      if (festivalPlay === game) festivalPlay = null;
    },
    'paper'
  );
  pB.onclick = e => {
    if (e.target.closest('[data-fest-stop]')) return openFestival(event.id);
    const button = e.target.closest('[data-fest-choice]');
    if (button && !button.disabled) festivalChoice(Number(button.dataset.festChoice));
  };
  if (seconds && !game.timer) {
    const tick = stamp => {
      if (festivalPlay !== game || pnl.hidden || !$('#festival-time')) return;
      if (document.hasFocus() && !document.hidden) game.left -= Math.min(100, stamp - game.stamp);
      game.stamp = stamp;
      if (game.left <= 0) return finishFestivalPlay(false);
      $('#festival-time').textContent = Math.ceil(game.left / 1000);
      requestAnimationFrame(tick);
    };
    game.timer = true;
    requestAnimationFrame(tick);
  }
}
function festivalChoice(choice) {
  const game = festivalPlay;
  if (!game || pnl.hidden || document.hidden) return;
  if (game.event.game === 'pairs') {
    if (game.matched.includes(choice) || game.exposed.includes(choice) || game.exposed.length === 2) return;
    game.exposed.push(choice);
    if (game.exposed.length === 2) {
      const [a, b] = game.exposed;
      if (game.cards[a] === game.cards[b]) {
        game.matched.push(a, b);
        game.exposed = [];
        game.score++;
      } else
        setTimeout(() => {
          if (festivalPlay !== game) return;
          game.exposed = [];
          festivalGameFrame();
        }, 650);
    }
  } else {
    if (choice === game.prompts[game.shots]) game.score++;
    game.shots++;
  }
  if (game.score >= game.event.target) finishFestivalPlay(true);
  else if ((game.event.game === 'turn' && game.shots >= 5) || game.shots >= game.prompts.length)
    finishFestivalPlay(false);
  else festivalGameFrame();
}
function finishFestivalPlay(won) {
  const { event } = festivalPlay;
  if (won) {
    festivalResult(event).won = 1;
    if (['kite', 'lagoon'].includes(event.id)) festivalFurnish('beaconribbon');
    if (['glass', 'watch'].includes(event.id)) festivalLearn(festivalRecipeFor(event));
    save();
  }
  openFestival(event.id);
  toast(won ? 'Well played!' : 'You can try again while the festival is open.');
}

function festivalLink(e) {
  const event = e.target.closest('[data-festival-open]');
  if (!event) return false;
  openFestival(event.dataset.festivalOpen);
  return true;
}
function openFestivalSquare() {
  const events = localFestivals().filter(event => event.stop === 'harbor');
  if (events.length === 1) return openFestival(events[0].id);
  panel('Festival square', festivalIntroHTML(), null, 'paper');
  pB.onclick = festivalLink;
}
function petBirthdayHTML() {
  const claimed = festivalFacts().petTreats || [];
  return S.pets.companions
    .filter(pet => petBirthday(pet.type))
    .map(
      pet =>
        `<p>Mira saved a treat for ${esc(pet.name)}’s birthday.
    <button class="btn alt" data-pet-treat="${pet.type}" ${claimed.includes(pet.type) ? 'disabled' : ''}>${claimed.includes(pet.type) ? 'Treat collected' : 'Take treat'}</button></p>`
    )
    .join('');
}
function fishingLampHTML() {
  if (S.items.nightFishingLamp)
    return `<p>Night fishing lamp · Illuminates your line at night.
      <button class="btn" data-act="gear-lamp-toggle">${S.yearEvents.lamp ? 'Unequip lamp' : 'Equip lamp'}</button></p>`;
  const gate = !S.lit.b1 ? 'Light Beacon One first.' : !S.leg.rest.mast ? 'Restore the mast lamps with Tobi.' : '';
  return `<p>Night fishing lamp · 180 coins · 3 Scrap metal and 1 Sea glass
    ${costHint(FISH_LAMP_PRICE, FISH_LAMP_NEED, gate)}
    <button class="btn" data-act="gear-lamp" ${gate || S.coins < FISH_LAMP_PRICE || !haveNeed(FISH_LAMP_NEED) ? 'disabled' : ''}>Buy night lamp</button></p>`;
}
function fishingLampAct(button) {
  if (button.dataset.act === 'gear-lamp-toggle' && S.items.nightFishingLamp) S.yearEvents.lamp = !S.yearEvents.lamp;
  else if (
    button.dataset.act === 'gear-lamp' &&
    !S.items.nightFishingLamp &&
    S.lit.b1 &&
    S.leg.rest.mast &&
    S.coins >= FISH_LAMP_PRICE &&
    haveNeed(FISH_LAMP_NEED)
  ) {
    S.coins -= FISH_LAMP_PRICE;
    useNeed(FISH_LAMP_NEED);
    S.items.nightFishingLamp = 1;
    S.yearEvents.lamp = true;
  } else return false;
  save();
  return true;
}
