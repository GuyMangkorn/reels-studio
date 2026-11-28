# EDU-EP49-SHORT build notes

## W5.2 `easy` batch (Boss second pin, 2026-11-28; EDU-EP49-BOARD-R2)

Built (9): `B01-SH01`, `B01-SH02`, `B01-SH03`, `B02-SH04`, `B04-SH01`, `B04-SH02`, `B04-SH03`, `B05-SH01`, `B05-SH04`. Open (8, hard batch): `B02-SH01..SH03`, `B03-SH01..SH03`, `B05-SH02`, `B05-SH03`.

### Adding a hard shot

1. One file `src/painted/edu49/shots/<shot>.ts` exporting `shot = shot49(...)`.
2. Append it to `src/painted/shots/edu49.ts` in board order. The painted registry, the `EDU49-<shot>-ONLY` videos and the `EDU49S-<shot>` QA composition follow from that list.
3. Sets: `set-forest.ts` (`paintForestBack`, figures behind the tree, `paintHeroTree`, `paintForestFront`; `paintBoulder`, `paintFern`, `paintPine`, `BOULDER`, `FERN`), `set-parking.ts` (`paintParkingLot` with Friend's face, `paintBush`, `CAR_AT`, `FRIEND_HIP`). Cast: `cast49.ts`. Camera: `orbit()` in `shot49.ts`.
4. Render: `sh scripts/edu-series/ep49/short/render-easy.sh <version> "B02-SH01:0 B02-SH01:30"`.

`set-forest.ts`, `set-parking.ts` and `cast49.ts` are shared with the 9 built shots: a change there repaints them, so re-render and view the affected frames.

### Departures from the board (for Film)

- `B02-SH04`: f 1750 and picture shift cx 200 (board f 1000 framed Kong full length, not a close-up).
- `B01-SH03`: pitch +30 deg (board +22; the ground still filled the lower third).
- `B05-SH04`, parking set: Friend's hip 18 cm forward of the kit driver hip (face clear of the B pillar); the kit car's near-black contact shadow recoloured through `tone`.
- `B04-SH01`: the four walkers start abreast on the start line, then their trails leave one point.

### Evidence

- Plates (not archived to the store): `out/edu49/final/sheet-1s.png` (1 s samples and last frame of all 9; rendered before the trunk-moss change), `out/edu49/r5/sheet.png` (after it), `out/edu49/final/figures-540.png`, `out/edu49/final/registry-B05-SH01.png` (through `src/index.ts`).
- Lead height (test `tests/edu49-plates.test.ts`): `B02-SH04` and `B05-SH04` Kong >= 480 px on every frame.
- Caption zone (`scripts/caption-zone.py --band 1180:1344 --x 120:888`, no captions, one frame per shot; log `out/logs/ep49-capzone.log`), mean / p95: pass `B01-SH01` .20/.23, `B01-SH02` .22/.26, `B04-SH01` .19/.20, `B04-SH02` .19/.20, `B05-SH01` .10/.24; over the default thresholds `B01-SH03` .38/.56 (misty pine edges), `B02-SH04` .29/.83 (shirt), `B04-SH03` .23/.78 (the diagram sub-label ending near y 1195), `B05-SH04` .35/.36 (warm asphalt). Stroke captions read on the sheet; the box (`EC02`) is the Editor's call at the draft cut.

### Anatomy check

- `anatomy check: B02-SH04 Kong (man-spiky): reads as standing beside/behind the trunk, head cocked, mouth open, eyes right on the ribbon; R arm hangs, hand by the thigh; L arm behind his own torso (three-quarter view); legs straight, feet at the frame foot; AN01–AN15 ok; sheet out/edu49/final/figures-540.png`
- `anatomy check: B05-SH04 Kong (man-spiky): reads as standing stunned beside the car, both arms hanging, head sagging, feet on the asphalt with contact shadow; AN01–AN15 ok; sheet out/edu49/final/figures-540.png`
- `anatomy check: B05-SH04 Friend (man-parted): head and shoulders in the front window, eyes toward Kong; arms below the sill; ok; same sheet`
- `anatomy check: B01-SH01 hiker (man-spiky, back, tinted into mist): reads as a person standing with arms at sides; ok; sheet out/edu49/final/sheet-1s.png`
- No hand is posed or featured (no thumb check).

### Open

- `LF02` and `LF05` M fixes and `FS01` C fixes belong to the hard shots. The forest ground/pine texture and parking foliage/sky/asphalt texture they need are already in the shared sets.
- The car contact shadow still reads as a flat grey quad under `sedan-red`; check it in `B05-SH03`.
- `src/painted/edu49/looks.ts` (look frames) keeps its own earlier set code; only its cast import and two type/lint errors changed.

## W5.2 `hard` batch (Boss, 2026-11-28; EDU-EP49-BOARD-R2)

Built (8): `B02-SH01`, `B02-SH02`, `B02-SH03`, `B03-SH01`, `B03-SH02`, `B03-SH03`, `B05-SH02`, `B05-SH03`. All 17 plates are now in `src/painted/shots/edu49.ts`. Not committed.

New/changed shared code: `edu49/hands49.tsx` (3D close-shot hands on a quarter-turned body: `turnedBody`, `midShot`, `paintMidFigure` with `Arm.exact`, `MidHands` overlay); `shot49.ts` helpers (`alongRight`, `walkPhase`, `runPhase`, `motionFig`); `set-parking.ts` (`FriendState.fig`, soft car shadow); kit `sedan.ts` opt-in `CarOpts.softShadow` (other episodes unchanged). `B05-SH04` was re-rendered after the parking change (`out/edu49/hard/B05-SH04-f*.png`).

### FS01 / LF02 / LF05 fixes

- FS01 (B02-SH02, B05-SH02): thigh-up close framing, front three-quarter right (65 / 20 deg); the hands are built per side (never mirrored) in the turned body frame; painted arms end exactly on the 3D wrists; mist painted only behind Kong, 3D hands on top. B02-SH02 point: back of the hand up, index extended toward screen right, curled fingers below. Left hand hangs 7 cm out from the hip. Elbows are round caps in the 540 px crops (no seam line seen).
- LF02 (B02-SH01): real walk cycle (kit walk, profile right) braking to a stop, then he turns front-right with the smug look; ground and pine texture come from the shared set.
- LF05 (B05-SH03): painted foliage, sky and asphalt from the shared set; caption = L16 verbatim (`captions.ts` 1432-1544).
- Car contact shadow: confirmed as a flat grey quad (two hard rectangles lifted through `tone`); replaced by `softShadow` (three nested rounded footprints plus a dark patch under each tyre). Crop `out/edu49/hard/B05-SH03-f60-window.png`.

### Departures from the board (for Film)

- `B02-SH02`: f 1300 and the orbit aimed 0.24 m right of Kong (board f 950 shows him full length at 1.3 m; FS01 asks for thigh-up); quarterDeg 65.
- `B05-SH02`: f 1250 thigh-up (board f 900). Shot from the parking-lot side: a wall of leaves with a slit, he pushes it open, warm light reaches him. The parked cars are revealed in B05-SH03, not in this shot.
- `B02-SH03`: three cuts inside the shot (boulder f0-39, fern f40-79, tree f80-126), one per tick; the ribbon tree is kept out of beats A/B. f 1000.
- `B02-SH01`: f 1050; the ribbon tree is kept out of frame (it is first named in B02-SH03).
- `B03-SH01`: f 1050; the brisk march uses the kit run cycle at 2.1 m/s (jog-march).
- `B03-SH03`: horizon row 640 so the caption sits on his legs; pose P12 (hands to the cheeks).
- `B05-SH03`: Friend's arms stay below the sill. The authored sill arm put his hand under his chin through this lens, so it was removed (`friendArm` is kept, unused).

### Evidence

- Sheets: `out/edu49/hard/sheet-B02.png` (B02-SH01 every 4 f through the walk, B02-SH02 raise f26-35, B02-SH03 beats); `out/edu49/hard/sheet-B03-B05.png` (B03-SH01 every 4 f, B03-SH02 every 3 f through the skid, B03-SH03, B05-SH02 f0-103, B05-SH03, B05-SH04). B05-SH03 on that sheet is the run before the sill-arm removal; after it: `out/edu49/hard/B05-SH03-f{0,60,111}.png`, crop `B05-SH03-f60-friend.png`.
- Hand crops: `out/edu49/h4/hands-crop.png` (B02-SH02 f60 point), `out/edu49/h5/hands-crop.png` (B05-SH02 f30/44/103).
- Lead height (projected 1.72 m): B02-SH01 637, B02-SH03 f126 501, B03-SH01 645, B03-SH02 470 (under 480: the high reverse from behind the tree), B03-SH03 1094, B05-SH03 885; B02-SH02 / B05-SH02 thigh-up close.
- Checks: `tsc` has no errors in edu49 or sedan (`out/logs/ep49-hard-tsc.log`; 13 older errors in other tests); `tests/edu49-plates.test.ts` 5/5 (`out/logs/ep49-hard-test.log`); `scripts/context-map.py` exit 0 (`out/logs/ep49-ctxmap.log`). Caption zone not re-measured for the hard shots.

### Anatomy check

- `anatomy check: B02-SH01 Kong (man-spiky): reads as walking right in profile, alternating steps with the opposite arm swinging, then standing turned front-right, arms hanging; AN01–AN15 ok; sheet out/edu49/hard/sheet-B02.png`
- `anatomy check: B02-SH02 Kong (man-spiky): reads as standing thigh-up, turned right, R arm shoulder -> elbow down -> forearm up-right -> 3D point hand toward screen right; L arm hangs, hand by the hip, clear of the thigh; AN01–AN15 ok (raise frames f29-31 pass through the waist on a forward arc); sheet out/edu49/hard/sheet-B02.png, crop out/edu49/h4/hands-crop.png`
- `anatomy check: B02-SH03 Kong (man-spiky): reads as marching right past boulder and fern, then braking and standing beside the tree, looking at the ribbon; AN01–AN15 ok; sheet out/edu49/hard/sheet-B02.png`
- `anatomy check: B03-SH01 Kong (man-spiky): reads as jogging right, leaning forward, arms pumping bent; AN01–AN15 ok; sheet out/edu49/hard/sheet-B03-B05.png`
- `anatomy check: B03-SH02 Kong (man-spiky): reads as sliding to a stop and recoiling, hands rising toward the chest, talking; AN01–AN15 ok at sheet size (figure small: 470 px); sheet out/edu49/hard/sheet-B03-B05.png`
- `anatomy check: B03-SH03 Kong (man-spiky): reads as standing terrified, hands to the cheeks (P12), head turning left then right; AN01–AN15 ok; sheet out/edu49/hard/sheet-B03-B05.png`
- `anatomy check: B05-SH02 Kong (man-spiky): reads as standing thigh-up behind leaves, both arms forward then out, hands open fingers up pushing the leaves apart; AN01–AN15 ok; sheet out/edu49/hard/sheet-B03-B05.png, crop out/edu49/h5/hands-crop.png`
- `anatomy check: B05-SH03 Kong (man-spiky): reads as standing back three-quarter toward the car, arms hanging; AN01–AN15 ok; frames out/edu49/hard/B05-SH03-f*.png`
- `anatomy check: B05-SH03 Friend (man-parted): reads as seated in the driver window, head and shoulders, talking, arms below the sill; AN01–AN11 ok; crop out/edu49/hard/B05-SH03-f60-friend.png`
- `thumb check: B02-SH02 Kong RIGHT hand, point, shows back, fingers screen right: thumb on the far (counter-clockwise, upper) edge, hidden behind the hand ok; crop out/edu49/h4/hands-crop.png`
- `thumb check: B05-SH02 Kong LEFT hand, open-spread, shows back, fingers up: thumb screen right ok; RIGHT hand edge-on, fingers up (palm out to screen left), thumb toward the lens ok; crop out/edu49/h5/hands-crop.png`
- Arm ratio not measured numerically (kit `placeMidHand` bounds the elbow chain at 1.05-1.08 x bone).

### Open

- `B05-SH03`: the B pillar crosses Friend's face at this lens (shared `FRIEND_HIP` was tuned for B05-SH04). Fix by moving the camera or giving the shot its own hip.
- `B03-SH02`: the gasp-recoil is small at 470 px; Film can tighten the lens.
- Glass sheen streaks over Friend's face (kit glass, same as B05-SH04).
- Caption zone for the 8 hard shots and a sequence or seek pass were not run; next is the draft cut (Editor).

## Fix round R1, boss-apply rows (2026-11-28)

- F-01: new opt-in `CarOpts.dry` and `CarOpts.clearDriverWindow` in `src/painted/kit/sedan.ts` (absent = unchanged), set in `set-parking.ts`.
- F-03: `B05-SH04` f80 viewed after F-01: Friend's face clear of pillar and streaks; Kong about 600 px (read off the 540 px sheet); `FRIEND_HIP` unchanged.
- F-08: two-line cards K05, K08, K09, K15, K18, K26, K29 as listed, plus K02, K07, K21, K23 (also below sx 1). `EDU49-CAPCHECK`: 32 cards, 0 below sx 1 (`out/edu49/r1fix/capcheck-540.png`). `B04-SH03` diagram moved up 60 px so K23 clears its sub-label. `B05-SH01` K26 covers parked cars only.
- F-09: `B01-SH02` wisp and hollows fainter; timing unchanged.
- F-10: `B01-SH03` trunk shade 0.75 (far and near pines) and ground mist over the trunk feet.
- F-11: new `src/painted/edu49/fog49.ts` (jittered layered fog edges), used by `set-forest.ts`, `B01-SH03`, `B03-SH02`, `B03-SH03`, `B04-SH03`.
- No figure re-posed, so no new anatomy or thumb lines.
- Sheets viewed: `out/edu49/r1fix/sheet-a.png`, `sheet-b.png`, `out/edu49/r1fix2/sheet.png` (B01-SH03, B04-SH03 final), `out/edu49/r1fix3/sheet.png` (540 px).
- Caption zone on changed shots (`--band 1180:1344 --x 120:888`, `out/logs/ep49-capzone.json`), mean/p95: pass `B01-SH02` .22/.25, `B03-SH02` .23/.35, `B03-SH03` .24/.36, `B04-SH03` .19/.20; over threshold `B01-SH03` .37/.55, `B05-SH03` .33/.38, `B05-SH04` .35/.36. Captions read on the sheets; Editor decides the `EC02` box at the draft cut.
- Checks: `node scripts/test.mjs` 493/497 (4 known failures: loudness, new-shot, render-inputs, segments), edu49 lead-height test passes; `tsc` errors only under `tests/`; eslint one pre-existing error (`BODY_C` unused in `sedan.ts`, also in HEAD).
- Open: F-02, F-04 to F-07 (needs boss). Not committed.


## Fix round R1, needs-boss rows (Boss, 2026-11-28)

- F-02 `B05-SH03`: own Friend hip `FRIEND_HIP_SH03` (kit driver hip +0.40 x, +0.04 y, +0.32 z: leaned forward and out to the window plane) through new `FriendState.hip` in `set-parking.ts`; over-Kong's-shoulder two-shot, f 1500, `cx` -200, push 2.45 -> 2.3 m, az -28 -> -32; `KONG_AT` [-0.7, 0, 1.45] (back three-quarter, cut at the shins). Kit `sedan.ts` `clearDriverWindow` now also skips the glass tint on that pane (window rolled down; EP49 is the only user). `set-parking.ts` sets the existing `bonnetBehind`: the bonnet top seen through the open window was painted over Friend's neck. Friend head crown -> chin about 245 px at f60 (crown 705, chin 953, column x 770), hairline -> chin 189 px; B pillar clear of the face on f0, 30, 60, 90, 111; the roof rail crosses the top of his hair.
- F-04 `B02-SH02`: far LEFT hand hangs behind his back (`w` [-0.03, -0.5, -0.09]), hidden by the torso; turn 65 -> 55 deg because at 60-75 deg the kit late-turn cloth (`quarterLate`, `cast.ts`) draws the far jacket half as a strip detached from the shirt with a background gap (kit bug, for dev-findings; not fixed here).
- F-05 `B05-SH02`: both hands `claw`, palm about 45 deg to the lens, fingers up, per side (LEFT palm turned further for the 20 deg body turn); leaf edge 12 px outside each wrist, so the fingers lie over the leaves and the wrist stays in the gap; hands show from f26 (slit open round them).
- F-06 `B05-SH02`: warm 0..1 now over f18-60; no full-frame warm washes over Kong; warm key via `tintPainter` mul on the figure; warm wash on the leaf masses only; the cool shade over him fades with (1 - warm). Hair mean luma (x 470-610, y 360-420): f30 32.0, f44 32.4, f60 32.5, f103 32.5 (within 2 % of f30).
- F-07 `B03-SH02`: f 1400, `cx` -80; skid 0.5 m across the picture (opening camera's screen right) over f0-12, `crouch` 0.5 and `lean` back 0.2 rad easing out f10-18; gasp-recoil from f10; talk open 0.45-1.0. Test `tests/edu49-plates.test.ts`: lead >= 640 px on every frame (min about 652) and skid >= 0.4 m. Skid travel on screen about 160 px (f0 -> f12).
- Captions: `captions.ts` untouched in this pass; the boss-apply check (32 cards, 0 below sx 1, `out/edu49/r1fix/capcheck-540.png`) stands. K15 sits over Kong's legs in `B03-SH02`, clear of the face; K29/K30 sit over Kong's back in `B05-SH03`, clear of both faces.
- Sound: the skid now lasts f0-12 (was f0-6); Ton/Editor check any skid or footstep cue at local f1 against it.
- Sheets viewed: `out/edu49/r1b4/sheet.png` + `crop-friend-f60.png` (B05-SH03), `out/edu49/r1b3/sheet-b0504.png` (B05-SH04 after the shared parking change), `out/edu49/r1b5/sheet.png` + `crop-f60.png` (B02-SH02), `out/edu49/r1b9/sheet.png` + `crop-hands-f60.png` (B05-SH02), `out/edu49/r1b7/sheet.png` + `out/edu49/r1b8/crop-skid.png` (B03-SH02). Before: `out/edu49/r1b0/sheet.png`.
- Checks: `tests/edu49-plates.test.ts` 6/6; `tsc` 13 errors, all under `tests/` (unchanged); eslint only the pre-existing `BODY_C` in `sedan.ts`; `scripts/context-map.py` exit 0.

### Anatomy and thumb record (R1 needs-boss)

- `anatomy check: B02-SH02 Kong (man-spiky): reads as standing thigh-up turned right, R arm shoulder -> elbow down -> forearm up-right -> point hand toward screen right; L arm hidden behind his back (only the shoulder line shows); AN01-AN15 ok; sheet out/edu49/r1b5/sheet.png, crop out/edu49/r1b5/crop-f60.png`
- `anatomy check: B03-SH02 Kong (man-spiky): reads as skidding right to a stop with knees bent and the torso leaning back, then standing and raising both hands to the shoulders, talking; weight between the feet; AN01-AN15 ok at sheet size (knees splay outward in the kit front crouch); sheet out/edu49/r1b7/sheet.png, crop out/edu49/r1b8/crop-skid.png`
- `anatomy check: B05-SH02 Kong (man-spiky): reads as standing thigh-up in the gap, both forearms up from bent elbows, hands gripping the leaf edges apart; wrists joined to the sleeves; AN01-AN15 ok; sheet out/edu49/r1b9/sheet.png, crop out/edu49/r1b9/crop-hands-f60.png`
- `anatomy check: B05-SH03 Kong (man-spiky): reads as standing back three-quarter in the foreground, arms hanging; AN01-AN15 ok; sheet out/edu49/r1b4/sheet.png`
- `anatomy check: B05-SH03 Friend (man-parted): reads as seated, leaning to the open driver window, head and shoulders at the sill, talking, arms below the sill (accepted departure); AN01-AN11 ok; crop out/edu49/r1b4/crop-friend-f60.png`
- `thumb check: B05-SH02 Kong RIGHT hand, claw, shows palm, fingers up: thumb screen right ok (handFacing f30/44/60/103 palm, right); LEFT hand, claw, shows palm, fingers up: thumb screen left ok (handFacing palm, left); crop out/edu49/r1b9/crop-hands-f60.png`
- `thumb check: B02-SH02 Kong RIGHT hand, point, shows edge (back up), fingers screen right: thumb tucked behind the index toward the wrist ok (handFacing f40/60 edge); LEFT hand hidden behind the torso; crop out/edu49/r1b5/crop-f60.png`
- Arm ratio not re-measured (kit `placeMidHand` bounds the elbow chain at 1.05-1.08 x bone).

### Open

- Kit late-turn far jacket strip (`cast.ts`, 60-75 deg): needs a kit fix and a dev-findings entry; EP49 avoids it at 55 deg.
- `B05-SH02` claw hands read as gripping at sheet size; Film's viewer check confirms they do not read as a "bear" pose.
- `B05-SH03` -> `B05-SH04`: Friend leans at the window in SH03 and sits back in SH04 (continuity for Film/Editor).
- `B03-SH02` Kong's face is still under dense mist; face about 180 px.
- Not run: caption-zone re-measure for the four shots, full-rate motion, sequence/seek pass (draft cut).

## W5.3 draft cut (Editor, 2026-11-28)

- Assembly: `EDU-EP49-SHORT` (1673 f) in `src/videos/edu-ep49/index.ts`, overlay `edu49`, mix `short/sound-mix.py`; frame map and gains in [edit-plan.md](short/edit-plan.md). Not committed.
- Captions: stroke alone on all 32 cards, no `EC02` box (360 px check `out/edu49/draft/capstills-360.png`). `src/painted/edu49/captions.ts` confirmed unchanged.
- Draft: `out/EDU-EP49-SHORT/clips/_draft_cut.mp4` (540x960, 1673 f, 55.77 s, -13.7 LUFS, true peak -1.0 dBFS); log `out/logs/ep49-draft-cut.log`. Store `projects/edu/EDU/draft-EDU-EP49-SHORT-W53/`.
- Review sheets (viewed): `out/edu49/draft/sheet-shots-1..3.png` (6 frames per shot), `sheet-cuts.png` (both sides of 16 cuts), `zoom1.png`, `zoom2.png`. Samples: `out/samples/edu49/EDU-EP49-SHORT/W5.3/` (17 + manifest).
- Seek: 12 frames rendered in forward and in shuffled order: no byte-identical PNGs, pixel difference mean <= 0.002 and max 8 of 255 (raster noise; `out/edu49/draft/seek-a|b`).
- Checks: `node scripts/test.mjs` 537/537; `tsc` errors only under `tests/`; `sound-cues.py` pass; `context-map.py` pass; eslint one old `any` in `src/videos/overlays.ts:30`.
- Mix: `mix-levels.py` 2 FAIL (`out/logs/ep49-mix-levels.log`): horn dV 6.3 and sting dV 10.1 against -6..3 peak rows, held by decisions S-01/S-02. Silence f1328-1337 measured -inf; bed -inf from f577.
- Cue sheet edits: `sources` gained `sound-mix.py`; `exempt` gained the two mix outputs. No cue, frame or gain field changed.
- W3.1 look PNGs were absent from this worktree and the store; re-rendered from `render-looks.sh r1` (current `looks.ts`) so the page builds. `store.py archive --project EDU-EP49` is rejected (series is `EDU`).
- Not done: listening, Studio, full-rate motion watched by eye, `caption-breaks.mjs` (cards are authored in code, no cue JSON). Node 22 is needed for `render.mjs` (shell default 20.19.4 lacks `fs.globSync`).

## R2 U-01 (with D-08): Friend at the car window, Kong's arms (Boss, 2026-11-28)

- Cause: `paintFigureAt` builds P01 arms with `poseFor(pose, def, g, u, view)`, which has no `sit`, so a seated figure gets the standing targets (elbow at 1.02 m, hand 0.76 m) over a seated shoulder at 0.92 m. Friend's upper arms ran up beside his jaw: the "two dark slivers". Measured with `bodyFrame`/`shoulderPoint`/`poseFor` (man-parted: seated hipV 0.402, shV 1.307 in card frame). The same gap applies to any seated `paintFigureAt` P01 in other episodes; not changed here (proposed kit item: let `paintFigureAt` pass `sit` to `poseFor`, opt-in).
- Fix (EP49-local; no shared module changed, `git diff src/painted/kit/` shows only the earlier `sedan.ts` F-01 work):
  - `set-parking.ts`: `FriendState.seatedArms` (front arms from `CAR_SEAT_HANDS.thighs` offsets hung from the seated `shoulderPoint`, P31 hands on the thighs, below the sill) and `FriendState.scale` (uniform card scale, hip kept on the seat). Both opt-in; only B05-SH03/SH04 call `paintParkingLot`.
  - `B05-SH03.ts`: `FRIEND_HIP_SH03` y +0.14 (was +0.04), `FRIEND_SCALE` 0.9: the 4-head card is 0.52 m from shoulder to crown and the open window about 0.4 m, so at scale 1 the shoulders sat under the sill with the crown at the roof. Kong: plain back view (`quarter` 35 removed): the back quarter laid the near sleeve over the dark side plane with its cap above the shoulder line.
  - `B05-SH04.ts` (D-08): same `FRIEND_HIP_SH03`, `FRIEND_SCALE`, `seatedArms`, `headCock -5` as SH03, so Friend's posture holds across the cut. Camera unchanged.
- Measurements (1080x1920, f60/f68): Friend face (hair top to chin) SH03 about 195 px (before about 220), SH04 about 71 px (before about 87; the 0.9 scale). Shoulder line above the sill: SH03 about 40 px, SH04 about 20 px (before: under the sill). Captions clear of faces: SH03 caption ink y about 1130-1312 vs Friend face 730-915 and Kong's head above 900; SH04 caption about 1244-1320 vs faces 620-830. Kong height SH04 unchanged.
- Coverage: SH03 f0, 30, 60, 90, 111 and SH04 f0, 34, 68, 100, 128 rendered with captions (`out/edu49/u01a/`), before frames `out/edu49/u01b/`; sheet `out/edu49/r3/after.png` (rows: before, after, then 2x arm/shoulder crops before/after: Friend SH03, Kong SH03, Friend SH04, Kong SH04). Other shots not re-rendered: no file they import changed.
- Elbow note ("เช็คการงอแขนหน่อยมันแปลก"): in before.png the odd bend was Friend's upper arm pointing up from the seated shoulder (the standing elbow target). After: Friend's arms hang from the shoulders and go below the sill (hidden by the door, visible part continuous); Kong's arms hang straight in both shots, wrist at crotch height, no visible elbow bend. Other shots' elbows were not inspected in this pass.
- anatomy check: B05-SH03 Friend: reads as a man seated at the open driver window, head on a short neck over a joined jacket shoulder line, both arms down from the shoulders behind the door; AN01-AN12 ok (AN09 weight on the seat; AN10 n/a, feet hidden); AN13-AN15 ok (forearm and elbows hidden below the sill; visible upper-arm caps continuous with the shoulders); sheet out/edu49/r3/after.png
- anatomy check: B05-SH04 Friend: reads as the same seated man at the same window, same posture as SH03; AN01-AN12 ok (AN10 n/a); AN13-AN15 ok (arms hidden below the sill); sheet out/edu49/r3/after.png
- anatomy check: B05-SH03 Kong: reads as a man standing with his back to us facing the car, arms hanging at his sides, hands at the hips; R arm screen right (back view); AN01-AN12 ok; AN13-AN15 ok (straight hang, no elbow bend shown, sleeve joins the shoulder); sheet out/edu49/r3/after.png
- anatomy check: B05-SH04 Kong: reads as a man standing stunned beside the car, arms hanging, head sagging; Kong crop before vs after PSNR 71 dB (no visible change; only Friend changed); AN01-AN12 ok; AN13-AN15 ok (straight hang, wrists at crotch, AN14); sheet out/edu49/r3/after.png
- thumb check: Kong both hands, round mittens at rest, no thumb drawn: ok (unchanged kit hang). Friend's hands hidden below the sill.
- Open: (1) D-08 "face larger in SH04": not done; Friend's face is smaller (71 px) because of the 0.9 scale; a larger face needs a tighter SH04 lens, which would crop the car ends of the tableau (Film's call). (2) SH03 hair crown touches the roof rail at f0-f111 (a few px clipped at the top); reads as the window frame. (3) Kit proposal above (seated `poseFor`).
- Tests: `tests/edu49-plates.test.ts` 6/6 pass (Node 22.18.0); `tsc --noEmit` errors only in `tests/` (pre-existing). No draft render, no audio touched.

## W5.3 re-cut R2 (Editor, 2026-11-28)

- Sound (`CUES-R2`, `short/sound-mix.py`): three files swapped (walk-relaxed `_03`, march-heavy `_03`, deadpan-drop `_02`), `ENV` entries for strut, horn and sting removed (only `AMB-FOREST` left); starts, `ADJ`, `MOVE`, master and voice ride unchanged. Voice mix byte-identical to R1.
- Mix: -13.7 LUFS, true peak -1.0 dBFS, LRA 2.4 (mix and draft cut). `sound-cues.py` pass (32 cues); `mix-levels.py` 0 FAIL (`out/logs/ep49-mix-levels.log`; R1 log `ep49-mix-levels-w53.log`), horn dV 2.6, sting dV 2.5; the same warnings as R1. Not listened.
- Store: stem `projects/edu/EDU-EP49/mix/EDU-EP49-SHORT-draft-stem-v2.wav` (lock updated, public name still `-v1`); draft `projects/edu/EDU/draft-EDU-EP49-SHORT-W53-R2/_draft_cut.mp4`.
- Draft cut: `out/logs/ep49-draft-cut-r2.log`; 2 of 17 segments repainted (`B05-SH03`, `B05-SH04`), 15 reused; 540x960, 1673 f. The 15 passed clip keys are unchanged; SH03 `08cca57262d27449` -> `f179bedfad5e9403`, SH04 `66c9101d3fd518aa` -> `e581c019d407b790`.
- Pixels against the W5.3 cut: identical on f0-1396. f1397-1431 (end of `B05-SH02`) differ slightly (mean up to 0.27 of 255, max 39) although its cached segment was reused: `renderSegmented` re-encodes the whole cut at crf 18, and the encoder looks ahead into the changed f1432. Compression noise, no source change.
- Checks: sheet `out/edu49/draft-r2/sheet-r2.png` (viewed: cuts at f1431/1432 and f1543/1544, SH03, SH04); forward vs shuffled full-size stills of f1432, 1488, 1543, 1544, 1600, 1672: mean difference <= 0.0024, max 15 of 255 (raster noise); `node scripts/test.mjs` 537/537; `tsc` 13 errors, all under `tests/`; `context-map.py` pass. Studio and full-rate playback not watched.
- Samples: `out/samples/edu49/EDU-EP49-SHORT/W5.3-R2/` (SH03 f1488, SH04 f1600, manifest).
- Page built, not published: `out/review-pages/EDU-EP49-SHORT/` (`changed` notes added to the SH03/SH04 rows).

## W6 delivery render (Editor, 2026-11-28)

- Command: `node scripts/render.mjs EDU-EP49-SHORT --rows=scripts/edu-series/ep49/short/review-rows.json --timeout=180000` (Node 22.18.0, gl angle). Gate: drafts passed 17 of 17. `store.py fetch` exit 1 only for missing files of other series (the-bloop, wendigo, world-fog; none EP49). `sound-cues.py` pass (32 cues); `mix-levels.py` 0 FAIL (`out/logs/ep49-w6-levels.log`).
- Output: `out/EDU-EP49-SHORT/EDU-EP49-SHORT.mp4` (= `_A_fade`), h264 1080x1920 30 fps, 1673 f, 55.766667 s, 21,405,158 bytes, AAC 48 kHz stereo; sha256 `ce58384f...d6`. Store `/Users/mangkornkatawong/ReelsStore/projects/edu/EDU/renders/EDU-EP49-SHORT/c115cd357d28-dirty-202611281810/EDU-EP49-SHORT.mp4`. Logs `out/logs/ep49-final.log`, `out/logs/render-render-2026-11-28T11-07-18-238Z-4f5f899f.jsonl`. One harmless `Target.closeTarget` page-close message after the export.
- Loudness: -14.0 LUFS, true peak -1.3 dBFS (ffmpeg ebur128), LRA 2.2. loudnorm ran in dynamic mode: per 1 s window the final is -0.8 to 0.0 dB against the draft cut (median -0.2); f1329-1337 is digital silence in both. Not listened.
- Picture: sheets viewed under `out/qa/edu49/final/EDU-EP49-SHORT/` (every second + f1672, 32 caption midpoints, both sides of 16 cuts, 17 shot samples); store `projects/edu/EDU/qa-EDU-EP49-SHORT-W6/`. No black frame (`blackdetect`), no missing or wrong card seen. Faint cards on cut frames are the EC05 first pop-in frame.
- Captions: 32 of 32 measured ink inside x 220-854, y 1114-1324 (safe x 120-888, bottom 1344). EC01 stroke only. `caption-zone.py` background-luma thresholds are for another episode's band and were not used as a gate.
- Seen, unchanged from the passed draft: `B05-SH01` cards K23-K24 sit over the lower edge of the phone map (K24 beside the parking marker); readable.
- Samples: `out/samples/edu49/EDU-EP49-SHORT/W6/` (17 + manifest), store `projects/edu/EDU/samples-EDU-EP49-SHORT-W6/`.
- Page: `out/review-pages/EDU-EP49-SHORT/` built (index.html + 7 media), not published.
- `src/videos/covers/` (Cover, parallel) appeared after the render had bundled: no cover stills in this render's folder or archive; `render.mjs <ID> --covers` adds them if wanted.

## W8.4 kit intake (Boss second pin, 2026-11-28)

- Filed (copies; `src/painted/edu49/`, `src/videos/edu-ep49/` and the shot files not edited): `src/painted/kit/motions-edu49.ts` (`point-ahead-quarter`, `skid-stop`, `part-bushes`, `turnedBody`); six `PL-EDU-49-*` plates (stills in the store, `projects/shared/KIT/plates/`); test `tests/edu49-kit.test.ts`.
- Skipped: people, outfits, animals (Kong = `man-spiky`, Friend = `man-parted`, unchanged; no animal); `hands49.tsx` figure paint and overlay, `fog49.ts` (first use, ENV-P01), set code (a finished set stays in its episode); `FriendState.seatedArms` (a workaround, see dev-findings).
- No figure posed or moved, so no new anatomy or thumb record; the plate stills repaint approved shots (records above).
- Viewed: `out/qa/edu49/intake-plates.png`, `out/qa/edu49/intake-kit-plates.png` (KIT-PLATES).
- Dev findings: `DF-20261128-quarter-far-jacket-detached`, `DF-20261128-paintfigureat-seated-arm-targets` (not fixed).
