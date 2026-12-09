#!/usr/bin/env python3
"""Pilot 2: van antwoorden op een handvol vragen naar wat je over soevereiniteit in de aanbesteding opneemt.

Doel (en toets voor alles hier): alleen met de antwoorden op de vragen krijgt de inkoper een volledig en juist
advies. Een casus of een bestaand aanbestedingsstuk is uitsluitend een bron van voorgestelde antwoorden.

    python advies.py casussen/bag-purmerend.yaml            # advies uit de (voorgestelde) antwoorden
    python advies.py casussen/bag-purmerend.yaml -i         # vraag voor vraag, met de casus als voorstel
    python advies.py -i                                     # nieuwe inkoop; SEAL-niveau voorgesteld aan het eind
    python advies.py -i --seal SEAL-2                       # nieuwe inkoop met een vooraf vastgesteld niveau
    python advies.py --vragen                               # elke vraag en de bouwstenen die ervan afhangen
    python advies.py --check                                # volledigheid tegen de bronnen

Geen taalmodel: beslisregels in YAML, deterministisch.
"""

from __future__ import annotations

import argparse
import sys
from dataclasses import dataclass, field
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
PILOT1 = HERE.parent / "pilot"
REPO = HERE.parents[2]

SEALS = ["SEAL-1", "SEAL-2", "SEAL-3", "SEAL-4"]
ONBEKEND = "onbekend"
VORMEN = {
    "voorbereiding": ("Vóór publicatie", "Wat je zelf vastlegt voordat de aanbesteding de markt op gaat."),
    "eis": ("Programma van Eisen", "Eisen waaraan de oplossing moet voldoen (knock-out)."),
    "gunningscriterium": ("Gunningscriteria", "Waarop je inschrijvingen onderscheidt; geen knock-out."),
    "contract": ("Overeenkomst", "Bepalingen in de (concept)overeenkomst."),
}


# ---------------------------------------------------------------- laden


def load_yaml(path: Path) -> dict:
    return yaml.safe_load(path.read_text(encoding="utf-8"))


@dataclass
class Model:
    vragen: dict
    afgeleid: dict
    bouwstenen: dict
    soevereiniteit: dict
    seal_afleiding: dict = field(default_factory=dict)
    toets: dict = field(default_factory=dict)

    @classmethod
    def laad(cls) -> Model:
        v = load_yaml(HERE / "vragen.yaml")
        return cls(
            vragen=v["vragen"],
            afgeleid=v.get("afgeleid") or {},
            bouwstenen=load_yaml(HERE / "bouwstenen.yaml")["bouwstenen"],
            soevereiniteit=load_yaml(HERE / "soevereiniteit.yaml"),
            seal_afleiding=load_yaml(HERE / "seal-afleiding.yaml"),
            toets=load_yaml(HERE / "toets-naar-vragen.yaml"),
        )


def bibliotheek() -> list[dict]:
    """De bronpassages: die van pilot 1 (kern + kandidaten) plus aanvullingen/*.yaml (bronnen die pilot 1 nog niet
    had: ECSF, CADA, CRA, GEMMA, BIO2, DORA, ...). Samen de toets voor volledigheid, en de vindplaatsen."""
    sys.path.insert(0, str(PILOT1))
    import pilot  # noqa: PLC0415

    items = pilot.load_bibliotheek()["eisen"]
    for p in sorted((HERE / "aanvullingen").glob("*.yaml")):
        items += load_yaml(p).get("eisen") or []
    return items


def praktijk() -> dict:
    """Wat inkopers in de praktijk vragen: voorwaarden uit echte aanbestedingen (data/voorwaarden.yaml), per
    bouwsteen gekoppeld in praktijk.yaml. Een voorbeeld bij het advies, geen bron ervan: de beslissingen
    veranderen er niet door."""
    vw = {x["id"]: x for x in load_yaml(REPO / "data" / "voorwaarden.yaml")["voorwaarden"]}
    koppel = load_yaml(HERE / "praktijk.yaml")
    let_op = koppel.get("let_op") or {}
    per: dict[str, list[dict]] = {}
    for bid, ids in koppel["bouwstenen"].items():
        per[bid] = [voorbeeld(vw[i], let_op.get(i)) for i in ids]
    return {"per": per, "buiten": koppel.get("buiten") or {}, "totaal": len(vw), "voorwaarden": vw}


