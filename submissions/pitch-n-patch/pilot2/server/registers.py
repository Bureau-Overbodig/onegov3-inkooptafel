"""De registers waaruit je processen kiest: het GEMMA-model en het verwerkingsregister van de organisatie.

- GEMMA: een lokaal uittreksel (server/data/gemma.json), gemaakt met gemma_bouw.py.
- Verwerkingen: het openbare register van de organisatie zelf, live bevraagd en in het geheugen onthouden.
  registervanverwerkingen.nl is een initiatief van een bedrijf, geen officiële bron, en de zoek-URL is niet
  gedocumenteerd: valt hij weg, dan werkt de rest gewoon door.
"""

from __future__ import annotations

import json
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


def zoek_gemma(zoek: str, model: dict | None = None) -> list[dict]:
    """Referentiecomponenten waarvan de naam de zoektekst bevat, met hun bedrijfsfuncties en standaard-BIV."""
    model = model or gemma()
    naald = zoek.strip().lower()
    uit = []
    for c in model["componenten"]:
        if naald and naald not in c["naam"].lower():
            continue
        processen = [{"id": p, **model["processen"][p]} for p in c["processen"]]
        uit.append({**c, "processen": processen})
    return uit[:40]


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
