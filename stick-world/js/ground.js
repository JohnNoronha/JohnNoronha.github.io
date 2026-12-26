'use strict';
// ---------------------------------------------------------------- chão orgânico: contornos alisados em vez de quadrados
// Cada material é uma região de casas da grelha. Segue-se a fronteira dessa região e alisa-se a linha até deixar de ter cantos.
function contours(test, passes) {
  const E = new Map(), key = (x, y) => y * (W + 2) + x, put = (x0, y0, x1, y1) => { const k = key(x0, y0); (E.get(k) || E.set(k, []).get(k)).push([x1, y1, x1 - x0, y1 - y0]); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (test(x, y)) { if (!test(x, y - 1)) put(x, y, x + 1, y); if (!test(x + 1, y)) put(x + 1, y, x + 1, y + 1); if (!test(x, y + 1)) put(x + 1, y + 1, x, y + 1); if (!test(x - 1, y)) put(x, y + 1, x, y); }
  const out = []; for (const [k, l] of E) while (l.length) {
    const p = []; let x = k % (W + 2), y = Math.floor(k / (W + 2)), c = l.pop(); const sx = x, sy = y; for (let n = 0; n < 9000; n++) { p.push([x + c[2] * .5, y + c[3] * .5]); x = c[0]; y = c[1]; if (x === sx && y === sy) break; const o = E.get(key(x, y)); if (!o || !o.length) break; let bi = 0; if (o.length > 1) bi = o.findIndex(q => q[2] === -c[3] && q[3] === c[2]); if (bi < 0) bi = 0; c = o.splice(bi, 1)[0]; }
    if (p.length < 4) continue; let q = p; for (let i = 0; i < passes; i++) { const n = q.length; q = q.map((v, j) => { const a = q[(j + n - 1) % n], b = q[(j + 1) % n]; return [(a[0] + 2 * v[0] + b[0]) / 4, (a[1] + 2 * v[1] + b[1]) / 4]; }); }
    const X = q.map(v => v[0]), Y = q.map(v => v[1]), path = new Path2D(), n = q.length; for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; i ? path.quadraticCurveTo(a[0], a[1], m[0], m[1]) : path.moveTo(m[0], m[1]); } path.quadraticCurveTo(q[0][0], q[0][1], (q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2); path.closePath();
    out.push({ q, path, x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y) });
  } return out;
}
const tt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? V : T[y * W + x];
const LAY = (() => {
  const is = (...l) => (x, y) => l.includes(tt(x, y)), deck = (x, y) => tt(x, y) === BR && !islAt(x, y);
  // a calçada passa por baixo dos tabuleiros novos, para não acabar em bola antes de lá chegar
  const sob = f => (x, y) => f(x, y) || tt(x, y) === BR && Br22.M[y * W + x] === 1;
  return {
    land: ISLANDS.map((I, n) => I ? contours((x, y) => islAt(x, y) === n, 7) : []), all: contours((x, y) => tt(x, y) !== V && !deck(x, y), 7), deck,
    dirt: contours(is(DT), 5), sand: contours(is(SD, WA), 8), wat: contours(is(WA), 8), deep: contours((x, y) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (tt(x + i, y + j) !== WA) return false; return true; }, 8),
    pave: contours(sob(is(SW, RD, PL, CC)), 6), pl: contours(sob(is(PL)), 14), cc: contours(is(CC), 12), road: contours(is(RD), 7), br: [...contours((x, y) => tt(x, y) === BR && !Br22.M[y * W + x], 0), ...Br22.contornos()] };
})();
const pathIn = (l, x0, y0, x1, y1) => { let P = null; for (const c of l) if (c.x1 > x0 && c.x0 < x1 && c.y1 > y0 && c.y0 < y1) { P = P || new Path2D(); P.addPath(c.path); } return P; };

