
// ======================================================
// FAUNA – PILNAS JAVASCRIPT KODAS
// ======================================================

// 1. GYVŪNŲ DUOMENYS

const animalGroups = {
  forest: [
    ["Lapė","Vulpes vulpes","🦊","Gudrus ir vikrus miško gyvūnas.","Graužikai, vabzdžiai, uogos","Europa, Azija, Šiaurės Amerika","45–90 cm","2–5 metai gamtoje","Lapės girdi po sniegu judančius graužikus."],
    ["Vilkas","Canis lupus","🐺","Dažnai gyvena ir medžioja gaujomis.","Daugiausia mėsa","Europa, Azija, Šiaurės Amerika","1–1,6 m","6–8 metai gamtoje","Vilkai bendrauja kaukdami."],
    ["Lokys","Ursus arctos","🐻","Didelis ir stiprus miško gyventojas.","Augalai, vabzdžiai, žuvys ir mėsa","Europa, Azija, Šiaurės Amerika","Priklauso nuo populiacijos","20–30 metų","Žiemą rudieji lokiai ilgai ilsisi."],
    ["Voverė","Sciurus vulgaris","🐿️","Puikiai laipioja medžiais.","Riešutai, sėklos, grybai","Europa ir Azija","20–25 cm","Keleri metai","Voverės paslepia maisto atsargas."],
    ["Ežys","Erinaceus europaeus","🦔","Nuo pavojų ginasi spygliais.","Vabzdžiai, sliekai, sraigės","Europa","20–30 cm","3–5 metai","Ežys susisuka į kamuoliuką."],
    ["Briedis","Alces alces","🫎","Vienas didžiausių miško žinduolių.","Lapai, ūgliai, vandens augalai","Europa, Azija, Šiaurės Amerika","Iki 2 m ties pečiais","10–15 metų","Briedžiai labai gerai plaukia."]
  ],
  water: [
    ["Delfinas","Tursiops truncatus","🐬","Protingas ir socialus jūrų žinduolis.","Žuvys ir kalmarai","Pasaulio jūros","2–4 m","Keliasdešimt metų","Delfinai naudoja echolokaciją."],
    ["Banginis","Megaptera novaeangliae","🐋","Vienas didžiausių pasaulio gyvūnų.","Kriliai ir mažos žuvys","Pasaulio vandenynai","12–16 m","Keliasdešimt metų","Kuprotieji banginiai skleidžia sudėtingus garsus."],
    ["Ryklys","Carcharodon carcharias","🦈","Plėšri kremzlinė žuvis.","Žuvys ir jūrų gyvūnai","Vandenynai","3–5 m","Keli dešimtmečiai","Rykliai gali aptikti elektrinius signalus."],
    ["Vėžlys","Chelonia mydas","🐢","Didžiąją gyvenimo dalį praleidžia jūroje.","Jūrų žolės","Šiltos jūros","Kiautas apie 1 m","Keliasdešimt metų","Jūriniai vėžliai kiaušinius deda sausumoje."],
    ["Aštuonkojis","Octopus vulgaris","🐙","Turi aštuonias lanksčias rankas.","Moliuskai ir vėžiagyviai","Jūros","Rankų skėtra virš 1 m","1–2 metai","Aštuonkojai gali keisti spalvą."],
    ["Ruonis","Phoca vitulina","🦭","Puikiai plaukiojantis jūrų žinduolis.","Žuvys","Šiaurės pusrutulis","1,4–1,9 m","20–30 metų","Ruoniai gali ilgai sulaikyti kvėpavimą."]
  ],
  farm: [
    ["Karvė","Bos taurus","🐄","Vienas žinomiausių ūkio gyvūnų.","Žolė ir šienas","Visas pasaulis","Priklauso nuo veislės","15–20 metų","Karvės atrajoja maistą."],
    ["Arklys","Equus caballus","🐎","Greitas ir stiprus gyvūnas.","Žolė ir šienas","Visas pasaulis","Priklauso nuo veislės","25–30 metų","Arkliai gali ilsėtis stovėdami."],
    ["Avis","Ovis aries","🐑","Gerai pažįstamas naminis gyvūnas.","Žolė ir augalai","Visas pasaulis","Priklauso nuo veislės","10–12 metų","Avys atpažįsta kitų avių veidus."],
    ["Ožka","Capra hircus","🐐","Smalsus ir judrus ūkio gyvūnas.","Žolė, lapai, ūgliai","Visas pasaulis","Priklauso nuo veislės","10–15 metų","Ožkos puikiai laipioja."],
    ["Kiaulė","Sus domesticus","🐖","Protingas ir socialus naminis gyvūnas.","Įvairus maistas","Visas pasaulis","Priklauso nuo veislės","10–15 metų","Kiaulės turi gerą uoslę."],
    ["Višta","Gallus gallus domesticus","🐔","Dažnas ūkiuose gyvenantis paukštis.","Grūdai, sėklos, vabzdžiai","Visas pasaulis","Priklauso nuo veislės","5–10 metų","Viščiukai bendrauja dar prieš išsiritimą."]
  ],
  jungle: [
    ["Tigras","Panthera tigris","🐅","Didelė laukinė katė su juodais dryžiais.","Mėsa","Azija","Iki kelių metrų","10–15 metų","Kiekvieno tigro dryžiai unikalūs."],
    ["Beždžionė","Macaca mulatta","🐒","Daug laiko praleidžia medžiuose.","Vaisiai, sėklos ir kitas maistas","Azija","45–65 cm","Virš 20 metų","Makakos gyvena socialinėmis grupėmis."],
    ["Orangutanas","Pongo pygmaeus","🦧","Didžioji tropinių miškų žmogbeždžionė.","Daugiausia vaisiai","Borneo sala","Priklauso nuo lyties","35–45 metai","Orangutanai gali naudoti įrankius."],
    ["Tinginys","Bradypus variegatus","🦥","Lėtai juda ir daug laiko praleidžia medžiuose.","Lapai","Centrinė ir Pietų Amerika","40–70 cm","Daugiau kaip 10 metų","Tinginiai daug laiko praleidžia kabėdami."],
    ["Jaguaras","Panthera onca","🐆","Stiprus tropinių miškų plėšrūnas.","Mėsa","Centrinė ir Pietų Amerika","1–1,9 m","10–15 metų","Jaguarai gerai plaukia."],
    ["Papūga","Ara ararauna","🦜","Spalvingas tropinių kraštų paukštis.","Vaisiai, riešutai, sėklos","Pietų Amerika","Iki 85 cm","Virš 30 metų","Papūgos turi stiprius snapus."]
  ],
  savanna: [
    ["Liūtas","Panthera leo","🦁","Vienas žinomiausių savanos plėšrūnų.","Mėsa","Afrika","Patinai gali sverti virš 180 kg","10–15 metų","Liūtai dažnai gyvena grupėmis."],
    ["Žirafa","Giraffa camelopardalis","🦒","Aukščiausias sausumos gyvūnas.","Medžių lapai","Afrika","Iki 6 m","20–25 metai","Žirafų kakle yra septyni slanksteliai."],
    ["Zebras","Equus quagga","🦓","Atpažįstamas iš juodų ir baltų dryžių.","Žolė","Afrika","Apie 1,3 m ties pečiais","20–25 metai","Kiekvieno zebro dryžiai skirtingi."],
    ["Dramblys","Loxodonta africana","🐘","Didžiausias sausumos žinduolis.","Augalai","Afrika","Iki 4 m ties pečiais","60–70 metų","Drambliai straubliu paima mažus daiktus."],
    ["Gepardas","Acinonyx jubatus","🐆","Greičiausias sausumos žinduolis.","Mėsa","Afrika","1–1,5 m kūno ilgio","10–12 metų","Gepardai labai greitai bėga trumpais atstumais."],
    ["Hiena","Crocuta crocuta","🐾","Dažnai gyvena didelėmis grupėmis.","Mėsa","Afrika","1–1,6 m","Apie 20 metų","Hienos turi stiprius žandikaulius."]
  ],
  desert: [
    ["Kupranugaris","Camelus dromedarius","🐪","Puikiai prisitaikęs prie karštų dykumų.","Augalai","Šiaurės Afrika ir Azija","Iki 2 m ties pečiais","40–50 metų","Kuproje kaupia riebalus, ne vandenį."],
    ["Fenekas","Vulpes zerda","🦊","Maža dykumų lapė didelėmis ausimis.","Vabzdžiai ir smulkūs gyvūnai","Šiaurės Afrika","24–41 cm","Apie 10 metų","Didelės ausys padeda atiduoti šilumą."],
    ["Skorpionas","Androctonus australis","🦂","Turi žnyples ir geluonį.","Vabzdžiai","Šiaurės Afrika","Apie 10 cm","Keleri metai","Skorpionai švyti ultravioletinėje šviesoje."],
    ["Gyvatė","Cerastes cerastes","🐍","Prisitaikiusi prie karštų vietovių.","Smulkūs gyvūnai","Šiaurės Afrika","30–60 cm","Priklauso nuo rūšies","Gyvatės aplinką tyrinėja liežuviu."],
    ["Driežas","Uromastyx aegyptia","🦎","Dažnai šildosi saulėje.","Daugiausia augalai","Šiaurės Afrika ir Azija","Iki 75 cm","Virš 15 metų","Driežai šildosi saulėje reguliuodami kūno temperatūrą."],
    ["Strutis","Struthio camelus","🐦","Didžiausias šiuolaikinis paukštis.","Augalai ir vabzdžiai","Afrika","Iki 2,7 m","30–40 metų","Stručiai neskraido, bet labai greitai bėga."]
  ],
  cold: [
    ["Baltasis lokys","Ursus maritimus","🐻‍❄️","Didelis Arkties plėšrūnas.","Daugiausia ruoniai","Arktis","Didelis žinduolis","20–25 metai","Po šviesiu kailiu oda yra tamsi."],
    ["Pingvinas","Aptenodytes forsteri","🐧","Neskraido, bet puikiai plaukia.","Žuvys ir kriliai","Antarktida","1,1–1,3 m","15–20 metų","Pingvinai prisitaikę prie šalčio."],
    ["Ruonis","Phoca vitulina","🦭","Turi riebalų sluoksnį, saugantį nuo šalčio.","Žuvys","Šiaurės pusrutulis","1,4–1,9 m","20–30 metų","Ruoniai ilgai sulaiko kvėpavimą."],
    ["Arktinė lapė","Vulpes lagopus","🦊","Tankus kailis saugo ją nuo šalčio.","Smulkūs gyvūnai","Arktis","45–70 cm","3–6 metai","Kailio spalva gali keistis pagal sezoną."],
    ["Vėplys","Odobenus rosmarus","🦭","Atpažįstamas iš ilgų ilčių.","Moliuskai","Arktis","Iki kelių metrų","30–40 metų","Vėpliai iltimis remiasi į ledą."],
    ["Šiaurės elnias","Rangifer tarandus","🦌","Gyvena šaltuose šiaurės regionuose.","Kerpės ir augalai","Šiauriniai kraštai","Priklauso nuo populiacijos","10–15 metų","Ragus gali turėti ir patinai, ir patelės."]
  ],
  birds: [
    ["Pelėda","Bubo bubo","🦉","Naktinis paukštis didelėmis akimis.","Smulkūs gyvūnai","Europa ir Azija","Sparnų plotis iki 1,9 m","Keliasdešimt metų","Pelėdos gali skristi labai tyliai."],
    ["Papūga","Ara ararauna","🦜","Spalvingas ir dažnai garsus paukštis.","Vaisiai, riešutai, sėklos","Pietų Amerika","Iki 85 cm","Virš 30 metų","Papūgos skleidžia įvairius garsus."],
    ["Povas","Pavo cristatus","🦚","Žinomas dėl spalvingų uodegos plunksnų.","Augalai ir vabzdžiai","Pietų Azija","Ilga puošni uodega","10–20 metų","Patinai išskleidžia spalvingas plunksnas."],
    ["Erelis","Aquila chrysaetos","🦅","Stiprus plėšrus paukštis.","Smulkūs ir vidutiniai gyvūnai","Europa, Azija, Šiaurės Amerika","Sparnų plotis iki 2,3 m","20–30 metų","Ereliai labai gerai mato."],
    ["Gandras","Ciconia ciconia","🐦","Gerai pažįstamas migruojantis paukštis.","Vabzdžiai, varliagyviai","Europa, Afrika ir Azija","Apie 1 m","Virš 20 metų","Gandrai migruoja didelius atstumus."],
    ["Genys","Dendrocopos major","🐦","Snapu kala medžių kamienus.","Vabzdžiai ir sėklos","Europa ir Azija","20–25 cm","Keleri metai","Geniai ieško vabzdžių po medžių žieve."]
  ]
};

// 2. GYVŪNŲ OBJEKTAI

const habitats = {
  forest:"Miškai ir jų pakraščiai",
  water:"Jūros, vandenynai ir pakrantės",
  farm:"Ūkiai ir ganyklos",
  jungle:"Atogrąžų miškai",
  savanna:"Savanos ir žolynai",
  desert:"Dykumos ir sausos vietovės",
  cold:"Šaltieji kraštai",
  birds:"Įvairios paukščių buveinės"
};

