# Measuring the painted build

Use the same browser, voyage, camera and viewport for both revisions. Run node tests/tools/visual.js before and repeat with after. Compare captures in tests/out. Use npm run test:perf for call budgets, then the [crossing procedure](../tests/tools/harbor-profile.md). Historical fixtures and released One Kettle are separate workloads.

Compare three alternating runs at fixed quality then adaptive. Record median and p95 intervals, frames over 33.5 ms and QS. Investigate consistent regressions above 5%. Aim for 16.7 ms median and 20 ms p95 on a mid-range 60 Hz Android. Report emulation separately. On hardware measure cold load, three harbor returns and a rainy crossing. Track decoded bytes as width × height × 4 plus cache surfaces. Keep new initial transferred art below 2 MiB.

Preserve one lit near pass, half-size mirror and staggered harbor refresh. Never allocate a full screen layer per object. Keep the frame loop free of image decoding. Test missing art, disk launch, night changes and reduce motion.

## Painted sheets

The five files total 505,114 bytes. One uncompressed RGBA copy of each totals 8,148,480 bytes. A decoded image and its single tint surface together would use roughly 15.54 MiB before browser, GPU, building and boat caches. This is a size estimate. Use a device profiler for total RAM. Each tint canvas is overwritten when the light changes. Building caches own the finished compositions. The small illustrated props use the existing day/night switch on board.

Run node tests/run.js 38-painted to check cache identity, repeatable tints, shared planters and the procedural path. Run with ?paint=0 for an art comparison while preserving the new geometry and HUD. Compare a checkout of 36ab3c7 for a full baseline.

## Route checkpoint · 14 December 2026

On Chromium in the cloud with 4× CPU throttling, 844 × 390 at DPR 2, 90 frames crossing the harbor on main voyage, compare 36ab3c7 with the five-sheet route pass. Each fixed row reports three alternating runs. The adaptive sample reached QS 0.7 for both.

| Build | Fixed medians (ms) | Fixed p95 (ms) | Adaptive median / p95 (ms), one run |
| --- | --- | --- | --- |
| 36ab3c7 | 100, 83.4, 100 | 133.4, 150, 133.3 | 83.3 / 116.7 |
| Painted route | 150, 149.9, 116.7 | 400, 216.7, 183.3 | 100 / 150 |

All fixed samples exceeded 33.5 ms per frame. These stress results vary widely and exceed the regression threshold. Do not infer phone FPS from this run. Investigate the cost of blending distant scenery and the mirror. Confirm on a real phone before release.

### Follow-up experiments

The five-sheet build passed all 25 checks in npm run test:perf. Harbor used 1,148 calls against 2,400. Open sea used 1,062 against 2,200. Coral Mesas and Moonglass used 1,083 and 1,105 against 2,500. Drawing calls stay within budget even though frame time needs work.

A separate alternating test compared a precomposed 1460 × 288 cloud bank with the same route code drawing the four sprites directly. Fixed medians were 116.8, 116.7, 133.3 ms with the extra cache and 116.7, 116.7, 133.3 ms without it. The p95 was worse in all three pairs (183.4 vs 150, 166.7 vs 133.4, 166.7 vs 150.1 ms). Keep the direct stamps and save 1.60 MiB. Single adaptive samples varied too much to base the decision on them. A separate trial copying the whole reflection also failed to improve the stress run. Both trials are excluded.

Next, profile on the target Android GPU. Capture a warm crossing with the same start, weather and camera, then a second one with ?paint=0. Check the timeline for image uploads, canvas flushes and compositor work. Compare with 36ab3c7 before changing the quality controller.

## P1 daylight · 14 December 2026

The game art now totals 859,052 bytes. The three additional sheets account for 353,938 bytes and 9,732,096 decoded RGBA bytes at full resolution, excluding browser and GPU overhead. Draw directly from the decoded images without additional tint surfaces. In the full daylight region skip the previous moon, cloud bank, mesa, island and skyline passes. In the transition region draw the old route underneath. Keep the old path for missing sheets and ?paint=0.

One fixed-quality pair of 90 frames in Chromium at 4× CPU throttling, 844 × 390 at DPR 2, gave median / p95 intervals of 116.7 / 150 ms on the previous route and 133.3 / 166.7 ms on P1. Median render work was 41.2 and 40.1 ms. The interval regression needs more measurements. These are stress samples, not phone FPS. All 25 canvas budget checks passed. The lab meter measures the current view and omits gameplay updates. Use the real voyage on a phone before release.

## P2 exterior and movement · 14 December 2026

