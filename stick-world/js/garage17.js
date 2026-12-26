'use strict';
// ================================================================ garagens com escritura: compram-se no banco e dizem quantos carros podes ter
const GARS = [
  { id: 'g1', q: PLACES.garagem[0], p: 6000, cap: 2, n: ['Scratch Lane Lock-Up', 'Garagem da Rua do Risco'], isl: islAt(PLACES.garagem[0][0] + 1, PLACES.garagem[0][1] + 1), d: ['Dry, dark and smells of old paint. Room for two cars.', 'Seca, escura e a cheirar a tinta velha. Cabem dois carros.'] },
  { id: 'g2', q: PLACES.garagem[1], p: 24000, cap: 3, n: ['Motor Mile Unit 7', 'Garagem 7 da Milha do Motor'], isl: islAt(PLACES.garagem[1][0] + 1, PLACES.garagem[1][1] + 1), d: ['Next to the dealer, the workshop and temptation. Room for three cars.', 'Ao lado do stand, da oficina e da tentação. Cabem três carros.'] },
];
Object.assign(Garage, {
  own: g => (P1.gar || []).includes(g.id), at: q => GARS.find(g => g.q === q), spots: () => GARS.reduce((n, g) => n + (Garage.own(g) ? g.cap : 0), 0),
  // um carro na rua mais os lugares de garagem
  cap() { return 1 + this.spots(); },
  full() { return this.stored().length >= this.spots(); },
  wants(g) { P1.wp = 'banco'; UI.talk(L(g.n), '#ffbe1a', 'top', Q(`For sale: ${eur(g.p)}. It fits ${g.cap} cars. The deed is signed at the bank, with Vasco. I marked it on your map.`, `Vende-se: ${eur(g.p)}. Cabem ${g.cap} carros. A escritura faz-se no banco, com o Vasco. Marquei-o no teu mapa.`), []); },
  cards(ref) {
    return GARS.map(g => { const own = this.own(g), f = P1.bank < g.p, c = el('div', 'house'), t = el('canvas'); t.width = 300; t.height = 220; const s = sprite(City.statics.find(s => s.k === 'boxgar')), z = Math.min(270 / s.c.width, 190 / s.c.height); t.getContext('2d').drawImage(s.c, 150 - s.c.width * z / 2, 208 - s.c.height * z, s.c.width * z, s.c.height * z); c.append(t, el('b', '', g.n), el('small', '', ISLANDS[g.isl] ? ISLANDS[g.isl].n : ''), el('p', '', g.d), el('small', 'fx', Q(`+${g.cap} cars (you can own ${this.cap()} now)`, `+${g.cap} carros (agora podes ter ${this.cap()})`)), (own || f ? q => q : q => pr24(q, g.p, 'bank'))(btn(own ? 'É tua' : f ? L`${eur(g.p)} (faltam ${eur(g.p - P1.bank)})` : L`Comprar por ${eur(g.p)}`, () => { P1.bank -= g.p; P1.gar = [...P1.gar || [], g.id]; Snd.win(); toast(Q(`${L(g.n)} is yours. You can own ${this.cap()} cars.`, `${L(g.n)}: é tua. Podes ter ${this.cap()} carros.`)); save(); ref(); hud(); }, 'buy', own || f))); return c; });
  },
});
// quem já tinha carros antes disto fica com as garagens que chegam para eles
{ const f = enter; enter = function (s, m) { f(s, m); if (!P1.gar) { const n = P1.cars.length; P1.gar = n > 3 ? ['g1', 'g2'] : n > 1 ? ['g1'] : []; } }; }
// placa de venda na porta enquanto não for tua
for (const s of City.statics) if (s.k === 'boxgar') { const g = GARS.find(g => g.q[0] === s.x && g.q[1] === s.y); s.live = c => { if (Garage.own(g)) return; onS(c, 0, 4.42, 2.9, c => { c.save(); c.translate(2.7, 1.75); c.rotate(-.06); rr(c, -1.45, -.5, 2.9, 1, '#e2402f', .07); txt(c, ['FOR SALE', 'VENDE-SE'], 0, .02, .46, '#fff', 'Play', 2.6); txt(c, [eur(g.p), eur(g.p)], 0, .4, .27, '#ffe28a', 'Play', 2.4); c.restore(); }); }; }
