'use strict';
// ---------------------------------------------------------------- estado
const $ = s => document.querySelector(s);
const newPlayer = () => ({ x: 74.9, y: 58.3, f: 1, c: '#ff8a1f', hat: '', hp: 100, arm: 0, en: 80, cash: 120, bank: 0, day: 1, min: 9 * 60, st: 0, ch: 0, inv: [{ k: 'maca', n: 2 }], ammo: 0, wpn: 'punhos', houses: [], daily: {}, obj: 0, wins: 0, bonus: 0, int: 0, name: '', trait: '', made: 0, jobs: {}, last: '', msgs: [], unread: 0, sent: {}, radio: 0, wp: null, err: null, runs: 0, chats: 0, classes: 0, cars: [], boards: [], board: '', heat: 0, rage: 0, furn: {}, store: [], paint: {}, fol: 0, ms: {}, md: {}, track: '', corners: 0, jail: 0, fallZ: 0, ate: {} });
let P1 = newPlayer(), scene = City, running = false, paused = true, outPos = null, now = 0;
const maxHp = () => 100 + P1.st * 2 + (P1.bonus || 0) - Math.min(40, P1.tar || 0);   // a força aumenta a vida máxima…
const dmgK = () => (1 + P1.st * .035) * (has('fighter') ? 1.25 : 1);   // …e o dano
const night = () => { const h = P1.min / 60; return h >= 20.5 || h < 5.5 ? 1 : h >= 18.5 ? (h - 18.5) / 2 : h < 7 ? 1 - (h - 5.5) / 1.5 : 0; };
const isNight = () => P1.min >= 20 * 60 || P1.min < 6 * 60;
let ents = [], cars = [], bullets = [], pops = [], drops = [], splats = [], waves = [];
const gangMad = { R: 0, P: 0, E: 0, S: 0, G: 0, C: 0 };
const pop = (x, y, s, c = '#fff', z = 62) => pops.push({ x, y, z, s, c, t: 1.2 });
let toastT; function toast(s, bad) { const e = $('#toast'); e.textContent = L(s); e.className = bad ? 'on bad' : 'on'; clearTimeout(toastT); toastT = setTimeout(() => e.className = '', 2800); }

// ---------------------------------------------------------------- portas
const DOORS = {
  hospital: ['S', 4.6, 'Hospital'], casino: ['S', 7, 'Casino Ás de Tinta'], disco: ['S', 4.5, 'Neon Nanquim', 20, 6], banco: ['S', 4, 'Banco Traço Forte', 8, 18], mcstick: ['S', 3.5, 'McStick'], super: ['S', 4, 'SuperRisco', 7, 23], armas: ['S', 4, 'Bang & Traço', 9, 22],
  ginasio: ['S', 4.5, 'Ginásio Grafite'], pizza: ['S', 4, 'Pizzaria do Risco'], apart: ['E', 3.5], loft: ['S', 1.75], casa: ['E', 3], estudio: ['E', 3.5], roulote: ['S', 3.1], barco: ['S', 3.8], mansao: ['S', 5.5], castelo: ['S', 5],
  uni: ['S', 6.5, ['University of Ink', 'Universidade da Tinta'], 7, 22], escola: ['S', 4.5, ['Doodle School', 'Escola do Rabisco'], 7, 19], cafe: ['E', 3, 'Inkbucks', 6, 23], dorm: ['S', 4], inkcorp: ['S', 4, 'Ink Corp', 7, 21], fabrica: ['S', 5.95, ['Pencil Factory', 'Fábrica de Lápis']], obras: ['S', 2.8, ['Site Office', 'Estaleiro'], 6, 19], contentor: ['S', 3.1],
  stand: ['S', 7, 'Auto Sketch', 8, 22], skate: ['S', 4, 'Kickline', 9, 22], mobilia: ['S', 5.5, 'FLÄTPÄK', 8, 22], esquadra: ['S', 5, ['Police Station', 'Esquadra']],
  cabel: ['S', 3.2, ['Curl Up & Dye', 'Corte & Cores'], 8, 21], penhor: ['S', 3.65, ['Last Line Pawn', 'Penhores Última Linha'], 9, 23],
  moda: ['S', 4, 'Thread & Ink', 9, 21], relojoaria: ['S', 3, 'Tick & Tock', 9, 20], praia: ['S', 3.55, ['Soggy’s Surf', 'Surf do Encharcado'], 8, 21], farol: ['S', 2.3, ['The Lighthouse', 'O Farol']], vivenda: ['S', 4.75], motel: ['S', 7.8, ['The Blank Page Motel', 'Motel A Folha em Branco']], canil: ['S', 2.5, ['Paws & Pencils', 'Patas & Lápis'], 8, 20], bici: ['S', 4.05, ['Spoke & Doodle', 'Raio & Rabisco'], 8, 21], camara: ['S', 5.5, ['Town Hall', 'Câmara Municipal'], 8, 19]
};
for (const k in DOORS) { const b = City.b[k], d = DOORS[k]; b.door = d[0] === 'S' ? [b.x + d[1], b.y + b.d + .55] : [b.x + b.w + .55, b.y + b.d - d[1]]; if (k === 'mansao') b.door[1] += .7; if (k === 'uni') b.door[1] += .9; if (k === 'esquadra') b.door[1] += 1; if (k === 'camara') b.door[1] += 1.75; City.lights.push({ x: b.door[0], y: b.door[1], r: 2.6, a: .6, c: '255,220,150' }); City.acts.push({ x: b.door[0], y: b.door[1], r: 1.15, door: k }); }
City.atms.forEach(a => City.acts.push({ x: a[0] + .25, y: a[1] + .9, r: .95, label: 'Usar ATM', fn: () => UI.atm() }));
for (const s of City.statics) if (/^bench/.test(s.k)) City.acts.push({ x: s.x + s.w / 2 + (s.w < 1 ? .5 : 0), y: s.y + s.d / 2 + (s.d < 1 ? .5 : 0), r: 1, label: 'Sentar no banco', fn: () => UI.bench() });
const HOUSE = k => HOUSES[k];
const openAt = k => { const d = DOORS[k]; if (d[3] === undefined) return true; const h = P1.min / 60; return d[3] < d[4] ? h >= d[3] && h < d[4] : h >= d[3] || h < d[4]; };
function actLabel(a) { if (a.npc) return Q('Talk to ', 'Falar com ') + L(nameOf(a.npc)); if (!a.door) return typeof a.label === 'function' ? a.label() : a.label; const h = HOUSE(a.door); if (h) return P1.houses.includes(a.door) ? 'Entrar em casa' : L`${h.n} · à venda por ${eur(h.p)}`; return openAt(a.door) ? L`Entrar: ${DOORS[a.door][2]}` : L`${DOORS[a.door][2]} · abre às ${DOORS[a.door][3]}h`; }
function useDoor(k) {
  const h = HOUSE(k); if (h && !P1.houses.includes(k)) { Snd.no(); return toast(L`Trancada. Podes comprá-la no Banco por ${eur(h.p)}.`, 1); }
  if (!h && !openAt(k)) { Snd.no(); return toast(L`Está fechado. Abre às ${DOORS[k][3]}h e fecha às ${DOORS[k][4]}h.`, 1); }
  Snd.door(); G2.fade(() => { const r = getRoom(k); outPos = [...City.b[k].door]; outPos[DOORS[k][0] === 'S' ? 1 : 0] += .2; scene = r; ents = r.npcs.map(n => ({ ...n, staff: 1, hp: 99 })); P1.x = r.exit[0]; P1.y = r.exit[1] - .7; cam.snap = 1; toast(r.name); G3.entered(k); });
}
function leaveRoom() { if (scene.id === 'cela' && absMin() < P1.jail) { Snd.no(); return toast(Q(`Locked. ${G3.left()} to go.`, `Trancada. Faltam ${G3.left()}.`), 1); } P1.jail = 0; if (scene.back) return gotoRoom(scene.back, scene.id); Snd.door(); G2.fade(() => { [P1.x, P1.y] = outPos || [75, 58]; toCity(); }); }
function toCity() { scene = City; ents = cityEnts; cam.snap = 1; }

