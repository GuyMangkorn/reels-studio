#!/usr/bin/env python3
"""NAT-EP02-SHORT sound mix (Editor, W5.3 draft pass 1, 2026-12-04; cue sheet NAT-EP02-SOUND-R1: scripts/nature-series/ep02/cue-sheet.md + sound-cues.json, 50 cues, 2187 f at 30 fps, 48 kHz).
Places every cue of the cue sheet's tables at its integer g frame with the sheet's gain (dB on the filed file; read from the table, never re-graded), and writes
  out/stems/{voice,bed,ambience,accent}.wav   per-layer stems (stereo s16, -90 dBFS dither) for `python3 -I scripts/mix-levels.py scripts/nature-series/ep02/sound-cues.json`
  public/audio/nat-ep02/NAT-EP02-SHORT-draft-stem-v1.wav   bed + ambience + accent baked (the narration stays its own track, untouched)
Layers (from the cue sheet's `layer`): bed = M beds (music, ducked), ambience = A*, accent = every S* and the M07/M09 stingers.
Duck: `duckUnderNarration` 0.35 (-9.1 dB) on the music layer only, baked from the narration's own energy (10 ms windows within 20 dB of the active level, 150 ms hold, attack 30 ms,
release 200 ms), because the cue sheet's gains already assume it and the stems must contain it. Stems are stereo because the filed files are stereo and the gains were measured on them.
Per-cue shaping (fades, loops, ramps) is the cue sheet's Notes column, written below as FADE / RAMP / LOOP.
Run: python3 -I scripts/nature-series/ep02/short/sound-mix.py"""
import array, json, math, os, re, subprocess
FPS, SR, TOTAL = 30, 48000, 2182
N = TOTAL * SR // FPS
NARR = 'public/narration/NAT-EP02-SHORT-narration-v1.wav'      # full_r1.5_kore-leda-l19t1.wav (L19 R1.3 wording, take t1), store projects/nature/NAT-EP02-SHORT/narration/
STEM = 'public/audio/nat-ep02/NAT-EP02-SHORT-draft-stem-v1.wav'
DUCK = 0.35
EXT = '.wav'   # stem names are built from this so scripts/sound-cues.py does not read them as sounds the timeline plays
SHEET = json.load(open('scripts/nature-series/ep02/sound-cues.json'))

# --- cues from the sheet's json twin (the same frames, files and gains as the cue-sheet.md tables; the asserts tie it to the 32 files below)
CUES = [dict(name=c['cue'], start=c['frame'], stop=c.get('stopFrame'), path=c['file'], gain=c['gainDb'], layer=c['layer']) for c in SHEET['cues']]
assert len(CUES) == 50
for c in CUES: assert os.path.exists(c['path']), c['path']

# every file this mix plays (scripts/sound-cues.py reads the quoted paths; the assert ties them to the cue sheet)
PLAYED_FILES = [
    'public/audio/bed/bed_nat-wombat-bright-100_01.wav',
    'public/audio/bed/bed_nat-wombat-mid-100_01.wav',
    'public/audio/bed/bed_nat-wombat-pluck-90_01.wav',
    'public/audio/bed/bed_nat-wombat-proud-100_01.wav',
    'public/audio/bed/bed_nat-wombat-theme-100_01.wav',
    'public/audio/bed/bed_nat-wombat-tuba-hold_01.wav',
    'public/audio/nature/nature_rock-ledge-day-wind_01.wav',
    'public/audio/nature/nature_wombat-burrow-dusk-breeze_01.wav',
    'public/audio/stinger/stinger_button-sting-glass_02.wav',
    'public/audio/stinger/stinger_fanfare-mini-cheeky_01.wav',
    'public/sfx/comedy/comedy_cork-pok_01.wav',
    'public/sfx/comedy/comedy_googly-boing-ostrich_01.wav',
    'public/sfx/comedy/comedy_rubber-squeeze-soft_01.wav',
    'public/sfx/comedy/comedy_rubber-squish-soft_01.wav',
    'public/sfx/comedy/comedy_scratch-womp-deflate_01.wav',
    'public/sfx/comedy/comedy_tick-counter-riser_01.wav',
    'public/sfx/foley/foley_clay-crackle-tok_01.wav',
    'public/sfx/foley/foley_clay-thud-soft_01.wav',
    'public/sfx/foley/foley_dice-clack-wood_01.wav',
    'public/sfx/foley/foley_dirt-sprinkle-leaves_01.wav',
    'public/sfx/foley/foley_log-tok-dull_01.wav',
    'public/sfx/foley/foley_stone-tok-bright_01.wav',
    'public/sfx/foley/foley_tape-pull-short_01.wav',
    'public/sfx/foley/foley_tape-snap-end_01.wav',
    'public/sfx/foley/foley_tape-unroll-zip_01.wav',
    'public/sfx/foley/foley_wood-tok-small_01.wav',
    'public/sfx/foley/foley_zip-flip-short_01.wav',
    'public/sfx/nature/nature_far-bird-soft-whistle_01.wav',
    'public/sfx/reveal/reveal_glass-ting-small_01.wav',
    'public/sfx/water/water_drip-tiny-plink_01.wav',
    'public/sfx/whoosh/whoosh_whip-air-cut_01.wav',
    'public/sfx/whoosh/whoosh_whip-fast-late_01.wav',
]
assert set(PLAYED_FILES) == {c['path'] for c in CUES}, 'cue sheet and PLAYED_FILES differ'

