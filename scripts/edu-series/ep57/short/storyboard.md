# E57-C01-S01 — EP57 Short, first storyboard pass

Deliverable: `EDU-EP57-SHORT` · Revision: **`EDU-EP57-BOARD-R2`** · Status: **ready-for-dev** (timed to the voice lock, W5.1; scope, direction, timing, entry/exit and acceptance complete; no user approval of timing, no audio-by-ear check, no runtime or visual validation) · Timing: **audio-measured** on `EDU-EP57-VOICE-R1` (x1.00; Whisper anchors ±0.2 s, energy gaps; by-ear check not done)
Inputs: script [`EDU-EP57-SCRIPT-R1`](script.md) (L01–L17, B01–B05, CL01–CL03, K01–K32; approved at R2) + fact-check [`EDU-EP57-FACTCHECK-R1`](fact-check.md) (ready-for-storyboard; picture limits Q5, Q6, O03, O05) · voice lock [`EDU-EP57-VOICE-R1`](voice-measure.json) (audio `projects/edu/EDU/voice/ep57/`, 66.01 s) · Film brief [`EDU-EP57-BRIEF-R1`](film-brief.md) (VD57-01–13, SET-RING Oʳ, INSERT-MOUTH Oᵐ, INSERT-SIP Oˢ, sound direction) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/ep57-chilli-milk-72a8db` at `9dded2fc` + uncommitted EP57 files · 30 fps · **1980 frames (66.00 s; audio 66.01 s, the track ends on the last word, no hold)** · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global)
Evidence: runtime unverified · look frames v7 passed (3 Dec 2026, `build-notes/01-boss-look-frames.md`), no plate or blockout · voice lock measured, by-ear check not done · user approval: script R2, storyboard R1 (22/22 ok), voice lock; none for this timing · review rows `EDU-EP57-ROWS-R2` (timed) written, **review page: pending** (not published)

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP57-BRIEF-R1` |
| Shot blocks | [shots/](shots/), one file per shot (22) |
| Look frames | LF57-RING (B01-SH03), LF57-MOUTH (B02-SH03), LF57-SIP (B04-SH02): v7 passed (`projects/edu/EDU/looks/ep57/v7/`) |
| Projection | Scratch port of the kit yaw camera (`ycam.ts` picture equations), points projected directly at the brief's estimated anchors; numbers in each block are `estimated` and measured frames win. Numbers re-run at W5.1 with the same kit `camPoint` equations on Boss's measured heights (B01-SH01 bucket 0.73 m, B05-SH01 bucket, B01-SH05, B05-SH02); `scripts/shot-projection.py` (pinhole, Blender/Three convention) was not run because the kit yaw camera is not a look-at pinhole and its equations are the ones the renderer uses; the lead and band numbers in each block are calculated or measured by Boss, never rendered by Film |

## Shot map

Half-open frame ranges at 30 fps on the locked track `EDU-EP57-VOICE-R1` (x1.00, 66.01 s), composition-global = scene-local (offset 0); seconds = frame ÷ 30. Each cut sits 3–4 f (≈ 0.13 s) before the next line's onset, inside the measured gap where the line is split (B02-SH02/03 at the pause after "เพราะความเผ็ดของพริก", B04-SH02/03 inside the pause before "นมจืด", B05-SH03/04 inside the gap before "ส่วนไมค์"). `| Shot | Beat | Frames · s |` replaces the R1 estimates. Beat boundaries by frame: B01 [0, 540), B02 [540, 835), B03 [835, 1284), B04 [1284, 1696), B05 [1696, 1980).

