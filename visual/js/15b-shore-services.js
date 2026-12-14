'use strict';
/* Harbor services accessible from the pier, with shared chart availability. */

function shorePetOptions() {
  const aboard = petsAboard();
  const choices = [{ type: 'stay', name: 'Stay aboard' }, { type: 'pip', name: 'Pip' }, ...aboard];
  const active = shoreCompanion()?.type || 'stay';
  return (
    '<h3>Boardwalk companion</h3><div class="acts">' +
    choices
      .map(
        pet =>
          `<button class="btn alt" data-shore-pet="${pet.type}" aria-pressed="${active === pet.type}">${esc(pet.name)}</button>`
      )
      .join('') +
    '</div>'
  );
}
function notifyMiraMove() {
  const knewMira = S.met.mira || S.fr.mira.t || S.fr.mira.p || S.pets.companions.length;
  if (S.miraMoveNotice || !knewMira || S.lagoonVisited || S.mail.inbox.at(-1)?.day >= S.day) return false;
  S.miraMoveNotice = true;
  S.mail.inbox.push({ id: MIRA_MOVE_LETTER.id, day: S.day, read: false });
  save();
  return true;
}
function openMiraMove() {
  panel(
    'Mira’s sanctuary',
    `<p>Mira and the pets are at <strong>Coral Mesas Lagoon</strong>.</p>
    ${S.leg.rest.engine ? '' : '<p>Ask Tobi to patch the engine to reach the lagoon.</p>'}
    <button class="btn big" data-show-lagoon>Show on chart</button>
    <button class="btn alt" data-close>Close</button>`
  );
  pB.onclick = e => {
    const button = e.target.closest('[data-show-lagoon]');
    if (button) openMap(undefined, 'lagoon');
  };
}

function shoreServiceDetails(selected) {
  const current = ondoVoyage();
  const trade = current ? 'Open · check the ring for Ondo’s boat' : 'Only on moon days 3 and 6, 8 AM–7 PM';
  const services = {
    harbor: [
      ['Marisol’s shop and fuel', 'Open'],
      ['Tobi’s slipway', 'Open'],
      ['Request board', 'Open'],
      ['Night Stall', nightStallOpen() ? 'Open · until midnight' : 'Closed · opens 5 PM']
    ],
    beacon: [['Pell’s tackle', 'Open']],
    lagoon: [
      ['Mira’s sanctuary', S.leg.rest.engine ? 'Open' : 'Open · reach after the engine patch'],
      ['Auntie Ondo', trade]
    ],
    breakwater: [['Forge', 'Boarded']],
    islet: [['Snags, boulders and a tide pool', 'Open · wade ashore']],
    observatory: [['Moon Observatory', 'Boarded']]
  };
  return `<h3>Services</h3><div class="chart-services">${SEA_STOPS.map(
    stop =>
      `<details id="service-${stop.id}" ${(selected || 'harbor') === stop.id ? 'open' : ''}><summary>${esc(stop.name)} · ${esc(services[stop.id][0][1])}</summary>
      <ul>${services[stop.id].map(([name, status]) => `<li><b>${esc(name)}</b> · ${esc(status)}</li>`).join('')}</ul></details>`
  ).join('')}</div>`;
}

function openNightStall(refresh = false) {
  if (scene !== 'shore' || Math.abs(S.shore.x - SHORE_PLACES.stall) > SHORE_REACH) return;
  if (!refresh) AU.sfx('cup');
  if (!nightStallOpen()) {
    if (!S.tips['stall-hours']) {
      S.tips['stall-hours'] = 1;
      toast('Check the chart for shop hours.');
    }
    panel(
      'Night Stall',
      `${shorePanelHeader('nightcook')}<p>Closed · opens at 5 PM</p><p>Serving ${nightStallHours()}.</p>
      <button class="btn big" data-stall-chart>Show on chart</button>`
    );
    pB.onclick = e => {
      if (e.target.closest('[data-stall-chart]')) openMap(undefined, 'harbor');
    };
    return;
  }
  const heard = S.stallRumour?.day === S.day && NIGHT_RUMOURS.find(rumour => rumour.id === S.stallRumour.id);
  const meals = Object.entries(NIGHT_STALL.menu)
    .map(
      ([id, price]) => `<div class="row">
    <img src="${icon('item', id)}" alt=""><div><div class="nm">${ITEMS[id].name}</div>
    <div class="sub">+${ITEMS[id].food} energy${costHint(price)}</div></div>
    <button class="btn" data-stall-buy="${id}" ${S.coins < price ? 'disabled' : ''}>${price} coins</button></div>`
    )
    .join('');
  panel(
    'Night Stall',
    `${shorePanelHeader('nightcook')}<p>Open until midnight.</p>${meals}<h3>Word from the pier</h3>
    ${heard ? `<p>${esc(heard.text)}</p>` : '<button class="btn big" data-stall-rumour>Ask for a rumour</button>'}`
  );
  pB.onclick = e => {
    if (!nightStallOpen()) return openNightStall(true);
    const buy = e.target.closest('[data-stall-buy]');
    if (buy) {
      const id = buy.dataset.stallBuy;
      if (!Object.hasOwn(NIGHT_STALL.menu, id) || S.coins < NIGHT_STALL.menu[id]) return;
      S.coins -= NIGHT_STALL.menu[id];
      S.items[id] = (S.items[id] || 0) + 1;
      AU.sfx('buy');
    } else if (e.target.closest('[data-stall-rumour]') && !heard) {
      const options = NIGHT_RUMOURS.filter(
        rumour => (!rumour.engine || S.leg.rest.engine) && (!rumour.tools || S.year.tools)
      );
      const vote = rng(((VOY * 40503) ^ (S.day * 2654435761)) >>> 0)();
      S.stallRumour = { day: S.day, id: options[Math.floor(vote * options.length)].id };
    } else return;
    save();
    openNightStall(true);
  };
}
