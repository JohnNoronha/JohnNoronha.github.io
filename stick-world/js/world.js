'use strict';
// ---------------------------------------------------------------- a cidade: seis ilhas a flutuar no céu
const W = 198, H = 188;
const V = 0, G = 1, SW = 2, RD = 3, PL = 4, DT = 5, WA = 6, BR = 7, CC = 8, SD = 9;
const T = new Uint8Array(W * H), ISL = new Uint8Array(W * H);
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? V : T[(y | 0) * W + (x | 0)];
const islAt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : ISL[(y | 0) * W + (x | 0)];
const walk = t => t !== V && t !== WA;
const ISLANDS = [null,
  { n: 'Bairro do Carvão', x0: 3, y0: 20, x1: 41, y1: 66, g: ['#8c9150', '#858a4a'], r: 9 },
  { n: 'Centro da Tinta', x0: 45, y0: 10, x1: 103, y1: 72, g: ['#7fa052', '#78994c'], r: 10 },
  { n: 'Jardim do Esboço', x0: 55, y0: 79, x1: 93, y1: 103, g: ['#74b257', '#6daa51'], r: 11 },
  { n: 'Colina Dourada', x0: 108, y0: 25, x1: 141, y1: 64, g: ['#93bb58', '#8ab252'], r: 11 },
  { n: ['Blotter Campus', 'Campus do Mata-Borrão'], x0: 98, y0: 73, x1: 143, y1: 113, g: ['#86ab55', '#7ea34e'], r: 11 },
  { n: ['Graphite Docks', 'Docas de Grafite'], x0: 3, y0: 77, x1: 47, y1: 114, g: ['#92935a', '#8a8b53'], r: 10 },
  { n: ['Motor Mile', 'Milha do Motor'], x0: 150, y0: 13, x1: 193, y1: 80, g: ['#8fae52', '#86a54b'], r: 12 },
  { n: ['Blot Bay', 'Baía do Borrão'], x0: 149, y0: 83, x1: 194, y1: 115, g: ['#a3b767', '#9aae5f'], r: 14 },
  { n: ['Loose Leaf Forest', 'Floresta das Folhas Soltas'], x0: 5, y0: 124, x1: 51, y1: 176, g: ['#5f8f4a', '#578543'], r: 13 },
  { n: 'Doodleland', x0: 59, y0: 118, x1: 98, y1: 167, g: ['#9cc25c', '#93b954'], r: 11 },
  { n: ['Margin Row & Gardens', 'Rua da Margem e Jardins'], x0: 111, y0: 142, x1: 151, y1: 181, g: ['#8cc063', '#83b75a'], r: 9 },
  { n: ['Lined Lake', 'Lago Pautado'], x0: 159, y0: 128, x1: 193, y1: 178, g: ['#7fae5e', '#76a555'], r: 13 }];
// as estradas dobram em cima do vazio: cada curva desloca o alcatrão, os passeios, as guardas e o caminho dos carros
const BOWS = [{ v: 1, c: 24, a: 58, b: 82, k: 3.6 }, { v: 1, c: 124, a: 57, b: 79, k: -3.2 }, { v: 0, c: 46, a: 137, b: 159, k: 4.6 }];
const bow = (x, y) => { for (const z of BOWS) { const u = z.v ? y : x, q = z.v ? x : y; if (u > z.a && u < z.b && Math.abs(q - z.c) < 7) { const o = z.k * Math.sin((u - z.a) / (z.b - z.a) * Math.PI) ** 2; return z.v ? [x + o, y] : [x, y + o]; } } return [x, y]; };
const City = { name: 'city', outdoor: true, w: W, h: H, statics: [], acts: [], decals: [], lights: [] };

// caminho de um carro: polígono com cantos arredondados, amostrado a passos iguais
const DS = .2;
function mkPath(p, R0 = 2.3) {
  const n = p.length, raw = []; for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], la = hyp(b[0] - a[0], b[1] - a[1]), lc = hyp(c[0] - b[0], c[1] - b[1]), r = Math.min(R0, la * .48, lc * .48), A = [b[0] + (a[0] - b[0]) / la * r, b[1] + (a[1] - b[1]) / la * r], C = [b[0] + (c[0] - b[0]) / lc * r, b[1] + (c[1] - b[1]) / lc * r];
    for (let k = 0; k <= 12; k++) { const t = k / 12, u = 1 - t; raw.push([u * u * A[0] + 2 * u * t * b[0] + t * t * C[0], u * u * A[1] + 2 * u * t * b[1] + t * t * C[1]]); }
  }
  const pts = []; let left = 0; for (let i = 0; i < raw.length; i++) { const a = raw[i], b = raw[(i + 1) % raw.length], l = hyp(b[0] - a[0], b[1] - a[1]); if (l < 1e-6) continue; while (left < l) { pts.push([lerp(a[0], b[0], left / l), lerp(a[1], b[1], left / l)]); left += DS; } left -= l; }
  pts.forEach((q, i) => pts[i] = bow(...q));
  const o = { pts, len: pts.length * DS, stops: [], at(s) { const u = (((s / DS) % pts.length) + pts.length) % pts.length, i = u | 0, a = pts[i], b = pts[(i + 1) % pts.length], f = u - i; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; } };
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], k = (q, s) => q[0] > s.x0 && q[0] < s.x1 && q[1] > s.y0 && q[1] < s.y1; for (const s of City.sigs) if (!k(a, s) && k(b, s)) { const dx = b[0] - a[0], dy = b[1] - a[1]; o.stops.push({ s: i * DS, sig: s, d: Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3 }); } }
  return o;
}
let sigT = 0; const GREEN = 7.5, YEL = 1.7, CLR = 1.4;
function sigState(s, d) { const L1 = GREEN + YEL + CLR, u = (sigT + s.off) % (L1 * s.ph.length), i = u / L1 | 0, v = u - i * L1; return !s.ph[i].includes(d) || v > GREEN + YEL ? 'r' : v > GREEN ? 'y' : 'g'; }

