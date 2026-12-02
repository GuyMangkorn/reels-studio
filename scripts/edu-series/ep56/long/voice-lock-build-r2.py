"""EDU-EP56-VOICE-R2 (script EDU-EP56-SCRIPT-R2; fixlist R2-02): same casting, pace, pause and level rules as VOICE-R1
(voice-lock-build.py), with new Kore narrator takes so the narrator sounds like one person. Narrator source: SRC maps each
chapter to a take in the ignored out/ep56/voice-r2/ (with gen.py and asr.py; asset store projects/edu/EDU/voice/ep56/r2/);
one take may cover several chapters. Character clips are R1's (out/ep56/voice/chars). Pitch check: scripts/voice-pitch.py.
Track: public/narration/EDU-EP56-LONG-narration-v2.wav; measure: voice-measure-r2.json. Run from the repo root with the main
checkout's .venv-whisper Python, -I. `--assemble-only` prints lengths, cut spans and words the take has beyond the script."""
import difflib, hashlib, json, re, subprocess, sys, wave
from pathlib import Path
import numpy as np

R = 48000; GAP = 0.26; BEAT_EXTRA = 0.10; HEAD = 1.5; HOLD = 3.0; PAD = 0.03
PLANNED = {'L060': 1.0, 'L077': 1.2, 'L118': 1.0, 'L131': 0.8}  # script sound intent, on top of the gap
V = Path('out/ep56/voice'); TR = Path('public/narration/EDU-EP56-LONG-narration-v2.wav')
V2 = Path('out/ep56/voice-r2')
SRC = {'C01': 'full-t4', 'C02': 'full-t2', 'C03': 'full-t4', 'C04': 'full-t4', 'C05': 'full-t1', 'C06': 'full-t4'}  # chapter -> narrator take
CHS = {'full': 'C01 C02 C03 C04 C05 C06', 'halfA': 'C01 C02 C03', 'halfB': 'C04 C05 C06'}  # chapters in a take, by name prefix
OUT = Path('scripts/edu-series/ep56/long')
CUT = {'L018': (None, 59.54), 'L019': (60.68, None)}  # hand cuts per line id: (start, end) s in its take; None keeps the found edge
GAINFIX = {'L111': -2.0}  # whisper stays a little under the rest
PICK = {'L046': 't2', 'L077': 't2', 'L100': 't2'}  # character retakes: t1 said other words
L = json.loads((V / 'lines.json').read_text())

def norm(s): return re.sub(r'[^฀-๿A-Za-z0-9]|ๆ|ฯ', '', s)

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def quiet(x, db):
    h = R // 100; return [20 * np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) + 1e-9) < db for i in range(len(x) // h)]

def runs(x, minlen, db=-36, inner=True):
    h = R // 100; q = quiet(x, db); i = 0; n = len(q)
    while i < n:
        j = i
        while j < n and q[j]: j += 1
        if j > i and (j - i) * .01 >= minlen - 1e-9 and (not inner or (i > 5 and j < n - 5)): yield i * h, j * h
        i = max(j, i + 1)

def edges(x, db=-45):  # first and last audible sample (10 ms frames)
    h = R // 100; q = quiet(x, db); a = q.index(False); b = len(q) - q[::-1].index(False)
    return max(a * h - int(PAD * R), 0), min(b * h + int(PAD * R), len(x))

def trim_inner(x, maxp, keepp):
    out, log, pos = [], [], 0
    for a, b in runs(x, maxp + .01):
        k = int(keepp * R / 2); out.append(x[pos:a + k]); pos = b - k; log.append([round(a / R, 2), round((b - a) / R, 2), keepp])
    out.append(x[pos:]); return np.concatenate(out), log

def fade(x):
    n = int(.008 * R); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x

def soft(x):
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.6 + 0.22 * np.tanh((a - 0.6) / 0.22)), x).astype(np.float32)

def active_db(x): return float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2))))

