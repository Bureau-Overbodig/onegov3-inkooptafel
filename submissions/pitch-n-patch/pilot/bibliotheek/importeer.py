"""Importeer kandidaat-eisen uit de gestructureerde bronnen naar de bibliotheek.

Herhaalbaar: draai `python bibliotheek/importeer.py` en de bestanden in deze map worden opnieuw geschreven.
Alles wat hier binnenkomt is een KANDIDAAT (`kandidaat: true`, `verified: false`): de tekst is uit de bron
overgenomen of samengevat, en de scope, het onderdeel en het thema zijn afgeleid met regels die hieronder
staan. Een mens leest elke kandidaat na tegen de bron voordat hij naar bibliotheek.yaml gaat.

Bronnen:
- VNG Handreiking cloud, bijlage 10: de tabel in bronnen/vng-handreiking-cloud.md (eigen samenvatting),
  met de selectieregels per BBN uit §4.3 van de handreiking.
- SVB maatregelenbibliotheek: data/svb-maatregelen.yaml in deze repository.
- Thema's: de kruistabel in bronnen/kruistabel.md (eigen koppeling).
"""

from __future__ import annotations

import re
from pathlib import Path

import yaml

HIER = Path(__file__).resolve().parent
TEAM = HIER.parents[1]
REPO = HIER.parents[3]
BRONNEN = TEAM / "bronnen"

DIENSTEN = ["saas", "paas", "iaas"]

# ------------------------------------------------------------------ thema's uit de kruistabel


def lees_kruistabel() -> tuple[list[str], dict[str, str]]:
    """Geeft de thema's in volgorde en een koppeling id -> thema (VNG, DICTU en SVB)."""
    themas, koppeling = [], {}
    for regel in (BRONNEN / "kruistabel.md").read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*\*\*(.+?)\*\*\s*\|(.*)", regel)
        if not m:
            continue
        thema, rest = m.group(1).strip(), m.group(2)
        themas.append(thema)
        kolommen = [k.strip() for k in rest.split("|")]
        if len(kolommen) < 5:
            continue
        vng = re.sub(r"\([^)]*\)", "", kolommen[1])  # nummers tussen haakjes zijn H3/H6-nummers
        for a, b in re.findall(r"\b([GSP]\d\d)(?:[–-]([GSP]?\d\d))?", vng):
            if b:  # bereik zoals G32–G38
                pre, start, eind = a[0], int(a[1:]), int(b[-2:])
                for n in range(start, eind + 1):
                    koppeling.setdefault(f"VNG-{pre}{n:02d}", thema)
            else:
                koppeling.setdefault(f"VNG-{a}", thema)
        for i in re.findall(r"\b5\.\d\.\d\b", kolommen[2]):
            koppeling.setdefault(f"DICTU-{i}", thema)
        for i in re.findall(r"\b[ABC]-(?:DS|OS|TS)-\d\d\b", kolommen[4]):
            koppeling.setdefault(f"SVB-{i}", thema)
    return themas, koppeling


# ------------------------------------------------------------------ VNG bijlage 10

# Selectieregels per BBN (VNG Handreiking cloud §4.3). BBN1..3 -> SEAL-1..3, SEAL-4 = BBN3:
# dat is een aanname van het team (zie README), de VNG legt zelf geen relatie met SEAL.
VEREIST = {
    1: ["G26-G38"],
    2: ["G01-G10", "G17-G38", "S01-S03", "S07-S10", "P01-P03", "P07-P09", "P11"],
    3: ["G01-G38", "S01-S10", "P01-P11"],
}
GEWENST = {
    1: ["G01-G10", "G17-G25", "S01-S03", "S07-S10", "P07-P09", "P11"],
    2: ["G11-G16", "S04-S06", "P04-P06"],
    3: [],
}
BBN_SEAL = {1: ["SEAL-1"], 2: ["SEAL-2"], 3: ["SEAL-3", "SEAL-4"]}


def in_bereik(code: str, bereiken: list[str]) -> bool:
    for b in bereiken:
        start, _, eind = b.partition("-")
        eind = eind or start
        if code[0] == start[0] and int(start[1:]) <= int(code[1:]) <= int(eind[1:]):
            return True
    return False


