// Affären man står i: rummet, kunderna i kön, personalen, katten och folk som köper kopior av det man har sytt.
import * as M from './atelje.js';
import * as B from './balans.js';
import { AFFARER, TYG } from './data.js';
import * as R from './rum.js';
import { figur, kundTill, kundFigur, minDjur, FOLK, katt } from './figurer.js';
import { $, el, utfor, nastaRuta } from './ui.js';
import { tal } from './i18n.js';
import { spelaLjud } from './ljud.js';
import { jag } from './provsal.js';
export const KOPLATS = [[24, 88], [50, 104], [74, 122]], DORR = [78, 8], MASKIN = [-56, 92];
let c = null, g = null, W = 0, H = 0, ox = 0, vy = 0, t = 0, pausad = false, visad = -1, ton = 0;
export let vald = null;
const folk = [], prylar = []; let besok = 5, tr = [];
export const safe = (sida) => { const e = document.createElement('div'); e.style.cssText = `position:fixed;height:0;padding-top:var(--s${sida})`; document.body.append(e); const n = parseFloat(getComputedStyle(e).paddingTop) || 0; e.remove(); return n; };
export function storlek() { c = $('#scen'); W = Math.ceil(innerWidth / 2); H = Math.ceil(innerHeight / 2); c.width = W; c.height = H; c.style.width = W * 2 + 'px'; c.style.height = H * 2 + 'px'; g = c.getContext('2d'); g.imageSmoothingEnabled = false; ox = Math.round(W / 2); vy = Math.round(safe('t') / 2 + Math.min(100, H * 0.25)); }
export const skarm = (x, y) => ({ x: (ox + x) * 2, y: (vy + y) * 2 });
export const paus = (p) => { pausad = p; };
export const kundPlats = (nr) => { const a = folk.find((q) => q.nr === nr); return a ? skarm(a.x, a.y - 30) : skarm(24, 60); };
const stilen = () => M.A.valdStil[M.A.affar] || 'klassisk';
export function synkaKo() {
  const ko = M.kon(); if (visad !== M.A.affar) { folk.length = 0; visad = M.A.affar; ton = 1; besok = 4; }
  ko.forEach((k, i) => { let a = folk.find((q) => q.nr === k.nr); const p = KOPLATS[i] || KOPLATS[2]; if (!a) { const inne = ton === 1 && M.A.fardigt > 0; a = { nr: k.nr, f: kundFigur(k), x: inne ? p[0] : DORR[0], y: inne ? p[1] : DORR[1], fas: Math.random() * 9 }; folk.push(a); if (!inne) spelaLjud('dorr'); } a.mal = [p]; });
  if (!ko.some((k) => k.nr === vald)) vald = ko[0]?.nr ?? null;
}
export const valj = (nr) => { vald = nr; };
export const valdKund = () => M.kon().find((k) => k.nr === vald) || M.kon()[0] || null;
// kunden går ut i sitt nya plagg
// glad: 0 = inget önskemål uppfyllt, 1 = några, 2 = alla
export function gaUt(nr, bar, glad = 2) { const a = folk.find((q) => q.nr === nr); if (!a) return; a.nr = 'ut' + nr; a.bar = bar; a.glad = +glad; a.hopp = [0, 0.7, 1.6][a.glad]; a.mal = [[60, 60], DORR]; a.ut = true; }
const senaste = () => M.plaggI(M.A.affar).filter((p) => M.A.sytt[p]).sort((a, b) => (M.A.sytt[b].d || 0) - (M.A.sytt[a].d || 0)).slice(0, 3);
export const DOCKOR = [[-18, 124], [-44, 134], [-6, 154]];
export function pop(x, y, html, k = '') { if (pausad) return; const p = skarm(x, y), e = el(`<div class="pop ${k}" style="left:${p.x}px;top:${p.y}px">${html}</div>`); $('#hem').append(e); setTimeout(() => e.remove(), 1300); }
// ---------- gå, och kliva åt sidan för den som står i vägen ----------
const ivagen = () => [...folk, ...pers.filter((p) => p.x != null)];
function ga(a, dt, fart = 34, andra = null) { const m = a.mal?.[0]; if (!m) { a.gar = 0; return true; } const dx = m[0] - a.x, dy = m[1] - a.y, d = Math.hypot(dx, dy), s = fart * dt; if (d <= s) { a.x = m[0]; a.y = m[1]; a.vag = 0; a.mal.shift(); if (!a.mal.length) { a.gar = 0; return true; } } else { let ux = dx / d, uy = dy / d, px = 0, py = 0; a.vag = (a.vag || 0) + dt;
    if (andra && a.vag < 9) for (const b of andra) { if (b === a) continue; const ex = b.x - a.x, ey = (b.y - a.y) * 1.7, q = Math.hypot(ex, ey); if (q > 22 || q < 0.01 || q > d || ex * ux + ey * uy < 0) continue; const at = ux * ey - uy * ex > 0 ? -1 : 1, k = (1 - q / 22) * 1.9; px += -uy * at * k; py += ux * at * k * 0.8; }
    ux += px; uy += py; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l; a.x = Math.max(-90, Math.min(90, a.x + ux * s)); a.y = Math.max(6, a.y + uy * s); a.dir = Math.abs(dx) > 4 && Math.abs(ux) > 0.2 ? Math.sign(ux) : 0; a.bak = uy < -0.1 && Math.abs(ux) < Math.abs(uy); } a.gar = 1; return false; }
