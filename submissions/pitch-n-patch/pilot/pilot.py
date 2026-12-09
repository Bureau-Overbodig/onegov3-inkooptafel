"""Pilot: van SEAL-niveau + scope-feiten naar een passende, herleidbare eisenset.

Doel: onze ideeën valideren, niet een product. Wat het laat zien:

1. Alleen eisen die bij het niveau EN de scope passen; voor elke weggelaten eis een reden.
2. "Weet ik niet" wordt een open vraag, met de eisen die van het antwoord afhangen.
3. De wettelijke ondergrens valt nooit weg door het niveau.
4. Wat de GIBIT al regelt, hoef je niet opnieuw te eisen: alleen activeren.
5. Proportionaliteit uit de opdrachtwaarde (omzeteis, referentie-eis).
6. Elke regel wijst naar een bron (data/sources.yaml) met vindplaats; een kwaliteitscheck bewaakt dat.

    python pilot.py casussen/bag-purmerend.yaml
    python pilot.py casussen/bag-purmerend.yaml --seal SEAL-3
    python pilot.py casussen/bag-purmerend.yaml --antwoord persoonsgegevens=ja --antwoord gibit=ja
    python pilot.py --check                    # alleen de kwaliteitscheck op de bibliotheek
"""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
SEALS = ["SEAL-1", "SEAL-2", "SEAL-3", "SEAL-4"]
ONBEKEND = "onbekend"


def load_bibliotheek(kern: Path | None = None) -> dict:
    """De kern (bibliotheek.yaml, nagelezen) plus alle kandidaten in bibliotheek/*.yaml."""
    kern = kern or HERE / "bibliotheek.yaml"
    eisen = list(load_yaml(kern)["eisen"])
    map_ = kern.parent / "bibliotheek"
    if map_.is_dir():
        for p in sorted(map_.glob("*.yaml")):
            eisen += load_yaml(p).get("eisen") or []
    return {"eisen": eisen}


def load_yaml(path: Path) -> dict:
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def load_sources() -> dict[str, dict]:
    return {s["id"]: s for s in load_yaml(REPO / "data" / "sources.yaml")["sources"]}


# ---------------------------------------------------------------- evaluatie


def is_onbekend(value) -> bool:
    return value is None or value == ONBEKEND or value == []


def matches(value, wanted) -> bool:
    if isinstance(value, list):  # meerkeuze-feit: past als één van de gekozen waarden past
        return any(matches(v, wanted) for v in value)
    if isinstance(wanted, list):
        return value in wanted
    if isinstance(wanted, dict):
        return ("min" not in wanted or value >= wanted["min"]) and ("max" not in wanted or value <= wanted["max"])
    return value == wanted


def describe(wanted) -> str:
    if isinstance(wanted, list):
        return " of ".join(str(w) for w in wanted)
    if isinstance(wanted, dict):
        return ", ".join(f"{k} {v}" for k, v in wanted.items())
    if isinstance(wanted, bool):
        return "ja" if wanted else "nee"
    return str(wanted)


@dataclass
class Uitkomst:
    status: str  # "eis" | "wens" | "weggelaten" | "open"
    reden: str = ""
    open_feiten: list[str] = field(default_factory=list)


def toets_scope(als: dict, feiten: dict) -> Uitkomst:
    """Voldoet de scope aan de voorwaarden? Een harde mismatch gaat voor 'onbekend'."""
    onbekend = []
    for feit, wanted in (als or {}).items():
        value = feiten.get(feit, ONBEKEND)
        if is_onbekend(value):
            onbekend.append(feit)
        elif not matches(value, wanted):
            return Uitkomst("weggelaten", f"geldt alleen als {feit} = {describe(wanted)} (hier: {describe(value)})")
    if onbekend:
        return Uitkomst("open", open_feiten=onbekend)
    return Uitkomst("eis")


def niveau(eis: dict, seal: str, feiten: dict) -> tuple[bool, bool, str]:
    """(eis op dit niveau, alleen wens op dit niveau, reden als geen van beide).
    Een eis met een 'bbn'-selectie (VNG-matrix) volgt het basisbeveiligingsniveau zodra dat bekend is;
    anders, of zonder 'bbn', telt het SEAL-niveau."""
    if eis["basis"] == "wet":
        return True, False, ""
    bbn, waarde = eis.get("bbn"), feiten.get("bbn", ONBEKEND)
    if bbn and not is_onbekend(waarde):
        eis_op, wens_op, hier = bbn.get("eis") or [], bbn.get("wens") or [], waarde
    else:
        eis_op, wens_op, hier = eis.get("levels") or [], eis.get("wens") or [], seal
    if hier in eis_op:
        return True, False, ""
    if hier in wens_op:
        return False, True, ""
    alle = ", ".join(sorted(set(eis_op + wens_op)))
    return False, False, f"hoort niet bij {describe(hier)} (wel bij {alle})"


