// VR Gallery: versão para o browser do projeto Unity de João Noronha.
// Todos os ficheiros são locais; basta servir esta pasta por HTTPS.
import * as THREE from 'three';
import { Octree } from './vendor/Octree.js';
import { Capsule } from './vendor/Capsule.js';

// ---------- Configuração (valores do projeto Unity, salvo indicação) ----------
const CONFIG = {
  music: 'assets/audio/music.mp3', // null = galeria sem música
  musicVolume: 0.6,                // no Unity era 0.3; subido por causa das colunas de portáteis
  walk: 2.8, sprint: 4.8, crouch: 0.9, vrMove: 3, snapTurn: 45,
  eye: 1.675, crouchEye: 1.1, radius: 0.3, jump: 3.6, gravity: 9.81,
  lookSpeed: 0.0021,
};

const PT = {
  by: 'Desenhos, fotografias e animações de João Noronha', back: 'Voltar ao site', kicker: 'Museu virtual', exit: 'menu e voltar ao site', loading: 'A carregar', enter: 'Entrar', resume: 'Continuar', vr: 'Entrar em VR',
  soundOn: 'Som ligado', soundOff: 'Som desligado',
  desk: [['WASD ou setas', 'andar'], ['Rato', 'olhar'], ['Shift', 'correr'], ['Espaço', 'saltar'], ['C', 'agachar'], ['M', 'som'], ['Esc', 'menu']],
  touch: [['Metade esquerda', 'andar'], ['Metade direita', 'olhar']],
  xr: [['Manípulo esquerdo', 'andar'], ['Manípulo direito', 'rodar']],
  drag: 'O browser não deixou prender o rato. Arrasta para olhar à volta.',
  fail: 'Não foi possível carregar a galeria. Recarrega a página para tentar outra vez.',
  nogl: 'Este browser não tem WebGL 2 ativo, que a galeria precisa para funcionar.',
  vrfail: 'Não foi possível abrir o modo VR neste browser.',
};
const EN = {
  by: 'Drawings, photographs and animations by João Noronha', back: 'Back to website', kicker: 'Virtual museum', exit: 'menu and back to website', loading: 'Loading', enter: 'Enter', resume: 'Continue', vr: 'Enter VR',
  soundOn: 'Sound on', soundOff: 'Sound off',
  desk: [['WASD or arrows', 'walk'], ['Mouse', 'look'], ['Shift', 'run'], ['Space', 'jump'], ['C', 'crouch'], ['M', 'sound'], ['Esc', 'menu']],
  touch: [['Left half', 'walk'], ['Right half', 'look']],
  xr: [['Left stick', 'walk'], ['Right stick', 'turn']],
  drag: 'The browser did not allow mouse capture. Drag to look around.',
  fail: 'The gallery could not be loaded. Reload the page to try again.',
  nogl: 'This browser has no WebGL 2, which the gallery needs.',
  vrfail: 'VR mode could not be opened in this browser.',
};
const T = (navigator.language || 'pt').toLowerCase().startsWith('pt') ? PT : EN;
document.documentElement.lang = T === PT ? 'pt' : 'en';

const $ = (id) => document.getElementById(id);
const canvas = $('view'), menu = $('menu'), note = $('note');
const touch = matchMedia('(pointer: coarse)').matches;
const headset = /OculusBrowser|Quest|Pico/i.test(navigator.userAgent);
const lowMemory = touch || headset;
$('by').textContent = T.by;
$('back').textContent = T.back;
$('kicker').textContent = T.kicker;
$('exit').lastElementChild.textContent = T.exit;
$('vr').textContent = T.vr;
for (const [key, action] of headset ? T.xr : touch ? T.touch : T.desk) {
  const li = document.createElement('li'), b = document.createElement('b');
  b.textContent = key; li.append(b, ' ' + action); $('help').append(li);
}

