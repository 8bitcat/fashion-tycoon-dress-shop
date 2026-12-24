// Modehuset utan bilder, ljud och DOM: allt här går att köra i Node.
// Tiden kommer från Date.now() och slumpen från Math.random(), så att balansagenten kan byta ut dem.
import * as B from './balans.js';
import { AFFARER, PLAGG, TRADGARD, INREDNING, PERSONAL, MASKINER, TYG, TYG_START, TYG_PAKET, TYG_FARG, TYG_SET, GARNERING, KANSLA, FARGER, ONSKEMAL, SALLSKAP, BESTALLARE, TEMAN, VINST, STAMMISAR, STAMMIS, egetTyg, ORTER, DJURNAMN } from './data.js';

const FIL = 'fashiontycoon.spel', DYGN = 864e5;
export let A = null;                                  // ateljén = hela sparfilen
const oron = [];
export const lyssna = (f) => { oron.push(f); };
const ropa = (vad, d) => { for (const f of oron) f(vad, d); };
export const idag = (ms = Date.now()) => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DYGN); };
export const vecka = (dag = idag()) => Math.floor((dag + 3) / 7);   // nytt på måndagar
const tarning = (n) => { let t = Math.imul(n + 0x6d2b, 0x9e3779b1) >>> 0; t = Math.imul(t ^ (t >>> 13), 0xc2b2ae35) >>> 0; return ((t ^ (t >>> 16)) >>> 0) / 2 ** 32; };
const ur = (l, r = Math.random()) => l[Math.min(l.length - 1, Math.floor(r * l.length))];

// ---------- katalogen: alla köp i ordning, med pris ----------
export const KATALOG = (() => {
  const rader = [];
  AFFARER.forEach((aff, ai) => {
    const antal = { p: 1, i: 0, h: 0, m: 0 };   // det första mönstret ingår i affären
    for (const tecken of (aff.gata === 2 ? B.MONSTER2 : ai ? B.MONSTER : B.MONSTER_VIND).split(' ')) {
      const n = antal[tecken]++;
      const vad = tecken === 'a' ? aff.id : tecken === 'p' ? aff.plagg[n]?.[0] : tecken === 'i' ? INREDNING[aff.id][n]?.[0] : tecken === 'h' ? PERSONAL[aff.id][n]?.[0] : tecken === 'm' ? MASKINER[n]?.[0] : String(ai);
      if (!vad) throw new Error(`katalogen: ${aff.id} saknar ${tecken}${n}`);
      rader.push({ typ: tecken, vad, ai, n: Number.isNaN(n) ? 0 : n, id: `${tecken}:${'im'.includes(tecken) ? aff.id + '.' : ''}${vad}` });
    }
  });
  B.BORD_VID.forEach((plats, k) => rader.splice(plats, 0, { typ: 'b', vad: String(k + 2), ai: rader[plats].ai, n: k, id: `b:${k + 2}` }));
  let v = B.VARDE0;
  const n2 = rader.findIndex((r) => AFFARER[r.ai].gata === 2);
  rader.forEach((r, nr) => { r.nr = nr; r.pris = B.avrunda(v * B.MINUT * B.minuter(nr, nr >= n2 ? nr - n2 : null)); r.lyft = B.LYFT[r.typ]; v *= r.lyft; });
  return rader;
})();
const RAD = Object.fromEntries(KATALOG.map((r) => [r.id, r]));
export const GATA2 = KATALOG.findIndex((r) => AFFARER[r.ai].gata === 2);   // så många köp är Thimble Lane
export const gata2 = () => agerAffar(AFFARER.findIndex((a) => a.gata === 2));

export function nyAtelje() {
  return {
    v: 1, fodd: Date.now(), mynt: 0, knappar: B.KNAPP.start, har: {}, extra: {}, tyg: Object.fromEntries(TYG_START.map((t) => [t, 1])), affar: 0,
    bord: [null], bad: null, farsk: null, fardigt: 0, sytt: {}, guld: {}, uppslag: {}, fonster: {}, kunder: [], kundNr: 0, stjarnor: [0, 0, 0],
    gratisHopp: true, borta: Date.now(), pass: 0, dagar: { nr: 0, antal: 0 }, gava: { dag: 0, kort: 0 }, rusning: { dag: 0, kvar: 0, ai: 0 }, sallskap: { dag: 0, klar: 0 },
    visning: { nasta: 0, antal: 0, basta: 0 }, stil: { klassisk: 1 }, valdStil: {}, agt: {}, tx: [], erbj: { pass: 0, visat: {} }, sett: {}, guide: 0, guideKlar: false, namn: '', design: null, vanSalt: {}, ansikte: 0, jag: null, look: {}, rost: { dag: 0, n: 0, vunna: 0, antal: 0 },
    garderob: [], tema: { v: 0, n: [0, 0, 0], sett: [], h: [0, 0, 0], klar: 0 }, vunnet: {}, stam: {}, stamDag: { dag: 0, n: 0 }, eget: [],
    familj: { dag: 0, klar: 0 }, post: { dag: 0, n: {}, album: 0 }, fest: { v: 0, n: {}, ais: [], klar: 0 }, master: {}, marke: null, djur: null,
  };
}
export function ladda(L = globalThis.localStorage) {
  let d = null; try { d = JSON.parse(L?.getItem(FIL) || 'null'); } catch { d = null; }
  A = { ...nyAtelje(), ...(d?.v === 1 ? d : {}) }; A.eget.forEach(egetTyg); rakna(); return d?.v === 1;
}
export function spara(L = globalThis.localStorage) { try { L?.setItem(FIL, JSON.stringify(A)); return true; } catch { return false; } }
export function nollstall(fil) { A = fil || nyAtelje(); (A.eget || []).forEach(egetTyg); rakna(); }

