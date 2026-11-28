# EDU-EP46-CV1 — cover painting one-shot sheet (Film design pass)

Revision **`EDU-EP46-CV1-R2`** (Film, 2026-11-26, fix round). Status: **ready for Boss** (design only; no frame rendered in this pass, every pixel number below is a pinhole projection calibrated on Boss's R1 measurements, `est`). Not user approval, not visual proof. Supersedes `EDU-EP46-CV1-R1` (change log).

**Inputs (by path and revision):** user decision 26 Nov 2026 (relayed by the coordinator): **pull the ship back so the guns read clearly, accept that it no longer towers**; earlier user decisions the same day: keep cover picture **E** (B01-SH04) and make a new painted cover that stresses danger. Boss's R1 report [build-notes.md#w6c-cv1-cover-still-boss-2026-11-26](build-notes.md#w6c-cv1-cover-still-boss-2026-11-26) (A02 fail: the ship reads as a building at 120 px; A03/CD04 partial: the bed reads as a loaf or pie) and its evidence `out/cards-blender/EDU-EP46-CV1/{cv1-270,cv1-120,probe-270}.png`, `stills/{CV1-content,CV1-deadpan,CV1-content-fb,probe-z12,probe-z18}_f0.png`, `ref-SH06-l10.png`, `ref-SH06-l23.png` (store `projects/edu/EDU/EDU-EP46-SHORT/cover-cv1/`). [cover-notes.md](cover-notes.md) `EDU-EP46-COVER-R1`, [script.md](script.md) `EDU-EP46-SCRIPT-R1.2`, [film-brief.md](film-brief.md) `BRIEF-R1.2`, [scene-sheet.md](scene-sheet.md) `EDU-EP46-SCENES-R1`, [delivery.md](../delivery.md) (cards in 3D, `Cards renderer: Blender`), [channel.md](../../../../channels/edu/channel.md), [cover-principles.md](../../../../.agents/skills/cover-design/references/principles.md) CV01–CV11. Code on the working tree at `e988d66` plus the uncommitted EP46 files: [sets.ts](../../../../src/videos/ep46-sets/sets.ts) (`EP46_SEA`, `SEA_LIGHT.alarm`, `shipShape`, `BUBBLE`), [ships.ts](../../../../src/kit/cards/sets/ships.ts) (`bismarck` card: turret drums at card x 430/590 aft and 1320/1480 forward, k 1.8; tower 700–1220; mast x 969 to 4.2 m), [ep46-cover/index.ts](../../../../src/videos/ep46-cover/index.ts) (Boss's R1 module).

## 1. Story read and the one idea

The joke is a cat that wants one thing, a warm dry bed, and every "bed" it gets is a warship that sinks. **CV1 shows both in one frame as dramatic irony: the soaked cat dreams of a warm bed while, on the horizon behind it, a battleship's two forward turrets point their guns straight at it under the red alarm sky.** The viewer sees the danger the cat does not. The bubble bed floats directly above the warship, which is the film's bed↔ship rhyme in one still.

**What R1 taught (evidence, not taste):** at 6.4 m the frame held about 4 m of the 20 m card, so the ship had no silhouette and read as a brown building with a chimney (`cv1-120.png`). The probes at z −12/−18 read as a warship because the mast, tower and full barrels were all in frame, and the film's own SH06 frames read as a battleship at 135 px wide because the whole silhouette sits on the horizon (`ref-SH06-l10.png`). A warship reads by its **outline** (mast, stepped tower, turrets with barrels), not by size. R2 is built around showing that outline clear of the cat.

**R2 changes, each with its reason:**

