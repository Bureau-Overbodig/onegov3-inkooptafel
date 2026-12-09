"""De voorwaardendatabank (echte aanbestedingen) als voorbeeld bij het advies: volledig gekoppeld, en nooit een bron."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
P = A.praktijk()
KOPPEL = A.load_yaml(HERE / "praktijk.yaml")


def test_elke_voorwaarde_is_gekoppeld_of_heeft_een_reden():
    """Een nieuwe voorwaarde in data/voorwaarden.yaml mag niet ongemerkt blijven."""
    gekoppeld = {i for ids in KOPPEL["bouwstenen"].values() for i in ids}
    buiten = set(KOPPEL["buiten"])
    assert not gekoppeld & buiten, "een voorwaarde is of gekoppeld of buiten"
    assert set(P["voorwaarden"]) - gekoppeld - buiten == set()
    assert (gekoppeld | buiten) - set(P["voorwaarden"]) == set(), "onbekende voorwaarde in praktijk.yaml"
    for i, b in KOPPEL["buiten"].items():
        assert b.get("reden"), f"{i}: buiten zonder reden"


def test_koppelingen_wijzen_naar_bestaande_bouwstenen_zonder_dubbelen():
    for bid, ids in KOPPEL["bouwstenen"].items():
        assert bid in M.bouwstenen, f"onbekende bouwsteen {bid}"
        assert len(ids) == len(set(ids)), f"{bid}: dubbele voorwaarde"


def test_let_op_staat_bij_een_gekoppelde_voorwaarde():
    gekoppeld = {i for ids in KOPPEL["bouwstenen"].values() for i in ids}
    assert set(KOPPEL["let_op"]) <= gekoppeld


def test_herkomsteis_uit_de_praktijk_krijgt_een_waarschuwing():
    """Het model adviseert herkomst nooit als eis. Een voorbeeld dat dat wel doet, is gemarkeerd."""
    herkomst = [i for i, x in P["voorwaarden"].items() if "Verenigde Staten" in x["text"] and "vestiging" in x["text"]]
    assert herkomst, "voorbeeld met een vestigingseis niet meer in de databank: pas deze test aan"
    for i in herkomst:
        assert i in KOPPEL["let_op"], f"{i}: herkomsteis zonder 'let op'"


def test_voorbeelden_hebben_herkomst_en_link():
    for ids in P["per"].values():
        for x in ids:
            assert x["url"].startswith("https://"), x["id"]
            assert x["tekst"] and x["opdrachtgever"]


def test_advies_noemt_voorbeelden_bij_opgenomen_bouwstenen():
    antw = {"seal": "SEAL-3", "organisatie": "decentraal", "dienstmodel": "saas", "persoonsgegevens": True}
    tekst = A.render(M, antw)
    assert "Zo vragen anderen het" in tekst
    assert "geen norm" in tekst


@pytest.mark.parametrize("seal", A.SEALS)
def test_alleen_opgenomen_bouwstenen_krijgen_voorbeelden(seal):
    """De beslissing komt uit de antwoorden. Een bouwsteen die niet wordt opgenomen, toont ook geen voorbeelden."""
    antw = {"seal": seal, "dienstmodel": "licentie", "toegang_gegevens": False}
    tekst = A.render(M, antw)
    for bid, bes in A.advies(M, antw).items():
        if bes.status != "op":
            assert f"`{bid}`" not in tekst


def test_elk_actiepunt_heeft_wie_en_wanneer():
    """Vóór publicatie is werk voor de inkoper zelf: een actiepunt met een voorstel voor wie en wanneer."""
    for bid, b in M.bouwstenen.items():
        for vid, v in b["varianten"].items():
            if v["vorm"] == "voorbereiding":
                assert v.get("wie") and v.get("wanneer"), f"{bid}/{vid}: actiepunt zonder wie of wanneer"
