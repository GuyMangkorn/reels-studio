"""EDU-EP67-SHORT caption ink extent (Editor, W5.3a): for each caption card's delivered still (render-draft-stills.sh <dir> '{}' ...), the x range of near-white caption fill
(R,G,B >= 248) in the glyph rows y 1210-1315, x 0-1080, and whether it sits inside the caption-safe box x 120-888 (production-requirements#vertical-caption-safe-zone).
Usage: python3 -I scripts/edu-series/ep67/short/ink-extent.py out/edu67/stills/delivered"""
import re, subprocess, sys
d = sys.argv[1]
src = open('src/videos/edu-ep67/captions.ts', encoding='utf-8').read()
bad = 0
for a, b, t, k in re.findall(r"\[(\d+), (\d+), '([^']*)', '(K\w+)'\]", src):
    f = min(int(a) + 14, int(b) - 1)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{d}/f{f}.png', '-vf', 'scale=1080:1920,crop=1080:105:0:1210', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], check=True, capture_output=True).stdout
    xs = [i // 3 % 1080 for i in range(0, len(raw), 3) if raw[i] >= 248 and raw[i + 1] >= 248 and raw[i + 2] >= 248]
    if not xs: print(k, f, 'no ink'); continue
    lo, hi = min(xs), max(xs); ok = lo >= 120 and hi <= 888; bad += not ok
    print(k, f, lo, hi, hi - lo, 'ok' if ok else 'OUT')
print('outside the safe box:', bad)
