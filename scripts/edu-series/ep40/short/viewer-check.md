# EDU-EP40-SHORT viewer check, W3.1 look frames

Fresh `film-apply` pass, 2026-11-23, fast lane, before the R2 sitting. Read: `out/edu40/looks/w31/sheet-looks.png`, `sheet-elements.png`, full-size LF-FRONT, LF-WIDE, LF-SOFA, LF-NERVE. Not read: the CK stills full size (sheet only). Taste file and VD40-16 consulted. Severity: **must-fix** before R2 / **after R2** by Boss / **note**. Classes P, A, H, R and C/M as in [viewer-check severity](../../../../docs/sequence-workflow.md#viewer-check-severity).

Nothing was changed in `looks.ts` or the rows; no new stills, no new review-rows pages. Every finding below is either a known stand-in (VD40-16) or a Boss asset.

## Verdicts

| Frame | Verdict | Blind read |
| --- | --- | --- |
| LF-FRONT | pass, with after-R2 fixes | A man in white wobbles on one leg while holding a tray of food at his face, an old man watching from the left edge: "someone is about to fall over carrying the food". |
| LF-WIDE | pass, with notes | Three monks sit calm and symmetrical on a dais at the back; three people in white kneel with their backs to us and trays beside them: a merit-making meal. |
| LF-SOFA | pass, with after-R2 fixes | A smiling man kneels on a sofa with stiff arms and hands on his thighs; one leg lies beside him like a separate log. Reads "sitting on the sofa", not yet "his leg is wrong". |
| LF-NERVE | pass, with notes | A diagram: a grey brain, a nerve line to a bent leg, orange dots along the shin: "pins and needles from pressure on a nerve". Reads. |
| CK-PHAPPHIAP | needs Boss build (known) | Seated man, legs folded to one side; the front view is a kneel with a shin painted aside. Reads as the pose. |
| CK-RISE | needs Boss build (known) | Hunched crouch with the tray at the mouth, then the fall; the cells read left to right as a rise that fails. |
| CK-KNEEWALK | needs Boss build (known) | Kneeling walk with the tray at chest height, front and side; reads. The stride is a stand-in. |

## Findings

| ID | Frame | Class / sev | Finding | Fix |
| --- | --- | --- | --- | --- |
| VC40-01 | LF-FRONT | A, C | The raised thigh is painted over the shirt hem and leaves the torso at the side, not at the pelvis; it reads as a leg glued to the shirt. | After R2, Boss A03 (HK0 crouch with the folded leg). Already open in VD40-16. |
| VC40-02 | LF-FRONT | A, M | The hands hide behind the tray rim and the forearms bend out wide; the grip is not readable. | After R2, Boss A10 hands. |
| VC40-03 | LF-FRONT | R, M | The tray sits at mouth height; the glass overlaps the cheek and the bowl hides the mouth. The tray is level and the face still reads (eyes wide), so no change. | Note; Film may lower the tray at the timed pass. |
| VC40-04 | LF-FRONT | R, M | The father is cropped at the left edge with half his face out. It is a decided composition (x 29), but he loses his reaction. | Note; the timed pass may slide the father in 60-80 px. |
| VC40-05 | LF-FRONT | ER15, note | The odd thing is large and bright enough at phone size: the tray is bright, the leg is a dark navy mass and the lead is 757 px high. The odd word is on the first caption (ขาชา...). Passes. | None. |
| VC40-06 | LF-WIDE | R, M | The caption crosses the family's white backs and the trays. The outline holds, but the caption is busy there. | Note; the caption treatment is the open item in build-notes. |
| VC40-07 | LF-WIDE | P, M | About 550 px of empty cream ceiling above the monks; the monks are 170 px tall and small. Acceptable as an establishing shot. | Note. |
| VC40-08 | LF-WIDE | H, M | A thin stray line runs from the stupa toward the first monk (x 250-400, y 780-840). | After R2, Boss A02 set cleanup. |
| VC40-09 | LF-WIDE | A, M | The woman's seat cushion is a flat yellow box at the hip; the feet are visible and point away from the monks. | After R2, Boss A02 family seat. |
| VC40-10 | LF-SOFA | A, C | The arms hang as two flat planks with no elbow; the folded leg lies beside him as a detached grey cylinder with a skin-coloured end. | After R2, Boss A02 / A08 (kneel on sofa, folded leg). |
| VC40-11 | LF-SOFA | P, M | The lower 40% is flat brown floor; the sofa seat and the yellow throw are flat shapes. The TV glow is a faint arc at the left edge. | Note. |
| VC40-12 | LF-NERVE | H, M | The nerve line floats along the upper edge of the thigh instead of running inside it; a stray hairline at the top left of the hip. No vein is drawn (VD40-04 holds). | Note; Film may re-route the polyline inside the thigh at the timed pass. |
| VC40-13 | all four | caption, note | The brief says the outline caption fails the ZCONDO luma default on this bright set. On the stills it reads on all four (LF-SOFA best, LF-WIDE busiest). No shade change needed before R2. | None. |

## Cultural constraints (Boat)

- Feet and soles: LF-WIDE soles face the camera, away from the monks and the altar. LF-FRONT has no monk or image in frame and the folded foot points sideways. Pass.
- Tray level: level in LF-FRONT, LF-WIDE and the CK sheet. Pass.
- Monks never the joke: LF-WIDE monks calm, symmetrical, the highest figures on the dais; no monk in LF-FRONT. Pass.
- No squeezed vein: LF-NERVE draws a grey nerve line and orange beads, no vein or blood. Pass.

## Must-fix before R2

None.

## Needs Boss (after R2)

- A02: LF-WIDE stray line, family seat; LF-SOFA kneeling arms and folded leg; CK-PHAPPHIAP front/back/side/monk.
- A03: LF-FRONT HK0 crouch with a folded leg (VC40-01); CK-RISE cells.
- A04: CK-KNEEWALK alternating step.
- A10: hands on the tray (VC40-02).

## Calibration note

Sonnet viewer checks missed most confirmed defects on the stored calibration set; treat the "pass" verdicts as a first read, and the user's R2 sitting as the authority.
