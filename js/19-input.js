'use strict';
/* Halcyon Drift · 19-input.js
   Keyboard, touch buttons and canvas taps.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= input ================= */
function hold(btn, key) {
  const on = e => {
    e.preventDefault();
    I[key] = 1;
    btn.classList.add('on');
    try {
      btn.setPointerCapture(e.pointerId);
    } catch (er) {}
  };
  const off = () => {
    I[key] = 0;
    btn.classList.remove('on');
  };
  btn.addEventListener('pointerdown', on);
  btn.addEventListener('pointerup', off);
  btn.addEventListener('pointercancel', off);
  btn.addEventListener('lostpointercapture', off);
  btn.addEventListener('contextmenu', e => e.preventDefault());
}
hold(el.L, 'l');
hold(el.R, 'r');
let fishingPress = false;
el.act.addEventListener('pointerdown', e => {
  fishingPress = scene === 'dive' && (D.state === 'bite' || D.state === 'reel');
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
  scene === 'cabin' ? leaveCabin() : enterCabin();
});
el.deco.addEventListener('click', () => {
  deco = !deco;
  if (deco) toast('Tap a dotted spot to place furniture, or a wall for wallpaper.');
});
$('#bMap').addEventListener('click', () => {
  if (!paused) openMap();
});
$('#obj').addEventListener('click', () => {
  if (!paused) openMap();
});
$('#bBag').addEventListener('click', () => openBag());
$('#bLog').addEventListener('click', () => openLog());
$('#bMenu').addEventListener('click', openMenu);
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
  if (e.key === 'Escape') {
    if (!pnl.hidden) closePanel();
    return;
  }
  if (!pnl.hidden) return;
  if (KM[e.key]) {
    I[KM[e.key]] = 1;
    e.preventDefault();
    return;
  }
  if (e.repeat) return;
  if (e.key === ' ' || e.key === 'f' || e.key === 'F' || e.key === 'Enter') {
    I.act = 1;
    onAction();
    e.preventDefault();
  } else if (e.key === 'g' || e.key === 'G') onAction(true);
  else if (e.key === 'e' || e.key === 'E') {
    scene === 'cabin' ? leaveCabin() : enterCabin();
  } else if (e.key === 'm' || e.key === 'M') openMap();
  else if (e.key === 'b' || e.key === 'B') openBag();
  else if (e.key === 'l' || e.key === 'L') openLog();
  else if ((e.key === 'q' || e.key === 'Q') && scene === 'cabin') deco = !deco;
});
addEventListener('keyup', e => {
  if (KM[e.key]) I[KM[e.key]] = 0;
  if (e.key === ' ' || e.key === 'f' || e.key === 'F' || e.key === 'Enter') I.act = 0;
});
addEventListener('blur', () => {
  for (const k2 in I) I[k2] = 0;
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
});
addEventListener('resize', resize);
