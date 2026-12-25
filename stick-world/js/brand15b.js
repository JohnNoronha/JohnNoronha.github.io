'use strict';
// ================================================================ ler anúncios: vale de desconto do dia, coleção de autocolantes e marca do dia

const Brand = {
  shop: k => { const a = BRANDS[k].at; return a && City.b[a] ? a : ''; },
  // a marca do dia muda todas as noites e dá um vale maior
  day: () => { const l = BRK.filter(k => Brand.shop(k)); return l[(P1.day * 7 + 3) % l.length]; },
  off: () => { const c = P1.cup && scene !== City && P1.cup[scene.id]; return c && c[0] === P1.day ? c[1] : 0; },
  n: () => Object.keys(P1.stk || {}).length,
  read(k) {
    if (k === '*') k = AD.now || this.day(); P1.stk = P1.stk || {}; P1.cup = P1.cup || {}; const B = BRANDS[k], s = this.shop(k), v = Math.floor(Math.random() * B.s.length), nw = !P1.stk[k];
    const b = UI.show('ad', B.n), c = el('canvas', 'adc'); c.width = 1080; c.height = 540; const g = c.getContext('2d'); g.scale(270, 270); adArt(g, k, 4, 2, v); b.append(c);
    if (nw) { P1.stk[k] = 1; Snd.tone(880, .07, 'square', .12); Snd.tone(1320, .09, 'square', .12, 0, .09); b.append(el('p', 'note', Q(`New sticker! ${this.n()} of ${BRK.length}.`, `Autocolante novo! ${this.n()} de ${BRK.length}.`))); this.prize(); }
    if (s) { const p = k === this.day() ? .25 : .1; P1.cup[s] = [P1.day, Math.max(p, P1.cup[s] && P1.cup[s][0] === P1.day ? P1.cup[s][1] : 0)]; b.append(el('p', '', Q(`Coupon: ${Math.round(P1.cup[s][1] * 100)}% off there until midnight.${p > .2 ? ' It is today’s star brand.' : ''}`, `Vale: ${Math.round(P1.cup[s][1] * 100)}% de desconto lá até à meia-noite.${p > .2 ? ' É a marca do dia.' : ''}`))); }
    else b.append(el('p', '', ['No coupon. Just feelings.', 'Sem vale. Só emoções.']));
    const r = el('div', 'row'); r.append(btn(['Sticker album', 'Caderneta'], () => this.album(), 'soft'), btn(['Close', 'Fechar'], () => UI.close(), 'all')); b.append(r); save();
  },
  prize() {
    const n = this.n(), d = P1.stkp = P1.stkp || 0, T = [[6, 150], [14, 600], [BRK.length, 5000]]; if (d >= 3 || n < T[d][0]) return; P1.stkp++; const e = T[d][1]; P1.cash += e; addStat('ch', d + 1);
    sendMsg(['Ad Department', 'Departamento de Publicidade'], [`You have read ${T[d][0]} brands. On purpose. We are crying. Here is €${e}.${d === 2 ? ' You are now officially the target audience.' : ''}`, `Leste ${T[d][0]} marcas. De propósito. Estamos a chorar. Toma ${e} €.${d === 2 ? ' És oficialmente o público-alvo.' : ''}`]); hud();
  },
  album() {
    const b = UI.show('stk', ['Sticker album', 'Caderneta de marcas'], 1), g = el('div', 'stkg'), d = this.day(); b.append(el('p', 'note', Q(`${this.n()} of ${BRK.length}. Read ads around the city. Prizes at 6, 14 and all of them. Today’s star brand: ${L(BRANDS[d].n)}, 25% off with its ad.`, `${this.n()} de ${BRK.length}. Lê anúncios pela cidade. Há prémios às 6, às 14 e no fim. Marca do dia: ${L(BRANDS[d].n)}, 25% com o anúncio dela.`)));
    for (const k of BRK) { const o = (P1.stk || {})[k], x = el('div', o ? 'ok' : ''), c = el('canvas'); c.width = c.height = 120; const q = c.getContext('2d'); if (!o) q.globalAlpha = .16; logo(q, k, 60, 60, 42, 1); x.append(c, el('b', '', o ? BRANDS[k].n : '???')); g.append(x); } b.append(g);
  },
};
{
  const o = G2.off; G2.off = () => Math.min(.5, o() + Brand.off());
  for (const s of City.statics) if (s.ad && !s.k.startsWith('adF')) { let P0 = [s.x + s.w / 2, s.y + s.d + .5]; for (const q of [P0, [s.x + s.w + .5, s.y + s.d], [s.x - .5, s.y + s.d], [s.x + s.w / 2, s.y - .5]]) { const t = at(...q); if (walk(t) && t !== RD && !hitSolid(City, q[0], q[1], .28)) { P0 = q; break; } } City.acts.push({ x: P0[0], y: P0[1], r: s.w > 2 ? 1.5 : .95, label: ['Read the ad', 'Ler o anúncio'], fn: () => Brand.read(s.ad) }); }
  const h = UI.p_home; UI.p_home = function (s) { h.call(this, s); const g = s.querySelector('.apps'); if (!g) return; const x = btn('', () => Brand.album(), 'app'), i = el('canvas', 'icn'); i.width = i.height = 96; i.style.width = i.style.height = '40px'; i.style.background = '#ffd0cc'; logo(i.getContext('2d'), 'cola', 48, 48, 30, 1); x.append(i, el('span', '', ['Stickers', 'Cromos'])); g.append(x); };
}
