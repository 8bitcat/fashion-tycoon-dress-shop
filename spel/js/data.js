// Innehållet: affärerna på Thimble Lane, plaggen, tygerna, garneringen, kunderna och deras önskemål.
// Bara namn och egenskaper. Siffror som påverkar ekonomin står i balans.js, utseendet i plagg.js och rum.js.
// Texter skrivs [engelska, svenska]. De andra språken ligger i i18n/ med engelskan som nyckel.

// ---------- känslor (vad ett plagg eller ett tyg utstrålar) ----------
export const KANSLA = {
  fin: ['Elegant', 'Elegant'], mysig: ['Cozy', 'Mysigt'], glad: ['Playful', 'Lekfullt'],
  tuff: ['Sturdy', 'Tåligt'], sot: ['Sweet', 'Sött'], luft: ['Breezy', 'Luftigt'],
};
export const FARGER = {
  rod: ['Red', 'Rött'], rosa: ['Pink', 'Rosa'], gul: ['Yellow', 'Gult'], gron: ['Green', 'Grönt'],
  bla: ['Blue', 'Blått'], lila: ['Purple', 'Lila'], brun: ['Brown', 'Brunt'], vit: ['White', 'Vitt'],
};
export const GARNERING = {
  ingen: ['No trim', 'Ingen'], band: ['Ribbon', 'Band'], knapp: ['Buttons', 'Knappar'], spets: ['Lace', 'Spets'],
  rosett: ['Bow', 'Rosett'], ficka: ['Pocket', 'Ficka'], blomma: ['Flower', 'Blomma'], stjarna: ['Star', 'Stjärna'],
};

