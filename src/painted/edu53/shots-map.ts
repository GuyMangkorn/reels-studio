// EDU-EP53-SHORT: the one lookup from shot ID to its builder (H1, H2, E1), shared by the QA entry (shots-index.tsx, which calls
// registerRoot and so cannot be imported by the episode) and the episode overlay (src/videos/edu-ep53/chrome.tsx).
import {h1Shots} from './shots-h1';
import {h2Shots} from './shots-h2';
import {e1Shots} from './shots-e1';
import type {Shot53, ShotFn} from './shots53';

export const shotFn = (id: Shot53): ShotFn | undefined => h1Shots[id] ?? h2Shots[id] ?? e1Shots[id];
