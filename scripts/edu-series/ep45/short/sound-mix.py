#!/usr/bin/env python3
"""EDU-EP45-SHORT sound mix (Editor, W5.3 draft cut, EDU-EP45-DRAFT-R1, 2026-11-25; scene sheet EDU-EP45-SCENES-R3, cue sheet scripts/edu-series/ep45/short/sound-cues.json
EDU-EP45-CUES-R1, 57 placements + the CU26 contact hits, 1763 f at 30 fps, 48 kHz). Voice: out/ep45/voice/ep45-voice-track-r2-x0.95.wav (VOICE-R2, no treatment).
Places each cue at its integer composition frame (file start = anchorFrame - round(onsetSec x 30); a cue whose built contact differs is shifted by the same offset, see
CONTACT below) at Ton's `gainDb` plus the per-layer tuning (LAYER_DB, ADJ, BUS: set by measurement with
python3 -I scripts/mix-levels.py scripts/edu-series/ep45/short/sound-cues.json). Writes
  out/ep45/stems/{voice,bed,texture,accent}.wav       (levels.stems; dithered s16)
  public/narration/EDU-EP45-SHORT-narration-v1.wav    (the voice, mono 48 kHz s16, padded to 1763 f)
  public/audio/edu/EDU-EP45-SHORT-draft-stem-v1.wav   (bed + texture + accent baked, stereo s16)
Run: python3 -I scripts/edu-series/ep45/short/sound-mix.py"""
import json, math, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1763
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep45/short/sound-cues.json'))
VOICE = 'out/ep45/voice/ep45-voice-track-r2-x0.95' + EXT
NARR = 'public/narration/EDU-EP45-SHORT-narration-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP45-SHORT-draft-stem-v1' + EXT
STEMS = 'out/ep45/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/comedy/comedy_muzak-vibes-loop_01.wav',
    'public/audio/crowd/crowd_market-morning-bed_01.wav',
    'public/audio/stinger/stinger_muzak-vibes-resolve_01.wav',
    'public/audio/tone/tone_glide-hum-warm_01.wav',
    'public/sfx/action/action_rocket-roar-steady_01.wav',
    'public/sfx/comedy/comedy_leg-whir-paper_01.wav',
    'public/sfx/comedy/comedy_seat-plop-soft_01.wav',
    'public/sfx/comedy/comedy_seat-thump-soft_01.wav',
    'public/sfx/comedy/comedy_skid-squeal-short_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-rise_01.wav',
    'public/sfx/crowd/crowd_market-crash-in_01.wav',
    'public/sfx/foley/foley_basket-drag-concrete_01.wav',
    'public/sfx/foley/foley_chopsticks-drop-rim_01.wav',
    'public/sfx/foley/foley_cloth-flap-wind_01.wav',
    'public/sfx/foley/foley_cloth-fup-settle_01.wav',
    'public/sfx/foley/foley_cloth-rustle-cinch_01.wav',
    'public/sfx/foley/foley_oranges-slide-board_01.wav',
    'public/sfx/foley/foley_plastic-sign-clatter_01.wav',
    'public/sfx/foley/foley_sandal-patter-light_01.wav',
    'public/sfx/foley/foley_sandal-slap-heavy_01.wav',
    'public/sfx/foley/foley_silk-slide-puff_01.wav',
    'public/sfx/foley/foley_spring-slack-soft_01.wav',
    'public/sfx/foley/foley_string-snap-short_01.wav',
    'public/sfx/foley/foley_wicker-creak-short_01.wav',
    'public/sfx/pulse/pulse_launch-pad-eighths_01.wav',
    'public/sfx/reveal/reveal_celesta-note-high_01.wav',
    'public/sfx/stinger/stinger_glass-ting-shimmer_01.wav',
    'public/sfx/ui/ui_door-latch-tick_01.wav',
    'public/sfx/ui/ui_paper-pop-small_01.wav',
    'public/sfx/ui/ui_pop-tiny_01.wav',
    'public/sfx/ui/ui_ruler-tick-tiny_01.wav',
    'public/sfx/ui/ui_wood-pluck-small_01.wav',
    'public/sfx/ui/ui_wood-tick-metronome_01.wav',
    'public/sfx/whoosh/whoosh_sheen-sweep-air_01.wav',
    'public/sfx/whoosh/whoosh_soft-riser-1p5s_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and SHEET['cueCount'] == 57 and {c['id'] for c in SHEET['cues']} <= set(SRC)

# ---- built contact frames (Editor, checked against src/videos/edu-ep45/shots.ts and set-mkt.ts; every start = contact - round(onset x 30)) ----
# CONTACT: cue -> (built contact frame, the frame the sheet anchors). A difference moves the cue by the same offset (none this round: every hit cue is on its built frame).
CONTACT = {'CU05b': (307, 307), 'CU06b': (352, 352), 'CU08b': (742, 742), 'CU19a': (1665, 1665), 'CU19b': (1677, 1677)}
# CU26 sandal contacts: the kit walk phase advances one phase per 0.34 m walked (WALK_PHASE_M, src/kit/cards/shot.ts castSpecAt); a planted-foot contact is the frame a new EVEN phase
# (0 or 2) starts. Da: SH03 (shot f129, path -18.2 -> -15.9 over l0-71, walk), SH04 (f201, -15.6 -> -13.2 over l0-85, walk). Choet: SH04 run changes l39-63 (HIDE -> CH0, 1.844 m).
def contacts(shot_start, metres, frames, step=0.34):
    out = []
    for f in range(0, frames + 1):
        k = math.floor(metres * f / frames / step + 1e-9)
        if f == 0 or k == math.floor(metres * (f - 1) / frames / step + 1e-9) or k % 2: continue
        out.append(shot_start + f)
    return out
