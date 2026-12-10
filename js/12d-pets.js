'use strict';
/* Halcyon Drift · companions, Mira's adoption house and the harbor cat. */
const petLimit = () => (S.leg.rest.petCorner ? 3 : 2);
const PET_DONATION = 250;
const CAT_VISITS = 3;
const CAT_TRUST_DAYS = 7;
const MIRA_HOUSE = { x: MIRA_HOUSE_X, y: WL - 24 };
const PET_TYPES = {
  harbor: { kind: 'cat', label: 'Harbor cat', color: '#d38953', accent: '#764557' },
  puppy: { kind: 'dog', label: "Rusty's puppy", color: '#d4a977', accent: '#733f45' },
  rescued: { kind: 'turtle', label: 'Rescued sea turtle', color: '#58a88f', accent: '#346b74' },
  parrot: { kind: 'bird', label: 'Sea parrot', color: '#87b8c4', accent: '#dd816f' },
  calico: { kind: 'cat', label: 'Calico cat', color: '#efceaa', accent: '#9a5e51' },
  tabby: { kind: 'cat', label: 'Tabby cat', color: '#aba0ba', accent: '#65546f' },
  spotted: { kind: 'dog', label: 'Spotted dog', color: '#e5bb97', accent: '#7f554d' },
  fluffy: { kind: 'dog', label: 'Fluffy dog', color: '#cf9bab', accent: '#8e607c' },
  green: { kind: 'turtle', label: 'Green turtle', color: '#92b980', accent: '#547e6e' },
  brown: { kind: 'turtle', label: 'Brown turtle', color: '#af8d77', accent: '#705669' }
};
const ADOPTION_PAIRS = [
  ['calico', 'spotted'],
  ['tabby', 'brown'],
  ['fluffy', 'green']
];

function validPets(data, day, capacity = petLimit()) {
  const integer = n => Number.isSafeInteger(n) && n >= 0;
  if (!data || !Array.isArray(data.companions) || data.companions.length > Object.keys(PET_TYPES).length) return false;
  if (
    !integer(data.catVisits) ||
    !integer(data.firstVisit) ||
    !integer(data.lastVisit) ||
    !integer(data.nextGift) ||
    typeof data.catGift !== 'boolean' ||
    typeof data.turtleRescued !== 'boolean' ||
    typeof data.turtleGift !== 'boolean' ||
    !integer(data.nextTurtleGift)
  )
    return false;
  if (
    data.catVisits > CAT_VISITS ||
    data.lastVisit > day ||
    data.firstVisit > data.lastVisit ||
    (data.catVisits === 0 ? data.firstVisit !== 0 || data.lastVisit !== 0 : data.firstVisit === 0)
  )
    return false;
  const seen = new Set();
  let aboard = 0;
  for (const pet of data.companions) {
    if (
      !pet ||
      typeof pet.type !== 'string' ||
      !Object.hasOwn(PET_TYPES, pet.type) ||
      seen.has(pet.type) ||
      typeof pet.name !== 'string' ||
      !pet.name.trim() ||
      pet.name.length > 24 ||
      typeof pet.aboard !== 'boolean'
    )
      return false;
    seen.add(pet.type);
    if (pet.aboard) aboard++;
  }
  return aboard <= capacity;
}
const petsAboard = () => S.pets.companions.filter(pet => pet.aboard);
const petEnergy = () => (S.pets.companions.some(pet => pet.aboard && !storyPets.includes(pet.type)) ? 5 : 0);
const storyPets = ['harbor', 'puppy', 'rescued'];
const petAboard = type => S.pets.companions.some(pet => pet.type === type && pet.aboard);
const puppyReady = () => hrt('tobi') >= 6 && S.fr.tobi.ev.includes(6) && S.leg.rest.upper && !ownsPet('puppy');
const turtleReady = () => S.pets.turtleRescued && !ownsPet('rescued');
const petOfferLines = {
  harbor: 'She steps onto the Kettle and looks up at you.',
  puppy: 'Tobi hands you a sleepy puppy with a red patch over one ear.',
  rescued: 'The turtle cranes its neck toward the sunny roof pots.'
};
const ownsPet = type => S.pets.companions.some(pet => pet.type === type);
const adoptionStock = () => ADOPTION_PAIRS[weekOf(S.day) % ADOPTION_PAIRS.length].filter(type => !ownsPet(type));
const atLanternHarbor = () =>
  scene === 'shore' || (scene !== 'dive' && Math.abs(S.boatX - DOCKS[0].x) < 150 && Math.abs(B.v) < 40);
