/* ============================================================
   PAVEL ŠPAČEK — Czech texts for /cs/
   One dictionary, two readers:
   · tools/build_cs.mjs writes cs/index.html from index.html
     (meta + strings + rules + profile), so the Czech page is
     real HTML that a crawler reads;
   · i18n.js applies the same texts to whatever script.js
     renders in the browser (dynamic + rules + profile).
   Keys are the English texts exactly as they stand in
   index.html / script.js. A new or changed English text needs
   its line here, then: node tools/build_cs.mjs
   Titles of productions, studios and roles are never translated.
   ============================================================ */
window.I18N_CS = {
  meta: {
    title: 'Pavel Špaček, LMGI — location manager a location scout, Praha',
    description: 'Pavel Špaček, LMGI — location manager a location scout v Praze. Lokační oddělení si najmete přímo, na projekt jakékoli velikosti. První výběr z archivu 35 000+ lokací zdarma a nezávazně. 52 kreditů na IMDb včetně Nosferatu, Jack Ryan a Das Boot.',
    ogTitle: 'Pavel Špaček, LMGI — location manager, Česká republika',
    ogDescription: 'Location manager v Praze od roku 2001. Lokační oddělení si najmete přímo, na projekt jakékoli velikosti. První výběr z archivu 35 000+ lokací zdarma a nezávazně.',
  },

  /* Texts the renderer reads from data.js (profile) */
  profile: {
    city: 'Praha',
    territory: 'Česká republika · Slovensko',
    education: 'MgA., FAMU Praha',
    tagline: 'Hledám místa, kde se odehrávají filmy.',
    about: [
      'Location manager v Praze od roku 2001: celovečerní filmy, seriály, reklamy a videoklipy, od hollywoodských studiových filmů po české, německé, turecké, japonské a bollywoodské produkce.',
      'Produkce si mě najímají přímo na lokační oddělení a rád vezmu projekt jakékoli velikosti, od jedné lokace pro jednodenní reklamu po celý seriál. Pošlete scénář nebo moodboard a termíny a během několika dní dostanete první výběr z mého archivu 35 000+ lokací a 870 000+ fotek, zdarma a nezávazně. Na větší natáčení přivedu svůj tým Film Hunters.',
    ],
    services: [
      ['Hledání lokací', 'Rozbor scénáře, kreativní konzultace, výběr lokací. Jedna lokace i celý projekt.'],
      ['Povolení a jednání s úřady', 'Povolení, smlouvy, městské části, policie, památková péče.'],
      ['Location management na place', 'Base camp, ochrana lokace, logistika, uvedení do původního stavu.'],
      ['Archiv — ČR a SR', '35 000+ lokací a 870 000+ fotek z 25 let obhlídek. První výběr dostanete zdarma, během několika dní.'],
    ],
  },

  /* Texts written in index.html */
  strings: {
    'Skip to content': 'Přeskočit na obsah',
    // navigation
    'About': 'O mně',
    'Work': 'Projekty',
    'Locations': 'Lokace',
    'Credits': 'Filmografie',
    'Services': 'Služby',
    'Guides': 'Průvodci',
    'GUIDES': 'PRŮVODCI',
    'Contact': 'Kontakt',
    'GET IN TOUCH →': 'NAPIŠTE MI →',
    // hero
    'ACTIVE — ACCEPTING PROJECTS': 'AKTIVNÍ — PŘIJÍMÁM PROJEKTY',
    'CZ · SK CLEARANCE': 'PŮSOBNOST CZ · SK',
    'LMGI MEMBER': 'ČLEN LMGI',
    'RECORD': 'ZÁZNAM',
    'productions ·': 'produkcí ·',
    'IMDb credits': 'kreditů na IMDb',
    'TERRITORY': 'ÚZEMÍ',
    'EMAIL': 'E-MAIL',
    'NOW SCREENING ·': 'PRÁVĚ BĚŽÍ ·',
    '▶ WATCH WITH SOUND': '▶ PUSTIT SE ZVUKEM',
    'PAUSE REEL': 'ZASTAVIT REEL',
    'from the files — pick a frame': 'z archivu — vyberte záběr',
    'SCOUTED FOR': 'LOKACE PRO',
    'Reel frames — choose a trailer for the background': 'Záběry — vyberte trailer na pozadí',
    // about
    'SUBJ. Nº 1623179 — OFFICIAL PORTRAIT': 'SUBJ. Nº 1623179 — OFICIÁLNÍ PORTRÉT',
    'between two scouts': 'mezi dvěma obhlídkami',
    'Twenty-five years. Hundreds of films. One location at a time.': 'Dvacet pět let. Stovky filmů. Lokace po lokaci.',
    'EDUCATION': 'VZDĚLÁNÍ',
    'MEMBER': 'ČLEN',
    'COMPANY': 'FIRMA',
    'BASED IN': 'SÍDLO',
    'Prague, Czech Republic': 'Praha, Česká republika',
    'YEARS IN THE FIELD': 'LET V TERÉNU',
    'PRODUCTIONS DELIVERED': 'DOKONČENÝCH PRODUKCÍ',
    'IMDb CREDITS': 'KREDITŮ NA IMDb',
    'TERRITORY COVERED': 'ÚZEMÍ PŮSOBNOSTI',
    // work
    'THREE ROWS — TRAILERS ATTACHED': 'TŘI ŘADY — S TRAILERY',
    'A short selection from the record, then every film and every series. Point at a poster for studio and role; click to play the trailer.':
      'Krátký výběr, pak všechny filmy a všechny seriály. Najetím na plakát uvidíte studio a roli, kliknutím spustíte trailer.',
    'Selected work': 'Vybrané projekty',
    'Feature films': 'Celovečerní filmy',
    'Series': 'Seriály',
    'Scroll selected work left': 'Posunout vybrané projekty doleva',
    'Scroll selected work right': 'Posunout vybrané projekty doprava',
    'Scroll feature films left': 'Posunout celovečerní filmy doleva',
    'Scroll feature films right': 'Posunout celovečerní filmy doprava',
    'Scroll series left': 'Posunout seriály doleva',
    'Scroll series right': 'Posunout seriály doprava',
    // locations
    'FROM THE ARCHIVE — 9 OF 35,000+': 'Z ARCHIVU — 9 Z 35 000+',
    'A few looks from my archive. Send the script or a moodboard and your dates, and you get a first selection for your project within days, free and with no obligation.':
      'Několik ukázek z mého archivu. Pošlete scénář nebo moodboard a termíny a během několika dní dostanete první výběr pro svůj projekt, zdarma a nezávazně.',
    'Castles & chateaux': 'Hrady a zámky',
    'Karlštejn Castle': 'Hrad Karlštejn',
    'Baroque interiors & libraries': 'Barokní interiéry a knihovny',
    'Strahov Library, Prague': 'Strahovská knihovna, Praha',
    'Historic towns by night': 'Historická města v noci',
    'Brutalism & socialist modernism': 'Brutalismus a socialistická moderna',
    'Strahov, Prague 6': 'Strahov, Praha 6',
    'Industrial halls': 'Průmyslové haly',
    'Holešovice, Prague 7': 'Holešovice, Praha 7',
    'Forests & mountains': 'Lesy a hory',
    'Villages & small towns': 'Vesnice a městečka',
    'Cellars, tunnels & underground': 'Sklepy, tunely a podzemí',
    'Prague rooftops': 'Pražské střechy',
    'Old Town, Prague': 'Staré Město, Praha',
    'Karlštejn Castle above a wooded valley in evening light': 'Hrad Karlštejn nad zalesněným údolím ve večerním světle',
    'Baroque library hall with frescoed ceiling and wooden bookcases': 'Barokní knihovní sál s freskovým stropem a dřevěnými regály',
    'Historic town square and street at night, lit facades': 'Historické náměstí a ulice v noci, nasvícené fasády',
    'Concrete ramps and walkways of a 1970s brutalist complex': 'Betonové rampy a lávky brutalistního areálu ze 70. let',
    'Empty factory hall with steel roof trusses and a crane gallery': 'Prázdná tovární hala s ocelovými vazníky a jeřábovou dráhou',
    'Misty beech forest with moss-covered trunks in autumn': 'Bukový les v mlze s mechem porostlými kmeny na podzim',
    'Small town with a baroque church in a wooded valley at dusk': 'Městečko s barokním kostelem v zalesněném údolí za soumraku',
    'Vaulted brick cellar with arches reflected in water': 'Klenutý cihlový sklep s oblouky zrcadlícími se ve vodě',
    'Old Town rooftops of Prague with the Týn Church spires and baroque towers': 'Střechy Starého Města s věžemi Týnského chrámu a barokními věžemi',
    'REQUEST YOUR FIRST SELECTION →': 'CHCI PRVNÍ VÝBĚR →',
    // credits
    'PRODUCTIONS': 'PRODUKCÍ',
    'The complete record, roles as credited; the newest titles are still being added to IMDb. Open any row for the poster, studio, role and trailer.':
      'Kompletní přehled, role podle titulků; nejnovější tituly se na IMDb teprve doplňují. Po rozkliknutí řádku uvidíte plakát, studio, roli a trailer.',
    'SEARCH': 'HLEDAT',
    'Title, studio or role': 'Název, studio nebo role',
    'ALL': 'VŠE',
    'FILMS': 'FILMY',
    'Filter by type': 'Filtr podle typu',
    // services
    'STANDARD PROCEDURE — 4 PHASES': 'STANDARDNÍ POSTUP — 4 FÁZE',
    'For producers:': 'Pro producenty (anglicky):',
    // contact
    'NEW PROJECT — SEND A BRIEF': 'NOVÝ PROJEKT — POŠLETE ZADÁNÍ',
    'Looking for locations in the Czech Republic? Send the script or a moodboard, shoot dates and the places you need. The first selection from my archive of 35,000+ locations is free, with no obligation. Any size, from one location to a full series.':
      'Hledáte lokace v České republice? Pošlete scénář nebo moodboard, termíny natáčení a místa, která potřebujete. První výběr z mého archivu 35 000+ lokací je zdarma a nezávazně. Jakákoli velikost, od jedné lokace po celý seriál.',
    'NAME / PRODUCTION': 'JMÉNO / PRODUKCE',
    'PROJECT / BRIEF': 'PROJEKT / ZADÁNÍ',
    'SEND THE BRIEF →': 'ODESLAT ZADÁNÍ →',
    'Opens your mail app with the message pre-filled.': 'Otevře váš poštovní program s předvyplněnou zprávou.',
    'PHONE': 'TELEFON',
    'Message on WhatsApp ↗': 'Napsat na WhatsApp ↗',
    'REPLIES PERSONALLY': 'ODPOVÍDÁM OSOBNĚ',
    // footer, menus, modal
    'FILED UNDER: LOCATION MANAGEMENT — PRAGUE': 'ZAŘAZENO: LOCATION MANAGEMENT — PRAHA',
    'TOP ↑': 'NAHORU ↑',
    'Main': 'Hlavní navigace',
    'Mobile': 'Mobilní navigace',
    'Language': 'Jazyk',
    'Pavel Špaček — top': 'Pavel Špaček — nahoru',
    'Close trailer': 'Zavřít trailer',
  },

  /* Texts written by script.js in the browser */
  dynamic: {
    'PLAY REEL': 'SPUSTIT REEL',
    'NEW': 'NOVÉ',
    '▶ PLAY TRAILER': '▶ PŘEHRÁT TRAILER',
    'IN POST': 'V POSTPRODUKCI',
    'ON RECORD': 'V EVIDENCI',
    'FORMAT': 'FORMÁT',
    'TV / streaming series': 'TV / streamovací seriál',
    'Short film': 'Krátký film',
    'Feature film': 'Celovečerní film',
    'NO TRAILER ON FILE': 'TRAILER NENÍ K DISPOZICI',
    '▶ PLAY': '▶ PŘEHRÁT',
    'Play trailer': 'Přehrát trailer',
    'Project inquiry': 'Poptávka lokací',
  },

  /* Texts with a number or a name inside: [pattern, replacement] */
  rules: [
    [/^FILE (\S+) · (FILM|TV|SHORT)$/, (m, n, t) => `Č. ${n} · ${{ FILM: 'FILM', TV: 'TV', SHORT: 'KRÁTKÝ' }[t]}`],
    [/^FILE (\S+)$/, (m, n) => `Č. ${n}`],
    [/^(\d+) FILES$/, (m, n) => `${n} ${n === '1' ? 'TITUL' : (n >= 2 && n <= 4) ? 'TITULY' : 'TITULŮ'}`],
    [/^SHOWING (\d+) OF (\d+)$/, (m, a, b) => `ZOBRAZENO ${a} Z ${b}`],
    [/^PHASE (\d+)$/, (m, n) => `FÁZE ${n}`],
    [/^PRIORITY · (\d+)$/, (m, n) => `VÝBĚR · ${n}`],
    [/^NO FILES MATCH “(.*)”\.$/, (m, q) => `ŽÁDNÝ TITUL NEODPOVÍDÁ „${q}“.`],
    [/^Show (.+) in the reel$/, (m, t) => `Ukázat ${t} v reelu`],
    [/^(.+) — file card$/, (m, t) => `${t} — karta titulu`],
    [/^(.+) — poster$/, (m, t) => `${t} — plakát`],
    [/^Filmography of Pavel Špaček, location manager \(LMGI\), Czech Republic — (\d+) productions, roles as credited\.$/,
      (m, n) => `Filmografie Pavla Špačka, location managera (LMGI), Česká republika — ${n} produkcí, role podle titulků.`],
  ],
};
