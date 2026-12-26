'use strict';
// ================================================================ clicar ou tocar nas coisas: a personagem vai até lá e interage
const Go = {
  path: null, act: null, hov: null, t: 0, me: 0,
  free(x, y) { if (scene === City) { if (!walk(at(x, y))) return false; } else if (x < .3 || y < .3 || x > scene.w - .3 || y > scene.h - .3) return false; return !hitSolid(scene, x, y, .27); },
  // procura caminho numa grelha de meio metro
  find(tx, ty, r) {
    const S = 2, k = (a, b) => a * 4096 + b, sx = Math.round(P1.x * S), sy = Math.round(P1.y * S), gx = tx * S, gy = ty * S, R0 = Math.max(.35, r) * S; if (hyp(sx - gx, sy - gy) <= R0 * .8) return []; const open = [[0, sx, sy]], G = new Map([[k(sx, sy), 0]]), from = new Map(), done = new Set(); let n = 0, best = null, bd = 1e9;
    const push = q => { open.push(q); let i = open.length - 1; while (i) { const p = (i - 1) >> 1; if (open[p][0] <= open[i][0]) break; [open[p], open[i]] = [open[i], open[p]]; i = p; } }, pop1 = () => { const a = open[0], z = open.pop(); if (open.length) { open[0] = z; let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= open.length) break; if (c + 1 < open.length && open[c + 1][0] < open[c][0]) c++; if (open[i][0] <= open[c][0]) break; [open[c], open[i]] = [open[i], open[c]]; i = c; } } return a; };
    while (open.length && n++ < 7000) { const [, x, y] = pop1(), id = k(x, y); if (done.has(id)) continue; done.add(id); const h = hyp(x - gx, y - gy); if (h < bd) { bd = h; best = id; } if (h <= R0 * .75) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const X = x + a, Y = y + b, j = k(X, Y); if (done.has(j) || !this.free(X / S, Y / S) || a && b && (!this.free(X / S, y / S) || !this.free(x / S, Y / S))) continue; const g = G.get(id) + (a && b ? 1.41 : 1); if (g < (G.get(j) ?? 1e9)) { G.set(j, g); from.set(j, id); push([g + hyp(X - gx, Y - gy), X, Y]); } } }
    if (best === null) return null; const out = []; let c = best; while (c !== undefined && c !== k(sx, sy)) { out.push([Math.floor(c / 4096) / S, c % 4096 / S]); c = from.get(c); } out.reverse(); out.near = bd <= R0; return out;
  },
  // o que está debaixo do rato ou do dedo
  pick(mx, my, fat = 0) {
    if (P1.dead || P1.fallZ > 0 || P1.off > 0 || G3.car || G3.place || typeof Deco !== 'undefined' && Deco.on || P1.hid) return null; const w = toWorld(mx, my), s0 = iso(...w), hit = (e, h, wd) => { const p = iso(e.x, e.y), dx = Math.abs(p[0] - s0[0]), dy = p[1] - s0[1]; return dx < wd + fat && dy > -10 - fat && dy < h + fat; };
    let b = null, bo = -1; for (const e of ents) { if (e.away || e.ko || e.scare > 0) continue; if (e.k === 'gang' && (gangMad[e.g] > 0 || e.raid) || e.tg || e.k === 'cop' && G3.heat > 0) continue; if (!hit(e, (e.dog ? 34 : e.cat ? 24 : 62) * (e.scale || 1), e.cat ? 16 : 14)) continue; const o = e.x + e.y; if (o > bo) { const T = this.ent(e); if (T) { bo = o; b = T; } } } if (b) return b;
    if (scene === City) for (const c of P1.cars) if (c.hl && hit(c, 44, 38)) return { x: c.x, y: c.y, r: 1.7, label: Q(`Drive the ${L(VEH[c.kind].n)}`, `Conduzir: ${L(VEH[c.kind].n)}`), fn: () => G3.getIn(c) };
    let S = null; for (const s of scene.statics) { if (s.h < .3 || S && (s.x + s.w / 2) * IB + (s.y + s.d / 2) * IA < (S.x + S.w / 2) * IB + (S.y + S.d / 2) * IA) continue; const lim = Math.min(s.h, 7); for (let z = 0; z <= lim; z += .3) { const [x, y] = unIso(s0[0], s0[1] + z * HZ); if (x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.d) { S = s; break; } } }
    const A = a => ({ x: a.x, y: a.y, r: a.r, a, label: a.exit ? ['Leave', 'Sair'] : actLabel(a), fn: () => a.door ? useDoor(a.door) : a.exit ? leaveRoom() : a.fn() }), ok = a => !(a.off && a.off()); let bd = 1e9, B = null;
    if (S) { for (const a of scene.acts) { if (!ok(a)) continue; if (S.furn && Math.abs(a.x - S.x - S.w / 2) < .1 && Math.abs(a.y - S.y - S.d - .45) < .1) return A(a); const d = hyp(Math.max(S.x - a.x, 0, a.x - S.x - S.w), Math.max(S.y - a.y, 0, a.y - S.y - S.d)), m = a.door ? 1.6 : 1.15; if (a.door && City.b[a.door] === S) return A(a); if (d < m && d < bd) { bd = d; B = a; } } if (B) return A(B); if (S.h > 1) return null; }
    for (const a of scene.acts) { if (!ok(a)) continue; const p = iso(a.x, a.y), d = hyp(p[0] - s0[0], (p[1] - s0[1]) * 1.6); if (d < 30 + fat && d < bd) { bd = d; B = a; } } if (B) return A(B);
    if (scene !== City) { const p = iso(...scene.exit); if (hyp(p[0] - s0[0], (p[1] - s0[1]) * 1.6) < 44 + fat) return A({ x: scene.exit[0], y: scene.exit[1], r: .7, exit: 1 }); } return null;
  },
  ent(e) {
    const near = f => ({ x: e.x, y: e.y, r: 1.3, e, ...f }); if (e.dog && P1.dog && e === Dog.e) return near({ label: P1.dog.n, fn: () => Dog.open() }); if (e.pk) return near({ label: e.pk.n, fn: () => Pets.talk(e.pk) }); let B = null, bd = e.staff ? 2.6 : 1.7; for (const a of scene.acts) { if (a.door || a.off && a.off()) continue; const d = hyp(a.x - e.x, a.y - e.y); if (d < bd) { bd = d; B = a; } }
    if (B && (e.k === 'folk' || e.staff && e.nm)) return { x: B.x, y: B.y, r: B.r, label: actLabel(B), fn: () => B.fn() }; if (e.k === 'folk' || e.cat || e.still || e === P1) return null; return near({ r: scene === City ? 1.3 : 2.3, label: Q('Talk: ', 'Falar: ') + L(nameOf(e)), fn: () => UI.person(e) });
  },
  to(T) { this.stop(); const l = this.find(T.x, T.y, Math.max(.4, T.r * .85)); if (hyp(P1.x - T.x, P1.y - T.y) < T.r) return this.use(T); if (!l || !l.near) return toast(['You cannot get there on foot from here.', 'Daqui não dá para lá chegar a pé.'], 1); this.act = T; this.path = l; this.t = 0; this.st = 0; },
  walk(x, y) { this.stop(); const l = this.find(x, y, .4); if (l && l.length) { this.path = l; this.st = 0; this.mark = [x, y, 1]; } },
  use(T) { this.stop(); Snd.ui(); if (!paused) T.fn(); }, stop() { if (this.path) { joy = null; this.me = 0; } this.path = this.act = null; },
  tick(dt) {
    if (this.mark && (this.mark[2] -= dt * 1.6) <= 0) this.mark = null; if (!this.path) return; if (paused || P1.dead || G3.car || P1.fallZ > 0 || P1.off > 0) return this.stop(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].some(k => keys[k]) || joy && !this.me) { if (this.me) joy = null; this.path = this.act = null; this.me = 0; return; }
    const T = this.act; if (T) { if (T.e) { T.x = T.e.x; T.y = T.e.y; if (T.e.ko || !ents.includes(T.e)) return this.stop(); if ((this.t += dt) > .8) { this.t = 0; const l = this.find(T.x, T.y, T.r * .85); if (l && l.near) this.path = l; } } if (hyp(P1.x - T.x, P1.y - T.y) < T.r * .92) return this.use(T); }
    while (this.path.length && hyp(this.path[0][0] - P1.x, this.path[0][1] - P1.y) < .32) this.path.shift(); const q = this.path[0]; if (!q) return T ? this.use(T) : this.stop(); const o = this.lx === undefined ? 9 : hyp(P1.x - this.lx, P1.y - this.ly); this.lx = P1.x; this.ly = P1.y; this.st = o < .004 ? this.st + dt : 0; if (this.st > .5) return this.stop();
    const s = scr2(q[0] - P1.x, q[1] - P1.y), l = hyp(s[0], s[1] / .62) || 1, k = this.path.length > 14 ? 1 : .85; joy = [s[0] / l * k, s[1] / .62 / l * k]; this.me = 1;
  },
  hover() { const c = document.body.classList; if (!running || paused || c.contains('touch') || !mouse || G3.car) { if (this.hov) { this.hov = null; cv.style.cursor = ''; $('#gtag').hidden = true; } return; } this.hov = this.over ? this.pick(...mouse) : null; const t = $('#gtag'); if (!(typeof Deco !== 'undefined' && Deco.on)) cv.style.cursor = this.hov ? 'pointer' : ''; t.hidden = !this.hov; if (this.hov) { const s = L(this.hov.label); if (t.textContent !== s) t.textContent = s; t.style.transform = `translate(${Math.min(innerWidth - 20 - t.offsetWidth, mouse[0] + 16)}px,${Math.max(4, mouse[1] - 34)}px)`; } },
  draw(g) { const m = this.mark; if (m) { const p = iso(m[0], m[1]); g.globalAlpha = m[2]; g.strokeStyle = '#ffae00'; g.lineWidth = 3; g.beginPath(); g.ellipse(p[0], p[1], 8 + (1 - m[2]) * 16, 4 + (1 - m[2]) * 8, 0, 0, 7); g.stroke(); g.globalAlpha = 1; } const h = this.hov || this.act; if (h) { const p = iso(h.x, h.y); g.strokeStyle = 'rgba(255,174,0,.9)'; g.lineWidth = 2.4; g.setLineDash([6, 5]); g.lineDashOffset = -now * 16; g.beginPath(); g.ellipse(p[0], p[1], 22, 11, 0, 0, 7); g.stroke(); g.setLineDash([]); } },
};
{ const t = el('div'); t.id = 'gtag'; t.hidden = true; document.body.append(t); }
cv.addEventListener('pointerenter', () => Go.over = 1); cv.addEventListener('pointermove', () => Go.over = 1); cv.addEventListener('pointerleave', () => Go.over = 0);
// rato: clicar numa coisa usa-a, clicar no resto dá um golpe, como antes
addEventListener('pointerdown', e => { if (!running || paused || e.target !== cv || e.pointerType === 'touch' || e.button || typeof Deco !== 'undefined' && Deco.on || G3.place) return; const T = Go.pick(e.clientX, e.clientY); if (T) { e.stopImmediatePropagation(); Snd.init(); mouse = [e.clientX, e.clientY]; Go.to(T); } else Go.stop(); }, true);
{ const f = update; update = function (dt) { Go.tick(dt); f(dt); }; } { const f = Dog.draw; Dog.draw = function (g) { f.call(this, g); Go.draw(g); }; }
// cancelar a caminhada: tecla de andar, Esc, espaço ou botão direito
addEventListener('keydown', e => { if (!Go.path || paused) return; const k = e.key.toLowerCase(); if (k === 'escape') { e.stopImmediatePropagation(); e.preventDefault(); Go.stop(); } else if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) Go.stop(); }, true);
cv.addEventListener('contextmenu', e => { if (Go.path) { e.preventDefault(); Go.stop(); } });
setInterval(() => Go.hover(), 70);
// ================================================================ telemóvel: comando que aparece onde pousas o polegar, tocar para andar e usar, dois dedos para aproximar
const Thumb = {
  p: new Map(), id: null, o: null, R: 46,
  init() {
    const J = $('#joy'), K = $('#joy i'); J.style.pointerEvents = 'none'; const put = (x, y) => { J.style.left = x - J.offsetWidth / 2 + 'px'; J.style.top = y - J.offsetHeight / 2 + 'px'; J.style.bottom = 'auto'; }, home = () => { J.style.left = J.style.top = J.style.bottom = ''; J.classList.remove('on'); K.style.transform = ''; };
    cv.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' || !running) return; Snd.init(); mouse = null; this.p.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), mv: 0 }); try { cv.setPointerCapture(e.pointerId); } catch (er) { } if (this.p.size === 2 && this.id === null) { const [a, b] = [...this.p.values()]; this.pz = [hyp(a.x - b.x, a.y - b.y), cam.z]; a.mv = b.mv = 1; } });
    cv.addEventListener('pointermove', e => { const q = this.p.get(e.pointerId); if (!q) return; q.x = e.clientX; q.y = e.clientY; const d = hyp(q.x - q.x0, q.y - q.y0); if (this.pz && this.p.size === 2 && this.id === null) { const [a, b] = [...this.p.values()]; cam.user = 1; cam.z = clamp(this.pz[1] * hyp(a.x - b.x, a.y - b.y) / this.pz[0], .5, 2); return; } if (d > 9) q.mv = 1; if (this.id === null && q.mv && q.x0 < innerWidth * .55 && !this.pz) { this.id = e.pointerId; this.o = [q.x0, q.y0]; Go.stop(); J.classList.add('on'); put(q.x0, q.y0); } if (this.id === e.pointerId) { let dx = q.x - this.o[0], dy = q.y - this.o[1], l = hyp(dx, dy); if (l > this.R * 1.5) { this.o[0] += dx * (1 - this.R * 1.5 / l); this.o[1] += dy * (1 - this.R * 1.5 / l); dx = q.x - this.o[0]; dy = q.y - this.o[1]; l = this.R * 1.5; put(...this.o); } const k = Math.max(this.R, l); joy = [dx / k, dy / k]; if (l < 7) joy = null; K.style.transform = `translate(${dx / k * 30}px,${dy / k * 30}px)`; } });
    const up = e => { const q = this.p.get(e.pointerId); if (!q) return; this.p.delete(e.pointerId); if (this.p.size < 2) this.pz = this.p.size ? this.pz : null; if (this.id === e.pointerId) { this.id = null; joy = null; home(); return; } if (e.type === 'pointerup' && !q.mv && performance.now() - q.t < 450 && !paused && !(typeof Deco !== 'undefined' && Deco.on) && !G3.place && !G3.car) this.tap(q.x, q.y); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  },
  tap(x, y) { const f = ents.find(e => !e.ko && (e.k === 'gang' && gangMad[e.g] > 0 || e.tg || e.raid) && (() => { const p = iso(e.x, e.y), w = toWorld(x, y), s = iso(...w); return Math.abs(p[0] - s[0]) < 26 && p[1] - s[1] > -14 && p[1] - s[1] < 80; })()); if (f) { Go.stop(); return attack([f.x, f.y]); } const T = Go.pick(x, y, 10); if (T) return Go.to(T); const w = toWorld(x, y); if (scene !== City || walk(at(...w))) Go.walk(...w); },
};
Thumb.init();
// ---------------------------------------------------------------- ecrã inteiro e tamanho das coisas
const Screen = {
  full() { const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (!f || document.fullscreenElement) return; try { const r = f.call(d, { navigationUI: 'hide' }); if (r && r.then) r.then(() => { const o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(() => { }); }).catch(() => { }); } catch (e) { } },
  can: () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled),
  fit() { const m = Math.min(innerWidth, innerHeight), c = document.body.classList; c.toggle('tiny', m < 520 && c.contains('touch')); c.toggle('tall', innerHeight > innerWidth); if (!cam.user) cam.z = clamp(Math.min(innerHeight / 560, innerWidth / 640) * 1.25, .68, 1.25); },
};
addEventListener('resize', () => Screen.fit()); addEventListener('touchstart', () => Screen.fit(), { once: true, passive: true }); Screen.fit();
{ const f = enter; enter = function (s, m) { if (document.body.classList.contains('touch')) Screen.full(); f(s, m); Screen.fit(); }; }
{ const b = el('button'); b.id = 'bFull'; b.type = 'button'; b.dataset.a = 'Ecrã inteiro'; EN['Ecrã inteiro'] = 'Full screen'; b.setAttribute('aria-label', L('Ecrã inteiro')); b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'; b.addEventListener('click', () => Screen.full()); $('#hud').append(b); if (!Screen.can()) b.remove(); }
// ---------------------------------------------------------------- qualidade que se ajusta ao aparelho
const Quality = {
  lv: 0, t: 0, n: 0, sum: 0, cap: [2, 1.5, 1.2, 1, .8], good: 0,
  tick(ms) { if (!running || paused || document.hidden || ms > 250) return; this.sum += ms; if (++this.n < 45) return; const a = this.sum / this.n; this.n = this.sum = 0; if (a > 27 && this.lv < 4) { this.bad = (this.bad || 0) + 1; if (this.bad > 1) { this.bad = 0; this.set(this.lv + 1); } } else this.bad = 0; },
  set(l) { this.lv = l; DCAP = this.cap[l]; ECO = l > 1 ? 1 : 0; resize(); try { localStorage.setItem('stickworld-q', l); } catch (e) { } },
};
{ let q = 0; try { q = +localStorage.getItem('stickworld-q') || 0; } catch (e) { } q = document.body.classList.contains('touch') ? Math.max(2, q) : Math.max(0, q - 1); if (q) Quality.set(q); let l = 0; const f = t => { Quality.tick(t - l); l = t; requestAnimationFrame(f); }; requestAnimationFrame(f); }
