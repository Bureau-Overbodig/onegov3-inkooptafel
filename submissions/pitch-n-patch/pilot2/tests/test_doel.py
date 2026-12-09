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
        M,
        M.bouwstenen["B-VERWERKER"],
        {"seal": "SEAL-2", "dienstmodel": "saas", "via_reseller": False, "persoonsgegevens": "onbekend"},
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


# Woorden die een eis tot een herkomst- of zeggenschapstoets maken. Een eis mag alleen functioneel zijn: wat de dienst
# moet doen of borgen, niet van wie de leverancier is.
HERKOMST = [
    "nationaliteit",
    "gevestigd in",
    "europees bedrijf",
    "nederlands bedrijf",
    "eigendom",
    "doorzettingsmacht",
    "zeggenschap",
    "moedermaatschappij",
]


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


# ---------------------------------------------------------------- persona-review: reseller, Data Act, op afstand

RESELLER = {
    "organisatie": "decentraal",
    "dienstmodel": "saas",
    "via_reseller": True,
    "keten_derde": True,
    "persoonsgegevens": True,
}


def test_via_een_reseller_ligt_de_verwerkersovereenkomst_bij_de_maker():
    """ECLI:NL:RBDHA:2025:241: een verwerkersovereenkomst eisen van een reseller die niet bij de gegevens kan, is
    disproportioneel. De verplichting ligt bij de maker of aanbieder; de reseller zorgt dat die er is."""
    res = A.advies(M, {**RESELLER, "seal": "SEAL-2"})
    for bid in ("B-VERWERKER", "B-KETEN"):
        assert res[bid].variant == "reseller", bid
        tekst = M.bouwstenen[bid]["varianten"]["reseller"]["tekst"].lower()
        assert "maker of aanbieder" in tekst and "reseller" in tekst, bid
        assert "RBDHA:2025:241" in res[bid].waarom, bid
    direct = A.advies(M, {**RESELLER, "via_reseller": False, "seal": "SEAL-2"})
    assert direct["B-VERWERKER"].variant == "contract" and direct["B-KETEN"].variant == "contract"
    uitspraak = A.load_yaml(HERE / "rechtspraak.yaml")["uitspraken"]["softwareone"]
    assert {"B-VERWERKER", "B-KETEN"} <= set(uitspraak["bouwstenen"])


def test_licentie_krijgt_geen_verbod_op_werking_op_afstand():
    """Vrijwel alle standaardsoftware heeft licentieactivering: een verbod is bij licenties een knock-out. Daar vragen
    we te beschrijven wat er op afstand kan en hoe je het blokkeert. Het verbod blijft bij platform en apparaten."""
    basis = {"organisatie": "decentraal", "toegang_gegevens": False, "persoonsgegevens": True, "seal": "SEAL-2"}
    zwaar = {"bijzondere_persoonsgegevens": True}
    licentie = A.advies(M, {**basis, **zwaar, "dienstmodel": "licentie", "apparaten": False})["B-OP-AFSTAND"]
    assert licentie.variant == "informatie"
    tekst = M.bouwstenen["B-OP-AFSTAND"]["varianten"]["informatie"]["tekst"]
    assert "beschrijft" in tekst and "blokkeren of uitstellen" in tekst and "bevatten geen functies" not in tekst
    assert A.advies(M, {**basis, **zwaar, "dienstmodel": "platform"})["B-OP-AFSTAND"].variant == "eis"
    met_apparaten = A.advies(M, {**basis, **zwaar, "dienstmodel": "licentie", "apparaten": True})
    assert met_apparaten["B-OP-AFSTAND"].variant == "eis"


def test_scheiding_van_omgevingen_alleen_als_de_leverancier_de_dienst_draait():
    """Een reseller van licenties draait geen omgeving: een criterium over gescheiden tenants, sleutels en back-ups
    past daar niet."""
    assert all(
        set(r["als"]["dienstmodel"]) == {"saas", "platform", "beheer"} for r in M.bouwstenen["B-SCHEIDING"]["regels"]
    )
    antw, _ = gouden_antwoorden(HERE / "gouden" / "reseller-processen-verschillend.yaml")
    assert antw["dienstmodel"] == "licentie" and antw["processen_verschillend"] is True
    assert A.advies(M, antw)["B-SCHEIDING"].status == "niet"


def test_overstap_volgt_de_termijnen_van_de_data_act():
    tekst = M.bouwstenen["B-OVERSTAP-DATAACT"]["varianten"]["contract"]["tekst"]
    for stuk in (
        "ten hoogste twee maanden",
        "ten hoogste 30 kalenderdagen",
        "art. 25 lid 4",
        "ten minste 30 dagen",
        "12 januari 2027",
    ):
        assert stuk in tekst, stuk
    assert "ten minste 30 dagen, volledige" not in tekst, "de overgangsperiode is een maximum, geen minimum"


# ---------------------------------------------------------------- persona-review: wat dit advies wel en niet is


def test_het_advies_zegt_dat_het_alleen_over_soevereiniteit_gaat():
    """Eén vaste zin, uit soevereiniteit.yaml en niet uit de code: bovenaan het advies en in de kopie."""
    zin = M.soevereiniteit["afbakening"]
    assert zin.startswith("Dit advies gaat alleen over soevereiniteit.") and "BIO2" in zin and "—" not in zin
    antw, _ = gouden_antwoorden(GOUDEN[0])
    assert A.render(M, antw).splitlines()[2] == zin
    app = (HERE / "ui" / "app.js").read_text(encoding="utf-8")
    assert "D.afbakening" in app and "Gewone informatiebeveiliging" not in app


def test_bij_persoonsgegevens_een_actiepunt_over_de_dpia_voor_de_privacy_officer():
    basis = {"organisatie": "decentraal", "dienstmodel": "saas", "seal": "SEAL-2"}
    met = A.advies(M, {**basis, "persoonsgegevens": True})["B-DPIA"]
    variant = M.bouwstenen["B-DPIA"]["varianten"][met.variant]
    assert met.status == "op" and variant["vorm"] == "voorbereiding" and "privacy" in variant["wie"].lower()
    assert "AVG art. 35" in variant["tekst"]
    assert A.advies(M, {**basis, "persoonsgegevens": False})["B-DPIA"].status == "niet"
    assert A.advies(M, {**basis, "persoonsgegevens": A.ONBEKEND})["B-DPIA"].status == "open"
