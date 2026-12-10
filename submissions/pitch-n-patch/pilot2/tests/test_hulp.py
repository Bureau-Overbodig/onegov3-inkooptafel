"""De uitleg in de pagina: één patroon.

Kort in een venstertje (data-tip of een begrip), meer op de uitlegpagina (data-uitleg naar een anker u-...).
Geen systeem-tooltips (title=), geen modaal uitlegvenster, geen tweede hulppagina.
"""

from __future__ import annotations

import re
from pathlib import Path

UI = Path(__file__).resolve().parents[1] / "ui"
APP = (UI / "app.js").read_text(encoding="utf-8")
OMG = (UI / "omgeving.js").read_text(encoding="utf-8")
HTML = (UI / "index.html").read_text(encoding="utf-8")


def test_geen_systeem_tooltips():
    """title= toont alleen bij de muis, niet bij toetsenbord of aanraken; gebruik data-tip."""
    bestanden = {"app.js": APP, "omgeving.js": OMG, "index.html": re.sub(r"<title>.*?</title>", "", HTML)}
    for naam, tekst in bestanden.items():
        assert ' title="' not in tekst, f"{naam} gebruikt nog title="


def test_een_uitlegpagina_en_geen_venster():
    assert 'id="uitleg"' not in HTML, "het modale uitlegvenster is vervangen door de uitlegpagina"
    assert 'id="v-hulp"' not in HTML, "de hulp is onderdeel van de uitlegpagina (#v-hoe)"
    assert 'id="hoe-inhoud"' in HTML, "de uitlegpagina heeft een inhoudsopgave"
    assert 'id="hoe-zoek"' in HTML, "de uitlegpagina heeft een zoekvak"


def test_elke_vaste_uitleglink_heeft_een_anker():
    """Een data-uitleg="x" springt naar id="u-x". Een tikfout zou stil naar de bovenkant springen."""
    vast = set(re.findall(r'data-(?:uitleg|meer)="([\w-]+)"', APP))
    ankers = set(re.findall(r'id="u-([\w-]+)"', APP))
    dynamisch = {s for s in vast if s.startswith(("vorm-", "b-"))}  # ankers uit een lus (vormen, begrippen)
    assert vast - dynamisch <= ankers, f"geen anker voor {sorted(vast - dynamisch - ankers)}"


def test_zijbalk_naar_bestaande_onderdelen():
    naar = re.findall(r'data-view="hoe" data-naar="([\w-]+)"', HTML)
    assert naar, "de zijbalk springt naar onderdelen van de uitleg"
    for n in naar:
        assert f'id="{n}"' in HTML or f'id="{n}"' in APP, f"zijbalk wijst naar onbekend onderdeel {n}"
