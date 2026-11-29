"""EDU-EP51-SHORT: cut, process and file the picked takes into the shared sound library (W5.2s record).

Run with the audio-studio venv (numpy, soundfile, the server's post functions); no model is loaded:
  /Users/mangkornkatawong/Developer/audio-studio-mcp/.venv/bin/python -I scripts/edu-series/ep51/short/sound-build.py
Sources are the raw takes $REELS_STORE/library/sound/_raw/ep51_*. IDs already filed are skipped (never overwritten).
"""
import asyncio, json, os, subprocess, sys

import numpy as np
import soundfile as sf

STORE = os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore')
LIB = os.path.join(STORE, 'library', 'sound')
RAW = os.path.join(LIB, '_raw')
ROOT = os.path.abspath(__file__)
for _ in range(5):
    ROOT = os.path.dirname(ROOT)
os.environ['AUDIO_STUDIO_OUTPUT_DIR'] = RAW
sys.path.insert(0, os.path.expanduser('~/Developer/audio-studio-mcp/src'))
from audio_studio_mcp import server  # noqa: E402

SR = 44100
FPS = 30
used = []


def take(name, start=0.0, end=None, ratio=1.0, glide=None, fin=3, fout=15):
    """A stretch of one raw take (source seconds), resampled by `ratio` (<1 is lower and longer)."""
    x, sr = sf.read(os.path.join(RAW, f'ep51_{name}.wav'), always_2d=True)
    assert sr == SR
    used.append(f'ep51_{name}.wav {start}-{end} x{glide or ratio}')
    x = x[int(start * sr): None if end is None else int(end * sr)]
    if ratio != 1.0 or glide:
        a, b = glide or (ratio, ratio)
        pos, p = [], 0.0
        while p < len(x) - 1:
            pos.append(p)
            p += a + (b - a) * p / len(x)
        pos = np.array(pos)
        x = np.stack([np.interp(pos, np.arange(len(x)), x[:, c]) for c in range(x.shape[1])], 1)
    return env(x, fin, fout)


def env(x, fin=0, fout=0):
    x = x.copy()
    for ms, tail in ((fin, False), (fout, True)):
        n = min(len(x), int(ms / 1000 * SR))
        if n:
            r = np.linspace(0, 1, n)[:, None]
            if tail:
                x[-n:] *= r[::-1]
            else:
                x[:n] *= r
    return x


def norm(x, db=0.0):
    return x / np.abs(x).max() * 10 ** (db / 20)


def place(seconds, *items):
    out = np.zeros((int(round(seconds * SR)), 2))
    for at, clip in items:
        i = int(round(at * SR))
        n = min(len(clip), len(out) - i)
        out[i:i + n] += clip[:n]
    return out


def band(x, lo=0, hi=22000):
    """Soft-edged FFT filter."""
    F = np.fft.rfft(x, axis=0)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.ones_like(f)
    if lo:
        g *= np.clip(f / lo, 0, 1) ** 3
    g *= np.clip(hi / np.maximum(f, 1), 0, 1) ** 4
    return np.fft.irfft(F * g[:, None], n=len(x), axis=0)


def phone(x):
    """Phone speaker: band-limited, mono, sitting slightly left with the card."""
    m = band(x, 420, 3600).mean(1)
    return np.stack([m, m * 0.72], 1)


def frames(n):
    return n / FPS


def auto(x, points):
    """Gain automation: [(frame, dB), ...] over the clip."""
    t = np.arange(len(x)) / SR * FPS
    p, d = zip(*points)
    return x * 10 ** (np.interp(t, p, d) / 20)[:, None]


def crowd_a():
    m = phone(take('crowd-murmur_v2', 1.0, 1.0 + frames(124), fin=10, fout=0))
    m = auto(m, [(0, 0), (52, 0), (58, -6), (124, -6)])
    n0, n1 = int(frames(112) * SR), int(frames(124) * SR)   # rewind: the last stretch runs backward
    m[n0:n1] = m[int(frames(100) * SR):int(frames(112) * SR)][:n1 - n0][::-1]
    return env(m, 0, 20)


