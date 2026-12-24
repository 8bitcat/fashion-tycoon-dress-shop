// Människorna på Thimble Lane: kunder, personal och katten Bobbin. En figur byggs av kropp, frisyr, ansikte och
// de kläder som ritas i plagg.js, så att varje kund kan gå ut i det spelaren har sytt.
import { KLIPP, ritaPlagg, ritaBak, pensel, armar } from './plagg.js';
import { tona } from './tyg.js';
import { TYG } from './data.js';
const { Pix, mix, hash } = window.ARK;
export const KROPP = { w: 54, h: 60, cx: 27, s: 0.94, hals: 30, axel: 31, axelB: 5.4, brost: 35, brostB: 4.3, midja: 39, midjaB: 3.7, hoft: 43, hoftB: 4.9, kna: 48, fot: 53, ben: 3, arm: 2.7, hand: 42, armUt: 6.7, hu: { y: 16, b: 7, h: 14 }, mark: 55 };
// samma kropp i stort, till spegeln: pixlarna är lika stora, det är figuren som får fler
const Z = 2.3, STOR = { ...Object.fromEntries(Object.entries(KROPP).map(([n, v]) => [n, typeof v === 'number' ? (['axelB', 'brostB', 'midjaB', 'hoftB', 'ben', 'arm', 'armUt', 's'].includes(n) ? v * Z : Math.round(v * Z)) : v])), hu: { y: Math.round(16 * Z), b: 7 * Z, h: 32 }, z: Z };
export const PORTRATT = { w: 66, h: 62, cx: 33, s: 2.3, bara: 'hatt', hu: { y: 19, b: 16, h: 32 } };
export const HUD = [0xfbd8b4, 0xf2c096, 0xe0a070, 0xb87848, 0x8c5434, 0x643a28];
export const HAR = { svart: 0x3a2a34, brun: 0x6c4028, kastanj: 0x9c5430, honung: 0xd8a04c, blond: 0xf0cc78, rod: 0xd0643c, gra: 0xb8b0ac, vit: 0xf0e8dc, rosa: 0xe88aa8, bla: 0x5a7cb8 };
export const STILAR = ['kort', 'page', 'lang', 'knut', 'tofsar', 'lockar', 'afro', 'svans', 'sidbena', 'spret', 'flatkrans', 'skallig', 'sjal'];

