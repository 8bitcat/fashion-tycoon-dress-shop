// Det man gör vid sidan av sömnaden: garderoben och bilden att dela, veckans tema, stamkunderna och de egna tygmönstren.
import * as M from './atelje.js';
import * as B from './balans.js';
import { L, tal } from './i18n.js';
import { AFFARER, PLAGG, TYG, KANSLA, FARGER, TEMAN, STAMMISAR, STAMMIS, FARGLADA } from './data.js';
import { $, lil, ik, knapp, fyll, nar, oppna, stang, visaRuta, lapp, guldk, stapel, ok, putsa } from './ui.js';
import { figur, porträtt, kundFigur } from './figurer.js';
import { jag, uppdateraSal } from './provsal.js';
import { provRum } from './scener.js';
import { RUMSTIL } from './rum.js';
import { plaggBild } from './plagg.js';
import { tygRuta } from './sy.js';
import { farga, tona } from './tyg.js';
import { spelaLjud } from './ljud.js';
import * as P from './plattform.js';
import { brist } from './sidor.js';
import { etiketten } from './gata2.js';
const { Pix } = window.ARK, h = P.h;
const rumFor = (ai, b, hh, golv) => provRum(b, hh, golv, RUMSTIL[AFFARER[ai].id], 'extra' + ai, { gardin: 1, podie: 1, dy: 8 });

