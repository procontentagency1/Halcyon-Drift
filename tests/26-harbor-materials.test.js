// The sheet and the promenade use the same deterministic painter and game clock palette.
module.exports = async (t, H) => {
  const page = await t.open(H.PC);
  const checks = await page.evaluate(() => {
    const sheet = document.createElement('canvas');
    sheet.width = 192;
    sheet.height = 96;
    const c = sheet.getContext('2d');
    const noon = palette(720);
    const night = palette(1320);
    const swatch = (id, seed, wear, P, vertical = false) => {
      c.clearRect(0, 0, sheet.width, sheet.height);
      drawHarborMaterial(c, id, { x: 8, y: 8, w: 176, h: 80 }, { seed, wear, palette: P, vertical });
      return sheet.toDataURL();
    };
    const ids = Object.keys(HARBOR_MATERIALS);
    return {
      count: ids.length,
      seeded: ids.every(id => swatch(id, 219, 0.8, noon) === swatch(id, 219, 0.8, noon)),
      varied: ids.every(id => swatch(id, 219, 0.8, noon) !== swatch(id, 621, 0.8, noon)),
      wear: ids.every(id => new Set([0, 0.5, 1].map(level => swatch(id, 219, level, noon))).size === 3),
      light: ids.every(id => swatch(id, 219, 0.5, noon) !== swatch(id, 219, 0.5, night)),
      vertical: swatch('planks', 219, 0, noon, true) !== swatch('planks', 219, 0, noon),
      clipped: c.getImageData(0, 0, 1, 1).data[3] === 0
    };
  });
  t.ok(await page.evaluate(() => HARBOR_PACK.buildings.every((building, i, row) =>
    i === 0 || building.roof !== row[i - 1].roof || building.family !== row[i - 1].family)), 'adjacent façades vary in roof or palette family');
  t.eq(checks.count, 8, 'all eight approved surfaces are available');
  t.ok(checks.seeded, 'a surface draws identically after being recreated');
  t.ok(checks.varied, 'changing the building seed varies all eight surfaces');
  t.ok(checks.wear, 'each material has three distinct wear samples');
  t.ok(checks.light, 'all materials respond to the game palette at night');
  t.ok(checks.vertical, 'the shared planks work horizontally and vertically');
  t.ok(checks.clipped, 'material paths stay within the bounds of a part');
};
