"""EDU-EP49-SHORT sounds (W5.2s): derive, process and file the picked audio-studio takes.

Usage: <audio-studio-mcp>/.venv/bin/python -I scripts/edu-series/ep49/short/sound-build.py
Takes in $REELS_STORE/library/sound/_raw (ep49_*) are cut, pitched or sequenced where a cue needs an exact shape,
processed with the audio-studio server's own process_audio, filed with scripts/sound-library.py and locked with
scripts/store.py use. An ID that already exists is skipped (library IDs are never overwritten).
"""
import asyncio, json, os, subprocess, sys
import numpy as np

ROOT = os.path.abspath(__file__ + '/../../../../..')
STORE = os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore')
LIB = os.path.join(STORE, 'library', 'sound')
RAW = os.path.join(LIB, '_raw')
os.environ.setdefault('AUDIO_STUDIO_OUTPUT_DIR', RAW)
from audio_studio_mcp import post, server  # noqa: E402

SR = 44100


def raw(name):
    return os.path.join(RAW, name + '.wav')


def read(name):
    audio, sr = post.read(raw(name))
    assert sr == SR
    return audio


def cut(audio, a, b, fade=0.005):
    x = audio[:, int(a * SR):int(b * SR)].copy()
    n = min(int(fade * SR), x.shape[1] // 2)
    x[:, :n] *= np.linspace(0, 1, n)
    x[:, -n:] *= np.linspace(1, 0, n)
    return x


def place(items, length):
    out = np.zeros((2, int(length * SR)))
    for t, x in items:
        i = int(t * SR)
        n = min(x.shape[1], out.shape[1] - i)
        out[:, i:i + n] += x[:, :n]
    return out


def pitch(x, ratio):
    """Resample: pitch up by `ratio`, duration down by the same."""
    t = np.arange(0, x.shape[1] - 1, ratio)
    return np.stack([np.interp(t, np.arange(x.shape[1]), c) for c in x])


def ffilter(x, chain):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', chain,
                        '-f', 'f32le', '-'], input=x.T.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).reshape(-1, 2).T.astype(float)


def derive(name, audio, sources, how):
    path = raw(name)
    post.write(path_obj(path), audio, SR, 'wav')
    meta = {'kind': 'derived', 'derived_from': [s + '.wav' for s in sources], 'how': how,
            'source': [json.load(open(raw(s) + '.json')) for s in sources], 'script': 'scripts/edu-series/ep49/short/sound-build.py'}
    json.dump(meta, open(path + '.json', 'w'), ensure_ascii=False, indent=1)
    return name


def path_obj(p):
    from pathlib import Path
    return Path(p)


