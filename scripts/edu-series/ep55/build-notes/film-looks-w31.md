# EDU-EP55-SHORT — Film W3.1 look pass (2026-11-30)

Inputs: `EDU-EP55-BRIEF-R1`, `EDU-EP55-BOARD-R1` (shot packet `out/packets/ep55-looks.md`), `EDU-EP55-ROWS-R1` (written by film-apply in parallel; this pass added `looks` and the beat `look` fields). Checkout `05c7ca7c` + uncommitted EP55 work.

## Produced

- Code (look-defining prototypes, Boss hardens at W5.2): `src/painted/edu55/` `cast55.ts`, `set-porch.ts`, `set-hall.ts`, `set-brain.ts`, `insert-traffic.ts`, `insert-photo.ts`, `look.tsx`, `look-index.ts`; render `scripts/edu-series/ep55/short/render-looks.sh <v> [IDs]`.
- Round r1 (16 stills: 11 thumbnails, 5 look frames): `out/edu55/looks/r1/`, store `projects/edu/EDU/previews/ep55-looks-r1/` (with `sheet-r1-lf.png`, `sheet-r1-th.png`). Iterations v1–v4 are scratch.
- `review-rows.json`: `looks` (16 entries, Thai captions with open items) and `look` on B01–B06 (B01/B02 LF-PORCH, B03 LF-BRAIN, B04 LF-PHOTO, B05/B06 LF-HALL). Built with `scripts/storyboard-page/build.py` (exit 0). LF-TRAFFIC is in `looks` but no beat header shows it (one look per beat): the coordinator sends its sheet or the page needs a second look per beat.

## As-built changes against BOARD-R1 (Film decisions, not user-approved)

| ID | Change | Reason |
| --- | --- | --- |
| LF55-01 | CAM-KEY f 560 → 520, hy 1000 → 1080 | the kit card's head ran off the frame top at the board's numbers |
| LF55-02 | INSERT-TRAFFIC: the jam rows sit at z > 0 (behind the car from CAM-JAM), cars show headlights, not brake lights; deck narrowed to x −4.4…+0.4 | the board's rows at z < 0 are behind the lens; brake lights cannot face a lens ahead of the cars. Brief line "brake lights glow to the horizon" needs a lens behind the car or the headlight version accepted |
| LF55-03 | OP-CONSOLE (0.10, 0, −0.40) → (−0.45, 0, −0.40) | his head covered the monitor's door from CAM-ROOM. B03-SH03 slam: shoulder to button is then about 0.75 m (> 0.52 reach), so he steps right in SH03 (scene-sheet item) |
| LF55-04 | Key blade drawn as a crisp SVG layer over the Three.js hand (not the kit `key` mesh) | the kit key is 2.4 cm, silver, and the painted blade sat under the 3D hand layer |
| LF55-05 | LF-HALL sun vector (+0.15, −0.40, −0.90) instead of the porch (+0.5, −0.45, −0.75) | the porch vector put the shaft on the right wall; the board asks for gold along the tiles. A continuity cheat inside vs outside |

## Thumbnails (viewer check picks under the fast lane)

Film's recommendation if the critic agrees: TH-PORCH-C (warmer, more glint), TH-TRAF-A, TH-BRAIN-A, TH-PHOTO-A, TH-HALL-A. The look frames were painted on those recommendations; repaint from the critic's pick if it differs.

## Measured (r1)

- Leads, read off the 270 px sheet (×4, ±8 px; the `LOOK55` console lines did not reach the stills log): LF-HALL Bank ≈ 730 px (board 709, ≥ 480 ok); LF-BRAIN operator ≈ 580 px (board 570); LF-PORCH Bank head top ≈ y 160, face above y 1060 ok, key hand about x 780 y 760, keyhole x ≈ 950; LF-TRAFFIC Bank's head ≈ 60 px (small).
- `scripts/caption-zone.py --band 1090:1344` (mean, p95, pass): LF-BRAIN 0.428 / 0.661 / fail; LF-HALL 0.675 / 0.914 / fail; LF-PHOTO 0.622 / 0.938 / fail; LF-PORCH 0.664 / 0.941 / fail; LF-TRAFFIC 0.419 / 1.0 / fail. Painted set detail sits in the band everywhere; the outline caption reads on all five at 270 px (sheet). Editor decides the backing at W5.

