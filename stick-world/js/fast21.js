'use strict';
// ================================================================ telemóvel: menos memória, nada de soluços, e nunca ficar com o ecrã preto
const TCH = () => document.body.classList.contains('touch');
const Fast21 = {
  n: 0, st: 0, lost: 0, errs: 0, k: 0, budget: 0, tick0: 0,
  // guarda os últimos erros, para se poder saber o que aconteceu num aparelho que não é o nosso
  err(e, w) { this.errs++; if (this.errs > 40 && this.errs % 200) return; try { const l = JSON.parse(localStorage.getItem('stickworld-err') || '[]'); l.unshift(`${new Date().toISOString().slice(0, 16)} ${w} ${String(e && e.message || e).slice(0, 160)} @ ${String(e && e.stack || '').split('\n').slice(1, 3).map(q => q.trim().split('/').pop()).join(' < ')}`); localStorage.setItem('stickworld-err', JSON.stringify(l.slice(0, 6))); } catch (x) { } console.warn('[stick]', w, e); },
  // um erro a desenhar: repõe a tela e, se teimar, deita fora os desenhos guardados
  mend(e) { this.err(e, 'render'); this.bad = (this.bad || 0) + 1; IA = IB = 1; EMIT = false; try { resize(); if (this.bad === 3 || this.bad % 60 === 0) { this.trim(0); chunks.clear(); SPR.clear(); } } catch (x) { } },
  free(c) { if (c) { c.width = 0; c.height = 0; } },
  // memória em megabytes, e despejo do que não se vê há mais tempo
  mb() { let a = 0; for (const s of SPR.values()) a += s.c.width * s.c.height; for (const c of chunks.values()) if (c.c) a += c.c.width * c.c.height; return a * 4 / 1048576; },
  trim(max) { let m = this.mb(); if (m <= max) return; const l = []; for (const [k, s] of SPR) if (frame - s.f > 20 && !k.startsWith('N|R')) l.push([s.f, SPR, k, s.c]); for (const [k, c] of chunks) if (c.c && frame - c.f > 20) l.push([c.f, chunks, k, c.c]); l.sort((a, b) => a[0] - b[0]); for (const q of l) { if (m <= max * .85) break; m -= q[3].width * q[3].height * 4 / 1048576; q[1].delete(q[2]); this.free(q[3]); } },
  // peças em falta no ecrã: só algumas por imagem, para o movimento não parar
  lazy(s, e) { const k = (e ? 'E|' : 'N|') + s.k; if (SPR.has(k) || !TCH() || IA !== 1 || IB !== 1 || !running) return sprite(s, e); if (this.tick0 !== frame) { this.tick0 = frame; this.budget = 9; } if (this.budget <= 0) return null; const t = performance.now(), r = sprite(s, e); this.budget -= performance.now() - t + .5; if (!e) s.al = .05; return r; },
  // ao entrar: desenha primeiro tudo o que está à volta, atrás de um ecrã de espera
  open() {
    if (this.on || !TCH() || scene !== City) return; const l = this.near(1.15); if (l.length < 14) return; this.on = 1; const d = el('div', 'ld21'), b = el('u'), i = el('i'); b.append(i); const p = el('canvas'); p.width = p.height = 200; { const g = p.getContext('2d'); g.translate(100, 112); try { pingoArt(g, 74, 1, 'joy', [0, .1]); } catch (e) { } } d.append(p, el('b', '', ['Drawing the city…', 'A desenhar a cidade…']), b); document.body.append(d); const n = l.length, t0 = performance.now(); let j = 0;
    const end = () => { if (!this.on) return; this.on = 0; d.classList.add('off'); setTimeout(() => d.remove(), 320); }, go = () => { if (!this.on) return; const t = performance.now(), bk = typeof Bake === 'object' ? Bake : 0; if (bk && bk.left && t - t0 < 6000) { i.style.width = 6 + (t - t0) / 200 + '%'; return setTimeout(go, 60); } try { while (j < n && performance.now() - t < 45) this.make(l[j++]); } catch (e) { this.err(e, 'open'); return end(); } i.style.width = j / n * 100 + '%'; if (j >= n && bk && bk.wait.size && t - t0 < 8000) return setTimeout(go, 30); if (j >= n || t - t0 > 9000) return end(); setTimeout(go, 0); }; setTimeout(go, 40); setTimeout(end, 11000);
  },
  make(q) { if (q.ch) groundChunk(...q.ch); else if (!SPR.has((q.e ? 'E|' : 'N|') + q.s.k)) sprite(q.s, q.e); },
  near(m) {
    const z = cam.z || 1, [px, py] = iso1(P1.x, P1.y, 0), vw = CWd / z * .5, vh = CHt / z * .5, l = [], nt = P1.min > 1020 || P1.min < 420;
    for (let cx = 0; cx <= W / CH; cx++) for (let cy = 0; cy <= H / CH; cy++) { if (chunks.has(cx * 100 + cy)) continue; const x = (cx - cy) * CH * TW, y = (cx + cy + 1) * CH * TH, d = Math.max((Math.abs(x - px) - CH * TW) / (vw + 220), (Math.abs(y - py) - CH * TH) / (vh + 180)); if (d < m) l.push({ d: d - .3, ch: [cx, cy] }); }
    for (const s of City.statics) { const x = (s.x - s.y) * TW, y = (s.x + s.y) * TH - s.h * HZ * .4, d = Math.max(Math.abs(x - px) / (vw + 260), Math.abs(y - py) / (vh + 260)); if (d >= m) continue; if (!SPR.has('N|' + s.k)) l.push({ d, s, e: 0 }); if (s.emit && nt && !SPR.has('E|' + s.k)) l.push({ d: d + .25, s, e: 1 }); }
    return l.sort((a, b) => a.d - b.d);
  },
  // tarefa de fundo: uma peça de cada vez, com folga entre elas; parado ou num menu, mais depressa
  warm() {
    if (!running || scene !== City || IA !== 1 || IB !== 1 || this.on) return; const still = UI.open || !P1.mv; if (++this.n % (still ? 3 : 6)) return; const key = Math.round(P1.x / 2) + ',' + Math.round(P1.y / 2) + SS; if (this.at !== key || !this.l) { this.at = key; this.l = this.near(1.35); } for (let i = 0; i < 5; i++) { const q = this.l.shift(); if (!q || !this.make(q)) break; } if (this.n % 240 === 0) this.trim(120);
  },
  // a placa gráfica perdeu a tela: esperar que volte; se não voltar, gravar e recomeçar no mesmo sítio
  watch() {
    cv.addEventListener('contextlost', () => { this.lost = performance.now(); this.err('contextlost', 'canvas'); save(); }); cv.addEventListener('contextrestored', () => { this.lost = 0; chunks.clear(); SPR.clear(); resize(); });
    setInterval(() => { const l = ctx.isContextLost && ctx.isContextLost(); if (!l) { this.gone = 0; return; } this.gone = (this.gone || 0) + 1; if (this.gone === 1) { this.trim(0); try { resize(); } catch (e) { } } if (this.gone >= 4) this.again(); }, 700);
  },
  again() { try { const t = +sessionStorage.getItem('stickworld-re') || 0; if (Date.now() - t < 45000) return; save(); sessionStorage.setItem('stickworld-re', Date.now()); if (running) sessionStorage.setItem('stickworld-go', KEY); location.reload(); } catch (e) { } },
  back() { try { const k = sessionStorage.getItem('stickworld-go'); if (!k) return; sessionStorage.removeItem('stickworld-go'); const s = JSON.parse(localStorage.getItem(k)); if (s) { KEY = k; enter(s); toast(['The picture was lost for a moment. Your game was saved.', 'A imagem perdeu-se por um momento. O teu jogo ficou gravado.']); } } catch (e) { } },
};
Fast21.watch();
addEventListener('error', e => { if (e.error) Fast21.err(e.error, 'js'); }); addEventListener('unhandledrejection', e => Fast21.err(e.reason, 'promise'));
{ const f = Warm.go; Warm.go = function () { TCH() ? Fast21.warm() : f.call(this); }; }
{ const f = enter; enter = function (s, m) { const r = f(s, m); if (s && P1.made && !m) { cam.snap = 1; Fast21.open(); } return r; }; }
{ const f = UI.p_set; UI.p_set = function (s) { f.call(this, s); if ((this.stab || 'g') !== 'g') return; let l = []; try { l = JSON.parse(localStorage.getItem('stickworld-err') || '[]'); } catch (e) { } if (l.length) s.append(btn(['Copy error report', 'Copiar relatório de erros'], () => { const t = [navigator.userAgent, `${innerWidth}x${innerHeight} ${devicePixelRatio} q${Quality.lv} ${Fast21.mb() | 0}MB`, ...l].join('\n'); navigator.clipboard && navigator.clipboard.writeText(t).then(() => toast(['Copied. Paste it to Claude.', 'Copiado. Cola-o ao Claude.']), () => { }); }, 'soft')); }; }
// uma janela fechada deixa mesmo de existir: sem isto, a música e os desenhos lá de dentro continuavam a correr
{ const f = UI.close; UI.close = function () { const r = f.apply(this, arguments); if (!this.open) setTimeout(() => { if (!this.open) $('#panel').replaceChildren(); }, 260); return r; }; }
