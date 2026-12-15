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
