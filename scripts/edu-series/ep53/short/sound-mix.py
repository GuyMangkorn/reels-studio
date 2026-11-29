#!/usr/bin/env python3
"""EDU-EP53-SHORT sound mix (Editor, W5.3, 29 Nov 2026; EDU-EP53-BOARD-R2, VOICE-R2, cue sheet scripts/edu-series/ep53/sound-cues.json,
54 cue rows (52 plus two Editor reuse placements), 1908 f at 30 fps, 48 kHz). Adapted from scripts/edu-series/ep52/short/sound-mix.py. R5 retime (29 Nov 2026): narration-v5 is v4 with 1.2 s of digital silence
inserted at 53.95 s, inside the L16-L17 pause. Builds v4 only if it is missing: the locked v3 (VOICE-R2) track with a faint phone-mic colour (high-pass, small presence lift, one short room reflection) on L05, L16, L17 and
L18, level-matched per line, everything else bit for bit apart from re-quantising). Then places each cue at its composition frame at Ton's
`gainDb` + the tuning (LAYER_DB, ADJ: set by measurement with python3 -I scripts/mix-levels.py) with the cue-note fades, ducks and rides.
Writes out/edu53/stems/{voice,bed,ambience,texture,accent}.wav (levels.stems) and public/audio/edu/EDU-EP53-SHORT-draft-stem-v3.wav.
Run: python3 -I scripts/edu-series/ep53/short/sound-mix.py"""
import json, math, os, re, subprocess, wave
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1908
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep53/sound-cues.json'))
VOICE_SRC = 'public/narration/EDU-EP53-SHORT-narration-v3' + EXT
VOICE_V4 = 'public/narration/EDU-EP53-SHORT-narration-v4' + EXT
VOICE = 'public/narration/EDU-EP53-SHORT-narration-v5' + EXT
INSERT_AT, INSERT = round(53.95 * SR), 36 * SR // FPS   # samples; 53.90-54.04 s of v4 is digital zero (L16 ends 53.83, L17 starts 54.09)
STEM_OUT = 'public/audio/edu/EDU-EP53-SHORT-draft-stem-v3' + EXT
STEMS = 'out/edu53/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/sfx/bed/bed_guitar-claps-stream-100_01.wav',
    'public/sfx/bed/bed_guitar-stream-finale_01.wav',
    'public/sfx/bed/bed_guitar-stream-limping_01.wav',
    'public/sfx/bed/bed_pit-puppet-hush_01.wav',
    'public/sfx/bed/bed_pizz-nosy-climb-112_01.wav',
    'public/sfx/bed/bed_pizz-nosy-fast-120_01.wav',
    'public/sfx/city/city_motorbike-pass-far_01.wav',
    'public/sfx/comedy/comedy_bassoon-nope-sag_01.wav',
    'public/sfx/comedy/comedy_record-scratch-short_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-droop_01.wav',
    'public/sfx/comedy/comedy_toy-sword-clash_01.wav',
    'public/sfx/comedy/comedy_tuba-blat-sour-slow_01.wav',
    'public/sfx/comedy/comedy_tuba-blat-sour_01.wav',
    'public/sfx/comedy/comedy_tuba-walk-intruder_01.wav',
    'public/sfx/electric/electric_stage-dimmer-fall_01.wav',
    'public/sfx/foley/foley_ahh-satisfied-short_01.wav',
    'public/sfx/foley/foley_glass-sip-small_01.wav',
    'public/sfx/foley/foley_gulp-tight_01.wav',
    'public/sfx/foley/foley_juice-drip-glass_01.wav',
    'public/sfx/foley/foley_orange-reamer-squeeze_01.wav',
    'public/sfx/foley/foley_plastic-slides-three_01.wav',
    'public/sfx/foley/foley_sip-ahh-satisfied_01.wav',
    'public/sfx/foley/foley_sip-short-satisfied_01.wav',
    'public/sfx/foley/foley_slipper-stomps-two_01.wav',
    'public/sfx/foley/foley_spotlight-clunk_01.wav',
    'public/sfx/foley/foley_stage-door-creak_01.wav',
    'public/sfx/foley/foley_toothbrush-scrub-manic_01.wav',
    'public/sfx/nature/nature_cricket-two-chirps_01.wav',
    'public/sfx/reveal/reveal_harp-gliss-reassure_02.wav',
    'public/sfx/room/room_kitchen-morning-birds_01.wav',
    'public/sfx/room/room_kitchen-morning-phone-mic_01.wav',
    'public/sfx/room/room_theatre-mouth-hush_01.wav',
    'public/sfx/stinger/stinger_pizz-double-pluck-sly_01.wav',
    'public/sfx/stinger/stinger_pluck-bend-sour_01.wav',
    'public/sfx/stinger/stinger_snare-dry-hit_01.wav',
    'public/sfx/ui/ui_chat-heart-flood_01.wav',
    'public/sfx/ui/ui_chat-pop-bubble_01.wav',
    'public/sfx/ui/ui_chat-pop-burst-five_01.wav',
    'public/sfx/ui/ui_chat-pop-flurry_01.wav',
    'public/sfx/ui/ui_chat-pop-three_01.wav',
    'public/sfx/ui/ui_glock-ting-sweet_01.wav',
    'public/sfx/ui/ui_phone-tap-stream-end_01.wav',
    'public/sfx/ui/ui_viewer-join-ding_01.wav',
    'public/sfx/water/water_bubble-pop-soft_01.wav',
    'public/sfx/water/water_mouth-swish-cartoon_01.wav',
    'public/sfx/water/water_tap-run-spit_01.wav',
    'public/sfx/water/water_toothpaste-foam-fizz_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and len(SHEET['cues']) == 54 and {c['id'] for c in SHEET['cues']} <= set(SRC)

