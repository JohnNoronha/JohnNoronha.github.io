'use strict';
// ---------------------------------------------------------------- personagens
// roupas, chapéus, extras e poses acrescentados por wear14.js
const TOPX = {}, BACKX = {}, BODX = {}, HEDX = {}, HATX = {}, HATOPEN = {}, SHOEX = {}, POSEX = {}, BIGH = { k: 0 }, LONGT = /^(coat|trench|robe|lab|poncho|banana)$/;
function hat(g, k, f) {
  const o = (c, fn) => { g.beginPath(); fn(); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.02; g.stroke(); };
  if (HATX[k]) return HATX[k](g, o);
  if (k === 'cap') { o('#c8402f', () => { g.arc(0, -2, 9.6, Math.PI, 0); }); o('#a83324', () => g.rect(3, -4, 12, 3)); }
  if (k === 'mc') { o('#f2c230', () => { g.arc(0, -2, 9.6, Math.PI, 0); }); o('#c8402f', () => g.rect(3, -4, 12, 3)); }
  if (k === 'chef') { o('#fff', () => g.rect(-7, -13, 14, 8)); o('#fff', () => g.ellipse(0, -15, 11, 6, 0, 0, 7)); }
  if (k === 'nurse') { o('#fff', () => g.rect(-6, -13, 12, 7)); g.fillStyle = '#19a08f'; g.fillRect(-1.2, -12, 2.4, 5); g.fillRect(-2.7, -10.6, 5.4, 2.2); }
  if (/^band/.test(k)) { const c = (GANGS[k[4]] || GANGS.R).c2; o(c, () => { g.moveTo(-9, -3); g.lineTo(9, -3); g.lineTo(8, 2); g.lineTo(-8, 2); }); o(c, () => { g.moveTo(-8, -2); g.lineTo(-17, 1); g.lineTo(-14, 5); }); }
  if (/^boss/.test(k)) { hat(g, 'band' + k[4]); o('#e8b72c', () => { g.moveTo(-8, -7); g.lineTo(-9, -16); g.lineTo(-4, -12); g.lineTo(0, -18); g.lineTo(4, -12); g.lineTo(9, -16); g.lineTo(8, -7); }); }
  if (k === 'top') { o('#2a2730', () => g.rect(-7, -22, 14, 14)); o('#2a2730', () => g.rect(-12, -9, 24, 3)); o('#b7372f', () => g.rect(-7, -12, 14, 3)); }
  if (k === 'bow') o('#e05a8c', () => { g.moveTo(0, -8); g.lineTo(-8, -14); g.lineTo(-8, -4); g.lineTo(8, -14); g.lineTo(8, -4); });
  if (k === 'hair') o('#4b2e1c', () => { g.moveTo(9, -3); g.arc(0, 0, 10, -.3, Math.PI * 1.05, true); g.lineTo(-13, 9); g.lineTo(-7, 6); g.lineTo(-6, -4); });
  if (k === 'mohawk') o('#3cb24a', () => { g.moveTo(-8, -5); g.lineTo(-7, -14); g.lineTo(-3, -10); g.lineTo(0, -18); g.lineTo(3, -10); g.lineTo(8, -13); g.lineTo(8, -4); });
  if (k === 'glasses') { g.fillStyle = INK; g.fillRect(-2, -3, 7, 5); g.fillRect(5, -2, 5, 1.6); }
  if (k === 'old') { o('#f1efe9', () => { g.moveTo(-7, 4); g.quadraticCurveTo(-7, 13, 0, 17); g.quadraticCurveTo(3, 19, 5, 16); g.quadraticCurveTo(10, 11, 9, 3); g.quadraticCurveTo(7, 7, 3.6, 6); g.quadraticCurveTo(-2, 6, -7, 4); }); o('#f1efe9', () => { g.moveTo(-.6, 5.4); g.quadraticCurveTo(1, 1.8, 3.8, 3.2); g.quadraticCurveTo(7, 1.6, 9.6, 5); g.quadraticCurveTo(6, 6.4, 3.8, 4.8); g.quadraticCurveTo(2, 6.6, -.6, 5.4); }); o('#f1efe9', () => { g.ellipse(-8.4, -2, 3, 4.2, .3, 0, 7); }); g.save(); g.strokeStyle = '#8d8a84'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-.4, -4.4); g.lineTo(2.8, -5); g.moveTo(4.8, -5); g.lineTo(8, -4); g.stroke(); g.restore(); }
  if (k === 'police') { o('#24427a', () => g.rect(-9, -12, 18, 7)); o('#1a2f58', () => g.rect(-6, -6, 18, 3)); }
  if (k === 'phones') { g.beginPath(); g.arc(0, 0, 10.5, Math.PI, 0); g.strokeStyle = '#26e0c8'; g.lineWidth = 3; g.stroke(); o('#26e0c8', () => g.ellipse(-1, 1, 3.6, 5, 0, 0, 7)); }
  if (k === 'viking') { o('#8d9299', () => g.arc(0, -2, 10, Math.PI, 0)); o('#f0e8d2', () => { g.moveTo(-9, -4); g.quadraticCurveTo(-19, -6, -16, -16); g.quadraticCurveTo(-13, -9, -8, -9); }); o('#f0e8d2', () => { g.moveTo(9, -4); g.quadraticCurveTo(19, -6, 16, -16); g.quadraticCurveTo(13, -9, 8, -9); }); }
}
function weaponArt(g, k) {            // desenhado na mão, a apontar para +x
  const o = (c, pts, lw = 1.6) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
  if (k === 'taco') o('#c08a4a', [[-4, -1.4], [24, -3.4], [27, 0], [24, 3.4], [-4, 1.4]]);
  if (k === 'faca') { o('#3a3036', [[-3, -2], [4, -2], [4, 2], [-3, 2]]); o('#d9e2e8', [[4, -2.6], [15, -1], [18, 2], [4, 2.4]]); }
  if (k === 'lapis') { o('#f0b429', [[-6, -3], [24, -3], [24, 3], [-6, 3]]); o('#f2d9b0', [[24, -3], [33, 0], [24, 3]]); o('#e58a94', [[-11, -3], [-6, -3], [-6, 3], [-11, 3]]); }
  if (k === 'pistola') { o('#4a4e57', [[-2, -5], [13, -5], [13, -1], [3, -1], [2, 5], [-2, 5]]); }
  if (k === 'uzi') { o('#3d4048', [[-7, -5], [16, -5], [16, 0], [-7, 0]]); o('#24262b', [[2, 0], [6, 0], [7, 9], [3, 9]]); }
  if (k === 'cacadeira') { o('#8a5a30', [[-12, -1], [2, -4], [2, 1], [-12, 5]]); o('#565b63', [[2, -4], [27, -4], [27, 0], [2, 0]]); }
}
// cara: dois olhos que pestanejam e uma boca que muda com o que se passa
function faceArt(g, e, p) {
  if ((e.hat === 'glasses' || (e.wear && e.wear.g && e.wear.g !== 'round')) && !e.ko) return; const bl = e.ko || Math.sin(p * .23 + (e.sp || 1) * 9) > .985 || (e.pose === 'sleep'); g.fillStyle = g.strokeStyle = '#211d27'; g.lineWidth = 1.2; g.lineCap = 'round';
  for (const x of [1.4, 5.8]) { g.beginPath(); if (e.ko) { g.moveTo(x - 1.3, -2.3); g.lineTo(x + 1.3, .3); g.moveTo(x + 1.3, -2.3); g.lineTo(x - 1.3, .3); g.stroke(); } else if (bl) { g.moveTo(x - 1.2, -.8); g.lineTo(x + 1.2, -.8); g.stroke(); } else { g.ellipse(x, -1, 1.15, 1.7, 0, 0, 7); g.fill(); } }
  g.beginPath(); if (e.scare > 0 || e.flash > 0) { g.ellipse(3.8, 4, 1.4, 1.9, 0, 0, 7); g.fill(); } else if (e.k === 'gang' || e.tg) { g.moveTo(1.6, 4.4); g.lineTo(5.8, 3.4); g.stroke(); g.beginPath(); g.moveTo(-.4, -4.2); g.lineTo(2.6, -3); g.moveTo(7.6, -4); g.lineTo(5, -3); g.stroke(); } else if (e.sayT > 0 && Math.sin(p * 9 + e.sayT * 16) > 0) { g.ellipse(3.8, 3.6, 1.7, 1.4, 0, 0, 7); g.fill(); } else { g.arc(3.6, 2, 2.6, .5, 2.4); g.stroke(); }
}
// roupa: t = parte de cima, tc = cor; b = parte de baixo, bc = cor; s = sapatos; h = cabelo, hc = cor
const TOPS = ['tee', 'stripe', 'hoodie', 'jacket', 'suit', 'tank', 'floral', 'dress', 'coat'], HAIRS = ['', 'short', 'long', 'curly', 'bun', 'spike', 'bob', 'pony', 'afro', 'swoop'], HAIRC = ['#2b2028', '#4a2f22', '#7a4a26', '#b06a30', '#e0b050', '#c8c4be', '#c2452f', '#5a78c8', '#e07aa8'];
function randWear(i = Math.random() * 1e6 | 0) { const h = k => hash(i, k), of = (l, k) => l[Math.floor(h(k) * l.length)]; return { t: of(TOPS, 1), tc: of(['#e2573a', '#3f7fe0', '#f2c230', '#4f9a49', '#8a5bb0', '#e95a9c', '#f3efe4', '#2f8a82', '#c8693f', '#3a3744', '#7fb7c6'], 2), b: of(['jeans', 'jeans', 'jeans', 'shorts', 'skirt', 'joggers'], 3), bc: of(['#3b5a8a', '#2b3350', '#6b6f78', '#8a6a48', '#3a3744', '#5a7a5a'], 4), s: of(['#f3efe4', '#23212a', '#c8402f', '#e8b72c', '#6b452a', '#3f7fe0'], 5), h: of(HAIRS, 6), hc: of(HAIRC, 7), g: h(8) < .1 ? 'round' : h(8) < .17 ? '#23212a' : 0, beard: h(9) < .24 ? Object.keys(BEARDS)[1 + Math.floor(h(9) / .24 * 13)] : 0 }; }
// barbas e bigodes: a boca fica perto de (3.4, 5) e o queixo em y = 10
const BEARDS = {
  '': [['Clean', 'Sem barba'], 9], full: [['Full', 'Cheia'], 12], stubble: [['Three days', 'Três dias'], 9], pencil: [['Pencil', 'Fininho'], 14], chevron: [['Moustache', 'Bigode'], 14], handle: [['Handlebar', 'Guiador'], 22], walrus: [['Walrus', 'Morsa'], 18], goatee: [['Goatee', 'Pera'], 14], vandyke: [['Musketeer', 'Mosqueteiro'], 20], anchor: [['Anchor', 'Âncora'], 18], chops: [['Sideburns', 'Suíças'], 16], lumber: [['Lumberjack', 'Lenhador'], 26], viking: [['Viking', 'Viking'], 40], sage: [['Old sage', 'Velho sábio'], 45],
};
function beardArt(g, k, c) {
  if (k === 1 || k === true || !BEARDS[k]) k = 'full'; const st = ol(c), d = shade(c, -.22), q = (s, f = c, lw = .9) => { const p = new Path2D(s); g.fillStyle = f; g.fill(p); if (lw) { g.strokeStyle = st; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } }, l = (s, w, f = c) => { g.strokeStyle = f; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(s)); }, mouth = () => l('M1.600 5.800Q3.800 7.600 6 5.600', 1.1, '#fff3e4');
  g.save();
  const jaw = (y, side) => q(`M-8.800 0Q-8.400 ${y} 1.200 ${y}Q8.800 ${y} 9-.4Q8.200 2.600 6.600 3.400Q3.800 2.200 1 3.600Q-3 5.400-6.600 1.600Q-7.600.6-8.800 0z`);
  if (k === 'stubble') { g.globalAlpha = .34; q('M-8.600 1Q-7.600 9.600 1 9.600Q8.200 9.600 8.800 1Q6.600 3.400 3.800 2.900Q0 4.200-8.600 1z', c, 0); g.globalAlpha = .75; g.fillStyle = c; for (let i = 0; i < 17; i++) { const a = .25 + i * .165, r = 7.2 + (i % 3) * .9; g.fillRect(Math.cos(a) * r - .3, Math.sin(a) * r - .2, .7, .7); } }
  if (k === 'full') { jaw(11.4); mouth(); }
  if (k === 'lumber') { q('M-9 0Q-10.500 13-3 14.600L-1 13.400L1.500 15.800L4 13.600L6.400 14.600Q10.600 11 9-.4Q8.200 2.600 6.600 3.400Q3.800 2.200 1 3.600Q-3 5.400-6.600 1.600z'); l('M-5 7L-4.200 11M0 9.500V13M5.500 9L5 12.500', .8, d); mouth(); }
  if (k === 'viking') { jaw(11.6); for (const x of [-2.6, 4.4]) { q(`M${x - 1.900} 10Q${x - 2.200} 16 ${x} 20Q${x + 2.200} 16 ${x + 1.900} 10z`); q(`M${x - 1.800} 14.200h3.600v1.800h-3.600z`, '#ffae00', .7); } mouth(); }
  if (k === 'sage') { q('M-9-1Q-11 15-3 21Q1 27 3 27Q4 23 7 19Q11 11 9-1Q8.200 2.600 6.600 3.400Q3.800 2.200 1 3.600Q-3 5.400-6.600 1.600z'); l('M-4 8Q-3 14 0 19M2 11Q2 17 3 22M6.500 8Q7 13 5 17', .8, d); mouth(); }
  if (k === 'pencil') l('M.2 4.100Q2 2.900 3.700 3.500Q5.400 2.900 7.200 3.900', 1);
  if (k === 'chevron') q('M-1 5Q0 1.900 3.700 2.300Q7.400 1.900 8.300 4.700Q5.800 4.500 3.700 4.400Q1.400 4.500-1 5z');
  if (k === 'walrus') q('M-2.200 8Q-2.400 1.800 3.700 2.100Q9.400 1.800 9.300 7.600Q7.800 6.600 6.800 7.400Q5.400 5.900 3.800 6.900Q2 6 .8 7.400Q-.6 6.700-2.200 8z');
  const hb = 'M3.700 2.600Q.6 1.700-1.200 4.200Q-3 6-4.400 3.900Q-5 2.400-3.700 1.800Q-6.500 1.600-6 4.400Q-4.600 7.600-1 6.200Q2 4.600 3.700 4.300Q5.600 4.600 7.800 5.900Q11.200 7 12 3.900Q12.200 1.500 9.900 2Q11 2.500 10.600 3.700Q9.700 5.300 8.300 4Q6.600 1.700 3.700 2.600z';
  if (k === 'handle') q(hb);
  if (k === 'goatee') q('M.6 7.700Q3.800 9.200 6.700 7.500Q7.200 12.800 3.600 14Q.2 12.800.6 7.700z');
  if (k === 'vandyke') { q(hb); q('M1.600 7.900Q3.800 9 6 7.800Q5.800 13 3.700 16Q1.800 13 1.600 7.900z'); }
  if (k === 'anchor') { q('M-1 5Q0 1.900 3.700 2.300Q7.400 1.900 8.300 4.700Q5.800 4.500 3.700 4.400Q1.400 4.500-1 5z'); q('M-3.400 8.200Q.6 9.600 2.900 9.300L3 7.500H4.500L4.600 9.300Q6.600 9.200 8 7.200Q7.600 11.800 3.700 12Q-1.500 12-3.400 8.200z'); }
  if (k === 'chops') { q('M-9.600-3Q-10.400 6-3.600 9Q-1.600 9.400-2.200 7.200Q-6 4.600-6.400-2.600z'); q('M9.700-2.600Q10 5 6.800 8.200Q5.600 8.600 6 7Q8 4 7.900-2.200z'); }
  g.restore();
}
function hairArt(g, k, c, back) {
  const st = ol(c), sh = (fn, f = c) => { g.beginPath(); fn(); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = st; g.lineWidth = 1; g.lineJoin = 'round'; g.stroke(); };
  if (back) { if (k === 'long') sh(() => { g.moveTo(-3, -9); g.quadraticCurveTo(-13, -6, -11.5, 8); g.quadraticCurveTo(-12, 14, -8, 14); g.lineTo(1, 12); g.lineTo(2, -4); }); if (k === 'pony') sh(() => { g.moveTo(-7, -6); g.quadraticCurveTo(-17, -8, -16, 4); g.quadraticCurveTo(-15, 11, -12, 10); g.quadraticCurveTo(-13, 2, -7, -1); }); if (k === 'bob') sh(() => { g.moveTo(-2, -9); g.quadraticCurveTo(-13, -6, -11, 6); g.lineTo(-3, 7.5); g.lineTo(0, -2); }); if (k === 'afro') { g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.283, r = 12.6 + Math.abs(Math.sin(a * 6)) * 1.3; g.lineTo(-.6 + Math.cos(a) * r, -3.5 + Math.sin(a) * r * .95); } g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = st; g.lineWidth = 1; g.stroke(); } if (k === 'bun') sh(() => g.arc(-6, -10.5, 4.6, 0, 7)); return; }
  if (k === 'short' || k === 'bun' || k === 'pony') sh(() => { g.moveTo(8.4, -4.4); g.quadraticCurveTo(5, -11.4, -2, -10.4); g.quadraticCurveTo(-11, -9, -10, 1); g.quadraticCurveTo(-7, -3, -5.4, -4.6); g.quadraticCurveTo(2, -3.8, 8.4, -4.4); });
  if (k === 'long' || k === 'bob') sh(() => { g.moveTo(8.8, -2.6); g.quadraticCurveTo(7, -11.6, -1, -10.8); g.quadraticCurveTo(-11.4, -10, -10.4, 3); g.lineTo(-6, 3); g.quadraticCurveTo(-6, -4, 0, -6); g.quadraticCurveTo(5, -6, 8.8, -2.6); });
  if (k === 'curly' || k === 'afro') { const P = k === 'afro' ? [[-7, -6], [-3, -9.4], [2, -9.6], [6, -7.4]] : [[-9, -1], [-8, -6], [-4, -9.4], [1, -10.4], [5.6, -8.4], [8, -5]]; for (const [x, y] of P) { g.beginPath(); g.arc(x, y, 3.9, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = st; g.lineWidth = .9; g.stroke(); } g.beginPath(); g.ellipse(-1, -5.6, 7, 3, 0, 0, 7); g.fill(); }
  if (k === 'spike') sh(() => { g.moveTo(8.6, -3.4); g.lineTo(11, -10); g.lineTo(6, -9); g.lineTo(5, -15); g.lineTo(0, -10.4); g.lineTo(-5, -15.4); g.lineTo(-6, -9); g.lineTo(-12.4, -9); g.lineTo(-9.4, -1); g.quadraticCurveTo(-3, -6, 8.6, -3.4); });
  if (k === 'swoop') sh(() => { g.moveTo(9.6, -5); g.quadraticCurveTo(10, -14.6, -1, -12.4); g.quadraticCurveTo(-12.4, -10.6, -10, .6); g.quadraticCurveTo(-6.6, -4, -3.4, -5.4); g.quadraticCurveTo(5.4, -4, 9.6, -5); });
}
function person(g, e) {
  const f = e.f || 1, p = e.ph || 0, gt = e.gk > 0 && !e.pose && !e.ko && typeof Gait !== 'undefined' ? Gait.pose(e) : null, mv = gt ? 1 : e.gk === undefined && e.mv ? 1 : 0, sit = e.pose === 'sit', dance = e.pose === 'dance', swim = e.pose === 'swim', W0 = e.wear || (e.body ? { t: 'tee', tc: e.body } : null), hurtC = e.flash > 0 ? '#c22f2b' : 0, skin = e.c || '#dddddd';
  g.save(); if (e.lift) g.translate(0, -e.lift); if (e.board) boardArt(g, e);
  g.fillStyle = 'rgba(10,10,20,.28)'; g.beginPath(); g.ellipse(0, 0, e.ko ? 24 : 12, e.ko ? 8 : 5, 0, 0, 7); g.fill();
  g.scale(f, 1); if (e.tall) g.scale(1 / Math.sqrt(e.tall), e.tall); if (e.ko) { g.translate(20, -4); g.rotate(-Math.PI / 2 * (e.ko > .95 ? 1 : e.ko)); }
  let sw = mv ? Math.sin(p) : 0; const bob = mv ? Math.abs(Math.cos(p)) * 1.6 : Math.sin(p * .3) * .5; let hip = -20 - bob, neck = -39 - bob, lean = mv ? 2.4 : 0; if (sit) { hip = -15; neck = -34; lean = 0; } if (dance) { hip += Math.sin(p * 2) * 2; neck += Math.sin(p * 2) * 2; lean = Math.sin(p) * 4; } if (gt) { sw = gt.c * .7; hip = gt.hip; neck = gt.neck; lean = gt.lean; }
  const PX = !gt && e.pose && POSEX[e.pose] ? POSEX[e.pose](p) : null; if (PX) { sw = 0; hip = PX.hip === undefined ? -20 : PX.hip; neck = PX.neck === undefined ? hip - 19 : PX.neck; lean = PX.lean || 0; if (PX.x || PX.y) g.translate(PX.x || 0, PX.y || 0); if (PX.rot) { g.translate(0, PX.ry || 0); g.rotate(PX.rot); g.translate(0, -(PX.ry || 0)); } if (PX.sx) g.scale(PX.sx, 1); }
  const leg = PX && PX.leg ? PX.leg(hip) : gt ? gt.leg : sit ? [[[0, hip], [10, hip - 1], [11, -1]], [[0, hip], [8, hip + 1], [8, 0]]] : dance ? [[[0, hip], [-6, -10], [-5 + Math.sin(p) * 4, 0]], [[0, hip], [6, -10], [6 + Math.cos(p) * 3, -Math.max(0, Math.sin(p)) * 5]]] : [[[0, hip], [sw * 7 + 2 * mv, -10], [sw * 10 - (sw < 0 ? 4 : 0) * mv - (mv ? 0 : 4), 0 - Math.max(0, -Math.cos(p)) * 3 * mv]], [[0, hip], [-sw * 7 + 2 * mv, -10], [-sw * 10 - (sw > 0 ? 4 : 0) * mv + (mv ? 0 : 4), 0 - Math.max(0, Math.cos(p)) * 3 * mv]]];
  const sh = [lean * .8, neck + 5], atk = e.atk > 0 ? e.atk : 0, armed = e.wpn && e.wpn !== 'punhos'; let hand, ang = armed ? -.25 : 0, arm;
  if (PX && PX.arm) { arm = PX.arm(sh); hand = arm[1][2]; } else if (dance) arm = [[sh, [sh[0] - 8, sh[1] - 4], [sh[0] - 11, sh[1] - 13 + Math.sin(p) * 8]], [sh, [sh[0] + 8, sh[1] - 4], [sh[0] + 11, sh[1] - 13 - Math.sin(p) * 8]]];
  else if (swim) arm = [[sh, [sh[0] - 7, sh[1] + 5 + Math.sin(p) * 2], [sh[0] - 14, sh[1] + 9 + Math.sin(p) * 5]], [sh, [sh[0] + 7, sh[1] + 4 - Math.sin(p) * 2], [sh[0] + 15, sh[1] + 9 - Math.sin(p) * 5]]];
  else {
    if (atk) { const r = 1 - atk, ex = Math.sin(r * Math.PI); hand = [sh[0] + 9 + ex * 10, sh[1] + 2 - (armed && !e.gun ? (1 - r * 2) * 9 : 0)]; ang = e.gun ? (e.aimA || 0) - ex * .3 : -1.2 + r * 2.4; } else if (e.gun) { hand = [sh[0] + 13, sh[1] + 4]; ang = e.aimA || 0; } else hand = sit ? [sh[0] + 9, sh[1] + 9] : e.wave > 0 ? [sh[0] + 10, sh[1] - 9 + Math.sin(e.wave * 14) * 3] : [sh[0] + 4 - sw * 8 + (armed ? 4 : 0), sh[1] + 14];
    if (gt) { arm = [Gait.arm(sh, -gt.c, gt.k, e.gk, e.gc), Gait.arm(sh, gt.c, gt.k, e.gk, e.gc)]; if (atk || e.gun || e.wave > 0) arm[1] = [sh, [(sh[0] + hand[0]) / 2, (sh[1] + hand[1]) / 2 + 2], hand]; else hand = arm[1][2]; } else arm = [[sh, [sh[0] - 3 + sw * 4, sh[1] + 7], [sh[0] - 3 + sw * 9, sh[1] + 14]], [sh, [(sh[0] + hand[0]) / 2 + (atk ? 0 : -2), (sh[1] + hand[1]) / 2 + 2], hand]];
  }
  if (e.mood === 'angry' && e.k !== 'gang' && e !== P1 && !(e.gk > .2) && !mv && !atk && !armed && !sit && !dance && !swim && !(e.wave > 0)) arm = [[sh, [sh[0] - 9, sh[1] + 7], [sh[0] - 3.5, sh[1] + 13]], [sh, [sh[0] + 9, sh[1] + 7], [sh[0] + 3.5, sh[1] + 13]]];
  const path = l => { g.beginPath(); l.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); }, st = (l, c, w) => { path(l); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }, ink = hurtC || '#211d27', dot = (q, c, r) => { g.fillStyle = c; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); g.strokeStyle = ol(c); g.lineWidth = .8; g.stroke(); };
  g.lineCap = g.lineJoin = 'round'; const spine = [[0, hip], [lean, neck]]; for (const l of [...leg, ...arm, spine]) st(l, 'rgba(240,240,248,.32)', 5.2);
  const w = W0 || {}, long = w.t && !/tee|tank|stripe|floral|dress/.test(w.t), sleeve = (l, c) => { if (!c || w.t === 'tank') return; const m = [(l[1][0] + l[2][0]) / 2, (l[1][1] + l[2][1]) / 2], q = long ? [l[0], l[1], [lerp(l[1][0], l[2][0], .82), lerp(l[1][1], l[2][1], .82)]] : [l[0], [lerp(l[0][0], l[1][0], .92), lerp(l[0][1], l[1][1], .92)]]; st(q, ol(c), 5.8); st(q, c, 4.3); };
  const tc = hurtC || w.tc, one = w.t === 'suit' ? shade(tc, -.12) : tc;
  if (w.k && BACKX[w.k]) { g.save(); BACKX[w.k](g, { lean, neck, hip, sw, p, mv, c: w.kc || '#c8402f' }); g.restore(); }
  // braço de trás
  st(arm[0], ink, 2.7); dot(arm[0][2], skin, 1.9); if (w.t) sleeve(arm[0], shade(one, -.18));
  // pernas, calças e sapatos
  leg.forEach((l, i) => { st(l, ink, 2.7); if (w.b && w.b !== 'skirt' && w.t !== 'dress') { const c = i ? w.bc : shade(w.bc, -.16), q = w.b === 'shorts' || w.b === 'trunks' ? [l[0], l[1]] : [l[0], l[1], [lerp(l[1][0], l[2][0], .8), lerp(l[1][1], l[2][1], .8)]]; st(q, ol(c), 6.2); st(q, c, 4.6); if (w.b === 'joggers') { g.strokeStyle = '#fff'; g.lineWidth = 1; path(q); g.stroke(); } }
    if (!e.board || w.s) { const q = l[2], c = w.s || '#211d27'; if (w.s === 'none') return; if (w.sk && SHOEX[w.sk]) { g.save(); if (gt && gt.fa[i]) { g.translate(q[0], q[1]); g.rotate(gt.fa[i]); g.translate(-q[0], -q[1]); } g.translate(q[0], q[1]); SHOEX[w.sk](g, c, p); g.restore(); return; } g.save(); if (gt && gt.fa[i]) { g.translate(q[0], q[1]); g.rotate(gt.fa[i]); g.translate(-q[0], -q[1]); } g.fillStyle = c; g.beginPath(); g.moveTo(q[0] - 2.4, q[1] + .8); g.quadraticCurveTo(q[0] - 3, q[1] - 3.6, q[0] + .8, q[1] - 3.4); g.quadraticCurveTo(q[0] + 6.6, q[1] - 2.4, q[0] + 6, q[1] + .9); g.closePath(); g.fill(); g.strokeStyle = ol(c); g.lineWidth = .9; g.stroke(); if (c !== '#211d27') { g.strokeStyle = '#fff'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(q[0] - 2, q[1] + .8); g.lineTo(q[0] + 5.6, q[1] + .8); g.stroke(); } g.restore(); } });
  // tronco
  if (!w.t) st(spine, ink, 2.9); else {
    const x0 = lean * .15, y1 = hip + (LONGT.test(w.t) ? 9 : w.t === 'dress' ? 11 : 2.4), t0 = neck + 2.2, bw = LONGT.test(w.t) ? 7 : w.t === 'dress' ? 9 : 4.8, sw2 = /suit|jacket|hoodie|coat/.test(w.t) ? 6.2 : 5.4, B = new Path2D(); B.moveTo(lean - sw2 + 1.2, t0 + 1); B.quadraticCurveTo(lean, t0 - 2.2, lean + sw2 - 1.2, t0 + 1); B.lineTo(lean + sw2, t0 + 4.4); if (w.t === 'dress') { B.lineTo(x0 + 4.4, hip - 2); B.lineTo(x0 + bw + sw * 2, y1); B.quadraticCurveTo(x0, y1 + 2.4, x0 - bw + sw * 2, y1); B.lineTo(x0 - 4.4, hip - 2); } else { B.lineTo(x0 + bw, y1); B.quadraticCurveTo(x0, y1 + 1.6, x0 - bw, y1); } B.lineTo(lean - sw2, t0 + 4.4); B.closePath(); g.fillStyle = tc; g.fill(B); g.save(); g.clip(B);
    if (w.t === 'stripe') { g.strokeStyle = '#fffaf0'; g.lineWidth = 2; for (let y = t0 + 3.5; y < y1 + 2; y += 4.4) { g.beginPath(); g.moveTo(-14, y); g.lineTo(14, y + .6); g.stroke(); } } if (w.t === 'floral') { for (let i = 0; i < 9; i++) { g.fillStyle = i % 3 ? '#fff6e0' : '#ffd23f'; g.beginPath(); g.arc(-7 + (i * 5.3) % 15, t0 + 2 + (i * 3.7) % 18, 1.5, 0, 7); g.fill(); } }
    if (w.t === 'suit') { g.fillStyle = '#fffdf6'; g.beginPath(); g.moveTo(lean - .6, t0 - 2); g.lineTo(lean + 5, t0 - 1); g.lineTo(lean * .4 + 2.6, hip - 6); g.fill(); g.fillStyle = w.tie || '#c22f2b'; g.beginPath(); g.moveTo(lean + 1.6, t0); g.lineTo(lean + 3.4, t0); g.lineTo(lean * .4 + 3, hip - 8); g.lineTo(lean * .4 + 1.8, hip - 8); g.fill(); } if (w.t === 'jacket' || w.t === 'coat') { g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.1; g.setLineDash([1.4, 1.2]); g.beginPath(); g.moveTo(lean + 2, t0); g.lineTo(x0 + 2, y1); g.stroke(); g.setLineDash([]); } if (w.t === 'hoodie') { g.strokeStyle = 'rgba(20,16,26,.35)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x0 - 1.4, hip - 4); g.lineTo(x0 + 4, hip - 4); g.moveTo(lean + 1.4, t0 + 2); g.lineTo(lean + 1.8, t0 + 7); g.moveTo(lean + 3.6, t0 + 2); g.lineTo(lean + 4, t0 + 6); g.stroke(); }
    if (TOPX[w.t]) TOPX[w.t](g, { lean, t0, y1, hip, x0, neck, c: tc, p });
    g.fillStyle = 'rgba(20,14,34,.16)'; g.fillRect(-16, t0 - 3, 14 + x0, 60); g.restore(); g.strokeStyle = ol(tc); g.lineWidth = 1; g.stroke(B);
    if (w.b === 'skirt' && w.t !== 'dress' && w.t !== 'coat') { g.beginPath(); g.moveTo(x0 - 4.8, hip); g.lineTo(x0 + 4.8, hip); g.lineTo(x0 + 8 + sw * 1.6, hip + 10); g.quadraticCurveTo(x0, hip + 12, x0 - 8 + sw * 1.6, hip + 10); g.closePath(); g.fillStyle = w.bc; g.fill(); g.strokeStyle = ol(w.bc); g.stroke(); }
    if (w.t === 'hoodie') { g.beginPath(); g.ellipse(lean - 3, neck + 1.6, 6.6, 3.4, -.2, 0, 7); g.fillStyle = shade(tc, -.14); g.fill(); g.strokeStyle = ol(tc); g.lineWidth = 1; g.stroke(); }
  }
  if (w.x && BODX[w.x]) { g.save(); BODX[w.x](g, { lean, neck, hip, sw, p, mv }); g.restore(); }
  // braço da frente
  const fr = arm[1]; st(fr, ink, 2.7); if (w.t) sleeve(fr, one); if (armed && hand) { g.save(); g.translate(hand[0], hand[1]); g.rotate(ang); weaponArt(g, e.wpn); g.restore(); } dot(fr[2], skin, atk && !armed ? 3 : 2.1); if (e.wrist && !atk) { g.strokeStyle = e.wrist; g.lineWidth = 2.2; const a = fr[1], b = fr[2]; g.beginPath(); g.moveTo(lerp(a[0], b[0], .72) - 1.4, lerp(a[1], b[1], .72)); g.lineTo(lerp(a[0], b[0], .72) + 1.4, lerp(a[1], b[1], .72)); g.stroke(); }
  // cabeça
  g.translate(lean + (e.hy > 0 ? e.hy * .8 : 0), neck - 7.5 + (e.hy || 0)); if (e.hr && !e.ko) g.rotate(e.hr); if (!e.ko && !mv) g.rotate(Math.sin(p * .17 + (e.sp || 0) * 5) * .05); if (BIGH.k) { g.translate(0, -7); g.scale(1.9, 1.9); } const hr = w.h && !/^(cap|top|chef|police|boss|bandana|band|hair|mohawk|crown|nurse|old)/.test(e.hat || '') && !(HATX[e.hat] && !HATOPEN[e.hat]) ? w.h : w.h && /long|pony|bob/.test(w.h) && e.hat !== 'hair' ? w.h + '!' : ''; if (hr) hairArt(g, hr.replace('!', ''), w.hc, 1);
  g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fillStyle = e.flash > 0 ? '#fff' : skin; g.fill(); g.strokeStyle = 'rgba(235,235,245,.34)'; g.lineWidth = 3.2; g.stroke(); g.strokeStyle = hurtC || ol(skin); g.lineWidth = 1.4; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(-3, -4, 3.4, 2.2, -.6, 0, 7); g.fill(); g.fillStyle = 'rgba(226,80,60,.2)'; g.beginPath(); g.ellipse(-1.2, 2.6, 2.2, 1.4, 0, 0, 7); g.ellipse(7, 2.6, 1.4, 1.2, 0, 0, 7); g.fill(); faceArt(g, e, p);
  if (w.beard) beardArt(g, w.beard, w.hc || HAIRC[0]);
  if (hr && !hr.includes('!')) hairArt(g, hr, w.hc); if (e.hat) hat(g, e.hat); if (w.g) shadesArt(g, w.g); if (w.x && HEDX[w.x]) HEDX[w.x](g, w, p); if (w.x === 'band') { g.fillStyle = '#ffae00'; g.fillRect(-9, -6, 18, 3); } g.restore();
}
function shadesArt(g, c) { g.fillStyle = c === 'round' ? 'rgba(190,230,245,.75)' : c; g.strokeStyle = '#17151a'; g.lineWidth = 1.2; if (c === 'round') { for (const x of [1, 6.4]) { g.beginPath(); g.arc(x, -1, 2.9, 0, 7); g.fill(); g.stroke(); } } else { g.beginPath(); g.moveTo(-2.4, -3.2); g.lineTo(9, -3.2); g.lineTo(8.4, .8); g.lineTo(4.8, 1); g.lineTo(3.8, -1.2); g.lineTo(2.8, 1); g.lineTo(-1.6, .8); g.closePath(); g.fill(); g.stroke(); } g.beginPath(); g.moveTo(-2, -2.4); g.lineTo(-8.6, -2.8); g.stroke(); }

