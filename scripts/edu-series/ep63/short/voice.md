# EDU-EP63-SHORT voice lock `EDU-EP63-VOICE-R1` (script `EDU-EP63-SCRIPT-R1`)

Editor, 2026-12-05. Timing status: **audio-measured**. **Not listened to by the agent**; not user-approved (W4.3 is the user round).

- Setup: [EDU-EP57-VOICE-R1](../../ep57/delivery.md) Kore narrator, `gemini-3.8-flash-tts`, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (one pace word); pattern [EDU-EP62-VOICE-R3](../../ep62/short/voice.md). **x1.00** (RV pick, user, 2026-12-05): no atempo, no script trim.
- Narrator Kore: eleven lines (L01 L03 L06 L07 L09 L10 L11 L12 L13 L15 L17) in **one call**, one take `narr-t1`, no splice, no retake. Ellipses sent as commas (L15 "อาทิตย์ต่อมา" sent with no trailing comma).
- Characters, one Gemini call per line, one take each, per-line style from the script's TTS notes (cast from the EP57/EP62 locks' mapping: Puck was EP57's MC and EP62's AUTO, Gacrux was EP57's Yai):
  - **PONG** Puck (L02 L04 L08 L16): "a loud, sure-of-himself young Thai man in his late twenties, show-off, chest out, warm underneath", plus a per-line emotion (yelp then indignant; boasting, punching the last words; groan then sure again; triumphant). Gemini has no designed young-male voice beyond the prebuilt set; Puck is the youngest male prebuilt voice already used in this channel.
  - **JAE** Gacrux (L05 L14): "an unbothered, kind Thai-Chinese aunty of sixty, warm and unhurried, half on the phone, calm and low", L05 "drawing out the first word, kind on the last word", L14 "walking and not stopping, soothing".
  - Casting is the Editor's first choice, not heard by the user.
- Track: `public/narration/EDU-EP63-SHORT-narration-v1.wav` (48 kHz mono; voice only). Not yet in an `assets.lock.json` (no video package; Boss/Editor add it at W5).
- Store `projects/edu/EDU/voice/ep63/`: **`EDU-EP63-SHORT-narration-v1.wav`**, `track-x1.00.wav`, `narr-t1.wav/.json/narr-text.txt`, `chars/` (six wavs with sidecars), `voice-gen.py`, `voice-lock-build.py`, `voice-measure.json`. Local copies in ignored `out/ep63/voice/`.
- Build: [voice-lock-build.py](short/voice-lock-build.py); generation [voice-gen.py](short/voice-gen.py); measure [voice-measure.json](short/voice-measure.json).
- Gemini requests: 7 (1 narrator + 6 character lines), no retries, none failed.

## Length

- Total **54.52 s** (1636 frames at 30 fps; speech ends 54.49 s, no hold: the track ends on "อยู่ดี"). Limit 63.0 s: passes (8.5 s spare); target about 50-60 s: inside. The script's R1 projection (62.5 s) was about 8 s high: the narrator reads faster than the 3.51 syllables/s assumed.
- Rates at x1.00 over line spans (inner pauses included): narrator **4.08 syllables/s**, characters **2.88** (all characters together, from the script's 56 character syllables; slower than the narrator, and slower than EP62's characters at 3.31, so L04 (4.68 s) and L14 (4.04 s) are the long lines).
- Speaking time: characters 19.46 s = **39.4 %** (56 of 178 syllables = 31.5 %), narrator 29.88 s. First character line (L02) at **3.73 s** (ER16 before 4 s: passes, 0.27 s spare).
- Track -16.1 LUFS integrated, LRA 1.8 LU, true peak -1.6 dBFS. Character lines gain-matched to the narrator's active level (within +-1 dB except L08 +2.3 dB; list in the measure file).
- Gaps 0.26 s, no planned silence. Inner pauses over 0.30 s cut to 0.22 s (narrator) and over 0.40 s to 0.30 s (characters); 11 lines trimmed, list in the measure file. The narrator take has no real beat between "ซึ่ง" and "ก็" in L17 (see below).

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take | Whisper match |
| --- | --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 3.41 | 3.38 | narr-t1 | 1.00 |
| L02 | PONG | 3.73 | 5.54 | 1.81 | L02_Puck_t1 | 1.00 |
| L03 | NARR | 5.86 | 8.81 | 2.95 | narr-t1 | 0.90 |
| L04 | PONG | 9.13 | 13.81 | 4.68 | L04_Puck_t1 | 1.00 |
| L05 | JAE | 14.13 | 16.86 | 2.73 | L05_Gacrux_t1 | 1.00 |
| L06 | NARR | 17.18 | 19.97 | 2.79 | narr-t1 | 0.89 |
| L07 | NARR | 20.29 | 22.61 | 2.32 | narr-t1 | 0.96 |
| L08 | PONG | 22.93 | 25.19 | 2.26 | L08_Puck_t1 | 0.70 |
| L09 | NARR | 25.51 | 28.20 | 2.69 | narr-t1 | 0.95 |
| L10 | NARR | 28.52 | 32.13 | 3.61 | narr-t1 | 0.96 |
| L11 | NARR | 32.45 | 35.43 | 2.98 | narr-t1 | 1.00 |
| L12 | NARR | 35.75 | 39.47 | 3.72 | narr-t1 | 1.00 |
| L13 | NARR | 39.79 | 42.56 | 2.77 | narr-t1 | 0.87 |
| L14 | JAE | 42.88 | 46.92 | 4.04 | L14_Gacrux_t1 | 0.96 |
| L15 | NARR | 47.24 | 48.11 | 0.87 | narr-t1 | 1.00 |
| L16 | PONG | 48.43 | 52.37 | 3.94 | L16_Puck_t1 | 0.99 |
| L17 | NARR | 52.69 | 54.49 | 1.80 | narr-t1 | 0.75 |

