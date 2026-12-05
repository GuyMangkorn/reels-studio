# EDU-EP63 build notes

## W3.1 look frames (Film, 2026-12-05)

Inputs: `EDU-EP63-BRIEF-R1` (look-frame list LF-BATH, LF-GYM, LF-STAIRS, LF-THIGH; no cast still listed), `EDU-EP63-BOARD-R1` shot blocks B01-SH01, B02-SH03, B03-SH02, B04-SH04, `EDU-EP63-ROWS-R1` (user passed 17/17, chat 2026-12-05), delivery `EDU-EP63-DELIVERY-R1`. Checkout `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files. No shot packet.

### Produced

- Code (look-defining prototypes; Boss hardens at W5.2): `src/painted/edu63/` `cast63.ts` (casts and costume details, world-metre helpers copied from `edu62/cast62.ts`: kit-intake candidate on this second use), `set-bath.ts`, `set-gym.ts`, `set-stairs.ts`, `set-thigh.ts`, `crew63.ts`, `look.tsx`, `look-index.ts` (standalone entry, `EDU63-LF-*`, not in Root). Render: `sh scripts/edu-series/ep63/short/render-looks.sh <v> [IDs]` (one Chrome via `scripts/stills.mjs`, `--gl=angle`, log `out/logs/edu63-looks-<v>.log`, anchors `LOOK63`; `CAPTION=0` for the caption-zone renders).
- Final round r1: `out/edu63/looks/r1/` `LF-BATH.png`, `LF-GYM.png`, `LF-STAIRS.png`, `LF-THIGH.png`; sheets `sheet-r1.png` (270 px, all four), `sheet-r1b.png` (LF-BATH after the rail fix, 400 px), `sheet-r1-crops.png` (Jae knee 2x, Jae head and phone, Pong grips, stair Pong); no-caption renders `out/edu63/looks/r1nc/`. All viewed after the last change. Iterations v1–v5 are scratch.
- Store: `python3 -I scripts/store.py archive --path out/ep63-looks-w31 --project EDU --kind previews` (16 files, log `out/logs/edu63-store-w31.log`), filed flat in `$REELS_STORE/projects/edu/EDU/previews/`: `LF-BATH.png`, `LF-GYM.png`, `LF-STAIRS.png`, `LF-THIGH.png`, `nc-LF-*.png`, `sheet-r1.png`, `sheet-r1b.png`, `sheet-r1-crops.png`, `c-*.png` (generic names; a later episode's `sheet-r1.png` would collide, open item 6).
- `short/review-rows.json` → `EDU-EP63-ROWS-R2` (previous R1): `looks` (four frames, Thai captions with the open notes) and beat `look` (B01 LF-BATH, B02 LF-GYM, B03 LF-STAIRS, B04 LF-THIGH, B05 LF-GYM). Page rebuilt locally with `scripts/storyboard-page/build.py` (exit 0, `out/review-pages/EDU-EP63-SHORT/`). Not published; review page: pending.
- Thumbnails TH-*-B/C not painted (look frames only). The frames are TH-*-A as written with the as-built changes below.

### As-built changes against BOARD-R1 (Film decisions, not user-approved)

| ID | Change | Reason |
| --- | --- | --- |
| LF63-01 | LF-GYM: Jae Muay holds the phone in her near LEFT hand; the far RIGHT arm is the forward counterweight | facing screen left her RIGHT arm is the far arm (hand-drawing section 1); the shot block's "RIGHT, near" contradicts it, and a phone at the far ear is hidden by the head. **Open for the user:** keep LEFT in profile shots, or keep RIGHT everywhere and accept no visible phone in B02-SH03 |
| LF63-02 | Cartoon "throne" toilet: tank and raised lid 1.35x (tank half-width 0.27, top 0.92; lid 0.52 × 0.88 m, top about 1.35 m); seat ring rx 0.19 → 0.23; seat height 0.40 and seat front z 0 unchanged | at real size Pong's crouched body hid the whole toilet from CAM-BATH-DOOR (v1); B01-SH02's hover-gap numbers still hold |
| LF63-03 | Bucket z 0.55 → 0.25, radius 0.13 → 0.11; shaker to the wall side of the basin; toothbrush cup z 0.55 → 0.30 | the bucket was the biggest shape in the foreground; the shaker sat behind Pong's RIGHT fist |
| LF63-04 | Jae's track jacket zipped (shirt and sleeves teal, no open `jacket`) | the open kit jacket hung behind her squat as a cape in profile (cf. DF-20261128-quarter-far-jacket-detached); magenta side stripes not painted (Boss) |
| LF63-05 | Stair upstand 0.25 → 0.45 m above the nosing line, with the concrete stringer (0.35 m under the nosing) and the void in shadow below it | from the board camera a 0.25 m upstand sat below both figures' projected feet (every foot showed, v3) |
| LF63-06 | CAM-THIGH-WIDE mid z 2.52 → 2.15, x 0.05 → 0.10, hy 900 → 790; cart front x −0.23, crew x −0.38 (rider), −0.12, 0.06 (carriers), 0.26, 0.46 (tapers) | crew was about 150 px and the cart off the left edge (v3); the caption covered the cart (v5) |
| LF63-07 | CAM-STAIRS-SIDE y 0.55 → 1.30, pitch 0 → −10, hy 760 → 700 | with the 0.45 m upstand the low lens hid every tread and nosing (no stair read, v4); from 1.30 m the far strip of each tread and its yellow nosing show and the feet stay hidden |
| LF63-08 | Towel rail gets a dark edge line; Pong's LEFT wrist target 0.04 m below / 0.03 m inside the grip point | the chrome rail vanished on the aqua tiles and the fist read as held in the air (r1 first pass) |
| LF63-09 | Rope bundles: three strand lines plus diagonal twist lines every 0.08 m (was 13 straight cords); hero puff colour and glow stronger | v3 read as striped planks or bacon, and the puff did not separate from the other bundles |
| LF63-10 | Headbands are a thin curved strip across the forehead (`paintHeadband`), not a kit hat | v1 flat bar read as a stick, v2 thick stroke as a beret; a kit headband hat kind is a Boss item |

### Measured (r1, 1080 × 1920; `LOOK63` anchors, log `out/logs/edu63-looks-r1.log`)

- LF-BATH: Pong 1,019 px (top y288, bottom y1307), head centre (540, 436), chin y591. Grips: sink (282, 723), rail wrist (870, 590); reach R 188 px, L 239 px vs arm 354 px. Lid top y483, tank top y708, seat front y1041. Lid about 300 px wide, about Pong's head width; lid, tank, bowl and pedestal together are larger than his head.
- LF-GYM: Jae Muay 843 px (top y764, bottom y1607), head (652, 925), chin y1094 (the chin is 34 px inside the line at y 1060; face centre above it). Pong 871 px (top y464), head (407, 573), chin y688. Kit numbers for her squat (profile squat 0.90, bend 0.30, `legs.ts`): hip about 0.236 m, knee about 0.247 m (hip at or below the knee), pelvis about 0.09 m behind the ankle.
- LF-STAIRS: Pong 678 px card (top y575, bottom y1253; about 640 px above the upstand line at y1218), head (315, 667), chin y763. Jae Muay 507 px (top y758), head (565, 834), chin y913. LEFT hand on the rail (296, 925) against the rail point (306, 920).
- LF-THIGH: crew 156–195 px (toy scale 0.15), heads y817–971; cart dome (84, 1063).
- `scripts/caption-zone.py --band 1090:1344` on `out/edu63/looks/r1nc/` (mean / p95 / pass): LF-BATH 0.689 / 0.852 / fail; LF-GYM 0.339 / 0.575 / fail; LF-STAIRS 0.593 / 0.863 / fail; LF-THIGH 0.567 / 0.896 / fail. Set detail (floor tiles, upstand, bundles) fills the band; the outline caption reads on all four at 270 px. Editor decides the backing at W5.

### Anatomy and hand records (sheets `out/edu63/looks/r1/sheet-r1.png`, `sheet-r1b.png`, `sheet-r1-crops.png`)

- Action lines: as the shot blocks, except LF-GYM JAE `holds a deep squat on the phone: weight on both feet, heels down, hips low behind the heels (squat 0.90), torso leaning forward (bend 0.30), LEFT hand holds the phone at her ear, RIGHT arm forward at shoulder height, looks ahead` (LF63-01).
- anatomy check: LF-BATH PONG: reads as a man in a long navy tee half-crouched in front of a big white toilet, knees bent apart, arms out to the sides, RIGHT fist on the basin top, LEFT fist on the towel rail, eyes shut in pain, boxers round the ankles; R arm: shoulder → elbow out and down to screen left → fist on the basin rim; L arm: shoulder → elbow out → fist on the rail; legs: hip → knees bent toward the lens → bare feet flat with a contact shadow; weight on both feet. AN01–AN07, AN09, AN10, AN13, AN15 ok (elbows round on the crop); AN14 n/a (both arms act). **Open:** AN11 eyes shut (`ouch`), so "looks down at the seat" does not show; AN08 strain is in the face only (front crouch has no torso pitch); the long tee still reads close to a short dress at 270 px (tee print added); AN12 n/a (still).
- anatomy check: LF-GYM JAE: reads as an old woman in a teal track top squatting very low with her torso forward, phone at her ear, one arm straight out in front, smiling; R arm (far): shoulder → straight forward → open mitten toward screen left at shoulder height; L arm (near): shoulder → elbow forward and up → fist with the phone at the ear; legs: hips low behind the heels → knees forward, folded, one round curve on the 2x crop → feet flat; weight on both feet. AN01–AN07, AN09 (pelvis behind the ankle, torso and arm forward over the feet), AN10, AN11, AN13–AN15 ok. **Open:** the forward arm reads low (her shoulder is low in the deep squat), it can read as reaching for Pong's foot; phone hand LEFT (LF63-01).
- anatomy check: LF-GYM PONG: reads as a young man in a lime tank and red headband standing in profile, flexing both arms, smug; arms: kit P22 fists up by the head; legs straight, feet on the mat; weight on both feet. AN01–AN11, AN13–AN15 ok.
- anatomy check: LF-STAIRS PONG: reads as a man in office clothes on the stairs facing up the flight, hunched, LEFT fist on the rail, RIGHT hand on his lower back, in pain; L arm (near): shoulder → elbow down and forward → fist on the rail; R arm (far): shoulder → elbow back → hand at the lower back past the hip; legs continuous down to the upstand edge (hidden-limb rule). AN01–AN07, AN09, AN11, AN13–AN15 ok; AN10 n/a (feet hidden by design, VD63-08). **Open:** "walking backwards" cannot be read in a still (acceptance needs the motion, draft cut).
- anatomy check: LF-STAIRS JAE: reads as an old woman walking down the stairs talking on the phone in her near RIGHT hand, LEFT arm hanging; legs mid-stride down to the upstand edge. AN01–AN07, AN09, AN11, AN13–AN15 ok; AN10 n/a (feet hidden). **Open:** no opposite arm swing (LEFT arm hangs, kit walk with an arm target).
- anatomy check: LF-THIGH CREW ×5: read as five tiny workers in yellow hard hats and navy coveralls: two walk in carrying cream tape rolls at the belly (P26), two stand with both arms up holding a tape strip to the swollen bundle, one sits on the orange toy cart. AN01–AN03, AN05–AN07 ok by picture at this size. **Open:** AN04 arm ratio not measured, AN15 not judged (limbs about 25 px wide), the rider's seat contact not checked.
- Hand lines: `PONG RIGHT hand, mitten fist on the rim, shows back, fingers screen down`; `PONG LEFT hand, mitten fist round the rail, shows back, fingers screen down`; `JAE LEFT hand (near, LF-GYM), mitten fist round the phone at the ear, shows back, fingers up`; `JAE RIGHT hand (far, LF-GYM), open mitten forward, shows back, fingers screen left`; LF-STAIRS as the shot block (PONG LEFT on the rail, RIGHT on the lower back; JAE RIGHT round the phone).
- thumb check: code `mittenThumbSide` values match the lines (Pong R fist −1, L fist +1; Jae R open −1, L fist +1; stair Pong L fist +1, R open −1); picture: thumb lobes not readable at mitten size (about 25–40 px), open.
- arm check: all arms `exact`; LF-BATH reach R 188 / L 239 px vs 354 px arm (bent, inside reach), LF-STAIRS rail reach 124 px vs 201 px; attached ok by picture on the crops; max ratio against `armBones` not measured per segment (open).

### Open items (viewer check, Boss, fix round)

1. Viewer check not run (this role cannot start a fresh film-apply). Coordinator: `scripts/viewer-check.py bundle` on `sheet-r1.png`, then publish the page (not published in this pass).
2. User question (LF63-01): Jae Muay's phone hand in profile shots.
3. LF-BATH: the tee reads close to a dress; the toilet reads mainly through the lid oval behind him and the pedestal between his legs. If the viewer fails it: TH-BATH-B (lens 0.10 m lower) or a slight three-quarter lens.
4. Boss dependencies: headband as a kit hat kind, Jae's magenta jacket stripes, figure-scale bare feet (skin-coloured shoes stand in), the blob (VD63-09, not painted), calendar (SH05, not painted), throb ring, crew walk-in motion, `shiver` on the hover, stair backward walk (kit walk reversed, not run).
5. Scene-sheet numbers at W5.1 need LF63-02, -05, -06, -07 (toilet size, upstand, both cameras) and LF63-01.
6. Store names are flat and generic in `projects/edu/EDU/previews/` (as EP62); a later archive of a same-named file would collide.

## W5.1 timed scene sheets (film-apply, 2026-12-05)

Inputs: `EDU-EP63-VOICE-R1` ([voice.md](short/voice.md), [voice-measure.json](short/voice-measure.json), 1636 f), `EDU-EP63-BOARD-R1`, 17 shot files, `EDU-EP63-ROWS-R2`, LF63-01..10 above, user decisions of 2026-12-05 (look frames approved as built; LF63-01 phone in the near LEFT hand in profile shots facing screen left; LF63-02, -05, -06, -07 as built; label from L02; no ending hold; siren cartoon-only). No shot packet.

### Produced

- `short/storyboard.md` → `EDU-EP63-BOARD-R3`, ready-for-dev with C1/C2 open: shot map with frame ranges (17 shots sum to 1636), cast/props table (LF63-01), sound cue sheet in frames, final Boss batches (K0 first, H hard 14 shots, E easy 3 shots), dependencies (Q1–Q5 closed, C1–C5 open), change log.
- `short/shots/*.md` (17): Range, line and card frames, shot-local Timing, Cue frames, Cut frame, Build line (existing W3.1 modules named), and the as-built numbers for B01-SH01 (LF-BATH measured), B02-SH03 (LF-GYM), B03-SH02 (LF-STAIRS), B04-SH04/SH05 (LF-THIGH camera).
- `short/review-rows.json` → `EDU-EP63-ROWS-R3` (`untimed: false`, `start`/`end` per shot, flags updated, LF-GYM caption decided). Page rebuilt locally only (`python3 -I scripts/storyboard-page/build.py`, exit 0, `out/review-pages/EDU-EP63-SHORT/`, log `out/logs/edu63-rows-r3-build.log`); not published; review page: pending.

### Method

Frames = round(s × 30) on the measure file's line starts; a cut sits 3 f before the next line's onset (EDU-EP62 convention); B01-SH01 → SH02 cuts at the comma gap inside L01 (1.97 s onset of "แต่"); the last shot ends on 1636. Anchor onsets inside a line with no gap are ±0.2 s ("est."); K18 and K23 card starts are ±6 f. The brief's "แค่คืบ" anchor (0.80 s) is interpolated and early: the energy gap 1.14–1.25 s puts "แค่" after f38.

### Conflicts and open items (none resolved by guess)

1. **C1 (needs film), B03-SH02:** L07 is 79 f; Jae Muay entering on "ลงบันได" (local 54) with a top-landing → tread 8 walk at 0.45 s a step does not fit and she must pass behind Pong inside the shot. Provisional fit in the block: already entering at the left edge at local 0, passes at local 70–79, end tread about 6.
2. **C2 (needs film), B05-SH01:** the brief's tread 7 → 10 path and 0.81 m dolly against a 0.45 s step cadence over 131 f (about 10 steps; 11 treads in the flight, Pong above her). Brief numbers left unchanged.
3. **C3, B01-SH01:** first cut at f56 (1.87 s, the comma), not at the brief's about 1.5 s; the push from frame 0 and K01 meet ER15. A cut at f44 would cut "แค่คืบ".
4. **C4, thigh camera:** LF63-06 gives only the mid frame; start/end of B04-SH04 (shifted by the mid change) and the end of B04-SH05 are picture estimates for Boss to confirm.
5. **C5:** lid/tank tops in B01-SH02/SH03, B03-SH01 are pinhole estimates; B03-SH02 end pose and the B03-SH03 / B05-SH01 cameras not re-projected after LF63-02/-05/-07.
6. Sound trims to meet cuts: `HORN-cocky` 10 f, `THUNDER-comic` 24 f, `RIMSHOT` 18 f (cymbal choked on the last frame).
7. Not run: viewer check (fresh invocation, coordinator), anatomy record lines (no frame rendered in this pass; the look-frame records above stand), task.md update (coordinator).

### Conflict pass (Film, 2026-12-05): C1, C2, C3, C5 resolved; BOARD-R3 amended in place, ready-for-dev

Method: scratch Python port of `src/painted/kit/ycam.ts` (`camSpace`/`camToPicture`, not committed; session scratchpad `/private/tmp/claude-501/s/466483426768/scratchpad/proj63.py` and `b05.py`, not kept), figure heights calibrated on the LF-STAIRS r1 measured mid frame (camera x 1.375, Pong tread 4, Jae Muay tread 6; Pong top 1.76 / head 1.54 / chin 1.30 m above his tread, head 0.10 m up-flight; Jae Muay top 1.56 / head 1.34 / chin 1.10 m). The look log's "upstand line y1218" reproduces exactly with the old 0.25 m formula (`look.tsx` `upstandTop` still uses `-0.63x + 0.25`); the as-built `paintStairsNear` line runs (0,0) → (2.97, −2.04) + 0.45, about y1175 at Pong's column.

- **C1 (B03-SH02):** projected the provisional fit (0.45 s from frame 0): her head is still 22 px behind his at local 74, no pass. Pong taking two steps leaves her level with him at the cut; an entry on "ลงบันได" fails at any pace. Taken: entry on frame 0 at the top left, 0.33 s (10 f) steps, top landing → tread 8; head behind his at local 30–44 (on "ถอยหลัง"), 91 px ahead at local 54, about 220 px (two treads) at local 74. Camera, cut, Pong unchanged.
- **C2 (B05-SH01):** 0.6 s (18 f) talking stroll, tread 8/9 → bottom landing at local 57 → landing; constant 1.85 m camera track (4.100, −0.166, 0) → (4.955, −0.704, 0) → (6.576, −0.704, 0), hy 860 (brief camera put her chin at about y1219 and Pong's rail hand off the left edge); Pong held on tread 6, knee dip on "รอบหน้า", no step.
- **C3:** confirmed the comma cut f56 (ER15.3 "cuts or the camera moves"; push from frame 0).
- **C5 (stairs):** B03-SH02 start/end re-projected (faces above y 1060; Pong's feet hidden; Jae Muay's shoe tops show by about 55 px at the end, about 36 px in the approved look frame; fallback z −0.05); B03-SH03 camera stands (upstand a lower-right wedge from about (1069, 1502) to (860, 1616)); B05-SH01 new camera. Bath lid/tank tops stay with Boss.
- Files: `short/storyboard.md` (status, index, shot map, cast, cue sheet, C1–C5, change log), `short/shots/B03-SH02.md`, `B05-SH01.md`, `B03-SH03.md` (camera note), `B01-SH01.md` (C3 note), `short/review-rows.json` (ROWS-R3 in place: B01-SH01 flag, B03-SH02 and B05-SH01 seen/sound/flag). Page rebuilt locally (exit 0, log `out/logs/edu63-rows-r3-conflicts-build.log`); not published; review page: pending.
- Not changed: `short/film-brief.md` (BRIEF-R1 set-plan lines for the stair paths and the 0.45 s Jae Muay cadence are superseded by the amended blocks; the scene sheets win). No frame rendered, so no new anatomy record lines.

## W5.2 Boss K0 kit proof (2026-12-05)

Inputs: `EDU-EP63-BOARD-R3` (ready-for-dev, 1636 f), shot files B01-SH02/SH03, B02-SH01/SH03, B03-SH01/SH02, B04-SH01/SH03/SH04, B05-SH01/SH02/SH03, LF63-01..10, the Conflict pass. Checkout `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files. Kit (`src/painted/kit`) not touched (frozen after the look lock); EP62 `climb62.ts` imported, not edited. No full renders; stills only (`render-shots.sh`, one Chrome, `--gl=angle`), logs `out/logs/edu63-shots-k0v{1,2,3}.log`, tsc clean on `src/painted/edu63` (log `out/logs/edu63-k0-tsc.log`; the 13 errors are pre-existing in `tests/`).

### Built (exists-unintegrated: proofs only, no shot file written)

- Registries (written once): `shots63.ts` (17 entries = shot map, `Pic63`, clocks, `keysAt`, `labelAt` f112), `registry63.ts`, 17 placeholders `shots/<SHOT>.ts` (H and E replace their own), `shots-index.tsx` (`EDU63S-<shot>`), `frame63.tsx` (shared layers; both entries call registerRoot). The replay grade (`grade63.tsx`, H) is not wired yet: H wraps it in `frame63.tsx`.
- `motion63.ts`: `rope-lower` (`ropeLower`), `point-own-legs` (`pointOwnLegs`, `pointK`), `hand-on-back` (`handOnBack`), `eye-roll` (`eyeRoll`), squats (`jaeCrouchB0201`, `pongBob`, `jaeSideSquat`, `jaeCycle`), stair walks on SET-STAIRS (`stairWalk`, `walkAt`; `PONG_BACK_B0302` backward, `JAE_TROT_B0302` 10 f, `JAE_STROLL_B0501` 18 f with flat landing steps), `railGrip`, `worldArm` (3D two-bone from the posed shoulder), `crewAt` (crew walk-in and cart).
- `blob63.ts` (LACTIC blob, `blobB0401` schedule, planted-foot toddle), `bubble63.ts` (magnifier bubble, `thighMid`, `frayB0403`), `cast63.ts` `HEADBAND` hat-kind parts (identical picture to LF63-10), `paintTrackStripes`, `paintBareToes`.
- Proofs `k0-proof63.ts` + `k0-index.tsx` (`EDU63K-K0-*`, label `K0-... -> <SHOT> K0 proof`): BATH-CAMS, ROPE, SQUAT-FRONT, SQUAT-SIDE (runs to local 129 to show the rise), POINT, EYEROLL, STAIRS, STAIRS-LOW, BLOB, BUBBLE, CREW.

### Sheets (viewed after the last change)

Store `$REELS_STORE/projects/edu/EDU/previews/EP63-K0/`: `K0-v1_bath-rope.png`, `K0-v1_blob-bubble-crew.png`, `K0-v1_squat.png`, `K0-v2_stairs-low-gym.png`, `K0-v3_stairs-point-rope.png` (the last carries 2x rope-grip crops). Frames `out/edu63/shots/k0v{1,2,3}/` (scratch).

### Measured

- **C5 bath tops (CONFIRMED at the first plates):** B01-SH01 f0 lid y483, tank y708, seat front y1041 (= LF-BATH). B01-SH03 start lid (540, 666), tank y949, seat front y1518; end lid y664, tank y961, seat y1571 (sheet est. lid y823: 157 px higher). B01-SH02 lid top (97, -221) off the top edge, tank (148, 282) (est. x37 y478), seat front (785, 944) (= sheet). B03-SH01 start lid (82, 622), tank (106, 854), seat front (399, 1158); end lid (70, 617), tank (94, 855) (est. lid y752, cistern y944).
- **C4 thigh camera:** start (0.05, 0.10, 2.23): hero bundle (508, 853), no crew yet (fine). Mid (local 60) cart dome (85, 1044) = look frame (84, 1063). End (0.15, 0.10, 2.08): dome (29, 1092), the cart half off the left edge and the dome on the band top; crew 150-204 px. Not confirmed as written: end x 0.15 cuts the cart (option: end x 0.10, as the mid). B04-SH05 start = this end, so the same applies.
- Lead and faces: stairs Pong 625-664 px (min, ok), chin 745-935; Jae Muay chin 579-1022 (above 1060). STAIRS-LOW Jae Muay 1412-1455 px, head (783, 868) -> (686, 941), chin 1082 -> 1150; Pong 1179 -> 606 px. B02-SH01 Jae Muay 681 -> 416 px at crouch 0.90, chin 1191; Pong 762-767. B02-SH03 Jae Muay 822-866 px, chin 1085-1103. B05-SH03 Jae Muay 778-800 px, chin 1266-1281. B04-SH01 Pong 1198-1244, blob 106-163 px. B04-SH03 Pong 1149-1294; bubble centre (471, 842) -> (527, 943), rim bottom 958 -> 1059. B03-SH01 Pong 863-914; hip 0.62 -> 0.49 m (sheet ok).
- Planted-foot slide (stairs, 3D gait): 0.000 m in world on every sampled pair inside a plant (Pong RIGHT (0.98, -0.68) f30/40/50, LEFT (0.66, -0.51) f10/20/30). Blob toddle: feet land at fixed world x (engine), not pixel-measured. Crew: kit walk phase = distance / 0.165 m cycle (kit relation), not pixel-measured.
- Feet behind the upstand (B03-SH02): Pong's foot 34-86 px below the upstand top (hidden); Jae Muay's shoe ground point 19-36 px above it from local 60 (shoe tops show, as the accepted look).
- Pass (B03-SH02): head dx Jae - Pong -219 (f0), -26 (f20), +16 (f30), +45 (f40), +95 (f50), +247 (f78): she passes about 5-8 f earlier than the sheet's local 30-44.
- Arms: `point-own-legs` ratio 1.00 (`ik2`); stair arms by `worldArm` IK (bone exact); rope reach R 257-306 / L 273-283 px vs arm 295-303 px (R 1.01 at local 93: the kit clamps, grip may miss by about 3 px).

### Anatomy and hand records (K0 proofs; sheets above)

- anatomy check: K0-STAIRS -> B03-SH02 PONG: reads as a man in office clothes backing down the stairs facing up the flight, LEFT fist on the rail, RIGHT hand behind on his lower back, leaning forward; L arm (near): shoulder -> elbow down -> fist on the rail; R arm (far): shoulder -> elbow back -> hand at the lower back; legs: hip -> knee toward the facing -> feet behind the upstand; weight on the lower planted foot. AN01-AN07, AN09, AN11, AN13-AN15 ok; AN10 feet hidden by design; AN12 ok on the 10 f sheet (v2 far arm fling fixed in v3); AN08 effort in the lean and face.
- anatomy check: K0-STAIRS -> B03-SH02 JAE: reads as an old woman trotting down the stairs on the phone; R arm (near): P20 phone at the ear; L arm: swings opposite the legs; legs alternate one tread per step. AN01-AN07, AN09-AN15 ok; shoe tops show (accepted look).
- anatomy check: K0-STAIRS-LOW -> B05-SH01 JAE: reads as an old woman walking toward the lens talking, phone at the chest (P10), LEFT arm swinging; feet below frame. AN01-AN09, AN11, AN13-AN15 ok; AN10 n/a (feet out of frame). PONG (back): reads as a man stuck on the stairs from behind, LEFT hand on the rail, RIGHT hand on his lower back, knees dipping; AN01-AN11, AN13-AN15 ok.
- anatomy check: K0-ROPE -> B03-SH01 PONG: reads as a man leaning back in a squat hauling himself down on a rope, hands alternating on it; arms: shoulder -> elbow down -> fists on the rope; legs: hip -> knees forward -> bare feet flat; weight on both feet, pelvis behind the feet against the rope. AN01-AN10, AN12, AN13-AN15 ok; AN11 eyes on the handle (look set), not readable at 270 px.
- anatomy check: K0-SQUAT-FRONT -> B02-SH01 JAE: reads as an old woman sinking into a deep squat on the phone; AN01-AN15 ok except **AN14 open**: the LEFT arm forward toward the lens (toCam) reads as a hand at the chest. PONG: hands on hips bobbing, AN01-AN15 ok.
- anatomy check: K0-SQUAT-SIDE -> B02-SH03 JAE: reads as a deep squat in profile then standing up, phone at the ear, far arm forward lowering as she rises; hips stay behind the heels, knees one round curve; AN01-AN15 ok; forward arm still reads low in the squat (LF open item stands).
- anatomy check: K0-POINT -> B05-SH02 PONG: reads as a man standing with hands moving from his hips to the front of his thighs, elbows out; AN01-AN15 ok (ratio 1.00). **Open:** at mitten scale the point reads as hands on the thighs, no index finger (UT14).
- anatomy check: K0-EYEROLL -> B05-SH03 JAE: reads as an old woman in a deep squat looking up, unimpressed; AN01-AN15 ok. **Open:** the roll reads as "looks up" (pupils up, lids open); v1 half lids read as shut.
- anatomy check: K0-BUBBLE -> B04-SH03 PONG: reads as a man in profile doing one squat, hands on hips, a lens on his thigh; AN01-AN15 ok; Jae Muay mostly hidden behind him (sheet staging).
- anatomy check: K0-CREW -> B04-SH04 CREW x5: read as tiny workers trotting in behind an orange cart, two then reaching up; AN01-AN03, AN05-AN07 ok by picture; **AN04, AN15 open** (25 px limbs); **AN12 open**: tapers switch carry -> reach in one frame 3 f after arriving (paintCrew has no blend).
- anatomy check: K0-BLOB -> B04-SH01 LACTIC: a creature, not a person or four-legged animal; reads as a small yellow blob peeking out, hopping down with a suitcase, waving, toddling left; feet alternate (planted).
- Hand lines: `PONG LEFT hand (near, B03-SH02), mitten fist on the rail, shows back, fingers screen left-down` (code +1 = mittenThumbSide('left','back')); `PONG RIGHT hand (far), open mitten on the lower back, shows back/edge` (-1); `PONG RIGHT/LEFT (B05-SH02 point), open mitten, shows back, fingers down` (-1 / +1); rope fists `mittenThumbSide(side,'back')`. thumb check: code matches the lines; picture thumb lobes not readable at mitten size (open, as LF).

### Conflicts with the board (not edited; for Film)

1. B03-SH01 hand line names the LEFT hand near; facing screen right (+z, lens looking +x) his RIGHT arm is near (hand-drawing section 1, as B04-SH03). Built RIGHT near.
2. B04-SH01: the thigh point (-0.33, 0.45, 0.10) projects at y about 1370 from the start camera (hy 700, y 1.40, f 1500), not y1135: the blob on the thigh sits in the caption band (top 1192-1267, ground 1345-1373). Needs a camera or blob-height change.
3. B05-SH03: at crouch 0.90 Jae Muay's chin is y1266-1281 (sheet face y863): her face is in the caption band.
4. B02-SH01: Jae Muay 416 px at the bottom (sheet >= 500), chin y1191 (sheet face y804-967).
5. B05-SH01: with the gait's own pelvis (8 steps, last landing at local 129) her head drifts (783, 868) -> (686, 941) under Film's camera knots; H should drive the camera from `walkAt` (pelvis + (1.85, 1.336)) to hold her head.
6. C4: end camera x 0.15 cuts the cart (above).
7. B04-SH04: with the cart keys used here the cart enters the frame at about local 28, not 23 (H tunes `crewAt` keys).
8. B01-SH02 CAM-BATH-PROFILE close: the throne lid renders as a thin white slab running off the top edge (lid top y -221); set-bath in that lens needs H/E review.

### Open items (Boss, H, E)

- Per-thread fray in `set-thigh.ts` (H): the bubble steps the bundle's `fray` amount (4 steps 0.5 -> 1.0), not one thread per step.
- Crew carry -> reach blend (`crew63.ts`, H). Rope regrip at local 93: R reach 1.01.
- Kit-intake candidates (KIT-P01, after the episode ships): `HEADBAND` as HatKind `headband`, the x-flight stair gait and `worldArm` (third use of the EP62 gait), `hand-on-back`, `rope-lower`, `point-own-legs`, `eye-roll`, LACTIC blob.
- Not verified: Studio seek/scrub (stills only), determinism double-render, sound, captions, any shot file (none written), full-sequence or neighbour boundaries.

## K0 conflict pass (Film, 2026-12-05)

Inputs: Boss W5.2 K0 measured numbers and sheets (`$REELS_STORE/projects/edu/EDU/previews/EP63-K0/`, viewed: `K0-v1_bath-rope.png`, `K0-v1_squat.png`, `K0-v1_blob-bubble-crew.png`). No new scratch port: re-frames use exact pitch-0 lens maps of the K0 numbers (horizon shift y′ = y + Δhy; lens change y′ = hy′ + (f′/f)(y − hy)); the B04-SH01 floor hop and the B04-SH04 end dome are labelled pinhole estimates. BOARD-R3 amended in place; ranges, cuts, total 1636 f unchanged.

- K0-1 B03-SH01: RIGHT hand near, LEFT far (as built). K0-2 B04-SH01: f 1350, hy 440 → 500, hop to (−0.30, 0, 0.60); blob ground on the thigh y1046 → ≈1030, floor blob top ≈ y1420 (est.), Pong head top ≈ y170. K0-3 B05-SH03: hy 520, chin y1026–1041, crouch 0.90 kept. K0-4 B02-SH01 + B05-SH02: hy 610, Jae Muay chin ≈ y1041, 416 px recorded (Pong carries the lead rule). K0-5 B05-SH01: follow camera on the `walkAt` pelvis + (1.85, 1.336), bob smoothed over 18 f. K0-6/C4: B04-SH04 truck to the look frame at local 60 then push to (0.10, 0.10, 2.08); B04-SH05 start x 0.10. K0-7: cart dome enters at local 23 ±2 f. K0-8: B01-SH02 lens kept, lid/pedestal side silhouettes for Boss H in `set-bath.ts`.
- Files: `short/storyboard.md` (status, index, shot map, C4/C5, K0-1–K0-8, change log), shots B01-SH02, B02-SH01, B03-SH01, B04-SH01, B04-SH04, B04-SH05, B05-SH01, B05-SH02, B05-SH03, `short/review-rows.json` (ROWS-R3 in place). Page rebuilt locally, exit 0, log `out/logs/edu63-rows-r3-k0-build.log`; not published; review page: pending.
- No frame rendered in this pass, so no new anatomy record lines; every re-framed figure must be re-checked (anatomy-check, measured chins and blob heights) on Boss H's plates.

## W5.2 Boss easy batch E (2026-12-05): B04-SH02, B04-SH05

Files: `src/painted/edu63/shots/B04-SH02.ts`, `B04-SH05.ts` (only these; sets, crew, registries, grade, frame untouched). Stills only (`render-shots.sh` e1-e3, logs `out/logs/edu63-shots-e*.log`), no full render, tsc clean for both files. Sheets (store `previews/EP63-E/`): `E-B04-SH02_e3.png` (local 0, 6, 15, 54, 65, 80, 104), `E-B04-SH05_e3.png` (0, 26, 40, 68, 74, 91).
- B04-SH02: CAM-THIGH-PUSH as written, ease in-out 0-105; jolt local 3-15 as a camera rise of 0.06 m and back (camera shift, so nearer planes move more than the far wash: not an identical 0.06 on every plane). Five threads at local 51/58/65/72/79 (own ink curls 0.13-0.19 m, rising from the bundle's top edge at the staged x, not lying on its face, spring with a small overshoot); the set's built-in top-edge cords (`fray`) ramp 0 -> 1 with them. Frame 104 holds the five threads; "one frayed cord" close is the 1.6 m end of the push, not a separate crop.
- B04-SH05: CAM-THIGH-WIDE (0.10, 0.10, 2.08) -> (0.40, 0.22, 1.60) over local 0-91, hero 0.25 -> 0.265 (26) -> 0.28 (68), puff 1 (SH04 end), glow wash pulses at 28, 70 and the big slow one peaking at 74. Calendar (0.55, 0.30, 0.05) on a cord loop, digits as hand strokes 1 -> 2 (26) -> 3 (68), torn page falls 12 f. Crew: cup sitter on the cart edge (P19, cup drawn from the hand anchor), yawner (P01 sleepy, gape 0 -> 1 over 22-40, shut by 62), three patchers (static P26 with tape rolls).
- Measured: calendar centre (850, 652) f0 -> (710, 705) at local 60 -> (675, 718) f91 (above y 1060); digit height about 70 px at f91 (readable on the 270 px sheet). Crew heights f0 -> f91: sitter 162 -> about 219 px, yawner 201 -> 271, patchers 239-274 px. caption-zone band 1090:1344: mean 0.50-0.55, p95 0.896, pass false on every frame (the lower bundle and crew road fill the band, as the LF-THIGH look; no text or subject that matters there).
- Anatomy check: B04-SH05 CREW sitter: reads as a toy worker sitting on the cart edge sipping a cup; R arm (right-facing view): shoulder -> elbow raised -> hand at the mouth with a cup; weight on the seat; AN01-AN07 ok by picture, AN04/AN15 not readable at 160 px (open as K0). CREW yawner: reads as a worker standing, mouth open in a yawn with half lids, hand low; ok. CREW patchers x3: read as workers standing, one arm out holding a tape roll; static by brief.
- Hand line: `CREW RIGHT hand round the cup, shows back` is the pose-sheet P19 hand; the cup is a small painted tumbler, not a 3D prop; thumb lobe not readable at mitten size.
- Open: the cup reads small (about 6 px) at the start camera; the crew stands upright on the tilted road (as K0 LF-THIGH); thread colour renders greyer than the cream-pink asked (ink pass); the F18 hand `faceState` yawn is picture-checked at one crop only; `THREAD-ping`, `CAL-flip` cues are Editor's.
- Not verified: Studio seek, determinism double-render, boundary with SH03/SH04 (SH05 start cart is half off the left edge, per K0-6), sound, captions.

## W5.2 Boss H2 GYM (2026-12-05): B02-SH01, B02-SH02, B02-SH03, B05-SH02, B05-SH03

Inputs: `EDU-EP63-BOARD-R3` (ready-for-dev, K0-1..K0-8), shot files of the five shots, W5.2 K0 notes and K0 proofs, user 2026-12-05 (phone in Jae Muay's near LEFT hand in profile facing screen left). No shot packet: `scripts/shot-packet.mjs scripts/edu-series/ep63/short <shots>` returns "no shot blocks found" for this board layout (shot files under `short/shots/`); worked from the five shot files. Stills only (`render-shots.sh`, one Chrome, `--gl=angle`), logs `out/logs/edu63-shots-h2v{1,2,3,4}.log`; `tsc` clean on `src/painted/edu63`. Not edited: kit, set-bath/stairs/thigh, grade63, frame63, crew63, blob63, bubble63, shots63, registry63, shots-index, motion63, storyboard and shot md files.

### Built (exists-unintegrated: shot files, no timeline yet)

- `shots/B02-SH01.ts`: CAM-GYM-MIRROR hy 610 (K0-4), Pong `pongBob` with P09, Jae Muay `jaeCrouchB0201` to 0.90 at local 73, phone murmur flap, eyes half. Also exports the mirror-frame staging the other gym shots import: `camMirror`, `pongFront`, `jaeFront`, `hungArms`, `jaeHeld`, `murmur`, `jaeArmRatio`.
- `shots/B02-SH02.ts`: CAM-GYM-MIRROR-PONG hy 700; bobs (bottoms 10, 28), upright 40, dip on "กรดแลคติก" 66-77, `poseMix` P09 -> P22 flex 77-96 with overshoot (k 1.06) settling at 104, fists show the curled fingers (palm side), `laugh` from 99, grin after the line. Lip-sync from a voice envelope (`ENV_L04`, `scripts/mouth-envelope.mjs` on the locked narration) with a 3-frame syllable flutter (`voiceOpen`).
- `shots/B02-SH03.ts`: CAM-GYM-SIDE as K0 (hy 760), squat 0.90 + bend 0.30, rise from 85, near LEFT phone hand (LF63-01), far RIGHT arm forward; Pong P22 bob on "นะลูก"; `ENV_L05` lip-sync from local 3.
- `shots/B05-SH02.ts`: same camera line as B02-SH01 over 164 f (VD63-13), Pong bobs -> `point-own-legs` (lands 58), chest out 101 (`rise`), chin up 118 (`headPitch` -0.22); `ENV_L16` lip-sync from local 39; Jae Muay `jaeCycle` (K0 keys), mouth murmurs only under the narrator (local < 39) and stays shut while Pong speaks (speaker rule).
- `shots/B05-SH03.ts`: CAM-GYM-MIRROR-JAE hy 520 (K0-3), crouch 0.90 held, LEFT arm out 0.17 m so the hand stays in frame, `eyeRollFace` (below).
- `set-gym.ts`: unchanged (the set needed no change for these cameras).

### Faults found and fixed

1. **P20 phone hand left at the standing ear in a crouch (AN04/AN07)**: the kit's standing front pose table hangs from the standing shoulder, so at crouch 0.90 Jae Muay's RIGHT hand stayed at the standing ear with the arm stretched far above her head (also on the K0 SQUAT-FRONT / EYEROLL sheets). Fix: `hungArms` re-hangs each pose arm from the crouched shoulder (same offset). Same fault and fix for Pong's P09 hands on hips while bobbing (hands rose to the chest, elbows up; AN05). Kit-level candidate: `paintFigureAt` front poses + `crouch` (Boss kit item after the episode; kit frozen now).
2. **K0 AN14 open (front LEFT arm read as a hand at the chest)**: the balance arm now goes out to the side and a little forward at shoulder height (wrist 0.27 m out, 0.03 m below the shoulder; 0.17 m in the B05-SH03 close).
3. **K0 eye-roll read as "looks up"**: the kit `look` eye moves the iris only 0.04 head units per look unit, so look y -1 left the iris centred (v2 crop). Now look y -2.6 pushes the iris into the upper lid (clamped: top of the iris hidden, white below), after a sideways sweep (look x up to 1.36 at local 20), lids lowered by squint 0.25, head tipped a little down and aside (`nod` 0.05, `headCock` -0.07), mouth and brow flat. Reads as a bored roll on the 2x crop and at 270 px.

### Sheets (viewed after the last change)

Store `$REELS_STORE/projects/edu/EDU/previews/EP63-H2/`: `H2v4-B02-SH01_SH02.png` (B01-SH03 last frame -> B02-SH01 0/8/30/53/73/97 -> B02-SH02 0/10/28/40/68/77/88/99/117/143/149), `H2v4-B02-SH03.png` (0/3/26/45/62/69/75/85/90 -> B03-SH01 f0), `H2v4-B05-SH02_SH03.png` (B05-SH01 f130 -> B05-SH02 0/8/23/38/46/52/58/101/118/128/157/163 -> B05-SH03 0/11/20/26/32/38/57), `H2v3-B05-SH03_eye-crops-2x.png` (f0/16/20/26/32/57), `H2v2-knee-point-crops-2x.png` (B02-SH03 f45 side knee, B02-SH01 f73 front knee, B05-SH02 f58 point), `H2v2-mirror-B02-SH01.png`. Frames `out/edu63/shots/h2v{1..4}/` (scratch).

### Measured (log `out/logs/edu63-shots-h2v4.log`, `SHOT63` lines)

- B02-SH01: Pong 629-775 px (762-767 standing), chin 658-802; Jae Muay 681 -> 416 px, chin 745 -> 1041 (bottom, local 73) / 1044 (local 97). Height gap on "วัยหกสิบ": Jae top y836 vs Pong's lowest-bob top y599 = **237 px** (>= 150). LEFT balance arm drawn 0.64 x bone (AN04 ok, under 1.05).
- B02-SH02: Pong 971-993 px in the bobs, 1198 standing, 1247-1262 flexed (top 438, feet y1695); chin 756-990 (above 1060 every frame).
- B02-SH03: Jae Muay 822-875 px, chin **1085-1103** (25-43 px inside the y1060 line; the face centre y925 is above it; same as the user-approved LF-GYM r1, chin 1094); Pong 856-887 px, chin 686-711. Arms: near LEFT 0.96 x bone, far RIGHT 0.89-0.92.
- B05-SH02: Pong 628-818 px, chin 644-798; Jae Muay 404-706 px, chin 750-1030. Point arm ratio 1.00. Frame vs B02-SH01: same start camera and set code (landmarks identical at local 0; the push then runs over 164 f instead of 98).
- B05-SH03: Jae Muay 778-795 px, chin **1026-1046** (above 1060 every sampled frame). Pong cut by the left edge (hand x42-74, y825-834).
- Caption band 1090-1344 (`caption-zone.py --band 1090:1344`, default outline thresholds 0.25 / 0.40): B02-SH01 f73 mean 0.343 p95 0.574; B02-SH02 f117 0.254 / 0.813; B02-SH03 f45 0.339 / 0.575; B05-SH02 f58 0.349 / 0.572; B05-SH03 f57 0.338 / 0.574: all fail the outline-caption thresholds (dark floor with mats, towel and shoes in the band); fine only if Editor's caption style carries its own card/shade. Editor item.
- Determinism: B02-SH03 f45 rendered in two sessions (h2v2, h2v4): max channel diff 6/255, PSNR 76.0 (session noise, DF-20261030).

### Anatomy and hand records (sheets above)

- anatomy check: B02-SH01 PONG: reads as a man bobbing in shallow squats with both hands on his hips, looking at the lens; arms: shoulder -> elbow out -> hand on the hip both sides; legs: knees toward the lens, feet flat on the grey mat; weight on both feet. AN01-AN15 ok.
- anatomy check: B02-SH01 JAE: reads as an old woman sinking slowly into a deep squat, phone at her ear, other arm out for balance; R arm: shoulder -> elbow up -> hand at the ear with the phone (follows the crouch); L arm: shoulder -> elbow soft -> open hand out at shoulder height; legs: knees out and toward the lens, heels down, contact shadow; weight on both feet. AN01, AN03-AN15 ok; **AN02 open (minor)**: the LEFT arm draws at 0.64 x bone with no hand enlargement; it reads as an arm out with a soft elbow, viewer check.
- anatomy check: B02-SH02 PONG: reads as a man bobbing twice, standing, then popping into a double-biceps flex and laughing; arms: hips -> both fists rise beside the head, elbows at shoulder height, symmetric (AN02 ok); legs straight, feet flat; weight on both feet. AN01-AN15 ok; AN12 ok (P09 -> P22 blend in 19 f, one chain).
- anatomy check: B02-SH03 JAE: reads as an old woman holding a deep side squat talking on the phone, then starting to rise; L arm (near): shoulder -> elbow forward-down -> fist with the phone at the ear; R arm (far): straight forward at shoulder height; legs: hip at or below the knee and behind the heels (kit squat 0.90 + bend 0.30: hip about 0.236 m, knee about 0.247 m, LF-GYM numbers; picture hip y1434 over ground y1607), knees one round curve on the 2x crop (AN15), heels down (AN10); pelvis-torso-arm balanced over the feet (AN09). AN01-AN15 ok.
- anatomy check: B02-SH03 PONG: reads as a man in profile holding his flex with one small bob; AN01-AN15 ok.
- anatomy check: B05-SH02 PONG: reads as a man bobbing, standing up and putting both hands down on the front of his thighs, then puffing his chest; arms: shoulder -> elbow out -> hand on the thigh front; AN01-AN15 ok; **UT14 open (as K0)**: at mitten scale (3.3 m) there is no drawn index, so "points at his legs" reads as hands on the thighs; a pointing read needs a drawn index finger, which UT14 rules out at this distance. Film/user decision.
- anatomy check: B05-SH02 JAE: as B02-SH01 JAE (cycle down, up, down again); AN01, AN03-AN15 ok; AN02 open (minor) as above.
- anatomy check: B05-SH03 JAE: reads as an old woman in a deep squat on the phone rolling her eyes, bored; eyes sweep aside then up under the lids, head level/slightly down (not "looking up"); arms as B02-SH01 (LEFT out 0.17 m, hand in frame); AN01-AN15 ok.
- anatomy check: B05-SH03 PONG (edge): reads as a standing man cut by the left edge with his hand down at his thigh; AN01-AN15 ok for the visible part.
- Hand lines and thumb check (code = `mittenThumbSide`): `JAE LEFT hand (front), open mitten out, shows back` (+code back); `JAE LEFT hand (profile, near), mitten fist round the phone, shows back`; `JAE RIGHT hand (profile, far), open mitten forward, shows back`; `PONG RIGHT/LEFT hand (flex), mitten fist, shows palm side (curled fingers to the lens)` (palm from k 0.5); `PONG RIGHT/LEFT (point), open mitten, shows back, fingers down` (motion63). Code matches the lines; picture thumb lobes not readable at mitten size (as K0). Jae's P20 RIGHT phone hand and Pong's P09 hip hands use the kit pose hands (not authored here).

### Conflicts with the board (not edited; for Film)

1. B05-SH02 -> B05-SH03: SH02 ends with Jae Muay at crouch 0.6 going down (block), SH03 opens with her at the 0.90 bottom: a small jump across the cut (both as written).
2. B05-SH03: at hy 520 the top of Pong's head and one eye show in the top-left corner (head centre about (-17..-51, 102-114)); the block names only his arm and hip. Moving him left loses the pointing hand; a camera x or yaw nudge is Film's call.
3. B02-SH03: Jae Muay's chin is y1085-1103 (task brief "faces above y1060"); as the approved LF-GYM r1, not re-framed.
4. B05-SH02 acceptance "frame matches B02-SH01 within 5 px on set landmarks": true at local 0; the push spreads over 164 f, so mid-shot frames differ from B02-SH01's at the same local frame.
5. `scripts/shot-packet.mjs` finds no shot blocks in this board (shot files layout).

### Open items

- UT14 point read (above). AN02 minor on the front balance arm (viewer check).
- Captions: band luma fails the outline thresholds on all five shots (Editor's caption style decides).
- Kit candidates (after the episode, KIT-P01): crouch-aware front pose arms (`hungArms`), voice-envelope talk with syllable flutter (`voiceOpen`), `eyeRollFace`.
- Not verified: Studio scrub, any video render, audio/lip-sync timing against the mix, the grade (H1), neighbours other than the boundary frames listed, captions on screen.

## W5.2 Boss H3 STAIRS (2026-12-05)

Inputs: `EDU-EP63-BOARD-R3` (ready-for-dev incl. Conflict pass and K0 conflict pass), shots B03-SH02, B03-SH03, B05-SH01, K0 proofs `K0-STAIRS`/`K0-STAIRS-LOW`. Checkout `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files. Stills only (`render-shots.sh`, one Chrome, `--gl=angle`), logs `out/logs/edu63-shots-h3v{1..5}-h3.log`, `edu63-shots-h3clean-h3.log`; tsc: no `edu63` error (13 pre-existing in `tests/`, log `out/logs/edu63-h3-tsc.log`).

### Built (exists-unintegrated: shot files registered in `EDU63S-*`, not yet in the episode timeline)

- `shots/B03-SH02.ts`: K0-STAIRS lifted to the shot; LEFT fist on the rail as drawn (`railDrawnAt`, wrist 0.04 m above the bar; K0 `railGrip` sat about 30 px above it), RIGHT hand 0.15 m behind the pelvis (K0's lean term left a gap behind the jacket).
- `shots/B03-SH03.ts`: new. Front Pong on tread 6, crouch 0.15; LEFT fist on the drawn rail (wrist z 0.52 inside the bar so the fist closes on it); RIGHT hand behind the torso (`behind: 'all'`, elbow out) -> arc out past the hip -> fist up beside the head (shoulder + 0.31 up, 0.27 out), 5 Hz shake local 55-71, back by 77; mouths `o` (groan 3-28), `talk` (28-49), `shout` (49-71).
- `shots/B05-SH01.ts`: follow camera `camB0501` = 18 f centred moving average of `walkAt(JAE_STROLL_B0501).at` + (1.85, **1.300**); Pong back view, leg tremor (kit `shiver` frequencies as crouch only) + knee dip local 58-70.
- `set-stairs.ts`: `StairsOpts {x0, endWall}` on `paintStairs`/`paintStairsNear` (default = unchanged picture for `look.tsx`, `k0-proof63.ts`, B03-SH02, B05-SH01), `nearLineY`, `railDrawnAt`. Why: from CAM-STAIRS-UP the rail and dado polylines ran behind the lens and `camPoly` (closes every polyline) drew a spurious V and near-plane slivers; the lens looked down the flight at bare paper (end wall now at x 4.6, z -0.6..3.0).

### Sheets (viewed after the last change)

Store `$REELS_STORE/projects/edu/EDU/previews/EP63-H3/`: `H3-v5_B03-SH02_f0-78.png` (every 3 f), `H3-v5_B03-SH02_shoes_f45-66-78.png`, `H3-v5_B03-SH03_f0-76.png` (every 4 f + 49-55, 71-75), `H3-v4_B03-SH03_faces_f10-40-61.png`, `H3-v3_B03-SH03_fist-rail_f61.png`, `H3-v5_B05-SH01_f0-130.png` (every 6 f + 57, 59, 64, 70, 129, 130), `H3-v5_cuts_F605-F1414.png` (B03-SH01 f93 | B03-SH02 f0, f78 | B03-SH03 f0, f76 | B04-SH01 f0, B04-SH05 f91 | B05-SH01 f0, f130 | B05-SH02 f0).

### Measured

- **B03-SH02:** Pong card 625-668 px, chin 745-950; Jae Muay 488-554 px, chin 579-1039 (faces above y1060). Pass head dx (Jae - Pong): -219 f0, -12 f24, +16 f30, +2 f36, +49 f42, +99 f54, +203 f75, +247 f78 (sheet: level/behind 30-44, +91 at 54, about +220 at 74; heads overlap through 24-42). Pong foot ground points below the upstand top by 82-108 px (f0) -> 22-28 px (f66-78): feet hidden on every sampled frame. Jae Muay shoe ground points 80-107 px above the upstand top at f72-78 (sheet est. 55): shoes show, planted on the treads (crop sheet), approved look kept, fallback z -0.05 not taken. Rail wrist 23-25 px above the bar centre, fist over it. Planted-foot slide 0.000 m (world) on every consecutive planted pair sampled at 3 f, both figures.
- **B03-SH03:** Pong top 592-602, head (540, 791-793), chin 989-1003; rail bar (861-882, 1192-1221) under the fist; raised fist wrist (150-154, 692-721), elbow (151-160, 913-943) outside the head silhouette (head x about 370-710); right arm IK ratio 1.00 every frame. Upstand a lower-right wedge, no part of him covered.
- **B05-SH01:** Jae Muay head x 684-815 (mean 742), y 801-924 (mean 841), chin 1040-1156, visible card >= 1562 px, no foot in frame; Pong top 99 (f59) -> 308 (f130), card 1247 -> 638 px, foot (338, 1503) -> (440, 948), planted (no step), crouch 0.14-0.24 (dip peak f64).
- **caption-zone** `--band 1090:1344` (clean frames `out/edu63/shots/h3clean/`, mean / p95, all fail the 0.25 / 0.40 default): B03-SH02 0.58-0.61 / 0.74-0.86; B03-SH03 0.60-0.64 / 0.94; B05-SH01 0.52-0.63 / 0.81-0.91. Same class as the approved LF-STAIRS (0.593 / 0.863): caption shade is Editor's.

### Anatomy and hand records (sheets above)

- anatomy check: B03-SH02 PONG: reads as a man in office clothes backing down the stairs facing up the flight, LEFT fist on the rail, RIGHT hand behind on his lower back, leaning forward; L arm (near): shoulder -> elbow down -> fist on the rail bar; R arm (far): shoulder -> elbow back -> hand at the lower back; legs: hip -> knee toward the facing -> feet behind the upstand; weight on the lower planted foot. AN01-AN09, AN11-AN15 ok; AN10 feet hidden by design (world slide 0.000 m).
- anatomy check: B03-SH02 JAE: reads as an old woman trotting down the stairs on the phone, passing behind him; R arm (near): phone at the ear (P20); L arm: swings opposite the legs; legs alternate one tread per step, shoes planted on the treads where they show. AN01-AN15 ok.
- anatomy check: B03-SH03 PONG: reads as a man on the stairs groaning, then shaking a fist up beside his head; L arm: shoulder -> elbow down-out -> fist on the rail; R arm: shoulder -> elbow out (akimbo, hand behind the back) -> arc out -> elbow out past the head -> fist above the head side; legs straight-ish crouch 0.15, feet below frame; weight on both feet. AN01-AN10, AN12-AN15 ok; **AN11 open**: "eyes up" on "ตีกลับ!" reads level (look [0.1, -1] barely moves the pupils of this face look); one-frame occlusion switch f75 -> f76 as the hand goes behind the hip (reads as occlusion).
- anatomy check: B05-SH01 JAE: reads as an old woman walking toward the lens talking, phone at the chest (P10), LEFT arm swinging; feet below frame. AN01-AN09, AN11-AN15 ok; AN10 n/a (feet out of frame). PONG (back): reads as a man stuck on the stairs from behind, LEFT fist on the rail, RIGHT hand on his lower back, knees trembling and dipping, feet planted; AN01-AN15 ok.
- Hand lines: `PONG LEFT hand (near, B03-SH02; screen right B03-SH03; screen left B05-SH01), mitten fist on the rail, shows back` (`mittenThumbSide('left','back')`); `PONG RIGHT hand, open mitten on the lower back, shows back/edge` (`'right','back'`); `PONG RIGHT hand (B03-SH03 raised), fist, shows back (knuckles), screen left of the head` (`'right','back'`); Jae Muay phone hands as K0. thumb check: code matches the lines; picture thumb lobes not readable at mitten size (open, as LF/K0). arm check: Pong R ratio 1.00 (3D IK), all arms `worldArm` exact, attached ok.

### Conflicts with the board (not edited; for Film)

1. B05-SH01 acceptance "head within ±20 px of (745, 860)": with z fixed at 0 and the bob smoothed out of the camera (as specified), her head sways x 684-815 and bobs y 801-924 per step (lateral pelvis sway ±0.06 m at 1.85 m, stride drop). Holding ±20 px needs the camera to follow z and the raw bob (the set would bounce). Built as specified; mean head (742, 841).
2. B05-SH01 camera y offset built 1.300, not 1.336: with 1.336 her head averaged y 898 and her chin reached y1192 (mouth in the band); the K0 gait ground point dips by the stride drop. Chin now 1040-1156 (into the band at mid-stride on the flight).
3. B03-SH02: Jae Muay's shoe tops show more than estimated at the end (80-107 px above the upstand top vs about 55), planted on the treads; kept as the approved look.

### Open items

- AN11 B03-SH03 eyes-up (face look); B03-SH03 "talk" flap on 28-49 is small under the `ouch` shut eyes (reads as muttering).
- Not verified: Studio seek/scrub and determinism double-render (stills only), sound, captions, the assembled timeline; neighbours seen only at their single boundary frames.

## W5.2 Boss H4 THIGH: B04-SH01, B04-SH03, B04-SH04 (2026-12-05)

Inputs: `EDU-EP63-BOARD-R3` incl. K0 conflict pass K0-2, K0-6, K0-7; shots/B04-SH01, B04-SH03, B04-SH04; the K0 section above. Checkout `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files (H1-H3, E in parallel). Stills only (`render-shots.sh`, one Chrome, `--gl=angle`), logs `out/logs/edu63-shots-h4v{1,2,3,4}.log`, `h4v4-clean`; `tsc` clean on `src/painted/edu63`. Kit, motion63, grade63/frame63, shots63/registry63/shots-index, set-bath/gym/stairs not edited (`crewAt` read only).

### Built (shot files written; exists-unintegrated until Editor's W5.3 overlay)

- `shots/B04-SH01.ts`: f 1350, hy 440 -> 500 camera; Pong P22 held with breath; `blobB0401`. `grade: 'replay'`.
- `shots/B04-SH03.ts`: held side camera; Pong squat track `squatB0403` (25-55 down, 61-85 up); hands kept on the hips through the squat (two-bone from the dropped shoulders: the kit's P09 side targets stay on the ground point, so in v1 the fists sat at the ribs at squat 0.45); Jae Muay `jaeCycle`, tinted toward the wall grey (u 0.5, the shot's "desaturated (CL05)"; untinted, her black squatting knee read as Pong lifting a knee); bubble on `thighMid` + 0.10 m, `frayNB0403`. `grade: 'replay'`.
- `shots/B04-SH04.ts`: `camB0404` (one smoothstep over 0-120 split at the knot: local 60 = (0.10, 0.10, 2.15) exactly, no stop); `crewAt(local + CREW_LEAD)` with CREW_LEAD 4 (K0-7 without re-keying motion63); taper reach blend; puff 59-105 with a 36 f glow pulse; throb ring 106-121; taper 3 hard-hat wobble (headCock, 14 deg damped) 106-118; tape patches at 38, 48.
- `set-thigh.ts`: per-thread fray `frayN` (0..9, `FRAY_ORDER`, fractional = the next thread popping), `glow` multiplier, `threadW` (cream-pink thread over a dark under-stroke for the close lens), `paintThrob`. Default `fray` path unchanged.
- `bubble63.ts`: macro lens centred on the fray span (`BUBBLE_S0` 0.28 m; K0 centred s 0 and clipped threads 5-8), `threadW` 4, `frayNB0403` (5 loose at the start, pops at 30/38/46/53 over `FRAY_POP` 2 f, done by 55). K0's `frayB0403` kept for the K0 proof.
- `blob63.ts`: floor (-0.30, 0, 0.60), exit (-1.40, 0, 0.60) (K0-2); toddle `BLOB_STEP` 2 f, lead 0.045 m (4 f steps left the planted foot 0.17 m behind the body, detached, h4v2 f66-76).
- `crew63.ts`: `CrewMember.reach` blend (`crewReachArms`: wrists from the P26 hold arcing out past the shoulder to the overhead reach, one elbow side, elbow behind the torso on the carry then out; roll in the RIGHT mitten during the blend, strip at 1), `CrewMember.wobble`.

### Sheets (viewed after the last change)

Store `$REELS_STORE/projects/edu/EDU/previews/EP63-H4/`: `H4-v4_B04-SH01.png`, `H4-v4_B04-SH03.png` (every 3 f + fray frames), `H4-v4_B04-SH04.png`, `H4-v4_boundaries.png` (B03-SH03 f76 | B04-SH01 f0, f90 | B04-SH02 f0, f117 | B04-SH03 f0, f98 | B04-SH04 f0, f120 | B04-SH05 f0), `H4-v3_B04-SH01-walk-crops.png`, `H4-v3_B04-SH04-reach-crops.png` (f55-64, every frame), `H4-v3_B04-SH03-crops-540.png` (before the Jae tint), `H4-v2_B04-SH01-blob-crops.png` (emerge, hop; walk superseded). Frames `out/edu63/shots/h4v{1..4}/` (scratch).

### Measured (log anchors, 1080 x 1920)

- **B04-SH01:** blob ground on the thigh y1046 (local 19) -> 1030 (45), <= 1060 ok; blob 95-122 px on the thigh; on the floor ground y1580-1597, top y1400-1422 (local 52-90), >= 1350 ok, 174-177 px tall; right edge (body + stub + 0.06 m margin, estimate) x 2 at local 84, -38 at 85: out of frame left by 85. Planted-foot slide 0.000 m (e.g. foot at x -0.35 on local 62-64, -0.47 on 64-66); feet within 0.065 m of the body centre. Pong 1071-1121 px (top y228 -> 150, feet y1299 -> 1271).
- **B04-SH03:** Pong 1149-1294 px, top y31 (not cropped); Jae Muay 562-757 px; bubble centre = thigh anchor + 0.10 m by construction (0 px off), centre y842-943 (< 1000 ok), rim bottom 960-1061 (band top 1090: clear, no touch); frayN 5 -> 9: pops start at local 30 (hip y791, lowering began 25) and end at 55 (hip 934 -> 935, still descending), none on the rise; hand-on-hip arm ratio 1.00 (`ik2`).
- **B04-SH04:** dome leading edge x -31 at local 22, +3 at 23: enters at 23 (K0-7 ok). Camera f0 (0.05, 0.10, 2.23), f60 (0.10, 0.10, 2.15), f120 (0.10, 0.10, 2.08); hero (508, 853) -> (475, 855) -> (472, 858); end dome (67, 1092) (Film est. (68, 1092)), cart inside the frame. Crew 150-204 px, heads from y775; taper arm ratio 1.00 every frame of the blend (taper 2 local 55-61, taper 3 58-64).
- **Caption band** (`caption-zone.py --band 1090:1344`, clean frames, no caption shade, which is Editor's): B04-SH01 f30 mean 0.355 / p95 0.548, f60 0.349 / 0.548; B04-SH03 f55 0.418 / 0.548; B04-SH04 f23 0.581 / 0.895, f60 0.576 / 0.895, f110 0.547 / 0.896. All "fail" bare (the pink thigh set is bright in the band): Editor's shade must carry SH04.

### Anatomy and hand records (sheets above)

- anatomy check: B04-SH01 PONG: reads as a man frozen in a double-biceps flex facing the lens, both fists up beside the head, elbows at shoulder height; legs straight, weight on both feet. AN01-AN15 ok (held kit P22, breath only). LACTIC: a creature (no AN/AQ rows): reads as a small yellow blob popping out of his left leg, hopping down with a suitcase, waving, scurrying off left, glancing back once; feet alternate and stay planted (0.000 m), under the body. Sheets H4-v4_B04-SH01, H4-v3 walk crops.
- anatomy check: B04-SH03 PONG: reads as a man in profile doing one slow squat, hands on hips; R arm (near): shoulder -> elbow back -> fist at the hip; L arm (far) behind the torso; legs: hip -> knee forward over the toes -> heels down; weight on both feet, hips behind the heels at the bottom. AN01-AN15 ok (AN04 1.00; AN15 knee curve not judged on a 2x crop, kit knee). JAE MUAY: reads as an old woman squatting slowly behind him on the phone, greyed; mostly hidden, her bangled far hand shows ahead of his knee at the squat (hidden chain: arm behind Pong's thigh and bubble); AN01-AN11, AN13-AN15 ok; AN12 ok on every-3-f sheet.
- anatomy check: B04-SH04 CREW x5: read as tiny workers trotting in behind an orange toy cart, the rider seated, two tapers turning to the lens and raising both hands overhead to press tape on the bundle; arms: shoulder -> elbow behind (carry) -> out to the side -> overhead; AN01-AN03, AN05-AN07, AN09 ok; **AN12 now ok** (6 f blend, every frame viewed on the reach crops); AN04 ok for the tapers (ratio 1.00); **AN04 open for the walkers/rider** (kit P26/walk arms at 25 px, not measured); **AN15 open** (25 px joints, not judgeable); AN10 walk phase by the kit distance relation, not pixel-measured. Hat wobble on taper 3 is a head cock (hat moves with the head) and is barely visible at 270 px.
- Hand lines: `PONG RIGHT hand (near, B04-SH03), mitten fist on the hip, shows back, fingers screen down` (code: P09's own arm hand fields, unchanged); `CREW RIGHT/LEFT hands (tapers), mitten fist on the tape roll, shows back` during the carry (`mittenThumbSide(side,'back')`), `open mitten pressing up, shows palm` at the reach (`mittenThumbSide(side,'palm')`, as K0). thumb check: code matches the lines; thumb lobes not readable at mitten/toy size (open, as LF/K0).

### Conflicts and requests (not edited; for Film / H1 / E)

1. **Replay grade (H1):** BRIEF-R1 keeps the blob and the bubble at full colour; a whole-picture `grade: 'replay'` would grey them. Each shot logs `keep: {c, r}` (px circle) for a mask; H1 decides how `grade63.tsx` uses it. The acceptance "replay grade visibly cooler than B02-SH02" is unverified until H1 wires the grade.
2. **B04-SH02 end -> B04-SH03 bubble / B04-SH04 start (E):** E's B04-SH02 draws its own five large curls (f117), not set-thigh's threads; B04-SH04 opens wider on set-thigh's nine small threads (`frayN: 9`). For a match E can end on `paintThigh(..., {frayN: 5})`, or Film accepts the scale change at the cut.
3. **B04-SH04 local 60 = LF63-06:** taper 3 is mid-reach (blend 0.33) at local 60 (it turns 3 f after arriving at 55 + 3 per `crewAt`); taper 2 is up. Kept; a 4 f lead on the turn would need a `crewAt` key change in motion63.
4. **B04-SH04 -> B04-SH05 (E):** at the cut the crew stations and poses change (SH05 has E's own crew staging); the cart, tape patches and puff match.
5. B04-SH03 Jae tint: an H4 reading of "desaturated (CL05)" on top of the replay grade; Film may prefer the grade alone.

### Open items and not verified

- Not verified: Studio seek/scrub (stills only; every shot is a pure function of the local frame), determinism double-render, the replay grade, captions/sound, the half-size draft cut, full adjacent-pair coverage (sampled frames only; SH03 every 3 f, SH04 reach every frame).
- Kit-intake candidate (after ship): P09 side-view arm targets that follow the pelvis in a squat (episode workaround in B04-SH03).

## W5.2 Boss H1 BATH (2026-12-05)

Inputs: `EDU-EP63-BOARD-R3` (ready-for-dev, K0-1..K0-8), shots B01-SH01, B01-SH02, B01-SH03, B03-SH01; sections W5.2 Boss K0, K0 conflict pass, Conflict pass. Checkout `claude/angry-bose-f09f1f` at `1c6c1674` + uncommitted EP63 files. Kit not touched. Stills only (`render-shots.sh`, one Chrome, `--gl=angle`), logs `out/logs/edu63-shots-h1v{1,2,3,4}.log`, `out/logs/edu63-h1grade-{a,b}.log`; `tsc --noEmit` clean on `src/painted/edu63`. Status: exists-unintegrated (QA entry `EDU63S-<shot>`; Editor's episode composition W5.3 not built).

### Built

- `set-bath.ts`: **K0-8** in profile lenses (|sin yaw| > 0.8): raised lid = 0.04 m side board hinged at the seat back (z -0.44, y 0.415), 12 deg back onto the tank front edge, top y 1.35, shaded rim on the near face; bowl + pedestal = one solid side silhouette (no edge-on card, no shard). Also profile-only: the door wall z +1.10 with door and lever handle where the rope ties (K0 rope ended in the air); spray hose dropped (it hung in the SH02 gap like a thread). New: `paintBathNear` (basin repainted after the figure as the near occluder, profile only; toothbrush stays in the base layer), `kneeTremble` (+-0.012 crouch at 8 Hz, the kit `shiver` on the legs only), `PONG_SLEEP_SQUAT` + `paintTeeSquatSide` (see fault 1), `paintAnkleBoxersSide`. Front lenses unchanged (LF-BATH f0 numbers reproduce exactly).
- `grade63.tsx` + `frame63.tsx`: replay grade wired for every shot (`Pic63.grade: 'replay'`; full-colour holes `GradedPic63.gradeKeep`, circle or polygon, even-odd clip). Three CSS layers over the picture, under grain/chrome: grey `saturation` blend at 30 %, `multiply` #eef3ff, cream edge wash #f3e6c8 0 -> 22 %. QA props `{"grade": false}`, `{"grade": "replay"}`, `{"gradeKeep": [...]}`. Proof B01-SH01 f0 forced: tile 170,214,211 -> 167,201,208; bucket 43,96,157 -> 52,89,137; corner 215,218,217 -> 206,210,214; both keep holes byte-identical (138,88,60; 214,217,216).
- Shots: `shots/B01-SH01.ts` (push, tremble, dip at local 11, clench from local 39), `B01-SH02.ts` (held profile close, squat 0.35, dip local 21-27 back by 39, arms to the SH01 grips, far arm `via` on the shoulder-hand line), `B01-SH03.ts` (push; ouch -> yelp `shout` local 3-9 -> angry + talk flap local 10-57, nod -0.15 local 10-33, eyes on lens by 38), `B03-SH01.ts` (K0 `ropeLower`, RIGHT near per K0-1, profile boxers and tee, basin near layer).

### Sheets (viewed after the last change)

Store `$REELS_STORE/projects/edu/EDU/previews/EP63-H1/`: `H1-v1_B01-SH01.png` (f0,6,10,11,14,20,28,34,40,44,48,52,55), `H1-v3_B01-SH02_B01-SH03.png` (SH02 f0,10,21,24,27,31,35,39,46,52; SH03 f0,3,6,10 from v1 + 16,24,34,38,46,57,63), `H1-v3_B03-SH01.png` (16 frames f0-93, regrip frames 2,12,62), `H1-v4_B03-SH01_hands.png` (f0, 62, 93 + 2x fist crop after the toothbrush fix), `H1-v3_crops_knee.png`, `H1-grade_B01-SH01_replay-proof.png`. Cut boundaries covered: SH01 f55 / SH02 f0, SH02 f52 / SH03 f0 (intentional hard cuts; profile vs front). Neighbours B02-SH01 (after SH03), B02-SH03 / B03-SH02 (around B03-SH01) belong to H2/H3: unverified.

### Measured (1080 x 1920; SHOT63 log lines)

| Shot | Lead (px) | Face / chin (px) | Set anchors | Other |
| --- | --- | --- | --- | --- |
| B01-SH01 | 1019 (f0) -> 1085 (f55) | head (540, 436) f0, chin 567-606 | lid y483 -> 463, tank y708 -> 699, seat y1041 -> 1050 (f0 = LF-BATH) | reach R 0.51-0.54, L 0.67-0.68 of the arm |
| B01-SH02 | bottom 1434, visible 0..1434 (cropped close) | head off top | lid top (20, -250) off top, tank (148, 282), seat front (785, 944) | **gap 0.13 m** (164 px) at rest, 0.10 m (127 px) at the dip bottom f31, back to 0.13 by f39; seat top y944 |
| B01-SH03 | 1293 (f0) -> 1382 (f63) | head (540, 694-723), chin 894-931 | lid (540, 666 -> 664), tank y949 -> 961, seat y1518 -> 1571 (= K0) | reach R 0.75-0.78, L 0.67-0.68 |
| B03-SH01 | 914 (f0) -> 861 (f80) | head (226, 594) -> (199, 663), chin 722-795 | lid top (47, 609) -> (34, 604) (side board; K0 plate (82, 622)), tank (106, 854) -> (94, 855), seat front (399, 1158) -> (395, 1167) | grips (574, 847) (sheet 557, 848), handle (1004, 820) (sheet 992, 820); bottom 0.16 -> 0.03 m above the seat (hip - 0.06); arm reach max 1.05 (LEFT f80), 1.04 (RIGHT f72) |

Caption band 1090-1344 (`caption-zone.py --band 1090:1344`, default thresholds 0.25/0.40): mean 0.66-0.77, p95 0.85-0.98 on all four shots (light bath set; fails the dark-shade test as the approved LF-BATH does: Editor's caption preset decides). All faces above y1060. Board vs measured: SH03 head top 501-528 vs sheet y464, head centre 694-723 vs face y649 (brief projection, pre-throne); B03-SH01 feet y1384-1399 vs 1421; others as the sheet.

### Faults found and fixed (this pass)

1. B01-SH02 v1: the kit squat skirt (home-sleep tee) falls from the waist to the near knee's height (`cast.ts` squat branch, back hem = min(hipV - 0.06, knee) = 0.35 m), below the 0.40 seat: no gap visible. Fixed in episode code: `PONG_SLEEP_SQUAT` (skirt off) + `paintTeeSquatSide` (tee over the bottom to hip - 0.06, draped to mid-thigh); used in B01-SH02 and B03-SH01. Kit note (not changed): the squat skirt rule hides any hover gap.
2. B01-SH02 v1: free 2D solve of the far LEFT arm (rail at x +0.52, into the picture) folded the elbow out to the left edge. Fixed with `via` on the shoulder-hand line (arm hidden behind his back).
3. B01-SH02 v2: spray hose read as a thread in the gap: dropped in profile lenses. Tee outline too heavy: hem-only line at the rig weight.
4. B03-SH01 v3: the near-layer basin repainted the toothbrush through the fists: toothbrush left in the base layer.

### Anatomy and hand records (sheets above)

- anatomy check: B01-SH01 PONG: reads as a man half-crouched in front of the toilet, arms out to both sides gripping the basin and the rail, eyes shut, legs trembling; R arm (screen left): shoulder -> elbow out-down -> fist on the basin rim; L arm (screen right): shoulder -> elbow out -> fist round the rail; legs: hip -> knees slightly bent toward the lens -> bare feet flat in the bunched boxers; weight on both feet. AN01-AN15 ok; AN11 eyes shut (`ouch`, as the approved LF-BATH; the line's "looks down" is not readable); tremble is a 1-6 px crouch step per frame (AN12 ok). Sheet `H1-v1_B01-SH01.png`.
- anatomy check: B01-SH02 PONG: reads as a man in profile hovering in a half-squat over the seat, tee over his bottom, a strip of white and tile under it, near arm reaching up-right off frame; near leg: hip -> knee forward-down -> shin back to the bare foot; weight on both feet, pelvis over the feet; dips and recovers. AN01-AN10, AN12-AN15 ok (AN15 knee one round curve on the 2x crop f27); AN11 n/a (head off top). Sheet `H1-v3_B01-SH02_B01-SH03.png`, crop `H1-v3_crops_knee.png`.
- anatomy check: B01-SH03 PONG: reads as the same crouched man closer, yelling, then scowling down and up at the lens while talking; arms and legs as B01-SH01; AN01-AN15 ok; AN11: nod -0.15 reads small at 270 px (head drops about 15 px), eyes on the lens from f38 ok.
- anatomy check: B03-SH01 PONG: reads as a man leaning back over the toilet in a deepening squat, hauling on a rope tied to the door handle, hands alternating; R arm (near): shoulder -> elbow slightly bent -> fist on the rope; L arm (far): behind, fist on the rope; legs: hip -> knees forward -> bare feet flat in the boxers; weight on the feet, pelvis behind them held by the rope. AN01-AN03, AN05-AN15 ok; **AN04 at the limit**: reach 1.05 x bone (LEFT f80) and 1.04 (RIGHT f72), the kit `exact` arm stretches to the grip; AN11 eyes on the handle not readable at 270 px (as K0). Sheets `H1-v3_B03-SH01.png`, `H1-v4_B03-SH01_hands.png`.
- Hand lines: `PONG RIGHT hand, mitten fist on the rim, shows back, fingers screen down` (B01-SH01, SH03; code `mittenThumbSide('right','back')`); `PONG LEFT hand, mitten fist round the rail, shows back, fingers screen down` (`('left','back')`); B01-SH02 no hand in frame (code keeps the same fists off frame / behind the back); B03-SH01 `PONG RIGHT hand (near), mitten fist round the rope, shows back` / `LEFT (far), edge, mostly behind` (`(side,'back')`). thumb check: code matches the lines; picture thumb lobes not readable at mitten size (open, as LF and K0). arm check: attached ok on every sampled frame (hand-to-grip 1-7 px near hand, 17 px far fist centre vs wrist target).

### Conflicts and requests (not edited)

- B01-SH02 hand line says no hand in frame and the direction says arms above frame: geometry puts the near RIGHT forearm in the upper right (grip on the basin rim at (1235, 343), off the right edge); built so (Film: accept or move the grip).
- B01-SH01 / SH03 direction "eyes down at the seat" vs the approved LF-BATH face `ouch` (eyes shut): kept LF.
- B03-SH01 outfit: profile boxers at the ankles and the tee added for continuity with B01 (K0 proof had neither); Film to confirm.
- Request to H2/H4 (B04-SH01, B04-SH03): return `GradedPic63` with `grade: 'replay'` and `gradeKeep` (bubble: circle at the rim's outer edge so the rim hides the hard seam; blob: a polygon hugging the outline). The hole edge is hard (no feather): visible as a straight seam on flat walls (proof sheet).
- Kit list (between deliverables, not a shot fix): squat skirt hem rule (fault 1).

### Open items / not verified

- Not verified: Studio seek/scrub, determinism double-render, sound, captions, neighbour shots (H2/H3 files), full-sequence playback; the replay grade on the real B04 shots (only the forced proof).
- `shots-index.tsx` header comment still says "Batch H adds the replay grade by wrapping the picture layers here": the wiring lives in `frame63.tsx` (owner of shots-index to update the comment).

## W5.2 R4 apply (boss-apply, 2026-12-05; EDU-EP63-BOARD-R4 items R4-01–R4-19)

Edited only `src/painted/edu63/` (`blob63.ts`, `shots/B02-SH01`, `B03-SH03`, `B04-SH01`, `B04-SH02`, `B04-SH03`, `B04-SH05`, `B05-SH01`, `B05-SH02`, `B05-SH03`, `shots-index.tsx` comment). Kit, `motion63.ts`, `grade63.tsx`, `frame63.tsx` untouched. `tsc` clean on `src/painted/edu63`. Sheets: `$REELS_STORE/projects/edu/EDU/previews/EP63-R4/`; stills `out/edu63/shots/r4c|r4d|r4e/`, logs `out/logs/edu63-shots-r4*.log`.

### Built
- **R4-01 B05-SH02:** two thigh slaps, in the shot file (`slapK`, `slapLift`, `slapArms`; `motion63` unchanged). Contact pose = the built `pointOwnLegs` k 1 (hands on the thigh fronts), reached at local 58; wrists lift 0.10 m (+0.02 m out, elbows out) to the peak at 66, down to contact at 76 (smoothstep both ways), held 76 to the cut; chest-out 101 and chin-up 118 kept. Arms re-solved two-bone (`ik2`) from the kit shoulder on `armBones`, `mittenThumbSide(side, 'back')`.
- **R4-02/03 B05-SH03:** camera (0.35, 1.05, 1.75) → (0.37, 1.05, 1.70), hy 520. Jae crouch = cubic Hermite from `jaeCycle` at SH02 local 163 (value 0.60, slope per frame from 162→163) to 0.90 with zero slope at local 10, held (`jaeCrouchB0503`). Pong uses `point: 1` (SH02 end pose) with SH02's rise and chin-up.
- **R4-05 B02-SH01:** Jae's LEFT balance hand cue is `Arm.toCam: 0.5` (hand 1.15 ×, near end widens), not `handScale`: `handScale` is a `light.shaped` option (whole figure, shaped arms only) and these figures draw the plain arm, so it has no effect on them. Carries into B05-SH02/SH03 through `jaeFront`.
- **R4-06 B05-SH01:** hy 860 → 800, offset 1.300 kept.
- **R4-08 B03-SH03:** headPitch and look y on keys 49/55/71/77 (−0.18, −1.8; look x 0.1); mouth = `ENV_L08` (f688–755, 68 values, local 3–70) through `voiceOpen`; eyes `ouch` shut to 27, `angry` with squint 0.5 from 28, squint eases 0.5 → 0 over 49–52, open angry from 52.
- **R4-09 B04-SH01 / B04-SH03:** `paintBlob` returns `outline` (body, stub ends, suitcase corners, feet, picture px) and `NOOP_PAINTER` lets the shot measure it before paint (the grade reads `gradeKeep` from the `Pic63`); keep polygon = convex hull of the outline, Minkowski-padded 4 px, one polygon, none while the blob has no drawn area (emerge 0, hull under 20 px tall). B04-SH03 keep circle r = BUBBLE.r + rim − 1 = 118 (the rim stroke is centred on r + rim/2, so its outer edge is r + rim = 119); Jae's tint kept.
- **R4-10/14 B04-SH02:** thread inks `#6e2a20` / `#f6cdb8`.
- **R4-12/14 B04-SH05:** `CART_X = crewAt(120 + CREW_LEAD).cartX` (−0.23), dome light = `crewAt(124).light` + local/30 × 0.5 (SH05's own turn rate kept), cup polygon × 2 (anchored at the hand). Hero radius at SH05 local 0 = 0.25 = B04-SH04 local 120 (unchanged, equal).

### Measured (1080 × 1920)
- B05-SH02: wrist y at contact 925 → peak 879 at local 66 (46 px = 0.10 m) → 928 at 76 (rHand log); arm ratio 1.00 on every frame (two-bone solve, bones exact; limit 1.05); Jae armL 0.64 (as before, now with the cue).
- B05-SH03: Jae crouch 0.60 (f0) → 0.90 (f10); Pong head box: see Open items (fails).
- B05-SH01: Jae chin y 980–1044 (all 23 frames), mouth above 1060 on all; head centre x 684–815, y 741–808 (mean 743, 775); Pong top inside the frame (y 39–248).
- B03-SH03: chin y 989–1003 (every 4 f + 61), bone ratio 1.00.
- B04-SH04 f120 → B04-SH05 f0: cart dome (67, 1092) both = 0 px; cup about 10 × 16 px at f0 (was about 5 px).
- B04-SH03: keep circle r 118, centre = bubble centre every frame.

### Anatomy records
anatomy check: B05-SH02 Pong: reads as a man standing tall who slaps the fronts of both thighs twice with flat hands, elbows out between the slaps, then rests them there; R arm: shoulder → elbow out and down → hand on the right thigh front (screen left); L arm: same on screen right; R leg: straight → foot planted; L leg: same; weight on both feet; AN01–AN12 ok; AN13–AN15 ok (elbow caps round on the 2x crop); sheet B05-SH02_slap_f54-80.png, B05-SH02_slap_crop.png
anatomy check: B05-SH02 Jae Muay: reads as a woman squatting with the phone at her right ear and her left arm out to the side, hand slightly larger (toCam 0.5); R arm: shoulder → elbow down → hand on the phone at the ear; L arm: shoulder → short arm out to the side → hand; legs: hips back, knees out, feet planted on the mat; weight on both feet; AN01, AN03–AN12 ok; AN02 ok (the left arm draws 0.64 × bone and now carries the foreshortening cue); AN13–AN15 ok; sheet B05-SH02f163_B05-SH03.png
anatomy check: B05-SH03 Jae Muay: same figure, crouch 0.60 → 0.90 over local 0–10 then held, eye-roll unchanged; AN01–AN15 ok; sheet B05-SH02f163_B05-SH03.png
anatomy check: B05-SH03 Pong: a strip of his upper arm, shoulder and hair spikes at the left edge; AN11 open: head and hair still show in the top-left corner (right edge of the hair x +105 at f0, +74 at f57), see Open items; sheet B05-SH02f163_B05-SH03.png
anatomy check: B03-SH03 Pong: reads as a man in a suit on the stairs who groans with shut eyes, squints angrily, then tips his chin up with the irises high and shouts while his right fist rises beside the head; R arm: hand on back → fist beside the head, elbow outside the head silhouette; L arm: fist on the rail; legs straight, feet planted; weight on both feet; AN01–AN12 ok; AN13–AN15 ok; sheet B03-SH03_every4.png, B03-SH03_f61_face2x.png
anatomy check: B05-SH01 Jae Muay and Pong: only the camera hy changed (Jae walks, Pong stuck in back view, poses unchanged from H3); AN01–AN15 ok as H3; sheet B05-SH01_every6.png
anatomy check: B04-SH01 Pong frozen flex unchanged (grade keep only); the blob is not a person (N/A)

### Open items / not verified
- **B05-SH03 Pong head (needs film):** with the decided camera the head is not out of frame: hair and headband tip reach x +105 (f0), +103 (f10), +92 (f25), +81 (f40), +74 (f57) (pixel scan of the top-left, caption off, `out/edu63/shots/r4e`); the face and ear reach about +37 at f0. His arm strip reaches about +84. Clearing the head needs about 0.12 m more camera x (0.47 → 0.49) or Pong at x ≈ −0.58, and then his arm and side go out of frame as well (the strip Film kept). Film: accept the corner, or accept an empty left edge. The gym set's right edge does not show.
- **R4-05 deviation:** `toCam` 0.5 instead of `handScale` 1.15 (see Built). A per-hand `handScale` for the plain arm would need a kit change (kit intake).
- **R4-09 seam:** the convex hull is not a hug in the concave gaps (under the suitcase stub, between the stubs); at 270 px the pale wedge is faint, on the 2x crop (B04-SH01_gradehole_crops_2x.png f60) it shows as a lighter triangle of ungraded floor left of the blob. The blob's ground shadow is clipped at the hull edge (right of the feet).
- B04-SH05 dome light keeps SH05's own turn rate (0.5 per second) after the start value from `crewAt(124)`, not SH04's 1.4; Film's line did not give the rate.
- B04-SH02 curls still read grey-taupe at this size (the specified ink values; the brush ink blends them), the same as the `set-thigh` threads in SH04.
- B05-SH03 crouch: starts at SH02's local 163 value, so SH02's last frame and SH03's first frame show the same 0.60 (no half-frame advance).
- Not verified: `SLAP-thigh` cue (Ton, not generated); full-length sequence and seek parity not run; every SH03 frame not rendered for the head scan (head x moves monotonically −146 → −184, so f0 is the worst case); B03-SH03 mouth lip-sync judged on the sheet, not against audio; Editor's captions, caption-zone and the draft cut were not part of this pass.

### BOARD-R4a (coordinator follow-up, B05-SH03 left edge)
Camera kept at (0.35, 1.05, 1.75) → (0.37, 1.05, 1.70): moving it to 0.49 would shift Jae by about 106 px (head x 626 → about 520), so Pong moves instead: `PONG_AT_B0503` = (−0.60, 0, 0) in `shots/B05-SH03.ts` (was −0.45). Measured f0/10/25/40/57 (caption off, `out/edu63/shots/r4f`): Pong head centre x −274, −278, −291, −307, −316 (was −146 … −184), so his hair, face and arm are all left of x 0 by the earlier extents (hair right edge +105 → about −27 at f0, arm +84 → about −48); sheet viewed: no Pong pixel in the frame. A colour scan of x 0–200 still returns dark pixels at x 23–35 (the dark set object at the left, not Pong; not separated from Pong by the scan, judged on the sheet). Jae unchanged: head x 626/625/620/614/610, chin y 844/1027/1036/1043/1046 (below 1060 is not reached; all above). Gym set right edge does not show. Sheet `EP63-R4/B05-SH02f163_B05-SH03_R4a.png`. Supersedes the "B05-SH03 Pong head (needs film)" open item above; the arm strip is gone with the head.

## W5.3 Editor integration and draft cut (2026-12-05)

Inputs: EDU-EP63-BOARD-R4 (1636 f, 17 contiguous shots), ROWS-R4, EDU-EP63-VOICE-R1 (narration v1, 54.52 s), cue sheet `sound-cues.json` (87 cues), shot files on the checkout (kit frozen). Reproduce: `export PATH=$HOME/.nvm/versions/node/v22.18.0/bin:$PATH`; `python3 -I scripts/edu-series/ep63/short/sound-mix.py`; stills `node scripts/stills.mjs src/index.ts --gl=angle < <ID FRAME OUT lines>`; draft cut `node scripts/storyboard-page/clips.mjs EDU-EP63-SHORT scripts/edu-series/ep63/short/review-rows.json --full --draft --gl=angle`.

### Built
- `src/videos/edu-ep63/{index.ts, chrome.tsx, captions.ts, assets.lock.json}`; overlay `edu63` added to `src/videos/overlays.ts` (one import, one entry; `src/Root.tsx` untouched). Each shot is `Frame63` (Boss's frame: replay grade, label from f112, grain) through a Sequence, so shot clock = local frame; captions (K01-K31 from the board ranges, EC04 71.4 px, EC05 pop-in) are drawn by `Ep48Caption` on top. Hard cuts, no ending hold (video ends on the last word at 1636).
- Caption breaks: authored `\n` on K03, K08, K13, K15, K17, K19, K22, K27, K31 at word boundaries; `node scripts/caption-breaks.mjs` 0 bad breaks, 0 MAY-WRAP.
- `short/sound-lock.sh` run (assets.lock.json written). `short/sound-mix.py` (adapted from EP62) places the 87 cues at the sheet frames: playFrames for `B02-SH02-horn` (10 f, 3 f fade out); one-shot music cues with several segments (`MUS-pad`, `MUS-vamp`) restart the file at each segment head; per-beat bus trims bed `[0, +2.8, +5.5, +3.5, +5.5]` dB and ambience `[+1, +1, 0, +4, +1.5]` dB; ADJ horn +2.0, rimshot +1.0. Writes out/edu63/stems/* and `public/audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav`. `scripts/sound-cues.py` passes (87 cues, 0 swaps).
- Slap alignment (R4-01): the code puts contact at local 58 (hand arrives, lift 0, rHand y 925) and local 76 (lift back to 0, y 928), i.e. f1472 and f1490; both cues stay on the sheet frames, no nudge (second is within +-1 f by the lift curve; peak local 66, f1480).

### Caption backing (R4-19, EC01-EC03)
Method: for each of K01-K31 the brightest of 3 frames (start+10, mid, end-2) by caption-band luma (`caption-zone.py --band 1090:1344 --x 120:960`, bg-only stills), then rendered stroke-only and viewed as a 360 px wide crop of y1040-1370. Brightest: K02 (mean 0.74, p95 0.98), K09/K10 (0.72-0.74, 0.98), K03 (0.64, 0.98), K01 (0.67, 0.95). Result: every card reads stroke-only at phone width, including the bath, thigh (K24 0.53/0.90) and stairs cards; no card needed the EC02 box. Recorded: box value none (EC03 value N/A; if Film or the user wants one, `BOX_SHOTS` in chrome.tsx + `BOX_OPACITY` 0.5 is the switch, box exists at runtime as `Ep48Caption box`), shots carrying the box: none. This differs from Film's expectation (bath and B04-SH04/05 would need it): viewed on 360 px crops by the agent, not on a phone. The first 3 f of each card are the EC05 fade-in (dim by design).

### Measured
- Timeline 1636 f (composition and draft cut: 1636 video frames, 54.53 s, 540x960, 30 fps). Draft cut loudness -16.0 LUFS, peak -3.9 dBFS; mix-levels (out/logs/edu63-mix-levels.log): all beat rows ok except B02 bed 20.2 (target below 20, 0.2 LU over, traded against B02 background 15.1 min 15); B02 accent peak 2.7, rimshot 2.6 (UT15 exception) ok; mix minus voice -0.1 LU.
- Seek: 7 frames (1472, 300, 1000, 1635, 56, 1190, 700) rendered forward and backward: not bit-identical, PSNR 75-88 dB (visually identical; likely brush noise at 1 LSB). Draft cut re-run reused 17 of 17 segments.
- Face above y1060 (chin y, from the SHOT63 anchor log, one frame every 8 f plus shot first/last, 228 frames, caption:false): all faces pass except B02-SH03 Jae Muay chin 1102 (local 80, head centre 930) and B05-SH01 Jae Muay chin 1089 (local 56, head centre 857); closest passing: B02-SH01 Jae 1044, B05-SH03 Jae 1046, B03-SH03 Pong 1003. B04 shots: no face in the sweep.
- Sheets (viewed): out/edu63/ed/qa-1.png, qa-2.png, qa-3.png (first, middle, last frame of each of 17 shots, captions on), sheet-s0a/b.png, caption strips out/edu63/ed/strip-so-1..3.png.

### Open items / not verified
- Nothing was listened to (narration, cues, mix); the Ton-cue alignment is by frame arithmetic.
- Faces below y1060 as above (Boss/Film). Shot motion not reviewed beyond the first/middle/last frames and the 8 f anchor sweep.
- The draft is half size; Thai glyph check at full size only on the stills.

- **R3 user note on B05-SH03 (5 Dec 2026, Ton):** the closing `RIMSHOT` cymbal is replaced by `SUSTAIN-end`, one held muted sad-trombone note (`comedy_trombone-sad-held-note_01`, take v4 of seeds 63950-63953), f1606 to the last frame f1635 (30 f, 0.4 s fade-out inside the file). Overrides UT15 "no tail, no hold". 8 LU under the voice (exception row, min 6). `comedy_rimshot-ba-dum-tss_01` stays filed, unused. Measured, not listened.

## R3 fixes (boss-apply, 2026-12-05; user R3 draft verdicts on B05-SH01 and B05-SH02)

Edited only `src/painted/edu63/` (`shots/B05-SH01.ts`, `cast63.ts` `paintHeadband`, `shots/B02-SH01.ts` `pongFront`). Kit, timing, cameras and other shots untouched. `tsc` clean on `src/painted/edu63` (other errors in `tests/` are older). Sheets: `$REELS_STORE/projects/edu/EDU/previews/EP63-R3fix/` (`sh01-pelvis-before.png`, `sh01-pelvis-after-6f.png`, `sh01-final-full.png`, `sh02-before-100-128.png`, `sh02-after-100-123-128.png`); stills `out/edu63/shots/r3a..r3f`.

- **B05-SH01 (Jae Muay, "ก้อนกลม ๆ ที่เป้า"):** cause = kit `paintInteractFigureAt` paints a standing figure's `paintLegs3D` AFTER the torso, so the rounded thigh tops and the round pelvis/crotch mass sat on top of the jacket hem. Fix in the shot: `paintLegs3D(p, c, JAE, gJ.legs hips +0.07 m, {seed: 64600})` first, then `paintClimber` with `legs: []`, so the hem overlaps the thigh tops (kit seated order); hips +0.07 m keeps the pelvis shelf under the hem (0 showed a round crotch bump, 0.05 a flat shelf). Head, chin, horizon unchanged (chin 980-1044 identical to R4 on 11 frames, f0-60 every 6). **Kit-intake candidate:** `paintInteractFigureAt` should paint standing legs before the torso, or `PaintLegs3DOpts` get an option for it.
- **B05-SH02 (Pong chin-up, "คิ้วหายไปในที่คาดผม"):** cause = `paintHeadband` placed the band at the fixed head centre while the kit moves the features up the head sphere (`pitchV`) with `headPitch`, so the brows rose into the band. Fix: `paintHeadband(..., pitch)` maps the band points through the kit's `pitchV` (front view only, pitch 0 = as built); `pongFront` passes `o.headPitch`. Rest look is unchanged (pitch 0). Brows now sit under the band at local 118/123/128 (viewed 2x).
- **Other shots:** B05-SH03 uses `pongFront` with `headPitch -0.22` too, but Pong's head is off frame there (head x -274 to -286), so no visible change; B03-SH03 has a chin-up Pong in `PONG_OFFICE` with no headband; no other `headPitch` user in edu63.
- Not verified: whole-shot motion of B05-SH01 (6 f sample only, every frame not viewed); Jae's torso now shows its full hem length (was partly covered by the leg tops, kit jacket hem 0.06 m lower than before) and nobody has judged that; B05-SH02 brow clearance only at 118-140 samples, not every frame of the tilt; no Studio seek, no draft cut re-render, no neighbours.

## R3 draft re-cut (Editor, 2026-12-05)

Stage: draft cut (half size, `clips.mjs EDU-EP63-SHORT ... --full --draft --gl=angle`, log `out/logs/edu63-draft-r3.log`, 134 s). Inputs: boss-apply R3 fixes above (B05-SH01 pelvis, `paintHeadband` pitch), Ton's `B05-SH03-sustain-end` (stem `public/audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav` re-run 19:03, `sound-cues.py` passes: 87 cues, 0 swaps). Cut: `out/EDU-EP63-SHORT/clips/_draft_cut.mp4` (copy in store `projects/edu/EDU/previews/EP63-R3cut/`), 540x960, 1636 video frames, 54.53 s; the pre-fix cut is kept as `out/edu63/ed/_draft_cut_before_r3.mp4`.

- **Cache:** repaint 17 of 17 ("shared code or art"), not 2 of 17. Cause: `cast63.ts` (`paintHeadband`) is shared edu63 code, so the cache treats every scene as touched. PSNR new vs pre-fix cut per shot: B05-SH01 min 27.5 dB (real change); all other shots 42-48 dB min, B05-SH02 42.0 (small headband area), i.e. re-encode/brush noise only, no visible change.
- **Loudness:** integrated -16.0 LUFS, true peak -3.9 dBFS (ffmpeg ebur128 on the cut). `mix-levels.py` (log `out/logs/edu63-mix-levels-r3.log`): mix -13.0 LUFS, mix minus voice -0.1 LU; every row ok; one warn B02 bed 20.2 (known, 0.2 LU over, traded against B02 background 15.1); the B05 accent exception row (SUSTAIN-end 9.1 LU under the voice, min 6) ok*.
- **Ending:** accent stem shows the sustain from 53.5 s (f1606) at about -26..-28 dBFS rms, fading to -43 by the last 100 ms; cut audio last 100 ms -45 dBFS rms, last 10 samples 0/1 (no click or tail past f1635). Waveform `out/edu63/ed/r3/tail-wave.png`.
- **B05-SH01 pelvis (viewed):** `out/edu63/ed/r3/sh01-walk.png` (12 frames, every 12 f) and `sh01-pelvis-crops.png` (6 frames, 300 px crops of the hem and legs at draft size): jacket hem sits over the thigh tops, no round crotch bump, dark hem shadow strip below the jacket; right leg swing reads in every frame.
- **B05-SH02 headband (viewed):** `sh02-chinup.png` (f1530-1544 step 2, local 116-130) and `sh02-face-crops.png` (3x crops f1530, 1534, 1538, 1542): brows sit under the band in all four, including the chin-up peak.
- **Boundaries (viewed):** `bound-in.png` (f1281-1283, 1411-1415: B04-SH05 to B05-SH01 to B05-SH02) and `bound-out.png` (f1575-1580 B05-SH02 to B05-SH03): hard cuts, no flashes, caption fade-in dim on first 3 f as designed.
- **Faces above y1060** (full-size stills, `CAPTION=0 render-shots.sh r3cut`, every 8 f plus last, log `out/logs/edu63-shots-r3cut.log`): B05-SH01 Jae chin max 1089 at local 56 (head 682, 857), also 1064 at local 40 (4 px over); mouth at local 56 spans y about 960-998 (viewed, `sh01-f56-face.png`, grid lines y860/960/1060), so the mouth is 62 px above the line. B05-SH02 Jae max 1030, Pong 797; B05-SH03 Jae 1046, Pong off frame. Other shots not re-swept (their code is unchanged; PSNR above).
- Not verified: nothing listened to; Studio seek/scrub; every frame of B05-SH01 (12-frame sample, 8-frame anchor sweep); the full-size delivery look of the headband; Thai glyphs at full size (draft is half size); neighbours beyond the cut-boundary frames.

## W6 Final render (2026-12-05)

Render stage: final, 17 scenes, 1636 f. Command: `export PATH=$HOME/.nvm/versions/node/v22.18.0/bin:$PATH; node scripts/render.mjs EDU-EP63-SHORT --rows=scripts/edu-series/ep63/short/review-rows.json --gl=angle --timeout=180000 --unreviewed="<reason>"`; log `out/logs/edu63-final-render.log`, `out/logs/render-render-2026-12-05T12-16-54-099Z-f8ae5515.jsonl`. Audio: the baked stem `public/audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav` (sound-mix.py, R3 SUSTAIN-end) plus narration v1, as the draft; no separate final-stem step; `sound-cues.py` passed (87 cues) before the render.
- **Gate:** without the flag the render stopped ("drafts not passed: 17 of 17") because `short/reviews.json` (the local mirror of hub verdicts) does not exist; the user's passes are in the hub db. Rendered with `--unreviewed` and the coordinator-relayed pass as the reason (logged as an `unreviewed` event). Fix: pull `eps/EDU-EP63-SHORT/reviews` with `verdicts.py --pull`.
- **Measured (final MP4):** 1080x1920 h264, 30 fps, 1636 frames, 54.533 s; AAC 54.528 s. Loudness -14.0 LUFS, true peak -1.9 dBTP, LRA 1.6 (render's normalizer; draft was -16.0 / -3.9). Last 2 s: mean -17.9 dB, max -3.1 dB.
- **Seek parity:** stills 300, 700, 1000, 1190, 1472 forward vs backward: PSNR 76-89 dB (not bit-identical, brush noise, as the draft); still vs MP4 frame 37-42 dB (h264).
- **Caption zone** (band 1090:1344, x 120:960, caption ON so the ink counts; the script flags all, not a backing verdict): f82 0.72/0.98, f221 0.38/0.99, f466 0.36/0.99, f852 0.36/0.99, f1190 0.54/0.89, f1472 0.39/0.98, f1599 0.33/0.99 (mean/p95). Backing judged stroke-only in W5.3.
- **Thai glyphs, full size** (1080x300 crops y1040-1340, f466, f221, f1599): all tone marks, vowels above and below the line readable; text matches the cards.
- **Sheets (viewed, 200 px tiles, first/mid/last of each scene):** `out/edu63/final/sheet-1.png`, `sheet-2.png`, `sheet-3.png`; last 1.5 s `sheet-tail.png` (f1590-1635); frames `out/edu63/final/f/`; seek stills `out/edu63/final/s/`.
- **Observed:** captions fade in/out at scene edges (first/last tiles dim); the last caption is dim at f1635; faces below y1060 from W5.3 (B02-SH03, B05-SH01) unchanged.
- **Not verified:** nothing listened to (trombone tail by file level only); motion between sampled frames; Studio scrub; every frame.
