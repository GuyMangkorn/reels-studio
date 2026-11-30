# EDU-EP55-SHORT — Boss W5.2 batch P2 (porch, B02–B04; 2026-11-30)

Scope: B02-SH01, B02-SH02, B02-SH03, B03-SH01, B03-SH04, B04-SH02, B04-SH03 from `EDU-EP55-BOARD-R3` (shot packet `out/packets/ep55-P2.md`), new `street55.ts`. Checkout: branch `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes. Not committed, not published. Stills only (no video render, no Studio seek check). `shots55.ts`, `shots-index.tsx`, `set-porch.ts`, `cast55.ts` untouched.

## Produced

| ID | Where | Status |
| --- | --- | --- |
| Street side + uncle | `src/painted/edu55/street55.ts`: `paintLookOut` (sky, power pole and wires, across-street row of four fronts with the uncle's cream front, dark carport, green gate and tap, frangipani and mango, apron and kerb, street, pots, yard wall and gate, yard, porch tiles, soffit; `portal` adds the inside face of the door frame and the hall wall for the door-lens shots), `UNCLE` (`man-elder + home-lounge`), `UNCLE_AT`, `UNCLE_FACING`, `NOZZLE`, `ARC_END`, `arcAt`, `paintUncleHose` (profile uncle with both mitten fists on the nozzle, green hose to the tap, arc glow + white core + 16 sparkle beads re-seeded every 4 f, splash on the pot) | episode (KIT-P01: one-shot extra) |
| P2 Bank helpers | same file: `fistKeyVec` (key blade from a mitten fist, `keySvgFor`), `paintFigureRing` (the B01-SH01 13-key ring at any lens, weights by px/m), `paintDoorLeaf` (SET-PORCH seeds 81..97, for the B02-SH03 grade) | episode |
| Shots | `shots/B02-SH01.ts` (exports `twistDeg`, `tipAt`, `KEY_OFF`, `bodyAt`), `B02-SH02.ts` (reads B02-SH01's end pose), `B02-SH03.ts` (`BANK_PROFILE`, `tipAt`, grade), `B03-SH01.ts` (`pushU`), `B03-SH04.ts` (`TEMPLE`), `B04-SH02.ts` (`handsAt`, `flipAt`), `B04-SH03.ts` (`BANK_STEP`, `facingAt`); each `FRAMES`, `camAt`, `shot` → `Pic55` | stills checked |
| QA helper | `scripts/edu-series/ep55/short/measure-p2.ts`: prints `shot(f).log` per shot; `--blink <G0> <frames> <seeds>` lists head-clock blink frames | |

Head seeds: the rig head blinks on `seed + 1` (seen: B02-SH01 at S+500 blinked on the snap, local 64–67). Each P2 shot picks `seed` so `seed + 1` has no blink in the shot (B02-SH03: blink at local 20–23 in the VO pause). Head clock stays t = F/30 + 0.3.

## Deviations from the shot blocks (Film to confirm)

1. B04-SH03 UNCLE faces +x (profile, screen left), not −x: the arc lands 1.2 m to his +x, so −x would spray behind him.
2. B04-SH03 arc lands in the third pot (0.3, 0.24, 11.9), not (−0.3, 0, 11.6): the pots stand on the apron at z 11.9, and the 0.8 m throw read as a grey 50 px smudge (v2). A dark carport opening (x −1.6..1.3) sits behind the arc so the white water is the brightest thing over there (v5).
3. Door-lens shots (B03-SH01, B03-SH04, B04-SH02) paint `paintLookOut` with the frame's inside face: the lens is inside the house, so SET-PORCH's facade would cover the frame. B03-SH04 and B04-SH02 show the right jamb as a light vertical band at screen left and the hall wall beyond (B03-SH04 also the head and left jamb, framing him). B03-SH01 shows the jamb at local 0–30 and none at local 49 (acceptance). Film may prefer no portal (leaf-as-lens conceit); one flag, `portal: false`.
4. B02-SH03 bounce is the block's fallback: kit profile legs cannot lift a heel, so it is a body dip (kit `crouch` 0.03 × |sin|) with straight legs until local 72, then frozen with a 0.0012 m tremble.
5. B02-SH01/SH02 RIGHT hand is a mitten fist (hand line, 1.6 m) where B01-SH01 used the five-finger pinch: a scale change across the cut, as the block's hand line asks.
6. B04-SH03 lanyard drawn only once he faces within 70° of the lens (the card hangs on his chest; v2 showed it on his back).
7. B02-SH03 bag at BAG_FLOOR is in frame behind his legs at local 0–71 (Film's "out of frame left" did not hold at this lens); it goes under the cream grade.

## QA (stills `out/edu55/shots/p2v7/`, grade `p2v8/`, clean `p2v7clean/`; iterations `p2v1`–`p2v6`)

Sheets (viewed): `out/qa/edu55/p2/final-b02sh01.png` (f0, 30, 65, 67, 71, 98, 59, 61), `final-b02sh02-03.png` (SH02 f0, 20, 43; SH03 f0, 30, 63, 82, 90), `final-b02sh03-grade.png` (f72, 76, 82, 90, after the clamp fix), `final-b03.png` (SH01 f0, 30, 44, 49; SH04 f0, 3, 15, 66), `final-b04.png` (SH02 f0, 14, 41, 47; SH03 f0, 50, 86, 92), bounce draw-order swaps `swaps-legs.png` (leg crops: B02-SH01 f59/60/61, B03-SH04 f11/12/13, B04-SH02 f27/28/29, B04-SH03 f17/18/19), cuts `cuts-a.png` (B01-SH06 f104 → B02-SH01 f0, SH01 f98 → SH02 f0, SH02 f43 → SH03 f0, SH03 f90 → B03-SH01 f0), `cuts-b.png` (B03-SH03 f62 → B03-SH04 f0, B04-SH01 f132 → B04-SH02 f0, SH02 f59 → SH03 f0, SH03 f92 → B05-SH01 f0); crops `v4-crops.png`, `v5-sh03.png`.

Measured (`measure-p2.ts`, projected points):
- B02-SH01: knees (0.36 m) y1375 (f0), y1379 (f30), y1390 (f71) ≥ 1360; feet y1535–1554; keyhole x337 y1049 → x305 y1053; arm ratio 1.000/1.000; facing −52 → −62 (−63 at local 70). Picture: face above y1060, eyes on the lens from local 67.
- B02-SH02: chin ≈ y1040–1060 read off the sheet (±10 px), face fills the upper half.
- B02-SH03: keyhole x694 y982 (f0) → x656 y989 (f63); tip x662 at f63 (in the hole); reach 0.42–0.45 m < 0.52; arm ratio 1.000; grade 0 → 1 over local 72–81.
- B03-SH01: eye line y869 (f0) → y906 (f49); push u 0.70 at local 43, 1.00 at 49; eye centres ≈ x150 / x910 at f49 (fill the width).
- B03-SH04: finger tip 0.023 m from the temple point at taps f3/15/27 (x601 y744 vs temple x595 y749); feet y1690–1730; arm ratios 1.000 ×4.
- B04-SH02: phone x642 y982 (f14), x687 y1000 (f47); screen toward the lens 0.718 at f47 (icon drawn), −0.545 at f14; arm ratios 1.000 ×4.
- B04-SH03: Bank top y617 x895 (f0), feet y2029 (below frame); arc top x469 y880 (f0) → x412 (f92); RIGHT fist x1033 y1211 (f0).
- `caption-zone.py --band 1090:1344` (clean): B02-SH01 f30 0.693, B02-SH02 f20 0.768, B02-SH03 f63 0.669, B03-SH01 f49 0.325, B03-SH04 f15 0.631, B04-SH02 f47 0.730, B04-SH03 f50 0.787: all fail the 0.25 mean (shirt, wall, sky in the band, as P1); Editor's caption shade decides at W6.
- Draw-order swaps: at each zero crossing the heels are equal, so the overlap swap shows as no pop on the leg crops.
- `tsc`: no errors in `src/painted` (281 pre-existing elsewhere). `eslint` clean on every P2 file. `context-map.py`: the P2 entry resolves; the run fails on pre-existing `src/kit/cards` links and `landed` items.

## Figure records

- anatomy check: B02-SH01 BANK: reads as a man almost facing us at his door, RIGHT arm out to screen left with a key at the lock, LEFT hand on his belly, knees pressed in an X with feet apart, bouncing, then freezing and staring at us; R arm: shoulder → elbow out and down → fist on the key; L arm: shoulder → elbow down at the side → mitten on the lower belly; R leg: hip → knee in → foot out screen left; L leg mirrored, heel lifted in turn; weight on both feet; AN01–AN12 ok (AN10: the 10° twist turns the card about its ground point, x525 y1552 → x523 y1554 with the camera drift; shoe slide judged by eye on f65/f71, not measured), AN13–AN15 ok, AN17 ok (rig `sweat`); sheet out/qa/edu55/p2/final-b02sh01.png.
- anatomy check: B02-SH02 BANK: reads as an indignant man shouting at the lens, arm out to the key on screen left, LEFT mitten on his belly at the bottom edge; arms traced shoulder → elbow → hand; legs out of frame; AN01–AN12 ok, AN13–AN15 ok, AN17 ok; sheet out/qa/edu55/p2/final-b02sh02-03.png.
- anatomy check: B02-SH03 BANK (profile): reads as a man square to his door, near RIGHT arm straight out to the key in the lock, LEFT arm hanging behind, legs straight and together; R arm: shoulder → elbow nearly straight → fist on the key; L arm hangs; legs overlapped, both soles on the floor with a shadow; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu55/p2/final-b02sh02-03.png, out/qa/edu55/p2/final-b02sh03-grade.png.
- anatomy check: B03-SH01 BANK: reads as a terrified man staring into the lens, RIGHT fist low on screen left at the key, LEFT arm hanging; R arm: shoulder → elbow down and back → fist; L arm hangs; legs to the thighs (no knock at this lens, bob only); AN01–AN12 ok, AN13–AN15 ok, AN17 ok; sheet out/qa/edu55/p2/final-b03.png.
- anatomy check: B03-SH04 BANK: reads as a man yelling up with his LEFT fist and index at his left temple, RIGHT fist at the key, knees in an X; L arm: shoulder → elbow out to his left at ear height → fist, finger to the temple (forearm clear of the neck); R arm: shoulder → elbow down → fist at the key; legs knock X bouncing; weight on both feet; AN01–AN12 ok, AN13–AN15 ok, AN17 ok; elbow high but within CP-P08 (elbow out to the side); sheet out/qa/edu55/p2/final-b03.png.
- anatomy check: B04-SH02 BANK: reads as an angry man holding up a phone in his LEFT hand by his face and showing it to us with a red block icon, RIGHT hand at the key on screen left, knees in an X; L arm: shoulder → elbow down → five-finger hand on the phone; R arm: shoulder → elbow down and out → five-finger pinch on the key; AN01–AN12 ok, AN13–AN15 ok, AN17 ok; sheet out/qa/edu55/p2/final-b04.png.
- anatomy check: B04-SH03 BANK (back, then front three-quarter): reads as a man from behind looking across the street, keys hanging from his RIGHT fist at the frame edge, LEFT arm hanging, then turning back toward us; R arm: shoulder → elbow → fist with the ring; L arm hangs; legs knock (`Knock.back`) to the shins, feet below frame; AN01–AN12 ok, AN13–AN14 ok, AN15 open: back-view knee not checked on a 2x crop; AN11: lost profile reads weakly at 270 px (kit `headYaw` cheek sliver only); sheet out/qa/edu55/p2/final-b04.png, out/qa/edu55/p2/v5-sh03.png.
- anatomy check: B04-SH03 UNCLE (99 px, profile): reads as an old man in a cardigan holding a hose nozzle with both hands toward his pots, water arcing; both arms shoulder → hands on the nozzle; weight on both feet; AN01–AN12 ok at this size, AN13–AN15 not judged (figure under 100 px); crop out/qa/edu55/p2/v5-sh03.png.
- arm check: BANK R (B02-SH01, B02-SH03, B03-SH01, B03-SH04, B04-SH02) and L (B03-SH04, B04-SH02): attached ok, measured ratio 1.000 × `armBones` (two-bone `elbowIK`); poles moved to down-and-back after v6 (the down pole was nearly parallel to shoulder→key, which pushed the elbow out sideways).
- thumb check: B04-SH02 LEFT (phone-look): f14 back, thumb screen right; f47 palm (flipped), thumb screen left; both match the rule (left hand, fingers up). B04-SH02 RIGHT (pinch on the key bow): measured palm, thumb up; the hand line says "shows the thumb edge": thumb side matches, the face shown is the palm (as P1 B01-SH05); Film to amend the line or accept. Mittens: `mittenThumbSide(side, 'back')` on every rig fist and open hand (B02-SH01/SH02/SH03, B03-SH01, B03-SH04, B04-SH03, uncle).

## Open items

1. No video render, no Studio seek, no F−1/F/F+1 run through the motion between the sampled frames; draft cut (W5.3) covers it.
2. B04-SH03 lost profile is weak (kit back-view `headYaw` narrows the skull and shows a cheek sliver); a kit back-view head turn with an ear and cheek would carry it. Viewer check.
3. B03-SH04 / B04-SH02 portal band at screen left (deviation 3): Film decides.
4. B02-SH01 twist 52 → 62: the figure card turns about the feet; the knees stay together; no visible foot slide at 270 px (by eye, not measured per shoe).
5. Hand line for B04-SH02 RIGHT (palm vs thumb edge), uncle facing and arc end (deviations 1–2): Film to confirm.
6. Not filed in the store: `out/edu55/shots/p2v1`–`p2v8`, `p2v7clean`, `out/qa/edu55/p2` (coordinator `store.py archive`).
7. Sound cues in the blocks (DING-surprise, KEY-click, WHOOSH-in, PHONE-out, BLOCK-swoosh, BED-STREET-HOSE) are Ton/Editor; nothing built here.
