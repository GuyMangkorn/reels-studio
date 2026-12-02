# EDU-EP56-LONG — look frames fix pass for viewer check r1 (film-apply, 2026-11-30)

Input: [viewer-check-look-r1.md](../long/viewer-check-look-r1.md) (fails LF56-01, 03, 05, 06). Output: rows `EDU-EP56-ROWS-R3`, looks `out/edu56/looks/v6/` (sheet `sheet.png`), store `projects/edu/EDU/previews/ep56-w3-looks-r3/`; page rebuilt in `out/review-pages/EDU-EP56-LONG/`, not published. Round 2 is a maker self-check only ([r2](../long/viewer-check-look-r2.md)); the independent viewer check is still due.

## Changes (module `src/painted/edu56/`)

- LF56-01: `toCamera` reach replaced by an open palm out beside the face (arm `noHand` + `openHandParts` at 1.3x); left hand grips the rail; cooler removed; wall seams, rivets, extinguisher, notice board, hose, pipe; front mooring line.
- LF56-03: **staging override of the board's front close** (reason: no face-squash rig): side view at the bubble's right wall, flat palms drawn on the glass, glow animal (eye, fins, tail, feelers; `paintCritter`) outside; lens `CAM_GLASS`.
- LF56-05: `paintSlopeFore` (large crabs, worm clumps, two hagfish, a fallen rib) near the lens; tapered open ribs; new whale skull shape. The foreground layer is screen space: Boss or the scene sheet re-places it in world space if the camera moves (B56-06).
- LF56-06: **staging override** (front kneel did not read): P34 profile kneel, head to the lens, phone held out with a crossed-signal icon; near brass band left out (`noFrontBand`); thin translucent carrier bag `paintBag` outside the bubble; irregular floor light; lens `hy` 430 so the knees clear the caption band.
- Minor: LF56-02 cup 2x; LF56-07 flat trench floor, mountain fits it, thicker yellow bracket.
- SP-A stills were not re-reviewed (shared floor and bubble code only gained options).

## Anatomy check (sheet `out/edu56/looks/v6/sheet.png`; crops `out/edu56/looks/r1b/crops.png`, `out/edu56/looks/r1d/crop03.png`)

- anatomy check: LF56-01 JO: reads as a shocked man throwing an open hand up beside his face, other hand on the rail; R arm: shoulder → elbow out and down → forearm up → open palm, thumb toward the midline; L arm: shoulder → elbow down → fist on the rail top; legs behind the rail; hand line: RIGHT open, palm, fingers up and out; LEFT fist, back, on the rail; AN01–AN06, AN09–AN15 ok; AN07 ok (rail grip); sheet out/edu56/looks/v6/sheet.png
- anatomy check: LF56-03 JO: reads as a man side-on leaning to the glass, both palms flat on it; R and L arm: shoulder → elbow down → forearm up-forward → flat palm on the wall, fingers up, thumb toward him; legs cut by the frame; weight forward on the feet; AN01–AN07, AN11–AN15 ok; AN09–AN10 not visible; open: cheek and nose not flattened (B56-04); sheet out/edu56/looks/v6/sheet.png
- anatomy check: LF56-06 JO: reads as kneeling side-on, shins back on the floor, face to us, near hand holding the phone out; R arm: shoulder → elbow down → forearm forward → fingers under the phone; L arm hangs to the thigh behind the body; weight on knees and shins with a contact shadow; AN01–AN12 ok; AN13–AN15 ok; open: only three fingertips show on the phone, the far leg is hidden behind the near one; sheet out/edu56/looks/v6/sheet.png
- anatomy check: LF56-02, LF56-04, LF56-05 JO: figure drawing unchanged from v5 (records in [film-w3-1-looks.md](film-w3-1-looks.md)).
