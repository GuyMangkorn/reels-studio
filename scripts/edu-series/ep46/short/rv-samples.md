# EDU-EP46-SHORT RV Listen samples (W4.1, fast lane, 25 Nov 2026)

- Script `EDU-EP46-SCRIPT-R1.1`, lines L01-L02 (L03 would run past 10 s; a 12.1 s first try was discarded).
- Text: `แมวเกาะไม้กลางทะเล, รอบที่สามแล้ว มีเรื่องเล่าว่า มันอยากได้แค่ที่นอนอุ่น ๆ, แต่นอนเรือลำไหน ลำนั้นจม` (ellipses as commas per gemini-tts skill)
- Voice Kore, `gemini-3.8-flash-tts`, style `warm, friendly, smiling storyteller, speaking at a natural, lively pace` (channel default; no "speaking rapidly", per memory narrator-audition-paces). One API call, one take; both paces are ffmpeg atempo of it.
- Files (ignored `out/ep46-rv/`; store `projects/edu/EDU-EP46/samples/rv/`):
  - `ep46-rv-kore-x0.95.wav` 9.54 s
  - `ep46-rv-kore-x1.00.wav` 9.07 s (raw take, 48 kHz, -16 LUFS)
  - `ep46-rv-kore-raw.wav` same as x1.00
- Measured: 30 syllables in 8.86 s of speech (no leading silence) = 3.39 syl/s at x1.00, 3.22 syl/s at x0.95.
- Projection (rough): the script projects 59.0 s at "speaking rapidly" x0.95 (about 4.85 syl/s if EP16's 5.1 at 1.00 holds); at this slower style the same text is about 1.4-1.5x longer, roughly 80 s at x1.00 and 85 s at x0.95, over the 55-60 s target. A cut or the "rapidly" style is a user/Preaw decision; not decided here.
