# E49-C01-S01 — ทำไมคนหลงป่าถึงเดินวนเป็นวงกลม

Deliverable: `EDU-EP49-SHORT` · Revision: `EDU-EP49-BOARD-R2` · Status: `ready-for-dev` · Timing: `checked-with-audio` (`EDU-EP49-VOICE-R1`, 30 fps)
Inputs: script [EDU-EP49-SCRIPT-R1](script.md) (`L01`–`L17`, beats `B01`–`B05`) · fact-check [EDU-EP49-FC-R1](fact-check.md) (`FC-OPT-01`) · Film brief [EDU-EP49-BRIEF-R1](film-brief.md) (`VD49-01`–`VD49-05`) · voice lock [EDU-EP49-VOICE-R1](voice.md) ([measure](voice-measure.json)) · viewer check [r1](viewer-check-looks-r1.md) · delivery record [EDU-EP49-DELIVERY-R1](../delivery.md)
Target: `c179_implementation` · 30 fps · `durationFrames 1673` (`55.77 s`; audio `55.76 s`, end hold `2.0 s`) · `1080×1920` (9:16 portrait)
Evidence: runtime unverified · W3.1 look frames `r1` (`LF01`–`LF05` pass; `FS01` C fixes + M notes folded in below) · audio-measured `EDU-EP49-VOICE-R1` (`-16.2 LUFS`, W4.3 by-ear open) · R2 user-approved (2026-11-28)

## Intent and continuity

- **Audience change:** Creepy-curious mystery (`B01`: why do lost hikers walk in circles? Not ghosts—no sun) → schadenfreude comedy (`B02`: Kong brags & loops back to his own red ribbon) → escalating ghost panic (`B03`) → crisp science explanation (`B04`: overcast trial, not uneven legs, brain accumulates directional drift) → parking-lot payoff (`B05`: figure-8 map, car horn, 40-minute loop 100 m from the car).
- **Label `เรื่องสมมุติ` (`ER11`, fast-lane):** Off in `B01` (`f0–f238`, `L01`–`L03`); **ON from `B02-SH01` (`f239`, `L04`) through `B05-SH04` (`f1672`, 2.0 s hold)**.
- **Caption safe box (`EC04`):** `x 120–888`, bottom edge `≤ y 1344`, 71.4 px stroke-first (`EC01`). `K01` `"ทำไมคนหลงป่า"` on screen from frame 0 (`ER15`).
- **Look-frame anchors (W3.1):** `LF01` (`B01-SH01`), `LF02` (`B02-SH01`), `LF03` (`B04-SH01`), `LF04` (`B05-SH01`), `LF05` (`B05-SH03`). Reference code: `src/painted/edu49/looks.ts`, `src/painted/edu49/look.tsx`.

## Shot map

