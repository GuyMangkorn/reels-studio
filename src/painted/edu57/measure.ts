// Measured numbers per EDU-EP57 W3.1 look frame (figure leads, head rows, prop rows), filled while painting; printed by
// scripts/edu-series/ep57/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
