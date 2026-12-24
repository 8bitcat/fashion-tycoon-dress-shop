// Startar spelet: hemskärmen, slingan, rutorna som dyker upp av sig själva och allt som sparas.
import { L, laddaSprak, tal } from './i18n.js';
import * as M from './atelje.js';
import * as B from './balans.js';
import { AFFARER, PLAGG, TYG, PERSONAL, ONSKEMAL, tygUt } from './data.js';
import { $, el, ik, lil, knapp, bild, nar, visaRuta, stangRuta, nastaRuta, satFri, narStangd, sidan, rutan, lapp, pengar, guldk, onske, ok, fyll, stapel, stang, passa } from './ui.js';
import * as S from './scen.js';
import * as SY from './sy.js';
import * as G from './guide.js';
import * as SI from './sidor.js';
import * as P from './plattform.js';
import * as SA from './provsal.js';
import * as X from './extra.js'; import * as X2 from './gata2.js';
import { husBild } from './rum.js';
import { porträtt, kundFigur } from './figurer.js';
import { vackLjud, spelaLjud } from './ljud.js';
await laddaSprak(); try { await document.fonts.load('700 20px Pixelify'); } catch { /* ok */ }
const Q = new URLSearchParams(location.search), fanns = M.ladda(), A = () => M.A;
document.title = 'Fashion Tycoon: Dress Shop';