// ---------------------------------------------------------------- habitantes
const COLS = ['#7cc0e8', '#e88ab8', '#9ad07a', '#f0d060', '#c9a0e8', '#f0a080', '#80d8c8', '#e8e0d0', '#d07070', '#8898d8'], HATS = [null, null, null, null, null, 'cap', 'bow', 'top', 'mohawk'];
const pedOk = t => t === SW || t === PL || t === DT || t === BR || t === CC;
let cityEnts = [];
function freeSpot(test, near, r) { for (let i = 0; i < 400; i++) { const x = near ? near[0] + rand(-r, r) : rand(W), y = near ? near[1] + rand(-r, r) : rand(H); if (test(at(x, y), x, y) && !hitSolid(City, x, y, .4)) return [x, y]; } return near || [75, 60]; }
function mkPed() { const [x, y] = freeSpot((t, x, y) => pedOk(t) && hyp(x - P1.x, y - P1.y) > 9); return { x, y, k: 'ped', wear: randWear(), tall: rand(.92, 1.1), umb: Math.random() < .55 ? pick(['#d63a3a', '#3f7fe0', '#f2c230', '#8a5bb0', '#2a2730', '#e95a9c']) : 0, c: pick(COLS), hat: pick(HATS), hp: 30, max: 30, ph: rand(6), f: 1, sp: rand(1.3, 2.1), t: rand(2) }; }
function mkGang(id, home, boss, raid) { const [x, y] = freeSpot(t => walk(t) && t !== RD, [home.x, home.y], home.r * .7); const gun = boss || Math.random() < .12, ty = boss || gun ? '' : pick(['', '', '', 'brute', 'run', 'run']), Gg = GANGS[id]; return { x, y, k: 'gang', g: id, boss, home, raid, ty, c: pick(Gg.skin), hat: (boss ? 'boss' : 'band') + id, body: Gg.c2, wear: { t: boss ? 'coat' : ty === 'brute' ? 'tank' : pick(['jacket', 'hoodie', 'tank']), tc: Gg.c2, b: pick(['jeans', 'joggers']), bc: '#2b2836', s: '#23212a', beard: ty === 'brute', hc: '#2b2028' }, hp: boss ? 360 : ty === 'brute' ? 150 : ty === 'run' ? 50 : 78, max: boss ? 360 : ty === 'brute' ? 150 : ty === 'run' ? 50 : 78, dmg: boss ? 12 : ty === 'brute' ? 14 : 8, wpn: gun ? 'pistola' : pick(['punhos', 'taco', 'faca']), gun, ph: rand(6), f: 1, sp: boss ? 3.1 : ty === 'brute' ? 2.3 : ty === 'run' ? 4.3 : rand(2.7, 3.3), cd: 0, t: 0, scale: boss ? 1.18 : ty === 'brute' ? 1.28 : ty === 'run' ? .9 : 1 }; }
const FOLK = [
  { x: 169.4, y: 49, c: '#9be0c8', hat: 'cap', body: '#e2573a', board: 'b2', id: 'ollie', nm: 'Ollie', ic: 'chat', fn: () => { } },
  { x: 183.4, y: 28.9, c: '#c8b0a0', hat: 'police', body: '#2b4a80', id: 'inspetora', nm: ['Inspector Ruler', 'Inspetora Régua'], ic: 'chat', fn: () => { } },
  { x: 163.4, y: 47.4, c: '#d8a878', hat: 'glasses', body: '#23212a', id: 'mecanica', nm: ['Greta Gasket', 'Greta Junta'], ic: 'chat', fn: () => { } },
  { x: 74, y: 57.6, c: '#e8e0d0', hat: 'old', body: '#8a5a3a', id: 'tio', nm: 'Tio Traço', ic: 'chat', fn: () => UI.tio() },
  { x: 72.2, y: 61.6, c: '#f0b890', hat: 'chef', id: 'ze', nm: 'Zé dos Cachorros', ic: 'burger', fn: () => UI.shop('Zé dos Cachorros', 'Cachorro quente! Bem, morno. Cachorro!', ['cachorro', 'refri', 'agua'], '#f0b890', 'chef') },
  { x: 70, y: 95.5 + 3.2, c: '#8fd0a0', hat: 'cap', id: 'ponto', nm: 'Pescador Ponto', ic: 'chat', fn: () => UI.talk('Pescador Ponto', '#8fd0a0', 'cap', 'Pesco aqui há vinte anos. Os peixes caem pela cascata e ninguém sabe onde vão parar.', []) },
  { x: 128, y: 59, c: '#f0c0d0', hat: 'top', id: 'condessa', nm: 'Condessa Régua', ic: 'chat', fn: () => UI.talk('Condessa Régua', '#f0c0d0', 'top', 'Daqui vê-se o fim do mundo. Fica mesmo a seguir à piscina.', []) },
  { x: 95.6, y: 27, c: '#8a8f9a', hat: 'glasses', id: 'porteiro', nm: 'Porteiro', ic: 'music', fn: () => UI.talk('Porteiro', '#8a8f9a', 'glasses', isNight() ? 'Está a bombar lá dentro. Cuidado com os Borrões, ficam agressivos à noite.' : 'A Neon Nanquim abre às 20h. Volta quando o céu escurecer.', []) },
  { x: 121.6, y: 103, c: '#80d0f0', hat: 'hair', id: 'dot', nm: ['Dot, eternal student', 'Dot, estudante eterna'], ic: 'chat', fn: () => UI.talk(['Dot, eternal student', 'Dot, estudante eterna'], '#80d0f0', 'hair', ['Tip: the school is €10 a class and good until 15 intelligence. After 10, the university teaches three times as much. And pay attention, there is always a question at the end.', 'Dica: a escola custa 10 € por aula e serve até 15 de inteligência. A partir de 10, a universidade ensina o triplo. E está com atenção, no fim há sempre uma pergunta.'], []) },
  { x: 41.4, y: 103, c: '#c8a070', hat: 'police', id: 'helio', nm: ['Captain Helium', 'Capitão Hélio'], ic: 'chat', fn: () => UI.talk(['Captain Helium', 'Capitão Hélio'], '#c8a070', 'police', ['She flies, technically. I tied the rope too well. Any day now.', 'Tecnicamente, voa. Apertei demais o nó. Um dia destes.'], []) },
  { x: 27.4, y: 47.2 + 1.5, c: '#d8b080', hat: 'police', id: 'margem', nm: 'Agente Margem', ic: 'chat', fn: () => UI.talk('Agente Margem', '#d8b080', 'police', 'O campo de basquete é dos Riscos. De dia rosnam, de noite mordem. Eu cá fico deste lado da rua.', []) }];
