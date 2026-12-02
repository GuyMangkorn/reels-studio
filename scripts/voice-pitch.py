"""Narrator pitch consistency: median f0 per line, per chapter and per time window, to catch chapter takes that sound
like another person (docs/memory/long-narrator-one-voice.md). Needs numpy and ffmpeg.
Usage: python -I scripts/voice-pitch.py lines TRACK.wav VOICE-MEASURE.json [--who NARR] [--max-st 1.5] [--per-line]
       python -I scripts/voice-pitch.py takes TAKE.wav [TAKE.wav ...] [--window 20]
`lines` reads lines_trackSec from the measure; a chapter's f0 is the median of its line medians. It reports each chapter's
distance in semitones from the median chapter and the largest chapter-to-chapter distance, and exits 1 above --max-st.
`takes` prints one row per file: overall median f0 and the median of each window, to see drift inside a raw take."""
import argparse, json, subprocess, sys
import numpy as np

SR, W, H = 16000, 640, 160

def load(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                                        capture_output=True, check=True).stdout, np.float32).astype(np.float64)

def f0_frames(x):
    """(time s, f0 Hz, spectral centroid Hz) for each voiced 40 ms frame."""
    if len(x) <= W: return []
    rms = [np.sqrt(np.mean(x[i:i + W] ** 2)) for i in range(0, len(x) - W, H)]
    th = 0.3 * np.percentile(rms, 80); out = []; win = np.hanning(W); fr = np.fft.rfftfreq(2048, 1 / SR)
    for j, i in enumerate(range(0, len(x) - W, H)):
        if rms[j] < th: continue
        s = x[i:i + W] - x[i:i + W].mean()
        ac = np.fft.irfft(np.abs(np.fft.rfft(s, 2048)) ** 2)[:400]
        lo, hi = SR // 500, SR // 80; p = lo + int(np.argmax(ac[lo:hi]))
        if ac[p] / ac[0] > 0.45:
            P = np.abs(np.fft.rfft(s * win, 2048)) ** 2
            out.append((i / SR, SR / p, float(np.sum(fr * P) / np.sum(P))))
    return out

def st(a, b): return 12 * float(np.log2(a / b))

def cmd_lines(a):
    v = load(a.track); rows = []
    for k, q in json.load(open(a.measure))['lines_trackSec'].items():
        if q['who'] != a.who: continue
        f = f0_frames(v[int(q['start'] * SR):int(q['end'] * SR)])
        if f: rows.append((k, q['ch'], float(np.median([r[1] for r in f])), float(np.median([r[2] for r in f]))))
    chs = {c: [r for r in rows if r[1] == c] for c in sorted({r[1] for r in rows})}
    med = {c: float(np.median([r[2] for r in rs])) for c, rs in chs.items()}; mid = float(np.median(list(med.values())))
    for c, rs in chs.items():
        f = [r[2] for r in rs]
        print(f'{c} lines {len(rs):2d} f0 {med[c]:.0f} Hz ({st(med[c], mid):+.2f} st)  line p20-p80 {np.percentile(f, 20):.0f}-{np.percentile(f, 80):.0f}'
              f'  centroid {np.median([r[3] for r in rs]):.0f}')
    span = st(max(med.values()), min(med.values()))
    print(f'{a.who} all lines f0 {np.median([r[2] for r in rows]):.0f} Hz; largest chapter distance {span:.2f} st (limit {a.max_st})')
    if a.per_line: print(' | '.join(f'{r[0]} {r[2]:.0f}' for r in rows))
    sys.exit(0 if span <= a.max_st else 1)

def cmd_takes(a):
    for p in a.files:
        f = f0_frames(load(p))
        t = np.array([r[0] for r in f]); h = np.array([r[1] for r in f])
        wins = [f'{np.median(h[(t >= s) & (t < s + a.window)]):.0f}' for s in np.arange(0, t[-1], a.window) if ((t >= s) & (t < s + a.window)).sum() > 50]
        print(f'{p.split("/")[-1]} {t[-1]:.1f}s f0 {np.median(h):.0f} centroid {np.median([r[2] for r in f]):.0f} | {a.window:g}s windows: {" ".join(wins)}')

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = p.add_subparsers(dest='cmd', required=True)
s = sub.add_parser('lines'); s.add_argument('track'); s.add_argument('measure'); s.add_argument('--who', default='NARR')
s.add_argument('--max-st', type=float, default=1.5); s.add_argument('--per-line', action='store_true'); s.set_defaults(fn=cmd_lines)
s = sub.add_parser('takes'); s.add_argument('files', nargs='+'); s.add_argument('--window', type=float, default=20); s.set_defaults(fn=cmd_takes)
a = p.parse_args(); a.fn(a)
