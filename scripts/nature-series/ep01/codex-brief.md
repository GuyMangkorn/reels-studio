# Codex brief: NAT-EP01 phase 1 images

You are the image agent for this repo. Read docs/photo-kit-spec.md (spec, including "Codex prompt (paste this)" and "Check before handing back"), scripts/nature-series/ep01/image-order.md (the order: do **Phase 1 only**), and scripts/photo-kit-pilot/codex-report.md (how the pilot did it).

- Follow the spec's 7-step prompt exactly: real transparent backgrounds for subjects and props (stop and report if you cannot), one sheet per ID, split into one PNG per view, file with `scripts/store.py put` and `use` (the pilot used a temporary episode lock directory; do the same), update `src/photo/kit/animals.json` and `src/photo/kit/plates.json` with measured eyes, mouth, ground_y and labels (`source.order` = scripts/nature-series/ep01/image-order.md), make the check sheets in `out/photo-kit-check/<id>.png`.
- Plates: 1440×2560 (`night-sky-sand` 1440×3200), photoreal, no animals, no text, calm top 20%, centre low-detail.
- Prop models (`ostrich-eyeball-model`, `ostrich-brain-model`): one sheet on transparent background, same light and finish; museum-model look, no blood or wet tissue; the bird brain is smooth (no folds). The two models are NOT drawn to scale (Remotion scales them).
- Do not draw cartoon eyes, text, stickers or motion. Edit only `src/photo/kit/animals.json` and `plates.json` under src/. Do not commit. Do not install tools.
- Report to scripts/nature-series/ep01/codex-report.md: per ID its store paths, check sheet path and any problem (feathers/lashes edge quality on the ostrich, small black beetle readability, shark eye visibility).
