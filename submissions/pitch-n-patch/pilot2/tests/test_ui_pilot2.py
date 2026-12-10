"""De UI beslist met engine.js; die moet precies hetzelfde beslissen als advies.py. En data.js moet actueel zijn."""

from __future__ import annotations

import importlib.util
import json
import random
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "ui"))

import advies as A  # noqa: E402
import diagrammen  # noqa: E402

# Eigen modulenaam: pilot 1 heeft ook een ui/build.py, en pytest draait beide.
_spec = importlib.util.spec_from_file_location("build_pilot2", HERE / "ui" / "build.py")
build = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(build)

M = A.Model.laad()

NODE = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const Motor = require(process.argv[1] + "/engine.js");
const E = Motor.maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = sets.map((antw) => ({ advies: E.advies(antw), nodig: E.nogNodig(antw), seal: E.sealVoorstel(antw) }));
process.stdout.write(JSON.stringify(out));
"""


def antwoordsets() -> list[dict]:
    sets = []
    for g in sorted((HERE / "gouden").glob("*.yaml")):
        d = A.load_yaml(g)
        antw, _ = A.lees_antwoorden(M, HERE / "casussen" / d["casus"])
        sets += [dict(antw), {**antw, **d["aannames"]}]
    rnd = random.Random(20261209)
    for _ in range(400):
        # Een kwart zonder SEAL-niveau: dan stelt de tool er een voor.
        antw = {"seal": rnd.choice(A.SEALS)} if rnd.random() < 0.75 else {}
        for q, d in M.vragen.items():
            r = rnd.random()
            if r < 0.15:
                antw[q] = A.ONBEKEND
            elif r < 0.85:
                antw[q] = rnd.choice(list(d["opties"]) if d["type"] == "keuze" else [True, False])
        sets.append(antw)
    return sets


def python_uitkomst(antw: dict) -> dict:
    return {
        "advies": {
            bid: {
                "status": b.status,
                "variant": b.variant,
                "waarom": b.waarom,
                "ontbreekt": sorted(b.ontbreekt),
                "mogelijk": b.mogelijk,
                "regel": b.regel,
            }
            for bid, b in A.advies(M, antw).items()
        },
        "nodig": A.nog_nodig(M, antw),
        "seal": A.seal_voorstel(M, antw),
    }


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_beslist_als_advies_py():
    sets = antwoordsets()
    uit = subprocess.run(
        ["node", "-e", NODE, str(HERE / "ui")], input=json.dumps(sets), capture_output=True, text=True, check=True
    )
    js = json.loads(uit.stdout)
    for antw, j in zip(sets, js, strict=True):
        assert j == python_uitkomst(antw), f"verschil bij {antw}"


def test_data_js_is_actueel():
    assert (HERE / "ui" / "data.js").read_text(encoding="utf-8") == build.render(), "draai: python ui/build.py"


def test_elke_bouwsteen_heeft_bronpassages_in_de_ui():
    data = build.build_data()
    for bid, b in data["bouwstenen"].items():
        assert b["passages"], bid
        assert all(p["source"] in data["bronnen"] for p in b["passages"]), bid


def test_diagrammen_zijn_actueel():
    for naam, inhoud in diagrammen.render().items():
        assert (HERE / "ui" / "diagrammen" / naam).read_text(encoding="utf-8") == inhoud, "draai: python ui/build.py"


NODE_TOETS = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const E = require(process.argv[1] + "/engine.js").maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(sets.map((u) => E.toetsVoorstel(u))));
"""