const canVisitMira = () =>
  scene === 'sea' && !!S.leg.rest.engine && Math.abs(S.boatX - LAGOON_X) < 150 && Math.abs(B.v) < 40;
const canAdopt = () => S.leg.tarp && S.leg.rest.upper;
const catReady = () => S.pets.catVisits >= CAT_VISITS && S.day - S.pets.firstVisit >= CAT_TRUST_DAYS - 1;
const catFish = () =>
  S.hold.reduce((best, fish, i) => (best === -1 || FM[fish.id].price < FM[S.hold[best].id].price ? i : best), -1);

function feedHarborCat() {
  if (!catAround() || !atLanternHarbor() || catReady() || S.pets.lastVisit === S.day) return;
  if (S.pets.catVisits === CAT_VISITS) return;
  const fish = catFish();
  if (fish < 0) return;
  S.hold.splice(fish, 1);
  if (!S.pets.firstVisit) S.pets.firstVisit = S.day;
  S.pets.lastVisit = S.day;
  S.pets.catVisits++;
  save();
  openHarborCat();
}
function openHarborCat() {
  if (!catAround() || !atLanternHarbor()) return;
  B.v = 0;
  if (catReady()) {
    openPetOffer('harbor');
    return;
  }
  const lines = [
    'The harbor cat opens one eye. Then closes it again.',
    'She eats while you sit at the far end of the crate.',
    'She shifts closer this time and settles beside your boot.',
    'She is waiting by the mooring rope, watching the Kettle.'
  ];
  const canFeed = S.pets.lastVisit !== S.day && S.pets.catVisits < CAT_VISITS;
  const fish = catFish();
  const action =
    canFeed && fish >= 0
      ? `<button class="btn big" data-cat-feed>Offer ${esc(FM[S.hold[fish].id].name)}</button>`
      : canFeed
        ? '<p>She sniffs your empty fish hold. Bring a small fish next time.</p>'
        : '<p>Come by another day.</p>';
  panel(
    'Harbor cat',
    `<p>${esc(lines[S.pets.catVisits])}</p>${action}<button class="btn alt big" data-close>Leave her be</button>`
  );
  pB.onclick = e => {
    if (e.target.closest('[data-cat-feed]')) feedHarborCat();
  };
}

