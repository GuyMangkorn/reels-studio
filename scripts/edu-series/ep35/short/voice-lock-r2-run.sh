# VOICE-R2 generation (6 Gemini calls: 1 narr read, 2 new characters x 2 takes, 0 scribe: L04/L06/L09 reuse R1 takes).
# Needs GEMINI_API_KEY in the environment. Run from the checkout root. Stop on first failure (set -e); no retry loops.
set -e
P=/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python
O=out/ep35-voice-r2
R1=$HOME/ReelsStore/projects/edu/EDU/narration/ep35-voice-r1
mkdir -p $O
$P -I scripts/gemini-tts.py say --voice Kore --style "warm, friendly, smiling storyteller, speaking rapidly" --text-file $O/narr-tts.txt $O/narr_raw.wav
# W4: plain, tired adult male workman (Algenib, Gravelly)
W4="plain, tired, matter-of-fact workman, quiet, speaking slowly"
$P -I scripts/gemini-tts.py say --voice Algenib --style "$W4" --text "ตาเจ็บ" $O/L05a_t1.wav
$P -I scripts/gemini-tts.py say --voice Algenib --style "$W4" --text "ตาเจ็บ" --fresh $O/L05a_t2.wav
# SEBA/W5: short pained yelp (Fenrir, Excitable), distinct from Orus and Algenib
SB="a sharp, short, pained yelp of surprise, straight and unjoking"
$P -I scripts/gemini-tts.py say --voice Fenrir --style "$SB" --text "โอ๊ย!" $O/L07a_t1.wav
$P -I scripts/gemini-tts.py say --voice Fenrir --style "$SB" --text "โอ๊ย!" --fresh $O/L07a_t2.wav
# scribe lines: reuse R1 takes unchanged
cp $R1/L04_t1.* $R1/L06_t1.* $R1/L09_t1.* $O/