// ---------- affärerna: tolv modeller var. modell = [id, namn, känslor] ----------
export const AFFARER = [
  { id: 'vind', namn: ['The Attic', 'Vinden'], sort: ['Everyday clothes', 'Vardagskläder'], plagg: [
    ['halsduk', ['Snow Day Scarf', 'Snödagshalsduk'], ['mysig', 'sot']], ['kjol', ['Skipping Skirt', 'Hoppkjol'], ['luft', 'glad']],
    ['troja', ['Sunday Tee', 'Söndagströja'], ['glad', 'luft']], ['linne', ['Lemonade Top', 'Lemonadlinne'], ['luft', 'sot']],
    ['forklade', ['Baker Apron', 'Bagarförkläde'], ['tuff', 'sot']], ['skjorta', ['Porch Shirt', 'Verandaskjorta'], ['tuff', 'fin']],
    ['shorts', ['Tree Climbers', 'Klättershorts'], ['tuff', 'glad']], ['byxor', ['Errand Trousers', 'Ärendebyxor'], ['tuff', 'mysig']],
    ['kofta', ['Library Cardigan', 'Bibliotekskofta'], ['mysig', 'fin']], ['hangsle', ['Garden Dungarees', 'Trädgårdshängslen'], ['tuff', 'glad']],
    ['tunika', ['Kite Tunic', 'Draktunika'], ['luft', 'fin']], ['poncho', ['Picnic Poncho', 'Picknickponcho'], ['mysig', 'glad']] ] },
  { id: 'klanning', namn: ['The Dress Shop', 'Klänningsbutiken'], sort: ['Dresses', 'Klänningar'], plagg: [
    ['kl_sommar', ['Meadow Dress', 'Ängsklänning'], ['luft', 'sot']], ['kl_skjort', ['Postcard Dress', 'Vykortsklänning'], ['fin', 'tuff']],
    ['kl_volang', ['Triple Ruffle', 'Trippelvolang'], ['glad', 'sot']], ['kl_a', ['Bell Tower Dress', 'Klockklänning'], ['fin', 'glad']],
    ['kl_puff', ['Cream Puff Dress', 'Petit-choux-klänning'], ['sot', 'glad']], ['kl_wrap', ['Teatime Wrap', 'Teklänning'], ['fin', 'mysig']],
    ['kl_hangsel', ['Orchard Pinafore', 'Fruktträdgårdsklänning'], ['tuff', 'sot']], ['kl_lang', ['Riverbank Maxi', 'Åstrandsklänning'], ['luft', 'fin']],
    ['kl_stick', ['Fireside Dress', 'Brasklänning'], ['mysig', 'sot']], ['kl_jazz', ['Jazz Fringe', 'Jazzfransar'], ['glad', 'fin']],
    ['kl_tulpan', ['Tulip Dress', 'Tulpanklänning'], ['sot', 'luft']], ['kl_rygg', ['Moonlit Gown', 'Månskensklänning'], ['fin', 'luft']] ] },
  { id: 'hatt', namn: ['The Hat Box', 'Hattasken'], sort: ['Hats', 'Hattar'], plagg: [
    ['h_mossa', ['Bobble Beanie', 'Tofsmössa'], ['mysig', 'glad']], ['h_sol', ['Haystack Hat', 'Höstackshatt'], ['luft', 'tuff']],
    ['h_basker', ['Painter Beret', 'Målarbasker'], ['fin', 'mysig']], ['h_klocka', ['Bluebell Cloche', 'Blåklockshatt'], ['fin', 'sot']],
    ['h_keps', ['Paper Round Cap', 'Tidningsbudskeps'], ['tuff', 'glad']], ['h_hog', ['Magician Topper', 'Trollkarlshatt'], ['fin', 'glad']],
    ['h_turban', ['Silk Turban', 'Sidenturban'], ['fin', 'luft']], ['h_oron', ['Bear Ear Hat', 'Björnöremössa'], ['sot', 'mysig']],
    ['h_plommon', ['Biscuit Bowler', 'Kexplommonstop'], ['fin', 'tuff']], ['h_cowboy', ['Dusty Trail Hat', 'Dammiga hatten'], ['tuff', 'luft']],
    ['h_krans', ['Flower Crown', 'Blomsterkrans'], ['sot', 'luft']], ['h_vidfjader', ['Feather Showstopper', 'Fjäderhatten'], ['glad', 'fin']] ] },
  { id: 'mys', namn: ['Cozy Corner', 'Mysboden'], sort: ['Pyjamas & knitwear', 'Pyjamas och stickat'], plagg: [
    ['m_pyjamas', ['Midnight Snack Set', 'Nattmackepyjamas'], ['mysig', 'glad']], ['m_rock', ['Foggy Morning Robe', 'Dimmorgonrock'], ['mysig', 'luft']],
    ['m_ullig', ['Sheepish Jumper', 'Fårtröja'], ['mysig', 'sot']], ['m_vast', ['Grandpa Vest', 'Morfarsväst'], ['fin', 'mysig']],
    ['m_nattlinne', ['Moth Nightgown', 'Nattfjärilslinne'], ['luft', 'sot']], ['m_lusekofta', ['Snowflake Knit', 'Snöflingströja'], ['mysig', 'tuff']],
    ['m_onesie', ['Bunny Onesie', 'Kaninoverall'], ['sot', 'glad']], ['m_polo', ['Chimney Neck', 'Skorstenspolo'], ['fin', 'mysig']],
    ['m_huva', ['Cloud Hoodie', 'Molnhuvtröja'], ['mysig', 'glad']], ['m_benvarm', ['Dancing Leggings', 'Danströsor'], ['glad', 'luft']],
    ['m_filt', ['Wearable Blanket', 'Filten man bär'], ['mysig', 'tuff']], ['m_flat', ['Braided Sweater', 'Flättröja'], ['tuff', 'fin']] ] },
  { id: 'kappa', namn: ['The Coat House', 'Kapphuset'], sort: ['Coats & jackets', 'Kappor och jackor'], plagg: [
    ['k_regn', ['Puddle Raincoat', 'Pölregnkappa'], ['tuff', 'glad']], ['k_duffel', ['Harbour Duffel', 'Hamnduffel'], ['tuff', 'mysig']],
    ['k_trench', ['Detective Trench', 'Deckartrenchcoat'], ['fin', 'tuff']], ['k_cape', ['Autumn Cape', 'Höstcape'], ['fin', 'mysig']],
    ['k_dun', ['Marshmallow Jacket', 'Marshmallowjacka'], ['mysig', 'glad']], ['k_jeans', ['Bicycle Jacket', 'Cykeljacka'], ['tuff', 'luft']],
    ['k_swing', ['Swing Coat', 'Svängkappa'], ['sot', 'fin']], ['k_bomber', ['Pilot Jacket', 'Pilotjacka'], ['tuff', 'glad']],
    ['k_kort', ['Rosebud Bolero', 'Rosenbolero'], ['sot', 'luft']], ['k_ull', ['Owl Overcoat', 'Uggleöverrock'], ['mysig', 'fin']],
    ['k_frans', ['Campfire Jacket', 'Lägerelsjacka'], ['glad', 'tuff']], ['k_vinter', ['Polar Parka', 'Polarparkas'], ['mysig', 'tuff']] ] },
  { id: 'sko', namn: ['Cobbler & Co', 'Skomakeriet'], sort: ['Shoes', 'Skor'], plagg: [
    ['s_gummi', ['Puddle Boots', 'Pölstövlar'], ['tuff', 'glad']], ['s_ballerina', ['Ballet Flats', 'Ballerinaskor'], ['sot', 'fin']],
    ['s_gympa', ['Playground Sneakers', 'Skolgårdsskor'], ['glad', 'luft']], ['s_kanga', ['Mountain Boots', 'Bergskängor'], ['tuff', 'mysig']],
    ['s_klack', ['Dance Hall Heels', 'Danspumps'], ['fin', 'glad']], ['s_toffel', ['Bear Paw Slippers', 'Björntofflor'], ['mysig', 'sot']],
    ['s_sandal', ['Seashell Sandals', 'Snäcksandaler'], ['luft', 'sot']], ['s_lack', ['Mirror Oxfords', 'Spegelskor'], ['fin', 'tuff']],
    ['s_trasko', ['Garden Clogs', 'Trädgårdsträskor'], ['tuff', 'luft']], ['s_lang', ['Tall Riding Boots', 'Ridstövlar'], ['fin', 'tuff']],
    ['s_rull', ['Boardwalk Skates', 'Strandskridskor'], ['glad', 'luft']], ['s_ull', ['Woolly Booties', 'Ullstövletter'], ['mysig', 'sot']] ] },
  { id: 'sport', namn: ['Leap & Bound', 'Hopp & Skutt'], sort: ['Dance & sports', 'Dans och sport'], plagg: [
    ['d_tutu', ['Swan Tutu', 'Svantutu'], ['sot', 'luft']], ['d_tennis', ['Centre Court Set', 'Tennisdress'], ['luft', 'fin']],
    ['d_joggare', ['Dawn Jogger', 'Gryningsjoggare'], ['mysig', 'luft']], ['d_fotboll', ['Goal Scorer Kit', 'Målskytteställ'], ['tuff', 'glad']],
    ['d_judo', ['Tumble Uniform', 'Kullerbyttedräkt'], ['tuff', 'luft']], ['d_salsa', ['Salsa Skirt', 'Salsakjol'], ['glad', 'fin']],
    ['d_cykel', ['Hill Climb Jersey', 'Backklättrartröja'], ['tuff', 'glad']], ['d_konstak', ['Ice Rink Dress', 'Skridskoklänning'], ['fin', 'sot']],
    ['d_segel', ['Sailor Set', 'Seglardräkt'], ['tuff', 'luft']], ['d_skid', ['Slope Suit', 'Skiddräkt'], ['mysig', 'tuff']],
    ['d_yoga', ['Sunrise Stretch Set', 'Soluppgångsdräkt'], ['luft', 'mysig']], ['d_heja', ['Cheer Outfit', 'Hejardräkt'], ['glad', 'sot']] ] },
  { id: 'skraddare', namn: ['The Tailor', 'Skrädderiet'], sort: ['Suits', 'Kostymer'], plagg: [
    ['t_kostym', ['Monday Suit', 'Måndagskostym'], ['fin', 'tuff']], ['t_vast', ['Clockmaker Vest', 'Urmakarväst'], ['fin', 'mysig']],
    ['t_blazer', ['Gallery Blazer', 'Galleriblazer'], ['fin', 'luft']], ['t_frack', ['Conductor Tails', 'Dirigentfrack'], ['fin', 'glad']],
    ['t_smoking', ['Velvet Tuxedo', 'Sammetssmoking'], ['fin', 'mysig']], ['t_tweed', ['Fox Tweed', 'Rävtweed'], ['tuff', 'mysig']],
    ['t_byxdress', ['Boss Jumpsuit', 'Chefsbyxdress'], ['fin', 'tuff']], ['t_kort', ['Garden Party Shorts Suit', 'Shortskostym'], ['luft', 'glad']],
    ['t_dubbel', ['Double Breasted', 'Dubbelknäppt'], ['fin', 'tuff']], ['t_kjol', ['Skirt Suit', 'Dräkt'], ['fin', 'sot']],
    ['t_mandarin', ['Lantern Jacket', 'Lyktjacka'], ['fin', 'glad']], ['t_sommar', ['Ice Cream Suit', 'Glasskostym'], ['luft', 'sot']] ] },
  { id: 'scen', namn: ['Curtain Call', 'Teaterboden'], sort: ['Costumes', 'Teaterkläder'], plagg: [
    ['c_pirat', ['Teacup Pirate', 'Tekoppspirat'], ['glad', 'tuff']], ['c_bi', ['Bumblebee', 'Humla'], ['sot', 'glad']],
    ['c_riddare', ['Tin Can Knight', 'Burkriddare'], ['tuff', 'fin']], ['c_hexa', ['Kitchen Witch', 'Kökshäxa'], ['glad', 'mysig']],
    ['c_astro', ['Moon Walker', 'Månvandrare'], ['tuff', 'glad']], ['c_drake', ['Sleepy Dragon', 'Sömnig drake'], ['mysig', 'glad']],
    ['c_fe', ['Dewdrop Fairy', 'Daggdroppsfe'], ['luft', 'sot']], ['c_clown', ['Pie Clown', 'Tårtclown'], ['glad', 'sot']],
    ['c_kung', ['Cardboard King', 'Pappkung'], ['fin', 'glad']], ['c_svamp', ['Toadstool', 'Flugsvamp'], ['sot', 'mysig']],
    ['c_robot', ['Toaster Robot', 'Brödrostsrobot'], ['tuff', 'glad']], ['c_sjo', ['Mermaid Tail', 'Sjöjungfru'], ['fin', 'luft']] ] },
  { id: 'fest', namn: ['The Grand Salon', 'Stora salongen'], sort: ['Weddings & galas', 'Bröllop och gala'], plagg: [
    ['b_prinsess', ['Cathedral Ballgown', 'Katedralklänning'], ['fin', 'sot']], ['b_enkel', ['Daisy Wedding Dress', 'Prästkragsklänning'], ['luft', 'sot']],
    ['b_brudgum', ['Groom Suit', 'Brudgumskostym'], ['fin', 'tuff']], ['b_tarna', ['Bridesmaid Dress', 'Tärnklänning'], ['sot', 'luft']],
    ['b_slojda', ['Winter Bride', 'Vinterbrud'], ['mysig', 'fin']], ['b_opera', ['Opera Gown', 'Operaklänning'], ['fin', 'glad']],
    ['b_sjojung', ['Starfish Gown', 'Sjöstjärneklänning'], ['fin', 'luft']], ['b_kejsar', ['Empire Gown', 'Empireklänning'], ['fin', 'luft']],
    ['b_kappgown', ['Caped Gown', 'Capeklänning'], ['fin', 'mysig']], ['b_tyll', ['Tulle Cloud', 'Tyllmoln'], ['sot', 'luft']],
    ['b_pafagel', ['Peacock Gown', 'Påfågelsklänning'], ['glad', 'fin']], ['b_drom', ['The Thimble Gown', 'Fingerborgsklänningen'], ['fin', 'sot']] ] },
];
// köpet Garden Party Set: fyra modeller som bara finns där (en per affär de hör hemma i)
export const TRADGARD = [
  ['g_te', ['Garden Tea Dress', 'Trädgårdsteklänning'], ['fin', 'sot'], 'klanning'], ['g_hatt', ['Rose Arbor Hat', 'Rosenbågshatt'], ['sot', 'luft'], 'hatt'],
  ['g_cape', ['Petal Cape', 'Kronbladscape'], ['luft', 'fin'], 'kappa'], ['g_hangsle', ['Beekeeper Overalls', 'Biodlaroverall'], ['tuff', 'glad'], 'vind'],
];
export const PLAGG = {};
AFFARER.forEach((a, ai) => a.plagg.forEach(([id, namn, k], i) => { PLAGG[id] = { id, namn, k, affar: a.id, ai, i }; }));
TRADGARD.forEach(([id, namn, k, aff], i) => { const ai = AFFARER.findIndex((a) => a.id === aff); PLAGG[id] = { id, namn, k, affar: aff, ai, i: 12 + i, set: 1 }; });

