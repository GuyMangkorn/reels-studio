"""EDU-EP53 sound edit recipe (Ton, W5.2s). Cuts, layers and a few synthesized parts (guitar V-I tag, theatre hush) from the raw
Stable Audio 3 takes (library/sound/_raw/e53-*.wav) into out/edu53/sound-cut/<id>.wav with sidecars, then processes each with the
audio-studio process_audio tool (48 kHz; peak -1 dBFS for effects and the finale, -14 LUFS for ambience,
-16 LUFS for music so loudnorm stays linear) and files it in the shared library.

  <venv with numpy>/bin/python sound-build.py cut
  AUDIO_STUDIO_OUTPUT_DIR=$HOME/ReelsStore/library/sound/_raw ~/Developer/audio-studio-mcp/.venv/bin/python sound-build.py process
  python3 -I sound-build.py file
Filing is once only: library IDs are stable."""
import json, os, subprocess, sys, wave

R = os.path.expanduser('~/ReelsStore/library/sound/_raw')
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../..'))
OUT = os.path.join(ROOT, 'out/edu53/sound-cut')
LIB = os.path.expanduser('~/ReelsStore/library/sound')
SR = 44100

# id: (type/category, description, tags, process kind[, loop crossfade ms])
FILES = {
 'ui_viewer-join-ding_01': ('sfx/ui', 'Two quick rising soft notes from a phone, a viewer joined, 0.45 s', 'ding,join,notification,phone,two-note', 'sfx'),
 'ui_chat-pop-bubble_01': ('sfx/ui', 'One round soft chat bubble pop, dry', 'chat,pop,phone,bubble', 'sfx'),
 'ui_chat-pop-burst-five_01': ('sfx/ui', 'Five soft chat pops, quickening and rising, 1.1 s', 'chat,pop,burst,audience,rising', 'sfx'),
 'ui_chat-pop-flurry_01': ('sfx/ui', 'Flurry of eight soft chat pops, 1.0 s', 'chat,pop,flurry,phone', 'sfx'),
 'ui_chat-pop-three_01': ('sfx/ui', 'Three soft chat pops, 0.55 s', 'chat,pop,three,phone', 'sfx'),
 'ui_chat-heart-flood_01': ('sfx/ui', 'Rising cascade of chat pops with soft heart shimmer, 3.0 s', 'chat,hearts,flood,shimmer,rising', 'sfx'),
 'foley_glass-sip-small_01': ('sfx/foley', 'One small happy sip from a glass rim, close, 0.4 s', 'sip,glass,drink,wet', 'sfx'),
 'foley_gulp-tight_01': ('sfx/foley', 'One tight reluctant swallow, close, 0.3 s', 'gulp,swallow,throat', 'sfx'),
 'comedy_tuba-blat-sour_01': ('sfx/comedy', 'One sour wobbling tuba blat sliding down, 0.8 s', 'tuba,blat,sour,comic', 'sfx'),
 'comedy_tuba-blat-sour-slow_01': ('sfx/comedy', 'The sour tuba blat, slower, lower and longer, sadder, 1.4 s', 'tuba,blat,sad,slow,callback', 'sfx'),
 'foley_juice-drip-glass_01': ('sfx/foley', 'Tiny drop sliding on a glass jug, 0.35 s', 'drip,drop,glass,fresh', 'sfx'),
 'stinger_pizz-double-pluck-sly_01': ('sfx/stinger', 'Small low sly pizzicato double pluck, 0.4 s', 'pizzicato,pluck,sly,suspect', 'sfx'),
 'foley_orange-reamer-squeeze_01': ('sfx/foley', 'One wet orange half twisted on a glass reamer, squeak and squirt, 0.6 s', 'orange,squeeze,reamer,juicy', 'sfx'),
 'ui_phone-tap-stream-end_01': ('sfx/ui', 'Hard fingertip tap on glass then a short falling stream-ended blip, 0.4 s', 'tap,phone,blip,ended', 'sfx'),
 'foley_slipper-stomps-two_01': ('sfx/foley', 'Two cross slipper stomps on wood, 0.53 s apart', 'slippers,stomp,wood,footsteps', 'sfx'),
 'stinger_snare-dry-hit_01': ('sfx/stinger', 'One dry cymbal-less snare hit, 0.2 s', 'snare,hit,dry', 'sfx'),
 'foley_sip-ahh-satisfied_01': ('sfx/foley', 'Slurping sip from a glass then a soft contented ahh, 1.0 s', 'slurp,sip,ahh,satisfied', 'sfx'),
 'foley_ahh-satisfied-short_01': ('sfx/foley', 'The soft contented ahh after a sip, 0.5 s', 'ahh,breath,satisfied', 'sfx'),
 'foley_sip-short-satisfied_01': ('sfx/foley', 'Short sip from the same glass, 0.4 s', 'sip,slurp,short', 'sfx'),
 'ui_glock-ting-sweet_01': ('sfx/ui', 'Tiny high glockenspiel ting, 0.4 s', 'glockenspiel,ting,sweet', 'sfx'),
 'comedy_toy-sword-clash_01': ('sfx/comedy', 'Toy sword whoosh into a small clink, 0.5 s', 'clash,sword,toy,clink', 'sfx'),
 'comedy_bassoon-nope-sag_01': ('sfx/comedy', 'One dry low bassoon note sagging at the end, nope, 0.6 s', 'bassoon,nope,sag,deadpan', 'sfx'),
 'water_bubble-pop-soft_01': ('sfx/water', 'Small soft thin bubble pop', 'bubble,pop,soft', 'sfx'),
 'water_toothpaste-foam-fizz_01': ('sfx/water', 'Close soft foam fizz with tiny pops, 0.8 s', 'fizz,foam,bubbles,toothpaste', 'sfx'),
 'foley_plastic-slides-three_01': ('sfx/foley', 'Three quick light plastic slides and taps', 'plastic,slide,tap,toy', 'sfx'),
 'foley_spotlight-clunk_01': ('sfx/foley', 'Theatre spotlight switch clunk with faint ring, 0.45 s', 'spotlight,switch,clunk,theatre', 'sfx'),
 'water_mouth-swish-cartoon_01': ('sfx/water', 'Cartoon mouthwash swish, three sloshes, 0.8 s', 'swish,mouthwash,wet', 'sfx'),
 'stinger_pluck-bend-sour_01': ('sfx/stinger', 'Bright string pluck whose held note bends sour, 0.55 s', 'pluck,bend,sour,surprise', 'sfx'),
 'electric_stage-dimmer-fall_01': ('sfx/electric', 'Stage light dimmer buzz sliding down in pitch, 1.1 s', 'dimmer,buzz,falling,theatre', 'sfx'),
 'foley_stage-door-creak_01': ('sfx/foley', 'Short rising wooden door creak, 0.55 s', 'door,creak,wood', 'sfx'),
 'comedy_tuba-walk-intruder_01': ('sfx/comedy', 'Four plodding low tuba notes with a heel drag, 1.2 s', 'tuba,walk,footsteps,uninvited', 'sfx'),
 'reveal_harp-gliss-reassure_01': ('sfx/reveal', 'Soft rising harp glissando, 1.0 s', 'harp,gliss,rising,soft', 'sfx'),
 'reveal_harp-gliss-reassure_02': ('sfx/reveal', 'Soft rising harp glissando still ringing at 1.5 s, made to be cut', 'harp,gliss,rising,ringing', 'sfx'),
 'foley_toothbrush-scrub-manic_01': ('sfx/foley', 'Fast wet toothbrush scrub with foam squelch, 2.35 s', 'toothbrush,scrub,foam,fast', 'sfx'),
 'water_tap-run-spit_01': ('sfx/water', 'Short tap run then a light spit into the basin, 0.8 s', 'tap,rinse,spit,basin', 'sfx'),
 'nature_cricket-two-chirps_01': ('sfx/nature', 'One far cricket chirping twice in silence, 1.1 s', 'cricket,chirp,awkward,silence', 'sfx'),
 'city_motorbike-pass-far_01': ('sfx/city', 'One small motorbike passing far outside a window, 5 s', 'motorbike,pass,distant,morning', 'sfx'),
 'room_kitchen-morning-birds_01': ('ambience/room', 'Bright home kitchen morning: birds outside, fridge hum, faint house sounds', 'kitchen,morning,birds,fridge,thai-home', 'amb', 1500),
 'room_kitchen-morning-phone-mic_01': ('ambience/room', 'The kitchen morning bed as heard by a phone microphone, thinner', 'kitchen,morning,phone,livestream', 'amb', 1500),
 'room_theatre-mouth-hush_01': ('ambience/room', 'Soft round muffled hush, small velvet theatre inside a mouth (synthesized)', 'hush,theatre,room-tone,soft', 'amb', 1500),
 'bed_guitar-claps-stream-100_01': ('music/bed', 'Sweet acoustic guitar morning loop, G major, 100 bpm, 4 bars', 'guitar,claps,morning,streamer,100bpm', 'loop'),
 'bed_guitar-stream-limping_01': ('music/bed', 'The same stream loop limping back late and out of tune, 2.4 s', 'guitar,limping,detuned,comic', 'music'),
 'bed_guitar-stream-finale_01': ('music/bed', 'Stream loop at its happiest with glock, then a V-I guitar and glock tag, hard stop, 3.43 s', 'guitar,glockenspiel,ending,tag,cadence', 'sfx'),
 'bed_pizz-nosy-fast-120_01': ('music/bed', 'Nosy comedy pizzicato at about 120 bpm, 4.6 s (time-stretch of bed_pizz-nosy-climb-112_01)', 'pizzicato,comedy,fast,120bpm', 'music'),
 'bed_pit-puppet-hush_01': ('music/bed', 'Muted sustained pit strings and clarinet under a puppet act', 'pit,pad,strings,theatre,soft', 'music'),
}


