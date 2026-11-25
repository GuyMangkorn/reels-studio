// Draws cover text over a plain PNG (no registered plate needed): crop + scale-to-cover, edge grade, text lines, SVG elements.
// Usage: node scripts/cover-text-still.mjs SPEC.json   (spec: {src, out, crop:{y0,x0}, grade, lines[], elements[]}; coordinates are the 1080x1920 frame)
// Used by EDU-EP45-SHORT-COVERS (cover.md CV-OPEN-1). system Google Chrome headless (env CHROME overrides; Remotion's chrome-headless-shell hung on this page); Noto Sans Thai from public/fonts.
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {dirname} from 'node:path';

const spec = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const b64 = (p) => readFileSync(p).toString('base64');
const font = b64('public/fonts/NotoSansThai.ttf');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const W = 1080, H = 1920;

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
for (const job of spec.jobs) {
  const crop = job.crop ?? spec.crop ?? {y0: 0, x0: 0};
  const sc = H / (H - crop.y0);
  const g = job.grade ?? spec.grade;
  const txt = (job.lines ?? []).map((l) => {
    const st = l.look ?? {};
    const common = `x="${l.x ?? 540}" y="${l.y}" font-size="${l.size}" text-anchor="${l.anchor ?? 'middle'}" font-family="NT" font-weight="${st.weight ?? 800}" ${l.rotate ? `transform="rotate(${l.rotate} ${l.x ?? 540} ${l.y})"` : ''}`;
    const t = esc(l.text);
    if (l.sticker) return `<text ${common} fill="${l.sticker}" stroke="${l.sticker}" stroke-width="${l.size * 0.34}" stroke-linejoin="round">${t}</text><text ${common} fill="${l.ink ?? '#fff'}">${t}</text>`;
    return `<text ${common} fill="${l.fill ?? '#fff'}" stroke="${l.stroke ?? '#111'}" stroke-width="${l.size * 0.14}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  }).join('');
  const html = `<html><head><meta charset="utf-8"><style>@font-face{font-family:NT;src:url(data:font/ttf;base64,${font});font-weight:100 900}
html,body{margin:0;background:#000;overflow:hidden}.c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
img{position:absolute;left:${-(crop.x0 * sc)}px;top:${-(crop.y0 * sc)}px;width:${W * sc}px;height:${H * sc}px}
svg{position:absolute;left:0;top:0}</style></head><body><div class="c">
<img src="data:image/png;base64,${b64(job.src)}">
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${g?.opacity ?? 0}"/></linearGradient></defs>
${g ? `<rect x="0" y="${H - g.size}" width="${W}" height="${g.size}" fill="url(#g)"/>` : ''}${(job.under ?? '')}${txt}${job.over ?? ''}</svg></div></body></html>`;
  const tmp = join(tmpdir(), 'cover-text-still.html');
  writeFileSync(tmp, html);
  mkdirSync(dirname(job.out), {recursive: true});
  execFileSync(chrome, ['--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`, `--screenshot=${resolve(job.out)}`, 'file://' + tmp], {stdio: 'ignore', timeout: 90000});
  console.log('wrote', job.out);
}