## Anatomy and hand records (anatomy-check sections 3–5; sheets `out/edu55/looks/r1/sheet-r1-lf.png`, crop `out/edu55/looks/v4/c-porch.png`)

- anatomy check: LF-PORCH BANK: reads as a man at the door pushing a brass key at the lock plate with his RIGHT hand, key ring hanging; R arm: shoulder → elbow forward → Three.js hand pinching the key; L arm hangs on the far side; R/L leg: hip → knee straight → foot, a little apart; weight on both feet. AN01–AN10 ok, AN12 n/a (still); **AN11 open: the eyes read closed (man-spiky almond eye + brow drop under the low lens; tried `scared`, look offsets and `eyes: 'dot'`)**; **action-line mismatch open: knees do not read pressed together (stand-in `sit 0.35 + kneesIn 1` moves the knees only about 2.5 cm; `new: knock-knees bounce` is Boss's kit job)**; AN13–AN14 ok; AN15 not judged at 2x (open).
- thumb check: LF-PORCH BANK RIGHT hand, pinch (key bow), shows back, fingers screen right → thumb on the upper (counter-clockwise) edge; picture: thumb on top beside the key, ok by picture; `handFacing` not run (open).
- arm check: LF-PORCH BANK right: painted arm ends on the 3D wrist (`Arm.exact`), attached by picture; arm ratio not measured (open).
- anatomy check: LF-TRAFFIC BANK: reads as a man seated behind the wheel of a white car, hands up to the wheel; arms not traceable at 270 px (head about 60 px); AN01–AN10 not judged (open, lens too far: TH-TRAF-B is closer); eyes closed intended (`relieved`), not confirmed at this size.
- anatomy check: LF-BRAIN OPERATOR: reads as a worker in a navy jumpsuit and yellow hard hat, back to us, at the console; R arm: shoulder → elbow down → hand on the console top; L arm: shoulder → elbow bent → hand with a mug at chest height; legs straight, weight on both feet. AN01–AN12 ok; AN13–AN14 ok; AN15 not judged at 2x (open). Headset not drawn (open).
- anatomy check: LF-HALL BANK: reads as a man in the doorway, arms up in a V with fists above the head, backlit; R/L arm: shoulder → elbow up and out → fist above the head; legs straight, knees not together (same stand-in open item); weight on both feet, contact shadow and long shadow in the shaft. AN01–AN12 ok except the knee mismatch; AN13–AN14 ok; AN15 open.

## Open items (for the critic, Boss and the fix round)

1. Viewer check not run: this role cannot start a fresh `film-apply` invocation. Coordinator: `scripts/viewer-check.py bundle` on these sheets, then `record`. W3.1 stays unticked until it passes.
2. LF-PORCH eyes read closed (C-level for the hook frame) and the knees do not knock; Bank's head nearly touches the frame top.
3. LF-TRAFFIC: Bank small; brake-light line in the brief (LF55-02); the caption sits on the car's front.
4. LF-BRAIN: headset missing; the plate word is a Remotion text layer (`BRAIN_PLATE`), small at 22 px.
5. LF-HALL: the bathroom door is behind CAM-HALL-DOOR, so the B06 glass is not shown in this look frame (first shown in B05-SH02's plate).
6. Bank's tie is not pulled to his LEFT shoulder yet (kit tie drawn straight).

## Viewer-check fix round r2 (Film, 2026-11-30)

Input: `viewer-check-look-r1.md` (EDU-EP55-ROWS-R1 look stage: LF-PORCH, LF-TRAFFIC, LF-BRAIN fail; LF-PHOTO, LF-HALL pass, not repainted). Shot packet `out/packets/ep55-looks-r2.md`. Critic thumbnail picks applied to the look frames: porch C (warm `PORCH_PAL_GLINT`), traffic B (side lens), brain B (`BRAIN_PAL_DARK`). Thumbnails not re-rendered (r1 files stay; their own r1 staging is kept in code behind the `r2` flags).

Produced: `out/edu55/looks/r2/` `LF-PORCH.png`, `LF-TRAFFIC.png`, `LF-BRAIN.png`, sheet `sheet-r2-lf.png` (3 × 270 px, viewed), hand crop `c-porch-hand.png`. `review-rows.json` `looks` LF-PORCH/LF-TRAFFIC/LF-BRAIN point at r2 with new Thai captions; page rebuilt (`scripts/storyboard-page/build.py`, exit 0). Review page: pending. Not filed in the store yet (coordinator: `store.py archive --path out/edu55/looks/r2 --project EDU --kind previews`).

### As-built changes (Film decisions, not user-approved)

| ID | Change | Reason |
| --- | --- | --- |
| LF55-06 | LF-PORCH: CAM-KEY → `CAM_KEY_R` pos (−0.54, 0.95, 0.14), yaw 104, pitch 4, f 700, hy 1000 (door face, hinge side of Bank, looking out past the lock); Bank at `BANK_KEY` (0.14, 0, 0.46), facing 20° from −z toward −x (≈45° three-quarter front) | From any lens on Bank's street side his RIGHT shoulder is screen left of his chest and the lock screen right, so the key arm must cross the chest (the critic's X). From this lens the lock is screen left, the right (far) arm runs outward from its shoulder, the LEFT arm hangs near-side with the bag. Cost: the hand is farther than the face, so the key reads smaller than BOARD-R1's 320 px (open item 1). B01-SH01 scene sheet needs this camera and position at the timed pass; he shuffles onto BANK-DOOR by SH02 |
| LF55-07 | LF-PORCH eyes: root cause of r1 "eyes closed" was the kit blink: head seed 55501 blinks at t 0 (`head.ts` `blinking`). r2 paints at t 0.3; `shock` + brow up, eyes wide, mouth clench, look to the keyhole; `BANK_WIDE` lifts the brows (browDrop −0.03) | Boss/Editor: frame 0 of B01-SH01 must not land in Bank's blink window (seed 55501: t mod per < 0.13) |
| LF55-08 | LF-PORCH legs: episode-local `paintPeeLegs` (cast55.ts) paints knock-kneed bent legs (knees at ±0.034 m, 0.10 m forward, hips lowered by crouch 0.16, toed-in shoes) and the figure goes on top with `seated: true`; lean −0.07, rise 0.025 (hunch, shoulders up) | kit `kneesIn` moves the knees ≈2.5 cm. Look stand-in only: Boss builds `new: knock-knees bounce` at W5.2 and removes it |
| LF55-09 | LF-PORCH: `paintBag` supermarket bag with morning glory in the LEFT hand; key length 0.055 → 0.075 m, 13 ring keys ×1.35 longer, thicker | brief cast line (bag in LEFT until SH03); brass read at phone size |
| LF55-10 | LF-TRAFFIC: `CAM_JAM_R` pos (1.70, 1.42, −2.00), yaw −144, pitch −5, f 1120, hy 860 (TH-TRAF-B moved in); driver window open (`clearDriverWindow`), `bonnetBehind`; eyes shut + smile; no arm targets (hands below the sill); far door lip and far window-base trim painted cabin colour inside the cabin | the critic's white line was the kit's far door top (`beltLip`, light metal) seen through the windscreen from a lens above the beltline; r1's LEFT-arm target also ran across the glass |
| LF55-11 | LF-BRAIN: monitor halo, floor glow and lit-chart rectangles removed (chart lit as a yellow frame plus a soft round glow); mug held out at (−0.86, 1.08, −0.46) in the LEFT hand, drawn 1.35× as a cartoon mug with a red band, steam and the hand round it; sign `BRAIN_SIGN` 0.8 × 0.2 m yellow board on the panel front, text sized to the board (≈ 40 px at 1080) | the three C findings |

### Measured (r2)

- `scripts/caption-zone.py --band 1090:1344` (mean / p95 / pass): LF-PORCH 0.669 / 0.941 / fail; LF-TRAFFIC 0.666 / 1.0 / fail; LF-BRAIN 0.341 / 0.496 / fail. Outline caption reads on all three at 270 px (sheet); Editor decides the backing at W5 (unchanged from r1).
- Read off the 1080 frames (±10 px; the `LOOK55` console lines still do not reach the stills log): LF-PORCH Bank head top ≈ y 270 (clear of the top edge and the chrome), face centre ≈ x 560 y 600 (above y 1060), key tip ≈ x 260 y 965 at the plate, key hand ≈ 80 px wide, knees ≈ y 1600 (below the caption band); LF-TRAFFIC face ≈ 145 px wide (target ≥ 140); LF-BRAIN sign text ≈ 40 px high, mug ≈ 50 × 60 px clear of the torso.

### Anatomy and hand records (sheet `out/edu55/looks/r2/sheet-r2-lf.png`, crop `out/edu55/looks/r2/c-porch-hand.png`)

- anatomy check: LF-PORCH BANK: reads as a scared man, eyes wide and teeth clenched, holding a brass key out at the lock beside him with his RIGHT hand, a shopping bag in the other hand, knees together; R arm: shoulder (far, behind the chest edge) → straight out, foreshortened, no visible elbow → hand pinching the key; L arm: shoulder → hangs along the near side → hand hidden behind the bag's greens, bag below; R/L leg: hip → knee forward and in, knees touching → foot apart, shoes cut by the bottom edge; weight on both feet. AN01–AN04 ok (arm ratio not measured: painted arm on `Arm.exact` to the 3D wrist, open); AN05 ok (straight); AN06 ok (right arm screen left for a front three-quarter facing screen left); AN07 ok (pinch on the bow, key travels with the hand; tip at the plate edge, glint); AN08 ok (hunch, shoulders up); AN09 ok; AN10 open: feet below the frame (contact shadow drawn, not visible); AN11 ok (head on the neck, eyes on the keyhole); AN12 n/a (still); AN13 ok; AN14 ok (left arm hangs with the bag); AN15 open: not judged at 2x on the episode legs (dark trousers, knee disc drawn); AN17 n/a.
- thumb check: LF-PORCH BANK RIGHT hand, pinch (key bow), shows palm, fingers screen left → thumb on the clockwise edge = up; picture: thumb on top at the key bow, fingertips curled below, ok by picture; `handFacing` not run (open).
- arm check: LF-PORCH BANK right: painted arm ends on the 3D wrist (`Arm.exact`), attached ok by picture (crop); ratio not measured (open).
- anatomy check: LF-TRAFFIC BANK: reads as a man seated in a white car behind the open driver window, eyes closed, relaxed smile; arms below the sill (hidden by the door, AN14 by occlusion); head on the neck above the shoulders; AN01–AN12 ok for what shows; AN13–AN15 n/a (arms hidden).
- anatomy check: LF-BRAIN OPERATOR: reads as a worker in a navy jumpsuit and yellow hard hat, back to us, leaning at the console holding a coffee mug out to his left; R arm: shoulder → elbow down → hand on the console top; L arm: shoulder → out to the side, elbow slightly bent → hand round the mug at chest height; legs straight, weight on both feet. AN01–AN12 ok; AN13–AN14 ok; AN15 not judged at 2x (open). Mug is 1.35× real size (cartoon read, recorded).

### Open items after r2

1. LF-PORCH key and hand ≈ 80 px wide at 1080 (BOARD-R1 asked about 320): inherent to the non-crossing lens (the hand is beyond Bank's right side). The brass cluster (key, ring, knob, plate) reads at 270 px on the sheet but small. If the critic fails it, the alternative is a story change: key in his LEFT hand and the bag in the RIGHT for the whole porch run (BOARD-R1 hand table), which brings back CAM-KEY's near-lens macro hand. User/Preaw decision, not taken here.
2. LF-PORCH: leg pose is an episode-local stand-in (LF55-08); feet below the frame; knee read is soft in dark trousers.
3. LF-TRAFFIC: a faint far-window rail still crosses the rear windows behind his head (smaller than the r1 line; kit greenhouse, not traced); headlights not brake lights (LF55-02 unchanged).
4. LF-BRAIN: headset not drawn; desk still reads as a pleated cloth (H-M); mug size cartoon 1.35×.
5. Thumbnails TH-PORCH-A/B/C, TH-TRAF-A, TH-BRAIN-A/B keep their r1 renders and fails; the look frames carry the fixes.
6. Re-run viewer check on `sheet-r2-lf.png` (coordinator, fresh film-apply).

## Viewer-check fix round r3, LF-TRAFFIC only (Film, 2026-11-30)

Input: `viewer-check-look-r2.md` (LF-TRAFFIC fail, 1 C: the jam under the skytrain does not read). Produced: `out/edu55/looks/r3/LF-TRAFFIC.png`, sheet `out/edu55/looks/r3/sheet-r3-lf.png` (270 px, viewed), crop `out/edu55/looks/r3/c-traffic-bank.png`. Code: `src/painted/edu55/insert-traffic.ts` `CAM_JAM_R3` + `paintTrafficR3` behind the `r3` flag (r1/r2 paths and TH-TRAF-A/B unchanged); `look.tsx` LF-TRAFFIC → r3. `B01-SH04.md` camera and action lines updated (change log in the line); `review-rows.json` `looks.LF-TRAFFIC` → r3 with a new Thai caption; page rebuilt (`scripts/storyboard-page/build.py`, exit 0). Review page: pending. Not filed in the store (coordinator: `store.py archive --path out/edu55/looks/r3 --project EDU --kind previews`).

| ID | Change | Reason |
| --- | --- | --- |
| LF55-12 | INSERT-TRAFFIC re-laid for r3: traffic keeps left, so Bank's carriageway is x < 2.0 with the median on his right (kerb x 2.0..2.8, viaduct pillars x 2.4 every 20 m from z 14, deck x 0.6..4.2, y 7.4..8.7, parapet strip and panel joints); the opposite carriageway (x 4.4, 7.6, nose +z) is jammed too. Lens `CAM_JAM_R3` pos (1.50, 1.60, −1.25), yaw −165, pitch −6, f 800, hy 900, on the median kerb ahead-right of the open window, 1.8 m from his head. Depth-sorted queues: 30 rows per lane (3 kit sedans, then boxes), lamps sized by distance; red tail lights on the far carriageway, headlights on his own queue behind him. Bank `facing` car [0.87, 0.5], RIGHT forearm to the sill (0.12, 0.97, 0.79) car space, no LEFT target | Resolves LF55-02: red tail lights need cars whose rears face the lens; from any lens that shows Bank's face, only the opposite carriageway has them (a lens behind him was tried, two renders: the back of his head or a face behind the rear glass and one car ahead). The queue now runs nose to tail to the horizon on both sides of the median, and the overhead reads as a rail viaduct (beam on a pillar row) |

### Measured (r3)

- `scripts/caption-zone.py --band 1090:1344`: mean 0.439, p95 1.0, fail (as before; the outline caption reads at 270 px; Editor decides the backing at W5).
- Read off the 1080 frame and crop (±10 px): Bank's face ≈ 180 px wide (target ≥ 140), face centre ≈ x 830 y 1080 (eyes ≈ y 1072, just above the caption band top 1090; mouth and chin inside it), shoulders and tie visible above the sill; near tail lights ≈ 12–16 px glow, far ones 8 px.

### Anatomy and hand records (sheet `out/edu55/looks/r3/sheet-r3-lf.png`, crop `out/edu55/looks/r3/c-traffic-bank.png`)

- Action line: `BANK sits calm at the wheel, turned a little toward his open window: weight on the seat, RIGHT forearm rests on the door sill at 0.97 m, LEFT hand low on the wheel (below the sill), eyes closed, head level`.
- anatomy check: LF-TRAFFIC BANK: reads as a man seated in a white car behind its open window, three-quarter front, eyes closed, wide relaxed smile, white shirt and red tie; R arm: shoulder (behind the door top) → forearm hidden by the door top → hand resting on the sill, screen left of the chest; L arm: shoulder → upper sleeve down along the side → below the sill (hidden, AN14 by occlusion); legs hidden by the door; weight on the seat. AN01–AN12 ok for what shows; AN13 n/a (forearm hidden); AN14 ok by occlusion; AN15 n/a (no visible bend); AN18 n/a (legs hidden by the door).
- thumb check: LF-TRAFFIC BANK RIGHT hand, mitten resting on the sill, shows back, fingers screen left/down: thumb side not visible at this size (mitten ≈ 30 px), recorded open; `handFacing` not run.
- arm check: LF-TRAFFIC BANK right: arm target `exact` on the sill point; hand attached by picture only behind the door top (the visible part is the hand); ratio not measured (open).

### Open items after r3

1. Tail lights read at 270 px but small (the far carriageway is frame left, beyond the median kerb); if the critic wants more red, widen to f 700 or add the third far lane.
2. Bank's RIGHT forearm is mostly behind the door top; the hand reads as a small mitten on the sill. LEFT hand not visible.
3. Bank's own queue directly behind him shows headlights (true to the layout); the brief line "brake lights glow to the horizon" is now met by the opposite carriageway, a Film decision, not user-approved.
4. Mouth and chin sit inside the caption band (1090–1344), eyes just above; Editor places the caption (or Film lowers pitch 2° in a later pass).
5. Re-run viewer check on `sheet-r3-lf.png` (coordinator, fresh film-apply).
