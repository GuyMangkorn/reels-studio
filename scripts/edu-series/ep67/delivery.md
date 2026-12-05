# EP67 — แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า: เด็กมหาลัยปะทะลุงยาม

Review: fast lane

- Record `EDU-EP67-DELIVERY-R1`, 2026-12-04. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP67-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C214](../concepts/C214.md), round R37. W0.3 pick (structured question, 2026-12-04, with C215–C217, C219); start (chat, 2026-12-04): "ทำ C214 ก่อน".
- **Visual: painted 3D camera** (project default), size M ([C214 Film annotation](../concepts/C214.md)). Safety framing: no foot or shoe is actually caught; the clog toe creeps a few mm and is flicked back.
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV).
- Task file [task.md](task.md).

| Deliverable | Stage / Next owner |
| --- | --- |
| EDU-EP67-SHORT | W6c cover V1 picked (user, 2026-12-05), W6d publish copy written ([publish-copy.md](publish-copy.md)), published locally status ready with final sha256 2d9bd306 (not uploaded) / user R4 on the Final tab, W7 pinned, W8 deliver |

## Taken for the user

- Episode ID EP67: next free number after EP61 (R37 pick note in [../delivery.md](../delivery.md)).
- Short only (the concept names one Short).
- Hook (W1.1b, fast lane): **H1**, HK01 broken certainty, opening line "แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า" ([hook options](short/hook-options.md) `EDU-EP67-HOOKS-R1`).
- Script approved at R2 (user, structured question, 2026-12-04): `EDU-EP67-SCRIPT-R1` as written; Boat O01–O05 not taken (optional). Fact-check [fact-check.md](short/fact-check.md): `ready-for-storyboard`, no must-fix. Premise partly supported ([research](research.md)): the brush is never said or shown to push or stop a foot.
- Ending (user, 2026-12-04): keep the 2 s hold on Bank's face (ER03); the last-word cut is not taken.
- Title (user, 2026-12-04): "แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า: เด็กมหาลัยปะทะลุงยาม" (no BTS: Thai equipment unverified).
- Length (W1.4): `EDU-EP67-SCRIPT-R1` projected 60.3 s at x1.00 with the hold, 63.1 s at x0.95 (limit 63.0 s); trims T1–T4 in [script-notes](short/script-notes.md). Estimated, no real read.
- Storyboard questions Q1–Q5 (user, 2026-12-04, chat: "ผ่านหมดนะ เอาตามแนะนำได้เลย"): all approved as recommended ([storyboard.md](short/storyboard.md#answers-user-2026-12-04-structured-question-at-r2)). Boat still checks the L09 shelf picture.
- Caption size (user, chat, 2026-12-04: "ฟ้อนใหญ่กว่านี้นิดนึง", then "กำลังดี" at 81.6 px): EP67 captions use `CAPTION_SCALE` 1.6 (81.6 px), a step above the EP26 default 71.4 px ([memory](../../../docs/memory/caption-size-ep26-default.md)). Cards must be shorter and more frequent: the widest look-frame card (L09 'เกือบทั้งหมดเป็นยางนิ่ม ๆ') is about 870 px at this size against the 768 px safe box (estimated from the sheet, not measured); Editor splits it and checks with `scripts/caption-zone.py`. Look frames v6 (`out/edu67/looks/v6/`) carry this size.
- Look frames approved (user, chat, 2026-12-04, "ผ่านทั้ง 4"): LF67-MACRO, LF67-ESC, LF67-SECTION, LF67-SHELF at v6 (`out/edu67/looks/v6/`; store `projects/edu/EDU/looks/ep67/`). Open, not approval items: Boat's check of the L09 shelf picture; Film confirms the five camera and staging values Boss changed from the board ([build-notes](short/build-notes/01-boss-look-frames.md)); brush-rub pose, yellow-band reading and escalator motion are W5 checks.
- RV pace (user, structured question, 2026-12-05): narrator **1.00**, 2 s hold kept, no trim; projected about 60.6 s ([rv-sample.md](short/rv-sample.md)). Whistle must sit inside the 0.26 s gap or under the tail of L01 so L02 starts before 4 s (ER16).
- Character name (user, chat, 2026-12-05, "เปลี่ยนชื่อตัวละครเป็นบอสได้ไหม", confirmed it is BANK in a structured question): audience-facing Thai name **บอส** replaces บังค์ in the script, captions, rows and concept file; stable ID `BANK` and English prose keep `Bank` (no clash with the Boss role); see [script.md](short/script.md) Name change. The cached RV sample L03 take still says บังค์; W4.2 generates the full read with บอส.
- Voice approved (user, chat, 2026-12-05, "ถูกแล้ว อนุมัติเสียง"): `EDU-EP67-VOICE-R3`, `public/narration/EDU-EP67-SHORT-narration-v3.wav` (48.99 s, 50.99 s with the 2 s hold). Voice lock done; next W5.1 Film timed scene sheets, W5.2 Boss, W5.2s Ton.
- Timed scene sheets (Film, W5.1, 2026-12-05): `EDU-EP67-BOARD-R2` ready-for-dev, 1530 f (51.00 s). The open checks are settled in [storyboard.md](short/storyboard.md#w51-decisions): Boss's five values confirmed (D1–D5; cuffed jeans now in every Bank shot), brush-rub pose specified (D6), flat yellow band kept in wides and given a bristle edge in mid shots (D7), escalator motion set as a W5.2 draft check (D8), caption cards split to ≤ 15 columns for 81.6 px (D9), music stop moved to the B02-SH04 cut (D10). Still open: Boat's L09 shelf picture check.
- Sound cue sheet (Ton, W5.2s, 2026-12-05): [sound-cues.json](sound-cues.json) on `EDU-EP67-BOARD-R2`: 32 cues, 25 library sounds (24 generated new, 1 library `stinger_coin-glint-shimmer_01`), locked in `src/videos/edu-ep67/assets.lock.json`; levels rows per beat; measured, not listened; `sound-cues.py` fails only on 'not in the timeline' until Editor places them.
