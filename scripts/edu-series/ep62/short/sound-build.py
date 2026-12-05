"""EDU-EP62 sound edit recipe (Ton, W5.2s). Cuts and layers the raw Stable Audio 3 takes (library/sound/_raw/e62-*.wav, audio-studio generate_audio),
processes each with the audio-studio process_audio code (48 kHz; one-shots peak -1 dBFS; beds, ambience and loops -14 LUFS)
and files them. Takes: audio-studio generate_audio, seeds 62000 + 10 * job index (3-4 variations each); prompts, seeds and settings are in each raw sidecar. Not listened to by a person.
Run with the audio-studio venv python (numpy), env AUDIO_STUDIO_OUTPUT_DIR=$HOME/ReelsStore/library/sound/_raw and
PYTHONPATH=<audio-studio-mcp>/src (so not -I). Filed targets are skipped; pass names to build only those."""
import asyncio, glob, json, os, subprocess, sys, wave
import numpy as np
SR = 44100
FPS = 30
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
LIB = os.path.expanduser('~/ReelsStore/library/sound'); R = LIB + '/_raw'
OUT = ROOT + '/out/edu55/sound-cut'; os.makedirs(OUT, exist_ok=True)


def src(name):
    return f'{R}/e62-{name}.wav' if not name.startswith('lib:') else glob.glob(f'{LIB}/*/*/{name[4:]}.wav')[0]


def load(name, af=None):
    a = ['ffmpeg', '-v', 'error', '-i', src(name)] + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)


def onset(name, after=0.0, rel=-28.0):
    """Seconds of the first sample after `after` within `rel` dB of the take's peak, minus 4 ms."""
    x = np.abs(load(name)).max(1); i = int(after * SR)
    j = i + int(np.argmax(x[i:] > x.max() * 10 ** (rel / 20)))
    return max(0.0, j / SR - .004)


def seg(name, s=0.0, e=None, at=0.0, gain=0.0, fi=0.003, fo=0.02, af=None, norm=None, d=None):
    x = load(name, af)
    if d is not None: e = s + d
    x = x[int(s * SR):None if e is None else int(e * SR)].copy()
    for n, sl, r in ((int(fi * SR), slice(None, int(fi * SR)), (0, 1)), (int(fo * SR), slice(-int(fo * SR), None), (1, 0))):
        if n: x[sl] *= np.linspace(*r, n)[:, None]
    if norm is not None: x *= 10 ** (norm / 20) / (np.abs(x).max() + 1e-9)
    return (at, x * 10 ** (gain / 20), dict(source=os.path.basename(src(name)), start=round(s, 3), end=None if e is None else round(e, 3), at=round(at, 3), gainDb=gain, fadeIn=fi, fadeOut=fo, filter=af, peakTo=norm))


def hit(name, d, after=0.0, **kw):
    return seg(name, s=onset(name, after), d=d, **kw)


def pitch(r): return f'asetrate=44100*{r},aresample=44100'


def mix(segs, length=None):
    n = int(round((length or max(a + len(x) / SR for a, x, _ in segs)) * SR)); y = np.zeros((n, 2))
    for at, x, _ in segs:
        i = int(round(at * SR)); m = min(len(x), n - i)
        if m > 0: y[i:i + m] += x[:m]
    return y


def save(path, y):
    p = np.abs(y).max()
    if p > .89: y = y * .89 / p
    d = (np.clip(y, -1, 1) * (2 ** 23 - 1)).astype('<i4').tobytes()
    b = np.frombuffer(d, np.uint8).reshape(-1, 4)[:, :3].tobytes()
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); w.writeframes(b)


def lazy(build, length=None):
    """A recipe: `build` returns segments; they are cut and mixed only when the target is built."""
    def run():
        s = build()
        return mix(s, length), [x[2] for x in s]
    return run


SFX = dict(normalize='peak', peak_ceiling_db=-1.0)
LOUD = dict(normalize='loudness', target_lufs=-14.0, peak_ceiling_db=-1.0)


def LOOP(ms): return dict(LOUD, loop=True, loop_crossfade_ms=ms)


