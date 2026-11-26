# ep46-hangar (SET-HANGAR, ticket B46-04)

EDU-EP46 set, `build.py` writes `source.blend`. Hangar x +-15, y 0..6, z -35..+5, camera-side wall not built.

- **Objects:** `floor` with painted lines, back wall with an open door (`door-sky` emissive, `door-frame`), side walls, `pilaster`, `roof`, `truss` every 5 m, 15 `lamp` / `lamp-bulb` (emissive bulbs; the light is `EP46_HANGAR.build()`), `crate` (0.7 m wide, x -0.258) with `blanket` (top 0.49 m), `chest` (tool chest 0.55 x 0.27 m at x 0.22, z -0.06): `hide: ['crate', 'blanket', 'chest']` for other shots.
- **Swordfish:** `sword*` objects at (3.4, 0, -12.5), yaw 0.5 rad, pale grey-green, no roundels, no marks: biplane with fixed wheels, parallel struts, tall fin, open cockpits, radial engine and a two-blade prop. Silhouette accuracy over detail (ticket).
- The hangar `alarm` state changes only the lights; the bulbs stay warm.
- **License:** original work.