def voorbeeld(x: dict, let_op: str | None) -> dict:
    v = x["vindplaats"]
    return {
        "id": x["id"],
        "soort": x["soort"],
        "titel": x.get("title") or "",
        "tekst": " ".join(x["text"].split()),
        "opdrachtgever": v.get("opdrachtgever") or v["document"],
        "aanbesteding": v.get("aanbesteding") or "",
        "document": v["document"],
        "artikel": v.get("artikel") or "",
        "url": v["url"],
        "datum": str(v.get("datum") or ""),
        "model": x["herkomst"] == "modelvoorwaarde",
        "let_op": let_op,
    }


def sources() -> dict[str, dict]:
    return {s["id"]: s for s in load_yaml(REPO / "data" / "sources.yaml")["sources"]}


# ---------------------------------------------------------------- beslissen (True, False, None = onbekend)


def is_onbekend(x) -> bool:
    return x is None or x == ONBEKEND


def feit(model: Model, naam: str, antw: dict) -> tuple[object, set[str]]:
    """Waarde van een vraag of afgeleid feit, plus de vragen die nog ontbreken als hij onbekend is."""
    if naam in model.afgeleid:
        ontbreekt: set[str] = set()
        for conj in model.afgeleid[naam]["of"]:
            w, o = voldoet(model, conj, antw)
            if w is True:
                return True, set()
            if w is None:
                ontbreekt |= o
        return (None, ontbreekt) if ontbreekt else (False, set())
    w = antw.get(naam)
    return (None, {naam}) if is_onbekend(w) else (w, set())


def voldoet(model: Model, als: dict, antw: dict) -> tuple[bool | None, set[str]]:
    """Alle voorwaarden (en). Eén harde 'nee' beslist, ook als andere onbekend zijn."""
    ontbreekt: set[str] = set()
    for naam, gewenst in als.items():
        w, o = feit(model, naam, antw)
        if w is None:
            ontbreekt |= o
            continue
        ok = w in gewenst if isinstance(gewenst, list) else w == gewenst
        if not ok:
            return False, set()
    return (None, ontbreekt) if ontbreekt else (True, set())


@dataclass
class Beslissing:
    status: str  # op | niet | open
    variant: str | None = None
    waarom: str = ""
    ontbreekt: set[str] = field(default_factory=set)
    mogelijk: list[str] = field(default_factory=list)  # bij open: de varianten die nog kunnen
    regel: int | None = None  # welke regel besliste (of open liet); None = geen regel paste


def beslis(model: Model, b: dict, antw: dict) -> Beslissing:
    for i, regel in enumerate(b["regels"]):
        w, o = voldoet(model, regel["als"], antw)
        if w is True:
            return Beslissing("op", regel["dan"], regel["waarom"], regel=i)
        if w is None:
            mogelijk = []
            for r in b["regels"][i:]:
                if voldoet(model, r["als"], antw)[0] is not False and r["dan"] not in mogelijk:
                    mogelijk.append(r["dan"])
            return Beslissing("open", None, regel["waarom"], o, mogelijk, regel=i)
    return Beslissing("niet", None, b["anders"])


def advies(model: Model, antw: dict) -> dict[str, Beslissing]:
    """Het hele advies, uitsluitend uit de antwoorden (inclusief 'seal')."""
    return {bid: beslis(model, b, antw) for bid, b in model.bouwstenen.items()}


def nog_nodig(model: Model, antw: dict, gevraagd: set[str] = frozenset()) -> list[str]:
    """De vragen die nog iets beslissen, in vraagvolgorde. Wat al gevraagd is ('weet ik niet'), niet opnieuw.
    Zonder vooraf bepaald SEAL-niveau tellen ook de vragen mee die het SEAL-voorstel nog kunnen verhogen."""
    nodig: set[str] = set()
    for bes in advies(model, antw).values():
        if bes.status == "open":
            nodig |= bes.ontbreekt
    if is_onbekend(antw.get("seal")):
        nodig |= set(seal_voorstel(model, antw)["onzeker"])
    return [v for v in model.vragen if v in nodig and v not in gevraagd]