// ---------- garderoben ----------
let ram = 0, bakom = -1;
function garderob() {
  const l = M.A.garderob, n = l.length, har = M.garderobHar(), tom = !Object.keys(M.A.look).length;
  oppna('garderob', L(['Wardrobe', 'Garderoben']), `<div class="jagbild" data-b="nu"></div><div class="tvaknapp">${knapp('looksparad', har ? L(['Saved', 'Sparad']) : L(['Save outfit', 'Spara klädseln']), { k: 'gron', av: har || tom || n >= B.GARDEROB })}${knapp('lookbild', L(['Take a picture', 'Ta en bild']), { k: 'gul' })}</div><h3>${L(['Saved outfits: {0} of {1}', 'Sparade klädslar: {0} av {1}'], n, B.GARDEROB)}</h3>${n ? `<div class="grid2">${l.map((_, i) => `<div class="ruta2 look"><button class="slang" data-do="lookbort" data-i="${i}" aria-label="${L(['Remove', 'Ta bort'])}">${lil('kryss')}</button><span data-b="l${i}"></span>${knapp('lookpa', L(['Put on', 'Ta på']), { d: `data-i="${i}"`, k: 'ljus' })}</div>`).join('')}</div>` : `<p class="ing">${L(['Save the outfits you like best and put them on again later.', 'Spara klädslarna du gillar mest och ta på dem igen senare.'])}</p>`}`, (s) => {
    fyll(s, 'nu', figur(jag(), { stor: 1, ogon: 'glad', mun: 'le' })); const nu = M.A.look; l.forEach((q, i) => { M.A.look = q; fyll(s, 'l' + i, putsa(figur(jag(), { ogon: 'glad' }))); }); M.A.look = nu; });
}
// bilden: 180 × 225 bildpunkter, sex gånger så stor när den delas
const BW = 180, BH = 225;
const RAMAR = [
  (P) => { kant(P, 9, (d) => [0x8c5a20, 0xf6d050, 0xfff0a0, 0xf0b840, 0xd8a030, 0xb88428, 0xf6d050, 0x8c5a20, 0x5c3a24][d]); horn(P, (x, y) => { boll(P, x, y, 8, 0xf0b840); boll(P, x, y, 4, 0xd8485c); }); },
  (P) => { kant(P, 10, (d, i) => (d < 7 ? (i % 8 < 2 && d % 3 === 1 ? 0xf0c0cc : 0xfff8ec) : (i + 2) % 8 < 9 - d ? 0xfff8ec : -1)); horn(P, (x, y) => rosett(P, x, y + 3, 0xe88aa0)); },
  (P) => { kant(P, 9, (d, i) => (d === 0 || d === 8 ? 0x281c44 : d === 1 ? 0x6c4c9c : 0x402c64)); for (let i = 0; i < 46; i++) { const a = i / 46 * 2 * (BW + BH), [x, y] = a < BW ? [a, 5] : a < BW + BH ? [BW - 5, a - BW] : a < 2 * BW + BH ? [a - BW - BH, BH - 5] : [5, a - 2 * BW - BH]; stjarna(P, Math.round(x), Math.round(y), i % 3 ? 0xffe49c : 0xffffff); } },
  (P) => { kant(P, 9, (d, i) => (d === 0 || d === 8 ? 0x386c2e : (i * 3 + d * 5) % 11 < 3 ? 0x86c04a : 0x67a63e)); for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * (BW + BH), [x, y] = a < BW ? [a, 5] : a < BW + BH ? [BW - 6, a - BW] : a < 2 * BW + BH ? [a - BW - BH, BH - 6] : [5, a - 2 * BW - BH]; blomma(P, Math.round(x), Math.round(y), [0xf090ac, 0xfff8ec, 0xf0c84c, 0xa874d0][i % 4]); } },
  (P) => { kant(P, 9, (d, i) => (d === 0 || d === 8 ? 0xa03a32 : Math.floor((i + d) / 7) % 2 ? 0xfff8ec : 0xe8604c)); horn(P, (x, y) => boll(P, x, y, 7, 0xf6d050)); },
];
function kant(P, t, f) { for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) { const d = Math.min(x, y, BW - 1 - x, BH - 1 - y); if (d < t) { const c = f(d, d === y || d === BH - 1 - y ? x : y); if (c >= 0) P.px(x, y, c); } } }
const horn = (P, f) => { for (const x of [8, BW - 9]) for (const y of [8, BH - 9]) f(x, y); };
const boll = (P, x0, y0, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const q = Math.hypot(x, y); if (q <= r) P.px(x0 + x, y0 + y, q > r - 1 ? tona(c, -2) : x + y < -r * 0.7 ? tona(c, 1) : x + y > r * 0.8 ? tona(c, -1) : c); } };
const stjarna = (P, x, y, c) => { P.rect(x - 2, y, 5, 1, c); P.rect(x, y - 2, 1, 5, c); P.rect(x - 1, y - 1, 3, 3, c); };
const blomma = (P, x, y, c) => { for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) { P.rect(x + a - 1, y + b - 2, 3, 5, tona(c, -2)); P.rect(x + a - 2, y + b - 1, 5, 3, tona(c, -2)); } for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) P.rect(x + a - 1, y + b - 1, 3, 3, c); P.rect(x - 1, y - 1, 3, 3, 0xf6b030); };
const rosett = (P, x, y, c) => { for (let i = 0; i < 9; i++) for (const q of [-1, 1]) for (let j = -Math.ceil(i * 0.7); j <= Math.ceil(i * 0.7); j++) P.px(x + q * i, y + j, i === 8 || Math.abs(j) === Math.ceil(i * 0.7) ? tona(c, -2) : j < 0 ? tona(c, 1) : c); boll(P, x, y, 3, tona(c, -1)); };
let ramar = [];
function bildCanvas(stor) {
  const c = document.createElement('canvas'), z = stor ? 6 : 2, l = M.affarer(), ai = l.includes(bakom) ? bakom : M.A.affar; c.width = BW * z; c.height = BH * z; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.scale(z, z);
  g.drawImage(rumFor(ai, BW, BH, 168), 0, 0); const f = figur(jag(), { stor: 1, ogon: 'glad', mun: 'skratt', upp: [1] }); g.fillStyle = 'rgba(76,40,64,.26)'; g.fillRect(66, 169, 48, 4); g.drawImage(f, 90 - (f.width >> 1), 172 - 127);
  if (!ramar[ram]) { const Q = Pix(BW, BH); RAMAR[ram](Q); ramar[ram] = Q.canvas(); } g.drawImage(ramar[ram], 0, 0);
  const m = etiketten(1); if (m) { g.fillStyle = '#7c4a2a'; g.fillRect(156, 9, 1, 14); g.drawImage(m, 156 - (m.width >> 1), 22); }
  g.fillStyle = '#7c4a2a'; g.fillRect(26, 188, 128, 23); g.fillStyle = '#fff4dc'; g.fillRect(28, 190, 124, 19); g.fillStyle = '#5c3a44'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 15px Pixelify'; g.fillText('Fashion Tycoon', 90, 200); return c;
}
function bilden() {
  if (bakom < 0) bakom = M.A.affar; oppna('bilden', L(['Picture', 'Bilden']), `<div class="bildram" data-b="bild"></div><div class="tvaknapp">${knapp('bildram', L(['Change frame', 'Byt ram']), { k: 'ljus' })}${knapp('bildrum', L(['Change room', 'Byt rum']), { k: 'ljus' })}</div>`, (s) => fyll(s, 'bild', bildCanvas(false)), { fot: P.kanDelaBild() ? knapp('bilddela', L(['Share picture', 'Dela bilden']), { k: 'stor gron', ik: 'dela' }) : '' });
}
nar({
  garderob, looksparad: () => { if (!M.sparaLook()) return; M.spara(); h('kladsel_sparad', { antal: M.A.garderob.length }); spelaLjud('stjarna'); garderob(); }, lookpa: (d) => { if (!M.taLook(+d.i)) return; M.spara(); spelaLjud('tyg'); uppdateraSal(); stang(); },
  lookbort: (d) => { M.slangLook(+d.i); M.spara(); garderob(); }, lookbild: () => { h('bild_oppnad'); bilden(); }, bildram: () => { ram = (ram + 1) % RAMAR.length; bilden(); }, bildrum: () => { const l = M.affarer(); bakom = l[(l.indexOf(bakom) + 1) % l.length]; bilden(); },
  bilddela: async () => { h('bild_delad', { ram }); const r = await P.delaBild(bildCanvas(true)); if (r === 'fel') lapp(L(['The picture could not be shared right now.', 'Det gick inte att dela bilden just nu.']), 'dela'); },
});

