'use strict';
// ---------------------------------------------------------------- núcleo: projeção isométrica e desenho
const TW = 32, TH = 16, HZ = 34;             // meio-losango e altura de uma unidade
const INK = '#17151a', LK = .6, SOFT = '#2c2536';
// contorno: em vez de preto, uma versão escura da própria cor. Dá um traço fino e mais quente
const _ol = new Map(); function ol(f) { if (typeof f !== 'string' || f[0] !== '#') return SOFT; let r = _ol.get(f); if (!r) { r = mix(shade(f, -.66), SOFT, .42); _ol.set(f, r); } return r; }
// IA e IB rodam o mundo à volta do eixo vertical (1 e 1 = vista de sempre). CA e CB são os do rato, que valem fora do desenho
let IA = 1, IB = 1, CA = 1, CB = 1, CAP = null, FRONT = 0;
let T21 = null;
let FL22 = null, WRP = null;   // WRP entorta um desenho ao longo de um eixo: { h, f }
const iso = (x, y, z = 0) => { if (WRP) { if (WRP.h) y += WRP.f(x); else x += WRP.f(y); } if (FL22) [x, y] = FL22.pt(x, y, x > FL22.W + .32); if (T21) { const q = T21.m(x, y), p = [(q[0] * IA - q[1] * IB) * TW, (q[0] * IB + q[1] * IA) * TH - z * HZ]; p.w21 = [q[0], q[1], z]; T21.see(p.w21); return p; } const p = [(x * IA - y * IB) * TW, (x * IB + y * IA) * TH - z * HZ]; if (CAP) CAP.tag(p, x, y, z); if (OCC && !OCC.in) OCC.add(p[0] - 34, p[1] - 42, p[0] + 34, p[1] + 14, z); return p; };
// ensaio a seco de um edifício: aponta o que já está em cima do telhado, para a tralha nunca calhar em cima de outra coisa
let OCC = null;
const occRun = o => { if (o.w * o.d < 22) return null; const l = [], q = { l, in: 0, add(a, b, c, d, z) { l.push([a, b, c, d, z]); } }, g = document.createElement('canvas').getContext('2d'), s = _seed; OCC = q; try { o.draw(g); } finally { OCC = null; } _seed = s; return l; };
const occBox = (x, y, z, w, d, h, f) => { if (!OCC) return f(); OCC.in++; try { f(); } finally { OCC.in--; } if (OCC.in || w < .3 && d > 3 || d < .3 && w > 3) return; OCC.add((x - y - d) * TW, (x + y) * TH - (z + h) * HZ, (x + w - y) * TW, (x + w + y + d) * TH - z * HZ, z + h); };
const unIso = (sx, sy) => [(sx / TW * CA + sy / TH * CB) / 2, (sy / TH * CA - sx / TW * CB) / 2];
// direção do mundo vista no ecrã
const scr2 = (x, y) => [(x * CA - y * CB) * TW, (x * CB + y * CA) * TH];
// desenhar com a vista de sempre, seja qual for a rotação do mundo
const flat = f => { const a = IA, b = IB; IA = IB = 1; try { return f(); } finally { IA = a; IB = b; } };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot;
const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const eur = n => LANG === 'pt' ? Math.floor(n).toLocaleString('de-DE').replace(/\./g, "\u00a0") + "\u00a0€" : '€' + Math.floor(n).toLocaleString('en-GB');
function hash(x, y = 0) { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

const _sh = new Map(), hex6 = h => h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h;
function shade(hex, f) {                      // f>0 clareia, f<0 escurece
  const k = hex + f; let r = _sh.get(k); if (r) return r;
  const n = parseInt(hex6(hex).slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255]
    .map(v => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)));
  r = '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); _sh.set(k, r); return r;
}
function mix(a, b, t) {
  const p = h => { const n = parseInt(hex6(h).slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join('');
}

// Cada sprite é desenhado duas vezes: normal, e uma passagem só com o que brilha à noite (EMIT).
let EMIT = false, _seed = 1;
const R = () => { _seed = (_seed * 16807) % 2147483647; return _seed / 2147483647; };

function poly(g, pts, fill, stroke = INK, lw = 2) {
  if (g.cap && g.cap.poly(g, pts, fill, stroke, lw)) return;
  if (EMIT) return;
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke === INK ? ol(fill) : stroke; g.lineWidth = lw * LK; g.lineJoin = 'round'; g.stroke(); }
}
const P = (...a) => a.map(q => iso(...q));
function box(g, x, y, z, w, d, h, col, o = {}) { if (OCC) return occBox(x, y, z, w, d, h, () => 0); if (g.cap && g.cap.box(g, x, y, z, w, d, h, col, o)) return;
  if (IA !== 1 || IB !== 1) { const X = x + w, Y = y + d, Z = z + h, st = o.stroke === undefined ? INK : o.stroke, lw = o.lw || 2, c = o.s || col, y1 = IA > 0 ? Y : y, x1 = IB > 0 ? X : x; poly(g, P([x, y1, z], [X, y1, z], [X, y1, Z], [x, y1, Z]), IA > 0 ? c : shade(c, -.3), st, lw); poly(g, P([x1, Y, z], [x1, y, z], [x1, y, Z], [x1, Y, Z]), IB > 0 ? o.e || shade(c, -.24) : shade(c, -.08), st, lw); return poly(g, P([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]), o.top || shade(col, .16), st, lw); }
  const X = x + w, Y = y + d, Z = z + h, st = o.stroke === undefined ? INK : o.stroke, lw = o.lw || 2;
  poly(g, P([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]), o.s || col, st, lw);
  poly(g, P([X, Y, z], [X, y, z], [X, y, Z], [X, Y, Z]), o.e || shade(o.s || col, -.24), st, lw);
  poly(g, P([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]), o.top || shade(col, .16), st, lw);
  if (!EMIT && st && h > .3 && w + d > 1.4) { const a = iso(x, Y, Z), b = iso(X, Y, Z), c = iso(X, y, Z); g.beginPath(); g.moveTo(a[0] + 1.5, a[1] + 1.4); g.lineTo(b[0], b[1] + 1.5); g.lineTo(c[0] - 1.5, c[1] + 1.4); g.strokeStyle = 'rgba(255,250,232,.38)'; g.lineWidth = 1.1; g.stroke(); }
  if (!EMIT && h > 1.9 && w + d > 8) { wash(g, P([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]), 0); wash(g, P([X, Y, z], [X, y, z], [X, y, Z], [X, Y, Z]), 1); }
}
// luz e grafite nas paredes grandes: claro em cima, escuro em baixo, e traços de lápis na face à sombra
function wash(g, p, dark) {
  g.save(); g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.clip();
  const ys = p.map(q => q[1]), xs = p.map(q => q[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), x0 = Math.min(...xs), x1 = Math.max(...xs), G = g.createLinearGradient(0, y0, 0, y1);
  G.addColorStop(0, dark ? 'rgba(255,240,210,.04)' : 'rgba(255,244,214,.2)'); G.addColorStop(.55, 'rgba(255,244,214,0)'); G.addColorStop(1, 'rgba(28,18,48,.26)'); g.fillStyle = G; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.strokeStyle = dark ? 'rgba(23,18,34,.17)' : 'rgba(23,18,34,.09)'; g.lineWidth = 1.5; const n = (x1 - x0) / (dark ? 11 : 30); for (let i = 0; i < n; i++) { const X = x0 + R() * (x1 - x0), Y = dark ? y0 + R() * (y1 - y0) : y1 - R() * (y1 - y0) * .35, L = 12 + R() * 26; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(X + k * 5, Y + k); g.lineTo(X + k * 5 - L * .55, Y + L + k); g.stroke(); } }
  Ink.wall(g, p, dark);
  g.restore();
}
// planos: S = fachada virada a +y, E = fachada virada a +x, T = horizontal
function on(g, a, b, c, d, p, fn, k, w) { if (g.cap) return g.cap.on(g, k, w, fn); if (FRONT && (k === 'S' && IA < .06 || k === 'E' && IB < .06)) return; if (OCC) { OCC.in++; try { fn(g); } finally { OCC.in--; } return; } g.save(); g.transform(a, b, c, d, p[0], p[1]); fn(g); g.restore(); }
const onS = (g, x, y, z, fn) => on(g, TW * IA, TH * IB, 0, HZ, iso(x, y, z), fn, 'S', [x, y, z]);
const onE = (g, x, y, z, fn) => on(g, TW * IB, -TH * IA, 0, HZ, iso(x, y, z), fn, 'E', [x, y, z]);
const onT = (g, x, y, z, fn) => on(g, TW * IA, TH * IB, -TW * IB, TH * IA, iso(x, y, z), fn, 'T', [x, y, z]);

function rr(g, x, y, w, h, fill, lw = .055, st = INK) {
  if (EMIT) return;
  if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
  if (lw) { g.strokeStyle = st === INK ? ol(fill) : st; g.lineWidth = lw * LK; g.strokeRect(x, y, w, h); }
}
function circ(g, x, y, r, fill, lw = .055, st = INK) {
  if (EMIT) return;
  g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw) { g.strokeStyle = st === INK ? ol(fill) : st; g.lineWidth = lw * LK; g.stroke(); }
}
function line(g, pts, st = INK, lw = .055) {
  if (EMIT) return;
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  g.strokeStyle = st === INK ? SOFT : st; g.lineWidth = lw * .72; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}
function shape(g, pts, fill, lw = .055, st = INK) { poly(g, pts, fill, lw ? st : null, lw); }
function txt(g, s, x, y, size, fill = INK, font = 'Lilita One', maxW) {
  if (EMIT) return; rawTxt(g, s, x, y, size, fill, font, maxW);
}
function rawTxt(g, s, x, y, size, fill, font, maxW, stroke) {
  s = L(s); g.save(); g.translate(x, y); let k = size / 100; g.scale(k, k);
  g.font = `${font === 'Play' ? 'bold ' : ''}100px "${font}", "Comic Sans MS", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (maxW) { const m = g.measureText(s).width * k; if (m > maxW) g.scale(maxW / m, maxW / m); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 16; g.lineJoin = 'round'; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
}
function neon(g, s, x, y, size, col, font = 'Lilita One', maxW) {   // letras que acendem
  if (EMIT) { g.shadowColor = col; g.shadowBlur = 14; rawTxt(g, s, x, y, size, shade(col, .35), font, maxW); g.shadowBlur = 0; }
  else rawTxt(g, s, x, y, size, col, font, maxW, INK);
}
function bulb(g, x, y, r, col) {
  if (EMIT) { g.fillStyle = shade(col, .3); g.shadowColor = col; g.shadowBlur = 10; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.shadowBlur = 0; }
  else circ(g, x, y, r, col, .03);
}
function glow(g, x, y, w, h, col) { if (EMIT) { g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 12; g.fillRect(x, y, w, h); g.shadowBlur = 0; } else rr(g, x, y, w, h, col); }
function win(g, x, y, w, h, o = {}) {
  const lit = R() < (o.p === undefined ? .6 : o.p), c = o.glass || '#7fb7d6';
  if (EMIT) {                                      // luz de dentro: caixilho à volta, travessas às escuras, mais quente em baixo
    if (!lit) return; const m = Math.min(.09, w * .12), X = x + m, Y = y + m, W1 = w - m * 2, H1 = h - m * 2, k = Math.floor(x * 7 + y * 3) % 3 | 0, c0 = o.lit || ['#ffd08a', '#ffc470', '#ffdca0'][k] || '#ffd08a', q = g.createLinearGradient(0, Y, 0, Y + H1); q.addColorStop(0, shade(c0, -.34)); q.addColorStop(.55, shade(c0, -.1)); q.addColorStop(1, c0); g.fillStyle = q;
    const cx = o.cross ? .05 : 0, a = o.cross ? [[X, W1 / 2 - cx], [X + W1 / 2 + cx, W1 / 2 - cx]] : [[X, W1]], b = o.cross ? [[Y, H1 / 2 - cx], [Y + H1 / 2 + cx, H1 / 2 - cx]] : [[Y, H1]]; for (const [u, v] of a) for (const [p, r] of b) g.fillRect(u, p, v, r);
    if (k === 1 && w < 1.8) { g.fillStyle = 'rgba(90,40,30,.5)'; g.fillRect(X, Y, W1 * .22, H1); g.fillRect(X + W1 * .78, Y, W1 * .22, H1); } return;
  }
  rr(g, x, y, w, h, c, .07, o.frame || INK);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(x + w * .15, y + h); g.lineTo(x + w * .6, y); g.lineTo(x + w * .85, y); g.lineTo(x + w * .4, y + h); g.fill(); g.restore();
  if (o.cross) { line(g, [[x + w / 2, y], [x + w / 2, y + h]]); line(g, [[x, y + h / 2], [x + w, y + h / 2]]); }
  if (o.sill) rr(g, x - .08, y + h, w + .16, .12, o.sill);
}
// janelas à volta de um tambor redondo: seguem a curva e estreitam para os lados
function drumWin(g, x, y, z, r, h, n) { if (g.cap) return g.cap.drum(g, x, y, z, r, h, n);
  const c = iso(x, y, z), RX = r * TW * 1.414, RY = r * TH * 1.414, H1 = h * HZ, s = .13; for (let i = 0; i < n; i++) { const a = Math.PI * (.14 + .72 * i / (n - 1)), p = [a - s, a, a + s].map(q => [c[0] - Math.cos(q) * RX, c[1] + Math.sin(q) * RY]); g.beginPath(); g.moveTo(p[0][0], p[0][1]); g.lineTo(p[1][0], p[1][1]); g.lineTo(p[2][0], p[2][1]); g.lineTo(p[2][0], p[2][1] - H1 * .8); g.quadraticCurveTo(p[1][0], p[1][1] - H1 * 1.2, p[0][0], p[0][1] - H1 * .8); g.closePath(); if (EMIT) { const q = g.createLinearGradient(0, c[1] - H1, 0, c[1] + RY); q.addColorStop(0, '#d89a4a'); q.addColorStop(1, '#ffd890'); g.fillStyle = q; g.fill(); } else { g.fillStyle = shade('#7fb7d6', -.12 * i / n); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke(); g.lineWidth = 1; g.beginPath(); g.moveTo(...p[1]); g.lineTo(p[1][0], p[1][1] - H1); g.stroke(); } }
}
function door(g, x, y, w, h, col, o = {}) {
  rr(g, x - .1, y - .1, w + .2, h + .1, o.frame || shade(col, -.35));
  if (o.glass) {
    if (EMIT) { g.fillStyle = o.lit || '#ffe2a0'; g.fillRect(x, y, w, h); return; }
    rr(g, x, y, w / 2, h, '#9fd0e6'); rr(g, x + w / 2, y, w / 2, h, '#8cc2dc');
    line(g, [[x + w / 2 - .12, y + h * .45], [x + w / 2 - .12, y + h * .62]], INK, .06); line(g, [[x + w / 2 + .12, y + h * .45], [x + w / 2 + .12, y + h * .62]], INK, .06);
  } else {
    rr(g, x, y, w, h, col); rr(g, x + w * .18, y + h * .1, w * .64, h * .32, shade(col, .15), .035); circ(g, x + w * .82, y + h * .56, .06, '#e8c65a', .025);
  }
}
function bricks(g, w, h, col, n = 60) {       // meia dúzia de tijolos soltos, como num desenho à mão
  for (let i = 0; i < n; i++) { const x = R() * (w - .5), y = Math.max(.02, Math.min(h - .2, Math.floor(R() * h * 5) / 5)); if (!EMIT) { g.strokeStyle = col; g.lineWidth = .035; g.strokeRect(x, y, .38, .17); } }
}
function awning(g, x, y, w, h, a, b) {
  const n = Math.max(3, Math.round(w / .5)), s = w / n;
  for (let i = 0; i < n; i++) { if (EMIT) continue; g.beginPath(); g.moveTo(x + i * s, y); g.lineTo(x + (i + 1) * s, y); g.lineTo(x + (i + 1) * s, y + h); g.arc(x + (i + .5) * s, y + h, s / 2, 0, Math.PI); g.closePath(); g.fillStyle = i % 2 ? b : a; g.fill(); g.strokeStyle = ol(i % 2 ? b : a); g.lineWidth = .03; g.stroke(); }
}
// portas e janelas que acompanham uma parede redonda: r(z) é o raio a cada altura, a o ângulo do meio (90° = virada a sul)
function curved(g, cx, cy, r, a, wd, z0, z1, fill, st, lw = 1.8, arch = 0) {
  const n = 9, h = wd / 2, q = []; for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, z = z1 + arch * Math.sqrt(Math.max(0, 1 - u * u)), k = a - u * h / r(z); q.push(iso(cx + Math.cos(k) * r(z), cy + Math.sin(k) * r(z), z)); } for (let i = n; i >= 0; i--) { const u = i / n * 2 - 1, k = a - u * h / r(z0); q.push(iso(cx + Math.cos(k) * r(z0), cy + Math.sin(k) * r(z0), z0)); }
  g.beginPath(); q.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); }
}
function doorC(g, cx, cy, r, z, col, frame, a = Math.PI / 2) {
  if (OCC) return; if (EMIT) { curved(g, cx, cy, r, a, .5, z + 1, z + 1.35, '#ffd98a', null, 0, .12); return; }
  const R1 = v => r(v) + .03, C = (w, z0, z1, f, s, lw, ar) => curved(g, cx, cy, R1, a, w, z0, z1, f, s, lw, ar); C(1.16, z, z + 1.45, frame, INK, 2, .34); C(.88, z, z + 1.4, col, INK, 1.5, .26); C(.5, z + 1, z + 1.35, '#ffe6a8', INK, 1.3, .12); for (const s of [-1, 1]) curved(g, cx, cy, R1, a + s * .13 / R1(z), .22, z + .2, z + .78, null, shade(col, -.25), 1.3); const k = a - .3 / R1(z + .85), p = iso(cx + Math.cos(k) * R1(z), cy + Math.sin(k) * R1(z), z + .88); g.fillStyle = '#ffc93a'; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.arc(p[0], p[1], 2.6, 0, 7); g.fill(); g.stroke();
}
function winC(g, cx, cy, r, z, w, h, a = Math.PI / 2) { if (OCC) return; const R1 = v => r(v) + .02; if (EMIT) return curved(g, cx, cy, R1, a, w, z, z + h, '#ffd98a', null); curved(g, cx, cy, R1, a, w + .16, z - .07, z + h + .07, '#23212a', INK, 1.4); curved(g, cx, cy, R1, a, w, z, z + h, '#9fd8ea', null); curved(g, cx, cy, R1, a, .04, z, z + h, '#23212a', null); }
// sólidos redondos
function ell(g, x, y, z, r, fill, st = INK, lw = 2) { if (OCC) return occBox(x - r * .8, y - r * .8, z, r * 1.6, r * 1.6, .1, () => 0); if (EMIT) return; const p = iso(x, y, z); g.beginPath(); g.ellipse(p[0], p[1], r * TW * 1.414, r * TH * 1.414, 0, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (st) { g.strokeStyle = st === INK ? ol(fill) : st; g.lineWidth = lw * LK; g.stroke(); } }
function cyl(g, x, y, z, r, h, col, o = {}) {
  if (OCC) return occBox(x - r, y - r, z, r * 2, r * 2, h, () => 0); if (EMIT) return; if (g.cap && g.cap.cyl(g, x, y, z, r, h, col, o)) return;
  const [a, b] = iso(x, y, z), [, t] = iso(x, y, z + h), rx = r * TW * 1.414, ry = r * TH * 1.414, r2 = (o.r2 === undefined ? r : o.r2), tx = r2 * TW * 1.414, ty = r2 * TH * 1.414;
  const q = g.createLinearGradient(a - rx, 0, a + rx, 0); q.addColorStop(0, shade(col, .12)); q.addColorStop(.45, col); q.addColorStop(1, shade(col, -.34));
  g.beginPath(); g.moveTo(a - rx, b); g.ellipse(a, b, rx, ry, 0, Math.PI, 0, true); g.lineTo(a + tx, t); g.ellipse(a, t, tx, ty, 0, 0, Math.PI, false); g.closePath();
  g.fillStyle = q; g.fill(); g.strokeStyle = ol(col); g.lineWidth = (o.lw || 2) * LK; g.lineJoin = 'round'; g.stroke();
  if (r2 > .01) ell(g, x, y, z + h, r2, o.top || shade(col, .2), INK, o.lw || 2);
}
let cone = (g, x, y, z, r, h, col) => cyl(g, x, y, z, r, h, col, { r2: 0 });
function ball(g, x, y, z, r, col) { if (OCC) return occBox(x - r * .7, y - r * .7, z - r * .7, r * 1.4, r * 1.4, r * 1.6, () => 0); if (EMIT) return; const p = iso(x, y, z); const q = g.createRadialGradient(p[0] - r * 10, p[1] - r * 14, r * 3, p[0], p[1], r * TW); q.addColorStop(0, shade(col, .45)); q.addColorStop(.5, col); q.addColorStop(1, shade(col, -.35)); g.beginPath(); g.arc(p[0], p[1], r * TW, 0, 7); g.fillStyle = q; g.fill(); g.strokeStyle = ol(col); g.lineWidth = 2 * LK; g.stroke(); }
function gable(g, x, y, z, w, d, h, col, o = {}) {   // telhado de duas águas, cumeeira ao longo de x
  const X = x + w, Y = y + d, m = y + d / 2, e = o.e || shade(col, -.3);
  poly(g, P([x, y, z], [X, y, z], [X, m, z + h], [x, m, z + h]), shade(col, -.12));
  poly(g, P([X, Y, z], [X, y, z], [X, m, z + h]), e);
  poly(g, P([x, Y, z], [X, Y, z], [X, m, z + h], [x, m, z + h]), col);
  if (o.tiles) for (let i = 1; i < 5; i++) { const t = i / 5, a = iso(x, Y - t * d / 2, z + h * t), b = iso(X, Y - t * d / 2, z + h * t); line(g, [a, b], shade(col, -.25), 1.2); }
}
function pyr(g, x, y, z, w, d, h, col) {
  const X = x + w, Y = y + d, c = [x + w / 2, y + d / 2, z + h];
  poly(g, P([x, y, z], [X, y, z], c), shade(col, -.1)); poly(g, P([x, y, z], [x, Y, z], c), shade(col, .1));
  poly(g, P([x, Y, z], [X, Y, z], c), col); poly(g, P([X, Y, z], [X, y, z], c), shade(col, -.26));
}
function parapet(g, x, y, z, w, d, col, top) {      // platibanda em volta de um telhado plano
  const t = .22, h = .32;
  poly(g, P([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]), top);
  box(g, x, y, z, w, t, h, col); box(g, x, y, z, t, d, h, col);
  Ink.roof(g, x, y, z, w, d); box(g, x + w - t, y, z, t, d, h, col); box(g, x, y + d - t, z, w, t, h, col);
}
function acUnit(g, x, y, z) { box(g, x, y, z, .9, .7, .5, '#8f9499', { lw: 1.5 }); onS(g, x, y + .7, z + .5, g => { circ(g, .45, .25, .17, '#4a4e54', .04); }); }
function vent(g, x, y, z) { cyl(g, x, y, z, .16, .5, '#7a7f86', { lw: 1.5 }); cyl(g, x, y, z + .5, .24, .12, '#92979e', { lw: 1.5 }); }

// ---------------------------------------------------------------- cache de sprites
const SPR = new Map(); let SS = 2, frame = 0;
function sprite(o, emit) { return IA === 1 && IB === 1 ? sprite1(o, emit) : flat(() => sprite1(o, emit)); }
function sprite1(o, emit) {
  const k = (emit ? 'E|' : 'N|') + o.k; let s = SPR.get(k);
  if (!s) {
    const m = o.m || 14, sc = emit ? SS / 2 : SS, l = -o.d * TW - m, t = -o.h * HZ - m, w = (o.w + o.d) * TW + 2 * m, h = (o.w + o.d) * TH + o.h * HZ + 2 * m;
    const c = document.createElement('canvas'); c.width = Math.ceil(w * sc); c.height = Math.ceil(h * sc);
    const g = c.getContext('2d'); g.scale(sc, sc); g.translate(-l, -t); if (o.bld) c.addEventListener('contextlost', () => Heal.all());
    if (SPR.size > 420) sweepSprites(120); _seed = 7 + Math.floor(hash(o.k.length * 31 + o.k.charCodeAt(0), o.k.charCodeAt(o.k.length - 1)) * 1e6); EMIT = !!emit; Ink.occ = occRun(o);
    try { o.draw(g); } finally { EMIT = false; }
    s = { c, l, t, w, h }; if (o.bld) { const q = wonk(c, o, l, t, sc); s = { c: q[0], l, t: t - q[1], w, h: h + q[1] }; } if (!emit && !o.raw) Ink.pass(s.c, sc, o); SPR.set(k, s);
  }
  s.f = frame; return s;
}
function sweepSprites(n = 900) { for (const [k, s] of SPR) if (frame - s.f > n) SPR.delete(k); }

// ---------------------------------------------------------------- ordenação e colisões de uma cena
function finishScene(sc) {
  const S = sc.statics, n = S.length;
  for (const s of S) { s.x1 = s.x + s.w; s.y1 = s.y + s.d; s.L = (s.x - s.y1) * TW; s.Rr = (s.x1 - s.y) * TW; }
  const out = S.map(() => []), deg = new Int32Array(n), E = .001;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = S[i], b = S[j]; if (a.Rr < b.L - 30 || b.Rr < a.L - 30) continue;
    const ab = a.x1 <= b.x + E || a.y1 <= b.y + E, ba = b.x1 <= a.x + E || b.y1 <= a.y + E;
    let f; if (ab && !ba) f = 1; else if (ba && !ab) f = 0; else if (!ab && !ba) f = (a.zi || 0) !== (b.zi || 0) ? (a.zi || 0) < (b.zi || 0) : a.x + a.x1 + a.y + a.y1 < b.x + b.x1 + b.y + b.y1; else continue;
    if (f) { out[i].push(j); deg[j]++; } else { out[j].push(i); deg[i]++; }
  }
  const q = [], res = [], done = new Uint8Array(n); for (let i = 0; i < n; i++) if (!deg[i]) q.push(i);
  while (res.length < n) {
    if (!q.length) { let b = -1, v = 1e9; for (let i = 0; i < n; i++) if (!done[i]) { const k = S[i].x + S[i].x1 + S[i].y + S[i].y1; if (k < v) v = k, b = i; } q.push(b); }
    const i = q.shift(); if (done[i]) continue; done[i] = 1; res.push(S[i]); for (const j of out[i]) if (--deg[j] <= 0 && !done[j]) q.push(j);
  }
  res.forEach((s, i) => s.i = i); sc.statics = res;
  sc.bk = new Map();
  for (const s of res) if (s.solid) {
    const [a, b, w, d] = s.col || [0, 0, s.w, s.d], r = { x: s.x + a, y: s.y + b, x1: s.x + a + w, y1: s.y + b + d, h: s.h };
    for (let i = r.x >> 3; i <= r.x1 >> 3; i++) for (let j = r.y >> 3; j <= r.y1 >> 3; j++) { const k = i * 1000 + j; (sc.bk.get(k) || sc.bk.set(k, []).get(k)).push(r); }
  }
  return sc;
}
function hitSolid(sc, x, y, r, minH = 0) {
  const seen = sc.bk;
  for (let i = (x - r) >> 3; i <= (x + r) >> 3; i++) for (let j = (y - r) >> 3; j <= (y + r) >> 3; j++) {
    const l = seen.get(i * 1000 + j); if (l) for (const b of l) if (b.h >= minH && x + r > b.x && x - r < b.x1 && y + r > b.y && y - r < b.y1) return b;
  }
  return null;
}

// ---------------------------------------------------------------- som (tudo sintetizado)
const Snd = {
  on: true, ac: null,
  init() { if (!this.ac) try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); this.out = this.ac.createGain(); this.out.gain.value = .25; this.out.connect(this.ac.destination); } catch (e) { } if (this.ac && this.ac.state === 'suspended') this.ac.resume().catch(() => { }); },
  tone(f, d = .1, type = 'square', v = .3, f2, at = 0) { if (!this.on || !this.ac) return; const t = this.ac.currentTime + at, o = this.ac.createOscillator(), a = this.ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a).connect(this.out); o.start(t); o.stop(t + d); },
  noise(d = .1, v = .4, fr = 1200, at = 0) { if (!this.on || !this.ac) return; const n = this.ac.sampleRate * d | 0, b = this.ac.createBuffer(1, n, this.ac.sampleRate), q = b.getChannelData(0); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), a = this.ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = fr; a.gain.value = v; s.connect(f).connect(a).connect(this.out); s.start(this.ac.currentTime + at); },
  hit() { this.noise(.09, .7, 700); this.tone(130, .1, 'sine', .5, 50); }, swing() { this.noise(.08, .15, 2500); },
  shot() { this.noise(.18, .9, 2600); this.tone(180, .12, 'square', .3, 40); }, cash() { this.tone(880, .07, 'square', .2); this.tone(1320, .14, 'square', .2, 0, .07); },
  no() { this.tone(160, .16, 'square', .22, 110); }, door() { this.noise(.12, .3, 500); this.tone(240, .08, 'triangle', .3, 160); }, ui() { this.tone(520, .04, 'triangle', .25); },
  eat() { for (let i = 0; i < 3; i++) this.noise(.05, .35, 1800, i * .11); }, tick() { this.tone(700 + Math.random() * 300, .025, 'square', .1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, .16, 'square', .22, 0, i * .1)); }, sleep() { [392, 330, 262].forEach((f, i) => this.tone(f, .5, 'sine', .35, 0, i * .35)); },
  beat(n) { this.tone(130, .14, 'sine', .55, 40); if (n % 2) this.noise(.06, .22, 6000); this.tone([110, 110, 131, 98][(n >> 2) % 4] * (n % 2 ? 2 : 1), .12, 'sawtooth', .1); }
};
