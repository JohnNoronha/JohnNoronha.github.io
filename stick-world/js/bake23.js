'use strict';
// ================================================================ v23: desenhos já feitos, para o telemóvel não ter de os desenhar enquanto se anda
// no site há uma pasta bake/ com a cidade desenhada (tools/bake.js); se não houver, tudo se desenha ao vivo como antes
const Bake = {
  ix: null, pk: [], wait: new Set(), left: 0,
  async load() {
    if (this.on || !window.SITE || !TCH() || !window.createImageBitmap) return; this.on = 1; this.left = 1;
    try { const r = await fetch('bake/index.json?v=' + (window.VER || '')); if (!r.ok) throw 0; const j = await r.json(); this.ix = j.k; this.left = j.p.length; await Promise.all(j.p.map(async (n, i) => { try { const q = await fetch('bake/' + n); if (q.ok) this.pk[i] = await q.blob(); } catch (e) { } this.left--; })); } catch (e) { } this.left = 0;
  },
  has(k) { const q = this.ix && IA === 1 && IB === 1 && this.ix[k]; return !!(q && this.pk[q[0]] && (LANG === 'en' || !q[7])); },
  get(k) {
    if (this.wait.has(k)) return; this.wait.add(k); const [p, o, n, l, t, w, h] = this.ix[k], g = k[0] === 'G', id = g ? +k.slice(2) : k, M = g ? chunks : SPR;
    createImageBitmap(this.pk[p].slice(o, o + n, 'image/webp')).then(c => { this.wait.delete(k); if (M.has(id)) return c.close(); M.set(id, { c, l, t, w, h, f: frame, bk: 1 }); }).catch(() => { this.wait.delete(k); delete this.ix[k]; });
  },
  none: { empty: true },
};
{ const f = Fast21.lazy; Fast21.lazy = function (s, e) { const k = (e ? 'E|' : 'N|') + s.k; if (!SPR.has(k) && scene === City && Bake.has(k)) { Bake.get(k); if (!e) s.al = .05; return null; } return f.call(this, s, e); }; }
{ const f = Fast21.make; Fast21.make = function (q) { const k = q.ch ? 'G|' + (q.ch[0] * 100 + q.ch[1]) : (q.e ? 'E|' : 'N|') + q.s.k; if (Bake.has(k)) { if (!(q.ch ? chunks.has(+k.slice(2)) : SPR.has(k))) Bake.get(k); return 1; } f.call(this, q); }; }
{ const f = groundChunk; groundChunk = function (cx, cy) { const id = cx * 100 + cy; if (!chunks.has(id) && Bake.has('G|' + id)) { Bake.get('G|' + id); return Bake.none; } return f(cx, cy); }; }
Fast21.free = c => { if (!c) return; if (c.close) c.close(); else { c.width = 0; c.height = 0; } };
setTimeout(() => Bake.load(), 300); addEventListener('touchstart', () => Bake.load(), { once: true, passive: true });
