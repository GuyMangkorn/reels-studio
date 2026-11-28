# EDU-EP48-SHORT RV Listen samples (W4.1, fast lane, 27 Nov 2026)

Status: **awaits the user's pace pick**. Not listened to by the agent.

- Script `EDU-EP48-SCRIPT-R1`, lines L01-L03, narrator only ([RV sample](script-notes.md#rv-voice-sample--10-s)).
- Text sent: `ทำไมฝาปากกามีรู, รูของหมึกน่ะ อยู่ที่ด้าม ส่วนรูที่ฝา มีไว้ให้คุณหายใจ, เผื่อวันที่สำลักมันเข้าไป` (ellipses as commas, per the gemini-tts skill).
- Voice Kore, `gemini-3.8-flash-tts`, style `warm, friendly, smiling storyteller, speaking at a natural, lively pace` (the style of EP47 VOICE-R1, the latest locked read). One API call, one take.
- Pauses shortened as in the EP47 assembly (memory narration-trim-pauses): line gaps L01-L02 0.56 to 0.26 s and L02-L03 0.34 to 0.26 s; the pause before "เผื่อ" 0.33 to 0.22 s. The untrimmed take is 9.04 s. x0.95 is ffmpeg atempo of the trimmed x1.00.
- Syllables: 32 (script-notes hand count, L01 7 + L02 7 + L03 18). Speech time excludes the 0.22-0.23 s tail silence.

| Pace | File length | Speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 8.98 s | 8.75 s | 3.66 | -15.8 LUFS / -1.5 dBFS |
| x1.00 | 8.54 s | 8.32 s | 3.85 | -16.0 LUFS / -1.5 dBFS |

Files (store; copies in ignored `out/ep48-rv/`):

- `$REELS_STORE/projects/edu/EDU/voice-samples/ep48-rv-kore-x0.95.wav`
- `$REELS_STORE/projects/edu/EDU/voice-samples/ep48-rv-kore-x1.00.wav` (trimmed)
- `$REELS_STORE/projects/edu/EDU/voice-samples/ep48-rv-kore-raw.wav` and `.json` (untrimmed take and TTS settings)

Check: faster-whisper large-v3 on both paces returns L01-L03 in order, but without "น่ะ" in L02 ("รูของหมึกอยู่ที่ด้าม"). Whisper often drops particles; whether the take says it is open until someone listens.

Length note: the sample rates match the projection basis (3.874 at x1.00, 3.680 at x0.95), so [delivery.md](../delivery.md#length-projection-w14) stands: about 58.1 s at x1.00; 61.0 s at x0.95, or 59.1 s with trim T1. One short sample; the full read decides.