F = 1 / FPS
BAR = 4 * 60 / 112
# raw take picked per cue after measurement (duration, onset, burst count, tail, spectral centroid); P['x'] = variation number
P = dict(slap=3, whoop=4, squeak=2, stamp=1, freeze=1, horn=1, sled=1, clunk=2, tally=1, switch=2, tune=3, ghost=1, stomp=2, whistle=3,
         fwump=1, murmur=2, knee=1, groove=1, vamp=3, march=1, mall=2, lab=1, imagine=1, eschum=3)
def v(n): return f'{n}_v{P[n]}'
def one(name, d, **kw): return lazy(lambda: [hit(v(name), d, **kw)])


def step():
    """Footfall on moving ribbed steel: the library hollow step (rubber on steel) with a soft flip-flop slap on top."""
    lib = 'lib:foley_bus-step-ribbed-steel_01'
    return [seg(lib, onset(lib), d=.34, norm=-4, fo=.06), hit('slap_v1', .16, norm=-10, fo=.04, at=0.0)]


def ghostrev():
    at, x, meta = hit(v('ghost'), .6, norm=-3, fo=.0)
    meta = dict(meta, reversed=True)
    return [(at, x[::-1].copy(), meta)]


def tune(r): return lazy(lambda: [hit(v('tune'), .3, norm=-2, fo=.05, af=pitch(r))])


