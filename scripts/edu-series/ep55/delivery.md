# EP55 — ทำไมเวลาปวดฉี่สุด ๆ พอเดินใกล้ถึงห้องน้ำหน้าบ้าน กลับยิ่งปวดจนแทบราด

Review: fast lane

- Record `EDU-EP55-DELIVERY-R1`, 2026-11-30. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP55-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C196](../concepts/C196.md), round R34. W0.3 pick (structured question, 2026-11-30, with C197–C201); start (chat, 2026-11-30): "ทำ C196 กัน".
- **Visual: painted 3D camera** (project default), size M ([C196 Film annotation](../concepts/C196.md)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ" (Bank is invented).
- Task file [task.md](task.md).
- Hook (W1.1b, fast lane): **H1**, HK09 everyday why, opening line "ทำไมปวดฉี่… พอใกล้ถึงบ้าน ยิ่งจะราด" ([hook options](short/hook-options.md) `EDU-EP55-HOOKS-R1`; shown at R2).
- Length (W1.4): `EDU-EP55-SCRIPT-R1` projected **57.8 s at x1.00**, about 60.4 s at x0.95, limit 63.0 s, on EDU-EP54-VOICE-R3 rates (narrator 3.99, characters 3.32 syllables/s). Dialogue 33.7 % of syllables, first character line about 3.1 s. Estimated, no read ([script notes](short/script-notes.md#length-projection)).

## Taken for the user

- Fix pass 2 (viewer check draft r1, 6 fails): B01-SH01 keeps the key in the LEFT hand while B01-SH02 onward use the RIGHT (not mirrored; flagged at R3). Staging changes in boss-fix2-*.md taken; shown at R3 (2026-11-30).
- R3 hook framing (BOARD-R3, B01-SH01): not approved on its own; the user judges it on the draft cut at R3 (recommended, 2026-11-30).
- Episode ID EP55: the next free number (no `ep55` in any checkout or branch on 2026-11-30).
- Short only (the concept names one Short; shown at R2).
- Hook H1 (HK09) taken without the question (fast lane, Preaw, 2026-11-30); the other three options are shown at R2.
- Brain cutaway text "เตรียมตัว!" (an alarm or button), not the pitch's "ปล่อยน้ำ!" lever: research Q3 says no valve opening is shown, and narration names none (Preaw, 2026-11-30, on Boat's open point).
- Ending changed from the pitch's keys left in the open front door to Mum in the bathroom turning on the shower, paying the running-water plant (F008); adds one off-screen voice, MUM (Preaw, 2026-11-30).
- Pavlov analogy (F003) and the soup-waiter comparison left out for length; Pavlov kept as a spare in the script notes (Preaw, 2026-11-30).
- Spoken opening is a short form of the title, which stays as recorded (Preaw, 2026-11-30).
- Fact-check O01 (L15 "มีเยอะกว่า") and O02 (L11 drops "ตัวเอง") applied as Boat wrote them (`EDU-EP55-FACTCHECK-R1`; shown at R2).

## RV voice sample (W4.1)

Editor, 2026-11-30. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP55-SCRIPT-R1`, L01 and L03 (the first two narrator lines; L02 is Bank's), 27 syllables. One `gemini-3.8-flash-tts` call, one take: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (the channel's latest locked style, as EDU-EP54).
- Text sent: `ทำไมปวดฉี่, พอใกล้ถึงบ้าน ยิ่งจะราด, แบงค์อั้นได้ทั้งสุขุมวิท, แต่มาแพ้รูกุญแจบ้านตัวเอง`.
- Edit: the L01–L03 pause cut from about 0.35 s to 0.26 s (at -40 dB), tail trimmed. x1.00 is that file (take loudnorm -16 LUFS); x0.95 is ffmpeg atempo of it.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 8.07 s | 7.84 s | 3.44 | -15.8 LUFS / -2.1 dBFS |
| x1.00 | 7.68 s | 7.45 s | 3.62 | -15.9 LUFS / -2.1 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep55-rv-kore-x0.95.wav`, `ep55-rv-kore-x1.00.wav`, `ep55-rv-kore-raw.wav` and `.json` (take, TTS settings). Copies in ignored `out/ep55-rv/`.
- Transcription (faster-whisper large-v3-turbo, both paces): "ยิ่งจะราด" comes back as "ยิ้มจราษ" at both paces, so it is **not confirmed** until someone listens; at x0.95 "พอ" comes back as "เพราะ". The other words come back in order, with spelling variants (แบงค์อั้น, สุขุมวิท).
- Length: the sample reads below the W1.4 narrator rate (3.99 syllables/s): 3.62 at x1.00 over both lines with pauses. One short sample; the full read decides.

**RV pick (structured question, 2026-11-30):** x1.00. Next: W4.2 full read.

## Voice lock (W4.2)

Editor, 2026-11-30: `EDU-EP55-VOICE-R1` on `EDU-EP55-SCRIPT-R1`, timing `audio-measured`, **60.07 s** at x1.00 (limit 63.0 s). Kore narrator, BANK Puck, OPERATOR Fenrir, MUM Gacrux. [Voice record](short/voice.md), [measure file](short/voice-measure.json). Not listened to by the agent; awaits W4.3.

## W3.1 look frames

- Viewer check r1–r3 (2026-11-30): porch, brain, photo, hall pass. LF-TRAFFIC fails on one finding (right hand reads detached) after two fix passes: parked at the fix-pass cap, asked at R2 as page question Q12 (recommended: hide the hand). W3.1 not ticked.

## Review page (W2.3)

- https://claude.ai/artifact/VUMg3BN7qUzNfoDd3wCXWY (page removed 2026-12-04) (slug `e691b459-e18a-438e-9575-b2037206b241`), `EDU-EP55-ROWS-R1` with Q12, artifact version `1796012726-5eca`, published 2026-11-30. Verdicts in its db under `reviews/<shot ID>@<stage>`, mirrored to `short/reviews.json`.
- Awaits **R2**: script, storyboard, look frames and voice ([voice.md](short/voice.md)) together.

## R2 passed (2026-11-30)

- Storyboard 23/23 `ok` on the page (user, chat: "ตรวจเสร็จแล้ว"), mirrored in [reviews.json](short/reviews.json).
- Structured question, same day: voice `EDU-EP55-VOICE-R1`, script and look frames "ผ่านทั้งหมด". Q12 (traffic frame hand): "ซ่อนมือ" — Bank's hand is hidden in B01-SH04 at the build.
- Taken for the user: page questions Q1–Q11 had no answer on the page; the choices taken before stand (recommended options).

## W5.1 timed scene sheets

- Film, 2026-11-30: [storyboard.md](short/storyboard.md) `EDU-EP55-BOARD-R2`, **ready-for-dev**, timing checked-with-audio on `EDU-EP55-VOICE-R1` (1802 f, 23 shots, all cameras projected). Story and VO unchanged; 13 staging and camera changes listed in the storyboard (not user-approved). Q12 applied (B01-SH04 hands hidden); Q6 resolved without moving the voice. Rows `EDU-EP55-ROWS-R2` built; review page: pending (coordinator republishes to the same artifact). Next owner: Boss W5.2 (batches K0, P1, P2, H, B, E) and Ton W5.2s. Notes: [build-notes/film-w51.md](build-notes/film-w51.md).
- Republished with `EDU-EP55-ROWS-R2` (timed, 12 changed-shot flags), artifact version `1796014011-913d`, 2026-11-30. W5.2 started: batches B, E; Ton W5.2s.

## W5.2s sound

- Ton, 2026-11-30: cue sheet [sound-cues.json](sound-cues.json) on `EDU-EP55-BOARD-R2` / `EDU-EP55-VOICE-R1`: 60 cue entries, 43 sounds (39 generated, 4 library: hose spray loop, notification ding, slide-whistle droop, far car horn), build [sound-build.py](short/sound-build.py), locks in [assets.lock.json](../../../src/videos/edu-ep55/assets.lock.json). Picked by measurement; not listened to (user hears the R3 draft). The brass ta-da candidate was not used (two notes; cut at 0.4 s it would stop in the second).


## R3 draft published

- Review page https://claude.ai/artifact/VUMg3BN7qUzNfoDd3wCXWY (page removed 2026-12-04), version `1796022402-670f` (2026-11-30): board EDU-EP55-BOARD-R4, rows EDU-EP55-ROWS-R4, draft cut r2 on the Draft tab; verdicts in the artifact db `reviews/<shot>@draft`, mirrored to `short/reviews.json`.
- Viewer check draft r2: 22/23 pass; B04-SH02 fails (hand on phone) after two fix passes, so the user decides. Also flagged: B04-SH03 thin torso in the turn, B06-SH02 foot slide. Mix not listened by anyone.

## R3 passed

- User, 2026-11-30 (chat "ตรวจเสร็จแล้ว"): Draft tab 23/23 `ok`, no notes (`short/reviews.json`, read from the artifact db; rows EDU-EP55-ROWS-R4, draft cut r2). This includes B04-SH02 (viewer-check fail), B04-SH03, B06-SH02 and the B01-SH01 hook framing, accepted as shown. No picture change before the final.

## W6 final and cover

- Final: `out/EDU-EP55-SHORT/EDU-EP55-SHORT.mp4`, 1802 f (60.07 s), -14.0 LUFS, -1.4 dBTP, sha256 `e0018afc53cbf290af8586ea659c284bea3936ff98b4e646752a6b7082e36e5a`; archive `projects/edu/EDU/renders/EDU-EP55-SHORT/05c7ca7cdc5d-dirty-202611301420/`. Details: build-notes/editor-w6.md (adds: lanyard missing on B06-SH01 and the B04-SH03 side view). Not listened by anyone.
- Final tab published: artifact version `1796023822-703a` (page copy re-encoded crf 24, 14.5 MB; publish_files caps files at 20 MiB; the delivery file is unchanged).
- Cover: pick 1 taken P1 (9/10, fast lane); five covers and five titles built (short/cover/, publish-copy.md `EDU-EP55-PUBLISH-R1`). Recommended C2 + T1; the user picks at R4.

## R4 passed and published

- User, 2026-11-30 (structured question): final video `ผ่าน`; cover C2 "ถึงบ้าน / ยิ่งจะราด!"; title T1 "ทำไมปวดฉี่พุ่ง ตอนกำลังไขกุญแจ?" (formula: see short/cover/notes.md).
- W7: 23/23 shots pinned. W8.2: `publish/edu/EDU/EDU-EP55-SHORT/` (video sha256 `e0018afc…36e5a`, cover-B, publish copy R1), `store.py publish` 2026-11-30.

## YouTube scheduled (W8.3)

- User, 2026-11-30 (structured question): upload on Mon 2026-12-07, 18:00 +07:00.
- Uploaded 2026-11-30 to NG Story: video ID `h3CWZBURIsM`, https://youtu.be/h3CWZBURIsM, private until publishAt `2026-12-07T11:00:00Z`. Thumbnail set (cover C2); title T1 + hashtag line; category 27; made for kids off; synthetic media off.
- `store.py publish EDU-EP55-SHORT --scheduled 2026-12-07T18:00:00+07:00 --youtube h3CWZBURIsM` recorded. Open: after it is public, `store.py publish EDU-EP55-SHORT --posted 2026-12-07` and tick W8.3.
