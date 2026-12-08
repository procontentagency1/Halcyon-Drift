'use strict';
/* Halcyon Drift · Ondo's visits and the twins' harbor activities. */

const RACE_BUOY = 1060;
let buoyRace = null;
let puppyCue = 0;

function validTwins(data) {
  return (
    !!data &&
    typeof data.shownFish === 'boolean' &&
    typeof data.searched === 'boolean' &&
    (data.raceBest === null || (Number.isFinite(data.raceBest) && data.raceBest >= 0))
  );
}

function ondoVoyage() {
  const moonDay = ((S.day - 1) % 7) + 1;
  if (!S.leg.tarp || ![3, 6].includes(moonDay) || hourNow() < 8 || hourNow() >= 19) return null;
  const routes = [900, 1340, 1110, 1550];
  const week = weekOf(S.day);
  return {
    x: routes[(week * 2 + (moonDay === 6 ? 1 : 0)) % routes.length],
    seed: moonDay === 3 ? 'moonbean' : 'cauli',
    rare: week % 3 === 2 && moonDay === 6
  };
}
function canVisitOndo() {
  const voyage = ondoVoyage();
  return !!voyage && scene === 'sea' && Math.abs(S.boatX - voyage.x) < 145 && Math.abs(B.v) < 40;
}
function ondoNotice() {
  const voyage = ondoVoyage();
  if (!voyage) return '';
  const action = canVisitOndo() ? '<button class="btn big" data-act="ondo">Visit Ondo</button>' : '';
  const direction = voyage.x > S.boatX ? 'east' : 'west';
  return `<h3>Auntie Ondo</h3><p>${canVisitOndo() ? 'Her trading boat is close.' : `Look for her sail ${direction} in the Shallows.`}</p>${action}`;
}
function openOndo(gifting = false) {
  if (!canVisitOndo()) return;
  B.v = 0;
  const voyage = ondoVoyage();
  const seed = voyage.seed;
  const shells = hrt('ondo') >= 3 ? 2 : 3;
  const spring = seasonOf(S.day) === 0;
  const h = gifting
    ? giftHTML('ondo')
    : npcCard('ondo') +
      `
    <div class="npc"><b>${esc(CROPS[seed].name)} seeds</b><p>${spring ? `Two seeds for ${shells} shells. Grows in Bloomtide.` : 'I will bring more seeds in Bloomtide.'}</p>
    <button class="btn big" data-ondo-trade="seed" ${!spring || (S.items.shell || 0) < shells ? 'disabled' : ''}>Trade shells</button></div>
    <div class="npc"><b>Shallows broth recipe</b><p>A hot cup of kelp and drift salt.</p>
    <button class="btn alt big" data-ondo-trade="recipe" ${S.met.ondoBroth || S.coins < 90 ? 'disabled' : ''}>${S.met.ondoBroth ? 'Recipe learned' : 'Learn · 90 TM'}</button></div>
    <div class="npc"><b>Stormglass lantern</b><p>A wall decoration for the Kettle.</p>
    <button class="btn alt big" data-ondo-trade="lantern" ${S.coins < 180 ? 'disabled' : ''}>Buy · 180 TM</button></div>
    ${voyage.rare && !ownsPet('parrot') ? '<button class="btn big" data-ondo-trade="parrot">Meet the sea parrot</button>' : ''}
    <button class="btn alt big" data-close>Set sail</button>`;
  panel('Ondo’s trading boat', h);
  pB.onclick = e => {
    if (!canVisitOndo()) return;
    const a = e.target.closest('[data-act]');
    if (a && npcAct(a, openOndo, () => openOndo(true))) return;
    const b = e.target.closest('[data-ondo-trade]');
    if (!b || b.disabled) return;
    const kind = b.dataset.ondoTrade;
    if (kind === 'seed' && spring && (S.items.shell || 0) >= shells) {
      S.items.shell -= shells;
      S.seeds[seed] = (S.seeds[seed] || 0) + 2;
    } else if (kind === 'recipe' && !S.met.ondoBroth && S.coins >= 90) {
      S.coins -= 90;
      S.met.ondoBroth = true;
    } else if (kind === 'lantern' && S.coins >= 180) {
      S.coins -= 180;
      S.furn.ondolantern = (S.furn.ondolantern || 0) + 1;
    } else if (kind === 'parrot') return openPetOffer('parrot');
    else return;
    save();
    openOndo();
  };
}

