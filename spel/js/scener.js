// De stora bakgrunderna: gatan, klippbordet, provrummet, spegelrummet och catwalken. Allt ritas i kod, i samma bildpunkter som resten.
import { sprite, vaggYta, golvYta, matta } from './rum.js';
import { tona } from './tyg.js';
const { mix, hash } = window.ARK;
const TR = 0xa46a3a, TM = 0x7c4a2a, TL = 0xd8a468, GU = 0xf0c84c, ME = 0xc8d0d8;
const S3 = (key, W, H, f) => sprite(key, W, H, f, 0, 0);

// ---------- gatan: himmel överst, sedan en rad hus i taget på gräs, trottoar och kullersten ----------
export const gatuBild = (W, rader, RH) => S3(['gatub', W, rader, RH].join(), W, rader * RH, ({ P, R, O }) => {
  const trad = (x, y, s, n) => { R(x - 1, y - 6, 3, 7, TM); R(x - 1, y - 6, 1, 7, TR); for (const [a, b, r] of [[-5, -11, 6], [5, -11, 6], [0, -17, 7], [0, -9, 6]]) O(x + a * s, y + b * s, r * s, r * s * 0.9, tona(0x5c9c40, n)); for (let i = 0; i < 7; i++) R(x - 8 + hash(i, x) * 16, y - 21 + hash(i, y) * 14, 2, 1, tona(0x5c9c40, n + 1)); };
  for (let r = 0; r < rader; r++) { const y0 = r * RH, vag = y0 + 104;
    for (let y = y0; y < y0 + RH; y++) for (let x = 0; x < W; x++) {
      let c; const j = y - vag;
      if (j < 0) { const q = hash(x >> 2, y >> 1, 3); c = q > 0.93 ? 0xa4d06c : q < 0.07 ? 0x78b04c : 0x8cc45c; if (r === 0) { const kulle = 46 + Math.round(5 * Math.sin(x * 0.045) + 3 * Math.sin(x * 0.11 + 2)), kulle2 = 34 + Math.round(6 * Math.sin(x * 0.03 + 3)); if (y < kulle2) c = y < 14 ? 0x7cc0e8 : y < 26 ? 0x94d0f0 : 0xb0e0f4; else if (y < kulle) c = y < kulle2 + 2 ? 0xa4d4a4 : 0x88c08c; else if (y < kulle + 2) c = 0xb0dc78; } }
      else if (j < 9) c = j === 0 ? 0xfff0d6 : j === 8 ? 0xa88c78 : j === 7 ? 0xc8a88c : x % 13 === 0 ? 0xd0b498 : x % 13 === 1 || j === 1 ? 0xf4e0c4 : hash(Math.floor(x / 13), r) > 0.6 ? 0xe0c8ac : 0xe8d4b8;
      else if (j < 38) { const ry = Math.floor((j - 9) / 5), i = (x + (ry % 2) * 4) % 8, k = (j - 9) % 5, q = hash(Math.floor((x + (ry % 2) * 4) / 8), ry + r * 9, 5), b = q > 0.7 ? 0xb8a8a4 : q < 0.25 ? 0x9c8c90 : 0xac9c9c; c = i === 0 || k === 0 ? 0x887480 : k === 1 && i < 6 ? tona(b, 1) : k === 4 || i === 7 ? tona(b, -1) : b; }
      else c = j === 38 ? 0xfff0d6 : j < 41 ? 0xe8d4b8 : j === 41 ? 0xa88c78 : hash(x >> 2, y, 3) > 0.8 ? 0x78b04c : 0x8cc45c;
      P.px(x, y, c); }
    if (r === 0) { for (const [x, y, s] of [[W * 0.12, 13, 1], [W * 0.5, 8, 0.8], [W * 0.86, 17, 1.1]]) for (const [a, b, rx, ry] of [[-9, 2, 8, 4], [8, 2, 9, 4], [0, -1, 8, 6]]) O(x + a * s, y + b * s, rx * s, ry * s, 0xffffff, (i, j) => (j > ry * s * 0.35 ? 0xd4ecf8 : 0xffffff)); }
    const m = W >> 1;   // träd, buskar, staket och lykta mellan husen
    for (const x of [2, m, W - 3]) trad(x, vag - 24 - (x === m ? 6 : 0), 1, x === m ? 0 : -1);
    for (let x = 0; x < W; x += 5) { R(x, vag - 13, 3, 12, 0xfff8ec); R(x + 1, vag - 14, 1, 1, 0xfff8ec); R(x + 2, vag - 12, 1, 11, 0xe0ccb8); } R(0, vag - 9, W, 2, 0xf4e4d0); R(0, vag - 7, W, 1, 0xd8c0a8); R(0, vag - 4, W, 1, 0xd8c0a8); R(0, vag - 1, W, 1, 0x6c9c44);
    for (let i = 0; i < W / 9; i++) { const x = Math.round(hash(i, r, 6) * W), y = vag - 20 - Math.round(hash(i, r, 7) * 50); if (r || y > 60) { R(x, y, 1, 1, [0xfff4e4, 0xf6d050, 0xf090ac][i % 3]); R(x, y + 1, 1, 1, 0x5c9c40); } }
    R(m - 1, vag - 34, 2, 38, 0x4c3c54); R(m - 1, vag - 34, 1, 38, 0x7c6c84); R(m - 2, vag + 2, 4, 3, 0x4c3c54); R(m - 4, vag - 45, 8, 10, 0x4c3c54); R(m - 3, vag - 43, 6, 7, 0xffe49c); R(m - 3, vag - 43, 2, 4, 0xffffff); R(m - 5, vag - 46, 10, 2, 0x4c3c54); R(m - 2, vag - 48, 4, 2, 0x4c3c54); R(m, vag - 43, 1, 7, 0xd8a850);
    R(m - 9, vag + 1, 5, 4, 0xc87c4c); R(m - 9, vag + 1, 5, 1, 0xe8a070); O(m - 7, vag - 2, 3, 3, 0x5c9c40); R(m - 8, vag - 4, 2, 2, r % 2 ? 0xf090ac : 0xf6d050); R(m - 6, vag - 2, 1, 1, 0xfff4e4);
  }
});

