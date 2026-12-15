'use strict';
(() => {
  const el = id => document.getElementById(id);
  const defaults = { wall: '#eed7ad', beam: '#376f6e', wood: '#98653c', line: 100, texture: 100, spill: 100 };
  const fields = Object.keys(defaults);
  const labels = ['Plaster', 'Beam', 'Oak', 'Line weight', 'Grain & wear', 'Lamp spill'];
  const style = (state.style = { ...defaults });
  const toggles = ['lamp', 'shelf', 'extra'];
  const buttons = [
    ['Lamp off', 'Lamp on'],
    ['Bed', 'Shelves'],
    ['One pot', 'Two pots']
  ];
  const inputs = [];
  const controlLayers = {};
  let previous = '',
    queued = false;
  function split() {
    const percent = el('split').value;
    el('before').style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
    el('bar').style.left = percent + '%';
  }
  el('split').oninput = split;
  function render() {
    queued = false;
    const base = { ...state, mode: el('control').value, style: null };
    const key = JSON.stringify(base);
    if (key !== previous) {
      const c = el('before').getContext('2d');
      c.setTransform(2, 0, 0, 2, 0, 0);
      paint(c, base, false, controlLayers);
      previous = key;
    }
    compose(el('live'), false);
    const mini = el('mini'),
      width = 64 * Number(el('size').value);
    mini.style.width = width + 'px';
    mini.width = Math.round(width * devicePixelRatio);
    mini.height = Math.round(width * devicePixelRatio * 0.625);
    compose(mini, true);
    inputs.forEach((input, i) => {
      const value = style[fields[i]];
      input.value = value;
      input.nextElementSibling.textContent = i < 3 ? value : value + '%';
    });
    toggles.forEach((name, i) => {
      el(name).textContent = buttons[i][+state[name]];
      el(name).setAttribute('aria-pressed', state[name]);
    });
    Array.from(el('time').children).forEach((b, i) => b.setAttribute('aria-pressed', state.time === i));
    el('spill').disabled = !state.lamp;
    el('code').value = ['W1', ...Object.values(style), state.time, ...toggles.map(k => +state[k])].join('/');
    split();
  }
  function update() {
    el('status').textContent = '';
    if (!queued) {
      queued = true;
      requestAnimationFrame(render);
    }
  }
  fields.forEach((key, i) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.id = key;
    input.type = i < 3 ? 'color' : 'range';
    if (i >= 3) {
      input.min = i === 3 ? 50 : 0;
      input.max = i === 5 ? 100 : 180;
      input.step = 5;
    }
    input.oninput = () => {
      style[key] = i < 3 ? input.value : +input.value;
      update();
    };
    label.append(labels[i], input, document.createElement('output'));
    el(i < 3 ? 'colors' : 'ranges').append(label);
    inputs.push(input);
  });
  toggles.forEach(
    name =>
      (el(name).onclick = () => {
        state[name] = !state[name];
        update();
      })
  );
  Array.from(el('time').children).forEach(
    (b, i) =>
      (b.onclick = () => {
        state.time = i;
        update();
      })
  );
  el('control').onchange = el('size').onchange = update;
  el('reset').onclick = () => {
    Object.assign(style, defaults);
    Object.assign(state, { time: 0, lamp: true, shelf: false, extra: false });
    el('control').value = 'A';
    el('split').value = 38;
    el('size').selectedIndex =
      document.documentElement.clientWidth <= 480 ? 0 : document.documentElement.clientHeight <= 510 ? 1 : 2;
    update();
  };
  el('copy').onclick = async () => {
    const box = el('code');
    try {
      await navigator.clipboard.writeText(box.value);
      el('status').textContent = 'Copied';
    } catch {
      box.select();
      el('status').textContent = 'Code selected. Use Copy on your device.';
    }
  };
  el('apply').onclick = () => {
    const [version, ...parts] = el('code').value.trim().split('/');
    const valid =
      version === 'W1' &&
      parts.length === 10 &&
      parts.every((v, i) => {
        if (i < 3) return /^#[0-9a-f]{6}$/i.test(v);
        if (i >= 6) return (i === 6 ? /^[012]$/ : /^[01]$/).test(v);
        return /^\d{1,3}$/.test(v) && +v >= +inputs[i].min && +v <= +inputs[i].max && +v % 5 === 0;
      });
    if (!valid) {
      el('status').textContent = 'Invalid code. No settings changed.';
      return;
    }
    fields.forEach((k, i) => (style[k] = i < 3 ? parts[i] : +parts[i]));
    state.time = +parts[6];
    toggles.forEach((k, i) => (state[k] = parts[7 + i] === '1'));
    update();
  };
  requestAnimationFrame(() => el('reset').click());
})();
