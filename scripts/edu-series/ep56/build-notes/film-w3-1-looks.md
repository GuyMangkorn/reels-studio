# EDU-EP56-LONG — Film W3.1 look pass and spike SP56-1 / SP56-2 (2026-11-30)

Film, on `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Inputs: [film-brief.md](../long/film-brief.md) `EDU-EP56-BRIEF-R1` (now R2), [storyboard.md](../long/storyboard.md) `EDU-EP56-BOARD-R1`. Not user-approved; no video render.

## Produced

- Module `src/painted/edu56/` (look-defining, kept for Boss to harden at W5.2): `cast56.ts` (JO / TOM casting, `lens56` with `cx: 420` for 1920 wide, `filler`, `paintRamp`, `paintHalo`), `bubble.ts` (B56-02 bubble sandwich, cup, lamp pool), `column.ts` (zone keys Z1–Z6, water, shafts, particles, reef fish, glows, glow critter, lanternfish), `sets56.ts` (SET01 boat, SET03 slope + skeleton + scavengers, SET04 floor + bag + mound, SET05 section), `look.tsx` + `look-index.ts` (standalone 1920×1080 entry `EDU56-<id>`, overlays: channel mark, `เรื่องสมมุติ` pill, gauge mock, 64 px caption, optional guides).
- Render: `sh scripts/edu-series/ep56/long/render-looks.sh <version> [IDs]` (stills.mjs, one Chrome, `--gl=angle`). Final set **v5**: `out/edu56/looks/v5/`, archived to store `projects/edu/EDU/previews/ep56-w3-looks/` (11 files).
- Sheets: `out/edu56/looks/v5/sheet.png` (all 10, 480 px landscape tiles), `out/edu56/looks/v4/phone640.png` (640 px phone-landscape check), `out/edu56/looks/crops/sheet.png` (figure crops for the anatomy check, v2/v4 frames).
- Tool changes (scripts, not rules): `scripts/paint-bench.mjs --entry=<entry.ts>` (bench a standalone look entry), `scripts/stills.mjs` forwards browser lines starting `LOOK<nn>` to the log (measured anchors), `scripts/qa-sheet.sh --landscape` (16:9 tiles).

## SP56-1 framing (measured, v5 = v2 numbers unless noted; anchors from the rig, `grep LOOK56 out/logs/edu56-looks-v5.log`)

| Still | Measure | Mark | Result |
| --- | --- | --- | --- |
| SP-A-Z1 (SET02-A, Z1, Jo standing `J-STAND`) | Jo 686 px (y 188–875), face 176 px, head x 665; bubble Ø 981 px (y 50–1030); cup y 322–371 at x 1325 (brief estimate 1464, 354) | ≥ 600 / target 678; face ≥ 150 | **pass** |
| SP-A-Z4 (SET02-A, Z4 lamp, Jo seated P33 `J-SIT`) | Jo 425 px (y 444–870), face 174 px | seated ≥ 340, face ≥ 150 | **pass** |
| SP-B-Z3 (SET02-B, Z3, one glow creature) | bubble Ø 350 px at x 642; Jo 255 px, face 65 px; lanternfish 0.15 m at 3.6 m depth ≈ 55 px, hardly reads at 270/480 px | bubble ≥ 330 | **pass** (creature size: see finding 3) |
| Caption band y 860–1010, x 240–1680 | no face, cup or hero creature in it in any still; feet (y 875) and the bubble's lower rim are in it (allowed) | — | **pass** |
| Label pill + gauge readout at 640 px wide | read on LF56-01 (brightest, Z0 sky), SP-A-Z1 (Z1) and LF56-06 (darkest) | legible | **pass**; no EC02 box needed for the gauge on Z0 |

Findings and the framing fix:
1. **VD56-15 (fix within the owned module).** With the brass band at the equator (y 0) the SET02-A lens (eye 0.00) sees it edge-on as a straight bar at y 540: it crossed seated Jo's eyes (SP-A-Z4 v1–v4) and kneeling Jo's chin in SET04-B (LF56-06 v2–v4). The band now sits at **y −0.35** (`BAND_Y`, `bubble.ts`), the eyelet at (0.81, −0.35, 0.81) and the cup at (0.95, 0.03, 0.95) (string 0.39 m). It now reads as an ellipse round the sphere, crossing the knees/thighs, never a face. Brief and set plan updated (BRIEF-R2).
2. `cx: 420` centres the kit `ycam` for 1920 wide: Jo at x 665 as the brief's hand projection. No portrait constant used in the EP56 module except the kit `Subtitles` landscape base (44 px); `fall.ts` and `Shafts` were not used (episode washes instead), so B56-01 is reduced to: integrate the `cx` lens and decide caption constants (SP56-3).
3. SET02-B: a 0.15 m creature needs to be within about 2.5 m of the lens (≥ 80 px) or carried by its glow; B is the place for big creatures (whale, siphonophore, swarm). Scene-sheet note for W5.1.
4. No move of SET02-A to z 3.0 was needed (face 176 px ≥ 150).

## SP56-2 paint cost (`node scripts/paint-bench.mjs EDU56-<id> out/edu56/bench/<full|half>/<id> --frames=0 --runs=2 --entry=src/painted/edu56/look-index.ts`; logs `out/logs/edu56-bench-*.log`)

| Frame | paint ms (sceneJs + brushCalls) | still wall ms (incl. screenshot + PNG) | half size (`paintScale` 0.5) still wall |
| --- | --- | --- | --- |
| SP-A-Z1 | 57.6 (26.5 + 31.1) | 530 | 516 |
| SP-A-Z4 | 62.4 (29.4 + 33.0) | 524 | 529 |
| SP-B-Z3 | 69.2 (28.5 + 40.8) | 535 | 509 |
| LF56-05 (heaviest set) | 71.8 (30.8 + 41.0) | 525 | 540 |

Projection for the voice-locked 628.5 s (18,855 frames; brief used 17,200): at the still wall time ≈ 0.53 s/frame → **≈ 2.8 h** on one Chrome (upper bound; a video render skips the PNG export), paint alone ≈ 0.07 s/frame → ≈ 22 min. **Pass** against the 1.0 s/frame budget. Half size does not save wall time on stills (screenshot-bound; the draft cut scales the output, measured by `render.mjs --draft` at W5). Caveat: blockout-to-look grade; creature-heavy W5 shots (swarm, siphonophore) need a re-bench.

## Look frames (v5) and what each tested

LF56-01 boat Z0 · LF56-02 Z1 bubble + outfit look check · LF56-03 Z3 glass close + glow critter · LF56-04 Z4 lamp, red again · LF56-05 SET03 slope market · LF56-06 SET04 ending · LF56-07 SET05 section (Everest). Rounds: v1 all; v2 lamp-pool colour, face-squash marks, floor and slope values; v3 slope lens moved in, kneel arms; v4 pool opacity; v5 band to y −0.35, face ring removed.

Decisions taken in this pass (fast lane, shown at R2): SET03-A lens moved from (0.5, 2.0, 9.5) to (0.3, 1.9, 7.2) so the market reads (UT02); SET01-C eye 1.55 → 1.35 at the board's dolly end so the rail shows as the front layer; SET01 cooler moved to (−2.0, 0, 2.6) and the SET04 bag to (0.95, 0.4, −1.9) ("behind him" in SET04-B); SET04-B at its push end z 3.10; SET05 uses the light-arc hues lifted two value steps so the diagram is never a black field (UT03); the lamp pool is warm amber rings into the warm-white core (cream at low opacity read grey).
Thumbnails-first (Default) was not run as separate thumbnails: the three spike stills served as SET02 framing alternatives and the call budget went to the seven finished frames (recorded reason).

## Anatomy check (frames viewed: `out/edu56/looks/v5/sheet.png`, crops `out/edu56/looks/crops/sheet.png`)

- anatomy check: SP-A-Z1 JO: reads as a man standing on the floor disc, arms hanging; R arm: shoulder → elbow down → mitten beside the R hip; L arm the same on screen right; legs straight, feet planted on the disc with a contact shadow; weight on both feet; AN01–AN15 ok; sheet out/edu56/looks/v5/sheet.png
- anatomy check: SP-A-Z4 JO: reads as sitting on the floor hugging his knees (P33); arms round the shins, knees up, feet on the disc; weight on the seat; AN01–AN15 ok; AN18 n/a (floor hug-knees sit on a flat disc, brief: P33 card, not a chair sit); sheet out/edu56/looks/v5/sheet.png
- anatomy check: SP-B-Z3 JO: reads as a small standing figure, arms hanging (255 px, too small for a joint read); AN01–AN12 ok at this size; AN13–AN15 not judgeable at 255 px; sheet out/edu56/looks/v5/sheet.png
- anatomy check: LF56-01 JO: reads as a shocked man reaching toward the lens over the rail; R arm: shoulder → forearm foreshortened toward the lens → hand at the chest on screen left; L arm hangs on screen right (AN14 ok); AN01–AN06, AN09–AN15 ok; **AN07 open: the P16 `toCamera` mitten reads as a fist, the action line wants an open grabbing hand** (camera 1.7 m: mitten scale by UT14; Boss B56-04: open mitten or the Hands3D close-shot hand if the scene sheet moves the lens inside 1.5 m); sheet out/edu56/looks/crops/sheet.png
- anatomy check: LF56-02 JO: reads as standing relaxed, hands behind his head, elbows out (P23); both chains traced shoulder → elbow out → hand behind the head; legs straight, feet planted; AN01–AN15 ok; **open (staging, not anatomy): the board's "leaning back on the glass" is not staged (J-STAND is 1.1 m from the back glass); needs `new: lean-back` (B56-04) and Jo at about z −0.75**; sheet out/edu56/looks/crops/sheet.png
- anatomy check: LF56-03 JO (`new: face-squash` stand-in = P15 + glass contact rings): reads as a happy man with both palms up beside his face behind the glass; R arm: shoulder → elbow down → open palm at shoulder height on screen left, L mirrored on screen right; thumb check: R palm, fingers up → thumb screen right (toward the midline) ok; L palm → thumb screen left ok (kit P15 mittens, `mittenThumbSide`); AN01–AN15 ok; AN17 ok after v5 (the face ring that read as a mask is gone); **open: face and cheek are not flattened on the glass (rig has no squash face) — Boss B56-04**; sheet out/edu56/looks/crops/sheet.png
- anatomy check: LF56-04 JO: reads as hugging himself, crying with happiness (P42 + `crying`); arms crossed, hands on the opposite shoulders; tears leave the lower lids (rig landmarks, AN17 ok); AN01–AN15 ok; **open: "hugs the shirt" reads as hugging himself; the brief's `new: hug-shirt` (P42 arms + happy-crying face) matches this, the happy mouth is not there (`crying` mouth is open-sad)**; sheet out/edu56/looks/crops/sheet.png
- anatomy check: LF56-05 JO: reads as a small figure with both hands at the mouth (P12, disgusted); 475 px; AN01–AN12 ok; AN13–AN15 not judgeable at this size; sheet out/edu56/looks/v5/sheet.png
- anatomy check: LF56-06 JO: reads as kneeling upright on the floor disc holding a phone at the chest with both hands, screen toward us; R arm: shoulder → elbow back at the waist → hand on the phone's left edge; L mirrored; weight on both knees; thighs vertical, knees on the disc; AN01–AN15 ok (arms re-aimed by picture targets with `exact`, as the kit keeps standing arm targets under `fig.kneel` — kit note for Boss); hand line: JO RIGHT and LEFT hands, mitten, back of the hand, fingers up round the phone edges; thumb check ok at 540 px; **open: the front kneel reads close to a short stand at 270 px; at the push end the knees sit under the caption band**; sheet out/edu56/looks/crops/sheet.png

## Viewer check

Bundle built: `out/EDU-EP56-LONG/viewer-check/look/bundle.md` (7 looks, `sheet-01.png`). The critic run (fresh `film-apply`) and `viewer-check.py record` are the coordinator's; not run in this pass.

## For Boss (W5.2) and open items

- B56-01: integrate `lens56` (`cx: 420`) as the landscape lens; Long caption constants wait for SP56-3 (Editor).
- B56-02: harden `bubble.ts` (band at y −0.35, VD56-15; sheen arcs per shot; lamp pool colours lock at R2).
- B56-04: `face-squash` (flattened cheek/nose on the glass), `lean-back`, open grabbing mitten for P16, `hug-shirt` happy-crying mouth; kneel with chest-height arm targets (kit: pose arm targets do not follow `fig.kneel`).
- B56-05: zone grade keys as painted (`ZONES` in `column.ts`).
- B56-06: scavengers read only in close shots (SET03-B); SET02-B creatures must be big or near (finding 3).
- SP56-3 (Editor): caption size; the stills use 64 px outline, bottom edge y 1010.
