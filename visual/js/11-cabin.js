'use strict';
/* Halcyon Drift · 11-cabin.js
   Inside the cabin: walking, tapping furniture, decorating.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= cabin ================= */
const CABIN_CENTER = 8;
const CABIN_EXIT = { x: 103, y: -70, w: 16, h: 42 };
function enterCabin() {
  if (scene !== 'sea' || fadeTo) return;
  if (!S.leg.tarp) {
    toast('Pull the tarp off the Kettle first. Tap her, or press Uncover.');
    return;
  }
  AU.sfx('door');
  if (kettle) {
    scene = 'aboard';
    B.v = 0;
    deco = false;
    kettle.enter();
    return;
  }
  scene = 'cabin';
  fade = MO(0.5, 0);
  CH.f = 0;
  CH.x = 30;
  pipIndoors();
  CH.tx = CH.after = null;
  CH.v = CH.amt = 0;
  deco = false;
  B.v = 0;
  if (!S.seenCabin) {
    S.seenCabin = 1;
    toast('Tap to walk. Tap the bed, stove or workbench to use them.');
  }
}
function leaveCabin() {
  if ((scene !== 'cabin' && scene !== 'aboard') || fadeTo) return;
  kettle?.stop();
  if (kettle) S.kettle.room = -1;
  AU.sfx('door');
  scene = 'sea';
  CH.tx = CH.after = null;
  if (kettle) kettle.returnToHelm();
  else {
    camX = clamp(S.boatX - VW * 0.4, 0, WORLD - VW);
    fade = MO(0.5, 0);
  }
  deco = false;
}
function screenToLocal(px, py) {
  if (scene === 'aboard') return kettle.toLocal(px, py);
  if (scene === 'sea' && kettle && S.leg.tarp) return kettle.seaPoint(px, py);
  const sx = (px / innerWidth) * VW,
    sy = (py / innerHeight) * VH;
  const wx = fx + (sx - fx) / zoom,
    wy = fy + (sy - oy - fy) / zoom;
  return { x: wx - boatPos.x, y: wy - boatPos.y };
}
function localToScreen(lx, ly) {
  if (scene === 'aboard') return kettle.toScreen(lx, ly);
  if (scene === 'sea' && kettle && S.leg.tarp) return kettle.seaScreen(lx, ly);
  const wx = boatPos.x + lx,
    wy = boatPos.y + ly,
    sx = fx + (wx - fx) * zoom,
    sy = oy + fy + (wy - fy) * zoom;
  return { x: (sx / VW) * innerWidth, y: (sy / VH) * innerHeight };
}
function cabinTap(px, py) {
  const p = screenToLocal(px, py);
  if (deco) {
    for (const s of SLOTS) {
      if (s.room === 'upper' && !S.leg.rest.upper) continue;
      const b = slotBox(s);
      if (p.x >= b.x - 3 && p.x <= b.x + b.w + 3 && p.y >= b.y - 3 && p.y <= b.y + b.h + 3) {
        openSlot(s);
        return;
      }
    }
    for (const [id, r] of Object.entries(ROOMS))
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
        if (id === 'upper' && !S.leg.rest.upper) {
          toast('The galley is boarded up for now.');
          return;
        }
        openWalls(id);
        return;
      }
    return;
  }
  const exit = CABIN_EXIT;
  if (p.x >= exit.x && p.x <= exit.x + exit.w && p.y >= exit.y && p.y < exit.y + exit.h) {
    walkTo(0, exit.x + exit.w / 2, leaveCabin);
    return;
  }
  const f = p.y < -86 ? 1 : 0,
    inBoat = p.x > -126 && p.x < 144 && p.y > -140 && p.y < 10,
    ck = f === 0 && inBoat ? nearClutter(p.x) : null,
    target = inBoat ? INTER.find(o => o.f === f && Math.abs(o.x - p.x) < 12 && o.id !== 'ladder') : null;
  // Clutter and furniture go first because Pip wanders in front of them.
  if (
    ck === null &&
    !target &&
    inBoat &&
    f === 0 &&
    Math.abs(p.x + 66) <= 15 &&
    S.twins.shownFish &&
    !S.twins.searched
  ) {
    walkTo(0, -66, findBasSticker);
    return;
  }
  if (ck === null && !target && inBoat && pipHit(p)) {
    walkTo(PIP.f, clamp(PIP.x, FLOORS[PIP.f].x0, FLOORS[PIP.f].x1), pipTap);
    return;
  }
  if (!inBoat || p.x < -106 || p.x > 128 || p.y > -23) return;
  if (f === 1 && !S.leg.rest.upper) {
    askTobi();
    return;
  }
  if (ck !== null) {
    walkTo(0, clamp(CLUT[ck].x, FLOORS[0].x0, FLOORS[0].x1), () => clearClutter(ck));
    return;
  }
  walkTo(f, clamp(p.x, FLOORS[f].x0, FLOORS[f].x1), target ? () => interact(target.id) : null);
}
function walkTo(f, x, after) {
  if (f !== CH.f) {
    CH.tx = -16;
    CH.after = () => {
      CH.f = f;
      CH.x = -16;
      CH.tx = x;
      CH.after = after;
    };
  } else {
    CH.tx = x;
    CH.after = after;
  }
}
function updateCabin(dt) {
  const mv = I.r - I.l;
  let tv = 0,
    done = false;
  if (mv) {
    CH.tx = null;
    CH.after = null;
    tv = mv * WALK;
  } else if (CH.tx !== null) {
    const d = CH.tx - CH.x;
    if (Math.abs(d) < 0.6) done = true;
    else tv = Math.sign(d) * Math.min(WALK, Math.abs(d) * 3.5 + 5);
  }
  // ease into and out of walking instead of starting and stopping instantly
  CH.v = lerp(CH.v, tv, 1 - Math.exp(-dt * (tv ? 7 : 11)));
  if (!tv && Math.abs(CH.v) < 0.6) CH.v = 0;
  let nx = clamp(CH.x + CH.v * dt, FLOORS[CH.f].x0, FLOORS[CH.f].x1);
  if (CH.tx !== null && !mv && (done || Math.sign(CH.tx - nx) !== Math.sign(CH.tx - CH.x))) {
    nx = CH.tx;
    CH.tx = null;
    done = true;
  }
  const moved = Math.abs(nx - CH.x);
  CH.x = nx;
  if (CH.v) CH.dir = CH.v > 0 ? 1 : -1;
  if (moved < Math.abs(CH.v) * dt * 0.3) CH.v = 0; // walked into a wall
  CH.walk += moved * STRIDE;
  CH.amt = lerp(CH.amt, Math.min(1, (moved / Math.max(dt, 1e-3) / WALK) * 1.4), 1 - Math.exp(-dt * 10));
  if (done) {
    CH.v = tv = 0;
    const a = CH.after;
    CH.after = null;
    if (a) a();
  }
  if (!tv && CH.amt < 0.15) {
    const k2 = Math.round(CH.walk / Math.PI) * Math.PI;
    CH.walk = lerp(CH.walk, k2, 1 - Math.exp(-dt * 8));
  }
  if ((I.u || I.d) && Math.abs(CH.x + 16) < 8) {
    const nf = I.u ? 1 : 0;
    if (nf !== CH.f) {
      if (nf === 1 && !S.leg.rest.upper) {
        I.u = 0;
        toast('The galley is boarded up. Tobi can open it.');
      } else {
        CH.f = nf;
        CH.x = -16;
        CH.v = 0;
        I.u = I.d = 0;
      }
    }
  }
}
function interact(id) {
  if (id === 'bed') {
    if (!ONE_KETTLE && S.leg.clutter.includes(2)) {
      toast("The bed is buried under Grandpa's boxes. Clear them first.");
      return;
    }
    openSleep();
  } else if (id === 'stove') openCook();
  else if (id === 'bench') openCraft();
  else if (id === 'ladder') {
    if (CH.f === 0 && !S.leg.rest.upper) {
      toast('The galley is boarded up. Tobi can open it at his slipway.');
      return;
    }
    CH.f = 1 - CH.f;
    CH.x = -16;
  }
}
function comfort() {
  let c = 0;
  for (const id of Object.values(S.placed)) if (FURN[id]) c += FURN[id].comfort;
  for (const w of Object.values(S.walls)) c += WALLS[w] ? WALLS[w].comfort : 0;
  return c;
}
function tier() {
  const c = comfort();
  return c >= 35 ? ['Lovely', 30] : c >= 20 ? ['Homey', 20] : c >= 10 ? ['Snug', 10] : ['Bare', 0];
}
const maxSta = () => 100 + tier()[1] + petEnergy();
