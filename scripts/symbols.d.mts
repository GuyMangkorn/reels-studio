export type SymbolRow = {name: string; kind: string; from: number; to: number; exported: boolean};
export type KeyRow = {name: string; from: number; to: number};
export function codeSymbols(text: string, fileName?: string): {symbols: SymbolRow[]};
export function keysOf(text: string, name: string, fileName?: string): KeyRow[] | null;
export function markdownSymbols(text: string): SymbolRow[];
export function pythonSymbols(text: string): SymbolRow[];
export function symbolsOf(file: string, text: string): SymbolRow[] | null;
