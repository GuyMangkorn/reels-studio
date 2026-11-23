# EP40 Short — Untimed storyboard and shot index

`EDU-EP40-SHORT` · storyboard **`EDU-EP40-BOARD-R1`**, rows **`EDU-EP40-ROWS-R1`** · Film · 2026-11-23. One scene `E40-C01-S01`, six beats (B01–B06 of SCRIPT-R1.1), **19 shots**. Status: untimed storyboard, `ready-for-mark` level only: camera values are hand estimates from the `ycam.ts` formula, ranges and cue onsets are VO-relative ("on the word …") and `estimated` from the script's conservative projection until the [voice lock](../../../../docs/delivery-workflow.md#voice-lock); integer frames, `shot-projection.py` runs and the full scene-sheet contract come in the timed pass (W5.1, `scene-sheets/`). Not user-approved, not rendered.

Inputs [EDU-EP40-SCRIPT-R1.1](script.md) · [EDU-EP40-FACT-R1](fact-check.md) (PASS; its constraints bind; recheck of L15–L16 pending) · [EDU-EP40-BRIEF-R1](film-brief.md) (VD40-01–VD40-15; sets SET-HOME, SET-SOFA, INSERT-NERVE in metres; camera families FRONT / WIDE / SIDE).

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP40-BRIEF-R1`, `ready-for-mark` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP40-ROWS-R1`: 19 shots, untimed, Thai VO in script order; questions Q1–Q3. Review page: pending |
| Looks | Not painted. Planned (W3): LF-FRONT (B01-SH01), LF-WIDE (B01-SH04), LF-SOFA (B02-SH02), LF-NERVE (B04-SH01); element sheets CK-PHAPPHIAP, CK-RISE, CK-KNEEWALK ([brief](film-brief.md#look-check-and-look-frames)) |
| Timed sheets | Not started (W5.1 after the voice lock) |

## Shot IDs

New in R1. Full form `E40-C01-S01-B0n-SHnn`. IDs are identity, not order; a retired ID is never reused. Ranges are `estimated` elapsed seconds from the script's conservative projection (63.67 s). Cut plan if the voice lock trims: [brief](film-brief.md#handoff-to-the-scene-sheet-pass).

| Shot | Beat | Line(s) | Est. range s | Set / camera | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L01 "ขาชา…" | 0.00–1.33 | HOME FRONT | CL01, CL05 | hard |
| B01-SH02 | B01 | L01 "ไม่ใช่ตอนนี้ ไม่ใช่ตอนนี้" | 1.33–3.00 | HOME FRONT low | CL01 | hard |
| B01-SH03 | B01 | L02 "ย้อนไป" | 3.00–4.20 | HOME FRONT | — | hard (reverse play) |
| B01-SH04 | B01 | L02 "สี่สิบนาทีก่อน…" | 4.20–5.60 | HOME WIDE | — | easy |
| B02-SH01 | B02 | L03 | 5.60–9.74 | HOME FRONT ¾ | CL02 | hard (new pose) |
| B02-SH02 | B02 | L04 | 9.74–10.96 | SOFA | CL02 | easy |
| B02-SH03 | B02 | L05 | 10.96–14.22 | HOME FRONT | CL03, CL04 #1 | easy |
| B03-SH01 | B03 | L06, L07 | 14.22–20.90 | HOME FRONT | F012 lead (L07); CL04 #2 | hard (hands) |
| B03-SH02 | B03 | L08 | 20.90–23.92 | HOME FRONT close | F005 (James's joke only) | hard (hands) |
| B04-SH01 | B04 | L09 | 23.92–30.24 | INSERT-NERVE A | F001, F002 | easy |
| B04-SH02 | B04 | L10 | 30.24–33.26 | HOME FRONT | CL04 #3 | easy |
| B04-SH03 | B04 | L11 | 33.26–34.02 | HOME FRONT close | — | easy |
| B05-SH01 | B05 | replay, L12 | 34.02–37.94 | HOME FRONT (= B01-SH01) | CL01 payoff | hard |
| B05-SH02 | B05 | L13 | 37.94–40.39 | HOME FRONT low | — | easy |
| B05-SH03 | B05 | L14 first part | 40.39–45.00 | INSERT-NERVE B | F006 | easy |
| B05-SH04 | B05 | L14 second part | 45.00–49.78 | HOME SIDE close | F006 | hard (foot) |
| B06-SH01 | B06 | L15 | 49.78–54.74 | HOME FRONT boom | F007, F009 | easy |
| B06-SH02 | B06 | L16 | 54.74–59.02 | HOME SIDE travelling | CL04 payoff | hard (knee-walk) |
| B06-SH03 | B06 | L17–L19, hold | 59.02–63.67 | HOME SIDE two-shot | CL03, CL04, CL05 payoffs | hard (knee-walk end, faces) |

## Cast and continuity

- **Cast** by the [brief's casting lines](film-brief.md#cast-casting-lines-kit-catalog-checked-after-the-design): JAMES `man-crop + new: merit-white-shirt`; FATHER `man-elder + new: merit-white-shirt (long sleeves)`; MOTHER `woman-elder + new: thai-blouse-pha-sin`; MONKS `man-elder + monk`, `man-shaved + monk`, `man-buzz + monk` (B01-SH04 only); sofa JAMES `man-crop + home-lounge`. Everyone seated uses `new: phap-phiap-sit`.
- **Seats** (SET-HOME, brief set plan): James (−0.6, 0, 0.9) legs to his left; father (+0.4, 0, 0.9) legs to his right; mother (+1.35, 0, 0.8) legs to her right; all facing −z. Feet always point back (+z) with soles up or back (VD40-04).
- **The tray** (VD40-11): on the mat in front of James at (−0.6, 0, 0.35) from B01-SH03 end to B04-SH03; in both of his hands, level, through the B05-SH01 rise and fall; set flat on the mat at (−1.0, 0, 0.45) at the end of B05-SH01; on the mat through B05-SH04 and B06-SH01; lifted level in both hands at the end of B06-SH01 and held level to the last frame. The father's and the mother's trays stay on the mat throughout.
- **The clock** (VD40-10): 8:40 in B01-SH01–SH02, spinning back in B01-SH03, 8:00 in B02, 8:20 in B03-SH01, 8:40 from B03-SH02 to B05, 8:40 → 8:43 in B06-SH01.
- **Chant** (VD40-14): from B01-SH04 to its cadence during L09 (B04-SH01); never in B01-SH01–SH03 or B04-SH02 onward.
- **Light continuity.** Sun stripes from +x on the family row; 8:00 stripes 0.3 m lower on the bodies than at 8:40 (B01-SH03 slides them).
- **Chrome.** `@TamMaiLa` top-left with **เรื่องสมมุติ** under it from frame 0 to the last frame. Captions EP26 size, band about y 1090–1344; every face, the tray, the buckling knee, the clock and the insert's nerve line above y 1060. Nothing in the picture repeats a caption.
- **Never on screen** (FACT-R1, VD40-04). A monk after B01-SH04; any monk reacting; a sole or a pointing foot toward −z or the altar; the fall filmed from WIDE; a tilted or spilling tray; steam; anyone touching a monk or the mother handing anything to a monk; a vein, artery or blood in the insert; any text telling the viewer to walk on a numb leg; a minute card.

## Shot staging

Camera notation (painted 3D camera, kit `YCam`): `cam: pos (x, y, z) → (x, y, z), yaw a → b, f F, hy h[, pitch p]` in SET-HOME metres ([set plans](film-brief.md#set-plans-metres-estimates-for-the-look-frames-bosss-measured-frames-win)); `pos` y is the eye height; yaw 0 looks −z (monks), 180 looks +z (family, back wall), −90 looks −x. Pixel values are hand estimates on 1080 × 1920. Views held with `squareToCam`, view cues on. Sound cues are designs for Ton; a library ID is only a candidate. All fizz, clack, thump and pin sounds are **dramatised**.

### B01-SH01 — frame 0: half up, tray level, leg folding (hook)

- **VO (JAMES, whisper, panicked):** "ขาชา…" · card K01 "ขาชา…" from frame 0.
- **Camera (ER15 points 3–4, VD40-02):** FRONT. `cam: pos (−0.60, 0.80, −1.35) → (−0.60, 0.76, −1.00), yaw 180, f 1150, hy 690`. The push starts at frame 0 on an ease-in-out whose first 4 frames move under 3 px (frame 0 reads clean), reaches its end by frame 36, then a 1 % drift. **The cut to B01-SH02 falls on the onset of "ไม่ใช่"** (`estimated` 1.1–1.4 s) **and no later than frame 45** (1.50 s); if the locked read puts "ไม่ใช่" later, the cut still lands at frame 45 inside the pause after "ขาชา…". [Start: head top y ≈ 380, tray centre y ≈ 597 and about 280 px wide, knee y ≈ 873, floor y ≈ 1118, lead ≈ 740 px; end: head ≈ 294, tray ≈ 345 px wide at y ≈ 544, knee ≈ 883, lead ≈ 880 px; `estimated`.]
- **Staging, frame 0 (key HK0 of `new: dead-leg-rise`):** James half up: hips (−0.60, 0.62, 0.80); right foot planted at (−0.45, 0, 0.55), sole flat; left knee at (−0.85, 0.42, 0.75), **already buckled 20° outward** (toward −x, screen right), left foot behind at (−0.75, 0, 1.15), sole back. Brass tray level in both hands (five fingers on the rim) at (−0.60, 0.95, 0.50), centre of frame. Face `scared` with the `whisper` mouth, eyes down on the knee, brows up. **One hard warm sun stripe** crosses the tray, his white chest and the buckling knee: the brightest, largest area of the frame; the back wall a step darker with the clock (8:40) upper right at about (805, 385). The father's white sleeve may show as a sliver at the left edge; no monk, no altar (behind the camera). Frames 0–36: the knee buckles 20° → 35°, the hips drop 0.04 m, the tray holds its height and level (arms compensate).
- **Sound:** no music, no chant (minute forty, the chanting is over). Frame 0: a fine carbonated tingle fizz, loud and very close (as if 10 cm from the leg), dry, 1.3 s sustained with tiny crackle bursts; the whisper dry on top. Faint room tone, one wall-clock tick (candidate `tension_clock-pulse_01`, a soft kitchen-clock tick; NEEDS-GEN if it sounds like a kitchen timer). Fizz NEEDS-GEN. Mix: hold (intimate, quiet, the fizz the loudest thing after the voice).
- **Build:** hard (new motion key, five-finger hands on the tray, sun stripe). Start from: SET-HOME (A01), `man-crop + new: merit-white-shirt` (A07), `new: dead-leg-rise` HK0 (A03), `new: tray-samrap` (A05), `src/painted/kit/hand3d.tsx`, `new: wall-clock` (A09).

### B01-SH02 — the knee folds like a deck chair, freeze

- **VO (JAMES, whisper, begging):** "ไม่ใช่ตอนนี้ ไม่ใช่ตอนนี้" · card K02.
- **Camera:** FRONT low insert. `cam: pos (−0.95, 0.30, −0.15) → (−0.93, 0.28, −0.05), yaw 180, pitch +12, f 950, hy 1000` aimed at the knee; d ≈ 0.9 m. Knee centre at about y 800–950, the tray's underside and James's face above it (face y ≈ 300–450). Freeze at the end (picture stage, VD40-06).
- **Staging:** continuous with SH01's last frame (cut on action). On "ตอนนี้" (first) the left knee folds 35° → 75° like a folding chair (over about 0.6 s, ease-in, a little overshoot), the body drops 0.10 m, the tray stays level; left foot slides back (+z), sole back. His face: pleading at his knee, `whisper`. On the last syllable of L01 plus about 0.1 s: **freeze** for 4 frames with 15 % desaturation, before he lands.
- **Sound:** fizz continues, then **the deck-chair clack** on the fold: a wooden folding-chair hinge snapping shut, one dry wooden knock with a short hinge creak before it, 0.35 s, close, dry (NEEDS-GEN); the freeze cuts all sound except a 4-frame room-tone tail. Mix: hit on the clack, then drop.
- **Build:** hard (motion fold, five-finger hands in a close shot). Start from: A03 fold keys, `hand3d.tsx`, A05.

### B01-SH03 — rewind forty minutes

- **VO (NARR):** "ย้อนไป…" (first half of L02) · card K03 "ย้อนไปสี่สิบนาทีก่อน…" starts here and runs into B01-SH04.
- **Camera:** FRONT pull-back. `cam: pos (−0.93, 0.28, −0.05), pitch +12, f 950, hy 1000 → pos (−0.15, 0.80, −1.35), pitch 0, f 1150, hy 720, yaw 180` (ease-in-out). End frame: James and the father seated, James screen-right at about x 770 (lead ≈ 485 px), father screen-left at about x 260, clock at about (926, 414).
- **Staging (VD40-06):** the B01-SH01/SH02 motion plays **backward at about 3×** from the freeze: the knee unfolds, he sinks back down into `new: phap-phiap-sit`, the tray slides back to the mat at (−0.6, 0, 0.35). The clock's hands spin back 8:40 → 8:00. The sun stripes slide 0.3 m lower and a touch cooler. Ends on James sitting proud, `happy`, the father beside him still as a post.
- **Sound:** a short soft reverse swell under the pull-back, 0.8 s, rising and stopping on the end frame (candidate `reveal_reverse-swell-airy_01`), with a faint tape-free reversed fizz inside it; the clock's spin as a light ratcheting tick run (NEEDS-GEN). Mix: lift, then release into the chant.
- **Build:** hard (reverse playback of A03 and the sit transition). Start from: A03 evaluated at `t' = tEnd − 3·t`, A02, A09.

### B01-SH04 — the room forty minutes earlier (the one wide)

- **VO (NARR):** "สี่สิบนาทีก่อน…" (second half of L02) · K03 continues.
- **Camera (VD40-07):** WIDE. `cam: pos (0.35, 1.35, 2.60) → (0.35, 1.33, 2.30), yaw 0, f 850, hy 760` (slow push). Monks seated at y ≈ 800–935 (about 140 px tall, distant, symmetrical); the altar at the left edge; the family's heads at about y 960, backs and trays filling the lower third. [`estimated`; the timed pass checks that the family's heads do not cover the monks.]
- **Staging:** three monks in `new: phap-phiap-sit`, hands in a wai, the white thread running from the Buddha image along the wall and through their hands, eyes lowered, a slow breath only. Family backs in a row, James at the left in the foreground (his folded feet toward the camera, soles up), father, mother; three trays on the mat in front of them. Soft even light on the monks; slat stripes only on the family.
- **Sound:** **the chant enters** at the cut: a generated low male unison murmur, wordless, steady pitch, slow breathing phrases, soft room reverb, as if from 5 m (NEEDS-GEN; no real recording, no intelligible Pali). Room tone, sparrows outside. Mix: release (calm).
- **Build:** easy (static seated figures painted once and reused; a set). Start from: A01, A02 (wai variant), `src/painted/kit/wardrobe.ts` `monk`; DF-20261123-EDU38-section-paint-cost (static reuse).

### B02-SH01 — "I can sit พับเพียบ, I practised all week"

- **VO (JAMES, confident, broad smile):** "ผมนั่งพับเพียบได้ครับคุณแม่ ซ้อมมาทั้งอาทิตย์" · K04, K05.
- **Camera:** FRONT three-quarter, staged in depth (a flat three-shot would put James under the 480 px lead). `cam: pos (−1.40, 0.85, −1.20) → (−1.30, 0.85, −1.05), yaw 145 → 148, f 1150, hy 760`. James nearest at about x 825 (lead ≈ 500 px), father mid at x ≈ 420, mother farthest at x ≈ 140. [`estimated`.]
- **Staging:** James sits proud in พับเพียบ, then leans forward and toward +x to speak past the father to the mother, `happy` (talk); his hands stay on his thighs; legs stay folded to his left, feet back. The father stares ahead, `neutral`, does not blink (CL04 implied). The mother turns her head to James, `happy`, a small nod on "คุณแม่". Three trays on the mat.
- **Sound:** chant bed steady (ducked under VO). Room tone. Mix: hold.
- **Build:** hard (first full use of the new พับเพียบ pose in ¾ on three figures). Start from: A02, A07, `woman-elder + new: thai-blouse-pha-sin`, A05 ×3.

### B02-SH02 — on the sofa

- **VO (NARR):** "บนโซฟา" · K06.
- **Camera (VD40-08):** SET-SOFA. `cam: pos (0.0, 0.90, 1.60) → (0.0, 0.88, 1.35), yaw 0, f 1100, hy 820`. James on the sofa, head top y ≈ 590, seat y ≈ 1110, lead ≈ 520 px. [`estimated`.]
- **Staging:** James in lounge clothes folded into a พับเพียบ on a deep soft cushion that sinks under him, a smug nod; the phone on the sofa arm shows the kit ring timer completing a full circle (no digits); snack bag at his side. Cool TV glow from the front, a warm lamp.
- **Sound:** one beat of room tone at the cut before "บนโซฟา" (the chant is out: another place). A soft cushion squish as he settles (0.4 s, foam and fabric, close; NEEDS-GEN), a faint wordless TV murmur and an air-conditioner hum (NEEDS-GEN). Mix: drop (deadpan).
- **Build:** easy (small set, kit figure in the new pose). Start from: A08, A02, `home-lounge`, `src/painted/kit/timer-ring.ts`.

### B02-SH03 — today is his son-in-law exam (the examiner)

- **VO (NARR):** "วันนี้คือวันสอบลูกเขยของเจมส์" · K07.
- **Camera:** FRONT close on the father, slow push. `cam: pos (0.05, 0.80, −0.40) → (0.12, 0.80, −0.20), yaw 192 → 188, f 1050, hy 760`. Father's head and chest centre-left (head y ≈ 520–720), James's profile at the screen-right edge glancing at him; clock (8:00) upper right. [`estimated`.]
- **Staging:** the father in พับเพียบ, hands flat on his thighs, eyes front, `neutral`, perfectly still (CL04 plant 1: he never shifts). James sneaks two quick glances at him (`worried`), then straightens.
- **Sound:** chant bed; on "สอบ" nothing extra (no stinger). Mix: hold.
- **Build:** easy (kit figures, pose A02). Start from: A01, A02, `man-elder + new: merit-white-shirt`.

### B03-SH01 — minute twenty: ants in the leg, the father unmoved

- **VO:** JAMES (whisper, puzzled) "ทำไมมีมดเดินแถวในขาผม" · K08 · then NARR "มดไม่มีหรอก เส้นประสาทเริ่มโวยวายแล้ว" · K09, K10.
- **Camera:** FRONT, close to two-shot pull-back. `cam: pos (−0.75, 0.55, 0.10) → (−0.20, 0.80, −1.30), yaw 200 → 180, f 1000 → 1150, hy 900 → 720` (hold close through L06, pull back on "มดไม่มีหรอก"). Start: James's folded shin and his right hand on it fill the lower-middle (y 700–1000), his face at the top; end: the two-shot of B01-SH03's end. Clock 8:20 in the background (the time jump is the cut).
- **Staging:** tingle shown before L07 (script order): James's five-finger right hand rubs his folded left shin in short strokes toward the foot, his face twitches (`worried`, mouth `whisper`). On the pull-back he shifts his weight, wiggles his shoulders, rearranges his hands; the father beside him does not move at all (CL04 plant 2). Feet stay back.
- **Sound:** chant steady. A faint fizz rises under L06 (like a few soda bubbles, close, thin; NEEDS-GEN, same family as the hook fizz but quieter) and holds under L07. Mix: lift slightly with the fizz, hold.
- **Build:** hard (five-finger hand rubbing a shin in a close shot). Start from: A10, A02, `hand3d.tsx`.

### B03-SH02 — minute forty: the foot is gone

- **VO (JAMES, whisper, alarmed):** "มดหายแล้ว… สมองผมหาเท้าไม่เจอ" · K11, K12 (K12 is a character card, James's joke; F005).
- **Camera:** FRONT close. `cam: pos (−0.80, 0.60, −0.05) → (−0.78, 0.62, 0.05), yaw 190, f 1000, hy 860` slow push. James's face upper third, his hand and folded foot lower middle (above y 1060); clock 8:40 upper right.
- **Staging:** the numb leg shown before L09: he pokes the side of his folded left foot with his index finger, no reaction; pokes harder; nothing; his face goes `shock` on "มดหายแล้ว", eyes wide, then a slow look down at the foot on "หาเท้าไม่เจอ".
- **Sound:** the fizz continues from SH01 to "มดหายแล้ว", then **cuts to nothing** (silence of the effect, not of the room): the chant carries on unchanged; the clock tick becomes audible in the gap. Each poke: a tiny soft fabric tap (NEEDS-GEN). Mix: drop on "มดหายแล้ว".
- **Build:** hard (finger poke, five-finger hand). Start from: A10, A02.

### B04-SH01 — why the leg goes dead (nerve insert A)

- **VO (NARR, fact line):** "**ขาชาเพราะเส้นประสาทโดนทับ ข่าวจากขาเลยส่งไปสมองไม่ได้**" · K13, K14.
- **Camera:** INSERT-NERVE, fixed plane, push 6 % about the pinch (450, 900), hard cut in and out.
- **Staging (VD40-09, state A):** cream ground; James's folded shin and knee outline; one yellow nerve line from the foot up past the knee to a small brain silhouette at the top. On "โดนทับ" the line under the pressure point flattens into a pinch where the shin meets the floor line. On "ข่าวจากขา" amber dots start from the foot and travel up the line, then **queue behind the pinch** like traffic, bunching; the line above the pinch stays dark and the brain stays dim on "ส่งไปสมองไม่ได้". Label **ภาพจำลองแบบง่าย** top-right. No vein, no blood.
- **Sound:** a soft paper slide on the cut in (candidate `whoosh_page-flip-paper_01`). Dots: soft muted wooden ticks that bunch closer together as they queue, like beads sliding together on a string, then stop (2 s, close, dry; NEEDS-GEN; dramatised). **The chant ends** during the second half of the line with a natural soft cadence (the last held tone fading over about 1.5 s), so the room is quiet before the mother speaks. Mix: hold, the line in the clear.
- **Build:** easy (fixed-plane diagram with animated dots). Start from: A06; precedent PL-EDU-EYE / PL-EDU-FLEA-SEE-THROUGH in `src/painted/kit/plates.ts`.

### B04-SH02 — the mother's call (the father's eyes drop)

- **VO (MOTHER, warm):** "เจมส์ ยกสำรับไปถวายพระหน่อยลูก" · K15.
- **Camera:** FRONT medium. `cam: pos (0.95, 0.85, −0.80) → (0.95, 0.85, −0.65), yaw 182, f 1150, hy 740`. Mother screen-left (x ≈ 250, lead ≈ 590 px), father screen-right (x ≈ 935); James out of frame right. [`estimated`.]
- **Staging:** the mother turns her head toward James (screen right, past the father), `happy`, and offers an open palm (from P05) toward James's tray, then a small low palm-forward gesture toward the front of the room (the monks, off frame behind the camera). On "ถวายพระ" **the father's eyes flick down to his own folded leg for 8 frames**, then back to the front (CL04 plant 3); his body does not move.
- **Sound:** quiet room after the chant: room tone, fan whir, sparrows. **The dread note**: one low soft pluck (upright bass or low khim, 1.2 s ring) on "ถวายพระ", gone before L11 (NEEDS-GEN). Mix: hold, then a small hit on the pluck.
- **Build:** easy (kit figures, a gesture from P05, an eye flick). Start from: A02, `src/painted/kit/poses.ts` P05, A07.

### B04-SH03 — "Yes!" before checking with the leg

- **VO (JAMES, too quick, a slight shake):** "ได้ครับ!" · K16.
- **Camera:** FRONT close. `cam: pos (−0.55, 0.85, −0.25) → (−0.55, 0.84, −0.15), yaw 180, f 1000, hy 760`. James's face and chest; clock 8:40 behind at about x 870.
- **Staging:** James snaps upright, `happy`, says it bright and fast; 10 frames later his eyes drop to his left leg, `worried`, a visible gulp.
- **Sound:** "ได้ครับ!" lands dry; a tiny throat gulp after it (0.2 s, close; NEEDS-GEN unless the acted take includes it). Mix: hit, drop.
- **Build:** easy (face change on a kit figure). Start from: A02, `src/painted/kit/expressions.ts`.

### B05-SH01 — the replay: the leg folds, the tray stays level

- **VO:** (replay, no speech) then NARR "ขาพับ… แต่สำรับยังตรงเป๊ะ" · no card in the replay, then K17.
- **Camera:** starts **identical to B01-SH01** (callback): `cam: pos (−0.60, 0.80, −1.35) → (−0.60, 0.76, −1.00)` [push as B01-SH01] `→ (−0.95, 0.55, −1.05)` [follow down and right], `yaw 180 → 186, f 1150, hy 690 → 720`. The fall travels across the screen to the right (−x), never toward the camera (VD40-03).
- **Staging:** HK0 as frame 0, then the full `new: dead-leg-rise`: the knee folds on "ขาพับ" (the clack completes), he goes down **sideways to his left (−x), along the row, parallel to the monks' wall**, onto his left hip at (−1.15, 0, 0.80); legs end folded back toward +z, soles back. **The tray stays level** through the whole fall, arms rising as the body drops, and holds level at about (−1.0, 0.70, 0.50) on "ตรงเป๊ะ" for a 10-frame beat. Then he sets the tray flat on the mat at (−1.0, 0, 0.45) and props himself on his left hand. No spill, no head contact, nothing moves toward the altar.
- **Sound:** no chant. The fizz returns (callback, 0.8 s), then the clack completes on the fold, then a soft cloth-and-body thump on the reed mat as he lands (0.3 s, padded, no impact crack; NEEDS-GEN); optional tiny glass "ting" on "ตรงเป๊ะ" (0.3 s, light, a water glass on brass; NEEDS-GEN); a light brass tap as the tray touches the mat. Mix: build → hit on the landing → small sparkle on the ting.
- **Build:** hard (the full fall motion with a level tray). Start from: A03 (full), A05, the B01-SH01 camera and plate code.

### B05-SH02 — "who is sticking needles in my leg?"

- **VO (JAMES, moaning):** "โอ๊ย… ใครเอาเข็มมาทิ่มขาผม" · K18.
- **Camera:** FRONT low close. `cam: pos (−1.10, 0.45, −0.20) → (−1.05, 0.45, −0.10), yaw 180, f 1000, hy 820`. James on his hip, face and torso centre, his folded leg toward screen-left, the tray on the mat at the edge.
- **Staging:** `ouch` face; he looks left, right, then suspiciously at his own leg, as if hunting the culprit; his right hand hovers over the shin without touching. Feet back.
- **Sound:** **pins**: a sparkle of many tiny bright crackles, peaking on "เข็ม" (1.5 s, close, thin, like static on a wool sweater; NEEDS-GEN; dramatised). Room tone. Mix: lift to the peak on L13.
- **Build:** easy (kit face and a hand hover on the landing pose). Start from: `new: hip-sit-after-fall` (A03 end state), `src/painted/kit/expressions.ts` `ouch`.

### B05-SH03 — nothing is pricking you (nerve insert B)

- **VO (NARR, fact line, first part of L14):** "**ไม่มีอะไรไปทิ่ม เป็นเส้นประสาทกำลังกลับมาทำงาน**" · K19, K20.
- **Camera:** INSERT-NERVE, fixed plane, the same framing as B04-SH01, push 6 % about the knee.
- **Staging (VD40-09, state B):** on "ไม่มีอะไรไปทิ่ม" the outline shows no needle anywhere (an empty frame around the shin); on "กลับมาทำงาน" the pinch opens, the queued dots surge up the line as random flickering sparks, some hopping off the line and fading, the brain silhouette flashing irregularly. Label **ภาพจำลองแบบง่าย**. No vein, no blood.
- **Sound:** the pins sparkle thins under the VO so the words stay clear; sparks as sparse bright crackles synced to the larger flashes (NEEDS-GEN). Mix: release under the fact line.
- **Build:** easy (state B of A06).

### B05-SH04 — the foot has its own ideas

- **VO (NARR, second part of L14):** "**ส่งสัญญาณมั่ว ๆ เองก่อนเป็นปกติ**" · K21.
- **Camera:** SIDE close from the window wall. `cam: pos (0.30, 0.35, 1.15) → (0.22, 0.35, 1.15), yaw −90, f 950, hy 900`. James's folded left foot in the foreground (toes pointing screen-left, +z, sole up), his face beyond it, staring at it. Monks and altar far outside the frame to screen-right (check at the timed pass).
- **Staging:** the foot twitches on its own three times at irregular intervals (toes curl, the ankle flicks), James stares at it as if it belongs to someone else (`suspicious` → `shock`), then pats it once gently.
- **Sound:** a tiny fabric flick on each twitch, the pins down to a faint fizz tail that ends with the line. Mix: small hits on the twitches, then release.
- **Build:** hard (foot and toe motion in a close shot, a pat). Start from: A10, A03 end state.

### B06-SH01 — a few minutes heal it, but the tray can't wait

- **VO (NARR, fact then turn):** "**ส่วนใหญ่ไม่กี่นาทีก็หาย**… แต่สำรับรอไม่ได้" · K22, K23.
- **Camera:** FRONT boom down. `cam: pos (−1.20, 1.60, 0.30), pitch +8 → pos (−1.05, 0.55, −0.25), pitch 0, yaw 180, f 1300, hy 760`. Start: the clock framed upper-centre (about 175 px across); end: James on the mat with the tray beside him, his face above y 900.
- **Staging:** on "ไม่กี่นาที" the clock's minute hand clicks on, 8:40 → 8:43 (three clicks); on "แต่สำรับรอไม่ได้" the camera arrives on James: he looks from his leg to the tray, then toward the front of the room (past the lens, toward the monks off frame), sets his jaw, rises onto both knees and lifts the tray level in both hands by the end of the shot.
- **Sound:** the clock tick in the quiet room, a soft spring swish under each minute click (NEEDS-GEN, or the candidate tick plus a small swish). On "รอไม่ได้" a cloth rustle as he kneels up and a light brass lift. Mix: hold, then lift.
- **Build:** easy (clock prop, kneel-up from kit motions). Start from: A09, `kneel` / `stand-from-kneel` in `src/painted/kit/motions.ts` (kneel-up portion), A05.

### B06-SH02 — he knee-walks; the father knee-walks after him

- **VO (NARR):** "เจมส์เลยเดินเข่า แล้วพ่อแฟนก็เดินเข่าตามมา" · K24, K25.
- **Camera:** SIDE travelling from the window wall (sun behind the camera, stripes across both men). `cam: pos (1.40, 0.85, 0.50) → (1.40, 0.85, −0.60), yaw −90, f 1150, hy 780` (truck toward −z with James). James on lane x −1.15 (d ≈ 2.55 m, kneeling 1.28 m → lead ≈ 580 px), the father nearer (d ≈ 1.85, ≈ 800 px). Progress is screen-right (−z, toward the monks, out of frame right; monk M1 about 55° and the altar about 38° off-axis against a 25° half-angle, `estimated`).
- **Staging (VD40-12):** on "เจมส์เลยเดินเข่า" James knee-walks upright, `new: knee-walk-tray`: both hands on the tray, tray level at chest, steps about 0.16 m, shins trailing back (screen-left), **no hands on the floor**; his face set and careful. On "พ่อแฟน" the father enters from screen-left on lane x −0.45 (nearer the camera, larger), `new: knee-walk`, hands resting on his thighs, `neutral`, and by the end of the line is level with James, half a body behind him (+0.35 z). Both feet and shins point back (+z).
- **Sound:** room tone. Soft fabric knees on the reed mat, a dry shuffle per step (NEEDS-GEN): James's pair first, the father's pair joining a beat later on "พ่อแฟน", slightly heavier. Mix: hold, light.
- **Build:** hard (two new knee-walk cycles, one with a level tray). Start from: A04, P34 `kneel_hands_thighs` (`src/painted/kit/poses-more.ts`), P26 arms (`src/painted/kit/poses.ts`), A05.

### B06-SH03 — "ผ่าน" (the examiner too)

- **VO:** FATHER (flat, not looking) "ขาชาเหมือนกันใช่ไหม" · K26 · JAMES (quiet) "ครับ" · K27 · FATHER "ผ่าน" · K28 · hold about 2.0 s.
- **Camera (VD40-13):** SIDE two-shot, closer. `cam: pos (1.20, 0.95, −0.25) → (1.05, 0.95, −0.30), yaw −90, f 1150, hy 700` (slow push through the hold). Father nearer (d ≈ 1.5, head y ≈ 510), James beyond and screen-right of him (d ≈ 2.2, head y ≈ 525, lead ≈ 670 px), the tray in James's hands at about y 760, screen-right. Knees and mat may enter the caption band; faces and tray stay above y 1060. [`estimated`.]
- **Staging:** both have stopped, kneeling upright side by side, the father half a body behind on James's right. The father stares straight ahead (screen-right), `neutral`, for all three lines; one 4-frame `ouch` flicker crosses his face before "ขาชา…" (his leg). James turns his head to the father (toward the camera) on "ครับ", eyes wide; the father says "ผ่าน" without turning. Hold: James slowly faces front again, a small `relieved` breath; the tray stays level; both still.
- **Sound:** room tone, sparrows. One beat of silence before "ผ่าน". **Ending (UT15): two warm wooden notes**, a low ranat thum or soft marimba, rising a fifth, 0.5 s after "ผ่าน", ringing out to silence by the last frame (NEEDS-GEN; library `stinger_pizz-tag-ending_01` is pizzicato and too bouncy for this hold, not used). Mix: drop for "ผ่าน", release on the notes.
- **Build:** hard (two kneeling figures holding the end of the knee-walk, face acting). Start from: A04 end poses, `src/painted/kit/expressions.ts`.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | A01–A10 ([brief: new assets for Boss](film-brief.md#new-assets-for-boss-with-w02-buildability)); A02 four views and A03 keys first (look frames and B01-SH01 depend on them) | missing |
| Film | Look frames LF-FRONT, LF-WIDE, LF-SOFA, LF-NERVE added to the rows (W3) | not started |
| Editor | Voice lock and measure file; then Film writes the timed sheets | not started |
| Boat | Recheck of SCRIPT-R1.1 L15–L16 wording | pending |
| User / Thai viewer | Brief [Thai viewer check](film-brief.md#handoff-to-the-scene-sheet-pass) items 1–5 (เดินเข่า, พับเพียบ for a man, feet and posture, standing to carry, chant order) | open |
| Film (timed pass) | `shot-projection.py` on every world shot, especially the frames where monks or the altar sit near the frame edge (B05-SH04, B06-SH02, B06-SH03) and the B01-SH04 head overlap | open |

Element captures: none (no asset exists yet). Editor scene sample proposal: B01-SH01 frames 0, 20, 44 and B05-SH01 landing.

## Change log

- 2026-11-23 `EDU-EP40-BOARD-R1` — first untimed storyboard, 19 shots, from SCRIPT-R1.1, FACT-R1 and BRIEF-R1.
- 2026-11-23 `EDU-EP40-BOARD-R1` (unchanged shots) — W3.1 look frames added to the review rows (`EDU-EP40-ROWS-R1.1`; beat looks B01 LF-FRONT, B02 LF-SOFA, B03 LF-WIDE, B04 LF-NERVE, B05 CK-RISE, B06 CK-KNEEWALK; CK-PHAPPHIAP in `looks`). B01-SH04 camera for the timed pass: use the LF-WIDE camera of [VD40-16](film-brief.md#vd40-16-w31).