// ---------- värdet och pengarna ----------
let varde = 1, antal = 0;
function rakna() { varde = B.VARDE0; antal = 0; for (const r of KATALOG) if (A.har[r.id]) { varde *= r.lyft; antal++; } }
export const vardet = () => varde;
export const kopta = () => antal;
export const allt = () => antal >= KATALOG.length;
export const lon = (min) => Math.max(1, B.avrunda(varde * B.MINUT * min));
export const perSek = () => (A.har['i:vind.stallning'] ? varde * B.HYLLA : 0);
function betala(n, var_ifran) { n = Math.max(0, Math.round(n)); A.mynt += n; ropa('mynt', { n, fran: var_ifran }); return n; }
function geKnappar(n, var_ifran) { if (n > 0) { A.knappar += n; ropa('knappar', { n, fran: var_ifran }); } return n; }
// det som inte går att använda än (vännerna innan servern har svarat en gång) visas inte alls
export const dolda = new Set();
export const oppet = (f) => antal >= B.OPPNAR[f] && !dolda.has(f);

// ---------- vad man äger ----------
export const agerPlagg = (id) => (PLAGG[id]?.i === 0 && agerAffar(PLAGG[id].ai)) || !!A.har['p:' + id] || (PLAGG[id]?.vinst ? !!A.vunnet[id] : !!PLAGG[id]?.set && !!A.agt.tradgard);
export const agerAffar = (ai) => ai === 0 || !!A.har['a:' + AFFARER[ai].id];
export const affarer = () => AFFARER.map((_, i) => i).filter(agerAffar);
export const plaggI = (ai) => [...AFFARER[ai].plagg.map((p) => p[0]), ...[...TRADGARD, ...VINST].filter((g) => g[3] === AFFARER[ai].id).map((g) => g[0])].filter(agerPlagg);
export const inredningI = (ai) => INREDNING[AFFARER[ai].id].map((x) => x[0]).filter((x) => A.har[`i:${AFFARER[ai].id}.${x}`]);
export const personalI = (ai) => PERSONAL[AFFARER[ai].id].map((x) => x[0]).filter((x) => A.har['h:' + x]);
export const maskinI = (ai) => MASKINER.filter((m) => A.har[`m:${AFFARER[ai].id}.${m[0]}`]).length;
export const tyger = () => Object.keys(A.tyg);
export const antalBord = () => 1 + (A.har['b:2'] ? 1 : 0) + (A.har['b:3'] ? 1 : 0) + (A.agt.bord || A.agt.modehus ? 1 : 0);

// ---------- köpa ur katalogen ----------
export const tillSalu = () => { const ut = []; for (const r of KATALOG) { if (!A.har[r.id]) ut.push(r); if (ut.length >= B.FONSTER) break; } return ut; };
export function kopSak(id) {
  const r = tillSalu().find((x) => x.id === id);
  if (!r) return { ok: false, varfor: 'last' };
  if (r.typ !== 'a' && !agerAffar(r.ai)) return { ok: false, varfor: 'affar', ai: r.ai };
  if (A.mynt < r.pris) return { ok: false, varfor: 'mynt', saknas: Math.ceil(r.pris - A.mynt) };
  const fore = Object.keys(B.OPPNAR).filter(oppet);
  A.mynt -= r.pris; A.har[id] = 1; antal++; varde *= r.lyft;
  if (r.typ === 't') for (const t of TYG_PAKET.slice(r.ai * 2, r.ai * 2 + 2)) A.tyg[t] = 1;
  ropa('kopt', r);
  if (r.typ === 'a') ropa('affar', { ai: r.ai, mynt: betala(lon(B.LON.affar), 'affar'), knappar: geKnappar(B.KNAPP.affar, 'affar') });
  for (const f of Object.keys(B.OPPNAR)) if (oppet(f) && !fore.includes(f)) ropa('oppnat', f);
  if (antal === GATA2) ropa('gata', 2); if (allt()) ropa('allt', {});
  return { ok: true, r };
}
// nästa stora mål: nästa affär, eller det som fattas när alla är öppna
export function nastaMal() {
  const a = KATALOG.find((r) => r.typ === 'a' && !A.har[r.id]);
  if (a) { const start = KATALOG.findIndex((r) => r.ai === a.ai - 1), kvar = KATALOG.slice(0, a.nr).filter((r) => !A.har[r.id]).length; return { typ: 'affar', ai: a.ai, nu: a.nr - start - kvar, av: a.nr - start }; }
  if (!allt()) return { typ: 'katalog', nu: antal, av: KATALOG.length };
  return { typ: 'guld', nu: Object.keys(A.guld).length, av: Object.keys(PLAGG).length - 4 };
}

