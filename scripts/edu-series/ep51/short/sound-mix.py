#!/usr/bin/env python3
"""EDU-EP51-SHORT sound mix (Editor, W5.3, 28 Nov 2026; EDU-EP51-BOARD-R3, cue sheet scripts/edu-series/ep51/sound-cues.json, 65 placements,
1765 f at 30 fps, 48 kHz; R3 ending button, Ton 29 Nov 2026: 66 placements, tail +30 f). Adapted from scripts/edu-series/ep50/short/sound-mix.py. Voice: the locked VOICE-R2 track with the L15 pillow
muffle (BOARD-R3 B05-SH01) and the gain rides in VOICE_RIDE. Places each cue at its composition frame at Ton's `gainDb` + the per-layer
tuning (LAYER_DB, ADJ, ENV: set by measurement with python3 -I scripts/mix-levels.py) plus the cue-note fades. Writes
out/edu51/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems), public/audio/edu/EDU-EP51-SHORT-voice-mix-v1.wav (dual-mono) and
public/audio/edu/EDU-EP51-SHORT-draft-stem-v3.wav (sound layers baked).
Run: python3 -I scripts/edu-series/ep51/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1765
N = TOTAL * SR // FPS
VOICE_N = 1735 * SR // FPS   # the voice mix file keeps its length (stored v1, byte-identical); only the stems cover the 30 f tail
SHEET = json.load(open('scripts/edu-series/ep51/sound-cues.json'))
VOICE = 'public/narration/EDU-EP51-SHORT-narration-v1' + EXT
NARR = 'public/audio/edu/EDU-EP51-SHORT-voice-mix-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP51-SHORT-draft-stem-v3' + EXT
STEMS = 'out/edu51/stems'
VOICE_RIDE = []   # (ramp in from, full from, full to, back at, dB)
MUFFLE = 'lowpass=f=1500:enable=\'between(t,50.30,53.10)\''   # L15 (50.39-52.91 s) spoken into the pillow; both edges in silence
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_glass-pad-airy-short_01.wav',
    'public/sfx/bed/bed_lofi-home-band-82-fadeout_01.wav',
    'public/sfx/bed/bed_lofi-home-band-82-tail_01.wav',
    'public/sfx/bed/bed_lofi-home-band-82_01.wav',
    'public/sfx/bed/bed_marimba-figure-roll-chord_01.wav',
    'public/sfx/bed/bed_synth-pad-warm-still_01.wav',
    'public/sfx/bed/bed_ukulele-sweet-phone_01.wav',
    'public/sfx/city/city_motorbike-far-pass_01.wav',
    'public/sfx/comedy/comedy_guitar-pluck-flat-deadpan_01.wav',
    'public/sfx/comedy/comedy_kazoo-sheepish-fall_01.wav',
    'public/sfx/comedy/comedy_meow-squash-thud-phone_01.wav',
    'public/sfx/comedy/comedy_pluck-descend-four_01.wav',
    'public/sfx/comedy/comedy_pluck-pop-round_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-rise-long_01.wav',
    'public/sfx/comedy/comedy_spring-boing-bright_01.wav',
    'public/sfx/comedy/comedy_squeak-rubber-tiny_01.wav',
    'public/sfx/comedy/comedy_squeak-wiggle-phone_01.wav',
    'public/sfx/comedy/comedy_starburst-ding-tiny_01.wav',
    'public/sfx/comedy/comedy_string-zip-up_01.wav',
    'public/sfx/comedy/comedy_tape-rewind-chirp-phone_01.wav',
    'public/sfx/comedy/comedy_thwump-quad-phone_01.wav',
    'public/sfx/comedy/comedy_tin-whistle-climb_01.wav',
    'public/sfx/comedy/comedy_twang-rubber-cable_01.wav',
    'public/sfx/crowd/crowd_stadium-murmur-rewind-phone_01.wav',
    'public/sfx/crowd/crowd_stadium-ooh-small-phone_01.wav',
    'public/sfx/crowd/crowd_stadium-swell-oooh-phone_01.wav',
    'public/sfx/electric/electric_scroll-swipe-glass_01.wav',
    'public/sfx/foley/foley_bowl-drop-rug-settle_01.wav',
    'public/sfx/foley/foley_bowl-tap-padded-knee_01.wav',
    'public/sfx/foley/foley_ceramic-bowl-rattle-light_01.wav',
    'public/sfx/foley/foley_ceramic-bowl-rock-rug_01.wav',
    'public/sfx/foley/foley_ceramic-tink-small_01.wav',
    'public/sfx/foley/foley_drip-on-knit_01.wav',
    'public/sfx/foley/foley_knuckle-tok-tiny_01.wav',
    'public/sfx/foley/foley_noodle-flop-wet_01.wav',
    'public/sfx/foley/foley_noodle-peel-squelch_01.wav',
    'public/sfx/foley/foley_noodle-plip-rim_01.wav',
    'public/sfx/foley/foley_noodle-splosh-fabric_01.wav',
    'public/sfx/foley/foley_phone-facedown-seat_01.wav',
    'public/sfx/foley/foley_sofa-flump-creak_01.wav',
    'public/sfx/foley/foley_sofa-spring-creak-soft_01.wav',
    'public/sfx/foley/foley_stage-lamp-clunk_01.wav',
    'public/sfx/foley/foley_wood-clack-cushion_01.wav',
    'public/sfx/foley/foley_wood-tick-tiny_01.wav',
    'public/sfx/impact/impact_ball-kick-phone_01.wav',
    'public/sfx/impact/impact_soft-thwump-cushion_01.wav',
    'public/sfx/reveal/reveal_crystal-ting-high_01.wav',
    'public/sfx/reveal/reveal_glass-glow-swell-fifth_01.wav',
    'public/sfx/reveal/reveal_glass-glow-swell-warm_01.wav',
    'public/sfx/reveal/reveal_glass-pulse-low_01.wav',
    'public/sfx/room/room_living-evening-muffled_01.wav',
    'public/sfx/room/room_living-evening-quiet_01.wav',
    'public/sfx/stinger/stinger_lofi-guitar-home-button_01.wav',
    'public/sfx/ui/ui_blip-off-falling_01.wav',
    'public/sfx/ui/ui_chime-pair-two-note_01.wav',
    'public/sfx/ui/ui_pop-soft-tail_01.wav',
    'public/sfx/whoosh/whoosh_cloth-air-short_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 66 and {c['id'] for c in SHEET['cues']} <= set(SRC)

MASTER_DB = -1.1   # voice and sound alike, so voice + sound stays <= -1 dBTP
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 3.0, 'ambience': 0.0, 'texture': 2.0, 'accent': 0.0}
ADJ = {'B02-SH02-thwump': 3.0, 'B04-SH02-meowthud': 2.0, 'B05-SH02-tink': 8.0, 'B05-SH02-rock': 6.0, 'B03-SH03-ting': -5.0, 'B03-SH03-thwump4': -4.0, 'MUS-marimba': -5.0, 'B04-SH01-uke': -3.0, 'MUS-band-a': -3.0}
BUS = {}                  # layer -> [(frame, dB)] bus automation
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click, a cut loop 3 f
FADES = {'BED-room-a': (20, 3), 'BED-room-muffled': (4, 4), 'BED-room-d': (4, 3), 'MUS-band-a': (0, 0), 'MUS-glasspad': (15, 2),
         'B04-SH01-uke': (0, 0), 'B04-SH02-slide': (0, 0), 'B04-SH04-pop': (0, 3), 'B05-SH02-tink': (0, 3)}
# per-cue envelopes [(frame, dB re the cue's level)], linear in dB, held at both ends. BED-room-a: -28 to -24 from f112 (full by f124).
ENV = {'BED-room-a': [(112, 0), (124, 4)]}
# cue notes that move an end past the sheet window (frames)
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
open('out/logs/ep51-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep51-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep51-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: the locked VOICE-R1 track with the ride, mono, padded to 1864 f ----
ride = '+'.join(f'{db}*clip((t*{FPS}-{a})/{b - a},0,1)*clip(({d_}-t*{FPS})/{d_ - c_},0,1)' for a, b, c_, d_, db in VOICE_RIDE) or '0'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f"aformat=channel_layouts=mono,{MUFFLE},volume='pow(10,({MASTER_DB}+{ride})/20)':eval=frame,alimiter=limit=0.84:level=disabled,apad=whole_len={VOICE_N},atrim=end_sample={VOICE_N},pan=stereo|c0=c0|c1=c0", '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', f'apad=whole_len={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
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
