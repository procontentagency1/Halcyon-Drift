# Coastal light · R4 study

Use the existing time palette, weather and Lumora phase as inputs. At noon
light the upper-left faces. Cast a short shadow down and right from the eave
onto plaster, deepen the recess and leave a cool reflected edge under the sill.
Use warm contours and separate lit, middle and shadow values. Soften distant
contrasts. Avoid a uniform dark outline around everything.

Build static contacts into component caches. Update directional shading at
measured light bands. Keep lamp state independent of daylight. Its core,
local pool and projected halo must share the same anchor and switch together.
Let the quilt receive light behind the glass. Render the lit near scene once
and reuse it for water. Keep the HUD outside the grading pass.

Check noon, amber dusk and cool night with the lamp both on and off. Inspect
a changed door finish, a moved cabin and a sailing reflection. Check phase
visibility, cloud drift and reduced motion. Profile any new compositing pass
before adoption. No per-frame pixel reads or full-screen window layers.

## R4 proof and limits

Treat the existing lab bands as inputs. Separate stable contact at a joint
from projected shade on a receiver and the movable lamp pool. Use the
eave, sill and bed as the first receivers. Check the lit edge of the
frame, cooler underside, falloff on the quilt and unchanged surrounding
wall beyond the lamp reach. Hide and move the lamp as well as switching it
off. No detached highlight or baked halo should survive.

Check material identity through all three times at two detail levels.
Compare warm cache hits and layer invalidation for lamp, furniture and
light-band changes. R4 is a lab proof. Carry the game's existing weather
and moon phase into integration and verify the single reflection pass
at R8. Defer elaborate occlusion, moving penumbrae and leaf transmission
until the composition and costs warrant them.
