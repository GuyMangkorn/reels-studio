export type Block = {name: string; kind: string; from: number; to: number; text: string};
export type NoteHit = {line: number; head: string; text: string};
export const SHOT_RE: RegExp;
export function shotBlocks(text: string, file?: string): Map<string, Block>;
export function batchShots(text: string, batch: string): string[] | null;
export function kitMentions(text: string): Set<string>;
export function buildNames(blockText: string): Set<string>;
export function noteLines(file: string, text: string, shot: string): NoteHit[];
export function buildPacket(opts: {episode: string; targets: string[]; deliverable?: string; src?: string}): {
  text: string;
  shots: string[];
  missing: string[];
};
