'use strict';
(() => {
  const row = [...HARBOR_PACK.buildings, ...HARBOR_PACK.back];
  const field = id => document.getElementById(id);
  const current = () => row[Number(field('kit').value)];
  for (const [i, b] of row.entries()) field('kit').add(new Option(b.sign || b.id, i));
  function select() {
    const b = current();
    field('tint').value = b.tint;
    field('wear').value = b.wear;
    field('pots').checked = !!b.planters;
    field('closed').checked = false;
    renderDraft();
  }
  function renderDraft() {
    const b = current(),
      P = palette(Number(field('time').value));
    const draft = { ...b, tint: field('tint').value, wear: Number(field('wear').value) };
    if (field('pots').checked) draft.planters = b.planters || [[-b.width * 0.32, 3, 20]];
    else delete draft.planters;
    field('record').textContent = JSON.stringify(draft, null, 2);
    ctx.setTransform(5, 0, 0, 5, 0, 0);
    const sky = ctx.createLinearGradient(0, 0, 0, 135);
    sky.addColorStop(0, rgba(P.st));
    sky.addColorStop(1, rgba(P.sb));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 220, 156);
    const clouds = cloudArt(P);
    if (clouds) ctx.drawImage(clouds, -30, 19, 300, 120);
    const hills = hillArt(P);
    if (hills) ctx.drawImage(hills, -135, 55, 360, 90);
    ctx.fillStyle = rgba(P.wb);
    ctx.fillRect(0, 137, 220, 20);
    drawHarborMaterial(ctx, 'stone', { x: 0, y: 125, w: 220, h: 13 }, { palette: P, seed: 43, wear: 0.25 });
    const closed = field('closed').checked;
    paintHarborBuilding(ctx, { ...draft, x: 110 + (b.lean || 0) / 2 }, P, 126, { closed, restored: !closed });
  }
  field('kit').onchange = select;
  for (const id of ['tint', 'wear', 'pots', 'time', 'closed']) field(id).oninput = renderDraft;
  field('export').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([field('record').textContent], { type: 'application/json' }));
    a.download = current().id + '-draft.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  select();
  window.addEventListener('load', renderDraft);
})();
