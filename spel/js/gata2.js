// Ribbon Row: familjen, posten med frimärkena, gatufesten, den egna etiketten, husdjuret och mästarprovet.
import * as M from './atelje.js';
import * as B from './balans.js';
import { L } from './i18n.js';
import { AFFARER, PLAGG, TYG, FARGER, ORTER, DJURSORT, DJURNAMN, ETIKETT } from './data.js';
import { FAMILJ, lil, ik, knapp, fyll, nar, oppna, stang, visaRuta, lapp, pengar, guldk, stapel, ok, putsa } from './ui.js';
import { figur, kundTill, minDjur, BUD } from './figurer.js';
import { litet } from './sy.js';
import * as SY from './sy.js';
import * as R from './rum.js';
import { festplats } from './scener.js';
import { FUNK, efterSommen, last } from './sidor.js';
import { spelaLjud } from './ljud.js';
import { h } from './plattform.js';
const dagarKvar = () => 7 - (((M.idag() + 3) % 7) + 7) % 7, kvarText = () => `${lil('klocka')}${dagarKvar() === 1 ? L(['Last day today!', 'Sista dagen i dag!']) : L(['{0} days left', '{0} dagar kvar'], dagarKvar())}`;

// ---------- familjen ----------
function familj() {
  const s = M.familjen(); if (!s) return last('familj');
  oppna('familj', L(FUNK.familj[1]), `<p class="ing">${L(FUNK.familj[2])}</p><div class="familjen" data-b="folk"></div><p class="ing temarad">${L(['Everything in one colour:', 'Allt i samma färg:'])} <span class="onskan">${lil('f_' + s.farg)}<em>${L(FARGER[s.farg])}</em></span></p>${s.ais.map((ai, i) => `<div class="rad liten ${i === s.sydda && !s.klar ? 'kan' : ''}"><div class="bild" data-b="a${i}"></div><div><b class="namn">${i < s.sydda ? lil('bock') : ''}${L(AFFARER[ai].namn)}</b><small>${i < s.sydda ? L(['Sewn', 'Sytt']) : L(AFFARER[ai].sort)}</small></div></div>`).join('')}${s.klar ? `<p class="ing">${lil('bock')}${L(['Done for today!', 'Klart för i dag!'])}</p>` : `<p class="ing">${pengar(M.lon(B.FAMILJ.lon))} ${guldk(B.FAMILJ.knappar)}</p>`}`, (e) => {
    const c = document.createElement('canvas'); c.width = 132; c.height = 64; const g = c.getContext('2d'); s.ais.forEach((ai, i) => g.drawImage(figur(kundTill(ai, s.dag * 7 + i * 31), { ogon: i < s.sydda ? 'glad' : undefined }), 4 + i * 36, 2)); fyll(e, 'folk', c); s.ais.forEach((ai, i) => fyll(e, 'a' + i, R.affIkon(ai)));
  }, s.klar ? {} : { fot: knapp('familjsy', L(['Start sewing', 'Börja sy']), { k: 'gron stor', ik: 'nal' }) });
}
export function syFamilj() { const s = M.familjen(); if (!s || s.klar) return; const ai = s.ais[s.sydda], pl = M.plaggI(ai), tyg = M.tyger().find((t) => TYG[t].farg === s.farg); SY.borja({ grupp: s, ai, val: { plagg: pl[(s.dag + s.sydda * 3) % pl.length], tyg, garn: 'ingen' } }, (j) => { efterSommen(j); if (j && !j.ut.klar) syFamilj(); else if (j) h('familj_klar'); }); }

// ---------- posten och frimärksalbumet ----------
function post() {
  if (!M.oppet('post')) return last('post'); const n = M.frimarken(), k = M.A.kunder.find((q) => q.post != null);
  oppna('post', L(FUNK.post[1]), `<p class="ing">${L(FUNK.post[2])}</p>${k ? `<div class="rad kan"><div class="bild" data-b="bud"></div><div><b class="namn">${L(['A letter from {0}', 'Ett brev från {0}'], L(ORTER[k.post].namn))}</b><small>${L(AFFARER[k.ai].namn)}</small>${knapp('hus', L(['Go there', 'Gå dit']), { d: `data-i="${k.ai}"`, k: 'gron' })}</div></div>` : ''}<h3>${L(['Stamp album', 'Frimärksalbumet'])}</h3>${stapel(n / ORTER.length, L(['{0} of {1} stamps', '{0} av {1} frimärken'], n, ORTER.length))}${M.A.post.album ? '' : `<p class="ing temarad">${L(['A full album gives', 'Ett fullt album ger'])} ${guldk(B.POST.album)}</p>`}<div class="grid3">${ORTER.map((o) => { const har = M.A.post.n[o.id]; return `<div class="plats fri ${har ? '' : 'okand'}"><i data-b="${o.id}"></i><span>${har ? L(o.namn) : '?'}</span></div>`; }).join('')}</div>`, (e) => { if (k) fyll(e, 'bud', putsa(figur(BUD))); ORTER.forEach((o) => fyll(e, o.id, R.frimarke(o.id))); });
}

