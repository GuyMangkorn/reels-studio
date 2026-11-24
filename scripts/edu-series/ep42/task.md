# Tasks — EP42

Record: [delivery.md](delivery.md) · Review: fast lane + RV listen · Updated: 2026-11-23, coordinator

## EDU-EP42-SHORT

**Now:** scheduled on YouTube TdTn38hIYlg for 2026-11-24 19:00 +07:00 **Next:** after it is public: store.py publish --posted

- [ ] W0 Ideation
  - [x] W0.1 Preaw concepts — [C150 R26](../concepts/C150.md)
  - [ ] W0.2 Film annotation (skipped before the pick; user picked directly)
  - [x] W0.3 **R1** User picked C150, 2026-11-23
- [ ] W1 Script lock
  - [x] W1.1 Boat research
  - [x] W1.1b Hook: Preaw options, script on the recommended one (fast lane: H2 `new: the reaction first` taken, [hook-options.md](short/hook-options.md); hook ID shown at R2)
  - [x] W1.2 Preaw script — [EDU-EP42-SCRIPT-R1](short/script.md), [notes](short/script-notes.md); projected 57.7–61.0 s (estimated)
  - [x] W1.3 Boat fact-check
  - [x] W1.4 Length check: 59.9 s mid, 63.3 s conservative, estimated; trim order in script-notes.md, cut decided at voice lock
  - [x] W1.5 **R2** User approved script R1.1 and the name โอม, 2026-11-23
- [ ] W2 Brief and storyboard
  - [x] W2.1 Film brief (text) — [EDU-EP42-BRIEF-R1](short/film-brief.md), `ready-for-mark`, storyboard [EDU-EP42-BOARD-R1](short/storyboard.md)
  - [x] W2.2 Film storyboard rows (review-rows.json) — [EDU-EP42-ROWS-R1](short/review-rows.json), 21 shots, untimed, Q1–Q3; review page: pending
  - [x] W2.3 Storyboard page published (v1795438956-ea4b)
- [ ] W3 Look frames and storyboard pass
  - [x] W3.1 Look frames on the page (4/4 painted by Film 2026-11-23: LF-LIPS, LF-TENT, LF-CAMP, LF-MOUTH in [src/painted/edu42/looks.ts](../../../src/painted/edu42/looks.ts); v8 viewer check [3 fail, 1 pass-M](short/viewer-check-looks.md); fix round 1 → stills v9 (LIPS pucker + ear, CAMP recompose, MOUTH lower frame + maid, TENT cues), rows [EDU-EP42-ROWS-R1.2](short/review-rows.json); captions stroke only (EC01), phone-size check passes on all four; thumbnails not painted (fast lane, EP40 precedent); viewer check of v9: pending (fresh `film-apply`); review page: pending; notes [build-notes.md](short/build-notes.md))
  - [x] W3.2 **R2** Look frames approved (look lock)
  - [x] W3.3 **R2** Storyboard passed (0/21 shots)
