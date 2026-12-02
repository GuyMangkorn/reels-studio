# EDU-EP56-LONG — W5.2 Boss batch A3, SET03 slope, SET04 floor, bag, twig (2026-11-30)

Input: `EDU-EP56-BOARD-R2`, `EDU-EP56-BRIEF-R2` set plans, [A0 note](boss-w5-2-a0.md). Files: `src/painted/edu56/set-slope.ts`, `set-floor.ts`, `props-floor.ts`. Status: plates `existing-integrated` for the look frames; the new setups and options are `exists-unintegrated` until G11, G13, G14 use them. Not committed.

## API (all new arguments optional; look-frame defaults unchanged)

| Export | Use |
| --- | --- |
| `SET03_A` | x 0.3 = approved LF56-05. R2 truck: `{...SET03_A, x}`, x 0.00→0.60 (C05-S03-SH03), SH04 holds 0.60 |
| `SET03_B`, `SET03_C`, `SET03_H` | bone close (push by z = 0.5 + distance; truck x 1.0 + offset), look-back dolly by z, hero truck by x |
| `SLOPE_BUBBLE`, `slopeY`, `SLOPE` | as before |
| `paintSlope(p, c, lamp, S?, {t, pool, flesh, snow, life})` | `pool` m = reveal (C05-S03-SH01), `flesh` 1→0 and `snow` 0→1 (SH04), `t` s moves hagfish and crabs, `life: false` drops the small scavengers only |
| `paintSlopeFore(p, S?, {c, t})` | pass `c` so the near layer is world-placed (SH03, SH04); for SH04 pass the same `t` as `paintSlope` |
| `paintSkullFore(p, c, S?)` | SET03-C front layer, after the bubble and Jo |
| `paintBoneClose(p, c, S?)`, `boneTop(u)`, `BONE_R`, `BONE_Z` | SET03-B plate; A6 worms and the root cut-away root at `boneTop(u)` |
| `SET04_B` / `SET04_B0` | `SET04_B` = z 3.10, hy 430 (C06-S06-SH08 only); `SET04_B0` = z 3.40, hy 540 (all other B shots) |
| `SET04_A`, `SET04_C`, `SET04_H`, `FLOOR_BUBBLE` | setups |
| `floorAt(c, sx, d)` | floor point at screen x `sx`, depth `d` (level yaw-0 cameras) |
| `paintFloor(p, c, t?, S?, {mound})`, `FLOOR_MOUND`, `FLOOR` | `mound: false` when the shot draws the A6 mound |
| `paintSilt(p, c, o)`, `paintSiltBloom(p, c, o, u)` | contact ring; bloom `u` 0→1 (C06-S04-SH01) |
| `paintBag(p, [x, y], h, t)`, `paintBagAt(p, c, at, t)`, `BAG_H` | screen or world bag; `at` = lowest point |
| `paintTwig(p, [x, y], len, angle?, bite?)` → `{chew, up}` | C06-S02-SH03; `chew` is where the amphipod's jaws go |

## Values decided here (Film record needed)

- `SET04-A` yaw -10, not 10: with +10 under the kit convention the bag is off frame (x about -50). Same sign issue A0 recorded for SET02-D.
- `SET03-C` f 1200, `SET03-H` f 900 (brief gives no f for C; none for H).
- `SET03-C`: the skeleton lies below this frame, so the skull is a front layer (`paintSkullFore`) on a plane 1.4 m ahead.
- The bag keeps `paintBag` in `set-floor.ts` (the look entry imports it there); `props-floor.ts` re-exports it.
- `SET04-D` is the screen-space phone insert: no set plate (A7).

## Findings for G11, G13, G14 (computed from the setups)

- `SET04-C` (eye 0.35, hy 540): floor things reach the caption band when nearer than d 1.42. The brief's phone at (-1.1, 0, 1.9) is below the band at z 3.0 and behind the lens plane by the end of push z 2.0→1.7 (C06-S06-SH03). Place with `floorAt`, per shot.
- The brief's mound (0.9, 0, 0.9) is at screen x about 1890 from `SET04-C` at z 3.0. C06-S03-SH01/02 need their own mound position.
- C06-S05-SH03 (z 2.0→1.8): bag at `floorAt(c, 800, 0.9)` lifted to y 0.14 keeps its body readable; a small part of its lower edge may enter the band during the push.
- `SET04-A` draws the bag about 76 px tall at its real size; for "the bag in the best spot" (C06-S05-SH04) a nearer `at` is needed.

## Verification

- Look frames LF56-05 and LF56-06 before and after: PSNR 67.6 / 69.6 dB, 924 / 527 px differ by more than 2 (max 13); two renders of the new code differ by 869 px (max 13), so this is render noise. Sheet viewed.
- Plates on one Chrome (`--gl=angle`, temporary harness `out/tmp-a3/entry.tsx`, no figures): sheet `out/qa/edu56/a3/EDU56-A3_plates.png` (viewed). Caption guides drawn. Rib, skull jaw and bag lower edge can enter the band; skull eye, cranium and the skeleton in H stay above it.
- `tsc`: no errors outside `tests/`; `eslint src/painted/edu56` clean. `npm test` not run.
- Not done: no shot file, no Jo placement check from `SET03-C`, `SET03-H`, `SET04-A/H` (G batches), no motion render or Studio scrub.
- Anatomy check: no figure posed or changed. Jo appears only in the re-rendered look frames; no record line claimed.

## Change requests

1. Film: record the values above and revise the `SET04-C` floor marks in the brief.
2. Coordinator: context map line for A3 (`set-slope.ts`, `set-floor.ts`, `props-floor.ts`: new setups and painters; the skeleton is in `set-slope.ts`, not `props-floor.ts`).