def crowd_b():
    m = norm(phone(take('crowd-murmur_v2', 3.0, 3.0 + frames(64), fin=60, fout=0)), -8)
    m = auto(m, [(0, -10), (46, 0), (50, -8), (64, -9)])
    o = norm(phone(take('crowd-oooh_v1', 0.12, 0.72, fin=15, fout=60)), -2)
    return env(place(frames(64), (0, m), (frames(47), o)), 0, 70)


def thwump4():
    c = [norm(phone(take('thwump_v4', 0.09, 0.30, r, fin=1, fout=40)), g) for r, g in ((1.0, 0), (1.12, -2), (0.92, -1), (1.06, -3))]
    return place(0.42, *[(frames(i * 2), x) for i, x in enumerate(c)])


def thwump():
    x = norm(take('thwump_v4', 0.09, 0.40, fin=1, fout=60))
    return norm(0.6 * x + 0.4 * np.tanh(3.5 * x))   # added harmonics so the low hit reads on a phone speaker


def pluck4():
    items = [(i * 0.23, norm(take('pluck4_v2', 0.03, 0.55, hz / 276, fin=1, fout=90), -i * 0.7))
             for i, hz in enumerate((523, 440, 392, 330))]
    return place(1.1, *items)


def marimba():
    fig = norm(take('marimba_v2', 0.0, frames(86), fin=2, fout=60))
    notes = [norm(take('marimba-chord_v1', 0.05, 2.0, r, fin=2, fout=200)) for r in (0.63, 0.791, 0.942)]  # F A C
    rolls = []
    for k in range(18):   # a soft held chord as a mallet roll
        rolls.append((frames(86) + k * 0.13, notes[k % 3] * 10 ** ((-6 - 0.25 * k) / 20)))
    rolls += [(frames(86) + 0.02 * i, n * 0.4) for i, n in enumerate(notes)]
    return env(place(frames(157), (0, fig), *rolls), 0, 250)


def glass_pulse():
    x = take('glow_v1', 0.0, 0.2, 0.268, fin=1, fout=1)[:int(0.55 * SR)]
    x = band(x, 0, 1800)
    return x * (np.sin(np.linspace(0, np.pi, len(x))) ** 1.2)[:, None]