function openMira(gifting = false) {
  if (!canVisitMira()) return;
  if (!S.lagoonVisited) {
    S.lagoonVisited = true;
    save();
  }
  B.v = 0;
  const petRows = S.pets.companions
    .map(
      pet =>
        `<div class="npc"><b>${esc(pet.name)}</b> · ${pet.aboard ? 'Aboard' : 'With Mira'}<br>
      <button class="btn alt big" data-pet-move="${pet.type}" ${!pet.aboard && petsAboard().length >= petLimit() ? 'disabled' : ''}>
      ${pet.aboard ? 'Board with Mira' : 'Bring aboard'}</button></div>`
    )
    .join('');
  const stock = adoptionStock()
    .map(
      type =>
        `<div class="npc"><b>${esc(PET_TYPES[type].label)}</b><br><button class="btn big" data-pet-offer="${type}">Meet</button></div>`
    )
    .join('');
  const adoption = canAdopt()
    ? stock || '<p>The current residents have homes. Mira welcomes new ones as the moon turns.</p>'
    : '<p>Once Tobi opens your galley and the tarp is off, the Kettle will be ready for an adoption.</p>';
  panel(
    "Mira's adoption house",
    gifting
      ? giftHTML('mira')
      : `<p>Mira: Take your time. We want them to feel at home.</p><p>${petsAboard().length}/${petLimit()} pets aboard · Pip has his own place.</p>
    ${npcCard('mira')}
    ${festivalIntroHTML()}${petRows}${petBirthdayHTML()}<h3>Available for adoption</h3>${adoption}
    ${turtleReady() ? '<p><button class="btn big" data-pet-offer="rescued">Meet the turtle you rescued</button></p>' : ''}
    <button class="btn alt big" data-close>Back to the lagoon</button>`
  );
  pB.onclick = e => {
    if (festivalLink(e)) return;
    const treat = e.target.closest('[data-pet-treat]');
    if (treat && canVisitMira() && petBirthday(treat.dataset.petTreat)) {
      const claimed = (festivalFacts().petTreats ??= []);
      if (
        claimed.includes(treat.dataset.petTreat) ||
        !S.pets.companions.some(pet => pet.type === treat.dataset.petTreat)
      )
        return;
      claimed.push(treat.dataset.petTreat);
      S.items.riceball = (S.items.riceball || 0) + 1;
      save();
      return openMira();
    }
    const friendAction = e.target.closest('[data-act]');
    if (friendAction && npcAct(friendAction, openMira, () => openMira(true))) return;
    const offer = e.target.closest('[data-pet-offer]');
    const move = e.target.closest('[data-pet-move]');
    if (offer) return openPetOffer(offer.dataset.petOffer);
    if (!move || move.disabled || !canVisitMira()) return;
    const pet = S.pets.companions.find(pet => pet.type === move.dataset.petMove);
    if (!pet || (!pet.aboard && petsAboard().length >= petLimit())) return;
    pet.aboard = !pet.aboard;
    S.stamina = Math.min(S.stamina, maxSta());
    save();
    openMira();
  };
}

function petOfferAvailable(type) {
  if (ownsPet(type)) return false;
  if (type === 'parrot') return canVisitOndo() && canAdopt() && ondoVoyage().rare;
  if (type === 'harbor') return atLanternHarbor() && catAround() && catReady();
  if (type === 'puppy') return atLanternHarbor() && puppyReady() && rustyAround();
  if (!canVisitMira()) return false;
  if (type === 'rescued') return turtleReady();
  return canAdopt() && adoptionStock().includes(type);
}
function openPetOffer(type) {
  if (!petOfferAvailable(type)) return;
  const story = storyPets.includes(type);
  const donation = story ? 0 : PET_DONATION;
  const full = petsAboard().length >= petLimit();
  const info = full
    ? 'The Kettle is full. Mira can look after a pet to make a little room.'
    : S.coins < donation
      ? 'The Kettle has room for this pet.'
      : story
        ? petOfferLines[type]
        : `Suggested donation · ${donation} coins`;
  panel(
    PET_TYPES[type].label,
    `<p>${esc(info)}${full ? '' : costHint(donation)}</p>
    <p>${petsAboard().length}/${petLimit()} places used</p>
    ${
      full
        ? canVisitMira()
          ? '<button class="btn big" data-mira>Visit Mira</button>'
          : '<p>Visit Mira at Coral Mesas Lagoon to make room.</p>'
        : `<label for="pet-name">Name</label>
      <input class="pet-name" id="pet-name" maxlength="24" value="${esc({ harbor: 'Marmalade', puppy: 'Button', rescued: 'Ripple', parrot: 'Echo' }[type] || PET_TYPES[type].label)}">
      <button class="btn big" data-pet-accept ${S.coins < donation ? 'disabled' : ''}>Bring aboard</button>`
    }
    <button class="btn alt big" ${type === 'parrot' ? 'data-ondo' : story ? 'data-close' : 'data-mira'}>Maybe later</button>`
  );
  pB.onclick = e => {
    if (e.target.closest('[data-mira]')) return openMira();
    if (e.target.closest('[data-ondo]')) return openOndo();
    if (
      !e.target.closest('[data-pet-accept]') ||
      !petOfferAvailable(type) ||
      petsAboard().length >= petLimit() ||
      S.coins < donation
    )
      return;
    const input = $('#pet-name');
    const name = input.value.trim();
    if (!name) {
      input.focus();
      return toast('Give your pet a name first.');
    }
    S.coins -= donation;
    S.pets.companions.push({ type, name, aboard: true });
    S.yearEvents.pets[type] ??= S.day;
    if (type === 'harbor') S.pets.nextGift = S.day + 3;
    if (type === 'rescued') S.pets.nextTurtleGift = S.day + 4;
    save();
    closePanel();
    toast(`${name} is aboard the Kettle.`);
  };
}

