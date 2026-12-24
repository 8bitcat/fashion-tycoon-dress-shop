// Alla siffror som styr ekonomin i Fashion Tycoon. Inget annat ställe har egna priser, tider eller belöningar.
// Mäts med balansagenten (C:/GamesProjects/balansagenten, spelet fashiontycoon).

// ---------- modekatalogen: ordningen sakerna säljs i, affär för affär ----------
// a = nästa affär, p = plaggmönster, i = inredning, h = hjälp (personal), t = tygpaket (två tyger), b = ett sybord till, m = bättre symaskin
export const MONSTER = 'a p i m p t p i p h p i m p p i p p i h p i m p';   // en affär = 24 köp (det första mönstret följer med affären)
export const MONSTER_VIND = 'p i i p p t p i m p h p i p m p i p h p m p i';    // vinden: halsduken finns från början, Hoppkjolen köps först så att andra kunden får något nytt
// Ribbon Row (gata två): 19 köp per affär. Räcker 30 dagar till för den som redan äger hela Thimble Lane (KONCEPT.md, Balansplan 2)
export const MONSTER2 = 'a p i m p t p i h p i m p i p h p i m';
export const BORD_VID = [46, 118];                                        // här får man bord två och tre
export const FONSTER = 5;                                                 // så många av de närmaste sakerna går att köpa samtidigt

// ---------- värdet: varje köp gör alla plagg lite mer värda ----------
export const LYFT = { a: 1.27, p: 1.05, i: 1.07, h: 1.1, t: 1.04, b: 1.06, m: 1.06 };
export const VARDE0 = 1;
export const HAND = 20;            // mynt för ett plagg med en stjärna och inget rätt, gånger värdet
export const FORSTA_LON = 100;     // halsduken i guiden: räcker till den första saken i katalogen
export const PASSA = { bas: 0.75, hjartan: 0.5 };   // betalningen följer hur mycket av önskemålet som blev rätt
export const STJARNA = [1, 1.3, 1.6];
export const KVALITET = { tva: 0.5, tre: 0.8 };      // så rak måste sömmen vara
export const HYLLA = 0.17;         // mynt per sekund och värde från kopiorna som säljs i butiken
export const MINUT = 52;           // en minuts vanlig inkomst vid värde 1: så räknas priser och belöningar om till mynt
// priset på sak nummer n, i minuters inkomst
export const GATA2 = { start: 31, steg: 0.16, tak: 40 };   // gata två är större: varje köp kostar mer tid, men det är få och stora
export const minuter = (n, m = null) => (m != null ? Math.min(GATA2.tak, GATA2.start + m * GATA2.steg) : n < 3 ? 1.92 + n * 0.2 : n < 20 ? 2.3 + (n - 3) * 0.16 : n < 90 ? 5 + (n - 20) * 0.046 : Math.min(9.4, 8.05 + (n - 90) * 0.018));
export const avrunda = (x) => { if (x < 60) return Math.max(1, Math.round(x)); const s = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.round(x / s) * s; };

// ---------- det som läggs på ett handsytt plagg ----------
export const TILLAGG = { trend: 0.2, provrum: 0.1, rusning: 0.3, fonster: 0.1, oga: 0.25, farsk: 0.15, van: 0.15 };
export const LAGNING = 0.55;       // en lagning är snabbare och ger mindre
export const RUSNING_KUNDER = 8, FARSKA_PLAGG = 5;

// ---------- syborden: beställningar som sys medan man gör annat. lon = minuters inkomst, hopp = guldknappar ----------
export const TIDER = [
  { id: 'kvick', sek: 60, lon: 0.45, hopp: 0, antal: 2 }, { id: 'kort', sek: 600, lon: 1.6, hopp: 6, antal: 6 }, { id: 'halv', sek: 2700, lon: 2.8, hopp: 15, antal: 12 },
  { id: 'lang', sek: 7200, lon: 4, hopp: 29, antal: 24 }, { id: 'natt', sek: 21600, lon: 5.6, hopp: 62, antal: 60 },
];
// färgeriet: samma trappa, och tygerna ligger i den ordning de går att färga
export const FARGTID = [60, 600, 600, 2700, 2700, 7200, 7200, 21600];
export const FARGBAD = 1.2;        // ett färgbad kostar så många minuters inkomst

