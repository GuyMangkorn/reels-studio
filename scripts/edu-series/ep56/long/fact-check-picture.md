# EDU-EP56-LONG — picture fact-check: depth gauge and SET05 section

- Revision `EDU-EP56-PICTURECHECK-R1`, Boat, 2026-11-30. Bounded: the on-screen gauge numbers and the SET05 diagram contents.
- Checked against: [research.md](../research.md) `EDU-EP56-RESEARCH-R1`, [fact-check.md](fact-check.md), `EDU-EP56-BOARD-R2` (gauge keys, shot sheets), `EDU-EP56-BRIEF-R2`, [boss-a7.md](../build-notes/boss-a7.md), `ui56.tsx`, `shots56.ts`, `set-section.ts`, `props-top.ts` (uncommitted files on `claude/video-clip-ideas-cbed06`).
- Pictures viewed: Boss A2 plate sheet `out/qa/edu56/a2/a2-evidence_sheet.png` (QA test compositions). **All 16 SET05 shot files are still stubs**, so no final SET05 shot or its animation has been checked. Gauge-against-creature timing is calculated from the keys and shot ranges, not viewed in a render.

## Verdict

**`revision-required`: one `must-fix` (M1, gauge keys).** The change is data only: no script, voice or timing change. Everything else is `optional`. Built SET05 shots need a frame recheck.

## Findings

### M1 — `must-fix`: the snailfish is on screen at depths where no fish has been found

- Keys run 8,000 (f14341) to 10,800 (f15851), about 1.85 m per frame.
- C06-S01-SH05 `[14337, 14554)`: fish swims past while the readout climbs 8,000 to about 8,395 m.
- C06-S01-SH06 `[14554, 14754)`: the diagram draws the fish limit at 8.2 km, "below stays empty", while the readout shows about 8,395 to 8,766 m.
- C06-S01-SH07 `[14754, 14854)`: the fish is still leaving frame at about **8,770 to 8,950 m**.
- Evidence: F017 (SRC018–SRC020): deepest filmed fish 8,336 m (Izu-Ogasawara), about 8,178 m in the Mariana, predicted limit 8,200–8,400 m. The picture contradicts L104–L105 and the 8.2 km line.
- **Fix:** add the key `[14854, 8200]` in both `GAUGE_HUD_KEYS56` (`ui56.tsx`) and `GAUGE_KEYS56` (`shots56.ts`), and in the storyboard "Gauge keys". The readout then shows 8,000–8,083 in SH05, 8,083–8,160 in SH06 and ends SH07 at 8,200. The roll to the floor starts at SH07's end.

### Optional

| ID | Where | Problem | Concrete fix |
| --- | --- | --- | --- |
| O1 | Gauge, C06-S03-SH01/02 (xenophyophore) | Readout about 10,800–10,860 m. The deepest record is 10,641 m, Sirena Deep, not Challenger Deep (SRC024, SRC107). The narration "ลึกกว่าสิบกิโล" is correct | With M1, use keys `[14341, 8000], [14854, 8200], [15847, 10600], [16184, 10600], [16432, 10900]`, dropping `[15851, 10800]` |
| O2 | Gauge, C03-S02-SH01 (barreleye) `[5304, 5505)` | Readout about 400–450 m; MBARI gives 460–800 m (re-opened) | Add key `[5304, 500]` in both arrays |
| O3 | SET03, C05-S03-SH03 (L094) at about 5.0–5.8 km | "A hagfish knot" and crabs. `unverified`: two searches found no hagfish or crab record at this depth (the deepest hagfish figure returned was about 2,900 m, tentative). This does not show they are absent | Replace hagfish with rattail (grenadier) fish; keep only small squat-lobster-like forms or amphipods for the crowd. Or keep as declared staging |
| O4 | SET05 floor profile (`floor` in `set-section.ts`) | The left side starts as a **continental shelf at 150–200 m** with a 3 km slope. Challenger Deep is open ocean; the boat is "over open Pacific". The C04 head slice (0.5–2 km) shows a rock wall beside Jo, and the C02/C03 slices show seabed near 150–300 m | Make the left side an abyssal plain like the right: replace the first points with `[-40, 5.4], [600, 5.4]`, removing 0.15, 0.2 and 3.2 |
| O5 | SET05 trench walls | Walls are vertical from 5.6 to 8.4 km (`[cx-300, yKm(8.4)]` sits under `[880, yKm(5.6)]`), a narrow box shaft. The trench is about 69 km wide (fact-check O3); the brief says walls at about 25° | Slant both walls into a wide V with a flat floor, e.g. left points `[660, 5.6], [cx-300, 8.8]`, mirrored on the right. Check Everest still stands clear |
| O6 | SET05 sun shafts (`washAt` to `yKm(1.1)`) | Light shafts reach 1.1 km, though no sunlight exists below 1,000 m and L033 says it is nearly gone at 200 m (F005) | End the shafts at `yKm(0.2)` |
| O7 | C02-S01-SH04 sky blocks | Four blocks stack on Jo while the readout shows about 19–26 m; four reads as 40 m of water. The test plate's blocks also do not match the 10 m ticks | Three blocks, one per 10 m tick, with the dot at 30 m; or four with each block exactly one tick high and the dot at 40 m (accepting the gauge mismatch as a demonstration) |
| O8 | C03-S03-SH02 migration band (L051) | Build condition. "Rises from the deep" must not start in the abyss or trench; the migrants come mostly from the twilight zone (F005, F028; depths are my general knowledge) | Use `sliceView(0, 1.2)`; band low about 0.5 km by day, about 0.1 km at night. In SET05-A the move is only about 30 px |
| O9 | C06-S02-SH06 hydrophone (L112) | A cable runs from Jo's red tour boat down 11 km. The real NOAA instrument was a free-standing mooring: anchored, floats above it, recovered later (SRC032, SRC201). Depth drawn (about 10.75 km; real 10,854.7 m) is fine | No cable to the boat: draw the instrument with two or three floats above and a weight on the floor. A short lowering motion that detaches also keeps "หย่อนลงไป". `เสียงจำลอง` chip stays |
| O10 | Same shot, sound icons | All four, including the earthquake, travel down from above. Quake sound comes from the seabed | Let the quake icon rise from the floor or rock side; whale, ship and typhoon travel down |
| O11 | C06-S04-SH03 bathyscaphe (L119) | Drawn solid on the floor beside Jo's dot, so it can read as still there. The dive was in 1960 | Draw it faded or with a dashed outline as a memory; keep two people and no year text |

