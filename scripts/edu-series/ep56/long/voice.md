# EDU-EP56-LONG voice lock `EDU-EP56-VOICE-R1` (script `EDU-EP56-SCRIPT-R2`)

The current voice lock is R2 (next section); the R1 record follows it.

## `EDU-EP56-VOICE-R2` (fixlist R2-02: one narrator)

Editor, 2026-12-01. Timing status: **audio-measured**. Not listened to by the agent; not user-approved. **Not wired in:** `src/videos/edu-ep56` still plays the R1 track at R1 times.

- Changed: narrator lines only. Same script (`EDU-EP56-SCRIPT-R2`), casting, x1.00, gaps, pause and level rules; character clips are R1's. No line cut or hand edit from R1 carries over; two new hand cuts remove a 1.1 s pause stuck to L018 (`CUT` L018 end 59.54, L019 start 60.68 in `full-t4`).
- Narrator takes: Kore, style "... in one steady, even, relaxed voice with the same pitch from the first line to the last"; whole-script and half-script reads in single calls instead of one call per chapter. 6 narrator requests, none added in this pass.
- Track `public/narration/EDU-EP56-LONG-narration-v2.wav` (uncommitted, not in assets.lock): **627.22 s** (R1 628.50 s), speech ends 624.22 s, -16.0 LUFS, true peak -1.7 dBFS. Limit 630 s passes, 2.8 s spare; still over the 540–600 s target. Character share of speech 26.2 %.
- Pitch (`python -I scripts/voice-pitch.py lines TRACK MEASURE`): largest chapter distance **1.06 st** (R1 2.95; limit 1.5). Halves = second half of a chapter against the first. High single lines are exclamations or onomatopoeia (L080 281, L013 267, L059 250 Hz).
- Timbre is not fully matched by f0: spectral centroid is 351 Hz in C05 (`full-t1`) against 413 Hz in C01. Judge by ear.
- Not used: `full-t1` drops "ข้างนอก" in L024; `full-t2` is kept for C02 only; `full-t3` and both half takes were not needed.

| CH | Take | f0 R1 -> R2 | R2 halves | Start R1 -> R2 | Length R1 -> R2 |
| --- | --- | --- | --- | --- | --- |
| C01 | `full-t4` | 158 -> 179 Hz | -0.05 st | 0:00.0 -> 0:00.0 (+0.00 s) | 77.94 -> 79.92 s (+1.98) |
| C02 | `full-t2` | 157 -> 174 Hz | -0.77 st | 1:19.8 -> 1:21.8 (+1.98 s) | 68.08 -> 69.92 s (+1.84) |
| C03 | `full-t4` | 178 -> 180 Hz | +0.09 st | 2:29.7 -> 2:33.5 (+3.82 s) | 80.91 -> 82.12 s (+1.21) |
| C04 | `full-t4` | 172 -> 174 Hz | +0.20 st | 3:52.4 -> 3:57.4 (+5.03 s) | 119.58 -> 119.25 s (-0.33) |
| C05 | `full-t1` | 186 -> 173 Hz | +0.19 st | 5:53.8 -> 5:58.5 (+4.70 s) | 109.13 -> 104.28 s (-4.85) |
| C06 | `full-t4` | 168 -> 184 Hz | +0.73 st | 7:44.8 -> 7:44.6 (-0.15 s) | 160.73 -> 159.60 s (-1.13) |

- Largest line-start shift: L066 +6.27 s (L064–L068 about +6.0 to +6.3). Largest shift inside a chapter: L100 -4.85 s against the C05 head. Largest line lengths: L079 -1.39, L033 +1.36, L084 -1.13 s. Shot times, captions, sound cues and `sound-mix.py` all need retiming from [voice-measure-r2.json](voice-measure-r2.json) (`lines_trackSec`, `wordsTrackSec`, `narratorPitch`).
- A/B sample (7.1 s): L022 (C02) and L091 (C05) in R1, then R2. f0 142 / 190 Hz, then 157 / 171 Hz. Store `projects/edu/EDU/voice/ep56/r2/ep56-narrator-AB-R1-then-R2.m4a`.
- Store `projects/edu/EDU/voice/ep56/r2/`: track `.wav` and `.m4a`, `takes/` (six takes, ASR word times, `gen.py`, `asr.py`, `eval.py`). Build [voice-lock-build-r2.py](voice-lock-build-r2.py) (needs `takes/*` in `out/ep56/voice-r2/` and R1's `out/ep56/voice/`).

Check by ear (turbo Whisper doubts; large-v3 read L013, L022, L080, L089, L124 as scripted):

| Time | Line | Doubt |
| --- | --- | --- |
| 0:00.0 | L001 | starts at the first sample of the take: listen for a clipped onset |
| 1:59.2 | L029 | "เสื้อนะ ทา" heard "เสื้อ ถ้า" |
| 4:23.9 | L059 | "แกร๊ก… แกร๊ก" heard "แก แก" or "แกรกแกรก" |
| 9:39.2 | L124 | turbo hears "ใครอยากของเรา" for "ขยะของเรา" (large-v3 correct) |
| acted JO / TOM lines | R1 list below | same clips as R1 |

## `EDU-EP56-VOICE-R1`

Editor, 2026-11-30. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3).

