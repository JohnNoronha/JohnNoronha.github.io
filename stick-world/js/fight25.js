'use strict';
// ================================================================ v25: combate mais fluido: aproximação ao alvo, golpes que se sentem, rebolar a meio de um murro, avisos claros e finalizações por arma
const Luta25 = {
  im: [], dr: [], qr: 0, foco: 0,
  CORTE: new Set(['faca', 'lapis', 'tesourao', 'sabre', 'pencalibur', 'linha', 'aparo', 'pena', 'espadarte', 'chicote']),
  tipo: k => k === 'punhos' ? 'p' : k === 'borracha' ? 'b' : Luta25.CORTE.has(k) ? 'c' : itemOf(k).gun ? 'g' : 'm',
  treme(n) { if (TCH() && navigator.vibrate && !P1.nofx) try { navigator.vibrate(n); } catch (e) { } },
  // o corpo muda logo de sítio, mas no ecrã desliza até lá
  desliza(e, x, y, d = .13) { const o = e.dz25, k = o ? 1 - o.t / o.d : 0; e.dz25 = { x: x - e.x + (o ? o.x * k * k : 0), y: y - e.y + (o ? o.y * k * k : 0), t: 0, d }; },
  bate(e, from, d, forte) {
    const dx = e.x - from.x, dy = e.y - from.y, l = hyp(dx, dy) || 1, [sx, sy] = scr2(dx / l, dy / l), z = 34 * (e.scale || 1); e.rc25 = 1; e.rs25 = (sx < 0 ? -1 : 1) * (forte ? 1.5 : 1);
    this.im.push({ x: e.x - dx / l * .28, y: e.y - dy / l * .28, z, t: 0, k: forte ? 1.55 : 1, a: rand(3), c: forte ? '#ffae00' : '#fff', p: e === P1 }); if (this.im.length > 14) this.im.shift();
    const c = e === P1 ? '#c8322f' : e.body && e.body[0] === '#' ? e.body : '#2a2438', n = forte ? 10 : 5; for (let i = 0; i < n && this.dr.length < 70; i++) this.dr.push({ x: e.x, y: e.y, z: z / HZ, vx: dx / l * rand(1, 5) + rand(-1.4, 1.4), vy: dy / l * rand(1, 5) + rand(-1.4, 1.4), vz: rand(1.5, 5.5), r: rand(1.4, forte ? 4.6 : 3.2), c, t: 0 });
  },
  // o alvo à frente mais perto: o golpe vira-se um pouco e dá o passo que falta
  alvo(a, R) { let b = null, s = 1e9; for (const o of ents) { if (o.ko || o.k !== 'xb' && !Cb.foe(o)) continue; const dx = o.x - P1.x, dy = o.y - P1.y, d = hyp(dx, dy); if (d > R || d < .05) continue; const c = Math.cos(Math.atan2(dy, dx) - a); if (c < .42) continue; const v = d + (1 - c) * 2.4; if (v < s) { s = v; b = o; } } return b; },
  tick(dt) {
    for (const e of [P1, ...ents]) { if (e.rc25 > 0) e.rc25 = Math.max(0, e.rc25 - dt * 5.5); if (e.dz25 && (e.dz25.t += dt) >= e.dz25.d) e.dz25 = null; }
    this.im = this.im.filter(q => (q.t += dt * 5) < 1); this.dr = this.dr.filter(q => { q.t += dt; q.vz -= dt * 15; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.z <= 0) { if (q.r > 2.6 && splats.length < 50) splats.push({ x: q.x, y: q.y, r: q.r, s: rand(100) | 0, t: 18, sc: scene }); return false; } return q.t < 1.6; });
    if (this.qr && now >= this.qr) { this.qr = 0; G3.dodge(); }
    // não atacam todos ao mesmo tempo: dois preparam o golpe, os outros esperam a vez
    let n = 0; for (const e of ents) if (e.pr25 && e.hitT > 0 && e.hitO === P1 && !e.ko) n++; for (const e of ents) if (e.hitT > 0 && e.hitO === P1 && !e.ko) { if (e.pr25) continue; if (n < 2) { e.pr25 = e.hitT; n++; } else { e.hitT = 0; e.cd = rand(.35, .8); } } else if (e.pr25) e.pr25 = 0;
    const f = !P1.nofx && (G3.slow > .06 || Cb.fin) ? 1 : 0; this.foco += (f - this.foco) * Math.min(1, dt * (f ? 16 : 7)); if (Sense25.d) { if (!this.el) { this.el = document.createElement('i'); this.el.className = 'sf'; Sense25.d.append(this.el); } const v = this.foco < .02 ? '0' : this.foco.toFixed(2); if (v !== this.ov) { this.ov = v; this.el.style.opacity = v; this.el.style.visibility = v === '0' ? 'hidden' : 'visible'; } }
  },
  // ---- finalizações por arma
  acaba(e, k) {
    const t = this.tipo(P1.wpn), a = Math.atan2(e.y - P1.y, e.x - P1.x); P1.dir = a; P1.f = scrF(e.x - P1.x, e.y - P1.y); P1.inv0 = 1.1; P1.cd = .7; P1.atk = 1; e.stun = 3; G3.slow = .4; e.x25 = { k: t, t: now, a, s: P1.f }; e.vx23 = 1;
    if (t === 'c') { pop(e.x, e.y, L(pick([['SNIP!', 'ZÁS!'], ['CUT OUT!', 'RECORTADO!'], ['TWO COPIES!', 'DUAS METADES!']])), '#ffae00', 104); Snd.noise(.16, .8, 5200); Snd.tone(1900, .16, 'triangle', .3, 420); Cb.arcs.push({ x: P1.x, y: P1.y, a, r: 2.1, t: 0, h: 1, c: '#fff', s: 1 }); }
    else { pop(e.x, e.y, L(pick([['HOME RUN!', 'HOME RUN!'], ['OUT OF THE PAGE!', 'FORA DA FOLHA!'], ['SEE YOU!', 'ATÉ LOGO!']])), '#ffae00', 104); Snd.noise(.2, 1, 380); Snd.tone(150, .25, 'square', .3, 60); Snd.tone(500, .9, 'sine', .22, 2300, .08); setTimeout(() => { Snd.tone(2100, .3, 'sine', .22, 2600); }, 900); }
    shake = 11; G3.freeze = .1; this.bate(e, P1, 1, 1); this.treme([20, 30, 50]); e.hp = 1; hurt(e, 5, P1); e.koT = Math.min(e.koT || 1.6, t === 'c' ? 1.1 : 1.6); P1.hp = Math.min(maxHp(), P1.hp + 9); pop(P1.x, P1.y, '+9', '#8df0a0', 40); Cb.add('fin', 34); G3.fightT = 6; hud();
  },
  // desenho do corpo: desliza, encolhe-se com o golpe, prepara o ataque
  corpo(g, e, p) {
    const X = e.x25; if (X && e.ko) {
      const u = (now - X.t) / (X.k === 'c' ? 1.05 : 1.5); if (u > 1) return; const q = { ...e, ko: 0, x25: null, vx23: 0, rc25: 0, dz25: null, mv: 0, stun: 1, mood: 'surprised' }; g.save();
      if (X.k === 'c') { const k = Math.max(0, u - .16) / .84; for (const s of [-1, 1]) { g.save(); g.globalAlpha *= 1 - k * k; g.translate(s * (3 + k * 15), s < 0 ? -k * 5 : k * 3 + k * k * 8); g.rotate(s * k * .35); g.beginPath(); if (s < 0) { g.moveTo(-60, -110); g.lineTo(60, -110); g.lineTo(60, -42); g.lineTo(-60, -20); } else { g.moveTo(-60, -20); g.lineTo(60, -42); g.lineTo(60, 30); g.lineTo(-60, 30); } g.closePath(); g.clip(); p(g, q); g.restore(); } if (u < .3) { g.strokeStyle = '#fff'; g.lineWidth = 5 * (1 - u / .3); g.beginPath(); g.moveTo(-46, -15); g.lineTo(46, -47); g.stroke(); } }
      else { const [sx, sy] = scr2(Math.cos(X.a), Math.sin(X.a)).map(v => v / 45), k = u * u * .3 + u * .7, s = Math.max(.04, 1 - k * .96), x = (sx < 0 ? -1 : 1) * (120 + Math.abs(sx) * 160) * k, y = -330 * k + sy * 40 * k; if (u < .86) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3 * s + 1; for (const o of [-9, 0, 9]) { g.beginPath(); g.moveTo(x * .86 + o, y * .86 - 24); g.lineTo(x * .6 + o * 1.4, y * .6 - 24); g.stroke(); } g.translate(x, y - 24); g.scale(s, s); g.rotate(u * 17 * (sx < 0 ? -1 : 1)); g.translate(0, 24); p(g, q); } else { const v = (u - .86) / .14, r = 20 * Math.sin(v * Math.PI); g.translate(x, y - 24); g.rotate(v * 1.2); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .7854, q = i % 2 ? r * .22 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); } }
      g.restore(); return;
    }
    const D = e.dz25, r = e.rc25 || 0, W = e.pr25 && e.hitT > 0 ? Math.min(1, (e.pr25 - e.hitT) / .16) : 0; if (!D && !r && !W || e.ko) return p(g, e); g.save(); if (D) { const k = 1 - D.t / D.d, [x, y] = this.pt(D.x * k * k, D.y * k * k); g.translate(x, y); } if (r) { const s = Math.sin(r * 1.5708); g.transform(1, 0, -.34 * s * (e.rs25 || 1), 1, 0, 0); g.scale(1 + .1 * s, 1 - .1 * s); } else if (W) { g.transform(1, 0, (e.f || 1) * .16 * W, 1, 0, 0); g.scale(1 + .04 * W, 1 - .05 * W); } p(g, e); g.restore();
  },
  pt: (x, y) => [(x * IA - y * IB) * TW, (x * IB + y * IA) * TH],
  fx(g) {
    for (const q of this.dr) { const p = iso(q.x, q.y, q.z); g.fillStyle = q.c; g.beginPath(); g.ellipse(p[0], p[1], q.r, q.r * .85, 0, 0, 7); g.fill(); }
    // estrela no sítio onde o golpe acerta
    for (const q of this.im) { const p = iso(q.x, q.y), u = q.t, R = (13 + 17 * Math.sqrt(u)) * q.k, x = p[0], y = p[1] - q.z; g.save(); g.translate(x, y); g.rotate(q.a); g.globalAlpha = u < .55 ? 1 : (1 - u) / .45; for (const [k, c] of [[1.22, INK], [1, q.p ? '#ff5a4a' : q.c], [.55, '#fff6d0']]) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, r = R * k * (i % 2 ? .46 : 1 + (i % 4 ? .22 : 0)) * (1 - u * .35); g.lineTo(Math.cos(a) * r, Math.sin(a) * r * .86); } g.closePath(); g.fill(); } g.strokeStyle = '#fff'; g.lineWidth = 2.2; for (let i = 0; i < 6; i++) { const a = i * 1.047 + .4, r0 = R * (1.35 + u * .6); g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * (r0 + 8 * (1 - u) * q.k), Math.sin(a) * (r0 + 8 * (1 - u) * q.k)); g.stroke(); } g.restore(); }
    // aro que se fecha: quando toca no "!", é a altura de responder
    for (const e of ents) if (e.pr25 && e.hitT > 0 && !e.ko && hyp(e.x - P1.x, e.y - P1.y) < 2.6) { const p = iso(e.x, e.y), h = 62 * (e.scale || 1), az = e.hitT < .26, r = 12.5 + Math.max(0, e.hitT - .13) * 62; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(p[0], p[1] - h - 18, r, 0, 7); g.stroke(); g.strokeStyle = az ? '#5ff0d8' : '#ff8a2e'; g.lineWidth = 2.6; g.stroke(); }
  }
};
{
  const m = G3.melee; G3.melee = function (a, w) {
    const T = Luta25.tipo(P1.wpn), R = w.rg + (Cb.flyT > now ? 1.7 : 1.15), o = Luta25.alvo(a, R), x = P1.x, y = P1.y, n0 = this.combo; if (o) { a = Math.atan2(o.y - P1.y, o.x - P1.x); P1.dir = a; const d = hyp(o.x - P1.x, o.y - P1.y), go = clamp(d - Math.min(1, w.rg * .7), 0, 1.1); for (let i = 0; i < 4; i++) tryMove(P1, Math.cos(a) * go / 4, Math.sin(a) * go / 4); }
    const heavy = n0 % 4 === 3; m.call(this, a, w); if (hyp(P1.x - x, P1.y - y) > .1) Luta25.desliza(P1, x, y, .1);
    if (this.combo > n0) { const k = Math.min(6, this.combo); if (T === 'c') { Snd.noise(.07, .5, 4600); Snd.tone(900 + k * 90, .07, 'triangle', .16, 500); } else if (T === 'm') Snd.tone(210 - k * 8, .1, 'square', .2, 70); else Snd.tone(150 + k * 16, .08, 'sine', .3, 60); Luta25.treme(heavy ? 38 : 14); }
    if (heavy && T !== 'p') for (let i = 1; i < 4; i++) Cb.arcs.push({ x: P1.x, y: P1.y, a: a + i * 1.5708, r: w.rg + .45, t: -.1 * i, h: 1, c: T === 'c' ? '#fff' : '#ffae00', s: 1 }); if (heavy && T === 'm' && this.combo > n0) waves.push({ x: P1.x + Math.cos(a), y: P1.y + Math.sin(a), t: .35 });
  };
  const s = Cb.shove; Cb.shove = function (e, ...r) { const x = e.x, y = e.y; s.call(this, e, ...r); if (hyp(e.x - x, e.y - y) > .06) Luta25.desliza(e, x, y, .16); };
  const h = hurt; hurt = function (t, d, from) { const v = t.hp, was = t.ko; h(t, d, from); if (!from || was || !(t.hp < v) || t.x25) return; Luta25.bate(t, from, d, t === P1 ? d > 14 : d > 34 || G3.combo % 4 === 3 && from === P1); if (t === P1) Luta25.treme(45); };
  // rebolar interrompe qualquer golpe; se carregares um nadinha cedo demais, conta na mesma
  const r = G3.dodge; G3.dodge = function () { const w = (this.dcd || 0) - now, D = P1.dashT; if (w > 0 && w < .34 && !P1.dead && !paused) { Luta25.qr = this.dcd + .01; return; } r.call(this); if (P1.dashT > 0 && P1.dashT !== D) { P1.cd = 0; if (/^c23/.test(P1.pose || '')) P1.pose = 0; } };
  const f = Cb.finish; Cb.finish = function (e) { const t = Luta25.tipo(P1.wpn); if (t === 'c' || t === 'm') return Luta25.acaba(e, t); this.fk = t === 'b' ? 0 : this.fk === 2 ? 2 : 1; f.call(this, e); Luta25.treme([20, 30, 50]); };
  const q = Cb.sinal; Cb.sinal = function () { return q.call(this) || (G3.crit > now && this.can() && this.near(() => 1, 3) ? 'a' : ''); };
  const u = G3.update; G3.update = function (dt) { u.call(this, dt); Luta25.tick(dt); };
  const p = person; person = function (g, e) { Luta25.corpo(g, e, p); };
  const x = fx3; fx3 = function (g, t, pp, inV) { x(g, t, pp, inV); Luta25.fx(g); };
}