// ---------- veckans tema ----------
const UPPDRAG = { farger: ['Sew garments in {0} different colours', 'Sy plagg i {0} olika färger'], hjartan: ['Give {0} customers everything they want', 'Ge {0} kunder allt de vill ha'], affarer: ['Sew in {0} different shops', 'Sy i {0} olika affärer'] };
const dagarKvar = () => 7 - (((M.idag() + 3) % 7) + 7) % 7;
export function tema() {
  const t = M.temat(); if (!t) return; const T = M.A.tema, mal = M.temaMal(t), txt = [L(['Sew {0} garments that fit the theme', 'Sy {0} plagg som passar temat'], mal[0]), L(['Get three stars on {0} of them', 'Få tre stjärnor på {0} av dem'], mal[1]), L(UPPDRAG[t.tredje], mal[2])], har = M.A.vunnet[t.vinst] && !T.klar, nasta = TEMAN[(TEMAN.indexOf(t) + 1) % TEMAN.length];
  oppna('tema', L(t.namn), `<div class="temahuvud"><i data-b="vinst"></i><div><small>${T.klar ? L(['You won it!', 'Du vann det!']) : L(['Do all three and win', 'Klara alla tre och vinn'])}</small><b>${L(PLAGG[t.vinst].namn)}</b><small>${har ? `${L(['You already have it, so you get gold buttons.', 'Du har det redan, så du får guldknappar.'])}` : L(['Sew it in: {0}', 'Sys i: {0}'], L(AFFARER[PLAGG[t.vinst].ai].namn))}</small></div></div>
  <p class="ing temarad">${L(['Fits the theme:', 'Passar temat:'])} <span class="onskan">${lil('k_' + t.k)}<em>${L(KANSLA[t.k])}</em></span>${t.farg.map((f) => `<span class="onskan">${lil('f_' + f)}<em>${L(FARGER[f])}</em></span>`).join('')}</p>
  ${txt.map((q, i) => `<div class="rad uppdrag ${T.n[i] >= mal[i] && !T.h[i] ? 'kan' : ''}"><div><b class="namn">${T.h[i] ? lil('bock') : ''}${q}</b>${T.h[i] ? '' : T.n[i] >= mal[i] ? knapp('temahamta', L(['Claim', 'Hämta']), { d: `data-i="${i}"`, k: 'gron' }) : stapel(T.n[i] / mal[i], `${T.n[i]}/${mal[i]}`, 'gron')}</div></div>`).join('')}
  <p class="ing temarad">${lil('klocka')}${dagarKvar() === 1 ? L(['Last day today!', 'Sista dagen i dag!']) : L(['{0} days left', '{0} dagar kvar'], dagarKvar())} · ${L(['Next: {0}', 'Sedan: {0}'], L(nasta.namn))}</p>`, (s) => fyll(s, 'vinst', plaggBild(t.vinst, vinstTyg(t))));
}
const vinstTyg = (t) => ({ regnbage: 'regnbage', vinterbal: 'is', skord: 'saffran', hav: 'indigo', tekalas: 'sockervadd', cirkus: 'rubin', mane: 'galax', pyjamas: 'kakao' })[t.id];
nar({ tema, temahamta: (d) => { const u = M.hamtaTema(+d.i); if (!u) return; M.spara(); spelaLjud('fest'); h('tema_uppdrag', { tema: u.t.id, nr: +d.i }); tema(); if (u.vinst) { h('tema_klart', { tema: u.t.id }); stang(); visaRuta('temavinst', 8, `<small>${L(u.t.namn)}</small><h3>${L(['A new garment!', 'Ett nytt plagg!'])}</h3><div data-b="v"></div><p><b>${L(PLAGG[u.vinst].namn)}</b></p>${ok()}`, { ljud: 'fest', efter: (e) => fyll(e, 'v', plaggBild(u.vinst, vinstTyg(u.t))) }); } else lapp(`+${tal(u.mynt)}`, 'mynt'); } });

