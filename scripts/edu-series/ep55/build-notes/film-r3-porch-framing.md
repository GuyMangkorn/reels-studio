# EDU-EP55-SHORT — Film design pass: porch leg framing (BOARD-R3, 2026-11-30)

Scope: Boss K0 open items 1–2 ([boss-k0.md](boss-k0.md)): the kit knock-knees did not read in the LF-PORCH hook. Inputs: BOARD-R2, K0 stills. Not committed, not published. Checkout: branch `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes.

## Decision

- Hook (B01-SH01): same CAM_KEY_R position, lowered 0.95 → 0.80 m, pitch 4 → 0, f 700 → 620, hy 1000 → 1080 (hair to shoes in frame); Bank turned to 52° toward −x = 13° from the lens (≤ 30°). RIGHT elbow by `Arm.via`; eyes `look` −0.8 to the keyhole.
- B02-SH01 same stance (26°), hy 880 → 980, snap = eyes + body twist 52° → 62°; B02-SH02 follows (12°); B01-SH03 hy 860 → 900; B01-SH02 needs back-view knock (D1b, fallback heels only); B02-SH03 profile kept (heel bounce). Others unchanged (legs out of frame or already clear).

## Tries (stills `out/edu55/looks/<v>/LF-PORCH.png`, sheet `out/qa/edu55/r3/hook-before-after.png`)

| Version | Change | Read at 270 px |
| --- | --- | --- |
| k0 | Boss K0: r2 camera, kit legs | knees cut at the bottom, X lost behind the bag |
| k1 | lens 0.80 m, f 620, hy 1080; Bank 29° from the lens | legs to the shoes, but the X reads as a stride; bag over the near thigh |
| k2 | Bank 13° from the lens | X reads; RIGHT elbow folded across the chest (r1 fault) |
| k3 | + `Arm.via` 0.06 m out, 0.04 m down | arm outside the torso, elbow high (chicken wing) |
| k4 (kept) | `via` 0.04 m out, 0.10 m down | arm reaches out and down to the key; X reads |

Measured on k4 (picture read ±10 px): hair top ≈ y232, knees meet ≈ y1490, shoes ≈ y1740, bag x ≥ 700 and y ≈ 1150–1500 (knees ≈ x620), keyhole x297 y901 (projected). `caption-zone.py` on the captioned look stills: k0 mean 0.697, k4 0.677 (both fail as r2 did: the look frame has a burnt-in caption over a light shirt; Editor's caption shade decides at W6). `tsc` no errors in `set-porch.ts`; `eslint` clean.

## Figure records

- anatomy check: LF-PORCH R3 (B01-SH01 f0) BANK: reads as a scared man at his door, body almost facing us, arm out to his right with the key at the lock, knees pressed together in an X, feet apart and toed in, bag in the left hand; R arm: shoulder → elbow out and down beside the torso → hand pinching the key at the plate; L arm: shoulder → elbow slightly bent → hand on the bag handles beside the hip; R leg: hip → knee in to the centre → foot out screen left; L leg mirrored; weight on both feet; AN01–AN12 ok, AN13–AN15 ok (legs identical in k3 and k4; knee 2x from K0 v5 stands); sheet out/qa/edu55/r3/hook-before-after.png, crops out/qa/edu55/r3/k4-wrist.png, out/qa/edu55/r3/k3-knees.png.
- arm check: BANK R: attached ok (sleeve over the Hands3D wrist, k4-wrist.png); arm ratio (3D, shoulder estimated at 0.18 m right, 1.40 m): segments ≈ 0.25 m against the 0.26 m bone, ≤ 1.05 ok (estimate; Boss measures with `armBones` in P1). BANK L: P01 hang with the bag, attached ok.
- thumb check: BANK RIGHT (pinch, key bow): thumb up on screen ok by picture; `handFacing` not run (Boss, P1).

## Open items for P1 (Boss)

1. `set-porch.ts` now holds the R3 hook (`CAM_KEY_R`, `BANK_KEY_FACING`, the r2 branch `via` and `look`); r2 lens kept as `CAM_KEY_R0`. `look.tsx` LF-PORCH renders R3.
2. D1b: `FigPose.knock` in `back.ts` for B01-SH02 (fallback in the block).
3. Bag swing must stay screen right of the knees (B01-SH01 staging).
4. B02-SH01 body twist on planted feet with the knees held together; check the kit knock under a facing change of 10° in 6 f (no foot slide, AN10).
5. Not filed in the store: `out/edu55/looks/k1`–`k4`, `out/qa/edu55/r3` (coordinator `store.py archive`).