// ---------- borta ----------
export const BORTA = { andel: 0.021, tak: 8 * 3600, minst: 120 };

// ---------- guldknappar ----------
export const KNAPP = { start: 8, nyttPlagg: 1, guldetikett: 1, uppslag: 12, affar: 8, sallskap: 4, visning: [6, 10, 15], rost: [0, 0, 1], gava: [2, 0, 3, 0, 4, 0, 8] };
export const TYGPRIS = { katt: 25, regnbage: 30, tarta: 30, dimma: 40, galax: 45, drake: 50, pafagel: 60, guld: 80 };
export const STILAR = { klassisk: 0, mint: 30, midnatt: 45, korsbar: 45, havet: 60, honung: 60, vinter: 80, sagan: 120 };   // bara utseende
export const STILAR2 = { picknick: 70, lyktljus: 90, rymden: 130 };   // finns när Ribbon Row har öppnat

// ---------- övriga belöningar, i minuters inkomst ----------
export const LON = { gava: [1, 1, 1.5, 1.5, 2, 2, 3], affar: 1.5, uppslag: 2.5, sallskap: 3, visning: [3, 4.5, 6], brev: 1, rost: [0.6, 0.8, 1.2] };
// veckans tema: tre uppdrag om 8 passande plagg, 4 passande med tre stjärnor och ett eget per tema. Har man redan plagget blir det knappar.
export const TEMA = { passar: 8, stjarnor: 4, lon: 1.2, knappar: 1, dubblett: 6 };
// stamkunderna: högst två om dagen, minst två dagar mellan samma persons besök
export const STAM = { perDag: 2, mellan: 2, chans: 0.4, knappar: 1, sista: 3 };
export const EGET = [0, 20, 40];   // vad plats ett, två och tre för egna mönster kostar i guldknappar
export const GARDEROB = 10;
// Ribbon Row: familjen (tre plagg i en färg, en familj om dagen), postordern (ett brev om dagen), gatufesten (en i veckan) och mästarprovet
export const FAMILJ = { lon: 4, knappar: 3 }, POST = { lon: 1.5, knappar: 1, album: 15 }, FEST = { per: 3, lon: 9, knappar: 8 }, MASTER = { antal: 5, lon: 3, knappar: 3 };
export const VISNING_DAGAR = 7, VANNER_PER_DAG = 5, ROST_PER_DAG = 3;   // så många vänplagg om dagen ger mynt

// ---------- funktionerna och efter hur många köp de öppnar ----------
export const OPPNAR = {
  provsal: 2, bord: 6, modebok: 10, stammis: 14, fonster: 17, provrum: 24, tema: 27, garnering: 31, trend: 39, eget: 44, lagning: 49, fargeri: 57, vanner: 66, rusning: 76,
  stilar: 88, sallskap: 101, visning: 116,
  // räknat i köp efter att Thimble Lane är klar (242)
  familj: 245, marke: 253, fest: 272, post: 289, husdjur: 303, master: 309, morker: 327,
};

// ---------- köpen i App Store ----------
export const KOP = {
  forsta: { knappar: 60, mynt: 1000, minut: 4 }, bord: { bord: 1 }, oga: {}, tradgard: {}, burk: { knappar: 180 }, storburk: { knappar: 500 }, modehus: { knappar: 400 },
};
export const PAKET = ['bord', 'oga', 'tradgard'];   // delarna i Hela modehuset som också säljs var för sig
export const ERBJUD = { perPass: 1, fransPass: 3, modehusAffar: 4 };
