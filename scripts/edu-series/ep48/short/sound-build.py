"""EDU-EP48 sound masters (Ton, W5.2s): cut and shape the picked audio-studio takes, then file and lock them.

Run with a Python that has numpy (a venv), never with the system Python:
    python sound-build.py build <outdir>     # processed 48 kHz masters + sidecars
    python sound-build.py file <outdir>      # sound-library.py file + store.py use (once; IDs never overwrite)
The cue sheet is scripts/edu-series/ep48/sound-cues.json.
Raw takes: $REELS_STORE/library/sound/_raw/ep48-*.wav.
"""
import json, os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '../../../..'))
STORE = os.environ.get('REELS_STORE', os.path.expanduser('~/ReelsStore'))
RAW = os.path.join(STORE, 'library/sound/_raw')
SR = 48000
FPS = 30
EPISODE = 'edu-ep48'


def load(take, start=0.0, length=None, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', os.path.join(RAW, f'ep48-{take}.wav')]
    if af: cmd += ['-af', af]
    cmd += ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    a = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
    i = int(start * SR)
    return a[i:] if length is None else a[i:i + int(length * SR)]


def fit(a, length):
    n = int(round(length * SR))
    return a[:n] if len(a) >= n else np.vstack([a, np.zeros((n - len(a), 2))])


def fade(a, fin=0.003, fout=0.02):
    a = a.copy()
    i, o = min(int(fin * SR), len(a)), min(int(fout * SR), len(a))
    if i: a[:i] *= np.linspace(0, 1, i)[:, None]
    if o: a[-o:] *= np.linspace(1, 0, o)[:, None]
    return a


def trim(a, db=-45, pre=0.004):
    env = np.abs(a).max(axis=1)
    idx = np.where(env > env.max() * 10 ** (db / 20))[0]
    return a[max(0, idx[0] - int(pre * SR)):idx[-1] + int(0.01 * SR)]


def warp(a, r0, r1):
    """Read the take at a speed that moves from r0 to r1: a rising pitch."""
    pos, p, out = [], 0.0, 0
    est = len(a) / ((r0 + r1) / 2)
    while p < len(a) - 1:
        pos.append(p)
        p += r0 + (r1 - r0) * min(1.0, out / est)
        out += 1
    pos = np.array(pos)
    return np.stack([np.interp(pos, np.arange(len(a)), a[:, c]) for c in range(2)], axis=1)


def resample(a, ratio):
    pos = np.arange(0, len(a) - 1, ratio)
    return np.stack([np.interp(pos, np.arange(len(a)), a[:, c]) for c in range(2)], axis=1)


def ff(a, af):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', af,
                          '-ar', str(SR), '-f', 'f32le', '-'], input=a.astype(np.float32).tobytes(),
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32).reshape(-1, 2).astype(np.float64)


def semis(a, n):
    """Pitch up n semitones, same length."""
    r = 2 ** (n / 12)
    return fit(ff(resample(a, r), f'atempo={1 / r:.6f}'), len(a) / SR)


def place(length, items):
    out = np.zeros((int(round(length * SR)), 2))
    for t, a, g in items:
        i = int(round(t * SR))
        j = min(len(out), i + len(a))
        if j > i: out[i:j] += a[:j - i] * 10 ** (g / 20)
    return out


# Pizzicato notes from the score family: take v1 sounds 595.5 Hz, take v3 sounds 308.9 Hz.
def note(hz):
    take, base = ('pizznote_v1', 595.5) if hz > 400 else ('pizznote_v3', 308.9)
    return fade(resample(trim(load(take)), hz / base), 0.001, 0.03)


D4, C4, A3, G4, D5 = 293.66, 261.63, 220.0, 392.0, 587.33
BED = 'mpizz_v1'
BAR = 4 * 60 / 112


def m1():
    return fade(load(BED, 0, 91 / FPS), 0.002, 0.012)


def m2():
    bed = load(BED, 2 * BAR, 265 / FPS)
    s1, s2 = int((416 - 214) / FPS * SR), int((449 - 214) / FPS * SR)
    up2, up4 = semis(bed, 2), semis(bed, 4)
    x = int(0.02 * SR)
    out = bed.copy()
    for s, up in ((s1, up2), (s2, up4)):
        ramp = np.linspace(0, 1, x)[:, None]
        out[s:s + x] = out[s:s + x] * (1 - ramp) + up[s:s + x] * ramp
        out[s + x:] = up[s + x:]
    out += place(len(out) / SR, [(s1 / SR, note(440.0), -8), (s2 / SR, note(493.88), -6)])
    return fade(out, 0.01, 0.015)


