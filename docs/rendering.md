# Measuring the painted build

Use the same browser, voyage, camera and viewport for both revisions. Run node tests/tools/visual.js before and repeat with after. Compare captures in tests/out. Use npm run test:perf for call budgets, then the [crossing procedure](../tests/tools/harbor-profile.md). Historical fixtures and released One Kettle are separate workloads.

Compare three alternating runs at fixed quality then adaptive. Record median and p95 intervals, frames over 33.5 ms and QS. Investigate consistent regressions above 5%. Aim for 16.7 ms median and 20 ms p95 on a mid-range 60 Hz Android. Report emulation separately. On hardware measure cold load, three harbor returns and a rainy crossing. Track decoded bytes as width × height × 4 plus cache surfaces. Keep new initial transferred art below 2 MiB.

Preserve one lit near pass, half-size mirror and staggered harbor refresh. Never allocate a full screen layer per object. Keep the frame loop free of image decoding. Test missing art, disk launch, night changes and reduce motion.

## Painted sheets

The four files total 322,314 bytes. One uncompressed RGBA copy of each totals 4,462,080 bytes. A decoded image and its single tint surface together would use roughly 8.51 MiB before browser, GPU, building and boat caches. This is a size estimate. Use a device profiler for total RAM. Each tint canvas is overwritten when the light changes. Building caches own the finished compositions. The small illustrated props use the existing day/night switch on board.

Run node tests/run.js 38-painted to check cache identity, repeatable tints, shared planters and the procedural path. Run with ?paint=0 for an art comparison while preserving the new geometry and HUD. Compare a checkout of 36ab3c7 for a full baseline.
