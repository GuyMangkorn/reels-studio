#!/usr/bin/env python3
"""EDU-EP41-SHORT sound mix (Editor, W5.3 draft cut, 28 Nov 2026; BOARD-R2.1, cue sheet scripts/edu-series/ep41/sound-cues.json,
67 placements, 1887 f at 30 fps, 48 kHz). Voice: the locked VOICE-R1 track, no ride. Each cue at its integer composition frame at Ton's `gainDb`
+ the per-layer tuning (LAYER_DB, ADJ: set by measurement with scripts/mix-levels.py) plus the rides, pans and fades of the cue notes. Writes
  out/edu41/stems/{voice,bed,ambience,texture,accent}.wav   (levels.stems; s16 with +-1 LSB dither)
  public/audio/edu/EDU-EP41-SHORT-voice-mix-v1.wav          (locked voice as dual-mono stereo: Remotion plays a mono file 3 dB lower)
  public/audio/edu/EDU-EP41-SHORT-draft-stem-v1.wav         (bed + ambience + texture + accent baked)
Run: python3 -I scripts/edu-series/ep41/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # built names use EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1887
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep41/sound-cues.json'))
VOICE = 'public/narration/EDU-EP41-SHORT-narration-v1' + EXT
NARR = 'public/audio/edu/EDU-EP41-SHORT-voice-mix-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP41-SHORT-draft-stem-v1' + EXT
STEMS = 'out/edu41/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_hot-afternoon-bass-only-100_02.wav',
    'public/sfx/bed/bed_hot-afternoon-bounce-100_01.wav',
    'public/sfx/bed/bed_marimba-calm-line-100_01.wav',
    'public/sfx/comedy/comedy_brain-freeze-zing-m_01.wav',
    'public/sfx/comedy/comedy_brain-freeze-zing-mini_01.wav',
    'public/sfx/comedy/comedy_brain-freeze-zing-s_01.wav',
    'public/sfx/comedy/comedy_brain-freeze-zing-xl_01.wav',
    'public/sfx/comedy/comedy_inset-pop-cork-reverse_01.wav',
    'public/sfx/comedy/comedy_inset-pop-cork-soft_01.wav',
    'public/sfx/comedy/comedy_tuba-sigh-falling-soft_01.wav',
    'public/sfx/comedy/comedy_wobble-boing-tiny_01.wav',
    'public/sfx/comedy/comedy_wood-bonk-deflate_01.wav',
    'public/sfx/foley/foley_bench-old-wood-creak-lean_01.wav',
    'public/sfx/foley/foley_book-thick-flop-open_01.wav',
    'public/sfx/foley/foley_bus-step-ribbed-steel_01.wav',
    'public/sfx/foley/foley_bus-step-ribbed-steel_02.wav',
    'public/sfx/foley/foley_felt-pen-squeak-ring_01.wav',
    'public/sfx/foley/foley_glass-frozen-nail-tink_01.wav',
    'public/sfx/foley/foley_plastic-cup-crush-dome-pop_01.wav',
    'public/sfx/foley/foley_plastic-cup-fingertip-tap_01.wav',
    'public/sfx/foley/foley_slush-straw-chain-fast_01.wav',
    'public/sfx/foley/foley_slush-straw-chain-soft_01.wav',
    'public/sfx/foley/foley_slush-straw-clamp-suck_01.wav',
    'public/sfx/foley/foley_slush-straw-empty-gurgle_01.wav',
    'public/sfx/foley/foley_slush-straw-pull-last_01.wav',
    'public/sfx/foley/foley_slush-straw-sip-happy_01.wav',
    'public/sfx/foley/foley_slush-straw-slurp-cutoff_01.wav',
    'public/sfx/foley/foley_slush-straw-slurp-defiant_01.wav',
    'public/sfx/foley/foley_slush-straw-slurp-happy_01.wav',
    'public/sfx/foley/foley_slush-straw-slurp-happy_02.wav',
    'public/sfx/foley/foley_slush-straw-slurp-long_01.wav',
    'public/sfx/foley/foley_straw-sip-distant-outdoor_02.wav',
    'public/sfx/foley/foley_tin-fringe-breeze-rustle_01.wav',
    'public/sfx/ice/ice_frost-form-crackle_01.wav',
    'public/sfx/impact/impact_warm-padded-whoomp-tiny_01.wav',
    'public/sfx/mechanical/mechanical_dash-fan-small-hum_02.wav',
    'public/sfx/mechanical/mechanical_minibus-diesel-idle-cabin_01.wav',
    'public/sfx/mechanical/mechanical_soft-clock-ticks-slow_01.wav',
    'public/sfx/mechanical/mechanical_toy-dial-ratchet_01.wav',
    'public/sfx/nature/nature_bulbul-bright-phrase_01.wav',
    'public/sfx/nature/nature_cicadas-hot-street-shimmer_01.wav',
    'public/sfx/pluck/pluck_marimba-two-rising_01.wav',
    'public/sfx/pulse/pulse_synth-rising-travel_01.wav',
    'public/sfx/pulse/pulse_synth-warm-thump_01.wav',
    'public/sfx/reveal/reveal_frost-melt-shimmer_01.wav',
    'public/sfx/room/room_paper-hush-quiet_01.wav',
    'public/sfx/stinger/stinger_marimba-uke-sunny_01.wav',
    'public/sfx/tension/tension_riser-comic-bus-engine_01.wav',
    'public/sfx/vehicle/vehicle_minibus-brake-squeal-hiss_01.wav',
    'public/sfx/vehicle/vehicle_minibus-folding-door-hiss_01.wav',
    'public/sfx/vehicle/vehicle_minibus-horn-two-tone-far_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 67 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED)

MASTER_DB = -1.8   # voice and sound alike: voice + sound stays <= -1 dBTP (render.mjs normalises the delivery)
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 4.5, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'S39': 1.0}   # round 1: B06 bed speech dV 24 (all beats 22-25, bed +4.5); S39 peak dV 10.4 against 3..10
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click, a cut loop 3 f.
# 0.15 f (5 ms) is a de-click on the "hard" cuts, not a fade.
H = 0.15
FADES = {'M01': (0, H), 'M01-bright': (0, 2), 'M01-bass': (2, H), 'M01-bass-out': (0, 8), 'S09': (0, H), 'S19': (0, 4),
         'S27': (3, H), 'S02-road': (3, H)}
EXTEND = {'M01-bright': 2}   # 2 f crossfade into M01-bass at f1306
# per-cue envelopes [(composition frame, dB re the cue's level)], linear in dB, held at both ends
ENV = {
    'S19': [(883, 0), (886, -4), (1049, -4), (1137, 4)],
    'M01-back': [(883, 0), (886, -3), (1049, -3), (1052, 0)],
    'S02-end': [(1674, 0), (1677, -4)],
    'S27-back': [(1596, -4), (1598, 0), (1637, 0), (1639, 3), (1674, 3), (1677, 1)],
}
# pan [(composition frame, -1 left .. +1 right)]: balance law, the far side drops, the near side gains up to +2 dB
PAN = {'S27': [(1147, 0.0), (1200, 0.35), (1334, 0.6)], 'S40': [(1147, 0.6)], 'S39': [(1862, -0.3)]}
LOWPASS = {'S02-faint': 2000}

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

def ramp(points, start, var):
    """Piecewise-linear expression of `points` [(composition frame, value)] in the cue's local time."""
    expr = f'({points[0][1]})'
    for (fa, a), (fb, b) in zip(points, points[1:]):
        expr += f'+({b - a})*clip(({var}+{start / FPS:.5f}-{fa / FPS:.5f})/{max(fb - fa, 0.01) / FPS:.5f},0,1)'
    return expr

