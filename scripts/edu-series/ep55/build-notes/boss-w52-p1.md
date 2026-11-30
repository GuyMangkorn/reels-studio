# EDU-EP55-SHORT — Boss W5.2 batch P1 (porch, B01; 2026-11-30)

Scope: B01-SH01, B01-SH02, B01-SH03, B01-SH05, B01-SH06 from `EDU-EP55-BOARD-R3` (shot packet `out/packets/ep55-P1.md`), shared `shots55.ts` / `shots-index.tsx` (all 23 shots), D1b (back-view knock), D2 (`new: key ring`). Checkout: branch `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes. Not committed, not published. Stills only (no video render, no Studio seek check).

## Produced

| ID | Where | Status |
| --- | --- | --- |
| Shot table + interface | `src/painted/edu55/shots55.ts`: `SHOTS55` (1802 f, BOARD-R3 shot map), `rangeOf`, `Pic55` (EP54 `Pic` + batch-B `sign`/occluders + `props` + `vec` vector marks + `stub`), `labelAt`, `headT` (t = F/30 + 0.3), clocks | existing-integrated (QA entry) |
| QA entry | `src/painted/edu55/shots-index.tsx`: `EDU55S-<shot>` for all 23 shots, each from `shots/<SHOT>.ts`; layers canvas → `vec` under → `Hands3D` (arms, props, occluders, ink) → `vec` over → sign text layer (op) → grain → chrome; props `caption`, `guides`, `tag` (preview label). Kept out of `src/Root.tsx`; the episode registry `src/videos/edu-ep55/index.ts` is Editor's (W5.3) | existing-integrated |
| P2 stubs | `shots/B02-SH0{1,2,3}.ts`, `B03-SH01.ts`, `B03-SH04.ts`, `B04-SH0{2,3}.ts` export `FRAMES`, `shot` (placeholder, `stub: true`). P2 overwrites them | stub |
| B01 shots | `shots/B01-SH01.ts`, `B01-SH02.ts`, `B01-SH03.ts`, `B01-SH05.ts`, `B01-SH06.ts` (`FRAMES`, `camAt`, `shot`) | stills checked |
| SET-PORCH | `set-porch.ts`: `paintPorchSet` (set without Bank, plate screws and scrape marks), `keyHandAt(tip, elbow, off)`, `keySvgFor(c, kh, scale)`, `paintBagAt` (bag off the hand, tip, contact shadow), cameras `CAM_KEY_R1`, `CAM_STREET_0/1`, `CAM_PORCH_FRONT_0/1`, `CAM_LOCK_XCU_0/1`, `CAM_KEYS_0/1`, anchors `KEYHOLE`, `BANK_TURN`, `BANK_KEYS`, `BAG_FLOOR`, `facingDeg`, `frameOf`. `paintPorch` (look frames) draws as before | |
| cast55 (additive) | `paintBag(..., tilt)` swing about the hand (default 0 = as before) | |
| D2 key ring | `key-ring.ts`: `keyRing` (13 keys x1.35 as kit `key` `Prop3D` frames, swing, lag), `keyRingVec` (crisp brass keys through the camera, far first), `ringLoop`. The kit `key` mesh read as a grey tassel at 270 px (v3), so the shots draw `keyRingVec` (LF55-04 pattern: crisp key over the 3D hand); the `Prop3D` list stays available | episode (KIT-P01) |
| D1b back-view knock | kit `legs.ts` `Knock.back` (opt-in), `back.ts` `paintKnockBack` (mirrored knock legs, hips under the pelvis, one outline per leg with the round knee via `legOutline`, rolled-in knee drawn first, lifted heel shows the sole with the toe on the floor), `cast.ts` exports `legOutline`. Absent `back` = back view unchanged | built, seen in B01-SH02 / B01-SH03 f0–f3 |
| Stills script | `scripts/edu-series/ep55/short/render-shots.sh <v> ["ID:f,f" ...]` (TAG=1, GUIDES=1, CAPTION=0) | |

**D1b usage (for batch H, B05-SH02/SH03):** `fig: {...peeBounce()(t, ctx).body, knock: {...body.knock, back: true}}` or `fig: {knock: {...KNOCK_KNEES, back: true}}` with `view: 'back'` (or a `facing` that lands in the back views). Back three-quarter works through the same path (front frame legs, not turned). Not checked for `cross` from behind.

## QA (stills `out/edu55/shots/p1v5/`, clean `out/edu55/shots/p1v5clean/`)

Sheets (viewed): `out/qa/edu55/p1/final-sh01.png` (f0, 8, 18, 35), `final-sh02.png` (f0, 24, 49, 69), `final-sh03.png` (f0, 8, 12, 79), `final-sh05.png` (f0, 20, 35, 55), `final-sh06.png` (f0, 30, 56, 104), `final-sh01-f0-540.png`; iteration sheets v1–v4 in the same folder.

Measured (`npx tsx` on the shot functions; picture read ±10 px on 270 px tiles):
- B01-SH01: keyhole x297 y901 (f0) → x237 y899 (f35); key tip x321 y904; arm 3D ratio upper/fore 1.000/1.000 of `armBones(BANK_WIDE)` (elbow two-bone, pole out and down, replaces the R3 midpoint `via`, which measured 1.138 upper); knees meet ≈ y1490, shoes ≈ y1740, face above y1060, bag x ≥ 700 clear of the knees on every sampled frame; eyes open at f0.
- B01-SH02: Bank ≈ 740 px tall (≥ 480); knock X from behind reads at f0/f24/f69, stamp f49.
- B01-SH03: knees ≈ y1440 at f40 (below 1344), bag lands f12 with shadow, lies on its side from f18; RIGHT fist screen left at chest, LEFT mitten on belly.
- B01-SH05: keyhole x541 y946 (f0) → x498 y901 (f55), plate y582–1614; tip at hits f6 x457 y838, f20 x601 y970, f35 x510 y696: never in the hole, keyhole above 1060; wrist x1175–1860 (enters from the right edge).
- B01-SH06: ring x299 y1327 (f0) → x201 y1016 (f30) → x141 y1027 (f70); arm ratios 1.000 (all four segments, two-bone).
- `caption-zone.py --band 1090:1344` on clean stills: SH01 f0 0.602/0.941, SH02 f35 0.618/0.915, SH03 f40 0.687/0.941, SH05 f20 0.513/0.961, SH06 f30 0.682/0.941: all fail the 0.25 mean (light shirt, wall, plate in the band, as the LF stills did); Editor's caption shade decides at W6.
- `tsc`: no errors in `src/painted`. `eslint` on every file touched: clean except `kit/back.ts:59` `shV` unused, which is pre-existing at `05c7ca7c` (not from D1b).

## Figure records

- anatomy check: B01-SH01 BANK: reads as a scared man almost facing us, arm out to his right with the key at the lock, knees pressed in an X, feet apart and toed in, bag in the left hand; R arm: shoulder → elbow out and down beside the torso → hand pinching the key at the plate; L arm: shoulder → elbow slightly bent → hand on the bag handles beside the hip; R leg: hip → knee in → foot out screen left; L leg mirrored, heels lifting in turn; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/p1/final-sh01.png.
- anatomy check: B01-SH02 BANK (back): reads as a man at his door from behind, knees together and feet apart, keys at the lock, bag in his left hand; R arm: shoulder → elbow → fist at the keyhole (screen right); L arm hangs with the bag (screen left); legs hip → knee in → foot out, a heel lifting in turn, double stamp f49/f53; weight on both feet; AN01–AN12 ok, AN13–AN14 ok, AN15 open: back-view knee joint not checked on a 2x crop (figure is 740 px).
- anatomy check: B01-SH03 BANK: reads as a man whirling from the door, dropping the bag, then scolding his belly with the keys in his fist; R arm: shoulder → elbow down at his side → fist at chest (screen left); L arm: shoulder → elbow → palm on the lower belly from f20; legs knock X bouncing; weight on both feet; AN01–AN12 ok, AN13–AN15 ok, AN17 ok (rig `sweat`, from the face landmarks); f0–f3 back three-quarter turn reads; sheet out/qa/edu55/p1/final-sh03.png.
- anatomy check: B01-SH05 BANK (hand and forearm only): reads as a right hand pinching a key that skids on the plate; forearm and sleeve enter from the right edge, wrist attached; AN07 ok (key bow in the pinch, tip touches the plate at f6/20/35); sheet out/qa/edu55/p1/final-sh05.png.
- anatomy check: B01-SH06 BANK: reads as a frightened man holding a bunch of keys up beside his face, other hand open by them, wailing at f56; R arm: shoulder → elbow down by the ribs → hand pinching the ring; L arm: shoulder → elbow down → open hand beside the keys, crossing no further than his right shoulder; legs out of frame (hip bob); AN01–AN12 ok, AN13–AN15 ok, AN17 ok; sheet out/qa/edu55/p1/final-sh06.png.
- arm check: BANK R (SH01, SH03 from f6, SH06) and L (SH06): attached ok, measured ratio 1.000 × bone (3D two-bone on `armBones`); SH02/SH03 mitten arms by the rig.
- thumb check (`handFacing` + picture): SH01 RIGHT pinch: palm, thumb up ok (block line "shows palm" matches). SH05 RIGHT pinch: measured palm, thumb up; the block line says "shows back, thumb CCW = up": the thumb side (up) matches, the face shown is the palm (the lens sits on his inner side of the hand); Film to amend the hand line or accept. SH06 RIGHT pinch: back, thumb screen left ok; LEFT relaxed: palm, thumb screen left ok. Mittens: SH02/SH03 `mittenThumbSide(side, 'back')`.

## Deviations from the shot blocks (Film to confirm)

1. B01-SH06 pinch moved (0.10, 1.40, 0.62) → (0.06, 1.36, 0.62) and the LEFT palm to (0.135, 1.20, 0.62): the block point put the ring over his mouth (the 4-head face spans ≈ 1.35–1.70 m). The LEFT hand sits partly in the caption band (≈ y1130–1250).
2. B01-SH05 key runs diagonally from the plate to his side (pinch offset (0.055, 0.004, 0.012)) so the wrist lands at the right edge; the LF offset put the hand on the lens.
3. B01-SH01 elbow by two-bone IK instead of the midpoint `via` (same look, exact bone lengths).
4. B01-SH03 "leans forward 8°" is carried by the head nod and eyes down (front view has no torso pitch).

## Open items

1. B01-SH06 local 30 (acceptance frame) catches a natural blink (head clock F335); acceptance asks only for the keys and thumbs, but a sample frame should avoid it.
2. B01-SH02 UT01 "outside a house at a glance": the camera shows facade, door, lamp, shoe rack, tiles; no sky or street in frame (Film's lens). Viewer check.
3. No video render, no Studio seek, no F−1/F/F+1 at the bounce draw-order swap (K0 note) or at the SH01→SH02→SH03 cuts. Draft cut (W5.3) covers it.
4. Not filed in the store: `out/edu55/shots/p1v1`–`p1v5`, `out/qa/edu55/p1` (coordinator `store.py archive`).
5. Kit intake (W8.4): `Knock.back` and `legOutline` export are kit changes (opt-in); `key-ring.ts` stays in the episode.
