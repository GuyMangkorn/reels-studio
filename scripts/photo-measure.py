"""Alpha measurements of photo-kit PNGs (stdlib + ffmpeg; no PIL).
Usage: python3 -I scripts/photo-measure.py ID/VIEW [ID/VIEW ...]   (cache path public/photo-kit/animals/ID/ID_VIEW.png)
Prints JSON per PNG: w, h, bbox (alpha > 127: x0, y0, x1, y1 inclusive), area (px with alpha > 127), and for each 10th row
the run extent, so a sphere's diameter can be read (`widest_row`). Used for NAT-EP01 scale rules (docs/photo-kit-spec.md)."""
import json, subprocess, sys, shutil
FF = shutil.which('ffmpeg') or '/opt/homebrew/bin/ffmpeg'
THR = bytes(1 if i > 127 else 0 for i in range(256))

def alpha(path):
    probe = subprocess.run([FF, '-v', 'error', '-i', path, '-vf', 'alphaextract,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    return probe

def measure(key):
    id_, view = key.split('/')
    path = f'public/photo-kit/animals/{id_}/{id_}_{view}.png'
    import struct
    with open(path, 'rb') as f:
        head = f.read(24)
    w, h = struct.unpack('>II', head[16:24])
    a = alpha(path).translate(THR)
    assert len(a) == w * h, (len(a), w, h)
    area = a.count(1)
    rows = [a[y * w:(y + 1) * w] for y in range(h)]
    ys = [y for y in range(h) if 1 in rows[y]]
    cols = bytearray(w)
    for y in ys:
        r = rows[y]
        for x in range(w):
            if r[x]:
                cols[x] = 1
    xs = [x for x in range(w) if cols[x]]
    widest = max(((r.rfind(1) - r.find(1) + 1, y) for y, r in enumerate(rows) if 1 in r))
    return {'key': key, 'w': w, 'h': h, 'bbox': [xs[0], ys[0], xs[-1], ys[-1]], 'area': area, 'widest_row': {'width': widest[0], 'y': widest[1]}}

for k in sys.argv[1:]:
    print(json.dumps(measure(k)))
