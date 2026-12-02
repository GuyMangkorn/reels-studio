# EDU-EP56-LONG — W5.2 Boss batch A4, creatures C02–C03 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md) "Boss batches" A4, shot blocks C02-S02-SH06, C03-S01-SH02..SH05, C03-S02-SH01..SH06, C03-S03-SH01..SH04), `EDU-EP56-BRIEF-R2` ([film-brief.md](../long/film-brief.md) B56-06, SET02 setups, SP56 results "SET02-B creatures"), [A0 notes](boss-w5-2-a0.md), [user-taste](../../../../docs/user-taste.md) UT02, UT10, UT11. Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Only `src/painted/edu56/creatures-c0203.ts` and this note were edited. Not committed (brief).

## References (filed before design; UT10, AQ06)

Store folder `projects/edu/EDU/references/edu56/`, each image with a `.json` sidecar (source URL, author, licence, use "design reference only", limitations):

| Creature | File `2026-11-30_a4-…` | Species, licence |
| --- | --- | --- |
| reef fish orange | `reef-orange-anthias.jpg` | sea goldie *Pseudanthias squamipinnis*, CC BY-SA 4.0 |
| reef fish yellow | `reef-yellow-tang.jpg` | yellow tang *Zebrasoma flavescens*, CC BY-SA 3.0 |
| reef fish green | `reef-green-chromis.jpg` | blue-green chromis *Chromis viridis*, CC BY-SA 3.0 |
| lanternfish, glow critters | `lanternfish.jpg` | *Myctophum punctatum* plate, public domain |
| barreleye | `barreleye.png` | *Macropinna microstoma* illustration, CC BY 4.0 (a dead-specimen photo was rejected: dome collapsed) |
| siphonophore chain | `siphonophore-praya.jpg` | *Praya dubia* in situ, CC BY 4.0 |
| siphonophore close parts | `siphonophore-apolemia.jpg` | *Apolemia* sp., CC BY 4.0 |
| swarm | `krill.jpg` | northern krill *Meganyctiphanes norvegica*, CC BY-SA 3.0 |
| whale comparison line | `blue-whale.png` | blue whale size plate, CC0 |

## Exported API (`creatures-c0203.ts`; for G04, G05, G06)

Every painter is a pure function of world position and `t` (no state, `h01` hashes; seek-safe). `S` is the seed base.

