#!/usr/bin/env python3
"""EDU-EP42-SHORT sound mix (Editor, W5.3 draft pass 1, 2026-11-23; scene sheet EDU-EP42-SCENE-R1, cue sheet scripts/edu-series/ep42/sound-cues.json, 1731 f at 30 fps, 48 kHz).
Places Ton's 35 cues at their integer G frames (`frame`/`endFrame`, and every row of `placements`) with ffmpeg. The cue sheet has no gainDb: each cue's `level.dV` is its distance under the
voice, so the starting gain puts the file's RMS at (voice speech level - dV); LAYER_DB then calibrates each layer against python3 -I scripts/mix-levels.py (EP08b targets in `levels.checks`).
Editor's shaping from the cue notes: A2 reverb, A4 low-pass in B06-SH02, X01 repeat -6 dB, AMB-C under AMB-T in B05-B06, AMB-T -6 dB in B02-SH01, MUS-C out by G904 and dead at G1107.
Writes out/stems/{voice,music,ambience,texture,accent}.wav (levels.stems; dithered s16) and public/audio/edu/EDU-EP42-SHORT-draft-stem-v1.wav (music + ambience + texture + accent baked, stereo s16; the narration is its own track).
Run: python3 -I scripts/edu-series/ep42/short/sound-mix.py"""
import importlib.util, json, math, os, re, subprocess

FPS, SR, TOTAL = 30, 48000, 1731
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep42/sound-cues.json'))
EXT = '.wav'  # stem paths are built with EXT so scripts/sound-cues.py reads only the cue files as quoted sound paths
NARR = 'public/narration/EDU-EP42-SHORT-narration-v1' + EXT
LIB = os.path.expanduser(os.environ.get('REELS_STORE', '~/ReelsStore'))
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 35
# every file this mix plays (scripts/sound-cues.py reads these quoted paths); locked in src/videos/edu-ep42/assets.lock.json
PLACED = [
    'public/audio/bed/bed_dawn-guitar-a1_01.wav',
    'public/audio/bed/bed_dawn-guitar-a2_01.wav',
    'public/audio/bed/bed_dawn-guitar-a3_01.wav',
    'public/audio/bed/bed_dawn-guitar-a4-bright_01.wav',
    'public/audio/bed/bed_dawn-guitar-a5-light_01.wav',
    'public/audio/comedy/comedy_muffled-party-bass-loop_01.wav',
    'public/audio/comedy/comedy_pizzicato-quickstep-132_01.wav',
    'public/audio/nature/nature_campsite-dawn-birds_01.wav',
    'public/audio/room/room_inside-mouth-muffled_01.wav',
    'public/audio/room/room_tent-dawn-wind-birds_01.wav',
    'public/audio/room/room_tent-predawn-crickets_01.wav',
    'public/audio/stinger/stinger_dawn-guitar-final-chord_01.wav',
    'public/sfx/comedy/comedy_drop-maid-snore-whistle_01.wav',
    'public/sfx/comedy/comedy_gas-pff-puff_01.wav',
    'public/sfx/comedy/comedy_mint-shimmer-bright_01.wav',
    'public/sfx/comedy/comedy_mint-shimmer-fading_01.wav',
    'public/sfx/comedy/comedy_mint-sparkle-quiet_01.wav',
    'public/sfx/comedy/comedy_poof-tuba-big_01.wav',
    'public/sfx/comedy/comedy_poof-tuba-small_01.wav',
    'public/sfx/comedy/comedy_sad-low-trombone-note_01.wav',
    'public/sfx/comedy/comedy_tiny-cheer-muffled_01.wav',
    'public/sfx/comedy/comedy_uh-oh-pluck_01.wav',
    'public/sfx/electric/electric_headlamp-click_01.wav',
    'public/sfx/foley/foley_enamel-mug-tap_01.wav',
    'public/sfx/foley/foley_gum-chewing-fast_01.wav',
    'public/sfx/foley/foley_gum-foil-pop_01.wav',
    'public/sfx/foley/foley_lip-wisp-puff_01.wav',
    'public/sfx/foley/foley_mug-sip-and-ah_01.wav',
    'public/sfx/foley/foley_palm-breath-sniff_01.wav',
    'public/sfx/foley/foley_strained-nose-hum_01.wav',
    'public/sfx/foley/foley_tent-flap-nylon-light_01.wav',
    'public/sfx/foley/foley_tent-zip-double-fast_01.wav',
    'public/sfx/nature/nature_bird-wing-flutter-off_01.wav',
    'public/sfx/ui/ui_bright-bell-ting_01.wav',
    'public/sfx/water/water_coffee-pour-mug_01.wav',
]
SRC = {os.path.splitext(os.path.basename(x))[0]: x for x in PLACED}
assert all(c['id'] in SRC and os.path.exists(SRC[c['id']]) for c in SHEET['cues'])

