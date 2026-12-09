"""Tests voor de pilot: ze leggen de ideeën vast die we willen valideren."""

from __future__ import annotations

import copy
import sys
from pathlib import Path

import pytest

PILOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PILOT))

import pilot  # noqa: E402

BIB = pilot.load_bibliotheek()
FEITDEFS = pilot.load_yaml(PILOT / "feiten.yaml")["feiten"]
SOURCES = pilot.load_sources()
BAG = pilot.load_yaml(PILOT / "casussen" / "bag-purmerend.yaml")


def ids(items):
    return {i["id"] for i in items}


def run(seal="SEAL-2", **antwoorden):
    feiten = {**BAG["feiten"], **antwoorden}
    return pilot.selecteer(BIB, seal, feiten)


def test_bibliotheek_heeft_geen_fouten():
    fouten = [p for p in pilot.kwaliteitscheck(BIB, FEITDEFS, SOURCES) if p[0] == "FOUT"]
    assert fouten == []


def test_elke_eis_heeft_bron_en_vindplaats():
    for eis in BIB["eisen"]:
        assert eis["source"] in SOURCES, eis["id"]
        assert eis["locator"], eis["id"]


def test_wettelijke_eis_valt_nooit_weg_door_niveau():
    bib = copy.deepcopy(BIB)
    for eis in bib["eisen"]:
        if eis["id"] == "WET-BAG-01":
            eis["levels"] = ["SEAL-4"]  # zelfs met een 'fout' niveau
    r = pilot.selecteer(bib, "SEAL-1", BAG["feiten"])
    assert "WET-BAG-01" in ids(r.eisen)


def test_onbekend_wordt_open_vraag():
    r = run()
    assert "persoonsgegevens" in r.open
    assert {"WET-AVG-01", "WET-AVG-02"} <= ids(r.open["persoonsgegevens"])
    assert "WET-AVG-01" not in ids(r.eisen)


def test_antwoord_ja_maakt_er_een_eis_van():
    r = run(persoonsgegevens=True)
    assert "WET-AVG-01" in ids(r.eisen)
    assert "persoonsgegevens" not in r.open


def test_antwoord_nee_laat_weg_met_reden():
    r = run(persoonsgegevens=False)
    redenen = {e["id"]: reden for e, reden in r.weggelaten}
    assert "persoonsgegevens = ja" in redenen["WET-AVG-01"]


def test_harde_mismatch_gaat_voor_onbekend():
    eis = {"basis": "baseline", "levels": ["SEAL-2"], "als": {"persoonsgegevens": True, "dienstmodel": "iaas"}}
    u = pilot.beoordeel(eis, "SEAL-2", {"persoonsgegevens": "onbekend", "dienstmodel": "saas"})
    assert u.status == "weggelaten"


def test_gibit_regelt_contractafspraken():
    zonder = run(gibit=False, persoonsgegevens=True)
    met = run(gibit=True, persoonsgegevens=True)
    assert "WET-AVG-01" in ids(zonder.eisen)
    assert "WET-AVG-01" in ids(met.via_gibit) and "WET-AVG-01" not in ids(met.eisen)
    assert len(met.eisen) < len(zonder.eisen)


def test_data_act_termijnen_niet_via_gibit():
    # GIBIT art. 29 noemt de termijnen uit Data Act art. 25 niet: de eis blijft staan.
    assert "WET-DA-01" in ids(run(gibit=True).eisen)


def test_saas_krijgt_geen_infra_eisen():
    r = run()
    redenen = {e["id"]: reden for e, reden in r.weggelaten}
    assert "dienstmodel" in redenen["VNG-P01"]


def test_gezamenlijke_inkoop_voegt_eis_toe():
    assert "GEZ-01" in ids(run().eisen)
    assert "GEZ-01" not in ids(run(gezamenlijke_inkoop=False).eisen)


def test_scope_snijdt_ten_opzichte_van_alleen_niveau():
    r = run(persoonsgegevens=False, gibit=True, hosting_door_derde=False)
    passend = len(r.eisen) + len(r.via_gibit) + len(r.gunning) + len(r.aandacht)
    assert passend < r.naief


def test_hoger_niveau_geeft_meer_eisen():
    assert len(run("SEAL-3").eisen) > len(run("SEAL-2").eisen)


def test_herkomst_is_nooit_knockout():
    r = run("SEAL-3")
    assert "VNG-G16" in ids(r.aandacht)
    assert "VNG-G16" not in ids(r.eisen)


def test_proportionaliteit_omzet_en_referentie():
    regels = pilot.proportionaliteit({"opdrachtwaarde": 200000})
    tekst = " ".join(p["regel"] for p in regels)
    assert "€ 600.000" in tekst and "€ 120.000" in tekst


@pytest.mark.parametrize(
    "wijziging,verwacht",
    [
        ({"source": "bestaat-niet"}, "niet in data/sources.yaml"),
        ({"locator": ""}, "geen vindplaats"),
        ({"als": {"kleur": "blauw"}}, "onbekend feit"),
        ({"als": {"dienstmodel": "mainframe"}}, "geen optie"),
        ({"type": "eis", "gevoelig": "herkomst"}, "herkomst als knock-out"),
        ({"bewijs": "ISO 27001-certificaat", "alternatief_bewijs": None}, "zonder alternatief bewijs"),
        ({"basis": "wet", "verified": False}, "niet nagelezen"),
    ],
)
def test_kwaliteitscheck_vangt_fouten(wijziging, verwacht):
    eis = copy.deepcopy(BIB["eisen"][0]) | wijziging
    meldingen = pilot.kwaliteitscheck({"eisen": [eis]}, FEITDEFS, SOURCES)
    assert any(verwacht in m for _, _, m in meldingen), meldingen