// ---------- katten: håller sig på golvet man ser, och hoppar upp på det mjukaste i affären ----------
let kattA = { x: -14, y: 104, lage: 'sitter', kvar: 4 };
const KATTPLATS = [[-14, 104], [4, 78], [-26, 112], [30, 66], [48, 72], [-6, 60]], MJUKT = { klanning: ['soffa', 36, 3, 13], mys: ['fatolj', -30, 3, 13], skraddare: ['fatolj', -30, 3, 13], kappa: ['koffert', 3, 3, 24], sko: ['pall', -80, 34, 13], djur: ['korg', -80, 34, 6] };
const mjukt = () => { const s = MJUKT[AFFARER[M.A.affar].id]; return s && M.inredningI(M.A.affar).includes(s[0]) ? s : null; };
function kattSteg(dt) {
  const k = kattA; if (k.ai !== M.A.affar) { Object.assign(k, { ai: M.A.affar, x: -14, y: 104, z: 0, lage: 'sitter', kvar: 3 + Math.random() * 4, mal: null, uppe: null, hopp: null }); }
  if (k.hopp) { k.hopp.u += dt / 0.45; const u = Math.min(1, k.hopp.u), h = k.hopp; k.x = h.x0 + (h.x1 - h.x0) * u; k.y = h.y0 + (h.y1 - h.y0) * u; k.z = h.z0 + (h.z1 - h.z0) * u + Math.sin(u * Math.PI) * 13; if (u === 1) { k.hopp = null; k.lage = k.uppe ? 'sover' : 'sitter'; k.kvar = k.uppe ? 14 + Math.random() * 12 : 3; } return; }
  if (k.lage === 'gar') { if (ga(k, dt, 20, ivagen())) { const s = k.till; k.till = null; if (s) { k.uppe = s; k.hopp = { u: 0, x0: k.x, y0: k.y, z0: 0, x1: s[1], y1: s[2] + 1, z1: s[3] }; } else { k.lage = Math.random() < 0.4 ? 'sover' : 'sitter'; k.kvar = 7 + Math.random() * 9; } } return; }
  if ((k.kvar -= dt) > 0) return; if (k.uppe) { k.hopp = { u: 0, x0: k.x, y0: k.y, z0: k.z, x1: k.x + 6, y1: 26, z1: 0 }; k.uppe = null; k.lage = 'gar'; return; }
  const s = Math.random() < 0.55 && mjukt(); k.lage = 'gar'; k.till = s || null; const nu = KATTPLATS.filter(([x, y]) => Math.hypot(x - k.x, y - k.y) > 24); k.mal = [s ? [s[1] + 4, s[2] + 20] : nu[Math.floor(Math.random() * nu.length)]];
}
// ---------- husdjuret: följer med till affären man är i och strosar mellan kunderna ----------
const djurA = { x: 8, y: 112, kvar: 3 }, DJURPLATS = [[8, 112], [-30, 78], [30, 132], [40, 60], [2, 88]];
function djurSteg(dt) { const d = djurA; if (d.ai !== M.A.affar) Object.assign(d, { ai: M.A.affar, x: 8, y: 112, kvar: 2 + Math.random() * 3, mal: null }); if (d.glad > 0) d.glad -= dt; if (d.mal?.length) { if (ga(d, dt, 24, ivagen())) d.kvar = 5 + Math.random() * 7; } else if ((d.kvar -= dt) <= 0) { const l = DJURPLATS.filter(([x, y]) => Math.hypot(x - d.x, y - d.y) > 20); d.mal = [l[Math.floor(Math.random() * l.length)].slice()]; } }
// ---------- personalen: mäter, stryker och bär fram plagg ----------
const pers = [], HEMMA = [[-16, 40], [20, 32]], BRADA = [-8, 54];
const brada = () => !R.harGolvsak(M.A.affar, M.inredningI(M.A.affar)) && M.personalI(M.A.affar).length > 0;
function syssla(p, i) {
  const d = senaste(), upptagen = (v) => pers.some((q) => q !== p && q.vad === v), val = ['vila']; if (brada() && !upptagen('stryk')) val.push('stryk', 'stryk'); d.forEach((_, j) => { if (!upptagen('docka' + j)) val.push('mat' + j, 'bar' + j); });
  let v = val[Math.floor(Math.random() * val.length)]; if (v === p.sist) v = 'vila'; p.sist = v; const j = +v.at(-1), sida = (q) => [DOCKOR[q][0] - 14, DOCKOR[q][1] - 1];
  if (v === 'vila') { p.vad = v; p.plan = [{ till: HEMMA[i] }, { gor: 'vila', s: 2 + Math.random() * 3 }]; } else if (v === 'stryk') { p.vad = v; p.plan = [{ till: [BRADA[0], BRADA[1] - 8] }, { gor: 'stryk', s: 7 }]; } else { const q = d[j], s = M.A.sytt[q]; p.vad = 'docka' + j; p.plan = v.startsWith('mat') ? [{ till: sida(j) }, { gor: 'mat', s: 5, j }] : [{ till: [-22, 88] }, { gor: 'hamta', s: 0.7 }, { till: sida(j), galge: [q, s.t] }, { gor: 'hang', s: 1.6, galge: [q, s.t], j }]; }
}
function persSteg(dt) {
  const ids = M.personalI(M.A.affar); if (pers.ai !== M.A.affar) { pers.length = 0; pers.ai = M.A.affar; } ids.forEach((id, i) => { if (!pers[i]) pers[i] = { id, x: ton > 0 ? HEMMA[i][0] : DORR[0], y: ton > 0 ? HEMMA[i][1] : DORR[1], plan: [{ till: HEMMA[i] }, { gor: 'vila', s: 1 + i * 2 }], vad: 'vila', fas: i * 3 }; });
  pers.forEach((p, i) => { const n = p.plan[0]; if (!n) { syssla(p, i); return; } p.nu = n; if (n.till) { p.mal ||= [[...n.till]]; if (ga(p, dt, 30, ivagen())) { p.mal = null; p.dir = 0; p.bak = 0; p.plan.shift(); } } else if ((n.s -= dt) <= 0) p.plan.shift(); });
}
function ritaPers(p) {
  const n = p.nu || {}, v = Math.floor((t + p.fas) * 4), X = Math.round(p.x), Y = Math.round(p.y); skugga(X, Y, 6); let o = p.gar ? { dir: p.dir || 0, bak: p.bak, steg: Math.floor((t + p.fas) * 7) % 4 } : { ogon: v % 21 === 0 ? 'blink' : undefined };
  if (n.galge) o.upp = [1]; if (n.gor === 'mat') o = { dir: 1, upp: v % 6 < 3 ? [1] : undefined, ogon: v % 19 === 0 ? 'blink' : undefined }; if (n.gor === 'stryk') o = { dir: 0, ogon: v % 19 === 0 ? 'blink' : undefined, mun: 'le' }; if (n.gor === 'hang') { o.dir = 1; o.mun = 'skratt'; }
  rita(figur(FOLK[p.id], o), X, Y); if (n.galge) rita(R.barGalge(...n.galge), X + 11, Y - 40);
  if (n.gor === 'mat') { const [dx, dy] = DOCKOR[n.j], h = v % 12 < 6 ? 22 : 13; for (let q = 0; q < h; q++) { g.fillStyle = q % 4 === 3 ? '#a87420' : '#f6d050'; g.fillRect(Math.round(ox + dx - 8), Math.round(vy + dy - 25 + q), 2, 1); } if (h === 13) for (let q = 0; q < 14; q++) { g.fillStyle = q % 4 === 3 ? '#a87420' : '#f6d050'; g.fillRect(Math.round(ox + dx - 7 + q), Math.round(vy + dy - 17), 1, 2); } }
}
function ritaBrada() { const p = pers.find((q) => q.nu?.gor === 'stryk' && !q.gar), x = BRADA[0] + (p ? Math.round(Math.sin(t * 3) * 8) : 11), y = BRADA[1] - 18; skugga(BRADA[0], BRADA[1], 15); rita(R.strykbrada(), ...BRADA); const d = senaste()[0]; if (p && d) { g.fillStyle = tygF(M.A.sytt[d].t); g.fillRect(Math.round(ox + BRADA[0] - 13), Math.round(vy + y - 2), 26, 3); } rita(R.strykjarn(), x, y); if (p) for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; g.fillStyle = `rgba(255,248,236,${(1 - u) * 0.8})`; const b = u < 0.5 ? 2 : 3; g.fillRect(Math.round(ox + x - 4 + i * 4 + Math.sin(u * 6 + i) * 2), Math.round(vy + y - 8 - u * 16), b, b); } }
const tygF = (id) => TYG[id]?.a || '#f0b8c0';
// ---------- det man köpt faller på plats ----------
let faller = null;
export function landa(typ, id) { const ai = M.A.affar; if (typ === 'i') { const f = R.fallSprite(ai, id); if (f) faller = { typ, id, ...f, ai, t: -0.35 }; } else if (typ === 'm') faller = { typ, x: MASKIN[0], y: MASKIN[1], c: R.maskin(M.maskinI(ai), 0), ai, t: -0.35 }; }
const FALL = 0.42;
function fallSteg(dt) { if (!faller) return; if (faller.ai !== M.A.affar) { faller = null; return; } const f = faller.t; faller.t += dt; if (f < FALL && faller.t >= FALL) spelaLjud(faller.tak ? 'nal' : 'duns'); if (faller.t > FALL + 0.7) { faller = null; nastaRuta(); } }
export const landar = () => !!faller;   // rutorna väntar tills det har landat
const hojd = () => { const u = Math.max(0, faller.t) / FALL; return u < 1 ? 110 * (1 - u * u) : Math.round(Math.abs(Math.sin((faller.t - FALL) * 11)) * Math.max(0, 5 - (faller.t - FALL) * 14)); };
function ritaFall() { if (faller.t < 0) return; rita(faller.c, faller.x, faller.y - hojd()); }
function damm() { const u = (faller.t - FALL) / 0.55; if (u < 0 || u > 1 || faller.tak) return; for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, b = u < 0.4 ? 4 : u < 0.75 ? 3 : 2; g.fillStyle = i % 2 ? '#fff4e0' : '#e4cca4'; g.globalAlpha = 1 - u * 0.7; g.fillRect(Math.round(ox + faller.x + s * (12 + (i % 4) * 3 + u * (14 + (i % 4) * 5))), Math.round(vy + faller.y - 2 - (i % 3) * 3 - u * 7), b, b); } g.globalAlpha = 1; }
function uppdatera(dt) {
  t += dt; const A = M.A; persSteg(dt); fallSteg(dt); if (A.agt.forsta) kattSteg(dt); if (A.djur) djurSteg(dt);
  for (let i = folk.length - 1; i >= 0; i--) { const a = folk[i]; if (a.hopp > 0) { a.hopp -= dt; continue; } const framme = ga(a, dt, a.ut ? 44 : 36, ivagen());
    if (a.kopare) { if (framme && !a.klart) { a.vant = (a.vant ?? 1.5) - dt; if (a.vant <= 0) { a.klart = true; a.vaska = 1; a.mal = [[4, 72], [50, 50], DORR]; a.ut = true; const n = M.perSek() * 8; pop(a.x, a.y - 44, `+${tal(Math.max(1, n))}`, 'mynt'); if (!pausad) spelaLjud('mynt'); } } else if (framme && a.klart) folk.splice(i, 1); } else if (framme && a.ut) folk.splice(i, 1); else if (framme) { a.bak = 0; a.dir = 0; } }
  if (M.perSek() > 0 && (besok -= dt) <= 0) { besok = 7 + Math.random() * 8; const d = senaste(); if (d.length && folk.filter((a) => a.kopare).length < 2) { const lediga = d.map((_, i) => i).filter((i) => !folk.some((a) => a.docka === i && !a.klart)), i = lediga[Math.floor(Math.random() * lediga.length)]; if (i == null) return; const p = DOCKOR[i]; folk.push({ kopare: 1, docka: i, f: kundTill(M.A.affar, Math.floor(Math.random() * 1e6)), x: DORR[0], y: DORR[1], mal: [[24, 62], [6, 82], [p[0] + 17, p[1] + 3]], fas: Math.random() * 9 }); } }
}
const rita = (q, x, y) => g.drawImage(q, Math.round(ox + x - (q.ox ?? 27)), Math.round(vy + y - (q.oy ?? 55)));
const skugga = (x, y, b) => { g.fillStyle = 'rgba(76,40,64,.26)'; g.fillRect(Math.round(ox + x - b), Math.round(vy + y - 1), b * 2, 3); g.fillRect(Math.round(ox + x - b + 2), Math.round(vy + y - 2), b * 2 - 4, 5); };
function mala() {
  const A = M.A, ai = A.affar, har = M.inredningI(ai).filter((id) => faller?.typ !== 'i' || faller.id !== id), f = A.fonster[ai], s = f && A.sytt[f]; g.fillStyle = '#5c3a44'; g.fillRect(0, 0, W, H);
  g.drawImage(R.rumBild(ai, har, stilen(), s ? [f, s.t, s.g] : null), ox - R.MITT, vy - R.VAGG); tr = [];
  const L = [], lagg = (y, fn) => L.push([y, fn]); if (faller) { lagg(faller.y + 0.5, faller.typ === 'i' ? ritaFall : () => 0); lagg(faller.y + 1, damm); }
  for (const m of R.golvMobler(ai, har)) lagg(m.y, () => { skugga(m.x, m.y, 14); rita(m.c, m.x, m.y); });
  const syr = Math.floor(t * 9) % 26 < 16; lagg(MASKIN[1] - 16, () => rita(figur(jag(), { ogon: Math.floor(t * 4) % 17 === 0 ? 'blink' : undefined }), -50, 76)); lagg(MASKIN[1], () => { skugga(MASKIN[0], MASKIN[1], 27); if (faller?.typ === 'm') ritaFall(); else rita(R.maskin(M.maskinI(ai), syr ? Math.floor(t * 14) : 0), ...MASKIN); }); tr.push({ x: -88, y: 34, b: 62, h: 60, vad: 'sy' });
  senaste().forEach((p, i) => { const q = A.sytt[p], [x, y] = DOCKOR[i]; lagg(y, () => { skugga(x, y, 7); rita(R.dockSprite(p, q.t, q.g), x, y); }); tr.push({ x: x - 13, y: y - 44, b: 26, h: 46, vad: 'bok' }); });
  if (M.oppet('bord')) { M.ledigtBord(); const i = A.bord.findIndex((b) => b && M.kvar(b) <= 0), b = i >= 0 ? A.bord[i] : A.bord.find(Boolean); lagg(144, () => { skugga(-78, 144, 20); rita(R.bordSprite(i >= 0 ? 'klar' : b ? 'syr' : 'tomt', b?.tyg || 'mjolk', b ? Math.floor(t * 6) : 0), -78, 144); if (i >= 0 && Math.floor(t * 2) % 2) { g.fillStyle = '#fff8ec'; g.fillRect(ox - 81, vy + 98, 7, 9); g.fillStyle = '#d8485c'; g.fillRect(ox - 79, vy + 99, 3, 4); g.fillRect(ox - 79, vy + 104, 3, 2); } }); tr.push({ x: -98, y: 108, b: 40, h: 42, vad: 'bord' }); }
  for (const p of pers) lagg(p.y, () => ritaPers(p)); if (brada()) lagg(BRADA[1], ritaBrada);
  if (A.agt.bord || A.agt.modehus) lagg(118, () => { skugga(-86, 116, 6); rita(figur(FOLK.odette, { ogon: Math.floor(t * 4) % 21 === 0 ? 'blink' : undefined }), -86, 118); });
  for (const a of folk) lagg(a.y, () => { const hopp = a.hopp > 0 ? Math.abs(Math.sin(a.hopp * 9)) * 5 : 0, glad = !a.kopare && (a.hopp > 0 || a.ut) && a.glad !== 0; skugga(a.x, a.y, 6); rita(figur(a.f, { dir: a.dir || 0, bak: a.bak && a.gar, steg: a.gar ? Math.floor((t + a.fas) * 7) % 4 : 0, bar: a.bar, vaska: a.vaska, upp: a.hopp > 0 ? [-1, 1] : undefined, ogon: glad && (a.glad !== 1 || a.hopp > 0) ? 'glad' : Math.floor((t + a.fas) * 4) % 23 === 0 ? 'blink' : undefined, mun: glad ? (a.glad === 1 ? 'le' : 'skratt') : a.ut && a.glad === 0 ? 'ner' : undefined }), a.x, a.y - hopp);
    if (a.nr === vald && !a.gar && Math.floor(t * 2) % 4 !== 3) { const y = Math.round(vy + a.y - 50 + Math.sin(t * 4)), x = Math.round(ox + a.x); g.fillStyle = '#5c3a44'; g.fillRect(x - 5, y - 5, 10, 9); g.fillRect(x - 2, y + 4, 4, 3); g.fillStyle = '#fff8ec'; g.fillRect(x - 4, y - 4, 8, 7); g.fillRect(x - 1, y + 3, 2, 3); g.fillStyle = '#d8485c'; g.fillRect(x - 3, y - 3, 2, 2); g.fillRect(x + 1, y - 3, 2, 2); g.fillRect(x - 3, y - 2, 6, 2); g.fillRect(x - 2, y, 4, 1); g.fillRect(x - 1, y + 1, 2, 1); } });
  for (const a of folk) if (typeof a.nr === 'number') tr.push({ x: a.x - 14, y: a.y - 46, b: 28, h: 50, vad: 'kund', nr: a.nr });
  if (A.agt.forsta) { lagg(kattA.y, () => { const q = katt(kattA.lage === 'sitter' && Math.floor(t * 3) % 13 === 0 ? 'blink' : kattA.lage, Math.floor(t * (kattA.lage === 'gar' ? 6 : 1.4)), kattA.dir < 0); q.ox = 15; q.oy = 21; if (!kattA.uppe && !kattA.hopp) skugga(kattA.x, kattA.y, 9); rita(q, kattA.x, kattA.y - (kattA.z || 0)); }); tr.push({ x: kattA.x - 15, y: kattA.y - 20 - (kattA.z || 0), b: 30, h: 24, vad: 'katt' }); }
  if (A.djur) { const d = djurA, gar = !!d.mal?.length; lagg(d.y, () => { skugga(d.x, d.y, 6); rita(figur(minDjur(A.djur), { dir: gar ? d.dir || 0 : 0, bak: gar && d.bak, steg: gar ? Math.floor(t * 7) % 4 : 0, ogon: d.glad > 0 ? 'glad' : Math.floor(t * 4) % 25 === 0 ? 'blink' : undefined, mun: d.glad > 0 ? 'skratt' : undefined }), d.x, d.y - (d.glad > 0 ? Math.abs(Math.sin(d.glad * 9)) * 4 : 0)); }); tr.push({ x: d.x - 11, y: d.y - 32, b: 22, h: 34, vad: 'djur' }); }
  tr.push({ x: 62, y: -70, b: 34, h: 72, vad: 'dorr' }, { x: -98, y: -78, b: 46, h: 66, vad: 'fonster' });
  L.sort((a, b) => a[0] - b[0]); for (const [, fn] of L) fn(); const rd = R.ridan(ai, har); if (rd) g.drawImage(rd, ox - R.MITT, vy - R.VAGG);
  if (ton > 0) { g.fillStyle = `rgba(58,36,48,${Math.min(1, ton)})`; g.fillRect(0, 0, W, H); ton -= 0.06; }
}
export function tryck(e) { const x = e.clientX / 2 - ox, y = e.clientY / 2 - vy, q = tr.filter((r) => x >= r.x && x <= r.x + r.b && y >= r.y && y <= r.y + r.h).sort((a, b) => ({ kund: 0, katt: 1 }[a.vad] ?? 2) - ({ kund: 0, katt: 1 }[b.vad] ?? 2))[0]; if (!q) return; if (q.vad === 'djur') { djurA.glad = 1.1; spelaLjud('stjarna'); pop(djurA.x, djurA.y - 34, '♥', 'hj'); return; } if (q.vad === 'katt') { spelaLjud('jam'); pop(kattA.x, kattA.y - 24 - (kattA.z || 0), '♥', 'hj'); return; } utfor('scen', q); }
export function bildruta(dt) { if (pausad) { t += dt; return; } uppdatera(dt); mala(); }
export { AFFARER, B };
