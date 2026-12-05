"""EDU-EP67-SHORT per-card caption-ink luma (Editor, W5.3a): for each caption card, the Rec.709 luma mean / p95 of the plate under the card's ink rectangle
(its widest line, y of the 1- or 2-line card above the 1344 bottom edge) with scripts/caption-zone.py's band_luma; pass = caption-zone defaults (mean <= 0.25, p95 <= 0.40).
Usage: python3 -I scripts/edu-series/ep57/short/zone-cards.py <dir of plate stills f<frame>.png> [--json out.json]   (stills: render-draft-stills.sh <dir> '{"text":false,"mark":false,"box":false}' ...)"""
import importlib.util, json, os, re, sys
spec = importlib.util.spec_from_file_location('cz', 'scripts/caption-zone.py'); cz = importlib.util.module_from_spec(spec); spec.loader.exec_module(cz)
d = sys.argv[1]
src = open('src/videos/edu-ep67/captions.ts', encoding='utf-8').read()
cards = re.findall(r"\[(\d+), (\d+), '([^']*)', '(K\w+)'\]", src)
FONT = 81.6
def width(t):   # Thai ink width estimate by line: 0.46 em per base glyph (measured from the chrome fit on the EP44 cards)
    return max(sum(1 for ch in line if not re.match(r'[ัิ-ฺ็-๎]', ch)) for line in t.replace('\\n', '\n').split('\n')) * FONT * 0.46
out = {}
for a, b, t, k in cards:
    f = min(int(a) + 14, int(b) - 1); p = f'{d}/f{f}.png'
    lines = t.count('\\n') + 1
    y1 = round(1344 - 28 * 1.6); y0 = round(y1 - 46 * 1.6 - (lines - 1) * 51 * 1.65 * 1.6)   # captionInk() of src/painted/kit/screen.tsx at scale 1.6: the glyph ink rows
    w = min(696, width(t)); x0 = round(540 - w / 2); x1 = round(540 + w / 2)
    mean, p95 = cz.band_luma(p, y0, y1, x0, x1)
    out[k] = {'frame': f, 'lines': lines, 'rect': [x0, y0, x1, y1], 'mean': round(mean, 3), 'p95': round(p95, 3), 'pass': mean <= 0.25 and p95 <= 0.40}
for k, v in out.items(): print(k, v['frame'], v['lines'], v['mean'], v['p95'], 'pass' if v['pass'] else 'FAIL')
if '--json' in sys.argv: json.dump(out, open(sys.argv[sys.argv.index('--json') + 1], 'w'), indent=1)
