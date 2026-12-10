// De omgeving per organisatie. Werkt alleen onder de server (python server/app.py); open je index.html los, dan
// doet dit bestand niets en bewaart de pagina in de browser, zoals voorheen.
//
// Wat hier staat: inloggen (demo: kies organisatie en persoon), het overzicht van sessies, de instellingen van de
// organisatie (mensen en rollen), vragen toewijzen aan een rol, vragen voor jouw rol, het onderdeel Processen van de
// wizard (zoeken, toevoegen en toetsen op één scherm) en het logboek. Het archief en de wizardbalk staan in app.js. Hier staat geen beslisregel: het advies komt uit engine.js,
// de toets wordt op de server berekend (tooling/inkooptafel/toets.py) en de koppeling staat in toets-naar-vragen.yaml.
//
// Indeling: hulpjes · wat app.js aan ons vraagt · bewaren · de zijbalk · schermen · gebeurtenissen · start.
(function () {
  "use strict";
  const P = window.Pilot;
  if (!P || location.protocol === "file:") return;
  const D = P.D;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const ic = (naam) => `<svg class="ic" aria-hidden="true"><use href="#i-${naam}"/></svg>`;
  // Een avatar met de eerste letters: van een persoon, of van een organisatie zonder "Gemeente" ervoor.
  const letters = (naam) => { const w = String(naam).replace(/^(gemeente|provincie|waterschap)\s+/i, "").split(/\s+/).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || "?").slice(0, 2)).toUpperCase(); };
  const avatar = (naam, soort = "") => `<span class="avatar ${soort}" aria-hidden="true">${esc(letters(naam))}</span>`;
  const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
  const moment = (t) => (t ? new Date(t).toLocaleString("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

  // sessie: de laatst van de server gelezen sessie. bekend: wat de server van ons weet, om alleen wijzigingen te sturen.
  const O = { ik: null, orgs: [], rollen: [], casussen: [], heeftRegister: false, sessie: null, lijst: [], scherm: "inlog", org: null,
    bekend: { antwoorden: {}, stand: "" }, timer: null, wachtrij: Promise.resolve(), toets: null, open: null, logboek: [],
    inst: null, tab: "k", zoek: "", vondst: null, zoekt: false, lijstOpen: false, actief: -1, nieuw: false, melding: null, uit: new Set() };

  async function api(pad, body) {
    const r = await fetch(pad, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    const d = await r.json().catch(() => ({ fout: "Onleesbaar antwoord van de server." }));
    if (!r.ok) throw new Error(d.fout || `Fout ${r.status}`);
    return d;
  }
  const probeer = (f) => Promise.resolve().then(f).catch((e) => P.toast(e.message));
  const rolNaam = (id) => (O.rollen.find((r) => r.id === id) || { naam: id }).naam;
  const opties = (q) => (D.vragen[q].type === "keuze" ? Object.entries(D.vragen[q].opties) : [[true, "Ja"], [false, "Nee"]]);
  const standVan = (s) => ({ seal: s.seal || null, sealPerProces: s.sealPerProces || null, sealBron: s.sealBron || null, sealReden: s.sealReden || "", sealVoorstel: s.sealVoorstel || null, casus: s.casus || null, documenten: s.documenten || [], acties: s.acties || {} });
  const waarden = (s) => Object.fromEntries(Object.entries(s.antwoorden).map(([q, a]) => [q, a.waarde]));
  // Een toegewezen vraag zonder antwoord telt in de pagina als onbekend, zodat je door kunt. Dat is geen antwoord: het
  // gaat niet naar de server en komt niet in het logboek. De pagina toont "ligt bij [rol]".
  const metOpen = (s) => ({ ...Object.fromEntries(Object.keys(s.ligt_bij).map((q) => [q, "onbekend"])), ...waarden(s) });

  // Neem een sessie van de server over als de laatst bekende stand.
  function neem(s) {
    O.sessie = s;
    O.bekend = { antwoorden: metOpen(s), stand: JSON.stringify(standVan(s.stand)) };
    // De uitslag per getoetst proces: daarmee stelt app.js antwoorden voor (toets-naar-vragen.yaml, via engine.js).
    P.state.toets = s.toets;
    balk();
  }
  function inPagina(s) {
    const st = standVan(s.stand);
    const bevestigd = Object.fromEntries(Object.entries(s.antwoorden).filter(([, a]) => a.voorstel).map(([q, a]) => [q, a.voorstel]));
    P.laad({ ...st, sealBron: st.sealBron || (st.seal ? "vooraf" : null), antwoorden: metOpen(s), bevestigd, toets: s.toets });
  }

  // ---------------------------------------------------------------- wat app.js aan ons vraagt (window.Omgeving)
  const haken = {
    // Zonder open sessie is er niets te beantwoorden: dan blijf je in het overzicht. "Zo werkt het" mag altijd.
    magNaar: (view) => view === "omgeving" || view === "hoe" || (view === "archief" && Boolean(O.ik)) || Boolean(O.sessie),
    render,
    bewaar,
    balk,
    // Het archief: alleen de aanbestedingen van de eigen organisatie.
    eigenCasus: (id) => O.casussen.includes(id),
    orgNaam: () => (O.ik ? O.ik.org_naam : ""),
    // Voor de wizardbalk (app.js): is er een open sessie, welk scherm van de omgeving staat er, en hoe ver zijn de toetsen.
    // Een proces telt als getoetst wanneer K, B, I en V alle vier bepaald zijn.
    heeftSessie: () => Boolean(O.sessie),
    scherm: () => O.scherm,
    procesStand: () => ({ n: O.sessie ? O.sessie.processen.length : 0, getoetst: O.sessie ? O.sessie.processen.filter((p) => !p.open.length).length : 0 }),
    // Het onderdeel Processen van de wizard.
    processen: () => probeer(() => toon(O.sessie ? "processen" : "sessies")),
    thuis: () => probeer(() => (O.ik ? toon("sessies") : P.ga("omgeving"))),
    // Terug en vooruit in de browser (app.js): welke sessie en welk scherm hier bij de plek horen.
    plek: () => ({ sessie: O.sessie ? O.sessie.id : null, scherm: P.state.view === "omgeving" ? O.scherm : null }),
    // Zet de sessie en het scherm van een plek terug. true: app.js toont verder zelf het scherm (start, vragen, advies).
    async naarPlek(p) {
      const o = p.omg || {};
      if (!O.ik) { P.ga("omgeving"); return false; }
      try {
        if (o.sessie && (!O.sessie || O.sessie.id !== o.sessie)) {
          await stuur();
          const s = await api(`/api/sessie?id=${o.sessie}`);
          neem(s);
          inPagina(s);
          O.open = null; O.nieuw = false; O.melding = null; O.uit.clear(); sluitZoek();
        }
        if (p.view !== "omgeving") return true;
        await toon(o.scherm || "sessies");
      } catch {
        P.toast("Die plek is er niet meer, of je hebt er geen toegang meer toe");
        await toon("sessies");
      }
      return false;
    },
    // Het soort organisatie volgt uit de omgeving. Voorstellen uit de toets doet app.js zelf, met state.toets.
    voorstel: (q) => { const v = O.sessie && O.sessie.voorstellen[q]; return v && v.omgeving ? v : null; },
    // Onder de antwoordknoppen: bij wie ligt deze vraag, en toewijzen.
    bijVraag(q) {
      const s = O.sessie;
      if (!s) return "";
      const t = s.toewijzingen[q], a = s.antwoorden[q];
      const wie = D.vragen[q].wie;
      const gegeven = a && a.waarde !== "onbekend" ? `<span class="muted">Beantwoord door ${esc(a.door)} (${esc(a.rol)}), ${esc(moment(a.op))}.</span> ` : "";
      if (!s.mag_alles) return `<p class="omg-toewijzen small">${gegeven}</p>`;
      return `<p class="omg-toewijzen small">${gegeven}${t
        ? `<b>Toegewezen aan ${esc(t.rol_naam)}.</b> Jij kunt door; het antwoord komt hier vanzelf te staan. <button class="link" data-omg="intrekken" data-a="${q}">Trek in</button>`
        : `Ligt dit bij een collega? Wijs toe aan ${rolKnoppen("toewijzen", q, wie)}`}</p>`;
    },
    // In "Je antwoorden en bronnen": wie het antwoord gaf.
    wie(q) {
      const a = O.sessie && O.sessie.antwoorden[q];
      // Een antwoord van zojuist is nog onderweg naar de server: dat is van jou.
      if (O.sessie && O.sessie.ligt_bij[q]) return "";
      if (!a || a.waarde !== P.state.antwoorden[q]) return O.sessie ? ` <span class="muted small">(${esc(O.ik.naam)}, ${esc(O.ik.rol_naam)}, zojuist)</span>` : "";
      return ` <span class="muted small">(${esc(a.door)}, ${esc(a.rol)}, ${esc(moment(a.op))})</span>`;
    },
    // Bij een open punt in het advies: bij welke rol het ligt.
    ligtBij(q) {
      const rol = haken.ligtBijNaam(q);
      return rol ? ` <span class="b open">ligt bij ${esc(rol)}</span>` : "";
    },
    // De rol waar een toegewezen vraag nog op wacht; leeg als de vraag is afgehandeld of niet is toegewezen.
    ligtBijNaam: (q) => (O.sessie && O.sessie.ligt_bij[q]) || "",
    // Leeg als je mag wijzigen; anders de melding waarom niet.
    magWijzigen: () => (!O.sessie || O.sessie.mag_alles ? "" : `Alleen ${O.sessie.door} kan dit wijzigen; jouw vragen staan onder "Vragen voor mij".`),
  };

  // Een vraag toewijzen met één klik: elke rol is een knop. De rol die de vraag meestal beantwoordt, staat voorop en
  // is gemarkeerd.
  const rolKnoppen = (actie, a, voorkeur) => `<span class="rolknoppen">${O.rollen.filter((r) => r.id !== O.ik.rol)
    .sort((x, y) => (y.id === voorkeur) - (x.id === voorkeur))
    .map((r) => `<button class="optieknop ${r.id === voorkeur ? "voorkeur" : ""}" data-omg="${actie}" data-a="${a}" data-b="${r.id}" ${r.id === voorkeur ? 'data-tip="Beantwoordt deze vraag meestal"' : ""}>${esc(r.naam)}</button>`).join("")}</span>`;

  // ---------------------------------------------------------------- bewaren: alleen wat veranderde, per antwoord
  // app.js roept dit na elke wijziging aan. Alleen de verantwoordelijke bewaart de hele sessie; een ander beantwoordt
  // zijn eigen vragen via "Vragen voor mij". Even wachten bundelt het typen in een tekstveld tot één wijziging.
  function bewaar() {
    if (!O.sessie) return;
    // Niet stil stoppen: wie alleen mag inzien, hoort dat zijn wijziging niet wordt bewaard.
    if (!O.sessie.mag_alles) return P.toast(haken.magWijzigen());
    clearTimeout(O.timer);
    O.timer = setTimeout(stuur, 400);
  }
  function stuur() {
    clearTimeout(O.timer);
    const s = O.sessie, st = P.state;
    if (!s || !s.mag_alles) return O.wachtrij;
    const body = { id: s.id };
    const antwoorden = Object.fromEntries(Object.entries(st.antwoorden).filter(([q, v]) => !(q in O.bekend.antwoorden) || O.bekend.antwoorden[q] !== v));
    const wissen = Object.keys(O.bekend.antwoorden).filter((q) => !(q in st.antwoorden));
    const stand = JSON.stringify(standVan(st));
    if (Object.keys(antwoorden).length) {
      body.antwoorden = antwoorden;
      // Bij welke antwoorden was het voorstel in beeld en is het gekozen? (app.js houdt dat bij.)
      const bevestigd = Object.fromEntries(Object.keys(antwoorden).filter((q) => st.bevestigd[q]).map((q) => [q, st.bevestigd[q]]));
      if (Object.keys(bevestigd).length) body.bevestigd = bevestigd;
    }
    if (wissen.length) body.wissen = wissen;
    if (stand !== O.bekend.stand) body.stand = JSON.parse(stand);
    if (Object.keys(body).length === 1) return O.wachtrij;
    Object.assign(O.bekend.antwoorden, antwoorden);
    wissen.forEach((q) => delete O.bekend.antwoorden[q]);
    O.bekend.stand = stand;
    O.wachtrij = O.wachtrij.then(() => api("/api/sessie/bewaar", body)).then((nieuw) => { if (O.sessie && O.sessie.id === nieuw.id) { O.sessie = nieuw; balk(); } P.bewaardMelding("klaar"); })
      .catch((e) => { P.bewaardMelding("fout"); P.toast(`Niet opgeslagen: ${e.message}`); });
    return O.wachtrij;
  }

  // Haal de sessie opnieuw op: een collega kan intussen een toegewezen vraag hebben beantwoord.
  async function ververs() {
    if (!O.sessie) return;
    await stuur();
    const s = await api(`/api/sessie?id=${O.sessie.id}`);
    const anders = JSON.stringify(metOpen(s)) !== JSON.stringify(O.bekend.antwoorden);
    const voor = new Set(P.openVragen());
    neem(s);
    if (anders && s.mag_alles) {
      Object.assign(P.state.antwoorden, metOpen(s));
      // Een collega beantwoordde een toegewezen vraag, en daardoor zijn er nieuwe vragen: zeg het, zodat je weet waarom
      // er weer iets openstaat. Bij de vraag kun je hem toewijzen; de rol die hem meestal beantwoordt, staat voorop.
      const nieuw = P.openVragen().filter((x) => !voor.has(x));
      if (nieuw.length) P.toast(`Een collega antwoordde; daardoor ${nieuw.length === 1 ? "is er 1 nieuwe vraag" : `zijn er ${nieuw.length} nieuwe vragen`}: ${nieuw.map((x) => D.vragen[x].kort).join(", ")}.`, 6000);
      if (P.state.view !== "omgeving") P.ga(P.state.view);
    }
    if (P.state.view === "omgeving") render();
  }

  // ---------------------------------------------------------------- de zijbalk en de kruimel: waar je bent
  const SCHERM = { sessies: "Sessies", organisatie: "Organisatie", processen: "Processen", mijn: "Vragen voor mij", logboek: "Logboek", inlog: "Inloggen" };
  const VIEW = { start: "Uitgangspunten", vragen: "Vragen", advies: "Advies", archief: "Archief", hoe: "Uitleg" };
  function balk() {
    const s = O.sessie, view = P.state.view;
    const knop = (scherm, icoon, tekst, n) => `<button class="${view === "omgeving" && O.scherm === scherm ? "on" : ""}" ${view === "omgeving" && O.scherm === scherm ? 'aria-current="page"' : ""} data-omg="scherm" data-a="${scherm}">${ic(icoon)}<span>${tekst}</span>${n ? `<span class="tel">${n}</span>` : ""}</button>`;
    document.body.classList.toggle("geen-sessie", !s);
    document.body.classList.toggle("alleen-inzien", Boolean(s && !s.mag_alles));
    $("#demo-banner").hidden = Boolean(O.ik);
    $("#zb-demo").hidden = !O.ik;
    document.body.classList.toggle("ingelogd", Boolean(O.ik));
    if (!O.ik) {
      $("#zb-org").innerHTML = "";
      $("#zb-werkruimte").innerHTML = $("#zb-sessie").innerHTML = $("#zb-gebruiker").innerHTML = "";
      $("#kruimel").hidden = true;
      P.renderWizard();
      return;
    }
    $("#zb-org").innerHTML = `<button class="zb-kaart" data-omg="scherm" data-a="organisatie" data-tip="Instellingen van de organisatie">${avatar(O.ik.org_naam, "org")}<span><b>${esc(O.ik.org_naam)}</b><small>Instellingen en mensen</small></span></button>`;
    $("#zb-werkruimte").innerHTML = `<p class="zb-groep">Werkruimte</p>${knop("sessies", "thuis", "Sessies")}<button class="${view === "archief" ? "on" : ""}" ${view === "archief" ? 'aria-current="page"' : ""} data-archief="">${ic("archief")}<span>Archief</span>${O.casussen.length ? `<span class="tel">${O.casussen.length}</span>` : ""}</button>${knop("organisatie", "instellingen", "Organisatie")}`;
    $("#zb-sessietitel").textContent = s ? s.titel : "";
    $("#zb-sessietitel").title = s ? s.titel : "";
    $("#zb-sessie").innerHTML = s ? `${s.voor_mij.length || !s.mag_alles ? knop("mijn", "mijn", "Vragen voor mij", s.voor_mij.length) : ""}${knop("logboek", "logboek", "Logboek")}` : "";
    $("#zb-gebruiker").innerHTML = `<div class="zb-kaart">${avatar(O.ik.naam)}<span><b>${esc(O.ik.naam)}</b><small>${esc(O.ik.rol_naam)}${O.ik.email ? ` · ${esc(O.ik.email)}` : ""}</small></span>
      <button class="icoon" data-omg="uitlog" data-tip="Wissel van persoon" aria-label="Wissel van persoon">${ic("wissel")}</button></div>`;
    const hier = view === "omgeving" ? SCHERM[O.scherm] : VIEW[view];
    const kruimels = [`<button class="link" data-omg="scherm" data-a="sessies">${esc(O.ik.org_naam)}</button>`,
      ...(s ? [`<span>${esc(s.titel)}</span>`] : []), `<b>${esc(hier || "")}</b>`];
    $("#kruimel").hidden = false;
    $("#kruimel").innerHTML = `<span class="pad">${kruimels.join('<span class="sep" aria-hidden="true">/</span>')}</span>
      ${s && !s.mag_alles ? `<span class="b open">alleen inzien; verantwoordelijke is ${esc(s.door)}</span>` : ""}`;
    // De wizardbalk telt de getoetste processen mee: bijwerken als de sessie verandert.
    P.renderWizard();
  }

  // ---------------------------------------------------------------- schermen
  function render() {
    const el = $("#v-omgeving");
    el.innerHTML = ({ inlog, sessies, organisatie, mijn, processen, logboek })[O.scherm]();
    tekenLijst();
    toonStap();
  }

  function inlog() {
    const org = O.orgs.find((o) => o.id === O.org);
    return `<h2>Voor welke organisatie werk je?</h2>
      <p class="lead">Elke organisatie heeft een eigen omgeving met eigen sessies. <span class="muted">Dit is een demo: je kiest een rol met een verzonnen persoon, zonder wachtwoord.</span></p>
      <div class="lijstkeuze">${O.orgs.map((o) => `<button class="${o.id === O.org ? "on" : ""}" data-omg="org" data-a="${o.id}" aria-pressed="${o.id === O.org}">${avatar(o.naam, "org")}${esc(o.naam)}</button>`).join("")}</div>
      ${org ? `<h3 class="stap">Welke rol heb je bij ${esc(org.naam)}?</h3>
        <div class="lijstkeuze">${org.gebruikers.map((g) => `<button data-omg="inlog" data-a="${g.id}">${avatar(g.naam)}${esc(g.rol_naam)}<span>${esc(g.naam)}</span></button>`).join("")}</div>` : ""}`;
  }

  // Het startscherm van de organisatie: bovenaan een nieuwe sessie, daaronder de lopende.
  function sessies() {
    const rij = (s) => {
      const mijn = s.verantwoordelijke === O.ik.id;
      const wacht = [s.voor_mij && meervoud(s.voor_mij, "vraag", "vragen"), s.toetsen_voor_mij && meervoud(s.toetsen_voor_mij, "toets", "toetsen")].filter(Boolean);
      return `<li class="omg-sessierij"><div><b>${esc(s.titel)}</b>${wacht.length ? ` <span class="b open">${wacht.join(" en ")} voor jou</span>` : ""}
          <p class="small muted">${avatar(s.door, "mini")} ${esc(s.door)} (${esc(s.door_rol)}) · gewijzigd ${esc(moment(s.bijgewerkt))} · ${meervoud(s.antwoorden, "antwoord", "antwoorden")}${s.seal ? ` · ${esc(s.seal)}` : ""}</p></div>
        <div class="omg-voortgang" tabindex="0" data-tip="Beantwoorde vragen en het vastgelegde SEAL-niveau, van alles wat deze sessie vraagt"><span class="balk" aria-hidden="true"><i style="width:${s.voortgang}%"></i></span><span>${s.voortgang}%<span class="verborgen"> voltooid</span></span></div>
        <div class="omg-rijknoppen">${mijn ? `<button class="icoon" data-omg="sessie-opnieuw" data-a="${s.id}" data-tip="Begin opnieuw" aria-label="Begin opnieuw met ${esc(s.titel)}">${ic("opnieuw")}</button>
          <button class="icoon gevaar" data-omg="sessie-weg" data-a="${s.id}" data-tip="Verwijder" aria-label="Verwijder ${esc(s.titel)}">${ic("weg")}</button>` : ""}
          <button class="${mijn || wacht.length ? "primary" : "ghost"} klein" data-omg="open" data-a="${s.id}">${mijn ? "Ga verder" : wacht.length ? "Beantwoord" : "Bekijk"}</button></div></li>`;
    };
    return `<h2>Sessies</h2>
      <p class="lead">Een sessie is één aanbesteding. Wie hem start, is verantwoordelijk en kan vragen aan een andere rol toewijzen. Alles wordt bewaard; je kunt later verder en terugzien wie wat invulde.</p>
      <form class="kaart omg-nieuw" data-omg-form="nieuw"><h3>${ic("plus")} Nieuwe sessie</h3>
        <div class="omg-velden"><label>Naam van de aanbesteding <input type="text" name="titel" required maxlength="120" placeholder="Bijvoorbeeld: SaaS-applicatie voor de BAG"></label>
        <span class="muted small">Daarna loop je in stappen door de uitgangspunten, de processen en de vragen naar het advies.</span>
        <button class="primary">Start de sessie</button></div></form>
      <h3 class="omg-tussenkop">Lopende sessies <span class="muted">(${O.lijst.length})</span></h3>
      ${O.lijst.length ? `<ul class="kaart omg-sessies">${O.lijst.map(rij).join("")}</ul>` : `<p class="muted">Nog geen sessies in deze organisatie. Start er hierboven een.</p>`}`;
  }

  // Instellingen van de organisatie: gegevens, mensen met hun rol en e-mailadres, en wat er is gewijzigd.
  function organisatie() {
    const i = O.inst;
    const rolKeuze = (huidig) => i.rollen.map((r) => `<option value="${r.id}" ${r.id === huidig ? "selected" : ""}>${esc(r.naam)}</option>`).join("");
    const mens = (g) => `<form class="omg-mens" data-omg-form="gebruiker" data-a="${g.id}">${avatar(g.naam || "+")}
        <label><span class="verborgen">Naam</span><input type="text" name="naam" value="${esc(g.naam)}" required maxlength="80" placeholder="Naam"></label>
        <label><span class="verborgen">E-mailadres</span><input type="email" name="email" value="${esc(g.email)}" maxlength="200" placeholder="naam@organisatie.example"></label>
        <label><span class="verborgen">Rol</span><select name="rol">${rolKeuze(g.rol)}</select></label>
        <button class="ghost klein">${g.id ? "Bewaar" : "Voeg toe"}</button>${g.id === O.ik.id ? `<span class="b">jij</span>` : `<span></span>`}</form>`;
    const reg = i.verwerkingen;
    return `<h2>Organisatie</h2>
      <p class="lead">De instellingen van ${esc(i.naam)}: wie er meedoet en in welke rol. <span class="muted">Dit is een demo: iedereen in de organisatie mag dit wijzigen, de e-mailadressen zijn verzonnen en er wordt geen mail verstuurd.</span></p>
      <form class="kaart" data-omg-form="organisatie"><h3>Gegevens</h3>
        <div class="omg-velden"><label>Naam <input type="text" name="naam" value="${esc(i.naam)}" required maxlength="120"></label>
        <label>Soort organisatie<select name="organisatie">${Object.entries(D.vragen.organisatie.opties).map(([w, t]) => `<option value="${esc(w)}" ${w === i.organisatie ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
        <button class="ghost">Bewaar</button></div>
        <p class="small muted">Het soort organisatie is het voorstel bij de eerste vraag van elke sessie. Verwerkingsregister: ${reg ? `<a href="${esc(reg.url)}" target="_blank" rel="noopener">${esc(reg.soort === "publiosa" ? "registervanverwerkingen.nl" : "eigen open data")}</a>, gebruikt bij "Processen".` : "geen openbaar register gevonden."}</p></form>
      <section class="kaart"><h3>Mensen en rollen</h3>
        <p class="small muted">Geef iemand een rol. Een toegewezen vraag gaat naar iedereen met die rol.</p>
        <div class="omg-mensen">${i.gebruikers.map(mens).join("")}</div>
        <h4>Iemand toevoegen</h4><div class="omg-mensen">${mens({ id: "", naam: "", email: "", rol: "inkoop" })}</div></section>
      <section class="kaart"><h3>Rollen</h3>
        <dl class="omg-rollen">${i.rollen.map((r) => `<dt>${esc(r.naam)} <span class="muted">(${i.gebruikers.filter((g) => g.rol === r.id).length})</span></dt><dd>${esc(r.uitleg)}</dd>`).join("")}</dl></section>
      <section class="kaart"><h3>Wijzigingen</h3>
        ${i.logboek.length ? logTabel(i.logboek) : `<p class="muted small">Nog niets gewijzigd aan de instellingen.</p>`}</section>`;
  }

  // Een toegewezen rol ziet alleen zijn eigen vragen, niet de hele vragenreeks.
  function mijn() {
    const s = O.sessie;
    const qs = Object.keys(D.vragen).filter((q) => s.toewijzingen[q] && s.toewijzingen[q].rol === O.ik.rol);
    if (!qs.length) return `<h2>Vragen voor mij</h2><p class="muted">In deze sessie is geen vraag aan ${esc(O.ik.rol_naam)} toegewezen.</p>`;
    // Maakte je antwoord nieuwe vragen nodig, dan zie je welke en bij wie ze komen.
    const m = O.melding;
    const melding = m ? `<div class="vervolg" role="status"><b>Je antwoord bij "${esc(D.vragen[m.q].kort.toLowerCase())}" maakt ${meervoud(m.nieuw.length, "nieuwe vraag", "nieuwe vragen")} nodig.</b>
        ${m.nieuw.map((x) => esc(D.vragen[x].kort)).join(", ")}. ${m.nieuw.length === 1 ? "Die komt" : "Die komen"} bij ${esc(s.door)} (${esc(s.door_rol)}), die ${m.nieuw.length === 1 ? "hem" : "ze"} beantwoordt of aan een rol toewijst.
        ${m.nieuw.some((x) => D.vragen[x].wie === O.ik.rol) ? `Hoort er een bij jouw rol, dan staat hij hier zodra hij aan je is toegewezen.` : ""}</div>` : "";
    return `${melding}<h2>Vragen voor ${esc(O.ik.rol_naam)}</h2>
      <p class="lead">${esc(s.door)} (${esc(s.door_rol)}) vraagt jou deze ${meervoud(qs.length, "vraag", "vragen")} te beantwoorden voor "${esc(s.titel)}". Je antwoord wordt meteen bewaard.</p>
      <div class="omg-vragen">${qs.map((q) => {
        const d = D.vragen[q], a = s.antwoorden[q], v = s.voorstellen[q];
        const gekozen = a && a.waarde !== "onbekend" ? a.waarde : undefined;
        // "Weet ik niet" van de rol zelf is ook een antwoord: de vraag is dan afgehandeld en wordt een open punt.
        const weetNiet = Boolean(a && a.waarde === "onbekend" && !s.ligt_bij[q]);
        const gezien = new Set();
        return `<article class="qcard omg-vraag"><h3 class="qtext">${P.metBegrippen(d.vraag, gezien)}</h3>
          ${d.toelichting ? `<p class="muted small"><b>Waar vind je het antwoord?</b> ${P.metBegrippen(d.toelichting, gezien)}</p>` : ""}
          ${v ? `<p class="prefill">Voorstel uit ${esc(v.bron)}: <b>${esc(P.antwoordTekst(q, v.waarde, true))}</b> (${esc(v.herkomst)}). Kies het om te bevestigen.</p>` : ""}
          <div class="answers" role="group">${opties(q).map(([w, t], i) => `<button class="${gekozen === w ? "on" : ""}" data-omg="antwoord" data-a="${q}" data-b="${i}" aria-pressed="${gekozen === w}">${esc(t)}</button>`).join("")}</div>
          <button class="onb ${weetNiet ? "on" : ""}" data-omg="antwoord" data-a="${q}" data-b="onb" aria-pressed="${weetNiet}">Weet ik niet</button>
          <p class="small muted">${gekozen !== undefined || weetNiet ? `Beantwoord door ${esc(a.door)} (${esc(a.rol)}), ${esc(moment(a.op))}.${weetNiet ? " Het wordt een open punt in het advies." : ""}` : "Nog niet beantwoord."}</p>
          <details class="waarom"><summary>Waarom vragen we dit?</summary><p>${P.metBegrippen(d.waarom, gezien)}</p>
            <p class="small muted">"Weet ik niet" mag altijd. Wat ervan afhangt, wordt een open punt in het advies.</p></details></article>`;
      }).join("")}</div>`;
  }

  const BRON = { gemma: "GEMMA", verwerking: "verwerkingsregister", eigen: "zelf toegevoegd" };
  const DEEL = { K: "kritikaliteit", B: "beschikbaarheid", I: "integriteit", V: "vertrouwelijkheid" };
  const K_STAPPEN = ["ondersteunend", "kern", "kritiek"], V_STAPPEN = ["openbaar", "vertrouwelijk", "geheim"];
  const bivTekst = (b) => ["B", "I", "V"].filter((k) => b[k]).map((k) => `${k}${b[k]}`).join(" ");
  const opsomming = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} en ${xs[xs.length - 1]}` : xs[0] || "");
  const hoofd = (x) => { const t = String(x).replace(/-/g, " "); return t[0].toUpperCase() + t.slice(1); };
  // Een keuze uit toets.yaml in gewone taal.
  const KEUZE = { onbekend: "Weet ik niet", "weet-ik-niet": "Weet ik niet", "dag-deel": "Dagdeel" };
  const keuzeTekst = (w) => KEUZE[w] || hoofd(w);
  // De standaard-BIV van GEMMA op de schaal van de toets (gemma-biv.yaml). Wat GEMMA niet geeft, ontbreekt hier.
  function omgerekend(ref) {
    const g = O.toets.gemma_biv;
    return Object.fromEntries(["B", "I", "V"].map((k) => [k, g[k][ref[k]]]).filter(([, w]) => w && w !== "onbekend"));
  }
  const omTekst = (om) => [...["B", "I"].filter((k) => om[k]).map((k) => `${k}${om[k]}`), ...(om.V ? [om.V] : [])].join(" · ");
  // Welke van B, I en V uit GEMMA komen. Een profiel van vóór "uit_gemma" nam ze alle drie over.
  const uitGemma = (pr) => (pr && pr.biv_bron === "gemma" ? pr.uit_gemma || ["B", "I", "V"] : []);

  // De scores van een proces in één oogopslag: kritikaliteit, B, I en V als meters. Een meter is nooit alleen kleur:
  // de waarde staat er in woorden bij, met de vraag die hem bepaalde. Een lege meter is een score die nog open staat.
  function meter(titel, stappen, waarde, tekst, door) {
    const i = stappen.indexOf(waarde);
    return `<div class="meter ${i < 0 ? "leeg" : ""}"><span class="mtitel">${titel}</span>
      <span class="msegs" aria-hidden="true">${stappen.map((_, n) => `<i class="${i >= 0 && n <= i ? "aan" : ""}"></i>`).join("")}</span>
      <b>${esc(tekst)}</b>${door ? `<small>${esc(door)}</small>` : ""}</div>`;
  }
  function profielHTML(p) {
    const pr = p.profiel || {}, ref = p.extra.biv, T = O.toets;
    const schaal = (n) => (T.schaal.find((x) => x.score === n) || {}).label || "";
    const door = (xs) => (xs && xs.length ? `bepaald door ${xs.join(", ")}` : "");
    const k = pr.proceskritikaliteit, kBekend = K_STAPPEN.includes(k), vBekend = V_STAPPEN.includes(pr.V);
    // Waarom een score na de toets nog open staat, zeggen we alleen als iemand de toets heeft ingevuld.
    const kOpen = !p.op ? "" : k === "beoordeling-nodig" ? "kern of ondersteunend: oordeel van de proceseigenaar" : pr.proceskritikaliteit_reden;
    const gemma = uitGemma(pr), om = ref ? omgerekend(ref) : {};
    const anders = ref ? ["B", "I"].filter((x) => !gemma.includes(x) && pr[x] && om[x] && pr[x] !== om[x]).map((x) => `${x}${pr[x]} in jullie toets, ${x}${om[x]} volgens de standaard van GEMMA (${x}${ref[x]} op de schaal van GEMMA)`) : [];
    return `<div class="kbiv" role="group" aria-label="Scores van dit proces">
        ${meter("Kritikaliteit", K_STAPPEN, k, kBekend ? hoofd(k) : "Nog open", kBekend ? pr.proceskritikaliteit_reden : kOpen)}
        ${meter("Beschikbaarheid", [1, 2, 3, 4, 5], pr.B, pr.B ? `B${pr.B} · ${schaal(pr.B)}` : "Nog open", door(pr.B_bepaald_door))}
        ${meter("Integriteit", [1, 2, 3, 4, 5], pr.I, pr.I ? `I${pr.I} · ${schaal(pr.I)}` : "Nog open", door(pr.I_bepaald_door))}
        ${meter("Vertrouwelijkheid", V_STAPPEN, pr.V, vBekend ? hoofd(pr.V) : "Nog open", vBekend ? door(pr.V_bepaald_door) : p.op ? (pr.V_bepaald_door || []).join(", ") : "")}</div>
      ${gemma.length ? `<p class="small muted">${esc(hoofd(opsomming(gemma.map((x) => DEEL[x]))))} ${gemma.length > 1 ? "zijn" : "is"} overgenomen uit de standaard van GEMMA voor dit soort toepassing (${esc(bivTekst(ref))} op de schaal van GEMMA, omgerekend met gemma-biv.yaml).</p>` : ""}
      ${anders.length ? `<p class="small letop">Wijkt af van de standaard in GEMMA: ${esc(anders.join("; "))}. Dat mag: jullie toets gaat over jullie proces.</p>` : ""}`;
  }

  // ---------------------------------------------------------------- de toets: gewone vragen, één onderdeel per stap
  // De antwoorden van één vraag als knoppen naast elkaar: alles is in één blik te zien en kost één klik. Een
  // keuzelijst verstopt de antwoorden; bij hoogstens vijf korte antwoorden is dat niet nodig. Met soort "kaarten"
  // staat bij elk antwoord een regel uitleg. opties: [waarde, tekst (HTML), titel].
  function keuzes(naam, opties, huidig, soort, id) {
    return `<span class="keuzes ${soort}" role="radiogroup" aria-labelledby="${id}">${opties.map(([w, t, titel]) => {
      const aan = String(huidig ?? "") === String(w);
      return `<label class="keus"><input type="radio" name="${naam}" value="${esc(w)}"${titel ? ` aria-label="${esc(titel)}"` : ""} ${aan ? 'checked data-aan="1"' : ""}><span>${t}</span></label>`;
    }).join("")}</span>`;
  }
  function tvraag(naam, tekst, opties, huidig, { hint = "", kop = "", soort = "", als = "" } = {}) {
    const id = `tv-${naam.replace(".", "-")}`;
    return `<div class="tvraag ${soort.includes("kaarten") ? "breed" : ""}"${als ? ` data-als="${als}"` : ""}>
      <p class="tv-tekst" id="${id}">${kop ? `<span class="tv-kop">${esc(kop)}</span>` : ""}${esc(tekst)}${hint ? `<small>${esc(hint)}</small>` : ""}</p>
      ${keuzes(naam, opties, huidig, soort, id)}</div>`;
  }

  // Alle vragen staan in één formulier, zodat wisselen tussen de stappen niets wist. De stappen: eerst de
  // kritikaliteit (die geeft GEMMA nooit), dan de BIV. Heeft GEMMA een standaard-BIV, dan is die bij het toevoegen al
  // overgenomen en is de keuze: overnemen uit GEMMA (eerste keuze, staat aan) of zelf toetsen. Pas bij zelf toetsen
  // komen de vragen over B, I en V erbij. Wat GEMMA niet geeft (vaak de vertrouwelijkheid), vraagt de toets altijd.
  function toetsFormulier(p) {
    const T = O.toets, a = p.toets || {};
    const k = a.proceskritikaliteit || {}, b = a.beschikbaarheid || {}, i = a.integriteit || {}, v = a.vertrouwelijkheid || {};
    const jnw = [["ja", "Ja"], ["nee", "Nee"], ["weet-ik-niet", "Weet ik niet"]];
    const uit = (xs) => xs.map((x) => [x, esc(keuzeTekst(x))]);
    const ref = p.extra.biv, om = ref ? omgerekend(ref) : {};
    const gemma = Boolean(ref) && (p.toets ? a.biv_bron === "gemma" : true);
    const bij = (x) => (om[x] ? "zelf" : "altijd");
    const formeel = a.formeel_kritiek || (k.formeel_kritiek ? "ja" : "");
    const stap = (id, titel, wanneer, inhoud) => `<section class="tstap" data-stap="${id}" data-titel="${titel}" data-bij="${wanneer}">${inhoud}</section>`;
    const zelfV = ref && !om.V ? "GEMMA zegt voor dit soort toepassing niets over de vertrouwelijkheid: die bepaal je hier zelf. " : "";
    return `<form class="omg-toets" data-omg-form="toets" data-a="${p.id}">
      <p class="ts-kop"><b class="ts-titel"></b><span class="ts-n muted"></span></p>
      <div class="ts-balk" aria-hidden="true"><i></i></div>
      ${stap("k", "Kritikaliteit", "altijd", `
        ${tvraag("x.formeel_kritiek", "Is het proces formeel als kritiek aangewezen?", jnw, formeel, { hint: "Zo ja, dan is het proces kritiek en vervallen de volgende drie vragen." })}
        ${tvraag("k.gevolg_72u", "Hoe ernstig zijn de gevolgen als het proces 72 uur uitvalt?", uit(T.kritikaliteit.invoer.gevolg_72u), k.gevolg_72u, { als: "niet-formeel" })}
        ${tvraag("k.noodoplossing", "Is er een betrouwbare noodoplossing als het proces uitvalt?", uit(T.kritikaliteit.invoer.noodoplossing), k.noodoplossing, { als: "niet-formeel" })}
        ${tvraag("k.oordeel", "Hoe zwaar weegt het proces volgens de proceseigenaar?", T.kritikaliteit.waarden.map((w) => [w.id, `<b>${esc(keuzeTekst(w.id))}.</b> ${esc(w.when)}`]), k.oordeel,
          { als: "niet-formeel", soort: "kaarten", hint: "Kern of ondersteunend volgt niet uit een regel: het is een oordeel. Dit oordeel gaat voor op de twee vragen hierboven." })}
        ${tvraag("x.basisregistratie", "Gebruikt het proces gegevens uit een basis- of kernregistratie?", jnw, a.basisregistratie)}`)}
      ${ref ? stap("bron", "BIV", "altijd", `<div class="tvraag breed">
          <p class="tv-tekst" id="tv-bron">Welke BIV geldt voor dit proces?<small>GEMMA heeft voor dit soort toepassing een standaard. Begin daarmee; toets pas zelf als jullie proces afwijkt.</small></p>
          ${keuzes("x.biv_bron", [
            ["gemma", `<b>Overnemen uit GEMMA.</b> ${esc(omTekst(om))}, omgerekend uit ${esc(bivTekst(ref))} op de schaal van GEMMA (1 tot 3).${om.V ? "" : " De vertrouwelijkheid bepaal je zelf, in de volgende stap."}`],
            ["toets", `<b>Zelf toetsen.</b> Je beantwoordt de vragen over beschikbaarheid, integriteit en vertrouwelijkheid voor jullie proces. Dat geeft ook voorstellen voor burgerimpact en persoonsgegevens.`],
          ], gemma ? "gemma" : "toets", "kaarten vast", "tv-bron")}</div>
        <p class="small muted">De omrekening is een keuze van het team (gemma-biv.yaml). Een standaardwaarde kent jullie proces niet: het is een startpunt.</p>`) : ""}
      ${stap("b", "Beschikbaarheid", bij("B"), `<p class="ts-intro">${esc(T.beschikbaarheid.question)} Het strengste antwoord bepaalt de score; sla over wat niet speelt.</p>
        ${T.beschikbaarheid.questions.map((q) => tvraag(`b.${q.id}`, q.text, Object.entries(q.choices).map(([w, s]) => [w, esc(keuzeTekst(w)), `${keuzeTekst(w)} (score ${s})`]), b[q.id], { kop: q.topic })).join("")}`)}
      ${stap("i", "Integriteit", bij("I"), `<p class="ts-intro">${esc(T.integriteit.question)} Het zwaarste antwoord bepaalt de score; sla over wat niet speelt.</p>
        <p class="ts-schaal small muted">${T.schaal.map((s) => `<span><b>${s.score}</b> ${esc(s.label.toLowerCase())}</span>`).join("")}</p>
        ${T.integriteit.questions.map((q) => tvraag(`i.${q.id}`, q.text, T.schaal.map((s) => [s.score, s.score, `${s.score}: ${s.label}`]), i[q.id], { kop: q.topic, soort: "cijfers" })).join("")}`)}
      ${stap("v", "Vertrouwelijkheid", bij("V"), `<p class="ts-intro">${zelfV}Beantwoord wat je weet; uit de antwoorden volgt openbaar, vertrouwelijk of geheim.</p>
        ${T.vertrouwelijkheid.questions.map((q) => tvraag(`v.${q.id}`, q.text, uit(T.vertrouwelijkheid.answers), v[q.id], { kop: q.topic })).join("")}`)}
      <p class="nav"><span><button type="button" class="ghost" data-omg="toets-dicht">Annuleer</button></span>
        <span class="omg-rijknoppen"><button type="button" class="ghost" data-omg="toets-stap" data-a="-1">Vorige</button><button type="button" class="primary" data-omg="toets-stap" data-a="1">Volgende</button><button class="primary" data-bewaar>Bewaar de toets</button></span></p></form>`;
  }
  // Toon de gekozen stap, zonder het formulier opnieuw te tekenen (dan zou wat je invulde verdwijnen). Welke stappen
  // er zijn, hangt af van de antwoorden: zelf toetsen geeft de BIV-stappen erbij, "formeel kritiek" laat de rest van
  // de kritikaliteit vervallen.
  function toonStap(delta = 0) {
    const f = $(".omg-toets");
    if (!f) return;
    const bron = f.elements["x.biv_bron"];
    const zelf = !bron || bron.value === "toets";
    const formeel = f.elements["x.formeel_kritiek"].value === "ja";
    f.querySelectorAll('[data-als="niet-formeel"]').forEach((el) => { el.hidden = formeel; });
    const alle = [...f.querySelectorAll(".tstap")];
    const stappen = alle.filter((s) => zelf || s.dataset.bij === "altijd");
    let n = stappen.findIndex((s) => s.dataset.stap === O.tab);
    n = Math.min(stappen.length - 1, Math.max(0, (n < 0 ? 0 : n) + delta));
    O.tab = stappen[n].dataset.stap;
    alle.forEach((s) => { s.hidden = s !== stappen[n]; });
    $(".ts-titel", f).textContent = stappen[n].dataset.titel;
    $(".ts-n", f).textContent = `Stap ${n + 1} van ${stappen.length}`;
    $(".ts-balk i", f).style.width = `${((n + 1) / stappen.length) * 100}%`;
    // Eén knop om door te gaan: "Volgende" tot de laatste stap, daar "Bewaar de toets".
    f.querySelector('[data-omg=toets-stap][data-a="-1"]').disabled = n === 0;
    f.querySelector('[data-omg=toets-stap][data-a="1"]').hidden = n === stappen.length - 1;
    f.querySelector("[data-bewaar]").hidden = n !== stappen.length - 1;
    if (delta) f.closest(".pkaart").scrollIntoView({ block: "start", behavior: "smooth" });
  }

  // ---------------------------------------------------------------- het onderdeel Processen van de wizard
  // Eén scherm: bovenaan een breed zoekveld met ernaast "Nieuw proces", daaronder de gekozen processen, elk op één regel.
  // Wat je vindt, staat in een lijst aan het zoekveld, niet in de pagina; een klik voegt het proces toe. De server
  // zet GEMMA bovenaan (registers.zoek) en neemt bij het toevoegen de standaard-BIV van GEMMA meteen over. Wat van
  // K, B, I en V dan nog open staat (p.open), bepaal je met de toets. Een rol aan wie alleen een toets is
  // toegewezen, ziet de kaarten zonder zoekveld.
  function zoekbalk() {
    return `<div class="pzoek">
      <form class="pzoek-veld" data-omg-form="zoek" role="search">${ic("zoek")}
        <input type="search" id="pzoek" name="zoek" value="${esc(O.zoek)}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="pzoek-lijst" aria-autocomplete="list"
          aria-label="Zoek een proces of een soort toepassing" placeholder="Zoek een proces of een soort toepassing, bijvoorbeeld BAG, zaaksysteem of belastingen">
        <div class="pzoek-lijst" id="pzoek-lijst" role="listbox" aria-label="Gevonden processen" hidden></div></form>
      <button class="ghost" data-omg="nieuw-open">${ic("plus")} Nieuw proces</button></div>
      ${O.nieuw ? `<form class="kaart pnieuw" data-omg-form="eigen"><label for="pnieuw-naam">Hoe heet het nieuwe proces?</label>
        <span class="rij"><input type="text" id="pnieuw-naam" name="naam" required maxlength="200" value="${esc(O.zoek)}" placeholder="Bijvoorbeeld: Vergunningverlening evenementen">
          <button class="primary">Voeg toe</button><button type="button" class="ghost" data-omg="nieuw-dicht">Annuleer</button></span>
        <p class="small muted">Een eigen proces staat in geen register en heeft dus nog geen scores: die bepaal je met de toets.</p></form>` : ""}`;
  }

  // De lijst aan het zoekveld. Die tekenen we los van de pagina, zodat het zoekveld de cursor houdt terwijl je typt.
  function tekenLijst() {
    const lijst = $("#pzoek-lijst"), veld = $("#pzoek");
    if (!lijst) return;
    const Z = O.vondst;
    const toon = O.lijstOpen && Boolean(Z) && O.zoek.length >= 2;
    lijst.hidden = !toon;
    veld.setAttribute("aria-expanded", String(toon));
    veld.removeAttribute("aria-activedescendant");
    if (!toon) return;
    const gekozen = new Set(O.sessie.processen.map((p) => `${p.bron}|${p.verwijzing}`));
    const rij = (r, n) => {
      const al = gekozen.has(`${r.bron}|${r.verwijzing}`);
      const om = r.biv ? omTekst(omgerekend(r.biv)) : "";
      const waar = r.bron !== "gemma" ? r.uitleg || "verwerking" : r.soort === "toepassing" ? "soort toepassing" : `${r.soort} bij ${r.component}`;
      return `<button type="button" tabindex="-1" class="pz-item ${n === O.actief ? "actief" : ""}" id="pz-${n}" role="option" aria-selected="${n === O.actief}" data-omg="kies" data-a="${n}" ${al ? "disabled" : ""}>
        <span class="pz-naam"><b>${esc(r.naam)}</b><span class="muted">${esc(waar)}</span></span>
        <span class="pz-meta">${al ? `<span class="b nagelezen">toegevoegd</span>` : om ? `<span class="b">BIV ${esc(om)}</span>` : `<span class="b kandidaat">nog geen scores</span>`}</span></button>`;
    };
    const groep = (bron, kop) => {
      const rijen = Z.resultaten.map((r, n) => [r, n]).filter(([r]) => r.bron === bron);
      return rijen.length ? `<p class="pz-kop" role="presentation">${kop}</p>${rijen.map(([r, n]) => rij(r, n)).join("")}` : "";
    };
    lijst.innerHTML = `${groep("gemma", "Uit GEMMA")}${groep("verwerking", `Uit het verwerkingsregister van ${esc(O.ik.org_naam)}`)}
      ${Z.resultaten.length ? "" : `<p class="pz-status muted">Niets gevonden met "${esc(O.zoek)}"${O.zoekt ? " in GEMMA" : ""}.</p>`}
      ${O.zoekt ? `<p class="pz-status muted small">We zoeken ook in het verwerkingsregister van ${esc(O.ik.org_naam)}…</p>` : ""}
      ${O.heeftRegister ? "" : `<p class="pz-status muted small">Van ${esc(O.ik.org_naam)} is geen openbaar verwerkingsregister gevonden; je ziet alleen GEMMA.</p>`}
      ${Z.meldingen.map((m) => `<p class="pz-status muted small">${esc(m)}</p>`).join("")}
      <button type="button" tabindex="-1" class="pz-item pz-nieuw" data-omg="nieuw-open">${ic("plus")}<span>Staat het er niet bij? Voeg "${esc(O.zoek)}" toe als nieuw proces</span></button>`;
    if (O.actief >= 0 && $(`#pz-${O.actief}`)) { veld.setAttribute("aria-activedescendant", `pz-${O.actief}`); $(`#pz-${O.actief}`).scrollIntoView({ block: "nearest" }); }
  }

  // Zoeken terwijl je typt. GEMMA staat lokaal bij de server en antwoordt meteen; het verwerkingsregister is een
  // externe bron en vragen we pas als je even stopt met typen (of op Enter drukt).
  let zoekTimer = null, registerTimer = null, zoekNr = 0;
  async function zoekNu(metRegister) {
    const tekst = O.zoek, nr = ++zoekNr;
    if (tekst.length < 2) { O.vondst = null; O.zoekt = false; return tekenLijst(); }
    const d = await api(`/api/zoek?zoek=${encodeURIComponent(tekst)}${metRegister ? "" : "&register=nee"}`).catch((e) => ({ resultaten: [], meldingen: [e.message] }));
    if (nr !== zoekNr) return;
    O.vondst = d;
    O.zoekt = O.heeftRegister && !metRegister;
    if (O.actief >= d.resultaten.length) O.actief = -1;
    tekenLijst();
  }
  function zoekTyp(tekst) {
    O.zoek = tekst.trim();
    O.lijstOpen = true;
    O.actief = -1;
    clearTimeout(zoekTimer);
    clearTimeout(registerTimer);
    zoekTimer = setTimeout(() => zoekNu(false), 150);
    if (O.heeftRegister && O.zoek.length >= 2) registerTimer = setTimeout(() => zoekNu(true), 800);
  }
  function sluitZoek(wis = true) {
    clearTimeout(zoekTimer);
    clearTimeout(registerTimer);
    zoekNr += 1;
    if (wis) { O.zoek = ""; O.vondst = null; O.zoekt = false; }
    O.lijstOpen = false;
    O.actief = -1;
  }
  // Pijltjes lopen door de lijst, Enter kiest, Escape sluit. Zonder gekozen rij zoekt Enter in beide registers.
  function zoekToets(ev) {
    if (ev.target.id !== "pzoek") return;
    const n = O.vondst ? O.vondst.resultaten.length : 0;
    if ((ev.key === "ArrowDown" || ev.key === "ArrowUp") && n) {
      ev.preventDefault();
      const d = ev.key === "ArrowDown" ? 1 : -1;
      O.actief = O.lijstOpen && O.actief >= 0 ? (O.actief + d + n) % n : d > 0 ? 0 : n - 1;
      O.lijstOpen = true;
      tekenLijst();
    } else if (ev.key === "Enter" && O.lijstOpen && O.actief >= 0) {
      ev.preventDefault();
      probeer(() => ACTIES.kies(O.actief));
    } else if (ev.key === "Escape" && O.lijstOpen) {
      ev.preventDefault();
      O.lijstOpen = false;
      tekenLijst();
    } else if (ev.key === "Tab" && O.lijstOpen) {
      O.lijstOpen = false;
      tekenLijst();
    }
  }

  // De vier scores als kleine blokjes op één regel: de letter met de waarde. Een score die nog open staat is oker met
  // een vraagteken (nooit alleen kleur); de hele naam en waarde staan in de titel.
  function blokjes(p) {
    const pr = p.profiel || {}, T = O.toets;
    const kort = { ondersteunend: "onderst.", openbaar: "openb.", vertrouwelijk: "vertr." };
    const schaal = (n) => (T.schaal.find((x) => x.score === n) || {}).label || "";
    const woord = { K: K_STAPPEN.includes(pr.proceskritikaliteit) && pr.proceskritikaliteit, V: V_STAPPEN.includes(pr.V) && pr.V };
    return `<span class="scores">${["K", "B", "I", "V"].map((x) => {
      const cijfer = x === "B" || x === "I";
      const w = cijfer ? pr[x] : woord[x];
      const titel = `${hoofd(DEEL[x])}: ${!w ? "nog open" : cijfer ? `${x}${w} · ${schaal(w)}` : w}`;
      return `<span class="score ${cijfer ? "" : "woord"} ${w ? "" : "open"}" role="img" tabindex="0" aria-label="${esc(titel)}" data-tip="${esc(titel)}"><b>${x}</b>${w ? esc(kort[w] || w) : "?"}</span>`;
    }).join("")}</span>`;
  }

  // Een gekozen proces is één regel: naam, de vier scores, de toets, toewijzen en verwijderen. Een klik op de naam
  // klapt de kaart uit: dan zie je waar het proces vandaan komt en de scores als meters, met wat ze bepaalde.
  function procesKaart(p) {
    const s = O.sessie;
    const mag = s.mag_alles || p.rol === O.ik.rol;
    const open = p.open.length > 0, uit = O.uit.has(p.id), toetst = O.open === p.id;
    const rolKeuze = O.rollen.filter((r) => r.id !== O.ik.rol).map((r) => `<option value="${r.id}" ${r.id === "proceseigenaar" ? "selected" : ""}>${esc(r.naam)}</option>`).join("");
    const herkomst = p.bron !== "gemma" ? hoofd(BRON[p.bron]) : p.extra.component === p.naam ? "GEMMA, soort toepassing" : `GEMMA, bedrijfsfunctie bij ${p.extra.component || "een toepassing"}`;
    const rol = !s.mag_alles ? "" : `<details class="pop"><summary class="icoon klein ${p.rol ? "gezet" : ""}" data-tip="${esc(p.rol ? `De toets ligt bij ${rolNaam(p.rol)}` : "Wijs de toets toe aan een rol")}" aria-label="${esc(p.rol ? `De toets ligt bij ${rolNaam(p.rol)}` : `Wijs de toets van ${p.naam} toe aan een rol`)}">${ic("persoon")}<span>${p.rol ? esc(rolNaam(p.rol)) : ""}</span></summary>
        <div class="popvak">${p.rol ? `<p class="small">De toets ligt bij <b>${esc(rolNaam(p.rol))}</b>.</p><button class="ghost klein" data-omg="toets-rol" data-a="${p.id}" data-b="">Trek in</button>`
          : `<label>Wie doet de toets?<select id="omg-toetsrol-${p.id}">${rolKeuze}</select></label><button class="primary klein" data-omg="toets-rol" data-a="${p.id}">Wijs toe</button>`}</div></details>`;
    return `<article class="omg-kaart pkaart">
      <div class="pk-rij">
        <button class="pk-naam" data-omg="proces-klap" data-a="${p.id}" aria-expanded="${uit || toetst}" data-tip="${uit ? "Klap in" : "Bekijk de scores en de herkomst"}">${ic("pijl")}<b>${esc(p.naam)}</b><span class="muted">${esc(BRON[p.bron])}</span></button>
        ${blokjes(p)}
        <span class="pk-knoppen">${mag ? `<button class="${open ? "primary" : "ghost"} klein" data-omg="toets-open" data-a="${p.id}" ${toetst ? "disabled" : ""}>${open ? "Toets uitvoeren" : "Pas toets aan"}</button>`
            : `<span class="b ${open ? "open" : "nagelezen"}">${open ? "toets open" : "compleet"}</span>`}
          ${rol}
          ${s.mag_alles ? `<button class="icoon klein gevaar" data-omg="proces-weg" data-a="${p.id}" data-tip="Verwijder dit proces" aria-label="Verwijder ${esc(p.naam)}">${ic("weg")}</button>` : ""}</span></div>
      ${toetst ? toetsFormulier(p) : uit ? `<div class="pk-meer"><p class="small muted">${esc(herkomst)}${p.extra.uitleg ? ` · ${esc(p.extra.uitleg)}` : ""}${p.extra.url ? ` <a href="${esc(p.extra.url)}" target="_blank" rel="noopener">Bekijk in het register</a>` : ""}</p>
        ${profielHTML(p)}${p.op ? `<p class="small muted">Toets ingevuld ${esc(moment(p.op))}.</p>` : ""}</div>` : ""}</article>`;
  }

  function processen() {
    const s = O.sessie;
    const n = s.processen.length, open = s.processen.filter((p) => p.open.length).length;
    const kaarten = s.processen.map(procesKaart).join("");
    if (!s.mag_alles) return `<h2 class="qtext">Processen onder deze aanbesteding</h2>
      <p class="lead">${esc(s.door)} (${esc(s.door_rol)}) koos deze processen. Is een toets aan jouw rol toegewezen, dan doe je die hier.</p>
      ${n ? kaarten : `<p class="muted">Nog geen processen gekozen.</p>`}`;
    return `<p class="qnum">Processen</p>
      <h2 class="qtext">Welke processen ondersteunt de toepassing?</h2>
      <p class="lead">Zoek een proces en klik het aan: het komt hieronder te staan, met de scores die al bekend zijn. Wat nog open staat, bepaal je met de toets. De uitkomst wordt een voorstel bij de vragen. Optioneel: weet je het nog niet, ga dan door.</p>
      ${zoekbalk()}
      ${n ? `<h3 class="omg-tussenkop">Gekozen processen <span class="muted">(${n})</span></h3>${kaarten}`
        : `<p class="pleeg muted">Nog geen processen gekozen. Zoek hierboven, bijvoorbeeld op het soort toepassing dat je inkoopt, of voeg zelf een proces toe.</p>`}
      <div class="nav"><button class="ghost" data-omg="pvorige">Vorige</button>
        <span class="omg-rijknoppen">${open ? `<span class="muted small">bij ${meervoud(open, "proces", "processen")} staat de toets nog open</span>` : ""}
        <button class="primary" data-omg="pvolgende">${n ? "Volgende: de vragen" : "Sla over: naar de vragen"}</button></span></div>`;
  }

  const ACTIE_VRAAG = new Set(["antwoord gegeven", "antwoord gewijzigd", "antwoord gewist", "vraag toegewezen", "toewijzing ingetrokken"]);
  function logTabel(rijen) {
    const waarde = (r, w) => {
      if (w == null) return "";
      if (ACTIE_VRAAG.has(r.actie) && r.actie.startsWith("antwoord") && D.vragen[r.onderwerp]) return P.antwoordTekst(r.onderwerp, w);
      if (r.actie.includes("toegewezen") || r.actie.includes("ingetrokken")) return rolNaam(w);
      if (typeof w === "object") return Object.entries(w).filter(([, x]) => x != null).map(([k, x]) => `${k} ${k === "rol" ? rolNaam(x) : x}`).join(", ");
      return String(w);
    };
    return `<div class="tabelrol"><table class="tabel"><tr><th>Wanneer</th><th>Wie</th><th>Wat</th><th>Waarover</th><th>Was</th><th>Werd</th></tr>
      ${rijen.map((r) => `<tr><td>${esc(moment(r.tijd))}</td><td>${esc(r.gebruiker)} <span class="muted">(${esc(r.rol)})</span></td><td>${esc(r.actie)}</td>
        <td>${esc(ACTIE_VRAAG.has(r.actie) && D.vragen[r.onderwerp] ? D.vragen[r.onderwerp].kort : r.onderwerp)}</td><td>${esc(waarde(r, r.oud))}</td><td>${esc(waarde(r, r.nieuw))}</td></tr>`).join("")}</table></div>`;
  }
  function logboek() {
    return `<h2>Logboek</h2>
      <p class="lead">Wie wanneer wat wijzigde in "${esc(O.sessie.titel)}", nieuwste bovenaan. Het logboek wordt alleen aangevuld.</p>
      <div class="kaart">${logTabel(O.logboek)}</div>`;
  }

  // ---------------------------------------------------------------- navigatie binnen de omgeving
  async function toon(scherm) {
    if (scherm === "vragen") { await ververs(); return P.ga("vragen"); }
    if (scherm === "sessies") { await stuur(); O.sessie = null; O.lijst = await api("/api/sessies"); }
    if (scherm === "organisatie") { await stuur(); O.inst = await api("/api/organisatie"); }
    if (scherm === "logboek") { await stuur(); O.logboek = await api(`/api/logboek?id=${O.sessie.id}`); }
    if (scherm === "processen") { if (!O.toets) O.toets = await api("/api/toets"); await ververs(); }
    if (scherm === "mijn") await ververs();
    O.scherm = scherm;
    P.ga("omgeving");
  }

  async function open(id) {
    const s = await api(`/api/sessie?id=${id}`);
    neem(s);
    inPagina(s);
    O.open = null; O.nieuw = false; O.melding = null; O.uit.clear(); sluitZoek();
    if (s.mag_alles) return P.ga(Object.keys(s.antwoorden).length ? "vragen" : "start");
    if (s.voor_mij.length) return toon("mijn");
    if (s.processen.some((p) => p.rol === O.ik.rol && !p.op)) return toon("processen");
    P.ga("advies");
  }

  async function naInlog(d) {
    Object.assign(O, { ik: d.ik, rollen: d.rollen, casussen: d.casussen, heeftRegister: d.verwerkingsregister, sessie: null });
    await toon("sessies");
  }

  // Na een wijziging in de instellingen kunnen je eigen naam, rol of de naam van de organisatie anders zijn.
  async function naWijziging(melding) {
    const d = await api("/api/ik");
    Object.assign(O, { ik: d.ik, rollen: d.rollen });
    P.toast(melding);
    balk();
    render();
  }

  // ---------------------------------------------------------------- gebeurtenissen
  const ACTIES = {
    org: (a) => { O.org = a; render(); },
    inlog: async (a) => naInlog(await api("/api/inlog", { gebruiker: a })),
    uitlog: async () => { await stuur(); const d = await api("/api/uitlog", {}); Object.assign(O, { ik: d.ik, sessie: null, scherm: "inlog" }); O.orgs = (await api("/api/ik")).organisaties; balk(); P.ga("omgeving"); },
    scherm: (a) => toon(a),
    "start-voorbeeld": async (a) => { const c = D.casussen.find((x) => x.id === a); const d = await api("/api/sessies", { titel: c.naam.slice(0, 120), casus: a }); await open(d.id); },
    "sessie-weg": async (a) => { if (confirm("Deze sessie verwijderen? Hij verdwijnt uit het overzicht.")) { O.lijst = await api("/api/sessie/verwijder", { id: +a }); P.toast("Sessie verwijderd"); render(); } },
    "sessie-opnieuw": async (a) => { if (confirm("Opnieuw beginnen? De antwoorden, de toewijzingen en het SEAL-niveau worden gewist. De processen met hun toets blijven.")) { O.lijst = await api("/api/sessie/opnieuw", { id: +a }); P.toast("Sessie is leeg: je kunt opnieuw beginnen"); render(); } },
    open: (a) => open(a),
    // Toewijzen: de vraag gaat naar de rol; voor jou telt hij voorlopig als "weet ik niet", zodat je door kunt.
    toewijzen: async (q, b) => {
      await stuur();
      neem(await api("/api/sessie/toewijzen", { id: O.sessie.id, vraag: q, rol: b }));
      P.toast(`Toegewezen aan ${O.sessie.toewijzingen[q].rol_naam}`);
      if (q in P.state.antwoorden) return P.renderVraag();
      P.beantwoord(q, "onbekend");
    },
    intrekken: async (q) => { await stuur(); neem(await api("/api/sessie/toewijzen", { id: O.sessie.id, vraag: q, rol: null })); if (!(q in O.sessie.antwoorden)) delete P.state.antwoorden[q]; P.renderVraag(); },
    // Een antwoord van een toegewezen rol kan nieuwe vragen nodig maken. Die gaan naar de verantwoordelijke; wie
    // antwoordde, ziet welke het zijn en bij wie ze liggen.
    antwoord: async (q, i) => {
      const voor = new Set(P.openVragen());
      neem(await api("/api/sessie/bewaar", { id: O.sessie.id, antwoorden: { [q]: i === "onb" ? "onbekend" : opties(q)[+i][0] } }));
      P.state.antwoorden = metOpen(O.sessie);
      const nieuw = P.openVragen().filter((x) => !voor.has(x));
      O.melding = nieuw.length ? { q, nieuw } : null;
      P.toast("Antwoord bewaard");
      render();
    },
    // Vorige en Volgende van het onderdeel Processen: naar het onderdeel ervoor of erna.
    pvorige: () => { P.state.startStap = 1; return P.ga("start"); },
    pvolgende: () => toon("vragen"),
    "toets-open": (a) => { O.open = +a; O.tab = "k"; render(); $(".omg-toets").closest(".pkaart").scrollIntoView({ block: "nearest", behavior: "smooth" }); },
    "toets-stap": (a) => toonStap(+a),
    "toets-dicht": () => { O.open = null; render(); },
    "proces-klap": (a) => { if (!O.uit.delete(+a)) O.uit.add(+a); render(); },
    "toets-rol": async (a, b) => { neem(await api("/api/proces/toewijzen", { id: O.sessie.id, proces: +a, rol: b === "" ? null : $(`#omg-toetsrol-${a}`).value })); render(); },
    "proces-weg": async (a) => {
      const p = O.sessie.processen.find((x) => x.id === +a);
      if (!confirm(`"${p.naam}" verwijderen?${p.op ? " De ingevulde toets verdwijnt mee." : ""}`)) return;
      neem(await api("/api/proces/verwijder", { id: O.sessie.id, proces: +a }));
      if (O.open === +a) O.open = null;
      P.toast(`${p.naam} verwijderd`);
      render();
    },
    // Een klik in de lijst aan het zoekveld voegt het proces toe. De server neemt de standaard-BIV van GEMMA meteen over.
    kies: async (n) => {
      const r = O.vondst && O.vondst.resultaten[+n];
      if (!r || O.sessie.processen.some((p) => p.bron === r.bron && p.verwijzing === r.verwijzing)) return;
      neem(await api("/api/proces", { id: O.sessie.id, bron: r.bron, verwijzing: r.verwijzing, naam: r.naam, component: r.component, uitleg: r.uitleg, url: r.url, biv: r.biv }));
      const p = O.sessie.processen[O.sessie.processen.length - 1];
      sluitZoek();
      render();
      P.toast(uitGemma(p.profiel).length ? `${r.naam} toegevoegd, met de BIV uit GEMMA` : `${r.naam} toegevoegd; de toets staat nog open`);
      $("#pzoek").focus();
    },
    "nieuw-open": () => { O.nieuw = true; sluitZoek(false); render(); $("#pnieuw-naam").select(); },
    "nieuw-dicht": () => { O.nieuw = false; render(); },
  };
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-omg]");
    if (!el) return;
    ev.preventDefault();
    probeer(() => ACTIES[el.dataset.omg](el.dataset.a, el.dataset.b));
  });

  // De toets zoals de server hem verwacht. Een vraag die verviel (verborgen) telt niet mee. "Formeel kritiek" bewaren
  // we zoals het is beantwoord (ja, nee, weet ik niet); de toets zelf rekent met ja of nee.
  function leesToets(form) {
    const uit = { proceskritikaliteit: {}, beschikbaarheid: {}, integriteit: {}, vertrouwelijkheid: {} };
    const deel = { k: "proceskritikaliteit", b: "beschikbaarheid", i: "integriteit", v: "vertrouwelijkheid" };
    for (const el of form.elements) {
      if (el.type !== "radio" || !el.checked || el.closest(".tvraag[hidden]")) continue;
      const [d, veld] = el.name.split(".");
      if (d !== "x") { uit[deel[d]][veld] = d === "i" ? +el.value : el.value; continue; }
      uit[veld] = el.value;
      if (veld === "formeel_kritiek" && el.value !== "weet-ik-niet") uit.proceskritikaliteit.formeel_kritiek = el.value === "ja";
    }
    return uit;
  }
  const FORMULIEREN = {
    organisatie: async (f) => { O.inst = await api("/api/organisatie", { naam: f.naam.value, organisatie: f.organisatie.value }); await naWijziging("Organisatie bewaard"); },
    gebruiker: async (f) => { O.inst = await api("/api/organisatie/gebruiker", { id: f.dataset.a || null, naam: f.naam.value, email: f.email.value, rol: f.rol.value }); await naWijziging(f.dataset.a ? "Bewaard" : "Toegevoegd"); },
    nieuw: async (f) => { const d = await api("/api/sessies", { titel: f.titel.value, casus: f.casus ? f.casus.value : "" }); await open(d.id); },
    // Enter in het zoekveld: meteen in beide registers zoeken, zonder te wachten tot je stopt met typen.
    zoek: (f) => { clearTimeout(zoekTimer); clearTimeout(registerTimer); O.zoek = f.zoek.value.trim(); O.lijstOpen = true; return zoekNu(true); },
    eigen: async (f) => {
      const naam = f.naam.value.trim();
      if (!naam) return;
      neem(await api("/api/proces", { id: O.sessie.id, bron: "eigen", naam }));
      O.nieuw = false;
      sluitZoek();
      P.toast(`${naam} toegevoegd; de toets staat nog open`);
      render();
    },
    toets: async (f) => { neem(await api("/api/proces/toets", { id: O.sessie.id, proces: +f.dataset.a, toets: leesToets(f) })); O.open = null; P.toast("Toets bewaard"); render(); },
  };
  document.addEventListener("submit", (ev) => {
    const naam = ev.target.dataset.omgForm;
    if (!naam) return;
    ev.preventDefault();
    probeer(() => FORMULIEREN[naam](ev.target));
  });

  // Een antwoord in de toets: een tweede klik op hetzelfde antwoord haalt het weer weg (behalve bij de keuze GEMMA of
  // zelf toetsen, die altijd een waarde heeft). Daarna kunnen er stappen of vragen bij komen of vervallen.
  document.addEventListener("click", (ev) => {
    const r = ev.target;
    if (!(r instanceof HTMLInputElement) || r.type !== "radio" || !r.closest(".omg-toets")) return;
    if (r.dataset.aan && !r.closest(".vast")) r.checked = false;
    const aan = r.checked;
    r.form.querySelectorAll(`[name="${r.name}"]`).forEach((x) => { delete x.dataset.aan; });
    if (aan) r.dataset.aan = "1";
    toonStap();
  });

  // Het zoekveld bij Processen: zoeken terwijl je typt, de lijst met het toetsenbord, en dicht bij een klik ernaast.
  document.addEventListener("input", (ev) => { if (ev.target.id === "pzoek") zoekTyp(ev.target.value); });
  document.addEventListener("focusin", (ev) => { if (ev.target.id === "pzoek" && O.vondst && !O.lijstOpen) { O.lijstOpen = true; tekenLijst(); } });
  document.addEventListener("keydown", zoekToets);
  document.addEventListener("pointerdown", (ev) => {
    if (O.lijstOpen && !ev.target.closest(".pzoek-veld")) { O.lijstOpen = false; tekenLijst(); }
    // Het vakje "wie doet de toets" sluit bij een klik ernaast.
    document.querySelectorAll(".pkaart details.pop[open]").forEach((d) => { if (!d.contains(ev.target)) d.open = false; });
  });

  // Kom je terug op het tabblad, dan kan een collega intussen iets hebben beantwoord.
  window.addEventListener("focus", () => { if (O.sessie && P.state.view !== "omgeving") probeer(ververs); });
  window.addEventListener("pagehide", () => { stuur(); });

  // ---------------------------------------------------------------- start: is er een server?
  // Het eerste scherm vervangt de plek van het laden, zodat de eerste keer "terug" niet op een leeg begin uitkomt.
  api("/api/ik").then((d) => P.zonderNieuweStap(async () => {
    window.Omgeving = haken;
    document.body.classList.add("met-omgeving");
    if (d.ik) return naInlog(d);
    O.orgs = d.organisaties;
    balk();
    P.ga("omgeving");
  })).catch(() => { /* geen server: de pagina werkt los, zoals voorheen */ });
})();
