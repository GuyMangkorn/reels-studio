# EDU-EP49-SHORT W5.2 batch check, fix round R1 (AI12)

One-pass check of both Boss batches (17 plates, uncommitted) against `EDU-EP49-BOARD-R2`, by `film-apply`, 2026-11-28. Stills re-rendered from the current code: `out/edu49/chk/`, `out/edu49/chk2/`, `out/edu49/nocaph/` (cache, not archived). Not checked: audio by ear, full-rate motion, a sequence or seek pass (draft cut).

Sheets viewed: `out/edu49/chk/sheet-B01.png`, `sheet-B02.png`, `sheet-B03.png`, `sheet-B04.png`, `sheet-B05.png`, `c1.png`, `c2.png`; `out/edu49/chk2/s2.png`, `s3.png`, `z45.png`.

Owners: `boss-apply` applies the decided value; `needs boss` re-poses or re-stages. No item needs a Film design pass. C = must fix before the draft cut; M = fix in the same batch.

## Fixes

| # | Shot | Sev | Note and decided value | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| F-01 | `B05-SH03`, `B05-SH04` | C | The car windows carry 22 rain lines each (`sedan.ts` "rain beads"), so it rains on a sunny afternoon. Add an opt-in `CarOpts` flag that skips them (other episodes unchanged) and set it in `set-parking.ts`. On Friend's driver window also drop the diagonal sheen streak. | boss-apply | done (R1 boss-apply) |
| F-02 | `B05-SH03` | C | The B pillar crosses Friend's face, he does not lean out (sheet), and the speaker is small (face about 130 px at 1080). Restage: give the shot its own Friend hip and/or lens; driver window open (no glass over him), head and shoulders at or just outside the sill plane, no pillar over the face on f0-111, face height >= 200 px at 1080. Kong stays foreground left, back or back three-quarter, without covering Friend. Arms below the sill: departure accepted. | needs boss | done (R1 boss) |
| F-03 | `B05-SH04` | M | Re-check after F-01 and any shared parking change: Friend's face clear of pillar and streaks, Kong >= 480 px. `FRIEND_HIP` for this shot stays unless it breaks. | boss-apply | done (R1 boss-apply) |
| F-04 | `B02-SH02` | C | AN03: Kong's far (left) arm is a thin red stick below the elbow, ending in a detached brown tip beside the hip (every frame). Draw the far forearm at full width ending in an attached hand, or put the arm fully behind the torso so nothing past the upper arm shows. The pointing arm, thumb, framing (f1300) and fog layering pass. | needs boss | done (R1 boss) |
| F-05 | `B05-SH02` | C | AN03 / FS01: the screen-left (his right) hand is an edge-on bundle of sticks floating above the leaves with no visible wrist. Turn it so the hand reads (palm or back, five separate fingers, thumb correct) and keep the forearm visibly joined at the wrist (leaves must not cover the wrist). Both hands should read as holding the leaf edges apart (fingers over the leaf edge), not as a "stop" wave. | needs boss | done (R1 boss) |
| F-06 | `B05-SH02` | M | The reveal is not warm: only the leaves brighten, and Kong's hair and face wash to a translucent grey-brown (f60, f103). Keep the forest behind him cool (camera is on the lot side: accepted). From f18 to f60 put a warm `#f7e6c4` key on leaf edges and on Kong's face and jacket, with no pale veil over the figure: hair value stays within 10 % of f30. | needs boss | done (R1 boss) |
| F-07 | `B03-SH02` | C | Kong is 470 px (rule >= 480), his scared talking face does not read at phone size, and there is no skid (his feet stay put). Lead height >= 640 px (start at f 1300 with a picture shift; ribbon and trunk stay in frame and `K15` stays clear of the face). Skid: root travels >= 0.4 m over f0-12 with knees bent and weight back, then recoil with hands raised. Mouth open on the talk frames. Keep the reverse angle. | needs boss | done (R1 boss) |
| F-08 | captions: `K05`, `K08`, `K09`, `K15`, `K18`, `K26`, `K29` | C | `EC04`: these cards shrink as a whole below 71.4 px. In `src/painted/edu49/captions.ts` break each into two lines (`\n`, same words, same timing): `สมองเลยพาคุณ / วกกลับที่เดิม`; `เชื่อดิ… เซนส์เรา / ตรงกว่าจีพีเอส`; `ผ่านหินก้อนเดิม… / พุ่มไม้เดิม…`; `เห้ย… ต้นเดิม / อีกแล้วเหรอ`; `นักวิจัยให้คนเดินป่า / วันฟ้าครึ้ม…`; `เส้นทางก้องม้วน / เป็นเลขแปด`; `ก้อง… วนรอบ / ลานจอดรถ`. Check every card renders at `sx = 1` (split any other that does not) and that two-line cards cover no face. | boss-apply | done (R1 boss-apply) |
| F-09 | `B01-SH02` | M | The mist wisp is an opaque white puff that hides the top of the ribbon (f12-18). Cap its opacity at 0.55 so the trunk and ribbon read through. Do not move its timing (the break stays at local f18-22; see S-03). | boss-apply | done (R1 boss-apply) |
| F-10 | `B01-SH03` | M | The far pines stand on bright blue posts under the treeline (f112, y about 1250-1450) and read as table legs. Darken the trunks to the foliage value or cover their bases with ground fog. | boss-apply | done (R1 boss-apply) |
| F-11 | `B01-SH03`, `B03-SH02`, `B03-SH03`, `B04-SH03` | M | Fog bands show ruler-straight horizontal edges (ground fog in the forest shots; the top mist band in `B04-SH03`). Feather or jitter the top and bottom edges so no straight line crosses the full width. | boss-apply | done (R1 boss-apply) |

