// EDU-EP67 W5.2 camera solve (Film, 2026-12-05, decisions E9-E11): grid-searches the B02-SH04, B03-SH01 and B04-SH01 cameras through the
// production projection (plate.tsx camAt, kit ycam camPoint, set.ts rider/nlY, macro.ts shoePt) and prints the best candidates with their
// framing numbers and an occlusion check (clog body, bristle band). Read-only: imports the modules, changes nothing.
//   node --import tsx scripts/edu-series/ep67/short/solve-w52-cams.ts [b02|b02r|b03|b04|chosen|check]   (TOP=n for more b04 rows)
// b02 = the R1 family behind the heel (0 valid: contact hidden), b02r = the reverse low lens; check = Boss's r5 numbers; chosen = E9-E11.
import {camPoint, camSpace, type YCam} from '../../../../src/painted/kit/ycam';
import type {V3} from '../../../../src/painted/kit/space';
import {camAt, ease, mix, sAt, type CamMark} from '../../../../src/painted/edu67/plate';
import {nlY, rider, FOOT_BACK, STEP_PITCH} from '../../../../src/painted/edu67/set';
import {shoePt, type Shoe} from '../../../../src/painted/edu67/macro';

const LEN = 0.28, SOLE = 0.026;
const halfW = (u: number) => u < 0.12 ? 0.03 + 0.07 * u : u < 0.7 ? 0.0384 + 0.0116 * ((u - 0.12) / 0.58) : u < 0.92 ? 0.05 - 0.016 * ((u - 0.7) / 0.22) : 0.034 * Math.sqrt(Math.max(0, (1 - u) / 0.08));
const topClog = (u: number) => u < 0.35 ? 0.06 : u < 0.6 ? 0.06 + 0.03 * ((u - 0.35) / 0.25) : 0.09 - 0.045 * ((u - 0.6) / 0.4) ** 1.4;
/** Point strictly inside a clog's body (shrunk 1 mm so a ray grazing the contact edge does not count). */
const inClog = (s: Shoe, p: V3) => {
  const yaw = s.yaw ?? 0, dx = p[0] - s.heel[0], dz = p[2] - s.heel[2], a = dx * Math.sin(yaw) - dz * Math.cos(yaw), w = dx * Math.cos(yaw) + dz * Math.sin(yaw), h = p[1] - s.heel[1];
  const u = a / LEN; if (u < 0 || u > 1 || h < 0.001) return false;
  const top = topClog(u); if (h > top - 0.001) return false;
  const k = h < SOLE ? 1 : Math.sqrt(Math.max(0, 1 - 0.55 * ((h - SOLE) / (top - SOLE)) ** 2));
  const bulge = s.squash && w > 0 ? 1 + 0.15 * s.squash * Math.max(0, 1 - h / 0.07) : 1;
  return Math.abs(w) < halfW(u) * k * bulge - 0.001;
};
/** Ray from the camera to p crosses the right bristle band (root x 0.502 at nl + 0.0685, tips x 0.444 at nl + 0.0519). */
const bandSide = (q: V3) => { const t = (q[0] - 0.444) / 0.058, hb = 0.0519 + t * 0.0166; return q[1] - nlY(q[2]) - hb; };
const occluded = (c: YCam, p: V3, shoes: Shoe[] = []) => {
  const o: V3 = [c.x, c.y, c.z]; let prev: number | null = null;
  for (let i = 1; i < 400; i++) {
    const t = i / 400, q: V3 = [mix(o[0], p[0], t), mix(o[1], p[1], t), mix(o[2], p[2], t)];
    if (shoes.some((s) => inClog(s, q))) return 'clog';
    if (q[0] >= 0.444 && q[0] <= 0.502 && t < 0.995) { const sd = bandSide(q); if (prev !== null && Math.sign(sd) !== Math.sign(prev)) return 'bristles'; prev = sd; } else prev = null;
  }
  return '';
};
const P = (c: YCam, v: V3) => camPoint(c, v);
const r0 = (n: number) => Math.round(n);
const mode = process.argv[2] ?? 'check';

