'use strict';
// ---------------------------------------------------------------- artigos
const I = (g, c, pts, lw = 2.4) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = ol(c); g.lineWidth = lw * .7; g.lineJoin = 'round'; g.stroke(); };
const Ic = (g, c, x, y, r, r2, lw = 2.4) => { g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fillStyle = c; g.fill(); if (lw) { g.strokeStyle = ol(c); g.lineWidth = lw * .7; g.stroke(); } };
const Irr = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = INK; g.lineWidth = 1.54; g.strokeRect(x, y, w, h); };
const can = (c, l) => g => { Irr(g, c, 15, 10, 18, 30); Ic(g, '#d9dde0', 24, 10, 9, 3); g.fillStyle = l; g.fillRect(16, 20, 16, 8); };
const bottle = (c, l) => g => { I(g, c, [[20, 5], [28, 5], [28, 15], [33, 21], [33, 43], [15, 43], [15, 21], [20, 15]]); g.fillStyle = l; g.fillRect(16, 26, 16, 9); };
const wIcon = k => g => { g.save(); g.translate(k === 'uzi' ? 19 : 13, 28); g.rotate(-.5); g.scale(k === 'pistola' ? 1.8 : k === 'faca' ? 1.5 : 1.05, k === 'pistola' ? 1.8 : k === 'faca' ? 1.5 : 1.05); weaponArt(g, k); g.restore(); };
// en = energia, hp = vida, k = tipo (comida, arma, muni, usar)
const ITEMS = {
  mcrisco: { n: 'McRisco', p: 8, en: 28, hp: 8, d: 'Dois riscos de carne num pão desenhado à mão.', i: g => { Ic(g, '#e0a55a', 24, 19, 16, 11); Irr(g, '#6bb04a', 8, 22, 32, 4); Irr(g, '#6b3f28', 8, 26, 32, 6); I(g, '#d99a4e', [[8, 32], [40, 32], [37, 41], [11, 41]]); } },
  duplo: { n: 'Duplo Rabisco', p: 13, en: 42, hp: 14, d: 'Tão alto que precisa de régua.', i: g => { Ic(g, '#e0a55a', 24, 13, 15, 9); Irr(g, '#6b3f28', 9, 17, 30, 5); Irr(g, '#f2c230', 8, 22, 32, 4); Irr(g, '#6b3f28', 9, 26, 30, 5); Irr(g, '#6bb04a', 8, 31, 32, 4); I(g, '#d99a4e', [[9, 35], [39, 35], [36, 43], [12, 43]]); } },
  batatas: { n: 'Batatas Rabiscadas', p: 5, en: 16, hp: 3, d: 'Cada uma é um traço diferente.', i: g => { for (let i = 0; i < 6; i++) Irr(g, '#f5cc4e', 11 + i * 4.5, 7 + (i % 3) * 3, 4, 22); I(g, '#c8402f', [[8, 22], [40, 22], [36, 43], [12, 43]]); } },
  refri: { n: 'Tinta-Cola', p: 3, en: 9, hp: 1, d: 'Mancha a língua de preto.', i: can('#2a2730', '#c8402f') },
  gelado: { n: 'McBorrão', p: 4, en: 12, hp: 3, d: 'Gelado com pepitas de grafite.', i: g => { I(g, '#d99a4e', [[15, 24], [33, 24], [24, 45]]); Ic(g, '#fbeee0', 24, 18, 12, 10); Ic(g, '#fbeee0', 24, 9, 7, 6); } },
  pizza: { n: 'Fatia do Risco', p: 7, en: 25, hp: 7, d: 'Pepperoni perfeitamente redondo. Compasso, claro.', i: g => { I(g, '#f5c84c', [[6, 14], [42, 14], [24, 44]]); I(g, '#c98a42', [[4, 8], [44, 8], [43, 15], [5, 15]]); Ic(g, '#c8402f', 19, 21, 4); Ic(g, '#c8402f', 29, 22, 4); Ic(g, '#c8402f', 24, 32, 4); } },
  pizzaF: { n: 'Pizza Familiar', p: 22, en: 80, hp: 25, d: 'Para uma família ou para ti às três da manhã.', i: g => { Ic(g, '#c98a42', 24, 26, 20, 17); Ic(g, '#f5c84c', 24, 26, 16, 13); for (const q of [[17, 22], [29, 20], [24, 30], [33, 29], [16, 31]]) Ic(g, '#c8402f', ...q, 3.4); } },
  cachorro: { n: 'Cachorro da Praça', p: 6, en: 20, hp: 5, d: 'O segredo é a mostarda em ziguezague.', i: g => { Ic(g, '#d99a4e', 24, 27, 19, 10); Ic(g, '#b5432f', 24, 23, 18, 6); g.beginPath(); g.moveTo(9, 23); for (let i = 1; i < 8; i++) g.lineTo(9 + i * 4.3, i % 2 ? 19 : 26); g.strokeStyle = '#f2c230'; g.lineWidth = 3; g.stroke(); } },
  maca: { n: 'Maçã', p: 2, en: 8, hp: 5, d: 'Uma por dia afasta a Dra. Borracha.', i: g => { Ic(g, '#d63a3a', 24, 28, 14, 13); I(g, '#4f9a49', [[24, 14], [33, 7], [31, 16]]); } },
  pao: { n: 'Pão Alentejano', p: 3, en: 14, hp: 2, d: 'Esboçado de fresco.', i: g => { Ic(g, '#c98a42', 24, 27, 19, 12); for (const x of [16, 24, 32]) { g.beginPath(); g.moveTo(x - 3, 21); g.lineTo(x + 3, 30); g.strokeStyle = INK; g.stroke(); } } },
  agua: { n: 'Água de Aguarela', p: 1, en: 5, hp: 2, d: 'Transparente, com leves notas de azul.', i: bottle('#a9dcf0', '#4a8fe0') },
  leite: { n: 'Leite', p: 2, en: 9, hp: 3, d: 'Do pacote, como manda a lei.', i: g => { I(g, '#f5f2ea', [[13, 16], [24, 7], [35, 16], [35, 43], [13, 43]]); g.fillStyle = '#4a8fe0'; g.fillRect(14, 25, 20, 8); } },
  bolachas: { n: 'Bolachas Pontilhadas', p: 3, en: 12, hp: 1, d: 'Sete pepitas exatas em cada uma.', i: g => { Ic(g, '#c98a42', 24, 25, 17); for (const q of [[18, 18], [28, 17], [33, 26], [24, 26], [16, 29], [26, 35]]) Ic(g, '#4a2c1a', ...q, 2.4, 2.4, 0); } },
  energia: { n: 'Bebida Marcador', p: 6, en: 32, hp: -3, d: 'Dá energia. Não perguntes como.', i: can('#3cb24a', '#f7f046') },
  sushi: { n: 'Sushi de Traço', p: 14, en: 34, hp: 18, d: 'Fresco, cortado a régua.', i: g => { Irr(g, '#3a3036', 5, 32, 38, 5); for (const x of [10, 27]) { Irr(g, '#fff', x, 21, 12, 11); Irr(g, '#f07b4a', x - 1, 16, 14, 6); } } },
  penso: { n: 'Pensos Rápidos', p: 10, hp: 25, d: 'Fita-cola para pessoas.', i: g => { g.save(); g.translate(24, 24); g.rotate(-.6); Irr(g, '#e8b98a', -19, -7, 38, 14); Irr(g, '#f5dcc0', -7, -7, 14, 14); g.restore(); } },
  kit: { n: 'Kit Médico', p: 35, hp: 80, d: 'Aprovado pela Dra. Borracha.', i: g => { Irr(g, '#f5f2ea', 7, 14, 34, 27); Irr(g, '#19a08f', 20, 19, 8, 17); g.fillStyle = '#19a08f'; g.fillRect(15, 24, 18, 7); Irr(g, '#7a7f86', 17, 8, 14, 6); } },
  vitaminas: { n: 'Vitaminas HB', p: 18, hp: 15, en: 40, d: 'Duras, mas macias.', i: bottle('#f08a2c', '#fff') },
  mocktail: { n: 'Nanquim Fizz', p: 9, en: 14, hp: 2, d: 'Sem álcool, com brilho. +1 carisma na primeira de cada noite.', i: g => { I(g, '#e9518a', [[9, 11], [39, 11], [24, 29]]); I(g, '#cfe6ee', [[22, 29], [26, 29], [26, 39], [33, 43], [15, 43], [22, 39]]); Ic(g, '#c8402f', 32, 9, 4); } },
  flor: { n: 'Ramo de Flores', p: 12, k: 'usar', d: 'Oferece-te charme: +1 carisma.', i: g => { for (const q of [[15, 13, '#e9518a'], [25, 9, '#f7d046'], [34, 14, '#7c5bd0'], [24, 19, '#fff']]) { g.beginPath(); g.moveTo(24, 34); g.lineTo(q[0], q[1]); g.strokeStyle = '#3f7d3b'; g.lineWidth = 3; g.stroke(); Ic(g, q[2], q[0], q[1], 6); } I(g, '#e8d5b0', [[13, 25], [35, 25], [27, 45], [21, 45]]); } },
  livro: { n: 'Livro "Falar Bem"', p: 30, k: 'usar', d: 'Lê-o uma vez: +2 carisma.', i: g => { Irr(g, '#4a6fb0', 10, 7, 27, 34); Irr(g, '#f5f2ea', 14, 13, 19, 8); } },
  taco: { n: 'Taco de Basebol', p: 60, k: 'arma', dmg: 15, cd: .5, rg: 1.6, kb: .5, i: wIcon('taco'), d: 'Um clássico do bairro.' },
  faca: { n: 'Faca', p: 90, k: 'arma', dmg: 13, cd: .28, rg: 1.35, kb: .15, i: wIcon('faca'), d: 'Rápida, alcance curto.' },
  lapis: { n: 'Lápis Gigante', p: 260, k: 'arma', dmg: 28, cd: .62, rg: 1.9, kb: .8, i: wIcon('lapis'), d: 'Mais forte do que a espada. Está provado.' },
  pistola: { n: 'Pistola', p: 400, k: 'arma', gun: 1, dmg: 24, cd: .38, rg: 11, sp: .03, i: wIcon('pistola'), d: 'Usa munições. Dispara para onde apontas.' },
  uzi: { n: 'Riscadora', p: 1400, k: 'arma', gun: 1, dmg: 14, cd: .1, rg: 10, sp: .12, i: wIcon('uzi'), d: 'Risca muito, risca depressa.' },
  cacadeira: { n: 'Caçadeira', p: 1900, k: 'arma', gun: 1, dmg: 15, cd: .85, rg: 7, sp: .22, n2: 6, i: wIcon('cacadeira'), d: 'Seis chumbos de uma vez.' },
  muni: { n: 'Munições (x20)', p: 25, k: 'muni', d: 'Vão direitas para a mochila.', i: g => { for (let i = 0; i < 3; i++) { Irr(g, '#d8a63a', 9 + i * 11, 21, 8, 21); I(g, '#b06a3a', [[9 + i * 11, 21], [13 + i * 11, 10], [17 + i * 11, 21]]); } } },
  colete: { n: 'Colete de Cartão', p: 220, k: 'usar', d: 'Dá 50 de armadura.', i: g => { I(g, '#7d6b4a', [[10, 9], [18, 9], [24, 15], [30, 9], [38, 9], [40, 42], [8, 42]]); g.beginPath(); g.moveTo(24, 15); g.lineTo(24, 42); g.strokeStyle = INK; g.stroke(); } },
};
const PUNHOS = { n: 'Punhos', dmg: 7, cd: .34, rg: 1.2, kb: .25, k: 'arma', i: g => { Ic(g, '#f1c9a0', 24, 25, 14, 12); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(14 + i * 6.5, 15); g.lineTo(14 + i * 6.5, 26); g.strokeStyle = INK; g.lineWidth = 1.54; g.stroke(); } } };
const itemOf = k => k === 'punhos' ? PUNHOS : ITEMS[k];
const _ic = {}; function itemIcon(k) { if (!_ic[k]) { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.scale(2, 2); itemOf(k).i(g); _ic[k] = c.toDataURL(); } return _ic[k]; }