FOLK.forEach(f => { f.k = 'folk'; f.f = 1; f.ph = rand(6); f.hp = 99; City.acts.push({ x: f.x, y: f.y, r: 1.5, label: () => L`Falar: ${f.nm}`, fn: () => UI.folk(f) }); });
function populate() {
  cityEnts = [...FOLK]; for (let i = 0; i < 56; i++) cityEnts.push(mkPed()); for (let i = 0; i < 5; i++) cityEnts.push(mkCop());
  const [R1, R2, P] = City.turfs; for (let i = 0; i < 5; i++) cityEnts.push(mkGang('R', R1)); cityEnts.push(mkGang('R', R1, true)); for (let i = 0; i < 3; i++) cityEnts.push(mkGang('R', R2)); for (let i = 0; i < 5; i++) cityEnts.push(mkGang('P', P)); cityEnts.push(mkGang('P', P, true)); for (const u of City.turfs.slice(3)) { for (let i = 0; i < 5; i++) cityEnts.push(mkGang(u.id, u)); cityEnts.push(mkGang(u.id, u, true)); }
  if (scene === City) ents = cityEnts;
  cars = []; const cc = ['#d63a3a', '#4a8fe0', '#e8e0d0', '#3d8f4f', '#e06a2c', '#5b5862', '#8a5bb0', '#26a0a0', '#e9a0b8'], KD = ['car', 'taxi', 'hatch', 'van', 'car', 'pickup', 'hatch', 'police', 'car'], CK = { taxi: '#f2c230', van: '#4b5a8a', police: '#f3f1ea', bus: '#e06a2c' };
  City.paths.forEach((p, i) => { const n = [8, 4, 4, 6, 6, 4, 4][i]; for (let k = 0; k < n; k++) { const kind = k === 0 && ![2, 3, 6].includes(i) ? 'bus' : KD[(k * 2 + i * 3) % 9]; cars.push({ p, s: p.len * k / n, v: 0, w: 0, kind, hl: kind === 'bus' ? 2.8 : kind === 'van' ? 1.6 : 1.4, c: CK[kind] || pick(cc) }); } });
  cars.forEach(carPos);
}
// o carro segue os dois eixos sobre o caminho: a carroçaria roda aos poucos e nunca fica atravessada
function carPos(c) { const h = c.hl * .62, a = c.p.at(c.s + h), b = c.p.at(c.s - h), dx = a[0] - b[0], dy = a[1] - b[1], d = hyp(dx, dy) || 1; c.x = (a[0] + b[0]) / 2; c.y = (a[1] + b[1]) / 2; c.dx = dx / d; c.dy = dy / d; c.a = Math.atan2(dy, dx); }

function tryMove(e, dx, dy, r = .24) {
  const ok = (x, y) => (scene === City ? e === P1 && !G3.car ? !hitRail(x, y) : walk(at(x + Math.sign(dx) * r, y)) && walk(at(x, y + Math.sign(dy) * r)) && walk(at(x, y)) : x > r && y > r && x < scene.w - r && y < scene.h - r) && !hitSolid(scene, x, y, r);
  if (hitSolid(scene, e.x, e.y, r * .6)) { e.x += dx; e.y += dy; return true; } // já está preso: deixa sair
  let m = false; if (dx && ok(e.x + dx, e.y)) { e.x += dx; m = true; } if (dy && ok(e.x, e.y + dy)) { e.y += dy; m = true; } return m;
}
function step(e, tx, ty, sp, dt) { const dx = tx - e.x, dy = ty - e.y, d = hyp(dx, dy); if (d < .12) { e.mv = 0; return true; } const m = Math.min(d, sp * dt); const ok = tryMove(e, dx / d * m, dy / d * m); e.mv = 1; e.ph += dt * sp * 3.6; const sx = dx - dy; if (Math.abs(sx) > .05) e.f = sx > 0 ? 1 : -1; if (!ok) e.stuck = (e.stuck || 0) + dt; else e.stuck = 0; return false; }
const sees = (e, o, r) => o && !o.ko && !o.dead && hyp(e.x - o.x, e.y - o.y) < r;