// ------------------------------------------------------------------------------------------------ B02-SH04 (CAM-CREEP, rides, push 0.03)
const b02 = (M: CamMark, L: number) => {
  const c = camAt(M, M, 0, {push: 0.03 * (L / 22), ride: L / 60, near: 0.05}), r = rider(sAt(7.6, L), 0.44);
  const clog: Shoe = {kind: 'clog', heel: [0.4465, r[1], r[2] + FOOT_BACK], yaw: -0.04, squash: 1};
  const creep = Math.min(1, L / 14), edge = 0.006 - 0.003 * creep, zc = r[2] - 0.02, ty = r[1];
  const G = P(c, [0.5035, ty, zc]), E = P(c, [0.5035, ty + edge, zc]), root = P(c, [0.502, nlY(zc) + 0.055, zc]), tip = P(c, [0.444, nlY(zc) + 0.0519, zc]);
  const heel = P(c, shoePt(clog, 0, 0, 0.03)), toe = P(c, shoePt(clog, 1, 0, 0.02)), top = P(c, shoePt(clog, 0.5, 0, 0.09));
  const occ = occluded(c, [0.5035, ty + edge, zc], [clog]);
  // camera must float above the tread under it (step noses every 0.462 m along the incline at this ride phase)
  const sn = sAt(7.6, L) - FOOT_BACK / 0.866; let tY = -1;
  for (let k = -3; k <= 3; k++) { const s = sn + k * STEP_PITCH, zN = -1.2 - 0.866 * s; if (c.z <= zN && c.z > zN - 0.4) tY = 0.5 * s; }
  return {c, G, E, root, tip, heel, toe, top, occ, clear: c.y - tY, edgePx: G && E ? Math.hypot(G[0] - E[0], G[1] - E[1]) : 0};
};
if (mode === 'b02') {
  const out: {k: number; M: CamMark; s: string}[] = [];
  for (const x of [0.36, 0.40, 0.43, 0.46, 0.48]) for (const z of [-7.30, -7.40, -7.48, -7.55]) for (const dy of [0.04, 0.07, 0.10, 0.14, 0.18, 0.24])
    for (const yaw of [0, 5, 10, 15, 20, 25, 30]) for (const pitch of [-10, -15, -20, -25, -30, -35]) for (const f of [900, 1100, 1300]) {
      const M: CamMark = [x, 3.719 + dy, z, yaw, pitch, f, 760];
      const a = b02(M, 0), b = b02(M, 14);
      if (!a.G || !b.G || !a.E || !b.E || !a.root || !b.root || !a.tip || !b.tip || !a.heel || !a.toe || !a.top) continue;
      if (a.occ || b.occ || a.clear < 0.03 || b.clear < 0.03) continue;
      const inF = (q: number[]) => q[0] > 40 && q[0] < 1040 && q[1] > 60 && q[1] < 1060;
      if (![a.G, b.G, a.tip, b.tip, a.root, a.heel, a.toe, a.top].every(inF)) continue;
      const strip = Math.min(a.G[1] - a.root[1], b.G[1] - b.root[1]);
      const k = -Math.abs(b.G[1] - 900) - 0.5 * Math.abs(b.G[0] - 600) + 8 * Math.min(b.edgePx, 16) + 0.3 * Math.min(strip, 260);
      out.push({k, M, s: `G f0 ${r0(a.G[0])},${r0(a.G[1])} f14 ${r0(b.G[0])},${r0(b.G[1])} edge px ${a.edgePx.toFixed(1)}/${b.edgePx.toFixed(1)} root y ${r0(a.root[1])} tip ${r0(a.tip[0])},${r0(a.tip[1])} strip ${r0(strip)} heel ${r0(a.heel[0])},${r0(a.heel[1])} toe ${r0(a.toe[0])},${r0(a.toe[1])} top ${r0(a.top[1])} clear ${a.clear.toFixed(3)}`});
    }
  out.sort((p, q) => q.k - p.k);
  console.log(`B02 candidates ${out.length}`); for (const o of out.slice(0, 12)) console.log(JSON.stringify(o.M), r0(o.k), o.s);
}