def hold():
    """One note hung from the question to the gasp: a pizzicato tremolo, swelling a little, hard out."""
    length = 73 / FPS
    n = note(D5)
    items = [(k * 0.095, n, -7 + 5 * k * 0.095 / length) for k in range(int(length / 0.095))]
    return fade(place(length, items), 0.002, 0.008)


def two_plucks():
    return fade(place(0.9, [(0.0, note(D4), 0), (5 / FPS, note(A3), -1)]), 0.001, 0.1)


def pad():
    return fade(load('mpad_v2', 0, 400 / FPS, 'highpass=f=180,highpass=f=180'), 0.6, 0.8)


def m3():
    return fade(load(BED, 4 * BAR, 130 / FPS, 'lowpass=f=5000'), 0.05, 0.5)


def deadpan():
    return fade(place((1582 - 1460) / FPS, [(0.0, note(D4), 0), ((1506 - 1460) / FPS, note(C4), 0),
                                            ((1533 - 1460) / FPS, note(A3), 0)]), 0.001, 0.05)


def end_pluck():
    dry = place(0.9, [(0.0, note(G4), -2), (0.15, note(D5), 0)])
    return fade(ff(dry, 'aecho=0.85:0.8:37|61|89:0.32|0.22|0.14'), 0.001, 0.25)[:int(0.9 * SR)]


def whistle():
    tone = warp(trim(load('whistle_v2')), 0.86, 1.16)
    air = fit(ff(load('hiss_v1'), 'atempo=0.5,atempo=0.55,highpass=f=2500'), len(tone) / SR)
    mix = tone / np.abs(tone).max() + 0.12 * air / np.abs(air).max()
    return fade(mix * 0.5, 0.18, 0.22)


def whistle_far():
    return fade(fit(ff(whistle(), 'highpass=f=500,lowpass=f=3200,aecho=0.8:0.7:47|83:0.35|0.25'), 1.25), 0.01, 0.15)


def whistle_far_now():
    """W5.3 level fix: the first 0.18 s soft onset cut, so the whistle is present in its 8 f solo before L07."""
    return fade(whistle_far()[int(0.18 * SR):], 0.02, 0.15)


def pop_dense():
    """W5.3 level fix: a single-hit take (the _01 take has two hits 70 ms apart) soft-clipped (tanh, 8 dB drive) so a 0.11 s pop
    reads at voice level on the momentary meter without raising its peak."""
    a = shot('popfull_v3', fin=0.001)
    return np.tanh(a / np.abs(a).max() * 10 ** (8 / 20))


def chew_crunch():
    a, c = trim(load('chew_v3')), trim(load('chewcrunch_v1'))
    return fade(place(0.32, [(0.0, a, 0), (0.17, c, -1)]), 0.001, 0.02)


def shot(take, af=None, start=0.0, length=None, fin=0.002, fout=0.02):
    return fade(trim(load(take, start, length, af)), fin, fout)


def amb(take, length, af, fin=0.01, fout=0.01):
    return fade(load(take, 0, length, af), fin, fout)


def clock():
    return fade(load('clock_v1', 0, 9.0), 0.002, 0.002)  # ticks 0.99 s apart; 9.0 s loops on the grid


HP = 'highpass=f=120,highpass=f=120'

