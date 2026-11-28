# E38-C01-S01 — timed scene-sheet index (EDU-EP38-SHORT)

Deliverable: `EDU-EP38-SHORT` · Revision: **`EDU-EP38-SCENE-R1`** (first timed pass, W5.1) · Status: **ready-for-dev** · Timing: **checked-with-audio** (measured on the locked track; no blockout yet)
Inputs: script [EDU-EP38-SCRIPT-R2](../script.md) (user-approved; not edited) + fact-check [EDU-EP38-FACT-R2](../fact-check.md) (`ready-for-storyboard`; FACT-R1 constraints 1–7 bind through VD38-05/06/11/12/17/18/19) · brief [EDU-EP38-BRIEF-R2.2](../film-brief.md) (VD38-01–VD38-22, set plans SET-XS / STAGE / EDGE / FARM / OFFICE-NOW, CAM-XS) · storyboard [EDU-EP38-BOARD-R2.2](../storyboard.md) (17 shots, passed 17/17 by the user on ROWS-R3.1, W3.3) · look frames locked W3.2 (code `src/painted/edu38/`, `looks.ts` cameras `LF_*_CAM`; decisions D1 farm fence 0.9 m with the rats visible, D2 waxed moustache in every pose, D3 one copper coin in LF-COIN) · voice lock W4.3 (user-approved): `out/EDU-EP38-SHORT/voice5/track-A-lively-x1.05.wav`, store `projects/edu/EDU/voice-lock-ep38-pass3/`, per-line times `voice-measure-r5.json` key `track-A-lively-x1.05` (Kore narrator, Orus inspector on L02, L03, L07, L13)
Target: branch `claude/pending-concepts-78e6c3` at `243764b` plus the uncommitted look code in `src/painted/edu38/` · **30 fps** · **durationFrames 1956** (65.2 s: speech ends 63.18 s, 2.0 s hold) · 1080 × 1920 · composition offset 0 (one story scene = the whole Short)
Evidence: runtime unverified (no plate, no blockout) · render/samples none · audio sync: line edges from `voice-measure-r5.json` and a 10 ms envelope pass on the locked wav (±1 f); word onsets inside a line from a Whisper word pass on the same wav (±3 f, marked `±3`; Whisper's Thai boundaries are approximate, so Editor checks every cut marked `ear` by listening) · projection: `scripts/shot-projection.py` on every world-space shot ([projection-run.py](../projection-run.py) over [projection-shots.json](../projection-shots.json), output [projection-R1.txt](../projection-R1.txt)) · user approval: none for this revision (the storyboard pass W3.3 covers BOARD-R2.2; deviations below are listed for the user)

Shot sheets: [b01.md](b01.md) (B01, 4 shots) · [b02.md](b02.md) (B02, 3) · [b03.md](b03.md) (B03, 5) · [b04.md](b04.md) (B04, 2) · [b05.md](b05.md) (B05, 2) · [b06.md](b06.md) (B06, 1). User rows: [../review-rows.json](../review-rows.json) `EDU-EP38-ROWS-R3.1`, unchanged (no shot changed because of timing). Review page: not rebuilt in this pass.

## Units and conventions

- **Clocks.** Composition-global = scene-local (offset 0). Shot-local `L` = global − shot start. Ranges are half-open `[start, endExclusive)`. Frame of a time t = `int(t × 30 + 0.5)`.
- **World spaces** (brief: [set plans](../film-brief.md#set-plans-metres-estimates-for-the-look-frames-bosss-measured-frames-win)): metres, +x right, +y up, +z toward the main camera; ground y 0 in every set (sewer invert y −2.5 in XS). Spaces: **XS** (SET-XS, origin the street on the cut plane above the sewer axis), **STAGE**, **EDGE**, **FARM**, **NOW** (SET-OFFICE-NOW). Code constants win where they differ from the brief text: `xs.ts` `PIPE (−0.9, −1.6, −0.65)`, `LEDGE_Y −2.2`, `LEDGE_Z −0.45`, `BOAST_MARK (0.3, 0, −1.0)`, `DESK {cx 6.0, cz −1.3, top 0.76}`; `stage.ts` `POOL (0, 0, −1.6)`, `POOL_R 2.4`; `farm.ts` `SHELF x −2.4 … 0.16, z −0.7`.
- **Camera line** (kit `YCam`, `looks.ts` `ycam(x, y, z, yaw, f, hy, pitch)`): `cam: pos (x, y, z), yaw° (0 looks −z, + turns toward +x), pitch° (+ up), f px, hy px (principal row)`. `→` gives the state at the named frame; easing is stated per shot; Boss interpolates with `kit/ycam.ts` `mixYCam`. The camera is the only transform owner of framing; no picture-stage zoom except the stage iris in B01-SH03 (VD38-05) and the belief-bubble clip in B04-SH02.
- **Characters** are kit cards squared to the lens (`squareToCam`), views `front` / `left` / `right` / `back`; heights (brief VD38-04): INSPECTOR 1.80 (+0.08 helmet), CATCHER 1.76, TOWNSWOMAN 1.55, ELDER 1.64, FARM WOMAN 1.64, POLE CARRIER 1.72, WORKER 1.60 (`estimated`, kit `woman-bob`), MANAGER seated. Head 0.425 m (four-head rig), so standing chin = height − 0.425. Rats ×1.4 (body 0.32 m, back 0.13 m, sit-up 0.26 m). Walk stops land on cycle phase 0/1 (DF-20261031-painted-walk-bob-authored-hang). Casting lines: [brief cast](../film-brief.md#cast-casting-lines-kit-catalog-checked-after-the-design) (one home); shot blocks name only pose/face/state.
- **Chrome and captions** (brief VD38-06): `@TamMaiLa` top-left with **แต่งเติมจากเรื่องจริง** under it, frame 0 to frame 1955, no fade. Captions EP26 size (71.4 px), band **y 1090–1344**; faces, the ledger page, the bubble and every reveal above y 1060 (checked per shot in `Projection`). Suggested cards in each shot follow the spoken wording; **Editor owns the caption retime**. No in-picture writing anywhere (VD38-19). Caption shade per shot is Editor's (six of seven look frames fail the 0.25 band-mean default in daylight; brief VD38-20).
- **Sound IDs.** `MUS-01` the inspector's waltz (one cue, brief [sound direction](../film-brief.md#sound-direction)); beds `AMB-XS-UP` (boulevard), `AMB-XS-DOWN` (sewer), `AMB-DESK` (boulevard + wordless queue murmur), `AMB-NOW`, `AMB-EDGE`, `AMB-FARM`; STAGE has no bed (dry dead air). One-shots `SFX-<shot>-n` at shot-local frames. Every cue is designed for its shot; a library ID is a **candidate** Ton tests ([fit beats reuse](../../../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)), otherwise `NEEDS-GEN`. The **coin family** (small copper coins on wood, dry) opens the video (B01-SH01) and closes it (B06-SH01, UT15 ending).

## Voice anchors (measured, track-A-lively-x1.05)

Line edges: `voice-measure-r5.json` (Whisper-aligned) cross-checked with envelope pauses (10 ms blocks, silence < 0.01 FS for ≥ 80 ms). Cue words `±3`.

| Line | Who | Speech [s] | Frames | Cue-word onsets (global frame) | Pause after (envelope) |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.21–4.04 | 6–121 | หาง 6 · แลก ≈22 · เงิน 31 · (pause 44–47) · แล้ว 47–53 `ear` · ไม่มีหาง 66 · วิ่ง 90 · เต็มเมือง 101 | 125–132 |
| L02 | INSPECTOR | 4.39–10.14 | 132–304 | ที่ว่า 132 · เต็มเมือง 140 · เล่นใหญ่ 172 · (pause 188–197) · แต่ปี 197 · 1902 204 · ฝรั่งเศส 239 · ซื้อหาง 256 · จริงนะ 266 · ที่ฮานอย 287 | 304–311 |
| L03 | INSPECTOR | 10.37–13.12 | 311–394 | เมืองนี้ 311 · ทันสมัย 329 · ที่สุด 352 · เอเชีย 369 | 393–401 |
| L04 | NARR | 13.35–17.37 | 401–521 | ท่านผู้ตรวจ 401 · อยากไล่หนู 417 · แต่หนู 450 · บ้านใหม่ 464 · ท่อระบายน้ำ 482 · ซะงั้น 502 | 521–530, 534–542 |
| L05 | NARR | 18.15–20.45 | 545–614 | ฝรั่งเศส 545 · กาฬโรค ≈565 · (pause 580–588) · ก็เลย 588 · ตามล่าหนู 592 | 615–624 |
| L06 | NARR | 20.80–23.50 | 624–705 | คนล่าหนู 624 · ชาวเมือง 650 · เอาหาง 664 · แลกเงิน 682 · ได้ 697 | 708–716 |
| L07 | INSPECTOR | 23.83–28.47 | 715–854 | เอาแค่หาง 715 · ก็พอ 742 · (761–765) · คุณส่งหาง 765 · (798–805) · ผมขีดนับ 805 · (822–833) · ง่ายจะตาย 833 | 854–862, 869–872 |
| L08 | NARR | 28.96–33.27 | 869–998 | ยอดหนู 870 · (907–917) · เกิน 907–917 `ear` · 20,000 ≈930 · ในวันเดียว 950 · ตามรายงาน 970 | 1000–1009 |
| L09 | NARR | 33.80–37.55 | 1014–1127 | เหมือน 1015 · ให้โบนัส 1024 · ตามยอด 1046 · (1062–1074) · เอกสาร 1074 · (1093–1098) · ก็ 1092–1098 `ear` · ปั่น 1103 · สิจ๊ะ 1112 | 1127–1140 |
| L10 | NARR | 37.80–41.67 | 1134–1250 | แต่ 1135–1140 · เจ้าหน้าที่เจอ 1142 · หนูเป็น ๆ 1163 · ไม่มีหาง 1184 · นอกเมือง 1227 | 1251–1260 |
| L11 | NARR | 42.20–46.02 | 1266–1381 | เจ้าหน้าที่เชื่อว่า 1267 · คนจับหนู 1300 · ตัดหาง 1331 · แล้วปล่อย 1345 · ออกลูก 1361 | 1381–1391 |
| L12 | NARR | 46.35–50.58 | 1391–1517 | แล้วนอกเมือง 1391 · คนตั้ง 1428 · ฟาร์ม 1443 · เลี้ยงหนู 1451 · เอาหาง 1472 · แลกเงิน 1495 · อีกจ้ะ 1507 | 1518–1525 |
| L13 | INSPECTOR | 50.83–56.90 | 1525–1707 | เดี๋ยวนะ 1525 · (1539–1553) · ถึงขั้น 1553 · เปิดฟาร์ม 1562 · เลยเหรอ 1586 · (1596–1604) · ผมจะกำจัดหนู 1604–1607 · (1649–1660) · นี่ผมจ่าย 1660 `ear` · ค่าเลี้ยง 1678 · ด้วยเหรอ 1697 | 1707–1714 |
| L14 | NARR | 57.12–63.18 | 1714–1895 | ท่อใหม่ 1714 · ท่านผู้ตรวจ 1732 · ทันสมัยจริง 1766 · หนูได้บ้านฟรี 1802 · ท่านได้หาง 1843 · เต็มโต๊ะ 1874 | hold 1895–1956 |

Notes: L11|L12 measure gap 0.0 s is a Whisper artefact; the envelope pause 46.02–46.35 s (f1381–1391) is the boundary used here. L09 "นี่ผมจ่าย"/"ก็" onsets differ between Whisper and the envelope by up to 6 f; the envelope edge is used for cuts and marked `ear`.

## Shot map

| Shot | Beat | Line(s) | Global [start, end) | Frames | Set | Claims / clues | Build | Runtime |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L01 a | [0, 45) | 45 | XS desk insert | F002, F004; CL03 | hard | planned |
| B01-SH02 | B01 | L01 b | [45, 127) | 82 | STAGE | comic (F006 scale); CL03 | hard | planned |
| B01-SH03 | B01 | L02 a | [127, 192) | 65 | STAGE | correction of L01 (OF01) | hard | planned |
| B01-SH04 | B01 | L02 b | [192, 304) | 112 | XS section | F002, F004, F001 | easy | planned |
| B02-SH01 | B02 | L03 | [304, 397) | 93 | XS section | F001; CL01 | hard | planned |
| B02-SH02 | B02 | L04 | [397, 538) | 141 | XS section | F001; CL01 | hard | planned |
| B02-SH03 | B02 | L05 | [538, 618) | 80 | XS street | F009 | easy | planned |
| B03-SH01 | B03 | L06 | [618, 711) | 93 | XS street | F002, F004, F005; CL02 | hard | planned |
| B03-SH02 | B03 | L07 | [711, 864) | 153 | XS street | F004 (invented line); CL02 | hard | planned |
| B03-SH03 | B03 | L08 | [864, 1011) | 147 | XS street | F003 (caption only); CL02 | hard | planned |
| B03-SH04 | B03 | L09 a | [1011, 1094) | 83 | NOW | analogy | hard | planned |
| B03-SH05 | B03 | L09 b | [1094, 1131) | 37 | XS street | analogy payoff; F005 | hard | planned |
| B04-SH01 | B04 | L10 | [1131, 1262) | 131 | EDGE | F006; CL03 | hard | planned |
| B04-SH02 | B04 | L11 | [1262, 1386) | 124 | EDGE + bubble | F006 (attributed); CL02 | hard | planned |
| B05-SH01 | B05 | L12 | [1386, 1521) | 135 | FARM | F007; CL02 | hard | planned |
| B05-SH02 | B05 | L13 | [1521, 1711) | 190 | FARM | invented reaction | hard | planned |
| B06-SH01 | B06 | L14 + hold | [1711, 1956) | 245 | XS section | F001, F004; CL01 | hard | planned |

Sum 1956 f. **Build classes: hard 15, easy 2** (B01-SH04, B02-SH03; both easy only once the inspector card and the `hold-up-pinch` / `sit-write` arms exist from their hard shots). Runtime mapping: Editor fills the timeline index per shot.

**ER15 check (trial, items 1–4).** Card **หางหนูแลกเงิน…** on screen from frame 0 with หางหนู spoken from f6 (item 1). The B01-SH01 push starts at frame 0 and the first cut is at **f45 (1.500 s)**, inside the envelope pause f44–47 after "เงิน…" (item 3; VD38-22 "≤ 45"). Frame 0 = LF-COIN: bundle 847 px wide (78 %) and the brightest region (item 4). No card repeats the picture: "1902" and "ฮานอย" are caption-only, with no date, sign or place in any picture (item 2). **No shot breaks ER15.** ER16 (first character line before 4 s) is missed at 4.39 s, accepted by the user for this trial; nothing in the picture plan can move it.

## Sound plan (index; cue descriptions live in the shot blocks)

| Shots | Music `MUS-01` | Bed |
| --- | --- | --- |
| B01-SH01–SH03 [0, 192) | none | SH01 faint room air; STAGE none |
| B01-SH04 [192, 304) | pickup from f197 ("แต่ปี"), two bars building, ducked under his line | `AMB-XS-UP` fades in from f200 |
| B02-SH01 [304, 397) | full; boast motif + glockenspiel from f329 ("ทันสมัย") | `AMB-XS-UP` + `AMB-XS-DOWN` low |
| B02-SH02 [397, 538) | continues, low-passed with the boom f428–462 | XS mix follows camera height (down by f462) |
| B02-SH03 [538, 618) | **out** at the cut f538 (6 f tail) | `AMB-XS-UP` low |
| B03-SH01 [618, 711) | back lighter (pizzicato + accordion) | `AMB-DESK` |
| B03-SH02 [711, 864) | boast motif quoted once on "ก็พอ!" f742 | `AMB-DESK` |
| B03-SH03 [864, 1011) | thinned to pizzicato | `AMB-DESK` |
| B03-SH04 [1011, 1094) | **out** at the cut | `AMB-NOW` |
| B03-SH05 [1094, 1131) | bright two-bar turn from f1094; its second bar runs into B04-SH01 and becomes the held note | `AMB-DESK` |
| B04-SH01 [1131, 1262) | one held low accordion note, fading out by f1250 | `AMB-EDGE` |
| B04-SH02 [1262, 1386) | none | `AMB-EDGE` low |
| B05 [1386, 1711) | none | `AMB-FARM`; one-beat stop before "เดี๋ยวนะ…" |
| B06-SH01 [1711, 1956) | boast motif slow and slightly flat from f1766, pizzicato cadence f1897; silent after | `AMB-XS-DOWN` → `AMB-XS-UP` with the boom; out with the last clink |

Ending (UT15, Film's choice): the last coin, SFX-B06-SH01-5, a single dry copper coin on the wooden desk in the hold, then silence to f1956. NARR ducking: music about 14 dB under VO (brief); INSPECTOR a touch closer and drier.

## Boss dependencies

| Owner | Dependency / acceptance | Consumers | Status |
| --- | --- | --- | --- |
| Boss | `new: rat-cartoon` motion: `run` and `trot` cycles on their own seeded phase clock (rat.ts states take `ph`), `hop`, `sit-up`, `shrug`, `look` (head to lens), `curl` sleep, `stand-look`, yawn-stretch (`new`), nibble (`new`); reversed run clock for the rewind; babies ×0.5 | B01-SH02, SH03, B02-SH01, SH02, B04-SH01, SH02, B05-SH01, SH02, B06-SH01 | stills exist (`rat.ts`), motion missing |
| Boss | Inspector arms and acting: `hold-up-pinch`, `dust-palms`, `look-at-palm` (stills on CK-INSPECTOR); `new: shoo-flick`, `new: tick-air`, `new: sit-write`, `new: lean-over-fence`, seal slam with kit `stamp.ts` timing; `gasp-recoil`, `stand-up`, `coin-count`, `nod` from `kit/motions.ts` | B01-SH03, SH04, B02-SH01–SH03, B03-SH01–SH03, SH05, B04, B05-SH02, B06 | partial (stills) |
| Boss | Close-shot hands for B01-SH01: catcher RIGHT `pinch` (built in LF-COIN) + INSPECTOR RIGHT index push on a coin (`new`), via `kit/hand3d.tsx` | B01-SH01 | partial |
| Boss | SET-XS section/street toggle and desk loads `bare` → 1 → 4 → 5 + ledger → row + baskets → heap to y 1.35 m (`xs.ts` `bountyItems`); SET-STAGE iris; foreground fence-post cluster in FARM (`new`, B05-SH01) | XS shots, B01-SH03, B05-SH01 | sets exist; heap, iris, post cluster missing |
| Boss | Belief bubble (sepia, `kit/clip-circle.ts`) with three panels and indigo mitten hands | B04-SH02 | missing |
| Boss | Crowd cost: 22 rats in one frame (B01-SH02), about 14 in B06-SH01; half-size render timing; record a dev finding if slow | B01-SH02, B06-SH01 | unknown |
| Ton | Every `NEEDS-GEN` cue and the candidates in the shot blocks; `MUS-01` with the boast motif; cue sheet | all | not started |

## Deviations from BOARD-R2.2 (not timing-forced; storyboard and rows not changed)

Framing and caption-band fixes found by the projection run; the story beat of each shot is unchanged. Listed so the coordinator can show the user.

| Shot | Board said | Sheet does | Reason |
| --- | --- | --- | --- |
| B01-SH01 | push about 20 % to f30 | push 12 % (camera 0.553 → 0.487 m from the knot) | the W3.1 bundle is already 78 % of the width at f0 (board planned about 62 %); 20 % pushes it off both edges before the coin lands. VD38-22 acceptance (≥ 10 %) still met |
| B01-SH03 | two steps in | three brisk steps from x 1.95 | at x 1.4 he would already be in frame at the cut |
| B02-SH03 | yaw 36 → 37, hy 960 | yaw 38 → 39, hy 800 | at hy 900+ the sheet he signs sat in the caption band (y 1128–1148) |
| B03-SH02 | `pos (5.0, 1.1, 0.9)`, yaw 50 → 58, f 1500; catcher at (5.15, −1.1) | `pos (5.05, 1.1, 0.75) → (5.1, 1.1, 0.7)`, yaw 26 → 27, f 1100; catcher stepped up to (5.3, −1.1) | the board yaw put both men outside the frame; the catcher is at the left edge as the board intends |
| B03-SH03 | camera z −0.75, yaw 92 → 88; first queue figure soft at left | camera z −1.25, yaw 90; no queue figure | board camera put the inspector at x ≈ 196 and the queue sits behind the lens; ledger page kept above y 1060 |
| B03-SH04 | LF-NOW hy 860 | hy 825 | at hy 860 the stack and envelope reach y 1091–1097 at the end of the push |
| B03-SH05 | baskets set down beside the row on the stone flags; two extras join the back of the queue | baskets swung up onto the near desk end; no extras | ground near the desk projects into the caption band (y 1170–1330); the back of the queue is outside the frame at this camera |
| B04-SH01 | the rat sits up on "ไม่มีหาง" | `stand-look` on all fours, head to the lens | look-locked LF-EDGE pose (W3.2) |
| B04-SH02 | `hy 1100`, bubble y 180–820 | `hy 990`, bubble y 180–750 | at hy 1100 his chin lands at y 1143, in the caption band |
| B05-SH02 | he straightens fully; farm woman far off | he straightens partway (face 1.25 → 1.40 m) and the camera booms up with him; the farm woman is moved to (1.0, 0, −1.0) so her nod is in frame | full upright puts the rat in the caption band in the close end frame; at (−2.3, −0.2) she is outside the frame |

## Open items

| Owner | Item | Status |
| --- | --- | --- |
| Editor | Listen-check the four `ear` boundaries (L01 "แล้ว", L08 "เกิน", L09 "ก็", L13 "นี่ผมจ่าย"); a word that moves by more than 3 f moves its action key, not the cut | open |
| Editor | Caption shade per shot (daylight sets fail the 0.25 default) | open |
| Boss | Measure each plate against the shot's `Projection` line; report rat lead as body length px (VD38-04) | open |
| User (via coordinator) | The deviations table above (no question blocks the build) | for information |

## Element captures

Look frames and element sheets, look-locked W3.2: store `projects/edu/EDU/previews/EDU-EP38-SHORT/w31r-looks/` (LF-COIN, LF-STAGE, LF-XS, LF-DESK, LF-NOW, LF-EDGE, LF-FARM, CK-INSPECTOR, CK-RAT, `sheet.png`; source `src/painted/edu38/looks.ts`, render `render-looks.sh w31r`). Limitations: stills only; no motion, contact over time or crowd cost proven. Editor scene sample proposal: B01-SH01 → B01-SH03 (frames 0–191), the ER15 opening and the inspector's first entrance.

## Change log

- 2026-11-22 `EDU-EP38-SCENE-R1` (Film, W5.1): first timed sheets for all 17 shots against the W4.3 voice lock (65.2 s, 1956 f); projection run R1; Build lines (hard 15, easy 2); Sound lines for Ton. No shot added, retired or re-ordered; storyboard BOARD-R2.2 and rows ROWS-R3.1 unchanged (no timing-forced change). Deviations listed above.
