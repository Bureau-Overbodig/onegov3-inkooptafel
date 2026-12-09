"""Tests for the voorwaarden databank. No network: sources are small inline fixtures."""

from __future__ import annotations

import io
import json
import shutil
import zipfile

import pytest

from inkooptafel import bronnen, catalog, selectie, voorwaarden

THEMES = catalog.load("zoektermen")["themas"]
COMPILED = bronnen.compile_themes(THEMES)

BWB = b"""<toestand><bijlage>
<divisie><kop><label>Artikel</label><nr>32</nr><titel>Exitclausule</titel></kop>
  <lijst>
    <li><li.nr>32.1.</li.nr><al>Wederpartij werkt mee aan de overdracht.</al></li>
    <li><li.nr>32.2.</li.nr><al>De kosten zijn voor Wederpartij.</al>
      <meta-data><jcis><jci>weg</jci></jcis></meta-data></li>
  </lijst></divisie>
<divisie><kop><label>Artikel</label><nr>3</nr><titel>Status</titel></kop>
  <al>Alleen schriftelijk.</al></divisie>
<divisie><kop><label>Hoofdstuk</label><nr>1</nr><titel>Algemeen</titel></kop></divisie>
</bijlage></toestand>"""

META = {"source": "arbit", "herkomst": "modelvoorwaarde", "url": "https://example.org/arbit",
        "datum": "2022-09-10", "id_prefix": "VW-ARBIT"}
TENDER = {"source": "hent-amsterdam", "herkomst": "aanbesteding", "url": "https://example.org/tn",
          "opdrachtgever": "Gemeente X", "aanbesteding": "Hosting", "id_prefix": "VW-TN-1"}


def candidate(**extra):
    return {"document": "PvE.pdf", "pagina": 4, "text": "De data blijft binnen de EER.",
            "termen": ["binnen de EER"], "themas": ["datalocatie"], "sov": ["SOV-3"], **extra}


def test_shipped_databank_is_valid():
    assert voorwaarden.problems(catalog.load("voorwaarden")) == []


def test_every_search_term_is_traceable_to_svb_or_ecsf():
    catalogue = catalog.load("zoektermen")
    factors = {f["id"]: f["sov"] for f in catalogue["ecsf_factoren"]}
    assert len(factors) == len(catalogue["ecsf_factoren"])
    assert all(fid.startswith(sov + ".") for fid, sov in factors.items())
    measures = catalog.load_yaml(catalog.DATA_DIR / "svb-maatregelen.yaml")["requirements"]
    terms = [entry["term"] for theme in THEMES for entry in theme["termen"]]
    assert len(terms) == len(set(terms))
    for theme in THEMES:
        objectives = set()
        for entry in theme["termen"]:
            pattern = bronnen.term_pattern(entry["term"])
            literal = [m["id"] for m in measures if pattern.search(f"{m.get('title', '')} {m['text']}")]
            assert entry.get("svb", []) == literal, f"svb list of '{entry['term']}' is not what the data says"
            assert set(entry.get("ecsf", [])) <= set(factors) | {"ECSF"}, entry["term"]
            objectives |= {factors[f] for f in entry.get("ecsf", []) if f != "ECSF"}
        assert theme["sov"] == sorted(objectives), theme["id"]


def test_themes_cover_all_eight_sovereignty_objectives():
    covered = {sov for theme in THEMES for sov in theme["sov"]}
    assert covered == {f"SOV-{n}" for n in range(1, 9)}


def test_parse_bwb_splits_articles_into_clauses():
    clauses = bronnen.parse_bwb(BWB)
    assert [c["artikel"] for c in clauses] == ["32.1", "32.2", "3"]
    assert clauses[0] == {"artikel": "32.1", "title": "Exitclausule",
                          "text": "Wederpartij werkt mee aan de overdracht."}
    assert "weg" not in clauses[1]["text"]


@pytest.mark.parametrize("text, expected", [
    ("Er is een exitstrategie vereist.", True),
    ("Een exit-strategie en een Exit Strategie.", True),
    ("Opslag vindt plaats binnen de EER.", True),
    ("Een beer in het bos.", False),
    ("Meer over de leer.", False),
])
def test_term_matching(text, expected):
    assert (bronnen.match_text(text, COMPILED) is not None) is expected