The four sheets add 471,816 bytes, totaling 1,330,868 bytes for game WebPs. Decoding those four images as RGBA would add 9,490,752 bytes before browser overhead. Reuse the existing Kettle cache and rebuild once when the sheets are ready. Do not filter the main canvas. A failed download or ?paint=0 keeps the original hull and room painters. The cloud wind uses the same time for both surfaces. Birds and occasional shooting stars share the same update function in the lab and game.

The 25 call-budget checks passed, including 1,058 calls for the whole boat, 1,425 climbing, 1,164 inside a room, 1,017 in a rainy harbor with pets and a hold, and 1,256 in the equivalent open sea scene. Check the initial decode and first rebuild on Android. Draw-call counts do not establish a phone frame rate or resolve P1's stress result.

## P2.2 comparison

Use P2 commit `4042224` as the baseline. Compose static parts in the existing boat
cache. Invalidate on relevant appearance, layout, repair or asset readiness changes.
Check that idle frames reuse it and a changed part appears on the next rebuild.
Keep live effects outside static layers. Avoid a separate full canvas per part.

At the galley pilot and again on the expanded boat, follow the alternating runs above.
Log revision, device, viewport, DPR, quality mode, median, p95, slow frames, transferred
bytes, decoded bytes and cache dimensions. Investigate repeatable regressions above 5%
before scaling up. Compare cold load, first rebuild, a rainy crossing and three returns.
Keep the initial art budget below 2 MiB. Test missing sheets and disk launch.

Use tests 42 and 43 for independent part changes, fallback and idle reuse. Run
`node tests/run.js 28- 32- 33- 34- 35- 38- 41- 42- 43-`, `npm run test:perf` and the
matched captures. Use `npm test` for the completed milestone. Report Android results
only when measured on hardware.

### Galley pilot · 14 December 2026

All 25 call checks passed. Whole boat 1,056, climbing 1,426, room 1,157, rainy harbor
with hold and pets 1,021, equivalent sea 1,259. No new art transfer or cache surfaces.
Chromium lab at 844 × 390, DPR 2, QS 1, noon, normal framing, previous P2 versus
coral in the same build. Three alternating pairs, eight warmup and 60 measured
intervals per sample. Each sample had median 16.7 ms and p95 33.4 ms. Above
33.5 ms, P2 had 1 of 180 and coral 3 of 180. No idle boat rebuilds. These short
lab samples exclude gameplay and do not establish Android performance. Adaptive
crossings, cold load and total RAM on hardware remain open for D.

### Upper rooms and harbor color · 14 December 2026

The daylight moon uses one reusable 304 × 304 RGBA surface, about 361 KiB before
browser overhead. The sky and mirror share it. No new image downloads. All 25
performance checks passed. Whole boat 1,060 calls, climbing 1,451, interior 1,010,
rainy harbor with pets and hold 1,190 and open sea 1,236.

Compared the 956c9b6 ZIP with the new upper pair in Chromium, Visual Lab at 844 × 390,
DPR 2 and fixed QS 1. Three alternating pairs, eight warmup frames and 60 intervals
per run. Both medians were 16.7 ms throughout. P95 ranged from 33.3 to 33.4 ms in B
and was 33.4 ms in C. Above 33.5 ms, B had two intervals and C had one of 180.
No idle hull rebuilds. This small sample cannot establish a speedup. Android,
adaptive quality and real voyages remain separate checks for D.

### Lower rooms and hull · 14 December 2026

The frame, glass, crops, gear, signs and hull use the existing cache. No extra images
or offscreen surfaces. All 25 budget checks passed. Whole boat 1,058, climbing 1,223,
room 1,161, rainy harbor 1,191 and sea 1,256 calls per frame.

Compared 9c81080 with this build in the Chromium lab at 844 × 390, DPR 2 and fixed
QS 1, alternating three pairs with eight warmup frames and 60 measured intervals.
The first set was noisy. Baseline medians ranged from 33.2 to 50.0 ms, new medians
from 16.7 to 66.6 ms. Intervals over 33.5 ms were 51/180 and 47/180 respectively.
A second set under the same conditions gave baseline medians of 16.7, 33.2 and
16.7 ms and new medians of 16.7 ms each. All six repeat p95 values were 33.4 ms.
Slow intervals were 5/180 and 2/180. Neither set showed idle rebuilds. This variance
does not support a speedup claim or an Android FPS estimate. Profile on hardware in D.

## P2.3 verification

Capture 1280×720, 844×390 and 390×844 at 12:30, 18:36 and 22:00.
Use the real voyage for dusk. Match weather, zoom, device scale, boat, location
and quality. Compare clean lab framing separately from HUD-on play. Use
`node tests/tools/visual.js before` and repeat with `after`. Keep screenshots local.

