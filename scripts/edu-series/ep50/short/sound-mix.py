#!/usr/bin/env python3
"""EDU-EP50-SHORT sound mix (Editor, W5.3, 28 Nov 2026; EDU-EP50-BOARD-R2, cue sheet scripts/edu-series/ep50/sound-cues.json, 42 placements,
1864 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep48/short/sound-mix.py. Voice: the locked VOICE-R1 track with the gain rides in
VOICE_RIDE. Places each cue at its composition frame at Ton's `gainDb` + the per-layer tuning (LAYER_DB, ADJ, ENV: set by measurement with
python3 -I scripts/mix-levels.py) plus the cue-note fades. Writes out/edu50/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems),
public/audio/edu/EDU-EP50-SHORT-voice-mix-v1.wav (dual-mono) and public/audio/edu/EDU-EP50-SHORT-draft-stem-v1.wav (sound layers baked).
Run: python3 -I scripts/edu-series/ep50/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1864
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep50/sound-cues.json'))
VOICE = 'public/narration/EDU-EP50-SHORT-narration-v1' + EXT
NARR = 'public/audio/edu/EDU-EP50-SHORT-voice-mix-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP50-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu50/stems'
VOICE_RIDE = []   # (ramp in from, full from, full to, back at, dB)
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_glass-pad-sustain_01.wav',
    'public/sfx/comedy/comedy_alto-sax-hold-note_01.wav',
    'public/sfx/comedy/comedy_alto-sax-romance-lick_01.wav',
    'public/sfx/comedy/comedy_bassoon-low-smug_01.wav',
    'public/sfx/comedy/comedy_buzz-riser-nasal-low_01.wav',
    'public/sfx/comedy/comedy_buzz-riser-nasal_01.wav',
    'public/sfx/comedy/comedy_droop-plink_01.wav',
    'public/sfx/comedy/comedy_marimba-band-sneaky-bar_01.wav',
    'public/sfx/comedy/comedy_marimba-deadpan-phrase_01.wav',
    'public/sfx/comedy/comedy_marimba-tiptoe_01.wav',
    'public/sfx/comedy/comedy_snort-nasal-snigger_01.wav',
    'public/sfx/comedy/comedy_trombone-wah-four-fall_01.wav',
    'public/sfx/comedy/comedy_tuba-bwomp-bend_01.wav',
    'public/sfx/creature/creature_hiss-soft-breathy_01.wav',
    'public/sfx/creature/creature_throat-swell-leather_01.wav',
    'public/sfx/foley/foley_balloon-puff-deep_01.wav',
    'public/sfx/foley/foley_balloon-puff-pair-tiny_01.wav',
    'public/sfx/foley/foley_balloon-puff-small_01.wav',
    'public/sfx/foley/foley_bark-creak-small-press_01.wav',
    'public/sfx/foley/foley_bark-scratch-steps-four_01.wav',
    'public/sfx/foley/foley_eye-click-leaf-flex_01.wav',
    'public/sfx/foley/foley_eye-click-pair-heavy_01.wav',
    'public/sfx/foley/foley_eye-swivel-click-wet_01.wav',
    'public/sfx/foley/foley_green-branch-creak-dip_01.wav',
    'public/sfx/impact/impact_bass-pizz-bark-scrape_01.wav',
    'public/sfx/impact/impact_bass-pizz-step_01.wav',
    'public/sfx/nature/nature_leaf-settle-faint_01.wav',
    'public/sfx/nature/nature_rainforest-insects-only_01.wav',
    'public/sfx/nature/nature_rainforest-morning-branch_01.wav',
    'public/sfx/reveal/reveal_brass-swell-warm_01.wav',
    'public/sfx/reveal/reveal_crystal-bell-ding_01.wav',
    'public/sfx/reveal/reveal_glass-shimmer-fall_01.wav',
    'public/sfx/reveal/reveal_glass-shimmer-rise-short_01.wav',
    'public/sfx/stinger/stinger_marimba-pluck-deadpan_01.wav',
    'public/sfx/stinger/stinger_standoff-brass-woodblock_01.wav',
    'public/sfx/ui/ui_glass-tick-seven-step_01.wav',
    'public/sfx/ui/ui_glass-tick-soft_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 42 and {c['id'] for c in SHEET['cues']} <= set(SRC)

MASTER_DB = -0.6   # voice and sound alike, so voice + sound stays <= -1 dBTP
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 5.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'B01-SH03-band': 1.0, 'B04-SH04-wah': -5.0, 'B05-SH02-marimba': -5.0}   # band: B01 bed dV above 20; wah tail sits in the drop before L17; marimba under the L18 punchline
BUS = {}                  # layer -> [(frame, dB)] bus automation
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click, a cut loop 3 f
FADES = {'BED-forest': (0, 3), 'BED-insects-B02': (4, 4), 'BED-insects-B05': (0, 4), 'B01-SH01-riser': (0, 0), 'B03-SH05-swell': (0, 4)}
# per-cue envelopes [(frame, dB re the cue's level)], linear in dB, held at both ends
ENV = {'BED-forest': [(474, 0), (478, -90), (550, -90), (554, 0), (973, 0), (981, -20), (1268, -20), (1272, 0), (1602, 0), (1606, -90), (1618, -90), (1622, 0)]}
# cue notes that move an end past the sheet window (frames)
DUR = {'B03-SH05-swell': 29}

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
    off = float(c.get('startFromSec') or 0)
    fdur = probe(src) - off
    start, dur = c['frame'], DUR.get(cue, c['durationFrames'])
    loop = bool(c.get('loop')) and dur / FPS > fdur + 0.02   # a one-shot a few ms shorter than its window is not repeated
    fin, fout = FADES.get(cue, (0, None))
    if fout is None: fout = 3 if loop else (2 if dur / FPS < fdur - 0.03 else 0)
    assert loop or dur / FPS <= fdur + 0.05, (cue, fdur, dur / FPS)
    piece(cue, layer, src, start, dur, gain, off=off, fin=fin, fout=fout, loop=loop, env=ENV.get(cue))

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
open('out/logs/ep50-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep50-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep50-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: the locked VOICE-R1 track with the ride, mono, padded to 1864 f ----
ride = '+'.join(f'{db}*clip((t*{FPS}-{a})/{b - a},0,1)*clip(({d_}-t*{FPS})/{d_ - c_},0,1)' for a, b, c_, d_, db in VOICE_RIDE) or '0'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f"aformat=channel_layouts=mono,volume='pow(10,({MASTER_DB}+{ride})/20)':eval=frame,alimiter=limit=0.84:level=disabled,apad=whole_len={N},atrim=end_sample={N},pan=stereo|c0=c0|c1=c0", '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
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
