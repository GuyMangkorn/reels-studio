# EDU-EP51-SHORT voice lock `EDU-EP51-VOICE-R2` (script `EDU-EP51-SCRIPT-R3`)

W4.2, 2026-11-28 (Editor). Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open). No timeline, no video render. Replaces `EDU-EP51-VOICE-R1` (script R2, 59.50 s).

- Total **57.82 s**, speech ends 55.81 s, end hold 2.0 s. Target 55–60 s, limit 63.0 s: inside. **No trim applied** (T1–T3 and A-L12 unused); script wording unchanged.
- Narrator: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace". One call holds all 9 narrator lines; L01–L11 and L14 come from take `narr`, **L13 from `narr-t3` and L16 from `narr-t4`** (same voice, style and text; chosen because the transcript check hears "ไต…โน่น" and "น่ะ"). All 9 lines were re-read, including the unchanged L01, L05, L14 and L16, so the narrator comes from one session. TTS text: ellipses as commas, "แปลบ" sent as "แปล๊บ" (captions keep "แปลบ").
- Jay **Puck**: L04, L09, L15 reused from R1; L02A, L05A, L07, L10 new. Owner **Algenib** L12, new, band-limited 300–3800 Hz. Styles in each take's `.json`.
- Pace **x0.95** (user): atempo on the whole assembled track. Line gaps 0.27 s; **before L04 0.6 s (ball hit: L02A ends 9.77, L04 starts 10.43)**. Inner pauses over 0.30 s cut to 0.22 s (narrator), over 0.40 s to 0.36 s (characters); list in the measure file. Character gain (dB): {'L02A': 0.9, 'L04': 0.7, 'L05A': 0.2, 'L07': 0.6, 'L09': 3.2, 'L10': -0.4, 'L12': 3.8, 'L15': 0.8}.
- Rates at x0.95: narrator 3.93 syllables/s, characters 2.45.
- Track -16.2 LUFS, true peak -1.5 dBFS (48 kHz mono): `public/narration/EDU-EP51-SHORT-narration-v1.wav` (same file name, now R2; to be committed; `store.py use` lock due at W5).
- Listen copy: store `projects/edu/EDU/voice/ep51/ep51-voice-track-x0.95-VOICE-R2.wav` (x1.00 assembly, narrator takes, character takes and `gen.py` beside it).
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check).

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 3.57 | 3.54 | narrator `narr` |
| L02 | NARR | 3.91 | 6.01 | 2.10 | narrator `narr` |
| L02A | JAY | 6.35 | 9.77 | 3.42 | `L02A_JAY_t3` |
| L04 | JAY | 10.43 | 14.49 | 4.06 | `L04_JAY_t3` (R1) |
| L05 | NARR | 14.83 | 17.91 | 3.08 | narrator `narr` |
| L05A | JAY | 18.25 | 21.24 | 2.99 | `L05A_JAY_t1` |
| L06 | NARR | 21.58 | 25.46 | 3.88 | narrator `narr` |
| L07 | JAY | 25.80 | 27.67 | 1.87 | `L07_JAY_t1` |
| L08 | NARR | 28.01 | 31.35 | 3.34 | narrator `narr` |
| L09 | JAY | 31.69 | 33.75 | 2.06 | `L09_JAY_t1` (R1) |
| L10 | JAY | 34.08 | 37.57 | 3.49 | `L10_JAY_t2` |
| L11 | NARR | 37.90 | 40.20 | 2.30 | narrator `narr` |
| L12 | OWNER | 40.54 | 42.97 | 2.43 | `L12_OWNER_t3` |
| L13 | NARR | 43.31 | 46.28 | 2.97 | narrator `narr-t3` |
| L14 | NARR | 46.61 | 50.06 | 3.45 | narrator `narr` |
| L15 | JAY | 50.39 | 52.91 | 2.52 | `L15_JAY_t4` (R1) |
| L16 | NARR | 53.25 | 55.81 | 2.56 | narrator `narr-t4` |

## Check by ear (W4.3)

Whisper large-v3 is not proof of pronunciation. Most important first:

1. L12 (40.5 s, OWNER): "โอ๊ย… ทำไมจุกท้อง". Heard "เออ ทำไมจุกทอง"; "โอ๊ย" and "ท้อง" doubtful. Other takes lost "จุก". Spares t1, t2, t4.
2. L13 (about 45.6 s, wow fact): "ไตโน่น" heard "ใต้โน่น" (vowel length/tone of "ไต").
3. L02 (3.9 s) and L05 (17 s): "เจย์" heard "เจ" / "เจ๊" in every narrator take; L05 "ทั้งชาม" heard "ทั้งฉาม".
4. L02A (6.4–9.8 s): the TTS "ซู้ด" is a hissing slurp noise, then a sigh heard as "อ่า", then "ชีวิตดี" at about 8.2 s. Judge whether it reads as a slurp; Ton's slurp SFX may cover or replace it.
5. L05A (18.3 s): "เป้าผม" heard "ป้าเอาผม" on the track (the raw clip was heard correctly).

Also:

- L01 (narrator) is pitched higher (median about 217 Hz) than the other narrator lines (158–187 Hz): listen for a change of tone after the hook. "เสียวแปลบ" heard "เสี่ยวแปลบ"; Whisper cannot judge the played-up "แปล๊บ".
- L13 and L16 are splices from other takes: listen for a change of speaker.
- L04 (R1 take): heard "อุ๊ย… เอ้ย" for "อู๊ย… เฮ้ย", as in R1.

## API calls

20 Gemini TTS calls for R2: narrator x4, L02A x4, L05A x2, L07 x2, L10 x2, L12 x4, plus none for L04, L09, L15 (R1 takes).
