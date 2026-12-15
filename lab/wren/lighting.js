'use strict';
// Discrete lab bands. Positive projections travel down and right.
function coastalLight(time, overrides) {
  return {
    exterior: ['#fff1bf09', '#cd542941', '#102857a1'][time],
    interior: ['#6f48320c', '#aa42372e', '#142550b5'][time],
    reach: [52, 94, 20][time],
    offset: [31, 72, 12][time],
    cast: [0.22, 0.31, 0.1][time],
    contact: 0.34,
    occlusion: 0.36,
    bounce: [0.62, 0.42, 0.31][time],
    spill: [1, 1.15, 1.25][time],
    ...overrides
  };
}
