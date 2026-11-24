#!/usr/bin/env python3
"""EDU-EP44-SHORT sound mix (Editor, W5.3 draft cut 1, 2026-11-24; scene sheet EDU-EP44-SCENE-R1, cue sheet scripts/edu-series/ep44/sound-cues.json, 42 cues = 78 placements,
1752 f at 30 fps, 48 kHz). Voice: out/ep44/voice/ep44-voice-track-x0.95.wav (VOICE-R1) with the loudspeaker (PA) treatment on MC L00 and L13.
Places each placement at its integer composition frame at Ton's `gainDb` plus the Editor moves in the cue notes and the per-layer tuning below (LAYER_DB, ENV, BUS: set by
measurement with python3 -I scripts/mix-levels.py scripts/edu-series/ep44/sound-cues.json). Writes
  out/ep44/stems/{voice,bed,texture,accent}.wav       (levels.stems; dithered s16)
  public/narration/EDU-EP44-SHORT-narration-v1.wav    (the voice with the PA treatment, mono 48 kHz s16)
  public/audio/edu/EDU-EP44-SHORT-draft-stem-v1.wav   (bed + texture + accent baked, stereo s16)
Run: python3 -I scripts/edu-series/ep44/short/sound-mix.py"""
import json, os, subprocess
EXT = '.wav'   # file names below are built with EXT so that scripts/sound-cues.py reads only the placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 1752
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep44/sound-cues.json'))
VOICE = 'out/ep44/voice/ep44-voice-track-x0.95' + EXT
NARR = 'public/narration/EDU-EP44-SHORT-narration-v1' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP44-SHORT-draft-stem-v1' + EXT
STEMS = 'out/ep44/stems'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/comedy/comedy_ukulele-marimba-tag_01.wav',
    'public/audio/comedy/comedy_luk-thung-brass-loop-124_01.wav',
    'public/audio/comedy/comedy_luk-thung-brass-loop-62_01.wav',
    'public/audio/crowd/crowd_fair-walla-bed_01.wav',
    'public/sfx/crowd/crowd_child-giggle-far_01.wav',
    'public/sfx/crowd/crowd_fair-cheer-warm_01.wav',
    'public/sfx/crowd/crowd_fair-chuckle-warm_01.wav',
    'public/audio/stinger/stinger_marimba-soft-button_01.wav',
    'public/audio/vehicle/vehicle_scooter-110cc-pull-away_01.wav',
    'public/sfx/comedy/comedy_airhorn-blip-small_01.wav',
    'public/sfx/comedy/comedy_droop-plink_01.wav',
    'public/sfx/comedy/comedy_droop-plink_02.wav',
    'public/sfx/comedy/comedy_droop-plink_03.wav',
    'public/sfx/comedy/comedy_horn-wah-falling_01.wav',
    'public/sfx/comedy/comedy_tss-fizz-bigger_02.wav',
    'public/sfx/comedy/comedy_tss-fizz-small_01.wav',
    'public/sfx/comedy/comedy_wobble-boing-tiny_01.wav',
    'public/sfx/foley/foley_canopy-flutter-soft_01.wav',
    'public/sfx/foley/foley_crate-cans-down_01.wav',
    'public/sfx/foley/foley_crate-cans-thump_02.wav',
    'public/sfx/foley/foley_fan-flap-quick_01.wav',
    'public/sfx/foley/foley_fan-flap-quick_02.wav',
    'public/sfx/foley/foley_fork-press-raw-meat_01.wav',
    'public/sfx/foley/foley_fork-squish-tender_01.wav',
    'public/sfx/foley/foley_fruit-chomp-cartoon_01.wav',
    'public/sfx/foley/foley_gas-burner-whoomph-simmer_01.wav',
    'public/sfx/foley/foley_gel-snip-tiny_01.wav',
    'public/sfx/foley/foley_gel-snip-tiny_02.wav',
    'public/sfx/foley/foley_pineapple-crunch-big_01.wav',
    'public/sfx/foley/foley_pineapple-crunch-crisp_01.wav',
    'public/sfx/foley/foley_pineapple-crunch-crisp_02.wav',
    'public/sfx/foley/foley_pineapple-crunch-soft_01.wav',
    'public/sfx/foley/foley_pineapple-crunch-soft_02.wav',
    'public/sfx/foley/foley_salt-pinch-saucer_01.wav',
    'public/sfx/foley/foley_salt-pinch-saucer_02.wav',
    'public/sfx/mechanical/mechanical_tick-riser-comic_01.wav',
    'public/sfx/pluck/pluck_phin-two-note-sly_01.wav',
    'public/sfx/ui/ui_hand-bell-pa-ring_01.wav',
    'public/sfx/ui/ui_triangle-ding-bright_02.wav',
    'public/sfx/ui/ui_triangle-ding-sweet_01.wav',
    'public/sfx/water/water_sour-drip-plink_01.wav',
]
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert SHEET['durationFrames'] == TOTAL and SHEET['cueCount'] == 42 and {c['id'] for c in SHEET['cues']} <= set(SRC)