def stelknop(model: Model, knop: dict, antw: dict) -> dict:
    """De stand van één stelknop: de eerste regel (van hoog naar laag) die klopt. Een regel die open blijft door een
    ontbrekend antwoord, maakt de stand alleen onzeker als hij een hogere stand geeft dan de geldende. 'hoger' zijn
    die open regels: [stand, vragen]."""
    stand, regel, open_regels = 1, None, []
    for i, r in enumerate(knop["standen"]):
        w, o = voldoet(model, r["als"], antw)
        if w is True:
            stand, regel = r["stand"], i
            break
        if w is None:
            open_regels.append([r["stand"], sorted(o)])
    hoger = [x for x in open_regels if x[0] > stand]
    return {"stand": stand, "regel": regel, "onzeker": sorted({v for _, o in hoger for v in o}), "hoger": hoger}


def _profiel(standen: list[int], samenloop: int) -> str:
    """Hoogste stand 4 = profiel C, 3 = B; genoeg stelknoppen op stand 2 (samenloop) = B; anders A."""
    hoogst = max(standen)
    if hoogst >= 4:
        return "C"
    return "B" if hoogst == 3 or standen.count(2) >= samenloop else "A"


def seal_voorstel(model: Model, antw: dict) -> dict:
    """Een voorgesteld SEAL-niveau uit de antwoorden, via de zes stelknoppen van de SVB (seal-afleiding.yaml).
    onzeker: de vragen die een stelknop nog hoger kunnen zetten. kan_hoger: de vragen die daarmee ook het profiel
    kunnen veranderen; alleen daarvoor waarschuwen we."""
    sa = model.seal_afleiding
    knoppen = {k: stelknop(model, kn, antw) for k, kn in sa["stelknoppen"].items()}
    namen = list(knoppen)
    nu = [knoppen[k]["stand"] for k in namen]
    hoogst = [max([knoppen[k]["stand"], *[h for h, _ in knoppen[k]["hoger"]]]) for k in namen]
    profiel = _profiel(nu, sa["samenloop"])
    onzeker = sorted({v for x in knoppen.values() for v in x["onzeker"]})
    kan_hoger: set[str] = set()
    for i, k in enumerate(namen):
        for stand, vragen in knoppen[k]["hoger"]:
            # Verandert deze stand het profiel, als de andere stelknoppen blijven staan of juist ook hoger uitkomen?
            for basis in (nu, hoogst):
                zonder, met = list(basis), list(basis)
                zonder[i], met[i] = nu[i], stand
                if _profiel(met, sa["samenloop"]) != _profiel(zonder, sa["samenloop"]):
                    kan_hoger |= set(vragen)
    return {
        "seal": sa["profielen"][profiel]["seal"],
        "profiel": profiel,
        "knoppen": knoppen,
        "onzeker": onzeker,
        "kan_hoger": sorted(kan_hoger),
    }


def afhankelijk(model: Model, b: dict) -> set[str]:
    """Alle vragen waar de regels van een bouwsteen (via afgeleide feiten) naar kijken."""

    def uit(naam: str) -> set[str]:
        if naam in model.afgeleid:
            return {v for conj in model.afgeleid[naam]["of"] for k in conj for v in uit(k)}
        return {naam}

    return {v for r in b["regels"] for k in r["als"] for v in uit(k)}


# ---------------------------------------------------------------- casussen: alleen antwoorden


def lees_antwoorden(model: Model, path: Path) -> tuple[dict, dict]:
    """Een casus is een set voorgestelde antwoorden, met per antwoord waar het vandaan komt. Niets anders."""
    data = load_yaml(path)
    fouten = controleer_antwoorden(model, data.get("antwoorden") or {}, data.get("seal"))
    if fouten:
        raise SystemExit(f"{path}: " + "; ".join(fouten))
    antw = {"seal": data["seal"], **{k: v for k, v in (data.get("antwoorden") or {}).items()}}
    return antw, data.get("herkomst") or {}


