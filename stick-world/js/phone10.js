'use strict';
// ================================================================ portas que abrem ao andar para elas
const Doors = {
  t: 0, off: 0, said: '',
  // sentido em que se anda, em metros do mapa, ou nada se ninguém está a mandar
  want() { let x = 0, y = 0; if (keys.w || keys.arrowup) y--; if (keys.s || keys.arrowdown) y++; if (keys.a || keys.arrowleft) x--; if (keys.d || keys.arrowright) x++; if (joy) { if (Go.me) return null; [x, y] = joy; } const l = hyp(x, y); if (l < .3) return null; const w = unIso(x / l, y / l * .62), q = hyp(...w) || 1; return [w[0] / q, w[1] / q]; },
  // porta à frente: ponto, para que lado se entra e o que faz
  list() {
    const o = []; if (scene === City) { for (const a of City.acts) if (a.door && Math.abs(a.x - P1.x) < 2 && Math.abs(a.y - P1.y) < 2) o.push([a.x, a.y, DOORS[a.door][0] === 'S' ? 0 : -1, DOORS[a.door][0] === 'S' ? -1 : 0, a.door]); return o; }
    o.push([scene.exit[0], scene.exit[1], 0, 1, 'exit']); const W1 = WINGS[scene.id]; if (W1) for (const d of wingDoors(scene.id, scene.w - W1.grow)) o.push([d.x, .6, 0, -1, 'wing', d.k]); return o;
  },
  tick(dt) {
    if (paused || P1.dead || G3.car || G3.place || P1.hid || P1.swim || P1.fallZ > 0 || P1.off > 0 || P1.dashT > 0 || typeof Deco !== 'undefined' && Deco.on || $('#fade').className === 'on') { this.t = 0; return; }
    if (this.sc !== scene) { this.sc = scene; this.off = .45; this.t = 0; this.said = ''; } if ((this.off -= dt) > 0) return; const w = this.want(); let H = null; if (w) for (const d of this.list()) { const dx = d[0] - P1.x, dy = d[1] - P1.y, sd = Math.abs(d[2] ? dy : dx), fw = d[2] ? dx * d[2] : dy * d[3]; if (sd < .85 && fw < .5 && fw > -1.2 && w[0] * d[2] + w[1] * d[3] > .6) { H = d; break; } }
    if (!H) { this.t = 0; if (!this.list().some(d => hyp(d[0] - P1.x, d[1] - P1.y) < 2)) this.said = ''; return; } if ((this.t += dt) < .14 || this.said === H[4]) return; this.t = 0; const k = H[4]; if (k === 'exit') { this.off = 1; if (scene.id === 'cela' && absMin() < P1.jail) this.said = k; return leaveRoom(); } if (k === 'wing') { this.off = 1; return gotoRoom(H[5]); }
    if (HOUSES[k] && !P1.houses.includes(k) || !HOUSES[k] && !openAt(k)) { this.said = k; useDoor(k); return; } this.off = 1; useDoor(k);
  },
};
// ================================================================ correr e escolher em que se anda: a pé, skate ou bicicleta
const Ride = {
  run: 0, all: () => [...P1.boards.map(k => ['b', k]), ...Bike.own().map(k => ['k', k])], last() { const A = this.all(), q = A.find(a => a[1] === P1.rideK); return q || A[A.length - 1]; },
  on([t, k]) { if (scene !== City) return toast(['Outside, please. The floor was just cleaned.', 'Lá fora, se faz favor. O chão foi agora lavado.'], 1); if (P1.board === k) return; if (G3.on()) this.offB(); P1.rideK = k; if (t === 'b') { P1.deck = k; Ride.sk.call(G3); } else { P1.bike = k; Bike.toggle(); } hud(); },
  offB() { if (Bike.riding()) Bike.toggle(); else if (G3.on()) Ride.sk.call(G3); hud(); },
  tap() { if (paused) return; if (G3.on()) return this.offB(); const A = this.all(); if (!A.length) return toast(['You have nothing to ride yet. Kickline (Motor Mile) sells skateboards and Spoke & Doodle (Campus) sells bicycles.', 'Ainda não tens em que andar. A Kickline (Milha do Motor) vende skates e a Raio & Rabisco (Campus) vende bicicletas.'], 1); A.length > 1 ? this.menu() : this.on(A[0]); },
  menu() {
    const b = UI.show('ride', ['What are you riding?', 'Em que vais?'], 1), g = el('div', 'cards rides'); for (const q of this.all()) { const [t, k] = q, D = t === 'b' ? SKATES[k] : BIKES[k], d = el('div', 'card2' + (k === P1.rideK ? ' on' : '')), c = el('canvas', 'carp'); c.width = 440; c.height = 170; const x = c.getContext('2d'); x.lineJoin = x.lineCap = 'round'; if (t === 'b') { x.translate(220, 118); x.scale(6.4, 6.4); boardArt(x, { board: k, f: 1 }); } else { x.translate(198, 152); x.scale(4.5, 4.5); Bike.art(x, k, { c: Bike.col(k), ph: .3, pa: .5 }); } const s = el('div', 'spec'), u = el('u'), i = el('i'); i.style.width = D.v / 14.2 * 100 + '%'; u.append(i); s.append(el('span', '', ['Speed', 'Velocidade']), u); d.append(c, el('b', '', D.n), s, btn(['Ride', 'Usar'], () => { UI.close(); this.on(q); }, 'buy')); g.append(d); } b.append(g);
  },
  tick() { const R = $('#bRun'), S = $('#bSkate'), o = G3.on(), k = o + '|' + this.run + '|' + P1.board + LANG + (scene === City); if (this.k === k) return; this.k = k; R.classList.toggle('on', !!this.run); S.classList.toggle('on', !!o); S.classList.toggle('dim', scene !== City); set('#bSkate span', o ? L(['Get off', 'Sair']) : L(['Ride', 'Andar'])); set('#bRoll', o ? L(['Jump', 'Saltar']) : L('Rebolar')); set('#bRun span', L(['Run', 'Correr'])); },
};
Ride.sk = G3.skate; { const s = G3.skate; Ride.sk = function () { const own = P1.boards; if (!own.length) return; if (this.car || scene !== City || P1.swim) return; P1.board && BIKES[P1.board] ? 0 : s.call(this); }; }
G3.skate = () => Ride.tap();
{ const d = G3.dodge; G3.dodge = function () { if (this.on() && scene === City) return this.ollie(); return d.call(this); }; }
{ const b = el('button'); b.id = 'bRun'; b.type = 'button'; b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="15.500" cy="4" r="2.200" fill="currentColor" stroke="none"/><path d="M13.500 8.500L10.500 14l4 3-1.500 5M10.500 14L8 18.500H3.500M13.500 8.500L9 8.500 6.500 11.500M13.500 8.500l3 3.500H20"/></svg><span></span>'; b.addEventListener('pointerdown', e => { e.preventDefault(); Ride.run = !Ride.run; Snd.ui(); }); $('#bSkate').before(b); const s = el('span'), n = $('#bSkate').cloneNode(true); n.append(s); $('#bSkate').querySelectorAll('canvas').forEach((c, i) => n.querySelectorAll('canvas')[i].getContext('2d').drawImage(c, 0, 0)); $('#bSkate').replaceWith(n); n.addEventListener('click', () => Ride.tap()); }
{ const f = update; update = function (dt) { f(dt); Doors.tick(dt); Ride.tick(); }; }
// nada de candeeiros, bancos ou árvores mesmo à frente de uma porta
{ const n0 = City.statics.length;
  // objetos que calhavam uns em cima dos outros
  const at1 = (r, x, y) => City.statics.find(s => r.test(s.k) && Math.abs(s.x - x) < .3 && Math.abs(s.y - y) < .3), gone = (r, x, y) => { const s = at1(r, x, y); if (s) City.statics.splice(City.statics.indexOf(s), 1); }, mv = (r, x, y, X, Y) => { const s = at1(r, x, y); if (s) { s.x = X; s.y = Y; } };
  gone(/^tree/, 158.5, 25); gone(/^lamp/, 156.6, 38); gone(/^lamp/, 31, 98.4); gone(/^lamp/, 21, 43.5); mv(/^hyd/, 59.2, 43, 58.4, 43); gone(/^bin/, 81.5, 42); mv(/^skip/, 48.2, 70.6, 47.6, 71.2); gone(/^lamp/, 74.8, 152); gone(/^bush/, 112, 105.6); mv(/^news/, 128.6, 152.4, 129.8, 152.4); gone(/^flow2_1_1/, 56.4, 95.6); gone(/^tree/, 57.5, 97.5);
  for (const k in DOORS) { const [x, y] = City.b[k].door, S = DOORS[k][0] === 'S'; City.statics = City.statics.filter(s => !(/^(lamp|tree|bin|bench|hyd|bush)/.test(s.k) && s.w < 2.4 && s.x < x + (S ? .8 : 1.8) && s.x + s.w > x - (S ? .8 : .3) && s.y < y + (S ? 1.8 : .8) && s.y + s.d > y - (S ? .3 : .8))); } if (City.statics.length !== n0) finishScene(City); }
// ================================================================ ecrã inteiro: pede-se ao tocar, e onde a app não deixa mostra-se o caminho
{
  const SITE_URL = 'https://www.joao-noronha.com/stick-world/', T = () => document.body.classList.contains('touch'), W = () => matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches; Screen.no = !Screen.can(); let ask = 0;
  // depois de sair da página ou de rodar o telemóvel, o próximo toque volta a pedir
  document.addEventListener('visibilitychange', () => { if (!document.hidden) ask = 1; }); document.addEventListener('pointerup', e => { if (!ask || !running || e.pointerType !== 'touch' || !Screen.can()) return; ask = 0; Screen.full(); }, true);
  const c = el('div', 'fulh'), b = Screen.can() ? btn(['Full screen', 'Ecrã inteiro'], () => Screen.full(), 'all') : el('a', 'fula', ['Full screen: open on the website', 'Ecrã inteiro: abrir no site']); if (b.tagName === 'A') { b.href = SITE_URL; b.target = '_blank'; b.rel = 'noopener'; b.dataset.l = 'Ecrã inteiro: abrir no site'; EN['Ecrã inteiro: abrir no site'] = 'Full screen: open on the website'; } else b.dataset.l = 'Ecrã inteiro'; c.append(b); if (!W() && !(window.SITE && !Screen.can())) $('.ttop .lang').before(c);
  document.addEventListener('fullscreenchange', () => c.classList.toggle('off', !!document.fullscreenElement)); document.addEventListener('fullscreenerror', () => { if (!Screen.no) { Screen.no = 1; toast(window.SITE ? ['The browser did not allow full screen.', 'O browser não deixou abrir em ecrã inteiro.'] : ['This app does not allow full screen. On www.joao-noronha.com/stick-world it works.', 'Esta app não deixa abrir em ecrã inteiro. Em www.joao-noronha.com/stick-world já dá.'], 1); } });
}
// no site: se já saiu uma versão mais nova do que a que está aberta, atualiza sozinho no ecrã principal, ou avisa a meio do jogo
if (window.VER) { const chk = async () => { try { const v = (await (await fetch('version.json?t=' + Date.now(), { cache: 'no-store' })).json()).v; if (!v || v === window.VER || chk.done === v) return; chk.done = v; if (!running && !new URLSearchParams(location.search).has(v)) return location.replace(location.pathname + '?' + v); toast(['There is a newer version of the game. Your save is safe: reload the page to get it.', 'Há uma versão mais nova do jogo. O teu progresso está guardado: atualiza a página para a teres.']); } catch (e) { } }; chk(); document.addEventListener('visibilitychange', () => { if (!document.hidden) chk(); }); }
