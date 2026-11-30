export type ShotBlock = {id: string; file: string; from: number; to: number; text: string};
export const SHOT_HEAD: RegExp;
export function readBoard(deliv: string): {boardFile: string; board: string; blocks: Map<string, ShotBlock>};
export function noteFiles(ep: string): string[];
export function splitEpisode(ep: string, deliverable?: string): {shots: number; passes: number};
