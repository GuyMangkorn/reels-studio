# EP41 Short — Timed scene sheets and shot index

`EDU-EP41-SHORT` · scene `E41-C01-S01` · storyboard **`EDU-EP41-BOARD-R2`**, rows **`EDU-EP41-ROWS-R2`** · Film · 2026-11-27 (W5.1; R2 = first timed write, see change log). Status: **`ready-for-dev`** · Timing: **checked-with-audio** (voice lock `EDU-EP41-VOICE-R1`, 62.87 s untrimmed; word onsets from its anchors snapped to the measured energy gaps) · Target: branch `claude/praew-pending-concepts-490c31` at `ac587ec7` plus uncommitted EP41 work · 30 fps · durationFrames **1887** · 1080×1920 · composition offset 0. Evidence: runtime unverified · look frames v6 and the storyboard (23/23 shots) approved by the user at R2 (2026-11-27, "ผ่านทั้งหมด") · audio sync not checked on a timeline · motion not rendered.

Inputs: [EDU-EP41-SCRIPT-R1](script.md) (user-approved as written; captions K01–K33) · [EDU-EP41-FACTCHECK-R1](fact-check.md) (`ready-for-storyboard`; its visual and sound notes bind) · [EDU-EP41-BRIEF-R1.2](film-brief.md) (VD41-01–VD41-11; SET-STOP, SET-BUS, INSERT-HEAD; casting lines; sound direction) · [voice-measure.json](voice-measure.json) and [voice.md](voice.md) `EDU-EP41-VOICE-R1` · [delivery record](../delivery.md) · look-frame fix list [fixlist.md](fixlist.md) (F-01–F-33, all done) · viewer-check record [viewer-check-look.json](viewer-check-look.json) (v6, M notes) · channel [edu](../../../../channels/edu/channel.md), captions [edit.md](../../../../channels/edu/edit.md#caption-style) EC01–EC04.

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP41-BRIEF-R1.2` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP41-ROWS-R2`, 23 shots, timed. Review page: pending |
| Looks | Approved at R2 (v6): LF-STOP-F0, LF-STOP (B01-SH01), LF-HEAD (B02-SH03), LF-HEAD-L08 (B02-SH05 end state), LF-BUS (B06-SH03); stills `out/edu41/looks/v6/`, store `projects/edu/EDU/looks/EP41-*-v6.png` (HEAD stills `EP41-LF-HEAD*-v5.png`, byte-identical). Approved look frames are the reference for these sheets |
| Look code | `src/painted/edu41/` (set.ts, looks.ts, insert41.tsx, cup41.ts, hand41.tsx, wash.ts, look.tsx); render `sh scripts/edu-series/ep41/short/render-looks.sh`, measure `scripts/edu-series/ep41/short/measure-looks.ts` |
| Timed sheets | This file |

## Shot IDs

Full form `E41-C01-S01-B0n-SHnn`. IDs are identity, not order; a retired ID is never reused. Ranges are half-open composition frames.

| Shot | Beat | Line(s) | Range [start, end) | Frames | Set / camera family | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L01a | [0, 63) | 63 | STOP close (hook) | F001 as a question | easy |
| B01-SH02 | B01 | L01b | [63, 113) | 50 | STOP close tilt | F001, F002 | easy |
| B01-SH03 | B01 | L02 | [113, 230) | 117 | STOP wide (FRONT-WIDE) + rule inset | CL01 plant | hard |
| B01-SH04 | B01 | L03 | [230, 333) | 103 | STOP close | CL02 plant | hard |
| B02-SH01 | B02 | L04 | [333, 455) | 122 | STOP close | F005 | hard |
| B02-SH02 | B02 | L05 | [455, 524) | 69 | STOP medium close | F012 | hard |
| B02-SH03 | B02 | L06 | [524, 603) | 79 | INSERT-HEAD | F001 | easy |
| B02-SH04 | B02 | L07 | [603, 699) | 96 | INSERT-HEAD | F003 | easy |
| B02-SH05 | B02 | L08 | [699, 786) | 87 | INSERT-HEAD | F002, F003 | easy |
| B03-SH01 | B03 | L09 | [786, 834) | 48 | STOP ROAD | story | easy |
| B03-SH02 | B03 | L10 | [834, 881) | 47 | STOP EAST close | story | hard |
| B03-SH03 | B03 | L11 | [881, 1049) | 168 | STOP EAST medium + book inset | F007 | hard |
| B03-SH04 | B03 | L12 | [1049, 1141) | 92 | STOP EAST medium | CL02 callback | hard |
| B04-SH01 | B04 | L13 | [1141, 1200) | 59 | STOP FRONT close | F006 | hard |
| B04-SH02 | B04 | L14, L15a | [1200, 1335) | 135 | STOP LOW crane | F013 setup | hard |
| B04-SH03 | B04 | L15b | [1335, 1372) | 37 | STOP FRONT extreme close | F013 | hard |
| B05-SH01 | B05 | L16 | [1372, 1452) | 80 | STOP BENCH | CL03 | hard |
| B05-SH02 | B05 | L17 | [1452, 1541) | 89 | INSERT-HEAD (return) | F008 | easy |
| B05-SH03 | B05 | L18 | [1541, 1597) | 56 | STOP OTS-YAI | CL03 | hard |
| B06-SH01 | B06 | L19a | [1597, 1638) | 41 | STOP FRONT close | — | hard |
| B06-SH02 | B06 | L19b | [1638, 1675) | 37 | STOP DOOR wide | CL01 payoff (sticker) | hard |
| B06-SH03 | B06 | L20a | [1675, 1737) | 62 | BUS AISLE | CL01 payoff | hard |
| B06-SH04 | B06 | L20b, hold | [1737, 1887) | 150 | BUS REVERSE | CL01–CL03 payoff | hard |

Build classes: **hard 16**, **easy 7**.

## Cast and continuity

- **PAO** `boy-school + student-th-trousers`, episode card `PAO` in `src/painted/edu41/set.ts` (height 1.55, `headScale` 0.92, `armScale` 0.86; head about 0.41 m measured on LF-STOP) + `sweat-decals` + `cheeks-sucked` (kit `FaceState.suck`, front head only, F-30). Sweat beads on brow and upper lip throughout, heavier from B03 on (add 2 beads on the temples from B03-SH01).
- **YAI** `woman-elder + new: yai-blouse` (episode card `YAI` in set.ts), seated on the bench at (−0.55, seat 0.45, −1.10) facing +z in every SET-STOP view that holds the bench; her small pale-green cup (0.12 m) in both hands on her lap, a slow sip every 100 frames on her own clock (shot-local phase 0 at each shot's first frame + 40). Calm, never laughing.
- **DRIVER** `man-elder + new: driver-shirt` (episode card `DRIVER`), seated card raised 0.25 m (`DRIVER_AT` (−0.45, 0.25, 0.70) bus frame).
- **Cup (VD41-07).** Always in Pao's RIGHT hand, never set down. Levels (fraction of the cup height): B01-SH01–SH02 1.00 heaped dome · B01-SH03 0.98 · B01-SH04 0.97 · B02-SH01 0.97 → 0.85 · B02-SH02 0.85 · B03-SH01 0.85 · B03-SH02 0.85 → 0.55 · B03-SH03 0.55 → 0.45 · B03-SH04 0.45 → 0.40 · B04-SH01 0.38 · B04-SH02 0.38 → 0.35 · B04-SH03 0.35 · B05-SH01 0.33 · B05-SH03 0.30 · B06-SH01 0.30 → 0 → crushed · after: `slush-cup crushed` in his RIGHT fist. Condensation beads on the cup in every close.
- **Bus.** Not in any frame before B03-SH01. Near lane, centre z +1.45, front toward +x. B03-SH01 front at x −62 (dot) → −58; B03-SH02 x −40; B03-SH03 −24 → −14; B03-SH04 −8 → +1.0 (braking). From B04 on: stopped, body x +2.40 … +9.40, door x +8.10 … +8.90 open, engine idling, driver waiting (not in frame in B04; seen in B05-SH03 above YAI's head and in B06-SH02).
- **Light.** Full hot sun B01–B03; B04-SH01–SH02 a notch warmer (+4 % warm wash) and the shelter fringe moves; B04-SH03 a 6-frame cool flash; full sun again B05–B06-SH02; bus shade B06-SH03–SH04.
- **Picture limits (brief).** Cold on the palate only; the pulse runs palate branch → junction → trunk → dial only; the forehead glow only while the forehead lamp is lit; no brand; comic pain only (VD41-11).

## Shot staging

World frames of the [brief's set plans](film-brief.md#set-plans-metres-estimates-boss-measured-frames-win): SET-STOP metres, origin at the kerb edge on the shelter's centre line, +x right seen from the road, +y up, +z toward the road; SET-BUS in the bus frame (origin floor at the aisle front, +x door side, +z windscreen), mapped to SET-STOP by `busToStop` in set.ts (`BUS_O` (7.70, 0.60, 1.45): stop x = 7.70 + bus z, stop y = 0.60 + bus y, stop z = 1.45 − bus x). Every camera is the kit yaw camera written `ycam(eye x, y, z, yaw°, f px, hy px[, pitch°])` as `src/painted/edu41/set.ts` `ycam` takes it (yaw 0 looks −z, picture right = (cos yaw, 0, sin yaw), x = 540 + f·r/d, y = hy − f·u/d). Cameras of the two look shots are the measured look cameras; every other camera is **Film's projection with that formula** (scratch script, same math as `ycam.ts`, checked against LF-BUS: PAO head x 317, y 654–828 against measured 317, 645–820); Boss's measured frame wins unless it breaks the stated read. Projected values use Pao 1.55 m (head top 1.55, chin 1.14, forehead 1.47, mouth 1.24 above his feet), YAI seated head top 1.18, mouth 0.92. Character views are held with `squareToCam` from the mid-shot camera; view cues on (post 13 Nov 2026). Action lines follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md#1-action-line-before-posing); hand lines the [thumb check](../../../../.claude/skills/hand-drawing/SKILL.md#7-thumb-check-before-reporting-a-frame-requirement) (sides by the character's own side; five-finger `Hands3D` within 1.5 m, mittens beyond, unless the block says otherwise).

## Shared: clocks, captions, sound

- Ranges are half-open composition frames (`frame = round(track s × 30)`); one scene, so scene-local = composition. Motion and sound frames in a block are **shot-local** unless written `f<n>` (composition).
- Word onsets: [voice-measure.json](voice-measure.json) anchors snapped to the measured gaps; `estimated` ±3 frames (whisper anchors run up to 0.2 s off). One onset is weaker: L12's second "ไม่ทิ้ง" (no gap in the measure), ±5 frames; Editor snaps it to the waveform. Cuts sit in measured gaps.
- Captions K01–K33 are the [script's cards](script.md), EP26 size 71.4 px (EC04), stroke only (EC01; an EC02 caption-sized box only on a card that fails the phone-size check, EC03 opacity recorded). Bottom edge ≤ y 1344, safe box x 120–888. Every face, the cup lid and straw, the dial and the forehead glow sit above y 1060 in every frame (checked per block). No caption in the end hold (f1830–f1887).
- Chrome: `NG Story` with **เรื่องสมมุติ** under it, top-left, f0–f1887, never faded (VD41-09).
- Insets (VD41-03): `clip-circle.ts` circle, white rim 8 px with a soft shadow, pop-in 5 frames (scale 0.6 → 1.04 → 1.00, EP26 values), pop-out 5 frames (1.00 → 0.6, fade); the live shot under it dims to 70 % and keeps moving. Each block gives its centre and diameter.
- Music: one family, M01 hot-afternoon loop (100 bpm, plucked upright bass, light marimba, brushed snare on 2 and 4, a little ukulele), brief [sound direction](film-brief.md#sound-direction). Cue IDs S01–S40 and M01 are the cue sheet's `cue` values; `NEEDS-GEN` unless a library candidate is named (Ton confirms any candidate by listening, [fit beats reuse](../../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)). Music ducked about 12 dB under VO; ambience lower.
- Viewer-check M notes taken at shot build (Boss, while building; framing unchanged): see [Dependencies](#dependencies-and-open-items) M1–M7. Others in the record stay row notes.
- No figure frame is rendered in this pass, so no new anatomy-check or thumb record is due here; Boss records them on the plates. The look-frame records (v6) are in [build-notes](../build-notes.md#look-frame-viewer-re-check-v6-film-apply-2026-11-27).

<a id="shot-blocks"></a>
### B01-SH01 — frame 0: the giant red cup at his sucked cheeks (hook)

- **Range:** [0, 63) · 63 frames · 0.00–2.10 s · local = f − 0.
- **VO:** NARR L01a "ทำไมสเลอปี้เย็นอยู่ในปาก…" (track 0.03–1.88 s; "สเลอปี้" about f17). **Captions:** K01 [0, 63) "ทำไมสเลอปี้เย็นอยู่ในปาก…".
- **Staging:** Pao at P-A (0.55, 0, −0.25), front view, facing +z. Frame 0 (LF-STOP-F0): the jumbo cup body fills the lower two-thirds (measured cup y 795–1682), the straw rising to the pucker (lips y 495), sucked cheeks, sweat on the upper lip. Settled (LF-STOP): head top y 311, chin y 785 (measured), cup lid y 887, base y 1260. Background soft: the shelter's back panel in cool shade, a sliver of white-hot sky top right.
- **Camera:** start `ycam(0.50, 1.06, 0.215, 12, 1000, 1000)` near 0.03 (LF-STOP-F0, measured) → local 33 `ycam(0.37, 1.32, 0.60, 12, 1000, 600)` near 0.05 (LF-STOP, measured), ease-out (cubic) from local 0, so the picture is already moving at local 1; local 33–62 push f 1000 → 1050 linear. Transform owner: camera (eye, hy and f interpolate together; Boss uses `mixYCam`).
- **Motion:** suck pull pulses every 14 frames (local 0, 14, 28, 42, 56): cheeks `suck` 0.7 → 1.0 → 0.7, the slush surface shivers 2 px; eyes shut throughout.
- **Action line:** `PAO sips the cup: weight on both feet, RIGHT hand wraps the lower cup body at 1.00 m (thumb opposite the fingers), straw at the lips 1.24 m, LEFT arm hangs (AN14), eyes shut`.
- **Hand line:** `PAO RIGHT hand, five-finger wrap grip on the cup body, shows back, fingers screen right` → thumb on the upper edge, behind the cup (`handFacing` back/up; measured v6). `PAO LEFT mitten at rest, shows back, fingers down` → thumb toward the midline (screen left).
- **Look:** take M1 (feathered cheek rim) and M2 (snowflake icon, clearer cup) at build.
- **Sound:** no music. `S01` local 0: a long wet straw slurp through a plastic dome lid with fine ice crackle, close and dry, 1.6 s; the viewer feels the cold in their own teeth. `S02` local 0: cicadas, a steady hot shimmer, low (runs under every SET-STOP shot unless a block stops it). **Mix:** hold (dry hook).
- **Cut:** opening; hard cut out at f63, on "แต่" (gap 1.88–2.10 s ends at f63). The pull-back from local 0 is the picture change inside 1.5 s (ER15).
- **Build:** easy (approved look cameras; camera interpolation and suck pulses only). Start from: `src/painted/edu41/looks.ts` `LF_STOP_F0_CAM`, `LF_STOP_CAM`, `faceDecals`; `hand41.tsx`, `cup41.ts` (level 1.00); kit `head.ts` `FaceState.suck`.
- **Entry → exit:** cup at the lips, camera at frame-0 close → settled close, pushing; cup at the lips.
- **Acceptance:** f0: cup body and straw read as a giant red slush at the lips (LF-STOP-F0); f1 differs from f0 (camera moving); f33: head top y 300–330, chin ≤ y 800; lid and lips above y 1060 from local 33.

### B01-SH02 — "แต่ไปจี๊ดที่หน้าผาก" (the tease)

- **Range:** [63, 113) · 50 frames · 2.10–3.77 s · local = f − 63.
- **VO:** NARR L01b "แต่ไปจี๊ดที่หน้าผาก" (2.10–3.51 s; "หน้าผาก" f89). **Captions:** K02 [63, 113).
- **Staging:** Pao at P-A, front view; tight on the face. Brows knit on "หน้าผาก".
- **Camera:** `ycam(0.40, 1.42, 0.43, 12, 950, hy)`, hy 357 → 668 over local 0–20 (ease-in-out: a tilt up by lens shift from the mouth to the forehead; transform owner: camera hy), then hy 668 held with a 3 % push (f 950 → 980) local 20–49. Projected: start mouth y 601; end forehead y 600, head top y 486, chin y 1060 (the whole face above the band).
- **Motion:** local 26 (f89, "หน้าผาก"): one red throb ring, size S/2 (Ø 60 px, `#ff5a3c`, no star points) at the brow centre (548, 600), scale 0.6 → 1.2 and fade over 8 frames; brows knit local 26–30, hold.
- **Action line:** face only; no limb in frame.
- **Sound:** `S01` tail: a small last straw pull at local 0 (0.4 s). `S03` local 26: a tiny single high "tink", a fingernail on a frozen glass, bright, 0.2 s, a hint of what is coming. **Mix:** hold.
- **Cut:** hard cut in on "แต่"; hard cut out at f113 (gap 3.51–3.83 s).
- **Build:** easy (kit face state brows knit on PAO, ring overlay; LF-STOP set and light). Start from: `src/painted/edu41/looks.ts` LF-STOP paint, `faceDecals`; kit `EXPRESSIONS` `relieved` → brows-knit (`worried` brows).
- **Entry → exit:** mouth and straw at frame centre → forehead centred, brows knit.
- **Acceptance:** local 26: ring at the brow above y 1060; no star, no crack.

### B01-SH03 — the game board, the clock and the rule inset

- **Range:** [113, 230) · 117 frames · 3.77–7.67 s · local = f − 113.
- **VO:** NARR L02 "เปามีหนึ่งนาที ก่อนรถโรงเรียนมา… ขึ้นรถห้ามมีน้ำ" (3.83–7.48 s; "ก่อนรถ" f138, "ขึ้นรถ" f179). **Captions:** K03 [115, 177) "เปามีหนึ่งนาที ก่อนรถโรงเรียนมา…" · K04 [179, 230) "ขึ้นรถห้ามมีน้ำ".
- **Staging:** the bus stop in hard sun. Shop front "เย็นใจ" at left with the wall clock (projected (436, 471) → (428, 464); minute hand one tick before the hour, second hand ticking once per 30 frames); the shelter with its blue-violet shade; YAI on the bench in shade, seated, x 658 → 669, head top y 719, feet y 1008 → 1030 (seated 289 px); Pao at P-A in full sun, front view, x 860 → 899, head top y 615 → 609, feet y 1119 → 1159 (**lead 504 → 550 px**); the road strip across the bottom, its far end shimmering off the left edge (no bus).
- **Camera:** `ycam(1.45, 1.35, 3.00, −32.4, 1050, 680)` → `ycam(1.25, 1.35, 2.80, −31.8, 1050, 680)` over local 0–116, ease-in-out (a 0.28 m push with a 0.6° arc). Look target (−1.6, 1.5, −1.8). Deviation from the board (eye (1.9, 1.40, 3.6), f 950, arc 8°): that camera projects Pao at 365 px with his feet in the band; this one keeps the game board and gives the lead ≥ 480 px.
- **Inset:** rule inset (VD41-03), centre (330, 400), Ø 480 (y 160–640, x 90–570; clear of Pao's head x 860 and YAI's head x 658; it covers the clock, whose job ends with K03). Content: a bus door's glass with the round crossed-cup sticker (red ring, cup pictogram, slash; no text). Pop-in local 66–70 (f179, "ขึ้นรถ"), pop-out local 111–115 (f224–f228).
- **Motion:** Pao sucks (pull every 20 frames), glances at the clock local 8–20 (head turn toward −x and up, within the shoulder line), back to the cup local 30. YAI sips on her clock.
- **Action lines:** `PAO sips the cup` (as B01-SH01, mittens). `YAI sips her small cup: seated, weight on the seat, both hands around the cup at 0.75 m lifting it to the straw at 0.90 m, elbows down by the ribs, looks at the road`.
- **Hand lines:** `PAO RIGHT mitten on the cup, shows back, fingers screen right` → thumb up (`mittenThumbSide('right','back')`). `YAI RIGHT and LEFT mittens around her cup, show back, fingers toward the midline` → thumbs up.
- **Look:** take M3 (no pink octagon on the wall) at build. Inherits LF-STOP palette; this is CK-STOP-WIDE's frame (not painted as a look; Boss's plate is the first proof).
- **Sound:** `M01` enters local 2 (f115, on "เปามีหนึ่งนาที"). `S04` local 0: a soft slow clock tick, dry, synced to the second hand (every 30 frames), low under the loop, through to B02-SH02 (candidate `mechanical_soft-clock-ticks-slow_01`). `S05` local 66: inset pop-in, a small soft cork-like pluck, 0.15 s; and local 111 the same pop reversed-soft. `S02` continues. **Mix:** lift (music in).
- **Cut:** hard cut out at f230 (gap 7.48–7.80 s), after the inset is out.
- **Build:** hard (YAI first appears: dressed elder seated with a sipping arm cycle; wide set view with the shop front, clock and road). Start from: `src/painted/edu41/set.ts` `paintStop`, `YAI`, `PAO`, `STOP`; kit `people.ts` `woman-elder`, `P31` sit adapted to `new: sit-sip-small-cup`; `clip-circle.ts`; `cup41.ts` small cup.
- **Entry → exit:** Pao sucking at P-A, YAI sipping, road empty → same; inset gone.
- **Acceptance:** local 60: Pao ≥ 480 px tall, his face and YAI's face above y 1060; clock visible upper left until the inset covers it; road empty in every frame. Local 75: inset fully up, sticker reads at 360 px wide; nothing of the inset over a face.

### B01-SH04 — "แก้วละยี่สิบ… ไม่ทิ้งเว้ย!"

- **Range:** [230, 333) · 103 frames · 7.67–11.10 s · local = f − 230.
- **VO:** PAO L03 "แก้วละยี่สิบ… ไม่ทิ้งเว้ย!" (7.80–10.89 s; "ยี่สิบ" f261, "ไม่ทิ้ง" f292, "เว้ย" f303), spoken around the straw. **Captions:** K05 [234, 333).
- **Staging:** Pao at P-A, front view, head and chest. Projected: head top y 299 → 285, chin 727 → 775; the cup pushed toward the lens to about z +0.05 (lid (601, 711) → (613, 782)), the "20.-" sticker toward the lens.
- **Camera:** `ycam(0.42, 1.30, 0.70, 7.8, 1000, 560)` → `ycam(0.44, 1.32, 0.58, 7.5, 1000, 560)` local 0–102, ease-out (10 % push).
- **Motion:** straw out of the mouth local 2; cup pushed forward local 8–22; LEFT index taps the sticker at local 31 and 37 (f261, f267); glare into the lens local 62 (f292, "ไม่ทิ้ง"); cup back to the lips local 88–97, straw clamped local 97.
- **Action line:** `PAO shows the price: weight on both feet, RIGHT hand wraps the cup body pushed forward at 1.20 m, LEFT index finger taps the sticker on the cup's front at 1.18 m (elbow down near the ribs, AN13), looks at the lens`. Faces `talk` → `smug` → `cheeks-sucked` (suck 0.8 from local 97).
- **Hand lines:** `PAO RIGHT hand, five-finger wrap on the cup, shows back, fingers screen right` → thumb on the upper edge. `PAO LEFT hand, five-finger index point (gesture kit), shows back, fingers screen left and slightly down` → thumb on the upper side.
- **Sound:** `S06` local 31 and 37: two dry fingertip taps on a cold plastic cup, hollow ticks, 0.1 s each. `S07` local 97: a short straw suck as he clamps back on, 0.4 s. `M01` continues, ducked under the line. `S04` ticks. **Mix:** hold.
- **Cut:** hard cut out at f333 (gap 10.89–11.21 s).
- **Build:** hard (five-finger LEFT index tap on the cup, cup pushed to the lens). Start from: `src/painted/edu41/hand41.tsx`, `cup41.ts` (level 0.97, sticker turned to the lens); kit `hand3d.tsx` gesture `point`, `EXPRESSIONS` `talk`, `smug`.
- **Entry → exit:** straw at the lips → straw clamped back, cup at the lips.
- **Acceptance:** local 31: index fingertip on the sticker (AN07), thumb on the upper side; face above y 1060 every frame.

### B02-SH01 — three gulps (the stab arrives)

- **Range:** [333, 455) · 122 frames · 11.10–15.17 s · local = f − 333.
- **VO:** NARR L04 "อึกแรก ชื่นใจ อึกสอง สดชื่น อึกสาม…" (11.21–15.10 s; "อึกแรก" f336, "ชื่นใจ" f357, "อึกสอง" f386, "สดชื่น" f408, "อึกสาม" f434). **Captions:** K06 [336, 386) "อึกแรก ชื่นใจ" · K07 [386, 434) "อึกสอง สดชื่น" · K08 [434, 455) "อึกสาม…".
- **Staging:** Pao at P-A, front view. Projected head top y 430 → 400, chin 840 → 912.
- **Camera:** `ycam(0.55, 1.38, 0.75, 0, 1000, 600)` → `ycam(0.55, 1.39, 0.55, 0, 1000, 600)` local 0–121, stepped push: three eases of 7 % each starting at local 3, 53, 101 (one per gulp).
- **Motion:** gulp 1 local 3–18: big pull (suck 1.0), level 0.97 → 0.93, eyes close in bliss, shoulders drop 0.02 m local 24 ("ชื่นใจ"). Gulp 2 local 53–68: pull, level → 0.89, a happy shiver (±3 px, 6 frames) local 75, small smile. Gulp 3 local 101–110: pull, level → 0.85; **eyes snap wide open at local 110**, the pull stops, straw still in the mouth; hold to local 121.
- **Action line:** `PAO sips the cup` three times; faces `relieved` (eyes closed) → `happy` → `shock` (eyes wide, mouth on the straw).
- **Hand line:** as B01-SH01 RIGHT (five-finger wrap, back, thumb upper edge).
- **Sound:** `S08` local 0 and local 50: two short happy slurps, wet and satisfying, 0.5 s each, each topped by a bright marimba pluck (two rising notes, part of M01). `S09` local 98: a third slurp **cut off** at local 110 (0.3 s, the sound just stops). `S04` ticks. **Mix:** lift, lift, drop.
- **Cut:** hard cut out at f455 (gap 15.10–15.42 s), on the held wide eyes.
- **Build:** hard (face sequence with the cut-off pull, level animation). Start from: `src/painted/edu41/looks.ts` LF-STOP paint, `hand41.tsx`, `cup41.ts` `level`; kit `EXPRESSIONS` `relieved`, `happy`, `shock`, `FaceState.suck`.
- **Entry → exit:** cup 0.97 at the lips, eyes shut → 0.85, eyes wide, straw in the mouth.
- **Acceptance:** local 110: eyes wide and the slurp sound stopped on the same frame; level visibly lower after each gulp.

### B02-SH02 — "โอ๊ย! สมองแข็ง!" (the stab)

- **Range:** [455, 524) · 69 frames · 15.17–17.47 s · local = f − 455.
- **VO:** PAO L05 "โอ๊ย! สมองแข็ง!" (15.42–17.30 s; "โอ๊ย" f463, "สมองแข็ง" f488). **Captions:** K09 [463, 524).
- **Staging:** Pao at P-A, front view, medium close. Projected (end): head top y 344, chin 599, cup top (raised beside his head) y 203.
- **Camera:** `ycam(0.55, 1.45, 1.35, 0, 900, 400)` → `ycam(0.55, 1.46, 1.20, 0, 900, 400)` local 0–68 (10 % push); a 4-frame shake local 3–6 (±10 px, ±0.5°) on the star (transform owner: picture stage, above the canvas, below captions).
- **Motion:** local 3 (before "โอ๊ย"): medium jagged star (VD41-11 size M, Ø 150 px, white with a red core) bursts at the forehead and fades by local 15. Local 3–10: both hands fly up: LEFT palm flat on the forehead, RIGHT fist still gripping the cup, raised beside his head with the wrist against the right temple; knees dip 0.04 m local 4–12. The slush sloshes (surface tilt 8° → 0 by local 20).
- **Action line:** `PAO clutches his forehead: weight on both feet knees slightly bent, LEFT palm flat on the forehead at 1.45 m, RIGHT fist grips the cup body raised beside the head at 1.55 m with the wrist against the right temple, elbows forward and in, eyes squeezed`. Faces `ouch` (local 8) → `terrified`-lite (local 33).
- **Hand lines:** `PAO LEFT hand, five-finger, palm on the forehead, shows back, fingers screen left` → thumb up. `PAO RIGHT hand, five-finger fist round the cup, shows back, fingers screen right` → thumb up. Five-finger at about 1.6 m: recorded exception to the 1.5 m line (the hands are the gag).
- **Sound:** **`M01` stops dead at local 3** with `S04`. `S10` local 3: zing M, a bright ice-crack snap with a short high whine, comic, close, 0.7 s; the viewer winces. `S02` cicadas only after it. **Mix:** hit then drop.
- **Cut:** hard cut out at f524 (gap 17.30–17.62 s).
- **Build:** hard (new pose `new: clutch-forehead-cup-up`, two five-finger hands, the cup raised in a fist). Start from: `src/painted/edu41/hand41.tsx`, `cup41.ts`; kit `P24 facepalm` adapted; `EXPRESSIONS` `ouch`, `terrified`; star mark (episode SVG, size M).
- **Entry → exit:** eyes wide on the straw, cup at the lips → both hands at the head, cup raised, still 0.85.
- **Acceptance:** local 3: the star shows before any VO (stab seen before L05); local 12: AN07 cup fist, palm on the forehead, face (eyes, mouth) above y 1060 and not covered by the hands.

### B02-SH03 — "สมองไม่ได้แข็งหรอก เย็นแค่เพดานปาก" (INSERT-HEAD)

- **Range:** [524, 603) · 79 frames · 17.47–20.10 s · local = f − 524.
- **VO:** NARR L06 "สมองไม่ได้แข็งหรอก เย็นแค่เพดานปาก" (17.62–19.93 s; "เย็นแค่" f566, "เพดานปาก" f576). **Captions:** K10 [529, 566) · K11 [566, 603).
- **Staging:** depth: fixed plane, screen pixels, origin top-left, y down; layer order: paper ground → painted head (LF-HEAD) → SVG frost and crystals → chrome → captions. Head x 220–905, y 318–1058; palate arch (`ARCH` x 600–872, top y 846); brain warm pink, calm (outline breathing ±2 % on a 60-frame sine). No branches, no dial in this shot.
- **Camera:** picture-stage scale 1.00 → 1.18 about the palate point (720, 860), ease-in-out local 0–78 (no ycam). End: chin (690, 1010) → y 1037, above the band.
- **Motion:** frost coat grows along the underside of the arch from x 860 → 600 over local 42–60 (f566 "เย็นแค่"); three crystals pop on the coat at local 52, 55, 58 (f576 "เพดานปาก"). Nothing cold anywhere else.
- **Sound:** `S02` faint (as if from outside the head), `S11` local 0: a soft paper room tone (through every insert shot). `S12` local 42: a tiny crystalline frost crackle, like frost forming on a window, delicate, 0.5 s. **Mix:** drop (near silence, the deadpan).
- **Cut:** hard cut in; hard cut out at f603 (gap 19.93–20.25 s).
- **Build:** easy (built insert; frost growth animation). Start from: `src/painted/edu41/insert41.tsx` `paintInsertHead`, `INS`, `ARCH`; `looks.ts` LF-HEAD state `{frost: 1}`.
- **Entry → exit:** no frost → frost and three crystals on the palate.
- **Acceptance:** every frame: frost only on the palate arch; the head above y 1060.

### B02-SH04 — "แต่เพดานปากกับหน้าผาก ใช้สายประสาทชุดเดียวกัน"

- **Range:** [603, 699) · 96 frames · 20.10–23.30 s · local = f − 603.
- **VO:** NARR L07 (20.25–23.12 s; "เพดานปาก" f608, "กับหน้าผาก" f630, "ใช้สายประสาท" f653). **Captions:** K12 [608, 653) "แต่เพดานปากกับหน้าผาก" · K13 [653, 699) "ใช้สายประสาทชุดเดียวกัน".
- **Staging:** fixed plane as B02-SH03, plus: palate branch (720, 860) → junction (600, 740); forehead branch (820, 540) → junction; junction knot Ø 34; trunk junction → dial (470, 560); dial Ø 260, lamps Ø 84 at (357, 495) mouth and (583, 495) forehead, both unlit, needle at rest pointing straight up.
- **Camera:** picture-stage scale 1.18 → 1.00 about (720, 860), local 0–30 ease-out; then 1.00 → 1.02 about (540, 700) local 30–95.
- **Motion:** palate branch draws on local 5–11 (f608); forehead branch local 27–33 (f630); junction glows local 33; trunk and dial fade in local 50–58 (f653); **white pulse dot (Ø 22) runs palate → junction → trunk → dial over local 58–88**, arriving at local 88; the forehead branch stays lit and still (no pulse on it).
- **Sound:** `S11` paper tone. `S13` local 5 and local 27: a soft low synth pulse, a warm sine thump with a short tail, 0.4 s, felt more than heard, once as each branch lights; local 58: a rising soft pulse travelling with the dot, 1.0 s. **Mix:** hold.
- **Cut:** hard cut out at f699 (gap 23.12–23.44 s).
- **Build:** easy (SVG states in code; the pulse state is coded, not yet rendered). Start from: `src/painted/edu41/insert41.tsx` (`branches`, `trunk`, `pulse`, `dial` states).
- **Entry → exit:** frost only → V branches, junction, trunk and dial lit; the pulse at the dial.
- **Acceptance:** no frame shows the pulse on the forehead branch or any cold outside the palate (SP41-3).

### B02-SH05 — "สมองเลยเดามั่ว… ไปปวดหน้าผากแทน"

- **Range:** [699, 786) · 87 frames · 23.30–26.20 s · local = f − 699.
- **VO:** NARR L08 (23.44–26.11 s; "เดามั่ว" f716, "ไปปวดหน้าผากแทน" f746). **Captions:** K14 [703, 746) "สมองเลยเดามั่ว…" · K15 [746, 786) "ไปปวดหน้าผากแทน".
- **Staging:** fixed plane; end state = LF-HEAD-L08 (branches dim 30 %, 6 px; trunk and dial lit; forehead lamp lit `#ff6a3d`; forehead glow and S-star at (800, 520)). No line or pulse from the dial or palate to the forehead; the icon is the only link (F-13, F-15).
- **Camera:** picture-stage scale 1.00 → 1.25 about the dial (470, 560) local 0–40 ease-in-out; 1.25 → 1.00 local 44–64; hold 65–86.
- **Motion:** both branches dim local 0–6. Needle swings to the mouth lamp local 4–12, hesitates; wobble ±25° local 17–40 (f716 "เดามั่ว"); **lands on the forehead lamp at local 47 (f746)**; the lamp lights local 47–50; forehead glow (Ø 180 halo) and S-star bloom local 47–53. Frost stays on the palate with no pain mark there.
- **Sound:** `S14` local 17: a tiny ratchety tick-tick of a toy dial, 0.6 s. `S15` local 20: the wrong-guess bonk, a hollow wooden bonk that deflates, 0.5 s (candidate `comedy_wood-bonk-deflate_01`). `S16` local 47: the forehead lamp lights with a small soft zing (a mini S10), 0.3 s. **Mix:** hit on S16.
- **Cut:** hard cut out at f786 (gap 26.11–26.43 s).
- **Build:** easy (needle and lamp animation of the built dial; dim state exists). Start from: `src/painted/edu41/insert41.tsx` (`dim`, `dial: 'forehead'`, `glow`), `LIT`.
- **Entry → exit:** pulse at the dial, branches lit → branches dim, forehead lamp and glow lit.
- **Acceptance:** local 53: lit lamp reads as "forehead" at 360 px without the caption; nothing lit joins the palate to the forehead; dial and glow above y 1060.

### B03-SH01 — the bus appears at the end of the road

- **Range:** [786, 834) · 48 frames · 26.20–27.80 s · local = f − 786.
- **VO:** NARR L09 "แต่รถโรงเรียนโผล่มาแล้ว" (26.43–27.64 s; "รถโรงเรียน" about f798). **Captions:** K16 [790, 834).
- **Staging:** Pao at P-A, **back view** facing −x, head and right shoulder a dark cropped shape at frame right (projected head x 920 → 963, top y 617 → 606, chin 958 → 991); the long shimmering road down the middle, vanishing about y 700; the bus (SP41-4, side three-quarter far) a cream-and-blue dot at x 543, y 663–754 (bus front x −62 → −58), wobbling in the heat haze (ENV-HEAT, ±2 px, 4-frame period).
- **Camera:** `ycam(3.20, 1.45, 0.15, −91.2, 2200, 700)` → `ycam(2.90, 1.45, 0.15, −91.2, 2200, 700)` local 0–47 (slow push).
- **Motion:** bus dot fades up from the haze local 6–12 (**before "รถโรงเรียน"**, f792); Pao stops sucking local 20, head lifts 3° local 22–30.
- **Action line:** `PAO watches the road: weight on both feet, RIGHT hand holds the cup at the lips at 1.30 m, LEFT arm hangs (AN14), looks down the road at the bus`.
- **Hand line:** RIGHT mitten hidden by his head and shoulder.
- **Sound:** `M01` back in local 0. `S17` local 6: a far, friendly two-tone bus horn, distant, open-air, a little warped by the heat, 0.8 s (a friendly toot, not a warning). `S04` the clock tick returns, quiet. **Mix:** lift.
- **Cut:** hard cut out at f834 (gap 27.64–27.96 s).
- **Build:** easy (set view down the road, bus far sprite, heat layer; Pao back view in a kit pose). Start from: `src/painted/edu41/set.ts` `paintStop` (road to x −90), `new: minibus-school` far state (SP41-4), kit `ENV-HEAT` check (ENV-P02) or new.
- **Entry → exit:** road empty → bus dot visible at the far end.
- **Acceptance:** local 6: dot visible before "รถโรงเรียน"; it reads as a cream-and-blue vehicle at 60 px; Pao's head above y 1060.

### B03-SH02 — "เปาเลยดูดเร็วกว่าเดิม"

- **Range:** [834, 881) · 47 frames · 27.80–29.37 s · local = f − 834.
- **VO:** NARR L10 (27.96–29.22 s). **Captions:** K17 [839, 881).
- **Staging:** Pao at P-A turned to face +x (his back to the bus), front view; head and cup big at frame right (projected head x 798 → 832, top 534 → 517, chin 824 → 853). The road at screen left; the bus (front x −40) at x 543, y 605–688, behind his RIGHT shoulder at screen left, clear of his head. Cut-on-turn from B03-SH01: he is already turned at local 0.
- **Camera:** `ycam(2.40, 1.40, 0.05, −92.0, 1300, 640)` → `ycam(2.15, 1.40, 0.05, −92.0, 1300, 640)` local 0–46, quick ease-out (12 % push). Deviation: eye z 0.05 (board −0.15) so the bus clears his head.
- **Motion:** four fast pulls at local 4, 14, 24, 34 (suck 1.0, straw bends 6°), level 0.85 → 0.55 stepped; eyes slide sideways toward the bus over his right shoulder; three small speed ticks round the cup on each pull.
- **Action line:** `PAO sucks fast: weight on both feet leaning slightly forward over the cup, RIGHT hand grips the cup at 1.22 m, LEFT hand steadies the cup's base at 1.12 m, looks sideways over his right shoulder at the bus`. Face `cheeks-sucked` + `worried` eyes.
- **Hand lines:** `PAO RIGHT hand, five-finger wrap on the cup, shows back, fingers screen right` → thumb upper edge. `PAO LEFT hand, five-finger, palm up under the cup's base, shows edge (little-finger edge to the lens), fingers screen left` → thumb on the far side, hidden behind the base.
- **Sound:** `S18` local 4: a fast rhythmic chain of short slurps, four pulls in 1.4 s, wet, frantic, in time with M01. `S19` local 4: the riser starts, a comic rising tone with a bus-engine flavour, building slowly over 6 s (candidate `mechanical_tick-riser-comic_01` only if it fits a bus approach). **Mix:** lift.
- **Cut:** hard cut out at f881 (gap 29.22–29.54 s).
- **Build:** hard (two five-finger hands, LEFT palm under the base, fast suck cycle). Start from: `src/painted/edu41/hand41.tsx`, `cup41.ts`; kit `FaceState.suck`, `EXPRESSIONS` `worried`.
- **Entry → exit:** turned, cup 0.85 → 0.55; bus at x −40.
- **Acceptance:** every frame: the bus at screen left of his head, not behind it; face above y 1060.

### B03-SH03 — the textbook inset ("ตัวการตัวเต็ง")

- **Range:** [881, 1049) · 168 frames · 29.37–34.97 s · local = f − 881.
- **VO:** NARR L11 "ตำราโรคปวดหัวยังเขียนไว้ ตัวการตัวเต็งคือน้ำแข็งเกล็ดดูดเร็ว ๆ" (29.54–34.78 s; "ตำรา" f886, "ตัวการ" f949, "น้ำแข็งเกล็ด" f987). **Captions:** K18 [886, 949) · K19 [949, 1049).
- **Staging:** Pao at P-A facing +x, front view, full figure (projected x 732 → 747, head top 647 → 642, feet 1192 → 1245: **lead 545 → 603 px**); the bus at screen left growing (front x −24 → −14, front corner x 585 → 582, y 627–798 at the end).
- **Camera:** `ycam(3.70, 1.40, 0.15, −92.7, 1100, 700)` → `ycam(3.40, 1.40, 0.15, −92.7, 1100, 700)` local 0–167 (8 % push). Deviation: eye z 0.15 (board −0.20) so the bus stays left of him.
- **Inset:** book inset, centre (700, 360), Ø 480 (y 120–600, clear of his head top y 642). Content: a fat plain book (single-colour cover, no title) falls open on a page with a pictogram of a tall slush cup with three speed lines; on local 106 (f987, "น้ำแข็งเกล็ด") a red ink ring draws itself round the pictogram over 15 frames. Pop-in local 5–9 (f886), pop-out local 162–166 (f1043–f1047).
- **Motion:** Pao keeps sucking (pull every 12 frames), level 0.55 → 0.45; bus grows.
- **Action line:** as B03-SH02 (`PAO sucks fast`), mittens.
- **Hand lines:** RIGHT mitten on the cup (back, thumb up); LEFT mitten under the base (edge, thumb hidden).
- **Sound:** `S19` riser **holds and drops quieter** under the fact from local 5. `S05` local 5: inset pop (same sound as B01-SH03), and its reverse at local 162. `S20` local 8: a thick book flopping open, a soft paper thump and a page whisper, 0.4 s. `S21` local 106: a felt-pen squeak drawing the ring, 0.5 s. `S18` slurps continue softly. **Mix:** hold (line clear).
- **Cut:** hard cut out at f1049 (gap 34.78–35.10 s), after the inset is out.
- **Build:** hard (fast-suck cycle on a full figure; bus approach states). Start from: `src/painted/edu41/set.ts` EAST view of `paintStop`, `new: minibus-school` approaching state (SP41-4); `clip-circle.ts`; book pictogram (episode SVG).
- **Entry → exit:** inset off, bus x −24 → inset off, bus x −14, level 0.45.
- **Acceptance:** local 120: ring closed round the pictogram, no legible text in the book; inset clear of Pao's face; bus left of Pao.

### B03-SH04 — "โอ๊ย… ไม่ทิ้ง… ไม่ทิ้ง!" (the bus brakes behind him)

- **Range:** [1049, 1141) · 92 frames · 34.97–38.03 s · local = f − 1049.
- **VO:** PAO L12 (35.10–37.85 s; "โอ๊ย" f1053, first "ไม่ทิ้ง" f1083, second "ไม่ทิ้ง" f1109 ±5). **Captions:** K20 [1053, 1141).
- **Staging:** Pao at P-A facing +x, front view (projected x 787 → 809, head top 651 → 646, feet 1155 → 1208); the bus at screen left, its front braking from x −8 to +1.0 (front corner on screen x 653 → 598; at the end the bus nose fills the left half, y 226–1339). The bus passes on the road side, never between the lens and Pao.
- **Camera:** `ycam(4.00, 1.40, 0.10, −96.8, 1100, 700)` → `ycam(3.80, 1.40, 0.10, −97.0, 1155, 700)` local 0–91, slow (hold-drift 5 %). Look target (−6, 1.3, 1.3).
- **Motion:** LEFT palm on the forehead from local 0; sucks between words local 14 and 48; S stars (Ø 70) pop at local 34 and local 60 on each "ไม่ทิ้ง"; eyes watering from local 40. Bus: x −8 → +1.0 with ease-out (decelerating), a nod of its front end local 72–82 (body pitch 1.5° → 0).
- **Action line:** `PAO groans and sucks: weight on both feet knees slightly bent, RIGHT hand holds the cup at the lips at 1.30 m, LEFT palm on the forehead at 1.45 m (P24 facepalm, LEFT), looks at the lens, eyes watering`. Faces `ouch` → `talk` → `sad`.
- **Hand lines:** RIGHT mitten on the cup (shows back, fingers screen right → thumb up); LEFT mitten on the forehead (shows back, fingers screen left → thumb up).
- **Sound:** `S22` local 34 and local 60: two small zings, size S of S10, 0.4 s each. `S23` local 30: air brakes and a long brake squeal-hiss as the bus slows, heavy, close behind, 1.5 s. `S19` climbs again to its peak at local 88. **Mix:** build to the peak.
- **Cut:** hard cut out at f1141 (gap 37.85–38.17 s).
- **Build:** hard (P24 facepalm with the LEFT hand plus sucking, groan faces; bus braking past). Start from: kit `P24 facepalm`, `EXPRESSIONS` `ouch`, `talk`, `sad`; `new: minibus-school` side state (SP41-4).
- **Entry → exit:** bus front x −8 → x +1.0 braking; level 0.45 → 0.40.
- **Acceptance:** local 34 and 60: one star per "ไม่ทิ้ง"; the bus never crosses Pao; face above y 1060.

### B04-SH01 — "ข่าวดีคือ แป๊บเดียวก็หาย" (relief)

- **Range:** [1141, 1200) · 59 frames · 38.03–40.00 s · local = f − 1141.
- **VO:** NARR L13 (38.17–39.83 s; "ข่าวดี" f1145). **Captions:** K21 [1145, 1200).
- **Staging:** Pao at P-A, front view (projected head top 458 → 444, chin 736 → 760, waist 899 → 945); the shelter shade behind him; the shelter fringe moving. **The bus is not in frame** (deviation: from the FRONT family the stopped bus at x ≥ 2.40 projects at x ≥ 1551, off frame; it is heard: idle S27 and the door hiss S40).
- **Camera:** `ycam(−0.15, 1.40, 1.05, 28.3, 1000, 560)` → `ycam(−0.05, 1.40, 0.90, 27.6, 1000, 560)` local 0–58 (push 10 %, arc 0.7°).
- **Motion:** forehead mark fades local 0–20; face unknots local 10–24; warm wash +4 % local 4–20; LEFT hand lowers from the forehead to his side local 18–40 (ends AN14); careful breath local 40–50 (shoulders up 0.015 m and down).
- **Action line:** `PAO recovers: weight on both feet, LEFT hand lowers from the forehead to his side (ends AN14), RIGHT hand holds the cup at chest height 1.15 m, looks up and to his left (relief)`. Face `ouch` → `relieved`.
- **Hand lines:** `PAO RIGHT hand, mitten wrap on the cup, shows back, fingers screen right` → thumb up (camera about 1.4 m: five-finger allowed; mitten chosen to match B03 and B04-SH02, recorded). LEFT mitten relaxing open as it drops, ends at rest showing its back, thumb toward the midline (front view, AN14).
- **Sound:** `S19` riser **releases** at local 4 into `S24`: a bright happy sting, marimba and ukulele up-run, 1.2 s. `S40` local 6: the bus's pneumatic folding door, a short double hiss and a soft rubber thud, off screen right, 0.8 s. `S25` local 24: bright afternoon birdsong, a bulbul's chirpy phrase, mid-distance, 1.5 s. `S26` local 10: a soft breeze through the tin fringe, a light metallic rustle, 2 s. `S27` local 6: the bus engine idling, low, steady, from here to B06-SH02. **Mix:** release.
- **Cut:** hard cut out at f1200 (gap 39.83–40.15 s).
- **Build:** hard (LEFT arm lowering motion, face change). Start from: kit `P24` → rest, `EXPRESSIONS` `ouch`, `relieved`; `set.ts` FRONT view of `paintStop` with fringe motion (ambient clock).
- **Entry → exit:** palm on the forehead, mark on → hand at his side, face relieved.
- **Acceptance:** local 40: LEFT arm at rest (wrist at crotch height, AN14); face above y 1060.

### B04-SH02 — "หายแล้ว… รอดแล้ว!" / "ข่าวร้ายคือ บางคนหายแล้ว…" (low hero angle)

- **Range:** [1200, 1335) · 135 frames · 40.00–44.50 s · local = f − 1200.
- **VO:** PAO L14 "หายแล้ว… รอดแล้ว!" (40.15–42.28 s; "รอดแล้ว" f1239) · NARR L15a "ข่าวร้ายคือ บางคนหายแล้ว…" (42.60–44.42 s; "ข่าวร้ายคือ" f1278, "บางคนหายแล้ว" f1306). **Captions:** K22 [1205, 1278) · K23 [1278, 1335).
- **Staging:** Pao at P-A, front view, against the pale sky; the shelter roof edge at frame top left (projected roof edge (199, 204) → (162, 256)); nothing below the knee (knee y 981 → 1190). Projected head top 471 → 569, chin 633 → 762; the raised cup top (0.40, 2.05, −0.20) at y 297 → 368.
- **Camera:** `ycam(0.70, 0.55, 1.40, −7, 800, 600, pitch 22)` → `ycam(0.70, 0.85, 1.30, −7, 800, 600, pitch 22)` local 0–134 (crane up 0.30 m; the one low camera). Pitch on (verticals converge on purpose: comic heroics).
- **Motion:** RIGHT arm raises the cup straight up local 0–14 (to 1.95 m), grin `laugh` local 10; hold the trophy to local 74; the cup comes down to the lips local 74–90 ("ข่าวร้ายคือ"); one happy sip local 90; still grinning with the straw to the cut.
- **Action lines:** `PAO raises the cup in triumph: weight on both feet, RIGHT arm straight up with the cup at 1.95 m, LEFT fist at the chest 1.15 m, looks up at the cup`; then `PAO sips the cup` (RIGHT hand brings the cup from 1.95 m to the lips at 1.32 m). Faces `laugh` → `happy` with the straw.
- **Hand lines:** RIGHT mitten wrapping the cup while raised, shows back, fingers screen right → thumb up. LEFT mitten fist at the chest, shows back → thumb up.
- **Sound:** `M01` back full and bright from local 0 under L14. `S28` local 90: one happy contented sip, 0.5 s. Music thins to bass only from local 106 (f1306, "บางคนหายแล้ว…"), a held breath. `S27` idle, `S02`. **Mix:** lift, then drop to bass.
- **Cut:** hard cut out at f1335 (in the gap 44.42–44.62 s, 4 frames before "มีรอบสอง").
- **Build:** hard (raise-and-lower arm motion with the cup, low pitched camera). Start from: kit `P08 celebrate_V` adapted to one arm, `EXPRESSIONS` `laugh`, `happy`; `ycam` pitch; `ENV-SKY`.
- **Entry → exit:** cup 0.38 at the chest → 0.35 at the lips, grinning.
- **Acceptance:** local 14: arm straight, cup lid above the head top, AN04 arm length (W5.3 AD-1; was ≥ 200 px); head above y 1060 every frame.

### B04-SH03 — "มีรอบสอง" (round two)

- **Range:** [1335, 1372) · 37 frames · 44.50–45.73 s · local = f − 1335.
- **VO:** NARR L15b "มีรอบสอง" (44.62–45.55 s; onset f1339). **Captions:** K24 [1339, 1372).
- **Staging:** Pao at P-A, front view, extreme close: projected head top 316 → 285, forehead 441 → 430, chin 960 → 1026.
- **Camera:** `ycam(0.55, 1.42, 0.45, 0, 1100, 520)`; snap push f 1100 → 1265 (15 %) over local 4–8; picture-stage shake local 4–9 (±14 px, ±0.8°).
- **Motion:** local 0–3: grin with the straw (no change, hard silence). Local 4 (f1339): **XL star** (Ø 320, white with a red core, long ticks) explodes at the forehead; eyes pop `terrified`; the bowl cut jumps up 0.03 m local 4–8 and settles by local 14; the straw drops from the lips local 6–14; cool blue flash over the whole frame local 4–9 (6 frames, `#9fc7ff` at 45 % multiply, then off).
- **Action line:** face only; no limb in frame.
- **Sound:** **hard silence local 0–3** (music, birds and idle out). `S29` local 4: the biggest zing, XL: ice-crack snap with a longer high whine and a little wobble at the end, about 1.2 s, close; the viewer flinches with him; it sits under the VO word. `S27` idle returns local 20. **Mix:** drop then hit.
- **Cut:** hard cut in (4 frames before the word); hard cut out at f1372 (gap 45.55–45.87 s).
- **Build:** hard (face `terrified` with eyes popping, hair jump, straw drop). Start from: kit `EXPRESSIONS` `terrified`, `hair.ts` bowl cut offset; star XL (episode SVG).
- **Entry → exit:** grin → terrified, straw out.
- **Acceptance:** local 4: star, flash and VO onset on the same frame; forehead above y 1060.

### B05-SH01 — "ยายที่ป้ายรถ เอาลิ้นแปะเพดานปากให้ดู"

- **Range:** [1372, 1452) · 80 frames · 45.73–48.40 s · local = f − 1372.
- **VO:** NARR L16 (45.87–48.24 s; "เอาลิ้น" f1403, "ให้ดู" about f1436). **Captions:** K25 [1376, 1403) "ยายที่ป้ายรถ" · K26 [1403, 1452) "เอาลิ้นแปะเพดานปากให้ดู".
- **Staging:** YAI seated in shade left of centre, front view (projected x 427, head top 590, feet 1077: **seated 487 px**, mouth y 690); Pao standing in sun at frame right, foreground, cropped at the thigh (head top about y 296, forehead (761, 351), waist y 740); the shade line of the roof between them; the shop front behind YAI.
- **Camera:** `ycam(0.95, 1.05, 1.30, −26.0, 1080, 640)` → `ycam(0.85, 1.05, 1.20, −24.9, 1080, 640)` local 0–79 (arc 1.1°, push 5 %). Look target (−0.10, 0.95, −0.85). Deviation: eye moved in from (1.40, 1.05, 2.20), f 950 → 1080, so YAI's seated figure reaches 480 px.
- **Motion:** YAI already has her mouth open, tongue curled up to the roof of the mouth, RIGHT index pointing at it from local 0 (**before "เอาลิ้น"**); she leans forward 0.03 m local 0–10; nods once local 64–74. Pao, LEFT palm on his forehead, stares at her.
- **Action lines:** `YAI shows the tongue trick: seated, weight on the seat, LEFT hand holds her small cup on her lap at 0.55 m, RIGHT index finger points at her own open mouth at 0.95 m (elbow down near the ribs, AN13), looks at Pao`. `PAO stares: weight on both feet, LEFT palm on the forehead at 1.45 m, RIGHT hand holds the cup at chest height 1.15 m, looks at YAI` (head turned toward YAI within the shoulder line).
- **Hand lines:** `YAI RIGHT hand, mitten index point, shows back, fingers up and screen right toward her mouth` → thumb on the upper-left side. `YAI LEFT mitten on the cup, shows back` → thumb up. Pao as B03-SH04.
- **Sound:** `M01` drops to one gentle marimba line, slow and calm, local 0. `S30` local 2: the bench creaks softly as she leans, old wood, 0.4 s. `S02`, `S27` far. No vocal sound from YAI. **Mix:** drop.
- **Cut:** hard cut out at f1452 (gap 48.24–48.56 s).
- **Build:** hard (YAI tongue face decal `new: tongue-up-open` (SP41-2) and pointing pose `new: tongue-show-point`; Pao facepalm). Start from: `src/painted/edu41/set.ts` `YAI`, `PAO`, BENCH view of `paintStop`; kit `head.ts` (decal), gesture `point` (mitten).
- **Entry → exit:** tongue up, pointing → nod done, still pointing.
- **Acceptance:** local 0: the tongue reads as curled to the roof, not stuck out at Pao (SP41-2 acceptance at 270 px); YAI ≥ 480 px; both faces above y 1060.

### B05-SH02 — "ทริกนี้หมอแนะนำจริงนะ ลิ้นอุ่น ๆ ช่วยได้" (INSERT-HEAD return)

- **Range:** [1452, 1541) · 89 frames · 48.40–51.37 s · local = f − 1452.
- **VO:** NARR L17 (48.56–51.19 s; "ลิ้นอุ่น ๆ" f1503). **Captions:** K27 [1457, 1503) · K28 [1503, 1541).
- **Staging:** fixed plane, back in the **LF-HEAD state** (frost on the palate, no branches, no dial, no glow); the warm tongue (`#ff9a62`) on the floor of the mouth. The forehead stays in frame and plain: the diagram makes no claim about the pain here (F008 "may help"). Deviation: the board put the forehead out of frame; at scale 1.30 it is at y 406, in frame, so the claim is avoided by state instead.
- **Camera:** picture-stage scale 1.20 → 1.30 about the mouth (740, 900), local 0–88, slow.
- **Motion:** tongue rises local 51–60 (f1503) and presses flat against the frosty palate at local 60; a warm orange glow spreads from the tongue into the blue coat local 60–86; the frost softens at its edges (scallops round off, opacity 1.0 → 0.6) local 66–88; it does not vanish.
- **Sound:** `S11` paper tone. `S31` local 60: a soft warm "whoomp" as the tongue meets the palate, padded, low, 0.3 s; then a gentle frost-melt shimmer, soft high sparkle fading down, 1.2 s. Marimba line continues quietly. **Mix:** hold.
- **Cut:** hard cut out at f1541 (gap 51.19–51.51 s).
- **Build:** easy (warm-tongue state is coded, not rendered). Start from: `src/painted/edu41/insert41.tsx` (warm-tongue state), `looks.ts` LF-HEAD.
- **Entry → exit:** frost full → frost softened at its edges, tongue warm on the palate.
- **Acceptance:** frost still visible at the end; no glow on the forehead; mouth above y 1060.

### B05-SH03 — "แต่เปานึกว่ายายทำหน้าล้อ"

- **Range:** [1541, 1597) · 56 frames · 51.37–53.23 s · local = f − 1541.
- **VO:** NARR L18 (51.51–53.06 s; "หน้าล้อ" f1570). **Captions:** K29 [1545, 1597).
- **Staging:** over YAI's shoulder: her head and shoulder soft at frame left foreground (back three-quarter, projected head centre x 377 → 332, top y 582 → 575, depth 0.7–0.8 m, about 300 px wide); Pao in front view at centre right (x 585, head top 434 → 418, chin 625, feet 1154 → 1201); the stopped bus's upper side and the top of its open door visible above YAI's head at screen left (bus rear top (466, 274), door x about 200).
- **Camera:** `ycam(−1.30, 1.15, −1.36, 118.4, 1000, 620)` → `ycam(−1.24, 1.15, −1.31, 118.1, 1050, 620)` local 0–55 (push 6 %). Look target (1.4, 1.3, 0.1). Deviation: eye moved back and toward the shelter's end (board (−1.00, 1.15, −1.55), yaw 130) so YAI's head does not cover Pao and the bus shows.
- **Motion:** Pao squints at YAI local 4–14 (offended), chin up and head turns away toward his left local 26–36 ("hmph", f1567–f1577), LEFT hand drops from the forehead local 26–40 (AN14), straw back in local 36–42, eyes slide back to her local 46.
- **Action line:** `PAO takes offence: weight on both feet, RIGHT hand brings the cup to the lips at 1.30 m, LEFT hand drops from the forehead to his side (AN14), chin up, head turns away from YAI toward his left (within the shoulder line), eyes slide back to her`. Faces `suspicious` → `smug`. YAI still, tongue back in, calm.
- **Hand line:** Pao RIGHT mitten on the cup (shows back, fingers screen right → thumb up); LEFT mitten at rest by the end (back, thumb toward the midline).
- **Sound:** `S32` local 29: a tiny cartoon boing, 0.4 s (candidate `comedy_wobble-boing-tiny_01`). `S33` local 42: a short defiant slurp, 0.4 s. Marimba line. **Mix:** hold.
- **Cut:** hard cut out at f1597 (gap 53.06–53.38 s).
- **Build:** hard (head turn, arm drop, YAI back three-quarter view). Start from: kit `EXPRESSIONS` `suspicious`, `smug`, `headCock`; `paintFigureAt` `facing` for YAI (back quarter, view cues on).
- **Entry → exit:** palm on the forehead → nose up, sucking; cup 0.30.
- **Acceptance:** every frame: YAI's head clear of Pao's face; Pao's face above y 1060.

### B06-SH01 — "เปาซัดอึกสุดท้าย"

- **Range:** [1597, 1638) · 41 frames · 53.23–54.60 s · local = f − 1597.
- **VO:** NARR L19a (53.38–54.47 s). **Captions:** K30 [1601, 1638).
- **Staging:** Pao at P-A, front view, head and cup; sky at top. Projected head top 370 → 356, chin 712 → 729; the tipped cup top at y 284 → 260.
- **Camera:** `ycam(0.55, 1.25, 0.95, 0, 1000, 620)` → `ycam(0.55, 1.26, 0.85, 0, 1000, 620)` local 0–40 (push 8 %).
- **Motion:** head tips back and the cup tips up local 0–6; drains local 6–20 (level 0.30 → 0); lowers the cup local 20–24; **crushes it flat in his RIGHT fist local 24–30**, the dome lid popping local 27; hold the fist local 30–40. Kept as its own shot (L19 reads 2.27 s; the brief's merge option not taken).
- **Action line:** `PAO drains the cup: weight on both feet, head tipped back, RIGHT hand tips the cup up at 1.40 m with the straw in the mouth, LEFT arm hangs; then the RIGHT fist squeezes the cup flat at chest height`. Faces `cheeks-sucked` (head back) → `angry`-small on the crush.
- **Hand lines:** `PAO RIGHT hand, five-finger wrap, cup tipped up, shows back, fingers screen right and up` → thumb upper edge; on the crush `PAO RIGHT hand, five-finger fist round the crushed cup, shows back, fingers screen right` → thumb up.
- **Sound:** `M01` bass only, out by local 30. `S34` local 2: one long final slurp ending in a dry, rattly empty-cup gurgle, 0.7 s (shortened from 1.0 s to end before the crush). `S35` local 24: the cup crunch, thin plastic crumpling with the dome lid popping, crisp, close, 0.4 s. **Mix:** hit.
- **Cut:** hard cut out at f1638 (gap 54.47–54.70 s).
- **Build:** hard (five-finger crush; the 3D crushed state does not exist yet, SP41-1). Start from: `src/painted/edu41/hand41.tsx`, `cup41.ts` (`level` 0.30 → 0, new crushed mesh matching the 2D `crushedCup` in looks.ts); kit `hand3d.tsx` fist.
- **Entry → exit:** cup 0.30 at the lips → crushed flat in the RIGHT fist at the chest.
- **Acceptance:** local 30: the crush reads as a flattened clear cup with a bent straw and red residue (matches F-22); face above y 1060.

### B06-SH02 — "แล้วกุมหัวขึ้นรถ"

- **Range:** [1638, 1675) · 37 frames · 54.60–55.83 s · local = f − 1638.
- **VO:** NARR L19b (54.70–55.65 s). **Captions:** K31 [1641, 1675).
- **Staging:** the bus's kerb side and the open folding door; the crossed-cup sticker on the front leaf's glass (projected (439, 546) → (431, 532), Ø 0.16 m ≈ 60 px); Pao arrives at the door (cut across the 7.5 m walk), **back three-quarter view** (facing +z, `paintFigureAt` `facing`, his right side slightly to the lens): start on the pavement at (8.45, 0, −0.15), projected x 648, head top 721, feet 1323 (602 px); end on the top step at stop (8.62, 0.30, 0.70) = bus (0.75, −0.30, 0.92), projected x 464, head top 628, feet 1139 (**511 px**), inside the door opening (x 415–681). LEFT palm on his forehead, crushed cup in his RIGHT fist by his side.
- **Camera:** `ycam(9.90, 1.45, −2.60, −155.0, 1100, 760)` → `ycam(9.75, 1.45, −2.45, −156.3, 1100, 760)` local 0–36 (slow truck). Look target (8.5, 0.9, 0.4). Deviation: board DOOR camera (11.0, 1.45, −1.40), yaw 240 loses Pao behind the bus's front side wall once he is on the step (the ray to him crosses the side at x 9.06, past the door's front edge 8.9); this camera keeps him inside the opening.
- **Motion:** R foot onto the lower tread local 6 (contact local 8), L foot onto the top step local 18 (contact local 22), R foot joins local 30; slight forward lean; planted foot stays put (AN10). Driver not visible (inside, behind the windscreen glare).
- **Action line:** `PAO climbs the bus step: weight moves onto the R foot on the lower step (0.0 m, inside the door) then the L foot on the top step (0.30 m), LEFT palm on the forehead, RIGHT fist holds the crushed cup down by his side, looks at the step`.
- **Hand lines:** back three-quarter view: LEFT mitten on the forehead, elbow out to screen left (his LEFT arm on screen left in a back view), hand mostly hidden by his head; RIGHT mitten fist with the crushed cup at screen right by the hip, palm side toward the lens, thumb hidden (back view, hanging: hand-drawing section 3).
- **Sound:** `S27` diesel idle close. `S36` local 8 and local 22: two hollow footsteps on the bus's ribbed metal steps, rubber sole on ribbed steel, 0.25 s each. `S02` cicadas. **Mix:** hold.
- **Cut:** hard cut out at f1675 (gap 55.65–55.97 s).
- **Build:** hard (step-up walk with a held forehead pose; bus exterior side with the open door, SP41-4). Start from: kit `walk-in-from-left` adapted to a step-up, `paintFigureAt`; `new: minibus-school` stopped state, door open (SP41-4); `set.ts` `STICKER`, `busToStop`.
- **Entry → exit:** on the pavement at the door → both feet on the top step.
- **Acceptance:** contact frames local 8 and 22: foot sole on the tread with a contact shadow; Pao ≥ 480 px and inside the door opening at the end; sticker visible above-left of his head.

### B06-SH03 — "อ้าว หมดแล้วเหรอ…" (LF-BUS)

- **Range:** [1675, 1737) · 62 frames · 55.83–57.90 s · local = f − 1675.
- **VO:** DRIVER L20a "อ้าว หมดแล้วเหรอ…" (55.97–57.71 s; "อ้าว" f1679, "หมดแล้วเหรอ" f1707). **Captions:** K32 [1679, 1737).
- **Staging:** = LF-BUS (v6, measured): driver at screen right from behind over his seat back (head x 867, y 483–730), hands on the rim; Pao on the top step at screen left (head x 317, y 645–820, lead 667 px), three-quarter front facing screen right, LEFT palm on the forehead, crushed cup in his RIGHT fist at (292, 972); sticker (268, 571) on the folded front leaf; rail on the rear door post x 15; door opening x 29–260; sun patch on the top step.
- **Camera:** `ycam(−0.20, 1.40, −1.00, 168, 820, 590)` → `ycam(−0.19, 1.40, −0.93, 168, 850, 590)` local 0–61 (slow push; end = `LF_BUS_CAM`).
- **Motion:** driver: torso turns 25° to his left local 0–10, head to left profile local 2–12, brows up local 4 (`surprised` small), eyes down on the cup local 12; mouth `talk` on the line. Pao: eyes on the driver; weak nod local 46–54. Both driver hands stay on the wheel.
- **Action lines:** `DRIVER turns to Pao: seated, weight on the seat, both hands on the wheel rim at 0.85 m, torso turned about 25° to his left, head in left profile at the shoulder line, looks at the crushed cup` (AN11). `PAO stands on the top step: weight on both feet on the step, three-quarter front facing screen right, LEFT palm flat on the forehead at 1.45 m with the elbow forward and down at 1.15 m, RIGHT fist holds the crushed cup in front of his right thigh at 0.85 m, looks at the driver` (`new: clutch-forehead-elbow-in`).
- **Hand lines:** `DRIVER LEFT hand, mitten grip on the rim at screen left of his torso, shows back, fingers up` → thumb screen right. `DRIVER RIGHT hand, mitten grip on the rim at screen right, shows back, fingers up` → thumb screen left. `PAO LEFT hand (far), open mitten flat on the forehead, shows back, fingers up and screen left` → thumb lobe upper-right. `PAO RIGHT hand (near), mitten fist round the crushed cup, shows back, fingers down` → thumb on the screen-right edge.
- **Look:** take M4 (driver head size), M5 (sign back and sticker size) and M6 (soft sun patches) at build; the sticker Ø 0.16 (brief R1.2).
- **Sound:** `S27` idle, inside and roomier; `S37` local 0: the dash fan's small hum. Silence after "หมดแล้วเหรอ…" local 56–61 (idle and cicadas only). **Mix:** hold.
- **Cut:** hard cut out at f1737, inside the measured pause 57.71–58.07 s (the half beat of silence is split across the cut; the locked track allows no longer pause).
- **Build:** hard (driver turn-in-seat motion and head turn; approved still, motion new). Start from: `src/painted/edu41/looks.ts` LF-BUS (`LF_BUS_CAM`, `DRIVER_AT`, `PAO_BUS`, `paintHeadSide`, `crushedCup`), `set.ts` `paintBus`.
- **Entry → exit:** driver facing forward, turning → head in profile, eyes on the cup; Pao nodding.
- **Acceptance:** local 12 onward: driver eyes on the cup (AN11); driver head ≤ 1.3 × Pao's head (M4); Pao's face and the cup above y 1060.

### B06-SH04 — "วันนี้ร้อน ลุงให้ถือขึ้นได้นะ" (reverse, hold; ending)

- **Range:** [1737, 1887) · 150 frames · 57.90–62.90 s · local = f − 1737.
- **VO:** DRIVER L20b "วันนี้ร้อน ลุงให้ถือขึ้นได้นะ" (58.07–60.84 s; "วันนี้ร้อน" f1742, "ลุงให้ถือขึ้นได้นะ" f1784, line end f1825), off screen right. **Captions:** K33 [1742, 1830); no card in the hold.
- **Staging:** REVERSE, on the rear side of the driver–Pao line (matches SH03: Pao looks screen right, the driver off screen right). Pao on the top step at bus (0.74, −0.30, 0.92), **front view** (`squareToCam`), waist up: projected x 612 → 617, head top 338 → 335, chin 683 → 707, crushed cup at the chest (0.70, 0.80, 0.85) y 735 → 765, waist y 885 → 925 (the band crosses his thighs). Through the door opening behind him (rear edge x 155 → 128; the opening runs to about x 630): the sunlit pavement and a shophouse wall. The folded front leaf at frame right with the **sticker at (673, 215) → (681, 204), Ø 0.16 m ≈ 110 px**, above-right of his head top. YAI not in frame (behind the bus). The driver's head is beside and behind the lens (not visible).
- **Camera (settled, new):** `ycam(−0.33, 1.20, 0.395, 112, 1000, 380)` → local 50 `ycam(−0.27, 1.20, 0.42, 112, 1000, 380)` (ease-out push 6 %), then f 1000 → 1020 local 50–149 (still-drift 2 % through the hold). `hy` 380 (lens shift, verticals stay vertical) puts his face at about y 500 from an eye 0.10 m above his eye line (looking slightly down on him). Replaces the board's `hy`-less estimate (hy 960 put his chin at y 1262, in the band).
- **Motion:** eyes on the driver (screen right of the lens) local 0–58; on "ถือขึ้นได้" (about local 60) his eyes drop to the crushed cup as the RIGHT fist lifts it to the chest local 56–70; eyes back to the driver local 78; LEFT hand slides down off his forehead to his side local 80–96 (AN14); face falls flat local 90–98 (`new: deadpan-deflated`: half-lidded eyes, mouth a flat line; `sad` if not built); hold still from local 98 to 149 (breathing only, ambient clock).
- **Action line:** `PAO deflates: weight on both feet on the step, LEFT hand slides from the forehead to his side (ends AN14), RIGHT fist lifts the crushed cup to chest height 1.10 m to look at it, looks at the cup then the driver`. Face `tired` → `new: deadpan-deflated`.
- **Hand lines:** `PAO RIGHT hand, five-finger fist round the crushed cup, shows back, fingers screen right` → thumb up (lens about 1.1 m: five-finger, `Hands3D` with the 3D crushed cup, SP41-1). `PAO LEFT hand, five-finger, open, shows back as it drops, fingers down at rest` → thumb toward the midline (screen right in front view).
- **Sound:** `S27` idle inside; `S37` fan. **Ending (UT15):** `S38` local 91 (f1828): one deflating tuba note falling a fourth, soft, a sigh, not a fart, about 1.0 s (candidates `comedy_sad-low-trombone-note_01`, `comedy_poof-tuba-small_01` only if they match the design). `S39` local 125 (f1862): from outside through the door, YAI's single small contented slurp, distant, a little bright, 0.4 s, after the tuba's tail. Then idle and cicadas to f1886. No music. **Mix:** drop, then release on the slurp.
- **Cut:** hard cut in at f1737; end of the video at f1887 (the hold is 62 frames after the VO, f1825–f1887).
- **Build:** hard (new camera, front-view Pao with a five-finger fist and the 3D crushed cup, LEFT arm slide, new deadpan face). Start from: `src/painted/edu41/looks.ts` `SH04_CAM` (update to these values), `PAO_BUS`, `STICKER`; `set.ts` `paintBus` (door opening and street from the reverse side), `hand41.tsx`, `cup41.ts` crushed mesh; kit `EXPRESSIONS` `tired`, `sad`.
- **Entry → exit:** palm on the forehead, cup by the thigh, eyes on the driver → hand at his side, cup at the chest, deadpan; hold.
- **Acceptance:** local 0: face y 330–710, above y 1060; sticker in frame above-right of his head and readable at 360 px; local 98–149: no camera stop (drift continues), no caption; S38 then S39 in that order, both after the VO.

## Dependencies and open items

Every value below is decided; none blocks `ready-for-dev`. Boss works in beat batches (hard/easy per the Build lines); Ton makes the cues from the Sound lines.

| ID | Owner | Dependency / acceptance | Status |
| --- | --- | --- | --- |
| SP41-1 | Boss | Slush cup levels 0.97 → 0 in `Hands3D` and 2D (mitten twin); YAI's small pale-green cup (0.12 m); **3D crushed state** matching the 2D `crushedCup` (hourglass, caved lid, bent straw, red residue) for B06-SH01 and B06-SH04. Acceptance as the brief's SP41-1. Fallback: 2D crushed cup under a five-finger fist rendered as a mitten close (Film records the UT14 exception) | open (level 1.00 and 2D crushed built) |
| SP41-2 | Boss | `new: tongue-up-open` decal for YAI (B05-SH01): mouth open, tongue curled up to the roof, reads at 270 px as "tongue to the palate", not stuck out. Fallback: YAI points at her closed mouth; the insert carries the tongue | open |
| SP41-3 | Boss | Pulse dot (B02-SH04), dim fade (B02-SH05), warm-tongue state (B05-SH02) rendered and checked against the picture limits | open (coded, not rendered) |
| SP41-4 | Boss | `new: minibus-school` exterior: far dot (B03-SH01), approaching side three-quarter (B03-SH02–SH03), braking near side (B03-SH04), stopped kerb side with the open folding door and two steps, sticker Ø 0.16 on the front leaf (B05-SH03 upper body, B06-SH02). Fallback: painted silhouette with turning wheels; the open door a dark opening with steps | open (not built) |
| CAST-YAI | Boss | YAI on the bench (sit-sip cycle, tongue-show-point, back three-quarter for B05-SH03); `yai-blouse` look as set.ts `YAI` | open (card exists, not rendered) |
| POSE | Boss | New poses: `clutch-forehead-cup-up` (B02-SH02), `drain-head-back` + crush (B06-SH01), step-up (B06-SH02), `deadpan-deflated` face (B06-SH04) | open |
| ENV-HEAT | Boss | Heat-shimmer layer for the far road (B03-SH01, B01-SH03 left edge): check the kit's atmosphere layers first (ENV-P02) | open |
| M1 | Boss | STOP-R2-M1: the screen-right cheek light is a feathered rim along the cheek contour (F-11), no hard-edged polygon (B01-SH01, B01-SH02, all FRONT closes) | open |
| M2 | Boss | STOP-R2-M2: the snowflake-cup icon is a drawn icon: butter-yellow disc Ø 0.025 m with a white cup silhouette and a six-arm snowflake, not a plain dot; the clear wall reads clear (wall alpha down until the red slush reads through it, plus the pale rim line and highlight stripe of F-10) | open |
| M3 | Boss | STOP-R2-M3: remove the flat pink octagon on the right wall; if the bougainvillea pot (+3.0, 0, −3.6) is in view, paint it as an irregular cluster of small magenta dabs with leaves, lower contrast than Pao | open |
| M4 | Boss | BUS-R2-M4: the driver's profile head overlay (`paintHeadSide`) at the kit `man-elder` head size against his body card, target ≤ 1.3 × Pao's head on screen at B06-SH03's end (was 1.4 ×), head no wider than his shoulders; camera unchanged | open |
| M5 | Boss | BUS-R2-M7: sticker Ø 0.16 m inside its leaf's glass (brief R1.2); the round school-sign back gets its mount bracket and a thin rim so it reads attached, or is dropped | open |
| M6 | Boss | BUS-R2-M6: sun patches on the steps and floor with feathered edges, not hard translucent sheets | open |
| M7 | Boss | HEAD-R2-M2: the neck runs into the collar with no closing line; collar flaps attached (all insert shots) | open |
| SND | Ton | Cue sheet from the Sound lines: S01–S40, M01 (one 100 bpm loop with the stops, the bass-only thins and the outro); candidates confirmed by listening | open |
| CAP | Editor | Caption EC01 phone-size check per card; record EC03 opacity if any box is used | open |

Element captures: the approved look stills (v6) are the captures: `out/edu41/looks/v6/LF-STOP-F0.png`, `LF-STOP.png`, `LF-HEAD.png`, `LF-HEAD-L08.png`, `LF-BUS.png`, sheet `out/edu41/looks/v6/sheet.png` (source `src/painted/edu41/looks.ts`, checkout above; limitations: stills only, no motion, no YAI, no bus exterior). Editor scene sample: B02-SH02 → B02-SH05 (the stab and the dial, f455–f786).

## Change log

- 2026-11-28 `EDU-EP41-BOARD-R2.1` — film-apply (W5.3 batch check, [fixlist.md](fixlist.md) F-34–F-47): accepted as built, overriding the block text: B04-SH02 cup lid just above the head top (AD-1); B05-SH03 YAI in left profile at frame left, bus behind PAO at screen right (AD-2); B01-SH02 cup in frame during the forehead hold (AD-3); B03-SH01 PAO full length, road left of him (AD-4); B06-SH02 kit walk instead of a step-up rig (AD-5); B06-SH01 the drain is read by the cup tilted ≥ 45°, not by a head tip (F-37). Timing, lines, cues and IDs unchanged.
- 2026-11-27 `EDU-EP41-BOARD-R2` — Film (W5.1): first timed write from `EDU-EP41-VOICE-R1` (62.87 s, untrimmed; durationFrames 1887). Integer frames for every cut, motion and cue; captions K01–K33 windows; camera lines settled with the ycam projection (look shots = measured look cameras). Changes from R1.1 (estimated board): B01-SH02 f 950 with a lens-shift tilt (chin out of the band); B01-SH03 camera moved in (eye (1.45, 1.35, 3.0), f 1050; was (1.9, 1.40, 3.6), f 950: lead 365 → 504 px), rule inset moved to centre (330, 400) Ø 480; B02-SH02 hy 400; B03-SH01 hy 700 (Pao's chin out of the band); B03-SH02/SH03/SH04 eye z +0.05/+0.15/+0.10 (bus left of Pao's head; was −0.15/−0.20/−0.40); book inset centre (700, 360) Ø 480; B04-SH01 bus not in frame (off-frame from FRONT; heard as idle and the new door hiss S40); B04-SH02 pitch 22 with hy 600 (head out of the band); B05-SH01 eye moved in, f 1080 (YAI seated 487 px); B05-SH02 back in the LF-HEAD state (forehead in frame, plain); B05-SH03 eye (−1.30, 1.15, −1.36), yaw 118 (YAI clear of Pao; bus above her head); B06-SH01 kept separate; B06-SH02 camera (9.90, 1.45, −2.60), yaw −155, Pao back three-quarter (he stays inside the door opening); B06-SH04 camera settled with hy 380 (face at y 500; was hy 960, chin in the band); sticker Ø 0.18 → 0.16; new cue S40 (door hiss, in the brief's sound direction but missing from the board). Viewer-check M notes M1–M7 taken for shot build. Shot IDs, lines, beats, cue IDs S01–S39, reveals and cup levels unchanged.
- 2026-11-27 `EDU-EP41-BOARD-R1.1` — Film (look-frame fix round 1, [fixlist.md](fixlist.md)): B06-SH03 AISLE camera, new Pao pose, crushed cup; B06-SH04 on the rear side of the line, YAI by sound only; B02-SH05 branches dim, dial and lamps resized.
- 2026-11-27 `EDU-EP41-BOARD-R1` — Film (W2.2): first untimed storyboard from SCRIPT-R1 and BRIEF-R1; 23 shots, cue IDs S01–S39 and M01.
