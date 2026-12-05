"""EDU-EP63 sound cue sheet builder (Ton, W5.2s). Reads the cue-sheet table of short/storyboard.md (global frames) and the filed library masters,
measures each master (ffmpeg ebur128 via scripts/mix-levels.py) and writes scripts/edu-series/ep63/sound-cues.json. Re-run after a storyboard amendment.
Run: python3 -I scripts/edu-series/ep63/short/sound-cues-build.py"""
import importlib.util, json, os, re, subprocess, sys, tempfile, wave
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
LIB = os.path.expanduser('~/ReelsStore/library/sound')
spec = importlib.util.spec_from_file_location('ml', ROOT + '/scripts/mix-levels.py'); ml = importlib.util.module_from_spec(spec); spec.loader.exec_module(ml)
FPS = 30
SHOTS = [('B01-SH01', 0), ('B01-SH02', 56), ('B01-SH03', 109), ('B02-SH01', 173), ('B02-SH02', 271), ('B02-SH03', 421), ('B03-SH01', 512), ('B03-SH02', 606), ('B03-SH03', 685),
         ('B04-SH01', 762), ('B04-SH02', 853), ('B04-SH03', 971), ('B04-SH04', 1070), ('B04-SH05', 1191), ('B05-SH01', 1283), ('B05-SH02', 1414), ('B05-SH03', 1578)]
def shot_of(f):
    s = [x for x in SHOTS if x[1] <= f][-1]; return s[0], f - s[1]
