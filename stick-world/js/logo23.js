'use strict';
// ---------------------------------------------------------------- logótipo novo: as letras são prédios vistos de cima, o I é a personagem e o O é a ilha
const Logo23 = {
  // letras recortadas, numa grelha de 100 por 100: contorno e, se houver, buraco
  G: {
    S: [[18, 0, 95, 0, 91, 29, 47, 29, 42, 33, 47, 37, 82, 37, 100, 53, 100, 82, 82, 100, 4, 100, 8, 71, 53, 71, 58, 67, 53, 63, 18, 63, 0, 47, 0, 16]],
    T: [[0, 0, 100, 0, 97, 31, 69, 31, 69, 100, 31, 100, 31, 31, 3, 31]],
    C: [[20, 0, 96, 0, 92, 31, 47, 31, 38, 39, 38, 61, 47, 69, 92, 69, 96, 100, 20, 100, 0, 80, 0, 20]],
    K: [[0, 0, 36, 0, 36, 32, 58, 0, 100, 0, 69, 46, 103, 100, 59, 100, 36, 62, 36, 100, 0, 100]],
    W: [[0, 0, 26, 0, 32, 52, 41, 12, 59, 12, 68, 52, 74, 0, 100, 0, 87, 100, 58, 100, 50, 64, 42, 100, 13, 100]],
    O: [[26, 0, 74, 0, 100, 25, 100, 75, 74, 100, 26, 100, 0, 75, 0, 25], [36, 17, 18, 34, 18, 66, 36, 83, 64, 83, 82, 66, 82, 34, 64, 17]],
    R: [[0, 0, 76, 0, 99, 18, 99, 46, 80, 60, 103, 100, 62, 100, 45, 66, 37, 66, 37, 100, 0, 100], [37, 26, 37, 43, 56, 43, 62, 38, 62, 31, 56, 26]],
    L: [[0, 0, 38, 0, 38, 68, 97, 68, 93, 100, 0, 100]],
    D: [[0, 0, 70, 0, 100, 26, 100, 74, 70, 100, 0, 100], [37, 29, 37, 71, 55, 71, 63, 62, 63, 38, 55, 29]],
  },
  // letra, x, largura, linha
  L: [['S', 24, 172, 0], ['T', 205, 166, 0], ['C', 499, 172, 0], ['K', 682, 186, 0], ['W', 18, 212, 1], ['O', 236, 192, 1], ['R', 438, 156, 1], ['L', 604, 122, 1], ['D', 733, 146, 1]],
  dx: 11, dy: 33,
  // as duas linhas encaixam: em cima abre para os lados, em baixo cresce para o meio
  at(x, v, row) { const n = (x - 445) / 445, q = n * n; const a = row ? 266 - q * 14 : 92 - q * 62, b = row ? 462 - q * 14 : 224 - q * 14; return [x, a + (b - a) * v]; },
  pts(P, x, w, row) { const o = []; for (let i = 0; i < P.length; i += 2) { const j = (i + 2) % P.length, k = 4; for (let s = 0; s < k; s++) { const u = P[i] + (P[j] - P[i]) * s / k, v = P[i + 1] + (P[j + 1] - P[i + 1]) * s / k; o.push(this.at(x + u / 100 * w, v / 100, row)); } } return o; },
  path(g, list, ox = 0, oy = 0) { g.beginPath(); for (const l of list) { l.forEach((p, i) => i ? g.lineTo(p[0] + ox, p[1] + oy) : g.moveTo(p[0] + ox, p[1] + oy)); g.closePath(); } },
  build() {
    const W = Title.W, H = Title.H, S = 2, mk = () => { const c = document.createElement('canvas'); c.width = W * S; c.height = H * S; const g = c.getContext('2d'); g.scale(S, S); g.lineJoin = g.lineCap = 'round'; return [c, g]; }, [c, g0] = mk(), [c2, g2] = mk(), INK = '#15101c', { dx, dy } = this;
    let g = g0; this.win = []; const A = this.L.map(([k, x, w, r]) => ({ k, r, l: this.G[k].map(P => this.pts(P, x, w, r)) }));
    // contorno geral: letra e lado do prédio num só recorte
    g.fillStyle = g.strokeStyle = INK; g.lineWidth = 15; for (const a of A) for (let s = 0; s <= 24; s++) { this.path(g, a.l, dx * s / 24, dy * s / 24); g.fill('evenodd'); g.stroke(); }
    // paredes, com janelas acesas
    const side = [['#5a3a8c', '#33235c'], ['#c8452c', '#7a2230']];
    for (const a of A) {
      const Q = []; a.l.forEach((l, h) => { let ar = 0; l.forEach((p, i) => { const q = l[(i + 1) % l.length]; ar += p[0] * q[1] - q[0] * p[1]; }); const sg = (ar > 0 ? 1 : -1) * (h ? -1 : 1); l.forEach((p, i) => { const q = l[(i + 1) % l.length], nx = (q[1] - p[1]) * sg, ny = -(q[0] - p[0]) * sg; if (nx * dx + ny * dy > .5) Q.push([p, q, nx / Math.hypot(nx, ny)]); }); });
      Q.sort((m, n) => m[0][1] + m[1][1] - n[0][1] - n[1][1]);
      for (const [p, q, nx] of Q) { const G = g.createLinearGradient(0, p[1], 0, p[1] + dy + 8); const [c0, c1] = side[a.r]; const f = nx * .32; G.addColorStop(0, shade(c0, -Math.max(0, f))); G.addColorStop(1, shade(c1, -Math.max(0, f))); g.fillStyle = g.strokeStyle = G; g.lineWidth = .8; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.lineTo(q[0] + dx, q[1] + dy); g.lineTo(p[0] + dx, p[1] + dy); g.closePath(); g.fill(); g.stroke(); }
      // janelas ao longo de cada lado inteiro (quatro bocados seguidos fazem um lado)
      a.l.forEach((l, h) => { let ar = 0; l.forEach((p, i) => { const q = l[(i + 1) % l.length]; ar += p[0] * q[1] - q[0] * p[1]; }); const sg = (ar > 0 ? 1 : -1) * (h ? -1 : 1); for (let i = 0; i < l.length; i += 4) { const p = l[i], q = l[(i + 4) % l.length], L0 = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) * sg / L0, ny = -(q[0] - p[0]) * sg / L0; if (ny < .55 || L0 < 24) continue; const n = Math.floor((L0 - 7) / 12), ux = (q[0] - p[0]) / L0, uy = (q[1] - p[1]) / L0; for (let r = 0; r < 2; r++) for (let j = 0; j < n; j++) { const s = L0 / 2 + (j - (n - 1) / 2) * 12 - 3.2, t = .24 + r * .37; this.win.push({ x: p[0] + ux * s + dx * t, y: p[1] + uy * s + dy * t, ux, uy, r: a.r, h: hash(i * 7 + j, r + a.k.charCodeAt(0)) }); } } });
    }
    // telhados: a cara das letras, numa folha à parte para as janelas ficarem por trás
    g = g2;
    for (const a of A) {
      const [t0, t1] = a.r ? [250, 466] : [28, 226], G = g.createLinearGradient(0, t0, 0, t1); if (a.r) { G.addColorStop(0, '#ffd84a'); G.addColorStop(.5, '#ffae00'); G.addColorStop(1, '#ff8a14'); } else { G.addColorStop(0, '#fffaf0'); G.addColorStop(1, '#f6dfb4'); }
      this.path(g, a.l); g.fillStyle = g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.fillStyle = g.strokeStyle = G; g.lineWidth = 2.5; this.path(g, a.l); g.fill('evenodd'); g.stroke();
      g.save(); this.path(g, a.l); g.clip('evenodd');
      // rebordo de luz e sombra, grafite
      g.lineWidth = 7; g.strokeStyle = a.r ? 'rgba(210,72,10,.42)' : 'rgba(190,130,70,.4)'; this.path(g, a.l, -2.5, -3); g.stroke(); g.lineWidth = 6; g.strokeStyle = a.r ? '#fff0a0' : '#ffffff'; this.path(g, a.l, 2.6, 3.2); g.globalCompositeOperation = 'source-atop'; g.save(); g.beginPath(); for (const l of a.l.slice(0, 1)) l.forEach((p, i) => { const q = l[(i + 1) % l.length]; if (p[0] < q[0] && Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]) * .6) { g.moveTo(p[0] + 1, p[1] + 4); g.lineTo(q[0] + 1, q[1] + 4); } }); g.lineWidth = 4; g.stroke(); g.restore();
      g.strokeStyle = a.r ? 'rgba(150,50,10,.2)' : 'rgba(110,70,50,.17)'; g.lineWidth = 1.8; const X = a.l[0].map(p => p[0]), x0 = Math.min(...X), x1 = Math.max(...X); for (let i = 0; i < 5; i++) { const cx = x0 + hash(i, a.k.charCodeAt(0)) * (x1 - x0), cy = t0 + 30 + hash(i, 9 + a.r) * 170; for (let j = 0; j < 5; j++) { g.beginPath(); g.moveTo(cx + j * 5.5, cy + j * 1.5); g.lineTo(cx + j * 5.5 - 9, cy + 19 + j * 1.5 - (j % 2) * 5); g.stroke(); } }
      g.restore();
    }
    Title.st = c; this.top = c2;
  },
  lights(g, t) { for (const w of this.win) { const on = (w.h * 97 % 1 + Math.floor(t * .35 + w.h * 9) * .37) % 1 > .3; g.fillStyle = on ? (w.r ? '#ffe08a' : '#ffd45e') : (w.r ? '#5c1a26' : '#241742'); g.beginPath(); g.moveTo(w.x, w.y); g.lineTo(w.x + w.ux * 6.4, w.y + w.uy * 6.4); g.lineTo(w.x + w.ux * 6.4 + 2.5, w.y + w.uy * 6.4 + 7.4); g.lineTo(w.x + 2.5, w.y + 7.4); g.fill(); } },
  // a ilha dentro do O, com a cidade a sair por cima do aro
  isle(g, t) {
    const INK = '#15101c', cx = 332, cy = 364; g.save(); g.lineJoin = g.lineCap = 'round';
    const l = this.hole || (this.hole = this.pts(this.G.O[1], 236, 192, 1)); this.path(g, [l]); let G = g.createLinearGradient(0, 298, 0, 430); G.addColorStop(0, '#2c2470'); G.addColorStop(.5, '#b04a90'); G.addColorStop(1, '#ffb45c'); g.fillStyle = G; g.fill(); g.save(); g.clip(); g.fillStyle = '#ffe9a8'; for (const [x, y] of [[-44, -40], [-30, -56], [40, -54], [52, -30], [-54, -18]]) { g.beginPath(); g.arc(cx + x, cy + y, 1.7 + Math.sin(t * 3 + x) * .7, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,240,220,.6)'; for (let i = 0; i < 2; i++) { const x = cx - 90 + ((t * 7 + i * 95) % 190); g.beginPath(); g.ellipse(x, cy + 42 + i * 14, 20, 5, 0, 0, 7); g.ellipse(x + 11, cy + 38 + i * 14, 10, 6, 0, 0, 7); g.fill(); } g.restore(); this.path(g, [l]); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.translate(cx, cy + 16 + Math.sin(t * 1.3) * 4); const A = 62, B = 31;   // losango isométrico
    const rock = () => { g.beginPath(); g.moveTo(-A, 0); g.lineTo(-A + 5, 15); g.lineTo(-38, 34); g.lineTo(-30, 51); g.lineTo(-13, 56); g.lineTo(-1, 80); g.lineTo(13, 58); g.lineTo(32, 47); g.lineTo(42, 27); g.lineTo(A - 3, 13); g.lineTo(A, 0); g.lineTo(0, B); g.closePath(); };
    g.fillStyle = g.strokeStyle = INK; g.lineWidth = 11; rock(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-A, 0); g.lineTo(0, -B); g.lineTo(A, 0); g.lineTo(0, B); g.closePath(); g.stroke();
    rock(); g.fillStyle = '#8a6249'; g.fill(); g.save(); rock(); g.clip(); g.fillStyle = '#5a3c30'; g.beginPath(); g.moveTo(0, 20); g.lineTo(80, 0); g.lineTo(80, 90); g.lineTo(-2, 90); g.lineTo(6, 58); g.fill(); g.fillStyle = '#6f9c36'; g.beginPath(); g.moveTo(-A, 0); g.lineTo(0, B); g.lineTo(A, 0); g.lineTo(A, 9); for (let i = 0; i <= 10; i++) { const x = A - i * A / 5, y = B - Math.abs(x) / 2; g.lineTo(x + 5, y + 5); g.lineTo(x, y + 12 + (i % 3) * 3); } g.fill(); g.restore();
    g.beginPath(); g.moveTo(-A, 0); g.lineTo(0, -B); g.lineTo(A, 0); g.lineTo(0, B); g.closePath(); g.fillStyle = '#93c04a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.6; g.stroke(); g.fillStyle = '#4a4754'; g.beginPath(); g.moveTo(-A + 25, 12.5); g.lineTo(25, -B + 12.5); g.lineTo(37, -B + 18.5); g.lineTo(-A + 37, 18.5); g.fill();
    // prédios isométricos: x, y no losango (-1 a 1), meia largura, altura, cor
    for (const [u, v, w, h, c, k] of [[-.62, -.62, 12, 86, '#4a6fd0', 1], [.05, -.72, 12, 58, '#e2482c'], [-.72, .05, 12, 50, '#2f9a94'], [.66, -.62, 10, 34, '#f0a020'], [-.6, .68, 9, 22, '#c0508c'], [.5, .5, 14, 28, '#fff3d6', 2]]) {
      const x = (u - v) * A / 2, y = (u + v) * B / 2; g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 2.8; const q = w / 2;
      g.fillStyle = c; g.beginPath(); g.moveTo(-w, 0); g.lineTo(0, q); g.lineTo(0, q - h); g.lineTo(-w, -h); g.closePath(); g.fill(); g.stroke(); g.fillStyle = shade(c, -.32); g.beginPath(); g.moveTo(w, 0); g.lineTo(0, q); g.lineTo(0, q - h); g.lineTo(w, -h); g.closePath(); g.fill(); g.stroke(); g.fillStyle = shade(c, .22); g.beginPath(); g.moveTo(-w, -h); g.lineTo(0, -h - q); g.lineTo(w, -h); g.lineTo(0, -h + q); g.closePath(); g.fill(); g.stroke();
      for (let j = 0; j < Math.floor((h - 8) / 9); j++) for (const s of [-1, 1]) for (const i of [.24, .62]) { g.fillStyle = hash(j * 3 + i * 10 + s, u * 10 + Math.floor(t * .4 + j * .3)) > .32 ? '#ffe28a' : 'rgba(21,16,28,.6)'; const a = s * w * i, b = s * w * (i + .2), yy = z => q - Math.abs(z) / 2 - h + 6 + j * 9; g.beginPath(); g.moveTo(a, yy(a)); g.lineTo(b, yy(b)); g.lineTo(b, yy(b) + 5); g.lineTo(a, yy(a) + 5); g.fill(); }
      if (k === 1) { g.lineWidth = 2.6; g.beginPath(); g.moveTo(0, -h); g.lineTo(0, -h - 20); g.stroke(); g.fillStyle = t % 1.4 < .7 ? '#ff4a3a' : '#7a2230'; g.beginPath(); g.arc(0, -h - 21, 3.4, 0, 7); g.fill(); g.lineWidth = 1.8; g.stroke(); }
      if (k === 2) { g.fillStyle = '#e2482c'; g.beginPath(); g.moveTo(-w, -h); g.lineTo(0, -h - q - 11); g.lineTo(w, -h); g.lineTo(0, -h + q); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(0, -h - q - 11); g.lineTo(0, -h + q); g.stroke(); }
      g.restore();
    }
    for (const [x, y] of [[-8, 14], [44, 1], [8, 22]]) { g.fillStyle = '#4f8a34'; g.strokeStyle = INK; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y - 7, 6, 0, 7); g.fill(); g.stroke(); }
    g.restore();
  },
  // o I: a cabeça é o ponto, o corpo é a haste, e o lápis vai na mão
  fig(g, t) {
    const INK = '#15101c', b = Math.abs(Math.sin(t * 2.2)) * 4, w = Math.sin(t * 4.4), x = 433; g.save(); g.translate(x, 0); g.lineJoin = g.lineCap = 'round';
    const top = 122 - b, body = () => { g.beginPath(); g.moveTo(-25, top + 8); g.quadraticCurveTo(-25, top, -17, top); g.lineTo(17, top); g.quadraticCurveTo(25, top, 25, top + 8); g.lineTo(26, 220); g.lineTo(4, 220); g.lineTo(0, 184); g.lineTo(-4, 220); g.lineTo(-26, 220); g.closePath(); }, hx = 52, hy = 78 - b + w * 3, arms = [[[20, top + 14], [44, top + 6], [hx, hy]], [[-20, top + 14], [-40, top + 34], [-22, top + 52]]], limbs = (W, c, ox = 0, oy = 0) => { g.lineWidth = W; g.strokeStyle = c; for (const a of arms) { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0] + ox, p[1] + oy) : g.moveTo(p[0] + ox, p[1] + oy)); g.stroke(); } };
    // sombra de prédio, como nas letras
    g.save(); g.fillStyle = g.strokeStyle = INK; for (let i = 0; i <= 16; i++) { g.save(); g.translate(this.dx * i / 16, this.dy * i / 16); g.lineWidth = 15; body(); g.fill(); g.stroke(); g.restore(); } for (let i = 22; i > 0; i--) { g.save(); g.translate(this.dx * i / 22, this.dy * i / 22); g.fillStyle = mix('#5a3a8c', '#33235c', i / 22); body(); g.fill(); g.restore(); } g.restore();
    limbs(29, INK, 3, 6); limbs(29, INK); body(); g.fillStyle = g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); const G = g.createLinearGradient(0, top, 0, 222); G.addColorStop(0, '#fffaf0'); G.addColorStop(1, '#f6dfb4'); limbs(16, '#fbeccb'); body(); g.fillStyle = G; g.fill(); g.strokeStyle = 'rgba(190,130,70,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(21, top + 26); g.lineTo(21, 214); g.stroke();
    // lápis
    g.save(); g.translate(hx, hy); g.rotate(.42 + w * .1); g.lineCap = 'butt'; g.fillStyle = g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-8, 28); g.lineTo(-8, -38); g.lineTo(0, -62); g.lineTo(8, -38); g.lineTo(8, 28); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffc928'; g.fillRect(-8, -38, 16, 58); g.fillStyle = '#f09a10'; g.fillRect(2.6, -38, 5.4, 58); g.fillStyle = '#f7dcae'; g.beginPath(); g.moveTo(-8, -38); g.lineTo(0, -62); g.lineTo(8, -38); g.fill(); g.fillStyle = INK; g.beginPath(); g.moveTo(-3, -53); g.lineTo(0, -62); g.lineTo(3, -53); g.fill(); g.fillStyle = '#cfd3da'; g.fillRect(-8, 15, 16, 6); g.fillStyle = '#ff7a8a'; g.fillRect(-8, 21, 16, 8); g.restore();
    g.beginPath(); g.arc(hx, hy + 1, 11, 0, 7); g.fillStyle = '#fbeccb'; g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fill();
    // cabeça
    const y = 74 - b; g.beginPath(); g.arc(4, y + 9, 43, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, y, 43, 0, 7); g.fill(); const R = g.createRadialGradient(-13, y - 16, 4, 0, y, 38); R.addColorStop(0, '#ffb95a'); R.addColorStop(.55, '#ff8a1f'); R.addColorStop(1, '#e2581a'); g.fillStyle = R; g.beginPath(); g.arc(0, y, 36.5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-16, y - 20, 9, 5, -.7, 0, 7); g.fill();
    g.fillStyle = INK; const bl = t % 3.4 < .13; for (const e of [-9, 15]) { g.beginPath(); g.ellipse(e, y - 4, 4.8, bl ? 1.2 : 8, 0, 0, 7); g.fill(); if (!bl) { g.fillStyle = '#fff'; g.beginPath(); g.arc(e - 1.2, y - 7.4, 1.8, 0, 7); g.fill(); g.fillStyle = INK; } } g.beginPath(); g.moveTo(-11, y + 9); g.quadraticCurveTo(4, y + 38, 20, y + 8); g.quadraticCurveTo(5, y + 14, -11, y + 9); g.closePath(); g.fill(); g.fillStyle = '#ff6a5a'; g.beginPath(); g.ellipse(5, y + 20, 6, 3, 0, 0, 7); g.fill();
    g.restore();
  },
};
Title.st = null; Title.build = () => Logo23.build();
Title.draw = function (t) { const c = this.c; if (!c || !c.isConnected) return; if (!this.st) this.build(); const g = c.getContext('2d'), k = c.width / this.W; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, this.W, this.H); g.drawImage(this.st, 0, 0, this.W, this.H); Logo23.lights(g, t); g.drawImage(Logo23.top, 0, 0, this.W, this.H); Logo23.isle(g, t); Logo23.fig(g, t); };
