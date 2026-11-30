# EDU-EP55-SHORT voice lock `EDU-EP55-VOICE-R1` (script `EDU-EP55-SCRIPT-R1`)

Editor, 2026-11-30. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3).

- Narrator: Kore (`gemini-3.8-flash-tts`), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", **x1.00** (RV pick), no atempo, no script trim. Nine lines in one call, take `narr-t2` (of three).
- **One splice:** L11 comes from `narr-t1` (same call settings), because t2 mis-said "ปวดจน" in the lead wow fact. Check by ear that it sounds like the same narrator.
- Characters, one call per line: BANK **Puck** (L02, L04, L06, L10, L12, L14, L16, L19), OPERATOR **Fenrir** (L09), MUM **Gacrux** (L17). No pitch shift. Casting is the Editor's first choice, not yet heard by the user.
- Ellipses sent as commas; L04 carries a `<whispering>` tag. Texts, styles and take counts: `gen.py` and the take sidecars in the store.
- Track: `public/narration/EDU-EP55-SHORT-narration-v1.wav` (48 kHz mono, to be committed; locked in [assets.lock.json](../../../../src/videos/edu-ep55/assets.lock.json)). Voice only: no music, ambience or SFX. MUM is dry; the behind-the-door muffle is a draft-mix job.
- Store `projects/edu/EDU/voice/ep55/`: `ep55-voice-track-x1.00-VOICE-R1.wav`, narrator takes, `chars/`, `gen.py`, build and measure copies.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check, speaking share).
- Total **60.07 s** (1802 frames at 30 fps; speech ends 58.07 s, hold 2.0 s). Limit 63.0 s: passes (2.9 s spare). Target about 50-60 s: 0.07 s over. No trim needed; T1-T3 unused.
- Speaking time (line lengths; gaps and hold excluded): characters 20.82 s = **40.6 %** (33.7 % by syllables), narrator 30.45 s. First character line at 3.62 s.
- Rates: narrator 4.07 syllables/s (projection 3.99), characters 3.03 (projection 3.32).
- Track -16.0 LUFS, true peak -1.7 dBFS. Character lines are gain-matched to the narrator.
- Gaps 0.26 s; 0.76 s before L14 and before L19 (0.5 s planned silence). Inner pauses over 0.30 s cut to 0.22 s (narrator), over 0.40 s to 0.30 s (characters); L07 and L18 keep longer beats. List in the measure file.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 3.30 | 3.27 | narr-t2 |
| L02 | BANK | 3.62 | 5.97 | 2.35 | L02_BANK_t1 |
| L03 | NARR | 6.29 | 9.93 | 3.64 | narr-t2 |
| L04 | BANK | 10.25 | 13.45 | 3.20 | L04_BANK_t1 |
| L05 | NARR | 13.77 | 16.73 | 2.96 | narr-t2 |
| L06 | BANK | 17.05 | 18.21 | 1.16 | L06_BANK_t1 |
| L07 | NARR | 18.53 | 21.24 | 2.71 | narr-t2 |
| L08 | NARR | 21.56 | 25.09 | 3.53 | narr-t2 |
| L09 | OPERATOR | 25.41 | 27.19 | 1.78 | L09_OPERATOR_t2 |
| L10 | BANK | 27.51 | 29.42 | 1.91 | L10_BANK_t1 |
| L11 | NARR | 29.74 | 33.84 | 4.10 | narr-t1 |
| L12 | BANK | 34.16 | 35.86 | 1.70 | L12_BANK_t2 |
| L13 | NARR | 36.18 | 38.75 | 2.57 | narr-t2 |
| L14 | BANK | 39.57 | 42.05 | 2.48 | L14_BANK_t1 |
| L15 | NARR | 42.37 | 47.87 | 5.50 | narr-t2 |
| L16 | BANK | 48.19 | 51.16 | 2.97 | L16_BANK_t2 |
| L17 | MUM | 51.48 | 53.64 | 2.15 | L17_MUM_t2 |
| L18 | NARR | 53.96 | 56.13 | 2.17 | narr-t2 |
| L19 | BANK | 56.95 | 58.07 | 1.12 | L19_BANK_t2 |

## Check by ear (W4.3)

Whisper (large-v3) is not proof of pronunciation, and a good match is not either.

- **L01 "ยิ่งจะราด":** large-v3 and large-v3-turbo hear "ยิ่งจะลาด" (ร said as ล, same tone), on the take and on the assembled track. Judged intelligible; not regenerated. (The RV sample gave "ยิ้มจราษ".) Also "พอใกล้" heard "พอกล้าย". Fallback if the ear rejects it: `narr-t3` says "ราด" with a clear ร, but its "พอ" is heard as "เพราะ".
- **L03 (6.29-9.93 s):** "แบงค์อั้นได้ทั้ง" heard "แบงค์อ้านได้ถึง"; check "อั้น" and "ทั้ง".
- **L08 (21.56-25.09 s):** the end "ได้ฉี่เมื่อนั้น" is said fast, heard "ได้ฉี่มนั้น".
- **L11 (29.74-33.84 s):** the spliced take; check the voice join on both sides. "รูป" heard "รู".
- **L04 (10.25-13.45 s):** whisper then wail; "เข้าสิ" heard "เขาสิ".
- **L10 (27.51-29.42 s):** shouted "โว้ย" heard "เว้ย", with a long held end.
- **L18:** heard in full, "ฝักบัว" at 55.57 s.
- Casting, pace, and whether Puck, Fenrir and Gacrux are distinct enough from each other and from Kore.

## For Film (W5.1)

- Time from the table above. Anchor word onsets are in the measure file (+-0.2 s; match under 0.8 is less certain: L01 "ใกล้ถึง", "ราด", L03 "อั้น").
- Beats on the track: B01 0.03-13.45, B02 13.77-21.24, B03 21.56-29.42, B04 29.74-38.75, B05 39.57-51.16, B06 51.48-58.07, hold to 60.07. About 2.3 s longer than the script estimate.
- Planned silences: 38.75-39.57 s (before L14) and 56.13-56.95 s (before L19, shower).
