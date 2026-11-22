#!/bin/zsh
# EDU-EP33 W4 generation. Run: zsh -ic 'zsh scripts/edu-series/ep33/short/voice-w4-gen.sh'
# Fixed bound: 1 Kore read + 1 design preview + 1 take each of L04, L17, L11 = 5 calls. Stops on first failure, no retry. Takes cache in $REELS_STORE/cache/tts.
set -e
PY=/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python; O=out/ep33-voice; mkdir -p $O
g() { [ -f $1 ] || $PY -I scripts/gemini-tts.py say --voice $2 --style "$3" --text "$4" $1; }
g $O/narr_raw.wav Kore 'warm, friendly, smiling storyteller, speaking rapidly' "$(cat $O/narr.txt)"
g $O/L04.wav Algenib 'sharp, sure of himself, a man in his thirties catching the culprit, clipped and quick' 'ใครทำ!, เห็นมั้ย หน้าฟ้องเลย'
g $O/L17.wav Algenib 'a full furious bellow, shouting at the top of his voice' 'เจ้าส้ม!'
