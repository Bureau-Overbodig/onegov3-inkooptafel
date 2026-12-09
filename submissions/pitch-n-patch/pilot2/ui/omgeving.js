// De omgeving per organisatie. Werkt alleen onder de server (python server/app.py); open je index.html los, dan
// doet dit bestand niets en bewaart de pagina in de browser, zoals voorheen.
//
// Wat hier staat: inloggen (demo: kies organisatie en persoon), sessies, vragen toewijzen aan een rol, vragen voor
// jouw rol, processen kiezen en toetsen, en het logboek. Hier staat geen beslisregel: het advies komt uit engine.js,
// de toets wordt op de server berekend (tooling/inkooptafel/toets.py) en de koppeling staat in toets-naar-vragen.yaml.
//
// Indeling: hulpjes · wat app.js aan ons vraagt · bewaren · de balk · schermen · gebeurtenissen · start.
(function () {
  "use strict";
  const P = window.Pilot;
  if (!P || location.protocol === "file:") return;
  const D = P.D;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
  const moment = (t) => (t ? new Date(t).toLocaleString("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

  // sessie: de laatst van de server gelezen sessie. bekend: wat de server van ons weet, om alleen wijzigingen te sturen.
  const O = { ik: null, orgs: [], rollen: [], casussen: [], heeftRegister: false, sessie: null, lijst: [], scherm: "inlog", org: null,
    bekend: { antwoorden: {}, stand: "" }, timer: null, wachtrij: Promise.resolve(), toets: null, open: null, logboek: [],
    gemma: null, gemmaZoek: "", verwerkingen: null, verwZoek: "" };

  async function api(pad, body) {
    const r = await fetch(pad, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    const d = await r.json().catch(() => ({ fout: "Onleesbaar antwoord van de server." }));
    if (!r.ok) throw new Error(d.fout || `Fout ${r.status}`);
    return d;
  }
  const probeer = (f) => Promise.resolve().then(f).catch((e) => P.toast(e.message));
  const rolNaam = (id) => (O.rollen.find((r) => r.id === id) || { naam: id }).naam;
  const opties = (q) => (D.vragen[q].type === "keuze" ? Object.entries(D.vragen[q].opties) : [[true, "Ja"], [false, "Nee"]]);
  const standVan = (s) => ({ seal: s.seal || null, sealPerProces: s.sealPerProces || null, sealBron: s.sealBron || null, sealReden: s.sealReden || "", sealVoorstel: s.sealVoorstel || null, casus: s.casus || null, acties: s.acties || {} });
  const waarden = (s) => Object.fromEntries(Object.entries(s.antwoorden).map(([q, a]) => [q, a.waarde]));

  // Neem een sessie van de server over als de laatst bekende stand.
  function neem(s) {
    O.sessie = s;
    O.bekend = { antwoorden: waarden(s), stand: JSON.stringify(standVan(s.stand)) };
    // De uitslag per getoetst proces: daarmee stelt app.js antwoorden voor (toets-naar-vragen.yaml, via engine.js).
    P.state.toets = s.toets;
    balk();
  }
  function inPagina(s) {
    const st = standVan(s.stand);
    P.laad({ ...st, sealBron: st.sealBron || (st.seal ? "vooraf" : null), antwoorden: waarden(s), toets: s.toets });
  }

  // ---------------------------------------------------------------- wat app.js aan ons vraagt (window.Omgeving)
  const haken = {
    // Zonder open sessie is er niets te beantwoorden: dan blijf je in het overzicht. "Zo werkt het" mag altijd.
    magNaar: (view) => view === "omgeving" || view === "hoe" || Boolean(O.sessie),
    render,
    bewaar,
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
      const keuze = O.rollen.filter((r) => r.id !== O.ik.rol).map((r) => `<option value="${r.id}" ${(t ? t.rol : wie) === r.id ? "selected" : ""}>${esc(r.naam)}</option>`).join("");
      return `<p class="omg-toewijzen small">${gegeven}${t
        ? `<b>Toegewezen aan ${esc(t.rol_naam)}.</b> Jij kunt door; het antwoord komt hier vanzelf te staan. <button class="link" data-omg="intrekken" data-a="${q}">Trek in</button>`
        : `Ligt dit bij een collega? <label class="verborgen" for="omg-rol">Rol</label><select id="omg-rol">${keuze}</select> <button class="ghost klein" data-omg="toewijzen" data-a="${q}">Wijs toe</button>`}</p>`;
    },
    // In "Je antwoorden en bronnen": wie het antwoord gaf.
    wie(q) {
      const a = O.sessie && O.sessie.antwoorden[q];
      // Een antwoord van zojuist is nog onderweg naar de server: dat is van jou.
      if (!a || a.waarde !== P.state.antwoorden[q]) return O.sessie ? ` <span class="muted small">(${esc(O.ik.naam)}, ${esc(O.ik.rol_naam)}, zojuist)</span>` : "";
      return ` <span class="muted small">(${esc(a.door)}, ${esc(a.rol)}, ${esc(moment(a.op))})</span>`;
    },
    // Bij een open punt in het advies: bij welke rol het ligt.
    ligtBij(q) {
      const t = O.sessie && O.sessie.toewijzingen[q];
      return t ? ` <span class="b open">ligt bij ${esc(t.rol_naam)}</span>` : "";
    },
  };

  // ---------------------------------------------------------------- bewaren: alleen wat veranderde, per antwoord
  // app.js roept dit na elke wijziging aan. Alleen de verantwoordelijke bewaart de hele sessie; een ander beantwoordt
  // zijn eigen vragen via "Vragen voor mij". Even wachten bundelt het typen in een tekstveld tot één wijziging.
  function bewaar() {
    if (!O.sessie || !O.sessie.mag_alles) return;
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
    if (Object.keys(antwoorden).length) body.antwoorden = antwoorden;
    if (wissen.length) body.wissen = wissen;
    if (stand !== O.bekend.stand) body.stand = JSON.parse(stand);
    if (Object.keys(body).length === 1) return O.wachtrij;
    Object.assign(O.bekend.antwoorden, antwoorden);
    wissen.forEach((q) => delete O.bekend.antwoorden[q]);
    O.bekend.stand = stand;
    O.wachtrij = O.wachtrij.then(() => api("/api/sessie/bewaar", body)).then((nieuw) => { if (O.sessie && O.sessie.id === nieuw.id) { O.sessie = nieuw; balk(); } })
      .catch((e) => P.toast(`Niet opgeslagen: ${e.message}`));
    return O.wachtrij;
  }

  // Haal de sessie opnieuw op: een collega kan intussen een toegewezen vraag hebben beantwoord.
  async function ververs() {
    if (!O.sessie) return;
    await stuur();
    const s = await api(`/api/sessie?id=${O.sessie.id}`);
    const anders = JSON.stringify(waarden(s)) !== JSON.stringify(O.bekend.antwoorden);
    neem(s);
    if (anders && s.mag_alles) { Object.assign(P.state.antwoorden, waarden(s)); if (P.state.view !== "omgeving") P.ga(P.state.view); }
    if (P.state.view === "omgeving") render();
  }

  // ---------------------------------------------------------------- de balk: waar je bent
  function balk() {
    const el = $("#omg-balk");
    el.hidden = false;
    if (!O.ik) { el.innerHTML = `<span><b>Demo-omgeving.</b> Geen echte inlog, verzonnen gebruikers.</span>`; return; }
    const s = O.sessie;
    const mij = s ? s.voor_mij.length : 0;
    el.innerHTML = `<span><b>${esc(O.ik.org_naam)}</b> · ${esc(O.ik.naam)} (${esc(O.ik.rol_naam)})</span>
      ${s ? `<span class="omg-sessie">Sessie: <b>${esc(s.titel)}</b>${s.mag_alles ? "" : ` <span class="b open">alleen inzien; verantwoordelijke is ${esc(s.door)}</span>`}</span>` : ""}
      <span class="omg-knoppen">${s ? `${s.mag_alles ? `<button data-omg="scherm" data-a="vragen">Vragen</button>` : ""}
        <button data-omg="scherm" data-a="processen">Processen (${s.processen.length})</button>
        ${mij ? `<button data-omg="scherm" data-a="mijn">Vragen voor mij (${mij})</button>` : ""}
        <button data-omg="scherm" data-a="logboek">Logboek</button>` : ""}
        <button data-omg="scherm" data-a="sessies">Alle sessies</button><button data-omg="uitlog">Wissel van persoon</button></span>`;
  }

  // ---------------------------------------------------------------- schermen
  function render() {
    const el = $("#v-omgeving");
    el.classList.toggle("smal", O.scherm === "inlog" || O.scherm === "mijn");
    el.innerHTML = ({ inlog, sessies, mijn, processen, logboek })[O.scherm]();
  }

  function inlog() {
    const org = O.orgs.find((o) => o.id === O.org);
    return `<h2>Voor welke organisatie werk je?</h2>
      <p class="lead">Elke organisatie heeft een eigen omgeving met eigen sessies. <span class="muted">Dit is een demo: je kiest een verzonnen persoon, zonder wachtwoord.</span></p>
      <div class="lijstkeuze">${O.orgs.map((o) => `<button class="${o.id === O.org ? "on" : ""}" data-omg="org" data-a="${o.id}" aria-pressed="${o.id === O.org}">${esc(o.naam)}</button>`).join("")}</div>
      ${org ? `<h3 class="stap">Wie ben je bij ${esc(org.naam)}?</h3>
        <div class="lijstkeuze">${org.gebruikers.map((g) => `<button data-omg="inlog" data-a="${g.id}">${esc(g.naam)}<span>${esc(g.rol_naam)}</span></button>`).join("")}</div>` : ""}`;
  }

  function sessies() {
    const rij = (s) => {
      const mijn = s.verantwoordelijke === O.ik.id;
      const wacht = [s.voor_mij && meervoud(s.voor_mij, "vraag", "vragen"), s.toetsen_voor_mij && meervoud(s.toetsen_voor_mij, "toets", "toetsen")].filter(Boolean);
      return `<tr><td><b>${esc(s.titel)}</b>${wacht.length ? `<br><span class="b open">${wacht.join(" en ")} voor jou</span>` : ""}</td>
        <td>${esc(s.door)} <span class="muted">(${esc(s.door_rol)})</span></td><td>${esc(moment(s.bijgewerkt))}</td>
        <td>${meervoud(s.antwoorden, "antwoord", "antwoorden")}${s.seal ? `, ${esc(s.seal)}` : ""}</td>
        <td><button class="${mijn || wacht.length ? "primary" : "ghost"} klein" data-omg="open" data-a="${s.id}">${mijn ? "Ga verder" : wacht.length ? "Beantwoord" : "Bekijk"}</button></td></tr>`;
    };
    const eigen = D.casussen.filter((c) => O.casussen.includes(c.id)), rest = D.casussen.filter((c) => !O.casussen.includes(c.id));
    const optie = (c) => `<option value="${c.id}">${esc(c.naam)}</option>`;
    return `<h2>Sessies van ${esc(O.ik.org_naam)}</h2>
      <p class="lead">Een sessie is één aanbesteding. Wie hem start, is verantwoordelijk en kan vragen aan een andere rol toewijzen. Alles wordt bewaard; je kunt later verder en terugzien wie wat invulde.</p>
      ${O.lijst.length ? `<table class="tabel"><tr><th>Aanbesteding</th><th>Verantwoordelijke</th><th>Laatst gewijzigd</th><th>Stand</th><th></th></tr>${O.lijst.map(rij).join("")}</table>`
        : `<p class="muted">Nog geen sessies in deze organisatie.</p>`}
      <form class="omg-nieuw" data-omg-form="nieuw"><h3 class="stap">Nieuwe sessie</h3>
        <label>Naam van de aanbesteding <input type="text" name="titel" required maxlength="120" placeholder="Bijvoorbeeld: SaaS-applicatie voor de BAG"></label>
        <label>Antwoorden laten voorstellen uit een voorbeeld <span class="muted">(optioneel)</span>
          <select name="casus"><option value="">Geen voorbeeld</option>${eigen.length ? `<optgroup label="Van jouw organisatie">${eigen.map(optie).join("")}</optgroup>` : ""}<optgroup label="Andere voorbeelden">${rest.map(optie).join("")}</optgroup></select></label>
        <button class="primary">Start de sessie</button></form>`;
  }

  // Een toegewezen rol ziet alleen zijn eigen vragen, niet de hele vragenreeks.
  function mijn() {
    const s = O.sessie;
    const qs = Object.keys(D.vragen).filter((q) => s.toewijzingen[q] && s.toewijzingen[q].rol === O.ik.rol);
    if (!qs.length) return `<h2>Vragen voor mij</h2><p class="muted">In deze sessie is geen vraag aan ${esc(O.ik.rol_naam)} toegewezen.</p>`;
    return `<h2>Vragen voor ${esc(O.ik.rol_naam)}</h2>
      <p class="lead">${esc(s.door)} (${esc(s.door_rol)}) vraagt jou deze ${meervoud(qs.length, "vraag", "vragen")} te beantwoorden voor "${esc(s.titel)}". Je antwoord wordt meteen bewaard.</p>
      ${qs.map((q) => {
        const d = D.vragen[q], a = s.antwoorden[q], v = s.voorstellen[q];
        const gekozen = a && a.waarde !== "onbekend" ? a.waarde : undefined;
        return `<article class="qcard omg-vraag"><h3 class="qtext">${esc(d.vraag)}</h3>
          ${d.toelichting ? `<p class="muted small"><b>Waar vind je het antwoord?</b> ${esc(d.toelichting)}</p>` : ""}
          ${v ? `<p class="prefill">Voorstel uit ${esc(v.bron)}: <b>${esc(P.antwoordTekst(q, v.waarde, true))}</b> (${esc(v.herkomst)}). Kies het om te bevestigen.</p>` : ""}
          <div class="answers" role="group">${opties(q).map(([w, t], i) => `<button class="${gekozen === w ? "on" : ""}" data-omg="antwoord" data-a="${q}" data-b="${i}" aria-pressed="${gekozen === w}">${esc(t)}</button>`).join("")}</div>
          <p class="small muted">${gekozen !== undefined ? `Beantwoord door ${esc(a.door)} (${esc(a.rol)}), ${esc(moment(a.op))}.` : "Nog niet beantwoord."} ${esc(d.waarom)}</p></article>`;
      }).join("")}`;
  }

  const BRON = { gemma: "GEMMA", verwerking: "verwerkingsregister", eigen: "zelf toegevoegd" };
  const bivTekst = (b) => ["B", "I", "V"].filter((k) => b[k]).map((k) => `${k}${b[k]}`).join(" ");

  function profielHTML(p) {
    const pr = p.profiel, ref = p.extra.biv;
    if (!pr) return `<p class="muted">De toets is nog niet gedaan${p.rol ? `; hij ligt bij ${esc(rolNaam(p.rol))}` : ""}.</p>`;
    const k = pr.proceskritikaliteit === "beoordeling-nodig" ? "nog te beoordelen door de proceseigenaar" : pr.proceskritikaliteit;
    const anders = ref ? ["B", "I"].filter((x) => pr[x] && ref[x] && pr[x] !== ref[x]).map((x) => `${x}${ref[x]} in GEMMA, ${x}${pr[x]} in jullie toets`) : [];
    return `<dl class="omg-profiel"><dt>Kritikaliteit</dt><dd><b>${esc(k)}</b> <span class="muted">(${esc(pr.proceskritikaliteit_reden)})</span></dd>
      <dt>Beschikbaarheid</dt><dd>${pr.B ? `<b>B${pr.B}</b> <span class="muted">bepaald door ${esc(pr.B_bepaald_door.join(", "))}</span>` : `<span class="muted">nog niet gescoord</span>`}</dd>
      <dt>Integriteit</dt><dd>${pr.I ? `<b>I${pr.I}</b> <span class="muted">bepaald door ${esc(pr.I_bepaald_door.join(", "))}</span>` : `<span class="muted">nog niet gescoord</span>`}</dd>
      <dt>Vertrouwelijkheid</dt><dd><b>${esc(pr.V)}</b>${pr.V_bepaald_door.length ? ` <span class="muted">bepaald door ${esc(pr.V_bepaald_door.join(", "))}</span>` : ""}</dd></dl>
      ${anders.length ? `<p class="small letop">Wijkt af van de standaard in GEMMA: ${esc(anders.join("; "))}. Dat mag: jullie toets gaat over jullie proces.</p>` : ""}`;
  }

  function keuzeveld(naam, keuzes, huidig, leeg = "nog niet beantwoord") {
    return `<select name="${naam}"><option value="">${leeg}</option>${keuzes.map(([w, t]) => `<option value="${esc(w)}" ${String(huidig) === String(w) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  }

  function toetsFormulier(p) {
    const T = O.toets, a = p.toets || {};
    const k = a.proceskritikaliteit || {}, b = a.beschikbaarheid || {}, i = a.integriteit || {}, v = a.vertrouwelijkheid || {};
    const zelf = (xs) => xs.map((x) => [x, x.replace(/-/g, " ")]);
    const schaal = T.schaal.map((s) => [s.score, `${s.score}: ${s.label}`]);
    const vraag = (q, veld) => `<label><span><b>${q.id}</b> ${esc(q.topic)}. ${esc(q.text)}</span>${veld}</label>`;
    return `<form class="omg-toets" data-omg-form="toets" data-a="${p.id}">
      <fieldset><legend>Hoe kritiek is dit proces?</legend>
        <label class="vink"><input type="checkbox" name="k.formeel_kritiek" ${k.formeel_kritiek ? "checked" : ""}> Formeel als kritiek aangewezen</label>
        <label><span>Gevolg als het proces 72 uur uitvalt</span>${keuzeveld("k.gevolg_72u", zelf(T.kritikaliteit.invoer.gevolg_72u), k.gevolg_72u)}</label>
        <label><span>Is er een betrouwbare noodoplossing?</span>${keuzeveld("k.noodoplossing", zelf(T.kritikaliteit.invoer.noodoplossing), k.noodoplossing)}</label>
        <label><span>Oordeel van de proceseigenaar <span class="muted">(kern of ondersteunend volgt niet uit een regel)</span></span>${keuzeveld("k.oordeel", T.kritikaliteit.waarden.map((w) => [w.id, `${w.label}: ${w.when}`]), k.oordeel, "nog geen oordeel")}</label>
        <label><span>Gebruikt het proces data uit basis- of kernregistraties? <span class="muted">(stap 2 van de toets)</span></span>${keuzeveld("x.basisregistratie", [["ja", "ja"], ["nee", "nee"], ["weet-ik-niet", "weet ik niet"]], a.basisregistratie)}</label></fieldset>
      <fieldset><legend>Beschikbaarheid</legend><p class="small muted">${esc(T.beschikbaarheid.question)} ${esc(T.beschikbaarheid.note)} De hoogste score telt.</p>
        ${T.beschikbaarheid.questions.map((q) => vraag(q, keuzeveld(`b.${q.id}`, Object.entries(q.choices).map(([w, s]) => [w, `${w.replace(/-/g, " ")} (score ${s})`]), b[q.id]))).join("")}</fieldset>
      <fieldset><legend>Integriteit</legend><p class="small muted">${esc(T.integriteit.question)} De hoogste score telt.</p>
        ${T.integriteit.questions.map((q) => vraag(q, keuzeveld(`i.${q.id}`, schaal, i[q.id]))).join("")}</fieldset>
      <fieldset><legend>Vertrouwelijkheid</legend>
        ${T.vertrouwelijkheid.questions.map((q) => vraag(q, keuzeveld(`v.${q.id}`, T.vertrouwelijkheid.answers.map((x) => [x, x.replace(/-/g, " ")]), v[q.id]))).join("")}</fieldset>
      <p class="nav"><button type="button" class="ghost" data-omg="toets-dicht">Annuleer</button><button class="primary">Bewaar de toets</button></p></form>`;
  }

  function processen() {
    const s = O.sessie;
    const kaart = (p) => {
      const mag = s.mag_alles || p.rol === O.ik.rol;
      const rolKeuze = O.rollen.filter((r) => r.id !== O.ik.rol).map((r) => `<option value="${r.id}" ${(p.rol || "proceseigenaar") === r.id ? "selected" : ""}>${esc(r.naam)}</option>`).join("");
      return `<article class="omg-kaart"><h3>${esc(p.naam)} <span class="b id">${esc(BRON[p.bron])}</span></h3>
        <p class="small muted">${p.extra.component ? `Bedrijfsfunctie bij ${esc(p.extra.component)}. ` : ""}${esc(p.extra.uitleg || "")}
          ${p.extra.url ? `<a href="${esc(p.extra.url)}" target="_blank" rel="noopener">Bekijk in het register</a>` : ""}
          ${p.extra.biv ? `Standaard in GEMMA voor dit soort toepassing: <b>${esc(bivTekst(p.extra.biv))}</b>.` : ""}</p>
        ${O.open === p.id ? toetsFormulier(p) : `${profielHTML(p)}
          <p class="omg-acties">${mag ? `<button class="${p.profiel ? "ghost" : "primary"} klein" data-omg="toets-open" data-a="${p.id}">${p.profiel ? "Pas de toets aan" : "Doe de toets"}</button>` : ""}
            ${s.mag_alles ? (p.rol ? `<span class="small">Toets ligt bij ${esc(rolNaam(p.rol))}. <button class="link" data-omg="toets-rol" data-a="${p.id}" data-b="">Trek in</button></span>`
              : `<select id="omg-toetsrol-${p.id}" aria-label="Rol">${rolKeuze}</select><button class="ghost klein" data-omg="toets-rol" data-a="${p.id}">Wijs de toets toe</button>`) : ""}
            ${s.mag_alles ? `<button class="link" data-omg="proces-weg" data-a="${p.id}">Verwijder</button>` : ""}</p>`}
        ${p.profiel && O.open !== p.id ? `<p class="small muted">Ingevuld ${esc(moment(p.op))}.</p>` : ""}</article>`;
    };
    const gekozen = new Set(s.processen.map((p) => `${p.bron}|${p.verwijzing}`));
    const gemma = O.gemma && (O.gemma.melding ? `<p class="waarschuwing">${esc(O.gemma.melding)}</p>` : !O.gemma.resultaten.length ? `<p class="muted">Geen toepassing gevonden met "${esc(O.gemmaZoek)}".</p>`
      : O.gemma.resultaten.map((c, ci) => `<div class="omg-component"><b>${esc(c.naam)}</b> ${c.biv ? `<span class="b id">GEMMA ${esc(bivTekst(c.biv))}</span>` : ""}
          <p class="small muted">${esc(c.uitleg)}</p>
          ${c.processen.length ? `<ul class="omg-kies">${c.processen.map((pr, pi) => `<li>${gekozen.has(`gemma|${pr.id}`) ? `<span class="b nagelezen">gekozen</span>` : `<button class="ghost klein" data-omg="gemma-erbij" data-a="${ci}" data-b="${pi}">Voeg toe</button>`}
              <span><b>${esc(pr.naam)}</b> <span class="muted">${esc(pr.soort)}${pr.onderdeel_van ? `, onderdeel van ${esc(pr.onderdeel_van)}` : ""}</span><br><span class="small muted">${esc(pr.uitleg)}</span></span></li>`).join("")}</ul>`
            : `<p class="small muted">GEMMA koppelt hier geen bedrijfsfunctie aan. Voeg het proces zelf toe.</p>`}</div>`).join(""));
    const verw = O.verwerkingen && (O.verwerkingen.melding ? `<p class="waarschuwing">${esc(O.verwerkingen.melding)}</p>` : !O.verwerkingen.resultaten.length ? `<p class="muted">Geen verwerking gevonden met "${esc(O.verwZoek)}".</p>`
      : `<p class="small muted">Bron: ${esc(O.verwerkingen.bron)}.</p><ul class="omg-kies">${O.verwerkingen.resultaten.map((r, ri) => `<li>${gekozen.has(`verwerking|${r.id}`) ? `<span class="b nagelezen">gekozen</span>` : `<button class="ghost klein" data-omg="verw-erbij" data-a="${ri}">Voeg toe</button>`}
          <span><b>${esc(r.naam)}</b>${r.uitleg ? ` <span class="muted">${esc(r.uitleg)}</span>` : ""}${r.url ? ` <a class="small" href="${esc(r.url)}" target="_blank" rel="noopener">bekijk</a>` : ""}</span></li>`).join("")}</ul>`);
    const voorstellen = Object.entries(s.voorstellen);
    return `<h2>Processen onder deze aanbesteding</h2>
      <p class="lead">Een toepassing ondersteunt een of meer processen. Kies ze, doe per proces de toets op kritikaliteit en BIV, en de uitkomst wordt een voorstel bij de vragen. Jij bevestigt elk voorstel.</p>
      ${s.processen.length ? s.processen.map(kaart).join("") : `<p class="muted">Nog geen processen gekozen.</p>`}
      ${voorstellen.length ? `<section class="omg-voorstellen"><h3 class="stap">Voorstellen voor de vragen</h3>
        <ul>${voorstellen.filter(([q]) => D.vragen[q]).map(([q, v]) => `<li><b>${esc(D.vragen[q].kort)}: ${esc(P.antwoordTekst(q, v.waarde))}</b> <span class="muted">${esc(v.herkomst)}</span>
          ${q in s.antwoorden && s.antwoorden[q].waarde !== "onbekend" ? `<span class="b nagelezen">beantwoord: ${esc(P.antwoordTekst(q, s.antwoorden[q].waarde))}</span>` : ""}</li>`).join("")}</ul>
        <p class="small muted">De regels hiervoor staan in toets-naar-vragen.yaml. Een voorstel verschijnt bij de vraag; daar bevestig of wijzig je het.</p>
        ${s.mag_alles ? `<p><button class="primary" data-omg="scherm" data-a="vragen">Naar de vragen</button></p>` : ""}</section>` : ""}
      ${s.mag_alles ? `<section class="omg-toevoegen"><h3 class="stap">Proces toevoegen</h3>
        <form data-omg-form="gemma"><label>Wat voor toepassing koop je in? <span class="muted">Zoek in de referentiecomponenten van GEMMA.</span>
          <span class="rij"><input type="search" name="zoek" value="${esc(O.gemmaZoek)}" placeholder="Bijvoorbeeld: BAG, zaaksysteem, belastingen"><button class="ghost">Zoek</button></span></label></form>
        ${gemma || ""}
        <form data-omg-form="verw"><label>Of zoek een verwerking in het verwerkingsregister van ${esc(O.ik.org_naam)}
          <span class="rij"><input type="search" name="zoek" value="${esc(O.verwZoek)}" placeholder="Bijvoorbeeld: BAG, vergunning" ${O.heeftRegister ? "" : "disabled"}><button class="ghost" ${O.heeftRegister ? "" : "disabled"}>Zoek</button></span></label>
          ${O.heeftRegister ? "" : `<p class="small muted">Van deze organisatie is geen openbaar verwerkingsregister gevonden.</p>`}</form>
        ${verw || ""}
        <form data-omg-form="eigen"><label>Staat het proces in geen register? Voeg het zelf toe
          <span class="rij"><input type="text" name="naam" maxlength="200" placeholder="Naam van het proces"><button class="ghost">Voeg toe</button></span></label></form></section>` : ""}`;
  }

  const ACTIE_VRAAG = new Set(["antwoord gegeven", "antwoord gewijzigd", "antwoord gewist", "vraag toegewezen", "toewijzing ingetrokken"]);
  function logboek() {
    const waarde = (r, w) => {
      if (w == null) return "";
      if (ACTIE_VRAAG.has(r.actie) && r.actie.startsWith("antwoord") && D.vragen[r.onderwerp]) return P.antwoordTekst(r.onderwerp, w);
      if (r.actie.includes("toegewezen") || r.actie.includes("ingetrokken")) return rolNaam(w);
      if (typeof w === "object") return Object.entries(w).filter(([, x]) => x != null).map(([k, x]) => `${k} ${x}`).join(", ");
      return String(w);
    };
    return `<h2>Logboek van "${esc(O.sessie.titel)}"</h2>
      <p class="lead">Wie wanneer wat wijzigde, nieuwste bovenaan. Het logboek wordt alleen aangevuld.</p>
      <table class="tabel"><tr><th>Wanneer</th><th>Wie</th><th>Wat</th><th>Waarover</th><th>Was</th><th>Werd</th></tr>
      ${O.logboek.map((r) => `<tr><td>${esc(moment(r.tijd))}</td><td>${esc(r.gebruiker)} <span class="muted">(${esc(r.rol)})</span></td><td>${esc(r.actie)}</td>
        <td>${esc(ACTIE_VRAAG.has(r.actie) && D.vragen[r.onderwerp] ? D.vragen[r.onderwerp].kort : r.onderwerp)}</td><td>${esc(waarde(r, r.oud))}</td><td>${esc(waarde(r, r.nieuw))}</td></tr>`).join("")}</table>`;
  }

  // ---------------------------------------------------------------- navigatie binnen de omgeving
  async function toon(scherm) {
    if (scherm === "vragen") { await ververs(); return P.ga(Object.keys(P.state.antwoorden).length ? "vragen" : "start"); }
    if (scherm === "sessies") { await stuur(); O.sessie = null; O.lijst = await api("/api/sessies"); balk(); }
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
    O.open = null; O.gemma = null; O.verwerkingen = null; O.gemmaZoek = ""; O.verwZoek = "";
    if (s.mag_alles) return P.ga(Object.keys(s.antwoorden).length ? "vragen" : "start");
    if (s.voor_mij.length) return toon("mijn");
    if (s.processen.some((p) => p.rol === O.ik.rol && !p.profiel)) return toon("processen");
    P.ga("advies");
  }

  async function naInlog(d) {
    Object.assign(O, { ik: d.ik, rollen: d.rollen, casussen: d.casussen, heeftRegister: d.verwerkingsregister, sessie: null });
    await toon("sessies");
  }

  // ---------------------------------------------------------------- gebeurtenissen
  const ACTIES = {
    org: (a) => { O.org = a; render(); },
    inlog: async (a) => naInlog(await api("/api/inlog", { gebruiker: a })),
    uitlog: async () => { await stuur(); const d = await api("/api/uitlog", {}); Object.assign(O, { ik: d.ik, sessie: null, scherm: "inlog" }); O.orgs = (await api("/api/ik")).organisaties; balk(); P.ga("omgeving"); },
    scherm: (a) => toon(a),
    open: (a) => open(a),
    // Toewijzen: de vraag gaat naar de rol; voor jou telt hij voorlopig als "weet ik niet", zodat je door kunt.
    toewijzen: async (q) => {
      await stuur();
      neem(await api("/api/sessie/toewijzen", { id: O.sessie.id, vraag: q, rol: $("#omg-rol").value }));
      P.toast(`Toegewezen aan ${O.sessie.toewijzingen[q].rol_naam}`);
      if (q in P.state.antwoorden) return P.renderVraag();
      P.beantwoord(q, "onbekend");
    },
    intrekken: async (q) => { await stuur(); neem(await api("/api/sessie/toewijzen", { id: O.sessie.id, vraag: q, rol: null })); P.renderVraag(); },
    antwoord: async (q, i) => { neem(await api("/api/sessie/bewaar", { id: O.sessie.id, antwoorden: { [q]: opties(q)[+i][0] } })); P.toast("Antwoord bewaard"); render(); },
    "toets-open": (a) => { O.open = +a; render(); },
    "toets-dicht": () => { O.open = null; render(); },
    "toets-rol": async (a, b) => { neem(await api("/api/proces/toewijzen", { id: O.sessie.id, proces: +a, rol: b === "" ? null : $(`#omg-toetsrol-${a}`).value })); render(); },
    "proces-weg": async (a) => { if (confirm("Dit proces en zijn toets verwijderen?")) { neem(await api("/api/proces/verwijder", { id: O.sessie.id, proces: +a })); render(); } },
    "gemma-erbij": async (ci, pi) => {
      const c = O.gemma.resultaten[+ci], pr = c.processen[+pi];
      neem(await api("/api/proces", { id: O.sessie.id, bron: "gemma", verwijzing: pr.id, naam: pr.naam, component: c.naam, uitleg: pr.uitleg, biv: c.biv }));
      render();
    },
    "verw-erbij": async (ri) => {
      const r = O.verwerkingen.resultaten[+ri];
      neem(await api("/api/proces", { id: O.sessie.id, bron: "verwerking", verwijzing: r.id, naam: r.naam, url: r.url, uitleg: r.uitleg }));
      render();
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
      if (d === "x") { if (el.value) uit[veld] = el.value; continue; }
      if (el.type === "checkbox") { if (el.checked) uit[deel[d]][veld] = true; } else if (el.value) uit[deel[d]][veld] = d === "i" ? +el.value : el.value;
    }
    return uit;
  }
  const FORMULIEREN = {
    nieuw: async (f) => { const d = await api("/api/sessies", { titel: f.titel.value, casus: f.casus.value }); await open(d.id); },
    gemma: async (f) => { O.gemmaZoek = f.zoek.value; O.gemma = await api(`/api/gemma?zoek=${encodeURIComponent(O.gemmaZoek)}`); render(); },
    verw: async (f) => { O.verwZoek = f.zoek.value; P.toast("Zoeken in het verwerkingsregister…"); O.verwerkingen = await api(`/api/verwerkingen?zoek=${encodeURIComponent(O.verwZoek)}`); render(); },
    eigen: async (f) => { if (f.naam.value.trim()) { neem(await api("/api/proces", { id: O.sessie.id, bron: "eigen", naam: f.naam.value })); render(); } },
    toets: async (f) => { neem(await api("/api/proces/toets", { id: O.sessie.id, proces: +f.dataset.a, toets: leesToets(f) })); O.open = null; P.toast("Toets bewaard"); render(); },
  };
  document.addEventListener("submit", (ev) => {
    const naam = ev.target.dataset.omgForm;
    if (!naam) return;
    ev.preventDefault();
    probeer(() => FORMULIEREN[naam](ev.target));
  });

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