def build_derived():
    # Pizzicato family (UT15: the sting is built from the same stem): first note of take v4, C#4 273.6 Hz.
    note = cut(read('ep49_pizz-note_v4'), 0.05, 0.50, 0.003)
    f0 = 273.6
    p = lambda hz: pitch(note, hz / f0)
    echo = 'aecho=0.8:0.7:90|170:0.28|0.14'
    for tag, hz in (('a-d3', 146.83), ('b-bb2', 116.54)):
        x = place([(0, p(hz))], 1.2)
        derive(f'ep49_d_pluck-hook_{tag}', ffilter(x, echo), ['ep49_pizz-note_v4'], f'first note pitched to {hz} Hz, two short echoes')
    for tag, hi, lo in (('a-a4-d4', 440.0, 293.66), ('b-d4-a3', 293.66, 220.0), ('c-a4-eb4', 440.0, 311.13)):
        derive(f'ep49_d_sting_{tag}', place([(0, p(hi)), (0.25, p(lo))], 0.75), ['ep49_pizz-note_v4'],
               f'two notes {hi} then {lo} Hz, 0.25 s apart')
    left = p(440.0) * np.array([[1.0], [0.3]])
    right = p(349.23) * np.array([[0.3], [1.0]])
    derive('ep49_d_pluck-lr', place([(0, left), (0.40, right)], 0.75), ['ep49_pizz-note_v4'],
           'A4 panned left, F4 panned right 0.40 s later (partial pan so phone mono keeps both)')
    # Fix round R2 (D-03): the picked sting with the second note 0.30 s after the first (was 0.25), so it lands after the last word.
    derive('ep49_d_sting_a-a4-d4-late', place([(0, p(440.0)), (0.30, p(293.66))], 0.8), ['ep49_pizz-note_v4'],
           'two notes 440.0 then 293.66 Hz, 0.30 s apart')
    # Woodblock: one take, three rising steps for the rule of three; take v3 lowered for the deadpan stop.
    wb = cut(read('ep49_woodblock-hit_v1'), 0.015, 0.20, 0.002)
    for i, semis in enumerate((0, 3, 7), 1):
        derive(f'ep49_d_tick{i}', pitch(wb, 2 ** (semis / 12)), ['ep49_woodblock-hit_v1'], f'pitched +{semis} semitones')
    drop = cut(read('ep49_woodblock-hit_v3'), 0.015, 0.30, 0.002)
    derive('ep49_d_woodblock-drop', pitch(drop, 2 ** (-4 / 12)), ['ep49_woodblock-hit_v3'], 'pitched -4 semitones')
    # Footsteps: single steps from a take, re-laid at the cadence of the shot.
    brisk = read('ep49_steps-brisk_v3')
    slices = [cut(brisk, t - 0.01, t + 0.29) for t in (0.13, 0.75, 1.35, 1.95, 2.52)]
    derive('ep49_d_steps-brisk', place([(i * 0.40, slices[i % 5]) for i in range(8)], 3.25), ['ep49_steps-brisk_v3'],
           'five steps of the take, 8 steps at 0.40 s')
    # Fix round R2 (D-01, D-02): single steps re-laid on the picture's footfalls (walk code of B02-SH01 / run cycle of B03-SH01,
    # checked on the draft cut). Frames are composition frames; the file starts on the cue's placement frame.
    def footfalls(name, take, times, tail, start_frame, steps, length, how):
        audio = read(take)
        out = []
        for i, (frame, gain_db) in enumerate(steps):
            x = cut(audio, times[i % len(times)] - 0.01, times[i % len(times)] + tail, 0.004)
            n = int(0.04 * SR)
            x[:, -n:] *= np.linspace(1, 0, n)
            x *= 10 ** (gain_db / 20) / np.abs(x).max()  # every step to the same peak, then its own level
            out.append(((frame - start_frame) / 30 - 0.01, x))
        derive(name, place(out, length), [take], how)

    footfalls('ep49_d_steps-strut-cut2', 'ep49_steps-strut_v4', (0.65, 1.25, 1.77, 2.46), 0.36, 239,
              [(243, 0), (252, 0), (262, 0), (276, -2), (292, -7), (302, -8)], 2.9,
              'six steps on B02-SH01 footfalls f243/252/262/276 (full), 292/302 (soft stop and turn), file start f239')
    footfalls('ep49_d_steps-march-run2', 'ep49_steps-march_v3', (1.19, 1.59, 2.02, 2.85), 0.18, 614,
              [(620, 0), (635, -1), (650, 0), (665, -1), (680, 0), (695, -1)], 3.0,
              'six steps on B03-SH01 run-cycle touchdowns f620/635/650/665/680/695, file start f614')
    # Car cooling ticks: three single clicks with silence between them.
    t4 = read('ep49_car-tick2_v4')
    derive('ep49_d_car-ticks', place([(0.0, cut(t4, 0.015, 0.12)), (0.45, cut(t4, 1.165, 1.27)), (1.05, cut(t4, 0.595, 0.70))], 1.2),
           ['ep49_car-tick2_v4'], 'three single clicks at 0, 0.45 and 1.05 s')
    derive('ep49_d_room-paper-air', ffilter(read('ep49_amb-paper-air_v2'), 'highpass=f=220,highpass=f=220,lowpass=f=9000'),
           ['ep49_amb-paper-air_v2'], 'high-passed at 220 Hz (twice) to remove the rumble, low-passed 9 kHz')


SFX = dict(normalize='peak', trim_silence=True, fade_out_ms=20)
ONE = dict(normalize='peak', fade_out_ms=20)
AMB = dict(normalize='loudness', target_lufs=-14, loop=True, loop_crossfade_ms=1500)
MUS = dict(normalize='loudness', target_lufs=-14)