# id: (type, category, builder, raw take for the sidecar, loop, loudness: LUFS or None = peak -1, description, tags)
SOUNDS = {
    'bed_pizz-nosy-intro-112_01': ('music', 'bed', m1, BED, False, -14, 'Nosy comedy pizzicato and woodblock, about 112 bpm, 3.03 s, hard stop', 'pizzicato comedy sneaky edu48'),
    'bed_pizz-nosy-climb-112_01': ('music', 'bed', m2, BED, False, -14, 'Same pizzicato bed, 8.83 s, steps up 2 then 4 semitones at 6.73 and 7.83 s', 'pizzicato comedy climb edu48'),
    'tension_pizz-tremolo-hold_01': ('music', 'tension', hold, 'pizznote_v1', False, -16, 'One pizzicato note hung as a tremolo, 2.43 s, slight swell, hard out', 'pizzicato hold suspense edu48'),
    'comedy_pizz-two-deadpan_01': ('sfx', 'comedy', two_plucks, 'pizznote_v3', False, None, 'Two low deadpan plucks D4 then A3, 0.17 s apart', 'pizzicato deadpan comedy edu48'),
    'bed_airy-pad-thin-explain_01': ('music', 'bed', pad, 'mpad_v2', False, -16, 'Thin soft airy pad chord, 13.33 s, no melody, fades in and out', 'pad airy explain edu48'),
    'bed_pizz-calm-settled-112_01': ('music', 'bed', m3, BED, False, -16, 'Same pizzicato bed, calmer (low-passed), 4.33 s, fades out', 'pizzicato calm comedy edu48'),
    'comedy_pizz-three-deadpan_01': ('sfx', 'comedy', deadpan, 'pizznote_v3', False, None, 'Deadpan single plucks D4, C4, A3 at 0, 1.53, 2.43 s', 'pizzicato deadpan comedy edu48'),
    'stinger_pizz-smug-low-high_01': ('sfx', 'stinger', end_pluck, 'pizznote_v1', False, None, 'Smug ending pluck G4 then D5 with a short ring, 0.9 s', 'pizzicato ending smug edu48'),
    'comedy_kettle-breath-whistle_01': ('sfx', 'comedy', whistle, 'whistle_v2', False, None, 'Thin rising airy kettle-like whistle on one breath, about 1.1 s, soft attack, no scream', 'whistle kettle breath comedy edu48'),
    'comedy_kettle-breath-whistle-far_01': ('sfx', 'comedy', whistle_far, 'whistle_v2', False, None, 'The same breath whistle, far and small in a hard room, 1.25 s', 'whistle kettle far comedy edu48'),
    'foley_pen-cap-pull-click_01': ('sfx', 'foley', lambda: shot('capclick_v1'), 'capclick_v1', False, None, 'Tiny dry plastic cap click off a pen, close', 'pen cap click edu48'),
    'foley_tube-breath-hiss_01': ('sfx', 'foley', lambda: fade(trim(load('hiss_v1', af='atempo=0.65')), 0.05, 0.12), 'hiss_v1', False, None, 'Faint breath hiss through a narrow plastic tube, 0.5 s', 'breath hiss tube soft edu48'),
    'whoosh_tube-air-swish_01': ('sfx', 'whoosh', lambda: shot('swish_v3', fout=0.05), 'swish_v3', False, None, 'Clean soft airy swish through a narrow tube', 'air swish breath tube edu48'),
    'whoosh_tube-air-swish_02': ('sfx', 'whoosh', lambda: shot('swish_v4', fout=0.05), 'swish_v4', False, None, 'Clean soft airy swish through a narrow tube, second take', 'air swish breath tube edu48'),
    'whoosh_air-pulse-small-thin_01': ('sfx', 'whoosh', lambda: shot('swish_v3', 'atempo=0.65,lowpass=f=6000', fin=0.06, fout=0.14), 'swish_v3', False, None, 'Thin small airy breath pulse, slow, 0.5 s, hard to breathe', 'air breath thin small edu48'),
    'foley_wood-tick-soft_01': ('sfx', 'foley', lambda: shot('woodtick_v1'), 'woodtick_v1', False, None, 'One soft dry wooden tick', 'wood tick tap edu48'),
    'foley_pen-cap-tap-slide_01': ('sfx', 'foley', lambda: shot('captip_v3'), 'captip_v3', False, None, 'Light plastic cap tap then slide off', 'plastic cap tap slide edu48'),
    'room_air-faint-macro_01': ('ambience', 'room', lambda: amb('macroair_v1', 9.0, HP, 0.02, 0.05), 'macroair_v1', False, -14, 'Near-dry faint airy room tone for macro shots, 9 s', 'room air quiet macro edu48'),
    'room_exam-hall-quiet_01': ('ambience', 'room', lambda: amb('hall_v2', 14.0, HP, 0.3, 0.1), 'hall_v2', False, -14, 'Large quiet hard-walled classroom: far air, faint chirps and small rustles, 14 s, no voices, no clock', 'classroom exam hall room edu48'),
    'mechanical_classroom-clock-tick_01': ('ambience', 'mechanical', clock, 'clock_v1', True, -20, 'Big wall clock, one dry hollow tick per second in a hard room, 9 s loop', 'clock tick classroom edu48'),
    'foley_pen-scratch-exam_01': ('sfx', 'foley', lambda: fade(load('pencil_v2'), 0.1, 0.25), 'pencil_v2', False, None, 'Soft pen scratching on exam paper in strokes, 5 s', 'pen paper scratch writing edu48'),
    'foley_cap-chew-squeak_01': ('sfx', 'foley', lambda: shot('chew_v4'), 'chew_v4', False, None, 'Small squeaky comic chew on a plastic pen cap, 0.2 s', 'chew plastic squeak comic edu48'),
    'foley_cap-chew-squeak_02': ('sfx', 'foley', lambda: shot('chew_v1'), 'chew_v1', False, None, 'Plastic cap squeak, second take, 0.2 s', 'chew plastic squeak edu48'),
    'foley_cap-chew-crunch_01': ('sfx', 'foley', chew_crunch, 'chew_v3', False, None, 'Louder squeaky plastic chew ending in a little crunch, 0.3 s', 'chew plastic squeak crunch edu48'),
    'foley_breath-inhale-sharp_01': ('sfx', 'foley', lambda: shot('inhale_v3', fin=0.002, fout=0.03), 'inhale_v3', False, None, 'One sharp dry designed inhale, close, 0.4 s, no voice', 'inhale gasp breath edu48'),
    'foley_cap-tock-muffled_01': ('sfx', 'foley', lambda: shot('tock_v2'), 'tock_v2', False, None, 'Tiny soft muffled plastic tock', 'tock muffled plastic edu48'),
    'foley_chair-scrape-tile_01': ('sfx', 'foley', lambda: shot('chairscrape_v1', length=0.8, fout=0.12), 'chairscrape_v1', False, None, 'School chair scraped back once on tile, hard room', 'chair scrape classroom edu48'),
    'foley_pen-tap-desk_01': ('sfx', 'foley', lambda: shot('desktap_v1'), 'desktap_v1', False, None, 'One sharp pen tap on a wooden desk', 'pen tap desk edu48'),
    'foley_classroom-chairs-shuffle_01': ('sfx', 'foley', lambda: shot('chairsturn_v2', start=0.17, length=0.85, fout=0.12), 'chairsturn_v2', False, None, 'A room of chairs shuffles round once, comic, no voices', 'chairs shuffle classroom crowd edu48'),
    'reveal_glass-glow-soft_01': ('sfx', 'reveal', lambda: fade(fit(resample(load('glowlow_v1'), 0.6), 0.36), 0.03, 0.15), 'glowlow_v1', False, None, 'Soft glassy highlight tone, low, 0.36 s', 'glass tone glow highlight edu48'),
    'reveal_glass-glow-soft_02': ('sfx', 'reveal', lambda: fade(fit(resample(load('glowlow_v1'), 0.85), 0.36), 0.03, 0.15), 'glowlow_v1', False, None, 'The same soft glassy tone, higher, 0.36 s', 'glass tone glow highlight edu48'),
    'foley_straw-thin-puff_01': ('sfx', 'foley', lambda: fade(trim(load('stirrer_v4', af='atempo=0.6')), 0.02, 0.1), 'stirrer_v4', False, None, 'Tight thin whistly puff through a coffee stirrer, 0.45 s', 'straw puff breath thin edu48'),
    'foley_paper-card-slide_01': ('sfx', 'foley', lambda: shot('cardslide_v1'), 'cardslide_v1', False, None, 'Stiff paper card slides once, 0.35 s', 'paper card slide edu48'),
    'reveal_celesta-ding-bright_01': ('sfx', 'reveal', lambda: fade(fit(ff(fit(trim(load('ding_v1')), 0.9), 'aecho=0.85:0.85:53|97|151:0.4|0.28|0.18'), 0.85), 0.001, 0.3), 'ding_v1', False, None, 'Small bright celesta ding with a short ring, 0.85 s, not a phone ping', 'celesta ding fact edu48'),
    'room_hospital-corridor-beeps_01': ('ambience', 'room', lambda: fade(load('corridor_v2', 1.3, 2.5, HP), 0.02, 0.05), 'corridor_v2', False, -14, 'Long hard hospital corridor with a far monitor beep and soft far knocks, 2.5 s', 'hospital corridor beep edu48'),
    'foley_wheelchair-roll-near_01': ('sfx', 'foley', lambda: fade(trim(load('wheelchair_v3')) * np.linspace(0.45, 1.0, len(trim(load('wheelchair_v3'))))[:, None], 0.05, 0.2), 'wheelchair_v3', False, None, 'Light wheelchair rattle on vinyl, rolling closer, about 2.2 s', 'wheelchair wheels roll edu48'),
    'foley_shoe-squeak-double_01': ('sfx', 'foley', lambda: shot('shoes_v3'), 'shoes_v3', False, None, 'Two soft shoe squeaks on a polished floor', 'shoes squeak floor edu48'),
    'room_ward-bay-curtained_01': ('ambience', 'room', lambda: amb('bay_v3', 13.4, 'highpass=f=100,highpass=f=100', 0.05, 0.05), 'bay_v3', False, -14, 'Small curtained ward bay with a far wordless murmur, 13.4 s, no beeps', 'hospital ward bay room edu48'),
    'electric_monitor-beep-calm_01': ('sfx', 'electric', lambda: shot('beep_v3'), 'beep_v3', False, None, 'One calm short patient-monitor beep, 0.1 s', 'monitor beep hospital edu48'),
    'foley_forceps-clink-tiny_01': ('sfx', 'foley', lambda: shot('forceps_v3'), 'forceps_v3', False, None, 'Tiny steel forceps clink', 'forceps steel clink edu48'),
    'foley_zip-bag-crinkle_01': ('sfx', 'foley', lambda: shot('bag_v3'), 'bag_v3', False, None, 'Small plastic zip-bag crinkle, 0.35 s', 'plastic bag crinkle edu48'),
    'comedy_plastic-pop-cheeky_01': ('sfx', 'comedy', lambda: shot('pop_v3'), 'pop_v3', False, None, 'One small dry round plastic pop, 0.1 s, cheeky', 'pop plastic comic edu48'),
    'comedy_kettle-breath-whistle-far_02': ('sfx', 'comedy', whistle_far_now, 'whistle_v2', False, None, 'The far breath whistle with a quick 20 ms onset, 1.07 s, for a hit before a line', 'whistle kettle far comedy accent edu48'),
    'comedy_plastic-pop-cheeky_03': ('sfx', 'comedy', pop_dense, 'popfull_v3', False, None, 'One single small dry round plastic pop, dense (soft-clipped), 0.11 s, cheeky', 'pop plastic comic accent edu48'),
}


