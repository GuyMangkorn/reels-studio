#!/usr/bin/env python3
"""EDU-EP57-SHORT sound mix (Editor, W5.3, 3 Dec 2026; EDU-EP57-BOARD-R2, cue sheet scripts/edu-series/ep57/sound-cues.json, 51 cue entries,
1980 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep55/short/sound-mix.py. The voice is the locked EDU-EP57-VOICE-R1 track (v1), played at unity
by the timeline. Places each cue at its composition frame at Ton's `gainDb` + gainRamps + the per-layer tuning (LAYER_DB, ADJ: set by measurement with
python3 -I scripts/mix-levels.py). A cue stops at its `endFrame` (music hard stops: a 1 f de-click, no tail); a loop cue starts its file at the cue frame
and loops to its end; a cue with `frames` is placed once per frame. Ton's hand-over notes taken (each listed in CHOICES): race2 stops at f1274 (the sheet's
suggestedEndFrame), the start cheer is trimmed at 45 f, the long slurp is faded out by f1708, the win cheer by f1890.
Writes out/stems/{voice,bed,accent,sfx}.wav (levels.stems) and public/audio/edu/EDU-EP57-SHORT-draft-stem-v1.wav (all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep57/short/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1980
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep57/sound-cues.json'))
VOICE = 'public/narration/EDU-EP57-SHORT-narration-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP57-SHORT-draft-stem-v1' + EXT
STEMS = 'out/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_mor-lam-phin-hot-158_01.wav',
    'public/audio/bed/bed_mor-lam-phin-race-150_01.wav',
    'public/audio/bed/bed_music-box-waltz-soap_01.wav',
    'public/audio/bed/bed_warm-pad-fact-chord_01.wav',
    'public/audio/city/city_fair-far-murmur-quiet_01.wav',
    'public/audio/city/city_temple-fair-dusk-murmur_01.wav',
    'public/audio/room/room_grill-sizzle-busy_01.wav',
    'public/audio/room/room_grill-sizzle-low_01.wav',
    'public/audio/room/room_mouth-inside-wet-hush_01.wav',
    'public/sfx/comedy/comedy_cool-breath-icy-shimmer_01.wav',
    'public/sfx/comedy/comedy_kettle-whistle-shrill_01.wav',
    'public/sfx/comedy/comedy_steam-puff-short_01.wav',
    'public/sfx/comedy/comedy_steam-puff-short_02.wav',
    'public/sfx/crowd/crowd_fair-cheer-warm_01.wav',
    'public/sfx/electric/electric_pa-horn-speaker-crackle_01.wav',
    'public/sfx/foley/foley_carton-catch-tap_01.wav',
    'public/sfx/foley/foley_carton-lob-swish_01.wav',
    'public/sfx/foley/foley_chew-rice-slow_01.wav',
    'public/sfx/foley/foley_fan-flaps-steady_01.wav',
    'public/sfx/foley/foley_gold-chain-settle_01.wav',
    'public/sfx/foley/foley_oil-beads-sizzle-close_01.wav',
    'public/sfx/foley/foley_plastic-dipper-clatter-cloth_01.wav',
    'public/sfx/foley/foley_rice-squish-soft_01.wav',
    'public/sfx/foley/foley_straw-sip-polite_01.wav',
    'public/sfx/foley/foley_straw-slurp-long-carton_01.wav',
    'public/sfx/foley/foley_straw-slurp-sad-sting_02.wav',
    'public/sfx/impact/impact_glong-kick-start-hit_01.wav',
    'public/sfx/impact/impact_ring-bell-single_01.wav',
    'public/sfx/impact/impact_ring-bell-triple_01.wav',
    'public/sfx/water/water_dipper-dunk-ice_01.wav',
    'public/sfx/water/water_dipper-dunk-ice_02.wav',
    'public/sfx/water/water_dipper-dunk-ice_03.wav',
    'public/sfx/water/water_dipper-slosh-raise_01.wav',
    'public/sfx/water/water_drip-cold-bucket-cloth_01.wav',
    'public/sfx/water/water_drip-dipper-bucket_01.wav',
    'public/sfx/water/water_gulp-big-cartoon_01.wav',
    'public/sfx/water/water_gulp-big-cartoon_02.wav',
    'public/sfx/water/water_gulp-quick_01.wav',
    'public/sfx/water/water_gulp-quick_02.wav',
    'public/sfx/water/water_gulp-quick_03.wav',
    'public/sfx/water/water_ice-bucket-cubes-settle_01.wav',
    'public/sfx/water/water_ice-rattle-empty-bucket_01.wav',
    'public/sfx/water/water_rush-sweep-mouth_01.wav',
    'public/sfx/whoosh/whoosh_warm-air-inward_01.wav',
    'public/sfx/whoosh/whoosh_whip-pan-swish_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert len(SHEET['cues']) == 51 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED)

# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 2.0, 'sfx': 0.0, 'accent': 0.0}
ADJ = {'B05-SH04-sting': -1.5}      # sting _02 (compressed, 14 f window RMS -14.7 dB): -1.5 dB keeps the B05 background sum above 15 dV, see FX01
# Ton's hand-over notes, taken (Editor choices, by measurement and the sheet's own wording; not yet heard):
END_OVERRIDE = {'B03-music-race2': 1274,   # suggestedEndFrame: 0.36 s of music after L10 ends, then dead stop; the cut is f1284
                'B01-SH03-cheer': 199 + 45,  # fit note: trim at 45 f
                'B04-SH05-slurp': 1708,    # brief: fade by f1708 (L15 onset f1700)
                'B05-SH02-cheer': 1890}    # fit note: fade by f1890 (L17 starts f1876)
# one-shot fades (fin, fout) in frames; any other truncated cut takes a 2 f de-click, a hard music stop 1 f
FADES = {'B04-SH05-slurp': (0, 8), 'B05-SH02-cheer': (0, 14), 'B01-SH03-cheer': (0, 3), 'B05-SH04-sting': (0, 0),
         'B01-music-race1': (0, 1), 'B03-music-hot': (0, 1), 'B03-music-race2': (0, 1), 'B05-music-race3': (0, 1)}
FILTERS = {}
PANS = {'left': 'pan=stereo|c0=c0|c1=0.4*c1', 'right': 'pan=stereo|c0=0.4*c0|c1=c1'}
def at(k, f):
    v = k[0][1]
    for (fa, da), (fb, db) in zip(k, k[1:]):
        if f >= fb: v = db
        elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
    return v
def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'sfx': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, fin=0, fout=0, loop=False, env=None, extra=()):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += list(extra)
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    expr = f'{gain_db}'
    if env:   # gainRamps [composition frame, dB re gainDb], linear between, flat outside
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
    log.append(f'{cue:18s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:7s} {gain_db:+.1f} dB dur {dur} fade {fin}/{fout}{" loop" if loop else ""}')

for c in SHEET['cues']:
    cue, layer, src = c['cue'], c['layer'], 'public/' + c['src']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0)
    env = [tuple(p) for p in c['gainRamps']] if c.get('gainRamps') else None
    file_f = round(probe(src) * FPS)
    for start in (c['frames'] if c.get('frames') else [c['frame']]):
        end = END_OVERRIDE.get(cue, c.get('endFrame', start + c['durationFrames']))
        end = min(end, TOTAL, start + (c['durationFrames'] if not c.get('loop') and 'segment' not in c else 10 ** 6))
        dur = end - start
        loop = bool(c.get('loop'))
        if not loop: assert file_f >= dur - 1, f'{cue}: file {file_f} f shorter than its span {dur} f'
        truncated = (not loop) and dur < file_f - 1
        fin, fout = FADES.get(cue, (0, 2 if truncated or loop else 0))
        piece(cue, layer, src, start, dur, gain, fin=fin, fout=fout, loop=loop, env=env, extra=(PANS[c['pan']],) if c.get('pan') else ())
# ---- build the stems ----
os.makedirs(STEMS, exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
outs = []
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
    outs.append(layer)
open('out/logs/ep57-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep57-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep57-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice stem: the track as the timeline plays it (unity) ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'pan=stereo|c0=c0|c1=c0,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
# Remotion's render upmixes the mono narration to stereo at -3.01 dB per channel (measured on the EP55 W5.3 draft), while stereo files play at unity. The sheet's gains
# are set against the voice as dual mono (mix-levels.py), so the played stem is the model sum scaled by the same -3.01 dB; the levels.stems stay in model scale.
PLAY = 10 ** (-3.0103 / 20)
def floats(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return array.array('f', raw[:N * 8])   # interleaved stereo
RNG = random.Random(57)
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
