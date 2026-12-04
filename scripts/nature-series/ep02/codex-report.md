# NAT-EP02-SHORT Phase 1 image report

Generated 3 Dec 2026 from the [Phase 1 image order](image-order.md) with the built-in ImageGen tool. The prompts used the written species anatomy for a single four-view wombat sheet and the dry, rounded, unmarked cube description for a single three-cell sheet. The two plate prompts specified warm eucalyptus bush, a quiet caption area and the ordered burrow, boulder and log positions.

| ID | Store paths relative to the asset store | Check sheet | Observations |
| --- | --- | --- | --- |
| `wombat` | `kits/photo/animals/wombat/wombat_face.png`<br>`kits/photo/animals/wombat/wombat_front.png`<br>`kits/photo/animals/wombat/wombat_3q-L.png`<br>`kits/photo/animals/wombat/wombat_side-L.png` | `out/photo-kit-check/wombat.png` | At 270 px the nose reads as a bare, near-black pad. Granular texture is clearest in `face` and softer in `side-L`. The seven real eyes are marked in red. The far eye in `3q-L` is a tiny sliver, confirmed in the enlarged source. The mouth marks sit below the nose and the blue lines mark paw contact. Fine fur edges remain soft on mid-grey. |
| `scat-cube-a` | `kits/photo/animals/scat-cube-a/scat-cube-a_3q-L.png` | `out/photo-kit-check/scat-cube-a.png` | Medium tan, three readable faces, rounded corners, dry matte surface with fine plant fibres. No pips or markings. |
| `scat-cube-b` | `kits/photo/animals/scat-cube-b/scat-cube-b_3q-L.png` | `out/photo-kit-check/scat-cube-b.png` | Lightest and slightly flatter, with rounded corners. No pips or markings. |
| `scat-cube-c` | `kits/photo/animals/scat-cube-c/scat-cube-c_3q-L.png` | `out/photo-kit-check/scat-cube-c.png` | Darker than A and B with the roundest front corner. No pips or markings. |
| `bush-burrow-dusk` | `kits/photo/plates/bush-burrow-dusk.png` | `out/photo-kit-check/bush-burrow-dusk.png` | 1440×2560. The arch is lower left of centre, with open ground toward the middle and soft warm highlights across the top. |
| `rock-ledge-day` | `kits/photo/plates/rock-ledge-day.png` | `out/photo-kit-check/rock-ledge-day.png` | 1440×2560. The empty boulder landing surface is right of centre at about 42% of image height. The empty log top is lower in the left foreground. |

Both source cutout sheets had real alpha. Premultiplied resampling preserved the transparent edges while bringing each split PNG to a 2048 px long edge. The source cells contain fewer native pixels than the final files. All six ID check sheets and the shared `out/photo-kit-check/scat-cubes-comparison.png` were viewed. All three cubes read as a lighter tan than the wombat fur on the shared sheet. The drawn cube sizes have no physical scale. Remotion sets their relative size.

No real reference photos were available or downloaded. `face`, `front`, `3q-L` and `side-L` were checked against the written anatomy only. In particular, the paw loading in the `side-L` step could not be checked against a walking photo.

The nine PNGs were filed with `store.py put` and cached with `store.py use` through a temporary episode lock directory. The workspace cache copies were verified against the store hashes. Final PNG dimensions, anchors and source order are in [animals.json](../../../src/photo/kit/animals.json) and [plates.json](../../../src/photo/kit/plates.json).