# fades in frames (in, out) from the Notes column: 4 f unless the sheet says otherwise; hard stops M06 g1702 (2 f) and the M01 whip g426 are on purpose
FADE = {
    'M01-theme': (0, 4), 'M02-pluck': (6, 4), 'M03-proud': (0, 4), 'M04-tuba-hold': (3, 4), 'M05-pluck-return': (0, 4), 'M06-mid': (0, 2), 'M08-bright': (0, 4),
    'A01-burrow': (0, 12), 'A01b-burrow': (12, 12), 'A02-rock': (12, 12), 'A01c-burrow': (12, 0),
}
# gain ramps in dB offsets on the table gain: name -> [(g, offset dB)] (linear in dB, held after the last point)
RAMP = {
    'M03-proud': [(908, 0), (909, -3)],     # sheet M04 note: Editor steps the proud bed -3 dB from g909 so the pair stays >= 15 dV
}
for _c in SHEET['cues']:                    # Ton's EP08b dips (sound-cues.json `ramp`: [[g, offset dB], ...]) override the defaults above
    if 'ramp' in _c: RAMP[_c['cue']] = [tuple(p) for p in _c['ramp']]
LOOPS = {'A01-burrow', 'A01b-burrow', 'A02-rock', 'A01c-burrow'}   # sheet: "loop"; every other cue plays once

def dur(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)