- `paintFish(p, c, at, len, col, dir = 1, S = 56700, kind?, t = 0)` — Film's name and leading signature kept (look.tsx LF56-02); species picked from the colour, now returns `{nose, eye, px} | null`.
- `paintReefFish(p, c, at, len, {kind, col?, dir?, t?, phase?, S?})`, `ReefKind`, `REEF_KIND` (orange anthias, yellow tang, green chromis). Pass `col: drained(name, step)` (column.ts) for L031; the whole fish drains.
- `REEF_TRIO_B` — C02-S02-SH06 default staging for SET02-B: `{name, kind, len, at(t), phase}` × 3, 1.1–1.4 m from the lens, nose x about 1100–1500 px, y 370–790, 186–213 px long, drifting right with the truck. Measured (bench `REEF-B`, f0/f40/f110/f173).
- `paintCritter(p, c, at, size, S = 56800, blink = 1)` — unchanged (approved LF56-03). New `blinkAt(t, times)` gives the `blink` input (shut 0.2 s around each time; SH04 f123, f133).
- `paintLanternfish(p, c, at, len, dir = 1, S = 56900, t = 0, ang = 0, glow = '#6ff3ff', k = 1)` — signature extended at the end only. Redrawn from the reference (blunt head, big eye, belly photophore rows, adipose fin, forked tail); detail by size: < 10 px one glow, < 34 px sliver + three lights, else the whole fish.
- `paintGlowField(p, c, t, {n?, field?, len?, rise?, flash?, S?})` → `{drawn, animals}`; `GlowFlash = {at, group?: 'cyan'|'green'|'all', dur?, sweep?}`. `GLOW_FIELD_B` (creature room right of the bubble) and `GLOW_FIELD_B_ALL` (whole frame). SH02: `flash: [{at: 81/30, group: 'cyan'}, {at: 298/30, group: 'green'}]`; SH05: `[{at: 52/30, sweep: 0.12}]`.
- `paintBarreleye(p, c, at, len, {dir?, look?, t?, S?})` → `{snout, dome: [x, y, r], eyes, px}`; `look` 0 forward-up (rest), 1 straight up (SH01 f138 up, f158 back).
- `paintSiphonophore(p, c, head, {dir?, length? = 40, spacing? = 0.35, stem? = 0.03, t?, pulse?, curl?, bells?, S?})` → `{head, parts}`; draws only on-screen parts, far parts as glows. Close SH06: `spacing: 0.15`; default `curl` alternates parts.
- `paintWhaleOutline(p, c, at, {len? = 25, draw? 0..1, dir?, S?, col?})` → `{snout, fluke}` — C03-S02-SH04 dashed picture-stage line, drawn on from the snout (`draw = (f - 58) / 18`).
- `paintSwarm(p, c, t, {n? = 260, field?, rise? = 1.2, density?, streak?, fish?, S?})` → `{drawn, animals}`; `SWARM_FIELD_B`, `SWARM_FIELD_HL`. Near members draw as krill or lanternfish nosing up on screen, far ones as glows with a short streak. Ramp `density` 0.3 → 1 for SH01.
- Shared: `unproject(c, [sx, sy], d)` (inverse of `camPoint`), `Field = {ref, x, y, d, layer?}`. Fields are placed in the picture of the shot-start camera `ref`, depth log-uniform; call twice with `layer: 'back'` (before `paintBubbleBack`) and `'front'` (after `paintBubbleFront`) so animals pass behind and in front of the bubble.

## Size decisions (W5.1 rule: in SET02-B small animals within 2.5 m of the lens or glows)

- Reef trio 0.18–0.20 m at 1.1–1.4 m from the lens: 186–213 px (bench `REEF-B`).
- Glow field: 13–20 critters per frame read as fish (>= 34 px), the rest as lights (bench `GLOW-B` log: f0 44+11 drawn, 18 animals; f300 34+13, 13 animals).
- Barreleye 0.15 m at z 1.75 (0.8 m from the SET02-C lens): 244 px. At the brief's z 1.25–1.45 it is about 165–190 px. `estimated`; G06 measures with Jo in frame.
- Swarm SET02-HL f135: 185 drawn, 90 read as animals; SET02-B f85: 232 drawn, 96 animals.

## Verification

- `npx tsc --noEmit`: 0 errors outside `tests/` (`out/logs/a4-tsc.log`); `npx eslint src/painted/edu56/creatures-c0203.ts`: clean; `scripts/context-map.py`: 649 modules, 0 uncovered.
- Bench stills on one Chrome (`--gl=angle`) through a cache-only entry `out/a4-bench/bench.tsx` (not committed): each creature in its board setup and camera move, 23 frames, requested out of order, logged as `LOOK56 A4-<id>@<frame>` in `out/logs/a4-bench-v5.log`. Rounds: v1 (fish small and over the bubble, lights and swarm specks, stem a pipe, bells read as goggles), v2–v4 fixes, v5 final.
- Evidence sheet (viewed): `out/qa/edu56/a4/creatures_a4_sheet.png`, 4×4, row by row: REEF-B f0, f110, f173 · REEF-CLOSE · GLOW-B f0, f84, f300 · GLOW-B5 f64 · BARREL-C f48, f145 · SIPH-B f33 · SIPH-WHALE f76 · SIPH-CLOSE f132, f158 · SWARM-HL f135 · SWARM-B f85. Frames `out/a4-bench/v5/`. Full-resolution crops: `out/a4-bench/sheet-v4.png` (barreleye eyes forward/up, siphonophore close), `out/a4-bench/crop-swarm-v3.png`.
- Look frames re-rendered (`CAPTION=0 render-looks.sh a4 LF56-02 LF56-03 SP-B-Z3`, `out/edu56/looks/a4/`, sheet `out/a4-bench/looks-a4.png`, viewed): LF56-03 critter anchor (1376, 426) as before, picture unchanged; LF56-02 fish now species shapes at Film's placement; SP-B-Z3 lanternfish at Film's placement.
- Not done: no shot file used them yet (G04–G06); no Studio scrub; no video render. Seek safety is by construction (pure functions of `t`), not measured on a shot.

