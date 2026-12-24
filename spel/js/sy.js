// Ateljén: välja plagg och tyg, klippa längs kritstrecket, sy, prova och visa upp i spegeln.
import * as M from './atelje.js';
import * as B from './balans.js';
import { PLAGG, TYG, TYGER, KANSLA, FARGER, GARNERING, ONSKEMAL, REPLIK, AFFARER, SALLSKAP } from './data.js';
import { L, tal } from './i18n.js';
import { $, $$, el, ik, lil, ikUrl, knapp, bild, nar, onske, flyg, lapp, pengar, guldk, tonaBort } from './ui.js';
import { HATTDOCKA, KLIPP, plaggBild, dockaFor } from './plagg.js';
import { farga, tona } from './tyg.js';
import { figur, porträtt, person } from './figurer.js';
import { sprite, RUMSTIL, STILRUM, maskin } from './rum.js';
import { klippBord, syBord, tygBana, provRum, storSpegel } from './scener.js';
import { spelaLjud } from './ljud.js';
import { h } from './plattform.js';
const { Pix, mix } = window.ARK;
let J = null, rot = null, c = null, g = null, W = 0, H = 0, spel = null, sist = 0, slut = null, ledtrad = () => {};
export const spelet = () => spel;
export const igang = () => !!J; export const jobbet = () => J;
export const satLedtrad = (f) => { ledtrad = f; };
const SNABB = new URLSearchParams(location.search).has('snabb');
const TRASIGT = [['A goose bit a hole in it. Can you mend it?', 'En gås bet hål i det. Kan du laga det?'], ['I got stuck in a revolving door. Please help!', 'Jag fastnade i en svängdörr. Snälla hjälp!'], ['It is my favourite and it has a tear.', 'Det är min favorit och den har en reva.']];
export const replik = (k) => (k.lagning ? L(TRASIGT[k.nr % 3]) : L(ONSKEMAL[k.on].t));

export function borja(jobb, klar) {
  if (J) return; J = { ...jobb, klipp: 1, som: 1, prov: false }; slut = klar; const A = M.A, ai = J.ai, egna = M.plaggI(ai);
  if (!J.val) { const senast = A.sett['val' + ai]; J.val = { plagg: egna.includes(senast?.plagg) ? senast.plagg : egna.at(-1), tyg: A.tyg[senast?.tyg] ? senast.tyg : 'himmel', garn: 'ingen' }; }
  rot = el(`<section id="sy" data-steg="design"><canvas id="duk"></canvas><div class="lager"></div></section>`); document.body.append(rot); matt(); J.kund?.lagning ? sy() : design(); sist = performance.now(); requestAnimationFrame(varv);
}
export function avbryt() { if (!J) return; rot.remove(); J = null; spel = null; slut?.(null); }
function matt() { c = $('#duk'); W = Math.ceil(innerWidth / 2); H = Math.ceil(innerHeight / 2); c.width = W; c.height = H; c.style.width = W * 2 + 'px'; c.style.height = H * 2 + 'px'; g = c.getContext('2d'); g.imageSmoothingEnabled = false; }
function varv(nu) { if (!J) return; const dt = Math.max(0, Math.min(0.05, (nu - sist) / 1000)); sist = nu; if (spel) { spel.t = (spel.t || 0) + dt; spel.steg?.(dt); if (J && spel) spel.rita(); } requestAnimationFrame(varv); }
const lager = (html) => { const l = $('.lager', rot); l.innerHTML = html; return l; };
const pek = (fn) => { for (const n of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) c['on' + n] = (e) => { e.preventDefault(); if (n === 'pointerdown') try { c.setPointerCapture(e.pointerId); } catch { /* ok */ } fn(n === 'pointerdown' ? 'ner' : n === 'pointermove' ? 'dra' : 'upp', e.clientX / 2, e.clientY / 2); }; };
const topp = (titel, tips) => `<div class="syhuvud"><h2>${titel}</h2><p class="tips">${tips}</p></div>`;