// ------------------------------------------------------------------------------------------------ B03-SH01 (SEC-A, fixed, yaw 90 -> 84)
const zOf = (s: number) => -1.2 - 0.866 * s;
const b03 = (y: number, z: number, pitch: number, f: number, DY: number, back: number, dx: number) => {
  const A: CamMark = [0.05, y, z, 90, pitch, f, 760], B: CamMark = [0.05, y, z, 84, pitch, f, 760], cam = (L: number) => camAt(A, B, L / 111, {near: 0.05});
  const dotPt = (sn: number): V3 => [dx, 0.5 * sn + 0.002, zOf(sn) - back];
  const c = cam(80); let best = {z: 0, x: 1e9};
  for (let k = 0; k >= -20; k--) { const zz = k * 0.6, q = P(c, [0.503, nlY(zz) + DY, zz]); if (q && Math.abs(q[0] - 270) < Math.abs(best.x - 270)) best = {z: zz, x: q[0]}; }
  let lo = 0, hi = 12;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, q = P(c, dotPt(m)); if (!q) { lo = m; continue; } if (q[0] > best.x) lo = m; else hi = m; }
  const sn = (lo + hi) / 2, d = P(c, dotPt(sn)), sc = P(c, [0.503, nlY(best.z) + DY, best.z]);
  const occS = occluded(c, [0.503, nlY(best.z) + DY, best.z]), occD = occluded(c, dotPt(sn));
  // disc foreshortening: |view direction . up| at the dot
  const q = camSpace(c, dotPt(sn)), rr = Math.hypot(q.r, q.u, q.d), dv: V3 = [dotPt(sn)[0] - c.x, dotPt(sn)[1] - c.y, dotPt(sn)[2] - c.z];
  const ratio = Math.abs(dv[1]) / Math.hypot(...dv);
  const tipY = P(c, [0.444, nlY(best.z) + 0.0519, best.z]), gapY = P(c, [0.503, nlY(best.z), best.z]);
  const enter = [52, 90].map((L) => P(cam(L), dotPt(sn + (L - 80) / 60)));
  return {screwX: best.x, screwZ: best.z, sn80: sn, d, sc, occS, occD, ratio, tipY, gapY, enter, clearNl: y - nlY(z), rr};
};
if (mode === 'b03') {
  const out: {k: number; s: string}[] = [];
  for (const h of [0.10, 0.14, 0.18, 0.22, 0.26, 0.33]) for (const pitch of [-5, -10, -15, -20, -25]) for (const z of [-6.80, -6.90, -7.03, -7.15, -7.30])
    for (const DY of [0.01, 0.02, 0.03, 0.04]) for (const back of [0.04, 0.06, 0.08, 0.2]) for (const dx of [0.455, 0.48]) {
      const y = nlY(z) + h, r = b03(y, z, pitch, 900, DY, back, dx);
      if (!r.d || !r.sc || r.occS || r.occD || r.screwX < 250 || r.screwX > 300) continue;
      const gap = r.d[1] - r.sc[1], mid = [r.d[1], r.sc[1]].every((v) => v > 640 && v < 1280);
      const k = -Math.abs(gap - 90) + (mid ? 100 : 0) + 200 * Math.min(r.ratio, 0.5);
      out.push({k, s: `h ${h} y ${y.toFixed(3)} z ${z} pitch ${pitch} DY ${DY} back ${back} dx ${dx} | screw z ${r.screwZ} (${r0(r.sc[0])},${r0(r.sc[1])}) dot (${r0(r.d[0])},${r0(r.d[1])}) gap ${r0(gap)} disc ratio ${r.ratio.toFixed(2)} tip y ${r0(r.tipY?.[1] ?? -1)} gap-line y ${r0(r.gapY?.[1] ?? -1)} dot f52 ${r.enter[0] ? r0(r.enter[0][0]) : 'x'} f90 ${r.enter[1] ? r0(r.enter[1][0]) : 'x'}`});
    }
  out.sort((p, q) => q.k - p.k);
  console.log(`B03 candidates ${out.length}`); for (const o of out.slice(0, 14)) console.log(r0(o.k), o.s);
  // the written R2 camera with the current DY 0.06, back 0.2 for reference
  const ref = b03(3.7, -7.03, -5, 900, 0.06, 0.2, 0.455);
  console.log('ref (as built r5)', JSON.stringify({screw: ref.sc?.map(r0), dot: ref.d?.map(r0), occS: ref.occS, occD: ref.occD, ratio: ref.ratio.toFixed(2)}));
}