// ---------- klippbordet ----------
function bordyta(P, W, H) { golvYta(P, ['plank', 0xd0a068, 0xb8844c], W, 0, H); }
export const klippBord = (W, H, dy) => S3(['klb', W, H, dy].join(), W, H, ({ P, R, B, O }) => {
  bordyta(P, W, H); const x0 = 5, b = W - 10, y0 = dy - 10, h = Math.min(H - y0 - 62, 262), m = 0x4c8c84;   // skärmattan
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const X = x0 + x, Y = y0 + y, k = x < 2 || y < 2 || x > b - 3 || y > h - 3; P.px(X, Y, k ? tona(m, x < 2 || y < 2 ? 1 : -2) : x === 6 || y === 6 || x === b - 7 || y === h - 7 ? tona(m, 2) : (x - 6) % 16 === 0 || (y - 6) % 16 === 0 ? tona(m, 1) : m); }
  for (let x = 0; x < W; x++) for (let j = 1; j < 4; j++) if (x > x0 + 1 && x < x0 + b + 2) P.px(x, y0 + h - 1 + j, mix(P.get(x, y0 + h - 1 + j), 0x4c2840, 0.3));
  for (let i = 0; i < b - 14; i += 4) R(x0 + 7 + i, y0 + 3, 1, i % 16 === 0 ? 4 : 2, tona(m, 2));
  const Y = H - 40;   // sakerna på bordet
  for (let i = 0; i < W * 0.5; i++) { const y = Y + 14 + Math.round(3 * Math.sin(i * 0.11)); R(4 + i, y, 1, 7, tona(0xf6d050, 0)); R(4 + i, y, 1, 1, 0xfff0a0); R(4 + i, y + 6, 1, 1, 0xc89428); if (i % 4 === 0) R(4 + i, y + 1, 1, i % 16 === 0 ? 5 : 2, 0x5c3a44); } R(2, Y + 13, 3, 9, ME);
  [0xc8503e, 0x5a90dc, 0x67a63e].forEach((c, i) => { const x = W - 58 + i * 17; O(x + 6, Y + 18, 7, 3, 0xa07040); B(x, Y, 13, 3, TL); B(x + 1, Y + 3, 11, 13, c); for (let j = 0; j < 12; j += 2) { R(x + 1, Y + 4 + j, 11, 1, tona(c, -1)); R(x + 2, Y + 3 + j, 3, 1, tona(c, 1)); } B(x, Y + 16, 13, 3, TL); });
  O(W * 0.5 + 12, Y + 10, 11, 8, 0xd8485c); for (let i = 0; i < 5; i++) R(W * 0.5 + 4 + i * 4, Y + 3 + Math.abs(i - 2), 1, 14 - Math.abs(i - 2) * 2, 0xb03448); for (const [a, q, c] of [[6, -3, 0xffffff], [12, -7, 0xf6d050], [17, -4, 0x7cc4f0]]) { R(W * 0.5 + a, Y + q, 1, 8, ME); O(W * 0.5 + a, Y + q, 1.6, 1.6, c); }
  R(12, Y - 6, 18, 5, 0xf4f8fc); R(12, Y - 6, 18, 1, 0xffffff); R(12, Y - 2, 18, 1, 0xa8c4d8);
});
export const syBord = (W, H) => S3(['syb', W, H].join(), W, H, ({ P, R }) => { bordyta(P, W, H); for (const x of [2, W - 13]) { for (let y = 0; y < H; y++) { R(x, y, 11, 1, 0xf6d050); R(x, y, 1, 1, 0xfff0a0); R(x + 10, y, 1, 1, 0xc89428); if (y % 6 === 0) R(x === 2 ? x + 1 : x + (y % 24 === 0 ? 3 : 6), y, y % 24 === 0 ? 7 : 4, 1, 0x5c3a44); } } });
// tyget på bordet: veck som löper nedåt och sicksackade kanter
export const tygBana = (key, F, b, h) => S3('tygr' + key, b, h, ({ P }) => { for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const z = Math.abs((y % 6) - 3); if (x < z || x > b - 1 - z) continue; const s = Math.sin(y / h * 6.283) * 3, d = (q) => Math.abs(x - q - s), n = x < 4 + z ? 1 : x > b - 6 ? -2 : d(26) < 1.2 || d(b - 34) < 1.2 ? -1 : d(28) < 1.2 || d(b - 32) < 0.8 ? 1 : 0; P.px(x, y, F(x, y, n)); } });

