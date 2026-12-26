'use strict';
// ================================================================ v23: acertos vários
// mesa de bilhar: quem está encostado a ela, ou carrega nela, joga bilhar e mais nada
const Pool23 = {
  l: ['Play pool', 'Jogar bilhar'],
  tab(x, y, m) { if (scene === City || scene.hide || Deco.on || G3.place) return null; for (const s of scene.statics) if (/^bilh/.test(s.k) && hyp(Math.max(s.x - x, 0, x - s.x1), Math.max(s.y - y, 0, y - s.y1)) < m) return s; return null; },
  act() { return { label: this.l, fn: () => Cue21.menu('pool') }; },
};
{ const f = curAct; curAct = function () { if (!P1.dead && !Sit21.on && Pool23.tab(P1.x, P1.y, .75)) return Pool23.act(); return f(); }; }
{
  const f = Go.pick; Go.pick = function (mx, my, fat = 0) {
    if (scene !== City && !paused && !Sit21.on) { const p = toWorld(mx, my), s0 = iso(...p); for (const z of [.8, .4, 0]) { const [x, y] = unIso(s0[0], s0[1] + z * HZ), s = Pool23.tab(x, y, .02); if (!s) continue; const C = [[s.x + s.w / 2, s.y1 + .4], [s.x1 + .4, s.y + s.d / 2], [s.x + s.w / 2, s.y - .4], [s.x - .4, s.y + s.d / 2]].filter(q => this.free(...q)).sort((a, b) => hyp(a[0] - P1.x, a[1] - P1.y) - hyp(b[0] - P1.x, b[1] - P1.y))[0]; if (C) return { x: C[0], y: C[1], r: .75, ...Pool23.act() }; } }
    return f.call(this, mx, my, fat);
  };
}
// nas pontes tortas, as guardas são a curva e não uma caixa
{ const f = tryMove; tryMove = function (e, dx, dy, r) { const o = scene === City && Br22.M && Br22.M[(e.y | 0) * W + (e.x | 0)], m = f(e, dx, dy, r); if (o && !(e.lift > 60)) Br22.keep(e); return m; }; }
