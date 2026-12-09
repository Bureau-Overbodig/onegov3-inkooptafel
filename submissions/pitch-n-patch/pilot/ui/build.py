"""Zet de YAML-bestanden van de pilot om naar ui/data.js, zodat index.html zonder server werkt.

    python ui/build.py

De YAML blijft de bron; data.js is gegenereerd en wordt meegecommit (de demo moet met een
dubbelklik werken, ook offline). Een test controleert dat data.js actueel is.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

UI = Path(__file__).resolve().parent
sys.path.insert(0, str(UI.parent))

import pilot  # noqa: E402


def build_data() -> dict:
    bibliotheek = pilot.load_yaml(pilot.HERE / "bibliotheek.yaml")
    feitenbestand = pilot.load_yaml(pilot.HERE / "feiten.yaml")
    feiten = feitenbestand["feiten"]
    alle_bronnen = pilot.load_sources()
    for feit in feiten:
        feiten[feit]["herkomst"] = pilot.herkomst(feit, bibliotheek, feiten)
    gebruikt = {h["source"] for d in feiten.values() for h in d["herkomst"]}
    gebruikt |= {e["source"] for e in bibliotheek["eisen"]} | {"aanbestedingswet", "gids-proportionaliteit"}
    bronnen = {i: {"name": alle_bronnen[i]["name"], "url": alle_bronnen[i].get("url")} for i in sorted(gebruikt)}
    casussen = {p.stem: pilot.load_yaml(p) for p in sorted((pilot.HERE / "casussen").glob("*.yaml"))}
    onderdelen = {k: {"titel": t, "uitleg": u} for k, (t, u) in pilot.ONDERDELEN.items()}
    return {
        "onderdelen": onderdelen,
        "themas": feitenbestand["themas"],
        "feiten": feiten,
        "eisen": bibliotheek["eisen"],
        "bronnen": bronnen,
        "casussen": casussen,
    }


def render_js(data: dict) -> str:
    body = json.dumps(data, ensure_ascii=False, indent=1)
    header = "// Gegenereerd door ui/build.py uit feiten.yaml, bibliotheek.yaml en data/sources.yaml. Niet wijzigen.\n"
    return header + "window.PILOT_DATA = " + body + ";\n"


def main() -> None:
    (UI / "data.js").write_text(render_js(build_data()), encoding="utf-8")
    print(f"geschreven: {UI / 'data.js'}")


if __name__ == "__main__":
    main()
