# E35-C01-S01 — ใบลาอายุสามพันปี (timed scene sheet)

Deliverable: `EDU-EP35-SHORT` · Revision: **`EDU-EP35-SCENES-R1.2`** · Status: **ready-for-dev** (no shot blocked; see open items) · Timing: **audio-measured** (voice lock `EDU-EP35-VOICE-R1`, user-approved 2026-11-22)
Inputs: script [EDU-EP35-SCRIPT-R1.1](script.md) + [EDU-EP35-FACT-R1.1](fact-check.md) (unchanged) · voice lock [voice-lock.md](voice-lock.md), [voice-timing.json](voice-timing.json), [voice-anchors-R1.txt](voice-anchors-R1.txt) · Film brief [EDU-EP35-BRIEF-R2.4](film-brief.md) (VD35-01–VD35-24) · storyboard [EDU-EP35-BOARD-R2](storyboard.md) (design and cast text) · look rows [EDU-EP35-ROWS-R5.1](review-rows.json) (look lock passed, user "ผ่านหมด"; now [EDU-EP35-ROWS-R7](review-rows.json) with the W5.1 groups 3a and 3b, not yet reviewed) · delivery record [../delivery.md](../delivery.md)
Target: worktree `storyboard-pass-all-button-2ed4f5` · **30 fps · durationFrames 1675** (55.83 s, `voice-timing.json` total) · 1080 × 1920 portrait · composition offset 0 · narration track `narration.wav` from frame 0
Evidence: runtime unverified · render/samples none yet (look frames only) · audio/subtitle sync: anchors measured by energy envelope, **not listened to per word** · user approval: voice lock and look lock passed; this timing not yet reviewed

