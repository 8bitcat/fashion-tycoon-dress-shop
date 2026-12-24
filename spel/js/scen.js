// Affären man står i: rummet, kunderna i kön, personalen, katten och folk som köper kopior av det man har sytt.
import * as M from './atelje.js';
import * as B from './balans.js';
import { AFFARER } from './data.js';
import * as R from './rum.js';
import { figur, person, FOLK, katt } from './figurer.js';
import { $, el, utfor } from './ui.js';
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
  ko.forEach((k, i) => { let a = folk.find((q) => q.nr === k.nr); const p = KOPLATS[i] || KOPLATS[2]; if (!a) { const inne = ton === 1 && M.A.fardigt > 0; a = { nr: k.nr, f: person(k.min), x: inne ? p[0] : DORR[0], y: inne ? p[1] : DORR[1], fas: Math.random() * 9 }; folk.push(a); if (!inne) spelaLjud('dorr'); } a.mal = [p]; });
  if (!ko.some((k) => k.nr === vald)) vald = ko[0]?.nr ?? null;
}
export const valj = (nr) => { vald = nr; };
export const valdKund = () => M.kon().find((k) => k.nr === vald) || M.kon()[0] || null;
// kunden går ut i sitt nya plagg
export function gaUt(nr, bar, glad = true) { const a = folk.find((q) => q.nr === nr); if (!a) return; a.nr = 'ut' + nr; a.bar = bar; a.hopp = glad ? 1.6 : 0; a.mal = [[60, 60], DORR]; a.ut = true; }
const senaste = () => M.plaggI(M.A.affar).filter((p) => M.A.sytt[p]).sort((a, b) => (M.A.sytt[b].d || 0) - (M.A.sytt[a].d || 0)).slice(0, 3);
export const DOCKOR = [[-18, 124], [-44, 134], [-6, 154]];
export function pop(x, y, html, k = '') { if (pausad) return; const p = skarm(x, y), e = el(`<div class="pop ${k}" style="left:${p.x}px;top:${p.y}px">${html}</div>`); $('#hem').append(e); setTimeout(() => e.remove(), 1300); }
function ga(a, dt, fart = 34) { const m = a.mal?.[0]; if (!m) { a.gar = 0; return true; } const dx = m[0] - a.x, dy = m[1] - a.y, d = Math.hypot(dx, dy), s = fart * dt; if (d <= s) { a.x = m[0]; a.y = m[1]; a.mal.shift(); if (!a.mal.length) { a.gar = 0; return true; } } else { a.x += dx / d * s; a.y += dy / d * s; a.dir = Math.abs(dx) > 4 ? Math.sign(dx) : 0; a.bak = dy < -3 && Math.abs(dx) < Math.abs(dy); } a.gar = 1; return false; }
let kattA = { x: -20, y: 160, lage: 'sitter', kvar: 4 };
function uppdatera(dt) {
  t += dt; const A = M.A;
  for (let i = folk.length - 1; i >= 0; i--) { const a = folk[i]; if (a.hopp > 0) { a.hopp -= dt; continue; } const framme = ga(a, dt, a.ut ? 44 : 36);
    if (a.kopare) { if (framme && !a.klart) { a.vant = (a.vant ?? 1.5) - dt; if (a.vant <= 0) { a.klart = true; a.vaska = 1; a.mal = [[52, 66], DORR]; a.ut = true; const n = M.perSek() * 8; pop(a.x, a.y - 44, `+${tal(Math.max(1, n))}`, 'mynt'); if (!pausad) spelaLjud('mynt'); } } else if (framme && a.klart) folk.splice(i, 1); } else if (framme && a.ut) folk.splice(i, 1); else if (framme) { a.bak = 0; a.dir = 0; } }
  if (M.perSek() > 0 && (besok -= dt) <= 0) { besok = 7 + Math.random() * 8; const d = senaste(); if (d.length && folk.filter((a) => a.kopare).length < 2) { const p = DOCKOR[Math.floor(Math.random() * d.length)]; folk.push({ kopare: 1, f: person(Math.floor(Math.random() * 1e6)), x: DORR[0], y: DORR[1], mal: [[8, 64], [p[0] + 17, p[1] + 3]], fas: Math.random() * 9 }); } }
  if (A.agt.forsta) { kattA.kvar -= dt; if (kattA.lage === 'gar') { if (ga(kattA, dt, 18)) { kattA.lage = Math.random() < 0.5 ? 'sover' : 'sitter'; kattA.kvar = 8 + Math.random() * 14; } } else if (kattA.kvar <= 0) { kattA.lage = 'gar'; kattA.mal = [[-60 + Math.random() * 120, 118 + Math.random() * 46]]; } }
}
const rita = (q, x, y) => g.drawImage(q, Math.round(ox + x - (q.ox ?? 27)), Math.round(vy + y - (q.oy ?? 55)));
const skugga = (x, y, b) => { g.fillStyle = 'rgba(76,40,64,.26)'; g.fillRect(Math.round(ox + x - b), Math.round(vy + y - 1), b * 2, 3); g.fillRect(Math.round(ox + x - b + 2), Math.round(vy + y - 2), b * 2 - 4, 5); };
function mala() {
  const A = M.A, ai = A.affar, har = M.inredningI(ai), f = A.fonster[ai], s = f && A.sytt[f]; g.fillStyle = '#5c3a44'; g.fillRect(0, 0, W, H);
  g.drawImage(R.rumBild(ai, har, stilen(), s ? [f, s.t, s.g] : null), ox - R.MITT, vy - R.VAGG); tr = [];
  const L = [], lagg = (y, fn) => L.push([y, fn]);
  for (const m of R.golvMobler(ai, har)) lagg(m.y, () => { skugga(m.x, m.y, 14); rita(m.c, m.x, m.y); });
  const syr = Math.floor(t * 9) % 26 < 16; lagg(MASKIN[1] - 16, () => rita(figur(jag(), { ogon: Math.floor(t * 4) % 17 === 0 ? 'blink' : undefined }), -50, 76)); lagg(MASKIN[1], () => { skugga(MASKIN[0], MASKIN[1], 27); rita(R.maskin(M.maskinI(ai), syr ? Math.floor(t * 14) : 0), ...MASKIN); }); tr.push({ x: -88, y: 34, b: 62, h: 60, vad: 'sy' });
  senaste().forEach((p, i) => { const q = A.sytt[p], [x, y] = DOCKOR[i]; lagg(y, () => { skugga(x, y, 7); rita(R.dockSprite(p, q.t, q.g), x, y); }); tr.push({ x: x - 13, y: y - 44, b: 26, h: 46, vad: 'bok' }); });
  if (M.oppet('bord')) { M.ledigtBord(); const i = A.bord.findIndex((b) => b && M.kvar(b) <= 0), b = i >= 0 ? A.bord[i] : A.bord.find(Boolean); lagg(144, () => { skugga(-78, 144, 20); rita(R.bordSprite(i >= 0 ? 'klar' : b ? 'syr' : 'tomt', b?.tyg || 'mjolk', b ? Math.floor(t * 6) : 0), -78, 144); if (i >= 0 && Math.floor(t * 2) % 2) { g.fillStyle = '#fff8ec'; g.fillRect(ox - 81, vy + 98, 7, 9); g.fillStyle = '#d8485c'; g.fillRect(ox - 79, vy + 99, 3, 4); g.fillRect(ox - 79, vy + 104, 3, 2); } }); tr.push({ x: -98, y: 108, b: 40, h: 42, vad: 'bord' }); }
  M.personalI(ai).forEach((id, i) => { const p = [[-14, 40], [16, 34]][i], n = Math.sin(t * 0.35 + i * 2), x = p[0] + Math.round(n * 9), gar = Math.abs(Math.cos(t * 0.35 + i * 2)) > 0.35; lagg(p[1], () => { skugga(x, p[1], 6); rita(figur(FOLK[id], gar ? { dir: Math.cos(t * 0.35 + i * 2) > 0 ? 1 : -1, steg: Math.floor(t * 6) % 4 } : { ogon: Math.floor(t * 5 + i * 7) % 19 === 0 ? 'blink' : undefined }), x, p[1]); }); });
  if (A.agt.bord || A.agt.modehus) lagg(118, () => { skugga(-86, 116, 6); rita(figur(FOLK.odette, { ogon: Math.floor(t * 4) % 21 === 0 ? 'blink' : undefined }), -86, 118); });
  for (const a of folk) lagg(a.y, () => { const hopp = a.hopp > 0 ? Math.abs(Math.sin(a.hopp * 9)) * 5 : 0, glad = a.hopp > 0 || (a.ut && !a.kopare); skugga(a.x, a.y, 6); rita(figur(a.f, { dir: a.dir || 0, bak: a.bak && a.gar, steg: a.gar ? Math.floor((t + a.fas) * 7) % 4 : 0, bar: a.bar, vaska: a.vaska, upp: a.hopp > 0 ? [-1, 1] : undefined, ogon: glad ? 'glad' : Math.floor((t + a.fas) * 4) % 23 === 0 ? 'blink' : undefined, mun: glad ? 'skratt' : undefined }), a.x, a.y - hopp);
    if (a.nr === vald && !a.gar && Math.floor(t * 2) % 4 !== 3) { const y = Math.round(vy + a.y - 50 + Math.sin(t * 4)), x = Math.round(ox + a.x); g.fillStyle = '#5c3a44'; g.fillRect(x - 5, y - 5, 10, 9); g.fillRect(x - 2, y + 4, 4, 3); g.fillStyle = '#fff8ec'; g.fillRect(x - 4, y - 4, 8, 7); g.fillRect(x - 1, y + 3, 2, 3); g.fillStyle = '#d8485c'; g.fillRect(x - 3, y - 3, 2, 2); g.fillRect(x + 1, y - 3, 2, 2); g.fillRect(x - 3, y - 2, 6, 2); g.fillRect(x - 2, y, 4, 1); g.fillRect(x - 1, y + 1, 2, 1); } });
  for (const a of folk) if (typeof a.nr === 'number') tr.push({ x: a.x - 14, y: a.y - 46, b: 28, h: 50, vad: 'kund', nr: a.nr });
  if (A.agt.forsta) { lagg(kattA.y, () => { const q = katt(kattA.lage === 'sitter' && Math.floor(t * 3) % 13 === 0 ? 'blink' : kattA.lage, Math.floor(t * (kattA.lage === 'gar' ? 6 : 1.4)), kattA.dir < 0); q.ox = 15; q.oy = 21; skugga(kattA.x, kattA.y, 9); rita(q, kattA.x, kattA.y); }); tr.push({ x: kattA.x - 15, y: kattA.y - 20, b: 30, h: 24, vad: 'katt' }); }
  tr.push({ x: 62, y: -70, b: 34, h: 72, vad: 'dorr' }, { x: -98, y: -78, b: 46, h: 66, vad: 'fonster' });
  L.sort((a, b) => a[0] - b[0]); for (const [, fn] of L) fn(); const rd = R.ridan(ai, har); if (rd) g.drawImage(rd, ox - R.MITT, vy - R.VAGG);
  if (ton > 0) { g.fillStyle = `rgba(58,36,48,${Math.min(1, ton)})`; g.fillRect(0, 0, W, H); ton -= 0.06; }
}
export function tryck(e) { const x = e.clientX / 2 - ox, y = e.clientY / 2 - vy, q = tr.filter((r) => x >= r.x && x <= r.x + r.b && y >= r.y && y <= r.y + r.h).sort((a, b) => ({ kund: 0, katt: 1 }[a.vad] ?? 2) - ({ kund: 0, katt: 1 }[b.vad] ?? 2))[0]; if (!q) return; if (q.vad === 'katt') { spelaLjud('jam'); pop(kattA.x, kattA.y - 24, '♥', 'hj'); return; } utfor('scen', q); }
export function bildruta(dt) { if (pausad) { t += dt; return; } uppdatera(dt); mala(); }
export { AFFARER, B };