# key: (type/category/id, source take, process options, description, tags)
ITEMS = {
    'amb-forest': ('ambience/nature/nature_pine-mist-wind_01', 'ep49_amb-forest_v2', dict(AMB, start_seconds=0.4, end_seconds=14.8),
                   'Cold hollow wind through a misty pine forest with faint dry leaves, no birds or insects, loop', 'forest pine wind cold mist leaves'),
    'amb-room': ('ambience/room/room_paper-air-soft_02', 'ep49_d_room-paper-air', dict(AMB, start_seconds=0.2, end_seconds=8.8),
                 'Near-dry soft airy paper-like room tone for explainer inserts, rumble removed, loop', 'room tone air paper explainer insert'),
    'amb-lot': ('ambience/outdoor/outdoor_lot-afternoon-birds_01', 'ep49_amb-lot_v3', dict(AMB, start_seconds=0.1, end_seconds=15.2),
                'Warm sunny afternoon beside trees: sparse small birds, faint distant road hum, soft breeze, loop', 'parking lot afternoon birds traffic warm'),
    'mus-pulse': ('music/bed/bed_marimba-curious-pulse_01', 'ep49_mus-pulse_v1', dict(MUS, end_seconds=10.2, fade_out_ms=300),
                  'Sparse curious muted-marimba pulse with pizzicato, D minor, 114 BPM, sneaky', 'marimba pulse curious mystery comedy'),
    'mus-strut': ('music/bed/bed_pizz-strut-jaunty_01', 'ep49_mus-strut_v1', dict(MUS, end_seconds=10.0, fade_out_ms=100),
                  'Jaunty strum, pizzicato and marimba with shaker, D major, 114 BPM, cocky swagger', 'pizzicato strum jaunty swagger comedy'),
    'mus-drone': ('music/tension/tension_bowed-drone-rise-d_01', 'ep49_mus-drone_v1', dict(MUS, end_seconds=11.0, fade_out_ms=300),
                  'Low eerie bowed bass and cello drone in D, fades in and swells to a peak about 7-9 s', 'drone bowed eerie swell tension'),
    'mus-science': ('music/bed/bed_marimba-explainer-clean_01', 'ep49_mus-science_v3', dict(MUS, end_seconds=14.0, fade_out_ms=400),
                    'Clean light marimba and soft synth explainer bed, calm and analytical, about 114 BPM', 'marimba synth explainer science clean'),
    'pluck-hook': ('sfx/stinger/stinger_pizz-low-eerie_01', 'ep49_d_pluck-hook_a-d3', ONE,
                   'One low eerie pizzicato pluck (D3) with two short echoes', 'pizzicato pluck low eerie sting'),
    'mist-snap': ('sfx/whoosh/whoosh_mist-snap-away_01', 'ep49_mist-snap_v2', SFX,
                  'Short airy whoosh that sweeps up and snaps away, a wisp vanishing', 'whoosh mist snap vanish'),
    'steps-strut': ('sfx/foley/foley_trail-walk-relaxed_03', 'ep49_d_steps-strut-cut2', ONE,
                    'Six boot steps on dirt and dry leaves slowing to a stop (0.13, 0.43, 0.77, 1.23, soft 1.77 and 2.10 s)',
                    'footsteps walk stop dirt leaves trail'),
    'steps-brisk': ('sfx/foley/foley_trail-walk-brisk_01', 'ep49_d_steps-brisk', SFX,
                    'Eight brisk light steps on dirt and dry leaves, 0.40 s apart', 'footsteps brisk dirt leaves trail'),
    'tick1': ('sfx/comedy/comedy_woodblock-count-rise_01', 'ep49_d_tick1', ONE, 'Dry woodblock tick, step one of three rising', 'woodblock tick count one'),
    'tick2': ('sfx/comedy/comedy_woodblock-count-rise_02', 'ep49_d_tick2', ONE, 'Dry woodblock tick, step two (+3 semitones)', 'woodblock tick count two'),
    'tick3': ('sfx/comedy/comedy_woodblock-count-rise_03', 'ep49_d_tick3', ONE, 'Dry woodblock tick, step three (+7 semitones)', 'woodblock tick count three'),
    'wb-drop': ('sfx/comedy/comedy_woodblock-deadpan-stop_01', 'ep49_d_woodblock-drop', ONE,
                'One dry lowered woodblock knock for a music stop', 'woodblock knock deadpan stop'),
    'steps-march': ('sfx/foley/foley_trail-march-heavy_03', 'ep49_d_steps-march-run2', ONE,
                    'Six heavy jogging steps on dirt and dry leaves, 0.50 s apart from 0.20 s', 'footsteps jog run heavy dirt leaves trail'),
    'breaths': ('sfx/foley/foley_hiker-pant-short_01', 'ep49_breaths_v1', dict(SFX, start_seconds=0.05, mono=True),
                'Short quick unvoiced panting of a man walking fast, close', 'breath pant effort walking'),
    'skid': ('sfx/foley/foley_boot-skid-dirt_01', 'ep49_skid_v2', SFX, 'One boot skidding to a stop on gritty dirt and leaves', 'skid boot stop dirt'),
    'swell': ('sfx/tension/tension_bowed-swell-shock_01', 'ep49_drone-swell_v3', SFX,
              'Dark bowed low-string swell, peaks about 1 s after the start, then decays', 'drone swell bowed shock'),
    'shimmer': ('sfx/tension/tension_ghost-wind-shimmer_01', 'ep49_ghost-shimmer_v4', SFX,
                'Cold ghostly wind shimmer that builds and fades, no voices', 'ghost wind shimmer eerie mist'),
    'ding': ('sfx/ui/ui_highlight-ding-clean_01', 'ep49_ding_v2', SFX, 'One crisp clean highlight ding, no low wash', 'ding highlight chime clean'),
    'stamp': ('sfx/foley/foley_xmark-stamp-soft_01', 'ep49_x-stamp_v2', dict(ONE, start_seconds=0.03, end_seconds=0.40),
              'One soft stamp thud on paper for a cross-out mark', 'stamp thud paper x mark'),
    'pluck-lr': ('sfx/comedy/comedy_pluck-left-right_01', 'ep49_d_pluck-lr', ONE,
                 'Two playful plucks, high on the left then lower on the right, 0.40 s apart', 'pizzicato pluck left right pan'),
    'riser': ('sfx/reveal/reveal_marimba-curve-resolve_01', 'ep49_riser_v4', SFX,
              'Subtle marimba and synth scale that curves up and resolves on D about 1.8 s in', 'riser marimba synth resolve gentle'),
    'map-chime': ('sfx/reveal/reveal_map-chime-whimsy_01', 'ep49_map-chime_v1', SFX, 'Whimsical glockenspiel map-reveal chime', 'chime glockenspiel map reveal'),
    'scribble': ('sfx/foley/foley_pencil-loop-scribble_01', 'ep49_scribble_v2', SFX, 'Fast pencil scribbling looping lines on paper', 'pencil scribble trace paper'),
    'horn': ('sfx/vehicle/vehicle_car-horn-double-tap_01', 'ep49_car-horn_v4', dict(ONE, end_seconds=0.40),
             'Two quick taps of a sedan horn, close, dry', 'car horn beep double tap'),
    'bush': ('sfx/nature/nature_bush-part-rustle_01', 'ep49_bush_v1', SFX, 'One crisp rustle of two hands parting a leafy bush', 'bush leaves rustle part'),
    'car-ticks': ('sfx/vehicle/vehicle_parked-cooling-ticks_01', 'ep49_d_car-ticks', ONE,
                  'Three small separate metal cooling ticks of a parked car', 'car tick cooling metal parked'),
    'sting': ('sfx/stinger/stinger_pizz-deadpan-drop_02', 'ep49_d_sting_a-a4-d4-late', ONE,
              'Dry two-note deadpan pizzicato drop, A4 then D4 0.30 s later, about 0.6 s', 'pizzicato sting deadpan drop ending'),
}


async def main():
    build_derived()
    for key, (target, take, opts, desc, tags) in ITEMS.items():
        kind, category, sid = target.split('/')
        if not os.path.exists(os.path.join(LIB, target + '.wav')):
            res = await server.process_audio(input_audio=raw(take), sample_rate=48000, title=f'ep49_p_{key}_{sid[-2:]}', **opts)
            args = [sys.executable, '-I', os.path.join(ROOT, 'scripts', 'sound-library.py'), 'file', res['path'], target,
                    '--description', desc + '. Stable Audio 3, measured, not listened', '--tags', tags,
                    '--first-used-by', 'Reels Creator / EDU-EP49', '--picked', take + '.wav']
            if opts.get('loop'):
                args.append('--loop')
            subprocess.run(args, check=True)
        dest = 'audio' if kind in ('music', 'ambience') else 'sfx'
        subprocess.run(['python3', '-I', os.path.join(ROOT, 'scripts', 'store.py'), 'use', f'library/sound/{target}.wav',
                        f'public/{dest}/{category}/{sid}.wav', '--episode', 'edu-ep49'], check=True, cwd=ROOT)


asyncio.run(main())