// ---------- inredning (sex saker per affär) och personal (två per affär) ----------
export const INREDNING = {
  vind: [['stallning', ['Clothes Rack', 'Klädställning']], ['spegel', ['Tilted Mirror', 'Sned spegel']], ['tyghylla', ['Fabric Shelf', 'Tyghylla']], ['lampa', ['Lantern', 'Lykta']], ['matta', ['Rag Rug', 'Trasmatta']], ['takfonster', ['Skylight', 'Takfönster']]],
  klanning: [['docka', ['Dress Form', 'Provdocka']], ['spegel', ['Golden Mirror', 'Guldspegel']], ['disk', ['Marble Counter', 'Marmordisk']], ['vas', ['Tulip Vase', 'Tulpanvas']], ['soffa', ['Velvet Sofa', 'Sammetssoffa']], ['krona', ['Crystal Light', 'Kristallkrona']]],
  hatt: [['hattrad', ['Hat Tree', 'Hattträd']], ['askar', ['Hat Boxes', 'Hattaskar']], ['spegel', ['Oval Mirror', 'Oval spegel']], ['anga', ['Steam Kettle', 'Ångkittel']], ['pafagel', ['Feather Jar', 'Fjäderburk']], ['karusell', ['Hat Carousel', 'Hattkarusell']]],
  mys: [['garnkorg', ['Yarn Basket', 'Garnkorg']], ['fatolj', ['Knitting Chair', 'Stickfåtölj']], ['kamin', ['Little Stove', 'Liten kamin']], ['bokhylla', ['Bedtime Books', 'Godnattböcker']], ['tekanna', ['Cocoa Bar', 'Kakaobar']], ['sang', ['Display Bed', 'Skyltsäng']]],
  kappa: [['krokar', ['Coat Hooks', 'Kapphängare']], ['paraply', ['Umbrella Stand', 'Paraplyställ']], ['spegel', ['Tall Mirror', 'Hög spegel']], ['koffert', ['Travel Trunks', 'Resekoffertar']], ['flakt', ['Wind Machine', 'Vindmaskin']], ['snokula', ['Snow Window', 'Snöfönster']]],
  sko: [['lister', ['Shoe Wall', 'Skovägg']], ['pall', ['Fitting Stool', 'Provpall']], ['hammare', ['Cobbler Bench', 'Skomakarbänk']], ['matta', ['Test Track', 'Provbana']], ['putsare', ['Shoe Shiner', 'Skoputsare']], ['jattesko', ['Giant Boot', 'Jättestövel']]],
  sport: [['barr', ['Ballet Barre', 'Balettstång']], ['bollar', ['Ball Basket', 'Bollkorg']], ['studsmatta', ['Trampoline', 'Studsmatta']], ['pokaler', ['Trophy Shelf', 'Pokalhylla']], ['spegel', ['Dance Mirror', 'Dansspegel']], ['tavla', ['Scoreboard', 'Resultattavla']]],
  skraddare: [['slipsar', ['Tie Rack', 'Slipsställ']], ['matt', ['Measuring Podium', 'Måttpodium']], ['globus', ['Old Globe', 'Gammal jordglob']], ['klocka', ['Grandfather Clock', 'Golvur']], ['fatolj', ['Leather Chair', 'Skinnfåtölj']], ['tavla', ['Oil Portrait', 'Oljeporträtt']]],
  scen: [['sminkbord', ['Dressing Table', 'Sminkbord']], ['kista', ['Prop Chest', 'Rekvisitakista']], ['mask', ['Mask Wall', 'Maskvägg']], ['lampa', ['Spotlight', 'Strålkastare']], ['kuliss', ['Painted Forest', 'Målad skog']], ['rida', ['Red Curtain', 'Röd ridå']]],
  fest: [['podium', ['Bridal Podium', 'Brudpodium']], ['blommor', ['Flower Arch', 'Blomsterbåge']], ['tarta', ['Cake Table', 'Tårtbord']], ['flygel', ['White Piano', 'Vit flygel']], ['krona', ['Grand Chandelier', 'Stora ljuskronan']], ['trappa', ['Marble Stairs', 'Marmortrappa']]],
};
export const PERSONAL = {
  vind: [['odile', ['Odile', 'Odile'], ['Seamstress', 'Sömmerska']], ['pim', ['Pim', 'Pim'], ['Button sorter', 'Knappsorterare']]],
  klanning: [['fleur', ['Fleur', 'Fleur'], ['Shop assistant', 'Expedit']], ['basil', ['Basil', 'Basil'], ['Hem specialist', 'Fållspecialist']]],
  hatt: [['mirabel', ['Mirabel', 'Mirabel'], ['Hat maker', 'Hattmakare']], ['knut', ['Knut', 'Knut'], ['Feather finder', 'Fjäderletare']]],
  mys: [['tova', ['Tova', 'Tova'], ['Knitter', 'Stickare']], ['bram', ['Bram', 'Bram'], ['Cocoa maker', 'Kakaokokare']]],
  kappa: [['sten', ['Sten', 'Sten'], ['Coat cutter', 'Kapptillskärare']], ['ines', ['Ines', 'Ines'], ['Rain tester', 'Regnprovare']]],
  sko: [['gus', ['Gus', 'Gus'], ['Cobbler', 'Skomakare']], ['lilou', ['Lilou', 'Lilou'], ['Lace expert', 'Snörningsexpert']]],
  sport: [['kaya', ['Kaya', 'Kaya'], ['Stretch tester', 'Töjprovare']], ['otto', ['Otto', 'Otto'], ['Coach', 'Tränare']]],
  skraddare: [['edmund', ['Edmund', 'Edmund'], ['Master tailor', 'Mästerskräddare']], ['noor', ['Noor', 'Noor'], ['Pattern cutter', 'Mönsterklippare']]],
  scen: [['zaza', ['Zaza', 'Zaza'], ['Costume painter', 'Dräktmålare']], ['milo', ['Milo', 'Milo'], ['Prop builder', 'Rekvisitör']]],
  fest: [['celeste', ['Celeste', 'Celeste'], ['Bead artist', 'Pärlkonstnär']], ['hugo', ['Hugo', 'Hugo'], ['Champagne waiter', 'Bubbelservitör']]],
};