// ------------------------------------------------------------------------------------------------ B04-SH01 (CAM-WARN, rides, pan f 50 -> 88)
const footX = (L: number) => L <= 34 ? mix(0.35, 0.394, L / 34) : L <= 52 ? 0.394 : mix(0.394, 0.12, ease(L, 52, 84));
const A4: CamMark = [0.1, 5.24, -9.56, 45, -22, 900, 760];
const b04 = (B: CamMark, L: number) => {
  const c = camAt(A4, B, ease(L, 50, 88), {ride: L / 60, near: 0.05}), r = rider(sAt(10.0, L), 0.3);
  const right: Shoe = {kind: 'clog', heel: [footX(L), r[1], r[2] + FOOT_BACK], yaw: -0.04}, left: Shoe = {kind: 'clog', heel: [-0.08, r[1], r[2] + FOOT_BACK + 0.03], yaw: 0.02};
  const bb = (sh: Shoe) => { const xs: number[] = [], ys: number[] = []; let n = 0;
    for (const u of [0, 0.5, 1]) for (const v of [-1, 1]) for (const h of [0, 0.09]) { const q = P(c, shoePt(sh, u, v, h)); if (q) { xs.push(q[0]); ys.push(q[1]); n++; } }
    return n === 12 ? [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] : null; };
  const cuff = (sh: Shoe) => P(c, [...shoePt(sh, 0.3, 0, 0.17)] as V3);
  const tips = P(c, [0.444, nlY(r[2] - 0.1) + 0.0519, r[2] - 0.1]);
  return {c, R: bb(right), Lf: bb(left), cuffR: cuff(right), cuffL: cuff(left), tips};
};
if (mode === 'b04') {
  const out: {k: number; B: CamMark; s: string}[] = [];
  for (const x of [0.02, 0.06, 0.10, 0.14]) for (const y of [5.24, 5.40, 5.55, 5.70, 5.85]) for (const z of [-9.56, -9.45, -9.35, -9.25, -9.10])
    for (const yaw of [0, 5, 10, 15, 20, 25]) for (const pitch of [-30, -35, -40, -45, -50, -55]) {
      const B: CamMark = [x, y, z, yaw, pitch, 900, 760];
      let ok = true, worst = 0; const rows: string[] = [];
      for (const L of [84, 90, 97]) {
        const m = b04(B, L); if (!m.R || !m.Lf) { ok = false; break; }
        const fits = (b: number[]) => b[0] >= 60 && b[1] <= 1020 && b[3] <= 1060 && b[2] >= 120;
        if (!fits(m.R) || !fits(m.Lf)) { ok = false; break; }
        const cx = (m.R[0] + m.R[1] + m.Lf[0] + m.Lf[1]) / 4, cy = (m.R[2] + m.R[3] + m.Lf[2] + m.Lf[3]) / 4;
        worst = Math.max(worst, Math.abs(cx - 540) + 0.6 * Math.abs(cy - 760));
        if (L === 84) rows.push(`f84 R x ${r0(m.R[0])}-${r0(m.R[1])} y ${r0(m.R[2])}-${r0(m.R[3])} L x ${r0(m.Lf[0])}-${r0(m.Lf[1])} y ${r0(m.Lf[2])}-${r0(m.Lf[3])} cuffs ${m.cuffR?.map(r0)} ${m.cuffL?.map(r0)} tips ${m.tips?.map(r0)}`);
      }
      if (!ok) continue;
      // mid-pan: the moving right clog stays in frame f 52 -> 84
      for (const L of [52, 60, 68, 76]) { const m = b04(B, L); if (!m.R || m.R[0] < 0 || m.R[1] > 1080 || m.R[3] > 1300) { ok = false; break; } }
      if (!ok) continue;
      const travel = Math.hypot(x - 0.1, y - 5.24, z + 9.56);
      out.push({k: -worst - 300 * travel, B, s: rows.join(' ')});
    }
  out.sort((p, q) => q.k - p.k);
  console.log(`B04 candidates ${out.length}`); for (const o of out.slice(0, Number(process.env.TOP ?? 12))) console.log(JSON.stringify(o.B), r0(o.k), o.s);
}

// ------------------------------------------------------------------------------------------------ check: reproduce Boss's r5 measures, then a mark
if (mode === 'check') {
  const a = b02([0.23, 3.62, -7.58, 40, -10, 900, 760], 14);
  console.log('B02 r5 f14 gap,edge y', a.G?.map(r0), a.E?.map(r0), 'occ', a.occ || 'none', 'clear', a.clear.toFixed(3));
  const b = b03(3.7, -7.03, -5, 900, 0.06, 0.2, 0.455);
  console.log('B03 r5 f80 dot', b.d?.map(r0), 'screw', b.sc?.map(r0), 'occ screw', b.occS || 'none');
  const c = b04([0.1, 5.24, -9.56, 28, -26, 900, 760], 84);
  console.log('B04 r5 f84 R', c.R?.map(r0), 'L', c.Lf?.map(r0));
}