def beoordeel(eis: dict, seal: str, feiten: dict) -> Uitkomst:
    """Past deze eis bij het niveau en de scope? Op een wens-niveau wordt een eis een gunningscriterium."""
    op_niveau, alleen_wens, reden = niveau(eis, seal, feiten)
    if not op_niveau and not alleen_wens:
        return Uitkomst("weggelaten", reden)
    u = toets_scope(eis.get("als"), feiten)
    if u.status == "eis" and alleen_wens:
        return Uitkomst("wens")
    return u


@dataclass
class Resultaat:
    eisen: list[dict] = field(default_factory=list)
    via_gibit: list[dict] = field(default_factory=list)
    gunning: list[dict] = field(default_factory=list)
    aandacht: list[dict] = field(default_factory=list)
    weggelaten: list[tuple[dict, str]] = field(default_factory=list)
    open: dict[str, list[dict]] = field(default_factory=dict)  # feit -> eisen die ervan afhangen
    proportionaliteit: list[dict] = field(default_factory=list)
    naief: int = 0  # aantal items op dit niveau als je de scope negeert


def selecteer(bibliotheek: dict, seal: str, feiten: dict) -> Resultaat:
    r = Resultaat()
    gibit = feiten.get("gibit", ONBEKEND)
    for eis in bibliotheek["eisen"]:
        if eis["basis"] == "wet" or seal in (eis.get("levels") or []) or seal in (eis.get("wens") or []):
            r.naief += 1
        u = beoordeel(eis, seal, feiten)
        if u.status == "weggelaten":
            r.weggelaten.append((eis, u.reden))
            continue
        if u.status == "open":
            for f in u.open_feiten:
                r.open.setdefault(f, []).append(eis)
            continue
        if eis["type"] == "gunningscriterium" or u.status == "wens":
            r.gunning.append(eis)
        elif eis["type"] == "aandachtspunt":
            r.aandacht.append(eis)
        elif eis.get("gibit") and gibit is True:
            r.via_gibit.append(eis)
        else:
            if eis.get("gibit") and is_onbekend(gibit):
                r.open.setdefault("gibit", []).append(eis)
            r.eisen.append(eis)
    r.proportionaliteit = proportionaliteit(feiten)
    return r


def euro(bedrag: float) -> str:
    return "€ " + f"{bedrag:,.0f}".replace(",", ".")


def proportionaliteit(feiten: dict) -> list[dict]:
    regels = []
    waarde = feiten.get("opdrachtwaarde")
    if isinstance(waarde, (int, float)):
        if feiten.get("raamovereenkomst") is True:
            omzet = (
                "Stel in beginsel geen omzeteis. Bij een raamovereenkomst geldt als grens driemaal de waarde van de "
                "specifieke opdrachten die gelijktijdig worden uitgevoerd; is die niet bekend, dan driemaal de waarde "
                f"van de raamovereenkomst (**{euro(3 * waarde)}**). Reken met de eerste als dat kan."
            )
            locator = "art. 2.90 lid 3 en lid 5 onder c en d"
        else:
            omzet = (
                "Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, "
                f"en vraag ten hoogste driemaal de opdrachtwaarde: **{euro(3 * waarde)}**."
            )
            locator = "art. 2.90 lid 3 en lid 5"
        regels.append(
            {
                "regel": omzet,
                "source": "aanbestedingswet",
                "locator": locator,
                "verified": True,
                "onderdeel": "selectie",
            }
        )
        regels.append(
            {
                "regel": "Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% "
                f"van de opdrachtwaarde: **{euro(0.6 * waarde)}**.",
                "source": "gids-proportionaliteit",
                "locator": "voorschrift 3.5 G",
                "verified": True,
                "onderdeel": "selectie",
            }
        )
    if feiten.get("gezamenlijke_inkoop") is True:
        regels.append(
            {
                "regel": "Je voegt de behoefte van meerdere gemeenten samen. Motiveer in de aanbestedingsstukken "
                "waarom je niet in percelen opdeelt (toegang voor het MKB).",
                "source": "aanbestedingswet",
                "locator": "art. 1.5 lid 2 en lid 3",
                "verified": True,
                "onderdeel": "voorbereiding",
            }
        )
    return regels


