'use strict';
// The body kit (0.6.1): people put together from height, build, age, hair, clothes, a prop and an idle action.

/* ===== body kit: sizes ===== */
// All numbers are in the same units as personRaw (before its 1.16 scale), feet at y = 0, facing right.
// Height sets leg and torso length; build sets shoulder, hip and belly width; age adds a stoop or a child's head.
const KIT_H = {
  child: { leg: 4.6, torso: 6.6, head: 4.5 },
  short: { leg: 6.4, torso: 8.8, head: 4.7 },
  medium: { leg: 7.2, torso: 9.6, head: 4.7 },
  tall: { leg: 8.4, torso: 10.6, head: 4.8 }
};
const KIT_B = {
  slim: { sh: 3.9, hip: 3.7, belly: 0 },
  round: { sh: 4.5, hip: 5.1, belly: 1.3 },
  broad: { sh: 5.5, hip: 4.6, belly: 0.4 }
};
const KIT_SCALE = 1.16;

// Where a kit person's parts sit, in kit units (feet at 0). Used for drawing and for bubbles above the head.
function kitFrame(q) {
  const H = KIT_H[q.h] || KIT_H.medium,
    Bd = KIT_B[q.b] || KIT_B.slim,
    hip = -(H.leg + 2),
    sh = hip - H.torso,
    hr = H.head,
    hy = sh - hr - 0.2;
  return { H, Bd, hip, sh, hr, hy, top: hy - hr - (q.hairTop || 1.6) };
}
// How far above the feet (world units) the top of a person's head is; bubbles and chat cues sit above it.
function headTop(look) {
  if (!look || !look.kit) return 35;
  return -kitFrame(look).top * KIT_SCALE;
}

