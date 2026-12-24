// Allt ljud räknas fram i koden: sax, symaskin, dörrklocka och en liten vals för dragspel, klarinett och pizzicato.
let ac = null, ut = null, mus = null, fx = null, brus = null;
const LS = 'fashiontycoon.ljud', VAL = (() => { try { return { ljud: true, musik: true, ...JSON.parse(localStorage.getItem(LS) || '{}') }; } catch { return { ljud: true, musik: true }; } })();
export const ljudVal = VAL;
export function satLjud(vad, pa) { VAL[vad] = pa; try { localStorage.setItem(LS, JSON.stringify(VAL)); } catch { /* ok */ } if (mus) mus.gain.setTargetAtTime(VAL.musik ? 0.3 : 0, ac.currentTime, 0.1); }
export function vackLjud() {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); ut = ac.createDynamicsCompressor(); ut.threshold.value = -16; ut.connect(ac.destination); mus = ac.createGain(); mus.gain.value = VAL.musik ? 0.3 : 0; mus.connect(ut); fx = ac.createGain(); fx.gain.value = 0.62; fx.connect(ut);
    brus = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = brus.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; nasta = ac.currentTime + 0.2; }
  if (ac.state !== 'running') ac.resume?.().catch(() => {});
}
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend?.().catch(() => {}); else ac.resume?.().catch(() => {}); });
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
function ton(m, t, langd, { typ = 'sine', styrka = 0.2, till = fx, attack = 0.005, glid = 0, filter = 0, vib = 0 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(hz(m), t); if (glid) o.frequency.exponentialRampToValueAtTime(hz(m + glid), t + langd); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(styrka, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + langd); let n = o; if (filter) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filter; o.connect(f); n = f; } if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.4; lg.gain.value = vib; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + langd); } n.connect(g); g.connect(till); o.start(t); o.stop(t + langd + 0.02); }
function sus(t, langd, frek, q, styrka) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = brus; f.type = 'bandpass'; f.frequency.value = frek; f.Q.value = q; g.gain.setValueAtTime(styrka, t); g.gain.exponentialRampToValueAtTime(0.0001, t + langd); s.connect(f); f.connect(g); g.connect(fx); s.start(t, Math.random() * 0.5, langd + 0.02); }
const LJUD = {
  tryck: (t) => { ton(74, t, 0.06, { typ: 'triangle', styrka: 0.18 }); }, klipp: (t) => { sus(t, 0.05, 5200, 3, 0.3); sus(t + 0.05, 0.03, 7600, 4, 0.22); }, sy: (t) => { sus(t, 0.03, 1500, 2, 0.24); ton(43, t, 0.05, { typ: 'square', styrka: 0.05, filter: 500 }); }, nal: (t) => { ton(96, t, 0.12, { typ: 'triangle', styrka: 0.14 }); }, miss: (t) => { ton(50, t, 0.16, { typ: 'triangle', styrka: 0.24, glid: -5 }); },
  mynt: (t) => { ton(88, t, 0.09, { typ: 'square', styrka: 0.05 }); ton(93, t + 0.06, 0.24, { typ: 'square', styrka: 0.05 }); }, knapp: (t) => { [79, 84, 91].forEach((m, i) => ton(m, t + i * 0.05, 0.22, { typ: 'triangle', styrka: 0.16 })); }, dorr: (t) => { ton(88, t, 0.9, { styrka: 0.11 }); ton(100, t, 0.5, { styrka: 0.05 }); ton(84, t + 0.17, 1, { styrka: 0.1 }); }, hjarta: (t) => { ton(76, t, 0.14, { typ: 'triangle', styrka: 0.16 }); ton(83, t + 0.07, 0.2, { typ: 'triangle', styrka: 0.14 }); },
  stjarna: (t) => { ton(84, t, 0.3, { typ: 'triangle', styrka: 0.16 }); ton(91, t + 0.03, 0.34, { styrka: 0.1 }); }, kop: (t) => { [67, 71, 74, 79].forEach((m, i) => ton(m, t + i * 0.06, 0.26, { typ: 'triangle', styrka: 0.17 })); sus(t + 0.2, 0.2, 6500, 1, 0.05); }, fest: (t) => { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => ton(m, t + i * 0.08, 0.5, { typ: 'triangle', styrka: 0.16 })); [72, 76, 79].forEach((m) => ton(m, t + 0.62, 1.1, { typ: 'sawtooth', styrka: 0.045, filter: 1900 })); }, plask: (t) => { sus(t, 0.3, 900, 1, 0.3); ton(62, t, 0.2, { glid: 14, styrka: 0.1 }); }, jam: (t) => { ton(71, t, 0.34, { typ: 'sawtooth', styrka: 0.07, glid: -7, filter: 1500, attack: 0.05 }); }, tyg: (t) => { sus(t, 0.16, 1900, 0.7, 0.16); },
};
let senast = {};
export function spelaLjud(n) { if (!ac || !VAL.ljud || ac.state !== 'running' || !LJUD[n]) return; const t = ac.currentTime; if (t - (senast[n] || 0) < 0.035) return; senast[n] = t; LJUD[n](t + 0.001); }

