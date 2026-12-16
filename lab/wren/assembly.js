'use strict';
// Read-only visual projection of kettle.view().slots. Only aligned columns
// exist in this study. Never infer room identity from a slot number.
function coastalAssembly(slots, width = 96, stackX = -39) {
  const dry = slots.filter(s => s.f >= 0 && s.type != null);
  const rooms = dry.map(s => ({
    ...s,
    exposed: !dry.some(other => other.x === s.x && other.y < s.y)
  }));
  // A single ship service rises with the skyline, even without a Wren room.
  const top = rooms.reduce((y, s) => Math.min(y, s.y), -28);
  return { rooms, stack: { x: stackX, y: top - Math.max(118, width * 0.81 + 12) } };
}

// R6 drawing coordinates, ten per ship unit. Only the port edge can grow
// in this isolated study. The ladder starts at +47, in the adjacent gap.
function wrenFacade(width) {
  if (![96, 128].includes(width)) throw RangeError('Unsupported study span');
  const right = 440,
    left = right - width * 10,
    center = (left + right) / 2;
  const windowScale = (60 - left - 48) / 550;
  const unit = width === 96 ? 8 : 7.45;
  return {
    left,
    right,
    center,
    roofScale: width / 96,
    windowScale,
    bayX: left + 48 - 45 * windowScale,
    bayY: -624 - 51 * windowScale,
    doorX: 250,
    doorScale: 1.5,
    unit,
    origin: 620 - (center * unit) / 10,
    floor: 1008
  };
}
