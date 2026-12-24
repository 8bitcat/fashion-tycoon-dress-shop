// Stora provrummet: en lång sal med ett rum per affär, där alla plagg hänger framme. Man går runt med sin egen figur,
// trycker på ett plagg och tar på sig det. Sedan ställer man upp i omröstningen: alla röstar på varandras klädsel efter ett tema.
import * as M from './atelje.js';
import * as B from './balans.js';
import { L, tal } from './i18n.js';
import { AFFARER, PLAGG, TYG, FARGER, KANSLA, TRADGARD, rentNamn } from './data.js';
import { KLIPP, ritaPlagg, ritaBak } from './plagg.js';
import { KROPP, HUD, HAR, STILAR, figur, person, porträtt } from './figurer.js';
import * as R from './rum.js';
import { tonaBort, $, $$, el, ik, lil, knapp, nar, oppna, stang, narStangd, lapp, pengar, guldk, bild, putsa, fyll, visaRuta, utfor } from './ui.js';
import { tygRuta } from './sy.js';
import { spelaLjud } from './ljud.js';
import { h, vanner } from './plattform.js';
const { Pix, hash } = window.ARK, BR = R.BRED;

// ---------- var på kroppen, och vem jag är ----------
export function platsFor(id) { const K = KLIPP[id], x = K.x || [], hel = x.some((d) => ['bikropp', 'robot', 'rustning', 'tutu'].includes(d)); if (K.hatt && Object.keys(K).length === 1) return 'hatt'; if (K.sko) return 'sko'; const over = K.topp || K.kappa || K.vit, under = K.kjol || K.byxa; if (hel || (over && under)) return 'hel'; if (under) return 'ner'; if (K.topp || K.vit) return 'upp'; if (K.kappa) return 'ytter'; return ['halsduk', 'forklade'].includes(id) ? 'extra' : 'ytter'; }
const PLATS = Object.fromEntries(Object.keys(PLAGG).filter((id) => KLIPP[id]).map((id) => [id, platsFor(id)])), PER = {}; for (const [id, p] of Object.entries(PLATS)) (PER[p] ||= []).push(id);
const NAMN = { hatt: ['Hat', 'Hatt'], upp: ['Top', 'Överdel'], hel: ['Outfit', 'Hel dress'], ner: ['Bottoms', 'Nederdel'], ytter: ['Coat', 'Jacka'], extra: ['Extra', 'Extra'], sko: ['Shoes', 'Skor'] };
const START = { hud: 1, har: 'knut', harfarg: 'kastanj' };
export function klaFigur(vem, look, id = 'l') {   // en figur med hela klädseln på
  const q = (p) => look[p] && { id: look[p].plagg, tyg: look[p].tyg, garn: look[p].garn }, k = []; if (!look.hel) { k.push(q('ner') || { id: 'shorts', tyg: 'mjolk' }); k.push(q('upp') || { id: 'linne', tyg: 'mjolk' }); } else k.push(q('hel')); for (const p of ['sko', 'ytter', 'extra']) if (look[p]) k.push(q(p));
  return { ...vem, sko: vem.sko ?? 0xa8596b, sjal: vem.sjal ?? 0x4f9a8b, klader: k, hatt: look.hatt ? [look.hatt.plagg, look.hatt.tyg] : null, forklade: null, id: id + [vem.hud, vem.har, vem.harfarg, vem.glas ? 1 : 0, ...M.PLATSER.map((p) => (look[p] ? look[p].plagg + '.' + look[p].tyg : ''))].join('/') };
}
const lookNu = () => { if (!Object.keys(M.A.look).length && !M.A.jag) return { hel: { plagg: 'kl_skjort', tyg: 'pion' } }; return M.A.look; };
export const jag = () => klaFigur(M.A.jag || START, lookNu(), 'jag');
const tygTill = (id) => M.A.sytt[id]?.t || TYGLISTA[Math.floor(hash(PLAGG[id].i * 7, PLAGG[id].ai * 13, 4) * TYGLISTA.length)], TYGLISTA = Object.keys(TYG).filter((t) => !TYG[t].set && !['guld', 'pafagel', 'drake', 'galax'].includes(t)).slice(0, 34);
const alla = () => Object.keys(PLATS).filter((id) => !PLAGG[id].set || M.agerPlagg(id));
// en påhittad klädsel. fro = samma tal ger samma kläder, tema = hur ofta den träffar temat
export function slumpLook(fro, tema, traff = 0.3) { let i = 0; const r = () => hash(fro % 9973, ++i, (fro >> 4) % 811), ta = (p) => { let l = PER[p].filter((id) => !PLAGG[id].set); if (tema && r() < traff) { const q = l.filter((id) => PLAGG[id].k.includes(tema.k)); if (q.length) l = q; } const id = l[Math.floor(r() * l.length)]; let t = TYGLISTA; if (tema && r() < traff) { const q = t.filter((x) => TYG[x].farg === tema.farg); if (q.length) t = q; } return { plagg: id, tyg: t[Math.floor(r() * t.length)] }; }; const l = {}; if (r() < 0.5) l.hel = ta('hel'); else { l.upp = ta('upp'); l.ner = ta('ner'); } if (r() < 0.6) l.hatt = ta('hatt'); if (r() < 0.75) l.sko = ta('sko'); if (r() < 0.3) l.ytter = ta('ytter'); return l; }

