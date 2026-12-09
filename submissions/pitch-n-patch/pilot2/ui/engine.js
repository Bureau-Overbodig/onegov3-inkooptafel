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
    function nogNodig(antw, gevraagd = new Set()) {
      const nodig = new Set();
      for (const bes of Object.values(advies(antw))) if (bes.status === "open") bes.ontbreekt.forEach((q) => nodig.add(q));
      return Object.keys(model.vragen).filter((q) => nodig.has(q) && !gevraagd.has(q));
    }

    // Alle vragen waar een bouwsteen (via afgeleide feiten) naar kijkt.
    function afhankelijk(b) {
      const uit = (naam) => model.afgeleid[naam]
        ? model.afgeleid[naam].of.flatMap((conj) => Object.keys(conj).flatMap(uit))
        : [naam];
      return new Set(b.regels.flatMap((r) => Object.keys(r.als).flatMap(uit)));
    }

    return { feit, voldoet, beslis, advies, nogNodig, afhankelijk };
  }

  const api = { ONBEKEND, isOnbekend, maak };
  if (typeof module !== "undefined") module.exports = api;
  else root.Motor = api;
})(typeof window !== "undefined" ? window : globalThis);
