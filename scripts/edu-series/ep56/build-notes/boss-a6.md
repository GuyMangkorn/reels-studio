# EDU-EP56-LONG — W5.2 Boss batch A6, creatures C05–C06 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ("Boss batches" A6, shot sheets of G10–G13), `EDU-EP56-BRIEF-R2` B56-06, [A0](boss-w5-2-a0.md), [A3](boss-a3.md). File: `src/painted/edu56/creatures-c0506.ts` only. Status: `exists-unintegrated` (no shot file uses it yet; G10–G13 do). Not committed.

## References (filed before design, UT10 / AQ06)

Store `projects/edu/EDU/references/edu56/2026-11-30_a6-<name>.<ext>` + `.json` sidecar (source, author, licence, purpose), all Wikimedia Commons: `marine-snow` (NOAA, PD), `hagfish` (Myxine glutinosa, PD), `squat-lobster-munidopsis` (PD), `bone-worm-osedax` (Osedax roseus, CC BY 2.0), `bone-worm-osedax-roots` (Rouse et al. 2018, Zootaxa fig. 4), `snailfish-pseudoliparis` (Gerringer et al., CC BY 3.0), `amphipod-hirondellea` (CC BY-SA 2.5), `xenophyophore` (NOAA, PD). Design reference only, not on screen.

## API for the G batches

| Export | Use (shot) |
| --- | --- |
| `paintSnow(p, c, t, {field, n, density, fall, lamp, reach, size, minPx, S})` → `{drawn, lit}`; `SNOW_FIELD.A/B/C/D/B_POOL`, `SnowField` (`layer` back/front) | C05-S01-SH03 (B + B_POOL, ramp `density` 0→1 by f34), SH05 (D, n 90), C05-S02 (A/B/C/D). Paint `layer:'back'` before the bubble, `'front'` after. `fall` 0.05 m/s down (picture direction) |
| `paintSnowClump(p, c, at, size, {t, k, S})` → `{at, r}` | the f85 pellet clump of C05-S01-SH05: `unproject(c, [x,y], 0.3)`, size 0.022 → r 48 px |
| `paintHagfish(p, c, at, len, {dir, t, ang, lit, S})`, `paintSquatLobster(p, c, at, len, {tilt, ...})` | near-camera scavengers (SET03-C over the skull, extra life in SET03-A). A3's `paintSlope`/`paintSlopeFore` keep their own approved ones |
| `wormSpots(o)`, `paintBoneWorms(p, c, {n, span, t, hero, tube, S})` → `{crowns, hero:{base, crown, tube}}` | C05-S03-SH05/07/08 on `paintBoneClose`; worms rooted at A3's `boneTop(u)`, hero u 0.47 |
| `paintRootCutaway(p, c, {win, open, bacteria, t})` → `{window, bulbs}` | SH05 f165 `open` 0→1 (paint after `paintBoneClose`, before the worms) |
| `paintRootInset(p, at, r, {from, open, bacteria, t})` | SH07 "roots with bacteria dots, f76 pulse": the read at 640 px (bench: at (1380, 360), r 300, `from` = hero base) |
| `paintTubeInset(p, at, r, {from, open, males, t})` | SH08 f105 `males` 0→1; `from` = centre of `hero.tube` (bench: at (1460, 330), r 250) |
| `paintSnailfish(p, c, at, len, {dir, t, lit})`, `SNAILFISH_B.at(u)/len/lit` | C06-S01-SH05: off frame at f0, in by f49 (114 px long at f49) |
| `paintAmphipodPx(p, at, lenPx, {dir, ang, t, chew, step, lit})` → `{mouth, head}`, `paintAmphipod(p, c, at, len, ...)`, `amphipodAt(mouth, lenPx, dir, ang)` | C06-S02-SH03: `amphipodAt(paintTwig(...).chew, 130, -1, 0.15)`, `chew: 1` from f~100 |
| `paintAmphipodsOnGlass(p, c, t, {n, land, box, ref, len, lit})` → `{landed, drawn}`, `glassAt`, `GLASS_BOX_C` | C06-S02-SH01, `land` [0.8, 3.0] s; paint after `paintBubbleFront` |
| `paintAmphipodSwarm(p, c, t, {n, leave, len, layer})` | C06-S02-SH05, `leave` [0, 0.9] s: 86 members at f0, 0 at f27 |
| `paintXeno(p, c, at, size, {lit})` → `{base, top, h, w}` | C06-S03-SH01/02 with `paintFloor(..., {mound: false})` |

Seeds 61000–64999. All pure functions of position and `t` (seek-safe); all creature motion is authored here.

## Measured (bench, 1920×1080)

- C05-S01-SH05 f85: clump r 48 px at (1100, 360); 49 flakes on screen, all in the lamp. C05-S01-SH03 f34 with field `B` only: 100 flakes drawn, 1 lit → `B_POOL` added (not rendered yet).
- C05-S03-SH05 f178: 29 worms, 60 root bulbs in the window. SH08 f105: hero tube box (791–841, 568–615).
- C06-S01-SH05 f49: snailfish 114 px long, at y 377 (clear of the band).
- C06-S02-SH01 f71: 5 landed / 6 drawn; each about 45 px long from SET02-C (lens 1.45 m from the glass).
- C06-S03-SH01 f58: mound (d 2.4, 0.10 m) 58 × 34 px; SH02 end (cam z 2.1): 87 × 51 px, base y 843 (17 px above the band).

