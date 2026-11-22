#!/usr/bin/env python3
"""EDU-EP33-SHORT sound mix (Editor, W5.3 draft pass 1, 2026-11-22; scene sheet EDU-EP33-SS-R1, cue sheet scripts/edu-series/ep33/sound-cues.json, 76 placements, 2380 f at 30 fps, 48 kHz).
Places every cue at its integer G frame with ffmpeg at Ton's `volume` (linear gain on the library master) as is: no further duck, no re-set (E3: no L15 duck, no coin ting).
Writes out/stems/{voice,music,ambience,texture,accent}.wav (the cue sheet's levels.stems; dithered s16, for `python3 -I scripts/mix-levels.py scripts/edu-series/ep33/sound-cues.json`)
and public/audio/edu/EDU-EP33-SHORT-draft-stem-v1.wav (music + ambience + texture + accent baked, stereo s16; the narration is its own track and is not touched).
Per cue: trimStartSec, durationFrames (the file is cut to it; `loop` repeats the file), fades only where the sheet says (A2 10 f both ends, A1a 10 f out, S24 80 ms, M0 file fade 10 f out) plus an 8 ms de-click on a music or ambience cut. Library files are stereo and stay stereo (Ton set the volumes on them; a mono downmix measured 3.4 dB further under the voice).
Run: python3 -I scripts/edu-series/ep33/short/sound-mix.py"""
import array, json, math, os, subprocess
EXT = '.wav'
FPS, SR, TOTAL = 30, 48000, 2380
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep33/sound-cues.json'))
CUES = SHEET['cues']
NARR = 'public/narration/EDU-EP33-SHORT-narration-v1.wav'
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_lab-pizz-marimba-cadence_01.wav',
    'public/audio/bed/bed_lab-pizz-marimba_01.wav',
    'public/audio/bed/bed_noir-bass-alone_01.wav',
    'public/audio/bed/bed_noir-brisk-escalation_01.wav',
    'public/audio/bed/bed_noir-brisk-tight_01.wav',
    'public/audio/bed/bed_noir-creeping-pulse_01.wav',
    'public/audio/bed/bed_noir-pompous-build_01.wav',
    'public/audio/bed/bed_noir-sly-bright_01.wav',
    'public/audio/bed/bed_noir-sly-intro_01.wav',
    'public/audio/bed/bed_noir-thin-bass-brush_01.wav',
    'public/audio/bed/bed_noir-thin-bass-brush_02.wav',
    'public/audio/electric/electric_cctv-camera-hum-hiss_01.wav',
    'public/audio/nature/nature_morning-birds-window_01.wav',
    'public/audio/room/room_bedroom-muffled-memory_01.wav',
    'public/audio/room/room_living-afternoon-fan-birds_01.wav',
    'public/audio/room/room_night-fridge-hum_01.wav',
    'public/audio/room/room_study-hvac-clean_01.wav',
    'public/sfx/comedy/comedy_record-scratch-short_01.wav',
    'public/sfx/comedy/comedy_slide-whistle-droop_01.wav',
    'public/sfx/creature/creature_cat-paw-lick-three_01.wav',
    'public/sfx/creature/creature_cat-purr_01.wav',
    'public/sfx/creature/creature_dog-snore-two-breaths_01.wav',
    'public/sfx/electric/electric_rec-beep-flat_01.wav',
    'public/sfx/electric/electric_toggle-switch-hum_01.wav',
    'public/sfx/foley/foley_biscuit-in-pocket_01.wav',
    'public/sfx/foley/foley_ceramic-plate-rock_01.wav',
    'public/sfx/foley/foley_chalk-scratch-floor_01.wav',
    'public/sfx/foley/foley_clipboard-pen-tick_01.wav',
    'public/sfx/foley/foley_cloth-flag-flutter_01.wav',
    'public/sfx/foley/foley_cushion-rip-claws_01.wav',
    'public/sfx/foley/foley_cushion-stuffing-poof_01.wav',
    'public/sfx/foley/foley_dog-tail-thump-rug_01.wav',
    'public/sfx/foley/foley_door-latch-click-light_01.wav',
    'public/sfx/foley/foley_fish-slap-distant_01.wav',
    'public/sfx/foley/foley_fish-tail-flop_01.wav',
    'public/sfx/foley/foley_fridge-magnet-snap_01.wav',
    'public/sfx/foley/foley_front-door-bang_01.wav',
    'public/sfx/foley/foley_fur-tuft-pff_01.wav',
    'public/sfx/foley/foley_key-in-brass-lock_01.wav',
    'public/sfx/foley/foley_man-whistle-two-note_01.wav',
    'public/sfx/foley/foley_vase-base-scrape-shelf_01.wav',
    'public/sfx/foley/foley_vinyl-footsteps-four_01.wav',
    'public/sfx/foley/foley_wood-gavel-tap_01.wav',
    'public/sfx/impact/impact_ceramic-vase-smash_01.wav',
    'public/sfx/impact/impact_ceramic-vase-smash_02.wav',
    'public/sfx/mechanical/mechanical_cordless-drill-bursts_01.wav',
    'public/sfx/mechanical/mechanical_soft-clock-ticks-slow_01.wav',
    'public/sfx/stinger/stinger_muted-trumpet-dundun_01.wav',
    'public/sfx/stinger/stinger_piano-dundun_01.wav',
    'public/sfx/stinger/stinger_piano-note-soft-sustained_01.wav',
    'public/sfx/stinger/stinger_piano-tag-warm-major_01.wav',
    'public/sfx/stinger/stinger_refrain-bass-note_01.wav',
    'public/sfx/whoosh/whoosh_divider-slide-soft_01.wav',
]
assert {os.path.splitext(os.path.basename(p))[0] for p in PLACED} == {c['id'] for c in CUES}
assert all(os.path.exists(p) for p in PLACED), [p for p in PLACED if not os.path.exists(p)]
SRC = {os.path.splitext(os.path.basename(p))[0]: p for p in PLACED}
assert len(CUES) == 76 and SHEET['durationFrames'] == TOTAL
FADE = {'A2': (10, 10), 'A1a': (0, 10), 'S24': (2, 2), 'M0': (0, 10)}   # (in f, out f); S24 80 ms = 2.4 f
DECLICK = 0.008
# Mix deviation (Editor, 22 Nov 2026): S32's 33 f run past G1908 into the B07 silence (G1908-G1917, S33 note: nothing there); the tail was -27 dBFS in the gap. Cut to 20 f (ends G1908), 6 f fade; reported to Ton.
DUR = {'S32': 20}
FADE['S32'] = (0, 6)

