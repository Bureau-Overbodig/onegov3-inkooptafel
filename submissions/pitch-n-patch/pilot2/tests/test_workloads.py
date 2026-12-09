"""Lichte versie van workloads: één set antwoorden, voor het zwaarste proces, plus de keuze hoe je zware eisen toepast.

De SVB duidt workloads en componenten afzonderlijk (Handreiking Soevereiniteitsprofielen §2.3). Deze tests leggen
vast welke vragen over het proces gaan, en wanneer het advies de keuze voorlegt.
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))

import advies as A  # noqa: E402
from test_seal_voorstel import RUSTIG  # noqa: E402

M = A.Model.laad()

PROCESVRAGEN = {
    "persoonsgegevens",
    "bijzondere_persoonsgegevens",
    "gerubriceerd",
    "kritiek_proces",
    "continuiteit",
    "burgerimpact",
    "basisregistratie",
}


def test_procesvragen_zijn_gemarkeerd():
    assert {q for q, d in M.vragen.items() if d.get("niveau") == "proces"} == PROCESVRAGEN


def test_de_vraag_over_processen_komt_voor_de_procesvragen():
    volgorde = list(M.vragen)
    assert all(volgorde.index("processen_verschillend") < volgorde.index(q) for q in PROCESVRAGEN)


def beslis(antw):
    return A.beslis(M, M.bouwstenen["B-DIFFERENTIATIE"], antw)


def test_een_soort_proces_geen_keuze():
    assert beslis({**RUSTIG, "seal": "SEAL-2", "processen_verschillend": False}).status == "niet"


def test_verschillende_processen_zonder_zware_eisen_vastleggen():
    bes = beslis({**RUSTIG, "seal": "SEAL-2", "processen_verschillend": True})
    assert (bes.status, bes.variant) == ("op", "vastleggen")


def test_verschillende_processen_met_zware_eisen_kiezen():
    bes = beslis({**RUSTIG, "seal": "SEAL-2", "processen_verschillend": True, "kritiek_proces": True})
    assert (bes.status, bes.variant) == ("op", "zwaar")


def uitkomst(bid, antw):
    bes = A.beslis(M, M.bouwstenen[bid], antw)
    return bes.variant if bes.status == "op" else bes.status


def test_verschillende_processen_komen_in_de_aanbestedingsstukken():
    """Niet alleen een besluit vooraf: de inschrijver moet in de stukken lezen welke eisen voor welk proces gelden."""
    licht = {**RUSTIG, "seal": "SEAL-2", "processen_verschillend": True}
    zwaar = {**licht, "kritiek_proces": True}
    selectief = {**zwaar, "seal": "SEAL-4"}
    een = {**zwaar, "processen_verschillend": False}
    assert [uitkomst("B-AFBAKENING", a) for a in (licht, een)] == ["afbakening", "niet"]
    assert [uitkomst("B-HERCLASSIFICATIE", a) for a in (licht, een)] == ["contract", "niet"]
    assert [uitkomst("B-SCHEIDING", a) for a in (licht, zwaar, selectief, een)] == ["niet", "gunning", "eis", "niet"]


def test_plaatshouders_in_de_teksten():
    """De UI vult [processen] en [het zwaarste proces] in uit de classificatietoets; anders vult de inkoper ze in."""
    tekst = lambda bid: " ".join(v["tekst"] for v in M.bouwstenen[bid]["varianten"].values())  # noqa: E731
    assert "[processen]" in tekst("B-AFBAKENING")
    assert "[het zwaarste proces]" in tekst("B-SCHEIDING")
