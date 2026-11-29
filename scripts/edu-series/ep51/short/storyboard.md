# EP51 Short — timed scene sheets and shot index

`EDU-EP51-SHORT` · scene `E51-C01-S01` · storyboard **`EDU-EP51-BOARD-R3`** · Film (W5.1 design pass) · 2026-11-28. Status: **`ready-for-dev`** · Timing: **checked-with-audio** (VOICE-R2 measure file; word onsets ±0.2 s; not checked by blockout) · 30 fps · durationFrames **1735** · 1080 × 1920 · composition offset 0 (scene-local = composition frames) · branch `claude/c181-ti-f887c3` at `8015f623` + uncommitted.

Inputs [EDU-EP51-SCRIPT-R3](script.md) · [fact-check](fact-check.md) `EDU-EP51-FACTCHECK-R2` (O4 from R1) · [EDU-EP51-VOICE-R2](voice.md), [voice-measure.json](voice-measure.json) · [EDU-EP51-BRIEF-R1](film-brief.md) (BOARD governs where they differ, brief change log) · [delivery record](../delivery.md) · narration `public/narration/EDU-EP51-SHORT-narration-v1.wav`.

Evidence: runtime unverified · no shot render · audio sync: line and word frames from the measure file · user approval: R2 passed 2026-11-28 ("ผ่านทั้งหมด": script R3, BOARD-R2, look frames, voice); this R3 timing is not user-approved.

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP51-BRIEF-R1` (VD51-01–14, set plans, spikes SP51-1–3) |
| Look frames (locked at R2; not repainted) | `src/painted/edu51/looks.ts` `LOOK_DEFS`; stills `out/edu51/looks/w31r2/` (LF-SOFA, LF-BRAIN, LF-LINEUP, LF-TORSO, LS-JAY-*, LS-CLIP-*) |
| Geometry tool | [measure-sheet.ts](measure-sheet.ts) (`node --import tsx scripts/edu-series/ep51/short/measure-sheet.ts [SHOT]`): start/key/end cameras through the episode painter |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP51-ROWS-R4`; not edited in this pass (coordinator). Review page: pending |

## Shot map

One shot = one timeline scene and one shot file (`src/painted/edu51/shots/<SHOT>.tsx` via `node scripts/new-shot.mjs edu51 <SHOT>`). Ranges are composition frames `[start, endExclusive)`.

| Shot | Lines | Range · frames | Location | Build | Boss group | Claims / clues |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | L01 first half | [0,55) · 55 | SET-SOFA + PHONE-UI | hard | G1 | hook; ER15 frame 0 |
| B01-SH02 | L01 second half | [55,112) · 57 | SET-SOFA | hard | G1 | CL04 plant |
| B02-SH01 | L02 | [112,185) · 73 | SET-SOFA + PHONE-UI (rewind) | hard | G1 | CL01 plant |
| B02-SH02 | L02A + silent hit | [185,313) · 128 | SET-SOFA + PHONE-UI | easy | G4 | CL01; the hit, picture and sound only |
| B02-SH03 | L04 | [313,440) · 127 | SET-SOFA | hard | G1 | CL04, CL05 (spill) |
| B02-SH04 | L05, L05A | [440,642) · 202 | SET-SOFA + PHONE-UI | hard | G2 | CL05 plant; CL04 (Jay asks) |
| B03-SH01 | L06 | [642,769) · 127 | SET-SOFA → INSERT-BRAIN | easy | G5 | F002 |
| B03-SH02 | L07 | [769,835) · 66 | SET-SOFA + toast | hard | G2 | CL02 plant |
| B03-SH03 | L08 | [835,946) · 111 | SET-LINEUP | hard | G3 | F001 (wow 1), CL03 plant |
| B03-SH04 | L09 | [946,1017) · 71 | SET-LINEUP | hard | G3 | CL03 pay |
| B04-SH01 | L10 | [1017,1132) · 115 | SET-SOFA + PHONE-UI | easy | G4 | CL01, CL02 |
| B04-SH02 | L11 | [1132,1211) · 79 | PHONE-UI (full) | hard | G3 | CL01 pay |
| B04-SH03 | L12 | [1211,1294) · 83 | SET-SOFA + PHONE-UI | hard | G2 | owner's stomach (shown before L13) |
| B04-SH04 | L13 | [1294,1393) · 99 | INSERT-TORSO | easy | G5 | F007 (wow 2), O4 |
| B04-SH05 | L14 | [1393,1507) · 114 | INSERT-TORSO | easy | G5 | F007, O4 |
| B05-SH01 | L15 | [1507,1592) · 85 | SET-SOFA | easy | G4 | CL02 |
| B05-SH02 | L16 + hold 2.0 s | [1592,1735) · 143 | SET-SOFA | easy | G4 | CL02, CL05 pay |

17 shots: 10 hard, 7 easy (R2 had 8/9: B01-SH02, B02-SH04, B03-SH02, B03-SH04 gained knee or arm work; B03-SH01, B04-SH04 lost theirs because the inserts now exist).

## Cast and continuity