// ---------- rummen bakom provdockan ----------
const gardin = (R, x, b, h, c, q) => { for (let y = 0; y < h; y++) { const d = y / h - 0.56, w = b * (1 - 0.46 * Math.exp(-((d / (d < 0 ? 0.2 : 0.1)) ** 2))); for (let i = 0; i < w; i++) { const v = (i / w * b) % 9, band = Math.abs(d) < 0.014, n = v < 2 ? 1 : v < 4 ? 0 : v < 7 ? -1 : -2; R(q < 0 ? x + i : x - i - 1, y, 1, 1, band ? (i % 3 ? GU : 0xfff0a0) : y > h - 3 ? GU : tona(c, i > w - 1.5 ? -2 : n)); } } };
export const provRum = (W, H, golv, S, key, o = {}) => S3(['prum', W, H, golv, key, Object.keys(o).join()].join(), W, H, (g) => {
  const { P, R, B, O } = g, bas = Math.max(40, golv - 14), [m, a, b, p] = S.v; vaggYta(P, [m, a, o.lugn ? mix(a, b, 0.5) : b, p], W, 0, bas); golvYta(P, S.g, W, bas, H - bas, W >> 1);
  if (o.lampor) for (const q of [-1, 1]) { const x = (W >> 1) + q * Math.min(76, W * 0.4), y = Math.round(bas * 0.36); B(x - 2, y, 5, 9, GU); R(x - 1, y - 6, 3, 6, 0xfff8ec); O(x, y - 11, 5, 6, 0xffe49c); O(x, y - 11, 2.4, 3.4, 0xffffff); }
  if (o.gardin) { const c = S.p, gb = Math.round(W * 0.2); gardin(R, 0, gb, bas + 6, c, -1); gardin(R, W, gb, bas + 6, c, 1); B(-2, 2, W + 4, 4, GU); for (let x = 3; x < W; x += 8) if (x < gb || x > W - gb) O(x, 6, 2.4, 2.4, tona(GU, -1)); }
  matta(g, W >> 1, golv + (o.dy ?? 8), Math.min(W * 0.4, 76), Math.min(W * 0.4, 76) * 0.3, S.p);
  if (o.podie) { const x = W >> 1, y = golv + (o.dy ?? 8); O(x, y + 2, 40, 9, tona(TL, -2)); R(x - 40, y - 4, 81, 6, TL); for (let i = -38; i < 40; i += 6) R(x + i, y - 3 + Math.round(Math.sqrt(1 - (i / 41) ** 2) * 7), 4, 3, tona(TL, -1)); O(x, y - 5, 40, 9, 0xfff0d6, (i, j) => (Math.hypot(i / 40, j / 9) > 0.86 ? GU : i + j * 2 < -30 ? 0xfffaf0 : 0xfff0d6)); }
});
export const storSpegel = () => sprite('stspegel', 140, 164, ({ R, B, O, blomma }) => {
  O(0, 1, 60, 5, 0x9c7048, (i) => (Math.abs(i) > 54 ? 0xa87c50 : 0x8c6444)); B(-59, -4, 118, 7, TR); B(-56, -142, 112, 140, GU); B(-52, -138, 104, 132, tona(GU, -1)); R(-49, -135, 98, 126, 0x8c5a34);
  for (let y = 0; y < 124; y++) for (let x = 0; x < 96; x++) { const q = (x + y) % 74; R(-48 + x, -134 + y, 1, 1, x < 1 || y < 1 ? 0x7cb0c0 : q < 9 || (q > 11 && q < 14) ? 0xecf8fa : y > 104 ? 0xb0ccd0 : y > 102 ? 0x9cbcc4 : q > 14 && q < 34 ? 0xcce8ec : 0xbcdee6); }
  for (let y = -136; y < -6; y += 8) for (const x of [-55, 52]) { R(x, y, 3, 4, 0xfff0a0); R(x, y + 4, 3, 1, 0xb88428); } for (let x = -46; x < 46; x += 8) for (const y of [-141, -7]) { R(x, y, 4, 2, 0xfff0a0); R(x + 4, y, 1, 2, 0xb88428); }
  for (const q of [-1, 1]) { for (let i = 0; i < 26; i++) R(q * (10 + i), -146 - Math.round(7 * Math.cos(i / 26 * 1.57)), 2, 4, tona(GU, q < 0 ? 0 : -1)); O(q * 38, -144, 4, 4, GU); O(q * 53, -142, 5, 5, GU); O(q * 53, -5, 5, 5, GU); } O(0, -149, 14, 8, GU); O(0, -149, 9, 5, 0xc8485c); blomma(0, -149, 0xffe0e0); blomma(-10, -146, 0xf090ac); blomma(10, -146, 0xf090ac);
}, 70, 160);