// symaskinen i varje affär går att byta tre gånger
export const MASKINER = [['trampa', ['Treadle Machine', 'Trampmaskin']], ['elektrisk', ['Humming Electric', 'Surrande elmaskin']], ['guld', ['Golden Machine', 'Guldmaskinen']]];

// ---------- tygerna: [id, namn, färgfamilj, känsla, mönster, färg 1, färg 2] ----------
// kalla: start | paket (köps i tygkatalogen) | farg (färgeriet) | knapp (guldknappar) | set (köpet Garden Party Set)
const T = (kalla, l) => l.map(([id, namn, farg, k, m, a, b]) => ({ id, namn, farg, k, m, a, b, kalla }));
export const TYGER = [
  ...T('start', [
    ['rodull', ['Robin Wool', 'Rödhakeull'], 'rod', 'mysig', 'slat', '#c8503e', '#e8705a'], ['grasbomull', ['Meadow Cotton', 'Ängsbomull'], 'gron', 'luft', 'slat', '#67a63e', '#86c04a'],
    ['himmel', ['Sky Linen', 'Himmelslinne'], 'bla', 'luft', 'slat', '#5a90dc', '#8cb8ec'], ['smor', ['Butter Cotton', 'Smörbomull'], 'gul', 'glad', 'slat', '#f0c84c', '#fbe28a'],
    ['mjolk', ['Milk Linen', 'Mjölklinne'], 'vit', 'fin', 'slat', '#f0e4cc', '#fff8ec'], ['kakao', ['Cocoa Canvas', 'Kakaoduk'], 'brun', 'tuff', 'slat', '#96643c', '#b98450'],
    ['pion', ['Peony Cotton', 'Pionbomull'], 'rosa', 'sot', 'slat', '#e88aa0', '#f6b4c0'], ['ljung', ['Heather Flannel', 'Ljungflanell'], 'lila', 'mysig', 'slat', '#a078c4', '#bf9cdc'],
  ]),
  ...T('paket', [
    ['picknick', ['Picnic Gingham', 'Picknickrutor'], 'rod', 'glad', 'ruta', '#d8584a', '#fff1e0'], ['prickgul', ['Ladybird Dots', 'Nyckelpigeprick'], 'rod', 'sot', 'prick', '#cc4438', '#fff1d8'],
    ['sjoman', ['Harbour Stripe', 'Hamnrand'], 'bla', 'tuff', 'rand', '#3d6cb8', '#fff8ec'], ['tradgard', ['Garden Print', 'Trädgårdstryck'], 'gron', 'sot', 'blom', '#4c8a36', '#f6d050'],
    ['denim', ['Workshop Denim', 'Verkstadsdenim'], 'bla', 'tuff', 'vav', '#4a6a9c', '#6c90c0'], ['skotsk', ['Highland Tartan', 'Höglandsrutor'], 'gron', 'mysig', 'tartan', '#3e7048', '#d8584a'],
    ['sockervadd', ['Candyfloss Stripe', 'Sockervaddsrand'], 'rosa', 'glad', 'rand', '#f090ac', '#fff0f0'], ['syren', ['Lilac Bloom', 'Syrenblom'], 'lila', 'luft', 'blom', '#b088d4', '#f4e4fa'],
    ['korsbar', ['Honeycomb', 'Bikaka'], 'gul', 'mysig', 'kaka', '#e0a030', '#f8d468'], ['tidning', ['Newsprint', 'Tidningstryck'], 'vit', 'glad', 'text', '#f0e4cc', '#8a7a70'],
    ['tweed', ['Hedgehog Tweed', 'Igelkottstweed'], 'brun', 'tuff', 'fisk', '#8a6244', '#b48c64'], ['spets', ['Old Lace', 'Gammal spets'], 'vit', 'fin', 'spets', '#f4ecd8', '#d8c8ac'],
    ['mint', ['Mint Dots', 'Mintprickar'], 'gron', 'glad', 'prick', '#7cc4a0', '#f4fff0'], ['citron', ['Lemon Grove', 'Citronlund'], 'gul', 'luft', 'frukt', '#fbe28a', '#6aa840'],
    ['vinrod', ['Theatre Velvet', 'Teatersammet'], 'rod', 'fin', 'sammet', '#8c2636', '#b84050'], ['hav', ['Ocean Wave', 'Havsvåg'], 'bla', 'luft', 'vag', '#3e9ad0', '#a8e4f0'],
    ['kastanj', ['Chestnut Cord', 'Kastanjemanchester'], 'brun', 'mysig', 'manch', '#7c4a2a', '#a46a3a'], ['duva', ['Dove Pinstripe', 'Duvkritstreck'], 'vit', 'fin', 'krit', '#c8c0b4', '#f4ecdc'],
    ['hallon', ['Raspberry Heart', 'Hallonhjärta'], 'rosa', 'sot', 'hjarta', '#d8507c', '#ffd0dc'], ['plommon', ['Plum Check', 'Plommonruta'], 'lila', 'tuff', 'ruta', '#6c4494', '#b890d8'],
  ]),
  ...T('farg', [
    ['indigo', ['Indigo Night', 'Indigonatt'], 'bla', 'fin', 'slat', '#2c4684', '#4a68ac'], ['saffran', ['Saffron Silk', 'Saffranssiden'], 'gul', 'fin', 'siden', '#e8982c', '#ffd070'],
    ['smaragd', ['Emerald Silk', 'Smaragdsiden'], 'gron', 'fin', 'siden', '#1e7a5c', '#5cc09c'], ['korall', ['Coral Reef', 'Korallrev'], 'rosa', 'luft', 'vag', '#f07860', '#ffc4a8'],
    ['batik', ['Pond Batik', 'Dammbatik'], 'gron', 'luft', 'batik', '#3c8c84', '#a0dccc'], ['solnedgang', ['Sunset Ombre', 'Solnedgång'], 'rod', 'luft', 'ombre', '#e8604c', '#f6c050'],
    ['blabar', ['Blueberry Dots', 'Blåbärsprick'], 'bla', 'sot', 'prick', '#3c508c', '#b8d0ff'], ['rost', ['Fox Rust', 'Rävrost'], 'brun', 'glad', 'slat', '#b8602c', '#dc8c4c'],
    ['lavendel', ['Lavender Silk', 'Lavendelsiden'], 'lila', 'fin', 'siden', '#9c80cc', '#d8c4f0'], ['mossa', ['Forest Moss', 'Skogsmossa'], 'gron', 'tuff', 'vav', '#506c38', '#7c9850'],
    ['ros', ['Rose Garden', 'Rosengård'], 'rosa', 'fin', 'blom', '#e08098', '#a02c50'], ['kanel', ['Cinnamon Swirl', 'Kanelsnurr'], 'brun', 'sot', 'snurr', '#a8683c', '#f0d0a0'],
    ['is', ['Frost Lace', 'Frostspets'], 'vit', 'luft', 'spets', '#dcecf4', '#a8c8dc'], ['granat', ['Pomegranate', 'Granatäpple'], 'rod', 'glad', 'frukt', '#b8283c', '#ffb45c'],
    ['ang', ['Buttercup Field', 'Smörblomsfält'], 'gul', 'sot', 'blom', '#f0c040', '#ffffff'], ['natt', ['Night Garden', 'Nattträdgård'], 'lila', 'glad', 'blom', '#402c64', '#f0a0c8'],
    ['persika', ['Peach Fuzz', 'Persikoludd'], 'rosa', 'mysig', 'sammet', '#f0a080', '#ffc8a8'], ['regn', ['Rainy Window', 'Regnfönster'], 'bla', 'mysig', 'krit', '#5c7c94', '#b4d0dc'],
    ['tiger', ['Paper Tiger', 'Papperstiger'], 'gul', 'tuff', 'tiger', '#e8a038', '#5c3420'], ['havre', ['Oat Knit', 'Havrestick'], 'vit', 'mysig', 'stick', '#e4d0a8', '#c8a878'],
    ['rubin', ['Ruby Knit', 'Rubinstick'], 'rod', 'tuff', 'stick', '#a82c38', '#d85c58'], ['druva', ['Grape Vine', 'Druvranka'], 'lila', 'sot', 'frukt', '#7c4c9c', '#8cc060'],
    ['ek', ['Oak Bark', 'Ekbark'], 'brun', 'fin', 'siden', '#6c4430', '#b08860'], ['parla', ['Pearl Satin', 'Pärlsatin'], 'vit', 'sot', 'siden', '#f4e0dc', '#ffffff'],
  ]),
  ...T('knapp', [
    ['galax', ['Galaxy', 'Galax'], 'lila', 'luft', 'stjarn', '#38285c', '#ffe89c'], ['guld', ['Spun Gold', 'Guldtråd'], 'gul', 'fin', 'guld', '#d8a030', '#fff0a0'],
    ['katt', ['Bobbin Print', 'Bobbintryck'], 'rosa', 'glad', 'katt', '#f4b0b8', '#5c3a44'], ['pafagel', ['Peacock Eye', 'Påfågelsöga'], 'bla', 'glad', 'oga', '#1e6c84', '#f0c040'],
    ['regnbage', ['Rainbow Weave', 'Regnbågsväv'], 'rod', 'glad', 'regnb', '#e8604c', '#5a90dc'], ['tarta', ['Cake Slice', 'Tårtbit'], 'brun', 'glad', 'tarta', '#f0d0a0', '#a04c50'],
    ['dimma', ['Moon Mist', 'Måndimma'], 'vit', 'mysig', 'stjarn', '#c8d0e0', '#ffffff'], ['drake', ['Dragon Scale', 'Drakfjäll'], 'gron', 'tuff', 'fjall', '#2c7c4c', '#88d070'],
  ]),
  ...T('set', [
    ['g_rosor', ['Climbing Roses', 'Klätterrosor'], 'rosa', 'fin', 'blom', '#f8d8d0', '#d84868'], ['g_vispgras', ['Herb Bed', 'Kryddland'], 'gron', 'tuff', 'blom', '#7c9c58', '#e8f0b8'],
    ['g_bi', ['Busy Bees', 'Flitiga bin'], 'gul', 'glad', 'bin', '#fbdc78', '#4c3020'], ['g_dagg', ['Morning Dew', 'Morgondagg'], 'bla', 'sot', 'prick', '#a0d0e8', '#ffffff'],
    ['g_jordgubb', ['Strawberry Patch', 'Jordgubbsland'], 'rod', 'sot', 'frukt', '#e85c5c', '#6cb050'], ['g_iris', ['Iris Pond', 'Irisdamm'], 'lila', 'luft', 'blom', '#8c78c8', '#f8e070'],
    ['g_kruka', ['Terracotta', 'Terrakotta'], 'brun', 'tuff', 'ruta', '#c07048', '#f0c8a0'], ['g_pras', ['Daisy Chain', 'Prästkragar'], 'vit', 'sot', 'blom', '#f8f0dc', '#f0b830'],
  ]),
];
export const TYG = Object.fromEntries(TYGER.map((t) => [t.id, t]));
export const TYG_START = TYGER.filter((t) => t.kalla === 'start').map((t) => t.id);
export const TYG_PAKET = TYGER.filter((t) => t.kalla === 'paket').map((t) => t.id);
export const TYG_FARG = TYGER.filter((t) => t.kalla === 'farg').map((t) => t.id);
export const TYG_KNAPP = TYGER.filter((t) => t.kalla === 'knapp').map((t) => t.id);
export const TYG_SET = TYGER.filter((t) => t.kalla === 'set').map((t) => t.id);