- **JAY** `man-spiky + home-lounge, P31 → new: sofa-slouch` (1.72 m four-head card, front view squared to the lens, mittens at every camera here: no camera is nearer than 1.55 m while a hand shows). Expressions by shot are in the blocks; his spoken lines drive a `talk` mouth (`open` from the line's amplitude, kit `lip-sync.ts` `envMouth`, the narration track) over the line's frames, on top of the named expression. Two expression decisions for R2's open item: **L05A annoyed** = `disgusted` with `mouth: 'talk'` and `look [0, 0]` (into the lens); **L07 outraged disbelief** = `shock` with `browTo: 'angry', browMix: 0.5` and `mouth: 'talk'`.
- **State track.** Clean, steaming bowl (B01–B02-SH02) → spill: broth stain and two draped noodles on his lap, one noodle on his left knee, a chopstick upright in his hair with a noodle on it (B02-SH03 local 20 → B04-SH03 local 20; the noodle on the chopstick drops in B02-SH04 local 74; the knee noodle is picked off in B02-SH04 and dangles from his LEFT mitten to the cut; from B03-SH01 on it is gone) → chopstick falls out in B04-SH03 local 20 → curled (B04-SH03 local 24 → end).
- **Bowl.** BOWL-LAP in the LEFT mitten (B01-SH01 → B02-SH03 local 2) → airborne → BOWL-FLOOR upright and empty on the rug at **(−0.14, 0.00, +0.20)** (code value in `looks.ts`; the brief's (+0.10, 0, +0.14) is superseded) → rocks only in B05-SH02.
- **Phone.** In his RIGHT mitten, low at lap height (`SEAT_ARMS.phoneBowl`, LF-SOFA) from B01-SH01 to B04-SH03 local 22, including the spill hands-up (B02-SH03: Boss paints the phone in the RIGHT mitten in that pose; LS-JAY-SPILL omits it) → face-down on the seat at (−0.36, 0.46, −0.10) (code). **Line-up exception:** B03-SH03 phone in the RIGHT mitten at the chest; B03-SH04 phone lies on his lap under the LEFT mitten from local 0 (cut cheat, wide → medium, recorded).
- **Pairing tile** grey from B04-SH01 local 21 to the end. No device name and no picture of the other man anywhere.
- **Pillow PL-1** on the right arm (+0.72, 0.62, −0.50) in seated shots; in the curl state at (+0.80, 0.64, −0.42) (code).
- **Seat-edge noodle.** One noodle hangs over the seat's front edge at (−0.14, 0.42, +0.02), directly above BOWL-FLOOR, painted with the curl state from B04-SH03 local 24; it drops onto the bowl's rim in B05-SH02.
- **Label** `เรื่องสมมุติ`: on [0,1294), off [1294,1507) (INSERT-TORSO), on [1507,1735) (delivery record Q1).
- **Line-up cast** (B03-SH03–SH04): V1 `woman-bob, P31, worried`, V2 `man-buzz, P31, worried`, V3 `woman-curly, P31, worried`, V4 JAY (spill state).
- **Clip cast** (flat SVG, existing `clip-ball.tsx`, `clip-cat.tsx`): `new: clip-footballer` ×2, `new: clip-owner`, `new: clip-cat-fat`.

## Shared: staging, clocks, captions, sound

- **Staging frame:** the brief's [set plans](film-brief.md#set-plans-metres-estimates-measured-frames-win) (O and L spaces, metres, +y up; orbit camera = pivot + r · (−sin yaw, 0, cos yaw), y = eye; yaw and pitch in degrees, `set.ts` `orbit(pivot, r, yaw, eye, f, pitch)`, hy 760). Camera lines read `cam: orbit pivot (x, y, z), yaw a→b, r a→b, eye, pitch, f`. A camera `a→b` eases in-out (`smoothstep`) over the stated local range; unstated = the whole shot.
- **Clocks:** every block's event frames are **shot-local** (0 = the shot's first composition frame); captions and the label use composition frames.
- **Projection check (timed pass).** `measure-sheet.ts` runs each world-space shot's start/key/end camera through the real episode painter (the same `ycam`, hy 760, no-op painter) and projects the key props. It replaces `scripts/shot-projection.py` here because that tool assumes a centred principal point and ycam's horizon sits at y 760. Measured values in the blocks are marked "meas."; arms in "meas." are the pose the look code has (phone/bowl or hands-up), the head and lead do not depend on the arms. Summary: every on-screen face is above y 1060; Jay's lead ≥ 480 px wherever he is the subject except the stated wides; BOWL-FLOOR is above the caption band in B02-SH03 after the camera's pitch change (−6 → −12).
- **Card (PHONE-UI):** default box x 70–530, y 210–1028 (LF-SOFA), tilt −3°. Its lower-right corner rides on Jay's projected RIGHT mitten + (39, −35) px every frame, and its scale is the camera push ratio (`r_start / r_now`), so the card travels with the push. Pop-out / shrink: 8 f ease-out from and to the phone's projected screen point.
- **Captions:** K IDs from SCRIPT-R3; composition ranges in the blocks are Film's split at the measured pauses (±0.2 s). Editor aligns and segments under the EC rules (71.4 px). Caption band about y 1090–1344: it may hold the lap, the rug, sofa front and the card's lower bezel; never a face, the ball, the cat's landing, the bowl's landing, a lit brain area or a dot.
- **Knees (open item decided).** Boss adds **`kneesIn` 0..1** to the kit's front `sit` legs (`src/painted/kit/legs.ts`; default 0 paints exactly as now). Used by B01-SH02 (the twinge is the knee snap) and B03-SH03 (the jolt). Because it is shared code after the look lock, the coordinator lists the pinned shots it would repaint and gets the user's yes before Boss edits it ([fix routing](../../../../docs/sequence-workflow.md#one-shot-one-file)). **Fallback if refused:** no knee motion; B01-SH02 and B03-SH03 add a seat hop (0.05 m / 0.08 m), both feet lifting 0.04 m off the floor, and the picture jolt; acceptance then drops the knee item.
- **Action and hand lines** follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1 and [hand drawing](../../../../.claude/skills/hand-drawing/SKILL.md) section 7 forms; Jay's RIGHT arm is on screen left (front view). New arm targets are `SEAT_ARMS` entries in `jay.ts`, authored from the seated shoulder ([DF-20261128-paintFigureAt-seated-arm-targets](../../../../docs/dev-findings.md#df-20261128-paintfigureat-seated-arm-targets)); reach = shoulder + 2 × bone; elbows at the waist behind the shoulder–wrist line (hand-drawing 8.7). **No frame is posed or rendered in this pass: Boss writes the anatomy-check, thumb-check and arm-check lines on the plates.**
- **Sound.** Music: one family, the lazy lo-fi home band at about 82 bpm ([brief](film-brief.md#sound-direction)). Bed `BED-room` (small dry carpeted room, far evening street, one far motorbike, faint lamp hum) under every SET-SOFA shot; phone-speaker beds are band-limited and panned slightly left with the card. Cue IDs `<SHOT>-<name>`; every cue `NEEDS-GEN` unless a library ID is named (Ton listens before taking it). No sound travels from the phone toward Jay or from the head downward.

## Shot blocks

### B01-SH01 — frame 0: a cartoon ball an inch from a player's shorts, Jay wincing beside it

- **Range:** composition [0,55), 55 f.
- **Events (local):** "ทำไม" 1; "บอล" 9; "คนอื่น" 31; the line's first half ends 50.
- **Captions:** K01 "ทำไมบอลอัดเป้าคนอื่น…" [0,55).
- **VO:** NARR L01 first half "ทำไมบอลอัดเป้าคนอื่น…".
- **Direction:** LF-SOFA. Card left (CLIP-BALL `freeze`: wall player chest to knees, hands crossed low, eyes squeezed; ball Ø 120 px 30 px left of his shorts with speed lines); the freeze trembles ±2 px (seeded, 2 f period), no pause glyph. Jay right, slouched, `ouch` + `mouth: 'clench'`, eyes on the phone; three steam wisps drift to screen right, never across the phone.
- **Staging:** JAY-SIT (hip (+0.30, 0.45, −0.35) code, card seat cheat), BOWL-LAP, PHONE-JAY low (`SEAT_ARMS.phoneBowl`). depth: room canvas; card SVG over it; label and captions on top.
- **Action line:** `JAY watches the clip, wincing: weight on the seat, slouched back 10°, RIGHT hand holds the phone low at lap height 0.58 m screen-left of the bowl (elbow at the waist), LEFT hand holds the bowl's rim on his thighs at 0.58 m, shoulders up 0.03 m, looks at the phone`.
- **Hand line:** `JAY RIGHT hand, mitten, shows back, fingers up (around the phone's lower half)`; `JAY LEFT hand, mitten, shows back, fingers screen left over the bowl's rim`.
- **Camera:** `cam: orbit pivot (0.00, 0.95, −0.30), yaw −14→−10, r 1.95→1.70, eye 1.02, pitch −4, f 1150` over 0–55. Meas. local 0: head (692, 558), top 395, chin 728, lead 731, RIGHT mitten (491, 1063), LEFT (726, 1065); local 55: head (737, 536), lead 856, mittens y 1126 (lap in the caption band, allowed). Card scale 1.00→1.15 by the push ratio.
- **Look:** LF-SOFA is local 0 (locked).
- **Sound:** no band, no `BED-room` yet (phone only). `B01-SH01-crowd` from 0, runs through B02-SH01 local 12 and returns in B02-SH02: a tinny stadium crowd through a phone speaker, a held murmur of expectation, band-limited, panned left (loop 6 s, NEEDS-GEN). `B01-SH01-boing` 0: a small bright cartoon spring boing as the freeze locks, 0.4 s, `comedy_wobble-boing-tiny_01` if it carries at phone size, else NEEDS-GEN. `B01-SH01-whistle` 9–45: a thin rising tin whistle, cartoon suspense, held and climbing (1.2 s, NEEDS-GEN); it stops dry at the cut.
- **Mix intent:** lift (whistle), hard stop at the cut.
- **Cut:** hard cut at 55 ("แต่เรา").
- **Build:** hard — PHONE-UI card riding the mitten, CLIP-BALL freeze tremble, steam drift, the base `sofaShot` animated per frame (shared by G1/G2/G4). Start from: `src/painted/edu51/looks.ts` `sofaShot`, `LOOK_DEFS['LF-SOFA']`, `phone-ui.tsx` `PhoneCard`, `clip-ball.tsx`, `jay.ts` `paintSeated`/`SEAT_ARMS.phoneBowl`; casting `man-spiky + home-lounge, P31 → new: sofa-slouch, ouch`.
- **Entry → exit:** frozen ball, Jay wincing, card at its box → same, 15 % closer.
- **Acceptance:** local 0 at 270 px: the ball at the shorts is the brightest, clearest thing; the wince reads; picture moving before 1.5 s (local 45); the card corner sits over the phone mitten on every frame; card clear of the chrome band and caption band; nothing drawn from the card to Jay.

### B01-SH02 — "แต่เราดันเสียวแปลบตาม"

- **Range:** composition [55,112), 57 f.
- **Events (local):** "แต่เรา" 0; "เสียว" 12 (the twinge); "ตาม" 34; line ends 52.
- **Captions:** K02 "แต่เราดันเสียวแปลบตาม" [55,108).
- **VO:** NARR L01 second half "แต่เราดันเสียวแปล๊บตาม" (read; the card keeps the script spelling).
- **Direction:** close on Jay, card gone (cut). 0–12 wincing, eyes open on the phone. **12:** the twinge: knees snap together (`kneesIn` 0→1 over 12–15), a 0.03 m seat hop (12–15 up, 15–20 down), shoulders to his ears (`nod [0, 0.10]` over 12–16), eyes squeezed (`ouch`, `mouth: 'clench'`); the bowl wobbles 5° in the LEFT mitten (damped, 13–22); steam shivers (12–24). Hold the twinge to the cut. No hand moves toward his stomach.
- **R4 amendment (Film, 29 Nov 2026; fixlist E1):** 0–11 alert, not wincing (brows up, eyes wide on the phone, mouth flat). 12–15 knees swing in from the side to the middle and rise 0.07 m, feet pigeon-toed with heels up, shoulders up 0.09 m (elbows and hands ride up with the shrug, bowl lifts 0.06 m), full wince + sweat from 16. Timing, hop, jolt, wobble and cues unchanged. Code: `shots/B01-SH02.tsx`.
- **R6 amendment (Film, 29 Nov 2026; fixlist Round 6 W2, recorded in Round 7):** the shot is waist-up, so the flinch is shoulders, head and hands, with no knee clamp: 12-14 shoulders up 0.11 m, head sinks (nod 0.18), wince, elbows clamp and both mittens jolt inward with the bowl and phone (overshoot at 14), small body roll and picture jolt at 13-16. The knee snap, `kneesIn`, the knee swing and pigeon-toed feet above no longer apply; the action line's "knees snap together" is replaced by "both hands jolt inward".
- **R9 amendment (Film, 29 Nov 2026; fixlist Round 9 Y1/Y3):** full-body framing again (eye 1.25 m, pitch -14 deg); the flinch keeps the shoulders, head and hands of R6 and adds back the knee clamp: knees snap in 12-14 (kit 3D legs `kneesIn`) while the feet stay planted apart, toes turned in. Supersedes the R6 amendment's "no knee clamp".
- **Staging:** JAY-SIT; knees 0.08 m apart → touching.
- **Action line:** `JAY twinges: weight on the seat (small hop), knees snap together, RIGHT hand keeps the phone low at 0.58 m, LEFT hand keeps the bowl at 0.58 m (wobbles 5°), shoulders up 0.05 m, looks at the phone, then eyes shut`.
- **Hand line:** as B01-SH01.
- **Camera:** `cam: orbit pivot (+0.30, 0.80, −0.20), yaw 8→4, r 1.75→1.60, eye 0.85, pitch 0, f 1250`; picture jolt 12–15: +8, −6, +3 px vertical, then 0. Meas. local 0: head (562, 493), top 316, chin 677, lead 822; local 57: head (552, 464), lead 911; knees about y 1000–1100.
- **Sound:** `B01-SH01-crowd` continues, 6 dB lower (Jay's world, phone off-screen). `BED-room` fades in 0–20. `B01-SH02-squeak` 12: a tiny dry rubber squeak, like a squeezed bath toy, 0.15 s, the twinge made audible and a little silly (`comedy_hose-pinch-squeak_01` if it is short and not wet, else NEEDS-GEN).
- **Mix intent:** hit (squeak), release.
- **Cut:** hard cut at 112 (silence 107–117 before L02).
- **Build:** hard — knee snap (kit `kneesIn`), hop and shoulder sink as per-frame pose tracks. Start from: B01-SH01 shot code, `LOOK_DEFS['LS-JAY-WINCE']` camera; `src/painted/kit/legs.ts` front `sit` (new `kneesIn`). Fallback: Shared/Knees.
- **Entry → exit:** wince, knees apart → full twinge, knees together, eyes shut.
- **Acceptance:** at 270 px the knee snap (or the fallback hop with lifted feet) reads between local 12 and 15; no hand on the stomach; face above y 1060; anatomy check AN01–AN15 on frames 10, 12, 14, 16, 20.

### B02-SH01 — "เจย์กินก๋วยเตี๋ยว… ปลอดภัยสุด ๆ" (rewind, then the cosy wide)

- **Range:** composition [112,185), 73 f. The 73 f hold both beats: a 12 f rewind in the silence before the voice, then a 26 f pull-back that lands on the wide before "ปลอดภัย".
- **Events (local):** voice "เจ" 5; "ก๋วยเตี๋ยว" 15; "ปลอดภัย" 36; line ends 68.
- **Captions:** K35 "เจย์กินก๋วยเตี๋ยว…" [117,148); K04 "ปลอดภัยสุด ๆ" [148,182).
- **VO:** NARR L02 "เจย์กินก๋วยเตี๋ยว, ปลอดภัยสุด ๆ".
- **Direction:** opens on the B01-SH01 end framing with the card up. **0–12 rewind:** in the card the ball flies backward to the kicker's boot, a `◀◀` glyph top right of the card's screen, faint scan lines; Jay's wince unwinds (`ouch` → `neutral` at 6 → `happy` at 10); steam runs backward into the bowl. **12–20:** the card shrinks into his phone (ease-in). **12–38:** camera pulls back and up to the cosy wide; 38–73 near-still drift. **44–60:** Jay dips his head 0.06 m toward the bowl, which his LEFT mitten lifts 0.04 m, and a noodle strand appears from the bowl to his mouth (the slurp strand that B02-SH02 sucks up); `eat-chew` face (cheeks) from 50. Socks on the rug, lamp glowing.
- **Staging:** JAY-SIT, BOWL-LAP (+0.04 m lift 44–60), PHONE-JAY low; chopsticks across the rim.
- **Action line:** `JAY dips to his noodles: weight on the seat, slouched back 15°, LEFT hand lifts the bowl 0.04 m toward his chin (0.62 m), RIGHT hand keeps the phone low at 0.58 m, head dips 0.06 m, looks at the phone`.
- **Hand line:** `JAY LEFT hand, mitten, shows back, fingers screen left`; `JAY RIGHT hand, mitten, shows back, fingers up`.
- **Camera:** 0–12 `cam: orbit pivot (0.00, 0.95, −0.30), yaw −10, r 1.70→1.95, eye 1.02, pitch −4, f 1150` (B01-SH01 in reverse); 12–38 `pivot (0.00, 0.95, −0.30)→(+0.10, 0.80, −0.40), yaw −10→−22, r 1.95→3.40, eye 1.02→1.20, pitch −4→−8, f 1150→1000`; 38–73 r 3.40→3.45. Meas. local 73: head (552, 624), top 548, lead 341 (cosy-wide exception), lamp (920, 637), BOWL-FLOOR spot (394, 1001) empty.
- **Look:** the end is the "before" picture for B05-SH02.
- **Sound:** `B02-SH01-rewind` 0–12: a fast chirpy tape-rewind warble through the phone speaker, 0.4 s, comic (NEEDS-GEN). `B01-SH01-crowd` runs backward under it and stops at 12. `BED-room` full from 12. Band in at 30, small (lazy clean guitar with chorus, brushes, round bass), under "ปลอดภัยสุด ๆ"; carries into B02-SH02.
- **Mix intent:** settle, cosy.
- **Cut:** hard cut at 185 (L02A starts 190).
- **Build:** hard — reversed clip and face timeline, card shrink, long pull-back revealing the set, slurp strand prop. Start from: B01-SH01 shot code; `LOOK_DEFS['LS-JAY-SIT']`; `clip-ball.tsx` (`freeze` state run backward to the kick); kit `MOTIONS['eat-chew']` face only.
- **Entry → exit:** frozen wince, card up → calm, wide, noodle strand at his mouth.
- **Acceptance:** at 270 px the rewind reads as "going back" (ball moves back to the boot, face relaxes) by local 12; the wide is reached by local 38 and shows a warm, safe room; no hand at the mouth.

### B02-SH02 — "ซู้ด… ชีวิตดี" (JAY), then the clip's ball hits: picture and sound only

- **Range:** composition [185,313), 128 f.
- **Events (local):** slurp in the voice 5–30; pause 30–41; sigh 41–60; pause 60–72; "ชีวิตดี" 72–108; silence 108–128. Feed flick 1 at 40, flick 2 at 64; kick 96; **contact 110**; Jay's eyes widen 116.
- **Captions:** K36 "ซู้ด… ชีวิตดี" [190,294). No caption on the hit [294,313).
- **VO:** JAY L02A "ซู้ด, <sigh> ชีวิตดี" (slurp and sigh are in the take).
- **Direction (the silent hit, decided):** the hit must read with no word, so it gets its own visible build-up and a held contact. 0–8 the card pops out of his phone (back to the frame-0 box) while the camera pushes in (0–60). Jay: 5–30 the noodle strand shortens into his mouth (slurp, `happy` with `mouth: 'o'`), 41–60 `relieved` (sigh, eyes half), 72–108 `happy` + talk. In the card: 40 a cooking clip slides up and away (6 f), 64 CLIP-BALL slides in (6 f): the kicker runs up 64–94 (small, background left), **96 kick**, ball flies left → right toward the wall 96–110 with speed lines (14 f in flight, never below y 1040). **110 contact:** starburst Ø 260 px over the contact point (scale 0→1.1→1.0 over 110–113), the wall player's eyes pop and his knees knock (110–116), card shake ±6 px (110–114), picture-stage punch-in 1.00→1.04 about the card centre (110–114, ease-out), then the contact picture holds still to the cut (18 f). 116: Jay's eyes go wide (`eyes: 'wide'`, mouth unchanged); no flinch yet (that is B02-SH03 local 0).
- **Staging:** as B01-SH01 (phone/bowl arms).
- **Action line:** `JAY slurps, then watches: weight on the seat, LEFT hand holds the bowl at 0.58 m, RIGHT hand holds the phone low at 0.58 m and tips it 3° at each flick (40, 64), looks at the phone`.
- **Hand line:** as B01-SH01.
- **Camera:** `cam: orbit pivot (0.00, 0.95, −0.30), yaw −20→−14, r 3.00→1.95, eye 1.10→1.02, pitch −8→−4, f 1000→1150` over 0–60, then still to 110; punch-in as above. Meas. local 0: head (605, 587), lead 386 (wide); local 60+: = B01-SH01 local 0 (lead 731).
- **Sound:** band small under L02A; `BED-room` on. `B02-SH02-tick` 40 and 64: glassy scroll flicks, tiny (`electric_scroll-swipe-glass_01` cut short, else NEEDS-GEN). `B01-SH01-crowd` returns at 64 and swells 64–110 (Ton automates). `B02-SH02-kick` 96: a tinny leather "pok" of the kick through the phone speaker, 0.15 s (NEEDS-GEN). `B02-SH02-thwump` 110: a cartoon thwump, soft and round like a beach ball into a cushion, 0.3 s, comic, not painful (NEEDS-GEN), with `B02-SH02-ding` 110: a tiny bright starburst ding, 0.3 s (NEEDS-GEN); crowd "OOOH" through the phone 111–128 (part of the crowd stem). **The band cuts dead at 110.**
- **Mix intent:** build, hit, cut to near silence.
- **Cut:** hard cut at 313 ("อู๊ย").
- **Build:** easy — reuses the B01-SH01 card, clip and figure; adds the feed flicks, the forward run/kick/flight tween and the contact states (`clip-ball.tsx` `hit`). Start from: B01-SH01 and B02-SH01 shot code.
- **Entry → exit:** wide, calm, strand at the mouth → frame-0 composition, contact held, Jay's eyes wide.
- **Acceptance:** at 270 px with sound off and the caption covered, a viewer says "the ball hit him": the ball is seen in flight (frames 100–108), then the starburst over the contact point (no anatomy), pop-eyed face and knocked knees held 18 f; with sound on, the thwump, ding and the band's dead stop land on frame 110 together.

### B02-SH03 — "อู๊ย… เจ็บแทน… เฮ้ย ก๋วยเตี๋ยว!" (the spill)

- **Range:** composition [313,440), 127 f.
- **Events (local):** "อู๊ย" 0; "เจ็บแทน" 16; pauses 24–30, 33–40; look-down 60; "เฮ้ย" 69; "ก๋วยเตี๋ยว" 83; line ends 122.
- **Captions:** K07 "อู๊ย… เจ็บแทน…" [313,372); K08 "เฮ้ย ก๋วยเตี๋ยว!" [382,436).
- **VO:** JAY L04 "อู๊ย, เจ็บแทน, เฮ้ย ก๋วยเตี๋ยว!".
- **Direction:** medium-wide, card gone. **0–6 flinch:** a 0.04 m seat hop, shoulders up, RIGHT mitten lifts the phone to 0.95 m, LEFT mitten jerks up and out (the bowl leaves it at 2). **Bowl path (O space):** BOWL-LAP (+0.26, 0.58, −0.10) at 2 → apex upside down (+0.30, 0.80, −0.02) at 9 → contents land across his lap and knees at 13 (cartoon splosh; steam off) → bowl hits his right knee (+0.20, 0.52, +0.06) at 16 → BOWL-FLOOR (−0.14, 0.00, +0.20) at 26 → one 0.03 m bounce 26–32 → spin-settle wobble 32–44, upright and empty. Chopsticks spin up 3–18; one lands upright in his hair at 20 with a noodle on it, the other leaves frame screen left. **The gag:** he says "อู๊ย… เจ็บแทน" in sympathy with his eyes still on the phone (`ouch` brow, eyes open, talk mouth), not yet noticing the broth (6–60). **60–66** he looks down at his lap (head nod 0.10 down); **62–70** both mittens fly up (hands-up, P45 seated variant), `shock` + talk on "เฮ้ย ก๋วยเตี๋ยว!" (69–122); after the line `shock` held.
- **Staging:** JAY-SIT → spill state (noodles and stain painted after the figure, DF-20261030-painted-layer-order).
- **Action line:** `JAY flinches and spills: weight on the seat (hop 0.04 m), RIGHT hand lifts the phone to 0.95 m, LEFT hand jerks up and out to 0.75 m and the bowl leaves it, shoulders up 0.05 m, looks at the phone`; then `JAY reacts to the spill: weight on the seat, both hands up and open at ear height either side of his head (SEAT_ARMS.handsUp, elbows out and down), the phone still in the RIGHT mitten, looks at his lap`.
- **Hand line:** `JAY RIGHT hand, mitten, shows palm, fingers up (phone gripped against the palm)`; `JAY LEFT hand, mitten, shows palm, fingers up`.
- **Camera (changed from R2):** `cam: orbit pivot (+0.25, 0.70, −0.20), yaw 18→24, r 2.40→2.25, eye 0.95, pitch −12, f 1050`. Pitch −6 → −12 because meas. at −6 put BOWL-FLOOR at y 1134–1180, inside the caption band during its landing. Meas. at −12: head (588→600, 428→420), top 316→301, lead 482→513, BOWL-FLOOR (413→432, 1014→1057).
- **Look:** LS-JAY-SPILL is the end state (+ the phone in the RIGHT mitten).
- **Sound:** near silence from the band's stop; `BED-room` low. `B02-SH03-zip` 0: a quick string zip up, the flinch, 0.2 s (NEEDS-GEN). `B02-SH03-clatter` 2: a light ceramic rattle as the bowl leaves the hand, 0.3 s (NEEDS-GEN). `B02-SH03-splosh` 13: a wet cartoon noodle splosh on fabric, juicy but short, 0.4 s, close and dry (NEEDS-GEN). `B02-SH03-knock` 16: a dull bowl tap on a knee (padded), 0.1 s (NEEDS-GEN). `B02-SH03-bowl` 26: a dull ceramic knock on carpet, then a small spin-settle, 0.6 s (NEEDS-GEN). `B02-SH03-chop` 20: a tiny wooden tick as the chopstick lands in his hair, 0.08 s (NEEDS-GEN).
- **Mix intent:** spike, then quiet into L05.
- **Cut:** hard cut at 440.
- **Build:** hard — bowl flight and bounce, spill painted over the figure, chopstick in hair, flinch hop, hands-up with the phone, expression timeline. Start from: B01-SH01 shot code; `looks.ts` `sofaShot` pose `spill`, `jay.ts` `paintSpillOn`, `paintBowl`, `SEAT_ARMS.handsUp`, `paintPhoneHeld`.
- **Entry → exit:** calm, bowl in the LEFT mitten → drenched, hands up with the phone, chopstick in hair, bowl upright on the rug.
- **Acceptance:** at 270 px the bowl is airborne (frames 4–12) then on the rug above y 1080; the lap is covered before "เฮ้ย" (local 13 < 69); noodles read as noodles; no hand on the stomach; anatomy check on frames 0, 2, 6, 13, 26, 62, 70.

### B02-SH04 — "คนในจอโดนบอลลูกเดียว… เจย์โดนทั้งชาม" + Jay: "ไม่ใช่เป้าผมสักหน่อย… เสียวทำไมวะ"

- **Range:** composition [440,642), 202 f.
- **Events (local):** "คนในจอ" 5; "ลูกเดียว" 36; "ทั้งชาม" 74; L05 ends 97; **snap 104–112**; L05A "ไม่ใช่" 114; "เป้า" 126; "เสียว" 157; L05A ends 197.
- **Captions:** K09 "คนในจอโดนบอลลูกเดียว…" [445,503); K10 "เจย์โดนทั้งชาม" [503,538); K37 "ไม่ใช่เป้าผมสักหน่อย…" [548,597); K38 "เสียวทำไมวะ" [597,638).
- **VO:** NARR L05 "คนในจอโดนบอลลูกเดียว, เจย์โดนทั้งชาม"; JAY L05A "ไม่ใช่เป้าผมสักหน่อย, เสียวทำไมวะ".
- **Camera decision (R2 open item):** one shot, two framings. 0–104 is the deadpan two-up (card left: the wall player on the grass, knees up, stars circling his head; Jay right, drenched); **104–112 a snap push** onto Jay as he turns to talk back, the card sliding off screen left; 112–202 a near-still medium on Jay. The snap gives the second speaker his own picture without a new shot ID and lands 2 f before he speaks.
- **Direction:** 0–104 Jay motionless, `neutral` (blank), eyes on the phone (`look [−0.4, 0.5]`), one blink at 60; **36** one drip falls from his chin (6 f) onto his cardigan; the noodle on the chopstick slides down 50–74 and **drops at 74** ("ทั้งชาม"), landing in his lap at 80. **108** eyes to the lens, `disgusted` + talk (annoyed at himself, talking back to the narrator). **118–128** his LEFT mitten goes to his left knee and pinches the draped noodle; **128–146** lifts it to 0.80 m and holds it dangling beside his chest; on "เสียว" (157) a small 2° flick of the noodle. Hands deal with noodles, never his stomach.
- **Staging:** JAY spill state; BOWL-FLOOR out of frame after the snap. Card aftermath loop: stars orbit 24 f per turn.
- **Action line:** `JAY sits drenched: weight on the seat, RIGHT hand holds the phone low at 0.58 m, LEFT hand rests open on his thigh at 0.52 m, looks at the phone`; at 108 `JAY complains and picks off a noodle: weight on the seat, RIGHT hand keeps the phone at 0.58 m, LEFT hand pinches the noodle on his left knee at 0.52 m and lifts it to 0.80 m (elbow at the waist, forearm up), looks at the camera`.
- **Hand line:** `JAY RIGHT hand, mitten, shows back, fingers up`; `JAY LEFT hand, mitten, shows back, fingers toward the knee`, then `shows edge, fingers up (noodle pinched, dangling below)`.
- **Camera:** 0–104 `cam: orbit pivot (0.00, 0.95, −0.30), yaw −10→−14, r 1.80→1.70, eye 1.02, pitch −4, f 1150` (slow push); 104–112 to `pivot (+0.30, 0.85, −0.35), yaw −4, r 1.62, eye 1.00, pitch −4, f 1150` (ease-out cubic); 112–202 r 1.62→1.60. Card: x offset 0 → −560 px over 104–112 with the push scale. Meas.: local 0 head (724, 546), lead 798; local 104 head (719, 534), lead 866; local 112 head (519, 508), top 304, chin 722, lead 911; local 202 lead 925. r stays ≥ 1.60 so the mittens hold (hand-drawing 4).
- **Sound:** no music. `BED-room` low, near silence for 0–5. Crowd: a small tinny "ooh" 5 through the phone (crowd stem), faint after. `B02-SH04-drip` 42: one drip onto knit fabric, tiny and soft, 0.2 s (NEEDS-GEN). `B02-SH04-flop` 80: the noodle flopping into the wet lap, a tiny soft wet flop, 0.15 s (NEEDS-GEN). `B02-SH04-whoosh` 104: a short soft air push for the snap, 0.25 s, cloth-like, not a riser (NEEDS-GEN). `B02-SH04-squelch` 128: a small wet squelch as the noodle peels off the trousers, 0.2 s (NEEDS-GEN).
- **Mix intent:** drop (deadpan), small lift at the snap, dry dialogue.
- **Cut:** hard cut at 642 (L06 at 647).
- **Build:** hard — new LEFT-arm targets (thigh rest, knee pinch, lift) with a solved chain per frame, expression and talk timeline, the snap and card slide, drip and noodle drop. Start from: B02-SH03 shot code (spill state); `jay.ts` add `SEAT_ARMS.phoneThighWet` and `SEAT_ARMS.noodlePick`; `clip-ball.tsx` `after`.
- **Entry → exit:** still, drenched, card up → card gone, Jay in medium talking to the lens, a noodle dangling from his LEFT mitten.
- **Acceptance:** two victims side by side read at 270 px before 104 (one ball, one bowl); the noodle drop lands on "ทั้งชาม"; after 112 Jay's face is the subject (lead ≥ 900, face above y 1060), talking into the lens; the noodle in the mitten travels with it every frame (AN07); arm within 1.05 × bone.

### B03-SH01 — "เพราะเห็นคนอื่นเจ็บ สมองเปิดวงจรความเจ็บของเราเองบางส่วน"

- **Range:** composition [642,769), 127 f.
- **Events (local):** "เพราะ" 5; "เห็นคนอื่นเจ็บ" 10–36; "สมอง" 40; "เปิดวงจร" 51–70; "บางส่วน" 104; line ends 122.
- **Captions:** K39 "เพราะเห็นคนอื่นเจ็บ" [647,682); K40 "สมองเปิดวงจรความเจ็บ" [682,721); K14 "ของเราเองบางส่วน" [721,765).
- **VO:** NARR L06 "เพราะเห็นคนอื่นเจ็บ สมองเปิดวงจรความเจ็บของเราเองบางส่วน".
- **Direction:** 0–22 a push straight into Jay's face (front, `worried`, eyes on the phone below frame), **dissolve 12–22** into INSERT-BRAIN (LF-BRAIN layout: his head in profile in his skin tone, light brain, phone glyph with a tiny starburst before his eye). **AREA-SIDE fades in 24–36**, **AREA-MID 51–63**; both stay softly lit to the cut; picture-stage push 1.00→1.06 over 12–127. No line between glyph and head, nothing below the head, wordless. Label on.
- **Staging:** JAY spill state (room part); INSERT-BRAIN (brief layout, `insert-brain.tsx`).
- **Action line:** `JAY sits still, listening: weight on the seat, RIGHT hand holds the phone low at 0.58 m, LEFT hand rests on his thigh at 0.52 m, looks at the phone`.
- **Hand line:** mittens at the lap only until the dissolve: as B02-SH04's first state.
- **Camera:** room `cam: orbit pivot (+0.30, 1.12, −0.42), yaw −6→0, r 1.80→1.55, eye 1.10, pitch 0, f 1150` over 0–22 (ease-in; r 1.55 floor keeps the mittens, R2's 1.25 dropped). Meas. local 0: head (503, 692), top 510, chin 882, mittens about y 1150–1250.
- **Look:** LF-BRAIN = local 64 onward (both areas lit; locked).
- **Sound:** `BED-room` ducks to near silence from 12. Soft synth pad in from 12, warm, low, still. `B03-SH01-glow1` 24 and `B03-SH01-glow2` 51: two warm soft glass-bell swells, the second a fifth higher, each 0.8 s, like a lamp warming (NEEDS-GEN, one generation, two pitches). Nothing falls in pitch or moves down.
- **Mix intent:** clear, calm.
- **Cut:** hard cut at 769 ("นี่สมอง" at 774).
- **Build:** easy — the insert exists; this shot times its areas and the room push, and uses the dissolve capability. Start from: `src/painted/edu51/insert-brain.tsx`, `LOOK_DEFS['LF-BRAIN']`, B02-SH04 spill state; one canvas, SVG insert dissolve (DF-20261029-painted-timeline-dissolve).
- **Entry → exit:** Jay's face → his brain with two areas lit.
- **Acceptance:** at 270 px "his head, inside, two spots light up"; AREA-SIDE visible by local 36, AREA-MID by 63; no arrow, cell or label; both areas above y 1040.

### B03-SH02 — Jay: "นี่สมองแอบต่อบลูทูธเหรอเนี่ย"

- **Range:** composition [769,835), 66 f.
- **Events (local):** "นี่สมอง" 5; "บลูทูธ" 32; "เหรอเนี่ย" 41–61; line ends 61.
- **Captions:** K41 "นี่สมองแอบต่อบลูทูธ" [774,810); K42 "เหรอเนี่ย" [810,831).
- **VO:** JAY L07 "นี่สมองแอบต่อบลูทูธเหรอเนี่ย".
- **Direction:** chest-up, Jay left of centre, still dripping, looking into the lens. 0–8 his LEFT mitten rises from his thigh to beside his left temple and taps it once at 10 (0.02 m bob). Face `shock` + `browTo: 'angry', browMix: 0.5` + talk (outraged disbelief). **30–36** a pairing toast pops up beside his head (scale 0→1.08→1.0), white rounded card, generic pairing icon (delivery record Q2), a spinner 36–44; **44** it turns into a check (paired). **46** Jay's eyes go to the toast (`look [0.8, −0.3]`) and hold to the cut. The toast shows no device name, no text, no face; nothing connects it to his body or the phone.
- **Staging:** JAY spill state. **Toast box x 690–1040, y 360–540** (screen px; moved 50 px right of R2 so it clears his hair edge: head centre meas. x 489→444, half-width about 180 px).
- **Action line:** `JAY taps his own head: weight on the seat, RIGHT hand holds the phone low at 0.58 m, LEFT hand up beside his left temple at 1.15 m (elbow down and 30° out, wrist under the temple), looks at the camera, then at the toast`.
- **Hand line:** `JAY RIGHT hand, mitten, shows back, fingers up` (at or below the frame's lower edge; a crop passes at the forearm, never through the hand); `JAY LEFT hand, mitten, shows back, fingers up toward the temple` (below the toast box).
- **Camera:** `cam: orbit pivot (+0.45, 1.05, −0.40), yaw 12→6, r 1.85→1.70, eye 1.10, pitch 0, f 1150`. Meas. local 0: head (489, 694), top 518, chin 878, lead 822; local 66: head (444, 687), lead 913.
- **Sound:** pad holds; Jay's line dry over it. `B03-SH02-pop` 30: a soft UI pop as the toast appears, 0.1 s (`ui_pop-soft-tail_01` if it fits, else NEEDS-GEN). `B03-SH02-chime` 44: a generic two-note "paired" chime, glassy and cheerful, not any brand's sound, 0.5 s (NEEDS-GEN; `electric_call-chime-phone_01` only if it is not a call ring). `B03-SH02-tap` 10: a soft knuckle-on-skull tok, tiny, 0.08 s (NEEDS-GEN).
- **Mix intent:** light.
- **Cut:** hard cut at 835 ("คนราว ๆ" at 840).
- **Build:** hard — new LEFT arm to the temple (solved from the shoulder, hand-drawing 8.6), talk + brow mix, new SVG toast. Start from: B02-SH04 shot code; `jay.ts` add `SEAT_ARMS.templeTap`; new `src/painted/edu51/toast.tsx`.
- **Entry → exit:** no toast, mitten rising → mitten at the temple, toast paired, eyes on it.
- **Acceptance:** the toast reads as a phone pairing pop-up at 270 px and shows no person or device; nothing connects it to his body; the mitten at the temple reads "my head"; face clear of the toast; arm within 1.05 × bone.

### B03-SH03 — "คนราว ๆ หนึ่งในสี่ ถึงขั้นเจ็บที่ตัวเองจริง ๆ"

- **Range:** composition [835,946), 111 f.
- **Events (local):** "คนราว" 5; **"หนึ่งในสี่" 25** (all four clips hit); "ถึงขั้น" 52; "ตัวเอง" 78; **"จริง ๆ" 85** (the spot lands); line ends 106.
- **Captions:** K17 "คนราว ๆ หนึ่งในสี่" [840,884); K18 "ถึงขั้นเจ็บที่ตัวเองจริง ๆ" [887,942).
- **VO:** NARR L08 "คนราว ๆ หนึ่งในสี่ ถึงขั้นเจ็บที่ตัวเองจริง ๆ".
- **Direction:** SET-LINEUP, four viewers each watching a phone, evenly lit at first (no spot, no shade). **25:** V1–V3 give a small grimace 27–33 (shoulders up 0.02 m, `worried`, eyes on the phone); **V4 Jay jolts**: hop 0.08 m (`lift` 0→0.08 over 25–29, hold 29–31, down 31–37), knees snap (`kneesIn` 0→1 over 25–28), head sinks (`nod [0, 0.14]` 25–29), `ouch` + `mouth: 'shout'`, RIGHT mitten pulls the phone to his chest, LEFT grips the armrest; jolt marks 25–40. **85–89:** the warm spot ramps on over Jay's chair (pool 0.5, cone 0.3) and V1–V3's soft shade (0.18) fades in with it. 90–111 everyone holds, deadpan.
- **Staging:** SET-LINEUP; viewers' hips at x −1.35, −0.45, +0.45, +1.35, (y 0.45, z −0.30).
- **Action line:** `V1–V3 grimace: weight on the seat, RIGHT hand holds the phone at the chest, LEFT hand on the thigh, shoulders up 0.02 m, look at the phone`; `JAY jolts: weight off the seat (hop 0.08 m), knees snap together, RIGHT hand pulls the phone to his chest, LEFT hand grips the armrest's front at 0.60 m, shoulders up (head sunk), eyes shut`.
- **Hand line:** each viewer `RIGHT hand, mitten, shows back, fingers up`; `LEFT hand, mitten, shows back, fingers toward the knee`; Jay LEFT `mitten, shows back, fingers down over the armrest's front`.
- **Camera:** `cam: orbit pivot (+0.22, 0.75, −0.25), yaw −15, r 3.60→3.45, eye 1.00, pitch −3, f 1000` (LF-LINEUP framing, locked). Meas. local 111: leads V1 254, V2 313, V3 300, Jay 367 px; faces y 551–748; spot pool centre (879, 1015). Leads stay under the brief's 380–420 line-up target because the look frame is locked (r 3.25 cut V1); recorded, not changed.
- **Look:** LF-LINEUP = local 89 onward.
- **Sound:** soft dry studio air only, no street, no `BED-room`. `B03-SH03-thwump4` 25, 27, 29, 31: four tiny tinny thwumps from four phone speakers, slightly staggered, 0.4 s total (NEEDS-GEN; one thwump cut four times is fine). `B03-SH03-ting` 25: a small crystal ting, the wow stinger, 0.6 s (NEEDS-GEN). Light marimba figure in at 25, two bars, soft. `B03-SH03-spot` 85: a soft theatre-light clunk, warm and small, 0.3 s (NEEDS-GEN).
- **Mix intent:** lift (wow).
- **Cut:** hard cut at 946 ("ผม" at 953).
- **Build:** hard — the jolt as per-frame tracks with the new `kneesIn`, three viewers' grimace, spot ramp. Start from: `looks.ts` `lineupShot` (add a `spot` 0..1 per frame and per-figure tracks), `set.ts` `paintSpot`, `jay.ts` `SEAT_ARMS.jolt`/`phoneThigh`; casting as Cast. Fallback (Q4): SVG row of four head icons, one jolting.
- **Entry → exit:** four calm, evenly lit viewers → three small grimaces, one jolt, the spot on Jay.
- **Acceptance:** at 270 px "one of four reacts much more"; the three others visibly react a little; the spot arrives on "จริง ๆ", not before; no hand on any stomach; anatomy check per figure on frames 23, 25, 29, 33, 89.

### B03-SH04 — "ผมนี่แหละ… หนึ่งในสี่"

- **Range:** composition [946,1017), 71 f.
- **Events (local):** "ผม" 7; pause 26–37; "หนึ่งในสี่" 37; line ends 67.
- **Captions:** K20 "ผมนี่แหละ… หนึ่งในสี่" [951,1014).
- **VO:** JAY L09 "ผมนี่แหละ, หนึ่งในสี่".
- **Direction:** push toward Jay in his spot. **0–10** his RIGHT mitten rises, sheepish, to beside his head (ease-out; it is going up as he says "ผม"); his LEFT mitten covers his lap with the phone under it. `worried` + talk, eyes on the lens. **8–16** V3 turns her head toward him (kit front three-quarter head toward screen right, eyes `look [0.9, 0]`; if the quarter head breaks on the seated card, eyes only plus `headCock 6`). V1 and V2 are out of frame left at this camera (meas.).
- **Staging:** SET-LINEUP, spot on; phone on Jay's lap under the LEFT mitten (cut cheat).
- **Action line:** `JAY raises his hand: weight on the seat, RIGHT hand up open beside his head at 1.20 m (elbow bent and down at the ribs, P07 arm held still), LEFT hand covers his lap at 0.50 m over the phone, looks at the camera`; `V3 turns her head to Jay: weight on the seat, hands as B03-SH03, looks at Jay`.
- **Hand line:** `JAY RIGHT hand, mitten, shows palm, fingers up`; `JAY LEFT hand, mitten, shows back, fingers down over the lap`.
- **Camera:** `cam: orbit pivot (+1.10, 0.85, −0.30), yaw 6→12, r 2.40→1.85, eye 1.05, pitch 0, f 1100`. Meas. local 0: Jay head (685, 664), top 551, lead 556; V3 head (207, 728); local 71: Jay head (750, 633), lead 735; V3 head (96, 714) at the left edge. Raised mitten target about y 500–560 (above his head top's line, x ≈ 600).
- **Sound:** studio air. `B03-SH04-kazoo` 0–15: one sheepish falling kazoo note, 0.5 s (NEEDS-GEN). Marimba holds one soft chord.
- **Mix intent:** small.
- **Cut:** hard cut at 1017 (L10 at 1022).
- **Build:** hard — new RIGHT-arm raise and LEFT lap cover (`SEAT_ARMS.raiseSheepish`), V3 head turn. Start from: B03-SH03 shot code.
- **Entry → exit:** in the spot, phone on lap → hand up, V3 looking at him.
- **Acceptance:** the hand is moving up by "ผม" and up by local 10; the lap hand is on the lap, not the stomach; V3's turn reads; arm within 1.05 × bone.

### B04-SH01 — Jay: "งั้นปิดบลูทูธ… ดูคลิปแมว ปลอดภัยกว่า"

- **Range:** composition [1017,1132), 115 f.
- **Events (local):** "งั้นปิด" 5; "บลูทูธ" 19; pause 38–47; "คลิปแมว" 53; "ปลอดภัย" 82; line ends 110.
- **Captions:** K43 "งั้นปิดบลูทูธ…" [1022,1060); K44 "ดูคลิปแมว ปลอดภัยกว่า" [1060,1128).
- **VO:** JAY L10 "งั้นปิดบลูทูธ, ดูคลิปแมว ปลอดภัยกว่า".
- **Direction:** back on the sofa (later; still stained, no chopstick noodle, bowl out of frame). Card up from 0. **3–9** the quick panel slides down; **19** the RIGHT thumb-side taps (phone dips 1°), ripple 19–25, the lit blue tile turns **grey at 21**; **38–44** panel slides up; **46–50** CLIP-CAT `perch` fades in: owner seated with a mug, fat cat crouched on the backrest, hearts floating. Jay `smug` + talk over the line; **78–92** he settles back 5° (`lean`), smug, eyes on the phone.
- **Staging:** JAY spill state, no bowl; arms `SEAT_ARMS.phoneThighWet` (from B02-SH04).
- **Action line:** `JAY switches the toggle off and settles back: weight on the seat, slouch deepens 5°, RIGHT hand holds the phone low at 0.58 m and its thumb side taps once, LEFT hand rests on his thigh at 0.52 m, looks at the phone`.
- **Hand line:** `JAY RIGHT hand, mitten, shows back, fingers up`; `JAY LEFT hand, mitten, shows back, fingers toward the knee`.
- **Camera:** `cam: orbit pivot (0.00, 0.95, −0.30), yaw −16→−11, r 1.90→1.75, eye 1.02, pitch −4, f 1150`. Meas. local 0: head (688, 553), lead 758; local 115: head (726, 541), lead 828.
- **Sound:** `BED-room`; band in small at 5. `B04-SH01-swipe` 3: a quick glassy swipe-down (`electric_scroll-swipe-glass_01`, else NEEDS-GEN). `B04-SH01-blip` 21: a falling click-off blip, small, 0.2 s (NEEDS-GEN). `B04-SH01-uke` from 50 into B04-SH02 local 63: the cat clip's own sweet ukulele, tinny through the phone speaker, happy (loop 8 s, NEEDS-GEN); the band fades out under it 50–70.
- **Mix intent:** smug, sweet.
- **Cut:** cut at 1132 into the push.
- **Build:** easy — card, figure and set reused; quick panel SVG and CLIP-CAT idle. Start from: B01-SH01 shot code; `phone-ui.tsx`, `clip-cat.tsx` `perch`.
- **Entry → exit:** tile blue → grey, cat clip playing, Jay smug and deeper in the sofa.
- **Acceptance:** the tile is visibly grey from local 21; the cat clip reads cute; Jay smug at 270 px.

### B04-SH02 — "แมวอ้วนโดด… ลงเป้าเจ้าของเป๊ะ"

- **Range:** composition [1132,1211), 79 f.
- **Events (local):** "แมวอ้วน" 5; "โดด" about 16; "ลงเป้า" 35; **take-off 44**; apex 53; **"เป๊ะ" and landing 63**; line ends 74.
- **Captions:** K45 "แมวอ้วนโดด…" [1137,1166); K46 "ลงเป้าเจ้าของเป๊ะ" [1166,1207).
- **VO:** NARR L11 "แมวอ้วนโดด, ลงเป้าเจ้าของเป๊ะ".
- **Direction:** 0–10 the card grows to full (x 90–990, y 150–1750, tilt 0, ease-out; bezel edges visible); clip push 1.00→1.06 over 10–79. **12–42** the cat wiggles its hips on the backrest (±4°, 6 f period); **44** take-off; airborne 44–63 in a round arc diving past the owner's left shoulder (LS-CLIP-CAT-LEAP pose at the apex); **63** lands on his thighs: starburst Ø 260 px over the landing point (scale 0→1.1→1.0 over 63–66), owner's eyes bulge and his hands fly up clear (`land` state); card shake ±6 px 63–67; hold to the cut. All action above y 1040.
- **Staging:** CLIP-CAT card-normalised path: backrest (0.62, 0.30) → apex (0.55, 0.22) → lap (0.50, 0.52).
- **Action line:** `CLIP-CAT leaps: front R/L: shoulder → elbow (back) → wrist → paws reach forward and down at the apex, landing first on the thighs; hind R/L: hip → knee (forward) → hock (back) → paws push off the backrest, then trail; weight on the hind legs at take-off, on the front legs at landing` (AQ06 reference filed: `projects/edu/EDU/references/edu51/2026-11-28_aq06-cat-leap-down.jpg`). `CLIP-OWNER sits smiling: weight on the seat, RIGHT hand holds the mug at the chest, LEFT hand on the thigh, looks at the camera`; at 63 both hands fly up, eyes bulge.
- **Hand line:** clip owner `RIGHT hand, flat mitten, shows edge, fingers screen right around the mug`; `LEFT hand, flat mitten, shows back, fingers forward on the thigh`.
- **Camera:** room camera continues `r 1.75→1.65` behind the card (out of view after 10 f); picture moves as above.
- **Sound:** `B04-SH01-uke` continues (now full-frame, still tinny). `B04-SH02-wiggle` 12–42: two tiny tinny butt-wiggle squeaks, comic, 0.15 s each at 14 and 28 (NEEDS-GEN). `B04-SH02-slide` 44–63: a rising slide whistle (`comedy_slide-whistle-rise_01`, trimmed to 0.63 s). **The ukulele cuts dead at 63.** `B04-SH02-meowthud` 63: a cartoon meow squashed into a soft thud, tinny, short, 0.4 s (NEEDS-GEN), with the starburst ding (`B02-SH02-ding` reused). Then silence to the cut.
- **Mix intent:** build, hit, silence.
- **Cut:** hard cut at 1211 ("โอ๊ย" at 1216).
- **Build:** hard — the cat leap animation in the flat style (wiggle, arc, landing), the full-frame grow. Start from: `src/painted/edu51/clip-cat.tsx` (`perch`, `leap`, `land`), `phone-ui.tsx`.
- **Entry → exit:** cat on the backrest → cat on his lap, starburst, owner's hands up.
- **Acceptance:** at 270 px the cat is airborne in frames 46–60; the landing point is covered by the starburst on frame 63; no anatomy; AQ01–AQ06 on frames 42, 44, 53, 63, 70.

### B04-SH03 — owner: "โอ๊ย… ทำไมจุกท้อง" (holds his stomach; Jay curls)

- **Range:** composition [1211,1294), 83 f.
- **Events (local):** "โอ๊ย" 5; pause 18–27; "ทำไม" 27; pause 42–53; "จุกท้อง" 53–78; **tip-over 18–26**; flump 24.
- **Captions:** K47 "โอ๊ย… ทำไมจุกท้อง" [1216,1290).
- **VO:** OWNER L12 "โอ๊ย, ทำไมจุกท้อง" (through the phone speaker; band-limited in the take).
- **Direction:** pop-out layout again. Card in CLIP-CAT `after` from local 0: owner doubled forward, **both hands flat on his stomach** above the cat (already there before the line), mouth a strangled line that wavers with the groan, eyes puzzled; the cat sits proud on his lap, tail flicking (12 f loop). Jay 0–18: seated, `ouch` (eyes shut), shoulders up 0.03 m at 5. **18–23** his front card tips toward +x about his hip (0→35°) with two motion lines; **20** the chopstick falls from his hair; **22** the phone drops from his RIGHT mitten onto the seat at (−0.36, 0.46, −0.10); **24** swap to `new: sofa-curl` (back to the lens, head into the pillow at the right arm, knees to his chest, mittens hidden between the knees), squash y 0.92→1.00 over 24–28; the seat-edge noodle appears with the curl. Still from 28, slow breathing (0.01 m rise every 60 f). **Jay's hands never go to his stomach.**
- **Staging:** JAY-SIT → JAY-CURL (`looks.ts` `CURL_BASE` (0.00, 0.46, −0.30), pillow curl state (+0.80, 0.64, −0.42)); phone face-down (−0.36, 0.46, −0.10).
- **Action line:** `JAY curls up: weight from the seat onto his right hip and shoulder, turning his back to the lens, body tips toward +x into the pillow, knees pulled to his chest, both hands together between his knees (hidden), face into the pillow`.
- **Hand line:** `JAY RIGHT hand, mitten, shows back, fingers down between the knees (hidden)`; `JAY LEFT hand, mitten, hidden by the knees`. Clip owner `both hands, flat mitten, show back, fingers inward across the stomach`.
- **Camera:** `cam: orbit pivot (+0.05, 0.85, −0.35), yaw −8→−12, r 2.10→1.95, eye 1.00, pitch −4, f 1100`. Meas.: curl head (871, 792) → (894, 800), phone-down (290, 990) → (267, 1010), BOWL-FLOOR (363, 1327) → (322, 1382) (in the caption band, still, allowed: not landing).
- **Look:** LS-CLIP-CAT-AFTER (card), LS-JAY-CURL (end state).
- **Sound:** no music; `BED-room` low. OWNER's line through the phone speaker. `B04-SH03-chop` 20: a tiny wooden clack on the cushion, 0.08 s (NEEDS-GEN). `B04-SH03-clack` 26: the phone dropping face-down onto the seat, a tiny muffled tap, 0.15 s (NEEDS-GEN). `B04-SH03-flump` 24: a soft close cushion flump with a little spring creak, 0.4 s (`comedy_seat-thump-soft_01` if it reads as a body into a sofa, else NEEDS-GEN).
- **Mix intent:** near silence, the flump, the groan.
- **Cut:** into B04-SH04 by a 10 f dissolve: this shot holds its frame 82 under B04-SH04 local 0–10 (Editor; label off from 1294).
- **Build:** hard — the tip-over (rotate the seated card, swap to the episode-built curl with a squash), phone drop, chopstick fall, curl breathing. Start from: `jay.ts` `paintSofaCurl`, `paintPhoneDown`; `looks.ts` `paintCurl`, `LOOK_DEFS['LS-JAY-CURL']`; `clip-cat.tsx` `after`.
- **Entry → exit:** owner holding his stomach, Jay seated → owner still holding it, Jay a ball on the sofa, phone face-down.
- **Acceptance:** at 270 px the owner's hands are on his stomach (not his lap) from local 0; Jay is curled with no hand on his stomach by local 28; anatomy check on frames 18, 21, 23, 24, 28 (the tip frames are a smear; AN12 judged on 24–28).

### B04-SH04 — "เพราะตอนอยู่ในท้องแม่… ไข่อยู่ข้าง ๆ ไตโน่น"

- **Range:** composition [1294,1393), 99 f.
- **Events (local):** "เพราะ" 5; "ในท้องแม่" 19; pause 41–48; **"ไข่" 48**; **"ไต" 75**; line ends 94.
- **Captions:** K28 "เพราะตอนอยู่ในท้องแม่…" [1299,1338); K29 "ไข่อยู่ข้าง ๆ ไตโน่น" [1338,1389). Label off [1294,1507).
- **VO:** NARR L13 "เพราะตอนอยู่ในท้องแม่, ไข่อยู่ข้าง ๆ ไตโน่น".
- **Direction:** 0–10 dissolve in; womb and curled baby fade up 8–22; kidneys draw on 24–36 (waist level, (470, 670), (610, 670)); **48** the two dots pop in just below and outside each kidney ((452, 742), (628, 742); scale 0→1.15→1.0 over 48–52), cords drawn from the navel socket (540, 812) sideways out to each dot over 48–54; **75–81** both kidneys pulse once (1→1.08→1). Picture-stage push 1.00→1.05 about (540, 660) over 0–99. Wordless. Baby breathing scale 1 % on a 60 f cycle.
- **Staging:** INSERT-TORSO stage 1 (D1 layout, `insert-torso.tsx` `slide: 0`).
- **Action line:** none (schematic; `new: fetus-curl`, still).
- **Camera:** picture-stage only, as above.
- **Look:** SP51-3-S1 is local 60 (locked).
- **Sound:** `BED-room` ducks to near silence; soft glassy pad in from 0. `B04-SH04-pop` 48: a tiny soft round pop, friendly (`comedy_pluck-pop-round_01`). `B04-SH04-pulse` 75: a low soft glass tone, one pulse, 0.5 s (NEEDS-GEN).
- **Mix intent:** clear, "จริงดิ".
- **Cut:** continuous into B04-SH05 (same insert; a shot boundary for review only, no visual cut).
- **Build:** easy — the insert exists; this shot times fades, pop, pulse and the push. Start from: `src/painted/edu51/insert-torso.tsx` (`InsertTorso`, `Wiring`), `LOOK_DEFS['SP51-3-S1']`.
- **Entry → exit:** owner's stomach (dissolving) → baby in the womb, dots high beside the kidneys.
- **Acceptance:** blind read "a baby in the belly"; dots beside, not in, the kidneys; each cord leaves the navel socket sideways; no midline, no converging tip; no genital read at 270 or 540 px (D1); all above y 1040.

### B04-SH05 — "แล้วค่อยย้ายลงมา… สายประสาทยังต่อจากแถวท้อง"

- **Range:** composition [1393,1507), 114 f.
- **Events (local):** L14 5; **"ย้ายลง" 14**; pause 39–46; "สายประสาท" 46; **"ยังต่อ" about 63**; "แถวท้อง" 86; line ends 109.
- **Captions:** K30 "แล้วค่อยย้ายลงมา…" [1398,1435); K31 "สายประสาทยังต่อจากแถวท้อง" [1435,1503).
- **VO:** NARR L14 "แล้วค่อยย้ายลงมา, สายประสาทยังต่อจากแถวท้อง".
- **Direction:** **14–44** both dots slide down and out (smoothstep) from (452, 742) → (438, 880) and (628, 742) → (642, 880), dashed violet ghost rings fading in at the start points 14–20; the cords stretch behind them and stay plugged into the navel socket (540, 812); **63** the socket glints (4 f) and the cords twang (6 f wobble, 63–69). Trunk outline unchanged; no genital shape. Push continues 1.05→1.08 with a 20 px downward drift over 0–114.
- **Staging:** INSERT-TORSO stage 2 (`slide` 0→1).
- **Action line:** none (schematic).
- **Camera:** picture-stage only.
- **Look:** LF-TORSO is local 44 onward (locked).
- **Sound:** pad holds. `B04-SH05-pluck` 14: a descending plucked figure, four soft notes, 1.0 s, following the slide (NEEDS-GEN). `B04-SH05-twang` 63: a stretchy rubber-cable twang, springy and comic, 0.4 s (NEEDS-GEN).
- **Mix intent:** clear, light.
- **Cut:** hard cut at 1507 ("ปิดบลูทูธ" at 1512); label back on at 1507.
- **Build:** easy — B04-SH04's insert with `slide` driven by frame and the twang wobble. Start from: B04-SH04 shot code; `LOOK_DEFS['LF-TORSO']`.
- **Entry → exit:** dots high → dots low at the hips, cords stretched to the socket.
- **Acceptance:** on every frame each cord ends in the navel socket and leaves it sideways; end dots 204 px apart at the hips; ghost rings visible; no genital read (D1).

### B05-SH01 — "ปิดบลูทูธแล้วนะเว้ย…"

- **Range:** composition [1507,1592), 85 f.
- **Events (local):** L15 5; "เว้ย" 45; line ends 80.
- **Captions:** K32 "ปิดบลูทูธแล้วนะเว้ย…" [1512,1588).
- **VO:** JAY L15 "ปิดบลูทูธแล้วนะเว้ย" (muffled into the pillow; Editor filters).
- **Direction:** low, close on Jay curled, back to the lens, face in the pillow, mittens hidden, the phone face-down by his feet, the seat-edge noodle hanging. **45–51** his shoulders shake once (hump bobs 0.015 m twice) with the whine; no hand comes up. Breathing otherwise.
- **Staging:** JAY-CURL.
- **Action line:** `JAY whines into the pillow: weight on his right hip and shoulder on the seat, knees to his chest, both hands between his knees (hidden), shoulders shake once, face in the pillow`.
- **Hand line:** none visible.
- **Camera:** `cam: orbit pivot (+0.25, 0.60, −0.35), yaw 20→26, r 1.80→1.65, eye 0.75, pitch −4, f 1150`. Meas.: curl head (859, 650) → (907, 646), phone-down (132, 923) → (111, 964). This yaw (20–26) with the back-view curl has no rendered frame yet: Boss renders local 0 first; if the episode-built curl reads wrong at this angle, fall back to yaw −12 (the LS-JAY-CURL angle) with the same pivot, r and eye.
- **Sound:** `BED-room` muffled (low-passed). `B05-SH01-creak` 45: a small sofa-spring creak, 0.3 s, soft (NEEDS-GEN).
- **Mix intent:** small, muffled.
- **Cut:** hard cut at 1592.
- **Build:** easy — the curl from B04-SH03 with a shoulder shake and breathing. Start from: B04-SH03 shot code.
- **Entry → exit:** still → one shake → still.
- **Acceptance:** reads "a man curled into a ball blaming his phone"; no hand visible; head above y 1060.

### B05-SH02 — "บลูทูธน่ะปิดได้… แต่สมองปิดไม่ได้" + hold 2.0 s

- **Range:** composition [1592,1735), 143 f.
- **Events (local):** L16 6; "สมอง" 50; **"ปิดไม่ได้" 60**; line ends 82; hold 82–143. Noodle slides 84–90, falls 90–96, **lands on the rim 96**; rock 96–136; **tink 134**; still 136–143.
- **Captions:** K33 "บลูทูธน่ะปิดได้…" [1598,1637); K34 "แต่สมองปิดไม่ได้" [1637,1675). No caption in the hold.
- **VO:** NARR L16 "บลูทูธน่ะปิดได้, แต่สมองปิดไม่ได้".
- **Direction:** crane up and back to a high wide (0–76): the warm room, the lamp, Jay a small ball on the sofa, the empty bowl on the rug in front. Then the hold: the seat-edge noodle slides off and drops onto the bowl's rim; the bowl rocks (damped sine of local frame: 6° amplitude, 10 f period, 0 by 136) and settles. Nothing else moves but Jay's breathing.
- **Staging:** JAY-CURL; BOWL-FLOOR (−0.14, 0.00, +0.20); noodle (−0.14, 0.42, +0.02) → rim (−0.14, 0.08, +0.20).
- **Action line:** `JAY lies curled: weight on his right hip and shoulder, back to the lens, hands between his knees, breathing (0.01 m rise every 60 f), face in the pillow`.
- **Hand line:** hidden.
- **Camera:** `cam: orbit pivot (+0.10, 0.45, −0.20), yaw 20→10, r 2.00→3.40, eye 0.90→2.30, pitch −10→−30, f 1050` over 0–76; 76–143 r 3.40→3.45. Meas. local 0: curl head (818, 631), BOWL-FLOOR (484, 1125); local 76+: curl head (692, 632), BOWL-FLOOR (493, 895) (above the band in the hold), lamp (851, 514).
- **Look:** the "after" of B02-SH01's cosy wide.
- **Sound (ending, UT15):** band small under L16, out at 60. `B05-SH02-pluck` 60: one dry, slightly flat clean-guitar pluck, the punchline (0.6 s, NEEDS-GEN from the score's guitar). Hold, room tone only: `B05-SH02-plip` 96: a tiny wet plip of the noodle on the rim, 0.1 s (NEEDS-GEN). `B05-SH02-rock` 96–136: a ceramic bowl rocking on a rug, damped, each knock softer, 1.4 s (`foley_ceramic-plate-rock_01` if it reads as a bowl on a rug, else NEEDS-GEN). `B05-SH02-tink` 134: a last small ceramic tink as it stops, the closing sound.
- **Sound note (W6, 29 Nov 2026; user R3 "ตอนปิดจบขอเสียง sound ending นิดนึง"):** the tink is no longer the closing sound: `B05-SH02-button` (guitar home button, cue sheet) follows it from f1714 and the shot holds 30 f more ([1592,1765), local 173; Ton, Editor).
- **Mix intent:** release, end.
- **Cut:** end of video (no loop).
- **Build:** easy — the cosy-wide camera family and the curl; the rock is a damped sine. Start from: B02-SH01 and B04-SH03 shot code.
- **Entry → exit:** close on the curl → high wide, bowl settled, noodle on the rim.
- **Acceptance:** at 270 px the room reads, Jay reads as a curled ball, the bowl is the same bowl; the bowl is still on frames 136–142; bowl above y 1080 in the hold.

## Boss groups (AI01: 3–5 shots each, by `Build:` class)

| Group | Class | Shots | Writes (episode files) | Depends on |
| --- | --- | --- | --- | --- |
| G1 sofa base and spill | hard | B01-SH01, B01-SH02, B02-SH01, B02-SH03 (4) | the per-frame `sofaShot` and card-on-mitten anchor, steam drift, bowl flight, spill with phone; uses `kneesIn` | kit `kneesIn` (shared; gated, fallback in Shared) |
| G2 talk-back and curl | hard | B02-SH04, B03-SH02, B04-SH03 (3) | `SEAT_ARMS.phoneThighWet`, `noodlePick`, `templeTap`; talk + expression tracks; `toast.tsx`; the tip-over to `sofa-curl` | G1's sofa base |
| G3 line-up and cat | hard | B03-SH03, B03-SH04, B04-SH02 (3) | `lineupShot` per-frame tracks and spot ramp, `SEAT_ARMS.raiseSheepish`, V3 head turn; the cat leap in `clip-cat.tsx` | kit `kneesIn` (B03-SH03) |
| G4 sofa reuse | easy | B02-SH02, B04-SH01, B05-SH01, B05-SH02 (4) | shot files only (feed flicks and the hit tween, quick panel, curl shake, crane, noodle and bowl rock) | G1, G2 (curl), G3 (CLIP-CAT for B04-SH01) |
| G5 inserts | easy | B03-SH01, B04-SH04, B04-SH05 (3) | shot files only (area fades, dissolves, dot pop/slide/twang) | none (inserts exist); B03-SH01 uses G1's sofa base for its first 22 f |

Order: G1 and G5 can start at once; G3 alongside G1; G2 after G1; G4 last. Every shot gets its file via `node scripts/new-shot.mjs edu51 <SHOT>`; shared episode code stays in `src/painted/edu51/*.ts(x)`.

**Shared code Boss adds:** one item, `kneesIn` 0..1 on the kit front `sit` legs (`src/painted/kit/legs.ts`, default 0 = unchanged output), gated by the coordinator's pinned-shot list and the user's yes. Everything else is episode code. Boss also notes: `looks.ts` passes `headCock: -0.04` for the wince, but `headCock` is in degrees (`cast.ts`), so it does nothing visible; set a real value (−4) or drop it when the shot code is written.

## Sound cue list (Ton)

Composition frames; shot-local in the blocks. L = library candidate (Ton listens), G = NEEDS-GEN.

| Cue | Frame | Sound | Source |
| --- | --- | --- | --- |
| BED-room | 55 → 1735 (out under B03-SH03–SH04, ducked under inserts, muffled in B05-SH01) | small dry carpeted room, far evening street, one far motorbike, lamp hum | G |
| MUS-band | 142 → 295 (cut dead), 1022 → 1087 (fades under uke), 1598 → 1652 | lazy lo-fi home band, about 82 bpm | G |
| MUS-pad | 654 → 835 | soft warm synth pad (brain insert, toast) | G |
| MUS-marimba | 860 → 1017 | light marimba figure, then one held chord | G |
| MUS-glasspad | 1294 → 1507 | soft glassy pad (torso insert) | G |
| B01-SH01-crowd | 0 → 124, 249 → 313 | tinny stadium crowd through a phone, swell and "OOOH" at 296; small "ooh" at 445 | G |
| B01-SH01-boing | 0 | tiny bright cartoon boing | L `comedy_wobble-boing-tiny_01` |
| B01-SH01-whistle | 9 → 45 | thin rising tin whistle | G |
| B01-SH02-squeak | 67 | tiny dry rubber squeak | L `comedy_hose-pinch-squeak_01` |
| B02-SH01-rewind | 112 → 124 | chirpy tape-rewind warble, phone speaker | G |
| B02-SH02-tick ×2 | 225, 249 | glassy scroll flicks | L `electric_scroll-swipe-glass_01` |
| B02-SH02-kick | 281 | tinny leather kick | G |
| B02-SH02-thwump | 295 | soft round cartoon thwump | G |
| B02-SH02-ding | 295 (reused 1195) | tiny bright starburst ding | G |
| B02-SH03-zip | 313 | quick string zip up | G |
| B02-SH03-clatter | 315 | light ceramic rattle | G |
| B02-SH03-splosh | 326 | wet cartoon noodle splosh on fabric | G |
| B02-SH03-knock | 329 | bowl tap on a padded knee | G |
| B02-SH03-chop | 333 | tiny wooden tick in hair | G |
| B02-SH03-bowl | 339 | ceramic knock on carpet, spin-settle | G |
| B02-SH04-drip | 482 | one drip onto knit | G |
| B02-SH04-flop | 520 | noodle flop into a wet lap | G |
| B02-SH04-whoosh | 544 | short soft air push (snap) | G |
| B02-SH04-squelch | 568 | small wet squelch | G |
| B03-SH01-glow1 / glow2 | 666 / 693 | warm glass-bell swells, second a fifth higher | G |
| B03-SH02-tap | 779 | soft knuckle-on-skull tok | G |
| B03-SH02-pop | 799 | soft UI pop | L `ui_pop-soft-tail_01` |
| B03-SH02-chime | 813 | generic two-note "paired" chime | G (L `electric_call-chime-phone_01` only if not a ring) |
| B03-SH03-thwump4 | 860, 862, 864, 866 | four tiny tinny thwumps | G |
| B03-SH03-ting | 860 | small crystal ting | G |
| B03-SH03-spot | 920 | soft warm theatre-light clunk | G |
| B03-SH04-kazoo | 946 → 961 | sheepish falling kazoo note | G |
| B04-SH01-swipe | 1020 | glassy swipe-down | L `electric_scroll-swipe-glass_01` |
| B04-SH01-blip | 1038 | falling click-off blip | G |
| B04-SH01-uke | 1067 → 1195 (cut dead) | tinny sweet ukulele from the clip | G |
| B04-SH02-wiggle ×2 | 1146, 1160 | tiny tinny wiggle squeaks | G |
| B04-SH02-slide | 1176 → 1195 | rising slide whistle | L `comedy_slide-whistle-rise_01` |
| B04-SH02-meowthud | 1195 | squashed cartoon meow-thud, tinny | G |
| B04-SH03-chop | 1231 | tiny wooden clack on a cushion | G |
| B04-SH03-flump | 1235 | soft cushion flump with a little creak | L `comedy_seat-thump-soft_01` |
| B04-SH03-clack | 1237 | phone face-down on a seat, muffled tap | G |
| B04-SH04-pop | 1342 | tiny soft round pop | L `comedy_pluck-pop-round_01` |
| B04-SH04-pulse | 1369 | low soft glass pulse | G |
| B04-SH05-pluck | 1407 | descending four-note pluck | G |
| B04-SH05-twang | 1456 | stretchy rubber-cable twang | G |
| B05-SH01-creak | 1552 | small sofa-spring creak | G |
| B05-SH02-pluck | 1652 | dry, slightly flat guitar pluck (punchline) | G (score guitar) |
| B05-SH02-plip | 1688 | tiny wet plip on a rim | G |
| B05-SH02-rock | 1688 → 1728 | ceramic bowl rocking on a rug, damped | L `foley_ceramic-plate-rock_01` |
| B05-SH02-tink | 1726 | last small ceramic tink (closing sound, UT15) | G |

50 rows: 5 beds/music, 45 shot-cue rows (9 library candidates, all present in `public/sfx/`; the rest NEEDS-GEN).

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Coordinator / user | `kneesIn` in kit `legs.ts` after the look lock: list pinned shots it would repaint (default 0 is picture-neutral), ask the user; fallback staging is written | open (non-blocking) |
| Boss | G1–G5 plates; anatomy-check, thumb-check and arm-check lines (max arm ratio via `fitArms`) on every posed frame; AN15 on 2x crops (open since W3.1) | open |
| Boss | B05-SH01 back-view curl at yaw 20–26 not rendered; render local 0 first, fall back to yaw −12 | open |
| Boss | Spill pose with the phone in the RIGHT mitten (LS-JAY-SPILL has none) | open |
| Ton | cue list above; cue sheet at W5.2s | open |
| Editor | label ranges; OWNER band-limited; L15 muffled; dissolve B04-SH03 → B04-SH04 [1294,1304); caption splits are estimates | open |
| Film | review-rows.json not updated to BOARD-R3 (coordinator said not to edit it this pass); baked captions in LS-JAY-SIT, LF-BRAIN, LF-LINEUP are pre-R3 wording (look frames locked, not repainted) | open |

Element captures: the locked look stills in `out/edu51/looks/w31r2/` (sheets `sheet-fixes.png`, `sheet-lf.png`, `sheet-jay.png`, `sheet-clips.png`, `sheet-torso-d1.png`; code at `8015f623` + uncommitted). Editor scene sample proposal: B02-SH02 → B02-SH03 (the unnarrated hit and the spill across a cut).

## Change log

- 2026-11-28 `EDU-EP51-BOARD-R1` — first untimed storyboard (Film, W2.1 design pass), 17 shots (8 hard, 9 easy). Pillow PL-1 placed on the sofa's **right** arm (+0.72, 0.62, −0.50) and the curl on Jay's **left** side, so he curls toward screen right, away from the card; brief R1 updated in the same pass.
- 2026-11-28 `EDU-EP51-BOARD-R1` look fix round 1 (Film; fixlist L1–L6, viewer check round 1): B03-SH03 Jay's full jolt, spot pool 0.5 with the others in a soft shade, camera to the T2 framing (pivot x +0.22, yaw −15, r 3.60 → 3.45); B04-SH03, B05-SH01, B05-SH02 Jay curls on his **right** side with his back to the lens (`new: sofa-curl`; pillow in the curl state at (+0.80, 0.64, −0.42), phone face-down at (−0.36, 0.46, −0.10)); CLIP-CAT owner seated with a lap, INSERT-BRAIN skin and INSERT-TORSO baby/womb per the brief's same-day line; the RIGHT phone hand held low at lap height so the pop-out card's corner sits over it (VD51-02).
- 2026-11-28 `EDU-EP51-BOARD-R1` INSERT-TORSO design pass D1 (Film; viewer check: round-2 cords and dots read as genitals, critical): B04-SH04/SH05 drop the dashed spine line; one round socket at the navel with the two cords leaving it sideways; kidneys and start dots moved down to waist level; end dots at the trunk's sides at hip level, not the bottom centre; violet ghost rings. Brief SP51-3/INSERT-TORSO updated in the same pass. Script and timing unchanged; not user-approved.
- 2026-11-28 `EDU-EP51-BOARD-R2` — applies SCRIPT-R3 (dialogue 34.4 %) and VOICE-R2 (57.82 s). L03 retired: B02-SH02 now carries Jay's L02A and the hit as picture and sound only (silent beat about 9.77–10.43 s). New L05A in B02-SH04; L07 (B03-SH02) and L10 (B04-SH01) are Jay's; new wording in B02-SH01, B03-SH01, B03-SH03, B04-SH02, B04-SH03 (L12, owner holds his stomach before it), B04-SH04. Pairing pop-up carries no device name and no picture of the other man. Shot IDs, sets, cast and looks kept; shot ranges from the measure file. Not user-approved; no frame painted or rendered.
- 2026-11-28 `EDU-EP51-BOARD-R3` — W5.1 timed scene sheets (Film, design pass) after R2 passed. Shot ranges kept from R2; integer shot-local event frames, caption ranges and cue frames from VOICE-R2. Decisions: B02-SH04 snap push onto Jay for L05A (104–112) with the card sliding off; B02-SH01 rewind 12 f in the pre-voice gap + 26 f pull-back landing by "ปลอดภัย"; B02-SH02 silent hit with a seen kick and flight, contact at local 110 held 18 f, punch-in, shake, band dead stop; expressions L05A `disgusted`+talk, L07 `shock`+angry brow mix+talk; kit `kneesIn` for B01-SH02/B03-SH03 (gated, fallback staging); slurp is a noodle strand, hands stay low. Superseded R2 values: B02-SH03 pitch −6 (bowl landed in the caption band) → −12; B03-SH01 room r floor 1.25 → 1.55 (mittens); B03-SH02 toast x 640–1010 → 690–1040; BOWL-FLOOR brief (+0.10, 0, +0.14) → code (−0.14, 0, +0.20); seat-edge noodle moved over the bowl; B03-SH04 V1–V2 are out of frame (meas.); Build classes 8/9 → 10/7. New tool `measure-sheet.ts`. Not user-approved; nothing rendered.
- 2026-11-29 Round 5 U1/U2 (Film): Jay's trousers dark espresso `#3b302c` and solid one-silhouette legs in every Jay shot (B01-SH01..B05-SH02); staging, camera, clock and cue frames unchanged (fixlist Round 5).
- 2026-11-29 Round 6 W1-W4 (Film; user chose waist-up "ครึ่งตัว"): every close/medium sofa shot framed waist-up (front view, waist pinned to the bottom edge every frame; lens 1.55-2.2x from the same camera lines; bowl and phone at belly height); B01-SH02 flinch carried by shoulders, head, wince, inward hand jolt, roll and picture jolt; lap/knee spill beats moved to the shirt front with the same frames; B02-SH01 0-12 waist-up then eases to the unchanged wide, B04-SH03 0-23 waist-up then the unchanged curl camera from the existing swap at 24. Shot ranges, timing, cue frames, set, light unchanged; wides, curl and line-up untouched (fixlist Round 6).
- 2026-11-29 Round 7 (Film): a lap blanket for the B02-SH01 wide and B02-SH03 was built and rejected by the user (keep the original legs at the far angle); code reverted to Round 6, no shot text changed for it. B01-SH02 text brought in line with Round 6 W2 (flinch = shoulders/head/hands, no knee clamp).
- 2026-11-29 Round 9 Y1-Y5 (Film; user: the interact-3d seated legs in every sofa shot, original framings): B01-SH01, B01-SH02, B02-SH01, B02-SH02, B02-SH03, B02-SH04, B03-SH01, B03-SH02, B04-SH01 back to the board framings (eye/pitch raised as Round 8 in B01-SH01/02, B02-SH02, B02-SH04, B04-SH01) with the kit 3D legs; lap and knee beats restored on the 3D lap (B01-SH02 clamp, B02-SH03 bowl on the RIGHT knee, B02-SH04 noodle in the lap at 80 and the knee-noodle pick 118-128 / lift 128-146 / flick 157, B03/B04-SH01 lap spill); the R6 shirt-front wording for these shots is superseded. B03-SH03/04, B04-SH02, B04-SH03 and B05 unchanged (user). Timing, cue frames and captions unchanged.
- 2026-11-29 Round 10 Z1 (user): B04-SH03 R10 amendment: the card owner (CLIP-CAT `after`) speaks L12 visibly: mouth opens large on shot-local 4-18 ("โอ๊ย"), 27-33 and 36-41 ("ทำไม"), 52-55, 59 and 61-77 ("จุกท้อง"), the strangled line otherwise; head lifts slightly with each syllable. Jay's face is not driven. No timing, framing or caption change.
- 2026-11-29 Round 10 Z2: B04-SH03 R10 amendment: K47 sits above both faces on local 5-23 (bottom about y 954) and at the standard row from 24; the card stays on the mitten to 23 and moves on the 24 swap (no 16-24 glide). Caption text and window unchanged.