// ---------- kunderna ----------
const GARN = Object.keys(GARNERING).slice(1);
export function trenden(v = vecka()) { return { farg: Object.keys(FARGER)[Math.floor(tarning(v * 31) * 8)], k: Object.keys(KANSLA)[Math.floor(tarning(v * 47 + 5) * 6)] }; }
// alla önskemål går att uppfylla med det man äger, och samma önskemål kommer inte två gånger i rad
let sistOnskan = '';
function onskan(ai, egna, mina, t) {
  const ks = new Set(egna.flatMap((p) => PLAGG[p].k)), par = [], sedd = new Set(); for (const x of mina) for (const k of new Set([...ks, TYG[x].k])) { const n = k + TYG[x].farg; if (!sedd.has(n)) { sedd.add(n); par.push({ k, farg: TYG[x].farg, n }); } }
  const upptagna = new Set([sistOnskan, ...A.kunder.filter((q) => q.ai === ai).map((q) => q.k + q.farg)]), fria = par.filter((q) => !upptagna.has(q.n)), bas = fria.length ? fria : par, traff = t ? bas.filter((q) => q.k === t.k || q.farg === t.farg) : [], v = ur(traff.length ? traff : bas); sistOnskan = v.n; return v;
}
export function nyKund(ai = A.affar) {
  const nr = ++A.kundNr, egna = plaggI(ai), mina = tyger(), t = oppet('trend') ? trenden() : null;
  if (nr > 3 && oppet('lagning') && Math.random() < 0.16) return { nr, ai, lagning: ur(egna), tyg: ur(mina), min: Math.floor(Math.random() * 1e6) };
  const po = nr > 3 && nastaBrev(egna, mina, ai); if (po) return { nr, ai, min: 0, ...po };
  const st = AFFARER[ai].gata !== 2 && nastaStammis(); if (st) { const { k, farg } = onskan(ai, egna, mina, null); return { nr, ai, stam: st.id, del: A.stam[st.id]?.del || 0, k, farg, garn: oppet('garnering') ? ur(GARN) : null, min: 0 }; }
  const foljer = t && Math.random() < 0.4, { k, farg } = onskan(ai, egna, mina, foljer ? t : null), vem = { barn: 'barn', djur: 'djur' }[AFFARER[ai].id] || 'vuxen', alla = ONSKEMAL.map((_, i) => i).filter((i) => ONSKEMAL[i].k === k && ONSKEMAL[i].vem === vem), q = alla.filter((i) => !A.kunder.some((x) => x.on === i));
  return { nr, ai, on: ur(q.length ? q : alla), k, farg, garn: oppet('garnering') ? ur(GARN) : null, trend: !!foljer, min: Math.floor(Math.random() * 1e6) };
}
// ---------- stamkunderna ----------
export const stamOppen = (s) => oppet('stammis') && affarer().length > Math.floor(s.nr * 0.8);   // två i början, sedan fler för varje ny affär
function nastaStammis() {
  if (!oppet('stammis')) return null; const d = idag(); if (A.stamDag.dag !== d) A.stamDag = { dag: d, n: 0 }; if (A.stamDag.n >= B.STAM.perDag || A.kunder.some((k) => k.stam) || Math.random() > B.STAM.chans) return null;
  const l = STAMMISAR.filter((s) => stamOppen(s) && (A.stam[s.id]?.del || 0) < 3 && d - (A.stam[s.id]?.dag ?? -99) >= B.STAM.mellan); if (!l.length) return null;
  return l.sort((a, b) => (A.stam[a.id]?.dag ?? 1e9) - (A.stam[b.id]?.dag ?? 1e9) || a.nr - b.nr)[0];   // den som väntat längst fortsätter sin berättelse först
}
function stamKlar(kund, val) { const s = A.stam[kund.stam] ||= { del: 0, dag: 0, foto: [] }; s.foto[s.del] = [val.plagg, val.tyg, val.garn || 'ingen']; s.del++; s.dag = idag(); A.stamDag.n++; return { id: kund.stam, del: s.del, knappar: geKnappar(s.del === 3 ? B.STAM.sista : B.STAM.knappar, 'stammis') }; }