def vng(koppeling: dict[str, str], bestaand: set[str]) -> list[dict]:
    uit = []
    for regel in (BRONNEN / "vng-handreiking-cloud.md").read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*([GSP]\d\d)\s*\|(.+)\|\s*$", regel)
        if not m:
            continue
        code = m.group(1)
        type_, scope, risico, kern, aanleveren = [k.strip() for k in m.group(2).split("|")]
        eid = f"VNG-{code}"
        if eid in bestaand:
            continue
        levels = [s for n in (1, 2, 3) if in_bereik(code, VEREIST[n]) for s in BBN_SEAL[n]]
        wens = [s for n in (1, 2, 3) if in_bereik(code, GEWENST[n]) for s in BBN_SEAL[n] if s not in levels]
        als = {"dienstmodel": {"Alg": DIENSTEN, "SaaS": "saas", "PaaS/IaaS": ["paas", "iaas"]}[scope]}
        contract = re.search(r"contract|overeenkomst|sla\b|dvo", aanleveren, re.I)
        item = {
            "id": eid,
            "titel": kern[:1].upper() + kern[1:],
            "type": "eis",
            "onderdeel": "overeenkomst" if contract else "pve",
            "adressaat": "hoster" if scope == "PaaS/IaaS" else "dienstverlener",
            "levels": levels,
            "wens": wens,
            "bbn": {
                "eis": [f"bbn{n}" for n in (1, 2, 3) if in_bereik(code, VEREIST[n])],
                "wens": [
                    f"bbn{n}" for n in (1, 2, 3) if in_bereik(code, GEWENST[n]) and not in_bereik(code, VEREIST[n])
                ],
            },
            "als": als,
            "basis": "baseline",
            "source": "handreiking-cloud",
            "locator": f"bijlage 10, {code} (risico {risico}); selectie per BBN §4.3",
            "thema": koppeling.get(eid, "Overig"),
            "verified": False,
            "kandidaat": True,
            "tekst": kern[:1].upper() + kern[1:] + ".",
            "uitleg": "Kandidaat uit VNG Handreiking cloud, bijlage 10 (samengevat door het team). "
            "Formuleer de bestektekst op basis van de handreiking zelf."
            + (" De VNG noemt dit een wens." if "Wens" in type_ else ""),
            "bewijs": aanleveren,
        }
        if "Wens" in type_:  # een wens is nooit knock-out: altijd gunningscriterium
            item["wens"] = sorted(set(levels + wens))
            item["levels"] = []
            item["bbn"] = {"eis": [], "wens": sorted(set(item["bbn"]["eis"] + item["bbn"]["wens"]))}
        uit.append(item)
    return uit


# ------------------------------------------------------------------ SVB maatregelen

BASIS_SVB = {
    "baseline": "baseline",
    "referentie": "referentie",
    "wettelijk": "referentie",
    "anticiperend": "referentie",
}
HOSTING = re.compile(r"control.?plane|datacent|hardware|firmware|infrastructuur|hypervisor|landingspad|regio", re.I)


def svb(koppeling: dict[str, str], bestaand: set[str]) -> tuple[list[dict], list[dict]]:
    data = yaml.safe_load((REPO / "data" / "svb-maatregelen.yaml").read_text(encoding="utf-8"))["requirements"]
    uit, overgeslagen = [], []
    for r in data:
        if r["id"] in bestaand:
            continue
        if r["normative_status"] == "organisatiespecifiek":
            overgeslagen.append({"id": r["id"], "reden": "organisatiespecifieke aanscherping van de SVB"})
            continue
        tekst = f"{r['text']} {r['evidence']}"
        contract = re.search(r"contract|overeenkomst|sla\b|dvo", r["evidence"], re.I)
        noot = ""
        if r["normative_status"] == "wettelijk":
            noot = (
                " De SVB noemt dit wettelijk; dat geldt alleen voor wie onder die wet valt"
                " (bijv. Cbw/Wwke na aanwijzing)."
            )
        if r["normative_status"] == "anticiperend":
            noot = " De SVB noemt dit anticiperend: vooruitlopend op wetgeving."
        uit.append(
            {
                "id": r["id"],
                "titel": r["title"],
                "type": "eis",
                "onderdeel": "overeenkomst" if contract else "pve",
                "adressaat": "hoster" if HOSTING.search(tekst) else "dienstverlener",
                "levels": r["levels"],
                "als": {"dienstmodel": ["paas", "iaas"] if HOSTING.search(tekst) else DIENSTEN},
                "basis": BASIS_SVB[r["normative_status"]],
                "source": "svb-maatregelenbibliotheek",
                "locator": f"maatregel {r['id'].removeprefix('SVB-')} (profiel {r['profile']}); "
                f"onderliggend: {r['source_label']}",
                "thema": koppeling.get(r["id"], f"Overig ({r['dimension']})"),
                "sov": r.get("sov"),
                "verified": False,
                "kandidaat": True,
                "tekst": r["text"],
                "uitleg": f"Kandidaat uit de SVB-maatregelenbibliotheek (concept), dimensie {r['dimension']}." + noot,
                "bewijs": r["evidence"],
            }
        )
    return uit, overgeslagen


