# 02 Film W3.1 look frames (4 Dec 2026)

Target: branch `claude/praiwha-concept-nature-c250e0` @ `da520bf0` + uncommitted EP02 tree; brief NAT-EP02-BRIEF-R1 → R1.1 (look-frame record), rows NAT-EP02-ROWS-R1 → R1.1 (`looks` + beat `look`; `shots` unchanged, sha1 of the shots array checked equal before/after). Inputs: Phase 1 kit (user "ใช้ได้ ทำ look frame", 3 Dec 2026), L01 = W1 Leda `out/nat-ep02/lines/L01.wav` (2.74 s, 82 f).

- **Built:** composition `NAT-EP02-LOOKS` (`src/videos/nat-ep02/index.ts`, `looks.tsx`, overlay `nat02-looks` in `src/videos/overlays.ts`), scenes LF-BURROW 96 f (g0–95, animated on L01), LF-BURROW-CLEAN 10 f (g96, = l64 without caption), LF-GUT 30 f (g106), LF-ROCK 30 f (g136). Envelope `src/videos/nat-ep02/mouth-L01.json` (`scripts/mouth-envelope.mjs`; 82 f, peak −9.9 dB, mean open 0.66; pause l42–53). No kit file changed: per-eye looks and the mouth go in `PhotoAnimal`'s `front` slot (two `GooglyEyes` instances + `TalkingMouth`).
- **Stills:** `render.mjs NAT-EP02-LOOKS --stills --frames=0,12,23,36,48,57,64,80,92,100,108,120,138,150` (needs Node ≥ 22: Node 20.19 fails on `node:fs globSync`; ran with `~/.nvm/versions/node/v22.18.0`). Look PNGs `out/nat-ep02-looks/LF-BURROW.png` (g57), `LF-BURROW-closed.png` (g48), `LF-GUT.png` (g120), `LF-ROCK.png` (g150); stored as `projects/nature/NAT-EP02-SHORT/looks/w31_*.png` with the sheets.
- **Sheets viewed:** `out/nat-ep02-looks/sheet-v1-all.png` (first try), `sheet-v2-all.png` (all 14 frames after fixes), `sheet-w31-looks.png` (the six look/spike frames), 2x crops `spike-mouth-crops.png`, `spike-eyes-crops.png`, `spike-face-crops.png`.

## Decisions changed from the brief (Film, this pass)

- **D1 LF-BURROW casts `wombat front` at s 1.0, not `face`.** Sheet v1: the `face` PNG is a head crop whose cut chin edge sits mid-frame at ECU size (bottom at y ≈1305 with the cube under it), so it read as a floating head. The front view at s 1.0 gives head ≈ 93% W (ears x ≈ 20–1060 on the tile) with the chest running off the frame bottom; the cube floats in front of the chest. Same for the LF-GUT peek (front, s 0.36). Rule for W5.1: `face` only where its bottom edge is off-frame or covered.
- **D2 Googly scale 2.8 (brief 1.8).** 1.8 read small against the head on sheet v1 (stage radius ≈ 46 px); 2.8 on the front view = stage radius 81 px at camera 1.0 (EP01 used 3–4). Peek: 3.2.
- **D3 Cubes resting on a plate feature ride the plate factor 0.4, not 1.0.** The brief's projection note (3) puts cubes on the ground/rock at factor 1.0, which slides them off the rock under any pan, since the plate is at 0.4. LF-ROCK uses `WorldLayer factor={0.4}`. Brief note to correct at W5.1.
- **D4 LF-ROCK cube size** 80 px PNG width (≈ 90 px at camera 1.12, cube body ≈ 80 px): ≈ 2.5–3× real against an estimated 0.8 m boulder; true scale (≈ 20–25 px) does not read. Open for the user at the look lock.
- **D5 LF-GUT card top at y 650** (border 640), not centred at 1150 with a 1100 px height (which would cross the caption band's bottom edge 620).

## Measured

- Caption band `caption-zone.py --band 300:620` on the caption-free frames: LF-BURROW (g100) mean 0.512 / p95 0.673; LF-GUT (g108) 0.416 / 0.500; LF-ROCK (g138) 0.552 / 0.717; central columns 240–840: 0.508/0.655, 0.404/0.492, 0.559/0.724. All `pass: false` against the dark-scene defaults (0.25/0.40), as on EP01's day plates; the band rule is what binds: no eye, sticker or digit in y 300–620. LF-BURROW: only forehead fur and ears are under the caption (the head is 93% W; no face feature in the band).
- Eyes: LF-BURROW googly top edge y ≈ 715 at the worst frame (l57+, camera 1.03 × punch 1.12 about (540, 900): centre ≈ 808, radius ≈ 93) ≥ 690. LF-GUT peek eyes y 1470 ≥ 1250. LF-ROCK no eyes.
- Bottom zone y > 1620: LF-BURROW chest fur only (cube bottom ≈ 1560 + bob); LF-GUT peek mouth y ≈ 1612, body below (non-talking shot); LF-ROCK log front only.

## TalkingMouth spike (VD03) — PASS, no fallback

Driven by the real L01 envelope on LF-BURROW, `TalkingMouth scale` 1.0 on the front-view anchor (w 238 → 238 px at s 1.0), push 1.00→1.05 over 96 f, punch +0.12 at l54, idle on.

- Closed mouth readable at 270 px tile: yes (sheet-w31-looks tiles 2 and 4: l48 closed between phrases, l92 smug closed); ink `#2a1214` reads on the mid brown-grey chin fur (the fur here is lighter than the brief feared).
- Open visemes inside the muzzle: yes (2x crops l57, l64: the top edge sits just under the nose leather's lower point, no overlap with the nose; no chin outline near the bottom edge on the front view).
- Glue within 0.1 × w: yes by construction (the mouth is drawn in the PNG's own SVG space inside the same transform as the photo); face crops l0–l92 show it fixed under the nose through push and punch.
- Fallback (scale 1.2 + halo, or `CartoonMouth smile` between lines) **not needed**. Untested: B03-SH01's `3q-L` mouth anchor (w 218, far side of the muzzle) and the per-line envelopes other than L01.
- Observation: the envelope's mean open is 0.66 on Leda's L01, so the mouth is wide most of the time while speaking; Boss may compress `open` (e.g. × 0.8) if the draft reads shouty.

## Anatomy check

- anatomy check: LF-BURROW wombat (front view, ECU): reads as a wombat facing the lens, head and chest, standing pose from the Codex cutout, no limb visible in frame, idle only; AQ01–AQ06 ok (no leg posed or moved; AQ06 the approved Phase 1 photo); sheet out/nat-ep02-looks/sheet-v2-all.png
- anatomy check: LF-GUT wombat (front view, s 0.36): reads as a wombat standing at the lower right looking up-left at the card, front legs running off the frame bottom, idle only; AQ01–AQ06 ok (cutout standing pose unchanged); sheet out/nat-ep02-looks/sheet-w31-looks.png
- LF-ROCK: no animal. Hand-drawing: N/A (no hand or arm).

## Open

1. User look lock (W3.2): D1 front-for-face, D2 eye size, D4 cube size on the rock.
2. LF-GUT is a static schematic (end state only): the animated lump → cube morph, band pulses and droplets (VD06/VD07) remain Boss code, `missing`.
3. Brief corrections for W5.1: projection note (3) → factor 0.4 for resting props (D3); VD02 casting (D1); googly scale (D2).
4. Review page: pending (rows R1.1 build locally: `build.py` wrote 23 shots + 3 look images to a scratch folder; not published, per the assignment).
