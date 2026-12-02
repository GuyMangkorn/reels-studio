#!/usr/bin/env node
// Painted-frame benchmark: renders chosen frames as stills through one browser (--gl=angle, concurrency 1) with the
// BrushCanvas `paintProfile` input prop, and writes per-frame stage timings plus the PNGs for before/after comparison.
//
//   node scripts/paint-bench.mjs <CompositionId> <outDir> [--frames=0,30,60 | --every=30] [--runs=1] [--no-profile] [--props='{"paintSeedEager":true}'] [--entry=src/painted/edu56/look-index.ts]
//
// Stages per frame (ms): sceneJs (shot geometry and colours), brushCalls (inside p5.brush), render (brush.render()),
// gpuWait (1-pixel readPixels after render: GPU completion), still (wall time of the whole still incl. screenshot and
// PNG export). --no-profile measures the plain wall time without the wrappers. Compare two runs with
// scripts/paint-bench-compare.mjs.
// A/B props: paintSeedEager (eager seeding), paintFlatOff (opaque washes and ink lines back through p5.brush, src/painted/flatFill.ts),
// paintFlatLinesOff (only the ink lines back through p5.brush).
// A shot can label its sections with globalThis.__paintMark?.('name'): the profile's byLabel is [ms in polygon + spline, calls].
import {bundleTemp as bundle} from './bundle-temp.mjs';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [id, outDir, ...rest] = process.argv.slice(2);
if (!id || !outDir) throw new Error('usage: paint-bench.mjs <CompositionId> <outDir> [--frames=a,b | --every=n] [--runs=n] [--no-profile]');
const opt = Object.fromEntries(rest.map((a) => a.replace(/^--/, '')).map((a) => [a.split('=')[0], a.includes('=') ? a.slice(a.indexOf('=') + 1) : true]));
const runs = Number(opt.runs ?? 1);
const inputProps = {...(opt['no-profile'] ? {} : {paintProfile: true}), ...JSON.parse(opt.props ?? '{}')};

fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve(opt.entry ?? 'src/index.ts')}); // --entry=<entry.ts>: a standalone look/spike entry (EDU-EP56 SP56-2)
const browser = await openBrowser('chrome', {chromiumOptions: {gl: 'angle'}});
const composition = await selectComposition({serveUrl, id, inputProps, puppeteerInstance: browser});
const frames = opt.frames
  ? String(opt.frames).split(',').map(Number)
  : Array.from({length: Math.ceil(composition.durationInFrames / Number(opt.every ?? 30))}, (_, i) => i * Number(opt.every ?? 30));

const rows = [];
let profile = null;
const onBrowserLog = ({text}) => {
  if (text.startsWith('paint-profile ')) profile = JSON.parse(text.slice(14));
};
// Warm-up: shader compile and first canvas allocation are not part of any frame.
await renderStill({serveUrl, composition, frame: frames[0], output: path.join(outDir, 'warmup.png'), inputProps, puppeteerInstance: browser, timeoutInMilliseconds: 180000});
for (let r = 0; r < runs; r++) {
  for (const frame of frames) {
    profile = null;
    const t0 = performance.now();
    await renderStill({serveUrl, composition, frame, output: path.join(outDir, `f${String(frame).padStart(5, '0')}.png`), inputProps, puppeteerInstance: browser, onBrowserLog, timeoutInMilliseconds: 180000});
    rows.push({run: r, frame, still: +(performance.now() - t0).toFixed(1), ...(profile ?? {})});
  }
}
await browser.close({silent: true});
fs.writeFileSync(path.join(outDir, 'timings.jsonl'), rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
const sum = (k) => rows.reduce((s, r) => s + (r[k] ?? 0), 0);
const line = ['still', 'paint', 'sceneJs', 'brushCalls', 'render', 'gpuWait'].map((k) => `${k} ${(sum(k) / rows.length).toFixed(1)}`).join(' | ');
console.log(`${id} ${rows.length} stills, mean ms: ${line}; total still ${(sum('still') / 1000).toFixed(1)} s`);
