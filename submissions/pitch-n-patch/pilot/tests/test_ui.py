"""De UI (ui/engine.js) moet exact dezelfde selectie maken als pilot.py, en ui/data.js moet actueel zijn."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

PILOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PILOT))
sys.path.insert(0, str(PILOT / "ui"))

import build  # noqa: E402

import pilot  # noqa: E402

BIB = pilot.load_bibliotheek()
BAG = pilot.load_yaml(PILOT / "casussen" / "bag-purmerend.yaml")["feiten"]

CASUSSEN = {p.stem: pilot.load_yaml(p) for p in sorted((PILOT / "casussen").glob("*.yaml"))}
VARIANTEN = [
    ("SEAL-2", {}),
    ("SEAL-2", {"persoonsgegevens": True, "gibit": True, "hosting_door_derde": True}),
    ("SEAL-3", {"persoonsgegevens": False, "gibit": False}),
    ("SEAL-1", {"dienstmodel": "iaas", "continuiteit": "hoog", "ai": True}),
    ("SEAL-4", {"gezamenlijke_inkoop": False, "opdrachtwaarde": "onbekend", "wettelijke_registratie": ["brp", "bag"]}),
    ("SEAL-3", {k: "onbekend" for k in BAG}),
    ("SEAL-2", {"raamovereenkomst": True, "rol_leverancier": "reseller", "wettelijke_registratie": []}),
    ("SEAL-1", {"bbn": "bbn3", "jurisdictie_keten": True, "portabiliteit": "laag", "verbonden_apparaten": True}),
    ("SEAL-4", {"bbn": "bbn1", "gerubriceerd": True, "kritieke_entiteit": True, "vervangbaarheid": "laag"}),
    ("SEAL-3", {"bbn": "onbekend", "gerubriceerd": "onbekend", "beheertoegang_leverancier": True}),
]

NODE_SCRIPT = r"""
globalThis.window = globalThis;
require(process.argv[2]);
const E = require(process.argv[3]);
const varianten = JSON.parse(require("fs").readFileSync(0, "utf8"));
const ids = (a) => a.map((e) => e.id);
const out = varianten.map(([seal, feiten]) => {
  const r = E.selecteer(window.PILOT_DATA.eisen, seal, feiten);
  return {
    eisen: ids(r.eisen), via_gibit: ids(r.via_gibit), gunning: ids(r.gunning), aandacht: ids(r.aandacht),
    weggelaten: r.weggelaten.map((w) => [w.eis.id, w.reden]),
    open: Object.fromEntries(Object.entries(r.open).map(([k, v]) => [k, ids(v)])),
    prop: r.proportionaliteit.map((p) => p.regel), naief: r.naief,
    indeling: Object.fromEntries(Object.entries(E.indeling(r)).map(([k, v]) => [k, v.map(E.itemSleutel)])),
  };
});
process.stdout.write(JSON.stringify(out));
"""


def python_uitkomst(seal, feiten):
    r = pilot.selecteer(BIB, seal, feiten)
    ids = lambda a: [e["id"] for e in a]  # noqa: E731
    return {
        "eisen": ids(r.eisen),
        "via_gibit": ids(r.via_gibit),
        "gunning": ids(r.gunning),
        "aandacht": ids(r.aandacht),
        "weggelaten": [[e["id"], reden] for e, reden in r.weggelaten],
        "open": {k: ids(v) for k, v in r.open.items()},
        "prop": [p["regel"] for p in r.proportionaliteit],
        "naief": r.naief,
        "indeling": {k: [pilot.item_sleutel(i) for i in v] for k, v in pilot.indeling(r).items()},
    }


def test_data_js_is_actueel():
    assert (PILOT / "ui" / "data.js").read_text(encoding="utf-8") == build.render_js(build.build_data()), (
        "ui/data.js is verouderd: draai python ui/build.py"
    )


@pytest.mark.skipif(shutil.which("node") is None, reason="node niet beschikbaar")
def test_engine_js_gelijk_aan_pilot_py(tmp_path):
    script = tmp_path / "parity.js"
    script.write_text(NODE_SCRIPT, encoding="utf-8")
    varianten = [[seal, {**BAG, **extra}] for seal, extra in VARIANTEN]
    varianten += [[c["seal"], c["feiten"]] for c in CASUSSEN.values()]
    res = subprocess.run(
        ["node", str(script), str(PILOT / "ui" / "data.js"), str(PILOT / "ui" / "engine.js")],
        input=json.dumps(varianten),
        capture_output=True,
        text=True,
        check=True,
    )
    js = json.loads(res.stdout)
    for (seal, feiten), uit_js in zip(varianten, js, strict=True):
        assert uit_js == python_uitkomst(seal, feiten), f"verschil bij {seal} {feiten}"
