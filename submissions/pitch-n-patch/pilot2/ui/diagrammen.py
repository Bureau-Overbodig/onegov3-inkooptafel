"""Tekent de uitlegdiagrammen van pilot 2 als SVG, uit het model zelf: aantallen en voorbeeld zijn altijd actueel.

    python ui/diagrammen.py        (ook aangeroepen door ui/build.py)

1. vragen.svg   hoe we aan de vragen kwamen: bronnen → passages → soevereiniteit? → bouwstenen → vragen
2. advies.svg   hoe antwoorden tot advies leiden: voorstel → antwoord → beslistabel → opnemen / open / niet nodig
3. voorbeeld.svg één beslistabel doorgerekend: het exitplan bij de BAG-casus

Geen bibliotheek: handgeschreven SVG met rechthoeken, lijnen en tekst. tests/test_ui_pilot2.py controleert dat
de bestanden actueel zijn.
"""

from __future__ import annotations

import sys
from html import escape
from pathlib import Path

UI = Path(__file__).resolve().parent
sys.path.insert(0, str(UI.parent))

import advies as A  # noqa: E402

UIT = UI / "diagrammen"
INK, MUTED, LINE = "#1b2430", "#5b6573", "#c9ced6"
ACCENT, ACCENT_SOFT = "#154273", "#e8eef6"
WARN, WARN_SOFT = "#9a5b00", "#fdf3e2"
OK, OK_SOFT = "#1e7b4f", "#e6f4ec"
GREY_SOFT = "#f1f2f4"
FONT = "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"


# ---------------------------------------------------------------- tekenhulpjes


def wrap(s: str, n: int) -> list[str]:
    regels, huidig = [], ""
    for woord in s.split():
        if huidig and len(huidig) + 1 + len(woord) > n:
            regels.append(huidig)
            huidig = woord
        else:
            huidig = f"{huidig} {woord}".strip()
    return regels + ([huidig] if huidig else [])


def tekst(x, y, s, size=12, anchor="middle", weight="400", kleur=INK) -> str:
    return (
        f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" font-weight="{weight}" '
        f'fill="{kleur}">{escape(s)}</text>'
    )


def box(x, y, w, h, titel, regels=(), rand=ACCENT, vul="#fff", titelkleur=None, gestippeld=False) -> str:
    dash = ' stroke-dasharray="5 4"' if gestippeld else ""
    out = [
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{vul}" stroke="{rand}" stroke-width="1.6"{dash}/>'
    ]
    out.append(tekst(x + w / 2, y + 24, titel, 15, weight="650", kleur=titelkleur or rand))
    for i, r in enumerate(regels):
        out.append(tekst(x + w / 2, y + 46 + i * 17, r, 12, kleur=MUTED if r.startswith("·") else INK))
    return "\n".join(out)


def pijl(punten, label=None, kleur=INK, gestippeld=False, label_xy=None, anchor="start") -> str:
    d = " ".join(f"{x},{y}" for x, y in punten)
    marker = {INK: "pijl", MUTED: "pijl-grijs", WARN: "pijl-warn", ACCENT: "pijl-accent"}[kleur]
    dash = ' stroke-dasharray="5 4"' if gestippeld else ""
    out = [
        f'<polyline points="{d}" fill="none" stroke="{kleur}" stroke-width="1.6"{dash} marker-end="url(#{marker})"/>'
    ]
    if label:
        lx, ly = label_xy or ((punten[0][0] + punten[-1][0]) / 2 + 10, (punten[0][1] + punten[-1][1]) / 2 + 4)
        for i, r in enumerate(label if isinstance(label, list) else [label]):
            out.append(tekst(lx, ly + i * 15, r, 12, anchor=anchor, kleur=kleur if kleur != INK else MUTED))
    return "\n".join(out)


def svg(w, h, aria, inhoud) -> str:
    markers = "".join(
        f'<marker id="{i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
        f'<path d="M0,0 L10,5 L0,10 z" fill="{k}"/></marker>'
        for i, k in (("pijl", INK), ("pijl-grijs", MUTED), ("pijl-warn", WARN), ("pijl-accent", ACCENT))
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{escape(aria)}" '
        f'font-family="{FONT}">\n<title>{escape(aria)}</title>\n<defs>{markers}</defs>\n'
        f'<rect width="{w}" height="{h}" fill="#fff"/>\n{inhoud}\n</svg>\n'
    )