// ---------- valsen: 32 takter, 132 slag i minuten, F-dur med en mollbit i mitten ----------
const S = 60 / 132, ACK = 'F F C7 C7 C7 C7 F F F F7 Bb Bb C7 C7 F F Dm Dm A7 A7 A7 A7 Dm Dm Gm Gm F F G7 C7 F F'.split(' '), TONER = { F: [41, 57, 60, 65], C7: [36, 58, 60, 64], F7: [41, 57, 60, 63], Bb: [46, 58, 62, 65], Dm: [38, 57, 62, 65], A7: [45, 57, 61, 64], Gm: [43, 58, 62, 67], G7: [43, 59, 62, 65] };
const MEL = [[77, 2], [76, 1], [77, 1], [81, 1], [84, 1], [82, 2], [79, 1], [76, 3], [74, 2], [76, 1], [79, 1], [82, 1], [81, 1], [81, 2], [77, 1], [72, 3], [77, 2], [81, 1], [75, 1], [77, 1], [81, 1], [82, 2], [86, 1], [82, 3], [84, 1], [82, 1], [79, 1], [76, 2], [74, 1], [77, 3], [0, 3], [74, 2], [77, 1], [81, 2], [77, 1], [76, 1], [73, 1], [76, 1], [81, 3], [79, 2], [76, 1], [73, 2], [76, 1], [74, 3], [0, 1], [69, 1], [74, 1], [79, 2], [82, 1], [86, 2], [82, 1], [81, 2], [77, 1], [84, 3], [83, 1], [79, 1], [74, 1], [76, 1], [79, 1], [82, 1], [77, 3], [0, 3]];
const NOTER = (() => { let s = 0; return MEL.map(([m, l]) => { const r = { m, l, s }; s += l; return r; }); })();
let nasta = 0, slag = 0, varv = 0;
function musiken() {
  if (!ac || ac.state !== 'running') return; if (nasta < ac.currentTime) nasta = ac.currentTime + 0.1; if (!VAL.musik) return;
  while (nasta < ac.currentTime + 0.5) { const takt = Math.floor(slag / 3) % 32, i = slag % 3, a = TONER[ACK[takt]], t = nasta; if (i === 0) { ton(a[0], t, 0.42, { typ: 'triangle', styrka: 0.34, till: mus }); } else for (const m of a.slice(1)) ton(m, t, 0.16, { typ: 'sawtooth', styrka: 0.045, till: mus, filter: 1300, attack: 0.012 });
    const n = NOTER.find((x) => x.s === slag % 96); if (n?.m) { if (varv % 3 === 1) ton(n.m, t, n.l * S * 0.8, { typ: 'square', styrka: 0.06, till: mus, filter: 1500, attack: 0.03, vib: 3 }); else if (varv % 3 === 2) ton(n.m, t, 0.3, { typ: 'triangle', styrka: 0.2, till: mus }); else { ton(n.m, t, n.l * S * 0.94, { typ: 'sawtooth', styrka: 0.055, till: mus, filter: 2100, attack: 0.03 }); ton(n.m - 0.09, t, n.l * S * 0.94, { typ: 'sawtooth', styrka: 0.035, till: mus, filter: 1700, attack: 0.03 }); } }
    nasta += S; if (++slag % 96 === 0) varv++; }
}
setInterval(musiken, 120);
