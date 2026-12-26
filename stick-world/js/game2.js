'use strict';
// ---------------------------------------------------------------- atributos
// carisma e inteligência: cada ponto pede mais prática do que o anterior; o que não chega a um ponto fica guardado em P1.sx
const statCost = v => v < 4 ? 1 : 1 + (v - 4) / 6, numS = v => { const r = Math.round(v * 10) / 10; return String(LANG === 'pt' ? String(r).replace('.', ',') : r); };
function statXp(k, n) { P1.sx = P1.sx || {}; const o = P1[k] + (P1.sx[k] || 0); let v = P1[k], f = P1.sx[k] || 0; while (n > 0) { const c = statCost(v), need = (1 - f) * c; if (n >= need - 1e-9) { n -= need; v++; f = 0; } else { f += n / c; n = 0; } } P1[k] = v; P1.sx[k] = f; return Math.max(.1, Math.round((v + f - o) * 10) / 10); }
function addStat(k, n) {                         // devolve o que subiu de facto (as personalidades somam extra)
  if (n > 0 && k === 'ch' && has('charm')) n++; const o = P1[k]; if (n > 0 && k !== 'st') { const g = statXp(k, n); if (g) pop(P1.x, P1.y, `+${numS(g)} ${L(STATS[k])}`, '#b9f59a', 84); return g; } P1[k] = Math.max(0, o + n); n = P1[k] - o; if (n > 0 && k === 'st') P1.hp += n * 2;
  if (n) pop(P1.x, P1.y, `${n > 0 ? '+' : ''}${n} ${L(STATS[k])}`, n > 0 ? '#b9f59a' : '#ffb0a0', 84); return n;
}
const chance = o => { let c = o.s ? clamp(.5 + (P1[o.s] - o.v) * .06, .08, .95) : o.p === undefined ? 1 : o.p; if (has('lucky') && c < 1) c = Math.min(.97, c + .13); return c; };
function effects(fx, bag) {                      // aplica os efeitos e devolve etiquetas para mostrar
  const out = [], sg = n => (n > 0 ? '+' : '−') + Math.abs(n); for (const k in fx) { let v = fx[k]; if (!v) continue;
    if (k === 'cash') { if (v < 0) v = -Math.min(-v, Math.floor(P1.cash)); P1.cash += v; if (v) out.push([(v > 0 ? '+' : '−') + eur(Math.abs(v)), v > 0]); }
    else if (k === 'hp') { P1.hp = clamp(P1.hp + v, 5, maxHp()); out.push([`${sg(v)} ${Q('life', 'vida')}`, v > 0]); } else if (k === 'en') { P1.en = clamp(P1.en + v, 0, 100); out.push([`${sg(v)} ${Q('energy', 'energia')}`, v > 0]); }
    else { v = addStat(k, v); if (v) out.push([`${sg(v)} ${L(STATS[k])}`, v > 0]); } } return out;
}

