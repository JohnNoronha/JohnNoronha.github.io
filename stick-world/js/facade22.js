'use strict';
// ================================================================ v22: fachadas com personalidade. Montras com coisas lá dentro, frontões com o logótipo,
// floreiras, palas, hera e luzes. Tudo é acrescentado por cima do desenho de cada edifício quando a cidade é montada (bld em art.js).
let FCK = null;                                     // edifício que está a ser desenhado: diz às janelas o que têm na montra
const G22 = {
  q(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }, c(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
  p(g, l, c) { g.fillStyle = c; g.beginPath(); l.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); }, l(g, l, c, w = .05) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); l.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); },
  // candeeiro pendurado e pessoa sentada, vistos pela montra
  lamp(g, x, y, c, s = .16) { this.l(g, [[x, 0], [x, y]], '#1b191f', .025); this.p(g, [[x - s, y + s * .9], [x - s * .4, y], [x + s * .4, y], [x + s, y + s * .9]], c); this.c(g, x, y + s * 1.05, s * .42, '#fff3c0'); },
  man(g, x, y, c = '#1b191f') { this.c(g, x, y, .12, '#fffaf0'); g.strokeStyle = c; g.lineWidth = .04; g.beginPath(); g.arc(x, y, .12, 0, 7); g.stroke(); this.l(g, [[x, y + .12], [x, y + .6]], c, .06); this.l(g, [[x, y + .24], [x + .2, y + .4]], c, .05); },
  // montras: w por h é o vidro, com o chão em baixo
  diner(g, w, h) { for (let x = .3; x < w - .1; x += .72) this.lamp(g, x, .1, '#ffd23f'); this.q(g, 0, h - .5, w, .5, '#a3302a'); this.q(g, 0, h - .54, w, .07, '#fff3dc'); for (let x = .18; x < w; x += .5) this.q(g, x, h - .46, .04, .46, '#7c211d'); this.man(g, w * .36, h - .78); this.p(g, [[w * .6, h - .54], [w * .6 + .34, h - .54], [w * .6 + .28, h - .72], [w * .6 + .06, h - .72]], '#e0a55a'); },
  shelf(g, w, h) { const C = ['#e2493f', '#ffd23f', '#4a8fe0', '#fff6e0', '#e9518a', '#58b368', '#f08a2c', '#8a5bb0']; for (let j = 0; j < 3; j++) { const y = h * (j + 1) / 3; for (let i = 0, x = .06; x < w - .12; i++) { const k = .1 + hash(i + j * 7, 3) * .1, t = h * (.13 + hash(i, j + 5) * .12); this.q(g, x, y - t - .04, k, t, C[Math.floor(hash(i * 3 + 1, j + 2) * 8)]); x += k + .025; } this.q(g, 0, y - .05, w, .05, '#fdf8ea'); } },
  gym(g, w, h) { this.q(g, 0, h - .16, w, .16, '#33363d'); const x = w * .32; this.c(g, x, h - .82, .12, '#fffaf0'); this.l(g, [[x, h - .7], [x, h - .4], [x - .14, h - .16]], '#1b191f', .06); this.l(g, [[x, h - .4], [x + .14, h - .16]], '#1b191f', .06); this.l(g, [[x - .2, h - .98], [x, h - .64], [x + .2, h - .98]], '#1b191f', .05); this.l(g, [[x - .5, h - 1], [x + .5, h - 1]], '#c9d0d4', .05); for (const s of [-1, 1]) this.q(g, x + s * .46 - .06, Math.max(0, h - 1.17), .12, .34, '#e2493f'); this.q(g, w * .66, h - .3, w * .28, .1, '#ff8a4d'); this.l(g, [[w * .88, h - .3], [w * .94, h - .8], [w * .82, h - .8]], '#1b191f', .06); },
  car(g, w, h) { const c = ['#e2402f', '#3f7fe0', '#ffd23f', '#58b368'][Math.floor(w * 7 + (this.X || 0) * 3) % 4], s = Math.min(w / 1.7, 1.2), x = w / 2 - .7 * s, y = h - .22; this.q(g, 0, h - .1, w, .1, '#8d949c'); this.p(g, [[x, y], [x, y - .26 * s], [x + .25 * s, y - .32 * s], [x + .48 * s, y - .58 * s], [x + .98 * s, y - .58 * s], [x + 1.2 * s, y - .3 * s], [x + 1.4 * s, y - .24 * s], [x + 1.4 * s, y]], c); this.p(g, [[x + .38 * s, y - .32 * s], [x + .53 * s, y - .51 * s], [x + .94 * s, y - .51 * s], [x + 1.06 * s, y - .32 * s]], '#22303c'); for (const q of [.32, 1.08]) { this.c(g, x + q * s, y, .15 * s, '#1b191f'); this.c(g, x + q * s, y, .07 * s, '#d5dade'); } this.lamp(g, w / 2, .02, '#ffae00', .12); },
  trat(g, w, h) { this.lamp(g, w * .28, .08, '#3d8f4f'); this.lamp(g, w * .74, .08, '#3d8f4f'); this.man(g, w * .2, h - .74); this.man(g, w * .84, h - .74, '#a3302a'); const y = h - .36; this.q(g, w * .3, y, w * .42, .36, '#fff6e0'); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) this.q(g, w * .3 + i * w * .07, y + j * .12, w * .07, .12, '#d8432f'); this.p(g, [[w * .44, y], [w * .62, y], [w * .53, y - .14]], '#f7c548'); },
  brew(g, w, h) { this.q(g, 0, h * .36, w, .05, '#c99a62'); for (let x = .16; x < w - .1; x += .26) this.q(g, x, h * .36 - .14, .14, .14, ['#fff', '#e2573a', '#ffd98a'][Math.round(x * 9) % 3]); this.lamp(g, w * .5, .06, '#ffcf6a', .14); this.q(g, 0, h - .34, w, .34, '#7a4a2c'); this.q(g, 0, h - .38, w, .06, '#e8d5a8'); this.man(g, w * .3, h - .62); this.q(g, w * .66, h - .6, .34, .24, '#c9d0d4'); this.q(g, w * .66 + .08, h - .5, .18, .1, '#3a3f46'); },
  sofa(g, w, h) { const x = w * .1, a = w * .5; this.q(g, 0, h - .08, w, .08, '#c99a62'); this.q(g, x, h - .66, a, .4, '#ff8a4d'); this.q(g, x - .08, h - .46, .16, .38, '#e2703a'); this.q(g, x + a - .08, h - .46, .16, .38, '#e2703a'); this.q(g, x, h - .36, a, .26, '#ffa468'); this.l(g, [[w * .76, h - .08], [w * .76, h - .8]], '#23212a', .05); this.p(g, [[w * .76 - .2, h - .76], [w * .76 - .1, h - 1.02], [w * .76 + .1, h - 1.02], [w * .76 + .2, h - .76]], '#ffd23f'); this.q(g, w * .88, h - .34, .2, .26, '#e8e2d2'); this.c(g, w * .88 + .1, h - .46, .17, '#4f9a4f'); },
  deck(g, w, h) { const C = [['#e2493f', '#ffd23f'], ['#3f7fe0', '#fff'], ['#8a5bb0', '#5ff0d8'], ['#17151a', '#ff8a4d'], ['#58b368', '#fff']]; for (let i = 0, x = .24; x < w - .1; i++, x += .42) { const [a, b] = C[i % 5]; g.fillStyle = a; g.beginPath(); g.ellipse(x, h * .5, .14, h * .4, 0, 0, 7); g.fill(); this.q(g, x - .1, h * .42, .2, .1, b); this.q(g, x - .1, h * .56, .2, .06, b); } },
  rack(g, w, h) { this.q(g, 0, h - .12, w, .12, '#4a3222'); for (let j = 0; j < 3; j++) { const y = .24 + j * .27; this.p(g, [[w * .12, y + .05], [w * .12, y + .17], [w * .3, y + .08], [w * .86, y + .06], [w * .86, y], [w * .3, y]], j % 2 ? '#6b4a30' : '#ffc23d'); this.p(g, [[w * .86, y], [w * .94, y + .03], [w * .86, y + .06]], '#23212a'); } },
  surf(g, w, h) { const C = ['#ff8a4d', '#ffd23f', '#e9518a', '#58b368', '#3f7fe0']; for (let i = 0, x = .22; x < w - .1; i++, x += .4) { g.fillStyle = C[i % 5]; g.beginPath(); g.ellipse(x, h * .54, .13, h * .43, 0, 0, 7); g.fill(); this.q(g, x - .02, h * .14, .04, h * .8, '#fff'); } },
  junk(g, w, h) { this.q(g, 0, h - .3, w, .05, '#e8c65a'); this.q(g, w * .06, h - .62, .4, .32, '#6b4a30'); this.q(g, w * .06 + .05, h - .57, .22, .2, '#9fd0e6'); const x = w * .46; this.c(g, x, h - .46, .15, '#c98a42'); this.c(g, x, h - .64, .11, '#c98a42'); this.c(g, x, h - .5, .05, '#23212a'); this.l(g, [[x, h - .7], [x, h - 1.08]], '#4a2f1c', .05); this.p(g, [[w * .7, h - .3], [w * .66, h - .5], [w * .74, h - .6], [w * .72, h - .72], [w * .84, h - .72], [w * .82, h - .6], [w * .9, h - .5], [w * .86, h - .3]], '#3f7fe0'); for (let i = 0; i < 5; i++) this.c(g, w * .14 + i * w * .18, h - .13, .05, i % 2 ? '#ffd23f' : '#fff'); },
  // janela de casa: cortinas, e às vezes um vaso ou um gato
  home(g, w, h, r) { const C = ['#f6e3c4', '#e7b7a4', '#b9d3c2', '#d8c3e2', '#f2d27a'], c = C[Math.floor(r * 5)]; for (const s of [0, 1]) { const a = s ? w : 0, d = s ? -1 : 1; g.fillStyle = c; g.beginPath(); g.moveTo(a, 0); g.lineTo(a + d * w * .36, 0); g.quadraticCurveTo(a + d * w * .3, h * .5, a + d * w * .13, h); g.lineTo(a, h); g.fill(); this.l(g, [[a + d * w * .2, 0], [a + d * w * .1, h * .9]], 'rgba(60,30,40,.25)', .03); } if (r > .62) { this.q(g, w * .42, h - .2, .18, .2, '#c8693f'); this.c(g, w * .42 + .09, h - .28, .13, '#4f9a4f'); this.c(g, w * .42 + .03, h - .33, .05, '#ff8fc0'); } else if (r > .5) { this.c(g, w * .5, h - .26, .1, '#23212a'); this.p(g, [[w * .5 - .1, h - .28], [w * .5 - .08, h - .42], [w * .5, h - .33], [w * .5 + .08, h - .42], [w * .5 + .1, h - .28]], '#23212a'); this.p(g, [[w * .5 - .12, h], [w * .5 - .06, h - .2], [w * .5 + .06, h - .2], [w * .5 + .12, h]], '#23212a'); } },
  // estores de escritório
  blind(g, w, h, r) { const y = h * (.35 + r * .5); this.q(g, 0, 0, w, y, '#eef2f2'); for (let i = .1; i < y; i += .11) this.q(g, 0, i, w, .025, '#a9b6bd'); this.l(g, [[w * .85, 0], [w * .85, y + .12]], '#8d99a0', .025); if (r < .5) { this.c(g, w * .4, h - .24, .11, '#fffaf0'); this.q(g, w * .2, h - .13, w * .42, .13, '#3b5a7a'); } },
  B: ['hospital', 'esquadra', 'inkcorp', 'uni', 'fabrica', 'camara', 'estudio', 'lab', 'negocio', 'armazem'],
  K: { mcstick: 'diner', super: 'shelf', ginasio: 'gym', stand: 'car', pizza: 'trat', cafe: 'brew', mobilia: 'sofa', skate: 'deck', armas: 'rack', praia: 'surf', penhor: 'junk' },
};
win = (f => function (g, x, y, w, h, o = {}) {
  if (!FCK || OCC || w < .7 || h < .7) return f(g, x, y, w, h, o); const big = w >= 1.5, k = big && G22.K[FCK], r = hash(x * 7 + 3, y * 5 + w * 3 + FCK.length);
  const inside = () => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); G22.X = x; if (k) G22[k](g, w, h); else if (!big) G22[G22.B.includes(FCK) ? 'blind' : 'home'](g, w, h, r); g.restore(); };
  if (EMIT) { const s = _seed; f(g, x, y, w, h, o); const lit = (() => { const a = _seed; _seed = s; const v = R(); _seed = a; return v < (o.p === undefined ? .6 : o.p); })(); if (lit) { g.save(); g.globalAlpha *= .6; inside(); g.restore(); } return; }
  const c = o.glass || '#7fb7d6', T = o.frame && o.frame !== INK ? o.frame : k ? '#23212a' : '#efe6d2'; R();
  g.fillStyle = 'rgba(20,14,34,.28)'; g.fillRect(x - .1, y + h, w + .24, .1); rr(g, x - .09, y - .09, w + .18, h + .18, T, .045);
  const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, shade(c, -.42)); q.addColorStop(1, shade(c, k ? -.02 : -.16)); g.fillStyle = q; g.fillRect(x, y, w, h); inside();
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = 'rgba(20,14,34,.3)'; g.fillRect(x, y, w, .09); g.fillRect(x, y, .06, h); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(x + w * .08, y + h); g.lineTo(x + w * .08 + h * .8, y); g.lineTo(x + w * .08 + h * 1.15, y); g.lineTo(x + w * .08 + h * .35, y + h); g.fill(); g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(x + w * .3 + h * .35, y + h); g.lineTo(x + w * .3 + h * 1.15, y); g.lineTo(x + w * .3 + h * 1.25, y); g.lineTo(x + w * .3 + h * .45, y + h); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = .035; g.strokeRect(x, y, w, h);
  if (o.cross) { for (const [a, b, u, v] of [[x + w / 2 - .035, y, .07, h], [x, y + h / 2 - .035, w, .07]]) { g.fillStyle = T; g.fillRect(a, b, u, v); g.strokeStyle = ol(T); g.lineWidth = .02; g.strokeRect(a, b, u, v); } }
  if (o.sill || !big) rr(g, x - .15, y + h + .06, w + .3, .11, o.sill || T, .035);
})(win);
door = (f => function (g, x, y, w, h, col, o = {}) {
  if (!FCK || OCC) return f(g, x, y, w, h, col, o); f(g, x, y, w, h, col, o); if (EMIT) return; const F = o.frame || shade(col, -.35);
  g.fillStyle = 'rgba(20,14,34,.28)'; g.fillRect(x, y, w, .09); rr(g, x - .18, y - .2, w + .36, .13, shade(F, .12), .035);
  if (o.glass) { for (const a of [0, w / 2]) { g.fillStyle = 'rgba(255,255,255,.32)'; g.beginPath(); g.moveTo(x + a + w * .06, y + h * .7); g.lineTo(x + a + w * .36, y + .1); g.lineTo(x + a + w * .46, y + .1); g.lineTo(x + a + w * .16, y + h * .7); g.fill(); rr(g, x + a, y + h - .24, w / 2, .24, col === '#23212a' ? '#3a3745' : shade(col, .06), .03); } }
  else rr(g, x + w * .18, y + h * .54, w * .54, h * .3, shade(col, -.08), .03);
})(door);
awning = (f => function (g, x, y, w, h, a, b) { f(g, x, y, w, h, a, b); if (!FCK || OCC || EMIT) return; const q = g.createLinearGradient(0, y, 0, y + h + .25); q.addColorStop(0, 'rgba(255,255,255,.28)'); q.addColorStop(.6, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(30,10,40,.25)'); g.fillStyle = q; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(20,14,34,.2)'; g.fillRect(x, y + h + .28, w, .12); rr(g, x - .05, y - .06, w + .1, .1, shade(a, -.2), .03); })(awning);
// cornija saliente no topo da platibanda, só dos lados que se veem
parapet = (f => function (g, x, y, z, w, d, col, top) { f(g, x, y, z, w, d, col, top); if (!FCK || w < 4) return; const c = shade(col, .1); box(g, x - .13, y + d, z + .16, w + .26, .13, .16, c, { lw: 1.4 }); box(g, x + w, y - .13, z + .16, .13, d + .13, .16, c, { lw: 1.4 }); })(parapet);
// ---- peças
const F22b = {
  // contornos do frontão: u de 0 a 1, v de 0 (telhado) a 1 (topo)
  S: {
    arch: (() => { const l = [[0, 0], [0, .42], [.14, .42]]; for (let i = 0; i <= 14; i++) { const a = Math.PI * (1 - i / 14); l.push([.5 + Math.cos(a) * .36, .42 + Math.sin(a) * .58]); } return [...l, [.86, .42], [1, .42], [1, 0]]; })(),
    step: [[0, 0], [0, .36], [.14, .36], [.14, .68], [.28, .68], [.28, 1], [.72, 1], [.72, .68], [.86, .68], [.86, .36], [1, .36], [1, 0]],
    tri: [[-.03, 0], [-.03, .16], [.5, 1], [1.03, .16], [1.03, 0]],
    bell: (() => { const l = [[0, 0], [0, .2]]; for (let i = 0; i <= 18; i++) { const u = i / 18; l.push([.06 + u * .88, .22 + .78 * Math.pow(Math.sin(u * Math.PI), 1.7)]); } return [...l, [1, .2], [1, 0]]; })(),
    disc: (() => { const l = [[.3, 0], [.3, .1]]; for (let i = 0; i <= 22; i++) { const a = -Math.PI * .66 - i / 22 * Math.PI * 1.68; l.push([.5 + Math.cos(a) * .42, .52 + Math.sin(a) * .48]); } return [...l, [.7, .1], [.7, 0]]; })(),
    wave: [[0, 0], [0, .3], [.1, .5], [.24, .8], [.42, .98], [.62, 1], [.78, .86], [.82, .66], [.9, .5], [1, .42], [1, 0]],
    bolt: [[0, 0], [.04, .5], [.16, .42], [.22, .84], [.36, .7], [.5, 1], [.64, .7], [.78, .84], [.84, .42], [.96, .5], [1, 0]],
    crown: [[0, 0], [-.03, .74], [.2, .46], [.3, .9], [.42, .6], [.5, 1], [.58, .6], [.7, .9], [.8, .46], [1.03, .74], [1, 0]],
  },
  // s lado (S ou E), u0 começo na fachada, z altura, w largura, h altura do frontão
  crest(g, k, W, D, [s, u0, z, w, h, kind, col, trim, off = .14, r = .62, cy = .56]) {
    const l = this.S[kind], T = .34, at = (u, v, b) => s === 'S' ? [u0 + u * w, D + off - b * T, z + v * h] : [W + off - b * T, D - u0 - u * w, z + v * h];
    if (!EMIT) { poly(g, P(...l.map(q => at(q[0], q[1], 1))), shade(col, -.3)); const o = l.slice(1).map((q, i) => { const a = l[i]; return [a, q, (q[0] - a[0]) * w, (q[1] - a[1]) * h]; }).filter(q => s === 'S' ? q[2] > .001 || q[3] < 0 : q[2] > .001 || q[3] > 0); for (const [a, b, du, dv] of o) { const up = du / Math.hypot(du, dv); poly(g, P(at(a[0], a[1], 0), at(b[0], b[1], 0), at(b[0], b[1], 1), at(a[0], a[1], 1)), shade(col, up > .4 ? .22 * up : -.26), null); } }
    const o = at(0, 1, 0), on1 = s === 'S' ? onS : onE; on1(g, ...o, g => {
      const pts = l.map(q => [q[0] * w, (1 - q[1]) * h]), cx = kind === 'wave' ? w * .5 : w / 2, Y = (1 - cy) * h;
      if (!EMIT) { shape(g, pts, col, .06); g.save(); g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.clip(); g.lineWidth = .3; g.strokeStyle = trim; g.lineJoin = 'round'; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); g.lineWidth = .06; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); g.restore(); g.fillStyle = 'rgba(20,14,34,.35)'; g.beginPath(); g.arc(cx + .06, Y + .08, r * 1.12, 0, 7); g.fill(); }
      g.save(); if (EMIT) g.globalAlpha = .85; logo(g, k, cx, Y, r * .8, 1); g.restore();
      const n = pts.length; for (let i = 1; i < n - 1; i++) { if (kind === 'arch' || kind === 'bell' || kind === 'disc' ? i % 2 : 0) continue; const q = pts[i], a = [q[0] + (cx - q[0]) * .09, q[1] + (h - q[1]) * .1 + .03]; bulb(g, a[0], a[1], .055, i % 4 < 2 ? '#ffe9a8' : trim); }
    });
  },
  // floreira encostada à parede
  plant(g, W, D, [s, u, w, c = '#8a5a3a', f = 0]) {
    if (s === 'S') box(g, u, D, 0, w, .4, .4, c, { lw: 1.4 }); else box(g, W, D - u - w, 0, .4, w, .4, c, { lw: 1.4 }); if (EMIT || OCC) return; const n = Math.round(w / .26), C = [['#ff8fc0', '#fff'], ['#ffd23f', '#ff8a4d'], ['#e2493f', '#ffd23f'], ['#b48be8', '#fff']][f];
    const i0 = s === 'S' ? 0 : n - 1; for (let j = 0; j < n; j++) { const i = s === 'S' ? j : i0 - j, a = u + (i + .5) * w / n, p = s === 'S' ? iso(a, D + .2, .5 + hash(i, 4) * .12) : iso(W + .2, D - a, .5 + hash(i, 4) * .12); g.fillStyle = hash(i, 9) > .5 ? '#4f9a4f' : '#3d8544'; g.beginPath(); g.arc(p[0], p[1], 8 + hash(i, 2) * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,50,30,.55)'; g.lineWidth = 1.1; g.stroke(); g.fillStyle = 'rgba(200,240,140,.4)'; g.beginPath(); g.arc(p[0] - 3, p[1] - 3, 3, 0, 7); g.fill(); if (i % 2 || hash(i, 6) > .5) { g.fillStyle = C[i % 2]; for (let m = 0; m < 5; m++) { g.beginPath(); g.arc(p[0] + Math.cos(m * 1.257) * 2.1 + 2, p[1] + Math.sin(m * 1.257) * 2.1 - 2, 1.7, 0, 7); g.fill(); } g.fillStyle = '#ffb02e'; g.beginPath(); g.arc(p[0] + 2, p[1] - 2, 1.3, 0, 7); g.fill(); } }
  },
  // pala por cima da porta, com tirantes
  canopy(g, W, D, [s, u, z, w, c, t]) { const q = .72; if (s === 'S') box(g, u, D, z, w, q, .15, c, { lw: 1.5, top: shade(c, .16) }); else box(g, W, D - u - w, z, q, w, .15, c, { lw: 1.5, top: shade(c, .16) }); if (EMIT) { const p = s === 'S' ? iso(u + w / 2, D + .5, 0) : iso(W + .5, D - u - w / 2, 0); g.fillStyle = 'rgba(255,214,140,.32)'; g.beginPath(); g.ellipse(p[0], p[1], w * 20, w * 10, 0, 0, 7); g.fill(); return; } for (const a of [u + .1, u + w - .1]) line(g, s === 'S' ? [iso(a, D, z + .62), iso(a, D + q - .1, z + .15)] : [iso(W, D - a, z + .62), iso(W + q - .1, D - a, z + .15)], '#23212a', 2.2); if (t) (s === 'S' ? onS(g, u, D + q, z + .15, h) : onE(g, W + q, D - u, z + .15, h)); function h(g) { g.fillStyle = t; g.fillRect(0, .04, w, .05); } },
  // hera a trepar pela esquina
  ivy(g, W, D, [s, u, z, w, h, seed = 1]) { if (EMIT || OCC) return; (s === 'S' ? onS : onE)(g, s === 'S' ? 0 : W, D, z, g => { const n = Math.round(w * h * 13); for (let i = 0; i < n; i++) { const a = hash(i, seed), b = Math.pow(hash(i + 40, seed + 3), .8), x = u + (u < .5 ? a * a : 1 - a * a) * w * (1 - b * .45), y = z - b * h * (.6 + .4 * hash(i, 8)); g.fillStyle = ['#3d7a3f', '#4f9a4f', '#6fb35a', '#336b3a'][i % 4]; g.beginPath(); g.ellipse(x, y - .06, .15, .1, a * 6, 0, 7); g.fill(); if (i % 3 === 0) { g.strokeStyle = 'rgba(20,50,30,.5)'; g.lineWidth = .02; g.stroke(); } } }); },
  // fio de luzes por baixo da cornija
  lights(g, W, D, [s, z, a, b, C = ['#ffe9a8', '#ffb35c']]) { (s === 'S' ? onS : onE)(g, s === 'S' ? 0 : W, D, z, g => { const n = Math.max(2, Math.round((b - a) / 1.6)), w = (b - a) / n; for (let i = 0; i < n; i++) { const l = []; for (let j = 0; j <= 6; j++) l.push([a + (i + j / 6) * w, .16 + Math.sin(j / 6 * Math.PI) * .22]); line(g, l, '#23212a', .035); l.forEach((q, j) => { if (j < 6) bulb(g, q[0], q[1] + .06, .055, C[(i * 6 + j) % C.length]); }); } }); },
  // pedras de cunhal nas duas esquinas
  quoin(g, W, D, [z, h, c]) { if (EMIT || OCC) return; for (const [f, w] of [[onS, W], [onE, D]]) f(g, f === onS ? 0 : W, D, z, g => { for (let i = 0, y = 0; y < h - .1; i++, y += .34) { const a = i % 2 ? .3 : .48; rr(g, 0, y, a, .32, i % 2 ? shade(c, -.06) : c, .03); rr(g, w - a, y, a, .32, i % 2 ? shade(c, -.06) : c, .03); } }); },
  // cartazes colados na parede lateral
  bill(g, W, D, [s, u, z, k, v = 0, w = 1.5, h = 1]) { (s === 'S' ? onS : onE)(g, s === 'S' ? u : W, s === 'S' ? D : D - u, z, g => { rr(g, -.07, -.07, w + .14, h + .14, '#23212a', .04); if (EMIT) adLit(g, k, w, h, v, .55); else adArt(g, k, w, h, v); }); },
};
const FAC22 = {
  mcstick: { up: 1.2, crest: ['E', 2.2, 3.55, 2.6, 1.9, 'arch', '#ffc23d', '#fff3c0', .3], plant: [['E', .3, 2.1, '#c8402f', 1], ['E', 4.6, 2.1, '#c8402f', 1], ['S', .4, 2.2, '#c8402f', 1]], canopy: ['E', 2.6, 1.98, 1.8, '#ffc23d', '#c8402f'] },
  super: { up: .8, crest: ['S', 2.75, 3.1, 2.5, 1.8, 'arch', '#3d8f4f', '#f2c230'], plant: [['S', .4, 2.3, '#c9a06a', 2], ['E', .6, 1.8, '#c9a06a', 2]], bill: ['E', 5.3, 1.9, 'cola', 0, 2.3, 1.4] },
  ginasio: { up: .8, crest: ['S', 3.1, 3.2, 2.8, 1.9, 'step', '#8f3c30', '#f0e6cc'], canopy: ['S', 3.5, 2.02, 2, '#33363d', '#ff5a3c'], quoin: [3.2, 3.1, '#cfc2a8'] },
  stand: { up: 1, crest: ['S', 7.6, 3.2, 2.7, 2, 'disc', '#ffae00', '#23212a'], canopy: ['S', 5.9, 2.34, 2.2, '#23212a', '#ffae00'], plant: [['E', .4, 3.4, '#23212a', 1]] },
  pizza: { up: .8, crest: ['S', 2.7, 2.9, 2.6, 1.9, 'bell', '#c8402f', '#fff6e0'], plant: [['S', .5, 2.2, '#c8693f', 2], ['S', 5.3, 2.2, '#c8693f', 2]], lights: ['E', 2.9, .3, 6.2], ivy: [['E', 5.2, 2.7, 1.3, 2.5, 3]] },
  cafe: { up: 1, crest: ['E', 1.75, 2.7, 2.5, 1.9, 'disc', '#2a4a3f', '#e8d5a8'], plant: [['E', .3, 1.8, '#6b452a', 3], ['E', 3.95, 1.8, '#6b452a', 3], ['S', 3.2, 2.5, '#6b452a', 3]], ivy: [['S', 0, 2.6, 1.5, 2.3, 5]], lights: ['S', 2.7, .4, 5.8] },
  mobilia: { up: .9, crest: ['S', 3.9, 3.6, 3.2, 2, 'step', '#ffc93a', '#1f5290', .14, .7], canopy: ['S', 4.2, 1.86, 2.6, '#ffc93a', '#1f5290'], plant: [['S', .5, 2.8, '#1f5290', 1], ['S', 7.7, 2.8, '#1f5290', 1]] },
  moda: { up: .8, crest: ['S', 2.7, 3.4, 2.6, 1.9, 'bell', '#ff8fc0', '#fff6f8'], plant: [['S', .4, 2.4, '#fff6f8', 0], ['S', 5.1, 2.4, '#fff6f8', 0]], quoin: [3.4, 3.3, '#fff0ee'] },
  skate: { up: .8, crest: ['S', 2.5, 3, 3, 1.9, 'bolt', '#23212a', '#5ff0d8'], canopy: ['S', 3.1, 1.86, 1.8, '#5ff0d8', '#23212a'] },
  bici: { up: .4, plant: [['S', .4, 2.5, '#2f5c3c', 1], ['S', 5.1, 2.5, '#2f5c3c', 1]], ivy: [['E', 4.6, 3, 1.3, 2.8, 7]] },
  relojoaria: { quoin: [3.2, 3, '#ffd98a'], plant: [['S', .2, 1.7, '#1f3f3c', 1]] },
  armas: { up: .8, crest: ['S', 2.6, 3, 2.8, 1.9, 'crown', '#4b5037', '#ffc23d', .14, .6, .4], canopy: ['S', 3.05, 1.86, 1.9, '#9b2f25', '#ffc23d'] },
  praia: { up: .6, plant: [['S', .4, 2, '#c99a55', 1], ['S', 4.6, 2, '#c99a55', 1]] },
  cabel: { up: .8, crest: ['S', 1.95, 3.2, 2.5, 1.9, 'bell', '#ff8fd0', '#23212a'] },
  penhor: { up: .9, crest: ['S', 2.4, 3.5, 2.6, 1.9, 'crown', '#4a2f73', '#ffc93a', .14, .6, .4], quoin: [2.95, 2.9, '#8f74b8'] },
  casino: { up: .9, crest: ['S', 5, 4.2, 4, 2.6, 'crown', '#e8b72c', '#fff3c0', .14, .9, .42], plant: [['S', .4, 5, '#2c1230', 2], ['S', 8.7, 4.8, '#2c1230', 2]] },
  disco: { up: .8, crest: ['S', 2.8, 4, 3.4, 2.2, 'bolt', '#5b2a75', '#5ff0ff', .14, .75] },
  casa: { ivy: [['S', 5.99, 2.5, -1.3, 2.4, 2]], plant: [['S', .7, 1.7, '#fff', 0], ['S', 3.6, 1.7, '#fff', 0], ['E', .4, 1.5, '#fff', 0]] },
  escola: { ivy: [['S', 0, 3, 1.4, 2.8, 4]] },
  dorm: { quoin: [4.4, 4.3, '#f0dcb8'], ivy: [['E', 4.9, 4.2, 1.1, 3.9, 6]], plant: [['S', .4, 2.2, '#8a5a2c', 2], ['S', 5.4, 2.2, '#8a5a2c', 2]] },
  apart: { quoin: [7, 6.2, '#e2cfb0'], plant: [['E', .3, 2.1, '#6b452a', 1], ['E', 4.6, 2, '#6b452a', 1]], ivy: [['S', 0, 6.9, 1.2, 5.6, 9]] },
  negocio: { lights: ['E', 3.3, .3, 7.6] },
  loft: { canopy: ['S', .7, 2, 2.1, '#3fe0ff', '#23212a'] },
};
// chamado por bld() (art.js) na primeira vez que o edifício é usado
const face22 = (k, b) => {
  const c = FAC22[k] || {}, f = b[3], W = b[0], D = b[1]; if (c.up) b[2] += c.up; b[4] = Math.max(b[4] || 26, 40);
  b[3] = g => { const o = FCK; FCK = k; try { f(g); } finally { FCK = o; } if (c.quoin) F22b.quoin(g, W, D, c.quoin); for (const q of c.ivy || []) F22b.ivy(g, W, D, q); if (c.bill) F22b.bill(g, W, D, c.bill); if (c.lights) F22b.lights(g, W, D, c.lights); for (const q of c.plant || []) F22b.plant(g, W, D, q); if (c.canopy) F22b.canopy(g, W, D, c.canopy); if (c.crest) F22b.crest(g, k, W, D, c.crest); };
};