// ---------- gatufesten ----------
function fest() {
  const f = M.festen(); if (!f) return last('fest'); const n = M.lyktor(), klar = M.festVantar();
  oppna('fest', L(FUNK.fest[1]), `<p class="ing">${L(['Sew {0} garments in a shop to light its lantern. When every lantern is lit the whole row dances!', 'Sy {0} plagg i en affär så tänds dess lykta. När alla lyktor lyser dansar hela gränden!'], B.FEST.per)}</p><div class="festbild" data-b="fest"></div>${f.klar ? `<p class="ing">${lil('bock')}${L(['What a party! New lanterns on Monday.', 'Vilken fest! Nya lyktor på måndag.'])}</p>` : `<p class="ing temarad">${kvarText()} &nbsp;${pengar(M.lon(B.FEST.lon))} ${guldk(B.FEST.knappar)}</p>`}${f.ais.map((ai) => { const q = Math.min(B.FEST.per, f.n[ai] || 0); return `<div class="rad liten"><div class="bild" data-b="a${ai}"></div><div><b class="namn">${q >= B.FEST.per ? lil('fest') : ''}${L(AFFARER[ai].namn)}</b>${stapel(q / B.FEST.per, `${q}/${B.FEST.per}`, 'gron')}</div></div>`; }).join('')}`, (e) => { fyll(e, 'fest', festplats(n, f.ais.length)); f.ais.forEach((ai) => fyll(e, 'a' + ai, R.affIkon(ai))); }, klar ? { fot: knapp('festhamta', L(['Start the party!', 'Starta festen!']), { k: 'gron stor', ik: 'fest' }) } : {});
}

// ---------- den egna etiketten ----------
const FORST = { form: 'rund', farg: 'rosa', sym: 'nal' }, FORMN = { rund: ['Round', 'Rund'], skold: ['Shield', 'Sköld'], band: ['Ribbon', 'Band'], blomma: ['Flower', 'Blomma'] };
const hx = (f) => '#' + FAMILJ[f].toString(16).padStart(6, '0');
export const etiketten = (z = 1, m = M.A.marke) => (m ? R.minEtikett(m, hx(m.farg), z) : null);
function marke() {
  if (!M.oppet('marke')) return last('marke'); const m = M.A.marke || FORST, rad = (v, l, f) => `<div class="grid4">${l.map((x) => `<button class="plats ${m[v] === x ? 'pa' : ''}" data-do="markeval" data-v="${v}" data-id="${x}" aria-label="${f(x)}"><i data-b="${v}${x}"></i></button>`).join('')}</div>`;
  oppna('marke', L(FUNK.marke[1]), `<p class="ing">${L(FUNK.marke[2])}</p><div class="festbild" data-b="nu"></div><h3>${L(['Shape', 'Form'])}</h3>${rad('form', ETIKETT.form, (x) => L(FORMN[x]))}<h3>${L(['Colour', 'Färg'])}</h3>${rad('farg', ETIKETT.farg, (x) => L(FARGER[x]))}<h3>${L(['Picture', 'Bild'])}</h3>${rad('sym', ETIKETT.sym, (x) => `${L(['Picture', 'Bild'])} ${ETIKETT.sym.indexOf(x) + 1}`)}`, (e) => { fyll(e, 'nu', etiketten(3, m)); for (const v of ['form', 'farg', 'sym']) for (const x of ETIKETT[v]) fyll(e, v + x, etiketten(1, { ...m, [v]: x })); }, { fot: knapp('markeklar', L(['Sew it in', 'Sy i etiketten']), { k: 'gron stor', ik: 'nal' }) });
}

// ---------- husdjuret ----------
function husdjur() {
  if (!M.oppet('husdjur')) return last('husdjur'); const d = M.A.djur;
  if (!d) { oppna('husdjur', L(FUNK.husdjur[1]), `<p class="ing">${L(['Three little ones need a home. Who moves in with you?', 'Tre små behöver ett hem. Vem flyttar in hos dig?'])}</p>${Object.entries(DJURSORT).map(([s, n]) => `<div class="rad"><div class="bild" data-b="${s}"></div><div><b class="namn">${L(n)}</b>${knapp('djuradopt', L(['Take home', 'Ta med hem']), { d: `data-id="${s}"`, k: 'gron' })}</div></div>`).join('')}`, (e) => Object.keys(DJURSORT).forEach((s) => fyll(e, s, putsa(figur(minDjur({ sort: s, namn: '', klader: null })))))); return; }
  const ai = AFFARER.findIndex((a) => a.id === 'djur'), l = M.plaggI(ai).filter((p) => M.A.sytt[p]);
  oppna('husdjur', d.namn, `<div class="festbild djuret" data-b="d"></div><div class="tvaknapp">${knapp('djurnamn', L(['New name', 'Nytt namn']), { k: 'ljus' })}${knapp('djurbyt', L(['Another animal', 'Ett annat djur']), { k: 'ljus' })}</div><h3>${L(['Clothes', 'Kläder'])}</h3>${l.length ? `<div class="grid3">${l.map((p) => `<button class="plats ${d.klader?.plagg === p ? 'pa' : ''}" data-do="djurkla" data-p="${p}"><i data-b="${p}"></i><span class="nm">${L(PLAGG[p].namn)}</span></button>`).join('')}</div>` : `<p class="ing">${L(['Sew something in {0} and it fits here too.', 'Sy något i {0}, så passar det här också.'], L(AFFARER[ai].namn))}</p>`}`, (e) => { fyll(e, 'd', putsa(figur(minDjur(d), { stor: 1, ogon: 'glad', mun: 'skratt' }))); l.forEach((p) => fyll(e, p, litet(p, M.A.sytt[p].t))); });
}

