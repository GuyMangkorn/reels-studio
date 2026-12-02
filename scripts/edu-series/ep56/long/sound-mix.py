#!/usr/bin/env python3
"""EDU-EP56-LONG sound mix (Editor, W5.3, 30 Nov 2026; re-timed 1 Dec 2026: EDU-EP56-BOARD-R4, cue sheet scripts/edu-series/ep56/sound-cues.json, 186 entries,
18817 f at 30 fps, 48 kHz). Places each cue at its composition frame at Ton's `gainDb` + gainRamps + the per-layer tuning (LAYER_DB, ADJ:
set by measurement with python3 -I scripts/mix-levels.py), gates looped/segmented cues with 6 f edge fades, applies dropWindows and the
cue notes (MUS-3, MUS-6, MUS-7, DRONE). SFX-REFCARD-IN plays once at each of its `placedFrames` (the enter frame of every
photo card that draws; src/videos/edu-ep56/chrome.tsx REF56). The voice is the locked VOICE-R2 track at unity on the timeline. Writes out/stems/{voice,bed,sfx,
accent}.wav (levels.stems) and public/audio/edu/EDU-EP56-LONG-draft-stem-v1.wav (all sound layers, no voice; reproducible, not committed).
Run from the repo root: python3 -I scripts/edu-series/ep56/long/sound-mix.py"""
import array, json, math, os, random, subprocess, wave
from operator import add
EXT = '.wav'   # built names use EXT so that scripts/sound-cues.py reads only placed sound files as quoted paths
FPS, SR, TOTAL = 30, 48000, 18817
N = TOTAL * SR // FPS
SHEET = json.load(open('scripts/edu-series/ep56/sound-cues.json'))
VOICE = 'public/narration/EDU-EP56-LONG-narration-v2' + EXT
STEM_OUT = 'public/audio/edu/EDU-EP56-LONG-draft-stem-v2' + EXT
STEMS, WORK = 'out/stems', 'out/ep56/w53r2/mix'
OFF = -90.0
# every file this mix plays (scripts/sound-cues.py reads these quoted paths)
PLACED = [
    'public/audio/bed/bed_descent-hadal-wonder_01.wav',
    'public/audio/bed/bed_descent-lonely-music-box_01.wav',
    'public/audio/bed/bed_descent-midnight-wobbly-waltz_01.wav',
    'public/audio/bed/bed_descent-spine-drone_01.wav',
    'public/audio/bed/bed_descent-surface-pizz-marimba_01.wav',
    'public/audio/bed/bed_descent-tension-slow-build_01.wav',
    'public/audio/bed/bed_descent-twilight-glass-bass_01.wav',
    'public/audio/bed/bed_descent-whalefall-market_01.wav',
    'public/audio/bed/bed_low-market-rhythm_01.wav',
    'public/audio/bed/bed_wobbly-comic-waltz_01.wav',
    'public/audio/electric/electric_lamp-faint-hum_01.wav',
    'public/audio/nature/nature_open-sea-boat-deck_01.wav',
    'public/audio/water/water_deep-near-silence-hum_01.wav',
    'public/audio/water/water_hadal-wide-deep-hum_01.wav',
    'public/audio/water/water_underwater-bright-bubbly_01.wav',
    'public/audio/water/water_underwater-cool-pressure-hum_01.wav',
    'public/audio/water/water_whalefall-slope-nibble-hum_01.wav',
    'public/sfx/comedy/comedy_breathy-rising-ooh-whistle_01.wav',
    'public/sfx/comedy/comedy_chattering-teeth_01.wav',
    'public/sfx/comedy/comedy_cheek-on-glass-squeak_01.wav',
    'public/sfx/comedy/comedy_deflating-low-brass-slide_01.wav',
    'public/sfx/comedy/comedy_drooping-low-brass-note_01.wav',
    'public/sfx/comedy/comedy_dry-cartoon-gulp_01.wav',
    'public/sfx/comedy/comedy_glass-sphere-hop-boing_01.wav',
    'public/sfx/comedy/comedy_polite-two-note-pluck_01.wav',
    'public/sfx/comedy/comedy_record-scratch-short_01.wav',
    'public/sfx/comedy/comedy_rubbery-eye-roll-reversed_01.wav',
    'public/sfx/comedy/comedy_rubbery-eye-roll-squeaks_01.wav',
    'public/sfx/comedy/comedy_sad-muted-trombone-bend_01.wav',
    'public/sfx/comedy/comedy_seven-pops-rising_01.wav',
    'public/sfx/comedy/comedy_underwater-kiss-pop-bubble_01.wav',
    'public/sfx/comedy/comedy_tiny-toy-spring-boing_01.wav',
    'public/sfx/comedy/comedy_xylophone-cheery-wave-off_01.wav',
    'public/sfx/creature/creature_deep-close-clicks-short_01.wav',
    'public/sfx/creature/creature_designed-baleen-moan_01.wav',
    'public/sfx/creature/creature_echo-clicks-approaching_01.wav',
    'public/sfx/creature/creature_echo-clicks-quickening_01.wav',
    'public/sfx/creature/creature_jaw-hinge-creak-string-stab_01.wav',
    'public/sfx/creature/creature_many-nibblers-on-bone_01.wav',
    'public/sfx/creature/creature_skitter-last-tick_01.wav',
    'public/sfx/creature/creature_swarm-leaving-far-above_01.wav',
    'public/sfx/creature/creature_swarm-passing-glass-muffled_01.wav',
    'public/sfx/creature/creature_tiny-legs-on-glass-skitter_01.wav',
    'public/sfx/creature/creature_tiny-roots-boring-crackle_01.wav',
    'public/sfx/creature/creature_tiny-swarm-rush-up_01.wav',
    'public/sfx/creature/creature_tiny-wood-crunch-bites_01.wav',
    'public/sfx/electric/electric_distant-lure-thin-hum_01.wav',
    'public/sfx/electric/electric_lamp-warm-hum-rise_01.wav',
    'public/sfx/electric/electric_phone-shutter-crisp_01.wav',
    'public/sfx/electric/electric_phone-shutter-double-click_01.wav',
    'public/sfx/electric/electric_pull-chain-lamp-switch_01.wav',
    'public/sfx/electric/electric_slow-sad-shutter-muffled_01.wav',
    'public/sfx/foley/foley_cotton-knot-tighten_01.wav',
    'public/sfx/foley/foley_cotton-tee-yank-flap_01.wav',
    'public/sfx/foley/foley_cup-foam-creak-muffled_01.wav',
    'public/sfx/foley/foley_dry-bone-knocks-far_01.wav',
    'public/sfx/foley/foley_empty-pocket-two-pats_01.wav',
    'public/sfx/foley/foley_foam-crush-crackle_01.wav',
    'public/sfx/foley/foley_foam-cup-squeak_01.wav',
    'public/sfx/foley/foley_frosty-breath-puff_01.wav',
    'public/sfx/foley/foley_glass-floor-scuffle-thud_01.wav',
    'public/sfx/foley/foley_photo-print-laydown-tap_01.wav',
    'public/sfx/foley/foley_quiet-single-plastic-rustle_01.wav',
    'public/sfx/foley/foley_shaky-nose-breath_01.wav',
    'public/sfx/foley/foley_sniff-close-dry_01.wav',
    'public/sfx/foley/foley_soda-ring-pull_01.wav',
    'public/sfx/foley/foley_sponge-crumble-tick_01.wav',
    'public/sfx/foley/foley_steel-rail-grip-creak_01.wav',
    'public/sfx/foley/foley_suction-cup-pop_01.wav',
    'public/sfx/foley/foley_taut-string-swing-creak_01.wav',
    'public/sfx/foley/foley_thick-glass-lean-creak_01.wav',
    'public/sfx/foley/foley_thin-plastic-rustle-underwater_01.wav',
    'public/sfx/foley/foley_wet-finger-slip-squeak_01.wav',
    'public/sfx/impact/impact_boat-rail-body-clank_01.wav',
    'public/sfx/impact/impact_fish-face-bonk-glass_01.wav',
    'public/sfx/impact/impact_glass-pad-tock-inside_01.wav',
    'public/sfx/impact/impact_knees-on-glass-floor_01.wav',
    'public/sfx/impact/impact_padded-thunk-biggest-strain_01.wav',
    'public/sfx/impact/impact_padded-thunk-step-1_01.wav',
    'public/sfx/impact/impact_padded-thunk-step-2_01.wav',
    'public/sfx/impact/impact_padded-thunk-step-3_01.wav',
    'public/sfx/impact/impact_palms-on-glass-sphere_01.wav',
    'public/sfx/impact/impact_seabed-landing-silt_01.wav',
    'public/sfx/impact/impact_sphere-landing-ooze_01.wav',
    'public/sfx/mechanical/mechanical_clockwork-fast-forward-whirr_01.wav',
    'public/sfx/mechanical/mechanical_glass-hatch-screw-seal_01.wav',
    'public/sfx/mechanical/mechanical_swell-tape-stop-cut_01.wav',
    'public/sfx/nature/nature_quake-rumble-roll-underwater_01.wav',
    'public/sfx/nature/nature_seagull-far-two-note_01.wav',
    'public/sfx/reveal/reveal_celesta-wonder-notes_01.wav',
    'public/sfx/reveal/reveal_clear-glass-tink_01.wav',
    'public/sfx/reveal/reveal_deep-whoa-bass-swell_01.wav',
    'public/sfx/reveal/reveal_giant-bubble-inflate-ring_01.wav',
    'public/sfx/reveal/reveal_glass-chime-ripple_01.wav',
    'public/sfx/reveal/reveal_glow-chimes-answer-high_01.wav',
    'public/sfx/reveal/reveal_glow-chimes-cluster_01.wav',
    'public/sfx/reveal/reveal_hatch-plop-slowed-echo_01.wav',
    'public/sfx/reveal/reveal_hollow-bones-wind-resonance_01.wav',
    'public/sfx/reveal/reveal_hopeful-twinkle-fuller_01.wav',
    'public/sfx/reveal/reveal_hopeful-twinkle-three-bells_01.wav',
    'public/sfx/reveal/reveal_lamp-dim-bell-slide_01.wav',
    'public/sfx/reveal/reveal_long-falling-low-tone_01.wav',
    'public/sfx/reveal/reveal_magic-glass-shimmer-swirl_01.wav',
    'public/sfx/reveal/reveal_magic-shimmer-quote-underwater_01.wav',
    'public/sfx/reveal/reveal_magic-two-bell-glint_01.wav',
    'public/sfx/reveal/reveal_round-synth-depth-tone_01.wav',
    'public/sfx/reveal/reveal_soft-low-bell-point_01.wav',
    'public/sfx/reveal/reveal_tiny-underwater-tink-low-right_01.wav',
    'public/sfx/reveal/reveal_tiny-underwater-tink_01.wav',
    'public/sfx/room/room_quiet-deep-room-tone_01.wav',
    'public/sfx/stinger/stinger_cocky-pizz-pluck_01.wav',
    'public/sfx/stinger/stinger_cymbal-swell-cut_01.wav',
    'public/sfx/stinger/stinger_doublebass-doubt-note_01.wav',
    'public/sfx/stinger/stinger_dry-pizz-question-pluck_01.wav',
    'public/sfx/stinger/stinger_faint-marimba-memory_01.wav',
    'public/sfx/stinger/stinger_grand-orchestral-swell-arrival_01.wav',
    'public/sfx/stinger/stinger_jubilant-swell-restart_01.wav',
    'public/sfx/stinger/stinger_low-strings-creeping-minor_01.wav',
    'public/sfx/stinger/stinger_music-box-detune-sag_01.wav',
    'public/sfx/stinger/stinger_music-box-three-notes_01.wav',
    'public/sfx/stinger/stinger_pizz-pluck-deflate_01.wav',
    'public/sfx/stinger/stinger_pizz-run-up-six_01.wav',
    'public/sfx/stinger/stinger_pizz-tiptoe-down-three_01.wav',
    'public/sfx/stinger/stinger_waltz-two-note-quote_01.wav',
    'public/sfx/stinger/stinger_warm-tada-brass-bells_01.wav',
    'public/sfx/stinger/stinger_wooden-closing-plunk_01.wav',
    'public/sfx/tension/tension_collage-tails-fade-out_01.wav',
    'public/sfx/tension/tension_deep-water-hum-swell_01.wav',
    'public/sfx/tension/tension_heartbeat-slow_01.wav',
    'public/sfx/tension/tension_lonely-hollow-drone-musicbox_01.wav',
    'public/sfx/tension/tension_open-empty-sub-drone_01.wav',
    'public/sfx/tension/tension_slow-low-strings-pressure-build_01.wav',
    'public/sfx/tension/tension_soft-airy-riser_01.wav',
    'public/sfx/tension/tension_soft-falling-release-pad_01.wav',
    'public/sfx/tension/tension_sub-drone-dip-darkness_01.wav',
    'public/sfx/tension/tension_thick-glass-pressure-creak_01.wav',
    'public/sfx/ui/ui_day-night-ticks-eight_01.wav',
    'public/sfx/ui/ui_day-to-night-chime-tick_01.wav',
    'public/sfx/ui/ui_game-show-two-note-blip_01.wav',
    'public/sfx/ui/ui_glass-key-ticks-three_01.wav',
    'public/sfx/ui/ui_glow-blink-tink_01.wav',
    'public/sfx/ui/ui_muted-dim-tick-step-1_01.wav',
    'public/sfx/ui/ui_muted-dim-tick-step-2_01.wav',
    'public/sfx/ui/ui_muted-dim-tick-step-3_01.wav',
    'public/sfx/ui/ui_phone-error-two-note-flat_01.wav',
    'public/sfx/ui/ui_posting-tick-progress-rise_01.wav',
    'public/sfx/ui/ui_soft-closing-tick_01.wav',
    'public/sfx/ui/ui_sonar-chapter-ping-cold_01.wav',
    'public/sfx/ui/ui_sonar-chapter-ping-dark_01.wav',
    'public/sfx/ui/ui_sonar-chapter-ping-deeper_01.wav',
    'public/sfx/ui/ui_sonar-chapter-ping-trench_01.wav',
    'public/sfx/ui/ui_sonar-chapter-ping_01.wav',
    'public/sfx/ui/ui_sonar-ping-no-echo_01.wav',
    'public/sfx/ui/ui_warm-tick-tock_01.wav',
    'public/sfx/vehicle/vehicle_ship-engine-through-water_01.wav',
    'public/sfx/water/water_bubbles-sinking-away_01.wav',
    'public/sfx/water/water_colossal-body-pass-overhead_01.wav',
    'public/sfx/water/water_cup-drop-plink_01.wav',
    'public/sfx/water/water_endless-silk-pass_01.wav',
    'public/sfx/water/water_fish-school-flick_01.wav',
    'public/sfx/water/water_hull-splash-big-bubbles_01.wav',
    'public/sfx/water/water_mountain-sink-descent_01.wav',
    'public/sfx/water/water_phone-through-glass-plop_01.wav',
    'public/sfx/water/water_phone-whip-pass-underwater_01.wav',
    'public/sfx/water/water_round-gloop-swallow_01.wav',
    'public/sfx/water/water_sea-spray-on-glass_01.wav',
    'public/sfx/water/water_small-fish-tail-swish_01.wav',
    'public/sfx/water/water_soft-sucking-pops-three_01.wav',
    'public/sfx/water/water_splash-heard-from-below_01.wav',
    'public/sfx/water/water_surface-wash-fading-above_01.wav',
    'public/sfx/water/water_tiny-effervescent-fizz_01.wav',
    'public/sfx/water/water_tiny-quick-swish_01.wav',
    'public/sfx/water/water_tiny-splash-far_01.wav',
    'public/sfx/water/water_tiny-swish-leaving-right_01.wav',
    'public/sfx/water/water_underwater-bellows-three-beats_01.wav',
    'public/sfx/water/water_wake-swash-over-sphere_01.wav',
    'public/sfx/water/water_wobble-descending-water-tone_01.wav',
    'public/sfx/weather/weather_storm-above-through-water_01.wav',
    'public/sfx/whoosh/whoosh_airy-flute-delight-rise_01.wav',
    'public/sfx/whoosh/whoosh_comic-light-spin_01.wav',
    'public/sfx/whoosh/whoosh_deep-air-opening_01.wav',
    'public/sfx/whoosh/whoosh_paper-falling-dot_01.wav',
]
SEG_FADE = 6
# ---- gain tuning (dB on top of Ton's gainDb), by measurement ----
LAYER_DB = {'bed': 1.5, 'sfx': 0.0, 'accent': 0.0}
ADJ = {}                       # cue -> dB
# cue notes: extra envelope spans (from, to, dB, fade frames) added on top of the cue's own gate and ramps
DUCKS = {
    'MUS-3': [(9330, 9761, OFF, 15)],                       # the waltz cue C04-S04-SH02-a takes over
    'MUS-6': [(12594, 13091, -12, 15)],                     # under the market rhythm
    # MUS-7: duck under the swells, brass and twinkles; dead from the tape-stop (16550) to the end of C06-S04-SH04 (16859); off in
    # C06-S05-SH03 (drone alone)
    'MUS-7': [(16236, 16368, -10, 8), (16497, 16550, -10, 4), (16550, 16859, OFF, 1), (17007, 17059, -8, 8), (17093, 17373, OFF, 12),
              (17649, 17674, -8, 8), (17842, 17977, -8, 8), (18345, 18364, -8, 4)],
}


