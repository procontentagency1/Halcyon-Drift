'use strict';
/* Halcyon Drift · weather, daily opportunities, Penny's mailbox and Rusty. */

function weightedSurprise(rows, roll) {
  let left = roll * rows.reduce((total, [, weight]) => total + weight, 0);
  return rows.find(([, weight]) => (left -= weight) < 0)[0];
}

function rollWeather() {
  S.wx = weightedSurprise(
    Object.entries(WEATHER).map(([id, type]) => [id, type.weight]),
    Math.random()
  );
}
const morningFog = () => S.wx === 'fog' && S.time < FOG_END;
const weatherName = () => (S.wx === 'fog' && !morningFog() ? WEATHER.clear.name : WEATHER[S.wx].name);
const raining = () => S.wx === 'rain' || (S.ev?.id === 'shower' && surpriseNear() && surpriseOpen());
const biteWeather = () => (raining() ? RAIN_BITE : 1);
function rainWaterGarden() {
  let changed = false;
  for (const plot of gardenCells()) {
    if (needsWater(plot)) {
      plot.wat = 1;
      changed = true;
    }
  }
  if (changed) {
    S.leg.watered = 1;
    gv();
  }
  return changed;
}
function setPlaytestWeather(id) {
  if (!Object.hasOwn(WEATHER, id)) return;
  S.wx = id;
  if (raining()) rainWaterGarden();
  save();
}

const PLAYTEST = new URLSearchParams(location.search).get('debug') === '1';
function openPlaytest() {
  if (!PLAYTEST) return;
  panel(
    'Playtest',
    `<p>Day ${esc(S.day)} · ${esc(weatherName())}</p>
    <div class="tabs"><button data-debug="day">Next day</button><button data-debug="coins">Add 500 coins</button></div>
    <div class="tabs">${Object.entries(WEATHER)
      .map(
        ([id, weather]) => `<button data-weather="${id}" aria-pressed="${S.wx === id}">${esc(weather.name)}</button>`
      )
      .join('')}</div>
    <button class="btn alt" data-debug="menu">Back to settings</button>`
  );
  pB.onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.weather) {
      setPlaytestWeather(button.dataset.weather);
      openPlaytest();
    } else if (button.dataset.debug === 'coins') {
      S.coins += 500;
      save();
      toast('Added 500 coins.');
    } else if (button.dataset.debug === 'day') {
      const td = S.td,
        day = S.day;
      if (scene === 'dive') {
        scene = 'sea';
        fade = 0;
        fadeTo = null;
      }
      newDay(false);
      daySummary(td, day);
    } else if (button.dataset.debug === 'menu') openSettings();
  };
}

/* Daily events. Only the day's choice, position and progress go in the save. */
function rollSurprise() {
  // Keep an accepted passenger separately while a fresh event appears tomorrow.
  const passenger = hasFisherPassenger();
  const zone = S.leg.rest.engine ? zoneAt(S.boatX) : 0;
  const moon = phase();
  const choices = Object.entries(SURPRISES)
    .filter(([id]) => {
      if (id === 'turtle') return S.day >= 9 && !S.pets.turtleRescued;
      if (id === 'fogfish') return S.wx === 'fog';
      if (id === 'rainbow') return S.wx === 'rain' || S.wx === 'cloudy';
      if (id === 'shower') return S.wx !== 'rain';
      if (id === 'fisher') return !passenger;
      return true;
    })
    .map(([id, event]) => [
      id,
      event.weights[zone] * (id === 'swirl' && moon === 4 ? 2 : id === 'dolphins' && moon === 0 ? 2 : 1)
    ]);
  const id = weightedSurprise(choices, Math.random());
  const low = zone === 0 ? 830 : ZONES[zone].x0 + 20;
  const high =
    zone === 0 ? Math.min(ZONES[1].x0 - 110, 1500) : zone < ZONES.length - 1 ? ZONES[zone + 1].x0 - 160 : WORLD - 500;
  // Keep the opportunity a short sail away in the waters where the player ended the day.
  const x = Math.round(clamp(S.boatX + (Math.random() < 0.5 ? -1 : 1) * 350, low, high));
  S.ev = { id, day: S.day, x, stage: 'ready', passenger };
}
function surpriseOpen() {
  const event = SURPRISES[S.ev?.id];
  if (!S.leg.tarp || !event || S.ev.day !== S.day || S.ev.stage === 'done') return false;
  return S.time >= event.from && (S.ev.stage === 'clue' || S.time < event.to);
}
const surpriseNear = () => Math.abs(S.boatX - (S.ev?.x ?? Infinity)) <= SURPRISE_REACH;
const surpriseCast = () => surpriseOpen() && surpriseNear() && ['swirl', 'fogfish'].includes(S.ev.id);
const dolphinCurrent = () =>
  S.ev?.id === 'dolphins' && S.ev.stage === 'following' && surpriseOpen() && Math.abs(S.boatX - S.ev.x) < 250;

