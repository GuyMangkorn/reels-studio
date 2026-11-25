#!/usr/bin/env node
// Cards in 3D through Blender EEVEE (docs/delivery-workflow.md#cards-renderer): renders each `Scene.cards3d` shot that has
// `cardsVideo` (onBlender in src/scenes/cardsVideo.ts) headless and writes public/<cardsVideo>.
//   node scripts/cards-blender.mjs <CompositionId> [--shots=<id,...>] [--draft] [--samples=32] [--all]
//   node scripts/cards-blender.mjs <CompositionId> --stills=<shot-local frames> [--shots=...] [--out=<dir>]   PNG frames only
//   node scripts/cards-blender.mjs <CompositionId> --check [--full]   exit 1 when a video is missing, out of date or (--full) a draft
// --draft: half size, 16 samples. --all: every cards3d shot, also those without cardsVideo (with --stills, to compare renderers).
// A shot whose inputs are unchanged is skipped. BLENDER names another Blender binary. Log: out/logs/cards-blender-<shot>.log.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (!process.execArgv.some((a) => a.includes('tsx'))) {
  const r = spawnSync(process.execPath, ['--no-deprecation', '--import', 'tsx', fileURLToPath(import.meta.url), ...process.argv.slice(2)], {stdio: 'inherit', cwd: root});
  process.exit(r.status ?? 1);
}
const args = process.argv.slice(2), id = args.find((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => {const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true];}));
const die = (m) => {console.error(`cards-blender: ${m}`); process.exit(1);};
if (!id) die('usage: node scripts/cards-blender.mjs <CompositionId> [--shots=a,b] [--draft] [--stills=0,30] [--check [--full]]');

const episodeOf = async () => {
  for (const dir of fs.readdirSync('src/videos')) {
    const file = path.join(root, 'src/videos', dir, 'index.ts');
    if (!fs.existsSync(file) || !fs.readFileSync(file, 'utf8').includes(id)) continue;
    const m = await import(file), e = m.default?.default ?? m.default;
    const video = e.videos.find((v) => v.id === id);
    if (video) return {e, video};
  }
  die(`no episode registers composition ${id}`);
};
const {e, video} = await episodeOf();
const {stageSets} = await import(path.join(root, 'src/kit/cards/shot.ts'));
const {shotSpec, texCover, CANVAS} = await import(path.join(root, 'scripts/cards-blender/spec.ts'));
const {FORMATS} = await import(path.join(root, 'src/videos/types.ts'));
const {width, height, fps} = FORMATS[video.format];
const sets = stageSets(e.sets ?? []);
const only = typeof opt.shots === 'string' ? opt.shots.split(',') : null;
const scenes = video.timeline.filter((s) => s.cards3d && (s.cardsVideo || opt.all) && (!only || only.includes(s.cards3d.id)));
if (!scenes.length) die(opt.check ? `${id} has no cardsVideo shot` : `${id}: no matching shot with cardsVideo (onBlender in src/scenes/cardsVideo.ts)`);

const sha = (...parts) => {const h = createHash('sha256'); for (const p of parts) h.update(p).update('\0'); return h.digest('hex').slice(0, 16);};
const script = fs.readFileSync(path.join(root, 'scripts/cards-blender/render.py'));
const quality = {scale: opt.draft ? 50 : 100, samples: Number(opt.samples ?? (opt.draft ? 16 : 32))};
const digest = (spec) => sha(JSON.stringify(spec), script, spec.blend ? fs.readFileSync(path.join(root, spec.blend)) : '',
  ...Object.values(spec.textures).filter((t) => !t.src.startsWith('data:')).map((t) => fs.readFileSync(path.join(root, 'public', t.src))));
