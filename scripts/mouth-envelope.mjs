#!/usr/bin/env node
// Per-frame mouth drivers from a narration WAV (demo, 3 Dec 2026): node scripts/mouth-envelope.mjs <in.wav> <out.json> [fps=30]
// Output {fps, open[], tone[], stress[]} (all 0..1 per frame): open = smoothed loudness (dB, speech floor to peak), tone = high-frequency
// share (0 low vowel "o/aa" .. 1 sibilant/bright "ee"), stress = onset peaks (beats for a head bob). A pure lookup at render time.
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
const [inp, out, fpsArg] = process.argv.slice(2), fps = Number(fpsArg ?? 30), SR = 16000;
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', inp, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], {maxBuffer: 1 << 28});
const x = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
const n = Math.floor(x.length / SR * fps), win = Math.round(SR / fps);
const rms = [], hf = [];
for (let f = 0; f < n; f++) {
  const c = Math.round((f + 0.5) * SR / fps), a = Math.max(1, c - win), b = Math.min(x.length, c + win);
  let e = 0, d = 0;
  for (let i = a; i < b; i++) { e += x[i] * x[i]; const dd = x[i] - x[i - 1]; d += dd * dd; }
  rms.push(Math.sqrt(e / (b - a))); hf.push(e > 0 ? Math.sqrt(d / e) : 0);
}
const db = rms.map(r => 20 * Math.log10(r + 1e-6)), sorted = [...db].sort((p, q) => p - q), peak = sorted[Math.floor(n * 0.97)], floor = sorted[Math.floor(n * 0.12)] + 6;
let open = db.map(v => Math.min(1, Math.max(0, (v - floor) / (peak - floor))));
const smooth = (a, k) => a.map((_, i) => { let s = 0, w = 0; for (let j = -k; j <= k; j++) { const v = a[i + j]; if (v !== undefined) { s += v; w++; } } return s / w; });
open = smooth(open, 1);
const hmax = [...hf].sort((p, q) => p - q)[Math.floor(hf.length * 0.95)] || 1;
const tone = smooth(hf.map((h, i) => open[i] < 0.08 ? 0 : Math.min(1, h / hmax)), 2);
const stress = open.map((v, i) => { const p = open[i - 1] ?? 0, q = open[i - 2] ?? 0; return Math.min(1, Math.max(0, (v - Math.min(p, q)) * 2.2 - 0.25) * (v > 0.5 ? 1 : 0)); });
const r = a => a.map(v => Math.round(v * 100) / 100);
writeFileSync(out, JSON.stringify({fps, frames: n, open: r(open), tone: r(tone), stress: r(stress)}));
console.log(`${n} frames, peak ${peak.toFixed(1)} dB, floor ${floor.toFixed(1)} dB, mean open ${(open.reduce((s, v) => s + v, 0) / n).toFixed(2)}`);