| Shot | Beat | Scene-local `[start, end)` | Dur | Line(s) | Claims / clues | Location / Look | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `B01-SH01` | `B01` | `[0, 85)` (`0.00–2.83 s`) | `85 f` (`2.83 s`) | `L01` (`0.03–2.67 s`) | `F001`, `ER15` | `SET-FOREST-MIST` (`LF01`) | `easy` |
| `B01-SH02` | `B01` | `[85, 126)` (`2.83–4.20 s`) | `41 f` (`1.37 s`) | `L02` (`3.03–4.01 s`) | `F007` | `SET-FOREST-MIST` | `easy` |
| `B01-SH03` | `B01` | `[126, 239)` (`4.20–7.97 s`) | `113 f` (`3.77 s`) | `L03` (`4.37–7.79 s`) | `F001`, `F005` | `SET-FOREST-MIST` (canopy) | `easy` |
| `B02-SH01` | `B02` | `[239, 326)` (`7.97–10.87 s`) | `87 f` (`2.90 s`) | `L04` (`8.15–10.69 s`) | `F008` (`เรื่องสมมุติ` ON) | `SET-FOREST-MIST` (`LF02`) | `hard` |
| `B02-SH02` | `B02` | `[326, 412)` (`10.87–13.73 s`) | `86 f` (`2.87 s`) | `L05` (`11.05–13.55 s`) | `F008`, `CL01` plant | `SET-FOREST-MIST` | `hard` |
| `B02-SH03` | `B02` | `[412, 539)` (`13.73–17.97 s`) | `127 f` (`4.23 s`) | `L06` (`13.91–17.78 s`) | `F008`, `CL02` plant | `SET-FOREST-MIST` | `hard` |
| `B02-SH04` | `B02` | `[539, 614)` (`17.97–20.47 s`) | `75 f` (`2.50 s`) | `L07` (`18.14–20.28 s`) | `F008`, `CL02` payoff 1 | `SET-FOREST-MIST` | `easy` |
| `B03-SH01` | `B03` | `[614, 702)` (`20.47–23.40 s`) | `88 f` (`2.93 s`) | `L08` (`20.64–23.21 s`) | `F008` | `SET-FOREST-MIST` | `hard` |
| `B03-SH02` | `B03` | `[702, 762)` (`23.40–25.40 s`) | `60 f` (`2.00 s`) | `L09` (`23.57–25.22 s`) | `F008`, `CL02` payoff 2 | `SET-FOREST-MIST` (shifted angle) | `hard` |
| `B03-SH03` | `B03` | `[762, 842)` (`25.40–28.07 s`) | `80 f` (`2.67 s`) | `L10` (`25.58–27.88 s`) | `F007`, `F008` | `SET-FOREST-MIST` | `hard` |
| `B04-SH01` | `B04` | `[842, 967)` (`28.07–32.23 s`) | `125 f` (`4.17 s`) | `L11` (`28.24–32.04 s`) | `F001`, `SRC001`, `SRC003` | `INSERT-RESEARCH` (`LF03`) | `easy` |
| `B04-SH02` | `B04` | `[967, 1093)` (`32.23–36.43 s`) | `126 f` (`4.20 s`) | `L12` (`32.40–36.25 s`) | `F004`, `SRC001`, `SRC002` | `INSERT-RESEARCH` | `easy` |
| `B04-SH03` | `B04` | `[1093, 1230)` (`36.43–41.00 s`) | `137 f` (`4.57 s`) | `L13` (`36.61–40.83 s`) | `F005`, `FC-OPT-01` | `INSERT-RESEARCH` | `easy` |
| `B05-SH01` | `B05` | `[1230, 1328)` (`41.00–44.27 s`) | `98 f` (`3.27 s`) | `L14` (`41.19–44.19 s`) | `F008` | `INSERT-MAP` (`LF04`) | `easy` |
| `B05-SH02` | `B05` | `[1328, 1432)` (`44.27–47.73 s`) | `104 f` (`3.47 s`) | `0.43 s` beat + `L15` (`44.70–47.57 s`) | `F008` | `SET-FOREST-MIST` → `SET-PARKING-LOT` | `hard` |
| `B05-SH03` | `B05` | `[1432, 1544)` (`47.73–51.47 s`) | `112 f` (`3.73 s`) | `L16` (`47.93–51.27 s`) | `F008` | `SET-PARKING-LOT` (`LF05`) | `hard` |
| `B05-SH04` | `B05` | `[1544, 1673)` (`51.47–55.77 s`) | `129 f` (`4.30 s`) | `L17` (`51.63–53.73 s`) + `2.0 s` hold | `F008`, `CL01` payoff | `SET-PARKING-LOT` | `easy` |

---

## B01-SH01 — ER15 Hook: crooked ribbon tree & footprint loop

- **Range:** `[0, 85)` (`85 f`, `0.00–2.83 s`) · VO `L01` `0.03–2.67 s` (shot-local `f1–f80`) · `เรื่องสมมุติ` OFF
- **Direction:** Low-medium shot on the crooked hero tree at `(0, 0, 0)` with the vivid red ribbon (`#e03131`) tied at `y = 1.35 m`, muddy circular footprints looping around the base in foreground, and a lone hiker silhouette in the thick mist behind. `K01` `"ทำไมคนหลงป่า"` visible at frame 0; picture moves immediately from frame 0 before `"หลงป่า"` (~1.3 s / `f39`). **Viewer-check `LF01` (`UT12`):** add subtle painted bark grain/strokes on the crooked trunk and painted moss/ground texture around the footprint loop.
- **Camera:** `cam: yaw 18, arc 14→22, r 3.6→3.1 m, eye 0.95, f 900` (eased push-in + 8° yaw arc from f0).
- **Action / Cast:** Distant silhouette figure (`back`, `P01`, blurred in `ENV-FOG` at `(0.4, 0, -2.5)`); no named Kong face yet.
- **VO:** `NARR`: `"ทำไมคนหลงป่า ถึงเดินวนเป็นวงกลม…"` (`K01`–`K02`)
- **Sound:** Cold hollow forest wind & faint dry leaf rustle; **no music**. (`NEEDS-GEN`: forest wind bed)
- **Mix:** `hold` (dry hook).
- **Build:** `easy` — `SET-FOREST-MIST` hero tree + bark/moss texture (`UT12`) + red ribbon + mud footprints + `ENV-FOG` (`fog.ts`) + silhouette figure; start from `src/painted/edu49/looks.ts`, `src/painted/kit/fog.ts`, `ycam.ts`.

