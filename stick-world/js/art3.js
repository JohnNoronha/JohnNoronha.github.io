'use strict';
// ---------------------------------------------------------------- gangues, carros, skates e os edifícios da Milha do Motor
const GANGS = {
  R: { n: 'Os Riscos', c: '#c22f2b', c2: '#c22f2b', bar: '#e2493f', skin: ['#e8a090', '#e0b0a0', '#d89080'], boss: ['Big Scratch', 'Risco Mor'], nm: ['Scrape', 'Notch', 'Jagged', 'Slash'], bub: '#f7dcd6' },
  P: { n: 'Os Borrões', c: '#7c4fb8', c2: '#6b3fa0', bar: '#9a6be0', skin: ['#b0a0d8', '#a0a0c8', '#c0a8e0'], boss: ['Madame Blot', 'Madame Borrão'], nm: ['Spill', 'Smear', 'Drip', 'Stain'], bub: '#e8dcf7' },
  E: { n: ['The Erasers', 'As Borrachas'], c: '#e0699a', c2: '#e95a9c', bar: '#ff7fb5', skin: ['#f5c8d8', '#f0d0dc', '#ffe0ea'], boss: ['Doctor Rubout', 'Doutor Apaga'], nm: ['Rub', 'Crumb', 'Smooth', 'Blank'], bub: '#ffe3ee' },
  S: { n: ['The Staples', 'Os Agrafos'], c: '#3f8a94', c2: '#2f8f9c', bar: '#5fc4d0', skin: ['#a8c4c8', '#90b4bc', '#c0d4d6'], boss: ['Iron Clip', 'Clipe de Ferro'], nm: ['Click', 'Tack', 'Hinge', 'Pinch'], bub: '#dcf2f4' },
};
// perfil lateral de cada carro, de trás para a frente: [f, z]. A carroçaria é este perfil estendido na largura e afunilado para cima.
const CARP = (() => {
  const sedan = { W: .66, zb: .74, p: [[-1.4, .24], [-1.47, .42], [-1.44, .62], [-1.34, .72], [-.98, .77], [-.62, 1.13], [-.46, 1.2], [.16, 1.2], [.32, 1.15], [.78, .77], [1.28, .66], [1.42, .56], [1.47, .4], [1.42, .24]], wh: [-.88, .92], win: [[[-.84, .82], [-.56, 1.09], [-.2, 1.11], [-.2, .82]], [[-.12, .82], [-.12, 1.11], [.24, 1.08], [.6, .82]]], doors: [-.16, .66] };
  const d = (o, q) => ({ ...o, ...q });
  return {
    car: sedan, taxi: sedan, police: sedan,
    hatch: { W: .62, zb: .76, p: [[-1.12, .24], [-1.18, .44], [-1.14, .78], [-.86, 1.2], [-.7, 1.27], [.02, 1.27], [.2, 1.21], [.62, .79], [1.02, .68], [1.15, .56], [1.19, .4], [1.14, .24]], wh: [-.7, .72], win: [[[-.94, .84], [-.76, 1.13], [-.3, 1.16], [-.3, .84]], [[-.21, .84], [-.21, 1.16], [.1, 1.13], [.42, .84]]], doors: [-.25, .5] },
    sport: { W: .7, zb: .62, low: 1, p: [[-1.42, .22], [-1.5, .4], [-1.46, .66], [-1.1, .7], [-.5, .98], [-.3, 1.02], [.02, 1.02], [.14, .99], [.66, .66], [1.3, .52], [1.5, .4], [1.52, .3], [1.46, .2]], wh: [-.94, .98], win: [[[-.62, .73], [-.34, .93], [.02, .93], [.42, .73]]], doors: [-.5, .52], spoil: 1 },
    muscle: { W: .7, zb: .7, p: [[-1.48, .26], [-1.56, .44], [-1.52, .68], [-1.42, .74], [-1, .75], [-.56, 1.1], [-.4, 1.15], [.02, 1.15], [.16, 1.1], [.46, .77], [1.4, .7], [1.55, .62], [1.57, .4], [1.5, .24]], wh: [-.96, 1], win: [[[-.82, .81], [-.5, 1.05], [-.08, 1.06], [-.08, .81]], [[0, .81], [0, 1.06], [.1, 1.05], [.3, .81]]], doors: [-.12, .42], stripe: '#f5f1e6' },
    suv: { W: .7, zb: .9, p: [[-1.36, .32], [-1.44, .5], [-1.42, .9], [-1.24, 1.42], [-1.08, 1.48], [.22, 1.48], [.38, 1.42], [.74, .94], [1.26, .86], [1.42, .74], [1.46, .5], [1.4, .32]], wh: [-.88, .9], wr: .32, win: [[[-1.22, .98], [-1.1, 1.36], [-.7, 1.37], [-.7, .98]], [[-.6, .98], [-.6, 1.37], [-.12, 1.37], [-.12, .98]], [[-.03, .98], [-.03, 1.37], [.28, 1.35], [.56, .98]]], doors: [-.65, -.07, .62], rack: 1 },
    pickup: { W: .68, zb: .82, p: [[-1.52, .3], [-1.58, .46], [-1.56, .84], [-.32, .84], [-.26, 1.3], [-.12, 1.36], [.24, 1.36], [.38, 1.3], [.74, .86], [1.32, .78], [1.48, .68], [1.52, .46], [1.46, .3]], wh: [-.98, .98], wr: .31, win: [[[-.16, .92], [-.12, 1.26], [.26, 1.27], [.58, .92]]], doors: [-.24, .64], bed: 1 },
    van: { W: .7, zb: 1, taper: .06, p: [[-1.56, .26], [-1.6, .44], [-1.58, 1.52], [-1.46, 1.62], [.42, 1.62], [.6, 1.56], [1.04, 1.0], [1.42, .84], [1.58, .7], [1.61, .44], [1.54, .26]], wh: [-1.02, 1.02], win: [[[.12, 1.02], [.12, 1.46], [.5, 1.46], [.84, 1.02]]], doors: [.06, .9], band: '#ffc23d' },
    amb: { W: .72, zb: 1, taper: .06, p: [[-1.56, .26], [-1.6, .44], [-1.58, 1.62], [-1.46, 1.72], [.36, 1.72], [.56, 1.6], [1.04, 1.02], [1.42, .86], [1.58, .7], [1.61, .44], [1.54, .26]], wh: [-1.02, 1.02], win: [[[.12, 1.02], [.12, 1.46], [.5, 1.46], [.84, 1.02]]], doors: [.06, .9], band: '#19a08f', cross: 1, bar: '#4a8fe0' },
    bus: { W: .82, zb: 1, taper: .04, p: [[-2.8, .28], [-2.86, .46], [-2.84, 1.74], [-2.7, 1.86], [2.62, 1.86], [2.78, 1.76], [2.86, .8], [2.86, .46], [2.8, .28]], wh: [-1.75, 1.75], wr: .32, win: [0, 1, 2, 3, 4, 5].map(i => [[-2.5 + i * .85, .95], [-2.5 + i * .85, 1.55], [-1.78 + i * .85, 1.55], [-1.78 + i * .85, .95]]), doors: [1.6, 2.4], band: '#fff6e0', busF: 1 },
  };
})();
function carArt(g, c, ang, kind) {
  const K = CARP[kind] || CARP.car, ca = Math.cos(ang), sa = Math.sin(ang), at3 = (f, r, z) => iso(f * ca - r * sa, f * sa + r * ca, z), W1 = K.W, tp = K.taper === undefined ? .3 : K.taper, rz = z => W1 - Math.max(0, z - K.zb) * tp - (z < .3 ? .04 : 0);
  const sm = (f, r) => (f * ca - r * sa) + (f * sa + r * ca), line2 = ol(c), glass = '#a4d6ea', gdark = '#5d8fa8'; if (EMIT) return;
  const P2 = (pts, f, st, lw = 1) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (f) { g.fillStyle = f; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
  const p = K.p, F0 = p[0][0], F1 = p[p.length - 1][0], L2 = Math.max(...p.map(q => q[0]));
  // sombra no chão, arredondada
  g.save(); g.fillStyle = 'rgba(28,16,52,.3)'; g.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, co = Math.cos(a), si = Math.sin(a), q = at3(Math.sign(co) * Math.pow(Math.abs(co), .4) * (L2 + .08), Math.sign(si) * Math.pow(Math.abs(si), .4) * (W1 + .08), 0); i ? g.lineTo(q[0] + 3, q[1] + 2) : g.moveTo(q[0] + 3, q[1] + 2); } g.fill(); g.restore();
  const disc = (f, r, z, R1, col, st, lw = 1) => { const a = []; for (let i = 0; i < 18; i++) { const t = i / 18 * 6.283; a.push(at3(f + Math.cos(t) * R1, r, z + Math.sin(t) * R1 * .94)); } P2(a, col, st, lw); };
  // faixas do topo, da frente e de trás
  const strips = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], df = b[0] - a[0], dz = b[1] - a[1], l = hyp(df, dz), nf = -dz / l, nz = df / l, v = nf * (ca + sa) + nz * .94; if (v > .02) strips.push({ i, a, b, nf, nz, d: sm((a[0] + b[0]) / 2, 0) + (a[1] + b[1]) * .3 }); }
  strips.sort((x, y) => x.d - y.d); const isG = s => K.busF ? s.a[0] > 2.7 && s.b[1] < 1.77 && s.a[1] > .9 : s.a[1] !== s.b[1] && Math.max(s.a[1], s.b[1]) > K.zb + .25 && Math.min(s.a[1], s.b[1]) > K.zb - .2 && Math.abs(s.a[1] - s.b[1]) > .2 && !(kind === 'van' || kind === 'amb' ? s.a[0] < 0 : kind === 'pickup' && s.a[0] < -.3 && s.b[1] < 1);
  for (const s of strips) {
    const { a, b, nf, nz } = s, ra = rz(a[1]), rb = rz(b[1]), wx2 = nf * ca, wy2 = nf * sa, lum = nz * .2 + (wy2 * .02 - wx2 * .22), col = shade(c, clamp(lum, -.4, .3));
    const q = [at3(a[0], -ra, a[1]), at3(a[0], ra, a[1]), at3(b[0], rb, b[1]), at3(b[0], -rb, b[1])]; P2(q, col, col, .7);
    const mid = (u, r) => at3(lerp(a[0], b[0], u), r, lerp(a[1], b[1], u)); if (isG(s)) { const k = .86; P2([mid(.08, -ra * k), mid(.08, ra * k), mid(.94, rb * k), mid(.94, -rb * k)], nf * (ca + sa) > 0 ? glass : gdark, ol('#5d8fa8'), .9); const h1 = mid(.15, -ra * .3), h2 = mid(.9, rb * .05), h3 = mid(.9, rb * .3), h4 = mid(.15, 0); P2([h1, h2, h3, h4], 'rgba(255,255,255,.35)'); }
    if (K.stripe && nz > .5) for (const r of [-.2, .08]) P2([mid(0, r), mid(0, r + .13), mid(1, r + .13), mid(1, r)], K.stripe);
    g.strokeStyle = line2; g.lineWidth = 1; g.beginPath(); g.moveTo(...q[0]); g.lineTo(...q[3]); g.moveTo(...q[1]); g.lineTo(...q[2]); if (s.i === 0) { g.moveTo(...q[0]); g.lineTo(...q[1]); } if (s.i === p.length - 2) { g.moveTo(...q[3]); g.lineTo(...q[2]); } g.stroke();
  }
  if (K.bed) { const b = [[-1.46, -.54], [-1.46, .54], [-.42, .54], [-.42, -.54]].map(q => at3(q[0], q[1], .85)); P2(b, shade(c, -.5), line2, 1); }
  // frente e traseira: faróis, grelha, matrícula
  const fv = ca + sa, nose = (f, r0, r1, z0, z1, col, st) => P2([at3(f, r0, z0), at3(f, r1, z0), at3(f, r1, z1), at3(f, r0, z1)], col, st, .9);
  const top = K.busF ? .62 : K.zb - (K.low ? .14 : .2), dk = '#2a2632'; if (fv > .12) { const f = L2 + .01; nose(f, -W1 * .9, -W1 * .5, top - .14, top, '#fff7d2', line2); nose(f, W1 * .5, W1 * .9, top - .14, top, '#fff7d2', line2); nose(f, -W1 * .42, W1 * .42, top - .15, top - .02, dk); nose(f, -W1 * .95, W1 * .95, .25, .33, shade(c, -.45)); if (K.busF) nose(f - .02, -.5, .5, 1.62, 1.8, '#ffc23d', line2); }
  if (fv < -.12) { const f = -L2 - .01, t2 = K.busF ? .7 : Math.max(.56, top); nose(f, -W1 * .92, -W1 * .58, t2 - .12, t2, '#e2402f', line2); nose(f, W1 * .58, W1 * .92, t2 - .12, t2, '#e2402f', line2); nose(f, -.2, .2, t2 - .2, t2 - .08, '#f4f1e4', line2); nose(f, -W1 * .95, W1 * .95, .25, .33, shade(c, -.45)); if (kind === 'van' || kind === 'amb') { nose(f, -.52, -.05, .95, 1.4, gdark, line2); nose(f, .05, .52, .95, 1.4, gdark, line2); } }
  // lado visível
  const sv = ca - sa, sd = sv > 0 ? 1 : -1; if (Math.abs(sv) > .05) {
    const R3 = z => sd * rz(z), wr = K.wr || .27, a3 = (f, z) => at3(f, R3(z), z), side = p.map(q => a3(...q)); for (const w of [...K.wh].reverse()) for (let i = 0; i <= 8; i++) { const t = i / 8 * Math.PI; side.push(a3(w + Math.cos(t) * (wr + .07), .24 + Math.sin(t) * (wr + .07))); }
    for (const w of K.wh) disc(w, sd * (W1 - .1), wr - .02, wr + .06, '#1d1a22');
    const col = shade(c, sd > 0 ? -.02 + .1 * sa * -1 : -.26 + .1 * ca); P2(side, col, line2, 1.1);
    const lo = a3(-L2 + .1, .3), hi = a3(-L2 + .1, K.zb); g.save(); g.beginPath(); side.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.clip(); const bx = (z0, z1, f) => P2([a3(-L2 - .1, z0), a3(L2 + .1, z0), a3(L2 + .1, z1), a3(-L2 - .1, z1)], f); bx(.2, .4, 'rgba(30,14,50,.2)'); bx(K.zb - .1, K.zb - .04, 'rgba(255,255,255,.35)'); if (K.band) bx(.74, .84, K.band);
    if (kind === 'police') { bx(.46, .7, '#24427a'); bx(.4, .45, '#ffc23d'); } if (kind === 'taxi') for (let i = 0; i < 22; i++) P2([a3(-1.4 + i * .13, .5 + (i & 1) * .07), a3(-1.27 + i * .13, .5 + (i & 1) * .07), a3(-1.27 + i * .13, .57 + (i & 1) * .07), a3(-1.4 + i * .13, .57 + (i & 1) * .07)], dk); g.restore();
    for (const w of K.win) { P2(w.map(q => a3(...q)), sd > 0 ? glass : gdark, ol('#5d8fa8'), .9); const A = w[0], C = w[2]; P2([a3(lerp(A[0], C[0], .3), A[1] + .02), a3(lerp(A[0], C[0], .5), A[1] + .02), a3(lerp(A[0], C[0], .72), C[1] - .04), a3(lerp(A[0], C[0], .52), C[1] - .04)], 'rgba(255,255,255,.38)'); }
    g.strokeStyle = line2; g.lineWidth = .9; for (const f of K.doors) { g.beginPath(); g.moveTo(...a3(f, .34)); g.lineTo(...a3(f, K.zb - .02)); g.stroke(); } for (const f of K.doors.slice(1)) P2([a3(f - .34, K.zb - .14), a3(f - .2, K.zb - .14), a3(f - .2, K.zb - .1), a3(f - .34, K.zb - .1)], '#e9e4da', line2, .6);
    if (K.cross) { P2([a3(-.9, 1.1), a3(-.74, 1.1), a3(-.74, 1.52), a3(-.9, 1.52)], '#19a08f'); P2([a3(-1.04, 1.24), a3(-.6, 1.24), a3(-.6, 1.38), a3(-1.04, 1.38)], '#19a08f'); }
    for (const w of K.wh) { disc(w, sd * (W1 + .01), wr, wr, '#26222c', '#141118', 1); disc(w, sd * (W1 + .015), wr, wr * .56, '#c9ced6', '#5b6270', .8); disc(w, sd * (W1 + .02), wr, wr * .2, '#7d8592'); }
  }
  // extras no tejadilho
  const lid = (f0, f1, r, z0, z1, col) => { const A = [[f0, -r], [f0, r], [f1, r], [f1, -r]], e = [[0, 1, -1, 0], [1, 2, 0, 1], [2, 3, 1, 0], [3, 0, 0, -1]]; for (const [i, k, nf, nr] of e) if (nf * (ca + sa) + nr * (ca - sa) > .02) P2([at3(...A[i], z0), at3(...A[k], z0), at3(...A[k], z1), at3(...A[i], z1)], shade(col, -.15 - .1 * Math.abs(nf)), ol(col), .8); P2(A.map(q => at3(...q, z1)), shade(col, .15), ol(col), .8); };
  if (kind === 'taxi') lid(-.26, -.06, .22, 1.2, 1.35, '#fff6d8'); if (kind === 'police') { const o = [[-.3, -.04, '#e2402f'], [.04, .3, '#3f7fe0']]; for (const [a, b, q] of (ca - sa > 0 ? o : [...o].reverse())) { const A = [[-.24, a], [-.24, b], [-.04, b], [-.04, a]]; P2(A.map(w => at3(...w, 1.2)), shade(q, -.3)); P2(A.map(w => at3(...w, 1.32)), q, ol(q), .8); } }
  if (K.bar) lid(-.1, .16, .5, 1.72, 1.86, K.bar); if (K.busF) lid(-1.7, -.5, .45, 1.86, 2, '#dfe3e6'); if (K.rack) for (const r of [-.42, .42]) { g.strokeStyle = SOFT; g.lineWidth = 1.6; g.beginPath(); g.moveTo(...at3(-1, r, 1.56)); g.lineTo(...at3(.16, r, 1.56)); g.stroke(); }
  if (K.spoil) { for (const r of [-.4, .4]) { g.strokeStyle = line2; g.lineWidth = 2; g.beginPath(); g.moveTo(...at3(-1.3, r, .7)); g.lineTo(...at3(-1.38, r, .92)); g.stroke(); } P2([at3(-1.52, -.62, .94), at3(-1.52, .62, .94), at3(-1.26, .62, .9), at3(-1.26, -.62, .9)], shade(c, .12), line2, 1); }
}
const BOARDS = { b1: ['#e2573a', '#ffd23f'], b2: ['#2f6fb8', '#9fe0ff'], b3: ['#23212a', '#ffae00'], b4: ['#c9d3dc', '#7fe0ff'] };
function boardArt(g, e) { const [a, b] = BOARDS[e.board] || BOARDS.b1, hov = e.board === 'b4', f = e.f || 1; g.save(); g.scale(f, 1); if (e.tilt) { g.translate(0, -4); g.rotate(e.tilt); g.translate(0, 4); } if (hov) { g.fillStyle = 'rgba(127,224,255,.4)'; g.beginPath(); g.ellipse(0, 2, 18, 5, 0, 0, 7); g.fill(); } g.translate(0, hov ? -5 : -1); g.rotate((e.tilt || 0)); g.beginPath(); g.moveTo(-20, -5); g.quadraticCurveTo(-15, -1, -11, -1); g.lineTo(11, -1); g.quadraticCurveTo(15, -1, 20, -5); g.lineTo(20, -2.4); g.quadraticCurveTo(15, 2, 11, 2); g.lineTo(-11, 2); g.quadraticCurveTo(-15, 2, -20, -2.4); g.closePath(); g.fillStyle = a; g.fill(); g.strokeStyle = ol(a); g.lineWidth = 1.1; g.stroke(); g.fillStyle = b; g.fillRect(-9, -.4, 18, 1.6); if (!hov) for (const x of [-11, 11]) { g.beginPath(); g.arc(x, 3.6, 2.4, 0, 7); g.fillStyle = '#f5f1e6'; g.fill(); g.stroke(); } g.restore(); g.translate(0, hov ? -7 : -4); }