def toetsuitslagen() -> list[list[dict]]:
    rnd = random.Random(20261210)
    velden = M.toets["velden"]
    keuzes = {
        "keuze": lambda v: v["opties"],
        "score": lambda v: [1, 2, 3, 4, 5],
        "jnw": lambda v: ["ja", "nee", "weet-ik-niet"],
    }
    uit = []
    for _ in range(300):
        processen = []
        for i in range(rnd.randint(1, 3)):
            p = {"naam": f"P{i}"} if rnd.random() < 0.8 else {}
            for k, v in velden.items():
                if v["soort"] != "tekst" and rnd.random() < 0.85:
                    p[k] = rnd.choice(keuzes[v["soort"]](v))
            processen.append(p)
        uit.append(processen)
    return uit


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_vertaalt_de_toets_als_advies_py():
    sets = toetsuitslagen()
    uit = subprocess.run(
        ["node", "-e", NODE_TOETS, str(HERE / "ui")], input=json.dumps(sets), capture_output=True, text=True, check=True
    )
    for u, j in zip(sets, json.loads(uit.stdout), strict=True):
        assert j == A.toets_voorstel(M, u), f"verschil bij {u}"


NODE_PER_PROCES = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const E = require(process.argv[1] + "/engine.js").maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(sets.map(([a, p, s]) => E.adviesPerProces(a, p, s))));
"""


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_advies_per_proces_als_advies_py():
    rnd = random.Random(20261211)
    sets = []
    for antw, uitslag in zip(antwoordsets()[:120], toetsuitslagen()[:120], strict=True):
        processen = A.toets_voorstel(M, uitslag)["processen"]
        seals = {p["naam"]: rnd.choice(A.SEALS) for p in processen if rnd.random() < 0.6}
        sets.append([antw, processen, seals])
    uit = subprocess.run(
        ["node", "-e", NODE_PER_PROCES, str(HERE / "ui")],
        input=json.dumps(sets),
        capture_output=True,
        text=True,
        check=True,
    )
    for (a, p, s), j in zip(sets, json.loads(uit.stdout), strict=True):
        assert j == A.advies_per_proces(M, a, p, s), f"verschil bij {a}, {p}, {s}"


# ------------------------------------------------------------------ de pagina zelf (app.js), zonder browser
def pagina(scenario: str, invoer=None):
    """Draai een stukje JavaScript tegen de geladen pagina (tests/pagina.js); P is window.Pilot."""
    uit = subprocess.run(
        ["node", str(HERE / "tests" / "pagina.js"), json.dumps(invoer)],
        input=scenario,
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(uit.stdout)


def gouden_antwoorden(naam: str) -> dict:
    d = A.load_yaml(HERE / "gouden" / f"{naam}.yaml")
    antw, _ = A.lees_antwoorden(M, HERE / "casussen" / d["casus"])
    return {q: w for q, w in {**antw, **d["aannames"]}.items() if q != "seal"}


# Beantwoord de vragen in de volgorde van de pagina tot het SEAL-voorstel, en leg dat voorstel vast.
TOT_SEAL = """
const antw = invoer;
P.laad({});
for (let i = 0; i < 60; i++) {
  P.renderVraag();
  const q = P.state.huidig;
  if (!q) break;
  P.beantwoord(q, q in antw ? antw[q] : "onbekend");
}
const voor = P.verantwoording();
P.legSealVast();
"""


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_verantwoording_toont_elk_gegeven_antwoord_ook_na_het_vastleggen_van_seal():
    """Review: een vraag die alleen het SEAL-voorstel bepaalde (burgerimpact) verdween na het vastleggen uit
    'Je antwoorden' en stond dan onder 'Niet gevraagd'."""
    for naam in ("bag-purmerend", "ggd-forensisch", "reseller-standaardprogrammatuur"):
        r = pagina(
            TOT_SEAL
            + "const v = P.verantwoording(); return {v, voor, gegeven: Object.keys(P.state.antwoorden),"
            + " html: P.antwoordenHTML(), kop: P.aantalAntwoorden(), dossier: P.dossierTekst()};",
            gouden_antwoorden(naam),
        )
        v = r["v"]
        getoond = v["advies"] + v["seal"] + v["overig"]
        assert sorted(getoond) == sorted(r["gegeven"]), naam
        assert not set(v["nietGevraagd"]) & set(r["gegeven"]), naam
        assert r["kop"] == len(v["advies"]) + len(v["seal"]), naam
        assert "burgerimpact" in r["voor"]["advies"], naam
        assert "burgerimpact" in getoond, naam
        if v["seal"]:
            assert "Gebruikt voor het SEAL-voorstel" in r["html"], naam
            assert "GEBRUIKT VOOR HET SEAL-VOORSTEL" in r["dossier"], naam
    assert "burgerimpact" in v["seal"]  # licentie zonder gegevens: burgerimpact beslist alleen over het niveau


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_verantwoording_toont_de_zes_stelknoppen_met_het_antwoord_dat_de_stand_bepaalde():
    r = pagina(
        TOT_SEAL
        + "return {knoppen: P.verantwoording().stelknoppen, html: P.antwoordenHTML(), dossier: P.dossierTekst()};",
        gouden_antwoorden("bag-purmerend"),
    )
    assert len(r["knoppen"]) == len(M.seal_afleiding["stelknoppen"]) == 6
    assert all(1 <= k["stand"] <= 4 and k["titel"] for k in r["knoppen"])
    hoog = [k for k in r["knoppen"] if k["stand"] > 1]
    assert hoog and all(k["door"] for k in hoog)
    for k in r["knoppen"]:
        assert k["titel"] in r["html"] and k["titel"] in r["dossier"]


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_bevestigd_alleen_als_het_voorstel_in_beeld_was():
    """Een antwoord dat toevallig gelijk is aan een voorstel dat er bij het beantwoorden nog niet was, is niet
    'door jou bevestigd'."""
    r = pagina("""