## Anatomy check (animals; none is four-legged, so AQ01–AQ05 are N/A; no person posed)

- `anatomy check: bench REEF-B/REEF-CLOSE reef fish ×3: reads as orange slim fish with lyre tail, yellow tall disc fish with snout, green oval fish with forked tail, swimming right, tail beating; AQ06 ok (refs reef-orange-anthias, reef-yellow-tang, reef-green-chromis); AQ01–AQ05 N/A (no legs); sheet out/qa/edu56/a4/creatures_a4_sheet.png`
- `anatomy check: bench GLOW-B/SWARM lanternfish: reads as small dark fish with big eye and belly lights, nosing up in the swarm; AQ06 ok (ref lanternfish); AQ01–AQ05 N/A; sheet out/qa/edu56/a4/creatures_a4_sheet.png`
- `anatomy check: bench BARREL-C barreleye: reads as brown fish with a clear dome on its head, green tube eyes inside turning from forward to up, two nostril dots at the snout, wide fin; AQ06 ok (ref barreleye); AQ01–AQ05 N/A; sheet out/a4-bench/sheet-v4.png`
- `anatomy check: bench SIPH-* siphonophore: reads as two clear bells leading a thin clear stem with repeating pale polyps, red tips and dangling tentacles that curl in turns; AQ06 ok (refs siphonophore-praya, siphonophore-apolemia); AQ01–AQ05 N/A; sheet out/qa/edu56/a4/creatures_a4_sheet.png`
- `anatomy check: bench SWARM krill: reads as curved clear shrimp with red gut, antennae and blue lights, nosing up; AQ06 ok (ref krill); AQ01–AQ05 N/A; sheet out/a4-bench/crop-swarm-v3.png`
- The critter (Film's approved LF56-03 design) is unchanged; its record stays Film's.

## Sound

N/A for A4: no shared sound field or contact sound is needed; the creature cues (`C02-S02-SH06-a/b/c`, glow chimes) are Ton's per the board.

## Change requests (not applied: outside A4's files)

1. **Film (LF56-02, SP-B-Z3):** the look frames place 0.2 m reef fish 6–7 m from the SET02-A lens (about 35 px) and the SP-B-Z3 lanternfish 3.6 m out (about 55 px); both are under the W5.1 size rule. G04 should use `REEF_TRIO_B`-style distances where fish are a story beat; Film to note whether LF56-02's fish are background only.
2. **Film (C03-S02-SH01):** barreleye at z 1.25–1.45 is 165–190 px; the bench used z 1.75 (244 px) so the dome and eyes read (UT02). Film records the depth G06 should use.
3. **Film (C03-S02-SH04):** A4 added `paintWhaleOutline` (dashed pale 25 m blue whale from the CC0 size plate). It is a picture-stage line, not a creature; Film confirms the look or names another owner.
4. **Coordinator:** add this note to the episode sub-map line ([context-map-episodes.md](../../../../docs/context-map-episodes.md)); the A0 line already names `creatures-c0203.ts`.
5. **G05:** the SH02 group flash at 270 px tile reads as "more lights on" rather than a clear wave; if the 640 px check fails, lengthen `dur` or raise `n` in the shot.
