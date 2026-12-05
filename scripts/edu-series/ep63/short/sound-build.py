"""EDU-EP63 sound edit recipe (Ton, W5.2s). Cuts and layers the raw Stable Audio 3 takes (library/sound/_raw/e63-*.wav, audio-studio generate_audio),
processes each with the audio-studio process_audio code (48 kHz; one-shots peak -1 dBFS; beds, ambience and loops -14 LUFS)
and files them. Takes: audio-studio generate_audio, seeds 63000 + 10 * job index (3-4 variations each); prompts, seeds and settings are in each raw sidecar. Not listened to by a person.
Run with the audio-studio venv python (numpy), env AUDIO_STUDIO_OUTPUT_DIR=$HOME/ReelsStore/library/sound/_raw and
PYTHONPATH=<audio-studio-mcp>/src (so not -I). Filed targets are skipped; pass names to build only those."""
import asyncio, glob, json, os, subprocess, sys, wave
import numpy as np
SR = 44100
FPS = 30
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
LIB = os.path.expanduser('~/ReelsStore/library/sound'); R = LIB + '/_raw'
OUT = ROOT + '/out/edu63/sound-cut'; os.makedirs(OUT, exist_ok=True)


def src(name):
    return f'{R}/e63-{name}.wav' if not name.startswith('lib:') else glob.glob(f'{LIB}/*/*/{name[4:]}.wav')[0]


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


# CAL-flip: library foley_calendar-page-tear_01 fits (the generated e63-calflip takes were measured and not used)
# raw take picked per cue after measurement (duration, onset, burst count, tail, spectral centroid); P['x'] = variation number
P = dict(slap=3, whoop=4, squeak=2, stamp=1, freeze=1, horn=1, sled=1, clunk=2, tally=1, switch=2, tune=3, ghost=1, stomp=2, whistle=3,
         fwump=1, murmur=2, knee=1, groove=1, vamp=3, march=1, mall=2, lab=1, imagine=1, eschum=3)
def v(n): return f'{n}_v{P[n]}'
def one(name, d, **kw): return lazy(lambda: [hit(v(name), d, **kw)])


def pitch(r): return f'asetrate=44100*{r},aresample=44100'


SFX = dict(normalize='peak', peak_ceiling_db=-1.0)
LOUD = dict(normalize='loudness', target_lufs=-14.0, peak_ceiling_db=-1.0)


def LOOP(ms): return dict(LOUD, loop=True, loop_crossfade_ms=ms)


# CAL-flip: library foley_calendar-page-tear_01 fits (the generated e63-calflip takes were measured and not used)
# raw take picked per cue after measurement (see the cue sheet notes); P[name] = variation number
P = dict(knee=2, chicken=1, rope=2, step=1, phone=2, thunder=1, zip=3, ping=1, siren=1, cart=1, inflate=4, snare=3, crash=3,
         aerobic=1, tuba=3, vamp=4, bedbath=1, bedgym=1, bedstairs=3, bedthigh=2, thighslap=4, **{'sustain-trom': 4})
def v(n): return f'{n}_v{P[n]}'
def one(name, d, **kw): return lazy(lambda: [hit(v(name), d, **kw)])


def rimshot():
    """ba-dum-tss from two generated parts: snare, a lower snare ("dum"), then a crash choked at the end. 20 frames = ends at the cut."""
    D = 20 / FPS
    return [hit(v('snare'), .16, at=0.0, norm=-1, fo=.03),
            hit(v('snare'), .16, at=.14, norm=-3, fo=.03, af=pitch(.85)),
            hit(v('crash'), D - .27, at=.27, norm=-1, fo=.02)]


def inflate_small(): return [hit(v('inflate'), .5, norm=-2, fo=.1, af=pitch(1.12))]