## Builders' departures

| Departure | Verdict |
| --- | --- |
| `B02-SH04` f 1750, shift cx 200 | accept (ribbon large, face readable; Kong beside the trunk, not behind) |
| `B01-SH03` pitch +30 | accept |
| `B05-SH04` Friend hip +18 cm; car contact shadow recoloured, then `softShadow` | accept |
| `B04-SH01` walkers abreast, trails from one point | accept |
| `B02-SH01` f 1050, ribbon tree out of frame | accept (walk, brake and turn read) |
| `B02-SH02` f 1300, orbit 0.24 m right, quarterDeg 65 | accept (arm fault is F-04) |
| `B02-SH03` three cuts at f40/f80, f 1000 | accept (cue ticks f15/f55/f95 fall inside their beats) |
| `B03-SH01` f 1050, run cycle as jog-march | accept |
| `B03-SH03` horizon 640, pose P12 | accept (fists at the jaw read as panic) |
| `B05-SH02` f 1250 thigh-up, no parked cars in this shot | accept; warm flood only partly delivered (F-06) |
| `B05-SH03` sill arm removed | accept; lean-out still required (F-02) |

## Open items from the builders

| Item | Result |
| --- | --- |
| `B05-SH03` pillar over Friend | fix, F-02 |
| `B03-SH02` Kong at 470 px | fix, F-07 |
| Glass streaks over Friend | they are rain lines, F-01 |
| Car contact shadow | soft shadow passes |
| Caption zone, hard shots (measured now, `--band 1180:1344 --x 120:888`, log `out/logs/ep49-capzone-hard.log`) | mean/p95 pass: `B02-SH01` f56, `B02-SH03` f55/f126, `B03-SH02` f36, `B03-SH03` f0. Over the default thresholds: `B02-SH02` f60 .28/.83 (shirt), `B03-SH01` f44 .28/.35, `B05-SH02` f60 .42/.84 and f103 .43/.84, `B05-SH03` f60 .33/.38 |
| Caption box over-threshold shots (both batches) | no plate change: stroke captions read on the sheets. Editor decides the `EC02` box at the draft cut (check `B02-SH02`, `B05-SH02` first) |

## Continuity

Cuts hold: Kong's look, the ribbon tree, mist density rising B02 to B03, label `เรื่องสมมุติ` off in B01 and on from `B02-SH01`. The `B05-SH02` cool to `B05-SH03` warm lot change is intended.

## Sound decisions for Editor (Ton open items 1-3; measured, not listened)

