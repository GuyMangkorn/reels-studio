# Build notes — PAINTED-KIT (phase 1)

## Tools (TL)
| ID | Procedure (repeats seen) | Script / location | Status: episode / promoted (scripts/README.md) |
| --- | --- | --- | --- |
| TL01 | Render fixed stills of the four painted episodes before/after a shared-module change | `scripts/painted-kit/regress.mjs` (`--out=DIR`; set `PUBLIC_DIR` when `public/audio` WAVs are missing, silent stubs are enough) | episode |
| TL02 | Compare two still folders (byte hash, else PSNR) | `scripts/painted-kit/compare.py OLD NEW` | episode |
| TL03 | Render the kit catalog still | `scripts/painted-kit/catalog.mjs --out=DIR` | episode |
| TL04 | Measure every cast's hand against the arm it joins (close-shot five-finger hand and mitten; ratios, PASS/FAIL against `HAND_SIZE_BANDS`) | `node scripts/hand-size.mjs [--json] [--person ID] [--size S] [--fore-scale X]`; model in `src/painted/kit/hand-size.ts`, asserted by `tests/hand-size.test.ts` | episode (KIT-HAND-SIZE, 24 Nov 2026; not in scripts/README.md, DP04-style proposal pending) |

## Phase 1 record (30 Oct 2026, Boss)
- Moved with `git mv` into `src/painted/kit/`: `painter.ts`, `camera.tsx`, `glow.tsx`, `screen.tsx`, `hands.ts`, `hash.ts`; split neutral parts of `worldfog/draw.ts` and `worldfog/space.ts` into `kit/draw.ts` and `kit/space.ts`. All importers updated to kit paths (old top-level paths removed, no shims); `worldfog/draw.ts` and `worldfog/space.ts` stay as episode modules that re-export the kit.
- `WFOG_HAND` -> `worldfog/hand.ts`, `ZC_HAND` -> `zcpaint/hand.ts`. Kit `paintPovHand` default tone is `DEFAULT_HAND_TONE` (same values ZCPAINT used as default).
- `Proj` is `Proj<S = unknown>` in the kit; WFOG's `Proj = KitProj<Setup>`; `cardProjector` returns `Proj<never>`.
- Regression: 24 frames (6 each of WFOG, ZCPAINT-EN, BLOOP, SHIPWRECK; `out/kit-baseline` vs `out/kit-after`): 17 byte-identical, 7 differ with PSNR 83-116 dB, the same frames and the same size as a baseline-vs-repeat render of unchanged code (16/24 identical, 83-116 dB): brush/WebGL run-to-run noise, no visual change.
- Risks: duplicate names with different signatures in `kit/hands.ts` vs `painter.ts`/`draw.ts` (`ring`, `capsule`, `solid`, `inkLine`); `public/audio` WAVs are gitignored and absent in worktrees, so stills need stub audio; `kit/painter.ts` and `kit/camera.tsx` import the type `Brush` from `../BrushCanvas` (type-only, BrushCanvas stays outside the kit for now).
- Deferred to phase 2: 4-head cast (`worldfog/cast.ts`, `head.ts`), phone SVG (`worldfog/phone.tsx`), car, shop, room sets, ZC/BLOOP set code, `BrushCanvas`/`plate`/`shot`/`registry`, reconciling the duplicate helpers.

## Phase 2a record (31 Oct 2026, Boss)
- `worldfog/cast.ts` and `head.ts` -> `kit/cast.ts`, `kit/head.ts`; the interior-light model (`VD18`, `modelPart`, ...) moved into `kit/draw.ts` because heads and figures need it. `worldfog/cast.ts` keeps `Who`, `CAST` (4 entries) and thin by-role `drawFigure`/`shoulderHeight`; `worldfog/draw.ts` is a re-export.
- Kit `drawFigure`/`shoulderHeight` take a `CastDef` instead of a role id. The one hard-coded `who === 'worker'` in the hand colour was redundant (`o.coat` already true for the worker) and became `o.coat`.
- Regression (`regress.mjs` now adds 12 WFOG frames every 300 f, 36 total; `out/kit-base2a` vs `out/kit-after2a`): 29/36 byte-identical, others 85-106 dB; same frames differ by the same size in a baseline-vs-repeat render (30/36 identical): renderer noise.
- Not moved: phone SVG, car, shop, rooms, torch/umbrella props beyond what the rig already draws.

## Document proposals (DP)
### DP01 — AGENTS.md#document-index: kit and catalog have no home in the index
- Seen: 30 Oct 2026, Boss; `src/painted/kit/README.md`, `out/kit-catalog/KIT-CATALOG.png`.
- Proposed: add a row "[painted kit](src/painted/kit/README.md) | Building or reviewing painted-2D shots, characters or sets: pick shared helpers from the catalog before drawing new ones | on trigger (F, M, S, E)".
- Affects: Film, Mark, Boss, Editor
- Status: proposed

### DP02 — .claude/skills/painted-2d/SKILL.md: module paths changed
- Seen: 30 Oct 2026, Boss; `src/painted/{painter,camera,glow,screen,hands,hash}` now live in `src/painted/kit/`.
- Proposed: replace those paths with `src/painted/kit/<module>` and add "shared helpers: see src/painted/kit/README.md".
- Affects: Film, Boss, Editor
- Status: proposed

### DP03 — docs/boss-asset-workflow.md#visual-and-runtime-qa-before-push: kit regression check
- Seen: 30 Oct 2026, Boss; `scripts/painted-kit/regress.mjs`, `compare.py`.
- Proposed: add "A change to `src/painted/kit/` renders the fixed regression stills before and after and reports byte-identical or PSNR (>= 80 dB = renderer noise)."
- Affects: Boss
- Status: proposed

### DP04 — scripts/README.md: new scripts
- Seen: 30 Oct 2026, Boss.
- Proposed: list `scripts/painted-kit/{regress.mjs,compare.py,catalog.mjs}` (TL01-TL03 above) if a second episode uses them.
- Affects: all
- Status: proposed

### DP05 — .claude/skills/anatomy-check/references/proportions.md and docs/delivery-workflow.md: recurring cast rule
- Seen: 31 Oct 2026, Boss; user decision relayed 30 Oct 2026 (recurring character keeps head and body in every video, only outfit/accessories/props change).
- Proposed: add "A recurring character is a kit `CastDef` (src/painted/kit/README.md#recurring-cast). Per video change `outfit` and props only; changing `head`, `height` or body proportions is a look change that needs user approval."
- Affects: Film, Mark, Boss
- Status: proposed