## B01-SH02 — Folklore flip: not ghosts

- **Range:** `[85, 126)` (`41 f`, `2.83–4.20 s`) · VO `L02` `3.03–4.01 s` (shot-local `f6–f35`) · `เรื่องสมมุติ` OFF
- **Direction:** Tighter medium-close on the crooked tree trunk and red ribbon as an eerie pale mist wisp curls like a ghostly veil past the trunk—then abruptly dissipates/snaps away on `"ไม่ใช่ผีบังตา"`.
- **Camera:** `cam: yaw -12, arc -10→-16, r 2.4→2.1 m, eye 1.35, f 950`.
- **VO:** `NARR`: `"ไม่ใช่ผีบังตา"` (`K03`)
- **Sound:** Low eerie pizzicato pluck on `"ไม่ใช่ผีบังตา"` (shot-local `f6`) + soft mist-whoosh snap. (`NEEDS-GEN`)
- **Mix:** `hit` (pluck).
- **Build:** `easy` — reuses `SET-FOREST-MIST` + `ENV-FOG` wisp dissipation; start from `src/painted/kit/fog.ts`.

## B01-SH03 — Brain-drift hook: no sun in the canopy

- **Range:** `[126, 239)` (`113 f`, `4.20–7.97 s`) · VO `L03` `4.37–7.79 s` (shot-local `f5–f108`) · `เรื่องสมมุติ` OFF
- **Direction:** Upward angle into the misty pine canopy (`ENV-SKY` overcast): thick grey clouds swallow a faint pale sun disc; over the misty treetops, a clean glowing dashed path bends from straight into a loop on `"สมองเลยพาคุณวกกลับที่เดิม"`.
- **Camera:** `cam: yaw 5, arc 3→10, r 4.0→3.6 m, eye 1.5, pitch +22° (tilted up), f 900`.
- **VO:** `NARR`: `"แต่ไม่มีแดด สมองเลยพาคุณวกกลับที่เดิม"` (`K04`–`K05`)
- **Sound:** Soft curious marimba pulse enters under `"แต่ไม่มีแดด…"` (shot-local `f5`). (`NEEDS-GEN`)
- **Mix:** `lift`.
- **Build:** `easy` — `SET-FOREST-MIST` canopy + `ENV-SKY` (`sky.ts`) + animated dashed loop overlay; start from `src/painted/kit/sky.ts`, `fog.ts`.

---

## B02-SH01 — Kong struts in without a map (`เรื่องสมมุติ` ON)

- **Range:** `[239, 326)` (`87 f`, `7.97–10.87 s`) · VO `L04` `8.15–10.69 s` (shot-local `f5–f82`) · **`เรื่องสมมุติ` ON from f0 of this shot (scene `f239`)**
- **Direction:** Medium-wide tracking shot in `SET-FOREST-MIST`. Kong enters from frame left (`walk-in-from-left`), chest out, phone tucked in pocket, strutting confidently into the mist without checking a map. **Viewer-check `LF02` (`UT12` + Brief):** add subtle painted texture to forest ground and pine silhouettes, and animate the `walk-in-from-left` strut (not static `P01`).
- **Camera:** `cam: yaw 28, arc 24→32, r 3.2→2.9 m, eye 1.30, f 900` (tracks beside Kong).
- **Action / Cast:** `man-spiky, walk-in-from-left, smug` (`1.72 m`, `front` / `left`→`front` square to cam). Action line: `Kong struts into the misty trail: weight alternating R/L foot in walk-in-from-left, RIGHT and LEFT arms swinging relaxed (mitten), phone tucked in pocket, looks smugly ahead`.
- **VO:** `NARR`: `"อย่างก้อง เดินเข้าป่าแบบไม่ดูแผนที่"` (`K06`–`K07`)
- **Sound:** Crunchy dirt/leaf footsteps fade in; curious marimba pulse continues. (`NEEDS-GEN`)
- **Mix:** `hold`.
- **Build:** `hard` — `man-spiky` walk cycle (`walk-in-from-left`) + `smug` face + forest ground/pine texture (`UT12`) in `SET-FOREST-MIST`; start from `src/painted/kit/people.ts`, `motions.ts`, `figure-at.ts`.

## B02-SH02 — Kong brags: sense beats GPS (`CL01` plant)