# ---------------------------------------------------------------- indeling naar aanbestedingsstukken

ONDERDELEN = {
    "voorbereiding": (
        "Vóór publicatie: zelf regelen",
        "Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat.",
    ),
    "selectie": (
        "Selectieleidraad: geschiktheid van de inschrijver",
        "Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit.",
    ),
    "pve": (
        "Programma van Eisen",
        "Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving.",
    ),
    "gunning": (
        "Gunningscriteria",
        "Hier kunnen inschrijvers zich onderscheiden. Je beoordeelt een plan of beschrijving; het is geen knock-out.",
    ),
    "overeenkomst": (
        "Overeenkomst",
        "Bepalingen die in het contract komen. Wat al in de GIBIT staat, verklaar je van toepassing in plaats van "
        "het opnieuw te eisen.",
    ),
    "verantwoording": (
        "Verantwoording voor het aanbestedingsdossier",
        "Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn.",
    ),
}


def indeling(r: Resultaat) -> dict[str, list[dict]]:
    """Zet de selectie om naar de plek in de aanbesteding. Elk item komt precies één keer voor."""
    d: dict[str, list[dict]] = {k: [] for k in ONDERDELEN}
    for feit, eisen in r.open.items():
        d["voorbereiding"].append({"soort": "open", "feit": feit, "eisen": eisen})
    d["voorbereiding"] += [{"soort": "eis", "eis": e} for e in r.aandacht]
    for p in r.proportionaliteit:
        d[p["onderdeel"]].append({"soort": "regel", "regel": p})
    for e in r.eisen:
        d[e["onderdeel"]].append({"soort": "eis", "eis": e})
    d["gunning"] += [{"soort": "eis", "eis": e} for e in r.gunning]
    d["overeenkomst"] += [{"soort": "gibit", "eis": e} for e in r.via_gibit]
    d["verantwoording"] += [{"soort": "weggelaten", "eis": e, "reden": reden} for e, reden in r.weggelaten]
    return d


def item_sleutel(item: dict) -> str:
    """Korte, vergelijkbare sleutel per item (voor tests en de pariteit met de UI)."""
    if item["soort"] == "open":
        return "open:" + item["feit"]
    if item["soort"] == "regel":
        return "regel:" + item["regel"]["locator"]
    return f"{item['soort']}:{item['eis']['id']}"


# ---------------------------------------------------------------- bronnen: wat gebruikt de tool, en dit advies?

# Labels in de SVB-maatregelen ("onderliggend: BIO2 | ...") naar source-ids.
ONDERLIGGEND = {
    "BIO2": "bio2",
    "Rijksbrede Handreiking IT-sourcing": "handreikingen-ict-sourcing",
    "Cbw/Cbb": "cbw",
    "Cbw": "cbw",
    "ABRO": "abro",
    "Wwke/CER": "wwke",
    "EuroStack": "eurostack-buy-european",
    "EU": "ecsf",
}


def onderliggende_bron(eis: dict) -> str | None:
    m = re.search(r"onderliggend:\s*([^|]+)", eis.get("locator", ""))
    return ONDERLIGGEND.get(m.group(1).strip()) if m else None


def load_bronrollen() -> dict:
    return load_yaml(HERE / "bronnen.yaml")["bronnen"]


def tel_bronnen(eisen: list[dict], regels: list[dict] = ()) -> dict[str, dict[str, int]]:
    """Per bron: hoeveel items rechtstreeks, als kandidaat, via een GIBIT-artikel en als onderliggende bron."""
    tel: dict[str, dict[str, int]] = {}

    def plus(bron: str, soort: str) -> None:
        tel.setdefault(bron, {"kern": 0, "kandidaat": 0, "gibit": 0, "onderliggend": 0, "regels": 0})[soort] += 1

    for e in eisen:
        plus(e["source"], "kandidaat" if e.get("kandidaat") else "kern")
        if e.get("gibit"):
            plus("gibit", "gibit")
        if o := onderliggende_bron(e):
            plus(o, "onderliggend")
    for r in regels:
        plus(r["source"], "regels")
    return tel


