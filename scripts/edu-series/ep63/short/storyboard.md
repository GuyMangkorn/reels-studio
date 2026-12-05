# E63-C01-S01 — EP63 Short, timed scene sheets

Deliverable: `EDU-EP63-SHORT` · Revision: **`EDU-EP63-BOARD-R4`** · Status: **ready-for-dev** (C1, C2, C3 and C5 resolved by Film on 2026-12-05; the eight Boss K0 conflicts K0-1–K0-8 and C4 resolved at the K0 conflict pass; the W5.2 Boss open items R4-01–R4-19 decided at the W5.2 open-item pass, 2026-12-05, change log) · Timing: **checked-with-audio** (integer frames from the locked voice `EDU-EP63-VOICE-R1`, 1636 f; anchor word onsets ±0.2 s, the measure file's caveat; "est." marks onsets interpolated inside a line with no gap)
Inputs: script [`EDU-EP63-SCRIPT-R1`](script.md) (L01–L17, B01–B05, CL01–CL05, K01–K31; user-approved as written at R2) + fact-check [`EDU-EP63-FACTCHECK-R1`](fact-check.md) (pass; optional fixes not applied; siren cartoon-only) · Film brief [`EDU-EP63-BRIEF-R1`](film-brief.md) (VD63-01–14, set plans Oᴮ, Oᴳ, Oˢ, Oᵀ, sound direction) · voice [voice.md](voice.md) `EDU-EP63-VOICE-R1` ([voice-measure.json](voice-measure.json); track `public/narration/EDU-EP63-SHORT-narration-v1.wav`, user-approved at W4.3) · look pass [build-notes](../build-notes.md) (LF63-01–10, approved as built) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files · 30 fps · durationFrames **1636** (54.52 s; speech ends 54.49 s, no hold) · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global)
Evidence: runtime unverified · look frames LF-BATH, LF-GYM, LF-STAIRS, LF-THIGH r1 (user "ผ่าน ถือซ้าย", 4/4, 2026-12-05) · no plate or blockout · audio: voice track measured, not heard by an agent, user-approved at W4.3 · user approval: R2 passed 2026-12-05 (script, storyboard 17/17 on BOARD-R1, look frames, voice) · BOARD-R3/R4 timing and the as-built applications (below) not yet user-approved (fast lane: the user sees them on the page) · W5.2 Boss stills (groups E, H1–H4) viewed by Film at R4 (store `previews/EP63-{E,H1,H2,H3,H4}/`) · review rows: [EDU-EP63-ROWS-R4](review-rows.json), review page: pending

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP63-BRIEF-R1` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP63-ROWS-R4` (timed; page pending) |
| Look frames | LF-BATH, LF-GYM, LF-STAIRS, LF-THIGH r1, approved as built: LF63-01 Jae Muay's phone in the near LEFT hand in profile shots facing screen left; LF63-02 toilet throne 1.35x tank and lid (seat height 0.40 unchanged); LF63-05 stair upstand 0.45 m with stringer; LF63-06/07 the thigh camera and the stairs camera (1.30 m, pitch −10) as built; LF63-03/04/08/09/10 details. Applied to the shot blocks at W5.1 |
| Projection | Brief projections (scratch Python port of `src/painted/kit/ycam.ts`, not committed) stand except where a block says "Measured (look frame)" or "est." (pinhole estimate): the look frames' measured numbers win. Re-projected after LF63-05/-07 (C5, scratch `ycam.ts` port with heights calibrated on LF-STAIRS r1): the B03-SH02 start and end poses, the B03-SH03 camera (stands) and the new B05-SH01 camera. Bath lid/tank tops measured by Boss at K0 (build-notes W5.2). K0 conflict pass: B02-SH01, B05-SH02, B05-SH03 and B04-SH01 re-framed from Boss's K0 measured numbers through exact horizon/lens maps (no new scratch port); B04-SH01's floor hop and B04-SH04's end dome are pinhole estimates labelled in the blocks |

## Shot map

Ranges are composition-global frames, half-open `[start, endExclusive)`, 30 fps, summing to 1636 f (54.52 s). Cuts sit 3 f before the next line's onset (the EDU-EP62 convention; the lines are 8 f apart), except B01-SH01 → SH02, which cuts at the comma inside L01, and B05-SH03, which ends on the track end.

