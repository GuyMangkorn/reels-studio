# W3.1 Boss look frames (4 Dec 2026)

Brief `EDU-EP67-BRIEF-R1`, board `EDU-EP67-BOARD-R1` (shot packet `out/packets/ep67-lookframes.md`). Branch `claude/concept-everyday-ideas-6454f6` at `8efa4c1e` + uncommitted EP67 files. Code: `src/painted/edu67/` (`set.ts` SET-ESC, `macro.ts` shoe macros + bend field, `cast67.ts` BANK + backpack, `section.ts` SEC-B, `shelf.ts` INSERT-SHELF, `looks.ts`, `look.tsx`, `look-index.ts`, `measure.ts`). Render: `sh scripts/edu-series/ep67/short/render-looks.sh <version> [IDs]` (one Chrome, `--gl=angle`; `DRAFT=1` paintScale 0.5, `CAPTION=0`, `GUIDES=1`), measures: `node --import tsx scripts/edu-series/ep67/short/measure-looks.ts`. Status: **not approved** (W3.2 is the user's).

## Stages and evidence

- Draft stage (paintScale 0.5): `out/edu67/looks/d1`–`d3` (scratch). Final stills (full size): `out/edu67/looks/v5/` (+ `v5-nocap/` for the caption-zone measure), filed in the store at `projects/edu/EDU/looks/ep67/v5/` and `projects/edu/EDU/looks/ep67/v5-nocap/`.
- Sheet (viewed): `out/edu67/looks/v5/sheet.png` (LF67-MACRO, LF67-ESC, LF67-SECTION, LF67-SHELF); crops viewed: `out/edu67/looks/v5/crops.png` (SEC-B contact, Bank), `out/edu67/looks/v4/sheet.png` (macro contact crop).
- `npx tsc --noEmit`: no error in `src/painted/edu67/` or the new scripts (13 errors, all pre-existing in `tests/`).

## Measured (final stills)

| Frame | Numbers |
| --- | --- |
| LF67-MACRO (B01-SH01 f 0) | shoe centre 576,761; heel->toe 394 px (board est. 560); gap line at 709,782; sole edge -> gap 70 px (board est. 160; real 6.6 cm); bristle tips at the heel contact 816,628; all above y 1060. Caption zone (band 1090-1344): mean 0.605, p95 0.709, fail at 0.25 |
| LF67-ESC (B01-SH02 end) | Bank lead 547 px (>= 480), head top 386, chin 552, feet 934, head x 469; face above 1060. Caption zone: mean 0.633, p95 0.793, fail |
| LF67-SECTION (B03-SH02 f 70) | gap 7.7 px wide (4 mm, 2.15 px/mm); rubber edge 6.2 px (3 mm) above the gap mouth; contact at 586,767. Caption zone: mean 0.838, p95 0.904, fail |
| LF67-SHELF (B03-SH04 last) | sneaker top 603, toe 790, shelf edge 793 (all above the band); 6 soft shoes counted in frame by code (more run off the left edge; no number painted). Caption zone: mean 0.173, p95 0.18, pass |

## Values chosen where the board and the set disagree (Film to confirm)

1. **CAM-CRANE end (LF67-ESC):** the written end `pos (0.05, 2.67, -6.27)` is 0.26 m under the nose line at its z (2.93), inside the steps; the steps between the lens and Bank would hide his feet. Chosen: `pos (0.05, 4.40, -6.00), yaw 180, pitch -36, f 1250, hy 560` (1.6 m above the steps, same axis). Steeper than the board's -18; the concourse shows at the top.
2. **Rider on the tread:** a foot on the nose line hangs off the nose. Riders stand 0.14 m behind their step nose (heel at the nose), 0.081 m under the nose line (`rider()`), inside the brief's 0.1 m tolerance; macro lenses drop by the same 0.081 m so the board's framing holds.
3. **Bank's right shoe (macro):** with the brush 0.052 m above the nose line, bristles meet a shoe only near the heel (they are 0.15-0.2 m above the tread at the toe). Heel centre x 0.412, toe turned in 7 deg: outer collar 6 mm into the tips, forefoot sole edge at x 0.438 (6.6 cm from the gap). The contact is the heel and collar side.
4. **Bank's jeans cuffed above the ankle with a pale sock** in the macro, so the collar and laces read as a sneaker (a full-length leg hid them and read as a blue block). Kit card `man-spiky` shows full-length jeans: continuity check for Film.
5. **CAM-SHELF-TRUCK end:** the written end (`x -0.05, yaw 0, f 1300`) frames x -0.24..0.14, so the flag pin (x 0.20) is off frame and one soft shoe shows. Chosen end looks back along the row: `pos (1.00, 0.16, 0.60), yaw -60, pitch -8, f 2200, hy 800, cx -90`. The truck start needs a matching path at W5.
6. Escalator brushes: no yellow step lines; signs blank (one up-arrow light box); no words or logos anywhere.

## Anatomy and hand checks

- anatomy check: B01-SH02 (LF67-ESC) BANK: reads as a young man standing upright facing the lens on his step, smug, eyes down to his right; R arm: shoulder -> elbow out and down beside the ribs (screen left) -> fist on the backpack strap at mid-chest; L arm: hangs, fist at crotch height beside the hip; R leg and L leg: hip -> straight knee -> foot flat on the tread with a contact shadow; weight on both feet. AN01-AN04 ok, AN06-AN07 ok, AN09-AN12 ok (single frame), AN13-AN15 ok; **AN05 borderline**: the right elbow sits out to the side (strap hold), not behind the torso; **AN08/AN10 open: `brush-rub` not built** — the action line asks weight on the L foot with the RIGHT foot turned out, knee out, outer side on the bristles; the frame shows the kit P01 standing legs with the right foot about 5 cm inside the brush (knock `shift 0.05` only). `new: brush-rub` is batch E work (W5). Sheet `out/edu67/looks/v5/sheet.png`, crop `out/edu67/looks/v5/crops.png`.
- anatomy check: B01-SH01 (LF67-MACRO) BANK right foot only: reads as a white sneaker flat on the tread, heel at the step nose, pale sock and cuffed jeans going up out of frame, outer heel side against the yellow bristles which bend up over the collar; sole flat, not sliding. AN10 ok (contact shadow); other items N/A (no body in frame). Sheet `out/edu67/looks/v5/sheet.png`, crop `out/edu67/looks/v4/sheet.png`.
- thumb check: BANK RIGHT hand, mitten fist on the strap, shows back, knuckles up: code `fist = mittenThumbSide('right', 'back')` = -1, matches the line; picture: the fist is about 30 px, thumb side not resolvable at figure scale. BANK LEFT hand: kit P01 relaxed mitten, back showing. arm check: BANK R: attached ok (shoulder -> hand 117 px at 339 px/m = 0.35 m, inside the 0.52 m two-bone reach).
- No other figure is posed in these four frames (LF67-SECTION shows the clog toe only, LF67-SHELF props only).

## Does the escalator read as moving in a still?

Partly. Cues in the still: handrail sheen marks and one worn patch, step treads repeating down the slope, a figure riding mid-slope. Nothing in a single still says direction or speed; the motion lives in the riding camera and the sliding mullion stripes (VD67-03), which no still can show. **Untested risk** (as the board flags): needs a moving check at W5 (riding camera on B01-SH04/B01-SH05), sun stripes are faint on the steps in LF67-ESC, so the "stripes slide across riders" cue may be weak.

## What reads wrong (open items, one list)

| Frame | What differs from the sheet | Value chosen / next |
| --- | --- | --- |
| LF67-ESC | Brush-rub pose missing (see anatomy); Bank's foot does not visibly touch the brush at this scale | W5 batch E `brush-rub`; at.x 0.31 |
| LF67-ESC | Sun mullion stripes faint on steps and glass; the frame is mostly cool grey, the morning-sun mood is weak; glass curtain wall barely in frame (camera looks down) | Film: accept or ask for warmer light / a wider lens |
| LF67-MACRO | The sneaker reads slab-like from behind (seen from the heel-inner side); shoe 394 px, not 560; gap 70 px from the sole, not 160 | Film: camera family closer or more side-on |
| LF67-SECTION | Rubber edge and smudge are small (6 px over the gap mouth at real size); at phone size the "drag toward the gap" relies on motion | Film: accept or a closer SEC-B lens |
| LF67-SHELF | Row reads as a receding row of soft shoes, but only ~6 show clearly before the edge; the board's straight truck cannot frame row + sneaker + flag in 1080 px | camera chosen (item 5); Boat picture check still open |
| all but SHELF | Caption band background bright (mean luma 0.61-0.84 under white outline captions) | Editor: caption shade or outline check at W5 |

## Lessons (candidate dev findings)

- p5.brush `rotring` ink strands in saturated yellow read olive over grey at full size, while the paintScale 0.5 draft showed them bright (lines are relatively thicker in the draft). Flat `hardFill` quads (`limb`) keep the colour: judge colour on the full-size still, not the draft.
- Check every board camera line against the set's surfaces before painting: CAM-CRANE's end sat inside the steps although its projected numbers looked right.