| Shot | Beat | Frames [start, end) · s (measured) | Lines / cards | Location / lens | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- |
| [B01-SH01](shots/B01-SH01.md) | B01 | [0, 44) · 0.00–1.47 s (44 f) | L01 a / K01 | RING / CAM-BUCKET-MACRO | hook frame 0, F004 tease (O01) | easy |
| [B01-SH02](shots/B01-SH02.md) | B01 | [44, 94) · 1.47–3.13 s (50 f) | L01 b / K02 | RING / CAM-BOX-MACRO | F004 tease | easy |
| [B01-SH03](shots/B01-SH03.md) | B01 | [94, 230) · 3.13–7.67 s (136 f) | L02 / K03–K04 | RING / CAM-WIDE | gold planted | hard |
| [B01-SH04](shots/B01-SH04.md) | B01 | [230, 322) · 7.67–10.73 s (92 f) | L03 a / K05 | RING / CAM-RED-LOW | — | hard |
| [B01-SH05](shots/B01-SH05.md) | B01 | [322, 426) · 10.73–14.20 s (104 f) | L03 b / K06–K07 | RING / CAM-RIM-LINE | CL03 plant | easy |
| [B01-SH06](shots/B01-SH06.md) | B01 | [426, 540) · 14.20–18.00 s (114 f) | L04 / K08–K09 | RING / CAM-MIKE-3Q | CL01, CL02 plant | hard |
| [B02-SH01](shots/B02-SH01.md) | B02 | [540, 672) · 18.00–22.40 s (132 f) | L05 / K10–K11 | RING / CAM-MIKE-MC | F003 (his experience) | hard |
| [B02-SH02](shots/B02-SH02.md) | B02 | [672, 706) · 22.40–23.53 s (34 f) | L06 a / K12 | RING / CAM-MOUTH-PUSH | F001 | easy |
| [B02-SH03](shots/B02-SH03.md) | B02 | [706, 835) · 23.53–27.83 s (129 f) | L06 b / K13–K14 | MOUTH / CAM-TONGUE | F001 | easy |
| [B03-SH01](shots/B03-SH01.md) | B03 | [835, 941) · 27.83–31.37 s (106 f) | L07 / K15–K16 | RING / CAM-BUCKET-FG | CL02 (level) | hard |
| [B03-SH02](shots/B03-SH02.md) | B03 | [941, 1013) · 31.37–33.77 s (72 f) | L08 / K17 | RING / CAM-MIKE-MC | — | hard |
| [B03-SH03](shots/B03-SH03.md) | B03 | [1013, 1157) · 33.77–38.57 s (144 f) | L09 / K18–K19 | RING / CAM-YAI-MC | — | hard |
| [B03-SH04](shots/B03-SH04.md) | B03 | [1157, 1284) · 38.57–42.80 s (127 f) | L10 / K20–K21 | RING / CAM-TWO | irony | hard |
| [B04-SH01](shots/B04-SH01.md) | B04 | [1284, 1415) · 42.80–47.17 s (131 f) | (0.5 s silence) L11 / K22–K23 | RING / CAM-YAI-MC | — | easy |
| [B04-SH02](shots/B04-SH02.md) | B04 | [1415, 1479) · 47.17–49.30 s (64 f) | L12 a / K24 | SIP / CAM-GLASSES | F004 | easy |
| [B04-SH03](shots/B04-SH03.md) | B04 | [1479, 1554) · 49.30–51.80 s (75 f) | L12 b / K25 | RING / CAM-BOX-TROPHY | F004, F005 | easy |
| [B04-SH04](shots/B04-SH04.md) | B04 | [1554, 1631) · 51.80–54.37 s (77 f) | L13 / K26 | RING / CAM-TWO | — | hard |
| [B04-SH05](shots/B04-SH05.md) | B04 | [1631, 1696) · 54.37–56.53 s (65 f) | L14 / K27 | RING / CAM-YAI-MC | CL01 | hard |
| [B05-SH01](shots/B05-SH01.md) | B05 | [1696, 1780) · 56.53–59.33 s (84 f) | L15 / K28–K29 | RING / CAM-TOP | CL02 paid | easy |
| [B05-SH02](shots/B05-SH02.md) | B05 | [1780, 1872) · 59.33–62.40 s (92 f) | L16 / K30 | RING / CAM-WIN | CL03 paid | hard |
| [B05-SH03](shots/B05-SH03.md) | B05 | [1872, 1910) · 62.40–63.67 s (38 f) | L17 a / K31 | RING / CAM-YAI-MC | — | hard |
| [B05-SH04](shots/B05-SH04.md) | B05 | [1910, 1980) · 63.67–66.00 s (70 f) | L17 b / K32 | RING / CAM-MIKE-MC | CL01 paid; last frame on "กล่อง" | hard |

## Cast and continuity