# ---- the voice with the phone-mic colour (brief, Voices and mix; cue sheet phoneMicVoice) ----
PHONE = [(362, 403), (1531, 1615), (1623, 1702), (1710, 1811)]   # L05, L16, L17, L18 in composition frames
WET = 'highpass=f=260:poles=2,lowpass=f=8500,equalizer=f=2600:t=q:w=1.0:g=2.5,aecho=1.0:1.0:13|23:0.14|0.07'
def rms(path, a, b, chain=''):
    flt = (chain + ',' if chain else '') + f'atrim={a / FPS:.4f}:{b / FPS:.4f},astats=measure_overall=RMS_level'
    err = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in err.splitlines() if 'RMS level dB' in l][-1].split(':')[-1])
if not os.path.exists(VOICE_V4):
    makeup = [rms(VOICE_SRC, a, b) - rms(VOICE_SRC, a, b, WET) for a, b in PHONE]
    def window(a, b, ramp=2):   # 0..1 over [a, b) with `ramp` frames each side, outside the line (the edges are silence between lines)
        return f'clip((t-{(a - ramp) / FPS:.5f})/{ramp / FPS:.5f},0,1)*clip(({(b + ramp) / FPS:.5f}-t)/{ramp / FPS:.5f},0,1)'
    w = '+'.join(window(a, b) for a, b in PHONE)
    gain = '+'.join(f'{10 ** (m / 20):.5f}*{window(a, b)}' for m, (a, b) in zip(makeup, PHONE))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE_SRC, '-filter_complex',
                    f"[0:a]asplit[d][w];[d]volume='1-({w})':eval=frame:precision=float[dd];[w]{WET},volume='{gain}':eval=frame:precision=float[ww];"
                    '[dd][ww]amix=inputs=2:normalize=0:duration=first[a]', '-map', '[a]', '-c:a', 'pcm_s16le', '-ar', str(SR), '-ac', '1', VOICE_V4], check=True)
    print('phone-mic makeup dB (L05 L16 L17 L18):', [round(m, 2) for m in makeup])

with wave.open(VOICE_V4) as w4:
    assert (w4.getframerate(), w4.getnchannels(), w4.getsampwidth()) == (SR, 1, 2)
    params, pcm = w4.getparams(), w4.readframes(w4.getnframes())
assert not any(pcm[(INSERT_AT - 480) * 2:(INSERT_AT + 480) * 2]), 'insert point is not silent'
with wave.open(VOICE, 'wb') as w5:
    w5.setparams(params)
    w5.writeframes(pcm[:INSERT_AT * 2] + bytes(INSERT * 2) + pcm[INSERT_AT * 2:])