// ---------- Ribbon Row ----------
// brevet: en ort i taget, i tur och ordning. Postbudet står i kön med önskemålet
function nastaBrev(egna, mina, ai) {
  if (!oppet('post') || A.post.dag === idag() || A.kunder.some((k) => k.post != null)) return null; if (Math.random() > 0.5) return null;
  const minst = Math.min(...ORTER.map((o) => A.post.n[o.id] || 0)), o = ORTER.find((x) => (A.post.n[x.id] || 0) === minst), b = onskan(ai, egna, mina, { k: o.k }); return { post: o.nr, k: b.k, farg: b.farg, garn: oppet('garnering') ? ur(GARN) : null };
}
export const frimarken = () => ORTER.filter((o) => A.post.n[o.id]).length;
function postKlar(nr) { const o = ORTER[nr], ny = !A.post.n[o.id]; A.post.dag = idag(); A.post.n[o.id] = (A.post.n[o.id] || 0) + 1; const ut = { o, ny, knappar: geKnappar(B.POST.knappar, 'post'), mynt: betala(lon(B.POST.lon), 'post') }; if (!A.post.album && frimarken() === ORTER.length) { A.post.album = 1; ut.album = true; ut.knappar += geKnappar(B.POST.album, 'post'); } return ut; }
// familjen: en vuxen, ett barn och en tredje sak från gränden, allt i samma färg
export function familjen() {
  if (!oppet('familj')) return null; const d = idag(); if (A.familj.dag !== d) { const g = affarer().filter((i) => AFFARER[i].gata !== 2 && i), nya = affarer().filter((i) => AFFARER[i].gata === 2), m = tyger(), barn = nya[0]; A.familj = { familj: 1, dag: d, klar: 0, sydda: 0, ais: [g[Math.floor(tarning(d * 23) * g.length)], barn, nya.length > 1 ? nya[1 + Math.floor(tarning(d * 29) * (nya.length - 1))] : g[Math.floor(tarning(d * 31) * g.length)]], farg: TYG[m[Math.floor(tarning(d * 37) * m.length)]].farg }; }
  return A.familj;
}
export function syFamilj(val, kvalitet) {
  const s = familjen(); if (!s || s.klar) return null; if (PLAGG[val.plagg].ai !== s.ais[s.sydda] || TYG[val.tyg].farg !== s.farg) return { ok: false };
  const ut = { ok: true, knappar: 0, stj: stjarnorAv(kvalitet) }; s.sydda++; s.stj = (s.stj || 0) + ut.stj; bokforPlagg(val, ut.stj, ut); festRakna(val); ut.n = s.sydda;
  if (s.sydda >= 3) { s.klar = 1; ut.klar = true; ut.mynt = betala(lon(B.FAMILJ.lon * (0.7 + 0.1 * (s.stj / 3))), 'familj'); ut.knappar += geKnappar(B.FAMILJ.knappar, 'familj'); }
  ropa('familj', ut); return ut;
}
// gatufesten: varje vecka tänds en lykta per affär på gränden när man har sytt tre plagg där
export function festen() { if (!oppet('fest')) return null; const v = vecka(); if (A.fest.v !== v) A.fest = { v, n: {}, ais: affarer().filter((i) => AFFARER[i].gata === 2), klar: 0 }; return A.fest; }
export const lyktor = () => { const f = festen(); return f ? f.ais.filter((i) => (f.n[i] || 0) >= B.FEST.per).length : 0; };
export const festVantar = () => { const f = festen(); return !!f && !f.klar && lyktor() === f.ais.length; };
function festRakna(val) { const f = festen(), ai = PLAGG[val.plagg].ai; if (!f || !f.ais.includes(ai) || (f.n[ai] || 0) >= B.FEST.per) return; f.n[ai] = (f.n[ai] || 0) + 1; if (f.n[ai] === B.FEST.per) ropa('lykta', { ai, alla: festVantar() }); }
export function hamtaFest() { if (!festVantar()) return null; A.fest.klar = 1; const ut = { mynt: betala(lon(B.FEST.lon), 'fest'), knappar: geKnappar(B.FEST.knappar, 'fest') }; ropa('fest', ut); return ut; }
// mästarprovet: fem plagg i en affär med tre stjärnor och alla önskemål uppfyllda ger en guldsax över dörren
function masterRakna(ai, stj, hj) { if (!oppet('master') || stj < 3 || hj.antal < hj.max || (A.master[ai] || 0) >= B.MASTER.antal) return null; A.master[ai] = (A.master[ai] || 0) + 1; if (A.master[ai] < B.MASTER.antal) return null; return { ai, mynt: betala(lon(B.MASTER.lon), 'master'), knappar: geKnappar(B.MASTER.knappar, 'master') }; }
export const mastare = () => affarer().filter((i) => (A.master[i] || 0) >= B.MASTER.antal).length;
// husdjuret och etiketten: bara utseende
export function adoptera(sort) { if (!oppet('husdjur')) return false; A.djur = { sort, namn: A.djur?.namn || ur(DJURNAMN), klader: A.djur?.klader || null }; ropa('adopterat', sort); return true; }
export function klaDjur(plagg) { if (!A.djur) return false; const s = plagg && A.sytt[plagg]; A.djur.klader = s ? { plagg, tyg: s.t, garn: s.g } : null; return true; }
export const satMarke = (m) => { if (!oppet('marke')) return false; A.marke = { ...m }; return true; };

// ---------- veckans tema ----------
export function temat() { if (!oppet('tema')) return null; const v = vecka(); if (A.tema.v !== v) A.tema = { v, n: [0, 0, 0], sett: [], h: [0, 0, 0], klar: 0 }; return TEMAN[((v % TEMAN.length) + TEMAN.length) % TEMAN.length]; }
export const temaMal = (t) => [B.TEMA.passar, B.TEMA.stjarnor, t.antal];
export const passarTemat = (t, val) => t.farg.includes(TYG[val.tyg].farg) || TYG[val.tyg].k === t.k || PLAGG[val.plagg].k.includes(t.k);
export const temaVantar = () => { const t = temat(); return !!t && temaMal(t).some((m, i) => A.tema.n[i] >= m && !A.tema.h[i]); };
function temaRakna(val, stj, hj) {
  const t = temat(); if (!t) return; const T = A.tema, mal = temaMal(t), fore = temaVantar(); if (passarTemat(t, val)) { T.n[0] = Math.min(mal[0], T.n[0] + 1); if (stj === 3) T.n[1] = Math.min(mal[1], T.n[1] + 1); }
  if (t.tredje === 'hjartan') { if (hj && hj.antal === hj.max) T.n[2] = Math.min(mal[2], T.n[2] + 1); } else { const x = t.tredje === 'farger' ? TYG[val.tyg].farg : PLAGG[val.plagg].affar; if (!T.sett.includes(x)) T.sett.push(x); T.n[2] = Math.min(mal[2], T.sett.length); }
  if (!fore && temaVantar()) ropa('temauppdrag', t);
}
export function hamtaTema(i) {
  const t = temat(); if (!t || A.tema.h[i] || A.tema.n[i] < temaMal(t)[i]) return null; A.tema.h[i] = 1; const ut = { t, i, mynt: betala(lon(B.TEMA.lon), 'tema'), knappar: geKnappar(B.TEMA.knappar, 'tema') };
  if (A.tema.h.every(Boolean) && !A.tema.klar) { A.tema.klar = 1; if (A.vunnet[t.vinst]) ut.knappar += geKnappar(B.TEMA.dubblett, 'tema'); else { A.vunnet[t.vinst] = 1; ut.vinst = t.vinst; } } ropa('tema', ut); return ut;
}