/* ===== body kit: drawing ===== */
// ia: idle action progress 0..1 (0 = resting pose); th: breath phase; amt: 0 standing .. 1 walking.
function personKit(c, x, y, dir, walk, amt, q, th, blink, ia) {
  const L = 'rgba(46,34,70,.85)',
    F = kitFrame(q),
    { H, Bd, hip, sh, hr } = F,
    ph = walk,
    sn = Math.sin(ph),
    elder = q.age === 'elder',
    child = q.age === 'child';
  const br = -amt * (1 + Math.cos(2 * ph)) * 0.5 * MO(0.42, 0.2) + (1 - amt) * Math.sin(th) * MO(0.22, 0.1);
  const skin = q.skin,
    skinS = mixcS(hexc(q.skin), [150, 80, 60], 0.25),
    hair = q.hair,
    c1 = q.c1,
    c1S = q.c1S || mixcS(hexc(q.c1), [40, 20, 60], 0.22),
    c2 = q.c2,
    c2S = q.c2S || mixcS(hexc(q.c2), [40, 20, 60], 0.22),
    pants = q.pants || '#5a5470',
    pantsS = mixcS(hexc(pants), [30, 20, 50], 0.25),
    boot = q.boot || '#5a3a2a';
  // idle actions that move the whole body
  let bob = 0,
    crouch = 0;
  if (q.idle === 'hop') bob = -Math.sin(ia * Math.PI) * 2.6;
  if (q.idle === 'bend') crouch = Math.sin(ia * Math.PI);
  const lean = (elder ? 0.13 : 0) + crouch * 0.32;
  c.save();
  c.translate(x, y);
  c.scale(dir * KIT_SCALE, KIT_SCALE);
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  c.fillStyle = 'rgba(30,20,60,.25)';
  ell(c, 0, 0, child ? 5 : 6.6, 1.5);
  c.fill();
  c.translate(0, bob);
  // legs (back then front): trousers, shorts, or hidden under a skirt or a long coat
  const legCol = q.legs === 'shorts' ? skin : pants,
    legColS = q.legs === 'shorts' ? skinS : pantsS;
  for (const [hx, off, dk] of [
    [-1.45, Math.PI, true],
    [1.95, 0, false]
  ]) {
    const a = Math.sin(ph + off) * 0.42 * amt,
      lift = Math.max(0, Math.cos(ph + off)) * 1.3 * amt,
      len = H.leg + 2 - lift - crouch * 1.2;
    c.save();
    c.translate(hx * (Bd.hip / 4.2), hip + br * 0.3 + crouch * 1.2);
    c.rotate(-a + crouch * (dk ? 0.3 : -0.2));
    c.fillStyle = dk ? legColS : legCol;
    c.beginPath();
    c.rect(-1.4, 0, 2.8, len);
    c.fill();
    c.stroke();
    if (q.legs === 'shorts') {
      c.fillStyle = dk ? pantsS : pants;
      c.beginPath();
      c.rect(-1.6, 0, 3.2, len * 0.38);
      c.fill();
      c.stroke();
    } else if (q.legs === 'rolled') {
      c.fillStyle = mixcS(hexc(pants), [255, 240, 220], 0.3);
      c.fillRect(-1.5, len - 2.2, 3, 1);
    }
    c.fillStyle = boot;
    c.beginPath();
    c.moveTo(-1.6, len - 0.3);
    c.lineTo(1.5, len - 0.3);
    c.quadraticCurveTo(3.2, len, 3, len + 1.7);
    c.lineTo(-1.7, len + 1.7);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
  // everything above the hips leans together (an elder's stoop, a bend to pet an animal)
  c.translate(0, hip + crouch * 1.2);
  c.rotate(lean);
  c.translate(0, -hip);
  const shY = sh + br,
    w = Bd.sh,
    hw = Bd.hip;
  // back arm
  kitArm(c, -w + 0.6, shY + 0.4, -sn * 0.26 * amt, q, c1S, skinS, false);
  // long garments first, behind the torso: skirt, long coats
  if (q.cloth === 'skirt') {
    c.fillStyle = q.skirt || c2S;
    c.beginPath();
    c.moveTo(-hw - 0.2, hip + 0.4);
    c.lineTo(hw + 0.2, hip + 0.4);
    c.lineTo(hw + 1.8, -1.6);
    c.quadraticCurveTo(0, -0.6, -hw - 1.6, -1.6);
    c.closePath();
    c.fill();
    c.stroke();
  }
  const hem = q.cloth === 'longcoat' ? -1.4 : q.cloth === 'coat' ? hip + H.leg * 0.55 : hip + 1.2;
  // torso: one shape for every build, the belly bulges for round people
  c.fillStyle = q.cloth === 'coat' || q.cloth === 'longcoat' ? c1 : c1;
  c.beginPath();
  c.moveTo(-hw, hem);
  c.lineTo(-w, shY + 2.2);
  c.quadraticCurveTo(-w + 0.2, shY, -w + 2.4, shY - 0.2);
  c.lineTo(w - 2.2, shY - 0.2);
  c.quadraticCurveTo(w, shY, w + 0.1, shY + 2.4);
  c.quadraticCurveTo(w + Bd.belly * 1.6, (shY + hip) / 2 + 1.5, hw + (hem > hip + 2 ? 0.8 : 0), hem);
  c.closePath();
  c.fill();
  c.stroke();
  kitCloth(c, q, F, shY, hem, w, hw, c1, c1S, c2, c2S);
  // head
  const hy = F.hy + br + (elder ? 0.6 : 0);
  kitHead(c, q, hy, hr, skin, skinS, hair, blink, child, elder);
  // front arm, with the prop
  kitFrontArm(c, w - 0.6, shY + 0.4, sn, amt, ia, q, c1, skin, hip);
  c.restore();
}

// One arm: sleeve in the garment's colour, then the hand. Used for the back arm.
function kitArm(c, ax, ay, rot, q, sleeve, skinS) {
  c.save();
  c.translate(ax, ay);
  c.rotate(rot);
  c.fillStyle = sleeve;
  c.beginPath();
  c.rect(-1.2, -0.3, 2.4, q.sleeve === 'short' ? 2.4 : 5.4);
  c.fill();
  c.stroke();
  c.fillStyle = skinS;
  c.beginPath();
  if (q.sleeve === 'short') c.rect(-1, 2.1, 2, 4.2);
  else c.rect(-1, 5.1, 2, 1.8);
  c.fill();
  c.stroke();
  circ(c, 0, 7.4, 1.1);
  c.fill();
  c.restore();
}

// Details on the torso for each kind of clothes. Shapes differ, not only colours (the owner, 10 December 2026).
function kitCloth(c, q, F, shY, hem, w, hw, c1, c1S, c2, c2S) {
  const L = c.strokeStyle,
    hip = F.hip;
  switch (q.cloth) {
    case 'skirt': {
      // a long apron over a blouse: bib, waist tie and a pocket
      c.fillStyle = c2;
      c.beginPath();
      c.moveTo(-2.6, shY + 3);
      c.lineTo(2.8, shY + 3);
      c.lineTo(3.2, hip + 0.6);
      c.lineTo(hw + 1.2, -2.6);
      c.lineTo(-hw + 0.6, -2.6);
      c.lineTo(-3, hip + 0.6);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = c2S;
      c.fillRect(-hw + 0.4, hip - 0.4, hw * 2 - 0.4, 1.1);
      rr(c, -0.6, hip + 2.4, 3.4, 2.4, 0.6);
      c.fill();
      c.stroke();
      c.strokeStyle = c2S;
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(-2.2, shY + 3);
      c.lineTo(-1.4, shY - 0.4);
      c.moveTo(2.4, shY + 3);
      c.lineTo(1.6, shY - 0.4);
      c.stroke();
      break;
    }
    case 'overalls': {
      // work overalls: bib with a pocket, buttons, and the legs in the same cloth
      c.fillStyle = c2;
      c.beginPath();
      c.moveTo(-3.1, shY + 4);
      c.lineTo(3.1, shY + 4);
      c.lineTo(hw - 0.4, hip + 0.4);
      c.lineTo(hw + 0.2, hem);
      c.lineTo(-hw - 0.2, hem);
      c.lineTo(-hw + 0.4, hip + 0.4);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = c2S;
      c.fillRect(-1.6, shY + 5.2, 3.2, 2.2);
      c.strokeStyle = c2S;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-2.6, shY + 4.2);
      c.lineTo(-3.2, shY + 0.2);
      c.moveTo(2.6, shY + 4.2);
      c.lineTo(2.2, shY + 0.2);
      c.stroke();
      c.fillStyle = '#ffd76a';
      circ(c, -2.6, shY + 4.2, 0.55);
      c.fill();
      circ(c, 2.6, shY + 4.2, 0.55);
      c.fill();
      break;
    }
    case 'coat': {
      // a keeper's coat to the knee: collar, a row of brass buttons, a belt
      c.fillStyle = c2;
      c.beginPath();
      c.moveTo(-2.8, shY - 0.2);
      c.lineTo(0.2, shY + 3.2);
      c.lineTo(3, shY - 0.2);
      c.lineTo(1.6, shY - 1.2);
      c.lineTo(0.2, shY + 1);
      c.lineTo(-1.4, shY - 1.2);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = c1S;
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(0.4, shY + 3.2);
      c.lineTo(0.8, hem - 0.4);
      c.stroke();
      c.fillStyle = '#e8c35a';
      for (let i = 0; i < 4; i++) {
        circ(c, 1.6, shY + 4.4 + i * 2.6, 0.5);
        c.fill();
      }
      c.fillStyle = c1S;
      c.fillRect(-hw + 0.2, hip - 1, hw * 2, 1.3);
      break;
    }
    case 'jumper': {
      // a loose knitted jumper: rolled neck, ribbed hem and cuffs, a knit pattern band
      c.fillStyle = c2;
      rr(c, -2.8, shY - 1, 5.8, 1.9, 0.9);
      c.fill();
      c.stroke();
      c.fillRect(-hw - 0.1, hem - 1.6, hw * 2 + 0.6, 1.4);
      c.strokeStyle = c2;
      c.lineWidth = 0.6;
      c.beginPath();
      for (let i = -3; i <= 3; i += 1.5) {
        c.moveTo(i, shY + 4.2);
        c.lineTo(i + 0.75, shY + 5.2);
        c.lineTo(i + 1.5, shY + 4.2);
      }
      c.stroke();
      break;
    }
    case 'tee': {
      // a T-shirt with a star on it (a child's)
      c.fillStyle = c2;
      const sx = 0.6,
        sy = (shY + hip) / 2;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 0.8 : 1.9,
          a = -Math.PI / 2 + (i * Math.PI) / 5;
        c.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
      }
      c.closePath();
      c.fill();
      break;
    }
    case 'vest': {
      // an open vest with two pockets over a light shirt
      c.fillStyle = c2;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 0.9, shY + 3.4);
        c.lineTo(s * (w - 0.4), shY + 0.2);
        c.lineTo(s * (hw + 0.2), hem);
        c.lineTo(s * 0.9, hem);
        c.closePath();
        c.fill();
        c.stroke();
      }
      c.fillStyle = c2S;
      rr(c, -hw + 0.6, hip - 3.2, 2.4, 2, 0.4);
      c.fill();
      rr(c, hw - 2.8, hip - 3.2, 2.4, 2, 0.4);
      c.fill();
      break;
    }
    case 'longcoat': {
      // a long travelling coat to the ankle, with a scarf hanging down in front
      c.strokeStyle = c1S;
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(0.6, shY + 2);
      c.lineTo(1.4, hem - 0.4);
      c.stroke();
      c.fillStyle = c1S;
      rr(c, 1.8, hip - 2, 2.6, 2.4, 0.5);
      c.fill();
      c.fillStyle = c2;
      c.strokeStyle = L;
      c.lineWidth = 0.5;
      c.beginPath();
      c.moveTo(-2.8, shY - 0.6);
      c.quadraticCurveTo(0, shY + 1.4, 3, shY - 0.6);
      c.lineTo(3.2, shY + 1.4);
      c.lineTo(2.6, shY + 9);
      c.lineTo(0.8, shY + 8.6);
      c.lineTo(1.2, shY + 2);
      c.quadraticCurveTo(-1, shY + 2.2, -2.8, shY + 1.2);
      c.closePath();
      c.fill();
      c.stroke();
      break;
    }
  }
  c.strokeStyle = L;
  c.lineWidth = 0.5;
}