| ID | Change | Reason |
| --- | --- | --- |
| R2-D1 | Ship pulled back to **z −31**, x −7.6 (62 px per metre at the ship, `est`) | Fits mast, tower peak and both forward turrets with full barrels between the left edge and the cat. Scale check: once the frame has to hold about 7.4 m of ship beside a 0.29 m cat head, the ship-to-cat size ratio is fixed. A longer lens only changes perspective, so the ship cannot tower and readability wins (the user accepted this) |
| R2-D2 | **Cat moved right of centre** (head x 567–885), ship on the left | In R1 and the probes the cat hid the ship's middle (tower, funnel). With the cat to one side the outline is uncovered. The forward turrets point toward the bow (screen right), so with the ship on the left **the guns aim at the cat**. That is the danger read, and it needs no new ship art |
| R2-D3 | **Eye raised from 0.18 to 0.32 m**, camera trucked to x −0.17, no yaw | A lower camera puts the horizon at the cat's paws. The ship then rises only to the cat's belly and the near swells (+0.25 m) climb above the lens and cut the hull (T4). At 0.32 m the horizon sits at the cat's chest, the mast reaches the cat's eye line, the tower reaches its chin, the barrels point at its chest, and the swells stay below the lens. It is still a low poster angle: the eye is below the cat's head |
| R2-D4 | **New bubble art `BED_BUBBLE`**: a side-view bed (headboard, footboard, white pillow, orange blanket with a turned-down sheet), trail dots at the **bottom right** | The R1 basket-plus-cushion is a bowl outline, which reads as bread or pie. A bed reads by headboard + pillow + blanket (the 🛏 glyph). The cat is now right of the bubble, so the trail points down-right to its ear. The bed fills 51% of the bubble width (R1: about 35%) |
| R2-D5 | Bubble plane **0.39 × 0.334 m**, centre (−0.30, 0.82, 0.05) | Bed about 213 px wide at full size, about 24 px at 120 px (R1: about 11 px). The bubble sits above the warship's tower and clear of the head |
| R2-D6 | **`sun-disc` sprite removed** in the cover's wrapped set (the alarm sun light stays) | At this camera the disc projects about (870, 1231), right behind the cat's shoulder and in the right rail. It would be a bright blob beside the face and one more element. Cover set only |
| R2-D7 | Face: render **both `content` and `deadpan`** on the same frame; Film recommends `content` | Eyes shut and smiling while the guns aim at it is the irony, and it is E's face. `deadpan` (half-lidded at the lens) reads as "it knows" and is the user's alternative (open question 1) |

- **Legitbait check (CV04, CV07):** every element is in the film: the soaked cat on its plank (SH01, SH04), the thought bubble with its bed (SH04; the art is redrawn more clearly, and the subject is still the same bed), Bismarck under the red alarm key (SH06 l23, level, before any tilt). Pushed for the poster: the ship's position (31 m off, bow behind the cat, guns trained along the hull as built) and the camera. **No tilt, no smoke, no sinking, no muzzle flash**; nothing from the hook sheet's never-shown list (L15 leak, Oscar, L19 punchline, the cat ashore).

## 2. The picture (1080 × 1920, text-free)

Reading order: red sky (headline band) → bubble bed → down to the warship's mast and guns → along the barrels to the cat's face.

| Zone (frame px, `est`) | Content |
| --- | --- |
| y 0–240 | sky (outside the 3:4 crop; mark area at pick 2) |
| **y 260–480, x 120–940** | **headline band for pick 2: plain alarm sky**, nothing else |
| x 198–610, y 611–957 | bubble plane; paper cloud about x 233–583, y 660–872; **bed** x 293–505, y 696–825; trail dots ending about (550, 919), toward the cat's left ear (about (605, 993)) |
| x 0–520, y 1079–1344 | **Bismarck, bow screen right**: mast (58, 1079), tower peak about (37–100, 1103–1153), turret B drum top (273, 1234), turret A drum top (374, 1251), **barrel tips (416, 1243) and (517, 1260) aimed at the cat's chest**; funnel and the aft half off the left edge; the bow runs behind the cat (about (665, 1283)) |
| x 567–885, y about 990–1200 | **the cat's face** (head centre about (726, 1068), about 321 px wide with wet-fur spikes) against the alarm sky |
| x 530–980, y 990–1602 | the cat, sitting, front view, soaked, about 658 px tall (34%) |
| y 1324–1600 | horizon (1324), the ship's waterline (1344) and the sea band behind the cat's legs |
| y 1600–1920 | plank front (1629), near sea (bottom 20%: app UI zone, nothing readable) |