function updateSurprise() {
  if (!surpriseOpen() || !surpriseNear() || S.ev.id !== 'shower' || S.ev.stage !== 'ready') return;
  S.ev.stage = 'seen';
  rainWaterGarden();
  toast(ONE_KETTLE ? 'A passing shower waters the garden.' : 'A passing shower sprinkles the pots and raft.');
  save();
}
const hasFisherPassenger = () => !!(S.ev?.passenger || (S.ev?.id === 'fisher' && S.ev.stage === 'towing'));
function finishFisherTow() {
  if (!hasFisherPassenger()) return false;
  S.ev.passenger = false;
  if (S.ev.id === 'fisher' && S.ev.stage === 'towing') S.ev.stage = 'done';
  S.coins += SURPRISE_PRIZES.tow;
  addFr('marisol', SURPRISE_PRIZES.friendship);
  toast(`The fisher is safely home. +${SURPRISE_PRIZES.tow} coins · Marisol is grateful.`);
  save();
  return true;
}
function actOnSurprise() {
  if (scene !== 'sea' || !surpriseOpen() || !surpriseNear()) return false;
  const event = S.ev;
  switch (event.id) {
    case 'turtle':
      S.pets.turtleRescued = true;
      event.stage = 'done';
      toast('The turtle is free. Mira will look after it at Lantern Harbor.');
      break;
    case 'dolphins':
      if (event.stage === 'following') {
        toast('Steer alongside the dolphins to ride their current.');
        return true;
      }
      event.stage = 'following';
      toast('Follow the dolphins. Their current is faster and uses no fuel.');
      break;
    case 'bottle':
      if (event.stage === 'ready') {
        const limit = S.leg.rest.engine ? WORLD - 350 : ZONES[1].x0 - 100;
        const east = event.x + 360 <= limit;
        event.x += east ? 360 : -360;
        event.stage = 'clue';
        toast(
          `A note in the bottle points ${east ? 'east' : 'west'} to a little cache. Its spot is marked on Wren’s chart.`
        );
      } else {
        event.stage = 'done';
        S.coins += SURPRISE_PRIZES.treasure;
        S.items.glass = (S.items.glass || 0) + 1;
        toast(`A little treasure. +${SURPRISE_PRIZES.treasure} coins and a piece of sea glass.`);
      }
      break;
    case 'fisher':
      if (event.stage === 'towing') return false;
      event.stage = 'towing';
      toast('The fisher takes your line. Dock at Lantern Harbor whenever you are ready.');
      break;
    case 'swirl':
    case 'fogfish':
      startDive();
      return true;
    case 'shower':
      updateSurprise();
      toast('A soft rain patters on the Kettle.');
      return true;
    case 'rainbow':
      event.stage = 'seen';
      toast('An evening rainbow rests on the edge of the sea.');
      break;
  }
  save();
  return true;
}
function surpriseLabel() {
  if (S.ev.id === 'turtle') return 'Cut the drift net';
  if (S.ev.id === 'bottle' && S.ev.stage === 'clue') return 'Open the cache';
  if (S.ev.id === 'fisher' && S.ev.stage === 'ready') return 'Offer a tow';
  if (S.ev.id === 'dolphins' && S.ev.stage === 'ready') return 'Follow the dolphins';
  if (S.ev.id === 'swirl' || S.ev.id === 'fogfish') return 'Cast here';
  return SURPRISES[S.ev.id].name;
}
function surpriseHTML() {
  if (!S.ev || !S.leg.tarp) return '';
  const event = S.ev;
  const passenger = hasFisherPassenger()
    ? '<p>The fisher is under tow. Dock at Lantern Harbor to bring them home.</p>'
    : '';
  if (event.stage === 'done' || (event.id === 'fisher' && event.stage === 'towing')) return passenger;
  const details = SURPRISES[event.id];
  const direction = event.x > S.boatX ? 'east' : 'west';
  const zone = ZONES[zoneAt(event.x)].name;
  const title = event.stage === 'clue' ? 'A little treasure' : details.name;
  const action =
    surpriseOpen() && surpriseNear() && scene === 'sea'
      ? `<button class="btn big" data-act="surprise">${esc(surpriseLabel())}</button>`
      : '';
  const info = surpriseOpen()
    ? surpriseNear()
      ? 'Close to the Kettle.'
      : `Sail ${direction} in ${zone}.`
    : S.time < details.from
      ? `Watch the waters in ${zone} from ${clockStr(details.from)}.`
      : 'The waters have grown quiet again.';
  return `${passenger}<h3>${esc(title)}</h3><p>${esc(info)}</p>${action}`;
}
function surpriseMarker() {
  return surpriseOpen() && !(S.ev.id === 'fisher' && S.ev.stage === 'towing');
}
const surpriseY = () => WL - (S.ev.id === 'rainbow' ? 88 : 27);
function surpriseTap(wx, wy) {
  return (
    surpriseMarker() &&
    !dolphinCurrent() &&
    Math.abs(wx - S.ev.x) <= (S.ev.id === 'rainbow' ? 48 : 29) &&
    Math.abs(wy - surpriseY()) <= 26 &&
    actOnSurprise()
  );
}