**How to read this sheet.** Frames are **scene-local** `[start, endExclusive)` at 30 fps with composition offset 0; shot-local = scene-local minus the range start (a shot's block names it). The block of a shot owns its timing, camera line, events, captions, sound frames and build line. **Staging that did not change** (what each figure does and the cast lines) stays in the [storyboard rows](storyboard.md#shot-staging) and is linked, not copied; where this sheet and the storyboard differ, **this sheet wins** (BOARD-R2 timings were estimates). Word anchors come from [voice-anchors-R1.txt](voice-anchors-R1.txt): line speech starts and ends and every pause are measured; a word inside a line is placed from the syllable onsets, so **a word-level frame has about ±4 frames of error** (Editor: confirm cut points against the track or a word-timestamp run before the caption cards are final).

## Intent and continuity

Unchanged from the storyboard and brief: the viewer's own "ลาป่วยค่ะ → เป็นอะไร" chat is the hook, the wall breaks open into a lived-in village, the scribe's vow ("ใครขาด ฉันจดหมด") is paid off by the stone list that outlived the tombs. Concealed until late: no brewing or embalming on the hero flake (VD35-08), no number, no photo, no museum caption (VD35-13 R2). Previous/next: none (single scene). The cut from B02-SH03 to B03-SH01 is the only cut where picture style changes engine (the flat wall ends inside B02-SH03; everything after is the painted 3D camera).

## Baseline and assets

Baseline, projection, palette and set plans: [brief](film-brief.md) (VD35-01 R2, VD35-02 R2.1, VD35-12 R1.1, VD35-16 R2, [R2 set plans](film-brief.md#r2-set-plans)). Asset status per shot is in each Build line (all `missing` or `exists-unintegrated` in `src/painted/edu35/`; nothing is integrated into a timeline yet). Camera lines use the kit `YCam` (`pos (x, y, z)` m, `yaw` deg toward +x, `f`, `hy` horizon row, +z toward the street); leads measured with the YCam formula `x = 540 + f·r/d, y = hy − f·u/d` on the SET-DM1 marks (W1 −5.0, W3 −3.6, W5 −2.2, W6 −1.5 at z 0.3; heads 1.70–1.72 m); `shot-projection.py` was not used (its pinhole has no `hy`). Opening shots (B01–B02-SH03 phase A) use the flat wall camera `cam (W)` as in the brief.

**Q7 framing (user, 2026-11-22, applied here): LF-DM1-B** = eye 1.15 m, horizon row 700, darker near-ground props (two water jars lower right, a tool basket with a mallet lower left; `dm1NearDressing` in `src/painted/edu35/looks2.ts`) for **B03-SH01, B03-SH03 (end framing), B04-SH01, B06-SH01**. Measured with it (px, 1080 × 1920): every head sits at y 508–645 and every chin at or above 645 (above the 840 limit); the feet cross the caption band, which VD35-02 R2.1 allows (plain ground, Editor's lightest caption backdrop). **Q6 (user, chat): keep as is**, no scale 0.86, no head-covering plaster piece: the scribe's head growing across the break is accepted.

## Line map (scene-local frames; slot = line file with its 0.2 s gap, speech = measured energy)

| Line | Who | Slot f | Speech f | Shots it runs under |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0–84 | 3–80 | B01-SH01 |
| L02 | NARR | 90–259 | 93–256 | B01-SH02, B01-SH03 |
| L03 | NARR | 265–384 | 270–379 | B01-SH03 (lead), B02-SH01 |
| L04 | SCRIBE (Orus) | 390–484 | 390–483 | B02-SH02 |
| L05 | NARR | 490–573 | 493–566 | B02-SH03 (tail), B03-SH01 |
| L06 | SCRIBE | 579–627 | 579–626 | B03-SH02 |
| L07 | NARR | 633–758 | 635–756 | B03-SH03, B03-SH04 |
| L08 | NARR | 764–837 | 775–833 | B03-SH04 (tail), B04-SH01 |
| L09 | SCRIBE | 843–893 | 846–893 | B04-SH02 |
| L11 | NARR | 899–1025 | 901–1021 | B04-SH02 (first 5 f), B05-SH01, B05-SH02 |
| L12 | NARR | 1031–1141 | 1033–1137 | B05-SH02 |
| L13 | NARR | 1147–1238 | 1149–1235 | B05-SH03, B05-SH04 |
| L15 | NARR | 1244–1360 | 1248–1354 | B06-SH01 |
| L16 | NARR | 1366–1431 | 1369–1428 | B07-SH01 |
| L17 | NARR | 1437–1615 | 1441–1610 | B07-SH02, B07-SH03 |
| hold | — | 1615–1675 | — | B07-SH03 (2.0 s, 60 f) |

## Shot map

| Shot | Beat | Range [start, end) | Frames / s | Lines | Claims / clues |
| --- | --- | --- | ---: | --- | --- |
| B01-SH01 | B01 | 0–90 | 90 / 3.00 | L01 | CL02 planted |
| B01-SH02 | B01 | 90–216 | 126 / 4.20 | L02 first half | CL02 |
| B01-SH03 | B01 | 216–266 | 50 / 1.67 | L02 second half | CL04 planted |
| B02-SH01 | B02 | 266–387 | 121 / 4.03 | L03 | F001, F002 (N1) |
| B02-SH02 | B02 | 387–484 | 97 / 3.23 | L04 | CL01 planted |
| B02-SH03 | B02 | 484–520 | 36 / 1.20 | L05 start | transition (VD35-19) |
| B03-SH01 | B03 | 520–577 | 57 / 1.90 | L05 | F003, F004 |
| B03-SH02 | B03 | 577–631 | 54 / 1.80 | L06 | — |
| B03-SH03 | B03 | 631–721 | 90 / 3.00 | L07 first half | F005 |
| B03-SH04 | B03 | 721–776 | 55 / 1.83 | L07 second half, L08 lead | joke (ER13) |
| B04-SH01 | B04 | 776–840 | 64 / 2.13 | L08 | F007, CL03 |
| B04-SH02 | B04 | 840–906 | 66 / 2.20 | L09, L11 first 5 f | CL03 |
| B05-SH01 | B05 | 906–964 | 58 / 1.93 | L11 first half | F006 (list) |
| B05-SH02 | B05 | 964–1144 | 180 / 6.00 | L11 second half, L12 | F006 (list) |
| B05-SH03 | B05 | 1144–1197 | 53 / 1.77 | L13 first half | F006 (list) |
| B05-SH04 | B05 | 1197–1244 | 47 / 1.57 | L13 second half | — |
| B06-SH01 | B06 | 1244–1363 | 119 / 3.97 | L15 | F-pay |
| B07-SH01 | B07 | 1363–1434 | 71 / 2.37 | L16 | CL01 payoff |
| B07-SH02 | B07 | 1434–1538 | 104 / 3.47 | L17 first half | F010 (wording only) |
| B07-SH03 | B07 | 1538–1675 | 137 / 4.57 | L17 second half + hold | CL04 payoff |

Sum 1675 frames, no gap, no overlap. Beats: B01 0–266, B02 266–520, B03 520–776, B04 776–906, B05 906–1244, B06 1244–1363, B07 1363–1675.

## Chrome and captions (whole video; Editor owns the layers)

- **`@TamMaiLa`** all 1675 frames. **Label** "แต่งเติมจากเรื่องจริง · ภาพจำลอง" (28 px, VD35-12 R1.1/R2.2.1): on from f0, held to **f132**, fade out f132–147 (about 4.4 s; the brief's "4 s" is extended 12 frames so it is still on when the crew first stand at f131, see deviation D9). Outside every overlay, under `@TamMaiLa`.
- **Captions** at `bottomEdgeY` 1232 (VD35-02 R2), 71.4 px, short cards ([memory](../../../../docs/memory/caption-size-ep26-default.md)). Cards below are speech `[on, off)` frames of the words; a card stays on until its off frame, or up to 6 frames later if the next card is not due, and never shorter than 12 frames when the next card allows. No card leaves a single word alone on line two (viewer-check finding 5). Split points inside a line are **estimated ±4 f**.

| Line | Cards `[on, off) f` |
| --- | --- |
| L01 | "ลางานทีไร" [3, 22) · "หัวหน้าต้องถามว่า…" [22, 56) · "เป็นอะไร" [56, 83) |
| L02 | "สามพันกว่าปีก่อน" [93, 127) · "คนสร้างสุสานฟาโรห์" [131, 170) · "ก็โดนถามแบบเดียวกันเป๊ะ…" [170, 213) · "แล้วโดนจดลงหินด้วย" [220, 259) |
| L03 | "เสมียนเช็กชื่อ" [270, 299) · "ช่างสี่สิบคน" [299, 319) · "ใครไม่มา" [327, 345) · "เขียนเหตุผล" [346, 357) · "ด้วยหมึกแดง" [357, 381) |
| L04 | "งานของฟาโรห์นะ" [390, 430) · "ใครขาด" [439, 459) · "ฉันจดหมด" [464, 485) |
| L05 | "ที่ลาบ่อยสุดคือ" [493, 515) · "ป่วย…" [523, 537) · "บางคนตาเจ็บ" [544, 568) |
| L06 | "โอเค…" [579, 600) · "ยังพอเข้าใจ" [601, 628) |
| L07 | "แต่เซบา…" [635, 655) · "โดนแมงป่อง" [661, 690) · "ต่อยหนักเลย" [697, 714) · "ออฟฟิศเราแค่ยุงกัด" [724, 758) |
| L08 | "แล้วก็มีคนขาด…" [775, 797) · "เพราะไปทำงาน" [797, 814) · "ให้เจ้านาย" [814, 835) |
| L09 | "แล้วฟาโรห์" [846, 871) · "ไม่ใช่เจ้านายเหรอ" [871, 895) |
| L11 | "ใบลาของหมู่บ้านนี้" [901, 947) · "ยังมีอีกนะ…" [947, 960) · "ลาไปทำมัมมี่" [968, 1012) · "ให้พี่ชาย" [1012, 1024) |
| L12 | "ลางานศพทีไร" [1033, 1068) · "เราแค่ไปฟังสวด…" [1069, 1088) · "ที่นี่ต้องช่วย" [1093, 1111) · "ทำมัมมี่ด้วย" [1111, 1140) |
| L13 | "แล้วก็…" [1149, 1163) · "ลาไปต้มเบียร์" [1168, 1194) · "เสมียนก็จดให้เฉย ๆ" [1201, 1238) |
| L15 | "ส่วนค่าแรง" [1248, 1259) · "ช่างพวกนี้…" [1259, 1280) · "จ่ายเป็นธัญพืช" [1285, 1314) · "เงินเดือนออก" [1319, 1340) · "เป็นกระสอบ" [1340, 1356) |
| L16 | "เสมียนจดหมดจริง" [1369, 1394) · "อย่างที่ลั่นไว้" [1398, 1430) |
| L17 | "สุสานฟาโรห์ในหุบเขา" [1441, 1481) · "ถูกงัดไปหลายหลุม" [1481, 1511) · "ในสมัยโบราณ" [1511, 1535) · "แต่แผ่นหินใบลา" [1544, 1575) · "ยังอยู่ในพิพิธภัณฑ์" [1579, 1625) |

Card on the over-short side: "ให้พี่ชาย" (12 f) and "ส่วนค่าแรง" (11 f) are at the minimum; Editor may merge each with its neighbour if they read as a flash.

## B01-SH01 — the phone (hook)

Range and clocks: scene-local [0, 90); shot-local = scene − 0. VO: L01 speech f3–80.
Direction: unchanged ([storyboard](storyboard.md#shot-staging) B01-SH01, LF-PHONE). The chat is open at f0 with two wordless earlier bubbles (a still hook frame; label and `@TamMaiLa` on).
Camera (screen, Space O): push s 1.00 → 1.06 about (540, 560) over f0–90, linear.
Events: f6 green bubble "ลาป่วยค่ะ" pops (on "ลางาน", y 520–600, two-frame overshoot, two read ticks at f12) · f24–55 boss typing dots at the left, y 640 (under "หัวหน้าต้องถามว่า…") · **f57 grey bubble "เป็นอะไร" pops** (on "เป็นอะไร", onset 1.90 s; y 640–720) · f57–90 hold (33 f for the read) · f90 cut into B01-SH02 (the dissolve starts at f93, no overlap).
Captions: L01 cards. Sound: office ambience from f0 (aircon, far keyboard), no music; send "whoop" **f6** (NEEDS-GEN, bright, small, 0.2 s); receive pop **f57** (candidate `ui_notification-ding_01`, else NEEDS-GEN, lower and flatter, 0.2 s); a half-beat of ambience-only before the whoosh. Mix: hold; narration forward.
Build: **hard** (modern hand holding the phone, thumb rule); start from `src/painted/edu35/phone.ts` (LF-PHONE), text layer as `src/painted/edu32/office-text.tsx`.
Entry → exit: entry the chat with two earlier bubbles; exit the phone with both bubbles, "เป็นอะไร" bubble at (230, 640)–(470, 720).
Acceptance: f57 the boss bubble is on screen and the green bubble is already there (reading order) · f89 no new element enters (hold) · label legible at 270 px.

## B01-SH02 — the jump (phone glass turns to plaster)

Range: [90, 216); shot-local = scene − 90. VO: L02 first half, speech f93–209 then the "…" pause f209–220.
Camera (W): view (980, 490) → (900, 490), s 0.90 → 0.95 over f90–216 (a slow pan left that brings the crew in).
Events: **f93** phone glass → lime plaster in-canvas over f93–111 (18 f), phone frame fades f96–111, the "เป็นอะไร" bubble stays at its screen spot · f100–120 the wall paints in behind · crew W1–W6 and the scribe paint in left to right, one figure per 3 f, **complete by f131** (on "คนสร้างสุสาน…") · f170–185 W4 at the front looks at his feet · **f196–208** the bubble slides about 120 px to sit beside the scribe's mouth, its tail re-pointing to him (on "แบบเดียวกัน") · f209–216 hold (the "…" pause, the held look at the scribe).
Captions: L02 cards 1–3. Sound: whoosh with plaster-dust shimmer f93–117 (NEEDS-GEN, 0.8 s); office tone → wall air crossfade f93–117; **clerk loop enters f93**, light.
Build: **hard** (six figures and the scribe idle on twos, first use of the rig); `new: egypt-cutout-rig`, `new: egypt-scribe`, `new: egypt-workman` W1–W6, `new: egypt-wall-style` (`src/painted/edu35/cast.ts`, `cutout.ts`, `style.ts`).
Entry → exit: entry phone; exit wall with crew, scribe, bubble beside him (bubble bound to the camera).
Acceptance: f111 no phone body visible, plaster whole · f131 all seven figures drawn · f208 the bubble sits within 80 px of the scribe's mouth, tail toward him.

## B01-SH03 — stone

Range: [216, 266); shot-local = scene − 216. VO: L02 second half, speech f220–256; L03 slot starts f265.
Camera (W): view (1240, 560) → (1220, 600), s 1.30 → 1.45 over f216–266.
Events: f221–229 the scribe lifts the pen from behind his ear (on "แล้วโดน") · **f237** the hero flake lands on the stand at x 1120 (on "ลงหิน"; falls from f231, two-frame squash f237–239, dust puff f239–249) · f237–245 the bubble fades as the flake lands · **f251** pen touches, first black row writes right to left over f251–262 (on "ด้วย") · f262–266 hold.
Captions: L02 card 4 from f220. Sound: **stone clack f237** (NEEDS-GEN, 0.3 s) with dust hiss f239; reed-pen scratch **f251** (NEEDS-GEN, the episode's pen, 0.4 s). No chisel.
Build: **hard** (hand lifts the pen and writes, thumb rule on the pen grip); as B01-SH02 + `new: limestone-ostracon`, `new: reed-pen`, `new: write-on` (`src/painted/edu35/flake.ts`).
Entry → exit: entry wall, scribe pen behind ear, bubble fading in; exit flake on the stand with one row of black.
Acceptance: f237 flake contacts the stand, squash visible · f262 one black row complete · scribe's head and hand above y 840.

## B02-SH01 — the register (insert)

Range: [266, 387); shot-local = scene − 266. VO: L03 speech f270–379.
Camera (screen, Space F): push s 1.00 → 1.08 about (540, 500) over f266–387. Flake 900 px wide, front, rows 1–8 already written (black dates, N1).
Events: f272, 278, 284, 290, 296, 302, 308, 314 one small black tick runs down beside each of the eight names (under "เสมียนเช็กชื่อช่างสี่สิบคน" f270–318; no count, no numeral) · **f333** four rows dim (on "ไม่มา") · red reasons write **above** the black dates of those four rows, right to left, 8 f each: **f346, f354, f362, f370** (starting on "เขียน", the last done f378 as "แดง" ends f379) · f379–387 hold. No chip.
Captions: L03 cards. Sound: clerk loop steady; four dry ticks f278, f290, f302, f314 (NEEDS-GEN set, 0.1 s each); one wetter reed scratch per red reason at f346, f354, f362, f370.
Build: **easy** (flat insert, no hands); `new: limestone-ostracon` front, `new: write-on`.
Entry → exit: flake with rows 1–8 black; exit with four red groups above four dimmed rows.
Acceptance: f346 first red group starts above a dimmed row · f378 four red groups, no red on any other row · every chip absent.

## B02-SH02 — the vow

Range: [387, 484); shot-local = scene − 387. VO: L04 SCRIBE (Orus) speech f390–483 (words: "งานของฟาโรห์นะ" f390–429, pause to f439, "ใครขาด" f439–458, pause to f464, "ฉันจดหมด" f464–483).
Camera (W): view (1180, 470) → (1260, 450), s 1.20 → 1.32 over f387–484.
Events: f390–402 he straightens, chin up (on "งานของฟาโรห์") · f437–445 raises the reed pen like a pointer, pointing at "ใครขาด" f439 · f464 holds · **f481 taps the pen once on the palette** (on "หมด"), holds the smug pose to f484. His flake on the stand beside him shows the red marks. Scribe 600 px, face y 380–520.
Captions: L04 cards. Sound: loop a touch prouder; **reed-pen tap f481** (NEEDS-GEN, hollow, small, 0.15 s); SCRIBE dry and close.
Build: **hard** (arm and pen gesture, face); `new: egypt-scribe` pen-raised (`cast.ts`, flat key `vowHold`).
Entry → exit: entry scribe on mat facing left; exit pen on the palette, smug, held (B02-SH03 continues the pose).
Acceptance: f445 pen points toward the crew · f481 pen touches the palette · pose identical at f483 and B02-SH03 f0.

## B02-SH03 — the wall opens (transition, shortened to 36 f; see D1)

Range: [484, 520); shot-local = scene − 484. VO: none of its own; **L05 speech starts f493 (shot-local 9), under the crumble**. Design: [brief R2 transition](film-brief.md#r2-transition), VD35-19, the spike frame `LF-TR`. **All times below are the BOARD-R2 54-frame design scaled by 2/3** because the measured read leaves no pause between L04 (ends f484) and L05 (speech f493): there is only 6 frames of silence (f484–490).
Camera: phase A flat wall cam view (1260, 450), s 1.32 → 1.35 (local 0–8). From local 8 the village camera `cam: pos (-0.6, 0.85, 2.1), yaw -10, f 1000, hy 560`; phase C (local 14–36) `→ pos (-1.6, 1.5, 7.2), yaw -10 → -6, f 1000`, ease-out (a 5.1 m pull-back in 22 f; fast by design, one canvas, no blur). End frame is the establishing wide (UT01), held local 30–36 (6 f, within the 0.6 s limit).
Events (shot-local / scene-local): A crack local 1–8 (f485–492): hairlines from the pen tip through the plaster along the rulings and across the crew; a few grains drop · B open local 8–20 (f492–504): plaster breaks into 9–12 opaque flat pieces that tip, fall and leave frame by local 24 (f508); **match frame local 12 (f496)** (was f18): the 3D scribe in the same screen place and pose, head and pen tip within ±20 px of the flat scribe (LF-TR measured 0 px and 1 px at its pose; the piece state at the match frame must equal the f18 still, only the clock is scaled) · C reveal local 14–36 (f498–520): crew line at left, gate and street, cliff in first sun, cat on the wall top, bread smoke.
Captions: L05 card 1 "ที่ลาบ่อยสุดคือ" [493, 515) runs over the falling pieces (opaque, caption on top) and the first village frames.
Sound (NEEDS-GEN, scene-local): crackle **f485** (0.4 s, ends f497) in the 6 f silence; crumble-and-fall **f492** (0.8 s, to f516; Editor ducks it −6 dB under L05 from f493); village morning ambience in over f496–516 (loop 15 s); grains pattering f504–520 (0.5 s). The clerk loop continues and **steps inside at f496** (near-mono → full stereo, reed-flute first answer phrase). The wall air stops at f496.
Build: **hard** (two looks in one canvas, the match); group 1 `cast.ts` SCRIBE + CREW, `new: egypt-scribe` (3D), SET-DM1, `new: plaster-break` (`src/painted/edu35/transition.ts`, `dm1.ts`, `village-cast.ts`).
Entry → exit: entry flat wall, scribe smug with pen on palette; exit the village wide, crew line full at left, scribe at the mat out of frame at right.
Acceptance: f496 match offset ≤ 20 px · no semi-transparent blend in any frame · f519 the place reads as a village at 270 px · L05 first word is audible over the crumble (narration −0 dB, crumble ducked).

## B03-SH01 — down the line (ป่วย, ตาเจ็บ) — Q7 framing

Range: [520, 577); shot-local = scene − 520. VO: L05 speech f493–566 ("ป่วย" f523–535, pause f535–544, "บางคนตาเจ็บ" f544–566, "ตา" f555, "เจ็บ" f563).
Camera (LF-DM1-B): `cam: pos (-6.4, 1.15, 3.20) → (-6.2, 1.15, 3.27) at f555 → (-6.05, 1.15, 3.32) at f577, yaw 40.0 → 40.7 → 41.3, f 1000, hy 700` (a short truck right; the BOARD-R2 end (−5.6, 3.4) yaw 44 puts W1 off frame, see look LF-DM1 R2.1). Measured at f555: **W1 567 px** (head 512–591), W3 436, W5 354, W6 320; heads y 512–642, feet 916–1079; Fi inset and chip above y 455, clear of every head.
Events: **f523 "ป่วย"**: W2 (view `right`) bends clutching his belly (f523–533), sets the basket at his mark, turns on the cut-on-turn at f535 and walks off frame left (`walk-out-to-left`, out by f562); the Fi inset writes a red group f523–535, chip **"ป่วย"** lands f525 · **f544–555 "บางคนตาเจ็บ"**: W4 (linen eye band) puts his chisel down f548 and walks off left from f554 with a hand near the band (out by f576); inset writes f555–566, chip **"ตาเจ็บ"** replaces "ป่วย" at **f555**. Basket and chisel stay at the gaps.
Captions: L05 cards 2–3. Sound: village ambience lower; reed-pen scratch f523, f555 (the episode's pen); bare feet on packed earth very soft under both walk-offs (NEEDS-GEN, 2–3 steps each).
Build: **hard** (two walk-offs, cut-on-turn, hand at the eye); `man-spiky + new: kilt-short, P42, worried`, `man-elder + new: kilt-short + new: eye-band, new: hand-near-eye, tired`, `walk-out-to-left`; Fi inset `flake.ts`; framing `dm1NearDressing` in `looks2.ts`.
Entry → exit: entry full line at the marks (the establishing wide of B02-SH03 re-shot from the line); exit gaps at W2 and W4, basket and chisel on the ground, W1, W3, W5, W6 in place.
Acceptance: f523 W2 bent, chip "ป่วย" within 4 f · f555 chip reads "ตาเจ็บ", W4 mid-turn, band over one eye · every chin ≤ 645 · no face in y > 840.

## B03-SH02 — the scribe, "โอเค… ยังพอเข้าใจ"

Range: [577, 631); shot-local = scene − 577. VO: L06 SCRIBE speech f579–626 ("โอเค" f579–598, pause f598–601, "ยังพอเข้าใจ" f601–626; "ใจ" f618).
Camera: `cam: pos (-1.25, 0.8, 0.75) → (-1.15, 0.8, 0.70), yaw 62 → 64, f 1000, hy 700` over f577–631 (as BOARD-R2). View `front` with `quarter` left; head about 310 px, face y 300–560.
Events: f579–588 shoulders drop one step, eyes half-lidded (`tired`) · **f590–601 still** (the "half a beat" is only the 3 f measured pause, so the stillness covers the held tail of "โอเค" through the pause; D5) · **f616–624 nod once** (on "ใจ") · f624–631 writes a stroke below frame (elbow only).
Captions: L06 cards. Sound: loop drops to a single plucked note **f578–601**, returns after "ใจ" at **f626**; village ambience low.
Build: **hard** (face and shoulder acting); `new: egypt-scribe + new: kilt-scribe, new: sit-cross-legged-write, tired`.
Entry → exit: entry scribe seated writing, head level; exit pen on flake below frame, head level after the nod.
Acceptance: f588 shoulders down · f590 and f600 identical pose · f620 head at the nod's low point.

## B03-SH03 — Seba and the scorpion — Q7 end framing

Range: [631, 721); shot-local = scene − 631. VO: L07 speech f635–756 first half ("แต่เซบา…" f635–653, pause f653–661, "โดนแมงป่อง" f661–687, "ต่อย" f699, "หนัก" f707, "เลย" to f712, pause f712–724).
Camera: start `cam: pos (-2.7, 0.25, 1.2), pitch 0, yaw 22, f 1000, hy 470, near 0.05` (low at his feet; **R1.1, G3A-1**: pitch −8 at hy 560 put the feet at y 661 over 1260 px of bare sand; now feet y 715, the scorpion above the caption band; near plane 0.05 m so the sand under the lens is drawn) held f631–661 → rise f661–715, ease in-out (hy 470 → 700) → **end `pos (-4.13, 1.15, 3.62), pitch 0, yaw 28, f 1000, hy 700`** (**R1.1, G3A-2**, measured on look frame LF-SC-END: the R1 end (−3.8, 1.15, 3.0) put the seated Seba's chin at y 865, not the estimated 818; the camera moves 0.7 m back along its own view line, eye 1.15 and hy 700 kept per Q7; seated Seba chin 833, W6 kneeling chin 797, standing W3 555 px).
Events: f635 W5 Seba (blue headband, view `right`, feet apart in a working stance) taps his chisel · f635–690 the scorpion (`new: scorpion`, `src/painted/edu35/scorpion.ts`, length 0.10 m, 128 px at f650 on (−2.25, 0, 0.66), y 788–858) walks in from frame right, crosses side-on in front of his foot and turns to it (ends f690) · **f697–709 the hop** (on "ต่อย" f699, `startle-jump`, one hop), f704–716 he sits at (−2.2, 0, 0.22) holding his lower RIGHT shin above the ankle with both hands (`P33` base + `new: hold-ankle`, bend 0.12, `ouch`; reach 0.97 / 0.83 of two bones) · f705–721 the scorpion leaves right · f712–721 **R1.1:** W6 kneels just behind him at (−2.62, 0, 0.36) (`P34`, view `right`, `worried`) and puts his near RIGHT hand on Seba's shoulder (reach 0.98; help, not an embrace: the v1 face-to-face crouch read as a kiss), then lifts Seba's arm over his shoulder (`new: shoulder-support-walk` starts; it continues into B03-SH04 f721–735, partly behind the ring); dropped chisel and mallet at (−1.85, 0, 0.6) · Fi inset writes f700–711, chip **"แมงป่องต่อย"** lands f703.
Captions: L07 cards 1–3. Sound: loop softer; **dry scuttle f635–665** (NEEDS-GEN, light, no menace; 0.6 s plus tail); one pen scratch f700; no sting, no pain cue, no comic sting.
Build: **hard** (hop, sit, helping walk-off); `new: seba + new: kilt-short`, `new: workman-young + new: kilt-short`, `new: scorpion`; framing as B03-SH01.
Entry → exit: entry ground-level view of Seba's feet, scorpion off right; exit Seba seated, W6 crouched, the line behind with gaps at W2, W4.
Acceptance: f690 scorpion at the foot · f699 foot off the ground · f716 Seba seated, chin ≤ 840 · chip reads "แมงป่องต่อย".

## B03-SH04 — "ออฟฟิศเราแค่ยุงกัด" (ring inset)

Range: [721, 776); shot-local = scene − 721. VO: L07 speech "ออฟฟิศเราแค่ยุงกัด" f724–756 (ออฟ f724, ยุง about f746, กัด about f754); L08 slot starts f764, speech f775.
Camera: backdrop = **the live village from B03-SH03's end camera, held** (`pos (-4.13, 1.15, 3.62), yaw 28, f 1000, hy 700`, R1.1), no cut (D7; BOARD-R2 held B03-SH01's end frame instead, which would lose Seba's exit). Inset: circle from 0 to 640 px at (540, 490), gold ring 10 px, in-ring push s 1.00 → 1.05 over f724–776 (ring camera in desk cm: aim (0, 0, 2), 32 cm up, pitch −55, yaw 8, f 1100·s, hy 490; LF-RING). **R1.1, G3A-5:** the Fi inset fades out f721–724 and back in f776 (the 640 px ring covers its left 126 px).
Events: **f724–736 ring opens** (on "ออฟฟิศเรา") · forearm in an office shirt on a desk edge beside a keyboard (camera about 0.4 m, five-finger hand, UT14: RIGHT hand, kit `macroHand('flat')`, shows back, fingers screen right-up, thumb up; sleeve rolled to 62 % of the forearm; bite 20 % from the wrist) · f746–750 the kit mosquito lands on the forearm · **f754 bite** (on "กัด") · f757 and f762 two small fingertip scratches · f764 a tiny pink dot · hold to f768 · **f768–776 ring closes**. Behind the ring Seba and W6 finish their walk-off left (from f721, mostly hidden by f728) and the scorpion is gone.
Captions: L07 card 4 [724, 758); L08 card 1 starts f775 on the last frame of the ring.
Sound: office ambience leaks in with the ring (aircon) over village air f724–770; mosquito whine f741–752 (candidate `creature_mosquito-whine-close_01`, trimmed; Ton confirms), landing tick f750; two fingertip scratches f757, f762 (NEEDS-GEN, 0.3 s); the whine and office air out with the ring f768–776.
Build: **hard** (forearm and fingertips); `man-crop + office` (forearm and hands only), kit `mosquito.ts` (AS-MOSQUITO-R1), kit `clip-circle.ts`.
Entry → exit: entry Seba seated, W6 crouching; exit ring closed, village with the walkers gone, the line at W1, W3, W5, W6.
Acceptance: f736 ring at 640 px · f754 mosquito on the arm · f765 the pink dot is visible at 270 px · f776 ring gone, no ring pixel on the next shot.

## B04-SH01 — the boss takes a man — Q7 framing

Range: [776, 840); shot-local = scene − 776. VO: L08 speech f775–833 (lead-in silence f764–775; "แล้วก็มีคนขาด" f775–796, "เพราะ" f796, "ทำงาน" f806, "ให้" f814, "เจ้านาย" f822–833).
Camera: `cam: pos (-6.8, 1.15, 3.6) → (-7.1, 1.15, 3.6), yaw 28 → 22, f 1000, hy 700` over f776–840 (a small pan left toward the side he enters from). **The superior's mark moves from z 0.3 to z 0.7** ((−4.4, 0, 0.7), 0.4 m in front of the line; D8): at this camera he is 488 px at the start, 486 px at the end (head y 524–589); at z 0.3 he would be 445 px, under the 480 lead rule. **R1.1, G3A-3** (look frame LF-BOSS, f806): at (−4.4, 0, 0.7) his head lands 80 px from W3's and the beckoning hand covers W3's face; the mark is **(−4.7, 0, 0.75)**: 516 px, head y 510–636, x 761, midway between W1 (x 632) and W3 (x 899). W6 leaves the frame on the right near f800 (the pan moves left) and W1 stays at x 551–725.
Events: f776–800 the superior (1.80 m, wig, broad collar, long pleated kilt, staff **upright** in his left hand) walks in from the left edge to his mark, view `right`; **f800 staff butt taps the earth** as he stops (butt 0.26 m ahead of him, staff top 0.62 m over the LEFT fist, upright); f800–808 beckons with two fingers (`new: beckon`; RIGHT forearm forward at chest height, open mitten palm up, `open: 1`) · **f800–812** W3 picks up his basket and mallet and shoulders them (on "เพราะไปทำ"; **R1.1, G3A-4:** at f806 the basket is lifted at the hip in his near RIGHT hand, the mallet hangs in the far LEFT hand; it reaches the shoulder by f812; a basket on the shoulder at f806 sat behind his head against the superior's back) · **f812** W3 turns (cut-on-turn to `left`), the superior's free hand on his shoulder (`new: hand-on-shoulder`); both walk out left, clear of frame by f838 · inset writes f806–816, chip **"ทำงานให้เจ้านาย"** at **f806** (on "ทำงาน"). Only W1 and W6 remain. Boss by dress and staff, not size (VD35-21).
Captions: L08 cards. Sound: village ambience; loop continues and **misses one beat at f822** (on "เจ้านาย"; Editor cuts one drum hit); staff tap f800 (NEEDS-GEN, dull, 0.2 s); pen scratch f806.
Build: **hard** (beckon, hand on shoulder, walk-off); `man-parted + new: official-wig, new: beckon`, `man-buzz + new: kilt-short, new: shoulder-tools`; framing as B03-SH01. No look frame exists for the superior with the staff (viewer finding 7): paint one at W5.1.
Entry → exit: entry the line with W1, W3 and W6 at their marks (W2, W4, W5 gone, their tools on the ground; W6 back alone after helping Seba, [continuity](storyboard.md#cast-and-continuity)); exit W1 and W6 only.
Acceptance: f800 the staff touches the ground and is upright in every frame · f812 W3 turns · f838 both gone · no whip, rope or stick raised.

## B04-SH02 — "แล้วฟาโรห์ไม่ใช่เจ้านายเหรอ" (the mural blinks)

Range: [840, 906); shot-local = scene − 840. VO: L09 SCRIBE speech f846–893 ("แล้ว" f846–851, "ฟาโรห์" f853–870, "ไม่ใช่เจ้านาย" f871–890, "เหรอ" f890–893) then L11 speech starts f901.
Camera (LF-MURAL-START → LF-MURAL end): start `pos (-1.2, 0.9, 1.6), yaw 58, f 1000, hy 640` held f840–850 → **crane f850–882** (32 f, ease in-out) → end `pos (4.2, 4.9, 1.8), yaw 15, pitch +4, f 1150, hy 540` (f 1000 → 1150 across the crane), held f882–906. Past the mural king's kilt, belt and chest (f860–875) onto his face and double crown; the painted head 593 px at the end (measured, LF-MURAL).
Events: f840–846 **one beat of stillness** (the silence after L08 ends f833, 13 f; loop stopped) · **f846–853 the scribe jabs his pen straight up** (`new: point-up`, seated, on "แล้ว"), peak f850 · crane f850–882 · f882–888 settle on the face · **f889–892 the painted eye blinks once** (lid closed f889–892, reopens f893; on "เหรอ" f890), unmoved · f893–906 hold on the open eye (13 f, 0.43 s, so the blink lands before the cut) · cut at f906 into B05-SH01 (L11 "ใบลา" is already audible from f901, 5 f under the face).
Captions: L09 cards; L11 card 1 begins f901 over this shot.
Sound: **loop stops f833** (one-beat stop, true silence but the village air); "hmph" pluck f846 (NEEDS-GEN, one low plucked string bent down, 0.5 s); airy wind-lift f850–882 (NEEDS-GEN, 1.0 s); paint-crackle tick **f890** (0.1 s); **the loop resumes at f893**.
Build: **hard** (point-up gesture; crane over a 7 m façade; flat art on a world plane); `new: egypt-scribe, new: point-up`, `new: chapel-mural` (`PHARAOH` in `cast.ts`, `blink` face, `greet` pose; `dm1.ts` chapel).
Entry → exit: entry the scribe medium close; exit the king's face, eye open.
Acceptance: f850 pen points up · f882 the face fills y 299–892 at 540 px reading · eye closed on f889–892 only · no name, no cartouche, no smiting. Risk D3 (crane in 32 f).

## B05-SH01 — the flake flips, other flakes land (insert)

Range: [906, 964); shot-local = scene − 906. VO: L11 speech f901–958 first half ("ใบลาของหมู่บ้านนี้" f901–946, "ยังมีอีกนะ" f947–958), pause f958–967.
Camera (screen, Space F R2): s 1.00 → 0.92 over f906–964. Hero flake on the reed mat (VD35-23).
Events: **f909–921 the front flips** (squash to an edge f909–915, back opens f915–921, back already half written in black with red marks, no chip) (on "ใบลาของ") · **six other flakes (smaller, greyer, VD35-09) clack down on the mat at f938, f944, f949, f953, f957, f961** (from "นี้" to the pause; uneven spacing, accelerating; D4) · f956–964 the hero flake slides left (x 120–700); the pile fills y 520–820 at right.
Captions: L11 cards 1–2. Sound: stone flip f909 (NEEDS-GEN, 0.4 s); flake cascade f938–964 (NEEDS-GEN, six small dry stone clacks, 0.8 s); the loop thins.
Build: **easy** (insert, no hands); `flake.ts` back, `new: ostracon-pile`, `new: reed-mat-ground`.
Entry → exit: entry hero flake (front); exit hero flake back with six greyer flakes beside it.
Measured on LF-PILE (f961, group 3b, [brief](film-brief.md#w51-group-3b)): hero back 4 of 7 rows, x 120–700, y 261–679 (580 px); the six other flakes x 678–1040, y 483–844 (greyer `#d8d2c4`, 190–250 px, black strokes only, no chip); the palette (black and red cakes, two reed pens) in the awning shade at y 1418–1582, below the captions. The mat's lower part is the awning's deep shade from y 852–874 down: `caption-zone` 0.232 / 0.232 passes, so this insert needs no caption backdrop (G3B-6).
Acceptance: f915 flake at its edge · f961 six flakes on the mat · the six read greyer than the hero flake.

## B05-SH02 — the embalming booth (care set)

Range: [964, 1144); shot-local = scene − 964. VO: L11 second half "ลาไปทำมัมมี่ให้พี่ชาย" f968–1021 ("ลาไป" f968, "ทำ" f976, "มัมมี่" f981, "ให้" about f1012 ±6, "พี่ชาย" f1016–1021), L12 speech f1033–1137 ("ลางานศพทีไร" f1033–1065, "เราแค่ไปฟังสวด" f1069–1085, pause f1085–1093, "ที่นี่ต้องช่วย" f1093–1111, "ทำมัมมี่ด้วย" f1111–1137).
Camera: `cam: pos (2.6, 1.3, 2.9) → (2.4, 1.28, 2.6), yaw -32 → -34, f 1000` over f964–1144 (a slow respectful push; mid-push LF-DM2 `pos (2.5, 1.29, 2.75), yaw -33, hy 600`). W7 679 px (head 421–594) at LF-DM2.
Events: f964 the fully wrapped figure on the lion bier (no face, limbs or detail), W7 (view `left`) at its foot with a linen roll, head bowed · chip **"ทำมัมมี่ให้พี่ชาย"** on the Fo card (greyer, smaller other flake, never the hero flake) at **f976** · **f1033–1043 the round present-day inset opens** over the booth (on "ลางานศพทีไร"): two mourners in black seated in a Thai funeral hall, hands in wai, a white wreath, calm; held f1043–1093 · **f1093–1101 the inset closes** (on "ที่นี่") · **f1108–1122 W7 steps to the bier, f1122–1134 lays the roll on it gently** (on "ทำมัมมี่ด้วย", contact at f1130) · f1138–1144 hold.
Captions: L11 cards 3–4, L12 cards. Sound: loop soft and thin, respectful, **no gag sounds**; booth hush loop (village far and muffled); hall ambience (fan, soft wordless murmur) under the inset f1033–1101 with 6 f fades; soft cloth rustle **f1128** (NEEDS-GEN, 0.5 s).
Build: **hard** (wai hands, linen handling); `new: mourner-workman + new: kilt-short, P01, sad`, `new: bier-wrapped`, `woman-curly` and `woman-long + new: black-mourning, new: wai-seated`, Fo card (`flake.ts` other-flake tint), kit `clip-circle.ts` (`sets2b.ts` SET-DM2).
Entry → exit: entry W7 standing with the roll, no inset; exit the roll on the bier, W7 hands empty, head bowed.
Acceptance: f976 chip on the Fo card · f1043 inset 640 px, mourners in black · f1130 the roll touches the linen · no body detail on the wrapped figure at any frame.

## B05-SH03 — "แล้วก็… ลาไปต้มเบียร์" (courtyard)

Range: [1144, 1197); shot-local = scene − 1144. VO: L13 speech f1149–1235 first half ("แล้วก็…" f1149–1161, pause f1161–1168, "ลาไปต้มเบียร์" f1168–1192).
Camera: `cam: pos (1.7, 1.1, 2.5)` held f1144–1168, then `→ (1.65, 1.1, 2.4)` by f1197, yaw −22, f 1000, hy 560 (LF-BREW; Q7 framing not asked for this shot).
Events: f1144–1168 **the frame holds still** on the covered jar, the pot on its fire, the bread, W8 beside them arms folded (`P03`); only the fire moves (the "แล้วก็…" beat plus the measured 7 f pause; D5) · **f1168 W8 lifts the lid** (on "ลา"), stirs with the long paddle f1174–1197 (`new: stir-paddle`, `happy`) · round bubbles rise and pop from f1176 · chip **"ต้มเบียร์"** lands on another greyer Fo flake at **f1186** (on "เบียร์"). W8 781 px (head 267–465); bubbles and face above y 840.
Captions: L13 cards 1–2. Sound: **loop stops dead f1150–1170** (courtyard air only; covers "แล้วก็…" and the pause, 0.7 s, longer than the measured pause on purpose); bubbling gag **f1176–1200** (NEEDS-GEN, round comic blorps, trimmed to 0.8 s so it clears "เสมียน" at f1201; `room_pot-steam-hiss_01` is a hiss, not this); hearth crackle loop.
Build: **hard** (stirring arm, lid); `new: brewer + new: kilt-short, P03 → new: stir-paddle`, `new: beer-jar-and-pot`, `new: bread-oven`, `new: bubble-loop` (`sets2b.ts` SET-DM3, `looks3.ts` W8).
Entry → exit: entry W8 arms folded, lid on; exit W8 stirring, lid off, bubbles rising, chip on the Fo card.
Acceptance: f1160 nothing moves except fire · f1168 the lid leaves the pot · f1186 chip text "ต้มเบียร์" · W8 does not read as W2.

## B05-SH04 — the scribe writes it down

Range: [1197, 1244); shot-local = scene − 1197. VO: L13 speech second half "เสมียนก็จดให้เฉย ๆ" f1201–1235 ("เสมียน" f1201–1211, "จด" f1213, "ให้เฉย ๆ" f1220–1235).
Camera: `cam: pos (-1.05, 0.85, 1.35), yaw 60, f 1000, hy 700` (hy estimate), a 1 % push over f1197–1244. Seated about 640 px.
Events: f1199–1209 his right hand takes a fresh small flake from the pile at his right (not his own flake) · f1207 the pen from behind his ear · **f1213–1224 writes one short line**, straight face (`neutral`; scratch at **f1217**) · **f1228–1232 puts it on the pile** (stone tick f1230) · f1234–1241 pen back behind the ear · f1241–1244 hold. Five-finger 3D hands (UT14). 47 frames is tight (D10): no spare beat.
Captions: L13 card 3. Sound: village ambience low; scratch **f1217**; stone tick **f1230** (NEEDS-GEN, 0.15 s); the loop resumes at f1232.
Build: **hard** (pick up, write, put down; pen to ear); `new: egypt-scribe, new: sit-cross-legged-write, neutral`, `new: ostracon-pile`.
Entry → exit: entry hand empty, pen behind ear; exit fresh flake on the pile, pen behind ear.
Acceptance: f1217 pen on the flake · f1230 flake on the pile · f1243 pen behind the ear.

## B06-SH01 — payday in grain — Q7 framing

Range: [1244, 1363); shot-local = scene − 1244. VO: L15 speech f1248–1354 ("ส่วนค่าแรงช่างพวกนี้…" f1248–1278, pause f1278–1285, "จ่ายเป็นธัญพืช" f1285–1312, pause f1312–1318, "เงินเดือนออกเป็นกระสอบ" f1319–1354; "กระสอบ" f1344–1354).
Camera: `cam: pos (-6.3, 1.15, 3.40) → (-6.0, 1.15, 3.45), yaw 40 → 41, f 950, hy 700` over f1244–1363. BOARD-R2's truck to (−5.0, 3.7) yaw 46 puts W1 off frame left (x −444); this shorter truck keeps W1 at x about 216 → 126. Measured at the start: W1 519 px (head 528–600), W3 404, W5 330, W6 299, granary man 308; every chin ≤ 645.
Events: f1244–1278 all six workmen at their marks, each holding an empty sack (W1, W3, W5 from the near RIGHT fist at the hip; W2, W4 by the mouth in both fists at the waist; W6 open in both fists, forward); two women and a boy watch from two house doorways in the wall run (women dressed in full linen dresses with sleeves, VD35-13; G3B-1: doorways 0.8 × 1.86 m, red-ochre frames, centres at wall x −3.62 and −2.30, z −1.985; woman A at (−3.70, 0, −1.92), the boy at (−3.36, 0, −1.80), woman B at (−2.30, 0, −1.92), all `front`, `happy`, tint 0.12 toward `#b8a283`), no overseer, no stick; **the scribe is not on his mat in this shot** (G3B-4; his mat, the stand and the hero flake stay) · **f1286–1312 the granary man at (−0.9, 0, 1.0) scoops grain from the heap into W6's sack** (on "จ่ายเป็นธัญพืช"; a stream of small ochre grains) · **f1334–1352 a stack of three full sacks thumps down beside each man**, W6 first, W1 last (on "เงินเดือนออก…เป็นกระสอบ"), thumps at **f1346 and f1352** · f1352–1358 W5 Seba (walking fine) hugs his stack (`P26`, `happy`) · f1350–1360 W1 staggers once under his sack and grins (`new: stagger-load`) · f1360–1363 hold. Lead W1.
Granary man (G3B-4 note): his mark (−0.9, 0, 1.0) is 0.1 m in front of the awning's front pole (−0.9, 0, 0.9), so he is drawn after the awning front; his scoop lip sits 0.16 m above W6's sack mouth (lip (873, 733), mouth (863, 762) at f1300); `new: granary-man` = `man-ginger` card, black hair, skin `#a8744c`, `new: kilt-scribe`, a linen shoulder cloth. The grain heap at (−0.4, 0, 1.5) shows only at the right edge (x 1000+). End state measured on LF-PAY-END (f1354): stacks of three at (Wx + 0.36, 0, 0.02) behind each man, Seba's at (−1.96, 0, 0.50) in front of him so the hug reads; W1's stack holds two, the third on his shoulders behind his neck.
Measured at f1300 (LF-PAY, px): W1 529 (head 520, chin 656, x 182), W2 457, W3 415, W4 356, W5 327, W6 303, granary man 311 (chin 677, x 985), women 264 / 240 (chins 704 / 691), boy 217 (chin 738); every chin ≤ 738.
Captions: L15 cards. Sound: village ambience; loop steady and a touch brighter; grain pour f1286–1312 (NEEDS-GEN, 1.0 s); **two soft grain-sack thumps f1346, f1352** (candidate `foley_rice-sack-thud_01`, Ton confirms).
Build: **hard** (six figures, scooping, carrying); W1–W6 casting lines, `new: granary-man + new: kilt-scribe, new: scoop-pour`, `new: grain-sacks`; framing as B03-SH01.
Entry → exit: entry six men with empty sacks; exit three sacks beside each man, W5 hugging, W1 grinning under his load.
Acceptance: f1286 grain leaves the scoop · f1346 first thump with W6's stack down · f1358 all six stacks down · no face below y 840.

## B07-SH01 — the vow kept

Range: [1363, 1434); shot-local = scene − 1363. VO: L16 speech f1369–1428 ("เสมียนจดหมดจริง" f1369–1392, pause f1392–1398, "อย่างที่ลั่นไว้" f1398–1428).
Camera (screen, Space F R2) for the insert, f1363–1395: s 1.00 → 1.04; then a cut at **f1395** (in the pause) to the village: `cam: pos (-1.7, 0.9, 0.25), yaw 86, f 1000, hy 650`, held to f1434 (**G3B-2**, measured: the R1.1 camera (−1.0, 0.9, 1.3) yaw 60 sat 0.41 m behind the awning's front pole, which filled the left third, framed the scribe at x 184 facing out of frame, and a profile hold puts the 0.385 m flake over his face; at hy 700 his chin measured 865).
Events: f1367–1379 the full front flips once to the full back (both full, red above black) (on "เสมียน") · **f1389 the pen taps the flake** (on "จดหมด", the same tap as B02-SH02) · f1395 cut to the scribe: he faces the lens (`front`), both fists hold the flake (front side) up beside his face on his LEFT (screen right) by its lower corners, LEFT fist on the outer corner, RIGHT fist across the chest on the inner corner (`P17`, seated, `smug`, nod +0.06 chin up), the pile (now 14 flakes, about 0.36 m) behind him on his right; raised f1395–1405 · hold to f1434. **Mittens, not five-finger hands (G3B-3):** the lens is 1.85 m from him, past the 1.5 m close-shot limit ([hand-drawing section 4](../../../../.claude/skills/hand-drawing/SKILL.md#4-scale-mitten-or-five-fingers)). **The insert has no pen or hand (G3B-5, FL01 rule: a floating pen read as a stick):** the f1389 tap is the sound only.
Measured (px): insert front at f1365 (s 1.003) 902 wide, y 175–825, 8 rows, no card yet; back at f1388 (s 1.031) 928 wide, y 166–834, 7 rows; two greyer pile flakes cropped at the right (top y 639); the insert mat's shade passes `caption-zone` (0.233 / 0.232), no backdrop (G3B-6). LF-VOW (f1405): scribe 567 px seated (head 565, chin 805, x 449), flake 237 px at x 567–804, y 672–843, fists (618, 820) and (783, 829), seat 1132; pile y 895–1062 at x 335.
Captions: L16 cards. Sound: tap **f1389** (as B02-SH02); **the loop slows and drops out f1428–1441**, village air fades with it under the first L17 words.
Build: **hard** (two-hand hold); `new: egypt-scribe, P17, smug`, `flake.ts`, `new: ostracon-pile` (look code `worldPile` and `otherFlake` in `src/painted/edu35/looks5.ts`), `new: reed-mat-ground` (`reedMat`).
Entry → exit: entry insert of the full front; exit scribe holding the flake, loop out.
Acceptance: f1379 back side shown, both sides full · f1395 scribe's face above y 840 with the flake beside it · f1433 no loop audible.

## B07-SH02 — the valley (L17 first half)

Range: [1434, 1538); shot-local = scene − 1434. VO: L17 speech f1441–1535 ("สุสานฟาโรห์ในหุบเขา" f1441–1480, "ถูกงัด" f1481–1492, "ไปหลายหลุม" f1493–1510, "ในสมัยโบราณ" f1511–1534, pause f1534–1543).
Camera: `cam: pos (18.0, 1.6, 8.0) → (3.0, 1.6, 8.0), yaw 0, pitch +3, f 900, hy 720` over f1434–1538, linear (0.14 m/f); mid-truck x 10.5 falls at f1486, which is the LF-VK frame. Foreground boulders slide faster than the cliff.
Events: five doorways under the moonlit cliff, starry sky (UT03, not black) · f1478 tiny figures (about 70 px) begin levering at three doors · **f1488–1494 the blocking at the door at x 9.5 breaks open to a dark gap, three blocks pulled onto the steps** (on "งัด" f1490) · the rest stay still · no tomb name, no treasure.
Captions: L17 cards 1–3. Sound: music out (the loop is already out); dry night wind loop; **distant dull stone scrape f1484–1508** (NEEDS-GEN, far, 0.8 s, unnamed).
Build: **hard** (tiny lever figures move); SET-VK (`sets2b.ts`), `new: robber-dark, new: lever-push` ×3.
Entry → exit: entry door row at far right, all blocked; exit door row at left with the x 9.5 door open.
Acceptance: f1486 matches LF-VK composition · f1494 one door dark, four blocked · no figure larger than 80 px.

## B07-SH03 — the museum and the hold (L17 second half)

Range: [1538, 1675); shot-local = scene − 1538. VO: L17 speech f1544–1610 ("แต่แผ่นหินใบลา" f1544–1573, pause f1573–1579, "ยังอยู่ใน" f1579–1598, "พิพิธภัณฑ์" f1600–1610); slot ends f1615; **hold f1615–1675 (60 f = 2.0 s)**.
Camera: `cam: pos (0.9, 1.3, 2.8) → (0.35, 1.25, 1.05), yaw -18 → -15, f 1200, hy 560` (kit sign, brief R2.2), dolly f1538–1610 ease-out, **settles f1610**, held to f1675 (65 f).
Events: f1538 the hall: the hero flake (same drawing, real size) on a small stand in a plain glass case on a dark plinth, one warm downlight, a dim blue-grey hall with two far cases (no shapes with text) · dolly in f1538–1610 · **f1600–1610 on "พิพิธภัณฑ์" the move settles and the light settles** (the downlight eases about 10 %) · f1610–1675 hold. No museum caption or label card; glass is two thin highlight lines. End: flake about 418 px wide; the plinth crosses the caption band, plain dark.
Captions: L17 cards 4–5; the last card is on until f1625, then the frame holds with no text.
Sound: museum hall room tone from f1538 (NEEDS-GEN, large quiet hall, soft HVAC, no footsteps); **soft stinger f1600** (NEEDS-GEN, plucked dyad and felt-soft frame-drum tap in the loop's key, hall tail, 1.2 s to f1636); **ending sound in the hold (UT15): one dry reed-pen tick f1625 (0.3 s), then the frame drum's two-step clerk rhythm once at f1640 and f1655, very soft, resolving on the tonic by f1670** (NEEDS-GEN); the track ends f1675.
Build: **easy** (slow dolly, light settle); SET-MU (`sets2b.ts`), `flake.ts`.
Entry → exit: entry the hall, the case far; exit the case 418 px wide, still, last sound resolved.
Acceptance: f1610 camera stops and the light stops · f1625 tick audible, no other sound · f1674 flake 418 ± 10 px wide · `caption-zone` passes (LF-MU 0.207 / 0.323).

## Deviations from the storyboard where the measured read breaks a planned beat (fixed inside the shot, no redesign)

| ID | Shot | Planned | Measured | Fix |
| --- | --- | --- | --- | --- |
| D1 | B02-SH03 | 54 f wall opening in a VO-free pause after L04 | L05 starts 6 f after L04 ends (slot f490, speech f493); no pause exists | 36 f (×2/3), L05 runs under the crumble, match frame f18 → local f12 (f496), village ambience and loop "steps inside" at f496, B03-SH01 starts f520 so "ป่วย" (f523) lands in the village. The user is not asked: a 0.6 s gap would need a voice re-lock |
| D2 | B01-SH02 / label | label 4 s | 4 s = f120, the crew first stand at f131 | label held to f132, fade f132–147 |
| D3 | B04-SH02 | crane over "แล้วฟาโรห์…เจ้านายเหรอ" | L09 is 1.55 s (46 f); L11 starts 8 f after it | crane 32 f (f850–882), blink f889–892, hold 13 f, cut at f906 with L11's first 5 f over the face. If the Editor sample shows judder, shorten to 24 f from f856 |
| D4 | B05-SH01 | six clacks on "ยังมีอีกนะ…" | that phrase is 12 f plus a 9 f pause | clacks spread f938–961 from "นี้", cascade 0.8 s |
| D5 | B03-SH02, B05-SH03 | "half a beat" / one beat of stillness | pauses are 3 f (f598–601) and 7 f (f1161–1168) | picture holds cover the word tail plus the pause (f590–601; f1144–1168); the loop stops cover f578–601 and f1150–1170 |
| D6 | B03-SH03 | end `pos (-3.4, 1.0, 2.5)` | with Q7 (hy 700) seated Seba's chin sits at 856 (caption band) | end camera `pos (-3.8, 1.15, 3.0)`, standing Seba 542 px, seated chin 818 |
| D7 | B03-SH04 | backdrop = B03-SH01's end frame held | Seba's helped walk-off would be lost; the ring opens f724, 3 f after the pause ends | backdrop is the live B03-SH03 end camera; ring covers the walk-off from about f728 |
| D8 | B04-SH01 | superior on the line (z 0.3), about 480 px | 445 px at the Q7 camera | his mark z 0.7 (488 px); camera yaw and pos as listed |
| D9 | B06-SH01, B03-SH01 | BOARD-R2 trucks to (−5.0, 3.7) yaw 46 and (−5.6, 3.4) yaw 44 | W1 off frame (x −444 and off left) | shorter trucks as listed (the same fix the look frame LF-DM1 took in R2.1) |
| D10 | B05-SH04 | no time stated | 47 f for pick up, write, put down, pen to ear | kept, beats listed; flagged as tight |

The Q7 horizon (hy 700) also lowers every head 60–140 px against hy 560; all heads and chins stay above y 840 and every lead stays at least 480 px except the group shots (VD35-16 allows a group lead).

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| User | None blocking. Optional: if the 36 f wall opening (D1) feels rushed in the draft, the only fix is a 0.6 s gap before L05, which re-opens the voice lock for L05 onward | open (optional) |
| Editor | Confirm word-level cut points (±4 f) and the caption splits against the track; L05 under B02-SH03 as laid out (answers the voice-lock question); caption backdrop in sunlit village shots (VD35-02 R2.1); label fade f132–147; loop stops and one-beat stops listed in the sound lines; B03-SH04 ring over the live village | open |
| Boss | Builds from this sheet only. Hard shots first by the Build lines: B01-SH01–SH03, B02-SH02, B02-SH03, B03-SH01–SH04, B04-SH01–SH02, B05-SH02–SH04, B06-SH01, B07-SH01–SH02; easy: B02-SH01, B05-SH01, B07-SH03. New work for the timing: the 36 f transition clock (`transition.ts`), the `dm1NearDressing` and the Q7 cameras in the shots' SET-DM1 builds | open |
| Ton | Every cue above with its frame; the fixed list is unchanged except the frame moves (crackle f485, crumble f492, stinger f1600, ending tick f1625, drum f1640 and f1655) | open |
| Film (W5.1 look frames) | **Group 3a done (R1.1):** LF-SC, LF-SC-END, LF-RING, LF-RING-DOT, LF-BOSS ([brief](film-brief.md#w51-group-3a)). **Group 3b done (R1.2):** LF-PAY, LF-PAY-END (B06-SH01), LF-VOW-FRONT, LF-VOW-BACK, LF-VOW (B07-SH01), LF-PILE (B05-SH01) ([brief](film-brief.md#w51-group-3b)). No own look frame (covered by element stills or a neighbour's set): B01-SH02, B01-SH03, B02-SH01, B02-SH02 (group 1 wall stills), B03-SH02, B05-SH04 (CK02-SCRIBE poses on SET-DM1); B03-SH01 uses the passed LF-DM1-B | done (viewer check and page publish open) |

Element captures: none new (look stills only, store `projects/edu/EDU/previews/ep35-w3-g1`, `-g2a`, `-g2b`). Editor scene sample: proposed B02-SH03 into B03-SH01 (f484–577, the transition with L04 end and L05, W2 and W4 walk-offs).

## Change log

- 2026-11-22 `EDU-EP35-SCENES-R1` — first timed scene sheet (W4.5, Film, film-apply): all 20 shots re-timed to `EDU-EP35-VOICE-R1` (1675 f at 30 fps, user listen passed); stable shot IDs, reveals and story order kept, passed designs kept; user decisions Q6 (keep as is) and Q7 (LF-DM1-B framing for B03-SH01, B03-SH03 end, B04-SH01, B06-SH01) applied; deviations D1–D10; no still repainted, rows unchanged (`EDU-EP35-ROWS-R5.1`).
- 2026-11-22 `EDU-EP35-SCENES-R1.1` — W5.1 look frames group 3a (Film, fresh invocation): numbers measured on the painted frames replace estimates in B03-SH03, B03-SH04 and B04-SH01 (deviations G3A-1–G3A-5, [brief](film-brief.md#w51-group-3a)): B03-SH03 start camera pitch 0, hy 470, near 0.05; B03-SH03 end and B03-SH04 backdrop camera (−4.13, 1.15, 3.62) (seated chin 865 → 833); Seba seated at (−2.2, 0, 0.22) holding his shin, W6 kneeling behind with a hand on his shoulder; ring camera and hand line; Fi inset hidden under the ring; superior mark (−4.7, 0, 0.75); W3 lifts the basket at f806, shoulders by f812. Timing, shot IDs, reveals and VO unchanged; Q7 eye 1.15 m and hy 700 kept in every Q7 end frame.
- 2026-11-22 `EDU-EP35-SCENES-R1.2` — W5.1 look frames group 3b (Film, fresh invocation): numbers measured on the painted frames in B05-SH01, B06-SH01 and B07-SH01 (deviations G3B-1–G3B-6, [brief](film-brief.md#w51-group-3b)): B06-SH01 two house doorways in the wall run for the women and the boy, the scribe sits out the shot, the granary man drawn after the awning's front pole, stack positions; B07-SH01 village camera (−1.7, 0.9, 0.25) yaw 86 hy 650 with the scribe facing the lens, mittens at 1.85 m, no pen in the insert; the mat inserts' deep shade passes `caption-zone` (no backdrop). Timing, shot IDs, reveals and VO unchanged; the Q7 framing kept in B06-SH01.
