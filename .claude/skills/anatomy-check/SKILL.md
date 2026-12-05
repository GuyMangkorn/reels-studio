---
name: anatomy-check
description: "Body and pose check on rendered frames before handoff (Film, Boss, Editor): action line, blind read, silhouette/line of action, fault list AN01–AN15, and mouth/face/seated/animal checks. Use ONLY when coding/adjusting a character or animal pose/motion or checking rendered frames of a posed figure (ท่าทาง, จับของ, แขนขา, สัดส่วน, ดูไม่เป็นธรรมชาติ). Do NOT use for text-only passes (ideation, brief, untimed storyboard, re-timing, review-rows without frames), figureless/prop/background/camera/lighting/audio edits, or when the coordinator is delegating to Film/Boss/Editor."
---

# Anatomy check

**Requirement** for Film (thumbnails, look frames), Boss (plates, kit poses) and Editor (edits) before a frame enters a handoff or reply ([UT17](../../../docs/user-taste.md#ut-body-action)). The maker sees intent, not the picture; this check makes the rendered frame speak first.

## 1. Action line (before posing)

Write one line per character per action in the scene sheet or handoff:

`<character> <verb> <object>: weight on <both feet | R foot | L foot | seat | knees>, <RIGHT|LEFT> hand <grip> on <part> at <height m>, other arm <role>, looks at <target>`

Check reach before posing (`shoulder height + 2 × bone`). If the pose exceeds human reach or joint limits, restage the prop, figure or camera—never stretch a limb. Pick the kit pose/motion ([CP-P12](references/proportions.md#cp-p-pose-sheet)) and add a hand line for any visible hand ([hand-drawing §7](../hand-drawing/SKILL.md#7-thumb-check-before-reporting-a-frame-requirement)).

## 2. Render and blind read

Render stills ([render skill](../../../.agents/skills/render/SKILL.md)) of start, **contact frame** (hand meets object or weight shifts), end, and every 2–4 frames through motion. View as a `scripts/qa-sheet.sh` sheet, plus the contact frame at `--width 540` and a 2× crop on any bent elbow/knee.

Looking only at the sheet, write the **blind read**:

`<character> reads as <action>; silhouette <clear/unclear>; R arm: shoulder → elbow <dir> → hand <on what>; L arm: ...; R leg: hip → knee <dir> → foot <where>; L leg: ...; weight on <what>`

Trace every limb chain joint to joint; an untraceable chain or any mismatch with the action line is a fault.

<a id="4-fault-list-an01an12"></a>
## 3. Fault list AN01–AN15

**Code-enforced first** (verify in code/logs, not by eye):
- **AN04 Bone length:** every arm stays within `1.05 × armBones(def)` (`fitArms` in `src/painted/kit/fit-arms.ts`, never `BONE`) on every frame; thigh and shin stay constant so bending knees lowers the hips.
- **AN06 Sides & thumb:** screen side matches [hand-drawing §1](../hand-drawing/SKILL.md#1-which-arm-is-where), far limb overlaps behind, and thumbs match `mittenThumbSide` / `handFacing` ([hand-drawing §2, §7](../hand-drawing/SKILL.md#7-thumb-check-before-reporting-a-frame-requirement)).

**Eye-checked on the rendered sheet:**

| ID | Passes when |
| --- | --- |
| **AN01 Cast card** | Head count and limb lengths match the cast card ([CP-A](references/proportions.md#cp-a-age-canon), [CP-L](references/proportions.md#cp-l-landmarks)). Hanging wrist sits at crotch, elbow at waist. |
| **AN02 Pairs** | Left and right limbs match length; foreshortened limbs show overlap and larger near end (hand ≤ 1.3× and smaller than face, [CP-P09](references/proportions.md#cp-p-pose-sheet)). |
| **AN03 Attached** | Every segment meets cleanly at shoulder, elbow, wrist/sleeve, hip and ankle. Hidden limbs stay continuous behind occluders with a visual cue (contact shadow, cloth, ripples). |
| **AN05 Joint direction** | Elbows fold forward, knees fold back, both stop at straight. Front view: bent elbows go back behind the torso ([CP-P02](references/proportions.md#cp-p-arm-depth)), bent knees come forward shortening the thigh. |
| **AN07 Hand contact** | Palm overlaps the named part of the object with thumb opposite fingers on a grip; object matches hand scale ([scale](../../../docs/scale-and-perspective-principles.md)) and moves with the hand every frame. |
| **AN08 Effort & line of action** | Pose reads from its silhouette with a clear curve (not stiff/symmetrical unless deliberate). Heavy loads pull close with bent elbows; pushes lean in; pulls lean back; pick-ups bend knees and hips; high reaches lift the shoulder. |
| **AN09 Weight** | Pelvis sits over the supporting foot, between feet, or on the seat. Any lean past the feet is caught by a hand, wall or next step. |
| **AN10 Feet** | Soles sit on the ground plane with contact shadows; planted feet stay fixed while the body moves; steps alternate with opposite arm swing. |
| **AN11 Head** | Head sits on the neck above shoulders, turns at most to the shoulder line, and eyes look at the action target. |
| **AN12 Motion arcs** | Limbs travel in arcs around torso/head/props with smooth frame-to-frame steps and constant length. |
| **AN13 Forearm & wrist limits** | Forearm turns at most ~180° (80–90° supination/pronation; radius crosses ulna when palm turns down, never twisting past 180°). Wrist bends ≤ 70–80° forward/back and ≤ 20–35° sideways; sharper angles move the elbow. Palm-up/toward-face keeps elbow near ribs; palm-down/push keeps elbow out or behind wrist. Tool grips cross the palm with forearm behind knuckles; reach across chest stops at the opposite shoulder. |
| **AN14 Arm at rest** | Idle arm hangs with slight elbow bend, wrist at crotch, fingertips mid-thigh, gap ≤ 1 arm width, showing the view's face ([hand-drawing §3](../hand-drawing/SKILL.md#3-which-face-shows)). Seated/leaning idle hands rest on thigh, table or armrest. Three-quarter far arm partly overlaps behind torso and does not mirror the near arm. |
| **AN15 Round joins** | Every bent elbow and knee forms one round outer curve with no corner, notch, gap or seam line, verified on a 2× crop. Kit bugs go to Boss (`cast.ts` / `back.ts`). |

**Conditional checks** — read [references/conditional-checks.md](references/conditional-checks.md) when the figure holds something in the mouth (**AN16**), has something on the face (**AN17**), sits (**AN18**), or is a four-legged animal (**AQ01–AQ06**).

## 4. Fix and record

1. Route each fault to its owner: kit rig/pose bug to Boss, staging/camera issue to the shot. Re-render and re-check after fixing.
2. Record one QA line per posed figure citing the final viewed sheet:
   `anatomy check: <shot> <character>: reads as <blind read>; AN01–AN15 ok; sheet <path>` (append `AN16–AN18 ok` / `AQ01–AQ06 ok` when applicable, or `AN<nn> open: <reason>`).
