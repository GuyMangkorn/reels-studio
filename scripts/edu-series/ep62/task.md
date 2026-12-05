# Tasks — EP62

Record: [delivery.md](delivery.md) · Review: fast lane · Updated: 2026-12-04, coordinator

## EDU-EP62-SHORT

**Now:** W5.2 Boss batches K0 + L (SH01–SH02) on BOARD-R3, Boss open items decided by Film in BOARD-R4 / ROWS-R4 (2026-12-05, camera and staging only, timing unchanged; sound cues unchanged); W5.2s Ton sounds from the BOARD-R3 Sound lines **Next:** M1 after K0, then R, A, C in parallel; coordinator publishes ROWS-R3 (review page: pending)

- [ ] W0 Ideation
  - [x] W0.1 Preaw concepts (R33, C191)
  - [x] W0.2 Film annotation (in C191)
  - [x] W0.3 **R1** User picks a concept (C191, 2026-11-29)
- [ ] W1 Script lock
  - [x] W1.1 Boat research
  - [x] W1.1b Hook: Preaw options, script on the recommended one (fast lane: H1 HK09 "บันไดเลื่อนดับ… แต่ทำไมขาวูบ?", [EDU-EP62-HOOKS-R1](short/hook-options.md), Preaw 2026-12-04)
  - [x] W1.2 Preaw script ([EDU-EP62-SCRIPT-R1](short/script.md), [notes](short/script-notes.md); projected 62.9 s at x1.00 on EDU-EP57-VOICE-R1 rates, 65.9 s at x0.95, limit 63.0 s; dialogue 32.2 %, first character line about 2.9 s; no hold; Preaw 2026-12-04)
  - [x] W1.3 Boat fact-check
  - [x] W1.4 Length check (R2: 62.9 s at x1.00 on EDU-EP57-VOICE-R1 rates, 65.9 s at x0.95, 53.0 s on EP55 rates; limit 63.0 s; L08 O01+T1 and L15 O03 at unchanged syllable counts; Preaw 2026-12-04)
  - [x] W1.5 **R2** User approves the script (user approved [EDU-EP62-SCRIPT-R2](short/script.md), structured question, 2026-12-04)
- [ ] W2 Brief and storyboard
  - [x] W2.1 Film brief (text) ([EDU-EP62-BRIEF-R1](short/film-brief.md); untimed storyboard [EDU-EP62-BOARD-R1](short/storyboard.md), 23 shots; Film 2026-12-04)
  - [x] W2.2 Film storyboard rows ([EDU-EP62-ROWS-R1](short/review-rows.json), 23 untimed shots, built to out/review-pages/EDU-EP62-SHORT/; film-apply 2026-12-04)
  - [x] W2.3 Storyboard page published — https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP62-SHORT (ROWS-R1, hub version 1796393613-2ae0, 2026-12-04)
- [ ] W3 Look frames and storyboard pass
  - [x] W3.1 Look frames on the page (LF-MALL, LF-LAB, LF-AUTO + SH-CAST cast still, r2 in `review-rows.json` `looks`, page rebuilt, not published; viewer check pending; [build-notes](build-notes.md#w31-look-frames-film-2026-12-04); Film 2026-12-04)
  - [x] W3.2 **R2** Look frames approved (2026-12-04, structured question)
  - [x] W3.3 **R2** Storyboard passed (23/23 shots, B01 line crossing kept; 2026-12-04, structured question)
- [ ] W4 Voice lock
  - [x] W4.1 **RV** User picks the pace: x0.95; script over the 63.0 s limit is accepted, no cut (2026-12-04, structured question)
  - [x] W4.2 Narration generated and measured ([EDU-EP62-VOICE-R1](short/voice.md): x0.95, 52.52 s, Kore + Leda/Puck/Edge child, not listened to; Editor 2026-12-04); re-done as [EDU-EP62-VOICE-R2](short/voice.md) (L17 Gemini Zephyr, L19 Kore short call, 53.41 s; Editor 2026-12-04)
  - [x] W4.3 **R2** User approves the voice — EDU-EP62-VOICE-R2 (L19 as R2, deadpan low take; R3 "มาย" take not used; 53.41 s, 1602 f; 2026-12-04, structured question)
- [ ] W5 Draft
  - [x] W5.1 Film timed scene sheets ([EDU-EP62-BOARD-R3](short/storyboard.md) ready-for-dev on VOICE-R2, 1602 f; [EDU-EP62-ROWS-R3](short/review-rows.json) timed, page rebuilt locally, not published; Boss batches K0, M1, R, L, A, C; Film 2026-12-04)
  - [x] W5.2 Boss assets and shots (23 shots as stills in painted 3D; BOARD-R4; Film batch check and fixlist round 2 applied; B04-SH06 arms not straight, open for Film; no video yet, draft cut at W5.3)
  - [x] W5.2s Ton sounds and cue sheet ([sound-cues.json](sound-cues.json) on BOARD-R3: 70 cue entries, 37 sounds = 32 generated + 5 library, none NEEDS-GEN; levels rows written; build [sound-build.py](short/sound-build.py); measured not listened; episode lock pending until src/videos/edu-ep62 exists, run [sound-lock.sh](short/sound-lock.sh); Ton 2026-12-04)
  - [x] W5.3 **R3** Draft passed (draft rendered 2026-12-05, user R3 passed all ("ผ่านทั้งหมด", 2026-12-05): `out/EDU-EP62-SHORT/clips/_draft_cut.mp4`, [build-notes](build-notes.md#w53-editor-integration-and-draft-cut-editor-2026-12-05); Editor)
- [x] W6 **R4** Final passed (user "ผ่าน" 2026-12-05; final `out/EDU-EP62-SHORT/EDU-EP62-SHORT.mp4`; 23 scenes pinned)
- [x] W6c Cover and title
  - [x] W6c.1 Pick 1: five pictures
  - [x] W6c.2 **R4** Pick 2: cover and title (user pick, structured question, 2026-12-05: cover C4 "ไม่มีใครผลัก / แต่ตัวเซ!" on P4, title T3 "รู้ว่าบันไดเลื่อนดับ ห้ามขาวูบได้มั้ย?"; final `out/ep62-cover/final/C4-nobody-pushed.png`)
- [x] W6d Publish copy (Cover role; [publish-copy.md](publish-copy.md), title T3 ⭐, not posted; 2026-12-05)
- [ ] W7 Pinned
- [ ] W8 Deliver
  - [x] W8.1 Assembled from the cache, picture lock (final render 2026-12-05 passed R4, scenes pinned)
  - [x] W8.2 Delivery render, cover and publish copy published (store.py publish, 2026-12-05: publish/edu/EDU/EDU-EP62-SHORT/ video + cover C4 + copy)
  - [ ] W8.3 **Time** Scheduled on YouTube and posted (user: not uploaded yet, 2026-12-05)
  - [ ] W8.4 Kit intake