P.laad({});
P.beantwoord("dienstmodel", "saas");                 // geen voorstel in beeld
const zonder = P.antwoordenHTML();
P.laad({ casus: "bag-purmerend", antwoorden: { dienstmodel: "saas" } });
const gelijk = P.antwoordenHTML();                   // nu is er een voorstel, maar het is nooit getoond
P.laad({ casus: "bag-purmerend" });
P.beantwoord("dienstmodel", "saas");                 // voorstel in beeld en gekozen
const bevestigd = P.antwoordenHTML();
return { zonder, gelijk, bevestigd, staat: P.state.bevestigd };
""")
    assert "bevestigd" not in r["zonder"]
    assert "door jou bevestigd" not in r["gelijk"] and "Gelijk aan het voorstel uit" in r["gelijk"]
    assert "door jou bevestigd" in r["bevestigd"]
    assert r["staat"] == {"dienstmodel": "de eerdere aanbesteding"}


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_seal_in_de_kantlijn_noemt_de_echte_herkomst():
    r = pagina(
        TOT_SEAL + "return P.bepaaldDoor({ seal: ['SEAL-3'] }, { seal: P.state.seal });",
        gouden_antwoorden("bag-purmerend"),
    )
    assert "vooraf bepaald" not in r and "voorgesteld uit je antwoorden" in r


# Een omgeving (omgeving.js) zoals de pagina die onder de server ziet, voor zover app.js ernaar vraagt.
OMGEVING = """
window.Omgeving = { magNaar: () => true, render() {}, bewaar() {}, balk() {}, eigenCasus: () => true,
  orgNaam: () => "Demo",
  heeftSessie: () => true, scherm: () => "", procesStand: () => ({ n: 0, getoetst: 0 }), processen() {},
  thuis() {}, voorstel: () => null, bijVraag: () => "", wie: () => "", ligtBij: () => "",
  ligtBijNaam: (q) => (invoer.ligt_bij || {})[q] || "", magWijzigen: () => invoer.melding || "" };
let gemeld = "";
"""


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_wie_alleen_mag_inzien_krijgt_een_melding_en_wijzigt_niets():
    """Review: de pagina deed alsof het antwoord was bewaard, maar de server kreeg het nooit."""
    melding = 'Alleen Sanne kan dit wijzigen; jouw vragen staan onder "Vragen voor mij".'
    r = pagina(
        OMGEVING
        + """