## 3. Cast and elements (story first, then the kit)

| ID | Casting line / element | Owner path | Runtime status |
| --- | --- | --- | --- |
| CAT | `cat, sit, content, soaked, front, look A` (second still `deadpan`), scale 1.0, from (0, 0.08, 0.05) on the plank (SH04's mark), unchanged from R1 | `src/kit/cards/kit/ship-cat.ts`, `animal-cards.ts` | existing-integrated (R1 still) |
| SHIP | `ship-card bismarck`, level (`u = 0`), **`shipShape('bismarck', -31, 0, -7.6)`** | `src/kit/cards/sets/ships.ts`, `shipShape` in `src/videos/ep46-sets/sets.ts` | existing-integrated (R1 wrap) |
| BUBBLE | **`new: BED_BUBBLE`**: paper cloud + side-view bed, trail bottom-right (section 3a), plane **0.39 × 0.334 m**, unlit, visual centre (−0.30, 0.82, 0.05) | `src/videos/ep46-cover/index.ts` (cover-only for now) | missing (Boss writes from 3a) |
| PLANK | `plankShapes(f)` as built, frame 0 | `src/videos/ep46-sets/sets.ts` | existing-integrated |
| SET | SET-SEA `assets/blender/ep46-sea/source.blend`, shot state `dusk` with the `alarm` light from the wrap (Boss's R1 seam), **`sun-disc` shape filtered out** | wrap `EP46-SEA-CV1` in `src/videos/ep46-cover/index.ts` | existing-integrated (R1), filter new |

<a id="bed-bubble"></a>
### 3a. `BED_BUBBLE` art (exact SVG, canvas 280 × 240, `INK = '#18161e'`)

The cloud is R1's `THOUGHT_BUBBLE` cloud mirrored left-right (x → 280 − x), so the trail dots sit bottom-right. The bed replaces the basket. Draw the elements in this order:

```svg
<circle cx="240" cy="214" r="9" fill="#fffaf0" stroke="#18161e" stroke-width="5"/>
<circle cx="216" cy="186" r="15" fill="#fffaf0" stroke="#18161e" stroke-width="5"/>
<path d="M220 150 C260 140 258 96 222 92 C228 50 168 30 140 56 C110 20 48 40 54 84 C12 92 18 150 60 156 C80 190 180 190 220 150 Z" fill="#fffaf0" stroke="#18161e" stroke-width="7" stroke-linejoin="round"/>
<ellipse cx="139" cy="108" rx="80" ry="44" fill="#ffe9b0"/>
<path d="M66 150 L66 72 Q66 60 80 60 Q94 60 94 72 L94 150 Z" fill="#b0693a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<path d="M188 150 L188 98 Q188 88 199 88 Q210 88 210 98 L210 150 Z" fill="#b0693a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<rect x="90" y="134" width="102" height="10" fill="#8a4e24" stroke="#18161e" stroke-width="4"/>
<rect x="90" y="108" width="102" height="28" fill="#f5e6cc" stroke="#18161e" stroke-width="5"/>
<rect x="96" y="84" width="42" height="28" rx="13" fill="#ffffff" stroke="#18161e" stroke-width="5"/>
<path d="M130 108 Q160 94 194 102 L196 140 Q162 148 132 140 Z" fill="#e2683a" stroke="#18161e" stroke-width="5" stroke-linejoin="round"/>
<path d="M122 106 Q128 100 136 102 L138 140 L124 140 Z" fill="#fff3dd" stroke="#18161e" stroke-width="4" stroke-linejoin="round"/>
```

- **Reads as:** a wooden bed in side view: tall rounded headboard on the left, low footboard on the right, a white pillow against the headboard, a warm orange blanket pulled up to the pillow with a cream sheet turned down. A soft warm-yellow glow behind it says "warm". No text, no Zz, no cat on the bed.
- **Fit (`est`, from the Bézier outline):** bed bbox x 66–210, y 60–150. The cloud outline is about 13 units above the headboard top, about 12 left of the headboard (the lobe notch at (54, 84)), and about 6–8 below the footboard foot at x 210, which is the tightest point. If the raster shows a stroke touching the outline, Boss moves the whole bed group up to 6 units up or left and records the shift. The bed group is not scaled.
- **Picture E reuse (not in this pass):** E's layout needs the trail bottom-left. That variant is R1's unmirrored cloud and dots with the same bed group mirrored (x → 280 − x) so the headboard sits on the trail side. Applying it to E changes the episode's SH04 bubble (`BUBBLE` in `sets.ts`), which re-hashes the pinned SH04 scenes. That is a user decision (open question 2), so `sets.ts` stays unedited. If E is approved, the art moves to `sets.ts` as a new export beside `BUBBLE` and the cover imports it from there.

**Action line** ([anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1; kit pose `sit`, unchanged from R1, so AQ06 needs no new reference): `CAT sits on the plank: weight on the haunches, hind legs folded with the hocks on the board, both front legs straight under the shoulders with the front paws on the board, looks at the lens with eyes shut (content) / half-lidded (deadpan), tail on the board curling right`. No hand or arm shows, so the hand-drawing skill does not apply.

## 4. Camera

Three.js metres, x right, y up, z toward the lens, origin at the plank centre on SET-SEA. Still frame, no move, **no drift**.

| Field | Value |
| --- | --- |
| Eye | **(−0.17, 0.32, 1.92)** (0.24 m above the plank top; 1.87 m from the cat) |
| Look | **(−0.17, 0.85, −1.08)** (no yaw; pitch up about 10°; horizon at y 1324) |
| Projection | perspective, vertical fov **50**, fstop 16 (no visible depth blur) |
| Frame | shot-local frame 0, full size 1080 × 1920 (not `--draft`) |
| Transform owner | the cover shot's single camera key; set and props frame-pure at f0 |

Projection (pinhole, same model that reproduced R1's measured mast (5, 474) vs `est` (2, 478) and turret top 1036 vs 1050; cat numbers scaled from R1's measured head 384 px and ears 72 px under the R1 `est` by distance 1.57 → 1.87 m):

| Point | Pixel `est` | Point | Pixel `est` |
| --- | --- | --- | --- |
| cat ears (flat, soaked) | about (726, 990) | mast tip | (58, 1079) |
| cat head centre | (726, 1068) | tower top step | (37, 1153) |
| head width | about 321 px (567–885) | rangefinder top | (99, 1103) |
| cat left outline at barrel height (y 1256) | x 562 (fur spikes may add 20–40 px) | turret B (card 1320) top | (273, 1234) |
| cat feet | (734, 1602) | turret A (card 1480) top | (374, 1251) |
| cat height | about 658 px (34%) | barrel tips B / A | (416, 1243) / (517, 1260) |
| right haunch / tail tip | (958, 1462) / about (1071, 1462) | bow (behind the cat) | (665, 1283) |
| plank front | y 1629 | horizon / waterline | y 1324 / 1344 |
| bubble plane | x 198–610, y 611–957 | bed in the bubble | x 293–505, y 696–825 |

Ship scale at 120 px (CV10): mast-to-waterline about 265 px → 29 px; turret drum 103 px wide → 11 px; each barrel about 107 px long → 12 px, about 11 px thick at full size (1–2 px at 120). The barrels are the thinnest read in the frame, which is why A10 is measured at 270 and 120.

## 5. Light and value plan

One key: the `alarm` sun (#ff4a30, from upper right front), one shadow caster (CD12). The fog starts at 70 m, so the ship at 33 m carries no haze. Values, brightest to darkest: bubble paper (unlit, about 0.95 luma) > alarm sky (about 0.69, measured R1) > ship card under red (about 0.36, measured R1) > near sea band > cat fur (#1d1b22, about 0.11). The ship is a mid-dark outline on the light sky (about 0.33 apart), which is what makes the silhouette read; the cat's black head sits on clean sky only (no ship behind the face). **The picture is not regraded**: if Cover wants a redder alarm or more contrast for white text, it applies the `edge` grade at pick 2 (`scripts/cover-text-still.mjs`).

## 6. Margins (CV06) and the pick-2 band

- Cat face inside y 240–1536 and x < 960: head x 567–885, y about 990–1200. Pass (`est`).
- Bubble inside x < 960 and y 240–1680: x 198–610. Pass.
- **Right rail (x ≥ 960) holds no ship, no bubble, no face**: only the cat's right haunch edge (about 958) and the tail curl. If the measured tail tip ends **0–30 px inside or outside** the right edge (a tangent), Boss trucks the eye and look x together by ±0.03 m (about 33 px) so the tip either clears the edge by ≥ 30 px or crops by ≥ 40 px, and records the shift. The barrel gap (A10) has priority.
- Left edge: the tower's aft steps and the funnel crop at x 0 (wanted: the funnel was the R1 "chimney"). The mast must stay ≥ 30 px inside.
- Paws (1602) and the plank (1629) sit in the bottom 20%: accepted, not the readable subject.
- **Headline band for Cover at pick 2: y 260–480, x 120–940** (sky only; one line of one to three words at cap 135–170 px). Last baseline above y 490, nothing over the bubble (top 611).

## 7. Small-size test (CV10) and acceptance

Boss renders, Cover judges at pick 2. Film's acceptance numbers for the plate (measured on the PNG; ±40 px tolerance unless stated):

| ID | Check | Passes when |
| --- | --- | --- |
| CV1-A01 | Face at 120 px | `scripts/qa-sheet.sh --width 120`: eyes-shut line (or deadpan lids), white blaze and pink nose nameable; head ≥ 280 px wide at full size (`est` 321) |
| CV1-A02 | Warship at 120 px | **blind read by someone other than the maker** ([viewer check](../../../../docs/sequence-workflow.md#viewer-check)) names a warship or battleship with guns (not a building, factory or city) from the 120 px still |
| CV1-A03 | Bed at 120 px | the same blind read names the thing in the bubble as a bed (not bread, pie, cake, box or sofa); at full size the bed is ≥ 190 px wide (`est` 213) and fully inside the cloud with no stroke touching the outline |
| CV1-A04 | One subject (CV03) | the cat is the highest-contrast region; nothing overlaps the face; the ship and the bubble stay clear of the head outline |
| CV1-A05 | Headline band | y 260–480 × x 120–940: sky only; luma standard deviation ≤ 0.08 |
| CV1-A06 | Margins | section 6 holds; nothing of the ship or the bubble at x ≥ 960; the mast ≥ 30 px inside the left edge |
| CV1-A07 | Never shown | ship level (no tilt, no smoke, no flash), no flag, ensign, number or text on any element; no sun disc |
| CV1-A08 | Shelf | 120 px shelf beside picture E and the channel's two top covers (cover-design skill section 6.3): CV1 is not the dullest of its row |
| CV1-A09 | 3:4 crop | the centre 3:4 crop (y 240–1680) keeps the face, the bubble, the mast and both turrets |
| **CV1-A10** | **Guns aimed at the cat** | both barrel pairs are fully in frame and end **30–90 px** short of the cat's outline (fur spikes included) at the cat's chest height (y 1200–1320); the gap is sky or hull, never touching the cat; both barrels are visible as separate lines at 270 px |
| **CV1-A11** | Ship outline clear | mast, tower peak and both forward turret drums are not covered by the cat, the bubble or the trail dots; the near swells do not cover the deck line or the turret drums (T4) |

**Frame check (cards-3d CD list, still frame):** CD01 thumbnail read (bed, warship with guns, cat), CD02 lead size (`est` 658 px ≥ 480), CD03 focal figure (only figure), CD04 hero prop (bed nameable at 270 px), CD05 squared (cat, ship card and bubble face the lens; no yaw on the camera), CD06 feet on the plank top (no gap or sink), CD09 face small and centred in the head, CD11 lit dark (near-black ≤ 35%; the cat is the only near-black mass, `est` about 9%), CD12 one key, CD13 lens clear (eye 0.32 m is above the +0.25 m swells; no facet above y 1700), CD14 three depth layers (plank and cat, ship, sky). CD07, CD08, CD10 N/A (no hands, no grip, no side view). CD15–CD20 N/A (still, no captions).

## 8. Technical seams

| ID | Seam | Decision |
| --- | --- | --- |
| T1 | Ship x and the alarm light | Keep Boss's R1 wrap `EP46-SEA-CV1` (shot state `dusk`, the build returns the `alarm` light) with `shipShape('bismarck', -31, 0, -7.6)`, and filter `shapes` by `name !== 'sun-disc'` in the wrap. **Do not edit `sets.ts`, `ships.ts` or `edu-ep46/index.ts`** (episode hashes) |
| T2 | Module | Same module `src/videos/ep46-cover/index.ts`, composition `EDU-EP46-CV1`. Replace the R1 shots with two: `CV1-R2-content` and `CV1-R2-deadpan` (same frame, face only). Drop `CV1-content-fb` (R1 fallback, superseded). R1 PNGs stay in the store as evidence |
| T3 | Bubble prop anchor | R1 found `pos` is the card's base centre, so **pos = (−0.30, 0.82 − 0.334/2, 0.05) = (−0.30, 0.653, 0.05)**, size [0.39, 0.334], `unlit: true`, `tex` = `BED_BUBBLE` (3a, built with the module's `svg()` helper or the same data-URI form as `THOUGHT_BUBBLE`). Check against the projected plane box x 198–610, y 611–957 |
| T4 | Sea crests | Eye at 0.32 m is above the swells' +0.25 m, so crests project below the horizon. They may still hide the lowest hull band (wanted), but must not reach the deck line (about y 1287) or the turret drums. If they do, raise eye and look y by 0.04 m together (horizon fixed on screen, ship about 4 px lower) |
| T5 | Ship distance vs sea extent | The film shows the ship on this sea at z −50 (SH06), so the sea mesh reaches z −31 (`existing-integrated`). The ship sits inside the fog's near distance, so it carries no haze |
| T6 | Cover engine | Unchanged from R1: pick 2 uses `scripts/cover-text-still.mjs` over the stored PNG (`existing-integrated`, EP45 precedent); `coversVideo` cannot take a Blender still (`missing`) |

Dev findings: none cover cards in 3D (brief); no finding ID applies. Sound: N/A (still image, no audio).

## 9. Fallbacks (one step each; record the step used)

- **A10 gap < 30 px or the barrels touch the cat:** ship x −0.5 m (−31 px). If the mast then falls under 30 px from the left edge, instead truck eye and look x by −0.03 m and ship x by −0.25 m.
- **A02 fails the blind read:** ship z −26, x −6.9 (about 72 px/m: turrets and barrels about 16% larger). The tower peak then crops at the left edge and the mast sits at about x 30. Record that the left-edge rule is waived.
- **A03 fails:** bubble plane 0.44 × 0.377 m, same centre; the bed grows to about 240 px. Check that the trail still clears the head; the band is unchanged.
- **A01 fails on `content`:** use the `deadpan` still (rendered in the same pass).

## 10. Handoff to Boss

1. Load the [render skill](../../../../.agents/skills/render/SKILL.md) and the [cards-3d skill](../../../../.claude/skills/cards-3d/SKILL.md). Stage: **cover still** (no video render).
2. Edit `src/videos/ep46-cover/index.ts`: the wrap (T1: ship z −31 x −7.6, sun-disc filtered), the camera key from section 4, `BED_BUBBLE` from 3a and its prop (T3), and the two shots `CV1-R2-content` / `CV1-R2-deadpan` (T2). Cat data unchanged from R1.
3. Render: `node scripts/cards-blender.mjs EDU-EP46-CV1 --stills=0 > out/logs/ep46-cv1-r2.log 2>&1` (full size, both stills).
4. Check: a `scripts/qa-sheet.sh` sheet at 270 px and one at `--width 120` (both faces side by side), a crop of the bubble at full size, and a crop of the barrels-to-cat gap. Measure head width, bed box, barrel-tip gap, mast x, tail-tip x and band luma. Walk CV1-A01…A11 and the CD list, and write each as pass/fail with the measured number beside the `est`. A02 and A03 need a blind reader who is not the maker. If none is available, return them as `open (maker's read only)`.
5. Anatomy record (required before the still is reported), one line per face: `anatomy check: EDU-EP46-CV1-R2 CAT (<face>): reads as <blind read naming four legs>; AN01–AN12 ok; AQ01–AQ06 ok; sheet <path>`.
6. Archive under the R1 store folder `projects/edu/EDU/EDU-EP46-SHORT/cover-cv1/` (a `r2/` subfolder) and return the store paths. Notes go in [build-notes.md](build-notes.md); the context-map entry for `ep46-cover` stays as it is (same module).
7. Return to the coordinator. Cover then runs pick 2 on the chosen face, beside E.

**Anatomy-check record lines (Film, this pass):** none. No frame was posed or rendered in this pass (the coordinator asked for no render). The pose is the R1 kit `sit`, whose R1 record is in [build-notes.md#w6c-cv1-cover-still-boss-2026-11-26](build-notes.md#w6c-cv1-cover-still-boss-2026-11-26), and the R2 lines are owed by Boss on the R2 stills (step 5).

## Open questions (for the coordinator to ask)

1. **Face:** `content` (eyes shut, smiling while the guns aim at it; Film's pick) or `deadpan` (looking at the lens: "it knows")? Both are rendered on the same frame.
2. **Picture E's bed:** redraw E's bubble with the new bed too? This changes the episode's SH04 bubble, so the SH04 scenes are re-rendered and E is re-shot from the new frame. Film recommends yes, because the same "loaf" read applies to E, but it is the user's call.
3. **Pick 2 base (carried from R1):** text candidates on CV1 only, or on both CV1 and E?
4. **YouTube frame rule (carried from R1, CV-P, unverified):** if a custom image cannot be set on YouTube Shorts, the cover must be a frame of the video; CV1 is not one, so E is the fallback there.

## Change log

- 2026-11-26 `EDU-EP46-CV1-R1` (Film): first sheet. One picture combining E's want (bubble bed, `content` face) with danger (Bismarck level under the `alarm` key, 6.4 m behind the plank, low angle); SET-SEA `alarm`, no new art; projection `est`; ready for Boss.
- 2026-11-26 `EDU-EP46-CV1-R2` (Film, fix round after Boss's R1 report: A02 fail, A03 partial; user decision: pull the ship back, it need not tower). Ship to z −31 x −7.6 with its outline uncovered and the forward guns aimed at the cat; cat right of centre; eye 0.18 → 0.32 m, trucked to x −0.17, fov 50; new `BED_BUBBLE` art (side-view bed, trail bottom-right) at 0.39 × 0.334 m; sun disc filtered in the cover wrap; headline band moved to y 260–480; new checks A10 (guns aimed) and A11 (outline clear); A02 and A03 now need a blind reader; R1 fallback shot dropped; both faces rendered. Projection `est`; ready for Boss.