(function build() {
  const rect = (x0, y0, x1, y1, t, only) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * W + x; if (only === undefined || only(T[i])) T[i] = t; } };
  const land = t => t !== V && t !== WA;
  // penínsulas e enseadas: só crescem para fora, e nunca até tocarem na ilha do lado
  const lobe = (a, n) => Math.max(0, Math.sin(a * 3 + n * 2.1) * 2.6 + Math.sin(a * 5 + n * 4.7) * 2.1 + .4), alone = (x, y, n) => { for (let j = -4; j < 5; j++) for (let i = -4; i < 5; i++) { const o = islAt(x + i, y + j); if (o && o !== n) return false; } return true; };
  ISLANDS.forEach((I, n) => {
    if (!I) return; const cx = (I.x0 + I.x1) / 2, cy = (I.y0 + I.y1) / 2, hx = (I.x1 - I.x0) / 2, hy = (I.y1 - I.y0) / 2;
    for (let y = Math.max(1, I.y0 - 6); y <= Math.min(H - 2, I.y1 + 5); y++) for (let x = Math.max(1, I.x0 - 6); x <= Math.min(W - 2, I.x1 + 5); x++) {
      const px = x + .5 - cx, py = y + .5 - cy, qx = Math.abs(px) - hx + I.r, qy = Math.abs(py) - hy + I.r, a = Math.atan2(py, px);
      const d = hyp(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - I.r + 1 + Math.sin(a * 7 + n) * .7 + Math.sin(a * 13 + n * 3) * .4 - lobe(a, n);
      if (d < 0 && alone(x, y, n)) { T[y * W + x] = G; ISL[y * W + x] = n; }
    }
  });
  // terra nova: alargamentos de uma ilha, sem nunca tocar na do lado
  const ext = (n, x0, y0, x1, y1, r) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2; for (let y = Math.max(1, y0 - 3); y <= Math.min(H - 2, y1 + 3); y++) for (let x = Math.max(1, x0 - 3); x <= Math.min(W - 2, x1 + 3); x++) { const px = x + .5 - cx, py = y + .5 - cy, qx = Math.abs(px) - hx + r, qy = Math.abs(py) - hy + r, a = Math.atan2(py, px), d = hyp(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r + Math.sin(a * 5 + n) * .9 + Math.sin(a * 11 + n * 2) * .5; let ok = d < 0 && !T[y * W + x]; for (let j = -2; j < 3 && ok; j++) for (let i = -2; i < 3; i++) { const o = islAt(x + i, y + j); if (o && o !== n) ok = false; } if (ok) { T[y * W + x] = G; ISL[y * W + x] = n; } } };
  ext(1, 6, 4, 42, 26, 9); ext(4, 110, 9, 140, 32, 10); ext(5, 102, 104, 141, 129, 10); ext(5, 113, 118, 140, 133, 7); ext(8, 172, 83, 188, 94, 4); ext(2, 45, 62, 64, 78, 6); ext(2, 84, 62, 103, 78, 6);
  const line2 = (x0, y0, x1, y1) => { const n = Math.ceil(hyp(x1 - x0, y1 - y0) * 2), o = []; for (let i = 0; i <= n; i++) o.push(bow(lerp(x0, x1, i / n), lerp(y0, y1, i / n))); return o; };
  const ring = (x0, y0, x1, y1, r) => { const o = [], q = (cx, cy, a) => { for (let i = 0; i <= 10; i++) { const b = a + i / 10 * 1.5708; o.push([cx + Math.cos(b) * r, cy + Math.sin(b) * r]); } }; q(x1 - r, y1 - r, 0); q(x0 + r, y1 - r, 1.5708); q(x0 + r, y0 + r, 3.1416); q(x1 - r, y0 + r, 4.7124); o.push(o[0]); return o.flatMap((p, i) => i ? line2(...o[i - 1], ...p).slice(1) : [p]); };
  // pinta uma faixa de largura 2·h à volta de uma linha qualquer: é o que permite caminhos e estradas às curvas
  const strip = (pts, h, t, only, wob = 0) => { for (const [i, p] of pts.entries()) { const r = h + (wob ? Math.sin(i * .37) * wob : 0); for (let y = Math.floor(p[1] - r); y <= p[1] + r; y++) for (let x = Math.floor(p[0] - r); x <= p[0] + r; x++) if (x >= 0 && y >= 0 && x < W && y < H && hyp(x + .5 - p[0], y + .5 - p[1]) < r + .02 && only(T[y * W + x], x, y)) T[y * W + x] = t; } };
  const curve = (...p) => { const o = [], g = i => p[clamp(i, 0, p.length - 1)]; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < 24; k++) { const t = k / 24, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); o.push([f(0), f(1)]); } o.push(p[p.length - 1]); return o; };
  const blob = (cx, cy, rx, ry, t, only, k = 1, sd = 0) => { for (let y = Math.floor(cy - ry * 1.4); y <= cy + ry * 1.4; y++) for (let x = Math.floor(cx - rx * 1.4); x <= cx + rx * 1.4; x++) { const a = Math.atan2((y + .5 - cy) / ry, (x + .5 - cx) / rx), l = hyp((x + .5 - cx) / rx, (y + .5 - cy) / ry); if (l < k + Math.sin(a * 3 + sd) * .13 + Math.sin(a * 5 + sd * 2) * .06 && only(T[y * W + x], x, y)) T[y * W + x] = t; } };
  const roads = [line2(9, 46, 62, 46), line2(24, 13, 24, 94), ring(62, 30, 86, 64, 3.6), line2(124, 46, 124, 90), line2(106, 90, 136, 90), line2(10, 94, 40, 94), line2(138, 46, 160, 46), ring(160, 32, 180, 60, 7), line2(86, 46, 133, 46)];
  const bulbs = City.bulbs = [[7.7, 46], [134.3, 46], [24, 11.7], [104.7, 90], [137.3, 90], [8.7, 94], [41.3, 94]], disc = (c, r, t, only) => { for (let y = Math.floor(c[1] - r); y <= c[1] + r; y++) for (let x = Math.floor(c[0] - r); x <= c[0] + r; x++) if (hyp(x + .5 - c[0], y + .5 - c[1]) < r && only(T[y * W + x])) T[y * W + x] = t; };
  roads.forEach(r => strip(r, 4, SW, () => true));
  bulbs.forEach(c => disc(c, 5.3, SW, () => true));
  // praças e pátios
  rect(47, 26, 60, 34, CC, land); rect(88, 26, 100, 34, CC, land); rect(66, 25, 82, 28, PL, land); rect(48, 73, 61, 76, SW, land); rect(58, 64, 61, 74, SW, land); rect(86, 64, 89, 74, SW, land); rect(86, 73, 99, 76, SW, land);
  rect(47, 59, 60, 64, SW, land); rect(57, 50, 60, 60, SW, land); rect(88, 59, 100, 64, SW, land);  rect(48, 41, 60, 44, SW, land);
  rect(28, 31, 40, 34, CC, land); rect(28, 9, 42, 20, CC, land); rect(106, 119, 118, 121, SW, land); rect(119, 129, 133, 133, PL, land); rect(133, 119, 135, 131, SW, land); rect(118, 119, 134, 121, SW, land); rect(27, 54, 40, 63, CC, land); rect(20, 27, 22, 33, SW, land); rect(5, 50, 10, 59, DT, land);
  rect(110, 41, 137, 44, PL, land); rect(114, 50, 122, 56, PL, land); rect(126, 48, 130, 60, PL, land);
  rect(164, 45, 176, 50, CC, land); rect(162, 27, 189, 30, SW, land); rect(160, 64, 181, 76, CC, land); rect(168, 62, 171, 65, SW, land);
  rect(119, 94, 129, 109, PL, land); rect(100, 101, 119, 104, SW, land); rect(129, 103, 140, 106, SW, land); rect(118, 86, 129, 88, SW, land);
  rect(27, 79, 45, 90, CC, land); rect(9, 98, 19, 106, CC, land); rect(27, 98, 45, 105, CC, land); rect(11, 96, 15, 99, SW, land); rect(33, 96, 37, 99, SW, land); rect(5, 90, 20, 92, CC, land);
  rect(64, 32, 84, 62, SW, land); rect(65, 41, 83, 62, PL, land); roads.forEach(r => strip(r, 2, RD, () => true)); bulbs.forEach(c => disc(c, 3.95, RD, () => true));
  rect(44, 90, 60, 92, BR, t => t === V || t === G); rect(89, 90, 102, 92, BR, t => t === V || t === G);
  rect(72, 66, 75, 81, BR, t => t !== SW && t !== RD); rect(72, 66, 75, 68, SW);
  // jardim: anel, lago, regato e cascata
  const C = [74, 91]; for (let y = 78; y < 104; y++) for (let x = 54; x < 94; x++) if (T[y * W + x]) {
    const e = hyp((x + .5 - C[0]) / 12, (y + .5 - C[1]) / 8.2), l = hyp((x + .5 - C[0]) / 8.2, (y + .5 - C[1]) / 5);
    if (e > .84 && e < 1.04) T[y * W + x] = DT; if (l < 1 + Math.sin(x) * .05) T[y * W + x] = WA; else if (l < 1.22) T[y * W + x] = SD;
  }
  rect(72, 80, 75, 85, DT, land); rect(73, 95, 75, 104, WA, land); rect(72, 98, 76, 100, BR, t => t !== V);
  rect(84, 87, 90, 89, DT, land); rect(63, 88, 65, 90, DT, land);
  // ribeiros, lagos, areia e atalhos de terra
  const gr = t => t === G, wet = (cx, cy, rx, ry, sd) => { blob(cx, cy, rx, ry, SD, gr, 1.3, sd); blob(cx, cy, rx, ry, WA, t => t === SD || t === G, 1, sd); }, brook = (pts, h) => { strip(pts, h + .8, SD, gr); strip(pts, h, WA, t => t === SD || t === G || t === DT, .25); };
  wet(188.5, 44, 3, 6.5, 1); brook(curve([188.5, 48], [187, 56], [189.5, 62], [187, 70], [190, 82]), .95);
  wet(11.5, 105.5 + 5.5, 3.6, 2.2, 2);
  wet(135.5, 60.5, 3, 2.2, 3); wet(103.8, 109, 3, 2.4, 1);
  brook(curve([64.5, 8], [63.2, 11], [64.4, 14]), .9); wet(64, 13.8, 2.6, 2.6, 2);
  strip(curve([99, 29], [103, 33], [101.5, 38], [99, 42]), .8, DT, gr, .15); strip(curve([10, 60], [15, 62.6], [20, 60]), .8, DT, gr, .15); strip(curve([19, 31], [15, 32], [9, 31.4], [6, 37], [8, 42]), .8, DT, gr, .15);
  strip(curve([60, 75], [66, 71], [73.5, 69.4], [81, 71], [87, 75]), .85, DT, gr, .2); strip(curve([128, 56], [132, 58.6], [137, 54], [138, 46.5]), .8, DT, gr, .15); strip(curve([109, 43], [109.5, 36], [114, 29], [123, 27.4], [137, 30], [138, 41]), .8, DT, gr, .2);
  strip(curve([183, 40], [185, 36], [184, 28], [176, 17.4], [160, 16.6], [153.5, 24], [156, 34]), .85, DT, gr, .2); strip(curve([157, 58], [154, 66], [158, 76], [170, 79], [183, 76], [185, 64]), .85, DT, gr, .2);
  strip(curve([129, 106], [126, 110.4], [113, 109.6], [107, 104]), .8, DT, gr, .2); strip(curve([139, 80], [141, 84], [139.5, 88]), .7, DT, gr); strip(curve([19, 104], [23, 108], [30, 106]), .8, DT, gr, .2); strip(curve([14, 92], [7.5, 99], [8, 106]), .8, DT, gr, .15);
  strip(curve([126, 110.4], [122, 114], [119, 119.6], [112, 122], [106, 119]), .8, DT, gr, .2); strip(curve([119, 119.6], [127, 121], [133, 117], [132, 112], [126, 110.4]), .8, DT, gr, .2); strip(curve([123, 27.4], [120, 22], [124, 16.6], [131, 17], [134, 22], [130, 27.6]), .8, DT, gr, .2);
  // Baía do Borrão: lagoa grande, praia, passadiço e um ilhéu
  strip(curve([170.5, 84], [170, 88.5], [160, 91], [153, 97], [150, 99]), 1.7, PL, land); strip(curve([170, 88.5], [180, 90.5], [187, 94]), 1.7, PL, land); rect(156, 90, 166, 92, PL, land); rect(175, 89, 183, 91, PL, land);
  blob(172, 102.4, 16.5, 10.2, SD, gr, 1.06, 1.4); blob(172.5, 102.6, 12.6, 7.4, WA, t => t === SD || t === G, 1, 1.4); strip(curve([178, 108], [180.5, 112], [179.6, 119]), 1.5, WA, t => t !== V);
  blob(177, 101.6, 2.4, 1.9, SD, () => true, 1, 2); rect(165, 92, 167, 101, BR, t => t === WA || t === SD || t === G); rect(164, 100, 168, 102, BR, t => t === WA || t === SD);
  rect(170, 77, 173, 88, BR, t => t === V || t === G || t === DT); rect(140, 98, 152, 100, BR, t => t === V || t === G);
  land9({ rect, strip, curve, wet, blob, gr, line2 });
  City.roads = roads;

  // ---- objetos
  const S = City.statics, add = (...o) => { o.forEach(q => { if (q.light) { q.emit = true; City.lights.push({ x: q.x + q.w / 2, y: q.y + q.d / 2, r: q.lz ? 3.6 : 2.2, a: q.light, c: q.lc || '255,214,140' }); } S.push(q); }); };
  const B = (k, x, y) => { const b = bld(k, x, y); add(b); return b; };
  City.b = {
    ginasio: B('ginasio', 10, 34), pizza: B('pizza', 29, 35), casa: B('casa', 13, 24), armazem: B('armazem', 29, 24), estudio: B('estudio', 10, 51), roulote: B('roulote', 30, 51),
    hospital: B('hospital', 48, 16), casino: B('casino', 67, 14), disco: B('disco', 90, 16), banco: B('banco', 50, 34), mcstick: B('mcstick', 50, 66), super: B('super', 90, 65), armas: B('armas', 91, 35),
    apart: B('apart', 48, 52), loft: B('loft', 91, 51), barco: B('barco', 83, 82), mansao: B('mansao', 112, 32), castelo: B('castelo', 126, 31),
    uni: B('uni', 105, 76), escola: B('escola', 129.5, 78), cafe: B('cafe', 113, 95), dorm: B('dorm', 102, 95), inkcorp: B('inkcorp', 129.5, 95), fabrica: B('fabrica', 6, 81.5), obras: B('obras', 29.5, 86.5), contentor: B('contentor', 11, 100.5),
    stand: B('stand', 164.5, 36.3), skate: B('skate', 164.5, 50), relojoaria: B('relojoaria', 53.6 + 4.2, 17.4), praia: B('praia', 156.4, 84.2), farol: B('farol', 185.5, 88.5), vivenda: B('vivenda', 176, 83.4), mobilia: B('mobilia', 162, 18.6), esquadra: B('esquadra', 176, 19.4)
  };
  // candeeiros ao longo dos passeios
  for (let x = 12; x < 134; x += 9) if (at(x, 43) !== V && at(x, 43) !== RD && !(x > 40 && x < 47) && !(x > 63 && x < 84) && !(x > 101 && x < 109)) { add(lamp(x, 43.5)); if (!(x + 4 > 63 && x + 4 < 85) && at(x + 4, 48) !== RD && at(x + 4, 48) !== V) add(lamp(x + 4, 48.2)); }
  for (const y of [34, 40, 52, 58]) { add(lamp(59.5, y), lamp(64.2, y + 2), lamp(83.4, y), lamp(88.2, y + 2)); }
  for (const y of [28, 37, 53, 59]) add(lamp(21.4, y), lamp(26.2, y + 2)); for (const x of [68, 76]) add(lamp(x, 32.2), lamp(x, 27.4), lamp(x + 2, 66.2), lamp(x, 61.4));
  add(lamp(58, 32), lamp(90, 32.5), lamp(98, 27), lamp(71.4, 82), lamp(75.3, 86), lamp(61.5, 92), lamp(86.5, 92), lamp(70, 99.5), lamp(79, 98.8), lamp(126, 49), lamp(129.6, 56), lamp(112.6, 50), lamp(122.4, 55));
  for (const [x, y] of [[21.4, 66], [26.2, 70], [21.4, 75], [21.4, 84], [26.2, 87], [121.4, 53], [126.2, 58], [121.4, 65], [126.2, 70], [121.4, 80], [126.2, 83], [112, 86.3], [130, 86.3], [109, 92.2], [117, 92.2], [131, 92.2], [119.2, 98], [128.4, 100], [119.2, 106], [128.4, 107], [106, 102.3], [135, 104], [12, 90.4], [19, 96.2], [30, 90.3], [38, 96.2], [16.6, 98.4], [31, 98.4], [52, 89.4], [95, 92.2]]) add(lamp(x, y));
  // ATM: poucos, encostados a paredes
  const wall = (k, u) => [City.b[k].x + u, City.b[k].y + City.b[k].d]; City.atms = [wall('pizza', .5), wall('banco', .5), wall('super', .4), wall('casino', 1), wall('inkcorp', 6.9), wall('fabrica', 11.2), [119.2, 41.3]];
  City.atms.forEach(a => add(atm(a[0], a[1])));
  // Centro
  City.b.camara = B('camara', 68.5, 32.8);
  // a praça: câmara em cima, monumento no meio, uma fonte de cada lado, canteiros nos cantos e filas de árvores
  add(pencil(71, 49), fountain(66, 50.5), fountain(79, 50.5), flowers(3, 1, 0)(67.4, 45.6), flowers(3, 1, 1)(77.6, 45.6), flowers(3, 1, 2)(67.4, 57.4), flowers(3, 1, 0)(77.6, 57.4), bench(0)(68, 47), bench(0)(78.2, 47), bench(0)(68, 58.7), bench(0)(78.2, 58.7), flagP('#ffae00', '#101112')(67.2, 41.8), flagP('#c8402f', '#fff')(80.4, 41.8), lamp(70.6, 46.6), lamp(77, 46.6), lamp(70.6, 57), lamp(77, 57), topiary(65.4, 41.8), topiary(81.6, 41.8), cart(66, 60.4), umbrella('#c8402f')(79.8, 60), umbrella('#ffae00')(75.6, 59.8));
  for (const y of [44.4, 47.4, 55.2, 58]) add(tree(1, 'c')(64.6, y), tree(1, 'c')(82.4, y)); add( busStop(49, 48.7), busStop(91, 48.7), busStop(14.5, 48.7), busStop(115.9, 48.7), busStop(29, 96.3), mail(65.2, 43.2), bin(81.5, 42), bin(66.3, 27.2), hydrant(60 - .8, 43), hydrant(88.4, 60.5), hydrant(27, 43.2));
  add(ambulance(48.5, 27.5), parked('#4a8fe0')(54, 30.5), parked('#e8b72c')(90, 30.8), parked('#2b2836')(94.5, 30.8), dumpster(99.4, 24.5), dumpster(98.6, 70), crate(99.3, 22), crate(99.6, 23.1), umbrella('#f2c230')(48.4, 74));
  for (const x of [67.2, 70, 78, 80.4]) add(topiary(x, 25.2));
  add(tree(1, 'b')(47, 12), tree(2, 'b')(52, 13), tree(3, 'c')(58, 13), tree(1, 'b')(63.5, 14), tree(3, 'b')(83, 13), tree(1, 'c')(85, 18), tree(2, 'b')(86.5, 23), tree(2, 'c')(92, 12.5), tree(1, 'b')(47, 48.4 + 3), tree(3, 'c')(47, 65), tree(1, 'b')(46.8, 69), tree(2, 'b')(63, 67.8), tree(1, 'd')(64, 73.4), tree(2, 'd')(68, 67.6), tree(3, 'd')(77.6, 67.6), tree(1, 'd')(82.6, 68.4), tree(1, 'b')(83, 73.6), tree(2, 'c')(100, 67), tree(3, 'b')(100.6, 74), bush('b')(56, 77), bush('c')(94, 77), bench(0)(55, 74.8), bench(0)(93, 74.8), lamp(61.2, 69), lamp(85.4, 69), lamp(52, 76), lamp(97, 76), bin(57.4, 74), bin(98.4, 74), flowers(3, 1, 2)(67, 72.4), flowers(3, 1, 0)(78, 72.4), tree(3, 'b')(99.5, 58), tree(1, 'c')(100, 40), tree(1, 'e')(47, 37), tree(2, 'e')(47.2, 40), pine()(55, 11.7), pine(.8)(88, 12));
  add(flowers(3, 1, 2)(52.5, 32.4), bin(59, 60.4), parked('#c8402f', 1)(98.4, 60 - .4), tyres(89, 58));
  // Bairro do Carvão
  add(fence(5, .3)(14, 32.3), fence(.3, 3)(20 - .4, 23.4), tree(1, 'a')(9, 25), tree(2, 'a')(10.5, 29), tree(3, 'a')(7, 33), tree(1, 'a')(6, 39), tree(2, 'e')(5.4, 49), tree(3, 'a')(7.5, 60), tree(1, 'e')(13, 61.5), tree(2, 'a')(18, 62.5), tree(1, 'a')(28, 21.6), tree(3, 'a')(34, 21.5), tree(2, 'a')(39, 35), tree(1, 'a')(39, 50), pine(.8)(16, 21.8), pine()(19, 22));
  add(dumpster(38, 31.5), barrel(33, 33), barrel(30.5, 60.6), crate(28.2, 32), crate(39, 54.6), crate(38.8, 55.8), tyres(28, 55), tyres(28.3, 61.5), sofaOut(31.8, 61.9), hoop(27.2, 57.4), parked('#8a7a5a')(7, 55), parked('#6b7f72')(6, 52), mail(27.4, 42.4), bin(20.7, 49.4), bin(26.5, 50.5), umbrella('#c8402f')(37.2, 40.4), fence(9, .3, '#8a8f94')(29, 63.2), bench(1)(26.4, 39.8), flowers(2, 1, 1)(11, 42.2));
  // Jardim
  add(gazebo(60, 85), bench(0)(67, 85), bench(0)(79, 97), bench(0)(63, 97.4 - .2), bench(1)(60.8, 91), bench(1)(87, 91.5), umbrella('#e9518a')(82, 96), statue(77.4, 81.2), flowers(3, 1, 0)(66.5, 82), flowers(3, 1, 2)(77.3, 84.2), flowers(2, 1, 1)(84, 97), flowers(1, 3, 0)(58, 89), flowers(2, 2, 2)(68, 100 - .4), flowers(3, 1, 1)(62.5, 82.5), rail(3, .3)(100, 5));
  S.pop();
  add(tree(1, 'd')(64, 81), tree(2, 'd')(69.5, 81.4 + .9), tree(3, 'd')(79.8, 80.2), tree(1, 'c')(57, 87), tree(2, 'c')(57.5, 98 - .5), tree(3, 'c')(61, 100), tree(1, 'c')(66, 101), tree(2, 'd')(78, 101), tree(3, 'c')(83, 100), tree(1, 'd')(88, 97), tree(2, 'c')(90.5, 92), tree(1, 'c')(91, 88), tree(3, 'd')(59.5, 82.8), pine()(81, 82), pine(.8)(56.8, 92.3), bush('d')(70.5, 85.4 - .6), bush('d')(76.3, 84.9 + .7), bush('c')(86, 90 - .3), bush('c')(64.4, 93), bush('d')(84.8, 94));
  // Colina Dourada
  add(fountain(116.5, 51.5), pool(131.3, 51), umbrella('#e9518a')(136.5, 50.4), umbrella('#f2c230')(136.6, 53), statue(127.2, 57.6), telescope(129, 59), bench(0)(126.2, 59.5 + .6), parked('#d63a3a')(123.4 - .3, 38.5), flowers(3, 1, 2)(113, 42), flowers(3, 1, 0)(119, 42), topiary(111.2, 41.4), topiary(123, 43 - .4), topiary(125.4, 42.6), topiary(135.6, 42.4));
  for (let i = 0; i < 4; i++) add(topiary(113.4 + i * 2.4, 50), topiary(113.4 + i * 2.4, 55.2));
  add(hedge(6, .6)(112, 57.6), hedge(.6, 3)(112, 58.2), hedge(3, .6)(115, 59.6), hedge(.6, 2)(118.6, 58.2), hedge(6, .6)(112.6, 61.2), tree(1, 'c')(111, 28), tree(2, 'c')(116, 27), tree(1, 'd')(122, 28.6), tree(3, 'c')(124.4, 33), tree(2, 'c')(138, 37), tree(1, 'c')(138, 42), tree(2, 'c')(124, 51), tree(3, 'c')(124, 58), tree(1, 'd')(133, 57), tree(2, 'd')(136, 56), tree(1, 'c')(110, 52), tree(3, 'd')(137, 48), pine()(130, 27.4), pine()(121, 61.3), pine(.8)(133, 60), flowers(3, 1, 0)(131.5, 48.8 + .8));
  // Campus
  add(statue(123.4, 97), bench(0)(120.4, 101), bench(0)(126, 101), chess(121, 104.4), chess(125.6, 104.4), bikes(120.6, 95.2), news(127.2, 95), flagP('#2a6fb0', '#ffd23f')(119.6, 85.4), flagP('#c8402f', '#fff')(128.2, 85.4), booth2(128, 92.6), busStop(108, 92.6), umbrella('#6b452a')(119.8, 99), umbrella('#6b452a')(119.7, 96.8), swing(139.4, 81), hoop(140.6, 86), fence(7, .3, '#e8c84a')(131, 86.4 - .2), flowers(3, 1, 0)(106, 85.2), flowers(3, 1, 2)(114, 85.2), flowers(2, 1, 1)(123, 99.6), flowers(3, 1, 0)(130, 107), parked('#3aa6a0')(111, 104.6), bikes(110.4, 100), bin(118.4, 104.2), billboard(['INK U', 'INK U'], ['Learn the ropes. Draw the line.', 'Aprende a traçar o teu caminho.'], '#2a6fb0', '#ffd23f')(106, 106));
  add(tree(1, 'b')(101, 80), tree(2, 'e')(103, 77), tree(3, 'b')(120, 76.4), tree(1, 'e')(120, 81), tree(2, 'b')(127.6, 78), tree(3, 'e')(127, 75.2), tree(1, 'b')(139, 77.5), tree(2, 'b')(140.6, 93.6), tree(3, 'e')(140, 99), tree(1, 'b')(136, 109), tree(2, 'e')(130.4, 109.2), tree(3, 'b')(123, 110), tree(2, 'b')(110, 109), tree(3, 'b')(104, 105), tree(2, 'e')(100.6, 100), tree(1, 'b')(100.4, 95), pine()(134, 75.6), pine(.8)(108, 74.6), bush('b')(112, 105.6), bush('e')(128.6, 105));
  add(tree(1, 'b')(104, 112), tree(2, 'e')(103.6, 121), tree(3, 'b')(109, 125.4), tree(1, 'e')(115.6, 127), tree(3, 'e')(136.4, 125), tree(1, 'b')(138, 118), pine()(137, 113), pine(.8)(121, 110.6), bench(0)(113, 123.4), flowers(3, 1, 0)(105, 117.8), lamp(118.6, 120.6), lamp(105.6, 121), lamp(135.4, 121), umbrella('#ffae00')(113, 126));
  // Fundos da colina e pátio do carvão
  add(hedge(6, .6)(115, 13.4), hedge(.6, 3)(114.4, 14), hedge(6, .6)(128, 12.6), hedge(.6, 3)(136, 14), statue(127, 19.6), bench(0)(124.6, 14.6), lamp(121.6, 19), lamp(132.6, 19.6), tree(1, 'd')(113, 20), tree(2, 'c')(117.6, 18), tree(3, 'c')(136.8, 21), tree(1, 'c')(121, 11.4), pine()(125.4, 11), flowers(3, 1, 2)(125.6, 23.6), bush('c')(133, 24.2));
  add(tree(1, 'a')(9, 9), tree(2, 'a')(14, 7), tree(3, 'a')(17.4, 12), tree(1, 'e')(8.6, 17), tree(2, 'e')(33, 6), tree(3, 'a')(39, 7), pine()(12, 14), bench(1)(20.6, 17), lamp(20.8, 14), lamp(27.4, 19), lamp(20.8, 22), umbrella('#c8402f')(12.6, 18), sofaOut(15, 19.4), parked('#6b7f72')(35, 17.2), tyres(29, 18), barrel(40.4, 14), bin(27.2, 13), billboard(['BIKE SHOP ON CAMPUS', 'BICICLETAS NO CAMPUS'], ['Two wheels. No excuses.', 'Duas rodas. Zero desculpas.'], '#101112', '#ffae00')(11, 11));
  // Docas
  add(frameB(36.4, 80), crane(32, 80.6), mixer(35, 87.6), sand(41, 87), bricksP(37.8, 88.2), bricksP(39.4, 88.4), excav(28, 82), pipes(28.2, 79.6), cone2(28, 86), cone2(34.4, 86.2), barrier(36.6, 86), barrier(38.6, 86), cone2(40.8, 86.2), pStack(6.5, 90.1), pStack(12.4, 79.6), crate(18.4, 83), crate(18.4, 84.1), barrel(18.6, 86), contain('#c8402f', 2)(27.6, 98.2), contain('#3d8f4f', 1)(32.2, 98.2), contain('#2a6fb0', 2)(39, 98), contain('#e8a72c', 1)(28, 101), airship(34, 105.6), crate(33, 101.4), crate(33.2, 102.6), barrel(38, 101), barrel(38.8, 101.4), flagP('#e2573a', '#fff')(8.6, 98.4), sofaOut(18, 103), umbrella('#3aa6a0')(9.2, 104.2), billboard(['INK COLA', 'TINTA-COLA'], ['Stains your tongue. Worth it.', 'Mancha a língua. Compensa.'], '#c8402f', '#fff')(14, 107), parked('#8a7a5a')(20, 99), dumpster(27.4, 89));
  add(tree(1, 'a')(6, 98), tree(2, 'a')(6, 103), tree(3, 'a')(9, 109), tree(1, 'e')(20, 108), tree(2, 'a')(26, 108), tree(3, 'a')(30, 109), pine()(19.4, 79.6), pine(.8)(8, 79.6), tree(2, 'e')(44, 84), tree(1, 'a')(43.6, 107.5), bush('a')(17, 98));
  // mais vida na cidade antiga
  add(news(65, 34.8 - 1.2), booth2(82.6, 41.6), bikes(57.4, 57), billboard(['INK COLA', 'TINTA-COLA'], ['Stains your tongue. Worth it.', 'Mancha a língua. Compensa.'], '#c8402f', '#fff')(11, 31 - .4), chess(86 + 4.4, 90 - 1.2), flagP('#e8b72c', '#8a5bb0')(125, 42), bikes(27.4, 51.6));
  // guardas das pontes
  for (const z of BOWS) for (const sd of [-3.55, 3.55]) { const n = z.b - z.a - 4; let p = null; for (let i = 0; i <= n; i++) { const u = z.a + 2 + i, q = z.v ? bow(z.c + sd, u) : bow(u, z.c + sd), o = z.v ? islAt(q[0] + Math.sign(sd) * 2.2, q[1]) : islAt(q[0], q[1] + Math.sign(sd) * 2.2); if (p && !o) add(railSeg(p, q)); p = q; } }
  for (let x = 46; x < 56; x += 3) add(rail(3, .25)(x, 90), rail(3, .25)(x, 91.75)); for (let x = 92; x < 99; x += 3) add(rail(3, .25)(x, 90), rail(3, .25)(x, 91.75)); for (let x = 143; x < 149; x += 3) add(rail(3, .25)(x, 98), rail(3, .25)(x, 99.75)); for (let y = 80; y < 83; y += 3) add(rail(.25, 3)(170, y), rail(.25, 3)(172.75, y));
  for (const [a, b] of [[41, 47], [102, 109]]) for (let x = a; x < b; x += 3) add(rail(3, .25)(x, 42), rail(3, .25)(x, 49.75));
  for (let y = 71; y < 80; y += 3) add(rail(.25, 3)(72, y), rail(.25, 3)(74.75, y));
  add(rail(4, .25)(72, 98), rail(4, .25)(72, 99.75));
  // semáforos: ph = direções com verde em cada fase (0 leste, 1 sul, 2 oeste, 3 norte)
  City.sigs = [[22, 44, 26, 48], [60, 44, 64, 48], [84, 44, 88, 48], [122, 44, 126, 48, [[0], [2], [3]]], [22, 92, 26, 96, [[0, 2], [1]]], [122, 88, 126, 92, [[0, 2], [1]]]].map((b, i) => ({ x0: b[0], y0: b[1], x1: b[2], y1: b[3], ph: b[4] || [[0, 2], [1, 3]], off: i * 3.7 }));
  City.sigs.forEach(s => { for (const [x, y] of [[s.x0 - .75, s.y0 - .75], [s.x1 + .35, s.y0 - .75], [s.x0 - .75, s.y1 + .35], [s.x1 + .35, s.y1 + .35]]) { const p = sigPole(x, y); p.sig = s; S.push(p); } });
  motorMile(add); blotBay(add); build9(add);   // nada em cima das pontes de madeira nem à saída delas (2 casas para lá da última tábua)
  const onBridge = s => { const c = s.col || [0, 0, s.w, s.d], x0 = s.x + c[0], y0 = s.y + c[1], x1 = x0 + c[2], y1 = y0 + c[3]; for (let y = Math.floor(y0) - 2; y < y1 + 2; y++) for (let x = Math.floor(x0) - 2; x < x1 + 2; x++) if (at(x, y) === BR) { const inX = x1 > x && x0 < x + 1, inY = y1 > y && y0 < y + 1; if (inX && inY) return true; const we = at(x - 1, y) === BR || at(x + 1, y) === BR, ns = at(x, y - 1) === BR || at(x, y + 1) === BR; if ((inY && we && !(at(x, y - 1) !== BR && at(x, y + 1) !== BR)) || (inX && ns && !(at(x - 1, y) !== BR && at(x + 1, y) !== BR))) return true; } return false; };