def at(keys, f):
    v = keys[0][1]
    for (fa, da), (fb, db) in zip(keys, keys[1:]):
        if f >= fb: v = db
        elif f >= fa: return da + (db - da) * (f - fa) / (fb - fa) if fb > fa else db
    return v


def gate(segments, fade):
    keys = [(0, 0.0 if segments[0][0] == 0 else OFF)]
    for a, b in segments:
        fin = 0 if a == 0 else fade
        fout = 0 if b >= TOTAL else fade
        keys += [(a, OFF if fin else 0), (a + fin, 0), (b - fout, 0), (b, OFF if fout else 0)]
    return keys


def span(a, b, db, fade):
    return [(a - fade, 0.0), (a, db), (b, db), (b + fade, 0.0)]


def combine(parts):
    parts = [p for p in parts if p]
    if not parts: return None
    marks = sorted({max(0, min(TOTAL, f)) for p in parts for f, _ in p})
    return [(f, max(OFF, sum(at(p, f) for p in parts))) for f in marks]


def probe(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True, check=True).stdout)


layers = {'bed': [], 'sfx': [], 'accent': []}
log = []


def piece(cue, layer, src, start, dur, gain_db, env=None, loop=False, fin=0, fout=0, extra=()):
    """Render one cue to a float stereo array of its own length and keep (start sample, samples)."""
    dur = min(dur, TOTAL - start)
    secs = dur / FPS
    chain = ['aformat=channel_layouts=stereo', 'aresample=48000']
    if loop: chain += ['aloop=loop=-1:size=2147483647']
    chain += list(extra) + [f'atrim=end={secs:.5f}', 'asetpts=PTS-STARTPTS']
    expr = f'{gain_db}'
    if env:
        # piecewise linear in composition time, as nested sums of ramps
        expr += f'+({env[0][1]})'
        for (fa, da), (fb, db) in zip(env, env[1:]):
            if db == da: continue
            if fb == fa: expr += f'+({db - da})*gte(t+{start / FPS:.5f},{fb / FPS:.5f})'
            else: expr += f'+({db - da})*clip((t+{(start - fa) / FPS:.5f})/{(fb - fa) / FPS:.5f},0,1)'
    chain += [f"volume='pow(10,({expr})/20)':eval=frame"]
    if fin: chain += [f'afade=t=in:d={fin / FPS:.4f}']
    if fout: chain += [f'afade=t=out:st={max(0, secs - fout / FPS):.4f}:d={fout / FPS:.4f}']
    flt = f'{WORK}/f.txt'
    open(flt, 'w').write('[0:a]' + ','.join(chain) + '[a]')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-/filter_complex', flt, '-map', '[a]', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    x = array.array('f', raw[:round(dur * SR / FPS) * 8])
    layers[layer].append((round(start * SR / FPS), x))
    log.append(f'{cue:18s} f{start:5d}-{start + dur:<5} {layer:6s} {gain_db:+.1f} dB{" loop" if loop else ""}')