function updPed(e, dt) {
  if (e.scare > 0) { e.scare -= dt; const a = Math.atan2(e.y - e.sy, e.x - e.sx); if (!e.fx || e.stuck > .2) { const q = a + rand(-1.2, 1.2); e.fx = Math.cos(q); e.fy = Math.sin(q); e.stuck = 0; } step(e, e.x + e.fx * 2, e.y + e.fy * 2, 4.4, dt); return; } e.fx = 0;
  e.t -= dt; if (e.goal) { if (step(e, e.goal[0], e.goal[1], e.sp, dt) || e.stuck > .5) { e.goal = null; e.t = rand(.2, 2.6); e.mv = 0; } return; }
  e.mv = 0; if (e.t > 0) return;
  const a = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), n = rand(3, 13), cross = Math.random() < .2; let d = 0; for (let i = .5; i < n; i += .5) { const x = e.x + a[0] * i, y = e.y + a[1] * i, t = at(x, y); if (hitSolid(City, x, y, .3)) break; if (pedOk(t)) d = i; else if (!(cross && t === RD)) break; }
  if (d > 1) e.goal = [e.x + a[0] * d, e.y + a[1] * d]; else e.t = .3;
}
function updGang(e, dt) {
  e.cd -= dt; if (e.stun > 0) { e.stun -= dt; e.hitT = 0; e.mv = 0; return; } if (e.hitT > 0 && (e.hitT -= dt) <= 0 && (e.atk = 1) && hyp(e.hitO.x - e.x, e.hitO.y - e.y) < 1.5) hurt(e.hitO, e.dmg + rand(3), e);
  const nearT = hyp(P1.x - e.home.x, P1.y - e.home.y) < e.home.r + 1.5; let tg = null;
  const angry = gangMad[e.g] > 0 || (isNight() && nearT && !P1.daily['ok' + e.g]);
  if (angry && !P1.dead && sees(e, P1, gangMad[e.g] > 0 ? 13 : 8)) tg = P1;
  if (!tg) { let b = 9; for (const o of ents) if (o.k === 'gang' && o.g !== e.g && !o.ko) { const d = hyp(o.x - e.x, o.y - e.y); if (d < b) { b = d; tg = o; } } }
  if (tg && hyp(e.x - e.home.x, e.y - e.home.y) < 20) {
    const d = hyp(tg.x - e.x, tg.y - e.y); let n = 0; for (const o of ents) if (o !== e && o.k === 'gang' && o.tg === tg && !o.ko && hyp(tg.x - o.x, tg.y - o.y) < d) n++; e.tg = tg; const rg = e.gun ? 6 : n < 3 ? 1.05 : 2.6 + n * .15; e.f = (tg.x - e.x) - (tg.y - e.y) > 0 ? 1 : -1;
    if (d > rg) step(e, tg.x, tg.y, e.sp, dt); else { e.mv = 0; if (e.cd <= 0 && (e.gun ? n < 6 : n < 3)) { e.cd = e.gun ? rand(1, 1.7) : rand(.65, 1.1); e.atk = 1; if (e.gun) { fire(e, Math.atan2(tg.y - e.y, tg.x - e.x) + rand(-.13, .13), e.dmg * .8, 9); } else { Snd.swing(); e.hitT = tg === P1 ? (e.ty === 'brute' ? .62 : .4) : .15; e.hitO = tg; if (tg === P1) e.atk = 0; } } }
    return;
  } e.tg = null;
  e.t -= dt; if (e.goal) { if (step(e, ...e.goal, 1.3, dt) || e.stuck > .4) { e.goal = null; e.t = rand(1, 5); e.mv = 0; } return; } e.mv = 0;
  if (e.t <= 0) { const h = e.home, a = rand(6.3), r = rand(h.r * .7), x = h.x + Math.cos(a) * r, y = h.y + Math.sin(a) * r, t = at(x, y); if (walk(t) && t !== RD && !hitSolid(City, x, y, .3)) e.goal = [x, y]; else e.t = .1; }
}
function hurt(t, dmg, from) {
  if (t === P1) {
    if (G3.car && from && from.k) dmg *= .3; if (P1.dead || P1.inv0 > 0 || P1.fallZ > 0 || P1.off > 0) return; G3.took(from); if (has('fighter')) dmg *= .8; const a = Math.min(P1.arm, dmg * .6); P1.arm -= a; dmg -= a; P1.hp -= dmg; P1.flash = .15; Snd.hit(); shake = 5; pop(P1.x, P1.y, '-' + Math.ceil(dmg), '#ff6a5e'); splat(P1.x, P1.y); if (P1.hp <= 0) die(); return;
  }
  if (t.ko || t.k === 'folk') { if (t.k === 'folk' && from === P1) toast(L`${t.nm} desvia-se com elegância. Melhor não.`); return; }
  t.hp -= dmg; t.flash = .12; Snd.hit(); pop(t.x, t.y, Math.ceil(dmg), from === P1 ? '#ffe07a' : '#ddd'); splat(t.x, t.y);
  if (from === P1) { if (t.k === 'gang') gangMad[t.g] = 14; for (const o of ents) if (o.k === 'ped' && hyp(o.x - t.x, o.y - t.y) < 8) { o.scare = 4; o.sx = P1.x; o.sy = P1.y; o.fx = 0; } }
  else if (from && from.k === 'gang') for (const o of ents) if (o.k === 'ped' && hyp(o.x - t.x, o.y - t.y) < 6) { o.scare = 3; o.sx = t.x; o.sy = t.y; o.fx = 0; }
  G3.dealt(t, from, dmg); if (t.hp <= 0) {
    t.ko = .01; G3.down(t, from); t.koT = 7; t.mv = 0; t.goal = null; if (from !== P1) return;
    const v = t.boss ? rand(180, 320) | 0 : t.k === 'gang' ? rand(14, 48) | 0 : rand(4, 20) | 0; drops.push({ x: t.x + .3, y: t.y + .3, v, t: 60 }); if (t.k === 'gang' && Math.random() < .3) drops.push({ x: t.x - .3, y: t.y + .2, k: 'muni', t: 60 });
    if (t.k === 'cop') { } else if (t.crook || t.tgt || t.k === 'mark' || t.decoy) { } else if (t.k === 'ped') { addStat('ch', -1); toast('Atacaste um civil. Isso não ajuda a tua reputação.', 1); } else { P1.wins++; if (t.boss) { toast(Q(`You beat ${L(GANGS[t.g].boss)}, boss of ${L(GANGS[t.g].n)}!`, `Derrotaste ${L(GANGS[t.g].boss)}, chefe de ${L(GANGS[t.g].n)}!`)); Snd.win(); objective(6); } }
  }
}
function splat(x, y) { splats.push({ x: x + rand(-.5, .5), y: y + rand(-.5, .5), r: rand(3, 8), s: rand(100) | 0, t: 30, sc: scene }); if (splats.length > 60) splats.shift(); }
function die() {
  P1.dead = 1; P1.ko = .01; Snd.tone(300, .9, 'sawtooth', .3, 60);
  setTimeout(() => G2.fade(() => { const lost = Math.floor(P1.cash * .25); P1.cash -= lost; P1.hp = maxHp() * .6; P1.en = Math.max(P1.en, 40); P1.dead = 0; P1.ko = 0; P1.arm = 0; for (const q in gangMad) gangMad[q] = 0; G3.heat = 0; G3.car = null; G2.time(360); const d = City.b.hospital.door; P1.x = d[0]; P1.y = d[1] + .6; toCity(); UI.talk('Enf. Algodão', '#f0d0c0', 'nurse', lost ? L`Encontrámos-te todo borrado na rua. Desapareceram ${eur(lost)} da tua carteira. O que está no banco está seguro.` : 'Encontrámos-te todo borrado na rua. Tem mais cuidado.', []); save(); }), 1400);
}
function fire(e, a, dmg, rg) { const g = hyp(1, 0); bullets.push({ x: e.x + Math.cos(a) * .5 * g, y: e.y + Math.sin(a) * .5, dx: Math.cos(a), dy: Math.sin(a), d: rg, dmg, from: e }); e.muz = .07; Snd.shot(); }
const enemies = o => o.k === 'gang' || o.k === 'ped' || o.k === 'folk' || o.k === 'cop' || o.k === 'mark';
function attack(aim) {
  if (paused || P1.dead) return; if (scene !== City) { if (!attack.t || now - attack.t > 3) { attack.t = now; toast('Aqui dentro não. Há regras.'); } return; } const w = itemOf(P1.wpn); if (P1.cd > 0) return;
  let a; if (aim) a = Math.atan2(aim[1] - P1.y, aim[0] - P1.x); else { let b = w.gun ? w.rg : 2.4, t = null; for (const o of ents) if ((o.k === 'gang' || o.crook || o.tgt) && !o.ko) { const d = hyp(o.x - P1.x, o.y - P1.y); if (d < b) { b = d; t = o; } } a = t ? Math.atan2(t.y - P1.y, t.x - P1.x) : P1.dir || 0; }
  P1.dir = a; const sx = (Math.cos(a) - Math.sin(a)) * TW, sy = (Math.cos(a) + Math.sin(a)) * TH; P1.f = sx >= 0 ? 1 : -1; P1.aimA = Math.atan2(sy, Math.abs(sx)); P1.cd = w.cd; P1.atk = 1;
  if (w.gun) { if (P1.ammo <= 0) { P1.cd = .4; Snd.tick(); return toast('Sem munições. Compra na Bang & Traço ou muda de arma com Q.', 1); } P1.ammo--; for (let i = 0; i < (w.n2 || 1); i++) fire(P1, a + rand(-w.sp, w.sp), w.dmg, w.rg); shake = 3; for (const o of ents) if (o.k === 'ped' && sees(P1, o, 11)) { o.scare = 4; o.sx = P1.x; o.sy = P1.y; o.fx = 0; } return; }
  Snd.swing(); const tired = P1.en < 8 ? .5 : 1; P1.en = Math.max(0, P1.en - .1);
  for (const o of ents) if (enemies(o) && !o.ko) { const dx = o.x - P1.x, dy = o.y - P1.y, d = hyp(dx, dy); if (d < w.rg && Math.cos(Math.atan2(dy, dx) - a) > .35) { hurt(o, w.dmg * dmgK() * tired * rand(.85, 1.15), P1); if (o.k !== 'folk') tryMove(o, dx / (d || 1) * w.kb, dy / (d || 1) * w.kb); } }
}