const animals = Object.entries(animalGroups).flatMap(
  ([category, group]) => group.map((item, index) => ({
    id:`${category}-${index}`,
    category,
    name:item[0],
    latin:item[1],
    symbol:item[2],
    description:item[3],
    diet:item[4],
    region:item[5],
    size:item[6],
    lifespan:item[7],
    fact:item[8],
    habitat:habitats[category]
  }))
);

// JSON, kopijavimas, sumavimas ir unikalūs elementai

const faunaJSON = JSON.stringify({
  title:"FAUNA",
  categories:Object.keys(animalGroups)
});

const faunaData = JSON.parse(faunaJSON);
const copyAnimal = animal => ({...animal});

function animalLabel({name="Gyvūnas",latin="Nenurodyta"}={}) {
  return `${name} (${latin})`;
}

function getFaunaStatistics(list=[]) {
  return {
    total:list.length,
    unique:new Set(list.map(animal => animal.latin)).size,
    categories:faunaData.categories.length
  };
}

// 3. ATSKIRI PAUKŠČIŲ PIEŠINIAI

const birdArtwork = {
  "Struthio camelus":`
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="51" cy="72" rx="35" ry="25" fill="#90644b"/>
      <ellipse cx="42" cy="66" rx="20" ry="17" fill="#ad8261"/>
      <path d="M75 66 Q86 44 77 23 Q74 17 80 16 Q91 17 86 29 Q90 52 85 65Z" fill="#bd9273"/>
      <ellipse cx="81" cy="17" rx="12" ry="9" fill="#b98b6d"/>
      <path d="M91 16 L106 20 L91 24Z" fill="#e4a36a"/>
      <circle cx="84" cy="15" r="2.5" fill="#272421"/>
      <path d="M43 88 L38 109 M62 90 L68 109" fill="none" stroke="#a9785b" stroke-width="4" stroke-linecap="round"/>
      <path d="M38 109 L27 112 M38 109 L44 113 M68 109 L58 112 M68 109 L75 112" fill="none" stroke="#a9785b" stroke-width="3" stroke-linecap="round"/>
      <path d="M23 64 L9 53 L17 77Z" fill="#6d4c3b"/>
    </svg>`,

  "Ciconia ciconia":`
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 78 Q20 62 34 48 Q50 37 68 49 L74 25 Q72 13 80 12 Q89 13 87 24 L82 67 Q78 85 56 89Z" fill="#fffdf4" stroke="#a8b2a6" stroke-width="1.5"/>
      <path d="M42 52 Q62 48 75 66 Q62 85 46 75Z" fill="#313944"/>
      <path d="M83 18 L111 24 L83 28Z" fill="#df533e"/>
      <circle cx="81" cy="17" r="2.4" fill="#242d2c"/>
      <path d="M53 87 L49 109 M69 85 L72 109" fill="none" stroke="#d9533a" stroke-width="4" stroke-linecap="round"/>
      <path d="M49 109 L37 112 M72 109 L82 112" fill="none" stroke="#d9533a" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

  "Dendrocopos major":`
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="77" y="5" width="18" height="110" rx="5" fill="#91705b"/>
      <path d="M82 13 L86 29 M83 48 L91 63 M80 83 L88 101" fill="none" stroke="#bda18b" stroke-width="3"/>
      <path d="M62 81 Q33 78 38 49 Q44 27 65 33 Q77 42 68 65Z" fill="#272f32"/>
      <path d="M46 42 Q53 36 65 47 L59 70 Q45 65 46 42Z" fill="#f7f3e7"/>
      <path d="M59 35 Q50 22 62 15 Q70 13 77 21 L71 39Z" fill="#222c30"/>
      <path d="M62 15 Q67 8 75 12 L77 22 L69 23Z" fill="#cb383b"/>
      <path d="M77 22 L102 27 L76 29Z" fill="#696a60"/>
      <circle cx="70" cy="21" r="2.6" fill="#f7f3e7"/>
      <path d="M54 78 L44 106 L38 113 M65 73 L72 103 L83 108" fill="none" stroke="#3b4141" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 81 L37 95 L27 104" fill="none" stroke="#272f32" stroke-width="7" stroke-linecap="round"/>
    </svg>`,

  "Crocuta crocuta":`
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 86 Q24 73 36 72 L59 70 Q71 55 88 58 Q96 60 101 68 Q105 75 101 82 Q97 88 91 89 L76 90 Q67 100 52 100 L33 100 Q25 100 20 95 Q16 91 18 86Z" fill="#b69463"/>
      <path d="M37 73 Q42 63 52 59 Q59 56 67 57 Q74 58 80 62 L87 57 Q96 51 105 56 Q110 59 111 65 Q112 71 107 76 L101 82" fill="#c5a172"/>
      <path d="M71 59 Q73 48 83 45 Q92 42 99 47 Q105 52 103 61" fill="#b69463"/>
      <path d="M82 46 L89 36 L97 45" fill="#8f6e49"/>
      <circle cx="92" cy="55" r="2.5" fill="#2a241e"/>
      <path d="M96 61 Q101 63 102 68 Q99 69 96 67" fill="#2a241e"/>
      <path d="M52 72 L43 59 M66 69 L58 55 M80 68 L74 57" stroke="#7d5e3b" stroke-width="4" stroke-linecap="round"/>
      <path d="M35 97 L33 111 M52 99 L51 112 M73 92 L74 110 M88 90 L90 108" fill="none" stroke="#7a5b39" stroke-width="5" stroke-linecap="round"/>
      <path d="M31 111 L24 114 M33 111 L39 114 M49 112 L43 116 M51 112 L57 116 M72 110 L66 114 M74 110 L80 114 M88 108 L82 112 M90 108 L96 112" fill="none" stroke="#7a5b39" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 82 Q17 76 19 68 Q21 61 28 59 Q35 57 40 62" fill="#a68457"/>
    </svg>`
};

function getAnimalArtwork(animal) {
  return birdArtwork[animal.latin] ||
    `<span class="animal-symbol">${animal.symbol}</span>`;
}

// 4. VIDEO ŠALTINIAI

const wikimediaVideos = {
  "Vulpes vulpes":"Red fox hunting.webm",
  "Canis lupus":"Italian wolves (Canis lupus italicus).webm",
  "Ursus arctos":"Brown Bear (Ursus arctos).webm",
  "Sciurus vulgaris":"Red Squirrel (Sciurus vulgaris).webm",
  "Erinaceus europaeus":"Erinaceus europaeus - dkrb(1).webm",
  "Alces alces":"Moose (Alces Alces) in Seedskadee National Wildlife Refuge.webm",
  "Tursiops truncatus":"Planete Sauvage 20180608 03.webm",
  "Megaptera novaeangliae":"032 Humpback whale lobtailing in slow motion Video by Giles Laurent.webm",
  "Carcharodon carcharias":"Playing with a great white shark.webm",
  "Chelonia mydas":"Grüne Schildkröte. Chelónia mýdas. Зелёная черепаха. DSCF0060.webm",
  "Octopus vulgaris":"Octopus Vulgaris - Poulpe commun.webm",
  "Phoca vitulina":"Harbor seals (Phoca vitulina).webm",
  "Bos taurus":"2020-09-30 — Koeien, etend.webm",
  "Equus caballus":"2022-08-09 POKLJUKA PERISSODACTYLA Equus caballus KONJ.webm",
  "Ovis aries":"The Sheep of Stonehenge.webm",
  "Capra hircus":"Goats video.webm",
  "Sus domesticus":"Spotted pig AppletonFarms Massachusetts.webm",
  "Gallus gallus domesticus":"Animals (20210505-FPAC-KLS-001).webm",
  "Macaca mulatta":"Rhesus macaque - 20160710.webm",
  "Pongo pygmaeus":"Video wild orangutan Borneo.webm",
  "Panthera onca":"Pantanal Jaguar (Panthera onca).webm",
  "Ara ararauna":"Presidente Venceslau - Araras-canindé na área urbana - 4.webm",
  "Panthera leo":"Lion (Panthera leo).webm",
  "Giraffa camelopardalis":"Giraffe eating leaves.webm",
  "Equus quagga":"Plains Zebra (Equus quagga burchellii) coming to drink ....webm",
  "Loxodonta africana":"African bush elephants (Loxodonta africana).webm",
  "Acinonyx jubatus":"Cheetah, Madikwe.webm",
  "Crocuta crocuta":"Spotted Hyenas (Crocuta crocuta).webm",
  "Camelus dromedarius":"Camelus dromedarius - 2016-01-18.webm",
  "Vulpes zerda":"Fennec fox.webm",
  "Androctonus australis":"Ants fighting with a scorpion.webm",
  "Struthio camelus":"Common Ostriches (Struthio camelus).webm",
  "Ursus maritimus":"Polar bears in Alaska.webm",
  "Aptenodytes forsteri":"Emperor penguins – the biggest of all.webm",
  "Vulpes lagopus":"Arctic fox (Vulpes lagopus).webm",
  "Rangifer tarandus":"Caribou (Rangifer tarandus).webm",
  "Bubo bubo":"2023-02-17 ZOO LJUBLJANA STRIGIDAE Bubo bubo VELIKA UHARICA 2.webm",
  "Pavo cristatus":"Peacock walking and eating.webm",
  "Aquila chrysaetos":"Golden eagle (Aquila chrysaetos) in Slovakia.webm",
  "Ciconia ciconia":"Storks on migration. Ciconia ciconia (1) video.webm",
  "Dendrocopos major":"Great spotted woodpecker (Dendrocopos major) in 2022 (video).webm"
};

const youtubeVideos = {
  "Panthera tigris":{id:"Ly1RNQTNfUg",title:"Tiger Jungles"},
  "Bradypus variegatus":{id:"81als1OPfGI",title:"Three-toed sloth"},
  "Cerastes cerastes":{id:"ZWsr8F47xj4",title:"Sahara Horned Viper"},
  "Uromastyx aegyptia":{id:"bopFDr2qUOg",title:"Uromastyx aegyptia"},
  "Odobenus rosmarus":{id:"PvWLbK_mNw0",title:"Walrus – BBC Earth"}
};

const gallerySearches = {
  "Tursiops truncatus":[null,null,null,"Tursiops truncatus underwater","Tursiops truncatus jumping"],
  "Ovis aries":[null,null,"Ovis aries sheep portrait"],
  "Bradypus variegatus":[null,"Bradypus variegatus face"],
  "Crocuta crocuta":[null,null,null,null,"Crocuta crocuta portrait"],
  "Pavo cristatus":[null,null,"Pavo cristatus display feathers",null,"Pavo cristatus side"],
  "Dendrocopos major":[null,"Dendrocopos major tree trunk"],
  "Struthio camelus":[null,"Struthio camelus full body"],
  "Phoca vitulina":[null,"Phoca vitulina swimming","Phoca vitulina beach"],
  "Camelus dromedarius":["Camelus dromedarius desert"],
  "Odobenus rosmarus":[null,null,"Odobenus rosmarus swimming","Odobenus rosmarus ice","Odobenus rosmarus group"]
};

// 5. PAGALBINĖS FUNKCIJOS

const $ = selector => document.querySelector(selector);

function setText(id, value="") {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",
    '"':"&quot;","'":"&#39;"
  }[char]));
}

function commonsFilePage(filename) {
  return "https://commons.wikimedia.org/wiki/File:" +
    encodeURIComponent(filename.replace(/ /g,"_"));
}

function commonsSearchPage(animal) {
  return "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=" +
    encodeURIComponent(animal.latin);
}

// 6. GYVŪNŲ KORTELĖS

function renderAnimals() {
  document.querySelectorAll(".animal-grid[data-category]")
    .forEach(grid => {
      const categoryAnimals = animals.filter(
        animal => animal.category === grid.dataset.category
      );

      grid.innerHTML = categoryAnimals.map(animal => `
        <button type="button" class="animal-card"
          data-animal="${animal.id}"
          aria-label="Plačiau apie ${escapeHtml(animal.name)}">
          <figure>
            <div class="animal-art">
              ${getAnimalArtwork(animal)}
            </div>
            <figcaption>${escapeHtml(animal.name)}</figcaption>
          </figure>
          <div class="animal-info">
            <h3>${escapeHtml(animal.name)}</h3>
            <p>${escapeHtml(animal.description)}</p>
            <span class="card-action">Sužinok daugiau →</span>
          </div>
        </button>
      `).join("");
    });
}

// 7. ELEMENTAI

const modal = $("#animalModal");
const modalBox = $(".animal-modal");
const gallery = $("#galleryThumbnails");
const lightbox = $("#photoLightbox");
const lightboxImage = $("#lightboxImage");

const video = $("#animalVideo");
const videoFrame = $("#videoFrame");
const videoPlaceholder = $("#videoPlaceholder");
const videoToggle = $("#videoToggle");
const videoFullscreen = $("#videoFullscreen");

let activeAnimal = null;
let activePhotos = [];
let photoIndex = 0;
let previousFocus = null;
let previousPhotoFocus = null;

let requestNumber = 0;
let videoType = null;
let videoReady = false;
let videoPlaying = false;
let videoVisible = false;
let manuallyPaused = false;

let fullscreenFallback = false;
let youtubePlayer = null;
let youtubeHost = null;
let youtubeApiPromise = null;
let videoSourceList = [];
let videoSourceIndex = 0;

const photoCache = new Map();
const videoCache = new Map();

// 8. MODALAS

function openAnimal(id) {
  const found = animals.find(animal => animal.id === id);
  if (!found) return;

  previousFocus = document.activeElement;
  activeAnimal = copyAnimal(found);

  const token = ++requestNumber;

  $("#modalAnimalIcon").innerHTML =
    getAnimalArtwork(activeAnimal);

  setText("modalName",activeAnimal.name);
  setText("modalLatin",activeAnimal.latin);
  setText("modalDescription",activeAnimal.description);
  setText("modalHabitat",activeAnimal.habitat);
  setText("modalDiet",activeAnimal.diet);
  setText("modalRegion",activeAnimal.region);
  setText("modalSize",activeAnimal.size);
  setText("modalLifespan",activeAnimal.lifespan);
  setText("modalFact",activeAnimal.fact);

  resetVideo();

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalBox.scrollTop = 0;
  $("#closeModal").focus();

  loadAnimalPhotos(activeAnimal,token);
  loadAnimalVideo(activeAnimal,token);
}

async function closeAnimalModal() {
  ++requestNumber;
  pauseCurrentVideo();

  if (!lightbox.hidden) closeLightbox(false);

  await exitFullscreenMode();

  modal.hidden = true;
  document.body.classList.remove("modal-open");

  resetVideo();
  activeAnimal = null;

  if (previousFocus?.isConnected) {
    previousFocus.focus();
  }
}

document.addEventListener("click",event => {
  const card = event.target.closest(".animal-card");
  if (card) openAnimal(card.dataset.animal);
});

$("#closeModal").addEventListener("click",closeAnimalModal);

modal.addEventListener("click",event => {
  if (event.target === modal) closeAnimalModal();
});

// 9. WIKIMEDIA API

async function commonsApi(parameters) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");

  url.search = new URLSearchParams({
    action:"query",
    format:"json",
    origin:"*",
    ...parameters
  }).toString();

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Wikimedia HTTP " + response.status);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.info || "Wikimedia klaida");
  }

  return data;
}

// 10. NUOTRAUKŲ PAIEŠKA

async function searchCommonsPhotos(query,limit=30) {
  const data = await commonsApi({
    generator:"search",
    gsrnamespace:"6",
    gsrsearch:query,
    gsrlimit:String(limit),
    prop:"imageinfo",
    iiprop:"url|size|mime",
    iiurlwidth:"900"
  });

  return Object.values(data.query?.pages || {})
    .map(page => page.imageinfo?.[0])
    .filter(Boolean)
    .filter(file =>
      /^image\/(jpeg|png|webp)$/i.test(file.mime || "") &&
      file.width >= 550 &&
      file.height >= 400 &&
      file.url
    )
    .map(file => ({
      url:file.thumburl || file.url,
      fullUrl:file.url,
      source:file.descriptionurl || file.url
    }));
}

async function selectGalleryPhotos(animal) {
  if (photoCache.has(animal.latin)) {
    return photoCache.get(animal.latin);
  }

  const request = (async () => {
    let base = [];

    try {
      base = await searchCommonsPhotos(
        `"${animal.latin}"`,40
      );
    } catch (error) {
      console.warn("Nuotraukų paieška:",error);
    }

    if (base.length < 5) {
      try {
        base.push(
          ...await searchCommonsPhotos(animal.latin,30)
        );
      } catch (error) {
        console.warn("Papildoma paieška:",error);
      }
    }

    const overrides = gallerySearches[animal.latin] || [];
    const replacements = {};

    await Promise.all(overrides.map(async (query,index) => {
      if (!query) return;

      try {
        replacements[index] =
          await searchCommonsPhotos(query,15);
      } catch {
        replacements[index] = [];
      }
    }));

    const result = [];
    const used = new Set();

    for (let index=0; index<5; index++) {
      const options = [
        ...(replacements[index] || []),
        ...base
      ];

      const selected = options.find(
        photo => !used.has(photo.source)
      );

      if (selected) {
        used.add(selected.source);
        result.push(selected);
      }
    }

    return result;
  })();

  photoCache.set(animal.latin,request);

  try {
    return await request;
  } catch (error) {
    photoCache.delete(animal.latin);
    throw error;
  }
}

// 11. GALERIJOS RODYMAS

async function loadAnimalPhotos(animal,token) {
  gallery.replaceChildren();
  activePhotos = [];
  setText("galleryCaption","Ieškoma nuotraukų...");

  $("#mediaSource").href = commonsSearchPage(animal);

  try {
    const photos = await selectGalleryPhotos(animal);
    if (token !== requestNumber) return;

    activePhotos = photos;

    if (!photos.length) {
      gallery.innerHTML =
        `<div class="gallery-empty">${faunaTranslate("Nuotraukų rasti nepavyko.")}</div>`;
      setText("galleryCaption","");
      return;
    }

    photos.forEach((photo,index) => {
      const button = document.createElement("button");
      const img = document.createElement("img");

      button.type = "button";
      button.className = "gallery-photo";
      button.setAttribute("aria-label",
        faunaLanguage === "en"
          ? `Enlarge ${localizedAnimal(animal).name} photo ${index+1}`
          : `Padidinti ${animal.name} nuotrauką ${index+1}`);

      img.src = photo.url;
      img.alt = uiText[faunaLanguage].photo(localizedAnimal(animal).name, index+1);
      img.loading = index < 3 ? "eager" : "lazy";

      img.onerror = () => {
        img.remove();
        button.textContent = animal.symbol;
        button.style.fontSize = "45px";
      };

      button.appendChild(img);
      button.addEventListener("click",() =>
        openLightbox(index,button)
      );

      gallery.appendChild(button);
    });

    setText("galleryCaption",
      `${photos.length} nuotraukos iš Wikimedia Commons`);

  } catch (error) {
    if (token !== requestNumber) return;
    console.error(error);
    gallery.innerHTML =
      `<div class="gallery-empty">${faunaTranslate("Nepavyko įkelti nuotraukų.")}</div>`;
  }
}

// 12. PADIDINTA NUOTRAUKA

function showLightboxPhoto(index) {
  if (!activePhotos.length || !activeAnimal) return;

  photoIndex =
    (index+activePhotos.length) % activePhotos.length;

  const photo = activePhotos[photoIndex];

  lightboxImage.src = photo.fullUrl || photo.url;
  lightboxImage.alt = localizedAnimal(activeAnimal).name;

  setText("lightboxCaption",
    faunaLanguage === "en"
      ? `${localizedAnimal(activeAnimal).name} – ${photoIndex+1} of ${activePhotos.length}`
      : `${activeAnimal.name} – ${photoIndex+1} iš ${activePhotos.length}`);

  $("#lightboxSource").href = photo.source;
}

function openLightbox(index,button) {
  previousPhotoFocus = button;
  lightbox.hidden = false;
  showLightboxPhoto(index);
  pauseCurrentVideo();
  $("#lightboxClose").focus();
}

function closeLightbox(resume=true) {
  if (lightbox.hidden) return;

  lightbox.hidden = true;
  lightboxImage.removeAttribute("src");

  if (previousPhotoFocus?.isConnected) {
    previousPhotoFocus.focus();
  }

  if (resume && videoVisible && !manuallyPaused) {
    playAutomatically();
  }
}

$("#lightboxClose").addEventListener("click",() =>
  closeLightbox()
);
$("#lightboxPrev").addEventListener("click",() =>
  showLightboxPhoto(photoIndex-1)
);
$("#lightboxNext").addEventListener("click",() =>
  showLightboxPhoto(photoIndex+1)
);

lightbox.addEventListener("click",event => {
  if (event.target === lightbox) closeLightbox();
});

// 13. WIKIMEDIA VIDEO INFORMACIJA

async function getCommonsVideo(filename) {
  if (videoCache.has(filename)) {
    return videoCache.get(filename);
  }

  const request = commonsApi({
    titles:"File:"+filename,
    prop:"videoinfo",
    viprop:"url|size|mime|extmetadata|derivatives"
  }).then(data => {
    const page = Object.values(
      data.query?.pages || {}
    )[0];

    return page?.videoinfo?.[0] || null;
  });

  videoCache.set(filename,request);

  try {
    const result = await request;
    if (!result) videoCache.delete(filename);
    return result;
  } catch (error) {
    videoCache.delete(filename);
    throw error;
  }
}

function getVideoHeight(source) {
  if (Number(source.height)>0) {
    return Number(source.height);
  }

  const text = [
    source.transcodekey,
    source.shorttitle,
    source.src
  ].filter(Boolean).join(" ");

  const match = text.match(/(\d{3,4})p/);
  return match ? Number(match[1]) : 0;
}

function getVideoSources(file) {
  const results = [];

  (file.derivatives || []).forEach(item => {
    if (!item.src) return;

    const type = item.type || "";
    const supported = type
      ? Boolean(video.canPlayType(type))
      : /\.(webm|mp4|ogv)(?:$|\?)/i.test(item.src);

    if (supported) {
      results.push({
        url:item.src,
        height:getVideoHeight(item)
      });
    }
  });

  // Mažesnės versijos pirmiau už originalą.
  const preferred = results
    .filter(item => item.height>=360 && item.height<=720)
    .sort((a,b) => b.height-a.height);

  const others = results
    .filter(item => item.height<360 || item.height>720)
    .sort((a,b) =>
      (a.height || 9999)-(b.height || 9999)
    );

  const ordered = [...preferred,...others];

  if (file.url &&
      (!file.mime || video.canPlayType(file.mime))) {
    ordered.push({
      url:file.url,
      height:Number(file.height || 0)
    });
  }

  return [...new Map(
    ordered.map(item => [item.url,item])
  ).values()];
}

// 14. VIDEO BŪSENOS VALDYMAS

function updateVideoButtons() {
  setText("videoToggleIcon",videoPlaying ? "❚❚" : "▶");
  setText("videoToggleText",
    videoPlaying ? "Sustabdyti" : "Paleisti");

  $("#videoFullscreenPlay").textContent =
    videoPlaying ? "❚❚" : "▶";
}

function pauseCurrentVideo() {
  if (videoType === "youtube" && youtubePlayer) {
    try {
      youtubePlayer.pauseVideo();
    } catch (error) {
      console.warn(error);
    }
  }

  video.pause();
  videoPlaying = false;
  updateVideoButtons();
}

function destroyYoutubePlayer() {
  if (youtubePlayer) {
    try {
      youtubePlayer.destroy();
    } catch (error) {
      console.warn(error);
    }
  }

  youtubePlayer = null;

  if (youtubeHost) {
    youtubeHost.remove();
    youtubeHost = null;
  }
}

function resetVideo() {
  pauseCurrentVideo();
  destroyYoutubePlayer();

  video.removeAttribute("src");
  video.removeAttribute("data-request-id");
  video.load();

  video.hidden = true;
  video.muted = true;
  video.volume = 0;
  video.loop = true;
  video.playsInline = true;
  video.preload = "none";

  videoPlaceholder.hidden = false;

  $("#videoCenterPlay").hidden = true;
  $("#videoOverlayControls").hidden = true;
  $("#videoSource").hidden = true;
  $("#videoSearchLinks").hidden = true;

  videoToggle.disabled = true;
  videoFullscreen.disabled = true;

  videoReady = false;
  videoPlaying = false;
  videoVisible = false;
  manuallyPaused = false;
  videoType = null;

  videoSourceList = [];
  videoSourceIndex = 0;

  setText("videoPlaceholderIcon",
    activeAnimal?.symbol || "🐾");
  setText("videoStatus","Ruošiamas video...");
  setText("videoHint","");
  updateVideoButtons();
}

function showVideoSource(label,url) {
  const link = $("#videoSource");
  link.textContent = faunaTranslate(label);
  link.href = url;
  link.hidden = false;
}

function showVideoUnavailable(animal,message) {
  pauseCurrentVideo();

  videoReady = false;
  video.hidden = true;
  videoPlaceholder.hidden = false;

  videoToggle.disabled = true;
  videoFullscreen.disabled = true;

  setText("videoPlaceholderIcon",animal.symbol);
  setText("videoStatus",message);
  setText("videoHint",
    "Jei video neveikia, atidaryk jo šaltinio nuorodą.");

  updateVideoButtons();
}

function loadNextVideoSource() {
  if (videoSourceIndex>=videoSourceList.length) {
    if (activeAnimal) {
      showVideoUnavailable(activeAnimal,
        "Nepavyko paleisti šio video.");
    }
    return;
  }

  const source = videoSourceList[videoSourceIndex++];

  videoReady = false;
  video.pause();
  video.src = source.url;
  video.load();

  setText("videoStatus",
    `Įkeliamas video (${source.height ? source.height+"p" : "originalas"})...`);
}

// 15. WIKIMEDIA VIDEO ĮKĖLIMAS

async function loadWikimediaVideo(animal,filename,token) {
  const sourcePage = commonsFilePage(filename);
  showVideoSource("Wikimedia Commons",sourcePage);

  try {
    const file = await getCommonsVideo(filename);
    if (token!==requestNumber) return;

    if (!file?.url) {
      throw new Error("Video failas nerastas");
    }

    videoSourceList = getVideoSources(file);
    videoSourceIndex = 0;

    if (!videoSourceList.length) {
      throw new Error("Nėra palaikomo formato");
    }

    videoType = "wikimedia";
    video.dataset.requestId = String(token);
    video.muted = true;
    video.preload = "auto";

    showVideoSource(
      "Video šaltinis ir licencija – Wikimedia Commons",
      file.descriptionurl || sourcePage
    );

    loadNextVideoSource();

  } catch (error) {
    if (token!==requestNumber) return;

    console.warn("Video klaida:",animal.name,error);

    showVideoUnavailable(animal,
      "Nepavyko įkelti video.");
  }
}

// 16. YOUTUBE GROTUVAS

function loadYoutubeApi() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise((resolve,reject) => {
    const oldCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof oldCallback==="function") oldCallback();
      resolve(window.YT);
    };

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;

    script.onerror = () => {
      youtubeApiPromise = null;
      reject(new Error("YouTube API nepasiekiama"));
    };

    document.head.appendChild(script);
  });

  return youtubeApiPromise;
}

async function loadYoutubeVideo(animal,candidate,token) {
  videoType = "youtube";

  showVideoSource(
    `YouTube – ${candidate.title}`,
    `https://www.youtube.com/watch?v=${candidate.id}`
  );

  try {
    await loadYoutubeApi();
    if (token!==requestNumber) return;

    destroyYoutubePlayer();

    youtubeHost = document.createElement("div");
    youtubeHost.className = "fauna-youtube-host";
    youtubeHost.id = "fauna-youtube-"+token;

    videoFrame.insertBefore(
      youtubeHost,
      videoPlaceholder
    );

    youtubePlayer = new window.YT.Player(
      youtubeHost.id,
      {
        videoId:candidate.id,
        width:"100%",
        height:"100%",
        playerVars:{
          autoplay:0,
          controls:1,
          playsinline:1,
          rel:0,
          loop:1,
          playlist:candidate.id
        },
        events:{
          onReady(event) {
            if (token!==requestNumber) {
              event.target.destroy();
              return;
            }

            event.target.mute();
            videoReady = true;
            videoPlaceholder.hidden = true;

            videoToggle.disabled = false;
            videoFullscreen.disabled = false;

            setText("videoFullscreenTitle",
              faunaLanguage === "en"
                ? `${localizedAnimal(animal).name} in the wild`
                : animal.name+" gamtoje");

            updateVideoButtons();

            if (videoVisible && !manuallyPaused) {
              playAutomatically();
            }
          },

          onStateChange(event) {
            if (token!==requestNumber) return;

            videoPlaying =
              event.data===window.YT.PlayerState.PLAYING;

            updateVideoButtons();
          },

          onError(event) {
            if (token!==requestNumber) return;

            console.warn("YouTube klaida:",event.data);
            destroyYoutubePlayer();

            showVideoUnavailable(animal,
              "YouTube neleidžia paleisti šio video.");
          }
        }
      }
    );

  } catch (error) {
    if (token!==requestNumber) return;
    console.warn(error);

    showVideoUnavailable(animal,
      "YouTube grotuvas nepasiekiamas.");
  }
}

