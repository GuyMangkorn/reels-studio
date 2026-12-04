# NAT-EP02-C01-S01 — The wombat and its cube (timed scene sheets)

Deliverable: `NAT-EP02-SHORT` · Revision: **NAT-EP02-SHEETS-R1.1** (R1 Film W5.1; R1.1 Film tidy to the built cut, 4 Dec 2026) · Status: **built** (final passed at 2182 f; `wombat-dig` delivered and in use; the sheets now describe the built cut) · Timing: **checked-with-audio** (line onsets and ends are measured; unit onsets inside a line are estimated, ±0.15–0.2 s, see [Captions](#baseline-and-assets); not checked with blockout)
Inputs: script [short/script.md](short/script.md) R1.2 (L01–L19 without L04, L14; B00–B06) + [fact-check](short/fact-check.md) R1 / R1.1 recheck · brief [brief.md](brief.md) **NAT-EP02-BRIEF-R1.2** (VD01–VD12; R1.2 writes the look-frame changes D1–D3 into the tables) · rows [review-rows.json](review-rows.json) ROWS-R1.1 (23 shots, R2 passed 4 Dec 2026) → timed here as **ROWS-R2** · voice lock [short/narration/measure.json](short/narration/measure.json) (Kore 1.00 + Leda 1.00, `full_r1.2_kore-leda.wav`, 71.89 s, approved 3 Dec 2026) + [narration-notes](short/narration/narration-notes.md) · look frames [build note 02](build-notes/02-film-w31-look-frames.md) (LF-BURROW, LF-GUT, LF-ROCK approved 4 Dec 2026) · record [delivery.md](delivery.md)
Target: `claude/praiwha-concept-nature-c250e0` @ `da520bf0` (EP02 files uncommitted) · 30 fps · **durationFrames 2182** (72.73 s; R1 was 2187 / 72.9 s; the L19 r1.5 take t1 is 0.17 s shorter: speech ends g2150 (71.67 s) + the 1.0 s hold, 32 f to the end) · 1080×1920 · narration WAV `full_r1.2_kore-leda.wav` at composition frame 0 (offset 0)
Evidence: runtime unverified (no episode shot built; `src/videos/nat-ep02/looks.tsx` holds the three look frames) · renders: look frames only (`out/nat-ep02-looks/sheet-w31-looks.png`) · audio/subtitle sync: frames below come from the measured read and an energy/silence analysis of `out/nat-ep02/lines/Lxx.wav` (no word timings exist for EP02; Whisper garbles Thai), not yet played against picture · user approval: R2 lock (script, rows, looks, voice), not of these frames

Story scene `C01-S01` is the whole Short; it maps to 23 runtime shots (planned: one `Sequence` per shot). IDs `Bxx-SHyy` are short for `NAT-EP02-C01-S01-Bxx-SHyy` and equal the review-page row IDs. **No shot is split or merged**: no measured shot passes 5.4 s (longest B05-SH01, 4.70 s), so the shot list of the passed storyboard stands.

## Intent and continuity

- One proud, slightly offended host shows her strangest possession; each fact earns her pride, the narrator punctures it (B05), she wins the last word ([brief: Visual intent](brief.md#visual-intent)). The cube is the first thing seen (g0); the gut is seen only as a card illustration from B02-SH01 (g434); the trophy appears at g1551 and leaves at g1702; the pouch arrow first appears at g1841.
- Not shown (Boat, brief): no exit, no wet poop, no act of pooping; shaping only **inside** the gut (the lump squares up in the banded end, never at an opening; the card edge crops the tube ends); no calendar, day count, percentage or "only animal"; digits on screen only as spoken ("1", "6", "9") plus the captions' "80", "100"; no pips on the cube; no joey; scientists are faceless; trophy is a generic gold cup; L12's sign and L13's tip are shown as beliefs (no test graphic).
- Screen direction: the wombat faces or walks screen left in every non-front shot (B02-SH01, B03, B04-SH01, B06-SH02, B06-SH03). Whips only into **B02-SH01 (cut g426)** and **B06-SH01 (cut g1773)** ([VD12](brief.md#scene-decisions)); every other cut is hard.
- Neighbours: none (single scene). Entry: frame 0 hook. Exit: ECU hold to frame 2186.

## Baseline and assets

Baseline, projection, spaces `S`/`P`/`C`, parallax factors and transform owner: [EP01 projection contract](../ep01/brief.md#projection-contract) and the [EP02 differences](brief.md#projection-contract) (brief R1.2). This sheet adds only the conventions below, in the style of [NAT-EP01 scene sheets](../ep01/scene-sheets.md).

- **Positions** are stage px in `S` (origin top left, +x right, +y down, 1080×1920) at camera scale 1.00, before the camera transform; "eye-mid" is the midpoint of the two real eye anchors of a view. A subject is placed by an **anchor** and a **display scale `s`** (stage px per PNG px); Boss converts with `byAnchor(view, s, anchorPoint, x, y)` as `looks.tsx` does. All sizes and positions not marked `from looks.tsx` are Film's design estimates; Boss tunes them on the plate sheet inside the stated acceptance.
- **Wombat views** (`src/photo/kit/animals.json`, PNG px): `front` 1708×2048, eyes (659,506) and (1193,506) r 24 (eye-mid (926,506), spacing 534), mouth (917,900) w 238, ground_y 1982 → on stage: width 1708 s, eye-mid to floor 1476 s, eye-mid to mouth 394 s. `3q-L` 2048×2002, near eye (610,501) r 28, far eye (202,484) r 14, mouth (286,854) w 218, ground_y 1937. `side-L` 2048×1311, one eye (304,420) r 19, **no mouth anchor**, ground_y 1244. `face` 2048×2007 is **not used** (D1): every close-up casts `front` at a larger `s` so the chest runs off the frame bottom and no cut chin shows. `scat-cube-a` 1946×2048, `-b` 2048×1813, `-c` 2040×2048 (3q-L, rounded cube; b flatter and lighter, c darker with a rounder corner).
- **Googly eyes** (D2): `GooglyEyes scale` k; stage radius of one googly = **1.205 · r_png · s · k** (from the LF-BURROW measure: 81 px at r 24, s 1.0, k 2.8). ECU k 2.8 (peek 3.2); front medium k 3.6; 3q-L medium k 5 (near eye ≈ 53 px, far eye ≈ 27 px); side-L k 5 (medium) or 7 (wide). Per-eye looks: two `GooglyEyes` instances with one eye each (`FaceRig` in `looks.tsx`); moods in the kit: `normal`, `bored` (half-lid, reads smug), `scared`, `sad`, `crying`. "Look (x,y)" is the kit's −1..1 pupil offset; look (0,0) = at the lens. Mood switches are hard on the named frame. **Cross-eye** (B00): screen-left eye look (+0.55,+0.7), screen-right eye (−0.55,+0.7). **Slow blink** = `blinkFrames` 12.
- **TalkingMouth** (VD03): per wombat line a file `src/videos/nat-ep02/mouth-Lxx.json` from `node scripts/mouth-envelope.mjs out/nat-ep02/lines/Lxx.wav src/videos/nat-ep02/mouth-Lxx.json 30` (`mouth-L01.json` exists, 82 f). Table below. Frame index into an envelope = `g − file_on frame`; closed (open 0) outside the file. **Mouth opening = envelope `open` × 0.8** (the L01 mean open is 0.66; Film's suggestion from the spike; Boss may go to 0.7 if the draft reads shouty). `TalkingMouth scale` 1.0 where the mouth is ≥ 115 px wide (front s ≥ 0.5), 1.6 on `3q-L` at s 0.316 (mouth 69 px at scale 1; **untested anchor**, [spike note](build-notes/02-film-w31-look-frames.md)); ink `#2a1214`. A wombat line on a view without a mouth (L11 on `side-L`) is voice-over, mouth not drawn.

| Line | Shots | Envelope file | `file_on` s → f | Frames | Mouth drawn |
| --- | --- | --- | --- | --- | --- |
| L01 | B00-SH01 | `mouth-L01.json` (built) | 0.00 → g0 | 82 | yes (front ECU) |
| L03 | B01-SH03 | `mouth-L03.json` | 7.02 → g211 | 90 | yes (front) |
| L05 | B01-SH04 | `mouth-L05.json` | 10.13 → g304 | 121 | yes (front medium) |
| L09 | B03-SH01, B03-SH02 | `mouth-L09.json` | 27.68 → g830 | 168 | yes (3q-L) |
| L11 | B04-SH01, B04-SH02 | none | 37.27 → g1118 | 161 | no (side-L has no mouth anchor; no wombat in SH02) |
| L15 | B05-SH01 | `mouth-L15.json` | 50.21 → g1506 | 138 | yes (front medium) |
| L17 | B06-SH01, B06-SH02 | `mouth-L17.json` | 59.16 → g1775 | 91 | yes (front ECU, then 3q-L) |
| L19 | B06-SH04, B06-SH05 | `mouth-L19.json` | 65.66 → g1970 | 181 | yes (front) |

- **Plate** lines read `plate <id> zoom z top t blur b dim d` as `Plate` in [looks.tsx](../../../src/videos/nat-ep02/looks.tsx) (display width 1080·z, centred on x, top edge at `top`; plates 1440×2560 so height 1920·z). A plate must cover the camera's visible rectangle; where a camera scale below 1 is used the zoom is raised to cover it (stated per shot).
- **Camera** lines read `cam: scale a→b about (x,y) [f0,f1) ease; roll; pan`. One shot-level 2D similarity transform over world layers (brief: transform owner); `PhotoAnimal`'s own `push-in` is not used. Pans apply parallax (plate 0.4, subject 1.0, foreground 1.15). **D3: a prop that rests on a plate feature (cubes on the rock, the log or the ground) rides the plate factor 0.4** (R1 said 1.0, which slides it off the rock under a pan); a cube floating near the lens rides 1.15; a cube beside the wombat's paws in a shot with a scale-only camera rides 1.0 (no pan, so no mismatch). Captions, stickers and the channel mark are screen-locked.
- **Punch** = camera scale ×(1 + p) over 4 frames, `easeOutCubic`, held to the shot end, about the named point (NE02). Default p = 0.12; on the final line's "ไม่มีมุม" the held scale is the shot's last frame. A **card punch** (card shots: the card is a screen-locked sticker) = card scale ×1.05 about the card centre over 4 f, held.
- **Idle** on every wombat = kit motion `idle` (breathing) unless stated.
- **Captions** ([brief: Captions](brief.md#captions), NE05): one script unit at a time, `preset 'outline'`, `bottomEdgeY 620`, scale 1.4; each unit pops 0.85 → 1.08 → 1.00 over 6 frames at its first frame, hard swap to the next unit, no exit animation. Ranges are on the **composition clock** `g` and cross cuts (a unit's range is [its onset, next unit onset); the last unit of a line ends at line end + 8 f or the shot's last frame, whichever is first). **Line onsets are measured** (`measure.json` `start` × 30, rounded); **unit onsets** come from the silence analysis (a pause of ≥ 0.25 s is a hard boundary) and a syllable-proportional split inside each voiced stretch; L01 u2/u3 are the approved look frame's 23 and 54. They are estimates (±0.15–0.2 s); Editor confirms by ear (L05, L18 and L19 u5–u6 are the least certain).
- **Stickers** (VD06–VD10): die-cut like EP01 (flat fill `#ffd23f`, text `#2b1a12` Noto Sans Thai 800, white 10 px border, radius 28, shadow `0 10 22 rgba(0,0,0,.45)`); **land** = scale 0 → 1.15 → 1.00 over 6 f with rotation −14° → the set angle. Gut card, tapes, trophy, silhouettes, sign, arrow, sparkle and dirt are drawn in code. Top edge of any sticker never above y 640.
- **Pop** (cubes, trophy) = scale 0 → 1.15 → 1.00 over 6 f, `easeOutBack`, dropping 24 px onto the contact line.
- **Whip** (VD12; EP01 spec): 8 frames centred on the cut: outgoing last 4 f rotate 0 → +8°, scale 1.00 → 1.25, directional blur 0 → 24 px; incoming first 4 f rotate −8° → 0, scale 1.25 → 1.00, blur 24 → 0. World layers only.
- **Shot clock** `l` = frames from the shot's first frame; `g` = composition frame. Ranges are half-open `[start, endExclusive)`.
- **Sound** (brief: [Sound direction](brief.md#sound-direction)): every cue is `NEEDS-GEN` (library not searched; Ton may substitute a file that fits the description). Cue frames are `l` with the composition frame `g` in brackets; Ton's cue sheet works from `g`. Music ducks under both voices throughout (`duckUnderNarration`).
- **Pre-handoff projection check:** no world-space or 3D shot exists (orthographic 2D layers, VD01), so `shot-projection.py` does not apply; each block records the lead's size and the caption-band clearance (no eye, sticker or digit in y 300–620; wombat real eyes and googlies at y ≥ 690 at the worst camera frame; nothing essential below y 1620).

| Asset / capability | Owner path + revision | Status | Consumers / gap |
| --- | --- | --- | --- |
| `wombat` front / 3q-L / side-L (+ `face`, unused) with eye, mouth, ground anchors | `src/photo/kit/animals.json` (uncommitted, Codex phase 1, user "ใช้ได้" 3 Dec) | exists-unintegrated (kit entry; `front` in the look frames) | all wombat shots |
| `scat-cube-a/b/c` 3q-L | same | exists-unintegrated | B00, B01, B04, B05, B06-SH04/05 |
| Plates `bush-burrow-dusk`, `rock-ledge-day` (1440×2560) | `src/photo/kit/plates.json` | exists-unintegrated (used in the look frames) | burrow shots; B04 |
| `wombat-dig` side-L (plain ID, `baseId` `wombat`) | image-order Phase 2 (user ordered 3 Dec; held for the look lock, now released by R2) | existing-integrated at the draft cut: B06-SH03 uses the delivered `wombat-dig` image (no longer the fallback; Editor W5.3 4 Dec 2026) | B06-SH03 only |
| `PhotoShot`, `Plate`, `WorldLayer`, `CaptionUnits`, `whip`, `Sticker`, `PropOnAnchor`, `roll.ts` `stepBob`, `GooglyEyes`, `motion.ts` | `src/photo/kit/*.tsx` @ `da520bf0` | existing-integrated (consumer NAT-EP01) | all |
| `TalkingMouth` + `mouth-envelope.mjs`; per-eye `FaceRig` | `src/photo/kit/TalkingMouth.tsx`, `src/videos/nat-ep02/looks.tsx` | exists-unintegrated; **spike PASS on wombat `front` ECU (L01)**; `3q-L` anchor untested | 8 wombat lines |
| Gut card (tube, lump → cube morph, bands, squeeze, droplets, dry state); yellow and pink tapes; curved arrow draw; trophy, silhouettes, sign, sparkle icons; dirt particles; pile pop; blur on a subject layer; camera roll | — (`LF-GUT` is a static schematic only) | missing (new code) | see [Boss build list](#boss-build-list) |

Findings: none apply (brief: Dev findings). Fallbacks: brief VD02–VD10 plus those written per shot. The rows' `build` fields are the R1 ones (they still say `wombat face`); the **Build lines below supersede them** (D1: `front`).

## Shot map

| Shot | Beat | Range `g` [start, end) | Len | VO lines · units / claims |
| --- | --- | --- | --- | --- |
| B00-SH01 | B00 | [0, 84) | 2.80 s | L01 u1–3 · — |
| B01-SH01 | B01 | [84, 121) | 1.23 s | L02 u1 · F1 |
| B01-SH02 | B01 | [121, 209) | 2.93 s | L02 u2–4 · F1 |
| B01-SH03 | B01 | [209, 302) | 3.10 s | L03 u1–3 · F1 |
| B01-SH04 | B01 | [302, 426) | 4.13 s | L05 u1–4 · F2 |
| B02-SH01 | B02 | [426, 519) | 3.10 s | L06 u1–3 · F3 |
| B02-SH02 | B02 | [519, 644) | 4.17 s | L07 u1–4 · F3 |
| B02-SH03 | B02 | [644, 768) | 4.13 s | L08 u1–4 · F3 |
| B02-SH04 | B02 | [768, 829) | 2.03 s | L08 u5–6 · F3 |
| B03-SH01 | B03 | [829, 909) | 2.67 s | L09 u1–2 · SRC01 |
| B03-SH02 | B03 | [909, 1000) | 3.03 s | L09 u3–5 · SRC01 |
| B03-SH03 | B03 | [1000, 1117) | 3.90 s | L10 u1–4 · F3b |
| B04-SH01 | B04 | [1117, 1201) | 2.80 s | L11 u1–2 · F4 |
| B04-SH02 | B04 | [1201, 1280) | 2.63 s | L11 u3–5 · F4 |
| B04-SH03 | B04 | [1280, 1397) | 3.90 s | L12 u1–4 · F4 |
| B04-SH04 | B04 | [1397, 1505) | 3.60 s | L13 u1–4 · F5 |
| B05-SH01 | B05 | [1505, 1646) | 4.70 s | L15 u1–4 · F7 |
| B05-SH02 | B05 | [1646, 1773) | 4.23 s | L16 u1–2 · F7 |
| B06-SH01 | B06 | [1773, 1795) | 0.73 s | L17 u1 (+ u2 from g1787) · F6 |
| B06-SH02 | B06 | [1795, 1867) | 2.40 s | L17 u2–4 · F6 |
| B06-SH03 | B06 | [1867, 1968) | 3.37 s | L18 u1–4 · F6b |
| B06-SH04 | B06 | [1968, 2054) | 2.87 s | L19 u1–2 · — |
| B06-SH05 | B06 | [2054, 2182) | 4.27 s | L19 u3–6 + hold · — |

Cut rule used (as EP01): a cut sits 3 frames before the next line's measured onset (picture leads the voice); for a mid-line split, 2 frames before the unit onset (B01-SH01/SH02, B02-SH03/SH04, B03-SH01/SH02, B04-SH01/SH02 = g121, g768, g909, g1201 — B04-SH01/SH02 at "ฉันวางไว้" after the measured pause); the whip centres are the two cuts g426 and g1773. **Two exceptions, both a timing fact of the read:** (1) B06-SH01 holds 22 f, not 12: Leda reads "อ้อ…" in 0.35 s, so the cut to B06-SH02 waits for the "กระ|เป๋า" closure at g1795 (22 f is also EP01's shortest shot; a 12 f shot would be two whip frames and a blink); (2) B01-SH01 is 37 f because "นี่คือวอมแบต…" is 0.8 s with a 0.4 s pause. Median shot 3.1 s (93 f), longest 4.70 s (B05-SH01, 141 f: a candidate to split at "อิกโนเบล" g1581 if the draft feels slow; not done, the user passed the one-shot row).

## Boss build list

What Boss builds before Editor assembles (W5.2). Owner module: `src/videos/nat-ep02/` (shots and episode-only icons, as `nat-ep01`); reusable pieces may go to `src/photo/kit/` at Boss's call. Interfaces are Boss's; the values each shot needs are in its block. Suggested batches (hard shots by shared code; coordinator batches by the `Build:` lines): **A** B00-SH01, B01-SH01..SH04 (burrow front: port `Burrow`/`FaceRig` from `looks.tsx`, mouth envelopes L03/L05, pile pop, sparkle); **B** B02-SH01..SH04 and B03-SH03 (one gut-card component: `Gut` in `looks.tsx` is the static end state); **C** B03-SH01/SH02 (3q-L mouth, two tapes); **D** B04-SH01..SH04 (rock; walk; cube tip); **E** B05-SH01/SH02 (trophy, silhouettes); **F** B06-SH01..SH05 (whip, arrow, dig, close).

1. **Episode shot kit on `PhotoShot`** (existing): camera keys incl. **roll** (B04-SH04: `camera.ts` has no roll key in the EP01 spec; add `roll` to the shot camera, small) and scale < 1 (B03-SH02, B05-SH02).
2. **`FaceRig` + mouth driver** (exists in `looks.tsx`): move into the episode module; per-line envelope lookup by `g − file_on`; `open × 0.8`.
3. **Gut card** (missing): one component with a keyed state per shot: lump travels the tube path (`TUBE` in `looks.tsx`) and morphs round → cube as a rounded-rect corner-radius tween (50% → 18%, never a free shape, so it cannot read as an exit); banded end with stiff/soft bands (`BANDS`); wall squeeze pulses; corner firm-up (18% → 12%); droplets; dry state (cube `#7a5638` → `#a8865f` + crackle lines); card-zoom transform (B02-SH03); deterministic functions of the frame.
4. **Tapes** (missing): yellow body tape with tab "1" (rides the subject layer); pink gut tape on a polyline of switchback rows with constant tick spacing; markers by path length (B03-SH01/SH02).
5. **Arrow draw** (missing): curved sticker path drawn by length with an arrowhead (B06-SH02, small copies in B06-SH03/SH04).
6. **Particles** (missing): seeded dirt spray (B06-SH03); pile pop (B01-SH04): positions and times from the frame index.
7. **Small icons** (missing): sparkle, trophy, two silhouettes with clipboards, paw-print sign on a stick (all `Sticker` children).
8. **Walk** (existing parts): slide + `stepBob` on a `side-L` cutout (B04-SH01).
9. **Blur on a subject layer** (missing, small): B01-SH02 wombat 8 px.
10. **Caption per-unit pop** (existing in `CaptionUnits`): the units below are global `g`; convert to shot-local `from`/`until`.

**Smallest spike first:** B03-SH01 (the untested `3q-L` mouth anchor at s 0.316 with scale 1.6; acceptance: on a `qa-sheet.sh` sheet of 8 frames the closed mouth reads at 270 px tiles, open visemes stay inside the muzzle, glued within 0.1 × anchor w), then B06-SH03 (dig pose or fallback) and the B02 card.

## Shot blocks

### B00-SH01 — Hook: the dice that is poop (LF-BURROW)

Range: `g` [0, 84), 84 f.
Direction: frame 0 = LF-BURROW (approved): wombat ECU, googly eyes crossed down at a tan cube floating under her chin, hook caption on. Lead: head ≈ 93% W; googly radius 81 px (D2).
Staging (from `looks.tsx` `Burrow`, `BURROW`): plate `bush-burrow-dusk` zoom 1.1 top −200 blur 10. `wombat` **front** s 1.0, eye-mid at (540, 820), idle, no shadow; googly k 2.8, two instances. `scat-cube-a` width 240, centre (540, 1440), factor 1.15, bob ±6 px at 0.8 Hz.
Camera: cam: scale 1.00→1.05 about (540,900) [0,84) linear; punch +0.12 at l54 about (540,900) (held).
Eyes and mouth: cross-eye from l0; snap to look (0,0) over 3 f at **l54** (`easeOutCubic`); slow blink l66–78; mood `bored` from l72, look held at the lens (smug). Mouth: L01 (`mouth-L01.json`, idx = g), speaking l2–l81, scale 1.0, `open` × 0.8.
VO + captions: L01 (wombat), onset g2. "นี่ไม่ใช่" [0, 23) · "ลูกเต๋านะ…" [23, 54) · "อึฉันเอง" [54, 84).
Sound: music theme starts at l0 (warm cheeky pizzicato + tuba, woodblock, ~100 BPM, mid energy); burrow ambience low (soft eucalyptus breeze, faint evening insects). Cue l0 (g0): wooden dice clack, 0.2 s, dry and close: the cube appears. Cue l54 (g54): soft boing, 0.25 s: pupils snap. `NEEDS-GEN`. Mix intent: hit at l0, hit at l54.
Cut: hard at g84.
Build: hard — new animal face + TalkingMouth on the wombat + cross-eye (two `GooglyEyes`); start from `src/videos/nat-ep02/looks.tsx` (`Burrow`, `FaceRig`), `src/photo/kit/{PhotoShot,GooglyEyes,TalkingMouth,PropOnAnchor}.tsx`; cast: `wombat front` (idle, eyes cross-down → lens → bored, TalkingMouth), `scat-cube-a` floating ×2.5, plate `bush-burrow-dusk` blur 10.
Entry → exit: g0 cube under chin, eyes down, caption "นี่ไม่ใช่" → g83 smug half-lid at lens, camera ≈ 1.05 × 1.12.
Acceptance: g0 face + cube + caption on, no face feature in y 300–620 (only forehead fur and ears); googly top edge ≥ y 715 at l57+; closed mouth readable at l48; mouth glued within 0.1 × 238 through push and punch (the spike's three criteria).

### B01-SH01 — "นี่คือวอมแบต…" (the name shot)

Range: `g` [84, 121), 37 f.
Direction: front medium at the burrow, the same setup returns in B01-SH04 and B05 (home turf). Lead: wombat ≈ 50% H, 83% W (front s 0.50).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` front s 0.50, eye-mid (500, 830) (floor ≈ 1568, her paws on the ground left of the burrow), idle; googly k 3.6 (r ≈ 52 px, top ≈ y 778), mood `bored`, look (0,0) from l0. `scat-cube-b` on the ground before the front paws, width 72, centre x 560, floor y 1610, factor 1.0 (≈1.2 × real: cube side ≈ 0.12 × head width).
Camera: cam: scale 1.00→1.04 about (540,1000) [84,121) `easeInOutSine`.
Eyes and mouth: no mouth (narrator line; she reacts, mouth closed).
VO + captions: L02 u1 (Kore), onset g87. "นี่คือวอมแบต…" [87, 123).
Sound: music lighter (theme continues under the narrator, no new cue); burrow breeze up a little. No SFX. Mix intent: release.
Cut: hard at g121 (2 f before "และใช่").
Build: easy — kit placement of cutouts on a plate; start from `src/photo/kit/PhotoShot.tsx`, `src/videos/nat-ep01/` shot pattern; cast: `wombat front` (idle, eyes bored), `scat-cube-b` on ground ×1.2, plate `bush-burrow-dusk`.
Entry → exit: g84 wombat standing, camera 1.00 → g120 camera 1.04.
Acceptance: eyes (real and googly) y ≥ 690; wombat's front paws on the ground with the cube before them; no part of the wombat's face in y 300–620.

### B01-SH02 — "และใช่ อึของมัน เหลี่ยมจริงๆ" (cube macro)

Range: `g` [121, 209), 88 f.
Direction: low, near-ground insert; the cube fills the middle, the wombat is a soft shape behind. Lead: cube width 330 px (≈ 31% W, ≈ 17% H), punch on "เหลี่ยมจริงๆ".
Staging: plate `bush-burrow-dusk` zoom 1.3 top −640 blur 6 (a leaf-litter close-up of the ground; Boss may lower `top` to find the ground band). `wombat` front s 0.42 behind, eye-mid (600, 880) (floor ≈ 1500), subject layer **blur 8 px** (googlies included), googly k 3.6 (r ≈ 44 px, top ≈ 836), mood `normal`, look (0, 0.2). `scat-cube-a` width 330, centre x 560, floor y 1500 (height ≈ 347, top ≈ 1153), sharp, factor 1.0, contact shadow.
Camera: cam: scale 1.00→1.04 about (560,1300) [0,88) linear; punch +0.12 at l57 about (560,1300).
Eyes and mouth: no mouth.
VO + captions: L02 u2–4. "และใช่" [123, 151) · "อึของมัน" [151, 178) · "เหลี่ยมจริงๆ" [178, 209).
Sound: continues. Cue l57 (g178): small wooden block "tok", 0.2 s, dry: the cube is real. `NEEDS-GEN`. Mix intent: hit at l57.
Cut: hard at g209.
Build: easy — prop insert on a plate; start from `src/photo/kit/PhotoShot.tsx` (subject-layer blur is a small new style prop); cast: `scat-cube-a` ≈ 31% W, `wombat front` blurred behind, plate `bush-burrow-dusk`.
Entry → exit: cube large and still, camera 1.00 → 1.04 × 1.12 after l57.
Acceptance: cube rounded corners visible, matte, no pips; cube top edge ≥ y 1100 (clear of the caption band); the wombat's blur reads as depth, her eyes y ≥ 690.

### B01-SH03 — "เหลี่ยมแต่ มุมมนนะ… ไม่บาดใคร" (face close, sparkle)

Range: `g` [209, 302), 93 f.
Direction: ECU-ish front, she talks to the lens; the cube floats lower right and a sparkle blinks on one rounded corner on "มุมมน". Lead: head ≈ 88% W (front s 0.95).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 10. `wombat` **front** s 0.95, eye-mid (540, 810), idle; googly k 2.8 (r ≈ 77 px; worst camera frame centre ≈ 792, top ≈ 700 ≥ 690), per-eye look (0,0). `scat-cube-c` floating, width 230, centre (820, 1500), factor 1.15, bob ±6 px at 0.8 Hz. Sparkle sticker (four-point star, white with `#ffd23f` core, 70 px) on the cube's top-right rounded corner ≈ (915, 1395): blinks once at **l37** (scale 0 → 1.2 → 0 over 8 f).
Camera: cam: scale 1.00→1.04 about (540,900) [0,93) linear; punch +0.12 at l63 (g272) about (540,900).
Eyes and mouth: mood `normal` until l63, then `bored` (smug on "ไม่บาดใคร"). Mouth: L03 (`mouth-L03.json`, idx = g − 211), scale 1.0, `open` × 0.8.
VO + captions: L03 (Leda), onset g212. "เหลี่ยมแต่" [212, 238) · "มุมมนนะ…" [238, 272) · "ไม่บาดใคร" [272, 302).
Sound: theme continues, light. Cue l37 (g246): small clear glass "ting", 0.4 s, high and bright, close: the corner is rounded. `NEEDS-GEN`. Mix intent: hit at l37.
Cut: hard at g302.
Build: hard — TalkingMouth on the front view + sparkle icon; start from `src/videos/nat-ep02/looks.tsx` (`FaceRig`), `src/photo/kit/{TalkingMouth,GooglyEyes,Stickers}.tsx`; cast: `wombat front` (idle, eyes normal → bored, TalkingMouth), `scat-cube-c` floating; new: sparkle sticker icon.
Entry → exit: g209 face, cube lower right, caption "เหลี่ยมแต่" at g212 → g301 smug, camera 1.04 × 1.12.
Acceptance: no face feature in y 300–620; googly top ≥ 690 at l63+; the sparkle sits on a corner of the cube, not on the fur.

### B01-SH04 — "แล้ววันนึง ฉันอึ… ราว 80 ถึง 100 ก้อน" (the pile)

Range: `g` [302, 426), 124 f.
Direction: the B01-SH01 front medium again; cubes pop onto the ground around her paws one every 3 frames until a pile forms; last pop and punch on "100 ก้อน". The pile is not a count (no number on screen beyond the caption). Lead: wombat as B01-SH01.
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` front s 0.50, eye-mid (500, 830), idle; googly k 3.6, mood `normal`. **Pile:** 18 pops, pop k at g = 359 + 3k (k = 0…17; last at **g410**, l108), cubes cycle a, b, c, display width 64–84 px (k mod 3 → 68, 76, 84), factor 1.0, positions seeded by k: x = 540 + 270·sin(2.4 k), floor y = 1572 + 9·(k mod 5) − 12·floor(k / 9) (stays in y 1560–1615), later cubes in front of earlier ones; each lands with the Pop (24 px drop). The B01-SH01 cube stays at (560, 1610).
Camera: cam: scale 1.00→1.05 about (540,1000) [0,124) `easeInOutSine`; punch +0.12 at l108 about (540,1000) (about (540,1300) would lift the googly top to y 686 < 690).
Eyes and mouth: **count-rhythm pupils:** on every third pop (k = 2, 5, 8, 11, 14, 17 → g365, 374, 383, 392, 401, 410) the pupils jump: look y −0.6 → 0 over 3 f, x alternating +0.3 / −0.3. Mouth: L05 (`mouth-L05.json`, idx = g − 304), scale 1.0, `open` × 0.8.
VO + captions: L05 (Leda), onset g305. "แล้ววันนึง" [305, 343) · "ฉันอึ…" [343, 359) · "ราว 80" [359, 383) · "ถึง 100 ก้อน" [383, 426). (Estimated: the "ราว" syllable lands inside u2's stretch; u3 onset g359 is the first pop.)
Sound: theme continues. Cues from l57 (g359) to l108 (g410): tick counter, a soft clicking riser that speeds up (one tick per pop, 0.05 s each, rising pitch), close and dry; l108: round bubble pop, 0.15 s: the 100th. `NEEDS-GEN`. Mix intent: lift to l108, hit.
Cut: hard at g426 → **whip** into B02-SH01 (this shot's last 4 f, g422–426, take the outgoing whip).
Build: hard — TalkingMouth on the front view + pile pop of 18 cube duplicates (new code); start from `src/photo/kit/{PhotoShot,TalkingMouth,GooglyEyes}.tsx`, `looks.tsx`; cast: `wombat front` (idle, eyes normal with count-rhythm pupil jumps, TalkingMouth), `scat-cube-a/b/c` duplicated on the ground, plate `bush-burrow-dusk`.
Entry → exit: g302 front medium, one cube before her paws → g425 pile of 18 + 1 around the paws, camera 1.05 × 1.12.
Acceptance: pile stays in y 1560–1620; the 18th pop at g410 ±1 with the punch; no digit on screen.

### B02-SH01 — Whip: "ที่แปลกกว่านั้น… ก้นมัน ไม่ใช่คนปั้นนะ" (the gut card pops on)

Range: `g` [426, 519), 93 f.
Direction: **whip in** (cut g426). Side-L medium, she faces left; a die-cut gut sticker pops over her belly (not the rump); her eyes look down at it. Lead: wombat ≈ 75% W (side-L s 0.40, width 819).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` **side-L** s 0.40, eye at (252, 1170) (left edge x ≈ 130, floor y 1500), idle; googly k 5 (r ≈ 46 px). **Gut sticker:** a cartoon tube icon (pink coil with a banded end, a small cube inside), ≈ 300×220 px, glued to the wombat's `P` space at the belly point (estimate: PNG (1000, 760) → S (530, 1306); Boss measures the belly mid-point on the cutout); lands at **l8** (g434) with the sticker Land, final angle −4°.
Camera: cam: scale 1.00→1.05 about (540,1300) [0,93) linear; whip over g422–430 (outgoing from B01-SH04, incoming here).
Eyes and mouth: mood `normal`; look (−0.4, 0.1) walking-forward until l12, then look down-and-back (0.3, 0.8) toward the card from l12 (hold). No mouth (narrator).
VO + captions: L06 (Kore), onset g429. "ที่แปลกกว่านั้น…" [429, 468) · "ก้นมัน" [468, 483) · "ไม่ใช่คนปั้นนะ" [483, 519); punch on "ไม่ใช่คนปั้น" at l57 (g483) about (530,1306).
Sound: music drops to a curious low pluck (no tuba) at l0; whoosh over the whip from g422 (0.3 s). Cue l8 (g434): soft boing, 0.25 s: the sticker lands. `NEEDS-GEN`. Mix intent: drop at l0, hit at l8.
Cut: hard at g519.
Build: hard — new animated gut-card icon glued to the side view + whip; start from `src/photo/kit/{PhotoShot,Stickers,camera}.ts(x)` (whip), `looks.tsx` `GutCard` for the tube geometry; cast: `wombat side-L` (idle, eyes look down), new: gut card sticker.
Entry → exit: g426 whip blur, wombat side-L, no card → g518 card on the belly, camera 1.05 × 1.12.
Acceptance: card on the belly (between the front and hind legs), not on the rump; her real eye and googly at y ≥ 690 (≈ 1170); the card is a drawn icon (no anatomy realism, no exit); sticker top edge ≥ y 640.

### B02-SH02 — "ลำไส้ช่วงท้าย… ปั้นให้เป็นเหลี่ยม ตั้งแต่ ยังอยู่ข้างใน" (LF-GUT)

Range: `g` [519, 644), 125 f.
Direction: the card fills the frame on a blurred, dimmed burrow plate: a coiled tube; a soft round lump travels it and squares up into a rounded cube **in the banded end segment**, then stops still inside; her face peeks in at the lower right. The tube's ends are cropped by the card edge, never an opening. Lead: card 940×1050 px.
Staging (from `looks.tsx` `GutCard`, D5): plate `bush-burrow-dusk` zoom 1.1 top −200 blur 14 dim 0.25, drift 20 px/s left. Card (screen-locked sticker) x 70, y 650, w 940, h 1050, cream `#fff4e0`, white 10 px border, radius 40, shadow; tube path `TUBE` (stroke `#8a4b45` 112 / fill `#f0b7ad` 96), banded end y 1440 (10 bands, stiff `#c4706a`, soft `#f6d3cc`), band edges `#8a4b45` 8 px, cube icon 72 px `#7a5638` with `#4f3622` outline at (330, 1440). **Lump:** round icon (radius 50% of 72 px, same fill) enters the tube start (cropped above the card) at **l6** (g525), travels the path to the banded end at **l48** (g567) `easeInOutSine`; **morph** corner radius 50% → 18% over l48–l60 (g567–g579); at rest from g579. **Peek:** `wombat` front s 0.36, eye-mid (880, 1470) (head ≈ 330 px ≈ 31% W; body runs off the frame bottom), slides up 18 px and lands at **l12** (g531) over 6 f; googly k 3.2, per-eye look (−0.85, −0.3) up-left at the card, mood `normal` (wide).
Camera: none for world layers (plate drift only). Card punch at l109 (g628, "ข้างใน"): card scale ×1.05 over 4 f, held.
Eyes and mouth: wide eyes on the card; no mouth (narrator).
VO + captions: L07 (Kore), onset g522. "ลำไส้ช่วงท้าย…" [522, 567) · "ปั้นให้เป็นเหลี่ยม" [567, 602) · "ตั้งแต่" [602, 615) · "ยังอยู่ข้างใน" [615, 644).
Sound: low pluck continues, no ambience. Cue l48 (g567): soft squish, 0.4 s, rubbery and close, labelled effect (never a gut sound claim); l58 (g577): small wooden "tok", 0.2 s: the cube sets. `NEEDS-GEN`. Mix intent: lift at l48, hit at l58.
Cut: hard at g644.
Build: hard — new animated gut card (lump → cube morph inside the banded end); start from `looks.tsx` `GutCard`/`Gut`, `src/photo/kit/{PhotoShot,Stickers,GooglyEyes}.tsx`; cast: `wombat front` peek (idle, eyes wide, no mouth); new: gut card animation; plate `bush-burrow-dusk` blur 14 dim 0.25.
Entry → exit: g519 card with empty tube, no peek → g643 rounded cube at rest in the banded end, peek at lower right.
Acceptance: the lump is never beyond the banded end's edge; the cube is stationary from g579; the card top ≥ y 640; peek eyes y ≥ 1250; no number or percentage on the card; end state matches the LF-GUT still.

### B02-SH03 — "นักวิจัยคิดว่า… ผนังลำไส้ แข็งบ้าง นิ่มบ้าง…" (bands)

Range: `g` [644, 768), 124 f.
Direction: closer on the banded segment of the same card: stiff bands darken, soft bands lighten, the researchers' account, hedge in the caption. Card only.
Staging: same card and plate as B02-SH02 (blur 14 dim 0.25). Card group transform: scale 1.00 → 1.60 about (330, 1440), then the banded centre shifted to screen (540, 1250) (translate (+210, −190)) over l0–l30 `easeInOutCubic`, then a slow creep 1.60 → 1.65 to the shot end. Peek: absent. Bands: **stiff** bands darken `#c4706a` → `#9a4742` at **l68** (g712, "แข็งบ้าง") over 6 f, held; **soft** bands lighten `#f6d3cc` → `#fff0eb` at **l91** (g735, "นิ่มบ้าง") over 6 f, held. No percentage or label.
Camera: none (card transform above).
Eyes and mouth: none (cast: card only).
VO + captions: L08 u1–4 (Kore), onset g647. "นักวิจัยคิดว่า…" [647, 683) · "ผนังลำไส้" [683, 712) · "แข็งบ้าง" [712, 735) · "นิ่มบ้าง…" [735, 770) (the next unit starts in the next shot).
Sound: low pluck continues, no ambience; no cue (the picture carries the bands). Mix intent: hold.
Cut: hard at g768 (2 f before "พอบีบตัว").
Build: hard — same gut card, zoom and band animation; start from the B02-SH02 card component; cast: none; new: banded wall states.
Entry → exit: g644 full card, cube at rest → g767 close on the banded end, stiff bands dark, soft bands light.
Acceptance: the cube stays inside the tube (never at an edge); bands alternate; nothing in y 300–620 except the caption; no "นักวิจัยคิดว่า" omitted from the caption (hedge carried by the words).

### B02-SH04 — "พอบีบตัว ก็เกิดมุม" (squeeze)

Range: `g` [768, 829), 61 f.
Direction: the bands squeeze in turn in three pulses; the cube's corners firm up on "เกิดมุม" (still rounded) with a punch and a "tok"; her face peeks in at the lower right, wide eyes, then nods.
Staging: same card state as B02-SH03 end (scale 1.65), plate as above. **Squeeze pulses** j = 0, 1, 2 start at **l6, l15, l24** (g774, 783, 792): a window three bands wide runs along the banded end from left to right over 12 f, tube thickness × 0.78 inside the window. **Corner firm-up** at **l33** (g801): cube corner radius 18% → 12% over 4 f + card punch (×1.05 about the card centre, held). **Peek:** front s 0.36, eye-mid (880, 1470), pops in at **l10** (g778) sliding up 18 px; googly k 3.2 look (−0.85, −0.3), mood `normal`; **nod** at **l37** (g805) and **l45** (g813): peek y +12 px over 4 f and back over 4 f.
Camera: none.
Eyes and mouth: wide → nod; no mouth.
VO + captions: L08 u5–6 (Kore). "พอบีบตัว" [770, 801) · "ก็เกิดมุม" [801, 829).
Sound: low pluck continues. Cues l6 / l15 / l24 (g774 / 783 / 792): three rubbery squeezes, 0.3 s each, soft and close; l33 (g801): small wooden "tok", 0.2 s. `NEEDS-GEN`. Mix intent: lift per pulse, hit at l33.
Cut: hard at g829 (to the 3q-L talking shot; music returns proud there).
Build: hard — gut card squeeze + corner firm-up; start from the B02-SH02 card component and `src/photo/kit/GooglyEyes.tsx`; cast: `wombat front` peek (eyes wide → nod); new: squeeze pulses.
Entry → exit: g768 banded end, cube rounded, no peek → g828 cube corners firmer (radius 12%), peek nodding.
Acceptance: corner radius never below 10% (no sharp corners); three pulses at g774 ±1 / 783 / 792; the cube does not leave the tube.

### B03-SH01 — "แถมตัวฉัน ยาวแค่เมตรเดียว…" (the 1 m tape)

Range: `g` [829, 909), 80 f.
Direction: 3q-L medium, head left, she talks to the lens; a yellow tape runs along her flank from nose to rump and ends in a tab "1" on "เมตรเดียว". Lead: wombat ≈ 60% W (3q-L s 0.316, width 647, height 633).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` **3q-L** s 0.316, left edge x 120, floor y 1500 → near eye (313, 1046), far eye (184, 1041), mouth (210, 1158); idle; googly k 5 (near r ≈ 53 px, far r ≈ 27 px), mood `normal`, look (0,0). **Yellow tape** (`#ffd23f`, black ticks every 0.1 m, 44 px thick, rides the subject layer): runs along the lower flank line from the nose tip to the rump tip (estimate S (130,1190) → (735,1250); Boss picks both points on the cutout); its length **D1** (≈ 615 px) is "1 m" and the unit of B03-SH02's gut tape. Draw over **l42–l54** (g871–883) from the nose; tab "1" (die-cut digit sticker, Noto Sans Thai 800) pops at the rump end at **l54** (g883, "เมตรเดียว").
Camera: cam: scale 1.00→1.04 about (400,1100) [0,80) linear.
Eyes and mouth: mouth L09 (`mouth-L09.json`, idx = g − 830), scale 1.6, `open` × 0.8.
VO + captions: L09 (Leda), onset g832. "แถมตัวฉัน" [832, 866) · "ยาวแค่เมตรเดียว…" [866, 911).
Sound: music back up, proud and cheeky, at l0 (g829). Cue l42 (g871): short tape pull, a measuring tape sliding out, 0.4 s, close and dry. `NEEDS-GEN`. Mix intent: lift at l0.
Cut: hard at g909 (to a wider cut of the same view).
Build: hard — TalkingMouth on the 3q-L view + new tape drawn along the body; start from `src/photo/kit/{PhotoShot,TalkingMouth,GooglyEyes}.tsx`, `looks.tsx` `FaceRig` (pass the `3q-L` view); cast: `wombat 3q-L` (idle, eyes normal, TalkingMouth); new: yellow body tape; plate `bush-burrow-dusk`.
Entry → exit: g829 wombat 3q-L, no tape → g908 tape complete with tab "1".
Acceptance: mouth glued to the 3q-L anchor (the spike's untested view; if the closed line vanishes on the fur use the brief's fallback: scale 1.2 + halo stroke); tape ends within 40 px of the nose and rump tips; eyes y ≥ 690; digits only "1".

### B03-SH02 — "แต่ลำไส้ฉัน ยาวราว 6 ถึง 9 เมตร" (the gut tape)

Range: `g` [909, 1000), 91 f.
Direction: wider cut of the same view (the camera is already at 0.80 on the cut; she keeps the left 45%): a pink gut tape shoots out of her belly to the right and folds back in switchback rows; markers "6" and "9" pop as spoken; it stops at 9 with a snap. Lead: wombat ≈ 48% W on screen.
Staging: plate `bush-burrow-dusk` **zoom 1.3 top −290** blur 6 (covers the 0.80 camera: visible x −135…1215, y −275…2125). `wombat` 3q-L as B03-SH01 (same S position; camera moves her to x ≈ 204–723), googly k 6 (wide), mood `normal`. Yellow tape and tab "1" remain on her flank. **Pink gut tape** (`#f0b7ad`, ticks `#8a4b45`, 44 px thick, subject layer) exits the belly point (estimate S (440, 1330)) at **l2** (g911) and runs right to x 1160, then back and forth in rows between x 400 and x 1160, **row pitch 58 px, stacking upward** from y 1330 (rows y 1330, 1272, 1214, 1156, 1098, 1040, 982; about 7.4 rows; her head x < 400 stays clear). **Ratio rule:** tick spacing = D1/10 (the same as the yellow tape); path length to marker "6" = **6.0 × D1**, to "9" = **9.0 × D1** (±5%); Boss computes the polyline from D1 (≈ 615 px: 6 D1 ≈ 3690 px, 9 D1 ≈ 5535 px). **Head position along the path:** 0 → 6 D1 over l2–l59 (g911–968) `easeOutCubic`, then 6 → 9 D1 over l59–l77 (g968–986) `easeOutQuad`, stop. Marker "6" (die-cut digit) pops at **l59** (g968, "หก"); marker "9" at **l77** (g986, "เก้า"); snap: the tape end tab jolts 8 px back and rests.
Camera: cam: scale 0.80 about (540,1100) at l0 (hard widen at the cut), drift 0.80→0.84 [0,91) linear; punch +0.12 at l59 (g968, "6 ถึง 9 เมตร") about (540,1100).
Eyes and mouth: mouth L09 continues (idx = g − 830), scale 1.6, `open` × 0.8.
VO + captions: L09 (Leda). "แต่ลำไส้ฉัน" [911, 948) · "ยาวราว" [948, 968) · "6 ถึง 9 เมตร" [968, 1000).
Sound: one long held tuba note from l0 (proud), under the boast. Cue l2–l77 (g911–986): tape-measure unroll, a zipping rattle that keeps going a beat too long (0.15 s of extra run after the 6 marker), close and dry; l77 (g986): a sharp snap "แป๊ะ", 0.15 s. `NEEDS-GEN`. Mix intent: lift to the snap, hit at l77.
Cut: hard at g1000 (to the gut card; music drops to the low pluck).
Build: hard — switchback gut tape with the ratio rule + TalkingMouth; start from `src/photo/kit/{PhotoShot,TalkingMouth}.tsx`, the B03-SH01 tape; cast: `wombat 3q-L` (idle, eyes wide, TalkingMouth); new: pink gut tape.
Entry → exit: g909 wombat with the yellow tape, no pink → g999 pink tape complete, ends at "9", both markers shown.
Acceptance: measured on the g999 frame: path to "6" = 6.0 × D1 ±5%, to "9" = 9.0 × D1 ±5%, nothing beyond "9"; tape rows in y ≥ 700 and x ≤ 1215 (on screen y ≥ 828); no tape over her eyes or mouth; digits only "6", "9"; her real eyes y ≥ 690.

### B03-SH03 — "ลำไส้เลย ดูดน้ำออกไปเยอะ… อึเลย แห้งแข็ง" (droplets, dry)

Range: `g` [1000, 1117), 117 f.
Direction: back to the gut card (full view, as B02-SH02); blue droplets ooze out of the tube walls along its whole length; the cube at the end lightens to a dry look and cracks finely on "แห้งแข็ง". The cube was already square: never show drying making the shape. Peek at lower right.
Staging: plate and card as B02-SH02 (blur 14 dim 0.25, card x 70 y 650 w 940 h 1050, card scale 1.00, cube rounded at rest at (330, 1440) with corner radius 18%). **Droplets:** 28 droplets (`#6ec1ea`, 14–22 px teardrops) seeded by index, spawn on the tube wall outline at points along the path from **l28** (g1028, "ดูดน้ำ") to **l75**, each grows 6 f, falls 40 px with gravity over 20 f and fades; none leaves the card clip. **Dry state:** cube fill `#7a5638` → `#a8865f` over l64–l78 (g1064–1078), fine crackle lines (2–3 hairlines `#4f3622` 3 px) appear at **l78** (g1078, "แห้งแข็ง") with a card punch (×1.05, held). **Peek:** front s 0.36, eye-mid (880, 1470), pops in at l10 (g1010) as in B02-SH04, googly k 3.2 look (−0.85,−0.3); mood `normal` until l64, then `bored` (satisfied half-lid).
Camera: none (card layer; plate drift 20 px/s).
Eyes and mouth: no mouth.
VO + captions: L10 (Kore), onset g1003. "ลำไส้เลย" [1003, 1028) · "ดูดน้ำออกไปเยอะ…" [1028, 1064) · "อึเลย" [1064, 1078) · "แห้งแข็ง" [1078, 1117).
Sound: low pluck, no ambience. Cues l10–l75 (g1010–1075): about six tiny water drips, soft and spaced, 0.1 s each; l78 (g1078): a dry crisp crackle-"tok", 0.3 s. `NEEDS-GEN`. Mix intent: hold, hit at l78.
Cut: hard at g1117 (music back, mid energy, rock ambience).
Build: hard — gut card droplets + dry state; start from the B02-SH02 card component; cast: `wombat front` peek (eyes normal → bored half-lid); new: droplets, dry texture.
Entry → exit: g1000 card with the rounded cube at the tube end, no droplets → g1116 cube light and cracked, droplets fading.
Acceptance: the cube's corner radius is unchanged by drying (18%); no calendar or day count; no droplet leaves the card; peek eyes y ≥ 1250.

### B04-SH01 — "ฉันไม่ได้ อึทิ้งขว้างนะ…" (walk to the rock)

Range: `g` [1117, 1201), 84 f.
Direction: side-L wide at the rock ledge in late-afternoon light; she walks from right to left past the base of the boulder and glances at the lens on "อึทิ้งขว้างนะ". Voice-over (L11 on `side-L`: no mouth anchor). Lead: wombat ≈ 40% W (side-L s 0.211, width 430, height 277).
Staging: plate `rock-ledge-day` zoom 1.15 top 0 blur 0 (LF-ROCK plate settings; boulder right of centre, log lower left). `wombat` **side-L** s 0.211, floor y ≈ 1450 (Boss aligns the feet to the plate's ground band at the boulder's base), eye x **640 → 472** over l0–l83 (slide 2 px/f = 60 px/s, leftward), eye y ≈ 1276; **step bob** 2.5 px at 4 Hz (`stepBob`); idle; googly k 7 (r ≈ 34 px), mood `normal`, look (−0.6, 0) (walking direction) until **l28** (g1145), then look (0,0) over 3 f (side-eye to the lens), mood `normal` held. No cubes yet.
Camera: cam: scale 1.00→1.04 about (540,1000) [0,84) linear.
Eyes and mouth: no mouth drawn (voice-over).
VO + captions: L11 (Leda), onset g1120. "ฉันไม่ได้" [1120, 1145) · "อึทิ้งขว้างนะ…" [1145, 1203) (continues into the next shot).
Sound: music back at mid energy at l0; ambience changes to the rock ledge: drier, slightly brighter breeze, one far bird at l20 (g1137), soft. No SFX. Mix intent: lift at l0.
Cut: hard at g1201 (2 f before "ฉันวางไว้").
Build: hard — walk (slide + `stepBob`) on a new plate; start from `src/photo/kit/{PhotoShot,GooglyEyes}.tsx`, `roll.ts` `stepBob`; cast: `wombat side-L` (walk slide 60 px/s + step bob, eyes side-eye to the lens); plate `rock-ledge-day`.
Entry → exit: g1117 wombat right of centre, looking ahead → g1200 wombat 168 px further left, eye on the lens.
Acceptance: wombat width 40% W ±3%; feet on the ground band, no floating; eye clear of y 300–620; googly top ≥ y 690.

### B04-SH02 — "ฉันวางไว้ บนหิน บนท่อนไม้" (LF-ROCK)

Range: `g` [1201, 1280), 79 f.
Direction: rock right of centre, fallen log left foreground: two cubes pop onto the rock top on "บนหิน", the camera slides to the log, two cubes pop onto the log on "บนท่อนไม้". No wombat in frame (her voice continues). The cubes are drawn ≈ 2.5–3× real against the boulder for readability (D4, stated stylisation).
Staging (from `looks.tsx` `Rock`): plate `rock-ledge-day` zoom 1.15 top 0. Cubes in `WorldLayer factor 0.4` (D3), display width 80 px, plate px → stage `x = −81 + px·0.8625`, `y = py·0.8625`: rock cubes `scat-cube-a` at plate (930, 1150) and `scat-cube-b` at (1045, 1160); log cubes `scat-cube-c` at (330, 1660) and `scat-cube-a` at (445, 1668) (`ROCK_SPOTS`). Pops: rock cubes at **l29** (g1230) and **l35** (g1236); log cubes at **l49** (g1250) and **l55** (g1256).
Camera: cam: scale 1.00→1.02 about (540,960) [0,32) linear; then scale → 1.12 and pan −220 px [32,47) (g1233–1248) `easeInOutCubic` (the LF-ROCK `ROCK_CAM` end state); then 1.12 → 1.14 [47,79) linear.
Eyes and mouth: none.
VO + captions: L11 u3–5 (Leda). "ฉันวางไว้" [1203, 1230) · "บนหิน" [1230, 1245) · "บนท่อนไม้" [1245, 1280).
Sound: rock-ledge ambience continues. Cues l29, l35 (g1230, 1236): two small stone "tok"s, 0.15 s, dry and bright; l49, l55 (g1250, 1256): two duller wooden "tok"s, 0.15 s. `NEEDS-GEN`. Mix intent: hit per cue.
Cut: hard at g1280.
Build: easy — props placed on a plate + camera re-frame; start from `src/videos/nat-ep02/looks.tsx` `Rock`/`RockCube`, `src/photo/kit/PhotoShot.tsx`; cast: `scat-cube-a/b/c` ×2 on the rock, ×2 on the log; plate `rock-ledge-day`.
Entry → exit: g1201 empty rock and log → g1279 four cubes, camera on the log (1.14).
Acceptance: g1279 frame matches LF-ROCK (two cubes on the rock top, two on the log, cubes ≈ 90 px at camera 1.12); no cube slides off its surface during the pan (factor 0.4); no eye or sticker in y 300–620.

### B04-SH03 — "เชื่อกันว่า… นี่คือป้าย บอกว่า \"ฉันอยู่ตรงนี้\"" (the sign)

Range: `g` [1280, 1397), 117 f.
Direction: macro on the cubes on the rock; a tiny sign on a stick pops into the top cube with a paw-print icon and a down arrow, no text. Shown as a belief: the sign is a marker, the hedge "เชื่อกันว่า" is in the caption. Lead: cube width ≈ 270 px (25% W).
Staging: plate `rock-ledge-day` **zoom 1.8**, `top` chosen so the rock-top line sits at S y ≈ 1400 (estimate −152; Boss re-derives from the plate) and the rock top is centred at x ≈ 600. Cubes ride the plate (**factor 0.4**, D3): `scat-cube-a` width 270, centre x 600, floor on the rock-top line (top ≈ 1116); `scat-cube-b` width 250 stacked on it (floor ≈ 1126, top ≈ 905), contact shadow. **Sign** (child of the top cube): a stick `#8b5a2b` 10 × 130 px, board 120 × 90 px cream `#fff4e0` with a white 8 px border, a paw-print icon `#7a5638` (one pad and four toes) and a small pink down-arrow `#c4706a`, no text; board top at ≈ y 760; lands at **l50** (g1330, "ป้าย") with the sticker Land, angle −8° → 0.
Camera: cam: scale 1.00→1.06 about (560,1100) [0,117) `easeInOutSine`; punch +0.12 at l77 (g1357, "ฉันอยู่ตรงนี้") about (560,1100).
Eyes and mouth: none.
VO + captions: L12 (Kore), onset g1283. "เชื่อกันว่า…" [1283, 1314) · "นี่คือป้าย" [1314, 1341) · "บอกว่า" [1341, 1357) · "\"ฉันอยู่ตรงนี้\"" [1357, 1397).
Sound: rock ambience. Cue l50 (g1330): small cartoon pop, 0.15 s, round and dry. `NEEDS-GEN`. Mix intent: hit at l50.
Cut: hard at g1397.
Build: easy — prop insert + sticker icon; start from `src/photo/kit/{PhotoShot,Stickers}.tsx`; cast: `scat-cube-a`, `scat-cube-b` stacked on the rock ≈ 25% W; new: paw-print sign sticker; plate `rock-ledge-day`.
Entry → exit: g1280 two stacked cubes on the rock top, no sign → g1396 sign standing in the top cube.
Acceptance: sign board top ≥ y 640; no letters on the sign; cubes rounded, no pips; the sign is stuck in the top cube (not floating).

### B04-SH04 — "และเชื่อกันว่า ทรงเหลี่ยม… ช่วยให้ ไม่กลิ้งหาย" (tip and settle)

Range: `g` [1397, 1505), 108 f.
Direction: one cube on the tilted edge of the rock; on "ไม่กลิ้งหาย" it tips 4° toward the drop and settles back flat (a "stuck" beat). A belief, not a test: no measurement or graphic. Lead: cube width ≈ 300 px (28% W).
Staging: plate `rock-ledge-day` zoom 1.9 (covers the 6° roll: rotated frame ≈ 1274 × 2020 stage px), `top` so the rock's right edge and the drop are right of centre (Boss places; estimate rock-top line at S y 1380). `scat-cube-c` width 300, centre (700, floor 1380), factor 0.4 (D3), contact shadow. **Tip:** at **l81** (g1478) rotate +4° (clockwise, toward the drop on the right) about the cube's lower-right corner over 3 f, hold 2 f, settle to 0° over 6 f with a 2 px squash; end flat.
Camera: cam: scale 1.00→1.08 about (700,1380) [0,108) linear; **roll** −2° → −6° [0,81) linear, held −6°; punch +0.12 at l81 about (700,1380).
Eyes and mouth: none.
VO + captions: L13 (Kore), onset g1400. "และเชื่อกันว่า" [1400, 1431) · "ทรงเหลี่ยม…" [1431, 1457) · "ช่วยให้" [1457, 1478) · "ไม่กลิ้งหาย" [1478, 1505).
Sound: rock ambience. Cue l81 (g1478): small soft thud, 0.2 s, close: it tips and stays. `NEEDS-GEN`. Mix intent: hit at l81.
Cut: hard at g1505 (to the burrow front: music steady, burrow breeze).
Build: easy — prop tip-and-settle on a plate + camera roll; start from `src/photo/kit/PhotoShot.tsx` (roll key is new, see build list item 1); cast: `scat-cube-c` on the rock edge; plate `rock-ledge-day`.
Entry → exit: g1397 cube flat on the edge, roll −2° → g1504 cube flat again, roll −6°.
Acceptance: the cube never leaves the rock surface; g1481 tilt ≈ 4°, g1490 back to 0° ±0.5°; no plate edge visible at roll −6°; cube top ≥ y 1000.

### B05-SH01 — "อึฉัน เคยได้รางวัลนะ… อิกโนเบล สาขาฟิสิกส์" (the trophy)

Range: `g` [1505, 1646), 141 f.
Direction: the burrow front medium of B01-SH01 (home turf): a gold trophy lands beside the cube on "รางวัล"; she goes smug and punches on "อิกโนเบล". Comedy of one swap: only the trophy is new. Lead: as B01-SH01.
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` front s 0.50, eye-mid (500, 830), idle; googly k 3.6. `scat-cube-a` on the ground, width 72, centre x 560, floor y 1610. **Trophy sticker** (generic gold cup `#ffd23f` with white 10 px border, two handles, no engraving, ≈ 240 px tall) lands at **l46** (g1551, "รางวัล") beside the cube: centre x 800, floor y 1610 (top ≈ 1370), Land with a 60 px drop.
Camera: cam: scale 1.00→1.06 about (540,1000) [0,141) linear; punch +0.12 at l76 (g1581, "อิกโนเบล") about (540,1000).
Eyes and mouth: mood `normal` look (0,0) until l76, then `bored` (smug half-lids) held to the end. Mouth: L15 (`mouth-L15.json`, idx = g − 1506), scale 1.0, `open` × 0.8.
VO + captions: L15 (Leda), onset g1508. "อึฉัน" [1508, 1539) · "เคยได้รางวัลนะ…" [1539, 1581) · "อิกโนเบล" [1581, 1609) · "สาขาฟิสิกส์" [1609, 1646).
Sound: burrow breeze, music mid. Cue l46 (g1551): short mini fanfare, 1.2 s, brass-and-woodwind cheeky, close. `NEEDS-GEN`. Mix intent: hit at l46.
Cut: hard at g1646.
Build: hard — TalkingMouth on the front view; start from `src/photo/kit/{PhotoShot,TalkingMouth,GooglyEyes,Stickers}.tsx`, `looks.tsx` `FaceRig`; cast: `wombat front` (idle, eyes normal → bored smug, TalkingMouth), `scat-cube-a` on the ground; new: gold trophy sticker; plate `bush-burrow-dusk`.
Entry → exit: g1505 front medium, cube alone → g1645 trophy beside the cube, smug lids, camera 1.06 × 1.12.
Acceptance: trophy is a generic cup, no text; trophy top ≥ y 1300; eyes y ≥ 690; mouth glued at s 0.5 (119 px wide).

### B05-SH02 — "ที่ได้รางวัลคือ… นักวิทยาศาสตร์" (the puncture)

Range: `g` [1646, 1773), 127 f.
Direction: slightly wider; two faceless lab-coat silhouettes with clipboards slide in from the right, one bends to the cube, they lift the trophy out on "นักวิทยาศาสตร์" (record scratch) and she deflates; hold through the 0.5 s silence. Lead: same wombat placement, camera 0.92.
Staging: plate `bush-burrow-dusk` **zoom 1.2 top −230** blur 6 (covers the 0.92 camera: visible x −47…1127, y −95…1991). `wombat` front s 0.50, eye-mid (500, 830), googly k 3.6, mood `normal`. Cube and trophy as B05-SH01 end state. **Silhouettes** (flat dark `#2b1a12` at 0.85 opacity, lab coat + clipboard, no face, ≈ 420 px tall, stylised not to scale): A and B slide in from x 1300 to x 820 and x 960 (feet on y 1610) over **l3–l29** (g1649–1675) `easeOutCubic`; A bends forward 18° about the hips over l36–l46 (g1682–1692), "studying the cube"; at **l56** (g1702, "นักวิทยาศาสตร์") A picks up the trophy (trophy attaches to A's clipboard hand) and A and B slide out right over l60–l89 (g1706–1735) `easeInQuad`, taking the trophy. **Deflate** at l56: mood `sad`, look down at the cube (0, 0.8), body squash sy 0.97 over 8 f (about the floor), held.
Camera: cam: scale 0.92 about (540,1100) [0,127) with a slow drift 0.92 → 0.94 linear.
Eyes and mouth: no mouth (narrator).
VO + captions: L16 (Kore), onset g1649. "ที่ได้รางวัลคือ…" [1649, 1702) · "นักวิทยาศาสตร์" [1702, 1763); no caption over the silence.
Sound: music mid until l56. Cue l56 (g1702): record scratch / deflating "womp", 0.6 s, the music stops with it. **Silence l109–l123 (g1755–1769): music and SFX out, burrow ambience stays** (L16 ends g1755; about 0.47 s of silence, 0.78 s with the L17 breath). Cue l123 (g1769): whoosh over the whip, 0.35 s (continues into B06-SH01). `NEEDS-GEN`. Mix intent: hit at l56, drop to silence.
Cut: **whip** at g1773 into B06-SH01 (this shot's last 4 f, g1769–1773, take the outgoing whip; sad wombat stays centred).
Build: easy — sticker silhouettes slide + kit eye mood and squash; start from `src/photo/kit/{PhotoShot,GooglyEyes,Stickers}.tsx`, `motion.ts`; cast: `wombat front` (squash sy 0.97, eyes sad look down), `scat-cube-a`; new: scientist silhouette stickers; plate `bush-burrow-dusk`.
Entry → exit: g1646 wombat smug, trophy beside the cube → g1772 wombat sad, cube alone, no trophy or silhouettes.
Acceptance: silhouettes have no face; trophy leaves with them (not at g1771); eyes y ≥ 690 (camera 0.92 about (540,1100): googly centre ≈ 852, top ≈ 804 on screen); the squash is visible at g1712.

### B06-SH01 — Whip in: "อ้อ…" (wide innocent eyes)

Range: `g` [1773, 1795), 22 f.
Direction: **whip in** (cut g1773). Front ECU, wide innocent eyes at the lens, she says "อ้อ…" (0.35 s). Lead: head ≈ 88% W (front s 0.95).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 10. `wombat` **front** s 0.95, eye-mid (540, 810), idle; googly k 2.8 → **×1.15** (3.22) over 4 f from l4 (g1777), mood `normal`, look (0,0). No cube.
Camera: cam: scale 1.00→1.03 about (540,900) [0,22) linear; whip g1769–1777.
Eyes and mouth: mouth L17 (`mouth-L17.json`, idx = g − 1775), scale 1.0, `open` × 0.8.
VO + captions: L17 u1 (Leda), onset g1776. "อ้อ…" [1776, 1787) · "กระเป๋าหน้าท้องฉัน" starts g1787 (still on this shot until g1795).
Sound: no music (it has not returned), burrow ambience; whoosh tail from g1769. No other cue. Mix intent: drop (silence just ended).
Cut: hard at g1795, at the "กระ|เป๋า" closure (59.81–59.91 s), 2 f inside the unit; the face changes to 3q-L on "เป๋า".
Build: hard — TalkingMouth on the front view + whip; start from `src/photo/kit/{TalkingMouth,GooglyEyes}.tsx`, `camera.ts` whip, `looks.tsx` `FaceRig`; cast: `wombat front` (idle, eyes normal wide +15%, TalkingMouth); plate `bush-burrow-dusk`.
Entry → exit: g1773 whip blur, face → g1794 wide googlies, mouth closing.
Acceptance: googly top ≥ y 690 (≈ 716 at camera 1.03 with the +15% grow); no face feature in y 300–620; googly grow completes by g1781; whip frames per the spec.

### B06-SH02 — "กระเป๋าหน้าท้องฉัน เปิดไปทาง ข้างหลัง" (the arrow)

Range: `g` [1795, 1867), 72 f.
Direction: 3q-L medium; a curved yellow arrow sticker draws along her belly from the front legs toward the hind legs, landing on "ข้างหลัง" with a punch. No joey. Lead: as B03-SH01 (3q-L s 0.316).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. `wombat` 3q-L s 0.316, left edge x 120, floor y 1500 (as B03-SH01), googly k 5, mood `normal`, look (0,0). **Arrow** (yellow `#ffd23f`, white 10 px border, shaft 26 px, head 60 px, subject layer, glued to her `P` space): quadratic path from the front-leg belly point (estimate S (300, 1360)) via the control (470, 1425) to the hind-leg belly point (640, 1360); draws by length over **l24–l46** (g1819–1841) `easeInOutSine`, the head lands at **l46** with the sticker Land.
Camera: cam: scale 1.00→1.05 about (400,1100) [0,72) linear; punch +0.12 at l46 (g1841, "ข้างหลัง") about (470,1300).
Eyes and mouth: mouth L17 continues (idx = g − 1775), 3q-L scale 1.6, `open` × 0.8.
VO + captions: L17 u2–4 (Leda). "กระเป๋าหน้าท้องฉัน" [1787, 1819) · "เปิดไปทาง" [1819, 1841) · "ข้างหลัง" [1841, 1867).
Sound: no music yet (it returns at B06-SH04); burrow ambience. Cue l46 (g1841): zip-flip, a zipper pull that reverses, 0.3 s, close and dry. `NEEDS-GEN`. Mix intent: hit at l46.
Cut: hard at g1867.
Build: hard — TalkingMouth on the 3q-L view + new curved arrow draw glued to the body; start from `src/photo/kit/{PhotoShot,TalkingMouth,Stickers}.tsx`, the B03-SH01 rig; cast: `wombat 3q-L` (idle, eyes normal, TalkingMouth); new: curved arrow sticker; plate `bush-burrow-dusk`.
Entry → exit: g1795 wombat 3q-L, no arrow → g1866 arrow complete from the front legs toward the hind legs.
Acceptance: arrow head ends near the hind legs on the belly line, tail near the front legs; no joey; eyes y ≥ 690; mouth glued.

### B06-SH03 — "น่าจะเพราะ… เวลาขุดดิน ดินจะได้ ไม่เข้ากระเป๋า" (dig)

Range: `g` [1867, 1968), 101 f.
Direction: side-L medium at the burrow mouth: she digs, soil flies backward under the belly and out past the hind legs while the arrow stays on her belly, a small sparkle at the pouch on "ไม่เข้ากระเป๋า". No joey, no "joey eats soil". Lead: wombat ≈ 62% W.
Staging (as built): plate `bush-burrow-dusk` zoom 1.1 top −200 blur 6. **`wombat-dig` side-L** (delivered, in use), s 0.33 (`DIG` in hard-data.ts), floor y 1480, eye at (260, ≈ 1339) by the image's eye anchor, head toward screen left; googly k 5 (`FaceRig`, `scale` 5), mood `normal`. The scrape is a rotation about the hind-foot pivot, −0.35° × (1 + cos) per 9 f from l24–l30 (peak ≈ −0.7°), not a 2° lean or a paw-shake (the fallback was never built). **Arrow** (B06-SH02's sticker at 70%) stays on the belly, static. **Dirt:** seeded particles from the front-paw contact point (Boss measures it), one per 3 f from **l30** (g1897, "ขุดดิน"; 10 per second), size 6–14 px, colour from the plate soil (`#7a5a3a`), initial velocity (+520…760, −240…420) px/s (backward = screen right, up), gravity 1800 px/s², life 0.6–0.9 s, so they travel under the belly and out past the hind legs. **Sparkle** (as B01-SH03's) at the belly pouch point at **l63** (g1930) for 8 f.
Camera: cam: scale 1.00→1.05 about (500,1250) [0,101) linear; punch +0.12 at l61 (g1928, "ไม่เข้ากระเป๋า") about (560,1350).
Eyes and mouth: no mouth (narrator).
VO + captions: L18 (Kore), onset g1870. "น่าจะเพราะ…" [1870, 1880) · "เวลาขุดดิน" [1880, 1907) · "ดินจะได้" [1907, 1927) · "ไม่เข้ากระเป๋า" [1927, 1968) (retimed from the waveform by Editor, W5.3, 4 Dec: voice onsets g1882, g1909, g1929; was 1889, 1913, 1928).
Sound: burrow breeze; no music. Cue l30 (g1897): light dirt sprinkle, soil falling on dry leaves, 1.5 s, soft and close. `NEEDS-GEN`. Mix intent: hold.
Cut: hard at g1968 (music returns, bright, under L19).
Build (as built, `shots-hard.tsx` `B06_SH03`): `PhotoAnimal wombat-dig` side-L (`motions=['idle']`, rotate `digRot`, pivot `DIG.pivot`), `DirtSpray` from the paw point `digPawStage(36)` (24 particles from l30), belly arrow and `Sparkle` (l63) inside the cutout's own PNG space; cast: `wombat-dig` side-L, eyes normal; new: dirt particles, arrow reuse, sparkle reuse; plate `bush-burrow-dusk`.
Entry → exit: g1867 digging, arrow on the belly, no dirt → g1967 dirt flying out behind, sparkle fading.
Acceptance: no dirt crosses the belly's pouch point or enters it; eyes y ≥ 690; the 6–14 px particles stay inside the frame; AQ06 reference photo of a digging wombat is still not filed (the image was generated from the written anatomy; open for Boss's `anatomy check:` line).

### B06-SH04 — "อึก็เหลี่ยม… กระเป๋าก็หันหลัง…" (the recap)

Range: `g` [1968, 2054), 86 f.
Direction: front medium-close; a cube floats in from the left on "อึก็เหลี่ยม", a small arrow sticker pops at the right on "กระเป๋าก็หันหลัง". Deliberate callback. Lead: head ≈ 72% W (front s 0.80).
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 10. `wombat` **front** s 0.80, eye-mid (540, 860) (chest runs off the frame bottom: floor ≈ 2040), idle; googly k 2.8 (r ≈ 65 px, top ≈ 795), mood `normal`, look (0,0); on each object landing the pupils flick toward it for 6 f (cube: (−0.5, 0.3) at l3; arrow: (0.5, 0.3) at l41) and return. `scat-cube-b` floating, width 190, flies in from x −150 to (230, 1480) over l0–l10 `easeOutBack`, bob ±6 px at 0.8 Hz, factor 1.15. **Arrow** (B06-SH02's sticker, ≈ 200 px wide, angle 10°) pops at (840, 1480) at **l41** (g2009) with the Pop.
Camera: cam: scale 1.00→1.05 about (540,950) [0,86) linear.
Eyes and mouth: mouth L19 (`mouth-L19.json`, idx = g − 1970), scale 1.0, `open` × 0.8.
VO + captions: L19 u1–2 (Leda), onset g1971 (as built, `captions.ts`, from the waveform). "อึก็เหลี่ยม…" [1970, 2007) · "กระเป๋าก็หันหลัง…" [2007, 2041); no caption g2041–2049.
Sound: music returns at l0 (g1968), bright. Cues l3 (g1971) and l41 (g2009): two soft boings, 0.2 s each, close. `NEEDS-GEN`. Mix intent: lift at l0.
Cut: hard at g2054. **R1.1 note:** after the L19 r1.5 re-read the cut falls 5 f after the "ฉัน" onset (g2049); R1 had it 2 f before. Kept (Film, 4 Dec 2026): same face and mouth envelope on both sides of the cut, so it reads as a continuation of the word, and the camera scale reset 1.05 → 1.00 is hidden by the mouth movement; moving it to g2051 would not change what the viewer sees, and every shot-end and `hard-schedule.ts` row after it would shift for nothing.
Build: hard — TalkingMouth on the front view; start from `src/photo/kit/{TalkingMouth,GooglyEyes,Stickers,PropOnAnchor}.tsx`, `looks.tsx` `FaceRig`; cast: `wombat front` (idle, eyes normal, TalkingMouth), `scat-cube-b` floating; arrow sticker (from B06-SH02); plate `bush-burrow-dusk`.
Entry → exit: g1968 face, empty sides → g2053 cube left, arrow right.
Acceptance: no face feature in y 300–620; googly top ≥ y 690; cube and arrow in y 1380–1620; mouth glued at s 0.8.

### B06-SH05 — "ฉันไม่ได้แปลกนะ… อึพวกเธอ ต่างหาก ที่ไม่มีมุม" (the closest shot, hold)

Range: `g` [2054, 2182), 128 f (speech to g2150, hold g2150–2182, 32 f).
Direction: the push to ECU; cube and arrow slide off; pupils straight to the lens, smug half-lids on "ต่างหาก"; punch and button sting on "ไม่มีมุม"; then a 1.0 s hold with a slow blink. The last shot is the closest of the film. Lead: ECU, head ≈ 85% W at the end.
Staging: plate `bush-burrow-dusk` zoom 1.1 top −200 blur 10. `wombat` front s 0.80, eye-mid (540, 860), idle; googly k 2.8, mood `normal`, look (0,0). Cube and arrow carried over from B06-SH04; **cube** slides left to x −300 over l2–l16 (g2056–2070) `easeInCubic`, **arrow** slides right to x 1400 over the same frames. **Smug:** mood `bored` at **l66** (g2120, "ต่างหาก"), look (0,0) held. **Slow blink** at **l101** (g2155, `blinkFrames` 12), ending in `bored`.
Camera: cam: scale 1.00→1.18 about (540,900) [0,96) (g2054–2150) `easeInOutSine`; punch +0.12 at **l79** (g2133, "ไม่มีมุม") about (540,900); hold: 1.18 → 1.21 [96,128) linear (the punch stays on). Worst case: scale 1.21 × 1.12 = 1.355, googly centre y ≈ 846, top ≈ 758 ≥ 690.
Eyes and mouth: mouth L19 continues (idx = g − 1970), speaking to g2150 (envelope frame 180; `mouth-L19.json` 181 f), closed in the hold, `open` × 0.8.
VO + captions: L19 u3–6 (Leda), as built (`captions.ts`, from the waveform of take t1, wording R1.3). "ฉันไม่ได้แปลกนะ…" [2049, 2092) · "ก็อึของพวกเธอ" [2092, 2117) · "ต่างหาก" [2117, 2126) · "ที่ไม่มีมุม" [2126, 2158); no caption from g2158 (the first unit starts 5 f before the shot, see the B06-SH04 cut note).
Sound: music under L19. M09 button sting (glassy "ติ๊ง" with a short plucked tail, `stinger_button-sting-glass_02`): file placed at g2132 so its swell lands on **g2133** (`syncFrame`, = the camera punch l79); M08-bright (music) stops at g2133; after the sting only burrow ambience remains, A01c stops at g2182 (end of the film). Mix intent: hit at g2133, release into the hold.
Cut: end of film (channel end default, no call to action, no end card beyond it).
Build: hard — TalkingMouth on the front view, closing hold; start from `src/photo/kit/{PhotoShot,TalkingMouth,GooglyEyes}.tsx`, `looks.tsx` `FaceRig`; cast: `wombat front` (idle, eyes normal → bored smug at the lens, slow blink, TalkingMouth); plate `bush-burrow-dusk`.
Entry → exit: g2054 face medium-close, cube left, arrow right → g2181 ECU, smug half-lids, mouth closed, cube and arrow gone.
Acceptance: g2181 frame: head width ≈ 85–93% W, no face feature in y 300–620 (forehead and ears only), googly top ≥ 690; sting swell and punch at g2133 ±2; hold length 32 f (g2150–2182).

## Anatomy action lines

No frame was posed or rendered in this pass (written sheets), so no `anatomy check:` record line exists yet; Boss writes one per wombat view per changed shot from the plate sheets ([anatomy-check §5](../../../.claude/skills/anatomy-check/SKILL.md)). Photo cutouts are posed by the image order; only body motion added in code is checked here. The wombat walks plantigrade, so AQ01's "toes" is replaced by AQ06 (real-animal reference). No hand or arm shows (forepaws are legs): hand-drawing N/A.

- `wombat front` (B00, B01-SH01..04, B02/B03-SH03 peek, B05, B06-SH01/04/05): stands on all four legs, paws under the shoulders and hips; idle breathing and head-neutral only; in ECU the legs are off-frame; B05-SH02 squash sy 0.97 about the floor (a 3% height change, no joint moved).
- `wombat 3q-L` (B03, B06-SH02): standing, weight on four legs, head toward screen left; idle only.
- `wombat side-L` (B02-SH01, B04-SH01): B04-SH01 is a slide plus `walkPose` (`hard-rig.tsx` `WALK`: 4 Hz, lift 3.5 px, roll 0.6°, nod 0.3°, sway 2.5 px) on the cutout's own step pose (no leg is re-posed); B02-SH01 stands (idle). `wombat 3q-L` (B03, B05-SH02, B06-SH02): the googlies are a sticker pair drawn with the far eye at 0.875 of the near eye's radius (`tqlScales`, `TQL_FAR_RATIO`) so they read as a pair in perspective; the 3q-L mouth is `TQL_MOUTH` scale 1.3, +20 PNG px (the spike showed 1.6 hanging over the muzzle edge). The B06-SH03 fallback was not built.
- `wombat-dig` side-L (B06-SH03, delivered and in use): weight on the hind legs and chest, both front paws reach forward and down with the pads on the soil and the elbows out, hind legs braced, hocks low, rump slightly up, head down with the near eye visible. **AQ06 open:** the image was generated from this written anatomy; a reference photo of a digging wombat is still to be filed in the store before Boss signs the pose ([image-order open items](image-order.md)).

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Codex / coordinator | `wombat-dig` side-L (image-order Phase 2): deliver, add to `animals.json` with eye anchor; else Boss uses the B06-SH03 fallback | ordered 3 Dec, not delivered |
| Boss | Build list items 1–10; spike first (B03-SH01 `3q-L` mouth at scale 1.6, then B06-SH03, then the B02 card); plate sheets per shot with `anatomy check:` lines; render with Node ≥ 22 (`node:fs globSync`, [build note 02](build-notes/02-film-w31-look-frames.md)) | open (W5.2) |
| Boss | Measure on the cutouts: belly point and front-paw contact (side-L, 3q-L, `wombat-dig`), nose and rump tips (D1), sizes marked "estimate" in the blocks (B02-SH01 card, B03 tape rows, B04-SH03 `top`, B06-SH03 width); mouth scale at s 0.5 and 0.316 | open |
| Boss | Mouth envelopes `mouth-L03/L05/L09/L15/L17/L19.json` from `out/nat-ep02/lines/` with `scripts/mouth-envelope.mjs` (commands in the table above) | open |
| Boat | On-screen marks not in the script: "1", "6", "9" on the tapes and a text-free paw-print sign add no claim (brief Q2) | open |
| Ton | Cue sheet from the Sound lines (all `NEEDS-GEN`); music: theme g0, low pluck g426–829 (B02) and g1000–1117, back at g829 and g1117, mini fanfare g1551, stop g1702, **silence g1755–1769**, return g1968, M09 sting g2132 (swell g2133), M08 stop g2133, then ambience only to g2182 | open (W5.2s) |
| Editor | Timeline from this sheet: narration at g0 (offset 0), captions from the unit ranges; confirm by ear L05 u3/u4 ("ราว 80", "ถึง 100 ก้อน"), L18 u2–u4 and L19 u5/u6 (estimated); L09 "ลำไส้ฉัน ยาวราว" and "หก ถึง เก้า", L15 "อึฉัน", L17 "กระเป๋า", L11 "ท่อนไม้" (narration notes: Whisper < 0.9) | open (after W5.2) |
| User | None new. The R2 lock covers the shot list; this timing does not change any shot's story | — |
| AQ06 reference | digging wombat photo filed in the store | open |

Element captures: the three look frames (`out/nat-ep02-looks/LF-BURROW.png`, `LF-GUT.png`, `LF-ROCK.png`, store `projects/nature/NAT-EP02-SHORT/looks/w31_*.png`, composition `NAT-EP02-LOOKS`) show B00-SH01, B02-SH02 and B04-SH02 at rest or in the L01 animation; no other element exists. Proposed Editor scene sample: B05-SH01 → B05-SH02 → B06-SH01 (the trophy swap, the silence and the whip).

## Change log

- 2026-12-04 NAT-EP02-SHEETS-R1 (Film W5.1): first timed sheets from the voice-lock measure (Kore 1.00 + Leda 1.00, 71.89 s; durationFrames 2187 with the script's 1.0 s hold) and ROWS-R1.1 (23 shots, unchanged order, IDs and VO split; no shot over 5.4 s, so no split). Decisions: cut rule (3 f before line onsets, 2 f before a unit onset for a mid-line split); B06-SH01 22 f (cut at the "กระ|เป๋า" closure, because "อ้อ…" is 0.35 s in the read); close-ups cast `wombat front` (D1), googly k 2.8 ECU / 3.6 front medium / 5 3q-L and side-L / 7 side-L wide (D2, stage radius 1.205·r·s·k), resting cubes on factor 0.4 (D3), cubes ≈ 2.5–3× on the rock (D4), card top y 650 (D5); wombat mouth `open` × 0.8 with `TalkingMouth scale` 1.0 (front s ≥ 0.5) and 1.6 (3q-L s 0.316, untested); B03-SH02 and B05-SH02 use camera scale below 1 with plate zoom 1.3 and 1.2 so the plate covers; B04-SH04 adds a camera roll (new key); L11 stays voice-over (side-L has no mouth anchor); unit onsets inside lines are energy/syllable estimates (±0.15–0.2 s). Review rows retimed to ROWS-R2 (`start`/`end`; shot text unchanged, hashes stable).
- 2026-12-04 (Editor, W5.3 draft cut): B06-SH03 asset row and the `wombat-dig` text now say the image is delivered and in use (the Staging, Build and anatomy lines of B06-SH03 still describe the fallback: read them as superseded); L18 u2-u4 and L19 u5 retimed from the narration's waveform (see the VO + captions lines). No revision bump: Film to confirm the retime.
- 2026-12-04 NAT-EP02-SHEETS-R1.1 (Film tidy to the built cut, no redesign): durationFrames 2187 → 2182 (72.73 s) after the L19 r1.5 re-read (take t1, wording R1.3); B06-SH05 [2054, 2182) 128 f (camera push to l96, punch l79 = g2133, blink l101, mouth closed from g2150, hold g2150–2182); L19 caption units as in `captions.ts` (2049–2092, 2092–2117, 2117–2126, 2126–2158; SH04 units 1970–2007, 2007–2041); M09 sting file at g2132 with its swell on g2133, M08 stop g2133, A01c stop g2182; B06-SH03 Staging, Build, anatomy and acceptance lines rewritten to what is built (`wombat-dig` image, scrape rotation, `DirtSpray`; no fallback) and the 3q-L far-eye 0.875 / `walkPose` lines added; g2054 SH04/SH05 cut kept (see the B06-SH04 Cut line). `review-rows.json` ROWS-R3 starts and ends match this shot map (checked with `ep.py rows get`). The Editor entry above that said the SH03 lines were superseded is closed.
