"""Rechtspraak bij het advies (rechtspraak.yaml): volledig beschreven, gekoppeld aan bestaande bouwstenen, en eerlijk
over wat het team zelf heeft nagelezen."""

from __future__ import annotations

import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
R = A.load_yaml(HERE / "rechtspraak.yaml")
VELDEN = {"instantie", "datum", "kenmerk", "url", "kern", "betekenis", "bouwstenen", "gelezen_via", "nagelezen"}


def test_elke_uitspraak_is_volledig():
    for k, u in R["uitspraken"].items():
        assert set(u) == VELDEN, f"{k}: velden {set(u) ^ VELDEN}"
        for veld in ("instantie", "kenmerk", "kern", "betekenis"):
            assert u[veld].strip(), f"{k}: {veld} is leeg"
        assert u["url"].startswith("https://"), k
        assert u["datum"] == "" or re.fullmatch(r"\d{4}-\d{2}-\d{2}", u["datum"]), f"{k}: datum als JJJJ-MM-DD of leeg"
        assert isinstance(u["nagelezen"], bool), k


def test_niet_nagelezen_zegt_waar_het_vandaan_komt():
    for k, u in R["uitspraken"].items():
        if not u["nagelezen"]:
            assert u["gelezen_via"] and all(x.startswith("https://") for x in u["gelezen_via"]), k


def test_bouwstenen_bestaan():
    for k, u in R["uitspraken"].items():
        assert u["bouwstenen"], k
        for b in u["bouwstenen"]:
            assert b == "herkomst" or b in M.bouwstenen, f"{k}: onbekende bouwsteen {b}"
    for b, term in R["zoeken"].items():
        assert b in M.bouwstenen, f"zoeken: onbekende bouwsteen {b}"
        assert term.strip(), b
