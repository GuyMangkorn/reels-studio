# EDU-EP56 fixlist R2-02: narrator voice (Editor, 2026-12-01)

- Result and evidence: [voice.md](../long/voice.md) R2 section, [voice-measure-r2.json](../long/voice-measure-r2.json). Chapter f0 spread 2.95 -> 1.06 st; 627.22 s.
- Checks: `voice-pitch.py lines` exit 0; build `--assemble-only` (take loops reported as EXTRA in `full-t4` have zero-length word times: ASR repeats, not audio); per-line transcript of the built track; large-v3 spot check of five lines. Logs `out/logs/ep56-r2-*.log`. No render, no `src/` edit, nothing listened.
- Finding: one continuous long take did not by itself hold pitch (chapter spread inside one take 1.9–3.5 st), so chapters are picked across takes and measured.
- Finding: a transcriber word time can sit at the far end of a long pause and glue the pause to the previous line; check each cut span for head and tail silence.
- Open: user ear check of the A/B sample and the track; then lock v2 (`store.py use`), point `src/videos/edu-ep56/index.ts` at it, retime shots, captions, sound cues and mix.
- Store note: `takes/*.timings.json` duplicates the `takes/*.json` sidecars (same content).
