#!/usr/bin/env python3
"""EDU-EP38-SHORT sound mix (Editor, W5.3 draft pass 1, 2026-11-23; scene sheet EDU-EP38-SCENE-R1, cue sheet scripts/edu-series/ep38/sound-cues.json, 1956 f at 30 fps, 48 kHz).
Places Ton's cues at their integer G frames with ffmpeg. Ton's `gainDb` is a starting gain on the library master; the final gain is gainDb + the layer offset in LAYER_DB
(+ a per-cue ADJ) + the per-cue and per-bus envelopes below, set by measurement (python3 -I scripts/mix-levels.py scripts/edu-series/ep38/sound-cues.json; EP08b targets in `levels.checks`).
Skipped on instruction: SFX-B01-SH04-1 (the optional rickshaw is not built; the cue sheet check lists it as not in the timeline).
Writes out/stems/{voice,bed,texture,accent}.wav (levels.stems; dithered s16) and public/audio/edu/EDU-EP38-SHORT-draft-stem-v1.wav (bed + texture + accent baked, stereo s16; the narration is its own track).
Run: python3 -I scripts/edu-series/ep38/short/sound-mix.py"""
import json, math, os, subprocess

FPS, SR, TOTAL = 30, 48000, 1956
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep38/sound-cues.json'))
SKIP = {'SFX-B01-SH04-1'}
EXT = '.wav'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths); the rickshaw file is not placed (SKIP)
PLACED = [
    'public/audio/bed/bed_waltz-ending-flat-cadence_01.wav',
    'public/audio/bed/bed_waltz-inspector-full_01.wav',
    'public/audio/bed/bed_waltz-inspector-light_01.wav',
    'public/audio/bed/bed_waltz-turn-held-note_01.wav',
    'public/audio/city/city_boulevard-morning-tamarind_01.wav',
    'public/audio/crowd/crowd_queue-murmur-boulevard_01.wav',
    'public/audio/nature/nature_farmyard-rat-cages_01.wav',
    'public/audio/nature/nature_paddy-edge-town_01.wav',
    'public/audio/room/room_office-aircon-keyboard_02.wav',
    'public/audio/room/room_room-air-warm_01.wav',
    'public/audio/water/water_sewer-drips-trickle_01.wav',
    'public/sfx/comedy/comedy_bubble-puff-storybook_01.wav',
    'public/sfx/comedy/comedy_cork-pok_01.wav',
    'public/sfx/comedy/comedy_rat-patter-stage_01.wav',
    'public/sfx/creature/creature_rat-hop-patter_01.wav',
    'public/sfx/creature/creature_rat-nibble-crunch_01.wav',
    'public/sfx/creature/creature_rat-patter-earth_01.wav',
    'public/sfx/creature/creature_rat-patter-wet-brick_01.wav',
    'public/sfx/creature/creature_rat-squeak-baby-single_01.wav',
    'public/sfx/creature/creature_rat-squeak-cheer-single_01.wav',
    'public/sfx/creature/creature_rat-squeak-curious_01.wav',
    'public/sfx/creature/creature_rat-squeak-yawn_01.wav',
    'public/sfx/creature/creature_rat-tiptoe-tick_01.wav',
    'public/sfx/crowd/crowd_chuckle-warm-pair_01.wav',
    'public/sfx/foley/foley_bamboo-pole-creak_01.wav',
    'public/sfx/foley/foley_baskets-cane-set-down_01.wav',
    'public/sfx/foley/foley_bran-patter-cage_01.wav',
    'public/sfx/foley/foley_bundle-flump-twine_01.wav',
    'public/sfx/foley/foley_chair-cane-creak_01.wav',
    'public/sfx/foley/foley_cloth-drag-wet-brick_01.wav',
    'public/sfx/foley/foley_cloth-sleeve-flick_01.wav',
    'public/sfx/foley/foley_coin-copper-last-drop_01.wav',
    'public/sfx/foley/foley_coin-copper-palm-clink_01.wav',
    'public/sfx/foley/foley_coin-copper-set-slide_01.wav',
    'public/sfx/foley/foley_envelope-slide-laminate_01.wav',
    'public/sfx/foley/foley_hands-cupped-pat_01.wav',
    'public/sfx/foley/foley_palm-pats-two_01.wav',
    'public/sfx/foley/foley_paper-stack-slap_01.wav',
    'public/sfx/foley/foley_pen-down-tap_01.wav',
    'public/sfx/foley/foley_pen-flick-tick_01.wav',
    'public/sfx/foley/foley_pen-nib-signature_01.wav',
    'public/sfx/foley/foley_pen-nib-tally-flurry_01.wav',
    'public/sfx/foley/foley_pocket-coin-rub_01.wav',
    'public/sfx/foley/foley_rubber-stamp-thunk_01.wav',
    'public/sfx/foley/foley_scuff-helmet-wobble_01.wav',
    'public/sfx/foley/foley_step-leather-boards_01.wav',
    'public/sfx/foley/foley_step-leather-earth_01.wav',
    'public/sfx/foley/foley_twine-bundle-creak_01.wav',
    'public/sfx/nature/nature_bamboo-leaves-brush_01.wav',
    'public/sfx/nature/nature_rooster-far_01.wav',
    'public/sfx/reveal/reveal_rewind-whirr_01.wav',
    'public/sfx/vehicle/vehicle_rickshaw-creak-far_01.wav',
    'public/sfx/water/water_single-drip-stream_01.wav',
    'public/sfx/whoosh/whoosh_muffled-iris-in_01.wav',
    'public/sfx/whoosh/whoosh_rat-hop-airy_01.wav',
]
SRC = {os.path.splitext(os.path.basename(x))[0]: x for x in PLACED}
CUES = [c for c in SHEET['cues'] if c['cue'] not in SKIP]
NARR = 'public/narration/EDU-EP38-SHORT-narration-v1' + EXT
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 87

