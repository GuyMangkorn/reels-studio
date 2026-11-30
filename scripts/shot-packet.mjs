#!/usr/bin/env node
// Shot packet: everything a Film or Boss run needs about named shots, in one print, so the run
// starts working instead of re-finding the same lines (usage review EP49-EP54, 30 Nov 2026: Film and
// Boss Opus runs made about 40 grep/sed lookups for 1-2 edits; storyboard, cast and build notes led).
//
//   node scripts/shot-packet.mjs <episode> <SHOT|BATCH>... [--deliverable short] [--src DIR] [--out FILE]
//   e.g. node scripts/shot-packet.mjs ep53 B03-SH05 B04-SH01
//        node scripts/shot-packet.mjs scripts/edu-series/ep53 H1 --out out/packets/ep53-h1.md
//
// <episode> is an episode folder or a bare id (ep53, found under scripts/*/). A BATCH is the first
// cell of a row in the storyboard's "Boss batches" table (H1, E1, ...). Prints Markdown:
//   1. the files read, with their last commit;
//   2. the storyboard's "Cast and continuity" section;
//   3. each shot block in full;
//   4. kit IDs named there (PEOPLE, WARDROBE, POSES, MOTIONS, ANIMALS) with file:line ranges;
//   5. backticked source names from the Build lines resolved to file:line ranges;
//   6. where each shot ID appears in the episode source;
//   7. build-notes and fixlist lines that name each shot, newest section first, with file:line.
// Nothing is stored: rerun after files change. Read more with sed -n '<from>,<to>p' <file>.
import {execFileSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync} from 'node:fs';
import {noteFiles, readBoard} from './episode-files.mjs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {keysOf, symbolsOf} from './symbols.mjs';

export const SHOT_RE = /\b[A-Z]\d{2}-SH\d{2}\b/g;
const IS_SHOT = /^[A-Z]\d{2}-SH\d{2}$/;
const KIT = [
  ['PEOPLE', 'src/painted/kit/people.ts'],
  ['WARDROBE', 'src/painted/kit/wardrobe.ts'],
  ['POSES', 'src/painted/kit/poses.ts'],
  ['MOTIONS', 'src/painted/kit/motions.ts'],
  ['ANIMALS', 'src/painted/kit/animals.ts'],
];
const NOTE_LINE_MAX = 300;
const NOTES_PER_SHOT = 8;

const range = (s) => (s.from === s.to ? `${s.from}` : `${s.from}-${s.to}`);
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

/** Markdown sections ({name, kind, from, to}) of a document, 1-based inclusive lines. */
const sections = (file, text) => symbolsOf(file, text) ?? [];
const slice = (lines, s) => lines.slice(s.from - 1, s.to).join('\n').trimEnd();

/** The h3 shot blocks of a storyboard, keyed by shot ID. */
export const shotBlocks = (text, file = 'storyboard.md') => {
  const out = new Map();
  const lines = text.split('\n');
  for (const s of sections(file, text)) {
    const id = s.kind === 'h3' && /^([A-Z]\d{2}-SH\d{2})\b/.exec(s.name)?.[1];
    if (id && !out.has(id)) out.set(id, {...s, text: slice(lines, s)});
  }
  return out;
};

/** Shot IDs of a batch row ("| H1 hard | boss | B01-SH01, ... |") in the storyboard. */
export const batchShots = (text, batch) => {
  const row = text.split('\n').find((l) => new RegExp(`^\\|\\s*${batch}\\b`, 'i').test(l));
  if (!row) return null;
  const cells = row.split('|');
  return [...new Set((cells[3] ?? row).match(SHOT_RE) ?? [])];
};

