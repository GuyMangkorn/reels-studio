# Tasks — EP38

Record: [delivery.md](delivery.md) · Updated: 2026-11-22, Film (W5.1 timed scene sheets)

## EDU-EP38-SHORT

**Now:** W5.2 plates registered (17/17) and W5.2s cue sheet ready. **Next:** coordinator routes the plate notes to Film and the plate IDs and cues to Editor for the Draft.

- [x] W0 Ideation
  - [x] W0.1 Preaw concepts — [C142 R24](../concepts/C142.md)
  - [x] W0.2 Film annotation
  - [x] W0.3 User picked C142, 2026-11-22
- [ ] W1 Script lock
  - [x] W1.1 Boat research
  - [x] W1.1b Hook — kept as pitched (user, 2026-11-22), no options pass
  - [x] W1.2 Preaw script — [EDU-EP38-SCRIPT-R1](short/script.md), [notes](short/script-notes.md), 53.1 s estimated
  - [x] W1.3 Boat fact-check — [EDU-EP38-FACT-R1](short/fact-check.md), ready-for-storyboard, no must-fix, 4 optional
  - [x] W1.4 Length check — R1.1 about 53.5 s projected, estimated; kept, cut decided at voice lock
  - [x] W1.5 User approval — SCRIPT-R1.1 with FACT-R1 (ready-for-storyboard, no must-fix), user, 2026-11-22
- [ ] W2 Brief and storyboard
  - [x] W2.1 Film brief (text) — [EDU-EP38-BRIEF-R1](short/film-brief.md), VD38-01–VD38-21, size L
  - [x] W2.2 Film storyboard rows (review-rows.json) — [EDU-EP38-BOARD-R1](short/storyboard.md), [EDU-EP38-ROWS-R1](short/review-rows.json), 17 shots untimed, Q1–Q3
  - [x] W2.3 Review page publish (coordinator) — published 2026-11-22, https://claude.ai/artifact/MY3d8C938QGU9cwU7g81qC (page removed 2026-12-04) (ROWS-R1, v2)
- [ ] W3 Look frames and storyboard pass
  - [x] W3.1 Look frames on the page (7/7 locations + CK-INSPECTOR, CK-RAT in [ROWS-R3.1](short/review-rows.json), store `projects/edu/EDU/previews/EDU-EP38-SHORT/w31r-looks/` (fix pass after [viewer check](short/viewer-check-w31.md); R3 stills in `w31-looks/`); page republish pending)
  - [x] W3.2 Look frames approved (look lock)
  - [x] W3.3 Storyboard passed (17/17 shots ok on the page, current against ROWS-R3.1; Q1, Q2 ok; Q3 hash stale, the earlier chat answer a stands) (22 Nov 2026)
- [ ] W4 Voice lock
  - [x] W4.1 Voice chosen — Kore narrator, Orus inspector (user, 22 Nov 2026)
  - [x] W4.2 Narration generated and measured — pass 2 (22 Nov 2026, store `projects/edu/EDU/voice-lock-ep38/pass2/`): Kore "speaking rapidly", passage reads; Orus-L02 x1.00 59.04 s / x0.95 61.86 s, Kore-L02 x1.00 57.96 s / x0.95 60.73 s; ER15 pass; ER16 pass only with Orus L02 (3.37/3.52 s; Kore L02 first character at 8.52/8.93 s); dialogue share 29.4% Orus, 20.8% Kore; pace and seam pick pending W4.3; r2 (22 Nov 2026, user chose Orus x0.95, L08|L09 ran together): seam cut with a 0.24 s gap, `track-orus-x0.95-r2.wav` 62.04 s with hold, hang-nu 0.00 s, first character line 3.52 s, share 29.4%/37.6%, see script-notes.md and voice-measure-r2.json; r3 (22 Nov 2026, L08|L09 still ran together): L08 and L09 re-read as two separate Kore clips joined with a 0.22 s gap, `track-orus-x0.95-r3.wav` 62.14 s with hold, hang-nu 0.00 s, first character line 3.52 s, share 29.4%/37.4%, L08 vs L09 pace 1.07x and level 0.3 dB, see script-notes.md and voice-measure-r3.json; pass 3 (22 Nov 2026, user: r3 narrator not Kore-like, six requests): tracks cut from ONE continuous Kore read, cut only at inspector insertions, store `projects/edu/EDU/voice-lock-ep38-pass3/`: `track-A-lively-x0.95.wav` 71.66 s, `track-B-rapid-x1.00.wav` 56.80 s, `track-B-rapid-x0.95.wav` 59.50 s (both B inside 55-60 s), hang-nu 0.00 s (A 0.23 s), first character line 3.53/3.70 s (A 4.83 s), share 29.4%/39.9% (A 29.4%/33.4%), see script-notes.md and voice-measure-r4.json; W4.3 by ear
  - [x] W4.3 User approves the voice — pass 3 `track-A-lively-x1.05.wav` (Kore one continuous read, Orus inspector; 65.2 s with hold; ER15 pass; ER16 miss accepted: first character line L02 at 4.39 s; share 29.4% letters / 32.9% seconds) (user, 22 Nov 2026; store `projects/edu/EDU/voice-lock-ep38-pass3/`)
