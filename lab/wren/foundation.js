'use strict';
const WrenStyle = (() => {
  const revision = 'coast-3';
  const defaults = {
    intensity: 1,
    oak: '#ae7043',
    lit: '#edb576',
    shade: '#78412e',
    joint: '#4a3025',
    cream: '#fae3bc',
    teal: '#388482',
    linen: '#fff6e5',
    glint: '#e3f4f820',
    brass: '#e8a345',
    metal: '#627777',
    green: '#789b39',
    ink: '#392f2c',
    width: 1,
    taper: 1,
    variation: 1,
    density: 1,
    coral: '#bc5045',
    brick: '#bc7351'
  };
  function resolve(preset, material, id = material) {
    return { ...defaults, ...preset.global, ...preset.materials?.[material], ...preset.objects?.[id] };
  }
  function stream(id) {
    let seed = 2166136261;
    for (const char of id) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  // Along-grain coordinates. A clockwise turn puts the lit edge on local +y.
  const marks = new Map();
  function plank(c, preset, id, x, y, length, depth, vertical, lod) {
    const m = resolve(preset, 'oak', id);
    c.save();
    c.translate(x, y);
    if (vertical) c.rotate(Math.PI / 2);
    const face = new Path2D(`M0 0Q${length * 0.5} 1 ${length} 0v${depth}H0Z`);
    c.fillStyle = m.oak;
    c.fill(face);
    c.save();
    c.clip(face);
    const bevel = Math.min(depth * 0.15, 3.5);
    c.fillStyle = m.lit;
    c.fillRect(0, vertical ? depth - bevel : 0, length, bevel);
    c.fillStyle = m.shade;
    c.fillRect(0, vertical ? 0 : depth - bevel, length, bevel);
    if (!lod && m.intensity && m.density) {
      const key = [length, depth, m.density].join();
      let entry = marks.get(id + ':' + depth);
      if (entry?.key !== key) {
        const random = stream(id),
          paths = [new Path2D(), new Path2D()];
        for (let i = 0; i < (length * depth * m.density) / 210; i++) {
          const u = random() * length - 25,
            v = bevel + random() * (depth - 2 * bevel),
            span = 24 + random() * 86;
          paths[i % 2].addPath(new Path2D(`M${u} ${v}q${span * 0.6} -3 ${span} 0q${-span * 0.45} -1 ${-span} 0`));
        }
        entry = { key, paths };
        marks.set(id + ':' + depth, entry);
      }
      c.globalAlpha *= Math.min(1, m.intensity * 0.45);
      entry.paths.forEach((path, i) => {
        c.fillStyle = i ? m.lit : m.shade;
        c.fill(path);
      });
    }
    c.restore();
    if (m.width) {
      c.strokeStyle = m.joint;
      c.lineWidth = m.width * (depth === 22 ? 1.5 : depth > 10 ? 3.5 : 2.2);
      c.stroke(face);
    }
    c.restore();
  }
  return { plank, revision, resolve, stream };
})();