// ---------- Carregamento ----------
// fetch + blob funciona tanto num site normal como dentro de uma iframe isolada.
async function get(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r;
}
async function texture(url, { srgb = true, max = 2048, flip = true, repeat = false } = {}) {
  const blob = await (await get(url)).blob();
  const opt = { imageOrientation: flip ? 'flipY' : 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  let img = await createImageBitmap(blob, opt);
  const k = max / Math.max(img.width, img.height);
  if (k < 1) {
    const small = await createImageBitmap(img, { resizeWidth: Math.round(img.width * k), resizeHeight: Math.round(img.height * k), resizeQuality: 'high' });
    img.close(); img = small;
  }
  const t = new THREE.Texture(img);
  t.flipY = false; // a imagem já vem virada
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = lowMemory ? 4 : 8;
  t.needsUpdate = true;
  return t;
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  $('enter').textContent = T.enter; note.textContent = T.nogl; throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, lowMemory ? 1.5 : 2));
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFoveation(1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 200);
const rig = new THREE.Group(); // pés do visitante; em VR é a origem do espaço físico
camera.rotation.order = 'YXZ';
rig.add(camera); scene.add(rig);

const world = new Octree();
const videos = [], steps = {};
let data, grassMesh, spawn;

async function loadCore() {
  let done = 0; const total = 19;
  const step = (p) => p.then((v) => { $('enter').textContent = `${T.loading} ${Math.round(++done / total * 100)}%`; return v; });
  $('enter').textContent = T.loading;
  const tex = (n, o) => step(texture(`assets/tex/${n}`, o));
  const [json, bin, light, cement, iron, grass, props, propsE, fence, lamp, lampE, toilet, ...sky] = await Promise.all([
    step(get('assets/scene.json?v=20261223b').then((r) => r.json())),
    step(get('assets/geometry.json').then((r) => r.json()).then((g) => Uint8Array.from(atob(g.base64), (c) => c.charCodeAt(0)).buffer)),
    tex('lightmap.webp', { flip: false, max: 4096 }),
    tex('cement.webp', { repeat: true }), tex('iron.webp', { repeat: true }), tex('grass.webp', { repeat: true }),
    tex('props.png', { repeat: true }), tex('props_e.png', { repeat: true }), tex('fence.png', { repeat: true }),
    tex('lamp.webp', { repeat: true }), tex('lamp_e.webp', { repeat: true }), tex('toilet.webp', { repeat: true }),
    // A cena foi espelhada em Z (Unity usa eixos de mão esquerda), por isso as faces do céu trocam aos pares.
    ...[1, 0, 2, 3, 5, 4].map((i) => tex(`sky${i}.webp`, { flip: false, max: lowMemory ? 512 : 1024 })),
  ]);
  $('enter').textContent = `${T.loading} 100%`;
  data = json;
  const f32 = ([o, n]) => new Float32Array(bin, o, n);

  // A luz dos 30 focos do Unity foi pré-calculada para um lightmap (com sombras).
  light.channel = 1; light.generateMipmaps = false; light.minFilter = THREE.LinearFilter;
  cement.repeat.set(1.36, 1); cement.offset.set(0.35, 0);
  for (const t of [props, propsE]) { t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; }
  const lit = (o) => new THREE.MeshLambertMaterial({ lightMap: light, lightMapIntensity: data.lightmapScale * Math.PI, ...o });
  const materials = {
    8: lit({ map: cement, emissive: new THREE.Color(0.2, 0.2, 0.2) }),
    18: lit({ map: iron, color: new THREE.Color(0.12, 0.12, 0.12) }),
    10: lit({ map: grass }),
    11: lit({ map: props, emissive: 0xffffff, emissiveMap: propsE, emissiveIntensity: 3 }),
    9: lit({ map: fence, alphaTest: 0.5, side: THREE.DoubleSide }),
    16: lit({ map: lamp, alphaTest: 0.7, emissive: 0xffffff, emissiveMap: lampE, emissiveIntensity: 2 }),
    17: lit({ map: toilet }),
  };
  for (const g of data.groups) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(f32(g.pos), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(f32(g.uv), 2));
    geo.setAttribute('uv1', new THREE.BufferAttribute(f32(g.lm), 2));
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(bin, ...g.idx), 1));
    const m = new THREE.Mesh(geo, materials[g.mat]);
    m.matrixAutoUpdate = false; scene.add(m);
    if (g.mat === 10) grassMesh = m;
  }
  const cube = new THREE.CubeTexture(sky.map((t) => t.image));
  cube.colorSpace = THREE.SRGBColorSpace; cube.flipY = false; cube.needsUpdate = true;
  scene.background = cube;

  const cg = new THREE.BufferGeometry();
  cg.setAttribute('position', new THREE.BufferAttribute(f32(data.collision.pos), 3));
  world.fromGraphNode(new THREE.Mesh(cg));

  const padMat = new THREE.MeshBasicMaterial({ color: 0x2b2d2c });
  ['left', 'right'].forEach((side) => {
    const c = data.controllers[side], geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(f32(c.pos), 3));
    pads[side] = new THREE.Mesh(geo, padMat);
  });

  spawn = data.spawn;
  respawn();
}

