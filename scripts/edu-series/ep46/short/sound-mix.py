#!/usr/bin/env python3
"""EDU-EP46-SHORT sound mix (Editor, W5.3 draft cut, EDU-EP46-DRAFT-R1, 2026-11-26; scene sheet EDU-EP46-SCENES-R2, cue sheet scripts/edu-series/ep46/short/sound-cues.json,
37 placements, 1770 f at 30 fps, 48 kHz). Voice: out/ep46/voice/ep46-voice-track-x1.00-R2.wav (VOICE-R2, user-passed, no treatment; the L09 meow is in that track, dry).
Places each cue at its integer composition frame (`frame` = file start; the attack lands on `anchorFrame`) at Ton's `gainDb` + the per-layer tuning (LAYER_DB, ADJ, BUS: set by
measurement with python3 -I scripts/mix-levels.py scripts/edu-series/ep46/short/sound-cues.json) and Ton's gainEnvelope points (the f652-f663 silence under "จม" comes from them).
Writes
  out/ep46/stems/{voice,bed,ambience,texture,accent}.wav   (levels.stems; dithered s16)
  public/narration/EDU-EP46-SHORT-narration-v1.wav          (the voice, mono 48 kHz s16, padded to 1770 f)
  public/audio/edu/EDU-EP46-SHORT-draft-stem-v1.wav         (bed + ambience + texture + accent baked, stereo s16)
Run: python3 -I scripts/edu-series/ep46/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1770
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep46/short/sound-cues.json'))
VOICE = 'out/ep46/voice/ep46-voice-track-x1.00-R2' + EXT
NARR = 'public/narration/EDU-EP46-SHORT-narration-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP46-SHORT-draft-stem-v1' + EXT
STEMS = 'out/ep46/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_musicbox-glockenspiel-hopeful_01.wav',
    'public/audio/bed/bed_musicbox-last-phrase-chime_01.wav',
    'public/audio/bed/bed_musicbox-lullaby-resolved_01.wav',
    'public/audio/bed/bed_musicbox-lullaby-theme_01.wav',
    'public/audio/bed/bed_musicbox-lullaby-warm_01.wav',
    'public/audio/comedy/comedy_pluck-bend-down-two-note_01.wav',
    'public/audio/creature/creature_cat-purr-contented_01.wav',
    'public/audio/creature/creature_cat-purr-old-slow_01.wav',
    'public/audio/foley/foley_cat-cushion-rustle_01.wav',
    'public/audio/foley/foley_cat-wool-flop_01.wav',
    'public/audio/foley/foley_claw-scratch-wet-wood_01.wav',
    'public/audio/foley/foley_feather-cushion-pfff_01.wav',
    'public/audio/foley/foley_soap-bubble-pop_01.wav',
    'public/audio/mechanical/mechanical_engine-room-warm_01.wav',
    'public/audio/nature/nature_open-sea-plank_01.wav',
    'public/audio/outdoor/outdoor_steel-deck-cold-wind_01.wav',
    'public/audio/outdoor/outdoor_warship-deck-dusk_01.wav',
    'public/audio/room/room_carrier-hangar-steady_01.wav',
    'public/audio/room/room_fire-clock-cosy_01.wav',
    'public/audio/stinger/stinger_musicbox-sag-note_01.wav',
    'public/audio/tension/tension_ship-alarm-far-short_01.wav',
    'public/audio/tension/tension_ship-alarm-far_01.wav',
    'public/audio/ui/ui_teleprinter-key-tick_01.wav',
    'public/audio/water/water_single-drip-stream_01.wav',
    'public/audio/water/water_sour-drip-plink_01.wav',
    'public/audio/water/water_wet-cat-drip-patter_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and SHEET['cueCount'] == 37 and {c['id'] for c in SHEET['cues']} <= set(SRC)

# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 4.0, 'ambience': 1.0, 'texture': 0.0, 'accent': 0.0}   # round 1 measure (out/logs/ep46-levels-1.txt): bed dV 23-27, ambience 21-25 -> bed 'may vanish' warns only; `background` min 15 is the limit (bed +5 / ambience +3 gave B01 14.0)
ADJ = {'SFX-06': 3.0, 'SFX-13': 2.0}   # the two purrs are the line in their gaps: dV 5.8 and 4.9 against the sheet's -6..3 -> raised
BUS = {}                  # layer -> [(frame, dB)] bus automation
OVERRIDE = {}             # cue -> dict(start=, dur=, fin=, fout=, rate=, layer=)

ENV = {}
for c in SHEET['cues']:
    if c.get('gainEnvelope'): ENV[c['cue']] = [(f, db - c['gainDb']) for f, db in c['gainEnvelope']]

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, off=0.0, fin=0, fout=0, loop=False, env=None, rate=1.0):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if abs(rate - 1) > 1e-6: chain += [f'asetrate={SR * rate:.2f}', 'aresample=48000']
    if off: chain += [f'atrim=start={off:.4f}', 'asetpts=PTS-STARTPTS']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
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
    cue = c['cue']; ov = OVERRIDE.get(cue, {})
    src = SRC[c['id']]
    layer = ov.get('layer', c['layer'])
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0)
    off = float(c.get('fileOffsetSec') or 0)
    fdur = probe(src) - off
    start = ov.get('start', c['frame'])
    dur = ov.get('dur') or c['durationFrames']
    loop = dur / FPS > fdur + 0.02
    env = ENV.get(cue)
    fout = ov.get('fout')
    if fout is None: fout = 2 if (not loop and dur / FPS < fdur - 0.03 and not (env and env[-1][1] + c['gainDb'] <= -45)) else 0   # cut inside the file: 2-frame de-click
    piece(cue, layer, src, start, dur, gain, off=off, fin=ov.get('fin', 0), fout=fout, loop=loop, env=env, rate=ov.get('rate', 1.0))

# ---- build the stems ----
os.makedirs(STEMS, exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True); os.makedirs('public/narration', exist_ok=True)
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
open('out/logs/ep46-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep46-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep46-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: the VOICE-R2 track as is, mono, padded to 1770 f ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'aformat=channel_layouts=mono,apad=whole_len={N},atrim=end_sample={N}', '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', 'aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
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
