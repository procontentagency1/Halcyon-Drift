# Making coastal art

Keep the game a static Canvas 2D site. Use code for replaceable parts and motion.
Reserve painted plates for complex scenery that benefits at normal zoom. Keep
clouds, birds, meteors, smoke, flags and reflections independent of those plates.
The [placement guide](asset-library.md#p23-window-template) owns drawing order
and attachment points. The [kit](architecture-kit.md) owns the proportions study.

## P2.3R production method

Start with [four trials](visual-feasibility.md) in a separate lab. Prove a
code-only window first and attempt the same for the full Wren cabin. Keep
geometry and room state consistent. Prefer the simplest method that passes.
Vex and Loom remain optional offline tools. No runtime changes are approved.

Use code for geometry, interaction, glazing and light. Consider isolated
illustrated details or neutral masks where the gain survives phone scale.
Use ImageGen for concept and material studies. Avoid whole interactive
facades, furnished interiors, static views in glass and baked sun or lamp
pools. Local folds and small self-shadows may stay with an object.

The three earlier A0 treatments in [visual QA](visual-qa.md) predate this
direction. Retain the Vex reproduction notes below for comparison.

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
2. Test the insert in the lab at R5 and in real gameplay at R6–R8. Clip to its bay,
   restore canvas state and preserve the procedural fallback. Decode local
   WebP before drawing. Ship only what the chosen approach needs.
3. Verify repaint on a real state change and cache reuse at rest. Repeat the
   [rendering checks](../rendering.md#p23-verification). Keep toolchains and
   test captures outside the player download.
4. Share the R9 comparison with Ardy. Wait for visual acceptance before C.
   Push tested checkpoints to visual-overhaul. Publish the isolated preview at F.