# Layer offsets (dB) on top of the dV-derived starting gain; calibrated against mix-levels.py. Per-cue extra dB in ADJ.
LAYER_DB = {'music': 3.0, 'ambience': 1.0, 'texture': -3.0, 'accent': 0.0}
ADJ = {'MUS-B': -5.0, 'MUS-A4': -2.0, 'MUS-A5': -2.0, 'X21': -4.0, 'X14': -2.0, 'X15': -2.0, 'X17': -2.0, 'X18': -2.0, 'X19': -2.0, 'X20': -2.0}   # B05/B06 background sum (min 15): four layers at their own targets sum to about 13
# Per-placement dB (cue, placement index): X01 repeat -6 dB (cue note)
PADJ = {('X01', 1): -6.0}
# Cue-level end frame overrides (absolute) and (in, out) fade frames; MUS cues are cut dead by the sheet (3-5 ms fades, no tail).
FADE = {  # (in f, out f)
    'AMB-T': (6, 6), 'AMB-C': (6, 12), 'AMB-M': (3, 3), 'AMB-P': (3, 3),
    'MUS-C': (3, 20), 'MUS-A3': (0, 20), 'MUS-A5': (0, 12),   # A3 20 f, A5 12 f out before the drop windows (the 400 ms meter would read the cut's smear as music)
}
# Per-cue dB envelopes in absolute frames [(frame, dB re the cue's level), ...], linear in dB, held at both ends. Applied to every placement of the cue.
ENV = {
    'AMB-T': [(0, 0), (236, 0), (246, -6), (338, -6), (342, 0), (1112, -6)],
    'AMB-C': [(342, 0), (1112, -10)],
}
LOWPASS = {'MUS-A4': (1519, 1574, 1800)}   # Editor low-passes A4 softer in B06-SH02
REVERB = {'MUS-A2'}                       # "Editor adds reverb"; the tail is cut dead at the cue end
ROOT = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('mixlevels', 'scripts/mix-levels.py'); ml = importlib.util.module_from_spec(spec); spec.loader.exec_module(ml)


def lin(db): return 10 ** (db / 20)


def env_expr(points, t0):
    """ffmpeg volume expression of t (seconds from the placement start); points are absolute frames."""
    pts = [((f / FPS) - t0, db) for f, db in points]
    expr = f'{lin(pts[-1][1]):.5f}'
    for (ta, da), (tb, db) in reversed(list(zip(pts, pts[1:]))):
        if tb == ta: continue
        expr = f'if(lt(t,{tb:.5f}),pow(10,({da}+({db}-{da})*(t-{ta:.5f})/{tb - ta:.5f})/20),{expr})'
    return f"if(lt(t,{pts[0][0]:.5f}),{lin(pts[0][1]):.5f},{expr})"


def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)


def stat(path, key):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'aformat=channel_layouts=mono,astats=measure_overall=RMS_level+Peak_level:measure_perchannel=none', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if key in l][-1].split(':')[-1])


rms = lambda path: stat(path, 'RMS level dB')
CAPS = {'MUS-A6': -5.0}  # the chord's peak against the voice (check B06 music peak min 0)
PEAK_CAP = -3.0   # no placed cue peaks above -3 dBFS before the layer calibration (the dV 0 cues, A6 and X13, would otherwise clip)