os.makedirs(WORK, exist_ok=True); os.makedirs(STEMS, exist_ok=True); os.makedirs('public/audio/edu', exist_ok=True)
cues = SHEET['cues']
assert len(cues) == 186 and SHEET['durationFrames'] == TOTAL
assert {'public/' + c['src'] for c in cues} == set(PLACED) and all(os.path.exists(p) for p in PLACED)
for c in cues:
    cue, layer, src = c['cue'], c['layer'], 'public/' + c['src']
    if 'placedFrames' in c:
        for p in c['placedFrames']:
            piece(f"{cue} {p['card']}", layer, src, p['frame'], c['durationFrames'], float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0))
        continue
    start = c['frame']
    gain = float(c['gainDb']) + LAYER_DB[layer] + ADJ.get(cue, 0)
    segs = c.get('segments')
    ramps = c.get('gainRamps')
    extra = [span(a, b, db, fade) for a, b, db, fade in DUCKS.get(cue, [])]
    extra += [span(a - 12, b, OFF, SEG_FADE) for a, b in c.get('dropWindows', [])]   # 12 f early: the 400 ms meter and the tail
    env = combine([gate(segs, SEG_FADE) if segs else None, [tuple(p) for p in ramps] if ramps else None] + extra)
    if segs:
        assert segs[0][0] == start, cue
        dur = segs[-1][1] - start
        loop = bool(c.get('loop'))
        short = probe(src) * FPS < dur - 1
        assert loop or not short or cue.startswith('MUS'), f'{cue}: file shorter than its segments'
        if short and not loop: log.append(f'NOTE {cue}: file {probe(src):.2f} s, segments {dur / FPS:.2f} s')
        if cue == 'DRONE':   # under L133 thin to one note: dry to 18463, then the same stream low-passed near 200 Hz and 6 dB down
            dry = combine([env, [(18456, 0.0), (18491, OFF)]])
            thin = combine([env, [(18456, OFF), (18491, -6.0)]])
            piece(cue, layer, src, start, dur, gain, env=dry, loop=True)
            piece(cue + '-thin', layer, src, start, dur, gain, env=thin, loop=True, extra=['lowpass=f=200', 'lowpass=f=200'])
            continue
        piece(cue, layer, src, start, dur, gain, env=env, loop=loop)
        continue
    dur = min(c['durationFrames'], TOTAL - start)
    fout = 2 if dur / FPS < probe(src) - 0.03 else 0
    piece(cue, layer, src, start, dur, gain, env=env, fout=fout)

