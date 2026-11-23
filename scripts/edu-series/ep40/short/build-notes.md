# EDU-EP40-SHORT build notes

## W3.1 look frames (Film, 2026-11-23)

- Done: LF-FRONT, LF-WIDE, LF-SOFA, LF-NERVE, CK-PHAPPHIAP, CK-RISE, CK-KNEEWALK in `src/painted/edu40/looks.ts`; stills `out/edu40/looks/w31/`, filed at
  `$REELS_STORE/projects/edu/EDU/previews/ep40-w31-looks/` (+ `ep40-w31-looks-nocap/`); sheets `sheet-looks.png`, `sheet-elements.png` in the same folder. Review rows `EDU-EP40-ROWS-R1.1`, page rebuilt
  (`out/review-pages/EDU-EP40-SHORT/`), review page: pending (coordinator publishes). Result and numbers: [film-brief.md VD40-16](film-brief.md#vd40-16-w31).
- Commands: `sh scripts/edu-series/ep40/short/render-looks.sh <version> [IDs]` (CAPTION=0 for the caption-zone copies); `node --import tsx scripts/edu-series/ep40/short/measure-looks.ts`.
- Iterations: v1 (HK0 read as standing: the kit lunge `kneel` 0.3 is foreshortened in the front view; folded shins on the wrong side in the sheets), v2 (buckling
  thigh painted over `legKick`; knee read as a kick), v3 (knee lowered and out, tray rim hull), w31 (father and mother in all-white, no kit vest).

### Open items

1. Thumbnails before the look frames (sequence-workflow look-thumbnails) were not painted; fast lane takes the viewer check's best fit, and the viewer check
   (fresh `film-apply`) has not run on these frames.
2. Sun slat stripes are on the floor and mat only; the brief's stripe across the tray, chest and knee (VD40-02) needs per-part stripe projection on the
   figure (Boss, DF-20261030-zcpaint-section-floor-cast). James is lifted with a light warm tint instead.
3. Caption band luma fails the ZCONDO default on all four looks (bright morning set): decide the caption treatment (outline as is, a light shade per
   UT12 caption rule, or a darker near floor) before the draft cut. Editor / Film.
4. LF-FRONT: the foreground floor below y about 1440 is empty teak with wide plank and sun bands; the timed pass may tilt the FRONT camera down a few
   degrees or bring the father's tray into the near left. The buckling thigh overlay overlaps the shirt hem a little (AN look reference, replaced by A03).
5. LF-WIDE camera deviation (eye 1.60, z 2.90, hy 700) needs the timed pass and `shot-projection.py`.
6. Five-finger hands on the tray rim (UT14 / A10) are not drawn; mitten hands with thumbs over the rim stand in.
7. Thai-viewer items in the brief are unchanged (เดินเข่า with the tray, the father beside James, พับเพียบ for a man, the chant order).
