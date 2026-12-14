# Lantern Harbor performance · 13 December 2026

Both Pages URLs served the HTML of 731d928. The comparisons used a local archive of that
commit and the working copy to exclude network and browser cache differences. No player
saves were used. The old and new games both use the same adaptive quality thresholds.

## Method

Run each command alone from the repository root. To replay the baseline, set GAME to the
file URL of an extracted copy of index.html next to its matching js/ directory.

```sh
node tests/tools/harbor-profile.js
ADAPTIVE=1 node tests/tools/harbor-profile.js
PROFILE=1 node tests/tools/harbor-profile.js
node tests/tools/harbor-resize.js
```

Headless Chromium on a shared two-CPU Linux host. Phone uses touch, 844 × 390, DPR 2,
4× CDP CPU throttling. Desktop uses 1280 × 720, DPR 1, no additional throttling. This
stress test cannot predict a particular device's GPU, browser or thermal behavior.
Each run holds right, warms up 24 frames and samples 90 animation frame intervals
on the same daylight route, x350 to just before x590 at 09:00–09:06. The harness
sets the position and clock each frame. A smaller interval is better. 60 fps needs
about 16.7 ms. Timing results are diagnostic and never gate the portable tests.

## Results

Phone intervals in ms, mean / median / p95, one run per condition.

| Quality | Voyage | Before | After |
|---|---|---|---|
| Adaptive | Standard | 266.5 / 200 / 766.7 | 131.5 / 116.7 / 216.7 |
| Adaptive | Midway | 166.5 / 116.7 / 466.7 | 138 / 133.3 / 233.3 |
| Full | Standard | 215.9 / 200 / 366.6 | 203.1 / 200 / 316.7 |
| Full | Midway | 193.9 / 183.3 / 350 | 172.8 / 166.6 / 300 |

Both adaptive phone runs finished at 70% resolution in both builds. Long stalls
improved. Typical midway frame time at adaptive quality increased in this sample.

Desktop mean intervals in ms. The first adaptive pass was followed by old/new/new/old
to check host variability. Final quality ranged from 70% to 90%. Keep all runs.

| Quality | Voyage | Before | After |
|---|---|---|---|
| Adaptive | Standard | 69.6, 58.9, 72.4 | 95.4, 48.1, 59.4 |
| Adaptive | Midway | 43, 31.3, 80.9 | 71.1, 59.8, 69.6 |
| Full | Standard | 46.5, 53 | 72.6, 58.3 |
| Full | Midway | 71.3, 48.1 | 38, 26.5 |

The desktop data show no reliable overall frame-rate win. In particular, the adaptive
midway average was worse. Retest on real hardware before claiming smoother desktop play.

## Causes and checks

- A Chromium trace and inclusive canvas timings pointed to image copies, rasterization
  and rebuilding the town. The original boat painted the near scene twice. Both voyages
  traversed distant islands twice. The renderer now uses one lit harbor and copies the
  same distant sprites to the mirror. Speech stays out of the mirror.
- The sprite density key changed with every resolution adjustment. To isolate this,
  harbor-resize.js fixes the boat, light and clock, warms the cache and forces the same
  three steps. Times below are synchronous resize plus render costs, not frame intervals.
- A lighting change could invalidate every block at once. Replace one stale block per
  frame while still drawing newly visible tiles immediately. Daytime tiles keep the
  same base material until ambient tint returns. Water, characters and weather stay live.

| Voyage | Tiles repainted per step | 90% before → after | 80% | 70% |
|---|---|---|---|---|
| Standard | 10 → 0 | 1272 → 193 ms | 1374 → 146 ms | 939 → 122 ms |
| Midway | 5 → 0 | 566 → 141 ms | 656 → 135 ms | 871 → 114 ms |

Test 34 guards cache reuse, visible tiles, reflection and lighting in both voyages.
Test 05 retains its original call budgets. Compare full-detail captures at 09:00 and
21:00 at 390 × 844, 844 × 390 and 1280 × 720. The reflection can differ slightly
as the lit full-size scene is now sampled once for the water.

## First painted checkpoint · 14 December 2026

Chromium 156, emulated 844×390 at DPR 2, 4× CPU throttle, three alternating 90-frame main-route crossings. Fixed quality baseline 36ab3c7 medians 83.4, 83.4, 99.9 ms versus painted 100, 100, 116.7 ms. Median p95 rose from 116.7 to 133.4 ms. The single adaptive runs both reached QS 0.7. Median interval was 66.7 versus 99.9 ms. Call budgets passed but these frame times need improvement. No physical device measured.