/* ===== body kit: heads and hair ===== */
// Shared rim lighting for residents and the Kettle walker.
function hairWash(c, y, r, base, light) {
  const wash = c.createLinearGradient(-r, y - r, r, y + r * 0.5);
  wash.addColorStop(0, light);
  wash.addColorStop(0.57, base);
  wash.addColorStop(1, mixcS(hexc(base), [40, 22, 50], 0.28));
  return wash;
}
function kitHead(c, q, hy, hr, skin, skinS, hair, blink, child, elder) {
  const L = c.strokeStyle,
    hairL = q.hairL || mixcS(hexc(hair), [255, 255, 255], 0.3),
    s = hr / 4.7;
  // hair behind the head
  switch (q.hairStyle) {
    case 'bunscarf':
      c.fillStyle = hair;
      circ(c, -3.6 * s, hy - 3.4 * s, 2.5 * s);
      c.fill();
      c.stroke();
      break;
    case 'curlypony':
      c.fillStyle = hair;
      for (const [dx, dy, r] of [
        [-4.6, -1.6, 2.2],
        [-6.2, 0.4, 1.9],
        [-6.6, 2.6, 1.7],
        [-5.8, 4.6, 1.5]
      ]) {
        circ(c, dx * s, hy + dy * s, r * s);
        c.fill();
        c.stroke();
      }
      break;
    case 'pigtails':
      c.fillStyle = hair;
      for (const [dx, dy] of [
        [-5.2, 0.8],
        [4.4, 1.6]
      ]) {
        ell(c, dx * s, hy + dy * s, 1.6 * s, 2.6 * s);
        c.fill();
        c.stroke();
      }
      break;
    case 'headwrap':
      c.fillStyle = q.wrap;
      ell(c, -1 * s, hy - 4.6 * s, 5.6 * s, 4.4 * s);
      c.fill();
      c.stroke();
      break;
  }
  // face
  c.fillStyle = skin;
  circ(c, 0.4, hy, hr);
  c.fill();
  c.stroke();
  c.save();
  circ(c, 0.4, hy, hr);
  c.clip();
  c.fillStyle = 'rgba(200,120,90,.28)';
  circ(c, -1.4, hy + 2.4 * s, 4.2 * s);
  c.fill();
  c.restore();
  // hair on top of the head
  c.fillStyle = hairWash(c, hy, hr, hair, hairL);
  switch (q.hairStyle) {
    case 'elderwhite':
      // a white fringe around a bald crown
      c.beginPath();
      c.moveTo(-4.4, hy + 1.4);
      c.quadraticCurveTo(-5.2, hy - 2.6, -2.6, hy - 3.6);
      c.lineTo(-1.4, hy - 1.6);
      c.quadraticCurveTo(-2.6, hy, -2.4, hy + 2.6);
      c.closePath();
      c.fill();
      c.stroke();
      break;
    case 'headwrap':
      break;
    default: {
      // a short cap of hair, with a fringe; children's a little rounder
      c.beginPath();
      c.moveTo(-4.4 * s, hy + 2.6 * s);
      c.quadraticCurveTo(-5.8 * s, hy - 2.4 * s, -2.4 * s, hy - 4.8 * s);
      c.quadraticCurveTo(1.6 * s, hy - 6.4 * s, 4.4 * s, hy - 3.2 * s);
      c.quadraticCurveTo(5.6 * s, hy - 1.6 * s, 5 * s, hy - 0.6 * s);
      c.lineTo(3.4 * s, hy - 1.2 * s);
      c.lineTo(2 * s, hy - 2.2 * s);
      c.quadraticCurveTo(-0.6 * s, hy - 1.6 * s, -1 * s, hy + 0.2 * s);
      c.quadraticCurveTo(-2.2 * s, hy + 1.4 * s, -2.2 * s, hy + 3.4 * s);
      c.quadraticCurveTo(-3.6 * s, hy + 3.6 * s, -4.4 * s, hy + 2.6 * s);
      c.closePath();
      c.fill();
      c.stroke();
      if (q.hairStyle === 'curlypony') {
        c.fillStyle = hairL;
        for (const [dx, dy] of [
          [-2.6, -4],
          [0.4, -5],
          [3, -3.8]
        ]) {
          circ(c, dx * s, hy + dy * s, 1.3 * s);
          c.fill();
        }
      }
    }
  }
  // ear
  c.fillStyle = skin;
  ell(c, -1.3, hy + 0.6, 1, 1.3);
  c.fill();
  c.stroke();
  // eyes, brows, cheeks, nose, mouth (a child's eye sits a little lower and rounder)
  const ey = hy + (child ? 0.7 : 0.3);
  if (blink) {
    c.strokeStyle = '#2e2640';
    c.lineWidth = 0.55;
    c.beginPath();
    c.moveTo(1.9, ey + 0.1);
    c.quadraticCurveTo(2.6, ey + 0.6, 3.3, ey + 0.1);
    c.stroke();
  } else {
    c.fillStyle = '#2e2640';
    ell(c, 2.7, ey, child ? 0.94 : 0.82, child ? 1.26 : 1.14);
    c.fill();
    c.fillStyle = '#fff';
    circ(c, 2.95, ey - 0.4, 0.39);
    c.fill();
  }
  c.strokeStyle = q.brow || hair;
  c.lineWidth = elder ? 0.75 : 0.5;
  c.beginPath();
  c.moveTo(1.8, ey - 1.7);
  c.quadraticCurveTo(2.7, ey - 2.2, 3.6, ey - 1.7);
  c.stroke();
  c.fillStyle = 'rgba(240,110,110,.5)';
  ell(c, 2.6, hy + 2, 1.2, 0.65);
  c.fill();
  c.strokeStyle = skinS;
  c.lineWidth = 0.45;
  c.beginPath();
  c.moveTo(4.9, hy + 0.4);
  c.quadraticCurveTo(5.4, hy + 1, 4.8, hy + 1.4);
  c.stroke();
  if (elder) {
    // smile lines
    c.beginPath();
    c.moveTo(3.9, hy - 0.6);
    c.lineTo(4.5, hy - 0.2);
    c.stroke();
  }
  c.strokeStyle = '#8a4a3a';
  c.beginPath();
  c.moveTo(2.9, hy + 2.7);
  c.quadraticCurveTo(3.4, hy + 3.1, 3.9, hy + 2.6);
  c.stroke();
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  // beards
  if (q.beard) {
    const big = q.hairStyle === 'elderwhite';
    c.fillStyle = q.beard;
    c.beginPath();
    c.moveTo(-0.6, hy + 1);
    c.quadraticCurveTo(-0.6, hy + (big ? 7.6 : 5.6), 2.4, hy + (big ? 7.8 : 5.4));
    c.quadraticCurveTo(5.4, hy + (big ? 7 : 5), 5, hy + 1.6);
    c.quadraticCurveTo(3.4, hy + 2.2, 3.4, hy + 3.4);
    c.quadraticCurveTo(2.2, hy + 2.4, 1.2, hy + 2.6);
    c.quadraticCurveTo(0.4, hy + 1.6, -0.6, hy + 1);
    c.closePath();
    c.fill();
    c.stroke();
    if (big) {
      // a moustache over the smile
      ell(c, 3.6, hy + 2.3, 1.8, 0.8);
      c.fill();
      c.stroke();
    }
  }
  // headwear and hair in front
  switch (q.hairStyle) {
    case 'bunscarf':
      // a kerchief tied over the hair, knot at the back
      c.fillStyle = q.hat;
      c.beginPath();
      c.moveTo(-4.6, hy - 0.4);
      c.quadraticCurveTo(-4.4, hy - 5.6, 0.6, hy - 5.4);
      c.quadraticCurveTo(4.6, hy - 5.2, 4.8, hy - 2.4);
      c.quadraticCurveTo(0.6, hy - 3.4, -4.6, hy - 0.4);
      c.closePath();
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(-4.2, hy - 1.6);
      c.lineTo(-6.6, hy - 0.6);
      c.lineTo(-5.4, hy + 0.6);
      c.closePath();
      c.fill();
      c.stroke();
      break;
    case 'capbeard':
    case 'pigtails': {
      // a peaked cap: a fisher's cap, or a small one on a child
      const k = q.hairStyle === 'pigtails' ? 0.9 : 1;
      c.fillStyle = q.hat;
      c.beginPath();
      c.moveTo(-4.4 * k, hy - 1.4 * k);
      c.quadraticCurveTo(-4 * k, hy - 6.8 * k, 0.6, hy - 6.6 * k);
      c.quadraticCurveTo(4.8 * k, hy - 6.4 * k, 5 * k, hy - 2 * k);
      c.closePath();
      c.fill();
      c.stroke();
      rr(c, 2 * k, hy - 2.6 * k, 5.4 * k, 1.3, 0.6);
      c.fill();
      c.stroke();
      break;
    }
    case 'shortgoggles':
      // diving goggles pushed up on the forehead
      c.fillStyle = '#4a4060';
      c.fillRect(-4.2, hy - 3.6, 8.8, 1.1);
      c.fillStyle = q.hat;
      for (const gx of [1.4, 3.9]) {
        circ(c, gx, hy - 3.2, 1.35);
        c.fill();
        c.stroke();
      }
      c.fillStyle = 'rgba(255,255,255,.7)';
      circ(c, 1.1, hy - 3.6, 0.4);
      c.fill();
      break;
    case 'headwrap':
      // the wrap's front folds and a band of pattern
      c.fillStyle = q.wrap;
      c.beginPath();
      c.moveTo(-4.4, hy - 0.6);
      c.quadraticCurveTo(-5, hy - 8.6, 1.2, hy - 8.4);
      c.quadraticCurveTo(5.6, hy - 7.6, 5, hy - 2);
      c.quadraticCurveTo(0.8, hy - 3.2, -4.4, hy - 0.6);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = q.wrapP;
      for (const [dx, dy] of [
        [-2.6, -4.4],
        [0, -5.4],
        [2.6, -5],
        [-0.8, -7.4],
        [2, -7.4]
      ]) {
        circ(c, dx, hy + dy, 0.55);
        c.fill();
      }
      c.strokeStyle = q.wrapP;
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(-4.2, hy - 1.6);
      c.quadraticCurveTo(0.6, hy - 4.2, 4.8, hy - 3);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = L;
      break;
  }
}