# ------------------------------------------------------------------ DICTU toetsingsinstrument

# Herkomstcriteria: alleen als gunningscriterium (PIANOo, derde landen; Gids Proportionaliteit).
DICTU_HERKOMST = {"5.1.1", "5.1.2", "5.1.3", "5.4.2", "5.5.2"}
# Schalen zonder duidelijke ondergrens: alleen als gunningscriterium.
DICTU_GUNNING = {"5.3.2", "5.3.3"}


def dictu(koppeling: dict[str, str]) -> list[dict]:
    uit = []
    for regel in (BRONNEN / "dictu-toetsingsinstrument.md").read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*(5\.\d\.\d)\s*\|(.+)\|\s*$", regel)
        if not m:
            continue
        nr = m.group(1)
        dimensie, criterium, vraag, hoog = [k.strip() for k in m.group(2).split("|")]
        hoog = hoog.replace("**", "")
        eid = f"DICTU-{nr}"
        item = {
            "id": eid,
            "titel": f"{criterium} ({dimensie.lower()})",
            "adressaat": "dienstverlener",
            "als": {"dienstmodel": DIENSTEN},
            "basis": "referentie",
            "source": "dictu-toetsingsinstrument",
            "locator": f"H5, criterium {nr}",
            "thema": koppeling.get(eid, "Overig"),
            "verified": False,
            "kandidaat": True,
            "tekst": f"{vraag} Beoordeel op de schaal 1-5 van DICTU; niveau 4-5: {hoog}.",
            "uitleg": "Kandidaat uit het DICTU-toetsingsinstrument (rijksinstrument voor clouddiensten, samengevat). "
            "DICTU geeft schalen, geen eisteksten.",
            "bewijs": "Beantwoording van de leidende vraag met onderbouwing.",
        }
        if nr in DICTU_HERKOMST:
            item.update(type="gunningscriterium", levels=["SEAL-3", "SEAL-4"], gevoelig="herkomst")
            item["uitleg"] += " Dit criterium gaat over de herkomst van de onderneming of het personeel: alleen als "
            item["uitleg"] += "gunningscriterium, of functioneel formuleren (zie pianoo-derde-landen)."
        elif nr in DICTU_GUNNING:
            item.update(type="gunningscriterium", levels=["SEAL-2", "SEAL-3", "SEAL-4"])
        else:  # functioneel: eis op niveau 4 bij SEAL-4, daaronder een wens (gunning)
            item.update(type="eis", onderdeel="pve", levels=["SEAL-4"], wens=["SEAL-2", "SEAL-3"])
        uit.append(item)
    return uit


# ------------------------------------------------------------------ schrijven


def schrijf(naam: str, kop: str, eisen: list[dict]) -> None:
    for e in eisen:
        for k in [k for k, v in e.items() if v in (None, [], "")]:
            del e[k]
    tekst = kop + yaml.safe_dump({"eisen": eisen}, allow_unicode=True, sort_keys=False, width=120)
    (HIER / naam).write_text(tekst, encoding="utf-8")
    print(f"{naam}: {len(eisen)} kandidaten")


def main() -> None:
    _, koppeling = lees_kruistabel()
    kern = yaml.safe_load((TEAM / "pilot" / "bibliotheek.yaml").read_text(encoding="utf-8"))["eisen"]
    bestaand = {e["id"] for e in kern}
    kop = "# GEGENEREERD door bibliotheek/importeer.py. Niet met de hand wijzigen: pas het script aan.\n"
    schrijf(
        "vng-bijlage10.yaml", kop + "# Bron: VNG Handreiking cloud, bijlage 10 en §4.3.\n", vng(koppeling, bestaand)
    )
    eisen, overgeslagen = svb(koppeling, bestaand)
    kop_svb = (
        kop
        + "# Bron: data/svb-maatregelen.yaml (SVB, concept). Overgeslagen: "
        + ", ".join(f"{o['id']} ({o['reden']})" for o in overgeslagen)
        + "\n"
    )
    schrijf("svb-maatregelen.yaml", kop_svb, eisen)
    schrijf(
        "dictu.yaml", kop + "# Bron: bronnen/dictu-toetsingsinstrument.md (samenvatting van H5).\n", dictu(koppeling)
    )


if __name__ == "__main__":
    main()