// ---------- plaggen på galge ----------
const Z = 1.25, GK = { ...KROPP, ...Object.fromEntries(['s', 'axelB', 'brostB', 'midjaB', 'hoftB', 'ben', 'arm', 'armUt'].map((n) => [n, KROPP[n] * Z])), ...Object.fromEntries(['hals', 'axel', 'brost', 'midja', 'hoft', 'kna', 'fot', 'hand', 'mark'].map((n) => [n, Math.round(KROPP[n] * Z)])), w: 78, h: 82, cx: 39, hu: { y: Math.round(16 * Z), b: 7 * Z, h: Math.round(14 * Z) }, z: Z };
const hang = new Map();
function hangande(id, tyg) { const key = id + '|' + tyg; if (hang.has(key)) return hang.get(key); const P = Pix(GK.w, GK.h); ritaBak(P, GK, id, tyg); ritaPlagg(P, GK, id, tyg); P.kontur(); const c0 = P.canvas(); if (!['hatt', 'sko'].includes(PLATS[id])) c0.getContext('2d').clearRect(0, 0, GK.w, GK.hals - 1); const c = putsa(c0); if (hang.size > 320) hang.delete(hang.keys().next().value); hang.set(key, c); return c; }

// ---------- salen ----------
let rot = null, c = null, g = null, W = 0, H = 0, vy = 0, cam = 118, drag = null, t = 0, sist = 0, raf = 0, me = null, folk = [], flyger = [], valt = null, slide = 0, nuRum = -1;
const rummen = () => [...AFFARER.map((a, ai) => ({ ai, namn: a.namn, plagg: a.plagg.map((p) => p[0]) })), ...(M.A.agt.tradgard ? [{ ai: 1, namn: ['Garden Party', 'Trädgårdsfesten'], plagg: TRADGARD.map((q) => q[0]) }] : [])];
let RUM = [];
const DOCK = [[-62, 104, 5], [34, 112, 10]], dockTyg = (id) => TYGLISTA[(TYGLISTA.indexOf(tygTill(id)) + 9 + TYGLISTA.length) % TYGLISTA.length];   // provdockorna på golvet visar samma plagg i ett annat tyg
const bredd = () => RUM.length * BR, plats = (r, i) => ({ x: r * BR + BR / 2 - 90 + (i % 6) * 36, y: i < 6 ? -98 : -50 });
const har = (id) => Object.values(lookNu()).some((q) => q.plagg === id);
export const oppen = () => !!rot;
export function provsal() {
  if (rot) return; stang(); RUM = rummen(); h('provsal'); if (!Object.keys(M.A.look).length && !M.A.jag) { M.A.look = { ...lookNu() }; M.A.jag = { ...START }; }
  rot = el(`<section id="sal" aria-label="${L(['The Big Fitting Room', 'Stora provrummet'])}"><canvas id="salc"></canvas><div class="saltopp"><button class="rund" data-do="salstang" aria-label="${L(['Close', 'Stäng'])}">${ik('kryss')}</button><button class="saltema" data-do="temat"></button></div><div class="salrum">${RUM.map((r, i) => `<button data-do="salrum" data-i="${i}" aria-label="${L(r.namn)}"><i data-b="r${i}"></i></button>`).join('')}</div><div class="salnamn"></div><div class="saltips" hidden></div><footer class="salfot"></footer></section>`);
  document.body.append(rot); RUM.forEach((r, i) => fyll(rot, 'r' + i, R.affIkon(r.ai))); c = $('#salc', rot); g = c.getContext('2d'); matt(); me = { x: BR / 2, y: 62, mal: null, dir: 0, vill: null, glad: 0 }; cam = me.x; valt = null; nuRum = -1; flyger = []; folk = [0, 1, 2, 3].map((i) => nyGast(i)); fot(); tema(); tipset();
  c.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, cam, flytt: 0 }; }); c.addEventListener('pointermove', (e) => { if (!drag) return; const d = (e.clientX - drag.x) / 2; if (Math.abs(d) > 7 || drag.flytt) { drag.flytt = 1; cam = grans(drag.cam - d); } }); c.addEventListener('pointercancel', () => { drag = null; });
  c.addEventListener('pointerup', (e) => { const d = drag; drag = null; if (d && !d.flytt) tryck(e.clientX / 2 + cam - W / 2, e.clientY / 2 - vy); });
  sist = performance.now(); raf = requestAnimationFrame(varv); hjarten();
}
function matt() { W = Math.ceil(innerWidth / 2); H = Math.ceil(innerHeight / 2); c.width = W; c.height = H; c.style.width = W * 2 + 'px'; c.style.height = H * 2 + 'px'; g.imageSmoothingEnabled = false; vy = Math.round($('.salrum', rot).getBoundingClientRect().bottom / 2) + 122; }
addEventListener('resize', () => { if (rot) matt(); });
const grans = (x) => Math.max(W / 2, Math.min(bredd() - W / 2, x));
const nyGast = (i) => { const n = Math.floor(Math.random() * 1e6), x = Math.max(20, Math.min(bredd() - 20, cam + (Math.random() - 0.5) * 420)); return { f: klaFigur(person(n), slumpLook(n), 'g'), x, y: 52 + i * 15, mal: null, vant: Math.random() * 3, fas: i * 1.7 }; };
function stangSal() { if (!rot) return; cancelAnimationFrame(raf); tonaBort(rot); rot.remove(); rot = null; M.spara(); utfor('salstangd'); }

