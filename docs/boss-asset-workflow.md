<a id="boss-reusable-assets-and-scene-implementation"></a>
# Boss: reusable assets and shared renderer capabilities

Boss is the team's programmer for shared 2D/3D assets, rigs, props, backgrounds, scene-renderer capabilities and visual bug fixes in their owning modules. Agent configs: `.claude/agents/boss.md` and `.codex/agents/boss.toml`. Preaw owns scripts, Boat owns facts, [Film owns the visual/technical brief](film-visual-brief-workflow.md), Film owns detailed scene sheets, and [Editor](editor-workflow.md) owns scene/timeline integration and editing. Boss supplies reusable assets, shared capabilities and affected-consumer runtime evidence.

Boss owns shared sources/scripts/manifests, export contracts and Remotion integration. Report source → export → runtime → visual status separately.

Example requests:

> Have Boss build a sofa from this scene pack, with seat/grip anchors, and check contact and lighting in Short and Long.

> Have Boss implement the shared contact/camera capability required by E01-C01-S02 handoff revision 3 and verify affected consumers; Editor integrates the scene and delivers samples.

<a id="กฎการผลิตล่าสุดของผู้ใช้"></a>
<a id="latest-production-rules"></a>
## Latest production rules — requirements

This table is the authoritative home for the user's rules, updated 26 October 2026 after the user revoked background-only 3D and mandatory 2D characters/interaction props. Film selects the approach for story value and feasibility. These rules apply to Film, Boss and Editor. The 27 October 2026 handoff revision assigns scene integration and editing to Editor while Boss retains shared implementation. They replace earlier medium/prop-plane/effect-stage restrictions; lifecycle, demo lighting, contact/scale and QA requirements remain. Numeric values are project rules, not universal Three.js/Remotion settings.

