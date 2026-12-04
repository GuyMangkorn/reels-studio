# EP54 — ทำไมลิฟต์แทบทุกตัวในตึกสูง ถึงต้องติดกระจกเงาบานใหญ่ไว้ข้างใน

Review: fast lane

- Record `EDU-EP54-DELIVERY-R1`, 2026-11-29. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP54-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C195](../concepts/C195.md), round R33. W0.3 pick (structured question, 2026-11-29, with C190–C193); start (chat, 2026-11-29): "ทำ C195 กัน".
- **Visual: painted 3D camera**, size M ([C195 Film annotation](../concepts/C195.md)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ" (Tee is invented).
- Task file [task.md](task.md).

## Taken for the user

- Episode ID EP54: EP53 is left for the C186 session running in parallel (branch `claude/c186-663084`).
- Short only (the concept names one Short; shown at R2).
- Title and opening wording (Boat research lead 3: "แทบทุกตัว… ต้อง" unsupported): script uses "ทำไมลิฟต์ถึงชอบติดกระจกเงาบานใหญ่" (recommended; shown at R2).
- Wow fact: Preaw chooses between the told "slow lift" story and the wheelchair rear view, inside the [research](research.md) framing limits (shown at R2).
- Hook **H1**, HK09 everyday why (fast lane, Preaw's recommended option; [hook options](short/hook-options.md); all four shown at R2). Opening line: "ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่" (spoken line drops "ถึง"; the title keeps it).
- Lead wow fact: wheelchair rear view (F005); the slow-lift tale is second and told as a story.
- Preaw open questions: L16 parking tease kept, L19 reuses the L02 line, dialogue about 41 % by time kept (recommended options; shown at R2).
- Film Q1–Q4 (car-park insert for L16, flash-forward hook, L15 sight line in the mirror, storybook tale look) and VD54-02, 08–11 with casting: recommended options taken ([brief](short/film-brief.md); shown at R2).
- W5.2s Ton question (listen to cues now or at R3): heard in the R3 draft (fast lane). Far office phone moved from the landing bed to a one-shot after Nun leaves (frame 1500), as Ton did.
- R3 (user, 2026-11-29): 21/22 draft shots ok; B04-SH04 change. User picked L19 "เฮ้ย! เลยชั้นแล้ว!" and a record-scratch + ding ending. `EDU-EP54-SCRIPT-R2`; voice, B04-SH04, sound and draft redo follow.
- R3 re-check (user, 29 Nov 2026, on `EDU-EP54-DRAFT-R3`): the ending must not return to smiling. B04-SH04 now ends with both hands on his head, shoulders dropped, deflated (build-notes r3i; `EDU-EP54-DRAFT-R4`; BOARD-R4 as-built sync, no revision change). The closing CL02 hair picture is dropped.

## Length projection (W1.4)

- `EDU-EP54-SCRIPT-R1`: **57.1 s at x1.00**, about 59.8 s at x0.95, limit 63.0 s, on EDU-EP52-VOICE-R2 rates. Dialogue 32.8 % of syllables. Estimated, no read ([script notes](short/script-notes.md)).

## RV voice sample (W4.1)

Editor, 2026-11-29. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP54-SCRIPT-R1`, L01 and L04 (the first two narrator lines; L02–L03 are Tee's), 22 syllables. One `gemini-3.8-flash-tts` call, one take: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (EDU-EP52-VOICE-R2, the channel's latest locked read).
- Text sent: `ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่, นี่ตี๋ บ่นลิฟต์ช้าได้สามวิ, แล้วก็ลืมเลย`.
- Edit: the L01–L04 pause cut from 0.57 s to 0.26 s. x1.00 is that file (take loudnorm -16 LUFS); x0.95 is ffmpeg atempo of it.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 6.23 s | 5.99 s | 3.67 | -15.8 LUFS / -2.6 dBFS |
| x1.00 | 5.94 s | 5.69 s | 3.86 | -15.9 LUFS / -2.6 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep54-rv-kore-x0.95.wav`, `ep54-rv-kore-x1.00.wav`, `ep54-rv-kore-raw.wav` and `.json` (take, TTS settings). Copies in ignored `out/ep54-rv/`.
- Transcription (faster-whisper large-v3-turbo, both paces): L04 "บ่นลิฟต์ช้าได้" comes back as "บทลิฟต์ช้าที่", so "บ่น" and "ได้" are **not confirmed** until someone listens. The other words come back in order, with spelling variants.
- Length: the sample reads below the W1.4 narrator rate (4.47 syllables/s) at x1.00: 3.86 over both lines with pauses; L01 alone about 4.4, L04 about 3.8. One short sample; the full read decides.

### RV sample r2: the name ตี๋ (x1.00 only)

Editor, 2026-11-29. Status: **awaits the user's ear**. User (via coordinator, verbatim): "ลอง 1.00 ใหม่ ชื่อ ตี๋ ใช่ไหมแต่เสียงอ่านว่า ตี".

- File: store `projects/edu/EDU/voice-samples/ep54-rv-kore-x1.00-r2.wav`, 6.17 s, 22 syllables, 3.73 syllables/s to end of speech (5.90 s), -15.9 LUFS, peak -2.2 dBFS. No x0.95 made.
- **TTS recipe for the full read, any take that says ตี๋** (voice Kore):
  - Style: `warm, friendly, smiling storyteller, speaking at a natural, lively pace; the nickname ตี๋ has the Thai rising tone (ไม้จัตวา), its pitch clearly going up`
  - Text: `ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่, นี่ ตี๋, บ่นลิฟต์ช้าได้สามวิ, แล้วก็ลืมเลย` (space and comma around the name; script and captions keep `นี่ตี๋`)
  - Then cut the pause after the name from 0.43 s to about 0.2 s.
- Assembly: L01 is the first take (`ep54-rv-kore-raw.wav`, 0–2.40 s); L04 is the new take (`ep54-rv-kore-r2-take.wav` with `.json`, from 2.84 s, 3.76–3.99 s removed).
- Pitch check (Praat, name syllable): first take falls 337 to 171 Hz; punctuation only (one rejected call, `นี่ตี๋,`) falls 201 to 106 Hz; r2 goes 178, down to 138, up to about 255 Hz (rising contour). A pitch measurement, not a listening check; Whisper writes the name without a tone mark.
- Two TTS calls used. Not confirmed by ear: the name, and "บ่น" / "ช้าได้" in the new L04 (Whisper writes "บน" / "ชาที่").

## W5.3 draft

Editor, 2026-11-29. `EDU-EP54-DRAFT-R1`, **awaits R3**; not user-approved, not listened to. Composition `EDU-EP54-SHORT`, 1795 f, `EDU-EP54-BOARD-R3` / `VOICE-R1` / `sound-cues.json`, base `5b7a65c8` + uncommitted. Draft 540x960: `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`; render needs Node 22 and `--gl=angle`. Checks, mix and caption measurements: [build-notes](build-notes.md#w53-draft-assembly-editor-29-nov-2026-on-edu-ep54-board-r3--voice-r1--sound-cuesjson-base-5b7a65c8-uncommitted).

`EDU-EP54-DRAFT-R2` (Editor, 2026-11-29; `BOARD-R4` / `VOICE-R4`, 1792 f; B04-SH04 redo for R3): `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, store `projects/edu/EDU/qa/EDU-EP54-DRAFT-R2.mp4`. Not published, not listened to, not user-approved; open: L19 mouth defect (Boss), B04-SH04 row text (Film). [Build notes](build-notes.md#draft-cut-edu-ep54-draft-r2-editor-29-nov-2026-on-edu-ep54-board-r4--voice-r4--sound-cuesjson-59-cues-base-5b7a65c8-uncommitted).

`EDU-EP54-DRAFT-R3` (Editor, 2026-11-29; same revisions as R2 plus Boss mouth fix r3h; 1792 f): `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, store `projects/edu/EDU/qa/EDU-EP54-DRAFT-R3.mp4`. Supersedes DRAFT-R2; L19 mouth defect closed. Not published, not listened to, not user-approved; open: B04-SH04 row text (Film). [Build notes](build-notes.md#draft-cut-edu-ep54-draft-r3-editor-29-nov-2026-after-boss-mouth-fix-r3h-board-r4--voice-r4--sound-cuesjson-base-5b7a65c8-uncommitted).

`EDU-EP54-DRAFT-R4` (Editor, 2026-11-29; same revisions plus Boss ending r3i on B04-SH04; 1792 f): `out/EDU-EP54-SHORT/clips/_draft_cut.mp4`, store `projects/edu/EDU/qa/EDU-EP54-DRAFT-R4.mp4`. Supersedes DRAFT-R3. Not published, not listened to, not user-approved; open: B04-SH04 row text (Film). [Build notes](build-notes.md#draft-cut-edu-ep54-draft-r4-editor-29-nov-2026-after-boss-ending-r3i-board-r4--voice-r4--sound-cuesjson-base-5b7a65c8-uncommitted).

## Review page

- https://claude.ai/artifact/N6bJ6qKDkLRTL8k9crEZ1X (page removed 2026-12-04) — `EDU-EP54-BOARD-R1` / `ROWS-R2`, artifact declared `db`; verdicts under `reviews/<shot ID>@<stage>` with `rev`, mirrored to `short/reviews.json`.
- Rows `EDU-EP54-ROWS-R4` (`film-apply`, 29 Nov 2026): `EDU-EP54-BOARD-R3` + `EDU-EP54-DRAFT-R1` (22/22 draft clips); Q1–Q8 removed from the page as settled at R2. Built to `out/review-pages/EDU-EP54-SHORT/`; **review page: pending** (coordinator publishes to the same URL). Board verdicts: 9/22 current, 13 ask again; Draft 0/22.
- Published 2026-11-29: https://claude.ai/artifact/N6bJ6qKDkLRTL8k9crEZ1X (page removed 2026-12-04), version `1795948090-c7e8` (supersedes any "pending" note above). R3 is with the user.
- Republished 2026-11-29: rows `EDU-EP54-ROWS-R5` (`EDU-EP54-BOARD-R4` + `EDU-EP54-DRAFT-R3`, `VOICE-R4`), version `1795952251-8cbf`. Only B04-SH04 changed; with the user for R3 re-check. Taken for the user: the 21 draft passes from R3 stand although their keys changed with the length (f0–1673 matches the earlier draft, min PSNR 43 dB).
- Republished 2026-11-29: `EDU-EP54-ROWS-R6` (`DRAFT-R4`, ending stays clutching and deflated, user decision), version `1795958553-5c9b`; supersedes the pending note. With the user for B04-SH04.
- Rows `EDU-EP54-ROWS-R6` (`film-apply`, 29 Nov 2026): `EDU-EP54-BOARD-R4` + `EDU-EP54-DRAFT-R4`; only B04-SH04 changed. Built to `out/review-pages/EDU-EP54-SHORT/`; **review page: pending** (coordinator publishes to the same URL).
- Look frames r2 passed the viewer check (11 minor notes, no fix round; [build notes](build-notes.md)). Thumbnail picks LIFT C, LOBBY B, CAR A.

## Status

| Deliverable ID | Stage / Next owner |
| --- | --- |
| `EDU-EP54-SHORT` | R2 passed 2026-11-29 (user, "ผ่านทั้งหมด": script, 22/22 storyboard shots, look frames, voice). W5.1 done: `EDU-EP54-BOARD-R2` ready-for-dev (timed on VOICE-R1, durationFrames 1795, all cameras projected; not user-reviewed, review rows pending). Next: W5.2 Boss (G1–G5) and Ton. **R3 (2026-11-29):** 21/22 draft shots passed; B04-SH04 changed. Film `EDU-EP54-BOARD-R4` (B04-SH04 redesigned, durationFrames 1792, SS54-13). Next: Editor voice re-cut (+37 f before L19, 1792 f) and timeline; Boss FX54-R3a (three.js hands); Ton cue-sheet revision bump; then the B04-SH04 draft redo for the user |

- RV r2 (user, structured question, 2026-11-29): "ตี๋ โอเคละ แค่ลอง 0.95 ให้หน่อย". `ep54-rv-kore-x0.95-r2.wav` is atempo 0.95 of the x1.00-r2 file (6.48 s, no new TTS call). Pace pick open.

## Voice pace (W4.1)

- User pick (structured question, 2026-11-29): "0.95 เกินได้ไม่เป็นไร". Pace **x0.95**. The 63.0 s limit is waived for this read: no length trim.
- Full read reuses the r2 TTS recipe for ตี๋ (RV sample r2 above).
- **Current pick (user, chat, 2026-11-29): "เอา 1.00 ละกัน". Pace x1.00**, replacing the x0.95 line above (kept as history). Still no length trim.

## Voice lock (W4.2)

- Editor, 2026-11-29. `EDU-EP54-VOICE-R1` on `EDU-EP54-SCRIPT-R1`: [voice.md](short/voice.md), 59.82 s at x1.00, audio-measured. Track `public/narration/EDU-EP54-SHORT-narration-v1.wav`; store `projects/edu/EDU/voice/ep54/ep54-voice-track-x1.00-VOICE-R1.wav`.
- Not heard by the agent or the user. By-ear check and approval (W4.3, at R2) open.

- Editor, 2026-11-29. `EDU-EP54-VOICE-R2` on `EDU-EP54-SCRIPT-R2` (L19 only; L01-L18 sample-identical): 59.54 s. Track `public/narration/EDU-EP54-SHORT-narration-v2.wav`; store `projects/edu/EDU/voice/ep54/ep54-voice-track-x1.00-VOICE-R2.wav`. New L19 not heard or approved; scene sheets, cue sheet and timeline are still on R1.

- User, 2026-11-29: rejected the R2 L19 take, then picked option a (`L19_TEE_t2`).
- Editor, 2026-11-29. `EDU-EP54-VOICE-R3` on `EDU-EP54-SCRIPT-R2`: 59.23 s (1777 f), L19 frames 1677-1717. Track `public/narration/EDU-EP54-SHORT-narration-v3.wav`; store `projects/edu/EDU/voice/ep54/ep54-voice-track-x1.00-VOICE-R3.wav`. Supersedes R2; scene sheets, cue sheet and timeline are still on R1.

## Scene sheets (W5.1)

- Film, 2026-11-29. `EDU-EP54-BOARD-R2` on `EDU-EP54-VOICE-R1`: [storyboard](short/storyboard.md), status ready-for-dev, timing checked-with-audio (measure file). D3–D5 closed (SS54-02–04); detail in [build notes](build-notes.md#w51-film-timed-scene-sheets-29-nov-2026). Brief set plan updated (TEE-M, landing props). Runtime, plates and sound unverified.

- Film, 2026-11-29. `EDU-EP54-BOARD-R4` on `EDU-EP54-SCRIPT-R2` / `EDU-EP54-VOICE-R3`: B04-SH04 redesigned for the R3 user change (L19 "เฮ้ย! เลยชั้นแล้ว!", record scratch + ding); the other 21 shots unchanged. SS54-13: Editor inserts 37 f of silence before L19 (L19 1714–1754, "เลยชั้น" 1728), the hold is 38 f, track and composition **1792 f**; B04-SH04 [1674, 1792); END-scratch 1698, END-chime / `11` 1762 (equal to the cue sheet's provisional `r3` frames). Status ready-for-dev; not user-reviewed; review rows for B04-SH04 pending (`film-apply`). Fix list FX54-R3a–c.

## Sound (W5.2s)

- Ton, 2026-11-29. Cue sheet [sound-cues.json](sound-cues.json) on `EDU-EP54-BOARD-R2` / `EDU-EP54-VOICE-R1`: 62 cues (56 generated, 6 library), 39 files locked in `src/videos/edu-ep54/assets.lock.json`, none NEEDS-GEN. Build: [sound-build.py](short/sound-build.py). Starting-gain simulation passes `mix-levels.py` (no FAIL; `out/logs/ep54-sound-sim-levels.txt`); it is not the draft mix.
- Nothing heard by anyone; measured picks only. License: Stability AI Community License (commercial-use eligibility is the user's decision).
- R3 closed 2026-11-29: user passed B04-SH04 on `EDU-EP54-DRAFT-R4` in chat ("ผ่าน render final"); not clicked on the page. Next: final render and cover.

## Final render (W6)

- Editor, 2026-11-29. `EDU-EP54-SHORT` final on the passed `EDU-EP54-DRAFT-R4` (`BOARD-R4` / `VOICE-R4`): 1080x1920, 1792 f, 59.733 s, -14.0 LUFS, -1.5 dBTP. Publish folder `publish/edu/EDU/EDU-EP54-SHORT/EDU-EP54-SHORT.mp4` in the asset store (video only; cover pending). Final not yet reviewed by the user, nothing listened to by an agent. Evidence: [build notes](build-notes.md) "Final render".
- Final page published 2026-11-29: version `1795960278-cf67` (Final tab shows a smaller re-encode, 13 MB, because attachments are capped at 20 MiB; the publish file is the full render). R4 asked: final, cover, title.
- R4 closed 2026-11-29 (answered in chat): final passed; cover C1 "แค่ไว้ เซ็ตผม?"; title T1 "ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่?". Both published to `publish/edu/EDU/EDU-EP54-SHORT/`. 22/22 shots pinned.
