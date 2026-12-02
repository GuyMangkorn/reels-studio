# EDU-EP56-LONG — W5.2 Boss batch A5, creatures C04 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md) "Boss batches" A5, "Projection", "Cast and continuity"), `EDU-EP56-BRIEF-R2` ([film-brief.md](../long/film-brief.md) B56-06, "SET02 COLUMN", "Light arc" Z4, "Scale baseline"), shot sheets C04-S02-SH01/SH02/SH04, C04-S03-SH03/SH04, C04-S04-SH01/SH04, [A0 notes](boss-w5-2-a0.md), [user-taste](../../../../docs/user-taste.md) (UT02, UT03, UT10, UT11). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Not committed (brief). Only `src/painted/edu56/creatures-c04.ts` and this note edited.

## References filed first (UT10, AQ06)

Store `projects/edu/EDU/references/edu56/`, each with a `.json` sidecar (source, author, licence, purpose, limitations):

| ID | File | Source / licence | Used for |
| --- | --- | --- | --- |
| `sperm-whale` | `2026-11-30_a5-sperm-whale.jpg` | Wikimedia Commons "Mother and baby sperm whale", G. Barathieu, CC BY-SA 2.0 | box head (a third of the body), underslung narrow jaw, paddle flippers, hump and knuckles, notched flukes, wrinkled slate skin with pale scars |
| `anglerfish-ceratias` | `2026-11-30_a5-anglerfish-ceratias.jpg` | Commons "Ceratias holboelli", public-domain plate | round dark body, steep fanged mouth, long rod with bulb lure, long-rayed fan tail |
| `anglerfish-cryptopsaras-male` | `2026-11-30_a5-anglerfish-cryptopsaras-male.jpg` | Commons "Cryptopsaras couesii3", R. Mintern, public domain | fused dwarf male hanging by the snout (F009: he stays visible), warts before the dorsal fin |

## Exported API (`src/painted/edu56/creatures-c04.ts`) for G07 / G08

All pure functions of world position and `t` (seek-safe); draw with the shot's own `YCam` (`SET02.*` or a `mixYCam`/`camLine` of it).

- `WHALE_LEN` (13). `paintSpermWhale(p, c, at, o)`: `at` = snout tip (world m). `o`: `t` (s, fluke stroke), `heading` (deg, 0 = toward +x, 180 = toward −x, 90 = toward +z/the lens), `pitch`, `roll`, `len`, `stroke` (default 0.05), `rate` (0.22 strokes/s), `lamp` (world V3, e.g. `LAMP`; `null` = unlit), `reach` (3), `fog` (water colour, default `#070a12`) and `fogDist` (m, default 14), `rim` (outline colour), `S` seed (default 57400). 3D ring mesh (36 stations × 22), back-face culled, flat-shaded far→near, lamp light = wrap × the brief falloff (25 % at `reach`), squid scars, trunk creases, jaw with pale lip (shown only when the lens sees the underside), flippers, notched flukes with their own pitch swing. Returns `{snout, flukes, bbox, quads, lampK, headPx}`.
- `whalePoint(at, s, o, up?, right?)`: world point on the spine at station `s` (0 snout … 1 fluke notch) for planning a camera or a lamp hit.
- `ANGLER_LEN` (0.20), `MALE_LEN` (0.02), `MALE_K` (0.12, drawn male/female), `LURE_COL` (`#cfe8ff`), `MALE_ANCHORS` (8 belly points; index 0 = the first male of C04-S04-SH01).
- `paintAnglerfish(p, c, at, len?, o)`: side-view painted card at body centre `at`. `o`: `dir` (±1, nose screen-right/left), `side` (turn squash 1 … 0.4; flip `dir` at mid-turn), `ang` (tilt rad), `t`, `jaw` (0 closed … 1 wide, ~60°), `swing` (−1…1 extra rod swing), `males` (count, or per-male pop array), `maleK`, `lit` (0…1 warm lamp side; also lights the fangs), `glow` (lure 0…1), `S` (default 57800). Returns `{lure, lurePx, mouth, eye, males, px}`.
- `malePop(f, i, f0, step = 6, dur = 5)`: pop scale of male `i` (1-based after the first) with a 1.25 overshoot. C04-S04-SH04: `males: [1, ...[1..7].map(i => malePop(f, i, 4, 6))]` gives male 2 at f4 and males 3–8 every 6 frames (all on by f40).

