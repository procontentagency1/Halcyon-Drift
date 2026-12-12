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
    x:
      S.leg.rest.engine && S.lagoonVisited
        ? LAGOON_X - 150
        : routes[(week * 2 + (moonDay === 6 ? 1 : 0)) % routes.length],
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
  const rareSeed = ondoSeasonalSeed();
  const seedOffer = rareSeed
    ? `<p>${CROPS[rareSeed.id].name} seeds · ${rareSeed.left} left${rareSeed.left ? costHint(CROPS[rareSeed.id].seed) : '<span class="note cost-hint">Sold out for this visit</span>'}
    <button class="btn" data-ondo-trade="seasonal" ${!rareSeed.left || S.coins < CROPS[rareSeed.id].seed ? 'disabled' : ''}>${CROPS[rareSeed.id].seed} coins</button></p>`
    : '';
  const h = gifting
    ? giftHTML('ondo')
    : npcCard('ondo') +
      `
    <div class="npc"><b>${esc(CROPS[seed].name)} seeds</b><p>${spring ? `Two seeds for ${shells} shells. Grows in Spring.` : 'I will bring more seeds in Spring.'}${spring ? costHint(0, { shell: shells }) : ''}</p>
    <button class="btn big" data-ondo-trade="seed" ${!spring || (S.items.shell || 0) < shells ? 'disabled' : ''}>Trade shells</button></div>
    <div class="npc"><b>Shallows broth recipe</b><p>A hot cup of kelp and drift salt.${S.met.ondoBroth ? '' : costHint(90)}</p>
    <button class="btn alt big" data-ondo-trade="recipe" ${S.met.ondoBroth || S.coins < 90 ? 'disabled' : ''}>${S.met.ondoBroth ? 'Recipe learned' : 'Learn · 90 coins'}</button></div>
    <div class="npc"><b>Stormglass lantern</b><p>A wall decoration for the Kettle.${costHint(180)}</p>
    <button class="btn alt big" data-ondo-trade="lantern" ${S.coins < 180 ? 'disabled' : ''}>Buy · 180 coins</button></div>
    ${voyage.rare && !ownsPet('parrot') ? '<button class="btn big" data-ondo-trade="parrot">Meet the sea parrot</button>' : ''}
    ${seedOffer}<button class="btn alt big" data-close>Set sail</button>`;
  panel('Ondo’s trading boat', h);
  pB.onclick = e => {
    if (!canVisitOndo()) return;
    const a = e.target.closest('[data-act]');
    if (a && npcAct(a, openOndo, () => openOndo(true))) return;
    const b = e.target.closest('[data-ondo-trade]');
    if (!b || b.disabled) return;
    const kind = b.dataset.ondoTrade;
    if (kind === 'seasonal') {
      const offer = ondoSeasonalSeed();
      if (!offer?.left || S.coins < CROPS[offer.id].seed) return;
      S.coins -= CROPS[offer.id].seed;
      S.seeds[offer.id] = (S.seeds[offer.id] || 0) + 1;
      S.year.rareStock[offer.id] = { day: S.day, taken: 3 - offer.left };
    } else if (kind === 'seed' && spring && (S.items.shell || 0) >= shells) {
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
function drawOndo(c, P) {
  const voyage = ondoVoyage();
  if (!voyage) return;
  const x = voyage.x - camX;
  if (x < -70 || x > VW + 70) return;
  const y = WL - 2 + Math.sin(T * 1.2) * MO(1.6, 0.5);
  // The boat is cached in local units around (0, 0), so the bob only moves the stamp.
  c.save();
  c.translate(x, y);
  cached(c, 'ondo-boat2', 0, -60, -104, 120, 116, ondoBoat);
  c.restore();
  // Ondo stands on deck, live, so her idle action plays; her lantern glows at dusk
  drawPerson2(c, x - 18, y - 18, -1, 0, false, 0, NPCS.ondo.look);
  if (P.li > 0.1 && nearS === 1) glows.push({ x: x + 13, y: y - 58, r: 18, c: [255, 210, 130], a: 0.55 * P.li });
}
// Auntie Ondo's trading boat, drawn in the old harbor's look: outlines, planks, a patched sail,
// a hanging lantern, cargo on deck and rope fenders.
function ondoBoat(c) {
  c.lineWidth = 1.2;
  c.strokeStyle = OUT;
  c.lineJoin = 'round';
  // mast and rigging behind the sail
  c.fillStyle = '#7a5a4a';
  rr(c, -2, -97, 4, 80, 1.5);
  c.fill();
  c.stroke();
  c.strokeStyle = 'rgba(90,70,70,.8)';
  c.lineWidth = 0.6;
  c.beginPath();
  c.moveTo(0, -95);
  c.lineTo(-52, -19);
  c.moveTo(0, -95);
  c.lineTo(52, -21);
  c.stroke();
  // pennant
  c.fillStyle = '#e0a446';
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  c.beginPath();
  c.moveTo(1, -97);
  c.lineTo(13, -94);
  c.lineTo(1, -91);
  c.closePath();
  c.fill();
  c.stroke();
  // sail with seams and one patch
  c.lineWidth = 1.2;
  c.fillStyle = '#cfe3d6';
  c.beginPath();
  c.moveTo(4, -91);
  c.quadraticCurveTo(20, -70, 44, -30);
  c.lineTo(4, -30);
  c.closePath();
  c.fill();
  c.stroke();
  c.save();
  c.clip();
  c.strokeStyle = 'rgba(120,150,140,.55)';
  c.lineWidth = 0.6;
  for (let i = 1; i < 5; i++) {
    c.beginPath();
    c.moveTo(4, -91 + i * 12);
    c.lineTo(46, -91 + i * 12);
    c.stroke();
  }
  c.fillStyle = '#e9c98f';
  c.fillRect(12, -52, 9, 8);
  c.strokeStyle = 'rgba(150,110,70,.8)';
  c.setLineDash([1, 1]);
  c.strokeRect(12.5, -51.5, 8, 7);
  c.setLineDash([]);
  c.restore();
  c.strokeStyle = OUT;
  c.fillStyle = '#b48a5a';
  rr(c, 3, -32, 42, 3, 1);
  c.fill();
  c.stroke();
  // hanging lantern on its hook
  c.strokeStyle = '#5a4450';
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(2, -68);
  c.lineTo(13, -68);
  c.lineTo(13, -63);
  c.stroke();
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  c.fillStyle = '#ffd77a';
  rr(c, 10.5, -63, 5, 7, 1.5);
  c.fill();
  c.stroke();
  c.fillStyle = '#5a4450';
  c.fillRect(10, -64, 6, 1.4);
  // cargo: two crates, a basket of moonbeans, a rolled rug
  c.lineWidth = 1;
  c.fillStyle = '#c8945c';
  rr(c, 18, -33, 13, 13, 1);
  c.fill();
  c.stroke();
  rr(c, 31, -29, 10, 9, 1);
  c.fill();
  c.stroke();
  c.strokeStyle = 'rgba(110,70,45,.7)';
  c.lineWidth = 0.6;
  c.beginPath();
  c.moveTo(18, -26.5);
  c.lineTo(31, -26.5);
  c.moveTo(24.5, -33);
  c.lineTo(24.5, -20);
  c.moveTo(31, -24.5);
  c.lineTo(41, -24.5);
  c.stroke();
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  c.fillStyle = '#d9b479';
  c.beginPath();
  c.moveTo(-46, -27);
  c.lineTo(-34, -27);
  c.lineTo(-35.5, -19);
  c.lineTo(-44.5, -19);
  c.closePath();
  c.fill();
  c.stroke();
  for (const [bx, col] of [
    [-43, '#8fc27a'],
    [-40, '#f2c94c'],
    [-37, '#8fc27a']
  ]) {
    c.fillStyle = col;
    circ(c, bx, -28, 2);
    c.fill();
    c.stroke();
  }
  c.fillStyle = '#a45d6e';
  rr(c, -32, -24, 9, 5, 2.5);
  c.fill();
  c.stroke();
  c.fillStyle = '#e8c36a';
  c.fillRect(-29, -24, 1.2, 5);
  // hull
  c.lineWidth = 1.5;
  c.fillStyle = '#9d6269';
  c.beginPath();
  c.moveTo(-55, -17);
  c.lineTo(55, -20);
  c.quadraticCurveTo(41, 8, 20, 8);
  c.lineTo(-34, 8);
  c.closePath();
  c.fill();
  c.save();
  c.clip();
  c.fillStyle = 'rgba(70,30,50,.18)';
  c.fillRect(-60, 0, 120, 10);
  c.strokeStyle = 'rgba(70,35,50,.45)';
  c.lineWidth = 0.6;
  for (const py of [-5, 1]) {
    c.beginPath();
    c.moveTo(-60, py);
    c.lineTo(60, py - 1.5);
    c.stroke();
  }
  if (STY.tex)
    for (let px = -50; px < 52; px += 16) {
      c.beginPath();
      c.moveTo(px, -5);
      c.lineTo(px, 1);
      c.moveTo(px + 8, 1);
      c.lineTo(px + 8, 8);
      c.stroke();
    }
  c.fillStyle = '#e0a446';
  c.fillRect(-60, -10, 120, 1.6);
  c.restore();
  c.strokeStyle = OUT;
  c.stroke();
  // gunwale
  c.fillStyle = '#f4d6a6';
  c.lineWidth = 1;
  rr(c, -51, -19, 103, 4, 1.5);
  c.fill();
  c.stroke();
  // rope fenders over the side
  c.fillStyle = '#d8c39a';
  for (const fx of [-30, -6, 18]) {
    c.beginPath();
    c.ellipse(fx, -9, 2.6, 3.4, 0, 0, TAU);
    c.fill();
    c.stroke();
  }
}

function openTwins(focus, gift) {
  if (!atLanternHarbor()) return;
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
  panel(
    'Kiki and Bas',
    (gift ? '' : shorePanelHeader('twins')) +
      h +
      '<p><button class="btn alt big" data-close>Back to the Kettle</button></p>'
  );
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
    if (!b || b.disabled || !atLanternHarbor() || !npcAwake('kiki')) return;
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
  if (
    !S.twins.shownFish ||
    S.twins.searched ||
    (scene === 'aboard' ? kettle.view().inside !== 3 : CH.f !== 0 || Math.abs(CH.x + 66) > 15)
  )
    return;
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
