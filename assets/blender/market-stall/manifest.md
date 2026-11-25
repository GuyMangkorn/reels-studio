# market-stall

Reference set of the Blender cards renderer (`KIT-BLENDER`). `build.py` writes `source.blend`; built 25 Nov 2026 in Blender 5.2.3 as version B of the three.js/Blender token trial.

- **Contract:** metres, Blender (x, -z, y) of the three.js world; floor y 0; noodle stall x -5.8..-4.4, z -1.8..-3.6, counter top 0.8, awning 2.5. One state (`day`), no collections.
- **Objects:** `M1_floor`, `M1_wet`, `M2_stall`, `M3_awning`, `M4_counter`, `P1_bowl`, `P2_sign`, `P3_baskets`, `P4_veg`, `P5_stool`, each with `<name>_ink` except the floor.
- **Ink:** hulls and edge tubes whose width follows the distance to the camera eye (-3.2, 1.9, 2.9); a set for moving cameras fixes the width in metres.
- **Render:** EEVEE through `node scripts/cards-blender.mjs KIT-BLENDER`; light, sky and camera from `src/videos/kit-blender/index.ts`.
- **License:** original work.
