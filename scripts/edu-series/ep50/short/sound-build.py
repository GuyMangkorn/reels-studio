"""EDU-EP50-SHORT: build, process and file the picked takes into the shared sound library (W5.2s record).

Run with the audio-studio venv (numpy, soundfile, the server's post functions); no model is loaded:
  /Users/mangkornkatawong/Developer/audio-studio-mcp/.venv/bin/python -I scripts/edu-series/ep50/short/sound-build.py
Sources are the raw takes in $REELS_STORE/library/sound/_raw/ep50_*. IDs already filed are skipped (never overwritten).
"""
import asyncio, json, os, subprocess, sys

import numpy as np
import soundfile as sf

STORE = os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore')
LIB = os.path.join(STORE, 'library', 'sound')
RAW = os.path.join(LIB, '_raw')
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))
os.environ['AUDIO_STUDIO_OUTPUT_DIR'] = RAW
sys.path.insert(0, os.path.expanduser('~/Developer/audio-studio-mcp/src'))
from audio_studio_mcp import server  # noqa: E402

SR = 44100
FPS = 30
used = []


def take(name, start=0.0, end=None, ratio=1.0, glide=None, gain=0.0, fin=3, fout=15, hp=0):
    """A stretch of one raw take (seconds on the source), resampled by `ratio` (<1 is lower and longer)."""
    x, sr = sf.read(os.path.join(RAW, f'ep50_{name}.wav'), always_2d=True)
    assert sr == SR
    used.append(f'ep50_{name}.wav {start}-{end} x{ratio}')
    x = x[int(start * sr): None if end is None else int(end * sr)]
    if hp:
        F = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / sr)
        F *= np.clip(f / hp, 0, 1)[:, None] ** 2
        x = np.fft.irfft(F, n=len(x), axis=0)
    if ratio != 1.0 or glide:
        a, b = glide or (ratio, ratio)
        pos, p = [], 0.0
        while p < len(x) - 1:
            pos.append(p)
            p += a + (b - a) * p / len(x)
        pos = np.array(pos)
        x = np.stack([np.interp(pos, np.arange(len(x)), x[:, c]) for c in range(x.shape[1])], 1)
    return env(x * 10 ** (gain / 20), fin, fout)


def env(x, fin=0, fout=0):
    x = x.copy()
    for ms, tail in ((fin, False), (fout, True)):
        n = min(len(x), int(ms / 1000 * SR))
        if n:
            r = np.linspace(0, 1, n)[:, None]
            if tail: x[-n:] *= r[::-1]
            else: x[:n] *= r
    return x


def ramp(x, from_db, over):
    n = int(over * SR)
    g = np.ones(len(x))
    g[:n] = 10 ** (np.linspace(from_db, 0, n) / 20)[:len(g[:n])]
    return x * g[:, None]


def norm(x, db=0.0):
    return x / np.abs(x).max() * 10 ** (db / 20)


def place(length, *items):
    """items: (offset seconds, clip). Mix into a buffer of `length` seconds."""
    out = np.zeros((int(round(length * SR)), 2))
    for at, clip in items:
        i = int(round(at * SR)); n = min(len(clip), len(out) - i)
        out[i:i + n] += clip[:n]
    return out


def fixed(x, seconds, fout=15):
    return env(place(seconds, (0, x)), 0, fout)


def wah():
    notes = [(0, 294, 0.72), (23, 277, 0.72), (46, 262, 1.17), (83, 247, 0.70)]  # frames after cue start, Hz, seconds
    parts = []
    for i, (fr, hz, sec) in enumerate(notes):
        r = hz / 450
        clip = take('trombone-wah_v3', 0.05, 1.37, r, glide=(r, r * 0.90) if i == 3 else None, fin=10, fout=60)
        parts.append((fr / FPS, fixed(clip, sec, 70)))
    return place(104 / FPS, *parts)


def ticks():
    picks = [1, 2, 3, 4, 1, 2, 3]
    return place(0.85, *[(i * 3.5 / FPS, norm(take(f'glass-tick_v{v}', 0, 0.14, 1.0 + 0.032 * i), -2 if i % 2 else 0))
                         for i, v in enumerate(picks)])