RNG = random.Random(56)


def write16(path, x):
    r = RNG.random   # TPDF dither (mix-levels.py rejects all-zero windows)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        for i in range(0, len(x), 960000):
            w.writeframes(array.array('h', [max(-32768, min(32767, round(s * 32767 + r() - r()))) for s in x[i:i + 960000]]).tobytes())


def zeros():
    return array.array('f', bytes(N * 8))   # interleaved stereo


total = zeros()
for name, parts in layers.items():
    buf = zeros()
    for s, x in parts:
        o = s * 2
        n = min(len(x), N * 2 - o)
        buf[o:o + n] = array.array('f', map(add, buf[o:o + n], x[:n]))
    total = array.array('f', map(add, total, buf))
    write16(f'{STEMS}/{name}{EXT}', buf)
    print(name, 'cues', len(parts), 'peak', round(20 * math.log10(max(max(buf), -min(buf)) + 1e-9), 1), 'dBFS')
# Remotion's render upmixes the mono narration to stereo at -3.01 dB per channel (measured on EDU-EP55 W5.3), while stereo files play at
# unity; the sheet's gains are set against the voice as dual mono, so the played stem is scaled by the same -3.01 dB.
PLAY = 10 ** (-3.0103 / 20)
write16(STEM_OUT, array.array('f', (s * PLAY for s in total)))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VOICE, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
mono = array.array('f', raw[:N * 4])
mono.extend([0.0] * (N - len(mono)))
voice = zeros()
voice[0::2] = mono
voice[1::2] = mono
write16(f'{STEMS}/voice{EXT}', voice)
write16(f'{WORK}/mix-as-rendered{EXT}', array.array('f', ((a + b) * PLAY for a, b in zip(voice, total))))
open('out/logs/ep56-sound-placements.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(l for l in log if l.startswith('NOTE')))
tp = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'{WORK}/mix-as-rendered{EXT}', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
summ = tp[tp.rfind('Summary:'):]
print('mix as the render plays it:', ' '.join(l.strip() for l in summ.splitlines() if l.strip().startswith(('I:', 'Peak:'))))
