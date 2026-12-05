# EP62 — ทำไมเดินขึ้นบันไดเลื่อนที่ดับอยู่ ขาถึงสะดุดแปลก ๆ ทั้งที่มันก็แค่บันไดธรรมดา

Review: fast lane

- Record `EDU-EP62-DELIVERY-R1`, 2026-12-04. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP62-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C191](../concepts/C191.md), round R33. W0.3 pick (structured question, 2026-11-29, with C190, C192, C193, C195); start (chat, 2026-12-04): "ทำ C191 ที".
- **Visual: painted 3D camera** (project default), size M ([C191 Film annotation](../concepts/C191.md)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ" (Mild is invented).
- Task file [task.md](task.md).

## Taken for the user

- RV pace x0.95 (user, 2026-12-04, structured question: "ไม่ต้องตัดบทเกินได้"): the projected ~65.9 s is over the 63.0 s limit and accepted; the script is not cut.

- Episode ID EP62: the next free number (EP57 exists; EP58–EP61 are reserved by the R36 pick; no `ep62` in any checkout or branch on 2026-12-04).
- Short only (the concept names one Short; shown at R2).
- Film risk carried to the script: Mild wears flip-flops from frame 0 (pitch B01 says "sneaker"); the escalator reads as stopped in frame 0.
- Hook (fast lane, Preaw, 2026-12-04): **H1** HK09, opening line "บันไดเลื่อนดับ… แต่ทำไมขาวูบ?" ([EDU-EP62-HOOKS-R1](short/hook-options.md)); script [EDU-EP62-SCRIPT-R1](short/script.md) written on it. Shown at R2.
- No ending hold (R36 ending-hold note, coordinator brief 2026-12-04): the script cuts on the last word.
- Script R2 (Preaw, 2026-12-04): fact-check optional findings O01 (merged with trim T1) and O03 applied at unchanged syllable counts, O02 recorded as a Film note; no Boat re-run (coordinator). [EDU-EP62-SCRIPT-R2](short/script.md) user-approved at R2 (structured question, 2026-12-04); projected 62.9 s at x1.00 on EDU-EP57-VOICE-R1 rates, limit 63.0 s.

| Deliverable | Stage / Next owner |
|---|---|
| EDU-EP62-SHORT | R4 passed, scenes pinned; W6c.2 cover pick 2 (Cover), then W6d, W8 / Cover, Coordinator |

## RV voice sample (W4.1)

Editor, 2026-12-04. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline. Locked setup [EDU-EP57-VOICE-R1](../ep57/delivery.md): Kore narrator (character voices Puck, Fenrir, Gacrux there; EP62's MILD, AUTO, KID and the cast mapping are for the full read, not sampled).

- `EDU-EP62-SCRIPT-R2`, narrator lines L01, L03 and L14 (31 syllables, one of the three wow-line moods), one `gemini-3.8-flash-tts` call, one take (8.76 s raw): Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (channel style, one pace word, no "speaking rapidly").
- Text sent (ellipses as commas): `บันไดเลื่อนดับ, แต่ทำไมขาวูบ?` / `ไม่มีใครผลักหรอก, บันไดนิ่งสนิท` / `ต่อให้รู้ว่ามันหยุด, ตัวก็ยังเซอยู่ดี`.
- Edit: the two between-line pauses (0.50 s, 0.42 s at -40 dB) cut to 0.26 s, tail trimmed. x1.00 is that file (take loudnorm -16 LUFS); x0.95 is ffmpeg atempo of it.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 8.86 s | 8.52 s | 3.64 | -16.1 LUFS / -2.6 dBFS |
| x1.00 | 8.44 s | 8.10 s | 3.83 | -16.3 LUFS / -2.6 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep62-rv-kore-x0.95.wav`, `ep62-rv-kore-x1.00.wav`, `ep62-rv-kore-raw.wav` and `.json` (take, TTS settings). Copies in ignored `out/ep62-rv/`.
- Transcription (faster-whisper large-v3-turbo): line order and words come back at both paces with Thai spelling variants (บันดาย, ข่าววูบ, พลัก, หลอก), so L01, L03 and L14 are not confirmed word by word until someone listens.
- Length: 3.83 syllables/s at x1.00 against the W1.4 projection rate (script R2: 62.9 s at x1.00, limit 63.0 s); x0.95 would put the full read about 3 s over the limit if lengths scale. The full read decides.

**RV pick:** pending (user). Next: W4.2 full read after the pick.

## Voice lock (W4.2)

Editor, 2026-12-04. [`EDU-EP62-VOICE-R1`](short/voice.md) on `EDU-EP62-SCRIPT-R2`: **52.52 s** audio-measured at x0.95 (limit 63.0 s, 10.5 s spare; the W1.4 projection of 65.9 s was about 13 s high). Kore narrator, MILD Leda, AUTO Puck, KID Edge child-boy. Not listened to by the agent; awaits the user's R2 listen (W4.3). 

**R3 (user verdict at R2, 2026-12-04):** [`EDU-EP62-VOICE-R3`](short/voice.md) re-voices only L19 again: original narrator style, TTS text "มาย" (caption and script keep "มายด์"), 0.33 s beat kept, no ending hold. **53.47 s** total, L19 51.66-53.46 s. L19 pitch is about +5 semitones above the narrator median (open, check by ear). Not listened to by the agent; W4.3 still awaits the user. Store `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v3.wav`.

**R2 (user at the storyboard review, 2026-12-04: re-dub B05-SH01 and B05-SH03):** [`EDU-EP62-VOICE-R2`](short/voice.md) re-generates only L17 (KID now Gemini Zephyr with a child style, was Edge child-boy) and L19 (Kore short call, was inside the narrator read): **53.41 s** total (R1 52.52 s), still inside the 63.0 s limit. All other lines are unchanged takes. Not listened to by the agent; W4.3 still awaits the user. Store `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v2.wav` (R1 `...-v1.wav` kept beside it); local `public/narration/EDU-EP62-SHORT-narration-v2.wav`.

## Review page (W2.3, W3.1)

- Hub https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP62-SHORT, listed as EDU-EP62-SHORT, ROWS-R2, hub version 1796396031-ed69, 2026-12-04 (look frames LF-MALL r3, LF-LAB, LF-AUTO, SH-CAST). LF-LAB and LF-AUTO passed the fresh viewer check (film-apply); LF-MALL failed r2, was repainted at the side lens (r3) and was viewed by the coordinator on a 540 px sheet, not by a second film-apply. Open for the user: Q-FX1-01 (B01-SH01 faces left, B01-SH02 faces right: line crossed; recommended keep).

## Voice lock (W4.3)

- User, 2026-12-04 (structured question, after hearing R2 and R3): "ใช้ L19 แบบ R2 (เสียงต่ำ deadpan)". Locked **EDU-EP62-VOICE-R2**: `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v2.wav`, 53.41 s, 1602 f at 30 fps. R3 (`...-v3.wav`, "มาย" take, +5 semitones) is not used. Not heard by the agents; "มายด์" clarity in L19 stays unproven by Whisper and rests on the user's ear.

- 2.5D fallback (user, chat, 2026-12-05): "ถ้าภาพมันยากทำเป็น 2.5D ได้นะ". A shot too hard in the painted 3D camera may be built as 2.5D (layered flat paint, parallax); name each such shot and the reason in build-notes.

- Hub republished 2026-12-05 (artifact version 1796410939-fc63): ROWS-R4 with the half-size draft cut (Draft tab, 53.4 s, VOICE-R2, mixed levels). Verdicts in db eps/EDU-EP62-SHORT/reviews/<shot>@draft. Awaits user R3.

- R3 (user, chat, 2026-12-05): "ผ่านทั้งหมด" on the half-size draft cut (ROWS-R4, VOICE-R2, mixed levels). Next: W6 final render (Editor) and W6c cover pick 1 (Cover).

- W6 final render 2026-12-05 (Editor): out/EDU-EP62-SHORT/EDU-EP62-SHORT.mp4, 1080x1920, 30 fps, 1602 f, 53.4 s, -14.0 LUFS, -1.7 dBTP (render normalisation from -15.7). Run with --unreviewed because the R3 pass is recorded only here and in task.md, not in the verdicts db (reason: user chat "ผ่านทั้งหมด"). Hub republished (artifact version 1796444253-5224), Final tab awaits user R4. Not listened to by agents.

- R4 (user, structured question, 2026-12-05): final video passed ("ผ่าน"). All 23 scenes pinned (scripts/pin.mjs pin-rows, Node 22.18, A_fade). Cover pick 1 (user, same question): P4 (P4-auto-ghost). Next: W6c.2 pick 2 (Cover), W6d publish copy, W8 publish.

- Published 2026-12-05 (W8.2): ~/ReelsStore/publish/edu/EDU/EDU-EP62-SHORT/ (EDU-EP62-SHORT.mp4 = out final, cover C4, copy). Cover C4 and title T3 picked by the user (structured question, 2026-12-05). W8.3 YouTube scheduling pending the user.

- W8.3 (user, structured question, 2026-12-05): "ยังไม่อัปโหลด". Files wait in the publish folder; the user posts or asks later. W8.4 kit intake open (candidates: climb62.ts gait engine, auto.ts layer, flip-flop figure-scale foot, pose62.ts; kit bugs KIT-EP62-01..04 in build-notes). Nothing committed.
