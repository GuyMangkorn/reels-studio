# EP51 fix list

## Round 1 — looks (viewer check round 1, 2026-11-28; short/viewer-check-look.json). Film invocations: 1

| ID | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| L1 | LF-BRAIN | Insert head is pale peach, Jay is brown: take head fill and face lines from Jay's skin, keep brain lighter so both lit areas read; change the brief's `#f1d9c4` | Film | done (Film, w31r2) |
| L2 | LF-LINEUP | "One in four" does not read: Jay's full jolt (hop, knees together, shoulders up, wide ouch), visible light pool on his chair, others slightly dimmer; move to thumbnail T2 framing | Film | done (Film, w31r2; kit limit: knees cannot close further, see build-notes) |
| L3 | LF-TORSO | Does not read as a baby in the womb: overlap head on trunk, curl or shape the womb; thicker wires, clearly dashed start rings | Film | done (Film, w31r2) |
| L4 | LS-CLIP-CAT (all) | Owner reads as standing: seat him with hips on the cushion and a lap; cat lands on the thighs, his hands on his stomach | Film | done (Film, w31r2) |
| L5 | LS-JAY-CURL | Fails (floats, lies flat, legs splayed): new `sofa-curl` pose or the brief's profile fallback | Film | done (Film, w31r2: new sofa-curl, back to the lens) |
| L6 | LF-SOFA | Brief intent only: steam reads as a cable from phone to bowl (VD51-08 bans lines from the phone); card does not reach Jay's phone (VD51-02) | Film | done (Film, w31r2) |

## Round 2 — W5.2 batch check (film-apply, 28 Nov 2026; BOARD-R3 plates). One fix pass

