"""EDU-EP54 sound edit recipe (Ton, W5.2s). Cuts and layers the raw Stable Audio 3 takes (library/sound/_raw/e54-*.wav),
processes each with the audio-studio process_audio code (48 kHz; effects peak -1 dBFS; beds and music -14 LUFS) and files them.
Run with the audio-studio venv python (numpy), env AUDIO_STUDIO_OUTPUT_DIR=$HOME/ReelsStore/library/sound/_raw and
PYTHONPATH=<audio-studio-mcp>/src (so not -I). Filed targets are skipped; pass names to build only those."""
import asyncio, glob, json, os, subprocess, sys, wave
import numpy as np
SR = 44100
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
LIB = os.path.expanduser('~/ReelsStore/library/sound'); R = LIB + '/_raw'
OUT = ROOT + '/out/edu54/sound-cut'; os.makedirs(OUT, exist_ok=True)

def src(name):
    return f'{R}/e54-{name}.wav' if not name.startswith('lib:') else glob.glob(f'{LIB}/*/*/{name[4:]}.wav')[0]

def seg(name, s=0.0, e=None, at=0.0, gain=0.0, fi=0.003, fo=0.02, af=None):
    a = ['ffmpeg', '-v', 'error', '-i', src(name)] + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
    x = x[int(s * SR):None if e is None else int(e * SR)].copy()
    for n, sl, r in ((int(fi * SR), slice(None, int(fi * SR)), (0, 1)), (int(fo * SR), slice(-int(fo * SR), None), (1, 0))):
        if n: x[sl] *= np.linspace(*r, n)[:, None]
    return (at, x * 10 ** (gain / 20), dict(source=os.path.basename(src(name)), start=s, end=e, at=at, gainDb=gain, fadeIn=fi, fadeOut=fo, filter=af))

def pitch(r): return f'asetrate=44100*{r},aresample=44100'

def mix(segs, length=None):
    n = int(round((length or max(a + len(x) / SR for a, x, _ in segs)) * SR)); y = np.zeros((n, 2))
    for at, x, _ in segs:
        i = int(round(at * SR)); m = min(len(x), n - i); y[i:i + m] += x[:m]
    return y

def beep():
    """Parking sensor: one tone taken from beep_v1, laid out faster and faster, solid from 0.8 s (the bump) to 1.0 s."""
    one = seg('beep_v1', 0.03, 0.16, fi=0, fo=0)[1]
    period = SR / 2012.0; block = one[:int(round(round(len(one) / period * .8) * period))]
    tone = np.tile(block, (4, 1))
    y = np.zeros((SR, 2))
    for at, d in ((0, .09), (.21, .085), (.38, .075), (.52, .065), (.63, .055), (.72, .045), (.80, .20)):
        t = tone[:int(d * SR)].copy(); k = int(.003 * SR); t[:k] *= np.linspace(0, 1, k)[:, None]; t[-k:] *= np.linspace(1, 0, k)[:, None]
        i = int(at * SR); y[i:i + len(t)] += t[:SR - i]
    p = f'{OUT}/_beeptone.wav'; save(p, y * .5)
    a = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'highpass=f=600,lowpass=f=6000', '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(a, np.float32).reshape(-1, 2).astype(float)[:SR], [dict(source='e54-beep_v1.wav', start=0.03, end=0.16, layout='onsets 0,.21,.38,.52,.63,.72 then solid .80-1.00', filter='highpass 600, lowpass 6000')]

def save(path, y):
    p = np.abs(y).max()
    if p > .89: y = y * .89 / p
    d = (np.clip(y, -1, 1) * (2 ** 23 - 1)).astype('<i4').tobytes()
    b = np.frombuffer(d, np.uint8).reshape(-1, 4)[:, :3].tobytes()
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); w.writeframes(b)

