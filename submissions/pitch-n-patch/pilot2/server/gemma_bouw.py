"""Maak server/data/gemma.json uit het GEMMA-ArchiMate-model van VNG Realisatie.

    python server/gemma_bouw.py            # haalt het model op (ongeveer 13 MB)
    python server/gemma_bouw.py model.xml  # of leest een bestand dat je al hebt

Het model staat op https://github.com/VNG-Realisatie/GEMMA-Archi-repository (licentie volgens de README: EUPL).
Het uittreksel wordt lokaal gebouwd en niet in deze repository gezet: de repository vraagt CC BY of CC0 voor
gegevens, en dat past niet zonder meer bij de EUPL. Een "GEMMA procesregister" onder die naam bestaat niet;
het model koppelt referentiecomponenten via applicatieservices aan bedrijfsfuncties (en een enkele keer aan een
bedrijfsproces). Dat is de keten die hier wordt uitgelezen:

    referentiecomponent --realiseert--> applicatieservice --dient--> bedrijfsfunctie of bedrijfsproces

Per referentiecomponent komt ook de standaard-BIV uit GEMMA mee (eigenschappen Beschikbaarheid, Integriteit,
Vertrouwelijkheid), als referentie naast de eigen toets.
"""

from __future__ import annotations

import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

BRON = "https://raw.githubusercontent.com/VNG-Realisatie/GEMMA-Archi-repository/master/export/GEMMA%20release.xml"
NS = {"a": "http://www.opengroup.org/xsd/archimate/3.0/"}
XSI = "{http://www.w3.org/2001/XMLSchema-instance}type"
UIT = Path(__file__).resolve().parent / "data" / "gemma.json"
BIV = {"Beschikbaarheid": "B", "Integriteit": "I", "Vertrouwelijkheid": "V"}
PROCES = {"BusinessFunction": "bedrijfsfunctie", "BusinessProcess": "bedrijfsproces"}


def _tekst(element, naam: str) -> str:
    kind = element.find(f"a:{naam}", NS)
    return " ".join((kind.text or "").split()) if kind is not None else ""


def bouw(xml: bytes) -> dict:
    root = ET.fromstring(xml)
    eigenschap = {
        d.get("identifier"): _tekst(d, "name") for d in root.iterfind("a:propertyDefinitions/a:propertyDefinition", NS)
    }
    soort, naam, uitleg, biv = {}, {}, {}, {}
    for e in root.iterfind("a:elements/a:element", NS):
        eid = e.get("identifier")
        soort[eid], naam[eid], uitleg[eid] = e.get(XSI), _tekst(e, "name"), _tekst(e, "documentation")
        for p in e.iterfind("a:properties/a:property", NS):
            letter = BIV.get(eigenschap.get(p.get("propertyDefinitionRef"), ""))
            waarde = _tekst(p, "value")
            if letter and waarde[:1].isdigit():
                biv.setdefault(eid, {})[letter] = int(waarde[0])

    relaties: dict[str, list[tuple[str, str]]] = {}
    for r in root.iterfind("a:relationships/a:relationship", NS):
        relaties.setdefault(r.get("source"), []).append((r.get(XSI), r.get("target")))

    def doelen(bron: str, soorten: set[str], gezien: set[str] | None = None) -> set[str]:
        """Bedrijfsfuncties en -processen die een component (via zijn services) ondersteunt."""
        gezien = gezien or set()
        uit = set()
        for relatie, doel in relaties.get(bron, []):
            if doel in gezien:
                continue
            gezien.add(doel)
            if relatie == "Serving" and soort.get(doel) in PROCES:
                uit.add(doel)
            elif relatie in soorten and soort.get(doel) in {
                "ApplicationService",
                "ApplicationInterface",
                "ApplicationFunction",
            }:
                uit |= doelen(doel, {"Serving", "Realization", "Assignment"}, gezien)
        return uit

    ouder = {
        doel: bron
        for bron, lijst in relaties.items()
        for relatie, doel in lijst
        if relatie in {"Composition", "Aggregation"} and soort.get(bron) in PROCES and soort.get(doel) in PROCES
    }
    componenten, gebruikt = [], set()
    for eid, s in soort.items():
        if s != "ApplicationComponent":
            continue
        processen = sorted(doelen(eid, {"Realization", "Assignment", "Composition"}), key=lambda x: naam[x])
        if not processen and eid not in biv:
            continue
        gebruikt |= set(processen)
        componenten.append(
            {"id": eid, "naam": naam[eid], "uitleg": uitleg[eid], "biv": biv.get(eid), "processen": processen}
        )
    processen = {
        eid: {
            "naam": naam[eid],
            "uitleg": uitleg[eid],
            "soort": PROCES[soort[eid]],
            "onderdeel_van": naam.get(ouder.get(eid), ""),
        }
        for eid in sorted(gebruikt, key=lambda x: naam[x])
    }
    return {
        "bron": BRON,
        "licentie": "EUPL (VNG Realisatie, GEMMA-Archi-repository)",
        "componenten": sorted(componenten, key=lambda c: c["naam"].lower()),
        "processen": processen,
    }


def main(argv: list[str]) -> int:
    if len(argv) > 1:
        xml = Path(argv[1]).read_bytes()
    else:
        print(f"Ophalen: {BRON}")
        verzoek = urllib.request.Request(BRON, headers={"User-Agent": "pitch-n-patch-pilot2/0.1"})
        with urllib.request.urlopen(verzoek, timeout=120) as antwoord:
            xml = antwoord.read()
    gemma = bouw(xml)
    UIT.parent.mkdir(exist_ok=True)
    UIT.write_text(json.dumps(gemma, ensure_ascii=False, indent=1), encoding="utf-8")
    met_biv = sum(bool(c["biv"]) for c in gemma["componenten"])
    aantal = f"{len(gemma['componenten'])} componenten ({met_biv} met BIV)"
    print(f"{UIT}: {aantal}, {len(gemma['processen'])} bedrijfsfuncties en -processen")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
