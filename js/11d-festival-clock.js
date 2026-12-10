'use strict';
/* Date matching, yearly persistence and transactions shared by festival venues. */
const festivalYear = day => Math.floor((day - 1) / FEST_DAYS);
const festivalDate = day => ((day - 1) % FEST_DAYS) + 1;
const friendBirthday = id => FRIEND_BIRTHDAYS[id] === festivalDate(S.day);
const festivalKey = (event, day = S.day) =>
  event.date ? event.id + ':' + (day - festivalDate(day) + event.date) : event.id + ':' + day;
const festivalStop = event => SEA_STOPS.find(stop => stop.id === event.stop);

function festivalsOn(day) {
  const date = festivalDate(day);
  return FESTIVALS.filter(event => event.date === date).concat(
    MOON_EVENTS.filter(event => (event.id === 'sharing' ? date >= 46 && date <= 52 : (day + 2) % 7 === event.moon))
  );
}
function festivalReachable(event) {
  return !['observatory', 'lagoon'].includes(event.stop) || !!S.leg.rest.engine;
}
function festivalHere(event) {
  return (
    (scene === 'shore' && event.stop === 'harbor') ||
    (scene === 'sea' &&
      event.stop !== 'harbor' &&
      Math.abs(festivalStop(event).x - S.boatX) < 150 &&
      Math.abs(B.v) < 40)
  );
}
function festivalOpen(event) {
  return festivalsOn(S.day).includes(event) && S.time >= event.start && S.time < event.end;
}
function localFestivals() {
  return festivalsOn(S.day).filter(event => festivalOpen(event) && festivalReachable(event) && festivalHere(event));
}

function validFestivalState(state, day) {
  if (!state || typeof state !== 'object' || Array.isArray(state)) return false;
  const { results, unique, learned, pets, lines, years, contest, lamp, ribbonWinter } = state;
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const count = value => Number.isSafeInteger(value) && value >= 0;
  if (
    ![results, unique, learned, pets, lines, years].every(record) ||
    typeof lamp !== 'boolean' ||
    typeof ribbonWinter !== 'boolean'
  )
    return false;
  const keys = [...FESTIVALS, ...MOON_EVENTS].map(event => event.id);
  for (const [key, value] of Object.entries(results)) {
    const [id, date, extra] = key.split(':');
    if (
      extra !== undefined ||
      !keys.includes(id) ||
      !count(+date) ||
      +date < 1 ||
      +date > day ||
      !festivalsOn(+date).some(event => event.id === id) ||
      !record(value) ||
      Object.entries(value).some(
        ([flag, number]) =>
          !['visit', 'won', 'mat', 'seed', 'claimed', 'show'].includes(flag) ||
          !count(number) ||
          number > (flag === 'seed' ? 2 : 1)
      )
    )
      return false;
  }
  for (const [key, value] of Object.entries(unique))
    if (!Object.hasOwn(FEST_FURNISHINGS, key) || value !== true) return false;
  for (const [key, value] of Object.entries(learned))
    if (!FEST_RECIPES.some(recipe => recipe.id === key) || value !== true) return false;
  for (const [key, date] of Object.entries(pets))
    if (!Object.hasOwn(PET_TYPES, key) || !count(date) || date < 1 || date > day) return false;
  for (const [id, entries] of Object.entries(lines)) {
    if (
      !Object.hasOwn(NPCS, id) ||
      !Array.isArray(entries) ||
      entries.length > 24 ||
      entries.some(
        entry =>
          !record(entry) ||
          typeof entry.id !== 'string' ||
          entry.id.length > 32 ||
          !count(entry.day) ||
          entry.day < 1 ||
          entry.day > day
      )
    )
      return false;
  }
  for (const [year, facts] of Object.entries(years)) {
    if (!count(+year) || +year > festivalYear(day) || !record(facts)) return false;
    for (const [flag, value] of Object.entries(facts)) {
      if (['cooked', 'placed', 'species', 'petTreats'].includes(flag)) {
        if (!Array.isArray(value) || value.length > 64 || value.some(id => typeof id !== 'string' || id.length > 32))
          return false;
      } else if (
        !['joined', 'shared', 'harvest', 'heart', 'beacon', 'gift4', 'gift8', 'pearls'].includes(flag) ||
        !count(value) ||
        value > (flag === 'harvest' ? 3 : flag === 'pearls' ? 2 : 1)
      )
        return false;
    }
  }
  return (
    contest === null ||
    (record(contest) &&
      count(contest.day) &&
      contest.day > 0 &&
      contest.day <= day &&
      (contest.day + 2) % 7 === 0 &&
      count(contest.grams) &&
      contest.grams <= 1000000 &&
      typeof contest.claimed === 'boolean')
  );
}

