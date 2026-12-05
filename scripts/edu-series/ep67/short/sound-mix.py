#!/usr/bin/env python3
"""EDU-EP67-SHORT sound mix (Editor, W5.3a draft cut, 5 Dec 2026; EDU-EP67-BOARD-R3, cue sheet scripts/edu-series/ep67/sound-cues.json, 32 cue entries, 1530 f at 30 fps,
48 kHz). Adapted from scripts/edu-series/ep57/short/sound-mix.py. The voice is the locked EDU-EP67-VOICE-R3 track (v3), played at unity by the timeline. The cue sheet carries no
layer or gain (Ton wrote levels rows per beat), so this script assigns each cue its layer (bed = music + ambience beds, texture = scrub/tick foley, accent = one-shots) and its
gain in dB re the file (peak-normalised, about -14 LUFS), set by measurement with python3 -I scripts/mix-levels.py. Ton's hand-over notes taken (each in the cue's note): music
hard stops at G487 and G1404 (1 f de-click), 6 f ambience crossfades at the cuts, whistle blasts end before the next line (the file has no tail; both sit in the gap).
Writes out/stems/{voice,bed,texture,accent}.wav (levels.stems) and public/audio/edu/EDU-EP67-SHORT-draft-stem-v1.wav (all sound layers, no voice).
Run: python3 -I scripts/edu-series/ep67/short/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1530
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep67/sound-cues.json'))
VOICE = 'public/narration/EDU-EP67-SHORT-narration-v3' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP67-SHORT-draft-stem-v1' + EXT
STEMS = 'out/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_pad-fact-warm_01.wav',
    'public/audio/bed/bed_pluck-curious-96_01.wav',
    'public/audio/bed/bed_uke-commute-112_01.wav',
    'public/audio/mechanical/mechanical_service-gap-drone_01.wav',
    'public/audio/mechanical/mechanical_station-escalator-bed_01.wav',
    'public/audio/room/room_quiet-shelf-tone_01.wav',
    'public/sfx/comedy/comedy_clog-squish-soft_01.wav',
    'public/sfx/comedy/comedy_fright-hop-whoosh-scuff_01.wav',
    'public/sfx/comedy/comedy_pea-whistle-blast_01.wav',
    'public/sfx/comedy/comedy_pea-whistle-toot-flat_01.wav',
    'public/sfx/comedy/comedy_polish-squeak-step1_01.wav',
    'public/sfx/comedy/comedy_polish-squeak-step2_01.wav',
    'public/sfx/comedy/comedy_polish-squeak-step3_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-sad-fall_01.wav',
    'public/sfx/foley/foley_bristle-swish-soft_01.wav',
    'public/sfx/foley/foley_brush-scrub-steady_01.wav',
    'public/sfx/foley/foley_flipflop-brush-scratch_01.wav',
    'public/sfx/foley/foley_rubber-steel-drag-squeal_01.wav',
    'public/sfx/foley/foley_sneaker-scrub-squeaks_01.wav',
    'public/sfx/foley/foley_throat-gulp-dry_01.wav',
    'public/sfx/mechanical/mechanical_step-comb-tick_01.wav',
    'public/sfx/stinger/stinger_coin-glint-shimmer_01.wav',
    'public/sfx/stinger/stinger_glass-ting-tiny_01.wav',
    'public/sfx/stinger/stinger_muted-brass-tada-tiny_01.wav',
    'public/sfx/tension/tension_soft-rumble-swell-stop_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
assert len(SHEET['cues']) == 32 and {'public/' + c['src'] for c in SHEET['cues']} == set(PLACED) if all('src' in c for c in SHEET['cues']) else True
BYID = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}

# ---- gain tuning (dB re the file), by measurement with scripts/mix-levels.py ----
# cue: (layer, gain dB). The sheet's cue IDs; a sheet cue absent here fails the run.
G = {
    'BED-STATION-AM-1': ('bed', -20.5), 'BED-SECTION': ('bed', -20.0), 'BED-STATION-AM-2': ('bed', -20.5), 'BED-SHELF': ('bed', -20.5), 'BED-STATION-AM-3': ('bed', -20.5),
    'UKE-COMMUTE-1': ('bed', -21.5), 'UKE-COMMUTE-2': ('bed', -25.5), 'UKE-COMMUTE-3': ('bed', -21.5), 'PLUCK-CURIOUS': ('bed', -21.5), 'PAD-FACT': ('bed', -22.5),
    'SCRUB-sneaker': ('texture', -12.0), 'SCRUB-sneaker-b': ('texture', -12.0), 'SCRUB-steady': ('texture', -14.0), 'SCRUB-flipflop': ('texture', -7.5), 'TICK-steps': ('texture', -6.0),
    'WHISTLE-guard': ('accent', -8.5), 'WHISTLE-bank': ('accent', -8.5), 'TOOT-flat': ('accent', -5.0), 'SPARKLE-ting': ('accent', -14.0), 'EEK-1': ('accent', -18.5), 'EEK-2': ('accent', -18.5),
    'EEK-3': ('accent', -19.5), 'SPARKLE-shine': ('accent', -13.5), 'SQUISH-clog': ('accent', -5.0), 'SMEAR-rubber': ('accent', -11.0), 'RUMBLE-riser': ('accent', -11.0), 'YELP-hop': ('accent', -11.5),
    'SMEAR-rubber-b': ('accent', -18.0), 'SLIDE-whistle-down': ('accent', -15.5), 'GULP-small': ('accent', -3.0), 'SWISH-bristle': ('accent', -7.0), 'TADA-tiny': ('accent', -7.0),
}
LAYER_DB = {'bed': 0.0, 'texture': 0.0, 'accent': 0.0}
FPS_ = float(FPS)
XF = 6   # ambience crossfade at a cut (frames)

filters, inputs, labels, log = [], [], {'bed': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, fin=0, fout=0, loop=False, env=None, off=0, extra=()):
    """One placed sound. start/dur/off in composition frames; env = gain ramps [(frame, dB), ...] linear, flat outside."""
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += list(extra)
    chain += [f'atrim=start={off / FPS:.5f}:end={(off + dur) / FPS:.5f}', 'asetpts=PTS-STARTPTS']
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
    log.append(f'{cue:20s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:7s} {gain_db:+.1f} dB dur {dur} off {off} fade {fin}/{fout}{" loop" if loop else ""}')
def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

C = {c['cue']: c for c in SHEET['cues']}
assert set(C) == set(G), (set(C) ^ set(G))
def put(cue, start=None, dur=None, **kw):
    c = C[cue]; layer, g = G[cue]
    start = c['frame'] if start is None else start
    dur = c['durationFrames'] if dur is None else dur
    piece(cue, layer, BYID[c['id']], start, dur, g + LAYER_DB[layer] + kw.pop('db', 0.0), **kw)

# ---- beds: loops, 6 f crossfades at the cuts (the outgoing bed runs XF frames into the next shot, the incoming fades in over XF) ----
put('BED-STATION-AM-1', dur=558 + XF, loop=True, fout=XF)
put('BED-SECTION', dur=218 + XF, loop=True, fin=XF, fout=XF)
put('BED-STATION-AM-2', dur=46 + XF, loop=True, fin=XF, fout=XF, off=0)
put('BED-SHELF', dur=128 + XF, loop=True, fin=XF, fout=XF)
put('BED-STATION-AM-3', dur=580, loop=True, fin=XF, fout=8)
# ---- music ----
put('UKE-COMMUTE-1', dur=318, fout=1)                       # dead stop at G487 (D10)
put('PLUCK-CURIOUS', dur=238, fout=16)                      # fades G780-796 under the slide whistle
put('UKE-COMMUTE-2', dur=208, fout=4)                       # quiet, G822-1030 from the loop head
put('PAD-FACT', dur=98 + 4, fin=8, fout=8)                  # fades in 8 f, out into UKE at G1128
# UKE-COMMUTE-3: one pass from the head G1128-1404; "a notch brighter" at B05-SH01 (G1252): the same file with +2 dB at the top (high shelf), cross-faded 4 f; ducked under WHISTLE-bank
duck = [(1311, 0.0), (1317, -9.0), (1326, -9.0), (1334, 0.0)]
put('UKE-COMMUTE-3', start=1128, dur=124 + 4, fin=0, fout=4, env=duck)
put('UKE-COMMUTE-3', start=1252, dur=152, off=124, fin=4, fout=1, env=duck, extra=('treble=g=2:f=3000:t=s',))   # dead stop on "ลุง!" G1404
# ---- texture ----
put('SCRUB-sneaker', fout=0)
put('SCRUB-sneaker-b', dur=40, env=[(38, 0.0), (68, -12.0), (80, -40.0)], fout=0)     # about -12 dB by G68, out by G80 (Ton's note)
put('SCRUB-steady', dur=150, loop=True, fin=2, fout=4)
for k in range(8):  # TICK-steps every 28 f G558-776, quieter (-6 dB) from G670 (B03-SH02); phase not taken from the plate (not measured)
    s = 558 + 28 * k
    put('TICK-steps', start=s, dur=6, db=-6.0 if s >= 670 else 0.0)
for s in (790, 818):  # FX05 (Boss): B03-SH03 step noses cross the fixed incline point at G790 and G818 (phase anchors); 28 f repeat kept in B03-SH01/SH02
    put('TICK-steps', start=s, dur=6, db=-6.0)
put('SCRUB-flipflop', dur=66, fin=2, fout=4)
# ---- accents ----
for cue in ('WHISTLE-guard', 'WHISTLE-bank', 'SPARKLE-ting', 'EEK-1', 'EEK-2', 'EEK-3', 'SQUISH-clog', 'YELP-hop', 'SLIDE-whistle-down', 'GULP-small', 'SWISH-bristle', 'TOOT-flat', 'TADA-tiny'):
    c = C[cue]
    put(cue, dur=min(c['durationFrames'], round(probe(BYID[c['id']]) * FPS)), fout=0)
# FX04: the yell "เฮ้ย!" starts G497 (voice energy G496.5); the smear and the riser must end there. The 15 f riser is played 1.5x (atempo) so the whole swell fits G487-497 and still stops dead
# (the swell shape is kept, pitch up ~7 semitones in a low rumble); the 14 f smear is cut at G497 with a 3 f fade (its last 4 f lay on the yell).
put('RUMBLE-riser', dur=10, fout=0, extra=('atempo=1.5',))
put('SMEAR-rubber', dur=10, fout=3)
put('SPARKLE-shine', dur=18, fout=6)                         # tail trimmed to 0.6 s (Ton's note) so it does not cover EEK-3 / "วันพุธ" (G430)
put('SMEAR-rubber-b', dur=12, fout=5)                        # 6 dB lower than SMEAR-rubber, last 5 f faded

# ---- build the stems ----
os.makedirs(STEMS, exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
outs = []
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
    outs.append(layer)
open('out/logs/ep67-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep67-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep67-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'pan=stereo|c0=c0|c1=c0,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
# Remotion upmixes the mono narration to stereo at -3.01 dB per channel (measured on the EP55 W5.3 draft), stereo files play at unity: the played stem is the model sum x PLAY;
# the levels.stems stay in model scale (voice as dual mono).
PLAY = 10 ** (-3.0103 / 20)
def floats(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return array.array('f', raw[:N * 8])
RNG = random.Random(67)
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