DA_HITS = [f for f in contacts(129, 2.3, 71) + contacts(201, 2.4, 85) if f not in (129, 201)]   # the shot-start contact f0 is the cut itself: skipped (the walk phase 0 at each cut)
DA_HITS = [f for f in DA_HITS if f != 274]   # the riser's last 13 f and "ลื่นสนิท" (L03 f264-287): Ton's note, skipped
CH_HITS = [240 + 0, 249, 258, 264]           # SH04 l39 (dash starts), l48, l57 even phases; l63 (f264) arrival plant when the gait clears
# sandal hit playbackRate variants: never two identical (cue sheet CU26)
DA_RATES = [1.00, 0.95, 1.05, 0.98, 1.03, 0.96]
CH_RATES = [1.00, 1.06, 0.97, 1.04]

# ---- gain tuning (dB), by measurement; every layer on top of Ton's starting gainDb ----
LAYER_DB = {'bed': 5.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'CU17a': -4.0, 'CU17b': -3.0}   # cue -> extra dB (the crash and skid sit on L16, B05 background >= 15)
# Per-cue envelopes in absolute frames [(frame, dB absolute)] from the cue sheet gainEnvelope (converted to dB relative to the cue's gainDb below).
ENV = {}
for c in SHEET['cues']:
    if c.get('gainEnvelope'): ENV[c['cue']] = [(f, db - c['gainDb']) for f, db in c['gainEnvelope']]
ENV['CU20'] = [(1655, -3), (1702, -3), (1707, 21), (1748, 21), (1763, -16)]   # under L18 3 dB lower than the sheet (B05 background >= 15); the chord at -3 dB absolute as the sheet
# Bus automation (absolute frames, dB) on the layer stems.
BUS = {'bed': [(1006, 0), (1018, -6), (1050, -6), (1057, 0), (1405, 0), (1418, -3)], 'texture': [], 'accent': []}   # L10 (f1018-1057) everything under it: the hum/muzak window 939-1057 is held down 6 dB there; from f1418 (the crash back to full) the bed sits 3 dB lower (B05 background)
# Pieces where the editor moves the cue off the sheet.
OVERRIDE = {
    'AMB01': dict(dur=TOTAL, loop=True, fout=0),
    'CU15': dict(start=1329, dur=64, fin=3, fout=1),   # R3 fix 2: ignition SH24 l12 = f1329, 64 f = 2.13 s, 52 f (1.73 s) over L15 (onset f1341); cut dead on f1393 (CU16)
    'CU17a': dict(fout=12),                            # 400 ms fade out (cue sheet)
    'CU19a': dict(fout=2), 'CU19b': dict(rate=1.08),
    'CU23b': dict(rate=1.19),
    'CU09': dict(fout=6),
    'CU20': dict(fout=0, layer='accent'),   # the sheet lists CU20 as bed, but its levels row measures the chord on the accent stem ("the chord is the accent in the gap")
}
for k in range(1, 6):
    for pre in ('CU07-hum', 'CU07-muz'): OVERRIDE[f'{pre}{k}'] = dict(fout=8)

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, fin=0, fout=0, loop=False, env=None, rate=1.0):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if abs(rate - 1) > 1e-6: chain += [f'asetrate={SR * rate:.2f}', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    expr = f'{gain_db}'
    if env:
        expr += f'+({env[0][1]})'
        for k in range(1, len(env)):
            fa, da = env[k - 1]; fb, db = env[k]
            if fb == fa:   # an instant step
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

SEEN = set()
for c in SHEET['cues']:
    cue = c['cue']
    if (cue, c['frame']) in SEEN: continue   # AMB01 is listed twice in the sheet (the second row without the note): one bed
    SEEN.add((cue, c['frame']))
    ov = OVERRIDE.get(cue, {})
    src = SRC[c['id']]
    layer = ov.get('layer', c['layer'])
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0)
    fdur = probe(src)
    if c['frame'] == 'contacts':
        hits = DA_HITS if cue == 'CU26a' else CH_HITS
        rates = DA_RATES if cue == 'CU26a' else CH_RATES
        dur0 = c['durationFrames']
        for n, hf in enumerate(hits):
            r = rates[n % len(rates)]
            piece(f'{cue}#{n + 1}', layer, src, hf - round(c['onsetSec'] * FPS), round(dur0 / r), gain, fout=2, rate=r)
        continue
    start = ov.get('start', c['frame'])
    if cue in CONTACT: start += CONTACT[cue][0] - CONTACT[cue][1]
    dur = ov.get('dur') or c.get('durationFrames')
    loop = ov.get('loop', dur / FPS > fdur + 0.02 and layer == 'bed')
    fin = ov.get('fin', 0); fout = ov.get('fout')
    if fout is None: fout = 0
    if fout == 0 and not loop and layer != 'bed' and dur / FPS < fdur - 0.03: fout = 2   # cut inside the file: 2-frame de-click
    piece(cue, layer, src, start, dur, gain, fin=fin, fout=fout, loop=loop, env=ENV.get(cue), rate=ov.get('rate', 1.0))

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
open('out/logs/ep45-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep45-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep45-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice: the VOICE-R2 track as is, mono, padded to 1763 f ----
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
print('sandal hits Da:', DA_HITS, 'Choet:', CH_HITS)
print('sound stem (no voice):', peak(f'{STEMS}/sum.tmp' + EXT))
print('voice + sound sum:', peak(f'{STEMS}/sum.tmp' + EXT, f'{STEMS}/voice.f32' + EXT))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{STEMS}/sum.tmp' + EXT, '-c:a', 'pcm_s16le', STEM_OUT], check=True)