// ---------------------------------------------------------------- trabalho
function shiftPay(k, r) { const h = P1.min / 60; return Math.round(r.pay * (P1.wear && P1.wear.t === 'suit' ? 1.1 : 1) * (1 + Math.min(.5, P1.ch * .01)) * (has('work') ? 1.25 : 1) * (has('owl') && (h >= 17 || h < 5) ? 1.4 : 1)); }
const shiftOpen = j => { const h = P1.min / 60; return j.from < j.to ? h >= j.from && h < j.to : h >= j.from || h < j.to; };
G2.work = k => {
  const j = JOBS[k], q = P1.jobs[k] || (P1.jobs[k] = { r: 0, s: 0 }), r = j.r[q.r], en = Math.round(j.en * (has('work') ? .8 : 1)); UI.close();
  if (!shiftOpen(j)) return toast(Q(`Shifts here start between ${j.from}:00 and ${j.to}:00.`, `Aqui os turnos começam entre as ${j.from}h e as ${j.to}h.`), 1);
  if (missing(r.req).length) return toast(Q(`Not hired yet. ${L(r.n)} needs ${reqTxt(r.req)}.`, `Ainda não. Para ${L(r.n)} precisas de ${reqTxt(r.req)}.`), 1);
  if (P1.en < en) return toast(['Too tired to work. Eat something or sleep.', 'Estás cansado demais para trabalhar. Come ou dorme.'], 1);
  const pay = shiftPay(k, r), half = () => { G2.time(j.h * 30, 1); P1.en = Math.max(0, P1.en - en / 2); };
  const finish = () => {
    half(); P1.cash += pay; P1.last = k; q.s++; q.t = (q.t || 0) + 1; Snd.cash(); objective(1); Story.ev('shift', k); const nx = j.r[q.r + 1], was = q.r, up = nx && q.s >= 3 && !missing(nx.req).length; if (up) { q.r++; q.s = 0; Snd.win(); } save(); return UI.shift(k, pay, up, was);
    /* antigo:
    if (nx && q.s >= 3 && !missing(nx.req).length) { q.r++; q.s = 0; Snd.win(); UI.result(['Promotion!', 'Promoção!'], Q(`Shift done: +${eur(pay)}. From now on you are ${L(nx.n)} at ${placeName(k)}.`, `Turno feito: +${eur(pay)}. A partir de agora és ${L(nx.n)} em ${placeName(k)}.`), [[Q(`Base pay ${eur(nx.pay)}`, `Salário base ${eur(nx.pay)}`), true]]); }
    else if (nx && q.s >= 3) toast(Q(`Shift done: +${eur(pay)}. For a promotion you need ${reqTxt(nx.req)}.`, `Turno feito: +${eur(pay)}. Para seres promovido precisas de ${reqTxt(nx.req)}.`)); else toast(Q(`Shift done: +${eur(pay)}`, `Turno feito: +${eur(pay)}`)); save(); */
  };
  const evs = EVENTS.filter(e => (!e.j || e.j.includes(k)) && e !== G2.lastEv), own = evs.filter(e => e.j), ev = Math.random() < G2.evP ? (G2.lastEv = pick(own.length && Math.random() < .75 ? own : evs)) : null;
  G2.fade(() => { if (!ev) { half(); return finish(); } half(); UI.event(ev, () => G2.fade(finish, ['Back to work…', 'De volta ao trabalho…'], 700)); }, Q(`${L(r.n)}: ${ev ? 'halfway through the shift…' : j.h + ' hours later'}`, `${L(r.n)}: ${ev ? 'a meio do turno…' : j.h + ' horas depois'}`), 1000);
};
G2.evP = .6;

// ---------------------------------------------------------------- escola e universidade
const SCHOOLS = { escola: { p: 10, h: 2, en: 14, g: 1, cap: 15, need: 0, who: ['Miss Margin', '#e8b0a0', 'glasses'] }, uni: { p: 60, h: 3, en: 20, g: 3, cap: 999, need: 10, who: ['Prof. Parchment', '#d8d0b0', 'old'] } };
G2.study = k => {
  const s = SCHOOLS[k]; UI.close(); if (P1.int < s.need) return toast(Q(`The university wants at least ${s.need} intelligence. Start at the school.`, `A universidade pede pelo menos ${s.need} de inteligência. Começa pela escola.`), 1); if (P1.int >= s.cap) return toast(['You already know everything they teach here. Try the university.', 'Já sabes tudo o que aqui se ensina. Experimenta a universidade.'], 1);
  if (P1.en < s.en) return toast(['Too tired to study.', 'Estás cansado demais para estudar.'], 1); if ((P1.daily.study || 0) >= 4) return toast(['Your head is full. Come back tomorrow.', 'Já não cabe mais nada na cabeça. Volta amanhã.'], 1); if (!isTop(k) && !G2.pay(s.p)) return; Story.ev('class', k); P1.daily.study = (P1.daily.study || 0) + 1; P1.classes = (P1.classes || 0) + 1;
  G2.fade(() => { G2.time(s.h * 60, 1); P1.en -= s.en; UI.quiz(k, ok => { const g = addStat('int', s.g + (ok ? 1 : 0) + (has('brain') ? 1 : 0)); Snd[ok ? 'win' : 'ui'](); UI.result(ok ? ['Correct!', 'Certo!'] : ['Not quite', 'Não é bem isso'], ok ? ['Bonus point for paying attention.', 'Ponto extra por estares com atenção.'] : ['Wrong answer, but the class still taught you something.', 'Resposta errada, mas a aula serviu para alguma coisa.'], [[`+${g} ${L(STATS.int)}`, true]]); save(); }); }, ['In class…', 'Na aula…'], 900);
};

