"""EDU-EP50-SHORT: write scripts/edu-series/ep50/sound-cues.json (W5.2s) and lock-sounds.sh.

Usage: python3 -I scripts/edu-series/ep50/short/cue-sheet-build.py
Cue briefs are copied from the Sound lines of short/storyboard.md (EDU-EP50-BOARD-R2). Frames: `frame` is the composition
frame, `shotFrame` the shot-local frame of the Sound line.
"""
import json, os, wave

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.dirname(HERE)
LIB = os.path.join(os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore'), 'library', 'sound')
FPS = 30
START = dict(zip('B01-SH01 B01-SH02 B01-SH03 B02-SH01 B02-SH02 B02-SH03 B02-SH04 B02-SH05 B02-SH06 B03-SH01 B03-SH02 B03-SH03 B03-SH04 B03-SH05 B04-SH01 B04-SH02 B04-SH03 B04-SH04 B05-SH01 B05-SH02'.split(),
                 [0, 74, 140, 246, 375, 474, 554, 677, 742, 813, 875, 936, 1018, 1138, 1268, 1325, 1385, 1469, 1602, 1694]))
PATHS = {os.path.splitext(f)[0]: os.path.relpath(os.path.join(d, f), LIB) for d, _, fs in os.walk(LIB)
         if '_raw' not in d for f in fs if f.endswith('.wav')}
cues = []


def cue(name, local, sid, layer, gain, brief, frames=None, shot=None, origin='generated', **extra):
    shot = shot or name[:8]
    rel = PATHS[sid]
    kind, cat, fname = rel.split('/')
    side = json.load(open(os.path.join(LIB, rel[:-4] + '.json'), encoding='utf-8'))
    if frames is None:
        frames = -(-round(side.get('seconds', 0) * FPS * 100) // 100)
    cues.append(dict(cue=name, shot=shot, frame=START[shot] + local, shotFrame=local, brief=brief, id=sid, origin=origin,
                     src=f'sfx/{cat}/{fname}', store=f'library/sound/{rel}', gainDb=gain, layer=layer,
                     durationFrames=int(frames), listened='no', **extra))


cue('BED-forest', 0, 'nature_rainforest-morning-branch_01', 'ambience', -26, 'generic rainforest morning bed: mid-distance birds, insect chirr, soft leaf breeze, close and intimate', 1864, 'B01-SH01', loop=True,
    note='Mute 474-554 and 1602-1622 (BED-insects cues play instead). Duck to near silence (a further -20 dB) from 973, back up at 1268. Loop 29.5 s: listen for the seam and repeated bird phrases. Never present as a Madagascar recording.')
cue('BED-insects-B02', 0, 'nature_rainforest-insects-only_01', 'ambience', -28, 'near silence: insects only, the held breath', 80, 'B02-SH03', loop=True, note='4 f crossfade with BED-forest at both ends.')
cue('BED-insects-B05', 0, 'nature_rainforest-insects-only_01', 'ambience', -28, 'near silence 0->20 (insects only)', 20, 'B05-SH01', loop=True, note='4 f crossfade back to BED-forest at 1622.')
cue('B01-SH01-riser', 0, 'comedy_buzz-riser-nasal_01', 'accent', -16, 'comic rising synth buzz, thin and nasal, climbing with the wash front; cut dry at the end of แสบตา (2.4 s)', 71, note='Hard stop at 71. Prominent cue (opening hook).')
cue('B01-SH01-eye', 9, 'foley_eye-swivel-click-wet_01', 'texture', -16, 'tiny wet click, 0.1 s, the eye swivel')
cue('B01-SH02-plink', 26, 'comedy_droop-plink_01', 'texture', -14, 'tiny dry plink, wooden marimba bar tapped with a fingernail, 0.3 s, sly', origin='library',
    fit='0.32 s dry marimba-like plink, fundamental about 580 Hz, 0.26 s audible; the three new takes measured as 30-50 ms clicks, shorter than the brief')
cue('B01-SH03-band', 44, 'comedy_marimba-band-sneaky-bar_01', 'bed', -19, 'cheeky marimba band (about 104 bpm) enters on อวด with a two-bar figure, runs to the cut', 62, note='Window to the cut is 2.07 s (about one bar), not two bars.')
cue('B01-SH03-puff', 56, 'foley_balloon-puff-small_01', 'texture', -14, 'short soft air puff, a balloon pushed once, 0.2 s')
cue('B02-SH01-tiptoe', 0, 'comedy_marimba-tiptoe_01', 'bed', -20, 'marimba two-note tiptoe, sneaky, under the line', 129)
cue('B02-SH01-eye', 5, 'foley_eye-click-leaf-flex_01', 'texture', -16, 'wet click 0.1 s plus one glossy leaf flex, 0.4 s')
cue('B02-SH01-eye-back', 97, 'foley_eye-swivel-click-wet_01', 'texture', -21, 'the click again, softer')
cue('B02-SH02-grip', 12, 'impact_bass-pizz-bark-scrape_01', 'texture', -12, 'heavy double-bass pizzicato thud with a dry bark scrape, 0.5 s, a big hand slapping a rail', note='78 % of the energy is under 150 Hz: check on a phone speaker.')
cue('B02-SH02-creak', 14, 'foley_green-branch-creak-dip_01', 'texture', -16, 'soft green-branch creak with the dip, 0.6 s')
cue('B02-SH02-step-1', 52, 'impact_bass-pizz-step_01', 'texture', -15, 'the same thud, lighter')
cue('B02-SH02-step-2', 76, 'impact_bass-pizz-step_01', 'texture', -16, 'the same thud, lighter')
cue('B02-SH04-bassoon', 4, 'comedy_bassoon-low-smug_01', 'bed', -20, 'one low smug bassoon note under L06 (about 3.7 s)', 111)
cue('B02-SH04-throat', 28, 'creature_throat-swell-leather_01', 'texture', -16, 'low soft leathery throat swell, 0.4 s')
cue('B02-SH05-riser', 33, 'comedy_buzz-riser-nasal-low_01', 'accent', -20, 'the B01 synth buzz again, low; runs across the cut and peaks at B02-SH06 local 49', 81)
cue('B02-SH06-bwomp', 49, 'comedy_tuba-bwomp-bend_01', 'accent', -12, 'comic low bwomp, a muted tuba note bent down, 0.5 s, the reveal landing', note='Lands on ส้ม at the end of L08. Prominent cue (reveal).')
cue('B03-SH01-eye', 4, 'foley_eye-click-pair-heavy_01', 'texture', -15, "two wet clicks (4 and 10), one per eye, heavier than Khiao's", note='Both clicks are in the file (0 and 6 f).')
cue('B03-SH01-puff-1', 45, 'foley_balloon-puff-deep_01', 'texture', -12, 'deep air puff, a big soft balloon, 0.3 s')
cue('B03-SH02-sting', 6, 'stinger_standoff-brass-woodblock_01', 'accent', -16, 'brassy two-chord standoff sting (muted trumpets, woodblock knock), western-showdown parody, 1.2 s')
cue('B03-SH02-puffs', 31, 'foley_balloon-puff-pair-tiny_01', 'texture', -17, 'two small puffs on the head jerks, smaller than B03-SH01-puff-1', note='Both puffs are in the file (0 and 6 f).')
cue('B03-SH03-pad', 0, 'bed_glass-pad-sustain_01', 'bed', -20, 'soft glassy pad, same key as the band, to composition 1268', 332)
cue('B03-SH03-chime', 37, 'reveal_crystal-bell-ding_01', 'accent', -14, 'crystal-chime wow stinger, small clean glass bell, 1.0 s ring')
cue('B03-SH04-ray', 39, 'reveal_glass-shimmer-rise-short_01', 'accent', -17, 'soft rising glass shimmer, 0.6 s, not sci-fi', note='Audible attack is about 4 f after the file start.')
cue('B03-SH04-tick', 69, 'ui_glass-tick-soft_01', 'texture', -14, 'one light glass tick', origin='library',
    fit='one soft 0.06 s glass tick (centroid about 3.8 kHz), the same shape as the new takes (0.05-0.13 s)')
cue('B03-SH05-ticks', 39, 'ui_glass-tick-seven-step_01', 'texture', -14, 'seven quick light glass ticks, one per column stepping apart, 0.8 s', note='Ticks every 3.5 f.')
cue('B03-SH05-fall', 66, 'reveal_glass-shimmer-fall_01', 'accent', -19, 'falling blue shimmer, 0.8 s')
cue('B03-SH05-swell', 105, 'reveal_brass-swell-warm_01', 'accent', -16, 'warm brass swell, 1.2 s, released at the cut', 29, note='Only 25 f remain before the cut at 1268: let it run to 1268 and release over 4 f past the cut (1.2 s file).')
cue('B04-SH01-steps', 4, 'foley_bark-scratch-steps-four_01', 'texture', -16, 'tiny soft bark scratches under her walk (4, 16, 28, 40)', note='All four scratches are in the file.')
cue('B04-SH01-sax', 13, 'comedy_alto-sax-romance-lick_01', 'bed', -18, 'cheesy two-bar romantic alto-sax lick, breathy and slow, parody love theme', 46, note='One short phrase: only 1.5 s before the held note.')
cue('B04-SH01-eye', 40, 'foley_eye-swivel-click-wet_01', 'texture', -16, "wet click on Khiao's roll-back")
cue('B04-SH02-sax-note', 0, 'comedy_alto-sax-hold-note_01', 'bed', -20, 'the sax holds one hopeful note under the line, to B04-SH03 local 21, then cuts dead (no record stop)', 81, note='Hard stop at composition 1406.')
cue('B04-SH03-hiss', 34, 'creature_hiss-soft-breathy_01', 'texture', -15, 'short designed hiss, breathy, soft, dry, 0.4 s, no growl (synthetic)')
cue('B04-SH03-snort', 58, 'comedy_snort-nasal-snigger_01', 'texture', -16, "To's single nasal snort-laugh, low, off right, 0.3 s", pan=0.4)
cue('B04-SH04-wah', 23, 'comedy_trombone-wah-four-fall_01', 'bed', -18, 'slow descending trombone wah-wah, four falling plunger-muted notes, the last sagging; third on น้ำตาลเทา, fourth on ธงขาว', 104, note='Note onsets at local 23, 46, 69, 106.')
cue('B05-SH01-creak', 45, 'foley_bark-creak-small-press_01', 'texture', -15, 'one soft creak of dry bark under a small weight as he presses flat, 0.4 s')
cue('B05-SH02-marimba', 5, 'comedy_marimba-deadpan-phrase_01', 'bed', -20, 'the marimba returns, small and deadpan, under L18', 91)
cue('B05-SH02-pluck', 96, 'stinger_marimba-pluck-deadpan_01', 'accent', -8, 'one dry deadpan marimba pluck, 0.6 s ring (ending, UT15)', note='A separate single-note take, tuned to the phrase pitch (about F3), not cut from the phrase. Prominent cue (ending).')
cue('B05-SH02-eye', 121, 'foley_eye-swivel-click-wet_01', 'texture', -14, 'one tiny wet click')
cue('B05-SH02-leaf', 126, 'nature_leaf-settle-faint_01', 'texture', -20, 'faint leaf settle, 0.5 s')

checks = []
for beat, a, b in (('B01', 0, 8.2), ('B02', 8.2, 27.1), ('B03', 27.1, 42.27), ('B04', 42.27, 53.4), ('B05', 53.4, 62.13)):
    w = dict(beat=beat, fromSec=a, toSec=b)
    checks += [dict(w, layer='background', when='speech', min=15), dict(w, layer='bed', when='speech', warnAbove=20),
               dict(w, layer='texture', when='speech', min=18), dict(w, layer='accent', when='speech', min=12)]
checks[3]['exception'] = 'brief B01-SH01-riser: 2.4 s riser under the opening line (longer than 2 s)'
for beat, line, a, b in (('B02', 'L05 whisper', 15.93, 18.28), ('B02', 'L07 muttered', 22.74, 24.56), ('B05', 'L17 hushed', 54.07, 56.32)):
    checks.append(dict(beat=beat, layer='background', when='speech', min=15, fromSec=a, toSec=b, line=line))
checks += [
    dict(beat='B05', layer='background', when='speech', min=20, fromSec=56.64, toSec=59.6, line='L18 punchline'),
    dict(beat='B02', layer='bed', when='peak', min=30, fromSec=15.8, toSec=18.4, line='drop: held breath'),
    dict(beat='B05', layer='bed', when='peak', min=30, fromSec=53.4, toSec=54.07, line='drop: before L17'),
]
sheet = dict(deliverable='EDU-EP50-SHORT', sceneSheets='EDU-EP50-BOARD-R2', voiceLock='EDU-EP50-VOICE-R1', video='src/videos/edu-ep50',
             sources=['src/videos/edu-ep50', 'scripts/edu-series/ep50/short/sound-mix.py'], fps=FPS, durationFrames=1864,
             frameClock='frame = composition frame, shotFrame = shot-local frame. src is relative to public/. Cut each cue at frame+durationFrames with a 2-4 f fade unless the note says it stops hard. gainDb are unmeasured starting values against the filed masters (sfx peak -1 dBFS, music/ambience -14 LUFS, voice track -16.3 LUFS); Editor mixes to levels.checks. Stems: bed = music, ambience, texture = foley, accent.',
             listened='no (measured picks only)', cueCount=len(cues), cues=cues, swaps=[], exempt=[{"src": "audio/edu/EDU-EP50-SHORT-voice-mix-v1.wav", "reason": "Editor mix output: the locked VOICE-R1 track (scripts/edu-series/ep50/short/sound-mix.py)"}, {"src": "audio/edu/EDU-EP50-SHORT-draft-stem-v1.wav", "reason": "Editor mix output: the cue sheet's sounds baked to one stem (same script)"}],   # Editor's mix outputs
             
             levels=dict(stems={k: f'out/edu50/stems/{k}.wav' for k in ('voice', 'bed', 'ambience', 'texture', 'accent')}, checks=checks))
with open(os.path.join(EP, 'sound-cues.json'), 'w', encoding='utf-8') as f:
    json.dump(sheet, f, ensure_ascii=False, indent=1)
locks = dict.fromkeys((c['store'], 'public/' + c['src']) for c in cues)
with open(os.path.join(HERE, 'lock-sounds.sh'), 'w') as f:
    f.write('#!/bin/sh\n# EDU-EP50-SHORT: lock the cue sheet sounds into src/videos/edu-ep50/assets.lock.json. Run from the repo root.\nset -e\n')
    for store, public in locks:
        f.write(f'python3 -I scripts/store.py use {store} {public} --episode edu-ep50\n')
generated = sum(c['origin'] == 'generated' for c in cues)
print(len(cues), 'entries;', generated, 'generated;', len(cues) - generated, 'library;', len({c['id'] for c in cues}), 'unique files')
