#!/usr/bin/env python3
"""EDU-EP49-SHORT sound mix (Editor, W5.3, re-cut R2, 28 Nov 2026; EDU-EP49-BOARD-R2, cue sheet EDU-EP49-CUES-R2 = sound-cues.json, 32 placements,
1673 f at 30 fps, 48 kHz). Voice: the locked VOICE-R1 track (VOICE_RIDE below). Places each cue at the sheet's frame with its gainDb or
gainEnvelope, then the Editor changes: MOVE (fixlist S-03, scribble note), ENV (AMB-FOREST only), LAYER_DB / ADJ (set by
measurement with python3 -I scripts/mix-levels.py).
Writes out/EDU-EP49-SHORT/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems), public/audio/edu/EDU-EP49-SHORT-voice-mix-v1.wav
(dual-mono) and public/audio/edu/EDU-EP49-SHORT-draft-stem-v1.wav (all sound layers baked, stereo).
Run from the repository root: python3 -I scripts/edu-series/ep49/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'
FPS, SR, TOTAL = 30, 48000, 1673
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep49/short/sound-cues.json'))
VOICE = 'public/narration/EDU-EP49-SHORT-narration-v1' + EXT
NARR = 'public/audio/edu/EDU-EP49-SHORT-voice-mix-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP49-SHORT-draft-stem-v1' + EXT
STEMS = 'out/EDU-EP49-SHORT/stems'
# (ramp in from, full from, full to, back at, dB): L15 (f1341-1427) is the quietest narrator line (voice.md watchlist)
VOICE_RIDE = [(1338, 1341, 1427, 1432, 1.5)]
MASTER_DB = -0.6
LAYER_DB = {'bed': 0.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
# per cue, on top of the sheet: beds and quiet ambiences lifted off the 'may vanish' warnings, B03 and the "ten minutes ago" line opened up
ADJ = {'MUS-PULSE': 4.0, 'MUS-SCIENCE': 3.5, 'AMB-ROOM': 4.0, 'AMB-LOT': 4.0, 'SFX-WB-DROP': -3.0,
       'SFX-STEPS-MARCH': -2.0, 'SFX-SWELL': -1.5, 'MUS-DRONE': -1.0}
# new file-start frames: S-03 (picture break f107, file peak +0.4 s); the map trace starts at B05-SH01 local f6 (f1236), the cue note says follow it
MOVE = {'SFX-MIST-SNAP': 95, 'SFX-SCRIBBLE': 1236}
# absolute [frame, dB] replacing the sheet's envelope
ENV = {'AMB-FOREST': [(0, -20), (574, -20), (577, -25), (612, -25), (616, -19.5), (830, -19.5), (842, -60)]}   # dip under L07
# a loop or a cut inside a file takes a short de-click; (fade in, fade out) in frames
FADES = {'MUS-STRUT': (0, 0)}   # HARD STOP at f577: the envelope is silent there, no tail

# every sound file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_marimba-curious-pulse_01.wav',
    'public/audio/bed/bed_marimba-explainer-clean_01.wav',
    'public/audio/bed/bed_pizz-strut-jaunty_01.wav',
    'public/audio/nature/nature_pine-mist-wind_01.wav',
    'public/audio/outdoor/outdoor_lot-afternoon-birds_01.wav',
    'public/audio/room/room_paper-air-soft_02.wav',
    'public/audio/tension/tension_bowed-drone-rise-d_01.wav',
    'public/sfx/comedy/comedy_pluck-left-right_01.wav',
    'public/sfx/comedy/comedy_woodblock-count-rise_01.wav',
    'public/sfx/comedy/comedy_woodblock-count-rise_02.wav',
    'public/sfx/comedy/comedy_woodblock-count-rise_03.wav',
    'public/sfx/comedy/comedy_woodblock-deadpan-stop_01.wav',
    'public/sfx/foley/foley_boot-skid-dirt_01.wav',
    'public/sfx/foley/foley_hiker-pant-short_01.wav',
    'public/sfx/foley/foley_pencil-loop-scribble_01.wav',
    'public/sfx/foley/foley_trail-march-heavy_03.wav',
    'public/sfx/foley/foley_trail-walk-brisk_01.wav',
    'public/sfx/foley/foley_trail-walk-relaxed_03.wav',
    'public/sfx/foley/foley_xmark-stamp-soft_01.wav',
    'public/sfx/nature/nature_bush-part-rustle_01.wav',
    'public/sfx/reveal/reveal_map-chime-whimsy_01.wav',
    'public/sfx/reveal/reveal_marimba-curve-resolve_01.wav',
    'public/sfx/stinger/stinger_pizz-deadpan-drop_02.wav',
    'public/sfx/stinger/stinger_pizz-low-eerie_01.wav',
    'public/sfx/tension/tension_bowed-swell-shock_01.wav',
    'public/sfx/tension/tension_ghost-wind-shimmer_01.wav',
    'public/sfx/ui/ui_highlight-ding-clean_01.wav',
    'public/sfx/vehicle/vehicle_car-horn-double-tap_01.wav',
    'public/sfx/vehicle/vehicle_parked-cooling-ticks_01.wav',
    'public/sfx/whoosh/whoosh_mist-snap-away_01.wav',
]
assert sorted(PLACED) == sorted({'public/' + c['path'] for c in SHEET['cues']})
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == SHEET['cueCount'] == 32

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}, []
for c in SHEET['cues']:
    cue, layer = c['cue'], c['layer']
    src = 'public/' + c['path']
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    start, dur, off = MOVE.get(cue, c['frame']), c['durationFrames'], float(c.get('fileOffsetSec') or 0)
    loop = bool(c.get('loop')) and dur / FPS > probe(src) - off + 0.02
    span = min(dur, TOTAL - start) / FPS
    base = LAYER_DB[layer] + ADJ.get(cue, 0) + MASTER_DB
    env = ENV.get(cue) or c.get('gainEnvelope') or [(start, c['gainDb'])]
    env = [(float(f), float(d)) for f, d in env]
    # piecewise linear in dB over composition frames, held at both ends; t is file time, so the frame is start + t*FPS
    g = f'({start}+t*{FPS})'
    expr = f'{env[0][1]}'
    for (fa, da), (fb, db) in zip(env, env[1:]):
        expr += f'+({db - da})*clip(({g}-{fa})/{max(fb - fa, 0.001)},0,1)'
    fin, fout = FADES.get(cue, (0, 3 if loop or span < probe(src) - off - 0.03 else 0))
    chain = ['aformat=channel_layouts=stereo', f'aresample={SR}']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    if off: chain += [f'atrim=start={off:.4f}', 'asetpts=PTS-STARTPTS']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS', f"volume='pow(10,({base}+{expr})/20)':eval=frame"]
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]asetnsamples=n=256,' + ','.join(chain) + f'[c{i}]')
    labels[layer].append(f'[c{i}]')
    log.append(f'{cue:18s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:8s} base {base:+.1f} env {env} fade {fin}/{fout}{" loop" if loop else ""}')

os.makedirs(STEMS, exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
open('out/logs/ep49-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep49-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep49-sound-filter.txt']
for layer in labels: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

ride = '+'.join(f'{db}*clip((t*{FPS}-{a})/{b - a},0,1)*clip(({d_}-t*{FPS})/{d_ - c_},0,1)' for a, b, c_, d_, db in VOICE_RIDE)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f"aformat=channel_layouts=mono,asetnsamples=n=256,volume='pow(10,({MASTER_DB}+{ride})/20)':eval=frame,alimiter=limit=0.84:level=disabled,apad=whole_len={N},atrim=end_sample={N},pan=stereo|c0=c0|c1=c0", '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)

def dither(src, dst):   # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows; s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    f'[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample={N}[a]', '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)
for layer in list(labels) + ['voice']: dither(f'{STEMS}/{layer}.f32' + EXT, f'{STEMS}/{layer}' + EXT)
sources = [f'{STEMS}/{l}.f32' + EXT for l in labels]
mix = ''.join(f'[{k}:a]' for k in range(len(sources)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f] for f in sources), []) + ['-filter_complex', f'{mix}amix=inputs={len(sources)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', f'{STEMS}/sum.tmp' + EXT], check=True)

def stats(files, a=None, b=None):
    fl = sum((['-i', f] for f in files), [])
    trim = f',atrim=start={a / FPS}:end={b / FPS}' if a is not None else ''
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest{trim},astats=measure_overall=Peak_level'
    err = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l for l in err.splitlines() if 'Peak level dB' in l][-1].split(':')[-1].strip()
SUM, V = f'{STEMS}/sum.tmp' + EXT, f'{STEMS}/voice.f32' + EXT
print('peak dBFS  sound stem', stats([SUM]), '| voice+sound', stats([SUM, V]))
print('silent beat f1328-1337: sound peak', stats([SUM], 1328, 1338), '| voice peak', stats([V], 1328, 1338))
print('strut hard stop: bed peak f567-577', stats([f'{STEMS}/bed.f32' + EXT], 567, 577), '| f577-590', stats([f'{STEMS}/bed.f32' + EXT], 577, 590))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SUM, '-c:a', 'pcm_s16le', STEM_OUT], check=True)
