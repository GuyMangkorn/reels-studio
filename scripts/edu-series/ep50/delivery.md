# EP50 — ทำไมกิ้งก่าคาเมเลียนถึงเปลี่ยนสี

Review: fast lane

- Record `EDU-EP50-DELIVERY-R1`, 2026-11-28. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP50-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps.
- Selection: concept [C182](../concepts/C182.md), round R31. User pick (chat, 2026-11-28): "pull origin main และเริ่มทำ C182".
- **Visual: painted 3D camera**, size M ([C182 Film annotation](../concepts/C182.md)). New hero creature (chameleon): look stills needed ([look assets](../../../docs/film-visual-brief-workflow.md#look-assets)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV).
- Task file [task.md](task.md).

## Taken for the user

- Short only (the concept names one Short; shown at R2).
- Episode number EP50: EP49 is left for the C179 work in the `c179_implementation` worktree (shown at R2).
- Hook (W1.1b): **H1**, HK09 everyday why, recommended and taken by the fast lane (shown at R2 with H2–H4). Opening line: "ทำไมคาเมเลียนต้องเปลี่ยนสีจนแสบตา… ทั้งที่แบบนั้นซ่อนไม่มิดเลย". The user's round request for "ทำไม…" openings is held in every option. [hook-options.md](short/hook-options.md) `EDU-EP50-HOOKS-R1`.

## Length projection (W1.4)

- `EDU-EP50-SCRIPT-R1`, rate basis EDU-EP48-VOICE-R2 (the channel's latest locked read: Kore natural, lively, x0.95, measured; narrator 3.946 syllables/s at x0.95, characters 2.96): **59.8 s at x0.95** (range 57.8–62.7), **57.0 s at x1.00** (55.1–59.7). Target 55–60 s, limit 63.0 s. Pre-written trims T1 (59.1 s) and T1+T2 (58.6 s) at x0.95 if the full read runs over 60 s. On the older EP46 VOICE-R2 basis: 60.8 s at x1.00, 64.0 s at x0.95 (that basis over-predicted EP47 and EP48 by about 4 %). Estimated, no read ([script notes](short/script-notes.md#length-projection)).

## Fact status

- `EDU-EP50-SCRIPT-R1` and trims T1, T2, A1: `ready-for-storyboard` (Boat, 2026-11-28, [fact-check](short/fact-check.md)); no must-fix, optional FC01–FC03, FC05, FC06. User approval and timing are separate.
- Script R2 (coordinator, fast lane): took Boat FC01 (L16), FC02 (L10), FC03 (L11) and trim T1 (L15); about 59.9 s at x0.95, estimated (shown at R2).

## RV voice sample (W4.1)

Editor, 2026-11-28. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP50-SCRIPT-R2`, L01–L02, narrator only, 33 syllables (script-notes hand count, 19 + 14). One `gemini-3.8-flash-tts` call, one take: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (EDU-EP48-VOICE-R2).
- Text sent: `ทำไมคาเมเลียนต้องเปลี่ยนสีจนแสบตา, ทั้งที่แบบนั้นซ่อนไม่มิดเลย เพราะสีจัด ๆ มีไว้อวดกับขู่, ไม่ได้มีไว้ซ่อน`.
- Edit: L01–L02 gap cut 0.48 to 0.26 s (untrimmed 9.28 s). x0.95 is ffmpeg atempo of the trimmed x1.00.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 9.53 s | 9.24 s | 3.57 | -15.5 LUFS / -1.9 dBFS |
| x1.00 | 9.06 s | 8.79 s | 3.76 | -15.6 LUFS / -1.9 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep50-rv-kore-x0.95.wav`, `ep50-rv-kore-x1.00.wav`, `ep50-rv-kore-raw.wav` and `.json` (untrimmed take, TTS settings). Copies in ignored `out/ep50-rv/`.
- Check: faster-whisper large-v3-turbo on both paces returns the lines in order, but writes "คามีเรียน" for "คาเมเลียน" and "เอ่ย" for the "เลย" ending L01. Whether the take says them wrong is open until someone listens.
- Length risk: without the line gap the sample reads 3.87 syllables/s at x1.00 and 3.68 at x0.95, about 7% slower than the projection basis (4.154 / 3.946). If the full read keeps that rate, add about 3 s to the W1.4 projection (about 63 s at x0.95, at the 63.0 s limit). One short sample; the full read decides.

## Voice pace (W4.1)

- User pick (structured question, 2026-11-28): "x1.00 (Recommended)" from the two RV samples.

## Review page (W2.3)

- 2026-11-28: https://claude.ai/artifact/RS5cm2LgJUz4vfGTzEEqSN (page removed 2026-12-04) (slug c5dbc462-a861-4a86-a776-69ccb51d56f7, version 1795841197-4a3d), rows `EDU-EP50-ROWS-R1` (untimed, 20 shots, no looks yet). Verdicts in its db `reviews/<shot ID>@<stage>`, mirrored to `short/reviews.json`.

## Voice lock (W4.2)

- `EDU-EP50-VOICE-R1` on `EDU-EP50-SCRIPT-R2`, 2026-11-28, Editor: [voice.md](short/voice.md), [voice-measure.json](short/voice-measure.json). Timing status `audio-measured`.
- Kore x1.00; KHIAO Puck, TO Algenib. Total **62.12 s** (speech 60.12 s): over the 55–60 s target, inside the 63.0 s limit.
- Awaits the user's voice approval (W4.3). Not listened to by the agent.
- 2026-11-28: republished with look frames, rows `EDU-EP50-ROWS-R3`, version 1795845974-68a6 (viewer check round 2 pass, 11 minor). Round R2 opened (script, storyboard, looks, voice).

## R2 Lock

- 2026-11-28, user (chat): "ผ่านหมด". Approves `EDU-EP50-SCRIPT-R2`, `EDU-EP50-VOICE-R1`, looks and `EDU-EP50-ROWS-R3` (storyboard 20/20, [reviews.json](short/reviews.json)). Page questions Q1, Q2 had no answer: Film's recommendations stand (keep the `เรื่องสมมุติ` label on L16; no words on the skin diagram).
- 2026-11-28, user asked for a 2.5D comparison of Khiao (spike, [build notes](build-notes.md#spike-25d)), then chose: "ใช้ตัวปัจจุบัน". The 2.5D figure is not used in this video.

## Scene sheets (W5.1)

- 2026-11-28: `EDU-EP50-BOARD-R2` ([storyboard.md](short/storyboard.md)) `ready-for-dev`, timing checked-with-audio (1864 f at 30 fps, VOICE-R1); runtime and renders unverified. Rows `EDU-EP50-ROWS-R4`; review page republish pending (B02-SH01, B02-SH06, B04-SH01 wording changed). Next owner: Boss (hard and easy batches), Ton (W5.2s).

## W5.1 and after

- 2026-11-28: `EDU-EP50-BOARD-R2` (timed, `ready-for-dev`) and `EDU-EP50-ROWS-R4`. The review page is republished with the draft cut at R3 (three wording-only rows B02-SH01, B02-SH06, B04-SH01 will show as changed).
- Taken for the user (show at R3): L03 and L05 say "ใบไม้" while the approved looks put Khiao on the branch with the leaf behind; narration and looks stay as approved. Position refinements in the sheet change log (no restaging).

## Sound cue sheet (W5.2s)

- 2026-11-28 (Ton): [sound-cues.json](sound-cues.json) from `EDU-EP50-BOARD-R2` and `EDU-EP50-VOICE-R1`: 39 shot cues and `BED-forest` (38 generated, 2 library) plus two insects-only bed entries. Measured, not listened; not user-approved. Episode lock not run: [lock-sounds.sh](short/lock-sounds.sh). Generated audio: Stability AI Community License; commercial-use eligibility is the user's decision.

- Taken for the user (sound takes, show at R3): Ton's default takes for the opening riser, the reveal "bwomp" and the ending pluck stay in the cue sheet; raw alternatives in the sound library `_raw/` (`ep50_riser-buzz_v4`, `ep50_tuba-bwomp_v4`, `ep50_marimba-pluck_v4`/`_v2`).
- Pending: run `sh scripts/edu-series/ep50/short/lock-sounds.sh` after the Boss hard batch, then tick W5.2s.

- Batch check (Film apply): [fixlist.md](fixlist.md). Taken for the user (show at R3): F1 recommended option (B03-SH05 result chip washes to `#f2a12a` over local [105,125]). M7 (AQ06 gape reference photo) is not done: it needs a download, which waits for the user; B04-SH03/04 keep the approved reject look.

## R3 Draft

- 2026-11-28: review page republished with the draft cut, version `1795856349-cab2`, rows `EDU-EP50-ROWS-R4`. Draft: `out/EDU-EP50-SHORT/clips/_draft_cut.mp4` (540×960, 62.13 s). Viewer check round 2: 20/20 pass ([viewer-check-draft.json](short/viewer-check-draft.json)); round 1 failed B02-SH02 and B05-SH02, fixed by Film.
- Changes from the approved board, shown at R3: B02-SH02 low camera near the fork looking back at Khiao; foot and head arrive together (FR1-S3 not done); B05 drab warmed to match the bark.
- Open: M7 gape reference photo; B02-SH03 To reads as a flat green shape.
- **R3 result (2026-11-28):** user in chat: "ผ่านหมด". Review db: draft 20/20 `ok`, storyboard 20/20 `ok` (mirrored to [reviews.json](short/reviews.json)). The open items above stay as shipped.

## R4 Ship

- 2026-11-28: final render `out/EDU-EP50-SHORT/EDU-EP50-SHORT.mp4` (1080×1920, 1864 f, 62.13 s, -14.0 LUFS, TP -1.7 dBFS). Final viewer check r1: 20/20 pass, no critical finding, stills only ([viewer-check-final-r1.md](short/viewer-check-final-r1.md)).
- Review page version `1795863207-ac6e` (Final tab).
- Cover pick 1 (fast lane): P1, `EDU50-B01-SH01` local 20. Pick 2 candidates C1–C5 and T1–T5 in [cover notes](short/cover/notes.md); recommended C1 + T1. Awaiting the user.
- **R4 result (2026-11-28, structured question):** Final "ผ่าน"; cover **C1** "แบบนี้ / ซ่อนมิด?"; title **T1** "ทำไมคาเมเลียนเปลี่ยนสีให้ตัวเองเด่น?". All 20 shots pinned.
- W6d: [publish-copy.md](publish-copy.md). W8.2: video, cover and copy published to `$REELS_STORE/publish/edu/EDU/EDU-EP50-SHORT/`. Not scheduled or posted: the time waits for the user. Studio AI disclosure and commercial use of the generated sounds (Stability AI Community License) are the user's decisions.
- W8.4: kit intake done except the chameleon comp card (`BEAST_KIT`, needs Boss; see [build-notes](build-notes.md)). `npm test` 2026-11-28 on this checkout: 582/585; the 3 failures are the pre-existing HIPPO joint tests, fixed uncommitted on `claude/zen-hellman-9f5ecd` (also edits `beast.ts`).
- **W8.3 (2026-11-28):** user in chat: "อัปโหลดเลย youtube 1 Dec 19:00". YouTube (NG Story) `DXyKSxShrTo` (https://youtu.be/DXyKSxShrTo), private until 2026-12-01 19:00 +07:00, cover set, title T1, description and hashtags from the publish copy, tags NGStoryTH, คาเมเลียน, วิทยาศาสตร์, shorts, category 27, language th, made-for-kids off, synthetic-media disclosure off (clearly illustrated, as on earlier episodes). Not yet posted. Calendar that day: no other video.
