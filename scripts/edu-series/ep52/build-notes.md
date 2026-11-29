# EP52 build notes

## 2026-11-28 Film — design pass (BOARD-R2) and W3.1 look pass, group 1 of 3

Invocation stopped at the AI09 checkpoint (about 75 tool calls) after part 1 and one location group.

**Done**

- Board and rows on `EDU-EP52-SCRIPT-R2` / `EDU-EP52-FACTCHECK-R2`: [storyboard.md](short/storyboard.md) `EDU-EP52-BOARD-R2` (24 shots, untimed), [review-rows.json](short/review-rows.json) `EDU-EP52-ROWS-R2`, [film-brief.md](short/film-brief.md) `EDU-EP52-BRIEF-R2` (CAM-MIRROR VD52-12, SP52-5, LS-DRIVER-MIRROR; pigeon, CAM-ROOF, LS-PIGEON, CK-ROOF retired). `build.py` validates the rows (24 shots, 4 media files).
- LF-GUT (INSERT-GUT, B03-SH03 end state): production module `src/painted/edu52/gut-board.ts` (`paintGutBoard(p, GutState)`), still entry `src/painted/edu52/look.tsx` + `look-index.ts` (outside Root), render `sh scripts/edu-series/ep52/short/render-looks.sh <v>`.
  - Thumbnails (draft grade): `out/edu52/looks/v4/LF-GUT-T1.png` (navy field, brief framing win (560, 720) z 1.25), `LF-GUT-T2.png` (warm paper field, same framing; fewer dark areas, UT03), `LF-GUT-T3.png` (navy, closer win (640, 640) z 1.6 on the mechanism).
  - Finished look frame from T1 (the brief's design): `out/edu52/looks/v4/LF-GUT.png`. Repaint from the viewer check's pick if it is T2 or T3 (palette `GUT_PAPER` or the T3 window; one line in `look.tsx`).
  - QA sheet (viewed): `out/edu52/looks/v4/sheet.png` (T1, T2, T3, LF-GUT at 270 px); dispatcher 2x crop `out/edu52/looks/v4/LF-GUT-dispatcher-2x.png`. Archived: `store.py archive --path out/edu52/looks/v4 --project EDU --kind looks` (6 files).
  - Rounds: v1 coil read as a flat pad, pool spilled past the stomach, squeeze faint, dispatcher too small → v2 serpentine tube, smaller pool, stronger squeeze, post drawn 1.5× → v3 tube end flags removed → v4 AN07 fix (below) and round knee/elbow joints.
  - Measured staging changes against the brief set plan (estimates): lever box (748, 300) not (745, 300); the dispatcher's post (ledge, box, lever, figure) drawn 1.5× about the ledge (figure about 90 board px, 112 px on screen at z 1.25); lever yank ends at −20° (storyboard B03-SH02 updated from −40°) so the handle meets his straight arms at hip height. The parcel is concealed by state (painted only from B03-SH04), not by crop, because the SH03 window shows the sigmoid.
  - `rows.looks`: LF-GUT (beat B03) plus the three thumbnails for the viewer check (`viewer-check.py bundle … --stage look`).

**Anatomy-check record**

- `anatomy check: LF-GUT (B03-SH03 end) DISPATCHER: reads as a small uniformed man leaning back and pulling a red lever down with both hands; R arm: shoulder → elbow (almost straight, down and forward) → mitten on the lever handle at hip height; L arm: overlapped behind the R arm, mitten on the same handle; R leg: hip → knee (forward) → shoe flat on the ledge; L leg: the same, behind; weight on both feet, hips back (pull); AN01–AN12 ok (AN10: shoes sit on the ledge line, no separate contact shadow at board scale, M); AN13–AN15 ok (no forearm turn, round knee and elbow at 2x); sheet out/edu52/looks/v4/sheet.png, crop out/edu52/looks/v4/LF-GUT-dispatcher-2x.png`
- v3 fault fixed in v4: AN07 (hands stopped at the chest; the lowered handle was out of reach at ledge level). Restaged the post, not the arm length beyond 12 + 12 board px.
- No hand close-up in LF-GUT (mittens at board scale), so the hand-drawing thumb check does not apply.

**Open (next Film invocations)** (superseded by the group 2 list below)

1. Viewer check on LF-GUT T1–T3 + LF-GUT (coordinator, fresh `film-apply`); repaint LF-GUT from the pick.
2. (done in group 2) LF-TAXI (B01-SH01 frame 0, CAM-FRONT) with LS-NON, LS-CUP, LS-CAB-CAL / SP52-1 and SP52-3 (five-finger `Hands3D` on the cup, seated arm targets, DF-20261128). Needs a CAM-FRONT cab: `car-cabin.ts` paints the EP20 side cutaway only, so the front-facing cab interior is new episode code (`src/painted/edu52/set-taxi.ts`). Read hand-drawing before posing.
3. LF-STREET (B02-SH01 café front, taxi pulling in) with LS-TAXI exterior (`sedan.ts` CAR recoloured).
4. Look stills LS-COUNTDOWN (+ CK-WINDOW-180 / SP52-2), LS-DISPATCHER (idle and yank states can come straight from `gut-board.ts`), LS-DRIVER-MIRROR / SP52-5.
5. Element captures: none yet.

**Proposed (not applied)**

- None this pass.

## 2026-11-28 Film — W3.1 look pass, group 2 of 3 (LF-TAXI)

Stopped at the AI09 checkpoint (about 70 tool calls) after LF-TAXI; LF-STREET and the look stills are the remainder.

**Done**

- SET-TAXI look in its production modules: [set-taxi.ts](../../../src/painted/edu52/set-taxi.ts) (`camFront` CAM-FRONT orbit, `paintCabBack`: trim base, street from Oₛ clipped to the side and rear glass with haze and sheen, roof lining, pillars, door, shelf, rear seat, cushion, laptop bag, grab handle, belt, glass seal; `dim` lowers the cab only; `nonRig` + `paintNonSeated`: NON-SIT P31 card with hand-less arms `exact` on the 3D wrists), [cast52.ts](../../../src/painted/edu52/cast52.ts) (`NON` / `NON_PALE`: `man-parted + office` minus the jacket, pale-sick skin as base colour), [cup52.tsx](../../../src/painted/edu52/cup52.tsx) (`new: iced-coffee cup`: clear wall, black coffee with a thin amber band, ice, flat lid, black straw, beads, optional DECAF sticker; `CupHands52` = cup canvas under `Hands3D` with a cup depth stand-in). Look entries in `look.tsx` (`LF-TAXI-T1..T3`, `LF-TAXI`), default IDs in `render-looks.sh`.
- Thumbnails (draft grade: same painter, no extra texture pass): `out/edu52/looks/taxi-v1/LF-TAXI-T1.png` (brief CAM-FRONT yaw −78, r 0.85), `LF-TAXI-T2.png` (same lens, cab `dim` 0.8: the window carries the light), `LF-TAXI-T3.png` (closer and more three-quarter: yaw −68, r 0.72). Finished look frame from T1 (the brief's design): `out/edu52/looks/taxi-v1/LF-TAXI.png`; repaint from the viewer check's pick (one line in `look.tsx`).
- QA sheet (viewed): `out/edu52/looks/taxi-v1/sheet.png` (T1, T2, T3, LF-TAXI at 270 px); hands 2x crop `out/edu52/looks/taxi-v1/LF-TAXI-hands-2x.png`; clean plate without caption `out/edu52/looks/taxi-v1-clean/LF-TAXI.png`. Archived: `store.py archive --path out/edu52/looks/taxi-v1 --project EDU --kind looks` (6 files).
- Rounds: t1 open smile read as happy (→ `wavy` mouth), right upper arm 1.23 × bone (rig shoulder 29 px above the car-seat estimate; → IK from the rig's shoulder, bones 1.0 ×, elbow pole forward) → t2 T2 dim invisible (→ palette mix of the cab only) → t3 half-height amber layer read as milk coffee (→ thin band) → taxi-v1.
- Measured (ycam on the anchors; frame matches): head top (529, 176), eye (547, 433), chin (547, 655), cup grip (451, 791), belly hand (612, 945); lead ≈ 770 px head top → belly hand; face and mouth above y 700. `caption-zone.py` on the clean plate: mean 0.528, p95 0.941, fail (the lit cushion and shins sit in the band; the outline caption reads on the sheet; LF-GUT v4 also fails at p95 0.73). Arm picture lengths: R upper 274 px vs bone 269 px (1.02), L upper 205 px (foreshortened, elbow back); 3D bones 0.260 / 0.260 m both arms.
- Staging changes against the brief (estimates): cup grip (0.27, 0.95, −0.25) not (0.30, 1.00, −0.22); belly palm (0.13, 0.76, −0.41) not (0.22, 0.76, −0.40) (the card's belly front); cup 0.14 m tall, Ø 0.084 (0.86 of a 16 oz cup, matched to the kit 1.1 hand, KIT-HAND-SIZE) not 0.16 m; seated world shoulder +0.03 m over the car-seat estimate (measured rig shoulder). CAM-FRONT at the brief's numbers sees no front seat and no driver (the driver's seat projects at x ≈ −1370 px): the brief's "driver's shoulder may enter the left edge" does not happen; the frame shows the full seated figure to the shoes, not waist-up (brief numbers kept; T3 is the closer option). The countdown box is not in the B01 window (B01 is outside story time; the red stays with B02-SH03 on).
- `rows.looks`: LF-TAXI (beat B01 header) plus the three thumbnails; `build.py` validates (24 shots, 8 media files).

**Anatomy-check record**

- `anatomy check: LF-TAXI (B01-SH01 local 0) NON: reads as a pale young man in a white shirt and red tie sitting on a taxi back seat, holding a black iced coffee at chest height in his right hand and resting his left hand flat on his belly, looking at us with a nervous wavy smile; R arm: shoulder → elbow (down by the ribs, a little out) → forearm toward the lens (foreshortened, behind the hand) → five-finger grip round the cup's middle, thumb up; L arm: shoulder → elbow (down and out at the waist, behind the shoulder–wrist line) → forearm across to the belly → flat hand, back to the lens, fingers toward his midline; R leg: hip → knee (toward the lens, thigh foreshortened) → shin down → shoe on the floor; L leg: the same; weight on the seat; AN01–AN12 ok (AN10: shoes on the floor without a contact shadow, M; AN12: still frame, motion at W5); AN13–AN15 ok (R palm toward his midline with the elbow down, L wrist bend small; both elbows round at 2x); sheet out/edu52/looks/taxi-v1/sheet.png, crop out/edu52/looks/taxi-v1/LF-TAXI-hands-2x.png` (T1–T3 share the rig; T3 R upper 344 px vs bone 326 px, 1.055, perspective of the nearer elbow).
- `thumb check: NON RIGHT hand, grip, shows edge (T3: back), fingers screen right: thumb up (handFacing up) ok; NON LEFT hand, stop (flat), shows back, fingers screen left: thumb up (handFacing up) ok`. `arm check: NON right: attached ok (wrist on the sleeve end; the forearm is hidden by the hand in this view); NON left: attached ok; max ratio 1.02 (T3 1.055)`.
- Limitation (not an AN fault): the kit's front P31 card draws no visible thighs, so the seated read leans on the cushion either side of him; LS-NON / SP52-1 should check the seated read from CAM-SIDE.

**Open (next Film invocations)**

1. Viewer check on LF-GUT and LF-TAXI (T1–T3 + look frames); repaint each from its pick.
2. LF-STREET (B02-SH01, café front, taxi pulling in) with LS-TAXI exterior (`sedan.ts` CAR recoloured green and yellow, roof sign); Non walking with the cup (mittens, `paintShoulderBag`).
3. Look stills LS-COUNTDOWN (+ CK-WINDOW-180 / SP52-2), LS-DISPATCHER (from `gut-board.ts`), LS-DRIVER-MIRROR / SP52-5, LS-NON (lean and smug states), LS-CUP (day 2 DECAF: `cup52.tsx` `decaf: true`, not yet rendered), LS-CAB-CAL (SP52-1, CAM-SIDE).
4. Caption band on cab shots: lit cushion and shins under the caption (p95 0.94); Editor/Boss may darken the cushion value at W5.

**Proposed (not applied)**

- Kit (Boss, DF-20261128-paintFigureAt-seated-arm-targets): the seated rig shoulder sits about 0.03 m above the car-seat `SH_UP` estimate for `man-parted`; an exported seated `shoulderWorld(def, hip)` in `car-seat.ts` would let 3D hands start from the painted shoulder without a per-episode offset.

## 2026-11-28 Film — W3.1 look pass, group 3 of 3 (LF-STREET, LS-COUNTDOWN)

Stopped at the AI09 checkpoint (about 76 tool calls). All three look frames are on the page, so W3.1 is ticked; CK-WINDOW-180 (optional) and LS-DRIVER-MIRROR are the remainder.

**Done**

- SET-STREET in its production module [set-street.ts](../../../src/painted/edu52/set-street.ts): `camStreet` orbit in Oₛ, `paintStreetSet` (sky, road, stop line, zebra, cross street, both footpaths, shophouse rows, far corner shop without a logo, the café x −27 … −21 with glass front, warm interior, door at x −22, striped awning to z −3.6, two stools, cup-icon sign; trees off Non's path; cables; haze), `paintTaxi` (LS-TAXI exterior: kit `sedan` `paintCarExterior` through `taxiCam` (shot camera translated to the taxi centre and divided by 1.12, so the kit car is built at 5.0 m without a kit change) and `taxiTone` (the kit's greenhouse-frame mixes go yellow `#f2c43a`, every other red goes green), low-sun cast shadow, white roof sign with stroked `TAXI` on both long faces), `paintNonWalking` (NON-WALK: profile walk, cup in the RIGHT mitten in front of the chest, LEFT mitten on the laptop-bag strap; arms set from a first anchor pass through a null painter). Countdown box [countdown.ts](../../../src/painted/edu52/countdown.ts) `paintCountdown(p, c, {value})` (blank with the lamp lit, or up to three seven-segment digits with a bloom on lit strokes only), painted after the haze.
- Look entries in `look.tsx` (`LF-STREET-T1..T3`, `LF-STREET`, `LS-COUNTDOWN-BLANK`, `-180`, `-147`); default IDs in `render-looks.sh`.
- Thumbnails: `out/edu52/looks/street-v9/LF-STREET-T1.png` (footpath behind the taxi looking +x: awning left, Non walking right, taxi right with `TAXI`, the junction and the blank box far), `LF-STREET-T2.png` (footpath ahead of the taxi looking back −x: taxi front three-quarter left, Non walking left to it, café right), `LF-STREET-T3.png` (T1 side from a raised lens, eye 2.5, pitch −14: whole taxi, Non small). Finished look frame from T1: `out/edu52/looks/street-v9/LF-STREET.png`; clean plate `out/edu52/looks/street-v9-clean/LF-STREET.png`.
- QA sheet (viewed): `out/edu52/looks/street-v9/sheet.png` (T1, T2, T3, LF-STREET, Non 2x crops from LF-STREET and T2). Archived `street-v9` (7 files) and `street-v9-clean` (1) with `store.py archive --kind looks` (earlier `street-v8`, `street-v8-clean`, `countdown-v2` archived too).
- LS-COUNTDOWN still: `out/edu52/looks/countdown-v2/LS-COUNTDOWN-BLANK.png`, `-180.png`, `-147.png`, sheet `out/edu52/looks/countdown-v2/sheet.png` (viewed): `180` and `147` read at 270 px; the blank box shows faint unlit segments only.
- Rounds: street-v1 sign read `IXAT`, stools as floating boxes, lens under the awning → v2 sign and stools fixed → v3 parked motorbike removed (end-on it read as two loose wheels), horizon lowered → v4 pivot toward the taxi → v5–v7 open-mouth smile read as talking (→ flat mouth), the quarter view swung the legs along the lens axis and read as standing (→ explicit profile `view: 'right'`, T2 `left`) → v8 far hand moved in front of the chest on the strap → v9 R forearm measured 1.19 × bone (hand 0.3 m forward) → hand 0.2 m forward, 0.97 ×. countdown-v1 third digit crossed the box edge and the unlit segments read `888` → v2 narrower cells, darker unlit segments, box after the haze.
- `rows.looks`: LF-STREET (beat B02 header) + T1–T3, LS-COUNTDOWN-BLANK/-180/-147; `build.py` validates (24 shots, 15 media files). `tsc`: no error in `src/painted/edu52/` (13 errors in unrelated tests, unchanged).

**Measured**

- LF-STREET: Non head top y 630, shoe bottom y 1143 (`paintFigureAt` anchors and dark-pixel scan agree): lead ≈ 513 px (board lead exception ≥ 520 px: 7 px short; f 1350 kept so the taxi's roof sign stays in frame). T2 lead 588 px (522 → 1110); T3 369 px. `caption-zone.py` on the clean plate: mean 0.54, p95 0.775, fail (bright footpath in the band; the outline caption reads on the sheet; same as LF-GUT and LF-TAXI).
- Arm ratios (`paintNonWalking`, all three lenses): R max 0.974 × bone, L 0.928 × bone.

**Staging changes against the board (Film; estimates, measured frames win)**

- B02-SH01 CAM-KERB as written (`pivot (−22.8, 0.95, −2.9)`, yaw −62, r 3.3) puts the lens in the lane at Oₛ (−19.9, 1.40, −1.35), 1.6 m ahead of the parked taxi's front bumper (x −21.45): the bonnet projects across the middle of the frame and covers Non. The look frame uses `pivot (−23.6, 0.95, −2.4), yaw 104, r 4.3, eye 1.40, pitch −3, f 1350, hy 860` (lens on the footpath at Oₛ (−27.77, 1.40, −3.44), behind the taxi, looking +x). Consequences: the café reads by its awning and cup-icon sign at the left edge, not its door; the taxi is seen from its rear three-quarter and is already at the kerb (it arrives from behind the lens, entering at the right edge, not the left). The W5.1 scene sheet takes these numbers (or T2's if the viewer check picks it).
- NON-WALK at Oₛ (−23.0, 0.15, −3.1) heading (−0.35, 0.94) (the straight line café door → rear door is (−0.6, 0.8)); profile view for the stride.
- LS-COUNTDOWN lens: Oₛ (−2.95, 1.20, −0.45) (Non's seat where the taxi stands at the stop line), yaw 0, pitch 6, f 1000; the box face keeps the brief's normal (−0.5, 0, 0.87).

**Anatomy-check record**

- `anatomy check: LF-STREET (B02-SH01, "ดำเย็น") NON: reads as a young man in a white shirt and dark trousers walking to the right toward the taxi, a dark iced coffee held in front of his chest in his near hand, a brown bag hanging from a strap over his shoulder, his far hand on the strap at the chest; R arm (near): shoulder → elbow (down by the waist) → forearm forward → mitten behind the cup at chest height; L arm (far): shoulder → elbow (down, overlapped by the torso) → mitten on the strap in front of the chest; R leg: hip → knee (forward, slight bend) → shoe on the footpath ahead; L leg: hip → knee → shoe behind, heel up; weight between the feet mid-stride; AN01–AN12 ok (AN10: round contact shadow under both shoes; AN12: still frame, motion at W5); AN13–AN15 ok (no forearm turn on the cup, elbows round at 2x, knee round); sheet out/edu52/looks/street-v9/sheet.png, crop out/edu52/looks/street-v9/LF-STREET-non-2x.png`
- `anatomy check: LF-STREET-T2 NON: reads as the same man walking left toward the taxi, cup in front of his chest in his far hand, near hand on the strap; R arm (far): partly hidden by the torso → hand at the cup; L arm (near): elbow down → mitten on the strap; legs mid-stride; AN01–AN15 ok; crop out/edu52/looks/street-v9/LF-STREET-T2-non-2x.png`. T3 shares the rig (lead 369 px).
- `thumb check: NON RIGHT mitten (figure scale, camera 4.3 m): hidden behind the cup (AN07: the cup overlaps the hand), no thumb visible; NON LEFT mitten on the strap: small oval, thumb not readable at 2x; mittenThumbSide not set (kit default mitten)`. `arm check: NON right: attached ok; NON left: attached ok; max ratio 0.974`.
- LS-COUNTDOWN has no figure.

**Open (next Film invocations)**

1. Viewer check on LF-GUT, LF-TAXI and LF-STREET (T1–T3 + look frames) and LS-COUNTDOWN; repaint each from its pick (LF-STREET: one line in `look.tsx`).
2. CK-WINDOW-180 (B02-SH04, SP52-2): CAM-SIDE-LEAN with NON-LEAN (needs a lean rig in `set-taxi.ts`: hip slid forward, torso pitched 30°, head between the headrests) and `paintCountdown` seen through the rear-left glass (`paintStreetBeyond` would need the box: call `paintCountdown` inside the glass clip with the Oₜ→Oₛ shift).
3. LS-DRIVER-MIRROR (SP52-5): new `mirror.ts`, the driver's head from the mirror's view, flipped and clipped to the mirror quad, four eye states (road, at us, brow up, down at the seat).
4. LS-NON (lean, smug), LS-CUP day 2 DECAF, LS-CAB-CAL (SP52-1 CAM-SIDE), LS-DISPATCHER (from `gut-board.ts`) still open from group 2.
5. Caption band on the street shot: bright footpath under the caption (p95 0.78); Editor/Boss may lower the footpath value at W5.

**Proposed (not applied)**

- Kit (Boss): `paintCarExterior` could take a `paint: {body, frame}` pair; the episode `taxiTone` matches the kit's exact frame mixes (`mixColor(CAR.red, '#7d8a9c', 0.3)`, `mixColor(CAR.red, CAR.shade, 0.25)`) and breaks silently if those change. Kit intake candidate at W8.4: `taxi-green-yellow` (sedan + tone + roof sign) and the countdown box.

## 2026-11-28 Film — look repaint, viewer-check fix round 1 of 2 (look r1 findings)

Findings `short/viewer-check-look-r1.json`; picks GUT T1, TAXI T3 framing, STREET T1. Every C finding addressed; M findings left and written into the `rows.looks` captions. Not committed.

**Done (per finding)**

- LF-GUT ([gut-board.ts](../../../src/painted/edu52/gut-board.ts)): H-C bell fixed (`BELL_K` 2.2: knob, dome, flared rim, dark mouth, clapper swinging against the tilt, `#ffcc22`, three ring arcs; hung on a bracket outside the descending colon at board (930, 676)). R-C squeeze fixed (pinch to 62 % over ~110 board px with bulges, centred level with the bell by `colonUAtBell()`; the descending colon moved x 820 → 800 so the bell no longer hides its right wall). Finding: the brush thins a ~750-point band polygon, so a narrow pinch baked into the full colon band never showed (gut-r2 debug); the squeeze segment is repainted from a 37-point polyline (field strips, pinched band, two ink walls). H-C post fixed (`POST_K` 1.5 → 2.4 = 1.6x on a lower ledge (650, 414), box on the stomach wall, lever a filled bar ~3x thicker with hub and knob). R-C tube ends fixed (ileum runs on into the ascending colon at lower left with a colon-colour join patch; cecum a round pouch). P-C backdrop fixed (field fills −40…1120 × −40…1960).
- LF-TAXI ([set-taxi.ts](../../../src/painted/edu52/set-taxi.ts), `look.tsx`): repainted from T3 (yaw −68, r 0.72). P-C feet and A-C thighs fixed: the kit P31 legs are dropped (`seated: true`) and `paintNonLegs` paints the lap: thighs hip → knee as one trouser shape (knee 1.25x hip width, level knees over the cushion edge), shins in the picture plane to ankles 70 px below the projected seat-floor junction, shoes toward the lens with a contact shadow each. Picture convention, recorded in the code: a true 3D shin at this lens lands under the camera, out of frame; true perspective doubled the knees (taxi-r2a, rejected).
- LF-STREET ([set-street.ts](../../../src/painted/edu52/set-street.ts), `look.tsx`): H-C cup fixed (0.21 m clear cup, dark fill, black straw at 3 px, glint; cup centred 0.75 radius ahead of the mitten; hand 0.26 m forward at 1.12 m, elbow 0.05 m ahead of the shoulder). R-C pole fixed (Non at Oₛ (−23.0, 0.15, −2.6), was −3.1: head left edge ≈ 383 px vs box right edge ≈ 250 px, gap ≈ 130 px > head width ≈ 110 px). R-C sign fixed (cup sign at (−22.2, 2.9, −3.55) on a bracket from the café wall: centre x 169, r 87, left edge ≈ 82 px, top y ≈ 320, under the watermark).

**Evidence**

- Frames: `out/edu52/looks/look-r2/LF-GUT.png`, `LF-GUT-T1.png` (T1 repainted with the same fixes), `LF-TAXI.png`, `LF-STREET.png`; clean plates `out/edu52/looks/look-r2-clean/`. Archived (`store.py archive --kind looks`, 13 + 3 files).
- QA sheet (viewed): `out/edu52/looks/look-r2/sheet.png`; crops viewed: `LF-GUT-bell-1x.png`, `LF-GUT-dispatcher-1.5x.png`, `LF-TAXI-hands-1x.png`, `LF-TAXI-legs-0.5x.png`, `LF-STREET-non-1x.png`, `LF-STREET-cup-2x.png` (same folder). Working rounds: `gut-r2`, `taxi-r2`, `street-r2`.
- `caption-zone.py --band 1090:1344` on clean plates: LF-GUT mean 0.511 p95 0.73; LF-TAXI 0.502 / 0.941; LF-STREET 0.598 / 0.775; all fail as before (outline caption reads on the sheet; W5 item unchanged).
- LF-STREET lead ≈ 494 px (head top ≈ 636, shoe ≈ 1130; was 513): board lead exception ≥ 520 px still short (open, M).
- `review-rows.json` looks LF-GUT / LF-TAXI / LF-STREET point at look-r2 with the fix and M notes; `scripts/storyboard-page/build.py` exit 0. Review page: pending.

**Anatomy-check record**

- `anatomy check: LF-GUT (B03-SH03 end) DISPATCHER: reads as a uniformed man on a ledge inside the stomach leaning back and pulling a thick red lever down with both hands; R arm: shoulder → elbow (almost straight, down and forward) → mitten on the knob at hip height; L arm: behind, same handle; R leg: hip → knee (forward) → shoe on the ledge; L leg: same, behind; weight on both feet, hips back; AN01–AN12 ok (AN10: no separate contact shadow at board scale, M); AN13–AN15 ok; crop out/edu52/looks/look-r2/LF-GUT-dispatcher-1.5x.png, sheet out/edu52/looks/look-r2/sheet.png`.
- `anatomy check: LF-TAXI (B01-SH01 local 0, T3 lens) NON: reads as a pale man sitting on the back seat, iced coffee in his right hand at chest height, left hand flat on his belly, thighs coming toward us to level knees, shins down to both shoes on the floor; R arm and L arm as the taxi-v1 record (unchanged rig; T3 max ratio 1.055, AN04 open at 0.005 over: the T3 lens foreshortens the right upper arm, M); R leg: hip → knee (toward the lens) → shoe on the floor with shadow; L leg: same, a little higher (floor recedes); weight on the seat; AN01–AN03, AN05–AN15 ok; legs are a picture-plane convention (see Done); crops out/edu52/looks/look-r2/LF-TAXI-legs-0.5x.png, LF-TAXI-hands-1x.png`.
- `thumb check: NON RIGHT hand, grip, shows back, fingers screen right: thumb up ok; NON LEFT hand, stop (flat), shows back, fingers screen left: thumb up ok` (Hands3D, unchanged from taxi-v1; picture agrees on LF-TAXI-hands-1x.png).
- `anatomy check: LF-STREET (B02-SH01) NON: reads as a young man walking right toward the taxi with a clear iced coffee held out in front of his chest in his near hand, bag on a strap, far hand on the strap; R arm (near): shoulder → elbow (down at the waist, a little forward) → forearm forward → mitten behind the cup's lower half; L arm: on the strap at the chest; legs mid-stride, feet on the footpath with shadow; AN01–AN15 ok (arm lengths picture-measured ≈ 0.89 upper / 0.74 forearm of the 81 px bone, profile foreshortening; the function's own ratio was not printed this round); crop out/edu52/looks/look-r2/LF-STREET-non-1x.png`. `thumb check: NON RIGHT mitten hidden behind the cup (figure scale), LEFT mitten on the strap, thumb not readable at 2x`. `arm check: attached ok both`.

**Open**

1. Viewer check round 2 on look-r2 (coordinator).
2. CK-WINDOW-180 and LS-DRIVER-MIRROR not done (budget): left for W5 as allowed.
3. M findings listed in the row captions (GUT colour and wire, TAXI arms/thumb/brown rectangle/nose/sweat/flat fills, STREET kerb/tree/bag/flat fills); LS-COUNTDOWN M items (stray dot, unlit segments) untouched.
4. LF-STREET lead 494 px < 520 px board exception.

**Proposed (not applied)**

- Kit (Boss): the front P31 sit legs read as standing at close CAM-FRONT lenses (UT17); `paintNonLegs` is a candidate for a kit seated-lap option at kit intake W8.4.
- Kit (Boss): `hardFill`/`inkLine` lose narrow features on very long polygons (the 110 px pinch on a ~750-point band); a note for `draw.ts` or a dev-finding.

## 2026-11-28 Film — LF-TAXI seated legs, viewer-check fix round 2 of 2 (on hold)

Stopped by the coordinator's hold before any code change: the user called the seated thighs very flat and is deciding the approach (possibly waist-up so the legs leave the frame). `src/painted/edu52/set-taxi.ts` is unchanged (still compiles as look-r2); no new render; `review-rows.json` unchanged. The finding in `short/viewer-check-look-r2.json` (A-C legs) stays open.

Notes for whoever resumes the front-view legs (only if the user keeps them):
- Measured T3 projections (`camFront({yaw: -68, r: 0.72})`, lens at Oₜ (0.718, 1.12, -0.090)): cushion front edge (x 0.22, y 0.58) runs from screen (1017, 1197) at z -0.72 through (633, 1339) at z -0.36 and (321, 1455) at z -0.15 to (35, 1560) at z 0; hip line y 0.56 at z -0.36 is (519, 1163); about 1100 px per metre at the hip. The current knees (y ≈ 1339) already sit on that edge line, so the edge can pass behind the shins right under the knees.
- Planned fix (not built): one silhouette per leg waist → knee → ankle, inked on the outer and inner contours only (no line across the knee, the knee a value change: lit thigh-top lap plane, shaded shin top under the knee); leg tops at the shirt hem (≈ y 1150) with the two thighs meeting at the crotch and a hem shadow wash; a contact-shadow wash on the cushion top beside and between the thighs, the cushion lip re-inked along the projected edge so it shows between the knees and outside each leg, and a cast shadow on the cushion face under the knees.
- Anatomy-check record: none for this round (no frame posed or rendered).

## 2026-11-28 Film — LF-TAXI waist-up repaint (look r3; user "ครึ่งตัว")

Replaces the leg-fix round above (hold lifted). Stopped at the AI09 checkpoint (about 80 tool calls) after the frame; item 4 (storyboard/brief/rows on every CAM-FRONT shot) is NOT done.

**Done**
- Lens: `CAM_FRONT_WU` in [set-taxi.ts](../../../src/painted/edu52/set-taxi.ts) = the T3 orbit (yaw −68, r 0.72, eye 1.12, pitch −6) zoomed 1.6x about its principal point (f 900 → 1440, hy 640 → 1014). Head top ≈ y 70, shirt hem ≈ y 1830 (measured on the frame); thighs and knees out of frame. Rejected: eye 0.95 level (taxi-wu1/wu2: the head too large and cut off at the top, the cup over the chin).
- Staging (look.tsx `LF-TAXI` `rig`): cup grip (0.21, 0.84, −0.26) (was (0.27, 0.95, −0.25)): the cup is held low in front of his stomach; elbow pole `rPole` (0.25, −1, 0.08) (new `nonRig` option; the default pole splayed the elbow out of frame, taxi-wu5); belly (0.13, 0.78, −0.45). `NonLook.legs: false` skips `paintNonLegs`.
- Arms: **Open (A-M, Boss):** the arms still read as flat white tubes (r4 removed the added crease lines). The proper home is the kit arm (`InteriorLight.shaped` or a sleeve shade in `kit/cast.ts`). Shade bands do not work here: washAt/hardFill stack jittered passes, so a band down the arm reads as translucent tape (taxi-wu2 to wu8).
- review-rows.json `looks.LF-TAXI` now points at look-r4 (see the apply pass below).

**Evidence**
- Frame `out/edu52/looks/look-r3/LF-TAXI.png`; clean `out/edu52/looks/look-r3-clean/LF-TAXI.png`; sheet (viewed) `out/edu52/looks/look-r3/sheet.png` (look-r2 next to r3); crops (viewed) `LF-TAXI-arms-0.67x.png`, `LF-TAXI-hands-1x.png` (same folder). Working rounds `out/edu52/looks/taxi-wu1` … `taxi-wu8`. Not archived yet.
- `caption-zone.py --band 1090:1344` clean plate: mean 0.724, p95 0.941, fail (was 0.502 / 0.941): the band now crosses the white shirt. The outline caption reads on the sheet. Positions: face above the band; cup lid ≈ y 1350, just under the caption text (≈ 1250–1320), and the straw runs up into the text; belly hand ≈ 1470–1700.

**Anatomy-check record**
- `anatomy check: LF-TAXI (B01-SH01 local 0, CAM_FRONT_WU) NON: reads as a pale sweating man, waist-up, holding an iced coffee low in front of his stomach in his right hand, with his left hand flat on his belly beside it; R arm: shoulder → elbow (down by the ribs) → forearm forward, hidden behind the cup → hand gripping the cup's middle; L arm: shoulder → elbow (down at the side) → forearm across → palm flat on the belly; legs out of frame (seated, waist-up); weight on the seat (not visible, implied by the framing); AN01–AN03, AN05–AN15 ok; AN04 not re-measured for the new grip and pole (M); AN10 n/a (feet out of frame); sheet out/edu52/looks/look-r3/sheet.png, crop LF-TAXI-hands-1x.png`.
- `thumb check: NON RIGHT hand, grip, shows back, fingers screen right: thumb on the far side of the cup, hidden; consistent with the line, not visible in the picture; NON LEFT hand, stop (flat), shows back, fingers screen left: thumb not readable at 1x (A-M UT14, open)`.

**Next (fresh invocation)**
1. Item 4: apply the waist-up rule to the CAM-FRONT shots in `storyboard.md`: B01-SH01 (l.82), B02-SH01a (l.145), B02-SH03 (l.177), B02-SH05 (l.209), B03-SH03b (l.304), B04-SH04, B04-SH04a, B05-SH01a. Also the film-brief camera numbers and the row text in review-rows.json, as new revisions. Note which later shots still need a seated read.
2. Archive `look-r3`, `look-r3-clean` (`store.py archive --kind looks`); run `scripts/storyboard-page/build.py`.
3. Viewer check on look-r3.

## 2026-11-28 Film apply — waist-up rule on BOARD/BRIEF/ROWS R3, R2 page build

**Done**
- LF-TAXI is waist-up r4 (`out/edu52/looks/look-r4/LF-TAXI.png`): arms still flat (crease lines removed). Other M findings kept: belly-hand thumb unclear, translucent rectangle lower left, floating nose line and sweat drop, flat seat and floor colours.
- `EDU-EP52-BOARD-R3`, `EDU-EP52-BRIEF-R3` (VD52-13), `EDU-EP52-ROWS-R3`: waist-up on the eight CAM-FRONT shots; `CAM_FRONT_WU` set for B01-SH01, B02-SH01a, B03-SH03b, B04-SH04; lede carries the open R2 points.
- Archived (`store.py archive --project EDU --kind looks`): `projects/edu/EDU/looks/` `LF-TAXI.2381c286.png` (r3), `LF-TAXI.212db9c9.png` (r3 clean), `LF-TAXI.3c7bc5b0.png` (r4), `sheet.3381e52d.png`, `LF-TAXI-hands-1x.d8db5142.png`, `LF-TAXI-arms-0.67x.png`.
- `build.py`: exit 0, `out/review-pages/EDU-EP52-SHORT/index.html`, 24 shots, 15 media files (`out/logs/ep52-build.log`). Page frame `pv/LF-TAXI.jpg` viewed: it is r4. Review page: pending publish.

**Needs film (not decided here)**
1. Lean lens for B02-SH03, B02-SH05, B05-SH01a: `CAM_FRONT_WU` does not frame the lean (projected head top about y -1060 with the default pivot).
2. B04-SH04a cup thrust: lens and thrust target (the target is about 0.23 m from the `CAM_FRONT_WU` camera).
3. B02-SH01a: bag landing, thigh hand and "sits back" fall outside the waist-up frame; whether it stays wider than frame 0.
4. Push end values for B01-SH01, B02-SH01a, B03-SH03b, B04-SH04 (head-top margin about 70 px).
5. B01-SH02 cup insert still on the old cup position (+0.30, 1.00, -0.22); B01-SH01 holds it at 0.84. Also a replacement for the B02-SH05 knee bounce, if wanted.

**Still need a seated read** (side lenses): B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02.

Anatomy-check record: none for this pass (no frame posed or rendered). Viewer check on the waist-up frame still due.

## 2026-11-29 Film — W5.1 timed scene sheets (BOARD-R4 / ROWS-R4 / BRIEF-R4)

**Done**
- `storyboard.md` `EDU-EP52-BOARD-R4`: ready-for-dev, 24 shots timed on `EDU-EP52-VOICE-R2` (durationFrames 1869; frames = round(s × 30) from `voice-measure.json`; cuts 3–5 frames before each line). Shot-local event, camera and cue frames in every block; TICK clock day 1 512 + 30n (stops at 1076), day 2 1779 + 30n.
- Cab items settled: CAM-FRONT-LEAN (B02-SH03, B05-SH01a), CAM-FRONT-CLOSE (B02-SH05), B04-SH04a thrust on the lean lens's seated start (target (+0.48, 1.06, −0.16)), WU push ends (r 0.69 / 0.67, hy 1053 / 1080, head-top row held), B02-SH01a bag business in frame, CAM-CUP on the lower cup. NON-LEAN moderated; front cup grip 0.80; straw 0.035 m. Side lenses: seated profile read specified.
- `film-brief.md` `EDU-EP52-BRIEF-R4` (VD52-13 row, NON-SIT note, NON-LEAN anchors, change log). `review-rows.json` `EDU-EP52-ROWS-R4` (start/end, flags removed, ten "changed" notes, B02-SH01a `seen` rewritten). `build.py` exit 0 → `out/review-pages/EDU-EP52-SHORT/index.html` (log `out/logs/ep52-build-r4.log`). Review page: pending.
- `delivery.md` "W5.1 changes against the approved board"; `task.md` W5.1 ticked; `docs/context-map-episodes.md` EP52 line.

**Evidence**
- Projection: scratch `proj.py`, `lean2.py` (session scratchpad, not kept) reproduce `ycam.ts` `camSpace`/`camToPicture` exactly; head anchors +0.04 m (LF-TAXI r4 head top measured y 70, projected 117 from the brief anchors). `scripts/shot-projection.py` not used: no off-centre principal point for `hy`. Every number marked `proj.` in the sheet is from these runs; no frame rendered.

**Anatomy-check record**
- None due: no frame was posed or rendered in this pass. Action lines for every posed shot are in the sheet (section-1 form, arms by the character's side; reaches checked: thrust 0.42 m = 0.82 × arm, toast 0.49 m = 0.94 ×). Boss records the anatomy and thumb checks on the plates.

**Open (not Film's to close here)**
1. Viewer check of the waist-up frame (user's own note) still not run.
2. LS-DRIVER-MIRROR and CK-WINDOW-180 are built with batch S5 (no Film look still).
3. VOICE-R2 by-ear checks (Editor/user): L16a/L17 cut, "ข้าวมันไก่", "ดีแคฟ", L07 level.
4. Lead on the street shots reaches the 520 px exception only at the end of the push (≈ 494 → 525 px).

**Proposed (not applied)**
- Tool: `scripts/shot-projection.py` could accept a ycam camera (`pivot/yaw/r/eye/pitch/f/hy`) so painted-camera sheets can run the required projection check without a scratch script (TL entry for the user's review).

## 2026-11-29 Boss — W5.2 shared batches S1–S4 (BOARD-R4), checkpoint

Stopped at the AI09 checkpoint (about 75 tool calls) after S4's CAM-SIDE part. Nothing committed. Code: `src/painted/kit/cast.ts` (S1), `src/painted/edu52/set-taxi.ts`, `cup52.tsx`, `look.tsx` (uncommitted, episode). Measuring tools (not in Git): `out/edu52/w52/tools/proj.ts` (projects lens anchors, straw tip and arm chains through `ycam`), `measure.py` (hair top, sclera row, ink rows down the face centre = nose/mouth/chin, straw tip on clean stills).

**S1 arm shade (kit, opt-in) — done.** New `FigPose.armShade {key, shade, contact?}` in `cast.ts` (unshaped capsule arm only; absent = the arm as before, so no pinned look changes). Each sleeve segment keeps its one fill and outline; inside the outline, inset 2.6 px, the half away from `key` steps in 12 opaque `hardFill` bands from the fill to `shade` (smoothstep), so lit and shade split along the arm's length; a two-step contact shadow on the torso under the upper arm is painted before the sleeve. No crease lines, no translucent washes. Seeds sit at `seed*1000 + 820..869`, apart from `part`/`line`, so nothing else on the figure moves. EP52 opts in with `NON_ARM_SHADE` (key picture upper right, shade `#c3c5cb`, contact `#a6a9b1`) in `paintNonSeated`. The old `paintArmVolume` overlay stays unused.
- Check: at 270 px the arms read round on LF-TAXI (`out/edu52/w52/s1-sheet.png`, r4 next to S1; crop `out/edu52/w52/s1-arms-crop.png`) and on the side lens (`LS-SIDE` in `out/edu52/w52/w52-final-sheet.png`). Elbow is one round curve (AN15). Kit tests pass (see Tests).

**S2 straw and cup grip — done.** `cup52.tsx`: straw through the lid centre, tip `STRAW52.above` 0.035 m over the lid top, `STRAW52.lean` 15° from the cup axis toward `Cup52.toward` (default the NON-SIT hip; `nonRig` passes its blended hip); `strawTip52()` gives the tip for checks. `NON_SIT` defaults are now the R4 front grip (0.21, 0.80, −0.26), belly (0.13, 0.78, −0.45), pole (0.25, −1, 0.08); LF-TAXI uses the defaults (the T1–T3 thumbnails draw them too).
- Straw tip measured (clean stills, caption band 1090–1344): CAM-FRONT-WU 1477 (start), 1551 (short end), 1603 (long end); CAM-FRONT-LEAN 1467 (start), 1476 (end). All below 1344: pass.
- `caption-zone.py --band 1090:1344`: LF-TAXI mean 0.721 / p95 0.941, LS-LEAN-START 0.697 / 0.941, LS-LEAN-END 0.685 / 0.941, all `pass: false` (the white shirt under the band, as Film's r3 note: 0.724). The outline caption reads on the sheets.
- Not in S2's acceptance, reported: CAM-FRONT-CLOSE straw tip 1453 / 1444 (pass), CAM-CUP 1175 / 1230 (inside the band; the cup is the insert's subject).

**S3 cab lens set and NON-LEAN — done, with a recorded deviation.** `set-taxi.ts`: `CabLens`, `lensAt(lens, t)` (eased in-out), `CAM_FRONT_WU_PUSH` + `camFrontWu(t, 'short'|'long')`, `CAM_FRONT_LEAN`, `CAM_FRONT_CLOSE`, `CAM_CUP`, `NON_LEAN`; `nonRig({lean})` blends hip, torso pitch, both hand targets and the elbow poles in one value. The card stays upright and is moved to where the pitched torso puts the shoulders; the roll toward the driver is the kit's picture-plane `lean` (screen left). Lean elbow poles: rPole (−1, −0.4, 0.05), lPole (−1, −0.3, −0.4) (the SIT poles lie along the arm once the shoulders come over the hands; the IK flipped the elbows out to x 795 / 1053).
- **Deviation (measured frames win):** hy +150 on CAM-FRONT-LEAN (935 → 1085) and CAM-FRONT-CLOSE (900 → 1050, end 860 → 1010). At the board's hy the kit card's head stood about 195 px above the table (LS-LEAN-START head top 68 against 265; the 3D cup and hands matched the table), and the straw tip sat in the caption band (1317 / 1326). Lens projection of the board's LEAN anchors (+0.04 m) through these lenses at the board's hy reproduces the table within about 10 px, so the lens values are wired as written.
- Measured against the table (hair top / eye / mouth / chin; measured − table): LEAN start 220 (−45) / 620 (−51) / 823 (−56) / 1019 (−6); LEAN end 123 (−63) / 586 (+12) / 829 (−23) / 1058 (−3); CLOSE end 25 (+21) / 496 (+35) / 744 (−38) / 976 (−36); WU start 70 (0) / – / 820 / 1011 (−4 against ≈1015); WU long end hair top 87 (held within 17 px). Chin and the CLOSE set pass 40 px; LEAN head top and the start eye and mouth miss by 45–63 px because the card's head is taller than Film's anchor model (raising hy further puts the LEAN-end chin past 1060). **Film to accept or re-set.**
- No thigh or knee in any front frame (sheet). **Open:** CAM-FRONT-WU long-end chin measured at y 1086 (> 1060, face rule); the short end is 1055.
- Stills: `out/edu52/looks/w52-final/` (LF-TAXI, LS-WU-SHORT-END, LS-WU-LONG-END, LS-LEAN-START/END, LS-CLOSE-START/END, LS-CUP-START/END), clean in `w52-final-clean/`; sheet (viewed) `out/edu52/w52/w52-final-sheet.png`.

**S4 seated read on the side lenses — partial.** `paintNonLegsProfile` (one polygon per leg: thigh top on the cushion → round knee → shin → knee pit → thigh underside, filled and inked once; lit thigh-top band; cast shadow on the cushion; the cushion front face under the knee; shoes flat with floor shadows; RIGHT leg near, last), `CAM_SIDE`, `CAM_SIDE_LEAN`, `nonRig({side, lThigh})`, `NonLook.knees`, profile view forced on side rigs (`view: 'right'`).
- LS-SIDE (B02-SH02 local 0, CAM-SIDE): reads as seated at 270 px (thighs level, knees, shins down, shoes on the floor). AN15 knee 2x crop **not yet done**.
- **Open, LS-SIDE-LEAN (CAM-SIDE-LEAN, NON-LEAN): broken.** The torso skews down-left below the thighs and the head sits about (380, 90) against the table's head top (549, 421). Unaffected by forcing `view: 'right'`, so the next step is to inspect the kit's profile `lean` tilt with `seated` on this +8° lens (try the lean as a card translation, as on the front lenses, instead of the tilt).
- **Open, LS-SIDE far arm (AN03):** the LEFT palm on the thigh shows with no forearm between the torso edge and the hand.

**S5 mirror and window box — not started.** `mirror.ts` (SP52-5, four eye states) and `paintCountdown` in the rear-glass clip (SP52-2, CK-WINDOW-180).

**Tests.** `npx tsc --noEmit`: no errors in `src/` (13 old errors in `tests/`, `out/logs/ep52-w52-tsc.log`). `npm test`: 488 pass, 4 fail (`loudness`, `new-shot`, `render-inputs`, `segments`: `fs.globSync is not a function`, the Node version here; not touched by this pass), log `out/logs/ep52-w52-test.log`.

**Anatomy-check record**
- `anatomy check: LF-TAXI (B01-SH01 local 0, CAM-FRONT-WU, S1/S2) NON: reads as a pale man, waist-up, holding an iced coffee low in front of his stomach in his right hand, left palm flat on his belly; R arm: shoulder → elbow (down by the ribs) → forearm forward behind the cup → hand gripping the cup's middle; L arm: shoulder → elbow (down at the side) → forearm across → palm on the belly; legs out of frame; weight on the seat (implied); AN01–AN03, AN05–AN15 ok; AN04 ok (IK bones 0.260 / 0.260 m, 1.00 ×); sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-WU-SHORT-END / LS-WU-LONG-END (CAM-FRONT-WU push ends) NON: same read as LF-TAXI, framing pushed in from the bottom; AN01–AN15 ok; AN04 1.00 ×; sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-LEAN-START / LS-LEAN-END (CAM-FRONT-LEAN) NON: start as LF-TAXI; end reads as leaning toward the lens (head larger, tilted a little screen left), right hand on the cup, left palm on the belly; R arm: shoulder → elbow (back and down, behind the torso line) → forearm forward → grip; L arm: shoulder → elbow (back, foreshortened) → forearm down → palm on the belly; AN01–AN15 ok; AN04 1.00 ×; sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-CLOSE-START / LS-CLOSE-END (CAM-FRONT-CLOSE) NON: leaning close, hair cropped at the top by design, cup and belly hand at the bottom; AN01–AN15 ok; sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-CUP-START / LS-CUP-END (CAM-CUP) NON: torso and hands only: right hand gripping the cup, left palm on the belly beside it; AN01–AN15 ok (AN11 not applicable, head out of frame); sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-SIDE (B02-SH02 local 0, CAM-SIDE) NON: reads as a man sitting in profile facing right, cup raised in his right hand, left hand on his thigh; R arm: shoulder → elbow (hardly bent) → hand on the cup; L arm: not traceable, palm on the thigh only; R/L leg: hip → knee (forward, level) → foot flat on the floor; weight on the seat; AN03 open: far-arm forearm missing between the torso and the hand on the thigh; AN15 open: knee 2x crop not yet done; others ok; sheet out/edu52/w52/w52-final-sheet.png`
- `anatomy check: LS-SIDE-LEAN (B02-SH04 local 0, CAM-SIDE-LEAN) NON: does not read: torso skewed down-left under the thighs; AN03, AN09, AN11 open (S4 open item above); sheet out/edu52/w52/w52-final-sheet.png`
- `thumb check: NON RIGHT hand, grip, shows back, fingers screen right (front lenses): thumb on the far side of the cup, hidden; consistent; NON LEFT hand, stop (flat), shows back, fingers screen left: thumb not readable at 1x (UT14, open from look r3)`. `arm check: NON R/L: attached ok on the front lenses (ratio 1.00 × bone)`.

**Next (fresh invocation)**
1. S4: fix LS-SIDE-LEAN (lean on the side lens), the LS-SIDE far arm, and the AN15 knee 2x crop on both side stills.
2. S5: `mirror.ts` (LS-DRIVER-MIRROR, four eye states) and `paintCountdown` in the rear-glass clip (CK-WINDOW-180).
3. Film decisions: the S3 hy deviation and its numbers above; WU long-end chin 1086; CAM-CUP straw in the band.
4. Archived (`store.py archive --project EDU --kind looks`): `out/edu52/w52/` (9 files: sheets, crops, tools), `looks/w52-final/` (11), `looks/w52-final-clean/` (7). Earlier working rounds (`w52-s1` … `w52-s4b`) not archived.

## 2026-11-29 Boss — W5.2 shared batch S5 (BOARD-R4): mirror and window box

Scope: S5 only (S4, the side-lens seated legs and the CAM-SIDE-LEAN lean, waits on a user decision and was not touched). Nothing committed. Code: new `src/painted/edu52/mirror.ts`; `set-taxi.ts` (`clipPoly` exported, `CabLook.countdown`), `countdown.ts` (digit spacing, `countdownAt`), `look.tsx` (stills; `TaxiLook.non` may be null for plates). Context map: EP52 entry in `docs/context-map-episodes.md`.

**LS-DRIVER-MIRROR (SP52-5) — done.** `paintMirrorShot(p, cam, {face, frame, swing, t})`: roof lining, the windscreen (Oₜ x 1.86 → 1.42, y 1.03 → 1.58) with SET-STREET painted from Oₛ through the same camera (`paintStreetSet`, taxi and box off) plus a tinted sun strip and sheen, the charcoal dash, stalk, housing and rim, then the glass clipped by `clipPoly`: the cab behind the driver (lining shade, the bright rear glass at the left), the `man-crop` head through `paintHeadFront` (K = glass height / 0.62: brows under the top edge, nose bridge at the bottom), grey temples, a `#2a2622` wash for the value step under the windscreen, one sheen streak; then the phuang malai (jasmine loop, rose knot, marigold tassel, green ribbon) swinging ± `swing`° on a 60-frame period, phase 0 at global 0 (pure function of the frame).
- Lenses: `CAM_MIRROR['B02-SH05a' | 'B03-SH03a' | 'B05-SH02a']` and `camMirror(shot, t)` with the board's values.
- Eye states: `MIRROR_EYES` road / us / browUp / seat on the kit `DEADPAN`; `mirrorFace(a, b, u)` blends gaze and lids for the slides (the `quirk` brow snaps at u 0.5). The kit moves the iris only 0.08 / 0.04 head units per unit of `look`, so the gaze values run past 1 (road (1.1, 0.8), seat (−1.2, 1.2) with squint 1.5).
- **Deviations (recorded):** (1) the reflection is authored in screen space, not painted into an offscreen canvas and flipped: the face drawing is symmetric, so the flip only changes the gaze side, which the eye states give directly. (2) The glass faces the B02-SH05a start lens (one fixed mirror for all three shots), so its quad is a level rounded rectangle instead of the skewed quad a plane at x 1.40 gives.
- Measured (projection, glass ≈ 0.28 × 0.08 m): B02-SH05a start centre (540, 605) 700 × 190 px, end (540, 564) 772 × 205; B03-SH03a (540, 586) 737 × 197 → (540, 540) 804 × 214; B05-SH02a (540, 564) 768 × 205 → (540, 527) 828 × 218. Board: ≈ 770 × 220 at (540, 640): size matches, the centre sits 35–113 px higher. Garland from the hook ≈ y 670–730 to the tassel ≈ y 1105–1119 (board 860–1080): it hangs from the housing, so it starts higher; the tassel tip touches the caption band top (1090), the caption itself is clear on the sheet. Eye band (brow top to lower lid) ≈ 104 px (board ≈ 110).
- `caption-zone.py --band 1090:1344` (clean stills): ROAD / US / BROW / SEAT mean 0.61, p95 0.90, `pass: false` (the bright windscreen street behind the caption; the brief keeps the window one value step above the cab). The outline caption reads on the sheet. **Film / Editor to accept or ask for a darker street under the band.**
- Check (sheet viewed, 270 px): the mirror reads as a rear-view mirror inside a car (windscreen, junction, dash, garland); the four eye states are told apart (road right-down, at us, one brow up, down-left at the seat with the lids lowered).

**CK-WINDOW-180 (SP52-2) — done for the box; the frame with Non waits on S4.** `paintCabBack(p, c, {countdown})`: `paintCountdown` inside the kerb-side glass clip after the street and before the sheen, from Oₛ through the same camera (`{...c, x: c.x − 2.95}`); absent = no box, so every earlier still paints as before. `countdownAt(frame, day)` gives the board clock (day 1 flip 482, day 2 1749, one less per 30 frames).
- Hardened in `countdown.ts` (Film's LS-COUNTDOWN asset): digit cells 0.26 / gap 0.05 → 0.24 / 0.09, strokes 0.07 → 0.06 m, bloom 1.9× → 1.6×. At the old spacing a `1` stood 0.011 m from the next digit and `180` read as one red block through the window (s5-r3). LS-COUNTDOWN-180 / -147 re-rendered (`out/edu52/looks/s5-r4/`): same box, digits spaced, read at 270 px.
- Measured (CAM-SIDE-LEAN, local 9): box quad x 84–432, y 555–762; digits 129 px tall (≥ 100: pass); kerb-side glass x −74 … 602 at the box rows, so the C pillar is out of frame and the B pillar at x 600 is 168 px clear (≥ 15: pass). `180` and `179` read at 270 px on the plates (local 9, local 57). Box → back of Non's head: **not measurable**: on CK-WINDOW-180 Non's head covers the box because the CAM-SIDE-LEAN lean is still broken (S4). The board's box quad was x 165–357; the 1.4 m box projects wider (84–432), so the 100 px gap to the head in the table will not hold at the R4 head position: re-measure after S4.
- `caption-zone.py` CK-WINDOW-PLATE-9 (clean): mean 0.46, p95 0.60, `pass: false` (cab floor and seat under the band).

**Stills and sheets.** `out/edu52/looks/s5-r3/` (CK-WINDOW-180, CK-WINDOW-PLATE-0/9/57 before the digit fix, LS-DRIVER-MIRROR-ROAD/US/BROW/SEAT final), `s5-r3-clean/`, `s5-r4/` (CK-WINDOW-* and LS-COUNTDOWN-180/147 after the digit fix). Sheets viewed: `out/edu52/w52/s5/s5-sheet.png` (mirror final + window r3), `s5-r4-sheet.png` (window final + LS-COUNTDOWN), crops `s5-r2-mirror-crops.png`, `s5-r4-window-crops.png`. Projection tools `out/edu52/w52/s5/proj5.ts`, `proj-mirror.ts` (`npx tsx`). Archived to the store `projects/edu/EDU/looks/` (`store.py archive`: s5 26 files).

**Tests.** `npx tsc --noEmit`: no errors in `src/` (the 13 old errors in `tests/`, `out/logs/ep52-s5-tsc.log`). `npm test`: 488 pass, 4 fail (the same `fs.globSync` Node-version failures as S1–S4), `out/logs/ep52-s5-test.log`. `scripts/context-map.py`: no dead paths, 0 uncovered.

**Anatomy-check record**
- `anatomy check: LS-DRIVER-MIRROR-ROAD / -US / -BROW / -SEAT (B02-SH05a local 0 and 24, B03-SH03a local 40, B05-SH02a local 20; CAM-MIRROR) DRIVER: reads as a man's eyes and brows in a rear-view mirror, looking right and down (road) / straight at the viewer / at the viewer with one brow raised / down and to the left (the back seat); head crop only (brows to nose bridge), no arm or leg chain in frame; AN11 ok (eyes on each state's target); AN01–AN10, AN13–AN15 not applicable (no limbs); AN12 not checked (stills only: the slides are the shot builds); sheet out/edu52/w52/s5/s5-sheet.png`
- `anatomy check: CK-WINDOW-180 (B02-SH04 local 9, CAM-SIDE-LEAN) NON: does not read, as LS-SIDE-LEAN: torso skewed down-left under the thighs, head over the box; AN03, AN09, AN11 open (S4, waiting on the user); sheet out/edu52/w52/s5/s5-r4-sheet.png`
- No hand posed in S5 (the mirror shows no hands; CK-WINDOW-180's hands are the S4 rig): no new thumb check.

**Open**
1. S4 (user decision): CAM-SIDE-LEAN lean; then re-render CK-WINDOW-180 with Non and measure box → back of head and Non's mouth x ≤ 960.
2. Film: accept the mirror centre 35–113 px above the board, the garland start, the screen-space reflection, and the caption band over the bright windscreen (mean 0.61).
3. Film: the countdown digit spacing change in LS-COUNTDOWN (look asset hardened for legibility).

## 2026-11-29 Coordinator — anatomy check of the side-lens stills (user: "ตัวกับขา ไม่สัมพันธ์กัน")

Sheet `out/edu52/w52/side-check.jpg` (stills `out/edu52/looks/w52-final/`).
- `anatomy check: LS-SIDE NON: reads as a torso cut-out standing behind two horizontal navy bars; R arm shoulder → elbow down-forward → hand on cup; L arm shoulder → forearm disappears → hand lies on the thigh; legs start with a square cut end, no pelvis joins them to the torso. AN03 open: thighs not in the pelvis, left forearm missing. AN09 open: weight does not read on the seat.`
- `anatomy check: LS-SIDE-LEAN NON: reads as a torso falling backwards off two bars; hip block sits down-left of the thighs. AN03, AN09, AN11 open.`
- Verdict: fail. These renders predate the user's waist-up decision for the side shots; they are not to be used.

## 2026-11-29 Film — redesign pass: waist-up side lenses, S3/S5 rulings (BOARD-R5 / BRIEF-R5 / ROWS-R5)

**Done**
- `storyboard.md` `EDU-EP52-BOARD-R5`: "Side lens set (waist-up; R5)" replaces the R4 seated-legs section (old anchor kept). New `CAM-SIDE-WU` (B02-SH02, B03-SH01, B04-SH03 pivot variant) and `CAM-SIDE-LEAN-WU` (B02-SH04, B05-SH02: a pan reveal from the box to Non about a fixed camera). Leg-dependent actions recast. Boss checks SB01–SB07 (the user's anatomy note). S4 dropped, S6 added. S3 rulings D52-R5-02–04 and S5 rulings D52-R5-05–08. `BED-cab` under B04-SH04 and B05-SH02a (fades at local 18–24, 6 silent frames). Timing, ranges, captions and cue IDs unchanged.
- `film-brief.md` `EDU-EP52-BRIEF-R5` (VD52-14; VD52-05 and SP52-2 moved to the pan; silence policy). `review-rows.json` `EDU-EP52-ROWS-R5` (6 rows changed, Q2 detail, new Q3). `build.py` exit 0 → `out/review-pages/EDU-EP52-SHORT/index.html` (log `out/logs/ep52-build-r5.log`). Review page: pending. `delivery.md` "Side shots and shoulders" line added.

**Evidence**
- Rulings: viewed `out/edu52/w52/w52-final-sheet.png`, `out/edu52/w52/s5/s5-sheet.png`, `s5-r4-sheet.png`, plus Film's row-line crops of `w52-final(-clean)/LS-WU-LONG-END`, `LS-LEAN-START/END`, `LS-CLOSE-END`, `LS-CUP-START/END` (session scratchpad, not kept). Measured by eye: WU jaw ≈ 820 (frame 0) / ≈ 882 (long end); CUP straw tip ≈ 260 / 230. `measure.py` mis-reads: on the WU frames its "chin" is the neck base, and its CUP "straw" is the trouser waistband.
- Side calibration: LS-SIDE (`out/edu52/looks/w52-final/LS-SIDE.png`) gridded at 0.5×. Profile head 0.40 m deep and 0.43 m from hair top to jaw; thigh-top row 0.73; shirt hem ≈ 0.57. The lens numbers come from scratch `sidewu.py`, `pan.py` (the `proj.py` ycam formula); all are projected, no frame rendered on R5 values. Feasibility search `side_box.py`, `front_box.py`: no lens holds a ≥ 100 px-digit box beside his head at waist-up scale, so the two-plane frame was retired.

**Anatomy-check record**
- None due: no frame was posed or rendered in this pass. Action lines rewritten in the five side blocks (LEFT arm traceable or out of frame). Boss records the anatomy and thumb checks per SB07.

**Open**
1. User verdicts (row Q3 and the changed rows): side waist-up framing; the pan reveal on B02-SH04 / B05-SH02.
2. Boss S6: `lensAt` pan-about-camera mode (proposed, untested); the side anchors are calibrated on R4's LS-SIDE card and must be re-measured once `NonLook.legs: false` and the lean translation are in.
3. Editor: caption over the bright windscreen in the mirror shots, checked on the draft cut (D52-R5-05).

## 2026-11-29 Boss — W5.2 shoulder join (user decision) and shared batch S6 (BOARD-R5 side lens set)

Nothing committed. Code: `src/painted/kit/cast.ts` (kit, opt-in), `src/painted/edu52/set-taxi.ts`, `look.tsx`. Tools (not in Git): `out/edu52/w52/s6/tools/sweep.ts` (SB01 frame bottom and SB06 camera drift, every 2 frames, `npx tsx`), `face.py` (unreliable: beige wall and cup hand match the skin test; face rows below are read from the sheet at 4x).

**Shoulder join (user, 2026-11-29) — done.** `FigPose.armShade.join` (kit, opt-in; only EP52 sets it through `NON_ARM_SHADE`): the upper arm starts lower so its round cap is flush with the shirt's shoulder line; one opaque patch in the sleeve colour (hull of the cap, the shoulder line toward the neck, or toward the back in profile, and the armpit) covers the cap's inner arc and the arm's inner edge down to the armpit; one ink line runs from the shoulder line over the cap and down the outside of the arm; the form shade fades in along the upper arm (none at the shoulder, full from 0.55). The grey contact pad (`armShade.contact`) is removed. No crease lines, no translucent washes. 2x crop: `out/edu52/w52/s6/s6-r3-crops.png` (LF-TAXI shoulders and two profile shoulders): sleeves read as growing out of the shirt; a thin inner line starts at the armpit by design.

**S6 side lens set — wired.**
- `set-taxi.ts`: `PanLens` / `panLensAt` (pan about a fixed camera: pivot = cam + r (sin yaw, −cos yaw), keys eased in-out or ease-in), `SIDE_LENS` per shot and `camSide(shot, local)`: B02-SH02 (f 2050 → 2150), B03-SH01 (pan 0 → 5.8° local 0–12, then f 2050 → 6000 ease-in local 12–44; **interpretation**: the board's Camera line says pan "then" zoom over 0–44 without a split, so the pan rides the hand climb), B04-SH03 variant (pivot x −0.10, held to 104, f → 2250 by 170), B02-SH04 and B05-SH02 (BOX key, pan, NON key; B05-SH02 zoom f 2300 → 2450 local 40–92). R4 `CAM_SIDE`, `CAM_SIDE_LEAN` removed.
- `nonRig({side})`: NON-LEAN = the card translated by `NON_LEAN_SIDE` (0.33, −0.03, 0.10), upright, no pitch and no kit tilt (SB02). New `lHang` (LEFT hand low at the far side, below the frame), `lPole`. **Fix:** the side IK shoulders now start at `SIDE_SHOULDER_X` −0.15 m behind the hip point (the board's calibrated shoulder x): with the old x 0 the painted upper arm ran from the card's shoulder to an elbow solved 0.15 m further forward, so the arm was too long (AN04; s6-r1/r3 sheets).
- Far arm (SB03): new kit field `Arm.overFore` (profile far arm, opt-in): the forearm is painted again over the torso where it passes in front of the chest's front line, so it runs from the torso edge to the wrist; the side belly hand is turned 24° toward the lens so it reads as a hand, not a column of fingertips. On the lean shots (NON key camera behind his shoulder line) the LEFT arm is out of frame (`lHang`): a bent far arm showed its elbow past his back on the profile card (s6-r3/r4).
- `NonLook.legs: false` on every side still. Stills renamed `<shot>-L<local>`; `LS-SIDE`, `LS-SIDE-LEAN`, `CK-WINDOW-180`, `CK-WINDOW-PLATE-57` retired; `CK-WINDOW-PLATE-0/-9` now on the BOX key.

**Checks (SB01–SB07).** Stills `out/edu52/looks/s6-final/` (LF-TAXI, B02-SH02-L0/L46, B04-SH03-L64/L150, B02-SH04-L9/L40, B03-SH01-L22/L44, CK-WINDOW-PLATE-9); sheet viewed `out/edu52/w52/s6/s6-final-sheet.png`; working sheets `s6-r1`…`s6-r4`.
- SB01 (sweep `out/edu52/w52/s6/sweep.txt`, thigh-top row 0.73 over x −0.10…0.45 and hem 0.57 over x −0.25…0.10, both thigh z): B02-SH02 1924 (out, 4 px margin), B04-SH03 1924 (out), B03-SH01 1916 at x 1079 local 12 (the far knee corner, 4 px in), B02-SH04 / B05-SH02 1905 at x 1070 mid-pan (the far knee the board expects behind the cup). No legs are painted (`legs: false`), so nothing shows there: on every still the frame bottom shows shirt, arms, cup and cab only, no hem, belt, hip or thigh. Pass in picture; the projected rows are reported.
- SB02: lean as a card translation, torso upright (B02-SH04-L40). Pass.
- SB03: LEFT arm out of frame (B02-SH02-L0, B04-SH03-L64, B02-SH04-L9/L40) or forearm from the torso's front edge to the hand (L46, L150, B03-SH01). Pass at 270 px; the forearm piece is the far-sleeve grey and short (the wrist sits near the chest line).
- SB04 (read at 4x from the sheet): jaw ≈ 1000–1020 on every Non still (≤ 1060 pass); nose tip x ≈ 928 (B02-SH02), 812 (B04-SH03-L64), 940 (B02-SH04-L40), so the mouth is ≤ 960 (pass). **Hair top is cropped on every side still** (board: 184 on B02-SH02 start, 52 on the B04-SH03 end, 40 on the NON key): the card's head is larger in frame than the anchor model (hair top to jaw > 1000 px against the table's 866). **Film to accept or re-set:** a smaller f brings the thigh rows into frame (f 1750 puts the thigh row near y 1910), so the waist-up rule and a full head do not both hold on this lens at this card size.
- SB05 (B02-SH04-L9, CK-WINDOW-PLATE-9): `180` inside the glass, digits clear of the pillar on the left (≈ 40 px at 1x by eye) and above the belt line; reads at 270 px. Pass (by eye, not pixel-measured).
- SB06: camera drift 0.0000 m on all five side shots (sweep). Pass.
- SB07: records below.

**Anatomy-check record**
- `anatomy check: LF-TAXI (B01-SH01 local 0, CAM-FRONT-WU) NON: reads as a pale man, waist-up, cup low in his right hand, left palm flat on his belly; sleeves grow out of the shirt's shoulders; R arm: shoulder → elbow (down by the ribs) → forearm forward → grip on the cup; L arm: shoulder → elbow (down at the side) → forearm across → palm on the belly; legs out of frame; AN01–AN15 ok; sheet out/edu52/w52/s6/s6-final-sheet.png, crop out/edu52/w52/s6/s6-r3-crops.png`
- `anatomy check: B02-SH02-L0 (CAM-SIDE-WU) NON: reads as a man in profile facing right, cup low in his right hand; R arm: shoulder → elbow (down, at the waist, behind the shoulder–wrist line) → forearm forward → grip on the cup; L arm out of frame; no pelvis or thigh; AN01–AN15 ok; AN11 ok (looks ahead); sheet out/edu52/w52/s6/s6-final-sheet.png`
- `anatomy check: B02-SH02-L46 NON: reads as a pale man frozen, cup low, left hand on his belly; R arm as L0; L arm: hidden behind the torso → forearm from the chest's front edge → hand on the belly; AN01–AN15 ok; sheet as above`
- `anatomy check: B04-SH03-L64 NON: reads as a smug man raising the DECAF cup to cheek height ahead of his face; R arm: shoulder → elbow (down and forward) → forearm up → grip; L arm out of frame; AN01–AN15 ok; AN11: looks ahead (the wink is the shot build); sheet as above`
- `anatomy check: B04-SH03-L150 NON: reads as a man with the cup low and his left hand resting on his belly, soft smile; arms as L46; AN01–AN15 ok; AN11 open: chin-down 15° not built in the still (shot build); sheet as above`
- `anatomy check: B02-SH04-L9 (BOX key): Non out of frame (none in picture); sheet as above`
- `anatomy check: B02-SH04-L40 (NON key) NON: reads as a pale man leaning in profile, upright torso, cup low at the frame's bottom-right corner; R arm: shoulder → elbow (down) → forearm to the cup at the frame bottom; L arm out of frame; AN01–AN15 ok; AN09 ok (upright over the translated hip); sheet as above`
- `anatomy check: B03-SH01-L22 / -L44 NON: reads as a pale man pressing his stomach with his left hand, cup low in his right; L arm: forearm from the chest's front edge → hand on the stomach; L44 is the zoom end on the hand (dissolve frame), the near shoulder and upper arm large at the left; AN01–AN15 ok; sheet as above`
- `thumb check: NON RIGHT hand, grip on the cup, shows back, fingers screen left (side lenses): thumb hidden behind the cup, consistent; NON LEFT hand (far side, stop, turned 24° toward the lens), shows back, fingers down and screen right: thumb on the counter-clockwise side, hidden behind the fingers at 1x (UT14 open as on the front lenses)`. `arm check: NON R: attached ok (IK from the card's shoulder, bones 0.26 / 0.26 m); NON L: attached ok via overFore or out of frame`.

**Tests.** `npx tsc --noEmit`: no errors in `src/` (`out/logs/ep52-s6-tsc.log`). `npm test`: 488 pass, 4 fail (`loudness`, `new-shot`, `render-inputs`, `segments`: `fs.globSync`, the Node version here; pre-existing), `out/logs/ep52-s6-test.log`.

**Open**
1. Film: side head crop (SB04 hair top) and the projected-vs-measured face rows above; the B03-SH01 pan/zoom split.
2. Shot builds (not S6): B02-SH02 face drain and clench timing, B04-SH03 wink and chin-down, sips with `FaceState.bite` (AN16), the B05-SH02 stills (same lens keys as B02-SH04; covered by the sweep only, no still rendered).
3. Not archived to the store yet: `out/edu52/looks/s6-*`, `out/edu52/w52/s6/`.
4. `docs/context-map-episodes.md` not touched (no new file); kit README line for `armShade.join` / `Arm.overFore` not written (kit intake at delivery).

## 2026-11-29 Film — re-stage on the front lenses, no side view (BOARD-R6 / BRIEF-R6 / ROWS-R6)

Nothing committed; no `src/` edit; no render. User decision (delivery record "Side view dropped", "ใช้มุมหน้าแทน"): B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02 re-staged on lenses that measured front stills prove. Rulings D52-R6-01–05 in the storyboard front lens table.

- **Lenses:** B02-SH02 `CAM_CUP` (insert; LS-CUP-START/END); B02-SH04 / B05-SH02 BOX insert (`BOX_KEY`, CK-WINDOW-PLATE-9) with an in-shot cut at local 27 / 20 to `CAM_FRONT_LEAN` end values (LS-LEAN-END; B05-SH02 zoom f 1800 → 1950); B03-SH01 `CAM_FRONT_WU` with a `panLensAt` key pair about the fixed WU camera (0.718, 1.12, −0.090), f 1440 → 3456, yaw −68 → −60.9, hy 1014 → −222 (end frame = start sub-rectangle x 495–945, y 1111–1911); B04-SH03 `CAM_FRONT_LEAN` start values (LS-LEAN-START; zoom f 1800 → 1900 local 104–170).
- **Box projection:** no front lens sees SP-1 (52–54° off axis, half fields 16.7–20.6°). Measured on CK-WINDOW-PLATE-9 with a 100 px grid (`out/edu52/w52/s7/box-grid.png`): digits x 476–936, y 510–870; post x 280–400 (76 px clear); belt 930–960. Open (Boss): red patch left of the post x ≈ 240–300, y ≈ 700–810.
- **Belly hand on LF-TAXI** (`out/edu52/w52/s7/lftaxi-grid.png`): x 560–880, y 1470–1710, centre (720, 1590); waistband top ≈ 1840.
- **Sheet viewed:** `out/edu52/w52/s7/front-family.png` (LF-TAXI, LS-WU-LONG-END, LS-LEAN-START/END, LS-CLOSE-END/START, LS-CUP-START/END, CK-WINDOW-PLATE-9, B02-SH04-L9).
- **Neighbour fix (D52-R6-05):** B02-SH03, B04-SH04a and B02-SH05 Camera lines carried R4 hy; now the measured hy. B04-SH04a's thrust sticker projects at y ≈ 1147 (caption band) at hy 1085: Boss measures; proposed target (+0.48, 1.12, −0.16).

**Anatomy-check record (key poses reused from measured stills; the new motion frames are not rendered)**
- `anatomy check: B02-SH02 key (= LS-CUP-START/END) NON: reads as a shirt front with the cup gripped low in his right hand and his left palm flat on his belly; R arm: sleeve edge → elbow by the ribs (out of frame left) → forearm forward → grip on the cup; L arm: sleeve → forearm across → palm on the belly; no face, no legs; AN01–AN15 ok; AN13 open: the cup-lift frames (local 8, 16) are a new forearm angle, not rendered (Boss renders local 8 first); sheet out/edu52/w52/s7/front-family.png`
- `anatomy check: B02-SH04 local 27–58 / B05-SH02 local 20–92 (= LS-LEAN-END) NON: reads as a pale man leaning toward the lens, cup low in his right hand, left palm on his belly; R arm: shoulder → elbow down by the ribs → forearm forward → grip; L arm: shoulder → elbow down at the side → forearm across → palm on the belly; legs out of frame; AN01–AN15 ok; AN11: eyes to the driver (screen left) then the lens are eye states, not rendered; sheet as above`
- `anatomy check: B02-SH04 local 0–26 / B05-SH02 local 0–19 (= CK-WINDOW-PLATE-9): no figure in picture; sheet as above`
- `anatomy check: B03-SH01 (= LF-TAXI, then a sub-rectangle of it) NON: reads as a pale man waist-up, cup low in his right hand, left palm flat on his belly; arms as LS-LEAN-END; AN01–AN15 ok; the push end frame is the same drawing enlarged (no new pose); sheet as above`
- `anatomy check: B04-SH03 key (= LS-LEAN-START) NON: reads as a man chest-up from below, cup low in his right hand, left palm on his belly; arms as above; AN01–AN15 ok; AN13 open: the toast (cup +0.06 m, tipped) and the two pats are not rendered (Boss, shot build); sheet as above`
- `thumb check: NON RIGHT hand, grip on the cup, shows back, fingers screen right: thumb behind the cup on every front still, consistent; NON LEFT hand, flat palm on the belly, shows back, fingers screen left: thumb on the upper edge, consistent (LF-TAXI crop out/edu52/w52/s7/lftaxi-grid.png)`

**Open**
1. User verdicts on R6 (review page built at `out/review-pages/EDU-EP52-SHORT/`, not published): B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02.
2. Question for the user: does "no side view anywhere" include the street walk in profile (B02-SH01, B04-SH02, NON-WALK `view: 'right'`, far, full body, LF-STREET passed R2)? R6 leaves them unchanged.
3. Boss: archive `out/edu52/looks/s6-*` and `out/edu52/w52/s6/`; kit README `armShade.join`; may remove the unused side code (D52-R6-04).
4. Not archived: `out/edu52/w52/s7/` (Film's grid crops and sheet).

## 2026-11-29 Boss — W5.2 hard batch, 11 shots (BOARD-R6), draft grade

Nothing committed. Stopped at the AI09 checkpoint (about 78 tool calls) after one fix round; all 11 shots are built and render, the items below stay open. No video render (stills only, `scripts/stills.mjs`, one Chrome).

**Code.** New: `src/painted/edu52/shots52.ts` (shot table `SHOTS52` = BOARD-R6 ranges, `HARD52`/`EASY52`, `rangeOf`, clocks `seg`/`easeIO`/`easeOut`/`easeIn`/`keysV`/`mixV`/`mixP`/`talking`, `labelOn` (global ≥ 167), looks `NON_PALE0`/`NON_OK`, `GAZE` targets, builders `cabLook`, `lens`, `leanEnd`, `boxInsert(global, day)`, `mirrorLook`, `gutLook`), `shots-hard.ts` (`hardShots`; reusable `b01sh02Cup`, `b02sh03Lens`, `b02sh03Lean`, `b02sh04Pattern(l, global, day, cut, after)`, `b02sh05aMirror`, `b03Gut`, `THRUST`), `shots-easy.ts` (empty `easyShots` with the reuse map per easy shot in its header), `shots-index.tsx` (compositions `EDU52S-<shot>`, shot-local frames, chrome + label, no captions; easy shots show a placeholder). Extended (opt-in, absent = as before): `look.tsx` (`Look`/`TaxiLook`/`StreetLookDef` exported, `LookPicture`, `camOfLook`, `TaxiLook.slide/bag/lamp/handBag/wobble`, `StreetLookDef.door/inDoor`), `set-taxi.ts` (`CabLook.slide/bag/lamp`, `nonRig` `cupAxis`/`lGrip`/`lOver`, `NonLook.rise/nod/wink`, `BOX_KEY` exported, `camBox()`), `set-street.ts` (`WalkLook.lReach/lReachU/sink`, `TAXI_DOOR`, `doorOpening`, `paintDoorOpening`, `paintTaxiDoor`), `gut-board.ts` (`GutState.jolt/puff/splash`), `countdown.ts` (`CountdownState.lamp`), `cup52.tsx` (`Cup52.wobble`; DECAF sticker at 0.8 of the height, turned 18°).
- Render stills: `sh out/edu52/shots/render.sh <ver> <frames.txt>` (lines `SHOT local …`); measure straw / sticker rows and arm ratios: `npx tsx out/edu52/shots/measure.ts` (both not in Git).

**Film checks folded in.** (1) CK-WINDOW-PLATE-9 red patch: it is the countdown's lamp disc, hidden by the post but for a red sliver; the BOX insert now paints the lamp unlit (`lamp: false`), sliver gone (B02-SH04 L0/L9/L26, r2). The blank box shows dim `888` cells. (2) B04-SH04a sticker row: at the board's (0.48, 1.06, −0.16) the sticker's lower edge sat at y ≈ 1105 (r1); Film's (0.48, 1.12, −0.16) covered the mouth (r2/r3 check); taken (0.48, 1.10, −0.12): sticker rows 794 upward at the hold, mouth clear (r4).

**Deviations (value chosen; Film to accept or re-set).**
- B02-SH02: the board's Fallback taken. The 0.12 m lift rendered first at local 8 (`out/edu52/shots/r1/sh02-l8.png`): the hand and cup rose to the frame top with no forearm under them (AN03). Now two 0.03 m lifts (local 4–13, 16–22), sips carried by `B02-SH02-sips`. Hands keep normal skin (face off screen).
- B02-SH01a: cup lift to 0.835 m (board 0.84; at 0.84 the straw tip reached y 1336, in the band); LEFT hand path held ≤ 0.52 m from the shoulder (local 14 point (0.15, 0.64, −0.20); was 1.31 × bone); the seat bag stays off the whole shot (it lands below the frame; B02-SH03 on shows it); the head turn is gaze plus a 0.06-head nod sideways (the kit front head has no yaw).
- B02-SH01: the door is the board's handle position (hinge x −23.0, rear edge −23.95, z −1.96), painted as an inner face over the kit sedan; Non keeps the profile view through the duck, sinks 0.55 m toward the opening, is clipped to it from local 64 and gone from 84.
- B03-SH02: `colonLit: 1` (LF-GUT look); jolt is a 6 board-px hop (local 4–10), puff local 10–16, splash 16–32, lever 30 → −20 local 26–32, dispatcher `yank` from 28.
- B04-SH03: wink = the face repainted with `eyes: 'shut'` inside a clip round his RIGHT eye (screen left), local 66–72; toast tip 10° toward +z.
- B04-SH04a: thrust elbow pole (0.10, −1, 0.25), torso forward = lean blend 0.22.

**Measured (r2–r4).** Straw tip (`measure.ts`, every frame): B01-SH01 1383–1452, B02-SH01a 1349–1429, B02-SH03 1470–1494, B02-SH04 1476–1481, B04-SH03 1352–1491 (all below 1344); CAM-CUP shots 147–274 (insert, top of frame by design; D52-R5-04). DECAF rows: B04-SH03 1472–1690 (below the band), B04-SH04a hold top 794. Arm segments ≤ 1.006 × bone on every cab frame. `caption-zone.py --band 1090:1344` (one frame per shot; `out/edu52/shots/cz-r2.json`): all `pass: false` (white shirt / bright street / gut field under the band, as LF-TAXI 0.721): means 0.30 (B03-SH02) – 0.73 (B04-SH04a); the outline caption is Editor's to check on the draft.

**Sheets viewed.** `out/edu52/shots/qa-hard-r4.png` (20 frames, all 11 shots, final state), `r1/sheet-a.png` … `sheet-d.png` (first pass), `r2/sheet-r2a.png` (B02-SH01a 0–20, B02-SH04), `r3/check.png`, `r4/check.png` (B04-SH04a thrust, B02-SH01 door and duck at 270 px). Stills `out/edu52/shots/r2/` (105), `r3/` (8), `r4/` (8).

**Anatomy-check record**
- `anatomy check: B01-SH01 NON: reads as a pale man waist-up holding the cup low in his right hand, left palm on his belly, shoulders rising and eyes dropping to his belly by local 41; R arm: shoulder → elbow (down by the ribs) → forearm forward → grip; L arm: shoulder → elbow (down at the side) → forearm across → palm on the belly; legs out of frame; weight on the seat (implied); AN01–AN15 ok (AN04 1.00 ×); sheet out/edu52/shots/qa-hard-r4.png`
- `anatomy check: B01-SH02 / B02-SH02 NON: reads as a shirt front, the cup gripped low in his right hand, left palm on the belly; B02-SH02 two small lifts then the left palm pressing in (local 42); R arm: sleeve → forearm (foreshortened toward the lens) → grip; L arm: sleeve → forearm across → palm; no face; AN01–AN15 ok; AN13 ok on the 0.03 m lifts (the 0.12 m lift failed AN03 and was dropped, Fallback); sheets out/edu52/shots/qa-hard-r4.png, r1/sh02-l8.png`
- `anatomy check: B02-SH01 NON: reads as a man walking in profile to the taxi with the cup up in his right mitten and the bag at his left side, stopping, reaching his left mitten to the door, then sinking into the opening; R arm: shoulder → elbow (down) → mitten at the chest with the cup; L arm: shoulder → elbow (down) → mitten on the strap, then on the handle (local 50); R/L leg: hip → knee → foot on the footpath, alternating to local 45; AN01–AN12 ok at 180–270 px; AN10 not measured (no foot-slide sweep); AN11 open: the turn into the car is not drawn (profile kept while ducking); AN14 n/a; sheet out/edu52/shots/qa-hard-r4.png, r4/check.png`
- `anatomy check: B02-SH01a NON: reads as a man, healthy, slipping his bag strap off his left shoulder and swinging the bag across low and out of the bottom, then sitting back with the cup lifted a little, eyes toward someone off screen left while he talks; L arm: shoulder → elbow (down, out) → fist on the strap, crossing the chest over the torso (kit Arm.over) to bottom left, then hanging to the thigh out of frame; R arm as B01-SH01; AN01–AN15 ok (AN04 1.006 ×); AN07: the strap is a painted line from the fist, not a 3D strap; sheet out/edu52/shots/r2/sheet-r2a.png (r3 re-render of 0–20 not re-sheeted)`
- `anatomy check: B02-SH03 NON: reads as a pale man leaning in toward the lens, eyes screen left, talking; arms as LS-LEAN-START → LS-LEAN-END; AN01–AN15 ok; sheet out/edu52/shots/r1/sheet-b.png, qa-hard-r4.png`
- `anatomy check: B02-SH04 local 0–26: no figure (BOX insert); local 27–57 NON: reads as a pale man leaning in, mouth open, then eyes wide and the mouth wobbling shut, cup trembling; arms as LS-LEAN-END; AN01–AN15 ok; sheet out/edu52/shots/r2/sheet-r2a.png`
- `anatomy check: B02-SH05a DRIVER: reads as eyes in a rear-view mirror sliding from the road to the viewer and back; no limbs; AN11 ok; others n/a; sheet out/edu52/shots/r1/sheet-c.png`
- `anatomy check: B03-SH02 DISPATCHER: reads as a tiny man on a ledge hopping upright, puffing his whistle, then yanking the red lever down with both hands, leaning back, knees bent; both mittens on the one handle; AN04 ok by eye (board scale, not measured); AN01–AN12 ok at 180 px; sheet out/edu52/shots/r1/sheet-c.png`
- `anatomy check: B04-SH03 NON: reads as a smug healthy man, cup low with the DECAF sticker, toasting it up and tipping it screen left with a wink (local 69), then eyes down and two pats of his left palm on his belly; arms as LS-LEAN-START; AN01–AN15 ok; AN13 ok on the toast (cup +0.06 m, 10° tip); sheet out/edu52/shots/qa-hard-r4.png`
- `anatomy check: B04-SH04a NON: reads as a pale man thrusting the DECAF cup toward the lens beside and below his face, mouth a small o, left palm on the belly; R arm: shoulder → upper arm down and out (elbow past the left frame edge) → forearm back in → grip; L arm as LS-LEAN-START; AN01–AN12 ok; AN13 ok; AN03 note: the elbow is outside the frame, the visible sleeve parts are continuous; sheet out/edu52/shots/r4/check.png`
- `thumb check: NON RIGHT hand, grip on the cup, shows back, fingers screen right: thumb behind the cup on every cab still, consistent; NON LEFT hand, flat palm on the belly, shows back, fingers screen left: thumb on the upper edge, consistent; NON LEFT hand, fist on the strap (B02-SH01a 0–14), shows back: thumb wrapped, not readable at 270 px (UT14 as before)`. `arm check: NON R/L: attached ok on every cab frame (max 1.006 × bone, measure.ts)`.

**Open items (shot — what differs — value chosen)**
1. B04-SH03 — at the toast the RIGHT hand's fingers still cover the sticker's `D` (`ECAF` at 270 px, L69) after the 18° turn; next: turn the other way (+18°) or move the grip lower. B04-SH04a reads `DFCAF`-like at 270 px from the curve.
2. B02-SH01 — the board's door (handle x −23.95) sits about 1 m forward of the kit sedan's own rear door, so the car shows an extra door seam; Non turning into the car is not drawn (profile kept); the left mitten's handle reach is a screen-space two-bone solve. Film: accept or move the door / stop point.
3. B02-SH01a — the carried bag is a flat dark slab 0.36 × 0.26 m (reads as a bag with its strap at 270 px, no form shade); the r3 re-render (reach fix) was rendered but not sheeted.
4. B01-SH02 — the squeeze (fingers 2 mm, wall dent 1 mm) and the ice shift are not built; the straw wobble ±3° (local 17–27) is. B02-SH02 clutch press is small at 270 px (0.015 m).
5. Not done this pass: full every-2-frame motion sheets per shot (key frames and the motion spans of B02-SH01a, B04-SH03, B04-SH04a only); AN15 2x elbow crops; seek parity / draft cut (Editor's timeline; no `src/videos/edu-ep52/index.ts` yet); store archive of `out/edu52/shots/` and of `out/edu52/looks/s6-*`, `out/edu52/w52/s6/` (D52-R6-04); kit README `armShade.join`; removal of the unused side code (D52-R6-04, left in place).

**Tests.** `npx tsc --noEmit`: no errors in `src/` (`out/logs/ep52-hard-tsc.log`). `npm test`: 488 pass, 4 fail (`loudness`, `new-shot`, `render-inputs`, `segments`: `fs.globSync`, the Node version; pre-existing), `out/logs/ep52-hard-test.log`. `scripts/context-map.py`: 0 uncovered (EP52 entry updated).

## 2026-11-29 Boss apply — W5.2 easy batch, 13 shots (BOARD-R6), draft grade

All 13 in `src/painted/edu52/shots-easy.ts` (`easyShots`). Stills only, nothing committed. Shared files extended, opt-in: `look.tsx` (`Look.dissolve` through `BrushCanvas` `layer`, `TaxiLook.bead`, `drain`, DECAF word over the gut tag), `gut-board.ts` (`ripple`, `yawn`, `sleepy`, larger `DECAF_TAG` card), `set-street.ts` (`WalkLook.rRaise`/`rRaiseU`/`decaf`). Hard shots re-rendered (`out/edu52/shots/hardcheck/`): B02-SH01 L62/L72 and B04-SH04a L50 match r4 (PSNR >= 74 dB), B04-SH03 L69 matches r2 (81 dB); B02-SH05a and B03-SH02 have no same-frame reference (viewed, no fault seen).

**Fixed during the pass.** A dissolve built as two `BrushCanvas` layers left B03-SH01 L92 blank in batch stills (one shared WebGL canvas per page); it now uses the canvas's own `layer`.

**Deviations (value chosen; Film to accept or re-set).**
- B01-SH03: the board's window values keep the colon's lowest bend and exit door in frame at the end (the direction says below the frame).
- B03-SH01: LEFT hand presses 0.01 m, no finger spread; dissolve L40–49. Straw tip runs y 682–1383 during the push (crosses the caption band: the push carries the cup up).
- B03-SH03: squeeze held at u 0.9 from L92; B03-SH04: squeeze at u 0.76–0.83 (L104–118) drives the parcel nudge, dispatcher idle with the lever up.
- B03-SH03b: no head roll on the kit front head: the tilt is a nod sideways 0.07; brows `worry` → `angry` at 0.7.
- B02-SH05: crouch is a head nod 0.08; a painted bead runs 12 px under the kit's own sweat drop.
- B04-SH02: cup target (-23.21, 1.62, -2.65), not the board's (-23.15, 1.68, -2.80), which covered the face; comic-size sticker with stroked letters; profile kept, so no head turn to the lens and no chin-up.
- B04-SH04: drain = skin lerp L22–40 plus four stepped clips sweeping L12–34.
- B04-SH05: yawn = open mouth, shut eye, head tipped back on the board figure (no hand to the mouth); eye stays shut all shot. Face work: for Boss/Film to confirm.

**Measured.** Cab frames: straw tip B02-SH05 1441–1455, B03-SH03b and B04-SH04 1383–1500, B05-SH01a 1470–1494, B05-SH02 1478–1511; DECAF rows 1524–1741 / 1588–1702 / 1601–1722; arms <= 1.000 x bone. Street arms (B04-SH02, every frame) <= 1.000 x bone (`out/edu52/shots/arm-street.ts`). B03-SH01 hand centre at L44 about (530, 1120) by eye on the sheet (target (540, 1150) +-60). `caption-zone.py --band 1090:1344` (`out/edu52/shots/cz-easy.json`), all `pass: false` as the hard batch: means 0.26 (B03-SH04) – 0.80 (B03-SH01). `tsc`: no errors in `src/`; `npm test` 488 pass, the same 4 `fs.globSync` fails; context map 0 uncovered.

**Sheets viewed.** `out/edu52/shots/qa-easy-e5.png` (69 stills in `e5/`; its B03-SH01 tiles predate the dissolve fix), `e6/sheet.png` (B03-SH01 final), `e5/sh02-crop.png` (B04-SH02 arms), `e5/sheet-cab.png` (not viewed separately), `hardcheck/sheet.png`.

**Anatomy-check record** (AN16 n/a on every figure: nothing held in the mouth)
- `anatomy check: B01-SH03 / B03-SH03a / B05-SH02a: B01-SH03 no figure; DRIVER reads as eyes in the mirror, one brow lifting (B03-SH03a) / eyes dropping down screen left (B05-SH02a); no limbs; AN11 ok, others n/a; sheet out/edu52/shots/qa-easy-e5.png`
- `anatomy check: B02-SH05 NON: reads as a pale man waist-up straining, eyes half shut toward screen left, cup in his right hand, left palm on the belly; R: shoulder → elbow down → grip; L: shoulder → elbow down → palm; weight on the seat (implied); AN01–AN14 ok, AN15 by eye at 270 px only, AN16 n/a (AN04 1.000); sheet out/edu52/shots/qa-easy-e5.png`
- `anatomy check: B03-SH01 NON: reads as the same clutching pose, eyes down to the left hand, camera closing on it; AN01–AN12, AN14 ok; AN13/AN15 ok on the L0–14 frames (joints leave the frame in the push); sheets qa-easy-e5.png, e6/sheet.png`
- `anatomy check: B03-SH03b / B04-SH04 / B05-SH01a / B05-SH02 NON: reads as a man waist-up (seated or leaning in), cup low in his right hand, left palm on his belly; B04-SH04 smile held while the face pales; B05 mouth open; arms shoulder → elbow down → hand; AN01–AN14 ok, AN15 by eye at 270 px only, AN16 n/a; sheet out/edu52/shots/qa-easy-e5.png`
- `anatomy check: B03-SH03 / B03-SH04 / B04-SH05 DISPATCHER: reads as a tiny man on the ledge, standing or yanking the lever with both mittens (B04-SH05: yawns, eye shut); AN01–AN12 ok at 270 px; AN13–AN15 not judged at board scale (as hard batch); sheet out/edu52/shots/qa-easy-e5.png`
- `anatomy check: B04-SH02 NON: reads as a man strolling in profile, stopping, raising the DECAF cup in front of his face with the elbow down, left mitten tapping under it then back to the strap; R: shoulder → elbow (forward, down) → forearm up → cup; L: shoulder → elbow → mitten; legs alternate then stand, shadow under; AN01–AN09, AN11–AN15 ok; AN10 not measured (no foot-slide sweep); sheet out/edu52/shots/e5/sh02-crop.png`
- `thumb check: NON RIGHT grip and LEFT flat palm as the hard batch on every cab frame (thumb behind the cup / upper edge); B04-SH02 mittens, thumb not readable`. `arm check: NON R/L attached ok (<= 1.000 x bone).`

**Open items**
1. DECAF sticker reads `ECAF` on B04-SH04, B05-SH01a, B05-SH02: the right hand's fingers cover the `D` (same as hard open item 1; one fix in `cup52.tsx` would change B04-SH03/04a too).
2. B04-SH02 `DECAF` is about 20 px wide on a 270 px sheet: readable only just (acceptance "reads at 270 px"); a bigger sticker or a closer lens is Film's call.
3. B04-SH04 mouth: the kit `happy` smile is an open mouth (as B04-SH03's end); "soft smile" may want a closed one (Film).
4. Not done: every-2-frame motion sheets (B03-SH01 sampled at 9 frames, not every 2), AN15 2x crops, store archive of `out/edu52/shots/`, seek parity / draft cut.

## 2026-11-29 Film apply — W5.3 batch check of the 24 draft shots (BOARD-R6)

One fix round written to [fixlist.md](fixlist.md): S1 4, S2 7, S3 2. Not committed; no source changed. Stills `out/edu52/shots/f1/` (132) and `f2/` (22), sheets `f1/a.png`-`g.png`, `f2/a.png`, `f2/b.png`. Open: boss-apply round, then Film re-check; Ton applies the two cue-sheet changes.

- `anatomy check: NON cab shots: waist-up man, cup low in RIGHT hand, LEFT palm on belly; AN15 fails (elbow cap line, F03); B02-SH01a AN03 fails (F01); B04-SH04a hand cut by frame edge (F13); other AN items ok by eye on sheets f1/a-g; AN16 n/a`
- `anatomy check: NON street: profile walk and raised cup; B02-SH01 head sliced by clip (F02); B04-SH02 ok; AN10 not measured`
- `anatomy check: DISPATCHER: yank reads with one mitten only (F06); AN13-AN15 not judged at board scale`
- `anatomy check: DRIVER: mirror eyes only; raised brow clipped (F08)`
- `thumb check: cab RIGHT grip and LEFT flat palm consistent with the hard-batch record on sheets f1/a, c, f, g; not re-measured`

## 2026-11-29 Boss — fix round 1 (fixlist.md), partial: 10 of 13 applied, checkpoint (AI09)

**Applied:** F03, F04, F05, F07, F08, F09, F10, F11, F12, F13. **Not started:** F01 (bag), F02 (door and duck clip), F06 (second mitten). After sheet `out/edu52/shots/final-fix-r1.png`; per-fix stills `out/edu52/shots/f3a`–`f3f` (f3d replaces f3c for the B04-SH03 pats, f3f replaces f3e for B04-SH02). Crop helper `out/edu52/shots/crop.sh`.

- F03 (`kit/cast.ts`): new `unionEdges`; with `armShade.join` and long sleeves the arm is inked as one union outline; the upper arm's shade is also laid once to full width under the ink (the inset rim showed as a pale arc across the elbow); the shoulder-join ink now takes the hull walk away from the neck (it tied and could walk round the armpit: the short line near the RIGHT shoulder). `join` is used only by EP52 (`NON_ARM_SHADE`), so other episodes are unchanged.
- F05: no beads are made under the sticker (radius alone did not clear them). All five letters whole; the `F` is foreshortened at turn +14.
- F09: the pats also had a code fault: `seg(..., (t) => t)` does not clamp, so the sine swung outside the pat window. Now `clamp01`. Tip 20 deg is the new `nonRig` option `lTip` (the 15 deg tip had never been built).
- F11 deviation: the held left edge left about 4 px to his nose; moved 0.03 uu right (about 12 px, check asks >= 10).
- Measured: B04-SH03 sticker rows 1472–1690 (below 1344); B04-SH04a thrust sticker about y 800; arm segments <= 1.000 x bone (`measure.ts`; B04-SH02 street arms not re-measured, arms unchanged). B04-SH04a L76 hand about 23 px inside the left edge. B03-SH04 parcel about y 805. B03-SH03a raised brow about 19 px inside the glass.
- Checks: `tsc` no errors in `src/` (13 outside it, `out/logs/ep52-fix-tsc.log`); `npm test` 488/492, the 4 failures are the pre-existing `fs.globSync` ones (`out/logs/ep52-fix-test.log`). No video render, no seek parity.

**Anatomy check (touched figures):**
- `anatomy check: B01-SH01-L000, B02-SH03-L060, B04-SH04a-L076 NON: chest-up man, cup in RIGHT hand, LEFT palm on belly (04a: cup thrust to screen left); both arms trace shoulder to elbow to hand as one sleeve, no line across either elbow; AN15 ok; sheet final-fix-r1.png, 2x f3a/crop.png, f3c/elbows.png`
- `anatomy check: B04-SH03-L122/126/130/134/138/142 NON: pats his belly, lifted at 126 and 138, palm on the shirt at 130 and 142, cup unchanged; AN01–AN15 ok, arm <= 1.000 x bone; sheet f3d/pats.png`
- `anatomy check: B02-SH02-L036/042 NON (waist, no head): LEFT hand presses and slides down the belly, RIGHT holds the cup; arms continuous; AN ok; sheet final-fix-r1.png`
- `anatomy check: B04-SH04a-L040/050/076 NON: holds the DECAF cup out beside his face, whole hand in frame, cup clear of mouth; RIGHT arm traceable, <= 1.000 x bone; sheet final-fix-r1.png`
- `anatomy check: B04-SH04-L000/040/063 NON: closed smirk, arms unchanged; sheet f3c/sheet.png`
- B02-SH01a and B03-SH02 (F01, F06): not touched, no new record.

**Open, found while fixing (outside the list, not changed):** the same unclamped `seg(..., (t) => t)` makes (1) `shots-hard.ts` B03-SH02 `jolt` shake through the whole shot, not local 4–10; (2) B02-SH01a `nodDip` nod outside local 40–48; (3) `shots-easy.ts` B02-SH05 sweat `bead` run from −12 to about 17 px, not 0 to 12 over local 30–60. Fix for each is `clamp01` as the ease. Also check `wave` (`shots-easy.ts:16`) callers.

## 2026-11-29 Boss apply — fix round 1, second half: F01, F02, F06 and three ramp bugs

All 13 fixlist items are now applied. Final sheet (viewed): `out/edu52/shots/final-fix-r1b.png` (rows: B02-SH01a L0–30; B02-SH01 L56–84; B03 lever frames; 2x mittens; ramp frames). Stills: `out/edu52/shots/g1`, `g2`, `g5` (B02-SH01a final), `g6` (ramps); `g0` = before. Measure helper `out/edu52/shots/bagarm.ts`.

**Applied**
- F01 (`shots-hard.ts`, `look.tsx`): rounded bag with flap, lit strip, buckle, 3 px ink, 0.025 m strap bands to both top corners; new hand path; the figure's LEFT sleeve is repainted over the bag (`sleeveQuads`), `handBag.fist`.
- F02 (`set-street.ts` door: 0.07 m rim in `TAXI.green`, yellow window frame, trim `#6b6f76`, 3 px ink; `look.tsx` clip = opening plus everything above the window-top line).
- F06 (`gut-board.ts`): yank order far arm → lever → far shade mitten (12 board px toward the pivot) → near arm; far shoulder +4 (was +2) so the 12 + 12 bones reach. Covers B03-SH02, B03-SH03, B04-SH05.
- Ramps: `jolt`, `nodDip`, `bead` clamped. Same fault also found and clamped: `wave` (all callers; spark, bell squeeze callers were already range-guarded, B03-SH03 `d` only read past 40) and B04-SH04 drain `sweep` (overran 1 over local 34–39). Values read back: jolt 0 outside 4–10 and 6 at 7; bead 0 to 29, 6 at 45, 12 from 60; nod constant -0.02 from 48. Other `seg` callers use the clamped default ease.

**Deviations (needs Film to confirm)**
- F01 local 12: listed (0.15, 0.55, -0.14) is 2.29 bones from the shoulder (forearm 1.29 x); used (0.15, 0.58, -0.23), forearm 1.023 x, hand below the frame.
- F01 bag: centre 0.10 m under the fist from local 8; locals 0 and 4 keep the old low position. At 0.10 under for 0–4 the bag top is above the fist, covers the chest and hides the strap the item asks for.
- F01 thigh: eased over local 13–20 from (0.19, 0.60, -0.32) to (0.25, 0.58, -0.46); a straight switch popped the sleeve in one frame.
- F02: at local 80 his face is covered by the car body edge below the window-top line (allowed by the item; reads as ducking in).
- Seen, left: a few-pixel strap tip at the LEFT shoulder on B02-SH01a local 3.

**Checks:** `tsc` 0 errors in `src/` (13 outside, `out/logs/ep52-fix2-tsc.log`); `npm test` 488/492, the 4 failures are the pre-existing `fs.globSync` ones (`out/logs/ep52-fix2-test.log`). LEFT arm over all 64 frames of B02-SH01a: max 1.023 x bone. No video render, no seek parity.

**Anatomy check (touched figures):**
- `anatomy check: B02-SH01a-L000/003/006/008/009/010/012 NON: slips a bag off his left shoulder and lowers it out of frame in his LEFT hand, cup held in RIGHT; LEFT arm shoulder → elbow → forearm into the hand (foreshortened behind the hand at L3), AN01–AN15 ok, <= 1.023 x bone; sheet final-fix-r1b.png, 2x g2-a.png`
- `anatomy check: B02-SH01a-L013/014/016/018/020/030/039/040/044/048/052 NON: sits, cup in RIGHT hand, LEFT arm hangs down to the thigh out of frame, no hand fragment from 13 on; head nod only in 40–48; sheets g5-a.png, g6-ramps.png`
- `thumb check: NON LEFT hand, grip (bag strap), shows back, fingers screen left: thumb on top, ok`
- `anatomy check: B02-SH01-L056..084 NON (street, small): stands at the open door and sinks in, head whole through L76; sheet final-fix-r1b.png`
- `anatomy check: B03-SH02-L028/032/036, B03-SH03-L080, B04-SH05-L062 DISPATCHER: leans back pulling the lever with two mittens on one bar; both arms shoulder → elbow → mitten, far arm in shade behind the near, equal 12 + 12 bones; AN ok; 2x g1-mittens2x.png (mittens have no thumb)`
- `anatomy check: B03-SH02-L002/004/007/010/012 DISPATCHER: stands idle, hops once at L7; arms unchanged; sheet g6-ramps.png`
- `anatomy check: B02-SH05-L000..072, B04-SH04-L033/036/039 NON: pose unchanged (bead and drain timing only); sheet g6-ramps.png`

## 2026-11-29 Film apply — re-check of fix round 1

- Result: F01–F13 and ramp fixes pass; no round 2; clear for Editor integration (`fixlist.md` last block).
- `review-rows.json` B02-SH02: `seen` and `changed` now say two small lifts with the cup in frame (revision label kept, ROWS-R6; not published).
- Evidence: `out/edu52/shots/final-fix-r1.png`, `final-fix-r1b.png`, `g5-a.png`, `g2-b.png`, `g1-mittens2x.png`; motion stills `out/edu52/shots/fr1/sheet-bag.png` (B02-SH01a 0–20, every frame), `sheet-duck.png` (B02-SH01 54–84, every 2nd). Stills only: no video render, no seek parity.
- `anatomy check: B02-SH01a-L000..020 NON: slips the bag off the left shoulder, lowers it out of frame, arm swings back to his side; one continuous left arm, no hand fragment from 13; AN ok; fr1/sheet-bag.png`
- `anatomy check: B02-SH01-L054..084 NON (street, small): door opens, he moves in and sinks; head whole through 76, covered by the car body from 80; legs drop out at 64 (watch item); fr1/sheet-duck.png`


## 2026-11-29 Editor — W5.3 integration and R3 draft cut r1 (fast lane; draft not approved, not published)

**Assembly** (`EDU-EP52-BOARD-R6` / `VOICE-R2` / `SCRIPT-R2`, 1869 f): `src/videos/edu-ep52/` (`index.ts`, `chrome.tsx`, `captions.ts`). The shots are `Look`s with their own BrushCanvas and three.js cup, so they are not registry plates: overlay `edu52` draws the shot picture, mark, label and captions over 24 empty scenes (one per shot, so the scene cache stays per shot; any shot code change repaints all, 196 s). No shot or shared art code changed; `src/videos/overlays.ts` gained one entry. Render needs Node 22 (`~/.nvm/versions/node/v22.18.0/bin`) and `--gl=angle`.

**Captions:** 43 cards (K01-K29; long board cards split at voice anchors, no wording change), 71.4 px, EC05 pop-in, drawn by `Ep48Caption`. EC01: stroke alone, no box (`BOX_CARDS` empty): 12 cards on the brightest backgrounds read at 360 px (`out/edu52/draft/phone-band.png`). `caption-zone.py` (band 1090-1344, text off) flags 43/44 frames on background luma (mean up to 0.87, white shirt); its thresholds are for dark worlds, so readability was judged by eye. Split frames are board VO anchors, partly estimated: nobody checked them by ear.

**Sound:** `short/sound-mix.py` places the 48 cue rows at Ton's `gainDb` with no layer or cue trim; voice = the locked track at unity. Beds are one looped file each, gated over their `segments` (BED-cab 3 f fades, 703-713 crossfade, -3 dB [478,527) and [1747,1863), 6 f fade 1857-1863). Door fades out 260-266; bassoon cut at 1199. Cue sheet edit by Editor: only `sources` and `exempt` (the baked stem), no cue changed. `sound-cues.py` passes (48 cues, 0 swaps). Stem locked: `public/audio/edu/EDU-EP52-SHORT-draft-stem-v1.wav`.
- `mix-levels.py` exit 0 (`out/logs/ep52-mix.txt`): voice -16.4 LUFS; background dV speech 16.1 (bed 22.6, ambience 22.8, texture 24.4, accent 19.8); mix -16.4 LUFS integrated, TP -4.1 dBFS; draft MP4 measures the same. Warns for Ton: B01 bed dV 24.4 and B02 bed 20.8 (above 20, may vanish); B02 background 14.8 (target 15, within tolerance). All drops, peaks and number-line checks pass.
- **Heard: nothing.** No agent listened to the voice, cues, mix or the draft.

**Draft:** `out/EDU-EP52-SHORT/clips/_draft_cut.mp4` (540x960, 1869 f, 62.3 s), written into `review-rows.json` (`draftCut`, per-shot `clips`). Review page not built or published. `out/edu52/shots/` and `out/edu52/draft/` archived with `store.py archive` (kinds `ep52-shots`, `ep52-draft`).

**Checks:** `npm test` 531/531; `tsc` no errors in the files added (pre-existing test errors elsewhere); `context-map.py` 0 uncovered. Seek: 19 frames re-rendered in reverse order at concurrency 1 against the forward stills: YMAX <= 8/255, YAVG < 0.001 (GPU noise). Studio not opened.

**Viewed:** one frame per card and per shot (`out/edu52/draft/cap-1.png`-`cap-4.png`, `samples-24.png`), six frames per shot from the draft MP4 (`motion-1.png`-`motion-4.png`), `duck.png` (B02-SH01 56-84), `bag.png` (B02-SH01a 0-20), `seam.png` (B03-SH01 dissolve and end hold). Sampled frames, not real-time playback.

**Open, shot art (owner Boss; Film rules):**
1. B02-SH01 local 62 → 64: Non's lower leg, shoe and ground shadow vanish in one frame under the open door (`leg-vanish.png`). A visible one-frame pop at full size.
2. B02-SH01 same frames: the street cup sits just above the mitten and reads as floating at full size (small at 270 px).
3. B04-SH04a local 50-76 (global 1555-1581): the `F` of `DECAF` is squeezed on the cup's curve and reads close to `DECAr` at full size (`decaf-crop.png`); F05 asked for five whole letters.

## 2026-11-29 Boss — LEGS-TRIAL: 3D seated legs and a pulled-out cab lens (stills only, user request; not applied to any shot)

**Ask (user, Thai, via coordinator):** pull main and try the new leg drawing (`kit/interact-3d.ts`, norm [painted-3d-interaction](../../../docs/film-visual-brief-workflow.md#painted-3d-interaction), main 5b7662b0) so some cab shots might zoom out. Stills only, no shot picture changed, at most two fix rounds per angle. History respected: seated thighs called flat (T3), waist-up chosen, side views dropped (BOARD-R6).

**Built (opt-in only):** `src/painted/edu52/legs-trial.ts`: `trialLegs` (two-bone legs from the rig's hip with the card's own bone 0.336 × `legScale` = 0.364 m for thigh and shin, knee solved toward a pose's knee spacing, floor y 0.32 as `paintNonLegsProfile`), poses `LEGS_HOLD` (B02-SH05: knees 0.045 m half-spacing, feet drawn back to 0.42 m, toes 12° in, heels up 0.03 m) and `LEGS_RELAX` (B04-SH03: knees 0.14, feet 0.56 m forward, toes 14° out), `paintTrialLegs` (trouser pelvis hull with belt, then each leg far → near through the kit's `paintLegs3D`, lit thigh top), `trialAboveBelt` (the seated card is painted clipped above the belt so its shirt hem never shows under the lap), lenses `TRIAL_LENS.front` (yaw -80, r 1.75, eye 1.3, pitch -16, f 1800, hy 860) and `.q` (yaw -50 = 40° off his facing, r 1.6, f 1800, hy 830). `look.tsx`: one optional field `TaxiLook.legs3d`; absent (every delivered shot) the paint path is the old one. QA entry `legs-trial-index.tsx` (`EDU52L-B02-SH05-front|q`, `EDU52L-B04-SH03-front|q`), each the shot's own Look at local 40 / 80 with only the lens and `legs3d` swapped. Front seat backs stay undrawn (the cab's existing physical cheat; at r 1.75 the camera sits in the front passenger seat).

**Rounds:** r1 (`out/edu52/legs-trial/r1/sheet.png`): figure small, the kit legs alone left the card's shirt hem hanging below the thighs and the pressed knees on the WU yaw -68 read as crossed legs. r2: pelvis + belt, lit thigh tops, front yaw -80, f 1800. r3 (last allowed): body clipped above the belt, no lit plane on a thigh foreshortened under 1.6× its width, B04-SH03 TRIAL-Q aimed 0.15 m forward at f 1650 (the feet had left the frame).

**Evidence (viewed):** comparison sheet `out/edu52/legs-trial/legs-trial-compare.png` (current shot frame | TRIAL-FRONT | TRIAL-Q per moment, labelled), r3 sheet `out/edu52/legs-trial/r3/sheet.png`, leg 2x crops `out/edu52/legs-trial/r3/crop-legs.png`; current frames `cur-B02-SH05.png`, `cur-B04-SH03.png`. Archived: `store.py archive --path out/edu52/legs-trial --project EDU --kind qa` (21 files, `ReelsStore/projects/edu/EDU/qa/`).

**Measured** (`scripts/edu-series/ep52/short/legs-trial/measure.py`, `caption-zone.py --band 1090:1344`): hair top y 140 / 52 / 122 / 132 (B02 front, B02 q, B04 front, B04 q); lowest hand pixel y 966 / 942 / 958 / 914, all above the band (current shots: hands down to y 1828, below it); shoes about y 1600-1720, below it; the band covers the lap and thighs: mean 0.36-0.40, p95 0.65 (current: mean 0.71-0.72, p95 0.94 on the white shirt), so the band is darker than today.

**Anatomy check (r3 frames, sheet `out/edu52/legs-trial/legs-trial-compare.png`, crops `r3/crop-legs.png`):**
- anatomy check: LEGS-TRIAL B02-SH05 TRIAL-FRONT Non: reads as a man sitting upright on the seat edge, cup in his RIGHT hand, LEFT palm on the belly, knees and feet together on the floor; R arm shoulder → elbow down by the ribs → hand round the cup; L arm shoulder → elbow out and back → palm on belly; legs hip → knee (toward the lens, foreshortened to a cap) → shin down → shoes on the floor with a shadow; weight on the seat. AN01–AN14 ok except: AN15 open: a straight line across the near knee where the shin top meets the foreshortened thigh; thighs do not read as thighs (they point at the lens), so the lap reads as one dark block. Verdict: fails the "thighs read with depth" goal.
- anatomy check: LEGS-TRIAL B02-SH05 TRIAL-Q Non: reads as a man sitting turned three-quarter, knees pressed together, cup held at the lap, worried; R arm shoulder → elbow back and out at screen left → forearm across to the cup; L arm → palm on belly behind the cup; R leg hip → knee forward (screen right, round) → shin down → shoe on the floor; L leg behind it, same; weight on the seat. AN01–AN15 ok except: AN03 open: the near thigh's root is the kit limb's square end and sticks out a little past the hip silhouette. Verdict: holds up.
- anatomy check: LEGS-TRIAL B04-SH03 TRIAL-FRONT Non: reads as a man sitting relaxed, knees apart, feet planted forward, DECAF cup raised, palm on belly; arm chains as the shot; R leg hip → knee (screen left) → shin down → shoe; L leg hip → knee (screen right) → shin down-right → shoe; weight on the seat. AN01–AN14 ok; AN15 open: a small notch on the screen-left knee (foreshortened thigh). Verdict: holds up (best of the four).
- anatomy check: LEGS-TRIAL B04-SH03 TRIAL-Q Non: reads as a relaxed sprawl, legs stretched forward, cup at the chest; near leg hip → knee (round) → shin → shoe on floor; far leg → shoe on floor; weight on the seat. AN01–AN15 ok except: AN03 open: a lit patch of the far thigh's root shows at the hip. Verdict: holds up with that patch.
- All four: AN01 note: the kit card's legs, but the shins are nearer the lens than the head on these pitched-down lenses, so they read a little long; AN07 hands and cup unchanged from the shots (3D hands); AN11 gaze as the shot; AN12 not judged (stills).

**Verdict for the coordinator / Film:**
- Benefits from zooming out: shots whose beat is in the body, not the face. B04-SH03-type relaxed day-2 sprawl (TRIAL-FRONT) and the day-1 clench (TRIAL-Q, knees pressed). The strongest use is a matched pair, same lens on both days (clenched vs sprawled), or a wide start on the establishing push B01-SH01 that ends at the current waist-up.
- Does not benefit: the face beats. B02-SH05 is a strangled whisper close: at the trial size the head is about 1/4.5 of the frame height (now about 1/2.5) and sweat, clench and bags read weaker; same for the wink in B04-SH03 (5-frame shut eye), B04-SH04 skin drain, B02-SH05a mirror, the cup inserts B01-SH02 / B04-SH04a. A near-square front on pressed knees (B02-SH05 TRIAL-FRONT) fails: thighs point at the lens.
- Cost to apply (not done): per shot a new lens (or a wide start on a push) + a `legs3d` pose (static, or a blend between two poses) + a Film board/lens-table revision, because it reverses the user's waist-up ruling for those shots; Editor re-renders the touched shots and re-checks captions (the band now crosses the lap; hands move above it). Two shots (a pair) is about one Boss pass plus one Film line. Risks: (1) no front seat backs at r 1.6-1.75: the camera sits in the front seat, which a wider frame makes easier to notice; (2) kit faults left open: `paintLegs3D` has square thigh ends and no knee/hip cap on a strongly foreshortened thigh (AN03/AN15) — a kit fix in `src/painted/kit/interact-3d.ts`, not made here; (3) a cut between a wide and a waist-up neighbour is a big scale jump; (4) the three-quarter turns the torso card with the kit quarter view, which held at 40° here, but not tested in motion.

**Checks:** `tsc` no errors outside tests/ (13 pre-existing errors in tests/: arm-depth, cards-edu46-intake, edu18-girl); `context-map.py` 0 uncovered (671 modules); `npm test` not run in this pass. Delivered-shot parity: `legs3d` absent leaves the paint call identical (code path); no pixel diff was run against a pre-change render (the EP52 files are untracked, so no clean baseline in Git).

## 2026-11-29 Boss — LEGS-PUSH: B04-SH03 wide-to-waist-up push with 3D legs, leg joint fix, B02-SH01 and B04-SH04a draft faults (stills only, no video render)

**Ask:** delivery record "One wide shot with 3D legs" (user pick "ช็อตเดียว มุมหน้า"): B04-SH03 opens on TRIAL-FRONT and pushes in to its CAM-FRONT-LEAN framing before the wink; leg joints fixed first; two draft faults fixed. Board (Film) not edited: the B04-SH03 Camera line needs a Film line for the push (open item).

**B04-SH03 push (`shots-hard.ts` `B04_SH03_PUSH`, `B04_SH03_PUSH_LENS`):** local 0 → 44, `lensAt` smoothstep in-out, from `{pivot [0.05, 1.0, -0.36], yaw -80, r 1.75, eye 1.3, pitch -16, f 1800, hy 860}` to CAM-FRONT-LEAN start `{pivot [0.08, 1.1, -0.34], yaw -72, r 1.0, eye 1.04, pitch 4, f 1800, hy 1085}`; from local 44 the old expression (`lens(CAM_FRONT_LEAN, 0)`, the f 1800 → 1900 zoom from 104), so toast (56), wink (66–72) and pats (130/142) are untouched. `legs3d: LEGS_RELAX` only while pushing, and `look.tsx` paints the 3D legs only while `trialLegsVisible` (any belt, pelvis, knee or shoe point above y 1932); legs gone from the frame by local 41. Parity: frames 44, 48, 52, 56, 60, 66, 68, 80, 130 against a pre-push render with the same sticker: PSNR 81.7–83.6 dB, the same as two renders of one unchanged frame (83.8 dB), so equal within render noise.

**Joint fix (`legs-trial.ts`, episode-side; `kit/interact-3d.ts` not changed, `tests/interact-3d.test.ts` 6/6 pass):** `paintTrialLegs` no longer calls `paintLegs3D`. Each leg is round shapes (thigh capsule from a root 0.02 m in, 0.03 m forward, 0.01 m down from the hip joint; shin round at the knee with the thigh's knee width 0.114, cut straight at the hem), inked by outline-then-fill per group (far leg + pelvis, then near leg, pelvis refilled over its root), so the knee is one round curve, the thigh runs into the pelvis with no line and no square end. Pelvis: round rings (waist ring front half only), hips 0.01 m past the waist, sized to the shirt. Belt band (top 0.055 m over the hip joint, buckle) painted last over the shirt's clip line; the belt was lowered from 0.1 because at 0.1 its right end stayed a wedge in the bottom of CAM-FRONT-LEAN, where the old frames show shirt (a pop at local 43→44). Soft contact shade on the cushion round the hips (`paintTrialSeatShadow`, before the figure); a lit knee top on a foreshortened thigh. Iterations: r1 (joined shapes, pelvis too wide), r2 (slim pelvis, knee read), r3 (straight hem), r4 (waist-ring dome above the belt removed), r5 (belt lowered), r6 (thigh roots under the belt). Trial stills `EDU52L-*` use the new painter too.

**B02-SH01:** (1) `inDoorDrop` (`look.tsx` `StreetLookDef.inDoorDrop`, `clipBelow`): from local 61 the in-door dividing line sits 430 px under the window-top line and rises 12 px a frame to 300 by 72, then eases to 0 by 76 (the old clip); shin, shoe and shadow go behind the door over 62–67 instead of 63→64. (2) Floating cup: the cup covered the whole RIGHT mitten while the LEFT mitten reached below it; the right mitten is now repainted over the cup's back edge (`set-street.ts`, not on the DECAF cup). Hand line: `NON RIGHT hand, mitten (no thumb lobe), shows back, fingers round the cup toward screen right`; thumb check: mitten, no lobe drawn, ok.
**B04-SH04a (and every cab DECAF cup):** `cup52.tsx` sticker text 52 px held to 196 px (was 60 px to the edge, where wrap + 14° turn foreshortened F to r): five whole letters at local 50, 60, 76.

**Evidence (viewed):** `out/edu52/shots/legs-joints-before-after.png` (trial r3 | now, local-80 pose), `out/edu52/shots/legs-joints-2x.png` (2x hip/knee), `out/edu52/shots/b04-sh03-push-sheet.png` (local 0–44 every 4, plus 38, 40–43), `out/edu52/shots/b04-sh03-before-after.png` (row 1 today 0/24/44/66, row 2 new), `out/edu52/shots/b02-sh01-door-before-after.png` (62–66, 68; row 1 before), `out/edu52/shots/b02-sh01-cup-before-after.png` (63 before | 63, 60 after), `out/edu52/shots/b04-sh04a-decaf-before-after.png`; frames under `out/edu52/shots/legs-push/{before,ref,r1..r6,final}/`.

**Caption band 1090–1344 (`caption-zone.py`), B04-SH03:** local 0 mean 0.35 / p95 0.65 (lap and thighs, darker), 12: 0.48 / 0.94, 24: 0.63 / 0.94, 44 (= today): 0.71 / 0.94. In the wide frames the cup and hands sit above the band (about y 900–1000 at local 0), shoes below it; the band crosses the trouser lap, so white caption text reads on a darker ground than today. Editor re-checks with the real captions.

**Anatomy check:**
- anatomy check: B04-SH03 NON (local 0–44, push; sheet `out/edu52/shots/b04-sh03-push-sheet.png`, crops `legs-joints-2x.png`): reads as a man sitting relaxed on the back seat, knees apart, feet planted forward on the floor, DECAF cup in his RIGHT hand at the belly, LEFT palm on the belly; R arm shoulder → elbow down by the ribs → hand round the cup; L arm shoulder → elbow out → palm on belly; R leg hip → knee (screen left, toward the lens, round) → shin down → shoe on the floor with shadow; L leg hip → knee (screen right) → shin down-right → shoe; weight on the seat (cushion shade at the hips). AN01–AN12 ok; AN13–AN15 ok (knees one round curve on the 2x crop, no notch; thigh roots inside the pelvis). AN01 note: pitched-down lens puts the shins nearer the lens than the head, so they read a little long (as the trial). AN12: legs crop off the bottom smoothly 28–40, no pop at the hand-over (41–44 checked frame by frame).
- anatomy check: B02-SH01 NON (local 60–72; sheet `out/edu52/shots/b02-sh01-door-before-after.png`, crop `b02-sh01-cup-before-after.png`): reads as a man ducking into the taxi, cup in his RIGHT mitten, LEFT hand toward the door; R arm shoulder → elbow down → mitten round the cup's back edge; L arm shoulder → elbow down → mitten low by the door edge; legs: near leg's shin and shoe go behind the door bottom over 62–67; weight on the feet then into the car. AN01–AN12 ok except AN10 open (pre-existing staging): the sinking duck is a clip, not a step into the car; AN13–AN15 ok (mittens).
- B04-SH04a: only the sticker changed; figure unchanged (no new record needed beyond the batch check).

**Checks:** `tsc` no errors in src/ (pre-existing tests/ errors only: arm-depth, cards-edu46-intake, edu18-girl, fair-props, loudness, render-options); `context-map.py` 671 modules, 0 uncovered; `tests/interact-3d.test.ts` 6 pass. No video render; Editor re-renders B02-SH01, B04-SH03, B04-SH04a (and B04-SH03/B04-SH04/B05 cab shots for the sticker) in the draft cut.

**Open items:** (1) Film line for the B04-SH03 Camera row (push values above). (2) Front seat backs still undrawn at r 1.75 (camera in the front passenger seat, the cab's existing cheat), more noticeable on the wide. (3) Sticker change touches every cab DECAF shot (B04-SH03, B04-SH04, B04-SH04a; legibility only). (4) The joint method is episode-side; a kit option in `paintLegs3D` (outline-then-fill joined legs) is a kit-intake candidate. (5) Wide-to-waist-up push is a scale jump against its neighbours B04-SH02 (street) and B04-SH04 (WU), for Editor's review.

## 2026-11-29 Film (apply) — LEGS-PUSH check, BOARD-R7 / ROWS-R7

Checked Boss's sheets (`out/edu52/shots/`: push sheet, before-after, joints 2x, door, cup, DECAF) and `legs-push/final/` frames 0, 28–44. Verdict: pass, no fix required before the re-render. Board R7 (lens CAM-FRONT-WIDE, B04-SH03 camera and cut lines) and rows R7 (B04-SH03 `seen`/`changed`; `draftCut` and `clips` untouched). Closes LEGS-PUSH open item 1.

- anatomy check (second look): B04-SH03 NON local 0–44: seated, knees apart, both legs traceable hip to shoe, soles over their shadows, hands unchanged; AN15 one round knee on the 2x crop. B02-SH01 NON local 62–68: cup held under the RIGHT mitten.
- Minor, not blocking: shoes in the wide are long dark tapered shapes with no heel and low contrast on the floor; B02-SH01 local 64–66 shows a flat-cut trouser stub below the door for a few frames.
- Open: film-brief R6 (VD52-09, VD52-13) still says no legs in any cab frame; the delivery record and BOARD-R7 override it for B04-SH03 local 0–43. Brief not edited (lens numbers live in the board).

## 2026-11-29 Editor — W5.3 draft cut r2 (BOARD-R7 / ROWS-R7; draft not approved, not published)

**Render:** `clips.mjs EDU-EP52-SHORT .../review-rows.json --full --draft --gl=angle`, Node 22; repaint 24 of 24 (shared art), 231 s (`out/logs/ep52-draft-r2.log`). No file edited by Editor except the rows (clip keys, written by clips.mjs), this note and task.md. `sound-cues.py` passes (48 cues, 0 swaps). Draft `out/EDU-EP52-SHORT/clips/_draft_cut.mp4` (540x960, 1869 f, 62.3 s); copies `out/edu52/draft/EDU-EP52-SHORT-draft-cut-r1.mp4` and `-r2.mp4`.

**Audio unchanged:** decoded audio MD5 identical r1/r2 (`fb515ace...`); -16.4 LUFS, LRA 4.2, TP -4.1 dBFS; stem and narration hashes match `assets.lock.json`. Nobody listened.

**Picture diff r1/r2** (`out/edu52/draft/r2/psnr.txt`): clear changes only in B02-SH01, B04-SH03, B04-SH04, B04-SH04a, B05-SH01a, B05-SH02 (min 9.6-35 dB); all others min >= 41.9 dB (render noise).

**Seek:** 17 full-size frames of the changed shots forward vs reverse order: YMAX <= 8/255, YAVG < 0.001. Studio not opened.

**Captions on the wide (B04-SH03, band 1090-1344, text off):** local 0 mean 0.35 / p95 0.65; 12: 0.48 / 0.94; 24: 0.63 / 0.94; 36: 0.71 / 0.94; 44: 0.71 / 0.94. K22-a reads on the trousers (`cap-wide.png`). During the push the cup passes under K22-a: DECAF sticker hidden or crossed about local 19-26 (global 1290-1297), readable before and after (`cap-over-cup.png`).

**Viewed** (`out/edu52/draft/r2/`): `push-sheet.png` (B04-SH03 local 0-48 every 2), `cuts-sheet.png` (B04-SH02/SH03/SH04 boundaries), `b02-sheet.png` (B02-SH01 local 56-84 every 2), `b02-leg-crops.png` (local 60-69), `drain-sheet.png`, `changed-samples.png`, `decaf-1555-1581.png`. Sampled frames, not real-time playback.

**Still open:** (1) B02-SH01 local 65-67: shoe gone, a flat-cut trouser stub hangs below the door for about 3 frames (Boss; Film called it minor); the street cup grip still reads weak (mitten at the cup's left edge). (2) The caption/sticker crossing above (Editor; left as is, caption position unchanged). (3) B04-SH03 -> SH04 (global 1441) is a small jump cut, head about 11% smaller in the same framing (already in r1; Film). (4) DECAF reads whole; the F is still narrower than the other letters at full size. (5) Wide shoes are long dark shapes with no heel (Film noted).


## 2026-11-29 Boss — R3 round 1: legs back in B01-SH02 / B02-SH01a / B02-SH02, B02-SH01 rear door (stills only, no video render)

**Ask:** delivery record "R3 round 1": B01-SH02, B02-SH01a, B02-SH02 "เอาขากลับมาหน่อย วิธีวาดใหม่" (3D seated legs, B04-SH03 pattern); B02-SH01 "ขึ้นผิดประตูไหม ต้องนั่งเบาะหลัง" (board through the sedan's real rear door) and the trouser stub at local 65–67. Board (Film) not edited: the Camera lines of the three cab shots and B02-SH01's taxi stop need a Film line (open item 1).

**B01-SH02 and B02-SH02, new lens CAM-LAP** (`shots-hard.ts` `CAM_LAP`, replaces CAM-CUP in both; `b01sh02Cup` now takes the leg pose): `{pivot [0.20, 0.62, -0.34], yaw -78, r 1.05, eye 1.50, pitch -40, f 2150, hy 840}` → end `{yaw -76, r 1.00, hy 830}`, eased in-out over the shot (41 / 88 frames, as before). Chin to shoes, front family, chin just above the frame top (no face, as the insert). Measured projection (mid pose, start → end): chin y -16 → 6 (the jaw edge touches the top row at the very end), cup top 426 → 467, cup bottom 739 → 784, belly hand 547 → 579, knees 868–977, ankles 1436–1567, toes 1660–1828. r1 (eye 1.22, pitch -26, f 1950, hy 740) foreshortened the thighs to ~80 px and the legs read as standing; r2 raised the lens (belt → knee ~170 px). Legs: B01-SH02 `LEGS_TENSE` (whole shot); B02-SH02 `LEGS_SIT` → `LEGS_TENSE` eased local 36–46 with the clutch, `lit: false` (the lit thigh-top plane switches on a length threshold and popped during the blend). Action, squeeze, sips (0.03 m fallback lifts) and clutch values unchanged.
**Leg poses** (`legs-trial.ts`): `LEGS_SIT {ankleFwd 0.50, ankleHalf 0.11, kneeHalf 0.11, toeOut 6}`, `LEGS_TENSE {ankleFwd 0.50, ankleHalf 0.09, kneeHalf 0.085, toeOut 0, heel 0.025}` (r1 had the feet drawn back to 0.45: shins straight down, read as standing), `mixLegs`, optional `SeatedLegPose.lit`. Pressed knees (LEGS_HOLD, 0.045) not used: the trial found they fail on a near-square front.
**B02-SH01a, wide → WU push** (`B02_SH01A_LENS`, `B02_SH01A_PUSH = [20, 52]`): hold CAM-FRONT-WIDE `{pivot [0.05, 1.0, -0.36], yaw -80, r 1.75, eye 1.30, pitch -16, f 1800, hy 860}` (the B04-SH03 start, user-approved) local 0–20 for the bag business, then ease in-out to the CAM-FRONT-WU short-push end `{yaw -68, r 0.69, eye 1.12, pitch -6, f 1440, hy 1053}` by 52, held to 63. Legs `LEGS_SIT`, painted while in frame (to about local 56, then only the trouser lap at the bottom edge). Bag: the swing passes over the lap (grip keys 0 (0.05, 1.0, -0.5) / 4 (0.17, 0.9, -0.42) / 8 (0.22, 0.8, -0.3) / 12 (0.20, 0.76, -0.17)), released at 14, flies in an arc onto the seat beside him (16 (0.06, 0.72, 0.0), 19 (-0.25, 0.74, 0.17)) and stays drawn there (the seat bag's flat shape popped in, so `bag: false` for the whole shot; strap loops above the bag once loose, `handBag.loose`). LEFT palm to the top of his LEFT thigh (0.21, 0.695, -0.462) over 13–20. Talk, head turn, sit-back, nod, cup lift unchanged.
**Cuts:** B02-SH01 (street wide) → B02-SH01a (cab wide) → push to WU → B02-SH02 (CAM-LAP, no face) → B02-SH03 (LEAN). B01-SH01 (WU face) → B01-SH02 (CAM-LAP) → B01-SH03 gut. Not reviewed in motion.

**B02-SH01 rear door** (`set-street.ts`): the taxi's kerb stop `TAXI_AT.kerb` moved from x -24.00 to -22.53 so the kit sedan's own rear-door seams (R x -0.42 / -1.30 at 1.12×) fall exactly on the door Non opens (`TAXI_DOOR` hinge -23.00, rear -23.99, was -23.95); his walk, stop point (-23.5, -2.2), the clip, the opening and the lens are unchanged. Roll-in: same 30-frame ease-out from -26.0 to the new stop. The open door and the dark opening now carry the rear wheel-arch notch (`TAXI_DOOR.arch` y 0.35, r 0.40; trim panel steps over it), and the duck-in clip uses the notched opening (the bag had shown over the tyre). Hand to handle: the LEFT mitten goes to the kit's rear-door handle (door a 0.31, y 0.90, 0.04 m off the skin) at 45–50, then rides the door's inner rear edge at the belt (a 0.85, y 1.0) as it opens (blend 50–56) (`taxiDoorPoint`); released 64–70 as before. It is his far arm in this profile, mostly hidden by his body and the door. Stub fix: one step in over local 58–68 (walk phase +0.5, stride up to 0.8 and back); the dividing line no longer rises through his legs: whole figure to 65, from 66 the open door's bottom edge (`inDoorFloor`, `doorBottomLine`), from 76 the window-top line (old clip). Result: no stub; both shoes leave together between 65 and 66, under the door's bottom edge, mid-step.
**B04-SH02** (user-ok shot) follows the same kerb stop (`shots-easy.ts`), so the taxi stands in the same place on both days; Non now stops beside its rear door. Cab interior: he sits rear-left (kerb side, his left -z), the side he boarded; B02-SH01a's window on screen right (his left) shows the café, as before.

**Evidence (viewed):** before/after `out/edu52/shots/r3-before-after.png` (row 1 before, row 2 after: B01-SH02 20, B02-SH01a 0/30→28/63→60, B02-SH02 42→44/80, B02-SH01 62→60); every-4-frame sheets `out/edu52/shots/r3/final/sheet-b01sh02.png`, `sheet-b02sh01a.png`, `sheet-b02sh02.png`, `sheet-b02sh01.png`, `sheet-b04sh02.png` (every 8); 2x crops `knees-lap-2x.png`, `knees-wide-2x.png`, `knees-sh02-blend-2x.png` (36–48); door crops `out/edu52/shots/r3/a4/door-crops.png` (62–80, final clip), `a3/door-crops.png` (step, old line), `a1/door-crops.png` (first move); before frames `out/edu52/shots/r3/before/`. Tools: `scripts/edu-series/ep52/short/r3/{stills.sh,crops.sh,proj-lap.ts,knees.ts}`.

**Caption band 1090–1344 (`caption-zone.py`, text off):** CAM-LAP (B01-SH02 0/40, B02-SH02 0/44/84): mean 0.26–0.27, p95 0.36 (shins and floor; cup, hands and chin all above y 790, so out of the band). B02-SH01a 0/20: 0.35 / 0.65 (lap and thighs; cup and hands above y 1000; the flying bag crosses the band at local 14–18), 40: 0.65 / 0.94, 60: 0.72 / 0.94 (shirt, as before). B02-SH01 0/60/76: 0.56–0.61 / 0.78 (footpath, unchanged ground). The tool's `pass` flag is false on every frame (its own thresholds); Editor re-checks with the real captions.

**Anatomy check (sheets above, viewed after the last change):**
- anatomy check: B01-SH02 NON (CAM-LAP, local 0–40 every 4): reads as a seated man from the chest down, cup held at the lap in his RIGHT hand, LEFT palm flat on the belly, knees together-ish and feet on the floor; R arm shoulder → elbow down by the ribs → hand round the cup; L arm shoulder → elbow out and back → palm on belly; R leg hip → knee (forward, round) → shin down-forward → shoe on the floor; L leg the same on screen right; weight on the seat (cushion shade at the hips). AN01–AN12 ok; AN13–AN15 ok (knees one round curve on the 2x crop). AN01 note: the pitched-down lens puts the shins nearer the lens than the torso, so they read a little long (as B04-SH03). AN07: squeeze is small at this size. AN16 n/a.
- anatomy check: B02-SH02 NON (CAM-LAP, local 0–87 every 4, plus 38–46): reads as the same seated man, cup lifts twice a little, then the LEFT palm presses the belly and the knees draw in; chains as B01-SH02; legs blend SIT → TENSE with no length change and no pop; weight on the seat. AN01–AN15 ok; AN16 n/a. Limitation: the 0.03 m sip lifts (block fallback) barely read; the sips are carried by sound.
- anatomy check: B02-SH01a NON (local 0–63 every 4, crops 0/12/20/28): reads as a man just seated in the back, slipping the bag off his LEFT shoulder, swinging it over his lap onto the seat on his right, then resting his LEFT palm on his LEFT thigh, talking toward screen left, sitting back; R arm shoulder → elbow down → hand round the cup low; L arm shoulder → elbow → fist on the bag handle (0–13) → palm on thigh (20 on); R leg hip → knee (screen left) → shin → shoe on the floor; L leg hip → knee (screen right) → shin → shoe; weight on the seat. AN01–AN15 ok. AN07 note: at local 12 the fist sits right on top of the bag (the strap bands are hidden behind the bag), reads as carrying it by the handle. From local 48 the LEFT hand on the thigh is cut by the right frame edge (fingers in frame).
- anatomy check: B02-SH01 NON (local 0–92 every 4, plus 61–71 each; crops a4): reads as a man walking to the taxi with the cup, opening the rear door just ahead of the rear wheel, stepping in and ducking behind the door; R arm shoulder → elbow down → mitten round the cup; L arm far side, toward the handle (mostly hidden); legs alternate on the walk, one step in at 58–65, then behind the door; weight foot to foot, then into the car. AN01–AN15 ok (mittens) except AN10 open (pre-existing staging): the duck is a sink with a clip, not a full step into the car; both shoes leave in one frame (65→66) under the door's bottom edge.
- thumb check: B02-SH01a NON RIGHT hand, grip on the cup, shows back, thumb behind the cup (unchanged hand from the WU build) ok; LEFT hand flat on the thigh, shows back, fingers forward, thumb on the inner edge ok. B01-SH02 / B02-SH02: hands unchanged from the measured CAM-CUP builds (RIGHT grip back, LEFT flat palm back) ok. Street mittens: no lobe.

**Checks:** `npx tsc --noEmit -p .` no errors in src/; `context-map.py` 671 modules, 0 uncovered. No video render; no seek check run (shot functions are pure per-frame, no state). `tests/` not run in this pass.

**Open items:** (1) Film: board Camera/acceptance lines for B01-SH02 / B02-SH02 (CAM-LAP replaces CAM-CUP; "no thigh contour" reversed), B02-SH01a (wide hold + push; "no thigh or knee in frame" reversed), B02-SH01 / B04-SH02 taxi stop x -22.53. (2) B04-SH02 picture changed (taxi stop) although the user marked it ok: same place both days was the brief's continuity rule. (3) From this street lens the closed front door is hidden behind the open rear door at 60°; "rear door" reads from the rear wheel directly behind the opening and the car's length ahead of him on the walk-up (local 28–44). (4) Shoes still long dark shapes without heels (Film note from LEGS-PUSH). (5) Front seat backs still undrawn (camera in the front seat, more visible on CAM-LAP's high lens). (6) Editor re-renders B01-SH02, B02-SH01, B02-SH01a, B02-SH02, B04-SH02 in the draft cut and judges the cuts in motion.

## 2026-11-29 Film apply — check of R3 round 1: `EDU-EP52-BOARD-R8` / `ROWS-R8`, fixlist "R3 round 2"

Three items for `boss-apply` (R2-01 taxi tail details, R2-02 `CAM_LAP` f 2300 / hy 790→775, R2-03 bag contact shadow). Rear door ruled readable once R2-01 is in; door swing, stop and lens unchanged. Board and rows updated (CAM-LAP, B02-SH01a wide-and-push, taxi stop x −22.53). Review page not republished. New helper `short/r3/proj-tail.ts`. Stills only.

## 2026-11-29 Boss apply — R3 round 2 applied (R2-01..03, fixlist closed)

- Changed: `set-street.ts` (`paintTaxiTail`), `shots-hard.ts` (`CAM_LAP`, bag rest key, `handBag.rest`), `legs-trial.ts` (`paintBagSeatShadow`), `look.tsx`; `short/review-rows.json` (two "อยู่ระหว่างแก้" notes removed; "ใต้คาง" → "ช่วงอก" for the CAM-LAP framing). No kit file touched.
- Editor re-renders: B01-SH02, B02-SH02 (all locals), B02-SH01 (tail in frame, about 18–end), B02-SH01a (about 17 until the bag leaves the frame, before 52), B04-SH02 (tail in frame, same roll-in as B02-SH01; local 0 unchanged). Render the whole shots.
- anatomy check: B01-SH02 NON (local 0/20/40): reads as a seated man from the chest down, cup in RIGHT hand, LEFT palm on the belly, both thighs to the knees, shins down to both feet on the floor, weight on the seat; AN01–AN15 as R3 round 1 (pose unchanged, framing only); sheet `out/edu52/shots/r3b/sheet-lap.png`
- anatomy check: B02-SH02 NON (local 0/44/87): same read; pose unchanged; sheet `out/edu52/shots/r3b/sheet-lap.png`
- anatomy check: B02-SH01a NON (local 14–52): pose unchanged; bag released at 14 and rests beside him from 19; sheets `out/edu52/shots/r3b/{sheet-bag,sheet-bagland}.png`
- anatomy check: B02-SH01 / B04-SH02 NON: figure unchanged, still painted over the car; sheets `out/edu52/shots/r3b/{sheet-tail,sheet-rollin}.png`
- Watch (not changed, out of scope): on CAM-LAP the shoes read as long dark tapers with little shoe shape (`out/edu52/shots/r3b/b02sh02-87-540.png`).
- Checks: `tsc --noEmit` 13 errors, all in `tests/`, none in `src/`. No seek check, no test run, no video render.


## 2026-11-29 Editor — W5.3 draft cut r3 (BOARD-R8 / ROWS-R8; draft not approved, not published)

**Render:** `clips.mjs EDU-EP52-SHORT .../review-rows.json --full --draft --gl=angle`, Node 22; repaint 24 of 24 (shared art), 200 s (`out/logs/ep52-draft-r3.log`). Editor edits: clip keys in the rows (written by clips.mjs; only `clips` changed, 24 shots), this note, task.md. `sound-cues.py` passes (48 cues, 0 swaps); `sound-cues.json` and captions untouched. Draft `out/EDU-EP52-SHORT/clips/_draft_cut.mp4` = `out/edu52/draft/EDU-EP52-SHORT-draft-cut-r3.mp4` (540x960, 1869 f, 62.3 s), archived: `$REELS_STORE/projects/edu/EDU/ep52-draft/` (`store.py archive --path out/edu52/draft --project EDU --kind ep52-draft`).

**Against r2:** decoded audio MD5 identical (`fb515ace...`). Picture (`out/edu52/draft/r3/psnr.txt`): below 40 dB only in B01-SH02 (local 0-40), B02-SH01 (1-92), B02-SH01a (0-63), B02-SH02 (0-87), B04-SH02 (1-71); the other 19 shots min >= 43.5 dB (render noise).

**Seek:** 23 full-size frames of the five shots, forward vs reverse order: YMAX <= 8/255, YAVG < 0.001 (`r3/seek.txt`). Studio not opened.

**Viewed** (`out/edu52/draft/r3/`, frames from the draft MP4): `five-changed-shots.png` (rows B01-SH02, B02-SH01, B02-SH01a, B02-SH02, B04-SH02; six frames each), `m-sh01.png`, `m-sh01legs.png` (global 227-238), `m-door.png` (244-255), `m-tail.png` (183-194), `m-bag.png` (260-286 every 2), `m-sh01a.png`, `m-sh02.png`, `m-lapblend.png` (356-372), `m-b04.png`, `m-cuts.png` (three frames each side of the cuts), `cap-sheet.png`, `cap-over-cup-sh01a.png`, `decaf-straw.png`. Sampled frames, not real-time playback.

- B02-SH01: tail enters from the right edge about local 18, no pop; door opens and closes over several frames; legs and ground shadow leave in one frame at local 66 (65 -> 66, accepted by Film); no trouser stub.
- B02-SH01a: bag swings over the lap and rests on the seat by local 19; push is continuous.
- B02-SH02: LEGS_SIT -> TENSE at local 36-46 is smooth, no length pop; the knees closing is subtle at draft size; sip lifts barely read.
- Cuts into and out of the five shots: no blank or stale frame.

**Captions** (band 1090-1344, text off, `r3/capzone.json`): luma mean / p95: CAM-LAP 0.26 / 0.36; B02-SH01 and B04-SH02 0.57-0.61 / 0.78; B02-SH01a 0.35-0.37 / 0.65 wide, 0.65-0.72 / 0.94 on the shirt. The tool's `pass` flag is false on all (dark-world thresholds); cards read by eye at 270 px. No face under a caption.

**Rows text:** the five rows' Thai (`vo`, `seen`, `sound`, `changed`) agrees with the frames; "บีบแก้ว" (B01-SH02) and "เข่าหุบ" (B02-SH02) are very small movements. No text edited.

**Open:** (1) B02-SH01a about local 37-45 (global 297-305): the cup lid and straw pass under K06a-b during the push; cup readable before and after (Editor; caption position left unchanged). (2) B02-SH01 one-frame leg exit (Boss, Film accepted); closed front door never seen while the rear door is open (Film's stated residual risk). (3) CAM-LAP shoes read as long dark tapers (Film/Boss watch). (4) The bag put on the seat in B02-SH01a is not in the CAM-LAP frame of B02-SH02 right after (the seat at screen left shows no bag there; Film to say whether that matters). (5) Cue, mix and cut: nobody listened. (6) Clip keys changed for all 24 shots because shared art was repainted, as in r2.

## 2026-11-29 Editor — W6 delivery render (Final; R4 not passed, not published, not pinned)

**Render:** `render.mjs EDU-EP52-SHORT --rows=.../review-rows.json --gl=angle --timeout=180000`, Node 22; repaint 24 of 24 (first full-size render); `out/logs/ep52-final.log`. No picture, timing, caption or sound source changed from draft r3 (no file under `src/` or `public/` newer than the draft before the render). Editor edits: `finalCut` in the rows (written by render.mjs), this note, task.md. A puppeteer "Was not able to close page" message printed after the export; exit 0.

**Final:** `out/EDU-EP52-SHORT/EDU-EP52-SHORT.mp4`; store `$REELS_STORE/projects/edu/EDU/renders/EDU-EP52-SHORT/5b7662b0f2ea-dirty-202611291120/EDU-EP52-SHORT.mp4` (sha256 `2d88bef0...`, identical). 1080x1920, 30 fps, 1869 f, 62.30 s, h264 yuv420p, AAC 48 kHz stereo, 31.8 MB.

**Audio:** render.mjs normalizes (linear): -16.5 LUFS / -4.0 dBTP -> -14.0 LUFS / -1.5 dBTP, LRA 4.1 (ffmpeg ebur128 re-measure -13.9 / -1.5). Against draft r3 (-16.4 / -4.1): same content, gain +2.53 dB, correlation 0.9998, 1 s windows 2.48-2.55 dB gain, worst corr 0.9988. So layer distances are the draft's. `sound-cues.py` passes (48 cues, 0 swaps).

**Picture against draft r3:** all 1869 frames, at 135x240 gray, 15 px block means: worst difference 10/255 in any shot (resolution/grain only). **Seek:** 29 full-size stills against the MP4 frames: PSNR 44.5-47.3 dB, worst 60 px block 3/255 (`out/edu52/final/parity.txt`). `blackdetect`: none. Studio not opened.

**Locks:** `src/videos/edu-ep52/assets.lock.json`, 42 files (cue sounds, stem, narration wav); public cache hashes match the lock. The narration is a `.wav` that git shows untracked (README re-editing asks for the committed final narration; coordinator's call at commit).

**Viewed** (`out/edu52/final/`, archived `$REELS_STORE/projects/edu/EDU/ep52-final/`): `shots-1..4.png` (start+2, mid, end-3 of 24 shots), `captions-1.png`, `captions-2.png` (all 43 cards, Thai reads, no clipped marks seen at 270 px), `samples-24.png` (one frame per shot), `neck-1473.png`. Sampled frames, not real-time playback.

**Seen, same as the approved draft, not changed:** B04-SH04 neck tone is a little warmer than the face while the pale skin is on (about frame 1473); captions cross the cup/DECAF sticker where the draft did.

**Not verified:** nobody has heard the voice, cues, mix or the final; no real-time watch; not checked on a phone.

## 2026-11-29 Boss — W8.4 kit intake (KIT-P01)

Copies only; no file under `src/painted/edu52/` or `src/videos/edu-ep52/` changed, nothing rendered for delivery. Filed and skipped list with reasons: [kit README intake entry](../../../src/painted/kit/README.md#kit-intake).

- Filed: `kit/wardrobe-edu52.ts` (`office-shirt`, `paleSick`), `kit/iced-coffee-cup3d.tsx`, `kit/legs-seated3d.ts`, plates `PL-EDU-52-TAXI-CAB`, `-TAXI-STREET`, `-DRIVER-MIRROR`, `-GUT-BOARD` (`shots/edu52-plates.ts`, `plate-only-shots.ts`, `plates-index.tsx`, `plates.ts`), README lines for `FigPose.armShade` and `Arm.overFore`, `people-sheet.tsx` (outfit on `KIT-WARDROBE`).
- `registry.ts` is not touched: adding the plate shots there changed the source hash of EP52, 50, 49 and 42, so plate-only shots have their own map (`plates.test.ts` accepts either).
- Hash: EDU-EP52-SHORT source hash and 24 scene digests the same before and after (also EP50, EP49, EP42): `out/logs/ep52-intake-hash-before.txt`, `-after.txt`. The pins stand. Run with Node 22 (`scripts/segments.mjs` needs `fs.globSync`; the shell default is Node 20).
- Tests: `tests/edu52-kit.test.ts` (kit copies give the same defs, brush marks and cup meshes as the episode), with `people`, `edu48-kit`, `edu49-kit`: 25 pass.
- Viewed: `out/edu52/intake/plates.png`, `cab.png`, `kit-plates-small.png`, `wardrobe-last.png`. Plate stills in `ReelsStore/projects/shared/KIT/plates/`.
- Figures: no pose changed; the legs copy paints the same marks as the delivered painter, so the LEGS-TRIAL / LEGS-PUSH anatomy records stand and no new record was made. The cup copy builds the same meshes; it was not separately rendered.
- A plate shot must not import `look.tsx` (it loads fonts at import and fails every node test that reaches the registry).
