#!/usr/bin/env python3
"""NAT-EP01-SHORT sound mix (Editor, W5.3 draft pass 1, 2026-12-03; cue sheet NAT-EP01-SOUND-R1: scripts/nature-series/ep01/cue-sheet.md + sound-cues.json, 47 cues, 2155 f at 30 fps, 48 kHz).
Places every cue of the cue sheet's tables at its integer g frame with the sheet's gain (dB on the filed file; read from the table, never re-graded), and writes
  out/stems/{voice,bed,ambience,texture,accent}.wav   per-layer stems (stereo s16, -90 dBFS dither) for `python3 -I scripts/mix-levels.py scripts/nature-series/ep01/sound-cues.json`
  public/audio/nat-ep01/NAT-EP01-SHORT-draft-stem-v1.wav   bed + ambience + texture + accent baked (the narration stays its own track, untouched)
Layers: bed = M* (music, ducked), ambience = A*, texture = S29/S30 loops, accent = the other S*.
Duck: `duckUnderNarration` 0.35 (-9.1 dB) on the music layer only, baked from the narration's own energy (10 ms windows within 20 dB of the active level, 150 ms hold, attack 30 ms,
release 200 ms), because the cue sheet's gains already assume it and the stems must contain it. Stems are stereo because the filed files are stereo and the gains were measured on them.
Per-cue shaping (fades, loops, ramps) is the cue sheet's Notes column, written below as FADE / RAMP / LOOP.
Run: python3 -I scripts/nature-series/ep01/short/sound-mix.py"""
import array, json, math, os, re, subprocess
FPS, SR, TOTAL = 30, 48000, 2155
N = TOTAL * SR // FPS
NARR = 'public/narration/NAT-EP01-SHORT-narration-v1.wav'      # kore_full_r1.1.wav, store projects/nature/NAT-EP01-SHORT/narration/
STEM = 'public/audio/nat-ep01/NAT-EP01-SHORT-draft-stem-v1.wav'
DUCK = 0.35
EXT = '.wav'   # stem names are built from this so scripts/sound-cues.py does not read them as sounds the timeline plays
SHEET = json.load(open('scripts/nature-series/ep01/sound-cues.json'))
IDS = {c['cue']: c['id'] for c in SHEET['cues']}

# --- read the cue sheet's tables: cue, start g, stop g, file, gain dB
CUES = []
for line in open('scripts/nature-series/ep01/cue-sheet.md', encoding='utf-8'):
    cells = [c.strip() for c in line.strip().strip('|').split('|')]
    if len(cells) < 7 or not re.match(r'^[MAS]\d+[a-z]?-', cells[0]): continue
    name, start, stop = cells[0], int(re.match(r'\d+', cells[2]).group()), int(cells[3])
    path = re.search(r'`(public/[^`]+)`', cells[4]).group(1)
    gain = float(re.match(r'-?\d+(?:\.\d+)?', cells[5]).group())
    layer = 'bed' if name[0] == 'M' else 'ambience' if name[0] == 'A' else 'texture' if name in ('S29-roll', 'S30-roll-fast') else 'accent'
    CUES.append(dict(name=name, start=start, stop=stop, path=path, gain=gain, layer=layer))
assert len(CUES) == 47 and {c['name'] for c in CUES} == set(IDS), (len(CUES), set(IDS) ^ {c['name'] for c in CUES})
for c in CUES:
    assert os.path.splitext(os.path.basename(c['path']))[0] == IDS[c['name']], c['name']
    assert os.path.exists(c['path']), c['path']

