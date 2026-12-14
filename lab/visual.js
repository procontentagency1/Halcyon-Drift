'use strict';
// A rendering fixture only. No load(), start(), update(), HUD or save initialization.
(() => {
  document.title = 'Lantern Harbor · Visual Lab';
  $('#game').inert = true;
  const style = document.createElement('style');
  style.textContent = `
  #game>*:not(canvas){display:none!important}
  #lab{position:fixed;inset:0;z-index:10;color:#fff5df;pointer-events:none;font:14px system-ui}
  #lab nav,#lab section{pointer-events:auto;position:absolute;left:max(10px,env(safe-area-inset-left));background:#102f42eb;border:1px solid #fff4;border-radius:17px;padding:5px;box-shadow:0 4px 15px #0e21383d}
  #lab nav{bottom:max(10px,env(safe-area-inset-bottom));display:flex;max-width:94vw;overflow:auto}
  #lab button,#lab a{font:600 14px system-ui;color:inherit;white-space:nowrap;text-decoration:none;padding:11px 13px;min-height:44px;cursor:pointer;border:0;background:none;border-radius:12px}
  #lab button[aria-pressed=true],#lab button:hover{background:#ffdb9e;color:#142637}
  #lab section{top:10px;max-height:calc(100% - 90px);overflow:auto;padding:15px;width:min(288px,90vw)}
  #lab nav,#lab section{touch-action:pan-x pan-y} #lab input{touch-action:auto}
  #lab label{display:block;margin:9px 0}#lab input{vertical-align:middle;max-width:100%}
  #lab input[type=range]{width:100%} #lab output{position:absolute;right:10px;top:10px;background:#102f42dd;padding:10px;border-radius:12px}
  #study{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#102f42}
  #frameGuide{position:absolute;left:27%;width:33%;top:27%;height:43%;border:2px dashed ivory;box-shadow:0 0 0 1px #2226}
  #frameGuide:after{content:"";position:fixed;top:70%;left:0;right:0;border-bottom:1px solid ivory}
  #lab.clean>*:not(#study){display:none}#lab.clean{pointer-events:auto;cursor:pointer}
  `;
  document.head.append(style);
  const lab = document.createElement('div');
  lab.id = 'lab';
  lab.innerHTML = `<img id="study" hidden alt="Daylight concept illustration"><div id="frameGuide" hidden></div>
  <output hidden></output>
  <section hidden><b>Lantern Harbor</b>
  <label>Boat style <select id="canopy"><option value="coral">Coral stripes</option><option value="sage">Sage stripes</option><option value="p2">Previous P2</option></select></label>
  <label><input type="checkbox" id="seaGlass"> Sea-green cabin door</label>
  <label>Greenhouse <select id="beds"><option value="crop">Spring harvest</option><option value="empty">Empty</option><option value="dead">Wilted</option></select></label>
  <label>Kettle <select id="boatStage"><option value="restored">Restored</option><option value="repair">Under repair</option><option value="expanded">Expanded</option></select></label>
  <label><input type="checkbox" id="closeBoat"> Closer view · landscape</label>
  <label><input type="checkbox" id="bayGuide"> Floors, doors &amp; character height</label>
  <label>Camera travel <input type="range" min="-360" max="360" value="0" id="travel"></label>
  <button id="center">Recenter</button>
  <label><input type="checkbox" id="guides"> 16:9 composition guides</label>
  <label><input type="checkbox" id="vessel" checked> Kettle</label>
  <label><input type="checkbox" id="quay" checked> Harbor & near scenery</label>
  <div id="farLayers"></div>
  <label><input type="checkbox" id="stats"> Performance</label>
  <label>Reference · concept study or local file<input id="localArt" type="file" accept="image/*"></label>
  <small>Clean view · tap anywhere to return</small></section>
  <nav><button data-view="latest" aria-pressed="true">Latest</button><button id="scenery">Scenery</button><button id="nightView">Night</button><button data-view="original" title="Previous preview">Original</button><button data-view="reference">Reference</button><button id="inspect">Layers</button><button id="clean">Clean</button><a href="./">Play ↗</a></nav>`;
  document.body.append(lab);
  const panel = lab.querySelector('section'),
    meter = lab.querySelector('output'),
    concept = $('#study');
  const state = { original: false };
  window.harborStudy = state;
  $('#canopy').onchange = e => {
    state.canopy = e.target.value;
    $('#seaGlass').disabled = state.canopy === 'p2';
  };
  $('#seaGlass').onchange = e => (state.seaGlass = e.target.checked);
  for (const [key, label] of Object.entries({
    sky: 'Painted sky & cumulus',
    clouds: 'Low clouds',
    ridges: 'Distant ridges',
    town: 'Wooded slopes & town'
  })) {
    const row = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = true;
    input.id = key;
    input.onchange = () => (state[key] = input.checked);
    row.append(input, ' ' + label);
    $('#farLayers').append(row);
  }
  let local,
    count = 0,
    start = 0,
    lastTime = 0;
  function choose(view) {
    for (const b of lab.querySelectorAll('[data-view]'))
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
    state.original = view === 'original';
    $('#farLayers').hidden = view !== 'latest' || S.time !== 750;
    concept.hidden = view !== 'reference';
    if (!concept.hidden && !concept.src) concept.src = 'lab/noon.webp';
    meter.hidden = !concept.hidden || !$('#stats').checked;
    panel.hidden = true;
    count = start = 0;
  }
  for (const b of lab.querySelectorAll('[data-view]')) b.onclick = () => choose(b.dataset.view);
  const scenery = hidden => {
    $('#vessel').checked = $('#quay').checked = !hidden;
    $('#scenery').textContent = hidden ? 'Full scene' : 'Scenery';
  };
  $('#scenery').onclick = () => {
    scenery($('#vessel').checked || $('#quay').checked);
    choose(state.original ? 'original' : 'latest');
  };
  for (const id of ['vessel', 'quay'])
    $('#' + id).onchange = () =>
      ($('#scenery').textContent = $('#vessel').checked || $('#quay').checked ? 'Scenery' : 'Full scene');
  if (new URLSearchParams(location.search).has('scenery')) scenery(true);
  $('#inspect').onclick = () => {
    panel.hidden = !panel.hidden;
  };
  $('#clean').onclick = e => {
    e.stopPropagation();
    lab.classList.add('clean');
  };
  lab.onclick = () => lab.classList.remove('clean');
  $('#guides').onchange = e => ($('#frameGuide').hidden = !e.target.checked);
  $('#center').onclick = () => ($('#travel').value = 0);
  $('#stats').onchange = e => (meter.hidden = !concept.hidden || !e.target.checked);
  $('#localArt').onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    if (local) URL.revokeObjectURL(local);
    concept.src = local = URL.createObjectURL(file);
    choose('reference');
  };
  Object.assign(S, { intro: 1, tutDone: 1, time: 750, wx: 'clear', boatX: DOCKS[0].x, deb: [] });
  Object.assign(S.leg, { tarp: 1, clutter: [], met: 1, planted: 1, watered: 1 });
  Object.assign(S.leg.rest, { upper: 1, engine: 1, hull: 1, mast: 1 });
  S.pip.fed = S.day;
  // The lab never reads a voyage. Exercise the same six plots and growth stages.
  function showBeds() {
    const st = $('#beds').value;
    S.gd.pots = ['radish', 'moonbean', 'cauli', 'lettuce', 'misttulip', 'seapea'].map((crop, i) =>
      st === 'crop' ? { st, crop, age: CROPS[crop].days - (i === 1 ? 1 : 0), wat: 1 } : { st }
    );
    S.gd.ver++;
  }
  $('#beds').onchange = showBeds;
  showBeds();
  function changeLight(night) {
    S.time = night ? 1320 : 750;
    $('#nightView').textContent = night ? 'Noon' : 'Night';
    FX.birds.length = FX.shoot.length = 0;
    FX.st = night ? 1.4 : 5;
    FX.bt = 0.15;
    $('#farLayers').hidden = night || state.original;
  }
  changeLight(new URLSearchParams(location.search).has('night'));
  $('#nightView').onclick = () => {
    if (!concept.hidden) choose('latest');
    changeLight(S.time === 750);
  };
  $('#boatStage').onchange = e => {
    const expanded = e.target.value === 'expanded',
      repaired = e.target.value !== 'repair';
    S.kettle = newKettle();
    Object.assign(S.leg.rest, {
      upper: +repaired,
      engine: +repaired,
      hull: +repaired,
      mast: +repaired,
      pump: +expanded,
      secondBay: +expanded,
      thirdBay: +expanded,
      firstEnd: +expanded,
      otherEnd: +expanded
    });
    if (expanded) Object.assign(S.kettle, { bow: 1, stern: 1, rooms: [4, 1, 2, 6, 0, 5, 8, 7, 10] });
    kettle.sync();
    scenery(false);
    choose('latest');
  };
  resize();
  genWorld();
  genPickups();
  const boat = drawBoat,
    harbor = drawHarbor;
  // Draw in the same local transform as the hull, including bob and lab magnification.
  const normalBand = nearBand;
  // Magnifying around the waterline can lift the stack above the game's
  // usual near-layer crop. Include that headroom in every lab pass.
  nearBand = (scale, height) => {
    const band = normalBand(scale, height);
    if ($('#closeBoat').checked) band[0] = 0;
    return band;
  };
  const sea = kettle.sea;
  kettle.sea = (c, P) => {
    sea(c, P);
    if (!$('#bayGuide').checked) return;
    const { slots, feet } = kettle.view();
    c.save();
    c.lineWidth = 1;
    for (const { x, y, f, type } of slots) {
      if (f < 0 || type == null) continue;
      c.strokeStyle = '#58ffda';
      c.strokeRect(x - 48, y - 84, 96, 84);
      c.strokeStyle = '#fff78b';
      c.strokeRect(x + 13, y - 48, 24, 47);
    }
    c.strokeStyle = '#ffffff';
    c.strokeRect(feet.x - 9, feet.y - 54, 18, 54);
    c.restore();
  };
  drawBoat = (...args) => {
    if ($('#vessel').checked) {
      const c = args[0],
        x = S.boatX - camX;
      c.save();
      c.translate(x, WL);
      const fixed = S.kettle.bow || innerWidth < innerHeight;
      let factor = fixed ? 1 : 1.14;
      if (!fixed && $('#closeBoat').checked) {
        const { left, right, z } = kettle.view();
        // Leave headroom for the chimney on short phones.
        factor = Math.max(
          factor,
          Math.min((innerWidth * 0.44) / ((right - left) * z), (innerHeight * 0.65) / (240 * z))
        );
      }
      state.framing = factor;
      c.scale(factor, factor);
      c.translate(-x, -WL);
      boat(...args);
      c.restore();
    }
  };
  drawHarbor = (...args) => {
    if ($('#quay').checked) harbor(...args);
  };
  drawSaying =
    drawRaft =
    drawRingLandmarks =
    drawBuoys =
    drawYearSources =
    drawGulls =
    drawOndo =
    drawHot =
    drawGatherUI =
    drawPickups =
    drawFore =
    drawPenny =
      () => {};
  const islands = drawIslands,
    features = drawFeatures;
  drawIslands = (...args) => {
    if ($('#quay').checked) islands(...args);
  };
  drawFeatures = (...args) => {
    if ($('#quay').checked) features(...args);
  };
  function paint(now) {
    const dt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;
    if (concept.hidden) {
      T += dt;
      updateSkyLife(dt, palette(S.time), true);
      S.boatX = DOCKS[0].x + Number($('#travel').value);
      camX = S.boatX - VW * (innerWidth >= innerHeight ? 0.435 : 0.5);
      fx = S.boatX - camX - 28;
      fy = WL - 76;
      kettle.track(dt, true);
      render();
      if (!start) start = now;
      else if (++count && now - start >= 1000) {
        const ms = (now - start) / count;
        meter.textContent = Math.round(1000 / ms) + ' FPS · ' + ms.toFixed(1) + ' ms · ' + cv.width + ' × ' + cv.height;
        start = now;
        count = 0;
      }
    }
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
})();
