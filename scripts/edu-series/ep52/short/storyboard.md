# E52-C01-S01 — EP52 Short, timed scene sheets and shot index

Deliverable: `EDU-EP52-SHORT` · Revision: **`EDU-EP52-BOARD-R8`**, rows **`EDU-EP52-ROWS-R8`** · Status: **ready-for-dev** · Timing: **checked-with-audio** (frames from the measured track; not checked with blockout)
Inputs: script [`EDU-EP52-SCRIPT-R2`](script.md) + fact-check [`EDU-EP52-FACTCHECK-R2`](fact-check.md) (L01–L17, CL01–CL05, F001–F006) · Film brief [`EDU-EP52-BRIEF-R6`](film-brief.md) (VD52-01–13, set plans, sound direction) · voice lock [`EDU-EP52-VOICE-R2`](voice.md) / [voice-measure.json](voice-measure.json) (track `public/narration/EDU-EP52-SHORT-narration-v2.wav`, 62.29 s) · delivery record [delivery.md](../delivery.md) (R2 passed on BOARD-R3 / ROWS-R3; W5.1 changes listed there)
Target: branch `claude/c185-ep52-f245d0` at `8015f623` + uncommitted EP52 files · 30 fps · durationFrames **1869** (62.29 s track = 1868.7 frames, rounded up) · 1080 × 1920 · composition offset 0 (single scene: scene-local = composition-global)
Evidence: runtime unverified · no shot render (look frames only: LF-TAXI r4, LF-STREET look-r2, LF-GUT look-r2) · audio sync: frames = round(track s × 30) from the measure file; word anchors are Whisper onsets ±0.2 s (`est.` marks an anchor read between measured anchors) · user approval: R2 storyboard pass on BOARD-R3 (24/24 ok); R4 retime and the cab-lens changes not yet seen by the user; R6 (user decision 2026-11-29 "ใช้มุมหน้าแทน", delivery record "Side view dropped": no side view of Non) re-stages B02-SH02, B02-SH04, B03-SH01, B04-SH03 and B05-SH02 on the front lens family, not yet seen by the user. Front-lens numbers are Boss's measured W5.2 frames (`out/edu52/looks/w52-final/`, `s6-final/LF-TAXI.png`) and the measured box plate (`s6-final/CK-WINDOW-PLATE-9.png`); R6 numbers that change only f, hy or a pan about the fixed camera of a measured frame are scaled from it and marked `proj.`; no R6 frame rendered.

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP52-BRIEF-R6` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP52-ROWS-R8`, 24 shots, timed (integer frames). Review page: pending |
| Look frames | LF-TAXI `out/edu52/looks/look-r4/LF-TAXI.png` (waist-up; cup grip 0.84 there, 0.80 in R4), LF-STREET `look-r2`, LF-GUT `look-r2`; R6 lens evidence: the measured front stills `out/edu52/looks/w52-final/` (LS-CUP, LS-LEAN, LS-CLOSE, LS-WU) and `out/edu52/looks/s6-final/` (LF-TAXI, CK-WINDOW-PLATE-9), sheet `out/edu52/w52/s7/front-family.png`; evidence in `scripts/edu-series/ep52/build-notes.md` |

## Shot map

Ranges are scene-local frames `[start, endExclusive)` = composition frames.

| Shot | Beat | Range | Frames | Lines | Location / lens | Claims / clues |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 53) | 53 | L01 (first half) | SET-TAXI, CAM-FRONT-WU | F002 (question); ER15 frame 0 |
| B01-SH02 | B01 | [53, 94) | 41 | L01 (second half) | SET-TAXI, CAM-LAP (R8) | CL01 plant |
| B01-SH03 | B01 | [94, 167) | 73 | L02 | INSERT-GUT | F001 (wow 1a) |
| B02-SH01 | B02 | [167, 260) | 93 | L03 | SET-STREET, CAM-KERB | label on |
| B02-SH01a | B02 | [260, 324) | 64 | L03a (NON) | SET-TAXI, CAM-FRONT-WIDE → CAM-FRONT-WU (R8) | CL02 plant |
| B02-SH02 | B02 | [324, 412) | 88 | L04 | SET-TAXI, CAM-LAP (R8) | CL01, CL02 pay |
| B02-SH03 | B02 | [412, 473) | 61 | L05 (NON) | SET-TAXI, CAM-FRONT-LEAN | CL03 plant (question) |
| B02-SH04 | B02 | [473, 531) | 58 | L06 (DRIVER) | BOX insert → SET-TAXI, CAM-FRONT-LEAN end (in-shot cut at local 27, R6) | CL03 plant (`180`) |
| B02-SH05 | B02 | [531, 605) | 74 | L07 (NON) | SET-TAXI, CAM-FRONT-CLOSE | — |
| B02-SH05a | B02 | [605, 663) | 58 | L07a (DRIVER) | SET-TAXI, CAM-MIRROR | CL05 plant |
| B03-SH01 | B03 | [663, 779) | 116 | L08 | SET-TAXI, CAM-FRONT-WU → belly push (R6) → INSERT-GUT | F003, F002 (wow 1b) |
| B03-SH02 | B03 | [779, 816) | 37 | L09 (first part) | INSERT-GUT | F005 |
| B03-SH03 | B03 | [816, 914) | 98 | L09 (second part) | INSERT-GUT | F005 |
| B03-SH03a | B03 | [914, 990) | 76 | L09a (DRIVER) | SET-TAXI, CAM-MIRROR | sets up L10 |
| B03-SH03b | B03 | [990, 1076) | 86 | L09b (NON) | SET-TAXI, CAM-FRONT-WU | sets up L10 |
| B03-SH04 | B03 | [1076, 1199) | 123 | L10 | INSERT-GUT | F006 (wow 2); pays L09a–L09b |
| B04-SH02 | B04 | [1199, 1271) | 72 | L12 | SET-STREET, CAM-KERB | CL04 set-up |
| B04-SH03 | B04 | [1271, 1441) | 170 | L13 (NON) | SET-TAXI, CAM-FRONT-WIDE (3D legs) → CAM-FRONT-LEAN start by local 44 (R7) | CL04 plant |
| B04-SH04 | B04 | [1441, 1505) | 64 | L14 | SET-TAXI, CAM-FRONT-WU | CL04 pay |
| B04-SH04a | B04 | [1505, 1582) | 77 | L14a (NON) | SET-TAXI, CAM-FRONT-LEAN (seated start values) | CL04; sets up L15 |
| B04-SH05 | B04 | [1582, 1709) | 127 | L15 | INSERT-GUT | F004 (wow 3) |
| B05-SH01a | B05 | [1709, 1747) | 38 | L16a (NON) | SET-TAXI, CAM-FRONT-LEAN | CL03 callback |
| B05-SH02 | B05 | [1747, 1839) | 92 | L17 (DRIVER) + hold | BOX insert → SET-TAXI, CAM-FRONT-LEAN end (in-shot cut at local 20, R6) | CL03 pay |
| B05-SH02a | B05 | [1839, 1869) | 30 | hold, end | SET-TAXI, CAM-MIRROR | CL05 pay (picture only) |

Cuts sit in the 0.26 s gaps between lines, 3–5 frames before the next line's first sound, except B01-SH01 → SH02 (inside L01's pause, frames 50–57), B03-SH02 → SH03 (inside L09's pause, frames 813–820) and B05-SH01a → SH02 (on L17's first sound, frame 1747, over the end of L16a). **In-shot cuts (R6):** B02-SH04 local 27 (global 500) and B05-SH02 local 20 (global 1767) cut from the BOX insert to Non inside the shot module (Boss); they are not timeline cuts and change no range.