def steps():
    g = [norm(take('bark-scratch_v1', 0.0, 0.11)), norm(take('bark-scratch_v1', 0.13, 0.30), -2),
         norm(take('bark-scratch_v1', 0.0, 0.11, 1.12), -1), norm(take('bark-scratch_v1', 0.13, 0.30, 0.9), -3)]
    return place(1.4, *[(i * 12 / FPS, c) for i, c in enumerate(g)])


# id: (type, category, builder, loop, description, tags)
SOUNDS = {
    'nature_rainforest-morning-branch_01': ('ambience', 'nature', lambda: take('bed-rainforest_v1', 0.2, 31.7, fin=0, fout=0), True,
        'Close rainforest morning: mid-distance small birds, insect chirr, light leaf breeze; generic, not a field recording', 'ambience rainforest birds insects morning loop'),
    'nature_rainforest-insects-only_01': ('ambience', 'nature', lambda: take('bed-insects_v1', 0.15, 9.35, fin=0, fout=0), True,
        'Quiet rainforest insect chirr only, no birds', 'ambience rainforest insects quiet loop'),
    'comedy_buzz-riser-nasal_01': ('sfx', 'comedy', lambda: take('riser-buzz_v1', 0, 71 / FPS, fout=6), False,
        'Comic thin nasal synth buzz rising in pitch and level, cut dry at the peak, 2.37 s', 'riser buzz synth comic rising colour'),
    'comedy_buzz-riser-nasal-low_01': ('sfx', 'comedy', lambda: ramp(take('riser-buzz_v3', 2.82 - 2.7 * 0.8, 2.82, 0.8, fin=120, fout=6), -9, 2.0), False,
        'Low version of the nasal synth buzz riser, 2.7 s, peaks at the end', 'riser buzz synth comic rising low'),
    'foley_eye-swivel-click-wet_01': ('sfx', 'foley', lambda: take('eye-click_v2', 0.005, 0.115, fin=1, fout=20), False,
        'One tiny wet click, 0.11 s (lizard turret eye)', 'click wet eye tiny chameleon'),
    'foley_eye-click-leaf-flex_01': ('sfx', 'foley', lambda: place(0.5, (0, norm(take('eye-click_v2', 0.005, 0.115, fin=1, fout=20))),
        (0.08, norm(take('leaf-flex_v1', 0.06, 0.48, fin=30, fout=90), -5))), False,
        'Tiny wet click then one glossy leaf flex, 0.5 s', 'click eye leaf flex rustle'),
    'foley_eye-click-pair-heavy_01': ('sfx', 'foley', lambda: place(0.36, *[(t, take('eye-click_v2', 0.005, 0.115, 0.72, fin=1, fout=25)) for t in (0, 6 / FPS)]), False,
        'Two lower, heavier wet clicks 0.2 s apart', 'click wet eye heavy pair'),
    'comedy_marimba-band-sneaky-bar_01': ('music', 'comedy', lambda: take('band_v4', 0.06, 0.06 + 62 / FPS, fin=2, fout=25), False,
        'Cheeky marimba comedy band entry, plucked bass and woodblock, about 104 bpm, 2.07 s', 'music marimba band comedy sneaky'),
    'foley_balloon-puff-small_01': ('sfx', 'foley', lambda: take('puff_v3', 0, 0.14, 0.72, fin=2, fout=40), False,
        'One short soft round air puff, 0.19 s', 'puff air balloon throat small'),
    'comedy_marimba-tiptoe_01': ('music', 'comedy', lambda: take('tiptoe_v1', 0, 129 / FPS, fin=2, fout=90), False,
        'Sparse two-note marimba tiptoe, sneaky, 4.3 s', 'music marimba tiptoe sneaky'),
    'impact_bass-pizz-bark-scrape_01': ('sfx', 'impact', lambda: place(0.52, (0, norm(take('grip-thud_v3', 0.09, 0.61, fout=140))),
        (0.04, norm(take('bark-scratch_v1', 0.0, 0.40, 0.8, fin=5, fout=80), -9))), False,
        'Heavy bass pizzicato thud with a short dry bark scrape, 0.5 s', 'thud pizzicato bass bark grip landing'),
    'impact_bass-pizz-step_01': ('sfx', 'impact', lambda: take('grip-thud_v3', 0.09, 0.47, fout=120), False,
        'The bass pizzicato thud without the scrape, 0.38 s (a heavy step)', 'thud pizzicato bass step'),
    'foley_green-branch-creak-dip_01': ('sfx', 'foley', lambda: take('branch-creak_v3', 0.50, 1.12, fin=40, fout=60), False,
        'Soft green branch creak that builds as it dips, 0.62 s', 'creak branch green bend dip'),
    'comedy_bassoon-low-smug_01': ('music', 'comedy', lambda: take('bassoon_v1', 0.2, 0.2 + 111 / FPS * 0.7, 0.7, fin=150, fout=200), False,
        'One low smug bassoon note, about D3, 3.7 s', 'bassoon low note smug comedy'),
    'creature_throat-swell-leather_01': ('sfx', 'creature', lambda: take('throat-swell_v3', 0.65, 1.12, fin=110, fout=60), False,
        'Low soft leathery throat swell, 0.47 s', 'throat swell leather creature display'),
    'comedy_tuba-bwomp-bend_01': ('sfx', 'comedy', lambda: take('tuba-bwomp_v2', 0.04, 0.60, glide=(1.0, 0.78), fin=4, fout=90), False,
        'Muted tuba bwomp bent downward, about 0.6 s', 'tuba bwomp bend reveal comic'),
    'foley_balloon-puff-deep_01': ('sfx', 'foley', lambda: place(0.36, (0, norm(take('puff-deep_v1', 0.1, 0.45, fin=15, fout=90))),
        (0.02, norm(take('puff_v3', 0, 0.14, 0.5, fout=60), -6))), False,
        'Deep soft air puff of a big balloon, 0.36 s', 'puff deep air balloon throat'),
    'stinger_standoff-brass-woodblock_01': ('sfx', 'stinger', lambda: take('standoff-sting_v3', 0.045, 1.245, fout=60), False,
        'Western-showdown parody: brass chords with a knock, 1.2 s', 'sting brass standoff western parody'),
    'foley_balloon-puff-pair-tiny_01': ('sfx', 'foley', lambda: place(0.4, (0, take('puff_v3', 0, 0.12, 0.95, fin=2, fout=40)),
        (6 / FPS, take('puff_v3', 0, 0.12, 1.08, gain=-2, fin=2, fout=40))), False,
        'Two small air puffs 0.2 s apart', 'puff air small pair'),
    'bed_glass-pad-sustain_01': ('music', 'bed', lambda: take('glass-pad2_v1', 0.1, 0.1 + 332 / FPS, fin=300, fout=400), False,
        'Soft glassy sustained pad, 11.07 s, steady chord', 'pad glass sustained calm diagram'),
    'reveal_crystal-bell-ding_01': ('sfx', 'reveal', lambda: take('crystal-chime_v1', 0.018, 1.02, fin=1, fout=250), False,
        'Small clean glass bell ding with a ring, 1.0 s', 'chime crystal bell wow reveal'),
    'reveal_glass-shimmer-rise-short_01': ('sfx', 'reveal', lambda: take('shimmer-rise_v1', 0.15, 0.82, fin=30, fout=80), False,
        'Soft glass shimmer rising, 0.67 s', 'shimmer rise glass light ray'),
    'ui_glass-tick-seven-step_01': ('sfx', 'ui', ticks, False,
        'Seven quick light glass ticks, slightly rising, over 0.8 s', 'tick glass sequence seven steps'),
    'reveal_glass-shimmer-fall_01': ('sfx', 'reveal', lambda: take('shimmer-fall_v1', 0.01, 0.82, fin=5, fout=180), False,
        'Glass shimmer falling in pitch, 0.8 s', 'shimmer fall glass blue fading'),
    'reveal_brass-swell-warm_01': ('sfx', 'reveal', lambda: ramp(take('brass-swell_v2', 0.05, 1.25, fin=30, fout=150), -12, 0.75), False,
        'Warm brass chord swell, 1.2 s, rises over 0.75 s', 'brass swell warm major reveal'),
    'comedy_alto-sax-romance-lick_01': ('music', 'comedy', lambda: take('sax-lick_v2', 0.12, 0.12 + 46 / FPS, fin=5, fout=90), False,
        'Cheesy slow alto sax love-theme phrase, 1.53 s', 'sax alto romantic lick parody love'),
    'foley_bark-scratch-steps-four_01': ('sfx', 'foley', steps, False,
        'Four tiny soft bark scratches 0.4 s apart', 'scratch bark steps tiny walk'),
    'comedy_alto-sax-hold-note_01': ('music', 'comedy', lambda: take('sax-note_v2', 0.05, 0.05 + 81 / FPS, fin=40, fout=8), False,
        'One held hopeful alto sax note, 2.7 s, stops dead', 'sax alto held note hopeful'),
    'creature_hiss-soft-breathy_01': ('sfx', 'creature', lambda: take('hiss_v2', 0.03, 0.32, 0.74, fin=45, fout=110), False,
        'Short soft breathy designed hiss, 0.39 s, no growl', 'hiss breathy soft reptile designed'),
    'comedy_snort-nasal-snigger_01': ('sfx', 'comedy', lambda: take('snort_v2', 0.03, 0.31, 0.92, fin=15, fout=30), False,
        'One low nasal snort-laugh, 0.3 s', 'snort nasal snigger mocking creature'),
    'comedy_trombone-wah-four-fall_01': ('music', 'comedy', wah, False,
        'Four falling plunger trombone wahs, last one sagging, 3.47 s, note starts 0/0.77/1.53/2.77 s', 'trombone wah descending sad comic'),
    'foley_bark-creak-small-press_01': ('sfx', 'foley', lambda: place(0.42, (0, norm(take('branch-creak_v1', 0.02, 0.62, 1.5, fin=40, fout=80))),
        (0.03, norm(take('bark-creak-small_v3', 0.0, 0.38, fin=20, fout=80), -10))), False,
        'Small dry bark creak under a light weight, 0.42 s', 'creak bark small weight press'),
    'comedy_marimba-deadpan-phrase_01': ('music', 'comedy', lambda: take('marimba-deadpan_v1', 0.11, 0.11 + 91 / FPS, fin=3, fout=150), False,
        'Small sparse deadpan marimba phrase, 3.03 s', 'marimba deadpan sparse comedy'),
    'stinger_marimba-pluck-deadpan_01': ('sfx', 'stinger', lambda: take('marimba-pluck_v1', 0.0, 0.92, 1.416, fin=1, fout=150), False,
        'One dry deadpan marimba pluck, about F3, 0.65 s ring', 'marimba pluck deadpan ending single'),
    'nature_leaf-settle-faint_01': ('sfx', 'nature', lambda: take('leaf-settle_v1', 0.04, 0.56, hp=250, fin=5, fout=160), False,
        'Faint single leaf settling rustle, 0.52 s', 'leaf settle rustle faint'),
}


