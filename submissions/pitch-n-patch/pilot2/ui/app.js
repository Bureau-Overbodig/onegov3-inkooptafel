// Interactie van pilot 2. Inhoud: window.DATA (gegenereerd uit de YAML). Beslissingen: engine.js.
// Hier staat geen inhoud en geen beslisregel; alleen weergave en navigatie.
//
// Indeling: hulpjes · teksten en labels · de vraagstroom · stap 1 (start) · stap 2 (vragen) · stap 3 (advies)
//           · uitleg (dialoog) · kopiëren · bewaren · gebeurtenissen.
(function () {
  "use strict";
  const D = window.DATA;
  const E = window.Motor.maak(D);
  const { ONBEKEND, isOnbekend } = window.Motor;

  // ---------------------------------------------------------------- hulpjes
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const VORM = Object.fromEntries(D.vormen.map((v) => [v.id, v]));
  const VRAGEN = Object.keys(D.vragen);
  const CASUS = Object.fromEntries(D.casussen.map((c) => [c.id, c]));
  const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;

  const state = { view: "start", seal: null, casus: null, antwoorden: {}, huidig: null, effect: null };

  // ---------------------------------------------------------------- teksten en labels

  // De mogelijke antwoorden op een vraag, als [waarde, lange tekst, korte tekst].
  function opties(q) {
    const d = D.vragen[q];
    if (d.type === "keuze") return Object.entries(d.opties).map(([k, t]) => [k, t, (d.kort_opties || {})[k] || k]);
    return [[true, "Ja", "ja"], [false, "Nee", "nee"]];
  }

  function antwoordTekst(q, v, lang = false) {
    if (q === "seal") return v;
    if (isOnbekend(v)) return "weet ik niet";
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

  const vBadge = (v) => `<button class="b v" data-uitleg="${v}" title="${esc(D.soevereiniteit[v].titel)} Klik voor uitleg.">${v}</button>`;
  const vormBadge = (vorm) => `<button class="b vorm-${vorm}" data-uitleg="vorm-${vorm}" title="${esc(VORM[vorm].uitleg)} Klik voor uitleg.">${esc(VORM[vorm].titel)}</button>`;
  // Een variant leesbaar: de soort tekst, plus het label als een bouwsteen twee varianten van die soort heeft.
  const variantHTML = (b, vid) => `${vormBadge(b.varianten[vid].vorm)}${b.varianten[vid].label ? ` ${esc(b.varianten[vid].label)}` : ""}`;
  const bronNaam = (id) => {
    const b = D.bronnen[id] || { name: id };
    return b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.name)}</a>` : esc(b.name);
  };

  // ---------------------------------------------------------------- de vraagstroom
  // Speel de antwoorden af zoals de wizard ze stelt: steeds de eerste vraag die nog iets beslist.
  // Een eerder antwoord dat door een latere wijziging niet meer nodig is, telt niet mee (en staat zo in het overzicht).
  function stroom() {
    const antw = { seal: state.seal };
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

  const voorstel = (q) => {
    const c = state.casus && CASUS[state.casus];
    return c && q in c.antwoorden && !isOnbekend(c.antwoorden[q]) ? { waarde: c.antwoorden[q], herkomst: c.herkomst[q] || "", casus: c } : null;
  };

  function telling(res) {
    const t = { open: 0, niet: 0, op: 0, perVorm: Object.fromEntries(D.vormen.map((v) => [v.id, 0])) };
    for (const [bid, bes] of Object.entries(res)) {
      if (bes.status === "op") { t.op++; t.perVorm[D.bouwstenen[bid].varianten[bes.variant].vorm]++; } else t[bes.status]++;
    }
    return t;
  }

  // ---------------------------------------------------------------- navigatie
  function ga(view) {
    state.view = view;
    for (const v of ["start", "vragen", "advies", "hoe"]) $(`#v-${v}`).classList.toggle("on", v === view);
    document.querySelectorAll(".steps button").forEach((b) => {
      b.classList.toggle("on", b.dataset.view === view);
      b.disabled = b.dataset.view !== "start" && !state.seal;
    });
    if (view === "start") renderStart();
    if (view === "vragen") renderVraag();
    if (view === "advies") renderAdvies();
    bewaar();
    window.scrollTo({ top: 0 });
  }

  // ---------------------------------------------------------------- stap 1: start
  function renderStart() {
    $("#seals").innerHTML = Object.entries(D.seal.niveaus).map(([s, n]) =>
      `<button class="choice ${state.seal === s ? "on" : ""}" data-seal="${s}" aria-pressed="${state.seal === s}"><b>${s} · ${esc(n.titel)}</b><span>${esc(n.uitleg)}</span></button>`).join("");
    $("#casussen").innerHTML =
      `<button class="choice ${!state.casus ? "on" : ""}" data-casus="" aria-pressed="${!state.casus}"><b>Nee, begin leeg</b><span>Je beantwoordt elke vraag zelf.</span></button>` +
      D.casussen.map((c) =>
        `<button class="choice ${state.casus === c.id ? "on" : ""}" data-casus="${c.id}" aria-pressed="${state.casus === c.id}"><b>Voorbeeld: ${esc(c.naam)}</b><span>${meervoud(Object.keys(c.antwoorden).length, "antwoord", "antwoorden")} voorgesteld uit de casusbeschrijving · voorgesteld niveau ${c.seal}</span></button>`).join("");
    $("#start").disabled = !state.seal;
    const n = Object.keys(state.antwoorden).length;
    $("#start-hint").textContent = state.seal && n ? `Je antwoorden van de vorige keer (${n}) zijn bewaard in deze browser. Ga verder, of kies "Opnieuw beginnen" in de vragen.` : state.seal ? `Je begint met ${state.seal}${state.casus ? ", met voorstellen uit de casus" : ""}. Je krijgt alleen de vragen die bij jouw inkoop iets uitmaken.` : "Kies eerst een SEAL-niveau.";
  }

  // ---------------------------------------------------------------- stap 2: vragen
  function renderVraag() {
    const s = stroom();
    if (!state.huidig || (!s.gesteld.includes(state.huidig) && state.huidig !== s.volgende)) state.huidig = s.volgende;
    const q = state.huidig;
    renderRail(s);
    if (!q) {
      $("#bar").style.width = "100%";
      $("#qcard").innerHTML = `<p class="kicker">Klaar</p><h2 class="qtext">Alle vragen die bij jouw inkoop iets uitmaken, zijn beantwoord.</h2>
        <p class="muted">${meervoud(s.gesteld.length, "vraag", "vragen")} gesteld; de andere ${VRAGEN.length - s.gesteld.length} deden er bij jouw antwoorden niet toe.</p>
        <div class="nav"><button class="ghost" data-actie="vorige">← Vorige</button><button class="primary" data-actie="advies">Bekijk het advies →</button></div>`;
      return;
    }
    const d = D.vragen[q];
    const pos = s.gesteld.includes(q) ? s.gesteld.indexOf(q) : s.gesteld.length;
    const resterend = E.nogNodig(s.antw, new Set([...s.gesteld, q])).length;
    $("#bar").style.width = `${Math.round((100 * pos) / (pos + resterend + 1))}%`;
    const v = voorstel(q);
    const gekozen = q in state.antwoorden ? state.antwoorden[q] : undefined;
    const afh = Object.entries(D.bouwstenen).filter(([, b]) => E.afhankelijk(b).has(q));
    const knoppen = opties(q).map(([w, tekst], i) => {
      const cls = [gekozen === w ? "on" : "", v && v.waarde === w && gekozen === undefined ? "voorstel" : ""].join(" ");
      return `<button class="${cls}" data-antw="${i}" aria-pressed="${gekozen === w}"><span class="muted small">${i + 1}</span> ${esc(tekst)}</button>`;
    }).join("");
    $("#qcard").innerHTML = `
      <p class="kicker">Vraag ${pos + 1} <span>${resterend ? `daarna nog hooguit ${meervoud(resterend, "vraag", "vragen")}` : "mogelijk de laatste vraag"}</span></p>
      <h2 class="qtext" id="vraagtekst">${esc(d.vraag)}</h2>
      ${d.toelichting ? `<div class="tip"><b>Waar vind je het antwoord?</b>${esc(d.toelichting)}</div>` : ""}
      ${v ? `<div class="prefill">Voorstel uit <b>${esc(v.casus.naam)}</b>: <b>${esc(antwoordTekst(q, v.waarde, true))}</b>${v.herkomst ? `<br><span class="small">Gebaseerd op: <q>${esc(v.herkomst.replace(/^"|"$/g, ""))}</q></span>` : ""}<br><span class="small">Klopt dat? Kies het antwoord om het te bevestigen, of kies een ander.</span></div>` : ""}
      <div class="answers" role="group" aria-labelledby="vraagtekst">${knoppen}</div>
      <div class="onb-row"><button class="onb ${gekozen === ONBEKEND ? "on" : ""}" data-antw="onb" aria-pressed="${gekozen === ONBEKEND}">? Weet ik niet</button>
        <span>Dan wordt wat ervan afhangt een <button class="link" data-uitleg="open">open punt</button> in het advies.</span></div>
      ${state.effect && state.effect.q === q ? effectHTML(state.effect) : ""}
      <div class="why"><b>Waarom we dit vragen</b>${esc(d.waarom)}
        <details class="meer"><summary>Dit antwoord beslist mee over ${meervoud(afh.length, "onderdeel", "onderdelen")} van het advies</summary>
          <ul>${afh.map(([bid, b]) => `<li>${esc(b.titel)} ${b.v.map(vBadge).join(" ")}</li>`).join("")}</ul></details></div>
      <div class="nav"><button class="ghost" data-actie="vorige" ${pos === 0 ? "disabled" : ""}>← Vorige</button>
        <button class="primary" data-actie="volgende" ${gekozen === undefined ? "disabled" : ""}>${gekozen === undefined || s.gesteld.indexOf(q) + 1 < s.gesteld.length || s.volgende ? "Volgende vraag →" : "Bekijk het advies →"}</button></div>
      <p class="muted small">Sneltoetsen: 1–${opties(q).length} kiest een antwoord, ? is weet ik niet, Enter gaat verder.</p>`;
  }

  // Wat verandert er in het advies door dit antwoord?
  function effectBerekenen(q, oud, nieuw) {
    const erbij = [], eraf = [], anders = [];
    let besloten = 0;
    for (const bid of Object.keys(D.bouwstenen)) {
      const a = oud[bid], b = nieuw[bid];
      if (b.status === "op" && a.status !== "op") erbij.push(bid);
      else if (a.status === "op" && b.status !== "op") eraf.push(bid);
      else if (a.status === "op" && b.status === "op" && a.variant !== b.variant) anders.push(bid);
      else if (a.status === "open" && b.status === "niet") besloten++;
    }
    const open = Object.values(nieuw).filter((x) => x.status === "open" && x.ontbreekt.length === 0).length;
    return { q, erbij, eraf, anders, besloten, onbekend: isOnbekend(state.antwoorden[q]), open };
  }

  function effectHTML(e) {
    const item = (bid, res) => {
      const b = D.bouwstenen[bid];
      const bes = res[bid];
      return `<li>${esc(b.titel)} ${bes && bes.variant ? variantHTML(b, bes.variant) : ""}</li>`;
    };
    const res = E.advies(stroom().antw);
    if (e.onbekend) return `<div class="effect open">Genoteerd als <b>weet ik niet</b>. Wat hiervan afhangt, komt in het advies onder "Nog uitzoeken", met deze vraag erbij.</div>`;
    const delen = [];
    if (e.erbij.length) delen.push(`<b>Komt in het advies:</b><ul>${e.erbij.map((b) => item(b, res)).join("")}</ul>`);
    if (e.anders.length) delen.push(`<b>Andere variant:</b><ul>${e.anders.map((b) => item(b, res)).join("")}</ul>`);
    if (e.eraf.length) delen.push(`<b>Valt weg:</b><ul>${e.eraf.map((b) => `<li>${esc(D.bouwstenen[b].titel)}</li>`).join("")}</ul>`);
    if (e.besloten) delen.push(`${meervoud(e.besloten, "onderdeel is", "onderdelen zijn")} nu besloten als <b>niet nodig</b>.`);
    if (!delen.length) return `<div class="effect neutraal">Dit antwoord verandert nog niets zichtbaars: het werkt samen met een volgende vraag.</div>`;
    return `<div class="effect">${delen.join("<br>")}</div>`;
  }

  function renderRail(s) {
    const t = telling(E.advies(s.antw));
    const lijst = s.gesteld.map((q) =>
      `<li class="${q === state.huidig ? "nu" : ""}"><span>${esc(D.vragen[q].kort)}: <b>${esc(antwoordTekst(q, state.antwoorden[q]))}</b></span><button class="link small" data-ga="${q}">wijzig</button></li>`).join("");
    $("#rail").innerHTML = `<h3>Tussenstand</h3>
      <p class="muted small">Op basis van ${state.seal} en je antwoorden tot nu toe.</p>
      <div class="tel">${D.vormen.map((v) => `<span>${esc(v.titel)}</span><b>${t.perVorm[v.id]}</b>`).join("")}
        <span class="o">Nog niet besloten</span><b class="o">${t.open}</b><span class="muted">Niet nodig</span><b class="muted">${t.niet}</b></div>
      <h3>Je antwoorden</h3>
      <ol>${lijst || '<li class="muted">Nog geen antwoorden.</li>'}</ol>
      <button class="primary" data-actie="advies">${s.volgende ? "Bekijk het advies tot nu toe" : "Bekijk het advies"}</button>
      <p class="small muted">${state.casus ? `Voorstellen uit: ${esc(CASUS[state.casus].naam)}. ` : ""}<button class="link" data-actie="opnieuw">Opnieuw beginnen</button></p>`;
  }

  function beantwoord(q, waarde) {
    const oud = E.advies(stroom().antw);
    state.antwoorden[q] = waarde;
    state.effect = effectBerekenen(q, oud, E.advies(stroom().antw));
    renderVraag();
    bewaar();
  }

  function volgende() {
    const s = stroom();
    const i = s.gesteld.indexOf(state.huidig);
    state.effect = null;
    state.huidig = i >= 0 && i + 1 < s.gesteld.length ? s.gesteld[i + 1] : s.volgende;
    if (!state.huidig) { $("#qcard").innerHTML = ""; ga("advies"); } else renderVraag();
  }

  function vorige() {
    const s = stroom();
    const i = state.huidig ? s.gesteld.indexOf(state.huidig) : s.gesteld.length;
    if (i > 0) { state.huidig = s.gesteld[i - 1]; state.effect = null; renderVraag(); }
  }

  // ---------------------------------------------------------------- stap 3: advies

  // Welke antwoorden besloten dit? De voorwaarden van de beslissende regel, met jouw antwoord erbij.
  function bepaaldDoor(als, antw) {
    return Object.keys(als).map((k) => {
      if (k === "seal") return `<li>SEAL-niveau: <b>${esc(antw.seal)}</b> <span class="muted">(vooraf bepaald)</span></li>`;
      if (D.afgeleid[k]) {
        const conj = D.afgeleid[k].of.find((c) => E.voldoet(c, antw)[0] === true);
        const omdat = conj ? Object.keys(conj).map((x) => `${esc(labelVan(x))}: ${esc(antwoordTekst(x, antw[x]))}`).join(" en ") : "";
        return `<li>${esc(D.afgeleid[k].uitleg)}: <b>${E.feit(k, antw)[0] ? "ja" : "nee"}</b>${omdat ? ` <span class="muted">want ${omdat}</span>` : ""} <button class="link small" data-uitleg="afgeleid">wat is dit?</button></li>`;
      }
      return `<li>${esc(D.vragen[k].kort)}: <b>${esc(antwoordTekst(k, antw[k]))}</b> <button class="link small" data-ga="${k}">wijzig</button></li>`;
    }).join("");
  }

  function beslistabel(b, bes) {
    const rijen = b.regels.map((r, i) =>
      `<tr class="${bes.regel === i ? "hier" : ""}"><td>${esc(regelTekst(r.als))}</td><td>${variantHTML(b, r.dan)}</td></tr>`).join("");
    return `<details class="meer"><summary>Wanneer komt dit erin? De hele beslistabel (${b.regels.length} ${b.regels.length === 1 ? "regel" : "regels"})</summary>
      <p class="small muted">De eerste regel die klopt, beslist. ${bes.status === "niet" ? "Bij jou klopte geen enkele regel." : bes.status === "open" ? "Bij de gemarkeerde regel ontbreekt nog een antwoord." : "Bij jou is dat de gemarkeerde regel."} <button class="link" data-uitleg="beslistabel">Uitleg</button></p>
      <table class="tabel"><tr><th>Als</th><th>Dan</th></tr>${rijen}<tr class="${bes.regel === null ? "hier" : ""}"><td>anders</td><td>niet opnemen: ${esc(b.anders)}</td></tr></table></details>`;
  }

  function passagesHTML(b) {
    const ps = b.passages;
    const bronnen = new Set(ps.map((p) => p.source));
    const nagelezen = ps.filter((p) => p.nagelezen).length;
    return `<details class="meer"><summary>${meervoud(ps.length, "passage", "passages")} uit ${meervoud(bronnen.size, "bron", "bronnen")} · ${nagelezen} nagelezen</summary>
      <ul class="passages">${ps.map((p) => `<li>${p.nagelezen ? '<button class="b nagelezen" data-uitleg="nagelezen">nagelezen</button>' : '<button class="b kandidaat" data-uitleg="nagelezen">nog niet nagelezen</button>'}
        ${bronNaam(p.source)}, ${esc(p.locator)}${p.titel ? `: <i>${esc(p.titel)}</i>` : ""} ${p.id ? `<span class="b id">${esc(p.id)}</span>` : ""}</li>`).join("")}</ul></details>`;
  }

  function praktijkHTML(b) {
    const ps = b.praktijk || [];
    if (!ps.length) return "";
    const rij = (x) => {
      const plek = x.model ? `${esc(x.document)} art. ${esc(x.artikel)}` : `${esc(x.opdrachtgever)}${x.aanbesteding ? `, ${esc(x.aanbesteding)}` : ""}`;
      return `<li><div class="small muted">${plek} · ${esc(x.soort)} · <a href="${esc(x.url)}" target="_blank" rel="noopener">bron</a> <span class="b id">${esc(x.id)}</span></div>
        <blockquote class="tekst voorbeeld">${esc(x.tekst)}</blockquote>
        ${x.let_op ? `<p class="small letop"><b>Let op:</b> ${esc(x.let_op)}</p>` : ""}</li>`;
    };
    return `<dt>Zo vragen anderen het</dt><dd><details class="meer"><summary>${meervoud(ps.length, "voorbeeld", "voorbeelden")} uit echte aanbestedingen en modelvoorwaarden</summary>
      <p class="small muted">Ter inspiratie, geen norm: het advies rust niet op deze teksten. Neem over wat past, en pas het aan op jouw inkoop.</p>
      <ul class="passages">${ps.map(rij).join("")}</ul></details></dd>`;
  }

  function kaart(bid, bes, antw) {
    const b = D.bouwstenen[bid];
    const v = b.varianten[bes.variant];
    return `<article class="kaart" id="k-${bid}">
      <div class="khead"><span class="titel">${esc(b.titel)}</span>${variantHTML(b, bes.variant)} ${b.v.map(vBadge).join(" ")} <span class="b id" title="Vaste naam van deze bouwsteen in bouwstenen.yaml">${bid}</span></div>
      <blockquote class="tekst">${esc(v.tekst)}<button class="kopieer" data-kopieer="${bid}" aria-label="Kopieer de tekst van ${esc(b.titel)}">Kopieer</button></blockquote>
      <dl>
        <dt>Waarom</dt><dd>${esc(bes.waarom)}</dd>
        <dt>Bepaald door</dt><dd><ul>${bepaaldDoor(b.regels[bes.regel].als, antw)}</ul></dd>
        ${b.gibit && v.vorm === "contract" ? `<dt><button class="link" data-uitleg="gibit">GIBIT</button></dt><dd>${antw.organisatie === "rijk"
          ? `De GIBIT is opgesteld voor gemeenten; de rijksdienst werkt met de ${bronNaam("arbit")} of de ${bronNaam("arvodi")}. Neem deze tekst op en kijk of je rijksvoorwaarden het al (deels) regelen. Ter vergelijking: de GIBIT noemt ${esc(b.gibit)}.`
          : `${esc(b.gibit)} regelt dit deels. Verklaar het van toepassing en vul aan met deze tekst.`}</dd>` : ""}
        <dt>Bronnen</dt><dd>${passagesHTML(b)}</dd>
        ${praktijkHTML(b)}
      </dl>${beslistabel(b, bes)}</article>`;
  }

  function antwoordenHTML(s) {
    const rijen = s.gesteld.map((q) => {
      const v = voorstel(q);
      const a = state.antwoorden[q];
      let herkomst = "Jij";
      if (isOnbekend(a)) herkomst = "Jij: weet ik niet";
      else if (v && v.waarde === a) herkomst = `Voorstel uit de casus, door jou bevestigd${v.herkomst ? ` <span class="muted small">(<q>${esc(v.herkomst.replace(/^"|"$/g, ""))}</q>)</span>` : ""}`;
      else if (v) herkomst = `Jij (het voorstel was: ${esc(antwoordTekst(q, v.waarde))})`;
      return `<tr><td>${esc(D.vragen[q].vraag)}</td><td><b>${esc(antwoordTekst(q, a, true))}</b></td><td>${herkomst}</td><td><button class="link" data-ga="${q}">wijzig</button></td></tr>`;
    }).join("");
    const nietGevraagd = VRAGEN.filter((q) => !s.gesteld.includes(q) && q !== s.volgende);
    return `<section class="stuk" id="s-antwoorden"><h3>Je antwoorden</h3>
      <p class="suitleg">Het advies rust uitsluitend op het SEAL-niveau (<b>${esc(state.seal)}</b>, vooraf bepaald) en deze antwoorden.</p>
      <table class="tabel"><tr><th>Vraag</th><th>Antwoord</th><th>Waar komt het vandaan?</th><th></th></tr>${rijen}</table>
      ${nietGevraagd.length ? `<p class="small muted">Niet gevraagd, want bij jouw antwoorden maakt het niets uit: ${nietGevraagd.map((q) => esc(D.vragen[q].kort)).join(" · ")}.</p>` : ""}</section>`;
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
    return `<section class="stuk" id="s-bronnen"><h3>Bronnen van dit advies</h3>
      <p class="suitleg">Per bron het aantal passages waarop de opgenomen teksten rusten. Per tekst zie je ze terug onder "Bronnen". <button class="link" data-uitleg="nagelezen">Wat betekent nagelezen?</button></p>
      <table class="tabel"><tr><th>Bron</th><th>Passages</th><th>Waarvan nagelezen</th></tr>${rijen}</table></section>`;
  }

  function renderAdvies() {
    const s = stroom();
    const res = E.advies(s.antw);
    const t = telling(res);
    const ids = Object.keys(res);
    const nTeksten = t.op - t.perVorm.voorbereiding;
    const tegels = D.vormen.filter((v) => t.perVorm[v.id]).map((v) =>
      `<a href="#s-${v.id}"><b>${t.perVorm[v.id]}</b><span>${esc(v.titel)}</span></a>`).join("");
    let html = `<h2>Wat neem je op in de aanbesteding?</h2>
      <p class="lead">${meervoud(nTeksten, "tekst", "teksten")} voor je aanbestedingsstukken${t.perVorm.voorbereiding ? `, en ${meervoud(t.perVorm.voorbereiding, "punt", "punten")} om vóór publicatie zelf vast te leggen` : ""}. Alleen over soevereiniteit. Op basis van ${esc(state.seal)} en ${meervoud(s.gesteld.length, "antwoord", "antwoorden")} (<a href="#s-antwoorden">bekijk</a>).</p>`;
    if (s.volgende || t.open) {
      html += `<div class="waarschuwing"><b>Nog niet compleet.</b> ${meervoud(t.open, "onderdeel is", "onderdelen zijn")} nog niet besloten, omdat een antwoord ontbreekt of "weet ik niet" is. <a href="#s-open">Bekijk wat je moet uitzoeken</a>${s.volgende ? ` of <button class="link" data-actie="verder">ga verder met de vragen</button>` : ""}.</div>`;
    }
    html += `<div class="samenvatting">${tegels}${t.open ? `<a href="#s-open"><b style="color:var(--warn)">${t.open}</b><span>Nog uitzoeken</span></a>` : ""}<a href="#s-niet"><b class="muted">${t.niet}</b><span>Overwogen, niet nodig</span></a></div>
      <div class="acties"><button class="primary" data-actie="kopieer-alles">Kopieer alle teksten</button><button class="ghost" data-actie="print">Afdrukken of PDF</button><button class="ghost" data-actie="vragen">Antwoorden aanpassen</button><button class="ghost" data-uitleg="top">Wat betekent wat?</button></div>`;
    for (const v of D.vormen) {
      const rij = ids.filter((bid) => res[bid].status === "op" && D.bouwstenen[bid].varianten[res[bid].variant].vorm === v.id);
      if (!rij.length) continue;
      html += `<section class="stuk vorm-${v.id}" id="s-${v.id}"><h3>${esc(v.titel)} <span class="muted small">${rij.length}</span> <button class="link small" data-uitleg="vorm-${v.id}">wat is dit?</button></h3>
        <p class="suitleg">${esc(v.uitleg)}</p>${rij.map((bid) => kaart(bid, res[bid], s.antw)).join("")}</section>`;
    }
    const open = ids.filter((bid) => res[bid].status === "open");
    if (open.length) {
      html += `<section class="stuk" id="s-open"><h3><span class="b open">open</span> Nog uitzoeken vóór publicatie <span class="muted small">${open.length}</span></h3>
        <p class="suitleg">Deze onderdelen hangen af van een vraag die nog niet (zeker) beantwoord is. <button class="link" data-uitleg="open">Uitleg</button></p>
        <ul class="open-lijst">${open.map((bid) => {
          const bes = res[bid];
          const b = D.bouwstenen[bid];
          return `<li><b>${esc(b.titel)}</b> ${b.v.map(vBadge).join(" ")}<br>Hangt af van: ${bes.ontbreekt.map((q) => `${esc(D.vragen[q].kort)} <button class="link small" data-ga="${q}">beantwoord</button>`).join(", ")}.
            Mogelijke uitkomst: ${bes.mogelijk.map((m) => variantHTML(b, m)).join(", ")}${bes.mogelijk.length ? ", of" : ""} niet nodig.${beslistabel(b, bes)}</li>`;
        }).join("")}</ul></section>`;
    }
    const niet = ids.filter((bid) => res[bid].status === "niet");
    html += `<section class="stuk" id="s-niet"><h3>Overwogen en niet nodig <span class="muted small">${niet.length}</span></h3>
      <p class="suitleg">Zo zie je dat niets vergeten is: elk onderdeel is bekeken. Dit zet je in je aanbestedingsdossier als verantwoording.</p>
      <ul class="niet-lijst">${niet.map((bid) => `<li><b>${esc(D.bouwstenen[bid].titel)}</b> ${D.bouwstenen[bid].v.map(vBadge).join(" ")}: ${esc(res[bid].waarom)}${beslistabel(D.bouwstenen[bid], res[bid])}</li>`).join("")}</ul></section>`;
    html += antwoordenHTML(s) + bronnenHTML(res);
    html += `<p class="small muted">Dit advies komt uit vaste beslisregels (bouwstenen.yaml), niet uit een taalmodel: dezelfde antwoorden geven altijd hetzelfde advies. De teksten zijn concepten; laat ze nalezen voor je ze gebruikt.</p>`;
    $("#v-advies").innerHTML = html;
  }

  // ---------------------------------------------------------------- uitleg (dialoog): elk label verklaard
  function uitlegHTML() {
    const afgeleid = Object.entries(D.afgeleid).map(([k, a]) =>
      `<dt>${esc(a.uitleg)}</dt><dd>Ja als: ${a.of.map((c) => esc(regelTekst(c))).join("; <i>of</i> ")}.</dd>`).join("");
    return `<h2 id="uitleg-kop">Wat betekent wat?</h2>
      <h3 id="u-top">Hoe werkt deze tool?</h3>
      <p>Je beantwoordt alleen de vragen die bij jouw inkoop iets uitmaken. Elk antwoord zet <b>bouwstenen</b> aan of uit: onderdelen die een aanbesteding over soevereiniteit kan bevatten, zoals datalocatie of een exitplan. Per bouwsteen beslist een <b>beslistabel</b> of hij erin komt, en in welke <b>variant</b>. Het resultaat is een lijst met teksten per aanbestedingsstuk, elk met waarom, op basis van welke antwoorden, en uit welke bronnen. Er zit geen taalmodel in: dezelfde antwoorden geven altijd hetzelfde advies. <button class="link" data-view="hoe">Bekijk de diagrammen</button></p>
      <h3 id="u-seal">SEAL-niveau</h3>
      <p>Sovereignty Effective Assurance Level, uit het ${bronNaam(D.seal.bron.source)}. Het ligt vooraf vast en bepaalt hoe zwaar de eisen zijn.</p>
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
      <h3 id="u-voorstel">Voorstel uit een document</h3>
      <p>Uit een casus of aankondiging stellen we per vraag een antwoord voor, met de zin waarop het is gebaseerd. Het telt pas als jij het bevestigt. Onder "Je antwoorden" zie je per antwoord of het van jou komt of een bevestigd voorstel is. (Later kan een AI deze voorstellen doen; het blijft een voorstel.)</p>
      <h3 id="u-nagelezen">Bronnen: nagelezen en nog niet nagelezen</h3>
      <p>Elke tekst rust op passages uit de bronnen (VNG, SVB, IBD, DICTU, GIBIT, wetten, rijksbeleid). <button class="b nagelezen">nagelezen</button> betekent dat het team de passage heeft gecontroleerd tegen de brontekst. <button class="b kandidaat">nog niet nagelezen</button> betekent dat de passage automatisch is ingelezen en door het team nog moet worden gecontroleerd. Vindplaats en naam staan erbij, zodat je het zelf kunt nakijken.</p>
      <h3 id="u-gibit">GIBIT</h3>
      <p>De Gemeentelijke Inkoopvoorwaarden bij IT (VNG). Waar een GIBIT-artikel een bouwsteen deels regelt, staat het erbij: verklaar de GIBIT van toepassing en vul aan met de tekst uit het advies. Voor de rijksdienst geldt de GIBIT niet; het artikel staat er dan alleen ter vergelijking.</p>
      <h3 id="u-herkomst">Waarom staat er nergens "Europese leverancier"?</h3>
      <p>Eisen aan de herkomst van een leverancier (vestiging, nationaliteit, eigendom) zijn bij aanbesteden niet toegestaan als knock-out. Het advies vraagt daarom functionele maatregelen: meld en vecht buitenlandse verzoeken aan, beheer vanuit de EER onder EU-recht, en een gunningscriterium op afscherming.</p>`;
  }

  function openUitleg(sleutel) {
    const dlg = $("#uitleg");
    $("#uitleg-inhoud").innerHTML = uitlegHTML();
    if (!dlg.open) dlg.showModal();
    const doel = $(`#u-${CSS.escape(sleutel)}`) || $("#u-top");
    doel.scrollIntoView({ block: "start" });
    doel.classList.add("markeer");
    setTimeout(() => doel.classList.remove("markeer"), 1600);
  }

  // ---------------------------------------------------------------- kopiëren
  function toast(t) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("aan");
    setTimeout(() => el.classList.remove("aan"), 1800);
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

  function alleTeksten() {
    const s = stroom();
    const res = E.advies(s.antw);
    const L = [`Soevereiniteit in de aanbesteding (${state.seal})`, ""];
    for (const v of D.vormen) {
      const rij = Object.keys(res).filter((bid) => res[bid].status === "op" && D.bouwstenen[bid].varianten[res[bid].variant].vorm === v.id);
      if (!rij.length) continue;
      L.push(v.titel.toUpperCase(), "");
      rij.forEach((bid, i) => {
        const b = D.bouwstenen[bid];
        L.push(`${i + 1}. ${b.titel}`, `   ${b.varianten[res[bid].variant].tekst}`, `   Waarom: ${res[bid].waarom}`, "");
      });
    }
    const open = Object.keys(res).filter((bid) => res[bid].status === "open");
    if (open.length) L.push("NOG UITZOEKEN", "", ...open.map((bid) => `- ${D.bouwstenen[bid].titel}: ${res[bid].ontbreekt.map((q) => D.vragen[q].kort).join(", ")}`), "");
    return L.join("\n");
  }

  // ---------------------------------------------------------------- bewaren (alleen in deze browser)
  const SLEUTEL = "soevereiniteit-pilot2";
  function bewaar() {
    try { localStorage.setItem(SLEUTEL, JSON.stringify({ seal: state.seal, casus: state.casus, antwoorden: state.antwoorden })); } catch { /* geen opslag: geen probleem */ }
  }
  function herstel() {
    try {
      const d = JSON.parse(localStorage.getItem(SLEUTEL) || "null");
      if (d && d.seal) Object.assign(state, { seal: d.seal, casus: d.casus && CASUS[d.casus] ? d.casus : null, antwoorden: d.antwoorden || {} });
    } catch { /* negeren */ }
  }

  // ---------------------------------------------------------------- gebeurtenissen
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-view],[data-seal],[data-casus],[data-antw],[data-actie],[data-ga],[data-uitleg],[data-kopieer]");
    if (!el) return;
    const ds = el.dataset;
    if ("uitleg" in ds) { ev.preventDefault(); openUitleg(ds.uitleg); return; }
    if ("view" in ds) { if ($("#uitleg").open) $("#uitleg").close(); return ga(ds.view); }
    if ("seal" in ds) { state.seal = ds.seal; return renderStart(); }
    if ("casus" in ds) {
      state.casus = ds.casus || null;
      if (state.casus) state.seal = CASUS[state.casus].seal;
      return renderStart();
    }
    if ("antw" in ds) return state.huidig && beantwoord(state.huidig, ds.antw === "onb" ? ONBEKEND : opties(state.huidig)[+ds.antw][0]);
    if ("ga" in ds) { $("#uitleg").close(); state.huidig = ds.ga; state.effect = null; return ga("vragen"); }
    if ("kopieer" in ds) {
      const res = E.advies(stroom().antw);
      return kopieer(D.bouwstenen[ds.kopieer].varianten[res[ds.kopieer].variant].tekst, "Tekst gekopieerd");
    }
    const actie = ds.actie;
    if (actie === "volgende") return volgende();
    if (actie === "vorige") return vorige();
    if (actie === "advies") return ga("advies");
    if (actie === "vragen" || actie === "verder") { state.huidig = actie === "verder" ? stroom().volgende : state.huidig; return ga("vragen"); }
    if (actie === "kopieer-alles") return kopieer(alleTeksten(), "Alle teksten gekopieerd");
    if (actie === "print") return window.print();
    if (actie === "opnieuw" && confirm("Alle antwoorden wissen en opnieuw beginnen?")) {
      Object.assign(state, { seal: null, casus: null, antwoorden: {}, huidig: null, effect: null });
      return ga("start");
    }
  });

  $("#start").addEventListener("click", () => { state.huidig = null; state.effect = null; ga("vragen"); });

  document.addEventListener("keydown", (ev) => {
    if (state.view !== "vragen" || !state.huidig || ev.metaKey || ev.ctrlKey || ev.altKey || $("#uitleg").open) return;
    if (/^[1-9]$/.test(ev.key) && +ev.key <= opties(state.huidig).length) beantwoord(state.huidig, opties(state.huidig)[+ev.key - 1][0]);
    else if (ev.key === "?") beantwoord(state.huidig, ONBEKEND);
    else if (ev.key === "Enter" && state.huidig in state.antwoorden && ev.target.tagName !== "BUTTON") volgende();
  });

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
        <td>${r.rol.map((x) => `<span class="b rol-${x}" title="${esc(ROL[x][1])}">${esc(ROL[x][0])}</span>`).join(" ")}
          <div class="small">${esc(r.hoe)}${r.via.length ? ` <span class="muted">Via: ${r.via.map(bronNaam).join(", ")}.</span>` : ""}</div>
          ${r.afwijking ? `<div class="small afwijking"><b>Afwijking:</b> ${esc(r.afwijking)}</div>` : ""}</td>
        <td class="num">${r.passages ? `${r.soevereiniteit} <span class="muted">van ${r.passages}</span>` : "–"}</td>
        <td class="small">${r.bouwstenen.length ? r.bouwstenen.map((b) => esc(D.bouwstenen[b].titel)).join("; ") : "–"}</td></tr>`).join("")}
      </tbody></table>
      <p class="muted small">Passages: hoeveel passages van die bron soevereiniteit raken, van het totaal. De rest staat met reden buiten dit advies (soevereiniteit.yaml).</p>`;
  }

  renderBronnen();
  herstel();
  ga("start");
})();
