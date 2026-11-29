# EP53 build notes

## W3.1 look pass (Film, 2026-11-29; EDU-EP53-BRIEF-R1, EDU-EP53-BOARD-R1)

Checkout `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files. Stills only (`scripts/stills.mjs` via `render-looks.sh`, one Chrome). Not user-approved; viewer check pending (coordinator). Runtime evidence: `tsc --noEmit` clean for `src/painted/edu53/`.

### Images

- Thumbnails (draft grade): `out/edu53/looks/v3/LF-LIVE-T1.png`, `-T2`, `-T3`; `LF-KITCHEN-T1.png`, `-T2`; `LF-THEATRE-T1.png`, `-T2`. Sheet `out/edu53/looks/v3/sheet-thumbs.png` (270 px).
- Look frames (finished grade): `out/edu53/looks/v3/LF-LIVE.png`, `LF-KITCHEN.png`, `LF-THEATRE.png`. Sheet `out/edu53/looks/v3/sheet-looks.png`; 540 px views `out/edu53/looks/v2/LF-LIVE-540.png` (same pose as v3; v3 only added the upper-wall shelf), `out/edu53/looks/v3/LF-KITCHEN-540.png` (before the hy 1060 / ceiling change), `out/edu53/looks/v2/kt-540.png` (theatre at 540).
- Earlier rounds kept for comparison: `out/edu53/looks/t1/sheet.png`, `t2/sheet.png`, `t3/sheet.png`.
- Not archived to the store yet (`store.py archive --path out/edu53/looks --project <PROJECT> --kind looks` before the worktree goes).

### Fast-lane picks (Film; the viewer check follows)

| Look | Pick | Why |
| --- | --- | --- |
| LF-LIVE | T1 (brief CAM-LIVE) | Resting LEFT hand whole in frame, window glow behind the head, toothbrush corner readable at screen right; T3 crops the resting hand at the frame edge; T2 is near-identical with less window. |
| LF-KITCHEN | T1 (revised reveal end) | Mint, Mom and the ring light larger than T2's 1000 lens; less empty floor (UT13). |
| LF-THEATRE | T2 (lifted plum, stage larger) | Less black below the stage (UT03), cast larger. |

### Measured revisions to the brief/board (Film owns; carry into W5.1)

- **CAM-RING end (B02-SH01, LF-KITCHEN):** the board's `(-0.55, 1.55, +3.45) yaw -4, f 1150, hy 760` put Mint at screen right behind the ring (t1 sheet). Look-pass lens `(-1.30, 1.55, +3.40) yaw +20, f 1150, hy 1060, pitch -6`: rig x ≈ 890, Mint x ≈ 630, Mom x ≈ 180; Mint ≈ 570 px tall (≥ 420). The reveal's start lens needs re-solving to end here.
- **MOM-JUICER feet z +0.30 → +0.14**: from +0.30 the reamer at z -0.30 is a 0.64 m reach at 0.94 m (over shoulder height + 2 × bone in depth). Hands hidden in front of her in the back view; arms drawn behind the torso, elbows out.
- **INSERT-THEATRE cast ×1.45** of the board estimates (150–170 px read as specks at 270 px); Sweet x 540 → 715, Sour 380 → 455, Bitter 260 → 245 so all three sit inside the curtains; spot A follows Sweet (x 715), spot B follows Sour. Curtain fullness 0.3.
- **SET-KITCHEN dressing added** (UT12): ceiling plane, crown line, an open shelf over the window with five jars and a hanging pothos at its left end, a pendant lamp over the sink, a blue striped rug at the sink. No clock, no mint plant.

### Measures

- Lead (estimated from the frames, MEASURE anchors not dumped): LF-LIVE Mint head top ≈ y 232, glass hand ≈ y 920 (lead ≈ 690 px), face and mouth above y 1060; LF-KITCHEN Mint ≈ y 888–1460 (≈ 570 px), faces ≈ y 940–1000; LF-THEATRE Bitter ≈ 300 px, Sweet ≈ 260 px, Sour ≈ 240 px tall on screen (brief target ≥ 300 px: Sour and Sweet short, open).
- `scripts/caption-zone.py` (default band 860:1248): LF-LIVE mean 0.73 / p95 1.00, LF-KITCHEN 0.811 / 0.955, LF-THEATRE 0.56 / 0.865; all `pass: false` (bright backgrounds under the band). The outline caption reads on the sheets; backdrop or band treatment is Editor's call (open).

### Anatomy check (section 1 action lines from the board; blind reads on the sheets above)

- anatomy check: LF-LIVE (B01-SH01 f0) MINT: reads as a young woman drinking orange juice from a glass held to her mouth; R arm: shoulder → elbow down and out beside the ribs → hand gripping the glass at the mouth (the forearm overlaps the upper arm in this frontal view and reads as one wide sleeve wedge); L arm: shoulder → elbow slight bend at the waist → relaxed hand beside the thigh; legs cropped at the thighs; weight on both feet (not visible). AN01–AN12 ok; AN13 ok (palm toward the face, elbow down by the ribs); AN14 ok (LEFT arm at rest, wrist about crotch height); AN15 open: the R elbow bend is hidden in the overlap, not judged on a 2x crop; sheet `out/edu53/looks/v2/LF-LIVE-540.png`, `out/edu53/looks/v3/sheet-looks.png`.
- anatomy check: LF-KITCHEN (B02-SH01 end) MINT: reads as a girl standing with a glass of juice at her chest, smiling; R arm: shoulder → elbow back by the ribs → mitten on the glass at the chest; L arm hanging; legs straight to both feet on the rug with a contact shadow; weight on both feet. AN01–AN12 ok; AN13–AN14 ok; AN15 not judged at this scale (mitten, ≥ 3 m); open: at 540 px the mitten repaint over the glass reads slightly dark/greenish at the glass top (`set-kitchen.ts` `paintMintFar`), Boss to settle at the build; sheet `out/edu53/looks/v3/sheet-looks.png`, `out/edu53/looks/v3/LF-KITCHEN-540.png`.
- anatomy check: LF-KITCHEN MOM: reads as an older woman with her back to us working at the counter (hands out of sight in front of her); R and L arm: shoulder → elbow a little out past the sides → hands hidden in front of the body at the reamer; legs straight, both feet on the floor with a contact shadow; weight on both feet. AN01–AN12 ok (AN07 hands not visible by design: back view, the squeeze action itself is a W5.2 build); AN13 n/a (forearms hidden); AN14 ok; AN15 not judged; open: the floral blouse print and the mustard apron front do not show from the back; sheet as above.
- anatomy check: LF-THEATRE SOUR: reads as a lemon wedge leaning forward, pulling something by the hand; R (back) arm: shoulder → straight back to its mitten closed on Bitter's hand; L arm swinging forward; front leg forward, back leg pushing; weight on the front foot. AN01–AN12 ok at board scale (mitten character, no elbows by design); AN13–AN15 n/a (stick limbs); sheet `out/edu53/looks/v2/kt-540.png`.
- anatomy check: LF-THEATRE BITTER: reads as a grumpy bitter gourd being dragged, leaning back with feet braced, one arm stretched to the lemon, the other folded; weight on its heels. AN01–AN12 ok at board scale; AN13–AN15 n/a; sheet as above.
- anatomy check: LF-THEATRE SWEET: reads as a pink wrapped candy standing in a dimmed spot, faint smile, mittens out; no action. ok; sheet as above.

### Thumb check (hand-drawing section 7)

- Hand line: `MINT RIGHT hand, grip, shows back, fingers screen right` (LF-LIVE). Picture: back of the hand toward the lens, fingers wrapping the front of the glass to screen right, thumb on the upper edge near the rim. thumb check: MINT RIGHT (LF-LIVE): up/screen-left edge of the grip ok. `handFacing` not run (open: run it at the build on the Hands3D hand).
- Hand line: `MINT LEFT hand, relaxed, shows back, fingers down` (LF-LIVE). Picture: back of the hand, fingers down beside the thigh, thumb toward the body (screen left). thumb check: MINT LEFT (LF-LIVE): screen left ok.
- Mittens (LF-KITCHEN Mint RIGHT on the glass; theatre mittens): no thumb lobe drawn; n/a.

### Deviations from the brief (recorded)

- Five-finger hands in LF-LIVE are the kit macro hands painted into the canvas (`mid-hands` `placeMidHand` + `paintHandMacro`), not the `Hands3D` layer the brief names; the shot build moves them to `Hands3D`. The front sip is a new `MINT_SIP` hand placement in `set-kitchen.ts` (SP53-2: eyes and brows read over the rim at 270 px; the juice surface tilt is not modelled).
- No ring catchlights in the eyes yet (LF-LIVE); the ring-light key is a soft warm bloom on the face only.
- Finished-grade texture is light (texture washes, tile grout, floor and rug lines); the cast figures are the kit rig as is.

### Open / remaining (next invocation)

1. Look stills not painted: LS-MINT, LS-MOM, LS-PROPS, LS-LIVE-UI, LS-THEATRE-CAST (brief table); CK-SINK (SP53-3 brush in profile) optional.
2. Viewer check (coordinator, fresh film-apply) on `sheet-thumbs.png` and `sheet-looks.png`; rows/`looks` in review-rows.json (film-apply).
3. Theatre cast below the ≥ 300 px target for Sour and Sweet; Sweet's dim reads mauve rather than pink at 270 px.
4. Store archive of `out/edu53/looks/`.

## Look-frame fix round 0 (Film, 2026-11-29)

Input [fixlist round 0](short/fixlist.md#round-0-look-frames-viewer-check-film-apply-2026-11-29) on v3. Checkout `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files. Stills via `render-looks.sh v4 LF-LIVE LF-KITCHEN LF-THEATRE` (one Chrome); `tsc --noEmit` clean for `src/painted/edu53/`. Not user-approved; thumbnails not re-rendered (they share the code, so a re-render picks up the fixes).

