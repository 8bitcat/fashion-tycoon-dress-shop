// Guiden: Agnes Fingerborg, som ägde vinden förut, visar den första kunden. Den utpekade knappen är det enda som går att
// trycka på, och guiden går vidare när spelaren har tryckt på just den.
import * as M from './atelje.js';
import { L } from './i18n.js';
import { $, el, bild, putsa, IK } from './ui.js';
import { sprite } from './rum.js';
import { porträtt } from './figurer.js';
import { h, startaStats } from './plattform.js';
export const AGNES = { id: 'agnes', hud: 0, har: 'knut', harfarg: 'vit', glas: 1, klader: [{ id: 'skjorta', tyg: 'ljung' }] };
const S = [
  { text: ['Hello, I am Agnes! The shop is yours now.', 'Hej, jag heter Agnes! Affären är din nu.'], nasta: ['I will do my best!', 'Jag ska göra mitt bästa!'] },
  { mal: '#kundkort [data-do="borja"]', visa: '#kundkort', text: ['A customer is waiting! Tap {0}.', 'En kund väntar! Tryck på {0}.'], ord: ['Sew it', 'Sy plagget'] },
  { mal: '#sy .flik[data-id="tyg"]', vanta: () => !!$('#sy[data-steg="design"]'), redan: () => !!$('#sy .hylla[data-flik="tyg"]'), text: ['A scarf! Now choose the fabric. Tap {0}.', 'En halsduk! Nu väljer du tyg. Tryck på {0}.'], ord: ['Fabric', 'Tyg'] },
  { mal: () => $('#sy [data-id="rodull"]'), vanta: () => !!$('#sy .hylla[data-flik="tyg"]'), text: ['They want red and cozy. Pick {0}.', 'Kunden vill ha rött och mysigt. Välj {0}.'], ord: ['Robin Wool', 'Rödhakeull'] },
  { mal: '#sy [data-do="syKlipp"]', vanta: () => !!$('#sy[data-steg="design"]'), text: ['Every heart is full! Tap {0}.', 'Alla hjärtan är fulla! Tryck på {0}.'], ord: ['Cut the fabric', 'Klipp tyget'] },
  { mal: '#nav [data-do="katalog"]', vanta: () => M.A.fardigt > bas && !$('#sy'), text: ['You earned coins! Tap {0}.', 'Du fick mynt! Tryck på {0}.'], ord: ['Catalog', 'Katalog'] },
  { mal: () => $('.sida .kn.gron[data-do="kopsak"]'), vanta: () => !!$('.sida[data-sida="katalog"]'), text: ['Buy something new! Tap {0}.', 'Köp något nytt! Tryck på {0}.'], ord: ['Buy', 'Köp'] },
  { text: ['Every purchase wakes up the street!', 'Varje köp väcker gatan lite mer!'], nasta: ['Time to sew!', 'Nu ska det sys!'] },
];
let syBorta = 0, igen = false, bas = 0, lager = null, nu = -1, sedan = 0, borta = 0, snurr = 0, slutet = () => {}, raf = 0, forra = '';
export const guidar = () => !M.A.guideKlar || igen;
export const steget = () => nu;
export function startaGuide(klar) { slutet = klar; nu = M.kopta() > 0 ? 7 : M.A.fardigt > 0 ? 5 : M.A.guide > 0 ? 1 : 0; folj(); }
// guiden igen från inställningarna: inget sparas, och den slutar i katalogen eftersom mynten kanske inte räcker till något
export function igenGuide(klar) { slutet = klar; igen = true; bas = M.A.fardigt; nu = 1; folj(); }
export function avslutaGuide(hoppad) { if (igen) { igen = false; bas = 0; lager?.remove(); lager = null; cancelAnimationFrame(raf); slutet(); return; } M.A.guideKlar = true; M.A.guide = S.length; M.spara(); lager?.remove(); lager = null; cancelAnimationFrame(raf); h(hoppad ? 'guide_hoppad' : 'intro_klar'); if (hoppad) h('intro_klar'); slutet(); }
function vidare(fast) { if (igen) { nu++; borta = 0; forra = ''; lager?.remove(); lager = null; if (nu >= 6) avslutaGuide(); return; } h(fast ? 'guide_fast_' + (nu + 1) : 'guide_steg_' + (nu + 1)); nu++; borta = 0; M.A.guide = nu; M.spara(); forra = ''; lager?.remove(); lager = null; if (nu >= S.length) avslutaGuide(false); }
// Ligger något annat ovanpå målet (guidens egna lager räknas inte)?
const traffas = (m) => { const r = m.getBoundingClientRect(), e = document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2).find((q) => !lager?.contains(q)); return !!r.width && !!e && (m.contains(e) || e.contains(m)); };
const malet = (s) => (typeof s.mal === 'function' ? s.mal() : $(s.mal));
function bygg(s) { lager = el(`<div id="guide"><i></i><i></i><i></i><i></i>${s.mal ? '<div class="ljus"></div><div class="hand"></div>' : ''}<div class="prat"><div class="ans"></div><div class="ord"><p>${L(s.text, s.ord ? `<b>${L(s.ord)}</b>` : '')}</p>${s.nasta ? `<button class="kn stor" data-g="nasta"><span>${L(s.nasta)}</span></button>` : ''}<button class="lank" data-g="hoppa">${L(['Skip the guide', 'Hoppa över guiden'])}</button></div></div></div>`); $('.ans', lager).append(bild(porträtt(AGNES, { ogon: 'opp', mun: 'le' }))); if (s.mal) $('.hand', lager).append(bild(putsa(sprite('hand', 24, 28, IK.hand, 0, 0)))); sedan = performance.now(); document.body.append(lager); lager.addEventListener('click', (e) => { const g = e.target.closest('[data-g]')?.dataset.g; if (g === 'nasta') vidare(); if (g === 'hoppa') { avslutaGuide(true); } }); }
function folj() {
  raf = requestAnimationFrame(folj); const s = S[nu], T = performance.now(); if (!s) return;
  // syrummet stängdes med krysset: guiden börjar om vid kunden, och guiden från inställningarna slutar
  if (nu >= 2 && nu <= 5 && !$('#sy') && M.A.fardigt <= bas) { syBorta ||= T; if (T - syBorta > 700) { syBorta = 0; if (igen) avslutaGuide(); else { nu = 1; M.A.guide = 1; forra = ''; lager?.remove(); lager = null; } return; } } else syBorta = 0;
  if (s.vanta && !s.vanta()) { lager?.remove(); lager = null; borta = 0; return; } if (s.redan?.()) return vidare(); const m = s.mal ? malet(s) : null;
  // målet saknas eller är täckt: släpp alla tryck, och hoppa över steget om det inte går att göra på 20 s
  if (s.mal && (++snurr % 10 === 0 || !m)) { const bra = m && traffas(m); if (bra) borta = 0; else { borta ||= T; if (T - borta > 20000) return vidare(true); if (!m || T - borta > 600) { lager?.remove(); lager = null; forra = ''; return; } } } if (borta && !lager) return;
  if (!lager) { bygg(s); m?.scrollIntoView?.({ block: 'nearest', inline: 'center' }); } if (m && !m.dataset.gv) { m.dataset.gv = '1'; m.addEventListener('click', () => { if (S[nu] === s) vidare(); }, { once: true }); const v = s.visa && $(s.visa); if (v) v.addEventListener('click', (e) => { if (S[nu] === s && !m.contains(e.target)) m.click(); }); }
  if (m && lager) { const w = T - sedan; lager.classList.toggle('stark', w > 8000); if (w > 20000) { sedan = T - 8000; m.scrollIntoView?.({ block: 'nearest', inline: 'center' }); forra = ''; } }
  const r = m ? ((s.visa && $(s.visa)) || m).getBoundingClientRect() : { x: innerWidth / 2, y: innerHeight / 2, width: 0, height: 0 }, nyckel = [r.x, r.y, r.width, r.height, innerHeight].map(Math.round).join(); if (nyckel === forra) return; forra = nyckel;
  const x = r.x - 6, y = r.y - 6, b = r.width + 12, hh = r.height + 12, p = lager.querySelectorAll(':scope > i'), satt = (e, a, o, w, v) => { e.style.cssText = `left:${a}px;top:${o}px;width:${Math.max(0, w)}px;height:${Math.max(0, v)}px`; };
  if (m) { satt(p[0], 0, 0, innerWidth, y); satt(p[1], 0, y + hh, innerWidth, innerHeight - y - hh); satt(p[2], 0, y, x, hh); satt(p[3], x + b, y, innerWidth - x - b, hh); $('.ljus', lager).style.cssText = `left:${x}px;top:${y}px;width:${b}px;height:${hh}px`; const q = m.getBoundingClientRect(), hy = q.bottom + 40 > innerHeight; $('.hand', lager).style.cssText = `left:${Math.round(Math.min(innerWidth - 46, q.x + q.width * (q.width > 160 ? 0.78 : 0.5)))}px;top:${Math.round(hy ? q.y - 44 : q.bottom - 14)}px`; $('.hand', lager).classList.toggle('ned', hy); } else satt(p[0], 0, 0, innerWidth, innerHeight);
  const pr = $('.prat', lager), ph = pr.offsetHeight; if (!m) { pr.style.top = Math.round((innerHeight - ph) / 2) + 'px'; } else pr.style.top = Math.round(y > innerHeight * 0.46 ? Math.max(60, y - ph - (r.bottom + 40 > innerHeight ? 34 : 14)) : Math.min(innerHeight - ph - 12, y + hh + 14)) + 'px';
}
export { startaStats };
