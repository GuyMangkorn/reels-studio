# Viewer check: EDU-EP47-DRAFT-R3 (round r3, 27 Nov 2026)

Fresh film-apply viewer. Bundle: EDU-EP47-ROWS-R6 (18 shots, 0 carried over). Blind read written from the sheets before the rows were read. Two extra composite images (`out/EDU-EP47-SHORT/viewer-check/draft/r3-faces.png`, `r3-areas.png`) plus a luminance measure of the clip for B03-SH02. Classes P/A/H/R; C critical, M minor. Result: 16 pass, 2 fail.

| Shot | Reads as (no narration) | Verdict | Pose / arm / hand / face | Findings, user taste |
| --- | --- | --- | --- | --- |
| B01-SH01 | Wigged man about to eat brown powder from a spoon | pass (2 M) | Hand holds the spoon | R-M eyes not narrowed; A-M the black cape reads as a flat black panel down one side |
| B01-SH02 | Hands grind powder and stir it into red wine, then jar shelves | pass (2 M) | Arms enter from the top, no body (intended) | R-M no "MUMIA" jar in the sampled frames; R-M third frame is shelves only |
| B02-SH01 | Man comes off a horse into a puddle and holds a letter up | pass (4 M) | Card arm raised; far hand is a small ball at frame edge | A-M ripple rings are drawn across the wig and head; H-M splash drops look like pearls; R-M mortar sign and three steps do not read; A-M body is a stiff plank |
| B02-SH02 | Man in a puddle shows the letter, bruised cheek | pass (3 M) | Raised arm is thin and starts behind the wig | R-M no mud on nose or moustache, clothes clean after a mud fall; R-M reads as standing on short legs, not kneeling; A-M hand on hip, not thigh |
| B02-SH03 | Seen past a customer, a shopkeeper grinds at the counter | pass (3 M) | Shopkeeper hands read | H-M (UT02) the wrapped hand is a small olive claw half behind packets and does not read as a hand being ground (matches the approved look); A-M customer's near hand is a grey oval; A-M customer's wig and back merge into a brown lump at the edge |
| B02-SH04 | Shop counter, then a coffin stored at the back | pass | - | - |
| B02-SH05 | Man holds wine to his mouth and tears up, keeps smiling | pass (4 M) | Fist on the stem reads | A-M glass is upright over the mouth, so it reads as held in front of the face and the mouth shows grey through it; A-M bruise is a see-through patch over a tear and the moustache line; A-M tears are flat blue strips; R-M no red eyes or flared nose |
| B03-SH01 | Man steps out of the door and falls flat | pass (1 M) | Stiff fall, arms out | R-M packet and three steps hardly read; he seems to drop in front of one block |
| B03-SH02 | Man walks into the shop, is suddenly on the floor, holds up a pouch | **fail** | A-M near hand on the floor is a detached ball; shopkeeper's packet arm is hard to read | **P-C** a flat cream panel covers the back wall, shelves and counter area while he walks and falls (from the shot start, about f639), grows to the full width, then snaps to the dark brown shop between f684 and f686 (about 22.8 s; wall luma 216 to 104). Viewer sees a white board over the picture and a wall that changes colour in one step (UT01, UT04). R-M the cape snag is not visible in the sampled frames (not judged) |
| B03-SH03 | Many hands push coins at a nearly empty MUMIA jar | pass | Hands with coins read | - |
| B03-SH04 | Wrapped mummies laid out to dry, a man's shadow on the wall | pass (3 M) | Shadow figure holds a cloth | H-M mummy heads are weak at phone size; P-M shadow reads partly as a grey cut-out; UT12 lower half is plain gravel |
| B03-SH05 | Man shows a pouch to two guests at a ball | pass (4 M) | Pouch held at the neck | A-M pale see-through discs on his wig at the temple (same cause as B05-SH02, small here); R-M white face powder and chandelier do not read; A-M three white pegs under the collar look like fingers; P-M right guest is cut by the frame edge |
| B04-SH01 | Old book: black seep from a rock into a jar marked mumia | pass | - | - |
| B04-SH02 | Close on the black liquid running into the jar | pass (1 M) | - | R-M channel mark sits on the cream page (readable, low contrast) |
| B04-SH03 | Page turns; the mumia label ends up on a mummy | pass | - | - |
| B04-SH04 | Three guests toast, camera pulls up and away | pass (2 M) | - | R-M three heads overlap in the first frame; R-M sediment and frozen smile are too small to see |
| B05-SH01 | Man at a dusk harbour beside barrels of black stuff | pass (3 M) | Standing profile | R-M he looks level, not down into the barrel; R-M ship and lamp do not read (two bare lines); R-M no bubble seen |
| B05-SH02 | Man looks over a barrel of tar; his face and wig have see-through patches | **fail** | Face: see-through discs; smile curl instead of deadpan | **A-C** a large translucent disc lies across the wig and temple and a pale ghost disc on the cheek, on the final held shot; they read as a rendering glitch. A-M black dot under the lip reads as a hole; H-M the tar highlights are flat grey ovals; R-M moustache curl reads as a smirk |

