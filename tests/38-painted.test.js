// Art availability is independent of save state and optional on disk.
module.exports = async (t, H) => {
  for (const enabled of [true, false]) {
    const p = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 } }, enabled ? '?aq=0' : '?aq=0&paint=0');
    await H.restoredKettle(p);
    const data = await p.evaluate(() => {
      S.boatX = 470;
      camX = seaCameraX();
      const layers = [cloudArt, hillArt, treeArt, flowerArt, headlandArt];
      const noon = palette(750),
        night = palette(1320);
      const canvases = layers.map(layer => layer(noon));
      const same = layers.every((layer, i) => layer(noon) === canvases[i]);
      const digest = () => cloudArt(noon)?.toDataURL();
      const start = digest(),
        dark = cloudArt(night)?.toDataURL();
      const repeat = digest();
      for (const time of [750, 1116, 1320, 750]) {
        S.time = time;
        render();
      }
      return {
        loaded: canvases.filter(Boolean).length,
        same,
        changed: start !== dark,
        repeat: start === repeat,
        kit: HARBOR_PACK.buildings.filter(b => b.planters?.length).length
      };
    });
    t.eq(data.loaded, enabled ? 5 : 0, 'local illustrations or procedural fallback');
    t.ok(data.same && data.repeat, 'repeatable daylight and stable cache surfaces');
    t.eq(data.changed, enabled, 'only illustrated cloud sheet receives the night tint');
    t.ok(data.kit >= 2, 'planter anchors are shared across buildings');
  }
};