def test_cli_rendert_casus(capsys):
    assert pilot.main([str(PILOT / "casussen" / "bag-purmerend.yaml")]) == 0
    out = capsys.readouterr().out
    for kop in ("Vóór publicatie", "Programma van Eisen", "Overeenkomst", "Verantwoording", "Wet BAG"):
        assert kop in out


# ---------------------------------------------------------------- herkomst van de vragen


def test_elke_vraag_heeft_een_bron():
    for feit in FEITDEFS:
        h = pilot.herkomst(feit, BIB, FEITDEFS)
        assert h, f"vraag '{feit}' heeft geen bron"
        for x in h:
            assert x["source"] in SOURCES and x["locator"], (feit, x)


def test_vraag_zonder_bron_is_een_fout():
    defs = {**FEITDEFS, "lievelingskleur": {"vraag": "Welke kleur?", "type": "keuze", "opties": ["rood"]}}
    fouten = [p for p in pilot.kwaliteitscheck(BIB, defs, SOURCES) if p[0] == "FOUT"]
    assert any(p[1] == "lievelingskleur" for p in fouten)


def test_proportionaliteit_gebruikt_alleen_gedeclareerde_bronnen():
    """De regels in de code moeten dezelfde bron noemen als feiten.yaml."""
    gedeclareerd = {(r["source"], r["locator"]) for d in FEITDEFS.values() for r in d.get("regels") or []}
    for raam in (True, False):
        feiten = {"opdrachtwaarde": 500000, "raamovereenkomst": raam, "gezamenlijke_inkoop": True}
        for r in pilot.proportionaliteit(feiten):
            assert any(r["source"] == s and loc in r["locator"] for s, loc in gedeclareerd), r["locator"]


# ---------------------------------------------------------------- uitgebreide bibliotheek


def test_wens_op_een_niveau_wordt_gunningscriterium():
    eis = {
        "id": "X",
        "type": "eis",
        "onderdeel": "pve",
        "levels": ["SEAL-3"],
        "wens": ["SEAL-2"],
        "basis": "baseline",
        "source": "handreiking-cloud",
        "locator": "x",
        "titel": "x",
        "als": {},
    }
    r2 = pilot.selecteer({"eisen": [eis]}, "SEAL-2", {})
    r3 = pilot.selecteer({"eisen": [eis]}, "SEAL-3", {})
    r1 = pilot.selecteer({"eisen": [eis]}, "SEAL-1", {})
    assert [e["id"] for e in r2.gunning] == ["X"] and not r2.eisen
    assert [e["id"] for e in r3.eisen] == ["X"] and not r3.gunning
    assert r1.weggelaten


def test_kandidaten_zijn_herkenbaar_en_niet_nagelezen():
    kandidaten = [e for e in BIB["eisen"] if e.get("kandidaat")]
    assert len(kandidaten) > 150
    assert all(not e.get("verified") for e in kandidaten)


def test_herkomstcriteria_nooit_knock_out():
    for e in BIB["eisen"]:
        if e.get("gevoelig") == "herkomst":
            assert e["type"] != "eis", e["id"]


def test_elke_bron_heeft_een_rol():
    rollen = pilot.load_bronrollen()
    assert set(SOURCES) == set(rollen)


def test_bronnen_van_advies_telt_onderliggende_bronnen():
    r = pilot.selecteer(BIB, "SEAL-3", {**BAG["feiten"], "persoonsgegevens": True, "gibit": True})
    tel = pilot.bronnen_van_advies(r)
    assert tel["handreiking-cloud"]["kern"] > 0
    assert tel["gibit"]["gibit"] > 0
    assert tel["bio2"]["onderliggend"] > 0


# ---------------------------------------------------------------- uit de bronnen van 9 dec 2026


def test_bio2_exit_op_elk_niveau_maar_niet_bij_een_reseller():
    # BIO2 5.20.06: een exitstrategie hoort in elk contract, ook op SEAL-1.
    assert "BIO-EXIT" in ids(run("SEAL-1").eisen)
    redenen = {e["id"]: reden for e, reden in run("SEAL-1", rol_leverancier="reseller").weggelaten}
    assert "rol_leverancier" in redenen["BIO-EXIT"]


def test_auditrecht_gaat_verder_dan_de_gibit():
    # GIBIT art. 28.3 vraagt gerede twijfel; de BIO2 niet. Dus geen 'gibit' op AUDIT-01: het blijft een eis.
    r = run(gibit=True)
    assert "AUDIT-01" in ids(r.eisen) and "AUDIT-01" not in ids(r.via_gibit)


def test_toegang_tot_een_bronsysteem_zwaarder_geborgd():
    assert "AUDIT-02" in ids(run(bronsysteem_toegang=True).eisen)
    assert "AUDIT-02" not in ids(run(bronsysteem_toegang=False).eisen)
    assert "AUDIT-02" not in ids(run("SEAL-1", bronsysteem_toegang=True).eisen)


def test_gibit_vraagt_om_een_keuze_voor_beveiligingsnormen():
    assert "GIBIT-NORM" in ids(run(gibit=True).aandacht)
    assert "GIBIT-NORM" not in ids(run(gibit=False).aandacht)


def test_korte_looptijd_bij_weinig_alternatieven():
    assert "LOOP-01" in ids(run(vervangbaarheid="laag").aandacht)
    assert "LOOP-01" not in ids(run(vervangbaarheid="hoog").aandacht)


def test_nieuwe_functies_standaard_uit_alleen_bij_saas():
    assert "FUNC-01" in ids(run().eisen)
    assert "FUNC-01" not in ids(run(dienstmodel="licentie").eisen)