def test_find_passages_keeps_paragraph_page_and_theme():
    pages = [(1, "Inleiding zonder treffer.\n\nNog een alinea."),
             (7, "Eis 12.\n\nDe data wordt uitsluitend binnen de EER opgeslagen. Sleutelbeheer ligt bij "
                 "Opdrachtgever.\n\nSlot.")]
    [passage] = bronnen.find_passages(pages, COMPILED)
    assert passage["pagina"] == 7
    assert passage["text"].startswith("De data wordt") and passage["text"].endswith("Opdrachtgever.")
    assert passage["themas"] == ["datalocatie", "sleutelbeheer"]
    assert passage["sov"] == ["SOV-3"]


def test_long_text_is_cut_to_a_window_around_the_hit():
    text = "Vulling zonder betekenis. " * 200 + "Er geldt een exitplan. " + "Nog meer vulling. " * 200
    [passage] = bronnen.find_passages([(1, text)], COMPILED)
    assert "exitplan" in passage["text"] and len(passage["text"]) < 1300


def test_scan_reads_docx_and_drops_repeats(tmp_path):
    xml = ('<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
           "<w:p><w:r><w:t>Leverancier voorkomt vendor </w:t></w:r><w:r><w:t>lock-in.</w:t></w:r></w:p>"
           "<w:p><w:r><w:t>Niets bijzonders.</w:t></w:r></w:p></w:body></w:document>")
    for name in ("a.docx", "b.docx"):
        with zipfile.ZipFile(tmp_path / name, "w") as archive:
            archive.writestr("word/document.xml", xml)
    sheet = ('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
             "<si><t>Nr</t></si><si><r><t>Er is een </t></r><r><t>exitplan.</t></r></si></sst>")
    with zipfile.ZipFile(tmp_path / "c.xlsx", "w") as archive:
        archive.writestr("xl/sharedStrings.xml", sheet)
    (tmp_path / "kapot.pdf").write_bytes(b"geen pdf")
    candidates, unreadable = voorwaarden.scan_files(list(tmp_path.iterdir()), THEMES)
    assert [(c["document"], c["text"]) for c in candidates] == [
        ("a.docx", "Leverancier voorkomt vendor lock-in."), ("c.xlsx", "Er is een exitplan.")]
    assert len(unreadable) == 1 and unreadable[0].startswith("kapot.pdf")


def test_unpack_zip_flattens_paths_and_skips_other_types(tmp_path):
    import io

    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as archive:
        archive.writestr("../../kwaad.pdf", b"x")
        archive.writestr("map/script.sh", b"x")
    written, skipped = bronnen.unpack_zip(buffer.getvalue(), tmp_path)
    assert [p.parent for p in written] == [tmp_path] and written[0].name == "kwaad.pdf"
    assert skipped == ["map/script.sh"]


def test_record_ids_and_fields():
    db = {"voorwaarden": []}
    model = voorwaarden.make_record(db, META, candidate(artikel="32.1", title="Exitclausule", pagina=None),
                                    soort="contractclausule", today="2026-12-09")
    assert model["id"] == "VW-ARBIT-32-1" and model["vindplaats"]["artikel"] == "32.1"
    assert model["documentsoort"] == "modelvoorwaarden"
    assert "levels" not in model and "pagina" not in model["vindplaats"]
    first = voorwaarden.make_record(db, TENDER, candidate(), soort="eis", levels=["SEAL-3"],
                                    today="2026-12-09")
    db["voorwaarden"].append(first)
    second = voorwaarden.make_record(db, TENDER, candidate(), soort="eis", today="2026-12-09")
    assert (first["id"], second["id"]) == ("VW-TN-1-01", "VW-TN-1-02")
    assert first["documentsoort"] == "programma-van-eisen"  # from the file name "PvE.pdf"
    chosen = voorwaarden.make_record(db, TENDER, candidate(), soort="eis", today="2026-12-09",
                                     documentsoort="conceptovereenkomst")
    assert chosen["documentsoort"] == "conceptovereenkomst"
    assert first["vindplaats"]["opdrachtgever"] == "Gemeente X"
    assert catalog.validate("voorwaarden", {"voorwaarden": [model, first, second]}) == []