// ---------------------------------------------------------------- recados, destino e mensagens
const absMin = () => P1.day * 1440 + P1.min;
const ERR_TO = ['mcstick', 'pizza', 'hospital', 'ginasio', 'cafe', 'escola', 'fabrica', 'casino', 'super', 'inkcorp', 'banco', 'uni'];
function newErrand(from) { const o = ERR_TO.map(k => [k, hyp(City.b[k].door[0] - P1.x, City.b[k].door[1] - P1.y)]).filter(q => q[1] > 14), [to, d] = pick(o); P1.err = { to, w: pick(PARCELS), pay: Math.round(14 + d * .55), from, end: absMin() + 240 }; return P1.err; }
function target() { const st = Story.target(); if (G3.race) return G3.race.pts[G3.race.i]; if (P1.err) return City.b[P1.err.to].door; if (P1.wp && City.b[P1.wp]) return City.b[P1.wp].door; if (P1.wp && P1.wp.length === 2) return P1.wp; if (st) return st; return OBJ[P1.obj] ? OBJ[P1.obj][1]() : null; }
function goalTxt() { if (P1.err) { const m = Math.max(0, P1.err.end - absMin()); return Q(`Take ${P1.err.w[0]} to ${placeName(P1.err.to)} (${Math.floor(m / 60)}h${String(Math.floor(m % 60)).padStart(2, '0')} left)`, `Leva ${P1.err.w[1]}: ${placeName(P1.err.to)} (faltam ${Math.floor(m / 60)}h${String(Math.floor(m % 60)).padStart(2, '0')})`); } if (P1.wp && !DOORS[P1.wp]) return L(['Follow the arrow', 'Segue a seta']); if (P1.wp) return Q(`Follow the arrow to ${placeName(P1.wp)}`, `Segue a seta: ${placeName(P1.wp)}`); const st = Story.goal(); if (st) return st; return OBJ[P1.obj] ? L(OBJ[P1.obj][0]) : L('A cidade é tua. Vive como quiseres.'); }
function sendMsg(f, t) { P1.msgs.unshift({ f, t, d: P1.day, m: Math.floor(P1.min) }); P1.msgs.length = Math.min(P1.msgs.length, 25); P1.unread = (P1.unread || 0) + 1; Snd.tone(880, .07, 'sine', .3); Snd.tone(1175, .1, 'sine', .3, 0, .1); toast(Q(`New message from ${L(f)}`, `Nova mensagem de ${L(f)}`)); }
const US = 'Tio Traço', MSGS = [
  ['uncle1', () => P1.obj >= 1, US, ['Got you a phone. It has a map, your jobs and a radio. Press P. Do not call me, I will not know how to pick up.', 'Arranjei-te um telemóvel. Tem mapa, empregos e rádio. Carrega em P. Não me ligues, não sei atender.']],
  ['school', () => P1.obj >= 2, US, ['Want better jobs? Study. The school on the campus island is cheap. Take the bus, or cross the bridge from Golden Hill.', 'Queres melhores empregos? Estuda. A escola, na ilha do campus, é barata. Vai de autocarro ou pela ponte da Colina Dourada.']],
  ['uni', () => P1.int >= 10, ['University of Ink', 'Universidade da Tinta'], ['Dear doodle, your intelligence qualifies you for our classes. They cost more and teach more. Sincerely, Admissions.', 'Caro rabisco, a tua inteligência já dá acesso às nossas aulas. Custam mais e ensinam mais. Cumprimentos, a Secretaria.']],
  ['strong', () => P1.st >= 8, 'Treinadora HB', ['Those arms! The nightclub is looking for a bouncer. Go after 20:00.', 'Que braços! A discoteca procura segurança. Passa lá depois das 20h.']],
  ['nurse', () => P1.int >= 14, 'Dra. Borracha', ['We need nurses who can count to ten. I hear you can count to fourteen.', 'Precisamos de enfermeiros que saibam contar até dez. Consta que sabes até catorze.']],
  ['ceo', () => P1.int >= 60 && P1.ch >= 40, 'Ink Corp', ['Our CEO has retired to a cloud. The chair is warm.', 'O nosso CEO reformou-se e foi viver para uma nuvem. A cadeira ainda está quente.']],
  ['day3', () => P1.day >= 3, ['Mum', 'Mãe'], ['Are you eating? You look thin. Like a line. Love, Mum.', 'Estás a comer? Pareces magro. Um risco. Beijinhos, Mãe.']],
  ['boss', () => P1.wins >= 3, ['Unknown number', 'Número desconhecido'], ['You hit our people. We draw lines. You crossed one.', 'Bateste nos nossos. Nós traçamos linhas. Passaste uma.']],
  ['rich', () => P1.bank >= 20000, 'Vasco Escritura', ['With your balance, may I suggest a mansion? Or a boat that does not float?', 'Com esse saldo, posso sugerir uma mansão? Ou um barco que não flutua?']],
];
let slowT = 0, sayT = 0;
function update2(dt) {
  for (const e of ents) if (e.sayT > 0) e.sayT -= dt; if (P1.err && scene === City) { const d = City.b[P1.err.to].door; if (hyp(P1.x - d[0], P1.y - d[1]) < 1.9) { const e = P1.err; P1.err = null; P1.cash += e.pay; P1.runs = (P1.runs || 0) + 1; Rep.add(1); Snd.win(); const c = P1.runs % 3 === 0 ? addStat('ch', 1) : 0; toast(Q(`Delivered! +${eur(e.pay)}`, `Entregue! +${eur(e.pay)}`) + (c ? ` · +${c} ${L(STATS.ch)}` : '')); } else if (absMin() > P1.err.end) { P1.err = null; toast(['Too late. The errand is off.', 'Tarde demais. O recado ficou sem efeito.'], 1); } }
  if (P1.wp && scene === City) { const d = City.b[P1.wp] ? City.b[P1.wp].door : P1.wp; if (hyp(P1.x - d[0], P1.y - d[1]) < 1.6) P1.wp = null; }
  slowT -= dt; if (slowT < 0) { slowT = 5; for (const [id, ok, f, t] of MSGS) if (!P1.sent[id] && ok()) { P1.sent[id] = 1; sendMsg(f, t); break; } }
  // conversas soltas de quem passa perto
  sayT -= dt; if (sayT < 0) { sayT = rand(1.6, 3.6); const n = ents.filter(e => !scene.saga && !e.ko && !e.ic && !e.cat && !(e.sayT > 0) && !(e.scare > 0) && !cars.some(c => hyp(c.x - e.x, c.y - e.y) < 2.4) && hyp(e.x - P1.x, e.y - P1.y) < (scene === City ? 8 : 20)); if (n.length) { const e = pick(n), S = e.k === 'gang' ? SAY[e.g] : e.k === 'cop' ? SAY.cop : scene === City && wx.r > .5 && Math.random() < .6 ? SAY.rain : isNight() && Math.random() < .5 ? SAY.night : SAY.any; e.say = pick(Mood.line(e) || S); e.sayT = 3.4; } }
}
// quem está perto e aceita conversa
function talker() { let b = null, bd = 1.45; for (const e of ents) { if (e.ko || e.cat || e.still || e.k === 'folk' || (e.staff && e.nm) || e.scare > 0 || e.tg || (e.k === 'cop' && G3.heat > 0)) continue; if (e.k === 'gang' && (gangMad[e.g] > 0 || e.raid)) continue; const d = hyp(e.x - P1.x, e.y - P1.y); if (d < bd) { bd = d; b = e; } } return b; }
const nameOf = e => e.who || (e.who = e.k === 'gang' ? (e.boss ? GANGS[e.g].boss : pick(GANGS[e.g].nm)) : pick(NAMES));

