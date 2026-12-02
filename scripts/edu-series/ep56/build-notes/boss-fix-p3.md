# EDU-EP56-LONG fix pass P3: creatures and particles, F15-F22 (Boss, 2026-11-30)

Source: [fixlist R1](../long/fixlist.md). One pass, stills only (Node 22), nothing committed. Timing, cue frames and export names unchanged.

| ID | Done |
| --- | --- |
| F15 | C05-S01-SH02 breath fog: six flat rings (0.067 alpha each, at most 0.34) beside and below the mouth. Reads faint. |
| F16 | `paintGreenFace5` is one flat tint over the face window under the spiky hairline (rebuilt from `hairFront('spiky')`), notched around hands and forearms (SH06). Removed from SH08. Signature is now `(p, anchors, k, {cock, hands, S})`. Colour reads olive green on the brown skin. |
| F17 | `paintSnow` / `paintSnowClump`: pale irregular tufts, pale specks, no ink outline, no dark pellets. `SnowOpts.avoid` caps a flake near the face (radius 0.18 K, K = head half width), used in SH05 and C05-S02-SH03. Applies to every C05 snow shot. Tuft edges are crisp (thin washes turned pink over the red tee). |
| F18 | `SNAILFISH_B.len` 0.28 -> 0.46 m (187 px), lit 0.85, same path. |
| F19 | `paintBarreleye` drawn 1.4x (341 px in SH01, lenses about 26 px), both SH01 and SH02. SH01 fish y 0.6 -> 0.557 so it passes under the chin. |
| F20 | `MALE_K` 0.12 -> 0.24, fish outline with eye, forked tail, back fin; tails fan out. Eight in SH04 still overlap into a row. |
| F21 | New `WhaleOpts.rimW`; SH01 rim `#93aad4` x 2.6. SH04 unchanged and still reads. |
| F22 | Tube inset gel, trunk, vessel and walls end on arcs inside the rim. |

Sheets (viewed): `out/qa/edu56/fixp3/final-a.png` (C05), `final-b.png` (C03, C04, C06, C05-S03-SH08), `final-snow.png` (snow after the last tuft change; supersedes the C05-S01-SH05 and C05-S02-SH03 tiles of final-a), `v3-crops.png` (fog, green face crops), `reg.png` (other snow shots C05-S01-SH03/04, C05-S02-SH05). Stills in `out/edu56/shots/fixp3-final`.

Anatomy check: N/A, no pose, limb or hand geometry changed in this pass (face tint, fog, particles, creatures only).

Checks: `tsc --noEmit` reports errors only in `tests/` files outside this pass. Motion not checked (no draft render): flake shrink near the face and the male sway are unseen in motion.

Open for the coordinator or Film:

1. C06-S01-SH07 (P1 file) still draws the snailfish at 0.28 m; compare its size with SH05 (0.46 m).
2. The `angler.males` points log as `null` in C04-S04-SH01 (also in the pre-fix log); the fish draw correctly.