J = [
 # music
 ('aerobic', 'music/bed/bed_aerobics-synthpop-gated-128_01', lazy(lambda: [seg(v('aerobic'), 0, None, fi=.003, fo=.01, af='highpass=f=55')]), LOUD, False,
  'Cheesy 80s aerobics synth-pop, gated snare, slap bass, sparkly synth, 128 BPM, 15 s, drums from the first beat, no loop', 'aerobics,80s,synth-pop,128bpm,comedy,gym'),
 ('tuba', 'music/bed/bed_tuba-sad-walk-76_01', lazy(lambda: [seg(v('tuba'), 0, 5.0, fi=.003, fo=.02)]), LOUD, False,
  'Slow sad comic tuba walking bass, about 76 BPM, 5 s, stops dead', 'tuba,walk,sad,comic,76bpm,stairs'),
 ('vamp', 'music/bed/bed_science-vamp-pizz-glock-100_01', lazy(lambda: [seg(v('vamp'), .26, d=7.2, fi=.003, fo=.01)]), LOUD, False,
  'Light curious science-show vamp, pizzicato and glockenspiel ticking figure, about 100 BPM, 7.2 s, hard stop', 'vamp,science,pizzicato,glockenspiel,100bpm'),
 # beds
 ('bath', 'ambience/room/room_bath-tile-fan-hush_01', lazy(lambda: [seg(v('bedbath'), .4, 11.4, fi=.01, fo=.01)]), LOOP(1500), True,
  'Small hard-tiled bathroom before dawn: faint exhaust-fan hum, hush, short tile reflection, 9.5 s loop', 'bathroom,tile,fan,hum,hush,loop'),
 ('gym', 'ambience/room/room_gym-aircon-treadmill_01', lazy(lambda: [seg(v('bedgym'), .4, 11.4, fi=.01, fo=.01)]), LOOP(1500), True,
  'Mid-size hard-floored gym: air-con hum, treadmill whir far off, roomy, no music, 9.5 s loop', 'gym,aircon,treadmill,room-tone,loop'),
 ('gym-replay', 'ambience/room/room_gym-aircon-replay-thin_01', lazy(lambda: [seg(v('bedgym'), .4, 11.4, fi=.01, fo=.01, af='highpass=f=120,lowpass=f=900')]), LOOP(1500), True,
  'The gym room tone filtered and thinned (replay grade), 9.5 s loop', 'gym,aircon,replay,filtered,thin,loop'),
 ('stairs', 'ambience/room/room_stairwell-concrete-traffic_01', lazy(lambda: [seg(v('bedstairs'), .4, 11.4, fi=.01, fo=.01)]), LOOP(1500), True,
  'Tall concrete stairwell: long echo hush, far traffic through a slit window, 9.5 s loop', 'stairwell,concrete,echo,traffic,loop'),
 ('thigh', 'ambience/room/room_body-warm-hum-inside_01', lazy(lambda: [seg(v('bedthigh'), .4, 9.4, fi=.01, fo=.01)]), LOOP(1000), True,
  'Soft warm low hum, like being inside something alive, very quiet, no pulse, 8 s loop', 'body,hum,warm,drone,quiet,loop'),
 # one-shots
 ('knee', 'sfx/foley/foley_door-hinge-creak-knee_01', lazy(lambda: [hit(v('knee'), .6, norm=-1, fo=.08)]), SFX, False,
  'One slow rusty wooden-door-hinge creak compressed to 0.6 s, close and dry: a sore knee as a rusty hinge', 'creak,door,hinge,knee,comic,wood'),
 ('chicken', 'sfx/comedy/comedy_rubber-chicken-squeak_01', lazy(lambda: [seg(v('chicken'), .52, d=.22, norm=-1, fo=.04)]), SFX, False,
  'One quick rubber-chicken squeeze squawk, high and silly, 0.22 s, dry', 'rubber-chicken,squeak,squawk,toy,comic'),
 ('rope', 'sfx/foley/foley_nylon-rope-creak-regrip_01', one('rope', .3, norm=-1, fo=.06), SFX, False,
  'Stiff braided nylon rope stretching and creaking on a metal handle, one short strained creak, 0.3 s', 'rope,nylon,creak,strain,metal'),
 ('step', 'sfx/foley/foley_sneaker-step-concrete-stairwell_01', one('step', .25, norm=-1, fo=.08), SFX, False,
  'One light quick rubber-soled sneaker tap on a concrete stair tread, crisp, slight stairwell echo, 0.25 s', 'sneaker,step,concrete,stairs,footstep'),
 ('step-dry', 'sfx/foley/foley_sneaker-step-concrete-landing-dry_01', lazy(lambda: [hit(v('step'), .14, norm=-2, fo=.04, af='highpass=f=200')]), SFX, False,
  'The sneaker tap on concrete cut short and drier (flat landing floor, little echo), 0.14 s', 'sneaker,step,concrete,landing,dry'),
 ('phone', 'sfx/foley/foley_phone-murmur-warm_01', lazy(lambda: [seg(v('phone'), .2, 7.8, fi=.3, fo=.3, norm=-1)]), SFX, False,
  'Warm muffled chatty murmur from a phone speaker held at an ear, no words, 7.6 s', 'phone,murmur,chatter,muffled,warm'),
 ('thunder', 'sfx/weather/weather_thunder-comic-stairwell_01', lazy(lambda: [seg(v('thunder'), 0, .8, norm=-1, fo=.2)]), SFX, False,
  'Small cartoon-sized rolling thunder rumble, far, echoing stairwell, 0.8 s', 'thunder,rumble,comic,stairwell'),
 ('zip', 'sfx/foley/foley_suitcase-zip-tiny_01', one('zip', .22, norm=-1, fo=.04), SFX, False,
  'One quick tiny suitcase zip, light bright metal teeth, 0.22 s', 'zip,suitcase,tiny,foley'),
 ('ping', 'sfx/foley/foley_thread-snap-ping_01', one('ping', .12, norm=-1, fo=.03), SFX, False,
  'One taut thin thread snapping with a tiny bright ping, 0.12 s', 'thread,snap,ping,bright'),
 ('siren', 'sfx/comedy/comedy_toy-siren-wobble_01', one('siren', 1.5, norm=-1, fo=.12), SFX, False,
  'Tiny wind-up toy siren wobbling in pitch, thin and cute, 1.5 s, a toy and not a real emergency vehicle', 'siren,toy,wobble,cartoon,wind-up'),
 ('cart', 'sfx/foley/foley_toy-cart-wheels-plastic_01', one('cart', 1.0, norm=-1, fo=.1), SFX, False,
  'Small hard plastic toy cart wheels rattling on a smooth floor, 1 s', 'cart,wheels,plastic,toy,rattle'),
 ('inflate', 'sfx/comedy/comedy_balloon-inflate-squeak_01', one('inflate', 1.5, norm=-1, fo=.15), SFX, False,
  'Rubber balloon slowly inflating with a long uncomfortable rising squeak, 1.5 s', 'balloon,inflate,squeak,rubber'),
 ('inflate-small', 'sfx/comedy/comedy_balloon-inflate-squeak_02', lazy(inflate_small), SFX, False,
  'Short higher balloon squeak, a small puff, 0.5 s', 'balloon,inflate,squeak,small'),
 # BOARD-R4: SLAP-thigh, take v4 of seeds 63900-63903 (4 variations; v4 chosen by measure: single first burst, onset 0.035 s, -30 dB in 60 ms, centroid 5.2 kHz). 0.14 s = 4 f.
 ('thighslap', 'sfx/foley/foley_palm-slap-thigh-gym-shorts_01', lazy(lambda: [hit(v('thighslap'), .14, norm=-1, fo=.04)]), SFX, False,
  'One bright dry palm smack on a bare thigh through thin gym shorts, close, a little roomy, 0.14 s (4 f), no tail', 'slap,palm,thigh,skin,gym-shorts,foley,comic'),
 ('rimshot', 'sfx/comedy/comedy_rimshot-ba-dum-tss_01', lazy(rimshot), SFX, False,
  'Dry close rimshot, two snare hits then a crash cymbal choked on the last frame, 0.667 s (20 f), no tail', 'rimshot,ba-dum-tss,snare,cymbal,comedy,button'),
 # R3 user note on B05-SH03 (5 Dec 2026): the cymbal ending becomes one held note of 1.0 s (30 f) from f1606 to the last frame; take v4 of seeds 63950-63953 (4 variations) chosen by measure:
 # single note, no dip or retrigger (v1 has a -24 dB dip at 0.7 s, v2 stops abruptly at 2.2 s, v3 wanders), clean onset, smooth decay (-2 to -14 dB over 2 s). Fade-out 0.4 s so it ends clean on the last frame.
 ('sustain-end', 'sfx/comedy/comedy_trombone-sad-held-note_01', lazy(lambda: [hit(v('sustain-trom'), 1.0, norm=-1, fo=.4)]), SFX, False,
  'One lone muted sad-trombone note held and slowly decaying, close and dry, 1.0 s (30 f) with a 0.4 s fade-out: the held ending button', 'trombone,sad,held,sustain,comedy,ending,button'),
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
                  peak_ceiling_db=-1.0, loop=False, loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, format='wav', sample_rate=48000, ogg_quality=0.6, title=f'e63-proc-{name}')
        kw.update(proc)
        res = await server.process_audio(p, **kw)
        out = res.get('path') or res['output']
        cmd = ['python3', '-I', ROOT + '/scripts/sound-library.py', 'file', out, target, '--description', desc, '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP63-SHORT']
        if loop: cmd.append('--loop')
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(name, r.returncode, res.get('seconds'), res.get('lufs'), res.get('loudnorm_mode'), '' if not r.returncode else (r.stdout + r.stderr)[-300:])


asyncio.run(main())
