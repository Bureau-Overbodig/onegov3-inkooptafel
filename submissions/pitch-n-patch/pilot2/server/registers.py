"""De registers waaruit je processen kiest: het GEMMA-model en het verwerkingsregister van de organisatie.

- GEMMA: een lokaal uittreksel (server/data/gemma.json), gemaakt met gemma_bouw.py.
- Verwerkingen: het openbare register van de organisatie zelf, live bevraagd en in het geheugen onthouden.
  registervanverwerkingen.nl is een initiatief van een bedrijf, geen officiële bron, en de zoek-URL is niet
  gedocumenteerd: valt hij weg, dan werkt de rest gewoon door.
"""

from __future__ import annotations

import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

GEMMA = Path(__file__).resolve().parent / "data" / "gemma.json"
PAUZE = 1.0
_laatste = 0.0
_onthouden: dict[tuple[str, str], list[dict]] = {}


class NietBeschikbaar(Exception):
    """Een register is er niet of geeft geen antwoord; de boodschap is voor de gebruiker."""


def gemma() -> dict:
    if not GEMMA.exists():
        raise NietBeschikbaar("Het GEMMA-uittreksel ontbreekt. Maak het met: python server/gemma_bouw.py")
    return json.loads(GEMMA.read_text(encoding="utf-8"))


def _rang(naam: str, naald: str) -> int:
    """Hoe goed een naam bij de zoektekst past: 0 gelijk, 1 begint ermee of heeft het als los woord, 2 bevat het."""
    naam = naam.lower()
    if naam == naald:
        return 0
    if naam.startswith(naald) or naald in re.split(r"[^0-9a-zà-ÿ]+", naam):
        return 1
    return 2 if naald in naam else 3


def zoek_gemma(zoek: str, model: dict | None = None) -> list[dict]:
    """Processen uit GEMMA als platte lijst, de beste treffer bovenaan.

    Een treffer is een bedrijfsfunctie waarvan de naam de zoektekst bevat, of die hoort bij een referentiecomponent
    (soort toepassing) waarvan de naam de zoektekst bevat. Koppelt GEMMA geen bedrijfsfunctie aan zo'n component, dan
    is de component zelf de treffer. Elke treffer draagt de standaard-BIV van zijn component.
    """
    model = model or gemma()
    naald = zoek.strip().lower()
    if len(naald) < 2:
        return []
    beste: dict[str, tuple[tuple, dict]] = {}
    for c in model["componenten"]:
        rang_c = _rang(c["naam"], naald)
        gemeen = {"bron": "gemma", "component": c["naam"], "biv": c.get("biv")}
        if not c["processen"] and rang_c < 3:
            beste[c["id"]] = (
                (rang_c, 3, c["naam"].lower()),
                {**gemeen, "verwijzing": c["id"], "naam": c["naam"], "soort": "toepassing", "uitleg": c["uitleg"]},
            )
        for pid in c["processen"]:
            proces = model["processen"][pid]
            rang_p = _rang(proces["naam"], naald)
            if min(rang_p, rang_c) == 3:
                continue
            # De naam van het proces telt het zwaarst; daarna de naam van het soort toepassing.
            sleutel = (min(rang_p, rang_c), rang_p, proces["naam"].lower())
            if pid not in beste or sleutel < beste[pid][0]:
                beste[pid] = (sleutel, {**gemeen, "verwijzing": pid, **proces})
    return [treffer for _, treffer in sorted(beste.values(), key=lambda paar: paar[0])][:25]


def haal(url: str) -> bytes:
    global _laatste
    wacht = PAUZE - (time.monotonic() - _laatste)
    if wacht > 0:
        time.sleep(wacht)
    verzoek = urllib.request.Request(
        url, headers={"User-Agent": "pitch-n-patch-pilot2/0.1", "Accept": "application/json"}
    )
    try:
        with urllib.request.urlopen(verzoek, timeout=20) as antwoord:
            return antwoord.read(5_000_000)
    finally:
        _laatste = time.monotonic()


def publiosa(url: str, data: dict) -> list[dict]:
    return [{"id": r["uuid"], "naam": r["title"], "url": f"{url}/details/{r['uuid']}"} for r in data.get("data", [])]


def opendatasoft(data: dict) -> list[dict]:
    return [
        {
            "id": r.get("naam_verwerking", ""),
            "naam": r.get("naam_verwerking", ""),
            "uitleg": r.get("hoofdproces") or "",
            "url": "",
        }
        for r in data.get("results", [])
        if r.get("naam_verwerking")
    ]


def zoek_verwerkingen(register: dict | None, zoek: str) -> dict:
    """Verwerkingen uit het openbare register van de organisatie. Geeft {bron, resultaten} of een NietBeschikbaar."""
    if not register:
        raise NietBeschikbaar(
            "Van deze organisatie is geen openbaar verwerkingsregister gevonden. Voeg het proces zelf toe."
        )
    zoek = zoek.strip()
    if len(zoek) < 2:
        raise NietBeschikbaar("Geef een zoekwoord van minstens twee letters.")
    sleutel = (register["url"], zoek.lower())
    if sleutel not in _onthouden:
        try:
            if register["soort"] == "publiosa":
                data = json.loads(haal(f"{register['url']}/search.php?{urllib.parse.urlencode({'q': zoek})}"))
                _onthouden[sleutel] = publiosa(register["url"], data)
            else:
                waar = 'search("{}")'.format(zoek.replace('"', " "))
                vraag = urllib.parse.urlencode({"where": waar, "limit": "50", "select": "naam_verwerking,hoofdproces"})
                _onthouden[sleutel] = opendatasoft(json.loads(haal(f"{register['url']}?{vraag}")))
        except (OSError, ValueError, KeyError) as fout:
            raise NietBeschikbaar(
                f"Het verwerkingsregister gaf geen antwoord ({type(fout).__name__}). "
                "Voeg het proces zelf toe of probeer het later."
            ) from None
    bron = (
        "registervanverwerkingen.nl (geen officiële bron)"
        if register["soort"] == "publiosa"
        else "open data van de gemeente"
    )
    return {"bron": bron, "resultaten": _onthouden[sleutel][:50]}


def zoek(zoek: str, register: dict | None = None, model: dict | None = None) -> dict:
    """Eén ranglijst voor het zoekveld: wat in GEMMA staat komt bovenaan, daaronder het verwerkingsregister.

    GEMMA staat boven omdat het de standaard-BIV meegeeft: zo'n proces is meteen voor een deel gescoord. Zonder
    register (None) zoeken we alleen in GEMMA; dat gebeurt terwijl je typt, omdat het register een externe bron is.
    Valt een van de twee uit, dan blijft de ander werken; wat er misging staat in "meldingen".
    """
    uit: dict = {"resultaten": [], "meldingen": []}
    try:
        uit["resultaten"] += zoek_gemma(zoek, model)
    except NietBeschikbaar as fout:
        uit["meldingen"].append(str(fout))
    if register:
        try:
            gevonden = zoek_verwerkingen(register, zoek)
            naald = zoek.strip().lower()
            rijen = sorted(gevonden["resultaten"], key=lambda r: _rang(r["naam"], naald))
            uit["resultaten"] += [
                {
                    "bron": "verwerking",
                    "verwijzing": r["id"],
                    "naam": r["naam"],
                    "soort": "verwerking",
                    "uitleg": r.get("uitleg", ""),
                    "url": r.get("url", ""),
                    "register": gevonden["bron"],
                }
                for r in rijen[:25]
            ]
        except NietBeschikbaar as fout:
            uit["meldingen"].append(str(fout))
    return uit