## Findings and change requests

1. **Film, C06-S02-SH01** (SET02-C): 4–5 cm amphipods read about 45 px at the glass (15 px at 640 wide). Option rendered `AMPH-C1-CLOSE`: lens at z 1.6→1.5 (0.55 m from the glass): 8 landed, about 110 px each, reads clearly.
2. **Film, C06-S03-SH01/02** (SET04-C, eye 0.35): a 0.10 m mound with its base above the caption band is at most about 90 px wide. Option `XENO-LOW` (eye 0.20, mound 0.9 m away): 144 × 85 px, base y 829. "Closest read" at about 260 px needs eye about 0.10 and 0.5 m.
3. **Film, C05-S01** snow direction: the bubble sinks at 0.25 m/s, so real snow (about 0.001 m/s) would rise past the glass. The module follows the sheet ("drift down", `fall` 0.05); `fall: -0.2` gives the physical read.
4. **Film, size records**: picture-stage enlargements: bone worms 2.8–4.5 cm (hero 5 cm; real about 1–3 cm), dwarf males drawn in the inset (real under 1 mm), snow flakes at least 2.4 px radius.
5. **Coordinator**: context map line for A6 (`creatures-c0506.ts`: snow, scavengers, bone worms + cut-away + insets, snailfish, amphipods, xenophyophore). The module imports `unproject` from `creatures-c0203.ts` (A4): A4 keeps that name.

## Open (limitations)

- C05-S01-SH05 hero clump: its embedded pellets can still read as a small face/figure at 400 px tiles (v3). G10's first frame check decides; the fix is fewer pellets or a larger `size`.
- `SNOW_FIELD.B_POOL` and the final clump wisps were changed after the last render of those shots (B_POOL never rendered).
- Squat lobster reads as an orange long-clawed crustacean at the close bench; not yet seen in a SET03 setup.
- No Jo in any bench frame (the SH03 hand-size read is G12's). No Studio scrub, no video render; `npm test` not run.

## Verification

- `npx tsc --noEmit`: no errors in `creatures-c0506.ts`; `eslint` clean.
- Bench (not committed): `out/edu56/a6-bench/bench.tsx`, renders v1 → v3 on one Chrome (`scripts/stills.mjs --gl=angle`), logs `out/logs/a6-bench-v{1,2,3}.log` (`LOOK56 A6-*`).
- Fixes v1 → v2/v3: washes over near-black read teal (snailfish fins, lobster shadow, snow): changed to fills mixed toward the water; snow minimum size and dim floor; clump pellets that read as a face; mound redrawn as a dome with ruffled ridges (v1 read as stacked blocks); worms 1.5× larger; males redrawn as tiny worms (v1 read as eyes); root inset added.
- Evidence sheets (viewed): `out/qa/edu56/a6/EDU56-A6_creatures.png` (24 frames, shot frames above), `out/qa/edu56/a6/EDU56-A6_close.png` (every creature large), `out/qa/edu56/a6/EDU56-A6_chew.png` (C06-S02-SH03 f107).

## Anatomy check (creatures; AQ01–AQ05 are four-legged rules, N/A to fish, worms and crustaceans)

- anatomy check: C05-S01-SH05 marine-snow clump: reads as a pale ragged clump with dark specks drifting; AQ06 ok (`a6-marine-snow`); open: pellets can read as a face at tile size; sheet out/qa/edu56/a6/EDU56-A6_creatures.png
- anatomy check: C05-S03-SH05/SH07 bone worms: read as red-plumed tubes standing on the bone, roots as green bulbs inside; AQ06 ok (`a6-bone-worm-osedax`, `-roots`); sheet out/qa/edu56/a6/EDU56-A6_creatures.png
- anatomy check: C05-S03-SH08 dwarf males: read as tiny pale worms in a gel tube; AQ06 ok; sheet out/qa/edu56/a6/EDU56-A6_creatures.png
- anatomy check: bench hagfish: reads as a pink eel with barbels and pore row, tail-led wave; AQ06 ok (`a6-hagfish`); sheet out/qa/edu56/a6/EDU56-A6_close.png
- anatomy check: bench squat lobster: reads as an orange crustacean with two long claws forward and six walking legs; AQ06 ok (`a6-squat-lobster-munidopsis`); sheet out/qa/edu56/a6/EDU56-A6_close.png
- anatomy check: C06-S01-SH05 snailfish: reads as a pale pink big-headed fish swimming right, fins into the tail; AQ06 ok (`a6-snailfish-pseudoliparis`); sheet out/qa/edu56/a6/EDU56-A6_creatures.png
- anatomy check: C06-S02-SH01/SH03/SH05 amphipods: read as pale curled shrimp-like animals with antennae and legs, on the glass and chewing the twig; AQ06 ok (`a6-amphipod-hirondellea`); sheets out/qa/edu56/a6/EDU56-A6_creatures.png, out/qa/edu56/a6/EDU56-A6_chew.png
- anatomy check: C06-S03 xenophyophore: reads as a grey gritty ruffled mound with holes on the ooze; AQ06 ok (`a6-xenophyophore`); sheet out/qa/edu56/a6/EDU56-A6_creatures.png