## Gauge numbers: accept or change

No number below is a measurement of Jo. All are positions in a labelled hypothetical unless marked as a fact.

| Shown | Verdict | Basis |
| --- | --- | --- |
| 0 ม. | accept | Surface |
| 10, 30 | accept, story position | Match L020 and L025; F004 |
| 200 | accept, fact-matched | F005, F006 |
| 1,000 | accept, fact-matched | F005 (no sunlight below) |
| 2,000, 3,000 | accept, story position | L073; the shrunken cup at about 3 km stays a picture, not a measurement (F012). The 1.4 s jump is storytelling compression |
| 4,000 | accept, story position | L079; about 1–2.5 °C holds (F016) |
| 5,000 | accept, story position | Slope at 4–6 km is declared staging (F015). Now also plausible: an active whale fall with bone-eating *Osedax* is reported at 5,610 m (SRC202), so the bones and worms at 5.0–5.8 km are acceptable |
| 6,000 | accept | L101 |
| 8,000 | accept, change the roll after it (M1) | F017 |
| 10,800 | change to 10,600 (O1) | Staging; exceeds the xenophyophore record |
| 10,900 (final, holds) | accept | Rounded down from 10,935 ± 6 m (F001); within 2 m of the bag's reported 10,898 m (F021). The narration says "เกือบสิบเอ็ดกิโล" |
| Rolling values, incl. 800, 3,800, 5,800 | accept | Interpolation; subject to M1, O2 |
| Gauge column 0–11,000, ticks, marker; clock dial with no numbers | accept | No claim beyond scale |

Other readout timing checked by calculation and acceptable: sperm whale about 1,340–1,490 m (F010); anglerfish about 1,560–1,940 m; amphipods about 9,000–10,100 m (F018 range reaches the floor).

## SET05 contents: accepted as drawn or specified

- Vertical scale 76.5 px per km; `DEEP_KM` = 10.90. Correct.
- Everest 8.85 km, base on the floor, summit y 297 = 2.05 km below the surface, with the bracket (F001, F002: 2,086 m). Same vertical scale. The mountain's width is not a scale claim.
- 6 m phone rating line (F025). When pulled to 11 km it must be exaggerated to be visible; no number is printed.
- Red lips turning black by about 5 m (X02, SRC004 "a few metres"). No change.
- Fish icons stopping at about 8.2 km with empty water below (F017). Generic fish shapes are acceptable as icons.
- Hydrophone icons: whale, ship, quake, typhoon match X08.
- Bathyscaphe with two people, no year text (F020, X01; two-person crew search-level).
- Marine-snow flake path with several day/night cycles (F014, "weeks").
- Chapter-head dots crossing 200, 1,000, 4,000, 6,000 m match the readout.
- Build rule for the stubs: Jo's dot sits at `gaugeAt(frame)` depth wherever the diagram and readout are both visible, except the stated chapter-head moments.

## Uncertainties and recheck

- Not checked: built SET05 shots, animation, final grade, creature drawings, sound.
- Not checked outside the bound: the shirt's colour drain against the lips diagram, SET02 creature depiction beyond depth.
- Noted for Boss, not a fact finding: in `set-section.ts` the Everest bracket draws whenever `everest > 0`; the sheet wants it only after the landing.
- Recheck after M1 (keys) and when the SET05 shots exist.

## Sources added or re-read

Accessed 2026-11-30.

| ID | Source | Status |
| --- | --- | --- |
| SRC032 | NOAA PMEL, first recordings, https://www.pmel.noaa.gov/news-and-media/highlights/noaa-brings-back-first-recordings-deepest-part-ocean | re-opened: crane-deployed mooring with floats, 10,854.7 m |
| SRC030 | MBARI barreleye, https://www.mbari.org/animal/barreleye/ | re-opened: 460–800 m |
| SRC201 | Mooring design (45 m, glass floats, anchor, acoustic release): NOAA PMEL pages and Dziak et al. 2017, https://tos.org/oceanography/article/ambient-sound-at-challenger-deep-mariana-trench | search summary only |
| SRC202 | News release on Nature (June 2026) Diamantina Zone whale necropolis, https://www.eurekalert.org/news-releases/1131566 | opened (release; paper not opened). Indian Ocean, not the Mariana |
| SRC203 | FishBase hagfish depth ranges, https://fishbase.se/summary/63624 and https://fishbase.se/summary/2511 | search summary only; not a survey of maximum depth |
