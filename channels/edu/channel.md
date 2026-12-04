# NG Story channel (ID `edu`)

**Status:** channel file ([channels](../README.md)); Default for every deliverable whose `delivery.md` names channel `edu`. The values below were moved here from the shared documents on 11 Nov 2026 without changing them; each keeps its date and evidence. Where this file is silent, the shared documents apply.

## Identity

| Field | Value |
| --- | --- |
| Channel ID | `edu` |
| Channel name | **NG Story** (user, 23 Nov 2026; was ทำไมล่ะ). Channel hashtag `#NGStoryTH`, which replaces `#ทำไมล่ะ` and `#TamMaiLa` in the [publish copy](../../.agents/skills/publishing-copy/SKILL.md). The name is written as on YouTube (read from the channel through the API, 23 Nov 2026; the user first gave it as "NG Story TH"). YouTube handle `@ngstoryth` |
| Channel mark | `NG Story` (user, 23 Nov 2026; was `@TamMaiLa`), top-left on every deliverable (`CHANNEL_MARKS.edu` in `src/videos/types.ts` and the code default `defaultChrome` in `src/scenes/media.ts`; an episode that pins `@TamMaiLa` in its own files keeps it; placement in [production requirements](../../docs/production-requirements.md#thai-subtitles-narration-and-channel-label); user, 3 Nov 2026) |
| Direction | Education (user, 11 Nov 2026: the channel's direction is education from here on) |
| Genre / purpose | Funny Thai story Shorts: one story a friend tells, with a victim, a bit about every 8 s and one to three wow facts as punchlines ([fun bar](script.md#fun-bar), [ER11](script.md#er11), [ER12](script.md#er12); user, 18 Nov 2026). Fun comes before fact count |
| Factual claims | The fact lines only (general knowledge or a named real case): Boat researches, fact-checks and runs the [clarity pass](../../.agents/skills/editorial/SKILL.md#clarity-pass) on them. Story lines are checked only for the [ER11](script.md#er11) limits, not for evidence, and Boat protects the bits ([ER13](script.md#er13)) |
| Episode records | `scripts/edu-series/` (series `delivery.md`, `task.md`, [`concepts/`](../../scripts/edu-series/concepts/index.md) with one file per concept; one folder per episode); deliverable IDs `EDU-EPnn-SHORT`; store folders `projects/edu/EDU/` and `publish/edu/EDU/` ([asset store](../../README.md#asset-store)) |
| Earlier work | Mystery and horror episodes made under the same mark before 11 Nov 2026 (WORLD FOG, KSO and others) keep their own records and are not re-labelled |

## Rules of this channel

- **Script:** [script.md](script.md) (the fun bar and ER01–ER17: one story with a victim, bits, gossiping narrator, escalation, punchline ending, hook, wow facts, bold true lines, pitch check, the hook answered by the end with Shorts up to 90 s).
- **Answer in picture (Film):** the storyboard shows each causal step of the hook's answer, and Film checks the board as a viewer before handoff ([ER17](script.md#er17) item 6; user, 4 Dec 2026).
- **Opening (trial; Film, Editor):** the first shot and the first caption cards follow [ER15](script.md#er15): picture change and the odd word within 1.5 s, the odd thing large and bright in frame 0 (user, 22 Nov 2026; reviewed after three episodes).
- **Categories:** [categories.md](categories.md) (CAT01–CAT10, the category index); topics are free since 23 Nov 2026 and Preaw labels the category after choosing ([free topic](categories.md#free-topic)); before that, and still for a round where the user names a category, the user picks categories before Preaw pitches ([category pick](categories.md#category-pick); user, 17 Nov 2026).
- **Numbers:** [performance.md](performance.md); the coordinator adds a row per posted video ([performance record](../../docs/delivery-workflow.md#performance-record)).
- **Look:** the [project defaults](../../docs/delivery-workflow.md#project-defaults) (painted 3D camera, the four-head cast) with the [retention camera](../../docs/cinematography-principles.md#retention-camera). No `look.md` yet.
- **Captions:** [edit.md](edit.md#caption-style) (EC01–EC05: stroke first, an overlay only when needed and then a caption-sized box as faint as reads (0.6, 0.5 …), 71.4 px text, a short pop-in; user, 23 Nov 2026) on top of the shared [caption look](../../docs/production-requirements.md#caption-look).
- **Edit and cover:** the shared [editor principles](../../docs/editor-principles.md) plus [edit.md](edit.md), and the shared [cover principles](../../.agents/skills/cover-design/references/principles.md). No `cover.md` yet.
- **YouTube publish (W8.3):** after R4 passes and W8.2 publishes, always ask the user for the YouTube publish day (`schedule_calendar`) and append the YouTube hashtag line after the ⭐ title at upload ([scheduled upload](../../docs/delivery-workflow.md#scheduled-upload); user, 28 Nov 2026).

## Voice

**Default (user, 11 Nov 2026; style 22 Nov 2026; paces 23 Nov 2026).** Narrator **Kore**, one continuous read with the style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", then atempo at the pace the user picks for that episode from the audition set **0.95** or **1.00** (user, 23 Nov 2026: "เสียงขอเป็น 0.95 กับ 1.00"). Record syllables/s of the sample at each pace in the delivery record. Was: 0.95 or 0.90 (user, 22 Nov 2026: "เอาเริ่มที่ 0.95 0.90 เลย ... ไม่ต้อง rapidly ขนาดนั้น"); style "... speaking rapidly" at 1.00 (about 5.1 syllables/s on the EP16 opening) or 1.05, 20 Nov 2026; 1.08 or 1.15, 11 Nov 2026. The ≤ 10 s sample is one read sent at both paces, so the choice costs no extra API call; the delivery record names the pace. Under the [fast lane](../../docs/delivery-workflow.md#fast-lane) the user picks the pace by ear at round RV, before the full read. A line or episode whose mood needs another tone records it. It applies from the next voice lock; locked reads keep their take. Gemini TTS through the [gemini-tts skill](../../.agents/skills/gemini-tts/SKILL.md); the [sample before every full read](../../docs/delivery-workflow.md#sample-before-full-read) still applies. Evidence: the user picked sample I, then I2, by ear from nine one-take reads of the EP16 opening and their atempo variants (asset store `projects/edu/EDU/samples/send/I_kore_warm-smiling_5.1sps.wav`, `I2_kore_warm-smiling_x1.08_5.5sps.wav`, `I3_kore_warm-smiling_x1.15_5.9sps.wav`). Earlier default (user, 6 Nov 2026; EP02–EP16): "fast-paced, quick brisk delivery with short pauses between phrases, playful deadpan female narrator, dry and matter-of-fact, speaking quickly without dragging", no atempo, about 6.0 syllables/s; evidence [EP02 voice measure](../../scripts/edu-series/ep02/voice-measure.md), [EP03 voice measure](../../scripts/edu-series/ep03/voice-measure.md).

## Sound

<a id="ut-edu-end-tag"></a>
- **UT15 — Education series ending sound is Film's choice.** **Default** for every EDU-SERIES deliverable (user, 9 Nov 2026: "education project ไม่จำเป็นต้องมีเสียงเครื่องสายตอนจบคลิปแบบ ep2 ก๋ได้ เอาที่ฟีมอยากใช้เลย"; replaces the 7 Nov 2026 Requirement to close on the EP02 strings tag). Film designs the closing sound for the episode's story and mood and names it in the scene sheet's sound plan; Editor places it in the stem from the first Draft. The EP02 tag `sfx/stinger/stinger_pizz-tag-ending_01` (pizzicato and marimba, 2.5 s) stays in the library as one option, not a requirement. Evidence of the old rule: EP02 close (`scripts/edu-series/ep02/sound-mix.py`); EP03–EP06 carried the tag (6–7 Nov 2026).