def bronnen_van_advies(r: Resultaat) -> dict[str, dict[str, int]]:
    return tel_bronnen(r.eisen + r.gunning + r.aandacht + r.via_gibit, r.proportionaliteit)


def bronnenoverzicht(bibliotheek: dict, feitdefs: dict, sources: dict, rollen: dict) -> str:
    regels = [r for d in feitdefs.values() for r in d.get("regels") or []]
    tel = tel_bronnen(bibliotheek["eisen"], regels)
    L = [
        "# Bronnen: wat de tool ermee doet",
        "",
        "Gegenereerd door `pilot.py --bronnen`. Aantallen komen uit de bibliotheek; rol en toelichting uit "
        "`bronnen.yaml`.",
        "",
        "| Bron | Rol | Eisen (nagelezen / kandidaat) | Via GIBIT | Onderliggend | Regels | Toelichting |",
        "|---|---|---|---|---|---|---|",
    ]
    volgorde = ["eisen", "wet", "contract", "regels", "onderliggend", "achtergrond", "niet"]
    for sid in sorted(rollen, key=lambda i: (volgorde.index(rollen[i]["rol"]), i)):
        t = tel.get(sid, {})
        naam = sources.get(sid, {}).get("name", sid)
        url = sources.get(sid, {}).get("url")
        n = f"[{naam}]({url})" if url else naam
        L.append(
            f"| {n} | {rollen[sid]['rol']} | {t.get('kern', 0)} / {t.get('kandidaat', 0)} | {t.get('gibit', 0)} | "
            f"{t.get('onderliggend', 0)} | {t.get('regels', 0)} | {rollen[sid]['toelichting']} |"
        )
    return "\n".join(L) + "\n"


# ---------------------------------------------------------------- herkomst van de vragen


def herkomst(feit: str, bibliotheek: dict, feitdefs: dict) -> list[dict]:
    """Waarom bestaat deze vraag? Elke eis die van het antwoord afhangt, en elke regel die het gebruikt,
    met bron en vindplaats. Afgeleid uit de bibliotheek, dus altijd actueel."""
    out = []
    for e in bibliotheek["eisen"]:
        if feit in (e.get("als") or {}) or (feit == "bbn" and e.get("bbn")):
            out.append({"id": e["id"], "titel": e["titel"], "source": e["source"], "locator": e["locator"]})
        if feit == "gibit" and e.get("gibit"):
            out.append(
                {
                    "id": e["id"],
                    "titel": e["titel"] + " (activeren via GIBIT)",
                    "source": "gibit",
                    "locator": e["gibit"],
                }
            )
    for r in feitdefs.get(feit, {}).get("regels") or []:
        out.append({"id": "regel", "titel": r["regel"], "source": r["source"], "locator": r["locator"]})
    return out


def vragenlijst(bibliotheek: dict, feitdefs: dict, sources: dict) -> str:
    L = [
        "# Vragenlijst en herkomst",
        "",
        "Elke vraag bestaat omdat het antwoord een eis aan- of uitzet, of een regel stuurt. "
        "Hieronder per vraag welke, met bron en vindplaats. Gegenereerd door `pilot.py --vragen`.",
        "",
    ]
    for feit, d in feitdefs.items():
        L += [
            f"## {d['vraag']}",
            "",
            f"`{feit}` · {d['type']}" + (f": {', '.join(d['opties'])}" if d.get("opties") else ""),
            "",
            d.get("waarom", ""),
            "",
        ]
        for h in herkomst(feit, bibliotheek, feitdefs):
            naam = sources.get(h["source"], {}).get("name", h["source"])
            label = "" if h["id"] == "regel" else f"`{h['id']}` "
            L.append(f"- {label}{h['titel']}: _{naam}, {h['locator']}_")
        L.append("")
    return "\n".join(L)


# ---------------------------------------------------------------- kwaliteitscheck