# ---------------------------------------------------------------- classificatietoets als bron van voorstellen
# Een uitslag van de classificatietoets per proces stelt antwoorden voor op de procesvragen (toets-naar-vragen.yaml).
# Net als een casus: alleen voorstellen, met herkomst. Bij meerdere processen per vraag het zwaarste antwoord.

LEEG = (None, "", ONBEKEND, "weet-ik-niet")


def _past(waarde, gewenst) -> bool:
    if waarde in LEEG:
        return False
    return waarde in gewenst if isinstance(gewenst, list) else waarde == gewenst


def _gewicht(model: Model, q: str, w) -> int:
    d = model.vragen[q]
    return int(w) if d["type"] == "ja_nee" else list(d["opties"]).index(w)


def toets_voorstel(model: Model, uitslag: list[dict]) -> dict:
    """{"antwoorden", "herkomst", "processen": [{"naam", "antwoorden", "herkomst"}]}"""
    regels = model.toets["regels"]
    processen = []
    for i, p in enumerate(uitslag):
        antw, herk = {}, {}
        for q, rs in regels.items():
            for r in rs:
                if all(_past(p.get(k), w) for k, w in r["als"].items()):
                    antw[q], herk[q] = r["dan"], r["waarom"]
                    break
        processen.append({"naam": p.get("naam") or f"proces {i + 1}", "antwoorden": antw, "herkomst": herk})
    antw, herk = {}, {}
    for q in regels:
        kandidaten = [p for p in processen if q in p["antwoorden"]]
        if not kandidaten:
            continue
        zwaarst = kandidaten[0]
        for p in kandidaten[1:]:
            if _gewicht(model, q, p["antwoorden"][q]) > _gewicht(model, q, zwaarst["antwoorden"][q]):
                zwaarst = p
        antw[q] = zwaarst["antwoorden"][q]
        herk[q] = f"classificatietoets, {zwaarst['naam']}: {zwaarst['herkomst'][q]}"
    if len(processen) > 1:
        verschil = [q for q in regels if len({repr(p["antwoorden"][q]) for p in processen if q in p["antwoorden"]}) > 1]
        antw["processen_verschillend"] = bool(verschil)
        labels = ", ".join(model.vragen[q]["kort"].lower() for q in verschil)
        herk["processen_verschillend"] = (
            f"classificatietoets: de processen verschillen bij {labels}"
            if verschil
            else "classificatietoets: de processen scoren gelijk"
        )
    return {"antwoorden": antw, "herkomst": herk, "processen": processen}


def advies_per_proces(model: Model, antw: dict, processen: list[dict], seals: dict | None = None) -> dict:
    """Per bouwsteen de uitkomst per proces, alleen waar die verschilt: {bid: {naam: {"status", "variant"}}}.

    Elk proces krijgt de gedeelde antwoorden, zijn eigen procesantwoorden en (als vastgelegd) zijn eigen SEAL-niveau.
    """
    per = {}
    for p in processen:
        a = {**antw, **p["antwoorden"]}
        if seals and p["naam"] in seals:
            a["seal"] = seals[p["naam"]]
        per[p["naam"]] = advies(model, a)
    verschil = {}
    for bid in model.bouwstenen:
        uit = {n: {"status": r[bid].status, "variant": r[bid].variant} for n, r in per.items()}
        if len({(u["status"], u["variant"]) for u in uit.values()}) > 1:
            verschil[bid] = uit
    return verschil


def controleer_antwoorden(model: Model, antw: dict, seal) -> list[str]:
    fouten = [] if seal in SEALS else [f"seal moet een van {SEALS} zijn"]
    for k, v in antw.items():
        q = model.vragen.get(k)
        if q is None:
            fouten.append(f"'{k}' is geen vraag")
        elif v == ONBEKEND:
            continue
        elif q["type"] == "ja_nee" and not isinstance(v, bool):
            fouten.append(f"{k}: ja/nee verwacht")
        elif q["type"] == "keuze" and v not in q["opties"]:
            fouten.append(f"{k}: kies uit {list(q['opties'])}")
    return fouten


