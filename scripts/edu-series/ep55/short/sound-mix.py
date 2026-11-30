#!/usr/bin/env python3
"""EDU-EP55-SHORT sound mix (Editor, W5.3, 30 Nov 2026; EDU-EP55-BOARD-R4, cue sheet scripts/edu-series/ep55/sound-cues.json, 60 cues,
1802 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep54/short/sound-mix.py. Voice: builds narration v2 from the locked VOICE-R1
track (v1) with only MUM's L17 filtered (heard through the bathroom door); the timeline plays v2 at unity. Places each cue at its
composition frame at Ton's `gainDb` + gainRamps + the per-layer tuning (LAYER_DB, ADJ: set by measurement with
python3 -I scripts/mix-levels.py). Cues with `segments` or `loop` start their file at the cue frame (loop phase therefore counts from
there; SHOE-taps starts at frame 0, so it is on the composition clock) and are gated to the segments. The hose is low-passed at 6 kHz.
Writes out/edu55/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems) and
public/audio/edu/EDU-EP55-SHORT-draft-stem-v1.wav (all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep55/short/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1802
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep55/sound-cues.json'))
VOICE_V1 = 'public/narration/EDU-EP55-SHORT-narration-v1' + EXT
VOICE = 'public/narration/EDU-EP55-SHORT-narration-v2' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP55-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu55/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_alarm-vamp-brass-hat_01.wav',
    'public/sfx/bed/bed_boss-fight-drone-pulse_01.wav',
    'public/sfx/bed/bed_lazy-halftime-pizz_01.wav',
    'public/sfx/bed/bed_pee-tiptoe-groove_01.wav',
    'public/sfx/bed/bed_tense-tiptoe-groove_01.wav',
    'public/sfx/bed/bed_warm-fact-pad_01.wav',
    'public/sfx/city/city_soi-late-afternoon-birds_01.wav',
    'public/sfx/city/city_traffic-idle-in-car_01.wav',
    'public/sfx/comedy/comedy_gloss-floor-squeak_01.wav',
    'public/sfx/comedy/comedy_gloss-floor-squeak_02.wav',
    'public/sfx/comedy/comedy_hall-elastic-stretch_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-droop_01.wav',
    'public/sfx/comedy/comedy_two-tone-klaxon_01.wav',
    'public/sfx/foley/foley_grocery-bag-drop-tile_01.wav',
    'public/sfx/foley/foley_key-ring-jangle-big_01.wav',
    'public/sfx/foley/foley_key-ring-jangle-big_02.wav',
    'public/sfx/foley/foley_key-ring-rattle-lock-plate_01.wav',
    'public/sfx/foley/foley_key-ring-rattle-lock-plate_02.wav',
    'public/sfx/foley/foley_key-tink-brass-plate_01.wav',
    'public/sfx/foley/foley_leather-sole-taps-4f_01.wav',
    'public/sfx/foley/foley_locked-knob-rattle-twice_01.wav',
    'public/sfx/foley/foley_phone-from-pocket_01.wav',
    'public/sfx/foley/foley_rubber-steps-toy-metal_01.wav',
    'public/sfx/foley/foley_shoe-squeak-tight_02.wav',
    'public/sfx/foley/foley_sole-stamp-tile_01.wav',
    'public/sfx/mechanical/mechanical_bathroom-extractor-hum_01.wav',
    'public/sfx/mechanical/mechanical_camera-shutter-single_01.wav',
    'public/sfx/mechanical/mechanical_key-into-lock-click_01.wav',
    'public/sfx/mechanical/mechanical_lock-turn-clack_01.wav',
    'public/sfx/mechanical/mechanical_mushroom-button-clunk_01.wav',
    'public/sfx/mechanical/mechanical_pipe-knock-wall_01.wav',
    'public/sfx/mechanical/mechanical_wood-door-creak-open_01.wav',
    'public/sfx/room/room_hall-ceiling-fan-tick_01.wav',
    'public/sfx/room/room_toy-control-room-servo_01.wav',
    'public/sfx/stinger/stinger_brass-stab-triumphant_01.wav',
    'public/sfx/ui/ui_block-swoosh-bonk_02.wav',
    'public/sfx/ui/ui_cartoon-monitor-blip_01.wav',
    'public/sfx/ui/ui_notification-ding_01.wav',
    'public/sfx/vehicle/vehicle_car-horn-far-single_01.wav',
    'public/sfx/vocal/vocal_muffled-humming-behind-door_01.wav',
    'public/sfx/water/water_hose-spray-loop_01.wav',
    'public/sfx/water/water_shower-behind-door-onset_01.wav',
    'public/sfx/whoosh/whoosh_rise-into-head-pop_01.wav',

]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert len(SHEET['cues']) == 60 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED)

# ---- narration v2: MUM L17 (track 51.48-53.64 s) behind the bathroom door; every other sample is v1's ----
MUM = (51.36, 53.84)          # inside the gaps around L17 (L16 ends 51.16, L18 starts 53.96)
MUM_FILTER = 'highpass=f=140,lowpass=f=1700,lowpass=f=2600,aecho=0.85:0.75:17|29:0.24|0.16'
MUM_LEVEL_DB = -1.5           # active RMS re the dry line
def mono(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', path] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return array.array('f', subprocess.run(cmd, check=True, capture_output=True).stdout)
def narration_v2():
    dry = mono(VOICE_V1)
    a, b = (round(t * SR) for t in MUM)
    part = f'atrim=start_sample={a}:end_sample={b},asetpts=PTS-STARTPTS'
    seg_dry = dry[a:b]
    wet = mono(VOICE_V1, part + ',' + MUM_FILTER)[:b - a]
    wet.extend([0.0] * (b - a - len(wet)))
    def active(x):
        w = [sum(s * s for s in x[i:i + 480]) / 480 for i in range(0, len(x) - 480, 480)]
        w = [v for v in w if v > max(w) / 100]
        return math.sqrt(sum(w) / len(w))
    g = active(seg_dry) / active(wet) * 10 ** (MUM_LEVEL_DB / 20)
    ramp = SR // 50
    out = array.array('f', dry)
    for i in range(b - a):
        k = min(1.0, i / ramp, (b - a - i) / ramp)
        out[a + i] = seg_dry[i] * (1 - k) + wet[i] * g * k
    with wave.open(VOICE, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(array.array('h', [max(-32768, min(32767, round(s * 32768))) for s in out]).tobytes())
    print(f'narration v2: L17 filtered, gain {20 * math.log10(g):+.1f} dB')
narration_v2()

MASTER_DB = 0.0   # the voice plays at unity from the timeline; the sheet's gains are relative to it
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 2.5, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
# Draft r2 (Boss fix 2): the hose man is now the next-door neighbour, near, screen LEFT: panned left, +2 dB, low-pass opened.
ADJ = {'MUS-drone': -2.5, 'BED-STREET-HOSE': 2.0}   # cue -> dB (B05 background at its limit)
# frames moved off the sheet to follow moved picture actions (for Ton to confirm): the block icon now pops at B04-SH02 local 42
# (G1064); the swoosh-bonk's bonk is 5 f into the file, so the cue goes from G1063 to G1059.
FRAME_NUDGE = {'B04-SH02-block': -4}
BUS = {}                  # layer -> [(frame, dB)] bus automation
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
# fades of the gated cues at their segment edges (frames); any edge not listed takes 3 f (0 at frame 0 and at the end of the video)
GATE_FADES = {
    'MUS-groove': {(186, 'out'): 4, (305, 'in'): 4, (574, 'out'): 3, (644, 'in'): 3, (731, 'out'): 3},
    'MUS-lazy': {(186, 'in'): 4, (305, 'out'): 4},
    'MUS-vamp': {(822, 'out'): 1},
    'MUS-tense': {(889, 'out'): 2},
    'MUS-pad': {(889, 'in'): 6, (1022, 'out'): 6},
    'MUS-drone': {(1268, 'in'): 3, (1536, 'out'): 1},
    'BED-TRAFFIC': {(186, 'in'): 1, (249, 'out'): 1},
    'BED-STREET-HOSE': {(1082, 'in'): 1, (1199, 'out'): 12},
    'BED-HALL': {(1175, 'in'): 12, (1802, 'out'): 0},
    'SHOE-taps': {(475, 'out'): 1, (517, 'in'): 1},
}
# one-shot fades (fin, fout); every other cut inside a file takes a 2 f de-click
FADES = {'B06-SH02-shower': (0, 0), 'B06-SH01-hum': (0, 0), 'B03-SH03-klaxon': (0, 1), 'B06-SH03-klaxon': (0, 1), 'B05-SH01-brass': (0, 2)}
FILTERS = {'BED-STREET-HOSE': ['lowpass=f=9000', 'pan=stereo|c0=c0|c1=0.4*c1']}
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
    if segs:
        assert segs[0][0] == start, cue
        dur = segs[-1][1] - start
        loop = bool(c.get('loop'))
        assert loop or probe(src) * FPS >= dur - 1, f'{cue}: file shorter than its segment'
        piece(cue, layer, src, start, dur, gain, loop=loop, env=env, extra=FILTERS.get(cue, ()))
        continue
    dur = min(c['durationFrames'], TOTAL - start)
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
open('out/logs/ep55-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep55-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep55-sound-filter.txt']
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
RNG = random.Random(55)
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