// ---------------------------------------------------------------- autocarro
const STOPS = City.statics.filter(s => s.stop).map(s => ({ x: s.x + s.stop[0], y: s.y + s.stop[1], isl: islAt(s.x + 1, s.y + .5) || 2 }));
// ponto de referência de cada paragem: o sítio com nome mais perto
const stopNear = q => { let b = '', d = 22; for (const k in DOORS) if (DOORS[k][2] && City.b[k].door) { const e = hyp(City.b[k].door[0] - q.x, City.b[k].door[1] - q.y); if (e < d) { d = e; b = DOORS[k][2]; } } return b ? ' · ' + L(b) : ''; };
STOPS.forEach(s => City.acts.push({ x: s.x, y: s.y, r: 1.2, label: ['Take the bus (€3)', 'Apanhar o autocarro (3 €)'], fn: () => UI.bus(s) }));

// ---------------------------------------------------------------- rádio (pequeno sequenciador)
const N0 = n => 220 * Math.pow(2, n / 12);
Snd.radio = { t: 0, n: 0, tick(dt) {
  const st = P1.radio || 0; if (!running || !st || !Snd.on || !Snd.ac || scene.music) return; this.t -= dt; if (this.t > 0) return; const n = this.n++, bar = (n >> 4) % 4;
  if (st === 1) { this.t += .21; const c = [[0, 3, 7, 10], [-4, 0, 3, 7], [-7, -4, 0, 5], [-2, 2, 5, 8]][bar]; if (n % 16 === 0) c.forEach((q, i) => Snd.tone(N0(q), 2.6, 'sine', .07, 0, i * .04)); if (n % 8 === 0) Snd.tone(90, .16, 'sine', .3, 45); if (n % 8 === 4) Snd.noise(.09, .1, 2200); if (n % 3 === 0 && hash(n, 4) < .6) Snd.tone(N0(12 + [0, 3, 5, 7, 10][hash(n, 9) * 5 | 0]), .3, 'triangle', .09); }
  if (st === 2) { this.t += .125; const c = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]][bar]; Snd.tone(N0(c[n % 3] + 12), .08, 'square', .06); if (n % 4 === 0) Snd.tone(N0(c[0] - 12), .11, 'square', .09); if (n % 8 === 4) Snd.noise(.04, .1, 5000); if (n % 2 === 0) { const m = [12, 16, 19, 16, 24, 19, 16, 14][(n >> 1) % 8]; Snd.tone(N0(c[0] + m), .12, 'square', .05); } }
  if (st === 3) { this.t += n % 2 ? .13 : .25; const w = [[0, 4, 7, 9], [-2, 2, 5, 9], [-4, 0, 3, 7], [-5, -1, 2, 5]][bar]; if (n % 4 === 0) Snd.tone(N0(w[(n >> 2) % 4] - 12), .34, 'triangle', .22); if (n % 4 === 2) Snd.noise(.05, .07, 7000); if (n % 16 === 6) w.forEach(q => Snd.tone(N0(q), .5, 'sine', .06)); if (hash(n, 2) < .32) Snd.tone(N0(w[hash(n, 3) * 4 | 0] + 12), .26, 'sawtooth', .035); }
  if (this.t < -.5) this.t = 0;
} };