| Shot | Beat | Range | Length | Lines | Location / lens | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 56) | 56 | L01 a | BATH / CAM-BATH-DOOR | hook frame 0 | hard |
| B01-SH02 | B01 | [56, 109) | 53 | L01 b | BATH / CAM-BATH-PROFILE (close) | — | easy |
| B01-SH03 | B01 | [109, 173) | 64 | L02 | BATH / CAM-BATH-FRONT | CL03 plant | hard |
| B02-SH01 | B02 | [173, 271) | 98 | L03 | GYM / CAM-GYM-MIRROR | CL05 plant | hard |
| B02-SH02 | B02 | [271, 421) | 150 | L04 | GYM / CAM-GYM-MIRROR-PONG | CL01, CL04 plant | hard |
| B02-SH03 | B02 | [421, 512) | 91 | L05 | GYM / CAM-GYM-SIDE | CL02 plant, CL05 | hard |
| B03-SH01 | B03 | [512, 606) | 94 | L06 | BATH / CAM-BATH-PROFILE (wide) | CL02 pay | hard |
| B03-SH02 | B03 | [606, 685) | 79 | L07 | STAIRS / CAM-STAIRS-SIDE (Jae Muay 10 f steps, passes on "ถอยหลัง", C1) | CL05 | hard |
| B03-SH03 | B03 | [685, 762) | 77 | L08 | STAIRS / CAM-STAIRS-UP | CL01 | hard |
| B04-SH01 | B04 | [762, 853) | 91 | L09 | GYM replay / CAM-GYM-MIRROR-PONG | F001, F002 (lead) | hard |
| B04-SH02 | B04 | [853, 971) | 118 | L10 | THIGH / CAM-THIGH-PUSH | F005, ER17 step 1 | easy |
| B04-SH03 | B04 | [971, 1070) | 99 | L11 | GYM replay / CAM-GYM-SIDE-PONG | F003 (lead), ER17 step 2 | hard |
| B04-SH04 | B04 | [1070, 1191) | 121 | L12 | THIGH / CAM-THIGH-WIDE | F005 (common account), ER17 step 3 | hard |
| B04-SH05 | B04 | [1191, 1283) | 92 | L13 | THIGH / CAM-THIGH-WIDE (push) | F004 (interpretation), CL03 pay, ER17 step 4 | easy |
| B05-SH01 | B05 | [1283, 1414) | 131 | L14 | STAIRS / CAM-STAIRS-LOW (follow camera on her gait pelvis to the bottom landing, C2, K0-5) | F006/F009, CL05 | hard |
| B05-SH02 | B05 | [1414, 1578) | 164 | L15–L16 | GYM / CAM-GYM-MIRROR | CL01, CL04 pay | hard |
| B05-SH03 | B05 | [1578, 1636) | 58 | L17 (cut on "อยู่ดี") | GYM / CAM-GYM-MIRROR-JAE | CL01, CL05 pay | hard |

Line onsets (frames, round(s × 30)): L01 1, L02 112, L03 176, L04 274, L05 424, L06 515, L07 609, L08 688, L09 765, L10 856, L11 974, L12 1073, L13 1194, L14 1286, L15 1417, L16 1453, L17 1581; speech ends f1635. Beats: B01 [0, 173), B02 [173, 512), B03 [512, 762), B04 [762, 1283), B05 [1283, 1636).

17 shots: 14 hard, 3 easy (B01-SH02, B04-SH02, B04-SH05). Zero hero shots (brief VD63-01). Runtime mapping (planned): one `Scene` per shot in `src/painted/edu63/shots/<SHOT>.ts`, registered in `src/painted/edu63/shots63.ts` (timing table = this shot map) and `shots-index.tsx` (EDU-EP62 layout); not built. The look-pass modules `cast63.ts`, `set-bath.ts`, `set-gym.ts`, `set-stairs.ts`, `set-thigh.ts`, `crew63.ts`, `look.tsx` exist (`exists-unintegrated`, W3.1).

## Cast and continuity

- **PONG** (`man-spiky`; gym headband a thin curved strip, LF63-10): three outfits by day (brief cast table): day two `new: home-sleep` (B01, B03-SH01), day one and a week later `new: gym-newbie` (B02, B04-SH01, B04-SH03, B05-SH02–SH03), day three `office` (B03-SH02–SH03, B05-SH01). Stairs: tread 3 → 6 in B03-SH02, stuck on tread 6 in B03-SH03 and B05-SH01 (no step in B05-SH01, C2). Gym: always at Oᴳ (−0.45, 0, 0) except B02-SH03 (−0.45, 0, +0.55). Never seated on the toilet; never falls.
- **JAE MUAY** (`woman-elder + new: aerobics-aunty`, track top zipped, LF63-04): phone in her RIGHT hand in every front, back and `right`-view shot (at the ear in the gym, at the chest on the stairs); **LF63-01 exception (user, 2026-12-05):** in profile shots facing screen left (B02-SH03) the phone is in her near LEFT hand and the far RIGHT arm is the forward counterweight; never looks at Pong; always squats deeper and slower than him (VD63-06). Stairs: top landing → tread 8 at a 0.33 s step in B03-SH02 (C1), tread 8/9 → bottom landing at a 0.6 s talking stroll in B05-SH01 (C2).
- **LACTIC** (B04-SH01 only), **CREW** (B04-SH04–SH05 only).
- **Props and hands (checked on the written numbers):**

| Shot | Pong RIGHT entry → exit | Pong LEFT entry → exit | Jae Muay RIGHT / LEFT | Possible |
| --- | --- | --- | --- | --- |
| B01-SH01–SH03 | on the sink rim (−0.32, 0.82, 0.25) throughout | on the towel rail (0.52, 1.10, −0.10) throughout | — | yes (reach 0.47 / 0.35 m) |
| B02-SH01 | on the hip (P09 one side) | on the hip | phone at the ear / forward for balance | yes |
| B02-SH02 | hip → flex (P22) | hip → flex (P22) | (out of frame) | yes |
| B02-SH03 | flex held | flex held | far RIGHT arm forward at shoulder height / near LEFT phone at the ear (LF63-01) | yes |
| B03-SH01 | on the rope, regrips | on the rope, regrips | — | yes (rope grips 0.50 m) |
| B03-SH02 | on his lower back | on the near rail | phone at the ear / swinging | yes |
| B03-SH03 | lower back → fist shake → lower back | on the rail | (gone) | yes |
| B04-SH01 | flex (replay of B02-SH02 end) | flex | (out of frame) | yes |
| B04-SH03 | on the hip | on the hip | (replay, background) phone / forward | yes |
| B05-SH01 | on his lower back | on the rail | phone at the chest / swinging | yes |
| B05-SH02 | hip → slaps his RIGHT thigh twice, rests there (R4) | hip → slaps his LEFT thigh twice, rests there (R4) | phone at the ear / forward | yes |
| B05-SH03 | on the thigh, out of frame (R4) | on the thigh, out of frame | phone at the ear / forward | yes |