# name -> (id, type/category, origin, brief, fit)
S = {
 'drip': ('water_drip-tiny-plink_01', 'sfx/water', 'library', 'one cold drop from the basin tap into a little water, bright, short, close', 'Library (EDU-EP31 family): 0.14 s tiny bright plink, onset at the file head, centroid 3.1 kHz; the brief asks for one short close drop (0.3 s): the shorter file is the drop itself.'),
 'knee': ('foley_door-hinge-creak-knee_01', 'sfx/foley', 'generated', 'a slow old wooden door creaking, compressed to 0.6 s, dry, close: his knees as rusty hinges', None),
 'boing': ('comedy_googly-boing-ostrich_01', 'sfx/comedy', 'library', 'small springy cartoon boing, rubbery, short (0.4 s), dry: the failed landing', 'Library: 0.38 s boing, attack at the head, one decaying spring (centroid 1.3 kHz); the brief names this file as a candidate and the length matches (0.4 s asked).'),
 'chicken': ('comedy_rubber-chicken-squeak_01', 'sfx/comedy', 'generated', 'rubber-chicken squeeze, high and silly, short, dry', None),
 'horn': ('stinger_muted-brass-tada-tiny_01', 'sfx/stinger', 'library', 'small brassy ta-da, pompous and tiny, dry; trimmed to 10 f so it ends before "จ้า" (f424)', 'Library: muted tiny brass ta-da, first note onset 0.04 s, centroid 1.6 kHz. The first note and its decay sit inside the first 0.33 s (measured envelope), so the 10 f trim keeps the "ta" and drops the "da": the brief trim, not a new sound.'),
 'rope': ('foley_nylon-rope-creak-regrip_01', 'sfx/foley', 'generated', 'stiff nylon rope stretching and creaking against a metal handle, tight, close, 0.3 s', None),
 'step': ('foley_sneaker-step-concrete-stairwell_01', 'sfx/foley', 'generated', 'light quick rubber-sole taps on concrete, crisp, echoing a little', None),
 'step-dry': ('foley_sneaker-step-concrete-landing-dry_01', 'sfx/foley', 'generated', 'flat slightly drier sneaker taps on the landing', None),
 'phone': ('foley_phone-murmur-warm_01', 'sfx/foley', 'generated', 'warm muffled aunty chatter from a phone, low, continuous, no words', None),
 'thunder': ('weather_thunder-comic-stairwell_01', 'sfx/weather', 'generated', 'small rolling thunder rumble, cartoon-sized, distant in the stairwell, 0.8 s (24 f) so it ends at the cut f762', None),
 'cork': ('comedy_cork-pok_01', 'sfx/comedy', 'library', 'tiny soft cork pop, 0.15 s', 'Library: 0.10 s single soft cork pop, one burst, centroid 1.9 kHz; the brief names this file and the length is as asked.'),
 'slap': ('foley_palm-slap-thigh-gym-shorts_01', 'sfx/foley', 'generated', 'two bright, dry palm-on-bare-thigh smacks through thin gym shorts, close and a little roomy (fitness room), about 4 f each, the second a touch louder: proud, cocky (one 0.14 s file, placed twice)', None),
 'zip': ('foley_suitcase-zip-tiny_01', 'sfx/foley', 'generated', 'tiny suitcase zip, 0.2 s', None),
 'ping': ('foley_thread-snap-ping_01', 'sfx/foley', 'generated', 'tiny taut thread snapping, bright ping, 0.1 s, close', None),
 'siren': ('comedy_toy-siren-wobble_01', 'sfx/comedy', 'generated', 'tiny wind-up toy siren, thin, cute, wobbling pitch, 1.5 s, close: a cartoon toy, never a real ambulance (fact-check gap a)', None),
 'cart': ('foley_toy-cart-wheels-plastic_01', 'sfx/foley', 'generated', 'small plastic toy-cart wheels rattling, 1.0 s', None),
 'tape': ('foley_tape-pull-short_01', 'sfx/foley', 'library', 'short tape pulled off a roll, 0.4 s', 'Library: 0.33 s tape pulled off a roll, rising rip, centroid 7.9 kHz, one action; the brief names this file and the length is close to the 0.4 s asked.'),
 'inflate': ('comedy_balloon-inflate-squeak_01', 'sfx/comedy', 'generated', 'slow balloon squeak, rubbery, 1.5 s, swelling and a little uncomfortable', None),
 'inflate-small': ('comedy_balloon-inflate-squeak_02', 'sfx/comedy', 'generated', 'a small balloon puff squeak, 0.5 s', None),
 'cal': ('foley_calendar-page-tear_01', 'sfx/foley', 'library', 'a paper page torn off a pad, dry, 0.3 s: time passing', 'Library (EDU-EP31): 0.43 s wall-calendar page torn off with one rip, close and dry, centroid 7.8 kHz; a new take (generated and measured, e63-calflip) gave the same single dry rip, so the filed file is used.'),
 'rimshot': ('comedy_rimshot-ba-dum-tss_01', 'sfx/comedy', 'generated', 'dry snare, snare, cymbal ba-dum-tss, tight; 20 f so the cymbal is choked at the cut f1636', None),

 'sustain-end': ('comedy_trombone-sad-held-note_01', 'sfx/comedy', 'generated', 'one lone muted sad-trombone note, held and slowly sagging, 1.0 s (30 f), faded out on the last 0.4 s so it ends clean at the last frame f1635 (R3 user note replaces the rimshot cymbal)', None),
 'pad': ('bed_synth-pad-warm-still_01', 'music/bed', 'library', 'warm clean still synth pad under the lead fact, no comedy cue', 'Library (EDU-EP62): 6.03 s sustained warm synth pad, no melody (centroid 393 Hz), longest need 3.3 s: the same warm flat chord a new generation would give.'),
 'aerobic': ('bed_aerobics-synthpop-gated-128_01', 'music/bed', 'generated', 'cheesy 80s aerobics synth-pop, 128 BPM, gated drums, slap bass, bright', None),
 'tuba': ('bed_tuba-sad-walk-76_01', 'music/bed', 'generated', 'slow sad tuba walking bass, about 76 BPM', None),
 'vamp': ('bed_science-vamp-pizz-glock-100_01', 'music/bed', 'generated', 'light curious pizzicato and glockenspiel science-show vamp, about 100 BPM', None),
 'bath': ('room_bath-tile-fan-hush_01', 'ambience/room', 'generated', 'small hard tiled bathroom, faint exhaust-fan hum, pre-dawn hush', None),
 'gym': ('room_gym-aircon-treadmill_01', 'ambience/room', 'generated', 'mid-size hard-floored gym room tone, air-con hum, treadmill far off', None),
 'gym-replay': ('room_gym-aircon-replay-thin_01', 'ambience/room', 'generated', 'the gym room tone filtered and thinned (replay grade)', None),
 'stairs': ('room_stairwell-concrete-traffic_01', 'ambience/room', 'generated', 'concrete stairwell, long echo, distant traffic through a slit window', None),
 'thigh': ('room_body-warm-hum-inside_01', 'ambience/room', 'generated', 'soft warm low hum like being inside something alive, very quiet, no heartbeat', None),
}
def path(k): t, c = S[k][1].split('/'); return f'{LIB}/{t}/{c}/{S[k][0]}.wav'
def frames_len(k):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path(k)], capture_output=True, text=True)
    return round(float(r.stdout) * FPS)
