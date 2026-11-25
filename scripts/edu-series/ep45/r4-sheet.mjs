// R4 sheet for EDU-EP45-COVER-R2: five covers at 270 px, the titles, C1-C4 text-free, a 120 px strip. Run from the repo root.
import {readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const tmp = (process.env.TMPDIR ?? '/tmp') + '/r4-sheet.html';
const d = (p) => 'data:image/png;base64,' + readFileSync(p).toString('base64');
const T = ['T1-escape-bet', 'T2-you-throw', 'T3-ten-seconds', 'T4-cant-run', 'T5-she-sat'].map((n) => `out/ep45/cover/texts/${n}.png`);
const P = ['C1-cloth-sky', 'C2-shock-face', 'C3-knot-shorts', 'C4-da-sits-serene'].map((n) => `out/ep45/cover/pics-cropped/${n}.png`);
const titles = JSON.parse(readFileSync('scripts/edu-series/ep45/titles.json', 'utf8'));
const tile = (p, w, l) => `<div style="display:inline-block;margin:4px;text-align:center;font:600 15px sans-serif"><img src="${d(p)}" width="${w}" style="display:block">${l}</div>`;
const html = `<html><head><meta charset="utf-8"></head><body style="margin:0;padding:12px;background:#222;color:#fff;font-family:'Noto Sans Thai','Thonburi',sans-serif;width:1400px">
<div>${T.map((p, i) => tile(p, 270, 'T' + (i + 1))).join('')}</div>
<div style="font-size:19px;line-height:1.5;margin:10px 4px">${titles.map((t, i) => `<div>N${i + 1} (${t.formula}): ${t.title}</div>`).join('')}</div>
<div style="font-size:15px;margin:6px 4px">Text-free alternatives C1-C4 (cropped, C5 = the base of T1-T5), and the 120 px strip</div>
<div>${P.map((p, i) => tile(p, 200, 'C' + (i + 1))).join('')}</div>
<div>${T.map((p, i) => tile(p, 120, 'T' + (i + 1))).join('')}</div></body></html>`;
writeFileSync(tmp, html);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-sandbox', '--hide-scrollbars', '--window-size=1424,1560', `--screenshot=${resolve('out/ep45/cover/r4-sheet.png')}`, 'file://' + tmp], {stdio: 'ignore', timeout: 90000});
