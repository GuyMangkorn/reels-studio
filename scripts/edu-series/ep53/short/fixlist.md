# EP53 fix list

## Round 0: look frames (viewer check, film-apply, 2026-11-29)

Input: `out/edu53/looks/v3/` (`sheet-thumbs.png`, `sheet-looks.png`, `LF-LIVE.png`, `LF-KITCHEN.png`, `LF-THEATRE.png`). Stills only. Coordinates are 1080x1920 px, measured by eye (estimates). Class P/A/H/R and severity C/M per the [viewer check](../../../../docs/sequence-workflow.md#viewer-check-severity). Owner of every C line: Film (look assets in `src/painted/edu53/`).

### Verdicts

| Frame | Verdict | Reads as, without narration | Thumbnail pick |
| --- | --- | --- | --- |
| LF-LIVE | fix (3 C) | A young woman live-streaming with a glass of orange juice at her mouth; no sign she just brushed | T1 confirmed (T3 puts the head under the LIVE pill and crops the resting hand) |
| LF-KITCHEN | fix (2 C) | A girl with juice beside a phone on a ring light; someone with a black bob stands at the counter | T1 confirmed (cast larger than T2) |
| LF-THEATRE | fix (2 C) | A candy, a lemon and a bitter gourd holding hands in front of a pink banner | T2 confirmed (cast larger, less black) |

### LF-LIVE

- **L0-1 (H, C) toothbrush does not read.** The brush is a faint translucent pink stick with white dots in a glass about 55x85 px (x 800-870, y 830-995); at 270 px it reads as a straw. Fix: tumbler plus brush about 200 px tall inside x 790-885, y 860-1060 (clear of the ponytail tip, the right rail x > 888 and the caption band from y 1090); handle opaque `#ff8fb0` about 18 px wide with an outline; head bent sideways with a white bristle block and a foam cap at least 60 px wide, outlined; tumbler outline darker than the backsplash.
- **L0-2 (A, C) LEFT hand is a tangle.** Around x 680-775, y 1590-1800 the fingers cross and stack, and the wrist meets the sleeve at an angle. Fix: relaxed hand, back to the lens, thumb screen left, four fingers side by side with a slight even curl (about 25 deg or less), no crossing; wrist centred in the cuff, continuing the forearm axis.
- **L0-3 (A, C) RIGHT arm reads as one sleeve wedge** (Film's own open AN15). Upper arm and forearm are the same flat lavender and overlap (x 250-500, y 830-1300). Fix: draw the forearm over the upper arm with its own outline, forearm in the shade tone `#a28fbb` or upper arm kept `#c9b6de`, elbow end visible outside the torso at about x 270, y 1250; chat bubbles may cover the shoulder only.
- M (row note, not fixed): face is calm, not "eyes snapping open, brows knitting"; no ring catchlights; glass rim sits just under the lower lip with a level juice surface, so it reads as about to drink; unoutlined pale blob at the heel of the RIGHT hand (x 450-500, y 780-880); big grey ellipse at the top edge (pendant lamp, unreadable); stray beige sliver at the right edge (x 1015-1080, y 485-500); tube is small at 270 px.

### LF-KITCHEN

- **K0-1 (A, C) Mom's back view shows a chin.** A face-skin U sits under the bob (about x 150-245, y 1050-1080), so her head reads as turned to us with hair over the face. Fix: back-of-head only; hair covers down to the nape, a narrow neck below, no jaw or face skin.
- **K0-2 (R, C) Mom does not read as an older woman squeezing oranges.** Plain cream top, black hair, brown skirt-like slab; no grey, no floral, no mustard, no reamer in sight. Fix: grey temple streaks `#b9b3aa` and the reading glasses on top of the head; coral flowers `#e07a5f` on the blouse back (about 14-20 px each); apron seen from behind in mustard `#d9a640` (neck strap, waist ties and side edges), not a brown block; the glass reamer with a half on it visible beside her RIGHT side, clear of the torso silhouette, with her RIGHT hand on it. If the hand cannot show without turning her, a turn under 45 deg is a Film pose decision.
- M (row note): top about 600 px (31%) is flat ceiling (UT12); a lower `hy` or less pitch would give the cast more frame; Mint's open laugh is not the "polite forced smile"; thin gap between ring bottom and tripod pole (y 1100-1112); tap reads as a faint line. Film's "dark tint on the mitten over the glass" was not visible on a 2x crop of v3: no action.

### LF-THEATRE

- **T0-1 (P, C; UT01) the tongue stage reads as an upright pink banner**, with gold knobs at its top corners, and the cast pasted on it. Fix: make it a floor in perspective: remove the knobs and the straight side edges; far edge at about y 1060 narrower (about 600 px), front edge a rounded tongue tip about 850 px wide reaching about y 1320; one centre groove converging to the back; all feet and spot pools inside the floor (feet about y 1170-1200); plum backdrop behind the heads and the spot cones continuing down to their pools.
- **T0-2 (R, C) Sour does not read as dragging Bitter.** Sour stands upright and smiling, and its other mitten touches Sweet's wrapper (about x 610, y 955), so the three read as holding hands. Fix: Sour leans 15-20 deg to screen right in a stride, front knee side forward; free arm swings down and forward with at least 50 px clear of Sweet; Bitter leans back 15-20 deg with both feet planted toward Sour and two short drag marks behind the heels; the two arms to the shared grip form one straight, taut line. Move Sweet right by up to 30 px if needed for the gap (keep it inside the curtains).
- M (row note): Sour (about 240 px) and Sweet (about 260 px) are under the 300 px target but all three can be named at 270 px (scale up only if the T0-2 gap allows); Sweet's dim is weak and slightly mauve (if repainted, keep the hue at `#ff8fb8` and lower value only); thin curtain sliver and plum wedge at the right edge; flat lower third.

### After the repaint

Applied 2026-11-29 (Film, v4 `out/edu53/looks/v4/`): L0-1 to T0-2 fixed; status per finding in [build-notes](../build-notes.md#look-frame-fix-round-0-film-2026-11-29).

Compare repainted frames with L0-1 to T0-2 on one `scripts/qa-sheet.sh` sheet at 270 px. The look tab has not been published, so the coordinator decides on a re-check within the two-round limit. `review-rows.json` was not edited.
