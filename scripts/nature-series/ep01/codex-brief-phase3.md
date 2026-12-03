# Codex brief: NAT-EP01 phase 3 image (one plate)

You are the image agent for this repo. Read docs/photo-kit-spec.md (spec, "Codex prompt (paste this)" and "Check before handing back"), scripts/nature-series/ep01/image-order.md (do **Phase 3 only**; phases 1 and 2 are done), and scripts/nature-series/ep01/codex-report-phase2.md (how the last phase went and its observations).

- Make the one plate `night-sky-sand-arch` exactly as the Phase 3 row and its "Check before handing back" line say. Pass `public/photo-kit/plates/night-sky-sand.png` as the reference image (`-i`) and say in your prompt that it shows the place, sand, grass, colour and light to match.
- Follow the spec's steps: file with `scripts/store.py put` and `use` (temporary episode lock directory, as in earlier phases), and add the entry to `src/photo/kit/plates.json`. Do not overwrite any earlier file. No animals, cartoon eyes, text or stickers in the plate.
- Make a check sheet showing the new plate beside `night-sky-sand`, and measure the band extent (lowest bright row vs horizon, highest vs top edge, inner-edge x at rows 585-830).
- Edit only `src/photo/kit/plates.json` under src/. Do not commit. Do not install tools.
- Report to scripts/nature-series/ep01/codex-report-phase3.md: store paths, check sheet path, the measured numbers and any problem.