/* ===== body kit: the front arm and props ===== */
function kitFrontArm(c, ax, ay, sn, amt, ia, q, sleeve, skin, hip) {
  // the arm's angle at rest and during the idle action (radians, 0 = hanging down)
  let rot = sn * 0.3 * amt,
    fore = sn * 0.12 * amt;
  const p = Math.sin(ia * Math.PI);
  switch (q.prop) {
    case 'pot':
      rot = 0.5 + p * 0.5;
      fore = -1.1 - p * 0.3;
      break;
    case 'hammer':
      rot = 0.25 - p * 0.9;
      fore = -0.6 + p * 0.5;
      break;
    case 'lantern':
      rot = 0.75 - p * 0.15;
      fore = -0.9 - p * 0.25;
      break;
    case 'tin':
      rot = 0.6 + p * 0.5;
      fore = -0.8;
      break;
    case 'kite':
      rot = 1.6 + p * 0.3;
      fore = 0.5;
      break;
    case 'net':
      rot = -0.4 + p * 1.6;
      fore = -0.5 - p * 0.4;
      break;
    case 'rod':
      rot = 1.15;
      fore = -0.35;
      break;
    case 'ledger':
      rot = 0.9;
      fore = -1.3 + p * 0.25;
      break;
  }
  if (amt > 0.01 && q.prop !== 'kite' && q.prop !== 'lantern') rot = rot * 0.4 + sn * 0.3 * amt;
  c.save();
  c.translate(ax, ay);
  c.rotate(-rot);
  c.fillStyle = sleeve;
  c.beginPath();
  c.rect(-1.25, -0.2, 2.5, q.sleeve === 'short' ? 2.4 : 4.4);
  c.fill();
  c.stroke();
  c.translate(0, q.sleeve === 'short' ? 2.2 : 4);
  c.rotate(-fore);
  c.fillStyle = q.sleeve === 'short' ? skin : sleeve;
  c.beginPath();
  c.rect(-1, 0, 2, 3.4);
  c.fill();
  c.stroke();
  c.fillStyle = skin;
  circ(c, 0, 4.1, 1.15);
  c.fill();
  c.stroke();
  c.translate(0, 4.2);
  // undo the arm's turn so props hang straight
  c.rotate(rot + fore);
  kitProp(c, q, p, ia);
  c.restore();
  // the lantern staff reaches the ground, the kite flies above (drawn in body space)
  if (q.prop === 'kite') kitKite(c, ax, ay, ia);
}

