#!/usr/bin/env python3
"""EDU-EP47-SHORT sound mix (Editor, W5.3 draft cut, 26 Nov 2026; scene sheets EDU-EP47-BOARD-R5, cue sheet scripts/edu-series/ep47/sound-cues.json,
54 placements, 1641 f at 30 fps, 48 kHz). Voice: the locked VOICE-R1 track public/narration/EDU-EP47-SHORT-narration-v1.wav with a gain ride on L12 (VOICE_RIDE).
Places each cue at its integer composition frame at Ton's `gainDb` + the per-layer tuning (LAYER_DB, ADJ, ENV: set by measurement with
python3 -I scripts/mix-levels.py scripts/edu-series/ep47/sound-cues.json) plus the fades in the cue notes. Writes
  out/ep47/stems/{voice,bed,texture,accent}.wav              (levels.stems; dithered s16)
  public/audio/edu/EDU-EP47-SHORT-voice-mix-v2.wav           (locked voice + L12 ride, dual-mono stereo 48 kHz s16, 1641 f:
                                                              Remotion plays a mono file 3 dB lower, which would not match the stems)
  public/audio/edu/EDU-EP47-SHORT-draft-stem-v4.wav          (bed + texture + accent baked, stereo s16)
Run: python3 -I scripts/edu-series/ep47/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1641
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep47/sound-cues.json'))
VOICE = 'public/narration/EDU-EP47-SHORT-narration-v1' + EXT
NARR = 'public/audio/edu/EDU-EP47-SHORT-voice-mix-v2' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP47-SHORT-draft-stem-v4' + EXT
STEMS = 'out/ep47/stems'
VOICE_RIDE = [(1136, 1139, 1189, 1195, 2.0)]   # (ramp in from, full from, full to, back at, dB): L12 reads quiet (-16.2 dB active RMS, voice.md)
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_lute-solo-deadpan-line_01.wav',
    'public/sfx/bed/bed_minuet-harpsichord-fast-116_01.wav',
    'public/sfx/bed/bed_minuet-harpsichord-faster-125_01.wav',
    'public/sfx/bed/bed_minuet-harpsichord-in-ballroom_01.wav',
    'public/sfx/bed/bed_minuet-harpsichord-prissy-108_01.wav',
    'public/sfx/city/city_harbour-quay-dusk-wood_01.wav',
    'public/sfx/city/city_harbour-quay-morning-gulls_01.wav',
    'public/sfx/creature/creature_horse-nose-snort-short_01.wav',
    'public/sfx/foley/foley_coin-purse-shake-twice_01.wav',
    'public/sfx/foley/foley_coins-many-hands-tapping_01.wav',
    'public/sfx/foley/foley_crystal-glasses-toast-three_01.wav',
    'public/sfx/foley/foley_leather-purse-jingle-short_01.wav',
    'public/sfx/foley/foley_mooring-rope-creak_01.wav',
    'public/sfx/foley/foley_mortar-bronze-grind-quick_01.wav',
    'public/sfx/foley/foley_mortar-bronze-grind-rhythm_01.wav',
    'public/sfx/foley/foley_mortar-bronze-grind-two_01.wav',
    'public/sfx/foley/foley_old-book-turn-riffle_01.wav',
    'public/sfx/foley/foley_old-page-settle-soft_01.wav',
    'public/sfx/foley/foley_paper-tag-land-tick_01.wav',
    'public/sfx/foley/foley_powder-packet-burst-puff_01.wav',
    'public/sfx/foley/foley_powder-trickle-spoon_01.wav',
    'public/sfx/foley/foley_quill-scratch-low_01.wav',
    'public/sfx/foley/foley_spoon-goblet-rim-clink_01.wav',
    'public/sfx/foley/foley_spoon-scrape-empty-jar_01.wav',
    'public/sfx/foley/foley_swallow-effortful-thick_01.wav',
    'public/sfx/foley/foley_two-coins-wood-set-down_01.wav',
    'public/sfx/foley/foley_wet-breath-gasp-small_01.wav',
    'public/sfx/foley/foley_wool-cape-snag-rip_01.wav',
    'public/sfx/impact/impact_body-floorboard-flop-jars_01.wav',
    'public/sfx/impact/impact_body-stairs-thuds-three_01.wav',
    'public/sfx/nature/nature_dry-wind-cloth-yard_01.wav',
    'public/sfx/room/room_apothecary-stone-candle_01.wav',
    'public/sfx/room/room_ballroom-murmur-clinks_01.wav',
    'public/sfx/room/room_marble-hall-hush_01.wav',
    'public/sfx/room/room_study-paper-hush_01.wav',
    'public/sfx/stinger/stinger_bassoon-low-sour-held_01.wav',
    'public/sfx/stinger/stinger_harpsichord-bright-plink_01.wav',
    'public/sfx/stinger/stinger_harpsichord-flat-cadence_01.wav',
    'public/sfx/stinger/stinger_harpsichord-held-stop-note_01.wav',
    'public/sfx/stinger/stinger_harpsichord-sour-trill_01.wav',
    'public/sfx/stinger/stinger_harpsichord-wrong-chord_01.wav',
    'public/sfx/water/water_body-puddle-slap-splash_01.wav',
    'public/sfx/water/water_drip-single-close_01.wav',
    'public/sfx/water/water_tar-blup-single-slow_01.wav',
    'public/sfx/water/water_tar-bubble-slow-swell_01.wav',
    'public/sfx/water/water_tar-tiny-bubble-pop_01.wav',
    'public/sfx/water/water_wine-pour-swirl-small_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 54 and {c['id'] for c in SHEET['cues']} <= set(SRC)

MASTER_DB = -0.4   # voice and sound alike, so voice + sound stays <= -1 dBTP (was -0.8)
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 1.0, 'texture': 0.0, 'accent': 0.0}   # bed +1: round 1 bed speech dV 20-21 (above 20, may vanish)
ADJ = {'B05-SH02-cadence': 7.5, 'B05-SH02-blup': 3.5, 'B03-SH02-flop': 4.0}   # round 1: accent peak dV 9.0 and 5.1 against the sheet's -6..3 after speech; R3: floor thud is low-heavy (-25.6 dBFS above 300 Hz against the old -19.3), +4 dB
BUS = {}                  # layer -> [(frame, dB)] bus automation
# fades the cue notes ask for, in frames (fin, fout); every other cut inside a file takes a 2 f de-click, a cut loop 3 f
FADES = {'B01-SH01-shop-tone': (0, 3), 'B02-SH02-minuet-resume': (0, 4), 'B02-SH04-lute': (4, 2), 'B02-SH03-grind-doctor': (0, 3),
         'B04-SH04-ball-amb': (0, 6), 'B04-SH04-bassoon-return': (0, 8), 'B04-SH04-ball-silence': (3, 3), 'B05-SH01-dusk-amb': (0, 6)}
# per-cue envelopes [(frame, dB re the cue's level)], linear in dB, held at both ends
ENV = {'B04-SH04-minuet-room': [(1367, 0), (1417, -30)]}   # note: start from level, fade down through the crane, gone by f1417

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'texture': [], 'accent': []}, []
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
    cue = c['cue']
    src = SRC[c['id']]
    layer = c['layer']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0) + MASTER_DB
    off = float(c.get('startFromSec') or 0)
    fdur = probe(src) - off
    start, dur = c['frame'], c['durationFrames']
    loop = bool(c.get('loop')) and dur / FPS > fdur + 0.02   # a one-shot a few ms shorter than its window is not repeated
    fin, fout = FADES.get(cue, (0, None))
    if fout is None: fout = 3 if loop else (2 if dur / FPS < fdur - 0.03 else 0)
    assert loop or dur / FPS <= fdur + 0.05, (cue, fdur, dur / FPS)
    piece(cue, layer, src, start, dur, gain, off=off, fin=fin, fout=fout, loop=loop, env=ENV.get(cue))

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
open('out/logs/ep47-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep47-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep47-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: the locked VOICE-R1 track with the ride, mono, padded to 1641 f ----
ride = '+'.join(f'{db}*clip((t*{FPS}-{a})/{b - a},0,1)*clip(({d_}-t*{FPS})/{d_ - c_},0,1)' for a, b, c_, d_, db in VOICE_RIDE)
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
