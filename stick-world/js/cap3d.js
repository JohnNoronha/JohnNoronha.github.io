'use strict';
// ================================================================ dos desenhos para modelos 3D
// Os edifícios e objetos são desenhados por funções (box, cyl, onS, poly...). Aqui essas mesmas funções correm com um lápis falso, que
// em vez de pintar aponta em que plano do mundo está cada traço. Cada plano fica com a sua folha de textura, e o conjunto roda.
const _sc = document.createElement('canvas').getContext('2d');
const REC0 = { fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', miterLimit: 10, globalAlpha: 1, font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', shadowColor: 'rgba(0,0,0,0)', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0, globalCompositeOperation: 'source-over', lineDashOffset: 0, letterSpacing: '0px', filter: 'none', imageSmoothingEnabled: true };
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const ap = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
class Rec {
  constructor(cap) { this.cap = cap; this.S = { ...REC0 }; this.D = null; this.K = null; this.M = [1, 0, 0, 1, 0, 0]; this.st = []; this.path = []; }
  save() { this.st.push([{ ...this.S }, this.D, this.K, this.M]); } restore() { const s = this.st.pop(); if (s) [this.S, this.D, this.K, this.M] = s; }
  transform(...n) { this.M = mul(this.M, n); } setTransform(...n) { this.M = n.length ? n : [1, 0, 0, 1, 0, 0]; } resetTransform() { this.M = [1, 0, 0, 1, 0, 0]; } getTransform() { return new DOMMatrix(this.M); }
  translate(x, y) { this.transform(1, 0, 0, 1, x, y); } scale(x, y) { this.transform(x, 0, 0, y, 0, 0); } rotate(a) { const c = Math.cos(a), s = Math.sin(a); this.transform(c, s, -s, c, 0, 0); }
  setLineDash(d) { this.D = d.length ? d : null; } getLineDash() { return this.D || []; }
  beginPath() { this.path = []; } clip(...a) { this.K = [...(this.K || []), { path: a[0] instanceof Path2D ? null : this.path, p2: a[0] instanceof Path2D ? a[0] : null, M: this.M }]; }
  measureText(s) { _sc.font = this.S.font; return _sc.measureText(s); }
  createLinearGradient(...a) { return this.gr(_sc.createLinearGradient(...a)); } createRadialGradient(...a) { return this.gr(_sc.createRadialGradient(...a)); } createPattern(...a) { return _sc.createPattern(...a); }
  gr(q) { const f = q.addColorStop.bind(q); q.stops = []; q.addColorStop = (o, c) => { q.stops.push(c); f(o, c); }; return q; }
  fill(...a) { this.cap.item(this, 'fill', a, 1); } stroke(...a) { this.cap.item(this, 'stroke', a, 1); }
  fillRect(...a) { this.cap.item(this, 'fillRect', a); } strokeRect(...a) { this.cap.item(this, 'strokeRect', a); } fillText(...a) { this.cap.item(this, 'fillText', a); } strokeText(...a) { this.cap.item(this, 'strokeText', a); } drawImage(...a) { this.cap.item(this, 'drawImage', a); } clearRect() { }
}
for (const k in REC0) Object.defineProperty(Rec.prototype, k, { get() { return this.S[k]; }, set(v) { this.S[k] = v; } });
for (const k of ['moveTo', 'lineTo', 'arc', 'ellipse', 'rect', 'roundRect', 'quadraticCurveTo', 'bezierCurveTo', 'closePath', 'arcTo']) Rec.prototype[k] = function (...a) { this.path.push([k, a, this.M]); };
// voltar a desenhar um traço apontado, agora a sério e na folha dele
function replay(g, it, B) {
  g.save(); for (const c of it.K || []) { g.setTransform(...mul(B, c.M)); if (c.p2) g.clip(c.p2); else { tracePath(g, c.path, B); g.clip(); } }
  for (const k in it.S) if (it.S[k] !== REC0[k]) g[k] = it.S[k]; if (it.D) g.setLineDash(it.D); if (it.path) tracePath(g, it.path, B); g.setTransform(...mul(B, it.M)); g[it.call](...it.args); g.restore();
}
function tracePath(g, l, B) { let m = null; g.beginPath(); for (const [k, a, M] of l) { if (M !== m) g.setTransform(...mul(B, m = M)); g[k](...a); } }
// caixa ocupada por um traço
const bbN = () => [1e9, 1e9, -1e9, -1e9], bbA = (b, x, y) => { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
function bbPath(l, b) {
  for (const [k, a, M] of l) {
    const r = (x0, y0, x1, y1) => { for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) bbA(b, ...ap(M, x, y)); };
    if (k === 'arc') r(a[0] - a[2], a[1] - a[2], a[0] + a[2], a[1] + a[2]); else if (k === 'ellipse') { const q = a[4] ? Math.max(a[2], a[3]) : 0; r(a[0] - (q || a[2]), a[1] - (q || a[3]), a[0] + (q || a[2]), a[1] + (q || a[3])); } else if (k === 'rect' || k === 'roundRect') r(a[0], a[1], a[0] + a[2], a[1] + a[3]); else if (k !== 'closePath') for (let i = 0; i + 1 < a.length && i < (k === 'arcTo' ? 4 : 6); i += 2) bbA(b, ...ap(M, a[i], a[i + 1])); }
  return b;
}
function bbItem(it, u = 1) {
  let b = bbN(); const M = it.M, a = it.args, s = Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2])) || 1; let e = 0;
  if (it.path) bbPath(it.path, b); else if (it.call.endsWith('Text')) { _sc.font = it.S.font; const w = _sc.measureText(a[0]).width, h = +(/([\d.]+)px/.exec(it.S.font) || [0, 12])[1], x = a[1] - (it.S.textAlign === 'center' ? w / 2 : it.S.textAlign === 'right' || it.S.textAlign === 'end' ? w : 0); for (const [X, Y] of [[x - h * .1, a[2] - h * 1.05], [x + w + h * .1, a[2] - h * 1.05], [x + w + h * .1, a[2] + h * .75], [x - h * .1, a[2] + h * .75]]) bbA(b, ...ap(M, X, Y)); }
  else { const [x, y, w, h] = it.call === 'drawImage' ? a.length > 5 ? a.slice(5) : [a[1], a[2], a[3] || a[0].width, a[4] || a[0].height] : a; for (const [X, Y] of [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) bbA(b, ...ap(M, X, Y)); }
  if (it.call.startsWith('stroke')) e = it.S.lineWidth * s * .75; if (it.S.shadowBlur && !/, ?0\)$/.test(it.S.shadowColor)) e += it.S.shadowBlur * u; b = [b[0] - e, b[1] - e, b[2] + e, b[3] + e];
  for (const c of it.K || []) if (c.path) { const k = bbPath(c.path, bbN()); b = [Math.max(b[0], k[0]), Math.max(b[1], k[1]), Math.min(b[2], k[2]), Math.min(b[3], k[3])]; } return b;
}
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nrm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const FACE = { S: { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1], a: 1, m: 3 }, N: { n: [0, -1, 0], u: [-1, 0, 0], v: [0, 0, -1], a: 1, m: 5 }, E: { n: [1, 0, 0], u: [0, -1, 0], v: [0, 0, -1], a: 0, m: 4 }, W: { n: [-1, 0, 0], u: [0, 1, 0], v: [0, 0, -1], a: 0, m: 6 }, T: { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], a: 2, m: 0 } }, SWAP = { S: 'E', E: 'S', N: 'W', W: 'N', T: 'T' };
class Cap3 {
  constructor(o) { this.o = o; this.planes = new Map(); this.bills = new Map(); this.tris = []; this.lines = []; this.cars = []; this.tags = new Map(); this.last = []; this.cur = null; this.ord = 0; this.walls = []; }
  tag(p, x, y, z) { if (this.cur) return; p.w = [x, y, z]; this.tags.set(Math.round(p[0] * 4) * 1e5 + Math.round(p[1] * 4), p.w); this.last.push(p); if (this.last.length > 60) this.last.splice(0, 30); }
  // o mesmo, com folga: riscos desenhados um ou dois píxeis ao lado da aresta
  near(x, y) { const w = this.find(x, y); if (w) return w; for (let i = this.last.length - 1, n = 0; i >= 0 && n < 24; i--, n++) { const p = this.last[i]; if (Math.abs(p[0] - x) < 3.6 && Math.abs(p[1] - y) < 3.6) return p.w; } return null; }
  find(x, y) { const X = Math.round(x * 4), Y = Math.round(y * 4); for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const w = this.tags.get((X + a) * 1e5 + Y + b); if (w) return w; } return null; }
  // onde está o lápis no mundo: só deslocações, escalas e espelhos simples se podem levar para 3D
  place(g) { const M = g.M; if (g._pm === M) return g._pl; let r = null; if (Math.abs(M[1]) < 1e-6 && Math.abs(M[2]) < 1e-6 && Math.abs(Math.abs(M[0]) - Math.abs(M[3])) < 1e-4 && M[3] > 0) { const o = M[4] || M[5] ? this.find(M[4], M[5]) || [...unIso1(M[4], M[5]), 0] : [0, 0, 0]; r = { o, k: M[3], sw: M[0] < 0 }; } g._pm = M; g._pl = r; return r; }
  world(q, w) { const [x, y, z] = w, k = q.k; return q.sw ? [q.o[0] + y * k, q.o[1] + x * k, q.o[2] + z * k] : [q.o[0] + x * k, q.o[1] + y * k, q.o[2] + z * k]; }
  plane(kind, p) { const F = FACE[kind], c = p[F.a], key = kind + Math.round(c * 50); let P = this.planes.get(key); if (!P) this.planes.set(key, P = { kind, n: F.n, u: F.u, v: F.v, o: F.n.map(v => Math.abs(v) * c), items: [], bb: bbN(), i: this.ord++, m: 0 }); return P; }
  gplane(n, p) { const d = dot3(n, p), key = 'G' + n.map(v => Math.round(v * 50)).join() + ',' + Math.round(d * 50); let P = this.planes.get(key); if (!P) { const u = nrm([n[1], -n[0], 0]); this.planes.set(key, P = { kind: 'G', n, u, v: crs(n, u), o: n.map(v => v * d), items: [], bb: bbN(), i: this.ord++, m: 0 }); } return P; }
  into(P, it) { const b = bbItem(it, 1 / 34); if (!(b[2] > b[0]) && !(b[3] > b[1])) return; P.items.push(it); bbA(P.bb, b[0], b[1]); bbA(P.bb, b[2], b[3]); if (it.call.endsWith('Text') || it.call === 'drawImage') P.txt = 1; }
  snap(g, call, args, path, M) { return { S: { ...g.S }, D: g.D, K: g.K, M: M || g.M, call, args, path }; }
  // ---- desenhar dentro de uma face
  on(g, k, w, fn) {
    const q = !this.cur && this.place(g); if (this.cur || !q) { const [x, y, z] = w, p = iso(x, y, z); g.save(); g.transform(...(k === 'S' ? [TW, TH, 0, HZ] : k === 'E' ? [TW, -TH, 0, HZ] : [TW, TH, -TW, TH]), p[0], p[1]); fn(g); g.restore(); return; }
    const p = this.world(q, w), kk = q.sw ? SWAP[k] : k, P = this.plane(kk, p); g.save(); g.K = null; const u = dot3(p, P.u), v = dot3(p, P.v), m = q.sw && k !== 'T' ? -1 : 1; g.M = q.sw && k === 'T' ? [0, q.k, q.k, 0, u, v] : [m * q.k, 0, 0, q.k, u, v]; const c = this.cur; this.cur = P; try { fn(g); } finally { this.cur = c; } g.restore();
  }
  shape(g, P, W, fill, st, lw) { const c = this.cur, pa = W.map((p, i) => [i ? 'lineTo' : 'moveTo', [dot3(p, P.u), dot3(p, P.v)], ID]); pa.push(['closePath', [], ID]); const S = { ...g.S, lineJoin: 'round' }; if (fill) this.into(P, { S: { ...S, fillStyle: fill.stops ? fill.stops[fill.stops.length >> 1] : fill }, D: null, K: null, M: ID, call: 'fill', args: [], path: pa }); if (st) this.into(P, { S: { ...S, strokeStyle: st, lineWidth: lw / 34 }, D: g.D, K: null, M: ID, call: 'stroke', args: [], path: pa }); }
  // polígono solto no mundo; se não for plano, vira malha
  world3(g, W, fill, st, lw) {
    let n = [0, 0, 0]; for (let i = 0; i < W.length; i++) { const a = W[i], b = W[(i + 1) % W.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } const l = Math.hypot(...n); if (l < 1e-4) { if (st) this.line3([...W, W[0]], st, lw); return; } n = n.map(v => v / l);
    if (n[2] < -1e-3 || Math.abs(n[2]) <= 1e-3 && n[0] + n[1] < 0) n = n.map(v => -v); const d = W.reduce((a, p) => a + dot3(p, n), 0) / W.length; if (W.some(p => Math.abs(dot3(p, n) - d) > .035)) { const c = [0, 1, 2].map(i => W.reduce((a, p) => a + p[i], 0) / W.length); if (fill) W.forEach((p, i) => this.tris.push({ p: [c, p, W[(i + 1) % W.length]], c: [fill, fill, fill], i: this.ord })); this.ord++; if (st) this.line3([...W, W[0]], st, lw); return; }
    this.shape(g, n[2] > .999 ? this.plane('T', W[0]) : n[1] > .999 ? this.plane('S', W[0]) : n[0] > .999 ? this.plane('E', W[0]) : this.gplane(n, W[0]), W, fill, st, lw);
  }
  line3(W, c, lw) { this.lines.push({ p: W, c: c && c.stops ? c.stops[0] : c, w: lw, i: this.ord++ }); }
  poly(g, pts, fill, st, lw) { if (this.cur) return 0; if (EMIT) return 1; const q = this.place(g); if (!q || pts.some(p => !p.w)) return 0; this.world3(g, pts.map(p => this.world(q, p.w)), fill, st && (st === INK ? ol(fill) : st), lw * LK * q.k); return 1; }
  box(g, x, y, z, w, d, h, col, o) {
    if (this.cur) return 0; const q = this.place(g); if (!q) return 0; const X = x + w, Y = y + d, Z = z + h, st = o.stroke === undefined ? INK : o.stroke, lw = (o.lw || 2) * LK * q.k, s = o.s || col, at3 = l => l.map(p => this.world(q, p)), big = h > 1.9 && w + d > 8;
    const F = { N: [[X, y, z], [x, y, z], [x, y, Z], [X, y, Z]], W: [[x, y, z], [x, Y, z], [x, Y, Z], [x, y, Z]], S: [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], E: [[X, Y, z], [X, y, z], [X, y, Z], [X, Y, Z]], T: [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]] }, C = { N: shade(s, -.3), W: shade(s, -.09), S: s, E: o.e || shade(s, -.24), T: o.top || shade(col, .16) };
    for (const k of ['N', 'W', 'S', 'E', 'T']) {
      const W = at3(F[k]), kk = q.sw ? SWAP[k] : k, P = this.plane(kk, W[0]), back = k === 'N' || k === 'W'; if (h < .02 && k !== 'T') continue; if (back) P.m = 1; if (!EMIT) this.shape(g, P, W, C[k], st && (st === INK ? ol(C[k]) : st), lw); const uv = W.map(p => [dot3(p, P.u), dot3(p, P.v)]);
      if (!EMIT && st && h > .3 && w + d > 1.4 && k !== 'T') this.into(P, { S: { ...REC0, strokeStyle: 'rgba(255,250,232,.38)', lineWidth: .033 }, D: null, K: null, M: ID, call: 'stroke', args: [], path: [['moveTo', [uv[3][0], uv[3][1] + .045], ID], ['lineTo', [uv[2][0], uv[2][1] + .045], ID]] });
      if (big && k !== 'T') { if (!EMIT) { const c = this.cur, M = g.M, K = g.K; this.cur = P; g.K = null; g.M = [1 / 34, 0, 0, 1 / 34, 0, 0]; const sd = _seed; if (back) _seed = 77 + this.ord * 131; wash(g, uv.map(p => [p[0] * 34, p[1] * 34]), k === 'E' || k === 'N' ? 1 : 0); if (back) _seed = sd; this.cur = c; g.M = M; g.K = K; } if (back) this.walls.push({ P, a: Math.min(uv[0][0], uv[1][0]), b: Math.max(uv[0][0], uv[1][0]), z: W[0][2], h: h * q.k, c: s, door: z < .4 }); }
    } return 1;
  }
  cyl(g, x, y, z, r, h, col, o) {
    if (this.cur) return 0; const q = this.place(g); if (!q) return 0; const r2 = o.r2 === undefined ? r : o.r2, n = r < .12 ? 6 : r < .45 ? 10 : r < 1.2 ? 16 : 24, i = this.ord++, sh = a => { const t = (Math.cos(a) - Math.sin(a)) * .7071; return shade(col, Math.round((t < -.1 ? .12 * (-t - .1) / .9 : -.34 * (t + .1) / 1.1) * 40) / 40); }, at3 = (a, k, zz) => this.world(q, [x + Math.cos(a) * k, y + Math.sin(a) * k, zz]);
    for (let j = 0; j < n; j++) { const a = j / n * 6.28319, b = (j + 1) / n * 6.28319, ca = sh(a), cb = sh(b), A = at3(a, r, z), B = at3(b, r, z), C = at3(b, r2, z + h), D = at3(a, r2, z + h); this.tris.push({ p: [A, B, C], c: [ca, cb, cb], i }); if (r2 > .01) this.tris.push({ p: [A, C, D], c: [ca, cb, ca], i }); }
    const st = ol(col), lw = (o.lw || 2) * LK * q.k; if (r > .1) this.line3(Array.from({ length: n + 1 }, (_, j) => at3(j / n * 6.28319, r, z)), st, lw); if (r2 > .01) { const W = Array.from({ length: Math.max(16, n) }, (_, j) => at3(j / Math.max(16, n) * 6.28319, r2, z + h)); this.shape(g, this.plane('T', W[0]), W, o.top || shade(col, .2), st, lw); } return 1;
  }
  drum(g, x, y, z, r, h, n) {
    const q = this.place(g), dA = .72 * Math.PI / (n - 1), m = Math.round(6.2832 / dA), s = .13; for (let i = 0; i < m; i++) { const a = Math.PI * .61 - i * 6.2832 / m, W = []; for (const [b, k] of [[-s, 0], [0, 0], [s, 0], [s, .8], [s * .5, .95], [0, 1], [-s * .5, .95], [-s, .8]]) W.push(this.world(q, [x + Math.cos(a + b) * (r + .03), y + Math.sin(a + b) * (r + .03), z + h * k])); const c = EMIT ? '#ffc870' : '#78aecb'; W.forEach((p, j) => j > 1 && this.tris.push({ p: [W[0], W[j - 1], p], c: [c, c, c], i: this.ord })); this.ord++; if (!EMIT) { this.line3([...W, W[0]], INK, 1.5); this.line3([W[1], W[5]], INK, 1); } }
  }
  // ---- traços soltos: se os pontos forem do mundo vão para o plano deles, senão ficam numa placa virada para a câmara
  item(g, call, args, isP) {
    const path = isP && !(args[0] instanceof Path2D) ? g.path : null; if (isP && path && !path.length) return; if (this.cur) return this.into(this.cur, this.snap(g, call, args, path)); if (g.S.globalAlpha < .01) return;
    const q = this.place(g); if (path && q && !g.K && path.every(o => o[2] === g.M)) {
      const s = call === 'stroke', c0 = s ? g.S.strokeStyle : g.S.fillStyle, al = g.S.globalAlpha; if (path.length === 1 && path[0][0] === 'ellipse') { const [x, y, rx, ry, rot, a0, a1] = path[0][1], w = this.find(x, y); if (w && !rot && Math.abs(ry / rx - .5) < .04 && a1 - a0 > 6) { const r = rx / (TW * 1.414), W = Array.from({ length: 24 }, (_, j) => this.world(q, [w[0] + Math.cos(j * .2618) * r, w[1] + Math.sin(j * .2618) * r, w[2]])); const p = g.S.globalAlpha; this.shape(g, this.plane('T', W[0]), W, s ? null : c0, s ? c0 : null, g.S.lineWidth * q.k); return; } }
      const pts = [], subs = [pts]; let ok = 1, cl = 0, any = null; for (const [k, a] of path) { const cur = subs[subs.length - 1]; if (k === 'closePath') { cl = 1; continue; } if (k !== 'moveTo' && k !== 'lineTo' && k !== 'quadraticCurveTo') { ok = 0; break; } if (k === 'moveTo' && cur.length) subs.push([]); const L0 = subs[subs.length - 1], ex = a.slice(-2), w = call === 'stroke' ? this.near(...ex) : this.find(...ex); if (w) any = w; L0.push({ s: ex, w, c: k === 'quadraticCurveTo' ? a.slice(0, 2) : null }); }
      if (ok && any && subs.every(l => { const r = l.filter(p => p.w); if (!r.length) return 0; for (const p of l) if (!p.w) { const b = r.find(q => Math.abs(q.s[0] - p.s[0]) < 1.6); if (!b) return 0; p.w = [b.w[0], b.w[1], b.w[2] + (b.s[1] - p.s[1]) / HZ]; } for (let i = 1; i < l.length; i++) if (l[i].c) { const m = [(l[i].s[0] + l[i - 1].s[0]) / 2, (l[i].s[1] + l[i - 1].s[1]) / 2]; if (Math.abs(l[i].c[0] - m[0]) > 9) return 0; l[i].dz = (m[1] - l[i].c[1]) / HZ; } return 1; })) {
        for (const l of subs) { const W = []; l.forEach((p, i) => { if (p.c) for (let t = 1; t < 8; t++) { const u = t / 8, a = l[i - 1].w; W.push([0, 1, 2].map(j => a[j] + (p.w[j] - a[j]) * u + (j === 2 ? 2 * u * (1 - u) * p.dz : 0))); } W.push(p.w); }); const V = W.map(w => this.world(q, w)); if (V.length < 2) continue; if (s) this.line3(cl ? [...V, V[0]] : V, c0, g.S.lineWidth * q.k); else if (V.length > 2) this.world3(g, V, c0, null, 0); } return; }
    }
    const it = this.snap(g, call, args, path); let w = null, M = g.M; if (path) { for (const [k, a, m] of path) { if (k === 'closePath') continue; const e = k === 'arc' || k === 'ellipse' || k === 'rect' ? a : a.slice(-2), t = this.find(e[0], e[1]); if (t && q && m === g.M) { const v = this.world(q, t); if (!w || v[2] < w[2]) w = v; } } } if (!w && (M[4] || M[5])) w = this.find(M[4], M[5]);
    if (!w) { const b = bbItem(it), X = (b[0] + b[2]) / 2, Y = b[3]; let d = 1e9; for (const p of this.last) { const e = Math.hypot(p[0] - X, p[1] - Y); if (e < d) { d = e; w = p.w; } } w = w || [this.o.w / 2, this.o.d / 2, 0]; }
    const key = w.map(v => Math.round(v * 20)).join(); let B = this.bills.get(key); if (!B) this.bills.set(key, B = { w, s: iso1(...w), items: [], bb: bbN(), i: this.ord++ }); const b = bbItem(it); if (!(b[2] > b[0])) return; B.items.push(it); bbA(B.bb, b[0], b[1]); bbA(B.bb, b[2], b[3]);
  }
  // os cartazes têm anúncio dos dois lados
  adBack(emit) {
    const o = this.o, m = o.k.startsWith('adB') ? [.12, .05, 3.98, 3.76, 2.05] : o.k.startsWith('adM') ? [.1, .06, 2.7, 1.2, 2.3] : o.k.startsWith('adS') ? [.15, .15, 5.15, 4.1, 2.6] : null; if (!m) return; const [x, y, z, w, h] = m, g = this.g, P = this.plane('N', [x, y, z]), k = o.ad === '*' ? 'cola' : o.ad;
    g.save(); g.K = null; this.cur = P; g.M = [1, 0, 0, 1, Math.min(dot3([x, y, 0], P.u), dot3([x + w, y, 0], P.u)), -z]; if (emit) adLit(g, k, w, h, 1, 1); else adArt(g, k, w, h, 1); this.cur = null; g.restore();
  }
  // as traseiras que nunca se viam: janelas, porta de serviço, tubos e contentores
  backs() {
    const D = this.walls.filter(w => w.door).sort((a, b) => (b.b - b.a) - (a.b - a.a))[0], g = this.g, h0 = this.o.k.length * 13 + this.o.k.charCodeAt(1); for (const [n, w] of this.walls.entries()) {
      const L0 = w.b - w.a; this.cur = w.P; g.K = null; g.M = [1, 0, 0, 1, w.a, -w.z - w.h]; const nx = Math.floor((L0 - .5) / 1.9), nz = Math.max(1, Math.floor((w.h - .3) / 1.95)), sx = L0 / Math.max(1, nx), sd = _seed, fr = shade(w.c, -.4), dr = w === D ? Math.floor(nx * .35) : -1; _seed = h0 + n * 57;
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = sx * (i + .5), y = w.h - (j + 1) * 1.95 + .35, r = hash(h0 + i * 7, n * 11 + j); if (!j && i === dr) { door(g, x - .5, w.h - 1.75, 1, 1.75, '#4f5a66', { frame: '#33353f' }); if (!EMIT) { rr(g, x - .75, w.h - 2.12, 1.5, .16, fr); circ(g, x, w.h - 2.3, .13, '#ffe6a8'); } continue; } if (y < .3 || r < .22) continue; if (r > .9 && !EMIT) { rr(g, x - .35, y + .1, .7, .5, '#8f9499'); circ(g, x, y + .35, .18, '#4a4e54', .04); continue; } win(g, x - .42, y, .84, 1, { cross: r > .5, p: .5, frame: fr, sill: r > .4 ? shade(w.c, .25) : 0 }); }
      if (!EMIT && L0 > 4) { const x = L0 * .94; rr(g, x, .1, .14, w.h - .1, shade(w.c, -.45), .03); for (let v = .6; v < w.h; v += 1.5) rr(g, x - .05, v, .24, .08, '#4a4e54', .02); } _seed = sd; this.cur = null;
    }
  }
}
const ID = [1, 0, 0, 1, 0, 0], iso1 = (x, y, z) => [(x - y) * TW, (x + y) * TH - z * HZ], unIso1 = (sx, sy) => [(sx / TW + sy / TH) / 2, (sy / TH - sx / TW) / 2];
function capture(o, emit) {
  const c = new Cap3(o), g = new Rec(c); c.g = g; const a = CAP, b = _seed, e = EMIT; return flat(() => { _seed = 7 + Math.floor(hash(o.k.length * 31 + o.k.charCodeAt(0), o.k.charCodeAt(o.k.length - 1)) * 1e6); Ink.occ = occRun(o); CAP = c; EMIT = !!emit; try { o.draw(g); g.M = ID; if (o.bld) c.backs(); if (o.ad) c.adBack(emit); } finally { CAP = a; EMIT = e; _seed = b; } return c; });
}
{ const f = carArt; carArt = function (g, c, a, k) { if (!g.cap || g.cap.cur) return f(g, c, a, k); if (EMIT) return; const q = g.cap.place(g); g.cap.cars.push({ p: q ? g.cap.world(q, [0, 0, 0]) : [0, 0, 0], c, a, kind: k, s: q ? q.k : 1 }); }; }