function loadAnimalVideo(animal,token) {
  const youtube = youtubeVideos[animal.latin];

  if (youtube) {
    loadYoutubeVideo(animal,youtube,token);
    return;
  }

  const filename = wikimediaVideos[animal.latin];

  if (filename) {
    loadWikimediaVideo(animal,filename,token);
  } else {
    showVideoUnavailable(animal,
      "Šiam gyvūnui video dar neparinktas.");
  }
}

// 17. HTML5 VIDEO ĮVYKIAI

video.addEventListener("loadedmetadata",() => {
  if (
    modal.hidden ||
    videoType!=="wikimedia" ||
    Number(video.dataset.requestId)!==requestNumber
  ) return;

  videoReady = true;
  video.hidden = false;
  videoPlaceholder.hidden = true;

  videoToggle.disabled = false;
  videoFullscreen.disabled = false;

  setText("videoFullscreenTitle",
    faunaLanguage === "en"
      ? `${activeAnimal ? localizedAnimal(activeAnimal).name : "Animal"} in the wild`
      : (activeAnimal?.name || "Gyvūnas")+" gamtoje");

  updateVideoButtons();

  if (videoVisible && !manuallyPaused) {
    playAutomatically();
  }
});

video.addEventListener("error",() => {
  if (
    modal.hidden ||
    videoType!=="wikimedia" ||
    Number(video.dataset.requestId)!==requestNumber
  ) return;

  loadNextVideoSource();
});

