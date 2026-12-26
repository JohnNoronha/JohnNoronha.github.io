'use strict';
// ================================================================ v25: o que se sente no ecrã: pouca energia, pouca vida, e etiquetas com o tempo que falta
// Só visual: fica por baixo dos botões, desliga-se nas Definições e desaparece assim que os valores sobem.
const Sense25 = {
  e: 0, h: 0, bl: 3, t: 0, tr: 1,
  init() {
    const d = this.d = document.createElement('div'); d.id = 'sense'; d.innerHTML = '<i class="se"></i><i class="sh"></i><i class="sb"></i><i class="lt"></i><i class="lb"></i>'; $('#game').after(d); [this.E, this.Hh, this.B, this.L1, this.L2] = d.children;
    const c = document.createElement('canvas'); c.width = 480; c.height = 270; this.blot(c.getContext('2d'), 480, 270); this.Hh.style.backgroundImage = `url(${c.toDataURL()})`;
    const f = this.f = document.createElement('div'); f.id = 'fx25'; $('#hud').append(f);
  },
  // manchas de tinta vermelha a entrar pelos cantos
  blot(g, w, h) {
    const V = g.createRadialGradient(w / 2, h / 2, h * .48, w / 2, h / 2, w * .62); V.addColorStop(0, 'rgba(190,20,30,0)'); V.addColorStop(1, 'rgba(170,14,26,.55)'); g.fillStyle = V; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(176,18,30,.86)';
    for (const [X, Y, sx, sy, s0] of [[0, 0, 1, 1, 3], [w, 0, -1, 1, 8], [0, h, 1, -1, 14], [w, h, -1, -1, 21]]) { g.beginPath(); g.moveTo(X, Y); for (let i = 0; i <= 26; i++) { const a = i / 26 * 1.5708, r = 34 + hash(i >> 1, s0) * 34 + (i % 2 ? 9 : -5); g.lineTo(X + sx * Math.cos(a) * r * 1.5, Y + sy * Math.sin(a) * r); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = g.fillStyle; g.stroke(); g.fill(); for (let i = 0; i < 9; i++) { const a = hash(i, s0 + 2) * 1.57, r = 74 + hash(i, s0 + 5) * 44; g.beginPath(); g.arc(X + sx * Math.cos(a) * r * 1.5, Y + sy * Math.sin(a) * r, 1.5 + hash(i, s0 + 9) * 4.5, 0, 7); g.fill(); } }
  },
  off: () => !!P1.nofx,
  tick(dt) {
    if (!this.d) this.init(); if ((this.t += dt) < .05) return; dt = this.t; this.t = 0; const on = running && !P1.dead && !this.off() && !G3.place, k = Math.min(1, dt * 2.2), e = on ? clamp((22 - P1.en) / 22, 0, 1) : 0, h = on ? clamp((.36 - P1.hp / maxHp()) / .3, 0, 1) : 0;
    this.e += (e - this.e) * k; this.h += (h - this.h) * k; if (this.e < .004) this.e = 0; if (this.h < .004) this.h = 0; const S = (q, v) => { v = v.toFixed(2); if (q.v25 !== v) { q.v25 = v; q.style.opacity = v; q.style.visibility = v > 0 ? 'visible' : 'hidden'; } };
    S(this.E, this.e * .85); const u = now * (1.1 + this.h * .5) % 1, bt = Math.max(Math.exp(-u * 9), .75 * Math.exp(-Math.abs(u - .24) * 14)); S(this.Hh, this.h * (.5 + .45 * bt)); S(this.B, this.h * .5);
    // pálpebras: pesam de vez em quando, sem nunca fechar de todo
    let z = 0; if (this.e > .25 && !paused && !UI.open) { this.bl -= dt; if (this.bl < 0) { const p = -this.bl / 1.1; z = Math.sin(Math.min(1, p) * Math.PI) * (.2 + this.e * .24); if (p >= 1) this.bl = rand(5, 9) - this.e * 2.5; } } if (z !== this.z) { this.z = z; const v = (z * 50).toFixed(1); this.L1.style.transform = `translateY(${v - 100}%)`; this.L2.style.transform = `translateY(${100 - v}%)`; }
    this.ficha();
  },
  // etiquetas: que efeito é este e quanto falta
  ficha() {
    const l = []; if (running && !P1.dead && !G3.place) { if (Vice.on) l.push([Vice.on, L(ITEMS[Vice.on].n), Vice.t, 60, '#c9a0ff']); else if (Vice.crash > 0) l.push(['ress', L(this.k0 === 'alc' ? ['Hangover', 'Ressaca'] : ['Wearing off', 'A passar']), Vice.crash, 20, '#b9bac0']); if (P1.alc >= 12) l.push(['pint', L(P1.alc > 40 ? ['Drunk', 'Com os copos'] : ['Tipsy', 'Com alegria']), (P1.alc - 12) / .22, 400, '#ffd23f']); if (P1.en < 20) l.push(['sono', L(['Exhausted: sleep or eat', 'Sem energia: dorme ou come']), 0, 0, '#ffae00']); if (P1.hp < maxHp() * .33) l.push(['vida', L(['Badly hurt: eat or heal', 'Com pouca vida: come ou cura-te']), 0, 0, '#ff5a4a']); }
    const s = l.map(q => q[0] + q[1]).join('|'); if (s !== this.s) { this.s = s; this.f.replaceChildren(...l.map(([k, n, , m, c]) => { const e = el('div', 'fxc'); e.style.setProperty('--c', c); e.append(this.icone(k), el('span', '', n)); if (m) e.append(el('b')); return e; })); }
    l.forEach(([, , t, m], i) => { if (!m) return; const b = this.f.children[i].lastChild, v = t > 90 ? Math.ceil(t / 60) + ' min' : Math.ceil(t) + ' s'; if (b.textContent !== v) b.textContent = v; }); if (l.length) { const g = $('#goal'), r = g.offsetParent !== null || getComputedStyle(g).position === 'fixed' ? g.getBoundingClientRect() : null, y = Math.round(r && r.height ? r.bottom + 6 : $('#stats').getBoundingClientRect().bottom + 6); if (y !== this.y) { this.y = y; this.f.style.top = y + 'px'; } }
  },
  icone(k) {
    if (ITEMS[k]) return icnItem(k); const c = el('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.scale(2, 2); g.lineJoin = g.lineCap = 'round'; g.lineWidth = 2.6; g.strokeStyle = '#17151a'; if (k === 'pint') { ICN.pint(g); return c; } if (k === 'vida') { ICN.heart(g); return c; }
    g.fillStyle = k === 'sono' ? '#ffcf5a' : '#c9d3c0'; g.beginPath(); g.arc(24, 26, 17, 0, 7); g.fill(); g.stroke(); if (k === 'sono') { for (const x of [17, 31]) { g.beginPath(); g.arc(x, 23, 4, .2, 2.94); g.stroke(); } g.beginPath(); g.ellipse(24, 34, 3.6, 4.6, 0, 0, 7); g.fillStyle = '#5a2a20'; g.fill(); g.stroke(); g.strokeStyle = '#9fc4ff'; g.beginPath(); g.moveTo(35, 5); g.lineTo(43, 5); g.lineTo(35, 13); g.lineTo(43, 13); g.stroke(); } else { for (const x of [17, 31]) { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * .75, r = i * .33; g.lineTo(x + Math.cos(a) * r, 23 + Math.sin(a) * r); } g.stroke(); } g.beginPath(); g.moveTo(15, 35); g.quadraticCurveTo(18, 31, 21, 35); g.quadraticCurveTo(24, 39, 27, 35); g.quadraticCurveTo(30, 31, 33, 35); g.stroke(); } return c;
  },
  // dormir cura tudo: a ressaca, a bebida e as tintas
  limpa() { Vice.on = null; Vice.t = 0; Vice.crash = 0; P1.alc = 0; Beer21.clear(); }
};
{ const f = G2.time; G2.time = function (m, z) { const r = f.call(this, m, z); if (z && m >= 120) Sense25.limpa(); return r; }; }
{ const f = Vice.tick; Vice.tick = function (dt) {
  if (Vice.crash > 20) { Vice.crash = 20; Sense25.k0 = 'alc'; } else if (!(Vice.crash > 0)) Sense25.k0 = ''; f.call(this, dt); if (Vice.crash > 20 && Sense25.k0 !== 'alc') Vice.crash = 14;
  if (Sense25.off() && (Vice.f || Beer21.on)) { Beer21.on = 0; Vice.f = null; const c = $('#game'); c.style.filter = c.style.transform = ''; } Sense25.tick(dt); }; }
// ecrã inteiro no computador: um botão ao pé dos outros, que também serve para sair
if (Screen.can()) {
  const b = el('button', 'tool'), I = ['M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'], set = () => { const f = !!document.fullscreenElement; b.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${I[+f]}"/></svg>`; b.title = L(f ? ['Leave full screen', 'Sair do ecrã inteiro'] : ['Full screen', 'Ecrã inteiro']); b.setAttribute('aria-label', b.title); };
  b.id = 'bFs'; b.type = 'button'; b.addEventListener('click', () => { b.blur(); if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }); }); b.addEventListener('pointerenter', set); document.addEventListener('fullscreenchange', set); set(); $('#tools').append(b);
}