# ---- PA treatment (MC L00 and L13; voice-track-measure line edges 2.08-4.17 s and 43.77-46.70 s) ----
PA_WINDOWS = [(2.04, 4.30), (43.73, 46.86)]   # s: line edges with 40 ms before and the 90 ms slap tail after (next lines start 4.43 and 46.96)
PA_CHAIN = 'highpass=f=380,lowpass=f=3300,volume=9dB,asoftclip=type=tanh:threshold=0.5,aecho=in_gain=1:out_gain=0.8:delays=90:decays=0.38,volume=%s'   # band-limit, drive into a soft clip (slight distortion), ~90 ms slap
PA_GAIN_DB = -2.0   # measured: the PA lines then read -15.8 LUFS, as the other character lines (-15.7)

# ---- gain tuning (dB), by measurement; every layer on top of Ton's starting gainDb ----
LAYER_DB = {'bed': 0.0, 'texture': 0.0, 'accent': 0.0}
ADJ = {'SC31': 5.0, 'SC35': 4.5, 'SC42-button': 4.5}   # cue -> extra dB: hero hits measured against the voice (bell and wah levels.checks peak -6..3 dV; button warn)
# Per-cue envelopes in absolute frames [(frame, dB re the cue's level)], linear in dB, held at both ends.
ENV = {
    'SC01': [(48, 0), (60, 2), (130, 2), (136, 0), (225, 0), (231, -8), (289, -8), (295, 0), (402, 0), (408, -8), (551, -8), (557, 0),
             (899, 0), (905, -24), (1024, -24), (1030, 0), (1400, 0), (1406, -8), (1510, -8), (1516, 0)],
    'SC06-1 start': [(204, 0), (207, -10), (289, -10), (292, 0)],
    'SC32': [(1157, 0), (1166, -12)],
}
# Bus automation (absolute frames, dB) on the layer stems: music/ambience and foley duck under the lines that must be understood.
BUS = {'bed': [(0, 0), (1018, 0), (1024, 3), (1310, 3), (1316, 3)], 'texture': [], 'accent': []}
# Pieces: (cue, start frame, end frame, fade-in frames, fade-out frames) where the note moves the cue off durationFrames.
OVERRIDE = {
    # SC02 plays its own 21 frames (file has its own 60 ms in / 220 ms out fades); no override
    'SC06-1 start': dict(end=408, fout=3), 'SC06-2 duck': None, 'SC06-3 up': None,   # one continuous piece 108-408 (states 1-3), out at the B02-SH03 insert
    'SC06-5 return': dict(end=721, fout=6),                        # state 5 to the half-tempo swap (6-frame crossfade)
    'SC06-6 half': dict(end=815, fin=6, fout=3),
    'SC06-7 snap': dict(end=893, fout=3),                          # state 7, stop at 893 with a 3-frame fade (was 905: the 400 ms meter window held the loop into B03 bed check, 24.3 dB)
    'SC06-8 out': None,
    'SC01': dict(dur=TOTAL, loop=True, fout=6),   # 6-frame (200 ms) fade-out so the clip ends on silence (A_fade has endFadeSec 0): no hard cut, replay end->start has no step,
    'SC41': dict(pan=(1572, 1733, -0.6, 1.0)),
}

def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