// ---------- stamkunderna ----------
function fotot(id, del) { const [plagg, tyg, garn] = M.A.stam[id].foto[del] || [], c = document.createElement('canvas'), b = 116, hh = 132, g = c.getContext('2d'); c.width = b; c.height = hh; g.imageSmoothingEnabled = false; g.drawImage(rumFor(PLAGG[plagg] ? PLAGG[plagg].ai : 0, b, hh, 118), 0, 0); const f = figur(kundFigur({ stam: id }), { stor: 1, bar: PLAGG[plagg] && TYG[tyg] ? { plagg, tyg, garn } : undefined, ogon: 'glad', mun: 'skratt', upp: del === 2 ? [-1, 1] : del ? [1] : undefined }); g.drawImage(f, (b - f.width) >> 1, 122 - 127); return c; }
export function stamHandelse(u) { const s = STAMMIS[u.id], n = u.del - 1; visaRuta('stam' + u.id + n, 8, () => `<small>${L(['Chapter {0} of 3', 'Kapitel {0} av 3'], u.del)}</small><h3>${s.namn}</h3><div class="foto" data-b="f"></div><p>${L(s.del[n].h)}</p>${u.knappar ? `<div class="lonrad">${guldk(u.knappar)}</div>` : ''}${ok()}`, { ljud: 'stjarna', efter: (e) => fyll(e, 'f', fotot(u.id, n)) }); h('stamkund', { vem: u.id, kapitel: u.del }); }
export function stammis() {
  const n = STAMMISAR.reduce((a, s) => a + (M.A.stam[s.id]?.del || 0), 0);
  oppna('stammis', L(['Regulars', 'Stamkunderna']), `<p class="ing">${L(['Every garment you sew for a regular opens the next chapter of their story.', 'Varje plagg du syr till en stamkund öppnar nästa kapitel i deras berättelse.'])}</p>${stapel(n / 36, L(['{0} of 36 chapters', '{0} av 36 kapitel'], n))}<div class="grid3">${STAMMISAR.map((s) => { const d = M.A.stam[s.id]?.del || 0; return `<button class="plats ${d ? '' : 'okand'}" ${d ? `data-do="stamlas" data-id="${s.id}"` : 'disabled'}><i data-b="${s.id}"></i><span>${d ? s.namn : '?'}</span><span>${[1, 2, 3].map((q) => ik(q <= d ? 'hjarta' : 'hjarta0', 'mini')).join('')}</span></button>`; }).join('')}</div>`, (e) => STAMMISAR.forEach((s) => fyll(e, s.id, porträtt(kundFigur({ stam: s.id })))));
}
nar({ stammis, stamlas: (d) => { const s = STAMMIS[d.id], n = M.A.stam[d.id]?.del || 0; oppna('stamlas', s.namn, `${s.del.slice(0, n).map((k, i) => `<div class="kapitel"><div class="foto" data-b="f${i}"></div><div><small>${L(['Chapter {0} of 3', 'Kapitel {0} av 3'], i + 1)}</small><p><i>"${L(k.s)}"</i></p><p>${L(k.h)}</p></div></div>`).join('')}${n < 3 ? `<p class="ing">${L(['{0} will be back soon.', '{0} kommer snart tillbaka.'], s.namn)}</p>` : ''}${knapp('stammis', L(['All regulars', 'Alla stamkunder']), { k: 'ljus stor' })}`, (e) => { for (let i = 0; i < n; i++) fyll(e, 'f' + i, fotot(d.id, i)); }); } });

