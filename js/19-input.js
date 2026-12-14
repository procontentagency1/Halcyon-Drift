'use strict';
/* Halcyon Drift · 19-input.js
   Keyboard, touch buttons and canvas taps.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= input ================= */
/* The sailing lever: drag the brass knob left or right; the further it goes, the faster the boat sails
   (I.l and I.r hold a strength from 0 to 1). It springs back to the middle when let go. A short tap on
   one end gives a gentle nudge that way. While fishing, left moves the line up and right moves it down. */
const LEVER_DEAD = 0.12;
let leverId = null,
  leverDown = null,
  nudgeT = 0;
function leverSet(v) {
  // v is −1 … 1 from the knob; below the dead zone the boat drifts, above it the speed runs 0.3 … 1
  const a = Math.abs(v),
    s = a < LEVER_DEAD ? 0 : 0.3 + (0.7 * (a - LEVER_DEAD)) / (1 - LEVER_DEAD);
  I.l = v < 0 ? s : 0;
  I.r = v > 0 ? s : 0;
}
function leverRead(e) {
  const r = el.lever.getBoundingClientRect(),
    half = (r.width - el.knob.offsetWidth - 10) / 2;
  return clamp((e.clientX - (r.left + r.width / 2)) / Math.max(1, half), -1, 1);
}
el.lever.addEventListener('pointerdown', e => {
  e.preventDefault();
  if (leverId !== null) return;
  leverId = e.pointerId;
  leverDown = { x: e.clientX, t: performance.now(), v: leverRead(e) };
  nudgeT = 0;
  try {
    el.lever.setPointerCapture(e.pointerId);
  } catch (er) {}
});
el.lever.addEventListener('pointermove', e => {
  if (e.pointerId !== leverId) return;
  // A finger that has not moved yet may still be a tap on an end; only a drag steers at once.
  if (Math.abs(e.clientX - leverDown.x) > 6) leverDown.moved = true;
  if (leverDown.moved) leverSet(leverRead(e));
});
const leverOff = e => {
  if (e.pointerId !== leverId) return;
  leverId = null;
  const quick = !leverDown.moved && performance.now() - leverDown.t < 250;
  leverSet(0);
  if (quick && Math.abs(leverDown.v) > 0.35) {
    leverSet(Math.sign(leverDown.v) * 0.55);
    nudgeT = 0.6;
  }
};
el.lever.addEventListener('pointerup', leverOff);
el.lever.addEventListener('pointercancel', leverOff);
el.lever.addEventListener('lostpointercapture', leverOff);
el.lever.addEventListener('contextmenu', e => e.preventDefault());
// A held press that never moved steers after a moment, so a long press on an end still sails.
function leverTick(dt) {
  if (leverId !== null && !leverDown.moved && performance.now() - leverDown.t >= 250) leverSet(leverDown.v);
  if (nudgeT > 0 && (nudgeT -= dt) <= 0 && leverId === null) leverSet(0);
}
let fishingPress = false;
el.act.addEventListener('pointerdown', e => {
  fishingPress =
    (scene === 'dive' && (D.state === 'bite' || D.state === 'reel')) ||
    ((scene === 'sea' || scene === 'shore') && !paused && !!actions()[0]?.hold);
  if (!fishingPress) return;
  e.preventDefault();
  I.act = 1;
  el.act.classList.add('on');
  try {
    el.act.setPointerCapture(e.pointerId);
  } catch (er) {}
  onAction();
});
const actOff = () => {
  I.act = 0;
  gatherLetGo();
  el.act.classList.remove('on');
};
el.act.addEventListener('click', e => {
  // Hooking and reeling already handled this pointer press. Other actions use a regular tap.
  if (!fishingPress || e.detail === 0) onAction();
  fishingPress = false;
});
el.act.addEventListener('pointerup', actOff);
el.act.addEventListener('pointercancel', actOff);
el.act.addEventListener('lostpointercapture', actOff);
el.act.addEventListener('contextmenu', e => e.preventDefault());
el.act2.addEventListener('click', () => onAction(true));
el.cab.addEventListener('click', () => {
  if (paused) return;
  if (scene === 'shore') boardKettle();
  else scene === 'cabin' || scene === 'aboard' ? leaveCabin() : enterCabin();
});
$('#bRoom').addEventListener('click', () => {
  if (!paused && scene === 'aboard') kettle.menu();
});
el.deco.addEventListener('click', () => {
  if (kettle && (scene === 'aboard' || scene === 'sea')) return kettle.whole();
  deco = !deco;
  if (deco) toast('Tap a dotted spot to place furniture, or a wall for wallpaper.');
});
for (const control of [el.obj, el.clock]) {
  control.addEventListener('click', () => {
    if (!paused) openMap(control);
  });
}
// The ring chip opens into the full bar; the full bar opens Wren's chart.
el.ring.addEventListener('click', () => {
  if (paused) return;
  if (el.ring.classList.contains('mini')) ringExpand();
  else openMap(el.ring);
});
el.toast.addEventListener('click', () => {
  if (!paused) openMessages();
});
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => (lastInput = performance.now()), true);
$('#bBag').addEventListener('click', () => openBag());
$('#bMenu').addEventListener('click', () => openHelm());
for (const [id, factor] of [
  ['zoomIn', 1.22],
  ['zoomOut', 1 / 1.22]
]) {
  $('#' + id).addEventListener('click', () => {
    if (!paused && kettle) kettle.changeZoom(factor);
  });
}
let dragDepth = null,
  dragStart = null,
  downAt = null;