def folder(sid):
    return sid.split('_')[0]


def build(out):
    os.makedirs(out, exist_ok=True)
    for sid, (_, _, make, take, loop, lufs, *_rest) in SOUNDS.items():
        a = make()
        tmp, path = os.path.join(out, sid + '.f32.wav'), os.path.join(out, sid + '.wav')
        a = a / max(1.0, np.abs(a).max())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', tmp],
                       input=a.astype(np.float32).tobytes(), check=True)
        peak = 20 * np.log10(np.abs(a).max())
        gain = -1.0 - peak
        if lufs is not None:
            r = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
            now = float(r.rsplit('I:', 1)[1].split('LUFS')[0])
            gain = min(lufs - now, -1.0 - peak)  # linear gain only; the peak ceiling wins
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'volume={gain:.2f}dB', '-ar', str(SR), '-c:a', 'pcm_s24le', path], check=True)
        os.remove(tmp)
        source = json.load(open(os.path.join(RAW, f'ep48-{take}.wav.json')))
        json.dump({'kind': 'process', 'script': 'scripts/edu-series/ep48/short/sound-build.py', 'take': f'ep48-{take}.wav',
                   'gain_db': round(float(gain), 2), 'seconds': round(len(a) / SR, 3), 'source': source},
                  open(path + '.json', 'w'), ensure_ascii=False, indent=2)
        print(f'{sid:40s} {len(a) / SR:6.2f}s gain {gain:6.1f}')