function drawSurprise(c) {
  if (!surpriseMarker()) return;
  const following = dolphinCurrent();
  const pod = following ? S.boatX + Math.sign(B.v || 1) * 192 : S.ev.x;
  const x = pod - camX,
    y = surpriseY() + (following ? Math.sin(T * 3) * MO(4, 0) : 0);
  if (x < -75 || x > VW + 75) return;
  const id = S.ev.stage === 'clue' ? 'cache' : following && B.v < 0 ? 'dolphins-left' : S.ev.id;
  drawSurpriseSprite(c, id, x, y);
}
function drawFisherTow(c) {
  if (!hasFisherPassenger()) return;
  const direction = B.v < -1 ? 1 : -1;
  const boatEnd = boatPos.x + direction * 119;
  const dinghy = boatPos.x + direction * 174;
  const y = WL - 10 + Math.sin(T * 1.4) * MO(1.5, 0.3);
  c.strokeStyle = '#76566a';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(boatEnd, boatPos.y - 11);
  c.quadraticCurveTo((boatEnd + dinghy) / 2, WL + 1, dinghy - direction * 22, y + 7);
  c.stroke();
  drawSurpriseSprite(c, 'fisher', dinghy, y);
}
function drawSurpriseSprite(c, id, x, y) {
  cached(c, `surprise-${id}`, 0, x - 72, y - 40, 144, 80, c => {
    c.save();
    c.translate(x, y);
    c.lineWidth = 1.6;
    c.strokeStyle = '#39355d';
    if (id === 'rainbow') {
      c.lineWidth = 3.2;
      ['#e99bae', '#f6cc9e', '#f1dfaa', '#a0d8c0', '#b7b8e8'].forEach((color, i) => {
        c.strokeStyle = color;
        c.beginPath();
        c.arc(0, 24, 46 - i * 3.4, Math.PI, TAU);
        c.stroke();
      });
    } else if (id === 'dolphins' || id === 'dolphins-left') {
      if (id === 'dolphins-left') c.scale(-1, 1);
      for (const [dx, dy, size] of [
        [-38, 13, 0.83],
        [0, 1, 1],
        [37, 17, 0.74]
      ]) {
        c.save();
        c.translate(dx, dy);
        c.scale(size, size);
        c.fillStyle = '#87b4d4';
        c.beginPath();
        c.moveTo(-16, 8);
        c.quadraticCurveTo(-13, -2, -7, -5);
        c.quadraticCurveTo(-7, -10, -12, -15);
        c.quadraticCurveTo(-2, -15, 0, -7);
        c.quadraticCurveTo(10, -9, 15, -2);
        c.quadraticCurveTo(17, 0, 22, 0);
        c.quadraticCurveTo(24, 2, 21, 4);
        c.lineTo(14, 4);
        c.quadraticCurveTo(11, 10, 3, 10);
        c.quadraticCurveTo(-4, 15, -8, 15);
        c.lineTo(-6, 10);
        c.quadraticCurveTo(-12, 10, -15, 13);
        c.quadraticCurveTo(-21, 14, -25, 11);
        c.quadraticCurveTo(-24, 7, -16, 8);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = '#cbdfed';
        ell(c, 7, 6, 5.5, 1.6);
        c.fill();
        c.fillStyle = '#39355d';
        circ(c, 12, 0, 1.05);
        c.fill();
        c.restore();
      }
    } else if (id === 'fisher') {
      c.fillStyle = '#dc9e71';
      c.beginPath();
      c.moveTo(-24, 6);
      c.lineTo(24, 6);
      c.quadraticCurveTo(18, 22, 11, 22);
      c.lineTo(-14, 22);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#d1a6e0';
      rr(c, -6, -10, 12, 16, 4);
      c.fill();
      c.stroke();
      c.fillStyle = '#f2c8ab';
      circ(c, 0, -12, 5);
      c.fill();
      c.stroke();
      c.fillStyle = '#f6dda5';
      ell(c, 0, -15, 9, 2.7);
      c.fill();
      c.stroke();
    } else if (id === 'turtle') {
      c.fillStyle = '#63a991';
      ell(c, 0, 9, 22, 10);
      c.fill();
      c.stroke();
      circ(c, 23, 4, 6);
      c.fill();
      c.stroke();
      c.strokeStyle = '#d3b99a';
      for (const i of [-12, 0, 12]) {
        c.beginPath();
        c.moveTo(i - 12, 0);
        c.lineTo(i + 5, 19);
        c.stroke();
        c.beginPath();
        c.moveTo(i + 6, 0);
        c.lineTo(i - 6, 19);
        c.stroke();
      }
    } else if (id === 'bottle' || id === 'cache') {
      c.fillStyle = id === 'bottle' ? '#9be0c3' : '#c59871';
      rr(c, -12, -3, 24, 16, 4);
      c.fill();
      c.stroke();
      c.fillStyle = '#ffe6a7';
      rr(c, -5, -9, 10, 8, 2);
      c.fill();
      c.stroke();
    } else {
      c.fillStyle = id === 'shower' ? '#c4cae2' : '#b9f3e8';
      ell(c, 0, id === 'shower' ? -9 : 13, 21, id === 'shower' ? 9 : 5);
      c.fill();
      c.stroke();
      c.strokeStyle = '#ffedb7';
      c.beginPath();
      c.moveTo(-14, 18);
      c.quadraticCurveTo(0, 25, 14, 18);
      c.stroke();
    }
    c.restore();
  });
}

