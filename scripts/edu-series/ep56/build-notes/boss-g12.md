# EDU-EP56-LONG — W5.2 Boss batch G12: C06-S01-SH01..SH07, C06-S02-SH01..SH07 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets `long/shots/C06-S01-SH0{1..7}.md`, `C06-S02-SH0{1..7}.md` (EDU-EP56-BOARD-R2), [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A2](boss-a2.md), [A6](boss-a6.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only the 14 shot files and this note. Not committed.

## Built (status: existing-integrated in `SHOT_FNS56` through the stubs' file paths; QA entry renders stills; no video render)

| Shot | Setup | What the file does | Decision (value nearest the sheet) |
| --- | --- | --- | --- |
| C06-S01-SH01 | SET05-A → slice 5–11 km | `mixView` push f0–18; lit dot 5.8 → 6.0 km at f18 (into the trench V), settles 6.03; pale 6 km rule between the walls; widest ping r 160 at f35 | — |
| C06-S01-SH02 | SET02-HH, y 14 → 16 | Z6 water, rising specks, lamp pool ×1.2, bubble back/front, lamp core seen through the top glass | No Jo drawn (sheet: no character; about 20 px under the lamp glow) |
| C06-S01-SH03 | SET02-A, push z 3.40 → 3.20 | Jo J-SIT, kit P33, crying (kit tears), crying mouth on syllables f4–96, head tipped up to plead, sniff f98–100. **Exports the G12 Z6 helpers** `Z6`, `LOOK6`, `LOOK6A`, `JO6`, `JO_LAMP6`, `z6Back`, `z6Front` (tiny cup 0.5), `kit6`, `talk6` | — |
| C06-S01-SH04 | SET02-B, dolly z 9.0 → 8.6 | Lamp pool, rising specks, Jo small at J-STAND P01 sad | Jo drawn small inside (as G07 SET02-B shots) |
| C06-S01-SH05 | SET02-B, truck 2.20 → 2.60 | A6 `paintSnailfish` on `SNAILFISH_B` (u = f/216): in by f49 (114 px, y 377), ends x 1565 (never in the gauge box); Jo P01 sad → surprised f46 → happy f110 | — |
| C06-S01-SH06 | slice 6–11 km, push 1.00 → 1.04 | 18 fish icons swim inside the V walls 6.15–8.1 km (x ≤ 1560); f4–22 dashed line at 8.2 km wall to wall (y 527); below empty | — |
| C06-S01-SH07 | SET02-A, truck 0.30 → 0.45 | Jo J-STAND kit P07 wave (hand swings 4 cm about the wrist, period 15 f), crying, talking f4–91; snailfish at z 0.9 swims right, off frame by f85 at y about 500 | Fish lowered to world y 0.05: at y 0.42 it crossed `GAUGE_BOX56` (f50 snout 1769, 325) |
| C06-S02-SH01 | SET02-C at z 1.6 → 1.5 | A6 `AMPH-C1-CLOSE`: amphipods land on the glass from f24 (0.8 s) to 3.0 s and skitter | Lens per the brief carry-over (A6 option), push 0.10 m instead of the sheet's 0.15 m |
| C06-S02-SH02 | SET02-A, push 3.40 → 3.25 | Jo J-STAND kit P16, happy, talking f4–43; amphipods on the front glass (`glassAmphsA`, 14 drawn, 8.5 cm picture-stage, clear of Jo's head and the band). **Exports `glassAmphsA`** | — |
| C06-S02-SH03 | SET02-D, push 0.08 m | A6 `AMPH-D3`: twig 760 px near the lens, amphipod 130 px at the notch, chewing from f100, notch deepens; Jo J-STAND P01 surprised → happy behind the glass | Scale cue: see change request 1 |
| C06-S02-SH04 | SET02-A, dolly 3.40 → 3.55 | Jo at new mark `J_REAR6` (−0.40, floor, −0.40) kit P15 open palm mittens, scared, recoil f4–8, talking f4–70; amphipods skitter to f3, all turn their heads to him over f3–5 and stop | Already at the rear glass at f0 (a back-step in 2.5 s would slide planted feet) |
| C06-S02-SH05 | SET02-B, push 9.0 → 8.7 | A6 `paintAmphipodSwarm` back/front, `len` 0.07 (86 at f0, 36 at f14, 0 at f27); Jo P01 `whisper` | Swarm `len` 0.04 → 0.07 (read at 640) |
| C06-S02-SH06 | `sliceView(0, 13.5)`, push 1.00 → 1.05 about the hydrophone head | Mooring: anchor block on the floor (y 855), line, instrument (sensor down, 90 px), three floats; whale f117 / ship f148 / quake f168 (rises 50 px out of the plain first) / typhoon f208 travel 22 f along a dashed trail, ping on arrival, park in an arc above (r 46) | Window per the bottom-subject carry-over; chip is Hud56's |
| C06-S02-SH07 | SET02-A, push 3.40 → 3.30 | Jo J-STAND kit P03 arms crossed, suspicious, eyes and small head turn left f10–40, right f55–85, back f100–120 | — |

## Evidence (sheets viewed)

- All 14 shots, first/mid/last + accept frames: `out/qa/edu56/g12/g12-v2-A.png` (S01-SH01..SH04), `g12-v2-B.png` (S01-SH05..SH07), `g12-v2-C.png` (S02-SH01..SH04), `g12-v2-D.png` (S02-SH05..SH07). Stills `out/edu56/shots/g12-v2/`, log `out/logs/edu56-shots-g12-v2.log` (`grep SHOT56`).
- Later passes: SH07 fish below the gauge box `out/edu56/shots/g12-v4/` (log `edu56-shots-g12-v4.log`); open-mitten pass SH07 and S02-SH02 `out/edu56/shots/g12-v5/`; S02-SH04 turn f2 vs f6 `out/qa/edu56/g12/v2-sh04-turn.png`; swarm and snailfish at 540 `out/qa/edu56/g12/v2-sh05-swarm.png`; SH03 f50 at 540 `out/qa/edu56/g12/v1-sh03-f50.png`; figure crops `out/qa/edu56/g12/g12-anatomy.png` (v4) and `g12-anatomy-v5.png`.
- Accept lines: caption band — no face, cup or hero creature inside y 860–1010 in any rendered frame (Jo's feet and the floor disc cross it in SET02-A, as in G07; SET05 deepest point y 855 in S02-SH06, y about 1002 in the 5–11 / 6–11 slices, not a subject). Gauge box — nothing after the SH07 fix (S01-SH05 fish max x 1565; S02-SH06 ship icon x ≤ 1496).
- `npx tsc --noEmit`: no errors in the 14 files (`out/logs/g12-tsc.log`); `npx eslint` on the 14 files: clean. Not run: `npm test`, Studio scrub, video render (W5.3).
- Render tags: `g12-v1` … `g12-v5` (`render-shots.sh`, GUIDES=1).

## Anatomy check

- anatomy check: C06-S01-SH03 JO: reads as sitting on the floor with knees up, arms round the shins, hands at the knees, crying with tears, head tipped up; legs hip → knee up → feet planted with shadow; weight on the seat; AN01–AN15 ok (kit P33 unchanged); AN17 ok (kit tears from the face rig); AN18 open: kit P33 floor-sit front, not `seatedLegs3D` (as G07); sheet out/qa/edu56/g12/v1-sh03-f50.png, out/qa/edu56/g12/g12-v2-A.png
- anatomy check: C06-S01-SH04 / SH05, C06-S02-SH03 / SH05 JO: reads as standing in the bubble (P01), arms hanging, feet on the disc with shadow; AN01–AN14 ok at figure scale; AN15 not judged on a 2x crop; sheets out/qa/edu56/g12/g12-v2-A.png, g12-v2-B.png, g12-v2-C.png, g12-v2-D.png
- anatomy check: C06-S01-SH07 JO: reads as waving goodbye with the RIGHT arm up beside the head, crying; R arm: shoulder → elbow out-up → hand above the head, small side swing; L arm hangs, hand at the hip; legs straight, feet planted; AN01–AN11, AN13–AN14 ok; AN12 ok (hand moves in small steps f10–19); AN07 open: the RIGHT hand reads as a round ball, not an open palm, at 540 (see open faults); sheet out/qa/edu56/g12/g12-anatomy-v5.png
- anatomy check: C06-S02-SH02 JO: reads as reaching toward the lens with the RIGHT arm foreshortened, hand at chest height left, happy and talking; L arm hangs; feet planted; AN01–AN06, AN09–AN11, AN14 ok; AN07 open: hand reads as a ball (same fault); sheet out/qa/edu56/g12/g12-anatomy-v5.png
- anatomy check: C06-S02-SH04 JO: reads as standing against the rear glass with both palms out at shoulder height, scared; R/L arm: shoulder → elbow down-out → open hand up; feet planted; weight on both feet; AN01–AN14 ok; sheet out/qa/edu56/g12/g12-anatomy-v5.png, out/qa/edu56/g12/v2-sh04-turn.png
- anatomy check: C06-S02-SH07 JO: reads as standing with arms crossed at the waist, suspicious, eyes left then right; AN01–AN14 ok (kit P03); sheet out/qa/edu56/g12/g12-v2-D.png
- thumb check: S02-SH04 JO RIGHT / LEFT open mitten, shows palm, fingers up: `mittenThumbSide('right'|'left', 'palm')` in code, thumbs toward the midline; judged at 540 only. S01-SH07 RIGHT and S02-SH02 RIGHT: `open: mittenThumbSide('right', 'palm')` set, but the picture shows no readable thumb (AN07 open).
- Creatures (A6 records stand; AQ01–AQ05 n/a): snailfish reads as a pale big-headed fish swimming right (S01-SH05, SH07); amphipods read as pale curled shrimp-like animals on the glass, turning together in S02-SH04, chewing on the twig in S02-SH03 (AQ06 ok, A6 references).

## Open faults (limitations)

1. S01-SH07 wave hand and S02-SH02 reach hand read as round balls at 540 (mitten about 20 px); `Arm.open` set with no visible change. Next pass: paint an open mitten at the wrist (`paintOpenHand56`, as A1 `palmGlass56`) and check on a 2x crop.
2. SET02-B frames (S01-SH04, SH05, S02-SH05) show a faint darker ellipse at the lower right of the water (from the shared Z6 water/lamp plate, not these files); not investigated.
3. S02-SH05 swarm reads as small specks at 540 even at `len` 0.07.
4. S01-SH02: the camera rise shrinks the bubble modestly (radius about 120 → 105 px); Jo not drawn.
5. Sound cues: all `NEEDS-GEN` on the sheets; brief says made (`sound-cues.json`); picture timing follows the sheet frames.

## Change requests (not applied)

1. **Film, C06-S02-SH03:** "sized against Jo's hand behind the glass" cannot be met at SET02-D: no standing mark puts his palm on the glass toward this lens with his head in frame (glass 0.5 m reach needs a mark 1.4 m from the lens), and an amphipod at the glass would be about 40 px. Built: the twig (about 6x the animal) carries the "a few cm" read, Jo stands behind at figure scale. Options: accept, a crouching Jo at the glass with a five-finger `Hands3D` palm (close-shot rule), or an inset.
2. **Film record:** new mark `J_REAR6` (−0.40, floor, −0.40) for C06-S02-SH04; C06-S02-SH01 lens z 1.6 → 1.5 (A6 option); picture-stage amphipod length 8.5 cm on the SET02-A glass and 7 cm in the S02-SH05 swarm.
3. **Coordinator:** context map line for G12 (shot files; `C06-S01-SH03.tsx` exports the Z6 helpers, `C06-S02-SH02.tsx` exports `glassAmphsA`).