Beats on the track: B01 0.03-5.54, B02 5.86-16.86, B03 17.18-25.19, B04 25.51-42.56, B05 42.88-54.49 (cut). Anchor word onsets are in the measure file (+-0.2 s; match under 0.6 is a guess: L06 "ชักโครก" 0.43, L08 "กรดแลคติก" 0.56).

## Pitch consistency (narrator; memory long-narrator-one-voice, pyworld harvest on the final track)

- One call, one take, so no drift expected. Median F0 of the first five narrator lines (L01 L03 L06 L07 L09) against the last four (L12 L13 L15 L17): **-0.3 semitone**.
- Per-line medians (Hz): L01 247, L03 169, L06 173, L07 156, L09 166, L10 176, L11 176, L12 164, L13 170, L15 168, L17 150; overall median 169. **L01 (247 Hz) is the outlier** (the opening line, about +6 semitones; possibly a harvest octave error or a high opening lift): check by ear that it is the same speaker. The other ten lines sit within 150-176 Hz.
- Characters: PONG median 234 Hz (L02 268, L04 240, L08 179, L16 228), JAE median 142 Hz (L05 142, L14 141). Jae Muay is **lower than the female narrator** (169 Hz): Gacrux is a low, dry voice; it reads as old, but check it does not sound like a man or like the narrator. Pong at 234 Hz is a high male voice; L08 (179 Hz) is the lowest.

## Whisper word check (faster-whisper large-v3, per line on the final track; not proof of pronunciation)

- Order and content come back for all 17 lines (matches 0.70-1.00; L01 L02 L04 L05 L11 L12 L15 exact). Spelling variants only: L03 "เจมส์" for "เจ๊" and "ขั้ง" for "ข้าง", L06 "จะโคก" for "ชักโครก" (0.43 at the anchor), L07 "มันได" for "บันได" (the same b-to-m reading Whisper gave on EP62), L09 "โกรธแลคติก", L10 "เส้นใหญ่", L13 "2-3" for "สองสาม", L14 "ล่ะ" for "แหละ", L16 "กด" for "กรด".
- **L08 (0.70):** Pong's "โอ๊ย, กรดแลคติกตีกลับ!" came back "โอ้ยโกรธเล็กติดตีกลับ": "กรดแลคติก" may be slurred or said fast in his groan. This is the callback to L04, so check by ear first.
- **L17 (0.75):** "ซึ่งก็ยังไม่ใช่โกรธ Lactic อยู่ดี": Whisper heard "กรดแลคติก" as "โกรธ Lactic" (the same slip as L09 and L16, so probably its spelling); check by ear.
- **L17 beat:** the script wants a beat after "ซึ่ง" (the ellipsis). Sent as a comma, the take runs "ซึ่ง ก็ยัง..." straight through; I did not add silence. Say if the user wants the beat, then it is a cut-and-insert in the build (about 0.3 s, adds length).

## Check by ear (W4.3)

- Narrator: "บันได" (L07), "ชักโครก" (L01, L06), "กรดแลคติก" (L09 L17), L01's opening pitch, L12-L13 flow, the L15-L17 transition.
- Casting: Puck as Pong (young, loud, show-off) and Gacrux as Jae Muay (sixty, kind aunty), against Kore.
- Ellipsis lines: sent as commas, so none is read as a longer trailing pause: L01 "คืบ, แต่", L09 "หรอก, มัน", L11, L12, L13, L14 "ลูก, รอบหน้า" (0.52 s pause trimmed to 0.30 s), L17.
- Pace: x1.00 is the RV pick; the full read is 54.5 s with 8.5 s of spare room.

## For Film (W5.1)

- Time from the table above. Beat spans and anchor onsets are in the measure file. No planned silence and no ending hold: cut on "อยู่ดี" at 54.49 s (frame 1635). `เรื่องสมมุติ` label from L02 (3.73 s).
- The track is about 8 s shorter than the script's projected 62.5 s; every beat timing in the script's beat table is superseded by this table.