// ---------------------------------------------------------------- ações com tempo e dinheiro
const G2 = {
  time(m, asleep) {
    const old = P1.min; P1.min += m; if (!asleep) P1.en = Math.max(0, P1.en - m / (has('owl') && isNight() ? 20 : 12.5));
    while (P1.min >= 1440) { P1.min -= 1440; P1.day++; P1.daily = {}; G3.newDay(); const j = Math.min(5000, Math.floor(P1.bank * (has('saver') ? .02 : .01) * (isTop('banco') ? 2 : 1))); if (j) { P1.bank += j; setTimeout(() => toast(L`Juros do banco: +${eur(j)}`), 900); } }
    if (old < 1320 && P1.min >= 1320) raid(); if (P1.min > 360 && P1.min < 1200 && cityEnts.some(e => e.raid)) cityEnts = cityEnts.filter(e => !e.raid), scene === City && (ents = cityEnts);
  },
  pay(n, why) { if (P1.cash < n) { Snd.no(); toast(P1.bank >= n ? L`Precisas de ${eur(n)} em dinheiro. Há um ATM por perto.` : L`Precisas de ${eur(n)} em dinheiro.`, 1); return false; } P1.cash -= n; Snd.cash(); return true; },
  off: () => Math.min(.2, P1.ch * .01) + (has('charm') ? .1 : 0), price: k => Math.max(1, Math.ceil(ITEMS[k].p * (1 - G2.off()) * (scene !== City && isTop(scene.id) ? .5 : 1))), house: k => Math.round(HOUSES[k].p * (has('saver') ? .95 : 1) * (isTop('obras') ? .9 : 1)),
  give(k, n = 1) { if (k === 'muni') { P1.ammo += 20 * n; return true; } const s = P1.inv.find(i => i.k === k && i.n < 10 && ITEMS[k].k !== 'arma'); if (s) { s.n += n; return true; } if (P1.inv.length >= 20) { toast('A mochila está cheia.', 1); return false; } P1.inv.push({ k, n }); return true; },
  buy(k) { const p = G2.price(k); if (ITEMS[k].k === 'arma' && P1.inv.some(i => i.k === k)) return toast('Já tens esta arma.', 1); if (P1.inv.length >= 20 && k !== 'muni' && !P1.inv.some(i => i.k === k && i.n < 10)) return toast('A mochila está cheia.', 1); if (!G2.pay(p)) return; G2.give(k); toast(L`${ITEMS[k].n} na mochila.`); if (ITEMS[k].k === 'arma') objective(5); },
  use(i) {
    const s = P1.inv[i]; if (!s) return; const it = ITEMS[s.k];
    if (it.k === 'arma') { P1.wpn = P1.wpn === s.k ? 'punhos' : s.k; Snd.ui(); return; }
    if (it.k === 'usar') { if (s.k === 'colete') { P1.arm = 50; toast('Colete vestido: 50 de armadura.'); } if (s.k === 'flor') { const c = addStat('ch', 1); toast(L`Cheiras a primavera. +${c} carisma.`); } if (s.k === 'livro') { const c = addStat('ch', 2); G2.time(90); toast(L`Leste até ao fim. +${c} carisma.`); } }
    else { const f = has('foodie') ? 1.5 : 1, en = Math.round((it.en || 0) * f), hp = Math.round((it.hp || 0) * (it.hp > 0 ? f : 1)); P1.en = clamp(P1.en + en, 0, 100); P1.hp = clamp(P1.hp + hp, 1, maxHp()); Snd.eat(); pop(P1.x, P1.y, [en && '+' + en + Q(' energy', ' energia'), hp && (hp > 0 ? '+' : '') + hp + Q(' life', ' vida')].filter(Boolean).join('  '), '#b9f59a'); if (s.k === 'mocktail') G2.daily('mock', () => { addStat('ch', 1); }); }
    if (--s.n <= 0) P1.inv.splice(i, 1);
  },
  daily(k, fn, no) { if (P1.daily[k]) { no && toast(no); return false; } P1.daily[k] = 1; fn(); return true; },
  fade(fn, msg, hold = 0) { const f = $('#fade'); paused = true; f.querySelector('p').textContent = L(msg || ''); f.className = 'on'; setTimeout(() => { fn(); setTimeout(() => { f.className = ''; if (!UI.open) paused = false; }, hold + 120); }, 330); },
  train() { if (P1.en < 25) return toast('Sem energia para treinar.', 1); if (P1.daily.gym >= 3) return toast('Os músculos pedem descanso. Volta amanhã.', 1); if (!isTop('ginasio') && !G2.pay(8)) return; P1.daily.gym = (P1.daily.gym || 0) + 1; G2.fade(() => { G2.time(60); P1.en -= 18; const n = addStat('st', has('athlete') ? 2 : 1); toast(L`+${n} força (agora ${P1.st}). Mais dano e mais vida.`); }, 'Um, dois, três… mais uma!', 700); },
  dance() { if (P1.en < 12) return toast('As pernas já não respondem. Descansa.', 1); P1.pose = 'dance'; P1.danceT = 4; setTimeout(() => { G2.time(45); P1.en = Math.max(0, P1.en - 8); if (!G2.daily('dance', () => { const c = addStat('ch', 2); toast(L`Arrasaste na pista! +${c} carisma.`); })) toast('Boa dança! O bónus de carisma é um por noite.'); }, 4000); },
  sleep(id) { const h = HOUSE(id), m = ((7 * 60 - P1.min) + 1440) % 1440 || 1440; UI.close(); Snd.sleep(); G2.fade(() => { G2.time(m, 1); P1.en = Math.min(100, Math.max(P1.en, h.en) + comfort(id) * .6); P1.bonus = h.bonus + Math.round(comfort(id)); P1.hp = Math.min(maxHp(), P1.hp + h.hp); toast(L`Bom dia! São 7h do dia ${P1.day}.` + (h.bonus ? L` Descanso de luxo: +${h.bonus} de vida máxima.` : '')); objective(4); save(); }, 'Zzz…', 1500); },
  nap(id) { const h = HOUSE(id); UI.close(); Snd.sleep(); G2.fade(() => { G2.time(180, 1); P1.en = Math.min(100, P1.en + h.en * .4); P1.hp = Math.min(maxHp(), P1.hp + h.hp * .3); toast('Uma sesta de três horas. Que maravilha.'); }, 'Só cinco minutos…', 900); },
  rough() { const m = ((7 * 60 - P1.min) + 1440) % 1440 || 1440; UI.close(); Snd.sleep(); G2.fade(() => { G2.time(m, 1); P1.en = Math.max(P1.en, 50); P1.hp = Math.max(5, P1.hp - 5); P1.bonus = 0; if (Math.random() < .35 && P1.cash > 10) { const l = Math.ceil(P1.cash * .25); P1.cash -= l; toast(L`Dormiste mal e alguém te levou ${eur(l)}. Uma casa dava jeito.`, 1); } else toast('Acordaste com as costas em ziguezague. Uma casa dava jeito.'); save(); }, 'Zzz… (está frio)', 1300); },
};
function raid() { const t = City.turfs[0]; for (let i = 0; i < 3; i++) { const e = mkGang('P', t, false, true); const p = freeSpot(q => q === SW || q === CC, [28, 52], 3); e.x = p[0]; e.y = p[1]; cityEnts.push(e); } if (scene === City) ents = cityEnts; toast('Guerra de gangues: os Borrões estão a invadir o Bairro do Carvão!', 1); }

