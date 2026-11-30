#!/usr/bin/env node
// Episode files in two layouts (user, 30 Nov 2026: split the storyboard and the build notes so an agent reads one shot or one pass,
// not a 90-140K file). Readers use this module; both layouts stay readable, so delivered episodes are never migrated.
//
//   split layout (new episodes):  <deliverable>/storyboard.md        shared sections + "## Shot blocks" link list
//                                 <deliverable>/shots/<SHOT>.md      one "### <SHOT> — ..." block each
//                                 <episode>/build-notes/README.md    index: passes table, TL and DP sections
//                                 <episode>/build-notes/NN-<slug>.md one file per pass
//   single layout (older):        <deliverable>/storyboard.md with every shot block; <episode>/build-notes.md
//
//   node scripts/episode-files.mjs split <episode-dir> [--deliverable short]   convert a single-layout episode in place
//   node scripts/episode-files.mjs shots <deliverable-dir>                       list shot blocks: id, file, lines
import {existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const SHOT_HEAD = /^### ([A-Z]\d{2}-SH\d{2}[a-z]?)\b/;

/** Shot blocks of one text: id -> {file, from, to, text} (1-based lines, `to` inclusive). A block ends at the next h2 or h3. */
const blocksOf = (text, file, into) => {
  const lines = text.split('\n');
  let cur = null;
  const close = (end) => { if (cur) { cur.to = end; cur.text = lines.slice(cur.from - 1, end).join('\n'); into.set(cur.id, cur); cur = null; } };
  lines.forEach((l, i) => {
    const m = SHOT_HEAD.exec(l);
    if (m) { close(i); cur = {id: m[1], file, from: i + 1}; return; }
    if (/^#{2,3} /.test(l)) close(i);
  });
  close(lines.length);
  return into;
};

/** The storyboard of a deliverable dir in either layout: {boardFile, board, blocks}. */
export const readBoard = (deliv) => {
  const boardFile = path.join(deliv, 'storyboard.md');
  const board = existsSync(boardFile) ? readFileSync(boardFile, 'utf8') : '';
  const blocks = blocksOf(board, boardFile, new Map());
  const dir = path.join(deliv, 'shots');
  if (existsSync(dir)) {
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.md')).sort()) {
      const file = path.join(dir, f);
      blocksOf(readFileSync(file, 'utf8'), file, blocks);
    }
  }
  return {boardFile, board, blocks};
};

/** Build-note files of an episode dir, newest pass last: build-notes.md, or the build-notes/ index then its pass files. */
export const noteFiles = (ep) => {
  const out = [];
  if (existsSync(path.join(ep, 'build-notes.md'))) out.push(path.join(ep, 'build-notes.md'));
  const dir = path.join(ep, 'build-notes');
  if (existsSync(dir)) {
    const names = readdirSync(dir).filter((n) => n.endsWith('.md')).sort();
    for (const n of names.filter((x) => x === 'README.md')) out.push(path.join(dir, n));
    for (const n of names.filter((x) => x !== 'README.md')) out.push(path.join(dir, n));
  }
  return out;
};

const slug = (s) => s.toLowerCase().replace(/`/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'pass';

/** Convert a single-layout episode to the split layout. Returns a summary; writes files. */
export const splitEpisode = (ep, deliverable = 'short') => {
  const done = {shots: 0, passes: 0};
  const deliv = path.join(ep, deliverable);
  const boardFile = path.join(deliv, 'storyboard.md');
  if (existsSync(boardFile)) {
    const text = readFileSync(boardFile, 'utf8'), lines = text.split('\n');
    const blocks = [...blocksOf(text, boardFile, new Map()).values()].filter((b) => b.file === boardFile).sort((a, b) => a.from - b.from);
    if (blocks.length) {
      mkdirSync(path.join(deliv, 'shots'), {recursive: true});
      for (const b of blocks) writeFileSync(path.join(deliv, 'shots', `${b.id}.md`), b.text.replace(/\s+$/, '') + '\n');
      const list = blocks.map((b) => `- [${b.id}](shots/${b.id}.md) ${lines[b.from - 1].replace(SHOT_HEAD, '').replace(/^\s*[—-]\s*/, '— ')}`.trimEnd());
      const keep = lines.slice(0, blocks[0].from - 1).concat(list, [''], lines.slice(blocks.at(-1).to));
      writeFileSync(boardFile, keep.join('\n'));
      done.shots = blocks.length;
    }
  }
  const notes = path.join(ep, 'build-notes.md');
  if (existsSync(notes)) {
    const lines = readFileSync(notes, 'utf8').split('\n');
    const heads = lines.map((l, i) => (/^## /.test(l) ? i : -1)).filter((i) => i >= 0);
    const dir = path.join(ep, 'build-notes');
    mkdirSync(dir, {recursive: true});
    const index = ['# Build notes — ' + path.basename(ep).toUpperCase(), '', 'One file per pass; read this index, then only the passes you need ([contributing](../../../../docs/contributing.md#build-notes)).', '',
      '| # | Pass (role, date, revision) | File | Outcome |', '| --- | --- | --- | --- |'];
    const pre = lines.slice(0, heads[0] ?? lines.length).filter((l) => !/^# /.test(l)).join('\n').trim();
    heads.forEach((h, k) => {
      const end = heads[k + 1] ?? lines.length, title = lines[h].replace(/^## /, '');
      const name = `${String(k + 1).padStart(2, '0')}-${slug(title)}.md`;
      writeFileSync(path.join(dir, name), lines.slice(h, end).join('\n').replace(/\s+$/, '') + '\n');
      index.push(`| ${k + 1} | ${title.replace(/\|/g, '/')} | [${name}](${name}) | |`);
      done.passes++;
    });
    if (pre) index.push('', pre);
    writeFileSync(path.join(dir, 'README.md'), index.join('\n') + '\n');
    rmSync(notes);
  }
  return done;
};

const main = () => {
  const [cmd, target, ...rest] = process.argv.slice(2);
  const opt = (f) => { const i = rest.indexOf(f); return i >= 0 ? rest[i + 1] : undefined; };
  if (cmd === 'split' && target) {
    const r = splitEpisode(target, opt('--deliverable') ?? 'short');
    console.log(`${target}: ${r.shots} shot files, ${r.passes} pass files`);
  } else if (cmd === 'shots' && target) {
    for (const b of readBoard(target).blocks.values()) console.log(`${b.id}  ${b.file}:${b.from}-${b.to}`);
  } else {
    console.error('usage: node scripts/episode-files.mjs split <episode-dir> [--deliverable short] | shots <deliverable-dir>');
    process.exit(2);
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