// minimapa pré-desenhado (mesma projeção e os mesmos contornos do jogo)
function buildMap() {
  const c = MapImg = document.createElement('canvas'); c.width = (W + H) * MK + 8; c.height = (W + H) * MK / 2 + 8; const g = c.getContext('2d'), all = l => pathIn(l, -9, -9, 999, 999), f = (l, col, st, lw) => { const p = all(l); if (!p) return; if (col) { g.fillStyle = col; g.fill(p, 'evenodd'); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(p); } };
  g.save(); g.translate(0, 9); g.transform(MK, MK / 2, -MK, MK / 2, MOX, 4); f(LAY.all, '#6b5442'); g.restore(); g.save(); g.transform(MK, MK / 2, -MK, MK / 2, MOX, 4); f(LAY.br, '#a9794a', '#6b4a2e', .3);
  ISLANDS.forEach((I, n) => I && f(LAY.land[n], I.g[0], shade(I.g[0], -.35), .3)); f(LAY.dirt, '#d2b47c'); f(LAY.sand, '#e9d7a2'); f(LAY.wat, '#5fb9d4', '#3d8aa6', .25); f(LAY.pave, '#cfc8b6'); f(LAY.pl, '#dccda7'); f(LAY.cc, '#a9a59b'); f(LAY.road, '#5b5862'); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (tt(x, y) === BR) { g.fillStyle = '#a9794a'; g.fillRect(x, y, 1.02, 1.02); } g.restore();
  const q = (x0, y0, x1, y1, f, st) => { g.beginPath(); [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach((p, i) => { const a = mapPt(...p); i ? g.lineTo(...a) : g.moveTo(...a); }); g.closePath(); g.fillStyle = f; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = .8; g.stroke(); } };
  const BC = { dojo: '#33527f', clube: '#8a4a3e', tiro: '#2f9a94', igreja: '#4a6f95', pub: '#2f6a54', lab: '#cfe0e2', negocio: '#ffae00', hotel: '#1f7f7a', corta: '#6a5a4e', cabel: '#ff9fb8', penhor: '#6b4f8a', bici: '#7cc47a', camara: '#f2ead6', motel: '#f2b8a0', canil: '#8fc4d8', hospital: '#e6ebe8', casino: '#8d3a74', disco: '#3a3648', banco: '#e2d9c0', mcstick: '#c8402f', super: '#3d8f4f', armas: '#6d7350', ginasio: '#a8483a', pizza: '#e0a53c', armazem: '#7d8a92', escola: '#c8553f', uni: '#e3d7ba', cafe: '#3f6b5c', inkcorp: '#5f8fb5', fabrica: '#a9583f', obras: '#f0b429', stand: '#e2e6ea', skate: '#ff7a3d', mobilia: '#2f6fb8', esquadra: '#3f5f94', moda: '#e95a9c', relojoaria: '#2a7f78', praia: '#5fc4d0', farol: '#f3efe4' };
  for (const s of City.statics) if (s.bld) { const h = s.h * 2.2, u = mapPt(s.x, s.y1), v = mapPt(s.x1, s.y1), w = mapPt(s.x1, s.y), k = BC[s.bld] || '#f08a2c'; g.beginPath(); g.moveTo(...u); g.lineTo(...v); g.lineTo(...w); g.lineTo(w[0], w[1] - h); g.lineTo(v[0], v[1] - h); g.lineTo(u[0], u[1] - h); g.closePath(); g.fillStyle = shade(k, -.3); g.fill(); g.save(); g.translate(0, -h); q(s.x, s.y, s.x1, s.y1, k, SOFT); g.restore(); } else if (s.soft) { const p = mapPt(s.x + .5, s.y + .5); g.fillStyle = '#4c7f3c'; g.beginPath(); g.arc(p[0], p[1] - 2, 3.4, 0, 7); g.fill(); g.fillStyle = '#6fa553'; g.beginPath(); g.arc(p[0] - .8, p[1] - 3, 2, 0, 7); g.fill(); }
}

