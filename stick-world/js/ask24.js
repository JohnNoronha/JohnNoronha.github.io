'use strict';
// ================================================================ v24: perguntar antes de comprar. Um toque sem querer nunca gasta dinheiro
const pr24 = (b, n, how) => { b.dataset[how === 'tix' ? 'tx24' : 'pr24'] = n; if (how === 'bank') b.dataset.bk24 = 1; return b; };
const Ask24 = {
  ok: 0, b: null, on: null,
  get off() { try { return localStorage.getItem('stickworld-ask') === '0'; } catch (e) { return false; } }, set off(v) { try { localStorage.setItem('stickworld-ask', v ? '0' : '1'); } catch (e) { } },
  // conversas: a opção já diz o preço por escrito, por isso só se pergunta quando é muito dinheiro
  need(n) { const b = this.b; return !this.ok && !this.off && n > 0 && b && !b.closest('#ask24') && (!b.closest('.opts') || n >= 100); },
  // tira da peça tocada o nome e o desenho
  look(b) {
    const c = b.closest('.card2,.good,.house,.dossier,.bcc,.gcar') || b, t = c.querySelector('b'), im = c.querySelector('canvas,img'); let art = null;
    if (im && im.width) { const k = Math.min(1, 300 / Math.max(im.width, im.height)); art = el('canvas'); art.width = Math.max(1, im.width * k); art.height = Math.max(1, im.height * k); try { art.getContext('2d').drawImage(im, 0, 0, art.width, art.height); } catch (e) { art = null; } }
    return [t && t.textContent.trim() || (/^\s*[+−-]?\s*€?[\d.,\s€]+$/.test(b.textContent) ? '' : b.textContent.replace(/\s*\([^)]*€[^)]*\)\s*/g, '').trim()), art];
  },
  ask(n, b, unit) {
    this.no(); const [name, art] = this.look(b), d = el('div', 'ask24'), w = el('div', 'ask24b'), T = el('div', 'ask24t'), wal = P1.cash >= n && !b.dataset.bk24, left = unit ? (P1.tix || 0) - n : wal ? P1.cash - n : Math.max(0, P1.bank - n), pr = unit ? Q(`${n} tickets`, `${n} senhas`) : eur(n); d.id = 'ask24';
    const yes = () => { this.no(); this.ok = 1; this.re = b; try { b.click(); } finally { this.ok = 0; } }, no = () => { this.no(); Snd.ui(); };
    T.append(el('small', '', ['Do you want this?', 'Queres mesmo isto?']), el('b', '', name || ['This one', 'Isto']), el('u', '', pr), el('small', '', unit ? Q(`You keep ${left} tickets`, `Ficas com ${left} senhas`) : wal ? Q(`From your wallet. You keep ${eur(left)}`, `Sai da carteira. Ficas com ${eur(left)}`) : Q(`From your card. You keep ${eur(left)}`, `Sai do cartão. Ficas com ${eur(left)}`))); const r = el('div', 'ask24r'); r.append(btn(['Not now', 'Agora não'], no, 'soft'), btn(Q(`Yes, ${pr}`, `Sim, ${pr}`), yes, 'all')); if (art) w.append(art); w.append(T, r); d.append(w); d.addEventListener('click', e => { e.stopPropagation(); if (e.target === d) no(); }); document.body.append(d); Snd.ui();
    this.on = d; this.keys = e => { const k = e.key.toLowerCase(); if (k === 'escape' || k === 'n') no(); else if (k === 'enter' || k === 'y' || k === 'e') { if (!e.repeat) yes(); } else return; e.preventDefault(); e.stopPropagation(); }; addEventListener('keydown', this.keys, true);
  },
  no() { if (!this.on) return; this.on.remove(); this.on = null; removeEventListener('keydown', this.keys, true); },
};
{
  const P = $('#panel'); P.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; Ask24.b = b; setTimeout(() => { if (Ask24.b === b) Ask24.b = null; }, 0); if (Ask24.ok || Ask24.off) return;
    // casas, garagens, fichas e prémios não passam pela caixa comum: o botão traz o preço consigo (pr24)
    const D = b.dataset, u = D.tx24 ? 1 : 0, n = +(D.pr24 || D.tx24 || 0); if (u && (P1.tix || 0) < n) return; if (!n || !u && P1.cash + P1.bank < n) return; e.stopPropagation(); e.preventDefault(); Ask24.ask(n, b, u);
  }, true);
  // escolher uma peça não faz a lista voltar ao princípio
  P.addEventListener('click', e => { const b = e.target.closest('.cbtn,.good,.card2,.house'), g = b && b.closest('.clog'); const t = g ? g.scrollTop : 0, pt = P.scrollTop, id = UI.open; if (b) { const back = () => { if (UI.open !== id) return; if (g) g.scrollTop = t; P.scrollTop = pt; }; setTimeout(back, 0); requestAnimationFrame(back); } }, true);
  const f = G2.pay; G2.pay = function (n, why, cash) { if (Ask24.need(n) && Pay.can(n, cash || Pay.dark())) { Ask24.ask(n, Ask24.b); return false; } return f.apply(this, arguments); };
  const c = UI.close; UI.close = function () { Ask24.no(); return c.apply(this, arguments); };
  const s = UI.p_set; UI.p_set = function (p) { s.call(this, p); if ((this.stab || 'g') !== 'g') return; const b = btn('', () => { Ask24.off = !Ask24.off; t(); }, 'soft'), t = () => { b.textContent = L(Ask24.off ? ['Ask before buying: off', 'Perguntar antes de comprar: não'] : ['Ask before buying: on', 'Perguntar antes de comprar: sim']); }; t(); p.append(b); };
}