| ID | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| P1 | B02-SH03 (local 0–63) | C, A/R: on "อู๊ย… เจ็บแทน" Jay reads angry, then scheming (the `ouch` preset's `angry` brows with open eyes and a near-closed mouth, held about 2 s over the spill). Change in `src/painted/edu51/shots/B02-SH03.tsx`, only while `!shock` (f < 64): keep `face: 'ouch'`, add `brow: 'worry'` to `faceState`, keep `eyes: 'dot'` and `look`, `mouth: open > 0.08 ? 'talk' : 'wavy'`. f >= 64 (`shock`) unchanged. No change to the preset, arms, camera or spill. Check f0, f9, f26, f45, f62, f70 on one sheet and a face crop: worried/sympathetic, no V brows | boss-apply | open → done (coordinator, AI02) |

## Round 3 — draft viewer check round 1 (2026-11-28; short/viewer-check-draft-1.md: 12 fail, 5 pass). One Film pass (AI12, AI13)

| ID | Shot | Note (C findings; full lines in the check file) | Owner | Status |
| --- | --- | --- | --- | --- |
| D1 | B01-SH01/02, B02-SH01..04, B03-SH02..04, B04-SH01 | Shared cause: Jay (and the line-up) reads as standing in front of the sofa or chair: no lap, no thighs, straight legs to the floor | Film | fixed (Film R3: lap staging, jay.ts `paintLap`/`lapCard`; legs swung 0.20 m to screen right = slight three-quarter of the legs) |
| D2 | B04-SH03, B05-SH01 | Curled body reads as stacked shapes with a detached head; knees to chest, face in pillow, hands between knees do not read | Film | fixed (Film R3: `new: sofa-fetal` replaces the back-view curl in the shots; faces the lens, knees up, hands between knees, head on the pillow) |
| D3 | B02-SH03, B02-SH04 | Spill reads as a see-through hoop with threads, not noodles and soup in his lap and on him | Film | fixed (Film R3: `paintSpillLap`, opaque patch + thick noodles on the thighs, shirt splash, chin/cheek drops) |
| D4 | B01-SH02 | No knee clamp or shoulder raise visible: only the face changes | Film | fixed (Film R3: knee clamp on the D1 lap, shoulders rise 0.05 m) |
| D5 | B02-SH01, B02-SH02 | He is not seen eating: chopsticks with noodles lifted, slurp; startled (not delighted) face on the ball hit | Film | fixed (Film R3: bowl lifted to the chest, chopsticks to the lip, thick slurp strands; 116+ `shock`) |
| D6 | B03-SH02 | Left arm reads as a flat bar across chest and cushion at the start | Film | fixed (Film R3: LEFT hand starts on the left thigh) |
| D7 | B03-SH03 | Jay needs a stronger jolt and knee clamp than the others | Film | fixed (Film R3: hop 0.12 m, shoulders +0.05 m, knee clamp visible; not seen in the start/mid/end samples, see build notes) |

## Round 4 — draft viewer check round 2 (2026-11-29; short/viewer-check-draft-2.md: 15 pass, 2 fail). Last fix round

| ID | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| E1 | B01-SH02 | Flinch does not read: knees must visibly snap together and shoulders rise (local f12-20), face change from B01-SH01 clearly visible | Film | fixed (Film R4: 0-11 alert face, 12-15 knees swing in and up over the crotch, feet pigeon-toed with heels up, shoulders +0.09 m, full wince + sweat; timing and cue frames kept; sheet `out/edu51/r4/sheet-e1-e2.png`) |
| E2 | B03-SH04 | Curly-haired neighbour has no readable thighs: knees read as cut open tubes, legs detached | Film | fixed (Film R4: V3's plum skirt drapes over both thighs from the hips to 0.6 of the thigh as one shape, bare round knees over the hem, no knee-cap ring; B03-SH04 only; sheet `out/edu51/r4/sheet-e1-e2.png`) |

## Round 5 — user R3 verdicts (2026-11-29; 11 ok, 6 change)

| ID | Shot | Note (user) | Owner | Status |
| --- | --- | --- | --- | --- |
| U1 | B01-SH01, B01-SH02, B02-SH01, B02-SH02, B02-SH03 | "แก้ต้นขาที่ดูโปร่งแสง" | Film | fixed (Film R5: trousers dark espresso `#3b302c` in every Jay shot, episode only; each leg one solid silhouette, outline under the fills, no translucent washes; sheets `out/edu51/r5/before-after.png`, `after-all-jay.png`) |
| U2 | B02-SH04 | marked change with no note; taken as the same thigh note | Film | fixed (Film R5, same change as U1) |

## Round 6 — user on the seated legs (2026-11-29; out/edu51/r5/legs-check.png rejected for perspective and anatomy; Q3 test out/edu51/q3/sheet-q3-final.png seen; user chose "ครึ่งตัว")

| ID | Shot | Note (user) | Owner | Status |
| --- | --- | --- | --- | --- |
| W1 | B01-SH01, B01-SH02, B02-SH01 (0-12), B02-SH02, B02-SH04, B03-SH01 (0-22), B03-SH02, B04-SH01, B04-SH02, B04-SH03 (0-23) | waist-up, front view, no thighs, knees or shins in any frame of the close/medium sofa shots; captions and channel mark unchanged | Film | fixed (Film R6: `shot51.ts` `waistUp`: same camera position and direction, lens 1.55-2.2x, Jay's waist (0.30, 0.63, -0.26) pinned to row 1920 every frame through every push; bowl and phone raised 0.10-0.12 m to belly height; B02-SH01 eases back to the board wide 12-38; B04-SH03 returns to the board camera at the existing swap 24, card glides 16-24; sheets `out/edu51/r6/sheet-r6-a.png`, `sheet-r6-b.png`) |
| W2 | B01-SH02 | flinch without knees | Film | fixed (Film R6: 12-14 shoulders up 0.11 m, head sinks (nod 0.18), wince, elbows clamp and both mittens jolt inward with bowl and phone (overshoot 1.12 at 14), body roll 4/-3/2/-1 deg and picture jolt 20/-14/8/-3 px vertical, -12/9/-5 px horizontal at 13-16; sheet `out/edu51/r6/sheet-r6-flinch.png`) |
| W3 | B02-SH04, B03-SH01, B03-SH02, B04-SH01..03 | lap and knee beats move to the visible shirt | Film | fixed (Film R6: `SpillParts.belly` in `jay.ts`: wet stain, two runs and noodles on the shirt front; the knee noodle hangs on the cardigan front (`bellyNoodleAt`) and is picked 118-128, lifted 128-146, flicked 157 as before; the chopstick noodle lands on the shirt (`bellyPx`) at 80) |
| W4 | — | delete the Q3 test code | Film | done (`jay-q3.ts`, `q3-test.tsx`, `short/measure-q3.ts`, opt-ins in `sofa51.ts`, B01-SH02, B02-SH03, context-map line) |

## Round 7 — lap blanket for the wide sofa shots (2026-11-29): rejected by the user, reverted

| ID | Shots | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| X1 | B02-SH01 (pull-back and wide), B02-SH03 | a moss-green throw over Jay's lap to hide the side-view thigh bar | Film | rejected (user: "with the blanket it looks even stranger; from the far angle keep the legs as they were"). Code reverted to the end of Round 6; the wide shots keep the original seated legs. Parity stills `out/edu51/r7/parity/` vs `out/edu51/r6/wide/` (PSNR 78-81 dB, paint noise only), sheet `out/edu51/r7/sheet-r7-parity.png`. Rejected look kept as evidence only: `out/edu51/r7/sheet-r7-blanket.png` |
| X2 | B01-SH02 | storyboard text brought in line with Round 6 W2 (flinch = shoulders/head/hands, no knee clamp) | Film | done (`short/storyboard.md` B01-SH02 R6 amendment) |

## Round 9 — 3D seated legs in every sofa shot (user, 29 Nov 2026, after the Round 8 trial; mid-task: B04-SH02, B04-SH03, B05 kept as the draft)

| ID | Shots | Note (user) | Owner | Status |
| --- | --- | --- | --- | --- |
| Y1 | B01-SH01, B01-SH02, B02-SH01, B02-SH02, B02-SH03, B02-SH04, B03-SH01 (0-21), B03-SH02, B04-SH01 | the interact-3d seated legs in every sofa shot, in the original (not zoomed) framings | Film | done (`legs3d` flag and the Round 8 trial switch removed; `paintSofaFrame` paints `paintLap3D` by default; waist-up lens removed from these shots; eye/pitch raised as Round 8 in B01-SH01, B01-SH02, B02-SH02 (via B01_A), B02-SH04, B04-SH01; sheet `out/edu51/r9/sheet-r9-sofa.png`) |
| Y2 | B03-SH03/04, B04-SH02, B04-SH03 (opening, tip-over and curl), B05-SH01/02 | unchanged (user passed them; B04-SH02/03 and B05 named mid-task) | Film | kept (B04-SH02/03 pass `legs3d: false` and keep `waistUp`, `WET_UP`, the belly spill; line-up keeps `paintLap`; PSNR 74-87 dB against pre-change stills `out/edu51/r9/base/`, paint noise; sheet `out/edu51/r9/sheet-r9-parity.png`) |
| Y3 | B01-SH02, B02-SH03, B02-SH04, B03-SH01/02, B04-SH01 | restore the lap and knee beats moved to the shirt in Round 6 | Film | done (knee clamp on the 3D knees with feet planted apart; lap spill and knee noodle back on the 3D lap; B02-SH04 noodle lands in the lap at 80, LEFT mitten aimed at the 3D left knee 118-128 (`armTo`), lift 128-146, flick 157; storyboard R9 amendment) |
| Y4 | sofa shots | shins too long / perched; far thigh in B01-SH01; B02-SH01 wide side-bar thigh and hidden left knee | Film | improved, not solved (bones = cast card 0.34 m x 1.12, knees 0.06 m below the hip root, feet 0.14 m forward, legs squared to the lens; the wide now reads as a symmetric V with both knees; close low-eye frames still read long-shinned) |
| Y5 | all changed shots | captions off the face, phone card off face and beat; dark trousers; no genital read | Film | checked on the sheets (captions sit at lap/knee height; the wet patch moved along the LEFT thigh off the crotch) |

## Round 10 — the card owner's mouth speaks L12 (user, 29 Nov 2026)

| ID | Shots | Note (user) | Owner | Status |
| --- | --- | --- | --- | --- |
| Z1 | B04-SH03 | "B04-SH03 แก้ให้ปากเจ้าของแมวขยับเหมือนพูดหน่อย ไม่งั้นจะคิดว่าเจเสียงเปลี่ยน" | Film | fixed in stills (`talk` on the CLIP-CAT `after` owner, keyed from the narration RMS; open on shot-local 4-18, 27-33, 36-41, 52-55, 59, 61-77; head lifts up to 9 viewbox units; sheets `out/edu51/r10/sheet-mouth.png`, `sheet-card-1to1.png`). Not rendered as video, not user-seen |
| Z2 | B04-SH03 | (coordinator, same note) K47 covered the owner's face at "โอ๊ย" | Film | fixed in stills (K47 row 390 px higher on composition [1216,1235), above both faces and the card; standard row from the curl swap; the 16-24 card glide removed, the card moves on the swap at 24; sheets `out/edu51/r10/sheet-caption-clear.png`, `sheet-caption-band.png`) |
