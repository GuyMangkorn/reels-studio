# E42-C01-S01 — EP42 Short, timed scene sheets (index)

Deliverable: `EDU-EP42-SHORT` · Revision: **`EDU-EP42-SCENE-R1`** · Status: **ready-for-dev**, with the open items below · Timing: **checked-with-audio** (voice-lock measure `track-x1.00`; sub-line anchors read from the envelope of that track, not Whisper: ±3 frames, Editor snaps cards and cues to the audio)
Inputs: script [EDU-EP42-SCRIPT-R1.1](../script.md) + fact-check [FACT-R1.1](../fact-check.md) (PASS) · brief [EDU-EP42-BRIEF-R1.1](../film-brief.md) (VD42-01–VD42-14) · storyboard [EDU-EP42-BOARD-R2](../storyboard.md) (staging, home of every shot's picture) · rows [EDU-EP42-ROWS-R2](../review-rows.json) · delivery record [../../delivery.md](../../delivery.md) · measure [voice-measure.json](../voice-measure.json), read `track-x1.00` (narration read `out/EDU-EP42-SHORT/voice/track-x1.00.wav`; store project EDU kind `voice-lock-ep42`)
Target: branch `claude/ep42-continuation-c73ec7` at `e3a9511` + the uncommitted W3.1 work (`src/painted/edu42/looks.ts`, stills v9) · 30 fps · **durationFrames 1731** (speech end 55.70 s + 2.0 s hold = 57.70 s) · 1080 × 1920 · composition offset 0
Evidence: runtime unverified · render none · audio/subtitle sync: frames from the measured track; no picture rendered · user approval: R2 passed 2026-11-23 for script R1.1, storyboard 21/21, look frames v9 and the x1.00 voice (the camera and look decisions below were made after the look frames and are not user-approved as such)

Sheets: [b01](b01.md) · [b02](b02.md) · [b03](b03.md) · [b04](b04.md) · [b05](b05.md) · [b06](b06.md). One home per fact: staging in the storyboard blocks; camera, timing, sound, build, entry/exit and acceptance in the sheet blocks; cue descriptions and the asset list in the brief ([Ton](../film-brief.md#handoff-to-ton-sound-cue-list), [Boss](../film-brief.md#handoff-to-boss-asset-list)).

## Intent and continuity

Before: nothing (frame 0 is the hook). After: the viewer knows why morning breath is strongest at waking, that Ohm's confident plan failed, that Fah was ready first. Concealed: that Fah brushed (until L16). Not shown: an open sleeping mouth, any gas name, the coffee's result. Previous scene: none. Next: none (end card is the hold, not a scene).

## Voice anchors (global frames at 30 fps; `track-x1.00`)

Line spans are measured (voice-measure.json). Sub-line anchors marked `~` come from a 10 ms envelope of the same track (pauses of 60 ms or more, syllable onsets), estimated, ±3 f.

| Line | Who | Span s | Frames [start, end) | Sub-line anchors |
| --- | --- | --- | --- | --- |
| L00 | NARR | 0.03–2.08 | [1, 63) | breath 1.01–1.28; **"ปาก" onset ~1.28 s = G38** |
| L01 | FAH | 2.31–3.42 | [69, 103) | — |
| L02 | OHM | 3.62–6.17 | [109, 185) | "ฟ้า" to 4.27 s, pause to 4.99; **"อรุณสวัสดิ์ครับ" ~4.99 s = G150** |
| L03 | FAH | 6.37–7.94 | [191, 238) | — |
| L04 | NARR | 8.17–11.18 | [245, 335) | "ว่าจะปลุกแฟน…" ~9.69 s = G291 |
| L05 | NARR | 11.48–16.83 | [344, 505) | clause 1 ends ~13.40 s (G402); "ก็ตอนเพิ่งตื่นนี่แหละ…" ~13.48–14.58 (G404–G437); pause to 15.26; **"โอมเลือก…" ~15.26 s = G458** |
| L06 | OHM | 17.06–19.37 | [512, 581) | "อายเหรอครับ" to 18.04; **"อรุณสวัสดิ์" ~18.84 s = G565** |
| L07 | NARR | 19.60–22.04 | [588, 661) | "ฟ้าไม่ได้อาย" to 20.61 (G618); "ฟ้ากลั้นหายใจอยู่" ~20.89 (G627); "หายใจอยู่" ~21.45 (G644) |
| zip gap | — | 22.04–22.70 | [661, 681) | 0.66 s, no speech |
| L08 | NARR | 22.70–26.31 | [681, 789) | "ตอนหลับ น้ำลายเราไหลน้อยลง" to 24.69; "เหมือนแม่บ้านอู้งาน" ~24.96 (G749); "อู้งาน" ~25.46 (G764) |
| L09 | NARR | 26.46–30.17 | [794, 905) | clause 1 to 28.71 (G861); "แล้วปล่อยแก๊สออกมา" ~29.05 (G872); "ปล่อยแก๊ส" ~29.26 (G878) |
| L10 | FAH | 30.40–33.29 | [912, 999) | "โอม!" onset 30.40 (G912) |
| L11 | NARR | 33.52–36.90 | [1006, 1107) | "ฟ้าพูดถูก" to 34.38 (G1031); "หนึ่งในแก๊ส…" ~34.80 (G1044); "ไข่เน่า" ~36.05 (G1082); "จริง ๆ" ~36.47–36.90 |
| L12 | OHM | 37.13–39.34 | [1114, 1180) | — |
| L13 | NARR | 39.57–41.03 | [1187, 1231) | "แป๊บเดียว" ~40.67 (G1220) |
| L14 | OHM | 41.26–44.22 | [1238, 1327) | pause 42.60–42.96 (G1278–G1289); "มิด" ~43.88 (G1316) |
| sniff gap | — | 44.22–45.02 | [1327, 1351) | 0.80 s, no speech |
| L15 | OHM | 45.02–48.33 | [1351, 1450) | "ใคร…" ~45.23 (G1357); pauses 46.41–46.93 and 47.18–47.54; "เรานี่เอง" ~46.93 (G1408) |
| L16 | FAH | 48.53–52.31 | [1456, 1569) | "…แล้ว" ends 50.31 (G1509); pause to 50.73; "นอนรอฉาก…" ~50.73 (G1522) |
| L17 | NARR | 52.54–55.67 | [1576, 1670) | pause 53.88–54.25 (G1616–G1627); "ขาดแค่พระเอกแปรงฟัน" ~54.25 (G1628) |
| hold | — | 55.67–57.70 | [1670, 1731) | 2.03 s, the chord at G1682 |

Dialogue first line L01 at 2.31 s (before 4 s); the first picture change at G38 = 1.27 s (before 1.5 s): both trials met ([hook first seconds](../../../../../docs/memory/hook-first-seconds-test.md), [dialogue share](../../../../../docs/memory/dialogue-share-test.md); share 36 % of letters, 45 % of seconds).

## Shot map

| Shot | Beat | Global [start, end) | Frames | Seconds | Line(s) | Claims / clues | Camera family | Build |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 38) | 38 | 0.00–1.27 | L00a | — | MACRO-LIPS | easy |
| B01-SH02 | B01 | [38, 106) | 68 | 1.27–3.53 | L00b, L01 | CL01 plant | MACRO-EYE | hard |
| B01-SH03 | B01 | [106, 189) | 83 | 3.53–6.30 | L02 | CL02 #1 | FOOT-HIGH | easy |
| B01-SH04 | B01 | [189, 240) | 51 | 6.30–8.00 | L03 | — | ABOVE (Fah) | easy |
| B02-SH01 | B02 | [240, 342) | 102 | 8.00–11.40 | L04 | CL03 plant | FOOT-HIGH, fantasy | easy |
| B02-SH02 | B02 | [342, 456) | 114 | 11.40–15.20 | L05a | F013; CL04 | CAMP | easy |
| B02-SH03 | B02 | [456, 509) | 53 | 15.20–16.97 | L05b | CL04 | FOOT-HIGH close (provisional, see open item 1) | easy |
| B03-SH01 | B03 | [509, 586) | 77 | 16.97–19.53 | L06 | CL02 #1 again | FOOT-HIGH closer | hard |
| B03-SH02 | B03 | [586, 661) | 75 | 19.53–22.03 | L07 | — | ABOVE (Fah) | hard |
| B03-SH03 | B03 | [661, 681) | 20 | 22.03–22.70 | (zip) | CL02 #2 | DOOR | hard |
| B04-SH01 | B04 | [681, 792) | 111 | 22.70–26.40 | L08 | F001 | INSERT-MOUTH (lower) | hard |
| B04-SH02 | B04 | [792, 909) | 117 | 26.40–30.30 | L09 | F003, F004 | INSERT-MOUTH (lower) | hard |
| B04-SH03 | B04 | [909, 1002) | 93 | 30.30–33.40 | L10 | — | CAMP-CLOSE (Fah) | medium |
| B04-SH04 | B04 | [1002, 1112) | 110 | 33.40–37.07 | L11 | F005, F006 | INSERT-MOUTH (lower) | easy |
| B05-SH01 | B05 | [1112, 1184) | 72 | 37.07–39.47 | L12 | — | FOOT | hard |
| B05-SH02 | B05 | [1184, 1235) | 51 | 39.47–41.17 | L13 | F011 | FOOT close | easy |
| B05-SH03 | B05 | [1235, 1316) | 81 | 41.17–43.87 | L14 | — | FOOT | hard |
| B05-SH04 | B05 | [1316, 1453) | 137 | 43.87–48.43 | (sniff), L15 | CL01 callback | FOOT push-in | hard |
| B06-SH01 | B06 | [1453, 1519) | 66 | 48.43–50.63 | L16a | CL01, CL02 payoff | DOOR | easy |
| B06-SH02 | B06 | [1519, 1574) | 55 | 50.63–52.47 | L16b | CL02, CL04 payoff | DOOR high, pre-dawn | easy |
| B06-SH03 | B06 | [1574, 1731) | 157 | 52.47–57.70 | L17, hold | CL03 payoff | FOOT two-shot | hard |

Cuts sit 0–3 frames before the next line's first word (a cut on the word for B01-SH02), and never inside a spoken word. Contiguity: shot n ends exactly where shot n+1 starts; the last range ends at 1731 = durationFrames. No trim from the script's [cut plan](../film-brief.md#handoff-to-the-scene-sheet-pass) was needed (57.7 s, inside the 50–60 s target); L05's pause and the sniff gap kept as measured.

## Baseline, projection and camera families (current values)

Brief VD42-01/-03/-14 own the method; the world frame, units and set plans are in the brief's [set plans](../film-brief.md#set-plans-metres-estimates-for-the-look-frames-boss-s-measured-frames-win). Deviations adopted at W3.1 (decided by Film before this pass, [build-notes](../build-notes.md)) and applied here:

| ID | Deviation | Value |
| --- | --- | --- |
| DV1 | **FOOT-HIGH** replaces ACROSS for the lying two-shots (B01-SH03, B02-SH01, B03-SH01) and for the lying heads of B06-SH02 | `yaw −90, pitch −30°, pos (0.45, 0.95, −0.02), f 1250, hy 700, near 0.12` (LF-TENT). Picture right = −z: **Ohm frame left** (profile facing her), **Fah frame right** (frontal, on her back). The foot-end wall is cheated away. |
| DV2 | Lying heads (A04) | Upright kit head cards squared to the lens on pillows (head centres Ohm (−0.84, 0.24, 0.14), Fah (−0.86, 0.20, −0.30)), **under painted mummy-bag mounds** (hood, side zip, baffle seam), not mirrored P37 / P36 body cards |
| DV3 | **LF-CAMP** camera | `pos (0.35, 0.50, 3.30), yaw 0, f 950, hy 880` (was (1.20, 1.10, 5.00)); tent 633 px wide, base y about 1058 |
| DV4 | **INSERT-MOUTH lower camera** (LF-MOUTH v9) | the lower-jaw view: arch centre (540, 640), rx 470, ry 900, tongue to y 1510 inside a U of 22 lower teeth; replaces the brief's screen layout (arch at the top, tongue at y 900–980) |
| DV5 | Saliva maid | **frilled headband (white, pink bow) and white frilled apron over a navy dress**, water-drop body, mop; not a headscarf. About 270 px tall (x 40–294, y 792–1062 in LF-MOUTH), a mini-character |
| DV6 | Captions | **stroke only** (EC01), no overlay, no darker lower frame; an EC02 box only on a card that fails at phone size (Editor checks on the draft) |
| DV7 | Head size | the kit lying card's chin-to-top is **0.28 m** (LF-TENT measured 239 px at d 1.47 m, f 1250), not the brief's 0.22 m or the card's 0.425 m height; every `head px` below is f × 0.28 / d |
| DV8 | **CAMP-CLOSE** for B04-SH03 (SCENE-R1.1, 23 Nov 2026; viewer-check fix 2, Q3) | `pos (−0.22, 1.00, −1.58) → (−0.22, 1.00, −1.70), yaw 0, f 1400, hy 800`; Fah 1.42 → 1.30 m, lead ≈ 1530 → 1670 px; five-finger close-shot hands: `hold-cup` (R) + `new: fan-nose` (L); [b04](b04.md) block B04-SH03 |
| DV9 | **FOOT-HIGH-MACRO** for B01-SH01 (SCENE-R1.2, 24 Nov 2026; user R3 Draft verdict on the macro lip ring) | `pos (−0.40, 0.50, −0.15) → (−0.45, 0.46, −0.15), yaw −90, pitch −25 → −22, f 1150 → 1100, hy 640 → 600, near 0.12`, linear; Ohm head at dz −0.14 (z 0.00); heads 417/427 → 456/466 px; LF-LIPS v10 = its L0; [b01](b01.md) block B01-SH01 |

**Calibration** (`projection-w51.py`, the `ycam.ts` formula; sitting and standing figures use the storyboard's hand estimates, `estimated`, Boss measures): LF-TENT start Ohm head (404, 674) 238 px, Fah head (772, 695) 232 px, cup (969, 748) (measured on the v9 still: 239 and 245 px). The pair is the subject in the tent two-shots; the 480 px lead rule holds for single-subject shots (B01-SH04, B02-SH03, B03-SH02, B04-SH03, B05, B06-SH01, SH03).

Camera notation in the shot blocks: `cam: pos (x, y, z) → (x, y, z), yaw°, pitch°, f, hy` in world metres of the brief's frame; pitch in degrees, negative looks down (the kit's `ycam(x, y, z, yawDeg, f, hy, pitchDeg)` takes degrees).

## Assets and capabilities

| Asset / capability ID | Owner path + commit | Integration status | Gap / consumer |
| --- | --- | --- | --- |
| A01–A10 | [brief: Boss asset list](../film-brief.md#handoff-to-boss-asset-list) | `exists-unintegrated` for SET-TENT, SET-CAMP, MACRO-LIPS, INSERT-MOUTH as look frames in `src/painted/edu42/looks.ts` (uncommitted, branch above); everything else `missing` | per shot in the blocks |
| Kit | `src/painted/kit/` (`PEOPLE`, `WARDROBE`, poses P01–P46, `EXPRESSIONS`, `eye.ts`, `ycam.ts`) | `existing-integrated` at `e3a9511` | casting lines in the Build lines |

Dev findings (revalidation: scope as the brief lists): DF-20261116-brush-scale-cumulative (one brush canvas), DF-20261120-opaque-fill-composite, DF-20261030-painted-fog-front-depth-gate (mist through the door), DF-20261030-painted-story-hold-ambient-clock (wisp on the ambient clock), DF-20261116-painted-seated-card-low-in-cabin (measure the sitting-up head). Fallbacks: per shot; story impact none unless a block says so.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Film (needs film) | 1. **B02-SH03 camera family.** The decision list names FOOT-HIGH for B01-SH03, B02-SH01, B03-SH01 and B06-SH02 only. B02-SH03 (close on Ohm) is written as FOOT-HIGH close, `pos (−0.20, 0.50, 0.00) → (−0.25, 0.50, 0.00), yaw −90, pitch −22°, f 1250, hy 640` (Ohm head 507 → 543 px, Fah's face half visible at frame right): the same reason as DV1 (an ACROSS lying card cannot recede), but extending a decision is Film's call. Boss may build the card plan once; confirm or redesign before the draft | open |
| Film (needs film) | 2. **B06-SH02 "sets the cup by her pillow"** is an arm action; the lying cast has no arms. Written with the cup already by her pillow at frame 0 (A10) and the action reduced to headlamp off, eyes close, a small smile. This differs from the row text the user passed at R2 (Q2: "วางแก้วแปรงฟันข้างหมอน มุดเข้าถุงนอน"; the rows were left as approved). Needs a design (arms on the lying cast) if the user wants the cup placed in picture | open |
| Film (needs film) | 3. **B04-SH01: the maid is the subject at about 270 → 310 px**, under the 480 px lead rule by the coordinator's mini-character ruling. If the draft reads small, a larger maid layer for this shot is a design change | open |
| Coordinator | `delivery.md` stage cell to W5.1 done (not edited in this pass); publish nothing; the review page needs ROWS-R2 rebuilt (timings, Q3 wording) | open |
| Boss | A01–A10 from this sheet only; batches by the Build lines (hard: 10 shots, easy: 11) | W5.2 not started |
| Ton | cue list in the brief; Sound lines in each block | W5.2s not started |
| Editor | snap caption cards and cues to the audio (±3 f); EC01/EC02 phone-size check on the draft cut; the optional L01 echo in B05-SH04 | W5.3 |

Element captures: the four v9 look frames, filed at store `projects/edu/EDU/previews/ep42-w31-looks-v9/` (+ `-nocap`), cover LF-LIPS (B01-SH01 frame 0), LF-TENT (B01-SH03), LF-CAMP (B02-SH02 start), LF-MOUTH (B04-SH02). CK-SITUP and CK-FACES were not painted (A05, A07 for Boss). Editor scene sample proposal: B01-SH01 → B01-SH03 (G0–G189) then B05-SH04 (G1316–G1453).

## Change log

- 2026-11-23 `EDU-EP42-SCENE-R1` — first timed sheets from `track-x1.00` (1731 f). Applied: DV1–DV7; frames for all 21 shots; Sound lines and cue list for Ton; asset list for Boss. No script, storyboard order or claim change.
- 2026-11-23 `EDU-EP42-SCENE-R1.1` — B04-SH03 only (DV8): the wide CAMP shot of Fah goes closer (UT13) so the fan gesture and face read; close-shot kit hands, new MID action `fan-nose`, proposed `MidHand.pole`, `new: nose-wrinkle`; build easy → medium. Timing, lines, cards, cut and cue sheet unchanged. Review row B04-SH03 `seen` rewritten (review page: pending).
- 2026-11-24 `EDU-EP42-SCENE-R1.2` (Film) — B01-SH01 only (DV9): the front-on lip-ring macro did not read (user R3 Draft: "ภาพนี้ผมดูไม่ออกว่ามันคืออะไรอะ"; Boss fix batch 3 Done 1). Restaged as a close FOOT-HIGH two-shot: Ohm profile pout at frame left, Fah asleep at frame right, `paintSmoke` cloud from his lips to her ear; LF-LIPS v10. B01-SH02's wisp becomes the cloud (open item for Boss). Range, cut on "ปาก" (G38), VO, K00, chrome and sound cues unchanged.
