'use strict';
// ================================================================ v24: mochila com espaço contado e baús para pôr em casa
const Bag24 = {
  base: 12,
  cap() { return this.base + (P1.wear && P1.wear.k === 'pack' ? 4 : 0); },
  // cabe mais uma peça destas? (as que já lá estão empilham até dez)
  fits(k, l = P1.inv, cap = this.cap()) { return k === 'muni' || l.length < cap || ITEMS[k].k !== 'arma' && l.some(i => i.k === k && i.n < 10); },
  mine() { return Object.keys(P1.furn || {}).reduce((s, r) => s + (homeOf(r) && P1.houses.includes(homeOf(r)) ? P1.furn[r].reduce((a, q) => a + (BAU24[q.k] || 0), 0) : 0), 0); },
  full() { Snd.no(); toast(this.mine() ? [`Your backpack is full (${P1.inv.length}/${this.cap()}). Leave something in the chest at home.`, `A mochila está cheia (${P1.inv.length}/${this.cap()}). Deixa alguma coisa no baú, em casa.`] : [`Your backpack is full (${P1.inv.length}/${this.cap()}). Flätpäk sells chests to keep things at home.`, `A mochila está cheia (${P1.inv.length}/${this.cap()}). A Flätpäk vende baús para guardar coisas em casa.`], 1); return false; },
  // passa um monte inteiro de um lado para o outro; o que não couber fica onde estava
  move(a, i, b, cap) { const s = a[i]; if (!s) return 0; let n = 0; if (ITEMS[s.k].k !== 'arma') for (const q of b) if (q.k === s.k && q.n < 10 && s.n > 0) { const m = Math.min(10 - q.n, s.n); q.n += m; s.n -= m; n += m; } if (s.n > 0 && b.length < cap) { b.push({ ...s }); n += s.n; s.n = 0; } if (s.n <= 0) a.splice(i, 1); return n; },
  open() {
    const B = P1.bau24 = P1.bau24 || [], b = UI.show('bau24', ['Chest', 'Baú'], 1), w = el('div', 'bau24'), side = (n, l, o, cap, to, tcap) => { const d = el('div'), h = el('div', 'bau24h'), g = el('div', 'grid'), over = l.length > cap; h.append(el('b', '', n), el('span', over ? 'bad' : '', `${l.length}/${cap}`)); d.append(h, g); for (let i = 0; i < Math.max(cap, l.length); i++) { const s = l[i], c = btn('', () => { if (!s) return; if (!this.move(l, i, to, tcap)) { Snd.no(); return toast(o ? ['No room left in the chest.', 'Já não cabe nada no baú.'] : ['No room left in the backpack.', 'Já não cabe nada na mochila.'], 1); } if (o && s.k === P1.wpn && !P1.inv.some(q => q.k === s.k)) P1.wpn = 'punhos'; Snd.tick(); save(); hud(); ref(); }, 'cell' + (s ? '' : ' nil')); if (s) { c.append(icon(s.k)); if (s.n > 1) c.append(el('i', '', s.n)); c.append(el('small', '', ITEMS[s.k].n)); c.setAttribute('aria-label', L(ITEMS[s.k].n)); } else c.disabled = true; g.append(c); } return d; }, ref = () => { const t = [...w.querySelectorAll('.grid')].map(g => g.scrollTop), M = this.mine(); w.replaceChildren(side(['Backpack', 'Mochila'], P1.inv, 1, this.cap(), B, M), side(['Chest', 'Baú'], B, 0, M, P1.inv, this.cap())); [...w.querySelectorAll('.grid')].forEach((g, i) => g.scrollTop = t[i] || 0); };
    b.append(el('p', 'note', ['Tap something to move it to the other side. Every chest at home opens the same big mess.', 'Toca numa coisa para a passar para o outro lado. Todos os baús lá de casa abrem a mesma confusão.']), w); ref(); Snd.tone(180, .2, 'triangle', .16, 260);
  },
};
const BAU24 = { bau: 16, bauG: 32 };
{
  const arca = (id, w, d, h, c, c2, m) => O(id, w, d, h, g => { box(g, 0, 0, 0, w, d, h * .62, c); box(g, -.03, -.03, h * .62, w + .06, d + .06, h * .3, c, { top: c2 }); onS(g, -.03, d + .03, h * .92, g => { for (const x of [.12, w - .18]) rr(g, x, 0, .12, h * .92, m, .025); rr(g, w / 2 - .13, h * .2, .26, .28, m, .03); circ(g, w / 2, h * .2 + .14, .05, INK, 0); line(g, [[0, h * .3], [w + .06, h * .3]], 'rgba(20,12,8,.55)', .03); }); onE(g, w + .03, d + .03, h * .92, g => { for (const x of [.1, d - .16]) rr(g, x, 0, .1, h * .92, m, .02); }); });
  const o = { ...FURN }; for (const k in o) delete FURN[k];
  FURN.bau = { n: ['Wooden Chest', 'Baú de Madeira'], p: 180, c: 1, d: ['Holds what your backpack refuses to.', 'Guarda o que a mochila já não quer.'], o: arca('bau24a', 1.3, .85, .95, '#9a6236', '#b57a48', '#e8b72c'), l: ['Open the chest', 'Abrir o baú'], gx: ['+16 places for your things', '+16 lugares para as tuas coisas'], fn: () => Bag24.open() };
  FURN.bauG = { n: ['Captain’s Trunk', 'Arca do Capitão'], p: 620, c: 2, d: ['Came without the captain. He may want it back.', 'Veio sem o capitão. Pode ser que ele a queira de volta.'], o: arca('bau24b', 1.8, 1.05, 1.2, '#2f5f7a', '#3f7a99', '#ffd98a'), l: ['Open the chest', 'Abrir o baú'], gx: ['+32 places for your things', '+32 lugares para as tuas coisas'], fn: () => Bag24.open() };
  Object.assign(FURN, o);
  // comprar e apanhar respeitam o espaço; o que uma missão oferece nunca se perde (cabe por cima, e a mochila avisa)
  const f = G2.buy; G2.buy = function (k) { if (ITEMS[k].k === 'arma' && P1.inv.some(i => i.k === k) || Bag24.fits(k)) return f.call(this, k); return Bag24.full(); };
  const l = Loot.give; Loot.give = function (k, w) { return Bag24.fits(k) ? l.call(this, k, w) : Bag24.full(); };
}
// a mochila mostra os lugares que tem
{ const f = UI.inv; UI.inv = function (...a) { const r = f.apply(this, a), p = $('#panel'), h = p.querySelector('h2'), n = P1.inv.length, c = Bag24.cap(); if (h) { const s = el('span', 'cap24' + (n >= c ? ' cheia' : ''), `${n}/${c}`); h.append(s); } if (n >= c) { const g = p.querySelector('.grid'); g && g.before(el('p', 'note cap24n', Bag24.mine() ? ['Full. Leave something in the chest at home.', 'Cheia. Deixa alguma coisa no baú, em casa.'] : ['Full. A chest from Flätpäk gives you more room, at home.', 'Cheia. Um baú da Flätpäk dá-te mais espaço, em casa.'])); } return r; }; }