## Pass 3 record (1 Nov 2026, Boss, branch claude/wendigo-script-r3 checkout; uncommitted)
- Built: `kit/shot-templates.ts` (twoShot, threeShot, talkingCloseUp, sideWalk, povShot, drawShotTemplate), `kit/casting.ts` (parseCasting, formatCasting, CARD_POSES, CARD_EXPRESSIONS, roleLabel), `kit/template-reel.ts`, `shots/kit-templates.tsx` (KIT-SHOT-TEMPLATES, six `kit-template-*` plates), `kit/cast-cards-sheet.tsx` (KIT-CAST-CARDS). Tests: `tests/shot-templates.test.ts`, `tests/casting.test.ts` (21).
- Regression: `kit/regress.mjs` before/after 29/36 byte-identical; the same code run twice gives 27/36, so the 7 PSNR 83–110 dB differences are render noise (DF-20261030-render-run-noise).
- TL: a template returned `-follow * 0` as a camera offset; `strictEqual` in node:test reads -0 as unequal to 0. Write offsets as `follow * (a - b)` so a zero offset is +0.
- TL: `const fail = (): never` does not narrow the type after `if (!isX(v)) fail()`; return an Error and `throw` it.
- TL: `rm "$D"/*.png` with an unset D is blocked by the safety check; overwrite by copy instead.
- Finding: a 7-head expression strip at STRIP_K 26 on 76 px cells merges curly and spiky hair (woman-curly, man-spiky, girl-school). STRIP_K 20 clears it. Use K <= 20 for seven heads per 560 px card.
- Finding: at 3.2x zoom the nurse cap reads as a flat white box; the close-up uses `office` clothing for now.
- Finding: `store.py archive` stores media only (MEDIA extensions); text evidence stays in out/.
- Not verified: Remotion Studio (cold load, play, scrub) was not opened for KIT-SHOT-TEMPLATES; seek evidence is fresh-session stills in non-sequential order plus MP4 frame comparison (PSNR ~40 dB, H.264).

## EDU-EP08 kit intake record (8 Nov 2026, Boss, KIT-P01; uncommitted on claude/education-ep8-continue-39be3d)
- Filed: `WARDROBE.eva-suit` + `WARDROBE_INFO` (`bulk`), `kit/eva.ts` (suit, gloves, neck ring, bubble / visor / 1966 helmets, detached helmet prop), pose P46 `zero-g-neutral`, motions `zero-g-drift`, `pat-check`, `rail-tow`, `paintFigureAt({roll})`, ENV-EARTH (`earth.ts`), ENV-GLITTER (`glitter.ts`), screen layers `TimerRing` / `Stamp`, sheets `ZEROG-*`, PLATES `PL-EDU-ORBIT`, `PL-EDU-RING-CLOSE`, `PL-EDU-CHAMBER-1966`, `PL-EDU-AIRLOCK` (stills in the store). Episode code under `src/painted/edu08/` is unchanged.
- Review: `glitterMarks` `emit` is pure (the birth time reduces to `(cycle - base) * life`, no state, ignored in snapshot mode); the `MEAS` hook is episode-owned (`edu08/suit.ts`), writes a module global after painting and never feeds back into the picture; no kit module reads it.
- Regression: `regress.mjs` HEAD vs the working tree, 36 frames, PSNR 69-90 dB (2 byte-identical), render noise level (see DF-20261030-render-run-noise); the same working-tree code run twice gives 2/36 byte-identical, PSNR min 69.0 dB, so the 69-90 dB differences are render noise.
- Proposed (maintenance window, not implemented; status proposed):
  - P1 `woman-bob` neutral mouth is upturned and reads as a smile; flatten the neutral mouth curve for that head (head change: user approval, recurring character "คุณ").
  - P2 `dry(p)` in `edu08/stage.ts` builds a no-op painter from `makePainter` over a no-op Proxy; promote a shared `makeNullPainter` in `kit/painter.ts` for measuring anchors without drawing.
  - P3 the kit `'o'` mouth is a fixed-size round hole whatever `open` is; scale it with `open` (and clamp to the lip width).

## Hand size record (24 Nov 2026, coordinator; branch claude/hand-size-check-7aa605, uncommitted)

User report (24 Nov 2026): "มือ three ใหญ่มา ใหญ่แบบ ไม่เข้ากับแขน แขนเล็กนิดเดียว" and "อาจจะต้องมี anatomy doc ไว้". Status of the capability: a hand-size check is `missing` (only `tests/zcpaint-costume.test.ts` measures one mitten, the legacy `BODY-ZCP-6H`).

Measured from source at this revision (`node --import tsx`, adult cast, `k = height / 1.75 = 1`, metres):

| Part | Source | Size |
| --- | --- | --- |
| Rig head | `H`, cast.ts | 0.425 |
| Rig arm bone (upper = fore) | `BONE`, cast.ts | 0.26 |
| Painted forearm width: elbow / belly / wrist | `shapedLimb(…, ELBOW_W, 0.044, bulge 0.018)`, cast.ts:711 | 0.066 / 0.078 / 0.044 |
| Open mitten: length / across with thumb | `openHandParts`, draw.ts | 0.128 / 0.096 |
| Five-finger hand at size 1: length / knuckle row / with thenar / wrist | `FSPEC`, `PALM`, hands.ts | 0.137 / 0.065 / 0.0765 / 0.048 |
| Close-shot hand (`MID_HAND_SIZE` 1.5): length / knuckle row / with thenar | mid-hands.ts:105 | 0.205 / 0.098 / 0.115 |
| 3D forearm on a full 3D arm (POV): wrist / elbow diameter per size | `armGroup`, hand3d.tsx (2.35 S, 3.3 S radii) | 0.047 / 0.066 |

Ratios against a real hand (wrist is 0.70–0.75 of palm width, so palm = 1.33–1.43 × wrist: `scripts/edu-series/ep09/hand-proportions.md`, E-grade):

| Ratio | Real | Mitten on rig | POV (3D hand + 3D forearm) | Close shot (`handOnly` 3D hand on the painted arm) |
| --- | --- | --- | --- | --- |
| Palm (knuckle row) : wrist it joins | 1.33–1.43 | 2.2 with the thumb (palm alone not measured) | 1.38 | **2.2** (2.6 with the thenar) |
| Palm : forearm belly | 0.85–1.0 (E, recall) | 1.23 with the thumb | 0.98 (elbow end) | **1.25** (1.47 with the thenar) |
| Hand length : forearm bone | 0.70–0.75 | 0.49 | scene-set | 0.79 |
| Hand length : head | 0.75–0.8 (7.5-head body; E, recall) | 0.30 | n/a | 0.48 |
| Same character, mitten shot -> five-finger shot | 1.0 | — | — | **1.6 × longer** |