video.addEventListener("play",() => {
  if (videoType!=="wikimedia") return;
  videoPlaying = true;
  updateVideoButtons();
});

video.addEventListener("pause",() => {
  if (videoType!=="wikimedia") return;
  videoPlaying = false;
  updateVideoButtons();
});

video.addEventListener("volumechange",() => {
  if (!video.muted) video.muted = true;
  if (video.volume!==0) video.volume = 0;
});

// 18. PALEIDIMAS IR PAUZĖ

function isVideoFullscreen() {
  return document.fullscreenElement===videoFrame ||
    fullscreenFallback;
}

async function playCurrentVideo() {
  if (!videoReady) return;

  if (videoType==="youtube") {
    youtubePlayer?.mute();
    youtubePlayer?.playVideo();
  } else if (videoType==="wikimedia") {
    video.muted = true;
    await video.play();
  }
}

async function playAutomatically() {
  if (
    modal.hidden ||
    !lightbox.hidden ||
    !videoReady ||
    (!videoVisible && !isVideoFullscreen()) ||
    manuallyPaused ||
    document.hidden
  ) return;

  try {
    await playCurrentVideo();
    $("#videoCenterPlay").hidden = true;
  } catch {
    $("#videoCenterPlay").hidden = false;
  }
}

async function toggleVideo() {
  if (!videoReady) return;

  if (videoPlaying) {
    manuallyPaused = true;
    pauseCurrentVideo();
    return;
  }

  manuallyPaused = false;

  try {
    await playCurrentVideo();
    $("#videoCenterPlay").hidden = true;
  } catch {
    $("#videoCenterPlay").hidden = false;
  }
}

videoToggle.addEventListener("click",toggleVideo);
$("#videoCenterPlay").addEventListener("click",toggleVideo);
$("#videoFullscreenPlay").addEventListener("click",toggleVideo);

// 19. AUTOMATINIS PALEIDIMAS SLENKANT

const videoObserver = new IntersectionObserver(
  entries => {
    if (modal.hidden || !activeAnimal) return;

    const entry = entries[0];

    videoVisible =
      entry.isIntersecting &&
      entry.intersectionRatio>=0.5;

    if (isVideoFullscreen()) return;

    if (videoVisible) {
      if (!manuallyPaused) playAutomatically();
    } else {
      if (videoPlaying) pauseCurrentVideo();
      manuallyPaused = false;
    }
  },
  {
    root:modalBox,
    threshold:[0,0.25,0.5,0.75,1]
  }
);

videoObserver.observe(videoFrame);

document.addEventListener("visibilitychange",() => {
  if (document.hidden) {
    pauseCurrentVideo();
  } else if (videoVisible && !manuallyPaused) {
    playAutomatically();
  }
});

// 20. VIDEO PADIDINIMAS

function updateFullscreenControls() {
  const expanded = isVideoFullscreen();

  $("#videoOverlayControls").hidden = !expanded;
  videoFullscreen.textContent = faunaTranslate(
    expanded ? "⤢ Sumažinti" : "⛶ Padidinti"
  );
}

async function enterFullscreenMode() {
  if (!videoReady) return;

  try {
    if (!videoFrame.requestFullscreen) {
      throw new Error("Fullscreen nepalaikomas");
    }

    await videoFrame.requestFullscreen();
  } catch {
    fullscreenFallback = true;
    videoFrame.classList.add("fullscreen-fallback");
  }

  updateFullscreenControls();
}

async function exitFullscreenMode() {
  if (document.fullscreenElement===videoFrame) {
    try {
      await document.exitFullscreen();
    } catch (error) {
      console.warn(error);
    }
  }

  fullscreenFallback = false;
  videoFrame.classList.remove("fullscreen-fallback");
  updateFullscreenControls();
}

videoFullscreen.addEventListener("click",() => {
  if (isVideoFullscreen()) {
    exitFullscreenMode();
  } else {
    enterFullscreenMode();
  }
});

$("#videoFullscreenExit").addEventListener(
  "click",exitFullscreenMode
);

document.addEventListener("fullscreenchange",() => {
  updateFullscreenControls();

  if (!isVideoFullscreen() && !videoVisible) {
    pauseCurrentVideo();
  }
});

// 21. KLAVIATŪRA

document.addEventListener("keydown",event => {
  if (isVideoFullscreen()) {
    if (event.key==="Escape" && fullscreenFallback) {
      exitFullscreenMode();
    }
    return;
  }

  if (!lightbox.hidden) {
    if (event.key==="Escape") closeLightbox();
    if (event.key==="ArrowRight") showLightboxPhoto(photoIndex+1);
    if (event.key==="ArrowLeft") showLightboxPhoto(photoIndex-1);
    return;
  }

  if (!modal.hidden && event.key==="Escape") {
    closeAnimalModal();
  }
});

// 22. KONTAKTŲ FORMA

const contactForm = $(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit",event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    setText("form-status",
      "Forma patikrinta. Tai demonstracinė svetainė, todėl pasiūlymas į serverį nesiunčiamas.");
  });
}

// 23. PALEIDIMAS

renderAnimals();

console.log(
  "FAUNA paleista:",
  getFaunaStatistics(animals)
);


// ======================================================
// FAUNA – GYVŪNŲ GARSAI
// Savarankiškas papildymas esamam projektui
// Garso skiltis atsiranda iškart po galerijos
// Atkuriama iki 15 sekundžių
// ======================================================

