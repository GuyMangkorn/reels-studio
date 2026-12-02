# EDU-EP56-LONG — W5.2 Boss batch G03 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets C01-S03-SH01..SH05 and C01-S04-SH01..SH03 (`EDU-EP56-BOARD-R2`), [boss-w5-2-a0.md](boss-w5-2-a0.md), [boss-a1.md](boss-a1.md), [boss-a2.md](boss-a2.md), [boss-fix-picture.md](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only the eight `src/painted/edu56/shots/<shot>.tsx` files and this note. Not committed (brief). Render tags `g03-v1`..`g03-v6`.

## Built (stubs replaced; runtime `existing-integrated` through `registry56.ts`, stills only)

| Shot | Setup | What the shot does |
| --- | --- | --- |
| C01-S03-SH01 | SET01-B, truck x 1.60 -> 1.30 | Jo inside the deck bubble, back three-quarter toward screen left, leaning forward-left with the head down (more from f18 to f39); Tom beside it, P01 happy, turned 30 deg toward Jo; cup on the eyelet seen through the glass. Exports the G03 helpers `paintWho56`, `talk56`, `deckLook56`, `joInside56`, `GLASS_SHADOW56`. |
| C01-S03-SH02 | SET05, pull x4 -> 1 | True zoom (`4^(1-u)`) about a fixed pivot (1253, 53): boat at (960, 400) at x4; lands at f37 on `END_VIEW_C01S03` = `sliceView(0, 13.5)` (deepest point y 851, above the caption band; carry-over G01/G06); bottom glow from f39, ping f40-60. |
| C01-S03-SH03 | SET05-A (LF56-07) | Starts on SH02's end view (cut holds, glow carried and faded by f30), eases into SET05-A and push 1.00 -> 1.06 about the summit over f0-124; Everest `easeIn` lands at exactly `everest` 1 on f53, silt puff, `bracket` 0 -> 1 over f78-107. |
| C01-S03-SH04 | SET01-C, push z -1.20 -> -1.12 | Jo at the back of the floor (`JO_C56`), P04 worried, talking f4-91; glance toward Tom (screen left) f36-46: quarter 15 -> 35 deg, head cock -6, eyes left. |
| C01-S03-SH05 | SET01-A, push z -3.20 -> -3.00 | Jo P15 scared at the front of the floor, frost prints round both palms on the glass; Tom P07 waving (forearm rotated about the elbow, length kept), laughing from f46; hatch lid open on its hinge, swings down f32-36, locking ring spins f36-44 (lugs, handle, motion arcs), plop ring f44-52. |
| C01-S04-SH01 | SET01-C, push z -1.20 -> -1.10 | Jo P04 worried -> P29 smug via kit `poseMix` (f24-62), chin up f50-68, talking f4-99; a painted thumb grows on the P29 fist f52-62 (the rig draws a plain fist). |
| C01-S04-SH02 | SET01-H hero | Bubble on the deck edge (rocks f6-12), ballistic hop over the rail f12-36 (bottom clears the rail top), splash f36, sinks (refraction 0.75), sea wash over the submerged part, cup on the deck eyelet floats up under water, Tom P07 waving at the top, dark rises f140-220 and swallows the lower frame. Jo 0.45 m off-centre so the top hatch does not sit on his head from above. |
| C01-S04-SH03 | SET02-B, dolly z 9.0 -> 8.0 | Z1 water, surface wash band receding up out of frame, shafts, particles rising 0.7 m/s, splash air bubbles, bubble with Jo P01 neutral, cup on its string (`paintCup`). The gauge is Editor's `Hud56`. |

## Decisions (value nearest the sheet; Film record needed where marked)