VOICE = ROOT + '/public/narration/EDU-EP63-SHORT-narration-v1.wav'
vm, vi, _ = ml.measure(VOICE)
vsp = ml.speech_mask(VOICE, len(vm))
V_M = ml.energy_mean([m for m, s in zip(vm, vsp) if s]); V_I = vi
NOISE = ROOT + '/out/edu63/dither-2s.wav'
os.makedirs(ROOT + '/out/edu63', exist_ok=True)
if not os.path.exists(NOISE): subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'anoisesrc=d=3:a=0.00003:c=white:r=48000', '-ac', '2', NOISE], check=True)
def clip_level(k, kind):
    """one-shots: momentary maximum of the clip zero-padded to 2 s; beds and long clips: integrated."""
    if kind == 'integrated': return ml.measure(path(k))[1]
    g = '[0:a]apad=whole_dur=2,aresample=48000,aformat=channel_layouts=stereo[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[n];[a0][n]amix=inputs=2:normalize=0:duration=first[a]'
    m, _, _ = ml.ebur128([path(k), NOISE], g)
    return max(m)
LEVEL = {}
def gain(k, dv, kind):
    key = (k, kind)
    if key not in LEVEL: LEVEL[key] = clip_level(k, kind)
    ref = V_M if kind == 'momentary' else V_I
    return round(ref - dv - LEVEL[key], 1)

cues = []
def add(cue, f, k, layer, dv, kind, note='', extra=None, brief=None, gadj=0.0):
    sh, loc = shot_of(f)
    c = dict(cue=cue, shot=sh, frame=f, shotFrame=loc, brief=brief or S[k][3], id=S[k][0], origin=S[k][2])
    if S[k][4]: c['fit'] = S[k][4]
    c.update(src=f'sfx/{S[k][1].split("/")[1]}/{S[k][0]}.wav', store=f'library/sound/{S[k][1]}/{S[k][0]}.wav', gainDb=round(gain(k, dv, kind) + gadj, 1), targetDv=dv,
             layer=layer, durationFrames=frames_len(k), listened='no')
    if extra: c.update(extra)
    if note: c['note'] = note
    cues.append(c)