- **Labels:** `เรื่องสมมุติ` from L02 (f112) to the last frame (script; user chose L02 at R2, Q3 closed; frame 0 stays clean).
- **Light:** constant per location; the replay grade in B04-SH01 and B04-SH03.

## Shared: clocks, staging, captions, sound

- **Clocks:** one scene, offset 0, composition-global frames `[start, endExclusive)` from the shot map; each block's events are shot-local frames (local = global − the shot's start) with the global frame beside the cue frames. Word onsets are the measure file's (±0.2 s); "est." where interpolated.
- **Staging frame:** the brief's set plans (Oᴮ, Oᴳ, Oˢ, Oᵀ), metres, kit yaw convention. Camera lines: `cam: setup, pos (x, y, z), yaw, pitch, f, hy` start → end, straight path, ease in-out unless stated. Body views per D25-07 (`front`, `back`, `left`, `right`, squared to the lens). Transform owner: Boss's shot modules (camera, anchors, paths, grade, bubble); Editor owns cuts, captions, labels, audio.
- **Lead rule:** the lead ≥ 480 px in every shot (smallest: Pong in B03-SH02, 678 px measured in LF-STAIRS r1).
- **Captions:** cards K01–K31 follow the script, with frame ranges in each block (a card starts 3 f before its first word, ±6 f where the split falls inside a line with no gap: K18, K23); Editor segments under EC rules (71.4 px, band about y 1090–1344). **Caption backing (R4-19, Film decision, 2026-12-05):** `caption-zone.py`'s default thresholds test a dark band for a bare outline caption and fail on every EP63 shot (bright bath, stairs and thigh sets; the gym floor at mean 0.25–0.42); a fail there is not by itself a reason for an overlay. Rule: the channel's EC01–EC03 apply: stroke-only captions first; Editor runs the caption frame check at phone size (about 360 px wide) on each card's brightest frame; a card that does not read gets the EC02 box that hugs the card (no full-width band), at the lowest EC03 opacity that reads (try 0.6, 0.5, 0.4, 0.3), **one opacity value for the whole episode**, set on the brightest background (expected: B01-SH01–SH03 and B03-SH01 bath, mean 0.66–0.77, p95 to 0.98; B04-SH04/SH05 thigh, p95 0.90), and the box used on every card of a shot once any card of that shot needs it (no box popping on and off inside a shot). Gym shots (B02, B04-SH01, B04-SH03, B05-SH02/SH03) are expected to read stroke-only. Editor records the value and the shots that carry the box. Faces, the toilet gap, the blob, the bubble centre and the calendar stay above y 1060 (checked in each block); feet, knees, steps and some hands cross the band.
- **Sound (cue IDs; descriptions live in the blocks):** music `AEROBIC` (B02, B05-SH02; stops dead at the end of L16), `TUBA-WALK` (B03-SH02–SH03), `VAMP-science` (B04-SH02, SH04, SH05), `PAD` (B04-SH01, SH03) · beds `BED-BATH`, `BED-GYM`, `BED-GYM-REPLAY`, `BED-STAIRS`, `BED-THIGH` · SFX `DRIP-tap`, `KNEE-creak`, `BOING-fail`, `CHICKEN-squeak`, `PHONE-murmur`, `HORN-cocky`, `ROPE-creak`, `STEP-sneaker`, `THUNDER-comic`, `BLOB-pop`, `ZIP-suitcase`, `THREAD-ping`, `SIREN-toy`, `CART-wheels`, `TAPE-pull`, `INFLATE-squeak`, `CAL-flip`, `SLAP-thigh` (R4), `RIMSHOT`. Ending: silence from f1571 (end of L16), `RIMSHOT` at f1616 on "อยู่ดี", hard cut at f1636 with it (brief UT15).
- **Cue sheet (frames, for Ton and Editor; descriptions live in the blocks; beds and music states are in each block's Cue frames line):**

| Global frame | Shot | Local | Cue |
| --- | --- | --- | --- |
| f0 | B01-SH01 | 0 | DRIP-tap |
| f10 | B01-SH01 | 10 | KNEE-creak |
| f77 | B01-SH02 | 21 | BOING-fail |
| f78 | B01-SH02 | 22 | KNEE-creak |
| f112 | B01-SH03 | 3 | KNEE-creak |
| f181 | B02-SH01 | 8 | CHICKEN-squeak |
| f196 | B02-SH01 | 23 | CHICKEN-squeak |
| f211 | B02-SH01 | 38 | CHICKEN-squeak |
| f226 | B02-SH01 | 53 | CHICKEN-squeak |
| f241 | B02-SH01 | 68 | CHICKEN-squeak |
| f256 | B02-SH01 | 83 | CHICKEN-squeak |
| f281 | B02-SH02 | 10 | CHICKEN-squeak |
| f299 | B02-SH02 | 28 | CHICKEN-squeak |
| f414 | B02-SH02 | 143 | HORN-cocky |
| f490 | B02-SH03 | 69 | CHICKEN-squeak |
| f514 | B03-SH01 | 2 | ROPE-creak |
| f524 | B03-SH01 | 12 | ROPE-creak |
| f532 | B03-SH01 | 20 | KNEE-creak |
| f534 | B03-SH01 | 22 | ROPE-creak |
| f544 | B03-SH01 | 32 | ROPE-creak |
| f554 | B03-SH01 | 42 | ROPE-creak |
| f564 | B03-SH01 | 52 | ROPE-creak |
| f574 | B03-SH01 | 62 | ROPE-creak |
| f584 | B03-SH01 | 72 | ROPE-creak |
| f594 | B03-SH01 | 82 | ROPE-creak |
| f609 | B03-SH02 | 3 | KNEE-creak (Pong step) |
| f610 | B03-SH02 | 4 | STEP-sneaker (Jae Muay) |
| f620 | B03-SH02 | 14 | STEP-sneaker (Jae Muay) |
| f630 | B03-SH02 | 24 | KNEE-creak (Pong step) |
| f630 | B03-SH02 | 24 | STEP-sneaker (Jae Muay) |
| f630–666 | B03-SH02 | 24–60 | PHONE-murmur (passing, loudest at local 40) |
| f640 | B03-SH02 | 34 | STEP-sneaker (Jae Muay) |
| f650 | B03-SH02 | 44 | STEP-sneaker (Jae Muay) |
| f651 | B03-SH02 | 45 | KNEE-creak (Pong step) |
| f660 | B03-SH02 | 54 | STEP-sneaker (Jae Muay) |
| f670 | B03-SH02 | 64 | STEP-sneaker (Jae Muay) |
| f672 | B03-SH02 | 66 | KNEE-creak (Pong step) |
| f680 | B03-SH02 | 74 | STEP-sneaker (Jae Muay) |
| f738 | B03-SH03 | 53 | THUNDER-comic |
| f778 | B04-SH01 | 16 | BLOB-pop |
| f807 | B04-SH01 | 45 | ZIP-suitcase |
| f904 | B04-SH02 | 51 | THREAD-ping |
| f911 | B04-SH02 | 58 | THREAD-ping |
| f918 | B04-SH02 | 65 | THREAD-ping |
| f925 | B04-SH02 | 72 | THREAD-ping |
| f932 | B04-SH02 | 79 | THREAD-ping |
| f1001 | B04-SH03 | 30 | THREAD-ping (softer) |
| f1009 | B04-SH03 | 38 | THREAD-ping (softer) |
| f1017 | B04-SH03 | 46 | THREAD-ping (softer) |
| f1024 | B04-SH03 | 53 | THREAD-ping (softer) |
| f1093 | B04-SH04 | 23 | CART-wheels |
| f1093 | B04-SH04 | 23 | SIREN-toy |
| f1108 | B04-SH04 | 38 | TAPE-pull |
| f1118 | B04-SH04 | 48 | TAPE-pull |
| f1129 | B04-SH04 | 59 | INFLATE-squeak |
| f1217 | B04-SH05 | 26 | CAL-flip |
| f1217 | B04-SH05 | 26 | INFLATE-squeak (small) |
| f1259 | B04-SH05 | 68 | CAL-flip |
| f1259 | B04-SH05 | 68 | INFLATE-squeak (small) |
| f1286 | B05-SH01 | 3 | STEP-sneaker |
| f1304 | B05-SH01 | 21 | STEP-sneaker |
| f1322 | B05-SH01 | 39 | STEP-sneaker |
| f1340 | B05-SH01 | 57 | STEP-sneaker (onto the landing) |
| f1342 | B05-SH01 | 59 | KNEE-creak (far, Pong's dip) |
| f1358 | B05-SH01 | 75 | STEP-sneaker (landing) |
| f1376 | B05-SH01 | 93 | STEP-sneaker (landing) |
| f1394 | B05-SH01 | 111 | STEP-sneaker (landing) |
| f1412 | B05-SH01 | 129 | STEP-sneaker (landing) |
| f1422 | B05-SH02 | 8 | CHICKEN-squeak |
| f1437 | B05-SH02 | 23 | CHICKEN-squeak |
| f1452 | B05-SH02 | 38 | CHICKEN-squeak |
| f1472 | B05-SH02 | 58 | SLAP-thigh (R4) |
| f1490 | B05-SH02 | 76 | SLAP-thigh (R4, est.) |
| f1606 | B05-SH03 | 28 | SUSTAIN-end (R3 user note: held trombone note 1.0 s to the last frame, replaces RIMSHOT) |
- **Sound changes at W5.1 (trims so a cue ends at its cut):** `HORN-cocky` trimmed to 10 f (ends f424 before "จ้า"); `THUNDER-comic` trimmed to 24 f (ends at the cut f762, nothing under L09); `RIMSHOT` 18 f with the cymbal choked on the last frame. Fact-check: `SIREN-toy` is a cartoon toy only.
- **Figures (anatomy check):** every shot carries its action line (anatomy-check section 1) and every visible hand its hand line (hand-drawing section 7). No frame is rendered in this pass, so no blind read and no `anatomy check:` record line exists yet; Film writes them on the look frames (W3) and Boss per plate. Reach was checked on the written numbers (table above; brief Technical handoff).

## Shot blocks

- [B01-SH01](shots/B01-SH01.md) — frame 0: the big white toilet, Pong hovering, arms clamped wide
- [B01-SH02](shots/B01-SH02.md) — "แต่ก้นไปไม่ถึง": the hand-span gap in profile
- [B01-SH03](shots/B01-SH03.md) — PONG "โอ๊ย! เมื่อวานยังไม่ปวดเลย!": he scolds his own legs
- [B02-SH01](shots/B02-SH01.md) — "เมื่อวาน ป๋องสควอตข้างเจ๊หมวยวัยหกสิบ": the pair in the mirror frame
- [B02-SH02](shots/B02-SH02.md) — PONG "ร้อยทีไม่ปวดเลยเจ๊! กรดแลคติกผมไม่มี!": the flex
- [B02-SH03](shots/B02-SH03.md) — JAE "จ้า… พรุ่งนี้มาเล่าใหม่นะลูก": her deep squat in profile
- [B03-SH01](shots/B03-SH01.md) — "เช้านี้ ป๋องนั่งชักโครกต้องโหนเชือก": the rope
- [B03-SH02](shots/B03-SH02.md) — "วันที่สาม เดินถอยหลังลงบันได": backwards, and she strolls past
- [B03-SH03](shots/B03-SH03.md) — PONG "โอ๊ย… กรดแลคติกตีกลับ!": fist at the sky
- [B04-SH01](shots/B04-SH01.md) — "ไม่ใช่กรดแลคติกหรอก… มันหมดตั้งแต่วันแรกแล้ว": the blob leaves on day one
- [B04-SH02](shots/B04-SH02.md) — "ท่าที่ไม่คุ้น ทำให้กล้ามเสียหายจิ๋ว ๆ ระดับเส้นใย": threads fray
- [B04-SH03](shots/B04-SH03.md) — "โดยเฉพาะตอนค่อย ๆ ย่อลง… ไม่ใช่ตอนดันขึ้น": the magnifier bubble
- [B04-SH04](shots/B04-SH04.md) — "ร่างกายส่งทีมซ่อมมา…": the toy crew, the puff
- [B04-SH05](shots/B04-SH05.md) — "กว่าจะบวมจนเจ็บสุด… ก็วันที่สองสามโน่น": the calendar
- [B05-SH01](shots/B05-SH01.md) — JAE "ครั้งแรกก็งี้แหละลูก…": from below the flight
- [B05-SH02](shots/B05-SH02.md) — "อาทิตย์ต่อมา…" + PONG "ร้อยทีไม่ปวดเลย! กรดแลคติกกลัวผมแล้ว!"
- [B05-SH03](shots/B05-SH03.md) — "ซึ่ง… ก็ยังไม่ใช่กรดแลคติกอยู่ดี": her eye-roll; cut on "อยู่ดี"

## Boss batches (final, after W5.1)

Shot modules `src/painted/edu63/shots/<SHOT>.ts`. K0 writes `shots63.ts` (timing table from the shot map, 17 entries) and `shots-index.tsx` once, so batches H and E write only their own files. Look-pass modules (`cast63.ts`, `set-*.ts`, `crew63.ts`, `look.tsx`) exist as `exists-unintegrated` prototypes; Boss hardens them (batch H owns edits to the sets; E reads them as they stand and reports needed changes to the fixlist). Run order: **K0 first**, then H and E in parallel.

| Batch | Agent / difficulty | Shots | Files it writes | Depends on |
| --- | --- | --- | --- | --- |
| K0 kit proof (first) | `boss`, hard | `new: rope-lower`, `new: point-own-legs`, `new: hand-on-back`, `new: eye-roll`, backward stair walk (kit `walk` reversed + riser drop behind the 0.45 m upstand, LF63-05), Jae Muay's squat 0.90 with bend 0.30 as a motion (the look frame measured the pose; anatomy proof of the rise), `new: LACTIC blob` with a walk, magnifier bubble, crew walk-in, headband hat kind, Jae's magenta jacket stripes, figure-scale bare feet, the registries | `src/painted/edu63/cast63.ts` (extend), `blob63.ts`, `bubble63.ts`, `shots63.ts`, `shots-index.tsx` | — |
| H hard (14 shots, one invocation; AI09 may split it at a clean point: BATH → GYM → STAIRS → THIGH) | `boss`, hard | B01-SH01 [0, 56), B01-SH03 [109, 173), B02-SH01 [173, 271), B02-SH02 [271, 421), B02-SH03 [421, 512), B03-SH01 [512, 606), B03-SH02 [606, 685), B03-SH03 [685, 762), B04-SH01 [762, 853), B04-SH03 [971, 1070), B04-SH04 [1070, 1191), B05-SH01 [1283, 1414), B05-SH02 [1414, 1578), B05-SH03 [1578, 1636) | `set-bath.ts`, `set-gym.ts`, `set-stairs.ts`, `set-thigh.ts`, `crew63.ts`, `grade63.tsx`, 14 shot files | K0 |
| E easy (3 shots) | `boss-apply`, easy | B01-SH02 [56, 109), B04-SH02 [853, 971), B04-SH05 [1191, 1283) | 3 shot files | K0 (registries), sets as they stand |

The brief's hard/easy split and the original BATH/GYM/STAIRS/THIGH grouping are kept inside H as its order. Boss returns once per batch with one QA sheet set and one open-item list ([batch build](../../../../docs/boss-asset-workflow.md#batch-build)); `film-apply` checks both in one pass and writes one `fixlist.md` round.

## Dependencies and open items

| ID | Owner | Dependency / question (recommended option taken) | Status |
| --- | --- | --- | --- |
| D1 | Boss | New outfits `gym-newbie`, `home-sleep`, `aerobics-aunty`; kit `office` on `man-spiky` | open (K0) |
| D2 | Boss | `new: rope-lower`, backward stair walk, `point-own-legs`, `hand-on-back`, `eye-roll` | open (K0) |
| D3 | Boss | `new: LACTIC blob`, `new: siren-cart`, crew at toy scale | open (K0, THIGH) |
| D4 | Boss | Magnifier bubble tracking the thigh anchor (VD63-11) | open (K0) |
| D5 | Boss | Replay grade (shot-module picture grade) | open (GYM) |
| Q1 | Film (taken) | Pong cast as `man-spiky`, not the annotation's `man-crop` | closed (storyboard passed 17/17, 2026-12-05) |
| Q2 | Film (taken) | Jae Muay keeps the kit white perm (reads older at a glance) rather than a dyed-black perm | closed (passed, 2026-12-05) |
| Q3 | Editor | `เรื่องสมมุติ` from frame 0 or from L02 | closed: from L02 (f112), user, 2026-12-05 |
| Q4 | Boat (optional) | Calendar digits `1 2 3` in B04-SH05 (numerals only, matching L13) | closed: accepted as written (user, 2026-12-05) |
| Q5 | Editor | B04-SH03 bubble's lower rim touches the caption band top at the squat bottom (local 55–61) | closed: accepted as written (user, 2026-12-05) |
| C1 | Film (B03-SH02) | L07 is 79 f; entering on "ลงบันได" at 0.45 s a step cannot reach tread 8 or pass Pong. Projected: the provisional fit (0.45 s from frame 0) never passes him (her head still 22 px behind his at local 74); Pong taking two steps still leaves her level with him at the cut; an entry on the word fails at any pace. **Taken:** she steps onto the flight at the top left on frame 0 and trots at 0.33 s (10 f) a step, top landing → tread 8 (the brief's end); head level behind his at local 30–44 (on "ถอยหลัง"), two treads ahead by the cut. Camera, cut and Pong unchanged | closed (Film, 2026-12-05) |
| C2 | Film (B05-SH01) | Brief path tread 7 → 10 with a 0.81 m dolly against a 0.45 s cadence (about 10 steps). **Taken:** a 0.6 s (18 f) talking stroll, 8 steps: tread 8/9 → 9, 10, 11 → bottom landing at local 57 (just before "รอบหน้า") → 4 flat steps on the landing; camera keeps 1.85 m from her (local 0 (4.100, −0.166, 0) → 57 (4.955, −0.704, 0) → 130 (6.576, −0.704, 0), hy 860, z 0), so her head holds at (745, 860) and her chin rises out of the caption band (brief camera: chin y1219); Pong stays stuck on tread 6 with a knee dip on "รอบหน้า" (no step, so no stair contact to animate) | closed (Film, 2026-12-05) |
| C3 | Film | ER15.3: the first cut is at f56 (1.87 s, the comma in L01); the brief's target was a cut at about 1.5 s. A cut inside "แค่คืบ" at f44 (1.47 s) would meet it but cut a word. **Confirmed:** the comma; ER15.3 is "the picture cuts or the camera moves" within 1.5 s (the 6 % push runs from frame 0), ER15.1 by "ชักโครก" from f1 and K01 from frame 0, ER15.4 by the toilet in frame 0 | closed (Film, 2026-12-05), shown on the page |
| C4 | Boss (confirm) → Film | LF63-06 gives only the thigh camera's mid frame (0.10, 0.10, 2.15), hy 790. K0 measured the end x 0.15 cutting the cart (dome (29, 1092)). **Taken:** B04-SH04 (0.05, 0.10, 2.23) → local 60 (0.10, 0.10, 2.15) → local 120 (0.10, 0.10, 2.08) (truck to the look frame, then push with x held); B04-SH05 starts there and ends at (0.40, 0.22, 1.60) | closed (Film, K0 conflict pass, 2026-12-05) |
| C5 | Film / Boss | Stairs re-projected by Film (scratch `ycam.ts` port, heights calibrated on LF-STAIRS r1, ±15 px): B03-SH02 start/end (faces above y 1060; Pong's feet hidden; Jae Muay's shoe tops show over the upstand by about 55 px at the end, about 36 px in the approved look frame, fallback z −0.05), B03-SH03 camera stands (upstand a lower-right wedge only), B05-SH01 camera replaced (C2). Left to Boss: the bath lid/tank tops in B01-SH02, B01-SH03, B03-SH01 (pinhole estimates; measure at the first bath plate) | closed: stairs (Film, 2026-12-05); bath tops measured by Boss at K0 (build-notes W5.2) and written into B01-SH02 and B03-SH01 (B01-SH03 measured lid y664/y666, tank y949/y961, seat y1518/y1571 stand from the build notes) |
| K0-1 | Film (B03-SH01) | Hand line named LEFT near; in profile facing screen right his RIGHT arm is near (hand-drawing section 1). **Taken:** RIGHT near, LEFT far, both fists `mittenThumbSide(side, 'back')` (as Boss built) | closed (Film, 2026-12-05) |
| K0-2 | Film (B04-SH01) | Thigh point projects at y≈1370, not y1135: the blob on the thigh sat in the caption band. **Taken:** lens f 1500 → 1350 and hy 700 → 760 becomes 440 → 500 (positions unchanged; K0 points map exactly): blob ground on the thigh y1046 → ≈1030; and the hop lands forward at (−0.30, 0, 0.60) (was z 0.20) so the floor walk and wave sit below the band (top ≈ y1420, est.). Pong head top ≈ y170. Start frame 10 % wider than B02-SH02 (replay read by pose and grade) | closed (Film, 2026-12-05) |
| K0-3 | Film (B05-SH03) | Chin y1266–1281 at crouch 0.90. **Taken:** hy 760 → 520 (exact 240 px lift; chin y1026–1041), crouch 0.90 and eye-roll size kept; the brief's 0.75 front fallback not needed (only about 56 px) | closed (Film, 2026-12-05) |
| K0-4 | Film (B02-SH01, B05-SH02) | Jae Muay 416 px at the bottom (sheet ≥ 500), chin y1191. **Taken:** hy 760 → 610 in B02-SH01 and its rhyme B05-SH02 (chin ≈ y1041); her size corrected to the measured 681 → 416 px (second figure; Pong 762–767 px carries the lead rule) | closed (Film, 2026-12-05) |
| K0-5 | Film (B05-SH01) | Her head drifted (783, 868) → (686, 941) under the fixed knots. **Taken:** follow camera = `walkAt` pelvis + (1.85, 1.336), bob smoothed over 18 f; head held at (745, 860), chin ≈ y1074; cuts and 1636 f unchanged | closed (Film, 2026-12-05) |
| K0-6 | Film (B04-SH04, B04-SH05) | = C4 (end x 0.15 cut the cart) | closed with C4 |
| K0-7 | Film (B04-SH04) | Cart entered at about local 28 with K0's keys. **Intended:** dome leading edge crosses the left edge at local 23 (f1093, "ทีมซ่อม") ±2 f; Boss tunes `crewAt`; stations by local 60 | closed (Film, 2026-12-05); Boss applies in H |
| K0-8 | Film → Boss H (B01-SH02) | Raised throne lid drew as a flat slab off the top edge (lid top y −221), pedestal as a shard. **Taken:** lens kept (the gap needs it; lid off the top is accepted in a close); H draws the lid and pedestal as solid side silhouettes in profile lenses in `set-bath.ts` (shot block); E builds B01-SH02 after that | closed (Boss H1 built, build-notes W5.2 H1; seen by Film at R4) |
| R4-01 | Film → boss-apply (B05-SH02) | UT14: the point at 3.3 m reads as hands on the thighs (no drawn index at mitten scale). **Taken:** two thigh slaps (contacts local 58, 76 est.), hands rest on the thighs after; new cue `SLAP-thigh` (Ton). Story intent (triumph at his own legs) kept | open (boss-apply, Ton) |
| R4-02 | Film → boss-apply (B05-SH03) | Pong's head and one eye in the top-left corner at hy 520. **Taken:** camera x +0.15 m, (0.35, 1.05, 1.75) → (0.37, 1.05, 1.70); his hand leaves the frame (no point to keep, R4-01) | open (boss-apply) |
| R4-03 | Film → boss-apply (B05-SH03) | Crouch jump 0.6 → 0.90 across the SH02 → SH03 cut. **Taken:** SH03 opens on SH02's last-frame crouch, still sinking, eases to 0.90 by local 10, before the eye-roll (local 11) | open (boss-apply) |
| R4-04 | Film (B05-SH02) | Frame drifts from B02-SH01 mid-shot (same push over 164 f). **Accepted:** acceptance is local 0 and last frame within 5 px | closed |
| R4-05 | Film → boss-apply (B02-SH01, B05-SH02, B05-SH03) | AN02: Jae Muay's LEFT balance arm draws at 0.64 × bone with no cue. **Taken:** `handScale` 1.15 on that hand (foreshortening cue) | open (boss-apply) |
| R4-06 | Film → boss-apply (B05-SH01) | ±20 px head hold impossible with the smoothed camera; offset built 1.300; chin to y1156. **Taken:** offset 1.300 accepted, hy 860 → 800, acceptance becomes a sway envelope | open (boss-apply) |
| R4-07 | Film (B03-SH02) | Jae Muay's shoe tops 80–107 px over the upstand (est. 55), planted. **Accepted** | closed |
| R4-08 | Film → boss-apply (B03-SH03) | "Eyes up" reads level; the talk flap is small under the shut eyes. **Taken:** chin up (`headPitch` −0.18) + look y −1.8 on local 49–77; voice-envelope lip-sync `ENV_L08`; eyes open to a squint from local 28 | open (boss-apply) |
| R4-09 | Film → boss-apply (B04-SH01, B04-SH03) | Replay grade full-colour holes. **Taken:** `GradedPic63` with `grade: 'replay'` + `gradeKeep` (blob: one hugging polygon; bubble: circle under the rim ink) | open (boss-apply) |
| R4-10 | Film (B04-SH02 → SH03 → SH04) | Thread scale changes across the cuts. **Taken:** the count is the continuity, 5 → 9 (SH03 pops four) → 9; scale follows the lens (accepted); SH02 curl inks set to the `set-thigh` thread colours | open (boss-apply, colour only) |
| R4-11 | Film (B04-SH04) | Taper 3 mid-reach at local 60 (LF63-06). **Accepted:** both tapers up by local 64; no `crewAt` key change | closed |
| R4-12 | Film → boss-apply (B04-SH05) | Crew stations change at the SH04 → SH05 cut. **Taken:** a deliberate time jump (days pass) on the same camera, crew re-staged as built; the cart, puff and patches do not jump: SH05's cart starts at SH04's last-frame cart | open (boss-apply) |
| R4-13 | Film (B04-SH03) | Jae Muay's extra grey tint on top of the grade. **Accepted** (holds her back; stops her knee reading as Pong's) | closed |
| R4-14 | Film → boss-apply (B04-SH05, B04-SH02) | Cup about 6 px; thread greyer; cart half off the left edge at SH05 start. **Taken:** cup 2×; SH02 inks = `set-thigh` thread colours; cart from SH04 (R4-12) | open (boss-apply) |
| R4-15 | Film (B01-SH02) | Near forearm shows in the upper right. **Accepted** (hand off frame; keeps the clamp) | closed |
| R4-16 | Film (B01-SH01, B01-SH03) | Eyes down vs the approved LF-BATH eyes shut. **Accepted:** eyes shut (the approved look); direction amended | closed |
| R4-17 | Film (B03-SH01) | Profile ankle boxers and tee added by Boss. **Confirmed** (same sleepwear on the toilet) | closed |
| R4-18 | Film (B03-SH01) | Reach 1.05 × bone at the AN04 limit. **Accepted** (passes; no restage) | closed |
| R4-19 | Film → Editor (all) | caption-zone fails on every shot. **Taken:** EC01–EC03 rule in Shared/Captions (stroke first, phone-size check, hugging box at one episode opacity where needed, whole shot once needed) | open (Editor W5.3) |

Element captures: none taken (kit cards `man-spiky`, `woman-elder` exist in `KIT-CAST-CARDS`; not captured). Editor scene sample proposal: B01-SH01 frame 0 and B04-SH03 at the squat bottom.

## Change log

- 2026-12-05 `EDU-EP63-BOARD-R1` (Film W2.1) — first untimed storyboard on SCRIPT-R1 / FACTCHECK-R1 / BRIEF-R1: 17 shots (14 hard, 3 easy), zero hero shots under the painted 2.5D default (engine corrected from "painted 3D camera", see the brief change log), all cameras projected (scratch ycam port), props and hands table, provisional Boss batches, open items. Shot blocks in [shots/](shots/).
- 2026-12-05 `EDU-EP63-BOARD-R3` (Film W5.1, film-apply) — timed on `EDU-EP63-VOICE-R1` (1636 f, 54.52 s): integer-frame ranges in the shot map (summing to 1636), K-card ranges and shot-local event and sound frames in all 17 blocks, cuts 3 f before each line except B01-SH01 → SH02 (comma, C3). Look-frame decisions applied (user, 2026-12-05): LF63-01 (Jae Muay's phone in the near LEFT hand in B02-SH03), LF63-02 (throne toilet, measured LF-BATH numbers in B01-SH01), LF63-05 (upstand 0.45 m with stringer), LF63-06 and LF63-07 (thigh and stairs cameras; LF-STAIRS and LF-THIGH measured numbers); label from L02; no ending hold; siren cartoon-only. Q1–Q5 closed. Build lines name the existing W3.1 modules. Boss batches final (K0, H, E). Open: C1, C2 (needs film), C3 (taken), C4, C5. Shot blocks in [shots/](shots/); review rows `EDU-EP63-ROWS-R3`.
- 2026-12-05 `EDU-EP63-BOARD-R3` amended (Film, conflict pass; ranges, cuts and the 1636 f total unchanged) — C1 B03-SH02: Jae Muay enters on frame 0 at the top left and trots at 0.33 s (10 f) a step, top landing → tread 8, passing behind Pong on "ถอยหลัง" (local 30–44); the provisional 0.45 s fit was projected and never passes him. C2 B05-SH01: 0.6 s talking stroll from tread 8/9 to the bottom landing (local 57) and on, constant-distance camera (4.100, −0.166, 0) → (4.955, −0.704, 0) → (6.576, −0.704, 0), hy 860; Pong held on tread 6 with a knee dip (no step). C3 confirmed (comma cut f56; ER15.3 met by the push). C5 stairs re-projected (B03-SH02 start/end, B03-SH03 stands, B05-SH01 new); the LF-STAIRS "measured at the start pose" label corrected to the mid pose. Cue sheet: Jae Muay's `STEP-sneaker` frames in both shots and `PHONE-murmur` in B03-SH02. C4 and the bath part of C5 stay with Boss. Status ready-for-dev. Review rows `EDU-EP63-ROWS-R3` updated in place (page rebuilt locally, not published).
- 2026-12-05 `EDU-EP63-BOARD-R3` amended (Film, K0 conflict pass on Boss's W5.2 K0 proofs and measured numbers; ranges, cuts and the 1636 f total unchanged) — K0-1 B03-SH01 hand line RIGHT near. K0-2 B04-SH01 f 1350, hy 440 → 500, hop forward to z 0.60 (blob above the band on the thigh, below it on the floor). K0-3 B05-SH03 hy 520. K0-4 B02-SH01 and B05-SH02 hy 610, Jae Muay's measured 416 px recorded. K0-5 B05-SH01 follow camera on the `walkAt` pelvis. K0-6/C4 B04-SH04 truck to the look frame then push, end x 0.10; B04-SH05 start x 0.10. K0-7 cart enters at local 23. K0-8 B01-SH02 lens kept, lid and pedestal drawing sent to Boss H (`set-bath.ts`). C5 bath tops measured at K0 and written into B01-SH02, B03-SH01. Files: shots B01-SH02, B02-SH01, B03-SH01, B04-SH01, B04-SH04, B04-SH05, B05-SH01, B05-SH02, B05-SH03; review rows `EDU-EP63-ROWS-R3` updated in place (page rebuilt locally, not published).
- 2026-12-05 `EDU-EP63-BOARD-R4` (Film, W5.2 open-item pass on Boss stills E, H1–H4; ranges, cuts, lines and the 1636 f total unchanged) — R4-01 B05-SH02 point → two thigh slaps (UT14; new cue `SLAP-thigh` f1472, f1490 est.); R4-02 B05-SH03 camera x +0.15 m (no Pong head in frame); R4-03 B05-SH03 crouch continues from SH02 and settles by local 10; R4-04 B05-SH02 frame-match at local 0 and the last frame only; R4-05 Jae Muay's balance hand `handScale` 1.15 (AN02); R4-06 B05-SH01 offset 1.300 accepted, hy 800, sway envelope; R4-08 B03-SH03 chin-up look and voice-envelope lip-sync; R4-09 replay-grade keeps in B04-SH01/SH03; R4-10 thread count 5 → 9 → 9 as continuity, SH02 inks match `set-thigh`; R4-12/14 B04-SH05 time-jump cut, cart from SH04's last frame, cup 2×; R4-15–18 H1 as built accepted (forearm, eyes shut, outfit, reach); R4-07/11/13 accepted; R4-19 caption backing rule (EC01–EC03, one opacity per episode). K0-8 closed. Files: storyboard.md; shots B01-SH01, B01-SH02, B01-SH03, B02-SH01, B03-SH01, B03-SH02, B03-SH03, B04-SH01, B04-SH02, B04-SH03, B04-SH04, B04-SH05, B05-SH01, B05-SH02, B05-SH03; review rows `EDU-EP63-ROWS-R4`.