// ---------- 1. välja ----------
let flik = 'plagg';
function design() {
  flik = J.grupp ? 'plagg' : 'plagg'; rot.dataset.steg = 'design'; c.onpointerdown = c.onpointermove = c.onpointerup = null; const k = J.kund, f = k && person(k.min);
  const S = STILRUM[M.A.valdStil[J.ai]] || RUMSTIL[AFFARER[J.ai].id], hx = (n) => '#' + n.toString(16).padStart(6, '0'); rot.style.setProperty('--v', hx(S.v[1])); rot.style.setProperty('--v2', hx(S.v[2])); rot.style.setProperty('--p', hx(S.p));
  J.stil = S;
  lager(`<div class="design"><div class="syrad"><button class="rund" data-do="syAvbryt" aria-label="${L(['Back', 'Tillbaka'])}">${ik('kryss')}</button><div class="pratruta"><p>${J.grupp ? L(['Garment {0} of 3 for {1}', 'Plagg {0} av 3 till {1}'], J.grupp.sydda + 1, L(SALLSKAP[J.grupp.vem])) : replik(k)}</p><div class="onskerad"></div></div></div>
  <div class="visning"><div class="dockplats" data-b="docka"></div>${f ? '<div class="portratt" data-b="portratt"></div>' : ''}<div class="plaggnamn"></div></div>
  <div class="valdel"><div class="flikar">${[['plagg', L(['Garment', 'Plagg']), 'katalog'], ['tyg', L(['Fabric', 'Tyg']), 'tyg'], ...(M.oppet('garnering') ? [['garn', L(['Trim', 'Pynt']), 'g_rosett']] : [])].map(([id, n, i]) => `<button class="flik" data-do="syFlik" data-id="${id}">${lil(i)}<span>${n}</span></button>`).join('')}</div><div class="hylla"></div><div class="syfot">${knapp('syKlipp', L(['Cut the fabric', 'Klipp tyget']), { k: 'stor', ik: 'sax' })}</div></div></div>`);
  if (f) $('[data-b="portratt"]', rot).replaceChildren(bild(porträtt(f))); visaVal(); hyllan(); rummet();
}
// rummet bakom provdockan: golvet börjar där dockans fot står
function rummet() { const v = $('.visning', rot)?.getBoundingClientRect(); if (!v) return; const y = Math.round((v.bottom - 32) / 2); g.drawImage(provRum(W, H, y, J.stil, J.ai + (M.A.valdStil[J.ai] || ''), { lugn: 1, lampor: 1 }), 0, 0); }
const krav = () => (J.grupp ? [[`f_${J.grupp.farg}`, FARGER[J.grupp.farg]]] : onske(J.kund));
const uppfyllt = () => (J.grupp ? [TYG[J.val.tyg].farg === J.grupp.farg] : (() => { const x = M.hjartan(J.kund, J.val); return [x.farg, x.k, x.garn]; })());
let forrAntal = 0;
const storlek = () => Math.max(1, Math.min(1.7, Math.floor(($('.visning', rot).clientHeight - 44) / 248 * 20) / 20));
function visaVal() {
  const ja = uppfyllt(), n = ja.filter(Boolean).length; $('.onskerad', rot).innerHTML = krav().map(([i, namn], j) => `<span class="onskan ${ja[j] ? 'ja' : ''}">${lil(i)}<em>${L(namn)}</em>${ik(ja[j] ? 'hjarta' : 'hjarta0', 'mini')}</span>`).join('');
  const pl = $('.dockplats', rot), b = bild(plaggBild(J.val.plagg, J.val.tyg, J.val.garn, { stor: storlek() }), 'studsa'); pl.classList.toggle('sko', dockaFor(J.val.plagg).bara === 'sko'); $('[data-b="docka"]', rot).replaceChildren(b); const p = PLAGG[J.val.plagg], t = TYG[J.val.tyg]; $('.plaggnamn', rot).innerHTML = `<b>${L(p.namn)}</b><small>${L(t.namn)}</small>`;
  rummet(); if (n > forrAntal) spelaLjud('hjarta'); forrAntal = n; const kn = $('[data-do="syKlipp"]', rot); if (kn) kn.classList.toggle('puls', n === krav().length); ledtrad('val', n === krav().length);
}
export const tygPensel = (id) => farga(TYG[id], 26);
// en vikt tygbit: baksidan syns i hörnet, vecken löper snett och kanten är sicksackad
export const tygRuta = (id) => { const t = TYG[id]; return sprite('tyg' + id, 34, 26, ({ P }) => { const F = farga(t, 26), a = parseInt(t.a.slice(1), 16), b = parseInt(t.b.slice(1), 16), bak = tona(mix(a, b, 0.3), 1); for (let y = 2; y < 24; y++) for (let x = 2; x < 32; x++) { const z = y > 21 && (x % 4 === 0 || (y > 22 && x % 4 !== 2)), u = 31 - x + (y - 2); if (z || u < 7) continue; if (u < 14 && x > 24 - (y - 2) * 0) { if (y < 9) { P.px(x, y, u < 8 ? tona(bak, 1) : tona(bak, u > 12 ? -1 : 0)); continue; } } const v = x + y * 0.5; P.px(x, y, F(x, y, y === 2 || x === 2 ? 1 : y > 19 || x === 31 ? -1 : Math.abs(v - 12) < 0.8 ? -1 : Math.abs(v - 13.5) < 0.8 ? 1 : Math.abs(v - 27) < 0.8 ? -1 : 0)); } }); };
const ORDN = Object.keys(FARGER);
function hyllan() {
  for (const b of $$('.flik', rot)) b.classList.toggle('pa', b.dataset.id === flik); const y = $('.hylla', rot); y.dataset.flik = flik;
  if (flik === 'plagg') { y.innerHTML = M.plaggI(J.ai).map((id) => `<button class="kort ${J.val.plagg === id ? 'pa' : ''}" data-do="syVal" data-vad="plagg" data-id="${id}"><i data-p="${id}"></i><span class="kr">${PLAGG[id].k.map((k) => lil('k_' + k)).join('')}</span>${M.A.guld[id] ? lil('guld') : ''}</button>`).join(''); for (const i of $$('[data-p]', y)) i.replaceChildren(bild(litet(i.dataset.p))); }
  if (flik === 'tyg') { const l = M.tyger().map((id) => TYG[id]).sort((a, b) => ORDN.indexOf(a.farg) - ORDN.indexOf(b.farg)); y.innerHTML = l.map((t) => `<button class="kort tyg ${J.val.tyg === t.id ? 'pa' : ''}" data-do="syVal" data-vad="tyg" data-id="${t.id}"><i data-t="${t.id}"></i><span class="kr">${lil('k_' + t.k)}</span></button>`).join(''); for (const i of $$('[data-t]', y)) i.replaceChildren(bild(tygRuta(i.dataset.t))); }
  if (flik === 'garn') y.innerHTML = Object.keys(GARNERING).map((id) => `<button class="kort garn ${J.val.garn === id ? 'pa' : ''}" data-do="syVal" data-vad="garn" data-id="${id}">${ik('g_' + id)}<em>${L(GARNERING[id])}</em></button>`).join('');
  y.classList.toggle('tva', y.children.length > 4); if (flik !== 'garn' || y.children.length) { const s = storlek(); if (s !== hyllan.s) { hyllan.s = s; visaVal(); } } $('.pa', y)?.scrollIntoView({ block: 'nearest', inline: 'center' });
}
// en liten bild av modellen i ett neutralt tyg, beskuren runt plagget
const sma = new Map();
export function litet(id, tyg = 'mjolk') { const n = id + tyg; if (sma.has(n)) return sma.get(n); const s = plaggBild(id, tyg, 'ingen', { utan: 1, stor: dockaFor(id) === HATTDOCKA ? 0.8 : 1, en: 1 }), d = s.getContext('2d').getImageData(0, 0, s.width, s.height).data; let a = 999, b = 0, o = 999, u = 0; for (let y = 0; y < s.height; y++) for (let x = 0; x < s.width; x++) if (d[(y * s.width + x) * 4 + 3]) { a = Math.min(a, x); b = Math.max(b, x); o = Math.min(o, y); u = Math.max(u, y); } const w = b - a + 1, hh = u - o + 1, q = Math.max(1, Math.ceil(hh / 44)), r = document.createElement('canvas'); r.width = Math.ceil(w / q); r.height = Math.ceil(hh / q); const x = r.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(s, a, o, w, hh, 0, 0, r.width, r.height); sma.set(n, r); return r; }
nar({
  syAvbryt: () => { if (J.last) return; avbryt(); }, syBak: () => { if (rot?.dataset.steg === 'klipp') design(); }, syFlik: (d) => { flik = d.id; hyllan(); ledtrad('flik', d.id); },
  syVal: (d) => { J.val[d.vad] = d.id; for (const b of $$('.hylla .kort', rot)) b.classList.toggle('pa', b.dataset.id === d.id); spelaLjud('tyg'); visaVal(); },
  syKlipp: () => { if (J.grupp && !uppfyllt()[0]) { lapp(L(['They want everything in the same colour.', 'De vill ha allt i samma färg.']), krav()[0][0]); return; } M.A.sett['val' + J.ai] = { plagg: J.val.plagg, tyg: J.val.tyg }; ledtrad('klipp'); klipp(); },
});

