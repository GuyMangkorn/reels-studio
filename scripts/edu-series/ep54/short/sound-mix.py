#!/usr/bin/env python3
"""EDU-EP54-SHORT sound mix (Editor, W5.3, 29 Nov 2026; EDU-EP54-BOARD-R4, cue sheet scripts/edu-series/ep54/sound-cues.json, 59 cues,
1792 f at 30 fps, 48 kHz; FX54-R3c). Adapted from scripts/edu-series/ep52/short/sound-mix.py. Voice: the locked VOICE-R4 track at unity (played by
the timeline as it is). Places each cue at its composition frame at Ton's `gainDb` + the per-layer tuning (LAYER_DB, ADJ: set by
measurement with python3 -I scripts/mix-levels.py) plus the fades and ducks of the cue notes. Beds are one looped file each (phase
continues across cuts) gated by an envelope over their `segments`. Writes out/edu54/stems/{voice,bed,ambience,texture,accent}.wav
(levels.stems) and public/audio/edu/EDU-EP54-SHORT-draft-stem-v1.wav (all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep54/short/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1792
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep54/sound-cues.json'))
VOICE = 'public/narration/EDU-EP54-SHORT-narration-v4' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP54-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu54/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_lift-bossa-muzak_01.wav',
    'public/sfx/bed/bed_lift-bossa-muzak_02.wav',
    'public/sfx/bed/bed_pizz-tiptoe-layer_01.wav',
    'public/sfx/bed/bed_storybook-vibes-trumpet-bossa_01.wav',
    'public/sfx/bed/bed_warm-sincere-pad_01.wav',
    'public/sfx/comedy/comedy_arm-up-whoosh-pluck_02.wav',
    'public/sfx/comedy/comedy_cash-register-kaching_01.wav',
    'public/sfx/comedy/comedy_lone-cricket-chirp_01.wav',
    'public/sfx/comedy/comedy_pizz-count-pluck_01.wav',
    'public/sfx/comedy/comedy_record-scratch-wikka-stop_01.wav',
    'public/sfx/comedy/comedy_woodblock-tension-tick_01.wav',
    'public/sfx/electric/electric_office-phone-ring-far-muffled_01.wav',
    'public/sfx/electric/electric_parking-sensor-accelerate_01.wav',
    'public/sfx/foley/foley_comb-hair-zip_01.wav',
    'public/sfx/foley/foley_palm-hair-stroke_01.wav',
    'public/sfx/foley/foley_paper-scroll-unfurl-slap_01.wav',
    'public/sfx/foley/foley_shoe-squeak-single_01.wav',
    'public/sfx/foley/foley_watch-case-tap_01.wav',
    'public/sfx/foley/foley_watch-taps-eight_01.wav',
    'public/sfx/foley/foley_wheelchair-roll-back-stop_01.wav',
    'public/sfx/foley/foley_wheelchair-roll-sill-stop_01.wav',
    'public/sfx/impact/impact_bumper-tap-concrete_01.wav',
    'public/sfx/mechanical/mechanical_lift-door-close-thunk_01.wav',
    'public/sfx/mechanical/mechanical_lift-door-slide-open_01.wav',
    'public/sfx/mechanical/mechanical_lift-start-whoosh_01.wav',
    'public/sfx/reveal/reveal_harp-gliss-up_01.wav',
    'public/sfx/reveal/reveal_mirror-glint-airy_01.wav',
    'public/sfx/room/room_carpark-buzz-engine_01.wav',
    'public/sfx/room/room_crowd-grumble-office_01.wav',
    'public/sfx/room/room_lift-car-ride-hum_02.wav',
    'public/sfx/room/room_office-landing-air_01.wav',
    'public/sfx/room/room_storybook-lobby-warm_02.wav',
    'public/sfx/ui/ui_button-light-off-click_01.wav',
    'public/sfx/ui/ui_glass-pop-sparkle_01.wav',
    'public/sfx/ui/ui_idea-bell-bright_01.wav',
    'public/sfx/ui/ui_lift-ding-two-tone_01.wav',
    'public/sfx/ui/ui_lift-floor-tick_01.wav',
    'public/sfx/whoosh/whoosh_page-flip-paper_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert len(SHEET['cues']) == 59 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED)

MASTER_DB = 0.0   # the voice plays at unity from the timeline; the sheet's gains are relative to it
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 0.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'MUS-lift-back': 1.5, 'MUS-pad': -2.0}   # cue -> dB (beds back inside mix-levels targets; L15 background at 20 LU)
BUS = {}                  # layer -> [(frame, dB)] bus automation
# bed envelopes [(frame, dB re the cue's level)] built from the sheet's segments and notes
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

BEDS = {c['cue']: c for c in SHEET['cues'] if c.get('loop')}
def seg(cue): return BEDS[cue]['segments']
def env_of(segments, ramps, dips=(), ramps_db=()):
    keys = gate(segments, ramps)
    keys = dip(keys, list(dips)) if dips else keys
    for pts in ramps_db:   # extra automation [(frame, dB)], added on top; flat outside its points
        def at(k, f):
            v = k[0][1]
            for (fa, da), (fb, db) in zip(k, k[1:]):
                if f >= fb: v = db
                elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
            return v
        marks = sorted({f for f, _ in keys} | {f for f, _ in pts})
        keys = [(f, at(keys, f) + at(pts, f)) for f in marks]
    return keys
# the paper wipes [317, 329) and [942, 954) carry the lift <-> lobby crossfades
W1 = [[0, 329], [942, 1437], [1486, TOTAL]]
ENV = {
    'BED-LIFT': env_of(W1, {(329, 'out'): 12, (942, 'in'): 12, (1437, 'out'): 3, (1486, 'in'): 3, (TOTAL, 'out'): 3}),
    # fade in 1012-1042, out with the doors 1118-1142, in 1200-1230, -3 dB in B04-SH01, out with the closing doors 1577-1600
    'BED-LANDING': env_of(seg('BED-LANDING'), {(1012, 'in'): 30, (1142, 'out'): 24, (1200, 'in'): 30, (1437, 'out'): 3, (1486, 'in'): 3, (1600, 'out'): 23},
                          dips=[(1486, 1574, -3)]),
    'BED-LOBBY': env_of([[317, 954]], {(317, 'in'): 12, (954, 'out'): 12}),
    # thin from 779 (-5 dB over 12 f), gone 897-927
    'B02-SH01-grumble': env_of([[323, 927]], {(323, 'in'): 6, (927, 'out'): 30}, ramps_db=[[(779, 0), (791, -5)]]),
    # out on "เอ๊ะ" 142-157; crossfade into MUS-story across the first wipe
    'MUS-lift': env_of([[0, 329]], {(329, 'out'): 12}, ramps_db=[[(140, 0), (142, -60), (156, -60), (159, 0)]]),
    'MUS-story': env_of([[317, 581], [595, 954]], {(317, 'in'): 12, (581, 'out'): 2, (595, 'in'): 4, (954, 'out'): 12}),
    # -12 dB under L15; out at the car park and from the door thunk to B04-SH04; back [1674, 1698) at +9 dB over its cue level, dead stop (1 f) on the scratch
    'MUS-lift-back': env_of([[942, 1437], [1486, 1601], [1674, 1698]], {(942, 'in'): 12, (1437, 'out'): 2, (1486, 'in'): 4, (1601, 'out'): 2, (1674, 'in'): 1, (1698, 'out'): 1},
                            ramps_db=[[(1243, 0), (1247, -12), (1399, -12), (1405, 0)], [(1673, 0), (1674, 9)]]),
}
assert set(ENV) == set(BEDS), set(ENV) ^ set(BEDS)
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click
FADES = {'BED-CARPARK': (1, 1), 'END-chime': (0, 6), 'MUS-pad': (0, 6), 'MUS-pizz': (0, 8), 'B03-SH07-beep': (0, 1)}
DUR = {}
def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, off=0.0, fin=0, fout=0, loop=False, env=None, rate=1.0):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if abs(rate - 1) > 1e-6: chain += [f'asetrate={SR * rate:.2f}', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']   # before the head trim: a loop with an offset continues on the file's phase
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
    if c.get('loop') or cue in ENV:
        piece(cue, layer, src, 0, TOTAL, gain, loop=True, env=ENV[cue])
        continue
    fdur = probe(src)
    dur = DUR.get(cue, c['durationFrames'])
    fin, fout = FADES.get(cue, (0, 2 if dur / FPS < fdur - 0.03 else 0))
    piece(cue, layer, src, c['frame'], min(dur, TOTAL - c['frame']), gain, fin=fin, fout=fout)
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
open('out/logs/ep54-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep54-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep54-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice stem: the locked track as the timeline plays it (unity) ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'pan=stereo|c0=c0|c1=c0,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
def dither(src, dst):   # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows; s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    '[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample=%d[a]' % N, '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)
for layer in outs + ['voice']: dither(f'{STEMS}/{layer}.f32' + EXT, f'{STEMS}/{layer}' + EXT)
# ---- voice stem: the locked track as the timeline plays it (unity), again after the dither pass ----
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
RNG = random.Random(54)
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
