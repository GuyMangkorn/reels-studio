# NAT-EP01-C01-S01 — Wasted superpowers (timed scene sheets)

Deliverable: `NAT-EP01-SHORT` · Revision: **NAT-EP01-SHEETS-R2** (Film design pass, 3 Dec 2026: B12-SH02 plate fix and rulings on Boss batch-2 deviations, see [SHEETS-R2 rulings](#sheets-r2-rulings) and the change log; R1 W5.1) · Status: **ready-for-dev** (new plate `night-sky-sand-arch` is an open Codex dependency for B12-SH02; everything else built) · Timing: **checked-with-audio** (measured read; not checked with blockout)
Inputs: script [short/script.md](short/script.md) R1.1 (L01–L23, B00–B12) + [fact-check](short/fact-check.md) R1 / R1.1 recheck · brief [brief.md](brief.md) **NAT-EP01-BRIEF-R1.4** (VD01–VD15; R1.4 records this sheet's deviations) · rows [review-rows.json](review-rows.json) ROWS-R1.1 (27 shots, R2 passed 2026-12-03) → timed here · voice lock [narration/measure.json](short/narration/measure.json) (Kore 1.00, `kore_full_r1.1.wav`, 70.96 s) + Whisper chars `out/nat-ep01/align.json` · record [delivery.md](delivery.md)
Target: `claude/usage-live-862654` @ `68262208` (nature files uncommitted) · 30 fps · **durationFrames 2155** (71.83 s = speech end 2119 + 36-frame hold) · 1080×1920 · narration WAV at composition frame 0 (offset 0)
Evidence: runtime unverified (no shot kit built) · renders: look frames only (`out/nat-ep01-looks/sheet-looks-r1.png`) · audio/subtitle sync: frames below come from the measured read, not yet played against picture · user approval: R2 lock (script, rows, looks, voice), not of these frames

Story scene `C01-S01` is the whole Short; it maps to 27 runtime shots (planned: one `Sequence` per shot). IDs `Bxx-SHyy` are short for `NAT-EP01-C01-S01-Bxx-SHyy` and equal the review-page row IDs.

## Intent and continuity

- Three records, three catches ([brief: Visual progression](brief.md#visual-progression)). Each "แต่" is the turn; the brain is not seen before L06 (B03-SH01 f42), the copepod not before L15 (B08-SH01 f41), the dung ball not before L21 (B11-SH02 f0).
- Not shown (Boat, brief VD02–VD13): no cross-section, x-ray, skull or balance scale; never one eye ≥ the brain; no 5 cm; no bare "400"/"150" without "~"; no blind X or tears "because blind"; Milky Way as a band, never a field of single stars; nothing says "only animal"; no thought bubble of the galaxy; no call to action.
- Screen direction: ostrich looks and shark swims screen left; the beetle rolls right→left (walking backward, ball leading). Whips only into B05-SH01 and B09-SH01 (VD15); every other cut is hard.
- Neighbours: none (single scene). Entry: frame 0 hook. Exit: wide hold under the band to frame 2154.

## Baseline and assets

Baseline, projection, spaces `S`/`P`/`C`, parallax factors and transform owner: [brief: Projection contract](brief.md#projection-contract) and [Scale baseline](brief.md#scale-baseline). This sheet adds only the conventions below.

- **Positions** are stage px in `S` (origin top left, +x right, +y down, 1080×1920) at camera scale 1.00, before the camera transform. A subject is placed by an **anchor** (its manifest `eyes[0]`, or the alpha-bbox edge named) and a **display scale `s`** (stage px per PNG px). Boss converts to `PhotoAnimal` `x`/`floorY`/`width` as `looks.tsx` does.
- **Plate** lines read `plate <id> zoom z top t blur b dim d` with the meaning of `Plate` in [looks.tsx](../../../src/videos/nat-ep01/looks.tsx) (covers the 1080 width at `zoom`, top edge at `top`).
- **Camera** lines read `cam: scale a→b about (x,y) [f0,f1) ease; pan (dx,dy)`. The camera is one shot-level 2D similarity transform (brief: transform owner); `PhotoAnimal`'s own `push-in` is not used. Pans apply parallax (plate 0.4, subject 1.0, cameo 1.15); a **tilt** (B09-SH02) shifts plate and subject equally. Captions, stickers and the channel mark are screen-locked.
- **Punch** = camera scale ×(1 + p) over 4 frames, `easeOutCubic`, held to the shot end, about the named point (NE02). Default p = 0.12.
- **Idle** on every animal = kit motion `idle` (breathing) unless stated; on a static cutout that "moves" (shark, rolling beetle) the extra motion is written in the shot.
- **Googly pop** = `GooglyEyes.scale` 0 → 1.15·k (4 f) → k (2 f), `easeOutBack`, where k is the shot's googly scale. **Googly grow** = k → 1.2·k over 4 f, held. Mood switches are hard on the named frame.
- **Captions** ([brief: Captions](brief.md#captions), NE05): one script unit at a time, `preset 'outline'`, `bottomEdgeY 620`, scale 1.4; each unit pops 0.85 → 1.08 → 1.00 over 6 frames at its first frame, hard swap to the next unit, no exit animation. Ranges are on the **composition clock** `g`. A unit's range is [its onset, next unit onset) inside a line; the last unit of a line ends at line end + 8 f or the shot's last frame, whichever is first. Unit onsets come from Whisper chars mapped onto the script (±0.15 s), first unit of a line = the measured line onset.
- **Stickers** (VD07–VD08): die-cut, fill `#ffd23f`, text `#2b1a12` Noto Sans Thai 800 84 px, white 10 px border, radius 28, shadow `0 10 22 rgba(0,0,0,.45)` (as `looks.tsx` `Sticker`); **land** = scale 0 → 1.15 → 1.00 over 6 f with rotation −14° → the set angle. Top edge never above y 660.
- **Whip** (VD15): 8 frames centred on the cut: outgoing last 4 f rotate 0 → +8°, scale 1.00 → 1.25, directional blur 0 → 24 px; incoming first 4 f rotate −8° → 0, scale 1.25 → 1.00, blur 24 → 0. Applied to world layers only.
- **Shot clock** `l` = frames from the shot's first frame; `g` = composition frame. Ranges are half-open `[start, endExclusive)`.
- **Sound** (brief: [Sound direction](brief.md#sound-direction)): every cue is `NEEDS-GEN` (library not searched; Ton may substitute a file that fits the description). Music ducks under narration throughout (`duckUnderNarration`). Cue frames are shot-local `l`; Ton's cue sheet converts to `g`.
- **Pre-handoff projection check:** no world-space or 3D shot exists (orthographic 2D layers, brief VD01), so `shot-projection.py` does not apply; each block records the lead's size and the caption-band clearance instead (eyes and stickers below y 690 / 660).

| Asset / capability | Owner path + revision | Status | Consumers / gap |
| --- | --- | --- | --- |
| `ostrich` face, side-L | `src/photo/kit/animals.json` (uncommitted, phase 1) | exists-unintegrated (kit entry, look frames only) | B00–B04 |
| `shark-greenland` face, side-L | same | exists-unintegrated | B00, B05–B08 |
| `beetle-dung` face, 3q-L | same | exists-unintegrated | B00, B09–B11, B12-SH01 rival |
| `ostrich-eyeball-model` 3q-L, `ostrich-brain-model` 3q-L | same | exists-unintegrated; brain shape check by Boat (brief R1.1 item 6) | B02-SH03, B03 |
| Plates `savanna-day`, `arctic-deep-blue`, `night-sky-sand` (1440×3200), `planetarium-dome` | `src/photo/kit/plates.json` | exists-unintegrated | all |
| Plate `night-sky-sand-arch` (1440×2560; Milky Way arch rising from the right horizon) | image-order Phase 3 (SHEETS-R2, to order) | missing | B12-SH02 only; fallback: layered sky (B12-SH02 block) |
| `beetle-dung-roll` side-R (plain subject ID, no `baseId`) | image-order Phase 2 (ordered 2026-12-03) | missing | B11-SH02, B12-SH01, B12-SH02 |
| `ping-pong-ball`, `copepod-ommatokoita`, `dung-ball` | image-order Phase 2 | missing | B02-SH03/B03-SH01; B08; B11–B12 |
| `ostrich` front, `shark-greenland` side-R, `beetle-dung` side-R | image-order Phase 2 | missing; **not used by any R1 shot** (kept for later shots or episodes) | — |
| `PhotoAnimal`, `GooglyEyes` (mood, look, blink, `scale`), `motion.ts` idle | `src/photo/kit/*.tsx` @ `aec816ba` | existing-integrated (kit test only) | all; slow blink needs `blinkFrames` (below) |
| Shot camera, plate layer, whip, stickers, eye-anchor attach, rolling ball, caption pop | — | missing | see [Boss build list](#boss-build-list) |

Findings: none apply (brief: Dev findings). Fallbacks: brief VD02–VD13 (unchanged).

## Shot map

| Shot | Beat | Range `g` [start, end) | Len | VO lines / claims |
| --- | --- | --- | --- | --- |
| B00-SH01 | B00 | [0, 22) | 0.73 s | L01 u1 · — |
| B00-SH02 | B00 | [22, 110) | 2.93 s | L01 u2–4 · — |
| B01-SH01 | B01 | [110, 174) | 2.13 s | L02 · — |
| B01-SH02 | B01 | [174, 265) | 3.03 s | L03 · — |
| B02-SH01 | B02 | [265, 314) | 1.63 s | L04 u1–2 · F01 |
| B02-SH02 | B02 | [314, 369) | 1.83 s | L04 u3–5 · F01 |
| B02-SH03 | B02 | [369, 416) | 1.57 s | L05 · F01 |
| B03-SH01 | B03 | [416, 492) | 2.53 s | L06 · F04 |
| B03-SH02 | B03 | [492, 583) | 3.03 s | L07 · F03 |
| B04-SH01 | B04 | [583, 679) | 3.20 s | L08 · F03 |
| B05-SH01 | B05 | [679, 745) | 2.20 s | L09 · — |
| B05-SH02 | B05 | [745, 841) | 3.20 s | L10 · — |
| B06-SH01 | B06 | [841, 953) | 3.73 s | L11 · F05 |
| B06-SH02 | B06 | [953, 1064) | 3.70 s | L12 · F06 |
| B07-SH01 | B07 | [1064, 1132) | 2.27 s | L13 · F07 |
| B07-SH02 | B07 | [1132, 1224) | 3.07 s | L14 · F07 |
| B08-SH01 | B08 | [1224, 1327) | 3.43 s | L15 · F08 |
| B08-SH02 | B08 | [1327, 1381) | 1.80 s | L16 · F09 |
| B09-SH01 | B09 | [1381, 1455) | 2.47 s | L17 · — |
| B09-SH02 | B09 | [1455, 1552) | 3.23 s | L18 · — |
| B10-SH01 | B10 | [1552, 1615) | 2.10 s | L19 u1–2 · F11 |
| B10-SH02 | B10 | [1615, 1718) | 3.43 s | L19 u3–5 · F11, F12 |
| B10-SH03 | B10 | [1718, 1824) | 3.53 s | L20 · F13 |
| B11-SH01 | B11 | [1824, 1872) | 1.60 s | L21 u1–2 · F11 |
| B11-SH02 | B11 | [1872, 1948) | 2.53 s | L21 u3–4 · F14 |
| B12-SH01 | B12 | [1948, 2021) | 2.43 s | L22 · F14 |
| B12-SH02 | B12 | [2021, 2155) | 4.47 s | L23 + hold · F11, F14 |

Cut rule used: a cut sits 3 frames before the next line's measured onset (picture leads the voice), 2 frames before a unit onset for a mid-line split, at a measured silence for B11-SH02 (pause 62.15–62.50 s), and at the whip centre for B05/B09. Median shot 2.9 s, longest 4.47 s (NE01).

## Boss build list

What Boss builds before Editor assembles (W5.2). Proposed owner modules: shared pieces in `src/photo/kit/`, episode shots in `src/photo/nat-ep01/` or `src/videos/nat-ep01/` (Boss chooses; brief: per-decision notes). Interfaces are Boss's; the values each shot needs are in its block.

1. **`PhotoShot` shot camera + plate layer** (missing): plate `<Img>` with keyed zoom/top/blur/dim; one camera transform over world layers with keyed scale/target/pan/rotate and easing; parallax factors per layer; tilt mode (equal shift); punch helper. Consumers: all 27 shots.
2. **Whip transition** (missing): spec above. Consumers: cut g679 (B04 → B05), cut g1381 (B08 → B09).
3. **Stickers** (missing): badge with land animation (B06-SH02 "~400 ปี"), counter roll "~N ปี" with integer roll and land (B07-SH02), dotted path line that draws and follows a point (B11-SH02).
4. **Prop on an eye anchor** (missing): attach a prop PNG at a point offset from a manifest eye in `P` space so it follows body motion and camera, with a pendulum sway about the attach point (B08-SH01, B08-SH02 copepod).
5. **Rolling ball + contact** (missing): ball rotation from travel (θ = −Δx / r), beetle following at a fixed `P` offset from `beetle-dung-roll`'s hind-tarsus contact (measured once on its check sheet), 2–3 px step bob at 6 Hz (B11-SH02, B12-SH01, B12-SH02).
6. **Caption per-unit pop** (missing): 0.85 → 1.08 → 1.00 over 6 f on each unit's first frame, outline preset, bottom edge 620, scale 1.4 (all shots).
7. **`GooglyEyes` `blinkFrames`** (missing, small): blink length as a prop (`blinkAmount` already takes `frames`); slow blink = 12 f (B04-SH01).
8. **Three-band split layout** (scene-level, B00-SH02): three clipped bands, each its own plate + subject, white 6 px gutters.
9. **Mirror on `PhotoAnimal`**: **not needed in R1** (the rival uses `beetle-dung` 3q-L, which already faces left). Not built unless a later revision asks.
10. Scene-level only, no kit change: googly pop/grow and mood switches by frame (existing `scale`/`mood` props), plate dim and blur keys (item 1), 2D sway/rotation of cutouts.

**Smallest spike first** (brief: per-decision notes, unchanged): B03-SH02, B08-SH01, B11-SH02 and the g1381 whip, with its acceptance list.

## Shot blocks

### B00-SH01 — Hook: crying ostrich face

Range: `g` [0, 22), 22 f.
Direction: frame 0 is the ostrich face with crying googly eyes and the hook caption (NE04, VD02). Lead: real eye diameter 235 px (22% W), eye at y 900.
Staging: plate `savanna-day` zoom 1.05 top −60 blur 10. `ostrich` face, s 1.2, `eyes[0]` at (600, 900), beak toward screen left; idle. Googly k 1.0, mood `crying` from l0, look (−0.2, 0.1); pop with the scale already 1.15 at l0 (visible on frame 0) settling to 1.0 at l5.
Camera: scale 1.00 → 1.03 about (600, 900) [0, 22) linear.
VO + subtitles: L01 u1 "สัตว์ 3 ตัว" (VO onset g2). Caption "สัตว์ 3 ตัว" **[0, 22)** (starts at frame 0 for the hook frame, 2 f before the voice).
Sound: playful acoustic-cartoon bed starts at l0 (pizzicato, marimba, woodblock, ~112 BPM, mid energy); savanna ambience low (warm wind in dry grass). Cue l0: rubbery boing, short (0.3 s), a toy googly eye springing on, close and dry: comic pity. `NEEDS-GEN`.
Mix intent: hit at l0, then hold.
Cut: hard cut at g22 into the band layout.
Build: easy — kit face + googly; start from `src/photo/kit/PhotoAnimal.tsx`, `ostrich`/face, `savanna-day`.
Entry → exit: frame 0 full face, crying, caption on → l21 same, camera 1.03.
Acceptance: g0 still shows face + crying googly eyes + caption, eye clear of y 300–620; googly centre on the real eye within 0.15 r at l0 and l21.

### B00-SH02 — Three animals, three letdowns

Range: `g` [22, 110), 88 f.
Direction: three horizontal bands top to bottom; the caption band sits over the top band's sky. Bands (stage px, white 6 px gutters): **A** y [0, 760) ostrich, **B** [760, 1340) shark, **C** [1340, 1920) beetle (unequal so the ostrich eye stays below 690 and the beetle eyes above 1620).
Staging (each band clips its own plate + subject; positions in `S`):

| Band | Plate | Subject / anchor / s | Eyes |
| --- | --- | --- | --- |
| A | `savanna-day` zoom 1.0 top 0 blur 8 | `ostrich` face s 0.5, `eyes[0]` at (560, 705) (R2; R1 s 0.6 at (560, 715) cut the googly at the band edge and pushed it into the caption block after the punch) | real eye ≈ 98 px; googly k 0.85 |
| B | `arctic-deep-blue` zoom 1.0 top 0 blur 4 (R2: a 2560 plate at zoom 1 has no vertical slack; R1 top −700 clamps to 0) | `shark-greenland` face s 0.42, `eyes[0]` at (800, 1050) (R2; R1 x 640 showed the PNG's cut rear edge), snout in band, rear edge off right | k 3 |
| C | `night-sky-sand` zoom 1.0 top −480 | `beetle-dung` face s 0.34, eyes centred on x 540, y 1520 (R2; R1 y 1560 put the post-punch centres below 1620) | k 2 |

Action: l0–l8 band A forms: the SH01 face scales down into band A (s 1.2 → 0.5, eye (600, 900) → (560, 705), `easeInOutCubic`) while the gutters draw; a band area that has not popped yet is the gutter white (B before l10, C before l20: the empty slots read as slots filling). l10 band B pops in (band scale 0.9 → 1.0, 6 f), l20 band C pops in. Googly: ostrich `crying` → `normal` look (0, −0.6) at l8; shark and beetle pop with mood `normal` look (0, −0.6) at their band pops ("proud"). l38 (u3 "แต่ใช้แบบ") all three look down (0, 0.5). l57 (punch "เสียของ") all three `crying` + punch.
Camera: whole frame (all bands) scale 1.00 at l0; punch +0.12 about (540, 960) at l57. Each band drifts its plate 20 px/s (A left, B right, C left) for life.
VO + subtitles: L01 u2–4. "ได้พลังเทพ…" [24, 60) · "แต่ใช้แบบ" [60, 79) · "เสียของ" [79, 110).
Sound: bed continues. l10, l20: two tiny pops (soft, round, like a cork, 0.15 s each) on the band pops; l0: a third pop for band A forming. l57: soft deflate, a rubber toy losing air, 0.6 s, close: the promise of a letdown. All `NEEDS-GEN`.
Mix intent: lift on the pops, drop on l57.
Cut: hard cut at g110.
Build: hard — three animals in one layout, band scale animation; start from `PhotoAnimal`, ids above.
Entry → exit: ostrich full face → three bands, all crying, punched in 1.12.
Acceptance: l57+4 still: three faces readable, all crying, no eye in y 300–620, beetle eyes above 1620; band pops at l10/l20 heard with pops.

### B01-SH01 — "ตัวแรก… นกกระจอกเทศ"

Range: `g` [110, 174), 64 f.
Direction: medium, slight low angle, the bird in profile looking screen left on gold grass, no cartoon yet (VD03). Lead: head + neck + body to above the knees; head top ≈ y 640.
Staging: plate `savanna-day` zoom 1.0 top 0 (R2: R1 top −320 clamps to 0; the horizon reads fine at 0). `ostrich` side-L, s 1.15, `eyes[0]` at (400, 770); feet below frame; idle. No googly.
Camera: scale 1.00 → 1.03 about (400, 900) linear; pan (−32, 0) over [0, 64) (subject moves +32 px on screen, plate +13). Punch +0.12 about the eye at l26 ("นกกระจอกเทศ").
VO + subtitles: L02. "ตัวแรก…" [113, 136) · "นกกระจอกเทศ" [136, 171).
Sound: bed slightly softer; savanna ambience up a little (wind in dry grass, a far bird very low). No SFX.
Mix intent: hold; small lift on the punch from the bed accent.
Cut: hard.
Build: easy — kit side view on plate; `ostrich`/side-L, `savanna-day`.
Entry → exit: profile, no googly → same, punched.
Acceptance: eye below 690 at l0 and after the punch; the bird reads as an ostrich (neck, bare skin, beak).

### B01-SH02 — Beautiful real eye, then googly (LF-SAV)

Range: `g` [174, 265), 91 f.
Direction: extreme close-up on the real eye with lashes; beauty first, the googly eye pops on "ตาการ์ตูน" (VD03; brief R1.3: eye 40% W). Lead: real eye diameter 431 px.
Staging: as LF-SAV: plate `savanna-day` zoom 1.05 top −60 blur 10; `ostrich` face s 2.2, `eyes[0]` at (560, 980), beak off left; idle at half amplitude (close-up). Googly k 1.0, mood `normal`, look (−0.35, 0.1), **pop at l65**.
Camera: scale 1.00 → 1.05 about (560, 980) [0, 91) `easeInOutSine`.
VO + subtitles: L03. "ดูตาคู่นี้สิ…" [177, 223) · "สวยยังกับ" [223, 239) · "ตาการ์ตูน" [239, 265).
Sound: bed continues softer. l8 (on "ตาคู่นี้"): gentle glassy sparkle-shimmer, 0.8 s, high and airy, close: it is beautiful. l65: rubbery boing, 0.3 s: the joke turns on. `NEEDS-GEN` both.
Mix intent: lift on l8, hit on l65.
Cut: hard.
Build: easy — LF-SAV state exists in `looks.tsx` `LfSav`; add camera + pop.
Entry → exit: real eye, no googly → googly on, camera 1.05.
Acceptance: l64 no googly; l71 googly settled on the real eye within 0.15 r; eye clear of the caption band.

### B02-SH01 — Proud profile against the sky

Range: `g` [265, 314), 49 f.
Direction: medium low angle, neck raised against pale sky, proud googly eyes (VD04 setup).
Staging: plate `savanna-day` zoom 1.0 top 0 (sky fills the upper half). `ostrich` side-L s 1.0, `eyes[0]` at (430, 820), feet below frame; idle (feathers breathe). Googly k 3.0 on the small side-view eye, mood `normal`, look (0, −0.5); already on at l0 (popped in B01-SH02).
Camera: scale 1.00 → 1.02 about (430, 900); pan (−25, 0) over [0, 49).
VO + subtitles: L04 u1–2. "วิวัฒนาการ" [268, 295) · "ให้ตามัน" [295, 314).
Sound: bed begins to lift (adds a light string swell from l20). No SFX.
Mix intent: lift.
Cut: hard at g314 (mid-line, 2 f before "ใหญ่ที่สุด").
Build: easy — `ostrich`/side-L, `savanna-day`.
Entry → exit: profile, proud googly → same.
Acceptance: eye at y ≥ 690; the head reads against the sky (no grass behind the head).

### B02-SH02 — Push to the eye: "ใหญ่ที่สุด ในบรรดา สัตว์บก"

Range: `g` [314, 369), 55 f.
Direction: from the head in profile-close, push to the eye; punch on "สัตว์บก". Lead: eye 235 px at l0 → 388 px at l33 → 434 px (40% W) after the punch (R1.3 cap).
Staging: plate `savanna-day` zoom 1.05 top −60 blur 10; `ostrich` face s 1.2, `eyes[0]` at (560, 980); googly k 1.0, mood `normal`, look (−0.3, −0.2).
Camera: scale 1.00 → 1.65 about (560, 980) [0, 34) `easeInOutCubic`; punch +0.12 about (560, 980) at l34.
VO + subtitles: L04 u3–5. "ใหญ่ที่สุด" [316, 335) · "ในบรรดา" [335, 348) · "สัตว์บก" [348, 369).
Sound: l2: short proud fanfare, 2–3 bright notes (muted trumpet + marimba), 0.8 s: pride. `NEEDS-GEN`.
Mix intent: hit at l2, hold.
Cut: hard.
Build: easy.
Entry → exit: head close → eye 40% W, punched.
Acceptance: l38 still: eye ≈ 434 px wide (±5%), googly glued within 0.15 r; feather edge softness judged on the sheet (LF-SAV limit ×2.2 display is not exceeded: 1.2 × 1.65 × 1.12 = 2.22).

### B02-SH03 — Eyeball model = ping-pong ball (4 cm)

Range: `g` [369, 416), 47 f.
Direction: plain prop compare on a blurred savanna backdrop; one px/cm scale shared with B03 (VD04). No number sticker (caption carries "4 เซนติเมตร").
Staging: plate `savanna-day` zoom 1.1 top −200 blur 22 dim 0.08 (LF-CMP backdrop). `ostrich-eyeball-model` 3q-L s 0.2244 (LF-CMP scale), sphere centre at (330, 1000), floating, sway rotate ±3° at 0.5 Hz. `ping-pong-ball`: diameter = the eyeball's measured sclera-sphere diameter at s 0.2244 (±3%; Boss measures on the PNG, excluding the nerve stub). Ball path: enters from y −250 at l8, lands centre (760, 1000) at **l14** (`easeInQuad`), bounces 60 px (l14–l20) and 18 px (l20–l24), rests l26 on an invisible floor at its bottom edge.
Camera: scale 1.00 → 1.03 about (540, 1000).
VO + subtitles: L05. "กว้างเกือบ" [372, 383) · "4 เซนติเมตร" [383, 414).
Sound: l14: bright glassy shimmer, 0.6 s. l14, l20, l24: light ping-pong ticks on a hard surface, decreasing, dry and close: playful, same size. `NEEDS-GEN`.
Mix intent: hit on l14.
Cut: hard.
Build: easy — props on plate; `ostrich-eyeball-model`, `ping-pong-ball` (phase 2).
Entry → exit: eyeball alone → eyeball + ball at rest side by side.
Acceptance: l30 still: displayed diameters equal within 3%; no "5", no cross-section.

### B03-SH01 — "แต่…" the brain drops in

Range: `g` [416, 492), 76 f.
Direction: same backdrop and scale; the ball leaves, the eye slides left, the bird-brain model drops in on the right on "สมอง" (VD05). No comparison stated yet. Order on screen: eyes left, brain right (approved rows; the LF-CMP still is the mirror image of this layout, sizes unchanged).
Staging: eyeball A from (330, 1000) to (262, 950) [3, 15) `easeInOutCubic`. Ball hops off right: arc up 120 px, exits x > 1180 [3, 12). `ostrich-brain-model` 3q-L s 0.27 (LF-CMP), falls from y −300 [36, 42), rests with its alpha-bbox right edge at x 1030 and top at y 952 (mirror of LF-CMP), squash y 0.94 → 1.00 [42, 46). Area rule (brief VD05): each eye 0.85–0.95 of the brain's silhouette area (LF-CMP measured 0.90).
Camera: static 1.00; no punch (the deflate belongs to SH02).
VO + subtitles: L06. "แต่…" [419, 436) · "ลืมขยายสมอง" [436, 467) · "ตามมาด้วย" [467, 492).
Sound: l3: record scratch, short (0.35 s), vinyl stopped by hand: the turn. Bed cuts to near silence at l3 (a very low sustained pad note only). l42: small soft pop, a light object set on cloth, 0.2 s: modest. `NEEDS-GEN`.
Mix intent: drop at l3; small hit at l42.
Cut: hard.
Build: easy — props; `ostrich-brain-model`, `ostrich-eyeball-model`.
Entry → exit: eye + ball → one eye left, brain right.
Acceptance: brain not visible before l36 (g452); l50 still: one eye smaller than the brain (area 0.85–0.95), no balance scale.

### B03-SH02 — Two eyes together beat one brain (LF-CMP, mirrored)

Range: `g` [492, 583), 91 f.
Direction: a touch wider; the second eye joins on "ตาสองข้าง"; on "ใหญ่กว่าสมอง" the two eyes close into one group beside the brain; punch.
Staging: eyeball A at (262, 950) (alpha-bbox left 50, top 760). Eyeball B enters from x −250 to (262, 1420) [3, 13) `easeOutCubic`, then closes to bbox top 1159 (centre ≈ (262, 1349)) [35, 39) so the pair touches as one group. Brain as SH01 end. Group area 1.70–1.90 × brain (LF-CMP 1.80).
Camera: cut to scale 0.94 about (540, 1100), → 0.97 over [0, 91) linear; punch +0.12 about (540, 1150) at l39.
VO + subtitles: L07. "ตาสองข้าง" [495, 518) · "รวมกัน…" [518, 531) · "ใหญ่กว่าสมอง" [531, 557) · "ของมันอีก" [557, 582).
Sound: near-silent pad continues. l3: tiny slide whoosh of the second eye, 0.2 s. l39: short sad-trombone deflate, 0.9 s, muted brass sliding down: the catch lands, sad-funny. `NEEDS-GEN`.
Mix intent: hit on l39, release.
Cut: hard.
Build: easy — same props; the spike shot (brief).
Entry → exit: one eye + brain → two eyes grouped left of the brain.
Acceptance: l45 still: each eye 0.85–0.95 × brain area, group 1.70–1.90 ×, measured from alpha (Boss); eye A top ≥ 760.

### B04-SH01 — Deadpan: "ตากินที่ มากกว่าสมอง"

Range: `g` [583, 679), 96 f.
Direction: ostrich face three-quarter close, bored googly eyes; they grow on "มากกว่าสมอง", then one slow blink (VD06). Face only, no anatomy.
Staging: plate `savanna-day` zoom 1.05 top −60 blur 10; `ostrich` face s 1.4, `eyes[0]` at (600, 1000); idle. Googly k 1.0, mood `bored`, look (−0.1, 0); **grow** at l64; slow blink starting l74, 12 f (`blinkFrames`, item 7).
Camera: scale 1.00 → 1.05 about (600, 1000) [0, 92) linear. Whip-out frames [92, 96).
VO + subtitles: L08. "สรุปในหัวมัน…" [586, 621) · "ตากินที่" [621, 647) · "มากกว่าสมอง" [647, 679).
Sound: bed returns at l0 quieter and sad-funny. l74: dry "plip" blink, 0.15 s, a soft wet lip pop, close and flat: deadpan. l90: whip whoosh starts (see B05-SH01). `NEEDS-GEN`.
Mix intent: release, small hit at l74.
Cut: whip out, centre g679.
Build: easy — kit face, googly grow; `blinkFrames` addition.
Entry → exit: bored face → grown googly after the blink, whip out.
Acceptance: googly 1.2× from l68; blink l74–l85 closes fully at l80; no skull, x-ray or cut-away.

### B05-SH01 — Whip into icy water: "ฉลามกรีนแลนด์"

Range: `g` [679, 745), 66 f.
Direction: wide, teal-blue water with light shafts; the shark swims right→left, huge and slow, centred on "ฉลามกรีนแลนด์" (VD07a). Lead: body ≈ 950 px long (88% W), leaves the frame side at the start.
Staging: plate `arctic-deep-blue` zoom 1.05 top −40. `shark-greenland` side-L s 0.5 (width 1024, height 360), body centre path x 820 → 365 over [0, 66) linear (−7 px/f), alpha-bbox centre y 1150 (R2: the placement anchor; eye then at y 1129, measured). Body sway: rotate ±1.5° at 0.5 Hz about the centre. No googly.
Camera: whip-in [0, 4); then scale 1.00 → 1.02 about (540, 1150); pan (−60, 0) over [4, 66) (plate shifts +24).
VO + subtitles: L09. "ตัวที่สอง…" [683, 719) · "ฉลามกรีนแลนด์" [719, 745).
Sound: whoosh across the cut (starts B04 l90, peaks at l0, tail to l6), airy and fast, 0.5 s. At l0 underwater ambience in (soft muffled rumble, slow bubbles); the bed re-orchestrates cold and slow from l4 (low pad, slow plucks, same motif at half speed). l20–l60: low slow swim swish, a large tail through water, 1.3 s: huge and slow. `NEEDS-GEN`.
Mix intent: hit at the whip, then hold low.
Cut: hard at g745 (L09 end = L10 onset −2; no gap in the read).
Build: easy — side view drift on plate; `shark-greenland`/side-L, `arctic-deep-blue`.
Entry → exit: whip lands on water, shark entering right → shark left of centre, swimming on.
Acceptance: l40 shark centre within ±40 px of x 540; mid key, never black (UT03).

### B05-SH02 — Shark face, googly pop on "อยากได้"

Range: `g` [745, 841), 96 f.
Direction: three-quarter face close, snout in frame, rear edge off right (LF-SEA framing rule); the googly eye pops on "อยากได้", proud.
Staging: plate `arctic-deep-blue` zoom 1.05 top −40 blur 4; `shark-greenland` face s 0.55, `eyes[0]` at (740, 1060); idle. Googly k 3.0, mood `normal`, look (−0.2, −0.3), **pop at l70**.
Camera: scale 1.00 → 1.05 about (740, 1060) linear.
VO + subtitles: L10. "เจ้าของสถิติ" [747, 789) · "ที่ใครก็" [789, 815) · "อยากได้" [815, 835).
Sound: cold bed, ambience on. l70: rubbery boing, slightly lower pitched and softer than the ostrich's (underwater feel), 0.3 s. `NEEDS-GEN`.
Mix intent: hit at l70.
Cut: hard.
Build: easy.
Entry → exit: face, no googly → googly on.
Acceptance: l76 googly glued within 0.15 r; snout tip inside x ≥ 20.

### B06-SH01 — Long slow drift: "อายุยืนที่สุด"

Range: `g` [841, 953), 112 f.
Direction: medium profile, the shark drifts very slowly right→left through light shafts; push on "อายุยืนที่สุด". The body leaves the frame right (NL01).
Staging: plate `arctic-deep-blue` zoom 1.1 top −120. `shark-greenland` side-L s 0.75 (width 1536); alpha-bbox left edge x 300 → 76 over [0, 112) linear (−2 px/f); eye y ≈ 1100; sway ±1° at 0.4 Hz. Googly k 3.0 on, mood `normal`, look (−0.4, 0).
Camera: pan (−80, 0) over [0, 112); punch +0.10 about the eye at l43 ("อายุยืนที่สุด").
VO + subtitles: L11. "สัตว์มีกระดูกสันหลัง" [844, 877) · "ที่อายุยืนที่สุด" [877, 913) · "เท่าที่เคยพบ" [913, 950).
Sound: l36–l50: slow proud swell in the cold bed (strings rise to a held chord), peaking at l43. No SFX.
Mix intent: lift.
Cut: hard.
Build: easy.
Entry → exit: head left third → head near the left edge, punched.
Acceptance: eye inside the frame at l111 (x ≥ 60); no frame held still.

### B06-SH02 — "~400 ปี" sticker

Range: `g` [953, 1064), 111 f.
Direction: medium three-quarter, the shark hangs almost still; the "~400 ปี" sticker lands beside its head on "400 ปี" (VD07; the "~" is mandatory).
Staging: plate `arctic-deep-blue` zoom 1.05 top −40 blur 4; `shark-greenland` face s 0.45, `eyes[0]` at (700, 1150); idle. Googly k 3.0, mood `normal`, look (−0.3, −0.2). Sticker "~400 ปี" lands at l67, centre (330, 770), rotation −6°, screen-locked, stays to the shot end.
Camera: scale 1.00 → 1.06 about (600, 1100) linear.
VO + subtitles: L12. "ตัวที่แก่สุด" [956, 981) · "ที่วัดได้…" [981, 1001) · "ประมาณ" [1001, 1020) · "400 ปี" [1020, 1060).
Sound: l67: soft candle-pop / single clock tick, warm wood, 0.25 s: an old, old age. **l99 (g1052): music hard-stops** (end of L12 speech), silence into the cut. `NEEDS-GEN`.
Mix intent: hit at l67, drop to silence at l99.
Cut: hard at g1064 inside the silence.
Build: easy — sticker badge (item 3).
Entry → exit: shark, no sticker → sticker on, silent.
Acceptance: sticker reads "~400 ปี" exactly, top edge ≥ 660, not over the eye.

### B07-SH01 — "แต่…" the wait begins

Range: `g` [1064, 1132), 68 f.
Direction: shark face close; on "แต่…" the plate dims 10%; the googly eyes go bored on "โตเต็มวัย" (VD08).
Staging: plate `arctic-deep-blue` zoom 1.05 top −40 blur 4, dim 0 → 0.10 [3, 9); `shark-greenland` face s 0.5, `eyes[0]` at (720, 1080); idle. Googly k 3.0, mood `normal` → **`bored` at l21** (g1085, "โต").
Camera: scale 1.00 → 1.03 about (720, 1080) linear.
VO + subtitles: L13. "แต่…" [1067, 1076) · "กว่าจะโตเต็มวัย" [1076, 1102) · "พร้อมมีลูก" [1102, 1131). ("แต่" has no pause after it in the read: 35.55–35.78 s.)
Sound: silence from B06 l99 through l8 (0.5 s gap + the spoken "แต่"); l9 (g1073) the bed returns sadder (minor, slower pluck). Ambience stays on low throughout. No SFX.
Mix intent: drop, then release.
Cut: hard.
Build: easy.
Entry → exit: normal, undimmed → bored, dim 0.10.
Acceptance: no music between g1052 and g1073 (cue sheet); mood bored from g1085.

### B07-SH02 — Counter rolls to "~150 ปี" (LF-SEA)

Range: `g` [1132, 1224), 92 f.
Direction: tighter shark face (LF-SEA), the year counter rolls from 0 and lands on "~150 ปี" on "150 ปี"; bored → crying (tears about waiting, not blindness).
Staging: as LF-SEA: plate `arctic-deep-blue` zoom 1.05 top −40 blur 4 dim 0.10; `shark-greenland` face s 0.6, `eyes[0]` at (758, 1050), snout tip x 40, rear edge off right; idle. Googly k 3.0, mood `bored`, look (−0.2, 0.2) → **`crying` at l48**. Counter sticker at (330, 745) (R2; at R1 y 730 the rotated corner and border reached y 649 < 660), rotation −6°: lands at l3 showing "~0 ปี", rolls integer values 0 → 150 [3, 48) `easeOutCubic`, re-lands (scale 1.15 → 1.0, 6 f) at **l48** showing "~150 ปี", holds.
Camera: scale 1.00 → 1.04 about (758, 1050) linear.
VO + subtitles: L14. "ตัวเมีย" [1135, 1146) · "น่าจะต้องรอ" [1146, 1171) · "ราว 150 ปี" [1171, 1216).
Sound: sad bed. l3: tiny pop for the sticker land. l14–l50: long tired kazoo-like deflate, 1.2 s, wobbling down, ending as the counter lands: waiting forever. `NEEDS-GEN`.
Mix intent: hold, hit at l48.
Cut: hard.
Build: easy — counter roll (item 3); LF-SEA state in `looks.tsx` `LfSea`.
Entry → exit: bored, counter appears → crying, "~150 ปี".
Acceptance: the counter never shows a bare number without "~"; final text "~150 ปี"; tears start from the lower lid of the googly eye (AN17 sense).

### B08-SH01 — The copepod hangs from the eye

Range: `g` [1224, 1327), 103 f.
Direction: insert close on the eye; a small cream-white copepod pops on and hangs from below the eye on "ปรสิต" (VD09). No wound, no gore, no X.
Staging: plate `arctic-deep-blue` zoom 1.15 top −100 blur 6 dim 0.05; `shark-greenland` face s 1.6, `eyes[0]` at (560, 1020) (real eye 198 px; Boss checks softness at this upscale, fallback s 1.3); idle. Googly k 2.0 (r ≈ 198 px), mood `normal`, look (0.1, 0). `copepod-ommatokoita` attached at the googly's lower rim, `eyes[0]` + (0, 1.2·r_real·k) in `P` (R2; R1 `+ (0, r_real)` overlapped the pupil edge), drawn in front of the googly, hanging down, length 1.2 × real eye diameter in `P`; pops on at **l41** (scale 0 → 1.1 → 1.0, 6 f, from the attach point), then pendulum ±6° at 0.6 Hz. l45 googly look (0, 0.6) toward it for 20 f, then mood `sad` at l66.
Camera: scale 1.00 → 1.04 about (560, 1020) linear.
VO + subtitles: L15. "แถมที่ตา" [1227, 1246) · "มักมีปรสิต" [1246, 1280) · "ตัวเล็กๆ" [1280, 1296) · "เกาะห้อยอยู่" [1296, 1327).
Sound: sad-funny bed. l41: small wet squish, 0.2 s, soft and tiny, like a gummy stuck on glass: ick, but small; no gore. `NEEDS-GEN`.
Mix intent: small hit at l41.
Cut: hard.
Build: hard — prop on an eye anchor with sway (item 4); `copepod-ommatokoita` (phase 2).
Entry → exit: eye with googly → copepod attached, sad.
Acceptance: copepod absent before l41 (g1265); attach point stays on the googly's lower rim within 4 px through idle and push; no damage drawn.

### B08-SH02 — "มองไม่ค่อยชัด"

Range: `g` [1327, 1381), 54 f.
Direction: face three-quarter, copepod still hanging; the plate softens on "ไม่ค่อยชัด"; pupils wander (F09 hedged "อาจ"). No blind X, no tears.
Staging: plate `arctic-deep-blue` zoom 1.05 top −40, blur 4 → 10 [23, 35), dim 0.05; `shark-greenland` face s 0.6, `eyes[0]` at (758, 1050); copepod attached as SH01 at this scale. Googly k 3.0, mood `sad`, look x = 0.5·sin(2π l / 40), y 0.1.
Camera: scale 1.00 → 1.03 about (758, 1050). Whip-out frames [50, 54).
VO + subtitles: L16. "อาจทำให้" [1330, 1345) · "มองไม่ค่อยชัด" [1345, 1381).
Sound: l23: soft blur whoosh, 0.5 s, a breathy filtered swish: sight going soft. l48: whip whoosh starts (see B09-SH01). `NEEDS-GEN`.
Mix intent: small lift, then the whip.
Cut: whip out, centre g1381.
Build: easy (reuses item 4).
Entry → exit: sharp plate → plate blur 10, pupils wandering.
Acceptance: shark and copepod stay sharp; plate blur reaches 10 at l35; mood `sad`, never `crying`.

### B09-SH01 — Whip into night: "ด้วงกลิ้งขี้"

Range: `g` [1381, 1455), 74 f.
Direction: beetle face head-on close on pale blue night sand; googly pop on "ด้วงกลิ้งขี้". No ball (VD10).
Staging: plate `night-sky-sand` zoom 1.0 top −480 (sand fills the lower plate). `beetle-dung` face s 0.5 (width 1024), eye midpoint at (540, 1150) (eyes ≈ 616 px apart); idle. Googly k 2.0, mood `normal`, look (0, 0), **pop at l28**.
Camera: whip-in [0, 4); scale 1.00 → 1.05 about (540, 1150) [4, 74).
VO + subtitles: L17. "ตัวสุดท้าย…" [1385, 1409) · "ด้วงกลิ้งขี้" [1409, 1455).
Sound: whoosh across the cut (starts B08 l48, peak l0), 0.5 s. From l0 night ambience (quiet night air, faint crickets very low); from l4 the bed becomes wide and spacey (airy pad, glassy bells). l28: small pop, 0.15 s, a tiny round pop for the googly eyes. `NEEDS-GEN`.
Mix intent: hit at the whip, small hit at l28.
Cut: hard.
Build: easy — `beetle-dung`/face, `night-sky-sand`.
Entry → exit: whip lands on the beetle face → googly on.
Acceptance: no ball anywhere; both googly eyes on the real eyes within 0.15 r.

### B09-SH02 — Tilt up to the band: "ระดับกาแล็กซี"

Range: `g` [1455, 1552), 97 f.
Direction: start with the small beetle in the bottom 30%; the camera tilts up from sand to sky and lands with the Milky Way band filling the top half on "กาแล็กซี" (VD10). Band, never single stars.
Staging: plate `night-sky-sand` zoom 1.0 (2400 px tall at 1080 wide). `beetle-dung` 3q-L s 0.25 (width 512), floor line y 1650 at l0, eyes ≈ y 1450; idle. Googly k 3.0, mood `normal`, look (0.2, −1) from l20.
Camera: **tilt**: plate top −480 → 0 over [0, 65) `easeInOutSine`; the beetle, nearer the lens, moves with tilt parallax 1.25: floor line 1650 → 2250 over the same [0, 65) `easeInOutSine` (R2; R1 moved it equally, 1650 → 2130, and its back stayed on the bottom edge to l96); the whole beetle is below y 1920 from ≈ l52 (estimate: body top ≈ 250 px above the floor line). Then **slow push** scale 1.00 → 1.02 about (540, 400) [65, 97) linear (R2; replaces R1 "drift up 10 px": the plate is at its lowest top 0, and Boss's top 0 → −10 reversed the tilt).
VO + subtitles: L18. "ตัวจิ๋วๆ" [1458, 1480) · "กับพลัง" [1480, 1507) · "ระดับกาแล็กซี" [1507, 1552).
Sound: l5–l65: rising airy sweep, 2 s, breath through a wide space, landing at l65: wonder. `NEEDS-GEN`.
Mix intent: lift to l65.
Cut: hard.
Build: easy — tilt mode of item 1.
Entry → exit: beetle bottom, sand → sky with the band in the top half, no beetle.
Acceptance: l65 band reads as one bright band with its centre line in y ≈ 250–850 (R2: where this plate puts it at top 0; R1 "y ≈ 0–960" is not reachable); no part of the beetle visible from l60; beetle eyes above 1620 at l0.

### B10-SH01 — Low angle under the band (LF-NIGHT)

Range: `g` [1552, 1615), 63 f.
Direction: ground-level low angle, the beetle in the lower third, band across the top, googly eyes looking up. "ชนิดแรก" only; nothing on screen implies "only".
Staging: as LF-NIGHT: plate `night-sky-sand` zoom 1.0 top −100; `beetle-dung` 3q-L s 0.5 (x 560, floorY 1700 in `PhotoAnimal` terms), eyes ≈ y 1277; idle. Googly k 3.0, mood `normal`, look (0.25, −1).
Camera: scale 1.00 → 1.04 about (560, 1300) linear.
VO + subtitles: L19 u1–2. "ด้วงชนิดนี้" [1555, 1585) · "เป็นสัตว์ชนิดแรก" [1585, 1615).
Sound: airy pad grows (layer added at l0). No SFX.
Mix intent: lift.
Cut: hard at g1615 (mid-line, 2 f before "ที่พิสูจน์ได้ว่า").
Build: easy — LF-NIGHT state in `looks.tsx` `LfNight`.
Entry → exit: beetle 36% H under the band → same, camera 1.04.
Acceptance: beetle ≈ 36% H; far googly eye smaller (perspective) as in LF-NIGHT.

### B10-SH02 — Head up, band overhead: "ใช้ทางช้างเผือก"

Range: `g` [1615, 1718), 103 f.
Direction: closer; the beetle lifts its head toward the band; slow pan; no ball, no thought bubble.
Staging: plate `night-sky-sand` zoom 1.1 top −60; `beetle-dung` 3q-L s 0.8, alpha-bbox centre x 800 (R2; at R1 x 600 the head tip sat 160 px off the left edge), floor line y 1820 (head ≈ y 1150); head-up = cutout rotation 0 → +4° (CSS clockwise, which raises the left-facing head; R1 wrote −4°, same intent) about the rear-leg contact [10, 30) `easeInOutSine`; idle. Googly k 2.5, mood `normal`, look (0.2, −1).
Camera: pan (+40, 0) over [0, 103) (plate +16).
VO + subtitles: L19 u3–5. "ที่พิสูจน์ได้ว่า" [1617, 1649) · "ใช้ทางช้างเผือก" [1649, 1685) · "นำทาง" [1685, 1718).
Sound: l44 (on "ทางช้างเผือก"): faint glassy twinkle, 0.7 s, distant and soft; must not sound like the beetle hearing stars. `NEEDS-GEN`.
Mix intent: small lift at l44.
Cut: hard.
Build: easy.
Entry → exit: beetle level → head up 4°.
Acceptance: band visible above the head at all frames; no ball, no bubble. (L19 onset: measure 51.82 s; energy shows speech from 52.15 s, so u1 may read 0.3 s early: Editor checks by ear.)

### B10-SH03 — Planetarium (LF-DOME)

Range: `g` [1718, 1824), 106 f.
Direction: wide inside a dark dome, walls visible (UT03); the beetle small in the round sand arena; the projected band brightens on "ท้องฟ้าจำลอง" (VD11). Generic dome, no logo, no people.
Staging: as LF-DOME: plate `planetarium-dome` zoom 1.0, dim 0.35 → 0 [70, 82) (the projection "turns on"); `beetle-dung` 3q-L s 0.141 (x 540, floorY 1500), ≈ 10% H; idle. Googly k 4.0, mood `normal`, look (0.2, −1).
Camera: scale 1.00 → 1.08 about (540, 1450) [0, 106) `easeInOutSine`.
VO + subtitles: L20. "นักวิทยาศาสตร์" [1721, 1753) · "ถึงขั้นพามันไปทดลอง" [1753, 1787) · "ในท้องฟ้าจำลอง" [1787, 1824).
Sound: l0: small dry indoor room tone with a slight echo replaces the night ambience; pad continues. l70: soft dome "hum-on", a projector warming up, 0.8 s, low and smooth. `NEEDS-GEN`.
Mix intent: hold, lift at l70.
Cut: hard.
Build: easy — LF-DOME state in `looks.tsx` `LfDome`.
Entry → exit: dim dome → band bright, camera 1.08.
Acceptance: dome walls readable at dim 0.35 (UT03); beetle 8–12% H.

### B11-SH01 — Proud under the whole galaxy: "แต่มันใช้ ทั้งกาแล็กซี…"

Range: `g` [1824, 1872), 48 f.
Direction: close low angle on the sand, head up toward the band, proud; the ground behind the beetle is not shown (the ball stays hidden).
Staging: plate `night-sky-sand` zoom 1.1 top −100; `beetle-dung` 3q-L s 0.9, alpha-bbox centre x 900 (R2; at R1 x 520 the head tip sat 336 px off the left edge; the head now leads left from x ≈ 40), floor line y 1800; idle. Googly k 2.5, mood `normal`, look (0.2, −1).
Camera: scale 1.00 → 1.03 about (520, 1300) linear.
VO + subtitles: L21 u1–2. "แต่มันใช้" [1827, 1840) · "ทั้งกาแล็กซี…" [1840, 1872).
Sound: the pad at its biggest (all layers). No SFX.
Mix intent: lift to the peak.
Cut: **hard cut at g1872** inside the read's pause (62.15–62.50 s), 3 f before "เพื่อ".
Build: easy.
Entry → exit: proud beetle, no ball.
Acceptance: no ball, no dung visible.

### B11-SH02 — The dung ball: "เพื่อเข็นก้อนขี้ ให้เป็นเส้นตรง"

Range: `g` [1872, 1948), 76 f.
Direction: ground-level side view; the beetle head-down pushes the ball with its hind legs, walking backward right→left, the ball leading and rolling; punch on "ก้อนขี้"; a dotted straight path line draws behind on "เส้นตรง" (VD12). First sight of the ball.
Staging: plate `night-sky-sand` zoom 1.2 top −960 (ground plane; band still at the top), floor line y 1500. `dung-ball` diameter 360 px (1.2 × the beetle's displayed body length 300 px); centre (520, 1320) → (300, 1320) over [0, 76) linear (−2.9 px/f); rotation θ = −Δx / r (≈ 70° counter-clockwise over the shot). `beetle-dung-roll` side-R (head screen right, down), body length 300 px, hind-tarsus contact on the ball at its equator (right side) via the measured `P` offset; step bob 2–3 px at 6 Hz; googly k 2.0, mood `normal`, look (0.5, 0.3). Path line: white dots 14 px, gap 18 px, soft shadow, along y 1506 from x 1080 to the ball's contact point, draws [44, 56) and then follows the ball.
Camera: scale 1.00; punch +0.15 about the ball centre at **l18** (g1890, "ก้อนขี้").
VO + subtitles: L21 u3–4. "เพื่อเข็นก้อนขี้" [1875, 1902) · "ให้เป็นเส้นตรง" [1902, 1948). (Whisper is garbled in L21; these onsets are read from the energy envelope, ±0.1 s.)
Sound: l0: record scratch, 0.35 s, and the music stops dead at l0 (no bed until B12-SH02). Night ambience stays very low. l3 → shot end, continuing into B12-SH01: rolling-scrape loop, a dry fibrous ball turning on fine sand, small and steady, close: small effort, very serious. `NEEDS-GEN`.
Mix intent: hit at l0, then hold.
Cut: hard.
Build: hard — new subject pose and rolling contact (items 3, 5); `beetle-dung-roll`, `dung-ball` (phase 2).
Entry → exit: beetle + ball enter mid-push → ball at x 300, line drawn behind.
Acceptance: contact gap ≤ 4 px on every 4th frame; ball rotation matches travel; line straight (±2 px). Anatomy: AQ06 reference before posing (below).

### B12-SH01 — A rival peeks in: "หนีคู่แข่ง ที่จะมาแย่งขี้"

Range: `g` [1948, 2021), 73 f.
Direction: medium ground level, the hero keeps rolling left; a rival beetle peeks in from the frame right edge with googly eyes on "คู่แข่ง" (NL06); the hero goes scared and rolls faster; punch on "แย่งขี้".
Staging: plate as B11-SH02 but zoom 1.1 top −720, floor line y 1480. Hero group at 0.8 × the B11-SH02 size (ball 288 px, body 240 px): ball centre (700, 1336) moving −2.5 px/f [0, 20), then −5 px/f [20, 73) (ends ≈ x 385). Rival `beetle-dung` 3q-L (faces left, no mirror), body length 240 px ±5%, on the floor line, slides in from x 1180 to 960 (half visible) [15, 23) `easeOutBack`, idle; googly k 2.5, mood `normal`, look (−1, 0). Hero googly mood `normal` → **`scared` at l17**, look (1, 0) toward the rival.
Camera: scale 1.00; pan (−40, 0) [20, 73); punch +0.12 about (600, 1300) at **l40** (g1988, "แย่งขี้").
VO + subtitles: L22. "หนีคู่แข่ง" [1951, 1977) · "ที่จะมาแย่งขี้" [1977, 2016).
Sound: no music. Rolling-scrape loop continues, faster from l20. l15–l25: tiny scuttle, six little legs on sand, 0.4 s, quick and light: a rival. `NEEDS-GEN`.
Mix intent: small hit at l15, lift at l40.
Cut: hard.
Build: hard — rolling + second beetle; `beetle-dung-roll`, `beetle-dung`/3q-L, `dung-ball`.
Entry → exit: hero rolling alone → rival half in, hero scared and faster.
Acceptance: rival and hero body lengths within 5%; rival enters only from l15 (g1963 "คู่แข่ง").

### B12-SH02 — Galaxy vs one ball of dung (close and hold)

Range: `g` [2021, 2155), 134 f (speech ends l98; hold [98, 134) = 36 f, 1.2 s).
Direction: pull out to the wide: tiny beetle and ball at bottom centre under the whole band, which rises from the horizon on the right and arches over the top (R2: the galaxy is the whole frame above the ball, not a strip at the top); googly back to normal; very slow push through the hold (VD13). Final frame readable (UT03); no end card, no call to action.
Staging: plate **`night-sky-sand-arch`** zoom 1.0 top 0 (R2, new plate, image-order Phase 3; at zoom 1.0 it covers 1080×1920 exactly, stage = 0.75 × plate px): horizon y ≈ 1450, sand below; one Milky Way band, foot on the horizon at x ≈ 880–1060, climbing the right side (band inner edge at x ≥ 880 for y 440–620, clear of the caption), arching across the top and leaving the frame at the top or left edge in y ≈ 0–340; brightest core on the lower right arc, y ≈ 830–1130; the sky left of and below the arch is dark and calm. R1 `night-sky-sand` top −240 put the band in y ≈ 90–570 only (≈ 23% of the last frame, Boss g2154). Group `beetle-dung-roll` + `dung-ball` ≈ 150 px tall (8% H), floor line y 1600, ball centre start (600, 1528), rolling left 0.5 px/f [0, 77), **stops at l77** (plop), idle after. Hero googly k 3.0 (small on screen), mood `scared` → `normal` at l30. **Fallback (proposed, untested)** if the plate fails its check twice or is not delivered before W5.3: layered sky, bottom → top: (1) sky gradient `#0b1430` at y 0 → the plate's sky colour at the horizon (Boss samples both from `night-sky-sand` beside the band); (2) the band crop of `night-sky-sand` (plate rows 300–1300, full width) feathered 200 px on all sides, scale 1.25, rotated +61° (CSS clockwise) about its centre, centre at (550, 725), `mix-blend-mode: screen`, so it runs from about (150, 0) to (950, 1450); (3) `night-sky-sand` zoom 1.0 top −240 masked opaque below y 1440, feathered to 0 at y 1380 (ground only; its own band is masked out). Boss judges the seams on one still before building on it.
Camera: pull-out scale 1.60 → 1.00 about (560, 1550) [0, 30) `easeOutCubic`; then 1.00 → 1.03 about (560, 1550) [30, 134) linear (R2: one point for both segments, as built; R1 (560, 1500) differs by under 1.5 px at 1.03) (never still, NL04). At l0 the view spans stage x ≈ 210–885, y ≈ 580–1780: sand, the group and dark sky; the arch's foot enters from the right as the camera pulls out.
VO + subtitles: L23. "ทางช้างเผือกทั้งสาย…" [2024, 2072) · "เพื่อขี้" [2072, 2098) · "ก้อนเดียว" [2098, 2127). No caption in the hold after g2127.
Sound: l3: low pad tail only (the wide spacey bed's root note), ending: it dies by l92 (0.5 s after the plop). l77 (g2098, "ก้อนเดียว"): one wet plop, 0.3 s, soft and close: the punchline. Hold l98–l134: quiet night room tone only, no sting. `NEEDS-GEN`.
Mix intent: release; hit at l77; silence to the end.
Cut: end of the composition at g2155.
Build: hard — rolling group + pull-out; same assets as B11-SH02 plus plate `night-sky-sand-arch` (missing, image-order Phase 3).
Entry → exit: close on the group → wide hold, group 8% H at bottom centre, the band arching from the right horizon over the top of the frame.
Acceptance: last frame (g2154): the band's vertical extent (rows where the band is brighter than the sky beside it, in any column; Boss's luma method run per column) ≥ 1056 px (55% of 1920; expected ≈ 0–1450, 75%); one continuous band, no field of single stars; at y 440–620 the band stays at x ≥ 880 (caption clear) during the captions; group bottom above y 1620; no caption after g2127; no sound but room tone.

## Anatomy action lines

No frame was posed or rendered in this pass (written sheets), so no `anatomy check:` record line exists yet; Boss writes one per animal per changed shot from the plate sheets ([anatomy-check §5](../../../.claude/skills/anatomy-check/SKILL.md)). The animals are photo cutouts posed by the image order, so only body motion added in code is checked here. AQ01–AQ05 are for four-legged mammals and do not apply to a bird, a fish or an insect; AQ06 (real-animal reference) does. No hand or arm shows: hand-drawing N/A.

- `ostrich` (B01–B04): stands on both feet (feet below frame in every shot); neck up; looks screen left; idle breathing only.
- `shark-greenland` (B05–B08): swims straight right→left, body sway ±1–1.5° only, fins level; no ground contact.
- `beetle-dung` 3q-L (B09–B11, B12-SH01 rival): stands on six legs, tarsi on the sand line; B10-SH02 head-up is a 4° body rotation about the rear-leg contact, not a neck bend.
- `beetle-dung-roll` (B11-SH02, B12): beetle pushes the ball backward: weight on the front legs on the sand, head down, middle and hind legs up and back with tarsi on the ball at its equator; moves away from its head direction; step bob 2–3 px at 6 Hz. **AQ06 open:** a reference photo of *Scarabaeus* rolling is still to be filed in the store before Boss signs the contact frame.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Codex / coordinator | Phase 3 plate `night-sky-sand-arch` (image-order Phase 3, SHEETS-R2) for B12-SH02; fallback layered sky in the B12-SH02 block | to order |
| Codex / coordinator | Phase 2 images used by R1: `beetle-dung-roll` side-R (manifest eye anchors even if partly hidden; hind-tarsus contact point noted), `ping-pong-ball`, `copepod-ommatokoita`, `dung-ball` (image-order Phase 2) | ordered 2026-12-03, not delivered |
| Boss | Build list items 1–8; spike (B03-SH02, B08-SH01, B11-SH02, whip g1381) first; plate sheets per shot with `anatomy check:` lines | open (W5.2) |
| Boss | Measure: eyeball sclera diameter at s 0.2244 (B02-SH03 ball), area ratios (B03), `beetle-dung-roll` contact offset, softness of the shark face at s 1.6 (B08-SH01; fallback s 1.3) | open |
| Boat | `ostrich-brain-model` shape vs a bird-brain reference (brief R1.1 item 6) | open |
| Ton | Cue sheet from the Sound lines (all `NEEDS-GEN`); music ends: hard stop g1052, cut g1872, pad tail dies by g2113 | open (W5.2s) |
| Editor | Timeline from this sheet: narration at g0; captions from the unit ranges; confirm by ear L19 u1 (measure 51.82 s vs energy 52.15 s), L21 units (Whisper garbled; energy-based), L09 "ฉลามกรีนแลนด์" and L19–L21 "กาแล็กซี" wording (narration README) | open (after W5.2) |
| AQ06 reference | *Scarabaeus* rolling photo filed in the store | open |

Element captures: the five look frames (`out/nat-ep01-looks/LF-*.png`, store `projects/nature/NAT/NAT-EP01-SHORT/looks/2026-12-03_<LF>-r1.png`, composition `NAT-EP01-LOOKS`) show B01-SH02, B03-SH02 (mirrored here), B07-SH02, B10-SH01 and B10-SH03 at rest; no motion, no shot kit. Proposed Editor scene sample: B11-SH01 → B11-SH02 → B12-SH01 (the punchline cut, rolling contact, rival).

<a id="sheets-r2-rulings"></a>
## SHEETS-R2 rulings (Boss batch-2 deviations)

Evidence: [build notes 02](build-notes/02-boss-photo-shots-batch2.md), sheets `out/NAT-EP01-SHOTS/sheet-a-b00.png`, `sheet-d-b09-b10.png`, `sheet-e-b11-b12.png`, `sheet-fix.png`, still `stills/g2154.png` (viewed by Film, 3 Dec 2026). Values are written into the shot blocks above.

| ID | Deviation (built) | Ruling | Value for Boss |
| --- | --- | --- | --- |
| R2-01 | B00-SH02 band A ostrich s 0.5, eye (560, 705), googly k 0.85; shark eye x 800; beetle eyes y 1520; unpopped bands white | accept | as built; written in the block |
| R2-02 | 1920-tall plates at zoom 1 (`savanna-day`, `arctic-deep-blue`) clamp `top` to 0 (B00 band B, B01-SH01) | accept | `top 0`; to frame lower, use zoom ≥ 1.05 (96 px slack) instead of a negative top |
| R2-03 | B05-SH01 shark placed by alpha-bbox centre y 1150 (eye 1129) | accept | as built; l40 centre x 579 is inside ±40 |
| R2-04 | B07-SH02 counter sticker y 745 | accept | (330, 745) |
| R2-05 | B08-SH01 copepod at the googly's lower rim | accept | `eyes[0] + (0, 1.2·r_real·k)` in `P`, in front of the googly |
| R2-06 | B03-SH02 plate zoom 1.2 (batch 1) | accept | zoom 1.2 |
| R2-07 | B09-SH02 drift read as plate top 0 → −10; beetle stays on the bottom edge to l96 | **reject** | beetle floor 1650 → 2250 [0, 65) `easeInOutSine` (tilt parallax 1.25), off frame by l60; after l65 no plate move: camera scale 1.00 → 1.02 about (540, 400) [65, 97) linear; band acceptance y ≈ 250–850 |
| R2-08 | B10-SH02 bbox centre x 800, B11-SH01 x 900; head-up +4° | accept | as built (+4° = CSS clockwise, raises the left-facing head) |
| R2-09 | B12-SH02 one camera point (560, 1550) | accept | (560, 1550) both segments |
| R2-10 | B12-SH02 band ≈ 23% of g2154 with `night-sky-sand` | fix the plate, keep the 55% target | new plate `night-sky-sand-arch` (image-order Phase 3); fallback layered sky; staging, camera and acceptance in the block. Narration, timing, facts and sound unchanged |

Not changed: the face-only idle breathing about the chin (batch 1 open item; up to 22 px on the B08 shark face at s 1.6) stays as built unless the draft review flags it.

## Change log

- 2026-12-03 NAT-EP01-SHEETS-R1 (Film W5.1): first timed sheets from the voice-lock measure (Kore 1.00, 70.96 s; durationFrames 2155 with the 1.2 s hold) and ROWS-R1.1 (27 shots, unchanged order and VO split). Decisions: cut rule (3 f before line onsets); B00-SH02 bands made unequal (760/580/580) so the ostrich eye clears the caption band; B03 keeps the rows' order (eyes left, brain right) and mirrors the LF-CMP layout; rival beetle uses `beetle-dung` 3q-L, so no mirror is needed; `beetle-dung-rolling` renamed `beetle-dung-roll` (plain subject ID, coordinator 2026-12-03, no spec change); B07 silence = g1052–g1073; L21 inner unit times from the energy envelope (Whisper garbled). Phase 2 views `ostrich` front, `shark-greenland` side-R and `beetle-dung` side-R are unused in R1.
- 2026-12-03 NAT-EP01-SHEETS-R2 (Film design pass; user "ให้ฟิล์มแก้" for the B12-SH02 defect): B12-SH02 moves to a new plate `night-sky-sand-arch` (Milky Way arch rising from the right horizon over the top; image-order Phase 3, brief R1.5) so the band can fill ≥ 55% of the last frame; R1 `night-sky-sand` gave ≈ 23%. Fallback: layered sky (proposed, untested). Boss batch-2 deviations ruled in [SHEETS-R2 rulings](#sheets-r2-rulings): R2-01–06, 08, 09 accepted as built; R2-07 (B09-SH02) rejected: beetle tilt parallax 1.25 and a slow push replace the reversed drift, band acceptance moved to the measured y ≈ 250–850. Narration, timing, captions, sound cues and facts unchanged; review-rows.json text unchanged (no hash change). Asset statuses other than the new plate were not refreshed in this pass.
