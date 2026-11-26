# ep46-sea (SET-SEA, ticket B46-01)

EDU-EP46 cards route set. `build.py` writes `source.blend` (Blender 5.2.3, `Blender -b --factory-startup --python assets/blender/ep46-sea/build.py`; helpers in `assets/blender/ep46_lib.py`).

- **Contract:** metres, Blender (x, -z, y) of the three.js world. Mean surface y 0; static swells within +-0.25 m, wavelength 6-9 m, calm patch under the plank (amplitude eases in from r 1.2 to 5 m).
- **States (collections):** `state-day`, `state-dusk`, `state-legend`, each `sea-<state>` (faceted 120 x 120 m, 1.5 m facets, jitter 0.14, lighter tops by facing) and `sea-far-<state>` (flat sheet to 1500 m so the horizon never shows an edge). No ink (water); legend is pale grey-blue by its own palette.
- **Not in the file (frame-pure shapes in `src/videos/ep46-sets/sets.ts`):** plank with rock and claw-scratch directives, ripple rings, ship cards (`ship:` directive), thought bubble and "?" textures.
- **Render:** `node scripts/cards-blender.mjs EP46-SETS`; light, sky and fog from `EP46_SEA.build()`.
- **License:** original work.