// ---------- hemskärmen ----------
let hudNu = '', kortNu = ''; const hall = { t: 0, m: 0 };   // mynten räknas upp först när de flygande mynten är framme
function hud() {
  const a = A(), m = M.nastaMal(), visat = performance.now() < hall.t ? hall.m : a.mynt, rader = [tal(visat), tal(a.knappar), m.nu, m.av, a.affar, a.pass >= 2].join(); if (rader !== hudNu) { hudNu = rader; if (!$('#mynt')) { $('#hud').innerHTML = `<div class="pung" id="mynt">${lil('mynt')}<span></span></div><button class="pung" id="knappar" data-do="knappinfo">${lil('knapp')}<span></span><b class="plus">+</b></button><button class="rund" data-do="installningar" aria-label="${L(['Settings', 'Inställningar'])}">${ik('kugge')}</button><button id="malet" data-do="katalog"></button>`; } $('#mynt span').textContent = tal(visat); $('#knappar span').textContent = tal(a.knappar); $('#knappar .plus').hidden = a.pass < 2; $('#malet').innerHTML = stapel(m.nu / m.av, `${L(['Next', 'Nästa'])}: ${SI.maltext(m)} ${m.nu}/${m.av}`); passa('#malet span', 17); }
  const kan = M.tillSalu().filter((r) => a.mynt >= r.pris && (r.typ === 'a' || M.agerAffar(r.ai))).length, bordKlara = M.oppet('bord') ? a.bord.filter((b) => b && M.kvar(b) <= 0).length : 0, bokKlar = M.oppet('modebok') && M.affarer().some(M.uppslagKlart), merKlar = (a.bad && M.kvar(a.bad) <= 0) || (M.oppet('visning') && M.visningVantar()) || (M.oppet('sallskap') && !M.sallskapet().klar) || (M.oppet('familj') && !M.familjen().klar) || M.festVantar(), n = [kan, bordKlara, bokKlar, merKlar, M.oppet('bord'), M.oppet('modebok'), M.gavaVantar() && a.guideKlar, M.oppet('provsal'), M.rostKvar(), M.oppet('rusning') && M.dagensRusning().kvar, M.temaVantar(), M.festVantar(), a.agt.forsta, a.pass, G.guidar()].join();
  if (n !== kortNu) { kortNu = n; const k = (d, i, t, m2, last) => `<button data-do="${d}" class="${last ? 'last' : ''}">${ik(last ? 'las' : i)}<span>${t}</span>${m2 ? `<b class="marke">${m2 === true ? '!' : m2}</b>` : ''}</button>`; $('#nav').innerHTML = k('katalog', 'katalog', L(['Catalog', 'Katalog']), kan) + k('bord', 'bord', L(['Orders', 'Sybord']), bordKlara, !M.oppet('bord')) + k('gata', 'gata', L(['Street', 'Gatan'])) + k('bok', 'bok', L(['Book', 'Boken']), bokKlar, !M.oppet('modebok')) + k('mer', 'mer', L(['More', 'Mer']), !!merKlar);
    const s = []; if (!G.guidar()) { if (M.oppet('provsal')) s.push(`<button class="sidk" data-do="provsal">${ik('galge')}<span>${L(['Try on', 'Prova'])}</span>${M.rostKvar() ? '<b class="marke">!</b>' : ''}</button>`); if (M.gavaVantar() && a.pass + a.fardigt > 3) s.push(`<button class="sidk puls" data-do="gavan">${ik('gava')}<span>${L(['Gift', 'Gåva'])}</span></button>`); if (M.oppet('rusning') && M.dagensRusning().kvar > 0) s.push(`<button class="sidk" data-do="rusning">${ik('rusning')}<span>${L(['Rush', 'Rusning'])}</span></button>`); if (M.temaVantar()) s.push(`<button class="sidk puls" data-do="tema">${ik('tema')}<span>${L(['Theme', 'Tema'])}</span><b class="marke">!</b></button>`); if (M.festVantar()) s.push(`<button class="sidk puls" data-do="fest">${ik('fest')}<span>${L(['Party', 'Fest'])}</span><b class="marke">!</b></button>`); if (M.oppet('visning') && M.visningVantar()) s.push(`<button class="sidk" data-do="visning">${ik('visning')}<span>${L(['Show', 'Visning'])}</span></button>`); if (!a.agt.forsta && a.pass >= 2 && a.stjarnor[2] > 0) s.push(`<button class="sidk" data-do="butik" data-plats="hem">${ik('katt')}<span>${L(['Shop', 'Butik'])}</span></button>`); } $('#sidknappar').innerHTML = s.slice(0, 3).join('');   /* högst tre, annars täcker de kön. Allt finns också under Mer */ passa('#nav span', 14); passa('.sidk span', 13); }
}
let kundNu = '';
function kundkort() { const k = S.valdKund(), key = k ? [k.nr, A().affar, G.guidar()].join() : ''; if (key === kundNu) return; kundNu = key; const e = $('#kundkort'); if (!k) { e.innerHTML = ''; return; } e.innerHTML = `<div class="kk"><div class="ans" data-b="a"></div><div><p>${SY.replik(k)}</p><div class="onskerad">${k.lagning ? `<span class="onskan">${lil('sax')}<em>${L(['Mend', 'Laga'])}: ${L(PLAGG[k.lagning].namn)}</em></span>` : onske(k).map(([i, n]) => `<span class="onskan">${lil(i)}<em>${L(n)}</em></span>`).join('')}</div></div>${knapp('borja', k.lagning ? L(['Mend it', 'Laga plagget']) : L(['Sew it', 'Sy plagget']), { k: 'stor', ik: k.lagning ? 'sax' : 'nal' })}</div>`; passa('.kk .onskan em', innerWidth < 390 ? 13 : 15); fyll(e, 'a', porträtt(kundFigur(k))); }
const ritaOm = () => { hudNu = kortNu = kundNu = ''; hud(); kundkort(); };
nar({ scen: (q) => { if (q.vad === 'kund') { S.valj(q.nr); kundkort(); spelaLjud('tryck'); } else if (q.vad === 'sy') borja(); else if (q.vad === 'bord') SI.bord(); else if (q.vad === 'bok') SI.bok(); else if (q.vad === 'dorr') SI.gata(); else if (q.vad === 'fonster' && M.oppet('fonster')) document.dispatchEvent(new CustomEvent('oppnafonster')); }, borja: () => borja(), knappinfo: () => { if (A().pass >= 2) SI.butik('hud'); else lapp(L(['Gold buttons come from new garments and new shops.', 'Guldknappar får du för nya plagg och nya affärer.']), 'knapp'); }, gavan: () => { const g = M.oppnaGava(); if (!g) return; M.spara(); visaRuta('gava', 6, `<h3>${L(['A parcel for you!', 'Ett paket till dig!'])}</h3>${ik('gava', 'stor')}<div class="lonrad">${pengar(g.mynt)}${g.knappar ? guldk(g.knappar) : ''}</div><p>${L(['There is a new one tomorrow.', 'Det kommer ett nytt i morgon.'])}</p>${ok()}`, { ljud: 'fest' }); }, guideigen: () => { stang(); hjalpguide(); } });

