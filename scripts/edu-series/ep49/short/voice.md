# EDU-EP49-SHORT voice lock `EDU-EP49-VOICE-R1` (script `EDU-EP49-SCRIPT-R1`)

W4.2, 28 Nov 2026. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open).

- Voice: Kore (`gemini-3.8-flash-tts`), `"warm, friendly, smiling storyteller, speaking at a natural, lively pace"`, one read of 14 lines, **x1.00** (user RV pick, 28 Nov 2026; full R1 script kept, no trim).
- Characters:
  - `KONG` (L05, L09): `Puck` (Upbeat) — L05 style `"smug, overconfident, bragging casually"`; L09 style `"panicked, breathless, scared, looking around"`.
  - `FRIEND` (L16): `Charon` (Informative) — L16 style `"deadpan, unimpressed, tiredly teasing a friend"`.
- Track: `public/narration/EDU-EP49-SHORT-narration-v1.wav` and `out/EDU-EP49-SHORT/voice/EDU-EP49-SHORT-narration-v1.wav` (plus `ep49-voice-track-x1.00.wav`).
- Store (`$REELS_STORE/projects/edu/EDU-EP49/voice/`): `EDU-EP49-SHORT-narration-v1.wav`, `ep49-voice-track-x1.00.wav`, `narr-raw.wav`, `narr-raw.json`, `narr-text.txt`, `tts-lines.json`, `chars/L05_KONG_t1.wav` (+ `.json`), `chars/L09_KONG_t1.wav` (+ `.json`), `chars/L16_FRIEND_t1.wav` (+ `.json`).
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (anchors, pauses, transcript check).
- Total **55.76 s** (speech ends 53.76 s, hold 2.0 s). Target 55–60 s, limit 63.0 s: inside the target, no trim needed.
- Track `-16.2 LUFS`, LRA `2.8 LU`, true peak `-1.5 dBFS`.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.67 | 2.64 |
| L02 | NARR | 3.03 | 4.01 | 0.98 |
| L03 | NARR | 4.37 | 7.79 | 3.42 |
| L04 | NARR | 8.15 | 10.69 | 2.54 |
| L05 | KONG | 11.05 | 13.55 | 2.50 |
| L06 | NARR | 13.91 | 17.78 | 3.87 |
| L07 | NARR | 18.14 | 20.28 | 2.14 |
| L08 | NARR | 20.64 | 23.21 | 2.57 |
| L09 | KONG | 23.57 | 25.22 | 1.65 |
| L10 | NARR | 25.58 | 27.88 | 2.30 |
| L11 | NARR | 28.24 | 32.04 | 3.80 |
| L12 | NARR | 32.40 | 36.25 | 3.85 |
| L13 | NARR | 36.61 | 40.83 | 4.22 |
| L14 | NARR | 41.19 | 44.19 | 3.00 |
| L15 | NARR | 44.70 | 47.57 | 2.87 |
| L16 | FRIEND | 47.93 | 51.27 | 3.33 |
| L17 | NARR | 51.63 | 53.73 | 2.10 |

Gaps `0.30 s` between lines; `0.45 s` before L15 (silent beat for the car horn *beep-beep*). Inner pauses over `0.40 s` were shortened to `0.28 s` (narrator) and `0.36 s` (character lines L09, L16); list in [voice-measure.json](voice-measure.json).

## Check by ear (W4.3 watchlist)

- **KONG (L05, L09, Puck):** check smug brag in L05 ("เชื่อดิ… เซนส์เราตรงกว่าจีพีเอส") and panicked delivery + "เห้ย" onset in L09 (Whisper heard `เฮ้ยเฮ้ยเฮ้ยต้นเดิมอีกแล้วเหรอ`, ratio 0.79; energy envelope confirms "เห้ย" at 0.05–0.20 s).
- **FRIEND (L16, Charon):** check deadpan delivery and contrast with Kore/Puck (standalone clip transcribed as `กล้อง วนรอบลานจอรถมาสี่สิบนาทีแล้วน่ะ`; whole-track Whisper pass only caught the tail `สิบนาทีแล้วนะ`, ratio 0.52).
- **L02 ("ไม่ใช่ผีบังตา"):** Whisper ratio 0.75 (`ใช่ผีบางตาแ`); check "ผีบังตา" pronunciation.
- **L08 ("ก้องนึกว่าต้นแฝด..."):** Whisper heard `ล้องเหนื่อยว่าต้นแฝด` (ratio 0.85); check "ก้องนึกว่า".
- **L10 ("ก้องเริ่มหลอน… โดนผีบังตาแน่ ๆ"):** Whisper heard `ล้องเริ่มหลอนต้นผีบางตานั่นแน่` (ratio 0.76, active RMS `-15.2 dB`); check "โดนผีบังตาแน่ ๆ" and level.
- **L15 ("สุดท้ายเสียงแตรรถก็ดังหลังพุ่มไม้"):** active RMS `-15.3 dB` (quietest narrator line; check level and ride up in mix if needed).
- **Voice consistency:** check whether Kore holds one consistent voice from L01 through L17.

## API calls

4 Gemini TTS calls in total: 1 narrator read (`Kore`), 3 character takes (`L05_KONG_t1`, `L09_KONG_t1`, `L16_FRIEND_t1`).