/* Weather uses a single shared texture per condition and a pair of stamps for the rain. */
const weatherSprites = new Map();
function weatherSprite(kind) {
  if (weatherSprites.has(kind)) return weatherSprites.get(kind);
  const sprite = document.createElement('canvas');
  sprite.width = 384;
  sprite.height = 256;
  const c = sprite.getContext('2d');
  if (kind === 'drops') {
    const rand = rng(319);
    c.strokeStyle = 'rgba(225,238,255,.48)';
    c.lineWidth = 0.65;
    c.beginPath();
    for (let i = 0; i < 95; i++) {
      const x = rand() * sprite.width;
      const y = rand() * sprite.height;
      c.moveTo(x, y);
      c.lineTo(x - 4, y + 10 + rand() * 8);
    }
    c.stroke();
  } else {
    const g = c.createLinearGradient(0, 0, 0, sprite.height);
    if (kind === 'fog') {
      g.addColorStop(0, 'rgba(216,222,245,.04)');
      g.addColorStop(0.37, 'rgba(225,230,247,.3)');
      g.addColorStop(0.59, 'rgba(227,231,249,.64)');
      g.addColorStop(0.75, 'rgba(207,228,243,.38)');
      g.addColorStop(1, 'rgba(210,231,245,.06)');
    } else {
      g.addColorStop(0, kind === 'rain' ? 'rgba(77,90,137,.52)' : 'rgba(176,180,214,.36)');
      g.addColorStop(0.61, 'rgba(163,179,211,.21)');
      g.addColorStop(1, 'rgba(177,187,218,.07)');
    }
    c.fillStyle = g;
    c.fillRect(0, 0, sprite.width, sprite.height);
  }
  weatherSprites.set(kind, sprite);
  return sprite;
}
function drawWeather(c) {
  const wet = raining();
  const kind = wet ? 'rain' : morningFog() ? 'fog' : S.wx === 'cloudy' ? 'cloudy' : '';
  if (!kind || zoomT > 0.98) return;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = (1 - zoomT) * (kind === 'fog' ? clamp((FOG_END - S.time) / 32, 0, 1) : 1);
  c.drawImage(weatherSprite(kind), 0, 0, cv.width, cv.height);
  if (wet) {
    const y = (T * MO(140, 0)) % cv.height;
    c.globalAlpha *= MO(1, 0.35);
    const drops = weatherSprite('drops');
    c.drawImage(drops, 0, y - cv.height, cv.width, cv.height);
    c.drawImage(drops, 0, y, cv.width, cv.height);
  }
  c.globalAlpha = 1;
}