const plane = new THREE.PlaneGeometry(1, 1);
// A moldura mantém a largura do friso e estica só o meio, para que a abertura tenha o tamanho da obra.
function frameGeometry(w, h, border) {
  const bu = 156 / 1536, bv = 156 / 2048; // friso na textura 23.webp (1536 x 2048)
  const xs = [-w / 2, border - w / 2, w / 2 - border, w / 2], ys = [-h / 2, border - h / 2, h / 2 - border, h / 2];
  const us = [0, bu, 1 - bu, 1], vs = [0, bv, 1 - bv, 1], pos = [], uv = [], idx = [];
  ys.forEach((y, j) => xs.forEach((x, i) => { pos.push(x, y, 0); uv.push(us[i], vs[j]); }));
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    if (i === 1 && j === 1) continue; // abertura
    const a = j * 4 + i; idx.push(a, a + 1, a + 5, a, a + 5, a + 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
async function loadArt() {
  const here = new THREE.Vector3(...spawn.pos), at = (o) => new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().fromArray(o.m));
  const queue = [...data.art].sort((a, b) => at(a).distanceTo(here) - at(b).distanceTo(here));
  const cache = new Map();
  const worker = async () => {
    for (let a; (a = queue.shift());) {
      try {
        if (!cache.has(a.tex)) cache.set(a.tex, texture(`assets/art/${a.tex}.webp`, { max: lowMemory ? 1024 : 2048 }));
        const mat = new THREE.MeshBasicMaterial({ map: await cache.get(a.tex), side: THREE.DoubleSide, transparent: a.frame });
        if (a.tint) mat.color.setRGB(...a.tint, THREE.SRGBColorSpace);
        const m = new THREE.Mesh(a.frame ? frameGeometry(a.w, a.h, a.border) : plane, mat);
        m.matrixAutoUpdate = false;
        m.matrix.fromArray(a.m);
        if (!a.frame) m.matrix.scale(new THREE.Vector3(a.w, a.h, 1));
        if (a.frame) m.renderOrder = 1;
        scene.add(m);
      } catch (e) { console.warn('Obra em falta', a.tex, e); }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
}

async function loadVideos() {
  for (const s of data.screens) {
    try {
      const blob = await (await get(`assets/video/${s.video}.mp4`)).blob();
      const v = Object.assign(document.createElement('video'), { src: URL.createObjectURL(blob), loop: true, muted: true, playsInline: true });
      const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: t }));
      m.matrixAutoUpdate = false; m.matrix.fromArray(s.m); scene.add(m);
      const screen = { v, pos: new THREE.Vector3().setFromMatrixPosition(m.matrix) };
      videos.push(screen);
      v.play().catch(() => {});
    } catch (e) { console.warn('Vídeo em falta', s.video, e); }
  }
}