- [ ] W4 Voice lock
  - [x] W4.1 **RV** Pace picked by the user (chat "ผ่าน 1.00", 2026-11-23: x1.00); voice (fast lane: the channel's latest locked read = EDU-EP40, user-approved 2026-11-23): Kore narrator, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", atempo x1.00; Ohm = Algenib, Fah = Achernar picked by descriptor only, unheard
  - [x] W4.2 Narration generated and measured (2026-11-23, Editor; fixed 2026-11-23 after user report: the first pass cut L00 at the 1.19 s breath, so "ปากเหม็นปั๊บ" was lost and played at the head of L04; L00 is now 0.18–2.23 s in the read, L04 starts 2.95 s; store project EDU kind `voice-lock-ep42`; [voice-measure.json](short/voice-measure.json), [voice-lock-build.py](short/voice-lock-build.py)): x1.00 speech ends 55.70 s, 57.70 s with the 2.0 s hold (estimate 59.9–63.3 s); x0.95 60.34 s, x1.05 55.22 s; L00 0.03–2.08 s, first character line L01 at 2.31 s; dialogue 36.1 % letters; 10 of 100 Gemini requests (no new request); every narrator cut and Fah L03 / Ohm L06 checked with Whisper word times, no other clip; ear check still open
  - [x] W4.3 **R2** User approves the voice
- [ ] W5 Draft
  - [x] W5.1 Film timed scene sheets (2026-11-23, Film apply, `track-x1.00`, 1731 f = 57.70 s; [EDU-EP42-SCENE-R1](short/scene-sheets/index.md), brief R1.1 with the Ton cue list (31 rows) and Boss asset list A01–A10, storyboard BOARD-R2, rows [EDU-EP42-ROWS-R2](short/review-rows.json); hard 10 / easy 11 shots; open: B02-SH03 camera family, B06-SH02 cup action, B04-SH01 maid size, needs film)
  - [x] W5.2 Boss assets and plates (2026-11-23, Boss, 21/21 shots built as plates `EDU42-<SHOT>` in three batches, frames viewed, anatomy check on every limb action, caption band measured; open items for Film in [batch 3](short/build-notes.md#w52-boss-batch-3-remaining-13-shots-boss-2026-11-23); earlier: shots 8/21: batch 1 B04-SH01, B04-SH02, B05-SH01; batch 2 B01-SH02, B01-SH03, B01-SH04, B03-SH01, B03-SH02; built, frames viewed, open items; see [batch 1](short/build-notes.md#w52-boss-batch-1-hard-shots-partial-boss-2026-11-23), [batch 2](short/build-notes.md#w52-boss-batch-2-partial-boss-2026-11-23))
  - [x] W5.2s Ton sounds and cue sheet (2026-11-23, Ton: 35 cue rows = Film's 31 with MUS-A split into sections A1–A5; 35 generated, 0 library; 36 level checks; all measured, none listened; [sound-cues.json](sound-cues.json) vs EDU-EP42-SCENE-R1 and BRIEF-R1.1; locks in `src/videos/edu-ep42/assets.lock.json`; open items for Film/Editor in the Ton handoff; models unloaded)
  - [x] W5.3 **R3** Draft passed (21/21 shots, 2026-11-24)
- [ ] W6 **R4** Final passed (0/N shots)
- [x] W6c Cover and title (Cover role, `subagent_type: cover`)
  - [x] W6c.1 Pick 1: five pictures, highest score taken (fast lane; the other four shown at R4) (`EDU-EP42-SHORT-PIC-COVERS`)
  - [x] W6c.2 **R4** Pick 2: five texts and five titles, user picks cover and title (`EDU-EP42-SHORT-COVERS`)
- [x] W6d Publish copy (Cover role): `publish-copy.md`, title, descriptions and hashtags per platform
- [x] W7 Pinned (21/21 shots, 2026-11-24)
- [ ] W8 Deliver
  - [x] W8.1 Assembled from the cache, picture lock
  - [x] W8.2 Delivery render, cover and publish copy published (`publish/<channel>/<PROJECT>/EDU-EP42-SHORT/`)
  - [x] W8.3 **Time** Scheduled on YouTube (video ID, time; `publish --scheduled`) and posted (date; `publish --posted`)
  - [x] W8.4 Kit intake: new people, outfits, animals, poses, sets filed (KIT-P01), Boss 2026-11-24. Filed: outfit `teal-fleece` (`kit/wardrobe-edu42.ts`), faces, props, tent set with smoke/lips/mouth insert/two-shot, door, sit-up (`kit/*-edu42.ts`), plates `PL-EDU-42-*` (5), `fan-nose` + `MidHand.pole`/`scale` documented; `crawl-out`, `palm-sniff` episode-specific. Hash unchanged (21 pins stand). Record: `short/build-notes.md#w84-kit-intake-boss-24-nov-2026`