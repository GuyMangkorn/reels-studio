# EDU-EP47-SHORT RV Listen samples (W4.1, fast lane, 26 Nov 2026)

Status: **awaits the user's pace pick**. Not listened to by the agent; not checked by Whisper (the local Whisper venv fails on an `av` version error).

- Script `EDU-EP47-SCRIPT-R1`, lines L01-L02, narrator only.
- Text sent: `มัมมี่, เคยเป็นยานะ คนยุโรปบดมัมมี่เป็นผง ชงไวน์กิน กันมาหลายร้อยปี` (ellipsis as a comma, per the gemini-tts skill).
- Voice Kore, `gemini-3.8-flash-tts`, style `warm, friendly, smiling storyteller, speaking at a natural, lively pace` (EP46 VOICE-R2). One API call, one take; x0.95 is ffmpeg atempo of it.
- Syllables: 22 (script-notes hand count, L01 6 + L02 16). Speech time excludes the 0.36 s tail silence.

| Pace | File length | Speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 7.05 s | 6.68 s | 3.29 | -15.4 LUFS / -1.8 dBFS |
| x1.00 | 6.71 s | 6.35 s | 3.46 | -15.6 LUFS / -1.8 dBFS |

Files (store; copies in ignored `out/ep47-rv/`):

- `$REELS_STORE/projects/edu/EDU/voice-samples/ep47-rv-kore-x0.95.wav`
- `$REELS_STORE/projects/edu/EDU/voice-samples/ep47-rv-kore-x1.00.wav` (raw take, 48 kHz)

Length note (rough, one short sample): L01-L02 run 6.35 s against 5.94 s projected (+7 %). Scaled to the whole script this is about 61 s at x1.00 and 64 s at x0.95, against the 55-60 s target and 63.0 s limit. Trim T1 in [script-notes.md](script-notes.md#trims) is available; the full read decides.