const big = [...PLACES.posto.map(q => posto(...q)), ...PLACES.oficina.map(q => oficina(...q)), ...PLACES.garagem.map(q => boxgar(...q)), ...PLACES.skip.map(q => skip(['#3f7a52', '#c8693f', '#2b6a8f', '#6b6f78'][q[2]])(q[0], q[1]))]; big.forEach(b => { b.big = 1; if (b.k.startsWith('skip')) b.pad = [0, .9]; else b.pad = b.k === 'posto' ? [2.4, 2.6] : [.3, 3.4]; });
  for (let i = S.length - 1; i >= 0; i--) { const s = S[i]; if (!s.bld && !/^(rseg|rail|sig|atm)/.test(s.k) && big.some(b => s.x + s.w > b.x - b.pad[0] && s.x < b.x + b.w + b.pad[0] && s.y + s.d > b.y - .3 && s.y < b.y + b.d + b.pad[1])) S.splice(i, 1); } City.lights = City.lights.filter(l => S.some(s => s.light && Math.abs(s.x + s.w / 2 - l.x) < .01 && Math.abs(s.y + s.d / 2 - l.y) < .01) || !S.length); add(...big);
const BS = S.filter(s => s.bld); for (const b of [...BS, ...big]) for (let y = Math.floor(b.y); y < b.y + b.d; y++) for (let x = Math.floor(b.x); x < b.x + b.w; x++) if ([DT, SD, WA].includes(at(x, y)) && b.k !== 'Bbarco') T[y * W + x] = G; City.statics = S.filter(s => { if (s.bld || s.big || s.k.startsWith('rseg')) return true; if (!/^(atm|sig|rail)/.test(s.k) && BS.some(b => s.x + s.w / 2 > b.x + .2 && s.x + s.w / 2 < b.x + b.w - .2 && s.y + s.d / 2 > b.y + .2 && s.y + s.d / 2 < b.y + b.d - .2)) return false; if (!/^rail/.test(s.k) && onBridge(s)) return false; const c = s.col || [0, 0, s.w, s.d]; return [[c[0] + .1, c[1] + .1], [c[0] + c[2] - .1, c[1] + c[3] - .1], [c[0] + .1, c[1] + c[3] - .1], [c[0] + c[2] - .1, c[1] + .1]].every(q => { const t = at(s.x + q[0], s.y + q[1]); return t !== V && t !== WA && t !== RD || /^rail/.test(s.k); }); });
  finishScene(City);

  // ---- pinturas no chão
  const D = City.decals, dec = (x0, y0, x1, y1, fn) => D.push({ x0, y0, x1, y1, fn });
  const dash = (x0, y0, x1, y1) => dec(Math.min(x0, x1) - 1, Math.min(y0, y1) - 1, Math.max(x0, x1) + 1, Math.max(y0, y1) + 1, g => { g.strokeStyle = '#d9ae3a'; g.lineWidth = .13; g.setLineDash([1, 1]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); });
  for (const [a, b] of [[11, 19], [29, 57], [91, 119], [129, 131]]) dash(a, 46, b, 46); const dashB = (c, a, b, v) => { const q = i => v ? bow(c, i) : bow(i, c), n = q((a + b) / 2), m = Math.abs(n[v ? 0 : 1] - c) + 1; dec(v ? c - m : a, v ? a : c - m, v ? c + m : b, v ? b : c + m, g => { g.strokeStyle = '#d9ae3a'; g.lineWidth = .13; g.setLineDash([1, 1]); g.beginPath(); for (let i = a; i <= b; i += .5) g.lineTo(...q(i)); g.stroke(); g.setLineDash([]); }); };
  dash(24, 15, 24, 41); dashB(24, 51, 89, 1); dash(24, 99, 24, 129); dashB(124, 51, 85, 1); dashB(46, 139, 157, 0);
  for (const x of [62, 86]) { dash(x, 34, x, 41); dash(x, 51, x, 60); } dash(66, 30, 82, 30); dash(66, 64, 82, 64); dash(108, 90, 119, 90); dash(129, 90, 134, 90); dash(12, 94, 19, 94); dash(29, 94, 38, 94);
  for (const c of City.bulbs) dec(c[0] - 4, c[1] - 4, c[0] + 4, c[1] + 4, g => { g.fillStyle = '#7fa052'; g.strokeStyle = '#cfc8b6'; g.lineWidth = .16; g.beginPath(); g.arc(c[0], c[1], .85, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e9518a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(c[0] + Math.cos(i * 1.26) * .45, c[1] + Math.sin(i * 1.26) * .45, .13, 0, 7); g.fill(); } });
  const zebra = (x, y, w, d) => dec(x, y, x + w, y + d, g => { g.fillStyle = '#ddd8ca'; const n = Math.round(Math.max(w, d) / .8); for (let i = 0; i < n; i++) w > d ? g.fillRect(x + i * .8 + .15, y + .1, .45, d - .2) : g.fillRect(x + .1, y + i * .8 + .15, w - .2, .45); });
  for (const s of City.sigs) { const rd = (x, y) => at(x, y) === RD, st = (a, b, c, d) => dec(Math.min(a, c) - .3, Math.min(b, d) - .3, Math.max(a, c) + .3, Math.max(b, d) + .3, g => { g.strokeStyle = '#ddd8ca'; g.lineWidth = .22; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
    if (rd(s.x0 - 1.5, s.y0 + 2)) { zebra(s.x0 - 1.9, s.y0, 1.6, 4); st(s.x0 - 2.3, s.y0 + 2.1, s.x0 - 2.3, s.y1 - .2); } if (rd(s.x1 + 1.5, s.y0 + 2)) { zebra(s.x1 + .3, s.y0, 1.6, 4); st(s.x1 + 2.3, s.y0 + .2, s.x1 + 2.3, s.y0 + 1.9); }
    if (rd(s.x0 + 2, s.y0 - 1.5)) { zebra(s.x0, s.y0 - 1.9, 4, 1.6); st(s.x0 + .2, s.y0 - 2.3, s.x0 + 1.9, s.y0 - 2.3); } if (rd(s.x0 + 2, s.y1 + 1.5)) { zebra(s.x0, s.y1 + .3, 4, 1.6); st(s.x0 + 2.1, s.y1 + 2.3, s.x1 - .2, s.y1 + 2.3); } }
  zebra(72, 62, 3.2, 4); zebra(72, 28, 3.2, 4); zebra(110, 88, 3.2, 4); zebra(132, 88, 3.2, 4); zebra(12, 92, 2.4, 4); zebra(33, 92, 2.4, 4);
  dec(27, 98, 45, 105, g => { g.strokeStyle = '#e8c84a'; g.lineWidth = .12; g.setLineDash([.8, .4]); g.strokeRect(33.4, 101, 10.4, 3.6); g.setLineDash([]); }); dec(119, 94, 129, 109, g => { g.strokeStyle = 'rgba(90,80,60,.5)'; g.lineWidth = .1; for (const r of [1.8, 2.5, 3.6]) { g.beginPath(); g.arc(124, 98, r, 0, 7); g.stroke(); } });
  dec(28.5, 56, 38, 62, g => { g.fillStyle = '#7f6a62'; g.fillRect(28.5, 56, 9.5, 5.2); g.strokeStyle = '#e8dfc8'; g.lineWidth = .1; g.strokeRect(28.8, 56.3, 8.9, 4.6); g.beginPath(); g.moveTo(33.2, 56.3); g.lineTo(33.2, 60.9); g.stroke(); g.beginPath(); g.arc(33.2, 58.6, .9, 0, 7); g.stroke(); g.beginPath(); g.arc(28.8, 58.6, 1.8, -1.57, 1.57); g.stroke(); g.save(); g.translate(35.7, 59.7); g.scale(.012, .012); g.font = '100px Bangers'; g.fillStyle = '#c22f2b'; g.textAlign = 'center'; g.fillText(L('RISCOS'), 0, 0); g.restore(); });
  dec(89, 28, 99, 34, g => { g.save(); g.translate(95.2, 29); g.scale(.011, .011); g.font = '100px Bangers'; g.fillStyle = '#7c4fb8'; g.textAlign = 'center'; g.fillText(L('BORRÕES'), 0, 0); g.restore(); });
  dec(47, 26, 60, 34, g => { g.strokeStyle = '#e8e4d6'; g.lineWidth = .1; for (let i = 0; i < 4; i++) { g.strokeRect(47.8 + i * 3, 30, 3, 2); } g.save(); g.translate(55.3, 29); g.scale(.012, .012); g.font = '100px "Lilita One"'; g.fillStyle = '#e8e4d6'; g.textAlign = 'center'; g.fillText(L('URGÊNCIAS'), 0, 0); g.restore(); });
  dec(66, 25, 82, 28.2, g => { g.fillStyle = '#b5293a'; g.fillRect(72.9, 24, 2.2, 4); g.strokeStyle = '#e8b72c'; g.lineWidth = .14; g.beginPath(); g.moveTo(73, 24); g.lineTo(73, 28); g.moveTo(75, 24); g.lineTo(75, 28); g.stroke(); });
  dec(65, 41, 83, 62, g => { g.fillStyle = 'rgba(170,120,70,.2)'; g.fillRect(72.4, 41, 3.2, 21); g.fillRect(65, 50.4, 18, 3.2); g.fillStyle = '#d8caa8'; g.beginPath(); g.arc(74, 52, 5.2, 0, 7); g.fill(); g.strokeStyle = 'rgba(90,70,45,.6)'; g.lineWidth = .12; for (const r of [3.3, 4.6, 5.2]) { g.beginPath(); g.arc(74, 52, r, 0, 7); g.stroke(); } for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + .1, c = a - .1; g.fillStyle = i % 4 ? 'rgba(168,104,52,.5)' : '#a8683e'; g.beginPath(); g.moveTo(74 + Math.cos(a) * 4.6, 52 + Math.sin(a) * 4.6); g.lineTo(74 + Math.cos(b) * 3.3, 52 + Math.sin(b) * 3.3); g.lineTo(74 + Math.cos(c) * 3.3, 52 + Math.sin(c) * 3.3); g.closePath(); g.fill(); } g.strokeStyle = 'rgba(90,70,45,.4)'; g.strokeRect(65.6, 41.6, 16.8, 19.8); });
  // territórios dos gangues
  City.turfs = [{ id: 'R', n: 'Os Riscos', x: 33, y: 58.5, r: 7, c: '#c22f2b' }, { id: 'R', n: 'Os Riscos', x: 34, y: 32.5, r: 5, c: '#c22f2b' }, { id: 'P', n: 'Os Borrões', x: 94, y: 29.5, r: 6, c: '#7c4fb8' }, { id: 'E', n: GANGS.E.n, x: 170.5, y: 70, r: 6.5, c: GANGS.E.c }, { id: 'S', n: GANGS.S.n, x: 36, y: 101.5, r: 5, c: GANGS.S.c }, { id: 'G', n: GANGS.G.n, x: 127, y: 18, r: 5.5, c: GANGS.G.c }, { id: 'C', n: GANGS.C.n, x: 127, y: 116.5, r: 5.5, c: GANGS.C.c }];
  // rotas do trânsito (condução pela direita): cantos arredondados e rotundas nas pontas, para os carros virarem de forma natural
  const turn = (c, d) => { const [x, y] = c, f = [[1, 0], [0, 1], [-1, 0], [0, -1]][d], r = [-f[1], f[0]], q = (a, b) => [x + f[0] * a + r[0] * b, y + f[1] * a + r[1] * b]; return [q(-3.4, 1), q(-1.7, 2.05), q(2.05, 2.05), q(2.05, -2.05), q(-1.7, -2.05), q(-3.4, -1)]; }, U = City.bulbs;
  City.paths = [
    mkPath([...turn(U[1], 0), [87, 45], [87, 29], [61, 29], [61, 45], ...turn(U[0], 2), [61, 47], [61, 65], [87, 65], [87, 47]]), mkPath([[63, 31], [85, 31], [85, 63], [63, 63]]), mkPath([[61, 65], [87, 65], [87, 29], [61, 29]], 4.4),
    mkPath([...turn(U[2], 3), [23, 93], ...turn(U[5], 2), ...turn(U[6], 0), [25, 93]]), mkPath([[125, 47], ...turn(U[1], 0), [123, 45], [123, 89], ...turn(U[3], 2), ...turn(U[4], 0), [125, 89]]),
    mkPath([[161, 33], [179, 33], [179, 59], [161, 59]], 6), mkPath([[159, 61], [181, 61], [181, 31], [159, 31]], 8)];
})();