function kitProp(c, q, p) {
  switch (q.prop) {
    case 'pot': {
      // an enamel coffee pot, tilting to pour during the idle action
      c.rotate(p * 0.7);
      // handle, belly, lid and knob, spout
      c.strokeStyle = '#4a3a50';
      c.lineWidth = 0.7;
      c.beginPath();
      c.arc(-2.6, 2.2, 1.5, Math.PI * 0.5, Math.PI * 1.5);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = 'rgba(46,34,70,.85)';
      c.fillStyle = '#d9564a';
      c.beginPath();
      c.moveTo(-1.6, 0);
      c.lineTo(1.6, 0);
      c.quadraticCurveTo(3, 2.6, 2.4, 4.8);
      c.lineTo(-2.4, 4.8);
      c.quadraticCurveTo(-3, 2.6, -1.6, 0);
      c.closePath();
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(2, 1.6);
      c.lineTo(4.6, -0.4);
      c.lineTo(4.8, 0.4);
      c.lineTo(2.4, 3);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#f3e3c6';
      rr(c, -1.8, -0.8, 3.6, 1.1, 0.4);
      c.fill();
      c.stroke();
      circ(c, 0, -1.3, 0.6);
      c.fill();
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,.55)';
      c.fillRect(-1.6, 1.4, 0.6, 2.2);
      break;
    }
    case 'hammer':
      c.fillStyle = '#8a5a3a';
      c.fillRect(-0.5, -1.6, 1, 7);
      c.strokeRect(-0.5, -1.6, 1, 7);
      c.fillStyle = '#7a8090';
      rr(c, -2.4, 4.6, 4.8, 2, 0.4);
      c.fill();
      c.stroke();
      break;
    case 'lantern': {
      // a keeper's staff to the ground with a lantern on a hook at the top
      c.strokeStyle = '#6a4a32';
      c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(0, -6);
      c.lineTo(0.5, q.staff || 11);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = 'rgba(46,34,70,.85)';
      c.beginPath();
      c.moveTo(0, -6);
      c.quadraticCurveTo(2.4, -6.6, 2.6, -4.6);
      c.stroke();
      c.fillStyle = '#c99a3a';
      rr(c, 1.2, -4.6, 2.8, 4, 0.6);
      c.fill();
      c.stroke();
      c.fillStyle = 'rgba(255,220,130,.95)';
      c.fillRect(1.8, -3.8, 1.6, 2.4);
      break;
    }
    case 'tin':
      c.fillStyle = '#e07a8a';
      rr(c, -2, -0.4, 4, 3, 0.8);
      c.fill();
      c.stroke();
      c.fillStyle = '#f7d36a';
      c.fillRect(-2, 0.6, 4, 0.7);
      break;
    case 'net':
      // a hand net on a pole, its hoop over the shoulder
      c.strokeStyle = '#a07a4a';
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(0, 1);
      c.lineTo(-5, -12);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = 'rgba(46,34,70,.85)';
      c.fillStyle = 'rgba(240,240,230,.55)';
      ell(c, -6, -15, 2.6, 3.4);
      c.fill();
      c.stroke();
      c.strokeStyle = 'rgba(46,34,70,.35)';
      c.beginPath();
      c.moveTo(-8, -15);
      c.lineTo(-4, -15);
      c.moveTo(-6, -18);
      c.lineTo(-6, -12);
      c.stroke();
      c.strokeStyle = 'rgba(46,34,70,.85)';
      break;
    case 'ledger':
      // an open ledger; the coins she counts glint during the idle action
      c.fillStyle = '#7a4a2e';
      rr(c, -3.6, -2.2, 7.2, 4.4, 0.6);
      c.fill();
      c.stroke();
      c.fillStyle = '#f6ecd4';
      c.fillRect(-3.1, -1.8, 3, 3.6);
      c.fillRect(0.1, -1.8, 3, 3.6);
      c.fillStyle = 'rgba(90,70,60,.6)';
      for (let i = 0; i < 3; i++) c.fillRect(-2.6, -1.1 + i * 1.1, 2, 0.35);
      c.fillStyle = '#f2c94c';
      circ(c, 1.6, -0.2 - p * 0.8, 0.8);
      c.fill();
      break;
    case 'rod':
      // a fishing rod held out over the water, its line hanging straight down
      c.strokeStyle = '#7a5236';
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(-1, 1.5);
      c.lineTo(10, -9);
      c.stroke();
      c.strokeStyle = 'rgba(240,236,250,.7)';
      c.lineWidth = 0.35;
      c.beginPath();
      c.moveTo(10, -9);
      c.lineTo(10, 20);
      c.stroke();
      c.strokeStyle = 'rgba(46,34,70,.85)';
      c.lineWidth = 0.5;
      break;
  }
}