function petNight() {
  if (petAboard('rescued') && !S.pets.turtleGift && S.pets.nextTurtleGift && S.day >= S.pets.nextTurtleGift) {
    S.pets.turtleGift = true;
    S.pets.nextTurtleGift = S.day + 5;
  }
  if (
    !S.pets.catGift &&
    S.pets.nextGift &&
    S.day >= S.pets.nextGift &&
    S.pets.companions.some(pet => pet.type === 'harbor' && pet.aboard)
  ) {
    S.pets.catGift = true;
    S.pets.nextGift = S.day + 4;
  }
}
function petLogHTML() {
  const pip = `<div class="npc"><b>Pip</b><br><button class="btn big" data-pip-command>
    ${S.pip.follow ? 'Stay here' : 'Follow me'}</button></div>`;
  const pets = petsAboard()
    .map(
      pet =>
        `<div class="npc"><b>${esc(pet.name)}</b> · ${esc(PET_TYPES[pet.type].label)}<br>
    <button class="btn alt big" data-pet-pat="${pet.type}">Pat ${esc(pet.name)}</button>
    ${pet.type === 'harbor' && S.pets.catGift ? '<button class="btn big" data-cat-gift>Take the shell</button>' : ''}
    ${pet.type === 'rescued' && S.pets.turtleGift ? '<button class="btn big" data-turtle-gift>Take the roof shell</button>' : ''}
    ${pet.type === 'parrot' ? '<p>“Good morning, Kettle!”</p>' : ''}</div>`
    )
    .join('');
  return `<p>${petsAboard().length}/${petLimit()} pets aboard</p>${shorePetOptions()}${S.pets.companions
    .filter(pet => petBirthday(pet.type))
    .map(pet => `<p>Happy birthday, ${esc(pet.name)} · Visit Mira for a treat.</p>`)
    .join('')}${S.leg.tarp ? pip : ''}${pets}`;
}
function petLogClick(e) {
  const choice = e.target.closest('[data-shore-pet]');
  if (choice) {
    const id = choice.dataset.shorePet;
    if (['pip', 'stay'].includes(id) || petAboard(id)) {
      S.shorePet = id;
      save();
      openLog('pets');
    }
    return true;
  }
  if (e.target.closest('[data-pip-command]') && S.leg.tarp) {
    S.pip.follow = !S.pip.follow;
    PIP.wait = 0;
    save();
    openLog('pets');
    return true;
  }
  const pat = e.target.closest('[data-pet-pat]');
  if (pat) {
    const pet = petsAboard().find(pet => pet.type === pat.dataset.petPat);
    if (pet) toast(`${pet.name} settles beside you.`);
    return true;
  }
  if (e.target.closest('[data-turtle-gift]') && S.pets.turtleGift && petAboard('rescued')) {
    S.pets.turtleGift = false;
    S.items.shell = (S.items.shell || 0) + 1;
    save();
    toast('A little shell tucked between the roof pots.');
    openLog('pets');
    return true;
  }
  if (e.target.closest('[data-cat-gift]') && S.pets.catGift && petsAboard().some(pet => pet.type === 'harbor')) {
    S.items.shell = (S.items.shell || 0) + 1;
    S.pets.catGift = false;
    save();
    toast('A shell, left beside your pillow.');
    openLog('pets');
    return true;
  }
  return false;
}

