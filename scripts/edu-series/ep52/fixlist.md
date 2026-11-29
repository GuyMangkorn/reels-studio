# EP52 fix list, round 1 (Film batch check of the W5.2 build)

Checked against `EDU-EP52-BOARD-R6` / `BRIEF-R6`, 2026-11-29. Applied by `boss-apply` as written; no further design. Frames are shot-local. Evidence stills: `out/edu52/shots/f1/` (132), `f2/` (22); sheets `f1/a.png`-`g.png`, `f2/a.png`, `f2/b.png` (a: B01; b: B02-SH01, 01a; c: B02-SH02-05; d: B02-SH05a, B03-SH01; e: B03-SH02-04; f: B04-SH02-04; g: B04-SH04a, SH05, B05). Re-render with `sh out/edu52/shots/render.sh f3 <frames.txt>`.

Counts: S1 (broken picture, anatomy or story beat) 4; S2 (readability, acceptance, sync) 7; S3 (polish) 2.

## S1

### F01 — B02-SH01a local 0–20: bag is a flat dark slab and the LEFT hand reads as severed

Fault: the bag is a plain dark quadrilateral with a thin line; local 9–18 the fist shows a wrist cap and no readable forearm, a hand fragment sits at the left and bottom edges (`f1/B02-SH01a-L009/012`, `f2/b.png`).
Fix:
1. Bag: corners rounded 0.04 m; body `#4a3a30`; flap over the top 40 % `#5a4638`; lit top strip 0.05 m `#6b5546`; one small buckle; 3 px ink outline. Strap: an inked band 0.025 m wide from the fist to both top corners of the bag.
2. LEFT hand path: local 8 (+0.18, 0.62, −0.30), local 12 (+0.15, 0.55, −0.14) (hand fully below y 1920), release at local 14 as now; bag centre stays 0.10 m under the fist. Thigh rest (+0.25, 0.58, −0.46) for local 14–20 and after.
3. The sleeve end covers the hand's wrist cap on every frame.

Check: stills 0, 3, 6, 8, 9, 10, 12, 14, 16, 18, 20, 30: every visible hand joins a visible forearm; no hand fragment from local 20; LEFT arm segments ≤ 1.05 × bone; the bag reads as a bag at 270 px.

### F02 — B02-SH01 local 50–84: the door reads as a loose grey panel and Non's head is sliced

Fault: the open door is a flat grey slab unrelated to the green-yellow car; local 68–80 a straight vertical clip edge cuts through Non's head (`f1/B02-SH01-L068/080`).
Fix:
1. Door: add a 0.07 m rim around the panel, below the window line in the kit sedan's body green, the window frame in the sedan's roof yellow; trim colour `#6b6f76`; 3 px ink outline; hinge edge touches the body.
2. Clip from local 64: union of the door-opening quad and everything above the screen line of the window top (height y2 = 1.42 at the hinge and rear points). The head is never cut by a vertical edge while above that line; the existing sink 0.55 m takes it below the line before local 84.

Check: stills 56, 64, 68, 72, 76, 80, 84: no straight cut through the head; the door reads as this car's door at 270 px.
Ruled: door position (handle x −23.95) and the profile view through the duck are accepted; no turn into the car is drawn.

### F03 — all cab shots: a line is drawn across both elbows (AN15)

Fault: the upper arm's round cap is inked across the forearm at each bent elbow, and a short line crosses the RIGHT upper arm near the shoulder (2x crops of B01-SH01 L0, B02-SH03 L60, B04-SH04 L63).
Fix (kit, `src/painted/kit/cast.ts`, only with `armShade.join`): ink the outline of the union of upper arm and forearm; no ink on any part of either outline that lies inside the other segment or inside the same arm's silhouette. The outside of the bend stays one round curve; fill and shade unchanged. Outline against the shirt stays.

Check: 2x crops of both elbows on B01-SH01 L0, B02-SH03 L60, B02-SH02 L8, B04-SH04a L76; no line across the join; kit tests pass.