# ---------------------------------------------------------------- feiten uit het model

KORT = {
    "handreiking-cloud": "VNG Handreiking cloud",
    "svb-maatregelenbibliotheek": "SVB-maatregelen",
    "svb-checklists": "SVB-checklists",
    "ibd-plc": "IBD Contracteisen PLC",
    "dictu-toetsingsinstrument": "DICTU-toetsingsinstrument",
    "gibit": "GIBIT 2025",
    "rijks-cloudbeleid": "rijksbeleid",
    "abro": "ABRO",
}


def cijfers(model: A.Model) -> dict:
    items = A.bibliotheek()
    labels = [A.v_label(model, it) for it in items]
    soev = [it for it, lab in zip(items, labels, strict=True) if lab]
    bronnen = sorted({it["source"] for it in soev})
    return {
        "passages": len(items),
        "kern": sum(1 for it in items if not it.get("kandidaat")),
        "kandidaat": sum(1 for it in items if it.get("kandidaat")),
        "soev": len(soev),
        "buiten": sum(1 for lab in labels if lab == []),
        "bronnen": bronnen,
        "bouwstenen": len(model.bouwstenen),
        "varianten": sum(len(b["varianten"]) for b in model.bouwstenen.values()),
        "vragen": len(model.vragen),
        "afgeleid": len(model.afgeleid),
    }


def antwoord_kort(model: A.Model, q: str, v) -> str:
    if q == "seal":
        return v
    d = model.vragen[q]
    if d["type"] == "keuze":
        return (d.get("kort_opties") or {}).get(v, v)
    return "ja" if v else "nee"


def voorwaarde(model: A.Model, naam: str, gewenst) -> str:
    if naam in model.afgeleid:
        return model.afgeleid[naam]["uitleg"] + ("" if gewenst is True else ": nee")
    label = "SEAL-niveau" if naam == "seal" else model.vragen[naam]["kort"]
    waarden = gewenst if isinstance(gewenst, list) else [gewenst]
    return f"{label}: " + " of ".join(antwoord_kort(model, naam, w) for w in waarden)


# ---------------------------------------------------------------- 1. hoe we aan de vragen kwamen


