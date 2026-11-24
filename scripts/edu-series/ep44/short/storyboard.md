# EP44 Short — Untimed storyboard and shot index

`EDU-EP44-SHORT` · storyboard **`EDU-EP44-BOARD-R1.1`** · Film · 2026-11-23 (R1.1: look-frame review, [change log](#change-log)). One scene `E44-C01-S01`, five beats (B01–B05 of SCRIPT-R1.3), **21 shots**. Status: untimed storyboard, `ready-for-mark` level only: camera values are hand estimates from the `ycam.ts` formula, ranges and cue onsets are VO-relative ("on the word …") and `estimated` from the script's conservative projection (x0.95, 63.17 s) until the [voice lock](../../../../docs/delivery-workflow.md#voice-lock); integer frames, `shot-projection.py` runs and the full scene-sheet contract come in the timed pass (W5.1, `scene-sheets/`). Not user-approved, not rendered.

Inputs [EDU-EP44-SCRIPT-R1.3](script.md) (locked) · [EDU-EP44-FACTCHECK-R1 / R1.2](fact-check.md) (PASS; Boat's picture and sound cautions bind) · [EDU-EP44-BRIEF-R1](film-brief.md) (VD44-01–VD44-15; set SET-FAIR-TENT in metres and three inserts; camera families FRONT / OTS / LOW).

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP44-BRIEF-R1`, `ready-for-mark` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP44-ROWS-R2` (R1 storyboard rows + v4 look frames). Review page: pending |
| Looks | Boss v4 (2026-11-23, not user-approved): `out/edu44/looks/v4/` LF-HOOK, LF-TENT, LF-FACE, LF-INSERT, CK-TONGUE, CK-SCOOTER; sheet `out/edu44/looks/v4/sheet.png`; measures and anatomy lines in [build-notes.md](build-notes.md). Film judgment of faults 1–6: [change log](#change-log) R1.1 |
| Timed sheets | [scene-sheets/index.md](scene-sheets/index.md) `EDU-EP44-SCENE-R1` (W5.1, 2026-11-24, ready-for-dev, checked-with-audio): the timed values win over this board's estimates; rows now `EDU-EP44-ROWS-R3` |

## Shot IDs

New in R1. Full form `E44-C01-S01-B0n-SHnn`. IDs are identity, not order; a retired ID is never reused. Ranges are `estimated` elapsed seconds from the script's conservative projection (63.17 s). Cut plan if the voice lock trims: [brief](film-brief.md#handoff-to-the-scene-sheet-pass).

| Shot | Beat | Line(s) | Est. range s | Set / camera | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L00A "สับปะรด…" | 0.00–1.00 | TENT LOW | CL04 #1 (tease, not illustrated) | easy |
| B01-SH02 | B01 | L00A "กำลังกินคุณอยู่นะ" | 1.00–3.16 | TENT FRONT close | CL04 #1, motorbike seen | hard (bite, five fingers) |
| B01-SH03 | B01 | L00 | 3.16–5.05 | TENT FRONT wide | CL05 #1 | easy |
| B01-SH04 | B01 | L01 | 5.05–6.66 | TENT FRONT | CL01 plant | hard (point, full mouth) |
| B01-SH05 | B01 | L02 "ลุงไม่รู้…" | 6.66–8.10 | TENT FRONT close | — | easy |
| B01-SH06 | B01 | L02 fact | 8.10–11.96 | INSERT-MARINADE | F001, F002 | easy |
| B02-SH01 | B02 | L03 | 11.96–13.29 | TENT FRONT close | — | easy |
| B02-SH02 | B02 | L04 | 13.29–14.62 | TENT FRONT close | — | hard (tongue-out face) |
| B02-SH03 | B02 | L05 | 14.62–21.96 | INSERT-TONGUE | F003, F013 (hedged) | easy |
| B02-SH04 | B02 | L06 | 21.96–24.54 | TENT LOW | CL04 #2 | hard (bite, wince face) |
| B02-SH05 | B02 | L07 | 24.54–26.99 | TENT FRONT angled two-shot | CL03 plant (fanning), salt seen | hard (fan motion, tongue face) |
| B03-SH01 | B03 | L08 | 26.99–30.59 | TENT FRONT truck | CL05 #2, salt | hard (salt dip, five fingers) |
| B03-SH02 | B03 | L09 | 30.59–32.77 | TENT OTS | — | hard (turn, wave slice, talk full) |
| B03-SH03 | B03 | L10 | 32.77–35.22 | TENT FRONT close | CL02 plant | hard (saucer nudge) |
| B04-SH01 | B04 | L11 | 35.22–40.52 | TENT FRONT truck | CL03 | hard (two eat cycles, fan) |
| B04-SH02 | B04 | bell | 40.52–41.32 | TENT FRONT medium-wide | — | hard (MC lifts Yai's hand) |
| B04-SH03 | B04 | L12 | 41.32–43.77 | TENT FRONT close | CL02, CL03 payoff | hard (tongue-out, head turn) |
| B05-SH01 | B05 | L13 | 43.77–46.51 | TENT FRONT | CL05 payoff | hard (MC arms set the crate) |
| B05-SH02 | B05 | L14 | 46.51–52.83 | INSERT-CAN | F005, F006 | easy |
| B05-SH03 | B05 | L15 | 52.83–55.29 | TENT FRONT close | — | hard (hug crate, wail) |
| B05-SH04 | B05 | L16, hold | 55.29–63.17 | TENT FRONT | CL01, CL04 payoffs | hard (ride, scooter, stand-hug) |

## Cast and continuity

- **Cast** by the [brief's casting lines](film-brief.md#cast-casting-lines-kit-catalog-checked-after-the-design): LEK `man-elder + new: fair-uncle`; YAI `woman-elder + new: yai-floral`; MC `man-spiky + new: fair-mc`; three seated children in back view (B01-SH03 only).
- **Seats** (SET-FAIR-TENT set plan): Lek (−0.60, 0, −1.05), Yai (+0.60, 0, −1.05) on stools (seat 0.45), facing +z. The MC at (+1.65, 0, −0.10) facing +z, the mic in his LEFT hand at his mouth; he moves to (+1.10, 0, −1.15) beside Yai for the bell and to (−1.30, 0, −0.95) beside Lek for the crate (both between shots).
- **Stack counters** (VD44-04; stacks of 8 slices, five per tray): Lek 5 (B01-SH01–SH05) → 4 (B02-SH01) → 3½ (B02-SH02) → 3 (B02-SH04) → 2½ (B02-SH05, B03) → 1½ → 1 slice (B04-SH01 end) → 1 slice on the tray and half a slice in his mouth (bell and after). Yai 5 → 4 (B02-SH05) → 3 (B03) → 2 → 0 (B04-SH01 end: her last slice in her mouth on "ไม่หยุดเลย") → 0.
- **Salt saucer:** on the table at (+0.85, 0.75, −0.30) in B01; in Yai's LEFT hand at chest height (about (+0.75, 0.98, −0.80)) from "เริ่ม!" through B04-SH01; set back on the table at the bell.
- **The crate of cans:** on its stand behind Yai at (+1.00, 1.04 top, −2.10) until B05-SH01; on the table in front of Lek in B05-SH01; in Lek's arms from B05-SH03 to the end. The stand stays, empty.
- **Motorbike:** on the riser at (−1.20, 0.15, −2.85), profile, front toward +x, red bow on the seat and a red sash over the front shield, until B05-SH04, where Yai rides it off toward +x.
- **Light continuity.** Sun from behind the FRONT camera and its left, warm; canopy pink bounce; the slices the brightest value in every shot they are in.
- **Chrome.** `NG Story` top-left with **เรื่องสมมุติ** under it from frame 0 to the last frame. Captions per edit.md (71.4 px), band about y 1090–1344; every face, the hero slice, the stack tops, every tongue, the scissors, the crate and every reveal above y 1060. Nothing in the picture repeats a caption.
- **Never on screen** (VD44-10, Boat). A face, eyes or teeth on any pineapple or scissors; red, wound, sore or swelling on any tongue; blood; a digestion, dissolving or acid graphic on a body; a result from the salt (sparkle, glow, relief face); anyone sick; a word in the set; a minute card or a number.

## Shot staging

Camera notation (painted 3D camera, kit `YCam`): `cam: pos (x, y, z) → (x, y, z), yaw a, f F, hy h[, pitch p]` in SET-FAIR-TENT metres ([set plan](film-brief.md#set-plans-metres-estimates-for-the-look-frames-bosss-measured-frames-win)); `pos` y is the eye height; yaw 0 looks −z (at the contestants), yaw 90 looks +x, yaw −90 looks −x. Pixel values are hand estimates on 1080 × 1920. Views held with `squareToCam`, view cues on. Action lines follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md#1-action-line-before-posing). Sound cues are designs for Ton; a library ID is only a candidate. All crunch, chomp, tss, snip and flap sounds are **dramatised** comic conventions.

### B01-SH01 — frame 0: the giant slice (hook)

- **VO (NARR, playful tease):** "สับปะรด…" (first part of L00A) · card K00A "สับปะรด…" from frame 0.
- **Camera (ER15 points 3–4, VD44-02):** LOW. `cam: pos (−0.55, 0.82, 0.00) → (−0.55, 0.82, −0.03), yaw 0, f 1150, hy 650`. Push from frame 0 on an ease-in-out whose first 4 frames move under 3 px. **Cut to B01-SH02 on the onset of "กำลัง"** (`estimated` about 1.0 s) **and no later than frame 45**. [Slice centre y ≈ 728 → 741, diameter ≈ 575 → 666 px (top ≈ 440 → 408, bottom ≈ 1015 → 1074); `estimated`.]
- **Staging:** the hero slice stands face-on at (−0.55, 0.805, −0.22), leaning 8° back on Lek's stack 3; flesh glistening, a juice bead at the lower rim catching the sun (one highlight), the cored centre paler, the brown eye-dots at the rim. Behind it, soft: two more stacks either side (yellow), the tray rim, Lek's blue checked shirt and belly at the stool (out of focus, darker), the striped canopy edge glowing at the top of the frame. No hand, no tongue (the tease is not illustrated). **R1.1 (D44-LF1):** Lek's face is allowed soft behind the slice at the top of the frame (the BOARD-R1 "no face" is lifted): as measured in LF-HOOK v4, head top cropped (y ≈ −47), chin ≈ 443, above the slice top ≈ 434, value tinted 0.3 toward the haze. On the plate (W5): his eyes down on the slice (not at the lens), mouth closed, the face stays a value step under the slice.
- **Look:** the slice in direct sun is the largest, brightest, most saturated area; everything behind it a value step down and softened (painted with fewer strokes).
- **Sound:** no music. Fair crowd walla at a distance, wordless, light; a canopy flap once. Kore close and dry on top. Mix: hold (intimate, Kore teasing).
- **Build:** easy (prop and soft background). Start from: A01 SET-FAIR-TENT (`src/painted/edu44/` new), `new: pineapple-slice` + `new: slice-stack` + `new: contest-tray` (A02); reference `src/painted/kit/groceries.ts` `paintPineapple` for the peel colours.

### B01-SH02 — the bite (on "กำลัง")

- **VO (NARR):** "กำลังกินคุณอยู่นะ" (rest of L00A) · card K00B from the cut.
- **Camera:** FRONT close. `cam: pos (−0.80, 1.18, 0.10) → (−0.78, 1.18, 0.02), yaw 0, f 1150, hy 560`, slow push. [Lek head top y ≈ 440, chin ≈ 670, face centre x ≈ 740; the motorbike's red bow at x ≈ 376, y ≈ 663, left of his face; table back edge y ≈ 1142; lead ≈ 700 px; `estimated`.]
- **Staging:** Lek front view, seated, mouth wide open on the cut frame, a slice in his RIGHT hand (five-finger `Hands3D`, VD44-14) held upright with its rim at his teeth line; on "คุณ" he bites down (the chomp), a little juice spray (three yellow droplets, no mouth interior detail beyond the dark open mouth), and starts to chew, eyes delighted. Behind him over his right shoulder (screen left), the red scooter with its bow on the riser.
- **Action:** `Lek bites the slice: weight on the stool, RIGHT hand pinches the slice rim (thumb in front, four fingers behind) at 1.16 m, LEFT forearm resting on the table edge, looks at the slice then the camera`.
- **Sound:** a cartoon fruit **chomp** on "คุณ": one bright crisp bite into juicy fibre with a tiny squirt, close and dry, 0.25 s, playful, never tearing or wet-flesh (NEEDS-GEN; library `foley_bread-bite-crunch_01` is bread, too dry and crumbly; `foley_flesh-bite-wet_01` is a gore bite, never used). Then two short chewing crunches under "อยู่นะ". Walla continues. Mix: hit on the chomp.
- **Build:** hard (bite with five-finger hand, face). Start from: `man-elder` (`src/painted/kit/people.ts`) + `new: fair-uncle` (A09), `P31` seated (`src/painted/kit/poses-more.ts`), `eat-chew` (`src/painted/kit/motions.ts`), `Hands3D` (`src/painted/kit/hand3d.tsx`) + slice mesh in `src/painted/kit/hand-props3d.ts` (A02), `new: prize-scooter` (A06).

### B01-SH03 — "ห้าลูก ห้านาที… เริ่ม!" (the tent wide)

- **VO (MC, PA, excited):** "ห้าลูก ห้านาที… เริ่ม!" · cards K00, K01.
- **Camera:** FRONT wide. `cam: pos (+0.60, 1.35, 2.60) → (+0.70, 1.33, 2.20), yaw 0, f 900, hy 760`, slow push with a small truck right. [MC lead ≈ 566 → 673 px (head top ≈ 637 → 607), MC x ≈ 890 → 912; Lek x ≈ 244, head top ≈ 772; Yai x ≈ 540; the crate just right of Yai's head (x ≈ 611); the scooter's rear and front either side of Lek (x ≈ 77–391); `estimated`.]
- **Staging:** the whole tent reads at a glance (UT01): canopy stripes and valance at the top, bunting, PA horns on the front poles, the banner with the painted pineapple on the back left pole, the open back showing the fair lane in warm haze and the far Ferris wheel. Lek and Yai seated behind the mint table with five stacks each; the MC standing at the right end, mic in his LEFT hand at his mouth, his RIGHT arm raised high on "เริ่ม!" (pose-sheet P08-like single raise); Lek grabs a slice on "เริ่ม!"; Yai picks up her salt saucer with her LEFT hand. Three seated children in back view on the tarp in the lower foreground at z +0.9 … +1.2 (heads at about y 1097–1300, inside the caption band, values pulled down per UT12a).
- **Action:** `MC starts the contest: weight on both feet, LEFT hand holds the mic at the mouth at 1.55 m, RIGHT arm raised overhead on "เริ่ม!", looks at the crowd` · `Yai picks up the saucer: weight on the stool, LEFT hand lifts the saucer rim from the table at 0.75 m to the chest at 0.98 m, RIGHT hand on the tray edge, looks at her tray`.
- **Sound:** walla up a little; the MC's boxy PA voice with a short slap echo; a short handheld **air-horn blip** on "เริ่ม!" (bright, 0.3 s, outdoors, NEEDS-GEN) that kicks in the **luk thung brass loop** at mid energy (124 bpm; NEEDS-GEN, Ton's music cue); the first big juicy **crunch** as Lek bites at the end of the shot (NEEDS-GEN, the running gag sound: crisp fibre, juice, close and dry, 0.3 s). Mix: lift.
- **Build:** easy (set, kit figures in pose-sheet poses, static children). Start from: A01, A02, A06 (scooter parked), A07 (crate), `man-spiky` + `new: fair-mc` (A09), `woman-elder` + `new: yai-floral`, `boy-school`, `girl-school`, `woman-curly` back views (`src/painted/kit/people.ts`).

### B01-SH04 — "มอไซค์เป็นของลุง!"

- **VO (LEK, mouth full, pointing):** "มอไซค์เป็นของลุง!" · card K02.
- **Camera:** FRONT. `cam: pos (−0.95, 1.20, 0.75) → (−0.92, 1.20, 0.60), yaw 0, f 1400, hy 600`. [Lek d ≈ 1.80; head top y ≈ 522, chin ≈ 701, x ≈ 812; table back edge y ≈ 1020 (lead ≈ 500); scooter body x ≈ 63–814 behind him, its bow at x ≈ 439, y ≈ 710; `estimated`.]
- **Staging:** Lek front view, cheeks bulging with pineapple, points with his RIGHT arm out to his right and back (screen left) at the scooter, the slice still in that hand; chin up, proud (`laugh` with a closed full mouth). The scooter with its bow sits behind his pointing hand (CL01).
- **Action:** `Lek points at the motorbike: weight on the stool, RIGHT arm extended to his right and back at shoulder height 1.0 m holding the slice, LEFT hand flat on the table, looks at the camera then the motorbike`.
- **Sound:** brass loop continues; one chewing crunch before the line. Mix: hold.
- **Build:** hard (arm point with a held slice, full-mouth face). Start from: `P05 point_side` (`src/painted/kit/poses-more.ts`), `man-elder + new: fair-uncle`, A06.

### B01-SH05 — "ลุงไม่รู้…"

- **VO (NARR, gossiping whisper):** "ลุงไม่รู้…" · card K03.
- **Camera:** FRONT close. `cam: pos (−0.60, 1.19, 0.75) → (−0.60, 1.19, 0.55), yaw 0, f 1400, hy 620`, slow push. [head top y ≈ 534 → 524, face centre x 540; `estimated`.]
- **Staging:** Lek chewing blissfully, eyes closed, `smug`, the slice resting at his chin in his RIGHT mitten hand; a juice shine on his lips. The viewer knows something he does not.
- **Action:** `Lek chews: weight on the stool, RIGHT hand holds the slice at the chin at 1.05 m, LEFT forearm on the table, eyes closed`.
- **Sound:** the brass ducks about 10 dB under Kore; slow chewing crunches. Mix: drop.
- **Build:** easy (kit expression and chew on a held pose). Start from: `smug`, `eat-chew` (`src/painted/kit/expressions.ts`, `motions.ts`).

### B01-SH06 — pineapple tenderises meat (INSERT-MARINADE)

- **VO (NARR):** "สับปะรดมีน้ำย่อยที่ใช้หมักเนื้อให้นุ่ม" (rest of L02) · cards K04, K05.
- **Camera:** fixed plane, slow push 5 % from the centre.
- **Staging (screen px, origin top-left, y down; layer order: cream ground → bowl → meat → pineapple pieces → fork → label chrome):** an enamel bowl (white with a blue rim) seen from above at about 30° tilt, ellipse centre (540, 720), 760 × 520 px; inside, four raw pork slices (pale pink with a cream fat edge, appetising, kitchen-ordinary) under chopped yellow pineapple pieces. A steel fork enters from the upper right at about (860, 430). On "หมักเนื้อ" the fork presses the near slice: it resists (one small stiff bounce); a soft time-skip wipe (the pineapple pieces glisten, a little juice pooling); on "ให้นุ่ม" the fork presses again and sinks in softly, the slice wobbling like jelly for 0.4 s. Label **ภาพจำลอง** at (920, 300), right-aligned. No blood, no red juice.
- **Sound:** brass stays ducked; a short wet kitchen **squish** on the soft press (a fork into tender meat, small, clean, not gory; NEEDS-GEN) and a sly **two-note pluck** on "ให้นุ่ม" (low then higher, playful; candidate `stinger_pizz-shrug_01`, two pizzicato notes, if it sounds sly rather than shrugging, else NEEDS-GEN). Mix: drop, then hit on the pluck.
- **Build:** easy (fixed-plane diagram). Start from: A08 INSERT-MARINADE in `src/painted/edu44/` (new).

### B02-SH01 — "ลูกแรก… หวาน!"

- **VO (LEK, chewing, wide smile):** "ลูกแรก… หวาน!" · card K06.
- **Camera:** FRONT close. `cam: pos (−0.75, 1.15, 0.65) → (−0.72, 1.15, 0.55), yaw 0, f 1400, hy 600`. [Lek head top y ≈ 476, chin ≈ 666; his stack tops across the lower frame at y ≈ 920 (four stacks left); `estimated`.]
- **Staging:** stack 1 gone from Lek's tray (four stacks in the lower frame); Lek beams, chewing, a slice raised in his RIGHT mitten hand like a toast on "หวาน!", `happy`.
- **Action:** `Lek raises the slice: weight on the stool, RIGHT hand holds the slice at 1.25 m, LEFT hand on the tray edge, looks at the camera`.
- **Sound:** brass up; a bright little **ding** on "หวาน!" (a small triangle tap, sweet and short, 0.5 s; NEEDS-GEN; `ui_notification-ding_01` is a phone ping, not used); one crunch before. Mix: hit on the ding.
- **Build:** easy (kit pose and expression, stacks). Start from: `P31`, `happy`, A02.

### B02-SH02 — "ลูกสอง… จี๊ด!" (show the sting)

- **VO (LEK, stops, hisses):** "ลูกสอง… จี๊ด!" · card K07.
- **Camera:** FRONT close, nearer. `cam: pos (−0.68, 1.17, 0.45) → (−0.66, 1.17, 0.38), yaw 0, f 1400, hy 600`; a 2 % snap-in on "จี๊ด". [head top y ≈ 479, chin ≈ 693; stack tops y ≈ 1028 (three and a half stacks); `estimated`.]
- **Staging:** Lek mid-chew on "ลูกสอง…", then freezes, sucks air through his teeth (`ouch`), and on "จี๊ด!" sticks his tongue out (`new: tongue-out`, Lek variant: pink tongue, eyes watering, cheeks flushed). The tongue is pink and whole; no red.
- **Action:** `Lek winces: weight on the stool, RIGHT hand holds the half-eaten slice at 1.0 m, LEFT hand grips the table edge, looks cross-eyed at his own tongue`.
- **Sound:** brass continues; a small cartoon **tss** as the tongue comes out (a thin soda-fizz on the tongue, 0.3 s, comic; NEEDS-GEN; `foley_wet-wood-hiss_01` is a fire hiss, not used: it reads as a burn). Mix: hit on the tss.
- **Build:** hard (new tongue-out face). Start from: A03 `new: tongue-out`, `ouch` (`src/painted/kit/expressions.ts`).

### B02-SH03 — the cause (INSERT-TONGUE, ภาพจำลอง)

- **VO (NARR):** "เชื่อกันว่าน้ำย่อยกัดเมือกที่ป้องกันปากเรา… กรดของสับปะรดเลยแสบยิ่งขึ้น" (L05) · cards K08, K09, K10.
- **Camera:** fixed plane, slow push 6 %; entered and left on hard cuts.
- **Staging (screen px; layer order: cream ground → pink field → gel blanket → scissors → droplets → wince lines → label chrome):** a soft pink field (`#f2a7a0`, gentle bumps, no papillae, no cells) fills x 120–960, y 620–1040, curved at the edges like a cushion; over it a thin clear gel blanket (pale blue-white sheen, a highlight edge) 30 px thick. On "น้ำย่อย" three tiny yellow pineapple-shaped scissors (body 70 px, diamond-hatched yellow, green crown leaves as the finger loops, silver blades; **no eyes, mouth or teeth**) drop in at x 330, 540, 750; on "กัดเมือก" they snip **the gel only** (two snips each), leaving three thin patches. On "กรดของสับปะรด" yellow sour droplets fall from the top (about 12 drops) and seep through the thin patches only. On "แสบยิ่งขึ้น" the pink field flinches: a quick comic shiver (2 px jitter, 6 frames) and three small wince lines beside the patches. No red, no wound, nothing cut in the pink, no salt. Label **ภาพจำลอง** at (920, 300) for the whole shot.
- **Sound:** music out; the fair bed dimmed about 8 dB. Muffled, soft **snip snip** of tiny scissors on a gel-like layer (small, plinky, 0.15 s each, six in two groups; NEEDS-GEN, labelled fiction in the cue sheet), then a few sour **drip** plinks (high, short, 5–6; NEEDS-GEN), then a tiny comic wobble "boing" on the flinch (NEEDS-GEN). Mix: drop (quiet, clear for the cause).
- **Build:** easy (fixed-plane diagram with simple animation). Start from: A08 INSERT-TONGUE in `src/painted/edu44/` (new).

### B02-SH04 — the pineapple bites back (LOW)

- **VO (NARR, teasing, a little สมน้ำหน้า):** "สับปะรดก็กินลุงกลับ" (L06) · card K12.
- **Camera (VD44-08):** LOW, among the stacks. `cam: pos (−0.62, 0.90, −0.18) → (−0.62, 0.90, −0.22), yaw 0, pitch +15, f 1000, hy 1000`; a quick 3 % push-in snap on "กินลุงกลับ". [Lek head top y ≈ 540, chin ≈ 793, face centre x ≈ 517; table back edge y ≈ 1263 (lead ≈ 720 px); one slice stack as a soft yellow column at the left edge (x ≈ 85); `estimated`.]
- **Staging:** the pineapple's-eye view: Lek looms over the tray, the canopy stripes above him; he brings a slice down toward the camera and bites it; on "กินลุงกลับ" his eyes squeeze shut and his cheeks flush, shoulders up (`ouch`). The fruit has no face, no eyes, no teeth; the joke is the camera height only.
- **Action:** `Lek bites and winces: weight on the stool, leaning forward over the table, RIGHT hand holds the slice at the mouth at 1.12 m, LEFT hand on the table edge, eyes shut`.
- **Sound:** brass returns at mid energy; a juicy **crunch** on the bite, then a small **tss** on the wince (same family as B02-SH02, a touch bigger). Mix: lift, hit on the tss.
- **Build:** hard (bite and wince face, low view with pitch cue). Start from: `ouch`, `P31` leaning, `pitchCue` view cue (`src/painted/kit/figure-at.ts`).

### B02-SH05 — "ลูกสาม… ลิ้นลุงเป็นหมูหมักแล้ว!" (fanning; Yai calm behind)

- **VO (LEK, tongue out, fanning):** "ลูกสาม… ลิ้นลุงเป็นหมูหมักแล้ว!" (L07) · card K13.
- **Camera:** FRONT angled two-shot. `cam: pos (−1.40, 1.20, 0.30) → (−1.32, 1.20, 0.22), yaw 40, f 1300, hy 560`. [Lek d ≈ 1.55, x ≈ 326, head top y ≈ 476, table edge ≈ 1010 (lead ≈ 534); Yai behind him at d ≈ 2.3, x ≈ 912, head top ≈ 538; `estimated`.]
- **Staging:** Lek front view (camera 31° off his facing): tongue out (`new: tongue-out`), eyes watering, fanning his tongue with his open RIGHT hand (`new: fan-tongue`, 3 flaps/s), the slice in his LEFT hand. Behind him and to screen right, Yai (world `facing` +z, front three-quarter by `quarterFollow`) dips a slice in the saucer held in her LEFT hand and chews slowly, `neutral`, not looking at him (salt seen before L08; fanning seen before L11).
- **Action:** `Lek fans his tongue: weight on the stool, RIGHT open hand flaps 10–15 cm in front of the mouth at 1.15 m, LEFT hand holds the slice on the table at 0.8 m, looks at the camera` · `Yai dips a slice: weight on the stool, LEFT hand holds the saucer at the chest at 0.98 m, RIGHT hand dips the slice edge into it then lifts to the mouth, looks at the saucer`.
- **Sound:** brass continues; a bigger **tss** on "หมูหมัก" (still a fizz, never a sear) and frantic **fan flaps** (dry hand flaps in air, quick, 3 per second; NEEDS-GEN); a faint soft **salt shake** from Yai's dip (grains on ceramic, small; NEEDS-GEN). Mix: lift.
- **Build:** hard (fan motion, tongue face, background dip cycle). Start from: A03, A04 `new: fan-tongue` (reference `src/painted/edu07/soi.ts` `fan-self` timing), A05 `new: salt-dip`, `quarterFollow` (`src/painted/kit/figure-at.ts`).

### B03-SH01 — "ส่วนยายข้าง ๆ… จิ้มเกลือทุกชิ้น ชิลมาก"

- **VO (NARR, deadpan):** "ส่วนยายข้าง ๆ… จิ้มเกลือทุกชิ้น ชิลมาก" (L08) · cards K14, K15.
- **Camera:** FRONT lateral truck from Lek to Yai. `cam: pos (−0.30, 1.15, 0.25) → (+0.55, 1.15, 0.25), yaw 0, f 1150, hy 520`; the truck runs over "ส่วนยายข้าง ๆ…" (ease in-out), then a 1 % creep. [End: Yai d ≈ 1.30, head top y ≈ 440, chin ≈ 635, x ≈ 584; saucer at x ≈ 759, y ≈ 706; her stack tops y ≈ 945; the crate over her left shoulder at about x 760, y 574 (CL05 #2); lead ≈ 540; `estimated`.]
- **Staging:** the truck passes Lek fanning (soft, screen left, leaving frame) and settles on Yai, front view: she lifts a slice from her tray with her RIGHT hand (five-finger `Hands3D`), dips its edge in the saucer in her LEFT hand, bites, chews slowly, `neutral` with heavy-lidded calm; her stacks even and tidy. No sparkle, no glow, no relief face on the dip (VD44-10).
- **Action:** `Yai dips and eats: weight on the stool, LEFT hand holds the saucer at the chest at 0.98 m, RIGHT hand pinches the slice (thumb on top) from the tray at 0.85 m, dips it at 0.98 m, raises it to the mouth at 1.09 m, looks at the slice`.
- **Sound:** the brass drops to a **lazy half-tempo** version (same loop, slowed and softened; Ton's variant); a soft **salt shake** on the dip (a pinch of coarse grains on ceramic, 0.3 s; NEEDS-GEN); one slow, even crunch. Mix: drop (her calm world).
- **Build:** hard (five-finger dip action, close). Start from: `woman-elder` + `new: yai-floral` (A09), A05 `new: salt-dip`, `Hands3D` (`src/painted/kit/hand3d.tsx`), `seated-reach-hover` (`src/painted/kit/poses-seated-reach.ts`), A07.

### B03-SH02 — "ยาย! แข่งนะ ไม่ใช่กินข้าว!" (OTS on Lek)

- **VO (LEK, turning, mouth full):** "ยาย! แข่งนะ ไม่ใช่กินข้าว!" (L09) · card K16.
- **Camera:** OTS behind Yai's right shoulder. `cam: pos (+1.30, 1.30, −1.30) → (+1.25, 1.30, −1.28), yaw −97, f 1150, hy 560`. [Lek d ≈ 1.91 at x ≈ 540, head top y ≈ 560, stool seat y ≈ 1072 (lead ≈ 512); Yai's back-right shoulder and head soft in the left foreground at x ≈ 110–410, y ≈ 600–1000; behind Lek the tent's left side with the spare stools and bunting; `estimated`.]
- **Staging:** Lek turns his head and torso to his left toward Yai (toward the camera, front view; DF-20261030-painted-profile-head-turn) and scolds her, waving the slice in his RIGHT hand, cheeks full (`angry` with a full mouth, then `talk`). Yai in back view does not turn; her RIGHT hand dips again at the edge of frame.
- **Action:** `Lek scolds Yai: weight on the stool, torso turned 30° to his left, RIGHT hand waves the slice at 1.2 m, LEFT hand on his knee, looks at Yai`.
- **Sound:** the brass **snaps back** at full tempo on "ยาย!"; one crunch in his mouth. Mix: lift.
- **Build:** hard (torso turn, arm wave, talking with a full mouth). Start from: `turn-head-left` (`src/painted/kit/motions.ts`), `angry`, `talk`, `P31`.

### B03-SH03 — "จิ้มเกลือสิลูก… ยายว่ามันช่วย"

- **VO (YAI, not looking up, chewing slowly):** "จิ้มเกลือสิลูก… ยายว่ามันช่วย" (L10) · card K17.
- **Camera:** FRONT close. `cam: pos (+0.70, 1.13, 0.75) → (+0.68, 1.13, 0.62), yaw 0, f 1400, hy 560`. [Yai d ≈ 1.80 → 1.67, head top y ≈ 474, x ≈ 462; the saucer at x ≈ 585, y ≈ 695; the crate behind her right of her head at x ≈ 583–755 (CL05 #2 again); `estimated`.]
- **Staging:** Yai keeps her eyes on her slice, chewing slowly; on "จิ้มเกลือสิลูก…" she tilts the saucer in her LEFT hand 10 cm toward Lek (screen left) without looking, then brings it back; `neutral`, the faintest mouth-corner lift on "ยายว่ามันช่วย". The salt shows no effect.
- **Action:** `Yai offers the saucer: weight on the stool, LEFT hand tilts the saucer 10 cm toward Lek at 0.98 m, RIGHT hand holds a slice at the chin at 1.05 m, looks at her slice`.
- **Sound:** **dead air** (brass out, walla only, low) so her dry line lands; one slow crunch after her line. Mix: drop.
- **Build:** hard (hand offer with the saucer, face). Start from: `seated-offer-palm` (`src/painted/kit/poses-seated.ts`), `neutral`, A02 saucer.

### B04-SH01 — "ลุงเร็วกว่า แต่หยุดพัดลิ้นทุกคำ… ยายช้า แต่ไม่หยุดเลย" (the race)

- **VO (NARR):** L11 · cards K18, K19.
- **Camera:** FRONT lateral truck. `cam: pos (−0.60, 1.20, 0.45) → (+0.60, 1.20, 0.45), yaw 0, f 1150, hy 640`, eased so the camera passes x 0 on the pause "…" between the halves. [Lek (start) and Yai (end) at d 1.5: head top y ≈ 563, table back edge ≈ 1071 (lead ≈ 508); stack tops y ≈ 1032; `estimated`.]
- **Staging:** first half on Lek: fast bite, crunch, `new: fan-tongue` with the tongue out, bite, fan (two cycles; "หยุดพัดลิ้นทุกคำ" seen). Second half on Yai: one slow even dip-and-chew cycle, never stopping. **Stacks** (VD44-04): Lek's tray goes 2½ → 1 slice; Yai's 3 → 0, her last slice into her mouth on "ไม่หยุดเลย". Both visibly racing; nobody unwell.
- **Action:** `Lek eats fast: weight on the stool leaning in, RIGHT hand brings slices to the mouth at 1.15 m then fans at the mouth, LEFT hand on the tray, looks at the tray` · `Yai eats steadily: as B03-SH01`.
- **Sound:** a **countdown tick riser** (a clock-like tick that speeds up and rises in pitch over the shot, light, comic, no brass; NEEDS-GEN), alternating Lek's fast crunches and fan flaps with Yai's slow even crunch. Mix: lift into the bell.
- **Build:** hard (two motion cycles, fan, tongue face). Start from: A04, A05, A03, A02 stack counts.

### B04-SH02 — the bell

- **VO:** none (the bell gap) · no card.
- **Camera:** FRONT medium-wide. `cam: pos (+0.20, 1.30, 1.60) → (+0.20, 1.28, 1.45), yaw 0, f 1000, hy 640`, small push. [MC head top y ≈ 471, visible to the table front at y ≈ 1005 (lead ≈ 534), x ≈ 886; Yai x ≈ 700; Lek x ≈ 220; `estimated`.]
- **Staging:** the MC (now at (+1.10, 0, −1.15) beside Yai) holds the mic at his mouth with his LEFT hand and lifts Yai's LEFT wrist high with his RIGHT hand; Yai sits calm, arm raised, still chewing, saucer back on the table. Lek frozen mid-bite with half a slice sticking out of his mouth, one slice left on his tray, eyes wide (`shock`).
- **Action:** `MC lifts Yai's hand: weight on both feet, RIGHT hand grips Yai's left wrist at 1.6 m, LEFT hand holds the mic at the mouth at 1.55 m, looks at the crowd` · `Yai lets her arm be lifted: weight on the stool, LEFT arm raised straight with the wrist in the MC's hand, RIGHT hand in her lap, looks ahead`.
- **Sound:** music stops on the first frame; a bright **hand bell** through the PA horn, clean ring with a short ring-out filling the gap (NEEDS-GEN; `mechanical_toy-alarm-beeps_01` is a toy alarm, not used); a warm crowd **cheer** under it (wordless, outdoor; NEEDS-GEN). Mix: hit.
- **Build:** hard (MC arm contact on Yai's wrist). Start from: `man-spiky + new: fair-mc`, `P07`-like raise (`src/painted/kit/poses.ts`), `shock`.

### B04-SH03 — "ยายก็แสบลูก… แค่ยายไม่พัด" (her tongue)

- **VO (YAI, tongue out, calm smile):** "ยายก็แสบลูก… แค่ยายไม่พัด" (L12) · card K20.
- **Camera:** FRONT close. `cam: pos (+0.45, 1.13, 0.70) → (+0.47, 1.13, 0.60), yaw 0, f 1400, hy 560`. [Yai d ≈ 1.75, x ≈ 660, head top y ≈ 474; `estimated`.]
- **Staging:** Yai turns her head to her right (screen left, toward Lek, off frame) and sticks out her tongue (`new: tongue-out`, calm variant): as pink as his, no watering eyes; then pulls it in and says the line with a small closed smile (`happy`, small), hands in her lap. No salt in frame.
- **Action:** `Yai shows her tongue: weight on the stool, both hands in the lap at 0.6 m, head turned 30° to her right, looks at Lek`.
- **Sound:** no music; crowd murmur only; L12 dry. Mix: hold.
- **Build:** hard (tongue-out calm face, head turn). Start from: A03 calm variant, `turn-head-right` (`src/painted/kit/motions.ts`), `happy`.

### B05-SH01 — "รางวัลปลอบใจ… สับปะรดกระป๋อง!" (the crate lands)

- **VO (MC, PA, consoling):** "รางวัลปลอบใจ… สับปะรดกระป๋อง!" (L13) · card K21.
- **Camera:** FRONT. `cam: pos (−0.45, 1.25, 0.55) → (−0.48, 1.24, 0.45), yaw 0, f 1250, hy 600`. [Lek d ≈ 1.6, head top y ≈ 561, table back edge ≈ 1081 (lead ≈ 520); the crate top at y ≈ 925 after landing; `estimated`.]
- **Staging:** Lek sulking, half a slice still in his mouth, tongue tip out. The MC (at (−1.30, 0, −0.95), off frame left) leans in: his pink sleeves and mitten hands enter from screen left carrying the crate and set it down on the table at (−0.80, 0.75, −0.55) in front of Lek on "สับปะรดกระป๋อง!"; the cans (yellow ring labels, no text) wobble once. Lek looks down at the crate, then at the camera, `sad`.
- **Action:** `MC sets the crate down: weight on both feet leaning toward Lek, both hands grip the crate sides at 0.9 m lowering to 0.75 m, elbows bent, looks at the crate`.
- **Sound:** a sad **toy horn wah-wah** as the crate lands (candidate `stinger_wahwah-fail_01`, a comic wah-wah sting, if it reads toy-like and short; else NEEDS-GEN); a **cardboard thump** with cans shifting inside on the plastic-covered table (NEEDS-GEN; `foley_hand-pat-carton_01` is a palm pat, too light). Mix: hit on the thump.
- **Build:** hard (MC arms carry and set the crate). Start from: `P26 carry_box` arms (`src/painted/kit/poses.ts`), A07, `sad`.

### B05-SH02 — canned does not sting (INSERT-CAN, ภาพจำลอง)

- **VO (NARR):** "สับปะรดกระป๋องแทบไม่แสบลิ้น… เพราะความร้อนทำลายน้ำย่อยไปแล้ว" (L14) · cards K22, K23.
- **Camera:** fixed plane, slow push 5 %.
- **Staging (screen px; layer order: cream ground → flame → can cutaway → syrup and slices → scissors → steam → label chrome):** a can in cutaway at centre (540, 720), 420 × 560 px, its yellow ring label (no text) on the outer half, the inside showing a stack of pineapple rings in syrup; a stylised blue gas flame under it (y 1000–1040). The same three tiny pineapple-shaped scissors from B02-SH03 float in the syrup, snipping the air idly. On "ความร้อน" the can glows warm (orange glow lines, three steam curls); the scissors' blades soften, droop and fold shut, and they sink still to the bottom (posture only, no faces). On "ไปแล้ว" the flame goes out and the can sits cool with the scissors closed. Label **ภาพจำลอง** at (920, 300).
- **Sound:** a soft gas-burner **whoomph** on and a low warm simmer bubble under "ความร้อน" (small, cosy, kitchen; NEEDS-GEN); three tiny limp **"plink" droops** as the scissors fold (NEEDS-GEN); a short bright **ting** right after "ไปแล้ว" for the จริงดิ (NEEDS-GEN, same family as B02-SH01's ding, higher). Mix: drop, then hit on the ting.
- **Build:** easy (fixed-plane diagram). Start from: A08 INSERT-CAN in `src/painted/edu44/` (new).

### B05-SH03 — "ทำไมไม่เอาอันนี้มาแข่ง!"

- **VO (LEK, hugging the crate, wailing):** "ทำไมไม่เอาอันนี้มาแข่ง!" (L15) · card K24.
- **Camera:** FRONT close. `cam: pos (−0.62, 1.15, 0.50) → (−0.62, 1.15, 0.40), yaw 0, f 1250, hy 560`. [Lek head top y ≈ 439, the crate top ≈ 589 under his chin, table back edge ≈ 960 (lead ≈ 521); `estimated`.]
- **Staging:** Lek lifts the crate off the table to his chest and hugs it, chin on the cans, wailing at the sky (`crying` mouth open, comic, two small tear drops; outrage, not pain).
- **Action:** `Lek hugs the crate: weight on the stool, both forearms wrapped round the crate at the chest at 1.0 m, elbows back (CP-P10), chin on the crate rim, looks up`.
- **Sound:** a **cardboard thump** as the crate hits his chest with cans clinking (NEEDS-GEN, same family as B05-SH01); crowd chuckle under (candidate `crowd_villagers-laugh-warm_01`, several adults laughing warmly, wordless, if it sits outdoors; else NEEDS-GEN). Mix: lift.
- **Build:** hard (hug-crate arms, wail face). Start from: `P26 carry_box` (`src/painted/kit/poses.ts`), `crying`, A07.

### B05-SH04 — "มอไซค์เป็นของยาย…" (ending and hold)

- **VO (NARR):** "มอไซค์เป็นของยาย… ลุงได้สับปะรดที่ไม่กินลุงกลับ หนึ่งลัง" (L16) · cards K25, K26 · hold about 2.0 s.
- **Camera:** FRONT, slow push through the hold. `cam: pos (−0.35, 1.18, 0.85) → (−0.38, 1.18, 0.70), yaw 0, f 1300, hy 600`. [Lek standing d ≈ 1.9, head top y ≈ 285, table back edge ≈ 949 (lead ≈ 664), x ≈ 400; the scooter path at d ≈ 3.7, about 350 px per metre, its wheels visible over the table; `estimated`.]
- **Staging:** Lek has stood up behind the table hugging the crate, tongue out (`new: tongue-out`), sulky, one tired fan of the tongue on "ไม่กินลุงกลับ". Behind him Yai rides the prize scooter (`new: ride-scooter`, profile facing +x, both hands on the handlebar, feet on the floorboard, a pineapple crown in the front basket, the red bow still on the seat behind her) along z −2.85 from x −1.6 toward +x at about 0.45 m/s: in frame at the start of the line, passing behind Lek during "มอไซค์เป็นของยาย…", across the centre on "หนึ่งลัง", bumping gently off the end of the riser at x +1.6, and leaving frame right near the end of the hold. She does not look back; a tiny contented nod.
- **Action:** `Lek stands hugging the crate: weight on both feet, both forearms round the crate at the chest at 1.2 m, elbows back, looks at the camera` · `Yai rides: weight on the scooter seat at 0.93 m, both hands on the handlebar grips at 1.17 m, feet on the floorboard, looks ahead (+x)`.
- **Sound:** half a beat of silence (crowd only) before L16; the scooter starts with a small **putt-putt** and pulls away slowly, panning left to right (a small 110 cc four-stroke at low revs, cheerful, 6–7 s fading off right; NEEDS-GEN: `vehicle_motorbike-pass-doppler_01` is a fast doppler pass, wrong speed). **Ending (UT15): the brass button**: after L16, two bars of the episode's luk thung loop at half volume, ending on a two-note staccato button (tuba low, trumpet high, with one ching), then only the scooter fading and crowd murmur to the last frame (NEEDS-GEN, Ton cuts it from the episode loop). Mix: drop for L16, release on the button.
- **Build:** hard (scooter, ride pose, standing hug, tongue face). Start from: A06 `new: prize-scooter` + `new: ride-scooter`, `P26 carry_box` standing, A03, A07.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Film (film-apply) | `review-rows.json` from this board (W2.2), Thai rows, report "review page: pending" | done: ROWS-R1 (storyboard), ROWS-R2 (+ v4 look frames, BOARD-R1.1) |
| Boss | A01–A09 ([brief: new assets for Boss](film-brief.md#new-assets-for-boss)); A01, A02 and A03 first (look frames LF-HOOK, LF-TENT, LF-FACE depend on them) | missing |
| Film | Look frames LF-HOOK, LF-TENT, LF-FACE, LF-INSERT and CK-TONGUE, CK-SCOOTER added to the rows (W3.1), with the anatomy check on every posed figure | not started |
| Editor | Voice lock and measure file (W4); MC voice with PA treatment, Lek and Yai acted voices | not started |
| Ton | Cue sheet from the Sound lines (W5.2s); the luk thung loop and its half-tempo and button variants | not started |
| Film (timed pass) | `shot-projection.py` on every world shot; the B04-SH01 and B05-SH04 lead numbers; the B05-SH04 ride path timed to L16 | open |

Element captures: none (no asset exists yet). Editor scene sample proposal: B01-SH01 frame 0 and the cut frame, B02-SH04 on "กินลุงกลับ", B05-SH04 last frame.

## Change log

- 2026-11-23 `EDU-EP44-BOARD-R1` — first untimed storyboard, 21 shots, from SCRIPT-R1.3, FACTCHECK-R1/R1.2 and BRIEF-R1.
- 2026-11-23 `EDU-EP44-BOARD-R1.1` — look-frame review of Boss v4 (build-notes faults 1–6), Film. **D44-LF1 (fault 1) accept:** Lek's face stays soft behind the hero slice in B01-SH01. Reasons: the storyboard camera (eye 0.82, d 1.05) cannot hide a seated head without breaking the shot; Boss's hy ≈ 360 reframe lifts the slice to ≈ 150–725, under the chrome and with 1,200 px of empty mint table below, which loses the frame-0 hero; a lean-back does not clear a seated head (estimated) and needs a new pose for one second. The face waiting behind the slice adds a person to frame 0 without showing the tease, and the cut to B01-SH02 (low slice → eye-level face biting, ≤ frame 45) is still a clear picture change. Conditions at W5: gaze down on the slice, mouth closed, value step kept. **Fault 2** (stacks Ø ≈ 316 px fill the top third): known, W5: stacks a value step down and softer than the hero, no geometry change. **Fault 3** (MC mic hand AN07; third child off frame): mic at the mouth is a W5 plate fix for B01-SH03 (action line unchanged); two children in frame accepted, the third (x −0.8) stays off frame at this camera. **Fault 4** (LF-FACE: Yai's dip off frame, Lek's fan hand on his cheek): W5 and motion pass A04/A05; Film moves the B02-SH05 camera in the timed sheet so the saucer is in frame. Film's blind read of LF-FACE at 540 px: Lek's RIGHT elbow is raised above the shoulder out to screen left and the hand reads as a closed mitten at the mouth (reads as covering the mouth, not fanning); the A04 fan key is elbow down by the ribs, open palm 0.08–0.12 m in front of the mouth, clear of the cheek. **Fault 5** (A06 rear cowl boxy, leg shield thin): shown to the user as is with the note; design pass after the look verdict (rounder rear body, fuller leg shield, front fender). **Fault 6** (caption band bright, mean 0.80–0.91 in three frames): Editor, W5: EC01 fails, so the EC02 caption-size box at EC03 opacity (try 0.6/0.5), per-episode because EC02 is `missing` as a shared option. No Boss fix pass is needed before the user sees v4.
- 2026-11-24 — timed pass `EDU-EP44-SCENE-R1` written in [scene-sheets/](scene-sheets/index.md) (Film, W5.1); this board is not revised (shots, order and beats unchanged); timing and staging decisions T1–T9 live in the [sheet index](scene-sheets/index.md#timing-and-staging-decisions-this-pass).