# beds, music (frames from each shot block's Cue frames line)
add('BED-BATH', 0, 'bath', 'ambience', 24, 'integrated', 'B01 and B03-SH01 only; file 9.5 s loop (crossfaded). Out for B02 (gym).', dict(segments=[[0, 173], [512, 606]], loop=True, gainRamps=[[0, 0]]))
add('BED-GYM', 173, 'gym', 'ambience', 24, 'integrated', 'B02 and B05-SH02. Nearly out (-24 dB) from the end of L16 (f1572) so the held ending note stands alone; file 9.5 s loop.', dict(segments=[[173, 512], [1414, 1636]], loop=True, gainRamps=[[173, 0], [512, 0], [1414, 0], [1566, 0], [1572, -24]]))
add('BED-STAIRS', 606, 'stairs', 'ambience', 24, 'integrated', 'B03-SH02/SH03 and B05-SH01; file 9.5 s loop. Tied to B03-SH02 and B05-SH01 ranges.', dict(segments=[[606, 762], [1283, 1414]], loop=True, gainRamps=[[606, 0]]))
add('BED-GYM-REPLAY', 762, 'gym-replay', 'ambience', 26, 'integrated', 'B04-SH01 and B04-SH03 (very low under L11); file 9.5 s loop.', dict(segments=[[762, 853], [971, 1070]], loop=True, gainRamps=[[762, 0], [853, 0], [971, -6], [1070, -6]]))
add('BED-THIGH', 853, 'thigh', 'ambience', 26, 'integrated', 'B04-SH02, SH04, SH05; quiet, no pulse; file 8 s loop.', dict(segments=[[853, 971], [1070, 1283]], loop=True, gainRamps=[[853, 0]]))
add('MUS-aerobic-gym', 173, 'aerobic', 'bed', 19, 'integrated', 'In on the cut at f173 (drums from the first beat), lower under L05 (ducked 4 dB at f427); ends dead at the cut f512 (hard cut, no fade). File is 15 s (450 f), 128 BPM.', dict(segments=[[173, 512]], gainRamps=[[173, 0], [421, 0], [427, -4], [512, -4]]))
add('MUS-aerobic-week', 1414, 'aerobic', 'bed', 19, 'integrated', 'Bursts in at f1414 (file from its head), triumphant; stops dead at f1571, the end of L16 (hard cut, no fade). Silence f1571 to the held ending note (f1606).', dict(segments=[[1414, 1571]], gainRamps=[[1414, 0]]))
add('MUS-tuba', 606, 'tuba', 'bed', 19, 'integrated', 'In at B03-SH02 local 0; stops at B03-SH03 local 51 (f736) before the thunder (file 5 s, cut at 130 f, no fade beyond the file own 20 ms). About 76 BPM (one beat 23.7 f) against Pong steps every 21 f: Editor may shift the start a few frames to put a note on a step; tied to B03-SH02.', dict(segments=[[606, 736]], gainRamps=[[606, 0]]))
add('MUS-pad', 762, 'pad', 'bed', 19, 'integrated', 'B04-SH01 (after "AEROBIC" is gone) and B04-SH03 (alone under L11); 8 f fade in and out per segment; file 6 s.', dict(segments=[[762, 853], [971, 1070]], gainRamps=[[762, -30], [770, 0], [845, 0], [853, -30], [971, -30], [979, 0], [1062, 0], [1070, -30]]))
add('MUS-vamp', 853, 'vamp', 'bed', 19, 'integrated', 'B04-SH02 (file head at f853, dips out at f971 before L11), back at f1070 (file head again) thinner (-4 dB) in B04-SH05; hard end at f1283. File 7.2 s (216 f), about 100 BPM.', dict(segments=[[853, 971], [1070, 1283]], gainRamps=[[853, 0], [965, 0], [971, -30], [1070, 0], [1191, 0], [1197, -4], [1277, -4], [1283, -30]]))

# table rows
rows = []
for ln in open(ROOT + '/scripts/edu-series/ep63/short/storyboard.md', encoding='utf-8'):
    m = re.match(r'\| f(\d+)(?:[–-](\d+))? \| (B\d\d-SH\d\d) \| [\d–-]+ \| ([A-Za-z-]+)(?: \(([^)]*)\))? \|', ln)
    if m: rows.append((int(m.group(1)), int(m.group(2) or 0), m.group(3), m.group(4), m.group(5) or ''))
n = {}
def idx(shot, name):
    n[(shot, name)] = n.get((shot, name), 0) + 1; return n[(shot, name)]