// ---------- egna tygmönster ----------
let E = null, penna = 1;
const MALLAR = ['0000000000100100011111100111111000111100000110000000000000000000', '0000000001100110011001100000000000000000011001100110011000000000', '0123012301230123012301230123012301230123012301230123012301230123', '0001000000121000012221001222221001222100001210000001000000000000'];
function eget() {
  const l = M.A.eget, plats = [0, 1, 2]; oppna('eget', L(['My patterns', 'Mina mönster']), `<p class="ing">${L(['Draw a pattern and sew with it. It is a fabric of your own.', 'Rita ett mönster och sy med det. Det blir ditt eget tyg.'])}</p>${plats.map((i) => { const e = l[i], last = i > l.length; return `<div class="rad ${last ? 'last' : ''}"><div class="bild" ${e ? `data-b="e${i}"` : ''}>${e ? '' : ik(last ? 'las' : 'eget', 'stor')}</div><div><b class="namn">${e ? `${L(['My pattern', 'Mitt mönster'])} ${i + 1}` : L(['Empty', 'Tomt'])}</b>${e ? `<small>${lil('f_' + TYG[e.id].farg)}${lil('k_' + e.k)}</small>` : ''}${last ? '' : knapp('egetrita', e ? L(['Redraw', 'Rita om']) : L(['Draw', 'Rita']), { d: `data-i="${i}"`, k: e ? 'ljus' : 'gron', ...(M.egetPris(i) ? { pris: M.egetPris(i), valuta: 'knapp' } : {}) })}</div></div>`; }).join('')}`, (s) => l.forEach((e, i) => fyll(s, 'e' + i, tygRuta(e.id))));
}
function rita(i) { const e = M.A.eget[i], p = M.egetPris(i); if (M.A.knappar < p) return brist({ varfor: 'knappar', saknas: p - M.A.knappar }, 'eget'); E = e ? { i, px: [...e.px], pal: [...e.pal], k: e.k } : { i, px: [...MALLAR[i]].map(Number), pal: [[3, 5, 21, 11], [12, 21, 6, 0], [9, 7, 1, 13]][i], k: ['sot', 'luft', 'glad'][i] }; penna = 1; h('monster_oppnad'); ritsida(); }
const hx = (n) => '#' + n.toString(16).padStart(6, '0');
function ritsida() {
  oppna('egetrita', L(['Draw', 'Rita']), `<div class="ritrad"><div class="rutnat">${E.px.map((c, i) => `<b data-r="${i}" style="background:${hx(FARGLADA[E.pal[c]][0])}"></b>`).join('')}</div><div class="provbit" data-b="prov"></div></div><div class="pennor">${E.pal.map((c, i) => `<button class="${penna === i ? 'pa' : ''}" data-do="egetpenna" data-i="${i}" aria-label="${L(['Colour', 'Färg'])} ${i + 1}" style="background:${hx(FARGLADA[c][0])}"></button>`).join('')}<button class="kn ljus" data-do="egettom">${L(['Fill', 'Fyll'])}</button></div>
  <h3>${L(['Change the colour', 'Byt färgen'])}</h3><div class="farglada">${FARGLADA.map(([c], i) => `<button class="${E.pal[penna] === i ? 'pa' : ''}" data-do="egetfarg" data-i="${i}" aria-label="${L(['Colour', 'Färg'])} ${i + 1}" style="background:${hx(c)}"></button>`).join('')}</div>
  <h3>${L(['How does it feel?', 'Hur känns det?'])}</h3><div class="grid3">${Object.entries(KANSLA).map(([k, n]) => `<button class="plats kans ${E.k === k ? 'pa' : ''}" data-do="egetkansla" data-id="${k}">${lil('k_' + k)}<span>${L(n)}</span></button>`).join('')}</div>`, (s) => {
    prova(s); const n = $('.rutnat', s), rit = (e) => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-r]'); if (!b || E.px[+b.dataset.r] === penna) return; E.px[+b.dataset.r] = penna; b.style.background = hx(FARGLADA[E.pal[penna]][0]); spelaLjud('nal'); prova(s); }; let nere = false;
    n.addEventListener('pointerdown', (e) => { nere = true; e.preventDefault(); rit(e); }); n.addEventListener('pointermove', (e) => { if (nere) rit(e); }); for (const x of ['pointerup', 'pointercancel', 'pointerleave']) n.addEventListener(x, () => { nere = false; });
  }, { fot: knapp('egetspara', L(['Weave the fabric', 'Väv tyget']), { k: 'stor gron', ...(M.egetPris(E.i) ? { pris: M.egetPris(E.i), valuta: 'knapp' } : {}) }) });
}
function prova(s) { const F = farga({ m: 'eget', a: '#000000', b: '#000000', px: E.px, pal: E.pal.map((x) => FARGLADA[x][0]) }), Q = Pix(44, 84); for (let y = 0; y < 84; y++) for (let x = 0; x < 44; x++) Q.px(x, y, F(x, y, x === 0 || y === 0 ? 1 : x > 41 || y > 81 ? -1 : 0)); fyll(s, 'prov', Q.canvas()); }
nar({ eget, egetrita: (d) => rita(+d.i), egetpenna: (d) => { penna = +d.i; ritsida(); }, egetfarg: (d) => { E.pal[penna] = +d.i; ritsida(); }, egetkansla: (d) => { E.k = d.id; ritsida(); }, egettom: () => { E.px.fill(penna); ritsida(); },
  egetspara: () => { const r = M.sparaEget(E.i, E); if (!r.ok) return brist(r, 'eget'); M.spara(); h('monster_sparat', { nr: E.i + 1, ny: r.nytt ? 1 : 0 }); if (r.p) h('spelkop', { sku: 'eget' + (E.i + 1), pris: r.p }); spelaLjud('fest'); E = null; eget(); lapp(L(['Your fabric is on the shelf!', 'Ditt tyg ligger på hyllan!']), 'tyg'); } });