| ID | Item | Decision |
| --- | --- | --- |
| S-01 | `SFX-CAR-HORN` over `L15` | Keep start f1338 and the first tap at -9 dB (silent beat f1328-1337 stays). The second tap (file 0.23-0.33 s, about f1345-1348) lands on speech from f1341: envelope -15 dB from f1345 to the file end. |
| S-02 | `SFX-STING-END` over `L17` "เลย" | Keep start f1604. First note (f1604-1611, under the last word) at -12 dB; second note (from f1612, voice ended) at -10 dB. |
| S-03 | `SFX-MIST-SNAP` against the picture | The picture break is `B01-SH02` local f22 (global f107), not f98. Move the file start from f86 to **f95** (peak at +0.4 s = f107). `SFX-PLUCK-HOOK` stays at f91. |

Editor confirms S-01 and S-02 by ear at the draft cut; "เลย" and the first word of `L15` must stay clear.

## Anatomy and thumb record

- `anatomy check: B01-SH01 hiker (back, in mist): reads as a person standing, arms at sides; AN01-AN15 ok; sheet out/edu49/chk/sheet-B01.png`
- `anatomy check: B02-SH01 Kong: reads as walking right in profile, then braking and turning front-right, arms hanging; AN01-AN15 ok at sheet size; sheet out/edu49/chk/sheet-B02.png`
- `anatomy check: B02-SH02 Kong: reads as standing turned right, raising the near arm to point right; far arm a thin stick with a detached tip; AN03 FAIL (F-04); sheet out/edu49/chk/c1.png`
- `anatomy check: B02-SH03 Kong: reads as walking past boulder and fern, then standing by the tree; AN01-AN15 ok at sheet size; sheet out/edu49/chk/sheet-B02.png`
- `anatomy check: B02-SH04 Kong: reads as standing beside the trunk, head cocked, mouth open, arm hanging; AN01-AN15 ok; sheet out/edu49/chk/sheet-B01.png`
- `anatomy check: B03-SH01 Kong: reads as jogging right with bent arms; AN01-AN15 ok at sheet size; sheet out/edu49/chk/sheet-B03.png`
- `anatomy check: B03-SH02 Kong: reads as standing and lifting both hands to the shoulders; no skid (F-07); AN08 open; sheet out/edu49/chk2/s3.png`
- `anatomy check: B03-SH03 Kong: reads as standing scared, fists at the jaw, head turning left and right; AN01-AN15 ok; sheet out/edu49/chk/sheet-B03.png`
- `anatomy check: B05-SH02 Kong: reads as standing behind leaves, then both hands up with arms out; screen-left hand floats with no wrist; AN03 FAIL (F-05); sheet out/edu49/chk2/z45.png`
- `anatomy check: B05-SH03 Kong: reads as standing, back to the lens, arms hanging, facing the car; AN01-AN15 ok; sheet out/edu49/chk/c2.png`
- `anatomy check: B05-SH03 / B05-SH04 Friend: reads as head and shoulders behind the car window, arms below the sill; AN01-AN11 ok (staging F-02); sheet out/edu49/chk/c2.png`
- `anatomy check: B05-SH04 Kong: reads as standing stunned in front of the car, arms hanging; AN01-AN15 ok; sheet out/edu49/chk/c2.png`
- `thumb check: B02-SH02 Kong RIGHT hand, point, shows back: thumb hidden on the upper far edge ok; sheet out/edu49/chk/c1.png`
- `thumb check: B05-SH02 Kong LEFT hand, open, shows back, fingers up: thumb screen right ok; RIGHT hand: FAIL, edge-on and unreadable (F-05); sheet out/edu49/chk/c1.png`

## Done means

F-01 to F-11 re-rendered, a `scripts/qa-sheet.sh` sheet viewed (F-02, F-04, F-05 also at `--width 540`), lead heights and caption zone re-measured for changed shots, anatomy and thumb lines for changed figures in build-notes. Nothing committed.

## Round R2: W5.3 draft cut findings (Editor, 2026-11-28)

| # | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| D-01 | `B02-SH01` | `SFX-STEPS-STRUT` steps every 18 f; picture footfalls (computed from `toGo` and the kit walk length, contact phase unverified) about f239, 247, 256, 267, 284, stop f301. A start shift cannot match: re-lay the steps. | Ton | done (R2 Ton): re-laid as `foley_trail-walk-relaxed_03`; footfalls f243/252/262/276, soft f292/302 (walk code + draft-cut frames; onsets within 0.5 f except f276 at 275.6); `CUES-R2`, Editor placed (R2 re-cut) |
| D-02 | `B03-SH01` | `SFX-STEPS-MARCH` steps every 9 f; the run cycle gives one step about every 15 f (computed). Re-lay. (`SFX-STEPS-BRISK` 0.40 s vs 0.41 s: fine.) | Ton | done (R2 Ton): re-laid as `foley_trail-march-heavy_03`; touchdowns f620/635/650/665/680/695 (run code + draft-cut frames); `CUES-R2`, Editor placed (R2 re-cut) |
| D-03 | `B05-SH02`, `B05-SH04` | Horn dV 6.3 and sting dV 10.1 fail the -6..3 peak rows while S-01/S-02 gains stand. Suggested, not rendered: horn first tap -8.5 dB, sting second note about -5.5 dB. | Film / Ton | done (R2 Ton), supersedes S-01/S-02: horn first tap -2.5 dB, -15 from f1341; sting `_02` (second note f1613) -12 then -1.5 from f1613. Scratch mix: peak rows dV 2.6 / 2.5, 0 FAIL; not listened; Editor placed (R2 re-cut) |
| D-04 | `B05-SH02` | Claw hands read as a bear pose; the screen-right hand grips no leaf. | Boss (Film viewer check) | open |
| D-05 | `B02-SH02` f326-343 | The hanging near arm reads as a thin red stick outside the jacket. | Boss | open |
| D-06 | `B05-SH01` f1285-1327 | Card K27 covers the top of the parked cars (the reveal). Move the parking block up about 100 px. | Boss | open |
| D-07 | `B03-SH01` | Ground-fog band shows straight horizontal edges (F-11 did not list this shot). | Boss | open |
| D-08 | `B05-SH03` -> `SH04` | Friend leans out in SH03, sits back in SH04; small in SH04. | Film | open |
| D-09 | `B03-SH02` | Face under mist, about 180 px; reads at 540 px, mouth open on the line, weak at phone size. | Film / Boss | open |
| D-10 | `B01-SH01` | `ER15`: apart from the caption, only the slow push changes in f0-45. Confirm this meets "picture change within 1.5 s". | Film | open |

### R3 user verdicts (2026-11-28; `short/reviews.json`): storyboard 17/17 ok, draft 15/17 ok

| # | Shot | Note and decision | Owner | Status |
| --- | --- | --- | --- | --- |
| U-01 | `B05-SH03`, `B05-SH04` | User: "เช็คแขน ไหล่คนอยู่บนรถดูแปลก" (check the arm; the shoulders of the person in the car look strange). Seen on the draft cut: Friend is a head on a thin bare neck, the jacket shows as two dark slivers apart from it, no joined shoulder line or arms (sheet `out/edu49/r3/before.png`). Friend must read as a person seated at the open window: joined neck, shoulders and torso; arms either complete or fully hidden below the sill. Check Kong's arm joins in the same two shots (`SH03` back view: the near sleeve reads as a separate tube). Take D-08 with it (same posture across the cut, face larger in `SH04` if the framing allows). Added user note (coordinator, 28 Nov 2026): "เช็คการงอแขนหน่อยมันแปลก" (check the elbow bend), every arm in both shots, Friend and Kong. **Boss R2 fix:** cause: `paintFigureAt` takes P01 arm targets from `poseFor`, which has no `sit`, so the seated Friend got standing targets (elbow 1.02 m over a 0.92 m seated shoulder): both upper arms rose to his jaw, which were the two slivers. `set-parking.ts` opt-in `seatedArms` (car-seat P31 thighs offsets from the seated shoulders) and `scale`; `FRIEND_HIP_SH03` 14 cm up (was 4) with `FRIEND_SCALE` 0.9 so the joined shoulders clear the sill under the roof rail; SH04 uses the same hip, scale and arms (D-08 posture). Kong `SH03`: plain back view (the 35 deg back quarter put the near sleeve over the dark side plane). No shared module changed. Sheet `out/edu49/r3/after.png`; notes in build-notes "R2 U-01". | boss | done (R2 boss; draft re-rendered by Editor; waiting on user verdict) |

Round R2 scope: U-01 (with D-08), D-01, D-02, D-03. D-04, D-05, D-06, D-07, D-09, D-10: closed without change, the user passed those shots on the draft cut (a re-render would reopen their verdicts).
