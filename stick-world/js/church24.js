'use strict';
// ================================================================ v24: a Igreja de São Grafite. O edifício, o adro e o terreno (carrega antes de land9.js e world.js)
const Ig24 = {
  AT: [105.6, 58.4], C: ['#e2493f', '#ffb52e', '#3f7fe0', '#58b368', '#8a5bd0', '#5fc8e8', '#ff8a4d', '#f2d14a'],
  // arco quebrado: o contorno de portas e vitrais
  ar(g, x, y, w, h, k = .78) { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w * k); g.quadraticCurveTo(x + w * .03, y + w * .24, x + w / 2, y); g.quadraticCurveTo(x + w * .97, y + w * .24, x + w, y + w * k); g.lineTo(x + w, y + h); g.closePath(); },
  arco(g, x, y, w, h, c, st, lw = .04) { if (EMIT) return; this.ar(g, x, y, w, h); if (c) { g.fillStyle = c; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } },
  // vitral: moldura de pedra, vidros de cor e o chumbo. De noite acende por dentro
  vit(g, x, y, w, h, s = 1, o = {}) {
    if (!EMIT) { const m = o.m === undefined ? .1 : o.m; if (m) { this.arco(g, x - m, y - m * 1.2, w + m * 2, h + m * 1.8, o.f || '#d8c59e', '#8d7a5c', .03); } }
    g.save(); this.ar(g, x, y, w, h); g.clip(); if (EMIT) { g.globalAlpha = .82; } g.fillStyle = '#2b3b78'; g.fillRect(x, y, w, h);
    const cx = x + w / 2, n = Math.max(3, Math.round(h / w * 2.6)), C = this.C;
    for (let j = 0; j < n; j++) for (let i = 0; i < 4; i++) { g.fillStyle = shade(C[Math.floor(hash(i * 5 + s * 13, j * 3 + s) * 8)], hash(i, j + s) * .3); g.fillRect(x + i * w / 4, y + j * h / n, w / 4 + .01, h / n + .01); }
    g.fillStyle = '#2f56b0'; g.beginPath(); g.ellipse(cx, y + h * .52, w * .33, h * .36, 0, 0, 7); g.fill(); if (o.fig) o.fig(g, cx, y + h * .52, w, h); else { const D = [[0, -.24], [.2, 0], [0, .24], [-.2, 0]]; g.fillStyle = C[s % 8]; g.beginPath(); D.forEach(q => g.lineTo(cx + q[0] * w, y + h * .52 + q[1] * h)); g.closePath(); g.fill(); g.fillStyle = '#ffe89a'; g.beginPath(); g.arc(cx, y + h * .52, w * .1, 0, 7); g.fill(); }
    g.fillStyle = '#ffd96a'; g.beginPath(); g.arc(cx, y + w * .42, w * .13, 0, 7); g.fill();
    if (!EMIT || o.lead) { g.strokeStyle = '#2a2635'; g.lineWidth = Math.min(.035, w * .04); g.beginPath(); g.moveTo(cx, y); g.lineTo(cx, y + h * .17); g.moveTo(cx, y + h * .88); g.lineTo(cx, y + h); for (let j = 1; j < n; j += 2) { g.moveTo(x, y + j * h / n); g.lineTo(x + w * .2, y + j * h / n); g.moveTo(x + w * .8, y + j * h / n); g.lineTo(x + w, y + j * h / n); } g.stroke(); g.beginPath(); g.ellipse(cx, y + h * .52, w * .33, h * .36, 0, 0, 7); g.stroke(); }
    g.globalAlpha = 1; if (!EMIT) { g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(x, y + h * .7); g.lineTo(x + w, y + h * .2); g.lineTo(x + w, y + h * .34); g.lineTo(x, y + h * .84); g.fill(); } g.restore();
    if (!EMIT) { this.ar(g, x, y, w, h); g.strokeStyle = '#3a3040'; g.lineWidth = .035; g.stroke(); }
  },
  // rosácea: doze pétalas à volta de um lápis
  rosa(g, x, y, r, o = {}) {
    if (!EMIT) { circ(g, x, y, r * 1.2, o.f || '#e4d3ac', .05); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832; circ(g, x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r * 1.1, r * .05, '#c2ab7c', 0); } circ(g, x, y, r, '#2a2635', .03); }
    const C = this.C; g.save(); if (EMIT) g.globalAlpha = .9;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; g.fillStyle = C[i % 6]; g.beginPath(); g.moveTo(x + Math.cos(a) * r * .34, y + Math.sin(a) * r * .34); g.lineTo(x + Math.cos(a - .21) * r * .74, y + Math.sin(a - .21) * r * .74); g.arc(x + Math.cos(a) * r * .76, y + Math.sin(a) * r * .76, r * .16, a - 1.57, a + 1.57); g.closePath(); g.fill(); }
    for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * 6.2832; g.fillStyle = i % 2 ? '#ffd96a' : '#9fe0ff'; g.beginPath(); g.arc(x + Math.cos(a) * r * .88, y + Math.sin(a) * r * .88, r * .07, 0, 7); g.fill(); }
    g.fillStyle = '#ffd96a'; g.beginPath(); g.arc(x, y, r * .29, 0, 7); g.fill(); g.fillStyle = '#c2322f'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, q = i % 2 ? r * .11 : r * .25; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); g.restore();
  },
  // painel de azulejo: azul sobre branco, com moldura
  azul(g, x, y, w, h, k = 0) {
    if (EMIT) return; rr(g, x, y, w, h, '#f4f6f5', .035, '#2f56a0'); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const B = '#2f5fb3', L1 = '#8fb0dc';
    for (let i = 0; i < w / .14; i++) for (const Y of [y + .05, y + h - .05]) { g.fillStyle = i % 2 ? B : L1; g.fillRect(x + i * .14, Y - .035, .1, .07); } for (let i = 0; i < h / .14; i++) for (const X of [x + .05, x + w - .05]) { g.fillStyle = i % 2 ? B : L1; g.fillRect(X - .035, y + i * .14, .07, .1); }
    const cx = x + w / 2, b = y + h - .14; g.strokeStyle = g.fillStyle = B; g.lineWidth = .035; g.lineCap = 'round';
    if (k === 0) { g.fillStyle = L1; g.beginPath(); g.moveTo(x + .1, b); g.quadraticCurveTo(cx, b - h * .3, x + w - .1, b); g.fill(); g.fillStyle = B; g.beginPath(); g.arc(cx, y + h * .36, .09, 0, 7); g.fill(); g.beginPath(); g.moveTo(cx, y + h * .45); g.lineTo(cx, b - h * .16); g.moveTo(cx - .16, y + h * .6); g.lineTo(cx + .16, y + h * .52); g.stroke(); g.beginPath(); g.arc(cx, y + h * .36, .15, 0, 7); g.stroke(); }
    else if (k === 1) { g.fillStyle = L1; g.fillRect(x + .1, b - h * .16, w - .2, h * .16); g.fillStyle = B; g.beginPath(); g.moveTo(cx - .28, b - h * .2); g.lineTo(cx + .28, b - h * .2); g.lineTo(cx + .18, b - h * .08); g.lineTo(cx - .18, b - h * .08); g.fill(); g.beginPath(); g.moveTo(cx, b - h * .2); g.lineTo(cx, y + h * .24); g.lineTo(cx + .24, b - h * .3); g.fill(); }
    else { for (let i = 0; i < Math.floor((w - .2) / .3); i++) for (let j = 0; j < Math.floor((h - .2) / .3); j++) { const X = x + .25 + i * .3, Y = y + .25 + j * .3; g.beginPath(); g.arc(X, Y, .09, 0, 7); g.stroke(); g.fillStyle = L1; g.fillRect(X - .03, Y - .03, .06, .06); } }
    g.strokeStyle = 'rgba(47,86,160,.2)'; g.lineWidth = .012; g.beginPath(); for (let X = x + .28; X < x + w; X += .28) { g.moveTo(X, y); g.lineTo(X, y + h); } for (let Y = y + .28; Y < y + h; Y += .28) { g.moveTo(x, Y); g.lineTo(x + w, Y); } g.stroke(); g.restore();
  },
  cruz(g, x, y, z, s, c = '#ffc93a') { if (EMIT) return; const l = (a, b, w, k) => { g.strokeStyle = k; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }, a = iso(x, y, z), b = iso(x, y, z + s), m = z + s * .66, e = iso(x - s * .3, y, m), f = iso(x + s * .3, y, m); for (const [w, k] of [[5.2, '#7a5310'], [3, c]]) { l(a, b, w, k); l(e, f, w, k); } },
};
BLD.igreja = [7, 9, 13.8, g => {
  const S = '#f4ead6', E = '#d5c6ab', T = '#dcc79c', RO = '#4a6f95', RD = '#35536f', I = Ig24, row = (x0, z0, x1, z1, y0, y1, n) => { for (let i = 1; i < n; i++) { const t = i / n, x = lerp(x0, x1, t), z = lerp(z0, z1, t); line(g, [iso(x, y0, z), iso(x, y1, z)], RD, 1.2); for (let y = y0 + (i % 2 ? .25 : .5); y < y1; y += .5) line(g, [iso(x, y, z), iso(lerp(x0, x1, t - 1 / n), y, lerp(z0, z1, t - 1 / n))], 'rgba(30,50,72,.35)', .9); } };
  // abside, atrás
  box(g, 2, .05, 0, 3, 1, 3.3, S, { e: E }); pyr(g, 1.9, -.05, 3.3, 3.2, 1.2, 1.1, RO);
  box(g, .12, .75, 0, 6.76, 7.5, .22, '#b9ab90', { top: '#cbbd9f' });
  // naves laterais e nave central, com o clerestório
  H23.prX(g, .9, 7.1, [[.3, 0], [.3, 2.55], [1.7, 3.55], [1.7, 0]], S, { f: { 1: RO, 2: E } });
  H23.prX(g, .9, 7.1, [[1.6, 0], [1.6, 4.7], [5.4, 4.7], [5.4, 0]], S, { f: { 1: '#c9b893', 2: E } });
  const clere = () => onE(g, 5.4, 8, 4.7, g => { for (let i = 0; i < 4; i++) { const u = .62 + i * 1.75; I.vit(g, u, .26, .5, .78, i + 3, { m: .07 }); } rr(g, 0, 0, 7.1, .12, T, .02); }); clere();
  poly(g, P([1.36, .72, 4.62], [3.5, .72, 6.72], [3.5, 8.18, 6.72], [1.36, 8.18, 4.62]), shade(RO, .12)); poly(g, P([5.64, .72, 4.62], [3.5, .72, 6.72], [3.5, 8.18, 6.72], [5.64, 8.18, 4.62]), RO); poly(g, P([1.5, 8.02, 4.7], [3.5, 8.02, 6.66], [5.5, 8.02, 4.7]), S); poly(g, P([5.64, .72, 4.5], [5.64, 8.18, 4.5], [5.64, 8.18, 4.64], [5.64, .72, 4.64]), T, INK, 1.2); row(3.5, 6.72, 5.64, 4.62, .72, 8.18, 8); line(g, [iso(3.5, .72, 6.74), iso(3.5, 8.18, 6.74)], '#dfe8ee', 3);
  // frente das naves
  onS(g, .3, 8, 2.55, g => { I.vit(g, .56, .3, .78, 1.02, 2, { m: .08 }); I.azul(g, .36, 1.42, 1.18, .94, 0); rr(g, 0, 2.36, 2, .19, '#b3a486', .02); });
  const remate = s => { const a = s ? 6.94 : .06, b = s ? 5.4 : 1.6; poly(g, P([a, 8.04, 2.42], [b, 8.04, 3.52], [b, 8.04, 3.7], [a, 8.04, 2.6]), T, INK, 1.4); poly(g, P([s ? 5.8 : 1.2, 8.2, 4.46], [3.5, 8.2, 6.72], [3.5, 8.2, 6.94], [s ? 5.8 : 1.2, 8.2, 4.68]), T, INK, 1.4); };
  const torreao = x => { box(g, x, 7.62, 0, .5, .5, 3.05, S, { e: E }); box(g, x - .05, 7.57, 3.05, .6, .6, .12, T, { lw: 1.2 }); pyr(g, x, 7.62, 3.17, .5, .5, 1.15, RO); ball(g, x + .25, 7.87, 4.36, .08, '#ffc93a'); };
  remate(0); torreao(.08);
  // torre
  box(g, 2.3, 6.3, 0, 2.4, 2.2, 5.2, S, { e: E });
  onE(g, 4.7, 8.5, 5.2, g => { I.vit(g, .74, 1, .6, 1.3, 6); for (let j = 0; j < 9; j++) { rr(g, .02, .1 + j * .56, j % 2 ? .3 : .44, .24, '#c9b893', .015); } });
  onS(g, 2.3, 8.5, 5.2, g => {
    for (let j = 0; j < 9; j++) { const w = j % 2 ? .24 : .36; rr(g, .02, .1 + j * .56, w, .24, '#e6d7b4', .015); rr(g, 2.38 - w, .1 + j * .56, w, .24, '#e6d7b4', .015); }
    I.rosa(g, 1.2, 1.28, .62); // portal com três arquivoltas
    for (const [m, c] of [[.42, '#cdb98e'], [.3, '#f0e3c4'], [.18, '#cdb98e'], [.08, '#efe0bd']]) I.arco(g, .72 - m, 2.86 - m * 1.25, .96 + m * 2, 2.34 + m * 1.25, c, '#8d7a5c', .025);
    I.arco(g, .72, 2.86, .96, 2.34, '#6a3524', '#2c1712', .04); if (!EMIT) { g.save(); I.ar(g, .72, 2.86, .96, 2.34); g.clip(); for (let i = 0; i < 6; i++) rr(g, .72 + i * .16, 2.8, .16, 2.5, i % 2 ? '#7a3f2a' : '#87482f', .012); for (const y of [3.75, 4.45]) for (const s of [0, 1]) { line(g, [[s ? 1.66 : .74, y], [s ? 1.3 : 1.1, y]], '#2a2430', .06); line(g, [[s ? 1.36 : 1.04, y - .1], [s ? 1.3 : 1.1, y], [s ? 1.36 : 1.04, y + .1]], '#2a2430', .04); } g.restore(); line(g, [[1.2, 2.9], [1.2, 5.2]], '#2c1712', .05); circ(g, 1.1, 4.2, .05, '#ffc93a', .015); circ(g, 1.3, 4.2, .05, '#ffc93a', .015); }
    for (const x of [.44, 1.96]) for (const y of [3.72]) { rr(g, x - .06, y, .12, 1.4, '#fbf4e2', .02); rr(g, x - .1, y - .1, .2, .12, T, .02); rr(g, x - .1, y + 1.36, .2, .12, T, .02); }
    for (const x of [.24, 2.16]) { glow(g, x - .07, 3.2, .14, .22, '#ffd98a'); if (!EMIT) { rr(g, x - .09, 3.14, .18, .05, '#2a2430', .01); rr(g, x - .09, 3.43, .18, .05, '#2a2430', .01); } }
  });
  box(g, 2.2, 6.2, 5.2, 2.6, 2.4, .16, T, { lw: 1.4 }); box(g, 2.4, 6.4, 5.36, 2.2, 2, 1.7, S, { e: E });
  const relo = g => { circ(g, 0, 0, .62, T, .05); circ(g, 0, 0, .52, '#fffdf4', .03); if (EMIT) { g.fillStyle = 'rgba(255,240,190,.85)'; g.beginPath(); g.arc(0, 0, .5, 0, 7); g.fill(); } for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; line(g, [[Math.cos(a) * .4, Math.sin(a) * .4], [Math.cos(a) * .47, Math.sin(a) * .47]], '#2a2430', i % 3 ? .03 : .06); } };
  onS(g, 2.4, 8.4, 7.06, g => { g.save(); g.translate(1.1, .85); relo(g); g.restore(); }); onE(g, 4.6, 8.4, 7.06, g => { g.save(); g.translate(1, .85); relo(g); g.restore(); });
  box(g, 2.28, 6.28, 7.06, 2.44, 2.24, .16, T, { lw: 1.4 }); box(g, 2.5, 6.5, 7.22, 2, 1.8, 2.1, S, { e: E });
  const sino = (g, w) => { for (const q of [0]) { I.arco(g, w / 2 - .56, .28, 1.12, 1.72, T, '#8d7a5c', .03); I.arco(g, w / 2 - .45, .4, .9, 1.6, '#3a3040', '#2a2430', .03); if (EMIT) { const k = g.createRadialGradient(w / 2, 1.6, .05, w / 2, 1.3, .9); k.addColorStop(0, 'rgba(255,206,120,.9)'); k.addColorStop(1, 'rgba(255,170,80,.25)'); g.fillStyle = k; I.ar(g, w / 2 - .45, .4, .9, 1.6); g.fill(); } } for (let i = 0; i < 4; i++) rr(g, w / 2 - .42 + i * .24, 1.66, .09, .34, '#f3e8cf', .012); rr(g, w / 2 - .5, 1.62, 1, .08, T, .015); };
  onS(g, 2.5, 8.3, 9.32, g => sino(g, 2)); onE(g, 4.5, 8.3, 9.32, g => sino(g, 1.8));
  box(g, 2.34, 6.34, 9.32, 2.32, 2.12, .18, T, { lw: 1.4 }); for (const [x, y] of [[2.4, 6.4], [4.32, 6.4], [2.4, 8.1]]) { box(g, x, y, 9.5, .28, .28, .4, S, { lw: 1.1 }); pyr(g, x, y, 9.9, .28, .28, .6, RO); }
  // agulha facetada com filas de telha
  { const cx = 3.5, cy = 7.4, z0 = 9.5, h = 3.3, a = .9; const F = (i, t) => { const q = [[-1, -.42], [-.42, -1], [.42, -1], [1, -.42], [1, .42], [.42, 1], [-.42, 1], [-1, .42]][i % 8], k = a * (1 - t); return iso(cx + q[0] * k, cy + q[1] * k, z0 + h * t); }, SH = [.1, -.1, -.2, -.28, -.2, 0, .14, .2]; for (const i of [1, 0, 2, 7, 3, 6, 4, 5]) { poly(g, [F(i, 0), F(i + 1, 0), iso(cx, cy, z0 + h)], shade(RO, SH[i]), INK, 1.4); if (i > 2 && i < 7) for (let k = 1; k < 9; k++) line(g, [F(i, k / 9), F(i + 1, k / 9)], RD, 1); } }
  box(g, 4.32, 8.1, 9.5, .28, .28, .4, S, { lw: 1.1 }); pyr(g, 4.32, 8.1, 9.9, .28, .28, .6, RO);
  ball(g, 3.5, 7.4, 12.84, .12, '#ffc93a'); I.cruz(g, 3.5, 7.4, 12.9, .85);
  // o lado direito vem depois da torre: a parede da frente, o telhado e a nave lateral tapam o flanco dela
  poly(g, P([4.7, 8, 0], [5.4, 8, 0], [5.4, 8, 4.7], [4.7, 8, 5.5]), S, INK, 1.2);
  clere(); poly(g, P([5.64, .72, 4.62], [4.7, .72, 5.54], [4.7, 8.18, 5.54], [5.64, 8.18, 4.62]), RO); row(4.7, 5.54, 5.64, 4.62, .72, 8.18, 4); poly(g, P([5.64, .72, 4.5], [5.64, 8.18, 4.5], [5.64, 8.18, 4.64], [5.64, .72, 4.64]), T, INK, 1.2);
  H23.prX(g, .9, 7.1, [[5.3, 0], [5.3, 3.55], [6.7, 2.55], [6.7, 0]], S, { f: { 1: RO, 2: E } }); row(5.4, 3.5, 6.82, 2.48, .9, 8, 5); poly(g, P([6.86, 8.02, 2.42], [6.86, .88, 2.42], [6.86, .88, 2.56], [6.86, 8.02, 2.56]), T, INK, 1.2);
  // parede este: contrafortes, vitrais e um rodapé de azulejo
  onE(g, 6.7, 8, 2.55, g => { rr(g, 0, 2.28, 7.1, .27, '#b3a486', .03); for (let i = 0; i < 4; i++) { const u = .5 + i * 1.75; I.vit(g, u, .28, .82, 1.32, i + 1); I.azul(g, u - .14, 1.74, 1.1, .48, 2); } for (let i = 0; i < 26; i++) { const x = hash(i, 9) * 6.6, y = hash(i, 4) * 2.1; if ((x % 1.75) < .3 || (x % 1.75) > 1.45) rr(g, x, y, .26, .11, 'rgba(120,96,60,.16)', 0); } });
  for (let i = 4; i >= 0; i--) { const y = clamp(7.72 - i * 1.75, .9, 7.7); H23.prX(g, y, .3, [[6.7, 0], [6.7, 2.4], [6.84, 2.3], [6.9, 1.2], [7.06, 1.05], [7.06, 0]], S, { f: { 1: T, 2: E, 3: T, 4: E } }); }
  onS(g, 4.7, 8, 2.55, g => { I.vit(g, .68, .3, .78, 1.02, 5, { m: .08 }); I.azul(g, .48, 1.42, 1.18, .94, 1); rr(g, 0, 2.36, 2, .19, '#b3a486', .02); });
  poly(g, P([5.8, 8.2, 4.46], [4.7, 8.2, 5.54], [4.7, 8.2, 5.76], [5.8, 8.2, 4.68]), T, INK, 1.4); { const a = 6.94, b = 5.4; poly(g, P([a, 8.04, 2.42], [b, 8.04, 3.52], [b, 8.04, 3.7], [a, 8.04, 2.6]), T, INK, 1.4); } torreao(6.42);
  // degraus
  box(g, 2, 8.5, 0, 3, .55, .2, '#d9cbab'); box(g, 2.25, 8.5, .2, 2.5, .28, .14, '#e8dcc0');
  for (const x of [1.72, 5]) { cyl(g, x, 8.72, 0, .16, .36, '#c8693f', { lw: 1.2 }); ball(g, x, 8.72, .62, .24, '#4f8f4a'); for (let i = 0; i < 5; i++) ball(g, x + Math.cos(i * 1.3) * .14, 8.76 + Math.sin(i * 1.3) * .12, .66 + (i % 3) * .07, .05, ['#ff8fb8', '#fff6e0', '#ffd23f'][i % 3]); }
}, 34];
// ---------------------------------------------------------------- o adro
const Adro24 = {
  // campas de papelaria: 0 borracha, 1 lápis gasto, 2 folha, 3 pedra redonda
  campa: k => O('campa24' + k, .9, .7, 1.3, g => { box(g, 0, .1, 0, .9, .55, .1, '#a9a294', { lw: 1.2 }); if (k === 1) { box(g, .3, .2, .1, .3, .3, .8, '#ffbf3a', { lw: 1.3 }); pyr(g, .3, .2, .9, .3, .3, .3, '#f0d6a8'); } else { box(g, .1, .2, .1, .7, .22, k === 2 ? .85 : .62, ['#e79ab0', 0, '#f3f0e6', '#b9b4a8'][k], { lw: 1.3 }); onS(g, .1, .42, k === 2 ? .95 : .72, g => { if (k === 3) { circ(g, .35, .06, .3, '#b9b4a8', .02); } txt(g, k === 2 ? '1.0' : 'RIP', .35, .24, .22, '#5b5550', 'Patrick Hand'); for (let i = 0; i < 2; i++) line(g, [[.16, .4 + i * .1], [.54, .4 + i * .1]], 'rgba(60,50,60,.4)', .03); }); } for (let i = 0; i < 3; i++) ball(g, .2 + i * .25, .56, .14, .06, ['#ff8fb8', '#ffd23f', '#fff6e0'][(i + k) % 3]); }),
  cipreste: O('cip24', .8, .8, 3.4, g => { cyl(g, .4, .4, 0, .09, .4, '#6b452a', { lw: 1.2 }); for (const [z, r, h, r2] of [[.3, .34, .9, .4], [1.1, .4, .9, .32], [1.9, .33, 1.35, 0]]) cyl(g, .4, .4, z, r, h, '#3f7a4c', { r2, lw: 1.2, top: '#3f7a4c' }); for (let i = 0; i < 9; i++) { const p = iso(.4 + (hash(i, 2) - .5) * .5, .4 + (hash(i, 5) - .3) * .4, .5 + hash(i, 8) * 2); line(g, [p, [p[0] + 2, p[1] - 7]], '#5a9a62', 1.6); } }, { sway: 1 }),
  muro: (w, d) => O(`mur24${w}_${d}`, w, d, .8, g => { box(g, 0, 0, 0, w, d, .5, '#e6d9bd', { e: '#c4b597', lw: 1.3 }); box(g, -.03, -.03, .5, w + .06, d + .06, .1, '#f6ecd4', { lw: 1.1 }); }),
  portao: O('ptc24', .5, 3, 2.9, g => { for (const y of [0, 2.55]) { box(g, 0, y, 0, .45, .45, 1.5, '#f1e6cc', { e: '#cdbd9b', lw: 1.4 }); box(g, -.06, y - .06, 1.5, .57, .57, .12, '#dcc79c', { lw: 1.1 }); ball(g, .22, y + .22, 1.8, .19, '#f1e6cc'); } if (!EMIT) { const a = []; for (let i = 0; i <= 14; i++) { const t = i / 14; a.push(iso(.22, .22 + t * 2.55, 1.75 + Math.sin(t * 3.1416) * .8)); } line(g, a, '#2a2635', 4.5); line(g, a, '#4a4456', 2); } Ig24.cruz(g, .22, 1.5, 2.5, .42); }, { solid: false }),
  anjo: O('anjo24', 1.1, 1.1, 2.6, g => { cyl(g, .55, .55, 0, .5, .2, '#c9bfa6', { lw: 1.4 }); cyl(g, .55, .55, .2, .36, .7, '#e6dcc2', { lw: 1.4 }); cyl(g, .55, .55, .9, .44, .1, '#c9bfa6', { lw: 1.2 }); const p = iso(.55, .55, 1); if (EMIT) return; g.save(); g.translate(...p); const K = '#a89c80', F = '#f7f1e0'; g.lineJoin = 'round'; for (const s of [-1, 1]) { g.fillStyle = '#efe6cd'; g.strokeStyle = K; g.lineWidth = 1.2; g.beginPath(); g.moveTo(s * 3, -28); g.quadraticCurveTo(s * 20, -46, s * 19, -24); g.quadraticCurveTo(s * 17, -12, s * 4, -16); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(s * 7, -26); g.lineTo(s * 16, -30); g.moveTo(s * 7, -22); g.lineTo(s * 15, -22); g.stroke(); } g.fillStyle = F; g.beginPath(); g.moveTo(-3, -29); g.lineTo(3, -29); g.lineTo(9, 1); g.quadraticCurveTo(0, 4, -9, 1); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = F; g.lineWidth = 3.4; g.beginPath(); g.moveTo(3, -26); g.lineTo(9, -19); g.lineTo(3, -16); g.stroke(); g.fillStyle = F; g.strokeStyle = K; g.lineWidth = 1.2; g.beginPath(); g.arc(0, -36, 6.5, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#ffc93a'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -46, 7, 2.6, 0, 0, 7); g.stroke(); g.restore(); }),
};
// põe tudo à volta da igreja, toca o sino e larga as pombas
function adro24(add, b) {
  const A = Adro24, S = City.statics; for (let i = S.length; i--;) { const s = S[i]; if (!s.bld && s.x > 103 && s.x + s.w < 117.2 && s.y > 58 && s.y < 71.6) S.splice(i, 1); }
  add(A.muro(.4, 3.3)(115.5, 60.3), A.muro(.4, 3.3)(115.5, 63.9), A.portao(115.45, 67.5), A.muro(2.4, .4)(113.1, 59.7));
  add(A.campa(3)(113.5, 60.5), A.campa(0)(114.5, 61.1), A.campa(1)(113.5, 62.3), A.campa(2)(114.5, 63), A.anjo(113.8, 64.7));
  add(A.cipreste(104.3, 60.2), A.cipreste(104.1, 63), A.cipreste(104.3, 65.8), A.cipreste(114.6, 66.4), A.cipreste(106.3, 70.1)); add(lamp(111.6, 70.2), bench(0)(108.3, 70.3), lamp(107.2, 70.4), flowers(1.4, .5, 1)(112.4, 70.3));
  City.acts.push({ x: 114.2, y: 62.6, r: 1.5, label: ['Read the gravestones', 'Ler as campas'], fn: () => Ig24b.campas() });
  const ST = { a: 0, v: 0 };
  b.live = (g, t) => { if (EMIT) return; // o sino balança às horas certas e quando alguém o toca
    const d = typeof P1 === 'undefined' ? 0 : P1.min % 60 < 3 ? 1 : 0, on = d || Ig24.ring > now ? 1 : 0; ST.v = lerp(ST.v, on, .04); const w = Math.sin(t * 4.2) * .42 * ST.v;
    for (const [x, y] of [[3.5, 8.32]]) { const p = iso(x, y, 8.78); g.save(); g.translate(p[0], p[1]); g.beginPath(); g.rect(-17, -6, 34, 27); g.clip(); g.rotate(w); g.fillStyle = '#e0a52e'; g.strokeStyle = '#6b4310'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-6, 3, -7, 10); g.lineTo(-9.5, 14); g.lineTo(9.5, 14); g.lineTo(7, 10); g.quadraticCurveTo(6, 3, 3, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,245,200,.6)'; g.fillRect(-4, 3, 2, 8); g.fillStyle = '#6b4310'; g.beginPath(); g.arc(-w * 9, 16, 2.4, 0, 7); g.fill(); g.restore(); }
    for (const [x, y, z, n, k, e] of [[2.4, 8.4, 7.06, 1.1, 0], [4.6, 8.4, 7.06, 1, 1]]) (k ? onE : onS)(g, x, y, z, g => { const m = typeof P1 === 'undefined' ? 600 : P1.min, l = (a, r, w) => { g.strokeStyle = '#2a2430'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(n, .85); g.lineTo(n + Math.sin(a) * r, .85 - Math.cos(a) * r); g.stroke(); }; l(m / 720 * 6.2832, .24, .07); l(m / 60 * 6.2832, .38, .045); });
    if (IA === 1 && IB === 1) for (let i = 0; i < 5; i++) { const fly = (t * .05 + i * .013) % 1 > .72, u = ((t * .05 + i * .013) % 1 - .72) / .28; let p = iso(3.5, 1.3 + i * .85, 6.78), f = 0; if (fly) { const a = u * 6.2832; p = [p[0] + Math.sin(a) * 120 + Math.sin(a * 2) * 20, p[1] - Math.sin(u * 3.1416) * (90 + i * 9)]; f = Math.sin(t * 16 + i); } g.save(); g.translate(p[0], p[1]); g.fillStyle = i % 2 ? '#f4f1ea' : '#b9c0ca'; g.strokeStyle = '#5b6070'; g.lineWidth = .9; if (fly) { g.beginPath(); g.ellipse(0, 0, 5, 2.4, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-2, 0); g.lineTo(-1, -8 * f); g.lineTo(3, 0); g.closePath(); g.fill(); g.stroke(); } else { const n = Math.sin(t * 3 + i * 2) > .6 ? 2 : 0; g.beginPath(); g.ellipse(0, -3, 4.6, 2.9, -.2, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(4 + n * .4, -6.4 + n, 1.9, 0, 7); g.fill(); g.stroke(); } g.restore(); }
  };
}
