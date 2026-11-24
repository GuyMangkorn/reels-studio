# EDU-EP42-SHORT viewer check, fix round 3 (fresh film-apply, blind first)

Input: `out/EDU-EP42-SHORT/clips/_draft_cut.mp4` (540x960, 30 fps, 57.7 s, rendered 24 Nov 00:46). Read blind at 270 px sheets plus zoom crops; build-notes.md, viewer-check-*.md and Boss sheets were not opened. Only the scene-sheet `Range:` lines were read, to locate the shots. Frames: `out/qa/edu42/viewer-fix3/` (sheets `sh01_sheet.png`, `sh02_03.png`, `fah.png`, `b03blast.png`, `hand.png`; zooms `z_*.png`, `zhand.png`; single frames `f<G>.png`, `h<G>.png`, `b<G>.png`).

## Per shot

**B01-SH01 (G0-G37): PASS** (two M).
- Blind read: a man in profile pouts and puffs a soft green-yellow cloud toward a sleeping woman in the next sleeping bag, in a tent. Caption "why wake up and the mouth stinks" explains the rest. A first-time viewer can tell who (man blowing at sleeping woman) and what the cloud is (a green breath puff, from the lips toward her face).
- Hold within 1.27 s: the picture reads from G0; no wait for the cut at G38 (G38 is the eye macro, a hard change that works). The cloud drifts a little across G0-G37 so it is not dead.
- M1 (R): the cloud is small and pale at 270 px; it reads as breath mainly because of colour and the pout. A bigger, denser first puff would read faster. M2: the cup at bottom left slides in and out of frame (G0 vs G8), a small distraction.

**B01-SH02 (G38-G105): PASS** (two M).
- Blind read: huge closed eye of the sleeper, a green smoke trail drifts in from lower left, the eye snaps open.
- Cloud: reads as a smoke trail, soft round-edged puffs with a lighter rim; not a bead string at phone size. In the zoom (`z_a.png`) the puffs are faceted polygon blobs lined up in a band, slightly beady at G42-G60.
- M3 (H): puff edges are faceted and overlap in a regular chain; add size and opacity variation and a feathered edge. M4: the eye macro is photographic and the rest of the film is flat cartoon; reads as a deliberate macro, minor.

**B01-SH03 (G106-G188): PASS** (one M).
- Blind read: two sleepers side by side from the feet, Ohm in profile whispers "Fah... good morning" and a small green puff rises between them; Fah's eyes wide, frozen.
- M5 (H): the puff is a small single blob, less polished than the SH02 trail, but it reads as breath. Fah's face is small in frame (the two heads fill about one fifth of the height); acceptable for a two-shot.

**B02-SH03 (G456-G508): PASS** (one M).
- Blind read: Ohm in close profile, eyes half shut, lips pursed, saying the line; Fah at the right edge. Cheek of Fah at the frame edge shows a pale oval patch on a bulge (`z_fah.png` 4th crop). Natural skin tone, no red cast. M6 (A): the oval highlight is flat and hard-edged; reads as blush or a puff, not odd.

**B03-SH01 (G509-G585): PASS** (two M).
- Blind read: wide two-shot from the feet, Ohm pouts again; Fah, rigid and teary, with round full cheeks; a green blast hits her face at about G562-G582.
- Cheeks: the jaw outline bulges past the chin line and a lighter tan oval sits on each bulge; colour is in the skin range. At 270 px it reads as full, held cheeks. No longer odd.
- M7 (H): the blast is a stack of hard-edged translucent green slabs and a circle outline over her face (`b03blast.png`, G572-G582). At phone size it reads as a green tint, but zoomed it looks like geometric shards, not smoke. It is short (about 10 frames). M8: the green overlay covers her eyes and the tear for several frames.

**B03-SH02 (G586-G660): PASS** (one M).
- Blind read: close high view of Fah, cheeks puffed, lips pressed, tears; first eyes open, then shut ("Fah isn't shy... she is holding her breath"). The held-breath read works: cheeks are round and full beyond the jaw, lips sealed, brows lifted. Colour is natural; the cheek highlights are lighter than the skin, not red.
- M9 (A): the two highlight ovals sit symmetric and flat like stickers; soften their edge or add a faint shade on the lower cheek. Not a viewer-notices-it item at phone size.

**B05-SH04 (G1316-G1452): PASS** (two M).
- Blind read: Ohm, close frontal, mouth open "O" with the hand on and beside his mouth ("who stinks... it's me"), then the hand drops palm-up to his chest.
- Hand: length about 0.6 of the face height, width about a third of the face; natural for this cartoon, no longer oversized or tiny. The fingers are grouped with a clear thumb side. M10 (A): at G1370-G1410 the open mouth shows above the hand rather than under it, so the palm only half covers it; reads as "just realised" and fits the beat. M11 (A): the palm-up hand at G1448 sits low at the frame edge and is cut by the caption zone; reads as a hand, small.

**B06-SH03 (G1574-G1730): PASS** (one M).
- Blind read: Ohm with eyes wide holds his palm over his mouth while Fah whispers close in at the right ("the scene is ready... just toothbrush").
- Palm still covers the mouth in every sampled frame (G1590, G1640, G1680, G1725); the hand is about half the face width, in proportion with the face. The forearm rises from the lap and looks slightly long and thin, but it reads as raised. M12 (A): finger lines are faint at phone size.

## Verdict

No C finding in the nine shots: all PASS. 12 M findings, none to be fixed under the severity rule (they go into the shots' row notes).

## Fix list (optional polish; M only, none blocks the user)

1. B01-SH01: make the first puff bigger and denser (R). Owner: Boss (smoke layer in `src/painted`), decision from Film if the framing changes.
2. B01-SH02 and B01-SH03: vary puff size and opacity and feather the puff edges so the chain does not look like beads; make the SH03 puff match the SH02 trail (H). Owner: Boss.
3. B03-SH01 G562-G582: replace the hard-edged slab and circle overlay of the blast with the same soft puff cloud as the other shots, and keep it off the eyes (H). Owner: Boss.
4. Fah cheek highlight (B02-SH03, B03-SH01, B03-SH02): soften the oval edge or add a lower-cheek shade (A). Owner: Boss (face layer).
5. B05-SH04 G1448: keep the palm-up hand clear of the caption zone (A). Owner: Editor or Boss, only if the user mentions it.

## Open questions

1. The user's note on Fah's cheeks ("very odd, maybe the colour") was not seen in its original frame by this critic; the cheeks now read as natural skin with lighter highlights. Does the user want to see it before any softening (item 4)?
2. B03-SH01 blast (item 3) is the least polished smoke in the cut; fix it in this round or leave it to the user's verdict (M, so the rule says leave)?
