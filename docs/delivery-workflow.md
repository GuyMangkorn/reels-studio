# Select and track video deliverables

**Status:** Required for new editorial work and downstream handoffs. This document owns output selection, variant identity and delivery tracking. [Production requirements](production-requirements.md#outputs-and-story-timing) own duration, dimensions and fps; [editorial workflow](../.agents/skills/editorial/SKILL.md) owns script/review content.

## Resolve the selection before writing

The coordinator resolves the selection, records it in `scripts/<episode>/delivery.md` and creates the [task file](#task-file) before any writing; the steps are in [coordinator](coordinator.md#resolve-the-selection). A role agent that receives no selection, channel or style profile returns the question to the coordinator.

## Style profile

**Requirement:** every deliverable record names one style profile. Rules written for the illustrated format every channel starts from (the mystery/educational work made before channels existed) are the **`channel-default`** profile; they bind a deliverable only through its profile, so a different profile overrides them with a recorded reason. Production requirements marked as the channel default (reference palette, demo lighting, rig contact, lead height, the [project defaults](#project-defaults), A/B endings) belong to that profile. Safety, licensing, Thai readability, deterministic frame-driven output, selected-deliverable independence, factual honesty and the hook/duration targets apply to every profile unless the user explicitly overrides them.

| Field | Choices (extend as needed) |
| --- | --- |
| Channel | `edu` or `nature` ([channels](../channels/README.md)); asked in the selection call when the request does not make it clear, and an existing series keeps its channel; the channel file sets that channel's mark, voice, script rules and other values ([CH01–CH02](../channels/README.md#rules)) |
| Genre / purpose | the [channel file](../channels/README.md)'s genre (`edu`: educational), which a request may narrow; other values for one-off work: mystery-educational, comedy, explainer/tutorial, vlog or documentary cut, news/recap, review, ad/promo, music/lyric video, slideshow/photo story, screen recording, motivational |
| Visual medium | illustrated 2D/3D/hybrid (existing library), user footage, stock/licensed footage, still images, typography/kinetic text, screen recording, mixed |
| Visual engine | for illustrated/animated media: painted 2D (p5.brush) with the [painted 2.5D camera](film-visual-brief-workflow.md#painted-2-5d) + Remotion SVG (project default), cards in 3D (opt-in per episode; three.js or Blender EEVEE, the [cards renderer](#cards-renderer)), a mix of these, Film's choice, or the user's own answer ([visual engine](#visual-engine)) |
| Voice | Gemini TTS ([project default](#project-defaults)), Niwat TTS (male, Edge), Premwadee TTS (female, Edge), user-supplied recording, on-camera audio, no voice |
| Music / SFX | none, user-supplied, licensed library (record the license), generated for the shot by Ton or a fitting shared-library file ([fit beats reuse](../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)), sparse SFX; ducking under voice |
| Captions | outline (default), box, none; position; burned-in or SRT only |
| Chrome | channel label and progress bar on/off |
| Ending | `A_fade` / `B_loop` (default), `C_seamless` (seamless Reels loop: the last frame blends into the first, see [production requirements](production-requirements.md#outputs-and-story-timing)), hard cut, end card |
| Factual claims | none / opinion only, general knowledge, named real case (decides Boat's involvement) |

Record the chosen values in `delivery.md` as a compact block.

<a id="project-defaults"></a>
**Default — project defaults when the prompt does not say** (user decision, 30 Oct 2026, from WORLD FOG EP01). An illustrated story whose prompt and chosen [concept](#ideation) leave these open uses the values below without asking; record each in `delivery.md` as `default`. A prompt, brief or the user's answer overrides any of them, with the reason recorded.

**Camera defaults status:** D25-01, D25-06 and D25-07 apply from the next deliverable (user, 5 Dec 2026).

| Field | Default | Reference |
| --- | --- | --- |
| Visual engine | **Painted 2.5D camera** for Shorts and Longs: p5.brush sets in world metres through the kit yaw camera, with crisp Remotion SVG for close-ups and first-person inserts such as a phone screen. Full painted 3D is a [hero accent](film-visual-brief-workflow.md#hero-test), not a change of engine. | [Film: painted 2.5D](film-visual-brief-workflow.md#painted-2-5d); WORLD FOG VD01, VD09 (PHONE-SVG) in [the brief](../storyboards/world-fog/short/visual-brief.md) |
| Character proportions | The WORLD FOG cast: adult 4 heads tall (1.70 m; 1.60 m for a shorter adult with the same head), mitten hands at figure scale and five-finger 3D hands in POV, close-ups and close shots ([UT14](user-taste.md#ut-simple-hands)), flat-face decal heads with face controls, drawn as a flat card at the character's depth in one of four views (see Character views) | `src/painted/worldfog/cast.ts`, `head.ts`; brief VD03 |
| Arm poses | Bent arms go back into depth with perspective (elbow behind the torso, a shade darker), never splayed out to the side | [CP-P](../.claude/skills/anatomy-check/references/proportions.md#cp-p-arm-depth); `Arm.via` / `Arm.behind` in `cast.ts` |
| Character views | Four body views squared to the lens, with held-body acting and cuts for changes of view; see [2.5D acting](film-visual-brief-workflow.md#painted-2-5d-acting). World `facing` and high/low [view cues](film-visual-brief-workflow.md#view-cues) are hero tools, not standard shot work. | Sheets `VIEWSHEET-*`, `HEADTRICKS-YOU`; spike `SET45-*` |
| Character poses | Designed from the story first, then matched against the pose sheet P01–P45 and the template cast ([story first](../AGENTS.md#story-first)); a match is cited as a [casting line](../.claude/skills/anatomy-check/references/proportions.md#cp-casting-line), a new pose is proposed to Boss, not made one-off | [CP-P12](../.claude/skills/anatomy-check/references/proportions.md#cp-p-pose-sheet); `src/painted/kit/poses.ts` |
| Camera | Eye-level layered setups. Hold when the composition, acting or reveal needs it; move only to direct attention, follow action or show depth. Prefer straight trucks and pushes/pulls with visible parallax; cut to another size or setup instead of orbiting. Record a reason for a whole-picture zoom. | [Film: 2.5D moves](film-visual-brief-workflow.md#painted-2-5d-moves); WORLD FOG VD10, VD12 |
| Voice | Gemini TTS with per-line emotion ([gemini-tts skill](../.agents/skills/gemini-tts/SKILL.md)); narrator Sulafat (female) or Orus (male), "brisk natural pace, no long pauses". A channel sets its own narrator in its [channel file](../channels/README.md) (edu: [Kore](../channels/edu/channel.md#voice)). Minor characters may stay on Edge TTS ([voice-tuning](../.agents/skills/voice-tuning/SKILL.md)) | WORLD FOG delivery record, 30 Oct 2026 casting |
| New assets | Build every new character, prop, set piece or UI element reusable from the start: it goes in the shared painted kit (`src/painted/kit/`, introduced by the shared-kit work), takes content, colours and lighting as parameters, and is listed in the kit catalog so Film pick it by picture. Story timing and episode-only logic stay in the episode folder. Existing episode modules are not retrofitted (user decision, 30 Oct 2026). | Kit README and catalog |
| Recurring cast | **Film decides per video** whether a character in the brief is an existing recurring character or a new one, and records it as a `VD` decision with the reason (story fit, age, sex, role). Reuse is a choice, not a duty: the cast has no male character yet, so a story that needs one gets a new character. A reused character keeps the same head and body so the viewer knows them on sight; only clothes, accessories and props change. Model each as a cast entry (head style, build, height) plus a swappable outfit, as `CastDef` already separates `head` and `outfit`, never as a per-episode redraw. A new character that is likely to return is added to the kit cast through the [look check](film-visual-brief-workflow.md#look-check); changing a recurring character's head or body is a [look change](film-visual-brief-workflow.md#look-change) and needs the user's approval. | `src/painted/worldfog/cast.ts` (to `src/painted/kit/` in the shared-kit phase 2a); [look check](film-visual-brief-workflow.md#look-check) |
| Channel mark | The deliverable's [channel](../channels/README.md) mark, top-left on every deliverable; `NG Story` for `edu` (user, 23 Nov 2026; was `@TamMaiLa`), which is also the code default `defaultChrome`; off only for internal compositions or with a recorded user reason | [channel label](production-requirements.md#thai-subtitles-narration-and-channel-label); user, 3 Nov 2026 |
| Thumbnails | Reuse an earlier thumbnail when it already shows the beat's framing; draw a new one only where none fits | Applies once the Film thumbnail sheet is adopted |

The [voice sample](#style-profile) requirement still applies: a default voice is not a user choice. The Gemini key is on the paid tier (per-token billing); keep generation bounded as in the [gemini-tts skill](../.agents/skills/gemini-tts/SKILL.md#limits-and-costs).

<a id="camera-default-pilot"></a>
**Camera-default pilot (D25-10, Requirement for the next two Shorts that start under this default).** Coordinator saves a baseline for the two most comparable earlier Shorts and a snapshot before and after each pilot Short using `python3 -I scripts/usage-report.py --since YYYY-MM-DD --by-episode --by-model --rework`; keep the baseline window fixed and name episode IDs, model/harness and revision. The report covers Claude usage, not per-shot labour: log any other harness separately with the same role and scope or mark unavailable. In build notes log shot ID, 2.5D/hero mode, finished seconds, Film/Boss active minutes, render/fix rounds, discarded work and first-Draft viewer findings by severity/class. Count a fix round only when a new shot revision addresses a finding; count first-Draft hero rows with any finding and critical findings separately, over all assessed hero rows (zero assessed = N/A). Record grey-proof failures and fallbacks separately. Compare active minutes per finished minute, fix rounds per built shot and finding rates by mode; note cast/set count, reuse and workflow changes. Check hook/reveal legibility in the existing viewer pass. Report both Shorts separately and together; treat improvement as directional, not causal, and revisit the budget if hero rework stays high or picture clarity falls.

**Status:** Approved for the two-Short pilot (user, 5 Dec 2026).

<a id="voice-audition-cap"></a>
**Requirement — voice audition cap (user, 3 Nov 2026).** Every take generated for the user to *choose* a voice, style, pace or delivery is at most **10 s** of audio: the opening line or two, the same text for every candidate. Never read the full script or a long passage per candidate. Evidence: three 1-minute candidates were generated just to pick a voice. A full read happens only after the choice, as the [length check](#length-check-at-script-lock) (one read, one voice) or the [voice lock](#voice-lock). A role agent that thinks a longer audition is needed asks the user first, through the coordinator.

<a id="sample-before-full-read"></a>
**Requirement — sample before every full read (user, 6 Nov 2026).** No full narration read (any narration longer than about 10 s) is generated until the user has picked from ≤ 10 s samples, through the structured-question tool. Order: (1) ≤ 10 s sample per candidate voice, style or pace; (2) user picks; (3) one full read in the picked setting. The same order applies to every regeneration that changes voice, style, pace or delivery (a re-tune after the [voice lock](#voice-lock) included): sample the change first, full read only after the pick. A full read is allowed without a new pick only when the setting is already user-picked and only the text changed (a script revision). Evidence: full-clip reads kept being generated before any choice, spending API calls on takes that were thrown away.

**Requirement — hear the voice before integration.** When the voice is TTS or new to the channel, the user hears a sample of about 10 s (the opening lines in the chosen voice, over the planned music bed if there is one) before Editor integrates the full narration. Record the user's choice in `delivery.md`; a default voice is not a user choice. A profile that needs a missing runtime capability is a Boss dependency, not a reason to change the story. Supported runtime fields are listed in [Remotion toolkit 10a](remotion-toolkit.md#10a-footage-stills-music-entry-transitions-and-caption-styles); inspect the active checkout before promising more.

### Visual engine

**Requirement:** before Film's brief or any scene work on an animated or illustrated deliverable, the record names the visual engine. When neither the prompt nor the record names one, use the [project default](#project-defaults) (painted 2.5D camera + SVG inserts) and record it as `default`; ask in the [selection call](#resolve-the-selection-before-writing) only when the request does not fit an illustrated story as a multi-select question in the user's language (Thai example: “จะทำภาพด้วยอะไร? เลือกได้หลายแบบเพื่อผสมกัน”):

| Option | Meaning | Runtime status (checkout `733808f`) |
| --- | --- | --- |
| Painted 2D (p5.brush) | Hand-painted watercolour and boiling ink, drawn per frame in `src/painted/BrushCanvas.tsx`, sets seen through the kit yaw camera by default ([painted 2.5D camera](film-visual-brief-workflow.md#painted-2-5d)); method in the [painted-2d skill](../.claude/skills/painted-2d/SKILL.md) | `existing-integrated` (30 Oct 2026, `main` 59f8cee): painted scene type `src/scenes/painted.ts` with plates by ID in `src/painted/registry.ts`; shipped in WORLD FOG EP01 |
| Cards in 3D | Flat inked 2D cut-out characters with stick limbs on cards that turn to the lens, in a low-poly 3D set; the look of the fiction channel. Opt-in per episode: used only when the user or the delivery record names it, never as a default. Drawn by three.js or by Blender EEVEE, the user's choice ([cards renderer](#cards-renderer)). Kit, sets and `Stage` are in the shared `reels-kit` Git submodule (`src/kit/`, cards engine in `src/kit/cards/`); method in the [cards-3d skill](../.claude/skills/cards-3d/SKILL.md) ([context map](context-map.md#cards-kit-cards-in-3d-shared)) | `existing-integrated` (25 Nov 2026): three.js shipped in EDU-EP45; Blender EEVEE renders `Scene.cards3d` shots (`scripts/cards-blender.mjs`, reference `KIT-BLENDER`) and has not shipped an episode yet |
| Remotion rig 2D | The legacy vector joint rig (`src/rig/`; [character toolkit](archive/character-toolkit.md)); painted work casts from `src/painted/kit` instead | `retired` (user decision, 1 Nov 2026): not offered; no video imports `src/rig`; code is kept |
| Let Film choose | Film picks per scene or element and records the reasons in the brief | — |

Selecting several options means a mix; the brief then states which engine owns each set, character, prop and effect. The harness's free-text answer covers any engine the user names themself. An engine marked `exists-unintegrated` makes its integration a Boss dependency, recorded before Editor work. Re-check the runtime status in the active checkout before relying on this table.

<a id="cards-renderer"></a>
**Cards renderer (Requirement; user, 25 Nov 2026).** A cards-in-3D deliverable is drawn by **three.js** or by **Blender**, and the user picks which. The coordinator asks in the same selection call that names the engine and records `Cards renderer: three | Blender` in `delivery.md`; with no answer it is three.js. The choice covers the whole deliverable; a shot on the other renderer is a recorded exception. Blender is not offered for any other engine.

| | three.js | Blender |
| --- | --- | --- |
| Set | code, kit `StageSet` | modelled in Blender (`BlendSet.blend`), or any existing `StageSet` as it is |
| Picture | live in Remotion | **EEVEE only**, headless, 32 samples (draft: half size, 16), then a video in `public/blender/` played under captions, tags and chrome |
| Cast, poses, camera, grade, timing | `Scene.cards3d` | the same `Scene.cards3d` |
| After a change | nothing to run | `node scripts/cards-blender.mjs <ID>`; changed shots only |
| Render time (this Mac, EP45 SH30 and KIT-BLENDER, 1080x1920) | a scene render | about 2 s a frame (a 60 s Short: about 1 hour), 0.65 s in draft, before the scene render |
| Not drawn | - | rain, motion blur, `grade` chroma, band, weave and soft: the render stops and names the shot |

Method and file layout: [Blender workflow, cards route](blender-mcp-workflow.md#cards-route).

**Cards in 3D episodes (Default; user, 24 Nov 2026).** An episode on this engine takes its character builds, views, poses and hands from the [cards kit spec](../src/kit/cards/kit/README.md#spec) instead of the painted rows of the [project defaults](#project-defaults), and casts with the cards kit casting line under [story first](../AGENTS.md#story-first). The painted-2d skill and the painted kit catalog do not apply to its shots. The fiction channel's taste notes stay with that channel ([CH05](../channels/README.md#rules)); taste for edu cards episodes is recorded from the first pilot. Kit changes are committed in `src/kit/` first, then the pin here; a piece only one episode needs stays in that episode's folder.

<a id="pipeline-tiers"></a>
## Pipeline

**Requirement (user, 2 Nov 2026):** every video deliverable runs the full pipeline. There are no lighter tiers: the Light and Edit-only tiers are retired.

[Ideation](#ideation) (Preaw pitch → Film annotation → user pick) → Boat research → Preaw script → Boat fact-check → Film brief → Film storyboard pass (VO-relative timing) + first [storyboard page](mark-storyboard-workflow.md#user-storyboard-review-page) → Editor [voice lock](#voice-lock) → Film timed scene sheets → Boss assets and Ton sounds ([cue sheet](../.agents/skills/sound-generation/references/workflow.md#sound-cue-sheet)) → Editor

- Record `Full` in `delivery.md`. A stage is `N/A` only when it has no subject at all (for example no narration, so no voice lock), with the reason recorded. A fictional profile still gets Boat research (the legend's sources) and a fact-check of the fact-versus-fiction boundary.
- Media the user supplies (footage, images, audio) is source material for the stages above, filed and inventoried as in Editor's [direct intake](editor-workflow.md#direct-intake); it does not skip Film's brief or scene sheets.
- **Legacy:** deliverables recorded as Light before 2 Nov 2026 (`KSO-EP01-SHORT`, `oldest-shipwreck`) keep the Light stages they were started with (Film's timed shot list in place of the scene sheets). They are not migrated.

Handoff checks apply to every stage: matching revisions, deliverable ID, covered beats and timing status. Progress is tracked in the [task file](#task-file).

<a id="wip-limit"></a>
### Finish first

**Default (user, 3 Nov 2026):** the coordinator proposes the open deliverable closest to W8 first; see [coordinator](coordinator.md#wip-limit).

<a id="fast-lane"></a>
### Fast lane: five user rounds

**Default (user, 21 Nov 2026)** for every deliverable started after this rule; an open deliverable keeps the gates it started on ([DP04](contributing.md#tools-and-document-improvements)). The user decides in five **rounds** (four until 23 Nov 2026, when the user added RV: "มีเฟสผมฟังเสียงก่อน"), and between rounds the agents run without waiting for the user. `delivery.md` records `Review: fast lane`. The user restores a gate for one deliverable by naming it (`Review: fast lane + hook pick`). Reason: the wait for the user between agent runs capped clips per day; one clip stopped for the user 13 times (category, concept, hook, script, look thumbnails, look lock, storyboard pass, voice sample, voice approval, draft, final, cover picture, cover text and title).

| Round | The user decides, in one sitting | The agents then run through |
| --- | --- | --- |
| **R1 Pick** | the concept, or several (W0.3) | W1.1–W3.1: research, hook, script, fact-check, length check, brief, storyboard rows, look frames; and the ≤ 10 s voice sample as soon as the script passes its fact-check (W1.4) |
| **RV Listen** | the narrator's pace, by ear, from the ≤ 10 s sample at each pace of the channel's audition set (W4.1) | W4.2: the full read at the picked pace and its measure file |
| **R2 Lock** | script, storyboard, look frames and voice together (W1.5, W3.2, W3.3, W4.3) | W5.1–W5.2s and the draft cut |
| **R3 Draft** | the draft cut, shot by shot (W5.3), as in [W5](sequence-workflow.md#painted-shot-by-shot); kept as a user round (user, 21 Nov 2026: "ผมยังอยากดู draft อยู่") | W6 delivery render, the cover candidates (W6c) and the publish copy (W6d), both by the Cover role |
| **R4 Ship** | the Final file, the cover and the title (W6, [cover picks](../.agents/skills/cover-design/SKILL.md)) | W7 pin, W8.2 publish, W8.4 kit intake; for `edu`, always fetch `schedule_calendar` and ask the YouTube publish day (W8.3) |

- **R1 Pick.** The user may pick several concepts in one ideation round. Each pick opens its own deliverable; they run in parallel ([coordinator](coordinator.md#agent-invocation)), and the coordinator brings deliverables that reach the same round into one sitting.
- **RV Listen (user, 23 Nov 2026).** The user hears the voice before the full read exists. When the script passes its fact-check (W1.4), Editor generates one ≤ 10 s read of the opening ([audition cap](#voice-audition-cap)) in the voice and style of the channel's latest locked read, and the coordinator sends it as files at each pace of the channel's audition set (for `edu`: [0.95 and 1.00](../channels/edu/channel.md#voice)) with one structured question. Only W4.2 waits for the answer: the brief, the storyboard rows and the look frames run on meanwhile. The pick is recorded in `delivery.md` with the user's words; a request for another voice or style samples again before any full read ([sample before every full read](#sample-before-full-read)). A deliverable with no narration records `W4.1 N/A`.
- **R2 Lock.** One sitting on the review page's storyboard tab: the full Thai VO per shot is the script, the beat headers carry the look frames, and the coordinator sends the full read as a file with the page link (the page has no audio player: `missing`, 21 Nov 2026). A pass ticks W1.5, W3.2, W3.3 and W4.3 with the same user words. A change goes to its owner (VO text: Preaw, Boat on the changed claims, then a re-read under the [voice lock](#voice-lock); a shot or a look frame: Film), and the next R2 shows only what changed. The W2.3 page is still published as soon as the rows exist; nobody waits on it. Boss builds after R2 passes.
- **R4 Ship.** The coordinator publishes the Final tab and asks the cover and title question in the same turn. A `change` on the Final file leaves the cover pick standing. Once R4 passes, the coordinator runs W7 pin, W8.2 publish and W8.4 kit intake, and for `edu` always asks the YouTube publish day (W8.3, [scheduled upload](#scheduled-upload)) in the same closing flow without waiting to be asked.

**Picks the agents take between rounds.** Each is recorded in `delivery.md` (what was taken, and that the fast lane took it) and shown at the next round, where the user may overturn it:

- **Category:** edu topics are free ([free topic](../channels/edu/categories.md#free-topic)); a [category pick](../channels/edu/categories.md#category-pick) applies only to the round the user names it for.
- **Hook:** Preaw writes `hook-options.md`, then the script on its recommended option, in one invocation ([hook pick](#hook-pick)).
- **Look thumbnails:** the [viewer check](sequence-workflow.md#viewer-check) picks the thumbnail that best fits [user taste](user-taste.md) ([thumbnails](sequence-workflow.md#look-thumbnails)).
- **Voice and style:** those of the channel's latest locked read, used for the RV sample. The pace is not taken: the user picks it at RV.
- **Cover picture:** the candidate with the highest pick-1 score ([cover-design](../.agents/skills/cover-design/SKILL.md)). R4 shows the five texts on it and the sheet of the other four pictures.

**Decide and flag.** Between rounds, a question that has a recommended option is answered with that option, recorded in `delivery.md` under `Taken for the user`, and listed at the next round. The coordinator asks mid-run only when no option lets the work continue (a missing input, a destructive step, a scope change). A shot group that reaches the [fix-pass cap](boss-asset-workflow.md#latest-production-rules) is parked with its question while the other shots continue, and the question is asked at the next round.

Task-file steps keep their IDs. A step an agent took is ticked with `(fast lane: <what was taken>)`.

<a id="length-check"></a>
<a id="hook-pick"></a>
### Hook pick

**Requirement (user, 16 Nov 2026):** the user picks each deliverable's hook before Preaw writes the full script (W1.2).

1. **Preaw proposes** (one invocation, after Boat research) `scripts/<episode>/<short|long>/hook-options.md` and returns without writing the script. It holds 3–4 options for this story. Each option has a hook ID from the [hook catalogue](research/2026-11-16-shorts-hook-types.md#2-hook-catalogue) (or `new: <shape>`), the spoken Thai opening line(s), the beat shape in one line and the channel rules it bends (for example, HK04 pays the hook after ER02's ~30 %). One option is marked **recommended**, with one line on why it suits this story.
2. **The coordinator asks the user** with the structured-question tool: one question whose options are the hook options, the recommended one first and labelled "(Recommended)", each showing its opening line. The user may pick one, merge two or write their own.
3. `delivery.md` records the hook ID, the opening line and the user's words. Preaw writes the script with that hook. Where the picked hook bends a channel Default (ER01's hook shape), the pick is the recorded override, and Boat checks the script against the picked shape.

Under the [fast lane](#fast-lane) the recommended option is taken without the question and the user sees the hook at R2.

A Long picks one hook for its opening. Skip the question when the user names the hook in the prompt (record their words) and for re-edits of an existing script (`W1.1b N/A — <reason>`).

### Length check at script lock

**Requirement (user, 3 Nov 2026; projection in place of a full read: user, 12 Nov 2026):** before the user approves a script (W1.5), its length is projected and recorded in `delivery.md`. Preaw counts the narration's syllables and pauses, multiplies them by the rate of the voice setting the episode will use and adds the planned time without narration (example: EP18 N1 (`scripts/edu-series/ep18/script.md#n1` at commit 8cf02ff; episode removed 13 Nov 2026)). The rate comes from a measured read in that same voice, style and pace (the channel's latest locked read), or from a ≤ 10 s sample when the setting is new; a word count or a rate from another setting does not count. A projection more than 5 % over the target goes back to Preaw for trims before approval. No full narration is read at this step: the one full read is the [voice lock](#voice-lock) (W4), after the first storyboard page is published (W2.3). When that read measures more than 5 % over the target, Preaw trims and the lock re-opens for the affected beats. Evidence: `ZOMBIE-7ELEVEN` was approved at an estimated ≈116 s while a sample read paced it at ≈130–140 s, and `WFOG-EP01-SHORT` went to script R6 and scene sheets SS-R6 after the picture was built. A full read at W1.4 pulled the voice pick and re-tune rounds ahead of the storyboard (`EDU-EP18-SHORT`, 11 Nov 2026), where the projection was within 4 % of the read (39.9 s against 41.44 s); on `EDU-EP16-SHORT` a projection at another style's rate ran 14 % long (52.3 s against 45.80 s).

<a id="ideation"></a>
### Ideation

**Requirement (user, 2 Nov 2026):** every new video starts with an ideation round before Boat research, so the channel looks for the best concept instead of repeating its defaults. The user skips it for one video by naming the concept (genre, format and visual medium) in the prompt; record `W0 N/A — concept given by user` with their words. Re-edits and new versions of an existing deliverable skip it.

0. **Category pick**, only when the user names a category for the round or the channel file requires one: the coordinator shows the index and the user picks before Preaw pitches. Edu topics are free since 23 Nov 2026 ([free topic](../channels/edu/categories.md#free-topic)): no pick, and Preaw labels the category afterwards.
1. **Preaw pitches** (one invocation) `scripts/<episode>/concepts.md`: six concepts `C1`–`C6` on the user's topic, or on topics Preaw proposes when the user gives none. Every concept belongs to the deliverable's [channel](../channels/README.md) and follows its channel files: the coordinator names the channel before this pass ([CH01](../channels/README.md#rules)) and passes `channels/<id>/channel.md` and, when it exists, `script.md` by path. Spread inside the channel: at least three clearly different angles (subject area, story shape or tone, as the channel file allows), at least two visual mediums, and one wild card that the current kit and [project defaults](#project-defaults) cannot make. <a id="long-list"></a>**Long list first (Default; user, 23 Nov 2026: more creative topics):** before choosing the six, Preaw writes 30 one-line ideas, each the hook as the viewer meets it in the first 2 s plus its surprising consequence, without weighing production cost (Film sizes the six afterwards). Preaw drops the first idea that comes to mind for each angle and any idea whose hook repeats a concept already in the series index, then develops the six strongest. Only the six are filed as concepts, but the other ideas are kept, not thrown away (user, 23 Nov 2026: "ถ้าไม่ได้อยู่ใน 6 รอบหน้ายังเอามาอีกได้"): Preaw appends each one as a line with its round ID to the long-list file (`long-list.md` in the series concepts folder, or a `## Long list` section at the end of `concepts.md` where there is no folder). The next round reads that file first, may develop any line in it alongside new ideas, and removes a line once it becomes a concept. A concept that belongs to the other channel is not pitched; Preaw notes it in one line at the end of the file for the user. Each concept gives: ID, Thai working title, genre, a one- or two-sentence logline, the hook's opening line in Thai, <a id="mini-script"></a>a **mini script** (Requirement; user, 23 Nov 2026: the title and hook alone were confusing) of 3–4 lines of spoken Thai as the viewer would hear them, in story order from the hook through the turn to the ending, so the user sees the whole story at a glance, a 3–5 beat outline, ending type, voice and tone, why it would hold a viewer (hook mechanism, payoff, why someone would share it) and research load (none, general knowledge, named real case). Edu-channel concepts add the [pitch check](../channels/edu/script.md#edu-short-retention) (ER08); another channel adds its own check once its `script.md` has one.
2. **Film annotates** (one fresh invocation) the same file: per concept, the visual approach in one or two lines (medium, engine, look reference), buildability from the kit catalog (`ready`, `new assets: <list>` or `missing capability: <list>`) and a production size `S`, `M` or `L`. Film does not drop or rewrite concepts. The coordinator runs this pass on Opus ([per-call override](coordinator.md#coordinator-and-agent-parity)).
3. **The coordinator asks the user** to pick with the structured-question tool, after a summary table (ID, title, genre, medium, hook line, size; for edu concepts the ER08 pitch check, e.g. `6/6` or `5/6: two bits only`) in the reply. Each concept's option in the question shows its [mini script](#mini-script) (the option's preview, or its description where there is no preview), so the user picks from the story, not from the title. Where the tool caps options at four, ask two questions, `C1`–`C3` and `C4`–`C6`, each with a "none of these" option. The user may pick one, merge two, or ask for another round with a direction; a new round is a new revision of `concepts.md` (`R2`, …) and earlier rounds stay in the file.
4. `delivery.md` records the chosen concept ID, revision and the user's words, and the style profile fields the concept names. The [project defaults](#project-defaults) fill only what the concept leaves open.

A series with a concepts folder (`scripts/edu-series/concepts/`, user 13 Nov 2026) files the same passes as one file per concept plus a row in its `index.md`, following that index; Film annotates inside each concept file.

Concepts are pitches, not research: no claim in `concepts.md` or a concept file counts as checked until Boat's research and fact-check.

<a id="task-file"></a>
### Task file

**Requirement (user, 2 Nov 2026)** for every project: `scripts/<episode>/task.md` is a checklist of the [W0–W8 steps](sequence-workflow.md#painted-shot-by-shot) that answers "how far along is it" without reading `delivery.md`. It holds progress only; decisions, revisions and evidence stay in `delivery.md` and the handoff files, linked by path.

- **Created** by the coordinator in the turn it first writes `delivery.md`, from the template below, one section per deliverable.
- **Updated** by whoever finishes a step (role agent or coordinator), in the same change that updates the deliverable's `Stage / Next owner` cell. The two must agree; when they differ, `delivery.md` wins and `task.md` is corrected. Edit both with [`scripts/ep.py`](../scripts/ep.py) (`tick`, `now`, `cell`), not with one-off Python (usage review, 5 Nov 2026: about 600 inline scripts in five days edited these files and `review-rows.json`).
- <a id="cover-step"></a>**Cover and title (W6c; Requirement; user, 21 Nov 2026):** the Cover role's two picks ([cover pass](coordinator.md#cover-pass), [cover-design skill](../.agents/skills/cover-design/SKILL.md)), started when the draft cut passes. `ep.py tick` refuses W8, W8.2 and W8.3 while the deliverable's W6c line is open; a deliverable with no cover (a look-frame composition) ticks it `N/A — <reason>`. A task file written before this rule has no W6c line: `ep.py` then warns instead of refusing, and the coordinator adds the line. `store.py publish` reports `waiting: cover` instead of `ready` until a cover is in the publish folder.
- <a id="publish-copy-step"></a>**Publish copy (W6d; Requirement; user, 23 Nov 2026):** after the user picks the cover and title in W6c pick 2, a fresh Cover invocation writes `scripts/<episode>/publish-copy.md` with the [publishing-copy skill](../.agents/skills/publishing-copy/SKILL.md): the picked title as ⭐, then the YouTube, IG/FB and TikTok descriptions and hashtags. The user sees it in R4 with the Final file. `ep.py tick` refuses W8, W8.2 and W8.3 while W6d is open, the same way as W6c (a task file with no W6d line warns); a deliverable that is not posted (a look-frame composition) ticks it `N/A — <reason>`.
- **Published (W8.2):** the step is ticked only when W6c and W6d are ticked and the delivery render, the picked cover and the publish copy are in the [publish folder](../README.md#publish-folder) (`store.py publish <ID> --cover <pick> --copy scripts/<episode>/publish-copy.md --reason "<why>"`). The note is the folder path `publish/<channel>/<PROJECT>/<ID>/`. A later re-render or cover fix is published again in the same turn, and the reply gives the user that path.
- <a id="scheduled-upload"></a>**Scheduled upload (W8.3; Requirement for `edu`, Default otherwise; user, 23 Nov 2026, made standard post-R4 ask and title-hashtag rule on 28 Nov 2026):** **channel check first (Requirement; user, 23 Nov 2026):** the youtube-analytics MCP is signed in to one YouTube channel per sign-in folder, and this repository uses the default folder `~/.youtube-analytics-mcp`, which is NG Story (`@ngstoryth`); reels-fiction uses its own folder for NG What If?? (`@ng.whatif`). Before any upload the coordinator calls `list_videos` and confirms the list is this channel's videos (EDU titles in Thai); when it shows the other channel's, it stops, uploads nothing and tells the user. **Always ask after W8.2 (`edu`, Requirement; user, 28 Nov 2026):** right after R4 passes and W8.2 publishes the folder (alongside W7 pin and W8.4 kit intake), the coordinator automatically fetches the posting calendar with the youtube-analytics MCP tool `schedule_calendar` (today plus the next 6 days, Bangkok time: videos already public and those scheduled, per day) and asks the user (structured question) for the day — never skip this step or wait for the user to ask. The question text lists all 7 days with their clips, the options are the nearest days with the fewest clips, and "Other" takes any date (or the user may choose to post manually). The time is 18:00 `+07:00` unless the user names another (user, 23 Nov 2026). A day may hold two clips, both at 18:00: the user picks the day and the coordinator does not move a clip off a busy day. **YouTube title with hashtags (Requirement; user, 28 Nov 2026):** when uploading with `upload_video`, append the YouTube hashtag line from `<ID>_copy.md` after the ⭐ title separated by one space (`<⭐ title> #NGStoryTH #<topic> ... #shorts`), keeping the full title ≤ 100 characters (drop a generic topical tag if needed to fit, keeping `#NGStoryTH` and `#shorts`). Pass the description (with its hashtags) from `<ID>_copy.md`, that `publish_at`, made-for-kids off. It runs `dry_run=True` first and shows the body; the real upload follows the user's yes in the same question round. Then it sets the cover with `set_thumbnail` (the publish-folder `<ID>_cover.png`, same turn, no extra question; user, 23 Nov 2026), runs `store.py publish <ID> --scheduled <time> --youtube <video id>`, and W8.3 notes the video ID, the time and the thumbnail result. YouTube may still show a video frame in the Shorts feed instead of the API cover (not verified): the reply asks the user to check the channel's Shorts tab once, and to set the cover in the YouTube mobile app only if it is wrong. Other platforms stay manual. The user may post the video themselves instead.
- **Posted:** when the user says a video is on the channel, or a scheduled time has passed and `list_videos` shows it public, the coordinator runs `store.py publish <ID> --posted <date>` and ticks W8 and W8.3 in that turn, with the date. It marks any W8 step it cannot evidence `not recorded`.
- <a id="performance-record"></a>**Performance (after posting; user, 8 Nov 2026):** at the first session at least 3 days after a video is posted, the coordinator asks the user once (structured question) for its views, average view duration, swiped-away % and where the retention curve drops, and adds a row to that video's channel record `channels/<id>/performance.md` ([edu](../channels/edu/performance.md); created with a channel's first posted video). Rough numbers are fine; a missing number is `-`. When an episode clearly beats or trails its series, the coordinator proposes a short retrospective in `scripts/<episode>/lessons-learned.md` (example: [EDU EP05](../scripts/edu-series/ep05/lessons-learned.md)).
- **Kit intake (W8.4):** Boss files only new central-catalog items (`PEOPLE`, reusable `WARDROBE`, `ANIMALS`) after W8.2, under [KIT-P01](../src/painted/kit/README.md#kit-intake) (no plates, no episode-specific `*-eduXX.ts` copies); most episodes tick `W8.4 N/A — <reason>`. The deliverable is not done until W8.4 is ticked or `N/A` with a reason.
- **Read first** when the user asks for progress ("ทำถึงไหนแล้ว"): answer from the `Now` line and the open steps, and open `delivery.md` only for detail.
- **Marks:** `[x]` done, `[ ]` open, `[x] … N/A — <reason>` for a step with no subject. Each line is one step plus at most one short note (revision, count, date); link instead of copying.
- **Per-shot steps** (W3.3, W5, W6, W7) carry a count, e.g. `12/26 shots passed`; the per-shot verdicts stay on the storyboard review page.
- For a deliverable whose engine is not painted 2D, W3.1–W3.2 are `N/A`; W5 is Editor's integration reviewed as the half-size draft cut split into storyboard shots, W6 the delivery render shown whole on the Final tab once every shot passed (`render.mjs --rows`), and W7 pins, as for painted work ([render stage](../.agents/skills/render/SKILL.md#render-stage)).

- <a id="task-file-rounds"></a>**User steps are marked (Requirement; user, 23 Nov 2026).** Under the [fast lane](#fast-lane) only the lines marked **R1**–**R4** or **RV** and the W8.3 **Time** line wait for the user; the agents tick every other line, with `(fast lane: <what was taken>)` where they took a pick. The coordinator copies the template as it is, so the marks travel into every new `task.md`. A gate the user restores for one deliverable (`Review: fast lane + hook pick`) is marked on its line in that `task.md`; the `Review:` line of an older deliverable that started without the fast lane says `Review: per-step gates`.

```markdown
# Tasks — <EPISODE>

Record: [delivery.md](delivery.md) · Review: fast lane · Updated: <YYYY-MM-DD>, <role>

## <DELIVERABLE-ID>

**Now:** <W-step> — <one line>. **Next:** <owner> — <what, on which revision>

- [ ] W0 Ideation
  - [ ] W0.1 Preaw concepts (concepts.md R1)
  - [ ] W0.2 Film annotation
  - [ ] W0.3 **R1** User picks a concept
- [ ] W1 Script lock
  - [ ] W1.1 Boat research
  - [ ] W1.1b Hook: Preaw options, script on the recommended one (fast lane; hook ID shown at R2)
  - [ ] W1.2 Preaw script
  - [ ] W1.3 Boat fact-check
  - [ ] W1.4 Length check: projected length ≤ target + 5 % (s; no full read)
  - [ ] W1.5 **R2** User approves the script
- [ ] W2 Brief and storyboard
  - [ ] W2.1 Film brief (text)
  - [ ] W2.2 Film storyboard rows (review-rows.json)
  - [ ] W2.3 Storyboard page published
- [ ] W3 Look frames and storyboard pass
  - [ ] W3.1 Look frames on the page (0/L locations; viewer check picks the thumbnails)
  - [ ] W3.2 **R2** Look frames approved (look lock)
  - [ ] W3.3 **R2** Storyboard passed (0/N shots)
- [ ] W4 Voice lock
  - [ ] W4.1 **RV** User picks the pace from the ≤ 10 s sample (voice and style: the channel's latest locked read)
  - [ ] W4.2 Narration generated and measured
  - [ ] W4.3 **R2** User approves the voice
- [ ] W5 Draft
  - [ ] W5.1 Film timed scene sheets
  - [ ] W5.2 Boss assets and plates (shot groups 0/G)
  - [ ] W5.2s Ton sounds and cue sheet (0/C cues; generated/library)
  - [ ] W5.3 **R3** Draft passed (0/N shots)
- [ ] W6 **R4** Final passed (0/N shots)
- [ ] W6c Cover and title (Cover role, `subagent_type: cover`)
  - [ ] W6c.1 Pick 1: five pictures, highest score taken (fast lane; the other four shown at R4) (`<ID>-PIC-COVERS`)
  - [ ] W6c.2 **R4** Pick 2: five texts and five titles, user picks cover and title (`<ID>-COVERS`)
- [ ] W6d Publish copy (Cover role): `publish-copy.md`, title, descriptions and hashtags per platform
- [ ] W7 Pinned (0/N shots)
- [ ] W8 Deliver
  - [ ] W8.1 Assembled from the cache, picture lock
  - [ ] W8.2 Delivery render, cover and publish copy published (`publish/<channel>/<PROJECT>/<ID>/`)
  - [ ] W8.3 **Time** Scheduled on YouTube (video ID, time; `publish --scheduled`) and posted (date; `publish --posted`)
  - [ ] W8.4 Kit intake: new `PEOPLE`, reusable `WARDROBE` or `ANIMALS` filed in central registries, or `N/A` (KIT-P01)
```

<a id="voice-lock"></a>
### Voice lock before timing

**Requirement** for every deliverable with narration or dialogue whose picture is timed in frames. Integer event frames come from the final read, not from an estimate.

1. The user has chosen the voice ([hear the voice](#style-profile)) and the script revision has passed its fact-check.
2. After the first storyboard page is published (W2.3), Editor generates the final narration, the deliverable's first full read ([length check](#length-check)), with the chosen engine (`scripts/narration.py`, or the [gemini-tts skill](../.agents/skills/gemini-tts/SKILL.md#narration-one-narrator) for one continuous Gemini read). Editor measures each beat's anchor-phrase onsets and the speech end into a committed measure file next to the timeline, and records it with the script revision in `delivery.md` (timing status `audio-measured`).
3. Film may write staging, shot order and VO-relative timing ("on the word X", "+0.5 s after the line") before the lock, labelled `estimated`. Film writes the timed scene sheet (integer frames) from the measure file. Boss builds plates from timed sheets only.

A script or voice change after the lock re-opens it for the affected beats: regenerate, re-measure, then retime those beats once. The BLOOP-EP01-SHORT sheets went R1 → R8 because timing came before the read (30 Oct 2026).

**Look changes after the brief** (a new ending, a creature redesign) need Film's [key-pose stills and user approval](film-visual-brief-workflow.md#look-change) before Boss builds or rebuilds plates.

### Agent invocation

**Default.** The rules for how the coordinator runs a stage (AI01–AI08 and <a id="ai12"></a>AI12: whole stage per call, inline mechanical edits, separate checking, fresh invocation per pass, one fix list per round) live in [coordinator](coordinator.md#agent-invocation). These four bind a role agent inside its own run:

- **AI09 — Context checkpoint.** A role agent that passes about 80 turns or about 250k context stops at the next clean point. The Boss, Film, Editor, `boss-apply` and `film-apply` configs carry this rule in their own text (usage review, 23 Nov 2026: 47 runs over 100 calls took 47 % of agent spend in a week, and 27 of them passed 250k context). It records progress, open items and evidence paths in the episode's [build notes](contributing.md#build-notes) and returns. The coordinator starts a fresh invocation for the rest ([AI04](coordinator.md#agent-invocation)).
- <a id="ai13"></a>**AI13 — Value changes go straight to the implementer.** When the change is a value the user or Film already decided (a distance, position, scale, timing, shade or crop), Boss or Editor applies it in code and updates the matching scene-sheet line with a change-log entry naming Film as owner; Film reviews it in its next scheduled pass. Film is invoked first only for a staging redesign (new framing, pose, shot or camera move). Evidence: EG-EP01 door distance 1.5 m then 1.1 m and ZCONDO2 soi restage r2–r4 each ran as a Film-then-Boss relay (3 Nov 2026).
- <a id="ai10"></a>**AI10 — No handback mid-job.** A role agent finishes its own long jobs (render, TTS, alignment) before it returns: it runs them in the foreground, or starts them in the background and waits on the log's completion marker inline (`Monitor` or a bounded wait loop). It does not return while its background work is still running, because the coordinator would then resume it to collect the result. If it must return early (the [AI09](#agent-invocation) cap), the report names the job, its log path and the exact completion line the coordinator waits for.
- **AI11 — Hand off through files.** A role agent reads other roles' outputs (measure files, scene sheets, build notes, sample manifests) by path and revision. The coordinator passes paths, revisions and the user's decisions, never numbers or tables copied out of another agent's report. This keeps the coordinator, the most expensive model, lean, and keeps one source for each number.
  - <a id="shot-packet"></a>**Shot packet** (moved 30 Nov 2026): the coordinator's rule is [AI15](coordinator.md#ai15). Inside its run, a role agent whose brief names a packet reads it before any lookup (its config says how).

## Separate story versions from frame shapes

Short and Long are separate editorial deliverables. Each needs its own full spoken script, claim mapping, exact-revision factual review, visual brief, scene-handoff set, executable timing, narration/amplitude and subtitle timing. A synopsis, crop, faster VO or a link to the other script is not a second script. Write a compact standalone question/payoff for Short and a developed causal progression for Long; do not pad or mechanically concatenate Shorts to fill Long.

Share inspected sources, claim/source IDs, character identity and reusable assets through references. Review each version's actual wording and visuals: shorter wording can change factual scope. Reuse unchanged review results only after an explicit change-impact check. Changes to a shared fact/asset identify all affected deliverables without resetting unrelated revisions.

A second aspect-ratio framing of the *same edit* is a framing adaptation, not the other editorial version. It preserves that edit's action/timing only when requested. Duration, composition names and a portrait canvas alone do not establish Short readiness. Existing `Short`/`Long` render IDs are historical bindings to inspect, not guaranteed delivery selections.

## Files and stable IDs

New work uses separate variant folders. This is an authoring convention; it adds no JSON loader, include directive or renderer registration:

```text
scripts/<episode>/
  delivery.md
  research.md
  short/
    script.md
    script-notes.md           # claims, change log, self-audit (Preaw and Boat only)
    fact-check.md
    timeline.json             # only after explicit runtime implementation
  long/
    episode-script.md
    ch01-script.md            # optional chapter split
    fact-check.md
    timeline.json             # only after explicit runtime implementation
storyboards/<episode>/
  short/
    visual-brief.md
    index.md
    sc01.md
  long/
    visual-brief.md
    index.md
    ch01-sc01.md
```

Create only selected/assigned variant files. With both selected, there are two script packs and two scene handoff sets; a set may contain several written scene sheets. A chapter split within Long does not create extra deliverables. For new work, namespace deliverable/beat/shot IDs, for example `E01-SHORT-S01-B01` and `E01-LONG-C01-S01-B01`; preserve shared source/claim/asset IDs. Extra explicitly requested Shorts get distinct deliverable IDs and paths recorded in `delivery.md`.

## Delivery record and handoff checks

Keep `delivery.md` compact, linking authoritative packs instead of copying their contents:

| Deliverable ID | Stage / Next owner | Style profile + tier / target / timing status | Script + factual-review revisions | Brief + handoff/index revisions | Runtime binding + audio/subtitles + scene samples | Readiness / approval / open items |
| --- | --- | --- | --- | --- | --- | --- |
| `E01-SHORT` or `E01-LONG` | Last completed stage; who acts next and on what (e.g. `Editor — integrate SHORT-BOARD-R6`) | Target; estimated/read-aloud/audio-tested; measured duration when available | Paths, exact revisions and review coverage | Paths and matching revisions | Timeline/composition/input props and media/cue revisions, or not implemented | Separate writing, factual, planning, runtime, user-approval and release evidence |

**Stage / Next owner:** one line per deliverable that answers "where is it and who acts next" without reading the other columns. Name the last completed stage from the tier's pipeline (e.g. `fact-checked`, `handoff ready-for-dev`, `integrated`), then the next owner (a role, `User` for a pending approval, or `Boss #<issue>` for a named dependency) and the revision they act on. The role that finishes a stage updates this cell in the same change as the handoff; a skipped stage reads `N/A`, and a finished deliverable reads `done — no next owner`. The coordinator reads this cell when the user asks for status and when choosing which role agent to invoke next. It records state only and adds no approval gate or automatic runner.

**Published pages (user, 31 Oct 2026; Claude Artifact again since 19 Nov 2026):** every page the coordinator publishes for a deliverable (storyboard review page, scene samples, any page the user reviews) gets its URL or serve command recorded in `delivery.md` and the episode `handoff.md` in the turn it is published, with what it shows (revision, version) and where its data lives (for the review page, the one [review hub](../.agents/skills/review-page/SKILL.md#hub) since 4 Dec 2026, its `db` under `eps/<deliverable>/reviews/`, mirrored to `reviews.json` beside `review-rows.json`), and the record is updated when the page is republished.

Before each handoff, confirm the deliverable ID, matching source revisions, covered beats and timing status. A passing review/handoff for one deliverable does not pass the other. Update stale readiness labels after a recheck; retain dated prior results as history. Record user approval only with evidence, separately from selection and readiness; this workflow adds no blanket approval gate.

Editor keeps one deterministic executable assembly **per selected deliverable**, using shared renderer/assets. Each has its own clock, boundaries, ending, audio and subtitle cues. Check actual source support before registering/loading it. Run blockout, visual-storytelling, Studio/render/seek and final-duration checks for the selected deliveries under their owning workflows. Shared-library changes additionally check affected consumers, including an unselected existing output when impacted; this does not authorize producing a new unselected version. Label missing evidence and do not claim release readiness from estimated timing. Link user-facing scene samples and their reproduction metadata under [Editor workflow](editor-workflow.md#scene-samples-for-the-user).
