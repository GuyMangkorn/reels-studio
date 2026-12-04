# 01 Editor W4.2 narration (3 Dec 2026)

Target: branch `claude/praiwha-concept-nature-c250e0`, script R1.2, voices Kore 1.00 (narrator) and Leda 1.00 (wombat W1), uncommitted. Details: [narration-notes.md](../short/narration/narration-notes.md), [measure.json](../short/narration/measure.json).

- Done: 17 Gemini calls (one per line, 9 Kore, 8 Leda), trimmed, assembled: **71.89 s** (72.89 s with the 1.0 s hold), inside 55-80 s; projection 79.1 s was 6.2 s high. -15.9 LUFS, true peak -1.5 dBFS.
- Pitch: Kore consistent (208-246 Hz, 2.9 st). Leda has two low lines (L15 184 Hz, L03 195 Hz, -4.1 and -3.1 st); listen. Kore and Leda are only 0.9 st apart in median f0.
- Listen: L09, L15, L17, L11 (Whisper match under 0.9), L16 tail.
- Finding: per-line generation (17 calls) with parallel runs worked; the model's own comma pauses were already short, so trim only capped two 0.45 s gaps. No tooling gap found; ad hoc scripts live in `out/nat-ep02/` (not committed; a second use would justify a script under scripts/narration/).
- Open: W4.3 (user approves the voice) is not ticked; W5 not started. Film sheets should use the measured timings, not the script estimates.
