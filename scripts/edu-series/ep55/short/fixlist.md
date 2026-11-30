# EDU-EP55-SHORT — Boss batch check: fix list (one round)

Checked 2026-11-30 by film-apply (AI14) against `EDU-EP55-BOARD-R3`; deviations recorded in `EDU-EP55-BOARD-R4`. Evidence: stills `out/edu55/shots/chk/`, `chk2/`; sheets `out/qa/edu55/chk/`. Stills only (no video, seek or sound check). Pixel values are on the 1080 × 1920 frame. File paths are under `src/painted/edu55/`. Report visual done only with a 270 px sheet of each fixed shot plus the numbers named here. If a target cannot be met by values alone, return it as "needs film".

## Severity 1 — story or reading breaks

| ID | Shot | Wrong | Target | Owner file |
| --- | --- | --- | --- | --- |
| F01 | B01-SH06 | Both hands pile at screen left; the LEFT sleeve lies across the chest as a horizontal white tube; the ring is small; no hand-to-arm chain reads. f30 is a blink. (P1 deviation 1 redirected) | f30 and f56: key ring centred x 330–430, y 920–1060, ≥ 200 px wide, beside and below the LEFT cheek on screen, mouth clear. RIGHT hand (screen left) pinches the ring top from its outer side, forearm rising from an elbow low by the ribs. LEFT hand (screen right of the ring) touches one key from below-right, its forearm a diagonal rising from an elbow at waist height; no forearm segment within 25° of horizontal across the shirt; a ≥ 40 px gap between the two palms. Pick the head seed so local 0–104 has no blink (`measure-p2.ts --blink`) | `shots/B01-SH06.ts` |
| F02 | B01-SH05 | The hand reads as three parallel sticks (a rake) with the key lying on top like a flag; no thumb, no wrist or forearm in frame. (P1 deviation 2 and the palm-face hand line redirected) | A pinch that reads at 270 px: back of the RIGHT hand to the lens, thumb on top pressing the key bow against the curled index, other three fingers curled (build it as the LF-PORCH hook hand). Key shows bow, shaft and teeth, tip toward the hole. Wrist inside the frame (x ≤ 1000) with ≥ 80 px of sleeve entering from the right edge. The hanging ring sits behind and below the hand, no wider than 220 px. Tip positions at f6/20/35 and "never in the hole" unchanged | `shots/B01-SH05.ts`, `key-ring.ts` |
| F03 | B06-SH02 | From about f25 to the end the arms read as hands on hips: a sassy stance, not hiding against the door | f25–73: upper arms hang straight beside the torso (elbow within 0.05 m of the shoulder in x), forearms go back behind the hips, hands hidden; no see-through triangle between arm and torso wider than 20 px | `shots/B06-SH02.ts` |
| F04 | B03-SH01, B03-SH04, B04-SH02 | The painted door frame and hall wall (`portal: true`) make the locked door look open; the dark band takes up to 30 % of the frame. (P2 deviation 3 redirected) | `portal: false`: only porch, soffit, street and sky behind Bank; no jamb, hall wall or dark band on any frame. Check that no gap in the set shows | `shots/B03-SH01.ts`, `B03-SH04.ts`, `B04-SH02.ts` |
| F05 | B03-SH03, B06-SH03 | The plate word is cut by the left edge: "รียมตัว!" at B03-SH03 f0–14, clipped again at B06-SH03 f14 (red flash) | The word `เตรียมตัว!` is either whole with ≥ 24 px margin or not drawn (blank yellow board) on every frame of both shots; it is whole at B03-SH03 f35 and B06-SH03 f5 and f14 (shift the text on the board or the pan end if needed) | `shots/B03-SH03.ts`, `shots/B06-SH03.ts`, `set-brain.ts` |
| F06 | B05-SH02 | The right half is blank porch facade with a grey meter-box square; the lit bathroom panel is half behind Bank's head; mid-lowering the arms read as hands on hips; knees straight and apart. (Hall change 1 redirected; known D1b) | f0, f90, f174: porch facade and tiles ≤ 15 % of the width and no meter box; Bank 980–1230 px tall, centre x 280–420; the whole frosted panel visible with ≥ 20 px clear of his hair and ≥ 130 px wide at f174. Arms lower with elbows no more than 0.06 m outside the shoulders. `knock: {...KNOCK_KNEES, back: true}`: knees meet from behind | `shots/B05-SH02.ts`, `set-hall.ts` |
| F07 | B05-SH03 | The shrinking bathroom door is behind Bank's head, so the stretch does not read; the floor shows no grid; knees straight. (Hall changes 2 and 3 redirected for strength; pivot beyond the feet accepted) | f0, 46, 92: ≥ 70 % of the far door's width clear of his head and body; door height ≥ 500 px at f0 and ≤ 260 px at f92; Bank's height within ±4 %. Floor grout lines readable at 270 px on both sides of the sun shaft and visibly lengthening. Back-view knock (`back: true`) with the heel lifts alternating on the listed contact frames; if `knock` cannot combine with `footLift`, drive the steps from the knock lifts | `shots/B05-SH03.ts`, `set-hall.ts` (kit `back.ts` only if the combination needs it) |

## Severity 2 — payoff or action weak on a phone

