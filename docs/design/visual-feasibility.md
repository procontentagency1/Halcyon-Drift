# P2.3R0.5 · Wren window feasibility

[Results and reproduction](wren-results.md) · historical R0.5 protocol. The [E refinement](wren-refinement.md) is the current window control. See the [roadmap](../visual-overhaul.md#p23-coastal-architecture) for the active step.

Which parts need authored art to match the [new harbor](art-direction.md#p23-reference-guide)
at mobile scale? Keep the study outside the game. No winner has been selected.

Use the [measured opening](architecture-kit.md) on a cream wall with a teal
eave. Include the shadow beneath the beam, timber reveal, divided glass,
left curtain, right pendant, quilt and planter. Hold geometry, camera, seed,
light, detail budget and output size constant. Compare the clean 7616058
voyage separately from lab framing.

| Trial | Implementation | Evaluate |
| --- | --- | --- |
| A | Canvas paths only, curved folds, tapered contours, cel-shaded planes | Does the bed read without external art? |
| B | Vex-authored linework on the same parts | Does line variation survive downsampling and independent edits? |
| C | Canvas with a reusable material mask, Loom if helpful | Does texture improve wood or plaster without visible repetition? |
| D | Individually illustrated components on the same procedural shell | Do fabric and foliage blend with the common light? |

Build A first. For B–D change only the treatment under test. Record tool
revision, rights, authoring time, export settings, bytes and revision effort.
Keep upstream code and dependencies outside the site. Mark a missing trial
unmeasured. An upstream showcase cannot establish game quality.

1. Capture normal phone size in both orientations, close zoom and desktop.
   Use [matched times and devices](../rendering.md#p23-verification).
2. Switch the pendant off, exchange the bed for shelves, repaint timber,
   move the bay and restore it. Compare pixels outside the edit, allowing
   for the measured reach of light and shadows.
3. Check warm cache reuse, rebuild time, frame intervals, decoded surfaces
   and transfer size. Record offline generation time separately.
4. Apply [review criteria](visual-qa.md). Record where A suffices, where
   another method improves it and what remains unresolved. Revise the
   silhouette first if all fail. Defer production adoption until R1–R5.