filters, inputs, labels, log = [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}, []
for i, c in enumerate(SHEET['cues']):
    cue, layer, src = c['cue'], c['layer'], 'public/' + c['src']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0) + MASTER_DB
    off = float(c.get('startFromSec') or 0)
    fdur = probe(src) - off
    start, dur = c['frame'], c['durationFrames'] + EXTEND.get(cue, 0)
    loop = bool(c.get('loop')) and dur / FPS > probe(src) - off + 0.02
    fin, fout = FADES.get(cue, (0, None))
    if fout is None: fout = 3 if loop else (2 if dur / FPS < fdur - 0.03 else 0)
    assert loop or c.get('loop') or dur / FPS <= fdur + 0.05, (cue, fdur, dur / FPS)
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if c.get('loop'):   # loop the whole file, then enter at the offset
        chain += ['aloop=loop=-1:size=2147483647', f'atrim=start={off:.4f}:end={off + span:.5f}', 'asetpts=PTS-STARTPTS']
    else:
        if off: chain += [f'atrim=start={off:.4f}', 'asetpts=PTS-STARTPTS']
        chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    if cue in LOWPASS: chain += [f'lowpass=f={LOWPASS[cue]}']
    expr = f'{gain}' + (f'+{ramp(ENV[cue], start, "t")}' if cue in ENV else '')
    chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
    if cue in PAN:
        p = ramp(PAN[cue], start, 't')
        chain += [f"aeval=exprs='val(0)*min(1,1-({p}))*pow(10,2*min(0,({p}))*-1/20)|val(1)*min(1,1+({p}))*pow(10,2*max(0,({p}))/20)':c=same"]
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[layer].append(f'[c{i}]')
    log.append(f'{cue:14s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:8s} {gain:+.1f} dB fade {fin}/{fout}{" loop" if c.get("loop") else ""}')