## Fail routing

| Shot | Severity | Owner | Start fix |
| --- | --- | --- | --- |
| B05-SH02 (also B03-SH05, B04-SH04 by the same code) | A-C, a viewer would notice on the ending | Boss (`src/painted/kit/wardrobe-1600s.ts`) | `paint1600s`, `if (w.powder)` block (about line 276): the profile zones, above all the forehead zone at `cx + face*0.3*hh, cy - 0.45*hh`, spill over the periwig. Drop or shrink that zone in profile and keep every powder wash inside the face outline (or paint powder before the wig). Check the soft bruise wash on the profile cheek, the second ghost disc. Inference from code and picture, not proven by a test render. Shared kit file: list the pinned shots it repaints first |
| B03-SH02 | P-C, user would likely stop on it | Boss (`src/painted/edu47/shots/B03-SH02.tsx`, `src/painted/edu47/set.ts`) | `CAM_A.pos` z 2.75 and `CAM_B.pos` z 1.95 are both beyond `SHOP.front` 1.8, so the camera is outside the shop and the front wall's cream window and door quads (set.ts lines 64-70) paint across the lens. Add an option to `paintShop` that skips the front-wall items when the camera is beyond `S.front` (keeps the approved framing). Inference from code plus measured jump, not proven by a test render. Check other shop shots whose camera z exceeds 1.8 |

## Not covered

Motion, timing, sound and captions between the three sampled frames per shot were not judged, apart from the B03-SH02 luminance measure.

## Anatomy-check records (stills only)

Sheets: `out/EDU-EP47-SHORT/viewer-check/draft/sheet-01.png` to `sheet-05.png`. Open on every line: AN04 and AN12 (bone length and travel need measured frames), AN13 and thumb side (not traceable at 270 px unless noted), AN01 against the cast card (card not in the bundle). "ok" below means no fault visible in three stills, not a full pass of the item.

| Shot, figure | Reads as | Open items seen |
| --- | --- | --- |
| B01-SH01 count | holds a spoon to his mouth | thumb side not judged |
| B01-SH02 physician arms | grind, then spoon into glass | AN03 not judgeable (arms enter from the frame edge) |
| B02-SH01 count, horse | falls, lies prone, card raised | AN03 far hand reads as a loose ball; AQ not judged for the horse (partly in frame) |
| B02-SH02 count | stands in a puddle, card up | AN03 raised upper arm hidden at the shoulder; AN08/AN10 reads standing, not kneeling |
| B02-SH03 count, physician | customer waits, physician grinds | AN03 customer hand is a grey oval |
| B02-SH04 count, physician | pays at the counter | none seen |
| B02-SH05 count | holds a glass over his mouth | AN07 glass overlaps mouth and nose area |
| B03-SH01 count | falls from the doorstep | AN08 stiff plank fall |
| B03-SH02 count, physician | walks, lies prone, raises pouch | AN03 near hand detached; AN09/AN10 snag not seen in stills |
| B03-SH03 hands | offer coins, scrape the jar | none seen |
| B03-SH05 three guests | show and recoil | AN03 white pegs under the count's collar read as fingers |
| B04-SH04 three guests | toast | not judgeable at that size |
| B05-SH01 count | stands beside a barrel | AN11 eyes level, not on the barrel |
| B05-SH02 count | leans over the barrel | face fault (see table), arms out of frame |
