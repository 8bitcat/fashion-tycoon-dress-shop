// Tygernas mönster. farga(tyg) ger en pensel (x, y, ton) → färg, som plagg.js målar med.
// ton: 1 ljus kant, 0 grundton, -1 skugga, -2 mörk skugga. Mönstren är egna pixelmotiv, inga bilder.
const { mix, hash } = window.ARK;
const hex = (s) => (typeof s === 'number' ? s : parseInt(s.slice(1), 16));
export const tona = (c, n) => (n >= 2 ? mix(c, 0xfffaf0, 0.5) : n >= 1 ? mix(c, 0xfff4d8, 0.3) : n === 0 ? c : n === -1 ? mix(c, 0x4a2440, 0.24) : n === -2 ? mix(c, 0x3a1c34, 0.42) : mix(c, 0x2a1428, 0.58));
// motiv som strös ut i förskjutna rader: siffran är färgen (1 = tygets andra färg, 2 = accent, 3 = tredje)
const MOTIV = {
  prick: [6, 6, ['11', '11']], hjarta: [9, 8, ['11.11', '11111', '.111.', '..1..']], blom: [9, 8, ['.1.1.', '11211', '.121.', '11.11'], 3],
  frukt: [9, 8, ['..3', '.3.', '111', '111', '.1.']], stjarn: [11, 9, ['..1..', '.111.', '..1..']], snurr: [9, 8, ['.111.', '1...1', '1.1.1', '1.11.', '1....']],
  katt: [11, 9, ['1...1', '11.11', '11111', '12121', '.111.']], tarta: [10, 8, ['.22..', '1111.', '33333', '11111']], bin: [10, 8, ['.33..', '12121', '12121']], oga: [10, 9, ['.111.', '12221', '12321', '12221', '.111.']],
  ballong: [10, 9, ['.11.', '1111', '1111', '.11.', '..2.', '.2..']], marke: [11, 9, ['11111', '12221', '12321', '11111']], tass: [10, 9, ['.1.1.', '1.1.1', '.111.', '11111', '.1.1.']], ben: [10, 7, ['1...1', '11111', '1...1']], fall: [11, 10, ['....1', '...2.', '..2..', '12...', '1....']],
};
const REGN = [0xe8604c, 0xf0984c, 0xf6d050, 0x86c04a, 0x5a90dc, 0xa874d0];
export function farga(t, H = 60) {
  const a = hex(t.a), b = hex(t.b), mitt = mix(a, b, 0.5), acc = { blom: 0xf6d050, katt: 0xfff0d6, tarta: 0xfff0d6, bin: 0xf6d050, oga: 0x3e9ad0, ballong: 0xfff4e4, marke: 0xf6d8a0, fall: 0xa8b4f0 }[t.m] ?? b, tredje = { frukt: hex(t.b), tarta: 0xe88aa0, bin: 0xe8f4ff, oga: 0x2c2440, marke: 0xe8604c }[t.m] ?? b;
  const M = MOTIV[t.m], ut = (f) => (x, y, n = 0) => { const r = f(Math.floor(x) + 400, Math.floor(y) + 400); return Array.isArray(r) ? tona(r[0], n + r[1]) : tona(r, n); };
  if (t.m === 'eget') return ut((x, y) => t.pal[t.px[(Math.floor(y) % 8) * 8 + (Math.floor(x) % 8)]]);
  if (M) { const [px, py, rader] = M, etta = t.m === 'frukt' ? mix(b, 0xffd8c0, 0.05) : b; return ut((x, y) => { const rad = Math.floor(y / py), xx = (x + (rad % 2) * (px >> 1)) % px, c = rader[y % py]?.[xx]; if (t.m === 'frukt') return c === '1' ? (t.farg === 'gul' ? 0xf0b428 : t.farg === 'lila' ? 0xc8a0e0 : t.farg === 'rod' ? (t.id === 'granat' ? 0xffb45c : 0xffd8d0) : etta) : c === '3' ? 0x5c9c40 : a; return c === '1' ? etta : c === '2' ? acc : c === '3' ? tredje : a; }); }
  switch (t.m) {
    case 'ruta': return ut((x, y) => { const i = x % 6 < 3, j = y % 6 < 3; return i && j ? a : i || j ? mitt : b; });
    case 'rand': return ut((x) => (x % 5 < 2 ? b : a));
    case 'tartan': return ut((x, y) => { const i = x % 10, j = y % 10; if (i === 7 || j === 7) return b; const u = i < 4, v = j < 4; return u && v ? [a, -2] : u || v ? [a, -1] : a; });
    case 'vav': return ut((x, y) => ((x + y) % 4 === 0 ? b : (x - y + 800) % 4 === 0 ? [a, -1] : a));
    case 'kaka': return ut((x, y) => { const r = Math.floor(y / 4) % 2, i = (x + r * 3) % 6; return y % 4 === 0 ? (i > 0 && i < 5 ? b : a) : i === 0 ? b : a; });
    case 'text': return ut((x, y) => (y % 3 === 1 && hash(x >> 1, y, 7) < 0.62 ? b : a));
    case 'fisk': return ut((x, y) => { const k = x % 8; return (k < 4 ? x + y : y - x + 800) % 4 === 0 ? b : a; });
    case 'spets': return ut((x, y) => { const i = x % 6, j = y % 6; return (i === 0 && j === 0) || (i === 3 && j === 3) ? [b, -1] : (i + j) % 6 === 0 || (i - j + 6) % 6 === 0 ? b : a; });
    case 'sammet': return ut((x, y) => (hash(x >> 1, y >> 3, 3) < 0.16 ? b : a));
    case 'vag': return ut((x, y) => ((y + [0, 0, 1, 2, 2, 1][x % 6]) % 6 < 2 ? b : a));
    case 'manch': return ut((x) => (x % 3 === 0 ? [a, -1] : x % 3 === 1 ? b : a));
    case 'krit': return ut((x) => (x % 6 === 0 ? b : a));
    case 'siden': return ut((x, y) => { const d = (x + (y >> 1)) % 13; return d < 2 ? b : d === 2 ? mitt : a; });
    case 'batik': return ut((x, y) => { const i = (x % 14) - 7, j = (y % 14) - 7, r = Math.sqrt(i * i + j * j); return r < 2 || (r > 3.6 && r < 5.2) ? b : a; });
    case 'ombre': return ut((x, y) => { const q = Math.max(0, Math.min(1, (y - 400) / H)), d = window.ARK.bayer(x, y); return q + (d - 0.5) * 0.24 > 0.66 ? b : q + (d - 0.5) * 0.24 > 0.36 ? mitt : a; });
    case 'tiger': return ut((x, y) => { const v = (y + Math.round(Math.sin(x * 0.7) * 1.4)) % 6; return v < 2 && hash(x >> 2, Math.floor(y / 6), 9) > 0.32 ? b : a; });
    case 'stick': return ut((x, y) => { const i = x % 4, j = y % 3; return (i === 0 && j === 0) || (i === 1 && j === 1) || (i === 2 && j === 1) || (i === 3 && j === 0) ? b : a; });
    case 'guld': return ut((x, y) => { const d = (x * 3 + y * 2) % 17; return d < 3 ? b : hash(x, y, 5) > 0.95 ? 0xffffff : d > 12 ? [a, -1] : a; });
    case 'regnb': return ut((x, y) => REGN[Math.floor(y / 3) % 6]);
    case 'kritor': return ut((x) => [0xe8604c, a, 0xf6d050, a, 0x5cac84, a, 0x5a90dc, a][Math.floor(x / 2) % 8]);
    case 'ruter': return ut((x, y) => { const u = (x + y) % 8, v = (x - y + 800) % 8; return u === 0 || v === 0 ? b : (u === 4 && v === 4) ? 0xffffff : u + v < 7 ? mitt : a; });
    case 'glod': return ut((x, y) => { const c = Math.floor(x / 7), r = Math.floor(y / 7), q = hash(c, r, 9), i = x % 7 - 2 - Math.floor(q * 3), j = y % 7 - 3, n = Math.abs(i) + Math.abs(j); return q > 0.42 && n === 0 ? 0xffffff : q > 0.42 && n === 1 ? b : q > 0.42 && n === 2 ? mix(a, b, 0.35) : a; });
    case 'fjall': return ut((x, y) => { const r = Math.floor(y / 4) % 2, i = (x + r * 3) % 6, j = y % 4; return j === 3 && i > 0 && i < 5 ? b : j < 3 && i === 0 ? [a, -1] : a; });
    default: { const vv = mix(a, b, 0.22), lj = mix(a, 0xfff4d8, 0.1); return ut((x, y) => { const q = (x + y * 2) % 6; return q === 0 ? vv : q === 3 && y % 2 ? lj : a; }); }
  }
}
export const enfarg = (c) => (x, y, n = 0) => tona(c, n);
export const farg2 = (t) => hex(t.b);
export const farg1 = (t) => hex(t.a);