// ---------- 2. klippa ----------
const FORM = {
  klanning: [[.14, 1], [.34, .5], [.36, .4], [.3, .2], [.4, .05], [.5, .12], [.6, .05], [.7, .2], [.64, .4], [.66, .5], [.86, 1], [.5, 1.02]], topp: [[.28, 1], [.29, .45], [.16, .54], [.05, .32], [.34, .06], [.5, .15], [.66, .06], [.95, .32], [.84, .54], [.71, .45], [.72, 1], [.5, .98]], byxa: [[.2, .04], [.14, .4], [.17, 1], [.42, 1], [.5, .36], [.58, 1], [.83, 1], [.86, .4], [.8, .04], [.5, .08]],
  hatt: [[.08, .72], [.2, .3], [.5, .1], [.8, .3], [.92, .72], [.7, .84], [.5, .7], [.3, .84]], sko: [[.3, .96], [.2, .7], [.32, .45], [.22, .2], [.45, .03], [.72, .16], [.76, .5], [.66, .8], [.52, .99]], remsa: [[.3, .98], [.28, .5], [.3, .03], [.5, .06], [.7, .03], [.72, .5], [.7, .98], [.5, .95]], cape: [[.06, .86], [.2, .42], [.4, .1], [.5, .18], [.6, .1], [.8, .42], [.94, .86], [.5, .98]],
};
const sort = (id) => { const K = KLIPP[id]; return K.x?.some((d) => d === 'halsduk' || d === 'filt') ? 'remsa' : K.hatt && !K.topp && !K.x ? 'hatt' : K.sko ? 'sko' : K.kjol ? 'klanning' : K.byxa && !K.topp && !K.kappa ? 'byxa' : K.topp || K.kappa ? 'topp' : 'cape'; };
function banan(form, x0, y0, b, hh) { const p = FORM[form].map(([x, y]) => [x0 + x * b, y0 + y * hh]), ut = [], n = p.length; for (let i = 0; i < n; i++) { const [a, c1, d, e] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]; for (let u = 0; u < 1; u += 0.05) { const f = (j) => 0.5 * (2 * c1[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * c1[j] + 4 * d[j] - e[j]) * u * u + (3 * c1[j] - a[j] - 3 * d[j] + e[j]) * u ** 3); ut.push([f(0), f(1)]); } } const r = [ut[0]]; for (const q of [...ut, ut[0]]) { let s = r.at(-1), d = Math.hypot(q[0] - s[0], q[1] - s[1]); while (d >= 2) { s = [s[0] + (q[0] - s[0]) / d * 2, s[1] + (q[1] - s[1]) / d * 2]; r.push(s); d -= 2; } } return r; }
const bordet = () => syBord(W, H);
const saxen = (o) => sprite('saxx' + o, 44, 44, ({ R, O }) => { const v = o ? 0.34 : 0.09; for (const q of [1, -1]) { for (let i = 0; i < 19; i++) { const b = i > 15 ? 1 : i > 9 ? 2 : 3, x = Math.round(q * v * i - b / 2); R(x, -i, b, 1, q < 0 ? 0xd8e0e8 : 0xa8b4c0); R(q < 0 ? x : x + b - 1, -i, 1, 1, q < 0 ? 0xffffff : 0x7c8894); } const x = q * 6; for (let j = 1; j < 8; j++) R(Math.round(-q * v * j + q * j * 0.7) - 1, j, 3, 1, q > 0 ? 0xb83850 : 0xd8485c); O(x, 13, 5.4, 6.4, 0xd8485c, (i, j) => (Math.hypot(i / 3, j / 4) < 1 ? -1 : i + j < -4 ? 0xf08c94 : i + j > 4 ? 0xa83048 : 0xd8485c)); } O(0, 1, 2.4, 2.4, 0xf0b840); R(-1, 0, 1, 1, 0xfff8dc); }, 22, 24);
function klipp() {
  rot.dataset.steg = 'klipp'; lager(topp(L(['Cut along the chalk line', 'Klipp längs kritstrecket']), L(['Put your finger on the scissors and pull.', 'Sätt fingret på saxen och dra.'])) + `<button class="rund syback" data-do="syBak" aria-label="${L(['Back', 'Tillbaka'])}">${ik('kryss')}</button>`); $('.syback', rot).style.top = Math.ceil($('.syhuvud', rot).getBoundingClientRect().bottom) + 8 + 'px';
  const bb = Math.min(W - 26, 176), hh = Math.min(H - 150, 224), x0 = (W - bb) >> 1, y0 = Math.round(Math.max(76, (H - hh) / 2 + 8)), bana = banan(sort(J.val.plagg), x0 + 14, y0 + 12, bb - 28, hh - 26), t = TYG[J.val.tyg], F = farga(t, hh);
  const duk = Pix(W, H), bit = Pix(W, H), inne = (x, y) => { let v = false; for (let i = 0, j = bana.length - 1; i < bana.length; j = i++) { const [a, b] = [bana[i], bana[j]]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) v = !v; } return v; };
  for (let y = y0; y < y0 + hh; y++) for (let x = x0 + (y % 4 < 2 ? 0 : 1); x < x0 + bb - (y % 4 < 2 ? 1 : 0); x++) { const f = F(x, y, x < x0 + 3 ? 1 : y > y0 + hh - 4 ? -1 : 0); (inne(x, y) ? bit : duk).px(x, y, f); } const D = duk.canvas(), S = bit.canvas();
  let i = 0, summa = 0, nr = 0, greppad = false, klart = 0, snitt = [bana[0]], pos = bana[0];
  spel = { bana, get i() { return i; },
    steg(dt) { if (klart) { klart += dt; if (klart > 0.95) { J.klipp = Math.max(0, Math.min(1, 1 - (summa / Math.max(1, nr) - 3.2) / 10)); sy(); } } },
    rita() { g.drawImage(klippBord(W, H, y0), 0, 0); g.fillStyle = 'rgba(76,40,44,.3)'; g.fillRect(x0 + 3, y0 + 4, bb, hh); g.globalAlpha = klart ? Math.max(0, 1 - klart * 1.6) : 1; g.drawImage(D, 0, klart ? Math.round(klart * klart * 60) : 0); g.globalAlpha = 1; g.drawImage(S, 0, klart ? -Math.round(Math.sin(Math.min(1, klart * 2) * Math.PI) * 7) : 0);
      if (!klart) { const kr = t.farg === 'vit' || t.farg === 'gul' ? '#5a7cb8' : '#fffaf0'; for (let j = i; j < bana.length; j++) if (j % 5 < 3) { g.fillStyle = kr; g.fillRect(Math.round(bana[j][0]), Math.round(bana[j][1]), 2, 2); } g.fillStyle = '#4c2c34'; for (const q of snitt) g.fillRect(Math.round(q[0]), Math.round(q[1]), 2, 2);
        const n = bana[Math.min(bana.length - 1, i + 7)], v = Math.atan2(n[1] - pos[1], n[0] - pos[0]) + Math.PI / 2; g.save(); g.translate(Math.round(pos[0]), Math.round(pos[1])); g.rotate(Math.round(v / (Math.PI / 8)) * Math.PI / 8); g.drawImage(saxen(greppad && Math.floor(spel.t * 9) % 2), -22, -24); g.restore();
        if (!greppad) { const u = (spel.t * 0.8) % 1, q = bana[Math.min(bana.length - 1, i + Math.floor(u * 34))]; handen(q[0] + 2, q[1] + 6); } } } };
  const flytta = (x, y) => { let b = i, bd = 1e9; for (let j = i; j < Math.min(bana.length, i + 26); j++) { const d = Math.hypot(bana[j][0] - x, bana[j][1] - y) + (j - i) * 0.02; if (d < bd) { bd = d; b = j; } } if (bd > 34) return; if (b > i) { for (let j = i; j < b; j++) { summa += bd; nr++; } i = b; const q = Math.min(1, 9 / Math.max(1, bd)); pos = [bana[i][0] + (x - bana[i][0]) * q, bana[i][1] + (y - bana[i][1]) * q]; snitt.push(pos); if (i % 6 < 3) spelaLjud('klipp'); } if (i >= bana.length - 4 && !klart) { klart = 0.01; spelaLjud('stjarna'); ledtrad('klippt'); } };
  pek((h2, x, y) => { if (klart) return; if (h2 === 'ner') { greppad = Math.hypot(x - pos[0], y - pos[1]) < 46; } if (h2 === 'upp') greppad = false; if (greppad && h2 !== 'upp') { let sx = pos[0], sy2 = pos[1], n = Math.max(1, Math.ceil(Math.hypot(x - sx, y - sy2) / 8)); for (let q = 1; q <= n; q++) flytta(sx + (x - sx) * q / n, sy2 + (y - sy2) * q / n); } });
  if (SNABB) { summa = 2 * bana.length; nr = bana.length; klart = 0.5; }
}
const HANDEN = ['.....33.......', '....3332......', '....3332......', '....3332......', '....3332......', '....3332......', '....33324.....', '....333233....', '....33323324..', '....3332332332', '.33.33323323332', '333333333333332', '333333333333332', '.33333333333332', '.33333333333322', '..3333333333322', '..333333333322.', '...33333333222.', '....222222222..', '...55555555556.', '...55555555566.', '...77555555566.'];
const handen = (x, y) => g.drawImage(sprite('hand', 26, 34, ({ R }) => HANDEN.forEach((r, j) => [...r].forEach((z, i) => z !== '.' && R(i - 5, j, 1, 1, { 2: 0xe8b088, 3: j === 0 ? 0xffd0c4 : 0xffe0c0, 4: 0xc88868, 5: 0xd8485c, 6: 0xa83048, 7: 0xf08c94 }[z]))), 10, 2), Math.round(x) - 10, Math.round(y) - 2);

