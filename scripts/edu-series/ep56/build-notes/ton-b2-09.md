# Ton B2-09 (2026-12-01)

- Added `SFX-REFCARD-IN` (`foley_photo-print-laydown-tap_01`) and replaced `C02-S02-SH05-a` with `comedy_underwater-kiss-pop-bubble_01`; both generated, measured, not listened; models unloaded.
- Editor (W5.3): in `long/sound-mix.py` swap the kiss path in `PLACED`, add the card file, place it per drawn card from `anchors` (the entry has no `frame`), and update the `len(cues) == 185` assert to 186. Until then `scripts/sound-cues.py` reports 3 FAIL rows.
