# Proposal — 2.5D main, painted 3D accent

Status: **applied (user, 5 Dec 2026; [PR #495](https://github.com/GuyMangkorn/reels-studio/pull/495))** · 2026-12-05 · Film / Boss / Editor / coordinator · [DP01–DP04](../contributing.md#tools-and-document-improvements)

## Decision summary

1. Make layered painted 2.5D the project camera default for Shorts and Longs; retain watercolour/ink and crisp SVG inserts.
2. Keep real depth on the existing yaw projection: staged planes, eye-level setups, simple moves or deliberate holds; cut to another setup instead of orbiting.
3. Use full painted 3D only to **present** a story turn where a changing viewpoint, rigid volume or continuous geography adds information that a layered cut cannot.
4. Lock framing and timing before building shot motion; prove hero motion on a grey/test set before polishing it.
5. Apply at the next deliverable boundary after review; no retrofit, renderer switch or new user approval round.

## Proposed rule ledger

The `+` text in the diffs is the exact wording. The ledger identifies its authoritative home; downstream edits only reconcile references.

| ID | Level | Owner and anchor | Evidence |
| --- | --- | --- | --- |
| D25-01 | Default | Delivery [`#project-defaults`](../delivery-workflow.md#project-defaults), Film `#painted-2-5d` (retain `#long-2-5d`) | Research §§1–2; EP56 Long; UT11 |
| D25-02 | Default | Film `#hero-budget` | Research §3 extrapolation, not a Shorts benchmark; EP56 Long |
| D25-03 | Requirement | Film `#hero-test` | Research §§1, 3; EP56 Long hero findings |
| D25-04 | Requirement | Sequence `#lock-before-move` | Research §4 (Pixar, Kells); EP56 Long first-Draft hero findings; EP51 sofa |
| D25-05 | Default | Film `#painted-2-5d-depth` | Research §2 multiplane/photo-move study; UT02, UT12/UT12a |
| D25-06 | Default | Film `#painted-2-5d-moves`; Delivery `#project-defaults` Camera summary | Research §2 straight moves/cutting; UT13; EP05 retention reference |
| D25-07 | Default | Film `#painted-2-5d-acting`; Delivery `#project-defaults` Character views summary | Research §§1–2 limited animation; EP56 high/low figure findings |
| D25-08 | Requirement | Film [`#painted-3d-interaction`](../film-visual-brief-workflow.md#painted-3d-interaction) | EP51 sofa (7 fix rounds), EP52 taxi (4 look rounds); scoped EP21 cabin and EP49 seated arm findings below |
| D25-09 | Default | Boss [`#latest-production-rules`](../boss-asset-workflow.md#latest-production-rules); `#boss-owns-movement` retained | Same contact evidence; research §3 (Klaus rigid assets) |
| D25-10 | Requirement (two-Short pilot only) | Delivery `#camera-default-pilot` | Research §4 and “Gaps and uncertainty”; EP30 workflow counterexample |

Evidence scope: [research](../research/2026-12-05-2-5d-main-3d-accent.md) is precedent, not a cost forecast. The only Long under the current rule, EP56, shipped 133 shots / 627 s in ~3 days; all 8 hero rows drew a finding, including missing/floating figures, while flat rows mostly passed ([viewer check](../../scripts/edu-series/ep56/long/viewer-check-draft-r1.md), [fix list](../../scripts/edu-series/ep56/long/fixlist.md), lines 63, 83–111). That is not a controlled comparison. [EP51 notes](../../scripts/edu-series/ep51/build-notes.md) lines 253–377; [EP52 record](../../scripts/edu-series/ep52/delivery.md) line 69. [DF-20261116](../dev-findings/DF-20261116-painted-seated-card-low-in-cabin.md) is a per-lens workaround; [DF-20261128](../dev-findings/DF-20261128-paintfigureat-seated-arm-targets.md) is an open seated-arm issue with an episode-local workaround. Neither establishes that simpler shots are contact-safe without checks. EP30's overrun was per-ticket workflow, not 3D.

## Exact text diffs (for later application)

### Delivery — `#style-profile`, `#project-defaults`, `#visual-engine` (D25-01/06/07)

```diff
-| Visual engine | for illustrated/animated media: painted 2D (p5.brush) with the [painted 3D camera](film-visual-brief-workflow.md#painted-3d-camera) + Remotion SVG (project default; a Long uses the [Long 2.5D camera](film-visual-brief-workflow.md#long-2-5d)), cards in 3D (opt-in per episode; three.js or Blender EEVEE, the [cards renderer](#cards-renderer)), a mix of these, Film's choice, or the user's own answer ([visual engine](#visual-engine)) |
+| Visual engine | for illustrated/animated media: painted 2D (p5.brush) with the [painted 2.5D camera](film-visual-brief-workflow.md#painted-2-5d) + Remotion SVG (project default), cards in 3D (opt-in per episode; three.js or Blender EEVEE, the [cards renderer](#cards-renderer)), a mix of these, Film's choice, or the user's own answer ([visual engine](#visual-engine)) |
-| Visual engine | **Painted 3D camera** (user, 5 Nov 2026): sets built in world metres and seen through the kit yaw camera ([`kit/ycam.ts`](../src/painted/kit/ycam.ts)), painted with p5.brush, for sets, characters and wide-to-medium shots; mixed with crisp Remotion SVG for close-ups and first-person (FPOV) inserts such as a phone screen or an object in the narrator's hands ([Film: painted 3D camera](film-visual-brief-workflow.md#painted-3d-camera)) | WORLD FOG VD01, VD09 (PHONE-SVG) in [the brief](../storyboards/world-fog/short/visual-brief.md) |
+| Visual engine | **Painted 2.5D camera** for Shorts and Longs: p5.brush sets in world metres through the kit yaw camera, with crisp Remotion SVG for close-ups and first-person inserts such as a phone screen. Full painted 3D is a [hero accent](film-visual-brief-workflow.md#hero-test), not a change of engine. | [Film: painted 2.5D](film-visual-brief-workflow.md#painted-2-5d); WORLD FOG VD01, VD09 (PHONE-SVG) in [the brief](../storyboards/world-fog/short/visual-brief.md) |
-| Character views | Four body views (front, back, left, right), squared to the lens with `squareToCam` ([`kit/views.ts`](../src/painted/kit/views.ts)); the front three-quarter (`quarter`, 15–45°) is optional for close-ups; head acting with `headCock` (±6–12°) or the head turned aside on a front body. An orbit (world `facing`) turns through eight views, the three-quarters follow the camera and the back three-quarters show; high and low cameras get head and face cues. These [view cues](film-visual-brief-workflow.md#view-cues) are on by default (user, 13 Nov 2026), off in episodes made before then (`VIEW_CUES_OFF`) | Sheets `VIEWSHEET-*`, `HEADTRICKS-YOU`; spike `SET45-*` |
+| Character views | Four body views squared to the lens, with held-body acting and cuts for changes of view; see [2.5D acting](film-visual-brief-workflow.md#painted-2-5d-acting). World `facing` and high/low [view cues](film-visual-brief-workflow.md#view-cues) are hero tools, not standard shot work. | Sheets `VIEWSHEET-*`, `HEADTRICKS-YOU`; spike `SET45-*` |
-| Camera | Mostly eye level and observational. **Every shot moves the camera inside the set** (dolly, truck, arc up to about ±40°, push) so near and far slide at different speeds; by default the set stands at an angle to the lens (about 45°) so its lines run diagonally through the frame. A flat 2D push or zoom of the whole picture needs a recorded reason. Repeated fixed vantages where the repetition carries the story; the torch reveal is the quality reference (user, 5 Nov 2026) | WORLD FOG brief "Camera language", VD10, VD12; spikes `PARALLAX-AFTER`, `SET45-*` ([Film](film-visual-brief-workflow.md#painted-3d-camera)) |
+| Camera | Eye-level layered setups. Hold when the composition, acting or reveal needs it; move only to direct attention, follow action or show depth. Prefer straight trucks and pushes/pulls with visible parallax; cut to another size or setup instead of orbiting. Record a reason for a whole-picture zoom. | [Film: 2.5D moves](film-visual-brief-workflow.md#painted-2-5d-moves); WORLD FOG VD10, VD12 |
```

In `#visual-engine`, replace these phrases in the opening paragraph and the Painted 2D option's Meaning cell respectively. Do not change runtime status or the cards option.

```diff
-(painted 3D camera + SVG inserts)
+(painted 2.5D camera + SVG inserts)
-[painted 3D camera](film-visual-brief-workflow.md#painted-3d-camera)
+[painted 2.5D camera](film-visual-brief-workflow.md#painted-2-5d)
```

### Film — replace Long-only block, keep `#long-2-5d` (D25-01/02/03/05/06/07)

```diff
 <a id="long-2-5d"></a>
-**Long 2.5D camera — Default for Long deliverables (user, 30 Nov 2026).** A Long's shots use the flat end of the [painted 3D camera](#painted-3d-camera), to cut checking and fix passes on a long timeline:
-1. **Camera:** truck, dolly or push only, with yaw held within ±25° of the setup's yaw and the eye at standing or seated height. No orbit, no high or low camera. The `cam:` line stays mandatory.
-2. **Characters:** body view `front`, `back`, `left` or `right` (`squareToCam`), poses from the [pose sheet](../.claude/skills/anatomy-check/references/proportions.md#cp-p-pose-sheet). The eight-view `facing` cues stay off.
-3. **Interaction:** sitting, stepping or reaching for an object uses pattern 2 (flat card + depth sandwich, front/medium/close-up, 0–25°) or pattern 3 (side profile, 80–90°) of [3D interaction](#painted-3d-interaction). Pattern 1 (`interact-3d.ts`) is not used.
-4. **Hero shots:** at most **3 hero shots per chapter** may use the full painted 3D camera (orbit, high/low, pattern 1). Each one records its story reason in the scene sheet row (what the flat camera cannot show), the same way a sixth set is justified.
-
-Shorts keep the full painted 3D camera.
+<a id="painted-2-5d"></a>
+**Painted 2.5D camera (D25-01, Default).** For every deliverable using the project painted default, Short or Long, stage painted planes on the kit yaw camera in world metres. Use one baseline and projection contract. Hold or truck/dolly/push on straight paths at standing or seated eye height; keep yaw within ±25° of the named setup's yaw, not within ±25° of the set axis. A side profile is a separate setup. No orbit or high/low camera outside a hero shot. Keep the required `cam:` line. Explicit style-profile overrides and older deliverables keep their recorded approach.
+
+<a id="hero-budget"></a>
+**Hero budget (D25-02, Default).** A Short budgets zero or one hero shot; a 60–90 s Short may use a second only for a separate qualifying turn, with a maximum of two and ≤15% of runtime in total. Below 60 s keep at most one and the same runtime cap. Aim for 3–6 s per hero shot, not a reason to stretch the cut. A Long budgets ≤3 hero shots and ≤10% of runtime per chapter (treat an unchaptered Long as one chapter). Count every cut using a hero-only technique, including reused shots; duration is the full cut's frame range. Any exception needs a recorded user decision before motion build. Zero is valid.
+
+<a id="hero-test"></a>
+**Hero test (D25-03, Requirement).** Full painted 3D must present a specific story turn (reveal, danger, transformation, explanation or payoff) AND require at least one of: meaningful travel through or around space; an indispensable change of viewpoint on a rigid object whose volume must hold; geography that must read in one continuous shot. A short insert, still, generic coverage or decorative orbit does not qualify merely by looking impressive. In the shot block write `Hero: <beat/turn ID and viewer takeaway> · <spatial test and what the viewer must see> · <why a layered move or cut loses it> · <proof and fallback>`. A fallback preserves the beat and reveal, even if it uses more cuts. Match hero brushes, palette and light to the surrounding sequence.
+
+<a id="painted-2-5d-depth"></a>
+**2.5D depth (D25-05, Default).** In the brief's set plan name far/sky, background, midground, subject and near foreground (soft-edged occluder where it serves the beat). For each list its depth or fixed-screen status, paint order, source, value band and the edges it may cover. Merge or omit a plane for an insert or sparse setup with a reason; do not paint five new assets just to count layers. Put lived-in detail below the subject in value/contrast; use painted marks or stable grain, not flickering fill textures. Give depth a motivated light, haze, value separation or selective softening; do not assume a runtime focus control. Keep a value/colour key per look family and major story shift. On a move sold as parallax, compare start/mid/end: a near marker clearly travels farther than a far marker or visibly uncovers it, at viewing size; no accidental clue, face, hand or caption occlusion. Do not prescribe a pixel threshold until calibrated.
+
+<a id="painted-2-5d-moves"></a>
+**2.5D moves (D25-06, Default).** For a place, truck or pull out to reveal geography; for one subject, push/pull to change emphasis or hold for the performance; for two focal points, truck attention between them with light or a tested focus change, or cut. Name what changes and the local start/end frames; no obligatory arc or zoom. Use wide for geography, medium for action, and close or insert for the clue or reaction, reusing the set's planes when possible. Cut to another setup instead of orbiting; keep screen direction, eyelines and reveal timing. See [retention camera](cinematography-principles.md#retention-camera) for Shorts openings.
+
+<a id="painted-2-5d-acting"></a>
+**2.5D acting (D25-07, Default).** Stage a strong held body pose in `front`, `back`, `left` or `right`, with `squareToCam`. Use head, eyes, mouth, hands or secondary cloth/prop motion to communicate the beat; reuse flat pose-to-pose moves and cycles when the beat requires travel. Cut on a body turn; use a fixed front three-quarter only for a close-up that needs it and name why. Keep contact checks and close-hand rules. Do not drive an eight-view body sweep as routine acting.
```

### Film — shared camera contract and hero tools (D25-01/03/04/08)

Keep `#painted-3d-camera`, `#view-cues`, `#painted-3d-interaction` and the preceding legacy anchor. Keep the set-layout bullet, all three numbered interaction patterns and the bad-fit warning. Replace only these lines:

```diff
-## Painted 3D camera — requirements (user, 5 Nov 2026)
+## Painted camera contract and full 3D hero tools
-The [project default](delivery-workflow.md#project-defaults) look for every project: painted p5.brush sets built in world metres, seen through the kit yaw camera, with the depth carried by the set and the camera move rather than by character angles.
+Both modes use painted p5.brush sets in world metres and the kit yaw projection. [Painted 2.5D](#painted-2-5d) is the base; only shots passing the [hero test](#hero-test) use the full painted 3D tools below. This does not select the cards-in-3D engine.
-- **A camera line per shot (Requirement).** Every scene sheet row names the camera as yaw to the set, move and lens, e.g. `cam: yaw 45, arc 35→55, r 3.0→2.0 m, eye 1.4, f 900`, or `cam: dolly z 6.0→4.0, truck x 0→-0.5, eye 1.5`. A shot without a camera move records why.
+- **A camera line per shot (Requirement).** Name mode, setup, yaw to set, camera pose/target, eye, lens/projection and shot-local start/key/end frames. A held camera records why and keeps its fixed pose and lens. Hero shots include the full numeric world-space contract and link their proof under [lock before move](sequence-workflow.md#lock-before-move).
-- **Characters square to the lens (Default).** Name the body view (`front`, `back`, `left`, `right`) per character per shot; it is held with `squareToCam` from the mid-shot camera, so an arc up to about ±40° keeps it. The front three-quarter (15–45°) only for a close-up that needs it; head acting by `headCock` or a head turned aside. A view change inside a shot is a cut-on-turn, written in the sheet.
+- **Characters square to the lens (Default).** Name the [2.5D body view](#painted-2-5d-acting) per character per shot. Keep it on hero rows unless the changing viewpoint requires the cues below.
-- <a id="view-cues"></a>**Orbits and high or low cameras (Default, user 13 Nov 2026).** When the camera circles a character past that ±40°, give the character a world `facing` in place of the view (`paintFigureAt`): the figure turns through eight views, the three-quarters follow the camera angle (15–75°, the cut to the profile at 82.5°) and the back three-quarters show. A camera looking down or up gives the head its perspective size, squashes the card from above and shifts the face. These view cues (`pitchCue`, `quarterFollow`, `backQuarter`) are on by default; turning one off is written in the sheet with its reason. Episodes made before 13 Nov 2026 keep them off (`VIEW_CUES_OFF` in `kit/figure-at.ts`).
+- <a id="view-cues"></a>**Hero-only orbits and high/low cameras (Default).** Where a hero needs an orbit beyond ±40° from its mid-shot lens, specify world `facing` in `paintFigureAt`; name and test the required `quarterFollow`, `backQuarter` or `pitchCue` settings and the view transitions. Do not change shared cue defaults or retrofit earlier episodes.
-- <a id="painted-3d-interaction"></a>**Character interaction with 3D objects (Default, user 29 Nov 2026).** Because `paintFigureAt` draws a figure as a single flat 2D card at one world depth, placing it directly onto a 3D sofa, chair, car seat, counter or step at an oblique angle (`35–65°`) makes armrests clip wrong and leaves legs floating over the cushion like a paper sticker (and four-head seated cards sit low in real-metre cabins/furniture, see [DF-20261116](dev-findings/DF-20261116-painted-seated-card-low-in-cabin.md)). This is a style-fit norm rather than a hard ban — choose the pattern that fits the shot:
+- <a id="painted-3d-interaction"></a>**Character interaction with 3D objects (D25-08, Requirement).** Outside hero shots use pattern 2 or 3 only: reframe, crop, use the foreground part of the prop to hide expensive contact, or cut to an insert that shows the necessary evidence. The hidden contact must still agree with seat/foot/grip anchors and the adjoining cuts. Pattern 1 (projected legs or full-figure world-target reach) is an option only on a qualifying hero, after grey proof. This does not ban the existing close-hand/POV kit. Revalidate relevant findings for the specific lens and pose: [DF-20261116](dev-findings/DF-20261116-painted-seated-card-low-in-cabin.md) and [DF-20261128](dev-findings/DF-20261128-paintfigureat-seated-arm-targets.md). Choose the pattern:
-- **Test before look frames (Default).** Camera ideas can be tried in the kit test set TESTSET-CROSSROADS (`kit/test-sets.ts`, spikes `SET45-*`); it is never painted in a delivered shot.
+- **Test before hero polish.** Follow [lock before move](sequence-workflow.md#lock-before-move). Use TESTSET-CROSSROADS (`kit/test-sets.ts`) or a shot-specific grey proxy with the required anchors; neither is a delivery plate.
```

### Sequence — replace “Nothing is drawn twice” (D25-04)

```diff
-- **Nothing is drawn twice.** The draft is the shot's own code painted at half size; the final paints the same code at full size. No separate animatic is drawn: the draft tab is the animatic.
+- <a id="lock-before-move"></a>**Lock before move (D25-04, Requirement for painted deliverables on this camera default).** Keep W2's untimed board and W3's look review. Before W5 shot movement build, Editor assembles a voice-locked still animatic: one framed existing still, crop or schematic per shot, with no new shot art or motion. Film and Editor record the checked board/voice revisions, locked cuts, framing, reveal and hero IDs in the index. Use the existing review decision where required (R2 on the fast lane); this adds no user round. Until lock, static look work and non-motion placeholders may proceed, but do not build shot camera curves or character motion. After lock, Boss tests hero motion on a grey/test set; Film checks start/mid/end, motion extremes and contact/reveal frames for subject read, grounding, occlusion and caption safety, and Editor checks timing in context. Link the evidence against the shot revision before hero-specific painting or polish. If it fails, use the sheet's fallback and relock the changed rows before building. A W3 family look can use ordinary locked-intent framing or a static proxy when the first planned shot is a hero, never the finished hero move. W5 Draft and Final still render the same production shot code at different sizes.
```

### Boss — replace camera blockquote and motion row (D25-09)

```diff
-> **Painted 3D camera (user, 5 Nov 2026):** every new set is built in world metres on the kit yaw camera (`kit/ycam.ts`: `camPoly` near-plane clip, `orbitYCam`), so Film's camera lines ([painted 3D camera](film-visual-brief-workflow.md#painted-3d-camera)) render as true parallax; characters use the four views with `squareToCam` (`kit/views.ts`). When a character interacts with a 3D object (sofa, chair, car seat, counter, stair, held/table prop), follow the [3D interaction norm](film-visual-brief-workflow.md#painted-3d-interaction) (`kit/interact-3d.ts`: `paintSandwich`, `splitSides`, `paintInteractFigureAt`). Existing EG and WFOG sets (`proj`, no yaw) stay as they are and are not retrofitted.
+> **Painted 2.5D builds (D25-09, Default):** build reusable world-metre planes and setups on `kit/ycam.ts`, fixed body views via `squareToCam`, seat/grip/ground anchors and depth sandwiches (`paintSandwich`, `splitSides`). Keep flat poses/cycles, face and hand acting, contact shadows, painted lighting and measured QA. Do not build new orbits, eight-view sweeps, high/low card variants, projected `interact-3d` legs or full-figure world-reach rigs for routine shots. For a [qualified hero](film-visual-brief-workflow.md#hero-test), build only the proven view range/contact and reuse recurring rigid assets. Keep existing APIs, pinned plates and earlier sets unchanged.
-| **Every shot has intentional picture/camera motion** | Author frame-driven picture pan/push or spatial movement per brief. Check start/mid/end for actual motion rather than crop-clamped stillness. Strong shaking is not a substitute; subtitles remain readable. |
+| **Build and check the planned movement or hold** | Follow Film's shot mode and [lock before move](sequence-workflow.md#lock-before-move). Check start/mid/end and critical keys against the sheet: intentional holds stay composed; planned moves are visible and preserve contact and subtitles. Strong shaking is not a substitute. |
```

In the paragraph below the table change `per-shot camera-motion rows` → `movement-or-hold rows`. Keep `#boss-owns-movement` unchanged: Boss authors/proves reusable character movement; Editor places/times it and integrates the camera, not per-scene movement patches.

### Reconcile downstream references in the same batch

```diff
@@ channels/edu/channel.md — Rules, Look; no edu-specific quota @@
-- **Look:** the [project defaults](../../docs/delivery-workflow.md#project-defaults) (painted 3D camera, the four-head cast) with the [retention camera](../../docs/cinematography-principles.md#retention-camera). No `look.md` yet.
+- **Look:** the [project defaults](../../docs/delivery-workflow.md#project-defaults) with the [retention camera](../../docs/cinematography-principles.md#retention-camera). No `look.md` yet.
@@ cinematography-principles.md — item 4 and #retention-camera; replace sentences only @@
-Small movement may preserve emotional stillness while meeting channel motion requirements; solve unclear staging directly.
+A deliberate hold can preserve emotional stillness; solve unclear staging directly.
-Every shot carries a small eased move (a yaw arc of about 6–10° and a slow push of about 5–15 % of the camera distance), so no frame is dead. Keep the large moves (tilt, crane) for the hook and the main reveal or scale change, and let trucks follow action, never wander.
+Use a small eased layered move when it directs attention; trucks follow action, never wander. A deliberate hold is valid after a readable hook. A large spatial move must pass the [hero test](film-visual-brief-workflow.md#hero-test), even at the hook.
@@ mark-storyboard-workflow.md#scene-sheet-contract — Camera template suffix; no runtime or review JSON field @@
-painted shots write the camera line of the [painted 3D camera](film-visual-brief-workflow.md#painted-3d-camera), e.g. `cam: yaw 45, arc 35→55, r 3.0→2.0 m, eye 1.4, f 900`
+painted shots write the [painted camera line](film-visual-brief-workflow.md#painted-3d-camera); hero shots add the [Hero line](film-visual-brief-workflow.md#hero-test)
@@ .claude/skills/painted-2d/SKILL.md — replace whole camera bullet beginning “The camera always moves inside the set” (including both repeated orbit sentences) @@
+- Follow the [painted 2.5D camera](../../../docs/film-visual-brief-workflow.md#painted-2-5d) and its hero exception. Draw screen-space weather (rain) after `pop()` so it does not zoom.
```

Keep UT11–UT13 unchanged.
- **Film config mirrors:** replace `Painted shots follow the painted 3D camera (docs/film-visual-brief-workflow.md#painted-3d-camera; user, 5 Nov 2026): a set plan in metres, a camera line per shot and characters in four views squared to the lens.` → `Painted shots follow the painted camera contract (docs/film-visual-brief-workflow.md#painted-3d-camera): layered 2.5D by default, full painted 3D only for a qualifying hero, with a set plan in metres and a camera line per shot.` Regenerate mirrors only when applying the approved batch.

## Boss kit gaps — proposed, not built

| ID | Size | Proposed work and proof |
| --- | --- | --- |
| K25-01 | Easy | Example recipe for a held, fixed-yaw truck and push using `cam-moves.ts` / `ycam.ts`; no change to existing presets. Compare start/mid/end markers, grounded anchors and caption clearance. |
| K25-02 | Easy | Thin layer/parallax helper over `world.ts` and `paintSandwich`/`splitSides` with named depth, stable sort and optional marker diagnostics. Prove repeatable seek, near/far travel and a clean occlusion change in one set; no second projection. |
| K25-03 | Hard | Opt-in `ycam` variants for a two-shot and close-up; `shot-templates.ts` currently uses the flat `Camera` from `camera.tsx`. Preserve old consumers; prove same-world anchors, a static hold and a truck in 9:16 and 16:9 before expanding. |

Source evidence only at `8efa4c1e`: `cam-moves.ts`, `views.ts` (`squareToCam`), `interact-3d.ts`, `fog.ts`, `paper-card.ts`, `world.ts` are starting points, not proof of an integrated 2.5D preset. Pilot can stage existing planes manually; if a helper is absent, use existing kit calls or hold/cut. No dependency, renderer or kit change is part of this proposal.

## Measure — Delivery insertion after project defaults (D25-10)

```diff
+<a id="camera-default-pilot"></a>
+**Camera-default pilot (D25-10, Requirement for the next two Shorts that start under this default).** Coordinator saves a baseline for the two most comparable earlier Shorts and a snapshot before and after each pilot Short using `python3 -I scripts/usage-report.py --since YYYY-MM-DD --by-episode --by-model --rework`; keep the baseline window fixed and name episode IDs, model/harness and revision. The report covers Claude usage, not per-shot labour: log any other harness separately with the same role and scope or mark unavailable. In build notes log shot ID, 2.5D/hero mode, finished seconds, Film/Boss active minutes, render/fix rounds, discarded work and first-Draft viewer findings by severity/class. Count a fix round only when a new shot revision addresses a finding; count first-Draft hero rows with any finding and critical findings separately, over all assessed hero rows (zero assessed = N/A). Record grey-proof failures and fallbacks separately. Compare active minutes per finished minute, fix rounds per built shot and finding rates by mode; note cast/set count, reuse and workflow changes. Check hook/reveal legibility in the existing viewer pass. Report both Shorts separately and together; treat improvement as directional, not causal, and revisit the budget if hero rework stays high or picture clarity falls.
```

## User decisions

1. **Short budget:** zero or one standard, two only for separate qualifying turns in 60–90 s (recommended), or a strict one-shot cap?
2. **Long budget:** keep ≤3/chapter and add the ≤10% runtime guard (recommended), or keep the existing count alone?
3. **Lock evidence:** internal timed-still lock plus grey hero proof within the existing rounds (recommended), or show grey hero clips to the user within an existing review round?

## User decisions (5 Dec 2026)

- **Approval:** “อนุมัติตามร่าง”
- **Short budget:** “0–1 ช็อต ได้ถึง 2 ถ้ามีจุดหักเรื่องแยกกัน”
- **Long budget:** “≤3 ช็อตต่อบท และ ≤10% ของความยาวบท”
- **Grey hero proof:** “เช็กกันภายในทีม ไม่ต้องให้ดู”