# Layer offsets on top of Ton's gainDb (dB). Tuned by measurement; see the placements log.
LAYER_DB = {'music': 2.5, 'amb': 2.0, 'texture': 0.0, 'accent': 0.0}
# Per-cue extra dB
# SFX-B06-SH01-3 (the last coin): the file peaks -1 dBFS and its 400 ms momentary level is about 26 dB under that, so the cue's -6..3 dV target cannot be met by gain
# (compression measured worse: the 0.7 s dry ring has no energy to lift). Set to -1.5 dBFS peak and reported to Ton.
ADJ = {'SFX-B06-SH01-3': 2.5, 'AMB-FARM': 4.0, 'MUS-01-full': 1.0}
# Music placement by measurement of the file's onsets against the scene sheet's cue frames (no ear pass): start shift in frames,
# end frame (absolute), fade-in/out frames. Ton: ending file starts 18 f late so its cadence hit (file 3.00 s) lands at f1874 "เต็มโต๊ะ".
START_SHIFT = {'MUS-01-ending': 18}
END = {'MUS-01-full': 544, 'MUS-01-light': 1011, 'MUS-01-turn': 1243, 'MUS-01-ending': 1912,
       'AMB-XS-UP-a': 462, 'AMB-XS-DOWN-a': 538, 'AMB-XS-UP-b': 618, 'AMB-DESK-a': 1011, 'AMB-NOW': 1078, 'AMB-DESK-b': 1131,
       'AMB-EDGE': 1386, 'AMB-FARM': 1711, 'AMB-XS-DOWN-b': 1874, 'AMB-XS-UP-c': 1931}
FADE = {  # (in f, out f)
    'MUS-01-full': (0, 6), 'MUS-01-light': (0, 6), 'MUS-01-turn': (0, 30), 'MUS-01-ending': (0, 6),
    'AMB-XS-UP-a': (32, 40), 'AMB-XS-DOWN-a': (0, 8), 'AMB-XS-UP-b': (0, 0), 'AMB-DESK-a': (0, 0), 'AMB-NOW': (0, 0), 'AMB-DESK-b': (0, 0),
    'AMB-EDGE': (0, 0), 'AMB-FARM': (0, 0), 'AMB-XS-DOWN-b': (0, 0), 'AMB-XS-UP-c': (59, 15),
    'SFX-B01-SH01-0': (0, 3), 'SFX-B01-SH03-0': (0, 2), 'SFX-B01-SH02-1a': (0, 0),
}
# Per-cue dB envelopes in absolute frames [(frame, dB re the cue's level), ...], linear in dB, held at both ends.
ENV = {
    'AMB-XS-DOWN-a': [(304, 0), (397, 0), (462, 6)],            # -26 to f397, rising to -20 by f462
    'AMB-EDGE': [(1131, 0), (1256, 0), (1268, -6)],              # -28 from f1262
    'AMB-FARM': [(1386, 0), (1437, 0), (1443, 4), (1514, 4), (1518, -8), (1711, -8)],  # +4 at f1443, dead stop f1518-1525 (-30), -8 from f1525
    'AMB-XS-DOWN-b': [(1711, 0), (1874, 0)],
}
# Bus automation (absolute frames, dB) on the `bed` and `texture` stems: music/ambience and foley duck under the lines that must be understood.
BUS = {
    # music + ambience: L04 sits too close (boom, low-passed pass) and L08 (the number 20,000) needs background >= 20 dB under the voice
    'bed': [(392, 0), (401, -2), (521, -2), (532, 0), (860, 0), (869, -7), (998, -7), (1008, 0)],
    'texture': [(392, 0), (401, -3), (521, -3), (532, 0), (860, 0), (869, -3), (998, -3), (1008, -2), (1014, -2), (1127, -2), (1134, 0)],
}