(() => {
  "use strict";

  // Apsauga nuo pakartotinio įdiegimo.
  if (window.faunaAudioInstalled) return;
  window.faunaAudioInstalled = true;

  const CLIP_LENGTH = 15;

  // --------------------------------------------------
  // 1. PATIKRINTI WIKIMEDIA COMMONS ĮRAŠAI
  // --------------------------------------------------

  // Čia nurodyti konkretūs tikrų gyvūnų įrašai.
  // Kitiems gyvūnams ieškoma pagal lotynišką vardą.

  const selectedSounds = {
    "Canis lupus": {
      file: "Wolf howls.ogg",
      description: "Vilko staugimas"
    },

    "Alces alces": {
      file: "Moose mate.ogg",
      description: "Briedžio garsai"
    },

    "Erinaceus europaeus": {
      file: "Hedgehog O.ogg",
      description: "Ežio garsai"
    },

    "Tursiops truncatus": {
      file: "161691 felixblume dolphin-screaming-underwater-in-caribbean-sea-mexico.wav",
      description: "Delfino garsai po vandeniu"
    },

    "Bos taurus": {
      file: "Boerlaedje vatches.ogg",
      description: "Karvių mūkimas"
    },

    "Equus caballus": {
      file: "Segregation-of-information-about-emotional-arousal-and-valence-in-horse-whinnies-srep09989-s3.oga",
      description: "Arklio žvengimas"
    },

    "Ovis aries": {
      file: "Corner of a sheep field in summer.ogg",
      description: "Avies bliovimas"
    },

    "Capra hircus": {
      file: "Herd of goats bleating.ogg",
      description: "Ožkų bliovimas"
    },

    "Panthera leo": {
      file: "Lionroar.wav",
      description: "Liūto riaumojimas"
    },

    "Bubo bubo": {
      file: "Bubo bubo - Eurasian Eagle-Owl XC461330.mp3",
      description: "Pelėdos ūbavimas"
    },

    "Pavo cristatus": {
      file: "Indian Peafowl.ogg",
      description: "Povo šauksmas"
    },

    "Ciconia ciconia": {
      file: "Ciconia ciconia bill-clattering.ogg",
      description: "Gandro kalenimas"
    },

    "Dendrocopos major": {
      file: "Dendrocopos major - Great Spotted Woodpecker XC460852.mp3",
      description: "Genio garsai"
    }
  };

  // --------------------------------------------------
  // 2. KITŲ GYVŪNŲ GARSŲ PAVADINIMAI
  // --------------------------------------------------

  const soundDescriptions = {
    "Vulpes vulpes": "Lapės lojimas arba šauksmas",
    "Ursus arctos": "Lokio urzgimas",
    "Sciurus vulgaris": "Voverės garsai",
    "Megaptera novaeangliae": "Banginio balsas",
    "Carcharodon carcharias": "Rykliai įprastai nebalsuoja",
    "Chelonia mydas": "Jūrinio vėžlio garsai",
    "Octopus vulgaris": "Aštuonkojai neturi įprasto balso",
    "Phoca vitulina": "Ruonio šauksmas",
    "Sus domesticus": "Kiaulės kriuksėjimas",
    "Gallus gallus domesticus": "Vištos kudakavimas",
    "Panthera tigris": "Tigro riaumojimas",
    "Macaca mulatta": "Beždžionės šauksmas",
    "Pongo pygmaeus": "Orangutano balsas",
    "Bradypus variegatus": "Tinginio garsai",
    "Panthera onca": "Jaguaro riaumojimas",
    "Ara ararauna": "Papūgos balsas",
    "Giraffa camelopardalis": "Žirafos garsai",
    "Equus quagga": "Zebro balsas",
    "Loxodonta africana": "Dramblio trimitavimas",
    "Acinonyx jubatus": "Gepardo garsai",
    "Crocuta crocuta": "Hienos šauksmas",
    "Camelus dromedarius": "Kupranugario garsai",
    "Vulpes zerda": "Feneko garsai",
    "Androctonus australis": "Skorpiono judėjimo garsai",
    "Cerastes cerastes": "Gyvatės šnypštimas",
    "Uromastyx aegyptia": "Driežo garsai",
    "Struthio camelus": "Stručio balsas",
    "Ursus maritimus": "Baltojo lokio urzgimas",
    "Aptenodytes forsteri": "Pingvino šauksmas",
    "Vulpes lagopus": "Arktinės lapės balsas",
    "Odobenus rosmarus": "Vėplio balsas",
    "Rangifer tarandus": "Šiaurės elnio garsai",
    "Aquila chrysaetos": "Erelio šauksmas"
  };

  // --------------------------------------------------
  // 3. STILIUS
  // --------------------------------------------------

  // Garso grotuvui skirtas CSS laikomas CSS faile.


  // --------------------------------------------------
  // 4. ELEMENTŲ SUKŪRIMAS
  // --------------------------------------------------

  const modal = document.querySelector("#animalModal");
  const gallerySection =
    document.querySelector(".gallery-section");

  if (!modal || !gallerySection) {
    console.error(
      "FAUNA garsai: nerasta modalo arba galerijos."
    );
    return;
  }

  const soundSection = document.createElement("section");
  soundSection.className = "fauna-sound-card";

  soundSection.innerHTML = `
    <div class="fauna-sound-heading">
      <span
        id="faunaSoundEmoji"
        class="fauna-sound-illustration"
        aria-hidden="true">🔊</span>

      <div>
        <h3 class="fauna-sound-title">
          🔊 Kaip skamba šis gyvūnas?
        </h3>

        <p class="fauna-sound-subtitle">
          Pasiklausyk tikro gyvūno balso.
        </p>
      </div>
    </div>

    <audio id="faunaSoundAudio" preload="none"></audio>

    <div class="fauna-sound-player">
      <button
        type="button"
        id="faunaSoundPlay"
        class="fauna-sound-play"
        aria-label="Paleisti gyvūno garsą"
        disabled>▶</button>

      <div class="fauna-sound-track">
        <span
          id="faunaSoundDescription"
          class="fauna-sound-description">
          Ieškomas įrašas...
        </span>

        <div
          class="fauna-sound-progress"
          role="progressbar"
          aria-label="Garso įrašo eiga"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          id="faunaSoundProgress">

          <div
            class="fauna-sound-progress-fill"
            id="faunaSoundProgressFill">
          </div>
        </div>

        <div class="fauna-sound-times">
          <span id="faunaSoundCurrent">0:00</span>
          <span id="faunaSoundDuration">0:15</span>
        </div>
      </div>
    </div>

    <div class="fauna-sound-footer">
      <p
        id="faunaSoundStatus"
        class="fauna-sound-status"
        role="status">
        Ruošiamas gyvūno garsas...
      </p>

      <a
        id="faunaSoundSource"
        class="fauna-sound-source"
        href="https://commons.wikimedia.org/"
        target="_blank"
        rel="noopener noreferrer"
        hidden>
        🎵 Garso šaltinis ir licencija
      </a>
    </div>
  `;

  // Po nuotraukų, prieš gyvūno aprašymą.
  gallerySection.insertAdjacentElement(
    "afterend",
    soundSection
  );

  // --------------------------------------------------
  // 5. GARSO GROTUVO BŪSENA
  // --------------------------------------------------

  const audio = soundSection.querySelector("#faunaSoundAudio");

  audio.preload = "none";

  const playButton =
    soundSection.querySelector("#faunaSoundPlay");

  const description =
    soundSection.querySelector("#faunaSoundDescription");

  const status =
    soundSection.querySelector("#faunaSoundStatus");

  const emoji =
    soundSection.querySelector("#faunaSoundEmoji");

  const progress =
    soundSection.querySelector("#faunaSoundProgress");

  const progressFill =
    soundSection.querySelector("#faunaSoundProgressFill");

  const currentTimeLabel =
    soundSection.querySelector("#faunaSoundCurrent");

  const durationLabel =
    soundSection.querySelector("#faunaSoundDuration");

  const sourceLink =
    soundSection.querySelector("#faunaSoundSource");

  let currentLatin = "";
  let soundReady = false;
  let clipDuration = CLIP_LENGTH;
  let generation = 0;

  const soundCache = new Map();

  soundSection.hidden = true;

  function showSoundSection() {
    soundSection.hidden = false;
  }

  function hideSoundSection() {
    soundSection.hidden = true;
  }

  function soundDescription() {
    if (faunaLanguage === "en") {
      return faunaSoundNamesEN[currentLatin] || "Animal sounds";
    }
    return selectedSounds[currentLatin]?.description ||
      soundDescriptions[currentLatin] || "Gyvūno garsai";
  }

  function refreshSoundLocalization() {
    description.textContent = soundDescription();
    status.textContent = faunaTranslate(status.textContent);
    playButton.setAttribute("aria-label", faunaTranslate(
      audio.paused ? "Paleisti gyvūno garsą" : "Sustabdyti gyvūno garsą"
    ));
    sourceLink.textContent = faunaTranslate("🎵 Garso šaltinis ir licencija");
    // Nuorodos autoriaus ir licencijos duomenys lieka pasiekiami.
    if (sourceLink.dataset.creditArtist || sourceLink.dataset.creditLicense) {
      const author = sourceLink.dataset.creditArtist || "";
      const license = sourceLink.dataset.creditLicense || "";
      sourceLink.title = faunaLanguage === "en"
        ? `Author: ${author} · Licence: ${license} · FAUNA uses an audio excerpt of up to 15 seconds`
        : `Autorius: ${author} · Licencija: ${license} · FAUNA naudoja iki 15 sekundžių garso ištrauką`;
      sourceLink.setAttribute("aria-label", sourceLink.title);
    }
  }

  window.faunaRefreshSoundLanguage = refreshSoundLocalization;


  const formatTime = seconds => {
    const value = Math.floor(
      Math.max(0, Number(seconds) || 0)
    );

    return `${Math.floor(value / 60)}:${String(
      value % 60
    ).padStart(2, "0")}`;
  };

  function updateProgress(seconds) {
    const elapsed = Math.min(
      Math.max(0, seconds || 0),
      clipDuration
    );

    const percent = clipDuration
      ? (elapsed / clipDuration) * 100
      : 0;

    progressFill.style.width = `${percent}%`;

    progress.setAttribute(
      "aria-valuenow",
      String(Math.round(percent))
    );

    currentTimeLabel.textContent =
      formatTime(elapsed);

    durationLabel.textContent =
      formatTime(clipDuration);
  }

  function stopSound(resetPosition = true) {
    audio.pause();
    playButton.textContent = "▶";

    playButton.setAttribute(
      "aria-label",
      faunaTranslate("Paleisti gyvūno garsą")
    );

    if (resetPosition) {
      try {
        audio.currentTime = 0;
      } catch (error) {
        // Neužkrautam failui laiko keisti nereikia.
      }

      updateProgress(0);
    }
  }

  function resetSound(animal) {
    generation++;
    stopSound();

    audio.removeAttribute("src");
    audio.load();

    soundReady = false;
    clipDuration = CLIP_LENGTH;

    currentLatin = animal?.latin || "";

    emoji.textContent = animal?.symbol || "🔊";
    playButton.disabled = true;

    description.textContent = soundDescription();

    status.textContent = faunaTranslate("Ieškomas garso įrašas...");

    sourceLink.hidden = true;
    sourceLink.removeAttribute("title");
    sourceLink.removeAttribute("aria-label");
    sourceLink.dataset.creditArtist = "";
    sourceLink.dataset.creditLicense = "";

    hideSoundSection();
    updateProgress(0);
  }

  // --------------------------------------------------
  // 6. WIKIMEDIA API
  // --------------------------------------------------

  async function commonsRequest(parameters) {
    const params = new URLSearchParams({
      action: "query",
      format: "json",
      origin: "*",
      ...parameters
    });

    const url =
      "https://commons.wikimedia.org/w/api.php?" +
      params.toString();

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        "Wikimedia HTTP " + response.status
      );
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error.info);
    }

    return result;
  }

  function getAudioInfoFromPages(data) {
    return Object.values(
      data.query?.pages || {}
    )
      .map(page => ({
        title: page.title,
        file: page.imageinfo?.[0]
      }))
      .filter(item =>
        item.file?.url &&
        (
          /^audio\//i.test(item.file.mime || "") ||
          /\.(ogg|oga|mp3|wav|flac|opus)$/i.test(
            item.title || ""
          )
        )
      );
  }

  async function getNamedSound(filename) {
    const data = await commonsRequest({
      titles: "File:" + filename,
      prop: "imageinfo",
      iiprop: "url|mime|size|extmetadata"
    });

    return getAudioInfoFromPages(data)[0] || null;
  }

  // --------------------------------------------------
  // 7. PAPILDOMA PAIEŠKA PAGAL RŪŠĮ
  // --------------------------------------------------

  async function searchSoundBySpecies(latin) {
    // Pirmiausia ieškoma oficialioje konkrečios
    // gyvūnų rūšies garso failų kategorijoje.

    const category =
      "Category:Audio files of " + latin;

    const categoryData = await commonsRequest({
      generator: "categorymembers",
      gcmtitle: category,
      gcmtype: "file",
      gcmlimit: "30",
      prop: "imageinfo",
      iiprop: "url|mime|size|extmetadata"
    });

    let candidates =
      getAudioInfoFromPages(categoryData);

    // Jei kategorijoje nieko nėra, ieškoma failų,
    // kurių pavadinime yra lotyniškas rūšies vardas.

    if (!candidates.length) {
      const searchData = await commonsRequest({
        generator: "search",
        gsrnamespace: "6",
        gsrsearch: `"${latin}" filetype:audio`,
        gsrlimit: "25",
        prop: "imageinfo",
        iiprop: "url|mime|size|extmetadata"
      });

      candidates =
        getAudioInfoFromPages(searchData)
          .filter(item =>
            item.title.toLowerCase().includes(
              latin.toLowerCase()
            )
          );
    }

    // Atmetame pernelyg didelius failus.
    // Garsams nereikia kelių dešimčių MB.
    const supported = candidates.filter(item => {
      const mime = item.file.mime || "";
      const fileSize = Number(item.file.size || 0);

      const playable =
        !mime ||
        Boolean(audio.canPlayType(mime)) ||
        /\.(ogg|oga|mp3|wav)$/i.test(item.title);

      return playable &&
        (!fileSize || fileSize < 12000000);
    });

    // Pirmenybė mažesniems, paprastesniems failams.
    supported.sort((a, b) => {
      return Number(a.file.size || 0) -
        Number(b.file.size || 0);
    });

    return supported[0] || null;
  }

  // --------------------------------------------------
  // 8. ĮRAŠO PARINKIMAS
  // --------------------------------------------------

  async function resolveAnimalSound(animal) {
    if (soundCache.has(animal.latin)) {
      return soundCache.get(animal.latin);
    }

    const request = (async () => {
      const chosen = selectedSounds[animal.latin];

      if (chosen) {
        const result = await getNamedSound(chosen.file);

        if (result) {
          return result;
        }
      }

      return searchSoundBySpecies(animal.latin);
    })();

    soundCache.set(animal.latin, request);

    try {
      return await request;
    } catch (error) {
      soundCache.delete(animal.latin);
      throw error;
    }
  }

  // --------------------------------------------------
  // 9. ĮRAŠO INFORMACIJA IR LICENCIJA
  // --------------------------------------------------

  function stripHtml(value) {
    const element = document.createElement("div");
    element.innerHTML = value || "";

    return element.textContent.trim();
  }

  function getSourcePage(item) {
    if (item.file.descriptionurl) {
      return item.file.descriptionurl;
    }

    return "https://commons.wikimedia.org/wiki/" +
      encodeURIComponent(
        item.title.replace(/ /g, "_")
      );
  }

  async function loadSoundForAnimal(animal) {
    resetSound(animal);

    const thisGeneration = generation;

    // Kai kurių rūšių skleidžiami garsai
    // nepanašūs į įprastus gyvūnų balsus.
    // Jiems neteikiame atsitiktinių įrašų.
    const silentSpecies = new Set([
      "Carcharodon carcharias",
      "Octopus vulgaris"
    ]);

    if (silentSpecies.has(animal.latin)) {
      hideSoundSection();
      return;
    }

    try {
      const result =
        await resolveAnimalSound(animal);

      if (thisGeneration !== generation) return;

      if (!result) {
        hideSoundSection();
        return;
      }

      const file = result.file;
      const metadata = file.extmetadata || {};

      // Patikriname formatą prieš rodydami mygtuką.
      const mime = file.mime || "";
      const supported =
        !mime ||
        Boolean(audio.canPlayType(mime)) ||
        /\.(ogg|oga|mp3|wav)$/i.test(
          result.title
        );

      if (!supported) {
        hideSoundSection();
        return;
      }

      audio.src = file.url;
      audio.preload = "none";

      showSoundSection();
      soundReady = true;
      playButton.disabled = false;

      sourceLink.href = getSourcePage(result);
      sourceLink.hidden = false;

      const artist =
        stripHtml(metadata.Artist?.value);

      const license =
        stripHtml(metadata.LicenseShortName?.value);

      // Nereikia atskiros autoriaus/licencijos eilutės.
      // Visas autoriaus, licencijos ir ištraukos žymėjimas
      // išlieka nuorodos paaiškinime ir originalo puslapyje.
      sourceLink.dataset.creditArtist = artist || "";
      sourceLink.dataset.creditLicense = license || "";
      refreshSoundLocalization();

      status.textContent =
        faunaTranslate("Paspausk ▶ ir pasiklausyk iki 15 sek.");

    } catch (error) {
      if (thisGeneration !== generation) return;

      console.warn(
        "FAUNA garso klaida:",
        animal.name,
        error
      );

      hideSoundSection();
      status.textContent =
        faunaTranslate("Nepavyko įkelti garso iš Wikimedia.");
    }
  }

  // --------------------------------------------------
  // 10. PALEIDIMAS IR SUSTABDYMAS
  // --------------------------------------------------

  async function toggleSound() {
    if (!soundReady) return;

    if (!audio.paused) {
      stopSound(false);
      status.textContent = faunaTranslate("Garsas sustabdytas.");
      return;
    }

    // Visada pradedame nuo klipo pradžios.
    if (audio.currentTime >= clipDuration - 0.1) {
      audio.currentTime = 0;
    }

    // Sustabdome FAUNA video, kad garsai
    // vienu metu nesimaišytų.
    const animalVideo =
      document.querySelector("#animalVideo");

    if (animalVideo && !animalVideo.paused) {
      animalVideo.pause();
    }
    // Sustabdomas ir YouTube grotuvas, jei jis aktyvus.
    if (typeof pauseCurrentVideo === "function") {
      pauseCurrentVideo();
    }

    try {
      await audio.play();

      playButton.textContent = "❚❚";

      playButton.setAttribute(
        "aria-label",
        faunaTranslate("Sustabdyti gyvūno garsą")
      );

      status.textContent = faunaTranslate("Garsas grojamas...");

    } catch (error) {
      console.warn(error);

      status.textContent =
        faunaTranslate("Naršyklė neleido paleisti garso.");
    }
  }

  playButton.addEventListener(
    "click",
    toggleSound
  );

  // --------------------------------------------------
  // 11. 15 SEKUNDŽIŲ RIBA
  // --------------------------------------------------

  audio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(audio.duration)) {
      clipDuration = Math.min(
        CLIP_LENGTH,
        audio.duration
      );
    } else {
      clipDuration = CLIP_LENGTH;
    }

    updateProgress(audio.currentTime);
  });

  audio.addEventListener("timeupdate", () => {
    updateProgress(audio.currentTime);

    if (
      soundReady &&
      audio.currentTime >= clipDuration - 0.05
    ) {
      stopSound();

      status.textContent =
        faunaTranslate("Garsas baigėsi. Gali paleisti dar kartą.");
    }
  });

  audio.addEventListener("ended", () => {
    stopSound();

    status.textContent =
      faunaTranslate("Garsas baigėsi. Gali paleisti dar kartą.");
  });

  audio.addEventListener("error", () => {
    if (!soundReady) return;

    hideSoundSection();
    stopSound();
    playButton.disabled = true;

    status.textContent =
      faunaTranslate("Nepavyko atkurti šio garso failo.");
  });

  // --------------------------------------------------
  // 12. SUSIEJIMAS SU ESAMU FAUNA MODALU
  // --------------------------------------------------

  function getCurrentAnimal() {
    const latin = document.querySelector(
      "#modalLatin"
    )?.textContent.trim();

    if (!latin) return null;

    // Naudojame jau esamą FAUNA animals masyvą.
    // Jis sukurtas tavo pagrindiniame JS kode.
    if (typeof animals === "undefined") {
      return null;
    }

    return animals.find(
      animal => animal.latin === latin
    ) || null;
  }

  function refreshSoundFromModal() {
    if (modal.hidden) {
      stopSound();
      hideSoundSection();
      return;
    }

    const animal = getCurrentAnimal();

    if (!animal) return;

    // Jei atidarytas tas pats gyvūnas,
    // užklausos nekartojame.
    if (animal.latin === currentLatin) return;

    loadSoundForAnimal(animal);
  }

  // Stebime modalo pavadinimą, kad papildymas
  // veiktų nekeisdamas openAnimal() funkcijos.
  const latinElement =
    document.querySelector("#modalLatin");

  if (latinElement) {
    const observer = new MutationObserver(() => {
      refreshSoundFromModal();
    });

    observer.observe(latinElement, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  // Sustabdome garsą uždarius modalą.
  const modalObserver = new MutationObserver(() => {
    if (modal.hidden) {
      generation++;
      stopSound();
      currentLatin = "";
    } else {
      refreshSoundFromModal();
    }
  });

  modalObserver.observe(modal, {
    attributes: true,
    attributeFilter: ["hidden"]
  });

  // Sustabdome garsą pereinant prie nuotraukos
  // ir pradėjus naudoti video valdiklius.
  document.addEventListener("click", event => {
    if (
      event.target.closest(".gallery-photo") ||
      event.target.closest("#videoToggle") ||
      event.target.closest("#videoFullscreenPlay")
    ) {
      stopSound();
    }
  });

  document.querySelector("#animalVideo")
    ?.addEventListener("play", () => {
      stopSound();
    });

  // Uždarius arba perjungus naršyklės kortelę.
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        stopSound(false);
      }
    }
  );

  console.log(
    "FAUNA: gyvūnų garsų skiltis pridėta."
  );

})();


