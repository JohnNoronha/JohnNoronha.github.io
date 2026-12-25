'use strict';
// ---------------------------------------------------------------- línguas
// Textos novos: ['English', 'Português']. Textos da primeira versão: a chave é o português e EN (em-words.js) traz a tradução.
// Para juntar outra língua: acrescenta-a a LANGS, um elemento a cada par e um dicionário como o EN.
const LANGS = { en: 'English', pt: 'Português' };
let LANG = 'en'; try { LANG = localStorage.getItem('stickworld-lang') || 'en'; } catch (e) { } if (!LANGS[LANG]) LANG = 'en';
const EN = {};
function L(s, ...v) {
  if (s && s.raw) { let k = s[0]; for (let i = 1; i < s.length; i++) k += `{${i - 1}}` + s[i]; k = LANG === 'pt' ? k : EN[k] || k; return k.replace(/\{(\d)\}/g, (_, i) => L(v[i])); }
  if (Array.isArray(s)) return s[LANG === 'pt' ? 1 : 0]; if (typeof s !== 'string') return s === undefined || s === null ? '' : String(s);
  return LANG === 'pt' ? s : EN[s] || s;
}
const Q = (en, pt) => LANG === 'pt' ? pt : en;
