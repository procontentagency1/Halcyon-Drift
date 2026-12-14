// Check actual draw calls across return trips and a zoomed camera.
module.exports = async (t, H) => {
  const p = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 } }, '?aq=0');
  await H.restoredKettle(p);
  const samples = await p.evaluate(() => {
    const old = camX,
      P = palette(750);
    const probe = document.createElement('canvas');
    probe.width = VW;
    const c = probe.getContext('2d');
    let draws = [];
    c.drawImage = (image, ...args) =>
      draws.push({
        x: c.getTransform().e,
        row:
          image === hillArt(P)
            ? -1
            : COAST_ROWS.findIndex(([y]) => Math.abs((args[1] * 1254) / image.height - y) < 0.01)
      });
    const sample = (x, zoom = 1) => {
      camX = x - VW * 0.4;
      c.setTransform(zoom, 0, 0, zoom, (1 - zoom) * VW * 0.4, 0);
      draws = [];
      drawCoasts(c, P);
      return draws;
    };
    try {
      const route = SEA_STOPS.map(({ id, x }) => ({
        id,
        x,
        here: sample(x),
        east: sample(x + 1),
        zoom: sample(x, 1.25)
      }));
      for (const stop of [...route].reverse()) stop.back = sample(stop.x);
      return route;
    } finally {
      camX = old;
    }
  });
  const rows = { breakwater: 0, islet: 0, harbor: -1, beacon: 0, lagoon: 1, observatory: 2 };
  for (const { id, here, east, zoom, back } of samples) {
    const local = here.filter(d => d.row === rows[id]);
    t.ok(local.length && zoom.some(d => d.row === rows[id]), id + ' has its own horizon at both zooms');
    t.ok(
      local.some(a => east.some(b => b.row === a.row && a.x - b.x > 0.4 && a.x - b.x < 0.75)),
      id + ' moves more slowly than the boat'
    );
    t.eq(JSON.stringify(here), JSON.stringify(back), id + ' retraces the same coast');
  }
};