// =====================================================
// TECHNOLOGINIS PROJEKTAS – PAIEŠKA, LT / EN, BREADCRUMBS
// Tik techninio projekto reikalavimai (ne laboratorinių).
// =====================================================

const englishAnimals = {
  "Vulpes vulpes": ["Fox","A clever and agile forest animal.","Rodents, insects and berries","Europe, Asia and North America","45–90 cm","2–5 years in the wild","Foxes can hear rodents moving under snow."],
  "Canis lupus": ["Wolf","Often lives and hunts in packs.","Mostly meat","Europe, Asia and North America","1–1.6 m","6–8 years in the wild","Wolves communicate by howling."],
  "Ursus arctos": ["Brown bear","A large and powerful forest inhabitant.","Plants, insects, fish and meat","Europe, Asia and North America","Varies by population","20–30 years","Brown bears rest for long periods during winter."],
  "Sciurus vulgaris": ["Squirrel","An excellent tree climber.","Nuts, seeds and mushrooms","Europe and Asia","20–25 cm","Several years","Squirrels hide food supplies."],
  "Erinaceus europaeus": ["Hedgehog","Protects itself with sharp spines.","Insects, earthworms and snails","Europe","20–30 cm","3–5 years","A hedgehog curls into a ball when threatened."],
  "Alces alces": ["Moose","One of the largest forest mammals.","Leaves, shoots and aquatic plants","Europe, Asia and North America","Up to 2 m at the shoulder","10–15 years","Moose are very good swimmers."],
  "Tursiops truncatus": ["Dolphin","An intelligent and social marine mammal.","Fish and squid","Seas around the world","2–4 m","Several decades","Dolphins use echolocation."],
  "Megaptera novaeangliae": ["Whale","One of the largest animals on Earth.","Krill and small fish","World oceans","12–16 m","Several decades","Humpback whales produce complex sounds."],
  "Carcharodon carcharias": ["Shark","A predatory cartilaginous fish.","Fish and marine animals","Oceans","3–5 m","Several decades","Sharks can sense electrical signals."],
  "Chelonia mydas": ["Sea turtle","Spends most of its life in the ocean.","Seagrass","Warm seas","Shell about 1 m","Several decades","Sea turtles lay eggs on land."],
  "Octopus vulgaris": ["Octopus","Has eight flexible arms.","Molluscs and crustaceans","Seas","Arm span over 1 m","1–2 years","Octopuses can change colour."],
  "Phoca vitulina": ["Seal","A marine mammal that swims very well.","Fish","Northern Hemisphere","1.4–1.9 m","20–30 years","Seals can hold their breath for a long time."],
  "Bos taurus": ["Cow","One of the best-known farm animals.","Grass and hay","Worldwide","Varies by breed","15–20 years","Cows chew their cud."],
  "Equus caballus": ["Horse","A fast and strong animal.","Grass and hay","Worldwide","Varies by breed","25–30 years","Horses can rest while standing."],
  "Ovis aries": ["Sheep","A familiar domestic animal.","Grass and plants","Worldwide","Varies by breed","10–12 years","Sheep can recognise other sheep's faces."],
  "Capra hircus": ["Goat","A curious and active farm animal.","Grass, leaves and shoots","Worldwide","Varies by breed","10–15 years","Goats are excellent climbers."],
  "Sus domesticus": ["Pig","An intelligent and social domestic animal.","Various foods","Worldwide","Varies by breed","10–15 years","Pigs have a keen sense of smell."],
  "Gallus gallus domesticus": ["Chicken","A common farm bird.","Grain, seeds and insects","Worldwide","Varies by breed","5–10 years","Chicks communicate even before hatching."],
  "Panthera tigris": ["Tiger","A large wild cat with black stripes.","Meat","Asia","Up to several metres","10–15 years","Every tiger has a unique stripe pattern."],
  "Macaca mulatta": ["Monkey","Spends much of its time in trees.","Fruit, seeds and other foods","Asia","45–65 cm","Over 20 years","Macaques live in social groups."],
  "Pongo pygmaeus": ["Orangutan","A great ape of tropical forests.","Mostly fruit","Borneo","Varies by sex","35–45 years","Orangutans can use tools."],
  "Bradypus variegatus": ["Sloth","Moves slowly and spends a lot of time in trees.","Leaves","Central and South America","40–70 cm","Over 10 years","Sloths spend much of their time hanging upside down."],
  "Panthera onca": ["Jaguar","A powerful rainforest predator.","Meat","Central and South America","1–1.9 m","10–15 years","Jaguars are good swimmers."],
  "Ara ararauna": ["Parrot","A colourful tropical bird.","Fruit, nuts and seeds","South America","Up to 85 cm","Over 30 years","Parrots have strong beaks."],
  "Panthera leo": ["Lion","One of the savanna's best-known predators.","Meat","Africa","Males can weigh over 180 kg","10–15 years","Lions often live in groups."],
  "Giraffa camelopardalis": ["Giraffe","The tallest land animal.","Tree leaves","Africa","Up to 6 m","20–25 years","Giraffes have seven neck vertebrae."],
  "Equus quagga": ["Zebra","Recognised by black-and-white stripes.","Grass","Africa","About 1.3 m at the shoulder","20–25 years","Every zebra has a different stripe pattern."],
  "Loxodonta africana": ["Elephant","The largest land mammal.","Plants","Africa","Up to 4 m at the shoulder","60–70 years","Elephants pick up tiny objects with their trunks."],
  "Acinonyx jubatus": ["Cheetah","The fastest land mammal.","Meat","Africa","1–1.5 m body length","10–12 years","Cheetahs can sprint incredibly fast."],
  "Crocuta crocuta": ["Hyena","Often lives in large social groups.","Meat","Africa","1–1.6 m","About 20 years","Hyenas have powerful jaws."],
  "Camelus dromedarius": ["Camel","Well adapted to hot deserts.","Plants","North Africa and Asia","Up to 2 m at the shoulder","40–50 years","Camels store fat, not water, in their humps."],
  "Vulpes zerda": ["Fennec fox","A small desert fox with very large ears.","Insects and small animals","North Africa","24–41 cm","About 10 years","Large ears help release heat."],
  "Androctonus australis": ["Scorpion","Has pincers and a venomous stinger.","Insects","North Africa","About 10 cm","Several years","Scorpions glow under ultraviolet light."],
  "Cerastes cerastes": ["Snake","Well adapted to hot habitats.","Small animals","North Africa","30–60 cm","Varies by species","Snakes use their tongues to explore their surroundings."],
  "Uromastyx aegyptia": ["Lizard","Often basks in the sun.","Mostly plants","North Africa and Asia","Up to 75 cm","Over 15 years","Lizards bask to regulate their body temperature."],
  "Struthio camelus": ["Ostrich","The largest living bird.","Plants and insects","Africa","Up to 2.7 m","30–40 years","Ostriches cannot fly, but they run very fast."],
  "Ursus maritimus": ["Polar bear","A large Arctic predator.","Mostly seals","Arctic","Large mammal","20–25 years","Polar bears have dark skin under their pale fur."],
  "Aptenodytes forsteri": ["Penguin","Cannot fly but swims very well.","Fish and krill","Antarctica","1.1–1.3 m","15–20 years","Penguins are adapted to cold conditions."],
  "Vulpes lagopus": ["Arctic fox","Dense fur protects it from cold.","Small animals","Arctic","45–70 cm","3–6 years","Its coat colour can change with the seasons."],
  "Odobenus rosmarus": ["Walrus","Recognised by long tusks.","Molluscs","Arctic","Up to several metres","30–40 years","Walruses use their tusks to help pull themselves onto ice."],
  "Rangifer tarandus": ["Reindeer","Lives in cold northern regions.","Lichens and plants","Northern regions","Varies by population","10–15 years","Both male and female reindeer can have antlers."],
  "Bubo bubo": ["Owl","A nocturnal bird with large eyes.","Small animals","Europe and Asia","Wingspan up to 1.9 m","Several decades","Owls can fly almost silently."],
  "Pavo cristatus": ["Peacock","Known for its colourful tail feathers.","Plants and insects","South Asia","Long decorative tail","10–20 years","Males spread their spectacular tail feathers."],
  "Aquila chrysaetos": ["Eagle","A powerful bird of prey.","Small and medium animals","Europe, Asia and North America","Wingspan up to 2.3 m","20–30 years","Eagles have excellent eyesight."],
  "Ciconia ciconia": ["Stork","A familiar migratory bird.","Insects and amphibians","Europe, Africa and Asia","About 1 m","Over 20 years","Storks migrate very long distances."],
  "Dendrocopos major": ["Woodpecker","Drums on tree trunks with its beak.","Insects and seeds","Europe and Asia","20–25 cm","Several years","Woodpeckers find insects under tree bark."]
};

