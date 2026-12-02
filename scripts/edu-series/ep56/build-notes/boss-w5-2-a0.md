# EDU-EP56-LONG — W5.2 Boss batch A0, base (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md) "Boss batches", "Shot map", "Gauge keys", "Projection"), `EDU-EP56-BRIEF-R2` ([film-brief.md](../long/film-brief.md) B56-01/02/03/05, set plans, light arc, spike results), Film's look module `src/painted/edu56/` (looks v6). Checkout: `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Not committed (brief).

## Done

| Item | Where | Status |
| --- | --- | --- |
| B56-01 landscape lens | `cast56.ts`: `lens56` (cx 420, unchanged), `CAPTION_BAND56` {x 240–1680, y 860–1010}, `FALL56` (kit `fall` width/height + Long band; kit default [860, 1248] is portrait), `SHAFTS56.fadeY` 820, `FLASH56` {fadeY 860, width 1920} | existing-integrated in EP56 (QA entry + composition) |
| B56-02 bubble | `bubble.ts`: `SET02` setups A, B, C, D, E, G, HD, HL, HH; marks `J_BACK`, `J_CUP`; `LAMP_REACH` (Z4/Z5 3 m, Z6 2.5 m); `bubbleOf`, `logDisc`, `paintCaustics` moved from look.tsx; `GLASS_X`, `CRIT_X` | integrated; only A/B/C/G are look-frame-measured |
| B56-03 tee | `cast56.ts`: `JO_TEE.lamp`, `TeeStage`, `teeOf(from, to, u)` for in-shot steps (L025, L057). WARDROBE entry `red-photo-tee` waits for kit intake W8.4 (KIT-P01) | integrated in EP56 |
| B56-05 zone grade | `column.ts`: `Z0` (boat, bubble on deck, `estimated`), `zoneAt(depth)`, `gradeTo`, `REEF` (LF56-02 colours), `drained(name, step)` (L031: orange, yellow, green in three steps) | code only; the 640 px read at L025/L031 is G04's check |
| Split | `sets56.ts` → `set-boat.ts` (+`SET01_C`), `set-slope.ts` (+`SET03_A`, `SLOPE_BUBBLE`), `set-floor.ts` (+`SET04_B`, `FLOOR_BUBBLE`), `set-section.ts`; `paintFish`/`paintCritter`/`paintLanternfish` → `creatures-c0203.ts` (`paintGlow` stays in `column.ts`) | look frames re-render equal (below) |
| Shot interface | `shots56.ts` (`SHOTS56` 133 rows: id, [start, end), setup, h/e, G batch; `TOTAL56` 18855; `Pic56`; `rangeOf`; `shotAt`; `GAUGE_KEYS56`; `depthAt`; clocks), `registry56.ts` (`SHOT_FNS56`), `stub56.ts`, `frame56.tsx` (`ShotFrame56`, one draw path for QA and the episode), `shots-index.tsx` (`EDU56S-<shot>`), [render-shots.sh](../long/render-shots.sh) | runtime checked (stills) |
| Stubs | `src/painted/edu56/shots/<SHOT>.tsx` × 133, each `export const shot = stubShot(id)`; a stub burns in `BLOCKOUT — not the final look`, shot ID, setup, build, owner | 133 |
| Composition | `EDU-EP56-LONG` in `src/videos/edu-ep56/index.ts` (long 1920×1080, 30 fps, 133 scenes = 133 shots, 18855 f, narration `EDU-EP56-LONG-narration-v1.wav`), overlay `edu56` (`chrome.tsx`, registered in `src/videos/overlays.ts`); `src/Root.tsx` untouched | registry test passes |
| Placeholders | `poses56.ts` (A1), `props-top.ts` (A2), `props-floor.ts` (A3), `creatures-c04.ts` (A5), `creatures-c0506.ts` (A6), `ui56.tsx` (A7): header + `export {}` so every parallel batch only edits its own file | — |

## File ownership after A0 (parallel-safety)

- **A0 only (frozen for A1–A7 and G):** `cast56.ts`, `bubble.ts`, `column.ts`, `shots56.ts`, `registry56.ts`, `stub56.ts`, `frame56.tsx`, `shots-index.tsx`, `src/videos/edu-ep56/*` (Editor's from W5.3), `look.tsx` / `look-index.ts` (Film's look frames, now importing the split files).
- A1 `poses56.ts` · A2 `set-boat.ts`, `set-section.ts`, `props-top.ts` · A3 `set-slope.ts`, `set-floor.ts`, `props-floor.ts` · A4 `creatures-c0203.ts` · A5 `creatures-c04.ts` · A6 `creatures-c0506.ts` · A7 `ui56.tsx`.
- G01–G14: only `src/painted/edu56/shots/<own shots>.tsx` (the G column of `SHOTS56`). Each G batch renders with its own version tag (`render-shots.sh g04-v1 ...`) so `out/` folders and logs never collide.
- `look.tsx` imports names from `set-*.ts` and `creatures-c0203.ts` (`paintBoatBack`, `paintBoatRail`, `paintBoatFore`, `SET01_C`, `paintSlope`, `paintSlopeFore`, `SET03_A`, `SLOPE_BUBBLE`, `paintFloor`, `paintBag`, `paintSilt`, `SET04_B`, `FLOOR_BUBBLE`, `paintSection`, `paintFish`, `paintCritter`, `paintLanternfish`). A2/A3/A4 keep these names and signatures (add, do not rename), or the look entry stops compiling.
- **Context map:** `src/painted/edu56` is one module for `scripts/context-map.py`, so new files inside it do not fail the test; the A0 line in [context-map-episodes.md](../../../../docs/context-map-episodes.md) already names every A1–A7 file. A1–A7/G batches should not edit the shared map in parallel; the coordinator adds one line per batch when merging.

