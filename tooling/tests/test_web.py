"""Tests for the local web interface. The server runs on a free port against temporary copies."""

from __future__ import annotations

import json
import shutil
import threading
import urllib.error
import urllib.request

import pytest

from inkooptafel import catalog, voorwaarden, web

META = {"source": "arbit", "herkomst": "modelvoorwaarde", "url": "https://example.org/arbit",
        "datum": "2022-09-10", "id_prefix": "VW-ARBIT"}
CANDIDATES = [
    {"document": "ARBIT-2022", "artikel": "32.1", "title": "Exitclausule", "text": "Wederpartij werkt mee.",
     "termen": ["exitclausule"], "themas": ["exit"], "sov": ["SOV-6"]},
    {"document": "ARBIT-2022", "artikel": "1.6", "title": "Begrippen", "text": "Broncode: instructies.",
     "termen": ["broncode"], "themas": ["open-source"], "sov": ["SOV-6"]},
]


@pytest.fixture
def site(tmp_path, monkeypatch):
    monkeypatch.setenv("INKOOPTAFEL_CACHE", str(tmp_path / "cache"))
    databank, sources = tmp_path / "voorwaarden.yaml", tmp_path / "sources.yaml"
    shutil.copy(voorwaarden.SOURCES, sources)
    voorwaarden.save_candidates("arbit", META, [dict(c) for c in CANDIDATES])
    server = web.serve(0, databank, sources)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"

    def call(path, body=None, headers=None):
        data = None if body is None else json.dumps(body).encode()
        default = {"Content-Type": "application/json"} if body is not None else {}
        request = urllib.request.Request(base + path, data=data, headers=headers or default)
        try:
            with urllib.request.urlopen(request) as response:
                return response.status, response.read().decode()
        except urllib.error.HTTPError as error:
            return error.code, error.read().decode()

    yield call, databank
    server.shutdown()
    server.server_close()


def test_page_and_lists(site):
    call, _ = site
    status, page = call("/")
    assert status == 200 and "Voorwaarden-databank" in page
    assert json.loads(call("/api/voorwaarden")[1]) == []
    assert json.loads(call("/api/sleutels")[1]) == [
        {"sleutel": "arbit", "label": "arbit", "totaal": 2, "open": 2}]
    assert len(json.loads(call("/api/themas")[1])) >= 5
    assert call("/api/bestaat-niet")[0] == 404


def test_traceability_lays_out_terms_per_objective_and_factor(site):
    call, _ = site
    data = json.loads(call("/api/herleiding")[1])
    assert [d["id"] for d in data["doelen"]] == [f"SOV-{n}" for n in range(1, 9)]
    assert all(d["termen"] > 0 and 0 < d["gedekt"] <= len(d["factoren"]) for d in data["doelen"])
    data_ai = data["doelen"][2]
    key_control = next(f for f in data_ai["factoren"] if f["id"] == "SOV-3.1")
    term = next(t for t in key_control["termen"] if t["term"] == "sleutelbeheer")
    assert term["thema"] == "sleutelbeheer" and {"id", "titel"} <= set(term["svb"][0])
    assert any(not f["termen"] for d in data["doelen"] for f in d["factoren"])  # gaps stay visible
    assert {t["term"] for t in data["algemeen"]} >= {"soevereiniteit", "digitale autonomie"}


def test_review_writes_the_databank_and_export_follows(site):
    call, databank = site
    assert call("/api/export")[0] == 400  # nothing with SEAL levels yet
    status, body = call("/api/keur", {"sleutel": "arbit", "nr": 1, "actie": "opnemen",
                                      "soort": "contractclausule", "thema": "exit",
                                      "levels": ["SEAL-3", "SEAL-2"], "text": "Wederpartij  werkt mee.",
                                      "documentsoort": "conceptovereenkomst",
                                      "door": "Tester"})
    assert status == 200 and json.loads(body) == {"status": "opgenomen", "id": "VW-ARBIT-32-1"}
    assert json.loads(call("/api/keur", {"sleutel": "arbit", "nr": 2, "actie": "overslaan"})[1])["id"] is None

    [record] = catalog.load_file("voorwaarden", databank)["voorwaarden"]
    assert record["levels"] == ["SEAL-2", "SEAL-3"] and record["gekeurd_door"] == "Tester"
    assert record["text"] == "Wederpartij werkt mee." and record["documentsoort"] == "conceptovereenkomst"
    assert json.loads(call("/api/voorwaarden?documentsoort=leidraad")[1]) == []
    assert json.loads(call("/api/kandidaten?sleutel=arbit")[1])["kandidaten"][0]["documentsoort"] == (
        "modelvoorwaarden")
    assert json.loads(call("/api/sleutels")[1])[0]["open"] == 0
    found = json.loads(call("/api/voorwaarden?thema=exit&zoek=werkt")[1])
    assert [r["id"] for r in found] == ["VW-ARBIT-32-1"]
    assert json.loads(call("/api/voorwaarden?soort=eis")[1]) == []

    status, library = call("/api/export")
    assert status == 200 and "VW-ARBIT-32-1" in library and "contractclausule" in library


def test_bad_requests_are_refused_with_a_message(site):
    call, databank = site
    wrong = {"sleutel": "arbit", "nr": 1, "actie": "opnemen", "soort": "iets", "thema": "exit"}
    status, body = call("/api/keur", wrong)
    assert status == 400 and "fout" in json.loads(body)
    assert call("/api/keur", {"sleutel": "arbit", "nr": 99, "actie": "overslaan"})[0] == 400
    assert call("/api/kandidaten?sleutel=../../etc")[0] == 400
    assert call("/api/haal", {"id": "abc"})[0] == 400
    assert call("/api/zoek?bron=bund&cpv=72000000-5")[0] == 400
    assert call("/api/zoek?bron=elders&term=cloud")[0] == 400
    assert "ted" in json.loads(call("/api/zoekbronnen")[1])
    assert not databank.exists()


def test_only_local_json_requests_are_accepted(site):
    call, _ = site
    assert call("/api/voorwaarden", headers={"Host": "evil.example"})[0] == 403
    form = {"Content-Type": "application/x-www-form-urlencoded"}
    assert call("/api/keur", {"sleutel": "arbit", "nr": 2, "actie": "overslaan"}, headers=form)[0] == 415