def split_take(name):
    """take audio, {line id: span in the take} for every narrator line the take reads."""
    chs = CHS.get(name.split('-')[0], name.split('-')[0]).split()
    x = rd(V2 / f'{name}.wav'); lines = [l for l in L if l['ch'] in chs and l['who'] == 'NARR']
    chars = []  # (char, t0, t1)
    for w, a, b in json.loads((V2 / f'{name}.asr.json').read_text()):
        s = norm(w)
        for i, c in enumerate(s): chars.append((c, a + (b - a) * i / len(s), a + (b - a) * (i + 1) / len(s)))
    heard = ''.join(c for c, _, _ in chars); texts = [norm(l['tts']) for l in lines]; full = ''.join(texts)
    m = difflib.SequenceMatcher(None, full, heard, autojunk=False); mp = {}
    for a, b, n in m.get_matching_blocks():
        for i in range(n): mp[a + i] = b + i
    if '--assemble-only' in sys.argv:  # repeated or added words (R1 L062 had a clause read twice)
        for tag, a1, a2, b1, b2 in m.get_opcodes():
            if (b2 - b1) - (a2 - a1) >= 6: print('EXTRA', name, repr(heard[b1:b2]), 'for', repr(full[a1:a2]), 'at', round(chars[b1][1], 2), round(chars[b2 - 1][2], 2))
    spans, pos = [], 0
    for t in texts:
        idx = [mp[i] for i in range(pos, pos + len(t)) if i in mp]
        e0 = spans[-1][1] if spans else 0.0  # a line the take skipped gets an empty span and match 0
        spans.append((chars[idx[0]][1], chars[idx[-1]][2], len(idx) / len(t)) if idx else (e0, e0, 0.0)); pos += len(t)
    q = [(a / R, b / R) for a, b in runs(x, .08, -38)]
    cuts = []
    for i in range(len(lines) - 1):
        e, s = spans[i][1], spans[i + 1][0]; lo, hi = min(e, s) - 0.45, max(e, s) + 0.45
        c = [(a, b) for a, b in q if lo <= (a + b) / 2 <= hi and (not cuts or a > cuts[-1][1])]
        if not c: c = [((e + s) / 2, (e + s) / 2)]; print('WARN no gap', lines[i]['id'], round(e, 2), round(s, 2)) if lines[i]['id'] not in CUT else None
        best = max(c, key=lambda r: (r[1] - r[0]) - 0.25 * abs((r[0] + r[1]) / 2 - (e + s) / 2))
        cuts.append(best)
    head, tail = edges(x)
    res = {}
    for i, l in enumerate(lines):
        a = head / R if i == 0 else cuts[i - 1][1] - PAD
        b = tail / R if i == len(lines) - 1 else cuts[i][0] + PAD
        a, b = (o if o is not None else d for o, d in zip(CUT.get(l['id'], (None, None)), (a, b)))
        res[l['id']] = {'a': a, 'b': b, 'match': spans[i][2], 'gapAfter': None if i == len(lines) - 1 else round(cuts[i][1] - cuts[i][0], 2)}
    return x, res

takes, span = {}, {}
done = {name: split_take(name) for name in sorted(set(SRC.values()))}
for ch, name in SRC.items():
    takes[ch] = done[name][0]; span.update({l['id']: done[name][1][l['id']] for l in L if l['ch'] == ch and l['who'] == 'NARR'})
narr_db = float(np.median([active_db(takes[l['ch']][int(span[l['id']]['a'] * R):int(span[l['id']]['b'] * R)]) for l in L if l['who'] == 'NARR']))
ch_gain = {}
for ch, x in takes.items():
    d = np.median([active_db(x[int(span[l['id']]['a'] * R):int(span[l['id']]['b'] * R)]) for l in L if l['who'] == 'NARR' and l['ch'] == ch])
    ch_gain[ch] = round(float(np.clip(narr_db - d, -3, 3)), 1)

out, info, trims, t, prev = [], {}, {}, 0.0, None
def add(x):
    global t; out.append(x); t += len(x) / R
for l in L:
    k = l['id']; gap = 0.0
    if prev:
        gap = GAP + (HEAD if l['ch'] != prev['ch'] else BEAT_EXTRA if l['beat'] != prev['beat'] else 0) + PLANNED.get(k, 0)
        add(np.zeros(int(round(gap * R)), np.float32))
    beats = '…' in l['thai']
    if l['who'] == 'NARR':
        sp = span[k]; x = takes[l['ch']][int(sp['a'] * R):int(sp['b'] * R)]
        x, lg = trim_inner(x, *((0.55, 0.45) if beats else (0.28, 0.20))); g = ch_gain[l['ch']]
    else:
        x = rd(V / 'chars' / f"{k}_{l['who']}_{PICK.get(k, 't1')}.wav"); a, b = edges(x); x = x[a:b]
        x, lg = trim_inner(x, *((0.60, 0.50) if beats or k == 'L133' else (0.40, 0.28)))
        g = round(float(np.clip(narr_db - active_db(x), -6, 6)), 1)
    g += GAINFIX.get(k, 0)
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (g / 20)); s = t + PAD; add(x)
    info[k] = {'who': l['who'], 'ch': l['ch'], 'beat': l['beat'], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2),
               'gapBefore': round(gap, 2), 'gainDb': round(g, 1), 'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .12)]}
    prev = l
speech_end = t - PAD; add(np.zeros(int(round((HOLD - PAD) * R)), np.float32))
y = np.concatenate(out); total = len(y) / R
dur = lambda f: round(sum(v['length'] for v in info.values() if f(v['who'])), 2)
nar, cha = dur(lambda w: w == 'NARR'), dur(lambda w: w != 'NARR')
chapters = {}
for k, v in info.items():
    c = chapters.setdefault(v['ch'], {'start': v['start'], 'firstLine': k}); c['end'] = v['end']; c['lastLine'] = k
