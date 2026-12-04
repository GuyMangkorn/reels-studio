# EP42 — Why morning breath (ปากเหม็นทุกเช้า)

- Record `EDU-EP42-DELIVERY-R1`, 2026-11-23. Review: fast lane + RV listen (user, chat 2026-11-23: "Yes, EP42 too"; [RV](../../../docs/delivery-workflow.md#fast-lane): the user hears a ≤ 10 s sample at 0.95 and 1.00 and picks the pace before the full read, W4.1).
- Channel `edu`, project `EDU`. Short only, Full pipeline.
- Selection [C150, round R26](../concepts/C150.md), CAT01 Science. User pick (chat, 2026-11-23): "C149 C150 C153", then "เริ่ม 150 ก่อนเลย" as EDU-EP42-SHORT. Round R26 was the user's request "ให้แพรวหา คำถามขึ้นต้นด้วยทำไมได้ กับเรื่องใกล้ตัวให้หน่อย 6 เรื่อง". No Film annotation was run before the pick.
- Style profile: edu defaults, Kore narration, painted 3D camera (project defaults).
- Research [EDU-EP42-RESEARCH-R1](research.md) (Boat). Hook H5 (user, chat 2026-11-23: "เอิ่ม hook เริ่มด้วยทำไมตื่นตอนเช้าแล้วปากเหม็นได้มะ แล้วค่อยเข้าบทพูด ตลก"; [hook-options.md](short/hook-options.md)); script [EDU-EP42-SCRIPT-R1.1](short/script.md), 59.9–63.3 s estimated, fact-check [R1 and R1.1 PASS](short/fact-check.md). R2 script approved by the user (structured question, 2026-11-23: "อนุมัติ + ชื่อโอม"); boyfriend renamed ต้อง → โอม.
- Task file [task.md](task.md).

| Deliverable ID | Stage / Next owner | Editorial and timing | Production |
| --- | --- | --- | --- |
| `EDU-EP42-SHORT` | W2.2 brief and rows done / coordinator publishes the storyboard page (W2.3) | Script R1.1 approved; 59.9–63.3 s `estimated` | [Brief EDU-EP42-BRIEF-R1](short/film-brief.md) `ready-for-mark`; [storyboard EDU-EP42-BOARD-R1](short/storyboard.md), [rows EDU-EP42-ROWS-R1](short/review-rows.json) (21 shots, untimed); review page: pending |

## Change log

- 2026-11-23, coordinator: created the record after the pick.
- 2026-11-23, coordinator: RV listen round restored for this deliverable (user: "Yes, EP42 too"); W4.1 now waits for the user's pace pick from the 0.95 / 1.00 sample.
- 2026-11-23, Film: W2.1–W2.2 brief, untimed storyboard and review rows; ending sound chosen (UT15, in the brief).
- 2026-11-23, coordinator: storyboard review page published (W2.3): https://claude.ai/artifact/3ryE5s7Tv1o47VhUN51g8M (page removed 2026-12-04), slug `172c5f4e-ddac-4c0a-b831-da04afa6fd46`, version `1795438956-ea4b`, rows EDU-EP42-ROWS-R1 (untimed, 21 shots, Q1–Q3). Verdicts live in its db under `reviews/<shot ID>@board`, mirrored to `reviews.json` with `verdicts.py --pull`.
- 2026-11-23, coordinator: user passed the whole storyboard (21/21 ok on the page) and chose to continue in the fast lane; Q1–Q3 take the brief's defaults (fantasy look, flashback and mouth characters kept). Mirrored to short/reviews.json.
- 2026-11-23, coordinator: page republished with look frames v9 (rows EDU-EP42-ROWS-R1.2, artifact version 1795441925-e961); viewer check v9 passed 4/4 ([viewer-check-looks.md](short/viewer-check-looks.md)); voice read x1.00 with L00 fixed (short/voice-measure.json). Waiting for the R2 sitting.
- 2026-11-23, coordinator: R2 passed by the user (chat: "ผ่าน 1.00"): look frames v9, storyboard, voice Kore narrator at atempo x1.00 with Ohm Algenib and Fah Achernar. The user then asked what look frame 1 (LF-LIPS) shows; it was explained.
- 2026-11-23, coordinator: W5.1 done (SCENE-R1, BOARD-R2, ROWS-R2, BRIEF-R1.1; 1731 frames = 57.70 s at x1.00). Needs-film items settled by the coordinator: B02-SH03 provisional FOOT-HIGH close kept, B06-SH02 cup already by her pillow, B04-SH01 maid stays a mini-character. W5.2 Boss and W5.2s Ton started in parallel.
- 2026-11-23, coordinator: W5.2s done: cue sheet [sound-cues.json](sound-cues.json) (35 generated rows, 0 library; lock src/videos/edu-ep42/assets.lock.json). Ending chord MUS-A6 (UT15) and the MUS-A joins are unheard; the user should listen at R3.
- 2026-11-23, coordinator: W5.2 done: 21/21 plates (EDU42-<SHOT>, exists-unintegrated), per-shot anatomy checks in build-notes.md (Boss, stills only). Open items accepted by the coordinator: B02-SH03 as built, B06-SH02 grade, mug on the lap, thermos stays in hand. W5.3 draft cut started (Editor).
- 2026-11-23, coordinator: W5.3 draft cut done (57.70 s, 21 shots, 35 cues placed; first viewer check 18/21, fix batches 1–2 by Boss, B04-SH03 rebuilt CAMP-CLOSE by Film design DV8; second viewer check: B06-SH01 and mark pass, B04-SH03 still reads as covering the nose, so it goes to the user with a row note per the two-round rule; notes in [viewer-check-fix2.md](short/viewer-check-fix2.md)). Channel mark now `CHANNEL_MARKS.edu` = NG Story. Draft page published for R3: https://claude.ai/artifact/3ryE5s7Tv1o47VhUN51g8M (page removed 2026-12-04), slug `172c5f4e-ddac-4c0a-b831-da04afa6fd46`, version `1795451992-9227`, rows EDU-EP42-ROWS-R2.2; verdicts under `reviews/<shot>@draft`. Unheard: MUS-A joins, A3/A5 fades, A6 chord, X06 hum, voice lines.
- 2026-11-24, coordinator: R3 round 1 user verdicts (page ROWS-R2.2): 16 shots ok incl. B04-SH03; change on B01-SH01 (unreadable), B01-SH03 (smoke), B03-SH01/SH02 (cheeks), B05-SH04 and B06-SH03 (Ohm's palm too big). Fix batch 3 by Film (B01-SH01 restaged as DV9 two-shot, LF-LIPS v10) and Boss; fresh viewer check [viewer-check-fix3.md](short/viewer-check-fix3.md): all pass, 12 M polish items (B03-SH01 blast slabs, B01-SH02 puff chain, cheek highlight ovals, B05-SH04 palm-up hand in the caption zone). Page republished, artifact version `1795456239-bcab`, rows EDU-EP42-ROWS-R2.3; the changed shots ask again. `reviews.json` mirror still holds the pre-R3 answers; pull the db before the next round.
- 2026-11-24, coordinator: user chose L15 take1 (chat "ใช้เทก 1"): Ohm B05-SH04 re-voiced, Algenib whisper style; draft cut re-rendered; page republished, artifact version `1795456690-dd27`, rows EDU-EP42-ROWS-R2.3 (new draft cut file). Unheard by the agents; word sync with the sniff/turn (G1392-1426) to be judged by the user.

## W5.3 / W6 — R3 draft passed, final rendered (2026-11-24, coordinator)

- R3 round 2: user said in chat "ผ่านหมดแล้ว เข้า W6 เลย". All 21 draft verdicts recorded `ok` in `reviews.json` (`verdicts.py --pass-open draft --round 2026-11-24`, note "default (round 2026-11-24)"; the new draft cut changed every clip hash, so the page asked again). The db_write ops were not sent to the page db.
- Render stage: final · whole video · gate W5.3 21/21. `render.mjs EDU-EP42-SHORT --rows=…` 194.59 s, 21 of 21 scenes repainted (first render). `out/EDU-EP42-SHORT/EDU-EP42-SHORT.mp4`, 1080x1920, 30 fps, 1731 f = 57.70 s, -14.1 LUFS, -1.4 dBTP. Log `out/logs/ep42-final.log`. Frames sampled at 9 times, sheet `out/qa/edu42/final/sheet.png`; no listening, no full frame check.
- Final tab published: artifact version `1795492037-6b59` (page copy of the MP4 re-encoded crf 24, 11.9 MB, because publish_files caps files at 20 MiB; the delivery file is the 21.8 MB original). Awaiting one Final verdict `video@final`.

## W6 Final ok, pin and publish (2026-11-24, coordinator)

- User, chat: "Final ผ่านแล้ว pin เลย". Final verdict recorded from chat only; the page db `video@final` was not read or written.
- Pinned all 21 scenes (`pin.mjs EDU-EP42-SHORT pin-rows short/review-rows.json`, render 2026-11-24T03:43:22Z).
- Cover: user picked C2 "ปากคุณ / เหม็นมั้ย?", title T3 "นอนเฉย ๆ ทั้งคืน… ทำไมตื่นมาปากเหม็น?", no "เรื่องสมมุติ" tag on the cover (AskUserQuestion, 2026-11-24). C2 and T3 share "ปาก" and "เหม็น" (CV02): user decision. Cover `out/qa/edu42/cover2/C2-final.png`, copy `short/publish-copy.md`.
- `store.py publish` (W8.2): `~/ReelsStore/publish/edu/EDU/EDU-EP42-SHORT/` (video, cover, copy, title). Not scheduled or posted; the time is the user's call (W8.3).

## W8.3 Scheduled upload (2026-11-24, coordinator)

- User: "ลงวันนี้เลย 19:00 youtube ใส่ปกให้ด้วย". Channel check: `list_videos` showed NG Story's EDU titles. The calendar showed another video (sg_YPwtj9wI) already scheduled for 18:00 the same day; the user's time stands.
- Uploaded `TdTn38hIYlg` (https://youtu.be/TdTn38hIYlg), private until 2026-11-24 19:00 +07:00 (12:00Z), cover C2 set, title T3, description from the publish copy, tags NGStoryTH, กลิ่นปาก, ความรู้รอบตัว, shorts, category 27, language th. Synthetic-media disclosure left off (cartoon, not realistic); the user has not confirmed that choice.
- Not posted yet: `--posted` after it is public.
