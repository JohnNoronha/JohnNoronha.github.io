'use strict';
// ================================================================ v24: os números de quem joga nunca se estragam. Se uma conta der um valor impossível, volta o último certo e fica registado
const Safe24 = {
  g: {}, K: Object.entries(newPlayer()).filter(([, v]) => typeof v === 'number').map(([k]) => k), X: ['tix', 'chips', 'cofre', 'fol'],
  check(where) {
    if (!P1) return; const D = newPlayer(); for (const k of this.K) { const v = P1[k]; if (Number.isFinite(v)) { this.g[k] = v; continue; } P1[k] = k in this.g ? this.g[k] : D[k]; if (v !== undefined) Fast21.err(new Error(`${k} = ${v}`), where); } for (const k of this.X) { const v = P1[k]; if (v === undefined) continue; if (Number.isFinite(v)) this.g[k] = v; else P1[k] = this.g[k] || 0; }
  },
  // saves em que a medalha da montanha-russa apagou a carteira: volta a ter o que tinha
  heal(s) {
    if (!s) return 0; const lost = 'cash' in s && !Number.isFinite(s.cash), M = s.mg && s.mg.montanha; if (!lost && (s.fx24 || !M || !M.r || !(s.day >= 9) || !(s.bank > 1e6) || s.cash >= 5531)) return 0; s.cash = lost && Number.isFinite(s.ck) ? s.ck : Math.max(5531, +s.cash || 0); return 1;
  },
};
{
  const f = hud; hud = function () { if (running) Safe24.check('hud'); return f.apply(this, arguments); }; const g = save; save = function () { if (running) { Safe24.check('save'); P1.ck = P1.cash; P1.fx24 = 1; } return g.apply(this, arguments); };
  const e = enter; enter = function (s, m) { Safe24.g = {}; const h = Safe24.heal(s), r = e.call(this, s, m); if (h) { save(); hud(); setTimeout(() => toast(Q(`Your wallet had come undone. It is back: ${eur(P1.cash)}.`, `A tua carteira tinha-se estragado. Já voltou: ${eur(P1.cash)}.`)), 2500); } return r; };
}
