# EDU-EP56-LONG — W5.2 Boss batch A1, poses B56-04 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md) "Boss batches", "Cast and continuity", "Projection"), `EDU-EP56-BRIEF-R2` ([film-brief.md](../long/film-brief.md) "Cast" casting lines and action lines, B56-04), shot sheets C01-S01-SH03/SH05, C01-S02-SH02/SH07, C02-S02-SH02/SH03/SH04, C03-S01-SH03/SH04, C04-S01-SH05, C06-S05-SH05, C06-S06-SH08, A0 note [boss-w5-2-a0.md](boss-w5-2-a0.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Only `src/painted/edu56/poses56.ts` edited. Not committed (brief).

## Done: `poses56.ts` (existing-unintegrated: no shot file imports it yet; G batches do)

Every pose is a pure function of its inputs (shot-local `k` 0..1 included): seek-safe. Shape: `xxx56(place, opts) -> Posed56` (`pose`, `view`, `fig`, `faceState?`, `held?`, `over?`, `arms` check, `marks`, `world?`); paint with `paintPosed56(p, place, posed, {face, S, t?, tint?, shadow?, scale?}, log?, name?)`, which logs the `figure56` anchors plus `rShoulder`/`lShoulder`, the arm checks and the marks. `place = {c: YCam, def: CastDef, at: V3}`.

