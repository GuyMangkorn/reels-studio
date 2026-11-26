#!/bin/sh
# Lock the EDU-EP46-SHORT sound files (W5.2s). Run once src/videos/edu-ep46/ exists (Boss creates it); fills public/audio/ and src/videos/edu-ep46/assets.lock.json.
set -e
cd "$(dirname "$0")/../../../.."
python3 -I scripts/store.py use library/sound/music/bed/bed_musicbox-glockenspiel-hopeful_01.wav public/audio/bed/bed_musicbox-glockenspiel-hopeful_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/music/bed/bed_musicbox-last-phrase-chime_01.wav public/audio/bed/bed_musicbox-last-phrase-chime_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/music/bed/bed_musicbox-lullaby-resolved_01.wav public/audio/bed/bed_musicbox-lullaby-resolved_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/music/bed/bed_musicbox-lullaby-theme_01.wav public/audio/bed/bed_musicbox-lullaby-theme_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/music/bed/bed_musicbox-lullaby-warm_01.wav public/audio/bed/bed_musicbox-lullaby-warm_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/comedy/comedy_pluck-bend-down-two-note_01.wav public/audio/comedy/comedy_pluck-bend-down-two-note_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/creature/creature_cat-purr-contented_01.wav public/audio/creature/creature_cat-purr-contented_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/creature/creature_cat-purr-old-slow_01.wav public/audio/creature/creature_cat-purr-old-slow_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/foley/foley_cat-cushion-rustle_01.wav public/audio/foley/foley_cat-cushion-rustle_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/foley/foley_cat-wool-flop_01.wav public/audio/foley/foley_cat-wool-flop_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/foley/foley_claw-scratch-wet-wood_01.wav public/audio/foley/foley_claw-scratch-wet-wood_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/foley/foley_feather-cushion-pfff_01.wav public/audio/foley/foley_feather-cushion-pfff_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/foley/foley_soap-bubble-pop_01.wav public/audio/foley/foley_soap-bubble-pop_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/mechanical/mechanical_engine-room-warm_01.wav public/audio/mechanical/mechanical_engine-room-warm_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/nature/nature_open-sea-plank_01.wav public/audio/nature/nature_open-sea-plank_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/outdoor/outdoor_steel-deck-cold-wind_01.wav public/audio/outdoor/outdoor_steel-deck-cold-wind_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/outdoor/outdoor_warship-deck-dusk_01.wav public/audio/outdoor/outdoor_warship-deck-dusk_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/room/room_carrier-hangar-steady_01.wav public/audio/room/room_carrier-hangar-steady_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/ambience/room/room_fire-clock-cosy_01.wav public/audio/room/room_fire-clock-cosy_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/music/stinger/stinger_musicbox-sag-note_01.wav public/audio/stinger/stinger_musicbox-sag-note_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/tension/tension_ship-alarm-far-short_01.wav public/audio/tension/tension_ship-alarm-far-short_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/tension/tension_ship-alarm-far_01.wav public/audio/tension/tension_ship-alarm-far_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/ui/ui_teleprinter-key-tick_01.wav public/audio/ui/ui_teleprinter-key-tick_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/water/water_single-drip-stream_01.wav public/audio/water/water_single-drip-stream_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/water/water_sour-drip-plink_01.wav public/audio/water/water_sour-drip-plink_01.wav --episode edu-ep46
python3 -I scripts/store.py use library/sound/sfx/water/water_wet-cat-drip-patter_01.wav public/audio/water/water_wet-cat-drip-patter_01.wav --episode edu-ep46