# ---------------------------------------------------------------- volledigheid: elke passage in een bouwsteen


def v_label(model: Model, item: dict) -> list[str] | None:
    s = model.soevereiniteit
    if item["id"] in s["items"]:
        return s["items"][item["id"]]
    return s["themas"].get(item.get("thema")) if item.get("thema") else None


def dekking(model: Model, items: list[dict]) -> dict[str, list[dict]]:
    """Per bouwsteen de bronpassages die hij afdekt (expliciet via 'dekt', of via het thema)."""
    per: dict[str, list[dict]] = {bid: [] for bid in model.bouwstenen}
    for it in items:
        if not v_label(model, it):
            continue
        for bid, b in model.bouwstenen.items():
            if it["id"] in (b.get("dekt") or []) or it.get("thema") in (b.get("themas") or []):
                per[bid].append(it)
    return per


def check(model: Model, items: list[dict], srcs: dict) -> list[tuple[str, str, str]]:
    out = []
    ids = {i["id"]: i for i in items}
    gedekt = {it["id"] for lst in dekking(model, items).values() for it in lst}
    for it in items:
        lab = v_label(model, it)
        if lab is None:
            out.append(("FOUT", it["id"], "geen soevereiniteitslabel (soevereiniteit.yaml): hoort het erbij of niet?"))
        elif lab and it["id"] not in gedekt:
            out.append(("FOUT", it["id"], f"raakt {', '.join(lab)} maar geen bouwsteen dekt het: advies onvolledig"))
    for bid, b in model.bouwstenen.items():
        if not set(b["v"]) <= set(model.soevereiniteit["vragen"]):
            out.append(("FOUT", bid, "v moet uit V1–V5 komen"))
        for d in b.get("dekt") or []:
            if d not in ids:
                out.append(("FOUT", bid, f"dekt onbekend item {d}"))
            elif not v_label(model, ids[d]):
                out.append(("FOUT", bid, f"dekt {d}, maar dat valt buiten soevereiniteit"))
        for t in b.get("themas") or []:
            if t not in model.soevereiniteit["themas"]:
                out.append(("FOUT", bid, f"onbekend thema '{t}'"))
        for br in b.get("bronnen") or []:
            if br["source"] not in srcs:
                out.append(("FOUT", bid, f"onbekende bron {br['source']}"))
        if not (b.get("dekt") or b.get("themas") or b.get("bronnen")):
            out.append(("FOUT", bid, "geen bron"))
        for r in b["regels"]:
            if r["dan"] not in b["varianten"]:
                out.append(("FOUT", bid, f"regel verwijst naar onbekende variant {r['dan']}"))
            for k in r["als"]:
                if k not in model.vragen and k not in model.afgeleid and k != "seal":
                    out.append(("FOUT", bid, f"regel gebruikt onbekend feit {k}"))
        vormen = [v["vorm"] for v in b["varianten"].values()]
        for vid, var in b["varianten"].items():
            if vormen.count(var["vorm"]) > 1 and not var.get("label"):
                out.append(
                    ("FOUT", bid, f"variant {vid}: twee varianten van dezelfde soort hebben elk een label nodig")
                )
            if var["vorm"] not in VORMEN:
                out.append(("FOUT", bid, f"variant {vid}: onbekende vorm {var['vorm']}"))
    for q, d in model.vragen.items():
        if not d.get("kort"):
            out.append(("FOUT", q, "vraag zonder kort label (voor tabellen en uitleg)"))
        seal_deps = {
            v
            for kn in model.seal_afleiding["stelknoppen"].values()
            for v in afhankelijk(model, {"regels": kn["standen"]})
        }
        if q not in seal_deps and not any(q in afhankelijk(model, b) for b in model.bouwstenen.values()):
            out.append(("FOUT", q, "vraag waar geen bouwsteen en geen stelknop van afhangt"))
    return out


