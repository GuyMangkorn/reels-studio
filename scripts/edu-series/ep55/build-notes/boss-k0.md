# EDU-EP55-SHORT — Boss K0 kit proof (2026-11-30)

Scope: EDU-EP55-BRIEF-R1 "Technical handoff" VD55-14 and "Smallest spike" (dependency D1): `new: knock-knees bounce`, `new: cross-leg stand`, `new: waddle` for `man-spiky + office-shirt` (BANK) in the painted 3D camera. Not built: the shot batches (P1/P2/H/B/E). Storyboard and shots untouched (Film edits them in parallel). Not committed, not published. Checkout: branch `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes.

## Produced

| ID | Where | Runtime status |
| --- | --- | --- |
| `FigPose.knock` (rig) | kit [legs.ts](../../../../src/painted/kit/legs.ts) `Knock`, `knockLegs` (3D legs, knee held on its lateral line, hip lowered until both legs reach: bone lengths exact); [cast.ts](../../../../src/painted/kit/cast.ts) `bodyFrame` (hip height, pelvis shift `hipU`) and `drawFigure` (projected legs, toed-in/heel-lifted shoe, one-outline leg with a round knee `legOutline`); [figure-at.ts](../../../../src/painted/kit/figure-at.ts) (the pose's own arm targets follow the shoulders the knock moves); [motions.ts](../../../../src/painted/kit/motions.ts) `MotionBody.knock` (layered like `sit`) | existing-integrated (opt-in; absent = drawn as before) |
| `new: knock-knees bounce` | [pee-dance.ts](../../../../src/painted/edu55/pee-dance.ts) `KNOCK_KNEES` (rest), `peeBounce({hz, hz1, ramp})` (3 Hz default; integrated 3 → 4 Hz drift for B05–B06) | episode (KIT-P01: shot-timed motions stay in the episode) |
| `new: cross-leg stand` | `CROSS_LEG` (`knock.cross` 1: RIGHT knee over to the left in front of the LEFT knee, RIGHT foot outside the LEFT foot, pelvis shifted over the feet, weight on both); `peeBounce({base: CROSS_LEG})` gives a crossed bounce | episode |
| `new: waddle` | `waddle` motion, `WADDLE_SPEED` 0.286 m/s (step 0.11 m × 2.6 steps/s): in place, the shot advances `at` along the facing at `WADDLE_SPEED` | episode |
| Bank legs | [cast55.ts](../../../../src/painted/edu55/cast55.ts) `PEE_LEGS` = `{knock: KNOCK_KNEES}`; episode stand-in `paintPeeLegs`, `PEE_CROUCH` removed; [set-porch.ts](../../../../src/painted/edu55/set-porch.ts) LF-PORCH r2 branch uses `PEE_LEGS` (no `seated`, no crouch); LF-HALL picks it up through `PEE_LEGS` | look frames re-rendered |
| Proof sheet | [k0-legs-sheet.tsx](../../../../src/painted/edu55/k0-legs-sheet.tsx) `EDU55-K0` (18 stills), [render-k0.sh](../../short/render-k0.sh) | standalone entry |

Use in a shot: `paintFigureAt(p, c, BANK, {..., fig: {...PEE_LEGS, ...}})`; bounce `fig: {...peeBounce()(t, ctx).body, ...}` or `layerMotion({motion: peeBounce(), ...})`; waddle the same with `at` moved by `WADDLE_SPEED * t` along the facing. Front and three-quarter front only (`knock` is ignored in profile, back and with a walk or body mode).

## Measured (`out/qa/edu55/k0/measure.txt`, `npx tsx` on the kit functions, 30 fps samples over 2 s)

- Bone lengths (AN04): thigh 0.342 m, shin 0.342 m; max error 0.000 % (3D) in rest, cross, bounce, bounce 3 → 4 Hz and waddle. Front-view picture lengths shorten only by the forward knee bend (AN05 cue).
- Knee centre gap: 0.060 m at rest (trouser leg width 0.095 m at the knee, so the legs overlap 0.035 m: pressed together); 0.038 m when a heel lift rolls that knee in; cross 0.035 m.
- Hip drop: rest 0.026 m, bounce 0.026–0.040 m (dip 0.015 per lift), waddle 0.029–0.037 m, cross 0.036 m. Knee forward max 0.119 m (bounce), 0.132 m (waddle).
- Waddle planted feet (AN10): world-z drift of each planted span 0.0000 m (R and L, every span in 2 s).
- Bounce drift 3 → 4 Hz: max heel change per frame 0.016 m (no phase jump).
- LF-PORCH (CAM_KEY_R, Bank at BANK_KEY, 1046 px/m): knee centre y 1649 (projected), hip y 1299 (stand-in 1349), ankles below the frame (ground y 2045). Hair top ≈ y 160 read off the 1080 frame (r2 stand-in ≈ y 260, ±10 px): the stand-in's crouch 0.16 lowered Bank by about 0.1 m.
- Kit regression: `regress.mjs` cannot bundle `src/index.ts` in this checkout (`src/kit/cards/*` missing; also 62 pre-existing `tsc` errors outside `src/painted`, none in painted code). Substitute: KIT-POSES, KIT-POSES-C and KIT-VIEW-AUDIT f0/3/6/9 before and after, `compare.py` PSNR 70.2–72.5 dB; two renders of the same code give 69.4 dB, so the difference is render noise: no visible change to existing poses.

## Anatomy-check records (sheets `out/qa/edu55/k0/v5/sheet-k0-bounce.png`, `sheet-k0-waddle.png`, `sheet-k0-cross.png`, `sheet-k0-review.png`; knee 2x crop `out/qa/edu55/k0/v5/knee2x-AN15.png`)

Action lines: `BANK holds it in: weight on both feet, knees pressed together, feet apart and toed in, arms hang (P01), looks ahead`; bounce: `heels lift in turn with the toes planted, pelvis dips at each lift`; cross: `RIGHT leg crossed in front of the LEFT at the knee, RIGHT foot planted outside the LEFT foot, weight on both`; waddle: `short knock-kneed steps, body rocking over each planted foot`.

- anatomy check: K0 rest BANK: reads as a scared man standing knock-kneed, knees pressed together, feet apart; R arm: shoulder → elbow slightly bent at the waist → hand beside the hip; L arm the same; R leg: hip → knee in to the centre line → foot out on screen left; L leg mirrored; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/k0/v5/sheet-k0-bounce.png (front); three-quarter 46°: reads as knees together with the legs crossing below the knee, which some viewers may read as a step (open item 2).
- anatomy check: K0 bounce BANK: reads as knock-kneed with one heel up, that knee rolled in over the other, pelvis shifted over the planted foot, arms following the shoulders; R/L legs hip → knee in → foot (heel lifted on the lifting side, toe on the ground); weight on the planted foot with the toe of the other down; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/k0/v5/sheet-k0-bounce.png.
- anatomy check: K0 cross BANK: reads as standing with the legs crossed, RIGHT over LEFT; R leg: hip → knee across in front of the left knee → foot outside the left foot; L leg: hip → knee nearly straight → foot near the centre; pelvis over the feet; arms hang; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/k0/v5/sheet-k0-cross.png.
- anatomy check: K0 waddle BANK: reads as small knock-kneed steps rocking side to side (three-quarter: a short walk); legs hip → knee in → foot, swing foot lifted 0.035 m at most, planted foot fixed on the floor grid; arms hang with the sway; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/k0/v5/sheet-k0-waddle.png.
- anatomy check: LF-PORCH BANK (kit legs): reads as a startled man at his door with the key out (RIGHT arm to the Three.js hand, unchanged), bag in the LEFT hand; legs: two dark trouser legs converging to the knees at the bottom edge; AN01–AN12 ok, AN13–AN15 ok for what is visible; **the knock does not read at 270 px**: the frame ends about 0.15 m below the knees (open item 1); sheet out/qa/edu55/k0/sheet-lf-k0.png.
- anatomy check: LF-HALL BANK (kit legs): reads as a man in the doorway, arms up in a V, knees pressed together in an X (the viewer-check r1 "knees not squeezed" now reads); AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/k0/sheet-lf-k0.png.
- arm check: BANK R and L (P01 hang): attached ok on every K0 still; arm targets moved with the shoulders (figure-at fix; before it, the cross shift stretched the RIGHT arm, `out/qa/edu55/k0/v2/sheet-k0-wc.png`).

AN15 history: v3–v4 showed a point, then a ledge, and an outline line across the joint at the X-bent knee (`out/qa/edu55/k0/knee2x-AN15.png`, `v4/knee2x-AN15.png`); fixed in v5 by one outline per knock leg with a round outer arc. Residual: a faint pale brush sliver on the outer knee arc at 2x (not visible at 1x).

## QA coverage and limits

- `tsc` (no errors in `src/painted`), `eslint` on every touched file: clean. `npm test` not run (the checkout's missing `src/kit/cards` breaks the bundle; context-map check not run separately).
- Stills only: 18 K0 stills (`out/qa/edu55/k0/v5/`), LF-PORCH, LF-HALL, TH-PORCH-B (`out/edu55/looks/k0/`). No video render, no Studio seek check (the motions are pure functions of `t`; bounce and waddle sampled numerically every 1/30 s above). The back view is not supported (the brief's spike listed a back view; the porch and hall shots use front and three-quarter).
- Draw-order switch: the leg with the higher heel is drawn on top, so at each zero crossing of the bounce the overlap swaps; check F−1/F/F+1 there in the first shot render.
- Not archived to the store (coordinator `store.py archive --path out/qa/edu55/k0`).

## Open items

1. **LF-PORCH framing (Film; the hook):** the real pose stands Bank about 0.1 m taller than the crouch stand-in (hair top ≈ y 160 against ≈ 260) and the macro frame ends about 0.15 m below the knees, so the knees-together read is lost under the bag and in dark trousers. Options for Film: lower or widen CAM_KEY_R so the shins and feet show (TH-PORCH-B, lens 0.10 m lower, shows the knees meeting at y ≈ 1680); add `knock.dip` 0.05 for a deeper squeeze (tried: `out/edu55/looks/k0b/LF-PORCH.png`, hair top ≈ y 220, knees bend forward toward the keyhole; not kept); a lighter trouser value or a rim on the legs.
2. **Three-quarter read:** at 46° the X compresses to about 0.7 and reads as legs crossed below the knee (some viewers may see a step); the front view reads clearly. Film may prefer front or ≤ 30° for the hook shots, or the bounce in motion carries it; needs the viewer check on the first shot render.
3. TH-PORCH-B still shows the r1 arm across the chest and closed eyes (Film's r1 thumbnail; unchanged by K0).
4. `docs/context-map-episodes.md` line for W3.1 still calls `PEE_LEGS` a stand-in (Film's line; left as is).
5. Kit intake (W8.4): `peeBounce`, `waddle`, `KNOCK_KNEES`, `CROSS_LEG` stay in the episode until a second episode needs them (then `MOTIONS` + reel + test).
