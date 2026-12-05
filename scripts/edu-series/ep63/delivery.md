# EP63 — ทำไมเข้ายิมวันแรกไม่ปวด แต่วันที่สองนั่งชักโครกไม่ลง

Review: fast lane

- Record `EDU-EP63-DELIVERY-R1`, 2026-12-05. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP63-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C215](../concepts/C215.md), round R37. W0.3 pick (structured question, 2026-12-04, with C214, C216, C217, C219; see [delivery.md](../delivery.md)); start (chat, 2026-12-05): "ทำ C215 กัน"; review lane fast lane (structured question, 2026-12-05).
- **Visual: painted 2.5D camera main, painted 3D hero accent only** (project default since D25-01..D25-10; corrected from "painted 3D camera" by the user, 2026-12-05), size M. C215's Film annotation predates the default and is being redone.
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ" (Pong and Jae Muay are invented; muscle facts are for Boat).
- Task file [task.md](task.md).

## Taken for the user

- Episode ID EP63: reserved by the R37 pick (2026-12-04).
- Short only (the concept names one Short).
- Hook (fast lane, Preaw, 2026-12-05): **H1** HK09, "ชักโครกอยู่แค่คืบ… แต่ก้นไปไม่ถึง" ([EDU-EP63-HOOKS-R1](short/hook-options.md)); script [EDU-EP63-SCRIPT-R1](short/script.md) written on it. Shown at R2.

- Script R1 approved as written (user, structured question, 2026-12-05): ex-wedding motive and "ชักโครกก็ย่อ…" line stay cut; fact-check optionals O1–O3 not applied. Projected 62.5 s at x1.00 on EP57 rates (limit 63.0 s), about 48.5 s on EP62 rates; real length decided at the voice lock.

| Deliverable | Stage / Next owner |
|---|---|
| EDU-EP63-SHORT | W6 final render done (2026-12-05, Editor; out/EDU-EP63-SHORT/EDU-EP63-SHORT.mp4, store renders/EDU-EP63-SHORT/1c6c167438de-dirty-202612051919/EDU-EP63-SHORT.mp4, finalCut in ROWS-R4; not published, not heard) / coordinator pulls the hub verdicts, republishes the page for the Final tab; W6c cover next. Earlier: W5.3 Editor draft cut done (2026-12-05, not heard) / R3 re-cut done (2026-12-05, same path out/EDU-EP63-SHORT/clips/_draft_cut.mp4, store previews/EP63-R3cut) / coordinator republishes the page, then the user's draft pass (R3) |

## Review page (W2.3)

- Hub https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP63-SHORT, listed as EDU-EP63-SHORT, ROWS-R1, hub version 1796460944-4b43, 2026-12-05. 17 untimed shots, no look frames yet, no clips. Built and published by the coordinator; the page was not opened or viewed by the agents. Verdicts live in the hub db.
- Storyboard passed: user "ผ่านหมด" (chat, 2026-12-05) on ROWS-R1, all 17 shots; the Film flags are accepted as written (label from L02, B04-SH03 bubble touching the caption band, B04-SH05 digits 1 2 3, B05-SH01). Verdicts were not pulled from the hub db.

## RV voice sample (W4.1)

Editor, 2026-12-05. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline. Locked setup [EDU-EP57-VOICE-R1](../ep57/delivery.md): Kore narrator, the same as EP62's RV (character voices for the full read, not sampled).