function migrateFestivalState() {
  if (!validFestivalState(S.yearEvents, S.day)) S.yearEvents = newFestivalState();
  for (const pet of S.pets.companions) S.yearEvents.pets[pet.type] ??= S.day;
  for (const id of Object.keys(FEST_FURNISHINGS)) if (id !== 'petalmat' && S.furn[id]) S.yearEvents.unique[id] = true;
}
function festivalFacts(day = S.day) {
  return (S.yearEvents.years[festivalYear(day)] ??= {});
}
function festivalFact(key, value = 1) {
  const facts = festivalFacts();
  if (typeof value === 'string') {
    const list = (facts[key] ??= []);
    if (!list.includes(value)) list.push(value);
  } else {
    facts[key] = key === 'harvest' ? Math.min(3, (facts[key] || 0) + value) : 1;
  }
}
function trimFestivalHistory() {
  const year = festivalYear(S.day);
  for (const key of Object.keys(S.yearEvents.results))
    if (festivalYear(Number(key.split(':')[1])) < year - 1) delete S.yearEvents.results[key];
  for (const key of Object.keys(S.yearEvents.years)) if (+key < year - 1) delete S.yearEvents.years[key];
}
function festivalResult(event) {
  return (S.yearEvents.results[festivalKey(event)] ??= {});
}
function festivalFurnish(id) {
  if (S.yearEvents.unique[id]) return;
  S.yearEvents.unique[id] = true;
  S.furn[id] = (S.furn[id] || 0) + 1;
}
function festivalLearn(id) {
  if (!id) return;
  S.yearEvents.learned[id] = true;
}
function festivalCatch(id, size, first) {
  if (first) festivalFact('species', id);
  const contest = S.yearEvents.contest;
  if (
    !contest ||
    contest.day !== S.day ||
    contest.claimed ||
    S.time >= 720 ||
    Math.abs(S.boatX - SEA_STOPS.find(stop => stop.id === 'beacon').x) >= 360
  )
    return;
  contest.grams = Math.max(contest.grams, Math.round(size ** 3 / 80));
}
function lanternLights() {
  const facts = festivalFacts();
  return [
    ['Join a festival', facts.joined],
    ['Share a meal', facts.shared],
    ['Harvest three crops', facts.harvest >= 3],
    ['Place three furnishings', facts.placed?.length >= 3],
    ['Cook three meals', facts.cooked?.length >= 3],
    ['Discover three fish', facts.species?.length >= 3],
    ['Gain a heart', facts.heart],
    ['Light a beacon', facts.beacon]
  ];
}

function festivalGreeting(id) {
  return FRIEND_NOTES[id].night;
}
function chooseFriendLine(id) {
  const season = seasonOf(S.day);
  const band = Math.min(2, Math.floor(hrt(id) / 4));
  const options = [];
  const add = (key, text, specificity) => {
    if (text) options.push({ key, text, specificity });
  };
  const notes = FRIEND_NOTES[id];
  add('birthday', friendBirthday(id) && notes.birthday, 5);
  add('beacon', S.lit.b1 && S.day - S.lit.b1 < 7 && notes.beacon, 4);
  add('rain', S.wx === 'rain' && notes.rain, 3);
  add('night', S.time >= 1080 && notes.night, 2);
  const slots = FRIEND_SEASONS[id][id === 'ondo' ? season : season * 3 + band];
  slots.forEach((text, index) => add('s' + season + '-' + band + '-' + index, text, 1));
  const general = NPCS[id].lines[Math.min(3, Math.floor(hrt(id) / 2.5))];
  general.forEach((text, index) => add('base' + band + '-' + index, text, 0));
  const history = (S.yearEvents.lines[id] = (S.yearEvents.lines[id] || []).filter(row => S.day - row.day < 7));
  const eligible = options.filter(row => !history.some(seen => seen.id === row.key));
  const choice = (eligible.length ? eligible : options).sort((a, b) => b.specificity - a.specificity)[0];
  history.push({ id: choice.key, day: S.day });
  if (history.length > 24) history.shift();
  return choice.text;
}
const FRIEND_PORTRAITS = new Map();
function friendPortrait(name, mood) {
  const person = Object.values(NPCS).find(npc => npc.name === name);
  if (!person) return '';
  const key = name + mood;
  if (!FRIEND_PORTRAITS.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = 100;
    canvas.height = 116;
    const c = canvas.getContext('2d');
    c.fillStyle = mood === 1 ? '#e7aa9b' : mood === 2 ? '#99a6bd' : '#d3baaa';
    c.fillRect(0, 0, 100, 116);
    c.setTransform(4, 0, 0, 4, 50, 159);
    personKit(c, 0, 0, mood === 2 ? -1 : 1, 0, 0, person.look, 0, mood === 2, mood === 1 ? 0.4 : 0);
    FRIEND_PORTRAITS.set(key, canvas.toDataURL());
  }
  return `<img class="festival-portrait" src="${FRIEND_PORTRAITS.get(key)}" alt="">`;
}

function festivalBunting(c, x, y, event, count) {
  const shades = event.id === 'lantern' ? ['#f8ca72', '#efb06a', '#fff0ab'] : ['#e493a5', '#95c2b6', '#f3d18a'];
  c.save();
  c.strokeStyle = '#6b4e65';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + count * 4, y + 8, x + count * 8, y);
  c.stroke();
  for (let i = 0; i < count; i++) {
    const bx = x + 8 * i + 2;
    const by = y + 16 * (i / count) * (1 - i / count);
    c.fillStyle = shades[i % shades.length];
    if (event.id === 'lantern') {
      rr(c, bx, by, 5, 7, 2);
      c.fill();
    } else {
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(bx + 6, by);
      c.lineTo(bx + 3, by + 7);
      c.fill();
    }
  }
  c.restore();
}
function drawFestivalLanding(c) {
  const event = festivalsOn(S.day).find(row => row.stop !== 'harbor' && festivalOpen(row) && festivalReachable(row));
  if (!event) return;
  const x = festivalStop(event).x - camX + 115;
  if (x < -80 || x > VW + 80) return;
  const y = WL - 15;
  cached(c, 'festlanding-' + event.id, 0, x - 38, y - 56, 76, 71, c => {
    shorePlanks(c, x - 36, x + 36, y);
    shoreSign(c, event.name, x, y - 33, 67);
    c.fillStyle = '#7c5b64';
    c.fillRect(x - 32, y - 41, 2, 41);
    c.fillRect(x + 30, y - 41, 2, 41);
    festivalBunting(c, x - 30, y - 20, event, 7);
  });
}