// ---------- mästarprovet ----------
function master() {
  if (!M.oppet('master')) return last('master'); const l = M.affarer(), N = B.MASTER.antal;
  oppna('master', L(FUNK.master[1]), `<p class="ing">${L(FUNK.master[2])}</p>${stapel(M.mastare() / l.length, L(['Golden scissors: {0} of {1}', 'Guldsaxar: {0} av {1}'], M.mastare(), l.length))}<div class="grid2">${l.map((ai) => { const n = Math.min(N, M.A.master[ai] || 0); return `<button class="ruta2" data-do="hus" data-i="${ai}"><span data-b="h${ai}"></span><span>${L(AFFARER[ai].namn)}</span><small>${n >= N ? lil('master') : `${lil('stjarna')}${n}/${N}`}</small></button>`; }).join('')}</div>`, (e) => l.forEach((ai) => fyll(e, 'h' + ai, R.husBild(ai, true, 0, (M.A.master[ai] || 0) >= N))));
}

nar({
  familj, familjsy: () => { stang(); syFamilj(); }, post, fest, marke, husdjur, master,
  festhamta: () => { const u = M.hamtaFest(); if (!u) return; M.spara(); h('gatufest'); stang(); const n = M.festen().ais.length; visaRuta('gatufest', 9, `<h3>${L(['The whole row is dancing!', 'Hela gränden dansar!'])}</h3><div data-b="f"></div><div class="lonrad">${pengar(u.mynt)}${guldk(u.knappar)}</div>${ok()}`, { ljud: 'fest', efter: (e) => fyll(e, 'f', festplats(n, n, 1)) }); },
  markeval: (d) => { M.satMarke({ ...(M.A.marke || FORST), [d.v]: d.id }); spelaLjud('tyg'); marke(); }, markeklar: () => { if (!M.A.marke) M.satMarke(FORST); M.spara(); h('etikett'); spelaLjud('stjarna'); stang(); lapp(L(['Your label is sewn into every garment.', 'Din etikett sys in i varje plagg.']), 'marke'); },
  djuradopt: (d) => { if (!M.adoptera(d.id)) return; M.spara(); h('husdjur', { sort: d.id }); spelaLjud('fest'); husdjur(); }, djurnamn: () => { M.A.djur.namn = DJURNAMN[(DJURNAMN.indexOf(M.A.djur.namn) + 1) % DJURNAMN.length]; M.spara(); husdjur(); },
  djurbyt: () => { const l = Object.keys(DJURSORT); M.adoptera(l[(l.indexOf(M.A.djur.sort) + 1) % l.length]); M.spara(); spelaLjud('tyg'); husdjur(); }, djurkla: (d) => { M.klaDjur(M.A.djur.klader?.plagg === d.p ? null : d.p); M.spara(); spelaLjud('tyg'); husdjur(); },
});
// det som hände med plagget man just lämnade ut
export function handelser(u) {
  if (u.post) { const { o, ny, album } = u.post; h('brev', { ort: o.id }); visaRuta('post' + o.id, 8, () => `<small>${L(ORTER[o.nr].namn)}</small><h3>${ny ? L(['A new stamp!', 'Ett nytt frimärke!']) : L(['Thank you from {0}!', 'Tack från {0}!'], L(o.namn))}</h3><div data-b="m"></div>${album ? `<p>${L(['The stamp album is full!', 'Frimärksalbumet är fullt!'])}</p>` : ''}<div class="lonrad">${pengar(u.post.mynt)}${guldk(u.post.knappar)}</div>${ok()}`, { ljud: 'fest', efter: (e) => fyll(e, 'm', R.frimarke(o.id)) }); }
  if (u.master) { const { ai } = u.master; h('master', { affar: AFFARER[ai].id }); visaRuta('master' + ai, 8, () => `<small>${L(AFFARER[ai].namn)}</small><h3>${L(['Golden scissors over the door!', 'Guldsaxen över dörren!'])}</h3><div data-b="h"></div><div class="lonrad">${pengar(u.master.mynt)}${guldk(u.master.knappar)}</div>${ok()}`, { ljud: 'fest', efter: (e) => fyll(e, 'h', R.husBild(ai, true, 0, true)) }); }
}