J = [
 # music (112 BPM family)
 ('groove', 'music/bed/bed_marimba-pizz-groove-112_01', lazy(lambda: [seg(v('groove'), 0, 8 * BAR, fi=.003, fo=0, af='highpass=f=55')]), LOOP(100), True,
  'Bouncy, slightly clumsy marimba and pizzicato comedy groove, light tuba, shaker and woodblock, 112 BPM, 8 bars (17.14 s), loop', 'comedy,marimba,pizzicato,groove,112bpm,loop'),
 ('vamp', 'music/bed/bed_science-vamp-pizz-glock-112_01', lazy(lambda: [seg(v('vamp'), 0, 6.8, fo=.01)]), LOUD, False,
  'Tidy ticking science-show vamp, pizzicato and glockenspiel, 112 BPM, 6.8 s, hard stop (to be killed by a record scratch)', 'vamp,science,pizzicato,glockenspiel,ticking'),
 ('march', 'music/bed/bed_toy-march-snare-tuba-112_01', lazy(lambda: [seg(v('march'), 0, 3.7, fo=.01)]), LOUD, False,
  'Cheeky toy-soldier march, snare and tuba oom-pah, 112 BPM, 3.7 s, ends dead', 'march,snare,tuba,comedy,cheeky'),
 # beds
 ('mall', 'ambience/room/room_mall-atrium-bed_01', lazy(lambda: [seg(v('mall'), .3, 13.5, fi=.01, fo=.01)]), LOOP(1500), True,
  'Big bright mall atrium: distant chatter, footsteps on stone, faint escalator hum far behind, reverberant, 13 s loop', 'mall,atrium,crowd,chatter,reverberant,loop'),
 ('mall-memory', 'ambience/room/room_mall-atrium-memory_01', lazy(lambda: [seg(v('mall'), .3, 13.5, fi=.01, fo=.01, af='lowpass=f=2200,volume=-3dB')]), LOOP(1500), True,
  'The mall atrium bed filtered and softer (flashback grade), 13 s loop', 'mall,atrium,memory,filtered,loop'),
 ('mall-replay', 'ambience/room/room_mall-atrium-replay-airy_01', lazy(lambda: [seg(v('mall'), .3, 13.5, fi=.01, fo=.01, af='highpass=f=120,lowpass=f=900')]), LOOP(1500), True,
  'The mall atrium bed nearly gone, low and airy (replay grade), 13 s loop', 'mall,atrium,replay,airy,low,loop'),
 ('lab', 'ambience/room/room_lab-fluorescent-motor_01', lazy(lambda: [seg(v('lab'), .3, 11.2, fi=.01, fo=.01)]), LOOP(800), True,
  'Small dry lab room: steady fluorescent hum and a sled motor idling, 11 s loop', 'lab,fluorescent,hum,motor,room-tone,loop'),
 ('imagine', 'ambience/room/room_hush-empty-hall_01', lazy(lambda: [seg(v('imagine'), .3, 7.0, fi=.01, fo=.01)]), LOOP(1000), True,
  'Near silence, a very soft airy room tone of a large empty hall, 7 s loop', 'room-tone,hush,airy,quiet,loop'),
 ('eschum', 'ambience/mechanical/mechanical_escalator-hum-clacks_01', lazy(lambda: [seg(v('eschum'), .3, 9.8, fi=.01, fo=.01)]), LOOP(800), True,
  'Running escalator: steady low motor hum with soft rhythmic step clacks about every half second, reverberant atrium, 9.5 s loop', 'escalator,hum,clack,mall,loop'),
 # one-shots
 ('slap', 'sfx/foley/foley_flipflop-slap-steel_01', one('slap', .25, norm=-1, fo=.06), SFX, False, 'One flat rubber flip-flop slapping hard onto ribbed steel, sharp bright transient with a tiny steel ring, 0.25 s', 'flipflop,slap,steel,rubber,foley'),
 ('whoop', 'sfx/comedy/comedy_cartoon-whoop-lurch_01', one('whoop', .5, norm=-1, fo=.05), SFX, False, 'Cartoon slide-whistle whoop rising fast, light and silly, 0.5 s', 'whoop,slide-whistle,cartoon,lurch'),
 ('squeak', 'sfx/foley/foley_handrail-palm-squeak_01', one('squeak', .3, norm=-2, fo=.05), SFX, False, 'A palm squeaking on a black rubber escalator handrail, short, 0.3 s', 'handrail,squeak,rubber,palm'),
 ('squeak2', 'sfx/foley/foley_handrail-palm-squeak_02', lazy(lambda: [hit('squeak_v3', .5, norm=-2, fo=.08)]), SFX, False, 'Longer squeak of hands sliding up a rubber handrail, 0.5 s', 'handrail,squeak,rubber,slide'),
 ('stamp', 'sfx/foley/foley_flipflop-stamp-steel_01', one('stamp', .3, norm=-1, fo=.07), SFX, False, 'A flip-flop stamped flat on steel, dull rubber smack with a short metal ring, 0.3 s', 'flipflop,stamp,steel,rubber'),
 ('freeze', 'sfx/comedy/comedy_freeze-tick-hush_01', lazy(lambda: [hit(v('freeze'), 1.0, norm=-2, fo=.3)]), SFX, False, 'Short glassy tick, then the air goes to a hush, 1 s', 'freeze,tick,glass,hush'),
 ('horn', 'sfx/stinger/stinger_horn-two-note-proud_01', lazy(lambda: [hit(v('horn'), .7, norm=-1, fo=.15)]), SFX, False, 'Proud little two-note comic horn ta-da, bright, 0.7 s', 'horn,ta-da,brass,comic,button'),
 ('sled', 'sfx/mechanical/mechanical_sled-motor-whir_01', lazy(lambda: [seg(v('sled'), 0, 2.0, fi=.1, fo=.3)]), SFX, False, 'Small electric motor winding up as a lab sled glides, smooth mid-pitched whir, 2 s', 'sled,motor,whir,electric,lab'),
 ('sled2', 'sfx/mechanical/mechanical_sled-motor-whir_02', lazy(lambda: [seg(v('sled'), 0, 1.0, fi=.08, fo=.25)]), SFX, False, 'Shorter whir of the same sled motor, 1 s', 'sled,motor,whir,short'),
 ('clunk', 'sfx/mechanical/mechanical_sled-brake-clunk_01', one('clunk', .4, norm=-1, fo=.1), SFX, False, 'Hard mechanical clunk of a brake locking, heavy steel, 0.4 s', 'brake,clunk,steel,sled'),
 ('tally', 'sfx/mechanical/mechanical_tally-counter-click_01', one('tally', .12, norm=-1, fo=.03), SFX, False, 'One crisp click of a handheld tally counter, 0.12 s', 'tally,counter,click,plastic'),
 ('switch', 'sfx/mechanical/mechanical_rocker-switch-clack_01', one('switch', .2, norm=-1, fo=.04), SFX, False, 'One chunky plastic rocker-switch clack, 0.2 s', 'switch,rocker,plastic,clack'),
 ('step', 'sfx/foley/foley_flipflop-step-moving-steel_01', lazy(step), SFX, False, 'Flip-flop footfall on moving ribbed steel: hollow rubber step with a soft slap, 0.35 s', 'flipflop,step,steel,footstep'),
 ('tune1', 'sfx/ui/ui_dial-lock-shimmer_01', tune(1.0), SFX, False, 'Soft glassy click-shimmer like a dial snapping into place, 0.3 s (step 1 of 3 rising)', 'dial,lock,shimmer,glass'),
 ('tune2', 'sfx/ui/ui_dial-lock-shimmer_02', tune(1.122), SFX, False, 'The dial snap, one tone higher (step 2 of 3)', 'dial,lock,shimmer,glass,pitch'),
 ('tune3', 'sfx/ui/ui_dial-lock-shimmer_03', tune(1.26), SFX, False, 'The dial snap, two tones higher (step 3 of 3)', 'dial,lock,shimmer,glass,pitch'),
 ('ghost', 'sfx/whoosh/whoosh_ghost-sparkle-rise_01', one('ghost', .6, norm=-1, fo=.12), SFX, False, 'Playful airy ghost whoosh rising with a soft sparkle tail, 0.6 s', 'ghost,whoosh,sparkle,air'),
 ('ghostrev', 'sfx/whoosh/whoosh_ghost-sparkle-rise_02', lazy(ghostrev), SFX, False, 'The ghost whoosh reversed, a small suck back in, 0.6 s', 'ghost,whoosh,reversed'),
 ('stomp', 'sfx/foley/foley_toy-boot-stomp-steel_01', one('stomp', .3, norm=-1, fo=.08), SFX, False, 'Toy-like cartoon-heavy boot stomp on steel, 0.3 s', 'stomp,boot,toy,steel,march'),
 ('whistle', 'sfx/comedy/comedy_referee-whistle-blast_01', one('whistle', .28, norm=-1, fo=.04), SFX, False, 'One sharp shrill referee whistle blast, 0.28 s', 'whistle,referee,blast,shrill'),
 ('fwump', 'sfx/foley/foley_cardboard-box-fwump_01', one('fwump', .6, norm=-1, fo=.12), SFX, False, 'Empty cardboard box flying up: light hollow whoosh and flap, 0.6 s', 'cardboard,box,fwump,hollow'),
 ('murmur', 'sfx/crowd/crowd_shoppers-murmur-giggle_01', lazy(lambda: [seg(v('murmur'), 0, 2.6, fi=.3, fo=.25, norm=-2)]), SFX, False, 'Small crowd of shoppers murmuring, swelling, one stifled giggle, mall atrium, 2.6 s', 'crowd,murmur,giggle,mall'),
 ('knee', 'sfx/foley/foley_knee-cotton-thud_01', one('knee', .22, norm=-1, fo=.06), SFX, False, 'A knee in cotton landing on a steel step, soft dull thud, 0.22 s', 'knee,thud,cotton,steel'),
]