for f, f2, sh, name, q in rows:
    i = idx(sh, name); tag = f'{sh}-{name.lower()}-{i}'
    if name == 'DRIP-tap': add(f'{sh}-drip', f, 'drip', 'texture', 20, 'momentary', 'Frame 0, before the first word (voice from 0.03 s).')
    elif name == 'KNEE-creak':
        far = 'far' in q
        add(tag, f, 'knee', 'texture', 24 if far else 20, 'momentary', 'far: 4 dB under the near creaks' if far else '', brief=S['knee'][3] + (' (far)' if far else ''))
    elif name == 'BOING-fail': add(f'{sh}-boing', f, 'boing', 'accent', 14, 'momentary', 'On "ไม่ถึง" (2.58 s); over speech, short.')
    elif name == 'CHICKEN-squeak': add(tag, f, 'chicken', 'accent', 14, 'momentary', 'Pong squat only; Jae Muay makes no sound.')
    elif name == 'HORN-cocky': add(f'{sh}-horn', f, 'horn', 'accent', 0, 'momentary', 'In the 0.32 s gap after L04 (ends 13.81 s) before L05 (14.13 s): play the first 10 f only (playFrames), 3 f fade-out, so it ends at f424. Gap accent, EP08b peak row.', dict(playFrames=10))
    elif name == 'SLAP-thigh':
        second = i == 2
        add(tag, f, 'slap', 'accent', 13 if second else 15, 'momentary', ('Second slap, 2 dB louder than the first (BOARD-R4); frame f1490 is an estimate, Editor aligns the file head to the rendered contact +-1 f.' if second else 'First slap (BOARD-R4) on "ไม่ปวด"; Editor aligns the file head (onset at the head) to the rendered contact +-1 f.'), dict(syncOnset='file head'))
    elif name == 'ROPE-creak': add(tag, f, 'rope', 'texture', 20, 'momentary')
    elif name == 'STEP-sneaker':
        k = 'step-dry' if q.strip() == 'landing' else 'step'
        add(tag, f, k, 'texture', 22, 'momentary', ('Brisk trot, 10 f steps' if sh == 'B03-SH02' else ('Flat drier landing step' if k == 'step-dry' else 'Unhurried, soft tread step')) + (' (tied to the B03-SH02 range)' if sh == 'B03-SH02' else ' (tied to the B05-SH01 range)'))
    elif name == 'THUNDER-comic': add('B03-SH03-thunder', f, 'thunder', 'accent', 14, 'momentary', 'Ends at the cut f762 (24 f file): nothing under L09.')
    elif name == 'BLOB-pop': add('B04-SH01-blob-pop', f, 'cork', 'accent', 14, 'momentary', 'Before "มันหมดตั้งแต่วันแรกแล้ว": no comedy cue under that line.')
    elif name == 'ZIP-suitcase': add('B04-SH01-zip', f, 'zip', 'texture', 20, 'momentary', 'Before the lead line.')
    elif name == 'THREAD-ping': add(tag, f, 'ping', 'texture', 22 if 'softer' in q else 19, 'momentary', 'softer than B04-SH02 (3 dB)' if 'softer' in q else '', gadj=0)
    elif name == 'SIREN-toy': add('B04-SH04-siren', f, 'siren', 'accent', 14, 'momentary', 'Cartoon toy only; thin and cute, never an ambulance (fact-check gap a). 1.5 s file.')
    elif name == 'CART-wheels': add('B04-SH04-cart', f, 'cart', 'texture', 20, 'momentary')
    elif name == 'TAPE-pull': add(tag, f, 'tape', 'texture', 20, 'momentary')
    elif name == 'INFLATE-squeak':
        small = 'small' in q; add(tag, f, 'inflate-small' if small else 'inflate', 'texture', 21 if small else 20, 'momentary', 'on each puff' if small else '')
    elif name == 'CAL-flip': add(tag, f, 'cal', 'texture', 20, 'momentary')
    elif name == 'SUSTAIN-end': add('B05-SH03-sustain-end', f, 'sustain-end', 'accent', 8, 'momentary', 'R3 user note (5 Dec 2026, replaces the rimshot cymbal): one held note from f1606 under "อยู่ดี" to the last frame f1635, 30 f (1.0 s) with a 0.4 s fade-out inside the file, so nothing runs past the video end; 8 LU under the voice. Prominent cue (ending); measured, not listened.')
    elif name == 'PHONE-murmur':
        pass
    else: print('UNMAPPED', name, f, sh, file=sys.stderr)
