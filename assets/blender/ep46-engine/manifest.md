# ep46-engine (SET-ENGINE, ticket B46-03)

EDU-EP46 set, `build.py` writes `source.blend`. Room x +-2.5, y 0..3, z -1.9..+1.9, camera-side wall not built.

- **Objects:** `floor`, `floor-plate`, `wall`, `wall-rivet`, `wall-l/r`, `ceiling`, `beam`, `boiler`, `boiler-door`, `boiler-bolt`, `pipe` (lagged cream pipe O 0.28 at y 0.9, z 0, along x) with `pipe-strap`, `pipe-seam`, `pipe-hanger`, `pipe-flange`, `pipe-high`, `pipe-riser`, `valve` (red wheel, three spokes), `gauge` (two, tick marks and a needle, no numbers), `lamp-*` (caged lamp).
- **States:** `state-warm` holds `lamp-bulb-warm`, `state-alarm` holds `lamp-bulb-alarm` (emissive, red); the key light swap is in `EP46_ENGINE.build()`. Keep the warm key at or under 22 so the cat's black does not go brown (look frame L3).
- **License:** original work.