- **MIKE** `man-ginger + new: tourist-tee` (brief [Cast](film-brief.md#cast)): 1.95 m, wide shoulders (`shoulder` 0.60–0.72), sunburn; **STANDS** beside the 1.95 m cooler at the start of B01-SH03 and through B01-SH04, sits down off-frame in B01-SH05 (look lock, 3 Dec 2026); seated card head top 1.60 m, chin 1.15 m. Hands: **LEFT = dipper, RIGHT = spoon** throughout. Face state per beat: B01 `laugh`/`smug`, flush 0; B02 flush 0 → 0.6 → 0.2 (relief) → 0.7, sweat from B02-SH01; B03 flush 0.8–1.0, tears and `tongue-out` `lek` in B03-SH02, ear steam in B03-SH02 and drifting in B03-SH03; B04 flush 0.9, `shock` then pleading; B05 `crying`, flush 0.6.
- **YAI** `woman-elder + yai-blouse`. Hands: **RIGHT = sticky rice and eating, LEFT = milk box**. `DEADPAN`/`neutral` throughout, small sweat beads from B03-SH03; `smug` (small) only in B04-SH05.
- **MC** `man-shaved + new: ring-announcer`, mic in his LEFT hand. B01-SH03 at `MC_AT`; B05-SH02 at (1.20, 0, −1.05) behind and right of Yai; B05-SH03 at (0.75, 0, −1.25) behind Yai.
- **Bucket water level** (fraction of the bucket's 0.73 m height, rescaled at the look lock, 3 Dec 2026; B01 0.90 = 0.66 m; the drops are comic exaggeration): B01 0.90 with ice · B02-SH01 end 0.85 · B03-SH01 0.85 → 0.55 in three steps · B03-SH04 0.50 · B04-SH04 0.35 · B05-SH01 0 with one ice cube · B05-SH02 0.
- **Plates:** ten chillies each at B01; Mike's chillies 10 → 8 (B02) → 6 (B03) → 3 (B05-SH01); Yai's plate shrinks steadily and is empty at B05-SH02.
- **Props and hands (entry → exit):**

| Shot | MIKE RIGHT | MIKE LEFT | YAI RIGHT | YAI LEFT | Possible |
| --- | --- | --- | --- | --- | --- |
| B01-SH03 | free (seated, hands on table) | free | on rice basket | by the box | yes |
| B01-SH04 | free, flex (P22) | free, flex | out of frame | out of frame | yes (dipper hooked on the bucket rim, spoon on the plate) |
| B01-SH05 | (out of frame, sitting) | — | on rice basket lid → same | by the box → same | yes |
| B01-SH06 | free → on his belly | dipper (picked from the rim at the cut) → raised, pointing | — | — | yes |
| B02-SH01 | spoon → bite → spoon down on the plate | dipper low → gulp → dipper low | — | — | yes (shoulder → bucket 0.55 m with a lean) |
| B02-SH02 | out of frame | out of frame | — | — | yes |
| B03-SH01 | free on the table | dipper: three dunks and gulps | — | — | yes |
| B03-SH02 | fans his mouth (fanTongue) | dipper held low at the table edge | — | — | yes |
| B03-SH03 | (background, soft) | (background) | rice ball → mouth → basket | box → straw sip → table | yes |
| B03-SH04 | flat on the table (brace) | dipper offered toward Yai, held at (0.10, 1.10, −0.62) | eating | by the box | yes (0.58 m with a 20° lean) |
| B04-SH01 | (out of frame) | dipper still offered, dripping (only the dipper and forearm in frame) | rice ball → mouth | by the box | yes |
| B04-SH04 | braces on the table | tosses the dipper onto the table (lands at (−0.40, 0.72, −0.20)) → reaches open toward the box, falls short at x 0.30 | (eating) | lifts the box | yes (reach 0.60 + lean 25° ≈ x 0.30; the box at 0.80 is out of reach, which is the gag) |
| B04-SH05 | — | open hand grasping air at frame left | on the table | box pulled to her chest → straw to her lips | yes |
| B05-SH02 | on his lap (slumped) | on the table edge | on the table | wrist held up by the MC's RIGHT hand | yes |
| B05-SH03 | — | — | pats the chain on her chest | fresh box raised from the tote (below the table line at entry) → underarm lob toward screen left at exit | yes |
| B05-SH04 | catches the box (two hands) → box to his lips | catches → holds | — | — | yes |

- **Continuity across cuts:** all seated figures face +z; Mike screen left of Yai in every frontal shot (the line runs along the table, the camera stays on the audience side, z > 0). B02-SH03 and B04-SH02 are inserts (no screen direction). The red flood value changes only at beat boundaries (VD57-03).

## Shared: clocks, staging, captions, sound

- **Clocks:** one scene, composition offset 0. Blocks give the half-open global frame range, the anchor word with its measured onset, and every event as a shot-local integer frame (local f = global f − the shot's start f). Sound cue times in the blocks are shot-local frames from the measure file (cue lengths stay in seconds).
- **Staging frame:** the brief's set plans (Oʳ, Oᵐ, Oˢ), metres, kit yaw convention. Camera lines are `cam: pos (x, y, z) → (…), yaw, pitch, f, hy` with linear easing over the shot unless the block says otherwise. Transform owner: Boss's shot modules (camera, actors, set animation, water level, overlays); Editor owns cuts, captions, the label and audio.
- **Lead rule:** the lead ≥ 480 px. For seated figures behind the table the span is head top → hip (the hip hidden behind the cloth); for the MC, head → feet.
- **Captions:** K-card ranges follow the lines; Editor segments under EC rules (71.4 px; band about y 1090–1344). Faces, the rim line, the box in its hero shots and the beads stay above y 1060 in every block's projection; plates, the table and hands may cross the band.
- **Sound for Ton (IDs; times and descriptions live in the blocks):** music `PHIN-RACE` (B01-SH03 "เริ่ม!" → B02-SH03, half level under L06), `PHIN-HOT` (B03-SH01 → B03-SH02; returns B03-SH04), `MUSICBOX-YAI` (B03-SH03), dead stop end of B03-SH04, `PAD-FACT` (B04-SH02 → B04-SH03), `PHIN-RACE` again (B05-SH01 → B05-SH02), drop under B05-SH03, stop on the cut · beds `BED-FAIR-DUSK`, `BED-MOUTH`, `BED-SIP` · SFX (all `NEEDS-GEN` unless a candidate is named): `ICE-settle` (cand. `water/water_ice-settle-tick_01`), `DRIP-bucket`, `PA-crackle`, `DRUM-start` (in the music), `CROWD-cheer` (cand. `crowd/crowd_fair-cheer-warm_01`), `BELL-ding`, `BELL-win`, `GLUG-big`, `AHH-cool` (cand. `comedy/comedy_mint-shimmer-fading_01`), `SIZZLE-1/2/3`, `WHOOSH-in`, `BEAD-sizzle`, `WAVE-rush` (cand. `water/water_mouth-swish-cartoon_01`), `DIPPER-dunk`, `GLUG-quick`, `KETTLE-whistle` (cand. `comedy/comedy_kettle-breath-whistle_01`), `STEAM-puff`, `FAN-flap`, `RICE-squish`, `SIP-polite` (cand. `foley/foley_slush-straw-chain-soft_01`), `SLOSH-offer`, `CHEW-slow`, `DRIP-dipper`, `WHOOSH-lunge` (cand. `whoosh/whoosh_whip-pan-swish_01`), `DIPPER-clatter`, `SLURP-long`, `ICE-rattle`, `CHAIN-jingle`, `BOX-catch`, `SLURP-sting`.
- **Figures (anatomy check):** every posed figure carries its action line (anatomy-check section 1) and every visible hand its hand line (hand-drawing section 7) in its block. No frame is rendered in this pass, so there is **no blind read and no `anatomy check:` record line yet**; the look frames (W3.1) and Boss's plates carry them. Every hand in this film is a figure-scale mitten (cameras ≥ 1.55 m from any visible hand, VD57-10); no shot names fingers. AN16 applies to the straw sips (B03-SH03, B04-SH05, B05-SH04), AN17 to sweat, tears, flush and steam, AN18 does not apply (legs never shown: table cloth to the deck).

## Shot blocks

- [B01-SH01](shots/B01-SH01.md) — frame 0: the huge sweating bucket, the tiny box beyond it
- [B01-SH02](shots/B01-SH02.md) — "แพ้นมกล่องเดียว": the box fills the frame like the bucket did
- [B01-SH03](shots/B01-SH03.md) — the ring at dusk; the MC calls the start
- [B01-SH04](shots/B01-SH04.md) — "ฝั่งซ้าย ไมค์ ตัวเท่าตู้เย็น": Mike flexes beside the cooler
- [B01-SH05](shots/B01-SH05.md) — "ฝั่งขวา ยายทอง ตัวเท่าถังน้ำของไมค์": pull-back to the rim line
- [B01-SH06](shots/B01-SH06.md) — MIKE "นมเด็กเหรอยาย?": the boast with the dipper
- [B02-SH01](shots/B02-SH01.md) — MIKE "อึก อึก… หายแล้ว! …เอ๊ะ ไม่หาย!"
- [B02-SH02](shots/B02-SH02.md) — "เพราะความเผ็ดของพริก": push into the mouth
- [B02-SH03](shots/B02-SH03.md) — inside: beads stay put while the water rushes past
- [B03-SH01](shots/B03-SH01.md) — "ซดเพิ่มอีกสามขัน": three dunks, the level drops
- [B03-SH02](shots/B03-SH02.md) — MIKE "ร้อนไปถึงหูแล้วครับ!": ear steam
- [B03-SH03](shots/B03-SH03.md) — Yai's soap: rice, chew, sip, watching Mike
- [B03-SH04](shots/B03-SH04.md) — MIKE "ยาย! เอาน้ำผมมั้ย?": the offer
- [B04-SH01](shots/B04-SH01.md) — silence, then YAI "ไฟน้ำมัน…"
- [B04-SH02](shots/B04-SH02.md) — "อึกต่ออึก": two equal glasses
- [B04-SH03](shots/B04-SH03.md) — "นมจืดดับเผ็ดได้ดีกว่าน้ำเปล่า": the box like a trophy
- [B04-SH04](shots/B04-SH04.md) — MIKE "ยาย! แบ่งผมอึกนึงครับ!": the lunge
- [B04-SH05](shots/B04-SH05.md) — YAI "นมเด็กนะลูก": pulled away, slurp
- [B05-SH01](shots/B05-SH01.md) — three chillies, one ice cube
- [B05-SH02](shots/B05-SH02.md) — MC "ยายทองหมดจาน! ชนะ!": the referee raise
- [B05-SH03](shots/B05-SH03.md) — "ทองเป็นของยายทอง…": the gold chain, the lob
- [B05-SH04](shots/B05-SH04.md) — "ส่วนไมค์ ได้นมเด็กไปหนึ่งกล่อง": catch, sip, cut

## Boss batches

| Batch | Shots | Work | Model |
| --- | --- | --- | --- |
| A — set and props | B01-SH01, B01-SH02, B05-SH01, B04-SH03 | SET-RING, bucket (level, ice, condensation), dipper, plates, box, cooler, prize, bulbs, red flood | easy |
| B — inserts | B02-SH03, B04-SH02 | INSERT-MOUTH (beads, wave), INSERT-SIP | easy |
| C — kit figures, little motion | B01-SH05, B02-SH02, B04-SH01 | seated Yai chewing, Mike's face push with `tongue-out` | easy |
| D — Mike's actions | B01-SH04, B01-SH06, B02-SH01, B03-SH01, B03-SH02, B03-SH04, B04-SH04 | new build, dipper-gulp, spoon-bite, flex, lunge, overlays | hard |
| E — Yai and the MC | B01-SH03, B03-SH03, B04-SH05, B05-SH02, B05-SH03, B05-SH04 | start-chop, rice-roll, straw-sip, pull-away, referee-raise, chain-drape, lob-catch | hard |

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Film / Boss | LF57-RING at B01-SH03 (W3.1), including Mike's build and the MC's outfit (look check for new looks) | passed 3 Dec 2026 (v7) |
| Boss | Bucket height from Yai's measured seated head top (VD57-04); acceptance: rim and head top within 10 px on the B01-SH05 end frame and the B05-SH02 frame | B01-SH05 passed (2 px, bucket 0.73 m); B05-SH02 re-calculated (0 px with the lens at 1.45 m; 6 px at 1.35), to be measured on the plate |
| Film / Boss | B01-SH05 start frame: with the lens at 1.45 m Yai's chin is at y 1188 (mouth about 1100) inside the caption band; proposed `hy` 700 → 600 (chin 1088); and B01-SH01: about 45–70 px of Yai's blouse may show right of the 0.73 m bucket at frame 0 | needs film decision / check on the plate |
| Boss | Kit intake candidates: `tourist-tee`, `ring-announcer`, `crowd-silhouettes`, motions and overlays in the brief's [Cast](film-brief.md#cast) | open |
| Ton | Sound cues above; boxing bell, glugs, sizzle, slurps `NEEDS-GEN` | open |
| Editor | Mike's sniffles and sobs from his voice session (W4); MC voice through a PA filter | open |
| Film | Timed scene sheets from the measure file (W5.1) | done, `EDU-EP57-BOARD-R2` (projection by the kit equations, see Index) |
| Editor | By-ear check of the cuts inside gaps (B05-SH03/04 at 63.66 s: Whisper puts "ส่วนไมค์" at 63.26 s, the energy gap is 63.56–63.78 s), L05 gulps and L13 "ยาย" flagged by Whisper | open |

Element captures: unavailable (no preview of the new cast or set exists); EP44's frames are not a reference for this look.

<a id="questions-for-the-user"></a>
## Questions for the user

1. **Mike's size:** the kit body has no belly, so "ตัวเท่าตู้เย็น" would come from height (1.95 m) and wide shoulders only. Is that enough, or should Boss add a heavier body (more work, new rig field)? Film recommends trying height and shoulders first and judging at the look frame.
   - **Outcome (look lock v7, 3 Dec 2026):** seated he reads slim at shoulder 0.52 and 0.72; Mike stands at the start of B01-SH03 beside the cooler, no new rig field.
2. **Ring stage:** a temple-fair boxing ring (red corner Mike, blue corner Yai, bell on the intro and the win) to keep it apart from EP44's tent. OK, or a plain stage?
3. **Ending:** Yai gently tosses Mike a fresh box (a slide is blocked by the bucket) and Mike sips it through the straw on "กล่อง", cut on the word. OK?
4. **Yai's face:** she is the same kit grandmother as EP44 with a new outfit (pink blouse, plum skirt), light and set. Keep her, or design a new elder face to put more distance from EP44?
5. **L12 picture:** two equal small glasses (milk, water) first, then the plain milk box lit like a trophy, no text. OK?

## Change log

- 2026-12-03 `EDU-EP57-BOARD-R2` (Film, W5.1 timed scene sheets, film-apply): status ready-for-dev; every shot has a half-open frame range on `EDU-EP57-VOICE-R1` (1980 f = 66.00 s; was about 1596 f estimated) and shot-local integer frames for actions, camera holds and sound cues; cuts 3–4 f before the next line or inside the gap. Staging changes forced by the voice: B02-SH01 (the first "อึก" is the swallow of the spoonful, the dipper gulp starts on the second), B04-SH05 (the slurp starts at local 60 and runs over the cut under L15), B05-SH03 (38 f: chain, pat, raise and lob overlap, release 2 f before the cut). B01-SH05 and B05-SH02 camera lens y 1.45 (B05-SH02 was 1.35); B01-SH01 projection re-calculated for the 0.73 m bucket; B05-SH01 bucket rows re-calculated. No Thai VO change; shot IDs, hand sides, Build lines and sound IDs unchanged. Review rows `EDU-EP57-ROWS-R2` (timed). Open items in the Dependencies table.
- 2026-12-03 `EDU-EP57-BOARD-R1` (Film, look-lock apply, W3.1): look frames v7 (`projects/edu/EDU/looks/ep57/v7/`) passed. Mike stands at the start of B01-SH03 beside the cooler (Q1 outcome, no new rig field); bucket 0.73 m (rim 1.45 m), water fractions rescale to 0.73 m, B01-SH05 camera pos y 1.45; measured seated cards: Mike head top 1.60 m / chin 1.15 m, Yai 1.45 m / 1.00 m on the 0.50 cushion. No Thai VO change; IDs unchanged.
- 2026-12-03 `EDU-EP57-BOARD-R1` (Film, W2.1 first storyboard pass): 22 shots on `EDU-EP57-SCRIPT-R1` and `EDU-EP57-BRIEF-R1`; timing estimated from the script projection.