// ---------------------------------------------------------------- objetivos
const OBJ = [
  ['Fala com o Tio Traço, na praça', () => [74, 57.6], 0], ['Faz um turno de trabalho no McStick', () => City.b.mcstick.door, 50], ['Deposita dinheiro num ATM', () => City.atms.map(a => [a[0] + .4, a[1] + 1]).sort((a, b) => hyp(a[0] - P1.x, a[1] - P1.y) - hyp(b[0] - P1.x, b[1] - P1.y))[0], 80],
  ['Compra a tua primeira casa no Banco (a roulote custa 600 €)', () => City.b.banco.door, 100], ['Dorme até de manhã na tua casa', () => P1.houses.length ? City.b[P1.houses[0]].door : City.b.banco.door, 80], ['Compra uma arma na Bang & Traço', () => City.b.armas.door, 100], ['Derrota o chefe de um gangue', () => [33, 58.5], 500], ['Compra o Castelo do Barão', () => City.b.castelo.door, 0]];
function objective(i) { if (P1.obj !== i) return; P1.obj++; const r = OBJ[i][2]; if (r) { P1.cash += r; setTimeout(() => { toast(L`Objetivo cumprido: +${eur(r)}`); Snd.win(); }, 1200); } if (P1.obj === 5 && P1.inv.some(s => ITEMS[s.k].k === 'arma')) objective(5); if (P1.obj === 7 && P1.houses.includes('castelo')) objective(7); if (P1.obj >= OBJ.length) setTimeout(() => UI.talk('Tio Traço', '#e8e0d0', 'old', 'Do banco da praça ao trono do Barão. A cidade é tua. Agora diz lá: o que vais desenhar a seguir?', []), 2500); }

// ---------------------------------------------------------------- gravação
let KEY = 'stickworld-save-1';
const pack = () => { const { x, y, ...r } = P1, o = scene === City ? [x, y] : outPos || [75, 58]; return { ...r, heat: G3.heat, x: o[0], y: o[1], mv: 0, pose: 0, dead: 0, ko: 0 }; };
function save() { if (running && !P1.dead) try { localStorage.setItem(KEY, JSON.stringify(pack())); } catch (e) { } }
function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }

// ---------------------------------------------------------------- controlos
const keys = {}; let joy = null, mouse = null, fireHeld = false;
function curAct() { if (P1.dead || P1.fallZ > 0 || P1.off > 0) return null; if (G3.car) return G3.outAct; if (G3.place) return G3.placeAct; let b = null, bd = 9; if (scene !== City) { const d = hyp(P1.x - scene.exit[0], P1.y - scene.exit[1]); if (d < .85) return { exit: 1 }; } for (const a of scene.acts) { if (a.off && a.off()) continue; const d = hyp(P1.x - a.x, P1.y - a.y); if (d < a.r && d / a.r < bd) { bd = d / a.r; b = a; } } if (scene === City) { const c = G3.nearCar(); if (c && !(b && b.door && bd < .6)) return c; } if (!b) { const e = talker(); if (e) return { npc: e }; } return b; }
function interact() { const a = curAct(); if (!a) return; if (a.exit) return leaveRoom(); if (a.door) return useDoor(a.door); Snd.ui(); if (a.npc) return UI.person(a.npc); a.fn(); }
function cycle() { if (G3.place) { P1.store.push(G3.place.k); G3.place = null; return toast(['Back in storage.', 'De volta ao armazém.']); } const l = ['punhos', ...P1.inv.filter(i => ITEMS[i.k].k === 'arma').map(i => i.k)]; P1.wpn = l[(l.indexOf(P1.wpn) + 1) % l.length]; Snd.ui(); toast(L`Arma: ${itemOf(P1.wpn).n}`); }
addEventListener('keydown', e => {
  if (!running || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase();
  if (UI.open) { if (k === 'escape' || (k === 'i' && UI.open === 'inv') || (k === 'm' && UI.open === 'map') || (k === 'c' && UI.open === 'id') || (k === 'p' && UI.open === 'phone')) UI.close(); else if (/^[1-9]$/.test(k)) { const b = document.querySelectorAll('#panel .opts button')[k - 1]; b && b.click(); } if (k === 'escape') e.preventDefault(); return; }
  if (/^arrow| /.test(k)) e.preventDefault(); if (e.repeat || paused) { keys[k] = true; return; } keys[k] = true; Snd.init();
  if (k === 'e' || k === 'enter') { if (k === 'enter' && document.activeElement && document.activeElement.tagName === 'BUTTON') return; interact(); } if (k === 'i' || k === 'tab') { e.preventDefault(); UI.inv(); } if (k === 'm') UI.map(); if (k === 'q') Wheel.open(); if (k === 'g' && G3.car) G3.getOut(); if (k === 'escape' || k === 'p') UI.phone(); if (k === 'c') UI.id(); if (k === 'f') quickEat(); if (k === 'v') G3.skate(); if (k === 'r') G3.dodge(); if (k === 'x') G3.burst(); if (k === 'h' && G3.car) G3.horn(); if (/^[1-5]$/.test(k)) { const a = P1.inv[k - 1]; a && G2.use(+k - 1); }
});
function quickEat() { let bi = -1, bs = 0; P1.inv.forEach((s, i) => { const t = ITEMS[s.k]; if (!t.k) { const v = Math.min(t.en || 0, 100 - P1.en) + Math.min(t.hp || 0, maxHp() - P1.hp); if (v > bs) { bs = v; bi = i; } } }); bi < 0 ? toast('Não tens nada útil para comer.', 1) : G2.use(bi); }
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false); addEventListener('blur', () => { for (const k in keys) keys[k] = false; fireHeld = false; });

