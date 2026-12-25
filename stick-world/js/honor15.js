'use strict';
// ================================================================ reputação: uma linha com um lado mau (vermelho) e um lado bom (verde)
Rep.T = [[-101, ['Public menace', 'Perigo público'], '#ff3b2f'], [-80, ['Feared', 'Temível'], '#ff5a4a'], [-50, ['Bad news', 'Má companhia'], '#ff8f7a'], [-20, ['Unknown', 'Gente anónima'], '#d5d6d8'], [20, ['Good sort', 'Boa pessoa'], '#b6e58a'], [50, ['Respected', 'Respeitável'], '#6fdc8c'], [80, ['Local legend', 'Lenda da terra'], '#2fe58a']];
const Honor = {
  t: 0, x: null,
  pos: v => (clamp(v, -100, 100) + 100) / 2,
  // a linha: riscos nas mudanças de nível, marcador em forma de gota
  line(v, big) {
    const w = el('div', 'hn' + (big ? ' big' : '')), u = el('u'), f = el('i', v < 0 ? 'hbad' : 'hgood'), p = this.pos(v); f.style.left = Math.min(50, p) + '%'; f.style.width = Math.abs(p - 50) + '%'; u.append(f);
    for (const q of [-80, -50, -20, 20, 50, 80]) { const s = el('s'); s.style.left = this.pos(q) + '%'; u.append(s); } u.append(el('s', 'mid')); const m = el('em'); m.style.left = p + '%'; m.style.setProperty('--c', Rep.T[Rep.i(v)][2]); u.append(m);
    w.append(this.mark(0), u, this.mark(1)); w.setAttribute('role', 'img'); w.setAttribute('aria-label', L(Rep.T[Rep.i(v)][1]) + ' ' + Math.round(v)); return w;
  },
  // nas pontas: chifres à esquerda, auréola à direita
  mark(good) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', good ? 'g' : 'b'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = good ? '<ellipse cx="12" cy="4.200" rx="6.500" ry="2.300" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15" r="7" fill="currentColor"/><path d="M8.800 15.500q3.200 3.600 6.400 0" stroke="#101112" stroke-width="1.700" fill="none" stroke-linecap="round"/><circle cx="9.600" cy="13" r="1.200" fill="#101112"/><circle cx="14.400" cy="13" r="1.200" fill="#101112"/>' : '<path d="M5.500 10C3 7.500 3 4 4.200 1.800 5.500 5 8 6.500 10 7.800zM18.500 10C21 7.500 21 4 19.800 1.800 18.500 5 16 6.500 14 7.800z" fill="currentColor"/><circle cx="12" cy="15" r="7" fill="currentColor"/><path d="M8.600 18q3.400-2.600 6.800 0" stroke="#101112" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M7.800 11.800l3 1.600M16.200 11.800l-3 1.600" stroke="#101112" stroke-width="1.700" stroke-linecap="round"/>'; return s; },
  hud() { const v = Rep.v, k = Math.round(v * 2) + LANG; if (this.k === k) return; this.k = k; const T = Rep.tier(), r = $('#rep'), h = el('span', '', T[1]); h.style.color = T[2]; r.replaceChildren(h, this.line(v)); r.title = L(['Your reputation', 'A tua reputação']); },
  // sempre que muda, a linha aparece em grande e o marcador desliza
  pop(from, to) {
    const h = $('#honor'), d = Math.round((to - from) * 10) / 10; if (!d) return; const a = h.hidden || !this.o ? from : this.o.a; clearTimeout(this.tm); this.o = { a }; const T = Rep.T[Rep.i(to)], tot = Math.round((to - a) * 10) / 10, top = el('div', 'hnt'), n = el('b', '', T[1]), c = el('span', tot < 0 ? 'hbad' : 'hgood', (tot > 0 ? '+' : '−') + Math.abs(tot)); n.style.color = T[2]; top.append(n, c); const l = this.line(from, 1); h.replaceChildren(top, l); if (Rep.i(a) !== Rep.i(to)) { const s = Rep.gist() || L(['Normal prices again', 'Preços normais outra vez']); h.append(el('p', '', s)); } h.hidden = false; h.classList.remove('out');
    requestAnimationFrame(() => requestAnimationFrame(() => { const p = this.pos(to), f = l.querySelector('i'), m = l.querySelector('em'); f.className = to < 0 ? 'hbad' : 'hgood'; f.style.left = Math.min(50, p) + '%'; f.style.width = Math.abs(p - 50) + '%'; m.style.left = p + '%'; m.style.setProperty('--c', T[2]); l.classList.add(d > 0 ? 'up' : 'dn'); }));
    this.tm = setTimeout(() => { h.classList.add('out'); this.tm = setTimeout(() => { h.hidden = true; this.o = null; }, 350); }, 3000);
  },
  GIVES: [
    [['Shops charge you up to 25% more. People run away. Taxis cost almost double.', 'As lojas cobram-te até mais 25%. As pessoas fogem. O táxi custa quase o dobro.']],
    [['People hide when you walk by. Taxis cost almost double.', 'As pessoas escondem-se quando passas. O táxi custa quase o dobro.']],
    [['Prices go up. Someone’s big sister is looking for you.', 'Os preços sobem. A irmã mais velha de alguém anda à tua procura.']],
    [['Nobody knows you. Normal prices.', 'Ninguém te conhece. Preços normais.']],
    [['Small discounts. Some people wave.', 'Pequenos descontos. Algumas pessoas acenam.']],
    [['Better discounts. The Baron agrees to sell you the castle.', 'Melhores descontos. O Barão aceita vender-te o castelo.']],
    [['Up to 15% off everywhere. The whole city greets you.', 'Até 15% de desconto em todo o lado. A cidade inteira cumprimenta-te.']]],
  open() {
    const b = UI.show('honor', ['Reputation', 'Reputação'], 1), v = Rep.v, T = Rep.tier(), k = Rep.i(), h = el('div', 'hnh'), n = el('b', '', T[1]); n.style.color = T[2]; h.append(n, el('span', '', (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)))); b.append(h, this.line(v, 1));
    const g = el('div', 'hng'); Rep.T.forEach((t, i) => { const c = el('div', i === k ? 'on' : ''), x = el('b', '', t[1]); x.style.color = t[2]; c.style.setProperty('--c', t[2]); c.append(x, el('small', '', (i ? `${t[0] > 0 ? '+' : t[0] < 0 ? '−' : ''}${Math.abs(t[0])}` : '−100') + ` … ${(z => (z > 0 ? '+' : '−') + Math.abs(z))(i < 6 ? Rep.T[i + 1][0] : 100)}`), el('p', '', this.GIVES[i][0])); g.append(c); }); b.append(g);
    const w = el('div', 'hnw'), A = el('div', 'hbad'), B = el('div', 'hgood'); A.append(el('b', '', ['Pulls you to the bad side', 'Puxa para o lado mau']), el('p', '', ['Hitting people who did nothing, stealing, running them over, breaking a promise.', 'Bater em quem não fez nada, roubar, atropelar, faltar a uma promessa.'])); B.append(el('b', '', ['Pulls you to the good side', 'Puxa para o lado bom']), el('p', '', ['Helping people in the street, missions, beating the gangs, giving things away.', 'Ajudar pessoas na rua, missões, vencer os gangs, dar coisas a quem precisa.'])); w.append(A, B); b.append(w);
  },
};
{ const h = el('div'); h.id = 'honor'; h.hidden = true; h.setAttribute('aria-live', 'polite'); $('#hud').append(h); const r = $('#rep'); r.style.cursor = 'pointer'; r.setAttribute('role', 'button'); r.tabIndex = 0; r.addEventListener('click', () => { if (!paused) Honor.open(); }); r.addEventListener('keydown', e => { if (e.key === 'Enter' && !paused) Honor.open(); }); }
{ const f = Rep.add; Rep.add = function (n, msg) { const o = this.v, d = f.call(this, n, msg); if (d) Honor.pop(o, this.v); return d; }; }
{ const f = hud; hud = function () { f(); Honor.hud(); }; }
{ const f = UI.id; UI.id = function () { f.call(this); const d = $('#panel .der'); if (!d) return; const w = el('button', 'hnid'); w.type = 'button'; const n = el('b', '', Rep.tier()[1]); n.style.color = Rep.tier()[2]; w.append(el('span', '', ['Reputation', 'Reputação']), n, Honor.line(Rep.v, 1)); w.addEventListener('click', () => Honor.open()); d.before(w); const i = [...d.querySelectorAll('dt')].find(q => q.textContent === L(['Reputation', 'Reputação'])); if (i) { i.nextSibling.remove(); i.remove(); } }; }