// ---------- egna tygmönster och sparade klädslar ----------
export const egetPris = (i) => (A.eget[i] ? 0 : B.EGET[i]);
export function sparaEget(i, { px, pal, k }) {
  if (!oppet('eget') || i > A.eget.length || i > 2) return { ok: false }; const p = egetPris(i); if (A.knappar < p) return { ok: false, varfor: 'knappar', saknas: p - A.knappar };
  A.knappar -= p; const forr = A.eget[i]?.id, id = `eget${i}_${Date.now().toString(36)}`, e = { id, px: [...px], pal: [...pal], k }; if (forr) { const s = JSON.parse(JSON.stringify(A).replaceAll(`"${forr}"`, `"${id}"`)); for (const n of Object.keys(A)) A[n] = s[n]; delete TYG[forr]; }
  A.eget[i] = e; A.tyg[id] = 1; egetTyg(e, i); ropa('eget', { id, p }); return { ok: true, id, p, nytt: !forr };
}
const lika = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
export const garderobHar = () => A.garderob.some((q) => lika(q, A.look));
export function sparaLook() { if (!Object.keys(A.look).length || garderobHar() || A.garderob.length >= B.GARDEROB) return false; A.garderob.unshift(JSON.parse(JSON.stringify(A.look))); return true; }
export function taLook(i) { const l = A.garderob[i]; if (!l) return false; A.look = Object.fromEntries(Object.entries(JSON.parse(JSON.stringify(l))).filter(([, q]) => PLAGG[q.plagg] && TYG[q.tyg])); return true; }
export const slangLook = (i) => A.garderob.splice(i, 1).length > 0;

export function fyllKo(max = 3) { let nya = 0; while (A.kunder.filter((k) => k.ai === A.affar).length < max && nya < max) { A.kunder.push(nyKund()); nya++; } if (A.kunder.length > 12) A.kunder = A.kunder.filter((k) => k.ai === A.affar).slice(0, max); return nya; }
export const kon = () => A.kunder.filter((k) => k.ai === A.affar);
// hjärtan: rätt färg, rätt känsla och (när garneringen har öppnat) rätt garnering
export function hjartan(kund, val) {
  const p = PLAGG[val.plagg], t = TYG[val.tyg], ut = { farg: !!t && t.farg === kund.farg, k: !!p && !!t && (p.k.includes(kund.k) || t.k === kund.k) };
  if (kund.garn) ut.garn = val.garn === kund.garn;
  return { ...ut, antal: Object.values(ut).filter(Boolean).length, max: kund.garn ? 3 : 2 };
}
export const stjarnorAv = (q) => (q >= B.KVALITET.tre ? 3 : q >= B.KVALITET.tva ? 2 : 1);
export const foljerTrend = (val) => { if (!oppet('trend')) return false; const t = trenden(); return TYG[val.tyg].farg === t.farg || PLAGG[val.plagg].k.includes(t.k); };

function bokforPlagg(val, stj, ut) {
  const s = (A.sytt[val.plagg] ||= { n: 0, b: 0, f: {} }); s.n++; s.b = Math.max(s.b, stj); s.t = val.tyg; s.g = val.garn || 'ingen'; A.fardigt++; s.d = A.fardigt;
  if (s.n === 1) { ut.nytt = true; ut.knappar += geKnappar(B.KNAPP.nyttPlagg, 'plagg'); }
  if (stj === 3) s.f[TYG[val.tyg].farg] = 1;
  if (Object.keys(s.f).length >= 3 && !A.guld[val.plagg]) { A.guld[val.plagg] = 1; ut.guld = true; ut.knappar += geKnappar(B.KNAPP.guldetikett, 'guld'); }
}
// ett färdigt handsytt plagg: kvalitet 0–1 från klippningen och sömmen, passform = provrummet lyckades
export function levereraPlagg(kundNr, val, kvalitet, passform = false) {
  const i = A.kunder.findIndex((k) => k.nr === kundNr); if (i < 0 || !agerPlagg(val.plagg) || !A.tyg[val.tyg]) return null;
  const kund = A.kunder[i], h = hjartan(kund, val), stj = stjarnorAv(kvalitet), T = B.TILLAGG, ut = { kund, val, hjartan: h, stj, knappar: 0, tillagg: {} };
  let f = (B.PASSA.bas + B.PASSA.hjartan * (h.antal / h.max)) * B.STJARNA[stj - 1], plus = 0;
  const lagg = (namn, ok) => { if (ok) { plus += T[namn]; ut.tillagg[namn] = T[namn]; } };
  lagg('trend', foljerTrend(val)); lagg('provrum', passform && oppet('provrum')); lagg('rusning', rusningHar(kund.ai)); lagg('fonster', oppet('fonster') && A.fonster[kund.ai] === val.plagg);
  lagg('oga', !!(A.agt.oga || A.agt.modehus)); lagg('farsk', A.farsk?.tyg === val.tyg && A.farsk.kvar > 0);
  if (ut.tillagg.rusning) A.rusning.kvar--;
  if (ut.tillagg.farsk && --A.farsk.kvar <= 0) A.farsk = null;
  A.kunder.splice(i, 1); A.stjarnor[stj - 1]++;
  ut.mynt = betala(!A.guideKlar && A.fardigt === 0 ? B.FORSTA_LON : B.HAND * varde * f * (1 + plus), 'plagg');
  bokforPlagg(val, stj, ut); temaRakna(val, stj, h); festRakna(val); if (kund.stam) ut.stam = stamKlar(kund, val); if (kund.post != null) ut.post = postKlar(kund.post); const ma = masterRakna(kund.ai, stj, h); if (ma) ut.master = ma; ropa('plagg', ut); return ut;
}
export function levereraLagning(kundNr, kvalitet) {
  const i = A.kunder.findIndex((k) => k.nr === kundNr && k.lagning); if (i < 0) return null;
  const kund = A.kunder.splice(i, 1)[0], stj = stjarnorAv(kvalitet), ut = { kund, stj, lagning: true, knappar: 0, mynt: betala(B.HAND * varde * B.LAGNING * 1.25 * B.STJARNA[stj - 1], 'lagning') };
  ropa('lagat', ut); return ut;
}

