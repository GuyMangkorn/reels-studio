# EP41 build notes

## W3.1 look frames (Boss, 2026-11-27)

Not user-approved; not viewer-checked. Inputs: `EDU-EP41-BRIEF-R1` ("Look frames needed", spikes), `EDU-EP41-BOARD-R1` rows B01-SH01, B02-SH03, B02-SH05, B06-SH03, checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work.

**Stills (v4, 1080 × 1920, caption and chrome on):** `out/edu41/looks/v4/LF-STOP.png`, `LF-HEAD.png`, `LF-HEAD-L08.png` (companion, L08 end state), `LF-BUS.png`; sheet `out/edu41/looks/v4/sheet.png`; joint crops 2x `out/edu41/looks/v4/crops-2x.png`; measures `out/edu41/looks/v4/measure.txt`. Asset store: `projects/edu/EDU/looks/` (`store.py archive --kind looks`, 6 files). Render: `sh scripts/edu-series/ep41/short/render-looks.sh <version> [IDs]`; measure: `node --import tsx scripts/edu-series/ep41/short/measure-looks.ts`. Earlier rounds v1–v3 in `out/edu41/looks/`.

**Code:** `src/painted/edu41/` set.ts, cup41.ts, hand41.tsx, insert41.tsx, looks.ts, look.tsx, look-index.ts (episode code; no kit change). `npx tsc --noEmit`: no error in edu41 (the one repo error, `tests/render-options.test.ts` `rows`, is not from this work).

### Measured numbers

| Look | Numbers |
| --- | --- |
| LF-STOP | PAO lead 1609 px (head top y 311, chin y 785, head 474 px, centred x 539); straw end y 669 at the rig mouth y 667; cup lid y 880, base y 1168, 144 px wide at the top; faces and lid above y 1060, the cup body and hand reach the caption band (VD41-09 allows it in SH01) |
| LF-HEAD / L08 | screen plane: head x 220–905, y 318–1058 (above the band); palate y 862; junction (600, 740); dial (470, 560) Ø 170; forehead glow (820, 520) |
| LF-BUS | DRIVER lead 785 px (head 262 px, x 242); PAO lead 853 px (head 223 px, x 877); sticker centre (1050, 536), radius about 27 px; YAI head (708, 505), 34 px, behind the cab |

### Spike status

- **SP41-1** slush cup: big cup in Three.js under a five-finger `Hands3D` grip (wrap on the body, thumb along the axis), dome lid, red slush with flecks, beads, "20.-" sticker, icon, straw to the lips; bare 3D forearm with a round elbow cap. Proved at level 1 only; levels 0.85/0.55/0.30 and the small green cup are in the spec but not rendered; `crushed` exists only as a 2D painted shape (LF-BUS); no 2D figure-scale twin yet. Partial.
- **SP41-2** decals: `cheeks-sucked` and `sweat-decals` (`faceDecals` in looks.ts). `tongue-up-open` not built (B05, no look frame).
- **SP41-3** INSERT-HEAD: built (painted head + SVG frost, branches, junction, trunk, dial with icon lamps, glow and S star, warm-tongue and pulse states in code). Picture limits hold in both stills: frost on the palate only, the forehead glow only with the forehead lamp lit, no line from the palate or dial to the forehead other than the forehead branch into the junction. Pulse and warm-tongue states not rendered.
- **SP41-4** minibus exterior: not built (no look frame shows it). Interior: SET-BUS.
- **SP41-5** SET-BUS: built, restaged (below); seated card with the DF-20261116 cheat (wheel and dash 0.23 m lower, `CAB_DROP`).

### Restages for Film (feasibility; the board's camera lines are estimates)

- **R-01 LF-STOP:** camera turned to yaw 12 about PAO, eye (0.37, 1.32, 0.60), `hy` 600 (lens shift) so the head sits at y 311–785 as the row asks. The shelter's back panel fills most of the background; only a sliver of sky shows. Film decides whether SH01 needs more hot sky (a lower eye or a larger yaw).
- **R-02 LF-BUS:** BOARD B06-SH03 gives yaw 180 with a look target behind the camera (yaw 0), and from the dash both figures sit 0.5–0.7 m away, so they fit the width only at f ~400 with the wheel below the frame. Restaged: camera 0.65 m in front of the windscreen looking in (0.06, 1.40, 1.90), yaw 0, f 760; PAO on the top step at (0.68, −0.30, 0.50); driver's seat x −0.45; the folded door leaves at the rear of the opening so the sticker shows behind PAO. Cost: the bus nose fills the lower third; **YAI is not visible** (seen through the door only from the REVERSE camera of SH04); the sticker is small at the right edge.

### Anatomy and thumb record (anatomy-check, hand-drawing section 7)

