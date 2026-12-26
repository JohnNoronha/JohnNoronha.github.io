'use strict';
// ---------------------------------------------------------------- acabamento de banda desenhada: contorno grosso por fora, retícula nas sombras e papel com grão
const Ink = {
  mk(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return c; }, _p: {},
  // retícula de pontos, como numa impressão barata
  dots: null, grainC: null,
  init() {
    if (this.dots) return;
    this.dots = this.mk(16, 16, g => { g.fillStyle = '#2a1748'; for (const [x, y] of [[4, 4], [12, 12]]) { g.beginPath(); g.arc(x, y, 2.7, 0, 7); g.fill(); } });
    this.grainC = this.mk(256, 256, g => { for (let i = 0; i < 1500; i++) { const l = hash(i, 91) > .5; g.fillStyle = l ? `rgba(255,250,232,${.05 + hash(i, 92) * .1})` : `rgba(34,20,52,${.04 + hash(i, 93) * .09})`; const s = 1 + hash(i, 94) * 1.8; g.fillRect(hash(i, 95) * 256, hash(i, 96) * 256, s, s); } g.lineWidth = 1; for (let i = 0; i < 46; i++) { g.strokeStyle = i % 2 ? 'rgba(255,250,232,.12)' : 'rgba(34,20,52,.1)'; const x = hash(i, 97) * 256, y = hash(i, 98) * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 3 - hash(i, 99) * 6, x + 11, y + hash(i, 90) * 5); g.stroke(); } });
  },
  pass(c, sc, o) {
    this.init(); const w = c.width, h = c.height, g = c.getContext('2d'), room = /^R/.test(o.k), big = o.bld || o.w + o.d > 6; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop';
    if (!room) {
      const L1 = g.createLinearGradient(0, h * .1, w, h * .9); L1.addColorStop(0, 'rgba(255,232,176,.2)'); L1.addColorStop(.42, 'rgba(255,232,176,0)'); L1.addColorStop(.6, 'rgba(56,26,104,0)'); L1.addColorStop(1, `rgba(56,26,104,${big ? .3 : .2})`); g.fillStyle = L1; g.fillRect(0, 0, w, h);
      if (big) { const m = this.mk(w, h, q => { const p = q.createPattern(this.dots, 'repeat'); p.setTransform(new DOMMatrix().scale(sc / 2.2)); q.fillStyle = p; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; const G = q.createLinearGradient(w * .25, h * .15, w, h); G.addColorStop(.4, 'rgba(0,0,0,0)'); G.addColorStop(1, 'rgba(0,0,0,.34)'); q.fillStyle = G; q.fillRect(0, 0, w, h); }); g.drawImage(m, 0, 0); m.width = m.height = 0; }
    }
    const p = g.createPattern(this.grainC, 'repeat'); p.setTransform(new DOMMatrix().scale(sc / 1.6)); g.fillStyle = p; g.fillRect(0, 0, w, h);
    if (!room) {   // silhueta; as sombras transparentes não contam (alfa elevado à quarta)
      const t = this.mk(w, h, q => q.drawImage(c, 0, 0)); const q = t.getContext('2d'); for (let i = 0; i < 2; i++) { const k = this.mk(w, h, z => z.drawImage(t, 0, 0)); q.globalCompositeOperation = 'destination-in'; q.drawImage(k, 0, 0); k.width = k.height = 0; } q.globalCompositeOperation = 'source-in'; q.fillStyle = '#1c1428'; q.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'destination-over'; const r = (o.bld ? 2 : big ? 1.7 : o.thin ? .4 : 1.35) * sc; for (let i = 0; i < 8; i++) g.drawImage(t, Math.cos(i * .7854) * r, Math.sin(i * .7854) * r + (i === 2 ? r * .4 : 0)); t.width = t.height = 0;
    }
    g.restore();
  },
  // paredes com história: tijolo à vista, fendas, escorridos e salpicos junto ao chão. p = [baixo-esq., baixo-dir., cima-dir., cima-esq.]
  wall(g, p, dark) {
    const at2 = (u, v) => { const a = [lerp(p[0][0], p[1][0], u), lerp(p[0][1], p[1][1], u)], b = [lerp(p[3][0], p[2][0], u), lerp(p[3][1], p[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }, W1 = hyp(p[1][0] - p[0][0], p[1][1] - p[0][1]) / 36, H1 = (p[0][1] - p[3][1]) / HZ, D = a => `rgba(30,16,44,${a})`, seg = (l, c, w) => { g.beginPath(); l.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
    const n = 1 + Math.floor(W1 / 3); for (let k = 0; k < n; k++) { const u0 = R() * .86, v0 = R() * .8, rows = 3 + (R() * 3 | 0), bw = .52 / W1, bh = .2 / H1; for (let j = 0; j < rows; j++) for (let i = 0, m = 2 + (R() * 3 | 0); i < m; i++) { const u = u0 + (i + (j % 2) * .5) * bw, v = v0 + j * bh; if (u + bw > .99 || v + bh > .97 || R() < .2) continue; const q = [at2(u, v), at2(u + bw * .9, v), at2(u + bw * .9, v + bh * .8), at2(u, v + bh * .8)]; g.beginPath(); q.forEach((z, a) => a ? g.lineTo(...z) : g.moveTo(...z)); g.closePath(); g.fillStyle = R() < .5 ? D(.1) : 'rgba(255,244,220,.13)'; g.fill(); g.strokeStyle = D(.3); g.lineWidth = .9; g.stroke(); } }
    for (let i = 0; i < W1 * 1.1; i++) { const u = R(), l = .06 + R() * .22; seg([at2(u, 1), at2(u, 1 - l)], D(.09 + R() * .08), 1.4 + R() * 2.4); }
    for (let i = 0; i < W1 * 2.4; i++) { const u = R(), q = at2(u, R() * .1); g.fillStyle = D(.16); g.beginPath(); g.arc(q[0], q[1], .8 + R() * 2.2, 0, 7); g.fill(); }
    if (W1 > 4) { let u = .1 + R() * .8, v = 1; const l = [at2(u, v)]; for (let i = 0; i < 5; i++) { u += (R() - .5) * .05; v -= .05 + R() * .06; l.push(at2(u, v)); } seg(l, D(.42), 1.1); }
    if (!dark && W1 > 4.5) { const u = .985; seg([at2(u, 0), at2(u, 1)], '#2b2436', 5); seg([at2(u, 0), at2(u, 1)], '#8d95a0', 2.8); for (const v of [.2, .55, .9]) seg([at2(u - .012, v), at2(u + .012, v)], '#2b2436', 2); }
  },
  // telhados com tralha: cada um tem a sua, encostada às beiras de trás
  roof(g, x, y, z, w, d) {
    if (w * d < 22 || OCC) return; const D = 'rgba(24,14,38,'; if (!EMIT) { for (let i = 0; i < 5; i++) { const q = iso(x + .6 + R() * (w - 1.2), y + .6 + R() * (d - 1.2), z); g.fillStyle = D + '.1)'; g.beginPath(); g.ellipse(q[0], q[1], 12 + R() * 26, 6 + R() * 11, 0, 0, 7); g.fill(); } for (let i = 1; i < w / 2.2; i++) { const a = iso(x + i * 2.2, y + .22, z), b = iso(x + i * 2.2, y + d - .22, z); g.strokeStyle = D + '.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } else for (let i = 0; i < 20; i++) R();
    const it = [(X, Y) => acUnit(g, X, Y, z), (X, Y) => { vent(g, X + .3, Y + .3, z); vent(g, X + .9, Y + .35, z); }, (X, Y) => { for (const [a, b] of [[.15, .15], [.85, .15], [.15, .85], [.85, .85]]) box(g, X + a - .05, Y + b - .05, z, .1, .1, .5, '#4a3a34', { lw: 1 }); cyl(g, X + .5, Y + .5, z + .5, .46, .8, '#a8713f'); cone(g, X + .5, Y + .5, z + 1.3, .52, .4, '#5c4a6b'); }, (X, Y) => { box(g, X, Y, z, 1.3, .8, .22, '#5b6270', { lw: 1.4 }); onT(g, X + .1, Y + .1, z + .23, g => { rr(g, 0, 0, .5, .6, '#9fd8ea'); rr(g, .6, 0, .5, .6, '#8cc8de'); }); }, (X, Y) => { if (EMIT) return; const a = iso(X + .5, Y + .5, z), b = [a[0], a[1] - 44]; g.strokeStyle = '#2b2436'; g.lineWidth = 2; g.beginPath(); g.moveTo(...a); g.lineTo(...b); for (let i = 0; i < 4; i++) { g.moveTo(b[0] - 11 + i * 1.5, b[1] + 4 + i * 6); g.lineTo(b[0] + 11 - i * 1.5, b[1] + 1 + i * 6); } g.stroke(); }, (X, Y) => { box(g, X, Y, z, 1.4, .6, .3, '#8a5f3c', { lw: 1.4 }); if (!EMIT) for (let i = 0; i < 5; i++) { const q = iso(X + .2 + i * .26, Y + .3, z + .5); g.fillStyle = i % 2 ? '#5fa84c' : '#7cc05e'; g.strokeStyle = '#1f3a20'; g.lineWidth = 1; g.beginPath(); g.arc(q[0], q[1], 6, 0, 7); g.fill(); g.stroke(); } }];
    // cada peça procura um sítio livre: longe das outras e do que o próprio edifício já lá tem
    const SZ = [[.9, .7, .6], [1.2, .7, .7], [1, 1, 1.75], [1.3, .8, .3], [.9, .9, 1.3], [1.4, .6, .75]], s0 = R() * 6 | 0, n = w > 7 ? 3 : 2, bz = (X, Y, q, m) => [(X - Y - q[1]) * TW - m, (X + Y) * TH - (z + q[2]) * HZ - m, (X + q[0] - Y) * TW + m, (X + q[0] + Y + q[1]) * TH - z * HZ + m], used = (this.occ || []).filter(q => q[4] > z + .05).map(q => q.slice(0, 4)), hit = a => used.some(b => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]);
    for (let i = 0; i < n; i++) { const k = (s0 + i * 2 + (R() * 2 | 0)) % 6, q = SZ[k], u0 = R(), W2 = w - q[0] - .9, D2 = d - q[1] - .9; let at0 = null; if (W2 < .1 || D2 < .1) continue; for (let j = 0; j < 40 && !at0; j++) { const u = (u0 + j * .381966) % 1, v = j < 14 ? 0 : j < 26 ? .22 : .5, X = x + .45 + u * W2, Y = y + .45 + v * D2; if (!hit(bz(X, Y, q, 7))) at0 = [X, Y]; } if (!at0) continue; used.push(bz(...at0, q, 0)); it[k](...at0); }
  },
  // pormenores do chão, desenhados direitos (sem a inclinação da grelha)
  ground(g, x0, y0, T0) {
    this.init(); g.save(); g.setTransform(...T0); g.lineCap = 'round'; const near = (x, y, f) => f(tt(x + 1, y)) || f(tt(x, y + 1)) || f(tt(x - 1, y)) || f(tt(x, y - 1)), hard = t => t === SW || t === PL || t === CC || t === DT || t === SD;
    const blades = (X, Y, n, hgt, c, s) => { for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 2.7, l = hgt * (.7 + hash(s, i) * .6), k = a * .55 + (hash(i, s) - .5) * 4; g.beginPath(); g.moveTo(X + a - 1.3, Y); g.quadraticCurveTo(X + a, Y - l * .6, X + a + k, Y - l); g.quadraticCurveTo(X + a + 1.4, Y - l * .5, X + a + 1.3, Y); g.closePath(); g.fillStyle = c[i % c.length]; g.fill(); } };
    for (let y = Math.max(0, y0 - 1); y < Math.min(H, y0 + CH + 1); y++) for (let x = Math.max(0, x0 - 1); x < Math.min(W, x0 + CH + 1); x++) {
      const t = T[y * W + x]; if (!t) continue; const h = hash(x + 311, y + 17), k = hash(y + 71, x + 5), p = iso(x + .2 + h * .6, y + .2 + k * .6);
      if (t === G) {
        const G0 = ISLANDS[ISL[y * W + x]] ? ISLANDS[ISL[y * W + x]].g[0] : '#7fa052', c = [shade(G0, -.26), shade(G0, -.12), shade(G0, .16)], edge = near(x, y, hard);
        for (let i = 0; i < 3; i++) { const q = iso(x + hash(x, i + y * 3), y + hash(i + 7, x + y * 5)), l = 9 + hash(i, x) * 13; g.strokeStyle = i % 2 ? 'rgba(255,255,190,.1)' : 'rgba(24,52,26,.09)'; g.lineWidth = 3 + hash(y, i) * 3; g.beginPath(); g.moveTo(q[0] - l, q[1] + 2); g.quadraticCurveTo(q[0], q[1] - 3, q[0] + l, q[1] + 1); g.stroke(); }
        if (edge && h < .75) blades(...p, 6, 10, c, x * 7 + y); else if (h < .3) blades(...p, 5 + (k * 4 | 0), 8 + k * 9, c, x * 7 + y);
        if (h > .93) { const f = ['#ffd23f', '#fff6f0', '#ff8fb0', '#b79cf5', '#ff7a4a'][k * 5 | 0]; for (let i = 0; i < 3; i++) { const X = p[0] + i * 8 - 8, Y = p[1] - 9 - hash(i, x) * 7; g.strokeStyle = c[0]; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X, p[1]); g.quadraticCurveTo(X + 2, p[1] - 5, X, Y); g.stroke(); g.fillStyle = f; for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(X + Math.cos(j * 1.257) * 2.5, Y + Math.sin(j * 1.257) * 2.1, 1.7, 0, 7); g.fill(); } g.fillStyle = '#6b3b1f'; g.beginPath(); g.arc(X, Y, 1.3, 0, 7); g.fill(); } }
        else if (h > .915) { for (const [a, s] of [[-4, 1], [5, .7]]) { g.fillStyle = '#f7efe0'; g.fillRect(p[0] + a - 1.4 * s, p[1] - 6 * s, 2.8 * s, 6 * s); g.fillStyle = '#d6453a'; g.strokeStyle = '#4a1a1c'; g.lineWidth = .9; g.beginPath(); g.arc(p[0] + a, p[1] - 6 * s, 5 * s, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0] + a - 1.5 * s, p[1] - 8.4 * s, 1 * s, 0, 7); g.fill(); } }
      } else if (t === SW || t === CC || t === PL) {
        if (h < .34) { const a = iso(x, y), b = iso(x + 1, y), c = iso(x + 1, y + 1), d = iso(x, y + 1); g.fillStyle = k < .5 ? 'rgba(48,30,70,.07)' : 'rgba(255,250,228,.13)'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill(); }
        if (h > .955) { const c = ['#4a7a3a', '#6a9a4c']; blades(...iso(x, y + k), 4, 6, c, x + y); } if (h > .5 && h < .52) { g.fillStyle = k < .5 ? '#c96a3a' : '#d9a03c'; g.strokeStyle = 'rgba(40,20,30,.5)'; g.lineWidth = .7; g.save(); g.translate(...p); g.rotate(k * 6); g.beginPath(); g.ellipse(0, 0, 4.4, 2, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } if (h > .52 && h < .56) { g.fillStyle = 'rgba(30,18,44,.2)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(p[0] + hash(i, x) * 16, p[1] + hash(x, i) * 8, 1.6, .9, 0, 0, 7); g.fill(); } }
      } else if (t === RD) {
        for (let i = 0; i < 5; i++) { const q = iso(x + hash(x * 5 + i, y), y + hash(y * 5 + i, x)); g.fillStyle = i % 2 ? 'rgba(255,255,255,.1)' : 'rgba(14,8,22,.26)'; g.fillRect(q[0], q[1], 1.8, 1.1); }
        if (h > .965) { g.fillStyle = 'rgba(12,8,20,.3)'; g.beginPath(); g.ellipse(p[0], p[1], 14, 6, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(150,120,220,.18)'; g.beginPath(); g.ellipse(p[0] - 2, p[1] - 1, 8, 3, 0, 0, 7); g.fill(); }
      } else if (t === SD && h > .9) { g.strokeStyle = '#7a4a3a'; g.lineWidth = .9; g.fillStyle = k < .5 ? '#ff9a6a' : '#fff2e6'; g.beginPath(); if (k < .5) for (let i = 0; i < 10; i++) { const r = i % 2 ? 2.4 : 6, a = i * .628 - 1.57; g.lineTo(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * .7); } else g.arc(p[0], p[1], 4, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); }
      else if (t === DT && h > .7) for (let i = 0; i < 3; i++) { g.fillStyle = ['#b3946a', '#8f7350', '#dcc496'][i]; g.strokeStyle = 'rgba(60,36,20,.5)'; g.lineWidth = .7; g.beginPath(); g.ellipse(p[0] + i * 7 - 7, p[1] + hash(i, y) * 6, 3 - i * .5, 1.8, 0, 0, 7); g.fill(); g.stroke(); }
    }
    const q = g.createPattern(this.grainC, 'repeat'); q.setTransform(new DOMMatrix().scale(.9)); g.fillStyle = q; g.fillRect(-1e4, -1e4, 2e4, 2e4); g.restore();
  },
  shadeDots(g) { this.init(); const p = g.createPattern(this.dots, 'repeat'); p.setTransform(new DOMMatrix().scale(.013)); g.save(); g.globalAlpha = .3; g.fillStyle = p; g.fill('nonzero'); g.restore(); },
  // luz quente de um lado e cantos mais escuros
  grade(g, w, h, nt) { const k = w + 'x' + h; if (this.gk !== k) { this.gk = k; this.gc = this.mk(320, 200, q => { const A = q.createRadialGradient(150, 86, 60, 160, 100, 205); A.addColorStop(0, 'rgba(255,226,160,.09)'); A.addColorStop(.5, 'rgba(60,24,80,0)'); A.addColorStop(1, 'rgba(38,14,62,.34)'); q.fillStyle = A; q.fillRect(0, 0, 320, 200); }); } g.drawImage(this.gc, 0, 0, w, h); },
};