def kwaliteitscheck(
    bibliotheek: dict, feitdefs: dict, sources: dict, themas: dict | None = None
) -> list[tuple[str, str, str]]:
    """Controleer de bibliotheek zelf. Geeft (niveau, id, melding); niveau is FOUT of LET OP."""
    out: list[tuple[str, str, str]] = []
    seen: set[str] = set()
    for eis in bibliotheek["eisen"]:
        i = eis.get("id", "?")
        if i in seen:
            out.append(("FOUT", i, "id komt dubbel voor"))
        seen.add(i)
        if eis.get("source") not in sources:
            out.append(("FOUT", i, f"bron '{eis.get('source')}' staat niet in data/sources.yaml"))
        if not eis.get("locator"):
            out.append(("FOUT", i, "geen vindplaats (locator): niet herleidbaar"))
        for lvl in (eis.get("levels") or []) + (eis.get("wens") or []):
            if lvl not in SEALS:
                out.append(("FOUT", i, f"onbekend niveau '{lvl}'"))
        for feit, wanted in (eis.get("als") or {}).items():
            d = feitdefs.get(feit)
            if d is None:
                out.append(("FOUT", i, f"voorwaarde op onbekend feit '{feit}'"))
            elif d["type"] in ("keuze", "meerkeuze"):
                for w in wanted if isinstance(wanted, list) else [wanted]:
                    if w not in d["opties"]:
                        out.append(("FOUT", i, f"'{w}' is geen optie van '{feit}'"))
        if eis.get("basis") == "wet" and not eis.get("verified"):
            out.append(("LET OP", i, "wettelijke eis is niet nagelezen in de wettekst"))
        if eis.get("basis") == "wet" and set(eis.get("levels", [])) != set(SEALS):
            out.append(("LET OP", i, "wettelijke eis met beperkte niveaus; de wet geldt op elk niveau"))
        if eis.get("gevoelig") == "herkomst" and eis.get("type") == "eis":
            out.append(("FOUT", i, "eis over herkomst als knock-out: juridisch gevoelig (zie pianoo-derde-landen)"))
        if eis.get("type") == "eis" and eis.get("onderdeel") not in ("pve", "overeenkomst"):
            out.append(
                ("FOUT", i, "geen onderdeel (pve of overeenkomst): onduidelijk waar de eis in de aanbesteding komt")
            )
        if eis.get("gibit") and "gibit" not in sources:
            out.append(("FOUT", i, "verwijst naar de GIBIT, maar 'gibit' staat niet in data/sources.yaml"))
        bewijs = (eis.get("bewijs") or "").lower()
        if (
            not eis.get("kandidaat")
            and any(k in bewijs for k in ("iso", "certificaat", "soc 2"))
            and not eis.get("alternatief_bewijs")
        ):
            out.append(("LET OP", i, "vraagt een certificaat zonder alternatief bewijs ('of gelijkwaardig')"))
    for feit, d in feitdefs.items():
        if themas is not None and d.get("thema") not in themas:
            out.append(("FOUT", feit, f"thema '{d.get('thema')}' hoort bij geen van de themas in feiten.yaml"))
        if not herkomst(feit, bibliotheek, feitdefs):
            out.append(("FOUT", feit, "vraag zonder bron: geen eis of regel hangt van het antwoord af"))
        for r in d.get("regels") or []:
            if r.get("source") not in sources:
                out.append(("FOUT", feit, f"regel verwijst naar onbekende bron '{r.get('source')}'"))
    return out


def controleer_casus(casus: dict, feitdefs: dict) -> list[str]:
    """Een nieuwe casus moet de bestaande vragen gebruiken, met geldige antwoorden."""
    fouten = []
    if casus.get("seal") not in SEALS:
        fouten.append(f"seal '{casus.get('seal')}' is geen SEAL-1..4")
    for feit, value in (casus.get("feiten") or {}).items():
        d = feitdefs.get(feit)
        if d is None:
            fouten.append(f"onbekend feit '{feit}' (zie feiten.yaml)")
            continue
        if is_onbekend(value):
            continue
        t = d["type"]
        if t == "ja_nee" and not isinstance(value, bool):
            fouten.append(f"'{feit}' moet ja/nee (true/false) of onbekend zijn, niet '{value}'")
        elif t == "keuze" and value not in d["opties"]:
            fouten.append(f"'{value}' is geen optie van '{feit}' ({', '.join(d['opties'])})")
        elif t == "meerkeuze" and not (isinstance(value, list) and all(v in d["opties"] for v in value)):
            fouten.append(f"'{feit}' moet een lijst uit {', '.join(d['opties'])} zijn")
        elif t == "getal" and (isinstance(value, bool) or not isinstance(value, (int, float))):
            fouten.append(f"'{feit}' moet een getal zijn")
    return fouten