cv.addEventListener('pointerdown', e => {
  if (paused) return;
  downAt = { x: e.clientX, y: e.clientY };
  if (scene === 'dive') {
    if (D.state === 'bite' || D.state === 'reel') {
      I.act = 1;
      onAction();
    } else dragStart = { y: e.clientY, d: D.depth };
  }
});
cv.addEventListener('pointermove', e => {
  if (scene === 'dive' && dragStart && D.state === 'aim') {
    const dy = ((e.clientY - dragStart.y) / innerHeight) * VH;
    dragDepth = dragStart.d + (dy / 5.2) * 1.4;
  }
});
const cvUp = e => {
  if (scene === 'dive') {
    if (D.state === 'reel') I.act = 0;
    dragStart = null;
    dragDepth = null;
  }
  if (scene === 'cabin' && downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 12 && !paused)
    cabinTap(e.clientX, e.clientY);
  else if (scene === 'shore' && downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 12 && !paused)
    shoreTap(e.clientX, e.clientY);
  else if (scene === 'sea' && downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 12 && !paused)
    seaTap(e.clientX, e.clientY);
  downAt = null;
};
cv.addEventListener('pointerup', cvUp);
cv.addEventListener('pointercancel', () => {
  dragStart = null;
  dragDepth = null;
  downAt = null;
  if (scene === 'dive') I.act = 0;
});
const KM = {
  ArrowLeft: 'l',
  a: 'l',
  A: 'l',
  ArrowRight: 'r',
  d: 'r',
  D: 'r',
  ArrowUp: 'u',
  w: 'u',
  W: 'u',
  ArrowDown: 'd',
  s: 'd',
  S: 'd'
};
addEventListener('keydown', e => {
  if (visualStudy) return;
  if (
    scene === 'sea' &&
    kettle &&
    S.leg.tarp &&
    !paused &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    ['+', '=', '-', '0'].includes(e.key)
  ) {
    e.preventDefault();
    if (e.key === '0') kettle.whole();
    else kettle.changeZoom(e.key === '-' ? 1 / 1.22 : 1.22);
    return;
  }
  if (scene === 'aboard' && !paused && !e.ctrlKey && !e.metaKey && !e.altKey && kettle.keys(e)) {
    e.preventDefault();
    return;
  }
  if (e.key === 'Escape') {
    if (!pnl.hidden) closePanel();
    else if (!e.repeat && !paused) openHelm(); // with no panel open, Escape is the helm (the Menu)
    return;
  }
  if (!pnl.hidden) return;
  if (KM[e.key]) {
    I[KM[e.key]] = 1;
    e.preventDefault();
    return;
  }
  if (e.repeat) return;
  if ((e.key === ' ' || e.key === 'Enter') && [el.ring, el.obj, el.clock].includes(e.target)) return;
  if (e.key === ' ' || e.key === 'f' || e.key === 'F' || e.key === 'Enter') {
    I.act = 1;
    onAction();
    e.preventDefault();
  } else if (e.key === 'g' || e.key === 'G') onAction(true);
  else if (e.key === 'e' || e.key === 'E') {
    if (scene === 'cabin') leaveCabin();
    else if (scene === 'sea') enterCabin();
    else if (scene === 'shore') boardKettle();
  } else if (e.key === 'm' || e.key === 'M') openMap(e.target instanceof HTMLButtonElement ? e.target : undefined);
  else if (e.key === 'b' || e.key === 'B') openBag();
  else if (e.key === 'l' || e.key === 'L') openLog();
  else if ((e.key === 'q' || e.key === 'Q') && scene === 'cabin') deco = !deco;
});
addEventListener('keyup', e => {
  if (scene === 'aboard' && ['arrowleft', 'arrowright', 'a', 'd'].includes(e.key.toLowerCase())) kettle.stop();
  if (KM[e.key]) I[KM[e.key]] = 0;
  if (e.key === ' ' || e.key === 'f' || e.key === 'F' || e.key === 'Enter') {
    I.act = 0;
    gatherLetGo();
  }
});
addEventListener('blur', () => {
  kettle?.stop();
  gatherLetGo();
  for (const k2 in I) I[k2] = 0;
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
});
addEventListener('resize', resize);
