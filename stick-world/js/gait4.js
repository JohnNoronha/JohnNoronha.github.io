'use strict';
// ---------------------------------------------------------------- andar a sério: o pé no chão recua exatamente o que o corpo avança
const Gait = {
  // chamado por cada boneco desenhado, com a posição no ecrã; mede o que ele andou de facto
  tick(e, p) {
    if (e.gt0 === undefined || now < e.gt0 || now - e.gt0 > .4) { e.gt0 = now; e.gp = p; e.gx = e.x; e.gy = e.y; e.gk = e.gk || 0; e.gu = e.gu || 0; e.gs = e.gs || 0; return; }
    const dt = now - e.gt0; if (dt <= 0) return; const dx = p[0] - e.gp[0], dy = p[1] - e.gp[1], d = hyp(dx, dy), v = hyp(e.x - e.gx, e.y - e.gy) / dt; e.gt0 = now; e.gp = p; e.gx = e.x; e.gy = e.y; if (d > 50) return;
    const go = v > .2 && !e.board && !(e === P1 && G3.on()); e.gk = clamp(e.gk + (go ? 9 : -7) * dt, 0, 1); if (!go) return;
    e.gs += (v - e.gs) * Math.min(1, dt * 10); const f = Math.min(1, dt * 12); e.gc = lerp(e.gc === undefined ? 1 : e.gc, Math.abs(dx) / (d || 1), f); e.gd = lerp(e.gd || 0, dy / (d || 1), f); const pv = d / dt; e.gv = e.gv ? lerp(e.gv, pv, Math.min(1, dt * 9)) : pv; const [A, st] = this.par(e); e.gu = (e.gu + Math.min(d / (e.scale || 1) / (2 * A / st), dt * 2.7)) % 1;
  },
  // cadência natural: mais depressa = passada maior e mais tempo no ar, não pernas a tremer
  par(e) { const k = this.k(e), pv = (e.gv || 60) / (e.scale || 1), cad = lerp(1.7, 2.45, k), cyc = pv / cad, A = Math.min(lerp(9.5, 13, k), cyc * .3); return [A, clamp(2 * A / (cyc || 1), .24, .6), k, cad]; },
  k: e => clamp((e.gs - 1.7) / 3.2, 0, 1),
  knee(H, F) { const dx = F[0] - H[0], dy = F[1] - H[1], d = hyp(dx, dy) || 1, a = 10.4, h = d >= a * 2 ? 0 : Math.sqrt(a * a - d * d / 4); return [(H[0] + F[0]) / 2 + dy / d * h, (H[1] + F[1]) / 2 - dx / d * h]; },
  pose(e) {
    const [A, st, k] = this.par(e), m = e.gk, cx = Math.max(.62, e.gc), cy = e.gd * .3, u = e.gu, th = Math.cos(4 * Math.PI * (u - st / 2)), hip = lerp(-20, lerp(-19.6 - th * .7, -20.2 + th * 1.5, k), m), lean = m * lerp(.8, 5, k) * cx, H = [0, hip];
    const foot = (o, rest) => {
      const q = (u + o) % 1; let s, l = 0, a = 0;
      if (q < st) { const v = q / st; s = lerp(.88, -1.12, v); a = v < .2 ? (v - .2) * 1.6 : v > .6 ? (v - .6) * 1.7 : 0; l = v > .6 ? (v - .6) * 3.5 : 0; }
      else { const v = (q - st) / (1 - st), z = v * v * (3 - 2 * v); s = lerp(-1.12, .88, z) - Math.sin(Math.PI * v) * .16 * k; l = 1.4 * (1 - v) + Math.sin(Math.PI * Math.pow(v, .72)) * lerp(3.4, 11, k); a = lerp(.7, -.32, Math.min(1, v * 1.15)) * lerp(.8, 1.35, k); }
      let F = [lerp(rest, s * A * cx, m), (s * A * cy - l) * m]; const d = hyp(F[0], F[1] - hip), R = 20.7; if (d > R) F = [F[0] * R / d, hip + (F[1] - hip) * R / d]; return [F, a * m];
    };
    const F = [foot(0, -4), foot(.5, 4)], c = Math.cos(2 * Math.PI * (u - st * .1)) * m;
    return { hip, neck: hip - 19, lean, c, k, leg: F.map(f => [H, this.knee(H, f[0]), f[0]]), fa: F.map(f => f[1]) };
  },
  arm(sh, sw, k, m, cx) { const a = sw * lerp(.42, .8, k) - .22 * k * m, b = lerp(.12, lerp(.28, 1.35, k) + sw * .2 * k, m), E = [sh[0] + Math.sin(a) * 7.6, sh[1] + Math.cos(a) * 7.6]; return [sh, E, [E[0] + Math.sin(a + b) * 8, E[1] + Math.cos(a + b) * 8]]; },
};