def diagram_vragen(model: A.Model) -> str:
    c = cijfers(model)
    namen = sorted({KORT.get(b, "wetten") for b in c["bronnen"]}, key=lambda n: (n == "wetten", n))
    namen = [n if n != "wetten" else "wetten (AVG, Data Act, Cbw …)" for n in namen]
    bronregels, huidig = [], ""
    for n in namen:
        if huidig and len(huidig) + 3 + len(n) > 62:
            bronregels.append(huidig)
            huidig = n
        else:
            huidig = f"{huidig} · {n}" if huidig else n
    bronregels.append(huidig)
    X, W, H, G = 40, 440, 96, 44
    ys = [30 + i * (H + G) for i in range(5)]
    stappen = [
        (f"{len(c['bronnen'])} bronnen", bronregels),
        (
            f"{c['passages']} bronpassages",
            [
                f"{c['kern']} nagelezen door het team · {c['kandidaat']} ingelezen, nog na te lezen",
                "· elk met bron en vindplaats",
            ],
        ),
        (
            "Raakt het soevereiniteit?",
            [
                "V1 wie kan erbij · V2 onder welk recht · V3 waar staan de gegevens",
                "V4 kun je weg · V5 kun je doordraaien",
            ],
        ),
        (
            f"{c['bouwstenen']} bouwstenen, {c['varianten']} teksten",
            [
                "dezelfde eis uit verschillende bronnen wordt één bouwsteen",
                "· elk met concepttekst, soort tekst en beslistabel",
            ],
        ),
        (
            f"{c['vragen']} vragen + {c['afgeleid']} afgeleide feiten",
            ["per bouwsteen: wat moet je weten om te kiezen?", "· alleen wat vóór de aanbesteding te beantwoorden is"],
        ),
    ]
    out = []
    for i, ((titel, regels), y) in enumerate(zip(stappen, ys, strict=True)):
        out.append(box(X, y, W, H, titel, regels, vul=ACCENT_SOFT if i == 4 else "#fff"))
    labels = [
        "inlezen; de kern met de hand nalezen",
        "elke passage een label geven",
        f"ja: {c['soev']} passages",
        "beslispunten worden vragen",
    ]
    for i, lab in enumerate(labels):
        out.append(
            pijl([(X + W / 2, ys[i] + H), (X + W / 2, ys[i + 1] - 2)], lab, label_xy=(X + W / 2 + 12, ys[i] + H + 27))
        )
    # zijtak: buiten soevereiniteit
    SX, SW = 540, 300
    out.append(
        box(
            SX,
            ys[2],
            SW,
            H,
            f"{c['buiten']} buiten dit advies",
            ["informatiebeveiliging, certificaten", "privacy zonder doorgifte, eigen organisatie"],
            rand=MUTED,
            vul=GREY_SOFT,
        )
    )
    out.append(
        pijl(
            [(X + W, ys[2] + H / 2), (SX - 2, ys[2] + H / 2)],
            "nee",
            kleur=MUTED,
            label_xy=(X + W + 20, ys[2] + H / 2 - 8),
        )
    )
    # toetsen
    out.append(
        box(
            SX,
            ys[3],
            SW,
            H,
            "Toets: volledig",
            ["elke soevereiniteitspassage", "valt onder een bouwsteen"],
            rand=OK,
            vul=OK_SOFT,
            gestippeld=True,
        )
    )
    out.append(pijl([(SX, ys[3] + H / 2), (X + W + 2, ys[3] + H / 2)], kleur=MUTED, gestippeld=True))
    out.append(
        box(
            SX,
            ys[4],
            SW,
            H,
            "Toets: nodig en beslist",
            ["elke vraag verandert ergens de uitkomst;", "elke combinatie van antwoorden beslist alles"],
            rand=OK,
            vul=OK_SOFT,
            gestippeld=True,
        )
    )
    out.append(pijl([(SX, ys[4] + H / 2), (X + W + 2, ys[4] + H / 2)], kleur=MUTED, gestippeld=True))
    hoogte = ys[4] + H + 30
    return svg(
        880,
        hoogte,
        f"Hoe we aan de vragen kwamen: {len(c['bronnen'])} bronnen, {c['passages']} passages, "
        f"{c['soev']} over soevereiniteit, gebundeld in {c['bouwstenen']} bouwstenen, waaruit {c['vragen']} vragen volgen.",
        "\n".join(out),
    )


# ---------------------------------------------------------------- 2. hoe antwoorden tot advies leiden