### F04 — B03-SH01, B03-SH03, B04-SH05: the colon squeeze hides under the stomach and reads weakly

Fault: B03-SH01 local 92–112 the ring travels behind the stomach, leaving only small chevrons; the acceptance "reads as a moving ring" is not met.
Fix:
1. Squeeze `u`: B03-SH01 0.62 → 0.82 (local 92–112); B03-SH03 0.60 → 0.90 (local 68–92, then held 0.90); B04-SH05 0.60 → 0.90 (local 99–119).
2. `gut-board.ts` pinch depth 0.38 → 0.50 (waist about 50 % of the width); bulge unchanged.
3. B03-SH04 values unchanged.

Check: B03-SH01 L92, 100, 108; B03-SH03 L68, 80, 92; B04-SH05 L99, 110, 119 as a 270 px sheet: the waist is visible, clear of the stomach, and moves down the descending colon.

## S2

### F05 — B04-SH03, B04-SH04, B04-SH04a, B05-SH01a, B05-SH02: DECAF reads `ECAF` / `DFCAF` / `OFCAF`

Fault: fingers cover the `D`; black corners show round the sticker; condensation beads paint over it.
Fix (`cup52.tsx`):
1. Sticker turn: `toEye − 18°` → `toEye + 14°` (the word moves to screen right, away from the knuckles; if the `D` is still covered, +18°).
2. Font 70 px → 60 px on the 256 × 128 canvas.
3. Sticker material `transparent: true, alphaTest: 0.5`.
4. Sticker radius +0.0025 m over the current value, drawn over the beads. Height (0.8) unchanged.

Check: B04-SH03 L0, 60, 69, 146; B04-SH04 L0, 63; B04-SH04a L50, 76; B05-SH01a L31; B05-SH02 L36, 91: all five letters whole, ≥ 8 px clear of any finger, reads `DECAF` at 270 px; B04-SH03 sticker rows below y 1344, B04-SH04a sticker above y 1060.
B04-SH02 size is F11. B04-SH05's board tag is accepted.

### F06 — B03-SH02 (and yank poses in B03-SH03, B04-SH05): only one mitten on the lever

Fault: the far arm is hidden; acceptance is two hands on one handle.
Fix: far mitten centre = the near mitten's grip point moved 12 board px along the handle toward the pivot, in the shade skin tone; draw order far upper arm → lever → far mitten → near arm. Far arm segment lengths equal the near arm's (AN04).
Check: B03-SH02 L28, 32, 36; B04-SH05 L62: two mittens visible at 2x.

### F07 — B03-SH04 local 64–123: the parcel sits on the caption band top (about y 1025–1130)

Fix: end window centre (580, 1250) → (580, 1360), zoom 2.2 unchanged (parcel moves to about y 805, exit door to about y 1040). Start window, timing and nudge unchanged.
Check: L84, 112, 122: whole parcel above y 1060, exit door in frame.

### F08 — B03-SH03a local 24–75: the raised brow goes under the mirror frame

Fix: move the whole reflection (face, hair, brows) down 22 screen px (at the 1080 frame) in every mirror shot (B02-SH05a, B03-SH03a, B05-SH02a), same value in all three.
Check: B03-SH03a L24, 75: raised brow ≥ 10 px inside the glass; B02-SH05a L8 and B05-SH02a L29: eyes and brows whole.

### F09 — B04-SH03 pats: land 8 frames after their sound and barely read

Fault: `pat(130)`/`pat(142)` peak at +4 and land at local 138/150; the cue is at 130 and 142.
Fix: `pat(122)` and `pat(134)` (contact on local 130 and 142). Travel 0.03 → 0.05 m out (+x) and 0.05 m up, fingertip tip 15° → 20°. Cue sheet unchanged.
Check: L122, 126, 130, 134, 138, 142: lift visible at 270 px, palm on the shirt at 130 and 142; arm ≤ 1.05 × bone.

