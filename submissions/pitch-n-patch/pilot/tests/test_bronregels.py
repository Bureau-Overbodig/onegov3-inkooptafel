"""De vier voorbeelden uit bronnen/regels-informatie-naar-eis.md als tests: dezelfde passage erin,
dezelfde uitkomst eruit. Elk voorbeeld loopt de poorten door; hier staat welke poort de uitkomst bepaalt."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

PILOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PILOT))

import pilot  # noqa: E402

BIB = pilot.load_bibliotheek()
FEITDEFS = pilot.load_yaml(PILOT / "feiten.yaml")["feiten"]
BAG = pilot.load_yaml(PILOT / "casussen" / "bag-purmerend.yaml")

# Stel: SaaS, persoonsgegevens, geen bijzondere persoonsgegevens, geen beheertoegang-aanname.
SAAS = {
    **BAG["feiten"],
    "persoonsgegevens": True,
    "bijzondere_persoonsgegevens": False,
    "gibit": False,
    "gerubriceerd": False,
    "jurisdictie_keten": False,
}


def ids(items):
    return {i["id"] for i in items}


def run(seal="SEAL-3", **antwoorden):
    return pilot.selecteer(BIB, seal, {**SAAS, **antwoorden})


def redenen(r):
    return {e["id"]: reden for e, reden in r.weggelaten}


# ---- A. Rijksbeleid 4.6: sleutelbeheer "bij voorkeur" bij de klant (poort 3: geen "moet")


def test_a_sleutelbeheer_bij_voorkeur_is_gunning_en_geen_eis():
    r = run()
    assert "KEY-01" in ids(r.gunning)
    assert "KEY-01" not in ids(r.eisen)


def test_a_sleutelbeheer_wordt_geen_eis_door_bijzondere_persoonsgegevens():
    r = run(bijzondere_persoonsgegevens=True)
    assert "KEY-01" in ids(r.gunning)
    assert not {"ABRO-02", "KEY-01"} & ids(r.eisen)


def test_a_sleutelbeheer_is_pas_een_eis_bij_gerubriceerd():
    r = run(gerubriceerd=True)
    assert "ABRO-02" in ids(r.eisen)
    assert "KEY-01" in ids(r.gunning)


def test_a_bron_van_sleutelbeheer_is_geen_wet():
    for i in ("KEY-01", "ABRO-02"):
        assert next(e for e in BIB["eisen"] if e["id"] == i)["basis"] == "referentie"


# ---- B. DICTU 5.4.2: uitsluitend Europees personeel (poort 7: herkomst, herkomstladder)


def test_b_personeel_wordt_functionele_eis_plus_gunningscriterium():
    r = run(beheertoegang_leverancier=True)
    assert "PERS-01" in ids(r.eisen)
    assert "PERS-02" in ids(r.gunning)


def test_b_geen_enkele_eis_in_het_advies_gaat_over_herkomst():
    r = run(beheertoegang_leverancier=True, kritieke_entiteit=True, bbn="bbn3")
    gevoelig = {e["id"] for e in BIB["eisen"] if e.get("gevoelig")}
    assert gevoelig  # er zijn gevoelige items...
    assert not gevoelig & ids(r.eisen)  # ...maar geen enkel is een eis


def test_b_functionele_eis_noemt_geen_nationaliteit():
    tekst = next(e for e in BIB["eisen"] if e["id"] == "PERS-01")["tekst"].lower()
    assert "burger" not in tekst and "nationaliteit" not in tekst


# ---- C. ABRO 5.1.4: gegevens in Nederland (poort 3 en 4: Rijk, alleen gerubriceerd)


def test_c_abro_valt_weg_zonder_gerubriceerde_scope():
    r = run(gerubriceerd=False)
    assert "gerubriceerd = ja" in redenen(r)["ABRO-01"]
    assert "ABRO-01" not in ids(r.eisen)


def test_c_abro_is_eis_bij_gerubriceerd():
    assert "ABRO-01" in ids(run(gerubriceerd=True).eisen)


def test_c_abro_onbekend_is_open_vraag_en_geen_stilzwijgend_weglaten():
    r = run(gerubriceerd="onbekend")
    assert "gerubriceerd" in r.open
    assert "ABRO-01" in ids(r.open["gerubriceerd"])


# ---- D. IBD PLC basisset: gegevens binnen de EER (poort 6: GIBIT regelt het niet)


@pytest.mark.parametrize("seal", ["SEAL-1", "SEAL-2", "SEAL-3", "SEAL-4"])
def test_d_locatie_geldt_op_elk_niveau(seal):
    assert "LOC-01" in ids(run(seal=seal).eisen)


def test_d_locatie_blijft_een_eis_ook_met_gibit():
    r = run(gibit=True)
    assert "LOC-01" in ids(r.eisen)
    assert "LOC-01" not in ids(r.via_gibit)


def test_d_locatie_is_een_eis_aan_de_locatie_en_niet_aan_de_herkomst():
    eis = next(e for e in BIB["eisen"] if e["id"] == "LOC-01")
    assert eis["basis"] == "baseline" and not eis.get("gibit") and not eis.get("gevoelig")


def test_d_locatie_vervalt_bij_een_licentie_zonder_gegevens_bij_de_leverancier():
    r = run(dienstmodel="licentie")
    assert "dienstmodel" in redenen(r)["LOC-01"]


# ---- De zes nieuwe scope-feiten


@pytest.mark.parametrize(
    "feit",
    ["kritieke_entiteit", "gerubriceerd", "jurisdictie_keten", "vervangbaarheid", "portabiliteit", "bbn"]
    + ["verbonden_apparaten"],
)
def test_nieuw_feit_heeft_een_bron(feit):
    assert pilot.herkomst(feit, BIB, FEITDEFS), feit


def test_jurisdictie_keten_levert_melden_en_aanvechten_voor_alle_leveranciers():
    r = run(jurisdictie_keten=True)
    assert "JUR-01" in ids(r.eisen)
    assert "JUR-02" in ids(r.aandacht)
    assert not next(e for e in BIB["eisen"] if e["id"] == "JUR-01").get("gevoelig")


def test_lage_portabiliteit_en_vervangbaarheid_zwaarder_dan_hoge():
    laag = run(portabiliteit="laag", vervangbaarheid="laag")
    hoog = run(portabiliteit="hoog", vervangbaarheid="hoog")
    assert {"AUT-01", "AUT-02"} <= ids(laag.eisen)
    assert not {"AUT-01", "AUT-02"} & ids(hoog.eisen)


def test_verbonden_apparaten_is_wettelijke_ondergrens_op_elk_niveau():
    assert "APP-01" in ids(run(seal="SEAL-1", verbonden_apparaten=True).eisen)


def test_kritieke_entiteit_en_bbn_geven_aandachtspunt_en_geen_eis():
    r = run(kritieke_entiteit=True, bbn="bbn3")
    assert {"KRIT-01", "BBN-01"} <= ids(r.aandacht)
    assert not {"KRIT-01", "BBN-01"} & ids(r.eisen)


# ---------------------------------------------------------------- BBN volgt de VNG-matrix


def test_bbn_gaat_voor_seal_bij_vng_eisen():
    eis = {
        "id": "X",
        "type": "eis",
        "basis": "baseline",
        "levels": ["SEAL-2", "SEAL-3", "SEAL-4"],
        "wens": ["SEAL-1"],
        "bbn": {"eis": ["bbn2", "bbn3"], "wens": ["bbn1"]},
        "als": {},
    }
    assert pilot.beoordeel(eis, "SEAL-1", {}).status == "wens"  # onbekend BBN: het SEAL-niveau telt
    assert pilot.beoordeel(eis, "SEAL-1", {"bbn": "bbn2"}).status == "eis"  # bekend BBN gaat voor
    assert pilot.beoordeel(eis, "SEAL-3", {"bbn": "bbn1"}).status == "wens"


def test_vng_kandidaten_dragen_de_bbn_matrix():
    vng = [e for e in BIB["eisen"] if e["source"] == "handreiking-cloud" and e.get("kandidaat")]
    assert vng and all("bbn" in e for e in vng)


def test_bbn_vraag_noemt_de_vng_eisen_als_herkomst():
    h = pilot.herkomst("bbn", BIB, FEITDEFS)
    assert sum(1 for x in h if x["source"] == "handreiking-cloud") > 40