# Voice speech level on the same unweighted 100 ms basis mix-levels uses to find speech (energy mean over speech steps)
vsteps = ml.step_levels(NARR)
vmean = ml.energy_mean(vsteps)
VOICE_SPEECH = ml.energy_mean([v for v in vsteps if v > ml.SILENT and v >= vmean - ml.SPEECH_RANGE])

filters, labels, inputs, log = [], {k: [] for k in LAYER_DB}, [], []
idx = 0
for c in SHEET['cues']:
    src = SRC[c['id']]
    layer = c['level']['layer']
    base = VOICE_SPEECH - c['level']['dV'] - rms(src) + LAYER_DB[layer] + ADJ.get(c['cue'], 0)
    base = min(base, CAPS.get(c['cue'], PEAK_CAP) - stat(src, 'Peak level dB'))
    pls = c.get('placements') or [{'frame': c['frame'], 'endFrame': c['endFrame']}]
    for pi, p in enumerate(pls):
        start, end = p['frame'], p['endFrame']
        span = (end - start) / FPS
        gain_db = base + PADJ.get((c['cue'], pi), 0)
        inputs += ['-i', src]
        chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
        if c.get('loop') or duration(src) < span: chain += ['aloop=loop=-1:size=2147483647']
        chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
        if c['cue'] in REVERB: chain += ['aecho=0.8:0.7:70|140|230:0.30|0.20|0.12', f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
        if c['cue'] in LOWPASS:
            a, b, hz = LOWPASS[c['cue']]
            chain += [f"lowpass=f={hz}:enable='gte(t,{(a - start) / FPS:.4f})'"]
        chain += [f'volume={lin(gain_db):.5f}']
        if c['cue'] in ENV: chain += [f"volume='{env_expr(ENV[c['cue']], start / FPS)}':eval=frame"]
        fin, fout = FADE.get(c['cue'], (0, 0))
        if c['cue'] == 'AMB-C' and start == 671: fin = 10   # fades up from G671 in B03-SH03
        if c['cue'] == 'AMB-C' and start == 342: fin = 0
        # cut-dead sheets: music and effect files carry their own 3-5 ms fades; guard the ends against clicks
        if not fin: chain += [f'afade=t=in:d=0.003:curve=tri']
        else: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
        if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
        else: chain += [f'afade=t=out:st={max(0, span - 0.004):.4f}:d=0.004:curve=tri']
        d = round(start * SR / FPS)
        chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
        filters.append(f'[{idx}:a]' + ','.join(chain) + f'[c{idx}]')
        labels[layer].append(f'[c{idx}]')
        log.append(f"{c['cue']:7s}#{pi} G{start:5d}-{end:<5} {layer:8s} gain {gain_db:6.1f} dB")
        idx += 1
for layer, ls in labels.items():
    filters.append(f"{''.join(ls)}amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]")
os.makedirs('out/stems', exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
open('out/logs/ep42-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep42-sound-placements.txt', 'w').write(f'voice speech level {VOICE_SPEECH:.1f} dBFS (unweighted 100 ms)\n' + '\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep42-sound-filter.txt']
for layer in LAYER_DB: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'out/stems/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', f'aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0,apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', '-ar', str(SR), 'out/stems/voice.f32' + EXT], check=True)


def dither(src, dst):  # stems only: -90 dBFS noise keeps mix-levels.py's ebur128 from seeing all-zero windows; s16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    '[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample=%d[a]' % N, '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)


for layer in list(LAYER_DB) + ['voice']: dither(f'out/stems/{layer}.f32' + EXT, f'out/stems/{layer}' + EXT)
SUM = list(LAYER_DB)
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
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/stems/sum.tmp' + EXT, '-c:a', 'pcm_s16le', 'public/audio/edu/EDU-EP42-SHORT-draft-stem-v1' + EXT], check=True)
print('stems in out/stems; sound stem public/audio/edu/EDU-EP42-SHORT-draft-stem-v1' + EXT + '; placements out/logs/ep42-sound-placements.txt')