def diagram_advies(model: A.Model) -> str:
    c = cijfers(model)
    out = []
    # rij 1: document → voorstel → antwoord
    out.append(box(30, 30, 220, 76, "Document (optioneel)", ["aankondiging of casus"], rand=MUTED, gestippeld=True))
    out.append(box(330, 30, 240, 76, "Voorstel per vraag", ["met de zin waarop het rust"], rand=MUTED))
    out.append(box(650, 30, 240, 76, "Jouw antwoord", ["ja · nee · keuze · weet ik niet"]))
    out.append(pijl([(250, 68), (328, 68)], "stelt voor", kleur=MUTED, label_xy=(289, 60), anchor="middle"))
    out.append(pijl([(570, 68), (648, 68)], "jij beslist", label_xy=(609, 60), anchor="middle"))
    # rij 2: beslistabellen
    out.append(
        box(
            250,
            170,
            440,
            96,
            f"Beslistabel per bouwsteen ({c['bouwstenen']}×)",
            ["SEAL-niveau (vooraf) + antwoorden + afgeleide feiten", "· de eerste regel die klopt, beslist"],
            vul=ACCENT_SOFT,
        )
    )
    out.append(pijl([(770, 106), (770, 140), (620, 140), (620, 168)]))
    out.append(tekst(60, 222, "SEAL-niveau", 12, anchor="start", kleur=MUTED))
    out.append(tekst(60, 238, "ligt vooraf vast", 12, anchor="start", kleur=MUTED))
    out.append(pijl([(160, 218), (248, 218)], kleur=MUTED))
    # rij 3: drie uitkomsten
    Y3 = 330
    out.append(box(30, Y3, 260, 76, "Opnemen", ["in de variant die past"], rand=ACCENT))
    out.append(box(340, Y3, 260, 76, "Open", ["een antwoord ontbreekt"], rand=WARN, vul=WARN_SOFT))
    out.append(box(650, Y3, 240, 76, "Niet nodig", ["met de reden"], rand=MUTED, vul=GREY_SOFT))
    out.append(pijl([(330, 266), (160, Y3 - 2)], "een regel klopt", label_xy=(150, 296)))
    out.append(pijl([(470, 266), (470, Y3 - 2)], "weet niet", kleur=WARN, label_xy=(480, 302)))
    out.append(pijl([(610, 266), (770, Y3 - 2)], "geen regel klopt", kleur=MUTED, label_xy=(712, 286)))
    # rij 4: wat ermee gebeurt
    Y4 = 470
    vormen = [t for t, _ in A.VORMEN.values()]
    out.append(
        box(
            30,
            Y4,
            260,
            130,
            "Teksten per stuk",
            [
                f"{vormen[1]} · {vormen[2]}",
                f"{vormen[3]}",
                f"en: {vormen[0].lower()} (zelf vastleggen)",
                "· met waarom, bepaald door, bronnen",
            ],
        )
    )
    out.append(
        box(
            340,
            Y4,
            260,
            130,
            "Volgende vraag",
            ["de eerste vraag die nog", "een bouwsteen beslist", "· andere vragen worden overgeslagen"],
            rand=WARN,
        )
    )
    out.append(
        box(650, Y4, 240, 130, "Verantwoording", ["overwogen en niet nodig,", "met reden: voor je dossier"], rand=MUTED)
    )
    for x in (160, 470, 770):
        kleur = {160: INK, 470: WARN, 770: MUTED}[x]
        out.append(pijl([(x, Y3 + 76), (x, Y4 - 2)], kleur=kleur))
    # lus: volgende vraag → jouw antwoord
    out.append(
        pijl(
            [(470, Y4 + 130), (470, Y4 + 150), (940, Y4 + 150), (940, 68), (892, 68)],
            ["zolang er", "iets open is"],
            kleur=WARN,
            label_xy=(950, 300),
        )
    )
    out.append(
        tekst(
            30,
            Y4 + 185,
            "Geen vraag meer die iets beslist? Dan is het advies compleet: elke bouwsteen is opgenomen of met reden weggelaten.",
            12,
            anchor="start",
            kleur=MUTED,
        )
    )
    return svg(
        1040,
        Y4 + 205,
        "Hoe antwoorden tot advies leiden: per vraag een voorstel, jij beslist; per bouwsteen beslist een "
        "beslistabel of hij erin komt, open blijft of niet nodig is; open punten leiden tot de volgende vraag.",
        "\n".join(out),
    )


# ---------------------------------------------------------------- 3. één beslistabel doorgerekend


