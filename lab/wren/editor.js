'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const names = {
    books: 'Rak buku',
    ledge: 'Ambalan',
    bed: 'Ranjang',
    curtain: 'Tirai',
    pendant: 'Lampu',
    plant: 'Tanaman'
  };
  const ids = Object.keys(names);
  const fresh = () => ({ x: 0, y: 0, scale: 100, hidden: false });
  state.layout = Object.fromEntries(ids.map(k => [k, fresh()]));
  state.style = { wall: '#eed7ad', beam: '#376f6e', wood: '#98653c', line: 100, texture: 100, spill: 100 };
  const history = [],
    future = [];
  let active = 'bed',
    drag,
    previous,
    queued = false;
  const snapshot = () =>
    JSON.stringify({
      version: 1,
      layout: state.layout,
      time: state.time,
      lamp: state.lamp,
      shelf: state.shelf,
      style: state.style
    });
  function use(raw) {
    const { layout, time, lamp, shelf, style } = JSON.parse(raw);
    Object.assign(state, { layout, time, lamp, shelf, style });
  }
  function commit(old) {
    if (old !== snapshot()) {
      history.push(old);
      if (history.length > 60) history.shift();
      future.length = 0;
      $('message').textContent = 'Perubahan belum disimpan.';
    }
    refresh();
  }
  function change(fn) {
    const old = snapshot();
    fn();
    commit(old);
  }
  function step(from, to) {
    if (!from.length || drag) return;
    to.push(snapshot());
    use(from.pop());
    $('message').textContent = 'Periksa desain sebelum menyimpan.';
    refresh();
  }
  // After dragging on touch screens Chromium may suppress the very next click.
  function bindHistory(button, from, to) {
    let lastTouch = -Infinity;
    button.onpointerup = e => {
      if (
        e.pointerType !== 'touch' ||
        !e.isPrimary ||
        !button.contains(document.elementFromPoint(e.clientX, e.clientY))
      )
        return;
      lastTouch = e.timeStamp;
      step(from, to);
    };
    button.onclick = e => {
      if (e.detail && e.pointerType !== 'mouse' && e.timeStamp - lastTouch < 500) return;
      step(from, to);
    };
  }
  bindHistory($('undo'), history, future);
  bindHistory($('redo'), future, history);
  function bounds(id) {
    const [x, y, w, h] = wrenBounds[id],
      a = state.layout[id];
    return [x + w / 2 + a.x, y + h / 2 + a.y, (w * a.scale) / 200, (h * a.scale) / 200];
  }
  // Keep the centre reachable, including when the reveal clips the object.
  function limits(id) {
    const [x, y, w, h] = wrenBounds[id],
      cx = x + w / 2,
      cy = y + h / 2;
    const [left, top, right, bottom] =
      id === 'plant' ? [120, 290, 515, 320] : [114, id === 'pendant' ? 147 : 104, 526, 318];
    return {
      x: [Math.ceil(left - cx), Math.floor(right - cx)],
      y: [Math.ceil(top - cy), Math.floor(bottom - cy)],
      scale: [50, 145]
    };
  }
  function set(field, value) {
    const [lo, hi] = limits(active)[field];
    state.layout[active][field] = Math.max(lo, Math.min(hi, Math.round(value)));
  }
  const layerBtns = {};
  for (const id of ids.slice().reverse()) {
    const b = document.createElement('button');
    b.onclick = () => {
      active = id;
      refresh();
    };
    $('layers').append(b);
    layerBtns[id] = b;
  }
  const sliders = {};
  for (const [field, name] of Object.entries({ x: 'Geser X', y: 'Geser Y', scale: 'Ukuran' })) {
    const label = document.createElement('label'),
      input = document.createElement('input');
    input.type = 'range';
    input.id = field;
    input.oninput = () => {
      previous ??= snapshot();
      set(field, +input.value);
      refresh();
    };
    input.onchange = () => {
      if (previous) commit(previous);
      previous = null;
    };
    label.append(name, input, document.createElement('output'));
    $('sliders').append(label);
    sliders[field] = input;
  }
  function refresh() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      compose($('scene'), false);
      const mini = $('helm'),
        width = 64 * Number($('zoom').value);
      mini.style.width = width + 'px';
      mini.width = Math.round(width * devicePixelRatio);
      mini.height = Math.round(width * 0.625 * devicePixelRatio);
      compose(mini, true);
      const item = state.layout[active];
      const [x, y, w, h] = bounds(active);
      const outline = $('outline');
      outline.hidden = item.hidden;
      const right = Math.min(x + w, 626),
        bottom = Math.min(y + h, 381);
      Object.assign(outline.style, {
        left: Math.max(0, x - w) / 6.4 + '%',
        top: Math.max(0, y - h) / 4 + '%',
        right: (640 - right) / 6.4 + '%',
        bottom: (400 - bottom) / 4 + '%'
      });
      for (const id of ids) {
        layerBtns[id].textContent =
          (state.layout[id].hidden ? '○ ' : '') + (id === 'bed' && state.shelf ? 'Lemari' : names[id]);
        layerBtns[id].setAttribute('aria-pressed', id === active);
      }
      for (const [key, input] of Object.entries(sliders)) {
        const [lo, hi] = limits(active)[key];
        input.min = lo;
        input.max = hi;
        input.value = item[key];
        input.disabled = item.hidden;
        input.nextElementSibling.textContent = item[key] + (key === 'scale' ? '%' : '');
      }
      $('undo').disabled = !history.length;
      $('redo').disabled = !future.length;
      $('visible').textContent = item.hidden ? 'Tampilkan' : 'Sembunyikan';
      $('bulb').textContent = state.lamp ? 'Matikan lampu' : 'Nyalakan lampu';
      $('bulb').disabled = state.layout.pendant.hidden;
      $('swap').textContent = state.shelf ? 'Pasang kasur' : 'Pasang lemari';
      Array.from($('times').children).forEach((b, i) => b.setAttribute('aria-pressed', i === state.time));
    });
  }
  $('visible').onclick = () => change(() => (state.layout[active].hidden = !state.layout[active].hidden));
  $('restore').onclick = () => change(() => (state.layout[active] = fresh()));
  $('bulb').onclick = () => change(() => (state.lamp = !state.lamp));
  $('swap').onclick = () =>
    change(() => {
      state.shelf = !state.shelf;
      active = 'bed';
      state.layout.bed.hidden = false;
    });
  Array.from($('times').children).forEach((b, i) => (b.onclick = () => change(() => (state.time = i))));
  $('zoom').onchange = refresh;
  const stage = $('stage');
  function point(e) {
    const box = stage.getBoundingClientRect();
    return [((e.clientX - box.left) * 640) / box.width, ((e.clientY - box.top) * 400) / box.height];
  }
  stage.onpointerdown = e => {
    if (drag || e.button !== 0 || !e.isPrimary) return;
    const [x, y] = point(e),
      resize = e.target === $('handle');
    if (!resize) {
      const hit = [active, ...ids.slice().reverse()].find(id => {
        const [cx, cy, w, h] = bounds(id);
        return !state.layout[id].hidden && Math.abs(x - cx) <= w && Math.abs(y - cy) <= h;
      });
      if (!hit) return;
      active = hit;
    }
    stage.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x, y, resize, old: snapshot(), item: { ...state.layout[active] } };
    refresh();
  };
  stage.onpointermove = e => {
    if (drag?.id !== e.pointerId) return;
    const [x, y] = point(e),
      dx = x - drag.x,
      dy = y - drag.y;
    if (drag.resize) {
      const [, , w, h] = wrenBounds[active];
      set('scale', drag.item.scale + (200 * (dx * w + dy * h)) / (w * w + h * h));
    } else {
      set('x', drag.item.x + dx);
      set('y', drag.item.y + dy);
    }
    refresh();
  };
  stage.onlostpointercapture =
    stage.onpointerup =
    stage.onpointercancel =
      e => {
        if (drag?.id !== e.pointerId) return;
        if (e.type === 'pointercancel') use(drag.old);
        commit(drag.old);
        drag = null;
      };
  stage.onkeydown = e => {
    const delta = { ArrowUp: ['y', -1], ArrowDown: ['y', 1], ArrowLeft: ['x', -1], ArrowRight: ['x', 1] }[e.key];
    if (!delta || drag || state.layout[active].hidden) return;
    e.preventDefault();
    change(() => set(delta[0], state.layout[active][delta[0]] + delta[1] * (e.shiftKey ? 10 : 1)));
  };
  function validStyle(s) {
    return (
      ['wall', 'beam', 'wood'].every(k => /^#[0-9a-f]{6}$/i.test(s[k])) &&
      ['line', 'texture', 'spill'].every(
        k =>
          Number.isInteger(s[k]) &&
          s[k] % 5 === 0 &&
          s[k] >= (k === 'line' ? 50 : 0) &&
          s[k] <= (k === 'spill' ? 100 : 180)
      )
    );
  }
  $('apply').onclick = () => {
    const a = $('code').value.trim().split('/');
    const style = { wall: a[1], beam: a[2], wood: a[3], line: +a[4], texture: +a[5], spill: +a[6] };
    if (a.length !== 11 || a[0] !== 'W1' || !validStyle(style) || !/^[012][01]{3}$/.test(a.slice(7).join(''))) {
      $('message').textContent = 'Kode W1 tidak valid.';
      return;
    }
    change(() => (state.style = style));
    $('message').textContent = 'Material dan pendar W1 diterapkan. Isi ruangan tetap.';
  };
  $('save').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([snapshot()], { type: 'application/json' }));
    a.download = 'Wren.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    $('message').textContent = 'Unduhan Wren.json diminta.';
  };
  $('load').onclick = () => $('file').click();
  $('file').onchange = async () => {
    const file = $('file').files[0];
    if (!file) return;
    $('file').value = '';
    try {
      if (file.size > 12000) throw Error();
      const raw = await file.text(),
        doc = JSON.parse(raw);
      if (
        doc.version !== 1 ||
        ![0, 1, 2].includes(doc.time) ||
        typeof doc.lamp !== 'boolean' ||
        typeof doc.shelf !== 'boolean' ||
        !validStyle(doc.style)
      )
        throw Error();
      for (const id of ids) {
        const part = doc.layout[id];
        if (
          typeof part.hidden !== 'boolean' ||
          !Object.entries(limits(id)).every(
            ([k, [lo, hi]]) => Number.isInteger(part[k]) && part[k] >= lo && part[k] <= hi
          )
        )
          throw Error();
      }
      change(() => use(raw));
      $('message').textContent = 'Desain dimuat.';
    } catch {
      $('message').textContent = 'Berkas tidak valid. Desain tetap.';
    }
  };
  $('zoom').selectedIndex =
    document.documentElement.clientWidth <= 480 ? 0 : document.documentElement.clientHeight <= 510 ? 1 : 2;
  refresh();
  document.querySelector('main').hidden = false;
  $('fallback').hidden = true;
})();
