# EDU38-CV1 — cover-only one-shot sheet (Boss dependency, not painted)

Cover role, 2026-11-23, for `EDU-EP38-SHORT-PIC-COVERS` P5 (replaces the plate frame P5-rat-in-the-fields, which scored below 7 and is the dullest on the shelf). Rules: CV03, CV04, CV06, CV07. Painted 2D with the [painted-2d skill](../../../../.claude/skills/painted-2d/SKILL.md), paint in `src/painted/edu38/cover-shots.tsx`, inventory `src/painted/shots/edu38-covers.tsx`, appended to `src/painted/registry.ts`. Plate ID `EDU38-CV1`. Not imported by the episode.

- **Idea:** scale shock plus the odd thing. The tailless rat huge in the foreground, looking at the viewer; the inspector small behind it, proud, a bundle of tails in his raised hand.
- **Casting (story first, from the film):** `INSPECTOR` look from B01-SH03 (white suit, helmet, mustache, tails bundle in right hand), front view. Rat: the tailless rat of B04-SH01, rear end toward the lens turned over its shoulder so the clean blunt tail stump reads (cartoon silhouette, no gore). Ground: the B01 stage floor and spotlight, or the B04 country path; pick the one that keeps the highest contrast.
- **Framing (pushed for the click):** low camera at rat height, rat fills about 55% of frame width, its tail-less rear and turned head inside y 600-1060 and x < 960; inspector about 35% of the rat's height at y 700-1000, bundle of tails above his head. Rim light on the rat, warm key on the inspector.
- **Calm band:** lower ground y 1150-1500 for the headline, dark edge grade allowed.
- **Never shown (CV04):** the farm, the desk full of tails, the sewer homes, any text.
- **Truth check:** inspector holding tails and living tailless rats are both in the film (L06-L08, L10-L11); the rat-and-inspector pairing is the pushed framing, not a new event.
- **Done when:** a `scripts/qa-sheet.sh` sheet viewed at 270 and 120 px shows the rat tail stump readable at 120 px.
