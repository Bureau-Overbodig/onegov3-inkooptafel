// Selectielogica van de pilot, gelijk aan pilot.py (een test bewaakt dat beide hetzelfde uitkomen).
// Werkt in de browser (window.PilotEngine) en in Node (module.exports).
(function (root) {
  "use strict";
  const ONBEKEND = "onbekend";
  const SEALS = ["SEAL-1", "SEAL-2", "SEAL-3", "SEAL-4"];

  const isOnbekend = (v) => v === undefined || v === null || v === ONBEKEND || (Array.isArray(v) && v.length === 0);

  function matches(value, wanted) {
    if (Array.isArray(value)) return value.some((v) => matches(v, wanted)); // meerkeuze-feit
    if (Array.isArray(wanted)) return wanted.includes(value);
    if (wanted !== null && typeof wanted === "object") {
      return (!("min" in wanted) || value >= wanted.min) && (!("max" in wanted) || value <= wanted.max);
    }
    return value === wanted;
  }

  function describe(w) {
    if (Array.isArray(w)) return w.map(String).join(" of ");
    if (w !== null && typeof w === "object") return Object.entries(w).map(([k, v]) => `${k} ${v}`).join(", ");
    if (typeof w === "boolean") return w ? "ja" : "nee";
    return String(w);
  }

  function toetsScope(als, feiten) {
    const open = [];
    for (const [feit, wanted] of Object.entries(als || {})) {
      const value = feit in feiten ? feiten[feit] : ONBEKEND;
      if (isOnbekend(value)) open.push(feit);
      else if (!matches(value, wanted)) {
        return { status: "weggelaten", reden: `geldt alleen als ${feit} = ${describe(wanted)} (hier: ${describe(value)})`, open: [] };
      }
    }
    if (open.length) return { status: "open", reden: "", open };
    return { status: "eis", reden: "", open: [] };
  }

  // Spiegel van pilot.niveau(): de BBN-selectie (VNG-matrix) gaat voor zodra het BBN bekend is.
  function niveau(eis, seal, feiten) {
    if (eis.basis === "wet") return [true, false, ""];
    const waarde = "bbn" in feiten ? feiten.bbn : ONBEKEND;
    let eisOp, wensOp, hier;
    if (eis.bbn && !isOnbekend(waarde)) { eisOp = eis.bbn.eis || []; wensOp = eis.bbn.wens || []; hier = waarde; }
    else { eisOp = eis.levels || []; wensOp = eis.wens || []; hier = seal; }
    if (eisOp.includes(hier)) return [true, false, ""];
    if (wensOp.includes(hier)) return [false, true, ""];
    const alle = [...new Set(eisOp.concat(wensOp))].sort().join(", ");
    return [false, false, `hoort niet bij ${describe(hier)} (wel bij ${alle})`];
  }

  // Spiegel van pilot.beoordeel().
  function beoordeel(eis, seal, feiten) {
    const [opNiveau, alleenWens, reden] = niveau(eis, seal, feiten);
    if (!opNiveau && !alleenWens) return { status: "weggelaten", reden, open: [] };
    const u = toetsScope(eis.als, feiten);
    if (u.status === "eis" && alleenWens) return { status: "wens", reden: "", open: [] };
    return u;
  }



  const euro = (n) => "€ " + Math.round(n).toLocaleString("nl-NL").replace(/ /g, " ").replace(/,/g, ".");

  function proportionaliteit(feiten) {
    const regels = [];
    const w = feiten.opdrachtwaarde;
    if (typeof w === "number") {
      if (feiten.raamovereenkomst === true) {
        regels.push({
          regel:
            "Stel in beginsel geen omzeteis. Bij een raamovereenkomst geldt als grens driemaal de waarde van de " +
            "specifieke opdrachten die gelijktijdig worden uitgevoerd; is die niet bekend, dan driemaal de waarde " +
            `van de raamovereenkomst (**${euro(3 * w)}**). Reken met de eerste als dat kan.`,
          source: "aanbestedingswet",
          locator: "art. 2.90 lid 3 en lid 5 onder c en d",
          verified: true,
          onderdeel: "selectie",
        });
      } else {
        regels.push({
          regel: `Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, en vraag ten hoogste driemaal de opdrachtwaarde: **${euro(3 * w)}**.`,
          source: "aanbestedingswet",
          locator: "art. 2.90 lid 3 en lid 5",
          verified: true,
          onderdeel: "selectie",
        });
      }
      regels.push({
        regel: `Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **${euro(0.6 * w)}**.`,
        source: "gids-proportionaliteit",
        locator: "voorschrift 3.5 G",
        verified: true,
        onderdeel: "selectie",
      });
    }
    if (feiten.gezamenlijke_inkoop === true) {
      regels.push({
        regel:
          "Je voegt de behoefte van meerdere gemeenten samen. Motiveer in de aanbestedingsstukken waarom je niet in percelen opdeelt (toegang voor het MKB).",
        source: "aanbestedingswet",
        locator: "art. 1.5 lid 2 en lid 3",
        verified: true,
        onderdeel: "voorbereiding",
      });
    }
    return regels;
  }

  function selecteer(eisen, seal, feiten) {
    const r = { eisen: [], via_gibit: [], gunning: [], aandacht: [], weggelaten: [], open: {}, proportionaliteit: [], naief: 0 };
    const gibit = "gibit" in feiten ? feiten.gibit : ONBEKEND;
    for (const eis of eisen) {
      if (eis.basis === "wet" || (eis.levels || []).includes(seal) || (eis.wens || []).includes(seal)) r.naief += 1;
      const u = beoordeel(eis, seal, feiten);
      if (u.status === "weggelaten") {
        r.weggelaten.push({ eis, reden: u.reden });
        continue;
      }
      if (u.status === "open") {
        for (const f of u.open) (r.open[f] = r.open[f] || []).push(eis);
        continue;
      }
      if (eis.type === "gunningscriterium" || u.status === "wens") r.gunning.push(eis);
      else if (eis.type === "aandachtspunt") r.aandacht.push(eis);
      else if (eis.gibit && gibit === true) r.via_gibit.push(eis);
      else {
        if (eis.gibit && isOnbekend(gibit)) (r.open.gibit = r.open.gibit || []).push(eis);
        r.eisen.push(eis);
      }
    }
    r.proportionaliteit = proportionaliteit(feiten);
    return r;
  }

  // Spiegel van pilot.indeling(): waar komt elk item in de aanbesteding terecht.
  const ONDERDELEN = ["voorbereiding", "selectie", "pve", "gunning", "overeenkomst", "verantwoording"];
  function indeling(r) {
    const d = Object.fromEntries(ONDERDELEN.map((k) => [k, []]));
    for (const [feit, eisen] of Object.entries(r.open)) d.voorbereiding.push({ soort: "open", feit, eisen });
    for (const e of r.aandacht) d.voorbereiding.push({ soort: "eis", eis: e });
    for (const p of r.proportionaliteit) d[p.onderdeel].push({ soort: "regel", regel: p });
    for (const e of r.eisen) d[e.onderdeel].push({ soort: "eis", eis: e });
    for (const e of r.gunning) d.gunning.push({ soort: "eis", eis: e });
    for (const e of r.via_gibit) d.overeenkomst.push({ soort: "gibit", eis: e });
    for (const w of r.weggelaten) d.verantwoording.push({ soort: "weggelaten", eis: w.eis, reden: w.reden });
    return d;
  }
  function itemSleutel(it) {
    if (it.soort === "open") return "open:" + it.feit;
    if (it.soort === "regel") return "regel:" + it.regel.locator;
    return `${it.soort}:${it.eis.id}`;
  }

  const api = { ONBEKEND, SEALS, ONDERDELEN, isOnbekend, matches, describe, beoordeel, selecteer, proportionaliteit, indeling, itemSleutel, euro };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PilotEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