// ---------- Som ----------
let audio, master, musicEl, soundOn = true;
try { soundOn = localStorage.getItem('gallery-sound') !== 'off'; } catch {}
function paintSound() { $('sound').textContent = soundOn ? T.soundOn : T.soundOff; $('sound').setAttribute('aria-pressed', soundOn); }
function setSound(on) {
  soundOn = on; paintSound();
  try { localStorage.setItem('gallery-sound', on ? 'on' : 'off'); } catch {}
  if (master) master.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, 0.05);
}
paintSound();
$('sound').onclick = () => setSound(!soundOn);
async function startAudio() {
  if (audio) { audio.resume(); musicEl?.play().catch(() => {}); return; }
  audio = new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  master = audio.createGain(); master.gain.value = soundOn ? 1 : 0; master.connect(audio.destination);
  for (const n of ['concrete', 'grass'])
    get(`assets/audio/steps-${n}.wav`).then((r) => r.arrayBuffer()).then((b) => audio.decodeAudioData(b)).then((b) => { steps[n] = b; }).catch(console.warn);
  if (!CONFIG.music) return;
  musicEl = new Audio(); musicEl.loop = true;
  const pan = new PannerNode(audio, { panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 1.5, rolloffFactor: 1, positionX: data.music[0], positionY: data.music[1], positionZ: data.music[2] });
  const gain = audio.createGain(); gain.gain.value = CONFIG.musicVolume;
  audio.createMediaElementSource(musicEl).connect(gain).connect(pan).connect(master);
  try {
    musicEl.src = URL.createObjectURL(await (await get(CONFIG.music)).blob());
    if (playing()) await musicEl.play();
  } catch (e) { console.warn('Música indisponível', e); }
}
function footstep() {
  const down = new THREE.Raycaster(body.start.clone(), new THREE.Vector3(0, -1, 0), 0, 1.2);
  const b = steps[grassMesh && onlyGrassBelow(down) ? 'grass' : 'concrete'];
  if (!b) return;
  const s = audio.createBufferSource(), g = audio.createGain();
  s.buffer = b; g.gain.value = 0.23; s.playbackRate.value = 0.94 + Math.random() * 0.12;
  s.connect(g).connect(master); s.start(0, Math.floor(Math.random() * 11) * 0.35, 0.34);
}
function onlyGrassBelow(ray) {
  const hits = ray.intersectObjects(scene.children.filter((o) => o.geometry?.index), false);
  return hits[0]?.object === grassMesh;
}
const fwd = new THREE.Vector3(), up = new THREE.Vector3(), head = new THREE.Vector3();
function moveListener() {
  if (!audio) return;
  const cam = renderer.xr.isPresenting ? renderer.xr.getCamera() : camera, l = audio.listener;
  head.setFromMatrixPosition(cam.matrixWorld);
  fwd.set(0, 0, -1).transformDirection(cam.matrixWorld); up.set(0, 1, 0).transformDirection(cam.matrixWorld);
  if (l.positionX) {
    [l.positionX.value, l.positionY.value, l.positionZ.value] = head;
    [l.forwardX.value, l.forwardY.value, l.forwardZ.value] = fwd;
    [l.upX.value, l.upY.value, l.upZ.value] = up;
  } else { l.setPosition(...head); l.setOrientation(...fwd, ...up); }
}

// ---------- Visitante ----------
const body = new Capsule(new THREE.Vector3(), new THREE.Vector3(), CONFIG.radius);
const vel = new THREE.Vector3(), keys = new Set(), stick = { x: 0, y: 0 };
let yaw = 0, pitch = 0, grounded = false, eye = CONFIG.eye, walked = 0;
const TOP = 1.75;
function place(x, y, z) {
  body.start.set(x, y + CONFIG.radius, z); body.end.set(x, y + TOP - CONFIG.radius, z);
}
function respawn() {
  place(...spawn.pos); yaw = THREE.MathUtils.degToRad(spawn.yaw); pitch = 0; vel.set(0, 0, 0); syncView(0);
}
const wish = new THREE.Vector3(), right = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
function movePlayer(dt, ix, iy, speed, heading) {
  // ix/iy: -1..1, com iy positivo para a frente
  const len = Math.hypot(ix, iy), k = len > 1 ? 1 / len : 1;
  wish.set(-Math.sin(heading), 0, -Math.cos(heading)); right.set(-wish.z, 0, wish.x);
  wish.multiplyScalar(iy * k * speed).addScaledVector(right, ix * k * speed);
  const ease = 1 - Math.exp(-(grounded ? 12 : 4) * dt);
  vel.x += (wish.x - vel.x) * ease; vel.z += (wish.z - vel.z) * ease;
  vel.y = grounded ? Math.max(vel.y, -0.5) : vel.y - CONFIG.gravity * dt;
  const n = Math.max(1, Math.ceil(vel.length() * dt / 0.08)), x0 = body.start.x, z0 = body.start.z;
  for (let i = 0; i < n; i++) {
    body.translate(fwd.copy(vel).multiplyScalar(dt / n));
    collide();
  }
  if (body.start.y < -8) respawn();
  walked += Math.hypot(body.start.x - x0, body.start.z - z0);
  if (grounded && walked > 1.15 + speed * 0.12) { walked = 0; if (audio) footstep(); }
}
function collide() {
  grounded = false;
  const hit = world.capsuleIntersect(body);
  if (!hit) return;
  grounded = hit.normal.y > 0.35;
  if (!grounded) vel.addScaledVector(hit.normal, -Math.min(0, hit.normal.dot(vel)));
  if (hit.depth > 1e-10) body.translate(hit.normal.multiplyScalar(hit.depth));
}
function syncView(dt) {
  const target = keys.has('KeyC') ? CONFIG.crouchEye : CONFIG.eye;
  eye += (target - eye) * (1 - Math.exp(-10 * dt));
  rig.position.set(body.start.x, body.start.y - CONFIG.radius, body.start.z); rig.rotation.set(0, 0, 0);
  camera.position.set(0, eye, 0); camera.rotation.set(pitch, yaw, 0);
}