// ---------------------------------------------------------------- simulação
let shake = 0, saveT = 0, beatT = 0, beatN = 0, resp = [];
function update(dt) {
  now += dt; G2.time(dt * 1.6);
  if (P1.en <= 0) { P1.hp -= dt * .8; if (!P1.warn) { P1.warn = 1; toast('Estás esgotado! Come ou dorme antes que seja tarde.', 1); } if (P1.hp <= 0 && !P1.dead) die(); } else P1.warn = 0;
  P1.cd = Math.max(0, (P1.cd || 0) - dt); for (const q in gangMad) gangMad[q] = Math.max(0, gangMad[q] - dt);
  P1.gun = itemOf(P1.wpn).gun;
  // jogador
  if (scene === City) World4.feet(dt); if (P1.off > 0) World4.drop(dt); else if (P1.fallZ > 0) G3.fall(dt); else if (G3.car) G3.drive(dt); else if (!P1.dead && !P1.hid && !(P1.dashT > 0)) {
    let ix = 0, iy = 0; if (keys.w || keys.arrowup) iy--; if (keys.s || keys.arrowdown) iy++; if (keys.a || keys.arrowleft) ix--; if (keys.d || keys.arrowright) ix++; if (joy) { ix = joy[0]; iy = joy[1]; }
    const l = hyp(ix, iy); P1.mv = 0; P1.ph = (P1.ph || 0) + dt * 5;
    if (P1.danceT > 0) { P1.danceT -= dt; if (P1.danceT <= 0 || l > .2) { P1.pose = 0; P1.danceT = 0; } }
    if (l > .2 && !P1.danceT) { const run = (keys.shift || joy && (Go.me ? l > .92 : Ride.run && l > .5)) && P1.en > 3, sk = G3.on(), sp = P1.swim ? (run ? 3.6 : 2.5) * (P1.wear && P1.wear.b === 'trunks' ? 1.35 : 1) : sk ? G3.boardV(dt) : (run ? 6.6 * (P1.wear && P1.wear.b === 'joggers' ? 1.08 : 1) : 4.1) * (Vice.on === 't_arco' ? 1.25 : 1); if (run && !sk) P1.en = Math.max(0, P1.en - dt * (P1.swim ? .3 * Math.max(.3, 1 - (P1.lung || 0) * .08) : .1 * Math.max(.4, 1 - (P1.legs || 0) * .05))); ix /= l; iy /= l; let [wx, wy] = unIso(ix * 1, iy * .62); const q = hyp(wx, wy); wx /= q; wy /= q; tryMove(P1, wx * sp * dt, wy * sp * dt); P1.mv = sk ? 0 : 1; P1.ph += sk ? 0 : dt * sp * 3 - dt * 5; if (!(P1.atk > 0)) { P1.dir = Math.atan2(wy, wx); if (Math.abs(ix) > .15) P1.f = ix > 0 ? 1 : -1; P1.aimA = Math.atan2(iy * .5, Math.abs(ix) + .01) * .6; } }
    if (fireHeld) attack(mouse && !joy ? toWorld(mouse[0], mouse[1]) : null); else if (keys[' ']) G3.on() ? G3.ollie() : attack();
  }
  for (const e of [P1, ...ents]) { if (e.atk > 0) e.atk -= dt * 4.5; if (e.flash > 0) e.flash -= dt; if (e.muz > 0) e.muz -= dt; if (e.ko && e.ko < 1 && !e.still) e.ko = Math.min(1, e.ko + dt * 4); }
  if (scene === City) {
    const crowd = isNight() ? 34 : 56; let peds = 0;
    for (let i = ents.length - 1; i >= 0; i--) {
      const e = ents[i]; if (e.upd && !e.ko) { e.upd(e, dt); continue; } if (e.k === 'folk') { if (e.away) continue; e.ph += dt * 5; if (sees(e, P1, 3)) e.f = (P1.x - e.x) - (P1.y - e.y) > 0 ? 1 : -1; continue; }
      const far = hyp(e.x - P1.x, e.y - P1.y); if (e.k === 'ped') peds++;
      if (e.ko) { e.koT -= dt; if (e.koT <= 0) { ents.splice(i, 1); if (e.k === 'gang' && !e.raid && !e.norsp) resp.push({ t: 120, a: [e.g, e.home, e.boss] }); } continue; }
      if (far > 34 && (frame + i) % 6) continue; const d2 = far > 34 ? dt * 6 : dt; e.k === 'ped' ? updPed(e, d2) : e.k === 'cop' ? updCop(e, d2) : updGang(e, d2);
      if (e.k === 'ped' && peds > crowd && far > 26 && !e.keep && !e.tgt && !e.enc) ents.splice(i, 1);
    }
    if (peds < crowd && Math.random() < dt) ents.push(mkPed());
    for (let i = resp.length - 1; i >= 0; i--) { const r = resp[i]; r.t -= dt; if (r.t <= 0 && hyp(P1.x - r.a[1].x, P1.y - r.a[1].y) > 16) { ents.push(mkGang(...r.a)); resp.splice(i, 1); } }
    updCars(dt); updBullets(dt);
    for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.t -= dt; if (hyp(d.x - P1.x, d.y - P1.y) < .8 && !P1.dead) { if (d.v) { P1.cash += d.v; pop(P1.x, P1.y, '+' + eur(d.v), '#9af0a0'); Snd.cash(); } else { P1.ammo += 10; pop(P1.x, P1.y, L('+10 munições'), '#ffe07a'); Snd.ui(); } drops.splice(i, 1); } else if (d.t < 0) drops.splice(i, 1); }
  } else { for (const e of ents) e.ph += dt * (e.pose === 'dance' ? (scene.music ? Club.rate() : 6) : 4); if (scene.hide) Lair.tick(dt); }
  for (let i = pops.length - 1; i >= 0; i--) { pops[i].t -= dt; pops[i].z += dt * 34; if (pops[i].t <= 0) pops.splice(i, 1); } for (let i = splats.length - 1; i >= 0; i--) if ((splats[i].t -= dt) < 0) splats.splice(i, 1);
  if ((scene === City && isNight() && hyp(P1.x - 94.5, P1.y - 26) < 9)) { beatT -= dt; if (beatT <= 0) { beatT += .238; const v = Snd.out && Snd.out.gain; if (v) v.value = .12; Snd.beat(beatN++); if (v) v.setValueAtTime(.25, Snd.ac.currentTime + .15); } if (beatT < -1) beatT = 0; }
  update2(dt); G3.update(dt); saveT += dt; if (saveT > 15) { saveT = 0; save(); }
}