**Dialogue staging.** Non speaks to the driver in the front lenses (the driver off screen LEFT: he sits on the car's right, which is screen left when we face Non). No shot shows Non in profile (R6). The driver never turns: a voice over the box insert and Non's lean frame (L06, L17) or his eyes in the rear-view mirror (CAM-MIRROR) for L07a, L09a and the end of the hold. Each exchange cuts on the speaker change.

## Cast and continuity

- **NON** `man-parted + new: office-shirt`, cup in his **RIGHT** hand in every shot. Day 1: pale-sick tint and sweat in B01 (flash-forward; label off) and from B02-SH03 local 0 on (R6: the drain falls off screen during the B02-SH02 cup insert); normal skin in B02-SH01 and B02-SH01a. Day 2: normal skin and smug (B04-SH02–SH03) → pale from B04-SH04 local 12 → B05.
- **Places:** café door → taxi rear-left seat NON-SIT (B02-SH01a, B02-SH02) → NON-LEAN (B02-SH03 → SH05) → NON-SIT clutching (B03-SH01, B03-SH03b) → day 2 NON-SIT (B04-SH03 → SH04a) → NON-LEAN (B05-SH01a → SH02).
- **Poses (brief: set plans, R4):** NON-SIT hip (0.00, 0.54, −0.36) facing +x; front-lens cup grip (+0.21, 0.80, −0.26), belly hand (+0.13, 0.78, −0.45), right elbow pole (0.25, −1, 0.08), legs not painted (except B04-SH03 local 0–43, R7). NON-LEAN hip (+0.10, 0.54, −0.32), torso 20° forward and 5° toward the driver, head top (+0.32, 1.44, −0.26), eye (+0.40, 1.22, −0.26), mouth (+0.43, 1.09, −0.26), chin (+0.41, 1.00, −0.26), cup grip (+0.36, 0.80, −0.20), belly hand (+0.24, 0.78, −0.40). A pose change (SIT ↔ LEAN) is one eased blend of hip, torso pitch and both hand targets; the arms are re-solved every frame (hand-drawing section 8.3). No side view of Non (R6); no legs painted on any cab lens.
- **Gaze sides.** Front lenses: the driver is off screen LEFT, Non's eyes 15° screen left of the lens; the mirror is just above the lens, a little screen left.
- **The cup.** Day 1 almost full (coffee at 88 % of the cup height) in B01 and B02, unchanged by the two sips. Day 2 the same cup with a white `DECAF` sticker facing the lens. Straw: black, **0.035 m above the lid** (R4, cup52), leaning 15° toward Non's chest.
- **DRIVER** `man-crop + driver-shirt`, grey temples, hands on the wheel at 10 and 2; seen only in the mirror (brows to nose bridge, mirrored) and as a dark silhouette through the rear glass in the street shots.
- **Countdown box** (SP-1, low, angled, beside Non's door; `countdown.ts`). Day 1: blank (lamp disc only) until frame 482, then `180`, one less every 30 frames (`180 − floor((f − 482) / 30)`); shown only in B02-SH04 local 0–26 (BOX insert). Day 2: blank until frame 1749, then `180 − floor((f − 1749) / 30)`; shown in B05-SH02 local 0–19 (BOX insert).
- **Taxi:** at the kerb by the café (B02-SH01, B04-SH02); pulling away (B02-SH01a); at the stop line (every other cab shot). Same garland, same roof sign both days.
- **Light:** the same bright morning both days; no change inside a day.
- **Label** `เรื่องสมมุติ` from frame 167 (B02-SH01 local 0) to the end, including the cutaway shots (VD52-08, Q1). Off in B01 [0, 167).
- **Props and hands:** cab shots five-finger `Hands3D`; street mittens; the dispatcher mittens. Laptop bag on Non's LEFT shoulder on the street; on the middle of the rear seat (−0.05, 0.62, +0.10) from B02-SH01a local 14.

## Shared: staging, clocks, captions, sound

- **Staging frame:** the brief's [set plans](film-brief.md#set-plans-metres-estimates-measured-frames-win) (Oₜ cab, Oₛ street, board space D; yaw in degrees, kit convention; orbit camera = pivot + r · (−sin yaw, 0, cos yaw), y = eye; `camFront`/`camStreet` in `src/painted/edu52/`). Transform owner: Boss's shot module for camera and actor anchors; Editor owns only the cuts, captions and audio placement.
- **Clocks:** each block gives `local` frames from the shot's first frame; `global` = scene-local = composition frame. Every camera move eases in-out from local 0 to the shot's last frame unless the block says otherwise (retention camera).
- **Projection check (W5.1).** Every world-space shot was projected through the ycam formula of `src/painted/kit/ycam.ts` (scratch `proj.py`; `scripts/shot-projection.py` has no off-centre principal point for `hy`). Head anchors carry the LF-TAXI r4 calibration (+0.04 m: the measured head top y 70 projects at y 117 from the brief anchors). Numbers marked `proj.` are those; Boss measures the real frames and measured frames win.
- **Captions:** K-cards from the script; ranges below are the VO spans (local frames), Editor aligns and segments under the EC rules (71.4 px). Faces, mouths, the mirror, the box digits and the `DECAF` sticker stay above y 1060; the caption band (about y 1090–1344) may hold laps, the shirt, hands, the cup base and the lower board.
- **Sound:** music family and arc in the [brief](film-brief.md#sound-direction). Beds: `BED-street`, `BED-cab`, `BED-gut`. 38 unique cue IDs (37 shot cues + `TICK-countdown`) and 3 beds; 45 cue placements (each `TICK-countdown` run counted once; the two pats one placement). Every cue is `NEEDS-GEN` unless a library candidate is named; Ton confirms candidates by listening. Music cue IDs (`B01-SH03-pizz`, `B04-SH02-uke`, `B02-SH05-tremolo`) are one continuous part each, with their start and stop frames given in the shots they cross.
- **`TICK-countdown` clock:** day 1 ticks at global 512 + 30n (first tick one second after the flip at 482): audible in B02-SH04–SH05a, muffled under `BED-gut` at 692 (B03-SH01 local 29), silent from the dissolve (global 713) to B03-SH03a, audible again at 932, 962, 992, 1022, 1052; stops at the cut into B03-SH04 (1076). Day 2 ticks at global 1779 + 30n through 1839 (the last tick, on the cut into B05-SH02a).
- **Action lines** follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1 form with arms named by the character's side ([hand-drawing](../../../../.claude/skills/hand-drawing/SKILL.md) section 1); reaches checked against shoulder + 2 × 0.26 m bone. Heights are metres above the road (Oₜ y) in the cab, above the road (Oₛ y; footpath top y 0.15) on the street.

<a id="waist-up-cab-front-shots-r3-user-ครึ่งตัว-delivery-record-lf-taxi-framing"></a>
## Front lens set (VD52-13 waist-up; R4, measured R5)

Thighs and knees stay out of every front frame except B04-SH03 (R7) and, from R8 (user, R3 round 1), B01-SH02, B02-SH01a and B02-SH02, which use 3D seated legs. All lenses are `camFront` orbits in Oₜ; the head-top row is held where it starts by raising `hy` as the camera dollies in (a push that crops from the bottom, not the head).

| Lens | Shots | Start | End (push) | Measured (R5) |
| --- | --- | --- | --- | --- |
| CAM-FRONT-WU | B01-SH01, B02-SH01a, B03-SH01 (start; belly push below), B03-SH03b, B04-SH04 | `CAM_FRONT_WU`: pivot (0.05, 1.00, −0.36), yaw −68, r 0.72, eye 1.12, pitch −6, f 1440, hy 1014 (camera at (0.72, 1.12, −0.09)) | r 0.69, hy 1053 (short push) or r 0.67, hy 1080 (long push); everything else unchanged | **Measured (W5.2, R5 ruling D52-R5-03):** frame 0 hair top 70, jaw ≈ 820; long end hair top 87, jaw ≈ 882 (Film, 1x crop with row lines); straw tip 1477 / 1551 / 1603. Boss's "chin 1086" on the long end is the neck base at the collar, not the jaw: the face is 178 px clear of 1060. R4's "chin ≈ 1015" (anchor model) is retired |
| CAM-FRONT-LEAN | B02-SH03, B05-SH01a; start values held: B04-SH03 (R6, + zoom), B04-SH04a; end values held: B02-SH04 local 27–58, B05-SH02 local 20–92 (R6, + zoom) | pivot (0.08, 1.10, −0.34), yaw −72, r 1.00, eye 1.04, pitch +4, f 1800, **hy 1085** (R5; R4 935) (camera at (1.03, 1.04, −0.03): between the front seats at console height) | pivot (0.34, 1.10, −0.26), yaw −74, r 0.86, hy 1085 (camera at (1.17, 1.04, −0.02)) | **Measured (R5 table = Boss's W5.2 frames, D52-R5-02):** NON-SIT start hair top 220, eye 620, mouth 823, jaw 1019; NON-LEAN end hair top 123, eye 586, mouth 829, jaw 1058 (2 px inside the limit: **no further hy raise on this lens**); straw tip 1467 / 1476; no thigh or knee |
| CAM-FRONT-CLOSE | B02-SH05 | pivot (0.36, 1.20, −0.26), yaw −75, r 0.82, eye 1.10, pitch 0, f 1800, **hy 1050** (R5; R4 900) | yaw −76, r 0.76, **hy 1010** (R5; R4 860) | **Measured (R5):** end hair top 25 (hair cropped by design), eye 496, mouth 744, jaw 976; straw tip 1453 / 1444 |
| CAM-FRONT-WIDE (R7) | B04-SH03 local 0–43, with 3D seated legs (`LEGS_RELAX`) | `B04_SH03_PUSH_LENS` start: pivot (0.05, 1.00, −0.36), yaw −80, r 1.75, eye 1.30, pitch −16, f 1800, hy 860 | CAM-FRONT-LEAN start values at local 44, smoothstep in-out | **Measured (Boss LEGS-PUSH stills):** whole seated man, shoes in frame at local 0; legs leave the frame between local 38 and 40; local 44 equals the R6 frame. Caption band (luma, `caption-zone.py`): mean 0.35 / p95 0.65 at local 0, over the trouser lap |
| CAM-LAP (R8) | B01-SH02, B02-SH02, with 3D seated legs | pivot (0.20, 0.62, −0.34), yaw −78, r 1.05, eye 1.50, pitch −40, f 2300, hy 790 | yaw −76, r 1.00, hy 775 | **Proj.** (`short/r3/proj-lap.ts`; fixlist R2-02, not yet built): chin above the frame, cup 348–682 at the start, shoes whole |
| CAM-CUP (retired R8) | none | pivot (0.21, 0.82, −0.26), yaw −62, r 0.40, eye 0.84, pitch −2, f 1400, hy 580 | yaw −58, r 0.35 | **Measured (R5, Film on LS-CUP-START/END):** straw tip ≈ y 260 / 230, cup and hand end ≈ y 920; the caption band holds only the shirt hem and the trouser waistband. Boss's "straw 1175 / 1230" read the dark waistband row, not the straw: pass, no change (D52-R5-04) |
| CAM-FRONT-WU-BELLY (R6) | B03-SH01 | The CAM-FRONT-WU frame, then a pan and zoom about the fixed WU camera Oₜ (0.718, 1.12, −0.090) (`panLensAt`, ease-in). Local 0 key: `yaw −68, r 0.72, pitch −6, f 1440, hy 1014` | Local 44 key: `yaw −60.9, r 0.72, pitch −6, f 3456, hy −222` (yaw sign: the 7.1° turn that brings the hand from x 720 to x 540; Boss confirms it on the still) | **Measured start** (= LF-TAXI, Film with a 100 px grid, `out/edu52/w52/s7/lftaxi-grid.png`): belly hand x 560–880, y 1470–1710, centre (720, 1590); trouser waistband top y ≈ 1840. **Proj. end** (f / hy / pan only, so the end frame is a sub-rectangle of the start frame at 2.4×: x ≈ 495–945, y ≈ 1111–1911): hand centre (540, 1150), ≈ 770 px wide; waistband from y ≈ 1740 to the bottom; nothing below the start frame's bottom enters on any frame (the bottom edge maps to start y ≤ 1911) |
| BOX insert (R6) | B02-SH04 local 0–26, B05-SH02 local 0–19 | The S6 BOX key held, no pan: camera Oₜ (−0.30, 0.85, 0.55), `yaw 3.5, r 0.95, pitch +8, f 2300, hy 950` (`BOX_KEY` in `set-taxi.ts`; plate CK-WINDOW-PLATE-0/-9). Non not in frame | — (held) | **Measured (Film, CK-WINDOW-PLATE-9 with a 100 px grid, `out/edu52/w52/s7/box-grid.png`):** digits `180` x 476–936, y 510–870 (≈ 360 px tall, ≈ 90 px on a 270 px sheet); the dark post x ≈ 280–400, 76 px clear of the `1`; belt row y ≈ 930–960, ≥ 60 px below the digits; the box sits above y 1060 and the caption band holds the door. **Open (Boss):** a red patch left of the post at x ≈ 240–300, y ≈ 700–810: a stray lit cell or bloom; remove it if it reads as a fourth digit. Non's back of head is at x ≥ 1087 on this key (7 px outside the right edge): no Non pixel may show |

Physical cheat (recorded): CAM-FRONT-LEAN and CAM-FRONT-CLOSE stand where the front seat backs' inner edges and the console are; neither is drawn (the horizontal field at f 1800 is ±0.30 m at 1 m, so the seat backs at z ±0.20, 0.35 m from the lens, fall outside it). The camera retreats 0.14 m as Non leans 0.27 m toward it, so the lean reads as Non coming closer (head 1.15× larger) while he stays centred.

**R5 rulings on Boss's W5.2 S3 findings (Film, stills `out/edu52/looks/w52-final/` and `-clean/` viewed; sheet `out/edu52/w52/w52-final-sheet.png`; row-line crops in the session scratchpad, not kept).**
- **D52-R5-02 — hy +150 on CAM-FRONT-LEAN and CAM-FRONT-CLOSE: accepted.** The kit card's head stands higher than Film's anchor model; at the board's hy the head floated 195 px above the table and the straw sat in the band. Measured frames win: the table above now holds the measured rows. The LEAN head-top and eye/mouth misses (45–63 px higher than R4's table) are accepted: the head reads larger and higher, the hair is never cut on the LEAN frames, the logo is clear. Limit: LEAN end jaw 1058, so this lens takes no further hy raise.
- **D52-R5-03 — WU long-end "chin 1086": not a fault.** The measured jaw is ≈ 882 (frame 0 ≈ 820). `measure.py`'s centre-column skin scan runs down the neck to the collar on the WU frames. Boss: use the jaw ink line, not the skin bottom, for the face rule.
- **D52-R5-04 — CAM-CUP straw "in the band": not a fault.** The straw tip is at ≈ y 260 / 230. The scan read the trouser waistband.

**R5 rulings on Boss's W5.2 S5 findings (sheets `out/edu52/w52/s5/s5-sheet.png`, `s5-r4-sheet.png` viewed).**
- **D52-R5-05 — LS-DRIVER-MIRROR: accepted as built.** The mirror is the board's size; its centre sits 35–113 px higher (y 527–605), which leaves more room above the caption. The garland hangs from the housing, so it starts higher (≈ 670–730), and its tassel touches the band top (1090) with the caption clear. The reflection is drawn in screen space, which is fine because the face is symmetric and the eye states set the gaze side. The caption over the bright windscreen (mean 0.61) reads with its outline on the sheet: no darker street. Editor checks it once more on the draft cut (B02-SH05a, B03-SH03a, B05-SH02a). The board's mirror numbers (≈ 770 × 220 at (540, 640), garland 860–1080) are superseded by Boss's measured values in build-notes.
- **D52-R5-06 — LS-COUNTDOWN digit hardening: accepted.** Cells 0.24 / gap 0.09, stroke 0.06 m, bloom 1.6×. At the old spacing `180` read as one red block through the glass (s5-r3); r4 reads at 270 px. The box keeps its look.
- **D52-R5-07 — CK-WINDOW box width (x 84–432 at f 950):** resolved by the side lens set's pan reveal (B02-SH04, B05-SH02); **superseded R6** by the BOX insert (D52-R6-02). The box no longer shares the frame with Non's head.
- **D52-R5-08 — cab bed (Ton):** `BED-cab` runs under B04-SH04 and on under B05-SH02a, fading out at local 18–24 there; the film ends on 6 frames of silence. Written into those Sound lines.

**R6 rulings (Film, 2026-11-29; user decision "ใช้มุมหน้าแทน", delivery record "Side view dropped").**
- **D52-R6-01 — no side view of Non.** The five former side shots use only lenses and poses that measured front stills already prove: B02-SH02 CAM-CUP (LS-CUP-START/END); B02-SH04 and B05-SH02 the BOX insert (CK-WINDOW-PLATE-9), then CAM-FRONT-LEAN end values (LS-LEAN-END); B03-SH01 CAM-FRONT-WU (LF-TAXI) with a pan and zoom inside that frame; B04-SH03 CAM-FRONT-LEAN start values (LS-LEAN-START). Every new number is an f, hy or pan change of a measured frame (`proj.`): no new camera position and no new body angle. New motion inside the shots is limited to a hand or the cup moving ≤ 0.12 m from a proven grip, eye states and expressions. R5's leg-free profile actions (sip at the lips, shoulder clench, hand climb to the stomach, chin up) are retired with the lens.
- **D52-R6-02 — the countdown reads through a cut, not through the front lens.** The box at SP-1 sits 54° off the CAM-FRONT-WU axis and 52° off the CAM-FRONT-LEAN end axis; the half fields are 20.6° and 16.7°. No front lens sees it through the kerb-side glass, and aiming a lens at that window turns Non to three-quarter or profile. The box beat is therefore an in-shot hard cut to the BOX insert (built and measured in S5/S6), then back to Non. The pan (SB06) is not needed.
- **D52-R6-03 — neighbours.** B02-SH01a WU (eye level, waist-up) → B02-SH02 CUP (insert, no face) → B02-SH03 LEAN (low, chest-up, leaning in) → B02-SH04 BOX insert, then the LEAN end held (an insert-return: the box sits between) → B02-SH05 CLOSE → B02-SH05a MIRROR → B03-SH01 WU pushing to the belly hand → board. B04-SH02 KERB → B04-SH03 LEAN start (low, chest-up) → B04-SH04 WU. B05-SH01a LEAN → B05-SH02 BOX, then the LEAN end with a zoom → B05-SH02a MIRROR (the day-1 pattern repeated by design, CL03 callback). No two adjacent shots share a framing. B02-SH02 lands on the cold open's cup frame (B01-SH02) on purpose: the story catches up with the opening.
- **D52-R6-04 — Boss S6 open items.** (1) Side head crop and the B03-SH01 pan/zoom split: closed, the side lenses are retired. (2) Shot-build items: the B02-SH02 face drain and clench are now off screen (the cup insert holds the belly; B02-SH03 opens pale); the B04-SH03 wink stays, on the front lens; chin-down is replaced by eyes down; the sip with `FaceState.bite` (AN16) is in no frame now (the straw leaves the top of the insert), so it is not built; the B05-SH02 stills are covered by LS-LEAN-END and CK-WINDOW-PLATE-9. (3) Archive `out/edu52/looks/s6-*` and `out/edu52/w52/s6/` to the store as the record of the dropped decision: still open (Boss). (4) The kit README line for `armShade.join`: still open for kit intake (the front lenses use it). `Arm.overFore`, `nonRig({side})`, `lHang`, `NON_LEAN_SIDE`, `SIDE_SHOULDER_X`, `camSide` and the `SIDE_LENS` entries are used by no shot: Boss may remove them. Keep `panLensAt` and `BOX_KEY`.
- **D52-R6-05 — block cameras brought to the measured table.** The B02-SH03, B04-SH04a and B02-SH05 Camera lines still carried R4's hy (935, 935, 900 → 860). They now give the R5 measured hy (1085, 1085, 1050 → 1010) that `set-taxi.ts` already uses. **Consequence for Boss to measure (B04-SH04a):** R4's thrust projection was made at hy 935, where the cup and hands matched the anchor model, so at hy 1085 the DECAF sticker lands at about y 1147, inside the caption band (1090–1344), with the cup base at about 1350. If the shot still confirms it, Film's proposed fix is the thrust target (+0.48, 1.12, −0.16) (sticker at about y 955 proj.; reach 0.82 × the 0.52 m arm). This fix is not yet in the B04-SH04a block; Film rules on the still.

<a id="seated-read-on-the-side-lenses-r4"></a>
## Side lens set (retired R6; was R5 D52-R5-01)

**Retired (R6, user decision 2026-11-29 "ใช้มุมหน้าแทน", delivery record "Side view dropped").** No shot uses CAM-SIDE-WU, its B04-SH03 variant or CAM-SIDE-LEAN-WU, and no shot shows Non in profile. The side waist-up stills (`out/edu52/looks/s6-final/` B02-SH02, B02-SH04-L40, B03-SH01, B04-SH03; sheet `out/edu52/w52/s6/s6-final-sheet.png`) failed: hair cropped, flat torso, broken arm chain. The R5 profile anchors, side lens table, pan reveal and checks SB01–SB07 are withdrawn (Git history, `EDU-EP52-BOARD-R5`). The R4/R5 box analysis still stands as a reason: no lens keeps the box beside Non's head at a waist-up scale, and no front lens sees the box at all (D52-R6-02), so the box is a cut. What stays from S6: `panLensAt` (the B03-SH01 belly push), `BOX_KEY` with its plate CK-WINDOW-PLATE-0/-9 (the BOX insert), and the kit shoulder join `armShade.join`.

## Shot blocks

### B01-SH01 — frame 0: Non in the taxi, pale, a black iced coffee and a hand on his belly

- **Range and clocks:** [0, 53), 53 frames; local = global.
- **VO + captions:** NARR "ทำไมกินกาแฟแล้วปวดอึ…" local 1–50 (anchors: "กาแฟ" 14, "ปวดอึ" 31). K01 local 0–53.
- **Direction:** waist-up close, front three-quarter, Non big and bright in the back seat. Frame 0 holds the whole problem: pale-sick face, sweat beads on the temple and upper lip, wide eyes, a tight polite smile, the black iced coffee low in front of his stomach in his RIGHT hand (screen left), his LEFT hand flat on his belly (screen right), the bright street in the window behind his shoulder. On the gurgle his shoulders rise and his eyes drop to his belly. Label off.
- **Staging (Oₜ, m):** NON-SIT; cup grip (+0.21, 0.80, −0.26), belly hand (+0.13, 0.78, −0.45), legs not painted. Local 31–37: shoulders lift 0.03 m (ease-out), held to the end. Local 33–39: eyes from the lens to the belly (head pitch 8° down by local 41).
- **Action line:** `NON sits clenched in the back seat holding the coffee: weight on the seat, RIGHT hand grips the cup round its middle at 0.80 m low in front of the stomach (elbow down by the ribs, palm toward his midline), other arm bent with the LEFT hand flat on the belly at 0.78 m, looks at the lens, then down at his belly on "ปวดอึ"`.
- **Camera:** CAM-FRONT-WU, local 0 → 53: `cam: orbit pivot (0.05, 1.00, −0.36), yaw −68, r 0.72→0.69 m, eye 1.12, pitch −6, f 1440, hy 1014→1053`. Frame 0 = LF-TAXI r4 apart from the cup (grip 0.04 m lower).
- **Look:** LF-TAXI; coffee near-black with amber light through the cup; the window one value step brighter than the cab.
- **Sound:** `BED-cab` from local 0 (idle hum through the floor, AC fan, street muffled through glass). `B01-SH01-slurp` local 0: a short sharp straw slurp cut off, plastic straw in an almost-full iced drink, close and dry, 0.4 s, a guilty little noise; candidate `foley_slush-straw-slurp-cutoff_01`. `B01-SH01-gurgle` local 31: a low wet stomach growl that swells and rises at the end like a question, close, 1.2 s (ends global 67, across the cut), cartoon not medical; NEEDS-GEN (master gurgle).
- **Mix intent:** VO on top, no music.
- **Cut:** hard cut at 53, inside the pause after "ปวดอึ…".
- **Build:** hard — Non's seated rig with five-finger hands, pale tint, 3D cup. Start from: `src/painted/edu52/set-taxi.ts` (`paintCabBack`, `nonRig`, `paintNonSeated`, `CAM_FRONT_WU`), `cup52.tsx`, `look.tsx` `LF-TAXI`; kit `Hands3D`; `man-parted + new: office-shirt, P31 seated, worried (wide eyes, wavy mouth, sweat)`.
- **Entry → exit:** frame 0 pale face at the lens, cup low, hand on belly → shoulders up, eyes on the belly.
- **Acceptance:** local 0 at 270 px: face, dark coffee and belly hand read; eyes and mouth above y 1060; the picture moves before local 45; no milk in the coffee; straw tip below y 1344 (caption band) on every frame.

### B01-SH02 — "แค่ไม่กี่อึกเอง": the cup is almost full

- **Range and clocks:** [53, 94), 41 frames; local 0 = global 53.
- **VO + captions:** NARR "แค่ไม่กี่อึกเอง" local 4–34 ("ไม่กี่" 6, "อึกเอง" 15). K02 local 0–41.
- **Direction:** (R8) wide lap insert, chin to shoes, no face: Non seated on the back seat with 3D legs (knees together, feet on the floor), the clear cup of black iced coffee in his RIGHT hand at the lap, almost full, his LEFT palm flat on the belly. On "อึก" the hand squeezes once, the ice clicks, the straw wobbles.
- **Staging (Oₜ):** cup grip (+0.21, 0.80, −0.26) (= B01-SH01); coffee level 88 % of the cup height. Squeeze local 15–19 (fingers close 2 mm, cup wall dents 1 mm, back by local 23); ice shift local 16; straw wobble ±3° local 17–27, damped.
- **Action line:** `NON squeezes the cup: weight on the seat, RIGHT hand wraps the cup with four fingers in front and the thumb toward his chest at 0.80 m, squeezes once on "อึก", other arm bent with the LEFT hand flat on the belly at 0.78 m, looks down at the cup (head out of frame)`.
- **Camera:** CAM-LAP (`CAM_LAP`), local 0 → 41 eased in-out: `cam: orbit pivot (0.20, 0.62, −0.34), yaw −78→−76, r 1.05→1.00, eye 1.50, pitch −40, f 2300, hy 790→775`. Legs `LEGS_TENSE` for the whole shot (`legs-trial.ts`).
- **Look:** five-finger `Hands3D` toon hand with ink hull; the cup a 3D mesh with clear plastic, dark liquid and light on the beads.
- **Sound:** `BED-cab` continues. `B01-SH02-gulp` local 15: a tiny dry throat gulp, close, 0.25 s, nervous; NEEDS-GEN. `B01-SH02-ice` local 16: two or three ice cubes clicking in a plastic cup, light, 0.3 s; NEEDS-GEN. Bed only from local 34 to the cut.
- **Mix intent:** drop into the half-beat before "ทั้งที่".
- **Cut:** hard cut at 94 (2 frames before L02).
- **Build:** hard — five-finger grip close-up with a squeeze. Start from: `cup52.tsx`, kit `Hands3D` cup grip (hand-drawing section 6 close-shot kit), `nonRig` targets.
- **Entry → exit:** still cup → squeeze, ice click, straw settling.
- **Acceptance:** at 270 px the coffee reads black and nearly full and the man reads as seated, both shoes whole; no face, neck skin or shoulder top in frame; thumb check passes (hand-drawing section 7).

### B01-SH03 — "ทั้งที่กาแฟ ยังไปไม่ถึงลำไส้ใหญ่เลย": the coffee is still in the stomach

- **Range and clocks:** [94, 167), 73 frames; local 0 = global 94.
- **VO + captions:** NARR "ทั้งที่กาแฟ ยังไปไม่ถึงลำไส้ใหญ่เลย" local 2–68 ("ยังไปไม่ถึง" 20, "ลำไส้ใหญ่" 37). K03 local 0–20, K04 local 20–73.
- **Direction:** the cutaway's first appearance: close on the stomach with the dark coffee pool settling, then the window pulls back along the coil to show the colon framing it; it ends on the whole torso with the coffee a small dark patch at the top and the colon dim. The colon's lowest bend stays below the frame. The dispatcher's post is empty. Label off.
- **Staging (board D, px, y down; depth: fixed plane; layers: field, organs, coffee, post):** window `centre (650, 400), zoom 2.2` → `centre (540, 760), zoom 1.15` over local 4–60, eased, hold to 73. Pool ripple local 0–12; colon value −15 % until B03-SH01.
- **Camera:** picture-stage window over the board (layer transform, no world camera).
- **Look:** LF-GUT family.
- **Sound:** `BED-gut` in at local 0 (low, round, slow inside-body room tone, no heartbeat). `B01-SH03-drip` local 2: one soft liquid plop as the pool settles, 0.2 s; NEEDS-GEN. `B01-SH03-pizz` starts local 20: the sneaky pizzicato figure, two-note tiptoe, 120 bpm, light; NEEDS-GEN (the score's first entry; runs to B02-SH02 local 15).
- **Mix intent:** lift (music enters).
- **Cut:** hard cut at 167 to the street.
- **Build:** easy — board state and one window move. Start from: `src/painted/edu52/gut-board.ts`, `look.tsx` gut states.
- **Entry → exit:** stomach close → whole torso, coffee still at the top.
- **Acceptance:** at 270 px stomach → coil → colon reads; no coffee below the stomach outlet; no parcel.

### B02-SH01 — "นนท์ ซื้อกาแฟดำเย็น ขึ้นแท็กซี่" (label on)

- **Range and clocks:** [167, 260), 93 frames; local 0 = global 167.
- **VO + captions:** NARR "นนท์ ซื้อกาแฟดำเย็น ขึ้นแท็กซี่" local 4–88 ("กาแฟดำเย็น" 20, "ขึ้น" ≈ 56 est., "แท็กซี่" 65). K05 local 0–56, K06 local 56–93.
- **Direction:** bright morning street from the footpath behind the taxi. Non has just stepped out of the corner café (its awning and cup sign at the left edge) with the black iced coffee in his RIGHT hand and the bag on his LEFT shoulder, bright and in a hurry; the green-and-yellow taxi rolls in from the right edge (it passes the lens) and stops at the kerb; he opens the rear door on "ขึ้น" and ducks in on "แท็กซี่". Normal skin. Label on from local 0.
- **Staging (Oₛ, m):** Taxi centre x −26.0 → −22.53 (R8: the kit sedan's rear door is the one he opens, x −23.00 to −23.99) at z −0.95 over local 0–30, same ease-out. NON-WALK (profile, `view: 'right'`, mittens): (−22.4, 0.15, −3.9) local 0 → (−23.0, 0.15, −2.6) local 20 (= LF-STREET) → (−23.5, 0.15, −2.2) local 45, heading (−0.35, 0.94), stride 0.7 m; stops local 45. LEFT mitten to the rear-door handle (door a 0.31, y 0.90, `taxiDoorPoint`) local 45–50, then on the door's inner rear edge as it opens; door opens 0 → 60° local 50–62; one step in local 58–68, legs hidden under the open door's bottom edge from 66; Non turns into the car and ducks local 64–84 (head below the roof line by local 80, gone behind the door by 84); door swings shut local 84–88.
- **Action line:** `NON walks to the taxi carrying the coffee: weight shifting foot to foot, RIGHT hand holds the cup at 1.12 m in front of the chest, LEFT hand on the bag strap at the LEFT shoulder, looks at the taxi`; then `NON opens the rear door: weight on the LEFT foot, LEFT hand pulls the door handle at 0.95 m, RIGHT hand keeps the cup up, looks at the seat`.
- **Camera:** CAM-KERB (build-notes LF-STREET T1; the R3 lane lens put the bonnet over Non), local 0 → 93: `cam: orbit pivot (−23.6, 0.95, −2.4), yaw 104→102, r 4.3→4.0 m, eye 1.40, pitch −3, f 1350, hy 860` (lens on the footpath at Oₛ (−27.77, 1.40, −3.44), looking +x). Measured on LF-STREET look-r2: Non lead ≈ 494 px at local 20 (≈ 525 px at the end of the push; street exception ≥ 520 px reached only at the end, recorded).
- **Look:** LF-STREET; low warm sun on the shopfronts; signs icons only; `TAXI` the only word.
- **Sound:** `BED-street` (traffic hum, motorbikes near and far, a far bus air brake, birds faint). Pizzicato walks on. `B02-SH01-taxi` local 0: a small sedan braking to a stop at walking pace, a light brake squeak at the end (local ≈ 26), outdoor, 1.0 s; NEEDS-GEN. `B02-SH01-door` local 50: a solid sedan door opening (handle click, local 50) then thunking shut (local 88), close, outdoor, 1.4 s; candidate `foley_car-door-open-close_01` if Ton can place the thunk 38 frames after the click.
- **Mix intent:** steady (music walking).
- **Cut:** hard cut at 260, 4 frames after the thunk; the thunk's tail runs into the cab.
- **Build:** hard — walk cycle and door business. Start from: `src/painted/edu52/set-street.ts` (`camStreet`, `paintStreetSet`, `paintTaxi`, `paintNonWalking`), `look.tsx` `LF-STREET`; kit `sedan.ts` `paintCarExterior`, `props.ts` `paintShoulderBag`, `layerMotion` walk.
- **Entry → exit:** Non out of the café, taxi rolling in at the right edge → door shut, Non inside.
- **Acceptance:** at 270 px Non, the dark cup and the green-yellow taxi read; no readable word except `TAXI`; label from local 0; Non never covered by the taxi before local 45; (R8) the taxi end reads as a car tail (tail lamp, bumper; fixlist R2-01) and the opened door is the one against the rear wheel.

### B02-SH01a — NON "สีลมครับพี่… ประชุมเก้าโมง"

- **Range and clocks:** [260, 324), 64 frames; local 0 = global 260.
- **VO + captions:** NON "สีลมครับพี่… ประชุมเก้าโมง" local 5–59 ("สีลม" 5, "ประชุม" 31, "เก้าโมง" ≈ 39 est.). K06a local 0–64.
- **Direction:** (R8) wide front frame with 3D seated legs, then a push in to the waist-up frame. The minute before: normal skin, a bright easy smile, the cup low in his RIGHT hand. He has just landed: his LEFT hand slips the bag strap off his LEFT shoulder, swings the bag over his lap and drops it onto the seat on his right, then rests on his LEFT thigh. He turns his head toward the driver (off screen LEFT) on "สีลมครับพี่", then settles back on "ประชุมเก้าโมง" with a small satisfied nod and lifts the cup an inch. The café front slides away in the window.
- **Staging (Oₜ):** NON-SIT, normal skin, legs `LEGS_SIT`. Bag (R8, Boss R3 round 1): grip (0.05, 1.00, −0.50) local 0 / (0.17, 0.90, −0.42) 4 / (0.22, 0.80, −0.30) 8 / (0.20, 0.76, −0.17) 12, released 14, arc (0.06, 0.72, 0.00) 16 → (−0.25, 0.74, 0.17) 19, stays drawn on the seat with a contact shadow (fixlist R2-03). LEFT palm to the LEFT thigh (0.21, 0.695, −0.462) local 13–20. Head turn, sit-back, cup lift and window slide as R4: turn 15° toward +z local 3–9, back 28–34; sit back local 31–43; cup grip y 0.80 → 0.84 local 39–47; street slides 1.5 m toward −x over local 0–64.
- **Action line:** `NON drops his bag on the seat: weight on the seat, LEFT hand slips the strap off the LEFT shoulder at 1.00 m and swings the bag over his lap to the seat on his right, RIGHT hand holds the cup low at 0.80 m, looks toward the driver (screen left of the lens, 15° off)`; then `NON sits back pleased: weight on the seat, RIGHT hand lifts the cup to 0.84 m, other arm resting with the LEFT hand on the LEFT thigh, looks at the lens`.
- **Camera:** (R8) hold CAM-FRONT-WIDE local 0–20: `pivot (0.05, 1.00, −0.36), yaw −80, r 1.75, eye 1.30, pitch −16, f 1800, hy 860`; ease in-out local 20–52 to `yaw −68, r 0.69, eye 1.12, pitch −6, f 1440, hy 1053` (CAM-FRONT-WU short-push end); held to 63 (`B02_SH01A_LENS`, `B02_SH01A_PUSH`).
- **Look:** LF-TAXI set and light; normal skin; expression `talk` then `smug` (light).
- **Sound:** `BED-cab` in at local 0. `B02-SH01a-meter` local 0: a short electronic taxi-meter beep, 0.2 s; candidate `electric_monitor-beep-calm_01`. `B02-SH01a-pull` local 0: a small sedan pulling away from the kerb heard from inside, engine rising gently, 1.5 s; NEEDS-GEN. Pizzicato continues and brightens: a light upward figure at local 39 ("เก้าโมง").
- **Mix intent:** lift (the last moment Non is fine).
- **Cut:** hard cut at 324 to the cup insert (R6).
- **Build:** hard — bag-off-the-shoulder arm business and the sit-back. Start from: `set-taxi.ts` (`nonRig`, `paintNonSeated`, `CAM_FRONT_WU`, `paintStreetBeyond`), kit `props.ts` `paintShoulderBag`.
- **Entry → exit:** Non just landed, bag on shoulder → bag gone to the seat, sitting back pleased, street moving.
- **Acceptance:** at 270 px a seated man with legs and shoes at local 0 and healthy skin; the bag visibly leaves his shoulder and ends on the seat beside him; the head turn reads toward someone off screen left; the window street moves; the push lands on the waist-up frame by local 52.

### B02-SH02 — "จิบไปสองอึก… ท้องขอเรียกประชุมด่วนก่อน"

- **Range and clocks:** [324, 412), 88 frames; local 0 = global 324.
- **VO + captions:** NARR "จิบไปสองอึก… ท้องขอเรียกประชุมด่วนก่อน" local 5–83 ("สองอึก" 15, "ท้อง" 36, "เรียกประชุม" 50). K07 local 0–36, K08 local 36–88.
- **Direction:** (R8) the B01-SH02 lap frame (CAM-LAP, chin to shoes, no face), now in story time. On "จิบไปสองอึก" the cup lifts twice, a little (it stays in frame; the sips are heard), the coffee level unchanged (CL01 pay). Then the gurgle: the cup jolts and stops, the LEFT palm presses into the belly and the knees draw in. His face drains off screen; we meet it pale on the cut to B02-SH03.
- **Staging (Oₜ):** NON-SIT, front-lens grip. Cup lifts 0.03 m twice at local 8–13 and 16–22 (the former fallback, as built); jolt local 36–38, held. Coffee at 88 % throughout. LEFT palm on the belly (+0.13, 0.78, −0.45), clutch local 36–42 (press 0.015 m, slide 0.02 m down, held). Legs `LEGS_SIT` → `LEGS_TENSE` local 36–46, thigh-top plane unlit. Face not in frame.
- **Action line:** `NON sips the coffee: weight on the seat, RIGHT hand grips the cup at the lap and lifts it 0.03 m twice, other arm bent with the LEFT palm resting on the belly, looks at the cup (face out of frame)`; then `NON clutches his belly: weight on the seat, RIGHT hand freezes with the cup, LEFT palm presses into the belly and slides down, knees draw in (face out of frame)`.
- **Hand lines:** `NON RIGHT hand, grip on the cup, shows back, fingers screen right` (thumb behind the cup, as on the measured front stills); `NON LEFT hand, flat palm on the belly, shows back, fingers screen left` (thumb on the upper edge).
- **Camera:** CAM-LAP (`CAM_LAP`), local 0 → 88 ease-in-out: `pivot (0.20, 0.62, −0.34), yaw −78→−76, r 1.05→1.00, eye 1.50, pitch −40, f 2300, hy 790→775` (B01-SH02's move, slower).
- **Look:** as B01-SH02 (LF-TAXI light); day-1 cup.
- **Sound:** `BED-cab`. Pizzicato **stops dead** at local 15 ("สองอึก"). `B02-SH02-sips` local 8: two short happy straw pulls (local 8, 16) with a little ice rattle, close, 0.8 s, satisfied; candidate `foley_slush-straw-sip-happy_01` if it has two pulls, else NEEDS-GEN. `B02-SH02-gurgle` local 36: one long rising stomach growl, the master gurgle stretched, wetter at the top, close, 1.6 s (to local 84), alarm in a body; NEEDS-GEN. R6: the sips play with the straw out of frame; the ice rattle carries them.
- **Mix intent:** drop (music stops), the gurgle fills the gap.
- **Cut:** hard cut at 412.
- **Build:** hard — the cup lift (the RIGHT forearm angling up in a front view, re-solved every frame) and the clutch press. Start from: the B01-SH02 build (`CAM_CUP`, `nonRig`, `cup52.tsx`). The lift is the one new arm state: render its still first (local 8) and run the anatomy check before the full shot.
- **Entry → exit:** cup at rest, hand loose → two lifts → cup frozen, LEFT hand clutching.
- **Acceptance:** two small lifts with the cup in frame; coffee level identical; the clutch and knees drawing in read by local 46 with no pop; no face, neck skin or shoulder top in frame; both shoes whole; thumb check on both hands.

### B02-SH03 — "พี่ครับ… ไฟแดงนี้กี่วิ"

- **Range and clocks:** [412, 473), 61 frames; local 0 = global 412.
- **VO + captions:** NON "พี่ครับ… ไฟแดงนี้กี่วิ" local 5–56 ("พี่ครับ" 4, "ไฟแดง" 20, "กี่วิ" 37). K09 local 0–61.
- **Direction:** front close from between the front seats, low (console height). Non slides forward to the cushion edge and leans in toward the driver (off screen LEFT): a tight polite smile over panic, eyebrows up, voice tiny; LEFT hand stays on his belly, RIGHT hand holds the cup low; sweat beads on the temple. The rear window and the street behind him.
- **Staging (Oₜ):** NON-SIT → NON-LEAN over local 0–26 (ease-in-out), held to the end. Cup grip (+0.21, 0.80, −0.26) → (+0.36, 0.80, −0.20); belly hand (+0.13, 0.78, −0.45) → (+0.24, 0.78, −0.40). Eyes 15° screen left of the lens from local 4.
- **Action line:** `NON leans forward to ask the driver: weight on the seat edge with both feet pressing the floor, RIGHT hand holds the cup low at 0.80 m (elbow back by the ribs), other arm bent with the LEFT hand flat on the belly at 0.78 m, looks at the driver (screen left of the lens, eyes 15° off the lens)`.
- **Camera:** CAM-FRONT-LEAN, local 0 → 40 (ease-in-out, follows the lean), then a drift r −0.02 m to local 61: `cam: orbit pivot (0.08, 1.10, −0.34)→(0.34, 1.10, −0.26), yaw −72→−74, r 1.00→0.86→0.84 m, eye 1.04, pitch +4, f 1800, hy 1085` (R6: the R5 measured hy, D52-R6-05). Measured rows in the lens table (LEAN start and end).
- **Look:** as LF-TAXI; front seats not drawn.
- **Sound:** `BED-cab` alone (AC hush, idle hum): near silence. `B02-SH03-creak` local 2: a soft vinyl-seat creak as he slides forward, close, 0.4 s; NEEDS-GEN.
- **Mix intent:** drop (held breath).
- **Cut:** hard cut at 473. B05-SH01a repeats this frame on day 2.
- **Build:** hard — new lean pose and lens. Start from: `set-taxi.ts` (`nonRig` + new NON-LEAN targets, new `CAM_FRONT_LEAN` export), kit P31 seated torso pitch.
- **Entry → exit:** seated, cup low → leaning in, polite smile, eyes screen left.
- **Acceptance:** face and mouth above y 1060 on every frame; no thigh or knee in frame; the lean reads from torso and head (head grows about 1.15×, the rear window behind shrinks); the gaze reads as toward someone off screen left.

### B02-SH04 — "ร้อยแปดสิบครับ": the box flips to 180

- **Range and clocks:** [473, 531), 58 frames; local 0 = global 473.
- **VO + captions:** DRIVER "ร้อยแปดสิบครับ" local 5–54 ("ร้อยแปดสิบ" 9). K10 local 0–58.
- **Direction (R6, box insert then Non; asks the user):** it opens on the BOX insert: through his window, the countdown box on the footpath, blank with the lamp lit; no Non in frame. At local 9 the digits blink on: `180`, as the driver says it. Hard cut at local 27 back to Non on the lean frame B02-SH03 ended on: leaning in, mouth half open, waiting. His eyes widen and his mouth closes into a wobble. `179` (local 39) is heard as the first tick, the box off screen. R5's pan reveal is retired (D52-R6-02).
- **Staging (Oₜ):** local 0–26: the box at SP-1 (Oₜ (0.00, 1.70, −3.0)), face normal (−0.5, 0, 0.87), the 1.4 m box as built in S5. Local 27–58: NON-LEAN (front values: hip (+0.10, 0.54, −0.32), torso 20° forward and 5° toward the driver, cup grip (+0.36, 0.80, −0.20), belly hand (+0.24, 0.78, −0.40)); eyes 15° screen left of the lens (the driver); eyes widen local 30–36; mouth closes to a wobble local 40–50; cup tremble ±1 mm at 8 Hz from local 40.
- **Action line:** `NON leans in frozen: weight on the seat, torso 20° forward, RIGHT hand holds the cup low at 0.80 m (elbow down by the ribs), other arm bent with the LEFT palm on the belly at 0.78 m, looks at the driver (screen left), eyes widen`.
- **Hand lines:** `NON RIGHT hand, grip on the cup, shows back, fingers screen right` (thumb behind the cup, as on the measured front stills); `NON LEFT hand, flat palm on the belly, shows back, fingers screen left` (thumb on the upper edge).
- **Camera:** two set-ups with an in-shot hard cut at local 27 (global 500). Local 0–26: BOX insert held (`BOX_KEY`: camera Oₜ (−0.30, 0.85, 0.55), yaw 3.5, r 0.95, pitch +8, f 2300, hy 950); measured (CK-WINDOW-PLATE-9): digits x 476–936, y 510–870, post 76 px clear, belt ≥ 60 px below. Local 27–58: CAM-FRONT-LEAN end values held `cam: orbit pivot (0.34, 1.10, −0.26), yaw −74, r 0.86, eye 1.04, pitch +4, f 1800, hy 1085` (camera Oₜ (1.17, 1.04, −0.02)); measured (LS-LEAN-END): hair top 123, eye 586, mouth 829, jaw 1058, straw tip 1476.
- **Look:** CK-WINDOW-180 (SP52-2) on the insert, the digits the brightest red in the frame; LF-TAXI light on Non (pale, sweat).
- **Sound:** `BED-cab`. `B02-SH04-blip` local 9: a soft clean electronic blip as the digits light, 0.2 s; NEEDS-GEN. `TICK-countdown` from local 39: a slow dry low tick, one per second, small and close to the window; NEEDS-GEN (one tick sample on the frame clock; candidate `comedy_woodblock-tension-tick_01` only if it is one dry tick). R6: no sound on the cut at local 27; the first tick (local 39) plays over Non's face with the box off screen.
- **Mix intent:** steady; the tick starts low.
- **Cut:** hard cut at 531.
- **Build:** hard — the pattern B05-SH02 repeats: an in-shot cut from the BOX insert (S5 plate, `BOX_KEY`) to the B02-SH03 lean rig at its end values, plus the face beats. No pan. Start from: `countdown.ts` `paintCountdown`, `set-taxi.ts` `paintCabBack` (`CabLook.countdown`), the B02-SH03 build.
- **Entry → exit:** box blank → `180` held → Non, mouth half open → mouth wobbling shut.
- **Acceptance:** `180` reads at 270 px from local 9 to 26 (18 frames); no Non pixel in the insert; from local 27 the frame matches LS-LEAN-END within 40 px (hair top, eye, jaw), jaw ≤ 1060, no thigh or knee; anatomy and thumb checks on local 27 and 50.

### B02-SH05 — NON "ผมอั้นไม่ถึงสามสิบ"

- **Range and clocks:** [531, 605), 74 frames; local 0 = global 531.
- **VO + captions:** NON "ผมอั้นไม่ถึงสามสิบ" local 5–70 ("อั้น" ≈ 22 est.; Whisper anchors weak on the whisper). K11 local 0–74.
- **Direction:** tighter front close: the face fills more of the frame, eyes squeezed half shut, teeth clenched in a whisper, a sweat bead runs a short way down his temple, the cup trembles in his RIGHT hand at the frame bottom. The tick goes on.
- **Staging (Oₜ):** NON-LEAN; crouch: head 0.02 m lower local 22–28, held; sweat bead runs 12 px local 30–60; cup tremble ±1.5 mm at 8 Hz from local 5.
- **Action line:** `NON whispers through clenched teeth: weight on the seat edge with knees pressed together, RIGHT hand grips the cup low at 0.80 m (trembling), other arm bent with the LEFT hand pressing the belly at 0.78 m, looks at the driver (off screen left, 15° off the lens)`.
- **Camera:** CAM-FRONT-CLOSE, local 0 → 74: `cam: orbit pivot (0.36, 1.20, −0.26), yaw −75→−76, r 0.82→0.76 m, eye 1.10, pitch 0, f 1800, hy 1050→1010` (R6: the R5 measured hy, D52-R6-05). Measured end (LS-CLOSE-END): hair top 25 (hair cropped by design), eye 496, mouth 744, jaw 976; the crouch lowers the head 0.02 m (about 50 px).
- **Look:** expression `whisper` with `terrified` sweat; pale tint.
- **Sound:** `BED-cab`; `TICK-countdown` at local 11, 41, 71. `B02-SH05-tremolo` local 4: a thin high string tremolo, nervous, rising very slightly, cut dry at local 74 (the driver's line comes in dry); NEEDS-GEN.
- **Mix intent:** lift (panic).
- **Cut:** hard cut at 605 to the mirror.
- **Build:** easy — the B02-SH03 rig, a closer lens, expression change.
- **Entry → exit:** polite → strangled whisper.
- **Acceptance:** mouth above y 900 and chin above y 1090 on every frame; the whisper face reads as strain, not pain.

### B02-SH05a — DRIVER "รถผมเพิ่งล้างนะครับ": eyes in the mirror

- **Range and clocks:** [605, 663), 58 frames; local 0 = global 605.
- **VO + captions:** DRIVER "รถผมเพิ่งล้างนะครับ" local 5–54 ("รถผม" 5, "เพิ่งล้าง" 17, "นะครับ" ≈ 37 est.). K11a local 0–58.
- **Direction:** close on the rear-view mirror: the driver's eyes and brows, calm, on the road (eyes slightly screen right and down). On "รถผม" they slide up into the mirror to Non (the lens), hold flat on "เพิ่งล้าง", slide back to the road on "นะครับ". Nothing else in his face moves. The garland swings a little; beyond, the bright junction, still.
- **Staging (Oₜ):** mirror centre (+1.40, 1.46, 0.00), 0.28 × 0.08 m, angled to reflect the back seat; reflected driver eyes ≈ (+1.30, 1.22, +0.40), mirrored, cropped brows → nose bridge. Eyes: road → lens local 5–11, hold, lens → road local 37–43. Garland ±4° on a 60-frame period, phase 0 at global 0 (deterministic).
- **Action line:** `DRIVER glances up into the mirror: weight on the seat, both hands on the wheel at 10 and 2 o'clock (out of frame), eyes slide up to the mirror on "รถผม", hold, then back to the road on "นะครับ"`.
- **Camera:** CAM-MIRROR (VD52-12), local 0 → 58: `cam: orbit pivot (1.40, 1.46, 0.00), yaw 103→101, r 0.40→0.36 m, eye 1.30, pitch +20, f 1100, hy 640` (camera ≈ Oₜ (1.01, 1.30, −0.09)). Proj.: mirror quad ≈ 770 × 220 px centred near (540, 640); eye band ≈ 110 px; garland y 860–1080.
- **Look:** LS-DRIVER-MIRROR (to be painted with the build): mirror glass one value step darker than the windscreen; one soft sheen streak.
- **Sound:** `BED-cab`; `TICK-countdown` at local 27, 57. `B02-SH05a-creak` local 31: one small leather-seat creak from the back seat (Non shifting guiltily), close behind the camera, 0.3 s; NEEDS-GEN (family of `B02-SH03-creak`).
- **Mix intent:** drop (dry deadpan).
- **Cut:** hard cut at 663.
- **Build:** hard — new lens, mirror reflection (SP52-5), face eye states. Start from: new `src/painted/edu52/mirror.ts`; kit `man-crop` head, `faces-edu41.ts` `DEADPAN`, `sedan-cabin.ts` dash and mirror.
- **Entry → exit:** eyes on the road → on Non → back on the road.
- **Acceptance:** at 270 px it reads as a car's rear-view mirror and the eyes as a man looking at the viewer; the eye move is the only change; no full face, no turned head.

### B03-SH01 — "บางคน กินกาแฟไปแค่สี่นาที ลำไส้ใหญ่ก็บีบแล้ว" (push into the belly)

- **Range and clocks:** [663, 779), 116 frames; local 0 = global 663.
- **VO + captions:** NARR "บางคน กินกาแฟไปแค่สี่นาที ลำไส้ใหญ่ก็บีบแล้ว" local 5–111 ("สี่นาที" 38, "ลำไส้ใหญ่" 67, "บีบ" 92). K12 local 0–67, K13 local 67–116.
- **Direction (R6):** the front waist-up frame of the cold open: Non back in NON-SIT, pale, cup low, his LEFT hand pressing his belly. The camera pushes fast onto that hand and dissolves into the board: the colon lights up and squeezes with a travelling ring on "บีบ" while the coffee pool sits untouched at the top. No clock, no number on "สี่นาที". R5's side lens and the hand climb to the stomach are retired (D52-R6-01): the hand stays on the belly, over the colon, which is what the board then shows squeezing.
- **Staging:** cab NON-SIT clutching (the LF-TAXI pose): cup grip (+0.21, 0.80, −0.26); LEFT palm on the belly (+0.13, 0.78, −0.45), presses 0.01 m in local 8–14 with the fingers spreading a little, held. Eyes down to the hand local 0–6. Board (D, fixed plane): window `centre (560, 700), zoom 1.4` from local 40, slow push to zoom 1.5 by local 116; colon value −15 % → full colour local 50–67; squeeze ring `u` 0.25 → 0.75, one wave local 92–112.
- **Action line:** `NON sits clutching: weight on the seat, RIGHT hand holds the cup low at 0.80 m (elbow down by the ribs), other arm bent with the LEFT palm pressing the belly at 0.78 m, looks down at his hand`.
- **Hand lines:** `NON RIGHT hand, grip on the cup, shows back, fingers screen right` (thumb behind the cup, as on the measured front stills); `NON LEFT hand, flat palm on the belly, shows back, fingers screen left` (thumb on the upper edge).
- **Camera:** CAM-FRONT-WU-BELLY (front lens table), local 0 → 44 ease-in: a pan and zoom about the fixed WU camera Oₜ (0.718, 1.12, −0.090) (`panLensAt`), from `yaw −68, r 0.72, eye 1.12, pitch −6, f 1440, hy 1014` to `yaw −60.9, f 3456, hy −222`. Measured start = LF-TAXI (hand centre (720, 1590)); proj. end: hand centre (540, 1150), about 770 px wide; the end frame is the start frame's sub-rectangle x 495–945, y 1111–1911, so no area below the start frame enters (no thigh or knee on any frame). Dissolve cab → board local 40–50 (10 frames), a soft cross with no matched position; then the picture-stage window.
- **Look:** LF-TAXI → LF-GUT family.
- **Sound:** `BED-cab` → `BED-gut` across local 40–50. `TICK-countdown` local 29 (muffled), then out until B03-SH03a. `B03-SH01-whoosh` local 20: a soft fast whoosh into the body, 0.5 s; NEEDS-GEN. `B03-SH01-sting` local 38: a bright single pluck stinger, a wow, 0.4 s; NEEDS-GEN (reused in B04-SH05). `B03-SH01-squeeze` local 92: a soft rubbery comic squeeze-squish, 0.4 s; NEEDS-GEN.
- **Mix intent:** drop into the body, then the wow lift.
- **Cut:** hard cut at 779 to the dispatcher close.
- **Build:** easy — the B01-SH01 rig (LF-TAXI) with a press, one `panLensAt` key pair and the dissolve. Start from: `set-taxi.ts` (`camFrontWu`, `panLensAt`), `gut-board.ts`.
- **Entry → exit:** Non clutching → the colon squeezing, coffee at the top.
- **Acceptance:** coffee stays in the stomach; the squeeze reads as a moving ring; no timer or number; the frame never shows below the waistband (sample every 2 frames, local 0–44); the hand centre within 60 px of (540, 1150) at local 44; jaw ≤ 1060 while the face is in frame.

### B03-SH02 — "กาแฟลงกระเพาะปุ๊บ…": the dispatcher yanks the lever

- **Range and clocks:** [779, 816), 37 frames; local 0 = global 779.
- **VO + captions:** NARR "กาแฟลงกระเพาะปุ๊บ…" local 5–34 ("กระเพาะ" 16, "ปุ๊บ" 26). K14 local 0–37.
- **Direction:** close on the stomach's upper wall: a splash lands in the pool; the tiny dispatcher on his ledge (cap, vest) jolts upright, blows one silent puff on his whistle and yanks the red lever down with both hands on "ปุ๊บ".
- **Staging (board D):** window `centre (700, 340), zoom 2.6` → zoom 2.8 over local 0–37. Dispatcher jolt local 4–10; whistle puff local 10–16; splash local 16–22; lever 30° up → 20° down local 26–32 (handle ends at his hip; post drawn 1.5× about the ledge, box at (748, 300); AN07).
- **Action line:** `DISPATCHER yanks the lever: weight back on both feet with knees bent, RIGHT and LEFT hands grip the lever handle at his chest height, pull down and back, looks at the lever`.
- **Camera:** picture-stage push, eased.
- **Look:** LS-DISPATCHER; mitten hands at board scale; the lever the countdown's red.
- **Sound:** `BED-gut`. `B03-SH02-splash` local 16: a small round liquid splash in a soft space, 0.3 s; NEEDS-GEN. `B03-SH02-clunk` local 26: a cartoon railway lever clunk, metal ratchet then a heavy click, 0.4 s; NEEDS-GEN.
- **Mix intent:** steady.
- **Cut:** hard cut at 816, inside L09's pause, as the spark leaves.
- **Build:** hard — the dispatcher (new figure) and the lever action. Start from: `gut-board.ts` (post, `POST_K`, lever), kit `man-buzz` face; `new: gut dispatcher`.
- **Entry → exit:** dispatcher idle → lever down.
- **Acceptance:** the lever action reads at 270 px; two hands on one handle, equal arm lengths (AN04).

### B03-SH03 — "ก็มีสัญญาณวิ่งไปบอกลำไส้ใหญ่ ว่าเคลียร์ทางได้": spark, bell, squeeze

- **Range and clocks:** [816, 914), 98 frames; local 0 = global 816.
- **VO + captions:** NARR "ก็มีสัญญาณวิ่งไปบอกลำไส้ใหญ่ ว่าเคลียร์ทางได้" local 4–94 ("สัญญาณ" 6, "ลำไส้ใหญ่" 40, "เคลียร์" 68). K15 local 0–66, K16 local 66–98.
- **Direction:** the window pulls back to the whole board: a warm yellow spark leaves the lever box and runs along the dashed wire round the outside of the coil; the brass bell rings on "บอกลำไส้ใหญ่"; on "เคลียร์ทาง" the colon squeezes, a ring travelling toward the exit. The coffee stays in the stomach.
- **Staging (board D):** window `centre (620, 640), zoom 2.0` → `centre (560, 720), zoom 1.25` local 0–40, then a drift to zoom 1.22 by 98. Spark (760, 300) → bell (875, 760) along the wire local 6–40; bell shakes ±12° local 40–55; squeeze wave `u` 0.4 → 0.9 local 68–92.
- **Camera:** picture-stage pull back, eased, then hold-and-drift.
- **Look:** LF-GUT.
- **Sound:** `BED-gut`. `B03-SH03-whoosh` local 6: a quick bright zip-whoosh travelling down, 0.6 s; candidate `electric_signal-zip-up_01` reversed or re-pitched, else NEEDS-GEN. `B03-SH03-bell` local 40: a small fire-station bell, three quick bright brass strikes, slight room, 0.8 s; NEEDS-GEN. `B03-SH03-squeeze` local 68: the squeeze-squish, a little longer, 0.6 s; NEEDS-GEN.
- **Mix intent:** lift (the mechanism), release on the squeeze.
- **Cut:** hard cut at 914 into the cab (the mirror); the gut bed drops out.
- **Build:** easy — spark path, bell and squeeze on the existing board. Start from: `gut-board.ts` (`colonUAtBell`, `BELL_K`), `look.tsx` `SH03` state.
- **Entry → exit:** spark at the lever → bell ringing, colon squeezing.
- **Acceptance:** the spark never crosses the coil; the coffee never moves below the outlet.

### B03-SH03a — DRIVER "เมื่อวานกินอะไรมาครับ": the doctor in the mirror

- **Range and clocks:** [914, 990), 76 frames; local 0 = global 914.
- **VO + captions:** DRIVER "เมื่อวานกินอะไรมาครับ" local 5–72 ("กินอะไร" 21). K16a local 0–76.
- **Direction:** the mirror again: the driver's eyes already on Non from local 0, level and calm; on "กินอะไร" one brow lifts a little and the eyes narrow a touch, a clinic look. The garland has settled.
- **Staging:** as B02-SH05a; eyes at the lens throughout; brow up local 21–27 (`DEADPAN` with one brow up), held. Garland ±1°.
- **Action line:** `DRIVER asks without turning: weight on the seat, both hands on the wheel (out of frame), looks into the mirror at Non the whole line, one brow up on "กินอะไร"`.
- **Camera:** CAM-MIRROR, local 0 → 76: `cam: orbit pivot (1.40, 1.46, 0.00), yaw 101→104, r 0.38→0.34 m, eye 1.30, pitch +20, f 1100, hy 640`.
- **Look:** LS-DRIVER-MIRROR.
- **Sound:** `BED-cab` and `TICK-countdown` at local 18, 48. No other cue.
- **Mix intent:** drop (deadpan).
- **Cut:** hard cut at 990.
- **Build:** easy — the B02-SH05a build, another eye state.
- **Entry → exit:** eyes on Non, neutral → one brow up.
- **Acceptance:** the brow change reads at 270 px; frame matches B02-SH05a apart from the push.

### B03-SH03b — NON "ข้าวมันไก่… ทำไมครับ"

- **Range and clocks:** [990, 1076), 86 frames; local 0 = global 990.
- **VO + captions:** NON "ข้าวมันไก่… ทำไมครับ" local 5–81 ("ข้าวมันไก่" 5, "ทำไมครับ" ≈ 50 est., after the acted pause 39–50). K16b local 0–86.
- **Direction:** waist-up front close on Non in NON-SIT, pale, sweat, LEFT hand pressing his belly, cup low in his RIGHT hand. He answers the mirror (just above the lens, a little screen left): "ข้าวมันไก่…" honestly, then on "ทำไมครับ" his brows knot and his head tilts, a polite, baffled look. The tick goes on.
- **Staging (Oₜ):** NON-SIT clutching; cup grip (+0.21, 0.80, −0.26), belly hand (+0.13, 0.78, −0.45), legs not painted; eyes on the mirror (6° above the lens, 8° screen left) from local 0; brows knot local 50–56; head tilt 6° toward his RIGHT shoulder local 50–58, held.
- **Action line:** `NON answers the mirror through gritted teeth: weight on the seat, RIGHT hand holds the cup low at 0.80 m in front of the stomach, other arm bent with the LEFT hand pressing the belly at 0.78 m, looks just above the lens (the mirror), head tilts on "ทำไม"`.
- **Camera:** CAM-FRONT-WU, local 0 → 86: `cam: orbit pivot (0.05, 1.00, −0.36), yaw −68, r 0.72→0.67 m, eye 1.12, pitch −6, f 1440, hy 1014→1080`.
- **Look:** pale tint and sweat; expression `worried` with clenched teeth.
- **Sound:** `BED-cab`, `TICK-countdown` at local 2, 32, 62. No other cue.
- **Mix intent:** steady.
- **Cut:** hard cut at 1076 into the board; the tick stops on the cut.
- **Build:** easy — the B01-SH01 rig with another face state.
- **Entry → exit:** honest answer → baffled tilt.
- **Acceptance:** eyes and mouth above y 1060 on every frame; the eyeline reads as toward something above the lens, not at the viewer.

### B03-SH04 — "ของที่จะออกมา ไม่ใช่กาแฟแก้วนี้หรอก… จานเมื่อวานนั่นแหละ"

- **Range and clocks:** [1076, 1199), 123 frames; local 0 = global 1076.
- **VO + captions:** NARR "ของที่จะออกมา ไม่ใช่กาแฟแก้วนี้หรอก… จานเมื่อวานนั่นแหละ" local 5–119 ("ไม่ใช่กาแฟ" 31, "หรอก" 66, "จาน" 79, "นั่นแหละ" 108). K17 local 0–31, K18 local 31–79, K19 local 79–123.
- **Direction:** one long tilt over the board: the coffee pool in the stomach just sits there with a small smug ripple on "ไม่ใช่กาแฟแก้วนี้หรอก", then the window travels down past the coil to the colon's last bend, where the chicken-rice parcel (white paper, pink band, banana-leaf corner, tiny suitcase handle) waits by the little arched exit door on "จานเมื่อวานนั่นแหละ"; a squeeze nudges it one step toward the door. Mild and clean.
- **Staging (board D):** window `centre (650, 420), zoom 2.4` held local 0–64 (ripple local 31–45) → `centre (580, 1250), zoom 2.2` local 64–84 (eased), held to 123; parcel at (590, 1290), nudged 20 px toward the exit local 108–116.
- **Camera:** picture-stage tilt down with holds at both ends.
- **Look:** LF-GUT family; the parcel reads as wrapped food.
- **Sound:** `BED-gut` in at local 0 (the bell's tail decays across the cut). `B03-SH04-zip` local 79: a little suitcase zipper zipping shut, close, 0.5 s, "packed and ready"; NEEDS-GEN. `B03-SH04-bassoon` local 108: one deadpan low bassoon note, 0.8 s, cut at the shot end; NEEDS-GEN.
- **Mix intent:** steady, deadpan button.
- **Cut:** hard cut at 1199 to the day-2 street; everything drops.
- **Build:** easy — the board, one move, the parcel prop on the board. Start from: `gut-board.ts`.
- **Entry → exit:** coffee in the stomach → the parcel at the door.
- **Acceptance:** the parcel is not seen before this shot; nothing else in the colon; no mess.

### B04-SH02 — "วันรุ่งขึ้น นนท์เปลี่ยนเป็นดีแคฟ"

- **Range and clocks:** [1199, 1271), 72 frames; local 0 = global 1199.
- **VO + captions:** NARR "วันรุ่งขึ้น นนท์เปลี่ยนเป็นดีแคฟ" local 5–67 ("วันรุ่งขึ้น" 6, "ดีแคฟ" 51). K21 local 0–72.
- **Direction:** the frame of B02-SH01, the same morning light: Non out of the café, normal skin, chin up, strolling; he stops, raises the cup beside his face with the `DECAF` sticker to the lens, and gives it a proud tap on "ดีแคฟ"; the same taxi rolls in behind him to the kerb.
- **Staging (Oₛ):** taxi as B02-SH01 (x −26.0 → −22.53, local 0–30; R8, same kerb place both days, Non stops beside its rear door). NON-WALK (−22.4, 0.15, −3.9) → (−22.9, 0.15, −2.9) local 0–40 (0.85 m/s stroll), stop; RIGHT mitten raises the cup to (−23.15, 1.68, −2.80) beside his face, sticker toward the lens, local 40–50; LEFT mitten taps the cup at local 51, back to the strap by 58; head turns to the lens local 44–52.
- **Action line:** `NON shows off the DECAF cup: weight on the RIGHT foot, RIGHT hand holds the cup up beside the face at 1.53 m above the footpath with the label to the lens (elbow down, forearm vertical), LEFT hand taps the cup then returns to the bag strap, looks at the lens with a smug smile`.
- **Camera:** CAM-KERB, same values and move as B02-SH01 over local 0 → 72 (`yaw 104→102, r 4.3→4.0`).
- **Look:** LF-STREET; LS-CUP (DECAF) at street scale.
- **Sound:** `BED-street` in at local 0 (the bassoon cut). `B04-SH02-uke` local 6: a jaunty smug ukulele strum pattern, bright, 120 bpm; NEEDS-GEN (runs to B04-SH04 local 5). `B04-SH02-tap` local 51: a fingernail tap on a plastic cup, 0.15 s; NEEDS-GEN. `B02-SH01-taxi` again at local 0 (the taxi pulling in).
- **Mix intent:** lift (new day, smug).
- **Cut:** hard cut at 1271 into the cab.
- **Build:** easy — the B02-SH01 build with the DECAF cup and a raised-cup arm target.
- **Entry → exit:** Non out of the café → DECAF cup up beside his face, taxi at the kerb.
- **Acceptance:** `DECAF` reads at 270 px from local 50; same camera, light and taxi stop as B02-SH01; the taxi end reads as a car tail (fixlist R2-01).

### B04-SH03 — NON "ไม่มีคาเฟอีน… ไม่มีปัญหา… ท้องจ๋า คุยกันดี ๆ นะ"

- **Range and clocks:** [1271, 1441), 170 frames; local 0 = global 1271.
- **VO + captions:** NON "ไม่มีคาเฟอีน… ไม่มีปัญหา… ท้องจ๋า คุยกันดี ๆ นะ" local 5–165 ("ไม่มีคาเฟอีน" 16, "ไม่มีปัญหา" 62, "ท้องจ๋า" 104, "คุยกัน" 130, "ดี ๆ" ≈ 142 est., "นะ" ≈ 157 est.). K22 local 0–104, K22a local 104–170.
- **Direction (R7; user, 2026-11-29 "ช็อตเดียว มุมหน้า", delivery record "One wide shot with 3D legs"):** the shot opens wide from the front, the whole of Non seated on the back seat with 3D legs (knees apart, feet on the floor), and pushes in over local 0–44 to the R6 framing, arriving before the toast and the wink. Then (R6) the low lean lens at its seated start, chest-up from below (the frame B04-SH04a also uses): day 2, Non at ease, normal skin, smug, the DECAF cup low in his RIGHT hand with the sticker to the lens, his LEFT hand resting on his belly like a man after a good meal. On "ไม่มีปัญหา" he gives the cup a small toast toward the mirror (up and toward the lens, tipped screen left) with a wink. On "ท้องจ๋า" the cup goes back down, his eyes drop to his belly and, smiling like a man calming a dog, his LEFT hand gives the belly two soft pats on "คุยกันดี ๆ"; on "นะ" it rests there. The camera eases in a little on the pats. The smug read is the face, the wink and the toast; no head tilt, shoulder or chest change (R5's profile, chin up and shoulder drop retired, D52-R6-01).
- **Staging (Oₜ):** NON-SIT relaxed, normal skin. Cup grip (+0.21, 0.80, −0.26) → toast (+0.25, 0.86, −0.26), cup tipped 10° toward the mirror (screen left), local 56–68; wink local 66–72 (eyes to the mirror: up and a little screen left of the lens); back to the grip local 100–112. Eyes down to the belly local 104–112 (eye state only). LEFT palm on the belly (+0.13, 0.78, −0.45) from local 0; pats: the hand lifts 0.03 m out (+x) and 0.03 m up, fingers tipping up 15° at the wrist, and lands, 8 frames each, local 130–138 and 142–150; rests from 157.
- **Action line:** `NON toasts with the cup: weight on the seat, RIGHT hand lifts the cup from 0.80 to 0.86 m and tips it toward the mirror (elbow down by the ribs, forearm forward), other arm bent with the LEFT palm resting on the belly at 0.78 m, looks at the rear-view mirror (up, screen left of the lens) and winks`; then `NON pats his belly: weight on the seat, RIGHT hand lowers the cup to 0.80 m, LEFT palm lifts 0.03 m off the belly and lands twice at 0.78 m (fingers together), looks down at his belly with a soft smile`.
- **Hand lines:** `NON RIGHT hand, grip on the cup, shows back, fingers screen right` (thumb behind the cup, as on the measured front stills); `NON LEFT hand, flat palm on the belly, shows back, fingers screen left` (thumb on the upper edge).
- **Camera (R7):** three segments. Local 0 → 44 push `lensAt` smoothstep in-out from CAM-FRONT-WIDE `cam: orbit pivot (0.05, 1.00, −0.36), yaw −80, r 1.75, eye 1.30, pitch −16, f 1800, hy 860` to the CAM-FRONT-LEAN start values; 3D legs painted only while pushing and while they are in frame. Local 44 → 104 held at CAM-FRONT-LEAN start `cam: orbit pivot (0.08, 1.10, −0.34), yaw −72, r 1.00, eye 1.04, pitch +4, f 1800, hy 1085` (camera Oₜ (1.03, 1.04, −0.03)); local 104 → 170 zoom f 1800 → 1900 about the principal point (hy held), ease-in-out. Measured start (LS-LEAN-START): hair top 220, eye 620, mouth 823, jaw 1019, straw tip 1467; belly hand ≈ (716, 1680) (Film, by eye on the sheet). Proj. end (×1.056 about (540, 1085)): hair top 172, eye 589, mouth 808, jaw 1015, straw tip 1488, belly hand ≈ (726, 1713). Proj. toast (+0.06 m ≈ 110 px, est.): straw tip ≈ 1360; the sticker ≈ y 1550–1600, below the caption band.
- **Look:** normal skin, `smug`, a wink, then a soft `talk` smile; DECAF sticker to the lens.
- **Sound:** `BED-cab`, ukulele continues; drops to a single sweet held chord at local 104. `B04-SH03-tock` local 64: a hollow plastic cup tock as he tips it, 0.2 s; NEEDS-GEN. `B04-SH03-pats` local 130 and 142: two soft palm pats on a shirt over a belly, muffled cotton, close, 0.15 s each, affectionate; NEEDS-GEN.
- **Mix intent:** steady (smug), then soft.
- **Cut:** in (1271): hard cut from the B04-SH02 street wide to this cab wide, wide to wide with the same DECAF cup. Out: hard cut at 1441 from the lean framing (+ zoom) to B04-SH04 CAM-FRONT-WU, as R6.
- **Build:** hard — the toast (cup lift ≤ 0.06 m with a tip), the wink, the pats from the proven belly-palm pose. Start from: the B02-SH03 build at `CAM_FRONT_LEAN` start values (`nonRig`, `cup52.tsx` DECAF sticker).
- **Entry → exit:** sitting back, whole figure (wide) → pushed in, relaxed → toast and wink → hand resting on his belly, smiling.
- **Acceptance:** the DECAF label reads at 270 px; the toast arm passes AN13; both pats read (the hand lifts and lands, palm on the shirt); thumb check on both hands; jaw ≤ 1060; thighs and knees only during the push (local 0–43), none from local 44; hip and knee joints read as one leg; the smug read from the face and the wink (viewer check).

### B04-SH04 — "แต่ท้องนนท์ ไม่ได้อ่านฉลาก"

- **Range and clocks:** [1441, 1505), 64 frames; local 0 = global 1441.
- **VO + captions:** NARR "แต่ท้องนนท์ ไม่ได้อ่านฉลาก" local 5–59 ("แต่" 5, "ท้องนนท์" ≈ 9 est., "ฉลาก" 41). K23 local 0–64.
- **Direction:** waist-up front close: his LEFT hand still on his belly from the pats, the cup low in front of his stomach, the soft smile still on. The gurgle answers right under his hand; his face drains from the forehead down, his eyes slide down to his hand, the smile stays stuck like a mask, all before "ฉลาก" ends.
- **Staging (Oₜ):** NON-SIT; cup grip (+0.21, 0.80, −0.26), belly hand (+0.13, 0.78, −0.45), legs not painted; fingers tighten local 10–14; drain local 12–40 (skin base colour forehead → chin); eyes lens → hand local 20–28.
- **Action line:** `NON freezes with his hand on his belly: weight on the seat, RIGHT hand holds the cup low at 0.80 m in front of the stomach, other arm bent with the LEFT hand on the belly at 0.78 m (fingers tighten on the gurgle), looks at the lens, then down at his belly`.
- **Camera:** CAM-FRONT-WU, local 0 → 64: `cam: orbit pivot (0.05, 1.00, −0.36), yaw −68, r 0.72→0.67 m, eye 1.12, pitch −6, f 1440, hy 1014→1080`.
- **Look:** the drain is a skin base-colour change, not a glaze; day-2 DECAF sticker on the cup.
- **Sound:** `BED-cab` continues (R5, confirmed for Ton). Ukulele **stops mid-strum** at local 5. `B04-SH04-gurgle` local 9: the rising gurgle of B02-SH02, a little louder and longer, 1.8 s (to local 63); NEEDS-GEN (master family).
- **Mix intent:** drop (music stops), gurgle fills.
- **Cut:** hard cut at 1505.
- **Build:** easy — the B01-SH01 rig, normal → pale tint across the shot.
- **Entry → exit:** soft smile → frozen smile, pale, eyes down.
- **Acceptance:** freeze and drain complete by local 40 (before "ฉลาก" ends); eyes and mouth above y 1060.

### B04-SH04a — NON "ไม่จริง… นี่ดีแคฟนะ"

- **Range and clocks:** [1505, 1582), 77 frames; local 0 = global 1505.
- **VO + captions:** NON "ไม่จริง… นี่ดีแคฟนะ" local 5–73 ("ไม่จริง" 5, "นี่" ≈ 37 est., "ดีแคฟ" 40). K23a local 0–77.
- **Direction:** the same front side, waist-up, from the low lens between the front seats: on "ไม่จริง…" Non stares down at the cup in his RIGHT hand, appalled; on "นี่ดีแคฟนะ" he thrusts it at the lens, the `DECAF` sticker square to us and big, beside and below his face (screen left of his mouth), as if showing the evidence to his belly and the viewer. Pale face, brows up, mouth a small "o", eyes above the cup. LEFT hand stays on the belly.
- **Staging (Oₜ):** NON-SIT, torso 0.06 m forward on the thrust (local 34–44). Head down 12° to the cup local 5–11, back up to the lens local 38–44. Cup grip (+0.21, 0.80, −0.26) → (+0.48, 1.06, −0.16) local 34–44 (ease-out), sticker normal toward the camera; small settle 0.01 m local 44–50; held. Reach: RIGHT shoulder (0.06, 1.06, −0.22) → grip 0.42 m = 0.82 × the 0.52 m arm.
- **Action line:** `NON thrusts the DECAF cup at the lens: weight on the seat, leaning forward a little, RIGHT hand pushes the cup forward to 1.06 m with the label to the lens (elbow bending out from the ribs to about 115°, palm toward the cup's side), other arm bent with the LEFT hand on the belly at 0.78 m, looks down at the cup on "ไม่จริง", then over the cup at the lens`.
- **Camera:** CAM-FRONT-LEAN seated start values, local 0 → 77: `cam: orbit pivot (0.08, 1.10, −0.34), yaw −72, r 1.00→0.97 m, eye 1.04, pitch +4, f 1800, hy 1085` (R6: the R5 measured hy, D52-R6-05). R4 proj. at the thrust, made at hy 935 (on the measured lens the face rows hold, eye 620 / mouth 823 / jaw 1019 at the start, while the cup and hand rows move down about 150 px): cup top ≈ (390, 903), sticker centre ≈ (388, 1147) **inside the caption band: Boss measures it on the shot still; Film's proposed fix is in D52-R6-05**, base ≈ (387, 1350), cup x 244–525; the cup is about the size of his face (0.56 m from the lens).
- **Look:** LS-CUP (DECAF) at close range; five-finger hand on the cup; pale tint.
- **Sound:** `BED-cab`. `B04-SH04a-squeak` local 41: a tiny squeak sting, a rubber dog-toy squeeze pitched up, close, 0.2 s, foolish; NEEDS-GEN.
- **Mix intent:** lift (denial), then the cut into the body.
- **Cut:** hard cut at 1582.
- **Build:** hard — thrust arm with a five-finger hand at close range (SP52-3). Start from: `set-taxi.ts` (`nonRig`, `CAM_FRONT_LEAN`), `cup52.tsx` (DECAF sticker).
- **Entry → exit:** staring at the cup → cup at the lens, eyes over it.
- **Acceptance:** `DECAF` reads at 270 px and sits above y 1060; mouth not covered by the cup; the coffee looks exactly like day 1; thumb check on the cup hand; AN13 on the thrust; no thigh in frame.

### B04-SH05 — "ไม่ใช่แค่คาเฟอีนนะ… บางคนกินดีแคฟ ลำไส้ใหญ่ก็บีบเหมือนกัน"

- **Range and clocks:** [1582, 1709), 127 frames; local 0 = global 1582.
- **VO + captions:** NARR "ไม่ใช่แค่คาเฟอีนนะ… บางคนกินดีแคฟ ลำไส้ใหญ่ก็บีบเหมือนกัน" local 5–123 ("บางคน" 40, "ดีแคฟ" 58, "ลำไส้ใหญ่" ≈ 78 est., "บีบ" 99). K24 local 0–40, K25 local 40–78, K26 local 78–127.
- **Direction:** the board, wider: the coffee pool with a small white `DECAF` tag floating on it. The dispatcher, half asleep, yawns, never looks at the tag, and yanks the lever on "ดีแคฟ"; the spark runs, the bell rings, the colon squeezes on "บีบเหมือนกัน". The parcel is not shown.
- **Staging (board D):** window `centre (700, 380), zoom 2.2` local 0–58 → `centre (560, 700), zoom 1.3` local 58–90, held. Yawn local 28–44; lever local 58–64; spark lever → bell local 60–76; bell local 78–93; squeeze wave local 99–119. Lowest bend cropped.
- **Action line:** `DISPATCHER yawns and yanks the lever without looking: weight back on both feet, RIGHT and LEFT hands grip the lever handle at chest height and pull down, looks away from the tag (eyes half shut)`.
- **Camera:** picture-stage pull back, eased.
- **Look:** LF-GUT family; `DECAF` tag legible at 270 px.
- **Sound:** `BED-gut` in at local 0. `B04-SH05-yawn` local 28: a tiny cartoon yawn made of a soft muted-trumpet slide (not a voice), 0.5 s; NEEDS-GEN. `B03-SH02-clunk` and `B03-SH01-sting` local 58; `B03-SH03-bell` local 78; `B03-SH03-squeeze` local 99.
- **Mix intent:** lift (wow 3).
- **Cut:** hard cut at 1709 into the cab.
- **Build:** easy — the board with the tag and the dispatcher's second action (reuses the B03-SH02 rig).
- **Entry → exit:** tag and sleepy dispatcher → mechanism fired again.
- **Acceptance:** the decaf pool is the same colour as day 1; the dispatcher's eyes are off the tag when he pulls.

### B05-SH01a — NON "พี่ครับ ไฟแดงนี้…"

- **Range and clocks:** [1709, 1747), 38 frames; local 0 = global 1709.
- **VO + captions:** NON "พี่ครับ ไฟแดงนี้…" local 5–38 (runs 1 frame past the cut; "ไฟแดง" 20, "นี้" ≈ 31 est.). K27a local 0–38.
- **Direction:** the frame of B02-SH03 on day 2: the same light, Non pale and sweating again, the DECAF cup low in his RIGHT hand, LEFT hand on his belly, slides forward and leans toward the driver (off screen left) with the same tight polite smile. He gets as far as "ไฟแดงนี้…"; his mouth is open on "นี้" when the picture cuts.
- **Staging (Oₜ):** NON-SIT → NON-LEAN local 0–24 (same targets as B02-SH03); mouth opens on "นี้" local 31 and stays open.
- **Action line:** `NON leans forward to ask the driver: weight on the seat edge with both feet pressing the floor, RIGHT hand holds the DECAF cup low at 0.80 m, other arm bent with the LEFT hand flat on the belly at 0.78 m, looks at the driver (screen left of the lens, eyes 15° off the lens), mouth open on "นี้"`.
- **Camera:** CAM-FRONT-LEAN, the B02-SH03 start and end values over local 0 → 38 (ease-in-out).
- **Look:** as B02-SH03; DECAF sticker visible.
- **Sound:** `BED-cab` alone, as day 1. `B02-SH03-creak` local 2. No tick (it starts at the flip in B05-SH02).
- **Mix intent:** drop (the same held breath).
- **Cut:** hard cut at 1747 on L17's first sound, while "นี้…" is still in Non's mouth.
- **Build:** easy — the B02-SH03 build with the DECAF cup.
- **Entry → exit:** seated → leaning in, mouth open mid-question.
- **Acceptance:** composition matches B02-SH03 at its end apart from the cup; mouth open in the last frame.

### B05-SH02 — DRIVER "ร้อยแปดสิบ… เหมือนเมื่อวานครับ" and the hold, first part

- **Range and clocks:** [1747, 1839), 92 frames; local 0 = global 1747.
- **VO + captions:** DRIVER "ร้อยแปดสิบ… เหมือนเมื่อวานครับ" local 0–61 ("ร้อยแปดสิบ" 0, "เหมือนเมื่อวาน" 14, "ครับ" ≈ 45 est.); hold local 61–92. K28 local 0–14, K29 local 14–61; no caption after local 61.
- **Direction (R6, box insert then Non as B02-SH04; asks the user):** it opens on the BOX insert: the box blank; at local 2 it flips to `180` and holds. Hard cut at local 20 to Non on the lean frame B05-SH01a ended on: leaning in, pale, sweating, the DECAF cup low, LEFT hand on his belly, mouth open on the tail of "นี้…" (held open since local 0). His eyes go flat and slide (not his head) from the driver to the lens on "…วานครับ": he looks straight at us. Hold: frozen face; `179` (local 32) and `178` (local 62) are heard as ticks, the box off screen; a slow zoom in.
- **Staging (Oₜ):** local 0–19: the box (as B02-SH04). Local 20–92: NON-LEAN (front values as B02-SH04), day-2 cup with the DECAF sticker; eyes from the driver (15° screen left of the lens) to the lens local 32–40, held; mouth open and frozen.
- **Action line:** `NON leans in with his mouth open: weight on the seat, torso 20° forward, RIGHT hand holds the DECAF cup low at 0.80 m (elbow down by the ribs), other arm bent with the LEFT palm on the belly at 0.78 m, looks at the driver (screen left), eyes slide flat to the lens on "…วานครับ", mouth open and frozen through the hold`.
- **Hand lines:** `NON RIGHT hand, grip on the cup, shows back, fingers screen right` (thumb behind the cup, as on the measured front stills); `NON LEFT hand, flat palm on the belly, shows back, fingers screen left` (thumb on the upper edge).
- **Camera:** two set-ups with an in-shot hard cut at local 20 (global 1767). Local 0–19: BOX insert held (values in B02-SH04). Local 20–40: CAM-FRONT-LEAN end values held (values in B02-SH04); local 40 → 92 zoom f 1800 → 1950 about the principal point (hy 1085 held). Proj. end (×1.083 about (540, 1085), from LS-LEAN-END): hair top ≈ 43 (in frame), eye ≈ 545, mouth ≈ 808, jaw ≈ 1056, straw tip ≈ 1508; the jaw stays above 1060 because it sits above the principal-point row.
- **Look:** CK-WINDOW-180 on the insert; Non pale.
- **Sound:** `BED-cab` low; every other layer drops. `B05-SH02-blip` local 2 (same sound as `B02-SH04-blip`). `TICK-countdown` local 32, 62. `B05-SH02-bwomp` local 46: a small flat two-note tuba bwomp, 0.6 s; candidate `comedy_tuba-bwomp-bend_01`. `B05-SH02-horn` local 76: one far car horn, a single short tap, outdoor through glass, 0.3 s; candidate `vehicle_car-horn-double-tap_01` cut to one tap, else NEEDS-GEN. R6: no sound on the cut at local 20; the ticks at local 32 and 62 play with the box off screen.
- **Mix intent:** drop to the tick.
- **Cut:** hard cut at 1839 on the tick.
- **Build:** easy — the B02-SH04 pattern (BOX insert, in-shot cut, the B02-SH03 lean rig at its end values) with the day-2 cup, the cut at local 20 and the zoom.
- **Entry → exit:** box blank → `180` held → Non, mouth open, eyes sliding to the lens → frozen face (`178` heard).
- **Acceptance:** `180` reads at 270 px from local 2 to 19 (18 frames); no Non pixel in the insert; Non's open mouth visible from local 20; eyes on the lens by local 40; jaw ≤ 1060 through the zoom; same pattern as B02-SH04 apart from the cup and the timing.

### B05-SH02a — the hold, end: the driver's eyes go to his seats

- **Range and clocks:** [1839, 1869), 30 frames; local 0 = global 1839 (the last frame is 1868).
- **VO + captions:** none (hold; no caption).
- **Direction:** the mirror, the last picture: the driver's eyes on the road; on the last tick a tiny gurgle comes from the back seat and his eyes drop in the mirror, down and toward Non's seat (his freshly washed seats; CL05), and stay there. The film ends on that look.
- **Staging:** as B02-SH05a; eyes road → down-left in the mirror (the back seat) local 4–10, held to 30. Garland still.
- **Action line:** `DRIVER looks at his back seat in the mirror: weight on the seat, both hands on the wheel (out of frame), eyes drop down in the mirror to the back seat on the gurgle, hold`.
- **Camera:** CAM-MIRROR, local 0 → 30: `cam: orbit pivot (1.40, 1.46, 0.00), yaw 103, r 0.36→0.33 m, eye 1.30, pitch +20, f 1100, hy 640`.
- **Look:** LS-DRIVER-MIRROR.
- **Sound:** `BED-cab` (R5, confirmed for Ton) runs on from B05-SH02 under the last tick and the gurgle, fades out local 18–24, and local 24–30 is true silence on the driver's look (brief silence policy, R5). `TICK-countdown` at local 0 (the last tick). `B05-SH02a-lastgurgle` local 3: one tiny low gurgle from his belly, 0.5 s, ending by local 18, then silence to the end ("the gut has the last word", UT15); NEEDS-GEN (master family).
- **Mix intent:** button on the gurgle.
- **Cut:** end of the video (no loop).
- **Build:** easy — the B02-SH05a build, eye state.
- **Entry → exit:** eyes on the road → eyes on the back seat.
- **Acceptance:** the eye drop reads at 270 px as looking at the seat behind, not at the viewer; the film ends on it.

## Boss batches

Shared work first (batch S), then shots by `Build:` line. Episode files are uncommitted under `src/painted/edu52/`.

| Batch | Work | Files | Needs / acceptance |
| --- | --- | --- | --- |
| S1 (`boss`, kit) | **Arm shade for the flat white arms** (all kit figures with hand-less arms; LF-TAXI A-M finding) | `src/painted/kit/cast.ts` arm drawing (or `InteriorLight.shaped`); not the episode | A form shade, not lines: the arm silhouette filled once, opaque, with a lit side and a shade side split along the arm's length by one soft-edged gradient inside the silhouette clip (shade ≈ the shirt's shade value, cool), plus a small contact shadow where the upper arm meets the torso. No crease, seam or fold lines (the R3 crease lines are rejected: they read as drawing faults); no stacked `washAt` bands (they read as translucent tape, build-notes taxi-wu2–wu8). Check: at 270 px the arms read round on LF-TAXI and one CAM-CUP frame (R6; was one CAM-SIDE frame); AN15 elbow still one round curve; kit tests pass |
| S2 (`boss`, episode shared) | **Straw and cup grip** (caption zone) | `src/painted/edu52/cup52.tsx`, `look.tsx` `LF-TAXI` rig, `set-taxi.ts` `NON_SIT.cupGrip` | Straw 0.035 m above the lid, leaning 15° toward his chest; front-lens cup grip (0.21, 0.80, −0.26). Check: on every CAM-FRONT-WU and CAM-FRONT-LEAN frame the straw tip is below y 1344 (caption band bottom); `caption-zone.py --band 1090:1344` reported |
| S3 (`boss`, episode shared) | **Cab lens set and NON-LEAN** | `set-taxi.ts`: `CAM_FRONT_LEAN`, `CAM_FRONT_CLOSE`, `CAM_CUP` exports and a push helper for `CAM_FRONT_WU`; `nonRig` lean option (hip, torso pitch/roll, hand targets) | Values in the front lens table and Cast and continuity. Check: the projected anchors land within 40 px of the table on a still per lens; no thigh or knee in any front frame |
| S4 (`boss`, episode shared) | ~~Seated read on the side lenses~~ **dropped (R5, user "ครึ่งตัวด้วย" 2026-11-29)** | — | `paintNonLegsProfile`, `CAM_SIDE`, `CAM_SIDE_LEAN` and the profile `lean` tilt are not used by any shot; Boss may leave or remove them |
| S6 (`boss`, episode shared; R5) | ~~Waist-up side lens set~~ **retired (R6, user "ใช้มุมหน้าแทน" 2026-11-29)** | — | Kept: `panLensAt` (B03-SH01 belly push), `BOX_KEY` and CK-WINDOW-PLATE-0/-9 (the BOX insert), kit `armShade.join`. Unused, Boss may remove: `SIDE_LENS` entries, `camSide`, `nonRig({side})`, `lHang`, `NON_LEAN_SIDE`, `SIDE_SHOULDER_X`, kit `Arm.overFore` (opt-in), `paintNonLegsProfile` |
| R6 (`boss`) | **No shared build before shot plates.** The five re-staged shots use S2, S3 and S5 outputs and a lens key pair in each shot module (`CabLens` / `PanLens` data) | shot modules only | Two small checks folded into the shots: the red patch beside the box post (front lens table, BOX insert); the B04-SH04a sticker row (D52-R6-05) |
| S5 (`boss`, episode shared) | **Mirror and window box** | new `src/painted/edu52/mirror.ts` (SP52-5, four eye states: road, at us, brow up, down at the seat); `paintCountdown` inside the rear-glass clip (SP52-2, CK-WINDOW-180) | LS-DRIVER-MIRROR and CK-WINDOW-180 stills; acceptance in B02-SH05a and B02-SH04 |
| hard (`boss`) | B01-SH01, B01-SH02, B02-SH01, B02-SH01a, B02-SH02, B02-SH03, B02-SH04, B02-SH05a, B03-SH02, B04-SH03, B04-SH04a (11) | shot modules under `src/painted/edu52/`; imports S1–S5 | Per block |
| easy (`boss-apply`) | B01-SH03, B02-SH05, B03-SH01, B03-SH03, B03-SH03a, B03-SH03b, B03-SH04, B04-SH02, B04-SH04, B04-SH05, B05-SH01a, B05-SH02, B05-SH02a (13) | imports the hard builds, never edits them | Per block |

Dependencies: S1 and S2 before any cab frame; S3 before the front shots; S6 retired (R6; S4 dropped); S5 before B02-SH04, B05-SH02 and B02-SH05a; the board (`gut-board.ts`) can start at once. Easy shots reuse: B02-SH05 and B05-SH01a the B02-SH03 lean; B03-SH03a and B05-SH02a the B02-SH05a mirror; B03-SH03b and B04-SH04 the B01-SH01 rig; B04-SH02 the B02-SH01 street; B05-SH02 the B02-SH04 insert-and-cut; B03-SH01 the B01-SH01 rig (R6); the hard B02-SH02 builds on the B01-SH02 cup insert and the hard B04-SH03 on the B02-SH03 lean rig (R6); the board shots the B03 board.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | Batches S1–S5 (S6 retired, R6), then hard and easy shots; R6 items in D52-R6-04 (archive the s6 output, kit README `armShade.join`) and D52-R6-05 (B04-SH04a sticker row), the box-post red patch; anatomy-check and thumb-check record lines per posed shot; measured lead and `caption-zone.py` per shot | open |
| Ton | 38 cue IDs + 3 beds, 45 placements (Sound lines above); cue sheet from this sheet; candidates confirmed by listening | open |
| Editor | Timeline from the ranges above; L16a/L17 cut at 1747; label [167, 1869); captions aligned; no caption over B05-SH02 hold or B05-SH02a; by-ear checks of VOICE-R2 | open |
| Film | Review the draft frames against this sheet (W5.3); viewer check of the waist-up frame still due | open |
| User | New verdicts on R6 (review page): B02-SH02 the cup insert (two sips and the clutch without his face; the drain off screen); B02-SH04 and B05-SH02 the box insert and the cut back to his lean (replacing R5's pan); B03-SH01 the front push into his belly hand; B04-SH03 the smug toast and pats on the low front lens | open |

Element captures: LF-TAXI r4, LF-STREET look-r2, LF-GUT look-r2 (look frames, store paths in build-notes); no shot render. Editor scene sample proposal: B02-SH05 → B02-SH05a → B03-SH01 (the whisper, the mirror eyes, the push into the belly).

## Change log

- 2026-11-28 `EDU-EP52-BOARD-R1` — first untimed storyboard (Film, W2.2), 19 shots, on SCRIPT-R1.
- 2026-11-28 `EDU-EP52-BOARD-R2` — moved to SCRIPT-R2 / FACTCHECK-R2: 24 shots; new B02-SH01a, B02-SH05a, B03-SH03a, B03-SH03b, B04-SH04a, B05-SH01a, B05-SH02a; retired B04-SH01 (L11), B05-SH01 (L16) with the pigeon; CAM-MIRROR (VD52-12); CAM-FRONT gaze corrected to screen left.
- 2026-11-28 `EDU-EP52-BOARD-R3` — waist-up rule for the CAM-FRONT shots (user "ครึ่งตัว"); open cab items marked needs film.
- 2026-11-28 `EDU-EP52-BOARD-R4` — W5.1 timed scene sheets (Film) on `EDU-EP52-VOICE-R2`: integer ranges and shot-local event and cue frames for all 24 shots (durationFrames 1869); status ready-for-dev. Cab items settled: new CAM-FRONT-LEAN (B02-SH03, B05-SH01a; R3 lean lens pivot (0.40, 1.05, −0.15) f 900 retired), CAM-FRONT-CLOSE (B02-SH05; R3 pivot (0.50, 1.10, −0.12) f 950 retired), B04-SH04a thrust on the lean lens's seated start with target (+0.48, 1.06, −0.16) (R3 target (+0.62, 1.10, −0.30)), WU push ends r 0.69 / 0.67 with hy 1053 / 1080, B02-SH01a bag business restaged in frame, CAM-CUP on the lower cup (R3 pivot (0.30, 1.00, −0.22), f 1000). NON-LEAN moderated (R3 head centre (+0.50, 1.15, −0.10)); front cup grip 0.84 → 0.80 m; straw 0.035 m; CAM-KERB takes the LF-STREET T1 lens (R3 lane lens retired). Seated read on the side lenses specified. Boss batches regrouped with shared batches S1–S5 (B01-SH02, B02-SH01a, B02-SH03, B03-SH02 moved to hard; B01-SH03, B03-SH01, B03-SH03 to easy; the medium tier dropped). Rows `EDU-EP52-ROWS-R4`; brief `EDU-EP52-BRIEF-R4`. Changes against the approved board: delivery record "W5.1 changes against the approved board".
- 2026-11-29 `EDU-EP52-BOARD-R5` — Film redesign pass: side lenses waist-up with no legs (user "ครึ่งตัวด้วย", delivery record "Side shots and shoulders"): new CAM-SIDE-WU (B02-SH02, B03-SH01, B04-SH03 variant) and CAM-SIDE-LEAN-WU, a pan reveal from the box to Non (B02-SH04, B05-SH02; R4 two-plane frame retired, beats moved after the pan); leg-dependent actions redesigned (B02-SH02 knees → shoulder clench, LEFT hand enters from below; B03-SH01 hand climbs to the stomach, zoom replaces the dolly; B04-SH03 smug read from shoulders and chin, no camera follow-down); S4 dropped, S6 added with Boss checks SB01–SB07 (user anatomy note). S3 rulings D52-R5-02–04 (front table now measured: LEAN hy 1085, CLOSE hy 1050 → 1010) and S5 rulings D52-R5-05–08 (mirror and digits accepted; BED-cab under B04-SH04 and B05-SH02a, 6-frame silent end). Timing, ranges, captions and cue IDs unchanged. Rows `EDU-EP52-ROWS-R5`; brief `EDU-EP52-BRIEF-R5`.
- 2026-11-29 `EDU-EP52-BOARD-R6` — Film redesign pass (user decision "ใช้มุมหน้าแทน", delivery record "Side view dropped"): no side view of Non. B02-SH02 on CAM-CUP (sips as cup lifts out of the frame top, clutch press; the face drain off screen), B02-SH04 and B05-SH02 a BOX insert with an in-shot cut (local 27 / 20) to the CAM-FRONT-LEAN end frame (B05-SH02 adds a zoom f 1800 → 1950), B03-SH01 on CAM-FRONT-WU with a pan and zoom onto the belly hand (no hand climb), B04-SH03 on CAM-FRONT-LEAN start values (toast ≤ 0.06 m, wink, pats, eyes down; zoom f 1800 → 1900). Side lens set, SB01–SB07 and batch S6 retired; rulings D52-R6-01–05 (front-only lenses, the box through a cut, neighbours, Boss S6 open items, the R4 hy left in the B02-SH03 / B04-SH04a / B02-SH05 Camera lines corrected to the measured values and the B04-SH04a sticker row flagged). Timing, ranges, captions, VO and cue IDs unchanged. Rows `EDU-EP52-ROWS-R6`; brief `EDU-EP52-BRIEF-R6`.
- 2026-11-29 `EDU-EP52-BOARD-R7` — Film apply pass (user "ช็อตเดียว มุมหน้า", delivery record "One wide shot with 3D legs"; Boss LEGS-PUSH): B04-SH03 only opens on the new CAM-FRONT-WIDE with 3D seated legs and pushes in to its CAM-FRONT-LEAN framing over local 0–44 (lens table, shot map, camera, cut and acceptance lines). Timing, VO, cues and every other camera unchanged. Draft-fault fixes (B02-SH01 door clip and cup mitten; DECAF sticker lettering on the cab cup) change no board line. Rows `EDU-EP52-ROWS-R7`.
- 2026-11-29 `EDU-EP52-BOARD-R8` — Film apply pass (user, delivery record "R3 round 1"; Boss R3 round 1; Film check, fixlist "R3 round 2"): B01-SH02 and B02-SH02 on CAM-LAP with 3D legs (CAM-CUP retired; f 2300 / hy 790→775 ordered, not yet built); B02-SH01a wide hold and push with legs, bag onto the seat; B02-SH02 two small lifts; taxi kerb stop x −22.53 (B02-SH01, B04-SH02), rear-door handle and step-in, car tail details ordered. Blocks' other fields are unchanged from R7.
