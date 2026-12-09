"""Toetst het doel: alleen met de antwoorden op de vragen een volledig en juist advies over wat je op het gebied van
soevereiniteit in de aanbesteding opneemt. Elke test hoort bij één onderdeel van dat doel."""

from __future__ import annotations

import inspect
import itertools
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402

M = A.Model.laad()
GOUDEN = sorted((HERE / "gouden").glob("*.yaml"))
CASUSSEN = sorted((HERE / "casussen").glob("*.yaml"))


def domein(q: str) -> list:
    if q == "seal":
        return A.SEALS
    d = M.vragen[q]
    return list(d["opties"]) if d["type"] == "keuze" else [True, False]


def combinaties(vragen: set[str]):
    vragen = sorted(vragen)
    for waarden in itertools.product(*(domein(q) for q in vragen)):
        yield dict(zip(vragen, waarden, strict=True))


def gouden_antwoorden(path: Path) -> tuple[dict, dict]:
    g = A.load_yaml(path)
    antw, _ = A.lees_antwoorden(M, HERE / "casussen" / g["casus"])
    return {**antw, **g["aannames"]}, g


# ---------------------------------------------------------------- 1. alleen de vragen


def test_advies_krijgt_alleen_antwoorden():
    assert list(inspect.signature(A.advies).parameters) == ["model", "antw"]


@pytest.mark.parametrize("path", CASUSSEN, ids=lambda p: p.stem)
def test_casus_is_alleen_voorgestelde_antwoorden(path):
    data = A.load_yaml(path)
    assert set(data) <= {"naam", "seal", "antwoorden", "herkomst"}
    assert not A.controleer_antwoorden(M, data.get("antwoorden") or {}, data["seal"])
    # elk voorgesteld antwoord zegt waar het vandaan komt
    assert set(data.get("antwoorden") or {}) <= set(data.get("herkomst") or {})


def test_zelfde_antwoorden_zelfde_advies_ongeacht_herkomst():
    antw, _ = gouden_antwoorden(GOUDEN[0])
    a = {k: (v.variant, v.status) for k, v in A.advies(M, dict(antw)).items()}
    b = {k: (v.variant, v.status) for k, v in A.advies(M, dict(sorted(antw.items()))).items()}
    assert a == b


# ---------------------------------------------------------------- 2. volledig


def test_elke_soevereiniteitspassage_zit_in_een_bouwsteen():
    fouten = A.check(M, A.bibliotheek(), A.sources())
    assert not fouten, "\n".join(f"{w}: {m}" for _, w, m in fouten)


# ---------------------------------------------------------------- 3. beslist


@pytest.mark.parametrize("bid", list(M.bouwstenen))
def test_elke_bouwsteen_is_beslist_bij_elke_combinatie_van_antwoorden(bid):
    b = M.bouwstenen[bid]
    for antw in combinaties(A.afhankelijk(M, b) | {"seal"}):
        bes = A.beslis(M, b, antw)
        assert bes.status in ("op", "niet"), f"{bid} open bij {antw}: ontbreekt {bes.ontbreekt}"


def test_weet_ik_niet_wordt_een_open_punt_met_de_vraag_erbij():
    bes = A.beslis(
        M, M.bouwstenen["B-VERWERKER"], {"seal": "SEAL-2", "dienstmodel": "saas", "persoonsgegevens": "onbekend"}
    )
    assert bes.status == "open" and bes.ontbreekt == {"persoonsgegevens"}


# ---------------------------------------------------------------- 4. nodig


@pytest.mark.parametrize("q", list(M.vragen))
def test_elke_vraag_verandert_ergens_de_uitkomst(q):
    for b in M.bouwstenen.values():
        deps = A.afhankelijk(M, b)
        if q not in deps:
            continue
        for antw in combinaties((deps - {q}) | {"seal"}):
            uitkomsten = {A.beslis(M, b, {**antw, q: w}).variant for w in domein(q)}
            if len(uitkomsten) > 1:
                return
    # Of hij verandert het SEAL-voorstel (alleen gevraagd als het niveau niet vooraf vastligt).
    for kn in M.seal_afleiding["stelknoppen"].values():
        deps = A.afhankelijk(M, {"regels": kn["standen"]})
        if q not in deps:
            continue
        for antw in combinaties(deps - {q}):
            if len({A.stelknop(M, kn, {**antw, q: w})["stand"] for w in domein(q)}) > 1:
                return
    pytest.fail(f"vraag {q} verandert geen enkele uitkomst")


