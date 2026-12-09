"""Zet de YAML van pilot 2 om naar ui/data.js, zodat index.html zonder server werkt (ook offline, dubbelklik).

    python ui/build.py

De YAML blijft de enige bron. data.js is gegenereerd en wordt meegecommit; tests/test_ui.py controleert dat hij
actueel is. Hier staat geen inhoud of logica: alleen ophalen, de bronpassages per bouwsteen opzoeken, en wegschrijven.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

UI = Path(__file__).resolve().parent
sys.path.insert(0, str(UI.parent))

import advies as A  # noqa: E402
import diagrammen  # noqa: E402


def begrippen(srcs: dict) -> dict:
    """De begrippenlijst (begrippen.yaml), met de naam van de bron erbij."""
    uit = {}
    for k, b in A.load_yaml(A.HERE / "begrippen.yaml")["begrippen"].items():
        bron = b.get("bron")
        uit[k] = {
            "term": b["term"],
            "ook": b.get("ook") or [],
            "uitleg": b["uitleg"],
            "bron": {**bron, "naam": srcs[bron["source"]]["name"]} if bron else None,
        }
    return uit


def build_data() -> dict:
    model = A.Model.laad()
    srcs = A.sources()
    per = A.dekking(model, A.bibliotheek())
    prak = A.praktijk()["per"]
    gebruikt: set[str] = set()

    bouwstenen = {}
    for bid, b in model.bouwstenen.items():
        passages = [
            {
                "id": it["id"],
                "titel": it["titel"],
                "source": it["source"],
                "locator": it["locator"],
                "nagelezen": not it.get("kandidaat"),
            }
            for it in per[bid]
        ]
        passages += [{"id": "", "titel": "", "nagelezen": True, **x} for x in b.get("bronnen") or []]
        gebruikt |= {p["source"] for p in passages}
        bouwstenen[bid] = {
            **{k: b[k] for k in ("titel", "v", "varianten", "regels", "anders")},
            "gibit": b.get("gibit"),
        }
        bouwstenen[bid]["passages"] = passages
        bouwstenen[bid]["praktijk"] = prak.get(bid, [])

    seal = A.load_yaml(A.HERE / "seal.yaml")
    gebruikt.add(seal["bron"]["source"])
    gebruikt |= {v["source"] for v in seal.get("vergelijking") or []}
    register = bronnenregister(model, srcs)
    casussen = []
    for p in sorted((A.HERE / "casussen").glob("*.yaml")):
        d = A.load_yaml(p)
        casussen.append(
            {
                "id": p.stem,
                "naam": d["naam"],
                "seal": d["seal"],
                "antwoorden": d.get("antwoorden") or {},
                "herkomst": d.get("herkomst") or {},
                "bestand": f"casussen/{p.name}",
            }
        )

    return {
        "vragen": model.vragen,
        "afgeleid": model.afgeleid,
        "seal_afleiding": model.seal_afleiding,
        "toets": model.toets,
        "bouwstenen": bouwstenen,
        "soevereiniteit": model.soevereiniteit["vragen"],
        "afbakening": model.soevereiniteit["afbakening"],
        "vormen": [{"id": k, "titel": t, "uitleg": u} for k, (t, u) in A.VORMEN.items()],
        "seal": seal,
        "casussen": casussen,
        "begrippen": begrippen(srcs),
        "rechtspraak": A.load_yaml(A.HERE / "rechtspraak.yaml"),
        "bronnen": {
            i: {"name": srcs[i]["name"], "url": srcs[i].get("url")}
            for i in sorted(gebruikt | set(register))
            if i in srcs
        },
        "register": register,
    }


def bronnenregister(model: A.Model, srcs: dict) -> dict:
    """Per bron uit data/sources.yaml: hoe hij is verwerkt (bronnen.yaml), met aantallen uit de bibliotheek."""
    items = A.bibliotheek()
    per = A.dekking(model, items)
    out = {}
    for sid, r in A.load_yaml(A.HERE / "bronnen.yaml")["bronnen"].items():
        eigen = [it for it in items if it["source"] == sid]
        soev = [it for it in eigen if A.v_label(model, it)]
        bs = sorted({bid for bid, lst in per.items() if any(it["source"] == sid for it in lst)})
        out[sid] = {
            "rol": r["rol"],
            "hoe": r["hoe"],
            "afwijking": r.get("afwijking"),
            "via": r.get("via") or [],
            "passages": len(eigen),
            "soevereiniteit": len(soev),
            "bouwstenen": bs,
            "categorie": srcs.get(sid, {}).get("category"),
        }
    return out


def render() -> str:
    return (
        "// Gegenereerd door ui/build.py uit vragen.yaml, bouwstenen.yaml, soevereiniteit.yaml, seal.yaml,\n"
        "// bronnen.yaml, praktijk.yaml (+ data/voorwaarden.yaml), casussen/, aanvullingen/ en de bibliotheek van\n"
        "// pilot 1. Niet met de hand wijzigen.\n"
        "window.DATA = " + json.dumps(build_data(), ensure_ascii=False, indent=1) + ";\n"
    )


if __name__ == "__main__":
    (UI / "data.js").write_text(render(), encoding="utf-8")
    diagrammen.schrijf()
    print("ui/data.js en ui/diagrammen/*.svg bijgewerkt")