- Images: `out/edu53/looks/v4/LF-LIVE.png`, `LF-KITCHEN.png`, `LF-THEATRE.png`; sheet `out/edu53/looks/v4/sheet-looks.png` (270 px); crops `out/edu53/looks/crops/v4-live-540.png`, `v4-wrists.png` (both 3D-hand wrist joins, full res), `v4-kit-mom2.png` (Mom, full res), `v4-th.png` (stage, 0.67x).
- **User instruction (chat, 2026-11-29):** "มือใช้ three วาดนะ", narrowed to "แค่ฝ่ามือก็ได้มะ three แขนเป็น paint เหมือนเดิมได้มะ". LF-LIVE's two hands now render in `Hands3D` with `handOnly` (palm and fingers from the wrist) over the canvas; arms stay painted (`noHand`, `exact` to the 3D wrist); `paintHandMacro` removed from `set-kitchen.ts`. LF-KITCHEN and LF-THEATRE show mittens only (≥ 3 m figure scale and board mittens): kept painted, not read as covered (confirm at R2). A first v4 try with the 3D forearm and sleeve tubes made both forearms about twice the painted sleeve width; replaced by the hand-only layer before the user's narrowing arrived.
- **W5 Boss build note:** every EP53 five-finger hand is `Hands3D` `handOnly` joined to the painted forearm at the wrist (same skin tone, outline weight, wrist width; check the join on a full-res crop). Mint's live pose: `mintLiveRig` / `mintLiveHands` in `set-kitchen.ts` (glass as a depth capsule). Kit note for Boss: the back-view `bob` in `src/painted/kit/back.ts` stops at v 0.88 and leaves a chin-like skin U under the hair; EP53 paints the nape over it in `paintMomExtras` (episode overlay), the kit fix is Boss's.

| Finding | Fix | Status |
| --- | --- | --- |
| L0-1 toothbrush | Tumbler `BRUSH_CUP` z -0.40 → -0.15: about 205 px tall (x ~810-885, y ~850-1050); opaque `#ff8fb0` handle about 20 px wide with outline, neck, white bristle block, outlined foam cap about 64 px wide, tumbler outline `#6f8792` | fixed (reads as a toothbrush at 540; at 270 a pink stick with a white foam top) |
| L0-2 LEFT hand | `HANG` back to the lens (`b` [0.3, 0, 0.95]), fingers along the forearm; `Hands3D` hand only. `handFacing`: shows back, thumb left. Four fingers side by side, slight curl, none crossing; wrist in the painted cuff, no gap | fixed; minor: the thumb stands out from the index more than a fully relaxed thumb |
| L0-3 RIGHT arm | Painted forearm over the upper arm (`paintForearm`, `#a28fbb`, own outline, round elbow end); elbow at about x 270, y 1280, outside the torso | fixed; minor: the two chat bubbles (LIVE-UI, translucent) cross the forearm near the wrist, so not "shoulder only" |
| K0-1 Mom chin | Nape hair painted down to v 1.24 with a curved hem; narrow neck below; no jaw | fixed (episode overlay; kit bug logged for Boss) |
| K0-2 Mom read | Pure back view kept (no turn needed): reamer moved beside her RIGHT side (`REAMER_AT` -0.84, -0.15), half on the cone, RIGHT arm shoulder → elbow out at `MOM_ELBOW` → mitten on the half (upper 0.99, fore 1.01 × bone, reach 0.88 of two bones; shoulder estimated); grey strands at both temples, gold reading-glasses frame across the crown, coral five-petal flowers on the blouse back, mustard neck strap, waist bow and side edges; skirt slate `#6d7584`, kit belt dropped | fixed; the glasses are small at 270 |
| T0-1 stage banner | Wooden deck in perspective (far edge board y 1097 → screen ~1060), tongue lying on it (far edge ~600 px, rounded tip ~850 px at screen ~1320), centre groove, knobs and straight edges removed, backdrop down to the far edge, cones to the pools, cast feet +22 (screen ~1165-1190) | fixed |
| T0-2 drag | Sour leans 17° in a stride, front knee forward, free arm down and forward (≥ 75 screen px clear of Sweet); Bitter leans back 17°, feet braced toward Sour, two drag marks behind the heels; Bitter's LEFT arm and Sour's RIGHT arm on one straight line through the grip; Sweet 735, Sour 440, Bitter 235 | fixed |
| M items | Pendant lamp off in CAM-LIVE (`lamp: false`); Sweet's dim now value-only (black mix, hue kept); jug moved (-0.60, -0.45), so it now shows at the left edge of LF-LIVE under the chat | done; not done: Mint's face (calm, no catchlights), glass rim at the lip, beige cabinet sliver at the right edge, LF-KITCHEN ceiling share, Mint's laugh, ring/pole gap, Sour/Sweet under 300 px, curtain sliver |

