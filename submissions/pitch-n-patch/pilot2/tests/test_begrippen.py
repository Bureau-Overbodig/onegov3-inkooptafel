"""De begrippenlijst (begrippen.yaml): één centrale plek, compleet, met bestaande bronnen, en zonder dode begrippen."""

from __future__ import annotations

import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
B = A.load_yaml(HERE / "begrippen.yaml")["begrippen"]


def _teksten(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, dict):
        for v in x.values():
            yield from _teksten(v)
    elif isinstance(x, list):
        for v in x:
            yield from _teksten(v)


# Alles wat de inkoper te lezen krijgt: vragen, bouwstenen (ook de GIBIT-teksten), de soorten tekst en de UI zelf.
CORPUS = "\n".join(
    [
        *_teksten(M.vragen),
        *_teksten(M.bouwstenen),
        *_teksten(A.VORMEN),
        A.GIBIT_RIJK,
        (HERE / "ui" / "app.js").read_text(encoding="utf-8"),
    ]
)


def _vormen(b: dict) -> list[str]:
    return [b["term"], *(b.get("ook") or [])]


def test_elk_begrip_heeft_term_en_uitleg():
    for k, b in B.items():
        assert b.get("term"), k
        assert b.get("uitleg") and len(b["uitleg"]) <= 400, f"{k}: uitleg ontbreekt of is te lang (max. 400 tekens)"
        assert set(b) <= {"term", "ook", "uitleg", "bron"}, (
            f"{k}: onbekend veld {set(b) - {'term', 'ook', 'uitleg', 'bron'}}"
        )


def test_elke_bron_bestaat():
    srcs = A.sources()
    for k, b in B.items():
        if "bron" in b:
            assert b["bron"]["source"] in srcs, f"{k}: bron {b['bron']['source']} staat niet in data/sources.yaml"
            assert b["bron"].get("locator"), f"{k}: bron zonder vindplaats"


def test_een_schrijfwijze_hoort_bij_een_begrip():
    """Anders weet de UI niet welke uitleg bij een woord hoort."""
    gezien: dict[str, str] = {}
    for k, b in B.items():
        for v in _vormen(b):
            assert v.lower() not in gezien, f"{v!r} staat bij {gezien.get(v.lower())} en bij {k}"
            gezien[v.lower()] = k


def test_elk_begrip_komt_voor():
    """Een begrip dat nergens staat, hoort niet in de lijst: de lijst legt uit wat de inkoper leest."""
    for k, b in B.items():
        assert any(re.search(rf"(?<![\w-]){re.escape(v)}(?!\w)", CORPUS, re.IGNORECASE) for v in _vormen(b)), (
            f"{k}: komt in geen vraag, tekst of scherm voor"
        )


def test_persoonsgegevens_wordt_uitgelegd():
    """Het voorbeeld uit de gebruikerstest."""
    assert "persoonsgegevens" in B
    assert re.search(r"persoonsgegevens", " ".join(_teksten(M.vragen)), re.IGNORECASE)