function kitKite(c, ax, ay, ia) {
  // a diamond kite on a string above and behind the child, tugging a little during the hop
  const kx = -9,
    ky = ay - 20 - Math.sin(ia * Math.PI) * 1.5;
  c.strokeStyle = 'rgba(80,60,80,.6)';
  c.lineWidth = 0.35;
  c.beginPath();
  c.moveTo(ax + 3.8, ay - 3.2);
  c.quadraticCurveTo(ax - 2, ky + 10, kx, ky + 4);
  c.stroke();
  c.strokeStyle = 'rgba(46,34,70,.85)';
  c.lineWidth = 0.5;
  c.fillStyle = '#ff8a6a';
  c.beginPath();
  c.moveTo(kx, ky - 4);
  c.lineTo(kx + 3, ky);
  c.lineTo(kx, ky + 4);
  c.lineTo(kx - 3, ky);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = '#ffd06a';
  c.beginPath();
  c.moveTo(kx, ky - 4);
  c.lineTo(kx + 3, ky);
  c.lineTo(kx, ky);
  c.closePath();
  c.fill();
  c.strokeStyle = '#ff8a6a';
  c.beginPath();
  c.moveTo(kx, ky + 4);
  c.quadraticCurveTo(kx + 2, ky + 6, kx - 0.5, ky + 8);
  c.stroke();
  c.strokeStyle = 'rgba(46,34,70,.85)';
}