function borja() { const k = S.valdKund(); if (!k || SY.igang()) return; vackLjud(); S.paus(true); P.h('sy_start', { affar: AFFARER[A().affar].id, som: k.lagning ? 'lagning' : 'plagg' }); SY.borja({ kund: k, ai: k.ai, ...(G.guidar() ? { val: { plagg: 'halsduk', tyg: 'himmel', garn: 'ingen' } } : {}) }, efter); }
function efter(j) {
  S.paus(false); if (!j) { ritaOm(); return; } const a = A(), u = j.ut; hall.t = performance.now() + 750; hall.m = Math.max(0, a.mynt - (u.mynt || 0)); if (j.kund) S.gaUt(j.kund.nr, u.lagning ? null : j.val, u.hjartan ? (u.hjartan.antal === u.hjartan.max ? 2 : u.hjartan.antal ? 1 : 0) : 2);
  if (!j.kund?.lagning && u.stj === 3) { a.design = { plagg: j.val.plagg, tyg: j.val.tyg, garn: j.val.garn }; if (M.oppet('vanner')) P.vanner.design({ ...a.design, tyg: tygUt(a.design.tyg) }, M.vecka()); }
  if (a.fardigt === 1 && !u.lagning) P.h('forsta_vinst'); if (u.stam) X.stamHandelse(u.stam); X2.handelser(u); M.fyllKo(); S.synkaKo(); M.spara(); ritaOm(); if (a.guideKlar) { if (u.stj === 3 && !u.lagning) P.gladtOgonblick('stjarnor', a.dagar.antal); if (a.fardigt >= 3 && P.kanFraga()) notisfraga(); erbjudanden(); }
}
SI.satEfterSom((j) => { S.paus(false); if (j) M.spara(); ritaOm(); });
function erbjudanden() { const a = A(); if (a.pass < 2) return; if (a.fardigt % 4 !== 0) return; for (const s of ['forsta', 'oga', 'tradgard', 'modehus']) { if (s === 'oga' && a.fardigt < 40) continue; if (s === 'tradgard' && !a.har['a:hatt']) continue; if (SI.erbjudande(s)) return; } }
function notisfraga() { visaRuta('notis', 3, `<h3>${L(['Shall I ring the bell?', 'Ska jag plinga i klockan?'])}</h3>${ik('notis', 'stor')}<p>${L(['I can tell you when an order is finished or a parcel has arrived. At most two a day, never at night.', 'Jag kan säga till när en beställning är klar eller ett paket har kommit. Högst två om dagen, aldrig på natten.'])}</p>${knapp('notisja', L(['Yes please', 'Ja tack']), { k: 'gron stor' })}<button class="lank" data-do="notisnej">${L(['Not now', 'Inte nu'])}</button>`, { gall: () => P.kanFraga() }); }
nar({ notisja: () => { stangRuta(); P.fragaNotis(); }, notisnej: () => { P.nejNotis(); stangRuta(); } });