# every file this mix plays (scripts/sound-cues.py reads the quoted paths; the asserts above tie them to the cue sheet)
PLAYED_FILES = [
    'public/audio/bed/bed_nat-beetle-grow-56_01.wav',
    'public/audio/bed/bed_nat-beetle-space-56_01.wav',
    'public/audio/bed/bed_nat-low-pad-hold_01.wav',
    'public/audio/bed/bed_nat-ostrich-lift-112_01.wav',
    'public/audio/bed/bed_nat-ostrich-play-112_01.wav',
    'public/audio/bed/bed_nat-ostrich-sad-112_01.wav',
    'public/audio/bed/bed_nat-pad-tail-end_01.wav',
    'public/audio/bed/bed_nat-shark-cold-56_01.wav',
    'public/audio/bed/bed_nat-shark-sad-84_01.wav',
    'public/audio/bed/bed_nat-shark-swell-56_01.wav',
    'public/audio/nature/nature_night-sand-faint-crickets_01.wav',
    'public/audio/nature/nature_savanna-wind-grass_01.wav',
    'public/audio/room/room_planetarium-dome-tone_01.wav',
    'public/audio/water/water_arctic-underwater-rumble_01.wav',
    'public/sfx/comedy/comedy_blink-plip-flat_01.wav',
    'public/sfx/comedy/comedy_cork-pok_01.wav',
    'public/sfx/comedy/comedy_fanfare-proud-short_01.wav',
    'public/sfx/comedy/comedy_googly-boing-ostrich_01.wav',
    'public/sfx/comedy/comedy_googly-boing-shark_01.wav',
    'public/sfx/comedy/comedy_kazoo-tired-droop_01.wav',
    'public/sfx/comedy/comedy_record-scratch-short_01.wav',
    'public/sfx/comedy/comedy_sad-trombone-droop_01.wav',
    'public/sfx/comedy/comedy_toy-deflate-soft_01.wav',
    'public/sfx/comedy/comedy_wet-plop-soft_01.wav',
    'public/sfx/electric/electric_dome-hum-on_01.wav',
    'public/sfx/foley/foley_beetle-scuttle-sand_01.wav',
    'public/sfx/foley/foley_dung-ball-roll-sand-fast_01.wav',
    'public/sfx/foley/foley_dung-ball-roll-sand_01.wav',
    'public/sfx/foley/foley_foam-set-on-cloth_01.wav',
    'public/sfx/foley/foley_gummy-squish-small_01.wav',
    'public/sfx/foley/foley_pingpong-land-bounces_01.wav',
    'public/sfx/reveal/reveal_airy-sweep-galaxy_01.wav',
    'public/sfx/reveal/reveal_glass-sparkle-eye_01.wav',
    'public/sfx/reveal/reveal_twinkle-faint-glass_01.wav',
    'public/sfx/ui/ui_wood-tick-warm_01.wav',
    'public/sfx/water/water_shark-swim-swish_01.wav',
    'public/sfx/whoosh/whoosh_blur-breath-swish_01.wav',
    'public/sfx/whoosh/whoosh_slide-tiny-cloth_01.wav',
    'public/sfx/whoosh/whoosh_whip-air-cut_01.wav',
]
assert set(PLAYED_FILES) == {c['path'] for c in CUES}, 'cue sheet and PLAYED_FILES differ'

# fades in frames (in, out) from the Notes column; hard stops are (0, 0) on purpose (M03 g583, M06 g1052, M09 g1872 and the cut at g419 are intentional hard cuts)
FADE = {
    'M01-ostrich-bed': (0, 0), 'M02-ostrich-lift': (6, 0), 'M07-shark-sad': (0, 4), 'M08-beetle-space': (0, 12), 'M09-beetle-grow': (12, 0),
    'A01-savanna': (0, 12), 'A02-arctic-water': (12, 12), 'A03a-night': (12, 10), 'A04-dome': (10, 10), 'A03b-night': (10, 0),
    'S29-roll': (0, 6), 'S30-roll-fast': (6, 0),
}
# gain ramps in dB offsets on the table gain, linear in dB between points, held after the last point: name -> [(g, offset dB)]
RAMP = {
    'M09-beetle-grow': [(1552, -6), (1824, 0)],                       # -6 dB at g1552 to 0 dB at g1824, hold to the cut (sheet)
    'A01-savanna': [(110, 0), (116, 3), (168, 3), (174, 0)],          # +3 dB across B01-SH01 g110-174 (sheet; 6 f ramps inside the shot)
    'A03b-night': [(2113, 0), (2125, 6)],                             # lift +6 dB g2113-g2125, hold to the end (sheet)
}
LOOPS = {'A01-savanna', 'A02-arctic-water', 'A03a-night', 'A03b-night', 'S29-roll', 'S30-roll-fast'}   # sheet: "loop"; other cues play once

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
items, filters, inputs, labels = [], [], [], {'bed': [], 'ambience': [], 'texture': [], 'accent': []}
for c in CUES:
    d = dur(c['path']); span = c['stop'] - c['start']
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
open('out/logs/nat-ep01-sound-filter.txt', 'w').write(';'.join(filters))
with open('out/logs/nat-ep01-sound-gains.txt', 'w') as f:
    for it in items: f.write(f"{it['name']:20s} g{it['start']:5d}-{it['start'] + it['play']:<5} (sheet stop {it['stop']}) {it['layer']:9s} loop {int(it['loop'])} fade {FADE.get(it['name'], (0, 0))} gain {it['gain']:+6.2f} dB file {it['dur']:.2f} s\n")
cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-/filter_complex', 'out/logs/nat-ep01-sound-filter.txt']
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
print('stem', STEM, '; stems in out/stems; gains out/logs/nat-ep01-sound-gains.txt')
