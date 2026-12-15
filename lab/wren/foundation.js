'use strict';
const WrenStyle = (() => {
  const revision = 'coast-2';
  const defaults = { ink: '#392f2c', width: 1, taper: 1, variation: 1, density: 1, coral: '#bc5045', brick: '#bc7351' };
  function resolve(preset, material, id = material) {
    return { ...defaults, ...preset.global, ...preset.materials?.[material], ...preset.objects?.[id] };
  }
  function stream(id) {
    let seed = 2166136261;
    for (const char of id) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  return { revision, resolve, stream };
})();