| ID | Shot | Wrong | Target | Owner file |
| --- | --- | --- | --- | --- |
| F08 | B06-SH04 | The wai covers nose and mouth for the whole of L19. (Hall change 4 redirected) | f10, 50, 96: fingertips at or below the chin line, the whole mouth visible; face above y 1060; wrists may reach y 1130. Lower `hy` (780 → about 720) if the wai drops into the band | `shots/B06-SH04.ts` |
| F09 | B06-SH02, B06-SH04 (and B06-SH01 unchanged) | The shower (CL01 payoff) is faint grey ticks on white, barely visible at 270 px | From the shower start the panel turns a darker cool blue (about #b4cadb); streaks about 0.02 m wide in two values (white and #5f87a8, alpha ≥ 220); steam puffs bloom over the top third. At 270 px B06-SH02 f73 reads as water running beside his head with the sound off | `set-hall.ts` |
| F10 | B01-SH03 | f0–f5 (back and lost profile): the lanyard is drawn on his back and the RIGHT arm lies across the back of the shirt | Lanyard only when he faces within 70° of the lens (the B04-SH03 rule); in back views the key arm is drawn behind the torso, showing only past its outline | `shots/B01-SH03.ts` |
| F11 | B03-SH04 | The "temple" finger sits at the cheek beside the mouth | f3, 15, 27: index extended, tip at his LEFT temple at about (655, 650) ± 25 (eye-to-brow height, at the face's outer edge); mouth fully clear | `shots/B03-SH04.ts` |
| F12 | B04-SH02 | The five-finger RIGHT hand reads as a stack of sausages at his hip with no key (also the loose LEFT hand at f0) | RIGHT = mitten fist with `fistKeyVec` (as B02-SH01 and B03-SH04), key blade visible; LEFT = mitten until the phone is out. Phone hand unchanged | `shots/B04-SH02.ts` |
| F13 | B06-SH01 | The knob is hidden under the fist; "locked knob rattling" cannot be seen | Brass knob on a darker rose, ≥ 60 px across, at least half visible beside the fist; knob and fist twist together at local 0–5 and 6–13 (visible change between f0 and f6) | `set-hall.ts`, `shots/B06-SH01.ts` |
| F14 | B04-SH03 | Bank does not turn to the water: f0 and f50 look the same (plain back of head) | f45–80: head (body too if the head cannot) turned toward screen left, toward the hose, so the ear and the nose tip or cheek line show on the left side of the head; difference from f0 obvious at 270 px. Turn back at local 81–92 as written | `shots/B04-SH03.ts` |

## Severity 3 — polish

| ID | Shot | Wrong | Target | Owner file |
| --- | --- | --- | --- | --- |
| F15 | B01-SH03 | He never looks at his belly; the scolding plays to the lens (deviation 4 accepted only with this) | local 20–68: pupils fully down (look y ≈ −0.8) and head nod ≥ 0.08 rad; eyes may come up on "ตอนนี้" (local 54) for 4 f | `shots/B01-SH03.ts` |
| F16 | B01-SH02 | No plant and only a cut corner of the shoe rack: the porch reads weakly as outdoors (UT01) | One potted plant (the set's pot and leaf colours) on the tiles at the door's screen-right side, fully in frame, ≥ 180 px tall, clear of Bank and of the caption band's centre; shoe rack ≥ half in frame or left as is | `set-porch.ts` (check B01-SH03 and SH06 stills for it) |
| F17 | B06-SH01, B05-SH03 end | The living-room doorway on the right wall reads as a flat dark slab | Lighten to a dim warm interior (about #7a7264) with the off-white frame, so it reads as a doorway and stays darker than the wall but not the darkest shape | `set-hall.ts` |

## Deviations: accepted (recorded in BOARD-R4) and redirected

- **Accepted, P1:** B01-SH01 two-bone elbow (3); B01-SH03 lean carried by head and eyes (4, with F15); D1b back-view knock; `keyRingVec` crisp keys; B01-SH02 no sky (with F16).
- **Accepted, P2:** uncle faces +x (1); arc into the third pot with the dark carport (2); B02-SH03 body-dip bounce (4); mitten fist in B02-SH01/02 (5); B04-SH03 lanyard rule (6); bag in frame in B02-SH03 (7); twist 52° → 62° without foot slide.
- **Accepted, brain:** every row of the "As built" table except the clipped plate word (F05); feet hidden by the console in B03-SH03/B06-SH03.
- **Accepted, hall:** stretch pivot beyond the feet (3, strength per F07); cool-white glass in B06-SH01 (5); no sweat drop in profile (6).
- **Accepted, inserts and K0:** `noMirror`, rear wheel, photo pool polygons and skirting; hands hidden; knee read at ≤ 30°.
- **Redirected:** P1 1 (F01), P1 2 and the B01-SH05 palm face (F02); P2 3 (F04); P2 B04-SH02 RIGHT pinch (F12); hall 1 (F06), 2 (F07), 4 (F08).

## For Editor (no picture change)

- Music at B05-SH01: **no groove.** It drops out at B04-SH03 local 0 and does not return; B05-SH01 has only `LOCK-clack`, `DOOR-creak`, the bed and `BRASS-hit`; `DRONE-boss` enters at B05-SH02 local 0. The old "groove stops at local 0" in the B05-SH02 sheet was wrong and is corrected in R4. `scripts/edu-series/ep55/sound-cues.json` already agrees (groove segments end at f1082, drone starts at f1268); keep it that way in the stem.
- Caption backing: every batch fails `caption-zone.py` (light shirt and walls); unchanged, Editor's W6 decision.

## Not checked

Motion between sampled frames (F−1/F/F+1 at cuts and draw-order swaps), foot slide, the three key tries in B02-SH01, sound. The draft cut covers them.
