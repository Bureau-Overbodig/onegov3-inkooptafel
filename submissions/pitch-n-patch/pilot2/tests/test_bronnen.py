"""Doel: alle bronnen verwerkt. Elke bron uit data/sources.yaml staat in bronnen.yaml met wat ermee is gedaan,
en elke verwijzing daar klopt. Een nieuwe bron zonder verwerking laat deze test falen."""

from __future__ import annotations

import re
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
ITEMS = A.bibliotheek()
SRCS = A.sources()
REG = A.load_yaml(HERE / "bronnen.yaml")["bronnen"]
ROLLEN = {"passages", "regels", "via", "casus", "niet"}
TESTS = "\n".join(p.read_text(encoding="utf-8") for p in (HERE / "tests").glob("test_*.py"))


def test_elke_bron_staat_in_het_register():
    assert set(SRCS) - set(REG) == set(), "bron zonder verwerking: zet hem in bronnen.yaml"
    assert set(REG) - set(SRCS) == set(), "onbekende bron in bronnen.yaml"


@pytest.mark.parametrize("sid", sorted(REG))
def test_verwerking_klopt(sid):
    r = REG[sid]
    rol = set(r["rol"])
    assert rol and rol <= ROLLEN, f"{sid}: rol moet uit {sorted(ROLLEN)} komen"
    assert r.get("hoe", "").strip(), f"{sid}: zeg hoe de bron is verwerkt"
    eigen = [it for it in ITEMS if it["source"] == sid]
    if "niet" in rol:
        assert rol == {"niet"} and not eigen, f"{sid}: 'niet' sluit andere rollen en passages uit"
    if "passages" in rol:
        assert eigen, f"{sid}: rol 'passages', maar er staat geen passage van deze bron in de bibliotheek"
    elif eigen:
        pytest.fail(f"{sid}: heeft {len(eigen)} passages, maar rol 'passages' ontbreekt")
    if "regels" in rol:
        assert r.get("waar"), f"{sid}: rol 'regels' vraagt 'waar'"
        for w in r["waar"]:
            assert verwijzing_bestaat(w), f"{sid}: verwijzing '{w}' bestaat niet"
    if "via" in rol:
        assert r.get("via"), f"{sid}: rol 'via' vraagt 'via'"
        for v in r["via"]:
            assert v in REG and "niet" not in REG[v]["rol"], f"{sid}: via '{v}' is zelf niet verwerkt"
    if "casus" in rol:
        assert (HERE / "casussen" / r["casus"]).exists(), f"{sid}: casus {r['casus']} ontbreekt"


def verwijzing_bestaat(w: str) -> bool:
    soort, _, naam = w.partition(":")
    if soort == "vraag":
        return naam in M.vragen
    if soort == "bouwsteen":
        return naam in M.bouwstenen
    if soort == "test":
        return re.search(rf"^def {re.escape(naam)}\(", TESTS, re.M) is not None
    if w == "seal":
        return True
    return (HERE.parent / w).exists()


def test_elke_passage_van_een_bron_is_gelabeld_en_gedekt():
    """Volledig voor álle bronnen: geen passage zonder label, geen soevereiniteitspassage zonder bouwsteen."""
    fouten = [c for c in A.check(M, ITEMS, SRCS) if c[0] == "FOUT"]
    assert fouten == [], fouten[:5]


def test_vergelijkingen_bij_seal_verwijzen_naar_verwerkte_bronnen():
    seal = A.load_yaml(HERE / "seal.yaml")
    for v in seal.get("vergelijking") or []:
        assert v["source"] in REG and "niet" not in REG[v["source"]]["rol"]