// ---------- Teclado, rato e toque ----------
let active = false, dragLook = touch, locking = false;
const playing = () => active || renderer.xr.isPresenting;
const MOVE = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyC', 'ShiftLeft', 'ShiftRight'];
addEventListener('keydown', (e) => {
  if (!playing()) return;
  if (e.code === 'KeyM' && !e.repeat) setSound(!soundOn);
  if (e.code === 'Escape') pause();
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (MOVE.includes(e.code)) { keys.add(e.code); e.preventDefault(); }
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
function look(dx, dy, k) {
  yaw -= dx * k; pitch = THREE.MathUtils.clamp(pitch - dy * k, -1.48, 1.48);
}
document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === canvas) look(e.movementX, e.movementY, CONFIG.lookSpeed); });
const pointers = new Map();
canvas.addEventListener('pointerdown', (e) => {
  if (!active || !dragLook) return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, walk: e.pointerType !== 'mouse' && e.clientX < innerWidth / 2 });
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId); if (!p) return;
  if (p.walk) {
    let x = (e.clientX - p.x) / 52, y = (e.clientY - p.y) / 52; const l = Math.max(1, Math.hypot(x, y));
    stick.x = x / l; stick.y = -y / l;
    $('stick').firstChild.style.transform = `translate(${stick.x * 36}px,${-stick.y * 36}px)`;
  } else { look(e.clientX - p.x, e.clientY - p.y, 0.0045); p.x = e.clientX; p.y = e.clientY; }
});
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => {
  if (pointers.get(e.pointerId)?.walk) { stick.x = stick.y = 0; $('stick').firstChild.style.transform = ''; }
  pointers.delete(e.pointerId);
});

function showPlay() {
  active = true; menu.hidden = true; $('dot').hidden = touch; $('stick').hidden = !touch; $('pause').hidden = !dragLook; $('exit').hidden = dragLook;
  canvas.focus(); startAudio(); videos.forEach((s) => s.v.play().catch(() => {}));
}
function pause() {
  if (!active) return;
  active = false; keys.clear(); pointers.clear(); stick.x = stick.y = 0;
  $('enter').textContent = T.resume; menu.hidden = false;
  for (const id of ['dot', 'stick', 'pause', 'exit']) $(id).hidden = true;
  if (document.pointerLockElement) document.exitPointerLock();
  musicEl?.pause();
  $('enter').focus();
}
function fallbackToDrag() { if (dragLook) return; dragLook = true; note.textContent = T.drag; showPlay(); }
$('enter').onclick = async () => {
  note.textContent = '';
  if (dragLook || !canvas.requestPointerLock) { dragLook = true; showPlay(); return; }
  if (locking) return;
  locking = true;
  startAudio(); // tem de começar dentro do clique
  try { await canvas.requestPointerLock(); } catch (e) {
    // Logo a seguir ao Esc o browser recusa por um instante; aí basta clicar outra vez.
    if (!everLocked) fallbackToDrag();
  } finally { locking = false; }
};
let everLocked = false;
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === canvas) { everLocked = true; showPlay(); } else pause();
});
document.addEventListener('pointerlockerror', () => { if (!everLocked) fallbackToDrag(); });
$('pause').onclick = pause;
document.addEventListener('visibilitychange', () => { if (document.hidden && dragLook) pause(); });

