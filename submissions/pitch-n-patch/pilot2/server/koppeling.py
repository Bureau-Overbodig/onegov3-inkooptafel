"""De toets op procesniveau, en hoe de uitslag bij de vragen komt.

Hier staat geen regel van onszelf:
- de toets wordt berekend door toets.profile() uit tooling/inkooptafel/toets.py (niet nagebouwd);
- welke uitslag welk antwoord voorstelt, staat in ../toets-naar-vragen.yaml en wordt toegepast door
  advies.toets_voorstel() (en in de pagina door engine.js).
- hoe de standaard-BIV uit GEMMA (schaal 1-3) op de schaal van de toets komt, staat in ../gemma-biv.yaml.
Deze module zet alleen het profiel van een proces om naar de velden die toets-naar-vragen.yaml verwacht.
Het resultaat is altijd een voorstel met herkomst; een mens bevestigt het.
"""

from __future__ import annotations

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
sys.path.insert(0, str(REPO / "tooling"))
sys.path.insert(0, str(HERE.parent))

import advies as A  # noqa: E402
from inkooptafel import catalog  # noqa: E402
from inkooptafel import toets as T  # noqa: E402


def gemma_biv() -> dict:
    """De omrekening van de standaard-BIV in GEMMA naar de schaal van de toets (gemma-biv.yaml)."""
    return A.load_yaml(HERE.parent / "gemma-biv.yaml")


def uit_gemma(biv: dict) -> dict:
    """De BIV van een GEMMA-component op de schaal van de toets: {"B": 3, "I": 4, "V": "vertrouwelijk"}."""
    regels = gemma_biv()
    return {k: regels[k].get(biv[k]) for k in "BIV" if biv.get(k) in regels[k]}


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
        "gemma_biv": gemma_biv(),
    }


BIV_DELEN = {"B": "beschikbaarheid", "I": "integriteit", "V": "vertrouwelijkheid"}
KRITIKALITEIT = ("kritiek", "kern", "ondersteunend")
V_NIVEAUS = ("openbaar", "vertrouwelijk", "geheim")


def profiel(naam: str, antwoorden: dict, standaard_biv: dict | None = None) -> dict:
    """Het toetsprofiel van één proces. Onbekende vragen of keuzes geven een ValueError (uit toets.py).

    Met antwoorden["biv_bron"] == "gemma" komt de BIV uit de standaardwaarde van GEMMA (standaard_biv, omgerekend met
    gemma-biv.yaml). Wat GEMMA niet geeft, blijft een vraag van de toets: de kritikaliteit altijd, en de
    vertrouwelijkheid als de standaardwaarde daar niets over zegt (V1 wordt "onbekend"). pr["uit_gemma"] zegt welke
    van B, I en V uit GEMMA komen.
    """
    gemma = antwoorden.get("biv_bron") == "gemma"
    if antwoorden.get("biv_bron") not in (None, "toets", "gemma"):
        raise ValueError("biv_bron: kies toets of gemma")
    if gemma and not standaard_biv:
        raise ValueError("voor dit proces heeft GEMMA geen standaard-BIV")
    om = uit_gemma(standaard_biv) if gemma else {}
    uit = [k for k in "BIV" if om.get(k) not in (None, "onbekend")]
    delen = ("proceskritikaliteit", *(deel for k, deel in BIV_DELEN.items() if k not in uit))
    assessment = {
        "object": naam,
        "level": "proces",
        **{k: antwoorden[k] for k in delen if antwoorden.get(k)},
    }
    for veld in ("basisregistratie", "formeel_kritiek"):
        if antwoorden.get(veld) not in (None, "ja", "nee", "weet-ik-niet"):
            raise ValueError(f"{veld}: kies ja, nee of weet-ik-niet")
    fouten = catalog.validate("assessment", {"assessment": assessment})
    if fouten:
        raise ValueError("; ".join(fouten))
    pr = T.profile({"assessment": assessment})
    if gemma:
        for k in uit:
            pr[k] = om[k]
            pr[f"{k}_bepaald_door"] = [f"GEMMA {k}{standaard_biv[k]}"]
        pr["biv_bron"] = "gemma"
        pr["uit_gemma"] = uit
    return pr


def uit_gemma_delen(pr: dict) -> list[str]:
    """Welke van B, I en V uit GEMMA komen. Een profiel van vóór "uit_gemma" nam ze alle drie over."""
    return pr.get("uit_gemma", list("BIV")) if pr.get("biv_bron") == "gemma" else []


def open_delen(pr: dict | None) -> list[str]:
    """Wat van K, B, I en V nog niet is bepaald: daarvoor moet de toets nog gedaan worden."""
    if not pr:
        return ["K", "B", "I", "V"]
    bepaald = {
        "K": pr["proceskritikaliteit"] in KRITIKALITEIT,
        "B": bool(pr.get("B")),
        "I": bool(pr.get("I")),
        "V": pr.get("V") in V_NIVEAUS,
    }
    return [k for k, ok in bepaald.items() if not ok]


def uitslag(proces: dict) -> dict:
    """De uitslag van één getoetst proces, in de velden van toets-naar-vragen.yaml."""
    pr, antwoorden = proces["profiel"], proces["toets"]
    keuzes = {q["id"]: q["choices"] for q in catalog.load("toets")["biv"]["beschikbaarheid"]["questions"]}
    b3 = (antwoorden.get("beschikbaarheid") or {}).get("B3")
    v = antwoorden.get("vertrouwelijkheid") or {}
    kritikaliteit = pr["proceskritikaliteit"]
    gemma = uit_gemma_delen(pr)
    return {
        "naam": proces["naam"],
        # "beoordeling-nodig": kern of ondersteunend is een oordeel dat nog ontbreekt; dan geen voorstel.
        "proceskritikaliteit": kritikaliteit if kritikaliteit in KRITIKALITEIT else "onbekend",
        "b": pr["B"],
        "i": pr.get("I"),
        # Wat uit GEMMA komt, is niet per vraag beantwoord (B3, V3, V5): daar komt dan geen voorstel uit.
        "b3": keuzes["B3"][b3] if b3 and "B" not in gemma else None,
        "v": pr["V"] if pr["V"] in V_NIVEAUS else "onbekend",
        "V3": None if "V" in gemma else v.get("V3"),
        "V5": None if "V" in gemma else v.get("V5"),
        "basisregistratie": antwoorden.get("basisregistratie"),
    }


def uitslagen(processen: list[dict]) -> list[dict]:
    return [uitslag(p) for p in processen if p["profiel"]]


def voorstellen(model: A.Model, processen: list[dict], organisatie: dict) -> dict:
    """Per vraag hoogstens één voorstel: {waarde, herkomst, bron}. De regels zijn die van toets-naar-vragen.yaml."""
    uit = {}
    if organisatie.get("instellingen", {}).get("organisatie"):
        uit["organisatie"] = {
            "waarde": organisatie["instellingen"]["organisatie"],
            "bron": "je omgeving",
            "omgeving": True,
            "herkomst": f"je werkt in de omgeving van {organisatie['org_naam']}",
        }
    getoetst = uitslagen(processen)
    if getoetst:
        t = A.toets_voorstel(model, getoetst)
        for vraag, waarde in t["antwoorden"].items():
            uit[vraag] = {"waarde": waarde, "bron": "de classificatietoets", "herkomst": t["herkomst"][vraag]}
    return uit