P.laad({ antwoorden: { dienstmodel: "saas" } });
P.toast = (t) => { gemeld = t; };
P.beantwoord("dienstmodel", "licentie");
P.legSealVast();
return { antwoord: P.state.antwoorden.dienstmodel, seal: P.state.seal, gemeld };
""",
        {"melding": melding},
    )
    assert r == {"antwoord": "saas", "seal": None, "gemeld": melding}


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_toegewezen_open_vraag_ligt_bij_de_rol_en_is_geen_weet_ik_niet():
    r = pagina(
        OMGEVING
        + """
P.laad({ antwoorden: { dienstmodel: "saas", persoonsgegevens: "onbekend", ai: "onbekend" } });
const tekst = (q) => P.antwoordTekst(q, "onbekend");
return { toegewezen: tekst("persoonsgegevens"), eigen: tekst("ai"), html: P.antwoordenHTML() };
""",
        {"ligt_bij": {"persoonsgegevens": "Privacy officer"}},
    )
    assert r["toegewezen"] == "ligt bij Privacy officer" and r["eigen"] == "weet ik niet"
    assert "Toegewezen, nog geen antwoord" in r["html"]


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_seal_wijzigen_wist_het_niveau_pas_bij_een_nieuw_niveau():
    """Review: 'wijzig' wiste het niveau meteen; wie daarna terugging, had een advies zonder SEAL-niveau."""
    r = pagina(
        TOT_SEAL
        + """
const eerst = P.state.seal;
P.herzieSeal();
const tijdens = P.state.seal;
P.ga("advies");                                  // toch niet: terug naar het advies
const terug = [P.state.seal, P.state.sealHerzien];
P.herzieSeal();
P.state.sealKeuze = "SEAL-4";
const zonderReden = [P.legSealVast(), P.state.seal];       // afwijken kan niet zonder verantwoording
P.state.sealReden = "Het bestuur koos SEAL-4 voor alle basisregistraties.";
P.legSealVast();
const na = [P.state.seal, P.state.sealBron, P.state.sealHerzien, P.state.sealReden];
return { eerst, tijdens, terug, zonderReden, na };
""",
        gouden_antwoorden("bag-purmerend"),
    )
    assert r["eerst"] == r["tijdens"] == r["terug"][0] == "SEAL-3" and r["terug"][1] is False
    assert r["zonderReden"] == [False, "SEAL-3"]
    assert r["na"] == ["SEAL-4", "afwijkend", False, "Het bestuur koos SEAL-4 voor alle basisregistraties."]


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_geen_seal_voorstel_zolang_een_toegewezen_vraag_een_stelknop_raakt():
    antw = {q: w for q, w in gouden_antwoorden("bag-purmerend").items() if q != "gerubriceerd"}
    scenario = (
        OMGEVING
        + TOT_SEAL.replace("P.legSealVast();", "")
        + "const html = P.sealStapHTML(); const gelukt = P.legSealVast(); return { html, gelukt, seal: P.state.seal };"
    )
    wacht = pagina(scenario, {**antw, "ligt_bij": {"gerubriceerd": "CISO"}})
    assert "Het voorstel wacht op CISO" in wacht["html"] and "Voorgesteld:" not in wacht["html"]
    assert wacht["gelukt"] is False and wacht["seal"] is None
    # Zonder toewijzing is hetzelfde open antwoord een gewone waarschuwing, en vastleggen kan.
    zelf = pagina(scenario, antw)
    assert "Voorgesteld:" in zelf["html"] and "Het kan hoger uitkomen" in zelf["html"] and zelf["gelukt"] is True


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_de_wizard_toont_vier_onderdelen_met_voortgang():
    """Eén doorlopende wizard: Uitgangspunten, Processen, Vragen, Advies. Per onderdeel de stand en hoe ver het is."""
    r = pagina("""
