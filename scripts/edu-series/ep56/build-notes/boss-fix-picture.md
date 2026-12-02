# EDU-EP56-LONG — Boss fix pass: Boat picture fact-check (2026-11-30)

Input: [fact-check-picture.md](../long/fact-check-picture.md) `EDU-EP56-PICTURECHECK-R1` (M1, O1, O2, O4–O8, bracket note), [boss-a2.md](boss-a2.md), [boss-a7.md](boss-a7.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Not committed. Edited `src/painted/edu56/ui56.tsx`, `shots56.ts`, `set-section.ts`, [storyboard.md](../long/storyboard.md) "Gauge keys" and this note.

## Applied

| Item | Change |
| --- | --- |
| M1 + O1 | Keys `[14341, 8000], [14854, 8200], [15847, 10600], [16184, 10600], [16432, 10900]`; `[15851, 10800]` removed |
| O2 | Key `[5304, 500]` |
| O4 | Floor is an abyssal plain on both sides (no shelf, no 3 km slope); a slice well above 5.3 km draws open water only |
| O5 | Trench: `[660, 5.6] -> [880, 8.8] -> [930, deep]`, mirrored (`[1480, 8.8]`, `[1700, 5.6]`); flat floor x 930–1440 unchanged; Everest base fits it |
| O6 | Sun shafts end at 0.2 km, same slant (about 15 px in SET05-A) |
| O7 | No code: ticks are already 10 m for a window of 100 m or less. Block count is a shot matter, see below |
| O8 | New export `MIGRATION56` = `{view: {from: 0, to: 1.2}, dayKm: 0.5, nightKm: 0.1}` |
| Bracket | Draws only when `everest >= 1`; new optional `bracket` 0..1 draws it downward from the surface (omitted = whole) |

## For G batches

- **C03-S03-SH02 (G05, O8):** `paintSection(p, {view: MIGRATION56.view, night})` and `paintSecBand(p, km, {view: MIGRATION56.view})`; ease `km` from `nightKm` (high in the water) / `dayKm` (low). Do not use the sheet's SET05-A. The sheet's order stays: band starts low at night, rises f4, sinks back by day. "Low" is `dayKm` 0.5, high is `nightKm` 0.1 (y 506 and 213, computed). Nothing rises from the trench or abyss.
- **C02-S01-SH04 (G04, O7):** one block = `h = secPoint(0.01, {view})[1] - secPoint(0, {view})[1]`. Open choice (Film or coordinator): three blocks, dot at 30 m, `sliceView(0, 0.04)`, which drops the fourth block and cue `-d` at f167; or four blocks, dot at 40 m, `sliceView(0, 0.05)` (dot y 844), keeping the sheet and cues but exceeding the readout (19–26 m). Boat lists both as acceptable.
- **Everest shot:** ease `everest` to exactly 1 at the landing, then ease `bracket` 0 -> 1. Passing only `everest: 1` pops the whole bracket.
- **C02–C04 slices** no longer show seabed or a wall; a shot sheet that expects one needs a Film note.
- **Gauge:** read `gaugeAt` (`ui56.tsx`); snailfish range stays 8,000–8,200 m, xenophyophore 10,600 m, barreleye 500–537 m.
- O3, O9, O10, O11 were not in this pass.

## Verification

- Sheet `out/qa/edu56/fix-picture/sheet.png` (viewed; reading order: SET05-A, Everest landed, falling, bracket 0.5, bathyscaphe push 1.9, 0–13.5 km, 0–40 m three blocks, 0.5–2 km, 6–11 km, 4–6 km, migration night, migration day). Temporary entry `out/edu56/fix-picture/index.tsx` (cache).
- Gauge values `out/qa/edu56/fix-picture/keys_sheet.png` (viewed): hud and plate agree at f5304 500, f14554 8,083, f14854 8,200, f15847–16184 10,600, f16432 10,900; keys ascend in both arrays. `gaugeText`, `dialAngle` and the column (max 11,000) need no change.
- LF56-07 (`paintSection({everest: 1})`) keeps its bracket; its trench and floor shape changed with O4/O5. The look frame was not re-rendered through `render-looks.sh`; the "Everest landed" tile shows the same call.
- Not done: video render, Studio scrub. No figure posed (anatomy check, lead height, caption-zone: N/A).
