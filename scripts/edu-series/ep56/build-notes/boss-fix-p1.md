# Boss fix pass P1: Jo poses and hands (EDU-EP56-LONG, 2026-11-30)

Scope: [fixlist R1](../long/fixlist.md) F01–F07. Edited `src/painted/edu56/poses56.ts` and the nine P1 shot files; not committed. Stills Node 22.18, `--gl=angle`.

## Changes

- `poses56.ts`: `kneelDrop56` is now profile (kit `poseMix` P01→P34, view right, head down; option `side`, the unused `quarter` options removed, only consumers are the two P1 shots). New `floorHug56` (profile P33 with `head: 'front'` and `pat` options) and `floorFoot56`.
- F01, F02: kneel runs f0–4 (C06-S05-SH05) and f0–10 (C02-S02-SH04). Head-down is positive `nod` y; the earlier negative value raised the head.
- F03: C04-S01-SH03 profile hug, feet on the `SIT56` mark (pelvis behind it). SH04 stands up side-on f4–25 with planted feet and a forward lean, three-quarter f26–29, front from f30; reach and lamp unchanged.
- F04: SH01, SH02 profile hug; pat down f67 and f77, wrist travel 0.135 m, arm ratio 1.0 (two-bone, bundle check).
- F05: profile hug, face to the lens, tears kept.
- F06: `paintOpenHand56` (1.55 × u); forearm swings about the elbow (upper 0.92, forearm 0.99 of bone).
- F07: his LEFT arm (screen right) replaces the P16 RIGHT arm toward the lens; both segments one bone; open palm, thumb up. The sheet's cast line still says P16.

## Evidence

Sheets in `out/qa/edu56/fixp1/`: `before.png`, `a.png` (C06-S05-SH05), `b.png` (C02-S02-SH04), `c.png`, `f.png` (C04-S01-SH03/04), `d.png`, `g.png` (C05-S02), `e.png` (C06-S01, S02; C06-S01-SH07 final frames in `g.png`), `h.png` (in-betweens), `z.png` (crops), `joints.png` (knees 2x). Frames in `out/edu56/shots/fixp1-v1`, `fixp1-v2`.

## Anatomy check

- anatomy check: C06-S05-SH05 Jo: reads as a boy dropping through a lunge to both knees, head bowed, hands on thighs; AN01–AN12 ok; AN13–AN15 ok; sheet a.png, h.png.
- anatomy check: C02-S02-SH04 Jo: reads as a boy dropping to his knees, crying; AN01–AN09, AN11–AN15 ok; AN10 open: at f3 both shoes sit a few px above the disc during the kit lunge (one to two frames); sheet b.png, h.png.
- anatomy check: C04-S01-SH03 Jo: reads as sitting on the floor, knees bent, arms to the knees; AN01–AN15, AN18 ok (side view per Film F03; far leg almost fully behind the near); open: the kit P33 side keeps the knees low, so the hug reads loose; sheet c.png.
- anatomy check: C04-S01-SH04 Jo: reads as getting up from the floor, turning to the lens, pulling the chain; AN01–AN12 ok; AN13–AN15 ok; open: the turn is two three-quarter steps over f26–30 (no draft render seen); sheet c.png, f.png.
- anatomy check: C05-S02-SH01/SH02 Jo: reads as sitting with knees up; the near hand goes to the hip, lifts and drops; AN01–AN15, AN18 ok; open: the bubble's brass ring crosses the forearm, and the kit `tired` sweat drop floats just ahead of the forehead in profile (AN17, kit); sheet d.png, g.png.
- anatomy check: C06-S01-SH03 Jo: reads as sitting side-on, face to the lens, crying; AN01–AN15, AN17, AN18 ok; sheet e.png.
- anatomy check: C06-S01-SH07 Jo: reads as waving with an open hand beside the head; AN01–AN15 ok, AN17 ok; sheet e.png, g.png, z.png.
- anatomy check: C06-S02-SH02 Jo: reads as reaching to screen right with an open hand, other arm hanging; AN01–AN15 ok; sheet e.png, z.png.

## Not checked

Motion in a draft render or Studio; seek parity; `npm test`. `tsc` shows no `src/` errors (test-file errors are older).
