"""Cut, process and file the EDU-EP41-SHORT sounds from the audio-studio raw takes.

Run with the audio-studio venv (it has numpy and soundfile), from the repository root:
  ~/Developer/audio-studio-mcp/.venv/bin/python scripts/edu-series/ep41/short/sound-build.py
Edits (segment, pitch, filter, concatenate, reverse) are ffmpeg steps written into library/sound/_raw with the source
sidecar; the final pass is the audio-studio server's own process_audio; filing is scripts/sound-library.py. IDs that
are already filed are skipped, so a rerun changes nothing.
"""
import asyncio, json, os, subprocess, sys

ROOT = os.getcwd()
STUDIO = os.path.expanduser('~/Developer/audio-studio-mcp/src')
LIB = os.path.join(os.environ.get('REELS_STORE', os.path.expanduser('~/ReelsStore')), 'library', 'sound')
RAW = os.path.join(LIB, '_raw')
os.environ.setdefault('AUDIO_STUDIO_OUTPUT_DIR', RAW)
sys.path.insert(0, STUDIO)
from audio_studio_mcp import server  # noqa: E402


def raw(name):
    return os.path.join(RAW, f'e41-{name}.wav')


def edit(out, inputs, graph):
    """ffmpeg filter_complex over raw takes -> _raw/e41-edit-<out>.wav with a sidecar naming its sources."""
    path = os.path.join(RAW, f'e41-edit-{out}.wav')
    args = ['ffmpeg', '-v', 'error', '-y']
    for i in inputs:
        args += ['-i', raw(i)]
    subprocess.run(args + ['-filter_complex', graph, '-map', '[o]', '-ar', '44100', '-c:a', 'pcm_s24le', path], check=True)
    meta = json.load(open(raw(inputs[0]) + '.json'))
    meta.update(kind='edit', file=os.path.basename(path), ffmpeg_filter=graph,
                sources=[f'e41-{i}.wav' for i in inputs])
    json.dump(meta, open(path + '.json', 'w'), ensure_ascii=False, indent=2)
    return path


def seg(i, a, b, extra=''):
    return f'[{i}:a]atrim={a}:{b},asetpts=PTS-STARTPTS{extra}'


