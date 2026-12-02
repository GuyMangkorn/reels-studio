# Fix pass P4: floor, whale fall, phone (EDU-EP56-LONG, fixlist R1 F23–F29, Boss, 2026-11-30)

Scope: `set-floor.ts`, `set-slope.ts`, shots C05-S03-SH04/05/07, C06-S04-SH01/03, C06-S06-SH04/05/06. No export renamed, no timing, range or cue change, nothing committed. `props-floor.ts` unchanged.

## Result

| F | State | What changed |
| --- | --- | --- |
| F23 | fixed | `paintBag`: milky see-through film, two arch handles with the water showing through, sagging round belly, quiet creases, slow sway. All floor shots and LF56-06 take it |
| F24 | fixed | Thumb size 1.45 → 0.78 (54 %), enters from the lower right, tip at `POST_BUTTON56` (1480, 720) on f162. `thumbMarks` draws nail and joint crease as `vec` over `Hands3D` (the mesh draws neither). SH06 slides it out over f0–18 |
| F25 | fixed | Bathyscaphe redrawn in the shot (`paintMemory`): cool monochrome at 45 %, dashed outline, two people. `paintBathyscaphe` (props-top) is no longer called |
| F26 | fixed | Flesh sits on the rib-to-neck bones, underside clamped to y 830, ragged edges, 2 values. It covers the front part of the skeleton only |
| F27 | fixed | `liftCam` pulls the view back and up (SH05 from f112, k 0.8; SH07 k 0.74, push now 0.38 → 0.35 m); window lower edge measured y ≤ 840; worm span 0.04–0.76 keeps plumes out of the gauge box (right end of the rib is bare) |
| F28 | fixed | `paintJoTop`: spiky crown, ears, shoulders, two arms with hands, legs, shoes, shadow; painted after the glass and silt. Width at least 150 px |
| F29 | fixed | Closed ellipse, wash disc and sparkles removed; broken soft arcs, gone by f24 |

## Evidence

- Stills (Node 22): `out/edu56/shots/p4-final/`; sheets `out/qa/edu56/p4/final-1s.png`, `final-2.png`, `bag-640.png`, `thumb-v1.png`, `thumb-crop-f162.png`, `ripple-v1.png`, `top-v2.png`, `bathy-v1.png`, `flesh-v2.png`, `root-v1.png`, `cont.png`; before sheets `before-*.png`.
- Blind read of the bag at 640 px (`bag-640.png`, maker's own read, no second viewer): "a thin white plastic carrier bag with two handles".
- Reference: store `projects/edu/EDU/references/edu56/2026-11-30_p4-carrier-bag.jpg` (Commons `Hemdchentuete.jpg`, CC BY-SA 3.0, drawing reference only).
- thumb check: JO RIGHT hand: thumb screen left (up-left), nail side to the lens; `handFacing` palm / left, ok.
- anatomy check: C06-S04-SH01 Jo: reads as a small person seen from above, standing, arms slightly out; AN02, AN03, AN10, AN14 ok; AN01/AN04 open (plan figure, the cast card has no top view); AN13, AN15 N/A at this size; sheet `out/qa/edu56/p4/top-v2.png`.
- anatomy check: C06-S06-SH05/06 Jo thumb: reads as a right thumb pressing the post button; AN03, AN07 ok; sheet `out/qa/edu56/p4/thumb-v1.png`.
- `tests/legacy-hands`, `tests/hand-gestures`: 7 pass. `tsc`: errors only in other tests, none in `edu56`. `context-map.py`: 0 uncovered.

## Not checked

- Motion between sampled frames (no draft render or Studio scrub).
- SH07 → SH08 cut: SH08 (not a P4 shot) keeps the old framing and full worm span, so the worms change size and position at the cut (`cont.png`).