const categoryEnglish = {
  forest:"Forest", water:"Water", farm:"Farm", jungle:"Jungle",
  savanna:"Savanna", desert:"Desert", cold:"Cold regions", birds:"Birds",
  news:"News", contact:"Contact", home:"Home"
};

const uiTranslations = {
  "Pažink gyvūnų pasaulį":"Discover the animal world",
  "Miškas":"Forest","Vanduo":"Water","Ūkis":"Farm",
  "Džiunglės":"Jungle","Savana":"Savanna","Dykuma":"Desert",
  "Šaltis":"Cold","Paukščiai":"Birds","Naujienos":"News",
  "Kontaktai":"Contact","Tema":"Theme",
  "Pradžia":"Home","Gyvūnų pasaulis":"Animal world",
  "🔎 Ieškok gyvūno":"🔎 Find an animal",
  "🐾 Gyvūnų pažinimo pasaulis":"🐾 Discover the animal world",
  "Kur gyvena gyvūnai?":"Where do animals live?",
  "Pasirink vietovę ir susipažink su joje gyvenančiais gyvūnais.":"Choose a habitat and meet the animals living there.",
  "Pradėti pažinimą →":"Start exploring →",
  "Kaip naudotis FAUNA?":"How to use FAUNA",
  "Pasirink gyvūnų kategoriją arba naudok paiešką.":"Choose an animal category or use the search bar.",
  "Paspausk kortelę ir peržiūrėk nuotraukas.":"Select a card and explore the photos.",
  "Pasiklausyk garso ir peržiūrėk vaizdo įrašą.":"Listen to a sound and watch a video.",
  "Ar žinojai?":"Did you know?",
  "Gyvūnai prisitaikę gyventi labai skirtingose aplinkose – nuo karštų dykumų iki ledinių vandenynų.":"Animals thrive in many different habitats, from hot deserts to icy oceans.",
  "🌲 MIŠKAS":"🌲 FOREST","🌊 VANDUO":"🌊 WATER","🌾 ŪKIS":"🌾 FARM",
  "🌴 DŽIUNGLĖS":"🌴 JUNGLE","🌿 SAVANA":"🌿 SAVANNA",
  "🏜️ DYKUMA":"🏜️ DESERT","❄️ ŠALTIEJI KRAŠTAI":"❄️ COLD REGIONS",
  "🐦 PAUKŠČIAI":"🐦 BIRDS","📰 NAUJIENOS":"📰 NEWS","✉️ KONTAKTAI":"✉️ CONTACT",
  "Kas gyvena miške?":"Who lives in the forest?",
  "Miškuose gyvena daugybė žinduolių, paukščių ir kitų gyvūnų.":"Forests are home to many mammals, birds and other animals.",
  "Kas gyvena vandenyje?":"Who lives in water?",
  "Jūrose ir vandenynuose gyvena daugybė skirtingų gyvūnų.":"Many different animals live in seas and oceans.",
  "Kas gyvena ūkyje?":"Who lives on a farm?",
  "Ūkiuose žmonės augina įvairius naminius gyvūnus.":"People keep many domestic animals on farms.",
  "Kas gyvena džiunglėse?":"Who lives in the jungle?",
  "Tropiniuose miškuose gyvena labai įvairūs gyvūnai.":"Tropical forests are home to many kinds of animals.",
  "Kas gyvena savanoje?":"Who lives in the savanna?",
  "Savanos – atviros žolėtos vietovės, kuriose gyvena daug stambių gyvūnų.":"Savannas are open grasslands where many large animals live.",
  "Kas gyvena dykumoje?":"Who lives in the desert?",
  "Dykumų gyvūnai prisitaikę prie karščio ir vandens trūkumo.":"Desert animals are adapted to heat and scarce water.",
  "Kas gyvena šaltyje?":"Who lives in cold regions?",
  "Šie gyvūnai prisitaikę išgyventi labai žemoje temperatūroje.":"These animals are adapted to extremely low temperatures.",
  "Paukščių pasaulis":"The world of birds",
  "Paukščiai skiriasi spalvomis, dydžiu, gyvenamąja vieta ir elgesiu.":"Birds vary in colour, size, habitat and behaviour.",
  "Kas naujo FAUNA?":"What's new at FAUNA?",
  "Sužinok apie naujausius FAUNA gyvūnų pasaulio papildymus.":"Explore the latest additions to the FAUNA animal world.",
  "🌿 Nauja savanos kategorija":"🌿 New savanna category",
  "FAUNA papildyta savanos gyvūnais. Čia galima susipažinti su liūtais, žirafomis, zebrais ir kitais savanos gyventojais.":"FAUNA now features savanna animals, including lions, giraffes, zebras and more.",
  "🐾 Pridėti nauji gyvūnai":"🐾 More animals added",
  "Gyvūnų sąrašai papildyti naujais miško, vandens ir džiunglių gyventojais.":"Discover new forest, ocean and jungle animals.",
  "🐦 Paukščių pasaulis":"🐦 The world of birds",
  "Paukščių skiltyje galima susipažinti su pelėdomis, papūgomis, povais ir kitais paukščiais.":"Explore owls, parrots, peacocks and other birds.",
  "Pasiūlyk gyvūną":"Suggest an animal",
  "Žinai gyvūną, kurio dar nėra FAUNA? Parašyk ir pasiūlyk jį pridėti.":"Know an animal that is missing from FAUNA? Suggest it here.",
  "Vardas":"Name","El. paštas":"Email",
  "Siūlomas gyvūnas":"Suggested animal","Telefono numeris":"Phone number",
  "Žinutė":"Message","Siųsti pasiūlymą 🐾":"Send suggestion 🐾",
  "Įvesk savo vardą":"Enter your name","Pvz. koala":"E.g., koala",
  "Kodėl šį gyvūną verta pridėti?":"Why should this animal be added?",
  "🐾 PAŽINK GYVŪNĄ":"🐾 MEET THE ANIMAL",
  "📸 Nuotraukų galerija":"📸 Photo gallery",
  "Užvesk pelę arba paspausk nuotrauką, kad ją padidintum.":"Hover over or click a photo to enlarge it.",
  "🌿 Buveinė":"🌿 Habitat","🍎 Mityba":"🍎 Diet",
  "🌍 Paplitimas":"🌍 Range","📏 Dydis":"📏 Size",
  "⏳ Gyvenimo trukmė":"⏳ Lifespan","💡 Įdomus faktas":"💡 Fun fact",
  "🎬 Gyvūnas gamtoje":"🎬 Animal in the wild",
  "Stebėk, kaip gyvūnas juda ir tyrinėja savo aplinką.":"Watch the animal move and explore its surroundings.",
  "Paleisti":"Play","Sustabdyti":"Pause","⛶ Padidinti":"⛶ Enlarge",
  "Peržiūrėti nuotraukų šaltinius":"View photo sources",
  "Nuotraukos šaltinis ir licencija":"Photo source and licence",
  "🔊 Kaip skamba šis gyvūnas?":"🔊 What does this animal sound like?",
  "Pasiklausyk tikro gyvūno balso.":"Listen to a real animal sound.",
  "🎵 Garso šaltinis ir licencija":"🎵 Sound source and licence"
};

// Fiksuojame pradinius tekstinius mazgus prieš perjungdami kalbą.
// Taip nepakeičiami HTML elementai, piktogramos ar jų ID.
const originalTextNodes = [];
const documentWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (documentWalker.nextNode()) {
  const node = documentWalker.currentNode;
  const original = node.nodeValue;
  const value = original.trim();
  if (uiTranslations[value]) originalTextNodes.push({node, original, value});
}

const placeholdersLT = new Map();
document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el => {
  placeholdersLT.set(el, el.getAttribute("placeholder"));
});

const uiText = {
  lt: {
    found: count => `Rasta gyvūnų: ${count} iš ${animals.length}`,
    none: "Nieko nerasta. Pabandyk kitą pavadinimą.",
    learn: "Sužinok daugiau →",
    about: name => `Plačiau apie ${name}`,
    photo: (name, number) => `${name}, nuotrauka ${number}`,
    galleryLoading: "Ieškoma nuotraukų...",
    searchHint: "Įrašyk pavadinimą, pvz., lapė arba fox...",
    sent: "Forma patikrinta. Tai demonstracinė svetainė, todėl pasiūlymas į serverį nesiunčiamas."
  },
  en: {
    found: count => `Animals found: ${count} of ${animals.length}`,
    none: "No animals found. Try another name.",
    learn: "Learn more →",
    about: name => `Learn more about ${name}`,
    photo: (name, number) => `${name}, photo ${number}`,
    galleryLoading: "Searching for photos...",
    searchHint: "Search by name, e.g., fox or lapė...",
    sent: "Form validated. This is a demo website, so the suggestion was not submitted to a server."
  }
};

// Visi dinaminiai pranešimai turi vieną vertimo šaltinį.
// Taip tekstas lieka išverstas ir kai pasikeičia grotuvo būsena.
const faunaDynamicEN = {
  "Paleisti":"Play", "Sustabdyti":"Pause", "⛶ Padidinti":"⛶ Enlarge",
  "⤢ Sumažinti":"⤢ Exit fullscreen", "Gyvūnas gamtoje":"Animal in the wild",
  "Ruošiamas video...":"Preparing video...",
  "Tikrinamas vaizdo įrašas...":"Checking video...",
  "Nepavyko paleisti šio video.":"Unable to play this video.",
  "Nepavyko įkelti video.":"Unable to load the video.",
  "Video failas nerastas":"Video file not found",
  "Nėra palaikomo formato":"No supported video format",
  "Šiam gyvūnui video dar neparinktas.":"No video has been selected for this animal yet.",
  "YouTube neleidžia paleisti šio video.":"This YouTube video cannot be played.",
  "YouTube grotuvas nepasiekiamas.":"YouTube player is unavailable.",
  "Jei video neveikia, atidaryk jo šaltinio nuorodą.":"If the video does not work, open its source link.",
  "Ieškoma nuotraukų...":"Searching for photos...",
  "Nuotraukų rasti nepavyko.":"No photos found.",
  "Nepavyko įkelti nuotraukų.":"Unable to load photos.",
  "Video šaltinis ir licencija – Wikimedia Commons":"Video source and licence – Wikimedia Commons",
  "Wikimedia Commons":"Wikimedia Commons",
  "Paleisti gyvūno garsą":"Play animal sound",
  "Sustabdyti gyvūno garsą":"Pause animal sound",
  "Gyvūno garsai":"Animal sounds",
  "Ieškomas įrašas...":"Searching for audio...",
  "Ieškomas garso įrašas...":"Searching for audio...",
  "Ruošiamas gyvūno garsas...":"Preparing animal sound...",
  "Paspausk ▶ ir pasiklausyk iki 15 sek.":"Press ▶ to listen for up to 15 seconds.",
  "Garsas grojamas...":"Playing audio...",
  "Garsas sustabdytas.":"Audio paused.",
  "Garsas baigėsi. Gali paleisti dar kartą.":"Audio ended. You can play it again.",
  "Nepavyko atkurti šio garso failo.":"Unable to play this audio file.",
  "Naršyklė neleido paleisti garso.":"The browser could not play the audio.",
  "Nepavyko įkelti garso iš Wikimedia.":"Unable to load audio from Wikimedia.",
  "Šiai rūšiai patikimo garso dar nerasta.":"No suitable audio was found for this species.",
  "Šio garso formato naršyklė nepalaiko.":"Your browser does not support this audio format.",
  "Šis gyvūnas neturi įprasto balso įrašo.":"This animal has no typical vocal recording.",
  "🎵 Garso šaltinis ir licencija":"🎵 Sound source and licence",
  "Ieškoti Pixabay":"Search Pixabay", "Ieškoti Pexels":"Search Pexels",
  "Vaizdo įrašo šaltinis":"Video source",
  "Video šaltinis ir licencija":"Video source and licence",
  "Išvalyti paiešką":"Clear search",
  "Uždaryti informaciją":"Close information",
  "Gyvūno nuotraukų galerija":"Animal photo gallery",
  "Gyvūno vaizdo įrašas":"Animal video",
  "Paleisti video":"Play video",
  "Sustabdyti arba paleisti video":"Pause or play video",
  "Sumažinti video":"Exit video fullscreen",
  "Padidinta gyvūno nuotrauka":"Enlarged animal photo",
  "Uždaryti nuotrauką":"Close photo",
  "Ankstesnė nuotrauka":"Previous photo",
  "Kita nuotrauka":"Next photo",
  "Garso įrašo eiga":"Audio progress",
  "Autorius nurodytas šaltinyje":"Author credited at source",
  "Licencija nurodyta šaltinyje":"Licence shown at source",
  "FAUNA naudoja iki 15 sekundžių garso ištrauką":"FAUNA uses an excerpt of up to 15 seconds"
};
const faunaDynamicLT = Object.fromEntries(
  Object.entries(faunaDynamicEN).map(([lt, en]) => [en, lt])
);
function faunaTranslate(value, lang = faunaLanguage) {
  if (typeof value !== "string") return value;
  const map = lang === "en" ? faunaDynamicEN : faunaDynamicLT;
  if (map[value]) return map[value];
  const reverse = lang === "en" ? faunaDynamicLT : faunaDynamicEN;
  const base = reverse[value] || value;
  if (lang === "en") {
    let m = base.match(/^(\d+) nuotraukos iš Wikimedia Commons$/);
    if (m) return `${m[1]} photos from Wikimedia Commons`;
    m = base.match(/^Įkeliamas video \((.+)\)\.\.\.$/);
    if (m) return `Loading video (${m[1]})...`;
    m = base.match(/^(.+) – (\d+) iš (\d+)$/);
    if (m) return `${m[1]} – ${m[2]} of ${m[3]}`;
    m = base.match(/^(.+) gamtoje$/);
    if (m) return `${m[1]} in the wild`;
  } else {
    let m = value.match(/^(\d+) photos from Wikimedia Commons$/);
    if (m) return `${m[1]} nuotraukos iš Wikimedia Commons`;
    m = value.match(/^Loading video \((.+)\)\.\.\.$/);
    if (m) return `Įkeliamas video (${m[1]})...`;
    m = value.match(/^(.+) – (\d+) of (\d+)$/);
    if (m) return `${m[1]} – ${m[2]} iš ${m[3]}`;
  }
  return base;
}