# id: (type, category, builder, description, tags)
S = {
    # beds and music
    'room_living-evening-quiet_01': ('ambience', 'room', lambda: take('bed-room_v1', 0.3, 60.3, fin=20, fout=20),
        'Very quiet small living room at evening, low air and faint hum, no events, 60 s', 'room tone living evening quiet'),
    'city_motorbike-far-pass_01': ('ambience', 'city', lambda: band(take('motorbike_v3', 0.4, 7.6, fin=500, fout=900), 90, 1400),
        'One far motorbike passing, heard from indoors, muffled, 7.2 s', 'motorbike far street pass muffled'),
    'room_living-evening-muffled_01': ('ambience', 'room', lambda: band(take('bed-room_v1', 5.0, 5.0 + frames(85), fin=100, fout=100), 0, 500),
        'The quiet living-room tone, low-passed (muffled), 2.8 s', 'room tone muffled lowpass'),
    'bed_lofi-home-band-82_01': ('music', 'bed', lambda: take('band_v2', 0.0, frames(153), fin=15, fout=3),
        'Lazy lo-fi home band (clean guitar, brushes, round bass), about 82 bpm, 5.1 s from the top, hard stop', 'music lofi band guitar brushes bass'),
    'bed_lofi-home-band-82-fadeout_01': ('music', 'bed', lambda: take('band_v2', 5.85, 5.85 + frames(65), fin=30, fout=700),
        'Same lo-fi home band, 2.2 s with the last 0.7 s fading out', 'music lofi band fade'),
    'bed_lofi-home-band-82-tail_01': ('music', 'bed', lambda: take('band_v2', 11.7, 11.7 + frames(54), fin=30, fout=150),
        'Same lo-fi home band, 1.8 s, short out', 'music lofi band short'),
    'bed_synth-pad-warm-still_01': ('music', 'bed', lambda: take('pad-warm_v2', 0.3, 0.3 + frames(181), fin=800, fout=300),
        'Soft warm still synth pad, 6 s', 'pad synth warm calm insert'),
    'bed_marimba-figure-roll-chord_01': ('music', 'bed', marimba,
        'Light marimba figure (one bar, 82 bpm), then one soft rolled F chord, 5.2 s', 'marimba figure chord roll light'),
    'bed_glass-pad-airy-short_01': ('music', 'bed', lambda: take('glasspad_v1', 0.2, 0.2 + frames(213), fin=500, fout=400),
        'Soft glassy airy pad, 7.1 s', 'pad glass airy calm diagram'),
    'bed_ukulele-sweet-phone_01': ('music', 'bed', lambda: env(phone(take('uke_v2', 0.02, 0.02 + frames(128), fin=150, fout=0)), 0, 3),
        'Sweet happy ukulele through a phone speaker, 4.3 s, stops dead', 'ukulele phone speaker clip happy diegetic'),
    # phone / crowd
    'crowd_stadium-murmur-rewind-phone_01': ('sfx', 'crowd', crowd_a,
        'Stadium crowd murmur through a phone speaker; drops 6 dB at 1.8 s; last 0.4 s runs backward; 4.1 s', 'crowd stadium phone murmur rewind'),
    'crowd_stadium-swell-oooh-phone_01': ('sfx', 'crowd', crowd_b,
        'Phone-speaker stadium crowd swelling 1.5 s, then a wincing OOOH at 1.57 s, 2.1 s', 'crowd stadium phone swell oooh'),
    'crowd_stadium-ooh-small-phone_01': ('sfx', 'crowd', lambda: phone(take('crowd-oooh_v4', 0.12, 1.2, fin=20, fout=250)),
        'Small tinny crowd ooh through a phone speaker, 1.1 s', 'crowd ooh small phone'),
    # one-shots
    'comedy_spring-boing-bright_01': ('sfx', 'comedy', lambda: take('boing_v2', 0.065, 0.485, fin=1, fout=60),
        'Bright cartoon spring boing with a wobble, 0.42 s', 'boing spring bright cartoon freeze'),
    'comedy_tin-whistle-climb_01': ('sfx', 'comedy', lambda: take('whistle_v3', 0.45, 0.45 + frames(36), fin=120, fout=8),
        'Thin tin whistle held and climbing, 1.2 s, stops dry', 'whistle tin rising suspense cartoon'),
    'comedy_squeak-rubber-tiny_01': ('sfx', 'comedy', lambda: take('squeak_v1', 0.035, 0.225, fin=1, fout=25),
        'Tiny dry rubber toy squeak, 0.19 s', 'squeak rubber toy tiny dry'),
    'comedy_tape-rewind-chirp-phone_01': ('sfx', 'comedy', lambda: phone(take('rewind_v2', 0.04, 0.44, fin=8, fout=25)),
        'Chirpy tape-rewind warble through a phone speaker, 0.4 s', 'rewind tape chirp warble phone'),
    'impact_ball-kick-phone_01': ('sfx', 'impact', lambda: phone(take('kick_v2', 0.0, 0.14, fin=0, fout=30)),
        'Tinny leather football kick pok through a phone speaker, 0.14 s', 'kick football pok phone'),
    'impact_soft-thwump-cushion_01': ('sfx', 'impact', thwump,
        'Soft round cartoon thwump, a ball into a cushion, with added harmonics, 0.31 s', 'thwump soft ball cushion comic hit'),
    'comedy_starburst-ding-tiny_01': ('sfx', 'comedy', lambda: take('ding_v1', 0.018, 0.40, fin=0, fout=60),
        'Tiny bright starburst ding, about 2.6 kHz, 0.38 s', 'ding bright tiny starburst'),
    'comedy_string-zip-up_01': ('sfx', 'comedy', lambda: take('zip_v3', 0.04, 0.28, fin=3, fout=25),
        'Quick upward string zip, 0.24 s', 'zip string up flinch cartoon'),
    'foley_ceramic-bowl-rattle-light_01': ('sfx', 'foley', lambda: take('clatter_v1', 0.0, 0.32, fin=0, fout=40),
        'Light ceramic bowl and chopstick rattle, 0.32 s', 'ceramic rattle bowl chopsticks'),
    'foley_noodle-splosh-fabric_01': ('sfx', 'foley', lambda: take('splosh_v4', 0.08, 0.45, fin=3, fout=40),
        'Short wet noodle splosh on fabric, 0.37 s', 'splosh wet noodle fabric'),
    'foley_bowl-tap-padded-knee_01': ('sfx', 'foley', lambda: take('knock_v3', 0.0, 0.1, fin=0, fout=20),
        'Dull padded bowl tap, 0.1 s', 'tap dull ceramic padded knee'),
    'foley_wood-tick-tiny_01': ('sfx', 'foley', lambda: take('chop_v2', 0.0, 0.05, 0.55, fin=0, fout=15),
        'One tiny wooden tick, 0.09 s', 'tick wood chopstick tiny'),
    'foley_bowl-drop-rug-settle_01': ('sfx', 'foley', lambda: place(0.58, (0, norm(take('bowl-carpet_v4', 0.0, 0.2, fin=0, fout=30))),
        (0.2, norm(take('bowl-carpet_v4', 1.0, 1.36, fin=4, fout=50), -7))),
        'Dull ceramic knock on carpet, then a small spin-settle, 0.58 s', 'bowl drop carpet knock settle ceramic'),
    'foley_drip-on-knit_01': ('sfx', 'foley', lambda: take('drip_v1', 0.065, 0.22, fin=2, fout=30),
        'One tiny soft drip onto knit fabric, 0.16 s', 'drip knit fabric soft tiny'),
    'foley_noodle-flop-wet_01': ('sfx', 'foley', lambda: band(take('flop_v1', 0.02, 0.2, fin=3, fout=30), 0, 5000),
        'Tiny soft wet noodle flop, 0.18 s', 'flop wet noodle soft'),
    'whoosh_cloth-air-short_01': ('sfx', 'whoosh', lambda: band(take('whoosh-b_v1', 0.065, 0.31, fin=5, fout=50), 300),
        'Short soft cloth-like air swish, 0.25 s', 'whoosh cloth air short soft'),
    'foley_noodle-peel-squelch_01': ('sfx', 'foley', lambda: take('squelch_v1', 0.04, 0.29, fin=3, fout=30),
        'Small wet squelch, a noodle peeled off cloth, 0.25 s', 'squelch wet peel noodle'),
    'reveal_glass-glow-swell-warm_01': ('sfx', 'reveal', lambda: take('glow_v1', 0.0, 0.5, 0.536, fin=200, fout=250)[:int(0.8 * SR)],
        'Warm glass-bell swell around C5, 0.8 s', 'glass bell swell warm glow'),
    'reveal_glass-glow-swell-fifth_01': ('sfx', 'reveal', lambda: take('glow_v1', 0.0, 0.7, 0.803, fin=200, fout=250)[:int(0.8 * SR)],
        'The same warm glass swell a fifth higher, 0.8 s', 'glass bell swell warm glow fifth'),
    'foley_knuckle-tok-tiny_01': ('sfx', 'foley', lambda: take('tok_v2', 0.015, 0.1, fin=0, fout=20),
        'Soft tiny knuckle tok, about 900 Hz, 0.08 s', 'tok knuckle knock tiny'),
    'ui_chime-pair-two-note_01': ('sfx', 'ui', lambda: take('chime2_v2', 0.0, 0.5, fin=1, fout=80),
        'Generic two-note rising glassy chime, 0.5 s, no brand sound', 'chime two note paired connected ui'),
    'reveal_crystal-ting-high_01': ('sfx', 'reveal', lambda: take('ting_v4', 0.105, 0.36, 0.4, fin=0, fout=200)[:int(0.62 * SR)],
        'Small crystal ting, wow stinger, 0.6 s', 'ting crystal wow stinger'),
    'foley_stage-lamp-clunk_01': ('sfx', 'foley', lambda: band(take('spot-b_v2', 0.075, 0.45, fin=2, fout=80), 0, 4500),
        'Soft warm theatre-lamp clunk, 0.37 s', 'clunk lamp spotlight stage'),
    'comedy_kazoo-sheepish-fall_01': ('sfx', 'comedy', lambda: take('kazoo_v2', 0.05, 0.50, glide=(1.0, 0.74), fin=10, fout=90),
        'One sheepish falling kazoo note, about 0.5 s', 'kazoo falling sheepish comic'),
    'ui_blip-off-falling_01': ('sfx', 'ui', lambda: place(0.2, (0, norm(take('blip_v2', 0.0, 0.05, fin=0, fout=8))),
        (0.08, norm(take('blip_v2', 0.0, 0.05, 0.68, fin=0, fout=10), -2))),
        'Small falling two-step switch-off blip, 0.2 s', 'blip off click falling ui'),
    'comedy_squeak-wiggle-phone_01': ('sfx', 'comedy', lambda: phone(take('wiggle_v1', 0.015, 0.19, fin=1, fout=20)),
        'Tiny tinny wiggle squeak through a phone speaker, 0.17 s', 'squeak wiggle phone comic'),
    'comedy_slide-whistle-rise-long_01': ('sfx', 'comedy', lambda: take('slide_v2', 0.075, 0.075 + frames(19), fin=5, fout=8),
        'Rising cartoon slide whistle, 0.63 s, stops dry', 'slide whistle rise cartoon'),
    'comedy_meow-squash-thud-phone_01': ('sfx', 'comedy', lambda: place(0.42,
        (0, norm(phone(take('meow_v4', 0.02, 0.30, glide=(1.0, 1.18), fin=3, fout=40)))),
        (0.22, norm(band(take('thwump_v1', 0.03, 0.22, fin=0, fout=40), 140, 3600), -3))),
        'Cartoon meow squashed into a soft thud, tinny, 0.42 s', 'meow cat thud squash cartoon phone'),
    'foley_wood-clack-cushion_01': ('sfx', 'foley', lambda: take('clack_v2', 0.02, 0.11, fin=1, fout=20),
        'Tiny wooden clack on a cushion, 0.09 s', 'clack wood cushion tiny'),
    'foley_phone-facedown-seat_01': ('sfx', 'foley', lambda: band(take('phonedown_v2', 0.0, 0.16, fin=0, fout=30), 0, 3500),
        'Phone dropping face-down on an upholstered seat, muffled tap, 0.16 s', 'phone drop tap muffled seat'),
    'foley_sofa-flump-creak_01': ('sfx', 'foley', lambda: take('flump_v1', 0.12, 0.67, fin=5, fout=80),
        'Soft close cushion flump with a little spring creak, 0.55 s', 'flump sofa cushion creak body'),
    'reveal_glass-pulse-low_01': ('sfx', 'reveal', glass_pulse,
        'Low soft glass tone, one pulse, 0.55 s', 'glass pulse low soft'),
    'comedy_pluck-descend-four_01': ('sfx', 'comedy', pluck4,
        'Four soft descending plucked notes, 1.1 s', 'pluck descending four notes slide down'),
    'comedy_twang-rubber-cable_01': ('sfx', 'comedy', lambda: take('twang_v3', 0.04, 0.44, fin=1, fout=60),
        'Stretchy springy rubber twang, 0.4 s', 'twang rubber cable spring comic'),
    'foley_sofa-spring-creak-soft_01': ('sfx', 'foley', lambda: take('creak_v1', 0.07, 0.40, fin=8, fout=60),
        'Small soft sofa-spring creak, 0.33 s', 'creak sofa spring soft'),
    'comedy_guitar-pluck-flat-deadpan_01': ('sfx', 'comedy', lambda: take('gtr-pluck_v2', 0.0, 0.52, 0.870, fin=1, fout=150)[:int(0.6 * SR)],
        'One dry slightly flat clean-guitar pluck (just under F4), 0.6 s, punchline', 'guitar pluck flat deadpan ending'),
    'foley_noodle-plip-rim_01': ('sfx', 'foley', lambda: take('plip_v1', 0.0, 0.12, fin=0, fout=20),
        'Tiny wet plip on a ceramic rim, 0.12 s', 'plip wet noodle ceramic tiny'),
    'foley_ceramic-bowl-rock-rug_01': ('sfx', 'foley', lambda: auto(take('rock_v4', 0.0, frames(40), fin=0, fout=40),
        [(0, 0), (12, -3), (40, -11)]),
        'Ceramic bowl rocking on a rug, damped knocks quickening and softening, 1.33 s', 'bowl rock rug ceramic wobble settle'),
    'foley_ceramic-tink-small_01': ('sfx', 'foley', lambda: take('tink_v4', 0.0, 0.46, fin=0, fout=80),
        'One last small ceramic tink, about 1.4 kHz, 0.46 s', 'tink ceramic small final'),
    # R3 ending button (user note, 29 Nov 2026): one clean-guitar take, up 8 semitones (A to F, the band's key), 51 f
    'stinger_lofi-guitar-home-button_01': ('sfx', 'stinger', lambda: take('endbutton-gtr_v4', 0.0, 1.7 * 2 ** (8 / 12), 2 ** (8 / 12), fin=1, fout=550),
        'Ending button: clean lo-fi guitar, a soft pickup chord then a warm F major chord 14 f later ringing out, 1.7 s', 'ending button stinger lofi guitar warm comic cadence'),
    'comedy_thwump-quad-phone_01': ('sfx', 'comedy', thwump4,
        'Four tiny tinny thwumps from phone speakers, slightly staggered, 0.4 s', 'thwump four phone tinny stagger'),
}


