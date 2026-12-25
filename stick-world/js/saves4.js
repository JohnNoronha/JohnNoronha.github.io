'use strict';
// ---------------------------------------------------------------- v4: jogadores e 5 espaços de gravação
// O primeiro jogador deste browser fica com as gravações antigas (stickworld-save-1). Os outros têm uma chave própria.
const Saves = {
  who: null, lset(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }, lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  list() { try { return JSON.parse(this.lget('stickworld-players')) || []; } catch (e) { return []; } },
  key(n, p = this.who) { return `stickworld-save-${p && p.id ? p.id + '-' : ''}${n}`; },
  read(n, p) { try { return JSON.parse(this.lget(this.key(n, p))); } catch (e) { return null; } },
  login(name) { name = name.trim().slice(0, 16); if (!name) return Snd.no(); const l = this.list(); let p = l.find(q => q.n.toLowerCase() === name.toLowerCase()); if (!p) { p = { n: name, id: l.length ? 'p' + Date.now().toString(36) : '' }; l.push(p); this.lset('stickworld-players', JSON.stringify(l)); } this.lset('stickworld-last', p.n); this.who = p; Snd.ui(); this.slots(); },
  wipe(n) { try { localStorage.removeItem(this.key(n)); } catch (e) { } },
  frame(...k) { const t = $('#tcard'); t.replaceChildren(...k); const a = t.querySelector('input'); if (a && !document.body.classList.contains('touch')) a.focus({ preventScroll: true }); this.cur = k.length; },
  start() { const l = this.list(), z = this.lget('stickworld-last'), p = l.find(q => q.n === z); if (p) { this.who = p; this.slots(); } else this.door(); },
  door() {
    this.at = 'door'; const l = this.list(), f = el('form', 'lgn'), i = el('input'), go = el('button', 'all', ['Log in', 'Entrar']); go.type = 'submit'; i.maxLength = 16; i.placeholder = L(['Player name', 'Nome de jogador']); i.setAttribute('aria-label', L(['Player name', 'Nome de jogador'])); i.autocomplete = 'off'; f.append(i, go); f.addEventListener('submit', e => { e.preventDefault(); this.login(i.value); }); const k = [el('h2', '', ['Who is playing?', 'Quem vai jogar?']), f]; if (l.length) { const c = el('div', 'lgp'); l.slice(-6).forEach(p => c.append(btn(p.n, () => this.login(p.n)))); k.push(el('small', '', ['Already here', 'Já cá estiveram']), c); } k.push(el('p', 'note', ['Each player gets five saves, kept in this browser. No password needed.', 'Cada jogador tem cinco gravações, guardadas neste browser. Não precisas de palavra-passe.'])); this.frame(...k);
  },
  slots() {
    this.at = 'slots'; const h = el('div', 'slh'), g = el('div', 'slots'); h.append(el('h2', '', this.who.n), btn(['Switch player', 'Trocar de jogador'], () => this.door(), 'soft'));
    for (let n = 1; n <= 5; n++) {
      const s = this.read(n), d = el('div', 'slot' + (s ? '' : ' nil')), go = () => { KEY = this.key(n); enter(this.read(n)); }; if (!s) { d.append(btn('', () => { KEY = this.key(n); startNew(); }, 'slb')); d.firstChild.append(el('i', 'sln', n), el('b', '', ['New game', 'Novo jogo'])); g.append(d); continue; }
      const b = btn('', go, 'slb'), t = el('div'); t.append(el('b', '', s.name || 'Stick'), el('small', '', Q(`Day ${s.day}`, `Dia ${s.day}`) + ' · ' + eur((s.cash || 0) + (s.bank || 0)) + (s.houses && s.houses.length ? ' · ' + L(HOUSES[s.houses[s.houses.length - 1]].n) : ''))); b.append(portrait(s.c || '#ff8a1f', s.hat || '', 46, s.wear || { t: '' }), t, el('i', 'sln', n)); const x = btn('×', () => { if (!x.dataset.s) { x.dataset.s = 1; x.textContent = L(['Delete?', 'Apagar?']); x.classList.add('sure'); setTimeout(() => { if (x.isConnected) { x.textContent = '×'; delete x.dataset.s; x.classList.remove('sure'); } }, 3000); return; } this.wipe(n); this.slots(); }, 'slx'); x.setAttribute('aria-label', Q(`Delete save ${n}`, `Apagar gravação ${n}`)); d.append(b, x); g.append(d);
    }
    this.frame(h, g);
  },
};
{ const f = setLang; setLang = function (k) { f(k); if (!running && Saves.at) Saves[Saves.at](); }; }
// recompensa do final «a tua assinatura»: uma estátua na praça
{ const f = populate; populate = function () { f(); if (P1.end2 === 'me' && P1.made) { const o = { ...FOLK.find(q => q.id === 'tio'), id: 'estatua', nm: P1.name || 'Stick', x: 77.4, y: 60.4, c: '#d9a441', hat: P1.hat, wear: P1.wear ? { ...P1.wear, tc: '#b8862f', bc: '#8a6422', hc: '#a8761f', s: '#8a6422' } : null, scale: 1.65, still: 1, f: 1, ic: 0, wave: 1 }; cityEnts.push(o); if (scene === City) ents = cityEnts; } }; }
// marcas de missão no mundo
function questMark(g, t) {
  for (const id of Object.keys(P1.ms)) { const s = Story.step(id); if (!s || !s.mark) continue; const q = s.at && s.at(); if (!q) continue; const p = iso(...q); g.save(); g.translate(p[0], p[1]); g.strokeStyle = INK; g.lineWidth = 1.4; g.lineJoin = 'round'; if (s.mark === 'flag') { g.fillStyle = 'rgba(255,174,0,.35)'; g.beginPath(); g.ellipse(0, 0, 26 + Math.sin(t * 5) * 3, 13 + Math.sin(t * 5) * 1.5, 0, 0, 7); g.fill(); g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -74); g.stroke(); g.lineWidth = 1.4; g.fillStyle = '#ffae00'; g.beginPath(); g.moveTo(0, -74); g.quadraticCurveTo(14, -80 + Math.sin(t * 6) * 4, 34, -70); g.lineTo(34, -50); g.quadraticCurveTo(16, -60 + Math.sin(t * 6) * 4, 0, -50); g.closePath(); g.fill(); g.stroke(); } else if (s.mark === 'cat') catArt(g, { x: q[0], y: q[1], c: '#8d9099', f: 1, ph: t * 3, cat: 1, mv: 0 }); else { g.translate(0, 6 + Math.sin(t * 2) * 2); g.strokeStyle = '#c98a00'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 9, 7, 0, 0, 7); g.stroke(); g.strokeStyle = '#ffd45e'; g.lineWidth = 2.6; g.stroke(); g.fillStyle = '#eafcff'; g.beginPath(); g.moveTo(0, -5); g.lineTo(-5, -11); g.lineTo(0, -16); g.lineTo(5, -11); g.fill(); const k = Math.sin(t * 5); g.strokeStyle = `rgba(255,255,255,${.5 + k * .4})`; g.beginPath(); g.moveTo(-14, -14); g.lineTo(-8, -14); g.moveTo(-11, -17); g.lineTo(-11, -11); g.stroke(); } g.restore(); }
}