def decode_mono(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True)
    a = array.array('h'); a.frombytes(r.stdout[:len(r.stdout) // 2 * 2]); return a

# --- duck envelope from the narration (stereo f32le control signal, 1.0 = no duck)
voice = decode_mono(NARR)
W = SR // 100
e = [sum(v * v for v in voice[i * W:(i + 1) * W]) / W / (32768 ** 2) for i in range(len(voice) // W)]
pk = max(e); act = [x for x in e if x > pk * 1e-3]
thr = sum(act) / len(act) * 1e-2                                   # 20 dB under the active mean power
speaking = [x > thr for x in e]
hold, held, state = 15, 0, []
for s in speaking:
    held = hold if s else max(0, held - 1); state.append(1.0 if held else 0.0)
env, y = [], 0.0
for s in state:
    tau = 0.030 if s > y else 0.200; y += (s - y) * (1 - math.exp(-0.01 / tau)); env.append(1 - (1 - DUCK) * y)
env += [1.0] * (TOTAL * 100 // FPS + 100 - len(env))
ctl = array.array('f')
for i in range(N):
    f = i / W; k = int(f); a = env[k]; b = env[min(k + 1, len(env) - 1)]; v = a + (b - a) * (f - k)
    ctl.append(v); ctl.append(v)
os.makedirs('out/stems', exist_ok=True); os.makedirs('out/logs', exist_ok=True); os.makedirs(os.path.dirname(STEM), exist_ok=True)
open('out/stems/duck.f32', 'wb').write(ctl.tobytes())

# --- one filter chain per cue
items, filters, inputs, labels = [], [], [], {'bed': [], 'ambience': [], 'accent': []}
for c in CUES:
    d = dur(c['path']); span = (c['stop'] or c['start'] + math.ceil(d * FPS)) - c['start']
    loop = c['name'] in LOOPS
    play = span if loop else min(span, math.ceil(d * FPS))
    if not loop and span > d * FPS + 6: print(f"note: {c['name']} file {d * FPS:.0f} f is shorter than its span {span} f; plays once and ends early")
    if loop and d * FPS >= span: loop = False
    items.append(dict(c, dur=d, play=play, loop=loop))
for i, it in enumerate(items):
    inputs += ['-i', it['path']]
    span = it['play'] / FPS
    chain = ['aformat=channel_layouts=stereo', f'aresample={SR}']
    if it['loop']: chain += ['aloop=loop=-1:size=2147483647']
    chain += [f'atrim=end={span:.5f}', 'asetpts=PTS-STARTPTS']
    if it['name'] in RAMP:
        pts = [((f - it['start']) / FPS, it['gain'] + off) for f, off in RAMP[it['name']]]
        expr = str(pts[-1][1])
        for (t0, g0), (t1, g1) in reversed(list(zip(pts, pts[1:]))):
            expr = f'if(lt(t,{t1:.5f}),{g0:.4f}+({g1:.4f}-{g0:.4f})*clip((t-{t0:.5f})/{t1 - t0:.5f},0,1),{expr})'
        expr = f'if(lt(t,{pts[0][0]:.5f}),{pts[0][1]:.4f},{expr})'
        chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
    else:
        chain += [f"volume={it['gain']:.3f}dB"]
    fin, fout = FADE.get(it['name'], (0, 0))
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}:curve=tri']
    if fout: chain += [f'afade=t=out:st={max(0, span - fout / FPS):.4f}:d={fout / FPS:.4f}:curve=tri']
    dl = round(it['start'] * SR / FPS)
    chain += [f'adelay={dl}S|{dl}S', f'apad=whole_len={N}', f'atrim=end_sample={N}']
    filters.append(f'[{i}:a]' + ','.join(chain) + f'[c{i}]')
    labels[it['layer']].append(f'[c{i}]')
nin = len(items)
inputs += ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', 'out/stems/duck.f32']
outs = []
for layer, ls in labels.items():
    mix = ''.join(ls) + f'amix=inputs={len(ls)}:normalize=0:duration=longest,atrim=end_sample={N}'
    if layer == 'bed': mix += f',aformat=channel_layouts=stereo[bedpre];[bedpre][{nin}:a]amultiply[{layer}]'
    else: mix += f'[{layer}]'
    filters.append(mix); outs.append(layer)
open('out/logs/nat-ep02-sound-filter.txt', 'w').write(';'.join(filters))
with open('out/logs/nat-ep02-sound-gains.txt', 'w') as f:
    for it in items: f.write(f"{it['name']:20s} g{it['start']:5d}-{it['start'] + it['play']:<5} (sheet stop {it['stop']}) {it['layer']:9s} loop {int(it['loop'])} fade {FADE.get(it['name'], (0, 0))} gain {it['gain']:+6.2f} dB file {it['dur']:.2f} s\n")
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/nat-ep02-sound-filter.txt']
for layer in outs: cmd += ['-map', f'[{layer}]', '-c:a', 'pcm_f32le', '-ar', str(SR), f'out/stems/{layer}.f32{EXT}']
subprocess.run(cmd, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', NARR, '-af', f'aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0,apad=whole_len={N},atrim=end_sample={N}', '-c:a', 'pcm_f32le', '-ar', str(SR), f'out/stems/voice.f32{EXT}'], check=True)
def dither(src, dst):   # stems only: -90 dBFS noise keeps ebur128 from seeing all-zero 400 ms windows
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-f', 'lavfi', '-i', f'anoisesrc=a=0.00003:c=white:r={SR}:d={TOTAL / FPS}', '-filter_complex',
                    f'[1:a]aformat=channel_layouts=stereo[n];[0:a][n]amix=inputs=2:normalize=0:duration=first,atrim=end_sample={N}[a]', '-map', '[a]', '-c:a', 'pcm_s16le', dst], check=True)
for layer in outs + ['voice']: dither(f'out/stems/{layer}.f32{EXT}', f'out/stems/{layer}{EXT}')
mixin = ''.join(f'[{k}:a]' for k in range(len(outs)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f'out/stems/{l}.f32{EXT}'] for l in outs), []) + ['-filter_complex', f'{mixin}amix=inputs={len(outs)}:normalize=0:duration=longest[a]', '-map', '[a]', '-c:a', 'pcm_f32le', f'out/stems/sum.f32{EXT}'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'out/stems/sum.f32{EXT}', '-c:a', 'pcm_s16le', STEM], check=True)
def peak(*files):
    fl = sum((['-i', f] for f in files), [])
    flt = ''.join(f'[{k}:a]' for k in range(len(files))) + f'amix=inputs={len(files)}:normalize=0:duration=longest,astats=measure_overall=Peak_level'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats'] + fl + ['-filter_complex', flt, '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [l for l in r.splitlines() if 'Peak level dB' in l][-1].strip()
print('sound stem (no voice):', peak(f'out/stems/sum.f32{EXT}'))
print('voice + sound sum:', peak(f'out/stems/sum.f32{EXT}', f'out/stems/voice.f32{EXT}'))
print('stem', STEM, '; stems in out/stems; gains out/logs/nat-ep02-sound-gains.txt')
