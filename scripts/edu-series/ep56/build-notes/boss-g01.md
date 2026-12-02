# EDU-EP56-LONG — W5.2 Boss batch G01: C01-S01-SH01..SH06 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` shot files `long/shots/C01-S01-SH01.md`..`SH06.md`, [g-batch-brief.md](../long/g-batch-brief.md), notes [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A2](boss-a2.md), [fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C01-S01-SH01.tsx`..`SH06.tsx` and this note. Not committed.

## Built (status: existing-integrated in `SHOT_FNS56`; QA entry renders; no video render)

| Shot | Setup | What the file does | Decision (value nearest the sheet) |
| --- | --- | --- | --- |
| C01-S01-SH01 | SET02-HD Z1 | camera sinks 0.4 m (f0-38 in-out); phone in its case, selfie screen, tumbles (roll + pitch wobble) from 0.42 m to 6 m; bubbles trail along its path; dark-blue pool toward the frame bottom | largest at f0-f8 (about 45 % of the height), still about a third at f18: "0.3 -> 6 m" and "largest at f18" cannot both hold on a growing distance. A straight vertical fall leaves the frame at y 1290 (under the band), so the phone glides along the view axis and ends near y 650 |
| C01-S01-SH02 | SET05-A | section as `sliceView(0, 13.5)` (deepest point about y 850), push 1.00 -> 1.05 pivoting on the deepest point; phone icon drops f0-41 (accelerating), dashed trail, ping ring f41-63 | the gauge panel at f67 is the Editor's `Hud56` (not drawn) |
| C01-S01-SH03 | SET01-C | `openReach56` k 0 -> 1 f0-7; dolly z -1.20 -> -1.35 f0-47; mouth `open` 0.35 -> 1 (f6) -> 0.6 (f42); order as LF56-01 | — |
| C01-S01-SH04 | SET01-B | truck x 1.60 -> 1.20; Jo back view, fists on the rail, elbows out, head bows f70-84 (`headTilt`, `nod`); Tom profile right, soda can in his RIGHT hand raised f44-56, fizz puff at f80 (Ton cue -b) | Jo 0.3 m from the rail (lean); Tom at (1.15, 0, 0.55), not further inboard: at eye 1.5 a mark nearer the lens than z 0.6 cuts his feet. Arms solved on `armBones` with kit `solveArmIK3D` |
| C01-S01-SH05 | SET01-C | `selfie56` k 0 -> 1 f38-46 with a teal magic-case back painter; smug -> happy; tongue tip f42-62 from the face anchors; proud nod f57-67 (`nod`, `headPitch`); push z -1.20 -> -1.10; warm wash + warm tint | — |
| C01-S01-SH06 | SET01-D (turned) | five-finger RIGHT hand in `Hands3D` (kit `hold-phone` spec, `relaxed` from f61), phone painted from the same frame with a depth-only box; post button under the thumb tip; spray streaks f22-38 (vector layer), wet beads after f28; phone slides and falls out of frame f58-70 | camera looks over Jo's right shoulder down the screen normal (sea and rail below), push 0.50 -> 0.42 m f0-50 then hold: A2's SET01-D looks from outboard at the phone's back, so neither the screen nor the post button would show |

## Evidence (sheets viewed)

- Final sheet `out/qa/edu56/g01/G01-final_sheet.png` (first / mid / accept frame / last per shot, caption band dashed, tags burned in): stills `out/edu56/shots/g01-final/`.
- Motion sheets: `SH01-v2.png`, `SH01-v4.png`, `SH02-v1.png`, `SH03-v5.png`, `SH04-v9-crops.png`, `SH05-v6.png`, `SH06-v10.png`; crops `SH03-crops.png`, `SH05-crops.png`, `SH04-crops.png` (all in `out/qa/edu56/g01/`). Reference `LF56-01-ref.png`.
- Accept lines: SH01 f30 phone small in blue, reads; SH02 f67 phone glowing at the deepest point (y about 822, above the band), gauge is Hud56; SH03 f42 palm out, mouth smaller; SH04 f77 head lowering (full bow f84); SH05 f58 thumb stopped, tongue out, nod starts f57; SH06 f70 phone gone, open hand. No face, cup or hero creature in the caption band; nothing in `GAUGE_BOX56` on any sampled frame. Hands and the SH06 forearm cross the band (allowed).
- `npx tsc --noEmit`: nothing under `src/painted/edu56`. `npx eslint` on the six files: clean.
- Not done: Studio scrub, video render (draft cut is W5.3), numeric anchor log (see change request 1), F-1/F/F+1 at the SH01/SH02 and other cuts (stills only), `scripts/caption-zone.py` (portrait-calibrated).