# ---------------------------------------------------------------- weergave


def bronnen_van(model: Model, bid: str, per: dict, srcs: dict) -> list[str]:
    b = model.bouwstenen[bid]
    regels, kandidaten = [], {}
    for it in per[bid]:
        if it.get("kandidaat"):
            kandidaten[it["source"]] = kandidaten.get(it["source"], 0) + 1
        else:
            regels.append(f"{srcs.get(it['source'], {}).get('name', it['source'])}, {it['locator']}")
    regels += [f"{srcs.get(x['source'], {}).get('name', x['source'])}, {x['locator']}" for x in b.get("bronnen") or []]
    regels += [
        f"{srcs.get(s, {}).get('name', s)}: {n} passage(s), nog niet nagelezen" for s, n in sorted(kandidaten.items())
    ]
    return list(dict.fromkeys(regels))


VOORBEELDEN_ZICHTBAAR = 3
VOORBEELD_MAX = 420
SOORT_KORT = {"eis": "eis", "gunningscriterium": "gunningscriterium", "contractclausule": "contractclausule"}


def voorbeeld_regel(x: dict) -> str:
    plek = x["opdrachtgever"] if not x["model"] else f"{x['document']} art. {x['artikel']}"
    if not x["model"] and x["aanbesteding"]:
        plek += f", {x['aanbesteding']}"
    tekst = x["tekst"] if len(x["tekst"]) <= VOORBEELD_MAX else x["tekst"][:VOORBEELD_MAX].rsplit(" ", 1)[0] + " …"
    regel = f"- _{plek}_ ({SOORT_KORT[x['soort']]}): \u201c{tekst}\u201d [bron]({x['url']})"
    return regel + (f"\n  - **Let op:** {x['let_op']}" if x["let_op"] else "")


def voorbeelden_blok(voorbeelden: list[dict]) -> list[str]:
    if not voorbeelden:
        return []
    n = len(voorbeelden)
    L = [
        f"**Zo vragen anderen het** ({n} voorbeeld{'en' if n > 1 else ''} uit echte aanbestedingen en "
        "modelvoorwaarden; ter inspiratie, geen norm):",
        "",
    ]
    L += [voorbeeld_regel(x) for x in voorbeelden[:VOORBEELDEN_ZICHTBAAR]]
    if n > VOORBEELDEN_ZICHTBAAR:
        L.append(f"- _… en {n - VOORBEELDEN_ZICHTBAAR} meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._")
    return L + [""]


def antwoord_tekst(model: Model, k: str, v) -> str:
    if is_onbekend(v):
        return "weet ik niet"
    q = model.vragen.get(k)
    if q and q["type"] == "keuze":
        return q["opties"].get(v, v)
    return {True: "ja", False: "nee"}.get(v, str(v))


GIBIT_RIJK = (
    "De GIBIT is opgesteld voor gemeenten; de rijksdienst werkt met de ARBIT-2022 (IT) of de ARVODI-2025 (diensten). "
    "Neem deze tekst op en kijk of je rijksvoorwaarden het al (deels) regelen. Ter vergelijking: de GIBIT noemt {art}."
)


def gibit_regel(b: dict, antw: dict) -> str:
    """De GIBIT is van de VNG, voor gemeenten: bij de rijksdienst alleen ter vergelijking."""
    if antw.get("organisatie") == "rijk":
        return "**GIBIT:** " + GIBIT_RIJK.format(art=b["gibit"])
    return f"**GIBIT:** {b['gibit']} regelt dit deels: verklaar het van toepassing en vul aan."