filters, labels, inputs, log = [], {'music': [], 'ambience': [], 'texture': [], 'accent': []}, [], []
for i, c in enumerate(CUES):
    inputs += ['-i', SRC[c['id']]]
    start, dur = c['frame'], DUR.get(c['cue'], c['durationFrames'])
    span = dur / FPS
    end = min(start + dur, TOTAL)
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if c.get('trimStartSec'): chain += [f"atrim=start={c['trimStartSec']:.4f}", 'asetpts=PTS-STARTPTS']
    if c.get('loop'): chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS', f"volume={c['volume']:.4f}"]
    fin, fout = FADE.get(c['cue'], (0, 0))
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    elif c['layer'] in ('music', 'ambience'): chain += [f'afade=t=out:st={max(0, span - DECLICK):.4f}:d={DECLICK}:curve=tri']
    d = round(start * SR / FPS)
    chain += [f'adelay={d}S|{d}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[c['layer']].append(f'[c{i}]')
    log.append(f"{c['cue']:5s} G{start:5d}-{end:<5} {c['layer']:8s} vol {c['volume']:.3f} trim {c.get('trimStartSec', 0)} loop {int(bool(c.get('loop')))}")
outs = []
for layer, ls in labels.items():
    filters.append(''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}[{layer}]')
    outs.append(layer)
os.makedirs('out/stems', exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
open('out/logs/ep33-sound-filter.txt', 'w').write(';'.join(filters))
open('out/logs/ep33-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/ep33-sound-filter.txt']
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
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/stems/sum.tmp' + EXT, '-c:a', 'pcm_s16le', 'public/audio/edu/EDU-EP33-SHORT-draft-stem-v1' + EXT], check=True)
print('stems in out/stems, sound stem public/audio/edu/EDU-EP33-SHORT-draft-stem-v1.wav; placements out/logs/ep33-sound-placements.txt')