filters, inputs, labels, log = [], [], {'bed': [], 'texture': [], 'accent': []}, []
def piece(cue, layer, src, start, dur, gain_db, fin=0, fout=0, loop=False, env=None, pan=None):
    i = len(inputs) // 2
    inputs.extend(['-i', src])
    span = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    if pan:
        a, b, p0, p1 = pan   # equal-power pan, linear in frames from p0 to p1 (-1 left, +1 right)
        pe = f'({p0}+({p1}-({p0}))*clip((t*{FPS}+{start}-{a})/{b - a},0,1))'
        th = f'((1+{pe})*0.7853982)'
        chain += ['pan=mono|c0=0.5*c0+0.5*c1', 'asplit=2[m1][m2]']
        # handled below: two volume branches merged
    expr = f'{gain_db}'
    if env:
        base = env[0][1]
        expr += f'+({base})'
        for k in range(1, len(env)):
            fa, da = env[k - 1]; fb, db = env[k]
            expr += f'+({db - da})*clip((t+{start / FPS:.5f}-{fb / FPS:.5f}+{(fb - fa) / FPS:.5f})/{(fb - fa) / FPS:.5f},0,1)'
        # env points are absolute frames: t is cue-local seconds, so shift by the piece start
    if pan:
        g = f"pow(10,({expr})/20)"
        filters.append(f'[{i}:a]' + ','.join(chain[:-1]) + f',pan=mono|c0=0.5*c0+0.5*c1,asplit=2[l{i}][r{i}]')
        filters.append(f"[l{i}]volume='{g}*cos({th})*1.4142':eval=frame[lv{i}]")
        filters.append(f"[r{i}]volume='{g}*sin({th})*1.4142':eval=frame[rv{i}]")
        tail = []
        if fin: tail += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
        if fout: tail += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
        d = round(start * SR / FPS)
        tail += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
        filters.append(f'[lv{i}][rv{i}]amerge=inputs=2,' + ','.join(tail) + f'[c{i}]')
    else:
        chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
        if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
        if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
        d = round(start * SR / FPS)
        chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
        filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[layer].append(f'[c{i}]')
    log.append(f'{cue:14s} f{start:5d}-{min(start + dur, TOTAL):<5} {layer:8s} {gain_db:+.1f} dB dur {dur} fade {fin}/{fout}{" loop" if loop else ""}{" pan" if pan else ""}')

for c in SHEET['cues']:
    cue = c['cue']
    ov = OVERRIDE.get(cue, {})
    if ov is None: continue
    src = SRC[c['id']]
    start = c['frame']
    dur = ov.get('dur') or (ov['end'] - start if 'end' in ov else c.get('durationFrames'))
    assert dur, cue
    layer = c['layer']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0)
    fdur = probe(src)
    loop = ov.get('loop', dur / FPS > fdur + 0.02 and layer == 'bed')
    fin = ov.get('fin', 0); fout = ov.get('fout')
    if fout is None: fout = 0
    if fout == 0 and not loop and layer != 'bed' and dur / FPS < fdur - 0.03: fout = 2   # cut inside the file: 2-frame de-click
    if fout == 0 and layer != 'bed' and dur / FPS >= fdur - 0.03 and cue not in ('SC41',): pass
    piece(cue, layer, src, start, dur, gain, fin=fin, fout=fout, loop=loop, env=ENV.get(cue), pan=ov.get('pan'))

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
open('out/logs/ep44-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep44-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep44-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'{STEMS}/{layer}.f32' + EXT]
subprocess.run(cmd, check=True)

# ---- voice with the PA treatment ----
gate = '+'.join(f'clip((t-{a:.3f})/0.015,0,1)*clip(({b:.3f}-t)/0.02,0,1)' for a, b in PA_WINDOWS)
vf = (f"[0:a]aformat=channel_layouts=mono,asplit=2[d][p];[d]volume='1-min(1,{gate})':eval=frame[dry];"
      f"[p]{PA_CHAIN % (str(PA_GAIN_DB) + 'dB')},volume='min(1,{gate})':eval=frame[pa];"
      f"[dry][pa]amix=inputs=2:normalize=0:duration=first,apad=whole_len={N},atrim=end_sample={N},alimiter=limit=0.89:level=disabled[v]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VOICE, '-filter_complex', vf, '-map', '[v]', '-ar', str(SR), '-c:a', 'pcm_s16le', NARR], check=True)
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
print('sound stem (no voice):', peak(f'{STEMS}/sum.tmp' + EXT))
print('voice + sound sum:', peak(f'{STEMS}/sum.tmp' + EXT, f'{STEMS}/voice.f32' + EXT))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{STEMS}/sum.tmp' + EXT, '-c:a', 'pcm_s16le', STEM_OUT], check=True)
print('stems in', STEMS, '; narration', NARR, '; sound stem', STEM_OUT, '; placements out/logs/ep44-sound-placements.txt')