@pytest.mark.parametrize("name, expected", [
    ("Bijlage A - Programma van Eisen en Wensen.xlsx", "programma-van-eisen"),
    ("Bijlage 1B BAG voorziening - ICT inkoopvereisten 921380.xlsx", "programma-van-eisen"),
    ("Bijlage 7.3 Requirements informatiesystemen.xlsx", "programma-van-eisen"),
    ("Bijlage E - Concept Overeenkomst.pdf", "conceptovereenkomst"),
    ("Bijlage 7.5.3 Concept Tripartite-overeenkomst.pdf", "conceptovereenkomst"),
    ("Bijlage H - Standaard verwerkersovereenkomst.pdf", "verwerkersovereenkomst"),
    ("Bijlage J - Concept-verwerkersovereenkomst.docx", "verwerkersovereenkomst"),
    ("Aanbestedingsleidraad Datacenter.docx", "leidraad"),
    ("Bijlage E - Prijzenblad.xlsx", "overig"),
])
def test_document_kind_from_file_name(name, expected):
    assert voorwaarden.document_kind(name) == expected
    assert voorwaarden.document_kind(name, "modelvoorwaarde") == "modelvoorwaarden"


def test_problems_reports_unknown_source_and_duplicates():
    record = voorwaarden.make_record({"voorwaarden": []}, {**TENDER, "source": "bestaat-niet"}, candidate(),
                                     soort="eis", today="2026-12-09")
    found = voorwaarden.problems({"voorwaarden": [record, record]})
    assert any("duplicate id" in line for line in found)
    assert any("bestaat-niet" in line for line in found)


def test_add_source_appends_once_and_keeps_file_valid(tmp_path):
    sources = tmp_path / "sources.yaml"
    shutil.copy(voorwaarden.SOURCES, sources)
    entry = {"id": "tn-1", "name": 'Hosting: "proef", Gemeente X', "category": "practice",
             "url": "https://example.org/tn", "notes": "test"}
    assert voorwaarden.add_source(entry, sources) is True
    assert voorwaarden.add_source(entry, sources) is False
    data = catalog.load_file("sources", sources)
    assert data["sources"][-1]["name"] == 'Hosting: "proef", Gemeente X'
    assert sources.read_text(encoding="utf-8").startswith(voorwaarden.SOURCES.read_text(encoding="utf-8"))