// ---------- syborden ----------
export const ledigtBord = () => { while (A.bord.length < antalBord()) A.bord.push(null); return A.bord.findIndex((b) => !b); };
export function startaBord(plagg, tyg, tidId) {
  const i = ledigtBord(), t = B.TIDER.find((x) => x.id === tidId);
  if (!oppet('bord')) return { ok: false, varfor: 'last' }; if (i < 0) return { ok: false, varfor: 'bord' };
  if (!t || !A.sytt[plagg] || !A.tyg[tyg]) return { ok: false, varfor: 'plagg' };
  A.bord[i] = { plagg, tyg, tid: t.id, start: Date.now(), klar: Date.now() + t.sek * 1000, till: Math.floor(Math.random() * BESTALLARE.length) }; ropa('bord', { i, b: A.bord[i] }); return { ok: true, i };
}
export const kvar = (x) => (x ? Math.max(0, (x.klar - Date.now()) / 1000) : 0);
export const bordLon = (b) => { const t = B.TIDER.find((x) => x.id === b.tid); return lon(t.lon * (0.7 + 0.15 * (A.sytt[b.plagg]?.b || 1)) * (foljerTrend(b) ? 1 + B.TILLAGG.trend / 2 : 1)); };
export function hamtaBord(i) { const b = A.bord[i]; if (!b || kvar(b) > 0) return null; A.bord[i] = null; const ut = { i, b, mynt: betala(bordLon(b), 'bord') }; ropa('hamtat', ut); return ut; }
// priset för att hoppa över väntan följer trappan i B.TIDER, mellan stegen rakt på en log-skala
export function hoppPris(sek) {
  if (sek <= 0) return 0; const st = B.TIDER.filter((t) => t.hopp); if (sek <= st[0].sek) return Math.max(1, Math.ceil(st[0].hopp * sek / st[0].sek));
  const i = st.findIndex((t) => sek <= t.sek); if (i < 0) return st.at(-1).hopp; const a = st[i - 1], b = st[i], q = Math.log(sek / a.sek) / Math.log(b.sek / a.sek); return Math.ceil(a.hopp * (b.hopp / a.hopp) ** q);
}
const kvickt = (x) => x.tid === 'kvick';
export const hoppKostar = (x) => (!x || kvar(x) <= 0 ? 0 : kvickt(x) ? null : A.gratisHopp ? 0 : hoppPris(kvar(x)));
export function hoppa(vad) {
  const x = vad === 'bad' ? A.bad : A.bord[vad]; if (!x || kvar(x) <= 0) return { ok: false }; const p = hoppKostar(x);
  if (p === null) return { ok: false, varfor: 'kvick' }; if (A.knappar < p) return { ok: false, varfor: 'knappar', saknas: p - A.knappar };
  if (p === 0) A.gratisHopp = false; A.knappar -= p; x.klar = Date.now(); ropa('hoppat', { vad, p }); return { ok: true, p };
}

// ---------- färgeriet ----------
export const attFarga = () => TYG_FARG.filter((t) => !A.tyg[t] && A.bad?.tyg !== t);
export const badTid = (tyg) => { const i = TYG_FARG.indexOf(tyg); return B.FARGTID[Math.min(B.FARGTID.length - 1, Math.floor(i / 3))]; };
export const badPris = () => lon(B.FARGBAD);
export function startaBad(tyg) {
  if (!oppet('fargeri')) return { ok: false, varfor: 'last' }; if (A.bad) return { ok: false, varfor: 'bad' }; if (!attFarga().slice(0, 3).includes(tyg)) return { ok: false, varfor: 'last' };
  const p = badPris(); if (A.mynt < p) return { ok: false, varfor: 'mynt', saknas: Math.ceil(p - A.mynt) };
  A.mynt -= p; A.bad = { tyg, start: Date.now(), klar: Date.now() + badTid(tyg) * 1000, tid: 'bad' }; ropa('bad', A.bad); return { ok: true };
}
export function hamtaBad() { if (!A.bad || kvar(A.bad) > 0) return null; const tyg = A.bad.tyg; A.bad = null; A.tyg[tyg] = 1; A.farsk = { tyg, kvar: B.FARSKA_PLAGG }; ropa('fargat', { tyg }); return tyg; }

// ---------- modeboken ----------
export const syttI = (ai) => AFFARER[ai].plagg.filter((p) => A.sytt[p[0]]).length;
export const uppslagKlart = (ai) => syttI(ai) === AFFARER[ai].plagg.length && !A.uppslag[ai];
export function hamtaUppslag(ai) { if (!uppslagKlart(ai)) return null; A.uppslag[ai] = 1; const ut = { ai, mynt: betala(lon(B.LON.uppslag), 'uppslag'), knappar: geKnappar(B.KNAPP.uppslag, 'uppslag') }; ropa('uppslag', ut); return ut; }