// ---------------------------------------------------------------- adereços da rua
const O = (k, w, d, h, draw, o = {}) => (x, y) => ({ k, w, d, h, draw, x, y, solid: o.solid !== false, ...o });
const leaf = (g, x, y, r, c) => { if (EMIT) return; g.beginPath(); const n = 11, s = R() * 6; for (let i = 0; i <= n; i++) { const a = i / n * 6.283 + s, q = r * (1 + Math.sin(a * 5 + s) * .08); const px = x + Math.cos(a) * q, py = y + Math.sin(a) * q * .85; i ? g.quadraticCurveTo(x + Math.cos(a - .28) * q * 1.22, y + Math.sin(a - .28) * q * 1.05, px, py) : g.moveTo(px, py); } g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.28; g.stroke(); };
const TREEC = { a: ['#6f7d36', '#8a9845', '#a2ae5a'], b: ['#4f7f34', '#689a40', '#86b553'], c: ['#3b7a3e', '#4f9a49', '#74b85c'], d: ['#c46a86', '#dd8ba0', '#f0b3bf'], e: ['#a8562a', '#c9763a', '#e09a50'] };
const tree = (v, c, s = 1) => O(`tree${v}${c}${s}`, 1, 1, 3.6 * s, g => {
  const [a, b, d] = TREEC[c], [x, y] = iso(.5, .5); if (EMIT) return;
  g.fillStyle = 'rgba(10,20,10,.22)'; g.beginPath(); g.ellipse(x + 6, y, 44 * s, 20 * s, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x - 7 * s, y + 3); g.quadraticCurveTo(x - 3 * s, y - 24 * s, x - 7 * s, y - 50 * s); g.lineTo(x + 8 * s, y - 50 * s); g.quadraticCurveTo(x + 4 * s, y - 20 * s, x + 9 * s, y + 3); g.closePath(); g.fillStyle = '#6b4a34'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.28; g.stroke();
  const Q = [[-24, -56, 22, a], [24, -54, 23, a], [0, -48, 22, a], [-14, -74, 24, b], [16, -76, 23, b], [0, -92, 21, b], [-8, -88, 11, d], [12, -82, 8, d]];
  for (const q of Q) leaf(g, x + (q[0] + R() * 8 - 4) * s, y + q[1] * s, q[2] * s, q[3]);
}, { m: 34, col: [.28, .28, .44, .44], soft: 1, sway: 1 });
const pine = (s = 1) => O('pine' + s, 1, 1, 3.6 * s, g => { cyl(g, .5, .5, 0, .12, .6, '#5d4330'); for (let i = 0; i < 3; i++) cone(g, .5, .5, .5 + i * .8 * s, (.62 - i * .13) * s, 1.3 * s, ['#2f6444', '#39764f', '#48895c'][i]); }, { m: 24, col: [.28, .28, .44, .44], soft: 1 });
const bush = c => O('bush' + c, 1, 1, .9, g => { const [x, y] = iso(.5, .5); leaf(g, x - 9, y - 7, 12, TREEC[c][0]); leaf(g, x + 9, y - 8, 12, TREEC[c][0]); leaf(g, x, y - 14, 13, TREEC[c][1]); }, { col: [.2, .2, .6, .6] });
const topiary = O('topi', 1, 1, 2.4, g => { box(g, .2, .2, 0, .6, .6, .45, '#d8c7a4'); cyl(g, .5, .5, .45, .06, .4, '#5d4330'); ball(g, .5, .5, 1.15, .42, '#4a8f45'); ball(g, .5, .5, 1.85, .28, '#57a04f'); }, { col: [.2, .2, .6, .6] });
const hedge = (w, d) => O(`hedge${w}_${d}`, w, d, .95, g => { box(g, 0, 0, 0, w, d, .9, '#4a8443', { top: '#62a254' }); if (!EMIT) for (let i = 0; i < w * d * 6; i++) { const p = iso(R() * w, R() * d, .9); g.fillStyle = 'rgba(20,60,20,.35)'; g.fillRect(p[0], p[1], 4, 2); } });
const lamp = O('lamp', .4, .4, 3.4, g => { cyl(g, .2, .2, 0, .14, .25, '#3a3d44'); cyl(g, .2, .2, .25, .05, 2.6, '#3a3d44', { lw: 1.6 }); cyl(g, .2, .2, 2.8, .17, .32, '#fff0b5', { r2: .24, lw: 1.6 }); cone(g, .2, .2, 3.1, .3, .25, '#3a3d44'); if (EMIT) { const p = iso(.2, .2, 2.95); g.fillStyle = '#fff2c0'; g.shadowColor = '#ffd98a'; g.shadowBlur = 16; g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill(); g.shadowBlur = 0; } }, { light: 1, lz: 1, m: 24 });
const bench = r => O('bench' + r, r ? .7 : 1.8, r ? 1.8 : .7, .9, g => { if (r) { box(g, 0, 0, .3, .12, 1.8, .6, '#a8713f'); box(g, .1, 0, .28, .6, 1.8, .12, '#c08850'); } else { box(g, 0, 0, .3, 1.8, .12, .6, '#a8713f'); box(g, 0, .1, .28, 1.8, .6, .12, '#c08850'); box(g, .1, .55, 0, .1, .1, .28, '#333'); box(g, 1.6, .55, 0, .1, .1, .28, '#333'); } });
const bin = O('bin', .5, .5, .9, g => { cyl(g, .25, .25, 0, .2, .75, '#56725e'); cyl(g, .25, .25, .75, .23, .12, '#3f5748'); });
const hydrant = O('hyd', .4, .4, .7, g => { cyl(g, .2, .2, 0, .13, .5, '#c8402f'); ball(g, .2, .2, .55, .12, '#c8402f'); });
const mail = O('mail', .5, .5, 1.1, g => { box(g, .05, .05, 0, .4, .4, .95, '#c8402f'); onS(g, .05, .45, .95, g => { rr(g, .07, .15, .26, .07, INK, 0); txt(g, 'CTR', .2, .4, .16, '#fff'); }); });
const dumpster = O('dump', 1.8, 1, 1.1, g => { box(g, 0, 0, .1, 1.8, 1, .8, '#3f6b52'); box(g, -.05, -.05, .9, 1.9, 1.1, .14, '#2f5240'); });
const crate = O('crate', .9, .9, .9, g => { box(g, 0, 0, 0, .9, .9, .85, '#b58550'); onS(g, 0, .9, .85, g => { line(g, [[.05, .05], [.85, .8]]); line(g, [[.85, .05], [.05, .8]]); }); onE(g, .9, .9, .85, g => { line(g, [[.05, .05], [.85, .8]]); }); });
const atm = O('atm', .5, .34, 1.4, g => {                                  // caixa discreta, à escala de uma pessoa
  box(g, 0, 0, 0, .5, .34, 1.2, '#7d868e', { lw: 1.5 }); box(g, 0, 0, 1.2, .5, .34, .16, '#2a6fb0', { lw: 1.5 });
  onS(g, 0, .34, 1.2, g => { glow(g, .09, .12, .32, .2, '#9fe8d0'); rr(g, .12, .4, .26, .14, '#d5dade', .025); rr(g, .1, .62, .3, .05, INK, 0); }); onS(g, 0, .34, 1.36, g => txt(g, 'ATM', .25, .08, .15, '#fff'));
}, { light: .3, lc: '150,235,210', m: 10 });
const cart = O('hotdog', 1.6, .9, 2.4, g => { box(g, 0, 0, .3, 1.6, .9, .7, '#e9e2cf'); onS(g, 0, .9, 1, g => { rr(g, .15, .12, 1.3, .4, '#c8402f', .04); txt(g, 'CACHORROS', .8, .33, .24, '#fff', 'Lilita One', 1.15); circ(g, .35, .75, .2, '#333'); circ(g, 1.25, .75, .2, '#333'); }); cyl(g, .8, .45, 1, .04, .8, '#888', { lw: 1.2 }); cone(g, .8, .45, 1.7, .95, .6, '#e3b52f'); }, { m: 30 });
const busStop = O('bus', 2.6, 1, 2.3, g => { box(g, 0, 0, 0, 2.6, .12, 2, '#9cc7d8'); box(g, .2, .2, .25, 2, .4, .12, '#b98048'); box(g, 0, 0, 2, 2.6, 1, .15, '#44536b'); box(g, 2.45, .85, 0, .08, .08, 2, '#44536b'); });
const fence = (w, d, c = '#efe8d8') => O(`fence${w}_${d}${c}`, w, d, .8, g => { const n = Math.round(Math.max(w, d) / .5); if (w > d) { box(g, 0, .05, .35, w, .06, .1, c, { lw: 1.3 }); for (let i = 0; i < n; i++) box(g, i * .5 + .15, .08, 0, .2, .06, .72, c, { lw: 1.4 }); } else { box(g, .05, 0, .35, .06, d, .1, c, { lw: 1.3 }); for (let i = 0; i < n; i++) box(g, .08, i * .5 + .15, 0, .06, .2, .72, c, { lw: 1.4 }); } });
const rail = (w, d) => O(`rail${w}_${d}`, w, d, .9, g => { const c = '#7c5637'; if (w > d) { for (let i = 0; i < w; i++) box(g, i + .4, 0, 0, .16, .16, .85, c, { lw: 1.4 }); box(g, 0, .03, .7, w, .1, .13, '#a37a4d', { lw: 1.4 }); } else { for (let i = 0; i < d; i++) box(g, 0, i + .4, 0, .16, .16, .85, c, { lw: 1.4 }); box(g, .03, 0, .7, .1, d, .13, '#a37a4d', { lw: 1.4 }); } });
const flowers = (w, d, s = 0) => O(`flow${w}_${d}_${s}`, w, d, .5, g => { box(g, 0, 0, 0, w, d, .2, '#7a5a3e', { top: '#5c4330' }); if (!EMIT) for (let i = 0; i < w * d * 9; i++) { const p = iso(.15 + R() * (w - .3), .15 + R() * (d - .3), .2); g.strokeStyle = '#3f7d3b'; g.lineWidth = 2; g.beginPath(); g.moveTo(...p); g.lineTo(p[0], p[1] - 8); g.stroke(); g.fillStyle = [['#e9518a', '#f7d046', '#fff'], ['#7c5bd0', '#f07b3a', '#fff'], ['#e23c36', '#f7d046', '#f39ac0']][s][i % 3]; g.beginPath(); g.arc(p[0], p[1] - 9, 3.6, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = .64; g.stroke(); } });
const fountain = O('fount', 3, 3, 2, g => { cyl(g, 1.5, 1.5, 0, 1.05, .45, '#cfc8b8', { top: '#6fc4dc' }); cyl(g, 1.5, 1.5, .3, .22, .9, '#cfc8b8'); cyl(g, 1.5, 1.5, 1.1, .3, .25, '#cfc8b8', { r2: .55, top: '#8fd8ea' }); if (!EMIT) { const p = iso(1.5, 1.5, 1.35); g.strokeStyle = '#d9f5ff'; g.lineWidth = 2.5; for (let i = -2; i < 3; i++) if (i) { g.beginPath(); g.moveTo(p[0], p[1] - 14); g.quadraticCurveTo(p[0] + i * 14, p[1] - 24, p[0] + i * 21, p[1] + 30); g.stroke(); } } }, { col: [.4, .4, 2.2, 2.2] });
const pencil = O('pencil', 6, 6, 11.6, g => {        // monumento da praça: o lápis gigante cravado num pedestal redondo, com a estátua do Primeiro Rabisco
  cyl(g, 3, 3, 0, 2.05, .3, '#cfc6b2'); cyl(g, 3, 3, .3, 1.75, .3, '#d8d0bc'); cyl(g, 3, 3, .6, 1.42, .45, '#bdb39d', { top: '#dcd4c0' });
  if (!EMIT) { box(g, 2.0, 4.45, .28, 2, .22, .62, '#8a6a34', { top: '#c79a2c' }); onS(g, 2.0, 4.67, .9, g => txt(g, 'AO PRIMEIRO RABISCO', 1, .4, .2, '#ffe2a0', 'Lilita One', 1.8)); }
  if (EMIT) return; const p = iso(3, 3, 1.05), K = 1.32, X = 0, Y = 0, q = (c, a) => { g.beginPath(); a.forEach((v, i) => i ? g.lineTo(X + v[0], Y + v[1]) : g.moveTo(X + v[0], Y + v[1])); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.41; g.lineJoin = 'round'; g.stroke(); };
  g.save(); g.translate(...p); g.scale(K, K);
  q('#efd3a4', [[0, 4], [-26, -52], [-12, -58], [0, -52], [12, -58], [26, -52]]); q('#2b2830', [[0, 4], [-7, -11], [7, -11]]);
  q('#f5bd2e', [[-26, -52], [-12, -58], [-12, -205], [-26, -200]]); q('#ffd257', [[-12, -58], [0, -52], [12, -58], [12, -205], [-12, -205]]); q('#d5961b', [[12, -58], [26, -52], [26, -200], [12, -205]]);
  q('#b9bec4', [[-26, -200], [-12, -205], [12, -205], [26, -200], [26, -222], [-26, -222]]); q('#e9808c', [[-26, -222], [26, -222], [24, -246], [0, -254], [-24, -246]]);
  g.save(); g.translate(X, Y - 128); g.rotate(-Math.PI / 2); g.font = '20px "Lilita One"'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText(L('RABISCO Nº 2'), 0, 7); g.restore(); g.restore();
  // o Primeiro Rabisco, em bronze, encostado ao lápis
  const f = iso(4.35, 3.85, 1.05); g.save(); g.translate(...f); g.lineCap = 'round'; g.lineJoin = 'round'; const L1 = () => { g.beginPath(); g.moveTo(-11, 0); g.lineTo(0, -38); g.lineTo(12, 0); g.moveTo(0, -38); g.lineTo(0, -74); g.moveTo(0, -66); g.lineTo(-24, -84); g.moveTo(0, -66); g.lineTo(14, -50); g.lineTo(4, -40); g.stroke(); }; g.strokeStyle = INK; g.lineWidth = 13; L1(); g.strokeStyle = '#c79a2c'; g.lineWidth = 10; L1(); g.strokeStyle = '#efc95a'; g.lineWidth = 3; g.translate(-1.6, -1); L1(); g.translate(1.6, 1); g.beginPath(); g.arc(0, -90, 17, 0, 7); g.fillStyle = '#e4bb48'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#f7dc84'; g.beginPath(); g.arc(-5, -95, 5, 0, 7); g.fill(); g.restore();
}, { m: 24, col: [1.1, 1.1, 3.8, 3.8] });
const statue = O('statue', 1.6, 1.6, 4, g => { box(g, 0, 0, 0, 1.6, 1.6, 1.1, '#cbbf9f'); onS(g, 0, 1.6, 1.1, g => txt(g, 'BARÃO TRAÇO', .8, .55, .25, INK, 'Lilita One', 1.4)); if (!EMIT) { const p = iso(.8, .8, 1.1); g.save(); g.translate(...p); g.strokeStyle = '#c79a2c'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, 0); g.lineTo(0, -26); g.lineTo(7, 0); g.moveTo(0, -26); g.lineTo(0, -48); g.moveTo(0, -42); g.lineTo(16, -56); g.moveTo(0, -42); g.lineTo(-10, -28); g.stroke(); g.beginPath(); g.arc(0, -58, 11, 0, 7); g.fillStyle = '#e4bb48'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.28; g.stroke(); g.restore(); } }, { m: 20 });
const gazebo = O('gaz', 4, 4, 4, g => { for (const [a, b] of [[.3, .3], [3.5, .3], [.3, 3.5]]) box(g, a, b, 0, .2, .2, 2.2, '#f0ead9'); box(g, 1, 1.8, 0, 2, .5, .45, '#a8713f'); box(g, 3.5, 3.5, 0, .2, .2, 2.2, '#f0ead9'); pyr(g, 0, 0, 2.2, 4, 4, 1.5, '#4f8f8a'); ball(g, 2, 2, 3.8, .16, '#f2c230'); }, { col: [1, 1.8, 2, .5], fadeAll: 1 });
const swing = O('swing', 3, 1.2, 2.4, g => { cyl(g, .1, .6, 0, .06, 2.2, '#c8402f'); cyl(g, 2.9, .6, 0, .06, 2.2, '#c8402f'); box(g, 0, .54, 2.1, 3, .12, .12, '#c8402f'); for (const u of [.9, 2]) { const a = iso(u - .25, .6, 2.1), b = iso(u - .25, .6, .5), c = iso(u + .25, .6, 2.1), d = iso(u + .25, .6, .5); line(g, [a, b], INK, 1.4); line(g, [c, d], INK, 1.4); box(g, u - .3, .45, .45, .6, .3, .08, '#f2c230', { lw: 1.4 }); } }, { col: [0, .4, 3, .4] });
const hoop = O('hoop', .6, 1.4, 3.4, g => { cyl(g, .2, .7, 0, .08, 2.4, '#555b63'); box(g, .25, 0, 1.9, .1, 1.4, 1, '#f3efe4'); onE(g, .35, 1.4, 2.9, g => rr(g, .45, .4, .5, .4, null, .05, '#c8402f')); ell(g, .6, .7, 2, .2, null, '#e06a2c', 3); }, { col: [0, .4, .4, .6] });
const tyres = O('tyres', 1, 1, 1, g => { for (let i = 0; i < 3; i++) cyl(g, .5, .5, i * .28, .34, .26, '#2c2a31', { top: '#45424c' }); });
const barrel = O('barrel', .7, .7, 1.5, g => { cyl(g, .35, .35, 0, .24, .85, '#6b5a4c'); if (EMIT || 1) { const p = iso(.35, .35, .9); const q = EMIT ? 1 : 1; g.fillStyle = '#ff9a2e'; g.beginPath(); g.moveTo(p[0] - 9, p[1]); g.quadraticCurveTo(p[0] - 10, p[1] - 14, p[0] - 2, p[1] - 24); g.quadraticCurveTo(p[0] + 1, p[1] - 12, p[0] + 6, p[1] - 17); g.quadraticCurveTo(p[0] + 12, p[1] - 5, p[0] + 8, p[1]); g.fill(); g.fillStyle = '#ffe07a'; g.beginPath(); g.ellipse(p[0], p[1] - 4, 4 * q, 7, 0, 0, 7); g.fill(); } }, { light: .9, lc: '255,150,60' });
const umbrella = c => O('umb' + c, 1.6, 1.6, 2.7, g => { cyl(g, .8, .8, 0, .06, .65, '#eee', { lw: 1.4 }); cyl(g, .8, .8, .65, .45, .08, '#e9e2cf'); cyl(g, .8, .8, .73, .05, 1.4, '#eee', { lw: 1.4 }); cone(g, .8, .8, 2, .95, .6, c); }, { m: 26, col: [.4, .4, .8, .8] });
const pool = O('pool', 5, 3.2, .2, g => { box(g, 0, 0, 0, 5, 3.2, .14, '#e8dfc8'); poly(g, P([.4, .4, .14], [4.6, .4, .14], [4.6, 2.8, .14], [.4, 2.8, .14]), '#57c0dd'); onT(g, 0, 0, .14, g => { for (let i = 0; i < 6; i++) line(g, [[.8 + i * .6, 1 + (i % 3) * .5], [1.2 + i * .6, 1.1 + (i % 3) * .5]], '#c8f1fb', .06); circ(g, 3.6, 1.2, .35, '#e9518a'); circ(g, 3.6, 1.2, .16, '#57c0dd'); }); });
const ambulance = O('ambu', 3, 1.4, 1.8, g => { g.save(); g.translate(...iso(1.5, .7)); carArt(g, '#f3f1ea', 0, 'amb'); g.restore(); });
const parked = (c, r = 0, k = 'car') => O('park' + c + r + k, r ? 1.3 : 2.6, r ? 2.6 : 1.3, 1.3, g => { g.save(); g.translate(...iso(r ? .65 : 1.3, r ? 1.3 : .65)); carArt(g, c, r ? Math.PI / 2 : 0, k); g.restore(); });
const telescope = O('tele', .6, .6, 1.4, g => { cyl(g, .3, .3, 0, .06, .9, '#4b4f57'); box(g, -.1, .15, .9, .9, .28, .26, '#c79a2c'); });
const sofaOut = O('sofaO', 2, .9, .9, g => { box(g, 0, 0, 0, 2, .9, .4, '#8b5a6b'); box(g, 0, 0, .4, 2, .25, .5, '#8b5a6b'); box(g, 0, 0, .4, .25, .9, .25, '#79495a'); box(g, 1.75, 0, .4, .25, .9, .25, '#79495a'); });