Measures: `scripts/caption-zone.py` (band 860:1248) LF-LIVE mean 0.712 / p95 1.00 `pass: false` (as v3: bright set under the band; Editor's band call stays open). Hand check `npx tsx scripts/edu-series/ep53/short/check-hands.ts`: MINT RIGHT `{shows: edge, thumbOnScreen: up}`, MINT LEFT `{shows: back, thumbOnScreen: left}`; Mint upper arm 1.08 × bone, forearm 1.05 × bone (the kit `placeMidHand` IK lengths, open against the 1.05 rule for the upper arm: kit default).

Anatomy check (v4 sheet `out/edu53/looks/v4/sheet-looks.png`, crops above):

- anatomy check: LF-LIVE MINT: reads as a young woman drinking orange juice from a glass at her lips; R arm: shoulder → elbow down and out beside the ribs (outside the torso) → forearm up over the upper arm → hand gripping the glass at the mouth; L arm: shoulder → elbow slightly bent at the waist → relaxed hand by the thigh, back to the lens; legs cropped at the thighs; weight on both feet (not visible). AN01–AN12 ok; AN13 ok (grip, elbow down by the ribs); AN14 ok; AN15 ok on the 540 view (round elbow end); AN04 open: upper arm 1.08 × bone (kit IK default).
- anatomy check: LF-KITCHEN MOM: reads as an older woman with her back to us pressing an orange half on a glass reamer at her right side; R arm: shoulder → elbow out to the side → forearm down → mitten on the half; L arm: hidden in front of her body (elbow out past her left side); legs straight, both feet on the floor with a contact shadow; weight on both feet. AN01–AN12 ok (AN08: elbow out, pressing down); AN13 n/a (mitten); AN14 n/a (both arms in action); AN15 not judged (3.4 m).
- anatomy check: LF-KITCHEN MINT: unchanged from v3 (glass at the chest, mitten); AN01–AN14 ok; AN15 not judged.
- anatomy check: LF-THEATRE SOUR: reads as a lemon wedge striding right and leaning into a pull, one arm straight back to Bitter, the other swinging down and forward; front knee bent forward, back leg pushing; weight on the front foot. AN01–AN12 ok at board scale; AN13–AN15 n/a (stick limbs).
- anatomy check: LF-THEATRE BITTER: reads as a grumpy bitter gourd dragged, leaning back on braced feet with drag marks, one arm pulled straight to the lemon, the other folded; weight on the heels. AN01–AN12 ok at board scale; AN13–AN15 n/a.
- anatomy check: LF-THEATRE SWEET: reads as a pink candy in a dimmed spot, faint smile, mittens out; no action; ok.

Thumb check (hand-drawing section 7):

- `MINT RIGHT hand, grip, shows edge (back three-quarter), fingers screen right` (LF-LIVE): rule (back of a right hand, fingers right) → thumb counter-clockwise = up; `handFacing` up; picture: the thumb is behind the glass at its upper edge near the rim (hidden by the glass capsule), fingers across the front. thumb check: MINT RIGHT (LF-LIVE): up ok.
- `MINT LEFT hand, relaxed, shows back, fingers down` (LF-LIVE): rule (back of a left hand, fingers down) → thumb clockwise = screen left; `handFacing` left; picture: thumb toward the body, screen left. thumb check: MINT LEFT (LF-LIVE): screen left ok.
- Mittens (Mom RIGHT on the half, Mint RIGHT on the glass in LF-KITCHEN, theatre mittens): no thumb lobe; n/a.
- arm check: MINT RIGHT and LEFT (LF-LIVE): attached ok (3D hand on the painted cuff, no gap, crop `v4-wrists.png`); MOM RIGHT (LF-KITCHEN): attached ok.

## Review rows R2 (film-apply, 2026-11-29)

`EDU-EP53-ROWS-R2`: `looks` (v4 LF-LIVE B01/B04, LF-KITCHEN B02, LF-THEATRE B03), question Q3 (three.js hands vs painted mittens, image `v4-wrists.png`), lede/eyebrow updated (voice 62.4 s); shot rows unchanged. Built `out/review-pages/EDU-EP53-SHORT/` (4 pv files); not published. `out/edu53/looks` archived to the store (log `out/logs/ep53-looks-archive.log`).

## W5.1 re-time (film-apply, 2026-11-29)

`EDU-EP53-BOARD-R2` (ready-for-dev, checked-with-audio, 1872 f) and `EDU-EP53-ROWS-R3` (timed; `python3 -I scripts/storyboard-page/build.py` output `out/review-pages/EDU-EP53-SHORT/`; not published). Projection: `python3 -I scripts/edu-series/ep53/short/projection.py [SHOT]`. No render, no frame check: all positions are projected numbers. Camera and position refinements are listed in the storyboard change log; open items OI-1–OI-8 in its dependency table. Not user-approved; no ear check.

## W5.2 Boss batch H1 (Boss, 2026-11-29)

Shots B01-SH01, B01-SH02, B01-SH03, B02-SH01, B02-SH02, B02-SH04, B02-SH05, B02-SH06 on `EDU-EP53-BOARD-R2`; checkout `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files. Stills only (no video), `sh scripts/edu-series/ep53/short/render-shots.sh h1-v3 ...` (one Chrome). `tsc --noEmit`: no errors in `src/painted/edu53/` or `scripts/edu-series/ep53/`; `context-map.py` 0 problems (one pre-existing uncovered kit module). Not committed, not published, not user-approved.

- New: `src/painted/edu53/shots53.ts` (shared interface for H1/H2/E1), `shots-h1.ts`, `shots-index.tsx`, `scripts/edu-series/ep53/short/render-shots.sh`. Extended: `set-kitchen.ts` (world-facing bodies, `HandKey` keyed five-finger hands by grip/palm point, `mittenChain`, `paintFig`, `glassOf`/`glassOccluder`, `paintMittenGlass`, Mom `squeeze-orange` twist, front Mom extras redrawn), `cast53.ts` (`FORCED_SMILE`, `GAG_FACE`, `paintCheeksPuffed`, `paintTearLines`), `live-ui.tsx` (`viewersText`, `chatAt`, bubble pop, floating hearts), `look.tsx` (`LookPicture`, picture-stage `zoom`), `check-hands.ts` (every H1 Hands3D hand).
- Sheets (270 px, viewed): `out/edu53/shots/sheet-h1-v3-<shot>.png` (8), `sheet-h1-v3-ends.png`; 540 crop of the 3D hands `crop-h1-v3-hands540.png`; frames `out/edu53/shots/h1-v3/` (76).
- Measures: hand check all lines match (`npx tsx scripts/edu-series/ep53/short/check-hands.ts`); every arm upper 1.08 / fore 1.05 × bone (kit IK default, AN04 open as the look pass); Mom's reach to the glass 0.76 of two bones. `caption-zone.py` fails on every set frame (mean 0.74–0.84; OI-4, Editor).
- Deviations: B01-SH03 RIGHT hand line implemented `shows back, fingers screen right, thumb up` (board's `fingers screen left` with the back showing puts the thumb down on an upright glass); B02-SH04 walk in left profile (heading −90) then a turn to the three-quarter at MINT-STOMP (heading −60) over 44–50, not a 30-degree crab walk; MOM-TURNED heading 40 (≤ 45 deg off the CAM-TWO lens); B02-SH06 Mint's shoulder is a soft lilac edge (her figure put half her face in the edge); B02-SH06 chest glass y 1.00 (1.10 sat at Mom's neck); B01-SH03 glass x −0.24 and fan x +0.17.
- Open: jug reads as a second glass behind the held glass (B01-SH02, B02-SH05; E1 jug pass or Film); fan hand touches the cheek at local 9–10; OI-6 phone wipe over Mint's face in B02-SH01 local ~10–18 (check at draft); walk foot planting not locked to the board footfalls 24/40; ring catchlights not painted; Mom's grey temple strands read as streaks at 540.
- B02-SH04 walk (added after h1-v3): stride 1 and walk phase = travel fraction (one cycle over 12–48); legs still overlap through local 16–36 in profile and in a heading −60 try (`out/edu53/shots/sheet-h1-v4-B02-SH04.png`, the −60 try, reverted to the profile walk). AN10 open: needs a kit walk-phase check (cycles vs steps) by the next Boss pass.

## Sound (Ton, W5.2s, 2026-11-29)

- SA3 room-tone prompts for the inside-the-mouth hush returned takes with voice-like formants; synthesized filtered noise instead.
- SA3 does not deliver pitch gestures reliably (sag, sour bend, falling dimmer): none of 4 bassoon takes sagged; pitch ramps in sound-build.py did.
- `reveal_harp-gliss-reassure_01` ends before the scratch frame; `_02` is the one used.
- process_audio loudness at -14 LUFS falls into dynamic mode for beds with peaks; music was set to -16 to stay linear (guitar, pit), ambience stayed dynamic.

## W5.2 Boss batch H2 (Boss, 2026-11-29)

Shots B03-SH01, B03-SH03, B03-SH04, B03-SH05, B03-SH06, B04-SH01, B04-SH03, B04-SH04 on `EDU-EP53-BOARD-R2`; checkout `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files. Stills only (`render-shots.sh h2-v1 … h2-v5`, one Chrome). `tsc --noEmit`: 0 errors in `src/painted/edu53/`, `scripts/edu-series/ep53/`. Not committed, not published, not user-approved.

- New: `src/painted/edu53/shots-h2.ts` (8 shots; `paintTheoryDoodle` stand-in for B02-SH07's doodle, `FROZEN_SMILE`, `paintCrossEyes` = `new: cross-eyed`, `new: brush-teeth` key + painted brush under the 3D fist). Extended (defaults unchanged): `theatre.ts` (test glass `GLASS_H` 170, Sour `SourOpts` stand/march/rim/puff/grimace/tinge, Bitter sit, `sweetOff`, `sourSpot`), `set-kitchen.ts` (`KitchenOpts.brushOut`, `tubeFlat` + `tubeAxis`, `tap` stream; `paintFlatTube`), `live-ui.tsx` (`selfie` frame + shutter dot), `look.tsx` (`hands.props` → `Hands3D` props), `shots-index.tsx` (H2 in `shotFn`), `check-hands.ts` (H2 hands).
- Sheets (viewed): `out/edu53/shots/sheet-h2-v3-<shot>.png` (B03-SH01, SH03, SH04, SH05, SH06, B04-SH03), `sheet-h2-v5-B04-SH01.png`, `sheet-h2-v5-B04-SH04.png`, `sheet-h2-v5-ends.png`, `sheet-h2-v3-mix.png`; crops `crop-h2-v4-sh04.png`, `crop-h2-v4-b04sh01.png`.
- Measures: hand check lines in the handoff (`npx tsx scripts/edu-series/ep53/short/check-hands.ts`); every arm upper 1.08 / fore 1.05 × bone (kit IK default, AN04 open as H1). `caption-zone.py` fails on every end frame (mean 0.47 theatre … 0.84 kitchen; OI-4, Editor).
- Dark forearm (H1 sheet): cause is the forearm repaint colour `WELLNESS.shade` in `shots-h1.ts` `mintLive` (line 69) and `set-kitchen.ts` `paintMintLive` (fix round 0 L0-3); H2 repaints in `WELLNESS.top`.
- Deviations: test glass 170 px + foam (board 319) so Sour's mittens reach the rim (AN07); MOM-BEHIND x −0.85 and MOM-LEAN-IN (−0.38, 0, +0.32) (faces overlapped at board positions); B03-SH06 the phone is tossed screen left off frame 71–76, torso turn 35° (25° left the reach behind her), reach hand at (−0.22, 1.08, 0.66); B04-SH01 brush grip at (+0.12, 1.33, +0.12), thumb along the handle to the mouth (fingers up, not "screen right"), far LEFT hand five-finger on the counter (edge shows), lowered brush hand 0.95 m, head turn = body heading 180 → 135; 3D toothbrush not built (painted brush under the 3D fist); B04-SH04 zoom folded into the lens (canvas scale below 1 shows its edge), Mint's empty curl keeps the grip shape.
- Open: B04-SH04 chat column (x 60–560, y 806–1040) covers Mom's chin and the sip glass (board conflict; Film/Editor); B04-SH01 near elbow knob reads large at hip height in the bend/hold frames; B03-SH06 reach crosses the chest to the opposite shoulder (AN13 limit); B03-SH05 Mint's head still clips Mom's right cheek; tap stream barely visible at 270 px; kit body frame (`bodyFacing`) shoulders sit at 1.06–1.14 m while `paintFig` paints t 1.2, so `keyOf` keys for a left hand land low (B04-SH04 Mom sip keyed in world instead).

## W5.2 Boss batch E1 (Boss, 2026-11-29)

Easy shots B01-SH04, B02-SH03, B02-SH07, B03-SH02, B04-SH02 on `EDU-EP53-BOARD-R2`; checkout `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files. Stills only. `tsc --noEmit`: 0 errors in `src/painted/edu53/`, `scripts/edu-series/ep53/`. Not committed, not published, not user-approved.

- New: `src/painted/edu53/shots-e1.ts`, `e1-layers.tsx`. Extended: `look.tsx` (`LookDef.filter`, `overlay`), `shots-index.tsx`, `set-kitchen.ts` (pitcher jug with spout, handle, orange wheels and `drip`; segmented halves; tube with ribbed cap, crimped tail and serrated mint leaves; solid chrome tap when the lens is close), `check-hands.ts` (E1 hands).
- Changed outside E1: `shots-h2.ts` B03-SH01 now shows the board's ink doodle (`TheoryDoodle`) instead of the `paintTheoryDoodle` stand-in (removed), so it matches B02-SH07. The jug, halves and tube changes show in every kitchen shot.
- Sheets (viewed): `out/edu53/shots/sheet-e1-final.png` (20 frames), `sheet-e1-turn.png` (B02-SH07 turn), `sheet-e1-final-sh07.png` (B02-SH07 after the turn change; Mint about 770 px and Mom about 700 px tall at 1080x1920, read by eye), `sheet-e1-v7-hands540.png`, `crop-e1-sh07.png`, `crop-e1-jug-sh02.png` (before the orange wheels), `sheet-e1-v5-jug.png`, `sheet-e1-reg.png` (other shots after the prop changes). Frames `out/edu53/shots/e1-final/`.
- Measures: hand check B02-SH03 RIGHT back/up, LEFT edge/up then back/left (out of frame at the freeze); B04-SH02 RIGHT back/up (edge/up at 87), LEFT back/left; upper 1.080, fore 1.050 x bone. `caption-zone.py` fails on end frames (mean B01-SH04 0.844, B02-SH03 0.604, B02-SH07 0.789, B03-SH02 0.841, B04-SH02 0.761 at local 62; OI-4, Editor).
- anatomy check: B02-SH03 MINT: reads as leaning to the phone, glass in her RIGHT hand at the chest, LEFT arm going down out of frame, grin frozen grey; AN01-AN15 ok except AN04 (kit IK 1.08, open as H1); sheet `sheet-e1-final.png`.
- anatomy check: B02-SH07 MOM: reads as holding the juice at her chest and pointing screen right behind Mint; upper arm foreshortened back, forearm level; AN01-AN15 ok except AN04 as above; sheets `sheet-e1-final.png`, `crop-e1-sh07.png`. MINT: hands on hips, scowling at Mom then toward the tube; AN01-AN15 ok except the turn (below); sheet `sheet-e1-turn.png`.
- anatomy check: B04-SH02 MINT: reads as presenting the juice beside her face then bringing it to her lips, LEFT arm hanging; AN01-AN15 ok except AN04 as above; sheet `sheet-e1-final.png`.
- Deviations: B02-SH07 Mint turns her body (heading -35 to 30 through the front over local 40-52; the kit has no head-only turn) and starts at -35, not -60 (which draws her in profile through this lens); Mom's point hand keeps the board position, 0.2 m from the shoulder, so the arm is not 90 % straight (elbow set back in depth); B01-SH04 adds drawer and door fronts under the counter; vignette 0.18 drawn as about 36 % dark at the corners.
- Open: B01-SH04 lower half is cabinet front (board lens and projection; Film if it should be tighter); B03-SH02 tubes cover the right part of the foam and brush head at local 48-60 (board positions); B02-SH03 chat column covers the lower part of the glass; B02-SH03 and B04-SH02 forearms are `WELLNESS.top` while neighbours B02-SH02 and B01 (`mintLive`) still use `shade` (colour changes at the cut until the fix round); B04-SH03 and B04-SH04 paint the full tube, B04-SH02 the flat one (BOARD-R2: flat from B04-SH01), fix pass.

## W5.2 batch check (film-apply, 2026-11-29)

21 shots, stills only, rendered at current code with `render-shots.sh batch-v1` into `out/edu53/shots/batch-v1/`; sheets `out/edu53/shots/sheet-batch-{b01,b02a,b02b,b03a,b03b,b04,extra}.png`, crops `crop-batch-{a..f}.png`. Findings: [fixlist.md](fixlist.md) Round 1 (R1-01..R1-23; 11 must-fix). No code changed. Not done: video or motion between the sampled frames, per-hand full-resolution thumb check, arm-ratio and caption-zone re-measurement (builder figures stand).

- anatomy check: MINT live shots (B01-SH01..SH03, B02-SH02, SH03, B04-SH02..SH04): reads as a girl drinking and reacting on a live; findings R1-01, R1-08, R1-14; sheets `sheet-batch-b01.png`, `-b02a`, `-b04`.
- anatomy check: MINT room shots (B02-SH01, SH04, SH05, SH07, B03-SH05, SH06, B04-SH01): findings R1-04 (AN10), R1-06, R1-13 (AN15); sheets `-b02b`, `-b03b`, `-b04`.
- anatomy check: MOM (B02-SH01, SH05..SH07, B03-SH01, SH05, B04-SH04): findings R1-03, R1-05, R1-16; sheets `-b02b`, `-b03a`, `-b04`.

## W5.2 fix round 1, boss-apply lines (2026-11-29)

R1-01, 02, 07, 09-12, 17-23 on `EDU-EP53-BOARD-R2`; checkout `claude/c186-663084` + uncommitted EP53 files. Stills only, not committed, not published, not user-approved. Statuses per line in [fixlist.md](fixlist.md). R1-03-06, 08, 13-16 are left for the `boss` pass.

- Code: new optional fields, defaults unchanged: `KitchenOpts.noJug`, `KitchenOpts.tapZ`, `LiveUIState.chatRight`/`heartY`, `paintRig` `dx` / `paintPhone` shift; `TUBE_FLAT_AT` moved to `set-kitchen.ts`. `paintMintLive` forearm colour also changes the look compositions; approved look frames not re-rendered.
- Sheets (viewed), `out/edu53/shots/`: `sheet-r1-live.png`, `sheet-r1-room.png`, `sheet-r1-inserts.png`, `sheet-r1-v2-sh0201.png`, `sheet-r1-v3.png` (final B03-SH04), `crop-r1-540.png`, `crop-r1-v3-540.png`, `crop-r1-v4-540.png` (final tap). The earlier sheets show the older B03-SH04 positions, tap and B02-SH01 rig shift.
- Checks: `tsc --noEmit` 0 errors in `edu53`; `check-hands.ts` exit 0, upper 1.080 / fore 1.050 x bone. `context-map.py` exit 1 (630 modules, 1 uncovered; pre-existing). `caption-zone.py` and seek parity not re-run.
- anatomy check: no pose, arm, hand or face value changed (Mint's panic position moved 2 cm; theatre cast x path changed); the batch-check records stand.
- Open for the `boss` pass or Editor: B04-SH04 Mom at the left edge and shared glass (R1-03) with the new chat side; B04-SH04 hearts now rise over Mint's ponytail (y 520-780, x 815-870).

## W5.2 fix round 1, boss lines (Boss, 2026-11-29)

R1-03, 04, 05, 06, 08, 14, 16 worked on `EDU-EP53-BOARD-R2`; checkout `claude/c186-663084` + uncommitted EP53 files. Stills only (`render-shots.sh r2-*`), not committed, not published, not user-approved. Statuses per line in [fixlist.md](fixlist.md). **R1-06 is not met; R1-16 is partly met; R1-13 and R1-15 were not reached.**

- Code: `shots-h1.ts` (B02-SH04 profile walk: `walkPhase`, `walkStride`, `walkTravel` integrate the kit profile leg formula so the weight foot holds still; `mintWalk` takes `view`; B02-SH06 lower-third grip), `shots-h2.ts` (B04-SH04 `MOM_LEAN_IN` (-0.50, 0, 0.0), new `MOM_PLUCK` with walk-in, pluck and step back, lens zoom 0.76-0.78, `KEY_ML_SIP` carried with her, `KEY_ML_LOW` in front of her chest; exported `POINT_OFF` + `pointAlongArm` for B03-SH01; B03-SH06 heading 62 and a reach along the line to `BRUSH_CUP`; B04-SH03 strangled smile; B03-SH01 lower-third grip), `shots-e1.ts` (B02-SH07 point from `POINT_OFF`, painted index along the forearm), `cast53.ts` (`paintCheeksPuffed` narrower; new `paintStrangledSmile` = `new: strangled-smile`).
- Finding (kit, for dev-findings when reviewed): `paintFig` with `facing` picks the view from the lens angle, and the kit swings the legs only on a profile body (`cast.ts` legs, front/three-quarter path lifts the feet only). A walk seen at 60-80 deg off the lens glides; force `view: 'left'|'right'` for the walk. With the kit's knee-bend lag, the weight foot is the one moving back, not the lower one.
- Sheets (viewed), `out/edu53/shots/`: `crop-r2-w1-walk.png` (B02-SH04 local 8,12..48 every 2, 50, 53; fixed crop window for foot spots), `sheet-r2-m7-B04-SH04.png` (frames 40+ final), `sheet-r2-m6-B04-SH04.png`, `crop-r2-m9-sh04.png` (pluck 21, 27 final margin), `crop-r2-m6-sh04.png` (31, 50, 90 margin and glass), `sheet-r2-f1-faces.png` + `crop-r2-f2-faces.png` (B04-SH03 final band, B01-SH02 cheek), `sheet-r2-p3-point.png` (B03-SH01, B02-SH07), `sheet-r2-l2-B03-SH06.png` (lunge 71-97 every 3), `sheet-r2-g1-glass.png` (B02-SH06, B03-SH01 glass). Baseline before the pass: `sheet-r2-v0-{walk,mom,misc,nice}.png`.
- Checks: `tsc --noEmit` 0 errors in `edu53`/`ep53`; `check-hands.ts` exit 0, every hand upper 1.080 / fore 1.050 x bone; measured wrist bend of the B03-SH01 point 1-3 deg; Mom's pluck reach 2.0 bones. `caption-zone.py`, seek parity and video not run.
- thumb check: B03-SH01 MOM LEFT point, back, fingers screen right: thumb down (code `back/down`); not confirmed at 540 px. B03-SH06 MINT RIGHT open-spread at 97: `back/left` (code); picture not confirmed.
- anatomy check: B02-SH04 MINT: reads as stomping left in profile, glass at her chest, near arm swinging; R leg/L leg alternate, footfalls 24/40 with the front foot held on its spot; AN01-AN15 ok except AN04 (kit IK 1.08, open as H1) and a view pop three-quarter → profile at local 12; sheet `crop-r2-w1-walk.png`.
- anatomy check: B04-SH04 MOM: reads as walking in, taking Mint's glass, stepping back beside her and sipping; L arm shoulder → elbow down → hand on the glass; AN01-AN15 ok except AN04 as above; step back 31-40 is a front-view lift walk (no stride, kit); sheets `sheet-r2-m7-B04-SH04.png`, `crop-r2-m9-sh04.png`. MINT: unchanged pose.
- anatomy check: B03-SH01 / B02-SH07 MOM: reads as pointing screen right with the elbow down by her side, forearm level, index along it; AN01-AN15 ok except AN04 as above; sheet `sheet-r2-p3-point.png`.
- anatomy check: B03-SH06 MINT: reads as turning to the counter and reaching toward the tumbler, but R arm: shoulder at her back (screen left) → elbow behind the torso → hand beyond the chest; AN06/AN13 open (arm anchored on the far shoulder, crosses the body); sheet `sheet-r2-l2-B03-SH06.png`.
- anatomy check: B04-SH03, B01-SH02 MINT: face-only changes; arms unchanged; sheet `sheet-r2-f1-faces.png`.
- Open: R1-06 (above); R1-16 about half the glass shows, not 60 %; R1-13 (B04-SH01 elbow knob, AN15 crop) and R1-15 (B03-SH03 Sour far arm) not started; B04-SH04 Mint's face stays the open grin while B04-SH03 ends on the strangled smile (Film: continuity at the cut); B04-SH04 framing now ~15 % wider than the board (Film); B03-SH06 start (after the R1-20 MINT_PANIC move) checked at local 0 and 60: no change seen.

## W5.3 draft assembly (Editor, 2026-11-29; BOARD-R2, VOICE-R1, ROWS-R3)

- Composition `EDU-EP53-SHORT` (`src/videos/edu-ep53`, overlay `edu53`), 21 hard cuts, 1872 f. `shots-index.tsx` lookup moved to `src/painted/edu53/shots-map.ts` (registerRoot file cannot be imported).
- Captions: K01-K35 in `captions.ts`, board windows (K01 from frame 0), EC04 71.4 px, EC05 pop-in, authored two-line breaks. EC01 stroke alone on every card (no box): checked on 35 card stills at 360 px, `out/edu53/cap/sheet-{1,2,3}.png`.
- OI-4: `caption-zone.py --band 1140:1344 --x 120:888` on textless stills: 0/35 pass (mean 0.575-0.878, p95 0.797-0.928); bright set. Handled by the stroke, judged by eye.
- Captions cross hands or the brush on K26/K27 (B03-SH06), K30 (B04-SH01); no face or chat bubble crossed in the sampled frames.
- OI-5: no listening. Word-locked events checked against pause edges (freeze 431, clash 761, scratch 1366) and faster-whisper words (doodle pop 833 inside "รสมิ้นต์", 829-841); no event moved.
- Sound: `short/sound-mix.py`; narration v2 = v1 with phone-mic colour on L05, L16, L17, L18 (make-up +0.3, -0.1, +1.1, +1.6 dB). Ton's gains unchanged (no LAYER_DB or ADJ). Cue-note moves: finale and flood +6.5 dB at 1811, slurp -4 dB from 1765, fizz 18 f, harp cut at 1366, scrub 8 f fade. Cue sheet: Editor added `sources` and the stem `exempt` only.
- `sound-cues.py`: 52/52 pass. `mix-levels.py`: no FAIL; warns B01-B04 bed dV 20.0-24.1 (above 20), background 19.5 and 19.7 on the L12 and L15 check words (target 20). Mix -15.8 LUFS, true peak -2.5 dBFS.
- Runtime: `tsc` no errors in edu53/edu-ep53 (13 errors in other tests); `context-map.py` 1 uncovered (`src/painted/kit/clip-circle.ts`, pre-existing). Seek order parity, frames 38, 39, 431, 1090, 1740: not byte-identical, PSNR 71.8-83.0 dB.
- Render needs Node 22 (`~/.nvm/versions/node/v22.18.0`); Node 20 fails on `fs.globSync`.
- Not done: nothing listened to; Studio preview not opened; audio on-screen sync not watched in motion.
- anatomy check: not re-run (no pose changed by the Editor); open lines stand.
- Draft cut rendered (`clips.mjs --full --draft --gl=angle`): `out/EDU-EP53-SHORT/clips/_draft_cut.mp4`, 540x960, 1872 f, 62.40 s, -15.8 LUFS, true peak -2.3 dBFS, silent last 4 f; 203 s. Archived (`store.py archive --kind ep53-draft-cut`); `review-rows.json` carries `draftCut`; page built, not published. Samples (one per beat of S01): `out/samples/EDU-EP53/EDU-EP53-SHORT/draft-R1/`.

## Viewer check, Draft cut round 1 (film-apply, 2026-11-29; ROWS-R3)

19 pass, 2 fail (B03-SH06, B04-SH04). Read: bundle, 6 sheets, 2 extra frames (`B03-SH06_2`, `B04-SH04_2`). Stills only; one-off actions between the start/middle/end samples are marked "not sampled", not failed. Verdicts: `out/EDU-EP53-SHORT/viewer-check/draft/verdicts.json` (`viewer-check.py record` not run).

| Shot | Reads as, without narration | Verdict | Findings (pose/hand/face; user taste) |
| --- | --- | --- | --- |
| B01-SH01 | A girl live-streaming while sipping orange juice | pass | H-M brush foam and toothpaste very small (UT02); A-M faint arcs on cheeks at end read as stray lines (UT07) |
| B01-SH02 | Close on a girl whose face screws up after a sip | pass | R-M angle reads as near front, shoulder lift not visible |
| B01-SH03 | Live: she gags, tongue out, tears, chat floods | pass | H-M glass and holding hand mostly behind chat bubbles (UT02); mouth fan not sampled |
| B01-SH04 | Counter: juice things, then a toothpaste and brush singled out | pass | H-M brush reads like a straw with foam, plant pot merges behind foam, props small (UT02); R-M lower half is bare cabinet (UT12) |
| B02-SH01 | Pull-back: she is filming with a ring light while a woman works behind | pass | R-M phone covers half of her face in the first frame; P-M tripod legs thin, no floor contact; R-M mum's squeezing is weak from the back |
| B02-SH02 | Forced smile for the live, glass and thumb up | pass | R-M tears are thick streams, not welling; A-M thumbs-up hand narrow, could read as a raised finger; H-M glass at the left edge |
| B02-SH03 | She leans in and the live freezes grey | pass | R-M lean to press stop is slight |
| B02-SH04 | Smile gone, she walks over to the woman with the glass | pass | R-M the two steps read as a mild walk, not stomping |
| B02-SH05 | She complains to the woman, who turns and takes the glass | pass | R-M glass stays near her own chin, not thrust at mum; apron wipe reads as hand on hip; A-M mum's hands over her back in the first frame |
| B02-SH06 | Mum sips calmly and says something with a knowing look | pass | R-M juice level drop not visible; P-M flat lavender shape (Mint) at right edge in first two frames |
| B02-SH07 | Two at the sink, daughter hands on hips, an ink bubble appears | pass | R-M mum's pointing arm mostly hidden behind Mint, reads as pointing at her; H-M fencing bubble small (UT02); P-M tripod legs without contact |
| B03-SH01 | Bubble pops, mum looks up surprised | pass | A-M end-frame left hand is raised and limp near the chest, does not read as dropping |
| B03-SH02 | Into the brush foam, three different tubes line up | pass | H-M grey lines on the big bubble read as stray sticks |
| B03-SH03 | A foamy glass on a stage; a fruit turns sickly | pass | R-M stage does not clearly read as inside a mouth; olive fruit can read as lime/kiwi; drink and swallow not sampled; R-M sparse, dark set (UT03, UT12) |
| B03-SH04 | Sweet dims, sour drags a grumpy green one on | pass | H-M bitter gourd reads like a cucumber; characters small (UT02); R-M lemon is yellow again after turning olive |
| B03-SH05 | Selfie check of her tongue, mum drinking behind | pass | R-M mum half cut by the left edge in two frames; Mint's sleeve crowds her |
| B03-SH06 | Sulking, then a tangle of arms as she turns | **fail** | **A-C end frame: arms broken. A hand with spread fingers hangs in front of the torso with no forearm, a second hand is up at the chest, and the far elbow juts out behind the back; no readable reach for the brush.** R-M pout/tongue on teeth not readable; phone vanishes on the turn |
| B04-SH01 | Brushing her teeth hard at the sink | pass | H-M flat tube and mouth foam too small (UT02); P-M juice glass and pitcher at right edge look unsupported at the sink; spit and left-hand wipe not sampled |
| B04-SH02 | Back on live, bright smile with foam at the mouth | pass | R-M lower juice level not visible |
| B04-SH03 | Sips, then a frozen grin with tears | pass | none |
| B04-SH04 | Mum leans into the live behind her daughter | **fail** | **R-C mum never reads as sipping (middle and end hold the glass at chest, half behind Mint's sleeve), so the takeover payoff is lost. A-C Mint's empty hand reads as a finger pointing at mum, not a glass grip; mum's other arm sticks straight out to the left edge.** (UT02, UT06, UT17) |

C findings and owner (for fix round 1):

1. B03-SH06, A-C broken arms on the turn and reach: **boss** (arm/movement). Not a decided-value fix.
2. B04-SH04, R-C mum's sip missing in the hold, and A-C both characters' hands/arms: **boss** (arm/movement). Escalate to film only if clearing the glass from Mint's arm needs a new framing or pose design.

## Viewer check round 2 design pass (Film, 2026-11-29; BOARD-R3, ROWS-R4)

R2-01 (B03-SH06) and R2-02 (B04-SH04) restaged in [storyboard.md](short/storyboard.md); ranges, VO, captions, cue frames and IDs unchanged. Positions from `short/projection.py` (BOARD-R3 entries added). No code edited, nothing rendered, not committed or published, not user-approved.

- B03-SH06: part a (0–70) Mint front-on at MINT-PANIC, no turn, phone kept at her hip; part b (71–97) CAM-BRUSH insert `(+0.48, 1.12, +0.38), yaw −8, pitch −10, f 1400, hy 860`, RIGHT `Hands3D` grip + painted sleeve from the left edge (elbow projects x −485 to −876, off frame), yank 92–97; internal cut on the scratch (global 1366). K27 crosses the internal cut (Editor).
- B04-SH04: Mom walks in to MOM-TAKE (−0.34, 0, +0.27) and stays; pluck 21–25 unchanged; glass at chin (205–214, 896–898) or lips (210–218, 835–838) after 40, clear of Mint's RIGHT shoulder (358–362); sip 2 116 → end, 70 → 55 → 35 %; Mint RIGHT arm drops to hang 27–37; Mom RIGHT arm hangs; Mint keeps the B04-SH03 end face; zoom 0.76 → 0.78 recorded on the board.
- anatomy check: not run in this pass (design only, no frames); action and hand lines written in both blocks; the boss pass runs sections 2–5 and the thumb check on the new frames.


## Viewer check round 2, boss build (Boss, 2026-11-29; BOARD-R3)

R2-01 and R2-02 built on `EDU-EP53-BOARD-R3`, checkout `claude/c186-663084` + uncommitted EP53 files. Stills only, not committed, not published, not user-approved; Editor re-cuts.

- Code: `src/painted/edu53/shots-h2.ts` B03-SH06 split into `b03sh06a` (0–70, CAM-MINT eased 0–70, Mint front heading 0, phone kept in the RIGHT grip, LEFT hang, brows/clench 62–68) and `b03sh06b` (71–97, `CAM_BRUSH` lens (+0.48, 1.12, +0.38) yaw −8 pitch −10 f 1400 hy 860; off-frame `LUNGE_BODY`; RIGHT `Hands3D` relaxed → cupped → `fist` on the handle, painted sleeve forearm from the left edge; brush lifted 0.06 m and tipped 92–97 via `brushPoseAt`); exported `B03SH06_CUT = 71`. B04-SH04 rebuilt on `MOM_TAKE`, `KEY_MT_CHIN`/`KEY_MT_LIPS`, `KEY_OPEN` → `KEY_RHANG` for Mint, Mom RIGHT hang, Mint strangled smile, `LEVEL_END` 0.35, new `paintTippedJuiceGlass` (`new: tipped-juice-glass`). `set-kitchen.ts`: `KitchenOpts.brushPose` + `brushAxis` (rest pose unchanged).
- Deviations (Film to accept): B03-SH06 grip is a `fist` (the glass `grip` stood the thumb up like a thumbs-up, r3-a1); hand enters at local 80 (board ~78); tumbler rock ±3° not built. B04-SH04 MOM-TAKE (−0.40, 0, +0.24) (board −0.34, +0.27 overlapped the heads ~50 px); sip tilt about 65° in the picture plane with the juice drawn level to the lip (25° did not read at 360 px); glass hand on the glass's upper half (glass −0.02 on the grip).
- Not met: the viewer-check samples of B04-SH04 frame 0 (Mom not yet in, walk-in starts local 3) and frame 82 (chin beam 62–104) do not show a sip by board timing; only 164 does. Film decides whether to retime. Mom's ear/right cheek still ~25 px under Mint's hair (faces and features clear). Sip read: fist + orange tipped glass at the mouth, eyes shut; the fist covers her mouth.
- Sheets (viewed): `out/edu53/shots/sheet-r3-fin-B03-SH06.png`, `sheet-r3-fin-B03-SH06-entry.png`, `crop-r3-a2-92-97.png` (540 px contact/yank), `sheet-r3-fin-B04-SH04.png`, `crop-r3-m8-mom.png` (sips 45/116/164 crop); frames in `out/edu53/shots/r3-fin/`.
- Checks: `tsc --noEmit` 0 errors in edu53/ep53; `check-hands.ts` exit 0 (log `out/logs/check-hands-r3.log`), every hand upper 1.080 / fore 1.050 × bone. Seek parity, caption-zone and video not run.
- thumb check: B03-SH06 MINT RIGHT fist (part b), back, fingers screen right: code back/up; picture: thumb not visible on the fist top (back view) — open. Part a MINT RIGHT phone grip edge/down, LEFT relaxed back/left: ok. B04-SH04 MINT RIGHT hang back/right ok; MINT LEFT back/left ok; MOM RIGHT hang back/right ok; MOM LEFT grip: code back/up at chin, back/left at lips — not confirmed in the picture (hand ~50 px), and the line's "fingers screen right" predicts thumb down: open.
- anatomy check: B03-SH06 MINT part a: reads as standing front-on sulking, phone in her RIGHT hand at the hip, then glaring screen right; R arm: shoulder → elbow out and down → hand on the phone at the hip; L arm hangs, hand at the hip; legs straight, weight on both feet; AN01–AN15 ok except AN04 (kit IK 1.08, open as H1). Sheet `sheet-r3-fin-B03-SH06.png`.
- anatomy check: B03-SH06 MINT part b: reads as a sleeved forearm coming in from screen left, the hand closing on the toothbrush handle and yanking it up out of the tumbler; R arm: elbow off frame left → forearm level → fist on the handle above the rim; AN07 ok (brush travels with the fist 92–97), AN13 ok (thumb edge on top, forearm behind the knuckles), AN04 open as above; legs N/A. Sheets `sheet-r3-fin-B03-SH06.png`, `crop-r3-a2-92-97.png`.
- anatomy check: B04-SH04 MOM: reads as walking in, taking the glass from Mint's hand and drinking from it beside her, then beaming with the glass at her chin; L arm: shoulder behind Mint's sleeve → elbow down at her ribs → hand on the glass at chin/lips; R arm hangs at her side; feet planted from 21 with contact shadow; AN01–AN15 ok except AN04 as above. MINT: reads as frozen, the emptied RIGHT arm dropping to hang 27–37 beside the LEFT; AN01–AN15 ok except AN04; at 31 the opening hand passes the waist pointing forward for ~4 frames (AN12 watch). Sheet `sheet-r3-fin-B04-SH04.png`.

## Viewer check, Draft cut round 2 (film-apply, 2026-11-29; ROWS-R4; B03-SH06, B04-SH04 only)

pass (2/2, no C finding). Read: bundle, sheet-01 (plus two zoom crops of that sheet), 2 extra frames (`B03-SH06_2`, `B04-SH04_2`). Stills only. Independence limit: a grep of this file and fixlist.md surfaced the round 1 result line and fixlist rows R1-06, R2-01, R2-02 before judging. Verdicts: `out/EDU-EP53-SHORT/viewer-check/draft/verdicts.json` (not recorded).

| Shot | Reads as (no narration) | Verdict | Pose / arm / hand / face and other findings | User taste |
| --- | --- | --- | --- | --- |
| B03-SH06 | Girl in the kitchen with a phone and an uneasy mouth, then a hand pulls a pink brush from the glass | pass | H-M (borderline): brush head is a round white cluster over the potted plant, can read as a flower or cotton at first glance. R-M: wavy mouth does not read as a pout or tongue on teeth; the glance to the brush and the decision are faint. A-M: insert fist is a flat block with no thumb showing. A-M: caption covers the free hand in the wide frames | UT02 (M) |
| B04-SH04 | Girl live-streaming with a stiff tearful smile; mother walks in, takes the orange drink and sips with eyes closed | pass | H-M (borderline): at the end hold the fist hides most of the tipped glass and covers nose and mouth, can read as holding the nose. R-M: lower juice level not visible at the end (only in the middle sample). R-M: mother looks surprised ("o" mouth) in the middle sample, camera smile not sampled; heart burst is small. P-M: mother and her other hand are cut by the left frame edge | UT02 (M) |

Row notes (Thai):
- B03-SH06: M: หัวแปรงเป็นก้อนขาวกลมซ้อนกับกระถางต้นไม้ อาจดูเป็นดอกไม้/สำลี · ปากยื่นงอนและสายตาเหลือบไปแปรงยังไม่ชัด · มือในภาพใกล้เป็นก้อนไม่เห็นนิ้วโป้ง · ซับบังมือข้างที่ว่าง (ไม่มี C)
- B04-SH04: M: ตอนจิบ กำปั้นบังแก้ว จมูกและปาก อาจดูเหมือนบีบจมูก · เฟรมสุดท้ายไม่เห็นว่าน้ำส้มลดลง · ช่วงกลางแม่หน้าเหมือนตกใจและหัวใจเล็ก · แม่และมืออีกข้างโดนขอบซ้ายตัด (ไม่มี C)

## R3-02 arm anatomy pass (Boss, 2026-11-29; user note R3-02)

User (draft review): "เช็ค แขนของแม่กับลูก ความยาว ต้นแขน แขน การขยับ anatomy ที". Audit of Mint and Mom in all 21 shots (4 stills per shot, `out/edu53/shots/r3arm-before/s1-s6.png`), every frame measured with `out/edu53/r3arm/measure.ts` (before `before.txt`, after `after3.txt`). Stills only; the draft was not re-cut. Look frames unchanged (look.tsx still uses `mintLiveRig`, `paintMomJuicer` and `paintMintFar` on the kit solve), so the shots' arms now differ from LF-LIVE: shorter arm, sip elbow tucked in.

Faults and fixes (all in `src/painted/edu53/`, no kit file changed):

| Character | Fault (before) | Fix | After |
| --- | --- | --- | --- |
| Mint, Mom | Arm bones the kit IK's 1.08 / 1.05 x 0.26 m = 0.554 m, the same for both; Mint 1.12 x her shoulder-to-crotch, Mom 1.20 x. Upper arm and forearm equal, so on screen the hanging forearm read longer than the upper arm (B01-SH01 L: upper 0.59, fore 0.70 head) | `armBones53`: shoulder-to-wrist = the kit shoulder anchor to the crotch, upper : fore 54 : 46; `placeKey` re-solves the elbow on them, `mittenChain` uses them | Mint 0.268 / 0.228 m (1.03 / 0.88 x BONE), Mom 0.249 / 0.212 m (0.96 / 0.82); B01-SH01 L upper 0.60, fore 0.59 head |
| Mint, Mom | Rest hand keyed 0.53 m x height/1.75 under the shoulder (`MINT_HANG` on both): Mint's wrist past the crotch, Mom's out of reach | `hangOf(def)`: wrist 0.95 of the arm under the shoulder, 0.02 m in, 0.05 m forward | wrist at the crotch, fingertips mid-thigh, elbow slightly bent (AN14) |
| Mint | Sip elbow out wide beside the waist (chicken wing), forearm 0.81 head | follows from the bones (same pole) | elbow in by the ribs, forearm 0.69 head (B01-SH01) |
| Mint | B01-SH03 `KEY_OUT`: elbow out level with the shoulder | pole [0.25, -1, 0.1] | elbow down under the glass |
| Mom | B03-SH01 end: the point sagged to a palm keyed at 1.10 m, above her 1.06 m shoulder: hand beside the shoulder, forearm hanging under it (broken arm) | sags to `hangOf(MOM)` | arm at rest at the hip |
| Mint | B03-SH05 selfie arm one width end to end toward the lens (rubber tube) | perspective upper arm and forearm overlays (`paintForearm`, new `openEnd`) | arm widens toward the lens |
| Mint, Mom | Out of reach on the new bones (forearm stretched): B02-SH03 L reach 1.07, B03-SH06b R 1.07, B04-SH04 Mom L 1.17 x BONE | `KEY_REACH` [0.21, 0.82, 0.86]; `LUNGE_BODY` 0.06 m toward the brush; `MOM_TAKE` z 0.24 -> 0.38 | no stretch anywhere (0 frames over 1.02 x the bone) |

Shots changed (arm geometry differs; re-render before the next cut): B01-SH01, B01-SH02, B01-SH03, B02-SH01, B02-SH02, B02-SH03, B02-SH04, B02-SH05, B02-SH06, B02-SH07, B03-SH01, B03-SH05, B03-SH06, B04-SH01, B04-SH02, B04-SH03, B04-SH04 (B04-SH04 also Mom's stand point 0.14 m nearer the lens). Unchanged: B01-SH04, B03-SH02, B03-SH03, B03-SH04 (no Mint or Mom).

Evidence: before/after `out/edu53/r3arm/R3-02-before-after.png` (top before, bottom after: B01-SH01 f0, B01-SH03 f73, B03-SH05 f22, B02-SH06 f64, B03-SH01 f65); reach frames after `out/edu53/r3arm/R3-02-reach-after.png`; after sheets `out/edu53/shots/r3arm-a1/s1-s3.png`; motion strips `out/edu53/shots/r3arm-a2/m1-m3.png`. `check-hands.ts` exit 0 (every hand upper/fore 1.031 / 0.878 Mint, 0.958 / 0.816 Mom; hand facing unchanged); `tsc` no errors in src (13 earlier errors in tests/, not from this pass).

- anatomy check: B01-SH01 MINT: reads as a woman sipping juice, R arm shoulder -> elbow down by the ribs -> forearm up -> hand on the glass at the lips; L arm hanging, wrist at the crotch, fingertips mid-thigh; AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/r3arm/R3-02-before-after.png`.
- anatomy check: B01-SH03 MINT: reads as holding the glass up by her shoulder while fanning her tongue; R arm elbow down under the glass; L arm hang -> palm forward -> beside the mouth in an arc; AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/shots/r3arm-a2/m1.png`.
- anatomy check: B02-SH03 MINT: reads as toasting then reaching to the phone; L arm reaches forward and down inside reach (0.93 of the arm); AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/shots/r3arm-a2/m1.png`.
- anatomy check: B02-SH06 MOM: reads as sipping then holding the glass at her chest, L arm at rest by her side; AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/r3arm/R3-02-before-after.png`.
- anatomy check: B03-SH01 MOM: reads as pointing off right, then the arm sags to rest; R hand on the glass at the chest; AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/shots/r3arm-a2/m2.png`.
- anatomy check: B03-SH05 MINT: reads as holding a selfie phone toward the lens, arm widening toward it; AN01–AN12 ok (wrist off frame), AN13–AN15 n/a (no visible elbow bend); sheet `out/edu53/r3arm/selfie2.png`.
- anatomy check: B04-SH04 MOM and MINT: reads as Mom stepping in and taking Mint's glass with her LEFT hand, elbow still bent; Mint's R hand goes from the glass to rest; AN01–AN12 ok, AN13–AN15 ok; sheet `out/edu53/shots/r3arm-a2/m3.png`.
- arm check: Mint and Mom, every Hands3D arm, every frame: max upper 1.031 / fore 0.878 x BONE (Mint), 0.958 / 0.816 (Mom); constant through each motion (AN04 closed; was "1.08 kit default, open").

Still open:
- B04-SH01 (side view, brushing): the far arm reaching forward to the counter edge with the hand flat still reads stiff; only the bones changed. Restage is a Film call.
- B01-SH03 L fan and B02-SH03 L reach move 74–80 px per frame (fast gesture, keyed 3 frames apart); arcs are clean but read quick.
- The kit arm is one width from shoulder to wrist (no forearm taper or biceps); in the live close-ups it still reads tube-like. Kit-level fix: a tapered, perspective-scaled arm in `cast.ts` for `exact` arms (widths from `PLAIN_ARM` at each joint's own depth), plus `placeMidHand` taking bones from the body (an optional `bones` field, default 1.08 / 1.05) — not done here because it changes every episode.

## VOICE-R2 opening change (Editor, 2026-11-29; SCRIPT-R3)

- [voice.md](short/voice.md) VOICE-R2: new L01, L02 only; L03 onward sample-identical. Captions K01 [0,78), K02 [88,183). Stem `draft-stem-v2`.
- Cues: MUS-guitar stop 49 -> 44; gulp 51 -> 46; tuba blat 78 -> 103; pings 93 -> 118. `sound-cues.py` 52/52; `mix-levels.py` no FAIL, same bed warns.
- Stills 0, 44, 77, 87, 103, 150, 188 (`out/edu53/r2-opening-sheet.png`) with the OLD shot table. No draft render. Not listened to.
- **Open (Boss, painted/edu53):** SH01 [0,39) unchanged; SH02 [39,88) (was [39,78)); SH03 [88,188) (was [78,188)); `labelOn` and `labelOn(78 + f)` -> 88. SH02 shoulders 10-22 -> 5-17. SH03 local: zoom 0-99; recoil release 80-109 -> 70-99; face/tongue-in 69 -> 62 (tongue ramp 66-70 -> 59-63); tears 69-105 -> 62-96; viewers 15-62; chat at 30, 45, 62.
- **Open (Preaw/Film):** script.md card table (K01, K02) and hook text still show the old lines; storyboard/review-rows show the old lines and SH02/SH03 frames.

## VOICE-R2 shot-table change (coordinator, 2026-11-29)

Applied Editor's values: SH02 [39,88), SH03 [88,188), labelOn 88, SH02 shoulder rise 5-17, SH03 local timings; row VO and ranges updated. storyboard.md and the script.md card table still show the old lines (superseded by SCRIPT-R3 / VOICE-R2).

## Fix round 4 (Boss, 2026-11-29; fixlist R4-01..R4-03; stills only, draft re-cut by the coordinator)

**R4-01 tears track the eyes (B02-SH03).** Cause: `paintTearLines` placed the wet lids and drops with the kit `facePoint` (head centre + turn only), while the head bend in B02-SH03 sets `headPitch` 0.1, which moves the kit's eyes down about 0.1 head unit (`pitchV`); by local 12 the wet lid line crossed the irises. Fix (episode-local, `src/painted/edu53/cast53.ts`): `FaceGeo` / `faceGeoOf(c, def, {at, heading | view, fig})` resolves the same turn, pitch (scene `headPitch` or the camera-elevation cue `paintFigureAt` adds), head cock and card squash as the kit, and `faceAt` maps a face point through them (cock rotated about the head centre, squash on the vertical, `faceK` corrects the chin anchor for squash and cock). `paintTearLines` takes a `FaceGeo` (a number keeps the old turn-only call). Every tear caller passes it: `liveMint` (shots-e1: B02-SH03, B04-SH02), `mintAtLive` (shots-h2: B04-SH03, B04-SH04), `faceOverlays` (shots-h1 `mintLive`: B01-SH03, B02-SH02). For CAM_LIVE the probe gives `{turn 0, pitch 0, cock 0, sy 1}`, so only B02-SH03's pixels change; the others gain the tracking for any later head move. Kit `tears` streams already follow the head (rig mapping). Not changed: `paintCheeksPuffed`, `paintStrangledSmile`, `paintLipFoam` still use `facePoint` (no head bend in their shots).

**R4-02 Mom's arm in B04-SH04.** Cause: `KEY_MT_CHIN` / `KEY_MT_LIPS` used pole `[-0.3, -1, 0.1]` (body frame: inward), which folded the elbow across her apron to keep the arm clear of Mint. Now pole `[0.2, -1, 0.3]`: elbow down, a little out to her LEFT side and forward (hand-drawing section 8 rule 6), forearm up to the chin or lips; hand keys, glass, timing unchanged. The raised forearm is repainted over her own upper arm before Mint is painted, so Mint covers Mom's arm wherever it passes behind her back; only the reach to Mint's glass (wrist z > 0.5, frames about 17-33) is repainted over Mint, as in R3. A first try with pole `[0.3, -1, -0.15]` (out and back) lifted the elbow to shoulder height at the sip (chicken wing), rejected. Arm ratio (check-hands): Mom LEFT upper 0.958, fore 0.816 x bone.

**R4-03 Mom's age lines.** `paintMomLines(p, a, geo, face)` (`new: mom-age-lines`, cast53.ts), called right after Mom's figure in `paintMom` (shots-h1) and `momFig` (shots-h2), before the glasses/temple extras, Mint and the glass: nasolabial folds (pushed out on smile/grin/talk/smirk), a soft under-eye arc, two crow's-feet strokes per eye (three when the eyes are shut, half or smiling); warm brown `mixColor(skin, #5a2e1c, 0.42)`, width `max(1.1, 0.012 K)` px. Through `faceAt`, so they follow turn, pitch and cock (checked on B03-SH01 local 45-65, cock -6, pitch -0.22). Front and front three-quarter only; a stroke with a point on the hidden side of a turned head is skipped. The forehead line was dropped after the first render: under the bob fringe it sat on the fringe edge and read as hair. Episode-local; no kit edit (kit `HeadStyle.lines` was not used: fixed 0.8 px strokes and an elderly set).

**Shots whose pixels change:** B02-SH03 (tears), B04-SH04 (Mom arm + lines), B02-SH05 (from local 2, Mom front), B02-SH06, B02-SH07, B03-SH01, B03-SH05 (lines). Unchanged: B02-SH01, B02-SH04 (Mom in back view via `paintMomJuicer`), all others.

**Checks:** `npx tsx scripts/edu-series/ep53/short/check-hands.ts` exit 0 (log `out/logs/check-hands-r4.log`); `npx tsc --noEmit` 13 errors, all in `tests/` (none in `src/`; unchanged by this pass). No video render.

**Evidence (viewed):** stills `out/edu53/shots/r4-before/`, `out/edu53/shots/r4-after/`; sheets in `out/edu53/qa-r4/`: `before-B02-SH03.png`, `after-B02-SH03.png`, `crop-tears-before-after.png` (eye crops, local 0/12/23, top before), `before-B04-SH04.png`, `after-B04-SH04.png` (17 frames 0-164), `b04-sh04-arm-before-after.png` (sip local 52 before / after, chin local 80 after), `mom-face-before-after.png` (B02-SH06 local 50, B03-SH01 local 30, B04-SH04 local 52; top before), `after-mom-shots.png`, `after-tear-shots.png`.

**Anatomy check (R4):**
- anatomy check: B04-SH04 MOM: reads as walking in from screen left, reaching her LEFT hand round Mint's side to Mint's glass, taking it and drinking; L arm: shoulder → elbow down behind Mint's right shoulder (reach) / down and a little out at her left ribs (chin, sip) → hand gripping the glass at the chin or tipped at the lips; R arm: hangs at her side, partly cut by the frame's left edge; legs: walk 3-21 then standing, feet below the frame; weight on both feet; AN01–AN12 ok (AN10 feet out of frame); AN13–AN15 ok; sheet out/edu53/qa-r4/after-B04-SH04.png, crops b04-sh04-arm-before-after.png.
- anatomy check: B04-SH04 MINT: unchanged pose (frozen strangled smile, RIGHT hand opens off the glass 23-27 and drops to the hang 27-37, LEFT hangs); AN01–AN12 ok; AN13–AN15 ok; sheet out/edu53/qa-r4/after-B04-SH04.png.
- anatomy check: B02-SH03 MINT: unchanged pose (leans in, glass pulled to the chest, LEFT hand reaching below the frame, head bending); tears on the eyes on every frame; AN01–AN12 ok; AN13–AN15 ok; sheet out/edu53/qa-r4/after-B02-SH03.png, crop-tears-before-after.png.
- Mom's other shots (B02-SH05..B03-SH05): poses unchanged, face lines only; sheet out/edu53/qa-r4/after-mom-shots.png.
- arm check: MOM LEFT (B04-SH04): attached ok, max 0.958 / 0.816 x bone.

## Fix round 5 retime (Editor, 2026-11-29; fixlist R5-01, R5-02; VOICE-R3; no render, no publish)

- +36 f at global 1616: B04-SH02 [1528,1652), SH03 [1652,1743), SH04 [1743,1908); 1908 f = 63.60 s. Over VOICE-R2's 63.0 s limit by the user's words ("เวลาคลิปเพิ่มได้ไม่ติด").
- Narration v5 (63.589 s), draft stem v3 (63.600 s), captions K33-K35, cue sheet (54 cues), review rows `EDU-EP53-ROWS-R5`; locks in `src/videos/edu-ep53/assets.lock.json`.
- Editor reuse placements: `B04-SH02-sip` (foley_glass-sip-small_01, 1628, -18.2 dB), `B04-SH02-gulp` (foley_gulp-tight_01, 1642, -21.0 dB, ends at the record-stop 1652). No new generation. Not listened to.
- Checks: `sound-cues.py` pass; `mix-levels.py` exit 0 (log `out/logs/ep53-levels-r3.log`, warns only); bed has no dropout in [1580,1652) and no loop seam (9.54 s file, 124 f segment from its head).
- Open: review-rows `draft` clip keys and files are the old cut until the re-cut. Voice+stem at dual-mono playback measures +0.4 dBFS true peak, the same as v4 + stem v2 (voice phone-mic peak); `mix-levels.py` prints -2.5 for the same material.
- Not run: Remotion composition load, stills, seek, sample frames, video render.

## Fix round 5 (Boss, 2026-11-29; fixlist R5-01, R5-02; stills only, uncommitted)

- Shot table (`src/painted/edu53/shots53.ts`): B04-SH02 [1528,1652), B04-SH03 [1652,1743), B04-SH04 [1743,1908) (coordinator retime, +36 f in SH02). Nothing else in `src/painted/edu53/` reads global frames after 1616 (UI, chat, viewers, hearts and the QA compositions are shot-local through `rangeOf`).
- `LEVEL` gains `afterMint2: 0.6` (Mint's sip seen in SH02, 0.70 -> 0.60 over local 99-111); `afterMom3` 0.55 -> 0.5 so Mom's B04-SH04 sip still drops the glass. B04-SH03 and B04-SH04 start at `afterMint2`.
- B04-SH02 (`shots-e1.ts`): 0-80 unchanged. Glass held up 62-78, travels to KEY_SIP (rim on the lips) 78-97 eased, tips to the new `KEY_DRINK` (about 70 deg, grip up 0.048 / out 0.028 so the rim rides over the lower lip, elbow lifted) 97-110 with eyes shut and head back (`headPitch` -0.1), level down 99-111 (sip cue 100), tips back to KEY_SIP 110-118 with a swallow nod peaking at 114 (gulp cue 114), then holds KEY_SIP to the cut with the bitter hint (eyes half, brow flat -> worry, tears 0 -> 0.25 over 117-123). Zoom after 87: slow push 1.04 -> 1.10. r5-v1 (60 deg tip) left the rim under the lip; v2 is the 70 deg key.
- B04-SH03 (`shots-h2.ts`): frame 0 = KEY_SIP (same key as SH02 123; hand check edge/up on both), held 0-2, one eased lowering to the chest 2-20 (was 0-12). Face beats unchanged (smile from 7, strangled smile from 28), 91 frames.
- `scripts/edu-series/ep53/short/check-hands.ts`: sampled frames extended over the sip (SH02 92-123, SH03 2-20). Result: no faults; SH02 RIGHT edge/up 92-123, SH03 RIGHT edge/up 0-6 then back/up; upper/bone max 1.031, fore/bone max 0.878.
- tsc: 0 errors in src/ (13 pre-existing in tests/).
- Stills: out/edu53/shots/r5-v2 (SH02 76-123 every 3-4 f, SH03 0-24 every 3 f, SH04 0, 50). Sheets: out/edu53/qa-r5/sip-after.png (before: sip-before.png), out/edu53/qa-r5/sip-crop-v2.png (2x mouth crops 96/105/111/117), out/edu53/qa-r5/elbow-crop.png, out/edu53/qa-r5/sh03-sh04-level.png.
- anatomy check: B04-SH02 MINT: reads as raising the glass from beside her face to her lips, tipping it and drinking with eyes shut, lowering it a touch and holding it at the lips as the taste lands; R arm: shoulder -> elbow out and down by her side, lifting with the tip -> hand gripping the glass at the lips, back of the hand to the lens, thumb edge up; L arm: hangs at the side, back of the hand to the lens; legs planted (unchanged); AN01–AN12 ok; AN13–AN15 ok (elbow 2x crop round); sheet out/edu53/qa-r5/sip-after.png.
- anatomy check: B04-SH03 MINT: reads as lowering the glass from her lips to the chest, then the strangled smile; R arm: shoulder -> elbow down by the ribs -> hand on the glass, edge then back to the lens; L arm hangs; AN01–AN12 ok; AN13–AN15 ok; sheet out/edu53/qa-r5/sip-after.png.
- Open: not seen in motion (stills only); the draft re-cut with Editor's retimed audio is the motion check. The juice drop (0.10 of the glass) reads on the 2x crop but is small at phone size; the tipped, foreshortened glass carries the drink.

## Kit intake

W8.4, KIT-P01 (Boss apply, 29 Nov 2026).

- **Filed:** `wellness-set` (casual) in `WARDROBE` + `WARDROBE_INFO` (`src/painted/kit/wardrobe.ts`): Mint's lavender long-sleeve top, same-colour trousers, white socks. `dress(PEOPLE['woman-ponytail'], 'wellness-set').outfit` equals `MINT.outfit` (script check). Flat colour only: the rig draws no rib texture or wide leg. Sheet wearer added in `people-sheet.tsx` (`WARD_WHO`); line added to the kit README.
- **Not filed:** no new `PEOPLE` (Mint is `woman-ponytail`, Mom is `woman-bob`, both with outfit changes) and no `ANIMALS`. `floral house blouse`: the flowers are a back-view overlay in `set-kitchen.ts`; without them it is a recolour of `kitchen-apron`. `mom-age-lines`, grey temples, glasses, the face states, poses and actions, 3D props, LIVE-UI and the sets stay in the episode (KIT-P01 exclusions; second-use rule).
- **Episode code:** unchanged; `cast53.ts` keeps its own `MINT` definition.
- **Checks:** kit tests that cover the wardrobe (12 files, 96 pass, `out/logs/ep53-w84-tests.log`); `context-map.py` (`out/logs/ep53-w84-map.log`) exits 1 on one uncovered module, `src/painted/kit/clip-circle.ts` (committed before this intake, no module added here). `tsc` (`out/logs/ep53-w84-tsc.log`): 13 errors left, all in six `tests/` files this intake did not touch; none in `src/`.
- **Sheet viewed:** `out/stills/ep53-w84/KIT-WARDROBE.png`, cell crop `wellness-set-cell.png` (front and right profile). Anatomy record: static standing P01, no action; the standard rig, arms and legs attached, feet on the ground line; no new figure drawing.
- **Pins:** `pin.mjs EDU-EP53-SHORT list` still shows 21 pinned scenes (it reads `pins.json` only). `wardrobe.ts` is a transitive input of the episode (`cast53.ts` imports it), so a later segment render would see changed shared code for all 21 scenes and needs `--keep-pinned`. No pixel change is expected (additive entry; existing outfits untouched), not verified by a render.