- anatomy check: B01-SH01 (LF-STOP) PAO: reads as a sweaty boy, eyes shut, cheeks hollow, sucking a straw from a red slush cup held at his chest; R arm: shoulder → elbow down by the ribs → forearm across → hand wrapping the cup body; L arm: shoulder → elbow slightly bent → mitten beside the hip at the upper thigh; legs straight to below the frame; weight on both feet; AN01–AN12 ok (teen card 1.55 m, 3.96 heads; 3D forearm 0.193 m against bone 0.204 m = 0.95; feet out of frame, AN09–AN10 not judged); AN13–AN15 ok (palm toward the midline, elbow down; round elbow cap since v4); sheet `out/edu41/looks/v4/sheet.png`, crop `out/edu41/looks/v4/crops-2x.png`.
- anatomy check: B06-SH03 (LF-BUS) DRIVER: reads as an old driver seated behind a large wheel, mouth open in surprise; R arm: shoulder → elbow forward-down → fist on the left of the rim; L arm: shoulder → elbow → fist on the upper right of the rim; thighs forward, shins down; weight on the seat; AN01–AN10 ok, AN12 n/a (still); **AN11 open: eyes look forward-left, not at the crushed cup, and the front card cannot turn the head toward PAO**; AN13–AN15 ok; hands sit at knee height because of the CAB_DROP cheat; sheet as above.
- anatomy check: B06-SH03 (LF-BUS) PAO: reads as a boy in profile on the bus step facing the driver, left hand on his forehead, right hand down by his side with a crumpled cup; L arm: shoulder → elbow forward and up → mitten on the forehead; R arm (far): hangs behind the body → fist at the hip; legs straight, feet on the step; weight on both feet; AN01–AN10 ok, AN13–AN15 ok; **AN11 open: the near forearm crosses his face, so the `tired` face does not read** (staging: a three-quarter view or the far arm would clear it; Film's call).
- thumb check: LF-STOP PAO RIGHT five-finger wrap (line `PAO RIGHT hand, wrap grip on the cup body, shows back, fingers screen right`): up ok (`handFacing` = {shows: back, thumbOnScreen: up}; picture thumb on the upper edge).
- thumb check: LF-BUS DRIVER RIGHT and LEFT fist mittens on the wheel (shows back): code `mittenThumbSide(side, 'back')`; **picture not legible (round fists at about 30 px) — open**.
- thumb check: LF-BUS PAO LEFT open mitten on the forehead (shows back): code `mittenThumbSide('left', 'back')`; **picture: thumb lobe hidden — open**.
- arm check: PAO right (LF-STOP): attached ok (painted upper arm `exact` to the 3D elbow, cap; wrist inside the 3D hand). Upper-arm length is the rig's own (not measured).

### Open items

1. R-01, R-02 restages need Film's decision at the scene-sheet pass.
2. AN11 open on DRIVER and PAO in LF-BUS; mitten thumbs not legible in LF-BUS.
3. SP41-1 levels, small cup, 3D crushed state and 2D twin; SP41-2 tongue; SP41-4 exterior bus; CK-STOP-WIDE (optional) not painted.
4. Finding for dev-findings (proposed, not filed): `store.py archive --kind looks` files stills flat under `projects/edu/EDU/looks/` by file name, so `LF-*.png` IDs shared across episodes can overwrite each other; prefix future look IDs with the episode or archive under a per-episode kind.
5. Viewer check and the anatomy check by Film (W3.1 → W3.2) not run.

## Viewer check, look frames v4 (film-apply, 2026-11-27)

- Findings: [short/viewer-check-look.json](short/viewer-check-look.json). LF-HEAD pass (4 M); LF-STOP fail (5 C, 3 M); LF-HEAD-L08 fail (1 C, 3 M); LF-BUS fail (8 C, 2 M). C fixes: 8 decided, 6 need Film.
- `viewer-check.py bundle --stage look` reads `looks` in review-rows.json, which has none yet; record written by hand with the tool's `hash`/`result` keys.
- anatomy check: LF-STOP PAO: reads as sipping with a thumbs-up at the cup; AN07 open: STOP-C4; AN03 open: STOP-C3; AN14 open: STOP-C5 (hand shape); AN15 open: STOP-M3; sheet out/edu41/looks/v4/viewer-check/crops-hands-pao-wheel.png
- anatomy check: LF-BUS PAO: reads as covering his face; AN03/AN07 open: BUS-C2; sheet out/edu41/looks/v4/viewer-check/crops-face-dial.png
- anatomy check: LF-BUS DRIVER: reads as crouching with a loose hoop; AN07 open: BUS-C5; AN09 open: BUS-C4; AN11 open: BUS-M1; sheet out/edu41/looks/v4/viewer-check/crops-hands-pao-wheel.png

## Look-frame fix round 1, design pass (Film, 2026-11-27)

- Fix list: [short/fixlist.md](short/fixlist.md) F-01–F-29, owner Boss, all open. Brief `EDU-EP41-BRIEF-R1.1`, board `EDU-EP41-BOARD-R1.1`, rows `EDU-EP41-ROWS-R1.1` (review page: pending).
- R-01 confirmed (no camera change; heat by light and value, F-11). R-02 replaced by the AISLE camera (F-02); B06-SH04 moved to the rear side of the line (F-03).
- Finding: BRIEF-R1 put YAI "through the door" in B06; with the bus stopped 8–9 m past the shelter she is behind the bus from every inside camera (est bus frame (2.45, 0.55, −8.25)). Her callback is now the off-screen slurp S39 only.
- Camera numbers in F-02/F-03 are Film's projection with the `ycam` formula on the set-plan points (scratch script, not committed); `shot-projection.py` and Boss's measured v5 frame win.
- Anatomy: no new frame in this pass; action and hand lines for the new B06-SH03 poses are in the board. Record lines come with Boss's v5 render and Film's round-2 viewer check.

## Look-frame fix round 1, apply pass (Boss, 2026-11-27)

Not user-approved; not viewer-checked (round 2 is Film's). Inputs: [short/fixlist.md](short/fixlist.md) F-01–F-29, `EDU-EP41-BRIEF-R1.1`, `EDU-EP41-BOARD-R1.1`, checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. Nothing committed.

- **Stills (v5, 1080 × 1920, caption and chrome on):** `out/edu41/looks/v5/LF-STOP.png`, `LF-STOP-F0.png` (B01-SH01 frame 0), `LF-HEAD.png`, `LF-HEAD-L08.png`, `LF-BUS.png`; sheet `out/edu41/looks/v5/sheet.png` (viewed); crops `out/edu41/looks/v5/crops/all.png`, `hands-3x.png`, `legs-sky-face.png`; measures `out/edu41/looks/v5/measure.txt`. Store: `projects/edu/EDU/looks/EP41-*-v5.png` and `EP41-looks-v5-*` (`store.py archive --project EDU --kind looks`; EP41- prefix so other episodes' `LF-*` cannot overwrite them).
- **Code:** `src/painted/edu41/` looks.ts (mitten, crushed cup, cheek decals, AISLE LF-BUS, LF-STOP-F0), set.ts (SET-BUS rebuilt for the AISLE lens, hook-close light in SET-STOP), insert41.tsx (mouth, shirt, dial, dim state), cup41.ts / hand41.tsx (jumbo cup, sticker turn, cup depth stand-in, 3D forearm off), new wash.ts; kit `src/painted/kit/cast.ts` (straight-leg knee disc, F-09; affects every kit straight leg). `npx tsc --noEmit`: no error in edu41 or cast.ts. `npm test`: 485/489, the 4 failures are `fs.globSync` missing in this Node (loudness, new-shot, render-inputs, segments), not from this work; context map ok.
- **Finding (for dev-findings, proposed):** the kit's `washAt` / `wWash` take p5.brush's 0..255 fill alpha; EP41's W3.1 code passed 0..1, so every wash (shade, haze, rim light, grain) painted at under 1/255 and the v4 frames read flat (STOP-M2, HEAD-M4, BUS-M2). Fixed with `edu41/wash.ts` (0..1 wrappers). Other episodes that pass 0..1 to `washAt` have the same silent fault (e.g. a quick grep before reuse).
- **Measured restage deviations (measured wins, read kept):** LF-BUS driver card raised 0.25 m (the DF-20261116 seated card sits low; at 0 his head covered the wheel): head y 483–730 (est 579–797), grips y 805–816 (est 910–926); rail x 15 (est 57); school-sign back moved to the windscreen's top door-side corner to keep it off PAO's head. Everything else within about 40 px of Film's estimates (measure.txt).

### Anatomy and thumb record (v5)

- anatomy check: B01-SH01 (LF-STOP) PAO: reads as a sweaty boy, eyes shut, cheeks pinched, sucking a straw from a jumbo red slush cup held low at his chest; R arm: shoulder → elbow down by the ribs → forearm across → hand wrapping the lower cup body; L arm: shoulder → elbow slightly bent → mitten beside the hip; legs straight below the frame, no knee notch; weight on both feet; AN01–AN12 ok (feet out of frame, AN09–AN10 not judged; forearm 0.173 m against bone 0.204); AN13–AN15 ok; sheet `out/edu41/looks/v5/sheet.png`, crops `out/edu41/looks/v5/crops/all.png`, `legs-sky-face.png`.
- anatomy check: B01-SH01 frame 0 (LF-STOP-F0) PAO: reads as a boy sucking the straw over a giant cup; R hand wraps the cup's lower body; AN01–AN15 ok for what is in frame (arms below the shoulders only); sheet as above.
- anatomy check: B06-SH03 (LF-BUS) PAO: reads as a tired boy on the bus step, left palm on his forehead, eyes on the driver, right fist holding a crushed cup by his thigh; L arm (far): shoulder → elbow forward in front of the far chest → forearm up the far side of the face → palm on the forehead/hairline; R arm: shoulder → elbow by the waist → fist in front of the right thigh; legs straight, feet on the top step; weight on both feet; AN01–AN12 ok (upper arm 0.21, forearm 0.20 m designed against bone 0.204), AN13–AN15 ok; the hand sits a little high (forehead/hairline) to keep both eyes clear; the 22° three-quarter reads close to front; sheet `out/edu41/looks/v5/sheet.png`, crop `crops/all.png`, `crops/hands-3x.png`.
- anatomy check: B06-SH03 (LF-BUS) DRIVER: reads as an old driver seen from behind over his seat back, hands on the wheel, head turned to profile looking down-left in surprise; L arm: shoulder (behind the torso) → elbow (behind the seat back) → forearm up → fist on the rim at screen left; R arm: hidden by the torso → fist on the rim at screen right; seated, no legs visible; AN01–AN10 ok, AN11 ok (head turned about 65° from the torso, eyes down toward the cup), AN12 n/a; AN13–AN15 ok; head is an episode overlay (`paintHeadSide`) on the kit back-three-quarter body; sheet as above, crop `crops/hands-3x.png`.
- thumb check: LF-STOP PAO RIGHT five-finger wrap (`shows back, fingers screen right`): code `handFacing` {back, up}; picture: thumb behind the cup (depth stand-in), fingers round the front: up ok.
- thumb check: LF-STOP PAO LEFT mitten at rest (`shows back, fingers down`): code `mittenThumbSide('left','back')`; picture thumb lobe toward the midline (screen left): ok.
- thumb check: LF-BUS PAO LEFT open mitten on the forehead (`shows back, fingers up and screen left`): picture lobe on the upper-right edge: ok (3x crop).
- thumb check: LF-BUS PAO RIGHT fist on the crushed cup (`shows back, fingers down`): picture lobe on the screen-right edge: ok.
- thumb check: LF-BUS DRIVER LEFT fist on the rim (`shows back, fingers up`): lobe screen right: ok. DRIVER RIGHT: lobe screen left: ok.
- arm check: PAO right (LF-STOP): attached ok (rig arm to the 3D wrist, `exact`). PAO left and right (LF-BUS): attached ok (episode forearm and mittens over the rig arm ends). DRIVER both: attached ok where visible.

### Open items

1. Film round-2 viewer check of v5 (F-05 acceptance on the 270 px sheet; F-21 three-quarter strength; driver head size after the raise).
2. B02-SH05 branch fade (6 frames) and B06-SH04 are shot-build work; `slush-cup crushed` 3D twin stays SP41-1 scope.
3. dev-findings entry for the 0..255 wash alpha (proposed above; rule documents are not edited in production).

## Look-frame viewer check, round 2 (Film apply pass, 2026-11-27)

Stills `out/edu41/looks/v5/` (v5), rows `EDU-EP41-ROWS-R1.2` (looks added). Blind read done before any brief or record. Full findings, with round 1 kept under `previous`: [short/viewer-check-look.json](short/viewer-check-look.json). Nothing painted or committed.

- LF-STOP **fail**: STOP-R2-C1 (cheek cut-outs, F-05 not met), STOP-R2-C2 (left mitten two ovals, F-08 not met); 4 M.
- LF-STOP-F0 **fail**: F0-R2-C1 (second mouth above the pucker), F0-R2-C2 (same cheek cut-outs); 2 M.
- LF-HEAD pass (2 M), LF-HEAD-L08 pass (1 M), LF-BUS pass (7 M).
- Boss's round-2 points: F-05 fails (above). F-21 turn reads near front (M; stronger turn needs film); palm height accepted. Driver head large but read holds (M; change needs film). F-21 eyes-on-driver not built (eyes shut, M).
- Open: fix round 2 (AI12, Boss) for the four C lines; values in the JSON `fixNote`. Then re-check LF-STOP and LF-STOP-F0 only.
- anatomy check: B01-SH01 (LF-STOP) PAO: reads as a boy sucking a straw, eyes shut; AN01 FAIL face (cheek cut-outs), left hand outline FAIL (two ovals); other AN01–AN15 ok where in frame; sheet `out/edu41/looks/v5/sheet.png`.
- anatomy check: B01-SH01 frame 0 PAO: face FAIL (second mouth, cheek cut-outs); right cup hand ok; sheet as above.
- anatomy check: B06-SH03 PAO: reads as a tired boy holding his forehead; AN11 FAIL (eyes shut, target is the driver; graded M), other AN01–AN15 ok; DRIVER: reads as a surprised old driver at the wheel; AN03 weak on the right fist (M); sheet as above.
- anatomy check: B02-SH03/SH05: no posed limbs (diagram head).

## Look-frame fix round 2, apply pass (Boss, 2026-11-27)

Not user-approved; not viewer-checked (Film re-checks LF-STOP, LF-STOP-F0 and the LF-BUS eyes). Inputs: [short/viewer-check-look.json](short/viewer-check-look.json) round-2 `fixNote`s, [short/fixlist.md](short/fixlist.md) round 2 F-30–F-33; checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. Nothing committed; review page rebuilt, not published.

- **Stills (v6):** `out/edu41/looks/v6/LF-STOP.png`, `LF-STOP-F0.png`, `LF-BUS.png` re-rendered; `LF-HEAD.png`, `LF-HEAD-L08.png` copied from v5 unchanged. Sheet `out/edu41/looks/v6/sheet.png` (viewed); crops `out/edu41/looks/v6/crops/cheeks-hand.png` (LF-STOP face, LF-STOP-F0 face, LF-STOP left hand at 2x), `crops/bus-eyes-v5-v6.png`; measures `out/edu41/looks/v6/measure.txt` (unchanged from v5 for every placement). Store: `projects/edu/EDU/looks/EP41-LF-STOP-v6.png`, `EP41-LF-STOP-F0-v6.png`, `EP41-LF-BUS-v6.png`, `EP41-looks-v6-sheet.png`, `EP41-looks-v6-cheeks-hand.png`, `EP41-looks-v6-bus-eyes.png` (the two HEAD stills are byte-identical to the stored `EP41-LF-HEAD*-v5.png`). Review rows `looks` point at v6; page `out/review-pages/EDU-EP41-SHORT/index.html`.
- **Code:** kit `src/painted/kit/head.ts`: new `FaceState.suck` 0..1 (front head only): the head outline itself pinches in by 0.09 head units between v 0.3 and 0.98 (sin² bump, no corner), a feathered crescent and cheekbone highlight inside it, and no rig mouth. No existing consumer sets `suck`, so no other shot changes. `src/painted/edu41/looks.ts`: `faceDecals` paints only the pucker and sweat (sliver, second ink and crescent removed, `CHEEK`/`STOP_BG` removed); `mitten(..., {merged: true})` one-outline palm and thumb via `polarUnion`; LF-BUS PAO `eyes: 'half', squint: 0, look: [0.9, 0.1]`, seed 4451 → 4452.
- **Finding (for dev-findings, proposed):** the kit blink (`blinking(t, seed)`) runs on the head seed (`seed + 1` in `cast.ts`), so a still at t 0 can land on a blink and paint `shut` whatever `faceState.eyes` says (v5 LF-BUS: head seed 4452 blinks at t 0). Check `blinking(t, seed + 1)` before reading eyes on a look still.
- **Checks:** `npx tsc --noEmit`: no error under `src/` (existing test-file errors only). `npm test`: 485/489, the same 4 `fs.globSync` failures as round 1; context map ok.

### Anatomy and thumb record (v6)

- anatomy check: B01-SH01 (LF-STOP) PAO: reads as a sweaty boy, eyes shut, cheeks sucked in, sucking a straw from a tall red cup held at his chest, left hand hanging by his hip; face one contour ear to chin, pinch about 19 px at the 474 px head; AN01–AN12 ok (feet out of frame, AN09–AN10 not judged), AN13–AN15 ok; sheet `out/edu41/looks/v6/sheet.png`, crop `out/edu41/looks/v6/crops/cheeks-hand.png`.
- anatomy check: B01-SH01 frame 0 (LF-STOP-F0) PAO: reads as a boy with drawn-in cheeks sucking the straw over a giant cup; one mouth (the pucker); R hand wraps the cup's lower body; AN01–AN15 ok for what is in frame; sheet and crop as above.
- anatomy check: B06-SH03 (LF-BUS) PAO: reads as a tired boy on the bus step, palm on his forehead, half-lidded eyes turned screen right to the driver, fist with a crushed cup by his thigh; AN11 ok (eyes on the target), AN01–AN12 ok, AN13–AN15 ok; DRIVER unchanged from v5 (AN03 weak right fist, M, Film's note); sheet as above, crop `out/edu41/looks/v6/crops/bus-eyes-v5-v6.png`.
- thumb check: LF-STOP PAO LEFT mitten at rest (`shows back, fingers down`): code `mittenThumbSide('left','back')`; picture: thumb swelling on the screen-left (midline) edge, merged into the palm, one outline: ok.
- thumb check: LF-STOP PAO RIGHT five-finger wrap: unchanged from v5 (thumb behind the cup): up ok. LF-BUS hands unchanged from v5: ok as recorded there.
- arm check: PAO left (LF-STOP): attached ok (mitten over the rig arm end at the wrist).

### Open items

1. Film's re-check of LF-STOP, LF-STOP-F0 and the LF-BUS eyes on v6 (round 2 is the last fix round).
2. Not in round 2's scope and still open as M lines: the hard-edged cheek rim light polygon (STOP/F0 M, F-11 feathered rim); the review page lede still says "(v5)" (Film's row text).
3. dev-findings entries proposed: the 0..255 wash alpha (round 1) and the t-0 blink (above).

## Look-frame viewer re-check, v6 (film-apply, 2026-11-27)

Stills `out/edu41/looks/v6/` LF-STOP, LF-STOP-F0, LF-BUS; blind read before any record. Findings with rounds 1 and 2 under `previous`: [short/viewer-check-look.json](short/viewer-check-look.json). Nothing painted.

- LF-STOP pass (6 M), LF-STOP-F0 pass (4 M), LF-BUS pass (7 M). No C fault left. F-30 to F-33 confirmed on the picture. LF-HEAD and LF-HEAD-L08 keep their round-2 passes.
- anatomy check: B01-SH01 (LF-STOP) PAO: reads as a sweaty boy sucking a straw, eyes shut, left hand hanging by the hip; AN01–AN08, AN11, AN13–AN15 ok (cheek and mitten M), feet out of frame so AN09–AN10 not judged; sheet `out/EDU-EP41-SHORT/viewer-check/look/sheet-01.png`, crop `out/edu41/looks/v6/crops/cheeks-hand.png`.
- anatomy check: B01-SH01 frame 0 PAO: one mouth, cheeks one contour, right hand wraps the cup; ok for what is in frame; sheet and crop as above.
- anatomy check: B06-SH03 PAO: reads as holding his forehead, looking screen right at the driver, crushed cup in the other fist; AN11 ok, forearm over part of the right eye (M); DRIVER unchanged (weak right fist, M); sheet as above, crop `out/edu41/looks/v6/crops/bus-eyes-v5-v6.png`.
- Review rows lede now says v6; page rebuilt, not published.

## W5.1 timed scene sheets (Film, 2026-11-27)

- Sheets [short/storyboard.md](short/storyboard.md) `EDU-EP41-BOARD-R2` (`ready-for-dev`, 1887 frames, VOICE-R1 untrimmed 62.87 s); rows `EDU-EP41-ROWS-R2` timed; page `out/review-pages/EDU-EP41-SHORT/index.html` rebuilt, not published; brief `EDU-EP41-BRIEF-R1.2`. Nothing committed.
- Projection: every world camera checked with the `ycam` formula in a scratch script (same math as `src/painted/kit/ycam.ts`; it reproduces LF-BUS's measured PAO head x 317, y 654–828 against 317, 645–820). `scripts/shot-projection.py` takes a target camera without `hy` lens shift, so it was not used for the yaw-and-hy cameras. Proposed tool change (TL, not made): a `--ycam` mode in `shot-projection.py` (yaw, f, hy, pitch) so these checks are repeatable.
- Projection fixes against the R1.1 board: B01-SH02 and B03-SH01 chin out of the band; B01-SH03 lead 365 → 504 px; B03-SH02–SH04 bus moved clear of Pao's head; B04-SH01 bus off frame (cannot be in a FRONT close); B04-SH02 head out of the band; B05-SH01 YAI seated 487 px; B05-SH03 YAI's foreground head clear of Pao; B06-SH02 Pao hidden behind the bus's front side wall from the board's DOOR camera, camera moved; B06-SH04 settled (hy 380).
- Cut timing: cuts sit in measured gaps; the half beat of silence before "วันนี้ร้อน" is the locked 0.36 s pause (57.71–58.07 s), split across the B06-SH03/SH04 cut. L12's second "ไม่ทิ้ง" has no measured gap: f1109 ±5, Editor snaps it.
- Viewer-check M notes taken for shot build: M1 cheek rim, M2 snowflake icon and clear wall, M3 pink octagon, M4 driver head ≤ 1.3 × Pao's, M5 sticker Ø 0.16 and sign back, M6 soft sun patches, M7 insert neck line. The rest stay row notes.
- Anatomy: no frame rendered in this pass, so no new record line; action and hand lines for every posed figure are in the sheets; Boss records the anatomy and thumb checks on each plate.


## W5.2 batch A, hard shots B01–B03 and shared assets (Boss, 2026-11-27)

Not user-approved; not viewer-checked; no video render. Inputs `EDU-EP41-BOARD-R2`, `EDU-EP41-BRIEF-R1.2`, `voice-measure.json`; checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. Nothing committed. Checkpoint stop (AI09, about 78 tool calls): the open items below are the next invocation's start.

- **Plates (registered `EDU41-<shot>`, `src/painted/shots/edu41.tsx`):** B01-SH03, B01-SH04, B02-SH01, B02-SH02, B03-SH02, B03-SH03, B03-SH04 in `src/painted/edu41/shots/`. Close shots carry the SP41-1 3D cup and five-finger `Hands3D` as the plate Overlay (`close41.tsx` `closeOverlay`, same per-frame function as the paint).
- **Shared code:** `shot41.ts` (N41, START41, camera lines, keyed/stepped), `pao41.ts` (2D cup twin `cup2d`, `paoFigure`, M1 `cheekRim`, `sweatMore`, YAI `yaiSeated` + `yaiSip`, SP41-2 `tongueUp`, `painStar`, `POSES41`, `DEADPAN`), `close41.tsx` (`paoClose`, `paoHand`, `cupOnFrame`, `lipsOf`, `armRatio`), `bus41.ts` (SP41-4 `paintMinibus`: far/approach/braking with nod, closed or open door with sticker; ENV-HEAT `heatShimmer`, `heatWobble`, new since the kit has no heat layer), `inset41.ts` (VD41-03 pop, rule and book insets), `spikes41.ts` (spike stills via the look entry), `cup41.ts` (`cupWallPt`, `LEVELS`, `withLevel`, `CupSpec.crushed`), `hand41.tsx` (3D crushed state, M2 icon texture, wall alpha 0.08, silhouette ink instead of the hull, cached textures, geometry disposal, extra hands). `looks.ts` `SH04_CAM` = BOARD-R2 local-50 value with hy 380, `SH04_CAM_START` added. `set.ts`: M3 pot dabs, clock hour and second hands (`clockSec`), `road` hook, M5 sign bracket and rim, front leaf 0.22 m with sticker Ø 0.16 (`STICKER_R` 0.08, `STICKER` z 1.09), M6 feathered sun patches. `insert41.tsx`: M7 open neck outline, back-collar band, collars repainted.
- **QA stills (viewed):** round 1 `out/edu41/w52/a1/sheet-<shot>.png`, `sheet-B03-all.png`, crops `crop-b0103.png`, `crop-b0202.png`; round 2 (after fixes) `out/edu41/w52/a2/sheet-<shot>.png`, `review-a2.png` (B01-SH03, B02-SH02, B03-SH02 + spikes). Spikes `out/edu41/looks/w52-spikes/` SP41-1-CRUSH, SP41-2-TONGUE, SP41-3-PULSE, SP41-3-WARM (+ LF-BUS, LF-HEAD for M5/M7). Labels burn shot ID, deliverable, TH time, plate f. Measures `out/logs/edu41-measure.log` (`node --import tsx scripts/edu-series/ep41/short/measure-shots.ts`).
- **Checks:** `npx tsc --noEmit`: no error under `src/` (existing test-file errors only). `scripts/context-map.py`: ok. `npm test`, Studio seek and `caption-zone.py` not run.

### Measured numbers (BOARD-R2 values in brackets)

| Shot | Numbers |
| --- | --- |
| B01-SH03 | PAO lead 511 → 557 px (504 → 550), head top 608 → 602, head x 859 → 899, feet 1119 → 1159; YAI head top 703 (719), seated 305 → 326 px (289), head x 631 → 642 (658 → 669); YAI arms 1.00 × bone |
| B01-SH04 | head top 278 → 261 (299 → 285), chin 707 → 752 (727 → 775); lid y 791 at the lips, pushed lower toward the lens; sticker (655, 889) at f51 |
| B02-SH01 | head top 409 → 399 (430 → 400), chin 821 → 914 (840 → 912); level 0.97 → 0.85 stepped; lid y ≤ 1060 after the +0.02 m cup lift (was 1068 at f121) |
| B02-SH02 | head top 332, chin 564 → 587 (end 344 / 599); cup top y about 272–276 (203; grip lowered, see open items) |
| B03-SH02 | head x 798 → 831 (798 → 832), top 519 → 500 (534 → 517); bus x 508–579 (543) left of his head |
| B03-SH03 | lead 552 → 611 (545 → 603), head top 640 → 634; bus x 496–587 → 441–585, y 629–768 at the end (627–798) |
| B03-SH04 | lead 511 → 570, head top 645 → 638 (651 → 646); bus box x −241–658, y 291–1144 at the end (nose fills the left half) |

### Anatomy and thumb record

- anatomy check: B01-SH03 PAO: reads as a boy sucking a straw from a red cup held at his chest, eyes shut then glancing up-left; R arm: shoulder → elbow down → mitten on the cup body; L arm hangs (rig rest); legs straight, weight on both feet; AN01–AN12 ok, AN13–AN14 ok; sheet `out/edu41/w52/a2/sheet-B01-SH03.png`, crop `out/edu41/w52/a1/crop-b0103.png`.
- anatomy check: B01-SH03 YAI: reads as an old woman seated on the bench lifting a small cup to her mouth; round 1 AN05 FAIL (elbows flared up), fixed in round 2 (lower-elbow IK `ikDown`), arms 1.00 × bone; legs P31 seated, weight on the seat; AN01–AN14 ok on the round-2 sheet at tile scale, not crop-checked; sheet `out/edu41/w52/a2/sheet-B01-SH03.png`.
- anatomy check: B01-SH04 PAO: reads as a boy pushing the cup at the lens and tapping its price sticker with his left index finger; R arm shoulder → elbow down → 3D hand round the cup; L arm shoulder → elbow down → 3D index on the sticker at f31/f37; AN04 open: R arm 1.11 × bone at f51 (cup pushed 0.2 m forward; 3D wrist past the reach); AN07 ok (fingertip on the sticker); AN01–AN03, AN05–AN14 ok; sheet `out/edu41/w52/a2/sheet-B01-SH04.png`.
- anatomy check: B02-SH01 PAO: reads as a boy taking three big pulls on the straw, eyes shut, then eyes wide; R arm to the 3D wrap; L arm at rest (AN14); AN01–AN14 ok, arms 1.00 × bone; sheet `out/edu41/w52/a2/sheet-B02-SH01.png`.
- anatomy check: B02-SH02 PAO: reads as a boy clutching his forehead with his left palm, right fist holding the cup up beside the head; AN04 open: R arm 1.07 × bone at f34/f68; AN11 ok; others ok; the cup still reads above the head (open item 1); sheet `out/edu41/w52/a2/sheet-B02-SH02.png`, crop `out/edu41/w52/a1/crop-b0202.png`.
- anatomy check: B03-SH02 PAO: reads as a boy sucking fast, left palm under the cup base, eyes sliding screen left toward the bus; AN01–AN14 ok, arms 1.00 × bone; sheet `out/edu41/w52/a2/sheet-B03-SH02.png`.
- anatomy check: B03-SH03 PAO: reads as a boy sucking with both hands on the cup; arms 1.00 × bone; AN01–AN14 ok at tile scale; sheet `out/edu41/w52/a1/sheet-B03-SH03.png` (round 2 identical figure code).
- anatomy check: B03-SH04 PAO: reads as a boy holding his forehead with his left palm and sucking the cup in his right; arms 1.00 × bone; AN01–AN14 ok at tile scale; sheet `out/edu41/w52/a1/sheet-B03-SH04.png`.
- thumb check (code): mittens `PAO RIGHT back` = `mittenThumbSide('right','back')`, `PAO LEFT back` (rest, forehead), `PAO LEFT palm` (base, B03-SH03), `YAI RIGHT/LEFT back` all set from `mittenThumbSide`. 3D hands: B01-SH04 LEFT `point` back up toward the lens; B02-SH02 LEFT `stop` back toward the lens, fingers screen left; B03-SH02 LEFT `cupped` back down. **Picture side not confirmed at 540 px for any hand in this batch: open** (run `handFacing` per hand and a 540 px look).
- arm check: every painted arm ends on its 3D wrist (`exact`); arm ratios as above.

### Open items (shot, what differs, value chosen)

1. B02-SH02: board cup top y 203 (grip 1.55 m) put the fist above the head top; grip set 1.47 m, still reads raised and R arm 1.07 × bone. Next: grip forward 0.06, right −0.14, re-render.
2. B01-SH04: R arm 1.11 × bone at full push (f51). Next: push 0.15 instead of 0.2, or let the shoulder lean forward.
3. B02-SH02 slush slosh (surface tilt 8° → 0) not built; B03-SH02 straw bend 6° not built.
4. SP41-1 crushed 3D: hourglass, caved lid and bent straw built, but the hull ink reads dark grey at LF-STOP scale (`SP41-1-CRUSH.png`); needs the silhouette ink or a lighter hull before B06.
5. SP41-2 tongue decal rendered small (`SP41-2-TONGUE.png`); Film's read at 270 px needed; YAI's B05-SH01 pointing pose not built.
6. POSES41 (`drain-head-back`, `drain-crush`, `step-up`) and `DEADPAN` are written as targets only; no frames rendered (B06 batch).
7. SP41-4 exterior: closed and open door states coded; the stopped kerb-side view (B05-SH03, B06-SH02) not rendered. The braking stop ends at front x +1.0 (B03-SH04) while B04 has the stopped bus at front +9.40; not seen on screen in B04 (off frame), kept.
8. YAI P31 shows bare legs (the kit seated pose does not paint the skirt over the thighs); Film's call or a kit note.
9. Thumb picture checks (above), `caption-zone.py`, Studio seek, `npm test` not run. Draft cut not rendered (Editor's assembly first).
10. M1–M7 taken: M1 feathered rim (`cheekRim`, used by all plates, not by LF-STOP's look code), M2 icon and wall alpha, M3 pot, M4 not done (driver head, B06), M5 bracket and Ø 0.16 sticker inside a 0.22 m leaf, M6 feathered patches, M7 neck and collar.

## Ton, W5.2s (2026-11-28)

- Stems for `mix-levels.py` need ±1 LSB dither: a stem with digital silence stops it with "ebur128 steps are nan".
- S09 starts at B02-SH01 local 101 (board 98) so the 0.3 s file ends on local 110.
- Not made (no cue ID): the "far motorbike pass" in the brief's ambience paragraph (Film).
- Unused filed takes (too low for phones or tonal): mechanical_dash-fan-small-hum_01, bed_hot-afternoon-bass-only-100_01, foley_straw-sip-distant-outdoor_01.
- Preview mix from the cue sheet gains (not Editor's mix): mix-levels no FAIL; store `projects/edu/EDU/ep41-sound-preview` archive.

## W5.2 batch B, hard shots B04–B06 and batch-A open items (Boss, 2026-11-28)

Not user-approved; not viewer-checked; no video render. Inputs `EDU-EP41-BOARD-R2`, `EDU-EP41-BRIEF-R1.2`; checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. Nothing committed. Stopped at the AI09 checkpoint (about 75 tool calls) after one fix round; the open items below are the next invocation's start.

- **Plates built (registered `EDU41-<shot>` via `scripts/new-shot.mjs`):** B04-SH01, B04-SH02, B04-SH03, B05-SH01, B05-SH03, B06-SH01, B06-SH02, B06-SH03, B06-SH04 in `src/painted/edu41/shots/`. B06-SH01 and B06-SH04 carry the 3D cup and five-finger hands as the plate Overlay (`closeOverlay`); the rest are mitten plates.
- **Shared code changed:** `pao41.ts` (`paoFigure`: `cup: 'hold' | {wrist, u, grip}`, `left: 'chest'`, `leftU` forehead -> rest blend, `fig` pass-through; `yaiSeated`: `point` = `new: tongue-show-point`, `nod`; POSES41 `clutch-forehead-cup-up` r f 0.16, r -0.14 (item 1)), `looks.ts` (`mitten` `point`; `crushedCup` exported; `lfBus(c, BusOpts41)` with turn, profile, headK, mouth, look, brows, paoNod, id; defaults = the approved still), `close41.tsx` (`CloseOpts.fig`; `cupOnFrame` crushed/surfTilt/strawBend/back/pole), `cup41.ts` (`CupSpec.surfTilt`, `strawBend`; grip closes on the pinched waist when crushed), `hand41.tsx` (item 4: silhouette ink traced down the pinched profile for the crushed cup; slosh tilt; straw kink; lid hull replaced by a thin rim ring (it read as a dark disc from above); hand occluder shrinks with the crush, which had hidden the fist), `bus41.ts` (door top 2.05 -> 2.40 and sticker 1.60 -> 2.05 m to match SET-BUS `STICKER`; front axle -1.15 -> -1.80, the wheel sat under the open door; touches B03 bus frames slightly), `set.ts` `paintBus` (wheel skipped when behind the lens: it painted black wedges across B06-SH04).
- **Batch-A items:** 1 applied (but B02-SH02 R arm is now 1.14 × bone at f34/f68, was 1.07: open); 2 applied (B01-SH04 f51 R arm 1.00); 3 built (B02-SH02 slosh 8° -> 0 over local 10-30; B03-SH02 straw kink 6° during the four pulls); 4 fixed (silhouette ink, crush reads clear at 540: `out/edu41/w52/b3/crop-b0601-crush.png`, `crop-b0604-cup.png`); 6 rendered (drain-head-back, drain-crush, step-up, DEADPAN); 7 rendered (stopped kerb side, door open, B05-SH03, B06-SH02); 10 M4 done (driver profile head 210 px vs PAO 175 px = 1.20 ×, headK 0.85).
- **QA stills (viewed):** round 1 `out/edu41/w52/b1/sheet-<shot>.png`; round 2 `out/edu41/w52/b2/sheet-<shot>.png`, `review-b2.png`, `sheet-items.png` (B02-SH02, B01-SH04, B03-SH02 re-renders, not viewed); round 3 `out/edu41/w52/b3/review-b3.png` (B06-SH03 f0/f4, B06-SH04 f70/f96/f149), crops `out/edu41/w52/b3/crops-b3.png`. Measures `out/logs/edu41-measure-b.log`. Camera search `out/tmp/cam-b0503.ts`.
- **Checks:** `npx tsc --noEmit`: no error under `src/`. `scripts/context-map.py`: ok (640 modules, 0 uncovered). `npm test`, Studio seek and `caption-zone.py` not run.

### Measured numbers (BOARD-R2 values in brackets)

| Shot | Numbers |
| --- | --- |
| B04-SH01 | head top 444 -> 428 (458 -> 444), chin 723 -> 746 (736 -> 760); YAI off frame (x -305); arms 1.00 × bone; LEFT at rest from local 40 |
| B04-SH02 | head top 372 -> 478, chin 583 -> 720 (471 -> 569 / 633 -> 762); lid 57 px above the head top at local 14 (>= 200): infeasible at bone 0.204 m, arm straight up and reach-limited (AN04 wins; Film restage note) |
| B04-SH03 | head 647 -> 744 px, head top 283 -> 248, chin 930 -> 992 (316 -> 285 / 960 -> 1026) |
| B05-SH01 | YAI seated 524 -> 544 px (>= 480), mouth y 699 -> 712 (690); PAO head top 281 -> 251 (296) |
| B05-SH03 | camera restaged (below); YAI head x 310, PAO head x 610, head top 455, chin 616; bus x 175-900 |
| B06-SH01 | head top 353 -> 340 (370 -> 356), chin 696 -> 709 (712 -> 729); R arm 1.00 × bone |
| B06-SH02 | PAO lead 610 -> 518 px (602 -> 511), head x 648 -> 464 (648 -> 464), inside the opening x 414-680; sticker (458, above-left of the head) |
| B06-SH03 | PAO head x 317, 645-820, lead 667 (= LF-BUS); driver profile head 210 px = 1.20 × PAO (M4 <= 1.3); sticker (256, 571) 61 px |
| B06-SH04 | head top 321 -> 315, chin 667 -> 689 (338 -> 335 / 683 -> 707); sticker (638, 213) -> (644, 201), 107 -> 114 px (110); R/L arm 1.00/1.01 |

### Anatomy and thumb record

- anatomy check: B04-SH01 PAO: reads as a boy with his left palm on his forehead relaxing, the hand dropping to his side, cup held at the chest in his right; R arm shoulder -> elbow down -> mitten on the cup; L arm shoulder -> elbow -> mitten on the forehead, then hanging (wrist at the crotch line from local 40); legs straight, weight on both feet; AN01–AN15 ok at tile scale (AN15 not crop-checked); sheet `out/edu41/w52/b2/sheet-B04-SH01.png`.
- anatomy check: B04-SH02 PAO: reads as a boy raising the cup straight up in triumph, left fist at the chest, then sipping; R arm straight up from the shoulder, mitten round the cup low; L arm elbow down, fist at the chest; AN04 ok (1.00, reach-limited); AN01–AN15 ok; sheet `out/edu41/w52/b2/sheet-B04-SH02.png`, crop `out/edu41/w52/b3/crop-b0402-raise.png`. YAI (background) sip cycle: arms read spread at f82 mid-lift: AN14 open (batch-A `yaiSeated`).
- anatomy check: B04-SH03 PAO: face only, terrified, no limb in frame; AN11 ok; sheet `out/edu41/w52/b2/sheet-B04-SH03.png`.
- anatomy check: B05-SH01 YAI: reads as an old woman seated, mouth open with the tongue up, right hand by her cheek; AN07 open: the RIGHT index point reads as a blob at her cheek at 540 (`crop-b0501-yai.png`), not a clear point; legs P31, weight on the seat; others ok. PAO: reads as a boy with his palm on the forehead holding the cup at his chest, staring left; AN01–AN15 ok; sheet `out/edu41/w52/b2/sheet-B05-SH01.png`.
- anatomy check: B05-SH03 PAO: reads as a boy squinting, then chin up and away, left hand dropping to his side, straw back in; AN01–AN15 ok at tile scale; YAI: seated foreground in left profile, still; AN01–AN14 ok; sheet `out/edu41/w52/b2/sheet-B05-SH03.png`.
- anatomy check: B06-SH01 PAO: reads as a boy draining the cup tipped toward his mouth, then crushing it in his right fist at the chest; R arm shoulder -> elbow down -> 3D five-finger grip (1.00 × bone after the down pole); L arm hangs (AN14); AN11 open: the head-back tip (headPitch -0.35, nod) barely reads; others ok; sheet `out/edu41/w52/b2/sheet-B06-SH01.png`, crop `out/edu41/w52/b3/crop-b0601-crush.png`.
- anatomy check: B06-SH02 PAO: reads as a boy from behind stepping up into the bus door, left hand at his forehead with the elbow out to screen left, crushed cup in his right fist by his hip; legs on the kit walk; AN10 open: planted-foot slide not checked at 540 (kit walk phase, not a step-up rig); others ok at tile scale; sheet `out/edu41/w52/b2/sheet-B06-SH02.png`.
- anatomy check: B06-SH03 DRIVER: reads as a seated driver, both hands on the rim, turning his head to profile and looking down; round 2 AN06/AN04 FAIL at f0 (back view mirrored the RIGHT rim target, arm out sideways), fixed by starting the turn at 0.65; AN11 ok; others ok; PAO as LF-BUS with a nod; AN01–AN15 ok; sheets `out/edu41/w52/b2/sheet-B06-SH03.png`, `out/edu41/w52/b3/review-b3.png`.
- anatomy check: B06-SH04 PAO: reads as a boy on the step lifting the crushed cup to his chest, then his left hand slides off his forehead to his side, face goes flat; R arm elbow down -> 3D fist on the cup waist; L arm round 2 AN14 FAIL (elbow out at shoulder height at rest), fixed (down pole), hangs beside the hip at f96/f149; AN01–AN15 ok; sheets `out/edu41/w52/b2/sheet-B06-SH04.png`, `out/edu41/w52/b3/review-b3.png`, crop `crop-b0604-cup.png`.
- thumb check (code): mittens from `mittenThumbSide` (PAO RIGHT back on the cup, LEFT back on the forehead and at rest, LEFT back fist at the chest; YAI RIGHT back point, LEFT back on the cup; B06-SH02 RIGHT palm fist (back view, thumb hidden)). 3D: B06-SH01 and B06-SH04 RIGHT `grip` back to the lens; B06-SH04 LEFT `stop` back to the lens, then `relaxed` at rest. Picture side confirmed at 540 only for the B06-SH01/SH04 fist (`crops-b3.png`); the rest open (`handFacing` per hand not run).

### Open items (shot, what differs, value chosen)

1. B02-SH02: item 1 values put the R arm at 1.14 × bone (f34, f68); re-solve the grip (try forward 0.10, right -0.16) or lean the shoulder; `sheet-items.png` not viewed.
2. B04-SH02: lid 57 px above the head (board >= 200): needs a Film restage (cup held by the base, a closer/lower lens, or accept).
3. B05-SH03: no back three-quarter OTS exists with YAI at `YAI_AT` (feet z -0.85; the board assumed her head at z -1.10): every lens behind her puts her head over PAO's face. Chosen eye (-1.90, 1.15, -1.00) yaw 103 -> (-1.85, -0.97) f 1050: YAI in left profile at frame left, PAO centre right, bus at the right behind him (not above her head). Film's call.
4. B05-SH01: YAI's point reads as a blob at her cheek; SP41-2 tongue reads as an open mouth with the tongue up at 540, Film's 270 px read still needed.
5. B06-SH01: head-back tip weak; cup tipped into the face reads as drinking from the rim more than the straw.
6. B06-SH04: the crushed straw stub reads long and straight toward his chin from the high lens; the bend is not visible.
7. Not built: B04-SH01 fringe motion (static fringe), B04-SH03 bowl-cut jump (a 0.03 head-unit nod instead), B06-SH02 step-up rig (kit walk phase with the body rising 0.30 m over 18–22).
8. Carried: B02-SH02/B03-SH02/B01-SH04 re-render frames in `out/edu41/w52/b2/` not viewed; thumb picture checks, `caption-zone.py`, Studio seek, `npm test` not run; the 7 easy shots not built (later pass).

## W5.2 easy batch (Boss second pin, 2026-11-28)

Not user-approved; not viewer-checked; no video render; nothing committed. Inputs `EDU-EP41-BOARD-R2`; checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. All 23 plates are now registered.

- **Plates (`EDU41-<shot>`):** B01-SH01, B01-SH02 (`lfStop` closes with the 3D cup and hand Overlay), B02-SH03, B02-SH04, B02-SH05, B05-SH02 (`insertShot`: picture-stage scale as the plate camera, the SVG marks under the same transform), B03-SH01 (road, far bus, Pao back view).
- **Shared code:** `insert41.tsx` (`insertShot`; new optional `InsertState` fields for frost growth, crystal pops, branch draw, junction glow, dial fade, pulse path, lamp ramp, warm tongue; `paintInsertHead` options `noTongue`, `brain`; absent fields = the approved stills), `looks.ts` `lfStop` optional face override and `rim`/`after` hooks, `cup41.ts`/`hand41.tsx` `CupSpec.shiver`. Batch A/B plates not edited.
- **QA (viewed):** `out/edu41/w52/easy/sheet-B01.png`, `sheet-insert.png`, `sheet-B03-SH01.png`, `final-540.png`, `close-540.png`, `close2-540.png`, `crops.png`. Logs `out/logs/edu41-measure-easy.log`, `edu41-easy-capzone.json`.
- **Checks:** `npx tsc --noEmit` no error under `src/`; `scripts/context-map.py` ok. `npm test` and Studio seek not run.

### Measured numbers (BOARD-R2 values in brackets)

| Shot | Numbers |
| --- | --- |
| B01-SH01 | f0 chin 787, lips 495 (495), cup lid 795, base 1682 (795-1682); f1 lips 553 (moving); f33 head top 311 (300-330), chin 785 (<= 800), lips 669, lid 887, base 1260; f62 head top 297, chin 795; lead 1920 -> 1609 -> 1623 |
| B01-SH02 | f0 head top 151, mouth 573 (601); f20-49 head top 462 -> 456 (486), brow/ring 653 (600), chin 1024 -> 1035 (1060); ring Ø 36-72 local 26-34; cup lid 1211-1229 in the hold (open item 1) |
| B02-SH03-SH05, B05-SH02 | plane scales as the board; chin y 1037 at SH03 end, 1053 at B05-SH02 end; SH05 dial bottom 722 and glow above 1060 at 1.25 (chin 1133 there, open item 2) |
| B03-SH01 | head x 919 -> 962 (920 -> 963), top 599 -> 591 (617 -> 606), chin 942 -> 978 (958 -> 991); bus x 455-590, y 664-753 (centre 543, 663-754); fade 0.58 at local 6; R arm 1.00 x bone |
| caption zone | band 1240-1344, x 120-888: every sampled frame is bright (mean 0.68-0.94, fails the 0.25 default); the set and the insert paper are light by design |

### Values chosen

- B01-SH01 suck pulse peaks at local 0, 14, 28, 42, 56 (so f0 equals the approved F0); slush shiver ±1 mm.
- B01-SH02 ring at 0.34 head height (brow), cup, straw and hand kept (cup never set down).
- B02-SH04 junction knot appears when the palate branch arrives (local 11), glows from 33; pulse dot has a dark outline for contrast.
- B02-SH05 needle: -60 deg at the mouth lamp, +60 at the forehead lamp.
- B05-SH02 frost opacity 1.0 -> 0.6 as the sheet, edge scallops shrink 20 %, warm glow under the frost.
- B03-SH01 far bus is a 2D three-quarter sprite (the 3D state seen almost head-on read as a dark box); ground to the horizon and centre dashes added in the shot; bus fade from local 4.

### Anatomy and thumb record

- anatomy check: B01-SH01 PAO: reads as a boy sucking a straw from a giant red cup, eyes shut; R arm shoulder -> elbow down and out -> 3D five-finger wrap on the lower cup; L arm hangs; legs straight, weight on both feet; AN01-AN15 ok (figure as approved LF-STOP, AN04 not re-measured); sheet `out/edu41/w52/easy/sheet-B01.png`.
- anatomy check: B01-SH02 PAO: reads as the same boy sucking, brows knitting; R arm to the 3D wrap, L arm hangs; the upper-arm sleeve reads as a separate rounded tube beside the shoulder (as LF-STOP, open); others ok; sheet `out/edu41/w52/easy/sheet-B01.png`, `final-540.png`.
- anatomy check: B03-SH01 PAO: reads as a boy from behind standing and facing down the road; R arm shoulder -> elbow down -> forearm hidden forward behind the torso (elbow visible at frame right); L arm hangs, mitten at the hip; legs straight, weight on both feet; AN01-AN15 ok; sheet `out/edu41/w52/easy/sheet-B03-SH01.png`, `crops.png`.
- B02-SH03-SH05, B05-SH02: diagram head only, no posed limb: N/A.
- thumb check: B01-SH01/SH02 PAO RIGHT five-finger `grip`, back to the lens, fingers screen right, thumb behind the cup (not visible); LEFT mitten at rest, `mittenThumbSide('left','back')`, thumb toward the midline (seen at 540). B03-SH01 LEFT mitten at rest from behind, thumb bump toward the body (seen at full-res crop); RIGHT hidden.

### Open items

1. B01-SH02: the cup lid sits at y 1211-1229 during the forehead hold, in the lower caption area (the board lens leaves the cup in frame although the sheet says face only). Film/Editor: accept or tighten.
2. B02-SH05 at scale 1.25 the chin is at y 1133 (board camera values kept).
3. B05-SH02: the softened frost reads pale grey over the mouth; clear at 540, weak at 270 px. Film's read.
4. B03-SH01: Pao is full length with true colours, not the board's "dark cropped shape"; the near road ends at screen left, not down the middle (camera as measured).
5. B02-SH04 pulse dot is small at 270 px (sheet Ø 22).

## W5.3 batch check (film-apply, 2026-11-28)

Not user-approved; not the isolated viewer check; no plate edits, video render or commit. Inputs `EDU-EP41-BOARD-R2`; stills of the current uncommitted checkout rendered fresh (`out/edu41/w53/`, 70 frames, jobs `jobs.txt`; arm path and YAI stills `c/`). Viewed: `s1`–`s5.png`, `c/a`–`d.png`, `c/arm.png`. Result: 9 shots ok, 14 with fixes: [fixlist.md](short/fixlist.md) F-34–F-41 (full Boss), F-42–F-47 (boss-apply), AD-1–AD-8 accepted; board `EDU-EP41-BOARD-R2.1`, rows `EDU-EP41-ROWS-R2.1` (review page: pending).

- Anatomy (batch read; replaces the earlier "ok at tile scale" lines where it differs): AN06/AN12 FAIL B04-SH01 lowering (F-35); AN11 FAIL (face covered by own forearm) B03-SH04, B04-SH01, B05-SH01, B05-SH03 (F-34); AN07 FAIL B05-SH01 YAI point (F-40), B04-SH03 cup missing (F-36), B06-SH01 drain (F-37); AN14 FAIL B01-SH04 f97 (F-38); AN04 open B02-SH02 (F-39). Other posed figures: no fault seen; AN15 and AN10 not crop-checked. Sheets `out/edu41/w53/contact-1.png`, `contact-2.png`.
- Thumb check: seen at 540, no wrong side on B01-SH04 (grip, point), B03-SH02 grip, B06-SH01 and B06-SH04 grip; mitten and distant 3D hands not judged by picture (code values stand).
- Caption zone (`--band 1200:1344 --x 120:888`, `out/logs/edu41-w53-capzone.json`): 0 of 75 PNGs pass the 0.25 default, mean 0.38–0.93 (light sets by design; includes the sheet PNGs). Editor: EC01 phone-size check per card.
- 270 px reads: tongue reads as an open mouth with the tongue up, point unreadable (F-40); B05-SH02 frost faint but present (AD-6); B02-SH04 pulse dot too small (F-47). M1–M7: no fault seen.
- Open: `npm test`, Studio seek not run; `sheet-items.png` superseded by the fresh stills.

## W5.4 fix group A (Boss, 2026-11-28)

Not user-approved; not viewer-checked; no video render; nothing committed. Inputs [fixlist.md](short/fixlist.md) F-34–F-41, `EDU-EP41-BOARD-R2.1`, Film's stills `out/edu41/w53/`. Checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work. One round, fast lane: choices below are mine, recorded for Film.

- **Code changed:** `pao41.ts` (`paoFigure` LEFT `forehead`: new wrist at his left temple, outer-elbow solve, cubic out-and-down drop path, face-gap measure; POSES41 `clutch-forehead-cup-up` r; `yaiSeated` point solved back from the lower-lip tip, elbow down in front of the ribs; `YAI_TONGUE_K` 1.5, `YAI_FINGER` 0.065; `tongueUp` tip raised to the upper teeth line), `looks.ts` (`mitten` `finger`/`fingerW`), `cup41.ts` (`CupSpec.surfY`), `close41.tsx` (`cupOnFrame` `baseW`/`axis`/`surfY`; default straw end now along the axis, was always straight up: upright cups move under 1 mm), `hand41.tsx` (clipped level slush for `surfY`, `localClippingEnabled` on the cup canvas), shots `B01-SH04`, `B04-SH03`, `B05-SH01`, `B06-SH01`, `B06-SH02`. The `forehead` change reaches every `paoFigure` forehead shot: B03-SH04, B04-SH01, B05-SH01, B05-SH03.
- **Sheets (viewed):** before `out/edu41/w54/a/before.png`; `sheet-r1-f34-35.png` (stills `r1/`), `sheet-r2-f36-37.png`, `sheet-r2-f38-41.png` (stills `r2/`), `sheet-r3.png` (stills `r3/`, after the last edits); crops `crop-f34-35.png`, `crop-b0601.png`, `crop-f38-40-41.png` (tap; YAI there is superseded), `crop-f40-41.png`. Measures: `node --import tsx scripts/edu-series/ep41/short/measure-shots.ts <shot>:<frames>`.
- **Checks:** `npx tsc --noEmit`: no error under `src/` (`out/logs/edu41-w54a-tsc.log`). `scripts/context-map.py`: 640 modules, 0 uncovered. `npm test`, Studio seek, `caption-zone.py` not run.

### Measured numbers (target in brackets)

| Fix | Shot, frames | Numbers |
| --- | --- | --- |
| F-34 | B03-SH04 f0/f34; B04-SH01 f0; B05-SH01 f0/f40/f70; B05-SH03 f0/f26 | Face gap (forearm, hand) to the eyes/nose/mouth box (head x ± 0.3 head, 0.42 head below the top to the chin): 18/8, 19/9; 38/17; 38–41/17–19; 22/10 px, no overlap [0 px]. Palm on the brow edge at his left temple, wrist outside the face, elbow out on his side, back of the hand to the lens, thumb up. Arm 1.00 × bone [≤ 1.05] |
| F-35 | B04-SH01 local 20, 24, 28, 32, 36, 40 | Wrist past the left shoulder joint's inner edge (shoulder − 0.04 m): +105, +119, +127, +117, +95 px, at rest from 40 [> 0 every frame]; face gap 41/19 → 151/335 px; arm 1.00 on every frame (an elbow blend onto the rig arm gave 1.25 at f36 in the first try; replaced by one outer-elbow solve through the rest) |
| F-36 | B04-SH03 f0–36 | RIGHT five-finger hand on the 3D cup, level 0.35, lid top y 1048 (f0) → 1127 (from f10), in frame, about 0.12 m under the chin; LEFT at rest; straw at the lips to local 6, its end eases to 0.33 m above the cup base by 14 (tip y 1051 vs chin 992), no line below the lid. R arm 1.00 |
| F-37 | B06-SH01 local 0–20 | Cup axis 60° from the downward vertical, base up and to screen left, straw end at the lips (local 6–20) [≥ 45°]; slush a level pool against the lid (world-plane cut) draining with the level 0.30 → 0; shut eyes clear of the cup (`crop-b0601.png`); chin y 696 → 669 = 27 px up local 0 → 6 [≥ 25] (nod −0.05 → −0.19 head units with headPitch −0.35); R arm 1.00. Camera unchanged |
| F-38 | B01-SH04 local 31, 37, 97 | Pad on the sticker's screen-right edge (wall angle −0.12 + 0.50 rad), "20.-" fully readable at full size; the tap arm was 1.25 × bone in W5.2 (fingers pointed back toward his body), now 1.00 with the fingers pointing screen left and slightly toward the lens; local 97 LEFT elbow x 753 over wrist x 752 (hangs by the ribs), wrist 0.73 m (crotch line) [elbow within one arm width]. Arms 1.00/1.00 over local 20–97 |
| F-39 | B02-SH02 local 20, 34, 68 | R arm 1.03 × bone [≤ 1.05] with grip forward 0.06, right −0.16, y 1.47 (fixlist's 0.10/−0.16 gave 1.07); cup top y 279, beside the head, face uncovered |
| F-40 | B05-SH01 f0, 40, 79 | RIGHT index 0.065 m past the knuckles (24–26 px), half-width 0.013 m, tip at the lower lip of the decal, rising from below and outside the chin; elbow down in front of the ribs (the planar solve had folded the arm flat out to the side); arm 1.00. Tongue decal 1.15 → 1.5 (× 1.3), tongue tip over the upper teeth line |
| F-41 | B06-SH02 f8, 22, 36 | LEFT mitten from a wrist at the side of the head to the crown: 100 % of the hand's centre line inside the head ellipse [≥ 50 %], elbow 41–43 px to screen left of the wrist, arm 1.00 × bone |

### Anatomy and thumb record

- anatomy check: B03-SH04, B04-SH01 f0, B05-SH01, B05-SH03 f0 PAO: reads as a boy with his left palm pressed to the side of his brow, elbow out, cup at the chest in his right; L arm shoulder → elbow out and down → mitten on the brow at the temple; R arm shoulder → elbow down → mitten on the cup; legs straight, weight on both feet; AN01–AN14 ok; AN15 not crop-checked on the new elbow; sheets `out/edu41/w54/a/sheet-r1-f34-35.png`, `sheet-r3.png`, crop `crop-f34-35.png`.
- anatomy check: B04-SH01 local 20–40 PAO: reads as the hand leaving the brow outward, swinging out at shoulder height and dropping to his side; AN06 ok (LEFT stays screen right), AN12 ok (arc around the torso, no sweep over face or cup), AN04 1.00, AN14 ok at 40; others ok; sheet `sheet-r1-f34-35.png`. Limit: at local 28 the forearm stands up with the hand above the elbow beside the head, a brief wave-like shape mid-arc.
- anatomy check: B04-SH03 PAO: reads as a terrified boy, the cup held in his right hand under his chin, the straw falling from his lips into the cup; R arm shoulder → elbow down → 3D grip on the cup; L arm hangs; AN07 ok; AN01–AN14 ok; sheets `sheet-r2-f36-37.png`, `sheet-r3.png`.
- anatomy check: B06-SH01 PAO: reads as a boy tipping the cup back over his mouth with the chin up, then lowering and crushing it; R arm shoulder → elbow down and out → 3D grip near the base; L arm hangs (AN14); AN07, AN11 ok; AN01–AN14 ok; sheet `sheet-r2-f36-37.png`, crop `crop-b0601.png`.
- anatomy check: B01-SH04 PAO: reads as a boy pushing the cup forward and tapping the price tag's edge, then the hand dropping to his side; L arm shoulder → elbow out → index pad on the sticker edge (forearm foreshortened toward the lens); at 97 hanging by the hip; AN04 1.00, AN14 ok; others ok; sheet `sheet-r2-f38-41.png`, crop `crop-f38-40-41.png`.
- anatomy check: B02-SH02 PAO: reads as a boy clutching his forehead with the cup raised beside his head; AN04 1.03; AN01–AN14 ok; sheet `sheet-r2-f38-41.png`.
- anatomy check: B05-SH01 YAI: reads as an old woman seated, mouth open with the tongue curled up, pointing up at her mouth with her right index; R arm shoulder → elbow down in front → fist below the chin → finger at the lower lip; L hand keeps the cup on her lap; AN07 ok at 540; AN01–AN14 ok; the forearm is pink on pink and barely separates from the blouse; sheets `sheet-r3.png`, crop `crop-f40-41.png`.
- anatomy check: B06-SH02 PAO (back view): reads as a boy stepping into the bus with his left hand on the side of his head, elbow out to screen left; R fist with the crushed cup by the hip; AN06 ok (LEFT on screen left in the back view); AN10 open as in W5.2 (kit walk phase); others ok; sheet `sheet-r2-f38-41.png`, crop `crop-f40-41.png`.
- thumb check: PAO LEFT mitten on the brow, back shows, fingers screen left: thumb up (`mittenThumbSide('left','back')` +1); picture at 420 px crop: the thumb swelling on the upper edge, ok. B04-SH01 drop: same face to the rest, thumb toward the body midline, ok at tile scale.
- thumb check: YAI RIGHT point fist, back shows, fingers up and screen right: thumb on the screen-left side (`mittenThumbSide('right','back')` −1); picture at 400 px crop ok.
- thumb check: B06-SH02 LEFT mitten, back shows, fingers up toward the crown: thumb screen right (code +1); at 400 px crop the merged lobe is not separately visible (hidden toward the head), code value stands.
- thumb check: 3D hands (B01-SH04 LEFT `point`, B04-SH03 and B06-SH01 RIGHT `grip`): back of the hand to the lens; picture at full-size crops shows no wrong side; `handFacing` not run.
- arm check: all arms above attached ok; max ratios in the table.

### Open items

1. B04-SH03: the straw end settles about 0.09 m above the lid (tip 59 px under the chin) rather than sitting low in the lid; it reads as standing in the cup, not as a line to the frame bottom.
2. B05-SH01: YAI's forearm barely separates from her blouse (same pink); a sleeve-edge ink or darker sleeve would help the 270 px read. Not changed (outside the F-40 target).
3. B04-SH01 local 28: the arc's hand-above-elbow shape for one or two frames (see anatomy line).
4. AN15 crops of the new elbows, `npm test`, Studio seek, `caption-zone.py` not run; the viewer check is Film's.

## W5.4 fix group B (boss-apply, 2026-11-28)

Not user-approved; not viewer-checked; no video render; nothing committed. Inputs [fixlist.md](short/fixlist.md) F-42–F-47, `EDU-EP41-BOARD-R2.1`, on top of fix group A (its work kept). Fast lane: choices below are mine, recorded for Film. No kit file changed.

- **F-42** (`set.ts` `YAI`, `YAI_LAP`, `YAI_SOCK`; `pao41.ts` `bareAnkle`, `lapSkirt`): the kit paints seated legs over the skirt. YAI's `pants` is the skirt maroon and `shorts` gives a skin shin (cloth to just below the knee); the sock's fill and outline are dropped. Side view: the kit's skirt polygon (the floating wedge) is off, cloth is thighs and hips only. Front and three-quarter: the thighs point at the lens and read as two knee caps with blouse between, so one panel (convex hull of both legs' cloth fills) is laid over them before the arms. Both painters watch the kit's brush calls: a change in the kit's leg draw order needs a re-check (kit intake should give YAI a real seated skirt instead).
- **F-43** (`set.ts` `paintStop`): with YAI present the bench paints first inside her depth item; without her it sorts as before.
- **F-44** (`bus41.ts` `paintMinibus`): the road shadow paints before wheels and faces. PAO's own contact shadow at the door (B06-SH02) is unchanged.
- **F-45** (`shots/B03-SH01.tsx`): road polygon x -600..+1 (was ..-4), past the frame bottom; two more centre dashes continue the line to the frame edge.
- **F-46** (`pao41.ts` `DEADPAN`, `PAO_DEADPAN_DEF`; `close41.tsx` optional `CloseOpts.def`; `shots/B06-SH04.tsx`): existing face values only. `squint` 1.3 (was 0.2): opening 0.139 against 0.28 head units = 0.50 of open. PAO's own `look.mouth` `line` turns up at the corners, so the deadpan frames use him without it: the rig's straight line (curve 0; the lower-lip shade goes with it). Brows `flat`, look [0.85, 0] on the driver.
- **F-47** (`insert41.tsx`): pulse dot r 18 (Ø 36), 4 px ink outline (was r 11, 3.5); path and timing unchanged; the halo (r 28) unchanged.
- **Sheets (viewed, `out/edu41/w54/b/`):** before `before-yai.png`, `before-rest.png`; after `s-yai2.png`, crops `crop-yai.png`, `crop-b0503.png`, `s-bus.png` (F-44, F-45), `s-end-pulse.png` and `crop-face.png` (F-46 before/after, F-47), `s-consumers.png` (B01-SH01, B01-SH02, B04-SH01). Stills `r1/`, `r2/`.
- **Checks:** `npx tsc --noEmit`: no error under `src/` (errors only in `tests/`; `out/logs/edu41-w54b-tsc.log`). `npm test`: 489 tests, 485 pass, 4 fail, all `fs.globSync` on Node 20 (loudness, new-shot, render-inputs, segments; `out/logs/edu41-w54b-test.log`; run before the last `bareAnkle` edit, which touches episode code only). `scripts/context-map.py`: 640 modules, 0 uncovered. Seek parity: no repo script; 8 frames rendered one per process against the batch stills (`seek/`), PSNR 75 dB or higher (not byte-identical). Studio seek and `caption-zone.py` not run.
- anatomy check: B01-SH03, B04-SH02, B05-SH01 YAI: reads as an old woman sitting on the bench in a short-sleeve blouse and a maroon skirt to the knee; arms as in group A (R/L shoulder → elbow → mitten on the cup; B05-SH01 R to the lower lip); legs: thighs toward the lens under one skirt panel, shins down to both feet; weight on the seat; AN01–AN14 ok; AN15 ok (knee join inside the panel); sheet `out/edu41/w54/b/s-yai2.png`, crop `crop-yai.png`.
- anatomy check: B05-SH03 YAI: reads as an old woman seated in profile holding the cup on her lap; thigh hip → knee forward under maroon cloth, shin down to the shoe; AN01–AN14 ok; AN15 ok (round knee, crop `crop-b0503.png`); sheet `s-yai2.png`.
- anatomy check: B06-SH04 PAO (face only changed): reads as a boy standing in the bus door, flat unimpressed face with half lids, eyes to screen right; R fist on the crushed cup at the chest, L hand by his side; AN11 ok; others unchanged from W5.2; sheet `s-end-pulse.png`, crop `crop-face.png`.
- thumb check: no hand shape, side or facing changed in this pass; group A lines stand.

## W5.3 draft cut (Editor, 2026-11-28)

Not user-approved; not listened to; not viewer-checked; no commit; review page not published. Fast lane: choices below are mine. `EDU-EP41-BOARD-R2.1`, `EDU-EP41-ROWS-R2.1`, `EDU-EP41-VOICE-R1`, `ac587ec7` plus uncommitted work, Node v22.18.0 (Node 20 fails on `fs.globSync` in `render.mjs`).

- **Runtime:** `EDU-EP41-SHORT` (23 painted plates, hard cuts, 1887 f) and `EDU41-<shot>-ONLY` in `src/videos/edu-ep41/`; overlay `edu41` (mark, `เรื่องสมมุติ`, captions) registered in `src/videos/overlays.ts`.
- **Captions:** K01–K33, 39 cards (K03, K05, K12, K19, K23, K33 split a/b on word anchors), 71.4 px, widest line 607 px of 648 (no card shrinks), bottom y 1344. EC01 phone check at 360 px on the light and busy grounds (`out/edu41/ed/cap-phone.png`) and all cards at 270 px (`cap-1.png`, `cap-2.png`): stroke alone reads; no EC02 box. `caption-zone.py` not run (known to fail its luma default on these light sets).
- **Caption over picture (for Film/Boss):** B04-SH03 (K24) covers the cup lid and straw (lid top y 1048 → 1127 after F-36); B01-SH02 (K02) sits just under the lid (y 1211–1229); K27/K28 cross the insert's collar. Text reads in each; the board's "above y 1060" line is not met for the lid in B04-SH03.
- **Mix** (`short/sound-mix.py`): MASTER −1.8 dB, bed +4.5 dB, S39 +1 dB on Ton's gains; no voice ride. S19 ride (0 to f883, −4 dB f886–1049, +4 dB by f1137, 4 f out at f1145); S27 pan centre → right 0.6 and hard out f1335 (5 ms de-click); M01 hard stop f458 (5 ms de-click); M01-bright/bass 2 f crossfade; M01-back −3 dB f886–1049; S02-faint low-pass 2 kHz; S40 pan right, S39 slightly left; f1335–1339 asserted silent except voice. "Roomier" for the idle inside the bus is level only (+1 dB), no reverb.
- **S22-2:** moved f1109 → f1110 in `sound-cues.json` (loudest attack of "ทิ้ง"). The envelope suggests the second "ไม่" may start about f1097, outside the board's ±5; not listened to. The star pop stays at local 60 (f1109).
- **S09:** starts at f434 (B02-SH01 local 101, not the board's 98) so the 0.3 s file ends on local 110. For Film.
- **Cue sheet edits:** S22-2 frame, `sources` + `sound-mix.py`, `exempt` for the two built files. `sound-cues.py` passes (67 cues).
- **Loudness** (stems `out/edu41/stems/`, ±1 LSB dither): voice −14.8 LUFS / −3.3 dBTP (dual mono), bed −33.5, ambience −42.5, texture −33.7 / −4.8, accent −26.8 / −4.2; draft MP4 −14.8 LUFS, −1.1 dBTP, LRA 2.3. `mix-levels.py` exit 0; one warn: B05 bed speech dV 20.3 (above 20). Log `out/logs/edu41-mixlevels.log`.
- **Draft:** `out/EDU-EP41-SHORT/clips/_draft_cut.mp4`, 540×960, 1887 f, 23/23 painted, 167 s (`out/logs/edu41-draft.log`); no black, 2 s freeze or 1 s silence hit.
- **Checks:** one frame per shot from the draft (`out/edu41/ed/shots-sheet.png`), cut and event frames f457/458, 1048/1049, 1109/1110, 1334/1335, 1338/1339 (`cuts-sheet.png`); full-size stills 1870, 1070, 620, 0 rendered one by one in reverse order against the batch: PSNR 76–81 dB. `tsc`: no error under `src/`. `npm test` 528/528. Studio not opened. Anatomy: no pose changed in this pass; the group A/B records stand.
- **Open:** listen to the mix on a phone; voice-by-ear items in `voice.md`; PAO and DRIVER voices were never sampled apart from the R2 full read; viewer check on the draft; `task.md` header is stale.

## Viewer check, draft cut (film-apply, 2026-11-28)

`EDU-EP41-ROWS-R2.1`, `out/EDU-EP41-SHORT/clips/_draft_cut.mp4`; record `short/viewer-check-draft.json`; sheets `out/EDU-EP41-SHORT/viewer-check/draft/`. Stills only, sound not heard. Result: 22 pass, 1 fail (one fix round, fast lane).

- **Must-fix (boss-apply), B04-SH01:** the fading pain mark is a dark grey-mauve oval on the hair, f1141 to about f1160. Target: no grey or dark patch on hair or forehead in f1141-1170; the mark is the red pain-star colour (centre R-G >= 60) on forehead skin, alpha to zero by local 20, or removed.
- **Accepted minors:** listed per shot in the record; not fixed.
- **Editor item 1 (accepted, no change):** K24 over the clear lid in B04-SH03 (star, mouth and the straw's gap from the lips stay readable, f1339-1372); K02 on the lid in B01-SH02; K27/K28 over the cutaway's collar. For these three cards this overrides the board's "above y 1060" line.
- **Editor item 2 (accepted):** S09 at B02-SH01 local 101 (f434) so the 0.3 s file ends on local 110; supersedes the board's local 98.
- **Method note:** the blind read was made from the sheets before the bundle's shot rows, but the rows file's lede and the look-check record had been glimpsed first. More than two extra frames were opened, to check timed events (ring, inset, star, flash, tip, crush) and the two Editor items.

## W5.5 draft fix (boss-apply, 2026-11-28)

- **B04-SH01 (D1-C1):** the fading forehead mark (wash seed 7410) is removed, the option the record allows; it sat on the hair and mixed to mauve-grey. Pose, face, hand, camera and timing unchanged.
- **Measured (draft 540 px, 11×5 box at x270 y252):** f1141 old RGB 79,59,59, new 23,22,20, equal to the hair beside it (x240) on f1141, 1145, 1150, 1155, 1160, 1170. No red mark, so the R−G target does not apply. `tsc`: no errors under `src/`.
- **Evidence:** `out/edu41/w55/sheet-b04sh01-f1141-1170.png` (viewed), before `out/edu41/w55/before.png`.
- anatomy check: B04-SH01 PAO (head and shoulders, f1141-1170; pose unchanged from the W5.4 line): reads as a boy with his left palm at the side of his brow relaxing, the hand starting to drop; AN01–AN15 not re-judged beyond the crop; sheet `out/edu41/w55/sheet-b04sh01-f1141-1170.png`.
- **Seen, not changed:** at f1170, once the hand leaves, a thin light curved streak shows on the hair at screen right (present in the old draft too).
- **Draft cut:** `out/EDU-EP41-SHORT/clips/_draft_cut.mp4`, 540×960, 1887 f, repainted 1 of 23 (`out/logs/edu41-w55-draft.log`). Archived with `store.py archive --path out/edu41/w55/EDU-EP41-SHORT-draft-w55 --project EDU --kind previews`. Review page not published.

## W5.6 R3 fixes (Boss, 2026-11-28)

Not user-approved; not viewer-checked; nothing committed; review page not published. Inputs: the user's R3 draft notes (B05-SH01 "แก้มือยายที่ชี้หน่อย", B05-SH03 "แก้การงอแขนที่ถือแก้วของยายหน่อย"), `EDU-EP41-ROWS-R2.1`, checkout `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted work, Node v22.18.0.

**What was wrong (measured before any change, `measure-shots.ts` plus temporary arm records, now kept):**

- **B05-SH01:** F-40 solved YAI's RIGHT wrist back from the lower lip. This cast's hand is short against the head and the neck is short, so the wrist landed on the shoulder joint (f40: shoulder 331,783, wrist 330,780, elbow 331,863 straight below). The arm folded flat on itself, the forearm lay under the upper arm, and the figure is a slight three-quarter whose RIGHT arm is the far one, painted under the torso. Result: no arm at all on screen left, a fist and finger floating under the chin (`before-crops-full.png`).
- **B05-SH03:** in this side view (`right`) the cup sat at the shoulders' x, straight under the shoulder at almost two bones. The near (RIGHT) arm's elbow was solved forward of the shoulder-wrist line (f40: shoulder 304,970, elbow 361,1147, wrist 280,1314), a backward-bent arm (AN05). The kit's own P31 hands lie forward on the thighs (x 480–515).

**Changes:**

- `src/painted/edu41/pao41.ts` `yaiSeated`: (1) point chain built from the shoulder: elbow 32° out to her side (outside the torso edge), forearm up and in across the blouse to a wrist 0.13 m below the chin and 0.035 m to her right of the head centre line, index aimed at the lower lip; finger length solved per frame (0.05–0.09 m clamp; 0.090 m, 34–36 px), finger half-width 0.013 → 0.015 m; `YAI_FINGER` removed (unused). (2) Side view only: upper arm hangs 12° back from the shoulder, forearm forward and down to the cup with its base 0.015 m above the thigh top (elbow about 115°); one elbow solve behind the shoulder-wrist line for both arms. Front views (B01-SH03, B04-SH01, B04-SH02, B05-SH01 cup arm) take the old code path unchanged. Arm records (`yai view`, `yai bone px`, `yai R/L sh/el/wr`, `yai kit hands r/l`, `yai u`) kept for the measure script.
- `src/painted/kit/cast.ts`: new optional `Arm.over` (three-quarter front: paint the far arm over the torso at the near shade, geometry unchanged, unlike `toCam`). Absent = as before. Only YAI's point arm sets it.

**Measured (full size, BOARD values none; target in brackets):**

| Shot, frames | Numbers |
| --- | --- |
| B05-SH01 f0 / f40 / f79 | R shoulder → elbow → wrist: 337,779 → 286,862 → 355,795; 331,783 → 278,868 → 351,801; 325,787 → 270,874 → 346,806 (elbow 51–55 px out to screen left of the shoulder, wrist 70–72 px screen right of the elbow and 66–68 px above it: an open V, not folded). Arm max 1.00 × bone [≤ 1.05]. Finger 0.090 m (34/35/36 px), aimed at the lip target 362,727 / 357,732 / 352,735; the tip stops at the chin line under the open mouth (clamp). L cup arm unchanged (417,783 → 424,883 → 387,975 before and after) |
| B05-SH03 f0 / f40 | R (near) shoulder → elbow → wrist: 332,945 → 282,1110 → 419,1215; 304,970 → 250,1148 → 397,1261 (elbow 50–54 px behind the shoulder, wrist 93–97 px forward of it, over the thigh). Arm 1.00 × bone. Cup base on the thigh, forward of the hip, no longer hanging through the skirt |
| Consumers B01-SH03 f0/60/116, B04-SH02 f0/60/134 | Arm records identical before/after; stills vs before PSNR 75.8–77.0 dB (render noise level, as W5.4 seek parity). B04-SH01 f0 records identical (not rendered) |
| Diff masks B05-SH01 f40, B05-SH03 f40 | Only YAI's right arm and hand (B05-SH01), only YAI's arms and cup (B05-SH03) changed (`diff-sheet.png`) |

**Sheets (viewed, `out/edu41/w56/`):** draft before `before-draft.png`, `before-crops.png`, `before-crops-full.png`; before/after at 270 px `sheet-b0501-before-after.png` (f0, 20, 40, 70, 79), `sheet-b0503-before-after.png` (f0, 26, 40, 55); 2x crops `crop2x-b0501-before-after.png`, `crop2x-b0503-before-after.png`; consumers `sheet-consumers-after.png`; stills `before/`, `r2/` (`r1/` is the first try, superseded: the far arm still under the torso).

**Checks:** `npx tsc --noEmit`: no error under `src/` (13 in `tests/`, as before; `out/logs/edu41-w56-tsc.log`). `npm test` (Node 22.18.0): 528/528 (`out/logs/edu41-w56-test.log`). Studio and `caption-zone.py` not run (no caption change).

- anatomy check: B05-SH01 YAI: reads as an old woman seated, mouth wide open with the tongue up, her right hand raised under her chin with the index pointing up at her mouth, the cup kept on her lap in the other hand; R arm: shoulder → elbow down and out to her side → forearm up across the blouse → fist under the chin → index up to the chin line below the mouth; L arm: shoulder → elbow down by the ribs → mitten on the cup on the lap; legs and weight unchanged (seat); AN01–AN12 ok; AN13 ok (back of the fist to the lens, elbow down, palm toward her, no twist); AN14 ok (L hand rests on the cup on the lap); AN15 ok on the 2x crop (round sleeve cap at the elbow, forearm out from under it); sheets `out/edu41/w56/sheet-b0501-before-after.png`, crop `crop2x-b0501-before-after.png`.
- anatomy check: B05-SH03 YAI: reads as an old woman seated in profile holding the small cup on her lap; R (near) arm: shoulder → elbow down and back at the waist → forearm forward along the thigh → mittens on the cup; L arm behind it, same chain; R leg: hip → knee forward → shin down to the shoe; weight on the seat; AN01–AN12 ok (AN05 fixed: elbow now behind the shoulder-wrist line); AN13–AN14 ok; AN15 ok on the 2x crop (one round curve on the outside of the elbow, no notch); sheet `sheet-b0503-before-after.png`, crop `crop2x-b0503-before-after.png`.
- thumb check: B05-SH01 YAI RIGHT hand, point fist, shows back, fingers up and slightly screen right: thumb screen left (`mittenThumbSide('right','back')` −1); picture at the 2x crop: lobe on the screen-left lower edge of the fist; ok.
- thumb check: B05-SH03 YAI hands, merged mittens on the cup (unchanged shape and side code): R `mittenThumbSide('right','back')`, L `('left','back')`; picture at the 2x crop shows no wrong-side lobe; ok.
- arm check: YAI right (B05-SH01, B05-SH03) and left (B05-SH03): attached ok, max 1.00 × bone.

**Open / limits:** B05-SH01 the index tip stops at the chin line about 0.03 m under the open mouth (finger clamp 0.09 m; a longer finger would look like a stick); it aims at the mouth and reads at 270 px. B05-SH01's upper arm is pink sleeve on pink blouse; it separates by its outline and by leaving the torso silhouette at the elbow. Viewer check is Film's.

**Draft cut (render stage: draft cut, W5.3 R3):** `out/EDU-EP41-SHORT/clips/_draft_cut.mp4`, 540×960, 1887 f, 23 shots; repainted 23 of 23 (the kit file `cast.ts` changed, so the cache treats every scene as touched; picture changes only in B05-SH01 and B05-SH03), 202 s (`out/logs/edu41-w56-draft.log`). Frames from the cut viewed: `out/edu41/w56/after-draft.png` (f170, 1260, 1372, 1412, 1450, 1541, 1580, 1596). Archived with `store.py archive --path out/edu41/w56/arch --project EDU --kind previews` → the cut is `projects/edu/EDU/previews/_draft_cut.558e1fb5.mp4` (same bytes, deduped from the first archive call), plus the four `EDU-EP41-SHORT-w56-*` sheets and crops. Review page not published; `task.md` not updated (the coordinator's).

## Viewer check, draft W5.6 (B05-SH01, B05-SH03)

- B05-SH01 pass (1 M): the pointing hand note is resolved (bent arm, index up at the open mouth). M: tip stops at the chin line.
- B05-SH03 pass (1 M): the cup-arm bend note is resolved (elbow back at the waist, forearm forward to the lap). M: mittens and caption cover much of the cup.
- Verdicts: `scripts/edu-series/ep41/short/viewer-check-draft-w56.json`. `viewer-check.py record` not run (coordinator; `out/EDU-EP41-SHORT/viewer-check/draft/verdicts.json` is ready).
- anatomy check: YAI, both shots, draft frames f1373-1451 and f1542-1596: AN03/05/06/15 no fault seen; thumb on the screen-left side of the pointing right hand (back shows), ok.

## W6 final (Editor, 2026-11-28)

Not user-approved (R4 open); not listened to; no commit; review page not published; `store.py publish` not run. `EDU-EP41-ROWS-R2.1`, `ac587ec7` plus uncommitted work, Node v22.18.0. No picture, timing or mix change. Render stage: final, 23 shots; gate: task.md W5.3 23/23 and `verdicts.py --drafts-passed` 23/23.

- **Final:** `out/EDU-EP41-SHORT/EDU-EP41-SHORT.mp4` (= `_A_fade.mp4`), written to the rows as `finalCut`; `render.mjs` 242 s, 23/23 painted (`out/logs/edu41-final.log`; one "Was not able to close puppeteer page" message, exit 0). SHA-256 `843b0036e84a76e83d682e535a212e5bb5d3b5bfbef5507087f9a7e279e68c48`.
- **Store:** `projects/edu/EDU/renders/EDU-EP41-SHORT/ac587ec76638-dirty-202611280852/EDU-EP41-SHORT.mp4` (same SHA-256).
- **Measured:** h264 1080×1920 yuv420p 30 fps, 1887 f, 62.90 s; AAC 48 kHz stereo; -14.0 LUFS, -1.5 dBTP, LRA 2.2 (renderer normalisation from -14.9 LUFS / -1.1 dBTP, mode dynamic). No hit from blackdetect (0.1 s), freezedetect (2 s, -60 dB) or silencedetect (1 s, -50 dB). Against the approved draft (final scaled to 540×960): SSIM all-frame 0.9905, lowest Y/All entries about 0.985.
- **Checks:** sheet `out/edu41/final/final-shots-sheet.png` (middle frame of each of 23 shots plus f1886; viewed). `sound-cues.py` 67 cues pass. `npm test` 528/528; `tsc` 0 errors under `src/` (13 in `tests/`, as before). Locks: 54/54 files in `assets.lock.json` match their SHA-256. Studio, stills seek parity and `caption-zone.py` not rerun.
- **Open:** listen on a phone; R4; commit (narration WAV still untracked); `src/videos/covers/` changes appeared in the tree during this pass (not Editor's).

## Viewer check, final cut (film-apply, 2026-11-28)

- Verdict: pass, 23/23; no must-fix; no new finding. Draft minors stay as accepted. File `out/EDU-EP41-SHORT/EDU-EP41-SHORT.mp4` (SHA-256 `843b0036e84a76e8…`, 1887 f).
- Seen: start/middle/end of every shot (270 px), 18 middle or first frames at 540 px, both frames of all 22 cuts plus f1886. No broken edge, missing piece, painting artefact, caption fault or seam fault found. Stills only: motion between the sampled frames and sound not checked.
- Recorded: `scripts/edu-series/ep41/short/viewer-check-final.json`; sheets `out/EDU-EP41-SHORT/viewer-check/final/` (`sheet-01..06.png`, `full/a.png`, `b.png`, `c.png`, `seam1.png`, `seam2.png`).
- anatomy check: PAO, YAI, driver, final frames above: compared with the user-passed draft for final-render differences only; no new AN fault seen. AN01–AN15 not re-measured; AN04, AN12 not checkable from these samples.
- The rows have no per-shot `clips.final`; the bundle was built from a temporary copy of the rows (removed) with `final` in/out from each shot's start/end frames.

## W8.4 kit intake (Boss, 2026-11-28)

- Filed (copies, episode files unchanged): see the EDU-EP41 intake entry in [the kit README](../../../src/painted/kit/README.md#kit-intake). Test `tests/edu41-kit.test.ts`; plate stills `projects/shared/KIT/plates/PL-EDU-41-*.png`; sheets viewed `out/kit-plates/KIT-PLATES.png`, `out/kit-people/KIT-WARDROBE.png`.
- anatomy check: yai-blouse on woman-elder (KIT-WARDROBE, front and right): reads as an elder woman standing, arms hanging, skirt to the ankle with feet below; AN01–AN06 ok, AN09–AN10 ok.
- anatomy check: driver-shirt on man-elder (KIT-WARDROBE, front and right): reads as an elder man standing, arms hanging; AN01–AN06 ok, AN09–AN10 ok.
- Open, needs boss: `boy-teen` person comp card (Pao's 1.55 m variant); a real seated skirt for the rig (replaces `bareAnkle` / `lapSkirt`); pose id `tongue-show-point`.
- Not viewed as pictures: the prop, decal, mitten and minibus copies (no kit sheet holds them; the test requires the episode's brush marks).
- npm test needs Node 22.18.0; `plates.ts` fails under Node 20.
