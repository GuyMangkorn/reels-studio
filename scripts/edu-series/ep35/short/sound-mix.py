#!/usr/bin/env python3
"""EDU-EP35-SHORT sound mix (Editor, W6 draft cuts 1-2, 2026-11-22; draft cut 2 = scene sheet EDU-EP35-SCENES-R1.7 and VOICE-R3.1, cue sheet scripts/edu-series/ep35/sound-cues.json, 63 cues, 1693 f at 30 fps, 48 kHz).
Places every cue at its integer composition frame at Ton's `startGainDb` (dB on the library master) plus the Editor moves written in the cue notes (ducks, ramps, stops, fades; see ENV, FADE, DUR below).
Writes out/stems/{voice,ambience,texture,accent,bed}.wav (the cue sheet's levels.stems; dithered s16, for `python3 -I scripts/mix-levels.py scripts/edu-series/ep35/sound-cues.json`)
and public/audio/edu/EDU-EP35-SHORT-draft-stem-v2.wav (all four sound layers baked, stereo s16; the narration is its own track and is not touched).
Run: python3 -I scripts/edu-series/ep35/short/sound-mix.py"""
import json, math, os, subprocess
EXT = '.wav'
FPS, SR, TOTAL = 30, 48000, 1693
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep35/sound-cues.json'))
CUES = SHEET['cues']
NARR = 'public/narration/EDU-EP35-SHORT-narration-v1' + EXT
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_clerk-loop-harp-drum_01.wav',
    'public/audio/bed/bed_clerk-loop-slowout_01.wav',
    'public/audio/bed/bed_clerk-reed-flute-answer_01.wav',
    'public/sfx/comedy/comedy_pot-blorps-round_01.wav',
    'public/audio/creature/creature_mosquito-whine-circling_01.wav',
    'public/sfx/creature/creature_scorpion-scuttle-light_03.wav',
    'public/sfx/creature/creature_scorpion-scuttle-light_04.wav',
    'public/sfx/foley/foley_bare-steps-earth_01.wav',
    'public/sfx/foley/foley_finger-scratch-skin_01.wav',
    'public/sfx/foley/foley_grain-pour-sack_01.wav',
    'public/sfx/foley/foley_hand-pat-sand_01.wav',
    'public/sfx/foley/foley_limestone-flake-cascade_01.wav',
    'public/sfx/foley/foley_limestone-flip-land_01.wav',
    'public/sfx/foley/foley_linen-rustle_01.wav',
    'public/sfx/foley/foley_paint-crackle-tick_01.wav',
    'public/sfx/foley/foley_plaster-crackle_01.wav',
    'public/sfx/foley/foley_plaster-crumble-fall_02.wav',
    'public/sfx/foley/foley_plaster-grains-patter_01.wav',
    'public/sfx/foley/foley_reed-pen-scratch-wet_01.wav',
    'public/sfx/foley/foley_reed-pen-scratch_01.wav',
    'public/sfx/foley/foley_reed-pen-scratch_02.wav',
    'public/sfx/foley/foley_reed-pen-tap-hollow_01.wav',
    'public/sfx/foley/foley_reed-pen-tick_01.wav',
    'public/sfx/foley/foley_rice-sack-thud_01.wav',
    'public/sfx/foley/foley_sack-shoulder-thud_01.wav',
    'public/sfx/foley/foley_small-stone-tick_01.wav',
    'public/sfx/foley/foley_staff-tap-earth_01.wav',
    'public/sfx/foley/foley_stone-scrape-far-dull_01.wav',
    'public/sfx/impact/impact_limestone-clack-dust_01.wav',
    'public/audio/nature/nature_courtyard-hearth-sparrow_01.wav',
    'public/audio/nature/nature_village-morning-quern_01.wav',
    'public/audio/pluck/pluck_clerk-single-low-note_01.wav',
    'public/audio/room/room_booth-hush-muffled_01.wav',
    'public/audio/room/room_hall-fan-murmur_01.wav',
    'public/audio/room/room_museum-hall-tone_01.wav',
    'public/audio/room/room_office-aircon-keyboard_01.wav',
    'public/audio/room/room_wall-cavity-air_01.wav',
    'public/audio/stinger/stinger_clerk-ending-harp-resolve_01.wav',
    'public/sfx/stinger/stinger_lute-hmph-bend_01.wav',
    'public/sfx/ui/ui_chat-receive-pop-flat_01.wav',
    'public/sfx/ui/ui_chat-send-whoop-small_01.wav',
    'public/audio/weather/weather_night-wind-rock_01.wav',
    'public/sfx/whoosh/whoosh_plaster-dust-shimmer_02.wav',
    'public/sfx/whoosh/whoosh_wind-lift-dust_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert {c['id'] for c in CUES} == set(SRC) and len(CUES) == 63 and SHEET['durationFrames'] == TOTAL

