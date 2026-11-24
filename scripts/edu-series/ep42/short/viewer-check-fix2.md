# EDU-EP42-SHORT viewer check, fix batch 2 (draft cut re-rendered 23 Nov 2026 23:37)

Critic: fresh `film-apply` invocation. Blind read first (frames only; viewer-check-fix1 and Boss sheets were not read). Cut: `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`, 540x960, 30 fps, 1731 f. Frames: `out/qa/edu42/viewer-fix2/` (`sh03_sheet.png` is 11 frames of G909-1001, tile order 1001, 909, 918, 927, 936, 945 / 954, 963, 972, 981, 990; crops `c_927.png`, `c_936.png`, `c_981.png`; `b06_sheet.png`, `c_b06.png`; `marks.png`).

## B04-SH03 (G909-1002): FAIL

**Without narration it reads as:** an angry or disgusted woman clamping a flat hand over her nose and mouth, with the hand now and then flicking up to cover one eye. It does not read as fanning a smell.

Blind answers:
- What is Fah doing: covering her face with the left hand, cup in the right. The recoil and the "โอม!" mouth read as a gag or shock.
- Fanning: no. The hand is flat and horizontal across the lower face (G936, 945, 963, 972, 990), and in the "peaks" it swings up and sits against the face. There is no gap between hand and face, and no air or motion cue, so the hinge reads as a hand placed on the face, not a wave in front of it.
- Hand over eye or mouth: both. Mouth and nose are covered in the inner positions. At G981 the palm sits flat over her screen-right eye (the eye is hidden, fingers up over the brow). At G927 and G954 the palm lies against the cheek and outer eye corner. This is the wrong place: the eye line should never be covered.
- Misreads: "cover nose" (main), "shielding eyes from the sun" (G981, the sun is behind her shoulder), "peekaboo / slap on the face" at the peak. "Calling" (hand to the side of the mouth) does not occur.
- Wave at 360 px wide: the sweep is about 55 px peak to peak at 540 wide (about 37 px at 360), a swing from covering the mouth to covering the eye. At phone size it reads as a hand jumping between nose and eye, not a fan.
- Transit (G909-918): the arm rises from the hip to the face (G918 shows the hand and forearm low at the side, then the cup arm up), fine; G927 is the first frame with the hand on the face.

| # | Finding | Class | Sev |
| --- | --- | --- | --- |
| 1 | The hand covers an eye at the outer peak (G981 clearly, G927 and G954 partly) | A, R | C |
| 2 | The beat reads as "cover nose", not fan: the hand is pressed on the face at both ends of the sweep, with nothing showing air moving | R | C |
| 3 | Mouth is hidden for most of the shot, so the shout "โอม!" and the line have no visible mouth (the open mouth only shows at the outer peaks, next to the eye cover) | R | M |
| 4 | The nose-wrinkle ticks and squint do read as disgust; the lean is small but present | R | M (pass) |
| 5 | Mark and caption are clear of the face; hands are five-finger and anatomically plausible (thumb shows at the screen-left edge of the back hand, forearm attached) | A | pass |

Anatomy-check record lines (the face and left hand were reported on sampled frames only; no pose was authored here):
- `B04-SH03 G936: left hand back to lens over nose and mouth, fingers screen left, forearm rises from elbow screen right; hand attached, bone lengths plausible; fail on read (cover nose)`.
- `B04-SH03 G981: left hand fingers up over screen-right eye, palm to face; AN fault: hand covers the eye line; fail`.

### Does the beat land without sound?

Partly. The smell recoil still lands as "something stinks": the face is disgusted, the body leans away, the nose is covered and the caption "กลิ่นเหมือนไข่เน่าเลยอะ!" names the smell. A viewer with sound off reads "she covers her nose". What is lost is the fanning (the comic "waving the smell away" beat) and, worse, the eye cover makes it look like a clumsy gesture. So the story survives, the design intent does not, and the eye cover is a C regardless.

### On the two optional additions