// Lietuviški / angliški garsų pavadinimai pagal rūšį.
const faunaSoundNamesEN = {
  "Canis lupus":"Wolf howling", "Alces alces":"Moose calls",
  "Erinaceus europaeus":"Hedgehog sounds", "Tursiops truncatus":"Dolphin calls underwater",
  "Bos taurus":"Cow mooing", "Equus caballus":"Horse neighing",
  "Ovis aries":"Sheep bleating", "Capra hircus":"Goat bleating",
  "Panthera leo":"Lion roaring", "Bubo bubo":"Owl hooting",
  "Pavo cristatus":"Peacock calling", "Ciconia ciconia":"Stork bill-clattering",
  "Dendrocopos major":"Woodpecker sounds", "Vulpes vulpes":"Fox calls",
  "Ursus arctos":"Bear growling", "Sciurus vulgaris":"Squirrel calls",
  "Megaptera novaeangliae":"Whale vocalisations",
  "Carcharodon carcharias":"Sharks do not have a typical voice",
  "Chelonia mydas":"Sea turtle sounds", "Octopus vulgaris":"Octopuses have no typical voice",
  "Phoca vitulina":"Seal calls", "Sus domesticus":"Pig grunting",
  "Gallus gallus domesticus":"Chicken clucking", "Panthera tigris":"Tiger roaring",
  "Macaca mulatta":"Monkey calls", "Pongo pygmaeus":"Orangutan calls",
  "Bradypus variegatus":"Sloth calls", "Panthera onca":"Jaguar roaring",
  "Ara ararauna":"Parrot calls", "Giraffa camelopardalis":"Giraffe sounds",
  "Equus quagga":"Zebra calls", "Loxodonta africana":"Elephant trumpeting",
  "Acinonyx jubatus":"Cheetah calls", "Crocuta crocuta":"Hyena calls",
  "Camelus dromedarius":"Camel calls", "Vulpes zerda":"Fennec fox calls",
  "Androctonus australis":"Scorpion movement sounds",
  "Cerastes cerastes":"Snake hissing", "Uromastyx aegyptia":"Lizard sounds",
  "Struthio camelus":"Ostrich calls", "Ursus maritimus":"Polar bear growling",
  "Aptenodytes forsteri":"Penguin calls", "Vulpes lagopus":"Arctic fox calls",
  "Odobenus rosmarus":"Walrus calls", "Rangifer tarandus":"Reindeer calls",
  "Aquila chrysaetos":"Eagle calls"
};

let faunaLanguage = "lt";
const animalSearchInput = document.getElementById("animalSearch");
const clearAnimalSearch = document.getElementById("clearSearch");

function localizedAnimal(animal) {
  if (faunaLanguage !== "en") return animal;
  const en = englishAnimals[animal.latin];
  if (!en) return animal;
  return {
    ...animal, name: en[0], description: en[1], diet: en[2],
    region: en[3], size: en[4], lifespan: en[5], fact: en[6],
    habitat: categoryEnglish[animal.category] || animal.habitat
  };
}

function filterAnimalCards() {
  const query = animalSearchInput.value.trim().toLocaleLowerCase();
  let totalShown = 0;
  document.querySelectorAll(".animal-grid[data-category]").forEach(grid => {
    const category = grid.dataset.category;
    const matches = animals.filter(animal => {
      if (animal.category !== category) return false;
      const english = englishAnimals[animal.latin]?.[0] || "";
      return !query || [animal.name, animal.latin, english,
        category, categoryEnglish[category]].some(value =>
          String(value || "").toLocaleLowerCase().includes(query));
    });
    totalShown += matches.length;
    grid.innerHTML = matches.map((original, index) => {
      const animal = localizedAnimal(original);
      return `<button type="button" class="animal-card fauna-card-enter"
          style="--card-order:${Math.min(index, 10)}"
          data-animal="${escapeHtml(original.id)}"
          aria-label="${escapeHtml(uiText[faunaLanguage].about(animal.name))}">
          <figure><div class="animal-art">${getAnimalArtwork(original)}</div>
            <figcaption>${escapeHtml(animal.name)}</figcaption></figure>
          <div class="animal-info"><h3>${escapeHtml(animal.name)}</h3>
            <p>${escapeHtml(animal.description)}</p>
            <span class="card-action">${uiText[faunaLanguage].learn}</span></div>
        </button>`;
    }).join("");
    const section = grid.closest(".animal-section");
    if (section) section.hidden = query.length > 0 && matches.length === 0;
  });
  const status = document.getElementById("searchStatus");
  status.textContent = totalShown ? uiText[faunaLanguage].found(totalShown) : uiText[faunaLanguage].none;
  clearAnimalSearch.hidden = !animalSearchInput.value;
}

function updateModalLocalization() {
  if (modal.hidden || !activeAnimal) return;
  const animal = localizedAnimal(activeAnimal);
  setText("modalName", animal.name);
  setText("modalDescription", animal.description);
  setText("modalHabitat", animal.habitat);
  setText("modalDiet", animal.diet);
  setText("modalRegion", animal.region);
  setText("modalSize", animal.size);
  setText("modalLifespan", animal.lifespan);
  setText("modalFact", animal.fact);
}

function setFaunaLanguage(nextLanguage) {
  faunaLanguage = nextLanguage === "en" ? "en" : "lt";
  document.documentElement.lang = faunaLanguage;
  document.title = faunaLanguage === "en"
    ? "FAUNA – discover the animal world"
    : "FAUNA – pažink gyvūnų pasaulį";
  document.querySelector('meta[name="description"]').content = faunaLanguage === "en"
    ? "FAUNA – an interactive website for children to discover animals."
    : "FAUNA – interaktyvi gyvūnų pažinimo svetainė vaikams.";
  for (const {node, original, value} of originalTextNodes) {
    node.nodeValue = faunaLanguage === "en"
      ? original.replace(value, uiTranslations[value]) : original;
  }
  for (const [element, placeholder] of placeholdersLT) {
    element.placeholder = faunaLanguage === "en"
      ? (uiTranslations[placeholder] || placeholder) : placeholder;
  }
  animalSearchInput.placeholder = uiText[faunaLanguage].searchHint;
  document.querySelectorAll(".language-button").forEach(button => {
    const active = button.dataset.lang === faunaLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filterAnimalCards();
  updateModalLocalization();
  updateBreadcrumb();
  const faunaAudio = document.querySelector(".fauna-sound-card");
  if (faunaAudio) {
    const title = faunaAudio.querySelector(".fauna-sound-title");
    const sub = faunaAudio.querySelector(".fauna-sound-subtitle");
    const link = faunaAudio.querySelector(".fauna-sound-source");
    if (title) title.textContent = faunaLanguage === "en"
      ? "🔊 What does this animal sound like?" : "🔊 Kaip skamba šis gyvūnas?";
    if (sub) sub.textContent = faunaLanguage === "en"
      ? "Listen to a real animal sound." : "Pasiklausyk tikro gyvūno balso.";
    if (link) link.textContent = faunaLanguage === "en"
      ? "🎵 Sound source and licence" : "🎵 Garso šaltinis ir licencija";
  }
  // Sinchronizuojame veikiančių video/garso grotuvų būsenas iš karto.
  updateVideoButtons();
  updateFullscreenControls();
  if (typeof window.faunaRefreshSoundLanguage === "function") {
    window.faunaRefreshSoundLanguage();
  }
  ["videoStatus", "videoHint", "galleryCaption", "videoFullscreenTitle",
   "lightboxCaption"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = faunaTranslate(element.textContent);
  });
  if (activeAnimal) {
    setText("videoFullscreenTitle", faunaLanguage === "en"
      ? `${localizedAnimal(activeAnimal).name} in the wild`
      : `${activeAnimal.name} gamtoje`);
  }
  const mediaSourceLink = document.getElementById("videoSource");
  if (mediaSourceLink) mediaSourceLink.textContent = faunaTranslate(mediaSourceLink.textContent);
  document.querySelectorAll(".gallery-empty").forEach(el => {
    el.textContent = faunaTranslate(el.textContent.trim());
  });
  if (!lightbox.hidden && activeAnimal) {
    showLightboxPhoto(photoIndex);
  }
  const accessibleLabels = {
    closeModal: "Uždaryti informaciją", animalVideo: "Gyvūno vaizdo įrašas",
    videoCenterPlay: "Paleisti video", videoFullscreenPlay: "Sustabdyti arba paleisti video",
    videoFullscreenExit: "Sumažinti video", lightboxClose: "Uždaryti nuotrauką",
    lightboxPrev: "Ankstesnė nuotrauka", lightboxNext: "Kita nuotrauka",
    clearSearch: "Išvalyti paiešką"
  };
  Object.entries(accessibleLabels).forEach(([id, label]) => {
    const element = document.getElementById(id);
    if (element) element.setAttribute("aria-label", faunaTranslate(label));
  });
  const gallerySection = document.querySelector(".gallery-section");
  if (gallerySection) gallerySection.setAttribute("aria-label", faunaTranslate("Gyvūno nuotraukų galerija"));
  document.querySelectorAll(".gallery-photo").forEach((button, i) => {
    if (!activeAnimal) return;
    const name = localizedAnimal(activeAnimal).name;
    const label = faunaLanguage === "en"
      ? `Enlarge ${name} photo ${i+1}` : `Padidinti ${name} nuotrauką ${i+1}`;
    button.setAttribute("aria-label", label);
    const img = button.querySelector("img");
    if (img) img.alt = uiText[faunaLanguage].photo(name, i+1);
  });
  try { sessionStorage.setItem("fauna-language", faunaLanguage); } catch {}
}

function updateBreadcrumb() {
  const current = document.getElementById("breadcrumbCurrent");
  const hash = decodeURIComponent(location.hash.slice(1)) || "home";
  const categoryName = faunaLanguage === "en"
    ? categoryEnglish[hash] : {
      forest:"Miškas",water:"Vanduo",farm:"Ūkis",jungle:"Džiunglės",
      savanna:"Savana",desert:"Dykuma",cold:"Šaltieji kraštai",
      birds:"Paukščiai",news:"Naujienos",contact:"Kontaktai",home:"Gyvūnų pasaulis"
    }[hash];
  current.textContent = categoryName || (faunaLanguage === "en" ? "Animal world" : "Gyvūnų pasaulis");
  if (faunaLanguage === "en") document.getElementById("breadcrumbHome").textContent = "Home";
  else document.getElementById("breadcrumbHome").textContent = "Pradžia";
}

animalSearchInput.addEventListener("input", filterAnimalCards);
clearAnimalSearch.addEventListener("click", () => {
  animalSearchInput.value = "";
  filterAnimalCards();
  animalSearchInput.focus();
});
document.querySelectorAll(".language-button").forEach(button => {
  button.addEventListener("click", () => setFaunaLanguage(button.dataset.lang));
});
window.addEventListener("hashchange", updateBreadcrumb);

// Papildome ankstesnes funkcijas, jų neištrindami.
const faunaOriginalOpenAnimal = openAnimal;
openAnimal = function(id) {
  faunaOriginalOpenAnimal(id);
  updateModalLocalization();
};

// Formos pranešimą pateikiame pasirinkta kalba.
const faunaOriginalSetText = setText;
setText = function(id, value) {
  if (id === "form-status" && value && faunaLanguage === "en") {
    value = uiText.en.sent;
  }
  faunaOriginalSetText(id, faunaTranslate(value));
};

// Pradinė kalba; išvengiame neužtikrinto localStorage naudojimo.
let startLanguage = "lt";
try { startLanguage = sessionStorage.getItem("fauna-language") || "lt"; } catch {}
setFaunaLanguage(startLanguage);