// ---------- rita ----------
const rita = (q, x, y) => g.drawImage(q, Math.round(W / 2 - cam + x - (q.ox ?? 27)), Math.round(vy + y - (q.oy ?? 55)));
const skugga = (x, y, b) => { const X = Math.round(W / 2 - cam + x); g.fillStyle = 'rgba(76,40,64,.26)'; g.fillRect(X - b, Math.round(vy + y - 1), b * 2, 3); g.fillRect(X - b + 2, Math.round(vy + y - 2), b * 2 - 4, 5); };
const gaMot = (a, dt, v) => { if (!a.mal) return true; const dx = a.mal[0] - a.x, dy = a.mal[1] - a.y, d = Math.hypot(dx, dy), s = v * dt; if (d <= s) { [a.x, a.y] = a.mal; a.mal = null; a.dir = 0; a.bak = 0; return true; } a.x += dx / d * s; a.y += dy / d * s; a.dir = Math.abs(dx) > 4 ? Math.sign(dx) : 0; a.bak = dy < -3 && Math.abs(dx) < Math.abs(dy); return false; };
function varv(nu) {
  if (!rot) return; raf = requestAnimationFrame(varv); const dt = Math.min(0.05, (nu - sist) / 1000); sist = nu; t += dt; if ($('#rost') || document.hidden) return;
  const fram = gaMot(me, dt, Math.abs((me.mal?.[0] ?? me.x) - me.x) > 160 ? 210 : 96); if (!drag?.flytt && (me.mal || slide > 0)) { const m = grans(me.x); cam += (m - cam) * Math.min(1, dt * 6); slide -= dt; } if (me.glad > 0) me.glad -= dt;
  if (fram && me.vill) { const v = me.vill; me.vill = null; ta(v); }
  for (const a of folk) { if (Math.abs(a.x - cam) > 330) Object.assign(a, nyGast(folk.indexOf(a)), { x: Math.max(16, Math.min(bredd() - 16, cam + (Math.random() < 0.5 ? -1 : 1) * (W / 2 + 40))) }); if (gaMot(a, dt, 26) && (a.vant -= dt) <= 0) { a.vant = 2 + Math.random() * 4; a.mal = [Math.max(20, Math.min(bredd() - 20, a.x + (Math.random() - 0.5) * 180)), 46 + Math.random() * 60]; } }
  g.fillStyle = '#5c3a44'; g.fillRect(0, 0, W, H); const x0 = cam - W / 2, r0 = Math.max(0, Math.floor(x0 / BR)), r1 = Math.min(RUM.length - 1, Math.floor((x0 + W) / BR)), rader = [], lagg = (y, f) => rader.push([y, f]);
  for (let r = r0; r <= r1; r++) { const ai = RUM[r].ai, m = r * BR + BR / 2; g.drawImage(R.salBild(ai), Math.round(W / 2 - cam + r * BR), vy - R.VAGG);
    RUM[r].plagg.forEach((id, i) => { const p = plats(r, i); if (p.x < x0 - 26 || p.x > x0 + W + 26) return; const pa = har(id), pl = PLATS[id], sway = me.vill === id ? Math.round(Math.sin(t * 14)) : 0; if (pl === 'hatt' || pl === 'sko') rita(R.hyllplan(), p.x, p.y + 24); else rita(R.galge(), p.x + sway, p.y); if (!pa) { const q = hangande(id, tygTill(id)), X = Math.round(W / 2 - cam + p.x - q.width / 2) + sway; g.drawImage(q, X, vy + p.y + (pl === 'hatt' || pl === 'sko' ? 24 - q.height : 3)); }
      if (M.A.sytt[id]) { const X = Math.round(W / 2 - cam + p.x + 8), Y = vy + p.y + 1; g.fillStyle = '#5c3a44'; g.fillRect(X - 1, Y, 9, 7); g.fillRect(X, Y - 1, 7, 9); g.fillStyle = '#efb04a'; g.fillRect(X, Y, 7, 7); g.fillStyle = '#fff8ec'; g.fillRect(X + 3, Y + 1, 1, 5); g.fillRect(X + 1, Y + 3, 5, 1); } });
    lagg(50, () => { skugga(m - 92, 50, 14); rita(R.salSpegel(), m - 92, 50); }); DOCK.forEach(([dx, dy, i]) => { const id = RUM[r].plagg[i]; if (id) lagg(dy, () => { skugga(m + dx, dy, 7); rita(R.dockSprite(id, dockTyg(id)), m + dx, dy); }); }); lagg(74, () => { skugga(m + 88, 78, 14); rita(R.puff(ai), m + 88, 78); }); }
  for (const a of folk) lagg(a.y, () => { skugga(a.x, a.y, 6); rita(figur(a.f, { dir: a.mal ? a.dir : 0, bak: a.mal && a.bak, steg: a.mal ? Math.floor((t + a.fas) * 6) % 4 : 0, ogon: Math.floor((t + a.fas) * 4) % 21 === 0 ? 'blink' : undefined }), a.x, a.y); });
  lagg(me.y + 0.5, () => { const gar = !!me.mal, hopp = me.glad > 0 ? Math.abs(Math.sin(me.glad * 9)) * 4 : 0; skugga(me.x, me.y, 7); rita(figur(jag(), { dir: gar ? me.dir : 0, bak: gar && me.bak, steg: gar ? Math.floor(t * 9) % 4 : 0, upp: me.glad > 0 ? [-1, 1] : undefined, ogon: me.glad > 0 ? 'glad' : Math.floor(t * 4) % 19 === 0 ? 'blink' : undefined, mun: me.glad > 0 ? 'skratt' : 'le' }), me.x, me.y - hopp); if (!gar && me.glad <= 0) { const X = Math.round(W / 2 - cam + me.x), Y = Math.round(vy + me.y - 54 + Math.sin(t * 4)); g.fillStyle = '#5c3a44'; g.fillRect(X - 4, Y - 1, 8, 4); g.fillRect(X - 2, Y + 3, 4, 2); g.fillStyle = '#efb04a'; g.fillRect(X - 3, Y, 6, 2); g.fillRect(X - 1, Y + 2, 2, 2); } });
  rader.sort((a, b) => a[0] - b[0]); for (const [, f] of rader) f();
  flyger = flyger.filter((f) => (f.q += dt * 3.2) < 1); for (const f of flyger) { const q = f.q, x = f.x + (me.x - f.x) * q, y = f.y + (me.y - 30 - f.y) * q - Math.sin(q * 3.14) * 16; g.drawImage(f.c, Math.round(W / 2 - cam + x - f.c.width / 2), Math.round(vy + y)); }
  const nr = Math.max(0, Math.min(RUM.length - 1, Math.floor(cam / BR))); if (nr !== nuRum) { nuRum = nr; $('.salnamn', rot).textContent = L(RUM[nr].namn); $$('.salrum button', rot).forEach((b, i) => { b.classList.toggle('pa', i === nr); if (i === nr) b.parentElement.scrollTo({ left: b.offsetLeft - b.parentElement.clientWidth / 2 + 24, behavior: 'smooth' }); }); }
}

