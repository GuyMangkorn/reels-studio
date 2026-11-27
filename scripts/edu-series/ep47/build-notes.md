# EDU-EP47-SHORT build notes

## W3.1 look frames, group A (Boss, 2026-11-26; not user-approved)

Scope: LF-SHOP (B01-SH01), CK-DOCTOR (B02-SH03, optional cast check), LF-QUAY (B02-SH01, horse), LF-DUSK (B05-SH01); spikes SP47-1, SP47-3, SP47-5. Group B (LF-YARD, LF-BALL, LF-BOOK) not built.

- **Code:** `src/painted/edu47/` (set.ts, looks.ts, horse47.ts, spoon47.ts, hand47.tsx, look.tsx, look-index.ts, measure.ts); kit `src/painted/kit/wardrobe-1600s.ts` (new file, no existing kit file edited). Render: `sh scripts/edu-series/ep47/short/render-looks.sh <v> [IDs]` (`CAPTION=0` for clean); measures: `node --import tsx scripts/edu-series/ep47/short/measure-looks.ts`.
- **Stills:** `out/edu47/looks/final/` (LF-SHOP, LF-QUAY, LF-DUSK, SP-FALL-* from v8; CK-DOCTOR from v9); store `projects/edu/EDU/previews/EP47-*.png` (+ `_nocap`, `EP47-sheet.png`).
- **Measured (v8/v9):** LF-SHOP head 699 px (top 203, chin 903), spoon bowl 167 px wide at (521, 729); CK-DOCTOR doctor visible lead 573 px (head 608–862, counter cut 1181), wrapped fingertip top y 902; LF-QUAY prone body 565 px across (head y 851); LF-DUSK count 653 px (head top 609), tar surface y 960. Caption zone (band 1090–1344, x 120–960, clean frames): LF-SHOP mean 0.257 / p95 0.716 FAIL, CK-DOCTOR 0.249 / 0.325 pass, LF-QUAY 0.255 / 0.256 FAIL (marginal), LF-DUSK 0.239 / 0.266 pass.
- **Spikes:** SP47-1 pass with notes (five-finger `pinch`, `handFacing` back / thumb up; spoon reads at 360 px; heap reads flat, pinkie not raised). SP47-3 fallback (no filed horse reference; download needs the user's OK; forehand crop, AQ06 open). SP47-5 keys built (air, contact, prone), stills only; the motion is W5.2.
- **Restaged from BOARD-R1 (measured):** LF-SHOP camera (0.45, 1.575, -0.69) yaw 180 f 1000 hy 590, count at z -0.05; goblet cannot be in frame (counter top 0.73 m below his eyes projects ~1 100 px below them). CK-DOCTOR camera (-0.05, 1.5, 0.9) yaw 0 f 1050 hy 700, count (-0.62, 0, 0.1), doctor (-0.25, 0, -0.95) (from -1.20 the mortar is out of reach). LF-QUAY hy 700 (hy 1000 put the count in the caption band), yaw 4; letter at about 0.5 m on an upright forearm (a straight arm up at 0.70 m is not possible face-down); horse cropped at frame LEFT by the wig (wig moved to (-2.0, 0.01, 1.3)). LF-DUSK count (0.3, 0, 4.85), barrels moved so the open one is clear.
- **Open items:** goblet in B01-SH01 (Film); raised pinkie (no gesture); flat powder heap; cream breeches (rig legs one colour: dark hose used); CK-DOCTOR upper arms merge with the black gown and the repainted forearm cuffs read as blocks (AN03 open), wrapped fingers small; LF-QUAY ruff reads as a white disc when lying; LF-SHOP band p95 (sleeve slashes and hand in the band); LF-QUAY band mean 0.255; torn cape hem unreadable at LF-DUSK; horse reference photo (AQ06) needs the user's OK to download; `powder` ball layer and black-eye ring not yet seen on a frame (group B).

## W3.1 group B and group A fix pass (Boss, 2026-11-26; not user-approved)

Scope: LF-YARD (B03-SH04, SP47-4), LF-BALL (B03-SH05), LF-BOOK (B04-SH01, SP47-2) + key SP-BOOK-3 (B04-SH03 end); fix pass on LF-SHOP, CK-DOCTOR, LF-QUAY (+ SP-FALL keys), LF-DUSK from the coordinator's notes on the group A sheet.

- **Code:** new `src/painted/edu47/set-b.ts` (SET-YARD, `paintManShadow`, `paintBundle`, SET-BALL, INSERT-BOOK with `engrave` clipped hatching), `src/painted/edu47/looks-b.ts` (group B looks; `LOOK_DEFS` = A + B, read by look.tsx and measure-looks.ts). Kit `wardrobe-1600s.ts`: `gown-1600s` (lace falling collar, pearls), front periwig rebuilt (ringlet columns, high crown with centre part, forehead clear), loose wig as a ringlet mat, bruises as soft layered washes, black eye as socket wash + ring, `powder` built (white washes on forehead, cheeks, nose; eyes and mouth clear), torn cape (deep notches + hanging strip, `rim` colour). Episode: spoon powder `#9a6a3c` with a peak and grit lumps (hand47.tsx); horse form shading (horse47.ts); barrels with belly bulge, staves, shade and dusk rim (set.ts `paintBarrel`); near cobble spots wider than 90 px skipped (set.ts); `shadeLow` light fall-off over the lower frame (looks.ts); CK-DOCTOR `armOver` draws each sleeve from the rig shoulder with a candle rim and a white cuff; LF-BALL elbows by a two-bone solve (`elbow` in looks-b.ts); LookDef `label.color`.
- **Stills (v14):** `out/edu47/looks/final/` (`<ID>.png`, `<ID>_nocap.png`, `sheet.png`, `measures.txt`); versions v10-v14 in `out/edu47/looks/`; filed with `store.py archive --path out/edu47/looks/final --project EDU --kind previews` (21 files).
- **Measured (v14, clean frames, band 1090-1344, x 120-960):** LF-SHOP mean 0.203 / p95 0.308 pass (was 0.257 / 0.716); CK-DOCTOR 0.247 / 0.325 pass; LF-QUAY 0.243 / 0.252 pass (was 0.255); LF-DUSK 0.222 / 0.379 pass; LF-YARD 0.237 / 0.238 pass; LF-BOOK 0.158 / 0.209 pass; SP-FALL-AIR/HIT 0.245 / 0.252 pass; **LF-BALL 0.216 / 0.416 FAIL (p95: the lady's pale blue skirt).** Leads: LF-QUAY prone body 789 px (was 565), head y 972; LF-DUSK count 936 px (was 653), head top 543; CK-DOCTOR count back x 15 -> restaged to x -0.55 (wig and shoulder fill the left fifth), doctor visible 573 px; LF-BALL count 868 px, lady 740, gentleman 1001; LF-YARD near bundle 315 px, dealer feet x 1136 (off frame), shadow head on the back wall at (987, 629).
- **Restaged (for Film):** LF-QUAY camera (-1.0, 0.45, 2.85) yaw 0 hy 760 (was (-1.4, 0.45, 3.6) yaw 4 hy 700), horse (-2.25, 0, -0.1) behind the count (was (-2.55, 0, 1.6) at the frame edge), wig thrown to (-1.3, 0.01, 2.15) as the foreground prop; SP-FALL keys follow (wig air (-1.6, 1.0, 1.0), hit (-1.55, 0.3, 1.35)). LF-DUSK camera (0.45, 1.4, 3.0) (was z 2.2). CK-DOCTOR count (-0.55, 0, 0.1). LF-BALL start (+0.35, 1.45, +2.10) yaw 0 hy 700 (BOARD-R2 (+0.20, 1.45, +3.00): figures 530-620 px with 40% empty floor); the push length and end need Film's re-time. LF-YARD hy 640 (board 760, less empty sky); **SP47-4 restaged:** a ground shadow seen from a 1.2 m eye at 5 m squashes to a ~17 px streak, so the sun is low from the camera side (dir (-0.25, -0.97), elevation ~14 deg) and the shadow runs in from off frame right and stands up on the back wall, where it reads as a person (head, shoulders, the carried cloth); it no longer lies over the near trestle. The near ground is in the shade of the camera-side wall (`#373c45`) so the band passes. Ballroom dancers at z -3.3..-4.0 (the brief's -6..-8 is past its own far wall at -4.5).
- **Spikes:** SP47-2 pass with notes: clipped parallel and contour hatching (own `engrave`, not `hatchIn`: the brush hatch was invisible at 216 px), no moire at 216/540 px, no legible glyphs (grey wavy lines), pot, tar and tag read; the bundle on SP-BOOK-3 reads as a hatched wrapped roll. SP47-4 pass with notes (wall restage above; motion over the shot not built: W5.2, `lay` param lowers the cloth). The "mumia" tag text is the look label layer (Georgia italic, ink colour).
- **Thumb check:** LF-SHOP COUNT RIGHT five-finger pinch, shows back, fingers screen right: `handFacing` {shows back, thumbOnScreen up}, picture thumb on the upper edge of the grip: up ok. CK-DOCTOR doctor RIGHT mitten fist on the pestle shows back (`mittenThumbSide` -1), LEFT mitten open on the rim shows back (+1): code ok, picture not legible at 360 px (open). LF-BALL COUNT RIGHT mitten holding the pouch, shows palm (three-quarter), fingers up, thumb screen right (+1): code ok, the pouch covers the thumb in the picture (open); LADY LEFT mitten on the fan, shows back (+1): code ok, picture fan covers it. LF-QUAY and LF-DUSK unchanged from group A lines.
- **Anatomy check (sheets `out/edu47/looks/final/sheet.png`, `out/edu47/looks/v14/LF-BALL_540.png`, `out/edu47/looks/v12/sheet3.png`):**
  - anatomy check: B01-SH01 COUNT: reads as a man lifting a heaped spoon to his lips; R arm: shoulder -> elbow down out of frame -> five-finger hand on the handle at the lips; L arm under the cape; AN01-AN12 ok (feet out of frame: AN09/AN10 n/a); AN13 ok (thumb edge stays on the forearm's upper edge); AN14 n/a.
  - anatomy check: B02-SH03 DOCTOR: reads as a man grinding in a mortar; R arm shoulder -> elbow out and down -> fist on the pestle, L arm shoulder -> elbow -> open mitten on the rim; arms 0.257 / 0.27 m and 0.244 / 0.274 m (bone 0.26, <= 1.05); AN03 ok now (sleeves continuous from the shoulder, cuff at the wrist); AN01-AN12 ok, AN13 ok, AN14 n/a. COUNT (back): reads as a man seen from behind, wig and left shoulder; AN01-AN12 ok as far as visible.
  - anatomy check: B02-SH01 COUNT prone: reads as a man face-down in a puddle holding a letter up; R arm forward of the head, elbow lifted, forearm upright; L arm under the body (hidden, continuous); legs straight back; AN01-AN12 ok; AN13 ok; AN14 n/a. HORSE (fallback forehand): front legs straight under the shoulder, weight-bearing, elbows at the chest line, hooves with contact shadows: AQ01, AQ03, AQ05 ok; AQ02 n/a (hind off frame); AQ04 n/a; **AQ06 open** (no filed horse reference; download needs the user's OK).
  - anatomy check: B05-SH01 COUNT: reads as a hunched man looking down into a barrel, right hand at the torn hem; weight on both feet; AN01-AN12 ok; AN14 ok (L arm hangs behind the body).
  - anatomy check: B03-SH05 COUNT: reads as a proud man holding a pouch up to the guests, other hand behind at the hip; R arm 0.94 / 1.05 x bone, L arm 0.82 / 0.95 (far arm, foreshortened in depth); weight on both feet; AN01-AN12 ok; AN13 ok (palm toward the guests, elbow down); AN14 n/a (hand on hip, hidden behind the torso). LADY: reads as a lady holding an open fan at her chest, facing the count; L arm 0.79 / 1.01 x bone; lean small; AN01-AN12 ok; **AN08 open** (the "leans back politely" lean reads weak). GENTLEMAN: reads as a man standing, arms at rest, looking at the count; AN01-AN12 ok; AN14 ok.
  - LF-YARD, LF-BOOK: no figure (the dealer is a cast shadow only).
- **Open items:** LF-BALL band p95 0.416 (limit 0.40) and a dark lower third (standing full figures in 9:16; a waist-up two-shot is Film's call); LF-BALL count's black eye barely shows in right profile under the powder; LF-SHOP cheek bruise reads soft (may read as rouge at 360 px); LF-YARD upper third is empty sky and the wall shadow is ~150 px tall; LF-QUAY ruff still reads as a white disc when lying; CK-DOCTOR wrapped fingertips small; goblet in B01-SH01 (Film); raised pinkie; horse reference AQ06; the lady's lean; SP47-4 motion (W5.2).

## LF-YARD restage (Film, 2026-11-26; BOARD-R3 / BRIEF-R2 / ROWS-R3; not painted, not user-approved)

- Viewer check r1 fail (shadow read as a seated person; dark slab + blank sky). New values in [storyboard B03-SH04](short/storyboard.md#b03-sh04--the-drying-yard-played-straight): camera (+0.30, 1.45, +0.60) yaw 0 pitch 0 f 1250 hy 345, locked off; SUN dir (−0.50, −0.866), k 8; T1 (−0.20, 0, −3.35), T2 (−1.35, 0, −2.55), T3 (−2.60, 0, −1.40) off frame; man feet (+2.40, 0, −2.50) → (+2.20, 0, −2.50) facing −x, 3/4-profile silhouette, cloth at 1.25 m → 0.95 m reaching 0.55 m out; drop the `#373c45` camera-side slab; add drying cord + five strips, basket, cord coil.
- Projected (scratch Python replica of `camSpace`, not a frame): wall top y 60, wall base y 739, shadow head y 325 (414 px tall, ~130 px shoulders), centre x 875 → 820, cloth end x 708 → 647 over the bundle end x 635; band 1090–1344 = ground z −1.21…−1.83 with nothing in it; basket back rim y 1466, coil y 1431.
- Boss to-do: change `SUN`, `YARD.trestles`, `paintManShadow` (profile silhouette, leg gap, cloth extension with `lay`), `LF_YARD_CAM`, `MAN_AT`; repaint LF-YARD and run the viewer check + anatomy check (the shadow is a posed figure).

## Look fix round 1 (Boss, 2026-11-26; not user-approved)

Scope: the six failed frames of [viewer check r1](short/viewer-check-look-r1.md) ([fixlist](fixlist.md) round 1). LF-DUSK untouched: r1 clean still vs v14c differs in no pixel over 10/255 (ffmpeg difference, YAVG 0). Stills `out/edu47/looks/final/` (`<ID>.png`, `<ID>_nocap.png`, `measures.txt`), from `out/edu47/looks/r1` and `r1-nc`; sheet `out/edu47/looks/final/sheet.png` (270 px, viewed); work sheets `out/edu47/looks/r1fix/` (shop2, ck5, quay5, yard2, bb2 at 270 px). Not yet filed in the store (run `store.py archive --path out/edu47/looks/final --project EDU --kind previews`).

- **LF-SHOP:** bowl lowered to the lower lip on a flatter handle (`SPOON_SHOP` bowl (0.455, 1.486, -0.165), centre y 760, nose clear); elbow below the wig (`hand47.tsx` `forearmGroup`: 3D coat sleeve elbow -> wrist + white turned-back cuff, the painted upper arm `exact` to the same elbow); upper 0.263 m, forearm 0.259 m (bone 0.26, <= 1.05). Bruise: opt-in `bruiseClose` in `wardrobe-1600s.ts` (violet swelling under the left eye, green-yellow edge, red graze), LF-SHOP only. Shade: `shadeSmooth` (16 thin bands) replaces the four-step `shadeLow` here (the band edges read as see-through arm and torso). `shadeLow` itself unchanged (LF-DUSK, LF-QUAY, LF-BALL use it).
- **CK-DOCTOR:** round bronze mortar Ø 0.34 m (foot, waist, belly, moulding, lit lip, dark mouth, powder), thick pale pestle through the RIGHT fist with a knob; sleeves painted before the mortar, cuffs and mittens after (`armOver` `part`); LEFT hand steadies the belly. Elbows re-solved: R (-0.457, 1.018, -0.684), L (0.1, 1.0, -0.78); R 0.26 / 0.26 m, L 0.258 / 0.244 m. **Staging change for Film:** the wrapped fingertips in the bowl replaced by one dried mummy hand (palm up, claw fingers, linen strips) lying on the counter right of the mortar, the thing being ground; at 270 px it reads as a dark hand.
- **LF-QUAY:** letter arm `r` (0.18, 0.14) -> (0.40, 0.24): from the shoulder right of the ruff, forearm upright, letter above his back; horse moved to x -2.50 (also in the SP-FALL keys) so the letter clears the muzzle. `paintLooseWig` (kit, used only by EP47 QUAY/SP-FALL) redrawn as an empty wig: crown dome with part, two lappets of ringlets with spiral marks, the dark hollow; wig at (-0.85, 0.01, 2.2), r 0.12 x unit, squash 0.65, below the band.
- **LF-YARD (BOARD-R3 values):** camera (0.30, 1.45, 0.60) yaw 0 f 1250 hy 345; SUN (-0.50, -0.866) k 8; T1 (-0.20, -3.35) one bundle, T2 (-1.35, -2.55) two, T3 (-2.60, -1.40); MAN_AT (2.40, 0, -2.50), lay 0. `paintManShadow` rebuilt: 3/4 profile facing -x, leg gap, arms forward with the folded cloth, nose and chin, edges densified across the ground/wall fold. Slab removed (warm wash `#b8a47c` below y 1750); drying cord at 2.2 m with five strips and their wall shadows; reed basket of rolled strips (0.05, 0, -0.65), cord coil (0.55, 0, -0.85); near-field grit; trestle shadows split at the wall base. Measured: wall base y 739, shadow head y 331, 408 px base to head, head x 880, T1 bundle 506 px, dealer feet x 1387 (off frame).
- **LF-BALL:** purse hanging from the RIGHT mitten by a gathered neck: ruffle above the fist, gold drawstring with two tassels, pear-shaped sagging body with coin bulges, 1.3 x larger.
- **LF-BOOK:** left page redrawn: large cracked rock, one continuous black ribbon of pitch from the crack into a pot with rim, neck and belly (BOOK.pot (300, 850), tag (430, 790)), pitch drip on the neck, three text rows; lectern board, ledge and turned post; candle on the ledge at the right page corner with its glow on the page; ink pot on the ledge with the quill standing in it (painted after the pages). SP-BOOK-3 follows.
- **Caption zone (clean frames, band 1090-1344, x 120-960):** LF-SHOP 0.233 / 0.321 pass; CK-DOCTOR 0.250 / 0.325 pass; LF-QUAY 0.245 / 0.252 pass; LF-DUSK 0.222 / 0.379 pass; LF-BOOK 0.179 / 0.319 pass; **LF-BALL 0.216 / 0.416 FAIL** (unchanged, lady's skirt); **LF-YARD 0.756 / 0.759 FAIL**: BOARD-R3 puts plain lit dust in the band, so the white outline caption sits on a bright ground. Needs Film/Editor: a warm shade over the band (UT12 caption shade) or a darker ground value.
- **Thumb check:** LF-SHOP COUNT RIGHT five-finger pinch, shows back, fingers screen right-up: `handFacing` {back, thumb up}; picture: thumb on the upper edge of the grip: ok. CK-DOCTOR DOCTOR RIGHT mitten fist on the pestle, shows back, `mittenThumbSide('right','back')` = code value; picture: fist reads, thumb not separable at 270 px (open as before). DOCTOR LEFT mitten open on the belly, shows back, code = `mittenThumbSide('left','back')`; picture thumb lobe toward the bowl: ok. LF-QUAY COUNT RIGHT mitten open (palm) holding the letter: code `mittenThumbSide('right','palm')`; picture: the letter covers the hand (open as before). LF-BALL COUNT RIGHT mitten (palm), purse neck in it: code ok; picture: the ruffle covers the thumb. arm check: LF-SHOP COUNT R: attached ok (sleeve meets the cuff and the painted upper arm at the elbow).
- **Anatomy check (sheet `out/edu47/looks/final/sheet.png`; work sheets above):**
  - anatomy check: B01-SH01 COUNT: reads as a bruised noble lifting a heaped spoon to his mouth; R arm: shoulder -> elbow down by the ribs -> forearm up in a red sleeve with white cuff -> hand on the handle at the lips; L arm under the cape; AN01-AN12 ok (feet out of frame: AN09/AN10 n/a); AN13 ok (palm toward the face, elbow down); AN14 n/a.
  - anatomy check: B02-SH03 DOCTOR: reads as an old man grinding with a pestle in a big bowl; R arm shoulder -> elbow down and forward -> fist on the pestle; L arm shoulder -> elbow out -> open hand on the bowl's side; AN01-AN12 ok; AN13 ok (pestle crosses the fist, forearm behind the knuckles); AN14 n/a. COUNT (back): unchanged.
  - anatomy check: B02-SH01 COUNT prone: reads as a man face-down in the street holding a letter up; R arm shoulder (right of the ruff) -> elbow up -> forearm upright -> letter; L arm under the body; legs straight back; AN01-AN12 ok; AN13 ok; AN14 n/a. HORSE: unchanged pose, moved 0.25 m left; AQ01, AQ03, AQ05 ok; AQ02/AQ04 n/a; **AQ06 open** (no filed horse reference).
  - anatomy check: B03-SH05 COUNT: pose unchanged (only the held purse); AN01-AN12 ok as in group B; LADY AN08 open (as before).
  - anatomy check: B03-SH04 DEALER (cast shadow only): reads as the shadow of a standing man holding a cloth out toward the tables; one forward arm shape (both arms merged, profile), leg gap, weight on both feet; AN01-AN12 ok for a silhouette (AN13/AN14 n/a).
- **Lesson (for dev-findings):** `set-b.ts` was untracked; a scripted splice dropped its BALL and BOOK sections. Recovered from the Remotion webpack cache source maps (`node_modules/.cache/webpack/.../8.pack`, sourcesContent). Commit or WIP-commit episode source before scripted rewrites.
- **Not done this invocation (checkpoint):** `review-rows.json` look captions not updated; store archive of the new stills; LF-YARD band decision; LF-QUAY puddle and ruff (R-M); CK foreground count blob (A-M); LF-BALL p95.


## Look fix round 2: LF-YARD and LF-BALL values (Film, 2026-11-26; BOARD-R4 / BRIEF-R3 / ROWS-R4; paper only, not painted, not user-approved)

Input: [fixlist](fixlist.md) round 2, [viewer check r2](short/viewer-check-look-r2.md), `out/edu47/looks/final/LF-YARD_nocap.png` and `LF-BALL_nocap.png`. Measured on the clean frames with `caption-zone.py --band 1090:1344 --x 120:960`: LF-YARD 0.756 / 0.759, LF-BALL 0.216 / 0.416. Projections from a scratch Python replica of `camSpace` with `LF_YARD_CAM` (unchanged); Boss's frame wins.

- **LF-YARD (B03-SH04 R4), Boss to-do:**
  1. `YARD.trestles`: keep T1 (−0.20, −3.35) only; delete T2 and T3.
  2. Bundles: B1 on T1 (−0.20, 0.60, −3.35) as now; add B2 (−0.15, 0, −2.85) and B3 (+0.30, 0, −2.30) on the ground, along x. Expected boxes: B1 x 107–640 y 526–628; B2 x 59–675 y 756–903 (shows above B3 to y 829); B3 x 170–910 y 829–1016.
  3. `paintBundle` (bundles only): wrap `#8a6a48` lit, `#5c4630` shade flank and −x end, outline `Y.ink`; ties x = −0.62, −0.31, 0, +0.31, +0.62 from centre, 0.035 m wide, `#2a1e14`, half-rings over the top; two or three diagonal seams `#5c4630` weight 0.8; profile: neck waist × 0.78 over 0.12 m centred 0.32 m from the −x end, last 0.30 m at +x tapers to × 0.80. No face, no limbs.
  4. Drying strips: alternate `#9a7a55` / `#7d6145` (cord, positions and wall shadows unchanged).
  5. Stoop: lit top `#c9b48a` from the stoop edge (z −0.45, y 0.22) to the frame bottom (y 1809–1920), brick joints every 0.30 m `#8f7a58` w 0.8, edge `Y.ink` w 1.2. Its shadow on the yard ground: hard edge at z −1.97 (y 1049), sawtooth ±0.01 m height (y 1031–1069), full width; below it shade ground `#3f3630`, grit `#2f2721` and `#5c5045` (light grit ≤ 4 % of the band area), no pale grit and no dust motes below y 1040. Delete the R3 wash `#b8a47c` below y 1750 (`set-b.ts` seed 5675).
  6. Basket to (+0.05, 0, −0.80) (back rim y 1361), basket `#5a4a35`, rolls `#5a4c3e`; coil stays (+0.55, 0, −0.85), `#2a231d`.
  7. Unchanged: camera, `SUN`, `MAN_AT`, `paintManShadow`, cloth path, wall, cord.
  - Expected band: mean ≈ 0.22, p95 0.22–0.32. Acceptance: three wrapped bodies named and counted at 270 px; the shadow still reads as a standing man; lower frame reads as shade, not a slab (UT03). Fallback: shade `#463b33` (luma 0.24), never bundles in the band.
  - Anatomy: the dealer is a cast shadow only and its pose is unchanged; the bundles are wrapped remains with no face, limbs or hands, so no new anatomy-check or hand record is due for this paper change. Boss re-runs the AN record for the DEALER shadow on the repainted frame.
- **LF-BALL (B03-SH05 R4), Boss to-do:** after the lady and before `shadeLow(p, 6195, 960, 92)`: `washAt(p, <seed>, '#1a120d', 15, [[606, 1085], [696, 1085], [702, 1240], [598, 1240]], 0, 0)`. Simulated on the clean frame (skirt pixels > 0.30 in that box blended 15 %): mean 0.213, p95 0.365. Minimum passing value 10 % (p95 0.382). Bright pixels were the skirt in y 1090–1229, x 599–701 (13,371 px > 0.40, 6.3 % of the band; the grey `#6d6a63` at 0.41 is the part that tips it).
- **Not done:** no repaint, no measured frame; the review page is pending (ROWS-R4 written).


## Look fix round 2 (Boss, 2026-11-26; not user-approved)

Scope: [fixlist](fixlist.md) round 2, [viewer check r2](short/viewer-check-look-r2.md): LF-SHOP, CK-DOCTOR (Boss fixes), LF-YARD and LF-BALL (Film's BOARD-R4 values above). LF-QUAY, LF-DUSK, LF-BOOK and the SP keys not touched (their `final/` files are the r1 renders). Source backup before this pass: `out/edu47/src-backup-r2/` (edu47 tree + `wardrobe-1600s.ts`). Work renders `out/edu47/looks/r2-nc`, `r2b-nc` (clean), `r2b` (caption); copied to `out/edu47/looks/final/` (`<ID>.png`, `<ID>_nocap.png`), `measures.txt` appended, sheet `out/edu47/looks/final/sheet.png` (270 px, 10 stills, viewed). Filed: `store.py archive --path out/edu47/looks/final --project EDU --kind previews` (archived 9, already 12): `projects/edu/EDU/previews/LF-SHOP.73da241b.png`, `LF-SHOP_nocap.5f493b06.png`, `CK-DOCTOR.c05ff25d.png`, `CK-DOCTOR_nocap.3a3b9742.png`, `LF-YARD.6d5f8420.png`, `LF-YARD_nocap.042b3770.png`, `LF-BALL.e210ffb9.png`, `LF-BALL_nocap.e94b4dbb.png`, `sheet.3bdbcb7a.png`.

- **LF-SHOP:** `wardrobe-1600s.ts` `bruiseClose` (LF-SHOP only): centre `fx(0.44), cy + 0.21 hh`, r 0.14 hh (was `fx(0.44), cy + 0.14 hh`, r 0.2 hh, over the eye); the three red graze strokes removed. `looks.ts` `lfShop`: after the figure, the upper sleeve as a quad from `rShoulder` to the elbow (0.058 / 0.04 x unit half widths, `#7a2333`), an armpit fold triangle shoulder -> elbow -> coat side at elbow height (`#5a1a26`) and an outer ink edge, so shoulder -> upper arm -> elbow -> 3D forearm (hand47.tsx) is one arm and no window shows between arm and body (checked at full resolution: crop of x 40-420, y 820-1340). Elbow and wrist unchanged (upper 0.263 m, forearm 0.259 m, bone 0.26).
- **CK-DOCTOR:** cause of the see-through look: the mortar body was one concave outline plus the front half-ellipse appended, which crosses itself; the brush wash left it unfilled (only washes and ink showed), and the sleeves were painted before the mortar, so the bowl mouth covered the forearms. Fix in `paintMortarHand`: opaque convex bands between profile rings plus the front half of the mouth ellipse alone; in `ckDoctor` the mortar first, then `armOver(..., 'all')` for both arms (shoulder -> elbow -> wrist sleeve `#4b4148`, white cuff at the wrist, mitten); the candle rim line beside the sleeves dropped (it ran outside the sleeve and read as loose sticks). Full-resolution crop x 220-660, y 860-1120 checked: no see-through shape on arms, cuffs or bowl. Wrapped finger in the mortar not added: at 0.09 m it is about 6 px at 270, it would not read; the dried hand stays on the counter (Film's R1 staging).
- **LF-YARD (BOARD-R4):** `YARD.trestles` T1 only; `YARD.ground` B2 (-0.15, -2.85), B3 (0.30, -2.30) with ground cast shadows; `paintBundle` rewritten to Film's values (wrap `#8a6a48`, shade `#5c4630` flank and -x end, five ties 0.035 m `#2a1e14` as filled bands (a stroke that wide tapered into spikes in the r2 work frame), three diagonal seams, neck x 0.78 over 0.12 m at 0.32 m from -x, +x taper to x 0.80; fill as convex hulls of neighbouring sections, outline from the section extremes); strips `#9a7a55` / `#7d6145`; stoop shadow edge z -1.97 with a ±0.07 m z sawtooth at 0.30 m period (y 1031-1069), shade `#3f3630` below, dark grit `#2f2721` / `#5c5045` only in the shade, no motes below y 1040; R3 wash 5675 deleted; stoop top `#c9b48a` from y 1809, joints `#8f7a58`, edge ink; basket (+0.05, 0, -0.80) `#5a4a35`, rolls `#5a4c3e`, coil `#2a231d`, their contact shadows dark (pale grey ellipses read as light patches in the shade). Measured boxes equal Film's: B1 x 107-640 y 526-628, B2 x 59-675 y 756-903, B3 x 170-910 y 829-1016; shade edge y 1050; basket back rim y 1361. Camera, `SUN`, `MAN_AT`, `paintManShadow`, wall and cord unchanged (shadow head y 331, 408 px base to head).
- **LF-BALL:** `washAt(p, 6190, '#1a120d', 38, [[606, 1085], [696, 1085], [702, 1240], [598, 1240]], 0, 0)` before `shadeLow(p, 6195, 960, 92)`. Film's "15" read as a literal opacity measured p95 0.394; `washAt` opacity is on the brush 0-255 scale, so 15 % = 38 (p95 0.357, Film simulated 0.365).
- **Caption zone (clean frames, `caption-zone.py --band 1090:1344 --x 120:960`):** LF-SHOP 0.217 / 0.284 pass; CK-DOCTOR 0.250 / 0.325 pass; LF-YARD 0.220 / 0.221 pass (was 0.756 / 0.759); LF-BALL 0.212 / 0.357 pass (was 0.216 / 0.416). Others unchanged from round 1 (all pass).
- **Thumb check:** thumb check: LF-SHOP COUNT RIGHT pinch, shows back, fingers screen right-up: `handFacing` {back, up}; picture: thumb on the upper edge of the grip: ok. thumb check: CK-DOCTOR DOCTOR RIGHT mitten fist on the pestle, shows back, fingers up-right: `mittenThumbSide('right','back')` (counter-clockwise) = code; picture: thumb lobe upper left of the fist: ok. thumb check: CK-DOCTOR DOCTOR LEFT mitten open on the belly, shows back, fingers screen left: `mittenThumbSide('left','back')` (clockwise) = code; picture: thumb lobe up: ok. LF-BALL COUNT RIGHT mitten unchanged (ruffle covers the thumb, as round 1).
- **Arm check:** arm check: LF-SHOP COUNT R: attached ok (upper sleeve from the shoulder to the elbow, 3D forearm to the cuff and hand; upper 0.263, fore 0.259 m, ≤ 1.05 x bone). arm check: CK-DOCTOR DOCTOR R: attached ok (sleeve shoulder -> elbow -> cuff -> fist; 0.26 / 0.26 m). arm check: CK-DOCTOR DOCTOR L: attached ok (0.258 / 0.244 m).
- **Anatomy check (sheet `out/edu47/looks/final/sheet.png`; full-resolution crops listed above):**
  - anatomy check: B01-SH01 COUNT: reads as a noble with a bruised cheek lifting a heaped spoon to his mouth; R arm: shoulder -> upper sleeve down beside the ribs -> elbow -> forearm up -> cuff -> hand on the handle at the lips; L arm under the cape; AN01-AN12 ok (feet out of frame: AN09/AN10 n/a); AN13 ok (palm toward the face, elbow down); AN14 n/a; sheet out/edu47/looks/final/sheet.png.
  - anatomy check: B02-SH03 DOCTOR: reads as an old apothecary grinding with a pestle in a bronze mortar, other hand steadying the bowl; R arm shoulder -> elbow down-left beside the bowl -> forearm over the rim -> cuff -> fist on the pestle; L arm shoulder -> elbow out right -> forearm -> cuff -> open hand on the belly; AN01-AN12 ok (feet hidden by the counter: AN09/AN10 n/a); AN13 ok (pestle crosses the fist, forearm behind the knuckles, hand no further than the opposite shoulder); AN14 n/a; COUNT (back) unchanged; sheet out/edu47/looks/final/sheet.png.
  - anatomy check: B03-SH04 DEALER (cast shadow only, unchanged pose): reads as the shadow of a standing man holding a cloth out; AN01-AN12 ok for a silhouette; AN13/AN14 n/a; the bundles have no face or limbs; sheet out/edu47/looks/final/sheet.png.
  - anatomy check: B03-SH05 COUNT, LADY, GENT: no pose change (a wash only); round-1 lines stand; LADY AN08 open (as before).
- **Open (carried, not in this round's scope):** CK-DOCTOR pestle knob under his mouth (A-M), foreground count wig and shoulder a flat brown mass (A-M), wrapped finger not in the mortar (H-M); LF-SHOP thumb not separable in the grip at 270 (A-M), black half-cape flat (A-M); LF-BALL skirt reads thin and semi-transparent with shadeLow steps across it (A-M, frame passed); LF-YARD sawtooth edge reads as a graphic zigzag at 270 (Film's value; a brick-step edge is the alternative if the viewer flags it).
- **Lessons (for dev-findings):** (1) a `hardFill` polygon that crosses itself (an outline plus an appended arc) is not filled by `brush.wash`; build fills from convex pieces. (2) `washAt` / `brush.fill` opacity is 0-255, so a percentage from a simulation must be scaled (15 % = 38). (3) Untracked episode source again: backup to `out/edu47/src-backup-r2/` before edits; all edits this round were exact-string replacements.

## W5.1 timed scene sheets (Film apply pass, 2026-11-26)

- `EDU-EP47-BOARD-R5` / `ROWS-R5` / `BRIEF-R4`. 18 shots, 48 sound cues, hard 10 / easy 8. Word onsets: voice-measure anchors run up to about 0.5 s early inside a line (e.g. "เป็นยา" 1.68 vs gap end 2.17); cuts were set on energy gaps.
- Open: OI-1 dried hand beside the mortar vs VD47-03 / caution 3 (needs film; proposed default keep the approved frame); OI-2 horse reference; OI-3 LF notes; OI-4 SP47-4/SP47-5 motion.
- B02-SH03: the spoon tap on the jar (BOARD-R2) dropped, since the approved pose has the right hand on the pestle and the left on the bowl.
- No frame rendered; no anatomy-check record due.

## W5.2 easy batch (Boss second pin, 2026-11-26; not user-approved)

- **Built (8):** B02-SH04, B03-SH03, B03-SH04, B04-SH01, B04-SH02, B04-SH03, B05-SH01, B05-SH02 in `src/painted/edu47/shots/`; helpers `easy-lib.tsx`; QA entry `easy-index.tsx` (`EDU47E-<shot>`). `set-b.ts` edits: `paintBook` motion options (creep, gloss, bubble, pop, draw, rough, tag turn and snap; tag now painted over the bundle) and a `feet` step on `paintManShadow`. Clean LF-BOOK and LF-YARD re-render identical to `looks/final` (PSNR 76 / 98 dB); SP-BOOK-3 differs (tag now on top).
- **Differs from the sheet:** B02-SH04 camera hy 645 (was 760), coffin drawn in the shot at x 1.56, 1.95 m, about 590 px (set coffin off), count at (-0.40, 0, -0.10), doctor at (0.55, 0, -0.95). B03-SH03 camera f 1500, hy 820, jar centred, jar drawn 0.23 m across; hands laid in picture space. B04-SH01..SH03 add a vertical `dy` so the page foot stays above y 1090 (SH02 -150 px or more). B05-SH02 barrel rim and tar laid in picture space.
- **Evidence:** `out/edu47/easy/sheet-A.png`, `sheet-B.png`, `sheet-C.png` (sheet-A/B were rendered before the last caption-band darkening of B02-SH04 and B05-SH01; sheet-C shows it); `out/edu47/easy/caption-zone.json` (band 1090:1344, x 120:960, 24 clean frames pass).
- **Anatomy-check records (by eye on the sheets):** B02-SH04 doctor `slides packet and goblet: arms reach from shoulders to the counter, mittens on the objects, no fault seen; thumbs not separable at 270 px`; count (back) `drops coins: right arm bends to the counter, no fault seen`. B03-SH03 hands only `sleeve -> cuff -> mitten continuous, coin at the mitten tip; thumb lobes visible on the doctor's mittens; the spoon passes beside the right fist rather than clearly through it`. B03-SH04 shadow `reads as a standing man; step and cloth lay visible`. B05-SH01 count `stands, right mitten at the cape hem, looks down; no touch of tar`. B05-SH02 count `profile bust behind the barrel; no hands; no taste or touch`.
- **Open:** (1) B05-SH02 head with periwig is about 600 px (sheet estimate 450); brow lift and mouth shapes are faint at 270 px. (2) B04-SH02 and SH03 start: the `NG Story` chrome sits over the rock drawing. (3) Captions K15 and K23 wrap to a one-word-ish second line (Editor segmentation). (4) B02-SH04 count's back-view periwig reads as two stacked lobes (kit wig, same as CK-DOCTOR). (5) No seek-parity or timeline render run; Editor integration pending.

## W5.2 HARD batch, Boss pass 1 (26 Nov 2026), AI09 checkpoint

Stopped at the AI09 checkpoint (about 80 tool calls) after the first build and first QA sheet set; no commit. Plates register as `EDU47-<shot>`
(bare `B01-SH01` ids already exist in earlier episodes; the registry throws on a duplicate). Stills entry: `src/painted/edu47/plate-index.tsx`
(`EDU47P-<shot>`, clean frames, no caption/chrome). Shared helper: `src/painted/edu47/shot47.ts` (N47 frame counts, plateId, easing, camLook).

**Shared edits (targeted):** `looks.ts` lfShop/ckDoctor/quayFall/countFall/armOver/paintMortarHand exported with option objects (defaults =
approved look frames); dried hand fully linen-wrapped (OI-1), pestle foot deeper in the bowl, larger dark-ringed mitten thumb lobe (CK, OI-3);
Fall gains askew/bruise/face2. `looks-b.ts` lfBall options (lift, ladyLean, gentFace, countFace), skirt wash follows the camera. `horse47.ts`
`lift` (head raise). `set.ts` `paintGoblet`. `spoon47.ts` `gobletSpec`; `hand47.tsx` `gobletGroup`/`GobletLayer`. Look frames LF-SHOP,
CK-DOCTOR (wrap, thumb, pestle changed on purpose), LF-QUAY, LF-BALL not re-rendered yet.

**Sheets (viewed, 270 px):** `out/edu47/w52/sheet-A.png` (B01-SH01, B02-SH05, B02-SH03), `sheet-B.png` (B01-SH02, B02-SH01, B02-SH02),
`sheet-C.png` (B03-SH01, B03-SH02), `sheet-D.png` (B03-SH05, B04-SH04). Frames `out/edu47/w52/<shot>_fNNN.png`, list `out/edu47/w52/list.txt`.

| Shot | State after pass 1 | Open fix for pass 2 |
| --- | --- | --- |
| B01-SH01 | push, trickle f9-27, blink f39-42 read | thumb still hidden (viewer r3 note not applied); 540 px hand/thumb check due |
| B01-SH02 | pour readable f63; shelves at f138 | FAIL: counter front fills the lower 2/3 (hy/pitch); doctor's face in frame from f0 and large at f114 (sheet: no faces) |
| B02-SH01 | air -> contact splash f21 -> prone, letter up f26-36, wig to near puddle, horse head lowers | arm bone ratios and 540 contact frame check due |
| B02-SH02 | head lifts, bruise from f14, drip | FAIL: camera too close, letter out of frame, face sideways; widen (f or radius) |
| B02-SH03 | grind circle, palm-up offer | 540 check of wrapped hand, thumbs, knob vs chin due |
| B02-SH05 | goblet + spoon 3D, tears, nod | goblet rim at the chin, not the lips; down pose too near the lens (hand huge); tears too strong (0.5 max) |
| B03-SH01 | walk out, slip f19, puff f42 | screen-plane roll reads as a cartwheel (upside down at f31); sprawl lands cropped at the right edge |
| B03-SH02 | stride, flop f25 | FAIL: from f40 the counter covers his torso (depth bias); cape hem reads as a black pole; purse and packets not readable |
| B03-SH05 | push, lady leans back (AN08 fix), gentleman surprised f40 | caption-zone p95 not measured yet |
| B04-SH04 | raise, clink f35, crane to small three among silhouettes | count smaller than the sheet's 520 px at the start; restaged closer (count -0.05, lady 0.50, gent 0.75) |

Not done yet: anatomy-check record lines, thumb checks, caption-zone, arm ratios (logged by `rec` in the shot files, not printed), look-frame
re-render after the shared edits, and checks on the easy batch's shared consumers (set-b.ts not touched).

## W5.2 HARD batch, Boss pass 2 (26 Nov 2026), AI09 checkpoint

Stopped at the AI09 checkpoint (about 80 tool calls); no commit. Frames `out/edu47/w52b/<shot>_fNNN.png` (clean, `EDU47P-<shot>`), render helper
list `out/edu47/w52b/req.txt`. Sheets (viewed): `out/edu47/w52b/b01sh02.png`, `b02sh02.png`, `b02sh05.png`, `b03sh01.png`, `b03sh02.png`,
`contact-all.png` (all 10 hard shots after the last change, 270 px), `b03sh02_f075_540.png` (540 px). 540 px sheets written but NOT viewed:
`c540-1.png`, `c540-2.png`, `c540-3.png` (rendered before the shade edit). Caption-zone: `out/edu47/w52b/caption-zone.txt`.

**Shot fixes (shot files only):**
- B01-SH02: camera eye 1.50, z +0.10, pitch -40, f 1500, hy 1000; truck keys follow the LEFT hand to the jar (f50-58) and back to the goblet
  (f68); crane f90-138 to eye 1.55, pitch 0, f 1600, x 0.70. Doctor no longer a figure card (the card keeps its head above the hands at any
  pitch): gown projected in 3D + sleeves by `armOver` from projected shoulders; head never painted, projected head point y max logged. Goblet
  moved to (0.00, top, -0.50) out from behind the candle; LEFT arm item bias -0.5 from f60 so the pour hand is painted over the counter top.
  Counter front now from y about 1370 (was from about 650).
- B02-SH02: orbit radius 1.45 (was 0.96), aimed at (-1.60, 0.36, 0.95) between head and letter; card roll -90 -> -64. Letter in frame; head
  about 440 px.
- B02-SH05: goblet at the lips all shot (rim 0.06 m higher, on the lower lip), eased level after the swallow, no lowering toward the lens;
  tears 0.5 max.
- B03-SH01: one-way roll 0 -> -92 (settle -88 at f44), hips slide to x 0.15; no upside-down frame; sprawl framed, head screen left.
- B03-SH02: count item bias -1 (was +0.6, which sorted him behind the counter); camera (-1.9..-1.7, 1.35, 0.15..0.05) -> (0.10, 1.00, -0.50),
  f 950, hy 1000; cape is a drape from the fig back-shoulder anchor to the pinned hem (f8-40); purse 0.13 x 0.09 m with drawstring and two coins
  on the top at (0.15, top, -0.20); doctor LEFT sleeve (armOver) + three 0.09 x 0.11 m packets painted last at (-0.10, 1.30, -0.70).
- Caption band: `shot47` gains `shade: [y0, op]` (looks `shadeLow`), set to [1040, 40] on B01-SH02, B02-SH02, B02-SH03, B03-SH01, B03-SH02,
  B03-SH05, B04-SH04. Too weak: see open items.

**Plate IDs:** all 18 shots register as `EDU47-<shot>` (8 easy files: id string only; `easy-index.tsx` strips the prefix so `EDU47E-<shot>`
composition ids are unchanged). `plate-index.tsx` lists all 18.

**Looks re-rendered** (`out/edu47/looks/w52p2/`, PSNR vs `looks/final`): LF-SHOP 77.3 dB, LF-QUAY 88.5 dB, LF-BALL 73.0 dB (identical);
CK-DOCTOR 32.4 dB, intended changes only (linen-wrapped dried hand, mitten thumb lobe, pestle), compare `out/edu47/looks/w52p2/ck-compare.png`.

**Arm ratios** (max over every frame, measured with a no-op painter): B01-SH02 1.00 (was 1.10 f63-138: pour hand out of reach), B02-SH03 1.00,
B03-SH02 1.02 (was 1.25 f20-93: LEFT hand flung to z -0.75, now -0.55), B04-SH04 1.17 OPEN (f60-110, toast arms; 1.07-1.09 at f0-50).
B01-SH01, B02-SH01, B02-SH02, B02-SH05, B03-SH01, B03-SH05 record no solved arm (card arms / Hands3D).

**Anatomy-check records (270 px contact-all.png; 540 px only for B03-SH02 f75):**
- B01-SH02 DOCTOR (hands only): reads as grinding then spooning and pouring; R arm shoulder -> elbow -> mitten fist on the pestle, L arm to rim,
  jar, over the goblet; AN04 ok (1.00); AN03 ok; AN13 not checked at 540; AN open: f114 shows the headless gown mass at the left edge during
  the crane (no face, but reads as a cut-off body).
- B02-SH02 COUNT: reads as propped on the chest lifting his head, letter held up; AN11 open: profile card face is tilted 26 deg, cannot look at
  the lens (sheet asks for it).
- B02-SH05 COUNT: reads as sipping from a goblet held at the lips; AN07 ok by eye at 270 px; AN01-AN12 not walked at 540.
- B03-SH01 COUNT: reads as pitching forward and sliding down onto his side; AN09/AN10 ok by eye; AN12 ok (one-way roll); AN06 not checked.
- B03-SH02 COUNT: reads as lying across the counter end, RIGHT mitten on the purse; AN open: the costume cape half hangs as a black bar under
  the ruff, the LEFT arm (flung across the top) is not visible; DOCTOR: sleeve reaches out with the packets, mitten hidden under the packets
  (AN07 open).
- B01-SH01, B02-SH01, B02-SH03, B03-SH05, B04-SH04: unchanged in pass 2; records still due.
- Thumb checks: NOT done (540 sheets not viewed), including B01-SH01.

**Caption-zone** (band 1090:1344, x 120:960, defaults mean 0.25 / p95 0.40): 14 pass, 20 fail of 34 clean frames. Fails: B01-SH01 f40
(0.355/0.925), B01-SH02 f0-90 (0.306/0.317), f114 (0.318/0.825), f138 (0.222/0.446), B02-SH02 all (0.31-0.34/0.78), B02-SH05 f0, f76
(p95 0.81: goblet/cuff highlights), B03-SH01 all (0.40-0.44/0.71-0.76), B03-SH02 all (0.26-0.32/0.37-0.85). B03-SH05 and B04-SH04 frames pass.

**Open for pass 3:** (1) caption band: stronger shade (op about 100) or restage bright elements out of 1090-1344, then re-run caption-zone;
(2) view `c540-*` after re-render; thumb checks for every visible hand incl. B01-SH01; (3) anatomy records for the unchanged hard shots;
(4) B04-SH04 arm ratio 1.17; (5) B01-SH02 headless gown at f105-120 (truck faster or narrower lens); (6) B03-SH02 cape bar and hidden LEFT arm;
(7) tsc: src clean, 13 errors all in tests/ (not touched by this pass); no seek-parity or timeline render run.

## W5.3 draft cut (Editor, 26 Nov 2026; EDU-EP47-DRAFT-R1; not user-approved)

- Runtime: `src/videos/edu-ep47/{index.ts,captions.ts,chrome.tsx}` (18 plates, hard cuts, 1641 f; overlay `edu47`), `short/sound-mix.py`. Shot files not edited.
- Draft: `out/EDU-EP47-SHORT/clips/_draft_cut.mp4` (540x960); store `projects/edu/EDU/previews/EDU-EP47-SHORT-draft-r1.1eb83257.mp4` (the unsuffixed r1 file has the superseded -3 dB voice balance).
- Captions: 39 cards, re-segmented inside the sheet windows (K06, K11-K13, K15, K16, K19, K21, K23, K24, K27 split; K10 two lines); widest 647 of 648 px, no shrink. EC01 stroke only, no box (`BOX_CARDS` empty), checked at 270 px.
- Mix: `LAYER_DB` bed +1; cadence +7.5, blup +3.5; L12 voice ride +2 dB (f1139-1189); master -0.4 dB (true peak -1.1). Level checks 0 FAIL; warn bed speech dV 25.2 (B04), 21.9 (B05). Stems `out/ep47/stems/` (from the sound-mix run).
- Finding: Remotion plays a mono narration file 3 dB lower than the stems assume (measured by least squares on the draft: voice -3.03 dB, stem -0.04 dB). The mix voice file is dual-mono stereo; measured now -0.02 / -0.04 dB. Other episodes with a mono narration plus a baked stem likely have sound 3 dB hot against the voice (not checked).
- Ton's cue sheet: only `sources` (+ sound-mix.py) and `exempt` (the two derived files) edited. `sound-cues.py` passes, 54 cues, 0 swaps.
- Seek parity: 9 stills re-rendered, PSNR 74-87 dB, largest channel difference 10/255 (not byte-identical).
- Open: `NG Story` mark and label sit over the rock drawing in B04-SH02 and the start of B04-SH03 (weak contrast; Film/Boss); mark also weak over the drying strips in B03-SH04. Ear check not done: L07 "ผ้าคลุม", quiet L12 (rode +2 dB), all cues.
- QA images: `out/ep47/qa/{cap1,cap2,cuts,ep47-draft-r1-shots}.png`.

## W5.2 fix round 3 (Boss second pin, 2026-11-26; not user-approved; no video, no commit)

Past the AI09 checkpoint (about 85 calls). Per-line state: `fixlist.md` Round 3. Evidence in `out/edu47/fix3/`: `final.png` (41 clean frames), `hook.png`,
`thumb-540.png`, `caption-zone.json` (band 1090:1344, x 120:960: 36 pass, 5 fail = B01-SH01 f32/f64, B02-SH05 f0/f70/f100, all 3D-layer pixels).
Render helper `out/edu47/fix3/render.sh SHOT:f,f`. Arm ratios (`short/measure-shots.ts`, moved from scratchpad): B01-SH02 1.00, B02-SH03 1.00,
B03-SH02 1.02, B04-SH04 1.00. tsc: 13 errors, count as before (tests/ only in pass 2; none listed outside tests/).
Shared edits: `looks.ts` Fall.bruiseClose; `kit/wardrobe-1600s.ts` bruiseClose also in profile; `hand47.tsx` `thumbGroup` in SpoonLayer.
Look frames not re-rendered (defaults unchanged). Rejected: drawing the 3D layer twice for a caption-band shade (spoon vanished in stills).

Anatomy-check records (270 px `final.png`; 540 px only the hook hand):
- B01-SH01 COUNT: reads as pinching the spoon handle at his lips; RIGHT thumb pad over the handle; AN07 ok by eye at 540 (`thumb-540.png`); the thumb is an added capsule, AN13 not walked.
- B01-SH02 DOCTOR: reads as two sleeved arms grinding, then spooning and pouring; no head or gown; AN03 partly open (sleeves leave the frame top, by design); AN04 ok.
- B02-SH02 COUNT: propped on one arm, letter up, bruise below the eye; AN11 open (profile card).
- B02-SH03 DOCTOR: grinds, then offers an open LEFT hand to screen right; AN04 ok.
- B02-SH05 COUNT: sips, lowers the goblet, smiles with tears; AN07 ok by eye.
- B03-SH02 COUNT: sprawled on the counter, RIGHT mitten at the purse; AN03 open (LEFT arm hidden). DOCTOR: reaches up with packets; mitten mostly behind packets (AN07 open).
- B04-SH04 COUNT, LADY, GENT: three glasses meet; lady's face seen at f0/f35 (glass crosses its lower edge at f35); AN04 ok.
- B05-SH02 COUNT: profile head tipped down toward the tar; no hands.

Open: (1) 3D-layer caption band on B01-SH01 and B02-SH05 (needs boss: tone inside the 3D materials, or restage the hand above y 1090, or accept);
(2) B03-SH02 hidden LEFT arm; (3) B05-SH02 small talk mouth; (4) NG Story mark over B04-SH02/SH03 start and B03-SH04: not done; (5) no seek-parity or timeline render.

## W5.3 draft cut 2 (Editor, 26 Nov 2026; EDU-EP47-DRAFT-R2; not user-approved)

- `clips.mjs --full --draft`: 15 of 18 repainted (shot-file hash), B04-SH01–SH03 reused (fresh stills at f1062/1150/1260 match by eye). 1641 f, 54.70 s, 540x960. Store `projects/edu/EDU/previews/EDU-EP47-SHORT-draft-r2.mp4`. No source edit; art, captions and sound unchanged. `sound-cues.py` pass (54 cues, 0 swaps).
- Seek parity: 9 full-size stills re-rendered backward at concurrency 1 (f32, 95, 359, 407, 548, 610, 660, 1392, 1567): PSNR 73-93 dB, max difference 8/255.
- Mix: -13.5 LUFS, true peak -1.0 dBFS; fit of the cut against stems: voice -0.02 dB, stems -0.05 dB (lag 0, residual -33 dB). `mix-levels.py` 0 FAIL; warn bed speech dV 25.2 (B04), 21.9 (B05).
- Caption zone on clean plates (band 1090:1344, x 120:960): 73 of 78 pass; fail B01-SH01 f32 (p95 0.815), f64 (0.809), B02-SH05 f0 (0.809), f70, f100 (0.993). Phone width (360 px): "คนยุโรปเคยกินมัมมี่..." and "โบราณดีนะ" read with stroke alone (the second sits on the cuff and hand), so no EC02 box.
- Fix round 3 in the cut: R3-01, 03, 04, 05 (head tip), 07, 08 (smile, brows, tears), 10 hold; R3-02 holds except the count's left arm (hidden); R3-06 holds, bruise small and next to the wig edge; R3-09 holds, glass crosses the lady's face at f35.
- Open art (not changed): the plate caption shade reads as a stepped full-width band behind the captions on most shots (edu EC02 bans a full-width band; was in R1 too); 3D-layer caption band; B03-SH02 left arm; B05-SH02 small talk mouth; mark over B04-SH02/SH03 and B03-SH04.
- Evidence: `out/ep47/qa-r2/` (`sheets/{shots18,fixA,fixB,zoom540,phone360,crops}.png`, `caption-zone.json`, `plates/`, `fwd/`, `back/`, `lsq.py`); logs `out/logs/ep47-r2-*`.

## Draft fix round 4: Film designs (Film, 2026-11-26; BOARD-R6 / ROWS-R6; paper only, not painted, not user-approved)

- Input: [viewer-check-draft-r1](short/viewer-check-draft-r1.md) (7 fails). Output: [storyboard.md](short/storyboard.md) BOARD-R6 (B02-SH01, B02-SH02, B03-SH02, B03-SH04, B03-SH05, B04-SH03, B04-SH04, caption-area rule, continuity), [review-rows.json](short/review-rows.json) ROWS-R6 (7 rows' `seen`/`sound`/`changed`), [fixlist Round 4](fixlist.md#round-4-draft-viewer-check-r1-2026-11-26) R4-01…R4-08, brief change-log note.
- Camera values for B02-SH02 and B03-SH02 were projected with the kit `ycam` formula (`camSpace`/`camToPicture`) in a scratch script, using estimated 4-head anchor heights; the screen numbers in the sheets are estimates for Boss to measure on the painted plate.
- B03-SH02 is restaged rather than tuned (second fail): the trip is shown whole on a front-of-counter camera and the fall ends on the floor, not the counter; two sound briefs changed at unchanged frames (`B03-SH02-flop`, `B03-SH02-purse-slap`), so Ton re-checks those two files.
- Proposed (not applied; DP rule): none.

## Draft fix round 4: Boss pass 1 (Boss, 2026-11-26; BOARD-R6; not user-approved; no video, no commit), AI09 checkpoint

Stopped at about 80 calls after R4-06. Backup of the pre-round source: `out/edu47/src-backup-r4/` (edu47 tree + `shots-edu47.tsx`). Per-line state in
`fixlist.md` Round 4. Evidence in `out/edu47/fix4/` (stills via `render.sh SHOT:f,f`, sheets `sheet-*.png`, `caption-zone.json`).

- **Done (Boss-checked on sheets):** R4-03 B03-SH02 restaged (`sheet-B03-SH02-c.png`, `-d.png`, 360 px `z540-b0302-b.png`); R4-02 B02-SH02
  restaged (`sheet-B02-SH02-d.png`, 540 `z540-B02-SH02-f22.png`); R4-06 B04-SH03 upright engraved mummy (`sheet-B04-SH03-a.png`).
- **Code done, not re-rendered:** R4-07 every caption shade removed (shot47 `shade` option dropped; `shadeLow`/`shadeSmooth` deleted); R4-05
  BOARD-R4 skirt wash removed (`looks-b.ts`); R4-01 puddle colour in `set.ts` `paintQuay`.
- **Left for the next pass:** R4-04 (B03-SH04 bundle profile, reed mats, straight shade edge at y 1080, delete basket/coil; all in `set-b.ts`
  `paintBundle`/`paintYard`), R4-01 rest (B02-SH01: drop `wigAt`/`paintLooseWig` item, `wig: true` askew 0 → 0.10 at f21, splash arcs),
  R4-05 check (gown opacity on B03-SH05 and B04-SH04 sheets), R4-07 caption check on the other 15 shots, R4-08 (optional), anatomy records for
  B02-SH01, B03-SH05, B04-SH04.
- **Shared edits:** `shot47.ts` gains `polar`/`A4` (moved from B02-SH01's local copy; B02-SH01 still has its own copy until its R4-01 pass);
  `set-b.ts` `mummyShape`/`mummyHalf` (book page and the leaf copies in B04-SH03); `set.ts` puddle colours (all SET-QUAY consumers from yaw 0:
  B02-SH01, B02-SH02, LF-QUAY look frame).
- **Measured:** arm max / bone B02-SH02 1.00, B03-SH02 1.05 (card chains); B02-SH02 f34 head (wig top → chin) 441 px, chin y 735; caption band
  (1090:1344, x 120:960): B02-SH02 0.22 / 0.36 pass, B04-SH03 0.17 / 0.31 pass, B03-SH02 0.274 / 0.274 **fail** (flat lit floor; Editor box).
- **tsc:** 13 errors, all in `tests/` (as before). `scripts/context-map.py`: 0 uncovered (no new module).
- **Deviations from BOARD-R6:** B02-SH02 camera offsets ×1.08 (board ×1.00 gave 476 px head), letter at lateral −0.43 m (centre x ≈ 94, gap to
  the wig ≥ 70 px; the board's two letter targets conflict with this wig width); LEFT mitten at the hip just below y 1344 (on the thigh it falls in
  the caption band). B03-SH02 doctor's LEFT reach clamped to 0.50 m (`shoulderHeight(DOCTOR)`, not the board's 1.10 m); bruise has no 0.6 scale
  (stage 0 → 1 at f10); jar shake not built.

Anatomy-check records (this pass):
- anatomy check: B02-SH02 COUNT: reads as kneeling upright in the puddle, RIGHT arm raised holding the letter beside his head (shoulder → elbow out
  and down → hand up), LEFT hand at the hip (elbow out), weight on both knees; AN01–AN12 ok (AN04 solved 1.00); AN13–AN14 ok (LEFT rests at the
  hip, not on the thigh: staging for the caption band); sheet `out/edu47/fix4/sheet-B02-SH02-d.png`.
- anatomy check: B03-SH02 COUNT: reads as walking left with the purse, stepping on his cape, pitching forward stiff, lying face-down on the
  floor, then raising the purse; R arm: shoulder → forward → hand flat ahead (hidden behind the head when prone); L arm: hip-level fist → floor
  beside the chest → forearm upright; legs straight, feet near the pin; AN01–AN10 ok, AN04 card chains ≤ 1.05; AN11 open (prone profile head
  looks along the floor, not up at the doctor); AN12 ok on the sheet steps; AN13–AN14 ok; sheets `sheet-B03-SH02-c.png`, `-d.png`.
- anatomy check: B03-SH02 DOCTOR: reads as standing behind the counter, RIGHT mitten flat on the top, LEFT holding three packets out over the
  edge; AN01–AN14 ok; AN07 packets travel with the LEFT mitten from f40; sheet `sheet-B03-SH02-c.png`.
- thumb check: B02-SH02 COUNT RIGHT (palm, fingers up): code `mittenThumbSide('right','palm')`; picture: the mitten is behind the letter's lower
  edge, thumb not visible at 540 (open). LEFT (back, fingers down): code `mittenThumbSide('left','back')`; picture under the cape edge, not
  readable (open).
- thumb check: B03-SH02 COUNT LEFT fist (back): code `mittenThumbSide('left','back')`; picture: mitten about 20 px, thumb side not readable at
  360 (open). DOCTOR RIGHT flat (back) / LEFT packets (palm): code matches the hand lines; pictures not readable at 270 (open).

## Draft fix round 4: Boss pass 2 (Boss, 2026-11-26; BOARD-R6; not user-approved; no video, no commit)

Backup before this pass: `out/edu47/src-backup-r4b/` (edu47 tree, `edu47.tsx`, `edu-ep47`). Stills `out/edu47/fix4b/` (`render.sh SHOT:f,f`), sheets `sheet-*.png`, `caption-zone.json`. Per-line state in `fixlist.md` Round 4.

- **R4-04 done (Boss-checked):** `set-b.ts` `paintBundle` rebuilt from the BOARD-R6 station table (profile + plan width, head at −x; new optional `mat` argument), mats under B2/B3, straight shade edge at y 1080 (the camera is level, so the edge z is found by bisection on the screen row), shaded ground = flat stones + low-contrast grit, basket and coil deleted. Consumers: `paintYard` only (B03-SH04 and the LF-YARD look frame). Sheet `sheet-B03-SH04-b.png`, close `z720-B03-SH04-f50-bundles.png`; caption 0.221 / 0.266 pass. Stains drawn as a 55 % mix of `#9a7d58` into the linen (full `#9a7d58` read as polka dots at 270).
- **R4-01 done (Boss-checked):** `looks.ts` `quayFall` takes `wigAt: V3 | undefined` (B02-SH01 passes none; LF-QUAY, SP-FALL-AIR/HIT keep the thrown wig as approved); B02-SH01 `wig: true`, askew 0.10 × the fall ease; `set.ts` `paintSplash` drops on ballistic arcs (consumers: `quayFall` only); puddle-over-face patch brown. B02-SH01 now imports `polar`/`A4` from `shot47.ts` (identical maths). Sheet `sheet-B02-SH01-a.png`, 540 `z540-B02-SH01-stack.png`.
- **R4-05 pass:** gown opaque on `sheet-gown-a.png`.
- **R4-07:** all 18 shots measured; 9 fail (cards and numbers in the fixlist row) for Editor's EC02 box; B01-SH01 K01 and B02-SH05 K11 have hands/cuffs/goblet in the band (p95 0.93–0.99), which is staging (Film) more than a box.
- **R4-08 not done** (kit profile mouth, shared).
- **tsc:** 13 errors, all in `tests/`. `scripts/context-map.py`: 0 uncovered.

Anatomy-check records (this pass):
- anatomy check: B02-SH01 COUNT: reads as a man flying face-down above the puddle with arms forward (f0–f15), landing flat in the puddle with a splash (f21), then lying prone while his RIGHT forearm rises with the sealed letter above his back (f26–f75); R arm: shoulder right of the ruff → elbow up toward the feet side → hand up holding the letter; L arm: shoulder → forward along the ground beside the head toward the lens → round mitten on the cobbles; legs straight back; weight on chest and thighs; wig on the head on every frame. AN01–AN10 ok (arm chains from the polar blend keep length, AN04); AN11 ok (face turned down to the puddle); AN12 ok on the 10-frame sheet; AN13 open (RIGHT palm behind the letter, thumb not readable at 540); AN14 open: LEFT arm lies forward beside the head, not under the body as the action line says (unchanged from the approved LF-QUAY keys). Sheet `out/edu47/fix4b/sheet-B02-SH01-a.png`, `z540-B02-SH01-stack.png`.
- anatomy check: B02-SH01 HORSE (forehand): reads as a standing horse lowering its head to the man; front legs straight, hooves on the cobbles; AQ01–AQ05 ok at 270; AQ06 open (no filed horse reference, as BOARD-R6). Sheet as above.
- anatomy check: B03-SH05 COUNT: reads as standing, holding the powder pouch out to the lady in his RIGHT hand (shoulder → elbow forward → hand under the pouch), LEFT fist at the chest; weight on both feet. AN01–AN12 ok; AN13–AN14 ok. LADY: reads as standing, lifting a fan to her face with her near LEFT hand (shoulder → elbow down by the ribs → hand at the chin); AN01–AN14 ok. GENT: standing, arms at the sides; AN01–AN14 ok. Sheet `out/edu47/fix4b/sheet-gown-a.png`, 540 `z540-B03-SH05-f50.png`.
- anatomy check: B04-SH04 COUNT: reads as standing and raising a wine glass in his RIGHT fist to clink (shoulder → elbow forward and down → hand up at face height); GENT: RIGHT arm reaching across with his glass to meet the count's; LADY: standing, near arm hanging with the hand at the hip. AN01–AN12 ok; AN07 open: the lady's RIGHT hand and glass are not traceable at 540 (behind the gent's arm); AN14 open: the count's pale shapes at the chest (costume lace or the far LEFT mitten) need one 1080 look. Sheet `out/edu47/fix4b/sheet-gown-a.png`, 540 `z540-B04-SH04-f40.png`.
- thumb check: B02-SH01 COUNT RIGHT (palm, fingers up): code `mittenThumbSide('right','palm')`; picture: behind the letter, not readable at 540 (open).

## W5.3 draft cut 3 (Editor, 27 Nov 2026; EDU-EP47-DRAFT-R3; not user-approved)

- Captions (EC01-EC03): frames with stroke alone viewed at 280-360 px (`out/ep47/qa-r3/{capA,capB,crops}.png`). One EC02 box: K11b "โบราณดีนะ" (f531-579, `BOX_CARDS`, `BOX_OPACITY` 0.4; first glyphs on the white cuff and hand; p95 up to 0.993), `box.png`; 0.4 read on the first try, 0.3 not tried. Left bare, measured fail or marginal but readable: K01, K02-K04, K07-K08, K09-K10, K11a, K12, K13-K14, K18 (pale blue gown, the closest call after K11b), K24-K25, K26 (flat mid-to-dark grounds; the luma limit fails on tone, not on legibility).
- Sound: PLACED swapped to `impact_body-floorboard-flop-jars_01` and `foley_coin-purse-shake-twice_01`; old two locks dropped. New ADJ `B03-SH02-flop` +4 dB: the new file is -25.6 dBFS above 300 Hz against the old -19.3 at the cue gain; accent stem at f660-672 above 300 Hz is now -21.1 dBFS peak 50 ms (voice -8.7, includes the rip tail). Stem v4 stored and locked (v3 in the store is the unused pre-boost bake). `sound-cues.py` pass (54 cues, 0 swaps); `mix-levels.py` 0 FAIL, warn bed speech dV 25.2 (B04), 21.9 (B05). Master -13.5 LUFS, true peak -1.0 dBFS; fit of the cut against stems: voice -0.02 dB, stems -0.04 dB, residual -34 dB.
- Cut: 18/18 segments repainted, 1641 f, 54.70 s, 540x960. Seek parity f225, 302, 539, 660, 697, 869, 987, 1262, 1372 (forward against backward full-size stills): PSNR 74-93 dB, max 9/255.
- Caption zone, clean plates, band 1090:1344 x 120:960: 40 of 78 pass; the failing frames are the shots Boss listed (`caption-zone.json`).
- Sheet of 18 shots: `out/ep47/qa-r3/shots18.png`. Ear check not done (flop, purse shake, all cues, L07, L12).

## Draft fix round 5 (Boss apply, 27 Nov 2026; not user-approved; no video, no commit)

- Backup: `out/edu47/src-backup-r5/`. Stills `out/edu47/fix5/` (`render.sh before|after`, `render2-4.sh`); logs `out/logs/fix5-*.log`.
- R5-01: `paintShop` consumers B01-SH01, B01-SH02, B02-SH03/04/05, B03-SH02/03 (+ LF-SHOP, CK-DOCTOR). Only B03-SH02 has the camera past the front wall: the others sampled differ by PSNR >= 77 dB before the wardrobe edit. Still open, not changed: a darker band under y about 1660 in B03-SH02 f0-f25 (floor ends at the front wall; present before).
- R5-02: the viewer's inference (forehead powder) was only part: the large B05-SH02 disc was `washAt` 5550 in the shot file. `paint1600s` consumers repainted: powder B03-SH05, B04-SH04, B05-SH02; profile soft bruise B03-SH02, B05-SH01, B05-SH02; profile black eye B03-SH05, B04-SH04; moustache order B01-SH01, B02-SH02, B02-SH05 (overlap pixels only, 63 dB); LF-SHOP, LF-BALL, LF-DUSK look stills would repaint too (not re-rendered). B03-SH01 (front view) unchanged.
- The ball powder now barely reads (it barely read before, viewer r3 R-M).
- anatomy check: COUNT in B01-SH01, B02-SH02, B03-SH05, B04-SH04, B05-SH01, B05-SH02: face decals only, no pose, limb or hand change, so AN01-AN14 stand as recorded in earlier rounds; face at 540 shows no disc on wig or cheek (sheet `out/edu47/fix5/after-wash.png`).
- tsc: 13 errors, all in `tests/`. `scripts/context-map.py`: 0 uncovered (635 modules).

## W5.3 draft cut 4 (Editor, 27 Nov 2026; EDU-EP47-DRAFT-R4; not user-approved)

- Fix round 5 only; no caption, sound, timing, board or source edit by Editor. `sound-cues.py` pass (54 cues, 0 swaps). `clips.mjs --full --draft`: 18 of 18 repainted (log `out/logs/r4-draft.log`). 1641 f, 54.70 s, 540x960; audio stream MD5 equal to R3, -13.5 LUFS, true peak -1.0 dBFS, so mix levels were not re-measured and no new stems exported.
- Seek parity, full-size stills f640, 660, 685, 700, 1495, 1550, 1630 (one forward pass against single-frame renders in reverse order): PSNR 74-77 dB, max 9/255.
- R3 against R4 cuts: only B03-SH02 differs strongly (PSNR 12.3 dB at f684, the removed cream panel); other shots' worst frame 41-49 dB. Viewed `out/ep47/qa-r4/{before-after-a,shots-changed,shots18}.png`: panel gone at f660/684-686, wig/cheek ghost disc gone (f960, f1500).
- Open: darker band at the bottom of B03-SH02 early frames (R5-01 note); ball powder barely reads; ear check not done.

## W6 final render (Editor, 27 Nov 2026; not user-approved)

- `render.mjs EDU-EP47-SHORT --rows=... --unreviewed=...` under Node 22.18.0 (the shell default Node 20 fails on `globSync` in `scripts/loudness.mjs`). 18 of 18 scenes painted (first full-size); log `out/logs/final-render.log`.
- File: 1641 f, 54.70 s, 1080x1920 h264 yuv420p, AAC 48 kHz stereo; -14.0 LUFS, -1.5 dBTP, LRA 2.3 (render normalization from -13.6 / -1.1; gain against the draft audio -0.24 to -0.95 dB over 0.4 s windows, median -0.41). Decode, black, freeze (2 s) and silence (1 s, -50 dB) checks: no hits.
- `sound-cues.py` pass (54 cues, 0 swaps); `mix-levels.py` on the R3 stems 0 FAIL, 2 warn (B04, B05 bed). Captions: 39 cards, no overlap, all verbatim in the script, `caption-breaks.mjs` 0 bad. Asset locks 50, none in `store.py verify` problems (its other problems belong to other episodes).
- Seek parity f225, 302, 539, 660, 697, 869, 987, 1262, 1372: still forward/reverse PSNR 75-94 dB; still against the MP4 44.6-47.6 dB.
- Sheets viewed: `out/ep47/final/shots18.png` (one frame per shot; B03-SH02 at f684), `out/ep47/final/caps-sheet.png`.
- Open: the channel mark and story label read weakly over the book engraving (B04-SH02) and the pale yard wall (B03-SH04), unchanged from the passed draft; ear check not done; B03-SH02 early bottom band and faint ball powder as before. No frames adjacent to cuts or motion re-reviewed beyond the draft's checks.

- Viewer check, final r1 (27 Nov 2026, film-apply): 18/18 pass, 29 M, no C. Findings: `short/viewer-check-final-r1.md`; sheets: `out/EDU-EP47-SHORT/viewer-check/final/`.

## R4 page preview (2026-11-27)

- The final MP4 (21.3 MB) is over the 20 MiB attach limit of the artifact publish tool, so `out/review-pages/EDU-EP47-SHORT/pv/EDU-EP47-SHORT.mp4` was re-encoded (x264 crf 22, maxrate 2600k, audio copied) for the page only. The publish-folder file is unchanged; the verdict hash still comes from it. `build.py` has no size step: a follow-up if it recurs.

## W8.4 kit intake (Boss second pin, 2026-11-27)

- Filed: outfits in `KIT-WARDROBE` (`people-sheet.tsx`), `src/painted/kit/props-edu47.ts`, six `PL-EDU-47-*` plates (stills in the store, `projects/shared/KIT/plates/`), `tests/edu47-kit.test.ts`, kit README entry. Not filed and why: [kit README](../../../src/painted/kit/README.md#kit-intake).
- Pinned scenes: source hash `327f911c…` and 18 scene digests identical before and after (`out/edu47/intake/hash-before.json`, `hash-after.json`).
- Sheets viewed: `out/edu47/intake/ward-tail.png`, `ward-count.png`, `plates-tail.png` (full: `out/edu47/intake/kit/KIT-WARDROBE.png`, `out/kit-plates/KIT-PLATES.png`).
- anatomy check: KIT-WARDROBE count-1600s (man-parted): reads as a nobleman standing, arms at rest; AN01-AN12 ok, AN13-AN14 ok; sheet out/edu47/intake/ward-count.png.
- anatomy check: KIT-WARDROBE physician-1600s (man-elder): reads as a man in a black gown standing, arms at rest; AN01-AN12 ok, AN13-AN14 ok; sheet out/edu47/intake/ward-count.png.
- anatomy check: KIT-WARDROBE gown-1600s (woman-blonde): reads as a lady in a long blue gown standing, arms at rest; AN01-AN07, AN09-AN12 ok, AN08 n/a, AN13-AN14 ok (legs under the skirt); sheet out/edu47/intake/ward-tail.png.
- Thumb check: idle kit mittens only, no gesture or grip; thumbs not drawn at idle. Plate stills are frames of the passed Final shots, not re-posed.
