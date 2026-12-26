'use strict';
// ================================================================ v22: fachadas trocadas. A porta e o letreiro passam da face S para a face E
// (a estrada ou a praça ficam desse lado) e o que estava na E passa para a S. As letras nunca ficam ao contrário.
// cada ponto da casa antiga (W x D) tem dois destinos: S = roda a fachada da porta para a direita; E = traz a lateral para a frente
const Flip22 = {
  W: 0, D: 0,
  S(x, y) { return [y, this.W - x]; }, E(x, y) { return [this.D - y, x]; },
  pt(x, y, e) { return e ? this.E(x, y) : this.S(x, y); },
  bx(x, y, w, d) { const e = x + w > this.W + .32 && y + d < this.D + .32, a = this.pt(x, y, e), b = this.pt(x + w, y + d, e); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])]; },
  off(fn) { const o = FL22; FL22 = null; try { return fn(); } finally { FL22 = o; } },
  // troca um edifício já desenhado
  go(k) { const b = BLD[k], [W, D, h, draw] = b, m = b[4]; BLD[k] = [D, W, h, g => { const o = FL22, a = Flip22.W, c = Flip22.D; Flip22.W = W; Flip22.D = D; FL22 = Flip22; try { draw(g); } finally { FL22 = o; Flip22.W = a; Flip22.D = c; } }, m]; const q = DOORS[k]; DOORS[k] = ['E', q[1], ...q.slice(2)]; },
};
{
  const vol = f => function (g, x, y, z, w, d, h, col, o) { if (!FL22) return f.apply(null, arguments); const [X, Y, w1, d1] = FL22.bx(x, y, w, d), r = [...arguments].slice(7); return FL22.off(() => f(g, X, Y, z, w1, d1, h, ...r)); };
  box = vol(box); parapet = (f => function (g, x, y, z, w, d, ...r) { if (!FL22) return f(g, x, y, z, w, d, ...r); const [X, Y, w1, d1] = FL22.bx(x, y, w, d); return FL22.off(() => f(g, X, Y, z, w1, d1, ...r)); })(parapet); acUnit = (f => function (g, x, y, ...r) { if (!FL22) return f(g, x, y, ...r); const [X, Y] = FL22.E(x, y + .7); return FL22.off(() => f(g, X, Y, ...r)); })(acUnit);
  const rnd = f => function (g, x, y, ...r) { if (!FL22) return f(g, x, y, ...r); const [X, Y] = FL22.pt(x, y, x > FL22.W + .32); return FL22.off(() => f(g, X, Y, ...r)); };
  cyl = rnd(cyl); ball = rnd(ball); ell = rnd(ell);
  on = (f => function (g, a, b, c, d, p, fn, k, w) {
    if (!FL22) return f(g, a, b, c, d, p, fn, k, w); const F = FL22, [x, y, z] = w;
    return F.off(() => { if (k === 'T') { const q = F.S(x, y); return onT(g, q[0], q[1], z, g => { g.save(); g.transform(0, -1, 1, 0, 0, 0); fn(g); g.restore(); }); }
      if (k === 'S') { if (y < F.D - .5) { const q = F.S(x, y); return onE(g, q[0], q[1], z, fn); } const q = F.S(x, y); return onE(g, q[0], q[1], z, fn); } const q = F.E(x, y); return onS(g, q[0], q[1], z, fn); });
  })(on);
}
for (const k of ['mcstick', 'inkcorp', 'contentor', 'pub']) Flip22.go(k);
