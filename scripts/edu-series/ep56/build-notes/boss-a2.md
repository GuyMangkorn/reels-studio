# EDU-EP56-LONG — W5.2 Boss batch A2: boat, section, upper props (2026-11-30)

Input: `EDU-EP56-BOARD-R2`, `EDU-EP56-BRIEF-R2` ("Set plans" SET01 / SET05, "Technical handoff" sizes, B56-07), [A0 note](boss-w5-2-a0.md). Checkout: `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Not committed. Edited only `src/painted/edu56/set-boat.ts`, `set-section.ts`, `props-top.ts` and this note. Status: `existing-integrated` for the two names `look.tsx` imports; every new export is `exists-unintegrated` until a G shot uses it.

## API for the G batches

All painters take `(p, …, S?)`; world ones take a `YCam`. `S` is the seed base: pass a different one when the same prop is drawn twice.

**SET01 (`set-boat.ts`)**
- Cameras `SET01.A | B | C | D | H` (`SET01_C` unchanged). Marks `JO_RAIL`, `TOM_RAIL`, `BUBBLE_DECK` (pass as `o` to `bubbleOf('Z0', {o})`; a figure inside stands at y 0.35), `DECK_EYELET`, `DECK_CUP`, `HAND_D`. Colours `BOAT`, `SEA56`.
- `paintBoatBack(p, c)`, `paintBoatRail(p, c)`, `paintBoatFore(p)` (unchanged).
- `paintBoatSeaward(p, c)`, `paintBoatHigh(p, c)`, `paintBoatRailHigh(p, c)`, `paintBoatSplash(p, atPx, radiusPx, u)`.

| Setup | Draw order |
| --- | --- |
| A | `paintBoatBack` → bubble back, figures, bubble front → `paintCupAt(p, c, DECK_CUP, {from: DECK_EYELET})` → `paintBoatRail` → `paintBoatFore` |
| B | `paintBoatSeaward` → `paintBoatRail` → figures and bubble (the camera is inboard: the rail is behind them) |
| C | as LF56-01 |
| D | `paintBoatBack` → hand (Hands3D) with `paintPhone` at `HAND_D` or `paintCupBody` in screen px |
| H | `paintBoatHigh` → Tom → `paintBoatRailHigh` → bubble → `paintBoatSplash` |

**SET05 (`set-section.ts`)**
- `paintSection(p, {view?, push?, pivot?, everest?, night?})`; `SEC_A`, `sliceView(fromKm, toKm)`, `mixView(a, b, u)` (the push from A into a slice; ease `u` yourself), `DEEP_KM`.
- `secPoint(km, {view, push, pivot}, x?)` places every prop; pass the same options as `paintSection`.
- `paintSecDot(p, at, {lamp?, r?, squash?})`, `paintSecPing(p, at, u, r?)`, `paintDashed(p, pts, u, {color?, weight?, dash?})`, `paintSecBand(p, km, opts, n?)`, `secWater(km)`.

**Props (`props-top.ts`)**
- Phone: `PHONE56`, `paintPhone(p, c, {at, yaw?, pitch?, roll?, screen?: 'off'|'selfie'|'on'|'nosignal', scale?, glow?, tint?})` (degrees; rest = portrait, screen toward +z; yaw 180 faces a SET01 inboard camera; `pitch` near 90 lies it flat) returns `{centre, px, corners}`; `paintPhoneIcon(p, at, h, rad?, screen?)`; `paintSparkle(p, at, r, u, n?)`.
- Cup: `CUP56`, `paintCupBody(p, rimPx, footPx, {tint?, mark?})`, `paintCupAt(p, c, at, {from?, scale?, tint?, mark?})`, `paintCupWord(p, paintCup(p, c, o, scale)!, tint?)` over the underwater cup, `paintThaiSuSu(p, centre, widthPx, rad?)`. `สู้ ๆ` is Noto Sans Thai outlines.
- Cup states: full `scale 1`; shrink = tween `scale` 1 → 0.5 in `paintCup` / `paintCupAt`; tiny 0.5. Draw the word at every state so it shrinks with the cup.
- Diagram: `paintSkyBlock(p, footPx, w, h, squash?)`, `paintLips(p, at, w, lipsColour(depthM))`, `paintCameraIcon(p, at, w, flash?)`, `paintSunMoon(p, at, r, night)`, `paintFishIcon(p, at, w, col?, dir?)`, `paintHydrophone(p, fromPx, headPx, h?)`, `paintSoundIcon(p, at, r, 'whale'|'ship'|'quake'|'typhoon')`, `paintBathyscaphe(p, sphereFootPx, w)`.

## Decisions (value nearest the sheet)

- **SET01-H** = `lens56(-0.6, 3.8, -1.6, 180, 1000, -62, 500)`: the brief's position, but not its f 1300 / pitch -60, which put the splash at y 1054 (board: hero subject stays above y 860). Computed now: Tom's head (443, 133), splash about y 780. The sinking bubble's lower half still crosses the band. `estimated`; Film record needed.
- **Boat marks** on the camera side: the deck eyelet is the bubble's outboard, Tom-side one (offset +0.81, -0.35, -0.81), because A looks from outboard. The deck cup hangs 0.19 m below it (string looped once) so its foot sits about y 860 in A.
- **Phone case** colour (teal with a gold star) is a design choice; no source gives one. `ไม่มีสัญญาณ` is not painted: `nosignal` draws crossed bars only, words belong to the A7 overlay.
- **Z0 bubble grade** (A0's `eef8fb` / `d4a44a`): viewed on SET01-A and B against the LF56-01 light; glass and brass read. No change to `column.ts`.

## Verification (stills; Studio and video render not done)

- Look frames `CAPTION=0 sh scripts/edu-series/ep56/long/render-looks.sh a2`: all 10 render; PSNR against `a0-after` 67.9–78.2 dB (LF56-01 77.1, LF56-07 78.2, the two that use these modules): render noise.
- Plates: `out/qa/edu56/a2/a2-evidence_sheet.png` (viewed; magenta = caption band and gauge box; the magenta posts on SET01 are 1.72 / 1.74 m height markers, not art). Frames `out/qa/edu56/a2/final/`. Temporary entry `out/edu56/a2-qa/index.tsx` (`sh out/edu56/a2-qa/run.sh <ver> [IDs]`), cache only.
- Computed px (ycam, not measured from pixels): SET01-A Jo at the rail 630 px at x 1253, inside the bubble 532 px at x 1208, Tom 580 px at x 727, bubble radius 371; SET01-B Jo 500 px at x 539, inside the bubble 584 px at x 431, Tom 586 px at x 950.
- `npx tsc --noEmit`: nothing under `src/`. `npx eslint src/painted/edu56`: clean.
- Anatomy check: no figure posed, moved or changed. Lead height N/A; `scripts/caption-zone.py` not run (portrait-calibrated).

## For G batches and open items

- **SET05 bottom and captions:** the deepest point sits at y 974 in SET05-A, inside the caption band. A shot whose subject is the bottom (C01-S01-SH02 ping, C06-S02-SH06 hydrophone, C06-S04-SH03 bathyscaphe) pushes it up: `{push: 1.9, pivot: [1180, 1250]}` puts it at y 726 (rendered, `SEC-bathy`), or `view: sliceView(0, 13.5)` puts it at about y 850.
- **SET01-B:** Jo inside the bubble at `BUBBLE_DECK` has feet at y 930; the bubble fills the left third.
- **Gauge box:** the sun and rail in SET01-B stay clear of it; each shot checks its own props.
- Not covered here: the L084 flake path is `paintDashed` + `paintSunMoon`; the hand-held phone and cup are posed by G with Hands3D; the SET04-D screen UI is A7.

## Change requests (not applied)

1. Film: record the SET01-H lens above in the brief "SET01 BOAT" setups.
2. Film: SET05-A "deepest point at y 974" conflicts with the board's caption band for bottom-subject shots; accept the push above or revise the mapping.
3. Coordinator: context map, one line for `set-boat.ts` / `set-section.ts` / `props-top.ts` contents when merging (A0 already names the files).