For R5–R9 run `node tests/run.js 00- 34- 41- 42- 43-` and add checks for the new
insert. Include 28, 32, 33, 35 and 38 when changing layout, growth or fallback.
Run `npm run test:perf` after visual changes and `npm test` on the final build.
Verify no idle rebuilds, no per-window full-screen surface, a single lit reflection
pass, fallback with `?paint=0`, reduced motion and uninterrupted sailing.

Use the alternating runs and budgets at the top of this file. Record cold start,
decoded memory, three returns and a three-minute Android crossing before production
release. Distinguish Chromium simulation from handset evidence. Keep the preview's
`visual:` save, settings and audio keys when publishing under `main/visual/`.
Check cache versions for scripts and the lab loader. Verify the live build and
ensure the root game is unchanged.

For R0.5 use [the comparison protocol](design/visual-qa.md). Record the cost of
the actual in-game representation separately from offline export time. Count
RGBA bytes for decoded variants and caches even when the download is small.
Compare the normal voyage with `MODES=main node tests/tools/harbor-profile.js`
and repeat with `ADAPTIVE=1`. Target 60 fps on mid-range phones and stable
30 fps on lower-end phones. These are goals. A single run is a baseline only.
Use matched alternating runs before drawing conclusions.

### R-series cache checks

Use 7616058 for the committed control. Capture experimental B separately.
Measure first paint, warm composition and idle frames independently. Cache
static geometry, material detail and furnishings. Invalidate the affected
surface on edits. Keep live smoke, wind, clouds, birds, meteors and water
independent. Apply [lighting](design/lighting-system.md) before reflection.
Account for resident tiles and DPR. Separate Android measurements from
browser timing and RGBA estimates.

## Style and performance

Apply the [style design](design/visual-foundation.md) incrementally from R2.
Resolve shared values once per relevant change. Bound cached surfaces by
visible region, padding and measured zoom needs. Include geometry revision,
resolved appearance dependencies, stable seed, light band where applicable,
LOD and backing scale in invalidation decisions. Include style revision in
the comparison record. Prefer a material or component revision for cache
keys when a global revision would rebuild unrelated surfaces. Reuse or
evict superseded entries. Never retain a full cache for every past style.

| Change | Expected work |
|---|---|
| Global ink change | Repaint inheriting contours and their composites. Check padding and neighboring seams. |
| Oak finish or local wear | Repaint actual consumers only. Keep unrelated geometry and random streams stable. |
| Lamp switch | Recompose the local core and spill. Reuse room and shell where possible. |
| Translation | Reuse the local sprite, then update placement, projected contacts and reflections as needed. |
| Camera scale or quality | Rebuild at a chosen resolution boundary, avoiding repeated churn near the threshold. |
| Idle frame | Reuse static surfaces. Continue independent environment and character animation. |

Treat artistic style and performance quality as separate inputs. Preserve
proportions, silhouettes, key colors, dominant shadow shapes, time cues and
interaction readability at every supported quality. First measure whether
cache resolution, refresh cadence, invisible detail, particle counts or
dynamic effects can be reduced without losing these cues. Respect Reduce
Motion independently. Never simplify gameplay updates to meet a visual budget.

Measure both fixed and adaptive quality at matched zoom. Record build and
warm costs, reuse, frame p50/p95, asset bytes, RGBA estimates and device
observations separately. Distinguish JS heap, backing surfaces and unknown
GPU allocations. Recheck after repeated switches. Compare the affected
asset and a neighboring unchanged one before accepting a speedup.

## R8 voyage check

Serve the repository root over HTTP on a separate local origin with
a clean profile and visit /lab/wren/voyage.html?aq=0. It embeds the game
and shares that origin's save. The normal entry page loads no study assets.
Use ?paint=0 to bypass the pilot. No publication before F.

Run `node tests/tools/visual.js r8before` and `node tests/tools/wren-voyage.js`.
The latter runs fresh Chromium profiles. Review tests/out/r8-*.png outside
Git. Compare the nine matched scenes, the open and closed room, rain,
fallback and five draft renders. The lower example is a synthetic layout.
Reload a production save only in a copy. Keep the R6 and R7 control scripts.

The hidden elevation reuses two 620 × 570 RGBA surfaces (2.70 MiB
combined, excluding browser, window layers and game caches). The nine
study files total about 69 KiB raw. No new raster or runtime dependency.
The helm test counts one near-layer copy into the mirror, no idle rebuild
between samples and four rebuilds for four forced lamp toggles.

In a separate Cloud Chromium run at 390 × 844, eight consecutive pairs
of synchronous render() calls measured 4–12 ms unchanged and 63–105 ms
when flipping wrenRoom.lamp immediately before the second call. These
are CPU-side samples, excluding presentation. The normal performance
suite measures the default renderer. Profile smaller invalidation regions
before making the lamp a frequent animation. Android, sustained crossing
and total resident memory remain unverified.
