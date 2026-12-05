#!/usr/bin/env python3
"""EDU-EP63-SHORT sound mix (Editor, W5.3, 5 Dec 2026; EDU-EP63-BOARD-R4, cue sheet scripts/edu-series/ep63/sound-cues.json, 87 cues,
1636 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep62/short/sound-mix.py. Voice: the locked EDU-EP63-VOICE-R1 track
(narration v2) plays at unity, unchanged. Places each cue at its composition frame at Ton's `gainDb` + gainRamps + the per-layer tuning
(LAYER_DB, ADJ: first pass = Ton's gains, no tuning; a fresh invocation sets them by measurement with python3 -I scripts/mix-levels.py).
Cues with `segments` or `loop` start their file at the cue frame and are gated to the segments (3 f fades at each edge, 0 at frame 0).
Writes out/edu63/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems) and public/audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav
(all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep63/short/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1636
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep63/sound-cues.json'))
VOICE = 'public/narration/EDU-EP63-SHORT-narration-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP63-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu63/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_aerobics-synthpop-gated-128_01.wav',
    'public/sfx/bed/bed_science-vamp-pizz-glock-100_01.wav',
    'public/sfx/bed/bed_synth-pad-warm-still_01.wav',
    'public/sfx/bed/bed_tuba-sad-walk-76_01.wav',
    'public/sfx/comedy/comedy_balloon-inflate-squeak_01.wav',
    'public/sfx/comedy/comedy_balloon-inflate-squeak_02.wav',
    'public/sfx/comedy/comedy_cork-pok_01.wav',
    'public/sfx/comedy/comedy_googly-boing-ostrich_01.wav',
    'public/sfx/comedy/comedy_trombone-sad-held-note_01.wav',
    'public/sfx/comedy/comedy_rubber-chicken-squeak_01.wav',
    'public/sfx/comedy/comedy_toy-siren-wobble_01.wav',
    'public/sfx/foley/foley_calendar-page-tear_01.wav',
    'public/sfx/foley/foley_door-hinge-creak-knee_01.wav',
    'public/sfx/foley/foley_nylon-rope-creak-regrip_01.wav',
    'public/sfx/foley/foley_palm-slap-thigh-gym-shorts_01.wav',
    'public/sfx/foley/foley_phone-murmur-warm_01.wav',
    'public/sfx/foley/foley_sneaker-step-concrete-landing-dry_01.wav',
    'public/sfx/foley/foley_sneaker-step-concrete-stairwell_01.wav',
    'public/sfx/foley/foley_suitcase-zip-tiny_01.wav',
    'public/sfx/foley/foley_tape-pull-short_01.wav',
    'public/sfx/foley/foley_thread-snap-ping_01.wav',
    'public/sfx/foley/foley_toy-cart-wheels-plastic_01.wav',
    'public/sfx/room/room_bath-tile-fan-hush_01.wav',
    'public/sfx/room/room_body-warm-hum-inside_01.wav',
    'public/sfx/room/room_gym-aircon-replay-thin_01.wav',
    'public/sfx/room/room_gym-aircon-treadmill_01.wav',
    'public/sfx/room/room_stairwell-concrete-traffic_01.wav',
    'public/sfx/stinger/stinger_muted-brass-tada-tiny_01.wav',
    'public/sfx/water/water_drip-tiny-plink_01.wav',
    'public/sfx/weather/weather_thunder-comic-stairwell_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert len(SHEET['cues']) == 87 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED)

MASTER_DB = 0.0   # the voice plays at unity from the timeline; the sheet's gains are relative to it
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 0.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'B02-SH02-horn': 2.0, 'B05-SH03-sustain-end': 0.0}   # cue -> dB (W5.3 levels pass)
FRAME_NUDGE = {}   # frames moved off the sheet (none in this pass)
def steps(vals, edges=(0, 173, 512, 762, 1283, 1636)):
    """Per-beat dB steps (B01..B05 at the beat edges, 1 f ramps: the beat edges are hard cuts)."""
    k = [(0, vals[0])]
    for i in range(1, len(vals)): k += [(edges[i] - 1, vals[i - 1]), (edges[i], vals[i])]
    return k + [(TOTAL, vals[-1])]
BUS = {'bed': steps([0.0, 2.8, 5.5, 3.5, 5.5]), 'ambience': steps([1.0, 1.0, 0.0, 4.0, 1.5])}   # layer -> [(frame, dB)] per-beat bus trim (W5.3 levels pass, mix-levels.py)
OFF = -90.0
def gate(segments, ramps):
    """segments [a, b): full inside, silent outside, `ramps[(a, 'in')]` / `ramps[(b, 'out')]` frames (default 3, 0 at frame 0)."""
    keys = [] if segments[0][0] == 0 else [(0, OFF)]
    for a, b in segments:
        fin = ramps.get((a, 'in'), 0 if a == 0 else 3); fout = ramps.get((b, 'out'), 3)
        keys += [(a, OFF if fin else 0), (a + fin, 0), (b - fout, 0), (b, OFF)]
    return keys
def dip(keys, spans):
    """Add `db` over [a, b) (1 f ramps) on top of an envelope."""
    def at(f):
        v = keys[0][1]
        for (fa, da), (fb, db) in zip(keys, keys[1:]):
            if f >= fb: v = db
            elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
        return v
    marks = {f for f, _ in keys}
    for a, b, _ in spans: marks |= {a - 1, a, b - 1, b}
    return [(f, at(f) + sum(db for a, b, db in spans if a <= f < b)) for f in sorted(marks) if 0 <= f <= TOTAL]

def at(k, f):
    v = k[0][1]
    for (fa, da), (fb, db) in zip(k, k[1:]):
        if f >= fb: v = db
        elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
    return v
def env_of(segments, ramps, ramps_db=None):
    keys = gate(segments, ramps) if segments else [(0, 0.0)]
    if ramps_db:   # the sheet's gainRamps: [composition frame, dB re gainDb], linear between, flat outside
        pts = [tuple(p) for p in ramps_db]
        marks = sorted({f for f, _ in keys} | {f for f, _ in pts})
        keys = [(f, at(keys, f) + at(pts, f)) for f in marks]
    if keys[0][0] > 0: keys = [(0, keys[0][1])] + keys
    return keys
GATE_FADES = {}   # every segment edge takes 3 f (0 at frame 0 and at the end of the video)
FADES = {'B02-SH02-horn': (0, 3)}   # one-shot (fin, fout); default fout 2 f when the cue cuts a longer file
FILTERS = {}
def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, off=0.0, fin=0, fout=0, loop=False, env=None, rate=1.0, extra=()):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if abs(rate - 1) > 1e-6: chain += [f'asetrate={SR * rate:.2f}', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']   # before the head trim: a loop with an offset continues on the file's phase
    chain += list(extra)
    if off: chain += [f'atrim=start={off:.4f}', 'asetpts=PTS-STARTPTS']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    expr = f'{gain_db}'
    if env:
        expr += f'+({env[0][1]})'
        for k in range(1, len(env)):
            fa, da = env[k - 1]; fb, db = env[k]
            if fb == fa:
                expr += f'+({db - da})*gte(t+{start / FPS:.5f},{fb / FPS:.5f})'; continue
            expr += f'+({db - da})*clip((t+{start / FPS:.5f}-{fb / FPS:.5f}+{(fb - fa) / FPS:.5f})/{(fb - fa) / FPS:.5f},0,1)'
    chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[layer].append(f'[c{i}]')
    log.append(f'{cue:14s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:8s} {gain_db:+.1f} dB dur {dur} fade {fin}/{fout}{" loop" if loop else ""}{f" rate {rate}" if abs(rate - 1) > 1e-6 else ""}')

for c in SHEET['cues']:
    cue = c['cue']
    src = 'public/' + c['src']
    layer = c['layer']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0) + MASTER_DB
    start = c['frame'] + FRAME_NUDGE.get(cue, 0)
    segs = c.get('segments')
    env = env_of(segs, GATE_FADES.get(cue, {}), c.get('gainRamps')) if segs or c.get('gainRamps') else None
    if segs and not c.get('loop') and len(segs) > 1:   # a one-shot music cue with several segments: each segment restarts the file at its head (MUS-pad, MUS-vamp notes)
        for a, b in segs:
            assert probe(src) * FPS >= b - a - 1, f'{cue}: file shorter than segment {a}-{b}'
            piece(cue, layer, src, a, b - a, gain, env=env_of([[a, b]], GATE_FADES.get(cue, {}), c.get('gainRamps')), extra=FILTERS.get(cue, ()))
        continue
    if segs:
        assert segs[0][0] == start, cue
        dur = segs[-1][1] - start
        loop = bool(c.get('loop'))
        assert loop or probe(src) * FPS >= dur - 1, f'{cue}: file shorter than its segment'
        piece(cue, layer, src, start, dur, gain, loop=loop, env=env, extra=FILTERS.get(cue, ()))
        continue
    dur = min(c.get('playFrames', c['durationFrames']), TOTAL - start)   # playFrames: play only the first N frames of the file
    fin, fout = FADES.get(cue, (0, 2 if dur / FPS < probe(src) - 0.03 else 0))
    piece(cue, layer, src, start, dur, gain, fin=fin, fout=fout, env=env, extra=FILTERS.get(cue, ()))
# ---- build the stems ----
os.makedirs(STEMS, exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
outs = []
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}')
    bus = BUS.get(layer)
    if bus:
        pts = [(f / FPS, db) for f, db in bus]
        e = f'{10 ** (pts[-1][1] / 20):.5f}'
        for (ta, da), (tb, db) in reversed(list(zip(pts, pts[1:]))):
            if tb != ta: e = f'if(lt(t,{tb:.5f}),pow(10,({da}+({db}-{da})*(t-{ta:.5f})/{tb - ta:.5f})/20),{e})'
        filters[-1] += f",volume='if(lt(t,{pts[0][0]:.5f}),{10 ** (pts[0][1] / 20):.5f},{e})':eval=frame"
    filters[-1] += f'[{layer}]'
    outs.append(layer)
open('out/logs/ep63-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep63-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep63-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice stem: the track as the timeline plays it (unity) ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'pan=stereo|c0=c0|c1=c0,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
# ---- stems and the played stem ----
# Remotion's render upmixes the mono narration to stereo at -3.01 dB per channel (measured on the W5.3 draft by a two-source fit: voice
# 0.705, stem 0.998), while stereo files play at unity. The sheet's gains are set against the voice as dual mono (mix-levels.py), so the
# played stem is the model sum scaled by the same -3.01 dB: the render is the measured model, 3 dB down. The levels.stems stay in model
# scale. No peak guard or limiter: the rendered true peak is far under -1 dBTP.
PLAY = 10 ** (-3.0103 / 20)
def floats(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return array.array('f', raw[:N * 8])   # interleaved stereo
RNG = random.Random(62)
def write16(path, x):
    r = RNG.random   # TPDF dither (mix-levels.py rejects all-zero windows)
    pcm = array.array('h', [max(-32768, min(32767, round(s * 32767 + r() - r()))) for s in x])
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
layers = {l: floats(f'{STEMS}/{l}.f32' + EXT) for l in outs}
for l in outs: write16(f'{STEMS}/{l}' + EXT, layers[l])
write16(f'{STEMS}/voice' + EXT, floats(f'{STEMS}/voice.f32' + EXT))
write16(STEM_OUT, [sum(t) * PLAY for t in zip(*layers.values())])
tp = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', VOICE, '-i', STEM_OUT, '-filter_complex',
                     f'[0:a]pan=stereo|c0={PLAY}*c0|c1={PLAY}*c0,apad=whole_len={N}[v];[v][1:a]amix=inputs=2:normalize=0:duration=longest,ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
summ = tp[tp.rfind('Summary:'):]
print('mix as the render plays it:', ' '.join(l.strip() for l in summ.splitlines() if l.strip().startswith(('I:', 'Peak:'))))
