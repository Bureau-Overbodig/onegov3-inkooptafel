"""Het SEAL-voorstel uit de antwoorden (seal-afleiding.yaml): vaste regels, een voorstel per profiel, en eerlijk over
wat onzeker is. Bron: SVB, Handreiking Soevereiniteitsprofielen §2.3-2.4.1."""

from __future__ import annotations

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
SA = M.seal_afleiding
RUSTIG = {
    "organisatie": "decentraal",
    "dienstmodel": "saas",
    "via_reseller": False,
    "keten_derde": False,
    "persoonsgegevens": False,
    "bijzondere_persoonsgegevens": False,
    "gerubriceerd": False,
    "kritiek_proces": False,
    "continuiteit": "laag",
    "burgerimpact": "laag",
    "inrichting": False,
    "vervangbaarheid": True,
    "basisregistratie": False,
}


def voorstel(**extra):
    return A.seal_voorstel(M, {**RUSTIG, **extra})


def test_vorm():
    assert SA["bron"]["source"] in A.sources()
    assert set(SA["profielen"]) == {"A", "B", "C"}
    assert {p["seal"] for p in SA["profielen"].values()} == {"SEAL-2", "SEAL-3", "SEAL-4"}, "SVB §2.4.1"
    for k, kn in SA["stelknoppen"].items():
        assert kn["titel"] and kn["standen"], k
        standen = [r["stand"] for r in kn["standen"]]
        assert standen == sorted(standen, reverse=True), f"{k}: standen van hoog naar laag"
        for r in kn["standen"]:
            assert r["stand"] in (2, 3, 4) and r["als"] and r["waarom"], k
            for q in r["als"]:
                assert q in M.vragen or q in M.afgeleid, f"{k}: onbekende vraag {q}"


def test_zes_stelknoppen_van_de_svb():
    assert len(SA["stelknoppen"]) == 6


def test_rustige_inkoop_is_profiel_a():
    v = voorstel()
    assert (v["profiel"], v["seal"], v["onzeker"]) == ("A", "SEAL-2", [])


def test_een_stand_2_blijft_profiel_a():
    assert voorstel(persoonsgegevens=True)["profiel"] == "A"
    assert voorstel(basisregistratie=True)["profiel"] == "A"


def test_samenloop_van_stand_2_wordt_profiel_b():
    v = voorstel(persoonsgegevens=True, continuiteit="midden", burgerimpact="midden")
    assert [x["stand"] for x in v["knoppen"].values()].count(2) == SA["samenloop"]
    assert (v["profiel"], v["seal"]) == ("B", "SEAL-3")


def test_stand_3_is_profiel_b():
    assert voorstel(persoonsgegevens=True, bijzondere_persoonsgegevens=True)["seal"] == "SEAL-3"
    assert voorstel(kritiek_proces=True)["seal"] == "SEAL-3"


def test_stand_4_is_profiel_c():
    assert voorstel(gerubriceerd=True)["seal"] == "SEAL-4"
    assert voorstel(kritiek_proces=True, continuiteit="hoog")["seal"] == "SEAL-4"


def test_weet_ik_niet_maakt_het_voorstel_onzeker():
    v = voorstel(gerubriceerd=A.ONBEKEND)
    assert v["seal"] == "SEAL-2" and "gerubriceerd" in v["onzeker"]


def test_zonder_niveau_vragen_we_wat_het_voorstel_nodig_heeft():
    zonder = A.nog_nodig(M, {"dienstmodel": "saas"})
    met = A.nog_nodig(M, {"seal": "SEAL-2", "dienstmodel": "saas"})
    assert "burgerimpact" in zonder and "burgerimpact" not in met


def test_seal_4_is_strenger_dan_seal_3():
    """Profiel C vraagt meer dan B (SVB C-DS-02, C-TS-04/12/13, C-OS-17): SEAL-4 mag niet hetzelfde advies geven."""
    antw = {**RUSTIG, "persoonsgegevens": True, "continuiteit": "midden"}
    drie, vier = A.advies(M, {**antw, "seal": "SEAL-3"}), A.advies(M, {**antw, "seal": "SEAL-4"})
    anders = {b for b in drie if (drie[b].status, drie[b].variant) != (vier[b].status, vier[b].variant)}
    assert {"B-SLEUTELS", "B-UITWIJK", "B-BACKUP", "B-SPREIDING"} <= anders