def render(model: Model, antw: dict, titel: str = "Nieuwe inkoop") -> str:
    items = bibliotheek()
    srcs = sources()
    per = dekking(model, items)
    prak = praktijk()["per"]
    res = advies(model, antw)
    vr = model.soevereiniteit["vragen"]
    op = {k: v for k, v in res.items() if v.status == "op"}
    open_ = {k: v for k, v in res.items() if v.status == "open"}
    L = [
        f"# Soevereiniteit in de aanbesteding: {titel}",
        "",
        model.soevereiniteit["afbakening"],
        "",
        f"**{antw['seal']}** · {len(op)} bouwstenen opnemen, {len(open_)} nog uit te zoeken, "
        f"{len(res) - len(op) - len(open_)} niet nodig.",
        "",
    ]
    for vorm, (kop, uitleg) in VORMEN.items():
        rij = [(k, v) for k, v in op.items() if model.bouwstenen[k]["varianten"][v.variant]["vorm"] == vorm]
        if not rij:
            continue
        L += [f"## {kop}", "", f"_{uitleg}_", ""]
        for bid, bes in rij:
            b = model.bouwstenen[bid]
            var = b["varianten"][bes.variant]
            labels = " ".join(f"{v} {vr[v]['titel']}" for v in b["v"])
            L += [f"### {b['titel']}  `{bid}` · {labels}", ""]
            L += [f"> {var['tekst']}", "", f"**Waarom:** {bes.waarom}", ""]
            if b.get("gibit") and vorm == "contract":
                L += [gibit_regel(b, antw), ""]
            L += ["**Bronnen:** " + "; ".join(bronnen_van(model, bid, per, srcs)), ""]
            L += voorbeelden_blok(prak.get(bid, []))
    if open_:
        L += ["## Nog uitzoeken vóór publicatie", ""]
        for bid, bes in open_.items():
            b = model.bouwstenen[bid]
            vragen = ", ".join(f"*{model.vragen[q]['vraag']}*" for q in sorted(bes.ontbreekt) if q in model.vragen)
            L.append(f"- **{b['titel']}** hangt af van: {vragen}. Mogelijk: {', '.join(bes.mogelijk) or 'niet nodig'}.")
        L.append("")
    L += ["## Overwogen en niet nodig", ""]
    L += [f"- {model.bouwstenen[k]['titel']}: {v.waarom}" for k, v in res.items() if v.status == "niet"]
    L += ["", "## Antwoorden waarop dit advies rust", "", f"- SEAL-niveau (vooraf bepaald): {antw['seal']}"]
    L += [f"- {q['vraag']} **{antwoord_tekst(model, k, antw.get(k))}**" for k, q in model.vragen.items() if k in antw]
    gebruikt: dict[str, int] = {}
    for bid in op:
        for it in per[bid]:
            gebruikt[it["source"]] = gebruikt.get(it["source"], 0) + 1
        for x in model.bouwstenen[bid].get("bronnen") or []:
            gebruikt[x["source"]] = gebruikt.get(x["source"], 0) + 1
    L += ["", "## Bronnen van dit advies", ""]
    L += [f"- {srcs.get(s, {}).get('name', s)}: {n}" for s, n in sorted(gebruikt.items(), key=lambda kv: -kv[1])]
    return "\n".join(L) + "\n"


def vragenlijst(model: Model) -> str:
    L = ["# Vragen en wat ervan afhangt", ""]
    for q, d in model.vragen.items():
        dep = [b["titel"] for b in model.bouwstenen.values() if q in afhankelijk(model, b)]
        L += [f"## {d['vraag']}  `{q}`", "", d["waarom"], "", "Beslist mee over: " + "; ".join(dep) + ".", ""]
    return "\n".join(L)


# ---------------------------------------------------------------- vraag voor vraag


def interactief(model: Model, antw: dict, voorstel: dict, herkomst: dict) -> dict:
    gevraagd: set[str] = set()
    while nodig := nog_nodig(model, antw, gevraagd):
        q = nodig[0]
        d = model.vragen[q]
        opties = list(d["opties"]) if d["type"] == "keuze" else ["ja", "nee"]
        print(f"\n{d['vraag']}\n  {d['waarom']}")
        if d.get("niveau") == "proces" and antw.get("processen_verschillend") is True:
            print("  Beantwoord voor het zwaarste proces dat deze dienst gebruikt.")
        if d.get("toelichting"):
            print(f"  Tip: {d['toelichting']}")
        if q in voorstel and not is_onbekend(voorstel[q]):
            print(f"  Voorstel: {antwoord_tekst(model, q, voorstel[q])} ({herkomst.get(q, 'uit het document')})")
        for i, o in enumerate(opties, 1):
            print(f"  {i}. {d['opties'][o] if d['type'] == 'keuze' else o}")
        keuze = input("  Antwoord (nummer, Enter = voorstel, ? = weet ik niet): ").strip()
        if keuze == "" and q in voorstel:
            antw[q] = voorstel[q]
        elif keuze.isdigit() and 1 <= int(keuze) <= len(opties):
            o = opties[int(keuze) - 1]
            antw[q] = o if d["type"] == "keuze" else o == "ja"
        else:
            antw[q] = ONBEKEND
        gevraagd.add(q)
    if is_onbekend(antw.get("seal")):
        antw["seal"] = vraag_seal(model, antw)
    return antw


