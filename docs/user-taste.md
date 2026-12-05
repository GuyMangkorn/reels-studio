# User taste

**Status:** Requirement to read before painting a look frame, thumbnail or plate, and before a [viewer check](sequence-workflow.md#viewer-check) (user, 3 Nov 2026). For analytics or research presentations, read [UT16](#ut-data-presentation) (user, 15 Nov 2026). The entries are Reference: the user's review notes and explicit preferences, each with its evidence. A brief or scene sheet may override an entry for one shot with a recorded reason.

Why this file exists: in WDG-EP01-SHORT one look frame went through seven painted rounds, and KSO-EP01-SHORT took three Draft fix rounds on arms and mouths. Most of those notes had been given before on another episode. An agent checks its picture against this list before the user sees it.

**Changing this file (Requirement; user, 18 Nov 2026).** Any role adds, sharpens or corrects entries here directly, at any time, during production work too, without a DP proposal or waiting for the user's approval (exception to [DP01](contributing.md#tools-and-document-improvements)); the commit or handoff names what changed. **Adding an entry.** When the user gives the same kind of note on a second episode, add it here with both episodes as evidence. One-episode notes stay in that episode's records.

## Reading

<a id="ut-read"></a>
- **UT01 — The place reads at a glance.** A viewer knows where we are and whether we are inside or outside within the first second, without the narration. Evidence: WDG LF-TENT r2–r4 ("cannot tell it is a tent, or inside/outside", "make it read as inside", 2 Nov 2026).
- **UT02 — The hero object reads.** The object a shot is about is large, lit and detailed enough to be named. Evidence: WDG S01-B02-SH02 ("more detail on the tin; it is the hero of the scene"); KSO S01-B01-SH01 extreme close-up the user could not read (1 Nov 2026).

<a id="ut-set-detail"></a>
- **UT12 — Sets are lived-in and detailed.** Every set has three depth layers (foreground, midground, background) and painted surface texture with brush marks: wall stains, tile grout, wood grain, floor wear. A room set carries 5–8 named props that tell who lives there and what happened, each with a contact shadow, not flat scattered shapes. No flat-fill walls or floors; empty space only where the brief names it as story. The [viewer check](sequence-workflow.md#viewer-check) checks this on every set. Evidence: ZCONDO2 kit frames r1–r2 ("detail น้อยมาก", user asked for this rule directly, 3 Nov 2026).

<a id="ut-set-under-subject"></a>
- **UT12a — Set detail stays under the subject.** UT12's lived-in detail is painted at the value of the surface it sits on: never brighter than the subject's lit side, never more saturated than the subject's face (region p95 chroma at or below the face's), and never with denser edges than the subject's hands or hero object. Within one head-width of the face or hands, and inside the caption band, set props are pulled toward their surface colour, moved or cut; no prop overlaps the subject's key gesture. Colour accents (the one red, the one saturated cloth) belong to the subject or to a story prop the brief names. The foreground layer is darker and lower in contrast than the midground and has no light edge strokes. Film judges each set against this rule. Evidence: EDU-EP15 LF01 detail study, Film pass and user review (`scripts/edu-series/build-notes.md`, store `projects/edu/EDU/detail-study/`; user, 12 Nov 2026).

## Frame and light

<a id="ut-frame"></a>
- **UT03 — Not too much black.** Dark scenes keep the subject and set readable; a large empty black area is a fault, not mood. The picture fills the 9:16 frame and does not sit high with black below. Evidence: WDG LF-TENT r4 ("the picture sits too high, the black part is too much"), r6 ("black only 45%").
- **UT04 — Light behaves as the brief says.** A light source named in the brief lights its surroundings and leaks where it should, with a clean colour, not a muddy pool. Evidence: WDG S01-B02-SH01 ("lantern light must leak through, per the brief"), LF-TENT r6 ("the light beside the tent must be fixed").
- **UT05 — Era and place look right.** A scene set in another era or culture shows it in the picture, not only in the narration. Evidence: WDG S03-B01-SH01 ("change the look so it reads as the atmosphere of that era").
- <a id="ut-palette-60-30-10"></a>**UT18 — High-contrast 60-30-10 painted palettes (Deep Rich + Luminous / Warm Cream Editorial / Teal & Golden Split).** Film sets each new painted episode's lighting and color key on the 100% p5 engine using the 60-30-10 figure-ground hierarchy **per scene** (60% restful ground/background, 30% set and cast separated cleanly in value, 10% accent on the hero subject, focal prop or rim highlight — never uniform muted grey washes and never over-saturated neon everywhere). **Do not lock one static palette or ratio across the whole video:** treat the episode as a color script that shifts palette/temperature across beats, and **break 60-30-10 intentionally on peak beats, twists, shocks or gag punchlines** to hijack viewer attention (e.g. **ratio flip**: flood 60% of the frame with the 10% accent for a reveal/flashback; **99-1 shock**: drop the 30% midground to near-monochrome with one sharp 1% focal pop; or **brief chaos**: equal high-energy colours on a frantic beat/transition), then return to 60-30-10 so the eye can rest (user, 6 Dec 2026). Default to three user-approved palettes (mix or shift temperature across beats as a pattern interrupt):
  1. **Deep Rich + Luminous** (e.g. deep navy/indigo `#131A2E` 60%, teal/slate `#2EC4B6` 30%, luminous gold/amber `#FF9F1C` 10%) — strong dark-mode scroll-stop for science, mystery, night and explainer Shorts.
  2. **Warm Cream Editorial** (e.g. warm cream/parchment `#F4EFE6` 60%, deep navy/pine-teal `#1E5B6B` 30%, red-orange/vermilion accent `#E65142` 10%) — clean, high-readability light-mode editorial look for daytime storytelling, diagrams/cutaways, paper/historical beats, or bright comedic/reveal pattern interrupts.
  3. **Teal & Golden Split** (e.g. cool teal/blue shadow `#1E4D6B` 60%, warm sandstone/amber `#E09F5A` 30%, sunlit gold `#FFD166` 10%) — warm-cool storytelling contrast for dramatic, outdoor, historical or climax beats.
  Pair the palette with directional painted cast shadows, a cool `multiply` shadow wash where needed, `screen` `Spot`/`Shafts` overlays (`kit/glow.tsx`) and subtle `canvasStyle` saturation/contrast lift (`shot.ts`) instead of a heavy dark muddy vignette. Applies from the next episode onward, including episodes that already have a concept/script but have not started Film's visual brief yet (`EDU-EP07`, `EDU-EP23`, `scripts/nature-series/concepts/*`). Evidence: 5 Dec 2026 p5 palette comparison ("ผมชอบ 1 3 นะ ... เอาอันนี้เข้าไปใช้ตั้งแต่ ep หน้า รวมถึง ep ที่มี concept แล้วแต่ยังไม่เริ่มทำด้วย"), updated 5 Dec 2026 ("เราเพิ่ม Warm Cream Editorial ลงไปใน 60/30/10 ของเราด้วยนะเผื่อใช้เล่าได้กับบางส่วนได้ดี").

<a id="ut-close-camera"></a>
- **UT13 — Stay close on a lone character.** A shot that shows one character keeps the camera close, about 0–3 m from them (medium shot to close-up), so the face and hands read. A wide shot is for a city, a whole place, a crowd or a deliberate pull-out the brief names. Evidence: ZCONDO2 kit frames r1–r2, the user saying our camera sits too far back (3 Nov 2026).

## Bodies and faces

<a id="ut-body"></a>
- **UT06 — Arms are anatomically right in depth.** Arms that point toward or away from the camera keep believable foreshortening; elbows sit at the waist, upper arms angle out from the torso, hands grip what they hold. Use the [pose sheet](../.claude/skills/anatomy-check/references/proportions.md#cp-p-pose-sheet) and [depth arms](../.claude/skills/anatomy-check/references/proportions.md#cp-p-arm-depth). Evidence: HANAKO B03-SH01 sample ("wrong anatomy, perspective of the depth arm", 31 Oct 2026); KSO Draft rounds 3–5 (elbows, arms at the sides, glass grip, fist, 1 Nov 2026).
- **UT07 — Faces return to rest cleanly.** An expression change ends on the kit's plain face with no leftover lines. Evidence: KSO S03-B01-SH01 (grin closing, line under the nose, Draft rounds 4–5).
- **UT08 — Female bodies carry clear cues** (waist, hips, bust). Evidence: char_base lineup (29 Oct 2026).

<a id="ut-body-action"></a>
- **UT17 — A body doing an action looks like a person doing it.** Proportions match the cast card; left and right limbs are the same length and stay attached at every joint; elbows and knees bend the human way; the hand is on the object it holds and the object moves with it; the whole body shows the effort (bent knees for a pick-up, a lean into a push); the weight sits over planted feet. The maker runs the [anatomy-check skill](../.claude/skills/anatomy-check/SKILL.md) (fault list AN01–AN12) before the frame is reported. Evidence: KSO Draft rounds 3–5 (arms); EDU-EP26 draft fix round B (detached hand, arm length, floating shirt, gliding step, 19 Nov 2026); the user asking for this check after ordering the same fixes on each episode (21 Nov 2026).

<a id="ut-simple-hands"></a>
- **UT14 — Hands show five fingers up close (use boldly when it sells the beat).** POV shots, hand close-ups and close shots (camera 1–1.5 m from the character) use the five-finger 3D hand ([hand-drawing skill](../.claude/skills/hand-drawing/SKILL.md#4-scale-mitten-or-five-fingers)). User, 21 Nov 2026: this was the exception to the mitten rule (POV always, other shots by Film's choice, 18 Nov 2026) and is now the rule. **Do not pull cameras back past 1.5 m or crop hands out just to avoid `Hands3D` cost:** when a hand close-up, POV or 1–1.5 m close shot will present the beat and hook viewers better, Film should choose it boldly (user, 6 Dec 2026: "อยากให้ฟีมกล้ามากขึ้น ถ้าคิดว่าภาพมันจะนำเสนอ และดึงดูดคนดูได้ดีกว่า", after EDU-EP63 `VD63-01` and EDU-EP67 `VD67-09` kept cameras ≥ 1.55–1.6 m to avoid 3D hand cost). A full figure, or any camera farther than 1.5 m, keeps the simple mitten with no drawn fingers, because fingers are too small to read there: an open hand is a rounded quad or diamond mitten with the thumb as a separate lobe and two or three short strokes marking the fingers; a closed fist is a round shape with the thumb across and the same short strokes. Evidence: char_base mitten hands (29 Oct 2026); ZCONDO2 kit frames r4 ("มือไม่ต้องเป็นนิ้ว ๆ ... มีเส้นขีด ๆ แบ่งนิ้วพอแล้ว", 3 Nov 2026).

## Horror and monsters

<a id="ut-horror"></a>
- **UT09 — Dread over jump scares.** Imply the ghost (a look, a sound, a shadow); avoid a heavy jump scare. Evidence: HANAKO ("not too much jumpscare", Hanako never shown as a body, 31 Oct 2026); KSO ("implication only", 1 Nov 2026).
- **UT10 — A monster design starts from the user's reference.** Ask for or find a reference before designing a creature the user names; do not invent its look. Evidence: WDG untildawn wendigo (reference supplied after SB-R2, 2 Nov 2026).

## Captions

- **UT12 — The caption shade is as light as it can be.** The dark overlay behind captions uses the lowest opacity at which the text still reads on the brightest background of that video; a heavier overlay than needed dulls the picture. Evidence: EG-EP02-SHORT (user preferred 0.3 over 0.62 on the first comparison, 4 Nov 2026; 0.3 failed on the cream paper at f1075-1160, so 0.4 was kept). Rule: [production-requirements](production-requirements.md#caption-backdrop).
- <a id="ut-subtitle-pop"></a>**UT19 — Highlight and pop key subtitle words (1–2 words per line).** Editor uses the Remotion subtitle highlight & pop system ([Subtitles.tsx](../src/scenes/Subtitles.tsx)) on every new Short/Reel and waiting episode (`EDU-EP07`, `EDU-EP23`, `scripts/nature-series/concepts/*`): keep normal lines readable, and highlight only the 1–2 key words (numbers, danger, hooks, twists — never every word) using Level 1 markup (`*accent*` gold `#FFD166`, `**danger**` coral `#FF5A5F`) or Level 2 word-synced `words` timestamps (`SubtitleCue.words`, `karaoke: false` Hormozi Pop or `karaoke: true` Ali Abdaal Clean). Brief peak-frame overlap (~0.1 s at `zIndex: 2`) on the popped word is expected and approved. Evidence: 5 Dec 2026 subtitle motion preview (user: "งั้นโอเคทับได้ ลอง apply ให้กับ episode ถัด ๆ ไป และ episode ที่รอทำได้เลย").

## Medium

- **UT11 — Painted, not flat SVG,** for pictures the user sees. Evidence: BLOOP ("paint, not SVG", 30 Oct 2026); [project defaults](delivery-workflow.md#project-defaults).

## Sound

<a id="ut-edu-end-tag"></a>
- **UT15 — Education series ending sound** moved (11 Nov 2026) to the edu channel: [channels/edu/channel.md](../channels/edu/channel.md#ut-edu-end-tag).

## Data and research presentation

<a id="ut-data-presentation"></a>
- **UT16 — Use the approved analytics dashboard as a flexible presentation reference.** For data-rich answers, use readable charts, comparisons and useful interactions when they help the user inspect the evidence and decide. The [2026-11-15 channel analytics](../channels/edu/analytics/2026-11-15.md) and its inline HTML dashboard are an approved example, not a fixed layout, chart set or minimum amount of detail. The approved HTML is preserved in the asset store at `projects/edu/EDU/research/2026-11-15-analytics/dashboard.html`. Adapt the visual form and depth to the question and available evidence; richer or smaller presentations are both welcome. Evidence: user, 15 Nov 2026, explicitly asked to retain this example for later presentations: "ไม่ fixed ว่าเป็นแบบนี้เลยนะ ... น้อยกว่าก็ได้ขึ้นอยู่กับข้อมูล". Scope: coordinator-facing analytics/research presentation across channels; this does not change either channel's video look.
