'use strict';
// ================================================================ paragens de autocarro: abrigo amarelo, sinal alto e lugar pintado na estrada
const busIco = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -.5, -.42, 1, .74, '#ffffff', 0); rr(g, -.4, -.32, .8, .3, '#1f6fd0', 0); rr(g, -.38, .32, .2, .16, '#ffffff', 0); rr(g, .18, .32, .2, .16, '#ffffff', 0); circ(g, -.3, .16, .07, '#1f6fd0', 0); circ(g, .3, .16, .07, '#1f6fd0', 0); g.restore(); };
const stopArt = E => g => {
  const L0 = 3.6, D0 = 1.3, B = (l, d, z, w, e, h, c, o) => E ? box(g, d, L0 - l - w, z, e, w, h, c, o) : box(g, l, d, z, w, e, h, c, o), F = (l, d, z, f) => (E ? onE(g, d, L0 - l, z, f) : onS(g, l, d, z, f));
  B(0, 0, 0, L0, D0, .1, '#b9b3a6'); for (const l of [.1, L0 - .22]) B(l, .06, .1, .12, .12, 2.1, '#33404c');
  F(.25, .1, 2.15, g => { g.globalAlpha = .82; rr(g, 0, 0, 3.05, 1.75, '#bfe6f2', .05); g.globalAlpha = 1; if (!EMIT) { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(.3, 1.7); g.lineTo(1.1, .05); g.lineTo(1.5, .05); g.lineTo(.7, 1.7); g.fill(); } rr(g, 1.95, .2, .85, 1.2, '#fffdf4', .04); if (!EMIT) { rr(g, 1.95, .2, .85, .26, '#1f6fd0', 0); for (let i = 0; i < 4; i++) { line(g, [[2.12, .62 + i * .2], [2.65, .62 + i * .2]], ['#e2402f', '#1f6fd0', '#2f9a5a', '#ffae00'][i], .07); circ(g, 2.12, .62 + i * .2, .05, '#17151a', 0); } } });
  B(.45, .3, .1, .1, .4, .42, '#33404c'); B(2.3, .3, .1, .1, .4, .42, '#33404c'); B(.3, .26, .52, 2.3, .5, .12, '#c8843f'); for (const l of [.1, L0 - .22]) B(l, D0 - .2, .1, .1, .1, 2.1, '#33404c');
  B(-.12, -.1, 2.2, L0 + .24, D0 + .2, .5, '#ffbe1a', { top: '#ffd45c', e: E ? '#ffbe1a' : '#d99a10', s: '#ffbe1a' });
  F(-.12, D0 + .1, 2.7, g => { rr(g, .12, .07, L0, .36, '#17151a'); neon(g, ['BUS STOP', 'PARAGEM'], L0 / 2 + .35, .26, .34, '#ffd23f', 'Play', 2.4); if (!EMIT) busIco(g, .5, .25, .3); });
  // sinal alto, visível por cima das árvores e dos carros
  const pl = L0 + .3; B(pl, D0 - .3, 0, .12, .12, 3.7, '#4a4e57'); F(pl - .5, D0 - .16, 4.75, g => { if (EMIT) { g.fillStyle = '#5fa8ff'; g.shadowColor = '#5fa8ff'; g.shadowBlur = 14; g.fillRect(.04, .04, 1.04, 1.04); g.shadowBlur = 0; } else rr(g, 0, 0, 1.12, 1.12, '#1f6fd0', .09, '#fff'); busIco(g, .56, .56, .82); });
};
const busS = O('bus', 4.2, 1.4, 4.9, stopArt(0), { emit: 1, col: [0, 0, 3.6, .75], stop: [1.7, 1.25], m: 30 }), busE = O('busE', 1.4, 4.2, 4.9, stopArt(1), { emit: 1, col: [0, 0, .75, 3.6], stop: [1.25, 1.9], m: 30 });
const bayS = (x, y) => ({ x0: x - .6, y0: y, x1: x + 4.8, y1: y + 1.5, fn(g) { g.strokeStyle = '#ffd23f'; g.lineWidth = .1; g.setLineDash([.5, .28]); g.strokeRect(x - .4, y + .15, 4.9, 1.3); g.setLineDash([]); g.fillStyle = '#ffd23f'; g.font = '900 1px Play'; g.textAlign = 'center'; g.fillText('BUS', x + 2.05, y + 1.16); } });
const bayE = (x, y) => ({ x0: x, y0: y - 1, x1: x + 1.5, y1: y + 4.6, fn(g) { g.strokeStyle = '#ffd23f'; g.lineWidth = .1; g.setLineDash([.5, .28]); g.strokeRect(x + .15, y - .5, 1.3, 4.9); g.setLineDash([]); g.save(); g.translate(x + 1.16, y + 2); g.rotate(-Math.PI / 2); g.fillStyle = '#ffd23f'; g.font = '900 1px Play'; g.textAlign = 'center'; g.fillText('BUS', 0, 0); g.restore(); } });
// cada paragem antiga muda-se para o passeio mais próximo com estrada à frente
function stops17(add) {
  const old = City.statics.filter(s => s.k === 'bus'); for (let i = City.statics.length; i--;) if (City.statics[i].k === 'bus') City.statics.splice(i, 1); const S0 = City.statics, okT = [SW, PL, CC, G, DT, SD], bad = [], put = [];
  const clear = (x, y, w, d, m = .3) => !S0.some(s => x < s.x + s.w + m && x + w > s.x - m && y < s.y + s.d + m && y + d > s.y - m) && !City.decals.some(q => x < q.x1 && x + w > q.x0 && y < q.y1 && y + d > q.y0);
  const big = S0.filter(s => s.bld), hid = (x, y, z) => big.some(s => { for (let a = .2; a < 14; a += .4) { const Z = z + a * TW / HZ; if (Z > s.h) return 0; if (x + a > s.x && x + a < s.x + s.w && y + a > s.y && y + a < s.y + s.d) return 1; } return 0; });
  for (const o of old) {
    let B = null; const I0 = [0, -2, -4, -6, 2, 4].map(v => islAt(o.x + 1, o.y + .6 + v)).find(v => v); for (let r = 0; r < 40; r += .5) for (let a = 0; a < 6.28; a += r ? .4 / r : 7) for (const E of [0, 1]) {
      const x = Math.round((o.x + Math.cos(a) * r) * 2) / 2, y = Math.round((o.y + Math.sin(a) * r) * 2) / 2, w = E ? 1.4 : 4.2, d = E ? 4.2 : 1.4; let c = r; if (x > 117.5 && x < 123 && y > 48 && y < 58.6 || B && c >= B.c || islAt(x + w / 2, y + d / 2) !== I0) continue; let ok = 1; for (let i = 0; i <= 4 && ok; i++) for (let j = 0; j <= 2; j++) { const t = at(x + (E ? j / 2 * w : i / 4 * w), y + (E ? i / 4 * d : j / 2 * d)); if (!okT.includes(t)) { ok = 0; break; } if (t !== SW) c += .25; } if (!ok || !clear(x, y, w, d)) continue;
      // a estrada tem de passar mesmo à frente, com passeio livre no meio
      let rd = 0; for (let k = .2; k < 2.6 && !rd; k += .2) if ([0, 1.8, 3.6].every(i => at(E ? x + w + k : x + i, E ? y + i : y + d + k) === RD)) rd = k; for (const s of S0) if (s.h > 1.4 && s.w * s.d > .3 && s.x + s.w > x + .3 && s.y + s.d > y + .3 && s.x < x + w + 2.6 && s.y < y + d + 2.6) c += 2.5; if (!rd) c += 60 + ([0, 2, 4].some(i => [1, 2, 3, 4].some(k => at(E ? x + w + k : x + i, E ? y + i : y + d + k) === V)) ? 25 : 0) + ([PL, SW].includes(at(x + 2, y + d + 1)) ? 0 : 6); else if (rd < .55) c += 6; else c += Math.abs(rd - 1) * 1.5; if (B && c >= B.c) continue; const bx = E ? x + w + rd + .1 : x, by = E ? y : y + d + rd + .1;
      // a caixa só se pinta num troço reto: estrada inteira por baixo e lancil direito, com folga nas pontas
      let st = 0; if (rd) { st = 1; for (let i = -4; i <= 7.6 && st; i += .5) { for (let k = 0; k <= 2; k += .4) if (at(E ? bx + k : x + i, E ? y + i : by + k) !== RD) { st = 0; break; } if (at(E ? bx - .8 : x + i, E ? y + i : by - .8) === RD) st = 0; } if (!st) c += 14; if (B && c >= B.c) continue; }
      if (rd && !clear(E ? x + w : x, E ? y : y + d, E ? rd : 3.6, E ? 3.6 : rd, 0) || City.sigs.some(s => bx < s.x1 + 2 && bx + (E ? 1.5 : 4) > s.x0 - 2 && by < s.y1 + 2 && by + (E ? 4 : 1.5) > s.y0 - 2) || put.some(q => hyp(q[0] - x, q[1] - y) < 14) || [[0, 0], [w, 0], [w, d], [0, d], [w / 2, d + .6]].some(q => hid(x + q[0], y + q[1], .5)) || AD.hides(x, y, w, d, 2.6) > .3) continue; B = { c, x, y, E, rd, bx, by, st };
    }
    if (!B) { bad.push(o.x + ',' + o.y); add(o); continue; } add((B.E ? busE : busS)(B.x, B.y)); put.push([B.x, B.y, B.st, B.E]); if (B.st) City.decals.push(B.E ? bayE(B.bx, B.by) : bayS(B.bx, B.by));
  } stops17.log = [bad, put];
}
