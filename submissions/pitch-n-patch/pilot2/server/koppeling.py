"""Van de toets op procesniveau naar voorgestelde antwoorden (regels: ../toets-koppeling.yaml).

De toets zelf wordt niet nagebouwd: de berekening is toets.profile() uit tooling/inkooptafel/toets.py.
Hier staat alleen (1) het zwaarste profiel over de gekozen processen en (2) het toepassen van de koppelregels.
Het resultaat is altijd een voorstel met herkomst; een mens bevestigt het.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
sys.path.insert(0, str(REPO / "tooling"))

from inkooptafel import catalog  # noqa: E402
from inkooptafel import toets as T  # noqa: E402

ZWAARTE = ["ondersteunend", "kern", "kritiek"]


def regels() -> dict:
    return yaml.safe_load((HERE.parent / "toets-koppeling.yaml").read_text(encoding="utf-8"))


def toets_definitie() -> dict:
    """De vragen van de toets, zoals de pagina ze nodig heeft."""
    t = catalog.load("toets")
    biv = t["biv"]
    return {
        "kritikaliteit": {"waarden": t["proceskritikaliteit"]["values"], "invoer": t["proceskritikaliteit"]["inputs"]},
        "schaal": biv["scale"],
        "beschikbaarheid": {k: biv["beschikbaarheid"][k] for k in ("question", "note", "questions", "bio2_advice")},
        "integriteit": {k: biv["integriteit"][k] for k in ("question", "note", "questions", "bio2_advice")},
        "vertrouwelijkheid": {k: biv["vertrouwelijkheid"][k] for k in ("levels", "answers", "questions")},
    }


def profiel(naam: str, antwoorden: dict) -> dict:
    """Het toetsprofiel van één proces. Onbekende vragen of keuzes geven een ValueError (uit toets.py)."""
    assessment = {
        "object": naam,
        "level": "proces",
        **{
            k: antwoorden[k]
            for k in ("proceskritikaliteit", "beschikbaarheid", "integriteit", "vertrouwelijkheid")
            if antwoorden.get(k)
        },
    }
    fouten = catalog.validate("assessment", {"assessment": assessment})
    if fouten:
        raise ValueError("; ".join(fouten))
    return T.profile({"assessment": assessment})


def zwaarste(processen: list[dict], woorden: list[str]) -> dict:
    """Het zwaarste profiel over alle gekozen processen, met per onderdeel welk proces het bepaalt."""
    patroon = re.compile(r"(?<!\w)(" + "|".join(re.escape(w) for w in woorden) + r")(?!\w)", re.IGNORECASE)
    met_naam = next((p for p in processen if patroon.search(f"{p['naam']} {p['extra'].get('component', '')}")), None)
    uit = {"kritikaliteit": None, "b": None, "v": {}, "basisregistratie": bool(met_naam), "herkomst": {}}
    if met_naam:
        uit["herkomst"]["basisregistratie"] = f'"{met_naam["naam"]}" noemt een basisregistratie'
    getoetst = [p for p in processen if p["profiel"]]
    if not getoetst:
        return uit

    kritisch = [p for p in getoetst if p["profiel"]["proceskritikaliteit"] == "kritiek"]
    beoordeeld = all(p["profiel"] and p["profiel"]["proceskritikaliteit"] in ZWAARTE for p in processen)
    if kritisch or beoordeeld:
        p = kritisch[0] if kritisch else max(getoetst, key=lambda p: ZWAARTE.index(p["profiel"]["proceskritikaliteit"]))
        uit["kritikaliteit"] = p["profiel"]["proceskritikaliteit"]
        uit["herkomst"]["kritikaliteit"] = (
            f'toets op "{p["naam"]}": {uit["kritikaliteit"]} ({p["profiel"]["proceskritikaliteit_reden"]})'
        )

    if all(p["profiel"] and p["profiel"]["B"] for p in processen):
        p = max(getoetst, key=lambda p: p["profiel"]["B"])
        uit["b"] = p["profiel"]["B"]
        uit["herkomst"]["b"] = (
            f'toets op "{p["naam"]}": B{uit["b"]}, bepaald door {", ".join(p["profiel"]["B_bepaald_door"])}'
        )

    vragen = {v for p in getoetst for v in (p["toets"].get("vertrouwelijkheid") or {})}
    for v in sorted(vragen):
        ja = next((p for p in getoetst if (p["toets"].get("vertrouwelijkheid") or {}).get(v) == "ja"), None)
        if ja:
            uit["v"][v] = "ja"
            uit["herkomst"][v] = f'toets op "{ja["naam"]}": {v} is ja'
        elif all(p["toets"] and (p["toets"].get("vertrouwelijkheid") or {}).get(v) == "nee" for p in processen):
            uit["v"][v] = "nee"
            uit["herkomst"][v] = f"toets op alle processen: {v} is nee"
    return uit


def _klopt(als: dict, z: dict) -> str | None:
    """Klopt de regel bij het zwaarste profiel? Zo ja: de herkomst als tekst."""
    redenen = []
    for sleutel, gewenst in als.items():
        if sleutel == "v":
            for vraag, antwoord in gewenst.items():
                if z["v"].get(vraag) != antwoord:
                    return None
                redenen.append(z["herkomst"][vraag])
        elif sleutel == "basisregistratie":
            if z["basisregistratie"] != gewenst:
                return None
            redenen.append(z["herkomst"].get("basisregistratie", ""))
        else:
            if z[sleutel] not in gewenst:
                return None
            redenen.append(z["herkomst"][sleutel])
    return "; ".join(r for r in redenen if r)


def voorstellen(processen: list[dict], organisatie: dict) -> dict:
    """Per vraag hoogstens één voorstel: {waarde, herkomst, bron}. De eerste regel die klopt, beslist."""
    r = regels()
    uit = {}
    if organisatie.get("instellingen", {}).get("organisatie"):
        uit["organisatie"] = {
            "waarde": organisatie["instellingen"]["organisatie"],
            "bron": "uit je omgeving",
            "herkomst": f"je werkt in de omgeving van {organisatie['org_naam']}",
        }
    if not processen:
        return uit
    z = zwaarste(processen, r["basisregistraties"])
    for regel in r["regels"]:
        if regel["vraag"] in uit:
            continue
        herkomst = _klopt(regel["als"], z)
        if herkomst is not None:
            uit[regel["vraag"]] = {"waarde": regel["dan"], "herkomst": herkomst, "bron": "uit de toets op het proces"}
    return uit
