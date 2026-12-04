# NAT-EP02-SHORT fixlist

User verdict on the R3 Draft (4 Dec 2026, chat, four notes; no pass yet). One pass per owner per round ([AI12](../../../docs/coordinator.md#ai12)). Round 1. Invocations this round: Boss 1, Editor 1.

| # | Shot / line | Note (user's words) | Owner | Status |
| --- | --- | --- | --- | --- |
| 1 | 3q-L shots (B03-SH01, B03-SH02, B06-SH02 and any other angled view) | "เช็คขนาดมุมเอียง เหมือนตาขวาโตเกินไป หรือตาซ้ายเล็กเกินไปไหม (ถ้าไม่ได้ตั้งใจ)": check the two eyes' sizes on the angled view; if the difference is not the intended foreshortening, fix it | Boss | done 4 Dec (far eye 0.50 -> 0.875 of near; `tqlScales`; build note 03 round 1) |
| 2 | all captions | "ฟ้อนต์ซับขอใหญ่กว่าเดิม": larger caption font | Editor | done 4 Dec (EP02 override `CAPTION_STYLE.scale` 1.4 -> 1.8: 71.4 -> 91.8 px, +28.6 %; EP01 untouched; build note 06 round 1; draft `..._draft_w53-r3.mp4`; r2 had ghost captions, fixed in build note 06) |
| 3 | L19 "อึพวกเธอต่างหากที่ไม่มีมุม" (B06-SH05) | "'อึ' เสียงเบามากจนนึกว่าอุทาน": the first word "อึ" is too quiet and sounds like an exclamation; make it clearly audible | Editor | done 4 Dec (r3 gain + stretch was too quiet by ear; r4: the "อึ" of L01 "อึฉันเอง" spliced in (0.182 s, -14.5 dB RMS, was -39.3), line length unchanged, caption boundary 2097 -> 2093, full read `full_r1.4_kore-leda-l19splice.wav`, draft `..._draft_w53-r4.mp4`; by-ear check open) |
| 4 | side-view walking (B04-SH01; also B06-SH01/SH02 walk if side-L) | "ตอนเดินมุมข้าง ขยับตัวมากกว่านี้ได้ไหม": more body movement in the walk | Boss | done 4 Dec (B04-SH01 only walks; `walkPose`: lift 3.5, roll 0.6 deg, nod 0.3 deg, sway 2.5 px; note 03 round 1) |

Open items from the Editor's draft pass (Ton/Boss/Film, not the user's notes): M09 sting offset and two EP08b background windows (Ton); `render-inputs.ts` font crash bypassing the scene cache (Boss); B06-SH03 text tidy and caption retime L18/L19 confirm (Film).

Editor round 1 (4 Dec; draft r4 supersedes r2, r3): M09 sting moved to file start g2128 so the swell lands on g2138; the file also has an initial ting at its first sample that now sounds at g2128 (about 2 dB under the swell): Ton to trim or re-pick. EP08b windows g383-426, g968-1000 still open (Ton).

Row #3 (4 Dec, after listening to r4): user chose wording R1.3 for L19 and a Gemini re-read; 3 takes in `out/NAT-EP02-SHORT/qa-r5/` (store `lines/L19_r1.5-t1..t3.wav`) wait for the user to pick; then splice, re-time, mix, render r5. Caption unit already reads "ก็อึของพวกเธอ" (timing still r4).

Row #3 final (4 Dec): user picked take t1 (R1.3 wording); full read r1.5, timeline 2182 f (72.73 s), draft `..._draft_w53-r5.mp4` supersedes r2-r4; by-ear check of the new read, the SH04/SH05 cut at g2054 (Boss/Film), cue-sheet.md M08/M09 frames (Ton), review-rows.json end 2187 (Film) are open.

Ton round 1 (4 Dec, on draft r5): M09 sting ting removed (new filed `stinger_button-sting-glass_02`, file start g2132, swell on g2133); EP08b windows g383-426 and g968-1000 now 20.5 and 20.6 dV (bed ramps in `sound-cues.json`, accent gains lowered; `sound-mix.py` reads `ramp`); cue-sheet.md frames at draft r5 (M08 stop 2133, end 2182, S36 g1970, S37 g2007). `sound-cues.py` 0 problems, `mix-levels.py` 0 FAIL. Editor: the stem was re-baked, so the final render needs this stem; nothing else open for Ton.

W6 final (4 Dec): rendered by the user with the review page skipped (his choice); Editor QA passed (build note 06 "W6 final QA"); the Final verdict is the user's.