// ---------- huvudet, i samma kod för den lilla figuren och det stora porträttet ----------
function har(P, V, k, f, lager, dx, bak) {
  const h = k.hu, u = h.b / 7, c = HAR[f.harfarg] ?? 0x6c4028, y0 = h.y, s = f.har, T = (x, y, n) => { const g = hash(x >> 1, y >> (u > 1.5 ? 2 : 1), 8); return tona(c, n === 0 && g > 0.82 ? 1 : n); };
  const oval = (cx, cy, rx, ry, villkor) => { for (let j = Math.floor(-ry); j <= ry; j++) for (let i = Math.floor(-rx); i <= rx; i++) { const q = ((i + 0.5) / rx) ** 2 + ((j + 0.5) / ry) ** 2; if (q > 1 || (villkor && !villkor(i, j))) continue; V.L(Math.round(cx) + i, Math.round(cy) + j, T(i + 60, j + 60, i + j < -(rx + ry) * 0.42 ? 1 : i > rx * 0.45 ? -1 : 0)); } };
  const mitt = y0 + h.h * 0.46;
  if (lager === 0) {   // bakom huvudet
    if (s === 'lang') { oval(0, mitt, 8.2 * u, 8.6 * u); for (let y = Math.round(mitt); y < y0 + 21 * u; y++) V.R(Math.round(-8 * u), y, Math.round(16 * u), 1, (x) => T(x, y, x > k.cx + 4 * u ? -2 : -1)); } if (s === 'page') { oval(0, mitt, 8.4 * u, 8.4 * u); V.R(Math.round(-8.2 * u), Math.round(mitt), Math.round(16.4 * u), Math.round(7 * u), (x, y) => T(x, y, x > k.cx + 4 * u ? -2 : -1)); }
    if (s === 'afro') oval(0, y0 + 4.6 * u, 10.4 * u, 9.6 * u); if (s === 'lockar') for (const [x, y, r] of [[-7, 4, 4], [7, 4, 4], [-8, 9, 3.6], [8, 9, 3.6], [-6.5, 13, 3.2], [6.5, 13, 3.2], [0, 1, 6]]) oval(x * u, y0 + y * u, r * u, r * u); if (s === 'knut') oval(0, y0 - 2.6 * u, 3.7 * u, 3.3 * u);
    if (s === 'tofsar') for (const q of [-1, 1]) { oval(q * 9 * u, y0 + 9 * u, 2.7 * u, 5 * u); } if (s === 'svans') oval((bak ? 0 : -dx * 3 + 6) * u, y0 + (bak ? 8 : 7) * u, 3 * u, 6.4 * u); if (s === 'sjal') { const F = (x, y, n) => tona(f.sjal, n); V.form(y0 - u, y0 + h.h + 1.6 * u, (y) => 8.1 * u * Math.sqrt(Math.max(y < mitt ? 0.04 : 0.3, 1 - ((y - mitt) / ((y < mitt ? 7.7 : 12) * u)) ** 2)) + (y > y0 + h.h * 0.8 ? u : 0), F, { utanKant: 1 }); }
    return;
  }
  if (bak) { if (s === 'skallig') return; if (s === 'sjal') { har(P, V, k, f, 0, 0, false); return; } oval(0, mitt - 0.3 * u, 7.5 * u, 7.7 * u, (i, j) => j < ({ kort: 5, spret: 4.4, sidbena: 5 }[s] ?? 8) * u); if (s === 'svans' || s === 'knut') oval(0, y0 + (s === 'svans' ? 9 : -2.6) * u, 2.8 * u, (s === 'svans' ? 6 : 3) * u); if (s === 'tofsar') for (let j = 0; j < 12 * u; j++) V.L(0, Math.round(y0 + j), tona(HUD[f.hud], 0)); return; }
  const lugg = (hojd, fn) => oval(0, mitt - 0.4 * u, 7.6 * u, 7.8 * u, (i, j) => j + 7.8 * u < hojd * u + fn((i - dx * u) / u) * u);
  if (s === 'kort') lugg(3.6, (x) => (Math.abs(x) > 5 ? 3.6 : Math.abs(x) * 0.12)); if (s === 'sidbena') lugg(3.2, (x) => (x < -4.8 ? 4 : x > 5 ? 3.4 : (x + 3) * 0.32)); if (s === 'page') lugg(5, (x) => (Math.abs(x) > 5 ? 8.4 : 0)); if (s === 'lang') lugg(3.4, (x) => (Math.abs(x) > 5.2 ? 10 : Math.abs(x) * 0.34)); if (s === 'knut') lugg(3.5, (x) => (Math.abs(x) > 5.6 ? 3 : -Math.abs(x) * 0.1)); if (s === 'svans') lugg(3.4, (x) => (x > 4.5 ? 4 : (4 - x) * 0.22));
  if (s === 'tofsar') lugg(3.9, (x) => (Math.abs(x) > 5.4 ? 3 : Math.abs(x) < 0.7 ? -1.6 : 0)); if (s === 'lockar') { lugg(3.8, (x) => (Math.abs(x) > 5 ? 4 : Math.round(Math.sin(x * 1.7) * 1))); } if (s === 'afro') lugg(4, (x) => (Math.abs(x) > 5.4 ? 3 : Math.round(Math.sin(x * 2.1) * 0.6)));
  if (s === 'spret') { lugg(3.2, (x) => (Math.abs(x) > 5.4 ? 3 : 0)); for (const x of [-5, -2, 1, 4]) for (let j = 0; j < 3 * u; j++) V.R(Math.round((x + dx * 0.4) * u + j * 0.4), Math.round(y0 - 0.2 * u - j), Math.max(1, Math.round(2.2 * u - j * 0.7)), 1, T(x + 9, j, x < 0 ? 1 : 0)); } if (s === 'flatkrans') { lugg(3.3, (x) => (Math.abs(x) > 5.4 ? 2.4 : Math.abs(x) * 0.2)); for (let i = -7; i <= 7; i++) V.R(Math.round(i * u), Math.round(y0 + (0.6 + i * i * 0.05) * u), Math.max(1, Math.round(u)), Math.max(1, Math.round(1.8 * u)), T(i, 0, i & 1 ? 1 : -2)); }
  if (s === 'skallig') for (const q of [-1, 1]) oval(q * 6.8 * u, y0 + 8 * u, 1.5 * u, 2.8 * u); if (s === 'sjal') { const F = (x, y, n) => tona(f.sjal, n); for (let y = Math.round(y0 - u); y < y0 + h.h + 1.4 * u; y++) { const q = (y - mitt) / (8.2 * u), b = 8 * u * Math.sqrt(Math.max(q < 0 ? 0.04 : 0.36, 1 - (q < 0 ? (q * 1.06) ** 2 : q * q))), inne = Math.abs(q) < 0.62 ? 5.1 * u * Math.sqrt(1 - (q / 0.62) ** 2) : 0; for (let x = Math.round(-b); x < b; x++) if (Math.abs(x + 0.5 - dx * u) > inne) V.L(x, y, F(k.cx + x, y, x < -b * 0.6 ? 1 : x > b * 0.6 ? -2 : 0)); } }
}
function ansikte(V, k, f, p, dx) {
  const h = k.hu, u = h.b / 7, stor = u > 1.6, hud = HUD[f.hud], y = Math.round(h.y + h.h * 0.52), X = (x) => Math.round((x + dx * 1.5) * u), mork = 0x33202c, og = p.ogon || 'opp';
  for (const q of [-1, 1]) {
    const x = X(q * 3) - (stor ? 2 : 1);
    if (og === 'glad') { if (stor) { V.R(x, y + 1, 1, 2, mork); V.R(x + 1, y, 3, 1, mork); V.R(x + 4, y + 1, 1, 2, mork); } else { V.L(x - (q < 0 ? 1 : 0), y + 1, mork); V.L(x + (q < 0 ? 0 : 1), y, mork); V.L(x + (q < 0 ? 1 : 2), y + 1, mork); } }
    else if (og === 'blink') V.R(x, y + (stor ? 3 : 1), stor ? 5 : 2, 1, mix(hud, mork, 0.6)); else if (stor) { V.R(x, y - 2, 4, 7, mork); V.R(x - 1, y - 1, 6, 4, mork); V.R(x, y - 1, 2, 2, 0xffffff); V.L(x + 3, y + 2, mix(HAR[f.harfarg] ?? 0x6c4028, 0xffffff, 0.3)); } else { V.R(x, y - 1, 2, 3, mork); V.L(x, y - 1, 0xffffff); }
    if (stor) { const br = tona(HAR[f.harfarg] ?? 0x6c4028, -1), ner = og === 'ledsen' ? 1 : 0; V.R(x - 1, y - 6 + (q < 0 ? 0 : ner), 3, 1, br); V.R(x + 2, y - 6 + (q < 0 ? ner : 0), 3, 1, br); }
    const kx = X(q * 4.6) - (stor ? 2 : q < 0 ? 1 : 0); V.R(kx, y + Math.round(2.4 * u), stor ? 5 : 2, stor ? 3 : 1, mix(hud, 0xe8605c, 0.42));
    if (f.glas) { const g = 0x4c3444, a = X(q * 3) - Math.round(2.2 * u), b = Math.round(4.4 * u); V.R(a, y - Math.round(1.6 * u), b, 1, g); V.R(a, y + Math.round(2.1 * u), b, 1, g); V.R(a - 1, y - Math.round(1.2 * u), 1, Math.round(3 * u), g); V.R(a + b, y - Math.round(1.2 * u), 1, Math.round(3 * u), g); }
  }
  if (stor) { V.R(X(0) - 1, y + 5, 3, 1, mix(hud, 0xa85040, 0.42)); if (f.frakn) for (const [a, b] of [[-10, 5], [-7, 6], [8, 5], [11, 6], [-9, 8], [10, 8]]) V.L(a + Math.round(dx * 1.5 * u), y + b, mix(hud, 0xa85030, 0.5)); }
  const m = y + Math.round(4 * u), mf = 0x9c3c40, mun = p.mun || 'le';
  if (mun === 'skratt') { V.R(X(0) - Math.round(1.6 * u), m - 1, Math.round(3.2 * u), stor ? 5 : 2, 0x7c2c38); V.R(X(0) - Math.round(1.6 * u), m - 1, Math.round(3.2 * u), 1, 0xfff4ec); if (stor) V.R(X(0) - 2, m + 2, 4, 1, 0xe88a8a); } else if (mun === 'o') V.R(X(0) - (stor ? 1 : 0), m - 1, stor ? 3 : 1, stor ? 4 : 2, 0x7c2c38); else if (mun === 'ner') { V.R(X(0) - Math.round(1.1 * u), m, Math.round(2.2 * u), 1, mf); if (stor) { V.L(X(0) - 4, m + 1, mf); V.L(X(0) + 3, m + 1, mf); } } else { V.R(X(0) - Math.round(1.1 * u), m, Math.round(2.2 * u), 1, mf); if (stor) { V.L(X(0) - 4, m - 1, mf); V.L(X(0) + 3, m - 1, mf); } }
  if (f.skagg) { const c = HAR[f.harfarg]; for (let j = 0; j < 5.4 * u; j++) { const b = (6.2 - (j / u) * 0.8) * u; for (let x = Math.round(-b); x < b; x++) { const yy = Math.round(h.y + h.h * 0.76 + j); if (f.skagg === 'must' ? j < 1.7 * u && Math.abs(x) < 4.4 * u && !(j > u && Math.abs(x) < u) : !(Math.abs(x - X(0)) < 1.7 * u && yy >= m - 1 && yy < m + 2)) V.L(x + (f.skagg === 'must' ? X(0) : 0), f.skagg === 'must' ? m - Math.round(1.8 * u) + Math.round(j) : yy, tona(c, x > b * 0.4 ? -1 : j < 1 ? 1 : 0)); } } }
}
function skalle(V, k, hud) { const h = k.hu; for (let j = 0; j < h.h; j++) { const q = (j + 0.5) / h.h, b = h.b * (q < 0.5 ? Math.sqrt(Math.max(0, 1 - ((q - 0.52) / 0.54) ** 2)) : 1 - (q - 0.5) ** 2 * 1.75); for (let x = Math.round(-b); x < Math.round(b); x++) V.L(x, h.y + j, tona(hud, x > b * 0.66 ? -1 : 0)); } const o = Math.round(h.b * 0.36); for (const q of [-1, 1]) V.R(q < 0 ? -Math.round(h.b) - Math.round(h.b * 0.12) : Math.round(h.b) - 1, Math.round(h.y + h.h * 0.5), Math.max(1, Math.round(h.b * 0.16)) + (q > 0 ? 0 : 0), o, tona(hud, q < 0 ? 0 : -2)); }
export function porträtt(f, p = {}, hatt = null) {
  const key = 'P' + f.id + JSON.stringify([p, hatt]); if (minne.has(key)) return minne.get(key); const k = PORTRATT, P = Pix(k.w, k.h), V = pensel(P, k), hud = HUD[f.hud], dx = p.dir || 0;
  har(P, V, k, f, 0, dx, false); const t = TYG[(f.klader.find((q) => TACKER(q.id).upp) || f.klader[0] || {}).tyg]; for (let y = 48; y < k.h; y++) { const b = Math.min(24, 6 + (y - 47) * 4); V.R(-b, y, b * 2, 1, (x) => (Math.abs(x - k.cx) < 6 - (y - 48) * 0.3 ? tona(hud, -1) : t ? tona(parseInt(t.a.slice(1), 16), x > k.cx + 12 ? -2 : x < k.cx - 17 ? 1 : 0) : 0xc8785c)); }
  skalle(V, k, hud); ansikte(V, k, f, p, dx); har(P, V, k, f, 1, dx, false); V.har = (x, y) => P.get(k.cx + x, y) >= 0; const ht = hatt || (f.hatt && { id: f.hatt[0], tyg: f.hatt[1] }); if (ht) ritaPlagg(P, k, ht.id, ht.tyg, ht.garn); P.kontur(); const c = P.canvas(); spara(key, c); return c;
}
const minne = new Map(), spara = (k, c) => { if (minne.size > 700) for (const n of [...minne.keys()].slice(0, 200)) minne.delete(n); minne.set(k, c); };