# ---------------------------------------------------------------- weergave


def bron(item: dict, sources: dict) -> str:
    s = sources.get(item["source"], {})
    check = "✓ nagelezen" if item.get("verified") else "niet nagelezen"
    basis = f" · basis: {item['basis']}" if item.get("basis") else ""
    return f"_{s.get('name', item['source'])}, {item['locator']}{basis} · {check}_"


def render(casus: dict, seal: str, feiten: dict, r: Resultaat, feitdefs: dict, sources: dict) -> str:
    """Wat je in de aanbesteding opneemt over soevereiniteit, per aanbestedingsstuk."""
    L = [f"# Soevereiniteit in de aanbesteding: {casus.get('naam', 'Casus')}", ""]
    L.append(
        f"**{seal}** · {sum(not e.get('kandidaat') for e in r.eisen + r.gunning)} nagelezen eisen en gunningscriteria, "
        f"plus {sum(bool(e.get('kandidaat')) for e in r.eisen + r.gunning)} kandidaten uit de bronnen "
        f"(van {r.naief} op dit niveau); {len(r.via_gibit)} via de GIBIT, {len(r.open)} open vragen."
    )
    L.append("")
    gibit_onbekend = is_onbekend(feiten.get("gibit", ONBEKEND))
    nr = 0
    for key, items in indeling(r).items():
        if not items:
            continue
        nr += 1
        titel, uitleg = ONDERDELEN[key]
        L += [f"## {nr}. {titel}", "", f"_{uitleg}_", ""]
        kandidaten = [it for it in items if it.get("eis", {}).get("kandidaat")]
        items = [it for it in items if not it.get("eis", {}).get("kandidaat")]
        for it in items:
            soort = it["soort"]
            if soort == "open":
                d = feitdefs.get(it["feit"], {})
                L.append(f"- **Uitzoeken:** {d.get('vraag', it['feit'])}  ")
                L.append(f"  {d.get('waarom', '')} Hangt ervan af: " + ", ".join(f"`{e['id']}`" for e in it["eisen"]))
            elif soort == "regel":
                L.append(f"- {it['regel']['regel']} {bron(it['regel'], sources)}")
            elif soort == "gibit":
                e = it["eis"]
                L.append(
                    f"- **GIBIT 2025 {e['gibit']}** van toepassing verklaren: {e['titel']}. Bron: {bron(e, sources)}"
                )
            elif soort == "weggelaten":
                L.append(f"- `{it['eis']['id']}` {it['eis']['titel']}: {it['reden']}")
            else:
                e = it["eis"]
                L += [f"### {e['id']} {e['titel']}", "", f"> {e['tekst']}", ""]
                regels = []
                if key == "pve":
                    regels.append(f"Bewijs bij inschrijving: {e['bewijs']}")
                    if e.get("alternatief_bewijs"):
                        regels.append(f"Ook goed: {e['alternatief_bewijs']}")
                if e.get("kan_gunningscriterium"):
                    regels.append(f"Kan ook als gunningscriterium: {e['kan_gunningscriterium']}")
                if e.get("gibit") and gibit_onbekend:
                    regels.append(f"Of: GIBIT {e['gibit']} van toepassing verklaren, als je de GIBIT gebruikt")
                regels += [f"Waarom: {e['uitleg']}", f"Aan: {e['adressaat']} · Bron: {bron(e, sources)}"]
                L.append("  \n".join(regels))
            L.append("")
        if kandidaten and key == "verantwoording":
            L += [f"- {len(kandidaten)} kandidaat-eisen uit de bronnen passen niet bij dit niveau of deze scope.", ""]
        elif kandidaten:
            L += [f"**Aanvullende kandidaat-eisen uit de bronnen ({len(kandidaten)}, nog niet nagelezen)**", ""]
            per_thema: dict[str, list[dict]] = {}
            for it in kandidaten:
                per_thema.setdefault(it["eis"].get("thema", "Overig"), []).append(it["eis"])
            for thema in sorted(per_thema, key=lambda t: (t.startswith("Overig"), t)):
                L.append(f"- _{thema}_")
                for e in per_thema[thema]:
                    naam = sources.get(e["source"], {}).get("name", e["source"])
                    L.append(f"  - `{e['id']}` {e['titel']} ({naam})")
            L.append("")
    L += ["## Bronnen van dit advies", ""]
    tel = bronnen_van_advies(r)
    rollen = load_bronrollen()

    def naam(sid: str) -> str:
        return sources.get(sid, {}).get("name", sid)

    for sid, t in sorted(tel.items(), key=lambda kv: -sum(kv[1].values())):
        delen = [
            f"{t['kern']} nagelezen" if t["kern"] else "",
            f"{t['kandidaat']} kandidaat" if t["kandidaat"] else "",
            f"{t['gibit']} via een GIBIT-artikel" if t["gibit"] else "",
            f"onderliggend bij {t['onderliggend']}" if t["onderliggend"] else "",
            f"{t['regels']} regel(s)" if t["regels"] else "",
        ]
        L.append(f"- **{naam(sid)}**: " + ", ".join(d for d in delen if d))
    overig = [sid for sid in rollen if sid not in tel and rollen[sid]["rol"] != "niet"]
    if overig:
        L += ["", "Ook geraadpleegd, zonder bijdrage aan dit advies:", ""]
        L += [f"- {naam(sid)} ({rollen[sid]['rol']}): {rollen[sid]['toelichting']}" for sid in overig]
    niet = [sid for sid in rollen if rollen[sid]["rol"] == "niet"]
    L += ["", "Niet gebruikt: " + "; ".join(f"{naam(sid)} ({rollen[sid]['toelichting']})" for sid in niet), ""]
    L += ["## Antwoorden waarop dit advies rust", ""]
    for feit, d in feitdefs.items():
        L.append(f"- {d['vraag']} **{describe(feiten.get(feit, ONBEKEND))}**")
    L.append("")
    return "\n".join(L)


