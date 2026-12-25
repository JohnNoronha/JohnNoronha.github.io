'use strict';
// ---------------------------------------------------------------- sítios novos: motel, canil e entradas dos esconderijos (carrega antes de world.js)
GANGS.G = { n: ['The Gilded', 'Os Dourados'], c: '#c9962a', c2: '#d9a82e', bar: '#ffd35a', skin: ['#f0dcb0', '#e8cfa0', '#f5e6c4'], boss: ['Count Karat', 'Conde Quilate'], nm: ['Sterling', 'Crest', 'Monocle', 'Velvet'], bub: '#fff3cf' };
GANGS.C = { n: ['The Cutouts', 'Os Recortes'], c: '#4fa35a', c2: '#57b567', bar: '#8fe08a', skin: ['#cfe8b8', '#b8dca8', '#e0f0cc'], boss: ['Queen Scissor', 'Rainha Tesoura'], nm: ['Snip', 'Zig', 'Zag', 'Confetti'], bub: '#e4f7e0' };
const HIDES = { R: [38, 18.4], P: [99.5, 27.5], E: [171, 65.5], S: [40.9, 101.4], G: [128, 14], C: [127.4, 112.4] }, HNAME = { R: ['The Red Line', 'A Linha Vermelha'], P: ['The Inkwell Below', 'O Tinteiro de Baixo'], E: ['The Rubbing Room', 'A Sala do Apagão'], S: ['The Toolbox', 'A Caixa de Ferramentas'], G: ['The Gilded Cellar', 'A Cave Dourada'], C: ['The Paper Nest', 'O Ninho de Papel'] };
const hideHut = id => { const c = GANGS[id].c; return O('hide' + id, 3, 2.2, 2.7, g => {
  box(g, 0, 0, 0, 3, 2.2, 2.1, '#5a5560', { e: '#423e4a', top: '#6b6672' }); onS(g, 0, 2.2, 2.1, g => { rr(g, .1, .1, 2.8, .42, '#23202a'); for (let i = 0; i < 6; i++) shape(g, [[.15 + i * .48, .14], [.4 + i * .48, .14], [.28 + i * .48, .48], [.03 + i * .48, .48]], i % 2 ? c : '#17151a', 0); door(g, .85, .6, 1.3, 1.5, shade(c, -.25), { frame: '#17151a' }); for (let i = 0; i < 3; i++) rr(g, .92, .8 + i * .42, 1.16, .1, '#23202a', 0); circ(g, 1.9, 1.4, .09, '#ffd23f', .02); circ(g, .45, 1.2, .26, c, .05); circ(g, .36, 1.14, .05, '#17151a', 0); circ(g, .54, 1.14, .05, '#17151a', 0); line(g, [[.33, 1.34], [.57, 1.34]], '#17151a', .05); });
  onE(g, 3, 2.2, 2.1, g => { txt(g, ['KEEP OUT', 'RUA DAQUI'], 1.1, .9, .4, c, 'Bangers', 1.9); line(g, [[.2, 1.5], [.9, 1.3], [1.5, 1.6], [2, 1.35]], c, .07); });
  box(g, .3, .4, 2.1, .7, .7, .5, '#3a3744'); line(g, [iso(2.4, .6, 2.1), iso(2.4, .6, 3.6)], '#23202a', 2.4); poly(g, P([2.4, .6, 3.6], [3.3, .6, 3.35], [2.4, .6, 3]), c); if (EMIT) onS(g, 0, 2.2, 2.1, g => { g.shadowColor = c; g.shadowBlur = 12; rr(g, .85, .52, 1.3, .08, c, 0); g.shadowBlur = 0; });
}, { emit: 1, big: 1, pad: [.6, 1.6], light: .4, lc: '255,120,90' }); };
Object.assign(BLD, {
  bici: [8, 6, 4.4, g => {                        // loja de bicicletas: oficina com roda gigante no telhado
    box(g, 0, 0, 0, 8, 6, 3.6, '#7cc47a', { e: '#5a9a5c' });
    face(g, 'S', 8, 6, 3.6, g => { rr(g, 0, 3.2, 8, .4, '#3d6b45'); win(g, .5, 1.15, 2.5, 1.7, { frame: '#fff' }); win(g, 5, 1.15, 2.5, 1.7, { frame: '#fff' }); door(g, 3.45, 1.35, 1.2, 2.25, '#ffae00', { glass: 1, frame: '#fff' }); for (const x of [1.75, 6.25]) for (const s of [-.42, .42]) { g.beginPath(); g.arc(x + s, 2.4, .32, 0, 7); g.lineWidth = .06; g.strokeStyle = '#23212a'; g.stroke(); } });
    face(g, 'E', 8, 6, 3.6, g => { rr(g, 0, 3.2, 6, .4, '#335a3a'); g.save(); g.translate(3, 1.7); g.fillStyle = '#fff6e0'; g.beginPath(); g.moveTo(-2.2, .8); g.quadraticCurveTo(-.6, -1.5, .4, 0); g.quadraticCurveTo(1.2, 1, 2.2, -.8); g.lineWidth = .16; g.strokeStyle = '#fff6e0'; g.stroke(); circ(g, -1.1, .55, .5, '#5a9a5c', .1); circ(g, 1.1, .55, .5, '#5a9a5c', .1); g.restore(); });
    parapet(g, 0, 0, 3.6, 8, 6, '#eaf6d8', '#4a7f50'); awning(g, .3, 6, 2.65, 3, '#ffae00', '#fff6e0'); awning(g, 4.7, 6, 2.65, 3, '#ffae00', '#fff6e0');
    box(g, .7, 4.6, 3.6, 6.6, .3, 1.15, '#23352a'); onS(g, .7, 4.9, 4.75, g => { neon(g, ['SPOKE & DOODLE', 'RAIO & RABISCO'], 3.3, .6, .72, '#c7f07a', 'Lilita One', 6.1); });
    { const c = iso(4, 2, 5); for (const r of [44, 40]) { g.beginPath(); g.ellipse(c[0], c[1], r * .8, r, 0, 0, 7); g.lineWidth = r === 44 ? 8 : 3; g.strokeStyle = r === 44 ? '#23212a' : '#e9ecef'; g.stroke(); } for (let i = 0; i < 12; i++) line(g, [c, [c[0] + Math.cos(i * .5236) * 31, c[1] + Math.sin(i * .5236) * 39]], '#e9ecef', 1.2); g.beginPath(); g.ellipse(c[0], c[1], 6, 7, 0, 0, 7); g.fillStyle = '#ffae00'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#23212a'; g.stroke(); }
  }, 80],
  motel: [9, 5.6, 5.6, g => {                     // motel de beira da estrada, com galeria e letreiro
    box(g, 0, 0, 0, 9, 5.6, 3.8, '#f2b8a0', { e: '#c98a78' });
    face(g, 'S', 9, 5.6, 3.8, g => { rr(g, 0, 1.78, 9, .22, '#2a8f8a'); for (let j = 0; j < 2; j++) for (let i = 0; i < (j ? 3 : 4); i++) { const x = .4 + i * 2.2, y = .3 + j * 1.95; door(g, x, y, .75, j ? 1.55 : 1.45, ['#e2573a', '#2a8f8a', '#ffae00', '#8a5bb0'][(i + j) % 4], {}); win(g, x + .95, y + .15, .9, .75, { p: 1, frame: '#fff' }); txt(g, String(j ? 1 + i : 5 + i), x + .37, y + .32, .24, '#fff'); } door(g, 7.1, 2.1, 1.4, 1.7, '#2a8f8a', { glass: 1, frame: '#fff' }); neon(g, ['LOBBY', 'RECEÇÃO'], 7.8, 1.98, .3, '#ffd23f', 'Play', 1.6); });
    box(g, .15, 5.6, 1.75, 6.6, .6, .14, '#d9d2c4'); for (let i = 0; i <= 7; i++) line(g, [iso(.2 + i * .93, 6.15, 1.9), iso(.2 + i * .93, 6.15, 2.45)], '#2a8f8a', 2.4); line(g, [iso(.2, 5.65, 2.45), iso(.2, 6.15, 2.45), iso(6.71, 6.15, 2.45), iso(6.71, 5.65, 2.45)], '#2a8f8a', 3);
    face(g, 'E', 9, 5.6, 3.8, g => { rr(g, 0, 1.78, 5.6, .22, '#1f6f6b'); wins(g, .6, .5, 3, 2, 1, .8, 1.6, 1.9, { p: .7 }); });
    parapet(g, 0, 0, 3.8, 9, 5.6, '#fff0e0', '#b87a68');
    box(g, 5.2, 2.6, 3.8, .3, .3, 1.2, '#3a3744'); box(g, 7.6, 2.6, 3.8, .3, .3, 1.2, '#3a3744'); box(g, 4.7, 2.5, 4.8, 3.7, .4, 1.5, '#2b2836'); onS(g, 4.7, 2.9, 6.3, g => { neon(g, 'MOTEL', 1.85, .55, .95, '#ff5f8f', 'Bangers'); neon(g, ['THE BLANK PAGE', 'A FOLHA EM BRANCO'], 1.85, 1.22, .32, '#5ff0d8', 'Play', 3.3); });
  }, 60],
});
const flagR = O('flagR', .4, .4, 3.6, g => { cyl(g, .2, .2, 0, .16, .16, '#8a7a58'); const a = iso(.2, .2, .1), b = iso(.2, .2, 3.5); line(g, [a, b], '#c9ced4', 2.6); poly(g, [b, [b[0] + 24, b[1] + 5], [b[0] + 20, b[1] + 11], [b[0] + 24, b[1] + 18], [b[0], b[1] + 15]], '#ffae00'); circ2(g, b); });
function circ2(g, p) { g.beginPath(); g.arc(p[0], p[1], 2.6, 0, 7); g.fillStyle = '#ffd23f'; g.fill(); }
{
  const f = blotBay; blotBay = function (add) {
    f(add); City.b.motel = bld('motel', 150, 21.6); City.b.bici = bld('bici', 108, 113); add(City.b.bici, bikes(116.6, 113.4), flowers(2, 1, 0)(118.4, 126.6), bench(0)(123, 132), bench(0)(127.4, 132), lamp(120.4, 131.8), lamp(131.6, 131.8), bin(125.6, 132.2)); add(City.b.motel); for (const id in HIDES) add(hideHut(id)(...HIDES[id]));
  };
}