- **Range:** `[326, 412)` (`86 f`, `10.87–13.73 s`) · VO `L05` `11.05–13.55 s` (shot-local `f5–f80`) · `เรื่องสมมุติ` ON
- **Direction:** Close-medium shot (`1.3 m`, thigh-up) of Kong (`quarter: 'right'`), `smug` talking face, raising his right hand to point confidently ahead/screen-right into the mist (`"เซนส์เราตรงกว่าจีพีเอส"`). **Viewer-check `FS01` C fixes (mandatory):** (1) frame as `1.3 m` thigh-up `quarter: 'right'` (never full-body `front`); (2) fix `Hands3D` right pointing hand chirality so the index finger is on top pointing outward/screen-right ahead and curled fingers sit below (never inverted/pointing inward at chest); (3) remove dark seam lines across both elbow joints (`AN15`); (4) keep left hanging hand clear of awkward hip/thigh overlap (`AN14`); (5) layer `ENV-FOG` behind Kong and his 3D hand so fog never washes over Kong's torso while leaving the 3D hand un-fogged on top.
- **Camera:** `cam: yaw 20, arc 18→24, r 1.35→1.25 m, eye 1.40, f 950` (`quarter: 'right'`, thigh-up).
- **Action / Cast:** `man-spiky, P05/mid-point, smug` (`talk` mouth). Action line: `Kong points ahead into the mist: weight on both feet, RIGHT hand in 3D point gesture (shows back/edge, index on top pointing screen-right at 1.35 m), LEFT arm relaxed clear of hip (mitten/3D), no elbow seam lines, looks smugly toward screen-right`. Hand line: `Kong RIGHT hand, point, shows back, index on top pointing screen-right`.
- **VO:** `KONG`: `"เชื่อดิ… เซนส์เราตรงกว่าจีพีเอส"` (`K08`)
- **Sound:** Confident upbeat acoustic/pizzicato strum under Kong's brag. (`NEEDS-GEN`)
- **Mix:** `lift`.
- **Build:** `hard` — 1.3 m thigh-up `quarter: 'right'` `Hands3D` (`midHands3D` / `point`) + `FS01` chirality/elbow-seam/fog-layering fixes + `smug` talking face; start from `src/painted/kit/mid-hands.ts`, `hand3d.tsx`, `activity-mouths.ts`.

## B02-SH03 — Rule of three: boulder, bush, ribbon tree (`CL02` plant)

- **Range:** `[412, 539)` (`127 f`, `13.73–17.97 s`) · VO `L06` `13.91–17.78 s` (shot-local `f5–f121`) · `เรื่องสมมุติ` ON
- **Direction:** Three-beat lateral tracking/cut sequence in `SET-FOREST-MIST`: Kong marches briskly past (1) the mossy boulder at `(-2.5, 0, 2.0)`, (2) the jagged fern bush at `(2.2, 0, 2.5)`, and (3) stops short in front-3/4 wide view facing the crooked tree with the bright red ribbon (`0, 0, 0`).
- **Camera:** `cam: yaw -25, arc -20→-30, r 3.8→3.4 m, eye 1.35, f 900` (front-3/4 wide, lighter mist).
- **Action / Cast:** `man-spiky, walk-in-from-left → P01, neutral → surprised`. Action line: `Kong marches past landmarks and stops at the crooked tree: weight alternating R/L foot then planted on both feet, arms swinging then stopping at sides (mitten), looks at the red ribbon`.
- **VO:** `NARR`: `"ผ่านหินก้อนเดิม… พุ่มไม้เดิม… แล้วก็ต้นไม้ผูกโบว์"` (`K09`–`K10`)
- **Sound:** Three rising pitched woodblock/marimba ticks synced to boulder (`f15`), bush (`f55`), tree (`f95`) + brisk footsteps. (`NEEDS-GEN`)
- **Mix:** `lift` (rising 1-2-3).
- **Build:** `hard` — `man-spiky` march-to-stop + 3 landmark props in `SET-FOREST-MIST`; start from `src/painted/kit/motions.ts`, `figure-at.ts`.

## B02-SH04 — Deadpan reveal: his own ribbon (`CL02` payoff 1)

- **Range:** `[539, 614)` (`75 f`, `17.97–20.47 s`) · VO `L07` `18.14–20.28 s` (shot-local `f5–f69`) · `เรื่องสมมุติ` ON
- **Direction:** Tight close-up on the bright red ribbon tied on the crooked bark in foreground, with Kong's `surprised` / deadpan-confused face visible just behind the trunk in soft mist (`headCock: -8°`).
- **Camera:** `cam: yaw 12, arc 10→16, r 1.6→1.45 m, eye 1.38, f 1000`.
- **Action / Cast:** `man-spiky, P01, surprised` (`headCock: -8`). Action line: `Kong stares at his own ribbon: weight on both feet, arms hanging at rest (mitten), head cocked -8°, looks at the red ribbon`.
- **VO:** `NARR`: `"โบว์ที่ตัวเองเพิ่งผูกเมื่อสิบนาทีก่อน"` (`K11`–`K12`)
- **Sound:** **Music drops dead** on `"เมื่อสิบนาทีก่อน"` (shot-local `f38`) with one dry woodblock hit. (`NEEDS-GEN`)
- **Mix:** `drop` → `hit`.
- **Build:** `easy` — red ribbon close prop + static `man-spiky` (`P01`, `surprised`); start from `src/painted/kit/figure-at.ts`, `expressions.ts`.

