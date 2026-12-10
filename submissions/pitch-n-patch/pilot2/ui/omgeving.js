// De omgeving per organisatie. Werkt alleen onder de server (python server/app.py); open je index.html los, dan
// doet dit bestand niets en bewaart de pagina in de browser, zoals voorheen.
//
// Wat hier staat: inloggen (demo: kies organisatie en persoon), het overzicht van sessies, de instellingen van de
// organisatie (mensen en rollen), vragen toewijzen aan een rol, vragen voor jouw rol, processen kiezen en toetsen, en
// het logboek. Hier staat geen beslisregel: het advies komt uit engine.js,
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
    gemma: null, verwerkingen: null, zoek: "", inst: null, tab: 0 };

  async function api(pad, body) {
    const r = await fetch(pad, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    const d = await r.json().catch(() => ({ fout: "Onleesbaar antwoord van de server." }));
    if (!r.ok) throw new Error(d.fout || `Fout ${r.status}`);
    return d;
  }
  const probeer = (f) => Promise.resolve().then(f).catch((e) => P.toast(e.message));
  // Een rol kiezen met één klik, in plaats van een keuzelijst plus een knop. De rol die de vraag meestal beantwoordt,
  // staat voorop en is gemarkeerd.
  const rolKnoppen = (actie, a, voorkeur) => `<span class="rolknoppen">${O.rollen.filter((r) => r.id !== O.ik.rol)
    .sort((x, y) => (y.id === voorkeur) - (x.id === voorkeur))
    .map((r) => `<button class="optieknop ${r.id === voorkeur ? "voorkeur" : ""}" data-omg="${actie}" data-a="${a}" data-b="${r.id}" ${r.id === voorkeur ? 'title="Beantwoordt deze vraag meestal"' : ""}>${esc(r.naam)}</button>`).join("")}</span>`;
  const rolNaam = (id) => (O.rollen.find((r) => r.id === id) || { naam: id }).naam;
  const opties = (q) => (D.vragen[q].type === "keuze" ? Object.entries(D.vragen[q].opties) : [[true, "Ja"], [false, "Nee"]]);
  const standVan = (s) => ({ seal: s.seal || null, sealPerProces: s.sealPerProces || null, sealBron: s.sealBron || null, sealReden: s.sealReden || "", sealVoorstel: s.sealVoorstel || null, casus: s.casus || null, acties: s.acties || {} });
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
    magNaar: (view) => view === "omgeving" || view === "hoe" || view === "hulp" || Boolean(O.sessie),
    render,
    bewaar,
    balk,
    // Voorbeelden: alleen die van de eigen organisatie.
    eigenCasus: (id) => O.casussen.includes(id),
    bijStart,
    thuis: () => probeer(() => (O.ik ? toon("sessies") : P.ga("omgeving"))),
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
  const SCHERM = { sessies: "Sessies", voorbeelden: "Voorbeelden", organisatie: "Organisatie", processen: "Processen", mijn: "Vragen voor mij", logboek: "Logboek", inlog: "Inloggen" };
  const VIEW = { start: "Uitgangspunt", vragen: "Vragen", advies: "Advies", hoe: "Zo werkt het", hulp: "Begrippen en hulp" };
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
      $("#zb-werkruimte").innerHTML = $("#zb-processen").innerHTML = $("#zb-sessie").innerHTML = $("#zb-gebruiker").innerHTML = "";
      $("#kruimel").hidden = true;
      return;
    }
    $("#zb-org").innerHTML = `<button class="zb-kaart" data-omg="scherm" data-a="organisatie" title="Instellingen van de organisatie">${avatar(O.ik.org_naam, "org")}<span><b>${esc(O.ik.org_naam)}</b><small>Instellingen en mensen</small></span></button>`;
    $("#zb-werkruimte").innerHTML = `<p class="zb-groep">Werkruimte</p>${knop("sessies", "thuis", "Sessies")}${knop("voorbeelden", "advies", "Voorbeelden", O.casussen.length)}${knop("organisatie", "instellingen", "Organisatie")}`;
    $("#zb-sessietitel").textContent = s ? s.titel : "";
    $("#zb-sessietitel").title = s ? s.titel : "";
    $("#zb-processen").innerHTML = s ? knop("processen", "processen", "Processen", s.processen.length) : "";
    $("#zb-sessie").innerHTML = s ? `${s.voor_mij.length || !s.mag_alles ? knop("mijn", "mijn", "Vragen voor mij", s.voor_mij.length) : ""}${knop("logboek", "logboek", "Logboek")}` : "";
    $("#zb-gebruiker").innerHTML = `<div class="zb-kaart">${avatar(O.ik.naam)}<span><b>${esc(O.ik.naam)}</b><small>${esc(O.ik.rol_naam)}${O.ik.email ? ` · ${esc(O.ik.email)}` : ""}</small></span>
      <button class="icoon" data-omg="uitlog" title="Wissel van persoon" aria-label="Wissel van persoon">${ic("wissel")}</button></div>`;
    const hier = view === "omgeving" ? SCHERM[O.scherm] : VIEW[view];
    const kruimels = [`<button class="link" data-omg="scherm" data-a="sessies">${esc(O.ik.org_naam)}</button>`,
      ...(s ? [`<span>${esc(s.titel)}</span>`] : []), `<b>${esc(hier || "")}</b>`];
    $("#kruimel").hidden = false;
    $("#kruimel").innerHTML = `<span class="pad">${kruimels.join('<span class="sep" aria-hidden="true">/</span>')}</span>
      ${s && !s.mag_alles ? `<span class="b open">alleen inzien; verantwoordelijke is ${esc(s.door)}</span>` : ""}`;
  }

  // ---------------------------------------------------------------- schermen
  function render() {
    const el = $("#v-omgeving");
    el.classList.toggle("smal", O.scherm === "mijn");
    el.innerHTML = ({ inlog, sessies, voorbeelden, organisatie, mijn, processen, logboek })[O.scherm]();
    toonStap();
  }

  function inlog() {
    const org = O.orgs.find((o) => o.id === O.org);
    return `<h2>Voor welke organisatie werk je?</h2>
      <p class="lead">Elke organisatie heeft een eigen omgeving met eigen sessies. <span class="muted">Dit is een demo: je kiest een verzonnen persoon, zonder wachtwoord.</span></p>
      <div class="lijstkeuze">${O.orgs.map((o) => `<button class="${o.id === O.org ? "on" : ""}" data-omg="org" data-a="${o.id}" aria-pressed="${o.id === O.org}">${avatar(o.naam, "org")}${esc(o.naam)}</button>`).join("")}</div>
      ${org ? `<h3 class="stap">Wie ben je bij ${esc(org.naam)}?</h3>
        <div class="lijstkeuze">${org.gebruikers.map((g) => `<button data-omg="inlog" data-a="${g.id}">${avatar(g.naam)}${esc(g.naam)}<span>${esc(g.rol_naam)}</span></button>`).join("")}</div>` : ""}`;
  }

  // Het startscherm van de organisatie: bovenaan een nieuwe sessie, daaronder de lopende.
  function sessies() {
    const rij = (s) => {
      const mijn = s.verantwoordelijke === O.ik.id;
      const wacht = [s.voor_mij && meervoud(s.voor_mij, "vraag", "vragen"), s.toetsen_voor_mij && meervoud(s.toetsen_voor_mij, "toets", "toetsen")].filter(Boolean);
      return `<li class="omg-sessierij"><div><b>${esc(s.titel)}</b>${wacht.length ? ` <span class="b open">${wacht.join(" en ")} voor jou</span>` : ""}
          <p class="small muted">${avatar(s.door, "mini")} ${esc(s.door)} (${esc(s.door_rol)}) · gewijzigd ${esc(moment(s.bijgewerkt))} · ${meervoud(s.antwoorden, "antwoord", "antwoorden")}${s.seal ? ` · ${esc(s.seal)}` : ""}</p></div>
        <div class="omg-voortgang" title="Beantwoorde vragen en het vastgelegde SEAL-niveau, van alles wat deze sessie vraagt"><span class="balk" aria-hidden="true"><i style="width:${s.voortgang}%"></i></span><span>${s.voortgang}%<span class="verborgen"> voltooid</span></span></div>
        <div class="omg-rijknoppen">${mijn ? `<button class="icoon" data-omg="sessie-opnieuw" data-a="${s.id}" title="Begin opnieuw" aria-label="Begin opnieuw met ${esc(s.titel)}">${ic("opnieuw")}</button>
          <button class="icoon gevaar" data-omg="sessie-weg" data-a="${s.id}" title="Verwijder" aria-label="Verwijder ${esc(s.titel)}">${ic("weg")}</button>` : ""}
          <button class="${mijn || wacht.length ? "primary" : "ghost"} klein" data-omg="open" data-a="${s.id}">${mijn ? "Ga verder" : wacht.length ? "Beantwoord" : "Bekijk"}</button></div></li>`;
    };
    const eigen = D.casussen.filter((c) => O.casussen.includes(c.id));
    return `<h2>Sessies</h2>
      <p class="lead">Een sessie is één aanbesteding. Wie hem start, is verantwoordelijk en kan vragen aan een andere rol toewijzen. Alles wordt bewaard; je kunt later verder en terugzien wie wat invulde.</p>
      <form class="kaart omg-nieuw" data-omg-form="nieuw"><h3>${ic("plus")} Nieuwe sessie</h3>
        <div class="omg-velden"><label>Naam van de aanbesteding <input type="text" name="titel" required maxlength="120" placeholder="Bijvoorbeeld: SaaS-applicatie voor de BAG"></label>
        ${eigen.length ? `<label>Voorbeeld van ${esc(O.ik.org_naam)} <span class="muted">(optioneel)</span>
          <select name="casus"><option value="">Geen voorbeeld</option>${eigen.map((c) => `<option value="${c.id}">${esc(c.naam)}</option>`).join("")}</select></label>` : `<span></span>`}
        <button class="primary">Start de sessie</button></div></form>
      <h3 class="omg-tussenkop">Lopende sessies <span class="muted">(${O.lijst.length})</span></h3>
      ${O.lijst.length ? `<ul class="kaart omg-sessies">${O.lijst.map(rij).join("")}</ul>` : `<p class="muted">Nog geen sessies in deze organisatie. Start er hierboven een.</p>`}`;
  }

  // De voorbeelden van de eigen organisatie: wat een voorbeeld voorstelt en waar dat vandaan komt.
  function voorbeelden() {
    const eigen = D.casussen.filter((c) => O.casussen.includes(c.id));
    return `<h2>Voorbeelden</h2>
      <p class="lead">Aanbestedingen van ${esc(O.ik.org_naam)} die als voorbeeld zijn uitgewerkt. Een voorbeeld stelt per vraag een antwoord voor, met de zin waar het vandaan komt. In de sessie bevestig of wijzig je elk antwoord.</p>
      ${eigen.length ? eigen.map((c) => `<article class="kaart"><h3>${esc(c.naam)}</h3>
        <p class="small muted">${c.seal ? `SEAL-niveau in het voorbeeld: ${esc(c.seal)}. ` : ""}${meervoud(Object.keys(c.antwoorden).length, "antwoord", "antwoorden")} voorgesteld.</p>
        <div class="tabelrol"><table class="tabel"><tr><th>Vraag</th><th>Voorgesteld antwoord</th><th>Waar het vandaan komt</th></tr>
          ${Object.entries(c.antwoorden).filter(([q]) => D.vragen[q]).map(([q, w]) => `<tr><td>${esc(D.vragen[q].kort)}</td><td><b>${esc(P.antwoordTekst(q, w))}</b></td><td class="muted">${esc((c.herkomst || {})[q] || "")}</td></tr>`).join("")}</table></div>
        <p class="omg-acties"><button class="primary klein" data-omg="start-voorbeeld" data-a="${c.id}">Start een sessie met dit voorbeeld</button></p></article>`).join("")
        : `<p class="kaart muted">Voor ${esc(O.ik.org_naam)} is nog geen voorbeeld uitgewerkt. Start een sessie zonder voorbeeld; je beantwoordt dan alle vragen zelf.</p>`}`;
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
    const m = O.melding;
    const melding = m ? `<div class="vervolg" role="status"><b>Je antwoord bij "${esc(D.vragen[m.q].kort.toLowerCase())}" maakt ${meervoud(m.nieuw.length, "nieuwe vraag", "nieuwe vragen")} nodig.</b>
        ${m.nieuw.map((x) => esc(D.vragen[x].kort)).join(", ")}. ${m.nieuw.length === 1 ? "Die komt" : "Die komen"} bij ${esc(s.door)} (${esc(s.door_rol)}), die ${m.nieuw.length === 1 ? "hem" : "ze"} beantwoordt of aan een rol toewijst.
        ${m.nieuw.some((x) => D.vragen[x].wie === O.ik.rol) ? `Hoort er een bij jouw rol, dan staat hij hier zodra hij aan je is toegewezen.` : ""}</div>` : "";
    return `${melding}<h2>Vragen voor ${esc(O.ik.rol_naam)}</h2>
      <p class="lead">${esc(s.door)} (${esc(s.door_rol)}) vraagt jou deze ${meervoud(qs.length, "vraag", "vragen")} te beantwoorden voor "${esc(s.titel)}". Je antwoord wordt meteen bewaard.</p>
      ${qs.map((q) => {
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
      }).join("")}`;
  }

  const BRON = { gemma: "GEMMA", verwerking: "verwerkingsregister", eigen: "zelf toegevoegd" };
  const bivTekst = (b) => ["B", "I", "V"].filter((k) => b[k]).map((k) => `${k}${b[k]}`).join(" ");

  // De uitkomst van de toets in één oogopslag: kritikaliteit, B, I en V als meters. Een meter is nooit alleen kleur:
  // de waarde staat er in woorden bij, met de vraag die hem bepaalde.
  function meter(titel, stappen, waarde, tekst, door) {
    const i = stappen.indexOf(waarde);
    return `<div class="meter ${i < 0 ? "leeg" : ""}"><span class="mtitel">${titel}</span>
      <span class="msegs" aria-hidden="true">${stappen.map((_, n) => `<i class="${i >= 0 && n <= i ? "aan" : ""}"></i>`).join("")}</span>
      <b>${esc(tekst)}</b>${door ? `<small>${esc(door)}</small>` : ""}</div>`;
  }
  function profielHTML(p) {
    const pr = p.profiel, ref = p.extra.biv, T = O.toets;
    if (!pr) return `<p class="muted">De toets is nog niet gedaan${p.rol ? `; hij ligt bij ${esc(rolNaam(p.rol))}` : ""}.</p>`;
    const schaal = (n) => (T.schaal.find((x) => x.score === n) || {}).label || "";
    const door = (xs) => (xs && xs.length ? `bepaald door ${xs.join(", ")}` : "");
    const k = pr.proceskritikaliteit;
    const uitGemma = pr.biv_bron === "gemma";
    const om = ref ? Object.fromEntries(["B", "I"].map((x) => [x, T.gemma_biv[x][ref[x]]])) : {};
    const anders = ref && !uitGemma ? ["B", "I"].filter((x) => pr[x] && om[x] && pr[x] !== om[x]).map((x) => `${x}${pr[x]} in jullie toets, ${x}${om[x]} volgens de standaard van GEMMA (${x}${ref[x]} op de schaal van GEMMA)`) : [];
    return `<div class="kbiv" role="group" aria-label="Uitkomst van de toets">
        ${meter("Kritikaliteit", ["ondersteunend", "kern", "kritiek"], k, k === "beoordeling-nodig" ? "Nog te beoordelen" : k[0].toUpperCase() + k.slice(1), k === "beoordeling-nodig" ? "kern of ondersteunend: oordeel van de proceseigenaar" : pr.proceskritikaliteit_reden)}
        ${meter("Beschikbaarheid", [1, 2, 3, 4, 5], pr.B, pr.B ? `B${pr.B} · ${schaal(pr.B)}` : "Nog niet gescoord", door(pr.B_bepaald_door))}
        ${meter("Integriteit", [1, 2, 3, 4, 5], pr.I, pr.I ? `I${pr.I} · ${schaal(pr.I)}` : "Nog niet gescoord", door(pr.I_bepaald_door))}
        ${meter("Vertrouwelijkheid", ["openbaar", "vertrouwelijk", "geheim"], pr.V, ["openbaar", "vertrouwelijk", "geheim"].includes(pr.V) ? pr.V[0].toUpperCase() + pr.V.slice(1) : "Nog niet bepaald", door(pr.V_bepaald_door))}</div>
      ${uitGemma ? `<p class="small muted">De BIV is overgenomen uit de standaard van GEMMA en omgerekend naar de schaal van de toets (gemma-biv.yaml). Alleen de kritikaliteit is voor jullie proces getoetst.</p>` : ""}
      ${anders.length ? `<p class="small letop">Wijkt af van de standaard in GEMMA: ${esc(anders.join("; "))}. Dat mag: jullie toets gaat over jullie proces.</p>` : ""}`;
  }

  // Klikbare opties in plaats van een keuzelijst: je ziet meteen wat er te kiezen valt. Een radiogroep, zodat het
  // formulier ze leest zoals een keuzelijst. Klik je de gekozen optie nog eens aan, dan is hij weer leeg (app.js).
  function keuzeveld(naam, keuzes, huidig) {
    return `<span class="opties" role="radiogroup">${keuzes.map(([w, t]) => `<label class="optie"><input type="radio" name="${naam}" value="${esc(w)}" ${String(huidig) === String(w) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</span>`;
  }


  // De toets in stappen: één onderdeel per scherm. Alle velden blijven in hetzelfde formulier staan, zodat wisselen
  // tussen de stappen niets wist. Met de BIV uit GEMMA vervallen de drie BIV-stappen.
  function toetsFormulier(p) {
    const T = O.toets, a = p.toets || {};
    const k = a.proceskritikaliteit || {}, b = a.beschikbaarheid || {}, i = a.integriteit || {}, v = a.vertrouwelijkheid || {};
    const zelf = (xs) => xs.map((x) => [x, x.replace(/-/g, " ")]);
    const schaal = T.schaal.map((s) => [s.score, `${s.score}: ${s.label}`]);
    const vraag = (q, veld) => `<div class="tveld"><span><b>${q.id}</b> ${esc(q.topic)}. ${esc(q.text)}</span>${veld}</div>`;
    // Met een standaard-BIV uit GEMMA is overnemen de snelle weg: die staat voorop en is gekozen, tot je zelf toetst.
    const ref = p.extra.biv, gemma = ref && (a.biv_bron === "gemma" || (!a.biv_bron && !p.profiel));
    const om = ref ? { B: T.gemma_biv.B[ref.B], I: T.gemma_biv.I[ref.I], V: T.gemma_biv.V[ref.V] } : null;
    const stappen = [...(ref ? [["bron", "BIV: GEMMA of zelf"]] : []), ["k", "Kritikaliteit"], ["b", "Beschikbaarheid"], ["i", "Integriteit"], ["v", "Vertrouwelijkheid"]];
    return `<form class="omg-toets" data-omg-form="toets" data-a="${p.id}" data-biv="${gemma ? "gemma" : "toets"}">
      <div class="tabs" role="tablist">${stappen.map(([id, titel], n) => `<button type="button" role="tab" data-omg="toets-tab" data-a="${n}" data-stap="${id}"><span class="n">${n + 1}</span> ${titel}</button>`).join("")}</div>
      ${ref ? `<fieldset data-stap="bron"><legend>Waar komt de BIV vandaan?</legend>
        <p class="small muted">Kies eerst de route. Met GEMMA ben je na de kritikaliteit klaar; zelf toetsen kost drie stappen meer.</p>
        <label class="vink"><input type="radio" name="x.biv_bron" value="gemma" ${gemma ? "checked" : ""}> <span><b>Overnemen uit GEMMA.</b> De standaard voor dit soort toepassing is ${esc(bivTekst(ref))} op de schaal van GEMMA (1 tot 3). Omgerekend naar de toets: B${om.B}, I${om.I}, vertrouwelijkheid ${esc(om.V)}. Je doet dan alleen de kritikaliteit.</span></label>
        <label class="vink"><input type="radio" name="x.biv_bron" value="toets" ${gemma ? "" : "checked"}> <span><b>Zelf toetsen.</b> Je beantwoordt de vragen over beschikbaarheid, integriteit en vertrouwelijkheid voor jullie proces. Dat geeft ook voorstellen voor burgerimpact en persoonsgegevens.</span></label>
        <p class="small muted">De omrekening is een keuze van het team (gemma-biv.yaml). Een standaardwaarde kent jullie proces niet: neem hem over als startpunt, en toets zelf als het proces afwijkt.</p></fieldset>` : ""}
      <fieldset data-stap="k"><legend>Hoe kritiek is dit proces?</legend>
        <label class="vink"><input type="checkbox" name="k.formeel_kritiek" ${k.formeel_kritiek ? "checked" : ""}> Formeel als kritiek aangewezen</label>
        <div class="tveld"><span>Gevolg als het proces 72 uur uitvalt</span>${keuzeveld("k.gevolg_72u", zelf(T.kritikaliteit.invoer.gevolg_72u), k.gevolg_72u)}</div>
        <div class="tveld"><span>Is er een betrouwbare noodoplossing?</span>${keuzeveld("k.noodoplossing", zelf(T.kritikaliteit.invoer.noodoplossing), k.noodoplossing)}</div>
        <div class="tveld"><span>Oordeel van de proceseigenaar <span class="muted">(kern of ondersteunend volgt niet uit een regel)</span></span>${keuzeveld("k.oordeel", T.kritikaliteit.waarden.map((w) => [w.id, `${w.label}: ${w.when}`]), k.oordeel, "nog geen oordeel")}</div>
        <div class="tveld"><span>Gebruikt het proces data uit basis- of kernregistraties? <span class="muted">(stap 2 van de toets)</span></span>${keuzeveld("x.basisregistratie", [["ja", "ja"], ["nee", "nee"], ["weet-ik-niet", "weet ik niet"]], a.basisregistratie)}</div></fieldset>
      <fieldset data-stap="b"><legend>Beschikbaarheid</legend><p class="small muted">${esc(T.beschikbaarheid.question)} ${esc(T.beschikbaarheid.note)} De hoogste score telt.</p>
        ${T.beschikbaarheid.questions.map((q) => vraag(q, keuzeveld(`b.${q.id}`, Object.entries(q.choices).map(([w, s]) => [w, `${w.replace(/-/g, " ")} (score ${s})`]), b[q.id]))).join("")}</fieldset>
      <fieldset data-stap="i"><legend>Integriteit</legend><p class="small muted">${esc(T.integriteit.question)} De hoogste score telt.</p>
        ${T.integriteit.questions.map((q) => vraag(q, keuzeveld(`i.${q.id}`, schaal, i[q.id]))).join("")}</fieldset>
      <fieldset data-stap="v"><legend>Vertrouwelijkheid</legend>
        ${T.vertrouwelijkheid.questions.map((q) => vraag(q, keuzeveld(`v.${q.id}`, T.vertrouwelijkheid.answers.map((x) => [x, x.replace(/-/g, " ")]), v[q.id]))).join("")}</fieldset>
      <p class="nav"><span><button type="button" class="ghost" data-omg="toets-dicht">Annuleer</button> <span class="omg-stapteller small muted"></span></span>
        <span class="omg-rijknoppen"><button type="button" class="ghost" data-omg="toets-stap" data-a="-1">Vorige</button><button type="button" class="primary" data-omg="toets-stap" data-a="1">Volgende</button><button class="primary" data-bewaar>Bewaar de toets</button></span></p></form>`;
  }
  // Toon de gekozen stap, zonder het formulier opnieuw te tekenen (dan zou wat je invulde verdwijnen).
  function toonStap(delta = 0) {
    const f = $(".omg-toets");
    if (!f) return;
    f.dataset.biv = (f.elements["x.biv_bron"] && f.elements["x.biv_bron"].value) || "toets";
    const tabs = [...f.querySelectorAll("[data-omg=toets-tab]")].filter((t) => f.dataset.biv !== "gemma" || !"biv".includes(t.dataset.stap));
    let n = tabs.findIndex((t) => +t.dataset.a === O.tab);
    n = Math.min(tabs.length - 1, Math.max(0, (n < 0 ? 0 : n) + delta));
    O.tab = +tabs[n].dataset.a;
    f.querySelectorAll("[data-omg=toets-tab]").forEach((t) => { t.classList.toggle("on", t === tabs[n]); t.setAttribute("aria-selected", String(t === tabs[n])); t.hidden = !tabs.includes(t); });
    f.querySelectorAll("fieldset").forEach((fs) => { fs.hidden = fs.dataset.stap !== tabs[n].dataset.stap; });
    f.querySelector('[data-omg=toets-stap][data-a="-1"]').disabled = n === 0;
    // Eén knop vooruit: "Volgende" tot de laatste stap, dan "Bewaar de toets".
    f.querySelector('[data-omg=toets-stap][data-a="1"]').hidden = n === tabs.length - 1;
    f.querySelector("[data-bewaar]").hidden = n !== tabs.length - 1;
    const st = f.querySelector(".omg-stapteller");
    if (st) st.textContent = `Stap ${n + 1} van ${tabs.length}`;
  }

  // Zoeken naar processen, in het verwerkingsregister en in GEMMA tegelijk. Staat op twee plekken: bij het
  // uitgangspunt (optioneel, vóór de vragen) en onder "Processen".
  function zoekblok() {
    const s = O.sessie;
    const gekozen = new Set(s.processen.map((p) => `${p.bron}|${p.verwijzing}`));
    const erbij = (soort, a, b) => `<button class="ghost klein" data-omg="${soort}-erbij" data-a="${a}" ${b == null ? "" : `data-b="${b}"`}>Voeg toe</button>`;
    const gekozenLabel = `<span class="b nagelezen">gekozen</span>`;
    // Eerst het verwerkingsregister van de eigen organisatie (dat gaat over jullie eigen werk), dan GEMMA.
    const verw = !O.heeftRegister ? `<p class="small muted">Van ${esc(O.ik.org_naam)} is geen openbaar verwerkingsregister gevonden; je ziet alleen GEMMA.</p>`
      : O.verwerkingen && `<h4>Uit het verwerkingsregister van ${esc(O.ik.org_naam)} <span class="muted">(${O.verwerkingen.resultaten.length})</span></h4>
        ${O.verwerkingen.melding ? `<p class="waarschuwing">${esc(O.verwerkingen.melding)}</p>` : !O.verwerkingen.resultaten.length ? `<p class="small muted">Geen verwerking gevonden met "${esc(O.zoek)}".</p>`
        : `<p class="small muted">Bron: ${esc(O.verwerkingen.bron)}.</p><ul class="omg-kies">${O.verwerkingen.resultaten.map((r, ri) => `<li>${gekozen.has(`verwerking|${r.id}`) ? gekozenLabel : erbij("verw", ri)}
          <span><b>${esc(r.naam)}</b>${r.uitleg ? ` <span class="muted">${esc(r.uitleg)}</span>` : ""}${r.url ? ` <a class="small" href="${esc(r.url)}" target="_blank" rel="noopener">bekijk</a>` : ""}</span></li>`).join("")}</ul>`}`;
    const gemma = O.gemma && `<h4>Uit GEMMA <span class="muted">(${O.gemma.resultaten.reduce((n, c) => n + c.processen.length, 0)} bij ${meervoud(O.gemma.resultaten.length, "soort toepassing", "soorten toepassing")})</span></h4>
      ${O.gemma.melding ? `<p class="waarschuwing">${esc(O.gemma.melding)}</p>` : !O.gemma.resultaten.length ? `<p class="small muted">Geen toepassing gevonden met "${esc(O.zoek)}".</p>`
      : O.gemma.resultaten.map((c, ci) => `<div class="omg-component"><b>${esc(c.naam)}</b> ${c.biv ? `<span class="b id">GEMMA ${esc(bivTekst(c.biv))}</span>` : ""}
          <p class="small muted">${esc(c.uitleg)}</p>
          ${c.processen.length ? `<ul class="omg-kies">${c.processen.map((pr, pi) => `<li>${gekozen.has(`gemma|${pr.id}`) ? gekozenLabel : erbij("gemma", ci, pi)}
              <span><b>${esc(pr.naam)}</b> <span class="muted">${esc(pr.soort)}${pr.onderdeel_van ? `, onderdeel van ${esc(pr.onderdeel_van)}` : ""}</span><br><span class="small muted">${esc(pr.uitleg)}</span></span></li>`).join("")}</ul>`
            : `<ul class="omg-kies"><li>${gekozen.has(`gemma|${c.id}`) ? gekozenLabel : erbij("gemma-toepassing", ci)}
              <span class="small muted">GEMMA koppelt hier geen bedrijfsfunctie aan. Voeg de toepassing zelf toe als proces${c.biv ? "; de standaard-BIV gaat mee" : ""}.</span></li></ul>`}</div>`).join("")}`;
    return `<form data-omg-form="zoek"><label>Zoek het proces of het soort toepassing <span class="muted">We zoeken tegelijk in het verwerkingsregister van je organisatie en in GEMMA.</span>
          <span class="rij"><input type="search" name="zoek" value="${esc(O.zoek)}" placeholder="Bijvoorbeeld: BAG, zaaksysteem, belastingen"><button class="ghost">Zoek</button></span></label></form>
        ${O.gemma || O.verwerkingen ? `${verw || ""}${gemma || ""}` : !O.heeftRegister ? verw : ""}
        <form data-omg-form="eigen"><label>Staat het proces in geen register? Voeg het zelf toe
          <span class="rij"><input type="text" name="naam" maxlength="200" placeholder="Naam van het proces"><button class="ghost">Voeg toe</button></span></label></form>`;
  }

  // Bij het uitgangspunt: welke processen ondersteunt de toepassing? Optioneel. Wat je hier kiest, staat daarna
  // onder "Processen"; daar doe je de toets.
  function bijStart() {
    const el = $("#start-processen"), s = O.sessie;
    el.hidden = !(s && s.mag_alles);
    if (el.hidden) return;
    if (s.processen.length || O.gemma || O.verwerkingen) el.open = true;
    $("#start-processen-inhoud").innerHTML = `<p class="muted small">Een toepassing ondersteunt een of meer processen. Wijs je ze hier aan, dan kun je per proces de toets op kritikaliteit en BIV doen; de uitkomst wordt een voorstel bij de vragen. Je kunt dit ook overslaan of later doen.</p>
      ${s.processen.length ? `<ul class="omg-gekozen">${s.processen.map((p) => `<li><b>${esc(p.naam)}</b> <span class="b id">${esc(BRON[p.bron])}</span> <span class="b ${p.profiel ? "nagelezen" : "kandidaat"}">${p.profiel ? "toets gedaan" : "toets nog niet gedaan"}</span></li>`).join("")}</ul>
        ${s.processen.some((p) => !p.profiel) ? `<p><button class="primary klein" data-omg="scherm" data-a="processen">Volgende: doe de toets voor ${meervoud(s.processen.filter((p) => !p.profiel).length, "proces", "processen")}</button></p>`
          : `<p class="small">Alle processen zijn getoetst. <button class="link" data-omg="scherm" data-a="processen">Bekijk de uitkomst</button>, of start de vragen hieronder.</p>`}` : ""}
      ${zoekblok()}`;
  }
  // Na zoeken of toevoegen: teken het scherm waar je bent.
  const herteken = () => (P.state.view === "start" ? bijStart() : render());

  // Bovenaan Processen: waar je bent in drie stappen, en één knop naar de volgende stap. Zo is elke stap logisch:
  // eerst processen kiezen, dan per proces de toets, dan de vragen.
  function wegwijzer() {
    const s = O.sessie;
    const open = s.processen.filter((p) => !p.profiel);
    const bijMij = open.filter((p) => s.mag_alles ? !p.rol : p.rol === O.ik.rol);
    const stap = !s.processen.length ? 0 : open.length ? 1 : 2;
    const titels = ["Kies de processen", "Doe per proces de toets", "Naar de vragen"];
    const balkje = `<ol class="wegwijzer-stappen">${titels.map((t, i) => `<li class="${i < stap ? "klaar" : i === stap ? "nu" : ""}"><span class="n">${i < stap ? "✓" : i + 1}</span>${t}</li>`).join("")}</ol>`;
    let wat;
    if (stap === 0) wat = `<p><b>Zoek het proces of de toepassing hieronder</b> en voeg het toe. Weet je het niet, dan kun je ook meteen naar de vragen.</p>
      ${s.mag_alles ? `<p><button class="ghost klein" data-omg="scherm" data-a="vragen">Sla over en ga naar de vragen</button></p>` : ""}`;
    else if (stap === 1) wat = bijMij.length
      ? `<p><b>Nog ${meervoud(open.length, "proces", "processen")} zonder toets.</b> Begin met ${esc(bijMij[0].naam)}${bijMij[0].extra.biv ? "; de BIV kun je overnemen uit GEMMA" : ""}.</p>
        <p><button class="primary" data-omg="toets-open" data-a="${bijMij[0].id}">Doe de toets voor ${esc(bijMij[0].naam)}</button>
        ${s.mag_alles ? ` <button class="link" data-omg="scherm" data-a="vragen">of ga alvast naar de vragen</button>` : ""}</p>`
      : `<p><b>De toets ligt bij een collega:</b> ${open.map((p) => `${esc(p.naam)} bij ${esc(rolNaam(p.rol))}`).join(", ")}. Je kunt intussen de vragen beantwoorden; de voorstellen verschijnen zodra de toets is gedaan.</p>
        ${s.mag_alles ? `<p><button class="primary" data-omg="scherm" data-a="vragen">Naar de vragen</button></p>` : ""}`;
    else {
      const n = Object.keys(s.voorstellen).filter((q) => D.vragen[q]).length;
      wat = `<p><b>Alle processen zijn getoetst.</b> ${n ? `De toets stelt ${meervoud(n, "antwoord", "antwoorden")} voor; je bevestigt ze bij de vragen.` : ""}</p>
        ${s.mag_alles ? `<p><button class="primary" data-omg="scherm" data-a="vragen">Naar de vragen</button></p>` : ""}`;
    }
    return O.open ? balkje : `<div class="wegwijzer kaart">${balkje}${wat}</div>`;
  }

  function processen() {
    const s = O.sessie;
    const kaart = (p) => {
      const mag = s.mag_alles || p.rol === O.ik.rol;
      return `<article class="omg-kaart"><h3>${esc(p.naam)} <span class="b id">${esc(BRON[p.bron])}</span></h3>
        <p class="small muted">${p.extra.component ? (p.extra.component === p.naam ? "Soort toepassing uit GEMMA. " : `Bedrijfsfunctie bij ${esc(p.extra.component)}. `) : ""}${esc(p.extra.uitleg || "")}
          ${p.extra.url ? `<a href="${esc(p.extra.url)}" target="_blank" rel="noopener">Bekijk in het register</a>` : ""}
          ${p.extra.biv ? `Standaard in GEMMA voor dit soort toepassing: <b>${esc(bivTekst(p.extra.biv))}</b>.` : ""}</p>
        ${O.open === p.id ? toetsFormulier(p) : `${profielHTML(p)}
          <p class="omg-acties">${mag ? `<button class="${p.profiel ? "ghost" : "primary"} klein" data-omg="toets-open" data-a="${p.id}">${p.profiel ? "Pas de toets aan" : "Doe de toets"}</button>` : ""}
            ${s.mag_alles ? (p.rol ? `<span class="small">Toets ligt bij ${esc(rolNaam(p.rol))}. <button class="link" data-omg="toets-rol" data-a="${p.id}" data-b="">Trek in</button></span>`
              : `<span class="small">of wijs de toets toe aan ${rolKnoppen("toets-rol", p.id, "proceseigenaar")}</span>`) : ""}
            ${s.mag_alles ? `<button class="link" data-omg="proces-weg" data-a="${p.id}">Verwijder</button>` : ""}</p>`}
        ${p.profiel && O.open !== p.id ? `<p class="small muted">Ingevuld ${esc(moment(p.op))}.</p>` : ""}</article>`;
    };
    // Bij elk voorstel: is de vraag al beantwoord, door wie, en wijkt dat af van wat de toets voorstelt?
    const stand = (q, v) => {
      const a = s.antwoorden[q];
      if (a && a.waarde !== "onbekend") {
        const zelfde = a.waarde === v.waarde;
        return `<span class="b ${zelfde ? "nagelezen" : "open"}">${zelfde ? "bevestigd" : `anders beantwoord: ${esc(P.antwoordTekst(q, a.waarde))}`} door ${esc(a.door)} (${esc(a.rol)})</span>`;
      }
      if (s.ligt_bij[q]) return `<span class="b open">ligt bij ${esc(s.ligt_bij[q])}</span>`;
      return a ? `<span class="b open">weet ik niet: ${esc(a.door)} (${esc(a.rol)})</span>` : `<span class="b kandidaat">nog niet beantwoord</span>`;
    };
    const voorstellen = Object.entries(s.voorstellen);
    const toevoegen = s.mag_alles ? `<section class="omg-toevoegen"><h3 class="stap">${s.processen.length ? "Nog een proces toevoegen" : "Proces toevoegen"}</h3>${zoekblok()}</section>` : "";
    return `<h2>Processen onder deze aanbesteding</h2>
      <p class="lead">Een toepassing ondersteunt een of meer processen. Per proces doe je de toets op kritikaliteit en BIV; de uitkomst wordt een voorstel bij de vragen.</p>
      ${wegwijzer()}
      ${s.processen.length ? s.processen.map(kaart).join("") : toevoegen}
      ${voorstellen.length ? `<section class="omg-voorstellen"><h3 class="stap">Voorstellen voor de vragen</h3>
        <ul>${voorstellen.filter(([q]) => D.vragen[q]).map(([q, v]) => `<li><b>${esc(D.vragen[q].kort)}: ${esc(P.antwoordTekst(q, v.waarde))}</b> <span class="muted">${esc(v.herkomst)}</span>
          ${stand(q, v)}</li>`).join("")}</ul>
        <p class="small muted">De regels hiervoor staan in toets-naar-vragen.yaml. Een voorstel verschijnt bij de vraag; daar bevestig of wijzig je het. Een antwoord dat al is gegeven, blijft staan: de toets overschrijft niets. <button class="link" data-view="hoe" data-naar="keten-kop">Hoe werkt de toets door in het advies?</button></p>
        </section>` : ""}
      ${s.processen.length ? toevoegen : ""}`;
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
    // Van Processen naar de vragen: altijd door naar de eerstvolgende vraag, niet terug naar het uitgangspunt.
    if (scherm === "vragen") { await ververs(); P.state.huidig = null; return P.ga("vragen"); }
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
    O.open = null; O.gemma = null; O.verwerkingen = null; O.zoek = ""; O.melding = null;
    if (s.mag_alles) return P.ga(Object.keys(s.antwoorden).length ? "vragen" : "start");
    if (s.voor_mij.length) return toon("mijn");
    if (s.processen.some((p) => p.rol === O.ik.rol && !p.profiel)) return toon("processen");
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
    "toets-open": (a) => { O.open = +a; O.tab = 0; render(); const f = $(".omg-toets"); if (f) f.scrollIntoView({ block: "start", behavior: "smooth" }); },
    "toets-tab": (a) => { O.tab = +a; toonStap(); },
    "toets-stap": (a) => toonStap(+a),
    "toets-dicht": () => { O.open = null; render(); },
    "toets-rol": async (a, b) => { neem(await api("/api/proces/toewijzen", { id: O.sessie.id, proces: +a, rol: b || null })); render(); },
    "proces-weg": async (a) => { if (confirm("Dit proces en zijn toets verwijderen?")) { neem(await api("/api/proces/verwijder", { id: O.sessie.id, proces: +a })); render(); } },
    "gemma-erbij": async (ci, pi) => {
      const c = O.gemma.resultaten[+ci], pr = c.processen[+pi];
      neem(await api("/api/proces", { id: O.sessie.id, bron: "gemma", verwijzing: pr.id, naam: pr.naam, component: c.naam, uitleg: pr.uitleg, biv: c.biv }));
      herteken();
    },
    // Heeft GEMMA geen bedrijfsfunctie bij het soort toepassing, dan telt de toepassing zelf als proces.
    "gemma-toepassing-erbij": async (ci) => {
      const c = O.gemma.resultaten[+ci];
      neem(await api("/api/proces", { id: O.sessie.id, bron: "gemma", verwijzing: c.id, naam: c.naam, component: c.naam, uitleg: c.uitleg, biv: c.biv }));
      herteken();
    },
    "verw-erbij": async (ri) => {
      const r = O.verwerkingen.resultaten[+ri];
      neem(await api("/api/proces", { id: O.sessie.id, bron: "verwerking", verwijzing: r.id, naam: r.naam, url: r.url, uitleg: r.uitleg }));
      herteken();
    },
  };
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-omg]");
    if (!el) return;
    ev.preventDefault();
    probeer(() => ACTIES[el.dataset.omg](el.dataset.a, el.dataset.b));
  });

  function leesToets(form) {
    const uit = { proceskritikaliteit: {}, beschikbaarheid: {}, integriteit: {}, vertrouwelijkheid: {} };
    const deel = { k: "proceskritikaliteit", b: "beschikbaarheid", i: "integriteit", v: "vertrouwelijkheid" };
    for (const el of form.elements) {
      if (!el.name) continue;
      const [d, veld] = el.name.split(".");
      if (el.type === "radio" && !el.checked) continue;
      if (d === "x") { if (el.value) uit[veld] = el.value; continue; }
      if (el.type === "checkbox") { if (el.checked) uit[deel[d]][veld] = true; } else if (el.value) uit[deel[d]][veld] = d === "i" ? +el.value : el.value;
    }
    return uit;
  }
  const FORMULIEREN = {
    organisatie: async (f) => { O.inst = await api("/api/organisatie", { naam: f.naam.value, organisatie: f.organisatie.value }); await naWijziging("Organisatie bewaard"); },
    gebruiker: async (f) => { O.inst = await api("/api/organisatie/gebruiker", { id: f.dataset.a || null, naam: f.naam.value, email: f.email.value, rol: f.rol.value }); await naWijziging(f.dataset.a ? "Bewaard" : "Toegevoegd"); },
    nieuw: async (f) => { const d = await api("/api/sessies", { titel: f.titel.value, casus: f.casus ? f.casus.value : "" }); await open(d.id); },
    // Beide registers tegelijk. Valt het verwerkingsregister uit, dan blijft GEMMA werken (en andersom).
    zoek: async (f) => {
      O.zoek = f.zoek.value.trim();
      if (!O.zoek) return;
      P.toast("Zoeken…");
      const vraag = (pad) => api(`${pad}?zoek=${encodeURIComponent(O.zoek)}`).catch((e) => ({ melding: e.message, resultaten: [] }));
      [O.verwerkingen, O.gemma] = await Promise.all([O.heeftRegister ? vraag("/api/verwerkingen") : null, vraag("/api/gemma")]);
      herteken();
    },
    eigen: async (f) => { if (f.naam.value.trim()) { neem(await api("/api/proces", { id: O.sessie.id, bron: "eigen", naam: f.naam.value })); herteken(); } },
    toets: async (f) => { neem(await api("/api/proces/toets", { id: O.sessie.id, proces: +f.dataset.a, toets: leesToets(f) })); O.open = null; P.toast("Toets bewaard"); render(); },
  };
  document.addEventListener("submit", (ev) => {
    const naam = ev.target.dataset.omgForm;
    if (!naam) return;
    ev.preventDefault();
    probeer(() => FORMULIEREN[naam](ev.target));
  });

  document.addEventListener("change", (ev) => { if (ev.target.name === "x.biv_bron") toonStap(); });

  // Kom je terug op het tabblad, dan kan een collega intussen iets hebben beantwoord.
  window.addEventListener("focus", () => { if (O.sessie && P.state.view !== "omgeving") probeer(ververs); });
  window.addEventListener("pagehide", () => { stuur(); });

  // ---------------------------------------------------------------- start: is er een server?
  api("/api/ik").then((d) => {
    window.Omgeving = haken;
    document.body.classList.add("met-omgeving");
    if (d.ik) return naInlog(d);
    O.orgs = d.organisaties;
    balk();
    P.ga("omgeving");
  }).catch(() => { /* geen server: de pagina werkt los, zoals voorheen */ });
})();