// Two spare frames: a scene's cut frame can round up, and an ending may hold the last one.
const specOf = (s, frames) => shotSpec(s.cards3d, sets.get(s.cards3d.set), {width, height, fps, frames: frames ?? [...Array(Math.ceil(s.durationSec * fps) + 2).keys()]});
// Key, scale and samples travel in the mp4's comment tag, so a copy fetched from the asset store can still be checked.
const tagOf = (mp4) => {
  try {return JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format_tags=comment', '-of', 'default=nw=1:nk=1', mp4], {encoding: 'utf8'}).stdout);} catch {return {};}
};
const state = (s, key) => {
  const mp4 = path.join(root, 'public', s.cardsVideo);
  if (!fs.existsSync(mp4)) return 'missing';
  const m = tagOf(mp4);
  return m.key !== key ? 'out of date' : m.scale < 100 ? 'draft' : 'ok';
};

if (opt.check) {
  const bad = scenes.map((s) => [s.cards3d.id, state(s, digest(specOf(s)))]).filter(([, st]) => st !== 'ok' && (opt.full || st !== 'draft'));
  for (const [shot, st] of bad) console.log(`${shot}: ${st}`);
  console.log(`cards-blender ${id}: ${scenes.length - bad.length}/${scenes.length} shots ready`);
  process.exit(bad.length ? 1 : 0);
}

const blender = process.env.BLENDER ?? ['/Applications/Blender.app/Contents/MacOS/Blender'].find((p) => fs.existsSync(p)) ?? 'blender';
const texDir = path.join(root, 'out/cards-blender/textures');
fs.mkdirSync(texDir, {recursive: true});
fs.mkdirSync(path.join(root, 'out/logs'), {recursive: true});

/** Draws missing SVG textures with Chrome and fills `file` of every texture. */
const rasterise = async (spec) => {
  const need = [];
  for (const [k, t] of Object.entries(spec.textures)) {
    if (!t.src.startsWith('data:')) {t.file = path.join(root, 'public', t.src); continue;}
    t.file = path.join(texDir, `${k}.png`);
    if (!fs.existsSync(t.file)) need.push({k, src: t.src, ...texCover(t.src)});
  }
  if (need.length) {
    const {bundleTemp} = await import('./bundle-temp.mjs');
    const {openBrowser, selectComposition} = await import('@remotion/renderer');
    const {renderStills} = await import('./stills.mjs');
    const serveUrl = await bundleTemp({entryPoint: path.join(root, 'scripts/cards-blender/textures.tsx')});
    const browser = await openBrowser('chrome', {});
    try {
      for (let i = 0; i < need.length; i += 40) {
        const part = need.slice(i, i + 40), inputProps = {textures: part.map(({src, w, h}) => ({src, w, h}))};
        const composition = await selectComposition({serveUrl, id: 'CARDS-TEX', inputProps, puppeteerInstance: browser});
        await renderStills({serveUrl, composition, inputProps, puppeteerInstance: browser, timeoutInMilliseconds: 180000, concurrency: 4, frames: part.map((_, j) => j), outputFor: (f) => path.join(texDir, `${part[f].k}.png`)});
      }
    } finally {await browser.close({silent: true});}
  }
  for (const t of Object.values(spec.textures)) delete t.src;
};

const runBlender = (spec, shot, dir) => {
  fs.mkdirSync(dir, {recursive: true});
  const json = path.join(dir, 'spec.json'), log = path.join(root, `out/logs/cards-blender-${shot}.log`);
  fs.writeFileSync(json, JSON.stringify({...spec, blend: spec.blend && path.join(root, spec.blend)}));
  const fd = fs.openSync(log, 'w'), t = Date.now();
  const r = spawnSync(blender, ['-b', '--factory-startup', '--python-exit-code', '1', '--python', path.join(root, 'scripts/cards-blender/render.py'), '--', json, dir, `--scale=${quality.scale}`, `--samples=${quality.samples}`], {stdio: ['ignore', fd, fd]});
  fs.closeSync(fd);
  if (r.status !== 0) die(`Blender failed on ${shot} (exit ${r.status ?? r.signal}): ${log}`);
  return (Date.now() - t) / 1000;
};

for (const s of scenes) {
  const shot = s.cards3d.id;
  if (typeof opt.stills === 'string') {
    const frames = opt.stills.split(',').map(Number), spec = specOf(s, frames);
    const out = path.resolve(opt.out ?? `out/cards-blender/${id}/stills`), dir = path.join(out, `.${shot}`);
    fs.rmSync(dir, {recursive: true, force: true});
    await rasterise(spec);
    const sec = runBlender(spec, shot, dir);
    frames.forEach((f, n) => fs.renameSync(path.join(dir, `f_${String(n).padStart(5, '0')}.png`), path.join(out, `${shot}_f${f}.png`)));
    fs.rmSync(dir, {recursive: true, force: true});
    console.log(`${shot}: ${frames.length} stills in ${path.relative(root, out)} (${sec.toFixed(1)} s)`);
    continue;
  }
  const spec = specOf(s), key = digest(spec), count = spec.frames.length, had = state(s, key);
  if (had === 'ok' || (had === 'draft' && opt.draft)) {console.log(`${shot}: unchanged`); continue;}
  const dir = path.join(root, 'out/cards-blender', id, `${shot}-${key}-${quality.scale}-${quality.samples}`);
  await rasterise(spec);
  const sec = runBlender(spec, shot, dir), mp4 = path.join(root, 'public', s.cardsVideo);
  fs.mkdirSync(path.dirname(mp4), {recursive: true});
  // 4:4:4: Remotion's frame extraction shifts 4:2:0 by 2-3 levels (38.5 dB against 49.5 dB, 25 Nov 2026).
  const ff = spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(fps), '-i', path.join(dir, 'f_%05d.png'), '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709', '-c:v', 'libx264', '-crf', '8', '-preset', 'medium', '-g', '15',
    '-pix_fmt', 'yuv444p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-metadata', `comment=${JSON.stringify({shot, key, frames: count, ...quality})}`, mp4], {encoding: 'utf8'});
  if (ff.status !== 0) die(`ffmpeg failed on ${shot}: ${ff.stderr}`);
  fs.rmSync(dir, {recursive: true, force: true});
  console.log(`${shot}: ${count} frames, ${sec.toFixed(0)} s in Blender (${(sec / count).toFixed(2)} s a frame), ${s.cardsVideo}`);
}