// minimapa pré-desenhado (projeção igual à do jogo)
let MapImg;
const MK = 5, MOX = H * MK / 1 + 4;
const mapPt = (x, y) => [(x - y) * MK / 1 + MOX, (x + y) * MK / 2 + 4];
// sombras do sol: todos os objetos deitam sombra para o mesmo lado, e há uma mancha escura no pé de cada um
function groundShade(g, x0, y0) {
  const near = City.statics.filter(s => s.h > .45 && s.x1 + 4 > x0 && s.x - 1 < x0 + CH && s.y1 + 3 > y0 && s.y - 1 < y0 + CH && !/^(sigp|rail|contn)/.test(s.k)); g.save(); g.beginPath();
  for (const s of near) { const l = Math.min(3.2, s.h * (s.bld ? .42 : .34)), dx = l, dy = l * .42; if (s.soft || /^(tree|pine|bush|topi)/.test(s.k)) { const a = s.x + .5 + dx * .8, b = s.y + .5 + dy * .8; g.moveTo(a + .95, b); g.ellipse(a, b, .95 + l * .25, .62, .3, 0, 7); continue; } g.moveTo(s.x, s.y1); g.lineTo(s.x + dx, s.y1 + dy); g.lineTo(s.x1 + dx, s.y1 + dy); g.lineTo(s.x1 + dx, s.y + dy); g.lineTo(s.x1, s.y); g.lineTo(s.x1, s.y1); g.closePath(); }
  g.fillStyle = 'rgba(38,24,72,.2)'; g.fill('nonzero'); Ink.shadeDots(g); g.restore();
  for (const s of near) if (s.bld) { g.strokeStyle = 'rgba(30,18,50,.16)'; for (const w of [.9, .5]) { g.lineWidth = w; g.beginPath(); g.moveTo(s.x, s.y1); g.lineTo(s.x1, s.y1); g.lineTo(s.x1, s.y); g.stroke(); } }
}