# phone: B03-SH02 from the table row; B02 and B05 from the shot blocks
ph = [r for r in rows if r[3] == 'PHONE-murmur']
for f, f2, sh, name, q in ph:
    add(f'{sh}-phone', f, 'phone', 'texture', 22, 'integrated', f'Passing: loudest at f646 (local 40), fades at f{f2}; file head at f{f}. Tied to B03-SH02.' if sh == 'B03-SH02' else '',
        dict(segments=[[f, f2]], gainRamps=[[f, -12], [(f + f2) // 2, 0], [f2, -12]]))
add('B02-SH01-phone', 173, 'phone', 'texture', 22, 'integrated', 'Under Jae Muay in the mirror two-shot; 0.3 s fades.', dict(segments=[[173, 271]], gainRamps=[[173, -30], [182, 0], [262, 0], [271, -30]]))
add('B02-SH03-phone', 421, 'phone', 'texture', 24, 'integrated', 'Soft under L05 (her line); 0.3 s fades.', dict(segments=[[421, 512]], gainRamps=[[421, -30], [430, 0], [503, 0], [512, -30]]))
add('B05-SH02-phone', 1414, 'phone', 'texture', 22, 'integrated', 'Under Jae Muay and the week-later squats; ends with the music at f1571.', dict(segments=[[1414, 1571]], gainRamps=[[1414, -30], [1423, 0], [1562, 0], [1571, -30]]))
cues.sort(key=lambda c: (c['frame'], c['cue']))
for c in cues:
    c.pop('listened'); c['listened'] = 'no'

def sec(f): return round(f / FPS, 2)
B = [('B01', 0, 173), ('B02', 173, 512), ('B03', 512, 762), ('B04', 762, 1283), ('B05', 1283, 1636)]
checks = []
layers = {b: set() for b, _, _ in B}
for c in cues:
    for s0, s1 in (c.get('segments') or [[c['frame'], c['frame'] + 1]]):
        for b, lo, hi in B:
            if s0 < hi and s1 > lo: layers[b].add(c['layer'])
for b, lo, hi in B:
    t0, t1 = sec(lo), (53.5 if b == 'B05' else sec(hi))
    checks.append(dict(beat=b, layer='background', when='speech', min=15, fromSec=t0, toSec=t1))
    for L, rule in (('bed', dict(warnAbove=20)), ('ambience', dict(warnAbove=27)), ('texture', dict(min=18)), ('accent', dict(min=12))):
        if L in layers[b]: checks.append(dict(beat=b, layer=L, when='speech', fromSec=t0, toSec=t1, **rule))
checks.append(dict(beat='B02', layer='accent', when='peak', min=-6, max=3, fromSec=13.7, toSec=14.15, anchor='HORN-cocky sits in the 0.32 s gap after L04 (EP08b accent in a gap)'))
checks.append(dict(beat='B05', layer='accent', when='speech', min=6, fromSec=53.6, toSec=54.4, exception='R3 user note: SUSTAIN-end is a held ending note under the last word "อยู่ดี" (no gap for it), kept 6 LU or more under the voice so the word stays clear'))
for c in checks: pass
out = dict(deliverable='EDU-EP63-SHORT', sceneSheets='EDU-EP63-BOARD-R3', voiceLock='EDU-EP63-VOICE-R1', video='src/videos/edu-ep63',
           sources=['src/videos/edu-ep63', 'scripts/edu-series/ep63/short/sound-mix.py'], fps=FPS, durationFrames=1636,
           frameClock='frame = composition frame (one scene, offset 0); shotFrame = shot-local; src relative to public/. gainDb are starting values from each master (momentary maximum of the clip zero-padded to 2 s for one-shots, against the voice momentary speech level %.1f LUFS; integrated for beds, ambience and long clips, against the voice integrated %.1f LUFS) with the voice at unity; targetDv = wanted LU under the voice (0 = a hit at the voice level). gainRamps = [composition frame, dB re gainDb], linear between points. segments are [from,to); loop only inside them. playFrames = play only the first N frames of the file. Sync offsets are baked: do not trim file heads. Voice track measured is EDU-EP63-SHORT-narration-v1.wav (R1, 54.52 s).' % (V_M, V_I),
           listened='no (measured picks only; nobody has heard any sound)',
           pending='Film amended BOARD-R3 (C1, C2) on 2026-12-05 and may amend B03-SH02, B05-SH01 and B01-SH01 again (ranges, not total length): cues tied to them are B01-SH01-drip, B01-SH01-knee-1, every B03-SH02 STEP/KNEE/phone cue, MUS-tuba, BED-STAIRS and every B05-SH01 STEP/KNEE cue. Re-run scripts/edu-series/ep63/short/sound-cues-build.py after an amendment; cue IDs stay stable.',
           cues=cues, swaps=[], exempt=[{'src': 'audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav', 'reason': "Editor mix output: the cue sheet's sounds baked to one stem (scripts/edu-series/ep63/short/sound-mix.py)"}],
           levels=dict(stems={k: f'out/edu63/stems/{k}.wav' for k in ('voice', 'bed', 'ambience', 'texture', 'accent')}, checks=checks))
ids = {}
for c in cues: ids[c['id']] = c['origin']
out['cueCount'] = dict(cueEntries=len(cues), uniqueSounds=len(ids), generatedSounds=sum(1 for v in ids.values() if v == 'generated'), librarySounds=sum(1 for v in ids.values() if v == 'library'))
json.dump(out, open(ROOT + '/scripts/edu-series/ep63/sound-cues.json', 'w'), ensure_ascii=False, indent=1)
print(out['cueCount'], 'voice M %.1f I %.1f' % (V_M, V_I))