---

## B03-SH01 — Stubborn escalation: marching faster

- **Range:** `[614, 702)` (`88 f`, `20.47–23.40 s`) · VO `L08` `20.64–23.21 s` (shot-local `f5–f82`) · `เรื่องสมมุติ` ON
- **Direction:** Side-profile tracking shot (`view: 'right'`), mist noticeably thicker and darker than `B02`. Kong (`worried`/`angry` determined) marches fast across frame, refusing to accept it was the same tree.
- **Camera:** `cam: yaw 0, truck x -1.2→+1.2, r 2.8 m, eye 1.32, f 900`.
- **Action / Cast:** `man-spiky, run-left-to-right (brisk march), worried` (`right` profile). Action line: `Kong marches briskly right: weight driving forward R/L alternating step, arms pumping bent at elbows (mitten), looks stubbornly ahead`.
- **VO:** `NARR`: `"ก้องนึกว่าต้นแฝด เลยเดินจ้ำอ้าวหนีต่อ"` (`K13`–`K14`)
- **Sound:** Faster, heavier footsteps and short breaths + low eerie bowed drone fading in. (`NEEDS-GEN`)
- **Mix:** `lift`.
- **Build:** `hard` — brisk walk/march cycle + denser `ENV-FOG` tracking; start from `src/painted/kit/motions.ts`, `fog.ts`.

## B03-SH02 — Shifted loop: same tree again! (`CL02` payoff 2)

- **Range:** `[702, 762)` (`60 f`, `23.40–25.40 s`) · VO `L09` `23.57–25.22 s` (shot-local `f5–f55`) · `เรื่องสมมุติ` ON
- **Direction:** **Shifted camera angle (C179 risk fix):** higher, tighter reverse angle from behind the crooked tree's branches looking toward Kong in dense mist—visually distinct from `B02-SH03`. Kong skids to a stop (`startle-jump` / `gasp-recoil`), `scared` face, gasping at the same red ribbon in foreground.
- **Camera:** `cam: yaw 148, arc 144→154, r 2.5→2.2 m, eye 1.65, pitch -10°, f 950`.
- **Action / Cast:** `man-spiky, startle-jump / gasp-recoil, scared` (`talk` mouth). Action line: `Kong skids to a halt and recoils: weight back on both bent knees, elbows pulled in and hands raised near chest (mitten), looks wide-eyed at the red ribbon`.
- **VO:** `KONG`: `"เห้ย… ต้นเดิมอีกแล้วเหรอ"` (`K15`)
- **Sound:** Eerie low drone swells behind Kong's gasp (`f5`) + heavy skid footstep (`f1`). (`NEEDS-GEN`)
- **Mix:** `hit` (drone swell).
- **Build:** `hard` — `startle-jump`/`gasp-recoil` + `scared` talking face + shifted reverse tree framing; start from `src/painted/kit/motions.ts`, `activity-mouths.ts`.

## B03-SH03 — Ghost panic in the mist

- **Range:** `[762, 842)` (`80 f`, `25.40–28.07 s`) · VO `L10` `25.58–27.88 s` (shot-local `f5–f74`) · `เรื่องสมมุติ` ON
- **Direction:** Tighter push-in on Kong (`terrified`, `look-around` darting eyes left/right), thick cold mist swirling around his shoulders as he panics that ghosts are hiding the trail.
- **Camera:** `cam: yaw 160, arc 156→164, r 1.7→1.45 m, eye 1.42, f 1000`.
- **Action / Cast:** `man-spiky, look-around, terrified` (`P12` or `P03` tense shoulders). Action line: `Kong panics and glances around: weight on both feet, arms pulled tight to torso (mitten), head/eyes darting left and right`.
- **VO:** `NARR`: `"ก้องเริ่มหลอน… โดนผีบังตาแน่ ๆ"` (`K16`–`K17`)
- **Sound:** Ghostly wind shimmer + eerie drone peak. (`NEEDS-GEN`)
- **Mix:** `hold` (tension peak).
- **Build:** `hard` — `look-around` head/eye acting + `terrified` face + `ENV-FOG` swirl; start from `src/painted/kit/motions.ts`, `expressions.ts`.

---

## B04-SH01 — Overcast forest study: nobody walks straight