## Anatomy check

- anatomy check: C01-S01-SH03 JO: reads as gripping the rail with both fists, then throwing his right open palm out beside his face, screaming; R arm: shoulder -> elbow out-low -> open palm up-left beside the head; L arm: shoulder -> elbow down -> fist on the rail top; legs behind the rail; weight on both feet; AN01-AN15 ok; AN17 n/a (sweat drop is the kit's expression); sheet out/qa/edu56/g01/SH03-v5.png, crop SH03-crops.png
- anatomy check: C01-S01-SH04 JO: reads as leaning on the rail from behind, elbows out, fists on the rail top, head bowing further down; R arm (screen right): shoulder -> elbow out-right -> fist on the rail; L arm: shoulder -> elbow out-left -> fist on the rail; legs straight, feet planted with shadow; weight on both feet; AN01-AN15 ok; sheet out/qa/edu56/g01/SH04-v9-crops.png
- anatomy check: C01-S01-SH04 TOM: reads as standing side-on looking out to sea, holding a can at his belly and lifting it to the chest; R (near) arm: shoulder -> elbow down by the ribs -> fist round the can in front; L arm far, hidden by the torso; feet planted with shadow; weight on both feet; AN01-AN15 ok; sheet out/qa/edu56/g01/SH04-v9-crops.png
- anatomy check: C01-S01-SH05 JO: reads as holding a phone up for a selfie, smug, then typing on it at his chest with the tongue out and nodding; R arm: shoulder -> elbow out -> fist round the phone above the head -> at the chest; L arm: hangs -> fist under the phone; weight on both feet; AN01-AN15 ok; AN17 ok (tongue placed from head/chin anchors each frame, moves with the nod); sheet out/qa/edu56/g01/SH05-v6.png, crop SH05-crops.png
- anatomy check: C01-S01-SH06 JO RIGHT hand (no body): reads as a right hand holding the phone, thumb over the screen near the post button, then open and still after the phone slips; forearm continuous to the frame edge; AN07 ok (phone across the palm, fingers on the far edge, hidden behind it); AN13 ok; sheet out/qa/edu56/g01/SH06-v10.png
- thumb check: SH03 JO RIGHT open mitten, palm, fingers up-left: thumb screen right ok. SH05 JO RIGHT fist on the phone, back: thumb hidden ok. SH04 TOM RIGHT fist on the can, back (`mittenThumbSide('right','back')`): knuckles to the lens ok. SH06 JO RIGHT five-finger, `handFacing` = palm, thumb `up` on f0/50/62/77; picture: thumb on the phone's upper-right edge, open hand thumb upper-right ok. Sheet says "shows back": from a camera that sees the screen the palm faces the lens (Film record, change request 3).
- arm check: SH03/SH05 use A1's arms (ratios <= 1.05 in A1's log); SH04 arms solved on `armBones` (reach 0.33 m for Jo, inside 0.52 m; ratio not logged, change request 1); every arm attached ok on the crops.

## Open faults (limitations)

1. Jo's sleeves: the open-hand RIGHT arm shows a skin forearm while the LEFT (fist) arm is red to the wrist in SH03 (same in the approved LF56-01) and both arms are red to the wrist in SH05. A tee should be short-sleeved on both arms. Kit/A1 matter, not fixed in the shot.
2. SH01: at f18 the phone is about a third of the frame, not the largest (see decision); SH01 water is Z1 cyan, "dark blue" only toward the frame bottom.
3. SH06: the post button follows the thumb tip and sits at the screen's upper right in this grip, not at the screen bottom; the selfie on the screen is simplified (sea, tee, face).

## Change requests (not applied)

1. Coordinator / tooling: `scripts/stills.mjs` forwards only browser logs matching `^LOOK\d`, so `render-shots.sh` logs no `SHOT56` lines (A0's "grep SHOT56" returns nothing). Proposal: forward `^(LOOK|SHOT)\d`.
2. Film (record): SH06 camera turned to an over-the-shoulder insert (above); SH01 size timing (above); SH04 Tom's mark.
3. Film (record): SH06 hand line "shows back" -> "shows palm" (screen toward the lens).
4. A1/kit (sleeves): open fault 1.
