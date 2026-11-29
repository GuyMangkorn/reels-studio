## Round 1 (W5.2 batch check, film-apply, 2026-11-29; `EDU-EP53-BOARD-R2`; one fix pass per owner)

Checked: all 21 shots, fresh stills at current code (`out/edu53/shots/batch-v1/`) against the board and `out/edu53/looks/v4/`. Sheets in `out/edu53/shots/`: `sheet-batch-b01.png`, `-b02a`, `-b02b`, `-b03a`, `-b03b`, `-b04`, `-extra`; crops `crop-batch-a.png` to `-f.png`. Px are 1080x1920, local frames are shot-local. Values marked "start" are estimates: the acceptance text decides. This table replaces the H1/H2 working lines.

| ID | Shot | What is wrong, and the decided fix | Owner | Severity | Status |
| --- | --- | --- | --- | --- | --- |
| R1-01 | B01-SH01..SH03, B02-SH02, every `mintLive` / `paintMintLive` shot | Raised forearm is much darker than the sleeve and reads as a separate tube (colour also jumps at cuts). Repaint it in `WELLNESS.top` (`shots-h1.ts` `mintLive` ~line 69, `set-kitchen.ts` `paintMintLive`), outline kept, as `shots-h2.ts` does. Look frames stay as approved | boss-apply | must-fix | fixed (boss-apply) |
| R1-02 | B04-SH04 (and B04-SH03) | Chat column (x 60-560, y 806-1040) covers Mom's chin, the sip glass and both hands at the payoff, and the held glass in SH03. In these two shots only, right-align the column (`live-ui.tsx`: x = 888 − width) and start the hearts at y 780 instead of 1030 so they do not cross the text. Accept: no bubble over a face, glass or hand; nothing in x > 888 | boss-apply | must-fix | fixed (boss-apply) |
| R1-03 | B04-SH04 | Mom's face and hair are cut by the left frame edge. `MOM_LEAN_IN` (−0.38, 0, 0.32) → start (−0.35, 0, 0.18) (`shots-h2.ts` ~298), re-key pluck, sip and lower. Her lowered glass sits on Mint's curled hand so both seem to hold it: put the lowered glass at least 120 px screen left of that hand. Accept: whole face with left margin ≥ 24 px, no face overlap, mouths above y 1060, arm ≤ 1.05 × bone, glass reads in one hand outside the pluck frames | boss | must-fix | fixed (boss): MOM-LEAN-IN (-0.50, 0, 0.0) and lens zoom 0.76-0.78 (was 0.90-0.93; the fixlist start overlapped Mint's hair); she walks in to MOM-PLUCK (-0.385, 0, 0.27), plucks 21-31, steps back 31-40 (the pluck is 3.1 bones from the lean-in spot). Left margin 24-30 px, faces meet at Mint's ear/Mom's hairline without covering a feature, mouths y ~760, arms 1.08/1.05, lowered glass ~180 px left of Mint's hand. Film: Mint is ~15 % smaller than the board framing and Mom reads small behind her |
| R1-04 | B02-SH04 | AN10: legs stay together at about local 16-36 while Mint travels (frames 18, 23, 28, 33), so she glides. Real alternating steps with footfalls at local 24 and 40, planted foot fixed, opposite arm swing | boss | must-fix | fixed (boss): forced left profile 12-44 (the facing view was a 75-deg three-quarter that never swings the legs), footfalls 24 and 40, feet together 16/32/48, travel integrated from the kit leg formula so the weight foot holds its spot (consecutive-frame crop); small pause at each footfall |
| R1-05 | B03-SH01 (same rig B02-SH07) | Pointing hand sits at about 90° on a vertical forearm: a broken-wrist hook (frames 0-37). Forearm runs toward the target, wrist bend ≤ 30°, index continues the forearm line, elbow below and behind the hand | boss | must-fix | fixed (boss): B03-SH01 and B02-SH07 share `POINT_OFF`: upper arm down, elbow below/behind, forearm level toward Mint, fingers set along the solved forearm (wrist bend 1-3 deg measured, was 97) |
| R1-06 | B03-SH06 | Local 71-97 reads as crossed arms then a flat pointing hand, not a lunge for the toothbrush: the reach crosses the chest and ends short of the brush. Turn toward the brush so the RIGHT arm extends clear of the torso, open grasping hand aimed at the tumbler, tumbler visible just beyond the fingers at local 97; the phone-drop arm leaves the chest | boss | must-fix | NOT MET (boss): turn to heading 62 and an open hand aimed along the line to the tumbler (tumbler just beyond the fingers at 97) are in, but the reaching arm is painted from the far (screen-left) shoulder and its upper arm crosses behind the torso, so it still does not read as a clean near-arm lunge; the phone-toss frames 74-77 swing the arm out to screen left. Needs a kit look at the right-profile shoulder anchor (`paintFig` vs `bodyFacing` shoulder) or a restaged camera |
| R1-07 | B03-SH04 | The drag beat is off the window: Bitter is not visible until about local 90 of a 42-98 march (VO "ดันหิ้วความขมมาด้วย"). `shots-h2.ts` b03sh04: pull `w = seg(f,42,60)`, `win` cx 560 → 520, zoom 1.3 → 1.1 (cy as now); `sourX` 320 → 440 and `bitterX` 110 → 235 over `m` 42-98. Accept: Sour, Bitter and the grip line fully inside the curtains from local 60 | boss-apply | must-fix | fixed (boss-apply); x values changed to meet the acceptance: Bitter 60→255 over 42-60, →295 by 98, Sour = Bitter + 205 |
| R1-08 | B04-SH03 | The "strangled" face reads as a delighted laugh (open grin, tiny tears), so the callback payoff is lost at phone size. From local 28: wide clenched-teeth smile (teeth closed, no dark open mouth), inner brows up, tear lines the size of B02-SH02's; held unchanged, tremble kept | boss | must-fix | fixed (boss): `new: strangled-smile` (`cast53.ts` `paintStrangledSmile`) from local 28 over a flat mouth, worry brows, tear lines at B02-SH02's size, held unchanged; tremble on the hand kept. B04-SH04 Mint still uses the open `FROZEN_SMILE` grin (continuity at the cut: Film) |
| R1-09 | B01-SH02, B01-SH03, B02-SH05 | The counter jug sits directly behind the held glass, so it reads as a mug with a handle or a second glass. Add a shot option that omits the jug in these three shots (B01-SH04 keeps it) | boss-apply | must-fix | fixed (boss-apply) |
| R1-10 | B02-SH05..SH07, B03-SH01, B04-SH04 (Mom front) | Grey temple strands read as wires or strings across her face. `paintMomExtras` front (`set-kitchen.ts` ~426): 2 strands per side (k 0..1), weight `w * 0.5`, colour `#8f8780`, last point at `a.head[1] - hr * 0.15` (ends above the eyes' lower edge). Back view unchanged | boss-apply | must-fix | fixed (boss-apply) |
| R1-11 | B04-SH01 | The brush head floats about 0.03 m off the handle as a white oval (local 85-134). `paintBrush`: out of the mouth, handle end `b = pt(0.14)` (meets the head) instead of 0.11 | boss-apply | must-fix | fixed (boss-apply) |
| R1-12 | B04-SH01 | Tap stream does not read at 270 px, so the rinse reads as a bow. Half-width 0.009 → 0.018 u, alpha 200 → 235, a 1.2 px `#7fb4cc` line on both edges. If the head hides it at local 85, move the stream and basin point toward the lens until at least 60 px of stream shows | boss-apply | nice | fixed (boss-apply); stream and spout moved to z -0.18 (it was off frame at x ~1140), tap painted over the counter props in this shot |
| R1-13 | B04-SH01 | Near elbow knob reads large at hip height in the bend and hold frames: one round curve at the elbow (AN15) | boss | nice | open (not reached in this pass) |
| R1-14 | B01-SH02 | The puffed cheek reaches past the face over the ear and reads as a swelling or second ear (local 18-38). Bulge stays within about 0.05 head width of the face line and clear of the ear | boss | nice | fixed (boss): bulge centre u 0.64, outer edge u 0.88 at full puff, v 0.53 (below the ear) |
| R1-15 | B03-SH03 | About local 96-108 Sour's far arm crosses its eyes like a black bar. Both arms reach the rim below the eye line (AN12) | boss | nice | open (not reached in this pass) |
| R1-16 | B02-SH06 (B03-SH01) | Mom's fist hides most of the chest glass, so the lower juice level does not read. Grip the lower third so the upper 60 % of the glass and the juice line show | boss | nice | partly fixed (boss): chest glass 0.025 m up in the fist (B02-SH06 from local 7-24, B03-SH01); about half the glass and the juice line show above the fist, short of 60 % |
| R1-17 | B02-SH06, B03-SH01 | Mint's shoulder edge reads as a lilac smear. Opaque `WELLNESS.top` shape with the normal ink outline, no wash (`shots-h1.ts` ~231, `shots-h2.ts` ~124) | boss-apply | nice | fixed (boss-apply) |
| R1-18 | B02-SH07 | Doodle is unreadable at 270 px: 170x160 → 220x208, centre (740, 640), tail still to the tube | boss-apply | nice | fixed (boss-apply) |
| R1-19 | B03-SH02 | Tubes cover the foam and brush head at local 48-60. Move the settled tube group up 320 px (above the foam), same x | boss-apply | nice | fixed (boss-apply) |
| R1-20 | B03-SH05 | Mint's head covers part of Mom's cheek. Move Mint's face about 40 px screen right (`MINT_PANIC` x −0.40 → −0.38); sip stays readable | boss-apply | nice | applied (boss-apply); Mint's hair still touches Mom's cheek edge by a sliver |
| R1-21 | B02-SH01 | The phone covers Mint's face from local 0 to about 22 (board: clear at 0, wipe about 8-18). Shift the rig so the phone's right edge is left of her face at local 0 (board x 270-405) | boss-apply | nice | fixed at local 0 (boss-apply, rig 2.5 cm left); wipe ends about local 26, not 18 |
| R1-22 | B01-SH04 | Lower half is empty cabinet and the vignette is heavy. Vignette alpha halved (about 18 % at corners); end lens f 1400 → 1600 and `hy` +150 so tube and brush sit larger and lower, nothing below y 1060 that must be read | boss-apply | nice | fixed (boss-apply) |
| R1-23 | B04-SH03, B04-SH04 | Full tube where the board has it flat from B04-SH01: pass `tubeFlat` as B04-SH02 does | boss-apply | nice | fixed (boss-apply) |

### Settled from the H1, H2 and E1 open lines (no further action)

- B02-SH07 Mint's whole-body turn through the front: accepted.
- B02-SH03 chat column over the lower glass, and B01-SH03 glass partly under chat: accepted (glass still reads; chat side stays left outside B04-SH03/SH04).
- B04-SH04 walk-in feet at the left edge: not seen at phone size; dropped. The B04-SH04 reach is covered by R1-03.
- B01-SH01 forearm and jug at the left edge: forearm is R1-01; the jug does not touch the glass there.

### Editor items (not for Boss)

- Caption band: `caption-zone.py` fails on set frames (builder measures 0.44-0.84, OI-4). Captions will cross arms, hands and the held glass; check legibility and faces on the draft. Not re-measured in this check.
- B02-SH01 phone wipe (OI-6) and B02-SH04 footfall cues at local 24/40: re-check on the draft after R1-21 and R1-04.

## Round 2 (viewer check of the draft cut, 2026-11-29; 19/21 pass)

| ID | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| R2-01 | B03-SH06 | A-C: arms broken at the end frame (spread hand with no forearm, second hand at chest, elbow behind back); no readable reach for the brush. Failed again after R1-06, so the staging changes | film (staging), then boss | staging decided `BOARD-R3` (part a front-on, no turn; CAM-BRUSH insert with hand entering); boss **built, stills checked** (r3-fin; hand enters local 80 not 78; tumbler rock ±3° not built; thumb hidden on the fist top) |
| R2-02 | B04-SH04 | R-C/A-C: Mom is never seen sipping (glass held at chest, half behind Mint's sleeve); Mint's empty hand reads as pointing at Mom; Mom's other arm sticks out to the left edge | film (staging), then boss | staging decided `BOARD-R3` (MOM-TAKE, no step back, glass at chin/lips, sip 2 to the end, both RIGHT arms hang); boss **built, partly met** (r3-fin: MOM-TAKE moved to (−0.40, 0, +0.24), sip tilt 65° not 25°; frame 0 has no Mom and frame 82 is the chin beam by board timing; ~25 px ear/cheek overlap with Mint's hair remains) |

## Round 3 (user, R3 draft review, chat, 2026-11-29)

| ID | Shot | Note (user's words) | Owner | Status |
| --- | --- | --- | --- | --- |
| R3-01 | B01-SH02 (L01 end) | "B01-SH02 เปลี่ยนบทเป็น \"กินน้ำส้มแล้วขม\" แทนได้ไหม หรือเสนอได้" | editor | user picked: L01 "ทำไมแปรงฟันเสร็จ กินน้ำส้มแล้วขม", L02 "แหวะ! อย่างกับกินยา!"; done in draft R3 cut, awaiting user |
| R3-02 | all Mint and Mom shots | "เช็ค แขนของแม่กับลูก ความยาว ต้นแขน แขน การขยับ anatomy ที" | boss | fixed in code, stills checked (build-notes "R3-02 arm anatomy pass"): episode arm bones from the body (Mint 0.268/0.228 m, Mom 0.249/0.212, was 0.281/0.273 both), rest hand at the crotch, sip elbow in, B03-SH01 broken end arm, B01-SH03 raised elbow, B03-SH05 selfie tube; 17 shots need re-render in the next cut; B04-SH01 far arm left open |

## Round 4 (user, R3 draft review, page verdicts + chat, 2026-11-29; draft ok 19/21)

| ID | Shot | Note (user's words) | Owner | Status |
| --- | --- | --- | --- | --- |
| R4-01 | B02-SH03 | "น้ำตาต้อง track ที่ตาตอนมิ้นก้ม" | boss | fixed (Boss, stills; see build-notes "Fix round 4") |
| R4-02 | B04-SH04 | "แขนแม่ anatomy แปลก แม่อยู่หลังลูก ท่อนแขนมัน under หลังลูกได้นะไม่ต้องหลบแบบตอนนี้" | boss | fixed (Boss, stills; see build-notes "Fix round 4") |
| R4-03 | all Mom shots | "เพิ่มริ้วรอยให้แม่หน่อยได้ไหม" | boss | fixed (Boss, stills; see build-notes "Fix round 4") |

## Round 5 (user, R3 draft review, page verdicts, 2026-11-29; draft ok 19/21)

| ID | Shot | Note (user's words) | Owner | Status |
| --- | --- | --- | --- | --- |
| R5-01 | B04-SH02 end | "จังหวะเฟรมนี้ กินน้ำส้มแล้วเหมือนโดนตัดเฟรมไป เพิ่มให้ดู smooth หน่อยได้ไหม เวลาคลิปเพิ่มได้ไม่ติด" | boss (motion), editor (retime) | boss done (stills, build-notes Fix round 5); editor retime separate |
| R5-02 | B04-SH03 start | "จังหวะก่อนเข้าเฟรมนี้ กินน้ำส้มแล้วเหมือนโดนตัดเฟรมไป" | boss, editor | boss done (stills, build-notes Fix round 5); editor retime separate |

Retime fixed by the coordinator (user allows a longer clip): insert 36 frames (1.2 s) at global 1616, in the pause between L16 and L17, all given to B04-SH02. New ranges: B04-SH02 [1528,1652), B04-SH03 [1652,1743), B04-SH04 [1743,1908); total 1908 f = 63.60 s (over VOICE-R2's 63.0 s limit by the user's words).
