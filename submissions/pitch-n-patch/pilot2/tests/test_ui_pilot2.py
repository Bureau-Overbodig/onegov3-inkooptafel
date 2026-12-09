"""De UI beslist met engine.js; die moet precies hetzelfde beslissen als advies.py. En data.js moet actueel zijn."""

from __future__ import annotations

import importlib.util
import json
import random
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "ui"))

import advies as A  # noqa: E402
import diagrammen  # noqa: E402

# Eigen modulenaam: pilot 1 heeft ook een ui/build.py, en pytest draait beide.
_spec = importlib.util.spec_from_file_location("build_pilot2", HERE / "ui" / "build.py")
build = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(build)

M = A.Model.laad()

NODE = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const Motor = require(process.argv[1] + "/engine.js");
const E = Motor.maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = sets.map((antw) => ({ advies: E.advies(antw), nodig: E.nogNodig(antw), seal: E.sealVoorstel(antw) }));
process.stdout.write(JSON.stringify(out));
"""


def antwoordsets() -> list[dict]:
    sets = []
    for g in sorted((HERE / "gouden").glob("*.yaml")):
        d = A.load_yaml(g)
        antw, _ = A.lees_antwoorden(M, HERE / "casussen" / d["casus"])
        sets += [dict(antw), {**antw, **d["aannames"]}]
    rnd = random.Random(20261209)
    for _ in range(400):
        # Een kwart zonder SEAL-niveau: dan stelt de tool er een voor.
        antw = {"seal": rnd.choice(A.SEALS)} if rnd.random() < 0.75 else {}
        for q, d in M.vragen.items():
            r = rnd.random()
            if r < 0.15:
                antw[q] = A.ONBEKEND
            elif r < 0.85:
                antw[q] = rnd.choice(list(d["opties"]) if d["type"] == "keuze" else [True, False])
        sets.append(antw)
    return sets


def python_uitkomst(antw: dict) -> dict:
    return {
        "advies": {
            bid: {
                "status": b.status,
                "variant": b.variant,
                "waarom": b.waarom,
                "ontbreekt": sorted(b.ontbreekt),
                "mogelijk": b.mogelijk,
                "regel": b.regel,
            }
            for bid, b in A.advies(M, antw).items()
        },
        "nodig": A.nog_nodig(M, antw),
        "seal": A.seal_voorstel(M, antw),
    }


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_beslist_als_advies_py():
    sets = antwoordsets()
    uit = subprocess.run(
        ["node", "-e", NODE, str(HERE / "ui")], input=json.dumps(sets), capture_output=True, text=True, check=True
    )
    js = json.loads(uit.stdout)
    for antw, j in zip(sets, js, strict=True):
        assert j == python_uitkomst(antw), f"verschil bij {antw}"


def test_data_js_is_actueel():
    assert (HERE / "ui" / "data.js").read_text(encoding="utf-8") == build.render(), "draai: python ui/build.py"


def test_elke_bouwsteen_heeft_bronpassages_in_de_ui():
    data = build.build_data()
    for bid, b in data["bouwstenen"].items():
        assert b["passages"], bid
        assert all(p["source"] in data["bronnen"] for p in b["passages"]), bid


def test_diagrammen_zijn_actueel():
    for naam, inhoud in diagrammen.render().items():
        assert (HERE / "ui" / "diagrammen" / naam).read_text(encoding="utf-8") == inhoud, "draai: python ui/build.py"


NODE_TOETS = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const E = require(process.argv[1] + "/engine.js").maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(sets.map((u) => E.toetsVoorstel(u))));
"""


def toetsuitslagen() -> list[list[dict]]:
    rnd = random.Random(20261210)
    velden = M.toets["velden"]
    keuzes = {
        "keuze": lambda v: v["opties"],
        "score": lambda v: [1, 2, 3, 4, 5],
        "jnw": lambda v: ["ja", "nee", "weet-ik-niet"],
    }
    uit = []
    for _ in range(300):
        processen = []
        for i in range(rnd.randint(1, 3)):
            p = {"naam": f"P{i}"} if rnd.random() < 0.8 else {}
            for k, v in velden.items():
                if v["soort"] != "tekst" and rnd.random() < 0.85:
                    p[k] = rnd.choice(keuzes[v["soort"]](v))
            processen.append(p)
        uit.append(processen)
    return uit


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_vertaalt_de_toets_als_advies_py():
    sets = toetsuitslagen()
    uit = subprocess.run(
        ["node", "-e", NODE_TOETS, str(HERE / "ui")], input=json.dumps(sets), capture_output=True, text=True, check=True
    )
    for u, j in zip(sets, json.loads(uit.stdout), strict=True):
        assert j == A.toets_voorstel(M, u), f"verschil bij {u}"


NODE_PER_PROCES = r"""
globalThis.window = globalThis;
require(process.argv[1] + "/data.js");
const E = require(process.argv[1] + "/engine.js").maak(window.DATA);
const sets = JSON.parse(require("fs").readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(sets.map(([a, p, s]) => E.adviesPerProces(a, p, s))));
"""


@pytest.mark.skipif(not shutil.which("node"), reason="node niet beschikbaar")
def test_engine_js_advies_per_proces_als_advies_py():
    rnd = random.Random(20261211)
    sets = []
    for antw, uitslag in zip(antwoordsets()[:120], toetsuitslagen()[:120], strict=True):
        processen = A.toets_voorstel(M, uitslag)["processen"]
        seals = {p["naam"]: rnd.choice(A.SEALS) for p in processen if rnd.random() < 0.6}
        sets.append([antw, processen, seals])
    uit = subprocess.run(
        ["node", "-e", NODE_PER_PROCES, str(HERE / "ui")],
        input=json.dumps(sets),
        capture_output=True,
        text=True,
        check=True,
    )
    for (a, p, s), j in zip(sets, json.loads(uit.stdout), strict=True):
        assert j == A.advies_per_proces(M, a, p, s), f"verschil bij {a}, {p}, {s}"