- **SET01-H hero camera (Film record).** The sheet's crane y 3.80 -> 3.20 alone keeps the landing and the sinking bubble under the caption band (probe: entry y 1032 at the A2 lens). The move is now SET01-H with pitch -54 (not A2's -62, so the deck bubble and Jo's head are in frame at f0) -> y 3.2, z -3.4, pitch -48, f 760, 80 % of it over f8-46 and the rest to f239. Computed: splash y 924 at f36, Jo's face 784-839 at f104 (above the band), Tom's head top y 107 at f104 (waving small at the top). The bubble passes close under the lens at the hop (f24, radius 607 px, briefly over the gauge box).
- **C01-S03-SH02 / SH03 view (Film record).** SH02 lands on 0-13.5 km instead of SET05-A so the lit bottom is at y 851, not 974; SH03 eases from that view into LF56-07's SET05-A during the drop, so the end frame is LF56-07 pushed 1.06.
- **SH02 timing:** the pull completes at f37 (anim key and cue `-a`), not over the sheet's "frames 0-70"; held after.
- **C01-S04-SH03 cup "above":** the 0.40 m string from the band eyelet (0.35 m below the equator) cannot lift the cup above the bubble; `paintCup` floats it level with the equator, above the eyelet. Film note if "above the bubble" is meant.
- **SET01-C "small":** with the board's eye 1.35 and the bubble at `BUBBLE_DECK`, Jo at the back of the floor is 855 px tall (thigh-down cut by the rail); the glass fills the frame. He reads small inside the bubble, not small in frame.
- **Talking mouths** cycle open 5 of 8 frames while the line plays (`talk56`), not lip-synced.

## Verification