# ---- Editor moves (composition frames, SCENES-R1.7; every one is written in a cue note of the sheet unless marked "Editor") ----
DUR = {                                  # play length in frames where the note moves the cue's end off its durationFrames
    'B02-amb-village': 1060,             # note: runs to f1426, fade out f1426-1447 with the loop slow-out (durationFrames 1039 ends at the fade start; Editor reading: play on to f1447, silent before the first L17 word f1452)
    'B07-SH01-music-slowout': 21,        # note: Editor cuts it with a fade so it is silent by f1447 (21 f in)
}
FADE = {                                 # cue -> (fade in s, fade out s)
    'B01-amb-office': (0, 17 / FPS), 'B01-SH02-wallair': (17 / FPS, 6 / FPS),                 # note: crossfade over f53-70; the wall air stops f387 with a 6 f fade
    'B02-SH01-scratch1': (0, 0.04), 'B02-SH01-scratch2': (0, 0.04), 'B02-SH01-scratch3': (0, 0.04), 'B02-SH01-scratch4': (0, 0.04),
    'B02-amb-village': (20 / FPS, 21 / FPS),
    'B03-SH04-office': (6 / FPS, 9 / FPS), 'B03-SH04-mosq': (0.04, 0.04),                     # note: 6 f in; fade from f681, the shot ends f690
    'B05-SH02-booth': (12 / FPS, 12 / FPS), 'B05-SH02-hall': (6 / FPS, 6 / FPS),
    'B05-SH03-hearth': (6 / FPS, 30 / FPS), 'B05-SH03-bubble': (0, 2 / FPS),
    'B07-SH02-scrape': (0, 0.15), 'B07-amb-wind': (12 / FPS, 6 / FPS), 'B07-amb-museum': (6 / FPS, 0),
    'B03-music-loop-b': (3 / FPS, 8 / FPS), 'B02-music-loop-a': (0, 8 / FPS), 'B04-music-resume': (0, 3 / FPS),
    'B05-SH04-music-resume': (0, 8 / FPS), 'B03-SH01-steps1': (0.05, 0.1), 'B03-SH01-steps2': (0.05, 0.1),
    'B06-SH01-pour': (0, 0.1), 'B05-SH01-cascade': (0, 0.1),
    'B07-SH01-music-slowout': (0, 12 / FPS),                                                    # Editor: silent by f1447 (fade f1435-1447)
    'B07-SH03-ending-music': (0.015, 0),                                                         # note: 15 ms fade in at the cut, no fade out
}
TRIM = {'B03-SH01-steps2': 1.0, 'B07-SH03-ending-music': 3.05}   # notes: steps2 file seconds 1.0-1.73; ending music inPointSec 3.05 (the third pluck)
NO_DECLICK = {'B07-SH03-ending-music'}   # the chord rings to the last frame: no end fade
# gain moves: cue -> [(frame, extra dB)] piecewise linear in dB between points, held outside them
ENV = {
    'B02-SH03-crumble': [(383, -6)],                                                        # note: Editor ducks a further -6 dB under L05 from f383
    'B02-music-loop-a': [(278, 0), (290, 2)],                                               # note: +2 dB from B02-SH02 (R1.6 f260 -> f278)
    'B04-music-resume': [(834, 0), (846, -3)],                                              # note: to -24 dB over 12 f from f834, held through the booth
    'B05-SH04-music-resume': [(1217, 0), (1223, 2)],                                        # note: +2 dB at f1217 (B06 payday)
    'B07-SH03-ending-music': [(1629, 0), (1632, 10)],                                       # note: -23 dB, 100 ms ramp to -13 dB over f1629-1632 so the chord (f1632) plays at -13
    'B02-amb-village': [                                                                    # notes: -4 dB under close scribe shots; booth/courtyard hand-over; Editor reading of "village air" returns
        (466, 0), (472, -4), (514, -4), (520, 0),                                           # B03-SH02
        (899, 0), (911, -60), (1086, -60), (1098, -8), (1163, -4), (1217, -4), (1223, 0),   # booth out (B05-SH02), courtyard under the hearth, B05-SH04 scribe
        (1351, 0), (1357, -4), (1426, -4)],                                                 # B07-SH01 scribe
}
MONO_LPF_UNTIL = {'B02-music-loop-a': 387}   # note: mono sum plus a gentle 6 kHz low-pass until the loop steps inside the village (R1.7 f387), then full stereo
DECLICK = 0.008

def env_expr(points, base_db):
    """ffmpeg volume expression of t (cue-local seconds): base dB plus a piecewise-linear dB envelope over (composition frame) points."""
    if not points: return None
    return points
