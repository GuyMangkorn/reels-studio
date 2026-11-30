"""EDU-EP55 sound edit recipe (Ton, W5.2s). Cuts and layers the raw Stable Audio 3 takes (library/sound/_raw/e55-*.wav),
processes each with the audio-studio process_audio code (48 kHz; one-shots peak -1 dBFS; beds, ambience and loops -14 LUFS)
and files them. Takes: audio-studio generate_audio, seeds 55000 + 10 * job index (3-4 variations each), plus e55-whooshb (seed 55900, cfg 4,
airy riser) for the whoosh; prompts, seeds and settings are in each raw sidecar. Not listened to by a person.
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
    return f'{R}/e55-{name}.wav' if not name.startswith('lib:') else glob.glob(f'{LIB}/*/*/{name[4:]}.wav')[0]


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
BAR = 4 * 60 / 128
# raw take picked per cue after measurement (duration, envelope bursts, spectrogram); P['x'] = variation number
P = dict(blip=2, steps=1, clunk=3, klaxon=3, shutter=1, phone=1, block=2, clack=2, creak=3, brass=1, stretch=1, floorsq=3, knob=3, hum=1, pipe=3, shower=3, soleq=1, whooshb=1)
def v(n): return f'{n}_v{P[n]}'


def one(name, d, **kw): return lazy(lambda: [hit(v(name), d, **kw)])


def taps():
    """A tap every 4 frames, eight slices of two takes, 32-frame loop."""
    src_ = []
    for n in ('taps_v1', 'taps_v2'):
        t = 0.0
        for _ in range(4):
            a = onset(n, t); src_.append((n, a)); t = a + .16
    order = (0, 4, 1, 5, 2, 6, 3, 7)
    return [seg(src_[k][0], src_[k][1], d=.11, at=i * 4 * F, norm=-3 - (i % 2) * 2.5, fo=.04) for i, k in enumerate(order)]


def tick_bed():
    """Hall tone with one soft fan tick every 1.2 s (a low-passed key tink)."""
    s = [seg('hall_v1', .5, 11.3, fi=.01, fo=.01, norm=-8)]
    a = onset('tink_v2')
    return s + [seg('tink_v2', a, d=.05, at=.35 + 1.2 * i, norm=-14 - (i % 2) * 3, af='lowpass=f=2600', fo=.02) for i in range(9)]


def whoosh():
    """Rising air (round-two take) into the round-one pop 0.4 s in."""
    a = 0.50  # the swell's last 0.4 s, peaking into the pop
    return [seg('whooshb_v' + str(P['whooshb']), a, d=.40, norm=-7, fi=.25, fo=.02), seg('whoosh_v4', onset('whoosh_v4', rel=-12), d=.12, at=.40, norm=-2, fo=.05)]


def block():
    """Short UI swoosh (library air swish), then the low digital bonk lifted into 250-600 Hz so a phone speaker plays it."""
    a = onset(v('block'))
    return [seg('lib:whoosh_air-swish-rising_01', .1, .32, norm=-7, fi=.05, fo=.05), seg(v('block'), a, d=.45, at=.17, norm=-2, af=pitch(3.0) + ',highpass=f=180', fo=.05),
            seg(v('block'), a, d=.3, at=.17, norm=-6, af=pitch(4.5) + ',highpass=f=300', fo=.05)]


def knob():
    """Two hard rattles, the second 6 frames after the first."""
    a = onset(v('knob'))
    return [seg(v('knob'), a, d=.19, norm=-1, fo=.03), seg(v('knob'), a, d=.24, at=6 * F, norm=-2, fo=.06, af=pitch(.96))]


def hum():
    """A cheerful tune built from one held hum note of the take (about 366 Hz), re-pitched note by note; the takes alone hold flat notes."""
    tune = [(0, 2), (4, 2), (7, 2), (4, 2), (7, 1), (9, 1), (7, 4), None, (5, 2), (4, 2), (2, 2), (4, 2), (0, 4), None,
            (0, 1), (2, 1), (4, 2), (7, 2), (9, 2), (7, 2), (4, 2), (2, 2), (0, 4)]
    unit, at, out = .134, .05, []
    for n in tune:
        if n is None:
            at += unit * 1.5
            continue
        semi, length = n
        d = unit * length
        out.append(seg('hum_v3', .55 + (len(out) % 4) * .12, d=d + .035, at=at, fi=.035, fo=.07, norm=-5 if semi else -6,
                       af=pitch(round(2 ** ((semi - 3) / 12), 4)) + ',vibrato=f=5.5:d=0.15,lowpass=f=1500'))
        at += d
    return out


def shower():
    """Onset ramp 0-7 f, then steady hiss to frame 124; no fade at the end (hard cut)."""
    return [seg(v('shower'), 1.0, 5.25, fi=7 * F, fo=.002, af='lowpass=f=5500,aecho=0.8:0.7:25|55:0.3|0.2', norm=-3)]


J = [
 # music
 ('groove', 'music/bed/bed_pee-tiptoe-groove_01', lazy(lambda: [seg('groove_v3', 0, 8 * BAR + .1, fi=.003, fo=0, af='highpass=f=55,equalizer=f=1800:t=q:w=0.8:g=4')]), LOOP(100), True, 'Tiptoeing pee-dance comedy groove: pizzicato, tuba, shaker, woodblock, 128 BPM, 8-bar loop', 'comedy,tiptoe,pizzicato,tuba,loop'),
 ('lazy', 'music/bed/bed_lazy-halftime-pizz_01', lazy(lambda: [seg('groovelazy_v3', 0, 5.0, fo=.1, af='highpass=f=55')]), LOUD, False, 'Lazy half-time pizzicato and tuba stroll, 5 s', 'comedy,lazy,pizzicato,half-time'),
 ('tense', 'music/bed/bed_tense-tiptoe-groove_01', lazy(lambda: [seg('groovetense_v3', 0, 4 * BAR + .1, fi=.003, fo=0, af='highpass=f=55')]), LOOP(100), True, 'Tenser tiptoe groove, fast minor pizzicato and staccato tuba, 128 BPM, 4-bar loop', 'comedy,tense,pizzicato,loop'),
 ('vamp', 'music/bed/bed_alarm-vamp-brass-hat_01', lazy(lambda: [seg('vamp_v1', 0, 3.5, fo=.1)]), LOUD, False, 'Cartoon emergency vamp: staccato brass, ticking hi-hat, 136 BPM, 3.5 s', 'vamp,brass,alarm,comedy'),
 ('pad', 'music/bed/bed_warm-fact-pad_01', lazy(lambda: [seg('pad_v2', .2, 4.9, fi=.35, fo=.5)]), LOUD, False, 'Warm clean sustained synth pad, no melody, 4.7 s', 'pad,warm,clean,fact'),
 ('drone', 'music/bed/bed_boss-fight-drone-pulse_01', lazy(lambda: [seg('drone_v3', 0, 9.5, fi=.4, fo=.05, af='highpass=f=40,equalizer=f=200:t=q:w=1:g=5')]), LOUD, False, 'Slow low synth drone with a soft boss-fight drum pulse, ominous comic, 9.5 s', 'drone,boss,pulse,comedy,ominous'),
 # beds
 ('porch', 'ambience/city/city_soi-late-afternoon-birds_01', lazy(lambda: [seg('porch_v2', .3, 13.8, norm=-6), seg('lib:city_motorbike-pass-far_01', 0, 5.0, at=6.0, norm=-14, fi=.8, fo=1.2)]), LOOP(1500), True, 'Quiet Thai soi in late afternoon: birds, one far motorbike, dry outdoor, loop', 'soi,birds,motorbike,afternoon,loop'),
 ('traffic', 'ambience/city/city_traffic-idle-in-car_01', lazy(lambda: [seg('traffic_v1', .3, 5.6, fi=.01, fo=.05, af='equalizer=f=250:t=q:w=0.7:g=9,highpass=f=60')]), LOUD, False, 'Idling traffic jam heard from inside a car, muffled and warm, 5.3 s', 'traffic,idle,car,muffled,jam'),
 ('brain', 'ambience/room/room_toy-control-room-servo_01', lazy(lambda: [seg('brain_v1', .3, 11.4, norm=-5), seg('extractor_v1', .3, 7.0, norm=-18, fi=.5, fo=.5), seg('extractor_v1', .3, 5.0, at=6.4, norm=-18, fi=.5, fo=.3)]), LOOP(800), True, 'Toy control machine room: servo whirs, soft blips, small fan, loop', 'toy,control-room,servo,blips,loop'),
 ('hall', 'ambience/room/room_hall-ceiling-fan-tick_01', lazy(tick_bed), LOOP(500), True, 'Quiet indoor hallway room tone with a ceiling fan tick about every 1.2 s, loop', 'hallway,room-tone,fan,tick,loop'),
 ('extractor', 'ambience/mechanical/mechanical_bathroom-extractor-hum_01', lazy(lambda: [seg('extractor_v1', .3, 7.5)]), LOOP(800), True, 'Bathroom extractor fan hum behind a closed door, loop', 'extractor,fan,bathroom,hum,loop'),
 # one-shots
 ('keys', 'sfx/foley/foley_key-ring-rattle-lock-plate_01', lazy(lambda: [seg('keys_v1', .03, 2.7, norm=-3), seg('keys_v3', .02, 1.2, at=2.45, norm=-3, fi=.05, fo=.15)]), SFX, False, 'Brass key ring rattling on a lock plate in frantic jabs, 3.6 s', 'keys,rattle,brass,lock,frantic'),
 ('keys-burst', 'sfx/foley/foley_key-ring-rattle-lock-plate_02', lazy(lambda: [hit('keys_v4', .45, norm=-1, fo=.08)]), SFX, False, 'One short burst of key rattle on a lock plate, 0.45 s', 'keys,rattle,burst'),
 ('taps', 'sfx/foley/foley_leather-sole-taps-4f_01', lazy(taps, 32 * F), SFX, True, 'Leather office soles tapping terracotta tile every 4 frames at 30 fps, 32-frame loop', 'footsteps,tap,leather,tile,loop'),
 ('stamp', 'sfx/foley/foley_sole-stamp-tile_01', lazy(lambda: [hit('taps_v4', .16, norm=-1, fo=.05, af=pitch(.75))]), SFX, False, 'One heavier leather sole stamp on tile', 'stamp,sole,tile'),
 ('bag', 'sfx/foley/foley_grocery-bag-drop-tile_01', lazy(lambda: [seg('bag_v2', .60, 1.45, fi=.02, fo=.12)]), SFX, False, 'Plastic grocery bag rustling as it falls, soft thud on tile with a vegetable bump, 0.85 s', 'bag,plastic,drop,thud'),
 ('tink', 'sfx/foley/foley_key-tink-brass-plate_01', lazy(lambda: [hit('tink_v2', .09, norm=-2), seg('lib:ui_notification-ding_01', 0, .15, norm=-15, af=pitch(.85), fo=.1)]), SFX, False, 'Brass key tip tapping a brass plate, one small bright tink, 0.15 s', 'key,tink,brass,metal'),
 ('jangle', 'sfx/foley/foley_key-ring-jangle-big_01', lazy(lambda: [seg('keys_v3', .02, 1.5, norm=-3, fo=.2), seg('jangle_v3', .25, 1.45, norm=-8, af=pitch(.6), fo=.3)], 1.5), SFX, False, 'Big ring of brass keys shaken hard, bright chaotic jangle, 1.5 s', 'keys,jangle,shake,brass'),
 ('jangle2', 'sfx/foley/foley_key-ring-jangle-big_02', lazy(lambda: [seg('keys_v2', .04, 1.04, norm=-3, fo=.15), seg('jangle_v2', .06, .93, norm=-8, af=pitch(.6), fo=.2)], 1.0), SFX, False, 'Shorter shake of the same big key ring, 1.0 s', 'keys,jangle,short'),
 ('keyclick', 'sfx/mechanical/mechanical_key-into-lock-click_01', lazy(lambda: [hit('keyclick_v2', .27, fo=.05)]), SFX, False, 'Key sliding into a pin lock ending in one small clean click, 0.27 s', 'key,lock,click,slide'),
 ('whoosh', 'sfx/whoosh/whoosh_rise-into-head-pop_01', lazy(lambda: whoosh()), SFX, False, 'Quick rising airy whoosh ending in a soft pop 0.4 s in', 'whoosh,rise,pop'),
 ('blip', 'sfx/ui/ui_cartoon-monitor-blip_01', one('blip', .34, fo=.05), SFX, False, 'Cartoon monitor blip, two rising notes, 0.3 s', 'blip,monitor,ui'),
 ('steps', 'sfx/foley/foley_rubber-steps-toy-metal_01', lazy(lambda: [hit(v('steps'), .14, norm=-2, fo=.05), seg(v('steps'), onset(v('steps')), d=.14, at=8 * F, norm=-3, af=pitch(.94), fo=.05)]), SFX, False, 'Two quick rubber-sole steps on a toy metal floor, 8 frames apart at 30 fps', 'steps,rubber,metal,toy'),
 ('clunk', 'sfx/mechanical/mechanical_mushroom-button-clunk_01', one('clunk', .35, fo=.08), SFX, False, 'Big plastic mushroom button slammed, heavy hollow clunk, 0.35 s', 'button,clunk,plastic'),
 ('klaxon', 'sfx/comedy/comedy_two-tone-klaxon_01', one('klaxon', 1.0, fo=.05), SFX, False, 'Cartoon two-tone alarm klaxon, 1.0 s', 'klaxon,alarm,cartoon'),
 ('shutter', 'sfx/mechanical/mechanical_camera-shutter-single_01', one('shutter', .22, fo=.04), SFX, False, 'One clean mechanical camera shutter click, 0.2 s', 'camera,shutter,click'),
 ('phone', 'sfx/foley/foley_phone-from-pocket_01', one('phone', .32, fi=.02, fo=.08), SFX, False, 'Phone pulled from a trouser pocket, short fabric rustle, 0.3 s', 'phone,pocket,rustle,cloth'),
 ('block', 'sfx/ui/ui_block-swoosh-bonk_02', lazy(lambda: block()), SFX, False, 'Short phone UI swoosh with a low digital bonk, 0.45 s', 'ui,swoosh,block,reject'),
 ('clack', 'sfx/mechanical/mechanical_lock-turn-clack_01', one('clack', .32, fo=.06), SFX, False, 'Pin lock turning with a dry clack, heard from inside, 0.3 s', 'lock,clack,door'),
 ('creak', 'sfx/mechanical/mechanical_wood-door-creak-open_01', lazy(lambda: [seg(v('creak'), 0, .95, fi=.02, fo=.2, af='atempo=1.6')]), SFX, False, 'Wooden front door swinging in with a long creak, 0.85 s', 'door,creak,wood,open'),
 ('brass', 'sfx/stinger/stinger_brass-stab-triumphant_01', one('brass', .8, fo=.2), SFX, False, 'Short triumphant brass stab, can be cut at 0.4 s', 'brass,stab,triumph'),
 ('stretch', 'sfx/comedy/comedy_hall-elastic-stretch_01', lazy(lambda: [seg(v('stretch'), 0, 2.1, fi=.1, fo=.3)]), SFX, False, 'Long elastic stretching whoosh with a slow pitch fall, 2 s', 'stretch,elastic,whoosh,uncanny'),
 ('squeak1', 'sfx/comedy/comedy_gloss-floor-squeak_01', one('floorsq', .11, fo=.03), SFX, False, 'Tiny comic sole squeak on gloss tile, 0.1 s', 'squeak,shoe,floor'),
 ('squeak2', 'sfx/comedy/comedy_gloss-floor-squeak_02', one('floorsq', .11, fo=.03, af=pitch(1.12)), SFX, False, 'Tiny sole squeak, slightly higher alternate, 0.1 s', 'squeak,shoe,floor'),
 ('knob', 'sfx/foley/foley_locked-knob-rattle-twice_01', lazy(lambda: knob()), SFX, False, 'Locked metal knob rattled hard twice, second rattle 6 frames after the first', 'knob,locked,rattle,door'),
 ('hum', 'sfx/vocal/vocal_muffled-humming-behind-door_01', lazy(lambda: hum(), 192 * F), SFX, False, 'Muffled cheerful humming behind a bathroom door, no words, 6.4 s', 'humming,woman,muffled,bathroom'),
 ('pipe', 'sfx/mechanical/mechanical_pipe-knock-wall_01', one('pipe', .3, fo=.08), SFX, False, 'Water pipe knocking once in a wall, muffled, 0.3 s', 'pipe,knock,wall'),
 ('shower', 'sfx/water/water_shower-behind-door-onset_01', lazy(lambda: shower(), 124 * F), SFX, False, 'Shower turning on hard behind a door: full in 7 frames, then steady to the end with no fade, 124 frames', 'shower,water,hiss,onset,bathroom'),
 ('soleq', 'sfx/foley/foley_shoe-squeak-tight_02', lazy(lambda: [hit('soleq_v2', .25, after=.1, fo=.05)]), SFX, False, 'One tight rubber-sole squeak on tile, 0.3 s', 'squeak,shoe,rubber,tight'),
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
                  peak_ceiling_db=-1.0, loop=False, loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, format='wav', sample_rate=48000, ogg_quality=0.6, title=f'e55-proc-{name}')
        kw.update(proc)
        res = await server.process_audio(p, **kw)
        out = res.get('path') or res['output']
        cmd = ['python3', '-I', ROOT + '/scripts/sound-library.py', 'file', out, target, '--description', desc, '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP55-SHORT']
        if loop: cmd.append('--loop')
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(name, r.returncode, res.get('seconds'), res.get('lufs'), res.get('loudnorm_mode'), '' if not r.returncode else (r.stdout + r.stderr)[-300:])


asyncio.run(main())