- **Range:** `[842, 967)` (`125 f`, `28.07–32.23 s`) · VO `L11` `28.24–32.04 s` (shot-local `f5–f119`) · `เรื่องสมมุติ` ON
- **Direction:** `INSERT-RESEARCH` (`LF03`) — Explanatory top-down/tilted field diagram on dark-slate ground (`#1b2631`) with overcast forest canopy silhouettes and grey clouds above. Four small walker markers start along a straight dashed target line; all four paths veer off into curved loops.
- **Camera:** `cam: fixed-plane picture push 1.00→1.07` (no 3D orbit on flat insert).
- **VO:** `NARR`: `"นักวิจัยให้คนเดินป่าวันฟ้าครึ้ม… ไม่มีใครเดินตรงได้"` (`K18`–`K19`)
- **Sound:** Drone clears to clean, bright analytical synth/marimba bed + crisp highlight ding on `"ไม่มีใครเดินตรงได้"` (shot-local `f72`). (`NEEDS-GEN`; candidate check `ui_notification-ding_01` at W5.2s)
- **Mix:** `release` → `lift` (clean science bed).
- **Build:** `easy` — painted `INSERT-RESEARCH` diagram + SVG animated walker curves; start from `src/painted/kit/painter.ts`.

## B04-SH02 — Not uneven legs: left & right loops

- **Range:** `[967, 1093)` (`126 f`, `32.23–36.43 s`) · VO `L12` `32.40–36.25 s` (shot-local `f5–f120`) · `เรื่องสมมุติ` ON
- **Direction:** `INSERT-RESEARCH` — Split explanatory graphic: on top/left, a simple silhouette of uneven legs gets a crisp red X (`#e03131`) crossing it out; below/right, a single walker marker traces a left-curving loop on Trial 1 and a right-curving loop on Trial 2 (alternating left/right arrows).
- **Camera:** `cam: fixed-plane picture push 1.00→1.06`.
- **VO:** `NARR`: `"ไม่ใช่เพราะขาไม่เท่ากัน คนเดิมยังวนซ้ายทีขวาที"` (`K20`–`K21`)
- **Sound:** Playful left-right panned pluck on `"ซ้ายทีขวาที"` (shot-local `f85`) + soft X-stamp thud (`f15`). (`NEEDS-GEN`)
- **Mix:** `hold`.
- **Build:** `easy` — painted diagram card + SVG X-mark & alternating left/right loop paths; start from `src/painted/kit/painter.ts`.

## B04-SH03 — One cause: sun & landmarks hidden, brain accumulates drift (`FC-OPT-01`)

- **Range:** `[1093, 1230)` (`137 f`, `36.43–41.00 s`) · VO `L13` `36.61–40.83 s` (shot-local `f5–f132`) · `เรื่องสมมุติ` ON
- **Direction:** `INSERT-RESEARCH` (`FC-OPT-01` binding) — Top band shows **both the sun and distant mountain/tree landmarks obscured behind thick mist/clouds**; below, a clean head/brain icon projects a straight forward arrow that accumulates small 2°–3° error ticks step-by-step until the path bends completely back into a closed loop. **Viewer-check `FS02` M fix:** scale up the two diagram sub-labels (`"เส้นตรง (มีแดด)"`, `"เดินวน (ไร้จุดสังเกต)"`) so they remain crisp and readable at 270 px phone size.
- **Camera:** `cam: fixed-plane picture push 1.00→1.08`.
- **VO:** `NARR`: `"พอไม่เห็นแดด สมองจะสะสมความเอียง จนพาวกกลับที่เดิม"` (`K22`–`K24`)
- **Sound:** Subtle curving synth/marimba riser resolving cleanly on `"ที่เดิม"` (shot-local `f115`). (`NEEDS-GEN`)
- **Mix:** `lift` → `release`.
- **Build:** `easy` — painted diagram + mist occlusion layer (`FC-OPT-01`) + scaled-up sub-labels (`FS02` M fix) + animated bending vector arrow; start from `src/painted/kit/painter.ts`, `fog.ts`.

---

## B05-SH01 — Top-down map reveal: figure-8 GPS loop

- **Range:** `[1230, 1328)` (`98 f`, `41.00–44.27 s`) · VO `L14` `41.19–44.19 s` (shot-local `f6–f96`) · `เรื่องสมมุติ` ON
- **Direction:** `INSERT-MAP` (`LF04`) — Overhead painted dark-forest map inside a phone screen frame: a glowing warm-orange/red GPS path curls into a ridiculous pretzel / figure-8 loop, zooming out slightly to reveal a `P` parking-lot icon right next to the loop.
- **Camera:** `cam: fixed-plane picture pull 1.08→1.00` (revealing proximity to `P` pin).
- **VO:** `NARR`: `"พอเปิดแผนที่ดู… เส้นทางก้องม้วนเป็นเลขแปด"` (`K25`–`K26`)
- **Sound:** Whimsical map-reveal chime + fast pencil/GPS trace scribble. (`NEEDS-GEN`)
- **Mix:** `lift`.
- **Build:** `easy` — painted overhead canopy map + phone UI frame + animated SVG pretzel trail; start from `src/painted/kit/painter.ts`.

