# EP49 — ทำไมคนหลงป่าถึงเดินวนเป็นวงกลม

Review: fast lane

- Record `EDU-EP49-DELIVERY-R1`, 2026-11-28. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP49-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps.
- Selection: concept [C179](../concepts/C179.md), round R31. User pick (chat, 2026-11-28): "เริ่มทำ C179 ที". Working title "ทำไมคนหลงป่าถึงเดินวนเป็นวงกลม"; the script opens with "ทำไม" (user, R31 round request).
- **Visual: painted 3D camera**, size M ([C179 Film annotation](../concepts/C179.md)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV).
- Task file [task.md](task.md).

## Taken for the user

- Short only (the concept names one Short; shown at R2).
- Fast lane, from [research](research.md) `EDU-EP49-RESEARCH-R1` (coordinator, 2026-11-28; shown at R2): keep spoken explanation to one cause (`F001` + `F005`) + one quick deadpan leg-myth debunk (`F004`) to stay under ER09's 10 s cap; save the `< 20 m` blindfolded circle detail for the video description or an optional visual caption.
- Hook (W1.1b, Preaw, 2026-11-28): **H1**, HK09 everyday why + ghost/brain flip, the fast lane's recommended option ([hook options](short/hook-options.md) `EDU-EP49-HOOKS-R1`, 10/10; shown at R2). Opening line: "ทำไมคนหลงป่า ถึงเดินวนเป็นวงกลม…". Meets the user's "ทำไม" requirement.
- Label `เรื่องสมมุติ` from Kong's first frame (L04) through the hold, leaving L01–L03 unlabelled (Preaw; fast lane recommended option, same as EP48; shown at R2).
- Fact-check `EDU-EP49-FC-R1` optional `FC-OPT-01` (Boat, 2026-11-28; fast lane recommended option, shown at R2): keep L03 & L13 as-is ("ไม่มีแดด" / "ไม่เห็นแดด"); Film obscures distant landmarks in mist at L13 so picture and voice align.
- Fast lane, from `EDU-EP49-BRIEF-R1` (Film, 2026-11-28; shown at R2): Q1 Kong uses `man-spiky` (rust jacket, jeans, messy spiky hair); Q2 `UT15` closing sound is a dry 2-note deadpan pizzicato drop on "เลย" + 2.0 s warm afternoon parking-lot birds.

## Fact-check (W1.3)

- [EDU-EP49-FC-R1](short/fact-check.md) (Boat, 2026-11-28) on `EDU-EP49-SCRIPT-R1`: `ready-for-storyboard`, 0 must-fix, optional `FC-OPT-01` taken for Film. Trim T1 pre-cleared if x0.95 is picked at RV.

## Length projection (W1.4)

- `EDU-EP49-SCRIPT-R1`, rate basis as EP46 VOICE-R2 (Kore natural, lively; narrator 3.874 syllables/s at x1.00, characters 2.87): **58.2 s at x1.00** (range 57.7–60.0), **61.1 s at x0.95** (60.7–63.1). Target 55–60 s, limit 63.0 s. At x0.95 take trim T1 (59.8 s). Estimated, no read ([script notes](short/script-notes.md)).

## Voice pace

- RV samples (W4.1, Editor, 2026-11-28): [rv-samples.md](short/rv-samples.md), L01–L03 of `EDU-EP49-SCRIPT-R1`, Kore natural, lively; one take. **x0.95:** 8.98 s, 3.35 syllables/s speech (3.23 total). **x1.00:** 8.53 s, 3.53 syllables/s speech (3.40 total). Not listened to by the agent.
- 2026-11-28 RV (W4.1): user picked **x1.00** (structured question, "x1.00 — 8.53 s (ใช้บท R1 เต็ม ไม่ต้องตัดคำ)"). Keep `EDU-EP49-SCRIPT-R1` as written (projected 58.2 s, no trim needed). Full read W4.2 next.

## Review page

- 2026-11-28 coordinator, W2.3: fallback `serve.py` at `http://127.0.0.1:8765/` (`python3 -I scripts/storyboard-page/serve.py scripts/edu-series/ep49/short/review-rows.json --port 8765`), rows `EDU-EP49-ROWS-R2` (with look frames `LF01`–`LF05`, viewer check `pass`, 5 M, 0 C; `FS01` flagged 2 C for Boss W5.2 shot build), board `EDU-EP49-BOARD-R1`; verdicts mirrored in `short/reviews.json`. Awaits R2 lock (with W4.2 voice).

## Voice lock (W4.2)

- 2026-11-28 Editor: `EDU-EP49-VOICE-R1` on `EDU-EP49-SCRIPT-R1`, Kore x1.00, timing status **audio-measured**: **55.76 s** (speech ends 53.76 s, end hold 2.0 s), inside the 55–60 s target, limit 63.0 s, `-16.2 LUFS`. Characters: `KONG` Puck (`L05`, `L09`), `FRIEND` Charon (`L16`). Not listened to; **approved at R2**. [voice.md](short/voice.md), [measure](short/voice-measure.json); WAV `public/narration/EDU-EP49-SHORT-narration-v1.wav`, store `projects/edu/EDU-EP49/voice/EDU-EP49-SHORT-narration-v1.wav`.

- **R2 passed (user, 2026-11-28, chat: "ผ่านหมดไปต่อ"):** user approval of `EDU-EP49-SCRIPT-R1`, `EDU-EP49-BOARD-R1` / `ROWS-R2`, look frames `r1` (`LF01`–`LF05`), and voice `EDU-EP49-VOICE-R1`. The choices under "Taken for the user" stand. Open storyboard shots recorded `ok` as `default (round 2026-11-28)`.

## Timed sheets (W5.1)

- 2026-11-28 `film-apply` (W5.1): [storyboard.md](short/storyboard.md) `EDU-EP49-BOARD-R2`, rows `EDU-EP49-ROWS-R3`, `ready-for-dev`, timed to `EDU-EP49-VOICE-R1`: 17 shots, `1673` frames (`55.77 s` at 30 fps). Viewer check fixes (`FS01` 2 C + 5 M) folded into shot specs. Boss batches: `easy` (9 shots) and `hard` (8 shots).
- **Stage:** W5.2 / W5.2s. **Next owner:** Boss (`boss-apply` easy, `boss` hard) and Ton (cue sheet) in parallel.
