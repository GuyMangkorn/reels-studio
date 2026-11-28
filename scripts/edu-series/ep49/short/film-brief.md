# EDU-EP49-SHORT — Film visual brief R1

- Deliverable: `EDU-EP49-SHORT`; delivery record: [EDU-EP49-DELIVERY-R1](../delivery.md); task file: [task.md](../task.md). Channel `edu` ([channel](../../../../channels/edu/channel.md); no `look.md`, so the [project defaults](../../../../docs/delivery-workflow.md#project-defaults) and [retention camera](../../../../docs/cinematography-principles.md#retention-camera) apply; [ER15](../../../../channels/edu/script.md#er15) opening trial; captions [EC01–EC05](../../../../channels/edu/edit.md#caption-style); [UT15](../../../../channels/edu/channel.md#ut-edu-end-tag) ending sound). Review: `fast lane`.
- Revision: **`EDU-EP49-BRIEF-R1`** (Film, 2026-11-28). Status: **`ready-for-mark`** (enough for the untimed storyboard and, after the voice lock, the timed scene sheets; 2 items marked `needs-feasibility` are settled on the W3.1 look frames). Not user-approved (R2 open); no runtime, audio or visual validation.
- Script: [EDU-EP49-SCRIPT-R1](script.md) (Preaw, 2026-11-28); fact-check: [EDU-EP49-FC-R1](fact-check.md) (Boat, 2026-11-28, `ready-for-storyboard`, 0 must-fix, optional `FC-OPT-01` taken; trim `T1` pre-cleared if x0.95 is picked at RV); research: [EDU-EP49-RESEARCH-R1](../research.md); concept: [C179](../../concepts/C179.md) (W0.2 Film annotation, size M).
- Timing: `estimated`, VO-relative. Script projection: **58.2 s at x1.00**, **61.1 s at x0.95** (or **59.8 s** with pre-cleared trim `T1`). Target 55–60 s, limit 63.0 s. Integer frames come only from the W4.2 voice-lock measure file, in the W5.1 timed scene sheets.
- Target checkout: worktree `c179_implementation` (kit inspected 2026-11-28: `src/painted/kit/people.ts`, `wardrobe.ts`, `expressions.ts`, `poses.ts`, `poses-more.ts`, `motions.ts`, `fog.ts`, `sky.ts`, `sedan.ts`, `hand-props3d.ts`, `plates.ts`; `npm ls` / `remotion versions` not run — planning only, `node_modules` not installed in worktree). Scope: the whole Short, scene `E49-C01-S01`, beats `B01`–`B05`, lines `L01`–`L17` + 2.0 s hold.

---

## Story read (story first, then the kit)

Kong is an overconfident weekend hiker who thinks his built-in sense of direction beats GPS. In a foggy forest he struts past a boulder, a fern bush, and ties a bright red ribbon on a crooked tree—then keeps looping right back to the same ribbon while blaming ghosts ("ผีบังตา"). The truth is simple and funny: without the sun or distant landmarks to reset "straight ahead", the brain accumulates tiny directional drift until it bends you into a circle—and Kong has been circling 100 m from the parking lot for 40 minutes.

One visual anchor carries the whole story: **the bright red ribbon on the crooked forest tree** against cool, desaturated blue-grey mist. Its high-contrast red pops in Frame 0 (`ER15`), returns at `B02-SH04` and `B03-SH02` from shifted camera angles and denser mist so the repetition reads as escalating panic rather than a reused plate, and finally gives way to a warm, sunlit parking-lot reveal when Kong parts the bushes.

---

## Visual intent

- **Audience knowledge and mood.** Hook (`B01`): creepy-curious mystery ("จริงดิ")—why do lost hikers walk in circles? Flip the ghost myth immediately (`L02`), then plant the brain-drift hook (`L03`). Victim & escalation (`B02`–`B03`): schadenfreude comedy at Kong's smug brag (`L05`), rule-of-three landmark loop (`L06`–`L07`), and escalating ghost panic (`L08`–`L10`). Science (`B04`): crisp, readable explanatory diagrams (`L11`–`L13`, under 10 s single cause). Payoff (`B05`): top-down map gag (`L14`), 0.4 s silence → car horn *beep-beep* → warm sunlit parking-lot reveal (`L15`–`L17`, 2.0 s hold).
- **Colour and value key.**
  - `SET-FOREST-MIST`: Cool desaturated slate-blue/teal mist (`#1e2d38` deep pines, `#354b59` midground trunks, `#6c8594` drifting mist), dark mossy ground (`#262e24`), muddy tracks (`#3b352c`). The **bright red ribbon (`#e03131`)** is the single hot saturated focal accent.
  - `INSERT-RESEARCH`: Clean dark-slate/cool-paper explanatory canvas (`#1b2631` slate ground with subtle forest/cloud silhouettes, `#e8eef2` crisp off-white target/text ink, `#f59f00` amber walker paths, `#e03131` red X debunk, `#51cf66` / `#74c0fc` directional arrows). Never an empty flat cream void (`retention-camera`).
  - `INSERT-MAP`: Overhead painted dark-pine canopy (`#1d2b24`–`#2f4438`) with a glowing warm-orange/red pretzel GPS trail (`#ff6b35`) and a clean phone-screen bezel/UI (`#121619` frame, `#4dabf7` blue dot, `P` parking pin).
  - `SET-PARKING-LOT`: Warm golden-afternoon daylight (`#f7e6c4` sky, `#7fa668` sunlit bush leaves, `#5a5e66` warm asphalt, `#c84b31` `sedan-red` car). The cool-to-warm temperature shift marks the reveal chapter (`retention-camera`).
- **The first 1.5 s (`ER15`).** Frame 0 (`B01-SH01`): `SET-FOREST-MIST` — big, unmistakable crooked tree in foreground-midground with the vivid bright red ribbon tied around its trunk, muddy circular footprints looping around the base, and a lone lost-hiker silhouette in the mist behind. K01 `"ทำไมคนหลงป่า"` is on screen from frame 0. From frame 0 the camera pushes in ~12% and arcs ~8° around the crooked tree so picture motion lands inside 1.5 s before `"หลงป่า"` finishes (~1.3 s).
- **Camera language.** Painted 3D camera (`PaintedStage` + `YCam` / `camMove`). Every shot carries a small eased move (yaw arc 6–10°, push 5–15%) so no frame is dead (`retention-camera`). Larger moves reserved for the hook push (`B01-SH01`), the rule-of-three tracking (`B02-SH03`), the skid-stop escalation (`B03-SH02`), and the bush-parting reveal (`B05-SH02`). Characters stay square to the lens (`squareToCam`, `front`/`back`/`left`/`right`, front 3/4 `quarter` only for close-ups).
- **Label `เรื่องสมมุติ` (`ER11`, fast-lane decision).** Off during `B01` (`L01–L03` fact/folklore-flip lines; `B01-SH01` shows only a distant hiker silhouette, not Kong). Turns **on at `B02-SH01` (`L04`, Kong's first story frame)** and stays on through the 2.0 s hold (`B05-SH04`).
- **Picture honesty & `FC-OPT-01` (binding).**
  - At `L12` (`B04-SH02`): clearly cross out the uneven-legs silhouette and show one walker making alternating left and right loops (`F004`).
  - At `L13` (`B04-SH03`, `FC-OPT-01`): thick clouds/mist obscure **both the sun and all distant landmarks** (mountains/horizon trees disappear into mist) while tiny accumulated angle errors bend a straight arrow into a closed circle (`F005`).
  - No preachy survival tip at the ending (`ER03`); 40 minutes / 100 m belong strictly to Kong's fictional story (`F008`).

---

## Sound direction

- **Music.** Playful, sneaky plucked-strings + marimba comedy-mystery family (~112–116 bpm, 4/4):
  - `B01`: **No music** under `L01` (dry cold forest wind). Low eerie pizzicato pluck on `L02` (`"ไม่ใช่ผีบังตา"`), then a soft curious marimba pulse enters on `L03` (`"แต่ไม่มีแดด…"`).
  - `B02`: Confident, jaunty acoustic/pizzicato strum under `L05` (`"เชื่อดิ…"`). Three rising pitched woodblock/marimba ticks on `L06` (rock, bush, ribbon tree). **Music drops dead** on `L07` (`"เมื่อสิบนาทีก่อน"`) with one dry woodblock hit.
  - `B03`: Low eerie bowed drone swells under `L08`–`L10` as Kong's pace and panic climb.
  - `B04`: Drone clears to a clean, bright analytical synth/marimba bed (`L11`–`L13`), crisp ding on `L11`, left-right panned plucks on `L12`, subtle curving riser resolving on `L13`.
  - `B05`: Whimsical map-reveal chime (`L14`), **0.4 s silence**, then realistic two-tap car horn *beep-beep* (`L15`), warm sunlit parking-lot ambience (`L15`–`L16`), deadpan pizzicato sting on `L17` (`"เลย"`).
- **Ending (`UT15`, Film's choice): "Deadpan pizzicato sting + warm parking-lot afternoon".** On `L17` (`"ตรงกลับมาที่รถเลย"`), one dry two-note pizzicato sting (high-to-low deadpan drop, ~0.6 s), followed by the 2.0 s hold on warm afternoon birds, faint distant traffic hum, and a soft car-door/idle tick as Kong stares blankly beside the car. `NEEDS-GEN` (Ton builds from the pizzicato stem so it matches).
- **Ambience per location.**
  - `SET-FOREST-MIST`: Cold, hollow forest wind through pines, faint dry leaf rustle.
  - `INSERT-RESEARCH` / `INSERT-MAP`: Clean, near-dry room tone (soft paper/air bed).
  - `SET-PARKING-LOT`: Warm sunny afternoon outdoor ambience—gentle birdsong, faint distant road hum, warm breeze.
- **SFX language & silence policy.** Crunchy dirt/leaf footsteps (escalating pace `B02` → `B03`), eerie mist whoosh (`B01-SH02`, `B03-SH03`), pencil/GPS trace scribble (`B05-SH01`), crisp realistic two-tap car horn (`B05-SH02`, `0.4 s` after `L14`), bush leaves rustling apart (`B05-SH02`). **Silence policy:** no music under `L01`; dead stop on `L07` `"เมื่อสิบนาทีก่อน"`; **0.4 s near-silence** before the car horn at `L15`. All cues `NEEDS-GEN` unless Ton confirms an exact library fit ([fit beats reuse](../../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)).

---

## Visual progression

| Scene / beat refs | Visible action | Information / emotional change | Visual form and reason | Repetition / reason to return |
| --- | --- | --- | --- | --- |
| `B01` (`L01`–`L03`), `F001`, `F005`, `F007` | Crooked tree with bright red ribbon + circular muddy footprints in mist (`ER15` push); ghost wisp snaps away; clouds swallow sun as dashed arc curves into a loop | Odd question → ghost myth debunked → brain-drift hook ("จริงดิ" 1) | `SET-FOREST-MIST` hero hook → folklore visual gag → canopy/sky arc | `SET-FOREST-MIST` returns for Kong's story in `B02`–`B03` |
| `B02` (`L04`–`L07`), `F008`, `CL01` plant, `CL02` plant/payoff | Kong struts into mist without map (`เรื่องสมมุติ` ON); brags & points ahead; marches past boulder → bush → crooked ribbon tree; close-up on his own red ribbon | Victim setup → smug irony → rule of three → deadpan reveal he looped | Character entrance → close-medium brag → 3-landmark pass → ribbon macro-close | Crooked ribbon tree returns in `B03-SH02` at a shifted angle & denser mist |
| `B03` (`L08`–`L10`), `F007`, `F008`, `CL02` payoff 2 | Kong marches faster into thicker mist; skids to a stop at the exact same ribbon tree (reverse high angle); panics thinking ghosts hid the trail | Stubborn escalation → shock → creeping ghost panic | Fast tracking shot → shifted reverse angle at tree → tight panic close-up | Last misty forest beat before switching to science diagrams |
| `B04` (`L11`–`L13`), `F001`, `F004`, `F005`, `FC-OPT-01` | 4 walkers curve off-line in overcast woods; uneven-legs silhouette crossed out + 1 walker loops left then right; sun & landmarks vanish in mist as tiny angle ticks bend straight line into circle | Overcast study proof ("จริงดิ" 2) → leg-myth debunk → single brain-drift cause ("จริงดิ" 3) | Three distinct `INSERT-RESEARCH` graphics (top-down field → split debunk → vector drift) | No two consecutive shots use the same diagram layout |
| `B05` (`L14`–`L17`, hold), `F008`, `CL01` payoff | Overhead forest map traces glowing figure-8 GPS loop next to `P` lot; 0.4 s beat → horn → Kong parts bushes to sunny lot; Friend leans out of `sedan-red`; wide deadpan tableau + 2.0 s hold | Map comedy reveal → horn turn → parking-lot punchline & callback ("เซนส์ตรงเป๊ะ") | `INSERT-MAP` → bush-parting reveal (`SET-FOREST-MIST` → `SET-PARKING-LOT`) → two-shot → wide tableau | Sunlit `SET-PARKING-LOT` bookends and resolves the cold misty forest |

---

## Scene decisions

| Beat / Shot refs | Decision ID | Set / actors / props / effects medium | Framing / camera intent | Light / shadow / color | Why / fallback |
| --- | --- | --- | --- | --- | --- |
| `B01-SH01`–`SH03`, `B02-SH01`–`SH04`, `B03-SH01`–`SH03` | `VD49-01` | Painted 2D (`p5.brush`) + `YCam` (`SET-FOREST-MIST`); `ENV-FOG` (`fog.ts`); `KONG` = `man-spiky` (1.72 m, rust jacket, jeans, sneakers); crooked hero tree + red ribbon + boulder + fern bush props | `B01-SH01`: low-medium push + 8° arc on crooked tree within 1.5 s (`ER15`). Shift camera angle, height, and mist density between `B02-SH03` (front-3/4 wide) and `B03-SH02` (higher reverse angle from behind branches) | Cool desaturated slate-blue mist (`#1e2d38`–`#6c8594`), dark moss ground, vivid `#e03131` red ribbon focal point | Story-first: mist isolates the hiker; bright red ribbon anchors the loop; shifted camera angles prevent the rule-of-three from reading as a reused plate. Fallback: tighter crop + mist density step if 3D parallax is heavy |
| `B02-SH02`, `B05-SH02` | `VD49-02` | Close-shot 5-finger `Hands3D` (`midHands3D` / `MID_ACTIONS`) or kit pose `P05`/`P14` for Kong's confident point (`B02-SH02`) and bush-parting (`B05-SH02`) | `B02-SH02`: 1.3 m thigh-up close-medium (`quarter: 'right'`), fingers pointing screen-right/ahead (never straight at lens). `B05-SH02`: 1.3 m front/3/4 pushing leaves aside | Same set lighting per shot (`SET-FOREST-MIST` cool, transitioning to `#f7e6c4` warm sunlight in `B05-SH02`) | `hand-drawing` rule: shots ≤ 1.5 m with named hand action use `Hands3D` (`midHands3D`). Fallback: kit `P05` side-point at 1.8 m if `Hands3D` bush-parting needs too much custom foliage |
| `B04-SH01`–`SH03` | `VD49-03` | Painted 2D explanatory diagrams (`INSERT-RESEARCH`) with Remotion SVG/Canvas animated dashed paths & vector ticks | Flat plane with gentle picture-stage push (5–8%); no 3D camera orbit on flat insert planes | Dark-slate/cool-paper canvas (`#1b2631`) with forest/cloud silhouette texture, amber paths `#f59f00`, red X `#e03131`, mist veil obscuring sun & landmarks (`FC-OPT-01`) | Clean contrast, zero visual clutter, readable at phone size (`retention-camera`). Fallback: pure `p5.brush` static cards with SVG overlay paths |
| `B05-SH01` | `VD49-04` | Painted 2D overhead forest map (`INSERT-MAP`) + Remotion SVG glowing figure-8 GPS trail & phone frame (`hand-props3d.ts` or 2D phone bezel) | Top-down overhead plane, gentle zoom-out (6%) to reveal the `P` parking icon right beside the pretzel loop | Dark pine canopy (`#1d2b24`), glowing warm-orange/red trail (`#ff6b35`), clean map UI | Instant visual gag ("ม้วนเป็นเลขแปด") right before the car horn. Fallback: flat painted map card with SVG trail |
| `B05-SH02`–`SH04` | `VD49-05` | Painted 2D + `YCam` (`SET-PARKING-LOT`); `sedan-red` (`sedan.ts`); `FRIEND` = `man-parted` (1.80 m, casual shirt) seated in driver's window; `KONG` (`man-spiky`) | `B05-SH03`: two-shot reverse (Friend in `sedan-red` window + Kong stunned at bush edge). `B05-SH04`: wide deadpan tableau, gentle pull-back (8%) into 2.0 s hold | Warm golden afternoon (`#f7e6c4` sky, `#7fa668` sunlit leaves, `#5a5e66` asphalt, `#c84b31` car) | Reuses kit `sedan-red` and `man-parted`; cool-to-warm shift delivers the comedy payoff (`retention-camera`). Fallback: `sedan-red` side profile with Friend head/arm in window |

---

## Technical handoff

- **Scale baseline.** Kit 4-head rig (`src/painted/kit/cast.ts`): `KONG` (`man-spiky`) = `1.72 m`, `FRIEND` (`man-parted`) = `1.80 m`, `sedan-red` (`src/painted/kit/sedan.ts`, compact hard-top sedan). Ground plane `y = 0` m, `+x` right, `+y` up, `+z` toward camera.
- **Projection contract.** Painted 3D camera (`YCam` in `src/painted/kit/ycam.ts` + `camMove` in `cam-moves.ts`), portrait `1080×1920` (9:16), default `f = 900`–`1050`, eye height `1.2–1.5 m` (lower `0.9 m` for `B01-SH01` hero tree hook). Lead figure height ≥ 400 px on medium/close shots; caption safe box `x 120–888`, bottom edge `≤ y 1344` (`EC04`).
- **Set plans (metres, origin `(0, 0, 0)`):**
  - `SET-FOREST-MIST`: Crooked hero tree at `(0, 0, 0)` (trunk width ~0.45 m, red ribbon tied at `y = 1.35 m`); circular muddy footprints radius `1.6 m` around `(0, 0, 0)`; repeating trail landmarks along loop: mossy boulder at `(-2.5, 0, 2.0)` and fern bush at `(2.2, 0, 2.5)`; forest pine silhouettes at `r = 6–14 m`; drifting `ENV-FOG` banks (`z = -2..+4 m`).
  - `SET-PARKING-LOT`: Bush edge at `z = 0` (separating trail `z < 0` from asphalt `z > 0`); `sedan-red` parked at `(1.4, 0, 2.5)` facing `-x` (driver window visible); Kong emerges at `(-1.2, 0, 0.8)` facing `+z`/`+x`.
- **Look-frame plan for W3.1 (5 look frames, 1 per location/character look):**
  1. `LF01` (`SET-FOREST-MIST` / Hook): **`B01-SH01`** — Crooked tree, bright red ribbon, muddy circular footprints, mist, distant hiker silhouette.
  2. `LF02` (`SET-FOREST-MIST` / Kong): **`B02-SH01`** — Kong (`man-spiky`) in the misty forest (`เรื่องสมมุติ` label visible, caption zone checked).
  3. `LF03` (`INSERT-RESEARCH`): **`B04-SH01`** — Overcast forest field-trial diagram (dark-slate ground, amber curved paths, clean typography/graphic contrast).
  4. `LF04` (`INSERT-MAP`): **`B05-SH01`** — Overhead painted forest map with glowing figure-8 GPS loop and `P` parking icon.
  5. `LF05` (`SET-PARKING-LOT`): **`B05-SH03`** — Warm sunlit parking lot with `sedan-red`, Friend (`man-parted`) in window, and Kong (`man-spiky`) stunned at bush edge.
- **Dev findings consulted (2026-11-28):**
  - `DF-20261116-brush-scale-cumulative`: avoid a second `p5.brush` canvas; keep one `PaintedStage` per composition.
  - `DF-20261029-painted-timeline-dissolve`: use `painted.shots[].dissolveSec` for dissolves, never `transitionIn`.
  - `DF-20261030-p5brush-large-fill-mottle` & `DF-20261120-opaque-fill-composite`: use opaque flat fills/washes for large mist/sky/diagram backgrounds and group fills before lines.
  - `DF-20261116-painted-seated-card-low-in-cabin`: Friend in `sedan-red` window uses `sedan.ts` / `car-seat.ts` calibrated seat height rather than an unadjusted standing card.
- **Spikes / `needs-feasibility` (settled on W3.1 look frames, not text):**
  1. `B02-SH02` / `B05-SH02`: `Hands3D` (`midHands3D`) layering with `ENV-FOG` / bush leaves in `SET-FOREST-MIST`.
  2. `B04-SH03`: Mist-veil occlusion hiding both sun and distant landmarks cleanly at phone size (`FC-OPT-01`).

---

## Handoff to the scene-sheet pass

- **Constraints to preserve:** `ER15` frame-0 crooked ribbon tree + footprints + movement within 1.5 s; `เรื่องสมมุติ` from `L04` (`B02-SH01`) through hold; `FC-OPT-01` landmarks obscured in mist at `L13`; shifted camera angle/mist between `B02-SH03` and `B03-SH02`; UT15 ending sound; `EC01–EC05` caption-safe zone.
- **Choices left to timed W5.1 scene sheets:** exact integer frame ranges from W4.2 voice lock; trim `T1` activation if x0.95 is picked at RV; `shot-projection.py` lead-height verification on every world-space shot.
