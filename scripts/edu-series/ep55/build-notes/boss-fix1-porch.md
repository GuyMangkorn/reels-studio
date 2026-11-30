# EDU-EP55-SHORT — Fix pass 1, porch and brain rows (Boss, 30 Nov 2026)

Scope: fixlist.md rows F01, F02, F04, F05, F10, F11, F12, F14, F15, F16 against `EDU-EP55-BOARD-R4`. Checkout: `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes. Not committed. Stills only (no video, seek or sound check). The hall rows are another pass; no hall file was edited, and `set-hall.ts` imports neither `set-porch.ts` nor `street55.ts`.

## Rows

| Row | Status | As built and measured (1080 x 1920) |
| --- | --- | --- |
| F01 | fixed | `B01-SH06.ts`. Key bunch box f30 x231..434 y972..1126 (centre 333, 1049; 203 wide), f56 x227..442 y977..1140 (335, 1059; 215 wide); mouth clear. RIGHT pinch takes the ring from its outer side, elbow low out to his right; LEFT is an index touch on a key from below-right (was an open hand); forearms 67 / 62 deg (f30) and 67 / 60 deg (f56) from horizontal; palm centres about 290 px apart; arm ratios 1.000. Head seed 56201 (no blink local 0..104). Elbows now from the card's shoulders (`shoulderAnchors`), not the 1.40 m estimate |
| F02 | partly (one clause needs film) | `B01-SH05.ts` `hookHand`: pinch with the other three fingers curled, thumb pad laid over the shaft, bow behind it, shaft and teeth drawn in the shot; reads as a pinched key at 270 px. Wrist x 984 / 873 / 971 / 922 / 971 at f0 / 6 / 20 / 35 / 55; sleeve 93 px or more to the right edge; hanging ring 161..205 px wide, behind and below. Tips at f6/20/35 unchanged, never in the hole; the f0 and f55 waypoints moved to (0.37, 1.062, 0.04) and (0.372, 1.078, 0.035) to keep the wrist in frame. **Needs film:** "back of the RIGHT hand to the lens" with the thumb on top and the forearm from screen right cannot exist (hand-drawing section 2: that is a right hand with its fingers pointing screen right). `handFacing` reads palm (f6, f35) or edge (f20), thumb up; Film to amend the hand line |
| F04 | fixed | `portal: false` in `B03-SH01`, `B03-SH04`, `B04-SH02`. `street55.ts` carries porch tiles and soffit behind the threshold and out to x 4.5 when the lens is at z < 0 without a portal (the first render showed a sky notch at the soffit end) |
| F05 | fixed | `fitPlate` in `set-brain.ts`, used by `B03-SH03` and `B06-SH03`: whole with 24 px or more, else blank board (B03-SH03 f0..about f16 blank; the word slides on the board while it is partly off). Seen whole at B03-SH03 f20, f35 and B06-SH03 f0, 5, 10, 14 (about 50 px margin) |
| F10 | fixed | Behind (over 90 deg off the lens): key arm painted under the torso, no key blades on it. Lanyard only from facing 110 (within 70 deg). Kit opt-in in `back.ts`: an `exact` arm with `behind: 'all'` goes under the torso |
| F11 | fixed | `TEMPLE` (0.03, 1.745, 0.38): finger tip (653, 659) f3, (653, 661) f15, (655, 664) f27; mouth clear |
| F12 | fixed | `B04-SH02`: RIGHT mitten fist with `fistKeyVec` and the key ring; the blade angles to screen left (tip (0.48, 1.085, 0.05)) because pointing at the lock it was end-on to this lens. LEFT mitten until local 3; phone hand unchanged |
| F14 | fixed | `B04-SH03` `facingAt`: the body turns with the head (36..45) to facing 120, near profile to screen left, and back over 81..92 by the short way (through screen left) to the same end pose. Key ring paints behind him when the fist is farther than the body. The knock does not read in the profile hold (legs overlap) |
| F15 | fixed | `B01-SH03`: pupils down (+0.9; in this rig positive y is down, the row's -0.8 sign is reversed) and nod 0.1 rad over local 20..68, eyes up 54..57. Visible on a face crop; subtle at 270 px |
| F16 | fixed | Second pot at x 1.03, z 0.36 in `paintPorchSet`, about 210 px tall in B01-SH02, clear of Bank; shoe rack unchanged. B01-SH06 has no pot in frame; B01-SH03 f40..79 shows it whole at the right |

## Evidence

Before stills `out/edu55/shots/fx1before/`, after `out/edu55/shots/fx1after/` (SH06 re-rendered last). Sheets in `out/qa/edu55/fix1/`:
- before/after pairs: `ba-f01.png`, `ba-f02.png`, `ba-f10-15-16.png`, `ba-f04-11.png`, `ba-f12-14.png`, `ba-f05.png`
- after only: `b03.png` (F11), `gap.png` (F04), `b0402.png` (F12), `b0403.png` (F14), `sh03.png` (F10/F15), `plant.png` (F16), `plate.png` (F05)

`tsc`: no errors in `src/painted` (281 pre-existing elsewhere). `eslint src/painted/edu55 src/painted/kit/back.ts`: clean. `tsx --test` back-view, arm-depth, views, arm-bones: 31 pass. Not run: full `npm test`, `caption-zone.py` (unchanged Editor item).

## Figure records

- anatomy check: B01-SH06 BANK: reads as a frightened man holding a key bunch beside his cheek, picking at one key; R arm: shoulder -> elbow low out to his right -> forearm up -> pinch on the ring; L arm: shoulder -> elbow low at his left side -> forearm diagonal -> index on a key; legs out of frame; AN01-AN14 ok, AN15 not judged on a 2x crop, AN17 ok; sheet out/qa/edu55/fix1/ba-f01.png.
- anatomy check: B01-SH05 BANK (hand and forearm): reads as a right hand pinching a key at the lock, other fingers curled, sleeve from the right; AN03, AN07 ok (thumb over the shaft); AN13 open: the elbow is out of frame; sheet out/qa/edu55/fix1/ba-f02.png.
- anatomy check: B01-SH03 BANK: back view with the key arm hidden behind the torso, only the hand past the outline, then facing us with the fist at his chest, other hand on the belly; L arm and bag as before; AN01-AN14 ok, AN15 open: back knee not cropped; sheet out/qa/edu55/fix1/ba-f10-15-16.png.
- anatomy check: B03-SH04 BANK: yelling up, LEFT index at his temple, RIGHT fist at the key, knees in an X; AN01-AN14 ok, AN15 not re-judged (legs unchanged); sheet out/qa/edu55/fix1/b03.png.
- anatomy check: B04-SH02 BANK: RIGHT fist with the key out to screen left, LEFT mitten at his hip then the phone at his shoulder; AN01-AN14 ok, AN15 not re-judged; sheet out/qa/edu55/fix1/b0402.png.
- anatomy check: B04-SH03 BANK: from behind, then in profile looking screen left, then turned back; LEFT arm hangs, RIGHT fist with the ring on the far side; AN01-AN06, AN09, AN11 ok, AN10 open: foot slide through the 9-12 f turns not checked in motion; sheet out/qa/edu55/fix1/b0403.png.
- thumb check (`handFacing`): SH06 R pinch back, L point back; SH05 R palm/edge, thumb up; SH04-02 L phone unchanged; mittens `mittenThumbSide(side, 'back')`.

## Open

1. F02 hand line (needs film, above).
2. No motion check: B04-SH03 turns (36..45, 81..92) and the B01-SH03 arm depth swap at local 4 are for the draft cut.
3. Not filed in the store: `out/edu55/shots/fx1*`, `out/qa/edu55/fix1` (coordinator).
4. Kit intake (W8.4): `back.ts` exact `behind: 'all'`.