function ondoTap(wx, wy) {
  const voyage = ondoVoyage();
  if (!voyage || Math.abs(wx - voyage.x) > 52 || wy < WL - 97 || wy > WL + 4) return false;
  if (canVisitOndo()) openOndo();
  else toast('Sail closer to Ondo’s boat and slow down to trade.');
  return true;
}
function drawOndo(c) {
  const voyage = ondoVoyage();
  if (!voyage) return;
  const x = voyage.x - camX;
  if (x < -70 || x > VW + 70) return;
  const y = WL - 2 + Math.sin(T * 1.2) * MO(1.6, 0.5);
  cached(c, 'ondo-boat', 0, x - 58, y - 102, 116, 114, c => {
    c.strokeStyle = '#503854';
    c.lineWidth = 1.5;
    c.fillStyle = '#9d6269';
    c.beginPath();
    c.moveTo(x - 55, y - 17);
    c.lineTo(x + 55, y - 20);
    c.quadraticCurveTo(x + 41, y + 8, x + 20, y + 8);
    c.lineTo(x - 34, y + 8);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#f4d6a6';
    c.fillRect(x - 48, y - 16, 93, 4);
    c.fillStyle = '#876073';
    c.fillRect(x - 1, y - 95, 4, 77);
    c.fillStyle = '#a9cfc9';
    c.beginPath();
    c.moveTo(x + 3, y - 91);
    c.quadraticCurveTo(x + 16, y - 74, x + 42, y - 32);
    c.lineTo(x + 3, y - 32);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#efdca6';
    c.fillRect(x + 10, y - 42, 23, 3);
    drawPerson2(c, x - 18, y - 18, -1, 0, false, 0, NPCS.ondo.look);
  });
}

function openTwins(focus, gift) {
  if (!canVisitMira()) return;
  const around = npcAwake('kiki');
  const blue = S.hold.some(fish => fish.id === 'glassfin' || fish.id === 'wrasse');
  const status =
    S.twins.raceBest === null
      ? 'From the pier, sail east to the orange buoy.'
      : `Best time: ${S.twins.raceBest.toFixed(1)} minutes on the boat clock.`;
  const h = gift
    ? giftHTML(gift)
    : !around
      ? '<p>Come back from 9 AM to 6 PM to see the twins.</p>'
      : `
    ${npcHTML('kiki')}<p>${status}</p>
    <button class="btn big" data-twin="race">Start a buoy run</button>
    ${npcHTML('bas')}
    <button class="btn alt big" data-twin="fish" ${!blue || S.twins.shownFish ? 'disabled' : ''}>${S.twins.shownFish ? 'Blue fish shown ✓' : 'Show a Glassfin or Coral wrasse'}</button>
    ${S.twins.searched ? '<p>Bas found a home for his sticker.</p>' : S.twins.shownFish ? '<p>Bas: “Look beside the cabin bench.”</p>' : '<p>Bas: “Show me a blue fish and I’ll leave a little something by the cabin bench.”</p>'}`;
  panel('Kiki and Bas', h + '<p><button class="btn alt big" data-close>Back to the Kettle</button></p>');
  if (focus && !gift) focusIn('#npc-' + focus);
  pB.onclick = e => {
    const a = e.target.closest('[data-act]');
    if (
      a &&
      npcAct(
        a,
        () => openTwins(),
        id => openTwins(null, id)
      )
    )
      return;
    const b = e.target.closest('[data-twin]');
    if (!b || b.disabled || !canVisitMira() || !npcAwake('kiki')) return;
    if (b.dataset.twin === 'race') {
      S.boatX = HARBOR_X + 40;
      B.v = 0;
      buoyRace = { day: S.day, start: S.time };
      closePanel();
      toast('Sail east to the orange buoy. Your time starts now.');
    } else if (blue && !S.twins.shownFish) {
      S.twins.shownFish = true;
      S.furn.bluesticker = 1;
      addFr('bas', FR_GAIN.request);
      save();
      toast('Blue Fish sticker added to your Bag. You keep the fish.');
      openTwins();
    }
  };
}

function findBasSticker() {
  if (!S.twins.shownFish || S.twins.searched || CH.f !== 0 || Math.abs(CH.x + 66) > 15) return;
  S.twins.searched = true;
  S.furn.starsticker = 1;
  save();
  toast('A little star sticker tucked beside the bench.');
}
function harborVoyageTick() {
  if (buoyRace && buoyRace.day !== S.day) buoyRace = null;
  if (buoyRace && S.boatX >= RACE_BUOY - 14) {
    const time = Math.max(0, S.time - buoyRace.start);
    buoyRace = null;
    if (S.twins.raceBest === null) {
      S.furn.buoyprint = 1;
      addFr('kiki', FR_GAIN.request);
      toast('Buoy reached! Kiki left a Regatta print in your Bag.');
    } else toast(`Buoy reached in ${time.toFixed(1)} minutes.`);
    S.twins.raceBest = Math.min(S.twins.raceBest ?? time, time);
    save();
  }
  if (petAboard('puppy') && T >= puppyCue) {
    const finding = W.pick.some(pick => !S.picked.includes(pick.i) && Math.abs(pick.x - S.boatX) < 215);
    if (finding || nearHot()) {
      puppyCue = T + 25;
      toast(
        finding
          ? 'Your puppy gives a soft bark. Something is floating nearby.'
          : 'Your puppy barks at ripples from rarer fish.'
      );
    }
  }
}
