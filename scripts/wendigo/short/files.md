# File history: scripts/wendigo/short

> Per-pass file lists for this episode, moved from [the episodes map](../../../docs/context-map-episodes.md) on 5 Dec 2026. New passes record their files in the build notes; this list is history and is not extended.

## Wendigo
- Scripts: [wendigo/](../delivery.md)
- Videos (composition IDs): [wendigo](../../../src/videos/wendigo/index.ts) `WDG-LOOKS` (eight look-frame scenes), `WDG-ERA-KEYS` (era key stills ERA-K1..K3), `WDG-PROOF` (the 20 timed shots at their frames; a library proof, not the episode), `WDG-EP01-SHORT` (the episode: [scenes and captions](../../../src/videos/wendigo/episode.ts), [SVG chrome](../../../src/videos/wendigo/chrome.tsx) registered by name in [overlays.ts](../../../src/videos/overlays.ts))
- Painted source: [wendigo/](../../../src/painted/wendigo/look.ts) look plates, [timed shot table and clocks](../../../src/painted/wendigo/timed.ts), [timed paint: night tent, tin, sleeper, boot print, lips, lantern prop](../../../src/painted/wendigo/props.ts), [man cast: parka override, faces, talk envelope](../../../src/painted/wendigo/cast.ts), [night walk and tent-wall sets](../../../src/painted/wendigo/night.ts), [North America land rings, Natural Earth 110m](../../../src/painted/wendigo/land.json) baked by [bake-land.py](../bake-land.py), sound build [build-audio.mjs](../build-audio.mjs) with [audio-lib.mjs](../audio-lib.mjs) and checks [verify-audio.mjs](../verify-audio.mjs), [edit plan](edit-plan.md), [shots/wendigo.tsx](../../../src/painted/shots/wendigo.tsx) (look and timed plates `WDG-<shot>`)
- Tests: [wendigo-man.test.ts](../../../tests/wendigo-man.test.ts), [wendigo-episode.test.ts](../../../tests/wendigo-episode.test.ts)