def lin(db): return 10 ** (db / 20)


def env_expr(points, t0):
    """ffmpeg volume expression of t (seconds from the cue start); points are absolute frames."""
    pts = [((f / FPS) - t0, db) for f, db in points]
    expr = f'{lin(pts[-1][1]):.5f}'
    for (ta, da), (tb, db) in reversed(list(zip(pts, pts[1:]))):
        if tb == ta: continue
        expr = f'if(lt(t,{tb:.5f}),pow(10,({da}+({db}-{da})*(t-{ta:.5f})/{tb - ta:.5f})/20),{expr})'
    return f"if(lt(t,{pts[0][0]:.5f}),{lin(pts[0][1]):.5f},{expr})"


def file_for(sound_id):
    return SRC[sound_id]


def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)


def kind(c):
    if c['cue'].startswith('MUS'): return 'music'
    if c['cue'].startswith('AMB') or c['layer'] == 'bed': return 'amb'
    return c['layer']


filters, labels, inputs, log = [], {'music': [], 'amb': [], 'texture': [], 'accent': []}, [], []
for i, c in enumerate(CUES):
    src = file_for(c['id'])
    inputs += ['-i', src]
    k = kind(c)
    start = c['frame'] + START_SHIFT.get(c['cue'], 0)
    end = END.get(c['cue'], start + c.get('durationFrames', round(duration(src) * FPS)))
    dur = end - start
    span = dur / FPS
    gain_db = c['gainDb'] + LAYER_DB[k] + ADJ.get(c['cue'], 0)
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if duration(src) * FPS < dur: chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    chain += [f'volume={lin(gain_db):.5f}']
    if c['cue'] in ENV: chain += [f"volume='{env_expr(ENV[c['cue']], start / FPS)}':eval=frame"]
    fin, fout = FADE.get(c['cue'], (0, 0))
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    elif k in ('music', 'amb'): chain += [f'afade=t=out:st={max(0, span - 0.008):.4f}:d=0.008:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[k].append(f'[c{i}]')
    log.append(f"{c['cue']:16s} G{start:5d}-{end:<5} {k:8s} gain {gain_db:6.1f} dB")
outs = []
for layer, ls in labels.items():
    filters.append(f"{''.join(ls)}amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}0]")
# bed = music + ambience (the cue sheet's `bed` layer); the `bed` automation rides both, and they are also written alone for measurement
duck = f",volume='{env_expr(BUS['bed'], 0)}':eval=frame" if BUS.get('bed') else ''
filters += [f'[music0]anull{duck},asplit=2[music][musicb]', f'[amb0]anull{duck},asplit=2[amb][ambb]', '[musicb][ambb]amix=inputs=2:normalize=0:duration=longest[bed]']
filters.append(f"[texture0]anull{',volume=' + chr(39) + env_expr(BUS['texture'], 0) + chr(39) + ':eval=frame' if BUS.get('texture') else ''}[texture]")
filters.append('[accent0]anull[accent]')
outs = ['music', 'amb', 'bed', 'texture', 'accent']
os.makedirs('out/stems', exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
open('out/logs/ep38-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep38-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep38-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'out/stems/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', f'aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0,apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', '-ar', str(SR), 'out/stems/voice.f32' + EXT], check=True)


def dither(src, dst):  # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows; s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    '[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample=%d[a]' % N, '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)


for layer in outs + ['voice']: dither(f'out/stems/{layer}.f32' + EXT, f'out/stems/{layer}' + EXT)
SUM = ['bed', 'texture', 'accent']
mix = ''.join(f'[{k}:a]' for k in range(len(SUM)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f'out/stems/{l}.f32' + EXT] for l in SUM), []) +
               ['-filter_complex', f'{mix}amix=inputs={len(SUM)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', 'out/stems/sum.tmp' + EXT], check=True)


def peak(*files):
    fl = sum((['-i', f] for f in files), [])
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest,astats=measure_overall=Peak_level'
    pk = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l for l in pk.splitlines() if 'Peak level dB' in l][-1]


print('sound stem (no voice):', peak('out/stems/sum.tmp' + EXT))
print('voice + sound sum:', peak('out/stems/sum.tmp' + EXT, 'out/stems/voice.f32' + EXT))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/stems/sum.tmp' + EXT, '-c:a', 'pcm_s16le', 'public/audio/edu/EDU-EP38-SHORT-draft-stem-v1' + EXT], check=True)
print('stems in out/stems, sound stem public/audio/edu/EDU-EP38-SHORT-draft-stem-v1.wav; placements out/logs/ep38-sound-placements.txt')