| Export | Shot(s), setup | What `k` does | Shot must |
| --- | --- | --- | --- |
| `openReach56(pl, {k, railY})` | C01-S01-SH03, SET01-C (LF56-01) | 0 both fists on the rail (f0) → 1 approved frame (RIGHT open palm out, LEFT fist on rail) | call `posed.over(p)` after `paintBoatRail` (fists over the rail) |
| `selfie56(pl, {k, phone?})` | C01-S01-SH05, SET01-C | 0 selfie arm up with the phone (f0) → 1 P10 at the chest (f44) | pass A2's magic-case painter as `phone` (default `phoneBack56`) |
| `pointDown56(pl, {k, aim?})` | C01-S02-SH02, SET01-C | 0 rest → 1 RIGHT arm points down-out over the rail (f79) | call `over` after the rail (the pointing hand) |
| `tieKnot56(pl, {knot, view, k})` | C01-S02-SH07, SET01-A (TOM) | knot pull: hands part 5 cm at k 0.5 | marks `rHand`/`lHand` for A2's string; `knot` = the eyelet world point |
| `palmGlass56(pl, {bubble: {o, R}, k})` | C01-S02-SH07, SET01-A (JO inside) | 0 rest → 1 RIGHT palm flat on the glass beside his head | call `over` after the glass front (palm print) |
| `faceSquash56(pl, {wall, k})` | C03-S01-SH04, SET02-G (LF56-03) | press amount (1 = approved frame) | figure, then `paintBubbleFront`, then `over` (contact line, fog, palms; Film's code moved here) |
| `holdHem56(pl, {k, lift, tee})` | C02-S02-SH02 (SET02-C, `lift: 0.25`), SH03 (SET02-A, `lift` 0 → 0.12 at f101) | 0 hands on the hem → 1 pulled 0.15 m forward | `tee` = the shot's `teeOf(...)` (the pulled panel uses it) |
| `hugShirt56(pl, {k})` | C04-S01-SH05, SET02-C (LF56-04) | 0 approved P42 → 1 tightened (f141) | face `crying` |
| `kneelDrop56(pl, {k, slump, quarter?})` | C02-S02-SH04 (SET02-A), C06-S05-SH05 (SET04-B) | 0 standing → 1 P34 kneel (`poseMix`), `slump` bows head | — |
| `kneelPhone56(pl, {screen?})` | C06-S06-SH08, SET04-B (LF56-06) | static (approved frame) | A7's `ไม่มีสัญญาณ` UI can be passed as `screen` |
| `pointBack56(pl, {aim, k})` | C03-S01-SH03, SET02-E | 0 rest → 1 RIGHT arm points at `aim` (back view) | `aim` = the one rectangular glow's world point |
| helpers | `ease56`, `faceCam56`, `faceTo56`, `local56`, `sphereHit56`, `REST56`, `HEM56`, `paintOpenHand56`, `paintPointHand56`, `phoneBack56`, types `Place56`, `Posed56`, `ArmCheck56`, `View56`, `PhonePainter56` | | |

**Arm method.** The new 3D poses solve each arm in world metres on `armBones(def)` from the shoulder the rig draws (lifted to world at the 3D shoulder's depth), so world contacts (eyelet, glass, hem) are hit exactly and the chain starts on the drawn shoulder (logged `rShoulder` = arm `sh` on every still; back view within 6 px). The approved look-frame arms (LF56-01, LF56-03, LF56-06) keep Film's picture numbers; where a segment was longer than its bone the elbow is re-solved (`fit2`) with the hand kept in place.

**Decisions (recorded, value nearest the sheet).**
- **Rig heights, not real-body numbers.** Jo's card (`man-spiky`, 1.72 m, 4 heads) has the shoulder at 1.20 m, hip 0.72 m, bones 0.282 + 0.241 m; Tom 1.26 m, bones 0.297 + 0.253 m. The brief's 0.95 m hem and 1.25 m chest are real-body heights: the hem is `HEM56` = hip + 0.06 = 0.78 m, the P10 phone 1.05–1.08 m, the palm on the glass 0.22 m above the shoulder. Tom's eyelet stays 1.20 m (his shoulder height: inside reach).
- **SET02-C hold-hem needs `lift: 0.25`**: at the brief's hem height the fists sit at y 1086 (off frame); with the lift they are at y 984 (inside the caption band, allowed for hands). Film record: the hands pull the hem forward and up to look at it.
- **Point-down** aims 1.3 m ahead, 1.1 m to his right, 0.35 m above the deck: straight down-forward read as a hanging arm behind the rail in the front view (v1/v2), so the arm runs down-out about 27° and the pointing hand is painted over the rail.
- **Palm on glass (SH07)**: the palm beside the head (0.3 m right, 0.22 m above the shoulder) so it does not cover his face; the stand-in needed Jo 0.5 m off the bubble centre toward the lens (glass within reach). A2/G02 place Jo near the front glass in SET01-A.
- **P05 back view check (C03-S01-SH03):** `P05 point_side` exists front and profile and the back view mirrors front targets (`back.ts`), but P05 points with the **LEFT** arm; the board wants the RIGHT arm, so use `pointBack56` (not P05, no fallback to P01 needed).
- **Front kneel** (C02-S02-SH04, C06-S05-SH05) reads as kneeling at the board's setups (thighs foreshortened, knee discs on the floor, hands on the thighs; sheet below). The optional `quarter` view shows the soles but turns the crying face (tears render as one slanted stroke), so the default is front as the sheets ask.
- **Hands**: all mittens (UT14, figure scale). The C02-S02-SH02 sheet names `Hands3D` for both hands; at SET02-C the hands are 1.7–1.85 m from the lens (hand-drawing s.4: mitten beyond 1.5 m). `holdHem56` returns `world.rWrist/rElbow/lWrist/lElbow` so G04 can attach `Hands3D` if Film keeps the call (change request 2).

## Verification

- `npx tsc --noEmit`: no errors in `src/painted/edu56`. `npx eslint src/painted/edu56/poses56.ts`: clean.
- Stills: QA entry `out/edu56/a1/entry.tsx` (cache, untracked; real setups SET01-C, SET02-A/C/E/G, SET04-B; SET01-A is a stand-in `lens56(0.2, 1.35, -2.4, 180)` with the bubble at (-0.6, 1.55, 1.2), eyelet (0.548, 1.2, 1.2), Tom at (1.05, 0, 1.2): A2 owns the real SET01-A). Rendered on one Chrome via `scripts/stills.mjs --gl=angle`, 5 steps per motion (k 0, .25, .5, .75, 1); log `out/logs/edu56-a1-v5.log` (`LOOK56A1` lines: anchors, arm ratios, marks).
- Arm ratio (longest segment / its bone at that depth, AN04 passes at ≤ 1.05), v4/v5: OR 0.92–1.00; SF 0.92–1.05 (LEFT at rest 1.048 at k 0); PD 0.96–1.05; TK Tom 1.00, Jo 0.59 (foreshortened toward the lens); HC 0.89–1.037; HA 0.86–0.98; HG 0.985–1.017; PB 0.89–1.01; FS 1.00; KP 1.00. Before the fit the approved frames measured LF56-01 RIGHT 1.119, LF56-06 RIGHT 1.267 / LEFT 1.155, LF56-03 1.046 / 1.061 against `armBones` (the rig draws `BONE` 0.26).

## Evidence (sheets viewed)

`out/edu56/a1/sheets/`: `v5-OR.png`, `v5-SF.png`, `v5-PD.png`, `v5-TK-KA.png`, `v5-PB-HC.png` (motion steps), `v4-a.png` (contact frames), `v4-crops1..3.png` (contact crops), `v3-kneel.png`, `v3-crops-kneel.png`, `v5-hands.png`, `v5-hands2.png` (2x hand crops). Stills `out/edu56/a1/v5/`. Filed in the store: `projects/edu/EDU/previews/` (same file names; `store.py archive` flattens the folder).

## Anatomy check (stills on stand-in or real setups; the G batches re-check in the plates)

- anatomy check: C01-S01-SH03 JO: reads as leaning on the rail, then throwing his right palm out beside his face; R arm: shoulder → elbow out-low → open palm up-left beside the head; L arm: shoulder → elbow down → fist on the rail top; legs behind the rail; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v5-OR.png
- anatomy check: C01-S01-SH05 JO: reads as holding a phone up for a selfie, then holding it at his chest; R arm: shoulder → elbow out → fist round the phone above head height → at the chest; L arm: hangs → fist on the phone's lower edge; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v5-SF.png
- anatomy check: C01-S02-SH02 JO: reads as pointing down over the rail; R arm: shoulder → elbow soft → pointing hand at the rail top, finger down-left; L arm at rest; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v5-PD.png
- anatomy check: C01-S02-SH07 TOM: reads as leaning in, tying at the bubble's band; R (near) arm: shoulder → elbow down → fist at the eyelet; L (far) arm: same, overlapped; legs straight, feet planted with shadow; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v5-TK-KA.png (stand-in SET01-A)
- anatomy check: C01-S02-SH07 JO: reads as a palm pressed on the glass beside his head; R arm: shoulder → elbow down-out → open palm up, toward the lens (foreshortened, ratio 0.59); L arm at rest; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v4-crops2.png (stand-in SET01-A)
- anatomy check: C03-S01-SH04 JO: reads as leaning into the glass, face and both palms on it; R (near) arm: shoulder → elbow down → flat palm on the wall, fingers up; L (far) arm: same, higher; weight on both feet, leaning 0.2 rad; AN01–AN15 ok; AN17 open: the pressed-cheek patch (`chew` + wash) is faint at 901 px figure height; sheet out/edu56/a1/sheets/v4-crops3.png
- anatomy check: C02-S02-SH02/SH03 JO: reads as pulling his tee hem forward and looking down at it; R and L arms: shoulder → elbow at the waist → pinch fist on the hem; weight on both feet; AN01–AN15 ok; sheets out/edu56/a1/sheets/v5-PB-HC.png, v4-crops2.png
- anatomy check: C04-S01-SH05 JO: reads as hugging himself, crying (kit P42); arms cross the chest, hands on the opposite shoulders; AN01–AN15 ok; sheet out/edu56/a1/sheets/v3-crops-kneel.png
- anatomy check: C02-S02-SH04 / C06-S05-SH05 JO: reads as dropping from standing to kneeling, head bowed; legs: hip → knee forward → shin under the thigh (front: foreshortened, knees on the floor); hands on the thighs; weight on the knees; AN01–AN15 ok; sheets out/edu56/a1/sheets/v5-TK-KA.png, v3-kneel.png
- anatomy check: C06-S06-SH08 JO: reads as kneeling side-on holding the phone out to us; R (near) arm: shoulder → elbow down by the ribs → hand under the phone; L (far) arm to the thigh; shins back on the floor; weight on the knees; AN01–AN15 ok; sheet out/edu56/a1/sheets/v4-crops3.png
- anatomy check: C03-S01-SH03 JO: reads as seen from behind pointing up-right at the glow; R arm (screen right): shoulder → elbow out → pointing hand at the glow; L arm at rest; weight on both feet; AN01–AN15 ok; sheet out/edu56/a1/sheets/v5-PB-HC.png

Thumb check (hand-drawing s.7; `mittenThumbSide` in code, picture in `v5-hands.png`, `v5-hands2.png`): JO RIGHT open palm, fingers up-left (SH03): thumb screen right ok; JO RIGHT palm on glass, fingers up (SH07): thumb screen right ok; JO RIGHT fist on the phone, back (SH05): grooves on the phone, thumb hidden ok; JO RIGHT pointing hand, back (SH02, SH03 back view): finger on the thumb edge, finger toward the aim ok; JO pinch fists, back (hem): knuckles to the lens ok; TOM fists at the eyelet: knuckles up, thumbs not legible at figure scale (mitten, UT14). Arm check: every arm `attached ok` (arm `sh` = rig `rShoulder`), max ratio 1.048.

## Change requests (not applied; other owners)

1. **Film (record):** SET02-C C02-S02-SH02 hold-hem needs `lift: 0.25` (hands pull the hem up as well as forward) to keep the fists in frame; brief heights 0.95 m / 1.25 m are real-body numbers, the card uses `HEM56` 0.78 m and a 1.05 m phone.
2. **Film:** C02-S02-SH02 names `Hands3D` for both hands; the hands are 1.7–1.85 m from SET02-C (mitten distance per hand-drawing s.4). Confirm mitten, or G04 attaches `Hands3D` from `world`.
3. **Film (record):** C03-S01-SH03 "P05 back view": P05 points with the LEFT arm; the RIGHT point is `pointBack56`. The approved LF56-01/03/06 arms were re-fit to `armBones` (hands unchanged); a re-render of the look frames with `poses56` would differ slightly at the elbows (look.tsx is Film's and still draws its own numbers).
4. **A2 / G02:** SET01-A must place Jo within 0.5 m of the front glass for `palmGlass56`, and put the band eyelet at 1.20 m above the deck for Tom (bubble centre 1.55 m), or pass the real eyelet (Tom's reach is 0.55 m from his 1.26 m shoulder).
5. **Coordinator (context map):** the A0 line already names `poses56.ts`; add "A1 poses (`*56` pose builders, `paintPosed56`)" when merging. Kit intake W8.4 candidates (KIT-P01): `paintPointHand56` (no pointing mitten in the kit), `fit2`/`solve` world-arm-from-drawn-shoulder, `hold-hem`, `selfie-arm`, `tie-knot`, `point-back`.

## Not done / limitations

- No shot file uses these poses yet (G batches); SET01-A is a stand-in camera. No Studio scrub or video render (A batch). Plates by G re-run the anatomy check in their own light, tint and caption.
- AN17 cheek patch on face-squash is faint; the `chew` bulge carries most of it.
