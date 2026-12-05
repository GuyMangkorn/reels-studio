---
name: hand-drawing
description: "Hands and arm-to-hand rigging without flipped thumbs or swapped arms (Film, Boss, Editor): character vs screen side, universal thumb rule, palm/back face table, 3D five-finger vs mitten scale, gesture/POV/close-shot kits, and arm-to-wrist rigging. Use ONLY when drawing, posing, rigging, or fixing a visible hand, gesture, grip, POV hand, or wrist/arm attachment (มือ, นิ้วโป้ง, แบมือ, หลังมือ, แขนหลุด). Do NOT use for wide shots without hand detail, unchanged kit poses with relaxed hanging arms, text-only passes, or when the coordinator is delegating."
---

# Hand drawing

Prevent mirror errors (swapped left/right hands, flipped thumbs, wrong palm/back face) and detached wrists by deriving orientation from the rules below and letting code verify it.

## 1. Which arm is where

Name arms by the character's side (`rArm`, `lArm`), never screen side.

| Character view | Character's RIGHT arm | Character's LEFT arm |
| --- | --- | --- |
| Front / 3/4 front | screen LEFT | screen RIGHT |
| Back (`view: 'back'`) | screen RIGHT | screen LEFT |
| Profile facing right | near arm (over body) | far arm (behind body) |
| Profile facing left | far arm (behind body) | near arm (over body) |

## 2. The thumb rule (every angle)

Follow the vector **wrist → fingers** on screen:
- **Clockwise side:** palm of RIGHT hand, or back of LEFT hand (`mittenThumbSide` returns `+1`).
- **Counter-clockwise side:** back of RIGHT hand, or palm of LEFT hand (`-1`).

| Fingers pointing UP | Palm shows | Back shows |
| --- | --- | --- |
| RIGHT hand | thumb screen RIGHT | thumb screen LEFT |
| LEFT hand | thumb screen LEFT | thumb screen RIGHT |

In code, always compute mitten thumb side with `mittenThumbSide(side, shows)` from [hand-gestures.ts](../../../src/painted/kit/hand-gestures.ts) (passed to `Arm.open` / `Arm.fist` in [cast.ts](../../../src/painted/kit/cast.ts))—never hardcode `1` or `-1`.

## 3. Which face shows

| Pose | Front view | Back view |
| --- | --- | --- |
| Arms hanging relaxed | back (thumb toward midline) | palm / pinky edge (thumb mostly hidden) |
| Wave, stop, high-five (palm forward) | palm (thumb toward midline) | back (thumb toward midline) |
| Reading palm / holding phone to read | back | palm |
| Offering / catching rain (palm up) | palm from above | back from below or hidden |
| Fist punching / knocking toward camera | back (knuckles) | palm side (punching away) |
| Hand on chest or over mouth | back | hidden |

For mirrored figures, evaluate palm/back on the final painted image before applying §2.

## 4. Scale: mitten or five fingers

<a id="hd-three-render"></a>**Requirement:** every five-finger hand renders via Three.js `Hands3D` ([hand3d.tsx](../../../src/painted/kit/hand3d.tsx)) with mesh props ([hand-props3d.ts](../../../src/painted/kit/hand-props3d.ts)) and shared pose skeletons (`macroHand`, `gestureHand`, `specHand`, `macroSkeleton`). Legacy p5 hand painters (`src/painted/legacy/hands-paint.ts`) are forbidden in new shots (`tests/legacy-hands.test.ts`).

- **Full figure (> 1.5 m from camera):** simple mitten ([UT14](../../../docs/user-taste.md#ut-simple-hands)), thumb set by `mittenThumbSide`.
- **Close shot (1–1.5 m, thigh-up):** five-finger `Hands3D` (`midHands3D`, §6).
- **First person (POV):** always five-finger `Hands3D` (§6).
- **Close-up (hand/fingers are the subject):** five-finger `Hands3D` from the gesture kit (§5).

## 5. Gesture, POV and close-shot kits

Read [references/five-finger-hands.md](references/five-finger-hands.md) whenever §4 selects a five-finger hand:
- **§5 Gesture kit:** `HAND_GESTURES`, `gestureHand`, `base` ranges, `macroHandTarget`.
- **§6 POV & close-shot kits:** `POV_ACTIONS`, `MID_ACTIONS`, `specHand`.

<a id="7-thumb-check-before-reporting-a-frame-requirement"></a>
## 6. Thumb check (Requirement)

Before any frame with a visible hand enters a handoff or reply:
1. Write the hand line: `<character> RIGHT|LEFT hand, <gesture|mitten>, shows palm|back|edge, fingers <screen dir>`.
2. Verify in code: `handFacing(cam, hand)` (`{shows, thumbOnScreen}`) for 3D hands, or `mittenThumbSide(side, shows)` for mittens must match the line.
3. Verify by eye on `scripts/qa-sheet.sh --width 540`: name each thumb's screen side and confirm the character's right arm matches §1 (including after turns).
4. Record `thumb check: <hand>: <side> ok` in QA notes.

<a id="8-arm-chain-and-body-contact-requirement-user-19-nov-2026"></a>
## 7. Arm-to-hand rigging rules (Requirement)

Full-body chain, bone length (`≤ 1.05 × armBones(def)` via `fitArms`), reach (`shoulder + 2 × bone`) and motion arc checks live in [anatomy-check](../anatomy-check/SKILL.md#4-fault-list-an01an12). Apply these rig-specific rules when connecting an arm to a hand or prop:

1. **Exact wrist target (`Arm.exact`):** set `Arm.exact` ([cast.ts](../../../src/painted/kit/cast.ts), [back.ts](../../../src/painted/kit/back.ts)) whenever a painted arm must meet a `Hands3D` wrist, prop or world point—otherwise 3/4 and back views pull or mirror the endpoint off the wrist.
2. **One continuous chain:** solve shoulder → elbow → wrist → hand as one chain per frame; never splice a separately solved hand or switch targets in one frame.
3. **Solve from the shoulder (face-directed gestures):** place the elbow first (e.g. down and ~30° out for a point), then the wrist below the target (~0.13 m under chin), then reach with finger/palm—never solve backward from the fingertip. On 3/4 bodies, paint a far arm crossing the chest over the torso with `Arm.over`.
4. **Seated side view (object on lap):** upper arm hangs slightly back to an elbow at the waist; forearm runs forward so the elbow stays behind the shoulder–wrist line (prevents backward elbow bend, [AN05](../anatomy-check/SKILL.md#4-fault-list-an01an12)).

**Check:** inspect stills every 2–4 frames on `scripts/qa-sheet.sh` plus a full-res wrist crop for every 3D hand; record max bone ratio and `arm check: <character> <side>: attached ok`.