for c in chapters.values(): c['length'] = round(c['end'] - c['start'], 2)
print('total', round(total, 2), 'narr', nar, 'char', cha, 'speechEnd', round(speech_end, 2))
for c, v in chapters.items(): print(c, v)
print('trimmed lines', len(trims), 'trimmed s', round(sum(p[1] - p[2] for v in trims.values() for p in v), 1))
if '--assemble-only' in sys.argv:
    for l in L:
        k = l['id']; v = info[k]; n = len(norm(l['tts']))
        flag = '' if 0.045 < v['length'] / n < 0.14 else '  <-- check'
        m = span[k]['match'] if k in span else None
        if flag or (m is not None and m < 0.7): print(k, v['who'], v['length'], n, m, span.get(k, {}).get('a'), span.get(k, {}).get('b'), flag)
    sys.exit()

TR.parent.mkdir(parents=True, exist_ok=True)
def write(a):
    w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(a.tobytes()); w.close()
write((np.clip(y, -1, 1) * 32767).astype(np.int16))
def ebur():
    e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
    g = lambda p: float(re.search(p, e).group(1))
    return {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}
trim_db = round(-16.0 - ebur()['integratedLUFS'], 1)
z = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-af', f'volume={trim_db}dB,aresample=192000,alimiter=limit=0.82:attack=2:release=50:level=false:latency=true,aresample=48000',
                    '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
z = np.frombuffer(z, np.int16)[:len(y)]; assert len(y) - len(z) < R // 50
z = np.concatenate([z, np.zeros(len(y) - len(z), np.int16)]); write(z); loud = ebur()
print(loud)

from faster_whisper import WhisperModel
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32).copy()
M = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8')
check, words = {}, {}
CACHE = V2 / 'line-asr-cache.json'  # per-line transcripts keyed by clip audio and times, so a cut-off run resumes
cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
for l in L:
    k = l['id']; a, b = max(info[k]['start'] - 0.05, 0), info[k]['end'] + 0.08
    c = np.concatenate([np.zeros(3200, np.float32), pcm[int(a * 16000):int(b * 16000)], np.zeros(8000, np.float32)])
    key = hashlib.sha1(c.tobytes() + repr((info[k]['start'], info[k]['end'])).encode()).hexdigest()
    if key not in cache:
        segs, _ = M.transcribe(c, language='th', temperature=0.0, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
        cache[key] = [[w.word, round(min(max(a - 0.2 + w.start, info[k]['start']), info[k]['end']), 2), round(min(max(a - 0.2 + w.end, info[k]['start']), info[k]['end']), 2)] for s in segs for w in s.words]
        CACHE.write_text(json.dumps(cache, ensure_ascii=False))
    q = cache[key]
    words[k] = q; heard = ''.join(w[0] for w in q)
    check[k] = {'expected': l['thai'], 'whisper': heard, 'ratio': round(difflib.SequenceMatcher(None, norm(l['tts']), norm(heard), autojunk=False).ratio(), 2)}
    print(k, check[k]['ratio'], heard, flush=True)
syl = lambda f: round(sum(len([c for c in l['thai'] if 'ก' <= c <= 'ฮ' or c in 'ะาำเแโใไๅ']) for l in L if f(l['who'])) / 2.351)
sn, sc = syl(lambda w: w == 'NARR'), syl(lambda w: w != 'NARR')
meas = {'deliverable': 'EDU-EP56-LONG', 'script': 'EDU-EP56-SCRIPT-R2', 'revision': 'EDU-EP56-VOICE-R2',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace, in one steady, even, relaxed voice with the same pitch from the first line to the last"; x1.00, no atempo',
  'narratorTakes': SRC, 'handCuts': CUT, 'note': 'characters: R1 clips unchanged',
  'casting': {'NARR': 'Kore', 'JO': 'Puck, one call per line, per-line style', 'TOM': 'Fenrir, L005 L010'},
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep56/r2/', 'build': 'scripts/edu-series/ep56/long/voice-lock-build-r2.py', 'sampleRate': R, 'tempo': 1.0,
            'gaps': {'between lines': GAP, 'extra at beat change': BEAT_EXTRA, 'extra at chapter head': HEAD, 'extra before': PLANNED, 'end hold': HOLD},
            'speechEndSec': round(speech_end, 2), 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha, 'loudness': loud},
  'rates': {'narratorSyllablesPerSec': round(sn / nar, 2), 'characterSyllablesPerSec': round(sc / cha, 2), 'basis': f'machine syllable estimate (narr {sn}, char {sc}; base letters / 2.351) over line spans'},
  'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3)}, 'lengthCheck': {'totalSec': round(total, 2), 'target': '540-600 s', 'limit': '630 s'},
  'chapters': chapters, 'lines_trackSec': info, 'wordsTrackSec': words, 'transcriptCheck': check, 'innerPausesShortenedSourceSec': trims,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.12 s below -36 dB; wordsTrackSec are faster-whisper large-v3-turbo word times per line clip (about +-0.2 s, estimates)'}
(OUT / 'voice-measure-r2.json').write_text(json.dumps(meas, ensure_ascii=False, indent=1))
print('BUILD DONE')