// ---------- önskemålen: en liten gåta per kund. k = känslan kunden egentligen vill ha ----------
export const ONSKEMAL = [
  { k: 'glad', t: ['I am going to a garden party with far too many goats.', 'Jag ska på trädgårdsfest med alldeles för många getter.'] },
  { k: 'tuff', t: ['My dog chews on everything I own. Help!', 'Min hund tuggar på allt jag äger. Hjälp!'] },
  { k: 'fin', t: ['I am meeting the mayor and must look important.', 'Jag ska träffa borgmästaren och måste se viktig ut.'] },
  { k: 'mysig', t: ['My house is so drafty that the soup gets cold.', 'Det drar så mycket hemma att soppan kallnar.'] },
  { k: 'luft', t: ['It is so hot that my ice cream left without me.', 'Det är så varmt att min glass gick utan mig.'] },
  { k: 'sot', t: ['I want to look like a cupcake, but a serious one.', 'Jag vill se ut som en muffin, fast en allvarlig.'] },
  { k: 'tuff', t: ['Elegant would be nice, but I will be climbing trees.', 'Fint vore trevligt, men jag ska klättra i träd.'] },
  { k: 'mysig', t: ['I need something to wear while reading in the bath. Empty bath!', 'Jag vill ha något att läsa i badkaret i. Tomt badkar!'] },
  { k: 'fin', t: ['My cat is having her portrait painted and I must match.', 'Min katt ska porträtteras och jag måste passa ihop med henne.'] },
  { k: 'glad', t: ['I am the only clown at a very boring office.', 'Jag är den enda clownen på ett väldigt tråkigt kontor.'] },
  { k: 'luft', t: ['I fly kites for a living. Sometimes they fly me.', 'Jag flyger drake som yrke. Ibland flyger den mig.'] },
  { k: 'sot', t: ['My grandchildren say I need more bunnies in my life.', 'Barnbarnen säger att jag behöver fler kaniner i mitt liv.'] },
  { k: 'fin', t: ['Tonight I dine with a duchess. Or a very polite goose.', 'I kväll äter jag med en hertiginna. Eller en mycket artig gås.'] },
  { k: 'tuff', t: ['I move pianos. Mostly up stairs. Mostly by mistake.', 'Jag flyttar pianon. Mest uppför trappor. Mest av misstag.'] },
  { k: 'mysig', t: ['Winter came early and it brought its friends.', 'Vintern kom tidigt och tog med sig sina vänner.'] },
  { k: 'glad', t: ['The accordion club picked me as its star tonight!', 'Dragspelsklubben har valt mig till kvällens stjärna!'] },
  { k: 'luft', t: ['I need to spin on a dance floor without falling over.', 'Jag måste kunna snurra på dansgolvet utan att ramla.'] },
  { k: 'sot', t: ['I am going to ask my best friend to share my umbrella.', 'Jag ska fråga min bästa vän om vi kan dela paraply.'] },
  { k: 'fin', t: ['I inherited a staircase. I want to walk down it properly.', 'Jag har ärvt en trappa. Jag vill gå nedför den ordentligt.'] },
  { k: 'tuff', t: ['The hens peck at everything. The rooster is worse.', 'Hönsen pickar på allt. Tuppen är värre.'] },
  { k: 'mysig', t: ['I will sit on a bench all day and wait for owls.', 'Jag ska sitta på en bänk hela dagen och vänta på ugglor.'] },
  { k: 'glad', t: ['It is my birthday for the third time this month.', 'Jag fyller år för tredje gången den här månaden.'] },
  { k: 'luft', t: ['I am sailing around the pond. All the way around!', 'Jag ska segla runt dammen. Hela vägen runt!'] },
  { k: 'sot', t: ['My teddy has a tea party and there is a dress code.', 'Min nalle har tebjudning och det är klädkod.'] },
  { k: 'fin', t: ['I am going to the opera to sleep, but beautifully.', 'Jag ska på operan för att sova, men vackert.'] },
  { k: 'tuff', t: ['I dig for treasure. So far: eleven spoons.', 'Jag gräver efter skatter. Hittills: elva skedar.'] },
  { k: 'mysig', t: ['I lost a bet and must sleep in a tent in November.', 'Jag förlorade ett vad och måste tälta i november.'] },
  { k: 'glad', t: ['I want people to smile before I tell the joke.', 'Jag vill att folk ler innan jag har berättat vitsen.'] },
  { k: 'luft', t: ['I run for the tram every day. The tram is winning.', 'Jag springer efter spårvagnen varje dag. Vagnen leder.'] },
  { k: 'sot', t: ['I am moving in next door and want to be liked at once.', 'Jag flyttar in här intill och vill bli omtyckt på en gång.'] },
  { k: 'fin', t: ['My violin has a velvet case. I look poor next to it.', 'Min fiol har ett sammetsfodral. Jag ser fattig ut bredvid.'] },
  { k: 'tuff', t: ['I teach thirty children to paint. At the same time.', 'Jag lär trettio barn att måla. Samtidigt.'] },
  { k: 'mysig', t: ['I am a lighthouse keeper and the stairs are icy.', 'Jag är fyrvaktare och trapporna är isiga.'] },
  { k: 'glad', t: ['The parade needs someone at the front who cannot march.', 'Paraden behöver någon längst fram som inte kan marschera.'] },
  { k: 'luft', t: ['I want to feel like laundry on a sunny day.', 'Jag vill känna mig som tvätt en solig dag.'] },
  { k: 'sot', t: ['I wrote a poem about jam and will read it aloud.', 'Jag har skrivit en dikt om sylt och ska läsa den högt.'] },
  { k: 'fin', t: ['I sell very small paintings to very tall people.', 'Jag säljer mycket små tavlor till mycket långa människor.'] },
  { k: 'tuff', t: ['My bicycle has no brakes, only opinions.', 'Min cykel har inga bromsar, bara åsikter.'] },
  { k: 'mysig', t: ['The baker starts at four in the morning. I am the baker.', 'Bagaren börjar klockan fyra på morgonen. Jag är bagaren.'] },
  { k: 'glad', t: ['I am judging a pie contest and want to be remembered.', 'Jag är domare i en pajtävling och vill bli ihågkommen.'] },
];
// säger kunden framför spegeln, efter antal hjärtan
export const REPLIK = [
  ['Well... it does have a shape.', 'Tja ... den har i alla fall en form.'],
  ['Not what I dreamed of, but I like it!', 'Inte som jag drömde om, men jag gillar det!'],
  ['Oh, this is lovely!', 'Åh, vad fint!'],
  ['It is perfect! I will never take it off!', 'Det är perfekt! Jag tar aldrig av mig det!'],
];
// sällskap som beställer tre likadana (funktionen Sällskap)
export const SALLSKAP = [
  ['The Accordion Orchestra', 'Dragspelsorkestern'], ['The Bakers of Bridge Street', 'Bagarna på Brogatan'], ['The Three Lost Tourists', 'Tre vilsna turister'],
  ['The Chess Club', 'Schackklubben'], ['The Goose Choir', 'Gåskören'], ['The Midnight Postmen', 'Midnattsposten'], ['The Tea Tasters', 'Teprovarna'],
];
// platser som beställer kollektioner till sybordet
export const BESTALLARE = [
  ['The Harbour Hotel', 'Hamnhotellet'], ['The Little Theatre', 'Lilla teatern'], ['The School on the Hill', 'Skolan på kullen'], ['The Railway Café', 'Järnvägskaféet'],
  ['The Circus', 'Cirkusen'], ['The Weather Office', 'Väderkontoret'], ['The Boat Club', 'Båtklubben'], ['The Museum', 'Museet'],
];
export const NAMN1 = ['Velvet', 'Button', 'Clover', 'Poppy', 'Linen', 'Maple', 'Biscuit', 'Willow', 'Pepper', 'Daisy', 'Copper', 'Honey', 'Misty', 'Ruby', 'Cotton', 'Juniper'];
export const NAMN2 = ['Needle', 'Thimble', 'Stitch', 'Ribbon', 'Spool', 'Lace', 'Tweed', 'Bobbin', 'Pocket', 'Ruffle', 'Tassel', 'Hem'];
// namn från andra spelare visas bara om de är ur listorna ovan, aldrig fri text
export const rentNamn = (n) => { const d = String(n ?? '').split(' '); return d.length === 2 && NAMN1.includes(d[0]) && NAMN2.includes(d[1]) ? d.join(' ') : 'Button Thimble'; };