### F10 — B02-SH02 local 36–42: the clutch is too small to read

Fix: LEFT hand press 0.015 → 0.03 m (−x), slide 0.02 → 0.045 m down; cup jolt 0.006 → 0.012 m.
Check: L36 against L42 at 270 px shows the hand move; palm still on the shirt; arm ≤ 1.05 × bone.
Ruled: the 0.03 m double lift (board Fallback) is accepted; the lid and straw need not leave the frame.

### F11 — B04-SH02 local 40–71: street `DECAF` is only about 20 px wide at 270 px

Fix (`set-street.ts`, `n.decaf`): card and letters × 1.35 (`w` 0.27 → 0.365 uu, `hh` 0.095 → 0.128 uu, stroke weight × 1.35), with the card's LEFT edge held where it is now, growing right and upward so Non's nose stays clear.
Check: L50, 62, 71: reads `DECAF` at 270 px; ≥ 10 px between card and face.

## S3

### F12 — B04-SH04 (and the end of B04-SH03): the soft smile is an open mouth

Fix: B04-SH04 mouth `smile` → `smirk` on all 64 frames; B04-SH03 mouth `smirk` from local 157 (after the line's last word) to 169.
Check: B04-SH03 L169 and B04-SH04 L0 match; L40 and L63 read as a closed smile stuck on a pale face.

### F13 — B04-SH04a local 40–76: the cup hand is cut by the left frame edge

Fix: `THRUST` z −0.12 → −0.135 (x 0.48, y 1.10 unchanged).
Check: L40, 50, 76: whole hand inside the frame (≥ 20 px), cup ≥ 30 px clear of the mouth, sticker above y 1060, RIGHT arm ≤ 1.05 × bone and traceable.

## Rulings on the other open items and deviations (accepted as built)

| Item | Ruling |
| --- | --- |
| B01-SH02 squeeze and ice shift not built | accept (below 270 px; the sound carries it; wobble built) |
| B01-SH03 colon bend and exit door visible at the end | accept (no parcel visible) |
| B02-SH01a cup 0.835 m, hand reach, bag off for the shot, gaze plus nod | accept |
| B02-SH01 mitten handle reach as a screen-space solve | accept |
| B03-SH01 press 0.01 m, no spread; dissolve L40–49; straw crosses the band during the push; hand centre at L44 about (528, 1144) | accept; dissolve frames 40–49 viewed, none blank |
| qa-easy-e5 row 3 near-empty tile | pre-fix dissolve tile; B03-SH01 L92 renders correctly now; no near-blank frame in `f1/` or `f2/` (luma range scan) |
| B03-SH02 `colonLit: 1`, jolt, puff, splash, lever timing | accept |
| B03-SH03 held squeeze; B03-SH04 u 0.76–0.83, idle dispatcher | accept (SH03 start value per F04) |
| B03-SH03b nod for the tilt; brows `worry` → `angry` 0.7 | accept |
| B02-SH05 nod crouch and painted bead | accept |
| B04-SH02 cup target, profile, no chin-up | accept |
| B04-SH03 wink repaint, toast tip | accept |
| B04-SH04 drain sweep | accept |
| B04-SH04a elbow pole, torso lean | accept |
| B04-SH05 yawn (open mouth, shut eye, no hand) | accept, face work final (reads at 270 px) |

## Sound cue sheet (`sound-cues.json`, owner Ton)

Changes needed after BOARD-R6:

1. `BED-cab`: last segment `[1709, 1839]` → `[1709, 1863]`, fade out global 1857–1863 (B05-SH02a local 18–24), true silence 1863–1869; keep B05-SH02's extra −3 dB under SH02a. Replace the note "B05-SH02a: out by 1843 (4 f fade)..." (ruled D52-R5-08).
2. `sceneSheets`: `EDU-EP52-BOARD-R4` → `EDU-EP52-BOARD-R6`.

No other change: all cue frames equal shot start plus local frame (checked); `BED-cab` already runs under B04-SH04; counts (38 cues, 3 beds, 45 placements) unchanged; B04-SH03 pats stay at 1401/1413 (F09 moves the picture).

## Follow-ups outside this round

- Film review rows: B02-SH02's Thai row should describe two small lifts, not the cup leaving the frame (`review-rows.json`, next rows pass).
- Boss open item 5 (motion sheets, seek parity, store archive of `out/edu52/shots/`) stays open for W5.4 / Editor.
- Not judged here: caption legibility over the picture (Editor's draft cut); viewer check.

## Re-check of round 1 (Film apply, 2026-11-29): closed, no round 2

- F01–F13 and the ramp-timing fixes pass on stills. Shots are clear for Editor integration.
- F01 deviations confirmed as built: local 12 hand (0.15, 0.58, −0.23); bag keeps the old low position at locals 0 and 4; thigh eased over local 13–20. F02 confirmed: face covered by the car body at local 80.
- Strap tip at the left shoulder (B02-SH01a locals 1–3): accepted, about 5 × 3 px at 270 px.
- Ramp fixes change no earlier ruling: each now runs only in its designed window.
- Watch on the draft cut, no change ordered: B02-SH01 legs and ground shadow vanish in one frame at local 64 (the F02 clip as specified).


## R3 round 2 (Film apply, 2026-11-29): check of Boss's R3 round-1 fixes — 3 items for `boss-apply`

Viewed: `out/edu52/shots/r3-before-after.png`, `r3/final/sheet-{b01sh02,b02sh01a,b02sh02,b02sh01,b04sh02}.png`, `r3/a4/door-crops.png`, stills `r3/final/{b01sh02-20,b02sh01-52,b02sh01a-12,-16,-20,-52}.png`. Projections: `short/r3/proj-tail.ts`, `short/r3/proj-lap.ts`. Stills only; motion not reviewed. No video render.

**Verdicts:** B01-SH02, B02-SH02: legs read as seated, framing fault R2-02. B02-SH01a: wide hold and push pass; bag at rest R2-03. B02-SH01, B04-SH02: tail fault R2-01. Rear door: reads as the rear door once R2-01 is in; keep the 60 deg swing, the stop x −22.53 and CAM-KERB.

**Why no swing or lens change:** from the lens at Oₛ about (−27.8, −3.4) the open door (front-hinged, 60, 42 or 30 deg) covers the front door; 30 deg would read as barely ajar and break the duck-in clip. A more side-on lens meets the shopfronts and changes the user-approved street frame. What tells the viewer "rear": the full car with front wheel and mirror on the walk-up, then the opening directly against the near wheel, rear window and a visible car tail. Residual risk (tell the user): the closed front door itself is never seen while the rear door is open.

### R2-01 (S2) — B02-SH01 (all locals) and B04-SH02 (0–71): the taxi tail is a flat dark-green slab, reads as a box

Cause: the kit sedan paints lamps and grille on the front end only; the rear end is one dark face. Fix: add rear details in R coords (kit sedan space), painted with the taxi, only when the lens is behind the tail (Oₛ camera x < taxi centre x − 2.6); kit callers elsewhere unchanged (owner module is Boss's call: `paintTaxi` in `set-street.ts`, or an opt-in option in `sedan.ts`). x values sit 0.006 outside the rear profile.
1. Rear face y 0.50–0.85, z ±0.84: overpaint `TAXI.greenShade` (#2c6a39).
2. Trunk lip: ink line at x −2.21, y 0.86, z ±0.84, `TAXI.ink`, 3 px.
3. Tail lamps, both sides, z ±(0.56–0.82): red #d23a32 y 0.72–0.85 (x −2.21 top, −2.25 bottom); amber #e8a23a y 0.65–0.72 (x −2.256); 2 px ink round the pair.
4. Bumper: band x −2.26, y 0.30–0.50, z ±0.84, #2a2d31; top highlight #9aa0a6, 4 px.
Check: B02-SH01 local 52 and 92, B04-SH02 local 0, 40, 71: the near lamp is wholly in frame (about x 930–1060, y 990–1100), ≥ 90 × 80 px red and amber together, and reads at 270 px; bumper reads as a separate band; roll-in locals 0–12 show no pop or near-clip; Non and the open door still paint over the car.

### R2-02 (S2) — B01-SH02 and B02-SH02 (CAM-LAP): a tan neck block and flat shoulder tops at the frame top read as a headless body

Fix: `CAM_LAP` f 2150 → 2300, hy 840 → 790 (start), 830 → 775 (end). Pivot, yaw, r, eye, pitch and leg poses unchanged. Proj. start (mid pose): chin y −126, cup 348–682 (about 7 % larger), belly hand y ≈ 477, knees 830–880, toes 1670–1760; end toes ≤ ≈ 1845, left toe x ≈ 1020.
Check: B01-SH02 0, 20, 40 and B02-SH02 0, 44, 87: no neck skin and no shoulder top line in frame (shirt and arms leave the top edge); both shoes whole, ≥ 40 px above the bottom edge and ≥ 10 px inside the right edge; cup, straw tip and both hands in frame, cup bottom ≤ 760.

### R2-03 (S3) — B02-SH01a local 19 to the end of its visibility: the bag at rest hangs against the seat back with no contact

Fix: add a soft contact shadow on the seat top under the bag (same colour and softness as Non's seat shadow, about 0.20 × 0.12 m), from the landing at local 19; if the bag's bottom face is more than 0.01 m above the seat top, lower the rest position to touch. Flight keys 14–19 and the lens unchanged.
Check: locals 20, 28, 36: the bag reads as sitting on the cushion at 270 px; no pop at 19.

### Accepted as built (not noticed by a viewer, or already ruled)

- B02-SH01: legs leave in one frame at 65→66 under the door's bottom edge; duck sinks behind a clip; hair tip past the clip at 76–80 (few px); crossed sleeve shade at ≈ 68 (2 frames).
- B02-SH01a: left fist reads as holding the bag handle at ≈ 12; left hand on the thigh is cut by the right edge from ≈ 48; bag cut by the left edge.
- B02-SH02: the 0.03 m sip lifts barely read (the block's fallback; sound carries them).

### R3 round 2 closed (Boss apply, 2026-11-29; stills only, motion not reviewed, no video render)

- R2-01 pass: `paintTaxiTail` in `set-street.ts` (lens x < taxi x − 2.6; kit unchanged). Near lamp measured x 929–1058, y 996–1105 (130 × 110 px) at B02-SH01 52 and B04-SH02 40; 939–1076 × 1006–1121 at 92 / 71. The tail enters from the right edge about local 18, no pop; Non and the open door paint over the car. Check note: at B04-SH02 local 0 (and B02-SH01 0–12) the taxi is still rolling in and its tail is off the picture, so no lamp is expected there.
- R2-02 pass: `CAM_LAP` f 2300, hy 790 → 775. No neck or shoulder top line; shoes ≥ 43 px above the bottom edge and ≥ 53 px inside the right edge at B01-SH02 0/20/40, B02-SH02 0/44/87.
- R2-03 pass: rest key at local 19 lowered y 0.74 → 0.71 (bag bottom on the 0.58 seat top); `paintBagSeatShadow` (`legs-trial.ts`) from 19, semi-axes 0.12 m (x) × 0.20 m (z), Non's seat-shadow colour. The shadow is faint at 270 px, readable on the 2x crop.
- Sheets: `out/edu52/shots/r3-round2-before-after.png`, `out/edu52/shots/r3b/{sheet-tail,sheet-rollin,sheet-lap,sheet-bag,sheet-bagland}.png`, `r3b/bag-crops.png`.