MASTER_DB = 0.0   # the voice plays at unity from the timeline; the sheet's gains are relative to it
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 0.0, 'ambience': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {}                  # cue -> dB
BUS = {}                  # layer -> [(frame, dB)] bus automation
OFF = -90.0
def gate(segments, ramps):
    """segments [a, b): full inside, silent outside, `ramps[(a, 'in')]` / `ramps[(b, 'out')]` frames (default 3, 0 at frame 0)."""
    keys = [] if segments[0][0] == 0 else [(0, OFF)]
    for a, b in segments:
        fin = ramps.get((a, 'in'), 0 if a == 0 else 3); fout = ramps.get((b, 'out'), 3)
        keys += [(a, OFF if fin else 0), (a + fin, 0), (b - fout, 0), (b, OFF)]
    return keys
def dip(keys, spans):
    """Add `db` over [a, b) (1 f ramps) on top of an envelope."""
    def at(f):
        v = keys[0][1]
        for (fa, da), (fb, db) in zip(keys, keys[1:]):
            if f >= fb: v = db
            elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
        return v
    marks = {f for f, _ in keys}
    for a, b, _ in spans: marks |= {a - 1, a, b - 1, b}
    return [(f, at(f) + sum(db for a, b, db in spans if a <= f < b)) for f in sorted(marks) if 0 <= f <= TOTAL]

CUE = {c['cue']: c for c in SHEET['cues']}
def ride(keys_from, db, ramp):   # +db from `keys_from`, reached over `ramp` frames, held to the end
    return [(0, 0), (keys_from, 0), (keys_from + ramp, db), (TOTAL, db)]
ENV = {
    # beds: one looped file each (phase continues across cuts) gated over the sheet's segments, with the cue-note fades
    'BED-kitchen': dip(gate(CUE['BED-kitchen']['segments'], {(431, 'in'): 0, (942, 'out'): 6, (1228, 'in'): 6}), [(862, 942, -3)]),
    'BED-live': gate(CUE['BED-live']['segments'], {(431, 'out'): 0}),
    'BED-theatre': gate(CUE['BED-theatre']['segments'], {(942, 'in'): 6, (1228, 'out'): 6}),
}
# music: each segment starts from the file head; (fin, fout, dB) per segment
MUSIC = {'MUS-guitar': [(0, 1, -5), (0, 1, 0)], 'MUS-guitar-limping': [(0, 1, 0)], 'MUS-pizz': [(0, 1, 0), (0, 1, -2)],
         'MUS-pizz-fast': [(0, 1, 0)], 'MUS-theatre': [(8, 8, 0)], 'MUS-guitar-finale': [(0, 0, 0)]}
# cue notes: shorter ends, fades (fin, fout) and level moves in composition frames
DUR = {'B03-SH03-fizz': 18, 'B03-SH06-harp': 1366 - 1323}
FADES = {'B03-SH03-fizz': (0, 4), 'B04-SH01-scrub': (0, 8)}
RIDE = {'MUS-guitar-finale': ride(1847, 6.5, 6), 'B04-SH04-flood': ride(1847, 6.5, 6), 'B04-SH04-slurp': ride(1800, -4, 2)}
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
    if cue in ENV:
        piece(cue, layer, src, 0, TOTAL, gain, loop=True, env=ENV[cue])
        continue
    if cue in MUSIC:
        segments = c.get('segments') or [[c['frame'], c['frame'] + c['durationFrames']]]
        for (a, b), (fin, fout, db) in zip(segments, MUSIC[cue]):
            piece(f'{cue}@{a}', layer, src, a, b - a, gain + db, fin=fin, fout=fout, loop=bool(c.get('loop')), env=RIDE.get(cue))
        continue
    fdur = probe(src)
    dur = DUR.get(cue, c['durationFrames'])
    fin, fout = FADES.get(cue, (0, 2 if dur / FPS < fdur - 0.03 else 0))
    piece(cue, layer, src, c['frame'], min(dur, TOTAL - c['frame']), gain, fin=fin, fout=fout, env=RIDE.get(cue))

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
open('out/logs/ep53-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep53-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep53-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice stem: the locked track as the timeline plays it (unity), padded to TOTAL ----
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-af', f'aformat=channel_layouts=stereo,aresample={SR},apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', f'{STEMS}/voice.f32' + EXT], check=True)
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