// ---------- det som händer i ateljén ----------
M.lyssna((vad, d) => {
  if (vad === 'oppnat') { const [i, n, t] = SI.FUNK[d], sida = { modebok: 'bok', bord: 'bord', provrum: null, garnering: null, lagning: null }[d] ?? (['provrum', 'garnering', 'lagning', 'morker'].includes(d) ? null : d); P.h('funktion_' + d); visaRuta('ny_' + d, 7, `<small>${L(['New!', 'Nytt!'])}</small>${ik(i, 'stor')}<h3>${L(n)}</h3><p>${L(t)}</p>${sida ? `${knapp('visany', L(['Show me', 'Visa mig']), { k: 'stor', d: `data-s="${sida}"` })}<button class="lank" data-do="stangruta">${L(['Later', 'Senare'])}</button>` : ok()}`, { ljud: 'fest' }); }
  if (vad === 'affar') { P.h('affar_oppnad', { nr: d.ai }); SI.bytAffar(d.ai); S.synkaKo(); visaRuta('affar' + d.ai, 9, `<small>${AFFARER[d.ai].gata === 2 ? L(['Ribbon Row wakes up!', 'Bandgränden vaknar!']) : L(['Thimble Lane wakes up!', 'Thimble Lane vaknar!'])}</small><div data-b="h"></div><h3>${L(AFFARER[d.ai].namn)}</h3><p>${L(['The shutters are up and the first customers are at the door.', 'Fönsterluckorna är uppe och de första kunderna står i dörren.'])}</p><div class="lonrad">${pengar(d.mynt)}${guldk(d.knappar)}</div>${ok(L(['Step inside', 'Kliv in']))}`, { ljud: 'fest', efter: (e) => fyll(e, 'h', husBild(d.ai, true)), stangd: () => { ritaOm(); P.gladtOgonblick('affar', A().dagar.antal); } }); }
  if (vad === 'temauppdrag') lapp(L(['A theme task is done!', 'Ett temauppdrag är klart!']), 'tema');
  if (vad === 'gata') { P.h('gata_oppnad', { nr: d }); visaRuta('gata' + d, 10, `<small>${L(['The whole street is awake!', 'Hela gatan är vaken!'])}</small><h3>${L(['And around the corner...', 'Och runt hörnet ...'])}</h3><div data-b="h"></div><p>${L(['Ribbon Row! Five sleeping shops with children\'s clothes, bags, jewellery, clothes for animals and dreams.', 'Bandgränden! Fem sovande affärer med barnkläder, väskor, smycken, djurkläder och drömmar.'])}</p>${ok(L(['Show me', 'Visa mig']))}`, { ljud: 'fest', efter: (e) => fyll(e, 'h', husBild(AFFARER.findIndex((a) => a.gata === 2), false)) }); }
  if (vad === 'lykta') lapp(L(['The lantern of {0} is lit!', 'Lyktan för {0} lyser!'], L(AFFARER[d.ai].namn)), 'fest');
  if (vad === 'allt') visaRuta('allt', 9, `<h3>${L(['Both streets are awake!', 'Båda gatorna är vakna!'])}</h3><p>${L(['Fifteen shops, all yours. Now chase the gold labels and the golden scissors.', 'Femton affärer, alla dina. Jaga guldetiketterna och guldsaxarna nu.'])}</p>${ok()}`, { ljud: 'fest' });
  if (vad === 'kopt_app') { ritaOm(); M.spara(); }
});
nar({ salstangd: () => { S.paus(false); ritaOm(); nastaRuta(); }, visany: (d) => { stangRuta(); ({ bok: SI.bok, bord: SI.bord })[d.s]?.() ?? document.dispatchEvent(new CustomEvent('oppnasida', { detail: d.s })); } });
document.addEventListener('oppnasida', (e) => { const b = el(`<button data-do="${e.detail}" hidden></button>`); document.body.append(b); b.click(); b.remove(); }); document.addEventListener('oppnafonster', () => document.dispatchEvent(new CustomEvent('oppnasida', { detail: 'fonster' })));

// ---------- guiden ----------
function forstaKunden() { const a = A(); if (a.fardigt > 0 || !a.kunder[0]) return; a.kunder = a.kunder.slice(0, 1); const k = a.kunder[0]; k.farg = 'rod'; k.k = 'mysig'; k.on = ONSKEMAL.findIndex((o) => o.k === 'mysig'); k.garn = null; delete k.lagning; k.min = 52; }
function starta() { satFri(() => !G.guidar() && !SY.igang() && !SA.oppen() && !S.landar()); if (G.guidar()) { forstaKunden(); G.startaGuide(() => { stang(); ritaOm(); M.fyllKo(); S.synkaKo(); setTimeout(nastaRuta, 1500); }); } }
// guiden igen från inställningarna: samma guide med en egen kund på vinden, utan att något i sparfilen nollställs
function hjalpguide() { stang(); const a = A(), forr = a.affar; a.affar = 0; a.kunder = a.kunder.filter((k) => k.ai !== 0); a.kunder.push({ nr: ++a.kundNr, ai: 0, on: ONSKEMAL.findIndex((o) => o.k === 'mysig'), k: 'mysig', farg: 'rod', garn: null, min: 52 }); S.synkaKo(); S.valj(a.kundNr); ritaOm(); G.igenGuide(() => { stang(); a.affar = forr; M.fyllKo(); S.synkaKo(); ritaOm(); setTimeout(nastaRuta, 1500); }); }
if (!P.vanner.kod()) M.dolda.add('vanner'); if (!fanns) M.fyllKo(1); else M.fyllKo(); const nyBorta = M.borta(); M.nyttPass(); S.storlek(); if (G.guidar()) forstaKunden(); S.synkaKo(); starta(); ritaOm(); M.spara();
if (nyBorta > 0) visaRuta('borta', 8, `<h3>${L(['Welcome back!', 'Välkommen tillbaka!'])}</h3><p>${L(['The shop sold copies while you were away.', 'Affären sålde kopior medan du var borta.'])}</p>${pengar(nyBorta)}${ok(L(['Collect', 'Hämta']))}`, { ljud: 'kop' });

