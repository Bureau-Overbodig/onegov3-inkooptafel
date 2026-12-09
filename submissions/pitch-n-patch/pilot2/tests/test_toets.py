"""De classificatietoets als bron van voorgestelde antwoorden (toets-naar-vragen.yaml).

Toetst dat de vertaaltabel klopt met de toets zelf (data/toets.yaml) en met de vragen, en hoe meerdere processen
samengaan: per vraag het zwaarste antwoord, en "verschillende zwaarte" als de processen verschillen.
"""

from __future__ import annotations

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
T = M.toets
TOETS = A.load_yaml(A.REPO / "data" / "toets.yaml")


def test_velden_bestaan_in_de_toets():
    v = T["velden"]
    assert v["proceskritikaliteit"]["opties"] == [x["id"] for x in TOETS["proceskritikaliteit"]["values"]]
    assert v["v"]["opties"] == [x["id"] for x in TOETS["biv"]["vertrouwelijkheid"]["levels"]] + ["onbekend"]
    vragen_v = {q["id"] for q in TOETS["biv"]["vertrouwelijkheid"]["questions"]}
    vragen_b = {q["id"] for q in TOETS["biv"]["beschikbaarheid"]["questions"]}
    assert {"V3", "V5"} <= vragen_v and "B3" in vragen_b
    assert [s["score"] for s in TOETS["biv"]["scale"]] == [1, 2, 3, 4, 5]


def test_regels_verwijzen_naar_procesvragen_en_geldige_waarden():
    for q, regels in T["regels"].items():
        d = M.vragen[q]
        assert d.get("niveau") == "proces", f"{q} is geen procesvraag"
        for r in regels:
            assert set(r["als"]) <= set(T["velden"]), r
            assert r.get("waarom"), r
            assert isinstance(r["dan"], bool) if d["type"] == "ja_nee" else r["dan"] in d["opties"], r


def test_gerubriceerd_volgt_niet_uit_geheim():
    """'Geheim' in de toets (Gemeentewet art. 87) is iets anders dan rijksrubricering: dat blijft een vraag."""
    uit = A.toets_voorstel(M, [{"v": "geheim", "V3": "ja", "V5": "ja"}])
    assert "gerubriceerd" not in uit["antwoorden"]


def test_een_proces_geeft_geen_voorstel_over_verschillende_zwaarte():
    uit = A.toets_voorstel(M, [{"naam": "A", "proceskritikaliteit": "kern", "b": 3}])
    assert uit["antwoorden"] == {"kritiek_proces": False, "continuiteit": "midden"}
    assert "processen_verschillend" not in uit["antwoorden"]


def test_onbekend_geeft_geen_voorstel():
    uit = A.toets_voorstel(M, [{"proceskritikaliteit": "onbekend", "V5": "weet-ik-niet"}])
    assert uit["antwoorden"] == {}


def test_voorbeeld_zaaksysteem_neemt_het_zwaarste_proces():
    uitslag = A.load_yaml(HERE / "toets" / "voorbeeld-zaaksysteem.yaml")["processen"]
    uit = A.toets_voorstel(M, uitslag)
    assert uit["antwoorden"] == {
        "kritiek_proces": True,
        "continuiteit": "hoog",
        "burgerimpact": "hoog",
        "persoonsgegevens": True,
        "bijzondere_persoonsgegevens": True,
        "basisregistratie": True,
        "processen_verschillend": True,
    }
    assert uit["herkomst"]["kritiek_proces"].startswith("classificatietoets, Jeugdzorgdossiers")
    assert A.controleer_antwoorden(M, uit["antwoorden"], "SEAL-2") == []


def test_gelijke_processen_zijn_niet_verschillend():
    p = {"proceskritikaliteit": "kern", "b": 2, "v": "openbaar"}
    uit = A.toets_voorstel(M, [{**p, "naam": "A"}, {**p, "naam": "B"}])
    assert uit["antwoorden"]["processen_verschillend"] is False


def test_advies_per_proces_toont_alleen_wat_verschilt():
    uitslag = A.load_yaml(HERE / "toets" / "voorbeeld-zaaksysteem.yaml")["processen"]
    tv = A.toets_voorstel(M, uitslag)
    gedeeld = {
        "organisatie": "gemeente",
        "dienstmodel": "saas",
        "toegang_gegevens": True,
        "via_reseller": False,
        "keten_derde": False,
        "niet_eu_markt": True,
        "inrichting": True,
        "vervangbaarheid": False,
        "gezamenlijk": False,
        "ai": False,
        "apparaten": False,
        "werkplek": False,
        "gerubriceerd": False,
    }
    antw = {**gedeeld, **tv["antwoorden"]}
    seals = {"Omgevingsvergunningen": "SEAL-3", "Jeugdzorgdossiers": "SEAL-4"}
    verschil = A.advies_per_proces(M, antw, tv["processen"], seals)
    assert verschil, "twee processen van verschillende zwaarte moeten ergens verschillen"
    assert "B-SLEUTELS" in verschil  # SEAL-4 vraagt sleutels bij de organisatie, SEAL-3 niet als eis
    assert verschil["B-SLEUTELS"]["Jeugdzorgdossiers"] == {"status": "op", "variant": "eis"}
    assert "B-AFBAKENING" not in verschil  # gedeeld: geldt voor de hele dienst


def test_v_openbaar_zegt_niets_over_persoonsgegevens():
    """Review: openbare gegevens kunnen persoonsgegevens zijn (de BAG, het Handelsregister). 'V openbaar' mag dus
    geen 'nee' voorstellen bij persoonsgegevens; de tool stelt de vraag dan gewoon. Gerubriceerd kan wel: nee."""
    uit = A.toets_voorstel(M, [{"naam": "BAG", "proceskritikaliteit": "kern", "v": "openbaar"}])["antwoorden"]
    assert "persoonsgegevens" not in uit and "bijzondere_persoonsgegevens" not in uit
    assert uit["gerubriceerd"] is False
    for q in ("persoonsgegevens", "bijzondere_persoonsgegevens"):
        assert all(r["dan"] is True for r in T["regels"][q]), f"{q}: de toets stelt alleen 'ja' voor"
