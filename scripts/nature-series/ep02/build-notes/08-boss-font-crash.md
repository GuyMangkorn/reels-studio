# 08 Boss: render-inputs helper crash (4 Dec 2026)

Cause 1: `src/scenes/Subtitles.tsx` line 6 called `loadFont(staticFile(...))` at import; node has no URL base, so `scripts/render-inputs.ts` died and `segments.mjs` bypassed scene cache and pin check. Fix: `if (typeof document !== 'undefined')` guard (the repo's own convention in `src/painted/*`). `cover-demos.tsx` and other loadFont calls were already guarded; no change.

Cause 2 (hidden behind 1): helper failed `Computed staticFile path` on `v.file`/`p.file`/`file` in `src/photo/kit/*` and `src/videos/nat-ep01/*` (NAT-EP01 looks and mouth-demo are reached by every project). Fix in `scripts/render-inputs.ts`: those arguments are allowed and every media file under `public/photo-kit` (10 files, 42 MB) is hashed, like `public/ref`.

Helper needs the Node 24 `globSync` (Node 20 fails in segments.mjs import); use v24.5.0.

Hashes (shared): NAT-EP02-SHORT and NAT-EP01-SHORT da7575583f5c82f2b244dce62a0391f0a73e502cf2eba01bf2283df1e49f77f7 (23 and 27 scenes); EDU-EP57-SHORT d74ab761d8b192bb1e18ec7653a5298c9251b8428136d4e0a6bda2b27650fcc9 (22 scenes). Before the fix there was no hash.
Evidence: tests/nat-ep02-hard, render-inputs, segments tests 52/52 pass (out/logs/font-tests.log); still NAT-EP02-SHORT g1802 shows Noto Sans Thai caption (out/NAT-EP02-SHORT/stills/1802-540.png).
Note: Subtitles.tsx source text changed, so the shared hash of any episode importing it changes once (scene cache keys repaint once).
