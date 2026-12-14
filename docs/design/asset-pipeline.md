# Making coastal art

Keep the game a static Canvas 2D site. Use code for replaceable parts and motion.
Reserve painted plates for complex scenery that benefits at normal zoom. Keep
clouds, birds, meteors, smoke, flags and reflections independent of those plates.
The [placement guide](asset-library.md#p23-window-template) owns drawing order
and attachment points. The [kit](architecture-kit.md) owns the proportions study.

## A0 · One window, three treatments

Start with the upper-left bedroom in the restored Kettle. Save the unchanged
P2.2D voyage as the control. Give every candidate the same opening, frame,
curtain, bed, lamp, glass, flowers and overhang. Hold crop, illumination, time
and output scale constant. A0 is a local study outside the shipped game.

| Candidate | Produce | Question |
| --- | --- | --- |
| A | Native Canvas paths in the existing static cache | Can simple planes and colored strokes make the bed readable? |
| B | Vex ink and shade, exported as a transparent insert | Does varying line weight survive downsampling? |
| C | Canvas with light-dependent outlines and restrained, seeded wear | Can the same cues survive with fewer files and editable parts? |

Change the lamp state and replace the bed with a shelf in each. Check the
[scorecard](visual-qa.md) before deciding. If no variant passes, revise the
silhouette first. If results are indistinguishable at play size, prefer the
simpler existing path. Test Loom only if material repetition is visible. Try
one small seamless color tile or wear mask. Skip PBR maps. Defer skeletal
animation trials to P7 and sound synthesis to audio work.

## Reproduce the optional Vex check

Use a separate working directory outside the game. The trial used Node 24.22.3
and [Vex 0.1.0](https://github.com/uilianks/vex/tree/4f9d9c7ad01c8d617cb58786e1ee2de55b544178)
with resvg-js 2.6.2. Use the lockfile. No viewer server is required.

```sh
git clone https://github.com/uilianks/vex.git
cd vex
git checkout --detach 4f9d9c7ad01c8d617cb58786e1ee2de55b544178
npm ci --omit=dev --ignore-scripts --no-audit --no-fund
node bin/vex.js build showcase/hand_drawn.vx.js
```

Check the scene and animation outputs in `showcase/out`. This verifies export
only. Keep upstream examples outside the game. Record the source, exact
revision, license, authors, input rights and export settings for any adopted
asset. Preserve applicable notices including the Vex MIT credits to uilianks
and crsolver for reused code. Review dependencies separately.

## From study to game

1. Record the winning sample and reasons in the kit. Keep editable inputs,
   seed and export command with any adopted original work.
2. Test the insert in the lab at A and in real gameplay at B. Clip to its bay,
   restore canvas state and preserve the procedural fallback. Decode local
   WebP before drawing. Ship only what the chosen approach needs.
3. Verify repaint on a real state change and cache reuse at rest. Repeat the
   [rendering checks](../rendering.md#p23-verification). Keep toolchains and
   test captures outside the player download.
4. Share the B comparison with Ardy. Wait for visual acceptance before C.
   Push tested checkpoints to visual-overhaul. Publish the isolated preview at F.