// ---------- trycka och ta på sig ----------
function tryck(x, y) {
  const r = Math.max(0, Math.min(RUM.length - 1, Math.floor(x / BR))); if (y < 0) { const l = RUM[r].plagg.map((id, i) => ({ id, ...plats(r, i) })).filter((p) => Math.abs(p.x - x) <= 18 && y >= p.y - 6 && y <= p.y + 42).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (l) { if (har(l.id)) { valjPlats(PLATS[l.id]); return; } gaTill(l.id, l.x); return; } }
  const dk = DOCK.find(([dx, dy]) => Math.abs(x - (r * BR + BR / 2 + dx)) < 15 && y > dy - 46 && y < dy + 4); if (dk && RUM[r].plagg[dk[2]]) { const id = RUM[r].plagg[dk[2]]; me.vill = id; me.tyg = dockTyg(id); me.mal = [r * BR + BR / 2 + dk[0] + 20, dk[1] + 2]; slide = 1.2; spelaLjud('tryck'); return; }
  const sx = r * BR + BR / 2 - 92; if (Math.abs(x - sx) < 18 && y > -14 && y < 56) { me.vill = null; me.mal = [sx + 26, 56]; spelaLjud('tryck'); jagSida(); return; }
  me.vill = null; me.mal = [Math.max(14, Math.min(bredd() - 14, x)), Math.max(36, Math.min(112, y))]; slide = 1;
}
function gaTill(id, x) { me.tyg = null; me.vill = id; me.mal = [x, 36]; slide = 1.2; spelaLjud('tryck'); }
function ta(id) { const r = RUM.findIndex((q) => q.plagg.includes(id)), p = plats(r, RUM[r].plagg.indexOf(id)), tyg = me.tyg || tygTill(id), pl = PLATS[id]; me.tyg = null; flyger.push({ q: 0, x: p.x, y: p.y, c: hangande(id, tyg) }); spelaLjud('tyg'); setTimeout(() => { if (!rot) return; ursp[id] = tyg; M.klaPa(pl, { plagg: id, tyg, garn: M.A.sytt[id]?.g || 'ingen' }); me.glad = 0.9; valt = innerHeight > 740 ? pl : null; spelaLjud('stjarna'); M.A.sett.prova = (M.A.sett.prova || 0) + 1; if (M.A.sett.prova === 1) h('prova_forsta'); M.spara(); fot(); tema(); tipset(); }, 300); }
function tipset() { const e = $('.saltips', rot), n = M.A.sett.prova || 0, x = n < 1 ? L(['Tap a garment and put it on!', 'Tryck på ett plagg och ta på det!']) : n < 3 ? L(['Lovely! Find something that fits the theme.', 'Så fint! Leta upp något som passar temat.']) : !M.A.rost.antal ? L(['Ready? Join the vote!', 'Färdig? Var med i omröstningen!']) : ''; e.hidden = !x || !!valt; e.textContent = x; clearTimeout(tipsUr); if (innerHeight < 740) tipsUr = setTimeout(() => { e.hidden = true; }, 4000); }
let tipsUr = 0;   // på låga skärmar täcker tipset plaggen, så där försvinner det av sig själv
const temarad = (te) => `<span class="onskan">${lil('k_' + te.k)}<em>${L(KANSLA[te.k])}</em></span><span class="onskan">${lil('f_' + te.farg)}<em>${L(FARGER[te.farg])}</em></span>`;
function tema() { $('.saltema', rot).innerHTML = `<small>${L(['Theme', 'Tema'])}</small>${temarad(M.rostTema())}<b class="po">${lil('stjarna')}${M.summa(M.minaPoang())}/10</b>`; }
function valjPlats(p) { valt = valt === p ? null : p; spelaLjud('tryck'); fot(); tipset(); }
const TEMATIPS = ['Theme: {0} and {1}. Clothes that match get more hearts.', 'Tema: {0} och {1}. Plagg som passar ger fler hjärtan.'];
const ursp = {};   // tyget plagget hade på galgen, så att det går att välja tillbaka
function fot() {
  const l = M.A.look, n = M.rostKvar(), v = valt && l[valt], pl = M.PLATSER.filter((p) => l[p]), e = $('.salfot', rot);
  e.innerHTML = `<div class="saldel">${pl.map((p) => `<button class="salp ${valt === p ? 'pa' : ''}" data-do="salplats" data-p="${p}" aria-label="${L(NAMN[p])}"><i data-b="${p}"></i></button>`).join('') || `<p>${L(['Nothing on yet.', 'Inget på än.'])}</p>`}</div>${v ? `<div class="saltyg"><b>${L(PLAGG[v.plagg].namn)}</b><button class="lank" data-do="salav">${L(['Take off', 'Ta av'])}</button><div class="tygrad">${[...new Set([ursp[v.plagg] ||= v.tyg, ...M.tyger(), v.tyg])].map((q) => `<button class="${q === v.tyg ? 'pa' : ''}" data-do="saltyg" data-t="${q}" aria-label="${L(TYG[q].namn)}"><i data-t="${q}"></i></button>`).join('')}</div></div>` : ''}<div class="salknapp"><button class="kn ljus" data-do="salslump">${lil('stil')}<span>${L(['Surprise me', 'Överraska'])}</span></button>${knapp('rostin', n ? L(['Join the vote', 'Var med och rösta']) : L(['New vote tomorrow', 'Ny omröstning i morgon']), { k: n ? 'gron' : '', av: !n })}</div>`;
  for (const p of pl) fyll(e, p, hangande(l[p].plagg, l[p].tyg)); for (const q of $$('i[data-t]', e)) q.replaceChildren(bild(tygRuta(q.dataset.t)));
}
// ---------- spegeln: hy, frisyr och hårfärg ----------
function jagSida() {
  const j = M.A.jag, rad = (n, l, f) => `<h3 class="mellan">${n}</h3><div class="jagrad">${l.map(f).join('')}</div>`, farg = (q) => '#' + q.toString(16).padStart(6, '0'); h('jag');
  oppna('jag', L(['In the mirror', 'I spegeln']), `<div class="jagbild" data-b="jag"></div>${rad(L(['Skin', 'Hy']), HUD, (q, i) => `<button class="${j.hud === i ? 'pa' : ''}" data-do="jagval" data-v="hud" data-id="${i}" aria-label="${L(['Skin', 'Hy'])} ${i + 1}" style="background:${farg(q)}"></button>`)}${rad(L(['Hair colour', 'Hårfärg']), Object.entries(HAR), ([n, q], i) => `<button class="${j.harfarg === n ? 'pa' : ''}" data-do="jagval" data-v="harfarg" data-id="${n}" aria-label="${L(['Hair colour', 'Hårfärg'])} ${i + 1}" style="background:${farg(q)}"></button>`)}<h3 class="mellan">${L(['Hairstyle', 'Frisyr'])}</h3><div class="grid3">${STILAR.map((s, i) => `<button class="plats ${j.har === s ? 'pa' : ''}" data-do="jagval" data-v="har" data-id="${s}" aria-label="${L(['Hairstyle', 'Frisyr'])} ${i + 1}"><i data-b="h${i}"></i></button>`).join('')}</div>`,
    (s) => { fyll(s, 'jag', figur(jag(), { stor: 1, ogon: 'glad', mun: 'le' })); STILAR.forEach((q, i) => fyll(s, 'h' + i, porträtt({ ...jag(), har: q, hatt: null, id: 'v' + q + j.hud + j.harfarg }))); }, { fot: knapp('stang', L(['Done', 'Klar']), { k: 'stor gron' }) });
}
nar({ temat: () => { const te = M.rostTema(); lapp(L(TEMATIPS, L(KANSLA[te.k]), L(FARGER[te.farg])), 'k_' + te.k); }, provsal, salstang: stangSal, salrum: (d) => { me.vill = null; const x = +d.i * BR + BR / 2; if (Math.abs(x - me.x) > BR * 1.6) { me.x = x - Math.sign(x - me.x) * BR; cam = grans(me.x); } me.mal = [x, 62]; slide = 1.6; }, salplats: (d) => valjPlats(d.p), salav: () => { M.klaAv(valt); valt = null; M.spara(); fot(); tema(); tipset(); }, saltyg: (d) => { M.A.look[valt].tyg = d.t; me.glad = 0.5; M.spara(); const s = $('.tygrad', rot).scrollLeft; fot(); $('.tygrad', rot).scrollLeft = s; tema(); },
  salslump: () => { const te = M.rostTema(); M.A.look = slumpLook(Math.floor(Math.random() * 1e6), te, 0.12); valt = null; me.glad = 0.9; spelaLjud('stjarna'); M.A.sett.prova = Math.max(1, M.A.sett.prova || 0); M.spara(); fot(); tema(); tipset(); }, jagval: (d) => { M.A.jag[d.v] = d.v === 'hud' ? +d.id : d.id; M.spara(); jagSida(); }, rostin: () => { if (!M.rostKvar()) { lapp(L(['There is a new theme tomorrow.', 'Det kommer ett nytt tema i morgon.']), 'visning'); return; } if (!Object.keys(M.A.look).length) { lapp(L(['Put something on first.', 'Ta på dig något först.']), 'katalog'); return; } rosta(); } });