// ---------- skyltfönstret, rusningen, gåvan, sällskapet och modevisningen ----------
export function skylta(ai, plagg) { if (!oppet('fonster') || !A.sytt[plagg]) return false; A.fonster[ai] = plagg; ropa('skyltat', { ai, plagg }); return true; }
export function dagensRusning() {
  if (!oppet('rusning')) return null; const d = idag();
  if (A.rusning.dag !== d) { const l = affarer(); A.rusning = { dag: d, kvar: B.RUSNING_KUNDER, ai: l[Math.floor(tarning(d * 7) * l.length)] }; }
  return A.rusning;
}
export const rusningHar = (ai) => { const r = dagensRusning(); return !!r && r.kvar > 0 && r.ai === ai; };
export const gavaVantar = () => A.gava.dag !== idag();
export function oppnaGava() { if (!gavaVantar()) return null; const kort = A.gava.kort % 7; A.gava = { dag: idag(), kort: A.gava.kort + 1 }; const ut = { kort, mynt: betala(lon(B.LON.gava[kort]), 'gava'), knappar: geKnappar(B.KNAPP.gava[kort], 'gava') }; ropa('gava', ut); return ut; }
// sällskapet: tre plagg i rad i samma tyg, ett sällskap om dagen
export function sallskapet() {
  if (!oppet('sallskap')) return null; const d = idag(); if (A.sallskap.dag !== d) { const l = affarer(), m = tyger(); A.sallskap = { dag: d, klar: 0, vem: d % SALLSKAP.length, ai: l[Math.floor(tarning(d * 13) * l.length)], farg: TYG[m[Math.floor(tarning(d * 17) * m.length)]].farg, sydda: 0 }; }
  return A.sallskap;
}
export function sySallskap(val, kvalitet) {
  const s = sallskapet(); if (!s || s.klar) return null; if (PLAGG[val.plagg].ai !== s.ai || TYG[val.tyg].farg !== s.farg) return { ok: false };
  const ut = { ok: true, knappar: 0, stj: stjarnorAv(kvalitet) }; s.sydda++; s.stj = (s.stj || 0) + ut.stj; bokforPlagg(val, ut.stj, ut); ut.n = s.sydda;
  if (s.sydda >= 3) { s.klar = 1; ut.klar = true; ut.mynt = betala(lon(B.LON.sallskap * (0.7 + 0.1 * (s.stj / 3))), 'sallskap'); ut.knappar += geKnappar(B.KNAPP.sallskap, 'sallskap'); }
  ropa('sallskap', ut); return ut;
}
// modevisningen: tre plagg på catwalken. Trend, stjärnor och variation ger poäng (högst tio)
export const visningVantar = () => oppet('visning') && idag() >= A.visning.nasta && Object.keys(A.sytt).length >= 3;
export function visningPoang(val) {
  const p = val.map((v) => PLAGG[v.plagg]), tr = val.filter((v) => { const t = trenden(); return TYG[v.tyg].farg === t.farg || PLAGG[v.plagg].k.includes(t.k); }).length;
  return { trend: tr, stj: val.filter((v) => A.sytt[v.plagg]?.b === 3).length, olika: new Set(p.map((x) => x.affar)).size, farger: new Set(val.map((v) => TYG[v.tyg].farg)).size === 3 ? 1 : 0 };
}
export function visning(val) {
  if (!visningVantar() || val.length !== 3 || new Set(val.map((v) => v.plagg)).size !== 3 || val.some((v) => !A.sytt[v.plagg])) return null;
  const d = visningPoang(val), poang = d.trend + d.stj + d.olika + d.farger, plats = poang >= 9 ? 2 : poang >= 6 ? 1 : 0;
  A.visning = { nasta: idag() + B.VISNING_DAGAR, antal: A.visning.antal + 1, basta: Math.max(A.visning.basta, poang) };
  const ut = { ...d, poang, plats, mynt: betala(lon(B.LON.visning[plats]), 'visning'), knappar: geKnappar(B.KNAPP.visning[plats], 'visning') }; ropa('visning', ut); return ut;
}

// ---------- Provsalen: klä sin egen figur ur alla plagg, och omröstningen med dagens tema ----------
// var på kroppen plagget sitter. hel = klänning eller dräkt, tar platsen för både upp och ner
export const PLATSER = ['hatt', 'upp', 'hel', 'ner', 'ytter', 'extra', 'sko', 'smycke', 'vaska'];
export function klaPa(plats, val) { const l = A.look; if (plats === 'hel') { delete l.upp; delete l.ner; } if (plats === 'upp' || plats === 'ner') delete l.hel; l[plats] = val; ropa('klatt', { plats, val }); }
export const klaAv = (plats) => { delete A.look[plats]; };
const DELAR = () => PLATSER.map((p) => A.look[p]).filter(Boolean);
export const rostKvar = () => (!oppet('provsal') ? 0 : A.rost.dag === idag() ? Math.max(0, B.ROST_PER_DAG - A.rost.n) : B.ROST_PER_DAG);
const FORSTA_TEMA = [{ farg: 'lila', k: 'mysig' }, { farg: 'bla', k: 'luft' }, { farg: 'rosa', k: 'sot' }, { farg: 'gul', k: 'glad' }];
export function rostTema(n = A.rost.dag === idag() ? A.rost.n : 0, d = idag()) { if (!A.rost.antal && !n) return { ...FORSTA_TEMA[d % FORSTA_TEMA.length], nr: 0 };   // den första omröstningen: ett tema man redan har kläder till
  const s = d * 11 + n * 5; return { farg: Object.keys(FARGER)[Math.floor(tarning(s * 3 + 1) * 8)], k: Object.keys(KANSLA)[Math.floor(tarning(s * 7 + 2) * 6)], nr: n }; }