SFX = dict(normalize='peak', peak_ceiling_db=-1.0)
LOUD = dict(normalize='loudness', target_lufs=-14.0, peak_ceiling_db=-1.0)
BAR = 2.531
# name: (library target, recipe, process args, loop, description, tags)
def take(*segs, length=None): return lambda: (mix(list(segs), length), [s[2] for s in segs])
taps = lambda: take(*[seg('watchtap_v2', .18, .30, at=a, gain=g, fo=.04, af=pitch(r)) for a, g, r in
                    ((0, -2, 1), (.008, -5, 1.12), (.017, -4, .9), (.029, -3, 1.06), (.041, -6, .95), (.055, -4, 1.18), (.068, -7, .86), (.084, -6, 1.02))])()
J = [
 ('muzak', 'music/bed/bed_lift-bossa-muzak_01', take(seg('muzak_v2', 0, 11 * BAR + .1, fi=.005, fo=0)), dict(LOUD, loop=True, loop_crossfade_ms=100), True, 'Cheesy lift-muzak bossa: mellow electric piano, brushed snare, upright bass, about 95 BPM, 11-bar loop', 'muzak,elevator,bossa,lounge,loop,comedy'),
 ('muzak-bright', 'music/bed/bed_lift-bossa-muzak_02', take(seg('muzak_v2', 0, 11 * BAR + .1, fi=.005, fo=0, af='treble=g=5:f=3000')), dict(LOUD, loop=True, loop_crossfade_ms=100), True, 'Brighter treble version of bed_lift-bossa-muzak_01, same timing', 'muzak,elevator,bossa,bright,loop'),
 ('story', 'music/bed/bed_storybook-vibes-trumpet-bossa_01', take(seg('story_v3', 0, 11 * BAR + .1, fi=.005, fo=0)), dict(LOUD, loop=True, loop_crossfade_ms=100), True, 'Storybook bossa variation of the lift muzak (vibraphone and muted trumpet colour), loop', 'storybook,bossa,vibraphone,trumpet,loop'),
 ('pizz', 'music/bed/bed_pizz-tiptoe-layer_01', take(seg('pizzvar_v1', .3, 4.7, fi=.05, fo=.4)), LOUD, False, 'Sparse light pizzicato tiptoe layer, variation of the lift muzak, 4.4 s', 'pizzicato,storybook,layer'),
 ('pad', 'music/bed/bed_warm-sincere-pad_01', take(seg('pad_v2', .15, 6.15, fi=.5, fo=1.0)), LOUD, False, 'Warm sincere sustained synth pad, no melody, 6 s', 'pad,warm,sincere,fact'),
 ('bed-lift', 'ambience/room/room_lift-car-ride-hum_01', take(seg('bed-lift_v1', .3, 12.8), seg('bed-landing_v2', .3, 12.8, gain=-22, af='highpass=f=700,lowpass=f=4500')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Small lift car ride: low motor and rope hum with faint ceiling fan air, dry, loop', 'elevator,lift,room-tone,hum,loop'),
 ('bed-landing', 'ambience/room/room_office-landing-far-phones_01', take(seg('bed-landing_v1', .3, 11.3), seg('bed-landing_v2', .3, 11.3, gain=-20, af='highpass=f=300,lowpass=f=5000'), seg('phone_v3', 0, 1.4, at=3.2, gain=-14, fi=.05, fo=.1, af='lowpass=f=2200,aecho=0.8:0.6:60|110:0.4|0.25')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Office corridor air with one muffled far telephone per loop, loop', 'office,corridor,phones,air,loop'),
 ('bed-lobby', 'ambience/room/room_storybook-lobby-warm_01', take(seg('bed-lobby_v1', .3, 11.3, af='aecho=0.8:0.7:50|90:0.35|0.2'), seg('bed-landing_v2', .3, 11.3, gain=-24, af='highpass=f=250,lowpass=f=3500')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Warm storybook lobby room tone with soft reverb, no voices, loop', 'lobby,room-tone,warm,loop'),
 ('bed-carpark', 'ambience/room/room_carpark-buzz-engine_01', take(seg('bed-carpark_v1', .5, 2.5, fi=.01, fo=.05)), LOUD, False, 'Concrete car park: fluorescent buzz and a far idling engine, 2 s', 'carpark,garage,buzz,engine'),
 ('grumble', 'ambience/room/room_crowd-grumble-office_01', take(seg('grumble_v2', .6, 9.6)), dict(LOUD, loop=True, loop_crossfade_ms=800), True, 'Mid-distance grumbling office crowd murmur, no clear words (unheard), loop', 'crowd,grumble,murmur,comedy,loop'),
 ('shimmer', 'sfx/reveal/reveal_mirror-glint-airy_01', take(seg('shimmer_v3', 0, .55, fo=.15)), SFX, False, 'Short high airy glass sparkle, mirror glint, 0.55 s', 'sparkle,glass,glint'),
 ('swish', 'sfx/foley/foley_palm-hair-stroke_01', take(seg('swish_v1', .03, .31, fi=.02, fo=.06)), SFX, False, 'Soft close palm-on-hair swish, 0.3 s', 'hair,swish,foley'),
 ('tap', 'sfx/foley/foley_watch-case-tap_01', take(seg('watchtap_v2', .18, .30, fo=.04)), SFX, False, 'One dry fingertip tap on a steel watch case, 0.12 s', 'watch,tap,steel'),
 ('clatter', 'sfx/foley/foley_watch-taps-eight_01', taps, SFX, False, 'Eight watch-case taps almost at once, dry clatter, 0.2 s, built from the single tap take', 'watch,taps,clatter,comedy'),
 ('indtick', 'sfx/ui/ui_lift-floor-tick_01', take(seg('indtick_v1', 0, .08, fo=.02)), SFX, False, 'Tiny soft lift floor-indicator tick, 0.08 s', 'elevator,indicator,tick'),
 ('harp', 'sfx/reveal/reveal_harp-gliss-up_01', take(seg('harp_v4', 0, .95, fo=.3)), SFX, False, 'Short dreamy upward harp glissando, 0.95 s', 'harp,gliss,romantic,comedy'),
 ('harp-short', 'sfx/reveal/reveal_harp-gliss-up_02', take(seg('harp_v1', 0, .65, fo=.22)), SFX, False, 'Shorter upward harp glissando, same family as _01, 0.65 s', 'harp,gliss,short'),
 ('comb', 'sfx/foley/foley_comb-hair-zip_01', take(seg('comb_v3', .06, .36, fo=.04)), SFX, False, 'Short plastic comb zip through hair, close, 0.3 s', 'comb,hair,zip'),
 ('scroll', 'sfx/foley/foley_paper-scroll-unfurl-slap_01', take(seg('scroll_v1', .45, 1.40, fi=.03, fo=.1)), SFX, False, 'Long paper scroll unrolling and slapping the floor, 0.95 s', 'paper,scroll,slap,comedy'),
 ('kaching', 'sfx/comedy/comedy_cash-register-kaching_01', take(seg('kaching_v1', .04, .26, gain=-2, fo=.05), seg('bell_v3', .05, .65, at=.13, fo=.25, af=pitch(.8))), SFX, False, 'Old cash register ka-ching: lever clunk then bell, 0.8 s', 'cash,register,kaching,bell'),
 ('armwhoosh', 'sfx/comedy/comedy_arm-up-whoosh-pluck_01', take(seg('lib:whoosh_air-swish-rising_01', 0, .24, gain=-5, fo=.05), seg('pluck_v2', 0, .24, at=.17, fo=.1, af=pitch(1.5))), SFX, False, 'Tiny quick arm-up whoosh with a cheeky pizzicato pluck at the top, 0.4 s', 'whoosh,pluck,arm,comedy'),
 ('bell', 'sfx/ui/ui_idea-bell-bright_01', take(seg('bell_v1', .02, .66, fo=.2)), SFX, False, 'Bright clean idea bell, 0.6 s', 'bell,idea,ding'),
 ('glasspop', 'sfx/ui/ui_glass-pop-sparkle_01', take(seg('glasspop_v2', .045, .13, fo=.02), seg('shimmer_v1', 0, .22, at=.03, gain=-13, fo=.08)), SFX, False, 'Soft glassy pop with a tiny sparkle, 0.25 s', 'pop,glass,sparkle'),
 ('pluck', 'sfx/comedy/comedy_pizz-count-pluck_01', take(seg('pluck_v1', 0, .25, fo=.1)), SFX, False, 'One warm pizzicato pluck, 0.25 s, counting accent', 'pizzicato,pluck,accent'),
 ('cricket', 'sfx/comedy/comedy_lone-cricket-chirp_01', take(seg('cricket_v3', .10, .52, fo=.05)), SFX, False, 'One lone cricket chirp, small and dry, 0.4 s', 'cricket,chirp,silence,comedy'),
 ('ding', 'sfx/ui/ui_lift-ding-two-tone_01', take(seg('ding_v4', 0, .55, fo=.25), seg('ding_v4', 0, .75, at=.22, fo=.35, af=pitch(.794))), SFX, False, 'Soft two-tone lift arrival ding, high then a major third lower, toy-like, 0.97 s', 'elevator,lift,ding,chime'),
 ('door-open', 'sfx/mechanical/mechanical_lift-door-slide-open_01', take(seg('door-open_v3', 0, .85, fo=.18)), SFX, False, 'Smooth soft steel lift door slide opening, 0.85 s', 'elevator,door,slide,open'),
 ('door-close', 'sfx/mechanical/mechanical_lift-door-close-thunk_01', take(seg('door-close_v2', .29, 1.35, fi=.04, fo=.12)), SFX, False, 'Lift doors slide shut into a felt-soft thunk about 0.78 s in, 1.06 s', 'elevator,door,close,thunk'),
 ('roll-in', 'sfx/foley/foley_wheelchair-roll-sill-stop_01', take(seg('roll_v3', .4, 1.7, fi=.08, fo=.25), seg('sillclick_v1', .05, .30, at=.40, gain=-6, fo=.08)), SFX, False, 'Wheelchair rolls in on soft rubber, light sill click at 0.4 s, gentle stop at 1.3 s', 'wheelchair,roll,sill,smooth'),
 ('roll-back', 'sfx/foley/foley_wheelchair-roll-back-stop_01', take(seg('roll_v3', .5, 2.2, fi=.2, fo=.1), seg('sillclick_v1', .05, .17, at=1.66, gain=-9, fo=.05, af='lowpass=f=3000')), SFX, False, 'Very smooth soft rubber wheelchair roll ending in a precise little stop at 1.67 s', 'wheelchair,roll,stop,smooth'),
 ('beep', 'sfx/electric/electric_parking-sensor-accelerate_01', beep, SFX, False, 'Car parking sensor: beeps faster and faster into a solid tone from 0.8 s, ends at 1.0 s, small speaker', 'parking,sensor,beep,car,comedy'),
 ('bump', 'sfx/impact/impact_bumper-tap-concrete_01', take(seg('bump_v1', 0, .27, fo=.05)), SFX, False, 'Dull plastic bumper tap on concrete, 0.27 s', 'bumper,tap,car,thud'),
 ('off', 'sfx/ui/ui_button-light-off-click_01', take(seg('lightoff_v3', .02, .10, fo=.02, af='lowpass=f=4500')), SFX, False, 'Tiny soft electric click-down, a button light going out, 0.08 s', 'click,off,button'),
 ('motor', 'sfx/mechanical/mechanical_lift-start-whoosh_01', take(seg('motor_v1', .20, 1.05, fi=.25, fo=.25)), SFX, False, 'Low whoosh of a lift car starting to move, 0.85 s', 'elevator,motor,whoosh,low'),
 ('wah', 'sfx/comedy/comedy_sad-trombone-two-note_01', take(seg('wah_v1', .11, 1.75, fo=.1, af='atempo=1.3')), SFX, False, 'Two-note muted sad trombone wah-wah, second note lower (F to C sharp) and longer, 1.25 s', 'trombone,wah,fail,comedy'),
 ('squeak', 'sfx/foley/foley_shoe-squeak-single_01', take(seg('lib:foley_shoe-squeak-double_01', 0, .2, fo=.03)), SFX, False, 'One soft shoe squeak, 0.2 s, first squeak cut from foley_shoe-squeak-double_01', 'shoe,squeak,single'),
 # second takes: _01 of these three failed the measure (sub-bass rumble in two beds; the arm whoosh below the pluck)
 ('bed-lift2', 'ambience/room/room_lift-car-ride-hum_02', take(seg('bed-lift_v1', .3, 12.8, af='highpass=f=70,highpass=f=70,equalizer=f=220:t=q:w=1:g=6'), seg('bed-landing_v2', .3, 12.8, gain=-18, af='highpass=f=700,lowpass=f=4500')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Small lift car ride: low motor and rope hum with faint ceiling fan air, high-passed at 70 Hz for phones, loop', 'elevator,lift,room-tone,hum,loop'),
 ('bed-lobby2', 'ambience/room/room_storybook-lobby-warm_02', take(seg('bed-lobby_v1', .3, 11.3, af='highpass=f=90,highpass=f=90,aecho=0.8:0.7:50|90:0.35|0.2'), seg('bed-landing_v2', .3, 11.3, gain=-18, af='highpass=f=250,lowpass=f=3500')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Warm storybook lobby room tone with soft reverb, no voices, high-passed at 90 Hz, loop', 'lobby,room-tone,warm,loop'),
 ('armwhoosh2', 'sfx/comedy/comedy_arm-up-whoosh-pluck_02', take(seg('lib:whoosh_air-swish-rising_01', .38, .60, gain=-3, fi=.05, fo=.04), seg('pluck_v2', 0, .24, at=.18, gain=-3, fo=.1, af=pitch(1.5))), SFX, False, 'Tiny quick arm-up whoosh with a cheeky pizzicato pluck at the top, 0.42 s', 'whoosh,pluck,arm,comedy'),
 # fact-check O1: the pulsed phone ring must not sit under Nun or her reverse, so the landing bed is air only and the ring is its own one-shot
 ('bed-landing-air', 'ambience/room/room_office-landing-air_01', take(seg('bed-landing_v1', .3, 11.3), seg('bed-landing_v2', .3, 11.3, gain=-20, af='highpass=f=300,lowpass=f=5000')), dict(LOUD, loop=True, loop_crossfade_ms=1000), True, 'Office corridor air, slightly wide, no phones, loop', 'office,corridor,air,loop'),
 ('phone-far', 'sfx/electric/electric_office-phone-ring-far-muffled_01', take(seg('phone_v3', 0, 1.9, fi=.05, fo=.4, af='lowpass=f=2200,aecho=0.8:0.6:60|110:0.4|0.25')), SFX, False, 'One muffled office phone ring far down a corridor, 1.9 s', 'phone,ring,far,office'),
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
                  peak_ceiling_db=-1.0, loop=False, loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, format='wav', sample_rate=48000, ogg_quality=0.6, title=f'e54-proc-{name}')
        kw.update(proc)
        res = await server.process_audio(p, **kw)
        out = res.get('path') or res['output']
        cmd = ['python3', '-I', ROOT + '/scripts/sound-library.py', 'file', out, target, '--description', desc, '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP54-SHORT']
        if loop: cmd.append('--loop')
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(name, target, r.returncode, (r.stdout + r.stderr).strip().splitlines()[-1:], {k: res.get(k) for k in ('seconds', 'peak_dbfs', 'lufs', 'loudnorm_mode')})

asyncio.run(main())