// ---------- hela figuren. p: dir -1..1, steg 0–3 (0 = står), bak, ogon, mun, upp [-1,1] = lyfta armar, bar = {plagg,tyg,garn} ----------
const TACKER = (id) => { const K = KLIPP[id], x = K.x || []; const hel = ['rustning', 'robot'].some((d) => x.includes(d)); return { upp: !!(K.topp || K.kappa || K.vit) || hel || x.includes('bikropp'), ner: !!(K.kjol || K.byxa) || hel, sko: !!K.sko, hatt: !!K.hatt || ['kaninhuva', 'drakhuva', 'hjalm', 'antenner', 'glaskupa', 'sloja', 'robot'].some((d) => x.includes(d)), kjol: !!K.kjol }; };
export function figur(f, p = {}) {
  const key = f.id + '|' + [p.dir || 0, p.steg || 0, p.bak ? 1 : 0, p.ogon, p.mun, p.upp, p.bar ? Object.values(p.bar) : 0, p.smal || 0, p.stor ? 1 : 0].join(); if (minne.has(key)) return minne.get(key);
  const k = { ...(p.stor ? STOR : KROPP), upp: p.upp }, z = k.z || 1, n3 = Math.round(3 * z), dx = p.dir || 0, hud = HUD[f.hud], P = Pix(k.w, k.h), sw = [0, 1, 0, -1][p.steg || 0], bar = p.bar, tack = bar ? TACKER(bar.plagg) : {};
  const egna = f.klader.filter((q) => { const t = TACKER(q.id); return !((t.upp && tack.upp) || (t.ner && tack.ner && !t.upp) || (t.ner && t.upp && (tack.ner || tack.upp))); }), helt = f.klader.length === 1 && egna.length === 0;   // en klänning byts mot linne och shorts under
  const gang = (Q, delat) => { for (let y = 0; y < k.h; y++) for (let x = 0; x < k.w; x++) { const c = Q.get(x, y); if (c < 0) continue; if (y <= k.hoft + 1 || !sw) { P.px(x, y, c); continue; } const v = (y - k.hoft) / (k.fot - k.hoft), sida = x < k.cx ? -1 : 1; if (delat) { const fram = sida === sw; P.px(x + Math.round(sw * (dx || 0.3) * v * (fram ? 1.7 : -1.7) * sida * sw), y - (fram ? Math.round(v) : 0), c); } else P.px(x + Math.round(sw * v * 0.9), y, c); } };
  const lag = (fn, delat) => { const Q = Pix(k.w, k.h), V = pensel(Q, k); V.har = (x, y) => Q.get(k.cx + x, y) >= 0; fn(Q, V); gang(Q, delat); };
  const V = pensel(P, k); if (bar) ritaBak(P, k, bar.plagg, bar.tyg); for (const q of egna) ritaBak(P, k, q.id, q.tyg); if (!p.bak) har(P, V, k, f, 0, dx, false);
  // ben och skor
  const skoF = f.sko ?? 0x5c3a34; lag((Q, W) => { for (const q of [-1, 1]) { const m = Math.round(q * k.hoftB * 0.52 - (q < 0 ? 1.6 : 1.4) * z); for (let y = k.hoft; y < k.fot; y++) W.R(m, y, n3, 1, tona(hud, q > 0 ? -1 : 0)); W.R(m - (dx < 0 ? 1 : 0), k.fot - 1, n3 + (dx ? 1 : 0), 1, tona(skoF, 1)); W.R(m - (dx < 0 ? 1 : 0), k.fot, n3 + (dx ? 1 : 0), Math.round(2 * z), tona(skoF, q > 0 ? -1 : 0)); } }, true);
  // bål och armar
  armar(P, k, V, 'lang', (x, y, n) => tona(hud, n < 0 ? -1 : 0), -0.9); for (const q of [-1, 1]) { const u = p.upp?.includes(q); V.R(Math.round(q * (k.armUt + (u ? 3 * z : 0)) - 1.4 * z), u ? 2 * k.axel - k.hand + 0 : k.hand - 1, n3, n3, tona(hud, q > 0 ? -1 : 0)); }
  V.form(k.axel, k.hoft + 2, (y) => V.kropp(y), (x, y, n) => tona(helt ? 0xfff4e4 : hud, Math.min(0, n))); V.R(-Math.round(2 * z), k.hals - 1, Math.round(4 * z), n3 + 1, tona(hud, -1));
  const kl = (id, tyg, garn) => { const K = KLIPP[id]; if (K.byxa || K.sko) lag((Q) => ritaPlagg(Q, k, id, tyg, garn), true); else lag((Q) => ritaPlagg(Q, k, id, tyg, garn), false); };
  const huvor = egna.filter((q) => TACKER(q.id).hatt); const ord = [...egna.map((q) => () => kl(q.id, q.tyg, q.garn))]; ord.forEach((g) => g()); if (helt && !tack.ner) kl('shorts', 'kakao');
  if (f.forklade) kl('forklade', f.forklade);
  const barHatt = bar && tack.hatt; if (bar && !barHatt) kl(bar.plagg, bar.tyg, bar.garn);
  if (p.vaska) { const c = 0xf0dcb4; V.R(8, k.hand - 1, 5, 6, (x, y) => tona(c, x > k.cx + 11 ? -1 : 0)); V.R(9, k.hand - 3, 1, 2, 0xa8596b); V.R(11, k.hand - 3, 1, 2, 0xa8596b); V.R(9, k.hand + 1, 3, 2, 0xa8596b); }
  skalle(V, k, hud); if (!p.bak) ansikte(V, k, f, p, dx); har(P, V, k, f, 1, dx, p.bak);
  huvor.forEach((q) => kl(q.id, q.tyg, q.garn)); if (barHatt) kl(bar.plagg, bar.tyg, bar.garn); else if (f.hatt && !tack.hatt) kl(f.hatt[0], f.hatt[1]);
  if (f.matt && !p.stor) for (const q of [-1, 1]) for (let y = k.axel; y < k.midja + 2; y++) V.L(q * 3 - (q > 0 ? 1 : 0), y, y % 3 ? 0xf6d050 : 0x8c5a3c);
  P.kontur(); let c = P.canvas();
  if (p.smal) { const q = document.createElement('canvas'); q.width = k.w; q.height = k.h; const g = q.getContext('2d'); const b = Math.max(3, Math.round(k.w * p.smal)), x0 = (k.w - b) >> 1; for (let x = 0; x < b; x++) g.drawImage(c, Math.floor((x + 0.5) / b * k.w), 0, 1, k.h, x0 + x, 0, 1, k.h); c = q; }
  spara(key, c); return c;
}