# ---------------------------------------------------------------- cli


def parse_antwoord(s: str):
    key, _, raw = s.partition("=")
    low = raw.strip().lower()
    value = {"ja": True, "nee": False, "true": True, "false": False}.get(low, raw.strip())
    if isinstance(value, str):
        try:
            value = int(value)
        except ValueError:
            pass
    return key.strip(), value


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("casus", nargs="?", type=Path)
    ap.add_argument("--seal", choices=SEALS, help="overschrijf het niveau uit de casus")
    ap.add_argument("--antwoord", action="append", default=[], metavar="FEIT=WAARDE", help="beantwoord een vraag")
    ap.add_argument("--check", action="store_true", help="alleen de kwaliteitscheck op de bibliotheek")
    ap.add_argument("--bibliotheek", type=Path, default=HERE / "bibliotheek.yaml")
    ap.add_argument("--bronnen", action="store_true", help="toon per bron wat de tool ermee doet")
    ap.add_argument("--vragen", action="store_true", help="toon alle vragen met hun herkomst (bron en vindplaats)")
    args = ap.parse_args(argv)

    bibliotheek = load_bibliotheek(args.bibliotheek)
    feitdefs = load_yaml(HERE / "feiten.yaml")["feiten"]
    sources = load_sources()

    problemen = kwaliteitscheck(bibliotheek, feitdefs, sources, load_yaml(HERE / "feiten.yaml").get("themas"))
    if args.bronnen:
        print(bronnenoverzicht(bibliotheek, feitdefs, sources, load_bronrollen()))
        return 0
    if args.vragen:
        print(vragenlijst(bibliotheek, feitdefs, sources))
        return 0
    if args.check or not args.casus:
        for niveau, i, msg in problemen:
            print(f"{niveau:7} {i}: {msg}")
        print(f"{len(bibliotheek['eisen'])} items, {sum(p[0] == 'FOUT' for p in problemen)} fout(en)")
        return 1 if any(p[0] == "FOUT" for p in problemen) else 0
    if any(p[0] == "FOUT" for p in problemen):
        for niveau, i, msg in problemen:
            print(f"{niveau:7} {i}: {msg}", file=sys.stderr)
        return 1

    casus = load_yaml(args.casus)
    feiten = dict(casus["feiten"])
    feiten.update(parse_antwoord(a) for a in args.antwoord)
    fouten = controleer_casus({**casus, "feiten": feiten}, feitdefs)
    if fouten:
        for f in fouten:
            print(f"FOUT in casus: {f}", file=sys.stderr)
        return 1
    seal = args.seal or casus["seal"]
    print(render(casus, seal, feiten, selecteer(bibliotheek, seal, feiten), feitdefs, sources))
    return 0


if __name__ == "__main__":
    sys.exit(main())