P.laad({});
P.ga("start");
const begin = P.voortgang();
P.state.startStap = 1; P.ga("start");
const stap2 = P.voortgang();
const documenten = [{ naam: "strategie.pdf", grootte: 1000, soort: "" }];
P.laad({ casus: "bag-purmerend", documenten, toets: [{ naam: "BAG" }] });
P.ga("vragen");
P.beantwoord(P.state.huidig, "onbekend");
const bezig = P.voortgang();
for (let i = 0; i < 60 && P.state.huidig; i++) { P.beantwoord(P.state.huidig, "onbekend"); }
P.legSealVast();
P.ga("advies");
return { begin, stap2, bezig, klaar: P.voortgang(), basis: P.uitgangspunten(), dossier: P.dossierTekst() };
""")
    assert [d["tekst"] for d in r["begin"]][0] == "Stap 1 van 2" and r["begin"][0]["deel"] == 0
    assert (r["stap2"][0]["tekst"], r["stap2"][0]["deel"]) == ("Stap 2 van 2", 0.5)
    assert not any(d["klaar"] for d in r["begin"]) and len(r["begin"]) == 4
    assert r["begin"][2]["tekst"] == "", "bij Vragen staat vooraf geen regel onder de titel"
    # Bij de vragen zijn de eerdere onderdelen klaar, met in één regel wat je meegaf.
    uitgangspunten, processen, vragen, advies = r["bezig"]
    assert uitgangspunten == {"klaar": True, "deel": 1, "tekst": "eerdere aanbesteding · 1 document"}
    assert (processen["klaar"], processen["tekst"]) == (True, "1 proces")
    assert not vragen["klaar"] and 0 < vragen["deel"] < 1 and vragen["tekst"].startswith("Vraag 2 van ")
    assert not advies["klaar"] and advies["deel"] == 0
    # Alles beantwoord en het SEAL-niveau vastgelegd: de vragen zijn klaar en het advies is compleet.
    assert r["klaar"][2]["klaar"] and r["klaar"][2]["deel"] == 1 and r["klaar"][3]["tekst"].endswith(", compleet")
    # Wat je bij de uitgangspunten meegaf, staat in het dossier; de tool zegt erbij dat hij het document niet las.
    assert len(r["basis"]) == 2 and "strategie.pdf" in r["basis"][1] and "niet door de tool gelezen" in r["basis"][1]
    assert "UITGANGSPUNTEN" in r["dossier"] and all(regel in r["dossier"] for regel in r["basis"])


def test_eerst_overnemen_uit_gemma_dan_pas_zelf_toetsen():
    """In de toets staat bij de BIV de keuze GEMMA vooraan, en pas bij zelf toetsen komen de BIV-vragen erbij; het
    archief heet Archief."""
    js = (HERE / "ui" / "omgeving.js").read_text(encoding="utf-8")
    assert js.index("<b>Overnemen uit GEMMA.</b>") < js.index("<b>Zelf toetsen.</b>")
    assert js.index('stap("bron", "BIV", "altijd"') < js.index('stap("b", "Beschikbaarheid", bij("B")')
    for bestand in ("omgeving.js", "app.js", "index.html"):
        tekst = (HERE / "ui" / bestand).read_text(encoding="utf-8")
        assert ">Voorbeelden<" not in tekst and '"Voorbeelden"' not in tekst, bestand
    assert "<span>Archief</span>" in js and "<span>Archief</span>" in (HERE / "ui" / "index.html").read_text("utf-8")


def test_processen_is_een_scherm_met_zoekveld_en_gewone_vragen():
    """Processen is één scherm: een zoekveld met de treffers als lijst eraan vast, ernaast "Nieuw proces", en per
    proces verwijderen. De toets stelt gewone vragen met knoppen, zonder keuzelijsten; het overzicht "Voorstellen bij
    de vragen" bestaat niet meer (de voorstellen staan bij de vragen zelf)."""
    js = (HERE / "ui" / "omgeving.js").read_text(encoding="utf-8")
    scherm = js[js.index("  function processen() {") : js.index("  const ACTIE_VRAAG")]
    assert scherm.index('class="lead"') < scherm.index("${zoekbalk()}") < scherm.index("${kaarten}")
    balk = js[js.index("  function zoekbalk() {") : js.index("  function tekenLijst() {")]
    assert 'role="combobox"' in balk and 'id="pzoek-lijst" role="listbox"' in balk
    assert balk.index('id="pzoek-lijst"') < balk.index('data-omg="nieuw-open">${ic("plus")} Nieuw proces</button>')
    kaart = js[js.index("  function procesKaart(p) {") : js.index("  function processen() {")]
    assert 'data-omg="proces-weg"' in kaart and "Toets uitvoeren" in kaart
    # Ingeklapt staat een proces op één regel: naam, de vier scores, de toets, toewijzen (icoon) en verwijderen.
    rij = kaart[kaart.index('<div class="pk-rij">') : kaart.index("${toetst ? toetsFormulier(p)")]
    volgorde = ['data-omg="proces-klap"', "${blokjes(p)}", 'data-omg="toets-open"', "${rol}", 'data-omg="proces-weg"']
    assert [rij.index(x) for x in volgorde] == sorted(rij.index(x) for x in volgorde)
    assert 'ic("persoon")' in kaart and "Nog open:" not in kaart
    app = (HERE / "ui" / "app.js").read_text(encoding="utf-8")
    assert app.index('data-seal=""') < app.index('data-seal="${s}"'), "bij het SEAL-niveau staat Nee vooraan"
    assert "Welke rol heb je bij" in js and "Wie ben je" not in js
    toets = js[js.index("  function toetsFormulier(p) {") : js.index("  function toonStap(")]
    assert (
        '"Is het proces formeel als kritiek aangewezen?", jnw' in toets and '["weet-ik-niet", "Weet ik niet"]' in toets
    )
    assert "<select" not in toets and "<fieldset" not in toets
    assert "Voorstellen bij de vragen" not in js and "/api/zoek?zoek=" in js


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_de_kopie_begint_met_de_afbakening():
    r = pagina(TOT_SEAL + "return P.dossierTekst().split('\\n')[1];", gouden_antwoorden("bag-purmerend"))
    assert r == M.soevereiniteit["afbakening"]


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_twee_kopieen_een_voor_de_stukken_en_een_voor_het_dossier():
    """Voor PvE en overeenkomst: alleen de teksten, per stuk genummerd, klaar om te plakken. Voor het dossier: ook
    de reden, wat niet nodig is, de antwoorden en de stelknoppen."""
    r = pagina(
        TOT_SEAL + "return { pve: P.pveTekst(), dossier: P.dossierTekst() };", gouden_antwoorden("bag-purmerend")
    )
    pve, dossier = r["pve"], r["dossier"]
    for kop in ("PROGRAMMA VAN EISEN", "OVEREENKOMST"):
        assert kop in pve and kop in dossier
    for woord in ("Waarom:", "NIET NODIG", "JE ANTWOORDEN", "STELKNOPPEN", "VÓÓR PUBLICATIE", "Wie:"):
        assert woord not in pve, woord
    for woord in (
        "Waarom:",
        "OVERWOGEN EN NIET NODIG",
        "JE ANTWOORDEN",
        "DE ZES STELKNOPPEN",
        "VÓÓR PUBLICATIE",
        "Wie:",
    ):
        assert woord in dossier, woord
    eis = M.bouwstenen["B-EXPORT"]["varianten"]["eis"]["tekst"]
    assert "\n1. " in pve and eis in pve
    html = (HERE / "ui" / "app.js").read_text(encoding="utf-8")
    assert "Kopieer voor PvE en overeenkomst" in html and "Kopieer voor het dossier" in html