def test_keur_and_export_feed_selectie(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("INKOOPTAFEL_CACHE", str(tmp_path / "cache"))
    databank, sources, export = (tmp_path / name for name in ("voorwaarden.yaml", "sources.yaml", "lib.yaml"))
    shutil.copy(voorwaarden.SOURCES, sources)
    clauses = [{"document": "ARBIT-2022", **c, **bronnen.match_text(c["title"] + " " + c["text"], COMPILED)}
               for c in bronnen.parse_bwb(BWB) if bronnen.match_text(c["title"] + " " + c["text"], COMPILED)]
    voorwaarden.save_candidates("arbit", META, clauses)
    common = ["--databank", str(databank), "--bronnen", str(sources)]
    voorwaarden.main([*common, "keur", "arbit", "--neem", "1", "--levels", "3,4"])
    voorwaarden.main([*common, "keur", "arbit", "--neem", "2"])
    voorwaarden.main([*common, "valideer"])
    voorwaarden.main([*common, "exporteer", "--uit", str(export)])
    assert "1 zonder SEAL-niveaus" in capsys.readouterr().out

    library = catalog.load_file("requirements", export)
    assert [r["id"] for r in library["requirements"]] == ["VW-ARBIT-32-1"]
    assert library["requirements"][0]["type"] == "contractclausule"
    assert library["requirements"][0]["source_label"] == "ARBIT-2022, artikel 32.1"
    assert selectie.unknown_sources(library) == []
    selected, _ = selectie.select({"seal": "SEAL-3", "scope": {}}, library)
    _, left_out = selectie.select({"seal": "SEAL-2", "scope": {}}, library)
    assert len(selected) == 1 and len(left_out) == 1


# --- Search in other sources (no network: fetch is replaced) -------------------------------


def test_ted_query_combines_term_cpv_and_date():
    query = bronnen.ted_query('vendor "lock-in"', ["72000000-5", "48000000-8"], "2026-01-31")
    assert query == ('FT ~ "vendor  lock-in" AND classification-cpv IN (72000000 48000000) '
                     "AND publication-date >= 20260131 SORT BY publication-date DESC")


def test_search_ted_prefers_dutch_texts(monkeypatch):
    answer = {"totalNoticeCount": 1, "notices": [{
        "publication-number": "1-2026", "publication-date": "2026-12-09+01:00",
        "notice-type": "cn-standard",
        "buyer-name": {"nld": ["Gemeente X", "Gemeente X"]},
        "notice-title": {"eng": "Cloud", "nld": "Wolk"}}]}
    monkeypatch.setattr(bronnen, "fetch", lambda url, body=None: json.dumps(answer).encode())
    result = bronnen.search("ted", "cloud")
    assert result["totaal"] == 1
    assert result["resultaten"] == [{
        "id": "1-2026", "datum": "2026-12-09", "type": "cn-standard", "opdrachtgever": "Gemeente X",
        "naam": "Wolk", "url": "https://ted.europa.eu/nl/notice/-/detail/1-2026"}]


def test_german_export_filters_on_term_and_cpv():
    files = {
        "notice.csv": "noticeIdentifier,noticeType,publicationDate\na,cn-standard,2026-12-01T00:00:00+01:00\n"
                      "b,cn-standard,2026-12-01T00:00:00+01:00\n",
        "organisation.csv": "noticeIdentifier,organisationName,organisationRole\na,Stadt A,buyer\n"
                            "a,Firma,winner\nb,Stadt B,buyer\n",
        "classification.csv": "noticeIdentifier,mainClassificationCode\na,72510000\nb,45000000\n",
        "purpose.csv": "noticeIdentifier,title,description\na,Cloud Hosting,x\na,Cloud Hosting,Los 1\n"
                       "b,Neubau,mit Cloud Anbindung\n",
    }
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as archive:
        for name, text in files.items():
            archive.writestr(name, text)
    rows = bronnen.de_export_rows(buffer.getvalue(), "cloud", ["72000000-5"])
    assert [(r["id"], r["opdrachtgever"], r["naam"], r["datum"]) for r in rows] == [
        ("a", "Stadt A", "Cloud Hosting", "2026-12-01")]
    assert len(bronnen.de_export_rows(buffer.getvalue(), "cloud", None)) == 2


def test_bund_and_rss_rows_are_read_from_markup():
    page = ("""<ol><li class="results-list__item"><h3 class="results-list__title">
        <a href="/ausschreibungen/detail?tx%5BtenderUid%5D=7&amp;c=1">Betrieb &amp; Hosting</a></h3>
        <p class="results-list__meta results-list__meta--provider">Amt</p>
        <div class="results-list__aside"><span class="results-list__deadline">
        <span class="results-list__meta-label">Angebotsfrist:</span> 16.01.2027 </span> </div></li></ol>""")
    assert bronnen.bund_rows(page) == [{
        "id": "7", "datum": "", "type": "Angebotsfrist: 16.01.2027", "opdrachtgever": "Amt",
        "naam": "Betrieb & Hosting", "url": "https://service.bund.de/ausschreibungen/detail?tx%5BtenderUid%5D=7&c=1"}]
    feed = (b"<rss><channel><item><title>Cloud</title>"
            b"<link>https://vergabeblog.de/2026-10-26/cloud/</link></item></channel></rss>")
    assert bronnen.rss_rows(feed)[0]["datum"] == "2026-10-26"


def test_search_refuses_input_a_source_cannot_use():
    with pytest.raises(ValueError, match="alleen op een zoekterm"):
        bronnen.search("bund", cpv=["72000000-5"])
    with pytest.raises(ValueError, match="JJJJ-MM-DD"):
        bronnen.search("ted", "cloud", vanaf="gisteren")
    with pytest.raises(ValueError, match="Onbekende bron"):
        bronnen.search("elders", "cloud")