- `EDU-EP63-SCRIPT-R1`, narrator lines L01, L09 (wow, F001) and L11 (wow, F003): 36 syllables (10 + 13 + 13), one `gemini-3.8-flash-tts` call, one take (10.18 s raw): Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (channel style, one pace word, no "speaking rapidly").
- Text sent (ellipses as commas, one line per row): `ชักโครกอยู่แค่คืบ, แต่ก้นไปไม่ถึง` / `ไม่ใช่กรดแลคติกหรอก, มันหมดตั้งแต่วันแรกแล้ว` / `โดยเฉพาะตอนค่อย ๆ ย่อลง, ไม่ใช่ตอนดันขึ้น`.
- Edit: the L01-L09 pause (0.45 s) cut to 0.26 s; the L09-L11 pause was already 0.13 s and stays; tail trimmed. x1.00 is that file (loudnorm -16 LUFS, then -0.4 dB); x0.95 is ffmpeg atempo of it.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 10.16 s | about 10.1 s | 3.56 | -15.8 LUFS / -2.9 dBFS |
| x1.00 | 9.66 s | about 9.6 s | 3.75 | -16.0 LUFS / -2.9 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep63-rv-kore-x0.95.wav`, `ep63-rv-kore-x1.00.wav`, `ep63-rv-kore-raw.wav` and `.json`. Copies in ignored `out/ep63-rv/`.
- Length: the narrator reads about 3.9 syllables/s without pauses against the 3.51 assumed in the script's R1 projection (62.5 s at x1.00, limit 63.0 s). If the 122 narrator syllables run at 3.75-3.90 and the characters stay at 2.38, the full read is about 59-60 s at x1.00 and about 62-63 s at x0.95: inside or at the limit. Characters are not sampled; the full read decides. No transcription check was run, so words are not confirmed until someone listens.

**RV pick:** **x1.00** (user, structured question, 2026-12-05). Next: W4.2 full read.

## Voice lock (W4.2)

Editor, 2026-12-05. [`EDU-EP63-VOICE-R1`](short/voice.md) on `EDU-EP63-SCRIPT-R1`: **54.52 s** audio-measured at x1.00 (RV pick; speech ends 54.49 s, no hold; limit 63.0 s, 8.5 s spare; the script's 62.5 s projection was about 8 s high). Kore narrator (11 lines, one call, one take), PONG Gemini Puck (L02 L04 L08 L16), JAE Gemini Gacrux (L05 L14), one take each. Characters 39.4 % of speech time, first character line at 3.73 s. -16.1 LUFS, true peak -1.6 dBFS. **Not listened to by the agent; not user-approved** (W4.3 is the user round). Open by ear: the narrator's "ซึ่ง, ก็" beat in L17 is missing in the take, L08 and L17 "กรดแลคติก" heard by Whisper as "โกรธ...", Jae Muay's pitch (142 Hz, below the narrator's 169 Hz). Store `projects/edu/EDU/voice/ep63/EDU-EP63-SHORT-narration-v1.wav` (plus raw takes, json, build scripts); local `public/narration/EDU-EP63-SHORT-narration-v1.wav`.

## Voice lock (W4.3)

- User, 2026-12-05 (chat: "อนุมัติเสียง", after hearing the full read): locked **EDU-EP63-VOICE-R1**: `projects/edu/EDU/voice/ep63/EDU-EP63-SHORT-narration-v1.wav`, 54.52 s, 1636 f at 30 fps, pace x1.00. L01 pitch, Jae Muay (Gacrux) and the unpadded L17 beat accepted as heard. Not heard by the agents; Thai word clarity in L08 stays unproven by Whisper and rests on the user's ear.

- Look frames (W3.1): ROWS-R2 published to the hub 2026-12-05 (version 1796463667-565f): LF-BATH, LF-GYM, LF-STAIRS, LF-THIGH. Coordinator viewed the 270 px sheet; caption-zone fails on all four (set detail in the band, caption reads; Editor decides the backing at W5, as on EP62).
- Look frames approved: user "ผ่าน ถือซ้าย" (chat, 2026-12-05): all four frames pass on ROWS-R2; LF63-01 decided, Jae Muay's phone is in the near LEFT hand in profile shots facing screen left (not RIGHT in every shot).
- Film conflict pass (2026-12-05): B03-SH02 Jae Muay trots at 10 f a step (about twice Pong's speed, visible from frame 0); B05-SH01 walks 18 f stairs then flat steps with a consistent camera; B01-SH01 comma cut at f56 kept (ER15.3). Her shoe tops show about 55 px over the upstand at the end of B03-SH02 (approved LF-STAIRS has about 36 px); Boss has a fallback. Both stair changes (the faster trot and her early entrance) are Film's judgment, recorded for the draft review.


## Review page R3 (draft cut), 5 Dec 2026

Hub https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP63-SHORT , listed as EDU-EP63-SHORT, rows EDU-EP63-ROWS-R4 (BOARD-R4), hub version 1796471425-3acf. Draft cut: out/EDU-EP63-SHORT/clips/_draft_cut.mp4 (1636 f). Verdicts live in db eps/EDU-EP63-SHORT/reviews/<shot>@<stage>, mirrored to reviews.json. Retired episodes' files were removed in the same publish.


## R3 verdicts and final render gate, 5 Dec 2026

User passed all 17 shots on the board and Draft tabs of EDU-EP63-ROWS-R4 (hub db eps/EDU-EP63-SHORT/reviews, 34 docs ok, last write 2026-12-05T12:15Z; earlier change notes: B05-SH01 round lumps at the groin, B05-SH02 brows lost under the headband on chin-up, B05-SH03 ending cymbal to a held ~1 s sound; all fixed in R3). The reviews.json mirror was NOT pulled before the final render, so render.mjs ran with --unreviewed (logged); the evidence is the hub db above. Pull with verdicts.py --pull at commit time.


## Cover and title, 5 Dec 2026

Cover: V1a (NAT-EP02 sticker style, yellow ground #ffc21a, headline นั่งชักโครก / ไม่ลง!, เรื่องสมมุติ label kept), a user-requested deviation from edu cover rules (user, 5 Dec 2026). File: projects/edu/EDU/EDU-EP63-SHORT/cover/final/EDU-EP63-SHORT_cover.png. Title (user, structured question, 5 Dec 2026): ยิมวันแรกไม่ปวด ทำไมวันที่สองขาเจ็บสุด? Copy: scripts/edu-series/ep63/publish-copy.md. R4 final view by the user and W8 publish pending.


## R4 and publish, 5 Dec 2026

R4 (user, chat, 5 Dec 2026): final video passed ("ผ่าน เผยแพร่เลย"). All 17 scenes pinned (scripts/pin.mjs pin-rows, A_fade). Published (W8.2) to ~/ReelsStore/publish/edu/EDU/EDU-EP63-SHORT/ (EDU-EP63-SHORT.mp4 = final render 1c6c167438de-dirty-202612051919, cover V1a, copy). Title: ยิมวันแรกไม่ปวด ทำไมวันที่สองขาเจ็บสุด? YouTube upload (W8.3) pending the user. Open: kit-intake candidate paintInteractFigureAt standing-leg order; reviews.json mirror not yet pulled; nothing committed.


W8.3 (user, chat, 5 Dec 2026): "อัปโหลดเลย". Uploaded to YouTube as PRIVATE (no visibility or schedule given): https://youtu.be/T1otOlDyYzI , thumbnail set to the V1a cover, title and description from publish-copy.md. Going public or scheduling is pending the user.


W8.3 scheduled (user, structured question, 5 Dec 2026): 9 Dec 2026 19:00 +07:00. Scheduled upload https://youtu.be/qaA6rqUVGns (title with hashtags, cover set). The first private upload https://youtu.be/T1otOlDyYzI (no schedule, plain title) is a duplicate: the upload tools cannot reschedule or delete, so the user deletes it in YouTube Studio.
