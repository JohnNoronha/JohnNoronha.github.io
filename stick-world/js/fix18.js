'use strict';
// ================================================================ pagar: carteira primeiro, cartão a seguir. Só o que é duvidoso exige notas
const Pay = {
  all: () => P1.cash + P1.bank,
  can: (n, cash) => P1.cash >= n || !cash && P1.bank >= n,
  take(n) { if (P1.cash >= n) P1.cash -= n; else P1.bank -= n; },
  shady: k => { const i = ITEMS[k]; return !!i && (i.k === 'arma' || k === 'muni' || !!i.shady); },
  // esgotos e esconderijos não têm multibanco
  dark: () => !!(scene && (scene.sewer || scene.hide)),
};
G2.pay = (n, why, cash) => {
  cash = cash || Pay.dark(); if (Pay.can(n, cash)) { const card = P1.cash < n; Pay.take(n); Snd.cash(); if (card) toast(Q(`Paid by card: ${eur(n)}`, `Pago com cartão: ${eur(n)}`)); return true; }
  Snd.no(); toast(cash && P1.bank >= n ? Q(`They only take cash here: ${eur(n)}. Find an ATM.`, `Aqui só aceitam notas: ${eur(n)}. Procura um multibanco.`) : Q(`You need ${eur(n)}.`, `Precisas de ${eur(n)}.`), 1); return false;
};
G2.buy = k => {
  const p = G2.price(k); if (ITEMS[k].k === 'arma' && P1.inv.some(i => i.k === k)) return toast('Já tens esta arma.', 1); if (P1.inv.length >= 20 && k !== 'muni' && !P1.inv.some(i => i.k === k && i.n < 10)) return toast('A mochila está cheia.', 1);
  const card = P1.cash < p; if (!G2.pay(p, '', Pay.shady(k))) return; G2.give(k); toast(L`${ITEMS[k].n} na mochila.` + (card ? Q(' Paid by card.', ' Pago com cartão.') : '')); if (ITEMS[k].k === 'arma') objective(5);
};
// ---------------------------------------------------------------- senhas do parque sempre à vista
const tixArt = (s = 26) => { const c = document.createElement('canvas'); c.width = c.height = s * 2; c.style.width = c.style.height = s + 'px'; const g = c.getContext('2d'); g.scale(s / 24, s / 24); g.translate(24, 24); g.rotate(-.32); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-20, -11); g.lineTo(20, -11); g.lineTo(20, -4); g.arc(20, 0, 4, -1.57, 1.57, true); g.lineTo(20, 11); g.lineTo(-20, 11); g.lineTo(-20, 4); g.arc(-20, 0, 4, 1.57, -1.57, true); g.closePath(); g.fillStyle = '#ff5f8f'; g.fill(); g.strokeStyle = '#17111d'; g.lineWidth = 3; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.6; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(9, -9); g.lineTo(9, 9); g.stroke(); g.setLineDash([]); g.fillStyle = '#ffe27a'; g.strokeStyle = '#17111d'; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 7; g.lineTo(-4 + Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); return c; };
{
  const b = el('button'); b.id = 'tixh'; b.type = 'button'; b.hidden = true; const n = el('b'); b.append(tixArt(20), n); $('#money').append(b);
  b.addEventListener('click', () => { UI.talk(['Fair tickets', 'Senhas do parque'], '#ff8fb8', 'party', Q(`You have ${P1.tix || 0} tickets. Every game at the fair, the circus and every arcade machine pays in tickets. Swap them at the Plush Palace, in Doodleland, under the giant bear.`, `Tens ${P1.tix || 0} senhas. Todos os jogos do parque, o circo e as máquinas de arcada dão senhas. Troca-as no Palácio dos Peluches, na Rabiscolândia, debaixo do urso gigante.`), [[['Show me the way', 'Mostrar o caminho'], () => { UI.close(); P1.wp = [91.6, 131.9]; hud(); }]]); });
  const f = hud; hud = function () { f(); const t = P1.tix || 0; if (b.hidden !== !t) b.hidden = !t; if (n.textContent !== String(t)) n.textContent = t; };
  const v = UI.inv; if (v) UI.inv = function (...a) { const r = v.apply(this, a), p = $('#panel'); if (P1.tix && p) { const q = el('div', 'tixr'); q.append(tixArt(30), el('b', '', Q(`${P1.tix} fair tickets`, `${P1.tix} senhas do parque`)), el('small', '', ['Swap them at the Plush Palace, in Doodleland', 'Troca-as no Palácio dos Peluches, na Rabiscolândia'])); (p.querySelector('.grid') || p.lastElementChild).before(q); } return r; };
}
// ---------------------------------------------------------------- telemóvel: qualidade à escolha e desenho adiantado, para não haver soluços
Quality.pin = null; try { const q = localStorage.getItem('stickworld-qp'); if (q !== null && q !== 'a') Quality.pin = +q; } catch (e) { }
{ const f = Quality.tick; Quality.tick = function (ms) { if (this.pin === null) f.call(this, ms); }; if (Quality.pin !== null) Quality.set(Quality.pin); }
Quality.pick = function (k) { try { localStorage.setItem('stickworld-qp', k); } catch (e) { } this.pin = k === 'a' ? null : +k; this.set(k === 'a' ? (document.body.classList.contains('touch') ? 1 : 0) : +k); };
// a cada imagem, se sobrar tempo, desenha-se já uma peça que está quase a entrar no ecrã
const Warm = {
  n: 0, l: null, at: '',
  go() {
    if (scene !== City || !running || UI.open || IA !== 1 || IB !== 1) return; const t0 = performance.now(), cx = cam.x, cy = cam.y, vw = CWd / cam.z * .5, vh = CHt / cam.z * .5, key = Math.round(cx / 90) + ',' + Math.round(cy / 90) + ',' + SS;
    if (this.at !== key) { this.at = key; const l = []; for (const s of City.statics) { const px = (s.x - s.y) * TW, py = (s.x + s.y) * TH, d = Math.max(Math.abs(px - cx) / (vw + 380), Math.abs(py - cy) / (vh + 340)); if (d < 1) { const r = SPR.get('N|' + s.k); if (r) r.f = frame; else l.push([d, 0, s]); if (s.emit && (P1.min > 1020 || P1.min < 420)) { const e = SPR.get('E|' + s.k); if (e) e.f = frame; else l.push([d + .3, 1, s]); } } } l.sort((a, b) => a[0] - b[0]); this.l = l; }
    while (this.l && this.l.length && performance.now() - t0 < 5) { const q = this.l.shift(); if (!SPR.has((q[1] ? 'E|' : 'N|') + q[2].k)) { sprite(q[2], q[1]); this.n++; } }
  },
};
{ const f = render; let odd = 0; render = function (t, dt) { f(t, dt); if ((odd ^= 1)) Warm.go(); }; }
{
  const f = UI.p_set; UI.p_set = function (s) {
    f.call(this, s); if ((this.stab || 'g') !== 'g') return; const cur = Quality.pin === null ? 'a' : String(Quality.pin), t = el('div', 'tabs q18'), h = el('small', 'note', { a: ['The game picks what your device can handle.', 'O jogo escolhe o que o teu aparelho aguenta.'], 0: ['Sharpest picture. For computers.', 'Imagem mais nítida. Para computadores.'], 2: ['Good balance for most phones.', 'Bom equilíbrio para a maioria dos telemóveis.'], 4: ['Simpler picture, smoothest movement.', 'Imagem mais simples, movimento mais fluido.'] }[cur]);
    [['a', ['Auto', 'Automático']], ['0', ['Beautiful', 'Bonito']], ['2', ['Balanced', 'Equilibrado']], ['4', ['Fast', 'Rápido']]].forEach(([k, n]) => t.append(btn(n, () => { Quality.pick(k); this.phone('set'); }, cur === k ? 'on' : ''))); const b = s.querySelector('.tabs:nth-of-type(2)') || s.children[1]; b.after(el('b', 'q18t', ['Graphics', 'Gráficos']), t, h);
  };
}
// ---------------------------------------------------------------- línguas num só botão
{
  const l = $('#title .lang'), b = el('button', 'lgb'), m = el('div', 'lgm'); b.type = 'button'; m.hidden = true; l.replaceChildren(b, m); const up = () => { b.textContent = LANGS[LANG]; m.replaceChildren(...Object.keys(LANGS).map(k => { const x = el('button', k === LANG ? 'on' : '', LANGS[k]); x.type = 'button'; x.lang = k; x.addEventListener('click', e => { e.stopPropagation(); m.hidden = true; setLang(k); }); return x; })); };
  b.addEventListener('click', e => { e.stopPropagation(); m.hidden = !m.hidden; }); addEventListener('click', () => { m.hidden = true; }); up(); const f = applyLang; applyLang = function () { f(); up(); };
}
