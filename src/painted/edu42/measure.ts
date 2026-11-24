// Measured numbers per EDU-EP42 W3 still (head px, picture rows of faces, props), filled while painting; printed by
// scripts/edu-series/ep42/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