- `npx tsc --noEmit`: no errors in `src/painted/edu56/shots`. `npx eslint src/painted/edu56/shots/C01-S0[34]-*.tsx`: clean.
- Every shot is a pure function of its local frame (no state); frames were rendered out of order across runs.
- Measured anchors: `stills.mjs` forwards only browser lines matching `/^LOOK\d/`, so `SHOT56` logs never reach `out/logs/edu56-shots-*.log`. Numbers above come from the probe `out/edu56/g03-probe.ts` (runs a shot's `paint` on a no-op painter, prints the returned anchors; cache) and the camera probes `out/edu56/g03-cam*.ts`.
- Accept frames viewed (640 px reads): SH01 f39 lean, SH02 f42 bottom glow, SH03 f107 bracket, SH04 f41 glance, SH05 f46 Tom laughing, S04-SH01 f62 thumbs-up (crop), S04-SH02 f220 dark, S04-SH03 f128. No face, cup or hero creature in the caption band at the accept frames; nothing drawn into the gauge box except the set and the bubble glass during the f24 hop.
- Not done: Studio scrub, video render (W5.3 draft cut), `scripts/caption-zone.py` (portrait-calibrated). Sound cues all `NEEDS-GEN` (Ton).

## Evidence (sheets viewed; caption band dashed yellow)

- `out/qa/edu56/g03/g03-final-1.png` (SH01 f0/39/84, SH02 f0/35/42/70, SH03 f0/53/107/124, S04-SH03 f131)
- `out/qa/edu56/g03/g03-final-2.png` (SH04 f0/96, SH05 f0/27/46/54, S04-SH01 f0/52/62/103)
- `out/qa/edu56/g03/g03-final-3.png` (S04-SH02 f0/12/24/36/50/70/104/150/220/239, S04-SH03 f0/128)
- Motion and crops: `v3-deckA.png` (SH01 f0/18/28/39/84, SH04 f0/36/41/46/96), `v3-deckB.png` (SH05 f0/4/8/12/46/54, S04-SH01 f0/24/32/40/48/56/62/103), `v3-crops.png`, `v4-mix.png` (thumb crop), `g03-anatomy-crops.png`, `g03-hero-v6.png`, `g03-cut-S02S03.png` (cut continuity).
- Stills `out/edu56/shots/g03-v5/`, `g03-v6/` (hero, SH03). Sheets filed: `python3 -I scripts/store.py archive --path out/qa/edu56/g03 --project EDU --kind previews` (28 files).

## Anatomy check

- anatomy check: C01-S03-SH01 JO: reads as seen from behind in the bubble, upper body tipped forward-left over the rail, head down; R arm: shoulder → elbow soft → hand hanging by the hip; L arm: same; legs straight, feet on the glass floor with shadow; weight on both feet (tip about the hip, pelvis over the feet); AN01–AN15 ok; sheets out/qa/edu56/g03/v3-deckA.png, g03-anatomy-crops.png
- anatomy check: C01-S03-SH01 TOM: reads as standing at the rail, turned toward Jo, smiling; arms hang at the sides; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g03/g03-final-1.png
- anatomy check: C01-S03-SH04 JO: reads as worried, right hand on his crown, then glancing to screen left; R arm: shoulder → elbow up-out → hand on the crown; L arm hangs; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g03/v3-deckA.png
- anatomy check: C01-S03-SH05 JO: reads as scared with both open palms up at shoulder height against the glass (frost prints round them); R arm: shoulder → elbow down-out → palm at the shoulder; L arm: mirror; weight on both feet; AN01–AN15 ok; AN07 open: the contact reads through the frost prints only, the kit P15 palms sit beside the shoulders, not flattened on the curved glass; sheets out/qa/edu56/g03/v3-crops.png, g03-final-2.png
- anatomy check: C01-S03-SH05 TOM: reads as waving, then laughing; R arm: shoulder → elbow out → forearm swinging about the elbow (length constant, 87–91 px with the push) → open hand beside the head; L arm hangs; weight on both feet behind the rail; AN01–AN15 ok; sheets out/qa/edu56/g03/v3-deckB.png, g03-anatomy-crops.png
- anatomy check: C01-S04-SH01 JO: reads as lowering his hand from his head and raising a thumbs-up at shoulder height outside the body, chin up; R arm: shoulder → elbow out → fist, thumb up (one chain each frame, kit `poseMix` keeps the bones; f24/32/40/48/56/62 viewed); L arm hangs; weight on both feet; AN01–AN15 ok; sheets out/qa/edu56/g03/v3-deckB.png, v4-mix.png, g03-anatomy-crops.png
- anatomy check: C01-S04-SH02 TOM: reads as standing at the rail seen from above, waving; R arm forearm swinging about the elbow; L arm hangs; feet planted; AN01–AN15 ok; sheet out/qa/edu56/g03/g03-final-3.png
- anatomy check: C01-S04-SH02 JO: reads as standing inside the bubble with a raised fist (P29, figure scale), riding the hop and the sink; arms attached, weight on both feet on the floor disc; AN01–AN15 ok at figure scale; sheets out/qa/edu56/g03/g03-final-3.png, g03-hero-v6.png
- anatomy check: C01-S04-SH03 JO: reads as standing in the sinking bubble, arms at rest; wrists at the crotch; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g03/g03-final-3.png

Thumb check (hand-drawing s.7): JO RIGHT thumbs-up fist (S04-SH01), shows back, wrist → fingers screen right, thumb on top (counter-clockwise side for the back of a right hand): picture thumb up on the screen-left hand ok (`v4-mix.png` crop). JO RIGHT/LEFT open palms (SH05, kit P15), palm shows, fingers up: thumbs toward the midline per the kit; lobes not legible at figure scale (UT14 mitten). TOM RIGHT wave (kit P07), palm toward the lens: kit thumb side. Arm check: every arm `attached ok`; kit pose bones (P04, P07, P15, P29, `poseMix`), no arm stretched by a shot (the wave is a rotation).

## Open faults / limitations

1. C01-S04-SH02 f150-220: Jo's face crosses into the caption band (chin 865 at f150, 898 at f220) while the dark rises over it; he is covered by f220.
2. C01-S03-SH05 hatch is about 90 px wide at 1920 (30 px at 640): the spin reads by its lugs and motion arcs only.
3. C01-S03-SH05 palms on glass: AN07 open (see above).
4. `BUBBLE_DECK` (A2): the sphere crosses the rail plane by 0.18 m; SET01-C draws the rail over the glass, so it reads as just behind the rail.
5. `paintBubbleBack` paints the top hatch before the figure: from a high camera (SET01-H) the hatch would really be in front of Jo; worked around by placing Jo 0.45 m to the side.

## Change requests (not applied; other owners)

1. **A0 / coordinator (`scripts/stills.mjs`):** pass `SHOT56` lines through `onBrowserLog` (now `/^LOOK\d/` only), or `render-shots.sh` cannot log the anchors its header promises.
2. **Film (record):** the SET01-H hero move above; the SH02 end view 0-13.5 km and SH03's ease into SET05-A; the S04-SH03 cup height; "small" in SET01-C.
3. **A2:** optional `hatchOver` (or split the hatch out of `paintBubbleBack`) so a high camera can paint the hatch after the figure.
4. **Coordinator (context map):** one line for G03 when merging: shots C01-S03-SH01..C01-S04-SH03 built; G03 helpers live in `shots/C01-S03-SH01.tsx`, `END_VIEW_C01S03` in `shots/C01-S03-SH02.tsx`, `JO_C56` in `shots/C01-S03-SH04.tsx`.
5. **Ton:** all 15 G03 cues are `NEEDS-GEN` (sheets).
