/* ============================================================
   PAVEL ŠPAČEK — language switch (EN default, CS optional)
   Loaded after data.js and before script.js.
   English is the source text in index.html / data.js / script.js;
   Czech is applied on top: profile texts are swapped before the
   renderer runs, every other string is translated by its English
   text (CS) or by a pattern (RULES). Anything not listed here
   stays in English. Film titles, studios and roles are never
   translated — roles stay exactly as credited.
   ============================================================ */
(() => {
  'use strict';

  const root = document.documentElement;
  const show = () => { root.style.visibility = ''; };

  /* ---------- which language ---------- */
  let stored = null;
  try { stored = localStorage.getItem('lang'); } catch (_) {}
  const param = new URLSearchParams(location.search).get('lang');
  const lang = (param === 'cs' || param === 'en') ? param : (stored === 'cs' ? 'cs' : 'en');
  if (param === lang) { try { localStorage.setItem('lang', lang); } catch (_) {} }
  window.LANG = lang;
  window.tr = s => s;

  /* ---------- the switch ---------- */
  function setLang(next) {
    if (next === lang) return;
    let saved = true;
    try { localStorage.setItem('lang', next); } catch (_) { saved = false; }
    const url = new URL(location.href);
    if (saved) url.searchParams.delete('lang'); else url.searchParams.set('lang', next);
    if (url.href === location.href) location.reload(); else location.replace(url.href);
  }
  document.querySelectorAll('[data-lang]').forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });

  if (lang !== 'cs') { show(); return; }

  /* ============================================================
     CZECH
     ============================================================ */
  root.lang = 'cs';
  document.title = 'Pavel Špaček, LMGI — location manager a location scout, Praha';

  /* Profile texts the renderer reads from data.js */
  if (typeof profile === 'object' && profile) {
    Object.assign(profile, {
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
    });
  }

  /* Exact strings: English text → Czech */
  const CS = {
    'Skip to content': 'Přeskočit na obsah',
    // navigation
    'Subject': 'Profil',
    'Priority Files': 'Prioritní spisy',
    'Priority files': 'Prioritní spisy',
    'Index': 'Rejstřík',
    'Operations': 'Služby',
    'Guides': 'Průvodci',
    'GUIDES': 'PRŮVODCI',
    'Open a file': 'Poptat lokace',
    'OPEN A FILE →': 'POPTAT LOKACE →',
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
    'PLAY REEL': 'SPUSTIT REEL',
    'from the files — pick a frame': 'ze spisů — vyberte záběr',
    'SCOUTED FOR': 'LOKACE PRO',
    // about
    'About': 'O mně',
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
    // priority files
    'THREE DRAWERS — TRAILERS ATTACHED': 'TŘI ZÁSUVKY — TRAILERY PŘILOŽENY',
    'A short selection from the record, then every film and every series. Point at a file for studio and role; click to play the trailer.':
      'Krátký výběr, pak všechny filmy a všechny seriály. Najetím na plakát uvidíte studio a roli, kliknutím spustíte trailer.',
    'Selected work': 'Vybrané projekty',
    'Feature films': 'Celovečerní filmy',
    'Series': 'Seriály',
    'NEW': 'NOVÉ',
    '▶ PLAY TRAILER': '▶ PŘEHRÁT TRAILER',
    'IN POST': 'V POSTPRODUKCI',
    // index
    'Index of productions': 'Rejstřík produkcí',
    'FILES ON RECORD': 'SPISŮ V EVIDENCI',
    'The complete record, roles as credited; the newest titles are still being added to IMDb. Open any file for the poster, studio, role and trailer.':
      'Kompletní přehled, role podle titulků; nejnovější tituly se na IMDb teprve doplňují. Po rozkliknutí řádku uvidíte plakát, studio, roli a trailer.',
    'SEARCH': 'HLEDAT',
    'Title, studio or role': 'Název, studio nebo role',
    'ALL FILES': 'VŠE',
    'FILMS': 'FILMY',
    'ON RECORD': 'V EVIDENCI',
    'FORMAT': 'FORMÁT',
    'TV / streaming series': 'TV / streamovací seriál',
    'Short film': 'Krátký film',
    'Feature film': 'Celovečerní film',
    'NO TRAILER ON FILE': 'TRAILER NENÍ K DISPOZICI',
    '▶ PLAY': '▶ PŘEHRÁT',
    // services
    'Field operations': 'Práce v terénu',
    'STANDARD PROCEDURE — 4 PHASES': 'STANDARDNÍ POSTUP — 4 FÁZE',
    'For producers:': 'Pro producenty (anglicky):',
    // contact
    'NEW PROJECT — INTAKE FORM': 'NOVÝ PROJEKT — POPTÁVKA',
    'Looking for locations in the Czech Republic? Send the script or a moodboard, shoot dates and the places you need. The first selection from my archive of 35,000+ locations is free, with no obligation. Any size, from one location to a full series.':
      'Hledáte lokace v České republice? Pošlete scénář nebo moodboard, termíny natáčení a místa, která potřebujete. První výběr z mého archivu 35 000+ lokací je zdarma a nezávazně. Jakákoli velikost, od jedné lokace po celý seriál.',
    'NAME / PRODUCTION': 'JMÉNO / PRODUKCE',
    'PROJECT / BRIEF': 'PROJEKT / ZADÁNÍ',
    'FILE THE REQUEST →': 'ODESLAT POPTÁVKU →',
    'Opens your mail app with the message pre-filled.': 'Otevře váš poštovní program s předvyplněnou zprávou.',
    'PHONE': 'TELEFON',
    'REPLIES PERSONALLY': 'ODPOVÍDÁM OSOBNĚ',
    // footer
    'FILED UNDER: LOCATION MANAGEMENT — PRAGUE': 'ZAŘAZENO: LOCATION MANAGEMENT — PRAHA',
    'TOP ↑': 'NAHORU ↑',
    // labels for screen readers
    'Main': 'Hlavní navigace',
    'Language': 'Jazyk',
    'Filter by type': 'Filtr podle typu',
    'Close trailer': 'Zavřít trailer',
    'Play trailer': 'Přehrát trailer',
    'Project inquiry': 'Poptávka lokací',
  };

  /* Strings with a number or a name inside */
  const TYPE = { FILM: 'FILM', TV: 'TV', SHORT: 'KRÁTKÝ' };
  const RULES = [
    [/^FILE (\S+) · (FILM|TV|SHORT)$/, (m, n, t) => `SPIS ${n} · ${TYPE[t]}`],
    [/^FILE (\S+)$/, (m, n) => `SPIS ${n}`],
    [/^(\d+) FILES$/, (m, n) => `${n} ${n === '1' ? 'SPIS' : (n >= 2 && n <= 4) ? 'SPISY' : 'SPISŮ'}`],
    [/^SHOWING (\d+) OF (\d+)$/, (m, a, b) => `ZOBRAZENO ${a} Z ${b}`],
    [/^PHASE (\d+)$/, (m, n) => `FÁZE ${n}`],
    [/^PRIORITY · (\d+)$/, (m, n) => `VÝBĚR · ${n}`],
    [/^NO FILES MATCH “(.*)”\.$/, (m, q) => `ŽÁDNÝ SPIS NEODPOVÍDÁ „${q}“.`],
  ];

  function translate(text) {
    const core = text.trim();
    if (!core) return null;
    let out = Object.prototype.hasOwnProperty.call(CS, core) ? CS[core] : null;
    if (out == null) {
      for (const [re, fn] of RULES) {
        if (re.test(core)) { out = core.replace(re, fn); break; }
      }
    }
    return out == null || out === core ? null : text.replace(core, () => out);
  }
  window.tr = s => translate(String(s)) || s;

  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  const ATTRS = ['placeholder', 'aria-label'];
  // never touch titles of productions or the names of studios
  const KEEP = '.pcard__title, .pcard__studio, .irow__title, .irow__studio, .ifile__title, .ifile__orig, .sheet__title, .ticker__track, .modal__caption, .index__static';

  function textNode(n) {
    const p = n.parentElement;
    if (!p || SKIP[p.tagName] || p.closest(KEEP)) return;
    const t = translate(n.nodeValue);
    if (t != null) n.nodeValue = t;
  }
  function attrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v) { const t = translate(v); if (t != null) el.setAttribute(a, t); }
    }
  }
  function walk(node) {
    if (node.nodeType === 3) { textNode(node); return; }
    if (node.nodeType !== 1 || SKIP[node.tagName]) return;
    attrs(node);
    node.querySelectorAll('[placeholder], [aria-label]').forEach(attrs);
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) textNode(n);
  }

  walk(document.body);
  // everything the renderer writes later (rows, cards, buttons, status line)
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') textNode(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  show();
})();