## Decisions (value nearest the sheet, recorded)

- **SET02-D** = `lens56(1.4, 0.07, 1.52, -35)`, not the brief's (eye 0.42, yaw 35): yaw +35 looks away from the cup under the kit convention (yaw +90 looks along +x; cup off-frame at x −3370), and eye 0.42 predates VD56-15 (cup moved 0.35 m down with the band; at eye 0.42 the cup sits at y 1239, below frame). Computed: cup centre (885, 612), 161 px tall (brief estimate 195 px), Jo's standing face (550, 219). `estimated`; G02/G09 measure on the first plate. Film record needed.
- **SET02-A cup** renders at (1305, 500–548), 48 px (SP-A-Z1 log), not the storyboard Projection's "(1325, 346)" (pre-VD56-15 number). Same 48 px; clear of the caption band. Film to correct the Projection row.
- **Z0** water key for the bubble on deck (C01-S02-SH05 on) is new and unapproved: glass `#eef8fb` at 28, brass `#d4a44a`. A2 matches it to LF56-01's light.
- **Stub ending:** the composition uses `A_fade` with 0 s hold and 0 s fade (the 3.0 s hold is inside C06-S06-SH08). Editor decides at W5.3.

## Verification

- Look frames before vs after the split (`CAPTION=0 sh scripts/edu-series/ep56/long/render-looks.sh a0-before|a0-after`, all 10 IDs): `LOOK56` anchor logs identical line for line. Pixel diff LF56-01 123 px > 2 of 2,073,600 (max 10), LF56-04 592 px; a second render of the same code (`a0-after2`) differs from `a0-after` by 122 / 613 px (max 11 / 10). The split is inside run-to-run render noise. PSNR before/after 70.8–78.4 dB.
- `npx tsc --noEmit`: no errors outside `tests/` (the `tests/` errors are pre-existing). `npx eslint src/painted/edu56 src/videos/edu-ep56`: clean. Repo lint has 144 pre-existing problems; `src/videos/overlays.ts` `any` at the overlays map is pre-existing.
- `npm test` on Node 22.18 (`out/logs/test-a0-node22.log`): 533 pass, 1 fail before this note existed (context map dead link to this file). On the default Node 20.19 four more suites fail on `fs.globSync` (environment, not this change). `every episode registry validates and composition IDs are unique` passes with `EDU-EP56-LONG`.
- Stills: see "Evidence" below.

## Evidence

- Look frames after the split, all 10 (`SP-A-Z1`, `SP-A-Z4`, `SP-B-Z3`, `LF56-01`..`07`): `out/edu56/looks/a0-after/`, sheet `out/qa/edu56/a0/looks_a0-after_sheet.png` (viewed); baseline `out/edu56/looks/a0-before/`.
- `EDU-EP56-LONG` stills on one Chrome through `src/index.ts`, requested out of order (18854, 0, 9610, 38, 39, 13892, 2339, 18507, 4440, 18506, 6973, 12372, 1000, 16000) as a direct-seek check: every frame shows the shot the shot map puts there, including both sides of the cuts F38/F39 (C01-S01-SH01 → SH02) and F18506/F18507 (C06-S06-SH07 → SH08). Frames `out/qa/edu56/a0/EDU-EP56-LONG/EDU-EP56-LONG_F<frame>.png`, sheet `out/qa/edu56/a0/EDU-EP56-LONG_blockout_sheet.png` (viewed; all BLOCKOUT stubs with zone colour by depth, SET05 paper, ID, setup, build, owner).
- QA entry: `sh scripts/edu-series/ep56/long/render-shots.sh a0 "C01-S01-SH01:0,38" "C01-S02-SH05:0" "C03-S01-SH04:0" "C06-S06-SH08:347"` → `out/edu56/shots/a0/` (tag burned in: shot ID, EDU-EP56-LONG, TH time, F/f, BLOCKOUT).
- Not done: Studio cold load / scrub (not opened); no video render (stubs only; the draft cut is W5.3 after the G batches). Under Node 20, `render.mjs` imports `scripts/segments.mjs`, which needs `fs.globSync` (Node 22+): run renders with Node 22.

## Anatomy check

No figure was posed, moved or changed in A0. Jo and Tom appear only in Film's look frames, re-rendered from unchanged pose code to prove the split; Film's records stand ([W3.1](film-w3-1-looks.md), [fix r1](film-w3-1-looks-fix-r1.md)). No anatomy record line is claimed for this pass.

## Proposals (not applied: tooling is out of A0's scope)

- `scripts/episode-files.mjs` and `scripts/shot-packet.mjs` match `B01-SH01` IDs only. Proposal: accept `C\d\d-S\d\d-SH\d\d` (chapter-scene-shot) alongside, and map a G batch name to its shots through `SHOTS56`-style rows in the storyboard "Boss batches" table. Until then G briefs give shot file paths.
- Film: `long/shots/C04-S01-SH04.md` links `film-brief.md#cast`, which does not resolve from `shots/` (needs `../film-brief.md#cast`; `scripts/check-links.py`).
- Storyboard tally says 34 hard / 99 easy; the shot map rows give 35 hard / 98 easy. Film to reconcile.