// ---------- catwalken ----------
export const catSal = (W, H) => S3(['cats', W, H].join(), W, H, ({ P, R, O }) => { const m = W >> 1, y0 = Math.round(H * 0.3), c = 0x6c4c9c;
  for (let y = 0; y < y0; y++) for (let x = 0; x < W; x++) { const v = (x + Math.round(Math.sin(y * 0.05 + x * 0.1))) % 16; P.px(x, y, y > y0 - 4 ? (y === y0 - 4 ? 0xfff0a0 : 0xd8a030) : tona(c, v < 2 ? 1 : v < 6 ? 0 : v < 11 ? -1 : -2)); }
  for (let x = 0; x < W; x++) { const h = 14 + Math.round(8 * Math.abs(Math.sin(x / 17))); for (let y = 0; y < h; y++) P.px(x, y, y > h - 4 ? (y === h - 1 ? 0xb88428 : GU) : tona(0xa8447c, x % 9 < 2 ? 1 : x % 9 > 6 ? -2 : x % 9 > 4 ? -1 : 0)); }
  for (let i = 0; i < 6; i++) { const a = [[0, -26], [-24, -18], [24, -18], [-14, 8], [14, 8], [0, -6]][i]; O(m + a[0], y0 - 44 + a[1] * 0.6, i === 5 ? 9 : 3, i === 5 ? 9 : 3, i === 5 ? 0xf6d050 : 0xf090ac); } ['1...1', '11111', '11111', '.111.'].forEach((r, j) => [...r].forEach((z, i) => z === '1' && R(m - 5 + i * 2, y0 - 52 + j * 2, 2, 2, 0xa8447c)));
  for (let y = y0; y < H; y++) { const b = 26 + (y - y0) * 0.2, f = (y - y0) / (H - y0); for (let x = 0; x < W; x++) { const d = x + 0.5 - m, a = Math.abs(d); if (a > b + 5) { const r = Math.floor((y - y0) / 9); P.px(x, y, (y - y0) % 9 === 0 ? 0x34244c : (x + r * 31) % 58 === 0 ? 0x34244c : hash(Math.floor((x + r * 31) / 58), r) > 0.6 ? 0x4c3868 : 0x44305c); } else if (a > b) P.px(x, y, a < b + 1.5 ? 0xfff0a0 : d < 0 ? 0xd8a030 : 0xb88428); else { const ruta = Math.floor(d / (b / 3) + 9) + Math.floor(Math.sqrt(f) * 16); P.px(x, y, a > b - 2 ? 0xd8c0b4 : a < b * 0.34 ? (a > b * 0.34 - 1.2 ? GU : (x + y) % 7 === 0 ? 0xd05068 : 0xd8607c) : ruta % 2 ? 0xfff4e4 : 0xf0dccc); } } }
  for (const q of [-1, 1]) { const x = m + q * (W * 0.36); R(x - 1, 0, 2, 20, 0x3a2a44); R(x - 6, 20, 12, 10, 0x4c3c54); R(x - 6, 20, 12, 1, 0x7c6c84); O(x, 31, 6, 3, 0xfff0a0); O(x - 1, 31, 3, 1.4, 0xffffff); for (let y = 34; y < H * 0.62; y++) { const u = y - 34, c0 = x - q * u * 0.62, b = 4 + u * 0.13; for (let i = Math.round(c0 - b); i < c0 + b; i++) if (i >= 0 && i < W && (i + y) % 2) P.px(i, y, mix(P.get(i, y), 0xfff0a0, 0.2)); } }
});