// quem vem na outra faixa numa curva parece estar à frente: compara-se com o rumo da estrada nesse ponto, e não com o do carro
function oncoming(c, o) { if (o.p === c.p && Math.abs(o.s - c.s) < 9) return false; const d = hyp(o.x - c.x, o.y - c.y); if (d > 11) return false; let b = 0, bd = 1e9; for (let u = 0; u < d + 4; u += .8) { const q = c.p.at(c.s + u), e = hyp(q[0] - o.x, q[1] - o.y); if (e < bd) { bd = e; b = u; } } const q = c.p.at(c.s + b), r = c.p.at(c.s + b + .6), l = hyp(r[0] - q[0], r[1] - q[1]) || 1; return ((r[0] - q[0]) * o.dx + (r[1] - q[1]) * o.dy) / l < -.35 && bd > .8; }
function updCars(dt) {
  sigT += dt;
  for (const c of cars) {
    let lim = 7.2, block = null, red = 0; const near = (x, y, w, h, hd) => { const ex = x - c.x, ey = y - c.y; if (Math.abs(ex) > 11 || Math.abs(ey) > 11) return 99; const f = ex * c.dx + ey * c.dy, r = Math.abs(ey * c.dx - ex * c.dy); return f > .3 && r < w ? f - c.hl - h : 99; };
    for (const o of cars) if (o !== c && c.dx * o.dx + c.dy * o.dy > -.55 && !oncoming(c, o)) { const f = near(o.x, o.y, 1.15, o.hl); if (f < 4 && !(c.w > 5 && o.p !== c.p)) { lim = Math.min(lim, f < .7 ? 0 : f * 1.6); block = o; } }
    for (const o of P1.cars) if (o !== G3.car) { const f = near(o.x, o.y, 1.1, 1.3); if (f < 4 && !(c.w > 5)) { lim = Math.min(lim, f < .7 ? 0 : f * 1.6); block = o; } }
    for (const e of [P1, ...ents]) if (!e.ko) { const f = near(e.x, e.y, 1, .2); if (f < 3) { lim = Math.min(lim, f < 1.1 ? 0 : 2.5); block = e; } }
    // semáforo: trava antes da linha
    for (const q of c.p.stops) { let d = q.s - c.s; if (d < -c.p.len / 2) d += c.p.len; d -= 2.5 + c.hl; if (d > -.7 && d < 9) { const st = sigState(q.sig, q.d); if (st === 'r' || (st === 'y' && d > c.v * c.v / 22)) { lim = Math.min(lim, d < .15 ? 0 : Math.sqrt(9 * d)); if (d < 1) red = 1; } } }
    // abranda conforme a curva que vem aí
    const a = c.p.at(c.s + c.hl + .4), b = c.p.at(c.s + c.hl + 1.4), q = c.p.at(c.s + c.hl + 2.4), k = Math.abs(Math.atan2(q[1] - b[1], q[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])), kk = Math.min(k, 6.283 - k); if (kk > .12) lim = Math.min(lim, 3.1);
    c.brk = c.v - lim > .6 || lim < .3; c.v = Math.max(0, c.v + clamp(lim - c.v, -15 * dt, 4.5 * dt));
    c.red = red || (block && block.red && lim < .8); if (c.v < .2 && block && lim < .5 && !c.red) { c.w += dt; if (block === P1 && c.w > 1.2 && c.w < 1.2 + dt * 1.5) { Snd.tone(420, .25, 'square', .25); Snd.tone(520, .25, 'square', .2); } } else if (c.w > 0) c.w = c.w > 5 && c.w < 7 ? c.w + dt : 0;
    c.s = (c.s + c.v * dt) % c.p.len; carPos(c);
    if (P1.dead || scene !== City || !running || G3.car) continue; const ex = P1.x - c.x, ey = P1.y - c.y, f = ex * c.dx + ey * c.dy, r = ey * c.dx - ex * c.dy, hf = c.hl + .2, hr = .9;
    if (Math.abs(f) < hf && Math.abs(r) < hr) { if (c.v > 3.2 && !(P1.inv0 > 0)) { hurt(P1, 14, c); P1.inv0 = 1.2; } const of = (hf - Math.abs(f)) * Math.sign(f || 1), or = (hr - Math.abs(r)) * Math.sign(r || 1); if (Math.abs(of) < Math.abs(or)) tryMove(P1, c.dx * of, c.dy * of); else tryMove(P1, -c.dy * or, c.dx * or); }
  }
  P1.inv0 = Math.max(0, (P1.inv0 || 0) - dt);
}
function updBullets(dt) {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i]; let m = 24 * dt, dead = false; while (m > 0 && !dead) {
      const s = Math.min(.25, m); m -= s; b.x += b.dx * s; b.y += b.dy * s; b.d -= s; if (b.d <= 0 || hitSolid(scene, b.x, b.y, .02, 1.2) || scene !== City && (b.x < 0 || b.y < 0 || b.x > scene.w || b.y > scene.h)) { dead = true; break; }
      if (b.from !== P1 && hyp(P1.x - b.x, P1.y - b.y) < .45) { hurt(P1, b.dmg, b.from); dead = true; break; }
      for (const e of ents) if (e !== b.from && !e.ko && !e.comp && !(b.from.k === 'gang' && e.g === b.from.g) && hyp(e.x - b.x, e.y - b.y) < .5) { hurt(e, b.dmg, b.from); dead = true; break; }
    } if (dead) bullets.splice(i, 1);
  }
}