async def main():
    for sid, (kind, cat, builder, loop, desc, tags) in SOUNDS.items():
        if os.path.exists(os.path.join(LIB, kind, cat, sid + '.wav')):
            print('skip (filed)', sid); continue
        used.clear()
        x = builder()
        x = x * min(1.0, 0.89 / np.abs(x).max())
        asm = os.path.join(RAW, f'ep50_asm_{sid}.wav')
        sf.write(asm, x, SR, subtype='PCM_24')
        sources = []
        for item in dict.fromkeys(used):
            with open(os.path.join(RAW, item.split()[0] + '.json')) as f: meta = json.load(f)
            sources.append({'cut': item, 'prompt': meta['prompt_used'], 'seed': meta['seed'], 'candidate': meta['candidate'], 'model': meta['model']})
        with open(asm + '.json', 'w') as f:
            json.dump({'kind': 'assemble', 'build': 'scripts/edu-series/ep50/short/sound-build.py', 'sources': sources}, f, indent=2)
        args = dict(input_audio=asm, sample_rate=48000, format='wav', title=f'ep50_proc_{sid}', start_seconds=0.0, end_seconds=None,
                    trim_silence=False, silence_threshold_db=-50.0, mono=False, target_lufs=-14.0, peak_ceiling_db=-1.0,
                    loop=loop, loop_crossfade_ms=2000.0 if sid.endswith('branch_01') else 1000.0, fade_in_ms=0.0, fade_out_ms=0.0,
                    ogg_quality=0.6, normalize='loudness' if kind in ('music', 'ambience') else 'peak')
        res = await server.process_audio(**args)
        subprocess.run(['python3', '-I', os.path.join(ROOT, 'scripts', 'sound-library.py'), 'file', res['path'],
                        f'{kind}/{cat}/{sid}', '--description', desc + '. Generated (Stable Audio 3), measured not listened. EDU-EP50.',
                        '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP50', '--picked', ', '.join(s['cut'] for s in sources)]
                       + (['--loop'] if loop else []), check=True)


asyncio.run(main())