const CH = 12, chunks = new Map();
function groundChunk(cx, cy) { return IA === 1 && IB === 1 ? groundChunk1(cx, cy) : flat(() => groundChunk1(cx, cy)); }
function groundChunk1(cx, cy) {
  const k = cx * 100 + cy; let c = chunks.get(k); if (c) { c.f = frame; return c; }
  c = { f: frame, empty: true }; const x0 = cx * CH, y0 = cy * CH, x1 = x0 + CH, y1 = y0 + CH;
  for (let y = Math.max(0, y0 - 1); y < Math.min(H, y1 + 1) && c.empty; y++) for (let x = Math.max(0, x0 - 1); x < Math.min(W, x1 + 1); x++) if (T[y * W + x]) { c.empty = false; break; }
  if (!c.empty) {
    const cv = c.c = document.createElement('canvas'), pw = CH * 2 * TW + 8, ph = CH * 2 * TH + 8; cv.width = Math.ceil(pw * SS); cv.height = Math.ceil(ph * SS); c.l = (x0 - y0 - CH) * TW - 4; c.t = (x0 + y0) * TH - 4; c.w = cv.width / SS; c.h = cv.height / SS;
    const g = cv.getContext('2d'); g.scale(SS, SS); g.translate(-c.l, -c.t); g.beginPath(); [[x0 - .03, y0 - .03], [x0 + CH + .03, y0 - .03], [x0 + CH + .03, y0 + CH + .03], [x0 - .03, y0 + CH + .03]].forEach((p, i) => { const a = iso(...p); i ? g.lineTo(...a) : g.moveTo(...a); }); g.closePath(); g.save(); g.clip(); g.transform(TW, TH, -TW, TH, 0, 0);
    const PP = l => pathIn(l, x0 - 2, y0 - 2, x1 + 2, y1 + 2), fill = (p, f, st, lw) => { if (!p) return; if (f) { g.fillStyle = f; g.fill(p, 'evenodd'); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(p); } }, inside = (p, fn) => { if (!p) return; g.save(); g.clip(p, 'evenodd'); fn(); g.restore(); };
    const each = (t, fn, m = 1) => { for (let y = Math.max(0, y0 - m); y < Math.min(H, y1 + m); y++) for (let x = Math.max(0, x0 - m); x < Math.min(W, x1 + m); x++) if (T[y * W + x] === t) fn(x, y, hash(x, y)); };
    g.lineJoin = 'round';
    // relva: manchas grandes e irregulares, orla mais escura e tufos
    // o canto entre a relva e o passeio de uma ponte fica com relva por baixo, e não com céu
    inside(PP(LAY.all), () => LAY.land.forEach((l, n) => { const p = PP(l); if (p) fill(p, null, ISLANDS[n].g[0], 5); }));
    LAY.land.forEach((l, n) => { const p = PP(l); if (!p) return; const G0 = ISLANDS[n].g[0]; fill(p, G0); inside(p, () => {
      each(G, (x, y, h0) => { const h = hash(x + 40, y), w = Math.sin(x * .31 + y * .12) + Math.sin(y * .27 - x * .09); if (w > .5 || h > .82) { g.fillStyle = shade(G0, w > .5 ? -.075 : .09); g.beginPath(); g.ellipse(x + h, y + hash(y, x), .75 + h * .35, .5 + h * .3, h * 3, 0, 7); g.fill(); } }, 2);
      g.strokeStyle = 'rgba(38,58,22,.2)'; g.lineWidth = 2.6; g.stroke(p); g.strokeStyle = 'rgba(38,58,22,.22)'; g.lineWidth = 1.2; g.stroke(p); g.strokeStyle = 'rgba(255,250,200,.35)'; g.lineWidth = .32; g.stroke(p); }); });
    each(G, (x, y, h) => {
      if (h > .7) { g.strokeStyle = 'rgba(40,60,20,.5)'; g.lineWidth = .05; g.beginPath(); for (let i = 0; i < 4; i++) { g.moveTo(x + .25 + i * .09, y + .5); g.lineTo(x + .1 + i * .15, y + .24 + (i % 2) * .08); } g.stroke(); }
      if (h < .07) { const q = hash(y, x); for (let i = 0; i < 3; i++) { g.fillStyle = q < .3 ? '#f7d046' : q < .6 ? '#fff' : q < .8 ? '#f0a0c0' : '#b9a6f0'; g.beginPath(); g.arc(x + hash(x, i) * .9, y + hash(i, y) * .9, .09, 0, 7); g.fill(); } }
      if (h > .982) { g.fillStyle = '#b8b2a3'; g.strokeStyle = 'rgba(40,34,50,.55)'; g.lineWidth = .05; g.beginPath(); g.ellipse(x + .5, y + .5, .34, .24, .6, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x + .92, y + .4, .18, .13, .6, 0, 7); g.fill(); g.stroke(); } });
    let p = PP(LAY.dirt); fill(p, '#cfae76', 'rgba(90,60,25,.42)', .12); inside(p, () => { each(DT, (x, y, h) => { g.fillStyle = h < .5 ? 'rgba(120,85,40,.14)' : 'rgba(255,240,200,.2)'; g.beginPath(); g.ellipse(x + h, y + hash(y, x), .5, .2, h * 3, 0, 7); g.fill(); if (h > .9) { g.fillStyle = '#a58a5c'; g.beginPath(); g.arc(x + .5, y + .4, .09, 0, 7); g.fill(); } }); });
    p = PP(LAY.sand); fill(p, '#ecd9a3', 'rgba(150,115,60,.5)', .1); inside(p, () => each(SD, (x, y, h) => { g.strokeStyle = 'rgba(170,130,70,.32)'; g.lineWidth = .05; g.beginPath(); g.moveTo(x, y + h); g.quadraticCurveTo(x + .5, y + h - .2, x + 1, y + h); g.stroke(); if (h > .94) { g.fillStyle = h > .97 ? '#f6a5a0' : '#fff'; g.beginPath(); g.arc(x + .5, y + .5, .13, 0, 7); g.fill(); } }));
    // água: fundo mais escuro, margem clara e espuma
    p = PP(LAY.wat); fill(p, '#6cc8dc'); inside(p, () => { const d = PP(LAY.deep); fill(d, '#46a9cb'); if (p) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = .34; g.stroke(p); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .1; g.setLineDash([1.1, .7]); g.save(); g.translate(0, 0); g.lineWidth = 1.3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke(p); g.restore(); g.setLineDash([]); } each(WA, (x, y, h) => { if (h > .72) { g.strokeStyle = 'rgba(210,244,250,.75)'; g.lineWidth = .06; g.beginPath(); g.moveTo(x + .1, y + .5); g.quadraticCurveTo(x + .3, y + .34, x + .5, y + .5); g.quadraticCurveTo(x + .7, y + .64, x + .9, y + .5); g.stroke(); } }); }); fill(p, null, '#3d8aa6', .09);
    p = PP(LAY.pave); fill(p, '#c3bdad', 'rgba(23,21,26,.55)', .13); inside(p, () => { each(SW, (x, y, h) => { if (h < .5) { g.fillStyle = 'rgba(120,112,96,.1)'; g.fillRect(x, y, 1, 1); } g.strokeStyle = 'rgba(60,55,50,.24)'; g.lineWidth = .04; g.strokeRect(x, y, 1, 1); }); g.strokeStyle = 'rgba(255,252,240,.5)'; g.lineWidth = .3; g.stroke(p); });
    p = PP(LAY.cc); fill(p, '#94908a', 'rgba(23,21,26,.35)', .08); inside(p, () => each(CC, (x, y, h) => { if (h < .4) { g.fillStyle = 'rgba(40,36,44,.07)'; g.beginPath(); g.ellipse(x + h, y + .5, .9, .5, h * 6, 0, 7); g.fill(); } if (h > .95) crack(x, y); }));
    p = PP(LAY.pl); fill(p, '#d8caa8', 'rgba(60,50,40,.5)', .12); inside(p, () => { each(PL, (x, y, h) => { g.fillStyle = (x + y) & 1 ? 'rgba(150,120,70,.13)' : h > .8 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,0)'; g.fillRect(x, y, 1, 1); if (h > .55) { g.strokeStyle = 'rgba(90,70,40,.22)'; g.lineWidth = .04; g.strokeRect(x + .02, y + .02, .96, .96); } }); g.strokeStyle = 'rgba(178,140,86,.5)'; g.lineWidth = .7; g.stroke(p); });
    // estrada com lancil
    function crack(x, y) { g.strokeStyle = 'rgba(20,18,24,.45)'; g.lineWidth = .05; g.beginPath(); g.moveTo(x + .1, y + .2); g.lineTo(x + .45, y + .5); g.lineTo(x + .5, y + .85); g.lineTo(x + .9, y + .95); g.stroke(); }
    p = PP(LAY.road); if (p) { g.strokeStyle = 'rgba(23,21,26,.4)'; g.lineWidth = .5; g.stroke(p); g.strokeStyle = '#e2dac6'; g.lineWidth = .38; g.stroke(p); fill(p, '#54515b'); inside(p, () => {
      each(RD, (x, y, h) => { if (h < .4) { g.fillStyle = h < .2 ? 'rgba(20,18,26,.1)' : 'rgba(255,255,255,.025)'; g.beginPath(); g.ellipse(x + .5, y + .5, .9, .6, h * 9, 0, 7); g.fill(); } if (h > .95) crack(x, y);
        if (hash(y, x + 9) > .992) { g.fillStyle = '#45424c'; g.strokeStyle = '#2f2d35'; g.lineWidth = .07; g.beginPath(); g.arc(x + .5, y + .5, .34, 0, 7); g.fill(); g.stroke(); g.beginPath(); for (let i = -1; i < 2; i++) { g.moveTo(x + .28, y + .5 + i * .14); g.lineTo(x + .72, y + .5 + i * .14); } g.stroke(); }
        if (hash(x + 3, y + 77) > .985) { g.strokeStyle = 'rgba(20,18,24,.28)'; g.lineWidth = .14; g.beginPath(); g.moveTo(x, y + .2); g.quadraticCurveTo(x + 1, y + .1, x + 1.9, y + .6); g.moveTo(x, y + .75); g.quadraticCurveTo(x + 1, y + .65, x + 1.9, y + 1.15); g.stroke(); } });
      g.strokeStyle = 'rgba(16,14,22,.3)'; g.lineWidth = .7; g.stroke(p); }); }
    // pontes de madeira
    each(BR, (x, y, h) => { if (Br22.M[y * W + x]) return; const we = tt(x - 1, y) === BR && tt(x + 1, y) === BR, ns = !(we && !(tt(x, y - 1) === BR && tt(x, y + 1) === BR)); g.fillStyle = h < .5 ? '#b58550' : '#ad7d49'; g.fillRect(x - .02, y - .02, 1.04, 1.04); g.strokeStyle = 'rgba(60,35,20,.6)'; g.lineWidth = .05; for (let i = 0; i < 2; i++) { g.beginPath(); if (ns) { g.moveTo(x, y + i * .5); g.lineTo(x + 1, y + i * .5); } else { g.moveTo(x + i * .5, y); g.lineTo(x + i * .5, y + 1); } g.stroke(); } const e = (a, b, c, d, q) => { if (q !== BR) { g.strokeStyle = '#6b4a2e'; g.lineWidth = .16; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } }; e(x, y, x + 1, y, tt(x, y - 1)); e(x, y + 1, x + 1, y + 1, tt(x, y + 1)); e(x, y, x, y + 1, tt(x - 1, y)); e(x + 1, y, x + 1, y + 1, tt(x + 1, y)); });
    for (const d of City.decals) if (!d.bl && d.x1 > x0 && d.x0 < x0 + CH && d.y1 > y0 && d.y0 < y0 + CH) { g.save(); d.fn(g); g.restore(); }
    g.save(); { const u = new Path2D(), a = PP(LAY.all), b = PP(LAY.br); a && u.addPath(a); b && u.addPath(b); g.clip(u, 'nonzero'); } Ink.ground(g, x0, y0, [SS, 0, 0, SS, -c.l * SS, -c.t * SS]); g.restore();
    p = PP(LAY.all); g.save(); const q = PP(LAY.br); if (p) { const u = new Path2D(p); if (q) u.addPath(q); g.clip(u, 'nonzero'); } groundShade(g, x0, y0); g.restore();
    for (const d of City.decals) if (d.bl && d.x1 > x0 && d.x0 < x0 + CH && d.y1 > y0 && d.y0 < y0 + CH) { g.save(); d.fn(g); g.restore(); }
    { const u = Br22.fora(x0, y0); if (u) g.clip(u, 'evenodd'); } fill(p, null, 'rgba(23,21,26,.6)', .08); g.restore();
  }
  if (!c.empty) Heal.mark(c, x0, y0); chunks.set(k, c); return c;
}
// o browser pode deitar fora o conteúdo de uma imagem quando a placa gráfica fica sem memória: o quadrado de chão desaparecia até sair da vista.
// Cada pedaço guarda um ponto que tem de ter tinta; de tempos a tempos espreita-se um dos que estão no ecrã e, se estiver em branco, desenha-se tudo de novo.
const Heal = {   // no telemóvel não se espreita: ler a imagem de volta pára a placa gráfica; bastam os avisos do browser
  p: null, n: 0, i: 0, fixed: 0,
  mark(c, x0, y0) { c.c.addEventListener('contextlost', () => this.all()); if (TCH()) return; for (const m of [6, 3, 9, 1, 10, 2, 8, 4, 7, 5, 0, 11]) for (let j = 0; j < CH; j++) { const x = x0 + (m + j * 5) % CH, y = y0 + j; if (tt(x, y) === V || tt(x - 1, y) === V || tt(x + 1, y) === V || tt(x, y - 1) === V || tt(x, y + 1) === V) continue; const q = iso1(x + .5, y + .5, 0); c.pt = [Math.round((q[0] - c.l) / c.w * c.c.width), Math.round((q[1] - c.t) / c.h * c.c.height)]; if (!this.inked(c)) { c.pt = null; continue; } return; } },
  inked(c) { if (!this.p) { const q = document.createElement('canvas'); q.width = q.height = 1; this.p = q.getContext('2d', { willReadFrequently: true }); } const g = this.p; g.clearRect(0, 0, 1, 1); g.drawImage(c.c, c.pt[0], c.pt[1], 1, 1, 0, 0, 1, 1); return g.getImageData(0, 0, 1, 1).data[3] > 100; },
  all() { if (now === this.w9) return; this.w9 = now; chunks.clear(); SPR.clear(); this.fixed++; if (typeof World3 !== 'undefined' && World3.gl) { for (const m of World3.tex.values()) World3.gl.deleteTexture(m.t); World3.tex.clear(); } },
  tick() { if (++this.n % 6) return; const l = []; for (const c of chunks.values()) if (c.pt && frame - c.f < 8) l.push(c); if (!l.length) return; const c = l[this.i++ % l.length]; if (!this.inked(c)) this.all(); },
};

// ---- falésias: o lado de baixo das ilhas, seguindo os mesmos contornos
const cliffs = [];
(function () {
  const EX = LAY.land.map(l => { let a = 1e9, b = -1e9; for (const c of l) for (const q of c.q) { a = Math.min(a, q[0] - q[1]); b = Math.max(b, q[0] - q[1]); } return [a, b]; });
  const dep = (sx, n) => { if (!n) return .4; const [l, r] = EX[n], u = clamp(((sx - l) / (r - l)) * 2 - 1, -1, 1); return .9 + 9.4 * Math.pow(1 - u * u, .62) + Math.sin(sx * 1.1) * .8 + Math.sin(sx * 2.7 + n) * .45; };
  for (const c of LAY.all) { const q = c.q, n = q.length, run = []; for (let i = 0; i < n; i++) {
    const a = q[i], b = q[(i + 1) % n], nx = b[1] - a[1], ny = -(b[0] - a[0]), l = hyp(nx, ny) || 1; if ((nx + ny) / l < .02) continue; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; let k = 0, w = 0; for (const s of [.3, .7, 1.1]) { const X = mx - nx / l * s, Y = my - ny / l * s; k = k || islAt(X, Y); if (at(X, Y) === WA) w = 1; }
    const L0 = a[0] - a[1] < b[0] - b[1] ? [a, b] : [b, a]; cliffs.push({ a: L0[0], b: L0[1], da: dep(L0[0][0] - L0[0][1], k), db: dep(L0[1][0] - L0[1][1], k), s: clamp((nx / l + .1) / 1.1, 0, 1), br: !k, w, h: hash(i, Math.round(mx)) }); run[i] = cliffs[cliffs.length - 1]; }
    // junto a uma ponte a rocha afina aos poucos, em vez de acabar num corte a direito
    for (const dir of [1, -1]) { let m = 1e9; for (let s = 0; s < n * 2; s++) { const i = ((dir * s) % n + n) % n, a = q[i], b = q[(i + 1) % n], X = (a[0] + b[0]) / 2, Y = (a[1] + b[1]) / 2, k = islAt(X, Y) || islAt(X - .8, Y) || islAt(X, Y - .8) || islAt(X - .8, Y - .8); if (!k) m = 0; const r = run[i]; if (r && r.br) m = 0; else if (!r) m = Math.min(m, 2.2); const l = hyp(b[0] - a[0], b[1] - a[1]); if (r && !r.br) { const rmp = v => .4 + Math.min(v * 1.25, .16 * v * v + .12 * v), L0 = rmp(m), L1 = rmp(m + l), fl = (dir > 0) === (r.a === a); r.da = Math.min(r.da, fl ? L0 : L1); r.db = Math.min(r.db, fl ? L1 : L0); } m += l; } }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (LAY.deck(x, y) && !Br22.M[y * W + x]) { if (tt(x, y + 1) === V) cliffs.push({ a: [x, y + 1], b: [x + 1, y + 1], da: .4, db: .4, s: 0, br: 1, wood: 1 }); if (tt(x + 1, y) === V) cliffs.push({ a: [x + 1, y + 1], b: [x + 1, y], da: .4, db: .4, s: 1, br: 1, wood: 1 }); }
  const S5 = (a, b) => [0, .25, .5, .75, 1].map(t => mix(a, b, t)), P5 = { d: S5('#7b6150', '#5a463b'), d2: S5('#624c40', '#46362f'), e: S5('#93704b', '#6e5238'), g: S5('#7da04e', '#5d7f3b'), r: S5('#9a948a', '#74706c'), w: S5('#8a6038', '#6b4a2e') };
  for (const c of cliffs) { const i = Math.round(c.s * 4); c.c = [P5.d[i], P5.d2[i], P5.e[i], P5.g[i], P5.r[i], P5.w[i]]; const A = iso(...c.a), B = iso(...c.b); c.A = A; c.B = B; } cliffs.sort((p, q) => (p.A[1] + p.B[1]) - (q.A[1] + q.B[1]));
})();
function drawCliffs(g, vx0, vy0, vx1, vy1, t) {
  const late = []; for (const c of cliffs) {
    const a = c.A, b = c.B; if (b[0] < vx0 || a[0] > vx1 || a[1] > vy1 + 40 || a[1] + 440 < vy0) continue;
    const q = (z0, z1, w0, w1, f) => { g.beginPath(); g.moveTo(a[0] - .6, a[1] + z0); g.lineTo(b[0] + .6, b[1] + w0); g.lineTo(b[0] + .6, b[1] + w1); g.lineTo(a[0] - .6, a[1] + z1); g.closePath(); g.fillStyle = f; g.fill(); }, C = c.c;
    if (c.br) { q(0, 13, 0, 13, c.wood ? C[5] : C[4]); if (!c.wood) q(9, 13, 9, 13, C[1]); g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(a[0], a[1] + 13); g.lineTo(b[0], b[1] + 13); g.stroke(); continue; }
    const A = c.da * HZ, B = c.db * HZ, h = c.h, sm = x => Math.sin(x * .045) * 5 + Math.sin(x * .017) * 4, e0 = Math.min(27 + sm(a[0]), A * .7), e1 = Math.min(27 + sm(b[0]), B * .7);
    q(0, A, 0, B, C[0]); q(A * .5 + sm(a[0]) * 2, A, B * .5 + sm(b[0]) * 2, B, C[1]); q(0, e0, 0, e1, C[2]); const f = x => 8 + Math.abs(Math.sin(x * .11)) * 7; q(0, Math.min(f(a[0]), A * .5), 0, Math.min(f(b[0]), B * .5), C[3]);
    g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a[0], a[1] + A); g.lineTo(b[0], b[1] + B); g.stroke();
    if (h > .86) { g.fillStyle = C[4]; g.strokeStyle = 'rgba(23,21,26,.45)'; g.lineWidth = 1; g.beginPath(); g.ellipse((a[0] + b[0]) / 2, a[1] + 46 + (h - .86) * A * 3.4, 9 + h * 5, 6, 0, 0, 7); late.push([(a[0] + b[0]) / 2, a[1] + 46 + (h - .86) * A * 3.4, 8 + (h * 97 % 1) * 9, C[4]]); }
    else if (h < .1) late.push([a[0], a[1] + 10, -20 - h * 300, C[3]]);
    if (c.w) { const L = 380, gr = g.createLinearGradient(0, a[1], 0, a[1] + L); gr.addColorStop(0, '#7fd0e6'); gr.addColorStop(.6, 'rgba(190,235,245,.8)'); gr.addColorStop(1, 'rgba(230,250,255,0)'); q(0, L, 0, L, gr); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { const u = (i * .33 + .15), yy = ((t * 190 + i * 97 + h * 900) % (L - 70)), xx = lerp(a[0], b[0], u); g.beginPath(); g.moveTo(xx, a[1] + yy); g.lineTo(xx, a[1] + yy + 34); g.stroke(); } }
  }
  for (const [x, y, r, c] of late) if (r > 0) { g.fillStyle = c; g.strokeStyle = 'rgba(23,21,26,.4)'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, r, r * .62, .2, 0, 7); g.fill(); g.stroke(); } else { g.strokeStyle = c; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5 + Math.sin(t + x) * 2, y - r * .5, x + Math.sin(t * 1.2 + x) * 4, y - r); g.stroke(); g.fillStyle = c; for (let i = 1; i < 4; i++) { g.beginPath(); g.ellipse(x + 2 + (i % 2 ? 3 : -3), y - r * i / 4, 3, 1.8, i, 0, 7); g.fill(); } }
}
// a rede de caminhos muda com a terra: casas sem chão nenhum por baixo da pessoa
const overVoid = (x, y) => at(x, y) === V && at(x + .22, y) === V && at(x - .22, y) === V && at(x, y + .22) === V && at(x, y - .22) === V && !pintado(x, y);
const pctx = document.createElement('canvas').getContext('2d'), pintado = (x, y) => { let n = 0; for (const c of LAY.all) if (x > c.x0 && x < c.x1 && y > c.y0 && y < c.y1 && pctx.isPointInPath(c.path, x, y)) n++; return n % 2 === 1; };
