---
name: anatomy-check
description: Body check for a character doing an action, on rendered frames before a frame is reported: the action line, the blind read, and the fault list AN01–AN12 (proportions against the cast card, arm and leg chains, joint direction, hand on the object, effort, balance, planted feet, motion between frames). Section 4a adds the forearm turn, the arm at rest and the knee and elbow join (AN13–AN15), a thing held in the mouth (AN16), anything on the face (AN17), seated legs (AN18) and four-legged animals (AQ01–AQ06). Use when posing, animating, reviewing or fixing a character that holds, reaches, lifts, pushes, sits, walks or does any other action (ท่าทาง, จับของ, แขนขา, สัดส่วน, ดูไม่เป็นธรรมชาติ).
---

# Anatomy check

**Requirement (user, 21 Nov 2026)** for whoever poses or moves a figure: Film on thumbnails and look frames, Boss on plates and kit poses, Editor on edits. It runs before the frame goes into a handoff or a reply; the [viewer check](../../../docs/sequence-workflow.md#viewer-check) stays the second pair of eyes ([UT17](../../../docs/user-taste.md#ut-body-action)).

The maker knows what the pose was meant to be, so the maker's eye sees the intent and passes the frame. This check makes the picture speak first: write the **action line**, render, do a **blind read** of the frame, then walk the **fault list**.

## 1. Action line (before posing)

One line per character per action, in the scene sheet or handoff:

`<character> <verb> <object>: weight on <both feet | R foot | L foot | seat | knees>, <RIGHT|LEFT> hand <grip> on <part of the object> at <height m>, other arm <what it does>, looks at <target>`

Example: `Marcus lifts the bucket: weight on both feet with knees bent, RIGHT hand grips the handle at 0.4 m, other arm out for balance, looks at the bucket`.

Act it out from the feet up as a real body: what carries the weight, which part moves first, where the free arm goes. When the line needs a reach, a height or a bend a person cannot do, restage the prop, the figure or the camera until it can ([reach](../hand-drawing/SKILL.md#8-arm-chain-and-body-contact-requirement-user-19-nov-2026): shoulder height + 2 × bone). Then pick the pose or motion from the kit ([CP-P12](references/proportions.md#cp-p-pose-sheet)). A visible hand also gets its hand line ([hand-drawing section 7](../hand-drawing/SKILL.md#7-thumb-check-before-reporting-a-frame-requirement)).

## 2. Frames

Render stills ([render skill](../../../.agents/skills/render/SKILL.md)) of each action's start, **contact frame** (the hand meets the object, or the weight shifts) and end, plus every 2–4 frames through the motion. View them as a `scripts/qa-sheet.sh` sheet, and the contact frame alone at `--width 540`.

## 3. Blind read

Looking only at the sheet, write what the picture shows for each figure:

`<character> reads as <action in plain words>; R arm: shoulder → elbow <direction> → hand <on what>; L arm: ...; R leg: hip → knee <direction> → foot <where>; L leg: ...; weight on <what>`

Trace every chain joint to joint in the picture. A chain you cannot trace is a fault ([hidden limbs](../hand-drawing/SKILL.md#8-arm-chain-and-body-contact-requirement-user-19-nov-2026) keep their visible part continuous). Then compare the blind read with the action line: every difference is a fault.

## 4. Fault list AN01–AN12

Answer every item for every posed figure on every frame of the sheet.

| ID | Passes when |
| --- | --- |
| **Proportion** | |
| AN01 Cast card | Head count and limb lengths equal the character's kit card and its other shots ([CP-A](references/proportions.md#cp-a-age-canon), [CP-L](references/proportions.md#cp-l-landmarks)). With an arm hanging, the wrist is at crotch height and the elbow at the waist. |
| AN02 Pairs | Left and right arm are the same length, and so are the legs. A limb drawn shorter carries a foreshortening cue (it overlaps itself, the near end is larger; hand at most 1.3 × and smaller than the face, [CP-P09](references/proportions.md#cp-p-pose-sheet)). |
| **Chains** | |
| AN03 Attached | Segments meet at every joint: upper arm in the shoulder, wrist in the sleeve, thigh in the pelvis, ankle in the shoe. |
| AN04 Bone length | Every segment keeps its length on every frame of the motion: arms within 1.05 × bone (the cast's own `armBones(def)`, kit `cast.ts`; never `BONE`), measured ([hand-drawing section 8](../hand-drawing/SKILL.md#8-arm-chain-and-body-contact-requirement-user-19-nov-2026)); thigh and shin constant, so bending the knees lowers the hips. |
| AN05 Joint direction | The elbow folds the forearm toward the front of the body, the knee folds the shin toward the back, and both stop at straight. In a front view a bent elbow goes back behind the torso ([CP-P02](references/proportions.md#cp-p-arm-depth)) and a bent knee comes toward the lens, shortening the thigh. |
| AN06 Sides | Each right limb is on the screen side its view gives ([hand-drawing section 1](../hand-drawing/SKILL.md#1-which-arm-is-where)), through a turn too, and the far limb is the overlapped one. |
| **Contact** | |
| AN07 Hand on the object | The palm overlaps the object at the part the action line names, with the thumb opposite the fingers on a grip. The object is the right size against the hand ([scale](../../../docs/scale-and-perspective-principles.md)) and travels with the hand on every frame. |
| AN08 Effort | The whole body does the action: a heavy load sits close with bent elbows or two hands and the torso leans away from it; a push leans in with one foot back; a pull leans back; a pick-up bends knees and hips; a high reach lifts the shoulder and stretches the torso. |
| **Balance and ground** | |
| AN09 Weight | The pelvis is above the supporting foot, between the feet or on the seat. A lean past the feet has a hand, a wall or the next step catching it. |
| AN10 Feet | Soles sit on the ground plane with a contact shadow. A planted foot stays on its spot while the body moves; steps alternate, with the opposite arm swinging. |
| **Head and motion** | |
| AN11 Head | The head sits on the neck above the shoulders, turns at most to the shoulder line, and the eyes are on the action line's target. |
| AN12 Between frames | Each limb travels in an arc around the torso, the head and the prop, and neighbouring frames differ by a small step in position and none in length. |

## 4a. Arm turn, arm at rest and animals (Requirement; user, 23 Nov 2026)

Added after the user kept asking for arm checks by hand (forearm twisted on a pestle grip, arms "placed oddly", a cat's front leg). Answer AN13–AN15 for every person, AN16 for every person holding something in the mouth, AN17 for every person with something on the face, AN18 for every seated person, and AQ01–AQ06 for every four-legged animal, on the same sheet as section 4. Angles are working limits for a drawn figure, not measurements.

| ID | Passes when |
| --- | --- |
| **Arms (people)** | |
| AN13 Forearm turn | Trace the thumb edge from the thumb to the elbow: it stays on one edge of the forearm and never crosses it. Against the elbow crease the palm turns at most half a turn (palm up to palm down); anything more is made by moving the elbow, so palm up or toward the face has the elbow down near the ribs, and palm down or pushing away has the elbow out or behind the wrist. The wrist bends at most about 70° forward or back and about 30° sideways; a sharper hand angle is fixed by moving the elbow. On a handle, stick or pestle the tool crosses the palm, the forearm lines up behind the knuckles along the push or strike, and the arm comes round from its own shoulder: the hand reaches across the chest no further than the opposite shoulder. |
| AN14 Arm at rest | An arm with no action hangs from the shoulder along the side of the torso with the elbow slightly bent: wrist at crotch height, fingertips at mid-thigh ([CP-L](references/proportions.md#cp-l-landmarks)), hand beside or just in front of the hip, showing the face [hand-drawing section 3](../hand-drawing/SKILL.md#3-which-face-shows) gives for the view. The gap between arm and torso is at most one arm width unless the pose says otherwise (hand on hip, in a pocket). A seated or leaning figure's idle hand rests on something: the thigh, the table, the armrest. In a three-quarter view the far arm is partly overlapped by the torso and the two arms do not mirror each other. |
| AN15 Knee and elbow join | On every bent knee and elbow, the outside of the bend is one round curve: no corner, notch, gap or line across the joint where the two segments meet, in every view and on every frame of a motion. Judge it on a 2x crop of the joint, not the 270 px sheet. The kit draws both round (elbow caps; knee disc and arc since 26 Nov 2026), so a fault there is a kit bug for Boss in `src/painted/kit/cast.ts` (or `back.ts` for the back view); an episode-built limb follows the same rule (user, 26 Nov 2026). |
| **Mouth and face (people)** | |
| AN16 Held in the teeth | A thing held in the mouth (pen cap, pencil, straw, ticket) is bitten by the rig's own teeth: the scene sets `FaceState.bite` on a `clench` mouth ([kit README](../../../src/painted/kit/README.md), `head.ts`), so the rig paints its teeth, then the thing, then closes the same teeth over its inner end. No second set of teeth or lips is painted over the head. On every frame the thing leaves the mouth on one side, travels with the head through turn, nod and squash, and is sized against the mouth and the hand that last held it (AN07); judge it on a 2x crop of the mouth. Added after EDU-EP48 fix round R3 (user, 28 Nov 2026), where pasted teeth and a cap drawn too large had to be redone. A fault in the bite itself is a kit bug for Boss in `head.ts`. |
| AN17 On the face (Default; user, 30 Nov 2026) | Anything on the face (tears, sweat drops, a blush, glasses, a mask, a plaster, food on the lips) is placed from the rig's own face landmarks on every frame (eye, brow, mouth, nose), not at a fixed screen position: it travels with the head through turn, nod, tilt and squash, a tear leaves the lower lid and runs down the cheek on the side that is turned toward the lens, and nothing slides off the feature it belongs to when the character bows or looks down. Judge it on a 2x crop of the face at the start, middle and end of the head's biggest move. Added after EDU-EP53 R4-01 (user, 29 Nov 2026: the tears had to track the eyes when Mint bowed). |
| **Legs (people)** | |
| AN18 Seated legs (Default; user, 30 Nov 2026) | A seated person in a painted shot uses the kit's 3D seated legs (`seatedLegs3D` in `src/painted/kit/interact-3d.ts`, as EDU-EP51's `lap3d.ts` does) by default, and Film picks a front or three-quarter-front lens for the close and medium seated shots. A side view of a seated figure, where the thighs read as one flat bar toward the lens, needs its reason in the scene sheet; a waist-up crop or a prop over the lap (a blanket) is not a fix for a leg that reads wrong. Each leg is one solid opaque silhouette in the trouser colour: no translucent wash, no outline showing through the fill, the far thigh overlapped by the near one. Bone lengths come from the cast card (AN01), knees sit at or just below hip height on a sofa, feet planted on the floor under or a little in front of the knees, never perched or dangling unless the seat is high. Added after EDU-EP51 rounds R5–R9 (translucent thighs, a side-view thigh bar, a rejected blanket, then 3D legs in every sofa shot) and EDU-EP52 (user: "ใช้มุมหน้าแทน"). |
| **Four-legged animals (dog, cat)** | |
| AQ01 Front leg | The shoulder blade lies flat on the side of the chest. The elbow sits at the chest's underline, close to the body, and points backward. The joint halfway down the leg is the wrist: it folds the paw backward only and is straight when the leg carries weight. The animal stands on its toes, pads down. |
| AQ02 Hind leg | The knee is high at the flank and points forward. The hock (the heel) is the raised joint below it and points backward. Below the hock the foot runs straight to the toes. The hind leg's zigzag is the reverse of the front leg's. |
| AQ03 Lengths and pairs | Every segment keeps its length through the motion (as AN04). The two front legs are equal, and so are the two hind legs. A reach comes from the shoulder swinging forward and the elbow opening, never from a longer leg. |
| AQ04 Paw action | An animal has no grip. A cat pushes, bats or pins with one front paw: the weight is on the other three legs, or on the haunches when it sits; the shoulder goes forward, the elbow opens, the pads meet the object on the contact frame and the body leans toward it. A cat reaches sideways about one body width. A dog paws downward and forward, hardly sideways, and holds a thing in its mouth or pinned under both front paws. |
| AQ05 Weight and ground | Standing: the paws are under the shoulders and hips, and lifting one paw shifts the body over the other three. Sitting: the hind legs are folded with the hocks on the ground and the front legs straight under the shoulders. Each grounded paw has a contact shadow. |
| AQ06 Reference | An action that is not a kit `animalMotion` is posed from a photo or video of the real animal doing it, found before posing and filed in the asset store ([material rule](../../../AGENTS.md#shared-agent-conventions)); the record line cites it. |

For an animal the action line and the blind read name the four legs: `front R: shoulder → elbow (back) → wrist → paw <on what>; front L: ...; hind R: hip → knee (forward) → hock (back) → paw <where>; hind L: ...; weight on <which legs or haunches>`.

## 5. Fix and record

1. Send each fault to its owner: a kit pose or rig fault to the kit module (Boss), a staging fault to the shot. Restage before stretching a limb.
2. Re-render and repeat sections 3 and 4 on the new sheet.
3. Record one line per figure in the QA notes: `anatomy check: <shot> <character>: reads as <blind read>; AN01–AN12 ok; sheet <path>`. From 23 Nov 2026 the line also carries `AN13–AN14 ok` for a person (from 26 Nov 2026 `AN13–AN15 ok`, plus `AN16 ok` from 28 Nov 2026 when the figure holds something in the mouth) and `AQ01–AQ06 ok` for an animal (section 4a). An item left open is written `AN<nn> open: <what and why>` and travels in the handoff as a limitation.

Done when every figure posed or moved in every changed shot has that line, citing a sheet viewed after the last change, and the handoff returns the sheet paths.