// ---------------------------------------------------------------- edifícios novos
Object.assign(BLD, {
  stand: [11, 8, 5.6, g => {                     // stand de automóveis, quase todo em vidro
    box(g, 0, 0, 0, 11, 8, 3.2, '#e4e8ec', { e: '#aab4bf' });
    face(g, 'S', 11, 8, 3.2, g => { rr(g, 0, 0, 11, .85, '#23212a'); neon(g, 'AUTO SKETCH', 4.6, .45, .66, '#ffae00', 'Play'); for (let i = 0; i < 3; i++) win(g, .4 + i * 1.75, 1.1, 1.6, 1.8, { p: 1, glass: '#b9e2f0' }); door(g, 6.1, 1.15, 1.8, 2.05, '#23212a', { glass: 1, frame: '#ffae00' }); win(g, 8.4, 1.1, 2.2, 1.8, { p: 1, glass: '#b9e2f0' }); });
    face(g, 'E', 11, 8, 3.2, g => { rr(g, 0, 0, 8, .85, '#17151a'); txt(g, ['0% interest in walking', '0% de juros para quem anda a pé'], 4, .45, .4, '#ffae00', 'Play', 7); for (let i = 0; i < 4; i++) win(g, .3 + i * 1.92, 1.1, 1.75, 1.8, { p: 1, glass: '#7fb0c4' }); });
    parapet(g, 0, 0, 3.2, 11, 8, '#23212a', '#c9ced4'); cyl(g, 4, 4, 3.5, 1.5, .25, '#3b3745', { top: '#ffae00' }); if (!EMIT) { g.save(); g.translate(...iso(4, 4, 3.75)); carArt(g, '#e2402f', .55, 'sport'); g.restore(); } acUnit(g, 8.6, 2, 3.4);
  }, 40],
  skate: [8, 6, 5, g => {
    box(g, 0, 0, 0, 8, 6, 3, '#ff8a4d', { e: '#c85a2a' });
    face(g, 'S', 8, 6, 3, g => { for (let i = 0; i < 8; i++) shape(g, [[i, 3], [i + .5, 3], [i + 1.1, 2.4], [i + .6, 2.4]], i % 2 ? '#23212a' : '#fff6e0', 0); rr(g, .3, .15, 7.4, .95, '#23212a'); neon(g, 'KICKLINE', 4, .66, .86, '#5ff0d8', 'Bangers'); win(g, .5, 1.3, 2.3, 1, { p: 1, glass: '#a9e4ea' }); door(g, 3.3, 1.25, 1.4, 1.75, '#23212a', { glass: 1, frame: '#5ff0d8' }); win(g, 5.2, 1.3, 2.3, 1, { p: 1, glass: '#a9e4ea' }); });
    face(g, 'E', 8, 6, 3, g => { circ(g, 1.6, 1.5, .9, '#5ff0d8', .06); txt(g, 'HB', 1.6, 1.55, .9, '#23212a', 'Bangers'); shape(g, [[2.8, 2.6], [3.4, 1], [4, 1.9], [4.7, .6], [5.4, 2.6]], '#ffd23f', .06); });
    parapet(g, 0, 0, 3, 8, 6, '#23212a', '#a9654a'); if (!EMIT) { g.save(); g.translate(...iso(3.6, 3, 4.1)); g.rotate(.46); g.scale(4.2, 4.2); boardArt(g, { board: 'b1' }); g.restore(); }
  }],
  mobilia: [11, 8, 5.4, g => {
    box(g, 0, 0, 0, 11, 8, 3.6, '#2f74c0', { e: '#1f5290' });
    face(g, 'S', 11, 8, 3.6, g => { rr(g, 1.2, .35, 8.6, 1.25, '#ffc93a'); neon(g, 'FLÄTPÄK', 5.5, 1.02, 1.06, '#1f5290', 'Lilita One'); for (const x of [.5, 7.7]) win(g, x, 1.95, 2.8, 1.2, { p: 1, glass: '#bfe6f2' }); door(g, 4.4, 1.85, 2.2, 1.75, '#ffc93a', { glass: 1, frame: '#ffc93a' }); });
    face(g, 'E', 11, 8, 3.6, g => { for (let i = 1; i < 22; i++) line(g, [[i * .36, 0], [i * .36, 3.6]], 'rgba(10,20,50,.2)', .035); txt(g, ['One screw missing. Always.', 'Falta sempre um parafuso.'], 4, 1.3, .55, '#ffc93a', 'Lilita One', 7); rr(g, 2.4, 2, 3.2, 1.6, '#6f8aa8'); });
    parapet(g, 0, 0, 3.6, 11, 8, '#1f5290', '#7b93ad'); box(g, 3.4, 3, 3.9, 3.2, 1.6, .5, '#e95a9c'); box(g, 3.4, 3, 4.4, 3.2, .4, .7, '#e95a9c'); box(g, 3.2, 3, 3.9, .4, 1.6, .9, '#d1478a'); box(g, 6.4, 3, 3.9, .4, 1.6, .9, '#d1478a');
  }],
  esquadra: [10, 7, 5.8, g => {
    box(g, 0, 0, 0, 10, 7, 3.4, '#c9d2dc', { e: '#8995a5' }); box(g, 3.2, 6.6, 0, 3.6, 1.2, .24, '#b8b2a3');
    face(g, 'S', 10, 7, 3.4, g => { rr(g, 0, .7, 10, .5, '#2b4a80'); rr(g, 3, .2, 4, .95, '#2b4a80'); neon(g, 'POLICE', 5, .7, .74, '#ffffff', 'Play'); wins(g, .5, 1.6, 2, 1, 1, 1.2, 1.2, 1, { p: .9, glass: '#a9cfe6' }); door(g, 4.1, 1.4, 1.8, 2, '#2b4a80', { glass: 1, frame: '#fff' }); wins(g, 7.2, 1.6, 2, 1, 1, 1.2, 1.2, 1, { p: .9, glass: '#a9cfe6' }); for (const x of [3.5, 6.5]) bulb(g, x, 1.7, .16, '#6fb4ff'); });
    face(g, 'E', 10, 7, 3.4, g => { rr(g, 0, .7, 7, .5, '#1d3560'); for (let i = 0; i < 3; i++) { win(g, .7 + i * 2.1, 1.6, 1.4, .9, { p: .5, glass: '#5f7f98' }); for (let k = 1; k < 5; k++) line(g, [[.7 + i * 2.1 + k * .28, 1.6], [.7 + i * 2.1 + k * .28, 2.5]], INK, .08); } });
    parapet(g, 0, 0, 3.4, 10, 7, '#2b4a80', '#9aa4b0'); cyl(g, 7.8, 2.4, 3.7, .1, 1.4, '#6b7279', { lw: 1.4 }); ball(g, 7.8, 2.4, 5.2, .22, '#e2402f'); acUnit(g, 2, 2.4, 3.6);
  }, 30],
});
const ramp = O('ramp', 4, 2.2, 1.7, g => { if (EMIT) return; const n = 10, pr = i => { const t = i / n; return [t * 1.5, 1.35 * Math.pow(1 - t, 2)]; }; for (let i = 0; i < n; i++) { const a = pr(i), b = pr(i + 1); poly(g, P([a[0], 0, a[1]], [a[0], 2.2, a[1]], [b[0], 2.2, b[1]], [b[0], 0, b[1]]), shade('#c98f56', .22 - i * .03), null); } poly(g, [...Array(n + 1)].map((_, i) => iso(pr(i)[0], 2.2, pr(i)[1])).concat([iso(0, 2.2, 0)]), '#e2573a'); box(g, 1.6, .2, 0, 2.2, .12, .42, '#8d9299'); box(g, 1.6, 1.6, 0, 2.2, .3, .3, '#5ff0d8'); });
function motorMile(add) {
  add(ramp(166, 46.6), O('ledge', 2.4, .7, .5, g => { box(g, 0, 0, 0, 2.4, .7, .45, '#d8c7a4'); })(171.6, 46.4), cone2(171, 48.7), cone2(173, 48.9), bench(0)(174, 48.9 - .3), bin(163.2, 49));
  for (const x of [160, 169, 184]) add(lamp(x, 28.4)); for (const [x, y] of [[156.6, 38], [156.6, 54], [182.8, 38], [182.8, 54], [163, 40], [163, 55], [176.6, 47], [168, 62.6], [177, 62.6], [147, 43], [147, 48.8], [165, 34.6], [173, 56.8]]) add(lamp(x, y));
  add(busStop(163.5, 62.7), billboard(['AUTO SKETCH', 'AUTO SKETCH'], ['You look tired of walking.', 'Tens ar de quem anda muito a pé.'], '#23212a', '#ffae00')(152.4, 51.4), parked('#f3f1ea', 0, 'police')(186.2, 28), flagP('#2b4a80', '#ffc23d')(174.6, 27.2), hydrant(174.4, 28.6), flowers(3, 1, 0)(163.4, 27.1), flowers(2, 1, 2)(169.4, 27.1), mail(173.6, 28.5), news(163, 44.6 - .2));
  for (const [i, c, k] of [[0, '#3f7fe0', 'hatch'], [1, '#ffc23d', 'muscle'], [2, '#3cb24a', 'suv']]) add(parked(c, 1, k)(152.6 + i * 1.9, 37));
  add(tyres(161, 65), tyres(162, 65.4), dumpster(176.6, 65), crate(161, 73), crate(161.9, 73.4), contain('#8a5bb0', 1)(163.6, 74), contain('#e0699a', 2)(174, 73.6), barrel(166.4, 66), barrel(174.6, 70), parked('#8a7a5a', 0, 'pickup')(177, 68), sofaOut(168.6, 73.2), fence(8, .3, '#8a8f94')(160.4, 77));
  add(tree(1, 'b')(153, 24), tree(2, 'd')(156, 20), tree(3, 'b')(158.5, 25), tree(2, 'c')(174, 16.5), tree(1, 'b')(188.5, 23), tree(3, 'c')(187, 34), tree(2, 'b')(188, 41), tree(1, 'c')(186, 50), tree(3, 'b')(188, 57), tree(2, 'd')(185, 65), tree(1, 'b')(156, 67), tree(2, 'c')(153, 60), tree(3, 'd')(153, 33), pine()(189, 47), pine(.8)(155, 72), pine()(184, 72), bush('b')(155, 57), bush('c')(185, 37), bush('b')(186, 61), telescope(189.6, 53));
}