- Swish lines behind the hand: they would turn the hand's motion into a fan and are the cheaper fix, but only after the hand stops landing on the face. Placed on a hand that covers an eye they would read as a slap.
- Green smell wisps pushed aside by the hand: this carries the smell meaning best (that is what fanning is for) and works if the wisps drift in from screen right, the hand sweeps them and they bend away. It needs a visible gap between hand and nose, so it depends on fix 1.
- My call: do fix 1 first (it removes the C), then add the swish lines (small, one layer). The wisps are optional on top.

### Numbered fix list

1. Owner **Boss** (apply), design change from **Film** if the outer peak does not fit: keep the whole sweep below the eye line. Outer peak: palm beside the mouth and cheek, fingers up and tipped away from the eye, no part of the hand above the nose bridge. Check on G927, G954, G981 frames and `measure-w52.ts` that no hand pixel overlaps the eye.
2. Owner **Film** (decides), **Boss** (applies): make it read as a fan. Pull the inner position off the face by about 0.04–0.06 m (a visible gap of face skin and shadow between palm and nose), and make the sweep a wider hinge across the nose, not a move between face parts. Add the swish lines (2–3 short arcs trailing the hand, 3–4 f life), and, if Film agrees, the green wisps entering from screen right.
3. Owner **Boss**: mouth visibility. At the inner position keep the mouth about 60 % visible so "โอม!" shows (the sheet already asks for this; the frames do not meet it).
4. Round count: this is fix round 2 failing, so after the next Boss round the shot goes to the user with any remaining finding in its row note (docs/sequence-workflow.md#viewer-check). Needs-film question below.

## B06-SH01 (G1453-1519): PASS

**Without narration it reads as:** a woman in a teal fleece smiling widely at the camera in a bright tent doorway, with a cream cloth hanging in front of her upper chest and a toothbrush in her hand.

- Teeth smile: reads. A white teeth strip in a dark open mouth, round cheeks and raised brows.
- Sparkle: the minty sparkle is visible on the teeth at G1480 and G1495 (a white four-point star, readable at 270 px tile size, small at 360 px but clear).
- Towel: M. It is cream with brown stripes and hangs vertically from her screen-right shoulder (her left) down the front of the chest. It reads as a towel or cloth, not as a scroll, mostly because of the soft fold and the zigzag hem. At G1453 and G1465 it could pass for a folded paper strip. It sits more in front of the chest than on the shoulder.
- Arms: both forearms cross the chest, the toothbrush is held low. Plausible; no anatomy fault seen at 270 px.
- Perspective, framing: eyes above the caption zone; counter in the foreground hides the lower body; no floating.
- Findings: towel sits in front of the chest rather than over the shoulder, and could read as a paper strip at a glance (R, M, not fixed per rule, goes in the row note).

## Channel mark

Sampled G30, 300, 600, 900, 1200, 1450, 1700 (`marks.png`, plus the full-frame sheets above): every frame shows "NG Story" in white with a dark halo on the top-left, over a second smaller Thai line ("เรื่องสมมุติ"). No @TamMaiLa anywhere, no clipping at the frame edge, legible over black, orange, pink and sky backgrounds (G300 is on a dark title frame and still readable). It is small, about 8 % of the width (about 45 px at 540, 30 px at 360); the second Thai line is tiny and only about 6 px high at 360. Finding: M (legibility of the second line at phone size), not a fail.

## Class and result summary

| Shot | Result | Findings |
| --- | --- | --- |
| B04-SH03 | fail | C: eye cover at the outer peak (A, R); C: reads as cover nose, not fan (R); M: mouth hidden |
| B06-SH01 | pass | M: towel sits on the chest, may read as a paper strip |
| Mark | pass | M: second line tiny at 360 px |

## Open questions (for the coordinator)

1. Needs film: does Film want to keep the fan, or replace it with another smell beat (a clear stagger back, or her free hand pinching the nose and the cup arm out) if round 3 is not allowed? The rule gives two fix rounds; fix batch 2 was the second, so the shot goes to the user with the remaining finding in its row note unless Film lets the shot go as-is.
2. Do swish lines or wisps need a new overlay layer (owner Boss, `src/videos/overlays.ts`), or can they sit in the shot? Not checked.
3. Class values here are mine from sampled frames; no tool measured the eye overlap. Boss should measure it (fix 1).