/* Penny keeps unread letters in delivery order. Harbor notes may recur; Wren's letters are unique. */
const LETTERS = Object.fromEntries(
  [...WREN_LETTERS, ...HARBOR_MAIL, MIRA_MOVE_LETTER].map(letter => [letter.id, letter])
);
function deliverMail() {
  if (S.mail.inbox.at(-1)?.day === S.day || notifyMiraMove()) return;
  const count = S.mail.inbox.filter(entry => entry.id !== MIRA_MOVE_LETTER.id).length;
  const wrenSequence = WREN_LETTERS.length * 2;
  const harborIndex = count < wrenSequence ? Math.floor(count / 2) : count - WREN_LETTERS.length;
  const harborNote = HARBOR_MAIL[harborIndex % HARBOR_MAIL.length];
  const wren = count % 2 === 0 ? WREN_LETTERS[count / 2] : null;
  S.mail.inbox.push({ id: (wren || harborNote).id, day: S.day, read: false });
}
const unreadMail = () => S.mail.inbox.filter(entry => !entry.read).length;
function mailHTML() {
  if (!S.mail.inbox.length) return '<p>There’s no mail yet. Penny brings a letter in the morning.</p>';
  return S.mail.inbox
    .map((entry, index) => {
      const letter = LETTERS[entry.id];
      return `<div class="mail-row"><div><b>${esc(letter.title)}</b><div class="sub">Day ${esc(entry.day)}${entry.read ? '' : ' · Unread'}</div></div>
    <button class="btn big${entry.read ? ' alt' : ''}" data-letter="${index}" aria-label="Read ${esc(letter.title)}">Read</button></div>`;
    })
    .join('');
}
function readLetter(index) {
  const entry = S.mail.inbox[index];
  if (!entry) return;
  entry.read = true;
  save();
  const letter = LETTERS[entry.id];
  panel(
    letter.title,
    `<div class="wren">${esc(letter.text)}${letter.id.startsWith('wren-') ? '<br>· Grandpa Wren' : ''}</div>
    <button class="btn big" data-act="back-to-mail">Back to letters</button>`,
    null,
    'paper'
  );
  pB.onclick = e => {
    if (e.target.closest('[data-act="back-to-mail"]')) openLog('mail');
  };
}
function drawMailbox(c) {
  const { x, y } = MAILBOX;
  const unread = S.mail.inbox.some(entry => !entry.read);
  cached(c, 'mailbox2', unread, x - 18, y - 22, 36, 42, c => {
    c.save();
    c.strokeStyle = OUT;
    c.lineWidth = 0.9;
    c.fillStyle = '#9a6236';
    c.fillRect(x - 2, y, 4, 19);
    c.strokeRect(x - 2, y, 4, 19);
    c.fillStyle = '#91c9bc';
    c.lineWidth = 1;
    rr(c, x - 11, y - 7, 22, 14, 4);
    c.fill();
    c.stroke();
    // a lighter lid, the letter slot and a little painted gull
    c.fillStyle = 'rgba(255,255,255,.28)';
    rr(c, x - 10, y - 6, 20, 4, 3);
    c.fill();
    c.fillStyle = '#476d75';
    c.fillRect(x - 7, y - 1, 13, 2);
    c.strokeStyle = '#f6f2fa';
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(x - 6, y + 4);
    c.quadraticCurveTo(x - 4.5, y + 2.6, x - 3, y + 4);
    c.quadraticCurveTo(x - 1.5, y + 2.6, x, y + 4);
    c.stroke();
    c.strokeStyle = OUT;
    c.lineWidth = 0.8;
    c.fillStyle = unread ? '#ef9cad' : '#a2767a';
    c.fillRect(x + 7, y - (unread ? 15 : 3), 2, unread ? 12 : 4);
    c.strokeRect(x + 7, y - (unread ? 15 : 3), 2, unread ? 12 : 4);
    if (unread) {
      c.fillRect(x + 8, y - 15, 7, 5);
      c.strokeRect(x + 8, y - 15, 7, 5);
    }
    c.restore();
  });
}
function drawPenny(c) {
  if (S.mail.inbox.at(-1)?.day !== S.day || S.time >= 6 * 60 + 42) return;
  const t = clamp((S.time - 360) / 42, 0, 1);
  const flight = MO(Math.sin(t * Math.PI), 0);
  const x = S.boatX - camX + MAILBOX.x + flight * (t < 0.5 ? -112 : 112) * Math.cos(t * Math.PI) ** 2;
  const y = boatPos.y + MAILBOX.y - 8 - flight * 36;
  const airborne = flight > 0.2;
  cached(c, 'penny', airborne, x - 12, y - 14, 24, 20, c => {
    c.save();
    c.translate(x, y);
    c.scale(1.6, 1.6);
    drawGull(c, 0, 0, 1, null);
    if (airborne) {
      c.strokeStyle = '#f4f2f8';
      c.beginPath();
      c.moveTo(-6, -7);
      c.quadraticCurveTo(-4, -8, -1, -3);
      c.quadraticCurveTo(1, -8, 5, -7);
      c.stroke();
    }
    c.fillStyle = '#ffc7d6';
    rr(c, -3, -4, 4, 3, 0.7);
    c.fill();
    c.restore();
  });
}
function mailboxTap(p) {
  if (Math.hypot(p.x - MAILBOX.x, p.y - MAILBOX.y) > 27) return false;
  openLog('mail');
  return true;
}
const rustyAround = () => S.time >= 8 * 60 && S.time < 19 * 60 + 30;
function patRusty() {
  toast('Rusty leans into your hand, gives one sleepy thump of her tail, and settles back down.');
  AU.sfx('chime');
}
function rustyTap(wx, wy) {
  if (!rustyAround() || Math.abs(wx - RUSTY.x) > 23 || Math.abs(wy - (RUSTY.y - 5)) > 21) return false;
  patRusty();
  return true;
}
function drawRusty(c) {
  if (!rustyAround()) return;
  const x = RUSTY.x - camX,
    y = RUSTY.y;
  cached(c, 'rusty', 0, x - 21, y - 19, 42, 24, c => {
    c.save();
    c.translate(x, y);
    c.lineWidth = 1;
    c.strokeStyle = '#513c4a';
    c.fillStyle = '#bd7051';
    ell(c, 2, -5, 11, 5);
    c.fill();
    c.stroke();
    ell(c, 13, -3, 6, 2.4);
    c.fill();
    c.stroke();
    c.fillStyle = '#e3a071';
    ell(c, -8, -5, 7, 5.5);
    c.fill();
    c.stroke();
    ell(c, -13, -3, 5, 2.7);
    c.fill();
    c.stroke();
    c.fillStyle = '#95543e';
    ell(c, -5, -7, 3.2, 5.2);
    c.fill();
    c.stroke();
    c.fillStyle = '#83bbba';
    c.fillRect(-3, -6, 2.5, 7);
    c.fillStyle = '#513c4a';
    c.fillRect(-17, -4, 2.4, 1.5);
    c.beginPath();
    c.moveTo(-12, -6);
    c.lineTo(-9, -6);
    c.stroke();
    c.restore();
  });
}

function validSurpriseSave(event) {
  if (event === null) return true;
  return (
    !!event &&
    Object.hasOwn(SURPRISES, event.id) &&
    Number.isSafeInteger(event.day) &&
    event.day > 0 &&
    Number.isFinite(event.x) &&
    event.x >= 200 &&
    event.x <= WORLD &&
    ['ready', 'following', 'clue', 'towing', 'seen', 'done'].includes(event.stage) &&
    typeof event.passenger === 'boolean'
  );
}
function validMailSave(mail) {
  return (
    !!mail &&
    Array.isArray(mail.inbox) &&
    mail.inbox.every(
      (entry, index) =>
        !!entry &&
        Object.hasOwn(LETTERS, entry.id) &&
        Number.isSafeInteger(entry.day) &&
        entry.day > 0 &&
        (index === 0 || entry.day > mail.inbox[index - 1].day) &&
        typeof entry.read === 'boolean'
    )
  );
}
