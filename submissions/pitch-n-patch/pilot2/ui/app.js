// Interactie van pilot 2. Inhoud: window.DATA (gegenereerd uit de YAML). Beslissingen: engine.js.
// Hier staat geen inhoud en geen beslisregel; alleen weergave en navigatie.
//
// Indeling: hulpjes · teksten en labels · de vraagstroom · de wizard (navigatie en voortgang) · onderdeel 1
//           (uitgangspunten) · onderdeel 2 (processen) · onderdeel 3 (vragen) · onderdeel 4 (advies) · archief
//           · uitleg (dialoog) · kopiëren · bewaren · gebeurtenissen.
//
// De pagina is één doorlopende wizard: Uitgangspunten, Processen, Vragen, Advies. De balk bovenaan (renderWizard)
// toont van links naar rechts waar je bent en hoe ver elk onderdeel is; "Vorige" en "Volgende" lopen over de
// onderdelen heen.
//
// Draait de pagina onder de server (python server/app.py), dan neemt omgeving.js het bewaren over: sessies per
// organisatie, toewijzen aan een rol, een logboek. Zonder server bestaat window.Omgeving niet en werkt alles als voorheen.
(function () {
  "use strict";
  const D = window.DATA;
  const E = window.Motor.maak(D);
  const { ONBEKEND, isOnbekend } = window.Motor;

  // ---------------------------------------------------------------- hulpjes
  const $ = (s, el = document) => el.querySelector(s);
  const ic = (naam) => `<svg class="ic" aria-hidden="true"><use href="#i-${naam}"/></svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const VORM = Object.fromEntries(D.vormen.map((v) => [v.id, v]));
  const VRAGEN = Object.keys(D.vragen);
  const CASUS = Object.fromEntries(D.casussen.map((c) => [c.id, c]));
  const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
  // Eerste letter klein, behalve bij een afkorting ("AI", "BSN").
  const kleineLetter = (t) => (/^\p{Lu}{2}/u.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  // In het document staat een tekst al onder zijn stuk: "Vóór publicatie: ..." of "Gunningscriterium: ..." is daar dubbel.
  const kortTitel = (t) => t.replace(/^(Vóór publicatie|Gunningscriterium): /, "").replace(/^./, (c) => c.toUpperCase());
  // Het label van een variant, tenzij het al in de titel staat.
  const eigenLabel = (b, va) => (va.label && !b.titel.toLowerCase().includes(va.label.toLowerCase()) ? va.label : "");

  const state = { view: "start", seal: null, casus: null, antwoorden: {}, huidig: null, effect: null, wijziging: null, begripEl: null, acties: {}, sealBron: null, sealReden: "", sealKeuze: null, bevestigd: {}, toets: [], sealPerProces: null, tab: null, sel: {}, lijstOpen: false,
    // De wizard: de stap binnen Uitgangspunten, of "Nee" bij het SEAL-niveau gekozen is, het verste onderdeel dat je
    // bereikte, en het laatste onderdeel waar je was (om naar terug te keren vanuit de uitleg of het archief).
    startStap: 0, sealNee: false, bereikt: 0, laatste: "start",
    // Aanvullende documentatie bij deze aanbesteding: alleen naam, grootte en soort. De inhoud wordt niet gelezen of bewaard.
    documenten: [], archiefOpen: null };

  // ---------------------------------------------------------------- teksten en labels

  // De mogelijke antwoorden op een vraag, als [waarde, lange tekst, korte tekst].
  function opties(q) {
    const d = D.vragen[q];
    if (d.type === "keuze") return Object.entries(d.opties).map(([k, t]) => [k, t, (d.kort_opties || {})[k] || k]);
    return [[true, "Ja", "ja"], [false, "Nee", "nee"]];
  }

  function antwoordTekst(q, v, lang = false) {
    if (q === "seal") return v;
    // Een toegewezen vraag die nog bij de rol ligt, is geen "weet ik niet" van jou.
    if (isOnbekend(v)) { const rol = window.Omgeving && window.Omgeving.ligtBijNaam(q); return rol ? `ligt bij ${rol}` : "weet ik niet"; }
    const o = opties(q).find(([k]) => k === v);
    return o ? (lang ? o[1] : o[2]) : String(v);
  }

  const labelVan = (naam) => (naam === "seal" ? "SEAL-niveau" : D.vragen[naam] ? D.vragen[naam].kort : D.afgeleid[naam].uitleg);

  // Eén voorwaarde uit een beslisregel, leesbaar: "Wat je inkoopt: SaaS of PaaS/IaaS".
  function voorwaardeTekst(naam, gewenst) {
    const waarden = Array.isArray(gewenst) ? gewenst : [gewenst];
    if (D.afgeleid[naam]) return `${D.afgeleid[naam].uitleg}${gewenst === true ? "" : ": nee"}`;
    return `${labelVan(naam)}: ${waarden.map((w) => antwoordTekst(naam, w)).join(" of ")}`;
  }
  const regelTekst = (als) => Object.entries(als).map(([k, w]) => voorwaardeTekst(k, w)).join(" en ");

  const vBadge = (v) => `<button class="b v" data-uitleg="${v}" data-tip="${esc(`${v}: ${D.soevereiniteit[v].titel}`)}">${v}</button>`;
  const vormBadge = (vorm) => `<button class="b vorm-${vorm}" data-uitleg="vorm-${vorm}" data-tip="${esc(VORM[vorm].uitleg)}">${esc(VORM[vorm].titel)}</button>`;
  // Een variant leesbaar: de soort tekst, plus het label als een bouwsteen twee varianten van die soort heeft.
  const variantHTML = (b, vid) => `${vormBadge(b.varianten[vid].vorm)}${b.varianten[vid].label ? ` ${esc(b.varianten[vid].label)}` : ""}`;
  const bronNaam = (id) => {
    const b = D.bronnen[id] || { name: id };
    return b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.name)}</a>` : esc(b.name);
  };

  // ---------------------------------------------------------------- de vraagstroom
  // Speel de antwoorden af zoals de wizard ze stelt: steeds de eerste vraag die nog iets beslist.
  // Een eerder antwoord dat door een latere wijziging niet meer nodig is, telt niet mee (en staat zo in het overzicht).
  // ---------------------------------------------------------------- begrippen (begrippen.yaml)
  // Elk begrip uit de lijst krijgt in lopende tekst een stippellijn; wijzen of klikken geeft de uitleg. Per tekstblok
  // alleen de eerste keer, zodat het rustig blijft. Een langer begrip gaat voor een korter.
  const BEGRIP_VORM = Object.entries(D.begrippen).flatMap(([id, b]) => [b.term, ...b.ook].map((v) => [v.toLowerCase(), id]));
  const BEGRIP_VAN = Object.fromEntries(BEGRIP_VORM);
  const BEGRIP_RE = new RegExp(`(?<![\\p{L}\\p{N}-])(${BEGRIP_VORM.map(([v]) => v).sort((a, b) => b.length - a.length)
    .map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "giu");
  // Zet platte tekst om naar HTML met de begrippen gemarkeerd. 'gezien' deel je tussen blokken die samen één tekst zijn.
  function metBegrippen(tekst, gezien = new Set()) {
    let uit = "", vanaf = 0;
    for (const m of String(tekst).matchAll(BEGRIP_RE)) {
      const id = BEGRIP_VAN[m[0].toLowerCase()];
      if (gezien.has(id)) continue;
      gezien.add(id);
      uit += esc(tekst.slice(vanaf, m.index)) + `<span class="begrip" tabindex="0" role="button" data-begrip="${id}" aria-describedby="begrip-pop">${esc(m[0])}</span>`;
      vanaf = m.index + m[0].length;
    }
    return uit + esc(String(tekst).slice(vanaf));
  }
  // Welke begrippen komen in een tekst voor? Voor de kantlijn, waar de tekst zelf een knop is.
  const begrippenIn = (tekst) => [...new Set([...String(tekst).matchAll(BEGRIP_RE)].map((m) => BEGRIP_VAN[m[0].toLowerCase()]))];
  const bronVanBegrip = (b) => (b.bron ? `<span class="muted small">Bron: ${esc(b.bron.naam)}, ${esc(b.bron.locator)}.</span>` : "");

  // Hetzelfde venstertje toont ook korte uitleg achter een icoon (data-tip): platte tekst, een regel per alinea.
  const tipHTML = (t) => t.split("\n").map((r, i) => (i ? `<span class="tipregel">${esc(r)}</span>` : esc(r))).join("");
  // Onderaan staat een weg naar de uitleg: bij een begrip naar de begrippenlijst, bij een tip als die een data-meer heeft.
  // Een badge die zelf al naar de uitleg leidt (data-uitleg), krijgt die link niet nog eens.
  const meerHTML = (sleutel) => `<button class="link small meer" data-uitleg="${esc(sleutel)}">Meer uitleg</button>`;
  function toonBegrip(el) {
    const pop = $("#begrip-pop");
    if (el.dataset.tip) pop.innerHTML = tipHTML(el.dataset.tip) + (el.dataset.meer ? meerHTML(el.dataset.meer) : "");
    else { const b = D.begrippen[el.dataset.begrip]; pop.innerHTML = `<b>${esc(b.term)}</b> ${esc(b.uitleg)} ${bronVanBegrip(b)}${state.view === "hoe" ? "" : meerHTML(`b-${el.dataset.begrip}`)}`; }
    pop.hidden = false;
    const r = el.getBoundingClientRect();
    const breed = Math.min(360, window.innerWidth - 24);
    pop.style.width = `${breed}px`;
    pop.style.left = `${Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + window.innerWidth - breed - 12))}px`;
    pop.style.top = `${r.bottom + window.scrollY + 6}px`;
    state.begripEl = el;
  }
  function verbergBegrip() { $("#begrip-pop").hidden = true; state.begripEl = null; }

  // Het niveau dat nu voor de vragen telt. Wie het vastgelegde niveau herziet ("wijzig"), doorloopt de vragen alsof er
  // nog geen niveau is; het oude niveau blijft gelden tot er een nieuw is vastgelegd.
  const sealNu = () => (state.sealHerzien ? null : state.seal);
  const sealOpen = () => !sealNu();

  function stroom() {
    const antw = { seal: sealNu() };
    const gesteld = [];
    for (;;) {
      const nodig = E.nogNodig(antw, new Set(gesteld));
      if (!nodig.length) return { antw, gesteld, volgende: null };
      const q = nodig[0];
      if (!(q in state.antwoorden)) return { antw, gesteld, volgende: q };
      antw[q] = state.antwoorden[q];
      gesteld.push(q);
    }
  }

  // Alle vragen die nog beantwoord moeten worden, niet alleen de eerstvolgende. Een onbeantwoorde vraag telt daarbij als
  // "weet ik niet"; de eerste is precies stroom().volgende, de rest is de beste schatting tot die beantwoord is.
  function volledigeStroom() {
    const antw = { seal: sealNu() }, gevraagd = new Set(), open = [], beantwoord = [];
    for (;;) {
      const nodig = E.nogNodig(antw, gevraagd);
      if (!nodig.length) return { open, beantwoord };
      const q = nodig[0];
      gevraagd.add(q);
      if (q in state.antwoorden) { antw[q] = state.antwoorden[q]; beantwoord.push(q); } else open.push(q);
    }
  }
  const openVragen = () => volledigeStroom().open;
  // Na een gewijzigd antwoord: welke vragen zijn daardoor nieuw en staan nog open?
  const nogNieuw = () => (state.wijziging ? state.wijziging.nieuw.filter((q) => !(q in state.antwoorden) && openVragen().includes(q)) : []);

  // Voorgestelde antwoorden: eerst uit de classificatietoets (per proces, het zwaarste), dan uit een eerdere
  // aanbesteding uit het archief.
  // Onder de server komt state.toets uit de toets die per proces is ingevuld (omgeving.js).
  const toetsVoorstel = () => (state.toets.length ? E.toetsVoorstel(state.toets) : null);
  const voorstel = (q) => {
    const t = toetsVoorstel();
    if (t && q in t.antwoorden) return { waarde: t.antwoorden[q], herkomst: t.herkomst[q].replace(/^classificatietoets(, |: )/, ""), bron: "de classificatietoets", toets: true };
    // In een omgeving per organisatie (omgeving.js) volgt het soort organisatie uit de omgeving.
    const o = window.Omgeving && window.Omgeving.voorstel(q);
    if (o) return o;
    const c = state.casus && CASUS[state.casus];
    return c && q in c.antwoorden && !isOnbekend(c.antwoorden[q]) ? { waarde: c.antwoorden[q], herkomst: c.herkomst[q] || "", casus: c, bron: "de eerdere aanbesteding" } : null;
  };
  // Plaatshouders in de teksten: uit de classificatietoets als die is ingevuld, anders vult de inkoper ze in.
  function vulIn(tekst) {
    const t = toetsVoorstel();
    const met = t ? t.processen.filter((p) => state.toets[t.processen.indexOf(p)].naam) : [];
    if (!met.length) return tekst;
    const namen = met.map((p) => p.naam);
    const lijst = namen.length > 1 ? `${namen.slice(0, -1).join(", ")} en ${namen.at(-1)}` : namen[0];
    let uit = tekst.replace(/\[processen\]/g, lijst);
    if (met.length > 1) {
      const antw = stroom().antw;
      const niveau = met.map((p) => Number(E.sealVoorstel({ ...antw, ...p.antwoorden }).seal.slice(-1)));
      const hoogst = Math.max(...niveau);
      if (niveau.filter((n) => n === hoogst).length === 1) uit = uit.replace(/\[het zwaarste proces\]/g, namen[niveau.indexOf(hoogst)]);
    }
    return uit;
  }

  function telling(res) {
    const t = { open: 0, niet: 0, op: 0, perVorm: Object.fromEntries(D.vormen.map((v) => [v.id, 0])) };
    for (const [bid, bes] of Object.entries(res)) {
      if (bes.status === "op") { t.op++; t.perVorm[D.bouwstenen[bid].varianten[bes.variant].vorm]++; } else t[bes.status]++;
    }
    return t;
  }

  // ---------------------------------------------------------------- de wizard: navigatie en voortgang
  const DELEN = [
    { id: "start", titel: "Uitgangspunten" },
    { id: "processen", titel: "Processen" },
    { id: "vragen", titel: "Vragen" },
    { id: "advies", titel: "Advies" },
  ];
  // Onder de server staat het onderdeel Processen in de omgeving (omgeving.js): dan is de view "omgeving".
  const deelNu = () => {
    if (state.view === "omgeving") return window.Omgeving && window.Omgeving.scherm() === "processen" ? 1 : -1;
    return DELEN.findIndex((d) => d.id === state.view);
  };

  function ga(view) {
    // Onder de server kies en toets je de processen in je omgeving; die haalt eerst de laatste stand op.
    if (view === "processen" && window.Omgeving) return window.Omgeving.processen();
    // Met een omgeving per organisatie (omgeving.js) kies je eerst een sessie; tot dan blijf je in het overzicht.
    if (view === "hulp") view = "hoe"; // de oude hulppagina is nu onderdeel van de uitleg
    if (window.Omgeving && !window.Omgeving.magNaar(view)) view = "omgeving";
    // Naar de uitleg: onthoud waar je was, voor de knop "Terug naar ...". Elders heen: die knop vervalt.
    if (view === "hoe" && state.view !== "hoe") state.terug = { view: state.view, y: window.scrollY };
    if (view !== "hoe") state.terug = null;
    state.view = view;
    verbergBegrip();
    // Het niveau herzien doe je bij de vragen. Ga je weg zonder iets vast te leggen, dan blijft het oude niveau staan.
    if (view !== "vragen") state.sealHerzien = false;
    for (const v of ["start", "processen", "vragen", "advies", "archief", "hoe", "omgeving"]) $(`#v-${v}`).classList.toggle("on", v === view);
    const deel = deelNu();
    if (deel >= 0) { state.bereikt = Math.max(state.bereikt, deel); state.laatste = DELEN[deel].id; }
    document.querySelectorAll(".zijbalk nav button[data-view]").forEach((b) => {
      // "Je aanbesteding" licht op in elk onderdeel van de wizard; de andere knoppen bij hun eigen scherm. In de uitleg
      // licht eerst "Zo werkt het" op; bij het scrollen het onderdeel waar je bent (volgUitleg).
      const hier = "verder" in b.dataset ? deel >= 0 : b.dataset.view === view && !b.dataset.naar;
      b.classList.toggle("on", hier);
      if (hier) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    document.body.classList.remove("zijbalk-open");
    if (view === "start") renderStart();
    if (view === "processen") renderProcessen();
    if (view === "vragen") renderVraag();
    if (view === "advies") renderAdvies();
    if (view === "archief") renderArchief();
    if (view === "hoe") renderTerug();
    if (view === "omgeving") window.Omgeving.render();
    if (window.Omgeving) window.Omgeving.balk();
    renderWizard();
    bewaar();
    window.scrollTo({ top: 0 });
    merk();
  }

  // ---------------------------------------------------------------- terug en vooruit in de browser
  // De browserknoppen veranderen alleen wáár je bent, nooit wat je invulde: antwoorden, SEAL-niveau en toewijzingen
  // blijven zoals ze nu zijn. Elke plek (scherm, stap, vraag, tab) is een stap in de geschiedenis. Ga je terug naar een
  // plek die door een wijziging niet meer bestaat (een vraag die niet meer nodig is), dan kom je op de dichtstbijzijnde
  // plek die wel klopt, met een melding. Zo hoeven we niet bij te houden wát er veranderde.
  const GESCH = window.history && typeof window.history.pushState === "function" ? window.history : null;
  if (GESCH && "scrollRestoration" in GESCH) GESCH.scrollRestoration = "manual";
  let herstellend = false;
  // Hoe ver je op de huidige plek gescrold bent. ga() scrolt naar boven vóór merk(), dus window.scrollY is dan al 0;
  // het scroll-event komt pas later, zodat deze waarde dan nog die van de vorige plek is.
  let laatsteY = 0;
  document.addEventListener("scroll", () => { laatsteY = window.scrollY; }, { passive: true });
  function plek() {
    const p = { view: state.view };
    if (state.view === "start") p.stap = state.startStap;
    if (state.view === "vragen") p.vraag = state.huidig || "einde";
    if (state.view === "advies") p.tab = state.tab;
    if (state.view === "archief") p.archief = state.archiefOpen;
    if (window.Omgeving) p.omg = window.Omgeving.plek();
    return p;
  }
  // Het adres in de balk: leesbaar en te verversen (zonder server). De volledige plek staat in history.state.
  function adres(p) {
    const deel = { start: p.stap + 1, vragen: p.vraag, advies: p.tab, archief: p.archief, omgeving: p.omg && p.omg.scherm }[p.view];
    return `#/${p.view === "hoe" ? "uitleg" : p.view}${deel !== undefined && deel !== null ? `/${encodeURIComponent(deel)}` : ""}`;
  }
  function merk() {
    if (!GESCH) return;
    const p = plek(), nu = GESCH.state && GESCH.state.plek;
    if (nu && JSON.stringify(nu) === JSON.stringify(p)) return;
    // Weigert de browser (sommige omgevingen staan geen adreswijziging toe), dan werkt alles verder zonder geschiedenis.
    try {
      if (herstellend || !nu) return GESCH.replaceState({ plek: p, y: 0 }, "", adres(p));
      GESCH.replaceState({ ...GESCH.state, y: laatsteY }, ""); // waar je was op de vorige plek, voor als je terugkomt
      GESCH.pushState({ plek: p, y: 0 }, "", adres(p));
    } catch { /* geen geschiedenis */ }
  }
  async function naarPlek(p, y) {
    herstellend = true;
    if ($("#anderen").open) $("#anderen").close();
    try {
      if (window.Omgeving && !(await window.Omgeving.naarPlek(p))) return;
      if (p.view === "start") state.startStap = p.stap || 0;
      if (p.view === "archief") state.archiefOpen = p.archief || null;
      if (p.view === "advies" && p.tab) state.tab = p.tab;
      if (p.view === "vragen") {
        const s = stroom();
        const kan = p.vraag === "einde" ? !s.volgende : s.gesteld.includes(p.vraag) || p.vraag === s.volgende;
        state.huidig = p.vraag === "einde" ? null : p.vraag;
        if (!kan) { state.huidig = s.volgende; toast("Die vraag hoort niet meer bij je antwoorden; dit is de vraag die nu aan de beurt is"); }
        state.effect = null; state.wijziging = null;
      }
      if (p.view !== "omgeving") ga(p.view);
      window.scrollTo({ top: y || 0 });
      laatsteY = y || 0;
    } finally { herstellend = false; merk(); }
  }
  // Voor omgeving.js: schermwissels die geen eigen stap in de geschiedenis horen te zijn (het eerste scherm na laden).
  async function zonderNieuweStap(f) {
    herstellend = true;
    try { await f(); } finally { herstellend = false; merk(); }
  }
  if (GESCH) window.addEventListener("popstate", (ev) => { if (ev.state && ev.state.plek) naarPlek(ev.state.plek, ev.state.y); });
  // Zonder server: een adres als #/vragen/dienstmodel opent die plek na het verversen (als die nog bestaat).
  function plekUitAdres() {
    const m = /^#\/([a-z]+)(?:\/(.+))?$/.exec((window.location && window.location.hash) || "");
    if (!m) return null;
    const view = m[1] === "uitleg" ? "hoe" : m[1], deel = m[2] ? decodeURIComponent(m[2]) : null;
    if (!["start", "vragen", "advies", "archief", "hoe"].includes(view)) return null;
    return { view, stap: view === "start" ? Math.max(0, Math.min(1, Number(deel) - 1 || 0)) : undefined, vraag: view === "vragen" ? deel || "einde" : undefined, tab: view === "advies" ? deel : undefined, archief: view === "archief" ? deel : undefined };
  }

  // Per onderdeel: hoe ver het is (0 tot 1) en één regel over de stand. Geen beslisregel: alleen tellen.
  function voortgang() {
    const s = stroom();
    const open = openVragen().length, gesteld = s.gesteld.length;
    const nu = deelNu();
    const bereikt = Math.max(state.bereikt, gesteld ? 2 : 0);
    const basis = [state.casus && "eerdere aanbesteding", state.documenten.length && meervoud(state.documenten.length, "document", "documenten"),
      state.seal && state.sealBron === "vooraf" && state.seal].filter(Boolean);
    const pr = window.Omgeving ? window.Omgeving.procesStand() : { n: state.toets.length, getoetst: state.toets.length };
    // Het SEAL-voorstel is de laatste stap van de vragen, als het niveau niet vooraf vastligt.
    const totaal = gesteld + open + (state.seal ? 0 : 1);
    const pos = state.huidig && s.gesteld.includes(state.huidig) ? s.gesteld.indexOf(state.huidig) : gesteld;
    const vragenKlaar = !s.volgende && Boolean(state.seal);
    return [
      { klaar: bereikt > 0, deel: nu === 0 ? state.startStap / 2 : bereikt > 0 ? 1 : 0,
        tekst: nu === 0 ? `Stap ${state.startStap + 1} van 2` : basis.join(" · ") || (bereikt > 0 ? "Niets vooraf" : "Documentatie en SEAL") },
      { klaar: bereikt > 1, deel: pr.n ? pr.getoetst / pr.n : bereikt > 1 ? 1 : 0,
        tekst: pr.n ? (window.Omgeving ? `${pr.getoetst} van ${pr.n} getoetst` : meervoud(pr.n, "proces", "processen")) : bereikt > 1 ? "Overgeslagen" : "Kritikaliteit en BIV" },
      { klaar: vragenKlaar, deel: vragenKlaar ? 1 : totaal ? gesteld / totaal : 0,
        tekst: nu === 2 && !vragenKlaar ? (state.huidig ? `Vraag ${pos + 1} van ${gesteld + open}` : "SEAL-niveau vastleggen")
          : gesteld ? `${gesteld} beantwoord${open ? `, ${open} open` : ""}` : "" },
      { klaar: false, deel: vragenKlaar ? 1 : 0, tekst: state.seal ? `${state.seal}${vragenKlaar ? ", compleet" : ", nog niet compleet"}` : "Teksten met bron en reden" },
    ];
  }

  // De balk bovenaan: vier onderdelen van links naar rechts, elk met een eigen voortgangsbalk. Onder de server alleen
  // met een open sessie; wie alleen mag inzien, kan alleen naar het advies.
  function renderWizard() {
    const el = $("#wizard");
    const toon = !window.Omgeving || window.Omgeving.heeftSessie();
    el.hidden = !toon;
    if (!toon) { el.innerHTML = ""; return; }
    const nu = deelNu(), stand = voortgang();
    const inzien = Boolean(window.Omgeving && window.Omgeving.magWijzigen());
    el.innerHTML = `<ol>${DELEN.map((d, i) => {
      const v = stand[i];
      const dicht = inzien ? d.id !== "advies" : d.id === "advies" && !state.seal && !Object.keys(state.antwoorden).length;
      const cls = i === nu ? "nu" : v.klaar ? "klaar" : "";
      return `<li class="${cls}"><button data-view="${d.id}" ${i === nu ? 'aria-current="step"' : ""} ${dicht ? "disabled" : ""}>
        <span class="wz-n" aria-hidden="true">${v.klaar && i !== nu ? ic("vink") : i + 1}</span>
        <span class="wz-t"><b>${d.titel}</b>${v.tekst ? `<small>${esc(v.tekst)}</small>` : ""}</span></button>
        <span class="wz-balk" role="progressbar" aria-label="Voortgang ${d.titel}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v.deel * 100)}"><i style="width:${Math.round(v.deel * 100)}%"></i></span></li>`;
    }).join("")}</ol>`;
  }

  // ---------------------------------------------------------------- onderdeel 1: uitgangspunten
  // Twee stappen, beide optioneel. Stap 1: is er aanvullende documentatie, of baseer je het op een eerdere aanbesteding uit het
  // archief? Stap 2: is het SEAL-niveau al bepaald (1 tot 4), of nee?
  // Onder de server zie je alleen de aanbestedingen van je eigen organisatie (omgeving.js).
  const archiefLijst = () => (window.Omgeving ? D.casussen.filter((c) => window.Omgeving.eigenCasus(c.id) || c.id === state.casus) : D.casussen);
  // "SaaS BAG-applicatie, Purmerend (met ...)" wordt een titel en een ondertitel, zoals op het voorblad van een stuk.
  // De organisatie staat achteraan, na de laatste komma die niet tussen haakjes staat.
  function casusTitel(c) {
    const haak = c.naam.indexOf(" (");
    const i = (haak < 0 ? c.naam : c.naam.slice(0, haak)).lastIndexOf(", ");
    if (i >= 0) return [c.naam.slice(0, i), c.naam.slice(i + 2)];
    return haak < 0 ? [c.naam, ""] : [c.naam.slice(0, haak), c.naam.slice(haak + 1)];
  }
  const grootte = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} kB`);

  // Een aanbesteding uit het archief als klein document: een vel met een omgevouwen hoek.
  function docKaart(c, attr, gekozen = false) {
    const [titel, sub] = casusTitel(c);
    return `<button class="docthumb ${gekozen ? "on" : ""}" ${attr} ${attr.startsWith("data-casus") ? `aria-pressed="${gekozen}"` : ""}>
      <span class="dt-soort">Aanbesteding</span><b class="dt-titel">${esc(titel)}</b>${sub ? `<span class="dt-sub">${esc(sub)}</span>` : ""}
      <span class="dt-regels" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="dt-voet">${c.seal ? `${esc(c.seal)} · ` : ""}${meervoud(Object.keys(c.antwoorden).length, "antwoord", "antwoorden")}</span>
      ${gekozen ? `<span class="dt-gekozen">${ic("vink")} gekozen</span>` : ""}</button>`;
  }

  function renderStart() {
    $("#v-start").innerHTML = state.startStap === 0 ? startBasisHTML() : startSealHTML();
  }

  function startBasisHTML() {
    const lijst = archiefLijst();
    const aantal = Object.keys(state.antwoorden).length;
    const docs = state.documenten.map((d, i) => `<li>${ic("advies")}<span><b>${esc(d.naam)}</b> <span class="muted">${esc(grootte(d.grootte))}</span></span>
      <button class="icoon klein gevaar" data-docweg="${i}" data-tip="Haal weg" aria-label="Haal ${esc(d.naam)} weg">${ic("weg")}</button></li>`).join("");
    return `<p class="qnum">Uitgangspunten · stap 1 van 2</p>
      <h2 class="qtext">Is er aanvullende documentatie, of wil je het baseren op een eerdere aanbesteding?</h2>
      <p class="lead">Beide zijn optioneel. Heb je geen van beide, ga dan door: je beantwoordt de vragen dan zelf. <button class="link" data-view="hoe">Zo werkt het</button></p>
      <div class="tweeluik">
        <section class="kaart">
          <h3>${ic("upload")} Aanvullende documentatie</h3>
          <p class="muted small">Bijvoorbeeld een inkoopstrategie, een marktverkenning of een concept van het Programma van Eisen.</p>
          <label class="dropzone" id="dropzone"><input type="file" id="doc-upload" class="verborgen" multiple>
            ${ic("upload")}<span><b>Kies bestanden</b> of sleep ze hierheen</span></label>
          ${docs ? `<ul class="doclijst">${docs}</ul>` : ""}
          <p class="small muted">De tool leest de inhoud nog niet: we bewaren alleen de naam, en die komt als bijlage in je dossier. De vragen beantwoord je zelf.</p>
        </section>
        <section class="kaart">
          <h3>${ic("archief")} Eerdere aanbesteding</h3>
          <p class="muted small">Kies er een uit het archief die op de jouwe lijkt. De antwoorden staan dan als voorstel klaar bij de vragen; jij bevestigt of wijzigt ze.</p>
          ${lijst.length ? `<div class="docrij klein">${lijst.map((c) => docKaart(c, `data-casus="${c.id}"`, state.casus === c.id)).join("")}</div>
            <p class="small">${state.casus ? `<button class="link" data-casus="">Toch geen eerdere aanbesteding</button> · ` : ""}<button class="link" data-view="archief">Bekijk ze in het archief</button></p>`
            : `<p class="muted">Het archief van je organisatie is nog leeg.</p>`}
        </section>
      </div>
      <div class="nav"><span class="muted small">${aantal ? `Je ${meervoud(aantal, "antwoord is", "antwoorden zijn")} bewaard. <button class="link" data-actie="verder">Ga verder bij de vragen</button><span id="start-opnieuw"> · <button class="link" data-actie="opnieuw">Wis alles en begin opnieuw</button></span>` : ""}</span>
        <button class="primary" data-actie="start-volgende">Volgende</button></div>`;
  }

  function startSealHTML() {
    const n = state.seal && D.seal.niveaus[state.seal];
    const nee = !state.seal && (state.sealNee || Object.keys(state.antwoorden).length > 0);
    return `<p class="qnum">Uitgangspunten · stap 2 van 2</p>
      <h2 class="qtext" id="seal-vraag">Heb je het SEAL-niveau al bepaald? <span class="tip" tabindex="0" data-tip="SEAL zegt hoe zwaar de eisen aan soevereiniteit zijn, van 1 (juridisch) tot 4 (volledig)." data-meer="seal" aria-label="Wat is SEAL?">i</span></h2>
      <p class="lead">Bijvoorbeeld met de DACC-tool. Zo niet, dan stellen we na de vragen een niveau voor en leg jij het vast.</p>
      <div class="schaal vijf" id="seals" role="group" aria-labelledby="seal-vraag"><button class="nee ${nee ? "on" : ""}" data-seal="" aria-pressed="${nee}"><b>Nee</b><span>Stel na de vragen een niveau voor</span></button>
        ${Object.entries(D.seal.niveaus).map(([s, d]) =>
        `<button class="${state.seal === s ? "on" : ""}" data-seal="${s}" aria-pressed="${state.seal === s}"><b>${s}</b><span>${esc(d.titel)}</span></button>`).join("")}</div>
      <p class="seal-uitleg" id="seal-uitleg">${n ? `<b>${esc(n.titel)}.</b> ${esc(n.uitleg)}` : nee ? "Na de laatste vraag zie je een voorstel uit je antwoorden, met de reden erbij." : ""}</p>
      <div class="nav"><button class="ghost" data-actie="start-vorige">Vorige</button>
        <button class="primary" data-actie="start-volgende">Volgende: processen</button></div>`;
  }

  // Documentatie toevoegen: we onthouden naam, grootte en soort. De inhoud blijft op je eigen computer.
  function voegDocumentenToe(bestanden) {
    if (!bestanden || !bestanden.length || magNiet()) return;
    for (const f of bestanden) {
      if (state.documenten.some((d) => d.naam === f.name && d.grootte === f.size)) continue;
      state.documenten.push({ naam: String(f.name).slice(0, 200), grootte: f.size, soort: f.type || "" });
    }
    bewaar();
    renderStart();
    renderWizard();
  }

  // ---------------------------------------------------------------- onderdeel 2: processen (zonder server)
  // Uitslag van de classificatietoets, per proces dat deze dienst gebruikt (toets-naar-vragen.yaml). Onder de server
  // kies je de processen uit de registers en doe je de toets daar (omgeving.js); dit scherm is er dan niet.
  function renderProcessen() {
    $("#v-processen").innerHTML = `<p class="qnum">Processen</p>
      <h2 class="qtext">Welke processen ondersteunt het?</h2>
      <p class="lead">Vul per proces de uitslag van de classificatietoets in (kritikaliteit en BIV). Dan stellen we de antwoorden over gegevens en continuïteit voor. Optioneel: weet je het nog niet, ga dan door. <span class="tip" tabindex="0" data-tip="Bij meerdere processen telt per vraag het zwaarste proces. Jij bevestigt elk voorstel bij de vragen. Ontbreekt de vertrouwelijkheid (V), dan komt er een actiepunt vóór publicatie bij." aria-label="Meer uitleg">?</span></p>
      <div id="toets-processen"></div>
      <div class="nav"><button class="ghost" data-actie="proces-vorige">Vorige</button>
        <button class="primary" data-actie="naar-vragen">${state.toets.length ? "Volgende: de vragen" : "Sla over: naar de vragen"}</button></div>`;
    renderToets();
  }

  function renderToets() {
    const velden = Object.entries(D.toets.velden);
    const opts = (v) => v.soort === "score" ? [1, 2, 3, 4, 5] : v.soort === "jnw" ? ["ja", "nee", "weet-ik-niet"] : v.opties || [];
    const veld = (i, p, k, v) => v.soort === "tekst"
      ? `<label>${esc(v.label)}<input type="text" data-ti="${i}" data-tveld="${k}" value="${esc(p[k] || "")}" placeholder="bijvoorbeeld Jeugdzorgdossiers"></label>`
      : `<div class="tveld"><span>${esc(v.label)}</span><span class="keuzes ${v.soort === "score" ? "cijfers" : ""}" role="radiogroup" aria-label="${esc(v.label)}">${opts(v).map((o) =>
        `<label class="keus"><input type="radio" name="t${i}-${k}" data-ti="${i}" data-tveld="${k}" value="${o}" ${String(p[k]) === String(o) ? 'checked data-aan="1"' : ""}><span>${esc(String(o).replace(/-/g, " "))}</span></label>`).join("")}</span></div>`;
    $("#toets-processen").innerHTML = state.toets.map((p, i) => `<fieldset class="tproces"><legend>Proces ${i + 1}</legend>
        <div class="tvelden">${velden.map(([k, v]) => veld(i, p, k, v)).join("")}</div>
        <button class="link small" data-toetsweg="${i}">Verwijder dit proces</button></fieldset>`).join("") +
      `<p><button class="ghost" data-toetserbij>${ic("plus")} ${state.toets.length ? "Nog een proces toevoegen" : "Uitslag van een proces invullen"}</button></p>
       <p class="small muted" id="toets-uitkomst">${toetsSamenvatting()}</p>`;
  }
  function toetsSamenvatting() {
    const t = toetsVoorstel();
    if (!t) return "";
    const n = Object.keys(t.antwoorden).length;
    if (!n) return "Nog geen voorstellen: vul per proces in wat uit de toets kwam.";
    return `Stelt ${meervoud(n, "antwoord", "antwoorden")} voor${t.processen.length > 1 ? ", per vraag uit het zwaarste proces" : ""}. Je bevestigt elk antwoord bij de vragen.`;
  }

  // ---------------------------------------------------------------- onderdeel 3: vragen
  // Eén vraag tegelijk. Een antwoord brengt je meteen naar de volgende vraag; wat het antwoord deed, staat daar bovenaan.
  function renderVraag() {
    verbergBegrip();
    const s = stroom();
    if (!state.huidig || (!s.gesteld.includes(state.huidig) && state.huidig !== s.volgende)) state.huidig = s.volgende;
    const q = state.huidig;
    if (state.view === "vragen") merk();
    renderOnder(s);
    renderWizard();
    if (!q && sealOpen()) return renderSealStap(s);
    if (!q) {
      $("#qcard").innerHTML = `${state.effect ? effectKort(state.effect) : ""}<h2 class="qtext">Alle vragen die bij jouw inkoop iets uitmaken, zijn beantwoord.</h2>
        <p class="muted">${meervoud(s.gesteld.length, "vraag", "vragen")} gesteld; de andere ${VRAGEN.length - s.gesteld.length} deden er bij jouw antwoorden niet toe.</p>
        <div class="nav"><button class="ghost" data-actie="vorige">Vorige</button><button class="primary" data-actie="advies">Bekijk het advies</button></div>`;
      return;
    }
    const d = D.vragen[q];
    const pos = s.gesteld.includes(q) ? s.gesteld.indexOf(q) : s.gesteld.length;
    const v = voorstel(q);
    const gekozen = q in state.antwoorden ? state.antwoorden[q] : undefined;
    const afh = Object.values(D.bouwstenen).filter((b) => E.afhankelijk(b).has(q));
    const knoppen = opties(q).map(([w, tekst], i) => {
      const cls = [gekozen === w ? "on" : "", v && v.waarde === w && gekozen === undefined ? "voorstel" : ""].join(" ");
      return `<button class="${cls}" data-antw="${i}" aria-pressed="${gekozen === w}"><span class="k" aria-hidden="true">${i + 1}</span>${esc(tekst)}</button>`;
    }).join("");
    const laatste = !(s.gesteld.indexOf(q) + 1 < s.gesteld.length || s.volgende !== q && s.volgende);
    const nieuw = nogNieuw();
    const isNieuw = nieuw.includes(q);
    const gezien = new Set();
    $("#qcard").innerHTML = `
      ${state.effect && state.effect.q !== q ? effectKort(state.effect) : ""}
      ${isNieuw ? `<div class="vervolg" role="status"><b>Nieuwe vraag door je wijziging bij "${esc(kleineLetter(D.vragen[state.wijziging.q].kort))}".</b>
        ${nieuw.length > 1 ? `Nog ${nieuw.length} nieuwe vragen te gaan, deze meegeteld. Daarna is je advies weer compleet.` : "Dit is de laatste; daarna is je advies weer compleet."}</div>` : ""}
      <p class="qnum">${isNieuw ? "Nieuwe vraag" : `Vraag ${pos + 1}`}</p>
      <h2 class="qtext" id="vraagtekst">${metBegrippen(d.vraag, gezien)}</h2>
      ${d.niveau === "proces" && s.antw.processen_verschillend === true ? `<p class="proceshint">Beantwoord voor het zwaarste proces dat deze dienst gebruikt.</p>` : ""}
      ${v ? `<p class="prefill">Voorstel uit ${v.bron}: <b>${esc(antwoordTekst(q, v.waarde, true))}</b>${v.herkomst ? ` <span class="tip" tabindex="0" data-tip="${esc(v.toets ? `Uit de toets: ${v.herkomst}` : `Uit de aanbesteding: "${v.herkomst.replace(/^"|"$/g, "")}"`)}" aria-label="Waar komt dit voorstel vandaan?">i</span>` : ""}. Kies het om te bevestigen.</p>` : ""}
      <div class="answers" role="group" aria-labelledby="vraagtekst" aria-describedby="sneltoets">${knoppen}</div>
      <button class="onb ${gekozen === ONBEKEND ? "on" : ""}" data-antw="onb" aria-pressed="${gekozen === ONBEKEND}">Weet ik niet</button>
      ${window.Omgeving ? window.Omgeving.bijVraag(q) : ""}
      <details class="waarom"><summary>Waarom vragen we dit?</summary>
        ${d.toelichting ? `<p><b>Waar vind je het antwoord?</b> ${metBegrippen(d.toelichting, gezien)}</p>` : ""}
        <p>${metBegrippen(d.waarom, gezien)}</p>
        <p class="small muted">Dit antwoord beslist mee over:</p>
        <ul class="small">${afh.map((b) => `<li>${esc(b.titel)}</li>`).join("")}</ul>
        <p class="small muted">"Weet ik niet" mag altijd. Wat ervan afhangt, wordt een <button class="link" data-uitleg="open">open punt</button> in het advies.</p>
      </details>
      <div class="nav"><button class="ghost" data-actie="vorige">Vorige</button>
        ${gekozen !== undefined ? `<button class="primary" data-actie="volgende">${laatste ? "Bekijk het advies" : "Volgende vraag"}</button>` : ""}</div>
      <p class="verborgen" id="sneltoets">Sneltoetsen: 1 tot ${opties(q).length} kiest een antwoord, vraagteken is weet ik niet.</p>`;
  }

  // ---------------------------------------------------------------- SEAL-voorstel: de laatste stap
  // Geen vooraf bepaald niveau: na de vragen een voorstel uit de antwoorden (seal-afleiding.yaml, via de zes stelknoppen
  // van de SVB). De inkoper bevestigt het of kiest een ander niveau, met een reden.
  function renderSealStap(s) {
    $("#qcard").innerHTML = sealStapHTML(s);
  }
  // Toegewezen vragen die nog bij een rol liggen en een stelknop hoger kunnen zetten: zolang die er zijn, is er geen
  // voorstel om vast te leggen.
  // Waarom dit profiel: de zwaarste stelknop, of de samenloop van stelknoppen op stand 2. Platte tekst.
  const profielReden = (v) => profielRedenKlein(v).replace(/^./, (c) => c.toUpperCase());
  function profielRedenKlein(v) {
    const sa = D.seal_afleiding;
    const op = (n) => Object.entries(v.knoppen).filter(([, k]) => k.stand === n).map(([id]) => sa.stelknoppen[id].titel.toLowerCase());
    const lijst = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} en ${xs.at(-1)}` : xs[0]);
    if (op(4).length) return `${lijst(op(4))} staat op stand 4. Eén stelknop op 4 is genoeg voor profiel C.`;
    if (op(3).length) return `${lijst(op(3))} staat op stand 3. Eén stelknop op 3 is genoeg voor profiel B.`;
    const twee = op(2);
    if (twee.length >= sa.samenloop) return `Samenloop: ${twee.length} stelknoppen staan op stand 2 (${lijst(twee)}). Elk apart is licht, maar vanaf ${sa.samenloop} tegelijk telt de SVB het samen als profiel B.`;
    return twee.length ? `Geen stelknop hoger dan stand 2, en ${twee.length === 1 ? "maar één staat" : `maar ${twee.length} staan`} op 2. Samenloop begint pas bij ${sa.samenloop}, dus profiel A.` : "Alle stelknoppen staan op stand 1, dus profiel A.";
  }
  const wachtOp = (v) => v.onzeker.filter((q) => window.Omgeving && window.Omgeving.ligtBijNaam(q));
  function sealStapHTML(s = stroom()) {
    const sa = D.seal_afleiding;
    const perProces = procesLijst();
    // Met meer processen gaat de uitleg over het zwaarste proces: daar komt het niveau van de aanbesteding vandaan.
    const zwaarst = perProces && perProces.reduce((a, b) => (E.sealVoorstel({ ...s.antw, ...b.antwoorden }).seal > E.sealVoorstel({ ...s.antw, ...a.antwoorden }).seal ? b : a));
    const v = E.sealVoorstel(zwaarst ? { ...s.antw, ...zwaarst.antwoorden } : s.antw);
    const p = sa.profielen[v.profiel];
    const keuze = perProces ? hoogste(procesKeuzes(s.antw)) : state.sealKeuze || v.seal;
    const afwijkend = perProces ? Object.entries(procesKeuzes(s.antw)).some(([n, k]) => procesVoorstellen(s.antw)[n] !== k) : keuze !== v.seal;
    const casus = state.casus && CASUS[state.casus];
    const wacht = wachtOp(v);
    const rollen = [...new Set(wacht.map((q) => window.Omgeving.ligtBijNaam(q)))];
    const zelf = v.kan_hoger.filter((q) => !wacht.includes(q));
    const vragen = (qs) => qs.map((q) => `"${esc(kleineLetter(labelVan(q)))}"`).join(", ");
    const rij = ([k, kn]) => {
      const st = v.knoppen[k];
      const r = st.regel != null ? kn.standen[st.regel] : null;
      return `<tr><th scope="row">${esc(kn.titel)}</th><td><span class="stand s${st.stand}" aria-label="stand ${st.stand} van 4">${[1, 2, 3, 4].map((i) => `<i class="${i <= st.stand ? "aan" : ""}"></i>`).join("")}</span></td>
        <td>${r ? esc(r.waarom) : '<span class="muted">geen verzwarende factor</span>'}</td></tr>`;
    };
    const tabel = `<table class="stelknoppen"><caption class="verborgen">Stand per stelknop</caption>${Object.entries(sa.stelknoppen).map(rij).join("")}</table>`;
    if (wacht.length) {
      // Wat ontbreekt, bij wie, en waarom het telt: per vraag de stelknop die erdoor hoger kan uitkomen.
      const knoppenVan = (q) => Object.entries(v.knoppen).filter(([, k]) => k.onzeker.includes(q)).map(([id]) => sa.stelknoppen[id].titel.toLowerCase());
      return `<p class="qnum">Laatste stap: het SEAL-niveau</p>
      <h2 class="qtext" id="vraagtekst">Het voorstel wacht op ${esc(rollen.join(" en "))}</h2>
      <div class="wachtkaart">
        <p><b>Wat ontbreekt nog?</b></p>
        <ul>${wacht.map((q) => { const kn = knoppenVan(q); return `<li><b>${esc(labelVan(q))}</b> <span class="b open">ligt bij ${esc(window.Omgeving.ligtBijNaam(q))}</span>${kn.length ? `<br><span class="small muted">Kan de stelknop ${esc(kn.join(" en "))} hoger zetten, en daarmee het niveau.</span>` : ""}</li>`; }).join("")}</ul>
        <p><b>Wat kun je nu doen?</b> Niets hoeft te wachten: bekijk het advies tot nu toe. Zodra ${wacht.length === 1 ? "het antwoord binnen is" : "de antwoorden binnen zijn"}, staat hier het voorstel en leg je het niveau vast. Kom je terug op deze pagina, dan ververst hij vanzelf.</p>
        <p class="small muted">Met de antwoorden die er al zijn, wordt het minstens ${esc(v.seal)}.</p>
      </div>
      <details class="waarom"><summary>De stand van de zes stelknoppen tot nu toe</summary>${tabel}</details>
      <div class="nav"><button class="ghost" data-actie="vorige">Vorige</button><button class="primary" data-actie="advies">Bekijk het advies tot nu toe</button></div>`;
    }
    return `<p class="qnum">Laatste stap</p>
      <h2 class="qtext" id="vraagtekst">Voorgesteld: ${esc(v.seal)}${zwaarst ? ` <span class="muted small">(zwaarste proces: ${esc(zwaarst.naam)})</span>` : ""}</h2>
      <p>Uit je antwoorden volgt profiel ${v.profiel} (${esc(p.titel.toLowerCase())}) van de SVB. Dat past bij ${esc(v.seal)}, ${esc(kleineLetter(D.seal.niveaus[v.seal].titel))}. <span class="tip" tabindex="0" data-tip="${esc(`Profiel ${v.profiel}: ${p.uitleg}`)}" aria-label="Wat betekent dit profiel?">i</span></p>
      <p class="reden-profiel"><b>Waarom ${v.profiel}?</b> ${esc(profielReden(v))}</p>
      ${tabel}
      ${zelf.length ? `<p class="vervolg"><b>Het kan hoger uitkomen.</b> Je antwoordde "weet ik niet" bij ${vragen(zelf)}. Zoek dat uit voordat je het niveau vastlegt.</p>` : ""}
      ${perProcesHTML(s)}
      ${!perProces && s.antw.processen_verschillend === true ? `<p class="proceshint">Dit niveau geldt voor het zwaarste proces. De lichtere processen kunnen een lager niveau hebben; in het advies staat hoe je daarmee omgaat.</p>` : ""}
      ${casus ? `<p class="small muted">In de eerdere aanbesteding ging het team uit van ${esc(casus.seal)}.</p>` : ""}
      ${perProces ? "" : `<h3 class="stap">Welk niveau leg je vast?</h3>
      <div class="schaal" role="group" aria-label="SEAL-niveau">${Object.entries(D.seal.niveaus).map(([n, d]) =>
        `<button class="${keuze === n ? "on" : ""} ${n === v.seal ? "voorstel" : ""}" data-sealkeuze="${n}" aria-pressed="${keuze === n}"><b>${n}</b><span>${n === v.seal ? "voorstel" : esc(d.titel)}</span></button>`).join("")}</div>`}
      ${afwijkend ? afwijkingHTML(s, v, keuze) : ""}
      <div class="nav"><button class="ghost" data-actie="vorige">Vorige</button><button class="primary" data-actie="seal-bevestig" ${afwijkend && !state.sealReden.trim() ? "disabled" : ""}>${perProces ? "Leg de niveaus per proces vast en bekijk het advies" : `Leg ${esc(keuze)} vast en bekijk het advies`}</button></div>
      <details class="waarom"><summary>Hoe komen we hierop?</summary>
        <p>De SVB beoordeelt zes stelknoppen, elk op vier standen. Stand 3 betekent profiel B, stand 4 profiel C; staan ${sa.samenloop} of meer stelknoppen op stand 2, dan is het ook profiel B. Profiel A past bij SEAL-2, B bij SEAL-3, C selectief bij SEAL-4 (${bronNaam(sa.bron.source)}, ${esc(sa.bron.locator)}).</p>
        <p class="small muted">Keuzes van het team, niet van de bron: welke antwoorden een stelknop op welke stand zetten, de drempel voor samenloop, en dat we SEAL-1 nooit voorstellen (de SVB koppelt er geen profiel aan). Het blijft een voorstel: het SEAL-niveau volgt niet automatisch uit een classificatie, het gaat om deze dienst.</p>
      </details>`;
  }

  // Afwijken van het voorstel: één verantwoording voor de hele aanbesteding, ook als je bij meer processen afwijkt.
  // Zonder verantwoording kun je niet vastleggen; ze komt in het advies en in de kopie voor het dossier.
  function afwijkingHTML(s, v, keuze) {
    const lijst = procesLijst()
      ? Object.entries(procesKeuzes(s.antw)).filter(([n, k]) => procesVoorstellen(s.antw)[n] !== k).map(([n, k]) => `${esc(n)}: ${esc(k)} in plaats van ${esc(procesVoorstellen(s.antw)[n])}`)
      : [`${esc(keuze)} in plaats van ${esc(v.seal)}`];
    return `<div class="afwijking-stap"><p><b>Je wijkt af van het voorstel.</b> ${lijst.join("; ")}.</p>
      <label class="reden">Waarom? <span class="muted">Eén verantwoording voor de hele aanbesteding${procesLijst() ? ", niet per proces" : ""}. Ze komt in je advies en je dossier.</span>
        <textarea id="seal-reden" rows="3" required placeholder="Bijvoorbeeld: het bestuur heeft voor alle zaaksystemen SEAL-4 vastgesteld.">${esc(state.sealReden)}</textarea></label>
      <p class="small muted" id="seal-reden-hint">${state.sealReden.trim() ? "" : "Vul een verantwoording in om het niveau vast te leggen."}</p></div>`;
  }

  // Per proces (uit de classificatietoets, minstens twee): een eigen SEAL-voorstel en een eigen vastgelegd niveau.
  // Elk proces krijgt de gedeelde antwoorden plus zijn eigen procesantwoorden.
  const procesLijst = () => { const t = toetsVoorstel(); return t && t.processen.length > 1 ? t.processen : null; };
  const procesVoorstellen = (antw) => Object.fromEntries(procesLijst().map((p) => [p.naam, E.sealVoorstel({ ...antw, ...p.antwoorden }).seal]));
  const procesKeuzes = (antw) => ({ ...procesVoorstellen(antw), ...(state.sealKeuzePerProces || {}) });
  const hoogste = (seals) => Object.values(seals).sort().at(-1);

  function perProcesHTML(s) {
    if (!procesLijst()) return "";
    const voorstel = procesVoorstellen(s.antw), keuze = procesKeuzes(s.antw);
    const rij = ([naam, vs]) => `<tr><th scope="row">${esc(naam)}</th><td>${esc(vs)}</td><td><div class="schaal klein" role="group" aria-label="SEAL-niveau voor ${esc(naam)}">${Object.keys(D.seal.niveaus).map((n) =>
      `<button class="${keuze[naam] === n ? "on" : ""} ${n === vs ? "voorstel" : ""}" data-pseal="${n}" data-proces="${esc(naam)}" aria-pressed="${keuze[naam] === n}">${n}</button>`).join("")}</div></td></tr>`;
    return `<h3 class="stap">Per proces</h3>
      <p class="small">Uit de classificatietoets. Elk proces krijgt zijn eigen niveau; het advies laat zien waar dat iets uitmaakt.</p>
      <table class="perproces"><tr><th>Proces</th><th>Voorstel</th><th>Vastleggen</th></tr>${Object.entries(voorstel).map(rij).join("")}</table>`;
  }

  // Wat verandert er in het advies door dit antwoord?
  function effectBerekenen(q, oud, nieuw) {
    const erbij = [], eraf = [], anders = [];
    for (const bid of Object.keys(D.bouwstenen)) {
      const a = oud[bid], b = nieuw[bid];
      // Alleen echte wijzigingen: wat open komt te staan (omdat een vervolgvraag nu nodig is), is niet "eruit".
      if (b.status === "op" && a.status !== "op") erbij.push(bid);
      else if (a.status === "op" && b.status === "niet") eraf.push(bid);
      else if (a.status === "op" && b.status === "op" && a.variant !== b.variant) anders.push(bid);
    }
    return { q, waarde: state.antwoorden[q], erbij, eraf, anders, vervallen: [], onbekend: isOnbekend(state.antwoorden[q]) };
  }

  // Eén korte regel bovenaan de volgende vraag, alleen als het vorige antwoord het advies veranderde. Het antwoord zelf
  // herhalen we niet (dat staat onder "Je antwoorden"). Bij meer dan drie wijzigingen alleen de aantallen.
  function effectKort(e) {
    const n = e.erbij.length + e.anders.length + e.eraf.length;
    const vervallen = e.vervallen.length
      ? ` ${e.vervallen.length === 1 ? "Je antwoord bij" : "Je antwoorden bij"} ${e.vervallen.map((q) => `"${esc(kleineLetter(D.vragen[q].kort))}"`).join(", ")} ${e.vervallen.length === 1 ? "doet" : "doen"} er nu niet meer toe.` : "";
    if (!n) return vervallen ? `<p class="effect" role="status">${vervallen.trim()}</p>` : "";
    if (n > 3) {
      const delen = [e.erbij.length && `${e.erbij.length} erbij`, e.anders.length && `${e.anders.length} in een andere variant`, e.eraf.length && `${e.eraf.length} niet meer nodig`].filter(Boolean);
      return `<p class="effect" role="status">Het advies is veranderd: ${delen.join(", ")}.${vervallen} <button class="link" data-actie="advies">Bekijk</button></p>`;
    }
    const titels = (ids) => ids.map((b) => esc(kortTitel(D.bouwstenen[b].titel))).join(", ");
    const delen = [];
    if (e.erbij.length) delen.push(`Erbij in het advies: ${titels(e.erbij)}.`);
    if (e.anders.length) delen.push(`Andere variant: ${titels(e.anders)}.`);
    if (e.eraf.length) delen.push(`Niet meer nodig: ${titels(e.eraf)}.`);
    return `<p class="effect" role="status">${delen.join(" ")}${vervallen}</p>`;
  }

  // Naast de vraag: hoeveel er tot nu toe in het advies staat, en je antwoorden met bij elk een "wijzig".
  function renderOnder(s) {
    const t = telling(E.advies(s.antw));
    const lijst = s.gesteld.map((q) =>
      `<li class="${q === state.huidig ? "hier" : ""}"><span>${esc(D.vragen[q].kort)}: <b>${esc(antwoordTekst(q, state.antwoorden[q]))}</b></span><button class="link small" data-ga="${q}">wijzig</button></li>`).join("");
    $("#onder").innerHTML = `<p class="tussenstand"><b>${meervoud(t.op, "onderdeel", "onderdelen")}</b> in het advies tot nu toe${t.open ? `, ${t.open} nog open` : ""}. <button class="link" data-actie="advies">Bekijk</button></p>
      <h3>Je antwoorden <span class="muted">(${s.gesteld.length})</span></h3>
      <ol>${lijst || '<li class="muted">Nog geen antwoorden.</li>'}</ol>
      <p class="small muted">${state.casus ? `Voorstellen uit: ${esc(CASUS[state.casus].naam)}. ` : ""}<button class="link" data-actie="opnieuw">Opnieuw beginnen</button></p>`;
  }

  // Wijzig je een eerder antwoord, dan kunnen er vervolgvragen bij komen (of afvallen). Je gaat dan meteen naar de eerste
  // nieuwe vraag, met bovenaan dat die door je wijziging komt. Komt er niets bij, dan ga je verder waar je was.
  // Onder de server mag alleen de verantwoordelijke de sessie wijzigen. Een ander krijgt te horen waarom er niets
  // gebeurt, in plaats van een antwoord dat alleen op zijn eigen scherm bestaat.
  function magNiet() {
    const nee = window.Omgeving && window.Omgeving.magWijzigen();
    if (nee) window.Pilot.toast(nee);
    return Boolean(nee);
  }

  function beantwoord(q, waarde) {
    if (magNiet()) return;
    const voor = stroom();
    const wijzigt = q in state.antwoorden && state.antwoorden[q] !== waarde && voor.gesteld.includes(q);
    const volVoor = volledigeStroom();
    const openVoor = new Set(volVoor.open);
    const oud = E.advies(voor.antw);
    // "Door jou bevestigd" geldt alleen als het voorstel bij het beantwoorden in beeld was, met deze waarde.
    const v = voorstel(q);
    if (v && v.waarde === waarde) state.bevestigd[q] = v.bron; else delete state.bevestigd[q];
    state.antwoorden[q] = waarde;
    const na = stroom();
    const effect = effectBerekenen(q, oud, E.advies(na.antw));
    bewaar();
    bewaardMelding(window.Omgeving ? "bezig" : "klaar", q);
    if (!wijzigt) return volgende(effect);
    const volNa = volledigeStroom();
    effect.vervallen = volVoor.beantwoord.filter((x) => !volNa.beantwoord.includes(x));
    const nieuw = openVragen().filter((x) => !openVoor.has(x));
    state.wijziging = nieuw.length ? { q, nieuw } : null;
    state.effect = effect;
    state.huidig = na.volgende;
    if (!state.huidig) return naarEinde("Antwoord gewijzigd, het advies is bijgewerkt");
    renderVraag();
    window.scrollTo({ top: 0 });
  }

  // Na elk antwoord: zichtbaar dat het bewaard is. Zonder server meteen (deze browser); onder de server meldt
  // omgeving.js "bezig" en daarna "klaar" of "fout", als de server het heeft.
  function bewaardMelding(stand, q = state.laatsteQ) {
    const el = $("#bewaard");
    if (!el) return;
    state.laatsteQ = q;
    const tijd = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
    const wat = q && D.vragen[q] ? `Je antwoord bij "${kleineLetter(D.vragen[q].kort)}"` : "Je antwoord";
    el.className = `bewaard ${stand}`;
    el.textContent = stand === "bezig" ? `${wat} wordt bewaard…` : stand === "fout" ? `${wat} is niet bewaard. Probeer het opnieuw.`
      : `${wat} is bewaard${window.Omgeving ? "" : " in deze browser"}, ${tijd}.`;
  }

  function volgende(effect = null) {
    const s = stroom();
    // Bezig met de nieuwe vragen na een wijziging: door naar de volgende open vraag, of terug naar het advies.
    if (state.wijziging) {
      state.effect = effect;
      if (!nogNieuw().length) state.wijziging = null;
      if (!state.wijziging && !s.volgende) return naarEinde("Je advies is weer compleet");
      state.huidig = s.volgende;
      renderVraag();
      return window.scrollTo({ top: 0 });
    }
    const i = s.gesteld.indexOf(state.huidig);
    state.effect = effect;
    state.huidig = i >= 0 && i + 1 < s.gesteld.length ? s.gesteld[i + 1] : s.volgende;
    if (!state.huidig) naarEinde(); else { renderVraag(); window.scrollTo({ top: 0 }); }
  }

  // Na de laatste vraag: zonder vastgelegd SEAL-niveau eerst het voorstel, anders het advies.
  function naarEinde(melding) {
    state.huidig = null;
    if (sealOpen()) { renderVraag(); return window.scrollTo({ top: 0 }); }
    $("#qcard").innerHTML = "";
    if (melding) toast(melding);
    ga("advies");
  }

  function vorige() {
    const s = stroom();
    // Een vraag die nog niet beantwoord is, staat niet in 'gesteld': dan is de vorige de laatst gestelde.
    const i = state.huidig && s.gesteld.includes(state.huidig) ? s.gesteld.indexOf(state.huidig) : s.gesteld.length;
    if (i > 0) { state.huidig = s.gesteld[i - 1]; state.effect = null; return renderVraag(); }
    // Vóór de eerste vraag ligt het vorige onderdeel van de wizard.
    ga("processen");
  }

  // ---------------------------------------------------------------- onderdeel 4: advies
  // Het advies als document: per stuk een tab, de teksten als genummerde artikelen, en de verantwoording van het
  // gekozen artikel in de kantlijn. Afdrukken geeft alle stukken achter elkaar, zonder kantlijn.

  // Welke antwoorden besloten dit? De voorwaarden van de beslissende regel, met jouw antwoord erbij.
  function bepaaldDoor(als, antw) {
    return Object.keys(als).map((k) => {
      if (k === "seal") return `<li>SEAL-niveau: <b>${esc(antw.seal)}</b> <span class="muted">(${sealHerkomst()})</span></li>`;
      if (D.afgeleid[k]) {
        const conj = D.afgeleid[k].of.find((c) => E.voldoet(c, antw)[0] === true);
        const omdat = conj ? Object.keys(conj).map((x) => `${esc(kleineLetter(labelVan(x)))}: ${esc(antwoordTekst(x, antw[x]))}`).join(" en ") : "";
        return `<li>${esc(D.afgeleid[k].uitleg)}: <b>${E.feit(k, antw)[0] ? "ja" : "nee"}</b>${omdat ? ` <span class="muted">want ${omdat}</span>` : ""} <button class="link small" data-uitleg="afgeleid">wat is dit?</button></li>`;
      }
      return `<li>${esc(D.vragen[k].kort)}: <b>${esc(antwoordTekst(k, antw[k]))}</b> <button class="link small" data-ga="${k}">wijzig</button></li>`;
    }).join("");
  }

  function beslistabel(b, bes) {
    const rijen = b.regels.map((r, i) =>
      `<tr class="${bes.regel === i ? "hier" : ""}"><td>${esc(regelTekst(r.als))}</td><td>${variantHTML(b, r.dan)}</td></tr>`).join("");
    return `<details><summary>De beslistabel (${meervoud(b.regels.length, "regel", "regels")})</summary>
      <p class="small muted">De eerste regel die klopt, beslist. ${bes.status === "niet" ? "Bij jou klopte geen enkele regel." : bes.status === "open" ? "Bij de gemarkeerde regel ontbreekt nog een antwoord." : "Bij jou is dat de gemarkeerde regel."} <button class="link" data-uitleg="beslistabel">Uitleg</button></p>
      <table class="tabel"><tr><th>Als</th><th>Dan</th></tr>${rijen}<tr class="${bes.regel === null ? "hier" : ""}"><td>anders</td><td>niet opnemen: ${esc(b.anders)}</td></tr></table></details>`;
  }

  function passagesHTML(b) {
    const ps = b.passages;
    const bronnen = new Set(ps.map((p) => p.source));
    const nagelezen = ps.filter((p) => p.nagelezen).length;
    return `<details><summary>${meervoud(ps.length, "passage", "passages")} uit ${meervoud(bronnen.size, "bron", "bronnen")}, ${nagelezen} nagelezen</summary>
      <ul class="passages">${ps.map((p) => `<li>${p.nagelezen ? '<button class="b nagelezen" data-uitleg="nagelezen" data-tip="Het team heeft deze passage gecontroleerd tegen de brontekst.">nagelezen</button>' : '<button class="b kandidaat" data-uitleg="nagelezen" data-tip="Automatisch ingelezen; het team moet deze passage nog controleren tegen de brontekst.">nog niet nagelezen</button>'}
        ${bronNaam(p.source)}, ${esc(p.locator)}${p.titel ? `: <i>${esc(p.titel)}</i>` : ""} ${p.id ? `<span class="b id">${esc(p.id)}</span>` : ""}</li>`).join("")}</ul></details>`;
  }

  // Voorbeelden uit echte aanbestedingen (niet de modelvoorwaarden) en bij hoeveel organisaties.
  const echtePraktijk = (b) => (b.praktijk || []).filter((x) => !x.model);
  const opdrachtgevers = (xs) => [...new Set(xs.map((x) => x.opdrachtgever))];

  // Zo vragen anderen het: in een eigen venster, zodat het document rustig blijft. Bovenaan jouw tekst, daaronder per
  // opdrachtgever één regel; open er één om de tekst te lezen.
  function openAnderen(bid) {
    const b = D.bouwstenen[bid];
    const res = E.advies(stroom().antw);
    const va = b.varianten[res[bid].variant];
    const ps = b.praktijk || [];
    const regel = (x) => `<details class="voorbeeld"><summary><b>${x.model ? esc(x.document) : esc(x.opdrachtgever)}</b>
        <span class="muted">${x.titel ? esc(x.titel) : x.model ? "modelvoorwaarde" : esc(x.soort)}</span></summary>
      <blockquote>${esc(x.tekst)}</blockquote>
      ${x.let_op ? `<p class="letop">${esc(x.let_op)}</p>` : ""}
      <p class="small muted">${x.model ? `Modelvoorwaarde${x.artikel ? `, art. ${esc(x.artikel)}` : ""}` : `${x.aanbesteding ? `${esc(x.aanbesteding)}, ` : ""}${esc(x.soort)}${x.datum ? `, ${esc(x.datum.slice(0, 4))}` : ""}`}. <a href="${esc(x.url)}" target="_blank" rel="noopener">Bekijk de bron</a></p></details>`;
    const echt = ps.filter((x) => !x.model), model = ps.filter((x) => x.model);
    $("#anderen-inhoud").innerHTML = `<h2 id="anderen-kop">Zo vragen anderen het</h2>
      <p class="muted">${esc(kortTitel(b.titel))}. Ter inspiratie: het advies rust niet op deze teksten.</p>
      <div class="jouwtekst"><b>Jouw tekst</b><p>${esc(vulIn(va.tekst))}</p></div>
      ${echt.length ? `<h3>In echte aanbestedingen (${echt.length})</h3>${echt.map(regel).join("")}` : ""}
      ${model.length ? `<h3>In modelvoorwaarden (${model.length})</h3>${model.map(regel).join("")}` : ""}`;
    const dlg = $("#anderen");
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  // ---------------------------------------------------------------- rechtspraak (rechtspraak.yaml)
  // Vast: de uitspraken die het team heeft verzameld, met wat ze voor jou betekenen. Tijdens gebruik: een zoekopdracht op
  // rechtspraak.nl voor wat er sindsdien bij kwam.
  const uitsprakenBij = (sleutel) => Object.entries(D.rechtspraak.uitspraken).filter(([, u]) => u.bouwstenen.includes(sleutel));
  const zoekRechtspraak = (bid) => `https://uitspraken.rechtspraak.nl/resultaat?zoekterm=${encodeURIComponent(D.rechtspraak.zoeken[bid] || `aanbesteding ${kortTitel(D.bouwstenen[bid].titel)}`)}`;
  const datumNL = (d) => (d ? new Date(`${d}T12:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }) : "");
  function uitspraakHTML(u) {
    return `<li><p class="wie"><b>${esc(u.instantie)}</b> <span class="muted">${u.datum ? `${datumNL(u.datum)}, ` : ""}${esc(u.kenmerk)}</span></p>
      <p>${esc(u.kern)}</p><p><b>Voor jou:</b> ${esc(u.betekenis)}</p>
      <p class="small muted"><a href="${esc(u.url)}" target="_blank" rel="noopener">De uitspraak</a>. ${u.nagelezen ? "Nagelezen door het team." : `Samengevat via ${u.gelezen_via.map((x, i) => `<a href="${esc(x)}" target="_blank" rel="noopener">${i ? "commentaar" : "dit commentaar"}</a>`).join(" en ")}; de uitspraak zelf is nog niet nagelezen.`}</p></li>`;
  }
  function rechtspraakHTML(bid) {
    const us = uitsprakenBij(bid);
    return `<section><b>Rechtspraak</b><details><summary>${us.length ? `${meervoud(us.length, "uitspraak", "uitspraken")} over soortgelijke eisen` : "Zoek actuele uitspraken"}</summary>${us.length ? `<ul class="uitspraken">${us.map(([, u]) => uitspraakHTML(u)).join("")}</ul>` : ""}
      <p class="small"><a href="${zoekRechtspraak(bid)}" target="_blank" rel="noopener">Zoek actuele uitspraken op rechtspraak.nl</a> <span class="muted">(niet door ons beoordeeld)</span></p></details></section>`;
  }

  function gibitHTML(b, v, antw) {
    if (!b.gibit || v.vorm !== "contract") return "";
    const tekst = antw.organisatie === "rijk"
      ? `De GIBIT is opgesteld voor gemeenten; de rijksdienst werkt met de ${bronNaam("arbit")} of de ${bronNaam("arvodi")}. Neem deze tekst op en kijk of je rijksvoorwaarden het al (deels) regelen. Ter vergelijking: de GIBIT noemt ${esc(b.gibit)}.`
      : `${esc(b.gibit)} regelt dit deels. Verklaar het van toepassing en vul aan met deze tekst.`;
    return `<section><b><button class="link" data-uitleg="gibit">GIBIT</button></b>${tekst}</section>`;
  }

  // De verantwoording van één artikel, voor de kantlijn.
  function kantlijnHTML(bid, bes, antw, voor = "") {
    const b = D.bouwstenen[bid];
    const v = b.varianten[bes.variant];
    const lab = eigenLabel(b, v);
    return `<h4>${esc(kortTitel(b.titel))}</h4>
      <p class="kmeta">${esc(VORM[v.vorm].titel)}${lab ? `, ${esc(lab)}` : ""}. Beantwoordt ${b.v.map(vBadge).join(" ")} <span class="b id" tabindex="0" data-tip="Vaste naam in bouwstenen.yaml">${bid}</span></p>
      <button class="ghost kopieer" data-kopieer="${bid}">Kopieer deze tekst</button>
      ${voor}
      <section><b>Waarom</b>${metBegrippen(bes.waarom)}</section>
      ${(() => { const ids = begrippenIn(`${b.titel} ${v.tekst}`); return ids.length ? `<section><b>Begrippen</b><details><summary>${meervoud(ids.length, "begrip", "begrippen")} in deze tekst</summary><dl class="begrippen">${ids.map((id) => `<dt>${esc(D.begrippen[id].term)}</dt><dd>${esc(D.begrippen[id].uitleg)}</dd>`).join("")}</dl></details></section>` : ""; })()}
      <section><b>Bepaald door</b><ul>${bepaaldDoor(b.regels[bes.regel].als, antw)}</ul></section>
      ${gibitHTML(b, v, antw)}
      <section><b>Bronnen</b>${passagesHTML(b)}</section>
      ${(b.praktijk || []).length ? `<section><b>Zo vragen anderen het</b>${(() => { const og = opdrachtgevers(echtePraktijk(b)); return og.length ? `Ook gevraagd door ${esc(og.slice(0, 2).join(" en "))}${og.length > 2 ? ` en ${og.length - 2} ${og.length - 2 === 1 ? "andere" : "anderen"}` : ""}.` : "Staat in modelvoorwaarden."; })()} <button class="link" data-anderen="${bid}">Bekijk ${meervoud(b.praktijk.length, "voorbeeld", "voorbeelden")}</button></section>` : ""}
      ${rechtspraakHTML(bid)}
      <section><b>Wanneer komt dit erin?</b>${beslistabel(b, bes)}</section>`;
  }

  // Wat er met elk gegeven antwoord gebeurt. advies: bepaalt het advies. seal: maakt voor het advies niets meer uit,
  // maar bepaalde het SEAL-voorstel. overig: gegeven, telt nu niet mee. nietGevraagd: nooit beantwoord en niet nodig.
  function verantwoording() {
    const s = stroom();
    const vol = volledigeStroom();
    const zonder = { antw: {}, beantwoord: [] };
    if (state.sealBron === "voorstel" || state.sealBron === "afwijkend") {
      const gevraagd = new Set();
      for (;;) {
        const q = E.nogNodig(zonder.antw, gevraagd)[0];
        if (!q) break;
        gevraagd.add(q);
        if (q in state.antwoorden) { zonder.antw[q] = state.antwoorden[q]; zonder.beantwoord.push(q); }
      }
    }
    const seal = zonder.beantwoord.filter((q) => !s.gesteld.includes(q));
    const overig = VRAGEN.filter((q) => q in state.antwoorden && !s.gesteld.includes(q) && !seal.includes(q));
    const nietGevraagd = VRAGEN.filter((q) => !(q in state.antwoorden) && !vol.open.includes(q));
    // De zes stelknoppen: alleen als het niveau uit de antwoorden is voorgesteld.
    const sv = zonder.beantwoord.length ? E.sealVoorstel(zonder.antw) : null;
    const stelknoppen = sv ? Object.entries(D.seal_afleiding.stelknoppen).map(([k, kn]) => {
      const st = sv.knoppen[k];
      const regel = st.regel != null ? kn.standen[st.regel] : null;
      return { id: k, titel: kn.titel, stand: st.stand, waarom: regel ? regel.waarom : "", door: regel ? Object.keys(regel.als).map((x) => feitTekst(x, zonder.antw)).join("; ") : "" };
    }) : [];
    return { advies: s.gesteld, seal, overig, nietGevraagd, stelknoppen, voorstel: sv ? sv.seal : null, sv };
  }
  // Een antwoord of afgeleid feit als platte tekst: "Persoonsgegevens: ja".
  const feitTekst = (k, antw) => (D.afgeleid[k] ? `${D.afgeleid[k].uitleg}: ${E.feit(k, antw)[0] ? "ja" : "nee"}` : `${D.vragen[k].kort}: ${antwoordTekst(k, antw[k])}`);
  // Het aantal antwoorden waar het advies op rust: de antwoorden die het advies bepalen plus die voor het SEAL-voorstel.
  const aantalAntwoorden = () => { const v = verantwoording(); return v.advies.length + v.seal.length; };

  // Waar een antwoord vandaan komt. "Bevestigd" alleen als het voorstel bij het beantwoorden in beeld was.
  function herkomstVan(q, html = true) {
    const v = voorstel(q);
    const a = state.antwoorden[q];
    const e = html ? esc : (x) => x;
    // In een gedeelde sessie kan een collega het antwoord hebben gegeven: dan staat de naam erachter en zeggen we geen "jij".
    const jij = window.Omgeving ? "Zelf ingevuld" : "Jij", doorJou = window.Omgeving ? "bevestigd" : "door jou bevestigd";
    if (isOnbekend(a)) return window.Omgeving && window.Omgeving.ligtBijNaam(q) ? "Toegewezen, nog geen antwoord" : window.Omgeving ? "Weet ik niet" : "Jij: weet ik niet";
    const bij = v && v.herkomst ? (html ? ` <span class="muted small">(${v.toets ? esc(v.herkomst) : `<q>${esc(v.herkomst.replace(/^"|"$/g, ""))}</q>`})</span>` : ` (${v.herkomst.replace(/^"|"$/g, "")})`) : "";
    if (v && v.waarde === a && state.bevestigd[q]) return `Voorstel uit ${e(v.bron)}, ${doorJou}${bij}`;
    if (v && v.waarde === a) return `Gelijk aan het voorstel uit ${e(v.bron)}${bij}`;
    if (v) return `${jij} (het voorstel was: ${e(antwoordTekst(q, v.waarde))})`;
    return jij;
  }

  // Wat je bij de uitgangspunten meegaf: de eerdere aanbesteding en de namen van de documenten. Platte tekst.
  function uitgangspunten() {
    return [
      ...(state.casus && CASUS[state.casus] ? [`Gebaseerd op een eerdere aanbesteding uit het archief: ${CASUS[state.casus].naam}`] : []),
      ...(state.documenten.length ? [`Aanvullende documentatie (niet door de tool gelezen): ${state.documenten.map((d) => d.naam).join(", ")}`] : []),
    ];
  }

  function antwoordenHTML() {
    const v = verantwoording();
    const rij = (q) => `<tr><td>${esc(D.vragen[q].vraag)}</td><td><b>${esc(antwoordTekst(q, state.antwoorden[q], true))}</b></td><td>${herkomstVan(q)}${window.Omgeving ? window.Omgeving.wie(q) : ""}</td><td><button class="link" data-ga="${q}">wijzig</button></td></tr>`;
    const tabel = (qs) => `<table class="tabel"><tr><th>Vraag</th><th>Antwoord</th><th>Waar komt het vandaan?</th><th></th></tr>${qs.map(rij).join("")}</table>`;
    return `<h3 id="s-antwoorden">Je antwoorden</h3>
      <p class="suitleg">Het advies rust uitsluitend op het SEAL-niveau (<b>${esc(state.seal || "nog niet vastgelegd")}</b>${state.seal ? `, ${sealHerkomst()}${state.sealReden ? `; reden: ${esc(state.sealReden)}` : ""}` : ""}) en deze antwoorden.</p>
      ${uitgangspunten().length ? `<ul class="small">${uitgangspunten().map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${tabel(v.advies)}
      ${v.seal.length ? `<h4>Gebruikt voor het SEAL-voorstel</h4>
      <p class="suitleg">Deze antwoorden veranderen de teksten niet meer nu het niveau vastligt, maar ze bepaalden wel het voorstel${v.voorstel ? ` (${esc(v.voorstel)})` : ""}.</p>${tabel(v.seal)}` : ""}
      ${v.stelknoppen.length ? `<h4>De zes stelknoppen achter het SEAL-voorstel</h4>
      <table class="tabel"><tr><th>Stelknop</th><th>Stand</th><th>Bepaald door</th></tr>${v.stelknoppen.map((k) =>
        `<tr><td>${esc(k.titel)}</td><td>${k.stand} van 4</td><td>${k.door ? `${esc(k.door)}<br><span class="muted small">${esc(k.waarom)}</span>` : '<span class="muted">geen verzwarende factor</span>'}</td></tr>`).join("")}</table>` : ""}
      ${v.overig.length ? `<h4>Ook beantwoord, telt nu niet mee</h4>
      <p class="suitleg">Bij je andere antwoorden maken deze niets uit, of er staat nog een eerdere vraag open.</p>${tabel(v.overig)}` : ""}
      ${v.nietGevraagd.length ? `<p class="small muted">Niet gevraagd, want bij jouw antwoorden maakt het niets uit: ${v.nietGevraagd.map((q) => esc(D.vragen[q].kort)).join(", ")}.</p>` : ""}`;
  }

  function bronnenHTML(res) {
    const tel = {};
    for (const [bid, bes] of Object.entries(res)) {
      if (bes.status !== "op") continue;
      for (const p of D.bouwstenen[bid].passages) {
        tel[p.source] = tel[p.source] || { n: 0, nagelezen: 0 };
        tel[p.source].n++;
        if (p.nagelezen) tel[p.source].nagelezen++;
      }
    }
    const rijen = Object.entries(tel).sort((a, b) => b[1].n - a[1].n)
      .map(([id, t]) => `<tr><td>${bronNaam(id)}</td><td>${t.n}</td><td>${t.nagelezen}</td></tr>`).join("");
    return `<h3 id="s-bronnen" style="margin-top:32px">Bronnen van dit advies</h3>
      <p class="suitleg">Per bron het aantal passages waarop de opgenomen teksten rusten. <button class="link" data-uitleg="nagelezen">Wat betekent nagelezen?</button></p>
      <table class="tabel"><tr><th>Bron</th><th>Passages</th><th>Waarvan nagelezen</th></tr>${rijen}</table>`;
  }

  const vormVan = (bid, res) => D.bouwstenen[bid].varianten[res[bid].variant].vorm;

  function renderAdvies() {
    const s = stroom();
    const res = E.advies(s.antw);
    const t = telling(res);
    const ids = Object.keys(res);
    const perVorm = Object.fromEntries(D.vormen.map((v) => [v.id, ids.filter((bid) => res[bid].status === "op" && vormVan(bid, res) === v.id)]));
    const open = ids.filter((bid) => res[bid].status === "open");
    const niet = ids.filter((bid) => res[bid].status === "niet");
    const tabs = [
      ...D.vormen.filter((v) => perVorm[v.id].length || (v.id === "voorbereiding" && extraActies().length)).map((v) => ({ id: v.id, titel: v.titel, n: perVorm[v.id].length + (v.id === "voorbereiding" ? extraActies().length : 0) })),
      ...(open.length ? [{ id: "open", titel: "Nog uitzoeken", n: open.length, cls: "open" }] : []),
      { id: "niet", titel: "Niet nodig", n: niet.length },
      { id: "verantwoording", titel: "Je antwoorden en bronnen", cls: "rechts" },
    ];
    // Standaard het Programma van Eisen: daar staat de kern. Anders het eerste stuk met teksten.
    if (!tabs.some((x) => x.id === state.tab)) state.tab = (tabs.find((x) => x.id === "eis") || tabs[0]).id;
    const nTeksten = t.op - t.perVorm.voorbereiding;
    const nActies = t.perVorm.voorbereiding + extraActies().length;
    let html = `${kaderHTML()}<div class="adkop"><div><h2>Je advies <span class="tip" tabindex="0" data-tip="${esc(D.afbakening)}" aria-label="Waar gaat dit advies over?">i</span></h2>
        <p class="lead">${meervoud(nTeksten, "tekst", "teksten")} voor je aanbestedingsstukken${nActies ? ` en ${meervoud(nActies, "actiepunt", "actiepunten")} vóór publicatie` : ""}, uit ${meervoud(aantalAntwoorden(), "antwoord", "antwoorden")}. Klik op een tekst voor het waarom. ${praktijkGetal(perVorm)}</p></div></div>
      <p class="afbakening">${esc(D.afbakening)}</p>`;
    if (!state.seal && !s.volgende) {
      html += `<div class="waarschuwing"><b>Leg eerst het SEAL-niveau vast.</b> Een deel van het advies hangt ervan af. <button class="link" data-actie="seal-wijzig">Bekijk het voorstel</button>.</div>`;
    } else if (s.volgende || t.open) {
      html += `<div class="waarschuwing"><b>Nog niet compleet.</b> ${meervoud(t.open, "onderdeel is", "onderdelen zijn")} nog niet besloten. <button class="link" data-tab="open">Bekijk wat je moet uitzoeken</button>${s.volgende ? ` of <button class="link" data-actie="verder">beantwoord ${(() => { const n = openVragen().length, nw = nogNieuw().length; return nw ? `de ${meervoud(nw, "nieuwe vraag", "nieuwe vragen")} door je wijziging` : `de ${meervoud(n, "vraag", "vragen")} die nog open ${n === 1 ? "staat" : "staan"}`; })()}</button>` : ""}.</div>`;
    }
    html += procesInzichtHTML(s);
    html += verschilPerProcesHTML(s);
    html += `<div class="tabs" role="tablist">${tabs.map((x) =>
      `<button role="tab" aria-selected="${state.tab === x.id}" class="${state.tab === x.id ? "on" : ""} ${x.cls || ""}" data-tab="${x.id}">${esc(x.titel)}${x.n != null ? `<span class="n">${x.n}</span>` : ""}</button>`).join("")}</div>`;
    const paneel = (id, inhoud) => `<div class="paneel" data-paneel="${id}" ${state.tab === id ? "" : 'style="display:none"'}>${inhoud}</div>`;
    for (const v of D.vormen) {
      const rij = perVorm[v.id];
      if (v.id === "voorbereiding") {
        const alle = [...rij, ...extraActies().map((x) => x.id)];
        if (!alle.length) continue;
        const sel = alle.includes(state.sel[v.id]) ? state.sel[v.id] : alle[0];
        state.sel[v.id] = sel;
        html += paneel(v.id, `<div class="blad">${actiesHTML(rij, res, sel)}
          <aside class="kantlijn" aria-live="polite" aria-label="Verantwoording">${actieKantlijn(sel, res, s.antw)}</aside></div>`);
        continue;
      }
      if (!rij.length) continue;
      const sel = rij.includes(state.sel[v.id]) ? state.sel[v.id] : rij[0];
      state.sel[v.id] = sel;
      html += paneel(v.id, `<div class="blad"><article class="papier"><h3>${esc(v.titel)}</h3><p class="suitleg">${esc(v.uitleg)}</p>
        <ol class="artikelen">${rij.map((bid) => {
          const b = D.bouwstenen[bid];
          const va = b.varianten[res[bid].variant];
          const lab = eigenLabel(b, va);
          const og = opdrachtgevers(echtePraktijk(b)).length;
          return `<li><button class="artikel ${bid === sel ? "sel" : ""}" id="k-${bid}" data-sel="${bid}" data-item="${bid}" aria-pressed="${bid === sel}"><span><span class="atitel">${esc(kortTitel(b.titel))}${lab ? ` <span class="var">(${esc(lab)})</span>` : ""}${og ? ` <span class="ook">ook bij ${meervoud(og, "organisatie", "organisaties")}</span>` : ""}</span><span class="atekst">${esc(vulIn(va.tekst))}</span></span></button></li>`;
        }).join("")}</ol></article>
        <aside class="kantlijn" aria-live="polite" aria-label="Verantwoording">${kantlijnHTML(sel, res[sel], s.antw)}</aside></div>`);
    }
    if (open.length) {
      html += paneel("open", `<div class="blad"><article class="papier" style="grid-column:1/-1"><h3>Nog uitzoeken vóór publicatie</h3>
        <p class="suitleg">Deze onderdelen hangen af van een vraag die nog niet (zeker) beantwoord is. <button class="link" data-uitleg="open">Uitleg</button></p>
        <ul class="lijst">${open.map((bid) => {
          const bes = res[bid];
          const b = D.bouwstenen[bid];
          return `<li><details class="rij"><summary><b>${esc(b.titel)}</b></summary>Hangt af van: ${bes.ontbreekt.map((q) => q === "seal" ? `SEAL-niveau <button class="link small" data-actie="seal-wijzig">leg vast</button>` : `${esc(D.vragen[q].kort)}${window.Omgeving ? window.Omgeving.ligtBij(q) : ""} <button class="link small" data-ga="${q}">beantwoord</button>`).join(", ")}.
            Mogelijke uitkomst: ${bes.mogelijk.map((m) => variantHTML(b, m)).join(", ")}${bes.mogelijk.length ? ", of" : ""} niet nodig.${beslistabel(b, bes)}</details></li>`;
        }).join("")}</ul></article></div>`);
    }
    html += paneel("niet", `<div class="blad"><article class="papier" style="grid-column:1/-1"><h3>Overwogen en niet nodig</h3>
      <p class="suitleg">Elk onderdeel is bekeken; dit zijn de onderdelen die bij jouw inkoop niet nodig zijn, met de reden. Zet dit in je aanbestedingsdossier als verantwoording.</p>
      <ul class="lijst">${niet.map((bid) => `<li><details class="rij"><summary><b>${esc(D.bouwstenen[bid].titel)}</b></summary><span class="muted">${esc(res[bid].waarom)}</span>${beslistabel(D.bouwstenen[bid], res[bid])}</details></li>`).join("")}</ul></article></div>`);
    html += paneel("verantwoording", `<div class="blad"><article class="papier" style="grid-column:1/-1">${antwoordenHTML()}${bronnenHTML(res)}
      <p class="small muted" style="margin-top:28px">Dit advies komt uit vaste beslisregels (bouwstenen.yaml), niet uit een taalmodel: dezelfde antwoorden geven altijd hetzelfde advies. De teksten zijn concepten; laat ze nalezen voor je ze gebruikt.</p></article></div>`);
    $("#v-advies").innerHTML = html;
  }

  // Hoeveel van je teksten vragen andere overheden ook? Telt alleen echte aanbestedingen, geen modelvoorwaarden.
  // Waar de processen een andere uitkomst geven. Het advies zelf volgt het zwaarste proces; de afbakening en de
  // scheiding beperken de zware eisen tot dat proces.
  function verschilPerProcesHTML(s) {
    const lijst = state.sealPerProces && procesLijst();
    if (!lijst) return "";
    const verschil = E.adviesPerProces(s.antw, lijst, state.sealPerProces);
    const ids = Object.keys(verschil);
    if (!ids.length) return `<p class="small muted">De processen geven hetzelfde advies.</p>`;
    const uitkomst = (bid, u) => {
      if (u.status !== "op") return u.status === "niet" ? '<span class="muted">niet nodig</span>' : "open";
      const va = D.bouwstenen[bid].varianten[u.variant];
      return va.label ? `<b>${esc(va.label)}</b> <span class="muted small">(${esc(VORM[va.vorm].titel.toLowerCase())})</span>` : `<b>${esc(VORM[va.vorm].titel)}</b>`;
    };
    return `<details class="perproces-advies"><summary><b>Verschilt per proces</b>: ${meervoud(ids.length, "tekst", "teksten")}. De teksten hieronder volgen het zwaarste proces; met de afbakening beperk je ze tot dat proces.</summary>
      <table class="perproces"><tr><th>Tekst</th>${lijst.map((p) => `<th>${esc(p.naam)} (${esc(state.sealPerProces[p.naam])})</th>`).join("")}</tr>
      ${ids.map((bid) => `<tr><td>${esc(kortTitel(D.bouwstenen[bid].titel))}</td>${lijst.map((p) => `<td>${uitkomst(bid, verschil[bid][p.naam])}</td>`).join("")}</tr>`).join("")}</table></details>`;
  }

  // Waarom komt elk proces op zijn niveau uit? Per proces de toetsuitslag, de zes stelknoppen en de reden van het
  // profiel, naast elkaar. Rijen die verschillen, zijn gemarkeerd. Zo zie je ook waarom twee processen met een andere
  // toets toch hetzelfde niveau krijgen: alleen de zwaarste stelknop telt (of de samenloop van stand 2).
  function procesInzichtHTML(s) {
    const lijst = state.sealPerProces && procesLijst();
    if (!lijst) return "";
    const sa = D.seal_afleiding;
    const per = lijst.map((p, i) => ({ naam: p.naam, vast: state.sealPerProces[p.naam], sv: E.sealVoorstel({ ...s.antw, ...p.antwoorden }), t: state.toets[i] || {} }));
    const groepen = {};
    per.forEach((p) => (groepen[p.vast] ||= []).push(p));
    const namen = (ps) => (ps.length > 1 ? `${ps.slice(0, -1).map((p) => p.naam).join(", ")} en ${ps.at(-1).naam}` : ps[0].naam);
    const zinnen = Object.entries(groepen).filter(([, ps]) => ps.length > 1).map(([niveau, ps]) => {
      const zelfde = new Set(ps.map((p) => profielReden(p.sv))).size === 1;
      return `${esc(namen(ps))} komen allebei op ${esc(niveau)} uit, ${zelfde ? "om dezelfde reden" : "maar om een andere reden"}.`;
    });
    const rij = (titel, waarden, html = (w) => esc(w)) => {
      const anders = new Set(waarden.map((w) => JSON.stringify(w))).size > 1;
      return `<tr class="${anders ? "verschil" : ""}"><th scope="row">${esc(titel)}</th>${waarden.map((w) => `<td>${w == null || w === "" ? '<span class="muted">niet ingevuld</span>' : html(w)}</td>`).join("")}</tr>`;
    };
    const stand = (n) => `<span class="stand s${n}" aria-label="stand ${n} van 4">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? "aan" : ""}"></i>`).join("")}</span> ${n}`;
    const toetsrij = (titel, veld) => rij(titel, per.map((p) => p.t[veld] ?? null));
    return `<details class="perproces-advies inzicht"><summary><b>Waarom elk proces op zijn niveau uitkomt.</b> ${zinnen.length ? zinnen.join(" ") : per.map((p) => `${esc(p.naam)}: ${esc(p.vast)}`).join(", ") + "."}</summary>
      <p class="small muted">Het niveau volgt uit de zwaarste stelknop: één op stand 4 geeft ${esc(sa.profielen.C.seal)}, één op stand 3 geeft ${esc(sa.profielen.B.seal)}, en ${sa.samenloop} of meer op stand 2 samen (samenloop) ook. Lagere stelknoppen tellen dan niet meer mee. Daardoor kunnen processen met een andere toets toch op hetzelfde niveau uitkomen. Gemarkeerde rijen verschillen.</p>
      <div class="tabelrol"><table class="perproces inzicht-tabel"><thead><tr><th></th>${per.map((p) => `<th>${esc(p.naam)}<br><span class="kc-mini">${esc(p.vast)}</span>${p.vast !== p.sv.seal ? ` <span class="small muted">(voorstel ${esc(p.sv.seal)})</span>` : ""}</th>`).join("")}</tr></thead><tbody>
        <tr class="kop"><th colspan="${per.length + 1}">Uit de classificatietoets</th></tr>
        ${toetsrij("Kritikaliteit", "proceskritikaliteit")}${toetsrij("Beschikbaarheid (B)", "b")}${toetsrij("Integriteit (I)", "i")}${toetsrij("Vertrouwelijkheid (V)", "v")}
        <tr class="kop"><th colspan="${per.length + 1}">De zes stelknoppen van de SVB</th></tr>
        ${Object.entries(sa.stelknoppen).map(([k, kn]) => rij(kn.titel, per.map((p) => p.sv.knoppen[k].stand), stand)).join("")}
        <tr class="kop"><th colspan="${per.length + 1}">Uitkomst</th></tr>
        ${rij("Profiel", per.map((p) => p.sv.profiel))}
        <tr><th scope="row">Waarom</th>${per.map((p) => `<td class="small">${esc(profielReden(p.sv))}</td>`).join("")}</tr>
      </tbody></table></div></details>`;
  }

  function sealHerkomst() {
    const pp = state.sealPerProces ? `; per proces: ${Object.entries(state.sealPerProces).map(([n, k]) => `${esc(n)} ${esc(k)}`).join(", ")}` : "";
    if (state.sealBron === "voorstel") return `voorgesteld uit je antwoorden, door jou vastgelegd${pp}`;
    if (state.sealBron === "afwijkend" && pp) return `door jou vastgelegd${pp}`;
    if (state.sealBron === "afwijkend") return `door jou gekozen; het voorstel was ${esc(state.sealVoorstel || "anders")}`;
    return "vooraf vastgesteld";
  }

  function praktijkGetal(perVorm) {
    const teksten = D.vormen.filter((v) => v.id !== "voorbereiding").flatMap((v) => perVorm[v.id]);
    if (!teksten.length) return "";
    const met = teksten.filter((bid) => echtePraktijk(D.bouwstenen[bid]).length);
    const og = opdrachtgevers(met.flatMap((bid) => echtePraktijk(D.bouwstenen[bid])));
    if (!met.length) return "";
    return `<span class="praktijknoot">${met.length === teksten.length ? "Al deze teksten vragen" : `${met.length} van de ${teksten.length} teksten ${met.length === 1 ? "vraagt" : "vragen"}`} andere overheden ook${og.length ? ` <span class="tip" tabindex="0" data-tip="${esc(`Onder wie ${og.slice(0, 3).join(", ")}${og.length > 3 ? ` en ${og.length - 3} andere` : ""} (${og.length} organisaties). Klik op een tekst en kies 'Bekijk voorbeelden'.`)}" aria-label="Welke organisaties?">i</span>` : ""}.</span>`;
  }

  // ---------------------------------------------------------------- K-BIV uit de classificatietoets
  // Per letter het zwaarste proces. Ontbreekt een waarde, dan is die null (de kop toont dan een vraagteken).
  const ZWAAR = { k: ["ondersteunend", "kern", "kritiek"], v: ["openbaar", "vertrouwelijk", "geheim"] };
  function kbiv() {
    const ps = state.toets.map((p, i) => ({ ...p, naam: p.naam || `proces ${i + 1}` }));
    const zwaarst = (veld, orde) => {
      const met = ps.filter((p) => (orde ? orde.includes(p[veld]) : Number(p[veld]) > 0));
      if (!met.length) return null;
      const w = (p) => (orde ? orde.indexOf(p[veld]) : Number(p[veld]));
      const top = met.reduce((a, b) => (w(b) > w(a) ? b : a));
      return { waarde: top[veld], proces: top.naam, alle: met.length === ps.length };
    };
    return {
      processen: ps,
      k: zwaarst("proceskritikaliteit", ZWAAR.k), b: zwaarst("b"), i: zwaarst("i"), v: zwaarst("v", ZWAAR.v),
      zonderV: ps.filter((p) => !ZWAAR.v.includes(p.v)).map((p) => p.naam),
    };
  }

  // Actiepunten die niet uit een bouwsteen komen, maar uit wat er nog ontbreekt. Nu één: de vertrouwelijkheid (V) uit
  // de classificatietoets. Zonder V is niet getoetst hoe gevoelig de gegevens zijn; het advies rust dan alleen op je
  // antwoorden. Dat moet vóór publicatie alsnog gebeuren.
  function extraActies() {
    const kb = kbiv();
    if (kb.processen.length && !kb.zonderV.length) return [];
    const namen = kb.zonderV;
    const lijst = namen.length > 1 ? `${namen.slice(0, -1).join(", ")} en ${namen.at(-1)}` : namen[0];
    return [{
      id: "X-VERTROUWELIJKHEID",
      titel: "Vertrouwelijkheid (V) bepalen in de classificatietoets",
      tekst: kb.processen.length
        ? `Bij de classificatietoets ontbreekt de vertrouwelijkheid (V) voor ${lijst}. Leg die alsnog vast: openbaar, vertrouwelijk of geheim.`
        : "Er is geen classificatietoets ingevuld, dus de vertrouwelijkheid (V) van de gegevens is niet getoetst. Laat de toets doen en leg V vast: openbaar, vertrouwelijk of geheim.",
      waarom: "V zegt hoe gevoelig de gegevens zijn. Het bepaalt mee welke antwoorden we voorstellen over persoonsgegevens en rubricering, en daarmee de stelknoppen achter het SEAL-niveau. Nu rust het advies alleen op je eigen antwoorden. Komt V zwaarder uit dan verwacht, kijk dan je antwoorden en het SEAL-niveau opnieuw na.",
      wie: "Proceseigenaar, met de privacy officer of CISO",
      wanneer: "Vóór publicatie, voordat het Programma van Eisen vastligt",
    }];
  }
  const extraActie = (id) => extraActies().find((x) => x.id === id);

  // Vast rechtsboven in het advies: het SEAL-niveau en de K-BIV, zodat je die context ziet bij elke tekst. Wijs een
  // cijfer aan voor de uitleg; klik op SEAL om het niveau te herzien.
  function kaderHTML() {
    const kb = kbiv();
    const v = verantwoording();
    const sealTip = state.seal
      ? [`${state.seal}: ${D.seal.niveaus[state.seal].titel}.`, `Herkomst: ${sealHerkomst().replace(/<[^>]+>/g, "")}${state.sealReden ? `; reden: ${state.sealReden}` : ""}.`,
        ...(v.sv ? [`Waarom profiel ${v.sv.profiel}: ${profielReden(v.sv)}`] : []), "Klik om het niveau te herzien."].join("\n")
      : "Het SEAL-niveau ligt nog niet vast. Klik om het voorstel te bekijken.";
    const toetsTip = (titel, x, uitleg) => x
      ? `${titel}: ${x.waarde}${kb.processen.length > 1 ? ` (zwaarste proces: ${x.proces})` : ""}.\n${uitleg}`
      : `${titel}: niet ingevuld in de classificatietoets.\n${uitleg}`;
    // Wat nog niet is ingevuld, is geel met een vraagteken: net als de blokjes bij de processen.
    const cijfer = (letter, x, tekst, tip) =>
      `<span class="kc ${x ? "" : "leeg let"}" tabindex="0" data-tip="${esc(tip)}"><small>${letter}</small><b>${x ? esc(tekst) : "?"}</b></span>`;
    const kort = (w) => (w ? `${w}`.charAt(0).toUpperCase() + `${w}`.slice(1) : "");
    return `<div class="kader" role="group" aria-label="Uitgangspunten van dit advies">
      <div class="kcijfers">
        <button class="kc seal ${state.seal ? "" : "leeg"}" data-actie="seal-wijzig" data-tip="${esc(sealTip)}" aria-label="SEAL-niveau ${esc(state.seal || "nog niet vastgelegd")}, klik om te herzien"><small>SEAL</small><b>${state.seal ? esc(state.seal.slice(-1)) : "?"}</b></button>
        <span class="ksep" aria-hidden="true"></span>
        ${cijfer("K", kb.k, kort(kb.k && kb.k.waarde), toetsTip("Kritikaliteit", kb.k && { ...kb.k, waarde: kb.k.waarde }, "Hoe erg het is als het proces uitvalt: ondersteunend, kern of kritiek."))}
        ${cijfer("B", kb.b, kb.b && kb.b.waarde, toetsTip("Beschikbaarheid", kb.b, "Score 1 tot 5: hoe snel uitval schade geeft."))}
        ${cijfer("I", kb.i, kb.i && kb.i.waarde, toetsTip("Integriteit", kb.i, "Score 1 tot 5: hoe erg foute of gewijzigde gegevens zijn. Ter informatie: geen beslisregel gebruikt de I-score."))}
        ${cijfer("V", kb.v, kort(kb.v && kb.v.waarde), toetsTip("Vertrouwelijkheid", kb.v, kb.v ? "Hoe gevoelig de gegevens zijn: openbaar, vertrouwelijk of geheim." : "Ontbreekt: er staat een actiepunt vóór publicatie voor."))}
      </div>
      <div class="acties" role="group" aria-label="Acties voor dit advies">${[["kopieer-pve", "kopieer", "Kopieer voor PvE en overeenkomst: alleen de teksten, per stuk genummerd"], ["kopieer-dossier", "map", "Kopieer voor het dossier: met de reden, wat niet nodig is, je antwoorden en de stelknoppen"], ["print", "print", "Afdrukken"], ["vragen", "pen", "Antwoorden aanpassen"]]
        .map(([actie, icoon, tekst]) => `<button class="icoon klein" data-actie="${actie}" data-tip="${esc(tekst)}" aria-label="${esc(tekst)}">${ic(icoon)}</button>`).join("")}</div>
    </div>`;
  }

  // Vóór publicatie is geen tekst voor je stukken, maar werk dat je zelf doet. Per actiepunt één regel: afvinken, de
  // titel (wijs aan voor wat er moet gebeuren), wie het oppakt, de deadline, en waarom en bronnen in de kantlijn.
  const datumKort = (d) => (d ? new Date(`${d}T12:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "short" }) : "");
  function actiesHTML(rij, res, sel) {
    const items = [
      ...rij.map((bid) => { const b = D.bouwstenen[bid], va = b.varianten[res[bid].variant]; return { id: bid, titel: kortTitel(b.titel), tekst: vulIn(va.tekst), wie: va.wie, wanneer: va.wanneer }; }),
      ...extraActies(),
    ];
    const klaar = items.filter((x) => state.acties[x.id]?.klaar).length;
    return `<section class="actiepunten"><h3>Actiepunten vóór publicatie <span class="tip" tabindex="0" data-tip="Besluiten die je zelf vastlegt voordat je publiceert; ze komen niet letterlijk in je stukken. Wie en wanneer blijven bewaard en gaan mee bij kopiëren en afdrukken." aria-label="Wat zijn actiepunten?">i</span></h3>
      <p class="voortgang" aria-live="polite">${klaar} van ${items.length} afgerond</p>
      <ol class="acties">${items.map((x) => {
        const a = state.acties[x.id] || {};
        return `<li class="actie ${a.klaar ? "klaar" : ""} ${x.id === sel ? "sel" : ""} ${x.id.startsWith("X-") ? "extra" : ""}" id="k-${x.id}" data-item="${x.id}">
          <input type="checkbox" data-klaar="${x.id}" ${a.klaar ? "checked" : ""} aria-label="Afgerond: ${esc(x.titel)}">
          <button class="atitel" data-sel="${x.id}" data-tip="${esc(x.tekst)}">${esc(x.titel)}</button>
          <p class="atekst">${esc(x.tekst)}</p>
          <span class="velden">
            <details class="pop"><summary class="icoon klein ${a.wie ? "gezet" : ""}" data-tip="${esc(a.wie ? `Opgepakt door ${a.wie}` : `Wijs toe${x.wie ? `. Voorstel: ${x.wie}` : ""}`)}" aria-label="Wie pakt het op">${ic("persoon")}<span data-toon="wie">${esc(a.wie || "")}</span></summary>
              <div class="popvak"><label>Wie pakt het op?<input type="text" data-veld="wie" data-bid="${x.id}" value="${esc(a.wie || "")}" placeholder="${esc(x.wie || "Naam of rol")}"></label></div></details>
            <details class="pop"><summary class="icoon klein ${a.datum ? "gezet" : ""}" data-tip="${esc(a.datum ? `Uiterlijk ${datumKort(a.datum)}` : `Zet een deadline${x.wanneer ? `. Moment: ${x.wanneer}` : ""}`)}" aria-label="Deadline">${ic("kalender")}<span data-toon="datum">${esc(datumKort(a.datum))}</span></summary>
              <div class="popvak"><label>Uiterlijk<input type="date" data-veld="datum" data-bid="${x.id}" value="${esc(a.datum || "")}"></label></div></details>
            <button class="icoon klein" data-sel="${x.id}" data-tip="Waarom en bronnen" aria-label="Waarom en bronnen">${ic("hoe")}</button>
          </span></li>`;
      }).join("")}</ol></section>`;
  }

  // De kantlijn bij een actiepunt: eerst wat er moet gebeuren, dan de gewone verantwoording.
  function actieKantlijn(id, res, antw) {
    const x = extraActie(id);
    if (!x) {
      const va = D.bouwstenen[id].varianten[res[id].variant];
      return kantlijnHTML(id, res[id], antw, `<section><b>Wat te doen</b>${esc(vulIn(va.tekst))}${va.wie || va.wanneer ? `<p class="small muted">${va.wie ? `Voorstel: ${esc(va.wie)}. ` : ""}${va.wanneer ? `Moment: ${esc(va.wanneer)}.` : ""}</p>` : ""}</section>`);
    }
    return `<h4>${esc(x.titel)}</h4>
      <p class="kmeta">Vóór publicatie. Komt uit de classificatietoets, niet uit een bouwsteen.</p>
      <section><b>Wat te doen</b>${esc(x.tekst)}<p class="small muted">Voorstel: ${esc(x.wie)}. Moment: ${esc(x.wanneer)}.</p></section>
      <section><b>Waarom</b>${metBegrippen(x.waarom)}</section>
      <section><b>Bronnen</b>${esc(D.toets.bron.naam)}, vertrouwelijkheid (<code>${esc(D.toets.bron.bestand)}</code>). Hoe de toets doorwerkt: <button class="link" data-view="hoe" data-naar="keten-kop">van toets naar advies</button>.</section>`;
  }

  function kiesTab(id) {
    state.tab = id;
    merk();
    document.querySelectorAll("#v-advies [data-paneel]").forEach((p) => { p.style.display = p.dataset.paneel === id ? "" : "none"; });
    document.querySelectorAll("#v-advies .tabs button").forEach((b) => { b.classList.toggle("on", b.dataset.tab === id); b.setAttribute("aria-selected", b.dataset.tab === id); });
  }

  function kiesArtikel(bid) {
    const s = stroom();
    const res = E.advies(s.antw);
    const vorm = extraActie(bid) ? "voorbereiding" : vormVan(bid, res);
    state.sel[vorm] = bid;
    const p = $(`#v-advies [data-paneel="${vorm}"]`);
    p.querySelectorAll("[data-item]").forEach((a) => {
      a.classList.toggle("sel", a.dataset.item === bid);
      if (a.classList.contains("artikel")) a.setAttribute("aria-pressed", a.dataset.item === bid);
    });
    const k = p.querySelector(".kantlijn");
    k.innerHTML = vorm === "voorbereiding" ? actieKantlijn(bid, res, s.antw) : kantlijnHTML(bid, res[bid], s.antw);
    k.scrollTop = 0;
    if (window.innerWidth <= 960) k.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  // ---------------------------------------------------------------- archief: eerdere aanbestedingen
  // Elke aanbesteding in het archief is een document: een voorblad, en per onderwerp de passage uit het stuk met in de
  // kantlijn het antwoord dat we daaruit voorstellen. Een aanbesteding stelt alleen antwoorden voor; jij bevestigt.
  function renderArchief() {
    const lijst = archiefLijst();
    const c = state.archiefOpen && lijst.find((x) => x.id === state.archiefOpen);
    $("#v-archief").innerHTML = c ? archiefDocumentHTML(c) : `<h2>Archief</h2>
      <p class="lead">Eerdere aanbestedingen${window.Omgeving ? ` van ${esc(window.Omgeving.orgNaam())}` : ""}. Open er een om te lezen wat erin staat. Baseer je een nieuwe aanbesteding erop, dan staan de antwoorden als voorstel klaar bij de vragen.</p>
      ${lijst.length ? `<div class="docrij">${lijst.map((x) => docKaart(x, `data-archief="${x.id}"`, state.casus === x.id)).join("")}</div>`
        : `<p class="kaart muted">Het archief is nog leeg. Je beantwoordt de vragen dan zelf.</p>`}`;
  }

  function archiefDocumentHTML(c) {
    const [titel, sub] = casusTitel(c);
    const qs = Object.keys(c.antwoorden).filter((q) => D.vragen[q]);
    const gekozen = state.casus === c.id;
    // Zonder server, of met een open sessie waarvan je de verantwoordelijke bent: gebruik het voor deze aanbesteding.
    const magHier = !window.Omgeving || (window.Omgeving.heeftSessie() && !window.Omgeving.magWijzigen());
    const passage = (q, i) => {
      const h = (c.herkomst || {})[q] || "";
      const citaat = /^".*"$/.test(h);
      return `<li><div><h4><span class="dn">${i + 1}.</span> ${esc(D.vragen[q].kort)}</h4>
        ${h ? (citaat ? `<blockquote>${esc(h.slice(1, -1))}</blockquote>` : `<p class="docnotitie">${esc(h.charAt(0).toUpperCase() + h.slice(1))}.</p>`) : `<p class="docnotitie muted">Geen passage vastgelegd.</p>`}</div>
        <p class="kantnoot"><small>Voorgesteld antwoord</small><b>${esc(antwoordTekst(q, c.antwoorden[q], true))}</b></p></li>`;
    };
    return `<p class="terug"><button class="link" data-archief="">${ic("terug")} Archief</button></p>
      <div class="blad docblad">
        <article class="papier document">
          <header class="dochoofd"><p class="dt-soort">Aanbesteding · archief</p>
            <h2>${esc(titel)}</h2>${sub ? `<p class="doc-sub">${esc(sub)}</p>` : ""}
            <dl class="docmeta"><dt>SEAL-niveau</dt><dd>${c.seal ? `${esc(c.seal)} <span class="muted">(aanname van het team; het stuk noemt geen niveau)</span>` : "niet bekend"}</dd>
              <dt>Inhoud</dt><dd>${meervoud(qs.length, "passage", "passages")} met een voorgesteld antwoord</dd>
              <dt>Bestand</dt><dd><code>${esc(c.bestand)}</code></dd></dl></header>
          <ol class="docpassages">${qs.map(passage).join("")}</ol>
          <p class="docvoet">Uittreksel: alleen de passages die een antwoord dragen. Wat het stuk niet zegt, wordt je gevraagd.</p>
        </article>
        <aside class="kantlijn docacties">
          <h4>Gebruik dit document</h4>
          <p class="kmeta">De ${meervoud(qs.length, "antwoord", "antwoorden")} staan dan als voorstel bij de vragen. Je bevestigt of wijzigt elk antwoord zelf.</p>
          ${magHier ? (gekozen ? `<p><span class="chip">${ic("vink")} gekozen voor je aanbesteding</span></p><p><button class="ghost" data-kies="">Toch niet gebruiken</button></p>`
            : `<p><button class="primary" data-kies="${c.id}">Baseer je aanbesteding hierop</button></p>`) : ""}
          ${window.Omgeving ? `<p><button class="${magHier ? "ghost" : "primary"}" data-omg="start-voorbeeld" data-a="${c.id}">Start hiermee een nieuwe sessie</button></p>` : ""}
          <section><b>Wat is dit?</b>Een eerdere aanbesteding, teruggebracht tot wat ze over de vragen zegt. Het advies rust er niet op: het komt uit je eigen antwoorden.</section>
        </aside>
      </div>`;
  }

  // ---------------------------------------------------------------- uitleg (dialoog): elk label verklaard
  function uitlegHTML() {
    const afgeleid = Object.entries(D.afgeleid).map(([k, a]) =>
      `<dt>${esc(a.uitleg)}</dt><dd>Ja als: ${a.of.map((c) => esc(regelTekst(c))).join("; <i>of</i> ")}.</dd>`).join("");
    return `<h2 id="uitleg-kop">Wat betekent wat?</h2>
      <h3 id="u-seal">SEAL-niveau</h3>
      <p>Sovereignty Effective Assurance Level, uit het ${bronNaam(D.seal.bron.source)}. Het bepaalt hoe zwaar de eisen zijn. Ligt het niveau nog niet vast, dan stellen we het na de vragen voor, via de zes stelknoppen van de SVB (${bronNaam(D.seal_afleiding.bron.source)}). Jij legt het vast; wijk je af, dan noteer je waarom.</p>
      <dl>${Object.entries(D.seal.niveaus).map(([s, n]) => `<dt>${s}</dt><dd><b>${esc(n.titel)}</b>: ${esc(n.uitleg)}${n.ook ? `<br><span class="muted small">Vergelijkbaar: ${esc(n.ook)}</span>` : ""}</dd>`).join("")}</dl>
      <p class="muted small">De vergelijking is alleen ter oriëntatie: het advies rekent met SEAL. ${D.seal.vergelijking.map((v) => `${esc(D.bronnen[v.source]?.name || v.source)}, ${esc(v.locator)}`).join("; ")}.</p>
      <h3 id="u-v">V1 tot V5: welke soevereiniteitsvraag</h3>
      <p>Elke bouwsteen beantwoordt minstens één van vijf vragen. Wat geen van deze vragen raakt (gewone beveiliging, privacy, dienstverlening), valt buiten dit advies.</p>
      <dl>${Object.entries(D.soevereiniteit).map(([v, d]) => `<dt id="u-${v}">${v}</dt><dd><b>${esc(d.titel)}</b> ${esc(d.uitleg)}</dd>`).join("")}</dl>
      <h3 id="u-vormen">Soort tekst: waar het terechtkomt</h3>
      <dl>${D.vormen.map((v) => `<dt id="u-vorm-${v.id}">${vormBadge(v.id)}</dt><dd>${esc(v.uitleg)}</dd>`).join("")}</dl>
      <h3 id="u-beslistabel">Bouwsteen, variant en beslistabel</h3>
      <p>Een <b>bouwsteen</b> is één onderdeel van het advies, met een vaste naam (zoals <span class="b id">B-EXIT</span>). Sommige hebben meerdere <b>varianten</b>, bijvoorbeeld een exitplan "basis" of "getest". De <b>beslistabel</b> zegt wanneer welke variant geldt: de eerste regel die klopt, beslist. Klopt er geen, dan is de bouwsteen niet nodig, met de reden erbij. Bij elke tekst zie je onder "Bepaald door" welke antwoorden de doorslag gaven.</p>
      <h3 id="u-afgeleid">Afgeleide feiten</h3>
      <p>Sommige voorwaarden worden niet gevraagd, maar volgen vast uit je antwoorden:</p>
      <dl>${afgeleid}</dl>
      <h3 id="u-open">Open punt en "weet ik niet"</h3>
      <p>"Weet ik niet" mag altijd. De bouwstenen die van dat antwoord afhangen, worden een <span class="b open">open</span> punt: je ziet welke vraag je nog moet uitzoeken en wat de mogelijke uitkomsten zijn. Een open punt hoort opgelost te zijn vóór publicatie.</p>
      <h3 id="u-voorstel">Voorstel uit een eerdere aanbesteding</h3>
      <p>Kies je bij de uitgangspunten een aanbesteding uit het archief, dan stellen we per vraag een antwoord voor, met de zin waarop het is gebaseerd. Het telt pas als jij het bevestigt. Onder "Je antwoorden" zie je per antwoord of het van jou komt of een bevestigd voorstel is. (Later kan een AI deze voorstellen doen; het blijft een voorstel.)</p>
      <h3 id="u-nagelezen">Bronnen: nagelezen en nog niet nagelezen</h3>
      <p>Elke tekst rust op passages uit de bronnen (VNG, SVB, IBD, DICTU, GIBIT, wetten, rijksbeleid). <button class="b nagelezen">nagelezen</button> betekent dat het team de passage heeft gecontroleerd tegen de brontekst. <button class="b kandidaat">nog niet nagelezen</button> betekent dat de passage automatisch is ingelezen en door het team nog moet worden gecontroleerd. Vindplaats en naam staan erbij, zodat je het zelf kunt nakijken.</p>
      <h3 id="u-gibit">GIBIT</h3>
      <p>De Gemeentelijke Inkoopvoorwaarden bij IT (VNG). Waar een GIBIT-artikel een bouwsteen deels regelt, staat het erbij: verklaar de GIBIT van toepassing en vul aan met de tekst uit het advies. Voor de rijksdienst geldt de GIBIT niet; het artikel staat er dan alleen ter vergelijking.</p>
      <h3 id="u-begrippen">Begrippenlijst</h3>
      <p>De woorden met een stippellijn eronder. Wijs erop of klik voor de uitleg; hier staan ze allemaal.</p>
      <dl class="begrippen">${Object.entries(D.begrippen).sort((a, b) => a[1].term.localeCompare(b[1].term, "nl")).map(([id, b]) =>
        `<dt id="u-b-${id}">${esc(b.term)}${b.ook.length ? ` <span class="muted small">(ook: ${b.ook.map(esc).join(", ")})</span>` : ""}</dt><dd>${esc(b.uitleg)} ${bronVanBegrip(b)}</dd>`).join("")}</dl>
      <h3 id="u-herkomst">Waarom staat er nergens "Europese leverancier"?</h3>
      <p>Ondernemingen uit landen die met de EU een verdrag hebben over gelijke toegang tot overheidsopdrachten (zoals de WTO-overeenkomst inzake overheidsopdrachten), moet je gelijk behandelen; een harde eis aan vestiging, nationaliteit of eigendom past daar niet bij. Alleen voor landen zonder zo'n verdrag mag je per aanbesteding anders kiezen, transparant in de stukken (Kolin). Het advies vraagt daarom functionele maatregelen die voor iedereen gelden: meld en vecht buitenlandse verzoeken aan, beheer vanuit de EER onder EU-recht, en een gunningscriterium op afscherming.</p>
      <h3 id="u-rechtspraak">Rechtspraak</h3>
      <p>Wat rechters en de Commissie van Aanbestedingsexperts zeggen over soortgelijke eisen. Bij elke tekst in het advies staat de bijbehorende uitspraak, en een zoekopdracht op rechtspraak.nl voor wat er sindsdien bij kwam. Ter toelichting: het advies rust er niet op.</p>
      <ul class="uitspraken">${Object.values(D.rechtspraak.uitspraken).map(uitspraakHTML).join("")}</ul>
      <p><a href="https://uitspraken.rechtspraak.nl/resultaat?zoekterm=${encodeURIComponent("aanbesteding soevereiniteit cloud")}" target="_blank" rel="noopener">Zoek actuele uitspraken over soevereiniteit en cloud op rechtspraak.nl</a></p>`;
  }

  // De uitleg: één pagina (#v-hoe). Bovenaan hoe het werkt, daaronder wat de woorden betekenen. Links een
  // inhoudsopgave uit de koppen: per h2 een groep, per h3 een regel. Eén keer opgebouwd, want het zoeken past de tekst aan.
  function renderUitleg() {
    $("#uitleg-tekst").innerHTML = uitlegHTML();
    const blad = $("#v-hoe .hulptekst");
    const groepen = [];
    for (const h of blad.querySelectorAll("h2[id], h3[id]")) {
      if (h.tagName === "H2") groepen.push({ h, items: [] });
      else groepen.at(-1).items.push(h);
    }
    const link = (h, cls = "") => `<a href="#${h.id}" data-toc="${h.id}" class="${cls}">${esc(h.textContent)}</a>`;
    $("#hoe-inhoud").innerHTML = `<b>Inhoud</b>${groepen.map((g) =>
      `<p class="inhoud-groep">${link(g.h)}</p><ol>${g.items.map((h) => `<li>${link(h)}</li>`).join("")}</ol>`).join("")}`;
  }

  // Bovenaan de uitleg: terug naar waar je was, op dezelfde plek.
  const TERUG = { start: "de uitgangspunten", processen: "de processen", vragen: "de vragen", advies: "je advies", archief: "het archief", omgeving: "het overzicht" };
  function renderTerug() {
    const t = state.terug;
    $("#hoe-terug").innerHTML = t && TERUG[t.view]
      ? `<button type="button" class="ghost terug" data-terug data-tip="Of druk op Escape">${ic("terug")}<span>Terug naar ${TERUG[t.view]}</span></button>` : "";
  }

  // Waar ben je in de uitleg? Markeer dat onderdeel in de inhoudsopgave, en in de zijbalk Begrippen of Bronnen.
  function volgUitleg() {
    if (state.view !== "hoe") return;
    const koppen = [...document.querySelectorAll("#v-hoe .hulptekst h2[id], #v-hoe .hulptekst h3[id]")];
    const grens = ($("#wizard").offsetHeight || 0) + 140; // onder de vaste wizardbalk en zoekbalk
    let hier = koppen[0];
    for (const h of koppen) if (h.getBoundingClientRect().top < grens) hier = h;
    document.querySelectorAll("#hoe-inhoud a").forEach((a) => {
      const aan = a.dataset.toc === hier.id;
      a.classList.toggle("hier", aan);
      if (aan) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    const voor = (id) => { const k = document.getElementById(id); return k && k.getBoundingClientRect().top < grens; };
    const naar = voor("u-begrippen") && !voor("u-herkomst") ? "u-begrippen" : voor("bronnen-kop") && !voor("uitleg-kop") ? "bronnen-kop" : "hoe-kop";
    document.querySelectorAll(".zb-onder button[data-view]").forEach((b) => {
      const aan = (b.dataset.naar || "hoe-kop") === naar;
      b.classList.toggle("on", aan);
      if (aan) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
  }
  let volgGepland = false;
  document.addEventListener("scroll", () => {
    if (volgGepland) return;
    volgGepland = true;
    requestAnimationFrame(() => { volgGepland = false; volgUitleg(); });
  }, { passive: true });

  // Een link of badge met data-uitleg: naar dat onderdeel van de uitleg, kort gemarkeerd.
  function openUitleg(sleutel) {
    if (state.view !== "hoe") ga("hoe");
    const doel = document.getElementById(`u-${sleutel}`) || $("#hoe-kop");
    doel.scrollIntoView({ block: "start" });
    doel.classList.add("markeer");
    setTimeout(() => doel.classList.remove("markeer"), 1600);
    volgUitleg();
  }

  // ---------------------------------------------------------------- kopiëren
  function toast(t, ms = 1800) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("aan");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("aan"), ms);
  }

  async function kopieer(tekst, melding) {
    try { await navigator.clipboard.writeText(tekst); } catch {
      const ta = document.createElement("textarea");
      ta.value = tekst;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(melding);
  }

  const kopRegel = () => `Soevereiniteit in de aanbesteding (${state.seal ? `${state.seal}, ${sealHerkomst()}${state.sealReden ? `; reden: ${state.sealReden}` : ""}` : "SEAL-niveau nog niet vastgelegd"})`;

  // Voor het Programma van Eisen en de overeenkomst: alleen de teksten, per stuk genummerd, klaar om te plakken.
  // Geen reden, geen actiepunten: die horen in het dossier, niet in de stukken.
  function pveTekst() {
    const res = E.advies(stroom().antw);
    const L = [];
    for (const v of D.vormen) {
      if (v.id === "voorbereiding") continue;
      const rij = Object.keys(res).filter((bid) => res[bid].status === "op" && D.bouwstenen[bid].varianten[res[bid].variant].vorm === v.id);
      if (!rij.length) continue;
      L.push(v.titel.toUpperCase(), "");
      rij.forEach((bid, i) => L.push(`${i + 1}. ${kortTitel(D.bouwstenen[bid].titel)}`, `   ${vulIn(D.bouwstenen[bid].varianten[res[bid].variant].tekst)}`, ""));
    }
    return L.join("\n");
  }

  // Voor het dossier: alle teksten met hun reden, wat niet nodig is en waarom, je antwoorden en de stelknoppen.
  function dossierTekst() {
    const s = stroom();
    const res = E.advies(s.antw);
    const L = [kopRegel(), D.afbakening, ""];
    for (const v of D.vormen) {
      const rij = Object.keys(res).filter((bid) => res[bid].status === "op" && D.bouwstenen[bid].varianten[res[bid].variant].vorm === v.id);
      const extra = v.id === "voorbereiding" ? extraActies() : [];
      if (!rij.length && !extra.length) continue;
      L.push(v.titel.toUpperCase(), "");
      rij.forEach((bid, i) => {
        const b = D.bouwstenen[bid];
        const va = b.varianten[res[bid].variant];
        L.push(`${i + 1}. ${b.titel}`, `   ${vulIn(va.tekst)}`, `   Waarom: ${res[bid].waarom}`);
        if (v.id === "voorbereiding") {
          const a = state.acties[bid] || {};
          L.push(`   Wie: ${a.wie || `(nog invullen; bijvoorbeeld ${va.wie || "naam of rol"})`}`, `   Uiterlijk: ${a.datum || "(nog invullen)"}${va.wanneer ? `, ${va.wanneer}` : ""}`, `   Status: ${a.klaar ? "afgerond" : "open"}`);
        }
        L.push("");
      });
      extra.forEach((x, i) => {
        const a = state.acties[x.id] || {};
        L.push(`${rij.length + i + 1}. ${x.titel}`, `   ${x.tekst}`, `   Waarom: ${x.waarom}`, `   Wie: ${a.wie || `(nog invullen; bijvoorbeeld ${x.wie})`}`, `   Uiterlijk: ${a.datum || "(nog invullen)"}, ${x.wanneer}`, `   Status: ${a.klaar ? "afgerond" : "open"}`, "");
      });
    }
    const open = Object.keys(res).filter((bid) => res[bid].status === "open");
    if (open.length) L.push("NOG UITZOEKEN", "", ...open.map((bid) => `- ${D.bouwstenen[bid].titel}: ${res[bid].ontbreekt.map((q) => labelVan(q)).join(", ")}`), "");
    const niet = Object.keys(res).filter((bid) => res[bid].status === "niet");
    if (niet.length) L.push("OVERWOGEN EN NIET NODIG", "", ...niet.map((bid) => `- ${D.bouwstenen[bid].titel}: ${res[bid].waarom}`), "");
    const v = verantwoording();
    const regel = (q) => `- ${D.vragen[q].vraag} ${antwoordTekst(q, state.antwoorden[q], true)} (${herkomstVan(q, false)})`;
    const basis = uitgangspunten();
    if (basis.length) L.push("UITGANGSPUNTEN", "", ...basis.map((x) => `- ${x}`), "");
    L.push("JE ANTWOORDEN", "", ...v.advies.map(regel), "");
    if (v.seal.length) L.push("GEBRUIKT VOOR HET SEAL-VOORSTEL", "", ...v.seal.map(regel), "");
    if (v.stelknoppen.length) L.push("DE ZES STELKNOPPEN ACHTER HET SEAL-VOORSTEL", "", ...v.stelknoppen.map((k) => `- ${k.titel}: stand ${k.stand} van 4${k.door ? ` (${k.door})` : ""}`), "");
    if (v.overig.length) L.push("OOK BEANTWOORD, TELT NU NIET MEE", "", ...v.overig.map(regel), "");
    return L.join("\n");
  }

  // "Wijzig" bij het SEAL-niveau: terug naar het voorstel. Het vastgelegde niveau blijft staan tot je een niveau
  // vastlegt; ga je weg zonder dat te doen, dan verandert er niets.
  function herzieSeal() {
    if (magNiet()) return;
    Object.assign(state, { sealKeuze: state.seal, sealKeuzePerProces: state.sealPerProces, sealHerzien: Boolean(state.seal), huidig: null, effect: null, wijziging: null });
    ga("vragen");
  }

  // Het vastleggen van het SEAL-niveau na het voorstel: het voorstel zelf, of een ander niveau met een reden.
  function legSealVast() {
    if (magNiet()) return false;
    const antw = stroom().antw;
    const v = E.sealVoorstel(antw);
    if (sealOpen() && wachtOp(v).length) return false;
    const reden = String(state.sealReden || "").trim();
    const zonderReden = () => { toast("Schrijf eerst waarom je afwijkt van het voorstel"); return false; };
    if (procesLijst()) {
      const keuzes = procesKeuzes(antw), voorstel = procesVoorstellen(antw);
      const af = Object.entries(keuzes).some(([n, k]) => voorstel[n] !== k);
      if (af && !reden) return zonderReden();
      Object.assign(state, { seal: hoogste(keuzes), sealPerProces: keuzes, sealBron: af ? "afwijkend" : "voorstel", sealReden: af ? reden : "", sealVoorstel: hoogste(voorstel), sealKeuze: null, sealHerzien: false });
    } else {
      const keuze = state.sealKeuze || v.seal;
      if (keuze !== v.seal && !reden) return zonderReden();
      Object.assign(state, { seal: keuze, sealPerProces: null, sealBron: keuze === v.seal ? "voorstel" : "afwijkend", sealReden: keuze === v.seal ? "" : reden, sealVoorstel: v.seal, sealKeuze: null, sealHerzien: false });
    }
    bewaar();
    return true;
  }

  // ---------------------------------------------------------------- bewaren (alleen in deze browser)
  const SLEUTEL = "soevereiniteit-pilot2";
  function bewaar() {
    // Met een omgeving per organisatie bewaart de server (omgeving.js); anders deze browser.
    if (window.Omgeving) return window.Omgeving.bewaar();
    try { localStorage.setItem(SLEUTEL, JSON.stringify({ seal: state.seal, sealPerProces: state.sealPerProces, sealBron: state.sealBron, sealReden: state.sealReden, sealVoorstel: state.sealVoorstel, casus: state.casus, documenten: state.documenten, toets: state.toets, antwoorden: state.antwoorden, bevestigd: state.bevestigd, acties: state.acties })); } catch { /* geen opslag: geen probleem */ }
  }
  function herstel() {
    try {
      const d = JSON.parse(localStorage.getItem(SLEUTEL) || "null");
      if (d) Object.assign(state, { seal: d.seal || null, sealPerProces: d.sealPerProces || null, sealBron: d.sealBron || (d.seal ? "vooraf" : null), sealReden: d.sealReden || "", sealVoorstel: d.sealVoorstel || null, casus: d.casus && CASUS[d.casus] ? d.casus : null, documenten: Array.isArray(d.documenten) ? d.documenten : [], toets: Array.isArray(d.toets) ? d.toets : [], antwoorden: d.antwoorden || {}, bevestigd: d.bevestigd || {}, acties: d.acties || {} });
    } catch { /* negeren */ }
  }

  // ---------------------------------------------------------------- gebeurtenissen
  // Begrippen: wijzen, focussen of klikken toont de uitleg; weg met Escape, buiten klikken of weggaan.
  document.addEventListener("click", (ev) => {
    const bg = ev.target.closest("[data-begrip],[data-tip]:not(button):not(summary):not(a)");
    if (bg) { ev.preventDefault(); ev.stopPropagation(); return state.begripEl === bg && !$("#begrip-pop").hidden ? verbergBegrip() : toonBegrip(bg); }
    if (!ev.target.closest("#begrip-pop")) verbergBegrip();
  }, true);
  const TIP = "[data-begrip],[data-tip]";
  // Weg met een korte vertraging, zodat je de muis naar "Meer uitleg" in het venstertje kunt bewegen.
  let wegTimer = null;
  document.addEventListener("mouseover", (ev) => {
    if (ev.target.closest("#begrip-pop")) { clearTimeout(wegTimer); return; }
    const bg = ev.target.closest(TIP);
    if (bg) clearTimeout(wegTimer);
    if (bg && bg !== state.begripEl) toonBegrip(bg);
  });
  document.addEventListener("mouseout", (ev) => {
    if (!ev.target.closest(`#begrip-pop,${TIP}`) || ev.relatedTarget?.closest?.(`#begrip-pop,${TIP}`)) return;
    clearTimeout(wegTimer);
    wegTimer = setTimeout(verbergBegrip, 300);
  });
  document.addEventListener("focusin", (ev) => { const bg = ev.target.closest(TIP); if (bg) toonBegrip(bg); else if (!ev.target.closest("#begrip-pop")) verbergBegrip(); });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !$("#begrip-pop").hidden) { verbergBegrip(); ev.stopPropagation(); }
    // Escape op de uitlegpagina: terug naar waar je was (als je ergens vandaan kwam).
    else if (ev.key === "Escape" && state.view === "hoe" && state.terug && !$("#anderen").open && ev.target.id !== "hoe-zoek") { ev.preventDefault(); $("#hoe-terug .terug").click(); }
    else if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset && "begrip" in ev.target.dataset) { ev.preventDefault(); ev.stopPropagation(); toonBegrip(ev.target); }
  }, true);

  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-view],[data-terug],[data-seal],[data-casus],[data-antw],[data-actie],[data-ga],[data-uitleg],[data-kopieer],[data-tab],[data-sel],[data-anderen],[data-sealkeuze],[data-toetserbij],[data-toetsweg],[data-pseal],[data-thuis],[data-zijbalk],[data-archief],[data-kies],[data-docweg]");
    if (!el) return;
    const ds = el.dataset;
    if ("zijbalk" in ds) { el.setAttribute("aria-expanded", String(document.body.classList.toggle("zijbalk-open"))); return; }
    // Het merk linksboven brengt je naar het begin: het overzicht van je organisatie, of anders het uitgangspunt.
    if ("thuis" in ds) return window.Omgeving ? window.Omgeving.thuis() : ga("start");
    if ("uitleg" in ds) { ev.preventDefault(); openUitleg(ds.uitleg); return; }
    if ("terug" in ds) { const t = state.terug; ga(t.view); window.scrollTo({ top: t.y }); return; }
    if ("anderen" in ds) return openAnderen(ds.anderen);
    if ("archief" in ds) { state.archiefOpen = ds.archief || null; return ga("archief"); }
    // Een aanbesteding uit het archief kiezen: terug naar de uitgangspunten, waar je de keuze ziet staan.
    if ("kies" in ds) {
      if (magNiet()) return;
      state.casus = ds.kies || null;
      if (!ds.kies) return ga("archief");
      toast("De antwoorden staan als voorstel klaar bij de vragen");
      state.startStap = 0;
      return ga("start");
    }
    if ("docweg" in ds) { if (magNiet()) return; state.documenten.splice(Number(ds.docweg), 1); bewaar(); renderStart(); return renderWizard(); }
    if ("view" in ds) {
      // "Je aanbesteding": terug naar het onderdeel van de wizard waar je was.
      ga("verder" in ds ? state.laatste : ds.view);
      if (ds.naar && state.view === ds.view) document.getElementById(ds.naar).scrollIntoView();
      return;
    }
    if ("seal" in ds) {
      if (magNiet()) return;
      // Een niveau (1 tot 4), of "Nee": dan stellen we na de vragen een niveau voor.
      const kies = ds.seal || null;
      Object.assign(state, { seal: kies, sealBron: kies ? "vooraf" : null, sealReden: "", sealPerProces: kies ? state.sealPerProces : null, sealNee: !kies });
      bewaar();
      renderStart();
      return renderWizard();
    }
    if ("pseal" in ds) { state.sealKeuzePerProces = { ...(state.sealKeuzePerProces || {}), [ds.proces]: ds.pseal }; return renderVraag(); }
    if ("toetserbij" in ds) { state.toets.push({}); bewaar(); renderProcessen(); return renderWizard(); }
    if ("toetsweg" in ds) { state.toets.splice(Number(ds.toetsweg), 1); bewaar(); renderProcessen(); return renderWizard(); }
    if ("sealkeuze" in ds) { state.sealKeuze = ds.sealkeuze; return renderVraag(); }
    if ("casus" in ds) { if (magNiet()) return; state.casus = ds.casus && state.casus !== ds.casus ? ds.casus : null; bewaar(); renderStart(); return renderWizard(); }
    if ("antw" in ds) return state.huidig && beantwoord(state.huidig, ds.antw === "onb" ? ONBEKEND : opties(state.huidig)[+ds.antw][0]);
    if ("tab" in ds) return kiesTab(ds.tab);
    if ("sel" in ds) return kiesArtikel(ds.sel);
    if ("ga" in ds) { state.huidig = ds.ga; state.effect = null; state.wijziging = null; return ga("vragen"); }
    if ("kopieer" in ds) {
      const res = E.advies(stroom().antw);
      return kopieer(vulIn(D.bouwstenen[ds.kopieer].varianten[res[ds.kopieer].variant].tekst), "Tekst gekopieerd");
    }
    const actie = ds.actie;
    // Vorige en Volgende binnen de uitgangspunten en de processen; daarna lopen ze door in de vragen.
    if (actie === "start-volgende") { if (state.startStap === 0) { state.startStap = 1; return ga("start"); } return ga("processen"); }
    if (actie === "start-vorige") { state.startStap = 0; return ga("start"); }
    if (actie === "proces-vorige") { state.startStap = 1; return ga("start"); }
    if (actie === "naar-vragen") { state.huidig = null; state.effect = null; return ga("vragen"); }
    if (actie === "volgende") return volgende();
    if (actie === "seal-bevestig") return legSealVast() && ga("advies");
    if (actie === "seal-wijzig") return herzieSeal();
    if (actie === "vorige") return vorige();
    if (actie === "advies") return ga("advies");
    if (actie === "vragen" || actie === "verder") { state.huidig = actie === "verder" ? stroom().volgende : state.huidig; return ga("vragen"); }
    if (actie === "kopieer-pve") return kopieer(pveTekst(), "Teksten voor PvE en overeenkomst gekopieerd");
    if (actie === "kopieer-dossier") return kopieer(dossierTekst(), "Advies voor het dossier gekopieerd");
    if (actie === "print") return window.print();
    if (actie === "opnieuw" && confirm("Alle antwoorden wissen en opnieuw beginnen?")) {
      Object.assign(state, { seal: null, casus: null, antwoorden: {}, bevestigd: {}, huidig: null, effect: null, wijziging: null, acties: {}, sealBron: null, sealReden: "", sealKeuze: null, toets: window.Omgeving ? state.toets : [], sealPerProces: null, tab: null, sel: {}, documenten: [], sealNee: false, startStap: 0, bereikt: 0 });
      return ga("start");
    }
  });

  // Documentatie: kiezen met de knop, of bestanden op het vak slepen.
  document.addEventListener("change", (ev) => { if (ev.target.id === "doc-upload") voegDocumentenToe([...ev.target.files]); });
  document.addEventListener("dragover", (ev) => { const z = ev.target.closest?.("#dropzone"); if (z) { ev.preventDefault(); z.classList.add("sleep"); } });
  document.addEventListener("dragleave", (ev) => { const z = ev.target.closest?.("#dropzone"); if (z) z.classList.remove("sleep"); });
  document.addEventListener("drop", (ev) => { const z = ev.target.closest?.("#dropzone"); if (z) { ev.preventDefault(); voegDocumentenToe([...ev.dataTransfer.files]); } });

  document.addEventListener("keydown", (ev) => {
    if (state.view !== "vragen" || !state.huidig || ev.metaKey || ev.ctrlKey || ev.altKey || $("#anderen").open) return;
    if (/^[1-9]$/.test(ev.key) && +ev.key <= opties(state.huidig).length) beantwoord(state.huidig, opties(state.huidig)[+ev.key - 1][0]);
    else if (ev.key === "?") beantwoord(state.huidig, ONBEKEND);
    else if (ev.key === "Enter" && state.huidig in state.antwoorden && ev.target.tagName !== "BUTTON") volgende();
  });

  // Actiepunten: afvinken, wie en wanneer. Bewaren zonder opnieuw te tekenen, zodat je gewoon door kunt typen.
  document.addEventListener("input", (ev) => {
    const el = ev.target;
    if (el.id === "seal-reden") {
      state.sealReden = el.value;
      const knop = $('[data-actie="seal-bevestig"]');
      if (knop) knop.disabled = !el.value.trim();
      $("#seal-reden-hint").textContent = el.value.trim() ? "" : "Vul een verantwoording in om het niveau vast te leggen.";
    }
    if (el.dataset.tveld) {
      const p = state.toets[Number(el.dataset.ti)], k = el.dataset.tveld;
      if (el.value === "" || (el.type === "radio" && !el.checked)) delete p[k]; else p[k] = D.toets.velden[k].soort === "score" ? Number(el.value) : el.value;
      bewaar();
      $("#toets-uitkomst").textContent = toetsSamenvatting();
      renderWizard();
    }
    if (el.dataset.veld) {
      (state.acties[el.dataset.bid] ||= {})[el.dataset.veld] = el.value;
      bewaar();
      // Het icoon van het actiepunt toont meteen de naam of de datum, zonder de regel opnieuw te tekenen.
      const toon = el.closest(".pop")?.querySelector(`[data-toon="${el.dataset.veld}"]`);
      if (toon) { toon.textContent = el.dataset.veld === "datum" ? datumKort(el.value) : el.value; toon.parentElement.classList.toggle("gezet", Boolean(el.value)); }
    }
  });
  document.addEventListener("change", (ev) => {
    const el = ev.target;
    if (!el.dataset.klaar) return;
    (state.acties[el.dataset.klaar] ||= {}).klaar = el.checked;
    el.closest(".actie").classList.toggle("klaar", el.checked);
    const lijst = el.closest(".actiepunten");
    const n = lijst.querySelectorAll("[data-klaar]").length, k = lijst.querySelectorAll("[data-klaar]:checked").length;
    lijst.querySelector(".voortgang").textContent = `${k} van ${n} afgerond`;
    bewaar();
  });

  // De toets zonder server: antwoorden zijn knoppen (radioknoppen). Nog eens klikken op het gekozen antwoord maakt het
  // veld weer leeg.
  document.addEventListener("click", (ev) => {
    const r = ev.target;
    if (r.tagName !== "INPUT" || r.type !== "radio" || !r.dataset.tveld) return;
    const was = Boolean(r.dataset.aan);
    document.querySelectorAll(`input[name="${r.name}"]`).forEach((x) => { delete x.dataset.aan; });
    if (!was) { r.dataset.aan = "1"; return; }
    r.checked = false;
    r.dispatchEvent(new Event("input", { bubbles: true }));
  });
  // Afdrukken: de ingeklapte redenen (niet nodig, nog uitzoeken) moeten op papier staan.
  window.addEventListener?.("beforeprint", () => document.querySelectorAll("details.rij").forEach((d) => { d.open = true; }));

  // Je antwoorden onder de vraag blijven open of dicht zoals je ze liet.
  document.addEventListener("toggle", (ev) => { if (ev.target.id === "antw-lijst") state.lijstOpen = ev.target.open; }, true);

  // ---------------------------------------------------------------- alle bronnen (bronnen.yaml)
  const ROL = {
    passages: ["passages", "levert passages aan de bibliotheek; elk gedekt door een bouwsteen of met reden buiten soevereiniteit"],
    regels: ["regels", "bepaalt hoe het model beslist (SEAL, een vraag, een toets)"],
    via: ["via", "komt binnen via een andere bron"],
    casus: ["casus", "gebruikt als testcasus, alleen als voorgestelde antwoorden"],
    niet: ["niet verwerkt", "niet te verwerken: zie de reden"],
  };
  function renderBronnen() {
    const rijen = Object.entries(D.register).sort((a, b) => (a[1].rol.includes("niet") - b[1].rol.includes("niet")) || bronNaam(a[0]).localeCompare(bronNaam(b[0])));
    const niet = rijen.filter(([, r]) => r.rol.includes("niet")).length;
    $("#bronnenlijst").innerHTML = `
      <p class="lead">${rijen.length} bronnen uit <code>data/sources.yaml</code>; ${rijen.length - niet} verwerkt, ${niet} niet te verwerken (met reden). Een test faalt als er een bron bij komt zonder dat hier staat wat ermee gebeurt.</p>
      <table class="bronnen"><thead><tr><th>Bron</th><th>Hoe</th><th>Passages</th><th>In bouwstenen</th></tr></thead><tbody>
      ${rijen.map(([id, r]) => `<tr class="${r.rol.includes("niet") ? "niet" : ""}">
        <td>${bronNaam(id)}</td>
        <td>${r.rol.map((x) => `<span class="b rol-${x}" tabindex="0" data-tip="${esc(ROL[x][1])}">${esc(ROL[x][0])}</span>`).join(" ")}
          <div class="small">${esc(r.hoe)}${r.via.length ? ` <span class="muted">Via: ${r.via.map(bronNaam).join(", ")}.</span>` : ""}</div>
          ${r.afwijking ? `<div class="small afwijking"><b>Afwijking:</b> ${esc(r.afwijking)}</div>` : ""}</td>
        <td class="num">${r.passages ? `${r.soevereiniteit} <span class="muted">van ${r.passages}</span>` : "–"}</td>
        <td class="small">${r.bouwstenen.length ? r.bouwstenen.map((b) => esc(D.bouwstenen[b].titel)).join("; ") : "–"}</td></tr>`).join("")}
      </tbody></table>
      <p class="muted small">Passages: hoeveel passages van die bron soevereiniteit raken, van het totaal. De rest staat met reden buiten dit advies (soevereiniteit.yaml).</p>`;
  }

  // Hoe de classificatietoets (kritikaliteit en BIV) doorwerkt in het SEAL-niveau en het advies. De tabellen komen
  // rechtstreeks uit toets-naar-vragen.yaml en seal-afleiding.yaml: wie een regel aanpast, ziet dat hier terug.
  function renderKeten() {
    const T = D.toets, SA = D.seal_afleiding;
    const als = (voorwaarden, label, waarde) => Object.entries(voorwaarden).map(([k, w]) => `${esc(label(k))}: <b>${esc(waarde(k, w))}</b>`).join(" en ");
    const toetsRijen = Object.entries(T.regels).flatMap(([q, rs]) => rs.map((x, i) =>
      `<tr>${i ? "" : `<th rowspan="${rs.length}">${esc(D.vragen[q].kort)}</th>`}<td>${als(x.als, (k) => T.velden[k].label, (k, w) => [].concat(w).join(" of "))}</td><td><b>${esc(antwoordTekst(q, x.dan))}</b></td></tr>`));
    const uitToets = new Set(Object.keys(T.regels));
    const knopRijen = Object.values(SA.stelknoppen).flatMap((kn) => kn.standen.map((x, i) =>
      `<tr>${i ? "" : `<th rowspan="${kn.standen.length}">${esc(kn.titel)}</th>`}<td>${Object.entries(x.als).map(([k, w]) => `${esc(labelVan(k))}: <b>${esc(D.vragen[k] ? antwoordTekst(k, w) : w === true ? "ja" : w === false ? "nee" : String(w))}</b>${uitToets.has(k) ? ` <span class="b">voorstel uit de toets</span>` : ""}`).join(" en ")}</td><td class="num"><b>${x.stand}</b></td></tr>`));
    const stap = (n, titel, tekst, bestand) => `<li><span class="kn">${n}</span><b>${titel}</b><span>${tekst}</span><code>${bestand}</code></li>`;
    $("#keten").innerHTML = `
      <p class="lead">Er is geen regel die van de toets rechtstreeks naar een SEAL-niveau springt, en dat is bewust: de classificatietoets zegt zelf dat het SEAL-niveau niet automatisch uit de BIV-score volgt. De toets werkt in drie stappen door. Elke stap is een tabel in een eigen bestand, en na elke stap bevestigt een mens.</p>
      <ol class="keten">
        ${stap(1, "Toets per proces", "Kritikaliteit en BIV: kritiek, kern of ondersteunend; B en I van 1 tot 5; V openbaar, vertrouwelijk of geheim.", "data/toets.yaml")}
        ${stap(2, "Voorstel bij de vragen", `De uitslag stelt een antwoord voor bij ${uitToets.size} vragen. Bij meerdere processen telt per vraag het zwaarste. Jij bevestigt of wijzigt.`, "toets-naar-vragen.yaml")}
        ${stap(3, "Voorstel voor het SEAL-niveau", `De antwoorden zetten ${Object.keys(SA.stelknoppen).length} stelknoppen van de SVB op een stand van 1 tot 4. Daaruit volgt een profiel en een SEAL-niveau. Jij legt het vast.`, "seal-afleiding.yaml")}
        ${stap(4, "Advies", "Per bouwsteen beslist een beslistabel of de tekst erin komt en in welke variant, op basis van de antwoorden en het SEAL-niveau.", "bouwstenen.yaml")}
      </ol>
      <details class="regels" open><summary><b>Stap 2: van toets naar antwoorden</b> <span class="muted">(${toetsRijen.length} regels)</span></summary>
        <p class="small muted">Per vraag geldt de eerste regel die klopt. Klopt er geen, dan komt er geen voorstel en beantwoord je de vraag zelf.</p>
        <div class="tabelrol"><table class="tabel regels"><thead><tr><th>Vraag</th><th>Als de toets zegt</th><th>Dan is het voorstel</th></tr></thead><tbody>${toetsRijen.join("")}</tbody></table></div></details>
      <details class="regels"><summary><b>Stap 3: van antwoorden naar een SEAL-voorstel</b> <span class="muted">(${knopRijen.length} regels)</span></summary>
        <p class="small muted">Per stelknop geldt de hoogste stand waarvan de regel klopt; anders stand 1. Bij de vragen met het label "voorstel uit de toets" komt het antwoord als voorstel uit stap 2. Daarna: één stelknop op stand 4 geeft ${esc(SA.profielen.C.seal)}; één op stand 3, of ${SA.samenloop} of meer op stand 2, geeft ${esc(SA.profielen.B.seal)}; anders ${esc(SA.profielen.A.seal)}.</p>
        <div class="tabelrol"><table class="tabel regels"><thead><tr><th>Stelknop (SVB)</th><th>Als het antwoord is</th><th>Stand</th></tr></thead><tbody>${knopRijen.join("")}</tbody></table></div></details>
      <h4>Wat de toets nu niet doet</h4>
      <ul>
        <li><b>De I-score (integriteit) wordt nergens gebruikt.</b> Geen regel kijkt ernaar. Hij staat wel in het profiel van het proces.</li>
        <li><b>V "vertrouwelijk" of "geheim" geeft geen voorstel.</b> Alleen V "openbaar" en de losse vragen V3 en V5 doen dat. Of iets gerubriceerd is, vraagt de tool altijd aan jou.</li>
        <li><b>Twee van de zes stelknoppen komen niet uit de toets.</b> Afhankelijkheid van de leverancier en exit hangen aan vragen over de dienst en de markt; die beantwoord je zelf.</li>
        <li><b>Neem je de BIV over uit GEMMA</b>, dan zijn de losse vragen daarover niet beantwoord (B3, en V3 en V5 als GEMMA ook de vertrouwelijkheid geeft): er komt dan geen voorstel voor burgerimpact en persoonsgegevens. Geeft GEMMA geen vertrouwelijkheid, dan beantwoord je die vragen wel. De omrekening van de schaal van GEMMA (1 tot 3) staat in <code>gemma-biv.yaml</code>.</li>
      </ul>
      <h4>Een regel aanpassen</h4>
      <p>De regels zijn gewone tekst in YAML: <code>{als: {b: [4, 5]}, dan: hoog, waarom: "..."}</code>. Wil je bijvoorbeeld dat een hoge I-score meetelt, dan voeg je in <code>toets-naar-vragen.yaml</code> een veld en een regel toe. Daarna draai je <code>python ui/build.py</code> en de tests; die controleren dat elke regel naar een bestaande vraag en een geldig antwoord wijst, en dat Python en de pagina hetzelfde uitrekenen. De tabellen hierboven veranderen mee. Welke stand bij welk antwoord hoort, is een keuze van het team en nog niet beoordeeld door een inkoper of CISO.</p>`;
  }

  // Zoeken op "Zo werkt het": markeer de treffers, klap dichte onderdelen open en toon in de bronnentabel alleen de
  // rijen met een treffer. De plaatjes zelf zijn niet doorzoekbaar; hun bijschrift wel.
  const zoek = { treffers: [], i: -1 };
  function zoekHoe(term) {
    const blad = $("#v-hoe"), t = term.trim().toLowerCase();
    blad.querySelectorAll("mark.treffer").forEach((m) => m.replaceWith(document.createTextNode(m.textContent)));
    blad.normalize();
    const actief = t.length >= 2;
    blad.querySelectorAll("table.bronnen tbody tr").forEach((tr) => { tr.hidden = actief && !tr.textContent.toLowerCase().includes(t); });
    zoek.treffers = []; zoek.i = -1;
    if (!actief) { $("#hoe-treffers").textContent = ""; return; }
    const loper = document.createTreeWalker(blad, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest(".zoekbalk, .inhoud, #hoe-terug, [hidden]") || !n.nodeValue.toLowerCase().includes(t) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const knopen = [];
    while (loper.nextNode()) knopen.push(loper.currentNode);
    for (const knoop of knopen) {
      const stukken = document.createDocumentFragment(), tekst = knoop.nodeValue, laag = tekst.toLowerCase();
      let van = 0;
      for (let op = laag.indexOf(t); op >= 0; op = laag.indexOf(t, van)) {
        stukken.append(tekst.slice(van, op));
        const m = document.createElement("mark");
        m.className = "treffer";
        m.textContent = tekst.slice(op, op + t.length);
        stukken.append(m);
        zoek.treffers.push(m);
        van = op + t.length;
      }
      stukken.append(tekst.slice(van));
      knoop.replaceWith(stukken);
    }
    zoek.treffers.forEach((m) => { const d = m.closest("details"); if (d) d.open = true; });
    volgendeTreffer();
  }
  function volgendeTreffer() {
    const n = zoek.treffers.length;
    if (zoek.treffers[zoek.i]) zoek.treffers[zoek.i].classList.remove("hier");
    zoek.i = n ? (zoek.i + 1) % n : -1;
    $("#hoe-treffers").textContent = n ? `${zoek.i + 1} van ${meervoud(n, "treffer", "treffers")}` : "Niets gevonden";
    if (!n) return;
    zoek.treffers[zoek.i].classList.add("hier");
    zoek.treffers[zoek.i].scrollIntoView({ block: "center" });
  }
  $("#hoe-zoek").addEventListener("input", (ev) => zoekHoe(ev.target.value));
  $("#hoe-zoekbalk").addEventListener("submit", (ev) => { ev.preventDefault(); volgendeTreffer(); });

  // Wat omgeving.js nodig heeft om een sessie van de server in deze pagina te zetten. Geen inhoud, geen beslisregels.
  window.Pilot = {
    D, state, ga, merk, zonderNieuweStap, toast, bewaardMelding, procesInzichtHTML, renderVraag, beantwoord, openVragen, extraActies, kbiv, kaderHTML, profielReden, antwoordTekst, metBegrippen, verantwoording, antwoordenHTML, aantalAntwoorden, dossierTekst, pveTekst, legSealVast, herzieSeal, sealStapHTML, bepaaldDoor, renderWizard, voortgang, uitgangspunten,
    laad(d) {
      Object.assign(state, { startStap: 0, sealNee: false, bereikt: 0, laatste: "start", documenten: [], archiefOpen: null, seal: null, sealPerProces: null, sealBron: null, sealReden: "", sealVoorstel: null, casus: null, toets: [], antwoorden: {}, bevestigd: {}, acties: {}, huidig: null, effect: null, wijziging: null, sealKeuze: null, sealHerzien: false, tab: null, sel: {} }, d);
      if (state.casus && !CASUS[state.casus]) state.casus = null;
    },
  };

  // De wizardbalk staat vast bovenaan; wat eronder vast staat (zoekbalk, kantlijn, inhoudsopgave) begint onder de balk.
  // Zijn hoogte hangt af van de schermbreedte, dus meten we hem in plaats van een vast getal.
  const meetKop = () => document.documentElement.style.setProperty("--kop", `${$("#wizard").offsetHeight || 0}px`);
  if (window.ResizeObserver) new ResizeObserver(meetKop).observe($("#wizard"));
  renderBronnen();
  renderKeten();
  renderUitleg();
  herstel();
  const vanAdres = plekUitAdres(); // lezen vóór ga("start"), want dat zet het adres op het begin
  ga("start");
  if (vanAdres && (vanAdres.view !== "start" || vanAdres.stap) && window.location.protocol === "file:") naarPlek(vanAdres, 0);
})();
