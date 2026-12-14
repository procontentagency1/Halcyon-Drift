'use strict';
/* Halcyon Drift · 20-boot.js
   Start-up: load the save, the intro, the debug handle window.HD, hot reload.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= boot ================= */
function start(data) {
  load(ONE_KETTLE ? {} : data);
  resize();
  genWorld();
  genPickups();
  if (!S.req || S.req.day !== S.day) makeReq();
  lastCoinsT = S.coins;
  camX = seaCameraX();
  if (S.shore) startShore();
  else if (kettle && S.leg.tarp && S.kettle.room >= 0) enterCabin();
  notifyMiraMove();
  fx = S.boatX - camX - 28;
  fy = WL - 76;
  lastZone = zoneAt(S.boatX);
  S.zone = lastZone;
  $('#loading').remove();
  document.body.classList.toggle('calm', CALM);
  setTextSize(SETS.text || 1);
  document.documentElement.style.setProperty('--hs', HUD_SIZES.some(t => t[1] === SETS.hs) ? SETS.hs : 1);
  $('#hud').classList.toggle('lefty', SETS.hand === 'left');
  // "Turn your phone sideways" shows once on this device, for a few seconds
  const hint = $('#hint');
  if (SETS.sideHint) hint.classList.add('gone');
  else
    setTimeout(() => {
      if (getComputedStyle(hint).display !== 'none') setPref('sideHint', 1);
      hint.classList.add('gone');
    }, 9000);
  if (STY.tex && !$('#grain')) {
    const g = document.createElement('div');
    g.id = 'grain';
    g.style.backgroundImage = `url(${grain().toDataURL()})`;
    cv.after(g);
    const v = document.createElement('div');
    v.id = 'vign';
    g.after(v);
  }
  if (unreadableVoyage) {
    panel(
      'Original save kept',
      '<p>This voyage could not be opened. Saving is paused. Copy the original for recovery or select another voyage in Settings.</p><button class="btn big" data-recover>Export original data</button><button class="btn alt big" data-settings>Settings</button>'
    );
    pB.querySelector('[data-recover]').onclick = () => openSaveTransfer(true, originalCode());
    pB.querySelector('[data-settings]').onclick = () => openSettings();
  } else if (!S.intro) intro();
  else if (S.news && S.news.gift) {
    S.news = null;
    setTimeout(
      () =>
        toast(
          ONE_KETTLE
            ? 'Marisol left seeds for the greenhouse. Your raft is at the harbor.'
            : "New: Grandpa's roof pots and garden raft. Marisol left you 10 radish seeds."
        ),
      1200
    );
    save();
  }
  if (!ONE_KETTLE) window.claude?.hot?.snapshot?.(() => S);
  requestAnimationFrame(t => {
    last = t;
    requestAnimationFrame(frame);
  });
}
window.HD = {
  kettle,
  get QS() {
    return QS;
  },
  daySummary,
  openBeacon,
  openMap,
  lightBeacon,
  addFr,
  addXP,
  slv,
  hrt,
  objective,
  get W() {
    return W;
  },
  AU,
  FX,
  CH,
  setCalm,
  get calm() {
    return CALM;
  },
  get S() {
    return S;
  },
  set S(v) {
    S = v;
  },
  D,
  B,
  I,
  startDive,
  hook,
  onAction,
  actions,
  PIP,
  pipTap,
  pipNight,
  npcX,
  get talk() {
    return talk;
  },
  enterCabin,
  leaveCabin,
  openHarbor,
  dock,
  setScene: s => (scene = s),
  get scene() {
    return scene;
  },
  cabinTap,
  comfort,
  newDay,
  save,
  catchFish,
  setDeco: v => (deco = v),
  toLocal: screenToLocal,
  toScreen: localToScreen,
  seaTap,
  openGarden,
  plotTap,
  scrapeAt,
  clearClutter,
  uncover,
  upkeepNight,
  gardenDay,
  openLog,
  DSL,
  CLUT,
  RAFT_X,
  CROPS,
  get raftOK() {
    return hasField() && atHarbor() && still();
  },
  sleep: () => {
    const td = S.td,
      d0 = S.day;
    newDay(false);
    daySummary(td, d0);
  }
};
const boot = () => {
  if (visualStudy) {
    const script = document.createElement('script');
    script.src = 'lab/visual.js?v=p22c2';
    document.body.append(script);
    return;
  }
  if (window.claude?.hot?.ready) window.claude.hot.ready(start);
  else start(window.claude?.hot?.data ?? {});
};
if (document.fonts && document.fonts.ready)
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(boot);
else boot();
