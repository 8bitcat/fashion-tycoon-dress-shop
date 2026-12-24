// Språken. Texterna skrivs [engelska, svenska] där de används. De andra tretton ligger i i18n/<språk>.js med engelskan som nyckel.
export const SPRAK = [['en', 'English'], ['sv', 'Svenska'], ['da', 'Dansk'], ['de', 'Deutsch'], ['es', 'Español'], ['fi', 'Suomi'], ['fr', 'Français'], ['id', 'Indonesia'], ['it', 'Italiano'], ['ms', 'Melayu'], ['nb', 'Norsk'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['pt', 'Português'], ['tr', 'Türkçe']];
const NYCKEL = 'fashiontycoon.sprak', finns = (s) => SPRAK.some((x) => x[0] === s);
const ren = (s) => { const k = String(s || '').toLowerCase().split(/[-_]/)[0]; return { no: 'nb', nn: 'nb', in: 'id' }[k] || k; };
function valj() { const q = ren(new URLSearchParams(location.search).get('lang')); if (finns(q)) return q; let s = null; try { s = localStorage.getItem(NYCKEL); } catch { /* spärrat */ } if (finns(s)) return s; for (const l of navigator.languages || [navigator.language]) if (finns(ren(l))) return ren(l); return 'en'; }
export const LANG = valj();
let ordbok = null; export const saknas = new Set();
export async function laddaSprak() { document.documentElement.lang = LANG; if (LANG !== 'en' && LANG !== 'sv') try { ordbok = (await import(`./i18n/${LANG}.js`)).default; } catch { ordbok = null; } }
export function L(par, ...varden) { if (typeof par === 'string') return par; let t = LANG === 'sv' ? par[1] : LANG === 'en' ? par[0] : ordbok?.[par[0]]; if (t == null) { saknas.add(par[0]); t = par[0]; } t = t.replace(/(\d) %/g, '$1\u00a0%'); return varden.length ? t.replace(/\{(\d)\}/g, (_, i) => varden[i] ?? '') : t; }
export function bytSprak(s) { try { localStorage.setItem(NYCKEL, s); } catch { /* spärrat */ } location.reload(); }
const gruppen = (n) => { try { return n.toLocaleString(LANG === 'nb' ? 'nb-NO' : LANG); } catch { return String(n); } };
const STEG = ['', 'K', 'M', 'B', 'T', 'aa', 'ab', 'ac', 'ad', 'ae', 'af', 'ag', 'ah', 'ai', 'aj', 'ak', 'al', 'am', 'an', 'ao', 'ap', 'aq'];
export function tal(n) { n = Math.floor(n); if (n < 1e5) return gruppen(n); let i = 0; while (n >= 1000 && i < STEG.length - 1) { n /= 1000; i++; } const s = n < 10 ? Math.floor(n * 100) / 100 : n < 100 ? Math.floor(n * 10) / 10 : Math.floor(n); return gruppen(s) + STEG[i]; }
export function tid(s) { s = Math.ceil(s); if (s < 60) return s + ' s'; if (s < 3600) { const m = Math.floor(s / 60), r = s % 60; return r && m < 10 ? `${m} min ${r} s` : `${Math.ceil(s / 60)} min`; } const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return m ? `${h} h ${m} min` : `${h} h`; }