def test_de_afdruk_bevat_de_actiepunten_voor_publicatie():
    """De afdruk toont alle stukken achter elkaar, ook 'Vóór publicatie' met wie en wanneer."""
    css = (HERE / "ui" / "style.css").read_text(encoding="utf-8")
    druk = css[css.rindex("@media print {") :]
    druk = druk[: druk.index("\n}")]
    assert ".paneel { display: block !important;" in druk
    verborgen = druk[: druk.index("{ display: none !important; }")]
    assert not any(x in verborgen for x in (".actiepunten", ".actie,", ".actie ", ".velden", ".afbakening"))


def test_het_advies_houdt_zijn_maat_en_iconen_staan_in_het_midden():
    """De kantlijn in het advies heeft een vaste hoogte en schuift zelf, zodat de pagina niet verspringt als je een
    andere tekst kiest. Een kleine icoonknop heeft geen opvulling (anders staat het icoon uit het midden). In de kop
    is elke letter van de K-BIV die nog niet is ingevuld geel, ook de K."""
    css = (HERE / "ui" / "style.css").read_text(encoding="utf-8")
    kantlijn = css[css.index("#v-advies .kantlijn {") :].split("}")[0]
    assert "height: calc(100vh - var(--kop, 0px) - 132px)" in kantlijn and "scrollbar-gutter: stable" in kantlijn
    assert "html { scrollbar-gutter: stable; }" in css
    klein = css[css.index(".icoon.klein {") :].split("}")[0]
    assert "padding: 0" in klein and "min-height: 0" in klein
    assert css.index("button.klein {") < css.index(".icoon.klein {")
    app = (HERE / "ui" / "app.js").read_text(encoding="utf-8")
    assert '<span class="kc ${x ? "" : "leeg let"}"' in app
    # De namen op het scherm.
    assert "Eerdere aanbesteding</h3>" in app and "Aanvullende documentatie</h3>" in app
    js = (HERE / "ui" / "omgeving.js").read_text(encoding="utf-8")
    for oud in ("estaande aanbesteding", "Toets nog doen", "wat ertoe doet"):
        assert oud not in app and oud not in js, oud