# f1335-1339: hard silence in every layer except the voice (cue S29)
quiet = [c['cue'] for c in SHEET['cues'] if c['frame'] < 1339 and c['frame'] + c['durationFrames'] + EXTEND.get(c['cue'], 0) > 1335]
assert not quiet, quiet

# ---- stems ----
for d_ in (STEMS, 'out/logs', 'public/audio/edu'): os.makedirs(d_, exist_ok=True)
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
open('out/logs/edu41-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/edu41-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/edu41-sound-filter.txt']
for layer in labels: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: locked track, dual mono, padded to 1887 f ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f"aformat=channel_layouts=mono,volume={MASTER_DB}dB,apad=whole_len={N},atrim=end_sample={N},pan=stereo|c0=c0|c1=c0", '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)

def dither(src, dst):   # +-1 LSB noise so that no 400 ms window of a stem is all zero (mix-levels.py)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    f'[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample={N}[a]', '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)

for layer in list(labels) + ['voice']: dither(f'{STEMS}/{layer}.f32' + EXT, f'{STEMS}/{layer}' + EXT)
mix = ''.join(f'[{k}:a]' for k in range(len(labels)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f'{STEMS}/{l}.f32' + EXT] for l in labels), []) + ['-filter_complex', f'{mix}amix=inputs={len(labels)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', f'{STEMS}/sum.tmp' + EXT], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{STEMS}/sum.tmp' + EXT, '-c:a', 'pcm_s16le', STEM_OUT], check=True)

def level(*files):
    fl = sum((['-i', f] for f in files), [])
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest,ebur128=peak=true'
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = out[out.rfind('Summary:'):].split()
    return f"I {s[s.index('I:') + 1]} LUFS, true peak {s[s.index('Peak:') + 1]} dBFS"

for name in list(labels) + ['voice']: print(f'{name:9s}', level(f'{STEMS}/{name}' + EXT))
print('sound sum', level(STEM_OUT))
print('full mix ', level(STEM_OUT, NARR))
