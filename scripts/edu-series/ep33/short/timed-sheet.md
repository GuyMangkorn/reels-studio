# E33-C01-S01 — Guilty-face dog, timed scene sheet (B01–B07, 25 shots)

Deliverable: `EDU-EP33-SHORT` · Revision: **`EDU-EP33-SS-R1`** · Status: **ready-for-dev** · Timing: checked-with-audio (voice-measure r3 envelope plus Film's Whisper word onsets; **not ear-checked**)
Inputs: [EDU-EP33-SCRIPT-R3](script.md) (L15 retired, L21 restored; beats B01–B07) + [EDU-EP33-FACT-R1 + R2 delta](fact-check.md) (SF01, SF05, SF06, SF07; Boat's L15-removal confirmation is open in the delivery record) · [EDU-EP33-BRIEF-R3](film-brief.md) (VD33-01–VD33-24, VD33-19 retired) · index [EDU-EP33-BOARD-R3](storyboard.md) · voice lock [EDU-EP33-VOICE-R3](voice-measure-r3.md) / [json](voice-measure-r3.json) (user-approved 2026-11-22) · approved look frames LF-FACE, LF-ROOM, LF-STUDY, LF-CCTV (store `projects/edu/EDU/looks/EP33-LF-*-gate-r2/`; [build notes](../build-notes.md)) · delivery record [../delivery.md](../delivery.md)
Target: branch `claude/ep32-inquiry-de7ab3` at `5cfd46b` plus the uncommitted EP33 work (`src/painted/edu33/`, `src/painted/kit/cctv.tsx`, `kit/animals.ts` `guilt` and `seatedFinish`) · 30 fps · **durationFrames 2380** (speech ends G2318, hold to G2380) · 1080 × 1920 portrait · composition offset 0 · audio `public/narration/EDU-EP33-SHORT-narration-v1.wav` (79.35 s)
Evidence: runtime unverified (gate compositions only) · render/samples: the four W3 gate stills · audio/subtitle sync: measured read only; word onsets from Whisper large-v3-turbo on the delivered file (`out/logs/ep33-words-r3.json`, about ±6 f; L14 to L16 not recognised, so those anchors are syllable estimates) · projections: kit `camPoint`/`camUnit` via [timed-projection.ts](timed-projection.ts) (log `out/logs/ep33-timed-projection.log`) · user approval: storyboard BOARD-R2 27/27 ok, voice r3 approved; this sheet not yet reviewed

## Intent and continuity

Before → after: f0 shows the guiltiest dog face (hook proof) and the pull-out shows the real culprit beside him (B01); every crime is played as irony at the same master vantage, with the evidence on or near Som and the owner never looking at her (B02, B04, B05); the cool study room makes "this really happened" felt, and the viewer sees the face switch on at the scold, not at the biscuit (B03); the owner escalates to a wanted poster and a camera (B06); the CCTV pays everything (B07), the owner turns on Som, and the ending mirrors the opening line-up while Khaotu's tail starts to sweep.

Concealed until named: the study look until L06; the poster until L23; the camera until L14; the CCTV view until L16; Som's IR eye-shine until L24. Never on screen: the brief's binding list ([visual intent](film-brief.md#visual-intent)); since R3 there is **no second study, no coin and no 96-owner grid**, and no "งานวิจัยจริง" outside B03.

Previous/next scene: none (one-scene Short). Every transition is a hard cut except the CCTV punctuation (record scratch and 10 f of silence, B06-SH02 → B07-SH01). Intentional reverse angle: B06-SH02 looks at the front wall (corner M), the only shot facing +z; it is bracketed by night shots so the axis change reads as a new place in the room.

### Clocks and conventions

- **G** = composition frame (offset 0). **L** = shot-local frame = G − shot start. Ranges half-open `[start, end)`. Seconds → frames `floor(s × 30 + 0.5)` on the r3 timeline (0 = L01 file start).
- Anchors: `env` = speech on/off or pause edges from the r3 envelope (±1 f); `W` = Whisper word onset (±6 f; Editor may move such an event to the nearest envelope dip without a sheet revision); `est` = syllable-count estimate (L16), ±8 f.
- **Spaces** (brief [set plans](film-brief.md#set-plans-metres-estimates)): Space L (living room, origin floor midway between the pet spots K and S, +x right in the master view, +y up, +z toward the master camera), Space B (bedroom, origin the dog-bed centre), Space S (study, origin the white X). Camera line: `cam: eye (x, y, z) → (…), yaw a → b, pitch, f, hy, cx` in the kit yaw camera (`kit/ycam.ts`: yaw 0 looks −z, + turns toward +x, pitch + looks up, `f` px, `hy` horizon row, `cx` principal offset px). One `YCam` per plate; camera keys ease in-out (`mixYCam`) unless stated.
- **Set changes since the brief** (Film, this revision): (1) the kitchen counter peninsula moves to z +0.45..+1.60 (was −0.30..+1.40) so a 0.8 m aisle opens in front of the fridge for B06-SH01; the plate moves to (+2.45, 0.90, +0.95). The counter is off-frame in every approved gate. (2) The sofa is not painted in the MV plates (see B02-SH01).
- **Baseline:** VD33-03 (brief). Lead heights below are projected silhouettes scaled from the measured gates (Khaotu 231 px and Som 155 px at `ROOM_CAM`, Khaotu head 560 px at `FACE_CAM`, DOG A 282 px at `STUDY_CAM`); people 1.75 m, four heads (head about 0.44 m). Lead rule ≥ 480 px ([boss rules](../../../../docs/boss-asset-workflow.md#latest-production-rules)); the deliberate wides (MV, CCTV wide) are recorded exceptions (VD33-03).
- **Chrome** (VD33-15, brief): `@TamMaiLa` top-left G0–G2380. Label slot (top 170, 24 px, x 120): "เรื่องสมมุติ" **G0–G89**, then empty; "งานวิจัยจริง" **G560–G1178** (on the B03-SH01 cut, off on the B04-SH01 cut); empty everywhere else, including all of B06 and B07.
- **Captions** (VD33-22): EP26 look, scale 1.4 (71.4 px), stroke only, no `CaptionShade` (user, 21 Nov 2026), bottom edge y 1344, one line per card, ≥ 15 f; staging band y 1230–1344. Cards are in [Caption cards](#caption-cards).
- **Hands:** mittens throughout. Arm work: OWNER (P41, P09, P10, `new: poster-press`, `new: reach-overhead`), STUDY OWNER A (`new: finger-wag`, P41), RESEARCHER (`new: pocket-slip`, P44, P17) — [hand-drawing skill](../../../../.claude/skills/hand-drawing/SKILL.md) and the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) on rendered frames.

## Baseline and assets

| Asset / capability | Owner path (checkout above) | Status | Gap / consumer |
| --- | --- | --- | --- |
| Space L (walls, door, chart, shelf, vase, fridge, counter, rug, evidence C1), `ROOM_CAM`, `FACE_CAM`, `paintChart`, `paintSofa`, `paintEvidence` | `src/painted/edu33/room.ts` | exists-unintegrated (LF-ROOM, LF-FACE r2) | counter move; C2/C3 evidence, night and morning light, new-item variants for B07; G-ROOM |
| KHAOTU, SOM casting, K/S anchors, `seatedFinish` | `src/painted/edu33/cast.ts`; `kit/animals.ts` | exists-unintegrated | all new pet motions below |
| Dog `guilt` 0..1 opt-in | `kit/animals.ts` (`AnimalPose.guilt`), `tests/edu33-guilt.test.ts` | exists-unintegrated (kit, uncommitted) | ramps on the shot clock (B02-SH02, B03-SH04, B07-SH05); motion untested |
| Space S, DOG A, OWNER A, RESEARCHER, `STUDY_CAM` | `src/painted/edu33/study.ts` | exists-unintegrated (LF-STUDY r2) | clipboard missing (request R2); DOG B, OWNER B, plate B; G-STUDY |
| CCTV picture (`CctvPicture`, tint `infrared`, zoom, blur) and the M camera | `src/painted/kit/cctv.tsx`, `tests/cctv.test.ts`; `edu33/gates.tsx` `M_CAM` | exists-unintegrated (LF-CCTV r2) | `hy` 960 → 860 for the block (request R4); running timestamp, 10 fps hold, time jumps; G-CCTV |
| Captions EP26 look | `src/painted/edu26/captions26.ts`; EP32 `captions32.ts` | existing-integrated (pattern) | EP33 card data (Editor) |
| Label slot with timed opacity | `src/videos/edu-ep32/chrome-data.ts` | existing-integrated (pattern) | EP33 timings above (Editor) |
| Pet motions `new: paw-lick`, `whisker-stuffing`, `cat-rip`, `carry-in-mouth`, `paw-swipe`, `teary-eyes`, `look-up`, `tail-floor-sweep`; cat eye-shine | — | missing | B01-SH02, B02-SH04, B04-SH03, B06, B07 |
| People poses `new: finger-wag`, `pocket-slip`, `poster-press`, `reach-overhead` | — | missing | B03-SH01/SH02, B06-SH01/SH02 |
| Props `new: chalk-outline` (draw-on), `evidence-tag`, torn cushion and stuffing fall, ปลาทู and tail, shards, dust ring, `wanted-poster`, `home-camera`, step stool, white flag, `speech-bubble` (speech tail), phone screen with the CCTV still | — | missing | see shots |
| Memory grade and vignette (B02-SH03) | `kit/screen.tsx` `Grade`, vignette per DF-20261030 | existing-integrated | Space B set missing |

Findings: DF-20261029-painted-timeline-dissolve (panels and split halves are separate plates mixed as pictures: B03-SH03, B04-SH02); DF-20261030-painted-screen-layers-overlay (memory vignette only on B02-SH03, CCTV overlay only on B07-SH01–SH03). Revalidation as recorded in the brief. Fallbacks are in each decision (brief) and below where a shot adds one.

**Retired by SCRIPT-R3 (do not build):** B06-SH03, B06-SH04, decision VD33-19 and its assets: Space S sage re-dress, STUDY OWNER C (`woman-tied`), STUDY DOG C (`dog-chihuahua`), the stopwatch stand, the 96-owner grid, the coin flip.

## Shot map

| Shot | Beat | Range G [start, end) | Frames | VO line | Claims / clues | Runtime mapping |
| --- | --- | --- | ---: | --- | --- | --- |
| B01-SH01 | B01 | [0, 124) | 124 | L01 | hook (HK01) | planned `src/painted/edu33/` |
| B01-SH02 | B01 | [124, 210) | 86 | L02 | CL01 plant (paw-lick) | planned |
| B02-SH01 | B02 | [210, 318) | 108 | L03 | crime 1 | planned |
| B02-SH02 | B02 | [318, 403) | 85 | L04 (OWNER) | — | planned |
| B02-SH03 | B02 | [403, 469) | 66 | L05 | alibi | planned |
| B02-SH04 | B02 | [469, 560) | 91 | L19 | refrain 1 | planned |
| B03-SH01 | B03 | [560, 682) | 122 | L06 | F003 (tag on) | planned |
| B03-SH02 | B03 | [682, 812) | 130 | L20 | F003 | planned |
| B03-SH03 | B03 | [812, 943) | 131 | L07 | F003, SF05 | planned |
| B03-SH04 | B03 | [943, 1060) | 117 | L08 | F002, CL03 | planned |
| B03-SH05 | B03 | [1060, 1179) | 119 | L21 | F007, SF06 (tag off at end) | planned (restored) |
| B04-SH01 | B04 | [1179, 1258) | 79 | L09 | crime 2 | planned |
| B04-SH02 | B04 | [1258, 1366) | 108 | L10 | — | planned |
| B04-SH03 | B04 | [1366, 1497) | 131 | L11 (KHAOTU) | — | planned |
| B05-SH01 | B05 | [1497, 1560) | 63 | L12 first half | crime 3 | planned |
| B05-SH02 | B05 | [1560, 1645) | 85 | L12 second half | — | planned |
| B05-SH03 | B05 | [1645, 1757) | 112 | L22 | refrain 2 | planned |
| B06-SH01 | B06 | [1757, 1832) | 75 | L23 | — | planned |
| B06-SH02 | B06 | [1832, 1908) | 76 | L14 | camera plant | planned (trimmed) |
| B07-SH01 | B07 | [1908, 2022) | 114 | L16 | reveal | planned |
| B07-SH02 | B07 | [2022, 2124) | 102 | L24 | reveal | planned |
| B07-SH03 | B07 | [2124, 2216) | 92 | L25 | CL03 payoff | planned |
| B07-SH04 | B07 | [2216, 2245) | 29 | L17 (OWNER) | — | planned |
| B07-SH05 | B07 | [2245, 2320) | 75 | L18 | refrain 3, CL01 payoff | planned |
| B07-SH06 | B07 | [2320, 2380) | 60 | hold | ending | planned |

Retired IDs (never reused): B06-SH03, B06-SH04 (SCRIPT-R3).

## B01-SH01 — the guiltiest face (hook)
Range: G [0, 124), L = G. Label "เรื่องสมมุติ" G0–G89.
Direction: f0 = Khaotu's guilty face full frame (the approved LF-FACE gate frame is this shot's L0). Eyes near y 616, head about y 424–984 (measured gate). On "ที่สุดในบ้าน" his eyes slide aside and back; ears twitch flatter. Nothing in the caption band but chest and paw.
Staging: KHAOTU at K (−0.32, 0, 0), front, `guilt` 1.0 from L0 (paw lifted, lip-lick at L80–L92). Eyes aside L40 → L52 → back L64 (W "ที่สุด" G41, "บ้าน" G53). Ears flatten 10 % more at L44–L50. Depth: chart (back wall z −1.0) → Khaotu.
Camera: `cam: eye (−0.32, 0.66, 0.89) → (−0.32, 0.66, 0.84), yaw −2 → 0, pitch −1, f 2050, hy 470` (start = `FACE_CAM`, gate-measured); L0–L123 ease in-out. Head 560 → 593 px (projected).
VO + subtitles: L01 "หมาที่ทำหน้ารู้สึกผิดที่สุดในบ้าน… อาจเป็นตัวเดียวที่ไม่ได้ทำอะไรเลยนะ" (env G5–G117). Cards C01, C01b, C02, C02b.
Sound: noir bed (piano + brushed snare, about 92 bpm, minor, sly) from L0, low-medium, ducked under VO; afternoon room tone with a faint fan tick and distant birds from L0 (NEEDS-GEN). Cue S01 L44 (W): piano "dun-dun", two low upright-piano notes, the second lower (L44, L56), dry room, 0.8 s, mock-ominous (NEEDS-GEN).
Mix intent: hold (sly), small hit on S01.
Cut: hard cut at G124 to B01-SH02 (size jump head 593 px → about 318 px).
Build: hard — first timed use of `guilt` with eye and ear acting; start from `edu33/room.ts` `FACE_CAM`, `cast.ts` `paintKhaotu`, `kit/animals.ts` `guilt`; `dog-golden + soft, sit, guilt 1.0`.
Entry → exit: guilt 1.0 throughout; eyes aside then back; paw lifted.
Acceptance: | L0 | identical to the approved LF-FACE r2 still (head ≥ 540 px, above y 1200) | frame vs store still | · | L44–L64 | eyes slide aside and back, sting lands on "ที่สุดในบ้าน" | draft clip | · | G89/G90 | label gone from G90 | frame |

## B01-SH02 — the culprit licks her paw (pull-out)
Range: G [124, 210).
Direction: the hook's large move: from a medium close on Khaotu, pull out and truck right to the **line-up two-shot** (Khaotu left, Som right, chart between them). This end frame is the reference for B07-SH05's start. Som is off-frame right at L0 and enters by the move.
Staging: KHAOTU at K, `guilt` 1.0 hold. SOM at S (+0.32, 0, 0), front, spotless, lids 0.5, `new: paw-lick` loop (forepaw to mouth, tongue, eyes half shut), licks at L2, L28, L54.
Camera: `cam: eye (−0.32, 0.60, 1.15) → (0.0, 0.55, 1.60), yaw 0, pitch −1 → −2, f 1500 → 1000, hy 560 → 640`; L0–L70 ease out, hold L70–L85. Projected: L0 Khaotu 1006 px (head about 318 px), Som off-frame (x 1367); end Khaotu 481 px at x 342, Som 354 px at x 738, feet y 945, chart x 403–674.
VO: L02 "ส่วนตัวที่ทำ… นั่งเลียเท้าอยู่ข้าง ๆ นี่ไง" (env G131–G203). Cards C03–C04.
Sound: music **out** on the cut (L0, dead stop); room tone continues. S02 L2/L28/L54: close wet paw-lick Foley, a small cat tongue rasping on fur, three slow licks, very close, dry, about 1.5 s total, smug and unbothered (NEEDS-GEN; the same file returns in B07-SH05/SH06).
Mix intent: drop (dry topper).
Cut: hard cut G210.
Build: hard — first build of SOM in Space L motion + `new: paw-lick`; large camera move; start from `cast.ts` `paintSom`, `room.ts` `paintChart`; `cat-orange-tabby {soft} ×1.6, sit, new: paw-lick`.
Entry → exit: Khaotu guilt 1.0 → same; Som licking → licking (loop phase recorded for B07-SH05).
Acceptance: | L70–L85 | Khaotu ≥ 480 px, both pets above y 1200, chart centred between them | measure | · | L0–L85 | no music; three licks audible | draft clip |

## B02-SH01 — day one: the torn cushion (master vantage MV)
Range: G [210, 318).
Direction: MV establishing wide (VD33-02, deliberate wide: Khaotu 231 px, recorded exception — the room is the information). First half Khaotu sits up straight, chest out, happy (the good boy); on "วันแรก หมอนขาด" stuffing drifts down through frame, settles, and a chalk outline draws itself round the torn cushion at C1 with tag 1. Som has tiny tufts on her whiskers.
Staging: KHAOTU K, front, happy sit, mouth open L0–L65; chest drops a little and mouth closes L66–L80 (he hears the "day one"). SOM S, bored, lids 0.5, `new: whisker-stuffing` (small). Stuffing: 12 tufts fall from y 2.0 → floor in a 0.8 m radius round C1 (−0.95, 0, +0.45), L84–L104 (W "ขาด" G304 → L94 settle); chalk outline 0.6 × 0.5 m round C1 draws on L96–L106; tag 1 at (−0.6, 0, +0.75) pops (scale 0 → 1, 4 f) at L104. Door closed screen-left.
Camera: `cam: eye (−1.30, 0.80, 2.40) → (−1.25, 0.80, 2.30), yaw 24 → 26, pitch −6, f 790 → 810, hy 804, cx 228` (start = approved `ROOM_CAM`). Projected: Khaotu 231 → 248 px, Som 155 → 164 px, C1 (581, 1039) → (533, 1068), door hinge edge leaves frame left at about L60 (knob stays in).
**Sofa decision (open item from W3):** the sofa cannot be a foreground arm from MV (its front arm projects at x −1928); what reads as a dark sliver at x 25–64 is the sofa's back arm. **Film: do not paint the sofa in MV plates**; the foreground depth layer is the falling stuffing nearest the lens. The sofa stays in the CCTV view (M). Request R1.
VO: L03 "ข้าวตูอยากเป็นเด็กดีที่สุดในบ้าน… วันแรก หมอนขาด" (env G218–G314). Cards C05, C05b, C06. C06 continues through G319 on B02-SH02.
Sound: noir bed back a step brighter from L0; room tone. S03 L66 (W "วันแรก"): tiptoe pizzicato bass line, four plucks (score). S04 L90: soft feather 'poof', a burst of cushion stuffing, airy cotton puff, close, 0.6 s (NEEDS-GEN). S05 L96: chalk on a wood floor, one quick loop, 0.33 s (NEEDS-GEN).
Mix intent: lift (brighter) → small hit on S04.
Cut: hard cut G318 (door bang starts the next shot).
Build: easy — set and props on the approved MV; start from `room.ts` `ROOM_CAM`, `paintEvidence`; Khaotu happy sit uses existing `sit` with mouth open.
Entry → exit: cushion torn from L0 (the crime has happened); chalk and tag 1 present at exit; stuffing on the floor.
Acceptance: | L0 | matches LF-ROOM r2 minus the sofa sliver | frame vs store | · | L106 | chalk closed loop, tag 1 legible "1" | frame | · | all | evidence above y 1200 (C1 lowest y 1068) | measure |

## B02-SH02 — "ใครทำ!" (owner in the doorway)
Range: G [318, 403).
Direction: low two-layer from beside Khaotu: OWNER in the doorway O behind, Khaotu foreground. Door bangs open at L0; on "ใครทำ" Khaotu switches from happy to guilt; push on "หน้าฟ้องเลย". Som cropped by the right edge.
Staging: OWNER `man-crop, P41, angry` at O (−1.95, 0, −0.85), front (squared to lens), left mitten on the door edge (door hinge x −2.4, swung in to 70° at L0–L4), right arm P41 pointing at Khaotu from L6; talk mouth on L04. KHAOTU K, front; happy → `guilt` 1.0 over L8–L14 (W "ใครทำ" G321–G328). SOM S, right edge.
Camera: `cam: eye (0.30, 0.62, 1.30) → (0.22, 0.62, 1.15), yaw −36 → −35, pitch +3, f 900, hy 900`; hold L0–L53, push L54–L80 (W "หน้าฟ้องเลย" G371). Projected: Khaotu 507 → 575 px at x 711 → 701 (top y 845 → 831, head above 1110); owner feet (374, 1132), head y 620 → 601. Changed from the board estimate (eye (−0.6, 0.75, +1.6), yaw −11) because that camera put Khaotu off the right edge and the owner on the left edge.
VO: L04 OWNER "ใครทำ!… เห็นมั้ย หน้าฟ้องเลย" (env G324–G398; pauses G342–G356, G364–G372). Cards C07–C08.
Sound: S06 L0: wooden front door thrown open against its stop, hollow bang, room reverb, 0.5 s (NEEDS-GEN). S07 L26 (in the G342–G356 pause): piano "dun-dun", the same two notes as S01 at about −4 dB. Music dead stop at L80; dead air L80–L84.
Mix intent: hit (door) → hold → drop (dead air).
Cut: hard cut G403.
Build: hard — owner P41 in the doorway with the left mitten on the door edge (hand-drawing skill), door swing, talk mouth, guilt ramp; start from `kit/poses-more.ts` P41, `room.ts` door; `man-crop, P41, angry`.
Entry → exit: door closed → open 70°; Khaotu happy → guilt 1.0; owner pointing at exit (he holds that pose into B02-SH04).
Acceptance: | L14 | guilt fully on | frame | · | L0–L84 | owner fully in frame (x 300–460), Khaotu ≥ 480 px | measure | · | L80 | half a beat of dead air audible | draft clip |

## B02-SH03 — memory insert: he was asleep
Range: G [403, 469).
Direction: Space B, Khaotu asleep curled in his dog bed; memory grade (warm, desaturated, vignette, VD33-10). Ear flicks once, one slow breath.
Staging: KHAOTU at bed centre (0, 0.08, 0), `lie`, `lid` 1, curled; ear flick L30–L36; breath (chest scale 1.00 → 1.03 → 1.00) L10–L50.
Camera: `cam: eye (0.6, 0.6, 1.5) → (0.5, 0.55, 1.2), yaw −20 → −16, pitch −16 → −18, f 1000, hy 760`; L0–L65 ease in-out. Projected: lying Khaotu about 284 → 351 px tall, about 600 px long; bed centre (510, 792) → (431, 795).
Look: memory grade on this plate only (DF-20261030); curtain-filtered daylight.
VO: L05 "ซึ่งตอนนั้น ข้าวตูหลับอยู่อีกห้องนะ" (env G407–G464). Card C09.
Sound: music drops to one sustained soft piano note from L0; muffled warm room. S08 L10 and L40: a big dog's soft nasal snore, two breaths, close, muffled bedroom, 2 s, peaceful (NEEDS-GEN).
Mix intent: drop.
Cut: hard cut G469.
Build: easy — small Space B set, existing `lie` + `lid`, `Grade`; start from `kit/animals.ts`, `kit/screen.tsx`.
Entry → exit: asleep → asleep.
Acceptance: | L30 | ear flick visible | draft clip | · | all | grade and vignette on this plate only | frame |

## B02-SH04 — "ส่วนเจ้าส้ม…" refrain 1 (evidence on her)
Range: G [469, 560).
Direction: truck from Khaotu to Som; ends Som centred, lids 0.5, stuffing on her whiskers. The OWNER stands behind the pets, seen from the chest down (head above frame), his P41 arm still pointing screen-left at Khaotu, never at her. One tuft drops off her whisker at the end.
Staging: OWNER moved to **O3 (+0.05, 0, −0.65)**, front, P41 aimed at K (Film: O2 by the door cannot be in this frame; O3 puts him behind Som). SOM S, `new: whisker-stuffing` (close: five white tufts on whiskers and muzzle), lids 0.5, bored; one tuft falls L74–L84. KHAOTU K, guilt 1.0, leaves frame left during the truck.
Camera: `cam: eye (−0.25, 0.50, 1.10) → (0.32, 0.48, 0.95), yaw −4 → 0, pitch −2, f 1100, hy 760`; L0–L60 ease in-out, hold L60–L90. Projected end: Som 652 px centred (x 540, top y 616); owner feet (356, 1049), pointing mitten (163, 63).
VO: L19 "ส่วนเจ้าส้ม… มีนุ่นติดหนวดเต็มหน้าเลย" (env G474–G551). Cards C10–C11.
Sound: music thins under the refrain. S09 L5 (env G474): **the refrain note**, one dry, flat upright-bass pluck, low E, short decay, 0.7 s, deadpan (NEEDS-GEN; one file, same level at B05-SH03 and B07-SH05). S10 L80: a tiny 'pff', a soft breath of air as the tuft falls, 0.2 s (NEEDS-GEN).
Mix intent: release.
Cut: hard cut G560 into the study (tag on).
Build: easy — `new: whisker-stuffing` prop on the built cat, one tuft fall; owner legs and arm in P41 (existing); start from `cast.ts` `paintSom`.
Entry → exit: Som tufts on → one fewer; owner pointing at K throughout.
Acceptance: | L60–L90 | Som ≥ 480 px, centred ± 40 px, lids 0.5 | measure | · | all | owner's pointing arm aims screen-left, his head never in frame | frame |

## B03-SH01 — the study: forbid and leave
Range: G [560, 682). Tag "งานวิจัยจริง" on from L0.
Direction: hard cut into the cool study (LF-STUDY gate = L0). OWNER A wags a finger at DOG A and the biscuit, then walks out through the door; RESEARCHER deadpan by the tripod, clipboard under his left arm.
Staging: biscuit on the X (0, 0, 0). DOG A `dog-thai + soft, sit` at (−0.6, 0, +0.3), front, eyes on the biscuit, tail sweeping. OWNER A `woman-pixie, P41, stern` at (+0.6, 0, +0.2), `new: finger-wag` L27–L60 (W "เจ้าของสั่ง" G587), turns at L62 (front → back view, a 4 f in-shot view change) and walks to the door (+1.25, 0, −1.9) L62–L104, exits L105. RESEARCHER `man-shaved + doctor, P44, deadpan` at (−0.31, 0, −1.4) (gate spot), clipboard under the left arm (request R2).
Camera: `cam: eye (−1.2, 1.1, 3.0) → (−1.0, 1.05, 2.6), yaw 12 → 18, pitch −10, f 1000, hy 792, cx −100` (start = approved `STUDY_CAM`). Projected: DOG A 282 → 334 px; owner head y 392, at the door y 467; researcher head y 462 → 430.
VO: L06 "ในการทดลองหนึ่ง… เจ้าของสั่งหมาห้ามกินขนม แล้วออกจากห้อง" (env G567–G672). Cards C12–C14.
Sound: lab cue enters on the cut L0 (pizzicato strings and marimba, about 100 bpm, major, tidy and curious; NEEDS-GEN); clean HVAC room tone (NEEDS-GEN). S11 L64, L76, L88, L100: footsteps on vinyl, light flats, small room (NEEDS-GEN). S12 L105 (W "ห้อง" G667): a light interior door latch click, small room, 0.3 s (NEEDS-GEN).
Mix intent: lift (new world).
Cut: hard cut G682.
Build: hard — owner `new: finger-wag` and walk-out (arm work, walk cycle); start from `edu33/study.ts` `STUDY_CAM`, `paintStudy`; `woman-pixie, P41 + new: finger-wag`.
Entry → exit: owner present → gone (door closed); biscuit on X; researcher at the tripod.
Acceptance: | L0 | matches LF-STUDY r2 plus the clipboard | frame | · | L0–L121 | tag visible, no other text | frame | · | L105 | door click on "ห้อง" | draft clip |

## B03-SH02 — the researcher pockets the biscuit
Range: G [682, 812).
Direction: the researcher steps to the X, picks up the biscuit, slips it into his right coat pocket, stands hands behind his back, whistling, eyes up; OWNER A comes back into the doorway; on "หลอก" he holds the clipboard at his chest and tells her, deadpan, one nod. DOG A watches the pocket.
Staging: RESEARCHER walks (−0.31, 0, −1.4) → (0.05, 0, −0.35) L0–L24, front; `new: pocket-slip`: bends, right mitten to the biscuit L26 (W "เก็บ" G710), up and into the right coat pocket L36–L44, clipboard stays under the left arm; P44 L46–L64 eyes up; P17 clipboard at the chest L66 (W "หลอก" G748), one nod L84 (W "มัน" G764). OWNER A enters the doorway (+1.25, 0, −1.9) → (+1.0, 0, −1.3) L56–L76, front. DOG A head follows the pocket (headCock) L36–L60.
Camera: `cam: eye (0.15, 1.15, 2.30) → (0.10, 1.10, 2.00), yaw −6 → −2, pitch −12, f 1000, hy 760`; L0–L129 ease in-out. Projected: researcher at the X head y 298 → 240, feet y 963 → 992 (about 750 px); DOG A 363 → 429 px; owner in head y 330.
Props and hands: biscuit X → right mitten L26 → pocket L44 (detached into the coat, not visible after). Clipboard left armpit L0–L65 → both mittens at the chest L66 → end.
VO: L20 "นักวิจัยแอบเก็บขนมไป… แล้วหลอกเจ้าของว่า "มันกินแล้ว"" (env G688–G802; pause G735–G743). Cards C15–C17.
Sound: lab cue continues. S13 L42: a small dry biscuit snapping in cloth, muffled, 0.3 s (NEEDS-GEN). S14 L46: a man's soft two-note whistle, rising then falling, dry, 0.8 s, too casual, under VO (NEEDS-GEN). S15 L66: a pen tick on a clipboard, close, 0.15 s (NEEDS-GEN).
Mix intent: hold, small comic hits.
Cut: hard cut G812.
Build: hard — researcher arm work (pick up, pocket, P44, P17) and a walk; owner walk-in; start from `study.ts`, `kit/poses.ts` P17, `poses-more.ts` P44; `man-shaved + doctor, new: pocket-slip`.
Entry → exit: biscuit on X → in pocket; owner away → in the doorway; clipboard under arm → at chest.
Acceptance: | L26–L44 | the mitten that takes the biscuit is the one that reaches the pocket (right); the clipboard never leaves the left side until L66 | frames + anatomy check | · | L84 | one deadpan nod, no smile (SF07b) | frame |

## B03-SH03 — split screen: the innocent dog looks guiltier
Range: G [812, 943).
Direction: VD33-13 split: left plate A (OWNER A scolds DOG A, who did not eat: full guilt), right plate B (OWNER B scolds DOG B, crumbs on its muzzle: milder). On "หนักกว่า…ซะอีก" the cream divider slides right until A fills 65 %.
Staging (each plate, Space S): dog at (−0.6, 0, +0.3), front; owner standing behind it at (−0.6, 0, −0.5), front, P41 pointing down at the dog, scolding mouth. Plate A: DOG A `guilt` 1.0 (paw lift, lip-lick L40–L52), OWNER A. Plate B: `dog-black-lab + soft, sit, guilt 0.5`, crumbs on the muzzle, `man-spiky, P41, stern`; room mirrored in x so the halves face each other.
Camera (both plates): `cam: eye (−0.6, 0.90, 1.90) → (−0.6, 0.88, 1.75), yaw 0, pitch −8, f 900, hy 760`; push L0–L130. Projected: dog 433 → 475 px (plate A; DOG B ×1.16 taller), owner head y 291 → 258, both centred on x 540 of the plate, which is masked to its half.
Screen layout (screen px, origin top-left): plate A visible x 0–538, plate B x 542–1080, divider 4 px cream `#efe6d2` at x 538–542, L0–L73; divider slides to x 700–704 over L74–L88 (W "หนักกว่า" G886), ease out; each plate's centre recentres in its half as it resizes.
VO: L07 "หมาที่โดนดุฟรี ๆ… ทำหน้ารู้สึกผิดหนักกว่าตัวที่กินจริงซะอีก" (env G818–G933). Cards C18–C20.
Sound: lab cue continues, drops out L38–L44 (the "…", W G850–G856). S16 L15 (W "โดนดุ" G827): cartoon slide-whistle down (library candidate `comedy_slide-whistle-droop_01`, Ton checks fit). S17 L74: a soft whoosh for the divider slide, 0.3 s (NEEDS-GEN).
Mix intent: hit, silence, release.
Cut: hard cut G943.
Build: hard — DOG B new casting, two scolding owners, two plates composited (DF-20261029); start from `study.ts`; `dog-black-lab + soft, sit, guilt 0.5`; `man-spiky, P41, stern`.
Entry → exit: divider centre → 65/35.
Acceptance: | L60 | A reads guiltier than B at 540 px without text | frame | · | L88 | divider at x 700–704 | measure | · | all | faces above y 1200 | measure |

## B03-SH04 — the switch-on: guilt arrives with the scold
Range: G [943, 1060).
Direction: close on DOG A. First the biscuit rises out of the frame top (hand off-frame), A's face stays easy, tail wagging; then OWNER A's legs enter frame left, her shadow falls over the dog; on "โดนดุ" the face switches to guilt in 6 frames.
Staging: DOG A front, `guilt` 0, `wag`; biscuit lifts from the floor in front of it (−0.6, 0, +0.55) up out of the top L0–L30. OWNER A legs enter from frame left: feet (−1.1, 0, +0.55) → (−0.8, 0, +0.55) L36–L54 (legs only, x about 100); shadow wash over the dog L50–L60. Switch `guilt` 0 → 1.0 over L62–L68 (W "โดนดุ" G1004); tail stops wagging and tucks with it. Hold to L116.
Camera: `cam: eye (−0.6, 0.45, 1.25) → (−0.6, 0.45, 1.05), yaw 0, pitch −2, f 1100, hy 760`; L0–L116 ease in-out. Projected: dog 937 → 1182 px, top y 298 → 187 (face above y 600); legs x 98–113.
VO: L08 "ในการทดลองนั้น หมาทำหน้าผิดตอนโดนดุ… ไม่ใช่ตอนที่ไปทำผิด" (env G949–G1050). Cards C21–C23.
Sound: lab cue lighter. S18 L62: a small toggle switch click with a faint electric hum swell, 0.3 s, comic precision (NEEDS-GEN).
Mix intent: hold → hit on the switch.
Cut: hard cut G1060.
Build: hard — guilt ramp on the shot clock, legs and shadow entering; start from `kit/animals.ts` `guilt`, `study.ts`.
Entry → exit: biscuit present → gone; face easy → guilt 1.0.
Acceptance: | L61 / L68 | guilt 0 / 1.0, the change lands on "โดนดุ" | frames + draft clip | · | all | no hand, no raised object over the dog | frame |

## B03-SH05 — the white flag (restored)
Range: G [1060, 1179). Tag "งานวิจัยจริง" on to the end of the shot.
Direction: medium close on DOG A, a slow orbit; its tail lifts a tiny white flag on a stick from the tuft and waves; a white cartoon **speech bubble** from its mouth carries "ใจเย็นนะพี่… อย่าดุผมเลย" (VD33-24, SF06: styled as the dog talking). Restored by SCRIPT-R3 (L21); unchanged from BOARD-R2.
Staging: DOG A front, `guilt` 1.0 hold. Flag (white cloth 0.06 × 0.04 m on a 0.12 m stick at the tail tip) rises L30–L40 (W "หน้านั้น" G1093), waves 2 Hz L40–L110. Bubble (screen space, anchored to the projected mouth anchor, tail pointing to the mouth at about (518–552, 764); body above-right, inside x 560–1000, y 430–700, above y 1100) scales in L64–L68 (env pause end G1128 ±; W "ใจ" G1124), holds to L118. Bubble text: "ใจเย็นนะพี่… อย่าดุผมเลย" in the Thai caption font, two lines max.
Camera: orbit round DOG A at radius 0.9 m: `cam: eye (−0.475, 0.45, 1.19) → (−0.663, 0.45, 1.198), yaw −8 → +4, pitch −2, f 1050, hy 760`; L0–L118 ease in-out. Projected: dog 944 px, centred; mouth x 518 → 552.
VO: L21 "นักวิจัยมองว่า หน้านั้นคือ "ใจเย็นนะพี่… อย่าดุผมเลย"" (env G1067–G1173; pause G1121–G1128). Cards C24–C26.
Sound: S19 L44 and L56: a small cloth flag flapping twice, close, 0.4 s, sheepish (NEEDS-GEN). The lab cue resolves on a cadence ending at L110 and stops at the cut.
Mix intent: release.
Cut: hard cut G1179 (tag off, noir back).
Build: hard — tail flag motion and `new: speech-bubble` with a speech tail anchored to the mouth; start from `kit/props-edu31.ts` `paintBubble` (thought bubble) as the base.
Entry → exit: guilt 1.0; flag down → waving; bubble absent → shown.
Acceptance: | L68–L118 | bubble legible, tail at the mouth, above y 1100 | frame | · | L118 / L119 | tag on / off | frame |

## B04-SH01 — day two: the plate and the fish tail
Range: G [1179, 1258).
Direction: from the rug toward the kitchen: a pure **tilt** from the empty plate on the counter down to the fish tail on the floor at C2 with its chalk and tag 2. Changed from the board (MV side, pan + tilt) because the plate and the tail lie on one vertical plane from this spot, so a single tilt carries the idea.
Staging: plate (r 0.12) at (+2.45, 0.90, +0.95) on the moved counter, empty, rocks once L6–L14. Fish tail at C2 (+0.95, 0, +0.5), chalk round it, tag 2 at (+1.2, 0, +0.7). No characters.
Camera: `cam: eye (−0.20, 1.20, 0.35) → (0.0, 1.12, 0.35), yaw 103 → 98, pitch −6 → −38, f 1000, hy 900`; hold L0–L19, tilt L20–L64 (W "หาย" G1242), hold to L78. Projected: plate (536, 905) at L0 → (660, 251) at end; tail (551, 1101), tag 2 (650, 945).
Look: afternoon, slightly cooler than day one.
VO: L09 "แต่วันที่สอง ปลาทูบนเคาน์เตอร์หาย" (env G1184–G1253). Cards C27–C28.
Sound: noir bed returns on the cut, a little faster. S20 L6: an empty ceramic plate rocking once on a counter, 0.4 s (NEEDS-GEN). S21 L64: a small fish tail flopping on a wood floor, wet, 0.3 s (NEEDS-GEN).
Mix intent: lift (escalation).
Cut: hard cut G1258.
Build: easy — camera tilt across built props; start from `room.ts` (counter box moved, request R1).
Entry → exit: plate empty; tail and chalk present (stay for B05 and B07).
Acceptance: | L64–L78 | tail, chalk and tag 2 above y 1200 | measure |

## B04-SH02 — triptych: angry, guilty, full
Range: G [1258, 1366).
Direction: VD33-16, three full-width painted close panels stacked, each sliding in from the right on its word: OWNER (angry, P09, chest crop), KHAOTU (guilt 1.0), SOM (full: lids 0.55, a fish-skin flake at the mouth corner, slow lip-lick, not grinning).
Screen layout (px, origin top-left): panel bands P1 y 150–500, P2 y 504–854, P3 y 858–1208 (4 px cream gaps `#efe6d2`); each panel slides from x +1080 → 0 in 6 f, ease out: P1 L2–L8 (W "เจ้าของ" G1259), P2 L41–L47 (env pause end G1300), P3 L77–L83 (env pause end G1336). Fixed plane per panel; layer order: background `#2b2622` → panels → captions.
Panel plates (one camera each, rendered full frame and masked to its band; face centre on the band centre):
- P1 OWNER at O2 (−1.85, 0, −0.35), front, P09: `cam: eye (−1.85, 1.53, 1.45) → (−1.85, 1.53, 1.35), yaw 0, pitch 0, f 1000, hy 325`; face about 244 → 259 px.
- P2 KHAOTU at K: `cam: eye (−0.32, 0.56, 1.00) → (−0.32, 0.56, 0.93), yaw 0, pitch 0, f 1000, hy 679`; head about 243 → 261 px.
- P3 SOM at S: `cam: eye (0.32, 0.48, 0.75) → (0.32, 0.48, 0.70), yaw 0, pitch 0, f 1000, hy 1033`; head about 240 → 257 px; lip-lick L88–L100.
(Panel face sizes are formula estimates from the four-head person and the gate head sizes; Boss measures.)
VO: L10 "เจ้าของหน้าโกรธ ข้าวตูหน้าผิด… เจ้าส้มหน้าอิ่ม" (env G1263–G1360; pauses G1289–G1300, G1320–G1336). Cards C29–C31.
Sound: S22 L2, L41, L77: a wooden gavel on a block, dry courtroom, 0.25 s each, the third softer (NEEDS-GEN). S23 L62 (in the G1320–G1336 pause): the "dun-dun" as a sad muted trumpet, two notes, 0.8 s (NEEDS-GEN). S24 L80–L106: a satisfied purr, 1 s slice (library candidate `creature_cat-purr_01`, Ton checks fit).
Mix intent: hit, hit, hit (third softer).
Cut: hard cut G1366.
Build: easy — three close plates of built faces plus a screen-space panel layout (no precedent; DF-20261029 panels as pictures); start from `kit/poses.ts` P09, `cast.ts`.
Entry → exit: empty → three panels.
Acceptance: | L83–L107 | three faces read at once; P3 ends above y 1208 and its face above y 1200 | frame + measure |

## B04-SH03 — "ผมยังไม่ได้ทำอะไรเลยนะ… แต่ขอโทษครับ"
Range: G [1366, 1497).
Direction: close on Khaotu; eyes glisten (`new: teary-eyes`); on "ขอโทษครับ" a small bow: head lowers 10°, ears flatten. Mouth closed (inner voice).
Staging: KHAOTU K, front, `guilt` 1.0; teary eyes ramp 0 → 1 over L20–L40 (two highlight beads on the lower lids, no drip); bow L105–L117 (env pause end G1471), ears flatten with it; hold to L130.
Camera: `cam: eye (−0.32, 0.62, 1.00) → (−0.32, 0.60, 0.90), yaw −3 → +2, pitch −1, f 1500, hy 560`; L0–L130 ease in-out. Projected: whole dog 1156 → 1283 px, top y 299 → 241, head about 366 → 406 px (face y about 300–700).
VO: L11 KHAOTU "ผมยังไม่ได้ทำอะไรเลยนะ… แต่ขอโทษครับ" (env G1370–G1492; pauses G1421–G1448, G1455–G1471). Cards C32–C33.
Sound: music thins to the bass alone from L0; the inner voice close and dry (Editor). No SFX.
Mix intent: drop.
Cut: hard cut G1497.
Build: hard — `new: teary-eyes` and the bow (face work); start from `kit/animals.ts` `guilt`.
Entry → exit: dry eyes → teary; head level → bowed 10°.
Acceptance: | L117 | bow lands on "ขอโทษครับ" | draft clip | · | all | mouth closed | frame |

## B05-SH01 — day three: the vase
Range: G [1497, 1560).
Direction: under the shelf: the celadon shards at C3, the chalk vase outline drawing itself, tag 3. A full beat of silence before the cut.
Staging: shards at C3 (+1.2, 0, −0.4), r 0.35, already on the floor at L0 (the crime happened off-screen; the smash plays on the word, as sound only). Chalk outline draws on L44–L56; tag 3 at (+0.85, 0, −0.25) pops L56–L60.
Camera: `cam: eye (0.62, 0.55, 0.90) → (0.70, 0.50, 0.75), yaw 17 → 19, pitch −18 → −20, f 1000, hy 760`; L0–L62 ease in-out. Projected: shards (655, 817) → (613, 791), tag 3 (448, 844) → (371, 828).
Look: cooler afternoon.
VO: L12 first half "แล้ววันที่สาม แจกันแตก…" (env G1501–G1552; pauses G1522–G1530, G1552–G1567). Cards C34–C35.
Sound: S25 L41 (W "แตก" G1538): a thin celadon vase hitting a wood floor and breaking into a few large pieces, bright, room reverb, 1.0 s (NEEDS-GEN). S26 L50: ticking clock enters (library candidate `mechanical_soft-clock-ticks-slow_01`, Ton checks fit). Music stops at L55 (env G1552): the full beat of silence runs G1552–G1567 across the cut.
Mix intent: hit → silence.
Cut: hard cut G1560 inside the silence.
Build: easy — shards, chalk draw-on, tag 3; start from `room.ts` `paintEvidence`.
Entry → exit: shards present; chalk and tag 3 added.
Acceptance: | L56–L62 | tag "3" legible, all evidence above y 1200 | measure |

## B05-SH02 — the face is on before the door opens
Range: G [1560, 1645).
Direction: at the front door: the closed door at frame left with its knob; Khaotu at D, body toward the door, head turned to camera, guilt already on. The key scrapes, the knob jiggles; the door never opens in this shot.
Staging: KHAOTU at D (−1.6, 0, −0.35), body `left` (facing the door, −x), head turned to camera (`look`), `guilt` 1.0 from L0. Knob at (−1.6, 0.95, −1.0) jiggles ±8° L10–L40 and L52–L70.
Camera: `cam: eye (−0.75, 0.62, 0.95) → (−0.85, 0.62, 0.75), yaw −38 → −34, pitch −2, f 1050, hy 900`; L0–L84 ease in-out. Projected: Khaotu 521 → 604 px (top y 758 → 741); knob (812, 694) → (742, 677).
VO: L12 second half "ประตูยังไม่ทันเปิด ข้าวตูทำหน้าผิดรอแล้ว" (env G1567–G1640). Cards C36–C37.
Sound: clock ticking continues. S27 L7 and L28: a house key scraping into a brass lock and fumbling, heard from inside the room, close, 1.2 s each (NEEDS-GEN).
Mix intent: hold (tension).
Cut: hard cut G1645.
Build: easy — knob prop jiggle; Khaotu `left` body with head turned (existing) and built guilt; start from `room.ts` door.
Entry → exit: door closed → closed.
Acceptance: | all | Khaotu ≥ 480 px, face above y 1200, door never opens | measure + frame |

## B05-SH03 — "ส่วนเจ้าส้ม…" refrain 2 (where she sits)
Range: G [1645, 1757).
Direction: crane up from the shards to the shelf; ends with Som curled exactly inside the vase's clean dust ring, centred, lids 0.5.
Staging: SOM `curl` on the shelf at the ring (+1.2, 1.30, −0.88), profile-to-front (front view held), lids 0.5. Dust ring r 0.09.
Camera: `cam: eye (1.00, 0.70, 1.40) → (1.18, 1.38, 0.55), yaw 4 → 0, pitch −10 → 0, f 1100 → 1200, hy 760`; hold L0–L27, crane L28–L100 (W "นั่ง" G1673 to "เป๊ะ" G1745), hold to L111. Projected: L0 shards (583, 977), Som above frame; end Som 481 px at (557, 827), top y 346.
VO: L22 "ส่วนเจ้าส้ม… นั่งอยู่บนชั้น ตรงที่แจกันเคยตั้งพอดีเป๊ะ" (env G1650–G1751). Cards C38–C40.
Sound: S28 L5 (env G1650): the refrain note (S09 file, same level); music thinned; the clock stops at L0.
Mix intent: release.
Cut: hard cut G1757 (night).
Build: easy — existing `curl` on the shelf, dust ring, crane; start from `kit/animals.ts`, `room.ts` shelf.
Entry → exit: shards → Som in the ring.
Acceptance: | L100–L111 | Som ≥ 480 px, centred ± 40 px, lids 0.5, inside the ring | measure |

## B06-SH01 — the wanted poster
Range: G [1757, 1832).
Direction: night, at the fridge: the OWNER presses the poster on the fridge door, adds two magnets, steps out frame left; push in on the poster ("ประกาศจับ", Khaotu's guilty photo). Khaotu sits below it, back view, then turns his head to camera with the face.
Staging (aisle in front of the fridge, set change above): poster `new: wanted-poster` (cream A3, red header "ประกาศจับ", Khaotu's guilty photo, no other words) centred at (+2.65, 1.25, −0.34) on the fridge door. OWNER at (+2.8, 0, 0.0), back view, `new: poster-press` (both mittens flat on the poster) L0–L20, magnets placed with the right mitten at L38 and L46, steps out frame left toward the room L48–L64. KHAOTU at (+2.45, 0, +0.15), back view, `new: look-up` at the poster L0–L53, head turns to camera L54–L66 (W "ข้าวตู" G1822) with `guilt` 1.0.
Camera: `cam: eye (1.55, 0.50, 1.50) → (1.95, 0.55, 1.00), yaw 31 → 28, pitch +12 → +14, f 1000 → 1100, hy 880 → 820`; hold L0–L39, push L40–L74. Projected: poster centre (538, 752) → (533, 609); Khaotu 525 px at L0 (top y 912), cropped at the frame bottom at the end with his head top y 812 and face above y 1150.
Look: night blue `#2c3a52`, one warm lamp from frame left.
VO: L23 "เจ้าของเลยทำป้ายประกาศจับ… แปะรูปข้าวตู" (env G1763–G1829; pause G1800–G1809). Cards C41–C42.
Sound: music builds, pompous, from L0 (noir combo with the snare forward); night room: fridge hum and a clock (library candidate `mechanical_soft-clock-ticks-slow_01`). S29 L38 and L46: a strong magnet snapping onto a fridge door, 0.2 s each (NEEDS-GEN).
Mix intent: lift (build).
Cut: hard cut G1832.
Build: hard — owner `new: poster-press` and walk-out (arm work), Khaotu `new: look-up` and head turn; poster with text (camera-mapped DOM header); start from `room.ts` fridge, `src/scenes/quadText.ts`.
Entry → exit: poster absent → on the fridge; owner in → out; Khaotu looking up → face to camera.
Acceptance: | L66–L74 | poster header legible, Khaotu's face above y 1200 | measure | · | all | owner never reaches toward the dog | frame |

## B06-SH02 — the camera goes up (trimmed: no "ดีแล้ว")
Range: G [1832, 1908).
Direction: night, reverse angle toward the front-left corner M. Low camera tilting from the dome down to Khaotu: the OWNER on a step stool finishes mounting the white dome camera; its blue LED turns on; the tilt finds Khaotu sitting below, looking up at it, who then gives **the guilty face to the lens**. The shot ends on that face with the muted-trumpet "dun-dun", the music stops with a record scratch and the picture cuts into B07's silence. **Changed in SS-R1:** the "ดีแล้ว" tail (L15a) and the owner stepping down are gone (SCRIPT-R3); the owner stays on the stool, cropped by the tilt.
Staging: home camera `new: home-camera` (white dome 0.10 m on a bracket, blue LED) at M (−2.9, 2.45, +3.3). Step stool top 0.45 m at (−2.55, 0, +3.05). OWNER on it, back view, `new: reach-overhead`: right mitten on the bracket screw L0–L22, left mitten flat on the wall; arms stay up to the end (out of frame after the tilt). LED on at L24. KHAOTU at (−2.05, 0, +2.60), front (squared to lens), `new: look-up` toward M L28–L52, head comes down to the lens L56–L62 with `guilt` 1.0, hold to L75.
Camera: `cam: eye (−1.45, 0.45, 1.65) → (−1.50, 0.45, 1.72), yaw −140 → −145, pitch +44 → −2, f 950 → 1050, hy 960`; hold L0–L27, tilt L28–L56 (W pause end G1863 "จับให้"), settle L56–L75. Projected: L0 dome (556, 988), owner head (518, 951); end Khaotu 777 px (top y 596, head y 596–842), stool top (600, 923) behind him, dome above frame.
Look: night blue, the LED's small blue glow on the wall.
VO: L14 "แล้วติดกล้อง… จับให้คาหนังคาเขา" (env G1835–G1900; pause G1855–G1863). Cards C43–C44.
Sound: music keeps building from B06-SH01. S30 L4 and L14: a cordless drill, two short bursts into plaster, 1.2 s total (NEEDS-GEN). S31 L24 (in the pause): camera power-on beep, small and soft (library candidate `electric_rec-beep-flat_01` if Ton finds it soft enough, else NEEDS-GEN). S32 L56: the muted-trumpet "dun-dun" (S23 file family) as he gives the lens the face. S33 L68 (env speech end G1900): **record scratch** that stops the music dead, 8 f (library candidate `comedy_record-scratch_01`). From L76 (the cut) nothing until L16.
Mix intent: lift → hit → stop.
Cut: hard cut G1908 on the end of the scratch; B07 opens in silence.
Build: hard — owner `new: reach-overhead` on the stool (arm work), Khaotu look-up to face, home camera prop, tilt; start from `room.ts` (front wall z +3.4 not yet painted, request R1).
Entry → exit: LED off → on; Khaotu looking up → face to the lens; owner on the stool (stays).
Acceptance: | L62–L75 | Khaotu ≥ 480 px, face above y 1200, guilt 1.0 to camera | measure | · | L68–L75 | music stopped by the scratch; no "ดีแล้ว" anywhere | draft clip |

## B07-SH01 — CCTV night one: the rip and the fish
Range: G [1908, 2022).
Direction: VD33-20: fixed high corner M, IR grey, picture at 10 fps, "REC ● CAM 1" and a running time from **02:14:07**. Opens on 10 f of silence (G1908–G1917) on the still recorder frame (REC dot visible, nothing moves); then Som rips the new cushion at C1; the timestamp jumps to **02:31:40** and Som trots across with a fish in her mouth. Khaotu sits at K throughout, small in frame.
Staging: new cushion at C1, new fish on the plate (off-frame right), chalk gone, poster on the fridge (off-frame). SOM `new: cat-rip` at (−0.75, 0, +0.45), profile, claws in the cushion L52–L84 (est "ข่วนหมอน" G1978); time jump at L85 (est "คาบ" G1993): Som enters frame right from (+2.15, 0, +0.35) with the fish crosswise in her jaw (`new: carry-in-mouth`), trots via (+0.2, 0, +0.45) and exits frame left at (−1.9, 0, −0.2) by L112. KHAOTU at K, `guilt` 0.4 (awake, watching), IR eye-glints.
Camera: fixed M `cam: eye (−2.9, 2.45, 3.3), yaw 43, pitch −24, f 1450, hy 860` (gate `M_CAM` with hy 960 → 860, request R4), no zoom, no blur. Projected: Khaotu 235 px at (430, 1023) (deliberate CCTV wide, recorded exception: a fixed home camera); Som at C1 196 px, C1 at (358, 1159); Som's trot from x 958 to the left edge.
Look: CCTV picture (`CctvPicture tint="infrared"`), 10 fps hold (picture frame = floor(L / 3) × 3), timestamp advancing 1 s per 30 f at 10 fps steps.
VO: L16 "คืนแรก กล้องก็เฉลย… เจ้าส้มข่วนหมอน คาบปลาทู" (env G1918–G2015). Cards C45–C47.
Sound: silence L0–L9. From L10 (env G1918): faint camera hum and thin electronic hiss in place of the room (NEEDS-GEN), and a low creeping noir pulse (bass and brushed snare, slow). S34 L66 (est): fabric tearing under claws, close, 0.6 s (NEEDS-GEN). S35 L112: a fish slapping onto a wood floor off-frame, 0.2 s (NEEDS-GEN).
Mix intent: silence → hold (creep).
Cut: hard cut G2022.
Build: hard — `new: cat-rip`, `new: carry-in-mouth`, CCTV hold and running timestamp; start from `kit/cctv.tsx`, `edu33/gates.tsx` `M_CAM`, `paintRoom(…, surveillance = true)`.
Entry → exit: cushion whole → ripped; fish on plate → carried out; timestamp 02:14:07 → 02:31:41.
Acceptance: | L0–L9 | frame still and silent | draft clip | · | L52–L112 | Som's actions above y 1200 (C1 y 1159) | measure | · | L85 | timestamp jumps, no fake continuity | frame |

## B07-SH02 — the stare and the push
Range: G [2022, 2124).
Direction: CCTV digital zoom 2.2× to the shelf, timestamp **02:47:12**: Som beside the new vase turns her head straight into the lens, eyes glowing white; hold through the "…"; then one slow paw push, the vase tips off and leaves frame. This is the LF-CCTV frame from L24.
Staging: SOM at (+1.48, 1.30, −0.84) on the shelf, front body, head turns from profile to the lens L8–L24 (W "หันมามองกล้อง"), eye-shine on from L24; hold L24–L62 (env pause G2059–G2076); `new: paw-swipe` L63–L80 (W "เขี่ย" G2085): right forepaw pushes the new vase at (+1.2, 1.30, −0.88); vase tips L80, leaves frame bottom L88.
Camera: fixed M as B07-SH01; picture crop zoom 2.2 about **(613, 480)** (gate centre (613, 580) shifted with hy), blur 1.55 px. Projected (gate-measured at hy 960, same crop): Som 306 px.
VO: L24 "แล้วหันมามองกล้อง… ค่อย ๆ เขี่ยแจกันใบใหม่ตก" (env G2029–G2116; pause G2059–G2076). Cards C48–C49.
Sound: pulse continues; it drops out L37–L54 (half a beat of nothing on the "…"). S36 L63: a vase base dragged slowly along a wooden shelf, 0.8 s (NEEDS-GEN). Nothing L88–L91. S37 L92 (W "ตก" G2111 ±): the smash off-frame below, same family as S25, a different take (NEEDS-GEN).
Mix intent: hold → silence → hit.
Cut: hard cut G2124.
Build: hard — `new: paw-swipe`, vase fall, eye-shine; start from `edu33/gates.tsx` (`LF-CCTV`, `lensEyes`), `kit/cctv.tsx`.
Entry → exit: vase on shelf → gone; Som looking at lens.
Acceptance: | L24 | matches LF-CCTV r2 | frame vs store | · | L37–L54 | no sound but hum | draft clip |

## B07-SH03 — Khaotu in the corner of the clip
Range: G [2124, 2216).
Direction: CCTV digital pan and zoom to K: Khaotu sitting in the corner of the frame, guilty face on, eyes catching the IR. Timestamp continues from 02:47:15.
Staging: KHAOTU at K, front, `guilt` 1.0 from L0, IR eye-glints.
Camera: fixed M; picture crop zoom 1.6 → 2.4 about (450, 950) (screen px of the uncropped M picture), L0–L91 ease in-out, blur 1.2 → 1.6 px. Projected at the end: Khaotu about 561 px (ground y about 1135, top about 574, x about 492). Boss confirms the 1.6 start shows the rug and C1 as context.
VO: L25 "ข้าวตูก็นั่งอยู่ในคลิปด้วย… ทำหน้าผิดแทนให้" (env G2131–G2208). Cards C50–C51.
Sound: pulse continues. S38 L46 (W "ทำหน้าผิด" G2170): the muted-trumpet "dun-dun" at very low level, almost a whisper (S23 family).
Mix intent: release.
Cut: hard cut G2216 (morning).
Build: easy — built Khaotu under the CCTV preset; digital zoom.
Entry → exit: guilt 1.0.
Acceptance: | L60–L91 | Khaotu ≥ 480 px after the crop, face above y 1200 | measure |

## B07-SH04 — "เจ้าส้ม!"
Range: G [2216, 2245).
Direction: morning, Space L: the OWNER with the phone at his chest (P10, the CCTV still on its screen) turns and bellows, pointing down at Som (P41). Both pets in frame on the rug.
Staging: OWNER at (−0.55, 0, +0.75), front; P10 L0–L3 (phone in both mittens at the chest), then left mitten keeps the phone at the chest and the right arm goes P41 at Som L3–L8; talk mouth L6–L25. SOM at S, bored; KHAOTU at K, guilt 0.6. New cushion, vase and fish at their spots; chalk gone.
Camera: `cam: eye (−0.05, 1.00, 2.60) → (0.0, 0.98, 2.40), yaw −8 → −6, pitch +4, f 900, hy 740`; L0–L28 ease out. Projected: owner head y 456 → 406, feet y 1297 → 1347 (legs in the band; head and arm above); Som 211 → 226 px at x 808 → 765 (top y 961); Khaotu about 276 → 298 px. A deliberate group frame: the owner is the lead (about 940 px).
Props and hands: phone in both mittens at L0 → left mitten L3 → end (into B07-SH05 off-frame).
VO: L17 OWNER "เจ้าส้ม!" (env G2222–G2241). Card C52.
Sound: morning birds (NEEDS-GEN); the shout dry and loud (Editor); the creeping pulse stops with the shout at L6.
Mix intent: hit.
Cut: hard cut G2245.
Build: hard — owner P10 → P41 with the phone (arm work), talk mouth; start from `kit/poses.ts` P10, `poses-more.ts` P41.
Entry → exit: phone at chest → phone in the left mitten, right arm pointing at Som.
Acceptance: | L8–L28 | the pointing arm aims at Som, the phone stays in the left mitten | frame + anatomy check |

## B07-SH05 — "ส่วนเจ้าส้ม…" refrain 3 (no evidence needed)
Range: G [2245, 2320).
Direction: the line-up two-shot (B01-SH02's end frame) in morning light, pushing onto Som: she blinks slowly, looks away and goes back to her paw-lick; Khaotu's face eases. VD33-09 asks for Som centred at the refrain end; **deviation recorded:** the end keeps Som at x 691 so Khaotu's easing face stays in frame (the ending's payoff is the pair).
Staging: SOM at S, lids 0.5; slow blink lids 0.5 → 1 → 0.5 over L56–L74 (W "ไม่แคร์" G2304); looks away (head aside 15°) L62–L70; `new: paw-lick` resumes at L71. KHAOTU at K, `guilt` 1.0 → 0.3 over L40–L70.
Camera: `cam: eye (0.0, 0.55, 1.60) → (0.10, 0.53, 1.40), yaw 0 → 1, pitch −2, f 1000 → 1100, hy 640` (start = B01-SH02 end); L0–L74 ease in-out. Projected: start Khaotu 481 px at x 342, Som 354 px at x 738; end Khaotu 607 px at x 193, Som 443 px at x 691.
VO: L18 "ส่วนเจ้าส้ม… ไม่ทำหน้าผิดหรอก เพราะมันไม่แคร์" (env G2248–G2318). Cards C53–C55.
Sound: morning ambience. S39 L3 (env G2248): the refrain note (S09 file). S40 L71: the paw-lick Foley (S02 file). S41 L71: **ending tag (UT15, Film's choice)**: three warm upright-piano notes resolving to major, 2.0 s, case closed in Khaotu's favour, gentle; it resolves on the first tail thump in B07-SH06 (NEEDS-GEN).
Mix intent: release.
Cut: hard cut G2320.
Build: easy — reuses the B01-SH02 framing, built paw-lick, `lid`, guilt ramp.
Entry → exit: Som lids 0.5 → 0.5 after a blink; Khaotu guilt 1.0 → 0.3.
Acceptance: | L0 | same framing as B01-SH02 L85 (morning light) | frame pair | · | L56–L74 | slow blink readable at 540 px | draft clip |

## B07-SH06 — the tail starts to sweep (hold)
Range: G [2320, 2380). Hold 2.0 s after speech end (ER03, brief).
Direction: low close on Khaotu's tail on the rug at his right hip; the tail starts to sweep slowly, then a little faster. Som may be out of frame (her paw-lick is heard).
Staging: tail (`new: tail-floor-sweep`) resting on the rug at T (−0.08, 0, +0.02), root inside the haunch (`seatedFinish`); sweep arc tip x −0.20 ↔ +0.04 on the rug: first sweep L6–L28 (slow), thump 1 at L28, second sweep L28–L44, thump 2 at L44, third sweep faster L44–L59.
Camera: `cam: eye (0.05, 0.22, 0.62) → (0.05, 0.22, 0.55), yaw −12, pitch −18, f 1000, hy 760`; L0–L59 ease in-out. Projected: tail centre (536, 790) → (511, 829), tip range x 339–720 → 291–715; hip edge (388, 541).
VO: none. No caption.
Sound: S42 L28 and L44: a soft fluffy tail thumping a woven rug, close, 0.3 s each, content (NEEDS-GEN). S41 resolves on L28. Paw-lick soft under; morning ambience to the end.
Mix intent: release (end).
Cut: end of composition G2380.
Build: hard — `new: tail-floor-sweep` (tail on the floor with a slow start); start from `kit/animals.ts` `seatedFinish` (Boss's tail motion check, request R3).
Entry → exit: tail still → sweeping.
Acceptance: | L28, L44 | thumps on the tail's floor contacts | draft clip | · | all | tail root stays inside the haunch through the sweep | frames |

<a id="caption-cards"></a>
## Caption cards

Editor builds them (VD33-22) and runs `scripts/caption-breaks.mjs`; ranges are G, start from the anchor named, end at the next card or the line end + 6 f. Text is the spoken words.

W5.3 round 2 uses the standard lower caption zone in B01-SH01 and B02-SH01. The three split cards retain their original outer frames and use r3 word starts for the internal cuts. The `b` suffix identifies the second chunk. C06 is already short and includes the two carryover frames on B02-SH02.

| Card | Range G | Text | Anchor |
| --- | --- | --- | --- |
| C01 | [5, 41) | หมาที่ทำหน้ารู้สึกผิด | env |
| C01b | [41, 64) | ที่สุดในบ้าน… | W |
| C02 | [64, 87) | อาจเป็นตัวเดียว | W |
| C02b | [87, 123) | ที่ไม่ได้ทำอะไรเลยนะ | W |
| C03 | [131, 161) | ส่วนตัวที่ทำ… | env |
| C04 | [161, 209) | นั่งเลียเท้าอยู่ข้าง ๆ นี่ไง | W |
| C05 | [218, 241) | ข้าวตูอยากเป็นเด็ก | env |
| C05b | [241, 272) | ดีที่สุดในบ้าน… | W |
| C06 | [272, 320) | วันแรก หมอนขาด | W |
| C07 | [324, 354) | ใครทำ! | env |
| C08 | [354, 404) | เห็นมั้ย หน้าฟ้องเลย | env |
| C09 | [407, 469) | ซึ่งตอนนั้น ข้าวตูหลับอยู่อีกห้องนะ | env |
| C10 | [474, 497) | ส่วนเจ้าส้ม… | env |
| C11 | [497, 557) | มีนุ่นติดหนวดเต็มหน้าเลย | env |
| C12 | [567, 587) | ในการทดลองหนึ่ง… | env |
| C13 | [587, 646) | เจ้าของสั่งหมาห้ามกินขนม | W |
| C14 | [646, 678) | แล้วออกจากห้อง | W |
| C15 | [688, 739) | นักวิจัยแอบเก็บขนมไป… | env |
| C16 | [739, 764) | แล้วหลอกเจ้าของว่า | env |
| C17 | [764, 808) | "มันกินแล้ว" | W |
| C18 | [818, 853) | หมาที่โดนดุฟรี ๆ… | env |
| C19 | [853, 886) | ทำหน้ารู้สึกผิด | W |
| C20 | [886, 939) | หนักกว่าตัวที่กินจริงซะอีก | W |
| C21 | [949, 967) | ในการทดลองนั้น | env |
| C22 | [967, 1019) | หมาทำหน้าผิดตอนโดนดุ… | W |
| C23 | [1019, 1056) | ไม่ใช่ตอนที่ไปทำผิด | W |
| C24 | [1067, 1124) | นักวิจัยมองว่า หน้านั้นคือ | env |
| C25 | [1124, 1147) | "ใจเย็นนะพี่… | W |
| C26 | [1147, 1179) | อย่าดุผมเลย" | W |
| C27 | [1184, 1210) | แต่วันที่สอง | env |
| C28 | [1210, 1259) | ปลาทูบนเคาน์เตอร์หาย | W |
| C29 | [1263, 1300) | เจ้าของหน้าโกรธ | env |
| C30 | [1300, 1336) | ข้าวตูหน้าผิด… | env |
| C31 | [1336, 1366) | เจ้าส้มหน้าอิ่ม | env |
| C32 | [1370, 1448) | ผมยังไม่ได้ทำอะไรเลยนะ… | env |
| C33 | [1448, 1497) | แต่ขอโทษครับ | env |
| C34 | [1501, 1530) | แล้ววันที่สาม | env |
| C35 | [1530, 1567) | แจกันแตก… | env |
| C36 | [1567, 1593) | ประตูยังไม่ทันเปิด | env |
| C37 | [1593, 1646) | ข้าวตูทำหน้าผิดรอแล้ว | W |
| C38 | [1650, 1673) | ส่วนเจ้าส้ม… | env |
| C39 | [1673, 1690) | นั่งอยู่บนชั้น | W |
| C40 | [1690, 1757) | ตรงที่แจกันเคยตั้งพอดีเป๊ะ | W |
| C41 | [1763, 1809) | เจ้าของเลยทำป้ายประกาศจับ… | env |
| C42 | [1809, 1833) | แปะรูปข้าวตู | env |
| C43 | [1835, 1863) | แล้วติดกล้อง… | env |
| C44 | [1863, 1906) | จับให้คาหนังคาเขา | env |
| C45 | [1918, 1963) | คืนแรก กล้องก็เฉลย… | est |
| C46 | [1963, 1993) | เจ้าส้มข่วนหมอน | est |
| C47 | [1993, 2021) | คาบปลาทู | est |
| C48 | [2029, 2076) | แล้วหันมามองกล้อง… | env |
| C49 | [2076, 2122) | ค่อย ๆ เขี่ยแจกันใบใหม่ตก | env |
| C50 | [2131, 2170) | ข้าวตูก็นั่งอยู่ในคลิปด้วย… | env |
| C51 | [2170, 2214) | ทำหน้าผิดแทนให้ | W |
| C52 | [2222, 2245) | เจ้าส้ม! | env |
| C53 | [2248, 2264) | ส่วนเจ้าส้ม… | env |
| C54 | [2264, 2294) | ไม่ทำหน้าผิดหรอก | W |
| C55 | [2294, 2324) | เพราะมันไม่แคร์ | W |

C25–C26 repeat the B03-SH05 bubble's words; they stay (subtitles follow speech) unless Editor's caption rule allows hiding them under an identical on-screen line (open item E2).

## Props and hands (entry → exit per shot)

| Shot | Prop / hand state at entry | At exit | Check |
| --- | --- | --- | --- |
| B02-SH02 | OWNER left mitten on the door edge, right empty | left on the door, right P41 | possible: one hand on the door, one pointing |
| B02-SH04 | OWNER both mittens empty, P41 | same | — |
| B03-SH01 | OWNER A empty mittens; RESEARCHER clipboard under the left arm | owner gone; clipboard same | finger-wag with the right mitten |
| B03-SH02 | RESEARCHER clipboard left arm, right mitten empty | biscuit in the right pocket; clipboard at the chest (both mittens) | pick and pocket with the right only; P17 after the pocket |
| B04-SH02 | OWNER P09 hands on hips (panel) | same | — |
| B06-SH01 | OWNER poster in both mittens; two magnets in the right trouser pocket (implied, off-camera) | empty mittens, gone | magnets placed with the right after the press |
| B06-SH02 | OWNER right mitten on the bracket, left flat on the wall | same (out of frame) | standing on the stool, no carried prop |
| B07-SH04 | OWNER phone in both mittens at the chest | phone left mitten, right P41 | one-hand phone hold is P10 left-only |

## Shot groups for Boss (W5.2)

Beat batches (shared memory: plate tickets ended, Boss builds in beat batches). Hard first per batch.

| Group | Shots | Hard / easy | Shared new work |
| --- | --- | --- | --- |
| G-ROOM-DAY | B01-SH01, B01-SH02, B02-SH01, B02-SH02, B02-SH04 | 3 / 2 | paw-lick, whisker-stuffing, owner P41 in the doorway, door swing, stuffing and chalk, MV without the sofa |
| G-BED | B02-SH03 | 0 / 1 | Space B |
| G-STUDY | B03-SH01–SH05 | 5 / 0 | finger-wag, walk, pocket-slip, clipboard, DOG B and OWNER B, split layout, switch-on, flag, speech bubble |
| G-ROOM-ESC | B04-SH01–SH03, B05-SH01–SH03 | 1 / 5 | counter move, fish tail, triptych layout, teary eyes and bow, shards, knob, curl in the ring |
| G-NIGHT | B06-SH01, B06-SH02 | 2 / 0 | night grade, front wall and corner M, poster, home camera, stool, poster-press, reach-overhead, look-up |
| G-CCTV | B07-SH01–SH03 | 2 / 1 | IR plate at hy 860, 10 fps hold and timestamp, cat-rip, carry-in-mouth, paw-swipe, digital crops |
| G-MORNING | B07-SH04–SH06 | 2 / 1 | morning grade, new-item variants, phone, tail-floor-sweep |

Total hard 15, easy 10.

## Sound cue index (for Ton)

Every cue is designed in its shot block; this index is the cue-sheet input. Retired since BOARD-R2: the L15 music duck, the coin flip 'ting', the stopwatch ticks, the "lab cue returns" in B06. B06 now builds straight into B07's silence.

| Cue | Shot, L / G | Sound | Source |
| --- | --- | --- | --- |
| M1 noir bed | B01-SH01 L0 (G0) → out at G124; back G210 → stop G398; thin G469–G560 | detective-noir combo, about 92 bpm, minor, sly, stems or sections that cut dead | NEEDS-GEN |
| M2 lab cue | G560 → resolve G1170, stop G1179 | pizzicato strings and marimba, about 100 bpm, major, tidy; drop-out G850–G856 | NEEDS-GEN |
| M1 noir (escalation) | G1179 → bass only G1366–G1497 → tighter G1497 → stop G1552; thin G1645–G1757; build G1757 → scratch stop G1900; creeping pulse G1918 → stop G2222 (drop-out G2059–G2076) | same family | NEEDS-GEN |
| S01, S07 | G44, G344 | piano "dun-dun" (S07 smaller) | NEEDS-GEN |
| S02, S40 | G126/G152/G178, G2316 | cat paw-lick Foley (one file) | NEEDS-GEN |
| S03 | G276 | tiptoe pizzicato bass (score) | M1 stem |
| S04, S05 | G300, G306 | stuffing poof, chalk scratch | NEEDS-GEN |
| S06 | G318 | front door bang | NEEDS-GEN |
| S08 | G413, G443 | dog snore | NEEDS-GEN |
| S09, S28, S39 | G474, G1650, G2248 | refrain bass note (one file, same level) | NEEDS-GEN |
| S10 | G549 | tuft 'pff' | NEEDS-GEN |
| S11, S12 | G624–G660, G665 | vinyl footsteps, door latch click | NEEDS-GEN |
| S13, S14, S15 | G724, G728, G748 | biscuit in pocket, two-note whistle, clipboard tick | NEEDS-GEN |
| S16, S17 | G827, G886 | slide-whistle down, divider whoosh | `comedy_slide-whistle-droop_01` (fit check), NEEDS-GEN |
| S18 | G1005 | switch-on tick | NEEDS-GEN |
| S19 | G1104, G1116 | tiny flag flutter | NEEDS-GEN |
| S20, S21 | G1185, G1243 | plate rock clink, fish-tail flop | NEEDS-GEN |
| S22, S23, S24 | G1260/G1299/G1335, G1320, G1338 | gavel taps, muted-trumpet "dun-dun", purr slice | NEEDS-GEN, NEEDS-GEN, `creature_cat-purr_01` (fit check) |
| S25, S26 | G1538, G1547 | vase smash, clock ticks (night room too) | NEEDS-GEN, `mechanical_soft-clock-ticks-slow_01` (fit check) |
| S27 | G1567, G1588 | key in a lock | NEEDS-GEN |
| S29 | G1795, G1803 | fridge magnets | NEEDS-GEN |
| S30, S31, S32, S33 | G1836/G1846, G1856, G1888, G1900 | drill, power-on beep, muted "dun-dun", record scratch | NEEDS-GEN, `electric_rec-beep-flat_01` (fit check), S23 family, `comedy_record-scratch_01` (fit check) |
| AMB | B01–B02, B04–B05 afternoon; B02-SH03 muffled; B03 HVAC; B06 night fridge hum + clock; B07-SH01–SH03 camera hum and hiss (from G1918); B07-SH04–SH06 morning birds | per brief | NEEDS-GEN (clock candidate above) |
| S34, S35 | G1974 (est), G2020 | cushion rip, fish slap | NEEDS-GEN |
| S36, S37 | G2085, G2114 | vase scrape on a shelf, smash (second take) | NEEDS-GEN |
| S38 | G2170 | tiny muted "dun-dun" | S23 family |
| S41 | G2316 → resolves G2348 | ending tag: three warm piano notes to major, 2.0 s (UT15) | NEEDS-GEN |
| S42 | G2348, G2364 | tail thumps on a rug | NEEDS-GEN |

## Dependencies and open items

| ID | Owner | Dependency / acceptance | Status |
| --- | --- | --- | --- |
| R1 | Boss | Space L set changes: counter peninsula to z +0.45..+1.60 with the plate at (+2.45, 0.90, +0.95); **no sofa in the MV plates** (B02-SH01; the CCTV view keeps it); front wall z +3.4 with corner M for B06-SH02; night and morning light states | open (W5.2) |
| R2 | Boss | Researcher clipboard (A4 board 0.23 × 0.32 m, pale wood, a white sheet, no text) under the left arm in B03-SH01 and B03-SH02, at the chest (P17) from B03-SH02 L66; LF-STUDY needs no re-still, the prop is added in the shot plates | open (W5.2) |
| R3 | Boss | Tail motion check: `seatedFinish` tails through motion (B03-SH01 DOG A sweep, B03-SH04 wag → tuck at the switch, B07-SH06 floor sweep): root stays inside the haunch at every frame, the guilt tuck blends from the normal sit without a pop; viewed on neighbouring frames, not f0 only (polish handoff "motion not checked") | open (W5.2) |
| R4 | Boss | CCTV block: M camera `hy` 960 → 860 for B07-SH01–SH03 so C1 clears the caption band (y 1159); B07-SH02 crop centre (613, 480) reproduces the approved LF-CCTV crop; 10 fps hold; timestamps 02:14:07 → 02:31:40 → 02:47:12 | open (W5.2) |
| R5 | Boss | All `missing` assets in [Baseline and assets](#baseline-and-assets) by group | open |
| T1 | Ton | Every NEEDS-GEN cue and the five library fit checks in the cue index; refrain note as one file; noir stems that cut dead; ending tag S41 | open (W5.2s) |
| E1 | Editor | Timeline from this sheet; label slot G0–G89 and G560–G1178; 58 caption cards (stroke only) | open |
| E2 | Editor | Whether captions C25–C26 hide while the B03-SH05 bubble shows the same words (default: keep them) | open |
| E3 | Editor | Cue sheet inputs as the index above: no L15 duck, no coin 'ting'; B06 builds to the record scratch at G1900 and silence G1908–G1917 | open |
| B1 | Boat | Confirm the L15 removal; recheck the split screen (B03-SH03) and switch-on (B03-SH04) as honest pictures of Horowitz's method at the picture stage | open |

Element captures: the approved gate stills only (store `projects/edu/EDU/looks/EP33-LF-FACE-gate-r2/`, `EP33-LF-ROOM-gate-r2/`, `EP33-LF-STUDY-gate-r2/`, `EP33-LF-CCTV-gate-r2/`, Boss revision at `5cfd46b` plus the uncommitted polish); they show B01-SH01 L0, B02-SH01 L0 (with the sofa sliver this sheet removes), B03-SH01 L0 (without the clipboard) and B07-SH02 L24. Editor scene sample proposal: B03-SH04 (the switch-on), frames L61 and L68.

## Change log

- 2026-11-22 `EDU-EP33-SS-R1` (Film, W5.1) — first timed sheet, from SCRIPT-R3 and voice-measure r3 (2380 f). Shot list: B06-SH03 and B06-SH04 retired (L15 retired); B06-SH02 trimmed (no "ดีแล้ว", owner stays on the stool, ends on the guilty face to the lens and the record scratch); B03-SH05 restored (L21) with the tag; tag span B03 only. Cameras projected through the kit camera; changes from BOARD-R2 estimates with reasons: B01-SH01 uses the gate `FACE_CAM`; LINEUP pushed to z 1.60 so Khaotu reaches 481 px; MV keeps the approved camera and drops the sofa; B02-SH02 moved to the right side (both actors in frame); B02-SH04 owner at O3; B04-SH01 a pure tilt from the rug; B05-SH03 ends at f 1200; B06-SH01 aisle and counter move; B06-SH02 reverse angle at M (the board's yaw −35 looked away from M); B07-SH04 reframed (Som out of frame in the estimate); CCTV `hy` 860. Superseded board values stay in [storyboard.md](storyboard.md#shot-staging) as history.