// ---------- 3. sy: fyra sorters söm ----------
const GULDET = 0xf0c84c;
const SORTER = ['styr', 'nalar', 'knapp', 'zick'];
export const somSort = (id) => (PLAGG[id].i === 0 && PLAGG[id].ai === 0 ? 'styr' : SORTER[(PLAGG[id].i + PLAGG[id].ai) % 4]);
function sy() {
  const id = J.kund?.lagning || J.val.plagg, tyg = J.kund?.lagning ? J.kund.tyg : J.val.tyg, s = J.kund?.lagning ? 'zick' : somSort(id); rot.dataset.steg = 'sy'; rot.dataset.som = s; J.val = J.val?.plagg && !J.kund?.lagning ? J.val : { plagg: id, tyg, garn: 'ingen' }; const t = TYG[tyg], F = farga(t, 200), nx = W >> 1, ny = Math.round(H * 0.5);
  const TXT = { styr: [L(['Hold and follow the line', 'Håll och följ linjen']), L(['Move the fabric so the line meets the needle.', 'Flytta tyget så att linjen hamnar under nålen.'])], nalar: [L(['Hold to sew', 'Håll för att sy']), L(['Let go when a pin reaches the needle.', 'Släpp när en knappnål kommer fram.'])], knapp: [L(['Sew on the buttons', 'Sy i knapparna']), L(['Tap when the ring meets the button.', 'Tryck när ringen möter knappen.'])], zick: [J.kund?.lagning ? L(['Mend the tear', 'Laga revan']) : L(['Zigzag seam', 'Sicksacksöm']), L(['Tap the side that glows.', 'Tryck på sidan som lyser.'])] };
  lager(topp(...TXT[s]) + '<div class="symatare"><i></i></div>'); const matare = (q) => { const i = $('.symatare i', rot); if (i) i.style.width = Math.round(q * 100) + '%'; };
  const klar = (q) => { if (!J || spel?.fardig) return; spel.fardig = true; J.som = Math.max(0, Math.min(1, q)); spelaLjud('stjarna'); ledtrad('sydd'); setTimeout(() => { if (!J) return; if (!J.kund?.lagning && !J.grupp && M.oppet('provrum')) prova(); else visa(); }, 420); };
  const T2 = tygBana(tyg, F, 150, 168);
  const tyget = (off, dx) => { g.drawImage(bordet(), 0, 0); const x = nx - 75 + Math.round(dx); g.fillStyle = 'rgba(76,40,44,.3)'; g.fillRect(x + 5, 0, 148, H); for (let y = -(Math.floor(off) % 168); y < H; y += 168) g.drawImage(T2, x, y); }, kriten = t.farg === 'vit' || t.farg === 'gul' ? '#5a7cb8' : '#fffaf0', trad = t.farg === 'rod' || t.farg === 'rosa' ? '#fff4e0' : '#c83c50';
  const foten = (n) => { const ni = M.maskinI(J.ai), m = sprite('fot' + (n & 1) + ni + W, 40 + (W >> 1), 100, ({ R, B, O }) => { const c = [0x4c4454, 0x3e7c74, 0xe88aa0, 0xf0c040][ni], L1 = tona(c, 1), h = W >> 1; for (let y = 0; y < 4; y++) R(16, -51 + y, h, 1, tona(c, -3)); B(12, -84, h, 32, c); R(14, -82, h, 2, tona(c, 2)); R(14, -56, h, 2, tona(c, -2)); R(20, -72, h, 1, GULDET); R(20, -66, h, 1, GULDET);
    B(-17, -88, 34, 52, c); R(-15, -86, 3, 44, L1); R(-15, -86, 1, 40, tona(c, 2)); R(12, -84, 3, 46, tona(c, -2)); R(-17, -40, 34, 4, tona(c, -2)); B(-12, -80, 20, 13, 0xfff0d6); R(-10, -78, 16, 9, tona(c, -1)); R(-8, -75, 12, 1, GULDET); R(-6, -73, 8, 1, GULDET); O(-7, -57, 4, 4, 0xc8d0d8); O(-7, -57, 1.6, 1.6, 0x5c6470); O(5, -57, 3, 3, GULDET); R(-15, -93, 3, 5, 0xc8d0d8); R(9, -93, 3, 5, 0xc8d0d8);
    B(-4, -37, 8, 9, 0xc8d0d8); R(-3, -36, 2, 7, 0xffffff); R(1, -28 + (n & 1) * 5, 1, 4, 0xa8b4bc); R(0, -28 + (n & 1) * 5, 1, 25, 0xf4f8fc); R(1, -24 + (n & 1) * 5, 1, 18, 0x98a4b0); O(5, -31, 2, 2, GULDET); B(5, -37, 3, 20, 0xa8b4bc); B(-10, -19, 21, 5, 0xc8d0d8); R(-9, -18, 18, 1, 0xffffff); for (const x of [-10, 4]) { B(x, -14, 7, 12, 0xc8d0d8); R(x + 1, -13, 1, 10, 0xffffff); R(x, -3, 7, 2, 0x98a4b0); } }, 37, 94); g.drawImage(m, nx - 37, ny - 94); };
  if (s === 'styr' || s === 'nalar') {
    const lang = s === 'styr' ? 430 : 470, kurva = (q) => (s === 'styr' ? Math.sin(q * 0.021 + J.ai) * Math.min(30, q * 0.28) * (PLAGG[id].i === 0 ? 0.6 : 1) : 0), pins = s === 'nalar' ? [80, 170, 250, 340, 420].map((q, i) => ({ s: q + ((i * 37) % 23) - 10, ut: 0 })) : [];
    let pos = 0, fart = 0, hall = false, off = 0, bas = 0, summa = 0, nr = 0, fel = 0, spar = [], skak = 0;
    spel = { get pos() { return pos; }, get fel() { return fel; }, kurva, get off() { return off; }, pins,
      steg(dt) { if (spel.fardig) return; const nal = pins.find((p) => !p.ut && p.s - pos < 20 && p.s >= pos - 2); if (!hall && nal) { nal.ut = 1; spelaLjud('nal'); } fart += ((hall ? 82 : 0) - fart) * Math.min(1, dt * (hall ? 5 : 16)); const f0 = pos; pos += fart * dt; skak = Math.max(0, skak - dt); for (const p of pins) if (!p.ut && pos >= p.s) { p.ut = 2; fel++; fart = 0; skak = 0.3; spelaLjud('miss'); }
        if (pos - f0 > 0.05) { const d = Math.abs(kurva(pos) + off); summa += d * (pos - f0); nr += pos - f0; if (Math.floor(pos / 7) !== Math.floor(f0 / 7)) { spar.push([pos, -off]); spelaLjud('sy'); } } matare(pos / lang); if (pos >= lang) klar(s === 'styr' ? 1 - (summa / nr - 3.4) / 13 : 1 - fel * 0.24); },
      rita() { tyget(pos, s === 'styr' ? off : 0); const X = (q) => nx + off + kurva(q); for (let y = ny; y < H; y += 2) { const q = pos + (y - ny); if (q > lang) break; if (Math.floor(q / 5) % 2) continue; g.fillStyle = kriten; g.fillRect(Math.round(X(q)), y, 2, 2); } for (const [q, x] of spar) { const y = Math.round(ny - (pos - q)); if (y > -4) { g.fillStyle = trad; g.fillRect(Math.round(nx + off + x) - 1, y, 3, 5); } }
        for (const p of pins) { const y = Math.round(ny + p.s - pos); if (p.ut || y < 0 || y > H) continue; const x = nx - 14, nara = p.s - pos < 20; g.fillStyle = '#5c3a44'; g.fillRect(x - 1, y - 1, 30, 4); g.fillStyle = '#d8e0e8'; g.fillRect(x, y, 28, 2); g.fillStyle = nara ? '#ffe060' : t.farg === 'rod' || t.farg === 'rosa' ? '#5a90dc' : '#d8485c'; g.fillRect(x - 6, y - 3, 8, 8); if (nara) { g.strokeStyle = '#ffe060'; g.strokeRect(x - 9.5, y - 6.5, 14, 14); } }
        foten(hall && fart > 10 ? Math.floor(spel.t * 16) : 0); const sned = s === 'styr' && hall ? kurva(pos) + off : 0; if (Math.abs(sned) > 9) { const r = sned > 0 ? -1 : 1, st = Math.floor(spel.t * 6) % 3; for (let q = 0; q < 3; q++) for (let j = -7; j <= 7; j++) { const x = nx + r * (24 + q * 12 - Math.abs(j)); g.fillStyle = '#5c3a44'; g.fillRect(x - 1, ny + 12 + j, 6, 2); g.fillStyle = q === st ? '#ffe060' : '#fff8ec'; g.fillRect(x, ny + 12 + j, 4, 1); } }   // pilar åt det håll tyget ska
         if (skak) { g.fillStyle = 'rgba(216,72,92,.25)'; g.fillRect(0, 0, W, H); } if (!hall && !spel.fardig && (pos < 6 || spel.t % 4 > 2.6)) handen(nx + Math.sin(spel.t * 3) * (s === 'styr' ? 14 : 0), H * 0.76); } };
    pek((q, x) => { if (q === 'ner') { hall = true; bas = x - off; } if (q === 'dra' && hall && s === 'styr') off = Math.max(-52, Math.min(52, x - bas)); if (q === 'upp') hall = false; });
  } else if (s === 'knapp') {
    const N = 4, P = [...Array(N)].map((_, i) => ({ x: nx + (i % 2 ? 22 : -22) * (i % 3 ? 1 : 0.6), y: Math.round(H * 0.3 + i * H * 0.13) })); let i = 0, r = 34, vant = 0.5, poang = 0, res = [];
    spel = { get r() { return r; }, get i() { return i; }, steg(dt) { if (spel.fardig) return; if (vant > 0) { vant -= dt; if (vant <= 0) { r = 36; if (i >= N) klar(poang / N); } return; } r -= dt * (24 + i * 3); if (r < 3) traff(0); },
      rita() { tyget(0, 0); P.forEach((p, j) => { g.fillStyle = kriten; if (j > i || (j === i && vant > 0)) { g.fillRect(p.x - 4, p.y, 9, 1); g.fillRect(p.x, p.y - 4, 1, 9); } else g.drawImage(sprite('knp', 24, 24, ({ R, O }) => { O(0, 0, 9, 9, 0xf8d468); O(0, 0, 7, 7, 0xe8a030); for (const [a, b] of [[-3, -3], [2, -3], [-3, 2], [2, 2]]) R(a, b, 2, 2, 0x5c3a44); }, 12, 12), p.x - 12, p.y - 12); if (res[j] != null) { g.fillStyle = trad; for (let q = -2; q <= 2; q++) { g.fillRect(p.x + q, p.y + q, 1, 1); g.fillRect(p.x + q, p.y - q, 1, 1); } g.drawImage(bildIk(res[j] > 0.7 ? 'stjarna' : res[j] > 0.3 ? 'hjarta' : 'kryss'), p.x + 14, p.y - 10); } });
        if (i < N && vant <= 0) { const p = P[i], ratt = Math.abs(r - 11) < 3.5; for (let a = 0; a < 44; a++) { const v = a / 44 * 6.283; g.fillStyle = ratt ? '#ffe060' : a % 2 ? '#fff8ec' : '#d8485c'; g.fillRect(Math.round(p.x + Math.cos(v) * r) - 1, Math.round(p.y + Math.sin(v) * r) - 1, 2, 2); } } } };
    const traff = (q) => { res[i] = q; poang += q; spelaLjud(q > 0.3 ? 'knapp' : 'miss'); i++; vant = 0.42; matare(i / N); }; pek((q) => { if (q === 'ner' && vant <= 0 && i < N) traff(Math.max(0, 1 - Math.max(0, Math.abs(r - 11) - 2.4) / 12)); });
  } else {
    const N = 14; let i = 0, fel = 0, spar = [], vant = 0, n = 0; const sida = (j) => (j % 2 ? 1 : -1);
    spel = { get i() { return i; }, steg(dt) { vant = Math.max(0, vant - dt); n += dt * (vant ? 18 : 0); }, rita() { tyget(i * 12, 0); const y0 = ny; if (J.kund?.lagning) for (let y = y0; y < Math.min(H, y0 + (N - i) * 12); y++) { const b = 2 + Math.abs(Math.sin(y * 0.2 + i * 2.4)) * 5; g.fillStyle = '#4c2c34'; g.fillRect(nx - Math.round(b), y, Math.round(b) * 2, 1); } for (let j = i; j < N; j++) { g.fillStyle = kriten; g.fillRect(nx + sida(j) * 13 - 1, y0 + (j - i) * 12, 3, 3); } spar.forEach((q, j) => { const a = spar[j - 1] || [0, -1], y1 = y0 - (i - q[1]) * 12, y2 = y0 - (i - a[1]) * 12; g.fillStyle = trad; for (let u = 0; u <= 1; u += 0.07) g.fillRect(Math.round(nx + a[0] + (q[0] - a[0]) * u), Math.round(y2 + (y1 - y2) * u), 2, 2); });
      if (i < N) { const s2 = sida(i), x = s2 < 0 ? 0 : W - 34; g.fillStyle = `rgba(255,224,96,${0.35 + 0.2 * Math.sin(spel.t * 8)})`; g.fillRect(x, H * 0.28, 34, H * 0.5); handen(s2 < 0 ? 14 : W - 20, H * 0.52 + Math.sin(spel.t * 7) * 3); } foten(Math.floor(n)); } };
    pek((q, x) => { if (q !== 'ner' || i >= N || spel.fardig) return; const s2 = x < nx ? -1 : 1, ok = s2 === sida(i); if (!ok) { fel++; spelaLjud('miss'); return; } spar.push([s2 * 13, i]); i++; vant = 0.14; spelaLjud('sy'); matare(i / N); if (i >= N) klar(1 - fel * 0.12 - Math.max(0, spel.t - 9) * 0.05); });
  }
  if (SNABB) setTimeout(() => klar(J?.testkvalitet ?? 1), 60);
}
const bildCache = {}; function bildIk(n) { if (!bildCache[n]) { bildCache[n] = new Image(); bildCache[n].src = ikUrl(n); } return bildCache[n].complete ? bildCache[n] : sprite('tom', 2, 2, () => {}); }

