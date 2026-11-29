# EDU-EP54-SHORT build notes

## W3.1 Film look pass (2026-11-29, on EDU-EP54-BRIEF-R1 / EDU-EP54-BOARD-R1; base `5b7a65c8`, uncommitted)

**Status:** thumbnails and look frames painted for all three locations; not user-approved; viewer check not yet run. Renders: `sh scripts/edu-series/ep54/short/render-looks.sh r1` → `out/edu54/looks/r1/` (caption-free: `out/edu54/looks/r1-nocap/`). Sheet viewed: `out/edu54/looks/sheet-r1-all.png` (270 px, 11 stills); LF-LIFT at 540: `out/edu54/looks/lf-lift-v8-540.png` (same picture as r1).

### Decisions (Film, look pass; apply to the scene-sheet pass)

- **LF54-01 — CAM-OTS goes over Tee's LEFT shoulder; TEE-M moves to (+0.15, 0, -0.15).** With BOARD-R1's lens from his right (0.36, 1.52, 0.55, yaw -12), his raised RIGHT arm lay on the line of sight to the reflected face (sheets `sheet-lift-v1.png`, `lf-lift-v1-540.png`: the real forearm crossed the reflected face). The geometry has no fix from the right side of the car: from the right, the line to the reflection passes through his right elbow (worked in the look pass). Built: thumbnails `CAM_OTS_0` = pos (-0.48, 1.52, 0.62), yaw +22, pitch -2, f 950, hy 900; LF-LIFT `CAM_OTS_LF` = (-0.48, 1.52, 0.68), yaw +18, pitch -2, f 1250, hy 860. The reflection is screen left, real Tee is the dark back figure at screen right. Every CAM-OTS shot (B01-SH04, B03-SH01, B04-SH01) and the brief's spike acceptance ("real head right edge ≤ x 270") need this mirrored layout at W4 timing: the real head is now at the RIGHT edge.
- **LF54-02 — CAM-LOBBY-WIDE as built:** (0.3, 1.6, 1.0), yaw -3, pitch 0, f 820, hy 760. BOARD-R1's estimate (0.8, 1.6, 4.0, f 900, hy 980) gave about 280 px figures in empty floor and ceiling, with the crowd's heads in the caption band.
- **LF54-03 — CAM-CAR as built:** A = (-3.4, 2.2, -1.6), yaw 72, pitch -24, f 950, hy 760 (driver's side). Car `CAR_AT` (-0.22, -2.61), heading 25°, rear LEFT corner at the pillar face. The camera is moved into car space (`carCam`) because the kit sedan's back-face culling reads the raw camera position (`YCam.body` would cull wrongly).
- The hair-smooth pose is kit **P04** for both the reflection and the real figure. A world-arm attempt (`HAIR_ARM`, exact targets) drew the upper arm 1.47× the forearm with a world elbow (v4). With the kit's two-bone solve the arm went straight up and read as "hand raised" (v5). Kept in `set-lift.ts` for Boss, unused.
- Indicator digit in the mirror is **`8`** (symmetric under the mirror). BOARD-R1 does not name the floor for the flash-forward: an open item for the scene-sheet pass.

### Thumbnail recommendations (for the viewer check; fast lane)

- LIFT: **C** (warm walls, cool glass: the mirror is the one cool bright surface, UT02). LF-LIFT is painted from C on a tighter lens.
- LOBBY: **A** (paper grain and vignette frame: reads as "a told story" against the lift). LF-LOBBY is painted from A.
- CARPARK: **A** (driver's side, crooked across the line, Tee visible in the window). LF-CARPARK is painted from A.

### Measured

- caption-zone, band 1090:1344, caption-free LFs: LF-LIFT mean 0.626 / p95 0.931 (fail); LF-LOBBY 0.740 / 0.894 (fail); LF-CARPARK 0.489 / 0.611 (fail). All three bands are bright and busy, so the Editor needs a shade under EC rules.
- LF-LIFT (540 px view ×2): reflected head about x 420–660, y 630–890 (about 260 px tall, target 250); reflected hand on the crown about (630, 700); the real head's left edge is at about x 710; reflected face above y 1060. These are read from the 540 px view, not logged numbers: the `LOOK54` console log is not forwarded by stills.mjs.
- LF-LOBBY: crowd heads about y 760–820. LF-CARPARK: Tee's head in the driver's window about y 660 (above the band), the car body crossing the band.

### Anatomy check records (sheet `out/edu54/looks/sheet-r1-all.png`; LF-LIFT also `out/edu54/looks/lf-lift-v8-540.png`)

- anatomy check: LF-LIFT / TH-LIFT-A–C TEE (reflection, mirrored front card, P04): reads as a man smoothing his hair at the mirror; his RIGHT arm (painted screen right, as BOARD-R1 specifies for a reflection): shoulder → elbow up and out → hand flat on the right side of the crown; his LEFT arm hangs beside the hip with the steel watch above the hand; legs cut by the mirror's lower edge; weight on both feet (feet out of the glass). AN01–AN14 ok; AN15 open (the elbow was not judged on a 2x crop at r1); AN10 N/A (feet not in frame).
- anatomy check: LF-LIFT / TH-LIFT-A–C TEE (real, back view, P04): reads as a man seen from behind with his right hand on his head; his RIGHT arm is on screen right (back view, AN06 ok), elbow out toward the frame edge (LF: out of frame); LEFT arm hangs at screen left, hand at the crotch line; feet out of frame. AN01–AN14 ok; AN15 open (no 2x crop); AN10 N/A.
- anatomy check: LF-LOBBY / TH-LOBBY-A–C crowd (8 kit people, P01 / P03, back and back three-quarter views): read as office workers standing and waiting at the lift doors; arms hang or are crossed; feet planted with contact shadows; weight on both feet. AN01–AN14 ok at 270 px; AN15 open (no crops). Faces are hidden (back views), so the `angry` expression does not read. That is fine for the look; B02-SH01's watch-tap snap is a W5 build.
- anatomy check: LF-CARPARK / TH-CAR-A–B TEE (driver, head and shoulders through the glass): reads as a driver turned toward the rear; no arms visible. AN11 ok (the head is turned within the shoulder line); the other items are N/A (body hidden by the car). Open: BOARD-R1's action line (RIGHT arm over the passenger seat, looking over the RIGHT shoulder) is left-hand-drive logic. A Thai car is right-hand drive, so the passenger seat is on his LEFT: the scene-sheet pass decides.
- thumb check: reflected and real RIGHT hand: kit P04 plain oval mitten, no thumb lobe drawn (palm flat on the hair). Thumb side N/A; recorded as a limitation, not a pass.

### Open items

1. Viewer check (`film-apply`) on the thumbnails, then the coordinator adds `looks` to review-rows.json (this pass did not edit it).
2. LF-CARPARK: the rear bumper on the pillar does not read (the pillar stands behind the car's rear); restage the lens toward the rear quarter in the scene-sheet pass or at W5.
3. LF-LOBBY: the lower third is empty cream floor; the vignette rings show straight inner edges (reads as a page frame). Polish at W5 if the user wants it softer.
4. LF54-01 changes the CAM-OTS side for every OTS shot: the storyboard and the brief need a change-log line at the next Film pass (not edited here: review-rows.json is being written in parallel).
5. Mirror sheen streak is too faint to read at 270 px (kept low on purpose, DF-20261030-painted-glass-sheen-veil); B01-SH01's "sheen crosses the mirror in 20 frames" needs a stronger, animated pass at W5.

## Viewer check, looks R1 (`film-apply`, 29 Nov 2026)

Fresh invocation, did not paint. Pictures read before the brief: `out/edu54/looks/r1/` and `r1-nocap/` (LFs at 540 px, thumbnails at 360 px, one crowd crop of LF-LOBBY). No `viewer-check.py` bundle was given, so no `verdicts.json` was recorded. Stills only; nothing painted. Classes P/A/H/R, severity C/M.

### Thumbnail picks

- Lift: **TH-LIFT-C** (warm walls against the cooler mirror separate the pane best; it matches LF-LIFT). All three share the reflection/real mismatch below.
- Lobby: **TH-LOBBY-B** (plain). A and C carry hard-edged nested rectangles that read as a rendering fault. This differs from Q4's recommendation (A); a soft vignette would be a later option. M: C's brighter lamps read better.
- Car park: **TH-CAR-A** (car and driver read; B cuts the car off, hides the face and has a large blank slab at left).

### Blind read and verdicts

- LF-LIFT: **fail**. Reads as a man in a white shirt fixing his hair, seen through a doorway or window, with a different, darker man in a grey jacket in front.
- LF-LOBBY: **fail**. Reads as people waiting at two lifts (UT01 ok) inside a boxed page frame.
- LF-CARPARK: **fail**. Reads as a red sedan with a driver looking back; not as bad parking.

### Fix list

- F1 R C LF-LIFT, TH-LIFT-A–C: the real Tee does not match his reflection (skin, shirt white against grey, hair shape), so they read as two people. **needs film** (BOARD-R1 asks for a dark silhouette; how dark and how matched is a look decision).
- F2 R C LF-LIFT: the real Tee's raised RIGHT arm is out of frame, so the matching gesture that proves the mirror is lost (the thumbnails keep it); the reflected elbow also runs into the real head's ear. **needs film** (reframe CAM-OTS).
- F3 R C LF-LIFT: no mirror surface cue at 270 px; the pane reads as an opening (open item 5, stronger sheen or edge). **needs film**.
- F4 R C LF-LOBBY: remove the hard-edged vignette rectangles (use the TH-LOBBY-B plain treatment). Named change.
- F5 A C LF-LOBBY, TH-LOBBY-A–C: the far-left (blue) and middle (teal) workers show a forearm and hand drawn across their backs; with a featureless head the teal one also reads as a faceless front view. Change both to arms down (P01). Named change. This overrides the "arms hang or are crossed ... AN ok" record above.
- F6 R/H C LF-CARPARK, TH-CAR-A–B: the rear bumper does not touch the pillar (it stands behind, unrelated) and no bay lines show the car crooked across two bays, so "bad parking" does not read. **needs film** (restage lens, car and lines).
- F7 storyboard error, B03-SH07 action line: Thai cars are right-hand drive, so the passenger seat is on the driver's LEFT. It should be LEFT arm over the passenger seat back, RIGHT hand on the wheel, looking over the LEFT shoulder, not the mirrored version written. **needs film**. The painted driving side itself is correct: front is at screen right, the visible side is the car's right, and the driver sits there.

### Minor (row notes, no fix round of their own)

- LF-LOBBY: lower third is empty cream floor; six workers visible where BOARD-R1 says eight.
- LF-LIFT: expression reads as a mild smile, not "eyebrows up, lips pursed"; caption covers the reflected lower hand and lanyard; real Tee's hanging arm looks like a separate pill at the shoulder; mitten hands with no thumb at close range (UT14).
- LF-CARPARK: empty foreground floor, car nose cropped, no arm or wheel visible.
- All three: flat fills and few props (UT12); if the user wants set detail, **needs film**.

### Fit to show the user

None of the three look frames yet (each has a C). Thumbnails: TH-CAR-A and TH-LOBBY-B are usable as direction picks (TH-LOBBY-B after F5); TH-LIFT-C only with F1 stated.

## Viewer-check fix round 1 (Film, 29 Nov 2026)

On the viewer check above (F1–F7), BRIEF-R1 / BOARD-R1 plus the change-log lines added this pass; uncommitted, nothing archived. Renders: `sh scripts/edu-series/ep54/short/render-looks.sh r2` → `out/edu54/looks/r2/` (all 11), caption-free LFs `out/edu54/looks/r2-nocap/`. Sheets viewed: `out/edu54/looks/sheet-r2-all.png` (270 px, 11 stills), `out/edu54/looks/lf-lift-r2-540.png`, `out/edu54/looks/lf-fx5-540.png` (LF-LOBBY at 540; same code as r2), `out/edu54/looks/lf-car-fx3-270.png`; 2x crops `out/edu54/looks/crop-lift-r2-elbows.png`, `out/edu54/looks/crop-car-fx3.png`. Intermediate tries fx1–fx5 stay in `out/edu54/looks/` (not for review).

### Decisions

- **LF54-04 — LF-LIFT lens and TEE-M:** `CAM_OTS_LF` = pos (-0.46, 2.10, 0.64), yaw +22, pitch -19, f 1000, hy 760 (a high over-the-shoulder, eye 0.30 above his head top); TEE-M (+0.22, 0, -0.15) (was +0.15; raised RIGHT elbow 0.03 m inside the right wall). The height drops his real head below the reflected face and the wider offset moves his image left of his head, so the reflected elbow clears his head (2x crop) and f 1000 keeps his real raised RIGHT arm in frame. Rejected: eye 1.52 at f 1250 (r1: real arm cut, elbow on his ear); eye 2.02 at x -0.30 (fx1/fx5: real head over the reflected elbow); f 1060 (fx4: mirror's top-left corner cut). The thumbnails keep `CAM_OTS_0` (picks, not reframed). W4 carries this lens family into B01-SH01, B01-SH04, B03-SH01 and B04-SH01, or records why a shot differs.
- **LF54-05 — LF-CARPARK lens:** `CAM_CAR_LF` = pos (0.6, 2.45, 2.6), yaw -12, pitch -30, f 1000, hy 1000: high in the aisle in front of the bay pair. The car's rear-left corner (world (1.46, 0.5, -4.30)) meets the pillar face at the car's right silhouette with nothing in front of the contact; bay lines 0.14 m wide; the pillar carries yellow and black bands on its lower 1.2 m and fresh red paint at the contact. Rejected: the passenger side (+x) lenses: the pillar's own body hides the corner (probe), and a side view of a 4.5 m car does not fit 9:16.
- **Tale styling:** plain painted (viewer-check pick TH-LOBBY-B). `LF-LOBBY` uses `taleLabel` (label `เรื่องเล่า`, grain 0.05), no vignette. TH-LOBBY-A/C keep the vignette as records of the rejected options.

### Per fix

- **F1** (`set-lift.ts`): the real Tee's tint went from 0.6 toward `#2c2420` to 0.16 toward `#5a4a40`, so he has the same white shirt, skin and brown hair as his image, one value step down.
- **F2** (`look.tsx`, `set-lift.ts`): LF54-04. Both raised RIGHT arms are whole in frame; the reflected elbow is clear of the real head; his feet and contact shadow show.
- **F3** (`set-lift.ts`): the r1 sheen band ran upward out of the glass (clipped to nothing). Now there are two bright diagonal streaks in the glass's upper-left corner and one in its lower-left, all off the reflected face and body (DF-20261030-painted-glass-sheen-veil), plus a bright bevel inside the top and left edges and a cool line inside the bottom and right.
- **F4** (`look.tsx`): no vignette rectangles on LF-LOBBY.
- **F5** (`set-lobby.ts`): every crowd member P01 (arms down). woman-ponytail (-0.95, 0, -1.2) and woman-tied (1.1, 0, -1.3) moved in from x ∓2.3, so eight are placed in frame (man-crop is mostly behind woman-ponytail, woman-long partly behind woman-tied).
- **F6** (`set-carpark.ts`, `look.tsx`): LF54-05.
- **F7** (`set-carpark.ts`, storyboard B03-SH07, brief INSERT-CARPARK): Tee faces car-space (-0.30, -0.95) (back over his LEFT shoulder, the face in three-quarter toward the rear); LEFT arm aimed at the passenger seat back (car (-0.30, 1.02, -0.30), `exact`). RIGHT hand on the wheel is hidden by his body.

### Blind read against the viewer-check wording (r2, 270 px)

- LF-LIFT: a man in a white shirt smoothing his hair at a lift mirror, seen from behind and above; the man in the mirror is the same man making the same gesture. The pane reads as glass (streaks, bevel, frame). Pass on F1–F3.
- LF-LOBBY: office workers waiting at two lifts, plain painted, no frame; all arms hang. Pass on F4–F5.
- LF-CARPARK: a red car parked crooked across the yellow bay lines, its rear against a striped pillar; the driver looks back. Pass on F6–F7.
- This is the maker's read, not the viewer check; a fresh `film-apply` check is still due.

### Measured

- caption-zone, band 1090:1344, `r2-nocap`: LF-LIFT mean 0.618 / p95 0.842; LF-LOBBY 0.669 / 0.892; LF-CARPARK 0.605 / 0.611. All fail as at r1: the Editor shades under the EC rules.
- LF-LIFT (full res, read from the 540 view and the crop): reflected head about y 580–740 (about 160 px tall; BOARD-R1's 250 px target is not met at this lens, the cost of keeping the real arm in frame); reflected elbow about (630, 700), real head top about (690, 670) with its left edge about x 615 at y 800; real raised elbow about x 960.
- Probe (scratch `lift.ts`, `car.ts` through `camPoint`): head proxies 0.2 m wide; the kit head paints about 110 px wider and 70 px higher than the proxy at this lens, so the probe was only used for direction.

### Anatomy check records (sheet `out/edu54/looks/sheet-r2-all.png`; crops `crop-lift-r2-elbows.png`, `crop-car-fx3.png`)

- anatomy check: LF-LIFT TEE (reflection, mirrored front card, P04): reads as a man smoothing his hair at the mirror; R arm (screen right in the image): shoulder → elbow up and out → hand flat on the right side of the crown; L arm hangs beside the hip, steel watch above the hand; R and L legs: hip → straight → feet cut by the mirror's lower edge; weight on both feet. AN01–AN15 ok (AN15 on the 2x crop: the elbow cap is one round curve); AN10 N/A.
- anatomy check: LF-LIFT TEE (real, back view, P04): reads as a man from behind with his right hand on his head; R arm on screen right (back view, AN06): shoulder → elbow out to the right at head-bottom height → hand on the crown's right side; L arm hangs at screen left; legs straight to both feet on the floor with a contact shadow; weight on both feet. AN01–AN15 ok. Limitation (minor, as r1): the hanging L upper arm reads a little as a separate pill at the shoulder.
- anatomy check: TH-LIFT-A–C TEE (reflection and real, P04): as LF-LIFT; on `CAM_OTS_0` with TEE-M +0.22 the real raised elbow is cut at the right edge in A and C (thumbnails only). AN01–AN14 ok; AN15 not judged (no crop).
- anatomy check: LF-LOBBY / TH-LOBBY-A–C crowd (8 kit people, P01, back and back three-quarter views): read as office workers standing and waiting at the lift doors; both arms hang beside the torso, wrists at the crotch line; legs straight, feet planted with contact shadows; weight on both feet. AN01–AN14 ok; AN15 N/A (no bent elbow or knee). Replaces the r1 record (F5).
- anatomy check: LF-CARPARK TEE (driver, head, shoulders and LEFT arm through the windscreen, P01 body turned to car (-0.30, -0.95)): reads as a driver twisted to look back toward the rear, his arm reaching toward the passenger side; L arm: shoulder → elbow nearly straight → hand at the passenger headrest height; R arm hidden; head turned within the shoulder line (AN11 ok). AN01–AN06, AN11, AN13–AN14 ok; AN07 open: no passenger seat is painted, so the hand rests on nothing visible (W5: Boss adds the seat back from `sedan-cabin.ts` or a seat shape); AN08–AN10 N/A (seated, body hidden); AN15 not judged (arm nearly straight).
- anatomy check: TH-CAR-A–B TEE: the same pose through the r1 lenses; head and arm only. AN11 ok; AN07 open as above.
- thumb check: every hand in these frames is a figure-scale mitten (UT14) with no thumb lobe (P04 palm on the hair; P01 hanging; the driver's hand). Thumb side N/A; recorded as a limitation, not a pass.

### Open items

1. A fresh viewer check (`film-apply`) on r2 before the coordinator shows the looks to the user; the page is rebuilt (`out/review-pages/EDU-EP54-SHORT/index.html`, rows `EDU-EP54-ROWS-R2`), not published.
2. Archive `out/edu54/looks/r2/` and `r2-nocap/` (`store.py archive --kind looks`) before the worktree is removed; the coordinator's call (not done here, as asked).
3. LF-LIFT reflected head at about 160 px against BOARD-R1's 250 px target; the W4 timed OTS shots may push in once the hook frame has passed (the real arm need not stay in frame after B01-SH01).
4. The driver's LEFT hand needs a visible passenger seat back (AN07 open), W5 Boss.
5. Minor notes still open from the viewer check: LF-LIFT expression (mild smile, not "eyebrows up, lips pursed"), mitten hands at close range, LF-LOBBY's empty lower third, LF-CARPARK's empty floor under the caption, flat fills (UT12).

## Viewer check, looks R2 (`film-apply`, 29 Nov 2026)

**Result: pass (11 M noted).** Fresh invocation, did not paint. Pictures read blind before any notes: `out/edu54/looks/r2/LF-LIFT.png`, `LF-LOBBY.png`, `LF-CARPARK.png`; then one 2-up crop of `r2-nocap` (car, lift figures) and one lobby crop (middle worker). Thumbnails not re-checked. No `viewer-check.py` bundle, so no `verdicts.json`. Nothing painted, no rows edited.

- LF-LIFT: **pass**. Reads as a man behind-view in a lift, hand on his hair, facing the mirror that shows the same man.
- LF-LOBBY: **pass**. Reads as a group of office workers standing and waiting at two lifts.
- LF-CARPARK: **pass**. Reads as a red sedan crooked over a bay line by a striped pillar, driver turned toward the rear (the reversing is carried by the caption).

Against the r1 list: F1–F5 fixed in these frames (matching man and gesture, glass cues, no vignette, arms down). F6 fixed enough: line under the car reads; the bumper-to-pillar contact is weak. F7: the painted driver looks back; side of the arm not provable without a seat (AN07 stays open).

M notes (row notes, no fix round):

- LIFT M1 A: real man's hanging upper arm reads as a separate pill at the shoulder.
- LIFT M2 R: watch on the reflection's wrist, none visible on the real wrist.
- LIFT M3 A: mitten hands with no thumb at close range (UT14); mild smile in the reflection.
- LOBBY M4 R: two soft discs in the top corners read as stray circles.
- LOBBY M5 A: middle worker's hair is near his skin colour, so the head reads blank at first.
- LOBBY M6 R: all eight stand identically; empty upper wall and lower floor (UT12).
- CARPARK M7 A: driver reads at first as facing the wrong way, reaching at nothing (no seat back or wheel; AN07).
- CARPARK M8 H: wheels sit outside the body with no arches.
- CARPARK M9 P: stacked hard-edged shadow rings spread far past the car.
- CARPARK M10 R: rear contact with the pillar is hard to see.
- CARPARK M11 R: flat wall and large empty floor (UT12).

Fix list (one line): none required; if the user asks, start with the driver's seat back (M7), then wheel arches and shadow (M8, M9).

## Voice lock (Editor, 29 Nov 2026, W4.2)

- `EDU-EP54-VOICE-R1`, record and check-by-ear list in [short/voice.md](short/voice.md). Logs `out/logs/ep54-l17.log`, `ep54-lock.log`, `ep54-store.log`.
- An earlier run stopped at L14 t2 on the 100-requests-per-day limit (`out/logs/ep54-gen2.log`); L14 uses t1. L17 was made with one later call.
- `out/ep54/voice/dry-track.wav`, `dry-build.py`, `dry-measure.json` are the superseded stand-in assembly (L17 was an L13 take); do not time from them.
- Open: W4.3 by ear; Film retimes from the measured table (W5.1).

## W5.1 Film timed scene sheets (29 Nov 2026)

`EDU-EP54-BOARD-R2` ([storyboard](short/storyboard.md)) on `EDU-EP54-VOICE-R1`, base `5b7a65c8` + uncommitted EP54 files; brief change-log line added. Text pass: no frame rendered, nothing painted, review-rows.json not touched (rows for R2 are the next `film-apply` pass).

### Decisions (detail in the storyboard change log)

- **SS54-01 timing:** durationFrames 1795 (track 59.82 s). Cuts three frames before each line; B01-SH01 cuts on "บานใหญ่" (47); B03-SH06 → SH07 at 1437 on an unpaused word boundary (estimate, D9 for the Editor). Wipes [317, 329) and [942, 954).
- **SS54-02 (closes D3):** true reflection everywhere. At the OTS lens (eye 2.10) the reflected indicator's sight line meets the mirror plane at y 2.14, above the glass top 2.10, so the `8` of the look pass is not in frame (look-pass open item closed). Landing dispenser and plant moved from x −0.85 (hidden by the reflected door wall: probe `in_mirror` false) to x −0.25 (visible, reflected about (215, 800)). Readable digits only in direct views.
- **SS54-03 (closes D4)** and **SS54-04 (closes D5):** see the projection table below.
- **SS54-05:** TEE-M (+0.22, 0, −0.15) in every block; mirror-side shots at TEE-M put Tee screen left. Two reverse-cut position cheats recorded (B01-SH03 → SH04, B03-SH01 → SH02); the real man keeps screen right across both.
- **SS54-06–12:** Nun boards from z 1.20; ding inside Nun's pause in B03-SH04 so the doors are open for B03-SH05; CAM-LANDING on the +x side in near profile (Tee off-screen); Muzak out from the thunk to L19; `11` flip saved for the chime; watch raised to 1.30 m; owner's quote in his LEFT hand.
- Build reclassified hard: B01-SH04 (arm raise + face), B02-SH05 (lobby reflections + tie), B04-SH01 (step + comb). Totals: 12 hard, 10 easy.

### Projections (card model = feet projected, card height × `camUnit` at the feet, as `paintFigureAt`)

Scratch port of `ycam.ts` (not committed). Validation: LF-LIFT reflected head top 579 proj. / 580 measured, chin 753 / 740; real head top 676 / 670, left edge 623 / 615. Cross-check: `scripts/shot-projection.py` (vfov 99.04, shift −0.0417 for hy 880) gives B01-SH03 IND (594, 611) and COP `9` (315, 1030), identical.

| Camera (shot) | Lead | Face / key point (y) | Fix |
| --- | --- | --- | --- |
| CAM-OTS (B01-SH01, SH04, B03-SH01, B04-SH01) | real 1113→1187 px | reflected chin 753→759; real chin 954→976 | LF54-04 lens + push 0.10 m |
| CAM-MIRROR-CLOSE (B01-SH02) | head 575 px | chin 994→1012 | cam x 0.22 (centre on TEE-M) |
| CAM-MIRROR-MED (B01-SH03, B04-SH04) | 1740 px card | chin 1022 (end 1046 / 1040) | cam x 0.12, hy 880; watch 1.30 m (was y 1183) |
| CAM-SIDE (B01-SH05) | 822→851 px | chin 960; IND (895, 533) | yaw 90, pos (−1.75, 1.35, 0) (BOARD-R1 lens had IND at x 1206, off frame) |
| CAM-LOBBY-WIDE (B02-SH01, SH06) | 589–682 px | heads top 729–760 | as built (LF54-02) |
| CAM-OWNER (B02-SH02) | 776→877 px | chin 1004→1017 | quote to LEFT hand |
| CAM-NEWBIE (B02-SH03, SH04) | 784→898 px | chin 1011→1025 | hy 880 (920 gave 1065) |
| CAM-MIRROR-WALL (B02-SH05) | 577 px | reflected chin 789 vs real top 783 | eye 2.40, pitch −16 (eye 1.5: real heads over the reflections) |
| CAM-MIRROR-MED (B03-SH02) | Nun 1191 px | Nun chin 1033 | hy 610 (980 gave 1403) |
| CAM-MIRROR-TWO (B03-SH03) | Nun 1013 px | Nun chin 1033→1037 | eye 1.22, hy 800→790 |
| CAM-MIRROR-TWO closer (B03-SH04) | Nun 1333 px | Nun chin 1032→1033 | hy 720→700 |
| CAM-OTS-NUN (B03-SH05) | reflected Nun 714 px | reflected chin 1014 | hy 860 |
| CAM-LANDING (B03-SH06) | Nun 681–722 px | chin 1029–1035 | +x side, yaw −80, hy 920 |
| CAM-CAR (B03-SH07) | driver head | chin about 745 | as built (LF54-05) |
| CAM-MIRROR-MED (B04-SH02) | 1971 px card | chin 1029; `9` at (461, 932) | cam x −0.10, hy 880 |
| INSERT-COP (B04-SH03) | — | button `9` y 1033→1048 | f 900, eye 1.40, hy 760 |

### Anatomy check records

None new: this pass rendered no frame. Action and hand lines are written in every block (anatomy-check section 1, hand-drawing sections 1–3); the record lines are due on Boss's plates. Standing records: the look-frame lines above (fix round 1, sheet `out/edu54/looks/sheet-r2-all.png`). Open carried: AN07 on the B03-SH07 driver until the seat back is painted (D6); M1 hanging upper arm (D8).

### Open items

1. D9: Editor confirms the B03-SH06 → SH07 cut on the waveform.
2. D1, D2, D6, D7, D8 for Boss (G1–G5 batches in the storyboard).
3. Review rows for BOARD-R2 (`film-apply`; review page: pending).
4. Archive `out/edu54/looks/r2/` before the worktree goes (look-pass open item 2, still open).

### Proposal (TL; not applied, user reviews)

- `scripts/shot-projection.py` projects points through a principal point at the frame centre, so a painted shot needs `shift` for `hy` and cannot reproduce kit card heights. Proposed: a `--ycam` input (`x, y, z, yaw, pitch, f, hy`) and a `cards` block (ground point + height → top, eye, chin y via `camUnit`), the model validated here against LF-LIFT. Second time a scratch projector was written for this episode (BOARD-R1 `proj.py`, W5.1 `proj54.py`).

## W5.2 Boss hard batch (29 Nov 2026, on EDU-EP54-BOARD-R2 / VOICE-R1; base `5b7a65c8`, uncommitted)

Built: all 12 hard shots (B01-SH01, SH02, SH03, SH04, B02-SH05, B03-SH02, SH03, SH04, SH05, SH06, B04-SH01, SH04) as plates, one file per shot
(`src/painted/edu54/shots/<ID>.ts`, inventory `shots/hard.ts`), QA entry `src/painted/edu54/shots-index.tsx` (`EDU54S-<shot>`, shot-local
frames). Render: `sh scripts/edu-series/ep54/short/render-shots.sh <v> ["ID:f,f" ...]`; measure: `npx tsx scripts/edu-series/ep54/short/measure-shots.ts`.
Stills only (no draft-cut video render: that is W5.3 with the Editor). Captions not drawn (Editor's). Fix pass count: 1 of 2 used on every group.

### Dependencies built

- **D1 mirror helper** — kit `src/painted/kit/mirror-plane.ts` (new file, additive; no pinned output changes): `paintInMirror` paints the
  scene painter through the camera reflected in the plane (`mirrorCam`), x-flipped and clipped to the glass, so figures come out as the opposite
  view mirror-reversed with no hand reversal (VD54-05, SS54-02); `glassCues`, `clipTo` (moved from set-lift, which keeps its own copy for the look frames).
  Used by the lift (`paintOts`) and the lobby (B02-SH05): second use, ENV-P01.
- **D2 wheelchair** — kit `src/painted/kit/wheelchair.ts` (new): chair at any yaw (front, back, profile follow from the lens), push rims, spokes
  turning with `spin = travel / 0.31`, depth items sorted with the sitter (`paintChairScene`), contact shadows. Rim grip at about 0.57 m
  (`rimGrip`): the board's "0.72 m" is above the top of a Ø 0.62 wheel, so the hands sit on the rim's top-front.
- **D6 props** — `lift-world.ts`: steel watch at a raised wrist (`paintWatch`), comb (`paintComb`), landing floor 5 dispenser / floor 9 plant at
  x -0.25, landing numeral, two-digit indicator, centre-opening doors, the lift's landing face; lanyard and hanging-wrist watch stay `cast54.teeExtras`.
- **D7 poses** — `shots54.ts HANDS` (five-finger, kit mid-hands): `new: hair-stroke` (crown, temple), `new: watch-tap` (watchL fist + tapR
  point), `new: comb-offer` (grip); `new: hair-smooth` in the OTS = kit P04 with `armBetween` (P01 -> P04 eased per lens). `new: tie-straighten`
  = world hand targets on man-crop (mittens). `new: point-wall` and `new: raise-hand` belong to easy shots (not built).

### Decisions

- **B54-01:** mirror-side lenses draw Tee as a front card facing the lens (eyes up for "glares at the indicator"). The board's "TEE-D facing
  +z" contradicts its own hand, shoulder-turn and face lines in B01-SH03, B03-SH03, B04-SH04 (all front-card readings). Film to confirm.
- **B54-02:** one world painter for every lift lens (`lift-world.ts`), reflections through D1; frame 0 matches LF-LIFT r2 (measured: reflected
  top 570 / chin 743 / head x 510 vs look 579-580 / 753 / 510; real top 662, chin 939, head x 747 vs 670 / 954 / 747).
- **B54-03:** landing numeral moved to x -0.55, y 1.75 (board x 0.25 put it behind Nun's head in B03-SH04; now beside it, `9` reads).
- **B54-04:** B02-SH05 eye 2.60, pitch -19 (board 2.40 / -16: real heads covered the reflected chins about 90 px).
- **B54-05:** B03-SH05 eye 1.42, hy 840 (board 1.32 / 860): her real head still covers most of the reflected Tee (open item 3).
- **B54-06:** B03-SH06 occlusion: figures painted over the landing face only on the doorway side of the near jamb (a z-switch drew her through the wall at local 0).
- `NUN` = kit `woman-bob` in her catalog outfit (no wardrobe named in the board).

### Measured (measure-shots.ts, 1080 x 1920 px; refl head x un-flipped)

| Shot / f | Lead | Face (top / chin) | Acceptance |
| --- | --- | --- | --- |
| B01-SH01 f0 / f46 | real Tee back, top 662 -> 665 (card to the frame bottom, > 1200 px) | refl 570/743 -> 568/748 | chin ≤ 780 pass; elbow in frame (sheet) |
| B01-SH02 f0-24 | head 390 -> 372 top | chin 962 -> 977 | ≤ 1015 pass |
| B01-SH03 f0-66 | head top 565 -> 538 | chin 998 -> 1000 | ≤ 1050 pass; `3` and lit `9` read (sheet) |
| B01-SH04 f0 / f81 | as B01-SH01 | refl chin 743 / 748 | f81 = f0 frame (sheet) |
| B02-SH05 | crowd, about 560 px per standing figure (wide; board 577) | — (no anchors logged for lobby) | reflections above real heads after B54-04 (sheet) |
| B03-SH02 f0-50 | Nun 586 top at stop | Nun chin 806 -> 1006; Tee chin 711 -> 720, head x 1158 -> 1310 | Nun ≤ 1040 pass |
| B03-SH03 f20 / f57 | Nun top 650 / 632 | Nun chin 988; Tee chin 693 / 677 | pass |
| B03-SH04 f0-71 | Nun top 537 -> 499 | Nun chin 974 -> 970 | pass |
| B03-SH05 f0-154 (v2 lens) | real Nun head top 641 | refl Nun chin 983 -> 955 | ≤ 1060 pass (v3 lens adds about +40, unmeasured) |
| B03-SH06 f0-37 | Nun seated card about 700 px | chin 993 -> 1002 | pass |
| B04-SH01 f0-87 | real top 668 -> 665 | refl chin 764 -> 748 | ≤ 780 pass |
| B04-SH04 f0-120 | head top 565 -> 512 | chin 998 -> 991 | ≤ 1045 pass; `11` lit at f110-120 (sheet) |

### QA sheets (viewed, 270 px tiles; file names carry shot ID and shot-local frame `f`)

- `out/edu54/shots/v2/sheet-G1-ots.png` (B01-SH01 f0, f46; B01-SH04 f0, 15, 43, 81; B04-SH01 f0, 5, 10, 30, 87)
- `out/edu54/shots/v2/sheet-G2-mirror.png` (B01-SH02, B01-SH03, B04-SH04; v2 hands, superseded for SH02 / SH04 by v3)
- `out/edu54/shots/v2/sheet-G3-nun.png` (B03-SH02 to SH06)
- `out/edu54/shots/v2/sheet-G4-lobby.png` (B02-SH05, v2 lens)
- `out/edu54/shots/v3/sheet-r3-fixes.png` (fix pass 1: B01-SH02, B04-SH04, B03-SH04, B03-SH05, B03-SH06, B02-SH05)
- Frames: `out/edu54/shots/v2/<ID>_f<n>.png` (51), `out/edu54/shots/v3/` (19). Not archived to the store yet (open item 7).

### Anatomy check records (sheets above)

- B01-SH01 TEE: action `smooths his hair`, blind read "man fixing his hair in the mirror" pass; AN07 n/a (mitten on crown, no prop); mittens without thumb lobe (UT14, limitation).
- B01-SH02 TEE (v3): `strokes the side of his hair`, read pass; five-finger relaxed hand off the eyes (v2 covered the eye: fixed). Thumb check: not run at 2x (open item 1).
- B01-SH03 TEE: `taps his watch`, read "hand on chest / checking watch" marginal; the point hand overlaps the fist, watch band visible at screen right of the fist. Thumb check: not run (open item 1).
- B01-SH04 TEE: `lifts his hand to his hair` P01 -> P04, read pass; elbow stays in frame.
- B02-SH05 WORKER-A..D: tie hands at the knot (mittens), side-eye, arm drop at f118: reads at 270 px marginal (reflected faces about 60 px; open item 4).
- B03-SH02 NUN: `rolls in`, hands on the rims, arms spread wide in the front view (AN07 contact pass, pose reads stiff; open item 2); TEE temple hand, his arm crosses the frame top right.
- B03-SH03 TEE: `offers the comb`, five-finger grip with the comb, read pass; NUN waits, pass. Thumb check: not run (open item 1).
- B03-SH04 NUN pass; TEE turns to profile at the wall (cut on f40, view switch pops front -> profile: open item 5).
- B03-SH05 NUN back: hands hidden by the chair back; reflected NUN hands on the rims, read "she watches the door behind her" pass with the line at f122.
- B03-SH06 NUN profile: wheels turn, contact shadows, emerges from the doorway (v3), read pass.
- B04-SH01 TEE: steps in (walk easing to a stand), P04 with the comb, read pass.
- B04-SH04 TEE: taps as B01-SH03; hold hand passes in front of the nose and mouth at f90 (AN fault, transitional; open item 6); ends hand on the crown, `11` lit.

### Open items (one list)

1. Thumb checks (hand-drawing section 7, 2x crop) not run for B01-SH02 f14, B01-SH03 f43, B03-SH03 f20+, B04-SH04 f110.
2. Nun's front-view arms reach the rims nearly straight (reads stiff); options: narrower chair, elbow `via` targets. Kit D2 candidate.
3. B03-SH05: her real head still covers most of the reflected Tee (board accepted a chin overlap); Film: accept or move the lens.
4. B02-SH05: reflected faces about 60 px; the vignettes may not read in 1.2 s at 270 px. Film: accept or tighten (f 1100).
5. B03-SH04 Tee's front -> profile view switch at f40 pops (in-shot turn); board fallback: cut-on-turn into SH05.
6. B04-SH04 f80-98: route the rising RIGHT hand outside the face (waypoint) in fix pass 2.
7. Archive `out/edu54/shots/` before the worktree goes (`store.py archive --project EDU --kind qa`).
8. Not done: Studio seek check, F-1/F/F+1 at cuts, one-second contact sheets of a video render (W5.3 draft cut), B01-SH01 hair flick local 40-44, B01-SH02 nod, M1 back-arm pill (D8), Tee 30 deg head turns. `scripts/context-map.py`: `src/painted/kit/clip-circle.ts` uncovered (not touched here).

### Easy batch (boss-apply) reuses

`shots54.ts` (table, clocks, `CAM`, places, `HANDS`, `armBetween`, `labelsAt`); `lift-world.ts` `paintOts` (B03-SH01: doors open on 5 in the mirror,
`teeHair` from `shots/B01-SH01.ts`), `paintMirrorSide` (B04-SH02 door close, B01-SH05 side cam works with any lens), `paintFig`, `LiftState.copLit`
(B04-SH03 `9` out), `nunAt` (`shots/B03-SH02.ts`), `tapHands` / `teeTap` (`shots/B01-SH03.ts`); `set-lobby.ts` `crowd: false`, `LOBBY_MIRRORS`
with kit `paintInMirror` (B02-SH04 mirror pop, B02-SH06); register each file in `shots/easy.ts`.

## W5.2s sound (Ton, 29 Nov 2026)

- For Editor: `sound-mix.py` is listed in the cue sheet's `sources` and does not exist yet (`sound-cues.py` stops on it until written). Apply the automation written in the cue notes (muzak duck 142-157, L15 dip, +9 dB over the hold, landing and grumble fades, END-chime 6 f fade). Dither stems (`mix-levels.py` rejects all-zero windows).
- Simulated starting gains: mix true peak -0.0 dBTP (voice alone -1.7), so the draft mix needs a limiter or render.mjs's master step to reach -1 dBTP.
- Library seam: three first takes are superseded (`_01` lift hum, lobby, arm whoosh) and the phone-in-bed landing is unused; sidecars say so.
- Finding: `mix-levels.py` reads the voice at -13.0 LUFS momentary where voice.md gives -16.0 integrated; setting starting gains against the integrated figure lands 3 dB low.

## W5.2 easy batch (`boss-apply`, 29 Nov 2026, on EDU-EP54-BOARD-R2 / VOICE-R1; base `5b7a65c8`, uncommitted)

Built: 10/10 easy shots (B01-SH05, B02-SH01–SH04, SH06, B03-SH01, SH07, B04-SH02, SH03), one file each in `src/painted/edu54/shots/`, inventory
`shots/easy.ts`; shared helpers `lobby-crowd.ts`, `newbie.ts`. Plus the named fix on hard-batch open item 6 (B04-SH04). Stills only; captions
not drawn; no video render, no seek check. No shared kit file changed by this pass; look frames unchanged (new set options are opt-in).

### Deviations from the board numbers (each measured or seen on a frame)

- B01-SH05: from CAM-SIDE his RIGHT hand is the far one. The "temple" state painted the comb over his face with no hand, so the second state is
  the back of the crown; the first sits at the front of the crown.
- B02-SH01: workers in profile (perpendicular to the view ray, toward a door), not backs: a watch tap from behind hides both forearms.
  woman-tied's 8 deg head tilt is a profile head pitch. M4 pendant glow off, M5 shaved hair darker, M6 two workers on P03.
- B02-SH02: RIGHT palm target at the forehead y 1.53; woman-pixie moved, and any worker directly beside him is dropped.
- B02-SH03: `new: raise-hand` (the board's fallback), world target; the arm stops at its full length.
- B03-SH07: M7 seat back and wheel rim (episode art), M8 fender arches over the tyres, M9 one soft shadow (kit stacked footprints made
  invisible through a wrapped brush; `sedan.ts` untouched), M10 longer scrape and a burst at the hit, M11 bay number "07" and a conduit.
- B04-SH02: camera x -0.02 and yaw held 180 (board -0.10, 180 -> 182 cut his face at the left edge); landing numeral at x -0.07 for this shot
  only (`LiftState.numeral`), so it stays until the leaves are nearly shut (seen at local 0 and 15, partly at 21).
- B04-SH03: the lit button is the one `paintCop` lights (z 0.44, as in every other shot; board z 0.52). Buttons carry numbers in this insert only.
- B04-SH04 (named fix): the RIGHT hand now goes low, out beside the head, then up to the crown; clear of the face on f80, 83, 85, 86, 88, 90, 92, 95, 98.

### Evidence

- Sheets (viewed): `out/edu54/shots/v4/sheet-G4-lobby.png` (B02-SH01 f0, 70, 126, 145; SH02 f0, 54, 63, 122; SH03 f0, 55, 75; SH04 f0, 10,
  28, 40; SH06 f0, 45, 90), `out/edu54/shots/v4/sheet-G5-small.png` (B01-SH05 f0, 34, 68, 101; B03-SH01 f0, 62, 76, 88, 114; B03-SH07 f0, 27,
  33, 48; B04-SH02 f0, 3, 15, 25; B04-SH03 f0, 4, 34, 71), `out/edu54/shots/e3/sheet-b04sh04.png`; arch crop `out/edu54/shots/e5/crop-car.png`. G4 and G5 were rendered after the last edit;
  frames are not yet archived to the store (as hard-batch item 7).
- Chin y (`measure-shots.ts`, 1080 x 1920): B01-SH05 949/948; B02-SH02 1011 -> 1026 (board proj. 1017, under the 1060 limit); SH03 1000–1022
  (≤ 1030 pass); SH04 1022 -> 988; SH06 owner 980 -> 1019 (pass); B03-SH01 reflected 743/748; B04-SH02 1002/1005 (≤ 1035 pass).
- Arm length (shoulder to hand in head heights, B02-SH02, SH03, SH04 RIGHT arm): at most 1.23, equal to the hanging arm: no stretch.
- `tsc --noEmit`: no edu54 error (the 15-line log has errors in unrelated tests). `context-map.py`: `kit/clip-circle.ts` still uncovered (not touched).

### Anatomy check records

- B01-SH05 TEE: three poses read (arms hanging; fists on hips; comb at the hair). AN01–AN06, AN08–AN12 ok; AN07 NOT passed at f68 (comb with the
  far hand hidden behind the head); AN13–AN15 ok on the visible arm. Sheet G5.
- B02-SH01 WORKERS (8): f0–125 stand, two arms crossed; f126+ hands meet in front of the chest: reads "checks something at the wrist" only
  marginally as a watch tap (mittens, no watch). AN01–AN14 ok; AN15 not judged on 2x. Sheet G4.
- B02-SH02 OWNER: despairs at the quote, LEFT hand on its top edge, RIGHT fist-mitten on forehead (forearm crosses the side of the face);
  AN01–AN14 ok (mitten limitation UT14). Sheet G4.
- B02-SH03 / SH04 NEWBIE: raises RIGHT arm (hand level with the top of his hair, not above), points at the wall; book against the LEFT side.
  AN01–AN14 ok; AN07 book: LEFT forearm is behind the book, grip not drawn. Neighbours' head turn barely reads. Sheet G4.
- B02-SH06 OWNER P03 ok; crowd at the mirrors mostly hidden by each other, AN01–AN12 ok on what shows. Sheet G4.
- B03-SH01 TEE: fists on hips (P09), AN01–AN14 ok; the 20 deg head turn barely reads. Sheet G5.
- B03-SH07 TEE: LEFT arm to the seat back, wheel in front; reads "driver looking back" at 540 px, small at 270 px; AN07 seat contact ok,
  RIGHT hand hidden. Sheet G5, crop.
- B04-SH02 TEE: combs, P04 + comb, AN07 mitten on the comb ok. Sheet G5.
- B04-SH04 TEE: RIGHT hand route clear of the face; AN12 ok on the sampled frames; thumb check still not run (hard-batch item 1).

### Open items

1. Needs film: B01-SH05 comb hand hidden from CAM-SIDE (accept, or a camera on his right side / other third pose).
2. Needs film: B02-SH03 "hand is the highest thing in frame" is not reachable with this cast's arm (level with the hair).
3. Needs film or boss: B02-SH01 watch tap reads weakly at mitten scale and 270 px.
4. Marginal at 270 px: B01-SH05 indicator digits (3 -> 4 -> 5), B02-SH04 neighbour head turns, B03-SH01 head turn.
5. B03-SH07: the car and driver are small at 270 px (board camera); blind "bad parking in under 1 s" not run by a fresh viewer.

## Fix round R1 (`boss-apply`, 29 Nov 2026)

FX54-01, 02, 04-08 applied (status table and anatomy records in `fixlist.md`). Evidence `out/edu54/shots/r1/fix-r1-sheet.png`; `tsc` has no `src/` error (log `out/logs/edu54-r1-tsc.log`, remaining errors are in `tests/`). Shared episode code touched: `lift-world.ts` (`Fig.rOpen`, `LiftState.noRightRail`), `newbie.ts` (neighbour place), `shots-index.tsx` (sight-line style: the Editor assembly must draw the same line). Finding: the unlit kit rig draws its default mitten as a round ball and ignores `Arm.open` / `fist` (only lit `shaped` rigs draw them). Open: FX54-03 and B02-SH05, B01-SH05 (Film), FX54-09 to 13 (Boss).

## Design pass FX54-14, FX54-15 (Film, 29 Nov 2026)

On `EDU-EP54-BOARD-R3` (storyboard change log). No production code changed; scratch preview `out/edu54/film-fx/preview.tsx` (gitignored cache, this worktree only), frames `out/edu54/film-fx/b/`, `c/`; sheets viewed at 270 px. Not plates: Boss renders and measures the build.

| Camera (shot) | Lead | Face / key point (y) | Fix |
| --- | --- | --- | --- |
| CAM-SIDE-R (B01-SH05) | 1020→1054 px | top 680, chin 928; IND about (178, 514); mirror x 810–1020 | from his right: pos (1.80, 1.35, 0) → (1.73, 1.35, −0.03), yaw −90 → −88, f 900, hy 960 |
| CAM-MIRROR-POV (B02-SH05) | 818 px/m at the pair | head tops 508–540, chins 870–1020 (hy 740); glass x 34–1046, bottom 1752 | behind the glass: z −4.60, eye 1.50, yaw 180, f 1800, hy 740; x −2.40 / 0 / +2.40 |

Decisions: B54-07 mirror POV for the lobby vignettes (one image per person; the lift's mirror-side lenses already teach the convention); B54-08 CAM-SIDE flipped to the comb side rather than a new third pose (keeps the comb plant for B03-SH03). B54-01 stands (not overruled).

Anatomy check records (preview frames, provisional until Boss's plates):
- anatomy check: B01-SH05 TEE pose 3 (local 68, 72, 77, 101): reads as combing the near side of his hair; R arm: shoulder → elbow forward-up → hand with comb on the hairline / above the ear; L arm far, hidden; legs straight, feet on the floor with shadow; AN01–AN12 ok; AN13–AN14 ok; AN15 open (no 2x crop); thumb check open (Boss). Fault found: the screen-space arm override also drew into the glass as a white bar; fixed in the plan by world elbow `rE`. Frames `out/edu54/film-fx/b/B01-SH05_f{0,34,68,72,77,101}.png`.
- anatomy check: B02-SH05 man-buzz: reads as glaring down at the watch on his LEFT wrist, forearm across the waist (f80–116), then arm hanging, smiling (f137); AN01–AN14 ok; AN12 (drop arc) open until Boss's every-2-frame sheet. woman-long, man-shaved: read as side-eyeing each other; AN01–AN14 ok. woman-tied: idle, ok. woman-curly: reads as hand on her head with a smile (hair pat); risk of "scratching head", watch at the viewer check. man-crop: reads as both hands together at the chest; **AN07 open until `new: tie` is drawn** under the hands. Frames `out/edu54/film-fx/b/B02-SH05_f{0,...,137}.png`, `c/B02-SH05_f{30,80,116,137}.png`.

Open: review rows for BOARD-R3 (`film-apply`; review page: pending).

## Fix round R1, Boss pass (FX54-09 to 15, G2a-c; 29 Nov 2026; on EDU-EP54-BOARD-R3; base `5b7a65c8`, uncommitted)

Done: FX54-09, 10, 11, 12, 13, 14 (absorbs 03), 15, G2a, G2b, G2c. Sheets (viewed): `out/edu54/shots/r1d/sheet-G2.png`, `r1d/sheet-G3.png`,
`r1e/sheet-r1e.png` (270 px), `r1e/hands-2x.png` (2x crops), `r1c/s-b0105.png`, `r1c/s-b0205.png`. Frames `out/edu54/shots/r1c|r1d|r1e/`.
Thumb measure: `npx tsx out/edu54/r1b/thumb-check.ts` (scratch; `handFacing` + wrist-elbow per 3D hand), tap geometry `out/edu54/r1b/tap-check.ts`.

- **3D hands (G2, user "มือใช้ three นะ"):** `Fig.three` in `lift-world.ts`: the `mid` hands are not painted; `figHands3D(c, fig)` returns them
  as `Hand3DArm` (hand only, the painted arm runs to the wrist). `Pic.hands3d` (`shots54.ts`) carries `{cam, arms}`; `shots-index.tsx` lays
  kit `Hands3D` over the BrushCanvas, under the grain. Used in B01-SH02, B01-SH03, B04-SH04 (G2) and B03-SH03, B03-SH04 (comb hand, FX54-09).
  Skin from `toneFromSkin` (same as before), default ink 0.0016 m. Watch and comb stay painted under the 3D hand.
- **G2a watch-tap:** `HANDS.watchL` w (-0.05, -0.13, 0.20), `tapR` w (-0.12, -0.20, 0.21): LEFT fist up in front of the LEFT chest, watch
  face clear on the wrist, RIGHT index tip on the watch (solved: tip-watch 0.0 / -0.5 / -2.2 cm, tip in front of the band). Forearms meet only at the tip.
- **G2b:** B04-SH04 `CROWN` w (-0.06, 0.50, 0.10) (inside reach: a first try at 0.62 stretched the forearm to 37 cm, 1.36 x bone); `REST`
  = hang as `fist`; the rising hand switches to `relaxed` at once (f84 read as pointing).
- **G2c / FX54-13:** Tee gets kit `armShade.join` with the sleeve colour as shade (join only, no gradient) in every view (`TEE_JOIN`). New
  opt-in in `kit/back.ts`: with `armShade.join` + long sleeves the hanging back arm's top sinks flush with the shoulder and the arm is inked as one
  union outline (`unionEdges`). No other consumer sets `armShade` on a back view, so other episodes are unchanged.
- **FX54-09:** comb painted along the knuckle row out of the fist's thumb side (`LANDMARKS.grip`), hand `scale: 0.85`.
- **FX54-10:** `nunItems` elbows `via` = rim grip + 0.12 up, 0.15 back, 0.12 in (front/back views).
- **FX54-11:** `kit/wheelchair.ts` tubes are solid capsules of their real diameter with a dark edge and a shine line; footplate hangers end in
  the plate; back canvas gets a lighter top band. Only consumer: edu54.
- **FX54-12:** B02-SH06 owner's far arm `over` + `exact`, hand tucked at the near side under the near forearm.
- **FX54-14:** B02-SH05 rebuilt as written (CAM-MIRROR-POV, `paintLobby props: false` new in `set-lobby.ts`, `new: tie`, watch per frame). Deviation:
  man-buzz returns to the rig's P01 hang once the drop ends (f126; an `lH` at (1.88, 0.86) bent the elbow out); drop target (1.90, 0.82, -2.42).
- **FX54-15:** B01-SH05 CAM-SIDE-R, `Fig.rE` world elbow (projected per camera; no bar in the glass). Deviation: pose 3b elbow (0.48, 1.50, -0.21)
  (board -0.31 put the forearm across his face).

Anatomy and thumb records (sheets above):
- anatomy check: B01-SH02 TEE: reads as hand on the crown sliding to the temple; R arm shoulder -> elbow up-out -> hand on hair, round elbow; AN01-AN15 ok. thumb check: RIGHT f0 edge thumb up ok, f14 back thumb screen-left ok.
- anatomy check: B01-SH03 / B04-SH04 f0-80 TEE: reads as tapping his watch; L arm elbow down by the ribs -> fist up, watch face to lens; R arm across under it, index on the watch; AN01-AN15 ok (wrist-elbow 27.3 cm = 1.05 x bone). thumb check: RIGHT point back, thumb up ok; LEFT fist back, thumb screen-right ok.
- anatomy check: B04-SH04 f98-120 TEE: reads as hand resting on the crown, LEFT arm hanging relaxed; AN01-AN15 ok; AN12 f84-96 rise passes outside the face. thumb check: RIGHT edge thumb screen-left ok; LEFT edge, thumb toward the midline ok (AN14).
- anatomy check: B03-SH03 / SH04 TEE: reads as holding out a comb; R arm shoulder -> elbow down-out -> grip, thumb over the comb, no extended index; AN01-AN15 ok. thumb check: RIGHT grip back thumb up ok.
- anatomy check: B03-SH02-SH04 NUN: reads as hands on the rims, elbows bent back by the waist; AN01-AN15 ok. SH05, SH06 unchanged reads.
- anatomy check: B01-SH05 TEE pose 3: reads as combing the near side of his hair; R arm shoulder -> elbow forward-up -> comb hand on the head; AN01-AN15 ok; mitten (figure scale) thumb not judged.
- anatomy check: B02-SH05 man-crop (tie, hands on knot), woman-curly (hair pat), woman-long / man-shaved (side-eye), man-buzz (watch, drop arc out-down, f124 -> f126 small step to P01 hang: AN12 marginal), woman-tied idle; AN01-AN15 ok.
- anatomy check: B02-SH06 OWNER: reads as arms crossed, both forearms traced; AN01-AN15 ok. B01-SH01 / SH04 / B04-SH01 TEE back: hanging LEFT arm one outline from the shoulder; AN15 ok.

Open: video/seek parity/F-1 F F+1 not run (W5.3 draft cut); B03-SH02 temple hand still the painted macro hand (not in the G2 scope); faces-above-1060
for B02-SH05 not logged by `measure-shots.ts` (eyeballed: chins about 860-1020); `render-shots.sh` takes `LOGTAG` for a second log.

## W5.3 draft assembly (Editor, 29 Nov 2026, on EDU-EP54-BOARD-R3 / VOICE-R1 / sound-cues.json; base `5b7a65c8`, uncommitted)

**Assembly:** composition `EDU-EP54-SHORT` (`src/videos/edu-ep54/`), 22 empty timeline scenes on [0, 1795), picture on overlay `edu54` (`chrome.tsx`, registered in `src/videos/overlays.ts`): shot `Pic` on its own BrushCanvas in a shot-local Sequence (seedBase 54000), `hands3d`, grain, B03-SH05 sight line, paper wipes (`wipe.tsx`, [317, 329) and [942, 954), full cover on 322-323 and 947-948), mark, labels, captions. Renders need `--gl=angle` and Node 22 (Node 20.19.4, the shell default, fails on `fs.globSync` in `render.mjs`). Because the picture is on the overlay, a code edit to any shot repaints all 22 scenes.

**Captions:** 35 cards K01-K35 on the board ranges and wording (checked by script against storyboard.md), `Ep48Caption` 71.4 px, EC05 pop-in, authored two-line breaks (`caption-breaks.mjs`: 0 flags). Widest card box x 216-864, bottom y 1344, two-line block top about y 1108. EC01: stroke alone on 34 cards, all read on the 360 px sheets (`out/edu54/draft/cards-1.png`, `cards-2.png`). K33 sits over the COP button rings: EC02 box at 0.5 (`out/edu54/draft/k33-360.png`). `caption-zone.py --band 1135:1344 --x 190:890` on 105 text-off stills: every card fails the numeric threshold (mean 0.55-0.85, p95 0.84-0.96; `out/logs/ep54-capzone.json`); the stroke carries it by eye. Labels 28 px at top 166 / 208 (QA entry drew 22 px).

**Mix** (`short/sound-mix.py`, `out/logs/ep54-mix.log`, `ep54-levels.txt`): all 62 cues at Ton's gains and frames; ADJ MUS-lift-back +1.5 dB, MUS-pad -2 dB. "+9 dB over 1737-1745" read as +9 dB over the cue level. Finding: the render upmixes the mono narration to stereo at -3.01 dB per channel (two-source fit on the draft: voice 0.705, stem 0.998), while `mix-levels.py` and the cue sheet treat the voice as dual mono. The played stem is therefore the model sum scaled by -3.01 dB, so the render has the measured layer distances 3 dB down; no limiter or peak guard. Draft MP4 -16.0 LUFS integrated, true peak -3.3 dBTP. Stems (model scale): -12.9 LUFS, true peak -0.2 dBTP, `mix-levels.py` exit 0, mix minus voice +0.1 LU, 5 warns: B01 bed 20.3, B03 bed 20.9, B04 bed 21.0 (above 20), B03 background 14.3 (target 15), B03 L15 background 19.5 (target 20). `sound-cues.py` passes. Stem locked: store `projects/edu/EDU/audio/ep54/EDU-EP54-SHORT-draft-stem-v1b.wav` (the `-v1.wav` object beside it is a superseded same-day mix). The delivery render's loudness step goes to -14 LUFS / -1.5 dBTP; re-measure there. Nobody has listened.

**D9 closed:** the cut stays at 1437. Waveform: 10 ms dip at f1436-1438 (the stop before "กว่า"), speech again from f1439.

**Checks:** cut sheets F-1/F/F+1 for all 21 cuts and wipe frames viewed (`out/edu54/draft/cuts-A.png`, `cuts-B.png`, `cuts-C.png`): no blank or wrong-shot frame outside the wipes. Direct seek in separate processes, 8 frames (47, 139, 323, 719, 948, 1244, 1437, 1674): PSNR 74 dB or higher against the sequential stills. `tsc` no `src/` error.

**Seen on the draft (half-second sheets `out/edu54/draft/half-sec-1.png`, `half-sec-2.png`), left for R3 / owners:** B02-SH01 holds nearly still f323-448 until the watch gesture (Film); B02-SH05's two slides pass a nearly empty wall mid-move (about f776 and f827; Film); B03-SH05 Nun's head covers most of the reflected Tee and the sight line is thin (known open item 3); B03-SH07 car and driver small (known); B03-SH03 K24 sits under the comb hand, comb itself clear. `context-map.py` reports one uncovered module, `src/painted/kit/clip-circle.ts` (committed before this episode; not mine).

**Reproduce:** Node 22 on PATH; `python3 -I scripts/store.py fetch`; `python3 -I scripts/edu-series/ep54/short/sound-mix.py`; `python3 -I scripts/sound-cues.py scripts/edu-series/ep54/sound-cues.json`; `node scripts/storyboard-page/clips.mjs EDU-EP54-SHORT scripts/edu-series/ep54/short/review-rows.json --full --draft`.

## Voice lock R2 (Editor, 29 Nov 2026)

- `EDU-EP54-VOICE-R2`: L19 only (`L19_TEE_t1`, one call, no 429). L01-L18 sample-identical to R1; total 59.54 s. Logs `out/logs/ep54-l19.log`, `ep54-lock-r2.log`, `ep54-store-r2.log`.
- Open: L19 by ear (Whisper unreliable, see [short/voice.md](short/voice.md)); Film re-time of L19/end (1795 to 1786 f); cue sheet voiceLock; `src/videos/edu-ep54/index.ts` still uses the v1 track.

## L19 re-take audition (Editor, 29 Nov 2026)

- User rejected the VOICE-R2 L19 (`L19_TEE_t1`; no reason given). Three takes, Puck: a = `L19_TEE_t2` (shout), b = `t3` (panicked blurt), c = `t4` (disbelief then dismay). Clips `out/ep54/voice/ep54-L19-opt-{a,b,c}.wav` (L18 + 0.26 s + L19); store `projects/edu/EDU/voice/ep54/auditions/` with the script that made them.
- Clips cut inner pauses over 0.20 s to 0.18 s (a 0.35 to 0.18, c 0.66 to 0.18). On the pick, set `PICK['L19']` and `MAXP['L19'] = (.20, .18)` in `short/voice-lock-build.py`, write a new track version and lock it. Lock not rebuilt; VOICE-R2 files unchanged. Log `out/logs/ep54-l19-opts.log`.

## Voice lock R3 (Editor, 29 Nov 2026)

- User picked option a. `EDU-EP54-VOICE-R3`: 59.23 s, v3 track; L19 sample-identical to the audition clip. The build now applies `MAXP` to character lines too (only L19 has an entry), and takes the L19 "เลยชั้น" anchor from energy (56.38 s, frame 1691). Logs `out/logs/ep54-lock-r3.log`, `ep54-store-r3.log`.
- Open: Film re-time of L19 and end (1795 to 1777 f); cue sheet voiceLock; `src/videos/edu-ep54/index.ts` still uses v1.

## R3 timeline and audio (Editor, 29 Nov 2026, FX54-R3b / R3c Editor part, on EDU-EP54-BOARD-R4; uncommitted; no video render)

- Voice `EDU-EP54-VOICE-R4` (`short/voice-recut-R4.py`): 37 f silence at f1674, 1792 f. L19 energy over -40 dBFS f1712.9-1753.9; line start f1713.6, end f1753.8.
- Composition on [0, 1792) (`index.ts`, v4 track); K34 [1714, 1728), K35 [1728, 1762). `เรื่องสมมุติ` has no upper bound in `labelsAt`, so it ends with the composition.
- Mix: stem relocked as store `-v1c.wav` (public name kept for the sheet's `exempt`). MUS-lift-back third segment [1674, 1698), +9 dB step, fade in 1 f (4 f left it silent to f1677), out 1 f: first sample f1674.9, last f1697.98. END-scratch onset f1698.13, last over -50 dBFS f1708.99; L19 starts f1712.9 (130 ms clear); no accent under L19. END-chime onset f1762.09.
- Levels (`out/logs/ep54-levels-R4.txt`, exit 0): B04 bed gap 9.3 LU (6..12), scratch peak 2.1 (-4..6), chime 3.3. 5 warns: B01 bed 20.3, B03 bed 20.9, B04 bed 22.7 (muzak is now shorter in B04), B03 background 14.3 and L15 19.5. Played mix -16.0 LUFS, true peak -3.3 dBTP. `sound-cues.py` passes.
- Preview `out/edu54/audio-preview/EP54-ending-f1600-1792.m4a` (voice at the render's -3.01 dB upmix + stem), 6.4 s, -16.6 LUFS, true peak -4.6 dBFS. Not listened to.
- Open: K34/K35 caption frame check and cut/frame QA after the Boss B04-SH04 rebuild; `sound-cues.json` header fields (Ton).

## Fix round R3, Boss pass FX54-R3a (B04-SH04 on EDU-EP54-BOARD-R4; 29 Nov 2026; base `5b7a65c8`, uncommitted)

Done: B04-SH04 rebuilt to the R4 block (no watch tap; crown smoothing 2-10 / 12-20 with head bob, freeze 24-27, eyes up-left to the `10`
28-32, jolt + RIGHT `claw` + LEFT head clamp 40-47, sag 72-80, LEFT back to `REST` 82-94, eyes back 84-92, RIGHT opens 88 and smooths
96-104, `10` -> `11` at local 88, snap push 40-45 then drift to the R2 end lens). Range `['B04-SH04', 1674, 1792]` in `shots54.ts`. Files:
`src/painted/edu54/shots/B04-SH04.ts`, `src/painted/edu54/shots54.ts` (range only). No kit or other shot changed. Hands three.js (`figHands3D`).

- Sheets (viewed): `out/edu54/shots/r3f/sheet-r3f-all.png` (f0, 6, 10, 16, 23, 26, 32, 38, 40, 43, 44, 47, 54, 70, 80, 87, 88, 94, 100, 104, 117),
  2x hand crops `out/edu54/shots/r3f/hands-crop-44-70-104.png`, single `out/edu54/shots/r3f/f54-540.png`. Iterations r3a-r3e superseded.
- Measure: `npx tsx out/edu54/r3a/check.ts <frames>` (scratch: `handFacing`, wrist-elbow / bone, IND box clearance of every 3D hand joint and
  of the painted arm S-E-W minus 0.05 m half-width); anchors `measure-shots.ts` (log `out/logs/r3a-measure.log`).
- **IND `10` local 0-87:** clear on every measured frame (0, 23, 32, 39, 40, 44, 70, 87): nearest hand joint 108-119 px, RIGHT painted arm
  41-43 px outside the box; sheet agrees. `11` lit from f88 (sheet f88).
- **Freeze 24-27:** pose identical (anchors and 3D hands equal to f23); the ink boil is also held (`held()` repaints with the local 23 boil
  step, same painter options as `shots-index.tsx` / `src/videos/edu-ep54/chrome.tsx`). Figure-region pixel diff f23 vs f24/26/27: max 2/1/2 of
  255 (grain only). If the Editor's chrome ever changes `seedBase` or `fade`, `held()` must follow.
- Faces: chin max 1001 (f80), top 508-565, head x 869 -> 853 (pass ≤ 1045; faces above 1060). caption-zone band 1090:1344 f0-80: mean
  0.70, p95 0.94, fail as every lift frame (same as R2's 0.705; bright shirt); Editor's shade.
- **Deviation D-R3a-1 (frame edge):** Tee's head is wider than his shoulders and his LEFT shoulder is about 80 px from x 1080 at
  CAM-MIRROR-MED, so the board's "LEFT hand above the ear, elbow out at 1.55 m" cannot be in frame: elbow out put it at x 1108-1290; elbow
  back laid the forearm across his LEFT eye (r3c); palm at ear height covered the eye corner (r3b, r3d). Built: wrist w (0.08, 0.40, 0.00)
  (about 1.68 m), palm on the upper LEFT side of the head at the hairline, fingers up-left over toward the crown, elbow out-and-down
  (x about 1088, on the edge). Arc via the front of the LEFT chest and beside the jaw; the elbow touches x 1140-1260 for 1-2 frames
  (f44, f86-87) in the snap. Film to confirm, or give room (yaw +3° on the push or cam x 0.06; both keep the IND clearance).
- Local helper: `mixHand` (shots54) drops `pole`; B04-SH04 eases it itself (`mixP`). Not changed in shots54 (other shots).

Anatomy and thumb records (sheet `out/edu54/shots/r3f/sheet-r3f-all.png`, crops `hands-crop-44-70-104.png`):
- anatomy check: B04-SH04 TEE f0-23: reads as smoothing his hair on the crown, smiling at his reflection; R arm shoulder -> elbow up-out (screen left) -> palm on the crown; L arm hangs, fist beside the hip; weight both feet; AN01-AN15 ok (wrist-elbow 1.05 x bone).
- anatomy check: B04-SH04 TEE f24-39: reads as frozen, then staring up at the indicator; same arm chains; eyes up-left toward the `10`; AN01-AN15 ok.
- anatomy check: B04-SH04 TEE f40-80: reads as grabbing his head, oh no; R arm as above, claw in the hair; L arm shoulder -> elbow out-down at the frame edge -> hand on the upper LEFT side of the head, watch face on the wrist; shoulders up then sag; AN01-AN15 ok; AN12 marginal f44 (hand passes beside the jaw, touching the cheek edge) and f44 / f86-87 elbow briefly off frame (D-R3a-1).
- anatomy check: B04-SH04 TEE f81-117: reads as LEFT arm dropping back to hang, eyes back to the lens, smugly smoothing the crown; AN01-AN15 ok; AN14 hang as R2.
- thumb check: RIGHT `relaxed` / `claw` on the crown f0-117: edge, thumb screen left ok (= G2b record). LEFT `fist` hanging f0-39, f94-117: edge, thumb down (toward the midline in the picture) ok. LEFT `relaxed` on the head f47-82: edge, thumb screen left (toward the temple, thumb edge to the lens) ok; picture agrees on the 2x crop.

Open: draft video / seek parity not run (Editor's draft cut; `src/videos/edu-ep54/index.ts` already asserts the 1792 end, which this range now meets);
store sheet `close-hands/v6/hands-on-head.png` not opened (thumb judged by `handFacing` + crop); frames not archived to the store.

## Fix round R3, D-R3a-1 closed (`boss-apply`, 29 Nov 2026, coordinator decision; uncommitted)

Only `src/painted/edu54/shots/B04-SH04.ts` changed. Timings, faces and acting unchanged; local 0-39 keeps CAM.MED0 (f38 pixel diff against r3f max 3/255, grain).
- Camera: PUSH `pos (0.06, 1.40, -0.97) yaw 185 hy 874`, END `pos (0.06, 1.40, -0.95) yaw 186 hy 870` (was x 0.12, yaw 182 / 183). Tee head x 869 -> 736-751.
  This replaces the PUSH / END values in the BOARD-R4 B04-SH04 camera line (Film to sync the board).
- LEFT hand: HEAD_L w (0.14, 0.408, 0), f (-0.38, 0.92, 0), pole (0.6, -1, -0.3): in the hair on the upper LEFT side, clear of forehead and eye.
  Arc: OUT_L pole (0.4, -0.6, -0.7); SIDE_L w (0.16, 0.18, 0.06), pole (0, -0.4, -1): elbow stays below the hand and in frame.
- Measured (`out/logs/edu54-r3g-check.log`, `edu54-r3g-measure.log`): LEFT elbow x max 1008 and wrist x max 1005 on f40-90 (f44 1001/1005, f86 926/1001, f87 986/1002);
  chin max 1001 (f80), top >= 510; IND box x 418-658, `10` clear f0-87 (RIGHT painted arm 13-43 px outside the box, was 41-43; hands >= 83 px), `11` at f88.
- Sheets (viewed): `out/edu54/shots/r3g/sheet-r3g.png` (38,40,44,47,54,70,80,87,88,117), `sheet-r3g-arc.png` (41-46, 83-86, 89-94), `hands-crop-44-45-54-85.png`, `f54-540.png`.
- anatomy check: B04-SH04 TEE f40-80: reads as grabbing his head, oh no; R arm shoulder -> elbow up-out (screen left) -> claw in the crown; L arm shoulder -> elbow out-down (screen right, in frame) -> hand in the hair on the upper LEFT side, watch face on the wrist; weight both feet; AN01-AN14, AN15 ok with the painted elbow slightly angular on both arms (kit drawing, no gap or notch on the outside); AN12 ok (f45 / f85 hand passes beside the LEFT eye, outside the face edge); sheet `out/edu54/shots/r3g/sheet-r3g.png`.
- anatomy check: B04-SH04 TEE f81-117 and f0-39: as the r3a records (same hands and timing); AN01-AN15 ok; sheets `sheet-r3g.png`, `sheet-r3g-arc.png`.
- thumb check: LEFT `relaxed` on the head f47-82: edge, thumb screen left (toward the temple) ok, picture agrees on the 2x crop. RIGHT `relaxed` / `claw` on the crown: edge, thumb screen left ok. LEFT `fist` hanging f0-39, f94-117: edge, thumb down ok.
- Not run: draft video, seek parity, store sheet `hands-on-head.png` comparison. caption-zone still fails on the lift shirt (mean 0.68-0.70, as r3a; Editor's shade).


## Draft cut EDU-EP54-DRAFT-R2 (Editor, 29 Nov 2026, on EDU-EP54-BOARD-R4 / VOICE-R4 / sound-cues.json 59 cues; base `5b7a65c8`, uncommitted)

Render: `clips.mjs EDU-EP54-SHORT ... --full --draft --gl=angle`, Node 22; 22 of 22 repainted (video length). `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, 540x960, 1792 f, 59.733 s, -16.0 LUFS, true peak -3.3 dBTP, LRA 2.4. Store `projects/edu/EDU/qa/`: `EDU-EP54-DRAFT-R2.mp4`, `EDU-EP54-DRAFT-R2_B04-SH04.mp4` (f1674-1791, 118 f), `R2-B04-SH04-sheet.png`, `R2-boundary-captions.png`, `R2-mouth-L19.png`, `R2-sample_B04-SH04_f1721.png`. Local: `out/edu54/archive-draft-R2/`, `out/edu54/draftR2/`.
- Review rows: B04-SH04 `end` 1795 -> 1792 (Editor); clips.draft for B04-SH04 in 55.8 out 59.733 on the cut. Copy before: `out/logs/ep54-review-rows.before-draftR2.json`.
- Mix: `sound-mix.py` rerun gives the locked stem byte for byte (`-v1c`); `sound-cues.py` and `mix-levels.py` exit 0 (same 5 warns).
- Boundary: stills 1670-1677 hard cut at 1674, no blank or wrong frame. Seek parity, separate process vs sequential: f1673 88.7, f1674 76.3, f1675 76.1, f1740 77.3 dB PSNR.
- Captions: K34 [1714, 1728), K35 [1728, 1762) read by stroke alone on the sheets, below the chin; 1762 clear with `11` lit. caption-zone (band 1135:1344, x 190:890, text off, 7 frames) mean 0.67-0.72, p95 0.94-1.0: fails the numeric threshold as the other cards do; EC01 stroke kept by eye.
- Other shots: f0-1673 against DRAFT-R1, PSNR >= 43.5 dB; worst area-averaged frames viewed at 8x difference show edge codec noise only. Stem f0-1673 against the R1 draft's `-v1b`: difference -59 dB re signal. Only `B04-SH04.ts` and `shots54.ts` (range) changed under `src/painted/edu54/` since R1.
- Cut audio RMS (dBFS) by frames: 1675-1697 -28.8 (muzak), 1698-1709 -21.8 (scratch), 1710-1712 -45.0, 1714-1754 -17.4 (L19), 1755-1761 -46.9, 1762-1775 -22.9 (chime).
- **Defect (Boss):** Tee's mouth does not move on "เลยชั้นแล้ว!" f1728-1754 (local 54-80): the closed wavy `worried` mouth ignores `talkOpen`; only "เฮ้ย!" (local 40-53, `shout`) flaps. Board R4 asks for `talkOpen [[40, 80]]`. Evidence `R2-mouth-L19.png` (every 2nd frame 1714-1754).
- **Review state:** every `clips.draft` key changed, so `verdicts.py` shows Draft 0/22 (the 21 earlier passes read stale).
- **Film:** the B04-SH04 row text in `review-rows.json` (title, vo, seen, sound, flag, changed) and the page header (BOARD-R3 / DRAFT-R1) still describe the old ending.
- Not run: Studio, listening, full 22-shot re-review, page build or publish. Open from before: `sound-cues.json` header fields (Ton), `context-map.py` uncovered module.

## B04-SH04 L19 mouth fix r3h (Boss, 29 Nov 2026; closes the DRAFT-R2 mouth defect)

- `src/painted/edu54/shots/B04-SH04.ts` only: shot-local 54-79 sets `mouth: 'talk'` so `talkOpen [[40, 80]]` drives it; brows, eyes and look stay `worried`. 40-53 `shout` and 80+ `wavy` are unchanged, as are hands, camera and timing. No kit file changed.
- `talkOpen` is span-based (3-frame beats, open 0.55 / 0.15); it does not read `EDU-EP54-SHORT-narration-v4.wav`.
- Stills (viewed): `out/edu54/shots/r3h/sheet-r3h.png` (40,47,54,58,62,66,70,74,78,82,88), `mouth-r3h.png` (face crops 54,58,62,70,82). Open 54,62,66,74,78; nearly closed 58,70; wavy 82,88. Open mouth about 50 x 26 px, nearly closed about 50 x 13 px at full size (read from the crop).
- anatomy check: B04-SH04 TEE: mouth-only change, pose and hands as the r3g records; sheet `out/edu54/shots/r3h/sheet-r3h.png`.
- `tsc --noEmit`: errors only in `tests/` files this change does not touch (`out/logs/edu54-r3h-tsc.log`), none in `src/painted/edu54`.
- Not run: draft video, seek parity. Editor re-renders B04-SH04 (f1674-1791).

## Draft cut EDU-EP54-DRAFT-R3 (Editor, 29 Nov 2026, after Boss mouth fix r3h; BOARD-R4 / VOICE-R4 / sound-cues.json; base `5b7a65c8`, uncommitted)

- Render: same command as R2 (Node 22, `--gl=angle`), `out/logs/ep54-draftR3-render.log`, 176 s. 22 of 22 repainted, reason "shared code or art" (only `B04-SH04.ts` is newer than the R2 cut among `src/`, `public/`). `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, 540x960, 1792 f, 59.733 s, -16.0 LUFS, true peak -3.3 dBTP, LRA 2.4. Decoded audio is sample-identical to DRAFT-R2.
- Other shots: f0-1673 against DRAFT-R2, min PSNR 43.36 dB (f1090); its 8x difference image shows edge noise only. f1674-1791 differs (< 40 dB) only at local 54-56, 60-62, 66-68, 72-74, 78-79 (open mouth).
- Mouth (viewed, every 2nd frame local 54-80): moves 54-79, open and nearly closed alternate, wavy at 80. The DRAFT-R2 mouth defect is closed.
- Boundary: stills 1670-1677 from the cut, hard cut at 1674, no blank or wrong frame.
- `sound-cues.py` exit 0 (run after the render; audio unchanged).
- Evidence: `out/edu54/archive-draft-R3/`, store `projects/edu/EDU/qa/`: `EDU-EP54-DRAFT-R3.mp4`, `EDU-EP54-DRAFT-R3_B04-SH04.mp4`, `R3-B04-SH04-sheet.png`, `R3-mouth-54-80.png`, `R3-boundary-1674.png`, `R3-sample_B04-SH04_f1728.png` (composition `EDU-EP54-SHORT`, scene B04, shot B04-SH04, frame 1728, BOARD-R4).
- Review rows: `clips.mjs` updated all 22 `clips.draft.key`; times unchanged. Row text not changed (Film). Copy before: `out/logs/ep54-review-rows.before-draftR3.json`.
- Not run: seek parity, Studio, listening, page build or publish.

## Review rows EDU-EP54-ROWS-R5 (`film-apply`, 29 Nov 2026; uncommitted, not published)

- `short/review-rows.json`: header BOARD-R4 / DRAFT-R3 / SCRIPT-R2 / VOICE-R4, new lede, B04-SH04 row rewritten to the new ending, new look `LF-END` on beat B04 (`out/edu54/looks/r4/LF-END.png`, a copy of `out/edu54/shots/r3h/B04-SH04_f54.png`). Copy before: `out/logs/ep54-review-rows.before-rowsR5.json`.
- `short/storyboard.md`: B04-SH04 camera line and LEFT hand synced to as-built D-R3a-1.
- Build: `build.py` ok (22 shots, 13 media files, `out/review-pages/EDU-EP54-SHORT/`). `verdicts.py` on the local mirror: board 21/22 (open B04-SH04), draft 0/22 (all keys changed).
- Open: coordinator publishes and updates the rows revision in `delivery.md`; `context-map.py` exits 1 (1 uncovered module, noted before this pass).

## B04-SH04 ending r3i: stays clutching, deflated (`boss-apply`, 29 Nov 2026, user decision; uncommitted)

User: no return to smug; "stays clutching his head, deflated". Only `src/painted/edu54/shots/B04-SH04.ts` changed (replaces the 80-117 part of the r3a / r3g acting; Film to sync the board and the review row).
- Local 0-79 unchanged (f23 vs r3f, f54 / f70 vs r3h: max pixel difference 3-4 of 255, grain). Camera, range, captions untouched.
- From 80: RIGHT `claw` and LEFT `HEAD_L` stay to 117 (no drop to `REST`, no smoothing 96-104). Eyes sink 80-85, up to the `11` 88-91 (held to 96), down again 96-104. Slump 90-104: `rise` -0.008 -> -0.045 m, head `nod` +0.09 head units, hands a further 0.015 m down, `squint` and `bags` to 0.4. Face `worried` -> `sad` at 96 under a blink (95-96), mouth `frown` from 93. Hold: one breath (`rise` +0.004 m) and a blink 111-112.
- Measured (`out/logs/edu54-r3i-check.log`): IND box on f88-117 x 418-558, y 552-608; `11` clear (nearest hand 83-92 px, RIGHT painted arm 15-35 px outside); LEFT elbow x max 1025, wrist 951 (in frame); wrist-elbow 1.05 x bone.
- Sheets (viewed): `out/edu54/shots/r3i/sheet-r3i.png` (70,80,84,88,92,96,100,104,110,117), `f104-540.png`, `hands-crop-88-104-117.png`.
- anatomy check: B04-SH04 TEE f80-92: reads as still holding his head, looking up at the 11; R arm shoulder -> elbow up-out (screen left) -> claw in the crown; L arm shoulder -> elbow out-down (screen right) -> hand in the hair on the upper LEFT side, watch face on the wrist; legs straight, weight both feet; AN01-AN15 ok (painted elbows slightly angular, as r3g).
- anatomy check: B04-SH04 TEE f96-117: reads as deflated, shoulders and head sunk, hands still on his head, tired eyes, mouth turned down; same chains; AN01-AN15 ok; sheet `sheet-r3i.png`.
- thumb check: RIGHT `claw` on the crown f80-117: edge, thumb screen left; LEFT `relaxed` on the head f80-117: edge, thumb screen left (code `handFacing` and the 2x crop agree).
- `tsc --noEmit`: no errors outside `tests/` (`out/logs/edu54-r3i-tsc.log`).
- Open: draft clip / seek parity not re-rendered (`EDU-EP54-DRAFT-R2` B04-SH04 is stale).

## Draft cut EDU-EP54-DRAFT-R4 (Editor, 29 Nov 2026, after Boss ending r3i; BOARD-R4 / VOICE-R4 / sound-cues.json; base `5b7a65c8`, uncommitted)

- Render: same command as R2 / R3 (Node 22, `--gl=angle`), `out/logs/ep54-draftR4-render.log`, 212 s. 22 of 22 repainted, reason "shared code or art" (only `B04-SH04.ts` is newer than the R3 cut among `src/`, `public/`, `scripts/storyboard-page/`). `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, 540x960, 1792 f, 59.733 s, -16.0 LUFS, true peak -3.3 dBTP, LRA 2.4. Decoded audio MD5 equals DRAFT-R3.
- Other shots: f0-1673 against DRAFT-R3, min PSNR 42.91 dB (f1120; difference image not viewed). f1674-1791 differs (< 40 dB) only at local 82-117.
- B04-SH04 (viewed, local 0,40,66,80,84,88,92,96,100,104,110,117): both hands stay on the head to 117; `10` to 84, `11` clear from 88; face sunk and mouth turned down from 96; caption below the chin. Boundary stills 1670-1677: hard cut at 1674, no blank or wrong frame.
- `sound-cues.py` exit 0 (run after the render; audio unchanged).
- Evidence: `out/edu54/archive-draft-R4/`, store `projects/edu/EDU/qa/`: `EDU-EP54-DRAFT-R4.mp4`, `EDU-EP54-DRAFT-R4_B04-SH04.mp4` (f1674-1791, 118 f), `R4-B04-SH04-sheet.png`, `R4-boundary-1674.png`, `R4-sample_B04-SH04_f1778.png` (composition `EDU-EP54-SHORT`, scene B04, shot B04-SH04, frame 1778, BOARD-R4).
- Review rows: `clips.mjs` updated all 22 `clips.draft.key`; times unchanged. Row text not changed (Film). Copy before: `out/logs/ep54-review-rows.before-draftR4.json`.
- Open: B04-SH04 row text and board camera / acting lines still describe the earlier ending (Film). Not run: seek parity, Studio, listening, caption-zone, page build or publish.


## Final render EDU-EP54-SHORT (Editor, 29 Nov 2026; EDU-EP54-DRAFT-R4 passed by the user in chat; BOARD-R4 / VOICE-R4 / sound-cues.json 59 cues; base `5b7a65c8`, uncommitted)

- Render stage final: `node scripts/render.mjs EDU-EP54-SHORT --rows=scripts/edu-series/ep54/short/review-rows.json --gl=angle --timeout=180000` (Node 22), 352.6 s, 22/22 scenes first full-size render, `out/logs/ep54-final-render.log`. The "Was not able to close puppeteer page" trace after the archive line is on exit; exit code 0.
- Gate: the draft clip keys had changed since the page passes, so `verdicts.py --pass-open draft --round 2026-11-29` recorded all 22 shots `ok` (note `default (round 2026-11-29)`) from the user's chat pass of DRAFT-R4. `short/reviews.json` only; the artifact db was not written. Copy before: `out/logs/ep54-reviews.before-final.json`.
- File: 1080x1920, 30 fps, 1792 f, 59.733 s, AAC 48 kHz stereo, 27,415,846 bytes, sha256 `b5c9b8ef...cfe530`. -14.0 LUFS, -1.5 dBTP, LRA 2.2 (ffmpeg ebur128). render.mjs normalised it from -16.1 LUFS / -3.3 dBTP in `dynamic` mode, so layer distances can differ slightly from the draft the user heard.
- Mix: unchanged. The played stem is still named `EDU-EP54-SHORT-draft-stem-v1.wav` (store `-v1c`, byte-identical to `public/`); it is the final mix, the name is historical (renaming it would repaint). `sound-cues.py` exit 0 (59 cues, 0 swaps).
- Final vs DRAFT-R4 picture (final scaled to 540x960): PSNR mean 36.7 dB, min 32.9 dB (f1120); f1120 viewed, difference is paint resolution only.
- QA viewed: `out/edu54/final/` `whole-A.png`, `whole-B.png` (every 15th frame), `cuts.png` (21 cuts F-1/F/F+1), `wipes.png`, `cards.png` (35 cards with the safe box). No blank or wrong-shot frame outside the paper wipes; captions inside x 120-888, bottom y 1344; K33 on its box. `caption-zone.py` numbers (`capzone.json`) are on the burned-in text, so they are not a background pass/fail (EC01 stroke kept by eye, as on the draft).
- Seek parity: single-frame process vs sequential stills 73.5 dB or higher (f47, 323, 1120, 1437, 1740). Stills vs MP4 frames 38.7-47.7 dB.
- freezedetect (n=0.001, 1 s): f726-772, f785-820, f1252-1283, f1287-1354 near-still holds (B02-SH05, B03-SH05), same picture as the passed draft. No black frames; no silence of 0.4 s or more below -55 dB.
- Samples (final, BOARD-R4): B01 f25, B02 f560, B03 f1330, B04 f1778; `out/edu54/final/samples.png`.
- Store: renders `projects/edu/EDU/renders/EDU-EP54-SHORT/5b7a65c87242-dirty-202611292044/`, QA `projects/edu/EDU/qa/ep54-final/`. Published video only: `$REELS_STORE/publish/edu/EDU/EDU-EP54-SHORT/EDU-EP54-SHORT.mp4` (status `waiting: cover`).
- Lock list: removed unused `narration-v1`, `-v2`, `comedy_sad-trombone-two-note_01`, `reveal_harp-gliss-up_02` (45 -> 41; store copies kept; copy before `out/logs/ep54-assets.lock.before-final.json`). `narration-v3` stays locked as the input of `short/voice-recut-R4.py`. Untracked `public/narration/...-v1/-v2/-v3.wav` remain on disk: commit only `-v4`.
- Review page built locally (`out/review-pages/EDU-EP54-SHORT/`, `finalCut` in rows), not published.
- Not done: listening, Studio, user review of the final, pin (W7), cover (W6c), publish copy (W6d).

## W8.4 kit intake (boss-apply, 2026-11-29): N/A

- No new `PEOPLE`, `ANIMALS` or reusable `WARDROBE` entry. Cast is existing `PEOPLE` ids; Tee is `man-parted + office-shirt`. `teeExtras`
  (lanyard, steel watch), psych-book, `new: tie` and the darker man-shaved hair are episode art and stay in `src/painted/edu54/`.
- `kit/back.ts` opt-in check: A/B of `EDU-EP52-SHORT` (the other `armShade.join` consumer), HEAD `back.ts` vs working tree, 125 half-size
  frames (every 15 f): max channel difference 6/255, none over 8. Frames `out/edu54/kit-intake/{old,new}/`, `diffmax.txt`. This supersedes
  the earlier statement that no other consumer sets `armShade` (EP52 sets it; its pictures are unchanged on the sampled frames).
- `context-map.md`: added `kit/clip-circle.ts`.