filters, labels, inputs, log = [], {'ambience': [], 'texture': [], 'accent': [], 'bed': []}, [], []
def add_piece(cid, layer, src, start, dur, gain_db, trim=0.0, fin=0.0, fout=0.0, mono_lpf=False, loop=False, env=None, cue_start=None):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if mono_lpf: chain += ['pan=stereo|c0=0.5*c0+0.5*c1|c1=0.5*c0+0.5*c1', 'lowpass=f=6000']
    if trim: chain += [f'atrim=start={trim:.5f}', 'asetpts=PTS-STARTPTS']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    if env:
        c0 = cue_start if cue_start is not None else start
        expr = f'{gain_db}' + ''.join(
            f'+({env[k][1] - env[k - 1][1] if k else 0})*clip((t+{(start - c0) / FPS:.5f}-{(env[k][0] - c0) / FPS:.5f})/{max(env[k][0] - env[k - 1][0], 1) / FPS:.5f},0,1)' if k else f'+({env[0][1]})'
            for k in range(len(env)))
        chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
    else:
        chain += [f'volume={10 ** (gain_db / 20):.5f}']
    if fin: chain += [f'afade=t=in:d={fin:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout):.4f}:d={fout:.4f}:curve=tri']
    elif layer in ('bed', 'ambience') and not loop and cid not in NO_DECLICK: chain += [f'afade=t=out:st={max(0, span - DECLICK):.4f}:d={DECLICK}:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[layer].append(f'[c{i}]')

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
for c in CUES:
    cid, start, dur = c['cue'], c['frame'], DUR.get(c['cue'], c['durationFrames'])
    src, gain = SRC[c['id']], float(c['startGainDb'])
    fdur = probe(src)
    loop = dur / FPS > fdur + 0.02 and c['layer'] in ('ambience', 'bed')   # one-shots never repeat (draft 1 looped the 0.04 s and 0.17 s files for their last frames)
    fin, fout = FADE.get(cid, (0, 0))
    trim = TRIM.get(cid, 0.0)
    if not fout and not loop and dur / FPS < fdur - trim - 0.03 and c['layer'] in ('texture', 'accent'): fout = 0.04   # cut inside the file: de-click
    env = ENV.get(cid)
    if cid in MONO_LPF_UNTIL:
        cut = MONO_LPF_UNTIL[cid]; ov = 0.01
        add_piece(cid, c['layer'], src, start, cut - start, gain, fin=fin, fout=ov, mono_lpf=True, env=env, cue_start=start)
        add_piece(cid, c['layer'], src, cut, start + dur - cut, gain, trim=(cut - start) / FPS - ov * 0 , fin=ov, fout=fout, env=env, cue_start=start)
    else:
        add_piece(cid, c['layer'], src, start, dur, gain, trim=trim, fin=fin, fout=fout, loop=loop, env=env)
    log.append(f"{cid:24s} f{start:5d}-{min(start + dur, TOTAL):<5} {c['layer']:8s} {gain:+.1f} dB dur {dur} file {fdur:.2f}s loop {int(loop)} fade {fin:.3f}/{fout:.3f}")
outs = []
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
    outs.append(layer)
os.makedirs('out/stems', exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
open('out/logs/ep35-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep35-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep35-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'out/stems/{layer}.f32{EXT}']
subprocess.run(cmd, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', f'aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0,apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', '-ar', str(SR), 'out/stems/voice.f32' + EXT], check=True)
def dither(src, dst):   # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows (EP15 finding); s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex', '[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample=%d[a]' % N, '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)
for layer in outs + ['voice']: dither(f'out/stems/{layer}.f32{EXT}', f'out/stems/{layer}{EXT}')
mix = ''.join(f'[{k}:a]' for k in range(len(outs)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f'out/stems/{l}.f32{EXT}'] for l in outs), []) + ['-filter_complex', f'{mix}amix=inputs={len(outs)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', 'out/stems/sum.tmp' + EXT], check=True)
def peak(*files):
    fl = sum((['-i', f] for f in files), [])
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest,astats=measure_overall=Peak_level'
    pk = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l for l in pk.splitlines() if 'Peak level dB' in l][-1]
print('sound stem (no voice):', peak('out/stems/sum.tmp' + EXT))
print('voice + sound sum:', peak('out/stems/sum.tmp' + EXT, 'out/stems/voice.f32' + EXT))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/stems/sum.tmp' + EXT, '-c:a', 'pcm_s16le', 'public/audio/edu/EDU-EP35-SHORT-draft-stem-v2' + EXT], check=True)
print('stems in out/stems, sound stem public/audio/edu/EDU-EP35-SHORT-draft-stem-v2.wav; placements out/logs/ep35-sound-placements.txt')