## B05-SH02 — 0.43 s silence → Car horn & bush-parting reveal

- **Range:** `[1328, 1432)` (`104 f`, `44.27–47.73 s`) · `[0.43 s silent beat f0–f13]` + VO `L15` `44.70–47.57 s` (shot-local `f13–f99`) · `เรื่องสมมุติ` ON
- **Direction:** `SET-FOREST-MIST` → `SET-PARKING-LOT` transition. Kong (`shock`, `1.3 m` thigh-up `quarter: 'right'` / front-3/4) freezes during the `0.43 s` (`13 f`) beat as *beep-beep* sounds right behind the leaves, then reaches forward with both hands to part the green bushes, flooding the frame with warm golden afternoon sunlight (`#f7e6c4`) and revealing parked cars just meters away. **Viewer-check `FS01` C fixes (mandatory):** proper `Hands3D` right/left hand chirality pushing bush leaves outward, no dark elbow seam lines (`AN15`), and `ENV-FOG` layered behind Kong and his 3D hands.
- **Camera:** `cam: yaw 10, arc 6→14, r 1.35→1.25 m, eye 1.38, f 900` (`1.3 m` thigh-up `quarter: 'right'` / front-3/4).
- **Action / Cast:** `man-spiky, mid-open-door/part-bushes, shock`. Action line: `Kong parts the bushes ahead: weight shifting forward on both feet, RIGHT and LEFT hands in 3D pushing bush branches outward at 1.3 m (shows back/edge, proper L/R chirality, no elbow seam lines), looks wide-eyed through the gap`.
- **VO:** `[0.43 s silent beat]` → `NARR`: `"สุดท้ายเสียงแตรรถก็ดังหลังพุ่มไม้"` (`K27`–`K28`)
- **Sound:** **0.43 s near-silence** (`f0–f13`), then sharp realistic two-tap car horn *beep-beep* (`f10–f13`) right behind the leaves + crisp bush rustle (`f18`); warm afternoon ambience replaces the cold mist wind. (`NEEDS-GEN`)
- **Mix:** `drop` (`f0–f13`) → `hit` (car horn) → `release` (warm lot).
- **Build:** `hard` — `1.3 m` Kong `Hands3D` bush-parting arms/hands + `FS01` chirality/elbow-seam/fog-layering fixes + cool-to-warm lighting reveal; start from `src/painted/kit/mid-hands.ts`, `hand3d.tsx`, `figure-at.ts`.

## B05-SH03 — Friend in the parked car: 40 minutes around the lot!

- **Range:** `[1432, 1544)` (`112 f`, `47.73–51.47 s`) · VO `L16` `47.93–51.27 s` (shot-local `f6–f106`) · `เรื่องสมมุติ` ON
- **Direction:** `SET-PARKING-LOT` (`LF05`) — Warm sunlit reverse two-shot: `FRIEND` (`man-parted`, `tired`/`neutral`, deadpan talking) leans out the driver's window of `sedan-red` parked on warm asphalt; `KONG` (`man-spiky`, `shock`) stands stunned at the bush edge in foreground/side. **Viewer-check `LF05` M fixes:** (1) add painted foliage texture to background bushes (no flat geometric decagons/circles) and subtle painted texture to sky/asphalt bands (`UT12`); (2) caption text must match `L16` VO verbatim (`"ก้อง… วนรอบลานจอดรถมาสี่สิบนาทีแล้วนะ"`).
- **Camera:** `cam: yaw -35, arc -32→-40, r 3.2→2.9 m, eye 1.25, f 900`.
- **Action / Cast:** `man-parted` seated in `sedan-red` driver seat (`car-seat.ts` calibrated height, `left`/`front` 3/4 leaning out window, `tired` talking face); `man-spiky` (`P01`, `back`/`left` stunned at bush edge). Action line (Friend): `Friend leans out the car window: seated in driver seat, RIGHT arm resting on window sill (mitten), looks deadpan at Kong`.
- **VO:** `FRIEND`: `"ก้อง… วนรอบลานจอดรถมาสี่สิบนาทีแล้วนะ"` (`K29`–`K30`)
- **Sound:** Warm sunny afternoon birds & faint distant traffic hum; car window/idle tick. (`NEEDS-GEN`)
- **Mix:** `hold` (deadpan dialogue).
- **Build:** `hard` — `sedan-red` (`sedan.ts`) + `man-parted` seated in window (`car-seat.ts`) + dialogue acting + Kong in foreground + painted foliage/asphalt texture (`UT12`); start from `src/painted/kit/sedan.ts`, `car-seat.ts`, `figure-at.ts`.