def test_toewijzen_met_een_klik_en_een_plek_per_scherm():
    """Een vraag wijs je toe met één klik op een rol (geen keuzelijst). De toets bij een proces wijs je toe via het
    icoon op de regel. Voor terug en vooruit in de browser is Processen één plek: de stappen binnen dat scherm bestaan
    niet meer. "Waarom deze tekst" staat niet onder elke tekst; het waarom staat in de kantlijn."""
    js = (HERE / "ui" / "omgeving.js").read_text(encoding="utf-8")
    bij = js[js.index("    bijVraag(q) {") : js.index('    // In "Je antwoorden en bronnen"')]
    assert 'rolKnoppen("toewijzen", q, wie)' in bij and "<select" not in bij
    kaart = js[js.index("  function procesKaart(p) {") : js.index("  function processen() {")]
    assert "rolKnoppen" not in kaart and 'ic("persoon")' in kaart
    plek = js[js.index("    plek: () => (") :].split("\n")[0]
    assert "pstap" not in js and "scherm:" in plek
    app = (HERE / "ui" / "app.js").read_text(encoding="utf-8")
    assert "Waarom deze tekst" not in app and '<details class="rij">' in app
    assert 'id="bewaard"' in (HERE / "ui" / "index.html").read_text(encoding="utf-8")


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_ontbreekt_de_vertrouwelijkheid_dan_komt_er_een_actiepunt_voor_publicatie():
    """Zonder V uit de classificatietoets is de gevoeligheid van de gegevens niet getoetst: dat moet vóór publicatie."""
    scenario = (
        TOT_SEAL
        + """
const zonder = P.extraActies().map((x) => x.id);
P.state.toets = [{ naam: "Adresbeheer", proceskritikaliteit: "kern", b: 3 },
                 { naam: "Belastingen", v: "vertrouwelijk" }];
const deels = P.extraActies();
const dossier = P.dossierTekst();
const kop = P.kaderHTML();
P.state.toets = [{ naam: "Adresbeheer", v: "openbaar" }, { naam: "Belastingen", v: "vertrouwelijk", i: 4 }];
return { zonder, deels: deels.map((x) => x.tekst), dossier, kop, met: P.extraActies().length, kb: P.kbiv() };
"""
    )
    r = pagina(scenario, gouden_antwoorden("bag-purmerend"))
    assert r["zonder"] == ["X-VERTROUWELIJKHEID"]
    assert len(r["deels"]) == 1 and "Adresbeheer" in r["deels"][0] and "Belastingen" not in r["deels"][0]
    assert "Vertrouwelijkheid (V) bepalen in de classificatietoets" in r["dossier"]
    assert "VÓÓR PUBLICATIE" in r["dossier"]
    assert "SEAL" in r["kop"] and ">Kern<" in r["kop"]
    assert r["met"] == 0
    kb = r["kb"]
    assert (kb["v"]["waarde"], kb["v"]["proces"], kb["i"]["waarde"]) == ("vertrouwelijk", "Belastingen", 4)


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_het_seal_voorstel_legt_de_samenloop_uit():
    """De SVB telt drie of meer stelknoppen op stand 2 samen als profiel B; dat moet het scherm zeggen."""
    r = pagina(
        """
const ids = Object.keys(P.D.seal_afleiding.stelknoppen);
const k = (standen) => ({ knoppen: Object.fromEntries(ids.map((id, i) => [id, { stand: standen[i] }])) });
return [[2, 2, 2, 1, 1, 1], [2, 1, 1, 1, 1, 1], [1, 3, 1, 1, 1, 1]].map((s) => P.profielReden(k(s)));
"""
    )
    assert r[0].startswith("Samenloop: 3 stelknoppen staan op stand 2")
    assert "Samenloop begint pas bij 3" in r[1]
    assert "Eén stelknop op 3 is genoeg voor profiel B" in r[2]


