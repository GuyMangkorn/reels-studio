# EDU-EP56-LONG — shared brief for shot batches G01–G14 (W5.2)

**Scope.** Edit only `src/painted/edu56/shots/<your shots>.tsx` and `scripts/edu-series/ep56/build-notes/boss-g<NN>.md`. Do not edit shared modules, the context map or task.md: return change requests. Other batches run in parallel. Nothing is committed.

**Read.** Your shot files in [shots/](shots/) (open by path; `scripts/episode-files.mjs` and `shot-packet.mjs` do not match these IDs), your row in [storyboard.md](storyboard.md#boss-batches), [film-brief.md](film-brief.md) by section, `build-notes/boss-w5-2-a0.md`, and the build notes of the A batches you depend on (`boss-a1.md` poses, `a2` boat/section/props, `a3` slope/floor, `a4`–`a6` creatures, `a7` overlays, `boss-fix-picture.md`).

**Done.** Every shot built, first/mid/last stills viewed on a sheet, accept line of each sheet checked, anatomy-check record per acting figure, own `render-shots.sh` version tag. `Hud56` (gauge, label, chip) is the Editor's: shots do not draw it. Keep clear of `GAUGE_BOX56` (x 1610–1872, y 48–360) and the caption band (y 860–1010, x 240–1680).

**Carry-over from earlier batches.**
- G02: SET01-A eyelet 1.20 m above deck; Jo within 0.5 m of the front glass for `palmGlass56` (or pass the real eyelet point). SET01-H bubble lower half may cross the caption band. SET01-B rail is behind figures. Call `posed.over(p)` after rail or glass.
- G01/G06 section shots with the subject low: `{push: 1.9, pivot: [1180, 1250]}` or `sliceView(0, 13.5)`.
- G04: reef fish near the lens (`REEF_TRIO_B` distances). C02-S01-SH04 four sky blocks, `sliceView(0, 0.05)`. C02-S02-SH02 needs `holdHem56 lift 0.25`; hands are mittens at that distance.
- G05: C03-S03-SH02 uses `MIGRATION56.view`, `paintSecBand` km 0.5→0.1. If the SH02 group flash is weak at 640 px raise `dur` or `n`.
- G06: barreleye at z 1.75.
- G11/G13/G14: check Jo's placement on SET03-C/H and SET04-A/H on first plates. SET03-A truck x 0.00→0.60.
- G13: C06-S05-SH03 bag at `floorAt(c, 800, 0.9)` lifted to y 0.14; SH04 bag nearer the camera; own mound position for C06-S03-SH01/02; floor objects nearer than 1.42 m reach captions. C06-S04-SH03 section: bottom-subject view.
- G14: `selfieChrome56`, `phoneDim56`, `POST_BUTTON56`, `VIEW_BOX56` (boss-a7.md).
- Z1–Z3 water helpers `causticsAt`, `zoneMix`, `gradeWash` are exported by `shots/C02-S01-SH03.tsx`: reuse, do not copy.
- Whichever draws them: hydrophone is an anchored mooring with floats, not a cable from the boat; quake icon rises from the floor; bathyscaphe drawn faded (1960 memory). Everest: ease `everest` to 1 at landing, then `bracket` 0→1.
- G07/G08 (boss-a5.md, creatures-c04.ts): draw order water → far whale → lamp pool → whale in pool → `paintBubbleBack` → Jo → near anglerfish → cup, `paintBubbleFront`. C04 SH02 whale: full-width crossing along −x (the "head fills the frame" wording cannot be met at the HL lens). SET02-B anglerfish within 1.3 m of the lens so males count; keep `maleK` 0.12 or less.
- G10–G13 (boss-a6.md, creatures-c0506.ts): C06-S02-SH01 uses `AMPH-C1-CLOSE` (lens z 1.6→1.5). C06-S03-SH01/02 use `XENO-LOW` (eye 0.20, mound 0.9 m away). C05-S01 snow keeps the sheet's "drift down". `SNOW_FIELD.B_POOL` and the latest snow clump are not yet rendered: check them, and fix the clump reading as a face with fewer pellets or a larger size.
- Z4–Z5 dark water helpers: `SIT56`, `DARK_LOOK`, `DARK_TINT`, `paintDarkWater`, `paintPassers` (`shots\/C04-S01-SH03.tsx`); lamp-lit plate `litPlate`, `LIT` (`shots\/C04-S02-SH01.tsx`): reuse.