// ---------- vem är kunden? allt räknas ur ett tal, så att samma kund ser likadan ut varje gång ----------
const FORNAMN = 'Adele,Alba,Amir,Anouk,Arlo,Asta,Beatrix,Birger,Bruno,Camille,Cleo,Dario,Dolores,Edda,Elio,Elsie,Esme,Fatou,Felix,Fern,Frida,Gaston,Greta,Hana,Harald,Ida,Ingrid,Iris,Jasper,Juno,Kenji,Lars,Leila,Linus,Lola,Lucien,Luna,Mabel,Maja,Marcel,Mina,Moss,Nadia,Nils,Noa,Olga,Omar,Oona,Otis,Pablo,Pearl,Petra,Quinn,Rafi,Rosa,Rufus,Sami,Selma,Sigge,Sol,Suki,Theo,Tilde,Uma,Vera,Viggo,Wanda,Wilma,Yara,Yusuf,Zelda'.split(',');
const UPP = ['troja', 'skjorta', 'linne', 'kofta', 'm_polo', 'm_huva'], NER = ['byxor', 'kjol', 'byxor', 'shorts', 'kjol'], HELA = ['kl_sommar', 'kl_skjort', 'kl_a', 'hangsle'], EGNA = ['grasbomull', 'himmel', 'kakao', 'ljung', 'mjolk', 'denim', 'pion', 'rodull', 'tweed', 'smor', 'sjoman'];
const folk = new Map();
export function person(n) {
  if (folk.has(n)) return folk.get(n); let i = 0; const r = () => hash(n % 9973, ++i, (n >> 3) % 977), ur = (l) => l[Math.floor(r() * l.length) % l.length], gammal = r() < 0.2;
  const f = { id: 'k' + n, namn: ur(FORNAMN), hud: Math.floor(r() * 6), har: ur(STILAR), glas: r() < (gammal ? 0.6 : 0.18), frakn: r() < 0.25, sko: ur([0x5c3a34, 0x3a2a34, 0xa8596b, 0x4a6a9c, 0x96643c, 0xf0e4cc]) };
  f.harfarg = gammal ? ur(['gra', 'vit']) : f.hud > 2 ? ur(['svart', 'svart', 'brun', 'bla']) : ur(['svart', 'brun', 'kastanj', 'honung', 'blond', 'rod', 'rosa']); f.sjal = ur([0x4f9a8b, 0xa8596b, 0x6c4494, 0xefb04a, 0x3d6cb8]); if (['kort', 'sidbena', 'skallig', 'spret'].includes(f.har) && r() < 0.34) f.skagg = r() < 0.5 ? 'must' : 'hel'; if (f.har === 'sjal' || ['rosa', 'bla'].includes(f.harfarg)) f.skagg = null;
  const a = ur(EGNA); let b = ur(EGNA); if (b === a) b = 'kakao' === a ? 'mjolk' : 'kakao'; f.klader = r() < 0.3 ? [{ id: ur(HELA), tyg: a }] : [{ id: ur(NER), tyg: b }, { id: ur(UPP), tyg: a }]; folk.set(n, f); if (folk.size > 300) folk.delete(folk.keys().next().value); return f;
}
const P0 = (id, hud, har, harfarg, ner, upp, forklade, o = {}) => ({ id: 'p' + id, hud, har, harfarg, klader: upp ? [{ id: ner[0], tyg: ner[1] }, { id: upp[0], tyg: upp[1] }] : [{ id: ner[0], tyg: ner[1] }], forklade, sko: 0x5c3a34, matt: 1, ...o });
export const FOLK = {
  du: P0('du', 1, 'knut', 'kastanj', ['kl_skjort', 'pion'], null, null, { sko: 0xa8596b }),
  odile: P0('odile', 0, 'knut', 'vit', ['kjol', 'ljung'], ['skjorta', 'mjolk'], 'rodull', { glas: 1 }), pim: P0('pim', 3, 'spret', 'svart', ['shorts', 'kakao'], ['troja', 'smor'], null, { frakn: 1 }), fleur: P0('fleur', 4, 'afro', 'brun', ['kl_a', 'pion'], null, null), basil: P0('basil', 1, 'sidbena', 'honung', ['byxor', 'himmel'], ['t_vast', 'grasbomull'], null, { skagg: 'must' }),
  mirabel: P0('mirabel', 2, 'lang', 'rod', ['kl_lang', 'ljung'], null, null, { hatt: ['h_klocka', 'rodull'] }), knut: P0('knut', 0, 'kort', 'gra', ['byxor', 'kakao'], ['kofta', 'grasbomull'], null, { skagg: 'hel', hatt: ['h_vidfjader', 'kakao'] }), tova: P0('tova', 0, 'flatkrans', 'blond', ['kjol', 'mjolk'], ['m_lusekofta', 'rodull'], null, { frakn: 1 }), bram: P0('bram', 5, 'skallig', 'svart', ['byxor', 'kakao'], ['m_ullig', 'mjolk'], 'kakao', { skagg: 'hel' }),
  sten: P0('sten', 1, 'kort', 'svart', ['byxor', 'denim'], ['skjorta', 'himmel'], 'kakao', { skagg: 'must' }), ines: P0('ines', 2, 'page', 'brun', ['byxor', 'himmel'], ['k_regn', 'smor'], null), gus: P0('gus', 1, 'skallig', 'gra', ['byxor', 'denim'], ['skjorta', 'rodull'], 'kakao', { glas: 1, skagg: 'hel' }), lilou: P0('lilou', 3, 'tofsar', 'svart', ['hangsle', 'pion'], null, null),
  kaya: P0('kaya', 4, 'svans', 'svart', ['d_yoga', 'ljung'], null, null), otto: P0('otto', 0, 'kort', 'rod', ['d_joggare', 'grasbomull'], null, null, { skagg: 'must', hatt: ['h_keps', 'mjolk'] }), edmund: P0('edmund', 5, 'kort', 'gra', ['t_kostym', 'himmel'], null, null, { glas: 1, skagg: 'must' }), noor: P0('noor', 2, 'sjal', 'svart', ['byxor', 'kakao'], ['t_vast', 'ljung'], null, { sjal: 0x4f9a8b }),
  zaza: P0('zaza', 4, 'lockar', 'rosa', ['kl_hangsel', 'smor'], null, null), milo: P0('milo', 1, 'spret', 'bla', ['hangsle', 'grasbomull'], null, null, { glas: 1 }), celeste: P0('celeste', 0, 'knut', 'blond', ['b_enkel', 'himmel'], null, null), hugo: P0('hugo', 3, 'sidbena', 'svart', ['t_smoking', 'mjolk'], null, null, { matt: 0 }), odette: P0('odette', 2, 'page', 'gra', ['kjol', 'kakao'], ['m_polo', 'ljung'], 'mjolk', { glas: 1 }),
};

