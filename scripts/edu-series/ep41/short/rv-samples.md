# EDU-EP41-SHORT RV Listen samples (W4.1, fast lane, 27 Nov 2026)

Status: **awaits the user's pace pick**. Not listened to by the agent; not checked by Whisper (the local Whisper venv fails on an `av` version error).

- Script `EDU-EP41-SCRIPT-R1`, lines L01-L02, narrator only ([RV voice sample](script-notes.md#rv-voice-sample--10-s)).
- Text sent: `ทำไมสเลอปี้เย็นอยู่ในปาก, แต่ไปจี๊ดที่หน้าผาก เปามีหนึ่งนาที ก่อนรถโรงเรียนมา, ขึ้นรถห้ามมีน้ำ` (ellipses as commas, per the gemini-tts skill).
- Voice Kore, `gemini-3.8-flash-tts`, style `warm, friendly, smiling storyteller, speaking at a natural, lively pace` (EP47 VOICE-R1). One read, one take; x0.95 is ffmpeg atempo of it.
- Syllables: 30 (script-notes hand count). Speech time excludes the 0.25 s tail silence and includes the pauses.

| Pace | File length | Speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 8.59 s | 8.33 s | 3.60 | -15.8 LUFS / -1.6 dBFS |
| x1.00 | 8.17 s | 7.92 s | 3.79 | -16.0 LUFS / -1.6 dBFS |

Files (store; copies in ignored `out/ep41-rv/`):

- `$REELS_STORE/projects/edu/EDU/voice-samples/ep41-rv-kore-x0.95.wav`
- `$REELS_STORE/projects/edu/EDU/voice-samples/ep41-rv-kore-x1.00.wav` (raw take, 48 kHz)

Length note (rough, one short sample): L01-L02 run 7.92 s at x1.00 against 7.5 s projected (+6 %). Scaled to the whole script (2.0 s end hold unchanged) this is about 61 s at x1.00 and 63.5 s at x0.95, against the 55-60 s target and 63.0 s limit. With trim T1 ([script notes](script-notes.md#trims), 0.7 s on the projection) x0.95 is about 63 s, at the limit. The full read decides.