- Narrator: Kore (`gemini-3.8-flash-tts`), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", **x1.00** (user's RV pick), no atempo. One continuous read per chapter, six calls with one style, one take each. Ellipses sent as commas.
- Characters, one call per line: JO **Puck** (46 lines, per-line style), TOM **Fenrir** (L005, L010). TOM was not in the RV sample: Editor's first choice, not heard by the user. No pitch shift. L002 is the RV sample take (cache).
- Retakes: L046, L077, L100 use `t2` (`t1` said other words).
- **Edit in the narrator track:** the C04 take said "ไม่ได้มาหาคนทำมือถือหาย" twice; the second copy is cut out of L062. Two other cuts are set by hand (L004 end, L007 start).
- Full script, all 133 lines, no trim.
- Total **628.50 s** (10:28.5; 18855 frames at 30 fps; speech ends 625.50 s, hold 3.0 s). Limit 630 s: passes, 1.5 s spare. **Target 540–600 s: 28.5 s over.** Projection was 576.3 s.
- Rates (machine syllable estimate over line spans): narrator 3.79 syllables/s (projection 3.99), characters 2.78 (projection 3.32; the acted lines read slowly). Line spans: narrator 420.7 s, characters 149.23 s (26.2 % of speech).
- Gaps: **0.26 s** kept ([script-notes open question 5](script-notes.md#open-questions)), plus 0.10 s at each beat change, 1.5 s at each chapter head, planned silence before L060 (1.0), L077 (1.2), L118 (1.0), L131 (0.8). A longer gap does not fit: +0.1 s on every gap is about +13 s, over the limit.
- Pauses inside lines: narrator over 0.28 s cut to 0.20 s, characters over 0.40 s to 0.28 s; lines with "…" keep up to about 0.5 s (27.4 s removed in all).
- Track `public/narration/EDU-EP56-LONG-narration-v1.wav` (48 kHz mono, 60 MB, **uncommitted**, no assets.lock yet: there is no `src/videos/edu-ep56`). -16.0 LUFS, true peak -1.7 dBFS. Voice only: no music, ambience or SFX. Character lines are gain-matched to the narrator (L111 2 dB under).
- Store `projects/edu/EDU/voice/ep56/`: `ep56-voice-track-x1.00-VOICE-R1.wav` and `.m4a`, `takes/` (six narrator takes, word timings, `gen.py`, `asr.py`, `retake.py`, `check.py`, `lines.json`), `chars/`.
- Build [voice-lock-build.py](voice-lock-build.py) (needs the takes in ignored `out/ep56/voice/`, `takes/*` at its root and `chars/` below). Measure [voice-measure.json](voice-measure.json): line spans, word times (estimates), pauses, transcript check, chapters. Per-line frames are Film's job at W5.1.
- TTS requests: 56 billed calls this pass (6 narrator, 47 character first takes with L002 cached, 3 retakes). The shared cache held 14 other files dated this day before the run (quota 100/day).

## Chapter times

| CH | Speech start | Speech end | Length | Lines |
| --- | --- | --- | --- | --- |
| C01 | 0:00.0 (0.03) | 1:18.0 (77.97) | 77.9 s | L001–L019 |
| C02 | 1:19.8 (79.79) | 2:27.9 (147.87) | 68.1 s | L020–L035 |
| C03 | 2:29.7 (149.69) | 3:50.6 (230.60) | 80.9 s | L036–L053 |
| C04 | 3:52.4 (232.42) | 5:52.0 (352.00) | 119.6 s | L054–L078 |
| C05 | 5:53.8 (353.82) | 7:42.9 (462.95) | 109.1 s | L079–L100 |
| C06 | 7:44.8 (464.77) | 10:25.5 (625.50) | 160.7 s | L101–L133 |

## Check by ear (W4.3)

Whisper is not proof of pronunciation. Times are track time.

| Time | Line | Doubt |
| --- | --- | --- |
| 0:00.0 | L001 | "ตกลงตรง" heard "ตกลองตรง" (same doubt as the RV sample) |
| 0:09.5 | L004 | "ก็ลื่น" heard "ก็กระลื่น" / "กลื่น" |
| 3:17.0 | L046 JO | "งูทะเลยักษ์" shouted in 0.9 s; the large model hears "หมู่ทะเลยักษ์" |
| 6:57.0 | L093 JO | "ไดโนเสาร์" heard "ไดโนเซา" |
| 1:47.4 | L026 JO | "เสื้อผม" heard "เซอร์ผม" by turbo; large-v3 on the take heard it correctly |
| 0:47.9, 3:03.6, 6:02.3, 6:13.6, 8:19.8 | L012, L043, L081, L083, L108 JO | acted lines with weak transcript matches |
| 4:31.9–4:36.0 | L062 | the cut-out repeat: listen for the end of the sentence |

## If 600 s is wanted

Re-assembly only, no API calls. Pre-written [trims](script-notes.md#trims) with measured savings: T1 7.3 s, T2 4.4 s, T3 15.2 s (loses fact X10), T4 6.9 s. T1 + T2 + T4 = 18.6 s gives about 609.9 s; all four = 33.8 s gives about 594.7 s. A trim is a script change (Preaw owns it; the user decides).
