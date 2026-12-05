# Tasks — EP67

Record: [delivery.md](delivery.md) · Review: fast lane · Updated: 2026-12-04, coordinator

## EDU-EP67-SHORT

**Now:** W6 final re-rendered after Boss's anatomy fixes (Editor, 2026-12-05, user: "ผ่าน เรนเดอร์ใหม่"): EDU-EP67-SHORT 1080x1920, 51.00 s (1530 f), -14.0 LUFS, TP -2.1 dBTP; video republished without cover ([build-notes/07](short/build-notes/07-editor-w6-final-rerender.md)); R4 Final review pending **Next:** Cover pick (W6c), publish copy (W6d), user R4 on the Final tab (scenes unpinned: pin after ok), then W8.2

- [x] W0 Ideation
  - [x] W0.1 Preaw concepts (R37, C214)
  - [x] W0.2 Film annotation (in C214)
  - [x] W0.3 **R1** User picks a concept (C214, 2026-12-04)
- [ ] W1 Script lock
  - [x] W1.1 Boat research (`EDU-EP67-RESEARCH-R1`, [research.md](research.md), 2026-12-04): premise PARTLY supported; must-fix: 'brush pushes the foot back to the middle' is overstated (soft barrier, not a guard)
  - [x] W1.1b Hook (fast lane: H1 HK01 taken, `EDU-EP67-HOOKS-R1`, [short/hook-options.md](short/hook-options.md), 2026-12-04; user sees all four at R2)
  - [x] W1.2 Preaw script (`EDU-EP67-SCRIPT-R1`, [short/script.md](short/script.md) + [script-notes.md](short/script-notes.md), 2026-12-04): projected 60.3 s at x1.00 with the ER03 hold (58.3 s cut-on-last-word alternative for R2), dialogue 32.5 %, first character line ~3.7 s; Boat F01 must-fix applied
  - [x] W1.3 Boat fact-check
  - [x] W1.4 Length check: projected 60.3 s at x1.00 with the 2 s hold (estimated, EDU-EP57-VOICE-R1 rates)
  - [x] W1.5 **R2** User approves the script: EDU-EP67-SCRIPT-R1 as written, 2 s hold kept, title without BTS (2026-12-04)
- [ ] W2 Brief and storyboard
  - [x] W2.1 Film brief (`EDU-EP67-BRIEF-R1`, [short/film-brief.md](short/film-brief.md), 2026-12-04): ready-for-mark; SET-ESC, INSERT-SECTION, INSERT-SHELF; VD67-01–13; 5 fast-lane choices (Q1–Q5)
  - [x] W2.2 Film storyboard rows (`EDU-EP67-BOARD-R1`, [short/storyboard.md](short/storyboard.md), 23 shots in [short/shots/](short/shots/), untimed, 9 hard / 14 easy; [review-rows.json](short/review-rows.json) `EDU-EP67-ROWS-R1`, built to out/review-pages/EDU-EP67-SHORT/, 2026-12-04): review page pending (coordinator publishes)
  - [x] W2.3 Storyboard page published on the review hub: https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP67-SHORT (ROWS-R1, 23 shots, 2026-12-04)
- [ ] W3 Look frames and storyboard pass
  - [x] W3.1 Look frames LF67-ESC, LF67-MACRO, LF67-SECTION, LF67-SHELF rendered and viewed (Boss, 2026-12-04; draft then final stills; `src/painted/edu67/`; sheet out/edu67/looks/v5/sheet.png, store projects/edu/EDU/looks/ep67/v5/; [build-notes/01](short/build-notes/01-boss-look-frames.md); not approved, open items listed)
  - [x] W3.2 **R2** Look frames approved: LF67-MACRO, ESC, SECTION, SHELF v6 (user, 2026-12-04, 'ผ่านทั้ง 4')
  - [x] W3.3 **R2** Storyboard passed: Q1–Q5 approved as recommended (user, 2026-12-04, 'ผ่านหมดนะ เอาตามแนะนำได้เลย')