def test_elementen_die_app_js_bij_het_laden_gebruikt_staan_voor_de_scripts():
    """app.js roept bij het laden ga("start") aan, en dat verbergt #begrip-pop. Staat dat element na de scripts, dan
    breekt het laden af en blijft het startscherm leeg (geen SEAL-niveaus, geen voorbeelden)."""
    html = (HERE / "ui" / "index.html").read_text(encoding="utf-8")
    assert html.index('id="begrip-pop"') < html.index('<script src="app.js">')


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_het_advies_laat_zien_waarom_processen_op_hetzelfde_niveau_uitkomen():
    """Twee processen met een andere toets kunnen op hetzelfde SEAL-niveau uitkomen. Het advies laat per proces de
    toets, de stelknoppen en de reden zien, en zegt of de reden dezelfde is."""
    scenario = """
P.laad({ toets: [{ naam: "Adresbeheer", proceskritikaliteit: "kern", b: 4, i: 2, v: "openbaar" },
                 { naam: "Belastingen", proceskritikaliteit: "kern", b: 3, i: 4, v: "vertrouwelijk", V5: "ja" }] });
const antw = invoer;
for (let i = 0; i < 60; i++) { P.renderVraag(); const q = P.state.huidig; if (!q) break;
  P.beantwoord(q, q in antw ? antw[q] : "onbekend"); }
P.state.sealReden = "Eén niveau voor de hele registratie.";
P.legSealVast();
const html = P.procesInzichtHTML({ antw: { ...P.state.antwoorden, seal: P.state.seal } });
return { per: P.state.sealPerProces, html };
"""
    r = pagina(scenario, gouden_antwoorden("bag-purmerend"))
    assert set(r["per"]) == {"Adresbeheer", "Belastingen"}
    assert "Waarom elk proces op zijn niveau uitkomt" in r["html"]
    assert "De zes stelknoppen van de SVB" in r["html"] and 'class="verschil"' in r["html"]
    if len(set(r["per"].values())) == 1:
        assert "komen allebei op" in r["html"]