Draw order in a shot (what the bench uses): water → far unlit whale (C04-S02-SH01) → lamp pool + lit particles → whale inside the pool (SH02, SH04) → `paintBubbleBack` → Jo → anglerfish when it is between the lens and the glass (z > 1.2 in A/C) → cup + `paintBubbleFront`. An anglerfish behind the bubble goes before `paintBubbleBack`.

## Bench (scratch, not shipped)

`out/edu56/a5-bench/bench.tsx` (cache only; text, not archived: copy it before the worktree goes), stills on one Chrome: `printf 'A5-W-SH02 100 out/...png\n' | node scripts/stills.mjs out/edu56/a5-bench/bench.tsx --gl=angle`. Anchors logged as `LOOK56A5 <id> f<n> {...}` (`out/logs/a5-bench-v4.log`). Staging used, for G to start from:

| Bench | Camera | Creature |
| --- | --- | --- |
| A5-W-SH01 | SET02-B truck x 2.20→2.00 | whale snout `[-4 + 1.6t, -0.6, -11]`, heading 0, `lamp: null`, fog `#0b111d`/30, rim `#26324a`; drawn before the lamp pool |
| A5-W-SH02 | SET02-HL, truck x 0.4→−0.4 from f60 | snout `[3.2 − 2.0t, 2.75, 0]`, heading 180, roll −20, `lamp: LAMP`, fog 16 (belly 1.45 m over the bubble's top, crossing the frame right → left) |
| A5-W-SH04 | SET02-B dolly z 9.0→9.4 | snout `[-8.5 − 1.4t, 1.4, -3.2]`, heading 180, pitch 4, stroke 0.07 (tail leaves the pool across the bubble) |
| A5-A-SH03 | SET02-C push z 2.55→2.35 | `[0.05, 0.62, 1.38]`, dir −1, `jaw: io((f − 84)/28)` (wide at f112), swing fading out by f110, lit 0.8 |
| A5-A-SH401 | SET02-C truck x −0.20→0.40 | `[0.1, 0.68, 1.75]`, dir −1, males 1, lit 0.7 |
| A5-A-SH404 | SET02-B push z 9.0→8.0 | `[2.75, 0.05, 6.75]`, turn over f0–10 (`side = |cos(πu)|`, dir flips at mid), males via `malePop` |

## Measured (bench v4, 1920 × 1080)

- Whale SH01 (far, unlit): head 166 px tall at z −11, whole body ~840 px long, y 495–665: above the caption band.
- Whale SH02 (HL): head 251–441 px across the pass; body band spans the full width at y 160–562 (f100: bbox x 232–2500); `lampK` 0.19 (f0) → 0.79 (f100): the underside warms as it crosses the lamp. Clear of the band (bottom ≤ 562).
- Whale SH04: body y 262–592; fluke stroke reads as an up–down arc across f0–f116.
- Anglerfish SH03: 222 → 252 px long (lure 9–10 px radius); SH401: 325 px, the first male about 39 px long; SH404 (B at 1.25 m): about 160 px, males about 19 px each.

## Visual check (sheets viewed)

- `out/edu56/a5-bench/sheet-v4-whale-sh02.png` (SH02 f0, 11, 30, 60, 90, 120, 150, 191), `sheet-v4-whale-sh01-sh04.png` (SH01 f0–108 every 30, SH04 f0–116 every 15), `sheet-v4-angler.png` (SH03 f0, 84–112 every 6, 179; SH401 f0, 143, 235; SH404 f0–46 every 4–6, f100; tiles cropped around the fish), `contact-v4.png` (SH03 f112 jaws wide and SH401 f143 first male, native pixels). Store copies: `projects/edu/EDU/previews/sheet-v4-whale-sh02.png`, `sheet-v4-whale-sh01-sh04.png`, `sheet-v4-angler.png`, `contact-v4.png`.
- Earlier rounds: v1 (whale translucent mottles, whale drawn over the bubble in the bench, HL heading toward the lens read as a tube), v2 (lamp pool washed over the whale; snout cap a dark hole; side-view lip stripe), v3 (black mouth lines too strong). All fixed in v4.

## Creature record (anatomy-check: no person posed; fish/whale are not four-legged, AQ01–AQ05 N/A)

- anatomy check: A5 bench sperm whale (SH01/SH02/SH04): reads as a sperm whale gliding with an up–down fluke stroke, box head, underslung jaw, flippers behind the jaw corner, flukes horizontal; body length constant across frames (mesh, 13 m); AQ06 ok (reference `2026-11-30_a5-sperm-whale`); AQ01–AQ05 N/A (no legs); sheets `out/edu56/a5-bench/sheet-v4-whale-sh02.png`, `out/edu56/a5-bench/sheet-v4-whale-sh01-sh04.png`.
- anatomy check: A5 bench anglerfish female (SH03/SH401/SH404): reads as a deep-sea anglerfish, lower jaw hinged at the mouth corner opening down-forward, fangs on both jaws, rod from the head top with the lure in front of the mouth, tail wag; jaw/rod lengths constant; AQ06 ok (`2026-11-30_a5-anglerfish-ceratias`); sheet `out/edu56/a5-bench/sheet-v4-angler.png`, contact `out/edu56/a5-bench/contact-v4.png`.
- anatomy check: A5 bench anglerfish males: read as small eyeless fish fused by the snout to her belly, hanging and swaying; count and pop order as SH04's sheet; AQ06 ok (`2026-11-30_a5-anglerfish-cryptopsaras-male`); sheet `out/edu56/a5-bench/sheet-v4-angler.png`.
- Jo is not drawn in the bench; G07/G08 own his poses and record lines in their shots.

## Checks

- `npx tsc --noEmit`: no errors in `creatures-c04.ts` or the bench. `npx eslint src/painted/edu56/creatures-c04.ts`: clean.
- Not run: `npm test` (no registry, type or map change; the module was already a placeholder in the A0 map line), Studio, any video render (G batches and W5.3).

## Open items and notes for G07 / G08

1. **SH02 "fills the frame":** from SET02-HL (lens 3.6 m under the bubble) a 13 m whale over the bubble spans the full width but only about 40 % of the height (the body is 2 m wide seen from below at ~6.5 m). Film's "head fills the frame" at f11 is not reachable with the whale over the bubble at this lens; G07 either keeps the full-width band (bench) or Film shortens the HL distance / raises f. Film record needed.
2. SH02 direction: crossing along −x (bench) reads as "passing over"; heading toward or away from the lens (±z) from this pitched-up lens shows the whale end-on as a narrow tube (v1). Truck x 0.4→−0.4 then follows the body.
3. SH01: "unlit" whale only reads as a darker-than-water silhouette with the cool rim at fog 30; keep it before the lamp pool so the pool's scatter lies over it.
4. Anglerfish in SET02-B (SH04) must be within about 1.3 m of the lens for the males to count (19 px each at 1.25 m); SH401 male at 0.8 m is 39 px. Use `maleK` only with a Film record (brief baseline is 0.10).
5. C04-S03-SH04 bump: move `at` toward the glass (bubble radius 1.2) and jolt the bubble in the shot; no API needed.
6. Turn (SH04 f0–10): `side` clamps at 0.4, so mid-turn reads as a narrow fish for 2–3 frames, not a nose-on view.

## Change requests (not applied; other owners)

- Context map: none needed (`src/painted/edu56` is one module; the A0 line names `creatures-c04.ts`).
- Film: the SH02 framing note (item 1) for the Projection row "Hero HD/HL/HH" (measured: band y 160–562, head 251–441 px).