// ---------- festplatsen på Ribbon Row: en scen med vimplar och en lykta per affär ----------
export const festplats = (tanda, alla, dans = 0) => sprite(['festpl', tanda, alla, dans].join(), 88, 112, ({ R, B, O }) => {
  for (const x of [-38, 35]) { B(x, -96, 4, 92, TR); R(x, -96, 1, 92, TL); O(x + 2, -98, 3, 3, GU); }
  const lina = (x, y0, h) => Math.round(y0 + h * (1 - (x / 37) ** 2)); for (let x = -35; x < 36; x++) { R(x, lina(x, -94, 9), 1, 1, TM); R(x, lina(x, -76, 13), 1, 1, TM); }
  for (let i = 0; i < 9; i++) { const x = -32 + i * 8, y = lina(x, -94, 9) + 1, c = [0xd8485c, 0xf6d050, 0x5a90dc, 0x67a63e, 0xf090ac][i % 5]; for (let j = 0; j < 6; j++) R(x - 2 + (j >> 1), y + j, 5 - (j >> 1) * 2, 1, j ? c : tona(c, 1)); }
  for (let i = 0; i < alla; i++) { const x = alla < 2 ? 0 : Math.round(-26 + 52 * i / (alla - 1)), y = lina(x, -76, 13) + 2, pa = i < tanda, c = pa ? [0xffc860, 0xffa878, 0xffd878, 0xf8b0c0, 0xffe49c][i % 5] : 0x8c7c94; if (pa) O(x, y + 6, 8, 8, 0xfff0b8); R(x - 1, y, 3, 1, TM); O(x, y + 6, 4.4, 5.4, c, (a, b) => tona(c, a < -1 && b < 1 ? 1 : a > 2 ? -1 : 0)); if (pa) R(x - 1, y + 4, 2, 4, 0xfffae8); R(x - 1, y + 12, 3, 1, TM); R(x, y + 13, 1, 2, pa ? GU : 0x6c5c74); }
  B(-34, -14, 68, 12, 0xc87c4c); R(-32, -13, 64, 2, 0xe8a070); for (let x = -30; x < 30; x += 10) { R(x, -10, 7, 7, 0xa85c3c); R(x, -10, 7, 1, 0x8c4838); } O(0, -15, 32, 4, 0xe8b880); O(0, -16, 30, 3, 0xf4d0a0);
  if (dans) for (const [x, c, hud, h2] of [[-18, 0xd8485c, 0xfbd8b4, 0x6c4028], [-2, 0xf0c84c, 0xb87848, 0x3a2a34], [14, 0x5a90dc, 0xf2c096, 0xd0643c]]) { const y = -17 - (x === -2 ? 4 : 0); R(x - 3, y - 4, 2, 5, hud); R(x + 2, y - 4, 2, 5, hud); for (let j = 0; j < 9; j++) R(x - 3 - (j >> 1), y - 13 + j, 7 + (j >> 1) * 2, 1, tona(c, j > 7 ? -1 : 0)); R(x - 7, y - 18, 2, 7, hud); R(x + 6, y - 18, 2, 7, hud); O(x, y - 19, 4, 4.4, hud); O(x, y - 22, 4.4, 2.6, h2); R(x - 2, y - 19, 1, 1, 0x4c2c34); R(x + 2, y - 19, 1, 1, 0x4c2c34); }
  else { B(-7, -30, 14, 14, 0x7c4c84); O(0, -31, 7, 2, 0xf0dcc0); R(-6, -26, 12, 1, GU); B(12, -36, 3, 20, TR); O(13, -38, 4, 3, ME); }
}, 44, 108);