def chain(name, take, cuts, starts, gain=0):
    """Place short slurp segments of one take at exact times (the picture's suck pulses)."""
    n = len(starts)
    parts = [f'[0:a]asplit={n}' + ''.join(f'[s{i}]' for i in range(n))]
    for i, t in enumerate(starts):
        a, b = cuts[i % len(cuts)]
        ms = int(round(t * 1000))
        parts.append(f'[s{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b - a - 0.04:.3f}:d=0.04,'
                     f'adelay={ms}|{ms}[d{i}]')
    parts.append(''.join(f'[d{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,volume={gain}dB[o]')
    return edit(name, [take], ';'.join(parts))


def one(name, take, graph_tail):
    return edit(name, [take], f'[0:a]{graph_tail}[o]')


SFX = dict(normalize='peak')
BED = dict(normalize='loudness', target_lufs=-14)


def build_list():
    cuts18 = [(0.08, 0.34), (0.68, 0.96), (1.36, 1.64), (1.92, 2.18)]
    horn = edit('s17-horn', ['s17-bus-horn_v4'],
                f'[0:a]asplit=2[a][b];[a]atrim=0:0.30,asetpts=PTS-STARTPTS,asetrate=44100*1.26,aresample=44100,'
                f'apad=pad_dur=0.09[x];[b]atrim=0.62:1.10,asetpts=PTS-STARTPTS[y];'
                f'[x][y]concat=n=2:v=0:a=1,lowpass=f=4500,aecho=0.8:0.6:90:0.18[o]')
    # (id, type, source, process kwargs, loop, description, tags)
    f = 'sfx'
    return [
        ('foley_slush-straw-slurp-long_01', f, raw('s01-long-slurp_v3'), dict(SFX, start_seconds=0.05, end_seconds=1.65, fade_out_ms=60), False,
         'Long wet straw slurp of icy slush through a dome lid, fine ice crackle, close and dry, 1.6 s', 'slurp straw slush ice comic'),
        ('foley_slush-straw-pull-last_01', f, raw('s01-long-slurp_v3'), dict(SFX, start_seconds=1.65, end_seconds=2.12, fade_in_ms=15, fade_out_ms=60), False,
         'Small last pull on a straw in slush, tail of the long slurp, 0.45 s', 'slurp straw slush short'),
        ('foley_slush-straw-clamp-suck_01', f, raw('s08-happy-slurp_v1'), dict(SFX, start_seconds=0.0, end_seconds=0.45, fade_out_ms=40), False,
         'Short straw suck as lips clamp back on, slush, 0.45 s', 'slurp straw short clamp'),
        ('foley_slush-straw-slurp-happy_01', f, raw('s08-happy-slurp_v3'), dict(SFX, start_seconds=0.0, end_seconds=0.46, fade_out_ms=30), False,
         'Short satisfied wet slurp of slush, first gulp, 0.46 s', 'slurp straw slush happy'),
        ('foley_slush-straw-slurp-happy_02', f, raw('s08-happy-slurp_v3'), dict(SFX, start_seconds=0.58, end_seconds=1.08, fade_in_ms=10, fade_out_ms=30), False,
         'Short satisfied wet slurp of slush, second gulp, 0.5 s', 'slurp straw slush happy'),
        ('foley_slush-straw-slurp-cutoff_01', f, raw('s08-happy-slurp_v2'), dict(SFX, start_seconds=0.72, end_seconds=1.02, fade_in_ms=10, fade_out_ms=3), False,
         'Straw slurp that stops dead mid-suck, 0.3 s', 'slurp straw cutoff abrupt'),
        ('foley_slush-straw-chain-fast_01', f, chain('s18-fast', 's18-slurp-chain_v3', cuts18, [0, 0.3333, 0.6667, 1.0]), dict(SFX, fade_out_ms=20), False,
         'Four frantic short slurps 10 frames apart at 30 fps, 1.28 s', 'slurp straw fast chain comic'),
        ('foley_slush-straw-chain-soft_01', f, chain('s18-soft', 's18-slurp-chain_v3', cuts18, [i * 0.4 for i in range(14)]), dict(SFX, fade_out_ms=40), False,
         'Fourteen short slurps 12 frames apart at 30 fps, 5.5 s, for under a narrated line', 'slurp straw chain steady'),
        ('foley_slush-straw-sip-happy_01', f, raw('s08-happy-slurp_v4'), dict(SFX, start_seconds=0.66, end_seconds=1.14, fade_in_ms=10, fade_out_ms=40), False,
         'One contented sip of slush through a straw, 0.48 s', 'slurp sip straw happy'),
        ('foley_slush-straw-slurp-defiant_01', f, raw('s01-long-slurp_v4'), dict(SFX, start_seconds=1.82, end_seconds=2.26, fade_in_ms=10, fade_out_ms=20), False,
         'Short hard defiant slurp, 0.44 s', 'slurp straw short defiant'),
        ('foley_slush-straw-empty-gurgle_01', f, raw('s34-empty-gurgle_v2'), dict(SFX, start_seconds=1.10, end_seconds=1.86, fade_in_ms=15, fade_out_ms=40), False,
         'Final dry rattly gurgle of an empty slush cup, 0.75 s', 'slurp empty gurgle straw rattle'),
        ('foley_straw-sip-distant-outdoor_01', f, one('s39', 's39b-thin-sip_v4', 'atrim=0.60:1.08,asetpts=PTS-STARTPTS,highpass=f=350,lowpass=f=6500,aecho=0.8:0.5:55|110:0.22|0.12'),
         dict(SFX, fade_in_ms=10, fade_out_ms=60), False,
         'One small bright straw slurp heard from a few metres outside, 0.5 s plus a short outdoor tail', 'slurp straw distant outdoor'),
        ('comedy_brain-freeze-zing-m_01', f, raw('s29-zing-xl_v1'), dict(SFX, start_seconds=0.04, end_seconds=0.76, fade_out_ms=200), False,
         'Medium comic brain-freeze zing: ice-crack snap and short high whine, 0.7 s; not an alarm', 'zing ice crack whine comic brainfreeze'),
        ('comedy_brain-freeze-zing-s_01', f, raw('s29-zing-xl_v1'), dict(SFX, start_seconds=0.04, end_seconds=0.46, fade_out_ms=120), False,
         'Small brain-freeze zing, 0.4 s, same character as the medium one', 'zing ice small comic'),
        ('comedy_brain-freeze-zing-mini_01', f, one('s16', 's29-zing-xl_v1', 'atrim=0.04:0.43,asetpts=PTS-STARTPTS,asetrate=44100*1.3,aresample=44100,afade=t=out:st=0.16:d=0.14'),
         SFX, False, 'Mini brain-freeze zing pitched up, 0.3 s', 'zing mini ding comic'),
        ('comedy_brain-freeze-zing-xl_01', f, raw('s29-zing-xl_v2'), dict(SFX, start_seconds=0.04, end_seconds=1.50, fade_out_ms=180), False,
         'Biggest brain-freeze zing: ice-crack snap, long rising high whine with a wobble at the end, 1.45 s', 'zing xl ice whine comic'),
        ('foley_glass-frozen-nail-tink_01', f, raw('s03-tink_v2'), dict(SFX, end_seconds=0.30, fade_out_ms=40), False,
         'One tiny high fingernail tink on a frozen glass, 0.3 s', 'tink glass nail frozen tiny'),
        ('comedy_inset-pop-cork-soft_01', f, raw('s05-pop_v2'), dict(SFX, end_seconds=0.18, fade_out_ms=30), False,
         'Small soft cork-like pluck pop for a picture inset appearing, 0.18 s', 'pop cork inset ui soft'),
        ('comedy_inset-pop-cork-reverse_01', f, one('s05-rev', 's05-pop_v2', 'atrim=0:0.18,asetpts=PTS-STARTPTS,areverse,volume=-4dB'),
         dict(fade_in_ms=10), False, 'The soft inset pop reversed and 4 dB quieter, for the inset leaving, 0.18 s', 'pop reverse inset ui soft'),
        ('foley_plastic-cup-fingertip-tap_01', f, raw('s06-cup-tap_v4'), dict(SFX, end_seconds=0.14, fade_out_ms=20), False,
         'One dry hollow fingertip tap on a cold plastic cup, 0.1 s', 'tap plastic cup hollow fingertip'),
        ('ice_frost-form-crackle_01', f, raw('s12-frost_v1'), dict(SFX, start_seconds=0.12, end_seconds=0.68, fade_in_ms=40, fade_out_ms=80), False,
         'Delicate frost crackle forming on glass, 0.55 s', 'frost ice crackle delicate'),
        ('pulse_synth-warm-thump_01', f, one('s13', 's13-synth-pulse_v2', 'asetrate=44100*2,aresample=44100,highpass=f=60'),
         dict(SFX, end_seconds=0.5, fade_in_ms=5, fade_out_ms=120), False,
         'Soft warm low synth thump with a short tail, an octave up so a phone plays it, 0.5 s', 'pulse synth thump warm nerve'),
        ('pulse_synth-rising-travel_01', f, raw('s13b-rising-pulse_v2'), dict(SFX, start_seconds=0.10, end_seconds=1.12, fade_in_ms=60, fade_out_ms=120), False,
         'Soft synth tone rising for one second, a signal travelling, 1.0 s', 'pulse synth rising travel'),
        ('mechanical_toy-dial-ratchet_01', f, raw('s14-dial-ratchet_v2'), dict(SFX, end_seconds=0.66, fade_out_ms=30), False,
         'Tiny plastic toy-dial ratchet ticks, 0.65 s', 'ratchet dial ticks toy'),
        ('vehicle_minibus-horn-two-tone-far_01', f, horn, SFX, False,
         'Friendly two-tone minibus toot (high then low), far down an open road, 0.85 s', 'horn bus two-tone far friendly'),
        ('tension_riser-comic-bus-engine_01', f, raw('s19-bus-riser_v4'), dict(SFX, fade_out_ms=300), False,
         'Eleven-second slow comic riser with a small engine hum, quiet start, climbing to a peak near 10 s', 'riser comic engine bus slow'),
        ('foley_book-thick-flop-open_01', f, raw('s20b-book-flop_v1'), dict(SFX, start_seconds=0.40, end_seconds=1.00, fade_out_ms=100), False,
         'Thick book flopping open: soft paper thump and page whisper, 0.6 s', 'book flop pages thump'),
        ('foley_felt-pen-squeak-ring_01', f, raw('s21-pen-squeak_v3'), dict(SFX, end_seconds=0.55, fade_in_ms=10, fade_out_ms=60), False,
         'Felt-tip pen squeaking round a circle, 0.55 s', 'felt pen marker squeak draw'),
        ('vehicle_minibus-brake-squeal-hiss_01', f, raw('s23-air-brake_v3'), dict(SFX, end_seconds=1.75, fade_out_ms=250), False,
         'Minibus braking: squeal and air hiss with a release, close, 1.75 s', 'brake squeal hiss bus air'),
        ('foley_tin-fringe-breeze-rustle_01', f, raw('s26-tin-breeze_v3'), dict(SFX, start_seconds=0.2, end_seconds=2.3, fade_in_ms=150, fade_out_ms=400), False,
         'Gentle gust through a tin roof fringe, light metallic rustle, 2.1 s', 'breeze tin rustle wind'),
        ('nature_bulbul-bright-phrase_01', f, raw('s25-bulbul_v1'), dict(SFX, start_seconds=0.1, end_seconds=1.75, fade_out_ms=120), False,
         'Bright chirpy afternoon songbird phrase (bulbul brief), mid distance, 1.65 s', 'bird bulbul chirp bright afternoon'),
        ('foley_bench-old-wood-creak-lean_01', f, raw('s30-bench-creak_v3'), dict(SFX, start_seconds=0.48, end_seconds=0.98, fade_in_ms=30, fade_out_ms=60), False,
         'Soft old-wood bench creak as someone leans, 0.5 s', 'creak bench wood lean'),
        ('impact_warm-padded-whoomp-tiny_01', f, raw('s31-warm-whoomp_v1'), dict(SFX, end_seconds=0.40, fade_out_ms=80), False,
         'Soft warm padded whoomp, low and tiny, 0.4 s', 'whoomp warm padded soft'),
        ('reveal_frost-melt-shimmer_01', f, raw('s31-melt-shimmer_v3'), dict(SFX, end_seconds=1.25, fade_in_ms=150, fade_out_ms=500), False,
         'Gentle high melt sparkle fading away, 1.25 s', 'shimmer sparkle melt frost'),
        ('foley_plastic-cup-crush-dome-pop_01', f, raw('s35b-cup-crush_v3'), dict(SFX, start_seconds=0.72, end_seconds=1.12, fade_out_ms=40), False,
         'Thin plastic cup crushed in a fist with the lid popping, 0.4 s', 'crush plastic cup crunch pop'),
        ('foley_bus-step-ribbed-steel_01', f, raw('s36-metal-step_v2'), dict(SFX, end_seconds=0.40, fade_out_ms=60), False,
         'One hollow footstep, rubber sole on a ribbed steel bus step, 0.35 s', 'footstep metal bus step hollow'),
        ('foley_bus-step-ribbed-steel_02', f, raw('s36-metal-step_v4'), dict(SFX, end_seconds=0.40, fade_out_ms=60), False,
         'Second hollow footstep on a steel bus step, brighter, 0.35 s', 'footstep metal bus step hollow'),
        ('comedy_tuba-sigh-falling-soft_01', f, one('s38', 's38b-tuba-fall_v1', 'atrim=0.45:1.50,asetpts=PTS-STARTPTS,afade=t=in:d=0.04,volume=eval=frame:volume=\'1-0.55*t/1.05\',afade=t=out:st=0.70:d=0.35'),
         SFX, False, 'One soft tuba note sliding down and deflating, a sigh, 1.05 s', 'tuba sigh falling deflate comic ending'),
        ('vehicle_minibus-folding-door-hiss_01', f, raw('s40-bus-door_v1'), dict(SFX, end_seconds=1.15, fade_out_ms=150), False,
         'Pneumatic folding minibus door: short hisses and a soft rubber thud, 1.15 s', 'bus door pneumatic hiss thud'),
        ('pluck_marimba-two-rising_01', 'instrument', raw('s08p-marimba-pluck_v4'), dict(SFX, end_seconds=0.65, fade_out_ms=80), False,
         'Two quick bright rising marimba notes, 0.65 s', 'marimba pluck two rising happy'),
        ('stinger_marimba-uke-sunny_01', 'music', raw('s24-bright-sting_v4'), dict(BED, end_seconds=1.45, fade_out_ms=200), False,
         'Bright happy marimba and ukulele sting, relief, 1.45 s', 'stinger marimba ukulele happy relief'),
        ('nature_cicadas-hot-street-shimmer_01', 'ambience', one('s02', 's02-cicadas_v3', 'highpass=f=900,highpass=f=900'),
         dict(BED, start_seconds=0.5, end_seconds=13.0, loop=True, loop_crossfade_ms=1500), True,
         'Steady cicada shimmer of a very hot afternoon, low traffic rumble removed, 11 s loop', 'cicadas hot afternoon ambience loop thai'),
        ('room_paper-hush-quiet_01', 'ambience', raw('s11-paper-tone_v1'),
         dict(BED, start_seconds=0.5, end_seconds=9.0, loop=True, loop_crossfade_ms=1000), True,
         'Near-silent soft paper room tone for diagram shots, 7.5 s loop (normalized; mix very low)', 'room tone paper quiet diagram loop'),
        ('mechanical_minibus-diesel-idle-cabin_01', 'ambience', one('s27', 's27b-diesel-clatter_v2', 'highpass=f=55,equalizer=f=400:t=o:w=2:g=7,equalizer=f=1800:t=o:w=2:g=4'),
         dict(BED, start_seconds=0.5, end_seconds=11.0, loop=True, loop_crossfade_ms=1000), True,
         'Diesel minibus idling heard from inside with the door open, mids lifted for phones, 9.5 s loop', 'diesel idle bus cabin engine loop'),
        ('mechanical_dash-fan-small-hum_01', 'ambience', raw('s37-dash-fan_v2'),
         dict(BED, start_seconds=0.8, end_seconds=7.8, loop=True, loop_crossfade_ms=1000), True,
         'Small dashboard fan hum in a parked vehicle, 6 s loop', 'fan hum dashboard cabin loop'),
        ('bed_hot-afternoon-bounce-100_01', 'music', raw('m01-hot-afternoon_v1'),
         dict(BED, start_seconds=0.524, end_seconds=19.824, loop=True, loop_crossfade_ms=100), True,
         'Lazy bouncy hot-afternoon loop, 100 bpm, plucked upright bass, marimba, brushed snare, ukulele, 8 bars 19.2 s', 'bounce comedy sunny marimba ukulele bass 100bpm loop'),
        ('bed_hot-afternoon-bass-only-100_01', 'music', one('m01-bass', 'm01-hot-afternoon_v1', 'lowpass=f=260,lowpass=f=260'),
         dict(BED, start_seconds=0.524, end_seconds=19.824, loop=True, loop_crossfade_ms=100), True,
         'The 100 bpm hot-afternoon loop with only the low end (bass), sample-aligned with the full loop', 'bass only thin loop 100bpm'),
        ('bed_marimba-calm-line-100_01', 'music', raw('m01-marimba-calm_v1'), dict(BED, fade_out_ms=300), False,
         'One gentle slow solo marimba line, calm and kind, 12 s', 'marimba calm gentle solo line'),
        # _02 takes: the _01 fan and bass-only loop measured mostly below what a phone speaker plays (centroid 81 and 108 Hz).
        ('mechanical_dash-fan-small-hum_02', 'ambience', raw('s37-dash-fan_v1'),
         dict(BED, start_seconds=1.6, end_seconds=8.2, loop=True, loop_crossfade_ms=1000), True,
         'Small whirring dashboard fan in a parked vehicle, 5.6 s loop', 'fan whir dashboard cabin loop'),
        ('bed_hot-afternoon-bass-only-100_02', 'music', one('m01-bass2', 'm01-hot-afternoon_v1', 'lowpass=f=430,lowpass=f=430'),
         dict(BED, start_seconds=0.524, end_seconds=19.824, loop=True, loop_crossfade_ms=100), True,
         'The 100 bpm hot-afternoon loop thinned to its bass (below about 430 Hz, audible on a phone), sample-aligned with the full loop', 'bass only thin loop 100bpm'),
        ('foley_straw-sip-distant-outdoor_02', f, one('s39-v1', 's39b-thin-sip_v1', 'atrim=0.60:1.15,asetpts=PTS-STARTPTS,highpass=f=350,lowpass=f=7000,aecho=0.8:0.5:55|110:0.2|0.1'),
         dict(SFX, fade_in_ms=10, fade_out_ms=60), False,
         'One small bright airy straw slurp heard from a few metres outside, 0.55 s plus a short outdoor tail (broadband take; _01 measured tonal)', 'slurp straw distant outdoor'),
    ]


async def main():
    for sid, kind, src, kw, loop, desc, tags in build_list():
        category = sid.split('_')[0]
        if os.path.exists(os.path.join(LIB, kind, category, sid + '.wav')):
            print('skip', sid)
            continue
        params = dict(input_audio=src, start_seconds=0.0, end_seconds=None, trim_silence=False, silence_threshold_db=-50.0,
                      mono=False, normalize='none', target_lufs=-14.0, peak_ceiling_db=-1.0, loop=False,
                      loop_crossfade_ms=200.0, fade_in_ms=0.0, fade_out_ms=0.0, format='wav', sample_rate=48000,
                      ogg_quality=0.6, title=f'e41-proc-{sid}')
        params.update(kw)
        result = await server.process_audio(**params)
        out = result.get('path') or result.get('output') or os.path.join(RAW, f'e41-proc-{sid}.wav')
        args = ['python3', '-I', os.path.join(ROOT, 'scripts', 'sound-library.py'), 'file', out, f'{kind}/{category}/{sid}',
                '--description', desc + '. Stable Audio 3, measured not listened. EDU-EP41', '--tags', tags,
                '--first-used-by', 'Reels Creator / EDU-EP41', '--picked', os.path.basename(src)]
        subprocess.run(args + (['--loop'] if loop else []), check=True)


asyncio.run(main())