def cut():
    import numpy as np
    os.makedirs(OUT, exist_ok=True)

    def load(path, af=None):
        a = ['ffmpeg', '-v', 'error', '-i', path] + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
        return np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)

    def fade(x, fi=0.004, fo=0.02):
        x = x.copy(); a = int(fi * SR); b = min(int(fo * SR), len(x))
        if a: x[:a] *= np.linspace(0, 1, a)[:, None]
        if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
        return x

    def seg(name, s=0.0, e=None, fi=0.004, fo=0.02, af=None):
        x = load(f'{R}/e53-{name}.wav', af)
        return fade(x[int(s * SR):int(e * SR) if e else len(x)], fi, fo)

    def db(x, g): return x * 10 ** (g / 20)

    def mix(parts, length=None):
        n = int(round((length or max(t + len(x) / SR for t, x in parts)) * SR)); y = np.zeros((n, 2))
        for t, x in parts:
            i = int(round(t * SR)); m = min(len(x), n - i)
            if m > 0: y[i:i + m] += x[:m]
        return y

    def vary(x, ratio):
        """Resample with a per-sample playback ratio (scalar or array): >1 raises pitch and shortens."""
        r = np.full(int(len(x) / np.min(ratio)) + 1, ratio) if np.isscalar(ratio) else ratio
        pos = np.cumsum(r) - r[0]; pos = pos[pos < len(x) - 1]
        return np.stack([np.interp(pos, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)

    def bend(x, start, end_ratio):
        i = int(start * SR); r = np.ones(len(x)); r[i:] = np.linspace(1, end_ratio, len(x) - i)
        return vary(x, r)

    def write(name, y, raws, note=''):
        p = np.abs(y).max()
        if p > 0.89: y = y * 0.89 / p
        d = (np.clip(y, -1, 1) * (2 ** 23 - 1)).astype('<i4').tobytes()
        b = np.frombuffer(d, np.uint8).reshape(-1, 4)[:, :3].tobytes()
        path = f'{OUT}/{name}.wav'
        w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); w.writeframes(b); w.close()
        src = {}
        for r in raws:
            meta = json.load(open(f'{R}/e53-{r}.wav.json'))
            src[f'e53-{r}.wav'] = {k: meta.get(k) for k in ('prompt_used', 'seed', 'model')}
        json.dump({'kind': 'edit', 'file': name + '.wav', 'seconds': round(len(y) / SR, 3), 'recipe': 'scripts/edu-series/ep53/short/sound-build.py',
                   'note': note, 'sources': src}, open(path + '.json', 'w'), indent=1)
        print(name, round(len(y) / SR, 3))

    write('ui_viewer-join-ding_01', seg('join_v1', 0, 0.45, fo=0.06), ['join_v1'])
    pop = seg('pop_v3', 0.0, 0.1, fi=0.001, fo=0.02)
    write('ui_chat-pop-bubble_01', pop, ['pop_v3'])
    burst = lambda times, rates, gains: mix([(t, db(vary(pop, r), g)) for t, r, g in zip(times, rates, gains)])
    write('ui_chat-pop-burst-five_01', burst([0, .30, .56, .78, .96], [1, 1.08, 1.17, 1.26, 1.36], [-3, -3, -2, -1, 0]), ['pop_v3'])
    write('ui_chat-pop-flurry_01', burst([0, .16, .27, .41, .49, .64, .75, .90], [1, 1.2, .92, 1.1, 1.3, .98, 1.18, 1.05], [0, -3, -2, -4, -2, -3, -1, -4]), ['pop_v3'])
    write('ui_chat-pop-three_01', burst([0, .22, .43], [1, 1.12, 1.26], [-2, -1, 0]), ['pop_v3'])
    rng = np.random.default_rng(53); t = 0.0; times = []
    while t < 2.85:
        times.append(t); t += 0.24 - 0.17 * min(t / 2.4, 1) + rng.uniform(0, .03)
    flood = [(tt, db(vary(pop, 0.9 + 0.2 * tt + rng.uniform(-.06, .06)), -5 + tt)) for tt in times]
    sh = seg('shimmer_v3', 0.02, 1.05, fi=0.05, fo=0.3)
    flood += [(0.5, db(sh, -14)), (1.3, db(vary(sh, 1.12), -11)), (2.05, db(vary(sh, 1.26), -8))]
    write('ui_chat-heart-flood_01', fade(mix(flood, 3.05), 0.004, 0.25), ['pop_v3', 'shimmer_v3'])

    write('foley_glass-sip-small_01', seg('sip_v4', 0.0, 0.40, fo=0.05), ['sip_v4'])
    write('foley_gulp-tight_01', seg('gulp_v3', 0.14, 0.46, fo=0.04), ['gulp_v3'])
    blat = seg('blat_v2', 0.04, 0.86, fo=0.12)
    write('comedy_tuba-blat-sour_01', blat, ['blat_v2'])
    slow = vary(seg('blat_v2', 0.04 / 0.62, 0.86 / 0.62, fo=0.01, af='atempo=0.62'), 0.944)
    write('comedy_tuba-blat-sour-slow_01', fade(slow, 0.004, 0.3), ['blat_v2'], 'derived: the B01 blat, atempo 0.62 and one semitone down')
    write('foley_juice-drip-glass_01', seg('drip_v1', 0.07, 0.42, fo=0.05), ['drip_v1'])
    write('stinger_pizz-double-pluck-sly_01', seg('sting_v3', 0.04, 0.44, fo=0.1), ['sting_v3'])
    write('foley_orange-reamer-squeeze_01', seg('squeeze_v3', 0.45, 1.05, fi=0.03, fo=0.1), ['squeeze_v3'])
    write('ui_phone-tap-stream-end_01', mix([(0, seg('tap_v4', 0.0, 0.05, fi=0.0005, fo=0.015)), (0.06, db(seg('blip_v1', 0.0, 0.34, fo=0.05), -2))]), ['tap_v4', 'blip_v1'])
    write('foley_slipper-stomps-two_01', seg('step_v1', 0.0, 0.72, fi=0.001, fo=0.08), ['step_v1'])
    write('stinger_snare-dry-hit_01', seg('snare_v1', 0.0, 0.2, fi=0.0005, fo=0.04), ['snare_v1'])
    sip = seg('slurp_v3', 0.11, 0.53, fi=0.01, fo=0.04); ahh = seg('slurp_v3', 1.23, 1.76, fi=0.03, fo=0.12)
    write('foley_sip-ahh-satisfied_01', mix([(0, sip), (0.47, db(ahh, 1))]), ['slurp_v3'], 'master slurp: sip then ahh')
    write('foley_ahh-satisfied-short_01', ahh, ['slurp_v3'], 'the ahh tail of the master slurp')
    write('foley_sip-short-satisfied_01', sip, ['slurp_v3'], 'the sip of the master slurp')
    write('ui_glock-ting-sweet_01', seg('ting_v4', 0.015, 0.44, fo=0.1), ['ting_v4'])
    write('comedy_toy-sword-clash_01', seg('clash_v1', 0.11, 0.63, fi=0.01, fo=0.12), ['clash_v1'])
    write('comedy_bassoon-nope-sag_01', fade(bend(seg('nope_v1', 0.01, 0.66, fi=0.006, fo=0.01), 0.28, 0.82), 0.004, 0.1), ['nope_v1'], 'sag: pitch ramp to 0.82 over the second half')
    write('water_bubble-pop-soft_01', seg('bubble_v1', 0.01, 0.14, fi=0.001, fo=0.03), ['bubble_v1'])
    write('water_toothpaste-foam-fizz_01', seg('fizz_v4', 0.02, 0.84, fi=0.03, fo=0.15), ['fizz_v4'])
    sl = [seg('slide_v2', a, a + 0.13, fi=0.01, fo=0.02) for a in (0.265, 0.575, 0.865)]
    write('foley_plastic-slides-three_01', mix([(0, sl[0]), (0.133, sl[1]), (0.267, sl[2])]), ['slide_v2'], 'three bursts re-spaced to 4 frames')
    write('foley_spotlight-clunk_01', seg('spot_v1', 0.02, 0.48, fi=0.002, fo=0.15), ['spot_v1'])
    write('water_mouth-swish-cartoon_01', seg('swish_v3', 0.06, 0.86, fo=0.06), ['swish_v3'])
    write('stinger_pluck-bend-sour_01', fade(bend(seg('soursting_v3', 0.035, 0.6, fo=0.01), 0.16, 0.88), 0.002, 0.12), ['soursting_v3'], 'sour bend: pitch ramp to 0.88 on the held note')
    write('electric_stage-dimmer-fall_01', fade(vary(seg('dimmer_v3', 0.06, 1.1, fo=0.01), np.linspace(1.05, 0.65, int(1.12 * SR))), 0.03, 0.3), ['dimmer_v3'], 'falling pitch ramp 1.05 to 0.65')
    write('foley_stage-door-creak_01', seg('creak_v1', 0.40, 0.95, fi=0.03, fo=0.1), ['creak_v1'])
    note = seg('tubawalk_v1', 0.22, 0.47, fi=0.008, fo=0.06)
    walk = [(i * 0.29, vary(note, r)) for i, r in enumerate([1.0, 0.89, 1.0, 0.75])]
    walk += [(0.74, db(seg('drag_v1', 0.13, 0.58, fi=0.05, fo=0.12), -7))]
    write('comedy_tuba-walk-intruder_01', fade(mix(walk, 1.2), 0.002, 0.06), ['tubawalk_v1', 'drag_v1'])
    write('reveal_harp-gliss-reassure_01', seg('gliss_v3', 0.04, 1.08, fo=0.2), ['gliss_v3'])
    write('reveal_harp-gliss-reassure_02', seg('gliss_v2', 0.11, 1.61, fo=0.02), ['gliss_v2'], 'longer ringing take: the record scratch cuts it')
    write('foley_toothbrush-scrub-manic_01', seg('scrub_v3', 0.14, 2.49, fi=0.02, fo=0.06), ['scrub_v3'])
    write('water_tap-run-spit_01', mix([(0, seg('rinse_v2', 0.15, 0.62, fi=0.03, fo=0.08)), (0.52, db(seg('rinse_v2', 1.45, 1.73, fi=0.01, fo=0.08), -5))]), ['rinse_v2'])
    chirps = seg('cricket_v3', 0.02, 1.12, fo=0.05)
    write('nature_cricket-two-chirps_01', chirps, ['cricket_v3'])
    write('city_motorbike-pass-far_01', seg('moto_v1', 0.0, 5.0, fi=0.3, fo=0.8, af='lowpass=f=1800,highpass=f=80'), ['moto_v1'])

    write('room_kitchen-morning-birds_01', seg('kitchen_v4', 0.5, 19.0, fi=0.01, fo=0.01, af='highpass=f=40'), ['kitchen_v4'])
    write('room_kitchen-morning-phone-mic_01', seg('kitchen_v4', 0.5, 19.0, fi=0.01, fo=0.01, af='highpass=f=350,lowpass=f=5500'), ['kitchen_v4'])
    n = 13 * SR; f = np.fft.rfftfreq(n, 1 / SR)
    shape = np.where(f > 25, 1 / np.maximum(f, 25) ** 0.8, 0) / (1 + (f / 600) ** 4)
    hush = np.stack([np.fft.irfft(np.fft.rfft(np.random.default_rng(s).standard_normal(n)) * shape, n) for s in (530, 531)], 1)
    hush *= (1 + 0.12 * np.sin(2 * np.pi * 0.23 * np.arange(n) / SR))[:, None]
    write('room_theatre-mouth-hush_01', 0.3 * hush / np.abs(hush).max(), [], 'synthesized: low-passed filtered noise with a slow swell (SA3 room takes had voice-like formants)')

    guitar = load(f'{R}/e53-guitar_v3.wav'); bar = 2.4
    take = lambda a, b: guitar[int(a * SR):int(b * SR)].copy()
    write('bed_guitar-claps-stream-100_01', take(0, 4 * bar), ['guitar_v3'], '4 bars at 100 bpm from the head, cut on the bar line')
    src = take(bar, 2 * bar + 0.3)
    sour = vary(src, 0.962)[:len(src)]
    limp = 0.6 * src[:len(sour)] + 0.55 * sour
    wow = 0.992 + 0.012 * np.sin(2 * np.pi * 1.6 * np.arange(len(limp)) / SR)
    limp = vary(limp, wow)
    write('bed_guitar-stream-limping_01', mix([(0.45, fade(limp, 0.12, 0.01))], 2.4), ['guitar_v3'],
          'bar 2 of the master with a detuned -67 cent copy and slow wow; enters 0.45 s late')

    def pluck(freq, dur, seed):
        n = int(dur * SR); p = int(round(SR / freq)); buf = np.random.default_rng(seed).uniform(-1, 1, p)
        buf = np.convolve(buf, np.ones(4) / 4, 'same'); y = np.empty(n)
        for i in range(n):
            y[i] = buf[i % p]; buf[i % p] = 0.4975 * (buf[i % p] + buf[(i + 1) % p])
        return y

    def strum(freqs, dur):
        parts = [(i * 0.011, np.repeat(pluck(f, dur, 70 + i)[:, None], 2, 1)) for i, f in enumerate(freqs)]
        return mix(parts, dur)

    ting = seg('ting_v4', 0.015, 0.6, fo=0.15)
    root = 2655.0
    glock = lambda f: vary(ting, f / root)
    lead = take(0, 77 / 30)
    rms = np.sqrt(np.mean(lead ** 2))
    v = strum([146.83, 220.0, 293.66, 369.99], 0.31)
    i_ = strum([98.0, 123.47, 146.83, 196.0, 246.94, 392.0], 103 / 30 - 86 / 30)
    v *= 1.7 * rms / np.sqrt(np.mean(v ** 2)); i_ *= 2.0 * rms / np.sqrt(np.mean(i_ ** 2))
    gp = np.abs(ting).max()
    arp = [(k * 0.3, db(glock(f) * rms * 3 / gp, -6)) for k, f in enumerate([1568.0, 1975.5, 2349.3, 1975.5, 1568.0, 1975.5, 2349.3, 3136.0])]
    tail = [(77 / 30, fade(v, 0.001, 0.02)), (86 / 30, i_),
            (77 / 30, glock(1480.0) * rms * 2.5 / gp), (86 / 30, glock(1568.0) * rms * 3.5 / gp), (86 / 30, glock(2349.3) * rms * 2 / gp)]
    write('bed_guitar-stream-finale_01', fade(mix([(0, fade(lead, 0.01, 0.015))] + arp + tail, 103 / 30), 0.002, 0.01), ['guitar_v3', 'ting_v4'],
          'master loop with glock arpeggio, then synthesized D (V) at 77 f and G (I) at 86 f (Karplus-Strong guitar), hard stop at 103 f')

    pizz = load(f'{LIB}/music/bed/bed_pizz-nosy-climb-112_01.wav', 'atempo=1.0714')
    d = (np.clip(fade(pizz[:int(4.6 * SR)], 0.002, 0.08), -1, 1) * (2 ** 23 - 1)).astype('<i4').tobytes()
    w = wave.open(f'{OUT}/bed_pizz-nosy-fast-120_01.wav', 'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR)
    w.writeframes(np.frombuffer(d, np.uint8).reshape(-1, 4)[:, :3].tobytes()); w.close()
    json.dump({'kind': 'edit', 'file': 'bed_pizz-nosy-fast-120_01.wav', 'seconds': 4.6, 'sources': {'library': 'bed_pizz-nosy-climb-112_01 (EDU-EP48, Stable Audio 3)'},
               'note': 'atempo 1.0714 (112 to 120 bpm, same key)'}, open(f'{OUT}/bed_pizz-nosy-fast-120_01.wav.json', 'w'), indent=1)
    write('bed_pit-puppet-hush_01', seg('pit_v1', 0.0, 12.0, fi=0.2, fo=0.4, af='lowpass=f=3500'), ['pit_v1'])
    missing = [k for k in FILES if not os.path.exists(f'{OUT}/{k}.wav')]
    print(len(FILES), 'files; missing', missing)


def process(only=None):
    import asyncio
    sys.path.insert(0, os.path.expanduser('~/Developer/audio-studio-mcp/src'))
    from audio_studio_mcp import server
    done = {}

    async def run():
        for name, spec in FILES.items():
            if only and name not in only: continue
            kind = spec[3]
            kw = dict(input_audio=f'{OUT}/{name}.wav', title=f'{name}_proc', sample_rate=48000, format='wav', trim_silence=False,
                      silence_threshold_db=-50.0, mono=False, start_seconds=0.0, end_seconds=None, target_lufs=-16.0 if name.startswith('bed_') else -14.0, peak_ceiling_db=-1.0,
                      loop=False, loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, ogg_quality=0.6,
                      normalize='peak' if kind == 'sfx' else 'loudness')
            if kind == 'amb': kw.update(loop=True, loop_crossfade_ms=float(spec[4]))
            if kind == 'loop': kw.update(loop=True, loop_crossfade_ms=60.0)
            res = await server.process_audio(**kw)
            done[name] = res
    asyncio.run(run())
    if only: done = {**json.load(open(f'{OUT}/processed.json')), **done}
    json.dump(done, open(f'{OUT}/processed.json', 'w'), indent=1, default=str)
    print(len(done), 'processed')


def file(only=None):
    done = json.load(open(f'{OUT}/processed.json'))
    for name, spec in FILES.items():
        if only and name not in only: continue
        res = done[name]
        path = res.get('path') or res.get('output') or res['candidates'][0]['path']
        folder, desc, tags, kind = spec[:4]
        if os.path.exists(f'{LIB}/{folder}/{name}.wav'): sys.exit(f'{name} is already filed')
        cmd = ['python3', '-I', os.path.join(ROOT, 'scripts/sound-library.py'), 'file', path, f'{folder}/{name}',
               '--description', desc + '. Generated (Stable Audio 3), measured, not listened. EDU-EP53.' if 'synthesized' not in desc else desc + '. EDU-EP53, not listened.',
               '--tags', tags, '--first-used-by', 'Reels Creator / EDU-EP53'] + (['--loop'] if kind in ('amb', 'loop') else [])
        r = subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT)
        if r.returncode: sys.exit(f'{name}: {r.stderr or r.stdout}')
    print(len(only or FILES), 'filed')


if sys.argv[1] == 'cut': cut()
else: {'process': process, 'file': file}[sys.argv[1]](sys.argv[2:] or None)