**Corrected by the look pass below (Boss, 24 Nov 2026):** the close-shot kit draws the plain capsule arm, wrist 0.056 m with no belly, not the shaped arm (0.044); the close-shot ratios are 1.75 (knuckle row : wrist) and 1.61 (hand : mitten), not 2.2–2.6.

Finding: the 3D hand's own proportions and the POV arm pass. The fault is one joint: the close-shot kit puts a hand scaled 1.5 (`MID_HAND_SIZE`, chosen against the rig's big head) on a painted wrist 0.044 m wide. The palm is 2.2–2.6 × that wrist and wider than the forearm's belly. Shots that use this path: `kit/mid-hands.ts` (34 actions), `edu26/r4-hands.ts`, `edu26/shots/B06-SH03`, `B06-SH04`, `edu33/shots/B07-SH04`. The comment on `MID_HAND_SIZE` ("matches the rig's own hand scale") is not true: the rig's mitten is 0.128 m, the kit hand 0.205 m.

### TL04 (proposed) — `scripts/hand-size.mjs`

Prints one row per cast × hand path (mitten, close shot, POV) with the five ratios above and `PASS`/`FAIL` per HS rule below; `--json` for the test. Needs two exports that are literals today: the painted wrist width (`WRIST_W = 0.044` in cast.ts) and the 3D forearm radii (hand3d.tsx). Then `tests/hand-size.test.ts` asserts the bands for every `PEOPLE` entry and every `MID_ACTIONS` / `POV_ACTIONS` hand. The test lands in the same change as the size fix, since the close-shot path fails HS01 and HS02 today.

### DP06 — .claude/skills/anatomy-check/references/proportions.md: new section `CP-H` hand size (status: proposed)