// poängen för en klädsel: känslan, färgen, hur mycket man har på sig och det man har sytt själv. Högst tio.
export function lookPoang(delar, t, egna = 0) { const k = delar.filter((d) => PLAGG[d.plagg].k.includes(t.k) || TYG[d.tyg].k === t.k).length, f = delar.filter((d) => TYG[d.tyg].farg === t.farg).length; return { k: Math.min(3, k), farg: Math.min(3, f), hel: delar.length >= 4 ? 2 : delar.length >= 3 ? 1 : 0, egna: Math.min(2, egna) }; }
export const minaPoang = () => lookPoang(DELAR(), rostTema(), DELAR().filter((d) => A.sytt[d.plagg]).length);
export const summa = (p) => p.k + p.farg + p.hel + p.egna;
export function rostKlar(plats) { if (!rostKvar()) return null; if (A.rost.dag !== idag()) A.rost = { ...A.rost, dag: idag(), n: 0 }; A.rost.n++; A.rost.antal++; if (plats === 0) A.rost.vunna++; const i = plats === 0 ? 2 : plats < 3 ? 1 : 0; const ut = { plats, mynt: betala(lon(B.LON.rost[i]), 'rost'), knappar: geKnappar(B.KNAPP.rost[i], 'rost') }; ropa('rost', ut); return ut; }

// ---------- guldknapparna ----------
export function kopTyg(id) { const p = B.TYGPRIS[id]; if (!p || A.tyg[id]) return { ok: false }; if (A.knappar < p) return { ok: false, varfor: 'knappar', saknas: p - A.knappar }; A.knappar -= p; A.tyg[id] = 1; ropa('nyttTyg', id); return { ok: true, p }; }
export const stilarna = () => ({ ...B.STILAR, ...(gata2() ? B.STILAR2 : {}) });
export function kopStil(id) { const p = stilarna()[id]; if (p == null || A.stil[id]) return { ok: false }; if (A.knappar < p) return { ok: false, varfor: 'knappar', saknas: p - A.knappar }; A.knappar -= p; A.stil[id] = 1; ropa('nyStil', id); return { ok: true, p }; }

// ---------- vännerna: sälja en väns plagg (en gång per vän och dag) och dricksen när en vän säljer ditt ----------
export function saljVan(kod) { if (A.vanSalt[kod] === idag()) return 0; if (Object.values(A.vanSalt).filter((d) => d === idag()).length >= B.VANNER_PER_DAG) { A.vanSalt[kod] = idag(); return 0; } A.vanSalt[kod] = idag(); return betala(lon(B.LON.brev), 'van'); }
export function dricks(antal) { return betala(lon(B.LON.brev * 0.5 * Math.min(antal, B.VANNER_PER_DAG)), 'dricks'); }

// ---------- tiden ----------
export function steg(dt) { const n = perSek() * dt; A.mynt += n; return n; }
export function borta() {
  const sek = (Date.now() - A.borta) / 1000; A.borta = Date.now(); if (!(sek >= B.BORTA.minst) || !A.guideKlar) return 0;
  const n = Math.round(Math.min(sek, B.BORTA.tak) * varde * (B.MINUT / 60) * B.BORTA.andel); return n > 0 ? betala(n, 'borta') : 0;
}
export function nyttPass() { A.pass++; const d = idag(); if (A.dagar.nr !== d) A.dagar = { nr: d, antal: A.dagar.antal + 1, fore: A.fardigt }; }

// ---------- köpen i App Store ----------
export function geKop(sku) {
  const k = B.KOP[sku]; if (!k) return false;
  if (sku !== 'burk' && sku !== 'storburk') { if (A.agt[sku]) return false; A.agt[sku] = 1; }
  if (k.knappar) geKnappar(k.knappar, 'kop');
  if (sku === 'forsta') { betala(Math.max(k.mynt, lon(k.minut)), 'kop'); if (A.tyg.katt) geKnappar(B.TYGPRIS.katt, 'kop'); A.tyg.katt = 1; }   // har man redan köpt tyget får man knapparna tillbaka
  if (sku === 'modehus') { A.agt.bord = 1; A.agt.oga = 1; A.agt.tradgard = 1; }
  if (A.agt.tradgard) for (const t of TYG_SET) A.tyg[t] = 1;
  ropa('kopt_app', sku); return true;
}
// högst ett erbjudande per pass, vilken sort det än är
export function farErbjuda(sku) {
  if (!A.guideKlar || A.pass < 2 || A.erbj.pass === A.pass || A.agt[sku]) return false;
  if (sku === 'forsta') return A.pass >= B.ERBJUD.fransPass && !A.erbj.visat.forsta && A.stjarnor[2] > 0;
  if (sku === 'oga' || sku === 'tradgard') return !A.erbj.visat[sku];
  if (sku === 'modehus') return affarer().length >= B.ERBJUD.modehusAffar && !A.erbj.visat.modehus;
  return true;
}
export function erbjod(sku) { A.erbj.pass = A.pass; A.erbj.visat[sku] = (A.erbj.visat[sku] || 0) + 1; }