def run(*cmd):
    subprocess.run([sys.executable, '-I', *cmd], check=True, cwd=ROOT, stdout=subprocess.DEVNULL)


def file(out):
    ids = []
    for sid, (kind, category, _, take, loop, _, desc, tags) in SOUNDS.items():
        args = ['scripts/sound-library.py', 'file', os.path.join(out, sid + '.wav'), f'{kind}/{category}/{sid}',
                '--description', desc + '. Generated (Stable Audio 3), measured, not listened. EDU-EP48.', '--tags', tags,
                '--first-used-by', 'Reels Creator / EDU-EP48', '--picked', f'take ep48-{take}.wav, picked by measurement']
        if loop: args.append('--loop')
        if not os.path.exists(os.path.join(STORE, 'library/sound', kind, category, sid + '.wav')):
            run(*args)
        run('scripts/store.py', 'use', f'library/sound/{kind}/{category}/{sid}.wav', f'public/sfx/{category}/{sid}.wav', '--episode', EPISODE)
        ids.append(sid)
    path = os.path.join(ROOT, 'public/sfx/NOTICE')
    if 'EDU-EP48-SHORT' not in open(path).read():
        open(path, 'a').write('\nEDU-EP48-SHORT (Ton). Generated with audio-studio-mcp / Stable Audio 3 medium, measured, not listened: '
                              + ', '.join(ids) + '.\nLicense: Stability AI Community License (generated audio; commercial-use '
                              "eligibility is the user's decision, see the library NOTICE.md).\n")
    print('filed and locked', len(ids))


if __name__ == '__main__':
    if sys.argv[1] == 'build': build(sys.argv[2])
    elif sys.argv[1] == 'file': file(sys.argv[2])
    else: sys.exit('usage: build <outdir> | file <outdir>')