/** Kit IDs written in backticks, split on "+" and ",": `woman-bob + kitchen-apron, P31` -> ids. */
export const kitMentions = (text) => {
  const ids = new Set();
  for (const [, inner] of text.matchAll(/`([^`]+)`/g)) {
    for (const part of inner.split(/[+,]/)) {
      const id = part.trim().split(/\s/)[0];
      if (/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$|^P\d{2}$/.test(id)) ids.add(id);
    }
  }
  return ids;
};

/** Backticked names in the Build lines: files (set-taxi.ts) and identifiers (nonRig). */
export const buildNames = (blockText) => {
  const names = new Set();
  for (const line of blockText.split('\n').filter((l) => /^\s*- \*\*Build:\*\*/.test(l))) {
    const tail = line.replace(/^.*?Start from:/, '');
    for (const [, inner] of tail.matchAll(/`([^`]+)`/g)) {
      for (let tok of inner.split(/[\s,()]+/)) {
        if (!/\.(tsx?|mjs)$/.test(tok)) tok = tok.split('.')[0];
        // files, and code names (camelCase, PascalCase, UPPER_CASE); plain words are prose, not symbols
        if (/^[\w./-]+\.(tsx?|mjs)$/.test(tok) || (/^[A-Za-z_]\w{2,}$/.test(tok) && /[A-Z_]/.test(tok))) names.add(tok);
      }
    }
    for (const [, inner] of tail.matchAll(/\(([^)`]*`[^)]*)\)/g)) {
      for (const [, id] of inner.matchAll(/`([A-Za-z_]\w{2,})`/g)) if (/[A-Z_]/.test(id)) names.add(id);
    }
  }
  return names;
};

/** Lines of a notes document that name a shot, with the heading they sit under; newest section first. */
export const noteLines = (file, text, shot) => {
  const lines = text.split('\n');
  const heads = sections(file, text).filter((s) => s.kind === 'h2' || s.kind === 'h1');
  const hits = [];
  lines.forEach((l, i) => {
    if (!l.includes(shot) || /^#/.test(l)) return;
    const head = [...heads].reverse().find((h) => h.from <= i + 1);
    hits.push({line: i + 1, head: head?.name ?? '', text: clip(l.trim(), NOTE_LINE_MAX)});
  });
  return hits.reverse();
};

const walk = (dir, depth = 3) => {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isFile()) out.push(p);
    else if (st.isDirectory() && depth > 0 && !name.startsWith('.')) out.push(...walk(p, depth - 1));
  }
  return out;
};

const lastCommit = (file) => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%h %cs', '--', file], {encoding: 'utf8'}).trim() || 'uncommitted';
  } catch {
    return 'unknown';
  }
};

const findEpisode = (arg) => {
  if (existsSync(arg) && statSync(arg).isDirectory()) return arg;
  for (const series of readdirSync('scripts')) {
    const p = path.join('scripts', series, arg);
    if (existsSync(p) && statSync(p).isDirectory()) return p;
  }
  throw new Error(`episode not found: ${arg} (give a folder or an id under scripts/*/)`);
};

const findDeliverable = (ep, name) => {
  if (name) return path.join(ep, name);
  const subs = readdirSync(ep).filter((d) => existsSync(path.join(ep, d, 'storyboard.md')));
  if (existsSync(path.join(ep, 'storyboard.md'))) return ep;
  if (subs.length === 1) return path.join(ep, subs[0]);
  throw new Error(`pick a deliverable with --deliverable (${subs.join(', ') || 'no storyboard.md found'})`);
};