def diagram_voorbeeld(model: A.Model, bid: str = "B-EXIT", gouden: str = "bag-purmerend") -> str:
    g = A.load_yaml(A.HERE / "gouden" / f"{gouden}.yaml")
    antw, _ = A.lees_antwoorden(model, A.HERE / "casussen" / g["casus"])
    antw.update(g["aannames"])
    naam = A.load_yaml(A.HERE / "casussen" / g["casus"])["naam"].split(",")[0]
    b = model.bouwstenen[bid]
    bes = A.beslis(model, b, antw)
    out = [
        tekst(30, 34, f"Voorbeeld: {b['titel']} bij de casus {naam} ({antw['seal']})", 16, anchor="start", weight="650")
    ]
    out.append(
        tekst(
            30,
            56,
            "De regels worden van boven naar beneden bekeken; de eerste die klopt, beslist.",
            12,
            anchor="start",
            kleur=MUTED,
        )
    )
    out.append(tekst(40, 88, "Als", 12, anchor="start", weight="650", kleur=MUTED))
    out.append(tekst(560, 88, "Dan", 12, anchor="start", weight="650", kleur=MUTED))
    out.append(tekst(740, 88, "Bij deze casus", 12, anchor="start", weight="650", kleur=MUTED))
    y = 100
    rijen = [(r["als"], r["dan"]) for r in b["regels"]] + [(None, None)]
    for i, (als, dan) in enumerate(rijen):
        if als is None:
            cond, uitkomst = ["anders"], "niet opnemen"
        else:
            delen = [voorwaarde(model, k, w) for k, w in als.items()]
            delen = [d if j == 0 or d.startswith("SEAL") else d[0].lower() + d[1:] for j, d in enumerate(delen)]
            cond = wrap(" en ".join(delen), 68)
            var = b["varianten"][dan]
            uitkomst = var.get("label") or A.VORMEN[var["vorm"]][0]
        if bes.regel is None:
            status = "beslist" if als is None else "klopt niet"
        else:
            status = "beslist" if i == bes.regel else ("klopt niet" if i < bes.regel else "niet meer bekeken")
        if status == "klopt niet" and als is not None:
            fout = next(k for k in als if A.voldoet(model, {k: als[k]}, antw)[0] is False)
            waarde = A.feit(model, fout, antw)[0]
            label = voorwaarde(model, fout, True if fout in model.afgeleid else als[fout]).split(":")[0]
            uitleg, kleur, gewicht = (
                wrap(
                    f"klopt niet: {label}: {antwoord_kort(model, fout, waarde) if fout in model.vragen else ('ja' if waarde else 'nee')}",
                    38,
                ),
                MUTED,
                "400",
            )
        elif status == "beslist":
            uitleg, kleur, gewicht = ["klopt: dit wordt het"], ACCENT, "650"
        else:
            uitleg, kleur, gewicht = ["niet meer bekeken"], MUTED, "400"
        h = 22 + 16 * max(len(cond), len(uitleg))
        vul = {"beslist": ACCENT_SOFT, "klopt niet": "#fff", "niet meer bekeken": GREY_SOFT}[status]
        out.append(f'<rect x="30" y="{y}" width="1000" height="{h}" rx="6" fill="{vul}" stroke="{LINE}"/>')
        for j, r in enumerate(cond):
            out.append(tekst(40, y + 20 + j * 16, r, 12, anchor="start"))
        out.append(tekst(560, y + 20, uitkomst, 12, anchor="start", weight="600"))
        for j, r in enumerate(uitleg):
            out.append(tekst(740, y + 20 + j * 16, r, 12, anchor="start", weight=gewicht, kleur=kleur))
        y += h + 8
    # resultaat
    y += 14
    if bes.status == "op":
        var = b["varianten"][bes.variant]
        regels = wrap(var["tekst"], 150)
        out.append(pijl([(530, y - 18), (530, y + 6)], kleur=ACCENT))
        waarom = wrap(f"Waarom: {bes.waarom}", 150)
        out.append(
            f'<rect x="30" y="{y + 8}" width="1000" height="{48 + 16 * (len(regels) + len(waarom))}" rx="10" fill="#fff" stroke="{ACCENT}" stroke-width="1.6"/>'
        )
        out.append(
            tekst(
                46,
                y + 32,
                f"In het advies, onder {A.VORMEN[var['vorm']][0]}:",
                13,
                anchor="start",
                weight="650",
                kleur=ACCENT,
            )
        )
        for j, r in enumerate(regels):
            out.append(tekst(46, y + 54 + j * 16, r, 12, anchor="start"))
        for j, r in enumerate(waarom):
            out.append(tekst(46, y + 60 + 16 * (len(regels) + j), r, 12, anchor="start", kleur=MUTED))
        y += 66 + 16 * (len(regels) + len(waarom))
    return svg(
        1060,
        y + 20,
        f"Voorbeeld van een beslistabel: {b['titel']} bij {naam}. De eerste regel die klopt beslist; "
        f"hier wordt het: {b['varianten'][bes.variant].get('label', bes.variant) if bes.variant else 'niet opnemen'}.",
        "\n".join(out),
    )


def render() -> dict[str, str]:
    model = A.Model.laad()
    return {
        "vragen.svg": diagram_vragen(model),
        "advies.svg": diagram_advies(model),
        "voorbeeld.svg": diagram_voorbeeld(model),
    }


def schrijf() -> None:
    UIT.mkdir(exist_ok=True)
    for naam, inhoud in render().items():
        (UIT / naam).write_text(inhoud, encoding="utf-8")


if __name__ == "__main__":
    schrijf()
    print("ui/diagrammen/*.svg bijgewerkt")