def test_een_volledig_beantwoorde_inkoop_heeft_geen_vragen_meer():
    for g in GOUDEN:
        antw, _ = gouden_antwoorden(g)
        assert A.nog_nodig(M, antw) == [], g.stem


def test_vervolgvragen_alleen_als_ze_nodig_zijn():
    saas = A.nog_nodig(M, {"seal": "SEAL-2", "dienstmodel": "saas", "persoonsgegevens": False})
    assert "toegang_gegevens" not in saas and "bijzondere_persoonsgegevens" not in saas
    licentie = A.nog_nodig(M, {"seal": "SEAL-2", "dienstmodel": "licentie"})
    assert "toegang_gegevens" in licentie
    # e-mail en documenten doen er alleen toe voor de rijksdienst (rijksbrede cloudbeleid §4.5)
    assert "werkplek" not in A.nog_nodig(M, {"seal": "SEAL-2", "organisatie": "decentraal", "dienstmodel": "saas"})
    assert "werkplek" in A.nog_nodig(M, {"seal": "SEAL-2", "organisatie": "rijk", "dienstmodel": "saas"})


@pytest.mark.parametrize("path", GOUDEN, ids=lambda p: p.stem)
def test_vraag_voor_vraag_geeft_hetzelfde_advies_met_minder_vragen(path):
    """Zoals de wizard: alleen vragen wat nog nodig is, in volgorde. Dezelfde uitkomst als alles invullen."""
    volledig, _ = gouden_antwoorden(path)
    antw = {"seal": volledig["seal"]}
    while nodig := A.nog_nodig(M, antw):
        assert nodig[0] in volledig, f"de wizard vraagt '{nodig[0]}', maar die doet er bij deze antwoorden niet toe"
        antw[nodig[0]] = volledig[nodig[0]]
    gesteld = len(antw) - 1
    assert gesteld <= len(M.vragen)
    assert {k: v.variant for k, v in A.advies(M, antw).items()} == {
        k: v.variant for k, v in A.advies(M, volledig).items()
    }


# ---------------------------------------------------------------- 5. juist


@pytest.mark.parametrize("path", GOUDEN, ids=lambda p: p.stem)
def test_gouden_advies(path):
    antw, g = gouden_antwoorden(path)
    assert set(g["verwacht"]) == set(M.bouwstenen), "gouden advies moet over elke bouwsteen een uitspraak doen"
    res = A.advies(M, antw)
    verschil = {
        b: (g["verwacht"][b], r.variant or r.status)
        for b, r in res.items()
        if (r.variant or r.status) != g["verwacht"][b]
    }
    assert not verschil, f"verwacht ≠ motor: {verschil}"


# ---------------------------------------------------------------- 6. alleen soevereiniteit, en netjes geformuleerd


def test_elke_bouwsteen_beantwoordt_een_soevereiniteitsvraag():
    for bid, b in M.bouwstenen.items():
        assert b["v"] and set(b["v"]) <= set(M.soevereiniteit["vragen"]), bid


HERKOMST = ["nationaliteit", "gevestigd in", "europees bedrijf", "nederlands bedrijf", "eigendom van een europe"]


def test_herkomst_is_nooit_een_eis():
    for bid, b in M.bouwstenen.items():
        for vid, var in b["varianten"].items():
            if var["vorm"] == "eis":
                assert not any(w in var["tekst"].lower() for w in HERKOMST), f"{bid}/{vid}"


def test_elke_regel_heeft_een_reden_en_elke_bouwsteen_een_reden_om_weg_te_laten():
    for bid, b in M.bouwstenen.items():
        assert b["anders"], bid
        assert all(r["waarom"] for r in b["regels"]), bid


def test_cli_rendert_elke_casus(capsys):
    for c in CASUSSEN:
        assert A.main([str(c)]) == 0
        out = capsys.readouterr().out
        assert "Bronnen van dit advies" in out and "Overwogen en niet nodig" in out
