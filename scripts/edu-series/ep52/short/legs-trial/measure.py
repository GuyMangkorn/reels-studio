import subprocess, sys
# rows of: hair top (dark brown hair), lowest skin pixel (hands), lowest shoe/trouser pixel; 1080x1920 PNG via ffmpeg rgb24
def load(f):
    raw = subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return raw
def near(px, c, t): return all(abs(px[i]-c[i])<=t for i in range(3))
for f in sys.argv[1:]:
    b = load(f); W=1080; H=len(b)//(3*W)
    hair=(0x4a,0x30,0x22); top=None; skin_low=None; dark_low=None
    for y in range(0,H,2):
        row=b[y*W*3:(y+1)*W*3]
        hs = sum(1 for x in range(150,950,3) if near(row[x*3:x*3+3],hair,22))
        if top is None and hs>8: top=y
        sk = sum(1 for x in range(100,1000,3) if row[x*3]>215 and 175<row[x*3+1]<215 and 140<row[x*3+2]<190)
        if sk>3 and y>700: skin_low=y
    print(f.split('/')[-1], 'hairTop', top, 'lowestSkin(hands)', skin_low)
