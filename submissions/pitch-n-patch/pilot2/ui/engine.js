// Beslismotor van pilot 2: een letterlijke spiegel van advies.py (feit, voldoet, beslis, advies, nogNodig,
// afhankelijk). tests/test_ui.py bewaakt dat beide voor dezelfde antwoorden hetzelfde beslissen.
// Drie waarden: true, false en null (= onbekend: niet beantwoord of "weet ik niet").
(function (root) {
  "use strict";
  const ONBEKEND = "onbekend";
  const isOnbekend = (x) => x === undefined || x === null || x === ONBEKEND;

  function maak(model) {
    // Waarde van een vraag of afgeleid feit, plus de vragen die ontbreken als hij onbekend is.
    function feit(naam, antw) {
      const af = model.afgeleid[naam];
      if (af) {
        const ontbreekt = new Set();
        for (const conj of af.of) {
          const [w, o] = voldoet(conj, antw);
          if (w === true) return [true, new Set()];
          if (w === null) o.forEach((x) => ontbreekt.add(x));
        }
        return ontbreekt.size ? [null, ontbreekt] : [false, new Set()];
      }
      const w = antw[naam];
      return isOnbekend(w) ? [null, new Set([naam])] : [w, new Set()];
    }

    // Alle voorwaarden (en). Eén harde 'nee' beslist, ook als andere onbekend zijn.
    function voldoet(als, antw) {
      const ontbreekt = new Set();
      for (const [naam, gewenst] of Object.entries(als)) {
        const [w, o] = feit(naam, antw);
        if (w === null) { o.forEach((x) => ontbreekt.add(x)); continue; }
        const ok = Array.isArray(gewenst) ? gewenst.includes(w) : w === gewenst;
        if (!ok) return [false, new Set()];
      }
      return ontbreekt.size ? [null, ontbreekt] : [true, new Set()];
    }

    function beslis(b, antw) {
      for (let i = 0; i < b.regels.length; i++) {
        const regel = b.regels[i];
        const [w, o] = voldoet(regel.als, antw);
        if (w === true) return { status: "op", variant: regel.dan, waarom: regel.waarom, ontbreekt: [], mogelijk: [], regel: i };
        if (w === null) {
          const mogelijk = [];
          for (const r of b.regels.slice(i)) {
            if (voldoet(r.als, antw)[0] !== false && !mogelijk.includes(r.dan)) mogelijk.push(r.dan);
          }
          return { status: "open", variant: null, waarom: regel.waarom, ontbreekt: [...o].sort(), mogelijk, regel: i };
        }
      }
      return { status: "niet", variant: null, waarom: b.anders, ontbreekt: [], mogelijk: [], regel: null };
    }

    function advies(antw) {
      const out = {};
      for (const [bid, b] of Object.entries(model.bouwstenen)) out[bid] = beslis(b, antw);
      return out;
    }

    // De vragen die nog iets beslissen, in vraagvolgorde; wat al gevraagd is ("weet ik niet") niet opnieuw.
    // Zonder vooraf bepaald SEAL-niveau tellen ook de vragen mee die het SEAL-voorstel nog kunnen verhogen.
    function nogNodig(antw, gevraagd = new Set()) {
      const nodig = new Set();
      for (const bes of Object.values(advies(antw))) if (bes.status === "open") bes.ontbreekt.forEach((q) => nodig.add(q));
      if (isOnbekend(antw.seal)) sealVoorstel(antw).onzeker.forEach((q) => nodig.add(q));
      return Object.keys(model.vragen).filter((q) => nodig.has(q) && !gevraagd.has(q));
    }

    // De stand van één stelknop: de eerste regel (van hoog naar laag) die klopt. Een regel die open blijft door een
    // ontbrekend antwoord, maakt de stand onzeker: hij kan dan hoger uitkomen.
    function stelknop(knop, antw) {
      const onzeker = new Set();
      for (let i = 0; i < knop.standen.length; i++) {
        const r = knop.standen[i];
        const [w, o] = voldoet(r.als, antw);
        if (w === true) return { stand: r.stand, regel: i, onzeker: [...onzeker].sort() };
        if (w === null) o.forEach((x) => onzeker.add(x));
      }
      return { stand: 1, regel: null, onzeker: [...onzeker].sort() };
    }

    // Een voorgesteld SEAL-niveau uit de antwoorden, via de zes stelknoppen van de SVB (seal-afleiding.yaml).
    function sealVoorstel(antw) {
      const sa = model.seal_afleiding;
      const knoppen = Object.fromEntries(Object.entries(sa.stelknoppen).map(([k, kn]) => [k, stelknop(kn, antw)]));
      const standen = Object.values(knoppen).map((x) => x.stand);
      const hoogst = Math.max(...standen);
      const profiel = hoogst >= 4 ? "C" : hoogst === 3 || standen.filter((x) => x === 2).length >= sa.samenloop ? "B" : "A";
      const onzeker = [...new Set(Object.values(knoppen).flatMap((x) => x.onzeker))].sort();
      return { seal: sa.profielen[profiel].seal, profiel, knoppen, onzeker };
    }

    // Uitslag van de classificatietoets per proces -> voorgestelde antwoorden (spiegel van toets_voorstel).
    const LEEG = [undefined, null, "", ONBEKEND, "weet-ik-niet"];
    const past = (w, gewenst) => !LEEG.includes(w) && (Array.isArray(gewenst) ? gewenst.includes(w) : w === gewenst);
    const gewicht = (q, w) => (model.vragen[q].type === "ja_nee" ? Number(w) : Object.keys(model.vragen[q].opties).indexOf(w));
    function toetsVoorstel(uitslag) {
      const regels = model.toets.regels;
      const processen = uitslag.map((p, i) => {
        const antwoorden = {}, herkomst = {};
        for (const [q, rs] of Object.entries(regels)) {
          const r = rs.find((r) => Object.entries(r.als).every(([k, w]) => past(p[k], w)));
          if (r) { antwoorden[q] = r.dan; herkomst[q] = r.waarom; }
        }
        return { naam: p.naam || `proces ${i + 1}`, antwoorden, herkomst };
      });
      const antwoorden = {}, herkomst = {};
      for (const q of Object.keys(regels)) {
        const kand = processen.filter((p) => q in p.antwoorden);
        if (!kand.length) continue;
        let zwaarst = kand[0];
        for (const p of kand.slice(1)) if (gewicht(q, p.antwoorden[q]) > gewicht(q, zwaarst.antwoorden[q])) zwaarst = p;
        antwoorden[q] = zwaarst.antwoorden[q];
        herkomst[q] = `classificatietoets, ${zwaarst.naam}: ${zwaarst.herkomst[q]}`;
      }
      if (processen.length > 1) {
        const verschil = Object.keys(regels).filter((q) =>
          new Set(processen.filter((p) => q in p.antwoorden).map((p) => JSON.stringify(p.antwoorden[q]))).size > 1);
        antwoorden.processen_verschillend = verschil.length > 0;
        herkomst.processen_verschillend = verschil.length
          ? `classificatietoets: de processen verschillen bij ${verschil.map((q) => model.vragen[q].kort.toLowerCase()).join(", ")}`
          : "classificatietoets: de processen scoren gelijk";
      }
      return { antwoorden, herkomst, processen };
    }

    // Per bouwsteen de uitkomst per proces, alleen waar die verschilt (spiegel van advies_per_proces).
    function adviesPerProces(antw, processen, seals) {
      const per = processen.map((p) => {
        const a = { ...antw, ...p.antwoorden };
        if (seals && p.naam in seals) a.seal = seals[p.naam];
        return [p.naam, advies(a)];
      });
      const verschil = {};
      for (const bid of Object.keys(model.bouwstenen)) {
        const uit = Object.fromEntries(per.map(([n, r]) => [n, { status: r[bid].status, variant: r[bid].variant }]));
        if (new Set(Object.values(uit).map((u) => `${u.status}|${u.variant}`)).size > 1) verschil[bid] = uit;
      }
      return verschil;
    }

    // Alle vragen waar een bouwsteen (via afgeleide feiten) naar kijkt.
    function afhankelijk(b) {
      const uit = (naam) => model.afgeleid[naam]
        ? model.afgeleid[naam].of.flatMap((conj) => Object.keys(conj).flatMap(uit))
        : [naam];
      return new Set(b.regels.flatMap((r) => Object.keys(r.als).flatMap(uit)));
    }

    return { feit, voldoet, beslis, advies, nogNodig, afhankelijk, stelknop, sealVoorstel, toetsVoorstel, adviesPerProces };
  }

  const api = { ONBEKEND, isOnbekend, maak };
  if (typeof module !== "undefined") module.exports = api;
  else root.Motor = api;
})(typeof window !== "undefined" ? window : globalThis);