def vraag_seal(model: Model, antw: dict) -> str:
    """Het SEAL-voorstel uit de antwoorden; de inkoper legt het vast of kiest een ander niveau."""
    v = seal_voorstel(model, antw)
    sa = model.seal_afleiding
    print(f"\nVoorgesteld SEAL-niveau: {v['seal']} (profiel {v['profiel']}, {sa['profielen'][v['profiel']]['titel']})")
    for k, kn in sa["stelknoppen"].items():
        st = v["knoppen"][k]
        waarom = kn["standen"][st["regel"]]["waarom"] if st["regel"] is not None else "geen verzwarende factor"
        print(f"  {kn['titel']}: stand {st['stand']} ({waarom})")
    if v["kan_hoger"]:
        print(f"  Kan hoger uitkomen: 'weet ik niet' bij {', '.join(v['kan_hoger'])}.")
    keuze = input(f"  Niveau (Enter = {v['seal']}, of {'/'.join(SEALS)}): ").strip().upper()
    return keuze if keuze in SEALS else v["seal"]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("casus", nargs="?", type=Path, help="bestand met voorgestelde antwoorden")
    ap.add_argument("-i", "--interactief", action="store_true", help="vraag voor vraag")
    ap.add_argument("--seal", choices=SEALS)
    ap.add_argument("--toets", type=Path, help="uitslag van de classificatietoets per proces (voorstellen)")
    ap.add_argument("--vragen", action="store_true")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args(argv)
    model = Model.laad()
    if args.check:
        out = check(model, bibliotheek(), sources())
        for niveau, wat, msg in out:
            print(f"{niveau:5} {wat}: {msg}")
        print(f"{len(model.bouwstenen)} bouwstenen, {len(model.vragen)} vragen, {len(out)} fout(en)")
        return 1 if out else 0
    if args.vragen:
        print(vragenlijst(model))
        return 0
    voorstel, herkomst, titel = {}, {}, "Nieuwe inkoop"
    if args.casus:
        data = load_yaml(args.casus)
        if "aannames" in data:  # een gouden advies: casus plus aannames is een volledige set antwoorden
            voorstel, herkomst = lees_antwoorden(model, HERE / "casussen" / data["casus"])
            titel = load_yaml(HERE / "casussen" / data["casus"]).get("naam", titel) + " (met de aannames uit gouden/)"
            voorstel.update(data["aannames"])
        else:
            voorstel, herkomst = lees_antwoorden(model, args.casus)
            titel = data.get("naam", titel)
    if args.toets:
        tv = toets_voorstel(model, load_yaml(args.toets)["processen"])
        voorstel.update(tv["antwoorden"])
        herkomst.update(tv["herkomst"])
        for p in tv["processen"]:
            print(f"{p['naam']}: {', '.join(f'{q}={v}' for q, v in p['antwoorden'].items())}")
    seal = args.seal or voorstel.get("seal")
    if not seal and not args.interactief:
        ap.error("geef een casus, --seal, of -i (dan stellen we een niveau voor)")
    if args.interactief:
        antw = interactief(model, {"seal": seal}, voorstel, herkomst)
    else:
        antw = {**voorstel, "seal": seal}
    print(render(model, antw, titel))
    return 0


if __name__ == "__main__":
    sys.exit(main())
