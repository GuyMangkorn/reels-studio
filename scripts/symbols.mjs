#!/usr/bin/env node
// Symbol index: where things are inside a file, so one call replaces a run of greps.
//
//   node scripts/symbols.mjs <file>...            top-level symbols with line ranges
//   node scripts/symbols.mjs <file> --keys NAME   first-level keys of the object or array NAME
//   node scripts/symbols.mjs <file> --match RE    only symbols whose name matches RE
//   node scripts/symbols.mjs <file|dir> --show A,B  the source of symbols A and B, numbered (a dir: every file in it)
//   node scripts/symbols.mjs <dir>                one line per file: lines, symbol count, header comment
//
// .ts/.tsx/.mjs/.js are parsed with the TypeScript compiler; .md lists headings (to ###);
// .py lists top-level def/class. Nothing is stored, so the index cannot go stale.
// Then read the range you need: sed -n '<from>,<to>p' <file>.
import {readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const CODE = new Set(['.ts', '.tsx', '.mjs', '.js', '.jsx']);

const kindOf = (node) => {
  if (ts.isFunctionDeclaration(node)) return 'function';
  if (ts.isClassDeclaration(node)) return 'class';
  if (ts.isInterfaceDeclaration(node)) return 'interface';
  if (ts.isTypeAliasDeclaration(node)) return 'type';
  if (ts.isEnumDeclaration(node)) return 'enum';
  return null;
};

const initKind = (init) => {
  if (!init) return 'const';
  let e = init;
  while (ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isParenthesizedExpression(e)) e = e.expression;
  if (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) return 'function';
  if (ts.isObjectLiteralExpression(e)) return `object(${e.properties.length})`;
  if (ts.isArrayLiteralExpression(e)) return `array(${e.elements.length})`;
  return 'const';
};

const unwrap = (init) => {
  let e = init;
  while (e && (ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isParenthesizedExpression(e))) e = e.expression;
  return e;
};

/** Top-level symbols of a TS/JS source: {name, kind, from, to, exported, node}. */
export const codeSymbols = (text, fileName = 'x.tsx') => {
  const sf = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
  const line = (pos) => sf.getLineAndCharacterOfPosition(pos).line + 1;
  const out = [];
  for (const node of sf.statements) {
    const exported = !!node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    const span = {from: line(node.getStart(sf)), to: line(node.getEnd()), exported};
    const kind = kindOf(node);
    if (kind && node.name) {
      out.push({name: node.name.text, kind, ...span, node});
    } else if (ts.isVariableStatement(node)) {
      for (const d of node.declarationList.declarations) {
        if (!ts.isIdentifier(d.name)) continue;
        out.push({name: d.name.text, kind: initKind(d.initializer), ...span, node: d.initializer});
      }
    } else if (ts.isExportAssignment(node)) {
      out.push({name: 'default', kind: initKind(node.expression), ...span, exported: true, node: node.expression});
    }
  }
  return {symbols: out, sf};
};

/** First-level keys (or array items) of the object/array symbol `name`. */
export const keysOf = (text, name, fileName = 'x.tsx') => {
  const {symbols, sf} = codeSymbols(text, fileName);
  const sym = symbols.find((s) => s.name === name);
  const e = sym && unwrap(sym.node);
  if (!e) return null;
  const line = (pos) => sf.getLineAndCharacterOfPosition(pos).line + 1;
  const row = (label, n) => ({name: label, from: line(n.getStart(sf)), to: line(n.getEnd())});
  if (ts.isObjectLiteralExpression(e)) {
    return e.properties.map((p) => row(p.name ? p.name.getText(sf).replace(/^['"]|['"]$/g, '') : p.getText(sf).slice(0, 40), p));
  }
  if (ts.isArrayLiteralExpression(e)) {
    return e.elements.map((el, i) => {
      const o = unwrap(el);
      const idProp =
        ts.isObjectLiteralExpression(o) &&
        o.properties.find((p) => p.name && ['id', 'name', 'key'].includes(p.name.getText(sf)));
      const label = idProp?.initializer ? idProp.initializer.getText(sf).replace(/^['"`]|['"`]$/g, '') : `[${i}]`;
      return row(label, el);
    });
  }
  return null;
};

/** Markdown headings to level 3, each spanning to the next heading of the same or higher level. */
export const markdownSymbols = (text) => {
  const lines = text.split('\n');
  const heads = [];
  let fence = false;
  lines.forEach((l, i) => {
    if (/^(```|~~~)/.test(l)) fence = !fence;
    const m = !fence && /^(#{1,3}) +(.+?)\s*$/.exec(l);
    if (m) heads.push({level: m[1].length, name: m[2].replace(/<a id="[^"]*"><\/a>/g, '').trim(), from: i + 1});
  });
  return heads.map((h, i) => {
    const next = heads.slice(i + 1).find((n) => n.level <= h.level);
    return {name: h.name, kind: 'h' + h.level, from: h.from, to: next ? next.from - 1 : lines.length, exported: true};
  });
};

/** Top-level Python def/class, each spanning to the line before the next one. */
export const pythonSymbols = (text) => {
  const lines = text.split('\n');
  const tops = [];
  lines.forEach((l, i) => {
    const m = /^(?:async )?(def|class) +(\w+)/.exec(l);
    if (m) tops.push({kind: m[1], name: m[2], from: i + 1});
  });
  return tops.map((t, i) => ({...t, to: (tops[i + 1]?.from ?? lines.length + 1) - 1, exported: true}));
};

export const symbolsOf = (file, text) => {
  const ext = path.extname(file);
  if (CODE.has(ext)) return codeSymbols(text, file).symbols;
  if (ext === '.md') return markdownSymbols(text);
  if (ext === '.py') return pythonSymbols(text);
  return null;
};

const SHOW_CAP = 80;

/** Source of the named symbols in one file, numbered, at most SHOW_CAP lines each (AGENTS.md CB01 range cap). */
export const showSymbols = (file, text, names) => {
  const syms = symbolsOf(file, text) ?? [];
  const lines = text.split('\n');
  const out = [];
  for (const s of syms) {
    if (!names.includes(s.name)) continue;
    const to = Math.min(s.to, s.from + SHOW_CAP - 1);
    out.push(`${file}:${s.from}-${s.to}  ${s.kind ?? ''} ${s.name}`);
    for (let i = s.from; i <= to; i++) out.push(`${String(i).padStart(5)}  ${lines[i - 1]}`);
    if (to < s.to) out.push(`  ... ${s.to - to} more lines: sed -n '${to + 1},${s.to}p' ${file}`);
  }
  return out;
};

const range = (s) => (s.from === s.to ? `${s.from}` : `${s.from}-${s.to}`);
const fmt = (s) => `  ${range(s).padEnd(11)}${(s.kind ?? '').padEnd(12)}${s.name}${s.exported === false ? '  (local)' : ''}`;

const headerComment = (text) => {
  for (const l of text.split('\n').slice(0, 12)) {
    const m = /^\s*(?:\/\/+|\/\*\*?|\*|#(?!!))\s*(\S.*?)\s*(?:\*\/)?$/.exec(l);
    if (m && !/^(eslint|@ts-|test-scope|!\/)/.test(m[1])) return m[1].slice(0, 110);
  }
  return '';
};

const main = () => {
  const args = process.argv.slice(2);
  const opt = (flag) => {
    const i = args.indexOf(flag);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  const keys = opt('--keys');
  const match = opt('--match');
  const show = opt('--show');
  if (args.length === 0) {
    console.error('usage: node scripts/symbols.mjs <file|dir>... [--keys NAME] [--match RE] [--show NAME[,NAME]]');
    process.exit(2);
  }
  if (show) {
    const names = show.split(',').map((n) => n.trim()).filter(Boolean);
    const found = new Set();
    for (const target of args) {
      const files = statSync(target).isDirectory()
        ? readdirSync(target).sort().map((n) => path.join(target, n)).filter((f) => statSync(f).isFile())
        : [target];
      for (const file of files) {
        const rows = showSymbols(file, readFileSync(file, 'utf8'), names);
        for (const r of rows) {
          const m = /^\S+:\d+-\d+ +\S* (\S+)$/.exec(r);
          if (m) found.add(m[1]);
          console.log(r);
        }
      }
    }
    const missing = names.filter((n) => !found.has(n));
    if (missing.length) {
      console.log(`not found: ${missing.join(', ')}`);
      process.exitCode = 1;
    }
    return;
  }
  for (const target of args) {
    if (statSync(target).isDirectory()) {
      console.log(`${target}/`);
      for (const name of readdirSync(target).sort()) {
        const file = path.join(target, name);
        if (!statSync(file).isFile()) continue;
        const text = readFileSync(file, 'utf8');
        const syms = symbolsOf(file, text);
        if (!syms) continue;
        const n = `${text.split('\n').length}`.padStart(5);
        console.log(`  ${name.padEnd(30)}${n} lines ${`${syms.length}`.padStart(4)} symbols  ${headerComment(text)}`);
      }
      continue;
    }
    const text = readFileSync(target, 'utf8');
    console.log(`${target}  ${text.split('\n').length} lines`);
    if (keys) {
      const rows = keysOf(text, keys, target);
      if (!rows) {
        console.log(`  no object or array named ${keys}`);
        process.exitCode = 1;
        continue;
      }
      for (const r of rows) console.log(fmt({...r, kind: keys}));
      continue;
    }
    const syms = symbolsOf(target, text);
    if (!syms) {
      console.log('  unsupported file type');
      continue;
    }
    const re = match ? new RegExp(match, 'i') : null;
    for (const s of syms) if (!re || re.test(s.name)) console.log(fmt(s));
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
