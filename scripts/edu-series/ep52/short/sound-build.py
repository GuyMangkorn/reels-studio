"""EDU-EP52 sound edit recipe (Ton, W5.2s): cuts and layers the raw Stable Audio 3 takes (library/sound/_raw/e52-*.wav) into the
files that were then processed (48 kHz; peak -1 dBFS for effects, -14 LUFS for beds and music, beds looped) and filed. Needs numpy."""
import json,os,subprocess,wave,numpy as np
SR=44100
R=os.path.expanduser('~/ReelsStore/library/sound/_raw'); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../out/edu52/sound-cut'); os.makedirs(OUT,exist_ok=True)
def load(name,af=None):
    a=['ffmpeg','-v','error','-i',f'{R}/e52-{name}.wav']+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(a,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def fade(x,fi,fo):
    x=x.copy(); a=int(fi*SR); b=int(fo*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    return x
def seg(name,s,e,at=0.0,gain=0.0,fi=0.004,fo=0.02,af=None,stretch=None):
    if stretch: af=(af+',' if af else '')+f'atempo={stretch}'
    x=load(name,af)
    k=stretch or 1
    x=x[int(s/k*SR):int(e/k*SR)]
    return (at,fade(x,fi,fo)*10**(gain/20),dict(raw=f'e52-{name}.wav',start=s,end=e,at=at,gainDb=gain,fadeIn=fi,fadeOut=fo,filter=af))
def mix(out,segs,length=None,post=None):
    n=int(round((length or max(a+len(x)/SR for a,x,_ in segs))*SR)); y=np.zeros((n,2))
    for at,x,_ in segs:
        i=int(round(at*SR)); m=min(len(x),n-i); y[i:i+m]+=x[:m]
    if post: y=post(y)
    p=np.abs(y).max()
    if p>0.89: y*=0.89/p
    path=f'{OUT}/{out}.wav'
    d=(np.clip(y,-1,1)*(2**23-1)).astype('<i4').tobytes()
    b=np.frombuffer(d,np.uint8).reshape(-1,4)[:,:3].tobytes()
    w=wave.open(path,'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); w.writeframes(b); w.close()
    first=segs[0][2]['raw']; meta=json.load(open(f'{R}/{first}.json'))
    meta.update(kind='edit',file=out+'.wav',seconds=round(n/SR,3),edit=[s[2] for s in segs],
                sources={s[2]['raw']:{k:json.load(open(f"{R}/{s[2]['raw']}.json")).get(k) for k in('prompt_used','seed')} for s in segs})
    json.dump(meta,open(path+'.json','w'),indent=1)
    print(out,round(n/SR,3))
def rise(ratio):
    def f(y):
        n=len(y); r=np.linspace(1,ratio,int(n)); pos=np.cumsum(r)-1; pos=pos[pos<n-1]
        return np.stack([np.interp(pos,np.arange(n),y[:,c]) for c in (0,1)],1)
    return f
hum='highpass=f=150'
# beds (looped and loudness-set by process_audio)
mix('bed-cab',[seg('bed-cab_v1',0.5,19.0,af='highpass=f=70',fi=0.01,fo=0.01)])
mix('bed-street',[seg('bed-street_v1',0.3,13.5,fi=0.01,fo=0.01)])
mix('bed-gut',[seg('bed-gut2_v3',1.0,10.5,af='highpass=f=60',fi=0.01,fo=0.01)])
# gurgle family, one take (gurgle-long_v3)
mix('gurgle-q',[seg('gurgle-long_v3',1.35,2.55,fi=0.25,fo=0.07)])
mix('gurgle-alarm',[seg('gurgle-long_v3',1.05,2.65,fi=0.12,fo=0.06)])
mix('gurgle-decaf',[seg('gurgle-long_v3',0.84,2.65,fi=0.08,fo=0.06)])
mix('gurgle-last',[seg('gurgle-long_v3',0.35,0.85,fi=0.09,fo=0.2,af='lowpass=f=900')])
mix('slurp',[seg('slurp_v1',0.18,0.58,fi=0.005,fo=0.008)])
mix('gulp',[seg('gulp_v3',0.17,0.42,fo=0.05)])
mix('ice',[seg('ice_v4',0.0,0.30,fo=0.08)])
mix('drip',[seg('drip_v1',0.13,0.40,fo=0.08)])
# music
mix('pizz',[seg('pizz_v2',0.0,6.15,fi=0.005,fo=0.1),seg('pizz-up_v1',0.05,1.4,at=6.17,gain=-1)],length=7.5,post=lambda y:fade(y,0,0.008))
mix('uke',[seg('uke_v3',0.08,5.76,fi=0.005,fo=0.09),seg('uke-chord_v3',0.04,1.7,at=5.667,gain=-1,stretch=0.65,fo=0.25),seg('uke-chord_v3',0.04,0.5,at=7.86,gain=-1,fo=0.005)],length=8.033,post=lambda y:fade(y,0,0.006))
mix('tremolo',[seg('tremolo_v3',0.15,2.6,fi=0.25,fo=0.01)],post=lambda y:fade(rise(1.06)(y)[:int(2.333*SR)],0,0.01))
mix('sting',[seg('sting_v3',0.07,0.47,fo=0.1)])
mix('bassoon',[seg('bassoon_v1',0.0,0.8,fo=0.06)])
mix('bwomp',[seg('bwomp_v3',0.12,0.38,fo=0.05),seg('bwomp_v3',0.76,1.16,at=0.24,fo=0.1)])
mix('yawn',[seg('yawn_v3',0.0,0.58,fi=0.01,fo=0.08)])
# vehicle, foley
mix('taxi-stop',[seg('taxi-stop_v2',0.0,1.1,fi=0.08,fo=0.25),seg('taxi-stop_v4',0.2,0.6,at=0.64,gain=-8,fi=0.05,fo=0.1,af='highpass=f=1800')],length=1.1)
mix('door',[seg('door_v4',0.06,0.30,fo=0.05),seg('door_v4',1.55,1.95,at=1.267,fo=0.15)])   # latch onset ~0.07 raw, thunk ~1.56 raw
mix('meter',[seg('meter_v3',0.0,0.2,fo=0.03)])
mix('pull',[seg('pull_v1',0.05,1.55,fi=0.1,fo=0.35)])
mix('sips',[seg('sips_v1',0.07,0.33,fo=0.02),seg('sips_v1',0.81,1.06,at=0.267,fo=0.04),seg('ice_v2',0.0,0.25,at=0.52,gain=-10,fo=0.1)],length=0.8)
mix('creak-vinyl',[seg('creak-vinyl_v2',0.80,1.22,af=hum,fi=0.02,fo=0.08)])
mix('creak-leather',[seg('creak-leather_v4',0.10,0.42,af=hum,fi=0.015,fo=0.07)])
mix('blip',[seg('blip_v1',0.0,0.2,fo=0.05)])
mix('tick',[seg('tick_v2',0.0,0.12,af='lowpass=f=4000',fo=0.04)])
mix('whoosh-in',[seg('whoosh-in_v1',0.22,0.74,fi=0.05,fo=0.1)])
mix('squeeze',[seg('squeeze_v3',0.02,0.42,fo=0.08)])
mix('squeeze-long',[seg('squeeze_v3',0.02,0.34,stretch=0.55,fo=0.1)])
mix('splash',[seg('splash_v1',0.12,0.44,fo=0.08)])
mix('clunk',[seg('clunk2_v2',0.03,0.17,fo=0.02),seg('clunk2_v2',0.53,0.85,at=0.13,fo=0.1)])
mix('zipwhoosh',[seg('zipwhoosh_v3',0.09,0.70,fo=0.15)])
mix('bell',[seg('bell_v2',0.06,0.86,fo=0.2)])
mix('zipper',[seg('zip_v2',0.47,0.97,fo=0.03)])
mix('tap',[seg('tap_v2',0.045,0.19,fo=0.05)])
mix('tock',[seg('tock_v4',0.055,0.255,fo=0.06)])
mix('pats',[seg('pat_v2',0.0,0.15,fo=0.05),seg('pat_v1',0.025,0.175,at=0.4,gain=-4,fo=0.05)])
mix('squeak',[seg('squeak_v2',0.015,0.215,fo=0.04)])
mix('horn',[seg('horn_v4',0.17,0.47,af='lowpass=f=2500',fi=0.01,fo=0.07)])