export const buildPacket = ({episode, targets, deliverable, src}) => {
  const ep = findEpisode(episode);
  const deliv = findDeliverable(ep, deliverable);
  // storyboard.md plus shots/<SHOT>.md in the split layout (scripts/episode-files.mjs)
  const {boardFile, board, blocks} = readBoard(deliv);
  const boardLines = board.split('\n');
  const num = /ep(\d+)/.exec(ep)?.[1];
  const srcDir = src ?? (num && existsSync(`src/painted/edu${num}`) ? `src/painted/edu${num}` : null);

  const shots = [];
  const missing = [];
  for (const t of targets) {
    if (IS_SHOT.test(t)) {
      if (blocks.has(t)) shots.push(t);
      else missing.push(t);
    } else {
      const b = batchShots(board, t);
      if (b?.length) shots.push(...b.filter((s) => blocks.has(s)));
      else missing.push(t);
    }
  }
  const uniq = [...new Set(shots)];
  if (!uniq.length) throw new Error(`no shot blocks found for ${targets.join(' ')} in ${boardFile}`);

  const notes = [
    ...noteFiles(ep).reverse(), // newest pass first in the split layout
    path.join(ep, 'fixlist.md'),
    path.join(deliv, 'fixlist.md'),
  ].filter((f, i, a) => existsSync(f) && a.indexOf(f) === i);
  const srcFiles = srcDir ? walk(srcDir).filter((f) => /\.(tsx?|mjs)$/.test(f)) : [];

  const out = [];
  out.push(`# Shot packet: ${path.basename(ep).toUpperCase()} ${uniq.join(', ')}`);
  out.push('');
  out.push(`Generated by \`node scripts/shot-packet.mjs ${episode} ${targets.join(' ')}\`. Read more with \`sed -n '<from>,<to>p' <file>\`.`);
  if (missing.length) out.push(`\n**Not found:** ${missing.join(', ')}`);
  out.push('\n## Files');
  const shotFiles = [...new Set(uniq.map((id) => blocks.get(id).file))].filter((f) => f !== boardFile);
  // notes files listed only when they name a target shot (a split episode has one file per pass)
  const named = notes.filter((f) => uniq.some((id) => readFileSync(f, 'utf8').includes(id)));
  for (const f of [boardFile, ...shotFiles, ...named]) out.push(`- ${f} (${lastCommit(f)})`);
  if (srcDir) out.push(`- ${srcDir}/ (${lastCommit(srcDir)})`);

  const cast = sections(boardFile, board).find((s) => s.kind === 'h2' && /^Cast\b/i.test(s.name));
  if (cast) {
    out.push(`\n## ${cast.name} (${boardFile}:${range(cast)})\n`);
    out.push(slice(boardLines, cast).split('\n').slice(1).join('\n').trim());
  }

  out.push('\n## Shot blocks');
  for (const id of uniq) {
    const b = blocks.get(id);
    out.push(`\n<!-- ${b.file}:${range(b)} -->`);
    out.push(b.text);
  }

  const castText = (cast ? slice(boardLines, cast) : '') + '\n' + uniq.map((id) => blocks.get(id).text).join('\n');
  const ids = kitMentions(castText);
  const kitRows = [];
  for (const [reg, file] of KIT) {
    if (!existsSync(file)) continue;
    const keys = keysOf(readFileSync(file, 'utf8'), reg, file) ?? [];
    for (const k of keys) if (ids.has(k.name)) kitRows.push(`- \`${k.name}\` ${reg} ${file}:${range(k)}`);
  }
  const poseIds = [...ids].filter((i) => /^P\d{2}$/.test(i));
  if (poseIds.length) kitRows.push(`- poses ${poseIds.join(', ')}: .claude/skills/anatomy-check/references/proportions.md#cp-p-pose-sheet`);
  const newLooks = [...castText.matchAll(/new: ([^`;,)=]+)/g)].map((m) => m[1].trim());
  if (newLooks.length) kitRows.push(`- new (not in the kit): ${[...new Set(newLooks)].join('; ')}`);
  if (kitRows.length) out.push('\n## Kit entries\n', ...kitRows);

  const wanted = new Set(uniq.flatMap((id) => [...buildNames(blocks.get(id).text)]));
  if (wanted.size) {
    const symRows = [];
    const found = new Set();
    const pool = [...srcFiles, ...walk('src/painted/kit', 1).filter((f) => /\.(tsx?|mjs)$/.test(f))];
    for (const f of pool) {
      const base = path.basename(f);
      const hits = [...wanted].filter((w) => w === base || w === f || f.endsWith('/' + w));
      if (hits.length && !hits.every((w) => found.has(w))) symRows.push(`- \`${hits[0]}\` ${f}`);
      for (const w of hits) found.add(w);
      const text = readFileSync(f, 'utf8');
      if (![...wanted].some((w) => text.includes(w))) continue;
      for (const s of symbolsOf(f, text) ?? []) {
        if (wanted.has(s.name) && !found.has(s.name)) {
          symRows.push(`- \`${s.name}\` ${f}:${range(s)} (${s.kind})`);
          found.add(s.name);
        }
      }
    }
    for (const w of wanted) {
      const p = [w, path.join('src/painted', w), path.join('src', w)].find((c) => /\.(tsx?|mjs)$/.test(w) && existsSync(c));
      if (p && !found.has(w)) {
        symRows.push(`- \`${w}\` ${p}`);
        found.add(w);
      }
    }
    const notFound = [...wanted].filter((w) => !found.has(w));
    out.push('\n## Build start points\n', ...symRows);
    if (notFound.length) out.push(`- not resolved (grep these): ${notFound.join(', ')}`);
  }

  if (srcFiles.length) {
    const rows = [];
    for (const f of srcFiles) {
      readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
        for (const id of uniq) if (l.includes(`'${id}'`) || l.includes(`"${id}"`) || l.includes(`${id}:`)) rows.push([id, `${f}:${i + 1}`]);
      });
    }
    if (rows.length) {
      out.push('\n## Shot IDs in the source\n');
      for (const id of uniq) {
        const at = rows.filter((r) => r[0] === id).map((r) => r[1]);
        if (at.length) out.push(`- ${id}: ${at.slice(0, 6).join(', ')}${at.length > 6 ? ` (+${at.length - 6})` : ''}`);
      }
    }
  }

  if (notes.length) {
    out.push('\n## Notes naming these shots (newest first)');
    const texts = new Map(notes.map((f) => [f, readFileSync(f, 'utf8')]));
    const perShot = new Map(uniq.map((id) => [id, notes.flatMap((f) => noteLines(f, texts.get(f), id).map((h) => ({...h, file: f})))]));
    const count = new Map();
    for (const hits of perShot.values()) for (const h of hits) count.set(`${h.file}:${h.line}`, (count.get(`${h.file}:${h.line}`) ?? 0) + 1);
    const shared = (h) => uniq.length > 2 && count.get(`${h.file}:${h.line}`) >= 3;
    const sharedRows = new Map();
    for (const hits of perShot.values()) for (const h of hits.filter(shared)) sharedRows.set(`${h.file}:${h.line}`, h);
    if (sharedRows.size) {
      out.push('\n### Lines naming three or more of these shots\n');
      for (const h of [...sharedRows.values()].slice(0, NOTES_PER_SHOT * 2)) out.push(`- ${h.file}:${h.line} [${clip(h.head, 60)}] ${h.text}`);
    }
    for (const id of uniq) {
      const hits = perShot.get(id).filter((h) => !shared(h));
      if (!hits.length) continue;
      out.push(`\n### ${id}\n`);
      for (const h of hits.slice(0, NOTES_PER_SHOT)) out.push(`- ${h.file}:${h.line} [${clip(h.head, 60)}] ${h.text}`);
      if (hits.length > NOTES_PER_SHOT) out.push(`- (+${hits.length - NOTES_PER_SHOT} older lines: grep -rn '${id}' ${[...new Set(hits.map((h) => h.file.replace(/\/build-notes\/[^/]+$/, '/build-notes/')))].join(' ')})`);
    }
  }
  return {text: out.join('\n') + '\n', shots: uniq, missing};
};

const main = () => {
  const args = process.argv.slice(2);
  const opt = (flag) => {
    const i = args.indexOf(flag);
    if (i < 0) return undefined;
    const v = args[i + 1];
    args.splice(i, 2);
    return v;
  };
  const outFile = opt('--out');
  const deliverable = opt('--deliverable');
  const src = opt('--src');
  const [episode, ...targets] = args;
  if (!episode || !targets.length) {
    console.error('usage: node scripts/shot-packet.mjs <episode> <SHOT|BATCH>... [--deliverable D] [--src DIR] [--out FILE]');
    process.exit(2);
  }
  try {
    const {text, shots, missing} = buildPacket({episode, targets, deliverable, src});
    if (outFile) {
      mkdirSync(path.dirname(outFile), {recursive: true});
      writeFileSync(outFile, text);
      console.log(`${outFile}: ${shots.length} shots, ${(text.length / 1024).toFixed(1)} KB${missing.length ? `; not found: ${missing.join(', ')}` : ''}`);
    } else process.stdout.write(text);
  } catch (e) {
    console.error(`shot-packet: ${e.message}`);
    process.exit(1);
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