function drawPets(c, indoors) {
  if (indoors && S.leg.rest.petCorner) {
    cached(c, 'pet-corner-berth2', 0, 49, -47, 32, 21, c => {
      // a wicker basket with a cushion and a little bone-shaped toy
      c.strokeStyle = OUT;
      c.lineWidth = 0.9;
      c.fillStyle = '#b07a4e';
      rr(c, 50, -46, 30, 19, 5);
      c.fill();
      c.stroke();
      c.strokeStyle = 'rgba(90,55,40,.55)';
      c.lineWidth = 0.6;
      for (let wx = 54; wx < 78; wx += 4) {
        c.beginPath();
        c.moveTo(wx, -30);
        c.lineTo(wx, -36);
        c.stroke();
      }
      c.strokeStyle = OUT;
      c.lineWidth = 0.9;
      c.fillStyle = '#d8a8b5';
      rr(c, 53, -42, 24, 7, 3.5);
      c.fill();
      c.stroke();
      c.fillStyle = '#ecd5a1';
      rr(c, 56, -45, 6, 2, 1);
      c.fill();
      c.stroke();
    });
  }
  if (!indoors && S.leg.rest.coil) {
    cached(c, 'roof-drip-coil', 0, -91, -158, 100, 22, c => {
      c.strokeStyle = '#779a86';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(-88, -139);
      c.lineTo(-88, -153);
      c.lineTo(6, -153);
      c.stroke();
      c.fillStyle = '#c8e1bc';
      for (const x of [-71, -53, -34, -15]) c.fillRect(x, -152, 2, 4);
    });
  }

  let i = 0;
  const walkingPet = scene === 'shore' ? shoreCompanion()?.type : null;
  for (const pet of S.pets.companions) {
    if (!pet.aboard) continue;
    // outdoors the turtle suns itself on the roof beside the pots, wherever it is in the list
    const x = indoors
      ? pet.type === 'harbor'
        ? 17
        : [96, -63, -24][i]
      : pet.type === 'rescued'
        ? -24
        : [-104, 75, 28][i];
    const y = indoors && pet.type === 'harbor' ? -43 : !indoors && pet.type === 'rescued' ? -138 : -29;
    if (pet.type !== walkingPet)
      cached(c, `pet2-${pet.type}`, 0, x - 14, y - 15, 28, 17, c => drawPetBody(c, x, y, pet.type));
    i++;
  }
}

