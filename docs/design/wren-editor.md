# R0.8 · Wren component editor


**Current workflow.** Editing is agent-led. This utility is optional. To build a portable copy with a static image when scripts are disabled, run `node tests/tools/wren-cabin.js` and use `tests/out/r1/editor.html`. The source page needs JavaScript and its sibling files.
Open [Studio Wren](../../lab/wren/editor.html) directly. The review UI is
in Indonesian for Ardy. The game still uses its committed rooms. Nothing
in the player entry point loads the editor.

Select a component on the canvas or in the six-item layer list. A selected
object gets priority in overlapping bounds. Use the list to pick an
obscured item. Drag to move, drag the corner to scale uniformly or use
the sliders. Arrow keys on the focused stage move by one drawing unit,
Shift by ten. The origin is the existing E layout. The scale range is
50–145%. A drag is one undo step. History holds 60 changes.

Object bounds are selection proxies. The bed and replacement shelf share
a transform. The pendant carries its light and canopy cord. Layer order
stays fixed behind the glass except for the planter. Objects can extend
behind trim. No free path editing, room collision or walkable-area edits.

Apply a W1 review code to import only the three colors, line weight,
surface density and lamp spill. Save downloads a version 1 JSON layout.
Open validates the local file and restores the scene, including hidden
layers and time. This file is for review only. History and selection are
temporary. No game save fields, storage writes or automatic upload.

Run `node tests/tools/wren-editor.js` from the repository. Set WREN_HTML
to a standalone HTML path to check an inline distribution instead.
Checks include simulated touch drag and undo, mouse edits, resize, hidden
lamp spill, W1 import, download and pixel-identical restoration, invalid
input and three viewport sizes. Compare the untouched E in the existing
lab separately. Android hardware remains untested.
