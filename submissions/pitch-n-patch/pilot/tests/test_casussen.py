"""De pilot moet werken voor casussen die we vooraf niet kennen. Deze tests lopen over alle casussen
en controleren eigenschappen, geen vaste aantallen."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

PILOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PILOT))

import pilot  # noqa: E402

BIB = pilot.load_yaml(PILOT / "bibliotheek.yaml")
FEITDEFS = pilot.load_yaml(PILOT / "feiten.yaml")["feiten"]
CASUSSEN = {p.stem: pilot.load_yaml(p) for p in sorted((PILOT / "casussen").glob("*.yaml"))}


def ids(items):
    return {i["id"] for i in items}


def run(naam, **extra):
    c = CASUSSEN[naam]
    return pilot.selecteer(BIB, c["seal"], {**c["feiten"], **extra})


@pytest.mark.parametrize("naam", sorted(CASUSSEN))
def test_casus_is_geldig(naam):
    assert pilot.controleer_casus(CASUSSEN[naam], FEITDEFS) == []


@pytest.mark.parametrize("naam", sorted(CASUSSEN))
def test_elk_item_krijgt_een_plek(naam):
    r = run(naam)
    geplaatst = r.eisen + r.via_gibit + r.gunning + r.aandacht + [e for e, _ in r.weggelaten]
    open_ids = {e["id"] for eisen in r.open.values() for e in eisen}
    assert ids(geplaatst) | open_ids == ids(BIB["eisen"])


@pytest.mark.parametrize("seal", pilot.SEALS)
def test_lege_scope_geeft_vragen_geen_aannames(seal):
    """Een casus waar we niets van weten: geen eis die van een scope-feit afhangt mag geselecteerd worden."""
    r = pilot.selecteer(BIB, seal, {})
    for e in r.eisen + r.gunning + r.aandacht:
        assert not e.get("als"), f"{e['id']} geselecteerd zonder dat de scope bekend is"
    assert r.open, "een lege scope moet vragen opleveren"


def test_casuscontrole_vangt_fouten():
    fout = {
        "seal": "SEAL-9",
        "feiten": {
            "kleur": "blauw",
            "dienstmodel": "mainframe",
            "ai": "misschien",
            "wettelijke_registratie": "bag",
            "opdrachtwaarde": "veel",
        },
    }
    meldingen = " ".join(pilot.controleer_casus(fout, FEITDEFS))
    for verwacht in ("SEAL-9", "kleur", "mainframe", "ai", "wettelijke_registratie", "opdrachtwaarde"):
        assert verwacht in meldingen


def test_reseller_krijgt_geen_dienst_eisen():
    r = run("reseller-standaardprogrammatuur")
    for e in r.eisen:
        dm = (e.get("als") or {}).get("dienstmodel")
        assert not dm, f"{e['id']} hangt af van het dienstmodel, maar het gaat om licenties"
    assert "RES-01" in ids(r.aandacht)


def test_raamovereenkomst_andere_omzetregel():
    tekst = " ".join(p["regel"] for p in run("reseller-standaardprogrammatuur").proportionaliteit)
    assert "specifieke opdrachten" in tekst


def test_hosting_krijgt_geen_saas_eisen_wel_beheertoegang():
    r = run("hent-amsterdam")
    assert not ({"VNG-S03", "VNG-S04", "VNG-S05"} & ids(r.eisen))
    assert {"SVB-O2", "VNG-P01", "VNG-G29"} <= ids(r.eisen)


def test_ggd_vraagt_eerst_naar_dienstmodel_en_eist_dpia():
    r = run("ggd-forensisch")
    assert "dienstmodel" in r.open
    assert "WET-AVG-03" in ids(r.eisen)


def test_meerdere_registraties():
    r = run("bag-purmerend", wettelijke_registratie=["brp", "bag"])
    assert "WET-BAG-01" in ids(r.eisen)
    r = run("bag-purmerend", wettelijke_registratie=["brp"])
    assert "WET-BAG-01" not in ids(r.eisen)


@pytest.mark.parametrize("naam", sorted(CASUSSEN))
def test_indeling_plaatst_elk_item_precies_een_keer(naam):
    r = run(naam)
    sleutels = [pilot.item_sleutel(i) for items in pilot.indeling(r).values() for i in items]
    assert len(sleutels) == len(set(sleutels))
    verwacht = len(r.open) + len(r.aandacht) + len(r.proportionaliteit) + len(r.eisen) + len(r.gunning)
    verwacht += len(r.via_gibit) + len(r.weggelaten)
    assert len(sleutels) == verwacht


def test_eis_zonder_onderdeel_is_een_fout():
    kapot = {"eisen": [dict(BIB["eisen"][0], onderdeel=None)]}
    assert any("onderdeel" in p[2] for p in pilot.kwaliteitscheck(kapot, FEITDEFS, pilot.load_sources()))