// ---------- VR (WebXR) ----------
const pads = {};
let canTurn = true;
for (const i of [0, 1]) {
  const grip = renderer.xr.getControllerGrip(i);
  grip.addEventListener('connected', (e) => { const p = pads[e.data.handedness]; if (p && !e.data.hand) grip.add(p); });
  grip.addEventListener('disconnected', () => grip.clear());
  rig.add(grip);
}
async function setupVR() {
  try { if (!navigator.xr || !(await navigator.xr.isSessionSupported('immersive-vr'))) return; } catch { return; }
  const b = $('vr'); b.hidden = false; b.disabled = false;
  if (headset) { b.className = 'btn main'; $('enter').className = 'btn'; }
  b.onclick = async () => {
    startAudio();
    try {
      const s = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'], optionalFeatures: ['bounded-floor'] });
      await renderer.xr.setSession(s);
    } catch (e) { console.warn(e); note.textContent = T.vrfail; }
  };
}
renderer.xr.addEventListener('sessionstart', () => {
  if (active) pause();
  menu.hidden = true;
  rig.position.set(body.start.x, body.start.y - CONFIG.radius, body.start.z); rig.rotation.set(0, yaw, 0);
  camera.position.set(0, 0, 0); camera.rotation.set(0, 0, 0);
  videos.forEach((s) => s.v.play().catch(() => {}));
  musicEl?.play().catch(() => {});
});
renderer.xr.addEventListener('sessionend', () => {
  yaw = rig.rotation.y; pitch = 0; syncView(1); menu.hidden = false; $('enter').textContent = T.resume; musicEl?.pause(); resize();
});
const local = new THREE.Vector3(), before = new THREE.Vector3();
function updateVR(dt) {
  let mx = 0, my = 0, turn = 0;
  for (const src of renderer.xr.getSession().inputSources) {
    const a = src.gamepad?.axes; if (!a) continue;
    const x = a.length > 2 ? a[2] : a[0], y = a.length > 2 ? a[3] : a[1];
    if (src.handedness === 'left') { mx = Math.abs(x) > 0.15 ? x : 0; my = Math.abs(y) > 0.15 ? -y : 0; }
    if (src.handedness === 'right') turn = x;
  }
  // A cápsula segue a cabeça, para que andar no espaço real também respeite as paredes.
  camera.getWorldPosition(head);
  body.translate(before.set(head.x - body.start.x, 0, head.z - body.start.z));
  if (Math.abs(turn) < 0.4) canTurn = true;
  else if (canTurn && Math.abs(turn) > 0.7) {
    canTurn = false;
    const a = -Math.sign(turn) * THREE.MathUtils.degToRad(CONFIG.snapTurn);
    local.copy(rig.position).sub(head).applyAxisAngle(UP, a); // roda em torno da cabeça
    rig.position.x = head.x + local.x; rig.position.z = head.z + local.z; rig.rotation.y += a;
    rig.updateMatrixWorld(true);
  }
  camera.getWorldDirection(fwd);
  const heading = Math.atan2(-fwd.x, -fwd.z);
  movePlayer(dt, mx, my, CONFIG.vrMove, heading);
  rig.position.x += body.start.x - head.x; rig.position.z += body.start.z - head.z;
  rig.position.y = body.start.y - CONFIG.radius;
}

// ---------- Ciclo principal ----------
function resize() {
  if (renderer.xr.isPresenting) return;
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 75 : 60;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();
let last = 0, videoCheck = 0;
function frame(now) {
  const dt = Math.min((now - last) / 1000 || 0, 0.05); last = now;
  if (!spawn) return;
  if (renderer.xr.isPresenting) updateVR(dt);
  else if (active) {
    const on = (...c) => (c.some((k) => keys.has(k)) ? 1 : 0);
    const ix = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + stick.x, iy = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') + stick.y;
    if (keys.has('Space') && grounded) { vel.y = CONFIG.jump; grounded = false; body.translate(new THREE.Vector3(0, 0.02, 0)); }
    movePlayer(dt, ix, iy, keys.has('KeyC') ? CONFIG.crouch : on('ShiftLeft', 'ShiftRight') ? CONFIG.sprint : CONFIG.walk, yaw);
    syncView(dt);
  }
  // Só os ecrãs próximos ficam a correr, para poupar o processador.
  if ((videoCheck += dt) > 0.5 && playing()) {
    videoCheck = 0;
    for (const s of videos) {
      const near = s.pos.distanceTo(body.start) < 14;
      if (near && s.v.paused) s.v.play().catch(() => {}); else if (!near && !s.v.paused) s.v.pause();
    }
  }
  renderer.render(scene, camera);
  moveListener();
}
renderer.setAnimationLoop(frame);

loadCore().then(() => {
  $('enter').disabled = false; $('enter').textContent = T.enter;
  setupVR();
  return Promise.all([loadArt(), loadVideos()]);
}).then(() => { document.documentElement.dataset.ready = '1'; }).catch((e) => { console.error(e); note.textContent = T.fail; });

// Para testes automáticos
window.gallery = { THREE, renderer, scene, camera, rig, body, videos, frame, place, setView: (y, p = 0) => { yaw = y; pitch = p; syncView(1); }, get grounded() { return grounded; } };