async def main():
    from audio_studio_mcp import server
    want = set(sys.argv[1:])
    for name, target, recipe, proc, loop, desc, tags in J:
        if want and name not in want: continue
        if os.path.exists(f'{LIB}/{target}.wav'): print('exists', target); continue
        y, edits = recipe()
        p = f'{OUT}/{name}.wav'; save(p, y)
        first = f"{R}/{edits[0]['source']}.json"
        meta = json.load(open(first)) if os.path.exists(first) else {}
        meta.update(kind='edit', file=name + '.wav', seconds=round(len(y) / SR, 3), edit=edits)
        json.dump(meta, open(p + '.json', 'w'), indent=1)
        kw = dict(start_seconds=0.0, end_seconds=None, trim_silence=False, silence_threshold_db=-50.0, mono=False, normalize='none', target_lufs=-16.0,
                  peak_ceiling_db=-1.0, loop=False, loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, format='wav', sample_rate=48000, ogg_quality=0.6, title=f'e62-proc-{name}')
        kw.update(proc)
        res = await server.process_audio(p, **kw)
        out = res.get('path') or res['output']
        cmd = ['python3', '-I', ROOT + '/scripts/sound-library.py', 'file', out, target, '--description', desc, '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP62-SHORT']
        if loop: cmd.append('--loop')
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(name, r.returncode, res.get('seconds'), res.get('lufs'), res.get('loudnorm_mode'), '' if not r.returncode else (r.stdout + r.stderr)[-300:])


asyncio.run(main())