// ---------- 4. provrummet ----------
function prova() {
  rot.dataset.steg = 'prov'; lager(topp(L(['Pinning', 'Nålningen']), L(['Pin the three loose spots before the time runs out.', 'Nåla de tre lösa ställena innan tiden går ut.'])) + '<div class="symatare"><i></i></div>'); const z = Math.max(1, Math.min(1.7, Math.floor((H - 150) / 124 * 20) / 20)), b = plaggBild(J.val.plagg, J.val.tyg, J.val.garn, { stor: z }), bara = plaggBild(J.val.plagg, J.val.tyg, 'ingen', { utan: 1, stor: z }), k = dockaFor(J.val.plagg), x0 = (W - b.width) >> 1, y0 = Math.round((H - b.height) / 2 + 8), d = bara.getContext('2d').getImageData(0, 0, b.width, b.height).data, fast = []; for (let f = 0; f < 900 && fast.length < 3; f++) { const x = Math.floor(Math.random() * b.width), y = Math.floor(Math.random() * b.height); if (d[(y * b.width + x) * 4 + 3] && fast.every((q) => Math.hypot(q.x - x, q.y - y) > 24)) fast.push({ x, y, ok: 0 }); }
  let kvar = 7.5, slutt = 0; const S = RUMSTIL[AFFARER[J.ai].id];
  spel = { fast, x0, y0, steg(dt) { if (slutt) { slutt += dt; if (slutt > 0.7) visa(); return; } kvar -= dt; const i = $('.symatare i', rot); if (i) i.style.width = Math.max(0, kvar / 7.5 * 100) + '%'; if (kvar <= 0) slutt = 0.01; }, rita() { g.drawImage(provRum(W, H, y0 + b.height - 8, S, J.ai, { gardin: 1, lampor: 1 }), 0, 0); g.drawImage(b, x0, y0);
    for (const q of fast) { const x = x0 + q.x, y = y0 + q.y; if (q.ok) { g.fillStyle = '#d8e0e8'; g.fillRect(x - 6, y, 13, 2); g.fillStyle = '#d8485c'; g.fillRect(x + 6, y - 2, 5, 5); } else { const r = 8 + Math.sin(spel.t * 7) * 2; for (let a = 0; a < 22; a++) { g.fillStyle = a % 2 ? '#ffe060' : '#fff8ec'; g.fillRect(Math.round(x + Math.cos(a / 22 * 6.283) * r), Math.round(y + Math.sin(a / 22 * 6.283) * r), 2, 2); } } } } };
  pek((h2, x, y) => { if (h2 !== 'ner' || slutt) return; const q = fast.filter((z) => !z.ok).sort((a, e) => Math.hypot(a.x + x0 - x, a.y + y0 - y) - Math.hypot(e.x + x0 - x, e.y + y0 - y))[0]; if (q && Math.hypot(q.x + x0 - x, q.y + y0 - y) < 17) { q.ok = 1; spelaLjud('nal'); if (fast.every((z) => z.ok)) { J.prov = true; slutt = 0.01; spelaLjud('stjarna'); } } }); if (SNABB) { J.prov = true; slutt = 0.6; } void k;
}