/* ===== body kit: caching and idle timing ===== */
// A standing person is a cached picture per person, direction, breath step and idle frame, so a crowd
// costs one image copy each. Every 8 to 14 seconds (fixed per person) they play their idle action once.
const KIT_IDLE_LEN = 1.1,
  KIT_IDLE_FRAMES = 6;
function kitIdle(q) {
  if (!q.idle) return 0;
  const period = 8 + ((q.ph * 7) % 6),
    t = (T + q.ph * 3.7) % period;
  if (t >= KIT_IDLE_LEN) return 0;
  // Reduce motion: a shorter, smaller action
  const f = Math.min(KIT_IDLE_FRAMES - 1, Math.floor((t / KIT_IDLE_LEN) * KIT_IDLE_FRAMES)) + 1;
  return (f / KIT_IDLE_FRAMES) * MO(1, 0.45);
}
// A friend fishing holds a rod instead of their own prop (Pell at the beacon at dusk).
const KIT_ROD = new WeakMap();
function kitRodLook(q) {
  if (!KIT_ROD.has(q)) KIT_ROD.set(q, Object.assign({}, q, { id: q.id + 'R', prop: 'rod', idle: null }));
  return KIT_ROD.get(q);
}
function drawKitPerson(c, x, y, dir, walk, amt, q, th, blink, rod) {
  if (rod) q = kitRodLook(q);
  if (amt >= 0.01) return personKit(c, x, y, dir, walk, amt, q, th, blink, 0);
  const ia = kitIdle(q),
    n = 8,
    qi = ia ? 0 : ((Math.round((th / TAU) * n) % n) + n) % n,
    fr = ia ? Math.round(ia * KIT_IDLE_FRAMES) : 0,
    bx = q.prop === 'kite' ? 26 : q.prop === 'rod' ? 26 : 16,
    by = q.prop === 'kite' ? 66 : 48;
  cached(
    c,
    'pk' + q.id + (dir > 0 ? 'r' : 'l') + qi + 'i' + fr + (blink ? 'b' : ''),
    0,
    x - bx,
    y - by,
    bx * 2,
    by + 4,
    c => personKit(c, x, y, dir, 0, 0, q, ia ? 0 : (qi / n) * TAU, blink, ia),
    PSC,
    420
  );
}