> **Painted 2.5D builds (D25-09, Default):** build reusable world-metre planes and setups on `kit/ycam.ts`, fixed body views via `squareToCam`, seat/grip/ground anchors and depth sandwiches (`paintSandwich`, `splitSides`). Keep flat poses/cycles, face and hand acting, contact shadows, painted lighting and measured QA. Do not build new orbits, eight-view sweeps, high/low card variants, projected `interact-3d` legs or full-figure world-reach rigs for routine shots. For a [qualified hero](film-visual-brief-workflow.md#hero-test), build only the proven view range/contact and reuse recurring rigid assets. Keep existing APIs, pinned plates and earlier sets unchanged.
>
> **Status:** Approved for the 2.5D default (user, 5 Dec 2026).
>
> **Engine status (2 Nov 2026):** painted 2D (p5.brush) plus Remotion SVG is the project default ([visual engine](delivery-workflow.md#visual-engine)); the `src/rig` SVG rig is retired; three.js and Blender EEVEE draw only [cards in 3D](delivery-workflow.md#cards-renderer). Rows about 3D lighting, emissive caps and world-space cut-outs apply only if the user reactivates a 3D engine; the painted rows, lead size, shot movement and visual QA apply now.

| Requirement | Implementation and evidence |
| --- | --- |
| **Choose 2D / 3D / hybrid for story and technique** | Any set, character, prop or effect may use these media. Film records reasons and integration strategy, Film develops scene sheets, and Boss proves implementation. Check dependencies/APIs and each selected/affected aspect ratio before claiming support. |
| **Props are shared assets in the chosen representation** | Complete images, layered planes or geometry may serve the required views/interactions. Define bounds, pivots and seat/grip anchors; assess contact, occlusion and texture cost rather than imposing one-image/one-plane construction. |
| **Physical dimensions precede perspective** | Follow [scale and perspective](scale-and-perspective-principles.md): define canonical dimensions/units and library anchors; compare people, animals, furniture and held objects before framing. Use one projection owner; check calibration, near/far views, depth motion and contact in each selected/affected output. |
| **Effects and cameras have explicit transform ownership** | Choose picture-stage pan/zoom/shake/flash or a spatial camera for the beat. Identify moving elements and screen-space elements. Avoid duplicate transforms that separate contact/shadows; retain readable subtitles and UI. |
| **Create textures once per mounted scene lifecycle** | Reuse each texture within its mounted scene/worker under stable keys instead of recreating/rasterizing every frame. Inspect allocations/dependencies, first frame and Studio seeking. Each worker/remount has its own lifecycle. |
| **Use the demo lighting baseline** | Ambient `#c8bdf0` around `2.6`, lantern flicker and surrounding glow. Material `emissiveIntensity` must be ≤`0.3`; normalized glow strength/opacity must also be ≤`0.3`. Point-light intensity uses different units: do not apply this cap to every light property. |
| **Characters remain readable and grounded** | Dark characters need rim/edge light; every human and animal needs a ground shadow. Choose real/fake shadows or a shared 2D layer per brief and tie them to foot/ground anchors. Shadows do not replace fixing floating hips/feet/grips. |
| **Short lead height is ≥25% of the frame** | Measure visible character artwork after camera/crop/scale, excluding transparent padding, glow and shadow. At 1920px height, the lead must remain ≥480px whenever visible. Check the minimum across motion. Fix framing/camera/staging while preserving physical ratios to sets/props. If a wide/reveal conflicts, return the shot to Film under the scale guide. |
| <a id="boss-owns-movement"></a>**Boss authors every movement** (user, 14 Nov 2026) | The movement of a character, animal or creature is built and proved by Boss in the owning kit module: pose-to-pose motion, cycles (walk, run, wing beat), leaps, gaze and tail motion, and foot contact (`MOTIONS`, `animalMotion`, a creature's poses). Evidence before handoff: sampled frames of the whole movement viewed through `scripts/qa-sheet.sh`, plus a measured planted-foot slide for any walk or run. Editor selects the movement by ID and sets where, when and how fast it plays and the camera; Editor does not author or patch a movement inside a scene. A movement fault found in a scene returns to Boss. |
| **Build and check the planned movement or hold** | Follow Film's shot mode and [lock before move](sequence-workflow.md#lock-before-move). Check start/mid/end and critical keys against the sheet: intentional holds stay composed; planned moves are visible and preserve contact and subtitles. Strong shaking is not a substitute. |
| **Before pushing visual work, produce one-second contact sheets and check jumps** | For every affected composition, sample F0, Ffps, F2fps… and the final frame, with time/shot IDs. Add the temporal QA below to detect single-frame discontinuities. |
| <a id="fix-pass-cap"></a>**One fix pass per shot group, then the user decides** (user, 3 Nov 2026; cut from two passes to one, user, 30 Nov 2026) | After Boss's fix pass on a shot group, the remaining defects are not fixed in a second pass. The coordinator puts them to the user with the structured-question tool, per defect: accept as is, Film changes the shot, or fix the shared kit (between deliverables, listing the pinned shots it would repaint). A defect that is in shared kit art (heads, arms, hands, a palette) goes on the kit list in build notes at the first pass, not into a shot workaround. Evidence: `WFOG-EP01-SHORT` ran Boss r1–r11; Boss used 39 % of agent tokens and 1,020 images 28 Oct–3 Nov 2026 (`scripts/usage-report.py`). |
| **One shot, one file** (user, 7 Nov 2026) | A new painted episode keeps each shot's own code in a file named after the shot, imported only by the episode's inventory, so a fix repaints only that shot ([one shot, one file](sequence-workflow.md#one-shot-one-file)). |
| **Shared painted code is frozen after the look lock** | After the user approves the look frames ([W3](sequence-workflow.md#painted-shot-by-shot)), a change to shared painted code (`src/painted/kit`, rigs, palettes) is made only after the coordinator lists the pinned finals it would repaint (`scripts/pin.mjs list`; a render stops on them) and the user agrees. Fixes for one shot go into that shot's episode code. User decision 1 Nov 2026. |

These rules govern illustrated 2D/3D/hybrid work. For a deliverable whose [style profile](delivery-workflow.md#style-profile) uses footage, stills or typography, the lighting baseline, ground shadows, lead-height and movement-or-hold rows apply only to illustrated elements actually present; record `N/A` with the reason for the rest. Texture lifecycle, determinism, scale/contact and contact-sheet QA apply to whatever is rendered.

Existing 2D scene sheets remain valid; converting everything to 3D is unnecessary. When another technique better serves the shot, Boss reports constraints/results to Film and synchronizes brief/handoff revisions while preserving story, beat and reveal. Permission to use a medium does not establish runtime integration.

Pure 2D creates lighting/look through grading, fills, masks and controlled glow. Separate desired appearance from renderer properties; DOM/SVG does not contain an actual `ambientLight`. Hybrid scenes must define composition strategy, coordinate/camera mapping, depth/alpha and per-representation lighting/shadows under [Film's technical BA](film-visual-brief-workflow.md#technical-ba-for-2d-and-threejs). Floor/seat/grip anchors are logical asset interfaces independent of plane/geometry counts.

<a id="โครงรวมก่อน-polish-รายฉาก"></a>
## Sequence baseline before scene polish — requirements

Read the [delivery record](delivery-workflow.md). Editor owns one deterministic assembly per selected deliverable, with matching script/brief/handoff and its own audio, cues, boundaries and ending. Share renderer/assets; do not use a crop or the other version's timeline/audio as a substitute. Production QA covers selected deliveries plus affected existing shared consumers, without expanding the release set.

Follow [sequence workflow](sequence-workflow.md). Read the episode index, scene sheets and adjacent scenes before splitting work.

| Area | Shared / integration responsibility |
| --- | --- |
| Shared elements | One library module/capability per element, stable identity, appearance interface, logical bounds/pivots/anchors and coordinates agreed with Film; record consumers/status in the index. |
| Sequence blockout | Editor assembles the executable timeline; Boss supplies shared placeholders/capabilities with representative scale/contact. Film review retained timing/reveal and continuous playback before polish. |
| Scene integration | Editor replaces placeholders and authors supported staging/timing, updating the combined timeline and shot mapping. Boss fixes reusable asset/renderer defects in their owners. |
| Boundary evidence | Editor authors entry/exit states and composition audio offsets; Boss verifies affected shared consumers. Record adjacent-cut evidence and unverified parts under the QA below. |

Inspect `Root`, types, validator and renderer before choosing timeline assembly. Record each deliverable's actual composition/input props/timeline and measured duration; existing composition names do not establish selection or release readiness. If the checkout loads a single array, use it. Split sources require one deterministic, tested assembly path. Designed `entry`/`exit`, presets or include/import fields are not automatically usable JSON.

Cross-scene states must be derived directly from authored data and the sought frame: use consistent actor IDs with explicit positions/appearances. Prefer supported fields; extend state resolution through shared types/validation/renderer and regression tests when needed. Playback-dependent mutable inheritance cannot reproduce direct seeks.

Before polish, record blockout revision, timeline/input props, scene/shot mapping, placeholders, continuous review per selected deliverable and unresolved issues in index/QA notes. Missing neighbors require a labeled boundary placeholder or an explicitly unverified gap. Single-scene work covers needed boundaries only; asset-only/scoped bug fixes cover affected consumers without a new episode blockout.

Merge foundation/capability PRs before starting dependent scene branches from refreshed `main`. Track dependency issues instead of copying foundations into every branch. Shared-interface changes update affected consumers and regression checks. Intermediate scenes use authored cuts/transitions; fade/loop endings belong at publishable output boundaries.

<a id="สร้าง-library-ให้รองรับหน้าที่ภาพ"></a>
## Build the library to serve the visual purpose

Shared sound capability (registry, renderer fields, asset-attached contact sounds) is Boss's; generating and filing sounds is Editor's ([sound duties](../.agents/skills/sound-generation/references/workflow.md#role-responsibilities)).

When mapping scene sheets to the library, record missing requirements against shot/decision IDs. Propose shared assets/capabilities, dependencies and qualitative costs/risks; label unmeasured costs `estimated`. Include a fallback and its effect on action, information and reveal. Reconcile material changes with Film and update brief/handoff before changing the plan. An available asset alone does not justify replacing the required demonstration/event with a narrator pointing at cards.

Blockout placeholders must demonstrate action and information delivery from [visual progression](film-visual-brief-workflow.md#visual-progression-before-asset-selection) well enough for Film to judge. Before polish, submit each selected deliverable's sequence and record shot/frame references, review results and unresolved items in the index. If a placeholder cannot demonstrate the purpose, mark it unverified and state the required follow-up. Code/contact/continuity QA and correct total duration do not establish a storytelling pass.

<a id="ขั้นตอนทำงาน"></a>
<a id="look-assets"></a>
**Requirement — hardening Film's look assets.** Film writes look-defining assets directly in their production module ([split by kind of work](film-visual-brief-workflow.md#look-assets)). Boss does not re-port them into a second copy: Boss integrates them with the runtime and shared renderer, re-keys plates to Film's timed sheets, and hardens the code in place. Boss then reports measured QA (caption zone, repeatability, RGB 0, anchors) and returns look questions to Film with the rendered frame.

## Implementation steps

Read and update [dev findings](dev-findings.md) when blockers, workarounds or reusable lessons affect technique/shot decisions. Record them during dev/blockout/QA, revisit status before the PR, and link finding IDs to affected Film decisions.

1. **Establish scope:** identify issue, branch, selected deliverable IDs, asset/scene/shot IDs and script/brief/handoff revisions. Read index, brief decisions, scene sheet and adjacent entry/exit states. Classify foundation/blockout versus integration/polish and dependencies. Resolve conflicts before writing; preserve story/facts/timing or record the agreed revision.
2. **Inspect checkout:** read AGENTS.md and [remotion-toolkit.md](remotion-toolkit.md); run `npm ls --depth=0` and `npx remotion versions`. Inspect APIs/registries/types/validator/renderer/render helpers; use [character-toolkit.md](archive/character-toolkit.md) for rigs/poses. Finish when every dependency is classified `existing-integrated`, `exists-unintegrated`, `missing` or `unknown`.
3. **Define ownership/interfaces:** one library owner per asset, with ID, bounds, pivot, seat/grip/floor anchors, appearance parameters and resource ownership. Scenes select IDs and stage/time them. One explicit owner converts logical asset coordinates to stage space.
4. **Support blockout before polish:** build past a few shots only after Film's [look lock](film-visual-brief-workflow.md#look-lock) for that look family, then match every plate to its look frame. A look change after the brief waits for the user's approval of Film's [key-pose stills](film-visual-brief-workflow.md#look-change); build plates from timed scene sheets only ([voice lock](delivery-workflow.md#voice-lock)). Supply shared assets/capabilities to Editor's assembly using Film's representation. Place hips/feet/hands on anchors; review framing, scale, motion, occlusion, timing/reveal and boundaries in each selected output, especially hybrid seams. Record evidence before detail. Install/integrate capabilities required by scope only.
5. **Implement deterministically:** frame/fps clock, seeded flicker/noise, static-art texture keys independent of frame, loading/error/disposal and readiness consistent in Studio/render. Read [asset-engineering-principles.md](archive/asset-engineering-principles.md) for `ThreeCanvas`, `useLoader`, color space and alpha/depth constraints.
6. **Integrate the full pipeline:** update types + validator + shared component + renderer dispatch together. Tests should exercise input, timing, contact or actual regressions rather than restating implementation constants. Keep SVG/geometry in shared assets.
7. <a id="batch-build"></a>**Build the batch, return once (Default; user, 20 Nov 2026):** a build invocation covers every shot the brief lists (a `hard` or an `easy` batch, [coordinator rule](coordinator.md#boss-batches)). Start from the paths and kit IDs on each shot's `Build:` line. Build all of them before the review step, review them together on one QA sheet set, and return one open-item list (shot, what differs from the sheet, the value you chose). Do not return after each plate or wait for an answer per item: pick the value nearest the sheet, record it, and go on. Measured on EDU-EP30: one invocation per plate took 62 Boss runs and $124 against 5 runs and $39 for the same shot count (20 Nov 2026).
8. **Review picture/time:** complete QA below, fix root causes in shared owners and check affected consumers. Scale/color/lighting changes must preserve their scenes.
9. **Deliver to Editor and reviewers:** include shared IDs/APIs, coordinate/anchor contracts, integration status, consumers and remaining dependencies. Follow [contributing.md](contributing.md) for issue branch/commit/push/PR. Report reusable assets, shot mapping, actual checks, limitations, finding IDs and Film follow-up. Distinguish asset-ready from scene-integrated and code-pass from visual-pass.

<a id="texture-lighting-และ-contact-ที่ต้องตรวจเป็นพิเศษ"></a>
## Texture, lighting and contact checks

- Static texture keys use asset ID, source revision, appearance and necessary resolution. Frame/pose values changing every frame must not create allocate/dispose loops. When pixels truly change, update the existing texture; normal pose animation uses transforms/joints.
- The owner creates stable canvas/texture resources and cleans up at actual end of use. A consumer must not dispose a shared cache resource while another uses it. `useMemo` does not guarantee one creation across remounts/workers.
- Wait for async image/font/data and captured canvas commits; handle errors/cancellation/cleanup and render only when ready. Check Studio separately: render gating does not prove preview readiness.
- Inspect sRGB/linear, output conversion and tone mapping before increasing ambient/emissive. Do not compensate for color-pipeline errors with layered light; inspect rim/glow/dark backgrounds in actual output.
- Lantern flicker is a frame/seed function rather than timers or new random values per render. One lantern source coordinates glow, light and shadow positions. Audit existing demo values against current rules before reuse.
- Foot/hip/grip/shadow share stage-space anchors across pose changes, attach/release and picture pan/zoom. Cat/dog facing and walk cycles follow travel direction, with explicit facing overrides supported.
- Inspect black gaps, halos, intersecting planes and foreground ordering during motion. `DoubleSide`, `renderOrder`, `depthWrite=false` or disabling all depth are not universal fixes.

<a id="qa-ก่อน-push-งานภาพหรือ-runtime"></a>
<a id="visual-and-runtime-qa-before-push"></a>
## QA before pushing visual or runtime work — requirements

**Execution owner:** Boss executes this checklist for shared-library work and affected consumers; Editor executes it for scene/timeline integration, editing, audio/captions/effects/transitions. Keep this checklist authoritative in one place. Editor also presents user-facing [scene samples](editor-workflow.md#scene-samples-for-the-user); samples do not reduce this coverage.

1. Run repository typecheck, lint and relevant tests. For instruction-only changes, use diff/TOML/link checks under [the documentation exception](contributing.md); adding agent rules does not establish scene verification.
2. Open Studio with `npm run start` or the checkout's command. Check cold load, play/pause, backward scrub and unordered seeks. Compare the same frame after seek/reload with render for stale textures, empty first frames and pops. Record composition, scene/shot, frames and procedure.
3. Render each affected Short/Long composition, including shot start/mid/end and full motion/reveal ranges. Frames 0–5 are only a smoke test; cover later bugs explicitly. Match inputProps/timeline to the reviewed revision.
4. Generate contact sheets for delivery renders at every second and the final frame in each affected composition. Label composition/shot/time/frame under [preview labels](#preview-labels); split sheets to cover the full range. Store under `out/qa/<episode>/<scene>/<composition>/` with frame manifest/QA notes.
5. Add F−1/F/F+1 at cuts, transitions, pose switches, attach/detach, sit/stand, texture readiness/change, reveals, flashes and loop seams. Separate intentional cuts from pops. Compare adjacent positions, sizes, colors, shadows, occlusion and contact.
6. Review the full affected sequence continuously from the assembled timeline, including previous → changed → next scenes where available. Check authored entry/exit, IDs/appearance, positions/facing/pose/contact, prop states, lighting and composition audio offsets. Film absent neighbors unverified with follow-up; distinguish intentional cuts/time jumps from defects. Shared assets/interfaces require affected-consumer checks. Inspect adjacent frames at discontinuities/risky ranges. A claim of no jump in any frame requires full sequential coverage, such as every adjacent pair plus outlier/intentional-cut review; 1Hz sampling alone is insufficient. A large image difference is not automatically a bug, especially at hard cuts/flashes.
7. Measure the minimum visible Short lead height against the table above after transforms/crop. Confirm actual motion every shot without clipping or exposed stage edges; inspect rim/ground shadows and prop contact. Scale/projection changes add calibration and near/far/depth-motion checks from the scale guide, with physical/projected measurements or explicit unverified status. Screen readability is not grounds for inflating one actor relative to its surroundings.
8. Check Thai subtitles, overlay safe regions, audio/reveal timing and affected endings. Report exactly the evidence observed. If Studio/render/tooling is unavailable, identify limitations/unverified checks rather than claiming visual-pass or jump-free output.

QA notes include commit/revision, executable timeline, composition/inputProps, shot/frame ranges, blockout/placeholders, neighbor IDs and boundary results, contact-sheet paths, Studio/seek results, cut/event coverage, minimum lead height, lighting/material checks and corrected defects. Generated images/audio/video belong in `out/` and are not committed.

<a id="preview-labels"></a>
### Preview labels — requirement

Every still, contact sheet, clip or spike capture shown to the user or Film names the shots it shows, so it matches a row of the [user storyboard review page](mark-storyboard-workflow.md#user-storyboard-review-page) without guessing.

- **Shot ID:** the short shot ID exactly as the scene-sheet index and review page write it (`B07-SH02`, never `B07SH02` or the bare beat `B07`). A spike or test capture lists every shot it stands for (`SP02 → B07-SH02, B09-SH01`); a capture that serves no specific shot says so.
- **Clock:** every frame number names its clock: `F` composition-global (the review page's time), `f` shot-local, `c` plate clip, `b` Blender. A burned-in label shows the shot ID, the deliverable and composition time in the review page's format (`TH 0:46.3`), then any plate or Blender frame in brackets.
- **Files and manifests:** name files `<shot ID>_<view>_<clock><frame>.<ext>` (`B07-SH02_mid_c40.png`); a multi-shot contact sheet names its composition and frame range instead and labels each tile. Spike folders keep the spike ID (`out/qa/<episode>/sp02/`). Manifests key entries by the same shot ID.
- **Blockout:** a preview built with stand-ins, placeholder materials or untextured geometry says `BLOCKOUT — not the final look` in its burned-in label and in the message that shows it, so a reviewer judges staging, not taste.
- **Hand-off:** list previews by shot ID, with the scene-sheet revision they were rendered against, in the index or QA notes so the coordinator can link them from the review page.

<a id="ขอบเขตที่ตรวจในรอบตั้ง-agent"></a>
## Historical inspection — not current runtime verification

At agent setup, `main` used matching Remotion `4.0.538` packages but had no Three.js/R3F package/source integration; 3D work and some demos existed in other working checkouts. Inspect the target branch each time.

Source inspected on 26 October 2026 in a working checkout showed `SharedLighting` in `src/three/ThreeStage.tsx` using the specified ambient, and `emissiveIntensity={0.8}` in `src/three/SvgTexturePlane.tsx`, above the new cap. This is historical code evidence, not a rendered-look claim, and setup did not fix runtime. Boss must audit actual values and lifecycle before reuse.
