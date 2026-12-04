# EDU-EP56-LONG — storyboard and timed scene sheets

Review page: https://claude.ai/artifact/Y2W1DwDmTcwS256JktxikP (page removed 2026-12-04) (`EDU-EP56-ROWS-R3`, R2 passed 2026-11-30). Rows `EDU-EP56-ROWS-R5` (voice R2 times): review page: pending.

Deliverable: `EDU-EP56-LONG` · Revision: **`EDU-EP56-BOARD-R4`** (re-timed to the one-narrator voice, 2026-12-01; design unchanged from R3) · Status: **ready-for-dev** · Timing: `checked-with-audio` (line spans measured on `EDU-EP56-VOICE-R2`; word anchors inside a line are Whisper estimates, about ±6 frames)
Inputs: [script.md](script.md) `EDU-EP56-SCRIPT-R2` (L001–L133) + [fact-check.md](fact-check.md) `EDU-EP56-FACTCHECK-R2` · [film-brief.md](film-brief.md) `EDU-EP56-BRIEF-R4` ([fix R2](film-brief.md#fix-r2)) · [voice.md](voice.md) / [voice-measure-r2.json](voice-measure-r2.json) `EDU-EP56-VOICE-R2` · look frames LF56-01..07 ([rows](review-rows.json)) · [delivery.md](../delivery.md)
Target: `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files · 30 fps · 1920×1080 · **durationFrames 18817** (627.22 s; last line ends at frame 18727, then the 3.0 s hold) · composition offset 0
Evidence: runtime none · render: spike stills and look frames only ([spike](film-brief.md#spike-results)) · audio sync: ranges from the measured track, not played against picture · user approval: script, storyboard, looks, voice (R2, 2026-11-30); these timed sheets are not user-reviewed

## How to read

- IDs under `EDU-EP56-LONG`: chapter `C01`, story scene `C01-S01`, shot `C01-S01-SH01`. One shot, one file in [shots/](shots/) and one timeline scene each.
- Ranges are composition-global `[start, end)`. Every `f` inside a shot file (anim, VO, gauge, cue) is **shot-local**.
- A cut sits 4 frames before the next shot's first line. Exceptions: C01-S01-SH02 at 39 (ER15 picture change at 1.30 s), chapter heads and planned silences, and splits inside a line (on the word).
- **Approved look frames win** over the first-pass wording: LF56-01 (C01-S01-SH03), LF56-02 (C02-S01-SH03), LF56-03 (C03-S01-SH04, side view), LF56-04 (C04-S01-SH05), LF56-05 (C05-S03-SH03), LF56-06 (C06-S06-SH08, side view), LF56-07 (C01-S03-SH03). SET01-C eye is 1.35 in every SET01-C shot.
- Camera: [Long 2.5D](../../../../docs/film-visual-brief-workflow.md#long-2-5d) (truck, dolly, push; yaw within ±25° of the setup) except the 8 [hero shots](film-brief.md#hero-shots). Set plans, setups and marks: [brief](film-brief.md#set-plans). Light and grade per zone: [light arc](film-brief.md#light-arc). Interaction: floor sits and kneels use pattern 2 or 3.
- Every shot also carries the gauge and the `เรื่องสมมุติ` label (overlays, [brief](film-brief.md#gauge)); VO captions are Editor's. Hands: `Hands3D` in close action shots, kit mitten otherwise.
- Descent is particle drift upward inside the plate; every frame is a pure function of `t`.
- All sound cues are `NEEDS-GEN`; no library file was auditioned in this pass.

## Index

| Chapter | Scenes (beats) | Lines | Shots | Hero | Sets used |
| --- | --- | --- | ---: | ---: | --- |
| C01 The drop | S01–S04 (B01–B04) | L001–L019 | 21 | 2 | SET01, SET02, SET05 |
| C02 Sunlight | S01–S03 (B05–B07) | L020–L035 | 15 | 1 | SET02, SET05 |
| C03 Twilight | S01–S03 (B08–B10) | L036–L053 | 17 | 1 | SET02, SET05 |
| C04 Midnight | S01–S05 (B11–B15) | L054–L078 | 24 | 1 | SET02, SET05 |
| C05 Abyss | S01–S03 (B16–B18) | L079–L100 | 22 | 1 | SET02, SET03, SET05 |
| C06 Hadal | S01–S06 (B19–B24) | L101–L133 + hold | 34 | 2 | SET02, SET04, SET05 |
| **Total** | 24 scenes | 133 lines | **133** | **8** | 5 sets |

## Cast and continuity

| Element | State through the episode |
| --- | --- |
| Phone | In Jo's RIGHT hand at the rail (C01-S01-SH05) → slips (SH06) → falls in its magic case (C01-S01-SH01 is that fall, shown first) → unseen C02–C06-S05 → lit on the floor (C06-S06-SH01) → through the glass into both hands (SH04) → held at the chest to the end |
| Bubble | Pops into being on deck around Jo (C01-S02-SH05) → hatch sealed (C01-S03-SH05) → hops the rail (C01-S04-SH02) → sinks C01 end – C06 (never cracks; glint only at C04-S05-SH05) → lands (C06-S04-SH01). Lamp off until C04-S01-SH04, on after |
| Cup | Tom's RIGHT hand (C01-S02-SH06) → tied outside at the band eyelet (SH07) → trails above on its string (every SET02 shot: upper right in A, in frame in D) → shrinks (C04-S05-SH02) → tiny to the end |
| Jo's shirt | Red (C01, C02 to L024) → maroon (L025) → near-black (L027–L055) → red under the lamp (L057 on) |
| Jo's position | Rail (C01 before L009) → inside the bubble (L009 on): standing marks `J-STAND` / `J-GLASS` / `J-BACK`, seated `J-SIT`, kneeling on the floor disc in C06 |
| Tom | C01 only; last seen waving at the rail (C01-S04-SH02) |
| Gauge | `0 ม.` C01; rolls from L019; keyed depths per the [gauge](film-brief.md#gauge) |

**Props and hands** (mark-storyboard pre-handoff check, first pass): Jo's hands are free in every shot except C01-S01-SH05/SH06 (phone, RIGHT) and C06-S06-SH04–SH08 (phone, both, then RIGHT for the selfie and the thumb); no shot asks a holding hand to do a second action. Tom's RIGHT hand holds the cup only in C01-S02-SH06; both hands tie in SH07.

**Anatomy check:** no frame is posed or rendered in this pass (timing and written sheets only). Action lines: brief [cast section](film-brief.md#cast); look-frame records: [W3.1](../build-notes/film-w3-1-looks.md), [fix r1](../build-notes/film-w3-1-looks-fix-r1.md). Boss records lines per plate.

## Projection (per setup; hand ycam numbers, one home)

`scripts/shot-projection.py` is portrait-calibrated, so it was not run. `estimated` = ycam formula by hand; `measured` = spike / look frames. Caption band y 860–1010, x 240–1680: no face, cup or hero creature in it (feet and the bubble's lower rim may be).

| Setup | Lead height and screen x | Note |
| --- | --- | --- |
| SET02-A | Jo standing 686 px (face 176), x 665; seated 425 px. `measured` | R2: cup at (1480, 442), drawn 1.5× (about 53 px), 178 px outside the silhouette ([VD56-16](film-brief.md#vd56-16)); was (1325, 346), inside |
| SET02-B | bubble Ø 350 px at x 642; Jo 255 px. `measured` | creatures: big or within 2.5 m of the lens |
| SET02-C / G | head about 360 px (C); SET02-G: LF56-03 frame. `estimated` | body cropped |
| SET02-D / E | D: macro inserts without the cup (C05-S01-SH05, C06-S02-SH03). E (R2, [VD56-19](film-brief.md#vd56-19)): behind Jo outside the front glass, `lens56(0.55, 0.55, 1.85, 0, 1100)`, head about (680, 400), bubble right edge (968, 200)–(1207, 400). `estimated` | |
| SET02-K (R2) | cup close outside `lens56(1.90, 0.30, 0.70, −50, 1000)`: cup (1426, 623) 150 px, silhouette edge x ≈ 1250 at its row; Jo at J-CUP face (378, 210) standing / (378, 737) crouched. `estimated` ([set02-k](film-brief.md#set02-k)) | string crosses the rim in frame |
| SET01-A | Jo about 630 px at x 1253; Tom at x 727. `estimated` | rail is the front layer |
| SET01-B / C | B: both full figures, wide; C: Jo close, head about 360 px (LF56-01). `estimated` / look frame | |
| SET03-A / C | LF56-05 frame: Jo about 475 px. `measured` for A | |
| SET04-B | LF56-06 frame (hy 430 in SH08 only): knees clear the band. look frame | |
| Hero HD/HL/HH, H | no portrait of a face required; subject stays above y 860. `unverified`. R2 HL: `lens56(0.40, −2.20, 4.00, 0, 1300, 30)`, silhouette x 482–1193, y 215–923, Jo whole 440 px (feet (687, 790)); C02-S03-SH01 at y −2.80, z 3.40, pitch 40 ([VD56-18](film-brief.md#vd56-18)) | Boss measures on first plate |

## Gauge keys (composition frames; Editor drives the overlay)

| Frame | Value |
| ---: | --- |
| 2398 | roll starts from 0 ม. |
| 2453 | 10 ม. |
| 3057 | 30 ม. |
| 4138 | 200 ม. |
| 4606 | 200 ม., rolling toward 1,000 through C03 |
| 5397 | 500 ม. |
| 7124 | 1,000 ม. |
| 9807 | 2,000 ม. |
| 9849 | 3,000 ม. |
| 10756 | 4,000 ม. |
| 12420 | 5,000 ม. |
| 13938 | 6,000 ม. |
| 14314 | 8,000 ม. |
| 14840 | 8,200 ม. |
| 15790 | 10,600 ม. |
| 16111 | 10,600 ม. |
| 16376 | 10,900 ม. (holds to the end) |

Chapter heads roll fast inside the head shot and land with the ping 12 frames before its end. The clock dial runs 4x from L086 to L091. `เสียงจำลอง` chip: the range of C06-S02-SH06.

## Music and ambience cues (Ton; all `NEEDS-GEN`)

| ID | Description | Composition frames |
| --- | --- | --- |
| MUS-1 | bouncy comic pizzicato and marimba, about 112 BPM; thins as red drains | 39–4114 |
| MUS-2 | glassy chimes and slow walking bass, about 90 BPM | 4555–7073 |
| MUS-3 | low strings and a wobbly comic waltz, about 80 BPM | 8592–9761 |
| MUS-4 | slow tension build, releasing at C04-S05-SH06 | 9761–10705 |
| MUS-5 | lonely music-box line over the drone, about 70 BPM | 10705–12415 |
| MUS-6 | low market-bustle rhythm (SH03–SH04), then the line resumes | 12415–13888 |
| MUS-7 | hadal: wonder notes (C06-S03), swell to touchdown (C06-S04), low brass (S05), twinkle (S06), ending below | 13888–18817 |
| DRONE | one evolving spine drone, lower and quieter per chapter; carries 4034–4440 and 6922–8412 alone, under MUS-2..7 elsewhere | 4114–18817 |
| BED-BOAT | open sea wind, hull slap, far gull, engine idling low | 116–735, 1054–1612, 1812–2283 |
| BED-Z1 | bright underwater wash, fizzing bubbles, surface noise fading | 0–39, 940–1054, 2283–2402, 2449–2722, 2931–3053 |
| BED-Z23 | muffled cooler water, low pressure hum | 3053–3571, 3849–4555, 4602–6629, 6850–7073 |
| BED-Z45 | near silence, deep hum; lamp hum from C04-S01-SH04 | 7120–10705, 10752–11406, 11601–12415 |
| BED-SLOPE | BED-Z45 plus a soft nibbling bustle | 12415–13888 |
| BED-Z6 | deepest wide hum, never pure silence | 13934–14543, 14740–15458, 15679–16589, 16795–18817 |

Count: **170 shot SFX cues + 8 music beds + 6 ambience beds = 184 cues.** Section (SET05) shots have no ambience; music and drone continue. Ending (UT15): error chime at C06-S06-SH06 is the last phone effect; under L133 the drone thins to one note; in the hold the chapter ping once with no echo (C06-S06-SH08-a), then drone alone, out. Planned silences: the splash (C01-S01), before the lamp, before L060, L077, L118, L131.

## Mix intent per scene (Editor sets levels)

| Scene | Intent | Scene | Intent |
| --- | --- | --- | --- |
| C01-S01 | hit, drop, release | C04-S01 | drop (dark), hit (lamp, red) |
| C01-S02 | lift | C04-S02 | drop, hit (whale), release |
| C01-S03 | drop (scale), hit (Everest) | C04-S03 | drop, hit (jaws) |
| C01-S04 | lift, release | C04-S04 | lift |
| C02-S01 | lift | C04-S05 | drop, hit (creak), release |
| C02-S02 | drop (colours die) | C05-S01 | hold, lift, drop (the snow) |
| C02-S03 | release into drone | C05-S02 | hold (boredom) |
| C03-S01 | lift | C05-S03 | hit (reveal), lift (market), release |
| C03-S02 | hold, hit (serpent) | C06-S01–S03 | hold, drop |
| C03-S03 | lift (swarm) | C06-S04 | lift, hit (cut), release |
| | | C06-S05 | drop (true bag line) |
| | | C06-S06 | lift, hit (no signal), release |

<a id="set-tally"></a>
## Set and setup tally

| Set | Setups (shots) | Shots | Hero |
| --- | --- | ---: | ---: |
| SET01 BOAT | A 4 · B 2 · C 5 · D 2 · H 1 | 14 | 1 |
| SET02 COLUMN | A 28 · B 22 · C 8 · G 4 · D 2 · K 4 · E 2 · HD 1 · HL 3 · HH 1 (R2) | 75 | 5 |
| SET03 SLOPE | A 2 · B 3 · C 3 · H 1 | 9 | 1 |
| SET04 FLOOR | A 2 · B 8 · C 6 · D 2 · H 1 | 19 | 1 |
| SET05 SECTION | A 6 · B 10 | 16 | 0 |
| **Total** | 26 setups (R2: + SET02-K) | **133** | **8** |

Counted from the rows above (script count, 2026-11-30). Build: 34 `H`, 99 `E`. Setups with one or two shots: every `H` hero setup (one shot each, reason in the [hero list](film-brief.md#hero-shots)); SET01-B and SET01-D, SET04-A and SET04-D (C01 is short and C06's floor needs its wide and its screen); SET02-E (two shots on purpose: C03-S01-SH03 and C04-S03-SH01 share the framing so the viewer predicts the second false phone); SET03-A (the market wide and its time-lapse). None is merged: each carries a view the other setups of its set cannot give.

**Added setup `SET02-G` (glass side; Long set budget reason):** face and palms meeting the glass cannot be read from inside-front (SET02-C failed viewer check r1); the approved LF56-03 views it side-on at the bubble's right wall: lens (0.72, 0.50, 2.50), yaw 0, f 1300, glass contact at x 0.85, creature at x 1.52. C03-S01-SH04 only.

## Shot map

| Shot | Range [start, end) | Frames | Lines | Setup | Build |
| --- | --- | ---: | --- | --- | --- |
| C01-S01-SH01 | [0, 39) | 39 | L001 first half | SET02-HD | hard |
| C01-S01-SH02 | [39, 116) | 77 | L001 second half | SET05-A | easy |
| C01-S01-SH03 | [116, 164) | 48 | L002 | SET01-C | hard |
| C01-S01-SH04 | [164, 292) | 128 | L003 | SET01-B | easy |
| C01-S01-SH05 | [292, 385) | 93 | L004 to "พิมพ์เสร็จ" | SET01-C | hard |
| C01-S01-SH06 | [385, 467) | 82 | L004 from "นิ้วกำลังจะกด" | SET01-D | hard |
| C01-S02-SH01 | [467, 569) | 102 | L005 | SET01-A | easy |
| C01-S02-SH02 | [569, 735) | 166 | L006 | SET01-C | hard |
| C01-S02-SH03 | [735, 940) | 205 | L007 | SET05-B (slice 0–60 m) | easy |
| C01-S02-SH04 | [940, 1054) | 114 | L008 | SET02-B | easy |
| C01-S02-SH05 | [1054, 1246) | 192 | L009 | SET01-A | hard |
| C01-S02-SH06 | [1246, 1369) | 123 | L010 | SET01-D | hard |
| C01-S02-SH07 | [1369, 1527) | 158 | L011 | SET01-A | hard |
| C01-S03-SH01 | [1527, 1612) | 85 | L012 | SET01-B | easy |
| C01-S03-SH02 | [1612, 1674) | 62 | L013 | SET05-A | easy |
| C01-S03-SH03 | [1674, 1812) | 138 | L014 | SET05-A | easy |
| C01-S03-SH04 | [1812, 1909) | 97 | L015 | SET01-C | easy |
| C01-S03-SH05 | [1909, 1968) | 59 | L016 | SET01-A | easy |
| C01-S04-SH01 | [1968, 2072) | 104 | L017 | SET01-C | easy |
| C01-S04-SH02 | [2072, 2283) | 211 | L018 | SET01-H | hard |
| C01-S04-SH03 | [2283, 2402) | 119 | L019 | SET02-B | easy |
| C02-S01-SH01 | [2402, 2449) | 47 | chapter head (1.5 s silence) | SET05-B (slice 0–300 m) | easy |
| C02-S01-SH02 | [2449, 2608) | 159 | L020 | SET02-B | easy |
| C02-S01-SH03 | [2608, 2722) | 114 | L021 | SET02-A | easy |
| C02-S01-SH04 | [2722, 2931) | 209 | L022–L023 | SET05-B (slice 0–40 m) | easy |
| C02-S01-SH05 | [2931, 3053) | 122 | L024 | SET02-K (R2) | easy |
| C02-S02-SH01 | [3053, 3282) | 229 | L025 | SET02-A | easy |
| C02-S02-SH02 | [3282, 3330) | 48 | L026 | SET02-C | hard |
| C02-S02-SH03 | [3330, 3449) | 119 | L027 | SET02-A | easy |
| C02-S02-SH04 | [3449, 3571) | 122 | L028 | SET02-A | easy |
| C02-S02-SH05 | [3571, 3849) | 278 | L029–L030 | SET05-B (slice 0–20 m) | easy |
| C02-S02-SH06 | [3849, 4025) | 176 | L031 | SET02-B | hard |
| C02-S02-SH07 | [4025, 4114) | 89 | L032 | SET02-A | easy |
| C02-S03-SH01 | [4114, 4339) | 225 | L033 | SET02-HL | hard |
| C02-S03-SH02 | [4339, 4439) | 100 | L034 | SET02-C | easy |
| C02-S03-SH03 | [4439, 4555) | 116 | L035 | SET02-B | easy |
| C03-S01-SH01 | [4555, 4602) | 47 | chapter head | SET05-B (slice 0–1,200 m) | easy |
| C03-S01-SH02 | [4602, 4906) | 304 | L036–L037 | SET02-B | hard |
| C03-S01-SH03 | [4906, 4980) | 74 | L038 | SET02-E | easy |
| C03-S01-SH04 | [4980, 5171) | 191 | L039 | SET02-G glass side | hard |
| C03-S01-SH05 | [5171, 5314) | 143 | L040 | SET02-B | easy |
| C03-S01-SH06 | [5314, 5397) | 83 | L041 | SET02-A | easy |
| C03-S02-SH01 | [5397, 5624) | 227 | L042 | SET02-C | hard |
| C03-S02-SH02 | [5624, 5742) | 118 | L043 | SET02-A | easy |
| C03-S02-SH03 | [5742, 5938) | 196 | L044 | SET02-B | hard |
| C03-S02-SH04 | [5938, 6035) | 97 | L045 | SET02-B | easy |
| C03-S02-SH05 | [6035, 6068) | 33 | L046 | SET02-A | easy |
| C03-S02-SH06 | [6068, 6301) | 233 | L047 | SET02-C | hard |
| C03-S02-SH07 | [6301, 6443) | 142 | L048–L049 | SET02-A | easy |
| C03-S03-SH01 | [6443, 6629) | 186 | L050 | SET02-HL | hard |
| C03-S03-SH02 | [6629, 6850) | 221 | L051 | SET05-A | easy |
| C03-S03-SH03 | [6850, 6914) | 64 | L052 | SET02-A | easy |
| C03-S03-SH04 | [6914, 7073) | 159 | L053 | SET02-B | easy |
| C04-S01-SH01 | [7073, 7120) | 47 | chapter head | SET05-B (slice 0.5–2 km) | easy |
| C04-S01-SH02 | [7120, 7290) | 170 | L054 | SET02-B | easy |
| C04-S01-SH03 | [7290, 7448) | 158 | L055 | SET02-A | easy |
| C04-S01-SH04 | [7448, 7556) | 108 | L056 | SET02-A | hard |
| C04-S01-SH05 | [7556, 7915) | 359 | L057–L058 | SET02-C | hard |
| C04-S02-SH01 | [7915, 8028) | 113 | L059 (+1.0 s silence) | SET02-B | easy |
| C04-S02-SH02 | [8028, 8238) | 210 | L060 | SET02-HL | hard |
| C04-S02-SH03 | [8238, 8323) | 85 | L061 | SET02-A | easy |
| C04-S02-SH04 | [8323, 8460) | 137 | L062 | SET02-B | easy |
| C04-S03-SH01 | [8460, 8592) | 132 | L063 | SET02-E | easy |
| C04-S03-SH02 | [8592, 8653) | 61 | L064 | SET02-A | easy |
| C04-S03-SH03 | [8653, 8841) | 188 | L065 | SET02-G (R2) | hard |
| C04-S03-SH04 | [8841, 9056) | 215 | L066–L067 | SET02-A | easy |
| C04-S04-SH01 | [9056, 9273) | 217 | L068 | SET02-G (R2) | hard |
| C04-S04-SH02 | [9273, 9455) | 182 | L069 | SET02-G (R2) | easy |
| C04-S04-SH03 | [9455, 9536) | 81 | L070 | SET02-A | easy |
| C04-S04-SH04 | [9536, 9638) | 102 | L071 | SET02-B | easy |
| C04-S04-SH05 | [9638, 9761) | 123 | L072 | SET02-A | easy |
| C04-S05-SH01 | [9761, 9955) | 194 | L073 | SET02-B | easy |
| C04-S05-SH02 | [9955, 10135) | 180 | L074 | SET02-K (R2) | hard |
| C04-S05-SH03 | [10135, 10308) | 173 | L075 | SET02-K (R2) | easy |
| C04-S05-SH04 | [10308, 10481) | 173 | L076 | SET02-A | easy |
| C04-S05-SH05 | [10481, 10578) | 97 | 1.2 s creak + L077 | SET02-C | easy |
| C04-S05-SH06 | [10578, 10705) | 127 | L078 | SET02-B | easy |
| C05-S01-SH01 | [10705, 10752) | 47 | chapter head | SET05-B (slice 3–6 km) | easy |
| C05-S01-SH02 | [10752, 10904) | 152 | L079 | SET02-A | easy |
| C05-S01-SH03 | [10904, 10959) | 55 | L080 | SET02-B | easy |
| C05-S01-SH04 | [10959, 11072) | 113 | L081 | SET02-C | easy |
| C05-S01-SH05 | [11072, 11285) | 213 | L082 | SET02-D | hard |
| C05-S01-SH06 | [11285, 11406) | 121 | L083 | SET02-A | easy |
| C05-S01-SH07 | [11406, 11601) | 195 | L084 | SET05-B (slice 0–6 km) | easy |
| C05-S01-SH08 | [11601, 11707) | 106 | L085 | SET02-A | easy |
| C05-S02-SH01 | [11707, 11834) | 127 | L086 | SET02-B | easy |
| C05-S02-SH02 | [11834, 11997) | 163 | L087 | SET02-A | easy |
| C05-S02-SH03 | [11997, 12121) | 124 | L088 | SET02-K (R2) | easy |
| C05-S02-SH04 | [12121, 12189) | 68 | L089 | SET02-B | easy |
| C05-S02-SH05 | [12189, 12415) | 226 | L090–L091 | SET02-A | easy |
| C05-S03-SH01 | [12415, 12558) | 143 | L092 | SET03-H | hard |
| C05-S03-SH02 | [12558, 12594) | 36 | L093 | SET03-C | easy |
| C05-S03-SH03 | [12594, 12894) | 300 | L094 | SET03-A | hard |
| C05-S03-SH04 | [12894, 13091) | 197 | L095 | SET03-A | easy |
| C05-S03-SH05 | [13091, 13290) | 199 | L096 | SET03-B | hard |
| C05-S03-SH06 | [13290, 13446) | 156 | L097 | SET03-C | easy |
| C05-S03-SH07 | [13446, 13627) | 181 | L098 | SET03-B | easy |
| C05-S03-SH08 | [13627, 13804) | 177 | L099 | SET03-B | easy |
| C05-S03-SH09 | [13804, 13888) | 84 | L100 | SET03-C | easy |
| C06-S01-SH01 | [13888, 13934) | 46 | chapter head | SET05-B (slice 5–11 km) | easy |
| C06-S01-SH02 | [13934, 14125) | 191 | L101 | SET02-HH | easy |
| C06-S01-SH03 | [14125, 14229) | 104 | L102 | SET02-A | easy |
| C06-S01-SH04 | [14229, 14310) | 81 | L103 | SET02-B | easy |
| C06-S01-SH05 | [14310, 14543) | 233 | L104 | SET02-B | hard |
| C06-S01-SH06 | [14543, 14740) | 197 | L105 | SET05-B (slice 6–11 km) | easy |
| C06-S01-SH07 | [14740, 14840) | 100 | L106 | SET02-A | easy |
| C06-S02-SH01 | [14840, 14973) | 133 | L107 | SET02-C | hard |
| C06-S02-SH02 | [14973, 15022) | 49 | L108 | SET02-A | easy |
| C06-S02-SH03 | [15022, 15234) | 212 | L109 | SET02-D | easy |
| C06-S02-SH04 | [15234, 15309) | 75 | L110 | SET02-A | easy |
| C06-S02-SH05 | [15309, 15458) | 149 | L111 | SET02-B | easy |
| C06-S02-SH06 | [15458, 15679) | 221 | L112 | SET05-A | easy |
| C06-S02-SH07 | [15679, 15790) | 111 | L113 | SET02-A | easy |
| C06-S03-SH01 | [15790, 15912) | 122 | L114 | SET04-C | hard |
| C06-S03-SH02 | [15912, 16111) | 199 | L115 | SET04-C | easy |
| C06-S03-SH03 | [16111, 16236) | 125 | L116 | SET04-B | easy |
| C06-S04-SH01 | [16236, 16497) | 261 | L117 | SET04-H | easy |
| C06-S04-SH02 | [16497, 16589) | 92 | L118 | SET04-B | easy |
| C06-S04-SH03 | [16589, 16795) | 206 | L119 | SET05-A | easy |
| C06-S04-SH04 | [16795, 16859) | 64 | L120 | SET04-B | easy |
| C06-S05-SH01 | [16859, 16957) | 98 | L121 | SET04-C | hard |
| C06-S05-SH02 | [16957, 17093) | 136 | L122 | SET04-B | easy |
| C06-S05-SH03 | [17093, 17373) | 280 | L123 | SET04-C | easy |
| C06-S05-SH04 | [17373, 17460) | 87 | L124 | SET04-A | easy |
| C06-S05-SH05 | [17460, 17588) | 128 | L125 | SET04-B | easy |
| C06-S06-SH01 | [17588, 17713) | 125 | L126 | SET04-C | easy |
| C06-S06-SH02 | [17713, 17838) | 125 | L127 | SET04-B | easy |
| C06-S06-SH03 | [17838, 18034) | 196 | L128 | SET04-C | easy |
| C06-S06-SH04 | [18034, 18101) | 67 | L129 | SET04-B | hard |
| C06-S06-SH05 | [18101, 18282) | 181 | L130 | SET04-D | hard |
| C06-S06-SH06 | [18282, 18384) | 102 | L131 | SET04-D | easy |
| C06-S06-SH07 | [18384, 18469) | 85 | L132 | SET04-A | easy |
| C06-S06-SH08 | [18469, 18817) | 348 | L133 + 3.0 s hold | SET04-B | hard |

Average 4.7 s. Named snaps under 1.5 s: C01-S01-SH01 (39 f, ER15), C03-S02-SH05 (33 f, the jump), C05-S03-SH02 (36 f, "dinosaur"). Longest, held on purpose or carried by in-shot changes: C04-S01-SH05 (359 f), C06-S06-SH08 (348 f, ending), C03-S01-SH02 (304 f), C05-S03-SH03 (300 f).

## Shot blocks

- [C01-S01-SH01](shots/C01-S01-SH01.md) HERO, the phone, screen lit with the unposted selfie, large and bright …
- [C01-S01-SH02](shots/C01-S01-SH02.md) Picture change by 1.3 s
- [C01-S01-SH03](shots/C01-S01-SH03.md) Jo at the rail, one hand gripping it, the other open palm thrown out …
- [C01-S01-SH04](shots/C01-S01-SH04.md) the boat alone on open sea, low sun ahead
- [C01-S01-SH05](shots/C01-S01-SH05.md) A moment earlier (warmer grade)
- [C01-S01-SH06](shots/C01-S01-SH06.md) Jo's RIGHT thumb hovers over the post button
- [C01-S02-SH01](shots/C01-S02-SH01.md) Outboard two-shot
- [C01-S02-SH02](shots/C01-S02-SH02.md) Jo turns to Tom, dramatic, RIGHT arm pointing down over the rail at …
- [C01-S02-SH03](shots/C01-S02-SH03.md) A phone icon with a dashed 6 m line just under the surface
- [C01-S02-SH04](shots/C01-S02-SH04.md) Underwater wide
- [C01-S02-SH05](shots/C01-S02-SH05.md) On deck the bubble pops into being around Jo with a sparkle (glass …
- [C01-S02-SH06](shots/C01-S02-SH06.md) Tom's RIGHT hand holds the white foam cup toward the lens
- [C01-S02-SH07](shots/C01-S02-SH07.md) Tom ties the cup's string to the band eyelet **outside** the bubble
- [C01-S03-SH01](shots/C01-S03-SH01.md) the bubble at the rail
- [C01-S03-SH02](shots/C01-S03-SH02.md) The section opens from a surface crop to the full 11 km trench
- [C01-S03-SH03](shots/C01-S03-SH03.md) Everest drops into the flat-floored trench, base on the floor
- [C01-S03-SH04](shots/C01-S03-SH04.md) Jo through the glass, small and worried, glancing toward Tom
- [C01-S03-SH05](shots/C01-S03-SH05.md) The hatch ring spins shut on top with a plop
- [C01-S04-SH01](shots/C01-S04-SH01.md) thumbs-up at the lens through the glass, chin up
- [C01-S04-SH02](shots/C01-S04-SH02.md) HERO, The bubble hops the rail by itself, splashes and starts to sink
- [C01-S04-SH03](shots/C01-S04-SH03.md) First wide underwater
- [C02-S01-SH01](shots/C02-S01-SH01.md) Jo's dot passes into the sunlit band
- [C02-S01-SH02](shots/C02-S01-SH02.md) The "mineral-water advert"
- [C02-S01-SH03](shots/C02-S01-SH03.md) Jo standing relaxed at J-STAND, hands behind his head, elbows out …
- [C02-S01-SH04](shots/C02-S01-SH04.md) Four "whole sky" blocks (pale columns with a cloud on top) stack onto …
- [C02-S01-SH05](shots/C02-S01-SH05.md) The cup outside the glass at full size, `สู้ ๆ` readable, bobbing on …
- [C02-S02-SH01](shots/C02-S02-SH01.md) Gauge `30 ม.`
- [C02-S02-SH02](shots/C02-S02-SH02.md) Jo pulls his shirt hem forward and stares down at it, shocked
- [C02-S02-SH03](shots/C02-S02-SH03.md) The shirt near-black
- [C02-S02-SH04](shots/C02-S02-SH04.md) Jo kneels on the floor disc mourning his shirt, tears
- [C02-S02-SH05](shots/C02-S02-SH05.md) Red lips sink from the surface and read black by 5 m (X02, VD56-15)
- [C02-S02-SH06](shots/C02-S02-SH06.md) Three small fish, orange, yellow, green, swim past
- [C02-S02-SH07](shots/C02-S02-SH07.md) Jo looks round, baffled, palms up (cut-on-turn front → back → front)
- [C02-S03-SH01](shots/C02-S03-SH01.md) HERO, the bubble's underside and Jo's soles on the floor disc
- [C02-S03-SH02](shots/C02-S03-SH02.md) Jo's face turned up at the glass, nostalgic
- [C02-S03-SH03](shots/C02-S03-SH03.md) Darkness below the bubble
- [C03-S01-SH01](shots/C03-S01-SH01.md) The dot crosses 200 m into the twilight band
- [C03-S01-SH02](shots/C03-S01-SH02.md) Indigo water full of blinking living lights, cyan and green, like New …
- [C03-S01-SH03](shots/C03-S01-SH03.md) Inside, over Jo's shoulder
- [C03-S01-SH04](shots/C03-S01-SH04.md) Seen from the side at the bubble's right wall
- [C03-S01-SH05](shots/C03-S01-SH05.md) The critter rejoins its friends at the right, all blinking
- [C03-S01-SH06](shots/C03-S01-SH06.md) Jo peels off the glass, hand on his crown, embarrassed, steps back
- [C03-S02-SH01](shots/C03-S02-SH01.md) A barreleye glides across the glass in front of Jo
- [C03-S02-SH02](shots/C03-S02-SH02.md) Jo leans to the glass, squinting at the fish's head like at an …
- [C03-S02-SH03](shots/C03-S02-SH03.md) The siphonophore chain drifts across left to right, thin as a …
- [C03-S02-SH04](shots/C03-S02-SH04.md) a dashed pale outline of a blue whale (picture-stage line) appears …
- [C03-S02-SH05](shots/C03-S02-SH05.md) Jo jumps back, hands at his mouth
- [C03-S02-SH06](shots/C03-S02-SH06.md) Close outside
- [C03-S02-SH07](shots/C03-S02-SH07.md) Jo, hand under chin
- [C03-S03-SH01](shots/C03-S03-SH01.md) HERO, From below, a huge swarm of tiny glowing animals rushes up past the …
- [C03-S03-SH02](shots/C03-S03-SH02.md) The section by night
- [C03-S03-SH03](shots/C03-S03-SH03.md) Jo pushes against the up-rushing stream, palms out, shouting like at …
- [C03-S03-SH04](shots/C03-S03-SH04.md) The bubble, the only thing going down in a river of glows going up
- [C04-S01-SH01](shots/C04-S01-SH01.md) The dot crosses 1,000 m into black
- [C04-S01-SH02](shots/C04-S01-SH02.md) the bubble's outline read only by a few far glows on its rim
- [C04-S01-SH03](shots/C04-S01-SH03.md) Jo sits hugging his knees, shivering, a faint cyan rim from passing …
- [C04-S01-SH04](shots/C04-S01-SH04.md) Jo stands and pulls the lamp chain
- [C04-S01-SH05](shots/C04-S01-SH05.md) the shirt glows red again
- [C04-S02-SH01](shots/C04-S02-SH01.md) The lamp pool in black
- [C04-S02-SH02](shots/C04-S02-SH02.md) HERO, The whale's head and body pass over the bubble through the lamp …
- [C04-S02-SH03](shots/C04-S02-SH03.md) Jo cowers, then pops up and waves politely (switch on "เอ้ย")
- [C04-S02-SH04](shots/C04-S02-SH04.md) The tail slides out of the light
- [C04-S03-SH01](shots/C04-S03-SH01.md) Inside, over Jo's shoulder
- [C04-S03-SH02](shots/C04-S03-SH02.md) Jo points at the lens, certain this time
- [C04-S03-SH03](shots/C04-S03-SH03.md) Close outside
- [C04-S03-SH04](shots/C04-S03-SH04.md) Jo protests, palms out
- [C04-S04-SH01](shots/C04-S04-SH01.md) Truck along the anglerfish's side to the tiny male dangling from her …
- [C04-S04-SH02](shots/C04-S04-SH02.md) push in on the join
- [C04-S04-SH03](shots/C04-S04-SH03.md) Jo, hands at his mouth
- [C04-S04-SH04](shots/C04-S04-SH04.md) The female turns
- [C04-S04-SH05](shots/C04-S04-SH05.md) Jo, chin in hand, seriously wondering who sits at the head of the …
- [C04-S05-SH01](shots/C04-S05-SH01.md) The lamp-lit bubble sinking
- [C04-S05-SH02](shots/C04-S05-SH02.md) The foam cup shrinks smoothly to a shot glass, the same shape (F012)
- [C04-S05-SH03](shots/C04-S05-SH03.md) Push in on the tiny `สู้ ๆ`, now unreadable
- [C04-S05-SH04](shots/C04-S05-SH04.md) Jo looks slowly up and round at his own glass, hand on his crown
- [C04-S05-SH05](shots/C04-S05-SH05.md) a thin glint runs along the glass (no crack, ever)
- [C04-S05-SH06](shots/C04-S05-SH06.md) the small lit bubble sinks on into black
- [C05-S01-SH01](shots/C05-S01-SH01.md) The dot passes 4,000 m
- [C05-S01-SH02](shots/C05-S01-SH02.md) Jo hugs himself, shivering
- [C05-S01-SH03](shots/C05-S01-SH03.md) pale flakes drift down through the lamp pool
- [C05-S01-SH04](shots/C05-S01-SH04.md) Jo at the glass, delighted, tongue out toward the flakes
- [C05-S01-SH05](shots/C05-S01-SH05.md) macro of flakes outside the glass
- [C05-S01-SH06](shots/C05-S01-SH06.md) Jo green-faced, hands over his mouth
- [C05-S01-SH07](shots/C05-S01-SH07.md) One flake's dotted path from the surface
- [C05-S01-SH08](shots/C05-S01-SH08.md) Jo raises one hand
- [C05-S02-SH01](shots/C05-S02-SH01.md) The tiny lit bubble in black, snow falling
- [C05-S02-SH02](shots/C05-S02-SH02.md) Jo sits hugging his knees
- [C05-S02-SH03](shots/C05-S02-SH03.md) The tiny cup on its string
- [C05-S02-SH04](shots/C05-S02-SH04.md) the bubble small, Jo's tiny figure bent toward the cup
- [C05-S02-SH05](shots/C05-S02-SH05.md) Jo in profile to the cup, one finger up, cheerful-lonely
- [C05-S03-SH01](shots/C05-S03-SH01.md) HERO, From high above, the lamp pool slides down the slope and finds the …
- [C05-S03-SH02](shots/C05-S03-SH02.md) Over the skull in the foreground, Jo at the glass, pointing, thrilled
- [C05-S03-SH03](shots/C05-S03-SH03.md) large crabs, worm clumps, two hagfish and a fallen rib near the lens …
- [C05-S03-SH04](shots/C05-S03-SH04.md) Time-lapse on the same plate
- [C05-S03-SH05](shots/C05-S03-SH05.md) red-plumed bone worms
- [C05-S03-SH06](shots/C05-S03-SH06.md) Jo, hand on his crown, confused
- [C05-S03-SH07](shots/C05-S03-SH07.md) the roots with tiny bacteria dots helping (X06)
- [C05-S03-SH08](shots/C05-S03-SH08.md) The worm's tube
- [C05-S03-SH09](shots/C05-S03-SH09.md) Jo facepalms
- [C06-S01-SH01](shots/C06-S01-SH01.md) The dot crosses 6,000 m into the trench V
- [C06-S01-SH02](shots/C06-S01-SH02.md) HERO, From far above, the tiny lit bubble sinking in endless black
- [C06-S01-SH03](shots/C06-S01-SH03.md) Jo sits, pleading at the lens
- [C06-S01-SH04](shots/C06-S01-SH04.md) The bubble keeps going down
- [C06-S01-SH05](shots/C06-S01-SH05.md) A small pale snailfish swims slowly through the lamp light past the …
- [C06-S01-SH06](shots/C06-S01-SH06.md) Fish icons along the slice stop at a line at about 8.2 km
- [C06-S01-SH07](shots/C06-S01-SH07.md) Jo waves goodbye, teary
- [C06-S02-SH01](shots/C06-S02-SH01.md) Close outside
- [C06-S02-SH02](shots/C06-S02-SH02.md) Jo, hungry and happy, reaches toward the glass
- [C06-S02-SH03](shots/C06-S02-SH03.md) One amphipod, a few cm (sized against Jo's hand behind the glass) …
- [C06-S02-SH04](shots/C06-S02-SH04.md) Jo backs to the rear glass, palms out
- [C06-S02-SH05](shots/C06-S02-SH05.md) The swarm drifts off
- [C06-S02-SH06](shots/C06-S02-SH06.md) A hydrophone on a long line hangs to the trench bottom
- [C06-S02-SH07](shots/C06-S02-SH07.md) Jo looks round at the black, unimpressed
- [C06-S03-SH01](shots/C06-S03-SH01.md) The floor rises into the lamp light
- [C06-S03-SH02](shots/C06-S03-SH02.md) Push in on the mound's gritty porous shell (a single cell)
- [C06-S03-SH03](shots/C06-S03-SH03.md) Jo, the bubble still hovering 0.5 m above the floor, slumped against …
- [C06-S04-SH01](shots/C06-S04-SH01.md) HERO, The bubble touches down
- [C06-S04-SH02](shots/C06-S04-SH02.md) Jo leaps up, arms in a V
- [C06-S04-SH03](shots/C06-S04-SH03.md) The section's bottom
- [C06-S04-SH04](shots/C06-S04-SH04.md) Jo pivots, thumbs-up
- [C06-S05-SH01](shots/C06-S05-SH01.md) At the lamp's edge something white flutters on the floor, unreadable …
- [C06-S05-SH02](shots/C06-S05-SH02.md) Jo points, thrilled, then sags as he sees what it is
- [C06-S05-SH03](shots/C06-S05-SH03.md) the plastic bag close on the floor, handles up, drifting in the lamp …
- [C06-S05-SH04](shots/C06-S05-SH04.md) the bubble and the bag side by side on the floor, the bag in the …
- [C06-S05-SH05](shots/C06-S05-SH05.md) Jo collapses to his knees, head down
- [C06-S06-SH01](shots/C06-S06-SH01.md) Behind the bag a square light glows on the ooze
- [C06-S06-SH02](shots/C06-S06-SH02.md) Jo, arms crossed, turned away in profile, eyes shut
- [C06-S06-SH03](shots/C06-S06-SH03.md) The phone close on the ooze in its magic case, screen on
- [C06-S06-SH04](shots/C06-S06-SH04.md) Jo spins round
- [C06-S06-SH05](shots/C06-S06-SH05.md) the selfie camera view, Jo grinning, the bag floating behind his …
- [C06-S06-SH06](shots/C06-S06-SH06.md) a spinner, then `ไม่มีสัญญาณ` (after the 0.8 s pause)
- [C06-S06-SH07](shots/C06-S06-SH07.md) the bubble on the floor, the tiny screen glow inside, the bag …
- [C06-S06-SH08](shots/C06-S06-SH08.md) Jo kneels (shins back on the floor), head turned to us, near hand …

<a id="boss-batches"></a>
## Boss batches

Order: **A0 alone first**; then A1–A7 in parallel (each owns its own files); a G batch starts when its dependencies are done, and G batches run in parallel (each writes only `src/painted/edu56/shots/<its own shots>.tsx`). A G batch that needs a shared-module change returns it instead of editing the module.

| Batch | Owner | Shots or content | Depends | Files owned | Shots (hard) |
| --- | --- | --- | --- | --- | ---: |
| A0 | boss (hard) | base: B56-01 landscape lens, B56-02 bubble, B56-03 tee outfit, B56-05 zone grade; split `sets56.ts` into `set-boat.ts`, `set-slope.ts`, `set-floor.ts`, `set-section.ts`; move creatures out of `column.ts` into `creatures-c0203.ts`; episode registry with 133 shot stubs | — | `cast56.ts`, `bubble.ts`, `column.ts`, the four set files, registry and stubs | 0 |
| A1 | boss (hard) | B56-04 poses: face-squash side, open-reach, hold-hem, point-down, selfie-arm, hug-shirt, P34 profile kneel with phone, Tom tie-knot; P05 back view check | A0 | `poses56.ts` | 0 |
| A2 | boss (hard) | SET01 boat and SET05 section plates with every setup; Everest, bathyscaphe, hydrophone, sky blocks, lips, phone icon, phone in its magic case, foam cup states and string | A0 | `set-boat.ts`, `set-section.ts`, `props-top.ts` | 0 |
| A3 | boss (hard) | SET03 slope and SET04 floor plates; skeleton, bag, twig | A0 | `set-slope.ts`, `set-floor.ts`, `props-floor.ts` | 0 |
| A4 | boss (hard) | creatures C02–C03: reef fish x3, glow critters, barreleye, siphonophore, swarm (UT10 references) | A0 | `creatures-c0203.ts` | 0 |
| A5 | boss (hard) | creatures C04: sperm whale, anglerfish female + males | A0 | `creatures-c04.ts` | 0 |
| A6 | boss (hard) | creatures C05–C06: marine-snow macro, scavengers, bone worms + root cut-away, snailfish, amphipods, xenophyophore mound | A0 | `creatures-c0506.ts` | 0 |
| A7 | boss (easy) | B56-09 overlays: gauge (keys above), label, `เสียงจำลอง` chip, phone UI | — | `ui56.tsx` | 0 |
| G01 | boss (hard) | C01-S01-SH01, C01-S01-SH02, C01-S01-SH03, C01-S01-SH04, C01-S01-SH05, C01-S01-SH06 | A1 A2 | own shot files | 6 (4) |
| G02 | boss (hard) | C01-S02-SH01, C01-S02-SH02, C01-S02-SH03, C01-S02-SH04, C01-S02-SH05, C01-S02-SH06, C01-S02-SH07 | A1 A2 A7 | own shot files | 7 (4) |
| G03 | boss (mixed) | C01-S03-SH01, C01-S03-SH02, C01-S03-SH03, C01-S03-SH04, C01-S03-SH05, C01-S04-SH01, C01-S04-SH02, C01-S04-SH03 | A1 A2 | own shot files | 8 (1) |
| G04 | boss (hard) | C02-S01-SH01, C02-S01-SH02, C02-S01-SH03, C02-S01-SH04, C02-S01-SH05, C02-S02-SH01, C02-S02-SH02, C02-S02-SH03, C02-S02-SH04, C02-S02-SH05, C02-S02-SH06, C02-S02-SH07, C02-S03-SH01, C02-S03-SH02, C02-S03-SH03 | A1 A2 A4 | own shot files | 15 (3) |
| G05 | boss (hard) | C03-S01-SH01, C03-S01-SH02, C03-S01-SH03, C03-S01-SH04, C03-S01-SH05, C03-S01-SH06, C03-S03-SH01, C03-S03-SH02, C03-S03-SH03, C03-S03-SH04 | A1 A2 A4 | own shot files | 10 (3) |
| G06 | boss (hard) | C03-S02-SH01, C03-S02-SH02, C03-S02-SH03, C03-S02-SH04, C03-S02-SH05, C03-S02-SH06, C03-S02-SH07 | A1 A4 | own shot files | 7 (3) |
| G07 | boss (hard) | C04-S01-SH01, C04-S01-SH02, C04-S01-SH03, C04-S01-SH04, C04-S01-SH05, C04-S02-SH01, C04-S02-SH02, C04-S02-SH03, C04-S02-SH04 | A1 A2 A5 | own shot files | 9 (3) |
| G08 | boss (mixed) | C04-S03-SH01, C04-S03-SH02, C04-S03-SH03, C04-S03-SH04, C04-S04-SH01, C04-S04-SH02, C04-S04-SH03, C04-S04-SH04, C04-S04-SH05 | A1 A5 | own shot files | 9 (2) |
| G09 | boss (mixed) | C04-S05-SH01, C04-S05-SH02, C04-S05-SH03, C04-S05-SH04, C04-S05-SH05, C04-S05-SH06 | A0 A1 | own shot files | 6 (1) |
| G10 | boss (mixed) | C05-S01-SH01, C05-S01-SH02, C05-S01-SH03, C05-S01-SH04, C05-S01-SH05, C05-S01-SH06, C05-S01-SH07, C05-S01-SH08, C05-S02-SH01, C05-S02-SH02, C05-S02-SH03, C05-S02-SH04, C05-S02-SH05 | A1 A2 A6 | own shot files | 13 (1) |
| G11 | boss (hard) | C05-S03-SH01, C05-S03-SH02, C05-S03-SH03, C05-S03-SH04, C05-S03-SH05, C05-S03-SH06, C05-S03-SH07, C05-S03-SH08, C05-S03-SH09 | A1 A3 A6 | own shot files | 9 (3) |
| G12 | boss (mixed) | C06-S01-SH01, C06-S01-SH02, C06-S01-SH03, C06-S01-SH04, C06-S01-SH05, C06-S01-SH06, C06-S01-SH07, C06-S02-SH01, C06-S02-SH02, C06-S02-SH03, C06-S02-SH04, C06-S02-SH05, C06-S02-SH06, C06-S02-SH07 | A1 A2 A6 | own shot files | 14 (2) |
| G13 | boss (mixed) | C06-S03-SH01, C06-S03-SH02, C06-S03-SH03, C06-S04-SH01, C06-S04-SH02, C06-S04-SH03, C06-S04-SH04, C06-S05-SH01, C06-S05-SH02, C06-S05-SH03, C06-S05-SH04, C06-S05-SH05 | A1 A2 A3 A6 | own shot files | 12 (2) |
| G14 | boss (hard) | C06-S06-SH01, C06-S06-SH02, C06-S06-SH03, C06-S06-SH04, C06-S06-SH05, C06-S06-SH06, C06-S06-SH07, C06-S06-SH08 | A1 A2 A3 A7 | own shot files | 8 (3) |

## Dependencies and open items

None blocks a shot's start.

| Owner | Item | Status |
| --- | --- | --- |
| Boss / coordinator | `scripts/episode-files.mjs` and `scripts/shot-packet.mjs` match `B01-SH01` IDs only, not `C01-S01-SH01`: shot packets need a regex update (or hand Boss the shot file paths) | open |
| Editor | SP56-3 Long caption band and size; gauge, label and chip placement | open |
| Boss | Episode composition and registry; `scripts/paint-bench.mjs` re-check on swarm and siphonophore plates; hero-setup lead sizes | open |
| Boat | Gauge numbers and SET05 contents as on-screen facts ([brief Q3](film-brief.md#open-questions)) | open (overlay data, change is cheap) |
| Ton / Boat | L112 designed collage + chip, or a licensed NOAA clip (change the chip text) | open |
| Film (record) | LF56-03/06 stagings and `SET02-G` supersede the brief's `face-squash` front and front kneel | recorded here |

Element captures: look frames `out/edu56/looks/v6/` (store `projects/edu/EDU/previews/ep56-w3-looks-r3/`). Editor scene sample proposal: C04-S01-SH04 to SH05 (dark, lamp, red shirt).

## Change log

- 2026-12-01 `EDU-EP56-BOARD-R4` (film-apply): re-timed to `EDU-EP56-VOICE-R2` (18817 frames) by [retime_r2.py](retime_r2.py): shot ranges, gauge keys, music/ambience ranges, sheet ranges, VO, anim and cue frames. Design, order and IDs unchanged. Shot code keeps the R1 local clock and is mapped by `src/painted/edu56/retime56.ts`.
- 2026-12-01 `EDU-EP56-BOARD-R3` (Film, fix R2 design): timing unchanged; setups changed in 7 shots (SET02-K added for the cup closes; C04 anglerfish shots to SET02-G), SET02-E and SET02-HL revised, "Fix R2" lines in 24 shot sheets and "Ref card" lines in 15 ([brief fix R2](film-brief.md#fix-r2), [card list](film-brief.md#ref-card-list)).
- 2026-11-30 `EDU-EP56-BOARD-R2` (Film, W5.1): timed on `EDU-EP56-VOICE-R1` (18855 frames); shot rows moved to `shots/` (133 files); Sound cues, gauge keys, music/ambience beds, mix intent, projection, Boss batches (A0–A7, G01–G14) added; stagings follow the approved look frames; `SET02-G` added; SET01-C eye 1.35; SET03-A truck re-centred on the approved lens (x 0.00→0.60).
- 2026-11-30 `EDU-EP56-BOARD-R1` (Film, W2.1): first untimed pass; 24 scenes, 133 shots, 8 hero shots (shot rows in that revision's tables).
- 2026-11-30 (Film, W5.2 batch check): `BOARD-R2` timing unchanged; "Fix R1" lines added to 17 shot sheets; setup, mark and gauge values as built in [brief fix R1](film-brief.md#fix-r1); fixes in [fixlist.md](fixlist.md).