- [ ] W5 Draft
  - [x] W5.1 Film timed scene sheets — [EDU-EP38-SCENE-R1](short/scene-sheets/index.md), 17 shots, 1956 f (65.2 s), checked-with-audio on the W4.3 track; Build: hard 15, easy 2; ER15 met (cut f45); storyboard and rows unchanged (8 non-timing deviations listed in the index) (Film, 22 Nov 2026)
  - [x] W5.2 Boss assets and plates (17/17 registered on EDU-EP38-SCENE-R1) · [hard batch](build-notes.md#w52-hard-plate-handoff) · [easy batch](build-notes.md#w52-easy-plate-handoff)
  - [x] W5.2s Ton sounds and cue sheet (87/87 cues; 82 generated, 5 library; 51 new library files) — [sound-cues.json](sound-cues.json) against EDU-EP38-SCENE-R1; models unloaded; timeline check and levels pending the draft cut
  - [x] W5.3 Draft passed (17/17 user-passed: "ผ่านหมด" in chat, 23 Nov 2026, on draft cut W53-r5; sound check exceptions B04/B05 bed and B06 last coin passed by ear; integrated by Editor 23 Nov 2026, [build-notes](build-notes.md#w53-editor-draft-notes-23-nov-2026))
- [x] W6 Final passed (user "ผ่าน" on the whole video, 23 Nov 2026; delivery file `projects/edu/EDU/renders/EDU-EP38-SHORT/243764b6ffe4-dirty-202611231106/EDU-EP38-SHORT.mp4`)
- [ ] W6c Cover and title (Cover role, `subagent_type: cover`)
  - [x] W6c.1 Pick 1: five pictures, picture chosen (`<ID>-PIC-COVERS`): P5 CV1 tailless giant rat (user, 23 Nov 2026)
  - [x] W6c.2 Pick 2: five texts and five titles, user picks cover and title (`<ID>-COVERS`): cover C3 "20,000 ตัวในวันเดียว", title T2 "จ่ายเงินแลกหางหนู ไล่หนูได้มั้ย?" (user, 23 Nov 2026)
- [x] W6d Publish copy (2026-11-23, Cover): short/publish-copy.md (user passed, 23 Nov 2026)
- [x] W7 Pinned (17/17 shots, 17 scenes, 23 Nov 2026; `pin.mjs pin` per shot on the timing.ts ranges because the review rows carry no frame numbers)
- [ ] W8 Deliver
  - [ ] W8.1 Assembled from the cache, picture lock
  - [x] W8.2 Delivery render and cover published (`publish/<channel>/<PROJECT>/<ID>/`) (23 Nov 2026: video + cover C3 + copy)
  - [ ] W8.3 Posted to the channel (user, date; `publish --posted`)
  - [ ] W8.4 Kit intake: new people, outfits, animals, poses, sets filed (KIT-P01)
- 2026-11-22: EP38 is **trial episode 1 of 3** for ER15 (first 1.5 s) and ER16 (dialogue share 30–40%, first character line before 4 s), requested by the channel-analytics session. R2 measured: inspector share 30.4% (159/523 Thai letters), first character line about 3.09 s (estimated), length about 56.6 s. After posting, the measure is YouTube Studio's "Stayed to watch", target 75% or more, which the user reads from Studio; the API ratio is not a substitute. Baseline: EP26 79.9%, EP05 78.5%, EP31 56.1%, EP32 54.1%.
- 2026-11-22: user approved SCRIPT-R2, L09 unchanged (Boat's optional wording declined).