- [ ] W4 Voice lock
  - [x] W4.1 **RV** User picked pace 1.00 (2026-12-05; hold kept, no trim; samples in rv-sample.md)
  - [x] W4.2 Narration generated and measured (EDU-EP67-VOICE-R2, x1.00, 50.96 s with the 2 s hold, first character line 3.01 s; measure in short/voice-measure.json; Editor, 2026-12-05). R2 = R1 with only L15 retaken after the user heard it unclear (Edge Niwat -10%, lighter Praat shift, F0 295 Hz; L15 start 46.81 s unchanged, 2.13 s long, was 1.94 s); track narration-v2.wav, v1 kept; W4.3 still open
  - W4.2 R3 (Editor, 2026-12-05): L15 retaken again, user still heard วิ้ง as วิ่ง. Cause: ว is a low-class consonant, so วิ้ง (ไม้โท) is the HIGH tone (rising) and วิ่ง (ไม้เอก) the FALLING tone; the R2 syllable went up then down (410->450->414 Hz), a fall = วิ่ง. Gemini references end rising (Puck L04 265->313 Hz, narrator L05 194->239 Hz). Pick t3c = t2b with only the Puck วิ้ง syllable (Praat child-boy family, F0 335, formant 1.22) spliced in (rise 333->395 Hz, +2.3 st); alternatives t3a (Edge 'หวิ้ง' splice, falls: rejected) and t3b (whole Puck line through Praat). L15 start 46.81 s, 2.15 s long, total 50.99 s with the 2 s hold (limit 63.0), 0 Gemini requests; track narration-v3.wav (v1, v2 kept; [voice-gen-r3.py](short/voice-gen-r3.py)); not approved, W4.3 open
  - [x] W4.3 **R3** User approves the voice (EDU-EP67-VOICE-R3, user, chat, 2026-12-05: "ถูกแล้ว อนุมัติเสียง"; วิ้ง heard correct in v3)
- [x] W5 Draft
  - [x] W5.1 Film timed scene sheets (`EDU-EP67-BOARD-R2`, [short/storyboard.md](short/storyboard.md) + 23 [shots/](short/shots/), timed on VOICE-R3: 1530 f = 51.00 s with the hold; ready-for-dev; D1–D10 confirm Boss's five values, brush-rub pose, yellow band, motion check, caption splits for 81.6 px, music stop on the B02-SH04 cut; rows `EDU-EP67-ROWS-R2` timed, review page: pending; [build-notes/02](short/build-notes/02-film-timed-sheets.md); Film, 2026-12-05). Open: Boat L09 shelf picture check
  - [x] W5.2 Boss assets and plates (23 plates EDU67-<shot>, batches A–E, draft + final stills viewed and measured, one fix pass, open items for Film/user, not approved; [build-notes/03](short/build-notes/03-boss-w52-plates.md); Boss, 2026-12-05)
  - [x] W5.2s Ton sounds and cue sheet (EDU-EP67-SHORT, 2026-12-05): 25 sounds filed and locked (24 generated, 1 library), 32 cue entries in scripts/edu-series/ep67/sound-cues.json on EDU-EP67-BOARD-R2; measured, none listened; models unloaded
  - [x] W5.3 **R3** Draft passed (user, chat, 2026-12-05: "ผ่านทำไฟนอล"; fixlist FX01-FX07 closed or left by the owners, see short/fixlist.md)
    - [x] W5.3a Editor assembly and draft cut (2026-12-05): EDU-EP67-SHORT draft 51.00 s, -16.5 LUFS, TP -4.8 dBFS, store projects/edu/EDU/drafts/ep67/; [build-notes/05](short/build-notes/05-editor-w53a-draft.md), [fixlist.md](short/fixlist.md) FX01-FX07 (Boss, Ton, Film); not approved, not heard
- [ ] W6 **R4** Final passed (render done 2026-12-05, awaiting the user's verdict on the Final tab: `out/EDU-EP67-SHORT/EDU-EP67-SHORT.mp4`, published video only, [build-notes/06](short/build-notes/06-editor-w6-final.md))
- [x] W6c Cover and title
  - [x] W6c.1 Pick 1
  - [x] W6c.2 **R4** Pick 2 (user, chat, 2026-12-05: "V1 แบบเดิมๆ", no label; title locked 2026-12-04)
- [x] W6d Publish copy (Cover, 2026-12-05): [publish-copy.md](publish-copy.md); published locally (ready), not uploaded
- [ ] W7 Pinned
- [ ] W8 Deliver
  - [ ] W8.1 Assembled from the cache, picture lock
  - [ ] W8.2 Delivery render, cover and publish copy published
  - [ ] W8.3 **Time** Scheduled on YouTube
  - [ ] W8.4 Kit intake