- Document and anchor: `.claude/skills/anatomy-check/references/proportions.md`, new section after `CP-P` (anchor `cp-h-hand-size`). One home for the numbers; no separate anatomy document, because CP is already the proportion home and AN01/AN02 link into it.
- Evidence: the tables above; the user's report of 24 Nov 2026.
- Proposed text:

  > **CP-H — hand size (Requirement for five-finger hands; Default for mittens).** Measured on the model, not by eye (`scripts/hand-size.mjs`).
  > - **CP-H01 Palm to wrist.** The knuckle row is 1.3–1.6 × the width of the wrist the hand joins, painted or 3D. A hand placed on another renderer's arm (`handOnly`) is measured against that arm.
  > - **CP-H02 Palm to forearm.** The palm with the thenar is no wider than 1.1 × the forearm's widest point.
  > - **CP-H03 Hand to forearm length.** Wrist to middle fingertip is 0.65–0.85 of the forearm bone for a five-finger hand. The mitten keeps its kit size (0.49) as the figure-scale style.
  > - **CP-H04 Hand to head.** A hand at rest is no longer than 0.55 of the rig head (4-head rig) and never larger than the face; a foreshortened hand follows [CP-P09](#cp-p-pose-sheet).
  > - **CP-H05 Across a cut.** The same character's hand in a five-finger shot is at most 1.3 × its mitten length in the neighbouring figure shot, unless the arm is scaled with it (`handScale` widens the wrist).
  > - **CP-H06 Children and elders.** Hand length follows the cast's `armScale`; elder 1.25 ×, pianist 1.2 × of the cast's own adult hand, not of the BOY hand.

- Roles affected: Film (casting line and shot choice), Boss (kit sizes, the script and test), Editor (shots that place a hand).
- Open values: the bands in CP-H01–H05 are first numbers from one measurement and the E-grade recall in the EP09 note. They are fixed after the look pass below.

### DP07 — .claude/skills/anatomy-check/SKILL.md and hand-drawing/SKILL.md (status: proposed)

- `anatomy-check` fault list: add **AN15 Hand size** — "The hand fits the arm it is on: palm 1.3–1.6 × the wrist, no wider than the forearm, and the same size as this character's hand in the neighbouring shots ([CP-H](../../../docs/character-proportion-principles.md#cp-h-hand-size)). Run `scripts/hand-size.mjs` for the shot's cast and hand path; on the frame, compare palm and wrist widths in pixels at the wrist crop." Update the description line (AN01–AN12 -> AN15 where the list is named).
- `hand-drawing` section 4 (scale): one sentence after the Three.js requirement — "Size the hand by [CP-H](…#cp-h-hand-size); the wrist crop of section 8's check also reads palm against wrist."
- Roles affected: Film, Boss, Editor.

### Look pass needed before the bands are fixed (Boss, with the user's pick)

The rule only says the joint must match; which side moves is a look decision. Three candidates, one qa-sheet each on the same 4 `MID_ACTIONS` and one EP26 shot:

1. Smaller hand: `MID_HAND_SIZE` 1.5 -> about 1.1 (palm 0.072, 1.6 × wrist; hand 0.35 head).
2. Thicker painted arm in close shots: forearm and wrist widened with the hand (the `handScale` path already widens the wrist by 0.75 of the hand's scale).
3. Both, meeting in the middle: hand about 1.3, wrist about 0.06.

### Hand size look pass (24 Nov 2026, Boss; same branch, uncommitted)

**Correction to the table above:** the close-shot path does not draw the shaped arm. `paintMidCell` sets no `FigPose.light`, so the figure takes the unshaped arm in `drawFigure` (cast.ts `upper`/`fore` capsules): sleeve 0.08 -> 0.068, forearm 0.066 at the elbow -> **0.056 at the wrist**, no belly (widest = elbow 0.066). The 0.044 wrist is the `InteriorLight.shaped` path, which no close-shot consumer uses (EP26 B06-SH03/SH04, `edu26/r4-hands.ts`, EP33 B07-SH04 checked: none sets `light`). The fault is real but smaller than measured: knuckle row 1.75 × wrist, not 2.2.

**Code (opt-in, defaults unchanged):** `FigPose.armWidth {upper?: [shoulder, elbow]; fore?: [elbow, wrist, belly bulge?]}` (unshaped, non-`toCam` arm only; with a bulge the forearm is a `shapedLimb` peaking 30 % down from the elbow); `placeMidHand(..., size = MID_HAND_SIZE)`; `midCell(..., person, opts: MidCellOpts)`; `HAND_SIZE_ROWS` and `handSizeOpts` in mid-hands.ts (a child's widths × height / 1.75); sheet composition `KIT-HAND-SIZE` (one front cell, 1080 × 1120; camera height and distance × k so a child gets the same thigh-up framing) in hand-kits-sheet.tsx. `MID_HAND_SIZE` stays 1.5. `node scripts/test.mjs tests/hand-kits.test.ts tests/hand-gestures.test.ts tests/arm-depth.test.ts`: 13 tests, 13 pass.

| Row | Code | Wrist / belly (m) | Knuckle : wrist | Thenar : belly | Length : forearm bone | Length : head | 3D length : mitten 0.128 | On screen, idle hand : wrist (px) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 now | size 1.5, arm as is | 0.056 / 0.066 | 1.75 | 1.75 | 0.79 | 0.49 | 1.61 | 45 : 31 = 1.45 |
| 1 smaller hand | size 1.1 | 0.056 / 0.066 | 1.28 | 1.28 | 0.58 | 0.36 | 1.18 | 33 : 31 = 1.06 |
| 2 thicker arm | size 1.5; upper 0.112 -> 0.097, fore 0.095 -> 0.067 + 0.022 | 0.067 / 0.109 | 1.46 | 1.06 | 0.79 | 0.49 | 1.61 | 45 : 41 = 1.10 |
| 3 middle | size 1.3; upper 0.094 -> 0.083, fore 0.081 -> 0.060 + 0.018 | 0.060 / 0.093 | 1.41 | 1.07 | 0.69 | 0.42 | 1.39 | 39 : 35 = 1.11 |

Adult `man-crop` (k 1.006, head 0.425, bone 0.26). Child `boy-school` (k 0.743, head 0.383, bone 0.195; rows 2–3 widths × k): row 0 knuckle : wrist 1.29, length : head 0.40, length : mitten 1.20; row 1 0.95 / 0.29 / 0.88; row 2 1.46 / 0.40 / 1.20 (wrist 0.050, thinner than row 0's 0.056); row 3 1.41 / 0.35 / 1.03. Model ratios use the per-size constants of the table above (length 0.137, knuckle 0.065, thenar 0.0765 × size × k). The on-screen column is a skin-run scan of the idle right hand (crop 330,620 240 × 400): a hand hanging at rest shows its edge, so its screen width reads about the wrist width even when the knuckle row is 1.75 × it; the size fault reads in the hand's length and in the raised and pointing hands.

Sheets (left under `out/`, not archived; regenerate with `KIT-HAND-SIZE`): `out/hand-size-look/sheet-adult.png` (rows 0–3 × idle, wave, hold-cup, point-side), `out/hand-size-look/sheet-child.png` (rows 0–3 × idle, wave), wrist crop `out/hand-size-look/wrist-crops-idle.png` (rows 0–3 left to right, idle, ×1.5), cells `out/hand-size-look/<cast>_<row>_<action>.png`.

Look read: row 0 hands are long paddles on a straight tube forearm; row 1 joins the wrist cleanly but the hand reads child-sized next to the big head (0.36 head) and the cup grip nearly hides it; row 2 fits the hand but the arm turns heavy, the forearm belly as wide as the sleeve; row 3 gives the forearm a belly that tapers into a wrist the hand clearly belongs to, with the sleeve only a little fuller. On the child, row 0 is already close to the band (1.29) and row 1 shrinks the hand too far.

**Recommendation: row 3 (middle), adults only; children keep their arm and take hand 1.3 × k.** It is the only row inside every proposed CP-H band at once (knuckle 1.41 × wrist, thenar 1.07 × belly, length 0.69 bone, 0.42 head) while the arm still reads as this rig's slim arm, and it cuts the mitten-to-five-finger jump from 1.6 to 1.4 (CP-H05 at 1.3 would still fail, so that band or the mitten needs the user's word).

Open: (1) does the wider arm apply only in close shots (`armWidth` from the close-shot kit) or rig-wide, which would also change full-figure shots next to them; (2) CP-H05 band 1.3 vs row 3's 1.39; (3) for the child, keep `armWidth` off (wrist 0.056 with hand 1.3 × k = 1.12, under band) or scale it (0.045, thin); the sheet shows the scaled version.

anatomy check: KIT-HAND-SIZE man-crop: reads as a man standing arms down / waving / holding a mug / pointing to his side; AN02–AN14 ok; AN01 open: hand size is the subject of this pass (row 0 fails the proposed CP-H, rows 2–3 pass); sheet out/hand-size-look/sheet-adult.png
anatomy check: KIT-HAND-SIZE boy-school: reads as a schoolboy standing arms down / waving; AN02–AN14 ok; AN01 open: row 1 hand undersized for the child (0.95 × wrist); sheet out/hand-size-look/sheet-child.png
arm check: man-crop, boy-school right and left: attached ok (wrist crop out/hand-size-look/wrist-crops-idle.png; arm lengths are the unchanged `placeMidHand` IK, not re-measured)

### Hand size decision (user, 24 Nov 2026; coordinator record)

- Shown: `out/hand-size-look/sheet-adult.png`, `wrist-crops-idle.png`, `sheet-child.png` (rows 0–3).
- User pick (structured question): **"แถว 1 มือเล็กลง"** — close-shot five-finger hand at size 1.1, painted arm unchanged. Arm scope answer "เฉพาะช็อตใกล้" has no effect under row 1 (no arm change).
- Not applied yet: `MID_HAND_SIZE` is still 1.5. The opt-in `FigPose.armWidth` and `KIT-HAND-SIZE` from the look pass stay uncommitted pending the apply decision.
- Consequences for DP06 (bands follow the picked look, adult row 1: knuckle : wrist 1.28, length : bone 0.58, length : head 0.36, hand : mitten 1.18): CP-H01 band 1.2–1.6 against the plain arm's 0.056 m wrist; CP-H03 lower bound 0.55; CP-H04 and CP-H05 hold as drafted.
- Open: the child. Row 1 scaled by `k` gives a child knuckle : wrist of 0.95 (hand narrower than the wrist); row 0 for the child was 1.29. The child hand needs its own size (not `1.1 × k`) or a thinner child wrist; one more child sheet decides it.
- Open: grips and props at size 1.1 (the mug nearly hides the hand in `hold-cup`); `tests/hand-kits.test.ts` contact tests must be re-run and the prop actions re-viewed when the size is applied.

### Hand size distance stills (24 Nov 2026, Boss apply)

- Sheets (`out/hand-size-look/`, not archived): `sheet-distance-wave.png`, `sheet-distance-hold-cup.png`; cells `man-crop_<row>_<action>_d<m>.png`. `man-crop` front, rows A "now" hand 1.5 and B "picked" hand 1.1 (`smaller-hand`), painted arm unchanged (wrist 0.056 m), camera 1.5 / 0.5 / 0.3 m. Code: opt-in `dist` prop on `KIT-HAND-SIZE` (hand-kits-sheet.tsx; absent = the 1.3 m framing). 1.5 m keeps the face; 0.5 m and 0.3 m aim just past the wrist toward the hand (0.5 m keeps one eye and the mouth in `wave`).
- Renderer: the kit prescribes the 3D five-finger hand for every distance here (hand-drawing section 4: close shot and closer; 1.5 m is the edge of the mitten range but the kit cell is five-finger), so one hand type throughout.
- `hold-cup` puts the wrist 0.3 m in front of the body, so a lens 0.3 m or 0.5 m from the body sits in the hand (0.5 m: the fist fills the frame; 0.3 m: the projection of the arm fails, capsule null). Those two cells measure the distance from the wrist (lens 0.8 m and 0.6 m from the body), labelled "(from the wrist)".
- Measured on the frames, wave (horizontal skin runs; palm = widest run with the thumb still separate, wrist = forearm run, tilt-corrected; about +-10 %): palm : wrist A 1.5 m 58 : 28 = 2.07, 0.5 m 226 : 83 = 2.7, 0.3 m 480 : 142 = 3.4; B 43 : 28 = 1.54, 155 : 83 = 1.87, 327 : 142 = 2.3. Hand length : face height at 1.5 m: A 115 : 140 = 0.82, B 83 : 140 = 0.59. Model 1.75 / 1.28 holds only at 1.5 m: the hand is nearer the lens than its wrist and the forearm falls away, so the ratio grows as the camera closes (B at 0.3 m is still A at 1.5 m). `hold-cup`: wrist hidden behind the fist, palm : wrist n/a.
- Close up, B: no seam at the wrist (hand mesh and painted forearm join with no step at 0.3 m); the ink hull is about 5 px at 0.3 m against a hairline painted forearm and a hairline face outline, so the hand looks outlined and the arm and face do not; A shows the same. A at 0.3 m clips the fingertips at the top; B fits. Row A at 0.5 m and 0.3 m: the palm is wider than the face is deep, the hand reads as a mask over the face; B does not.
- `hold-cup` B at 0.3 m: the mug is larger than the hand's reach (fingers wrap about half of it), at 1.5 m it reads right.
anatomy check: KIT-HAND-SIZE man-crop wave / hold-cup at 1.5, 0.5, 0.3 m: reads as a man waving / holding a mug; AN02-AN14 ok; AN01 open: palm : wrist grows with closeness (see numbers), user to judge; sheets out/hand-size-look/sheet-distance-wave.png, sheet-distance-hold-cup.png
arm check: man-crop right arm, attached ok at all three distances (no wrist seam)

### Hand size apply (24 Nov 2026, Boss)

Branch `claude/hand-size-check-7aa605`, uncommitted. Applies the user's pick (row 1, "ยืนยัน 1.1").

**What changed**
- `src/painted/kit/mid-hands.ts`: `MID_HAND_SIZE` 1.5 -> **1.1**, comment rewritten (measured ratios, user pick and date). The hand now scales with the arm it joins, `size x armScale`, not `size x height / 1.75`: every adult shares one painted arm (`BONE` 0.26, `PLAIN_ARM`), so a height-scaled hand put 8 of the 15 adult casts (women, elders, k 0.87–0.95) under the wrist band (`woman-elder` knuckle : wrist 1.11, hand : bone 0.50). Adults now all measure the same; children take 1.1 x `armScale` (0.825 for `boy-school`, was 0.817 with k). Arm placement offsets (`w`) still scale with k. `placeMidHand(..., size)` kept (a shot can pin an older size). New opt-in `MidProp.scale` (frame-axis length, both engines); `hold-cup` mug at 0.8 with grip radius 0.032.
- `src/painted/kit/cast.ts`: look-pass `FigPose.armWidth` removed (WP02); exported `PLAIN_ARM {shoulder 0.08, elbow 0.068, foreElbow 0.066, wrist 0.056}` used by `drawFigure` (same numbers, no visual change); opt-in `FigPose.foreScale` (forearm elbow and wrist width multiplier, unshaped non-`toCam` arm; child candidate c; no default user).
- `src/painted/kit/hand-kits-sheet.tsx`: `KIT-HAND-SIZE` kept as the size check cell; `HAND_SIZE_ROWS` / `handSizeOpts` removed; props `size` (before the arm scale, default `MID_HAND_SIZE`), `foreScale`, `label`, `dist`.
- New: `src/painted/kit/hand-size.ts` (`handDims` from `macroSkeleton` on a flat hand, `mittenDims` from `openHandParts`, `measureHand`, `HAND_SIZE_BANDS`, `sizeForKnuckleWrist`), `scripts/hand-size.mjs` (TL04), `tests/hand-size.test.ts`; `docs/context-map.md` hand-kits entry.

**Numbers** (`node scripts/hand-size.mjs`, log `out/logs/hand-size.txt`). Model at size 1: length 13.7 cm, knuckle row 6.5 cm, thenar 7.65 cm (test asserts). Every adult, close path at 1.1: knuckle : wrist **1.28**, thenar : forearm widest (0.066, the plain arm has no belly) **1.27**, hand : bone **0.58**, hand : head **0.35**, hand : mitten (0.129) **1.18**: all PASS. Bands asserted: knuckle : wrist 1.2–1.6, thenar : forearm 0–1.35 (measured 1.27 + margin; the brief's 1.5 was loose), hand : bone 0.55–0.85, hand : head ≤ 0.55, hand : mitten ≤ 1.3. Mitten rows (style, not banded): across : wrist 1.72, across : forearm 1.46, length : bone 0.49 (adult) / 0.66 (child). Children (printed, not asserted): `boy-school` 0.96 / 0.96 / 0.58 / 0.30 / 0.88, `girl-school` 0.92 / 0.92 / 0.58 / 0.28 / 0.85. POV path not measured by the script (first-person, not a cast; 1.38 in the record above).

**Shots that change on a re-render** (no shot passes a size; every call takes the default; nothing re-rendered or edited):
- EDU-EP26 (delivery MP4 in `publish/edu/EDU/EDU-EP26-SHORT/`, W8.3 not posted), all through `edu26/r4-hands.ts` `rigHands` -> `placeMidHand`: 3D hand 0.73 x smaller in B02-SH04, B05-SH01, B06-SH02, B06-SH03, B06-SH04, cover-shots CAM1 and the r4-looks KP/palace look cells; `put` hands (pinch, point, palm) also move the wrist toward the target, so the painted forearm shifts there and in B03-SH02 (`lf05Marcus` palm on the wall, painted arm only). `HANG` hands (`w` wrist) keep their arm. B04-SH01 uses only `bodyFacing`: unchanged.
- EDU-EP33 B07-SH04 (delivery MP4 published, W8.3 not posted): the owner's `point` hand (indexTip `put`) 0.73 x smaller, wrist and forearm shift.
- To keep a delivered look on a later re-render: pass `1.5 * k / (armScale ?? 1)`, i.e. about `1.5 * height / 1.75` for an adult, as the 5th argument at `r4-hands.ts:42` and `B07-SH04.ts:35` (k-scaled before this change). Not applied: neither is recorded posted.

**Props at 1.1** (sheet of all 34 actions viewed; before/after crops at 0.5 m): `hold-cup` fixed (mug 0.8: fingers wrap it, thumb over the rim, at 1.3 m, 0.5 m and 0.3 m). Read as fitting at 1.1 and left as they are: `hold-book` (15 x 21 cm book against a 15 cm hand reads right), `hold-money`, `phone-call`, `offer-apple` (apple mostly behind the cupped fingers, top shows; same at 1.5). Open: `phone-look` — the phone is nearly hidden behind the hand at both 1.5 and 1.1 (pre-existing staging, not size: phone faces the man and the hand back covers it); crop `out/hand-size-apply/props/phone-look_after.png`.

**Child candidates** (`boy-school`, idle / wave / hold-cup with the fixed mug):
| | Code | knuckle : wrist | thenar : forearm | hand : bone | hand : head | hand : mitten |
| --- | --- | --- | --- | --- | --- | --- |
| a | hand 1.1 x armScale = 0.83, arm as is | 0.96 | 0.96 | 0.58 | 0.30 | 0.88 |
| b | hand 1.10 absolute (`size` 1.465 before armScale; `sizeForKnuckleWrist(1.28)`) | 1.28 | 1.27 | 0.77 | 0.39 | 1.17 |
| c | hand 0.83, `foreScale` 0.75 (armScale; wrist 0.042, forearm 0.0495) | 1.28 | 1.27 | 0.58 | 0.30 | 0.88 |
Look read: a — palm the width of the wrist, the hand reads as a stub on a tube; b — an adult's hand on a child, palm wider than the face's eye spacing in the wave; c — same proportions as the adult close shot, the forearm visibly slimmer than the sleeve, reads as a child's arm. **Recommendation: c** (child forearm narrowed by `armScale`; only candidate inside every band with the child's small hand). Not made the default: needs the user's pick; applying it means `foreScale = armScale` from the close-shot kit (or rig-wide, which would also thin child arms in full-figure shots — a second question).

**Sheets** (`out/hand-size-apply/`, not archived): adult 34 actions at 1.1 `sheet-mid-1.1.png` (cells `mid-1.1/<action>.png`), adult wrist crops idle / wave / point-side `wrist-crops-adult.png`, props before/after `sheet-props-before-after.png` (cells `props/<action>_before|after.png`), mug fix `sheet-cup-fix.png` and `cup-fixed-d0.3-540.png`, child `sheet-child-candidates.png` and `wrist-crops-child.png` (cells `child/<a|b|c>_<action>.png`).

**Checks**: `node scripts/test.mjs tests/hand-size.test.ts tests/hand-kits.test.ts tests/hand-gestures.test.ts tests/arm-depth.test.ts`: 15/15 pass. `npm test`: 404 tests, 400 pass, 4 fail — `loudness`, `new-shot`, `render-inputs`, `segments`, all `fs.globSync is not a function` on this machine's Node v20.19.4 (needs Node 22; unrelated to this change). `python3 -I scripts/context-map.py`: 0 problems, 577 modules, 0 uncovered. `tsc`: no error in touched files (8 pre-existing in tests).

anatomy check: KIT-MID-HANDS man-crop, 34 actions front and back at hand 1.1: reads as each action's verb (waving, pointing up/side/down/at camera, holding cup/book/note/apple/phone, clasped, crossed, shrug, wai…); AN01 ok (hand 0.58 bone, 0.35 head, knuckle 1.28 x wrist); AN02–AN14 as in the kit's prior check, unchanged (placement code untouched); AN07 ok after the mug fix, open for `phone-look` (phone hidden behind the hand, pre-existing); sheet out/hand-size-apply/sheet-mid-1.1.png
anatomy check: KIT-HAND-SIZE boy-school idle / wave / hold-cup, candidates a, b, c: reads as a schoolboy standing / waving / holding a mug; AN02–AN14 ok; AN01 open: child hand size is the user's pick (a 0.96 x wrist, b adult-size hand, c in band); sheet out/hand-size-apply/sheet-child-candidates.png
arm check: man-crop right arm idle, wave, point-side at 1.1: attached ok, no step at the wrist (crop out/hand-size-apply/wrist-crops-adult.png); boy-school a, b, c idle and wave: attached ok (out/hand-size-apply/wrist-crops-child.png); arm lengths from the unchanged `placeMidHand` IK, not re-measured.

Open: (1) child hand: pick a, b or c (Boss recommends c) and the scope of `foreScale` (close shots only or rig-wide); then children join the test. (2) Confirm the arm-scale rule (hand follows `armScale`, not height) — it changes the shorter adults' close-shot hands from the look-pass numbers (women and elders get the man's 1.1 hand, about 5–13 % larger than 1.1 x k). (3) Pin EP26 / EP33 at their old size before any re-render? (4) `phone-look` staging. (5) DP06 bands: the asserted thenar band is 1.35, not the drafted 1.1 (CP-H02) or the brief's 1.5; DP06 text needs the user's review with these numbers. (6) POV path in TL04.


### Hand size decisions 2 (user, 24 Nov 2026; coordinator for Boss, AI02)

Shown: `out/hand-size-apply/sheet-mid-1.1.png`, `sheet-child-candidates.png`, `sheet-cup-fix.png`, and the distance sheets `out/hand-size-look/sheet-distance-{wave,hold-cup}.png`. Answers (structured questions):

- Size after the 1.5 / 0.5 / 0.3 m stills: **"ยืนยัน 1.1"**.
- Child: **"c แขนเด็กเรียวลง"**, close shots only. Applied: `midCell` sets `foreScale` to the cast's `armScale` by default; `measureHand` measures the close path on that forearm; `tests/hand-size.test.ts` now asserts every cast, children included (boy-school 1.28 / 1.27 / 0.58 / 0.30 / 0.88, girl-school 1.28 / 1.28 / 0.58 / 0.28 / 0.85). A shot that calls `placeMidHand` and paints its own figure sets `FigPose.foreScale` itself.
- EP26 / EP33: **"ล็อกขนาดเดิม 1.5"**. Applied at `src/painted/edu26/r4-hands.ts` (`rigHands`) and `src/painted/edu33/shots/B07-SH04.ts`: size argument `1.5 × height / 1.75 / armScale`, which is the delivered absolute size. Not re-rendered.
- Hand follows `armScale`, not height: **"คงไว้"**.
- Checks: hand tests 15/15; `edu26-talk`, `edu33-guilt`, `people` tests pass (log `out/logs/ep-tests.txt`). The child default was not re-rendered after the change; candidate c's stills use the same `foreScale` 0.75 through the same code path.
- Still open: `phone-look` staging (phone hidden behind the hand, pre-existing); outline weight of the 3D hand against the painted arm at 0.5 m and closer; POV path not in `scripts/hand-size.mjs`; DP06 / DP07 text awaits review with the applied numbers (thenar band asserted at 1.35; children on the narrowed forearm; hand scales with `armScale`).

## Standing profile drinking action (27 Nov 2026)

- Entry: `drinkGlassAt` from [drink-glass.ts](../../src/painted/kit/drink-glass.ts). Reviewed from the worktree based on `ac587ec7`, through the standalone [example composition](../../src/painted/kit/drink-glass-sheet.tsx). The cast stands with its weight on both feet and the far arm hanging. The near hand reaches for the glass at tabletop height, grips its side, raises it to the lips, returns it to its original spot, and releases. The figure looks at the glass.
- `KIT-DRINK-RIGHT`: `man-parted`, right hand, screen right, 0.88 m top. `KIT-DRINK-LEFT`: `woman-tied`, left hand, screen left, 0.84 m top. Fixed camera at 1.47 m, 24 fps, 3 s. Visible lead height from the head-top and crop anchors: 1774 px and 1503 px, respectively, in a 1920 px frame. The test framing crops out both feet.
- Read from the sheets: the near shoulder leads to a bending elbow, the wrist stays attached, and the glass moves with the hand. The glass starts and finishes on the tabletop and meets the lips at f033. The far arm stays down along the body. The working hand shows its back, fingers along the glass and thumb above them in the grip. Thumb check: right: up ok, left: up ok at grip/sip/return. At rest the thumbs lie on the forward edge.
- Checked 24 stills per profile (f000–f072, at intervals of up to 4 frames plus contact beats) and inspected the two lip contact frames at 540 px. The standalone staging uses a light backdrop. Default caption-band luma checks at f033 read mean 0.750 / 0.745 and p95 0.904 / 0.904, above the dark-background thresholds. The samples carry no captions. File: `library/pose-reference/drink-glass/v1/KIT-DRINK-contact-sheet.png` in the asset store. Top row right, bottom row left, f000 / f018 / f033 / f056 / f072 in each row.
- The contact test samples 101 points per profile. It checks the rendered rig's wrist and shoulder anchors against projection, both 0.26 m arm bones, grip position, rim contact, and stationary base on the table. The left case also uses a yawed camera and a four-second duration. Runtime evidence covers the two standalone compositions. An episode integration, Studio playback, and full-length video playback were outside this preset check.

### Profile arm correction (27 Nov 2026)

- The round shape at the man's jacket hem was the far hand drawn in front of the trouser leg. The action now uses the profile rig's `farArmUnder` layer order. Verified the full silhouette and the hem crop at f033.
- The woman's working forearm bent back from a forward elbow at rest. The wrist now settles below and slightly ahead of the elbow, with a 9.3-degree projected forearm angle from vertical at f072 (man: 9.3 degrees). Both samples show the back of the active hand, fingers down, thumb at the forward edge at rest. The two 0.26 m bone lengths and all three glass contacts pass the same runtime test.
- Reviewed 11 new stills per profile at f000 / f004 / f008 / f012 / f018 / f033 / f056 / f060 / f064 / f068 / f072. Use the revised comparison in the asset store at `library/pose-reference/drink-glass/v2/KIT-DRINK-contact-sheet.png`.
- User visual verdict, 27 Nov 2026: “ผ่าน” for the revised v2 contact sheet, covering the far-hand layering and the resting forearm on both profiles.

## Standing profile phone action (28 Nov 2026)

- `pick-up-check-put-down-phone` runs through [check-phone.ts](../../src/painted/kit/check-phone.ts) in the standalone [example compositions](../../src/painted/kit/check-phone-sheet.tsx). The body is balanced on both feet. The near hand takes the short end over the table edge, lifts and cants the phone toward the eye, and replaces it screen-up. The far arm hangs behind the trouser or skirt silhouette. The tabletop is perpendicular to `contacts.tableInward` at `contacts.tableEdge`.
- `KIT-PHONE-RIGHT`: `man-parted`, right hand, 0.89 m tabletop. `KIT-PHONE-LEFT`: `woman-tied`, left hand, 0.85 m tabletop. Fixed camera at 1.47 m, 24 fps, 3.4 s action. Visible lead minima 1761 / 1491 px on 1920 px slides. Feet are outside the close frame.
- Read from the renders: the shoulder and elbow lead into the grip, the phone rises with the hand and the display faces the actor. The phone lies flat again before fingers release. The active forearm hangs nearly vertically at both ends. Thumb check: the back of the hand shows at rest, fingers down, thumb forward (right hand screen right, left hand screen left). At f020/f065 the hand is edge-on and thumb forward. At f036 both edge-on thumbs are above the grip, matching the screen read. The maximum sampled angle between forearm and hand forward vectors is 58.1° / 54.7°.
- Inspected 28 stills for each profile, f000–f082, up to 4 frames apart, plus pickup, read and return details. The no-caption sample's f036 caption-band means were 0.745 / 0.746 and p95 was 0.904 for both, above the dark-background thresholds. Store sheet: `library/pose-reference/check-phone/v1/KIT-PHONE-contact-sheet.png` (top row right, bottom row left, f000 / f020 / f036 / f065 / f082).
- The contact test samples 101 points per profile. It compares the painted and 3D wrists, arm lengths, finger joint clearance at the table edge, the fixed handset offset in the grip, the direction of the screen toward the eye, and the flat return. The left test adds camera yaw and a four-second duration. The evidence covers these standalone comps and sampled stills.

### Phone silhouette and grip correction (28 Nov 2026)

- User noted that v1 read as a pen and the grip looked too clenched. The prop now uses the full 72 × 150 mm kit handset. In the reading hold, the phone moves farther into the shot and turns toward the camera while the screen still faces the character. The working hand is 5.5% larger and the fingertips open around the edge.
- At f036, projected handset widths across the center are 43 px (right hand) and 48 px (left hand), on the 1080 px examples. Both thumbs are above the grip with the palm side visible. At pickup and return, the hand shows its edge and the thumb points forward. At rest the fingers point down, the back of the hand shows, and the thumb points forward. Rechecked 28 frames per side. Minimum lead heights remain 1761 / 1491 px. Caption-band means at f036 are 0.752 / 0.740 with p95 of 0.904 on both light, caption-free samples.
- The contact test still checks the fixed grip, wrist angle and tabletop clearance. It now also requires at least 35 px of projected handset width in the two tested camera setups. Revised images are in `library/pose-reference/check-phone/v2/` as `KIT-PHONE-contact-sheet.png` and `KIT-PHONE-read-detail.png`.
- User visual verdict, 28 Nov 2026: “ผ่าน” for the v2 reading frame with the wider handset and more open grip.

## Two-person profile phone handoff (28 Nov 2026)

- `give-receive-phone` runs through [pass-phone.ts](../../src/painted/kit/pass-phone.ts) in the standalone [example compositions](../../src/painted/kit/pass-phone-sheet.tsx). The giver and receiver stand on both feet, free arms hanging behind their silhouettes, and watch the handset. The near hands take opposite short ends, with grip targets 142 mm apart on one full-size kit phone.
- `KIT-PASS-PHONE-RIGHT`: `man-parted` RIGHT to `woman-tied` LEFT. `KIT-PASS-PHONE-LEFT`: `woman-tied` LEFT to `man-parted` RIGHT. Fixed camera at 1.48 m, 24 fps, 3.2 s, ground spacing 1.12 m. Minimum visible figure heights in the 1920 px frame are 1253 px for the man and 1081 px for the woman. Both sets of feet stay planted at the same ground points.
- Read from the sheets: the giver extends toward center, the receiver reaches and closes on the other end, both share a stationary phone, and the receiver carries it away after the giver opens. The phone is fixed from 37% through 59% of the shot. Both grips are closed from 49% to 53%, crossing ownership at 51%. At f040 the giver shows the back of the hand and thumb up, the receiver shows the palm and thumb down. At the unoccupied rest ends the visible hands show their backs, fingers down and thumbs forward. Maximum measured forearm-to-hand angles are 31.7° and 68.0° in the rightward sample, 44.2° and 35.4° in the leftward sample.
- Inspected 29 stills per direction from f000 to f077, at most 4 frames apart plus the contact frames. The two f040 close crops show wrists continuing from their sleeves and the two holds on the same phone. Caption-band luma means at f040 are 0.722 / 0.721, p95 0.904 for both, above the dark-background thresholds on these light, caption-free samples. Store directory `library/pose-reference/pass-phone/v1/` contains the contact sheet (top row rightward, lower row leftward, f000 / f029 / f040 / f048 / f077) and the two-panel f040 grip detail.
- The test samples 101 points per direction, checks both wrist contacts against the painted rig, arm length and bend limits, receiver contact before release, two closed grips when ownership changes, and prop continuity. Leftward coverage also uses a yawed camera and four-second duration. The evidence covers the standalone compositions and sampled stills.

### Handoff finger clearance correction (28 Nov 2026)

- The v1 center-point pinch let finger segments cross the handset. V2 fits each grip to the outside of the 72 × 150 × 8 mm body. The thumb and index approach opposite faces while the other digits curl away from the slab. The receiver comes in from beyond the short edge and the giver backs out before dropping the arm.
- Rechecked 29 frames per direction, including the f040 close crops. The giver shows the back of the hand and thumb up. The receiver shows the palm and thumb down. Both thumb and index tip surfaces are within 0.5 mm of the handset body at f040, accounting for the rendered joint radii and excluding the ink hull. Hand and sleeve joins stay connected; minimum lead heights remain 1253 / 1081 px. The f040 caption-band means are 0.731 / 0.740, p95 is 0.904, on the light caption-free samples.
- The revised test samples 201 times per direction and 11 positions along each finger segment, comparing each capsule radius to its distance from the handset box. It found no sampled overlap and confirms opposite-face contact during each hold. Revised renders are in `library/pose-reference/pass-phone/v2/`.
- User visual verdict, 28 Nov 2026: “โอเคละ” for the handoff v2 finger clearance fix.

### Profile chest contour (28 Nov 2026)

- The abrupt angle came from the straight segments that carried the shirt front and jacket from shoulder through chest to hem. `FigPose.roundedProfileChest` uses continuous curves in the profile garment contour, keeping the hem and the rig's shoulder joint in place. The three action presets request it. Other callers retain their authored contours until they opt in.
- Compared matched f000 upper-body crops from `KIT-PHONE-RIGHT` and `KIT-PHONE-LEFT`; the shirt panel and jacket opening now turn gradually into the side silhouette. Checked five stills per side in each of `KIT-DRINK`, `KIT-PHONE`, and `KIT-PASS-PHONE`, including the hold and withdrawal. Lead heights come from the same head and ground anchors: 1774/1503 px for Drink, 1761/1491 px minima for Phone, and 1253/1081 px for Pass. In these caption-free samples, f036 Phone band means were 0.748/0.739 and f040 Pass right was 0.729; p95 was 0.904 for all.
- Store: `library/pose-reference/profile-chest/v1/`. The before/after crop shows man before/after followed by woman before/after. The action sheet shows drink, check phone and pass phone from top to bottom.
- User visual verdict, 28 Nov 2026: “โอเคผ่าน” for the rounded profile chest before/after comparison.
