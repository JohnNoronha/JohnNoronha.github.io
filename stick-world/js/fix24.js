'use strict';
// ================================================================ v24: quem está sentado, está mesmo no assento
const Seat24 = {
  // assento mais perto de quem está sentado e o sítio certo nele: virado para onde o móvel está virado, à altura do assento, atrás das costas se elas estiverem à frente
  fit(r, n) {
    let S = null, bd = .75; for (const s of r.statics) { const q = Sit21.of(s); if (!q || q.t === 'bed') continue; const d = hyp(Math.max(s.x - n.x, 0, n.x - s.x - s.w), Math.max(s.y - n.y, 0, n.y - s.y - s.d)) + hyp(n.x - s.x - s.w / 2, n.y - s.y - s.d / 2) * .1; if (d < bd) { bd = d; S = s; } }
    if (!S) return; if (/^st#/.test(S.k)) { n.x = S.x + S.w / 2; n.y = S.y + S.d / 2 + .02; n.lift = 6; return; }
    const q = Sit21.of(S), D = [[0, 1], [1, 0], [0, -1], [-1, 0]][q.f], side = q.f % 2, cx = S.x + S.w / 2, cy = S.y + S.d / 2, W1 = side ? S.d : S.w, e = (side ? S.w : S.d) / 2 - .3, u = clamp(side ? n.y - cy : n.x - cx, -Math.max(0, W1 / 2 - .6), Math.max(0, W1 / 2 - .6));
    n.x = cx + D[0] * e + (side ? 0 : u); n.y = cy + D[1] * e + (side ? u : 0); n.lift = q.l; n.bk21 = q.f > 1 && S.h > 1 ? 1 : 0; n.f = q.f === 0 || q.f === 3 ? -1 : 1; n.still = 1; n.hx = n.x; n.hy = n.y;
  },
  room(r) { if (r && !r.st24 && r.npcs && r.id !== 'igreja') { r.st24 = 1; for (const n of r.npcs) if (n.pose === 'sit' && !n.lift) this.fit(r, n); } return r; },
};
{ const f = dress; dress = function (id, r) { const q = f(id, r); if (!q.id) q.id = id; return Seat24.room(q); }; }
