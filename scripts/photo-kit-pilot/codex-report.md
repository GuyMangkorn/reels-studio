# Photo kit pilot report

Store paths below are relative to `$REELS_STORE`. The check sheets show the final PNGs on mid-grey in the listed view order, with red eye circles and blue ground lines.

| ID | Store paths | Check sheet | Problems |
| --- | --- | --- | --- |
| `crab-red` | `kits/photo/animals/crab-red/crab-red_front.png`<br>`kits/photo/animals/crab-red/crab-red_3q-R.png`<br>`kits/photo/animals/crab-red/crab-red_side-L.png`<br>`kits/photo/animals/crab-red/crab-red_side-R.png` | `out/photo-kit-check/crab-red.png` | None observed. |
| `goldfish` | `kits/photo/animals/goldfish/goldfish_side-L.png`<br>`kits/photo/animals/goldfish/goldfish_side-R.png`<br>`kits/photo/animals/goldfish/goldfish_3q-R.png`<br>`kits/photo/animals/goldfish/goldfish_front.png` | `out/photo-kit-check/goldfish.png` | A fresh generation resolved the visible mouth gaps in the first sheet. |

Built-in ImageGen prompt brief for both sheets requested photoreal specimens matching the supplied references, consistent markings across the four ordered angles, natural eyes, soft upper-left light, and genuinely transparent backgrounds. The crab prompt specified its mottled spiky shell and open claws. The final fish prompt specified orange-gold scales, pale translucent fins, and lips touching in all views.

Split the 1536×1024 generated sheets and upscaled each crop to a 2048 px long edge with approximately 64 px of transparent padding. Checked all 12 eye circles visually against the final PNGs. The goldfish ground lines mark the lowest visible fin tips. The measured anchors are in [animals.json](../../src/photo/kit/animals.json).

Verified that all eight cached PNGs under `public/photo-kit/animals/` match the stored files byte for byte. `store.py use` requires an episode lock, so the pilot used a temporary episode directory and copied its verified cache into the checkout. A fresh checkout needs the cache populated again from the store paths above.