// ---------------------------------------------------------------- edifícios
const face = (g, s, w, d, h, fn, z = 0) => s === 'S' ? onS(g, 0, d, h + z, fn) : onE(g, w, d, h + z, fn);
function wins(g, x, y, cols, rows, w, h, gx, gy, o) { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) win(g, x + i * gx, y + j * gy, w, h, o); }
// escadaria a sério: patamar, degraus de baixo para cima com espelho escuro e focinho claro, muretes e candeeiros ou vasos nas pontas
function stair(g, x, y, w, land, n, h, o = {}) {
  const t = o.t || .3, rh = h / n, D = land + (n - 1) * t, cw = o.cw || .34, c = o.c || '#f1e9d5', riser = o.r || '#c9bb97', side = '#a89a78', wall = o.w || '#e6dbbf';
  if (!EMIT) { g.fillStyle = 'rgba(24,18,38,.22)'; const q = P([x - cw, y, 0], [x + w + cw + .5, y, 0], [x + w + cw + .5, y + D + .42, 0], [x - cw + .1, y + D + .42, 0]); g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill(); }
  const cheek = X => { box(g, X, y, 0, cw, D + .1, h + .06, wall, { e: side, top: '#fbf5e6', lw: 1.5 }); box(g, X - .06, y + D - .32, 0, cw + .12, cw + .12, h + .22, wall, { e: side, top: '#fbf5e6', lw: 1.5 }); const cx = X + cw / 2, cy = y + D - .32 + (cw + .12) / 2, z = h + .22;
    if (o.end === 'lamp') { cyl(g, cx, cy, z, .05, .55, '#3a3d44', { lw: 1.2 }); const p = iso(cx, cy, z + .72); g.beginPath(); g.arc(p[0], p[1], 7.5, 0, 7); g.fillStyle = EMIT ? '#fff0b8' : '#fff6da'; if (EMIT) { g.shadowColor = '#ffd98a'; g.shadowBlur = 16; } g.fill(); g.shadowBlur = 0; if (!EMIT) { g.strokeStyle = INK; g.lineWidth = 1.3; g.stroke(); } }
    else if (!EMIT) { cyl(g, cx, cy, z, .1, .1, '#d9ccab', { lw: 1.1 }); cyl(g, cx, cy, z + .1, .12, .24, '#e9dfc5', { r2: .2, lw: 1.3 }); const p = iso(cx, cy, z + .42); leaf(g, p[0], p[1] - 5, 10.5, '#4f9a49'); for (const [a, b, k] of [[-5, -7, '#e2573a'], [4, -9, '#ffd23f'], [0, -3, '#e95a9c'], [6, -2, '#fffaf0']]) { g.fillStyle = k; g.beginPath(); g.arc(p[0] + a, p[1] + b, 2.2, 0, 7); g.fill(); } } };
  cheek(x - cw);
  for (let i = 0; i < n; i++) { const d = land + (n - 1 - i) * t, z = i * rh; box(g, x, y, z, w, d, rh, c, { s: riser, e: side, top: i === n - 1 ? c : shade(c, .05), lw: 1.1, stroke: '#6b5d48' }); if (EMIT) continue;
    const a = iso(x, y + d, z + rh), b = iso(x + w, y + d, z + rh); line(g, [[a[0] + 1, a[1] + 1.2], [b[0] - 1, b[1] + 1.2]], '#fffdf4', 2); line(g, [[a[0] + 1, a[1] + 3.2], [b[0] - 1, b[1] + 3.2]], 'rgba(60,44,30,.34)', 1.6);
    if (i < n - 1) { const e = iso(x, y + d - t + .05, z + rh), f = iso(x + w, y + d - t + .05, z + rh); line(g, [e, f], 'rgba(60,44,30,.22)', 3); }
    if (o.carpet) { const m = x + w / 2, k = o.cwid || .75, q = P([m - k, y, z + rh], [m + k, y, z + rh], [m + k, y + d, z + rh], [m - k, y + d, z + rh]); poly(g, q, o.carpet, null); poly(g, P([m - k, y + d, z], [m + k, y + d, z], [m + k, y + d, z + rh], [m - k, y + d, z + rh]), shade(o.carpet, -.22), null); for (const s of [-k + .1, k - .1]) { line(g, [iso(m + s, y + (i === n - 1 ? 0 : d - t), z + rh), iso(m + s, y + d, z + rh), iso(m + s, y + d, z)], '#ffcf4a', 1.6); } line(g, [iso(m - k, y + d, z + rh), iso(m + k, y + d, z + rh)], 'rgba(255,255,255,.4)', 1.2); } }
  if (o.rail && !EMIT) for (const X of o.rail) { const a = iso(x + w * X, y + land - .05, h), b = iso(x + w * X, y + D - .02, rh), up = 25; for (const q of [a, b]) line(g, [q, [q[0], q[1] - up]], INK, 4); line(g, [[a[0], a[1] - up], [b[0], b[1] - up]], INK, 4.6); for (const q of [a, b]) line(g, [q, [q[0], q[1] - up]], '#d9a520', 2); line(g, [[a[0], a[1] - up], [b[0], b[1] - up]], '#ffcf4a', 2.6); }
  cheek(x + w);
}
const BLD = {
  hospital: [9, 9, 5, g => {
    box(g, 0, 0, 0, 9, 9, 4.2, '#e6ebe8', { e: '#b9c4c2' });
    face(g, 'S', 9, 9, 4.2, g => { rr(g, 0, 0, 9, .5, '#19a08f'); wins(g, .5, .9, 3, 2, .8, .75, 1.05, 1.4, { p: .85, frame: '#5d6f6c' }); wins(g, 6, .9, 3, 2, .8, .75, 1, 1.4, { p: .85, frame: '#5d6f6c' }); rr(g, 3.5, .3, 2.2, 1.1, '#fff'); neon(g, '+', 3.95, .84, 1.1, '#19a08f'); neon(g, 'HOSPITAL', 4.85, .7, .34, '#19a08f', 'Lilita One', 1.35); txt(g, 'SANTA BORRACHA', 4.85, 1.1, .2, INK, 'Lilita One', 1.35); door(g, 3.7, 2.5, 1.8, 1.7, '#7fb7c6', { glass: 1, frame: '#19a08f' }); });
    box(g, 3.2, 9, 2, 2.8, 1.2, .25, '#19a08f');
    face(g, 'E', 9, 9, 4.2, g => { rr(g, 0, 0, 9, .5, '#13786c'); wins(g, .6, .9, 7, 2, .75, .75, 1.17, 1.5, { p: .7, frame: '#5d6f6c', glass: '#6a9fb8' }); });
    parapet(g, 0, 0, 4.2, 9, 9, '#dfe5e2', '#c6cecb'); onT(g, 0, 0, 4.22, g => { circ(g, 4.4, 4.4, 2.6, '#5d6f6c', .1); circ(g, 4.4, 4.4, 2.1, null, .14, '#f7f3e2'); txt(g, 'H', 4.4, 4.5, 2.6, '#f7f3e2'); }); acUnit(g, .7, 7.2, 4.2); acUnit(g, 7.3, .8, 4.2);
  }],
  casino: [14, 10, 5.4, g => {
    box(g, 0, 0, 0, 14, 10, 4.2, '#7a2f63', { e: '#53204a' });
    face(g, 'S', 14, 10, 4.2, g => { for (let i = 0; i < 14; i++) rr(g, i + .1, 1.9, .22, 2.3, '#e8b72c', .04); rr(g, 2.4, .25, 9.2, 1.5, '#2c1230'); neon(g, 'CASINO', 5.1, 1.02, 1.25, '#ffcf3a', 'Bangers'); neon(g, 'ÁS DE TINTA', 9.3, 1.02, .72, '#ff5f8f', 'Bangers', 4); for (let i = 0; i < 24; i++) { bulb(g, 2.4 + i * .4, .25, .1, i % 2 ? '#ffcf3a' : '#fff'); bulb(g, 2.4 + i * .4, 1.75, .1, i % 2 ? '#fff' : '#ffcf3a'); } door(g, 5.9, 2.4, 2.2, 1.8, '#c8402f', { glass: 1, frame: '#e8b72c' }); [.6, 2.4, 9.9, 11.9].forEach((x, i) => { rr(g, x, 2.35, 1, 1.2, '#2c1230'); neon(g, '♠♥♣♦'[i], x + .5, 3, 1, i % 2 ? '#ff5f6f' : '#ffffff'); }); });
    box(g, 5.4, 10, 2.35, 3.2, 1.4, .22, '#e8b72c'); 
    face(g, 'E', 14, 10, 4.2, g => { for (let i = 0; i < 10; i++) rr(g, i + .1, 1.4, .22, 2.8, '#b98f1f', .04); rr(g, 1, .4, 8, .8, '#1f0c22'); neon(g, 'JACKPOT · JACKPOT', 5, .82, .6, '#5fe3ff', 'Bangers'); });
    parapet(g, 0, 0, 4.2, 14, 10, '#e8b72c', '#4a2145');
    const dice = (x, y, z, s, c) => { box(g, x, y, z, s, s, s * .94, c); const d = (g, a) => a.forEach(q => circ(g, q[0] * s, q[1] * s * .94, .1 * s, '#fff', 0)); onS(g, x, y + s, z + s * .94, g => d(g, [[.25, .25], [.75, .75], [.5, .5]])); onE(g, x + s, y + s, z + s * .94, g => d(g, [[.25, .25], [.75, .25], [.25, .75], [.75, .75]])); onT(g, x, y, z + s * .94, g => d(g, [[.5, .5]])); };
    dice(3, 4, 4.2, 2.1, '#d63a3a'); dice(6.2, 5.6, 4.2, 1.6, '#d63a3a'); vent(g, 11, 2, 4.2); acUnit(g, 11.5, 6, 4.2);
  }, 90],
  disco: [9, 9, 6.6, g => {
    box(g, 0, 0, 0, 9, 9, 4, '#2b2836', { e: '#1d1b27', top: '#3a3648' });
    face(g, 'S', 9, 9, 4, g => { const C = ['#ff3f8e', '#ff7a3f', '#ffd23f', '#4fe07a', '#3fc9ff', '#8a5bff']; for (let i = 0; i < 15; i++) { const n = 1 + Math.floor(R() * 5); for (let j = 0; j < n; j++) glow(g, .22 + i * .58, 1.55 - j * .27, .44, .2, C[Math.min(j, 5)]); } neon(g, 'NEON', 1.9, 2.25, 1, '#ff3f8e', 'Bangers'); neon(g, 'NANQUIM', 6.9, 2.25, .9, '#3fc9ff', 'Bangers', 3.4); door(g, 3.6, 2.2, 1.8, 1.8, '#5b2a75', { frame: '#ff3f8e' }); txt(g, 'DISCOTECA', 4.5, 2.6, .3, '#ffd23f'); });
    face(g, 'E', 9, 9, 4, g => { for (let i = 0; i < 4; i++) { glow(g, .8 + i * 2, .8, 1.3, .1, '#8a5bff'); glow(g, .8 + i * 2, 1.3, 1.3, .1, '#3fc9ff'); glow(g, .8 + i * 2, 1.8, 1.3, .1, '#ff3f8e'); } rr(g, 5, 2.4, 1.1, 1.6, '#444054'); });
    parapet(g, 0, 0, 4, 9, 9, '#3a3648', '#24222e'); cyl(g, 4.5, 4.5, 4, .5, .4, '#6b6880');
    if (EMIT) { const p = iso(4.5, 4.5, 5.7); g.fillStyle = 'rgba(200,220,255,.55)'; g.beginPath(); g.arc(p[0], p[1], 50, 0, 7); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = pickR(['#ff3f8e', '#3fc9ff', '#ffd23f', '#fff']); const a = R() * 6.3, r = Math.sqrt(R()) * 46; g.fillRect(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, 6, 5); } }
    ball(g, 4.5, 4.5, 5.7, 1.6, '#a9b4c9'); if (!EMIT) { const p = iso(4.5, 4.5, 5.7), r = 51; g.strokeStyle = 'rgba(23,21,26,.55)'; g.lineWidth = 1.3; for (let i = -3; i < 4; i++) { const yy = i * 14, w = Math.sqrt(Math.max(0, r * r - yy * yy)); g.beginPath(); g.ellipse(p[0], p[1] + yy, w, w * .2, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(p[0], p[1], Math.abs(i) * 16, r, 0, i > 0 ? -Math.PI / 2 : Math.PI / 2, i > 0 ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); } }
  }, 60],
  banco: [8, 7, 6, g => {
    box(g, 0, 0, 0, 8, 7, 3.6, '#d9cfb4', { e: '#aca287' });
    face(g, 'S', 8, 7, 3.6, g => { door(g, 3.1, 1.45, 1.8, 1.8, '#7a5a36', { glass: 1, frame: '#8a7a55' }); for (const x of [1.4, 5.5]) win(g, x, 1.4, 1, 1.6, { p: .5, cross: 1 }); });
    face(g, 'E', 8, 7, 3.6, g => { for (let i = 0; i < 4; i++) win(g, .7 + i * 1.6, 1.3, .9, 1.6, { p: .4, cross: 1, glass: '#6a9fb8' }); });
    box(g, -.1, 7, 0, 8.2, .75, .42, '#ded5bb', { lw: 1.4, top: '#f1e9d5' });
    for (const x of [.4, 2.35, 5.65, 7.6]) { box(g, x - .3, 7.08, .42, .6, .56, .16, '#d8cfb4', { lw: 1.2 }); cyl(g, x, 7.36, .58, .22, 2.75, '#efe8d3'); box(g, x - .3, 7.05, 3.3, .6, .6, .25, '#efe8d3'); }
    stair(g, 2.95, 7, 2.1, .78, 4, .42, { end: 'lamp', cw: .3, t: .28, rail: [.5] });
    box(g, -.2, -.2, 3.55, 8.4, 8, .5, '#e9e1c9'); onS(g, -.2, 7.8, 4.05, g => { neon(g, 'BANCO TRAÇO FORTE', 4.2, .26, .42, '#3b6b45', 'Lilita One', 7.6); });
    gable(g, -.2, -.2, 4.05, 8.4, 8, 1.1, '#6f8f7a', { e: '#e2d9c0', tiles: 1 });
    onE(g, 8.2, 7.8, 4.95, g => { circ(g, 4, .5, .36, '#e8b72c'); txt(g, '€', 4, .52, .5); });
    box(g, 3.3, 5.2, 4.6, 1.4, .5, .3, '#c9bf9f'); onS(g, 3, 5.75, 6.5, g => { circ(g, 1, 1, .95, '#e8b72c', .07); circ(g, 1, 1, .74, '#f5d05a', .04); txt(g, '€', 1, 1.05, 1.2, '#8a6410'); });
  }, 40],
  mcstick: [7, 7, 6, g => {                      // o hambúrguer é o telhado: sem máquinas em cima
    box(g, 0, 0, 0, 7, 7, 2.8, '#efe0c2', { e: '#c4b18d' });
    face(g, 'S', 7, 7, 2.8, g => { rr(g, 0, 2.3, 7, .5, '#b5382b'); win(g, .4, .9, 1.9, 1.25, { p: 1 }); win(g, 4.7, .9, 1.9, 1.25, { p: 1 }); door(g, 2.75, 1, 1.5, 1.8, '#c8402f', { glass: 1, frame: '#c8402f' }); });
    face(g, 'E', 7, 7, 2.8, g => { rr(g, 0, 2.3, 7, .5, '#8c2a20'); wins(g, .5, .9, 3, 1, 1.6, 1.25, 2.1, 1, { p: 1 }); });
    box(g, -.3, -.3, 2.8, 7.6, 7.6, .75, '#c8402f', { top: '#8f2d22' }); onS(g, -.3, 7.3, 3.55, g => { rr(g, .2, .08, 7.2, .1, '#f2c230', 0); neon(g, 'McSTICK', 3.8, .44, .66, '#ffd23f'); }); onE(g, 7.3, 7.3, 3.55, g => { rr(g, .2, .08, 7.2, .1, '#c99a1c', 0); neon(g, 'HAMBÚRGUERES RISCADOS', 3.8, .44, .4, '#ffd23f'); });
    // hambúrguer gigante
    cyl(g, 3.5, 3.5, 3.55, .15, .5, '#777'); const z = 3.95; cyl(g, 3.5, 3.5, z, 1.2, .35, '#d99a4e'); cyl(g, 3.5, 3.5, z + .35, 1.3, .16, '#6bb04a'); cyl(g, 3.5, 3.5, z + .5, 1.2, .32, '#6b3f28'); cyl(g, 3.5, 3.5, z + .8, 1.26, .12, '#f2c230'); cyl(g, 3.5, 3.5, z + .92, 1.2, .3, '#e0a55a', { r2: 1.05 }); cyl(g, 3.5, 3.5, z + 1.2, 1.05, .32, '#e6b06a', { r2: .5 });
    if (!EMIT) for (let i = 0; i < 12; i++) { const p = iso(3.5 + R() * 1.2 - .6, 3.5 + R() * 1.2 - .6, z + 1.5); g.fillStyle = '#fff3d6'; g.beginPath(); g.ellipse(p[0], p[1], 3, 2, .5, 0, 7); g.fill(); }
    acUnit(g, 5.7, .4, 3.55);
  }],
  super: [8, 8, 5.4, g => {
    box(g, 0, 0, 0, 8, 8, 3.1, '#dfe6d2', { e: '#aebb9c' });
    face(g, 'S', 8, 8, 3.1, g => { rr(g, 0, 0, 8, .95, '#3d8f4f'); neon(g, 'SuperRisco', 4, .5, .82, '#ffffff'); win(g, .4, 1.6, 2.4, 1.2, { p: 1 }); win(g, 5.2, 1.6, 2.4, 1.2, { p: 1 }); door(g, 3.2, 1.45, 1.6, 1.65, '#3d8f4f', { glass: 1, frame: '#f2c230' }); awning(g, .2, 1.05, 2.8, .3, '#f2c230', '#fff'); awning(g, 5, 1.05, 2.8, .3, '#f2c230', '#fff'); txt(g, 'LEITE 1€', 1.6, 2.2, .3, '#c8402f'); });
    face(g, 'E', 8, 8, 3.1, g => { rr(g, 0, 0, 8, .95, '#2c6a39'); txt(g, 'TUDO RISCADO, PREÇOS TAMBÉM', 4, .5, .4, '#fff', 'Lilita One', 7.4); wins(g, .6, 1.5, 3, 1, 1.8, 1, 2.4, 1, { p: 1, glass: '#6a9fb8' }); });
    parapet(g, 0, 0, 3.1, 8, 8, '#3d8f4f', '#93a383'); 
    // carrinho de compras
    const z = 3.5; if (!EMIT) { for (const [x, y] of [[2.6, 5], [5.2, 5], [5.2, 3.4]]) ball(g, x, y, z, .16, '#333'); } box(g, 2.4, 3.2, z + .3, 3, 2, 1.1, '#c9d0d4', { s: '#dfe5e8' }); onS(g, 2.4, 5.2, z + 1.4, g => { for (let i = 1; i < 6; i++) line(g, [[i * .5, 0], [i * .5, 1.1]], '#6f777d', .05); line(g, [[0, .4], [3, .4]], '#6f777d', .05); line(g, [[0, .75], [3, .75]], '#6f777d', .05); }); ball(g, 3.3, 4, z + 1.6, .55, '#d63a3a'); ball(g, 4.3, 4.3, z + 1.55, .5, '#f08a2c'); box(g, 4.4, 3.4, z + 1.2, .5, .5, 1, '#f5efe0'); line(g, [iso(2.4, 5.1, z + 1.4), iso(1.7, 5.1, z + 1.9)], '#c8402f', 5);
  }],
  armas: [8, 6, 5, g => {
    box(g, 0, 0, 0, 8, 6, 3, '#6d7350', { e: '#4b5037' }); face(g, 'S', 8, 6, 3, g => { bricks(g, 8, 3, '#4b5037', 50); for (const x of [.4, 5.4]) { win(g, x, 1.3, 2.2, 1.1, { p: 1, glass: '#8fa9a0' }); for (let i = 1; i < 6; i++) line(g, [[x + i * .37, 1.3], [x + i * .37, 2.4]], '#2c2a31', .07); } door(g, 3.25, 1.2, 1.5, 1.8, '#3a2f2a', { frame: '#9b2f25' }); rr(g, 1, .2, 6, .8, '#23201f'); neon(g, 'BANG & TRAÇO', 4, .62, .72, '#ff5a3c', 'Bangers'); });
    face(g, 'E', 8, 6, 3, g => { bricks(g, 6, 3, '#363a27', 34); rr(g, 1.2, .9, 3.6, 1.3, '#d8cba0'); circ(g, 3, 1.55, .52, '#fff'); circ(g, 3, 1.55, .34, '#c8402f'); circ(g, 3, 1.55, .15, '#fff'); });
    parapet(g, 0, 0, 3, 8, 6, '#83895f', '#55583f'); // três balas gigantes
    for (const [x, y, h] of [[2, 2.6, 1], [3.6, 3.2, 1.3], [5.2, 2.6, 1]]) { cyl(g, x, y, 3, .5, h, '#d8a63a'); cyl(g, x, y, 3 + h, .46, .5, '#b06a3a', { r2: .3 }); cone(g, x, y, 3.5 + h, .3, .35, '#b06a3a'); }
  }, 24],
  apart: [9, 7, 8, g => {
    box(g, 0, 0, 0, 9, 7, 7, '#b5654a', { e: '#823f2d' });
    face(g, 'E', 9, 7, 7, g => { bricks(g, 7, 7, '#682f20', 70); wins(g, .5, .6, 4, 4, .85, .95, 1.75, 1.5, { p: .55, glass: '#6a9fb8', sill: '#cbb79a' }); door(g, 2.8, 5.2, 1.4, 1.8, '#35566b', { frame: '#cbb79a' }); rr(g, 2, 4.72, 3, .3, '#cbb79a'); txt(g, 'EDIFÍCIO RASCUNHO', 3.5, 4.88, .24, INK, 'Lilita One', 2.8); });
    face(g, 'S', 9, 7, 7, g => { bricks(g, 9, 7, '#8d4632', 90); wins(g, .6, .6, 5, 4, .9, .95, 1.75, 1.5, { p: .5, sill: '#e2cfb0' }); rr(g, 0, 6.3, 9, .7, '#8f8576'); });
    for (const [x, z] of [[2.2, 4.4], [5.7, 2.9], [5.7, 5.9]]) { box(g, x, 7, z - .9, 1.2, .6, .12, '#5a5f66'); onS(g, x, 7.6, z - .4, g => { for (let i = 0; i < 6; i++) line(g, [[i * .24, 0], [i * .24, .4]], INK, .05); line(g, [[0, 0], [1.2, 0]], INK, .08); }); }
    if (!EMIT) { const a = iso(.6, 7.1, 3.1), b = iso(4, 7.1, 3.1); line(g, [a, b], INK, 1.5); onS(g, .6, 7.1, 3.1, g => { [['#e9518a', .3], ['#fff', 1], ['#4a8fe0', 1.7], ['#f2c230', 2.5]].forEach(q => shape(g, [[q[1], .02], [q[1] + .5, .02], [q[1] + .5, .6], [q[1], .6]], q[0], .04)); }); }
    parapet(g, 0, 0, 7, 9, 7, '#a05a41', '#6e6a66'); cyl(g, 2, 2.4, 7, .8, 1, '#8a5f3c'); cone(g, 2, 2.4, 8, .9, .5, '#5e4028'); acUnit(g, 6, 3, 7); vent(g, 4.5, 1.5, 7);
  }, 24],
  loft: [8, 8, 7, g => {
    box(g, 0, 0, 0, 8, 8, 3, '#8d949c', { e: '#646b73' }); box(g, 0, 0, 3, 8, 7, 2.8, '#454b55', { e: '#30343c' });
    face(g, 'S', 8, 8, 3, g => { door(g, 1, 1.1, 1.5, 1.9, '#e2573a', { frame: '#2c2f36' }); rr(g, 3.4, .9, 4, 2.1, '#5b6169'); for (let i = 0; i < 5; i++) line(g, [[3.4, 1.2 + i * .37], [7.4, 1.2 + i * .37]], INK, .04); neon(g, 'LOFT 9', 1.75, .55, .5, '#3fe0ff', 'Lilita One'); });
    onS(g, 0, 7, 5.8, g => { win(g, .5, .4, 7, 2, { p: 1, lit: '#ffb7e0' }); for (let i = 1; i < 5; i++) line(g, [[.5 + i * 1.4, .4], [.5 + i * 1.4, 2.4]], INK, .08); });
    face(g, 'E', 8, 7, 2.8, g => { win(g, 1.5, .4, 4, 2, { p: 1, lit: '#ffb7e0', glass: '#6a9fb8' }); }, 3); onE(g, 8, 8, 3, g => { neon(g, '△', 2, 1.6, 2, '#ff3f8e'); neon(g, '○', 4.2, 1.5, 1.6, '#3fe0ff'); neon(g, '□', 6.2, 1.6, 2, '#ffd23f'); });
    parapet(g, 0, 0, 5.8, 8, 7, '#5b6169', '#3b4048'); onT(g, 1, 1, 5.82, g => { for (let i = 0; i < 6; i++) rr(g, (i % 3) * 1.6, (i / 3 | 0) * 1.3, 1.4, 1.1, '#2e4f86', .06); }); box(g, 0, 7, 3, 8, .1, .5, '#9cd3e2', { lw: 1.4 });
  }, 24],
  ginasio: [9, 8, 5.4, g => {
    box(g, 0, 0, 0, 9, 8, 3.2, '#a8483a', { e: '#772e24' }); face(g, 'S', 9, 8, 3.2, g => { bricks(g, 9, 3.2, '#7d3227', 70); rr(g, 1, .25, 7, .9, '#f0e6cc'); txt(g, 'GINÁSIO GRAFITE', 4.5, .72, .74, '#7d2b20', 'Bangers'); win(g, .6, 1.5, 2.4, 1.1, { p: 1 }); win(g, 6, 1.5, 2.4, 1.1, { p: 1 }); door(g, 3.7, 1.45, 1.6, 1.75, '#33363d', { glass: 1 }); });
    face(g, 'E', 9, 8, 3.2, g => { bricks(g, 8, 3.2, '#5c2018', 50); txt(g, 'SEM DOR', 4, 1.1, 1, '#f0e6cc', 'Bangers'); txt(g, 'SEM TRAÇO', 4, 2.1, 1, '#f0e6cc', 'Bangers'); });
    parapet(g, 0, 0, 3.2, 9, 8, '#8f3c30', '#5d5a58'); cyl(g, 2.6, 5.4, 3.3, .3, .5, '#666'); // haltere
    box(g, 2, 4.4, 4.1, 5, .35, .35, '#b7bdc4'); for (const x of [1.8, 2.4, 6, 6.6]) box(g, x, 3.7, 3.5, .45, 1.7, 1.6, '#33363d');
  }],
  pizza: [8, 6.5, 5.2, g => {
    box(g, 0, 0, 0, 8, 6.5, 2.9, '#f0e4c8', { e: '#c3b48f' }); face(g, 'S', 8, 6.5, 2.9, g => { rr(g, 0, 2.4, 8, .5, '#3d8f4f'); win(g, .5, 1.25, 2.1, 1, { p: 1 }); win(g, 5.4, 1.25, 2.1, 1, { p: 1 }); door(g, 3.3, 1.15, 1.4, 1.75, '#c8402f', { glass: 1, frame: '#3d8f4f' }); awning(g, .2, .75, 7.6, .32, '#c8402f', '#fff'); neon(g, 'PIZZARIA DO RISCO', 4, .4, .52, '#c8402f', 'Lilita One', 7); });
    face(g, 'E', 8, 6.5, 2.9, g => { rr(g, 0, 2.4, 6.5, .5, '#2c6a39'); wins(g, .7, 1.1, 2, 1, 2, 1, 2.8, 1, { p: 1, glass: '#6a9fb8' }); awning(g, .2, .55, 6.1, .32, '#a03324', '#ddd6c4'); });
    parapet(g, 0, 0, 2.9, 8, 6.5, '#e3d5b2', '#a69a7e');
    onS(g, 2, 3.8, 5.6, g => { shape(g, [[0, .5], [4, .5], [2, 2.7]], '#f5c84c', .08); shape(g, [[-.15, .1], [4.15, .1], [4.1, .6], [-.1, .6]], '#c98a42', .08); circ(g, 1.3, 1, .3, '#c8402f'); circ(g, 2.6, 1.05, .32, '#c8402f'); circ(g, 1.95, 1.75, .28, '#c8402f'); shape(g, [[2.1, 1.3], [2.4, 1.4], [2.2, 1.5]], '#3d8f4f', .03); }); vent(g, 6.5, 1.5, 2.9);
  }],
  casa: [6, 6, 5, g => {
    box(g, 0, 0, 0, 6, 6, 2.5, '#8fb8c4', { e: '#688d99' }); face(g, 'E', 6, 6, 2.5, g => { win(g, .5, .8, 1.3, 1, { p: 1, cross: 1, sill: '#fff' }); win(g, 4.2, .8, 1.3, 1, { p: .6, cross: 1, sill: '#fff' }); door(g, 2.4, .75, 1.2, 1.75, '#c8693f', { frame: '#fff' }); for (let i = 1; i < 6; i++) if (!EMIT) { g.globalAlpha = .25; line(g, [[0, i * .42], [6, i * .42]], INK, .03); g.globalAlpha = 1; } });
    face(g, 'S', 6, 6, 2.5, g => { win(g, .8, .8, 1.5, 1, { p: 1, cross: 1, sill: '#fff' }); win(g, 3.7, .8, 1.5, 1, { p: 0, cross: 1, sill: '#fff' }); for (let i = 1; i < 6; i++) if (!EMIT) { g.globalAlpha = .25; line(g, [[0, i * .42], [6, i * .42]], INK, .03); g.globalAlpha = 1; } });
    gable(g, -.35, -.35, 2.5, 6.7, 6.7, 1.9, '#a5523c', { e: '#c9dfe3', tiles: 1 }); box(g, 1.2, 3.7, 3.6, .7, .7, 1.4, '#97604a'); onE(g, 6.35, 6.35, 3.6, g => { circ(g, 3.35, .35, .3, '#ffd98a'); });
  }, 20],
  estudio: [9, 7, 6, g => {
    box(g, 0, 0, 0, 9, 7, 4.2, '#8d8a78', { e: '#66634f' });
    face(g, 'S', 9, 7, 4.2, g => { bricks(g, 9, 4.2, '#6b6853', 50); wins(g, .7, .6, 5, 2, .9, .9, 1.7, 1.7, { p: .3, glass: '#65818c' }); rr(g, 2.2, .75, 1.3, .2, '#a5774a', .04); rr(g, 2.3, 1.15, 1.2, .2, '#a5774a', .04); txt(g, 'RISCOS!', 4.5, 3.72, .8, '#c22f2b', 'Bangers'); });
    face(g, 'E', 9, 7, 4.2, g => { bricks(g, 7, 4.2, '#4a4738', 40); wins(g, .6, .6, 3, 1, .9, .9, 2.2, 1, { p: .4, glass: '#567079' }); door(g, 2.9, 2.5, 1.2, 1.7, '#5a6b52', { frame: '#3d3b30' }); rr(g, 2.3, 1.95, 2.4, .32, '#d8d2b8'); txt(g, 'ESTÚDIOS BORRA', 3.5, 2.12, .24, INK, 'Lilita One', 2.2); win(g, 5, 2.6, 1, .8, { p: 0, glass: '#567079' }); txt(g, 'uau', 1.2, 3.3, .7, '#3f7fc0', 'Bangers'); });
    parapet(g, 0, 0, 4.2, 9, 7, '#7b7866', '#55534b'); for (const [x, y] of [[1.6, 1.6], [2.8, 1.6], [1.6, 2.8], [2.8, 2.8]]) box(g, x, y, 4.2, .1, .1, .8, '#444', { lw: 1.2 }); cyl(g, 2.25, 2.25, 5, .8, 1, '#8a5f3c'); cone(g, 2.25, 2.25, 6, .88, .5, '#5e4028'); vent(g, 6, 2, 4.2);
  }, 30],
  armazem: [9, 7, 4.4, g => {
    box(g, 0, 0, 0, 9, 7, 3, '#7d8a92', { e: '#58646b' }); face(g, 'S', 9, 7, 3, g => { for (let i = 1; i < 26; i++) line(g, [[i * .35, 0], [i * .35, 3]], 'rgba(23,21,26,.3)', .03); rr(g, 2.8, .8, 3.4, 2.2, '#a9b2b7'); for (let i = 1; i < 7; i++) line(g, [[2.8, .8 + i * .31], [6.2, .8 + i * .31]], INK, .035); txt(g, 'OS RISCOS', 4.5, 1.9, .95, '#c22f2b', 'Bangers'); txt(g, 'FECHADO', 1.4, .5, .4, '#e8dfc8'); });
    face(g, 'E', 9, 7, 3, g => { for (let i = 1; i < 20; i++) line(g, [[i * .35, 0], [i * .35, 3]], 'rgba(23,21,26,.3)', .03); txt(g, 'MANDA AQUI!', 3.5, 1.8, .9, '#c22f2b', 'Bangers'); }); gable(g, -.2, -.2, 3, 9.4, 7.4, 1.2, '#96664e', { e: '#6a777e', tiles: 1 });
  }],
  roulote: [6, 3, 3.2, g => {
    box(g, .3, .3, 0, .3, 2.4, .4, '#333'); box(g, 5.2, .3, 0, .3, 2.4, .4, '#333'); box(g, 0, 0, .4, 6, 3, 1.9, '#efe7d0', { e: '#c2b794' }); face(g, 'S', 6, 3, 1.9, g => { rr(g, 0, .95, 6, .4, '#3aa6a0'); rr(g, 0, 1.35, 6, .16, '#f08a2c'); win(g, .5, .25, 1.4, .6, { p: 1, sill: '#fff' }); win(g, 4.2, .25, 1.2, .6, { p: 1 }); door(g, 2.6, .2, .95, 1.65, '#d8cba8', { frame: '#3aa6a0' }); }, .4); face(g, 'E', 6, 3, 1.9, g => { rr(g, 0, .95, 3, .4, '#2a7a75'); win(g, .6, .2, 1.8, .62, { p: 1, glass: '#6a9fb8' }); }, .4);
    box(g, 0, 0, 2.3, 6, 3, .2, '#d8cfb4'); vent(g, 1.2, 1, 2.5); onS(g, 3.6, .8, 3.5, g => { line(g, [[0, 1], [0, 0]], '#555', .06); line(g, [[-.5, .1], [.5, .1]], '#555', .06); line(g, [[-.35, .3], [.35, .3]], '#555', .06); }); circ(g, ...iso(1.2, 3, .25), 9, '#222', 2); circ(g, ...iso(4.8, 3, .25), 9, '#222', 2);
  }, 24],
  barco: [8, 4, 7.4, g => {
    for (const x of [1.5, 5.5]) box(g, x, 1, 0, .4, 2, .7, '#7c5637'); // casco
    const z = .5, Z = 2; poly(g, P([.8, 3.4, z], [6.6, 3.4, z], [8, 4, Z], [0, 4, Z]), '#b5432f'); poly(g, P([6.6, 3.4, z], [6.6, .6, z], [8, 0, Z], [8, 4, Z]), '#7f2c1e'); poly(g, P([.2, 3.9, Z - .45], [7.85, 3.9, Z - .45], [8, 4, Z], [0, 4, Z]), '#f0e8d2'); poly(g, P([0, 0, Z], [8, 0, Z], [8, 4, Z], [0, 4, Z]), '#c29661');
    onT(g, 0, 0, Z, g => { for (let i = 1; i < 8; i++) line(g, [[0, i * .5], [8, i * .5]], 'rgba(23,21,26,.4)', .03); }); onS(g, 4.35, 3.72, 1.42, g => txt(g, 'MARIA NUVEM', 1.15, .26, .42, '#f0e8d2', 'Lilita One', 2.3));
    box(g, 2, .8, Z, 3.6, 2.4, 1.5, '#e9f0f0', { e: '#b3c3c6' }); onS(g, 2, 3.2, Z + 1.5, g => { win(g, .3, .35, .8, .6, { p: 1 }); win(g, 2.5, .35, .8, .6, { p: 1 }); door(g, 1.4, .3, .8, 1.2, '#3b6fa0'); }); onE(g, 5.6, 3.2, Z + 1.5, g => win(g, .5, .35, 1.4, .6, { p: 1 })); box(g, 1.8, .6, Z + 1.5, 4, 2.8, .16, '#3b6fa0');
    // escada
    onS(g, 3.4, 4.12, 2, g => { shape(g, [[0, 0], [.9, 0], [.9, 2], [0, 2]], '#a37a4d', .05); for (let i = 1; i < 6; i++) line(g, [[0, i * .33], [.9, i * .33]]); });
    cyl(g, 3.7, 2, 3.6, .07, 1.2, '#7c5637'); ball(g, 3.7, 2, 6.2, 1.5, '#f0a63a'); if (!EMIT) { const p = iso(3.7, 2, 6.2); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.ellipse(p[0], p[1], 15, 47, 0, 0, 7); g.stroke(); }
  }, 60],
  mansao: [11, 9, 6.6, g => {
    box(g, 0, 0, 0, 11, 9, 4, '#f1e3c4', { e: '#c7b48d' }); face(g, 'S', 11, 9, 4, g => { for (const x of [.6, 2.3, 7.7, 9.4]) { win(g, x, .5, 1, 1.1, { p: .8, cross: 1, sill: '#fff' }); win(g, x, 2.2, 1, 1.4, { p: .8, cross: 1, sill: '#fff' }); } win(g, 4.8, .45, 1.4, 1.1, { p: 1, cross: 1 }); door(g, 4.6, 2.1, 1.8, 1.9, '#5b2f22', { frame: '#fff' }); });
    face(g, 'E', 11, 9, 4, g => { for (let i = 0; i < 5; i++) { win(g, .7 + i * 1.65, .5, 1, 1.1, { p: .6, cross: 1, glass: '#6a9fb8' }); win(g, .7 + i * 1.65, 2.2, 1, 1.4, { p: .6, cross: 1, glass: '#6a9fb8' }); } });
    box(g, 3.6, 9, 0, 3.8, 1.2, .2, '#fff'); for (const x of [3.9, 5, 6, 7.1]) cyl(g, x, 9.9, .2, .17, 2.2, '#fff'); box(g, 3.5, 9, 2.4, 4, 1.3, .3, '#fff'); 
    pyr(g, -.3, -.3, 4, 11.6, 9.6, 2.3, '#b5533a'); box(g, 2, 5, 4.7, .7, .7, 1.4, '#97604a'); { const c = '#b5533a', y = 7.6; poly(g, P([5.5, y, 5.7], [6.5, y, 4.9], [6.5, 6.35, 5.02], [5.5, 5, 5.7]), shade(c, -.26)); poly(g, P([4.5, y, 4.9], [6.5, y, 4.9], [5.5, y, 5.7]), '#f1e3c4'); onS(g, 4.5, y, 5.7, g => circ(g, 1, .47, .17, '#ffd98a')); }
  }, 40],
  castelo: [10, 10, 8.6, g => {
    const c = '#a5a8ae'; const cren = (x, y, z, w, d) => { for (let i = 0; i < w; i += .8) box(g, x + i, y, z, .45, .35, .4, c, { lw: 1.5 }); }; const crenE = (x, y, z, d) => { for (let i = 0; i < d; i += .8) box(g, x, y + i, z, .35, .45, .4, c, { lw: 1.5 }); };
    const tw = (x, y, r, h, k) => { cyl(g, x, y, 0, r, h, c); cyl(g, x, y, h, r * 1.12, .3, '#b9bcc2'); cone(g, x, y, h + .3, r * 1.12, 1.9, k); const p = iso(x, y, h + 2.2); line(g, [p, [p[0], p[1] - 22]], INK, 2); shape(g, [[p[0], p[1] - 22], [p[0] + 17, p[1] - 17], [p[0], p[1] - 11]], '#f2c230', 1.6); const q = iso(x + r * .7, y + r * .7, h * .6); if (EMIT) { g.fillStyle = '#ffd98a'; g.fillRect(q[0] - 4, q[1] - 10, 8, 17); } else { g.fillStyle = '#2c2a31'; g.beginPath(); g.arc(q[0], q[1] - 6, 5, Math.PI, 0); g.lineTo(q[0] + 5, q[1] + 8); g.lineTo(q[0] - 5, q[1] + 8); g.fill(); } };
    tw(1, 1, 1, 5, '#5a4a9a'); box(g, 1, 1, 0, 8, 8, 3.6, c, { e: '#7c7f87' }); cren(1, 1, 3.6, 8); box(g, 3, 2.5, 3.6, 4, 4, 2.4, '#b3b6bc', { e: '#878a92' }); pyr(g, 2.8, 2.3, 6, 4.4, 4.4, 2, '#5a4a9a'); onS(g, 3, 6.5, 6, g => { win(g, .5, .6, .6, 1.1, { p: 1 }); win(g, 1.7, .6, .6, 1.1, { p: 1 }); win(g, 2.9, .6, .6, 1.1, { p: 1 }); }); onE(g, 7, 6.5, 6, g => { win(g, .8, .6, .6, 1.1, { p: 1 }); win(g, 2.4, .6, .6, 1.1, { p: 1 }); });
    crenE(8.65, 1, 3.6, 8); cren(1, 8.65, 3.6, 8);
    onS(g, 1, 9, 3.6, g => { bricks(g, 8, 3.6, '#7f828a', 40); if (EMIT) { g.fillStyle = '#ffb35a'; g.beginPath(); g.arc(1.7, 1.7, .14, 0, 7); g.arc(6.3, 1.7, .14, 0, 7); g.fill(); return; } g.beginPath(); g.moveTo(3, 3.6); g.lineTo(3, 2); g.arc(4, 2, 1, Math.PI, 0); g.lineTo(5, 3.6); g.closePath(); g.fillStyle = '#6b452a'; g.fill(); g.strokeStyle = INK; g.lineWidth = .06; g.stroke(); for (let i = 1; i < 5; i++) line(g, [[3 + i * .4, 1.2], [3 + i * .4, 3.6]], INK, .04); for (const x of [1.2, 5.9]) shape(g, [[x, .5], [x + .9, .5], [x + .9, 2.4], [x + .45, 2], [x, 2.4]], '#5a4a9a', .05); }); onE(g, 9, 9, 3.6, g => { bricks(g, 8, 3.6, '#5f626a', 40); for (const x of [2, 4, 6]) win(g, x, 1, .5, 1.1, { p: .7, glass: '#2c2a31' }); });
    tw(9, 1, 1, 5, '#5a4a9a'); tw(1, 9, 1, 5.2, '#5a4a9a'); tw(9, 9, 1, 5.2, '#5a4a9a');
  }, 60],
};
const pickR = a => a[Math.floor(R() * a.length)];
const bld = (k, x, y) => { const b = BLD[k]; if (BLADE[k] && !b.bl) { const f = b[3]; b.bl = 1; b[4] = Math.max(b[4] || 26, 64); b[3] = g => { f(g); blade(g, k, b[0], b[1]); }; } return { k: 'B' + k, bld: k, w: b[0], d: b[1], h: b[2], draw: b[3], m: b[4] || 26, x, y, solid: true, emit: true }; };
