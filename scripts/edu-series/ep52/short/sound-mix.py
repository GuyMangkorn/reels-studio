#!/usr/bin/env python3
"""EDU-EP52-SHORT sound mix (Editor, W5.3, 29 Nov 2026; EDU-EP52-BOARD-R6, cue sheet scripts/edu-series/ep52/sound-cues.json, 3 beds +
45 other cue rows (48 rows), 1869 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep50/short/sound-mix.py. Voice: the locked VOICE-R2
track at unity (played by the timeline as it is). Places each cue at its composition frame at Ton's `gainDb` + the per-layer tuning
(LAYER_DB, ADJ: set by measurement with python3 -I scripts/mix-levels.py) plus the cue-note fades. Beds are one looped file each (phase
continues across cuts) gated by an envelope over their `segments`. Writes out/edu52/stems/{voice,bed,ambience,texture,accent}.wav
(levels.stems) and public/audio/edu/EDU-EP52-SHORT-draft-stem-v1.wav (all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep52/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1869
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep52/sound-cues.json'))
VOICE = 'public/narration/EDU-EP52-SHORT-narration-v2' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP52-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu52/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/city/city_bangkok-road-morning-birds_01.wav',
    'public/sfx/comedy/comedy_bassoon-deadpan-note_01.wav',
    'public/sfx/comedy/comedy_pizz-sneaky-tiptoe-120_01.wav',
    'public/sfx/comedy/comedy_squish-rubber-squeeze-long_01.wav',
    'public/sfx/comedy/comedy_squish-rubber-squeeze_01.wav',
    'public/sfx/comedy/comedy_stomach-gurgle-alarm-long_01.wav',
    'public/sfx/comedy/comedy_stomach-gurgle-alarm_01.wav',
    'public/sfx/comedy/comedy_stomach-gurgle-question_01.wav',
    'public/sfx/comedy/comedy_stomach-gurgle-tiny_01.wav',
    'public/sfx/comedy/comedy_toy-squeak-tiny_01.wav',
    'public/sfx/comedy/comedy_trumpet-yawn-muted_01.wav',
    'public/sfx/comedy/comedy_tuba-bwomp-two-note_01.wav',
    'public/sfx/comedy/comedy_ukulele-smug-strum-stop_01.wav',
    'public/sfx/electric/electric_countdown-blip-soft_01.wav',
    'public/sfx/electric/electric_taxi-meter-beep_01.wav',
    'public/sfx/foley/foley_belly-two-pats_01.wav',
    'public/sfx/foley/foley_car-door-click-thunk-38f_01.wav',
    'public/sfx/foley/foley_ice-cup-click_01.wav',
    'public/sfx/foley/foley_leather-seat-creak-small_01.wav',
    'public/sfx/foley/foley_nail-tap-plastic-cup_01.wav',
    'public/sfx/foley/foley_plastic-cup-tock_01.wav',
    'public/sfx/foley/foley_straw-slurp-iced-cut_01.wav',
    'public/sfx/foley/foley_straw-two-sips-ice_01.wav',
    'public/sfx/foley/foley_suitcase-zipper-shut_01.wav',
    'public/sfx/foley/foley_throat-gulp-tiny_01.wav',
    'public/sfx/foley/foley_vinyl-seat-creak_01.wav',
    'public/sfx/mechanical/mechanical_bell-fire-three-strike_01.wav',
    'public/sfx/mechanical/mechanical_lever-ratchet-clunk_01.wav',
    'public/sfx/room/room_inside-belly-wash_01.wav',
    'public/sfx/room/room_taxi-cab-idle-hush_01.wav',
    'public/sfx/stinger/stinger_pluck-wow-bright_01.wav',
    'public/sfx/tension/tension_violin-tremolo-thin-rise_01.wav',
    'public/sfx/ui/ui_countdown-tick-low_01.wav',
    'public/sfx/vehicle/vehicle_car-horn-far-single_01.wav',
    'public/sfx/vehicle/vehicle_sedan-brake-squeak-stop_01.wav',
    'public/sfx/vehicle/vehicle_sedan-pull-away-interior_01.wav',
    'public/sfx/water/water_plop-soft-settle_01.wav',
    'public/sfx/water/water_splash-small-round_01.wav',
    'public/sfx/whoosh/whoosh_soft-dive-in_01.wav',
    'public/sfx/whoosh/whoosh_zip-bright-falling_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 48 and {c['id'] for c in SHEET['cues']} <= set(SRC)

MASTER_DB = 0.0   # the voice plays at unity from the timeline; the sheet's gains are relative to it
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 0.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {}                  # cue -> dB
BUS = {}                  # layer -> [(frame, dB)] bus automation
# bed envelopes [(frame, dB re the cue's level)] built from the sheet's segments and notes (BED-cab, BED-gut, BED-street)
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
ENV = {
    # 3 f fades at each cut; 703-713 crossfade into BED-gut; -3 dB under L06 [478,527); -3 dB more [1747,1863); fade out 1857-1863
    'BED-cab': dip(gate(BEDS['BED-cab']['segments'], {(713, 'out'): 10, (1863, 'out'): 6}), [(478, 527, -3), (1747, 1863, -3)]),
    'BED-gut': gate(BEDS['BED-gut']['segments'], {(703, 'in'): 10}),
    'BED-street': gate(BEDS['BED-street']['segments'], {}),
}
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click
FADES = {'B02-SH01-door': (0, 6), 'B01-SH03-pizz': (0, 0), 'B04-SH02-uke': (0, 0), 'B02-SH05-tremolo': (0, 0)}
# cue notes that move an end before the sheet window (frames): door gone by 266, bassoon cut at the shot end 1199
DUR = {'B02-SH01-door': 49, 'B03-SH04-bassoon': 15}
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
    src = SRC[c['id']]
    layer = c['layer']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0) + MASTER_DB
    if c.get('loop'):
        piece(cue, layer, src, 0, TOTAL, gain, loop=True, env=ENV[cue])
        continue
    fdur = probe(src)
    dur = DUR.get(cue, c['durationFrames'])
    fin, fout = FADES.get(cue, (0, 2 if dur / FPS < fdur - 0.03 else 0))
    for frame in c.get('frames') or [c['frame']]:
        extra = (c.get('frameGainDb') or {}).get(str(frame), 0)
        piece(f'{cue}@{frame}' if c.get('frames') else cue, layer, src, frame, min(dur, TOTAL - frame), gain + extra, fin=fin, fout=fout)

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
open('out/logs/ep52-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep52-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep52-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice stem: the locked track as the timeline plays it (unity), padded to 1869 f ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'aformat=channel_layouts=stereo,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
def dither(src, dst):   # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows; s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    '[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample=%d[a]' % N, '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)
for layer in outs + ['voice']: dither(f'{STEMS}/{layer}.f32' + EXT, f'{STEMS}/{layer}' + EXT)
mix = ''.join(f'[{k}:a]' for k in range(len(outs)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f'{STEMS}/{l}.f32' + EXT] for l in outs), []) + ['-filter_complex', f'{mix}amix=inputs={len(outs)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', f'{STEMS}/sum.tmp' + EXT], check=True)
def peak(*files):
    fl = sum((['-i', f] for f in files), [])
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest,astats=measure_overall=Peak_level'
    pk = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l for l in pk.splitlines() if 'Peak level dB' in l][-1]
print('sound stem (no voice):', peak(f'{STEMS}/sum.tmp' + EXT))
print('voice + sound sum:', peak(f'{STEMS}/sum.tmp' + EXT, f'{STEMS}/voice.f32' + EXT))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{STEMS}/sum.tmp' + EXT, '-c:a', 'pcm_s16le', STEM_OUT], check=True)
