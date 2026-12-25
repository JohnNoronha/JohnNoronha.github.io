'use strict';
// ---------------------------------------------------------------- humores: cada habitante tem uma cara, uma postura e um dia diferente
const Mood = {
  // peso, passo, cabeça (desce, inclina)
  M: { happy: [22, 1, 0, 0], calm: [16, .95, 0, 0], sad: [13, .62, 2.6, .24], angry: [13, 1.32, .6, .1], tired: [11, .55, 1.8, .16], nervous: [9, 1.4, .4, -.04], bored: [8, .75, .8, -.12], love: [6, .8, -.4, -.1], party: [6, 1.1, 0, 0] },
  SAY: {
    happy: [['Best page I’ve ever been on!', 'A melhor página onde já estive!'], ['I got a raise! One whole euro!', 'Fui aumentado! Um euro inteiro!'], ['Somebody smiled back. Wild.', 'Alguém me sorriu de volta. Uau.'], ['Everything is so… symmetrical today!', 'Hoje está tudo tão… simétrico!'], ['I found a coin. Then I lost it. Still fun.', 'Encontrei uma moeda. Depois perdi-a. Foi giro na mesma.']],
    calm: [['One line at a time.', 'Uma linha de cada vez.'], ['No rush. The bus is late anyway.', 'Sem pressa. O autocarro vem atrasado.'], ['Hm. Nice cloud.', 'Hm. Bela nuvem.'], ['I should buy bread.', 'Tenho de comprar pão.']],
    sad: [['Nobody remembers my birthday.', 'Ninguém se lembra dos meus anos.'], ['She drew me out of her life.', 'Riscou-me da vida dela.'], ['I’m fine. It’s just ink in my eye.', 'Estou bem. É só tinta no olho.'], ['My goldfish moved out.', 'O meu peixe saiu de casa.'], ['*sigh*', '*suspiro*'], ['I used to be in colour.', 'Eu dantes era a cores.']],
    angry: [['What are YOU looking at?!', 'Para onde é que estás a olhar?!'], ['Forty minutes for ONE burger!', 'Quarenta minutos por UM hambúrguer!'], ['Who parks like that?!', 'Quem é que estaciona assim?!'], ['Out of my way!', 'Sai da frente!'], ['I want to speak to the artist!', 'Quero falar com o desenhador!'], ['Rent. AGAIN.', 'A renda. OUTRA VEZ.']],
    tired: [['Is it Friday? Say it’s Friday.', 'É sexta? Diz-me que é sexta.'], ['Three jobs. Two eyes. One nap.', 'Três empregos. Dois olhos. Uma sesta.'], ['*yaaawn*', '*uaaah*'], ['Coffee. Then words.', 'Primeiro café. Depois palavras.'], ['I slept in a bus. Standing.', 'Dormi num autocarro. De pé.']],
    nervous: [['Did you hear an eraser?', 'Ouviste uma borracha?'], ['They’re behind me, aren’t they?', 'Estão atrás de mim, não estão?'], ['Don’t panic. Don’t panic. PANIC.', 'Calma. Calma. SOCORRO.'], ['I owe the Reds money. Shh.', 'Devo dinheiro aos Vermelhos. Chiu.'], ['Was that the oven? I left the oven on.', 'E o forno? Deixei o forno ligado.']],
    bored: [['I’ve counted the tiles. Twice.', 'Já contei os azulejos. Duas vezes.'], ['Nothing ever happens here. Except crime.', 'Nunca se passa nada aqui. Só crimes.'], ['Meh.', 'Pfff.'], ['Entertain me.', 'Diverte-me.']],
    love: [['Did you see that outline? Wow.', 'Viste aquele contorno? Uau.'], ['I wrote a poem. It rhymes with ink.', 'Escrevi um poema. Rima com tinta.'], ['We’re meeting at the park at eight!', 'Vamos encontrar-nos às oito no parque!'], ['My heart is off-centre.', 'Tenho o coração descentrado.']],
    party: [['TURN IT UP!', 'MAIS ALTO!'], ['This is my SONG!', 'Esta é a MINHA música!'], ['Can’t hear you! Dancing!', 'Não te oiço! Estou a dançar!'], ['Who needs music? I AM music.', 'Quem precisa de música? EU sou a música.']],
  },
  WHY: {
    sad: [['My dog ran off the page. Literally. We live near the edge.', 'O meu cão fugiu da página. A sério. Moramos perto da borda.'], ['I got replaced at work by a rubber stamp.', 'No trabalho, trocaram-me por um carimbo.'], ['I baked a cake for twelve people. I know zero people.', 'Fiz um bolo para doze pessoas. Não conheço nenhuma.']],
    angry: [['The bank charged me a fee for having no money!', 'O banco cobrou-me uma taxa por não ter dinheiro!'], ['Somebody drew a moustache on my front door. It’s a GOOD moustache. That’s worse.', 'Desenharam um bigode na minha porta. É um BOM bigode. Ainda é pior.'], ['My neighbour practises the trumpet. He does not own a trumpet.', 'O meu vizinho treina trompete. E nem sequer tem trompete.']],
    tired: [['Night shift at the factory, day shift at McStick, and a baby who thinks he’s a rooster.', 'Noite na fábrica, dia no McStick e um bebé que julga que é um galo.'], ['I haven’t slept since the last page.', 'Não durmo desde a página anterior.']],
    nervous: [['I saw a hideout door open at night. People went in with crates. They came out without them.', 'Vi abrir-se à noite a porta de um esconderijo. Entraram com caixas. Saíram sem elas.'], ['There is a rubber. A BIG one. Nobody believes me.', 'Há uma borracha. Das GRANDES. Ninguém acredita em mim.']],
    bored: [['I once watched paint dry. In this town, that’s a neighbour.', 'Uma vez fiquei a ver tinta a secar. Nesta cidade, isso é um vizinho.'], ['I tried to get arrested for something to do. They had a queue.', 'Tentei ser preso para passar o tempo. Havia fila.']],
    love: [['Works at the café. Knows my order. My order is “hello”.', 'Trabalha no café. Sabe o meu pedido. O meu pedido é “olá”.'], ['We have so much in common. We’re both made of lines.', 'Temos tanto em comum. Somos os dois feitos de traços.']],
    party: [['I’ve been dancing since Tuesday. Is it still Tuesday?', 'Estou a dançar desde terça. Ainda é terça?']],
  },
  t: 0,
  roll(e) { let P = Object.entries(this.M).map(([k, v]) => [k, v[0]]); const rain = scene === City && wx.r > .4, n = isNight(); for (const q of P) { if (rain && (q[0] === 'sad' || q[0] === 'angry')) q[1] *= 1.9; if (rain && q[0] === 'happy') q[1] *= .4; if (n && (q[0] === 'tired' || q[0] === 'nervous' || q[0] === 'party')) q[1] *= 1.9; } let r = Math.random() * P.reduce((a, q) => a + q[1], 0); for (const q of P) if ((r -= q[1]) <= 0) return q[0]; return 'calm'; },
  set(e, k, lock) { const m = this.M[k]; if (!e.sp0) e.sp0 = e.sp || 1.6; e.mood = k; e.sp = e.sp0 * m[1]; e.hy = m[2]; e.hr = m[3]; e.moT = rand(60, 160); e.moL = lock; e.emo = rand(1, 7); },
  tick(dt) {
    this.t -= dt; if (this.t < 0) {
      this.t = .4; for (const e of ents) { if (e === P1 || e.cat || e.k === 'gang' || e.k === 'cop' || e.k === 'mark' && e.brawl) continue; if (!e.mood) this.set(e, this.roll(e)); else if ((e.moT -= .4) < 0 && !e.moL) this.set(e, this.roll(e)); if (e.k === 'ped' && !(e.scare > 0) && e.mood !== 'angry' && !e.moL) { if (cars.some(c => Math.abs(c.v || 0) > 5 && hyp(c.x - e.x, c.y - e.y) < 1.9)) { this.set(e, Math.random() < .5 ? 'angry' : 'nervous'); e.emo = 0; } } }
      const lo = P1.hp / maxHp(); P1.mood = lo < .3 ? 'hurt' : P1.en < 18 ? 'tired' : G3.fightT > 0 ? 'angry' : scene === City && wx.r > .6 && !P1.umb ? 'calm' : 'happy';
    }
    for (const e of ents) if (e.emo !== undefined && e !== P1) { e.emo -= dt; if (e.emo < -2.6) e.emo = rand(4, 11); }
  },
  line(e) { return e.k === 'ped' && this.SAY[e.mood] && Math.random() < .72 ? this.SAY[e.mood] : null; },
  // o que se pode fazer por cada um
  opts(e, say) {
    if (e.k !== 'ped' && e.k !== undefined || !this.WHY[e.mood]) return []; const m = e.mood, up = (t, to, rep, ch) => { this.set(e, to, 1); if (rep) Rep.add(rep); say(t, ch ? effects({ ch }) : []); }, tale = this.WHY[m], o = [], ask = { sad: ['What’s wrong?', 'O que se passa?'], angry: ['Who made you this angry?', 'Quem te pôs assim?'], tired: ['Long day?', 'Dia comprido?'], nervous: ['What are you scared of?', 'Tens medo de quê?'], bored: ['Having fun?', 'A divertires-te?'], love: ['Who is it?', 'Quem é?'], party: ['Where’s the party?', 'Onde é a festa?'] }[m];
    if (!e.why) o.push([ask, () => { e.why = 1; say(pick(tale)); }]); if (e.helped) return o; const pc = v => `${L(STATS.ch)} · ${Math.round(chance({ s: 'ch', v }) * 100)}%`, tr = (v, ok, no, to, f) => { e.helped = 1; if (Math.random() < chance({ s: 'ch', v })) up(ok, to, 4, (P1.daily.kind = (P1.daily.kind || 0) + 1) <= 3 ? 1 : 0); else { f && f(); say(no); } };
    if (m === 'sad') o.push([['Give them a hug', 'Dar um abraço'], () => tr(3, ['…Thanks. Nobody has hugged me since I was a sketch.', '…Obrigado. Ninguém me abraçava desde que eu era um esboço.'], ['They hug a lamp post instead. You don’t take it personally.', 'Preferiu abraçar um candeeiro. Não leves a mal.'], 'happy'), pc(3)]);
    if (m === 'angry') o.push([['Calm them down', 'Acalmar'], () => tr(8, ['Fine. FINE. Breathing. Oh, that’s actually nice.', 'Está bem. ESTÁ BEM. A respirar. Olha, até sabe bem.'], ['“CALM DOWN?!” They stomp off, and their steam fogs your eyes.', '“CALMA?!” Vai-se embora a bater os pés e o vapor embacia-te os olhos.'], 'calm', () => { e.scare = 3; e.sx = P1.x; e.sy = P1.y; }), pc(8)]);
    if (m === 'tired') o.push([Q(`Buy them a coffee (${eur(3)})`, `Pagar um café (${eur(3)})`), () => { if (!G2.pay(3)) return; e.helped = 1; up(['COLOURS! I can see COLOURS! You are a hero.', 'CORES! Eu vejo CORES! És o máximo.'], 'party', 5, 0); }]);
    if (m === 'nervous') o.push([['“I’ve got your back.”', '“Eu protejo-te.”'], () => tr(5, ['Really? Okay. Okay! My knees have stopped.', 'A sério? Pronto. Pronto! Os joelhos já pararam.'], ['“That’s what THEY said!”', '“Isso foi o que ELES disseram!”'], 'calm'), pc(5)]);
    if (m === 'bored') o.push([['Do a little dance', 'Fazer uma dancinha'], () => { e.helped = 1; up(['That was terrible. Do it again tomorrow.', 'Foi horrível. Faz outra vez amanhã.'], 'happy', 2, 0); }]);
    if (m === 'love') o.push([['Give advice', 'Dar um conselho'], () => tr(6, ['“Just say hi”? Genius. I’m writing that down.', '“Diz só olá”? Genial. Vou apontar.'], ['They follow your advice at once. From across the street, you hear a slap.', 'Seguiu logo o teu conselho. Do outro lado da rua, ouve-se um estalo.'], 'happy', () => this.set(e, 'sad', 1)), pc(6)]);
    return o;
  },
  // símbolos por cima da cabeça
  emote(g, e, p) {
    if (e.k === 'gang' || e.k === 'cop' || e === P1 || !(e.emo < 0) || e.sayT > 0 || e.ko || e.swim) return; const m = e.mood, u = -e.emo, a = clamp(Math.min(u * 4, (2.6 - u) * 4), 0, 1); if (!a || m === 'calm' || !m) return;
    g.save(); g.scale(e.f || 1, 1); g.globalAlpha *= a; g.translate(1, -24 - (1 - a) * -5); g.lineCap = g.lineJoin = 'round'; const K = '#17151a', t = now, st = (d, c, w) => { const q = new Path2D(d); g.strokeStyle = K; g.lineWidth = w + 2.2; g.stroke(q); g.strokeStyle = c; g.lineWidth = w; g.stroke(q); }, fl = (d, c) => { const q = new Path2D(d); g.fillStyle = c; g.fill(q); g.strokeStyle = K; g.lineWidth = 1.3; g.stroke(q); };
    if (m === 'sad') { fl('M-8 0a4 4 0 0 1 1-7.6 6 6 0 0 1 11-1.4 4.5 4.5 0 0 1 4.5 9z', '#9fb4cc'); for (let i = 0; i < 3; i++) { const y = (t * 2.2 + i * .37) % 1; g.strokeStyle = `rgba(90,170,230,${1 - y})`; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-5 + i * 5, 2 + y * 7); g.lineTo(-5.6 + i * 5, 5 + y * 7); g.stroke(); } }
    if (m === 'angry') { g.rotate(Math.sin(t * 26) * .09); st('M-7-2q1-9 7-8t6 7-7 5-4-6 6-1 3 3', '#ff4a3d', 1.8); for (const s of [-1, 1]) { const y = (t * 2.4 + s * .2) % 1; g.fillStyle = `rgba(255,255,255,${.85 * (1 - y)})`; g.beginPath(); g.arc(s * (10 + y * 7), 7 - y * 5, 2 + y * 2.6, 0, 7); g.fill(); } }
    if (m === 'tired') for (let i = 0; i < 3; i++) { const y = (t * .55 + i / 3) % 1, s = 2 + y * 3; g.save(); g.globalAlpha *= 1 - y; g.translate(5 + y * 8 + Math.sin(y * 9) * 2, 2 - y * 17); st(`M${-s} ${-s}h${s * 2}l${-s * 2} ${s * 2}h${s * 2}`, '#cfe0ff', 1.5); g.restore(); }
    if (m === 'nervous') for (let i = 0; i < 2; i++) { const y = (t * 1.6 + i * .5) % 1; g.save(); g.translate((i ? 11 : -9) + (i ? y * 3 : -y * 3), 8 - y * 4 + y * y * 10); fl('M0-4q3.5 4 0 5.5-3.5-1.5 0-5.5z', '#8fd8ff'); g.restore(); }
    if (m === 'bored') for (let i = 0; i < 3; i++) if ((t * 2.5 | 0) % 4 > i) fl(`M${-7 + i * 7} -3a1.7 1.7 0 1 0 .1 0z`, '#fff');
    if (m === 'love') for (let i = 0; i < 3; i++) { const y = (t * .7 + i / 3) % 1, s = .55 + y * .4; g.save(); g.globalAlpha *= 1 - y; g.translate(Math.sin(y * 7 + i * 2) * 5, 3 - y * 19); g.scale(s, s); fl('M0 5Q-9-1-5.5-5T0-3q2-5.5 5.5-2T0 5z', '#ff5a7e'); g.restore(); }
    if (m === 'party' || m === 'happy') for (let i = 0; i < 2; i++) { const y = (t * .8 + i / 2) % 1; g.save(); g.globalAlpha *= 1 - y; g.translate((i ? 7 : -7) + Math.sin(y * 8) * 3, 3 - y * 15); st('M-1 3V-5l6-1.5V1M-1 3a1.6 1.3 0 1 1-3 0 1.6 1.3 0 1 1 3 0M5 1a1.6 1.3 0 1 1-3 0 1.6 1.3 0 1 1 3 0', '#ffd23f', 1.4); g.restore(); }
    g.restore();
  },
};
{
  const f0 = faceArt; faceArt = function (g, e, p) {
    const m = e.mood; Mood.emote(g, e, p); if (!m || e.ko || e.scare > 0 || e.flash > 0 || e.k === 'gang' || e.tg || m === 'happy' && !(e.hat === 'glasses')) return f0(g, e, p); const cov = e.hat === 'glasses' || e.wear && e.wear.g && e.wear.g !== 'round', K = '#211d27', bl = Math.sin(p * .23 + (e.sp || 1) * 9) > .985 || e.pose === 'sleep', talk = e.sayT > 0 && Math.sin(p * 9 + e.sayT * 16) > 0; g.strokeStyle = g.fillStyle = K; g.lineCap = 'round'; const ln = (w, ...q) => { g.lineWidth = w; g.beginPath(); q.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.stroke(); }, arc = (x, y, r, a, b) => { g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
    if (!cov) {
      const look = m === 'nervous' ? Math.sign(Math.sin(now * 2.3 + (e.x || 0))) * 1 : m === 'bored' ? Math.sin(now * .8 + (e.x || 0)) : 0;
      for (const [i, x] of [[0, 1.4], [1, 5.8]]) {
        if (m === 'party' || m === 'love' && !bl) { if (m === 'love') { g.fillStyle = '#e2305a'; g.beginPath(); g.moveTo(x, .9); g.quadraticCurveTo(x - 3, -1.2, x - 1.3, -2.7); g.quadraticCurveTo(x - .3, -3.2, x, -2); g.quadraticCurveTo(x + .3, -3.2, x + 1.3, -2.7); g.quadraticCurveTo(x + 3, -1.2, x, .9); g.fill(); g.fillStyle = K; } else arc(x, -.4, 1.5, 3.5, 5.9); continue; }
        if (bl) { ln(1.2, [x - 1.2, -.8], [x + 1.2, -.8]); continue; }
        if (m === 'nervous') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, -1.2, 2, 2.5, 0, 0, 7); g.fill(); g.lineWidth = .8; g.stroke(); g.fillStyle = K; g.beginPath(); g.arc(x + look * .7, -1, .95, 0, 7); g.fill(); continue; }
        g.beginPath(); g.ellipse(x + look * .5, -.8, 1.15, m === 'tired' || m === 'bored' ? 1.05 : 1.6, 0, 0, 7); g.fill();
        if (m === 'tired') { ln(1.3, [x - 1.7, -1.7], [x + 1.7, -1.5]); g.strokeStyle = 'rgba(70,40,110,.55)'; ln(1, [x - 1.4, 1.3], [x + 1.3, 1.5]); g.strokeStyle = K; } if (m === 'bored') ln(1.3, [x - 1.7, -1.8], [x + 1.7, -1.8]);
        if (m === 'sad' || m === 'hurt') { i ? ln(1.2, [x - .6, -4.6], [x + 2, -3.3]) : ln(1.2, [x + .6, -4.6], [x - 2, -3.3]); } if (m === 'angry') { i ? ln(1.6, [x - 1.5, -2.7], [x + 1.9, -4.3]) : ln(1.6, [x + 1.5, -2.7], [x - 1.9, -4.3]); }
      }
      if (m === 'sad') { const y = (now * .7 + (e.x || 0)) % 1.6; if (y < 1) { g.fillStyle = '#6fc4f2'; g.beginPath(); g.ellipse(-.4, 1 + y * 6, 1, 1.6, 0, 0, 7); g.fill(); g.fillStyle = K; } }
    }
    if (talk && m !== 'angry') { g.beginPath(); g.ellipse(3.8, 4, 1.7, 1.4, 0, 0, 7); g.fill(); return; }
    if (m === 'sad' || m === 'hurt') arc(3.8, 6.2, 2.3, 3.7, 5.7); else if (m === 'angry') { if (talk) { g.beginPath(); g.moveTo(.8, 2.7); g.lineTo(6.8, 2.7); g.lineTo(6.2, 5.8); g.lineTo(1.4, 5.8); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(1.6, 3, 4.6, 1); } else { g.fillStyle = '#fff'; g.fillRect(1.2, 3.2, 5.2, 2.2); g.lineWidth = 1; g.strokeRect(1.2, 3.2, 5.2, 2.2); ln(.8, [3, 3.2], [3, 5.4]); ln(.8, [4.7, 3.2], [4.7, 5.4]); } }
    else if (m === 'tired') { const y = Math.max(0, Math.sin(now * .5 + (e.x || 0)) - .88) * 18; if (y > .1) { g.beginPath(); g.ellipse(3.8, 4.2, 1.5 + y * .3, .8 + y, 0, 0, 7); g.fill(); } else ln(1.2, [2.2, 4.4], [5.6, 4.6]); } else if (m === 'nervous') { g.lineWidth = 1.1; g.beginPath(); g.moveTo(.8, 4.2); for (let i = 1; i < 7; i++) g.lineTo(.8 + i, 4.2 + (i % 2 ? -.9 : .7)); g.stroke(); }
    else if (m === 'bored') ln(1.2, [1.6, 4.5], [6, 3.9]); else if (m === 'calm') arc(3.7, 1.9, 2.5, .9, 2.1); else { g.beginPath(); g.arc(3.7, 2.3, 2.7, .1, 3.05); g.closePath(); g.fill(); g.fillStyle = '#ff7a8a'; g.beginPath(); g.ellipse(3.7, 4.3, 1.3, .7, 0, 0, 7); g.fill(); }
  };
  const mp = mkPed; mkPed = function () { const e = mp(); Mood.set(e, Mood.roll(e)); return e; };
  const lt = Life.tick; Life.tick = function (dt) { lt.call(this, dt); Mood.tick(dt); };
  // de vez em quando, quem está em festa ou triste para e mostra-o
  const up = updPed; updPed = function (e, dt) { up(e, dt); if (!(e.scare > 0) && !e.mv && !e.enc && !e.buddy) { e.pose = e.mood === 'party' ? 'dance' : 0; } else if (e.pose === 'dance') e.pose = 0; };
}
