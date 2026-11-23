#!/usr/bin/env node
// Start pack: one small index of an episode's files, so a fresh role run reads it instead of
// re-finding the same files with greps (measured 16-23 Nov 2026: half of Film and Boss calls were lookups).
//
//   node scripts/start-pack.mjs <record dir> <source dir|file>... [--out FILE] [--stdout]
//   e.g. node scripts/start-pack.mjs scripts/edu-series/ep38/short src/painted/edu38
//
// Writes <record dir>/start-pack.md: every record document's headings and every source file's
// exported symbols with line ranges, the modules the sources import from outside their folder,
// and the episode's tests. Rerun after files change; then read a range with sed -n '<from>,<to>p'.
import {execFileSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {symbolsOf} from './symbols.mjs';

const range = (s) => (s.from === s.to ? `${s.from}` : `${s.from}-${s.to}`);
const rel = (p) => path.relative(process.cwd(), p) || '.';
const lineCount = (text) => text.split('\n').length;

const walk = (dir, depth = 2) => {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isFile()) out.push(p);
    else if (st.isDirectory() && depth > 0 && !name.startsWith('.')) out.push(...walk(p, depth - 1));
  }
  return out;
};

// A heading keeps its ID: "B01-SH01 — the trade (hook)" -> "B01-SH01".
const shortName = (name) => name.split(/ [—–:-] /)[0].slice(0, 48);

const recordLines = (dir, self) => {
  const docs = [];
  const other = [];
  for (const file of walk(dir)) {
    if (path.resolve(file) === self) continue;
    const name = path.relative(dir, file);
    if (path.extname(file) !== '.md') {
      other.push(name);
      continue;
    }
    const text = readFileSync(file, 'utf8');
    const heads = (symbolsOf(file, text) ?? []).filter((s) => s.kind !== 'h1');
    const parts = heads.map((s) => `${shortName(s.name)} ${range(s)}`);
    docs.push(`- \`${name}\` (${lineCount(text)})${parts.length ? `: ${parts.join(' · ')}` : ''}`);
  }
  if (other.length) docs.push(`- Other files: ${other.map((n) => `\`${n}\``).join(', ')}`);
  return docs;
};

const IMPORT = /import\s+(?:type\s+)?(?:[\w$]+\s*,\s*)?\{([^}]+)\}\s+from\s+['"](\.[^'"]+)['"]/g;

const sourceLines = (targets) => {
  const lines = [];
  const outside = new Map();
  const roots = targets.map((t) => path.resolve(t));
  const inside = (p) => roots.some((r) => p === r || p.startsWith(r + path.sep));
  for (const target of targets) {
    const files = statSync(target).isDirectory() ? walk(target, 1) : [target];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      const syms = symbolsOf(file, text);
      if (!syms) continue;
      const shown = syms.filter((s) => s.exported !== false);
      const local = syms.length - shown.length;
      const parts = shown.map((s) => `${s.name} ${range(s)}`);
      if (local) parts.push(`+${local} local`);
      lines.push(`- \`${rel(file)}\` (${lineCount(text)})${parts.length ? `: ${parts.join(' · ')}` : ''}`);
      for (const m of text.matchAll(IMPORT)) {
        const from = path.resolve(path.dirname(file), m[2]);
        if (inside(from)) continue;
        const names = outside.get(from) ?? new Set();
        for (const n of m[1].split(',')) {
          const id = n.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0];
          if (id) names.add(id);
        }
        outside.set(from, names);
      }
    }
  }
  const imports = [...outside.keys()].sort().map((from) => {
    const file = ['.ts', '.tsx', '/index.ts', ''].map((e) => from + e).find((p) => existsSync(p) && statSync(p).isFile());
    return `- \`${rel(file ?? from)}\`: ${[...outside.get(from)].sort().join(', ')}`;
  });
  return {lines, imports};
};

const testLines = (targets, testsDir = 'tests') => {
  if (!existsSync(testsDir)) return [];
  const keys = targets.map((t) => path.basename(t).replace(/\.\w+$/, '').toLowerCase());
  return readdirSync(testsDir)
    .filter((n) => keys.some((k) => n.toLowerCase().startsWith(k)))
    .sort()
    .map((n) => `\`${path.join(testsDir, n)}\``);
};

const revision = () => {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], {encoding: 'utf8'}).trim();
  } catch {
    return 'unknown';
  }
};

export const buildPack = (recordDir, targets, {self = '', rev = revision()} = {}) => {
  const {lines, imports} = sourceLines(targets);
  const tests = testLines(targets);
  const cmd = `node scripts/start-pack.mjs ${[recordDir, ...targets].map(rel).join(' ')}`;
  return [
    `# Start pack: ${rel(recordDir)}`,
    '',
    `> Generated at revision ${rev} by \`${cmd}\`. An index, not a rule document: names are followed by line ranges, so read one range with \`sed -n '<from>,<to>p' <file>\` instead of searching. Rerun the command when a range no longer matches.`,
    '',
    `## Record: ${rel(recordDir)}`,
    '',
    ...recordLines(recordDir, self),
    '',
    '## Source (exported symbols)',
    '',
    ...lines,
    '',
    '## Imported from outside the source folders',
    '',
    ...(imports.length ? imports : ['- none']),
    '',
    '## Tests',
    '',
    tests.length ? `- ${tests.join(', ')}` : '- none',
    '',
  ].join('\n');
};

const main = () => {
  const args = process.argv.slice(2);
  const flag = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? (args.splice(i, 1), true) : false;
  };
  const opt = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  const stdout = flag('--stdout');
  const out = opt('--out');
  const [recordDir, ...targets] = args;
  if (!recordDir || targets.length === 0) {
    console.error('usage: node scripts/start-pack.mjs <record dir> <source dir|file>... [--out FILE] [--stdout]');
    process.exit(2);
  }
  const file = out ?? path.join(recordDir, 'start-pack.md');
  const text = buildPack(recordDir, targets, {self: path.resolve(file)});
  if (stdout) {
    process.stdout.write(text);
    return;
  }
  writeFileSync(file, text);
  console.log(`${rel(file)}  ${lineCount(text)} lines  ${(Buffer.byteLength(text) / 1024).toFixed(1)} KB`);
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
