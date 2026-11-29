"""EDU-EP51-SHORT: write scripts/edu-series/ep51/sound-cues.json (W5.2s) and short/lock-sounds.sh.

Usage: python3 -I scripts/edu-series/ep51/short/cue-sheet-build.py
Cue briefs follow the Sound lines of short/storyboard.md (EDU-EP51-BOARD-R3). `frame` is the composition frame,
`shotFrame` the shot-local frame. `row` is the row of the storyboard's "Sound cue list (Ton)" the entry answers.
"""
import json, math, os, wave

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.dirname(HERE)
LIB = os.path.join(os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore'), 'library', 'sound')
FPS = 30
SHOTS = 'B01-SH01 B01-SH02 B02-SH01 B02-SH02 B02-SH03 B02-SH04 B03-SH01 B03-SH02 B03-SH03 B03-SH04 B04-SH01 B04-SH02 B04-SH03 B04-SH04 B04-SH05 B05-SH01 B05-SH02'.split()
STARTS = [0, 55, 112, 185, 313, 440, 642, 769, 835, 946, 1017, 1132, 1211, 1294, 1393, 1507, 1592]
PATHS = {os.path.splitext(f)[0]: os.path.relpath(os.path.join(d, f), LIB) for d, _, fs in os.walk(LIB)
         if '_raw' not in d for f in fs if f.endswith('.wav')}
cues = []


def cue(row, name, frame, sid, layer, gain, brief, frames=None, origin='generated', **extra):
    shot, start = next((s, a) for s, a in reversed(list(zip(SHOTS, STARTS))) if a <= frame)
    rel = PATHS[sid]
    kind, cat, fname = rel.split('/')
    if frames is None:
        with wave_open(os.path.join(LIB, rel)) as seconds:
            frames = math.ceil(seconds * FPS - 0.05)
    cues.append(dict(cue=name, row=row, shot=shot, frame=frame, shotFrame=frame - start, brief=brief, id=sid, origin=origin,
                     src=f'sfx/{cat}/{fname}', store=f'library/sound/{rel}', gainDb=gain, layer=layer,
                     durationFrames=int(frames), listened='no', **extra))


class wave_open:
    """Length in seconds of a 24-bit (WAVE_FORMAT_EXTENSIBLE or PCM) WAV."""

    def __init__(self, path):
        self.path = path

    def __enter__(self):
        with open(self.path, 'rb') as f:
            data = f.read()
        i, rate = 12, None
        while i + 8 <= len(data):
            tag, size = data[i:i + 4], int.from_bytes(data[i + 4:i + 8], 'little')
            if tag == b'fmt ':
                rate = int.from_bytes(data[i + 16:i + 20], 'little')
            if tag == b'data':
                return size / rate
            i += 8 + size + size % 2

    def __exit__(self, *exc):
        return False


# beds and music
room = 'small dry carpeted room, far evening street, one far motorbike, faint lamp hum'
cue('BED-room', 'BED-room-a', 55, 'room_living-evening-quiet_01', 'ambience', -28, room, 258, note='Fade in 20 f (55-75), full (-24) from 112. B02-SH01 local 12 asks full from 124.')
cue('BED-room', 'BED-room-b', 313, 'room_living-evening-quiet_01', 'ambience', -28, room + '; low for the near silence and the spill', 341, note='Low through B02-SH04; back to -24 from 440 + 5 is allowed. Starts at the file head.')
cue('BED-room', 'BED-room-insert-brain', 654, 'room_living-evening-quiet_01', 'ambience', -40, room + '; ducked to near silence under the brain insert', 181, note='Out at 835 (none under B03-SH03/SH04).')
cue('BED-room', 'BED-room-c', 1017, 'room_living-evening-quiet_01', 'ambience', -24, room, 277)
cue('BED-room', 'BED-room-insert-torso', 1294, 'room_living-evening-quiet_01', 'ambience', -40, room + '; ducked to near silence under the torso insert', 213)
cue('BED-room', 'BED-room-muffled', 1507, 'room_living-evening-muffled_01', 'ambience', -24, 'BED-room muffled (low-passed)', 85, note='4 f crossfade at both ends.')
cue('BED-room', 'BED-room-d', 1592, 'room_living-evening-quiet_01', 'ambience', -24, 'room tone only through the hold', 173, note='To the new end 1765 (R3 ending tail, +30 f).')
cue('BED-room', 'BED-room-motorbike', 520, 'city_motorbike-far-pass_01', 'ambience', -30, 'the one far motorbike of BED-room', note='Plays once; kept apart from the room file so no restart of the bed repeats it.')
band = 'lazy lo-fi home band (clean guitar with chorus, brushes, round bass), about 82 bpm, small'
cue('MUS-band', 'MUS-band-a', 142, 'bed_lofi-home-band-82_01', 'bed', -18, band + '; cut dead on the ball hit', 153, note='HARD STOP at 295, no fade, no tail.')
cue('MUS-band', 'MUS-band-b', 1022, 'bed_lofi-home-band-82-fadeout_01', 'bed', -20, band + '; fades out under the ukulele', 65)
cue('MUS-band', 'MUS-band-c', 1598, 'bed_lofi-home-band-82-tail_01', 'bed', -21, band + ' under L16, out at B05-SH02 local 60', 54)
cue('MUS-pad', 'MUS-pad', 654, 'bed_synth-pad-warm-still_01', 'bed', -20, 'soft synth pad, warm, low, still; nothing falls in pitch', 181)
cue('MUS-marimba', 'MUS-marimba', 860, 'bed_marimba-figure-roll-chord_01', 'bed', -19, 'light marimba figure, soft, then one held soft chord under the kazoo and L09', 157, note='Figure 860-946, chord from 946. One bar of figure fits the window, not two.')
cue('MUS-glasspad', 'MUS-glasspad', 1294, 'bed_glass-pad-airy-short_01', 'bed', -20, 'soft glassy pad under the torso insert', 213, note='Dissolve B04-SH03 to B04-SH04 [1294,1304): the file fades in over 15 f.')
cue('B04-SH01-uke', 'B04-SH01-uke', 1067, 'bed_ukulele-sweet-phone_01', 'bed', -19, "the cat clip's own sweet ukulele, tinny phone speaker, happy; cuts dead at B04-SH02 local 63", 128, note='HARD STOP at 1195. Diegetic, pan is baked.')

# shot cues
cue('B01-SH01-crowd', 'B01-SH01-crowd', 0, 'crowd_stadium-murmur-rewind-phone_01', 'ambience', -20, 'tinny stadium crowd through a phone, held murmur; 6 dB lower from B01-SH02; runs backward 112-124 under the rewind and stops', 124, note='The -6 dB, the backward stretch, the phone band and the left pan are baked.')
cue('B01-SH01-crowd', 'B02-SH02-crowd-return', 249, 'crowd_stadium-swell-oooh-phone_01', 'ambience', -12, 'the crowd returns at local 64, swells 64-110, OOOH through the phone 111-128', 64, note='Swell, dip under the hit and the OOOH (from file frame 47 = 296) are baked. Prominent (hit).')
cue('B01-SH01-crowd', 'B02-SH04-crowd-ooh', 445, 'crowd_stadium-ooh-small-phone_01', 'ambience', -22, 'a small tinny "ooh" through the phone, faint', note='Over L05: keep faint.')
cue('B01-SH01-boing', 'B01-SH01-boing', 0, 'comedy_spring-boing-bright_01', 'accent', -14, 'small bright cartoon spring boing as the freeze locks, 0.4 s', note='Prominent (hook): candidates comedy_spring-boing raw v1, v2 (picked), v4.')
cue('B01-SH01-whistle', 'B01-SH01-whistle', 9, 'comedy_tin-whistle-climb_01', 'accent', -19, 'thin rising tin whistle, cartoon suspense, held and climbing, 1.2 s, stops dry', 36, note='Prominent (hook). Frames 9-45 as the cue list; the shot cut is 55.')
cue('B01-SH02-squeak', 'B01-SH02-squeak', 67, 'comedy_squeak-rubber-tiny_01', 'texture', -14, 'tiny dry rubber squeak, squeezed bath toy, 0.15 s')
cue('B02-SH01-rewind', 'B02-SH01-rewind', 112, 'comedy_tape-rewind-chirp-phone_01', 'accent', -14, 'fast chirpy tape-rewind warble through the phone, 0.4 s', 12)
swipe_fit = 'two soft thumb swipes on phone glass; {}'
cue('B02-SH02-tick', 'B02-SH02-tick-1', 225, 'electric_scroll-swipe-glass_01', 'texture', -22, 'glassy scroll flick, tiny', 5, 'library', fit=swipe_fit.format('cut to the first swipe (0.17 s) it is one tiny glassy flick, as the block asks ("cut short")'), note='First 5 f only, 2 f fade.')
cue('B02-SH02-tick', 'B02-SH02-tick-2', 249, 'electric_scroll-swipe-glass_01', 'texture', -22, 'glassy scroll flick, tiny', 5, 'library', fit=swipe_fit.format('same cut as tick-1'), note='First 5 f only, 2 f fade.')
cue('B02-SH02-kick', 'B02-SH02-kick', 281, 'impact_ball-kick-phone_01', 'texture', -12, 'tinny leather "pok" of the kick through the phone, 0.15 s', note='L02A ends at 293, so this is under speech.')
cue('B02-SH02-thwump', 'B02-SH02-thwump', 295, 'impact_soft-thwump-cushion_01', 'accent', -2.5, 'soft round cartoon thwump, beach ball into a cushion, 0.3 s, comic, not painful; the band cuts dead here', note='KEY CUE. Attack on 295 in the L02A-L04 gap (293-313). Candidates: raw ep51_thwump v4 (used), v2, v1.')
cue('B02-SH02-ding', 'B02-SH02-ding', 295, 'comedy_starburst-ding-tiny_01', 'accent', -10, 'tiny bright starburst ding, 0.3 s')
cue('B02-SH03-zip', 'B02-SH03-zip', 313, 'comedy_string-zip-up_01', 'texture', -16, 'quick string zip up, the flinch, 0.2 s')
cue('B02-SH03-clatter', 'B02-SH03-clatter', 315, 'foley_ceramic-bowl-rattle-light_01', 'texture', -15, 'light ceramic rattle as the bowl leaves the hand, 0.3 s')
cue('B02-SH03-splosh', 'B02-SH03-splosh', 326, 'foley_noodle-splosh-fabric_01', 'texture', -10, 'wet cartoon noodle splosh on fabric, juicy but short, 0.4 s, close and dry')
cue('B02-SH03-knock', 'B02-SH03-knock', 329, 'foley_bowl-tap-padded-knee_01', 'texture', -14, 'dull bowl tap on a padded knee, 0.1 s')
cue('B02-SH03-chop', 'B02-SH03-chop', 333, 'foley_wood-tick-tiny_01', 'texture', -18, 'tiny wooden tick as the chopstick lands in his hair, 0.08 s')
cue('B02-SH03-bowl', 'B02-SH03-bowl', 339, 'foley_bowl-drop-rug-settle_01', 'texture', -13, 'dull ceramic knock on carpet, then a small spin-settle, 0.6 s')
cue('B02-SH04-drip', 'B02-SH04-drip', 482, 'foley_drip-on-knit_01', 'texture', -17, 'one drip onto knit fabric, tiny and soft, 0.2 s')
cue('B02-SH04-flop', 'B02-SH04-flop', 520, 'foley_noodle-flop-wet_01', 'texture', -17, 'noodle flopping into the wet lap, tiny soft wet flop, 0.15 s')
cue('B02-SH04-whoosh', 'B02-SH04-whoosh', 544, 'whoosh_cloth-air-short_01', 'texture', -14, 'short soft air push for the snap, 0.25 s, cloth-like, not a riser')
cue('B02-SH04-squelch', 'B02-SH04-squelch', 568, 'foley_noodle-peel-squelch_01', 'texture', -16, 'small wet squelch as the noodle peels off the trousers, 0.2 s')
cue('B03-SH01-glow', 'B03-SH01-glow1', 666, 'reveal_glass-glow-swell-warm_01', 'accent', -18, 'warm soft glass-bell swell, 0.8 s, like a lamp warming', 24)
cue('B03-SH01-glow', 'B03-SH01-glow2', 693, 'reveal_glass-glow-swell-fifth_01', 'accent', -18, 'the second swell, a fifth higher, 0.8 s', 24)
cue('B03-SH02-tap', 'B03-SH02-tap', 779, 'foley_knuckle-tok-tiny_01', 'texture', -16, 'soft knuckle-on-skull tok, tiny, 0.08 s')
cue('B03-SH02-pop', 'B03-SH02-pop', 799, 'ui_pop-soft-tail_01', 'texture', -14, 'soft UI pop as the toast appears, 0.1 s', origin='library', fit='soft round bubble pop, dry and close, 0.12 s audible, 0.4-1.1 kHz: the described UI pop')
cue('B03-SH02-chime', 'B03-SH02-chime', 813, 'ui_chime-pair-two-note_01', 'accent', -17, 'generic two-note "paired" chime, glassy, cheerful, no brand, not a ring, 0.5 s')
cue('B03-SH03-thwump4', 'B03-SH03-thwump4', 860, 'comedy_thwump-quad-phone_01', 'texture', -12, 'four tiny tinny thwumps from four phone speakers, staggered (860, 862, 864, 866)', note='All four are in the file.')
cue('B03-SH03-ting', 'B03-SH03-ting', 860, 'reveal_crystal-ting-high_01', 'accent', -15, 'small crystal ting, the wow stinger, 0.6 s', note='Prominent (wow 1). Over L08: keep under the voice.')
cue('B03-SH03-spot', 'B03-SH03-spot', 920, 'foley_stage-lamp-clunk_01', 'texture', -14, 'soft theatre-light clunk, warm and small, 0.3 s')
cue('B03-SH04-kazoo', 'B03-SH04-kazoo', 946, 'comedy_kazoo-sheepish-fall_01', 'accent', -17, 'one sheepish falling kazoo note, 0.5 s', note='L09 starts at 951.')
cue('B04-SH01-swipe', 'B04-SH01-swipe', 1020, 'electric_scroll-swipe-glass_01', 'texture', -18, 'quick glassy swipe-down', 7, 'library', fit=swipe_fit.format('the first swipe (0.23 s) is a quick glassy swipe; direction is carried by the picture'), note='First 7 f only, 2 f fade.')
cue('B04-SH01-blip', 'B04-SH01-blip', 1038, 'ui_blip-off-falling_01', 'texture', -18, 'falling click-off blip, small, 0.2 s')
cue('B04-SH02-wiggle', 'B04-SH02-wiggle-1', 1146, 'comedy_squeak-wiggle-phone_01', 'texture', -16, 'tiny tinny butt-wiggle squeak, 0.15 s')
cue('B04-SH02-wiggle', 'B04-SH02-wiggle-2', 1160, 'comedy_squeak-wiggle-phone_01', 'texture', -16, 'second tiny tinny wiggle squeak, 0.15 s')
cue('B04-SH02-slide', 'B04-SH02-slide', 1176, 'comedy_slide-whistle-rise-long_01', 'accent', -17, 'rising slide whistle, 0.63 s, to the landing', 19, note='Hard stop at 1195.')
cue('B04-SH02-meowthud', 'B04-SH02-meowthud', 1195, 'comedy_meow-squash-thud-phone_01', 'accent', -9, 'cartoon meow squashed into a soft thud, tinny, short, 0.4 s', note='Prominent. L11 ends at 1206.')
cue('B02-SH02-ding', 'B04-SH02-ding', 1195, 'comedy_starburst-ding-tiny_01', 'accent', -13, 'the starburst ding of B02-SH02, reused')
cue('B04-SH03-chop', 'B04-SH03-chop', 1231, 'foley_wood-clack-cushion_01', 'texture', -17, 'tiny wooden clack on the cushion, 0.08 s')
cue('B04-SH03-flump', 'B04-SH03-flump', 1235, 'foley_sofa-flump-creak_01', 'texture', -14, 'soft close cushion flump with a little spring creak, 0.4 s')
cue('B04-SH03-clack', 'B04-SH03-clack', 1237, 'foley_phone-facedown-seat_01', 'texture', -17, 'phone dropping face-down onto the seat, tiny muffled tap, 0.15 s')
cue('B04-SH04-pop', 'B04-SH04-pop', 1342, 'comedy_pluck-pop-round_01', 'texture', -18, 'tiny soft round pop, friendly', 11, 'library', fit='one soft round bright plucked pop (G4), 0.34 s audible, the described tiny friendly pop', note='Cut at 11 f with a 3 f fade.')
cue('B04-SH04-pulse', 'B04-SH04-pulse', 1369, 'reveal_glass-pulse-low_01', 'accent', -18, 'low soft glass tone, one pulse, 0.5 s')
cue('B04-SH05-pluck', 'B04-SH05-pluck', 1407, 'comedy_pluck-descend-four_01', 'accent', -17, 'descending plucked figure, four soft notes, 1.0 s, following the slide', note='Notes at 0, 7, 14, 21 f.')
cue('B04-SH05-twang', 'B04-SH05-twang', 1456, 'comedy_twang-rubber-cable_01', 'accent', -16, 'stretchy rubber-cable twang, springy, comic, 0.4 s')
cue('B05-SH01-creak', 'B05-SH01-creak', 1552, 'foley_sofa-spring-creak-soft_01', 'texture', -15, 'small sofa-spring creak, 0.3 s, soft')
cue('B05-SH02-pluck', 'B05-SH02-pluck', 1652, 'comedy_guitar-pluck-flat-deadpan_01', 'accent', -14, 'one dry, slightly flat clean-guitar pluck, the punchline, 0.6 s', note='Prominent (ending). Over the end of L16 (ends 1674). Separate generated guitar take, not cut from the band stem.')
cue('B05-SH02-plip', 'B05-SH02-plip', 1688, 'foley_noodle-plip-rim_01', 'texture', -10, 'tiny wet plip of the noodle on the rim, 0.1 s')
cue('B05-SH02-rock', 'B05-SH02-rock', 1688, 'foley_ceramic-bowl-rock-rug_01', 'accent', -6, 'ceramic bowl rocking on a rug, damped, each knock softer, 1.4 s', 40)
cue('B05-SH02-tink', 'B05-SH02-tink', 1726, 'foley_ceramic-tink-small_01', 'accent', -7.2, 'last small ceramic tink as it stops, the closing sound (UT15)', 9, note='9 f with a 3 f fade (placement unchanged from the 1735 f cut). Prominent (ending).')
cue('B05-SH02-button', 'B05-SH02-button', 1714, 'stinger_lofi-guitar-home-button_01', 'accent', -4.5, 'short comic-warm ending button after the last line: lo-fi clean guitar of the home band, a soft pickup chord and a warm resolving F major chord on the settled bowl, rings out, tells the viewer the clip is over (user note R3, UT15)', 51,
    note='Pickup 1714 (bowl still rocking), landing chord 1728 (bowl at rest, 2 f after the tink); the file fades out by 1765. 40 f after the last word (1674). Needs B05-SH02 held 30 f more. Prominent (ending).')

checks = []
BEATS = (('B01', 0, 3.73), ('B02', 3.73, 21.4), ('B03', 21.4, 33.9), ('B04', 33.9, 50.23), ('B05', 50.23, 58.83))
for beat, a, b in BEATS:
    w = dict(beat=beat, fromSec=a, toSec=b)
    checks += [dict(w, layer='background', when='speech', min=15), dict(w, layer='texture', when='speech', min=18)]
    if beat != 'B01':
        # B02 and B05 are mostly authored silence: judge the bed only where a cue plays, or the silence dilutes dV
        span = {'B02': {'fromSec': 4.73, 'toSec': 9.8}, 'B05': {'fromSec': 53.27, 'toSec': 55.07}}.get(beat, {})
        checks.append({**w, **span, 'layer': 'bed', 'when': 'speech', 'warnAbove': 20})
    if beat != 'B04':
        checks.append(dict(w, layer='accent', when='speech', min=12))
checks += [
    dict(beat='B04', layer='accent', when='speech', min=12, fromSec=33.9, toSec=39.8),
    dict(beat='B04', layer='accent', when='speech', min=12, fromSec=40.3, toSec=50.23),
    dict(beat='B04', layer='accent', when='peak', min=-3, max=6, fromSec=39.8, toSec=40.3, line='landing hit over the end of L11',
         exception='brief B04-SH02-meowthud + ding: the landing falls on the last words of L11'),
    dict(beat='B02', layer='accent', when='peak', min=-6, max=3, fromSec=9.8, toSec=10.4, line='hit: thwump + ding in the L02A-L04 gap'),
    dict(beat='B02', layer='bed', when='peak', min=30, fromSec=10.2, toSec=14.8, line='drop: band cut dead on the hit (from 10.2: before that the 400 ms meter still holds the band)'),
    dict(beat='B04', layer='bed', when='peak', min=30, fromSec=40.2, toSec=43.1, line='drop: no music from the landing through L12 (from 40.2: before that the 400 ms meter still holds the uke)'),
    dict(beat='B05', layer='accent', when='peak', min=-6, max=3, fromSec=55.9, toSec=58.83, line='release: bowl rock, last tink and ending button in the hold'),
    dict(beat='B05', layer='accent', when='peak', min=-3, max=3, fromSec=57.13, toSec=58.83, line='ending button: guitar pickup and F chord (user note R3: audible ending)'),
    dict(beat='B03', layer='background', when='speech', min=20, fromSec=28.01, toSec=31.35, line='L08 หนึ่งในสี่'),
]

sheet = dict(deliverable='EDU-EP51-SHORT', sceneSheets='EDU-EP51-BOARD-R3', voiceLock='EDU-EP51-VOICE-R2',
             video='src/videos/edu-ep51', sources=['src/videos/edu-ep51', 'scripts/edu-series/ep51/short/sound-mix.py'], fps=FPS, durationFrames=1765,
             frameClock='frame = composition frame, shotFrame = shot-local frame. src is relative to public/. Cut each cue at frame+durationFrames with a 2-4 f fade unless the note says HARD STOP or stops dry. gainDb are unmeasured starting values against the filed masters (sfx peak -1 dBFS, music/ambience -14 LUFS, voice track -16.2 LUFS); Editor mixes to levels.checks. Stems: bed = music, ambience = room and crowd, texture = foley and UI, accent = hits and stingers.',
             listened='no (measured picks only)', cueCount=len(cues), cues=cues, swaps=[], exempt=[dict(src=f'audio/edu/EDU-EP51-SHORT-{n}.wav', reason=r) for n, r in (
                 ('voice-mix-v1', 'Editor mix output: the locked VOICE-R2 track (scripts/edu-series/ep51/short/sound-mix.py)'),
                 ('draft-stem-v2', "Editor mix output: the cue sheet's sounds baked to one stem (same script); 1735 f, replaced by v3"),
                 ('draft-stem-v3', "Mix output with the R3 ending button, 1765 f (same script)"))],
             levels=dict(stems={k: f'out/edu51/stems/{k}.wav' for k in ('voice', 'bed', 'ambience', 'texture', 'accent')}, checks=checks))
with open(os.path.join(EP, 'sound-cues.json'), 'w', encoding='utf-8') as f:
    json.dump(sheet, f, ensure_ascii=False, indent=1)
locks = dict.fromkeys((c['store'], 'public/' + c['src']) for c in cues)
with open(os.path.join(HERE, 'lock-sounds.sh'), 'w') as f:
    f.write('#!/bin/sh\n# EDU-EP51-SHORT: lock the cue sheet sounds into src/videos/edu-ep51/assets.lock.json. Run from the repo root.\nset -e\n')
    for store, public in locks:
        f.write(f'python3 -I scripts/store.py use {store} {public} --episode edu-ep51\n')
gen = {c['id'] for c in cues if c['origin'] == 'generated'}
lib = {c['id'] for c in cues if c['origin'] == 'library'}
rows = {}
for c in cues:
    rows.setdefault(c['row'], c['origin'])
print(len(cues), 'entries;', len(rows), 'rows;', sum(v == 'generated' for v in rows.values()), 'rows generated;',
      sum(v == 'library' for v in rows.values()), 'rows library;', len(gen), 'generated files;', len(lib), 'library files; checks', len(checks))