// ------------------------------------------------------------------------------------------------ B02-SH04 reverse: low, up-slope of the toe, looking back
if (mode === 'b02r') {
  const out: {k: number; M: CamMark; s: string}[] = [];
  for (const x of [0.40, 0.43, 0.45, 0.47, 0.48, 0.49]) for (const z of [-7.95, -7.98, -8.00, -8.02, -8.03]) for (const dy of [0.03, 0.06, 0.09, 0.12, 0.15, 0.18])
    for (const yaw of [150, 160, 165, 170, 175, 180, 190]) for (const pitch of [0, -5, -10, -15, -20, -25, -30]) for (const f of [900, 1100]) {
      const M: CamMark = [x, 3.719 + dy, z, yaw, pitch, f, 760];
      const a = b02(M, 0), b = b02(M, 14);
      if (!a.G || !b.G || !a.E || !b.E || !a.root || !b.root || !a.tip || !b.tip || !a.heel) continue;
      if (a.occ || b.occ || a.clear < 0.02 || b.clear < 0.02 || occluded(a.c, [0.5035, 3.719, -7.802]) === 'bristles') continue;
      const inF = (q: number[]) => q[0] > 40 && q[0] < 1040 && q[1] > 60 && q[1] < 1060;
      if (![a.G, b.G, a.root, b.root, a.heel].every(inF)) continue;
      const strip = Math.min(a.G[1] - a.root[1], b.G[1] - b.root[1]);
      const k = -Math.abs(b.G[1] - 900) - 0.5 * Math.abs(b.G[0] - 540) + 8 * Math.min(b.edgePx, 16) + 0.3 * Math.min(strip, 300);
      // the yank's exit side: the clog centre at f 21
      const y = b02(M, 21), r21 = rider(sAt(7.6, 21), 0.44), cc = P(y.c, [0.4465 - 0.22 + 0, r21[1] + 0.03 + 0.04, r21[2] + FOOT_BACK - 0.14]);
      out.push({k, M, s: `G f0 ${r0(a.G[0])},${r0(a.G[1])} f14 ${r0(b.G[0])},${r0(b.G[1])} edge px ${a.edgePx.toFixed(1)}/${b.edgePx.toFixed(1)} root ${r0(a.root[0])},${r0(a.root[1])} tip ${r0(a.tip[0])},${r0(a.tip[1])} strip ${r0(strip)} heel ${r0(a.heel[0])},${r0(a.heel[1])} toe ${a.toe ? a.toe.map(r0) : 'behind'} top ${a.top ? r0(a.top[1]) : 'x'} clear ${a.clear.toFixed(3)} f21 clog ${cc ? cc.map(r0) : 'behind lens'}`});
    }
  out.sort((p, q) => q.k - p.k);
  console.log(`B02r candidates ${out.length}`); for (const o of out.slice(0, 14)) console.log(JSON.stringify(o.M), r0(o.k), o.s);
}

// ------------------------------------------------------------------------------------------------ chosen (E9-E11): numbers at the check frames
if (mode === 'chosen') {
  const M: CamMark = [0.45, 3.81, -8.02, 165, -15, 1100, 760];
  for (const L of [0, 7, 14, 21]) { const a = b02(M, L);
    console.log(`E9 B02-SH04 f${L} gap ${a.G?.map(r0)} edge ${a.E?.map(r0)} edge px ${a.edgePx.toFixed(1)} holder ${a.root?.map(r0)} tips ${a.tip?.map(r0)} heel ${a.heel?.map(r0)} toe ${a.toe?.map(r0)} occl ${a.occ || 'none'} cam clear ${a.clear.toFixed(3)}`); }
  for (const L of [52, 66, 80, 90]) {
    const y = nlY(-7.03) + 0.26, r = b03(y, -7.03, -20, 900, 0.01, 0.06, 0.48), A: CamMark = [0.05, y, -7.03, 90, -20, 900, 760], B: CamMark = [0.05, y, -7.03, 84, -20, 900, 760];
    const c = camAt(A, B, L / 111, {near: 0.05}), sn = r.sn80 + (L - 80) / 60, dp: V3 = [0.48, 0.5 * sn + 0.002, zOf(sn) - 0.06], d = P(c, dp), sc = P(c, [0.503, nlY(r.screwZ) + 0.01, r.screwZ]);
    console.log(`E10 B03-SH01 cam y ${y.toFixed(3)} f${L} dot ${d?.map(r0)} (${occluded(c, dp) || 'visible'}) screw z ${r.screwZ.toFixed(2)} ${sc?.map(r0)} (${occluded(c, [0.503, nlY(r.screwZ) + 0.01, r.screwZ]) || 'visible'}) sn80 ${r.sn80.toFixed(3)} disc ratio ${r.ratio.toFixed(2)} tips y ${r.tipY?.[1].toFixed(0)} gap line y ${r.gapY?.[1].toFixed(0)}`);
  }
  const B: CamMark = [0.06, 5.40, -9.25, 0, -40, 900, 760];
  for (const L of [34, 52, 60, 68, 76, 84, 90, 97]) { const m = b04(B, L);
    console.log(`E11 B04-SH01 f${L} R ${m.R?.map(r0)} L ${m.Lf?.map(r0)} cuffs ${m.cuffR?.map(r0)} ${m.cuffL?.map(r0)} tips ${m.tips?.map(r0)}`); }
}
