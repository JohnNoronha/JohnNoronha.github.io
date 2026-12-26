'use strict';
// ---------------------------------------------------------------- línguas
// Textos: ['English', 'Português']. Textos da primeira versão: a chave é o português e EN (words.js) traz a tradução.
// Outras línguas: js/tr-<língua>.js preenche LX.<língua> = { 'English': 'tradução' }; só se carrega a que está escolhida. O que faltar aparece em inglês.
const LANGS = { en: 'English', pt: 'Português', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano' };
let LANG = 'en'; try { LANG = localStorage.getItem('stickworld-lang') || 'en'; } catch (e) { } if (!LANGS[LANG]) LANG = 'en';
const EN = {}, LX = {}, VQ = ((document.currentScript || {}).src || '').replace(/^[^?]*/, '');
const Tr = {
  // textos com valores: 'Entrar: {0}' vira um padrão, guardado pelas primeiras letras fixas; o resultado fica em memória
  M: new Map(), ix: null, lg: '',
  build() {
    this.lg = LANG; this.M.clear(); this.ix = []; const D = LX[LANG]; if (!D) return; const E = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const k in D) if (/\{\d\}/.test(k)) { const q = k.split(/\{\d\}/), id = [...k.matchAll(/\{(\d)\}/g)].map(m => +m[1]), big = q.reduce((a, b) => b.length > a.length ? b : a); if (big.trim().length < 2) continue; this.ix.push([big, new RegExp('^' + q.map(E).join('([\\s\\S]*?)') + '$'), id, D[k], k.length]); }
    this.ix.sort((a, b) => b[4] - a[4]);
  },
  t(s) {
    const D = LX[LANG]; if (!D || !s) return s; const d = D[s]; if (d !== undefined) return d; if (this.lg !== LANG) this.build(); let r = this.M.get(s); if (r !== undefined) return r; r = s;
    if (s.length > 3 && s.length < 900) for (const [big, re, id, tr] of this.ix) { if (!s.includes(big)) continue; const m = re.exec(s); if (!m) continue; r = tr.replace(/\{(\d)\}/g, (_, i) => { const j = id.indexOf(+i); return j < 0 ? '' : D[m[j + 1]] ?? m[j + 1]; }); break; }
    if (this.M.size > 4000) this.M.clear(); this.M.set(s, r); return r;
  },
  // traz o ficheiro da língua e só depois a aplica
  load(k, fn) { if (k === 'en' || k === 'pt' || LX[k]) return fn(); const s = document.createElement('script'); s.src = 'js/tr-' + k + '.js' + VQ; s.onload = s.onerror = () => fn(); document.head.append(s); },
};
if (LANG !== 'en' && LANG !== 'pt') document.write('<script src="js/tr-' + LANG + '.js' + VQ + '"><\/script>');
function L(s, ...v) {
  if (s && s.raw) { let k = s[0]; for (let i = 1; i < s.length; i++) k += `{${i - 1}}` + s[i]; if (LANG !== 'pt') { k = EN[k] || k; if (LANG !== 'en') k = (LX[LANG] || EN)[k] || k; } return k.replace(/\{(\d)\}/g, (_, i) => L(v[i])); }
  if (Array.isArray(s)) return LANG === 'pt' ? s[1] : LANG === 'en' ? s[0] : Tr.t(s[0]); if (typeof s !== 'string') return s === undefined || s === null ? '' : String(s);
  return LANG === 'pt' ? s : LANG === 'en' ? EN[s] || s : Tr.t(EN[s] || s);
}
const Q = (en, pt) => LANG === 'pt' ? pt : LANG === 'en' ? en : Tr.t(en);