// ---------- Bobbin, katten ----------
export function katt(lage, n = 0, vand = false) {
  const key = ['katt', lage, n, vand].join(); if (minne.has(key)) return minne.get(key); const P = Pix(30, 24), a = 0xe89850, l = 0xfff0d6, m = 0xb8642c, S = 20;
  const o = (x, y, rx, ry, c) => { for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) if (((i + 0.3) / rx) ** 2 + ((j + 0.3) / ry) ** 2 <= 1) P.px(x + i, y + j, tona(c, i + j < -(rx + ry) * 0.5 ? 1 : j > ry * 0.5 ? -1 : 0)); }, R = (x, y, b, h, c) => P.rect(x, y, b, h, c);
  const huv = (x, y, og) => { o(x, y, 5.2, 4.4, a); for (const q of [-4, 2]) { R(x + q, y - 6, 2, 3, a); P.px(x + q + (q < 0 ? 0 : 1), y - 7, a); P.px(x + q + (q < 0 ? 1 : 0), y - 5, 0xf6b4c0); } R(x - 1, y - 4, 1, 2, m); R(x + 1, y - 4, 1, 2, m); R(x - 2, y + 1, 4, 3, l); if (og) { R(x - 3, y - 1, 1, 2, 0x33202c); R(x + 2, y - 1, 1, 2, 0x33202c); } else { R(x - 4, y, 2, 1, 0x7c3c20); R(x + 1, y, 2, 1, 0x7c3c20); } P.px(x - 1, y + 1, 0xd8606c); P.px(x, y + 1, 0xd8606c); };
  if (lage === 'sover') { o(15, 16, 10, 5 + (n & 1) * 0.6, a); for (const x of [10, 14, 18]) R(x, 11 - (n & 1), 1, 3, m); for (let i = 0; i < 9; i++) R(16 - i, 20 - (i > 6 ? 1 : 0), 1, 2, i > 6 ? l : a); huv(22, 15, false); }
  else if (lage === 'gar') { for (const [x, d] of [[8, 0], [11, 1], [18, 1], [21, 0]]) { const lyft = (n + d) % 2; R(x + (lyft ? 1 : 0), 15, 2, 6 - lyft, a); R(x + (lyft ? 1 : 0), 20 - lyft, 2, 1, l); } o(14, 14, 8, 4, a); for (const x of [9, 12, 15]) R(x, 10, 1, 3, m); for (let i = 0; i < 8; i++) R(5 - (i >> 2), 13 - i, 2, 1, i > 5 ? l : a); huv(22, 10, true); }
  else { o(15, 15, 5.4, 6, a); R(13, 13, 4, 6, l); R(11, 20, 3, 1, l); R(16, 20, 3, 1, l); for (let i = 0; i < 7; i++) R(20 + i, S - (i > 4 ? (n & 1) + i - 4 : 0), 1, 2, i > 5 ? l : a); huv(15, 7, lage !== 'blink'); }
  P.kontur(); let c = P.canvas(); if (vand) { const q = document.createElement('canvas'); q.width = 30; q.height = 24; const g = q.getContext('2d'); g.translate(30, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); c = q; } spara(key, c); return c;
}