// ---------- 5. spegeln ----------
function visa() {
  const kv = J.kund?.lagning ? J.som : J.klipp * 0.45 + J.som * 0.55, ut = J.kund?.lagning ? M.levereraLagning(J.kund.nr, kv) : J.grupp ? M.sySallskap(J.val, kv) : M.levereraPlagg(J.kund.nr, J.val, kv, J.prov); if (!ut) return avbryt(); J.ut = ut; J.last = true; rot.dataset.steg = 'visa'; c.onpointerdown = c.onpointermove = c.onpointerup = null; h(J.kund?.lagning ? 'lagning_klar' : 'plagg_klart', { stj: ut.stj, affar: AFFARER[J.ai].id });
  const f = J.kund ? person(J.kund.min) : person(J.grupp.dag * 7 + J.grupp.sydda * 31), bar = J.val, S = STILRUM[M.A.valdStil[J.ai]] || RUMSTIL[AFFARER[J.ai].id], rader = Object.entries(ut.tillagg || {}), TI = { trend: ['trend', L(['Trend', 'Trend'])], provrum: ['nal', L(['Perfect fit', 'Perfekt passform'])], rusning: ['rusning', L(['Rush', 'Rusning'])], fonster: ['fonster', L(['Window', 'Skyltfönster'])], oga: ['oga', L(['Master\'s Eye', 'Mästarögat'])], farsk: ['farg', L(['Fresh dye', 'Nyfärgat'])] };
  lager(`<div class="klarkort"><div class="stj">${[0, 1, 2].map((i) => `<i class="${i < ut.stj ? 'pa' : ''}" style="animation-delay:${0.5 + i * 0.28}s">${ik(i < ut.stj ? 'stjarna' : 'stjarna0', 'stor')}</i>`).join('')}</div><h3>${J.kund?.lagning ? L(['As good as new!', 'Som ny igen!']) : ut.stj === 3 ? (ut.hjartan && !ut.hjartan.antal ? L(['Skilful sewing!', 'Skickligt sytt!']) : L(['A masterpiece!', 'Ett mästerverk!'])) : ut.stj === 2 ? L(['Beautiful work!', 'Fint sytt!']) : L(['It holds together!', 'Det håller ihop!'])}</h3>${ut.hjartan ? `<p class="citat">${L(REPLIK[ut.hjartan.antal === ut.hjartan.max ? (ut.stj === 3 ? 3 : 2) : ut.hjartan.antal ? 1 : 0])}</p>` : ''}
  ${ut.hjartan ? `<div class="hj">${onske(J.kund).map(([i], j) => `<span>${lil(i)}${ik([ut.hjartan.farg, ut.hjartan.k, ut.hjartan.garn][j] ? 'hjarta' : 'hjarta0', 'mini')}</span>`).join('')}</div>` : ''}${rader.length ? `<div class="till">${rader.map(([n, v]) => `<span>${lil(TI[n][0])}${TI[n][1]} +${Math.round(v * 100)}%</span>`).join('')}</div>` : ''}${ut.nytt ? `<p class="nytt">${lil('bok')}${L(['New in your pattern book', 'Nytt i din modebok'])}</p>` : ''}${ut.guld ? `<p class="nytt">${lil('guld')}${L(['Gold label! Three colours with three stars.', 'Guldetikett! Tre färger med tre stjärnor.'])}</p>` : ''}
  <div class="lonrad">${ut.mynt ? pengar(ut.mynt) : ''}${ut.knappar ? guldk(ut.knappar) : ''}</div>${knapp('syHamta', J.grupp && !ut.klar ? L(['Next garment', 'Nästa plagg']) : L(['Collect', 'Hämta']), { k: 'stor' })}</div>`);
  const fx = W >> 1, golv = Math.round(H * 0.5), konf = [...Array(ut.stj === 3 ? 40 : 14)].map((_, i) => ({ x: fx + (Math.random() - 0.5) * 120, y: -Math.random() * 90, v: 30 + Math.random() * 40, c: ['#d8485c', '#f0b840', '#5a90dc', '#67a63e', '#f090ac'][i % 5] })); let ljud = 0; spelaLjud(ut.stj === 3 ? 'fest' : 'kop');
  spel = { rita() { const t = spel.t; g.drawImage(provRum(W, H, golv, S, J.ai + (M.A.valdStil[J.ai] || ''), { gardin: 1, podie: 1, dy: 14 }), 0, 0); g.drawImage(storSpegel(), fx - 70, golv - 163);
      const v = t < 1.5 ? t / 1.5 * Math.PI * 2 : 0, co = Math.cos(v), glad = t > 1.4, hopp = glad ? Math.abs(Math.sin((t - 1.4) * 6)) * Math.max(0, 7 - (t - 1.4) * 2.4) : 0, q = figur(f, { stor: 1, bar, smal: Math.abs(co) > 0.95 ? 0 : Math.max(0.12, Math.round(Math.abs(co) * 6) / 6), ogon: glad ? 'glad' : 'opp', mun: glad ? 'skratt' : 'le', upp: glad && Math.floor(t * 2.2) % 3 === 0 && t < 5 ? [-1, 1] : undefined }); g.fillStyle = 'rgba(76,40,64,.26)'; g.fillRect(fx - 22, golv + 9, 44, 4); g.fillRect(fx - 18, golv + 8, 36, 6); g.drawImage(q, fx - (q.width >> 1), Math.round(golv + 12 - 127 - hopp)); const n = Math.min(ut.stj, Math.floor((t - 0.5) / 0.28) + 1); if (n > ljud) { ljud = n; spelaLjud('stjarna'); }
      for (const p of konf) { const y = p.y + t * p.v; if (y < H) { g.fillStyle = p.c; g.fillRect(Math.round(p.x + Math.sin(t * 3 + p.x) * 5), Math.round(y), 3, 2 + (Math.floor(t * 6 + p.x) & 1)); } } } }; spel.t = 0; ledtrad('visa');
}
nar({ syHamta: (d, b) => { const j = J; if (!j) return; if (j.ut.mynt) flyg('mynt', b, '#mynt'); if (j.ut.knappar) flyg('knapp', b, '#knappar', 4); tonaBort(rot); rot.remove(); J = null; spel = null; slut?.(j); } });
export { TYGER, KANSLA, B, tal, mix, maskin };
