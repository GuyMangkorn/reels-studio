# EDU-EP49-SHORT RV Listen samples (W4.1, fast lane, 28 Nov 2026)

Status: **awaits the user's pace pick**. Not listened to by the agent.

- Script `EDU-EP49-SCRIPT-R1`, lines L01–L03, narrator only ([RV sample](script-notes.md#rv-voice-sample--10-s)).
- Text sent: `ทำไมคนหลงป่า ถึงเดินวนเป็นวงกลม, ไม่ใช่ผีบังตา, แต่ไม่มีแดด สมองเลยพาคุณวกกลับที่เดิม` (ellipses as commas, per the gemini-tts skill).
- Voice `Kore`, `gemini-3.8-flash-tts`, style `"warm, friendly, smiling storyteller, speaking at a natural, lively pace"` (`channels/edu/channel.md#voice`). One API call, one take.
- Pauses: inter-sentence silences in the raw take are already short (`0.25 s`, `0.21 s`, `0.11 s`), so no silence trimming was applied. `x1.00` is the 48 kHz mono normalized take (`8.53 s`); `x0.95` is `ffmpeg atempo=0.95` of `x1.00` (`8.98 s`).
- Syllables: 29 (`script-notes.md` hand count: L01 11 + L02 5 + L03 13). Speech time excludes tail silence (`0.31 s` at x1.00, `0.33 s` at x0.95).

| Pace | File length | Speech | Syllables/s (speech) | Syllables/s (total) | Loudness / peak |
| --- | --- | --- | --- | --- | --- |
| x0.95 | 8.98 s | 8.65 s | 3.35 | 3.23 | -15.85 LUFS / -2.41 dBFS |
| x1.00 | 8.53 s | 8.22 s | 3.53 | 3.40 | -16.00 LUFS / -2.40 dBFS |

Files:

- Workspace (`out/EDU-EP49-SHORT/rv/`):
  - `out/EDU-EP49-SHORT/rv/ep49-rv-kore-x0.95.wav`
  - `out/EDU-EP49-SHORT/rv/ep49-rv-kore-x1.00.wav`
  - `out/EDU-EP49-SHORT/rv/ep49-rv-kore-raw.wav` and `out/EDU-EP49-SHORT/rv/ep49-rv-kore-raw.json`
- Store (`$REELS_STORE/projects/edu/EDU/voice-samples/`):
  - `$REELS_STORE/projects/edu/EDU/voice-samples/ep49-rv-kore-x0.95.wav`
  - `$REELS_STORE/projects/edu/EDU/voice-samples/ep49-rv-kore-x1.00.wav`
  - `$REELS_STORE/projects/edu/EDU/voice-samples/ep49-rv-kore-raw.wav` and `$REELS_STORE/projects/edu/EDU/voice-samples/ep49-rv-kore-raw.json`

Note: Full narration (W4.2) is NOT generated yet; waiting for the user's RV pace pick (`0.95` or `1.00`).