// ---------- slingan ----------
let sist = performance.now(), spar = 0, sek = 0;
function varv(nu) { const dt = Math.max(0, Math.min(1, (nu - sist) / 1000)); sist = nu; if (!document.hidden) { M.steg(dt); S.bildruta(Math.min(0.05, dt)); if ((sek += dt) > 0.25) { sek = 0; hud(); kundkort(); tickar(); } if ((spar += dt) > 5) { spar = 0; A().borta = Date.now(); M.spara(); } } requestAnimationFrame(varv); }
let tick = 0; function tickar() { if (++tick % 4) return; if (sidan() === 'bord' && !document.querySelector('.sida .kn:active')) SI.bord(); if (sidan() === 'fargeri' && A().bad && !document.querySelector('.sida .kn:active')) document.dispatchEvent(new CustomEvent('oppnasida', { detail: 'fargeri' })); if (sidan() === 'katalog') { const k = M.tillSalu().filter((r) => A().mynt >= r.pris).length; if (k !== tickar.k) { tickar.k = k; SI.katalog(); } } }
requestAnimationFrame(varv);
$('#scen').addEventListener('pointerup', (e) => { vackLjud(); if (!SY.igang() && !sidan() && !rutan()) S.tryck(e); }); document.addEventListener('pointerdown', vackLjud, { passive: true }); document.addEventListener('gesturestart', (e) => e.preventDefault());
narStangd(ritaOm); addEventListener('resize', () => { S.storlek(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { A().borta = Date.now(); M.spara(); } else { sist = performance.now(); const n = M.borta(); if (n > 0) visaRuta('borta', 8, `<h3>${L(['Welcome back!', 'Välkommen tillbaka!'])}</h3><p>${L(['The shop sold copies while you were away.', 'Affären sålde kopior medan du var borta.'])}</p>${pengar(n)}${ok(L(['Collect', 'Hämta']))}`); } });
addEventListener('pagehide', () => { A().borta = Date.now(); M.spara(); });

// ---------- telefonen ----------
P.startaStats(fanns); P.kopKopplingar({ ge: (k) => { const r = M.geKop(k); M.spara(); return r; }, harTx: (t) => A().tx.includes(t), sparaTx: (t) => { A().tx.push(t); if (A().tx.length > 400) A().tx.splice(0, 100); M.spara(); }, agt: (k) => !!A().agt[k] });
P.startaButik((k) => { ritaOm(); if (k) lapp(L(['Thank you! It is yours.', 'Tack! Det är ditt.']), 'hjarta'); }); P.startaUppdatering(); P.flerSpel();
P.startaNotiser({ lage: () => { const a = A(), b = a.bord.filter((x) => x && M.kvar(x) > 0).sort((x, y) => x.klar - y.klar)[0]; return { bordKlar: b?.klar || null, bordNamn: b ? L(PLAGG[b.plagg].namn) : '', badKlar: a.bad && M.kvar(a.bad) > 0 ? a.bad.klar : null, badNamn: a.bad ? L(TYG[a.bad.tyg].namn) : '', visning: M.oppet('visning') && M.visningVantar() }; }, serverInfo: () => ({ namn: A().namn || SI.slumpnamn(), stjarnor: M.affarer().length, svit: A().dagar.antal, idag: A().fardigt - (A().dagar.fore || 0) }) });
if (Q.has('prov')) window.FT = { M, B, S, SY, SI, G, P, ritaOm, visaRuta, PERSONAL, bild };
document.body.dataset.redo = '1';