// One pet resting, facing left, feet at (x, y), with the same outline weight as people (0.6.1).
function drawPetBody(c, x, y, id) {
  const type = PET_TYPES[id],
    col = type.color,
    acc = type.accent,
    dark = mixcS(hexc(col), [60, 30, 60], 0.3);
  c.save();
  c.translate(x, y);
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  c.lineJoin = 'round';
  const blob = (fill, ex, ey, rx, ry) => {
    c.fillStyle = fill;
    ell(c, ex, ey, rx, ry);
    c.fill();
    c.stroke();
  };
  const eye = (ex, ey) => {
    c.fillStyle = '#2e2246';
    circ(c, ex, ey, 0.7);
    c.fill();
  };
  if (type.kind === 'cat') {
    // a loaf with its tail wrapped round the front
    blob(col, 2, -4, 7.5, 4);
    if (id === 'harbor' || id === 'tabby') {
      c.strokeStyle = acc;
      c.lineWidth = 1;
      for (const sx of [1, 4, 7]) {
        c.beginPath();
        c.moveTo(sx, -7.6);
        c.lineTo(sx - 0.6, -5);
        c.stroke();
      }
      c.strokeStyle = OUT;
      c.lineWidth = 0.9;
    }
    if (id === 'calico') {
      c.fillStyle = acc;
      ell(c, 4, -5.5, 2.4, 1.6);
      c.fill();
      c.fillStyle = '#e39a5a';
      ell(c, 0, -6.4, 1.8, 1.2);
      c.fill();
    }
    c.strokeStyle = OUT;
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(9, -2);
    c.quadraticCurveTo(6, 0.6, -1, -0.4);
    c.stroke();
    c.strokeStyle = col;
    c.lineWidth = 1.4;
    c.stroke();
    c.strokeStyle = OUT;
    c.lineWidth = 0.9;
    c.fillStyle = col;
    for (const [e0, e1] of [
      [-9.2, -4.4],
      [-4.4, -4.6]
    ]) {
      c.beginPath();
      c.moveTo(e0, -8.4);
      c.lineTo(e0 + 0.8, -12.6);
      c.lineTo(e1 + (e0 < -6 ? -1.6 : 0), -9.2);
      c.closePath();
      c.fill();
      c.stroke();
    }
    blob(col, -6.4, -6.6, 3.9, 3.4);
    c.fillStyle = '#f2a3b3';
    circ(c, -9.4, -6, 0.6);
    c.fill();
    c.strokeStyle = '#2e2246';
    c.lineWidth = 0.6;
    c.beginPath();
    c.arc(-7.2, -7.4, 0.9, 0.2, Math.PI - 0.2);
    c.stroke();
  } else if (type.kind === 'dog') {
    // lying down, chin up, one floppy ear
    c.strokeStyle = OUT;
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(8.6, -5);
    c.quadraticCurveTo(11.5, -8, 11, -10);
    c.stroke();
    c.strokeStyle = col;
    c.lineWidth = 1.2;
    c.stroke();
    c.strokeStyle = OUT;
    c.lineWidth = 0.9;
    blob(col, 2, -3.8, 7.6, 3.8);
    if (id === 'spotted' || id === 'puppy') {
      c.fillStyle = acc;
      ell(c, 4, -4.6, 2.2, 1.6);
      c.fill();
      if (id === 'spotted') {
        ell(c, 0, -2.4, 1.3, 1);
        c.fill();
      }
    }
    if (id === 'fluffy') {
      c.fillStyle = mixcS(hexc(col), [255, 255, 255], 0.35);
      for (const fx of [-1, 3, 7]) {
        circ(c, fx, -7, 1.5);
        c.fill();
      }
    }
    blob(col, -6.6, -2, 2.4, 1.3);
    blob(col, -6, -6.6, 3.8, 3.4);
    blob(mixcS(hexc(col), [255, 245, 230], 0.4), -9.4, -5.6, 2.2, 1.6);
    c.fillStyle = '#2e2246';
    circ(c, -11.2, -6, 0.8);
    c.fill();
    eye(-7.4, -7.6);
    blob(acc, -4.4, -6.4, 1.6, 3);
    if (id === 'puppy') {
      c.fillStyle = '#83bbba';
      c.fillRect(-4.2, -4, 2.2, 2.6);
    }
  } else if (type.kind === 'turtle') {
    // shell with plates, head and flippers out
    blob(col, -9, -3.2, 2.6, 2.2);
    eye(-10, -3.8);
    blob(dark, -4, -0.8, 2.4, 1.2);
    blob(dark, 6, -0.8, 2.4, 1.2);
    c.fillStyle = acc;
    c.beginPath();
    c.moveTo(-7, -1);
    c.quadraticCurveTo(-6.6, -9.4, 1, -9.6);
    c.quadraticCurveTo(8.6, -9.4, 9, -1);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = mixcS(hexc(col), [255, 255, 255], 0.25);
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(-3.5, -1.4);
    c.lineTo(-2, -6);
    c.lineTo(4, -6);
    c.lineTo(5.5, -1.4);
    c.moveTo(-2, -6);
    c.lineTo(-0.6, -9.2);
    c.moveTo(4, -6);
    c.lineTo(2.6, -9.2);
    c.stroke();
    c.strokeStyle = OUT;
    c.lineWidth = 0.9;
    c.fillStyle = mixcS(hexc(col), [255, 240, 200], 0.3);
    c.fillRect(-7, -1.8, 16, 1.3);
  } else {
    // a sea parrot standing on its perch
    c.fillStyle = acc;
    c.beginPath();
    c.moveTo(3, -4);
    c.lineTo(9, -1);
    c.lineTo(8, -4.6);
    c.closePath();
    c.fill();
    c.stroke();
    blob(col, 1.4, -5.6, 4.6, 4.2);
    blob(mixcS(hexc(col), [40, 60, 90], 0.25), 2.8, -5.4, 3, 2.4);
    blob(col, -3, -10, 3.2, 3);
    c.fillStyle = acc;
    c.beginPath();
    c.moveTo(-5.8, -10.8);
    c.quadraticCurveTo(-9, -10.4, -7.8, -7.8);
    c.lineTo(-5.4, -8.8);
    c.closePath();
    c.fill();
    c.stroke();
    eye(-3.8, -10.6);
    c.strokeStyle = '#d9894f';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(0, -1.6);
    c.lineTo(0, 0);
    c.moveTo(2.6, -1.6);
    c.lineTo(2.6, 0);
    c.stroke();
  }
  c.restore();
}