// ---------- omröstningen: fem par att välja mellan, sedan får man själv sina hjärtan ----------
// Med servern möter man andra spelares klädslar. Annars är det folk från Thimble Lane, och det står i så fall så.
const PAR = [[0, 1], [2, 3], [4, 0], [1, 2], [3, 4]]; let R0 = null;
async function hjarten() { if (!vanner.kod()) return; const s = await vanner.lookHjartan(); if (s > 0 && rot) lapp(L(['{0} players gave your outfit a heart!', '{0} spelare gav din klädsel ett hjärta!'], tal(s)), 'hjarta'); }
const giltig = (l) => { const ut = {}; for (const p of M.PLATSER) { const q = l?.[p]; if (q && PLATS[q.plagg] === p && TYG[q.tyg]) ut[p] = { plagg: q.plagg, tyg: q.tyg }; } return Object.keys(ut).length ? ut : null; };
async function rosta() {
  const te = M.rostTema(), n = M.idag() * 10 + te.nr, traff = Math.min(0.62, 0.2 + M.A.rost.antal * 0.025), deltar = []; h('rost_start', { nr: te.nr });
  if (vanner.kod()) { vanner.skickaLook({ dag: M.idag(), omg: te.nr, look: { jag: M.A.jag, delar: M.A.look } }); for (const q of (await vanner.looks(M.idag(), te.nr)) || []) { const l = giltig(q.look?.delar), j = q.look?.jag || {}; if (l && deltar.length < 5) deltar.push({ nr: q.nr, namn: rentNamn(q.namn), look: l, vem: { hud: HUD[j.hud] ? j.hud : 1, har: STILAR.includes(j.har) ? j.har : 'kort', harfarg: HAR[j.harfarg] ? j.harfarg : 'brun' } }); } }
  const riktiga = deltar.length; for (let i = 0; deltar.length < 5; i++) { const q = person(n * 37 + i * 101); deltar.push({ namn: q.namn, vem: q, look: slumpLook(n * 53 + i * 17, te, traff) }); } if (!rot) return;
  deltar.forEach((d, i) => { d.f = klaFigur(d.vem, d.look, 'r'); d.po = M.summa(M.lookPoang(Object.values(d.look), te, Math.floor(hash(n, i, 3) * 3))); d.hj = 0; });
  R0 = { te, deltar, riktiga, i: 0, n }; const e = el(`<section id="rost"><canvas id="rostc"></canvas><div class="rosttopp"><h2></h2><div class="onskerad">${temarad(te)}</div></div><div class="rostval"></div></section>`); document.body.append(e); spelaLjud('fest'); paret();
}
function scenen(f) { const e = $('#rost'), k = $('#rostc'), w = Math.ceil(innerWidth / 2), hh = Math.ceil(innerHeight / 2); k.width = w; k.height = hh; k.style.width = w * 2 + 'px'; k.style.height = hh * 2 + 'px'; const q = k.getContext('2d'), nr = (R0.varv = (R0.varv || 0) + 1), t0 = performance.now(); const kor = () => { if (!e.isConnected || R0.varv !== nr) return; const s = (performance.now() - t0) / 1000; q.drawImage(R.rostScen(w, hh, R0.i >= PAR.length), 0, 0); f(q, w, hh, s); requestAnimationFrame(kor); }; kor(); }
const stor = (q, f, x, y, p) => { const m = figur(f, { stor: 1, ...p }); q.drawImage(m, Math.round(x - m.width / 2), Math.round(y - 127)); };
function paret() {
  const [a, b] = PAR[R0.i].map((i) => R0.deltar[i]), e = $('#rost'); $('h2', e).textContent = L(['Which outfit fits best? {0}/5', 'Vilken klädsel passar bäst? {0}/5'], R0.i + 1); R0.vald = null;
  $('.rostval', e).innerHTML = [a, b].map((d, i) => `<button data-do="rostpa" data-i="${i}" aria-label="${L(['Vote for {0}', 'Rösta på {0}'], d.namn)}"><span class="kn ${i ? 'gul' : 'gron'}">${lil('hjarta')}<b>${d.namn}</b></span></button>`).join('');
  scenen((q, w, hh, s) => { const y = hh * 0.74 + 8; [a, b].forEach((d, i) => { const in0 = Math.min(1, s * 3), x = w / 2 + (i ? 1 : -1) * (w / 4 + (1 - in0) * w * 0.4), v = R0.vald === i; stor(q, d.f, x, y - (v ? Math.abs(Math.sin(s * 9)) * 6 : 0), { ogon: v ? 'glad' : Math.floor(s * 4 + i * 3) % 13 === 0 ? 'blink' : undefined, mun: v ? 'skratt' : 'le', upp: v ? [-1, 1] : undefined, steg: in0 < 1 ? Math.floor(s * 9) % 4 : 0, dir: 0 }); }); });
}
function rostpa(d) { if (R0.vald != null) return; R0.vald = +d.i; const q = R0.deltar[PAR[R0.i][R0.vald]]; q.hj += 4; if (q.nr && !q.gett) { q.gett = 1; vanner.hjarta(q.nr); } spelaLjud('stjarna'); const b = $$('.rostval button')[R0.vald], r = b.getBoundingClientRect(); for (let i = 0; i < 6; i++) { const e = el(`<img class="flyg" src="${$('img', b).src}" alt="">`); document.body.append(e); const x = r.x + r.width / 2 - 20 + (Math.random() - 0.5) * 90; e.animate([{ transform: `translate(${x}px,${r.y}px)`, opacity: 1 }, { transform: `translate(${x + (Math.random() - 0.5) * 50}px,${r.y - 260 - Math.random() * 120}px)`, opacity: 0 }], { duration: 900 + i * 80, easing: 'ease-out' }).onfinish = () => e.remove(); } setTimeout(() => { if (!$('#rost')) return; if (++R0.i < PAR.length) paret(); else minTur(); }, 850); }
function minTur() {
  const e = $('#rost'), n = R0.n, mina = M.summa(M.minaPoang()), jagR = { namn: L(['You', 'Du']), jag: 1, f: jag(), hj: mina * 3 + Math.round(hash(n, 77, 5) * 4) }; R0.deltar.forEach((d, i) => { d.hj += d.po * 3 + Math.round(hash(n, i, 9) * 4); }); const l = [...R0.deltar, jagR].sort((a, b) => b.hj - a.hj || (a.jag ? -1 : 1)), plats = l.indexOf(jagR), topp = jagR.hj; let visat = 0, klart = false;
  $('h2', e).textContent = L(['Now they vote for you!', 'Nu röstar de på dig!']); $('.rostval', e).innerHTML = '<div class="rostantal"></div>'; const u = M.rostKlar(plats); M.spara(); h('rost_klar', { plats: plats + 1, poang: mina });
  scenen((q, w, hh, s) => { const nu = Math.min(topp, Math.floor(Math.max(0, s - 0.4) * 14)); q.drawImage(R.podie(), Math.round(w / 2) - 35, Math.round(hh * 0.74)); stor(q, jagR.f, w / 2, hh * 0.74 + 8 - Math.abs(Math.sin(s * 7)) * 3, { ogon: 'glad', mun: 'skratt', upp: Math.floor(s * 2) % 2 ? [1] : [-1, 1] }); if (nu !== visat) { visat = nu; spelaLjud('mynt'); $('.rostantal', e).innerHTML = `${ik('hjarta')}<b>${nu}</b>`; }
    if (nu >= topp && !klart && s > 1.6) { klart = true; spelaLjud('fest'); $('.rosttopp', e).hidden = true; $('.rostval', e).innerHTML = `<div class="klarkort"><h3>${plats === 0 ? L(['You won the vote!', 'Du vann omröstningen!']) : L(['Place {0} of 6', 'Plats {0} av 6'], plats + 1)}</h3><div class="rostlista">${l.map((d, i) => `<div class="${d.jag ? 'jag' : ''}"><em>${i + 1}</em><i data-b="p${i}"></i><span>${d.namn}</span><b>${lil('hjarta')}${d.hj}</b></div>`).join('')}</div>${R0.riktiga ? '' : `<small>${L(['Today everyone here is from Thimble Lane.', 'I dag kommer alla deltagare från Thimble Lane.'])}</small>`}${plats > 2 ? `<small>${L(TEMATIPS, L(KANSLA[R0.te.k]), L(FARGER[R0.te.farg]))}</small>` : ''}<div class="lonrad">${u ? pengar(u.mynt) + (u.knappar ? guldk(u.knappar) : '') : ''}</div>${knapp('rostut', M.rostKvar() ? L(['Next theme', 'Nästa tema']) : L(['Lovely!', 'Härligt!']), { k: 'stor' })}</div>`; l.forEach((d, i) => fyll(e, 'p' + i, porträtt(d.f))); } });
}
nar({ rostpa, rostut: () => { $('#rost')?.remove(); R0 = null; if (!rot) return; valt = null; fot(); tema(); tipset(); } });