## B05-SH04 — Callback punchline & 2.0 s hold (`CL01` payoff, `UT15`)

- **Range:** `[1544, 1673)` (`129 f`, `51.47–55.77 s`) · VO `L17` `51.63–53.73 s` (shot-local `f5–f68`) + `2.0 s` hold (`f68–f129`, `61 f` / `2.03 s`) · `เรื่องสมมุติ` ON
- **Direction:** Wide-medium deadpan tableau in `SET-PARKING-LOT`: Kong (`man-spiky`, `P01`, `shock`, slumped shoulders) stands right next to `sedan-red` with the misty forest bush-line absurdly close behind him; Friend watches deadpan from the car window. Gentle pull-back into a 2.0 s hold (`f68–f129`).
- **Camera:** `cam: yaw -22, arc -20→-26, r 3.6→3.95 m, eye 1.35, f 900` (slow pull-back into 2.0 s hold).
- **Action / Cast:** `man-spiky, P01, shock` (arms hanging limp at sides, mitten); `man-parted` in `sedan-red` (`neutral`). Action line: `Kong stands stunned beside the car: weight on both feet, arms hanging at rest (mitten), looks blankly toward the car/camera`.
- **VO:** `NARR`: `"เซนส์ตรงเป๊ะ… ตรงกลับมาที่รถเลย"` (`K31`–`K32`) → 2.0 s hold (`f68–f129`).
- **Sound (`UT15`):** One dry two-note deadpan pizzicato sting (high-to-low drop, ~0.6 s) on `"เลย"` (shot-local `f60`), then 2.0 s hold on warm afternoon birds & faint distant traffic. (`NEEDS-GEN`)
- **Mix:** `hit` (sting) → `release` (2.0 s warm hold).
- **Build:** `easy` — reuses `SET-PARKING-LOT` + `sedan-red` + static `man-spiky` (`P01`, `shock`); start from `src/painted/kit/sedan.ts`, `figure-at.ts`.

---

## Boss batches (W5.2)

- **`easy` batch (`boss-apply`, 9 shots):** `B01-SH01`, `B01-SH02`, `B01-SH03`, `B02-SH04`, `B04-SH01`, `B04-SH02`, `B04-SH03`, `B05-SH01`, `B05-SH04` — sets, inserts/diagrams, static `P01` holds, and `LF01`/`FS02` M fixes.
- **`hard` batch (`boss`, 8 shots):** `B02-SH01`, `B02-SH02`, `B02-SH03`, `B03-SH01`, `B03-SH02`, `B03-SH03`, `B05-SH02`, `B05-SH03` — character walk/march/recoil/look-around animation, `Hands3D` close shots with `FS01` C fixes, `sedan-red` seated dialogue, and `LF02`/`LF05` M fixes.

## Dependencies and open items

- **W5.2 Boss batches (`easy` + `hard`):** Build all 17 timed shots (`durationFrames 1673`) with `FS01` C fixes (`B02-SH02`, `B05-SH02`) and `LF01`/`LF02`/`LF05`/`FS02` M fixes folded in.
- **W5.2s Ton sounds & cue sheet:** Generate `NEEDS-GEN` cues (check `ui_notification-ding_01` for `B04-SH01`) timed to `EDU-EP49-BOARD-R2` shot-local frames.
- **W4.3 By-ear voice check (open watchlist in `voice.md`):** `EDU-EP49-VOICE-R1` is R2-approved (`audio-measured`); by-ear check remains on Editor/user watchlist at W5.3 draft cut.

## Change log

- `2026-11-28` `EDU-EP49-BOARD-R2` — Timed all 17 shots (`durationFrames 1673`, `55.77 s` at 30 fps) to `EDU-EP49-VOICE-R1` (`voice-measure.json`); marked `ready-for-dev`; folded `viewer-check-looks-r1.md` fixes (`FS01` C fixes on `B02-SH02`/`B05-SH02`, plus `LF01`, `LF02`, `LF05`, `FS02` M notes); grouped Boss `easy` (9) and `hard` (8) batches.
- `2026-11-28` `EDU-EP49-BOARD-R1` — First untimed storyboard (17 shots across `B01`–`B05`) from `EDU-EP49-SCRIPT-R1` and `EDU-EP49-BRIEF-R1`.
