'use strict';
// ================================================================ v24: o mapa mostra os prédios como são na cidade. Cada um é o seu próprio desenho, em pequeno, no sítio certo
const Map24 = {
  U: Math.SQRT1_2 / TW, lo: new Map(), hi: new Map(), lg: '', fim: 0, VIVO: /^(wheel|coast|caro|drop|mill|flag|bigtop)/,
  // objetos grandes que não são prédios com nome (bombas, garagens, castelo, barracas) também entram
  vale(q) { if (q.soft || q.solid === false || q.w * q.d < 3.2 || q.h < 1.2 || /^(hedge|mur24|brg|br22|bus)/.test(q.k)) return false; if (q.mx === null || q.mx === undefined) q.mx = 'caixa'; return true; },
  faz(q, sc) { const k = 'N|' + q.k, v = SPR.get(k), s0 = SS; SPR.delete(k); SS = sc; try { return sprite(q); } catch (e) { return { bad: 1 }; } finally { SS = s0; SPR.delete(k); if (v) SPR.set(k, v); } },
  // quem ainda não tem desenho fica com a maquete antiga até haver tempo para o fazer (poucos milésimos por imagem)
  get(q, k) {
    if (this.lg !== LANG) { this.lg = LANG; this.lo.clear(); this.hi.clear(); } const T = document.body.classList.contains('touch'), A = T ? .45 : .8, t = performance.now(); let s = this.lo.get(q.k);
    if (!s) { if (this.fr !== Atlas.tm) { this.fr = Atlas.tm; this.fim = t + 9; } if (t > this.fim) { this.falta = 1; return null; } s = this.faz(q, A); this.lo.set(q.k, s); }
    if (k > A * 1.35 && !s.bad) { const h = this.hi.get(q.k); if (h) { h.u = Atlas.tm; return h; } if (this.fr !== Atlas.tm) { this.fr = Atlas.tm; this.fim = t + 9; } if (t < this.fim) { if (this.hi.size > (T ? 10 : 22)) { let o = null; for (const [n, v] of this.hi) if (!o || v.u < o[1].u) o = [n, v]; Fast21.free(o[1].c); this.hi.delete(o[0]); } const n = this.faz(q, T ? 1.1 : 1.7); if (!n.bad) { n.u = Atlas.tm; this.hi.set(q.k, n); return n; } } else this.falta = 1; }
    return s.bad ? null : s;
  },
  draw(A, g, q, z) {
    const k = z * this.U, c = A.pj(q.x + q.w / 2, q.y + q.d / 2), m = [(q.w - q.d) / 2 * TW, (q.w + q.d) / 2 * TH], X = c[0] - m[0] * k, Y = c[1] - m[1] * k, a = X - q.d * TW * k, b = X + q.w * TW * k; if (b < -20 || a > A.w + 20 || Y + (q.w + q.d) * TH * k < -20 || Y - q.h * HZ * k > A.h + 20) return 1;
    const s = this.get(q, k * A.dpr); if (!s) return 0; g.fillStyle = 'rgba(16,24,30,.2)'; const o = Math.min(q.h, 9) * .26 * z, l = [[q.x, q.y], [q.x1, q.y], [q.x1, q.y1], [q.x, q.y1]].map(p => A.pj(...p)); g.beginPath(); l.forEach(p => g.lineTo(p[0] + o * .9, p[1] + o * .2)); g.fill();
    g.imageSmoothingQuality = 'high'; g.drawImage(s.c, X + s.l * k, Y + s.t * k, s.w * k, s.h * k); if (q.live && this.VIVO.test(q.k) && z > 3) { g.save(); g.translate(X, Y); g.scale(k, k); try { q.live(g, A.tm); } catch (e) { } g.restore(); } return 1;
  },
};
// enquanto faltarem desenhos, o mapa volta a pintar logo a seguir
{ const f = Atlas.draw; Atlas.draw = function () { Map24.falta = 0; f.call(this); if (Map24.falta) this.dirty = 1; }; }