async def main():
    for sid, (kind, cat, builder, desc, tags) in S.items():
        if os.path.exists(os.path.join(LIB, kind, cat, sid + '.wav')):
            print('skip (filed)', sid)
            continue
        used.clear()
        x = builder()
        x = x * min(1.0, 0.89 / np.abs(x).max())
        asm = os.path.join(RAW, f'ep51_asm_{sid}.wav')
        sf.write(asm, x, SR, subtype='PCM_24')
        sources = []
        for item in dict.fromkeys(used):
            with open(os.path.join(RAW, item.split()[0] + '.json')) as f:
                meta = json.load(f)
            sources.append({'cut': item, 'prompt': meta['prompt_used'], 'seed': meta['seed'],
                            'candidate': meta['candidate'], 'model': meta['model']})
        with open(asm + '.json', 'w') as f:
            json.dump({'kind': 'assemble', 'build': 'scripts/edu-series/ep51/short/sound-build.py', 'sources': sources}, f, indent=2)
        res = await server.process_audio(
            input_audio=asm, sample_rate=48000, format='wav', title=f'ep51_proc_{sid}', start_seconds=0.0, end_seconds=None,
            trim_silence=False, silence_threshold_db=-50.0, mono=False, target_lufs=-14.0, peak_ceiling_db=-1.0, loop=False,
            loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, ogg_quality=0.6,
            normalize='loudness' if kind in ('music', 'ambience') else 'peak')
        subprocess.run(['python3', '-I', os.path.join(ROOT, 'scripts', 'sound-library.py'), 'file', res['path'],
                        f'{kind}/{cat}/{sid}', '--description', desc + '. Generated (Stable Audio 3), measured not listened. EDU-EP51.',
                        '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP51',
                        '--picked', ', '.join(s['cut'] for s in sources)], check=True, stdout=subprocess.DEVNULL)
        print('filed', sid, round(len(x) / SR, 3))
    print(len(S), 'sounds')


asyncio.run(main())