const HOUSES = {
  roulote: { n: 'Roulote Oásis', p: 600, isl: 1, en: 60, hp: 30, bonus: 0, d: 'Pequena e com vento, mas é tua. Cama, fogareiro e um sonho.' },
  estudio: { n: 'Estúdio Borra', p: 2500, isl: 1, en: 75, hp: 45, bonus: 0, d: 'Colchão no chão, consola antiga e vizinhos barulhentos.' },
  casa: { n: 'Casinha Azul', p: 8500, isl: 1, en: 90, hp: 65, bonus: 5, d: 'Lareira, quintal e cortinas da avó.' },
  apart: { n: 'Apartamento Rascunho', p: 21000, isl: 2, en: 100, hp: 80, bonus: 10, d: 'No coração do Centro, com cozinha moderna e varanda.' },
  loft: { n: 'Loft 9', p: 48000, isl: 2, en: 100, hp: 100, bonus: 20, d: 'Arcade privada, bar e luz néon, ao lado da discoteca.' },
  barco: { n: 'Barco Maria Nuvem', p: 85000, isl: 3, en: 100, hp: 100, bonus: 30, d: 'Um barco encalhado na borda do mundo, com balão e tudo.' },
  vivenda: { n: ['Beach House', 'Casa da Praia'], p: 135000, isl: 8, en: 100, hp: 100, bonus: 38, d: ['The lagoon starts at the front door. So does the sand. And the sand never leaves.', 'A lagoa começa à porta. A areia também. E a areia nunca se vai embora.'] },
  mansao: { n: 'Mansão Dourada', p: 240000, isl: 4, en: 100, hp: 100, bonus: 45, d: 'Piano de cauda, lustre, biblioteca e cama com dossel.' },
  castelo: { n: 'Castelo do Barão', p: 600000, isl: 4, en: 100, hp: 100, bonus: 70, d: 'Trono, armaduras, tesouro e um dragão embalsamado.' },
};
const JOBS = {};   // carreiras em data2.js
