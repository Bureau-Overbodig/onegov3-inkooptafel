"""De omgeving per organisatie (server/) en de toets op procesniveau. Zonder netwerk.

Wat hier bewaakt wordt:
- een organisatie ziet nooit een sessie van een andere organisatie;
- alleen de verantwoordelijke, of de rol waaraan een vraag is toegewezen, kan die vraag beantwoorden;
- elke wijziging staat in het logboek met wie, wanneer, de oude en de nieuwe waarde;
- de koppeling van toets naar vragen (toets-koppeling.yaml) geeft voorstellen, geen antwoorden, en verwijst naar
  bestaande vragen en geldige waarden;
- het GEMMA-uittreksel leest de keten component -> service -> bedrijfsfunctie.
"""

from __future__ import annotations

import importlib.util
import json
import sys
import threading
import urllib.error
import urllib.request
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "server"))

import advies as A  # noqa: E402
import db  # noqa: E402
import gemma_bouw  # noqa: E402
import koppeling  # noqa: E402
import registers  # noqa: E402

# Eigen modulenaam: 'app' is te algemeen om naast andere tests te laden.
_spec = importlib.util.spec_from_file_location("omgeving_app", HERE / "server" / "app.py")
app = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(app)

M = A.Model.laad()
DEMO = app.lees_yaml(HERE / "server" / "demo.yaml")
ROLLEN = app.lees_yaml(HERE / "rollen.yaml")["rollen"]


@pytest.fixture
def con(tmp_path):
    c = db.verbind(tmp_path / "omgeving.db")
    db.vul_demo(c, DEMO, ROLLEN)
    yield c
    c.close()


def als(con, gebruiker: str) -> dict:
    return db.wie(con, db.log_in(con, gebruiker))


def geweigerd(status: int, doe) -> None:
    with pytest.raises(app.Probleem) as fout:
        doe()
    assert fout.value.status == status


# ---------------------------------------------------------------- organisaties en rollen


def test_demo_organisaties_zijn_de_g4_en_de_organisaties_uit_de_casussen(con):
    orgs = {o["id"]: o for o in db.organisaties(con)}
    assert {"amsterdam", "rotterdam", "den-haag", "utrecht"} <= set(orgs)  # G4
    casussen = {c for o in DEMO["organisaties"].values() for c in o.get("casussen", [])}
    assert casussen == {p.stem for p in (HERE / "casussen").glob("*.yaml")}, "elke casus hoort bij een demo-organisatie"
    assert all({g["rol"] for g in o["gebruikers"]} == set(ROLLEN) for o in orgs.values())


def test_elke_vraag_ligt_bij_een_bestaande_rol():
    assert all(q.get("wie") in ROLLEN for q in M.vragen.values())


def test_een_organisatie_ziet_geen_sessie_van_een_andere(con):
    sanne, vreemd = als(con, "purmerend-inkoop"), als(con, "utrecht-inkoop")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG"})["id"]
    app.bewaar(con, sanne, {"id": sid, "antwoorden": {"dienstmodel": "saas"}})

    assert [s["id"] for s in db.sessies(con, "purmerend", "inkoop")] == [sid]
    assert db.sessies(con, "utrecht", "inkoop") == []
    assert db.sessie(con, "utrecht", sid) is None
    assert db.logboek(con, "utrecht", sid) == [] and db.processen(con, "utrecht", sid) == []
    for route in (app.GET["/api/sessie"], app.GET["/api/logboek"]):
        geweigerd(404, lambda route=route: route(con, vreemd, {"id": str(sid)}))
    geweigerd(404, lambda: app.bewaar(con, vreemd, {"id": sid, "antwoorden": {"dienstmodel": "licentie"}}))
    geweigerd(404, lambda: app.wijs_toe(con, vreemd, {"id": sid, "vraag": "dienstmodel", "rol": "privacy"}))
    geweigerd(404, lambda: app.proces_erbij(con, vreemd, {"id": sid, "bron": "eigen", "naam": "X"}))
    assert db.sessie(con, "purmerend", sid)["antwoorden"]["dienstmodel"]["waarde"] == "saas"


def test_alleen_de_toegewezen_rol_beantwoordt_een_vraag(con):
    sanne, priya, karim = als(con, "purmerend-inkoop"), als(con, "purmerend-privacy"), als(con, "purmerend-ciso")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG"})["id"]
    ja = {"id": sid, "antwoorden": {"persoonsgegevens": True}}

    geweigerd(403, lambda: app.bewaar(con, priya, ja))  # nog niet toegewezen
    s = app.wijs_toe(con, sanne, {"id": sid, "vraag": "persoonsgegevens", "rol": "privacy"})
    assert s["toewijzingen"]["persoonsgegevens"]["rol_naam"] == "Privacy officer"
    assert app.sessie_voor_pagina(con, priya, sid)["voor_mij"] == ["persoonsgegevens"]
    assert db.sessies(con, "purmerend", "privacy")[0]["voor_mij"] == 1

    geweigerd(403, lambda: app.bewaar(con, karim, ja))  # andere rol
    geweigerd(403, lambda: app.bewaar(con, priya, {"id": sid, "antwoorden": {"dienstmodel": "saas"}}))  # andere vraag
    geweigerd(
        403, lambda: app.bewaar(con, priya, {"id": sid, "stand": {"seal": "SEAL-4"}})
    )  # de stand is van de verantwoordelijke
    geweigerd(403, lambda: app.wijs_toe(con, priya, {"id": sid, "vraag": "ai", "rol": "privacy"}))

    na = app.bewaar(con, priya, ja)
    assert na["antwoorden"]["persoonsgegevens"] == {
        **na["antwoorden"]["persoonsgegevens"],
        "waarde": True,
        "door": "Priya",
    }
    assert na["voor_mij"] == [] and not na["mag_alles"]


def test_ongeldige_antwoorden_en_rollen_worden_geweigerd(con):
    sanne = als(con, "purmerend-inkoop")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG"})["id"]
    geweigerd(400, lambda: app.bewaar(con, sanne, {"id": sid, "antwoorden": {"dienstmodel": "iets"}}))
    geweigerd(400, lambda: app.bewaar(con, sanne, {"id": sid, "antwoorden": {"bestaat_niet": True}}))
    geweigerd(400, lambda: app.wijs_toe(con, sanne, {"id": sid, "vraag": "ai", "rol": "koning"}))
    geweigerd(400, lambda: app.nieuwe_sessie(con, sanne, {"titel": " "}))
    geweigerd(400, lambda: app.nieuwe_sessie(con, sanne, {"titel": "X", "casus": "../../advies"}))


def test_elke_wijziging_staat_in_het_logboek(con):
    sanne, priya = als(con, "purmerend-inkoop"), als(con, "purmerend-privacy")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG", "casus": "bag-purmerend"})["id"]
    app.bewaar(con, sanne, {"id": sid, "antwoorden": {"persoonsgegevens": "onbekend"}, "stand": {"seal": "SEAL-2"}})
    app.wijs_toe(con, sanne, {"id": sid, "vraag": "persoonsgegevens", "rol": "privacy"})
    app.bewaar(con, priya, {"id": sid, "antwoorden": {"persoonsgegevens": True}})
    app.bewaar(con, priya, {"id": sid, "antwoorden": {"persoonsgegevens": True}})  # geen wijziging: geen regel

    log = db.logboek(con, "purmerend", sid)
    assert [(r["gebruiker"], r["actie"], r["onderwerp"], r["oud"], r["nieuw"]) for r in reversed(log)] == [
        ("Sanne", "sessie gestart", "SaaS BAG", None, None),
        ("Sanne", "antwoord gegeven", "persoonsgegevens", None, "onbekend"),
        ("Sanne", "stand gewijzigd", "seal", None, "SEAL-2"),
        ("Sanne", "vraag toegewezen", "persoonsgegevens", None, "privacy"),
        ("Priya", "antwoord gewijzigd", "persoonsgegevens", "onbekend", True),
    ]
    assert all(r["tijd"] and r["rol"] for r in log)
    assert not [f for f in dir(db) if "logboek" in f and f != "logboek"], (
        "het logboek kan alleen worden gelezen en aangevuld"
    )


# ---------------------------------------------------------------- de toets op procesniveau


TOETS = {
    "proceskritikaliteit": {"gevolg_72u": "merkbaar", "noodoplossing": "deels", "oordeel": "kern"},
    "beschikbaarheid": {"B1": "week", "B2": "dag-deel"},
    "integriteit": {"I1": 3},
    "vertrouwelijkheid": {"V1": "nee", "V5": "ja"},
}


def proces(naam: str, toets: dict | None, **extra) -> dict:
    return {"naam": naam, "extra": extra, "toets": toets, "profiel": koppeling.profiel(naam, toets) if toets else None}


IK = {"org_naam": "Gemeente Purmerend", "instellingen": {"organisatie": "decentraal"}}


def test_het_profiel_komt_uit_de_bestaande_toets():
    p = koppeling.profiel("BAG Beheer", TOETS)
    assert (p["proceskritikaliteit"], p["B"], p["B_bepaald_door"], p["I"], p["V"]) == (
        "kern",
        4,
        ["B2"],
        3,
        "vertrouwelijk",
    )
    with pytest.raises(ValueError):
        koppeling.profiel("X", {"beschikbaarheid": {"B1": "bestaat-niet"}})


def test_de_toets_stelt_antwoorden_voor_met_herkomst():
    v = koppeling.voorstellen([proces("BAG Beheer", TOETS, component="BAG-beheercomponent")], IK)
    assert {q: x["waarde"] for q, x in v.items()} == {
        "organisatie": "decentraal",
        "kritiek_proces": False,
        "continuiteit": "hoog",
        "persoonsgegevens": True,
        "basisregistratie": True,
    }
    assert "B4, bepaald door B2" in v["continuiteit"]["herkomst"] and "BAG Beheer" in v["continuiteit"]["herkomst"]
    assert all(x["herkomst"] and x["bron"] for x in v.values())


def test_over_meerdere_processen_telt_het_zwaarste_en_onbekend_geeft_geen_voorstel():
    licht = proces(
        "Roosteren", {**TOETS, "beschikbaarheid": {"B1": "meer-dan-een-week"}, "vertrouwelijkheid": {"V5": "nee"}}
    )
    kritiek = proces("Uitkeren", {**TOETS, "proceskritikaliteit": {"formeel_kritiek": True}})
    samen = koppeling.voorstellen([licht, kritiek], IK)
    assert (
        samen["kritiek_proces"]["waarde"],
        samen["continuiteit"]["waarde"],
        samen["persoonsgegevens"]["waarde"],
    ) == (True, "hoog", True)
    assert "Uitkeren" in samen["kritiek_proces"]["herkomst"]

    # Eén proces is nog niet getoetst: de uitkomst kan nog zwaarder worden, dus geen voorstel voor "niet kritiek" of
    # voor de continuïteit. Wat al zeker is (een proces met persoonsgegevens), blijft een voorstel.
    half = koppeling.voorstellen([licht, proces("Nog te doen", None)], IK)
    assert "kritiek_proces" not in half and "continuiteit" not in half and "persoonsgegevens" not in half
    half = koppeling.voorstellen([proces("BAG Beheer", TOETS), proces("Nog te doen", None)], IK)
    assert set(half) == {"organisatie", "persoonsgegevens", "basisregistratie"}
    assert set(koppeling.voorstellen([], IK)) == {"organisatie"}


def test_de_koppelregels_verwijzen_naar_bestaande_vragen_en_geldige_antwoorden():
    r = koppeling.regels()
    assert not A.controleer_antwoorden(M, {x["vraag"]: x["dan"] for x in r["regels"]}, "SEAL-2")
    for x in r["regels"]:
        assert not A.controleer_antwoorden(M, {x["vraag"]: x["dan"]}, "SEAL-2")
        assert set(x["als"]) <= {"kritikaliteit", "b", "v", "basisregistratie"}
    v_vragen = {q["id"] for q in koppeling.toets_definitie()["vertrouwelijkheid"]["questions"]}
    assert all(set(x["als"].get("v", {})) <= v_vragen for x in r["regels"])


def test_een_toegewezen_toets_vult_alleen_die_rol_in(con):
    sanne, petra, karim = als(con, "purmerend-inkoop"), als(con, "purmerend-proceseigenaar"), als(con, "purmerend-ciso")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG"})["id"]
    s = app.proces_erbij(
        con,
        sanne,
        {
            "id": sid,
            "bron": "gemma",
            "verwijzing": "id-1",
            "naam": "BAG Beheer",
            "component": "BAG-beheercomponent",
            "biv": {"B": 2, "I": 3, "V": 1},
        },
    )
    pid = s["processen"][0]["id"]
    assert (
        s["processen"][0]["extra"]["biv"] == {"B": 2, "I": 3, "V": 1}
        and s["voorstellen"]["basisregistratie"]["waarde"] is True
    )
    invullen = {"id": sid, "proces": pid, "toets": TOETS}

    geweigerd(403, lambda: app.toets_invullen(con, petra, invullen))
    geweigerd(403, lambda: app.proces_erbij(con, petra, {"id": sid, "bron": "eigen", "naam": "X"}))
    app.toets_toewijzen(con, sanne, {"id": sid, "proces": pid, "rol": "proceseigenaar"})
    assert db.sessies(con, "purmerend", "proceseigenaar")[0]["toetsen_voor_mij"] == 1
    geweigerd(403, lambda: app.toets_invullen(con, karim, invullen))
    na = app.toets_invullen(con, petra, invullen)
    assert na["processen"][0]["profiel"]["B"] == 4 and na["voorstellen"]["continuiteit"]["waarde"] == "hoog"
    geweigerd(400, lambda: app.toets_invullen(con, petra, {**invullen, "toets": {"integriteit": {"I1": 9}}}))
    assert [r["actie"] for r in db.logboek(con, "purmerend", sid)][:2] == ["toets ingevuld", "toets toegewezen"]


# ---------------------------------------------------------------- registers

ARCHIMATE = """<model xmlns="http://www.opengroup.org/xsd/archimate/3.0/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
 <elements>
  <element identifier="c1" xsi:type="ApplicationComponent"><name>Voorbeeldcomponent</name>
   <documentation>Beheert iets.</documentation>
   <properties><property propertyDefinitionRef="p1"><value>2</value></property>
    <property propertyDefinitionRef="p2"><value>3 : grote impact</value></property></properties></element>
  <element identifier="c2" xsi:type="ApplicationComponent"><name>Los onderdeel</name></element>
  <element identifier="s1" xsi:type="ApplicationService"><name>Beheren van iets</name></element>
  <element identifier="f1" xsi:type="BusinessFunction"><name>Iets beheren</name>
   <documentation>Het beheer.</documentation></element>
  <element identifier="f0" xsi:type="BusinessFunction"><name>Beheren leefomgeving</name></element>
 </elements>
 <relationships>
  <relationship identifier="r1" source="c1" target="s1" xsi:type="Realization"/>
  <relationship identifier="r2" source="s1" target="f1" xsi:type="Serving"/>
  <relationship identifier="r3" source="f0" target="f1" xsi:type="Composition"/>
 </relationships>
 <propertyDefinitions>
  <propertyDefinition identifier="p1" type="string"><name>Beschikbaarheid</name></propertyDefinition>
  <propertyDefinition identifier="p2" type="string"><name>Integriteit</name></propertyDefinition></propertyDefinitions>
</model>"""


def test_gemma_uittreksel_leest_de_keten_component_naar_bedrijfsfunctie():
    g = gemma_bouw.bouw(ARCHIMATE.encode())
    assert [c["naam"] for c in g["componenten"]] == ["Voorbeeldcomponent"], (
        "een component zonder BIV en zonder keten valt af"
    )
    c = g["componenten"][0]
    assert c["biv"] == {"B": 2, "I": 3} and c["processen"] == ["f1"]
    assert g["processen"]["f1"] == {
        "naam": "Iets beheren",
        "uitleg": "Het beheer.",
        "soort": "bedrijfsfunctie",
        "onderdeel_van": "Beheren leefomgeving",
    }
    gevonden = registers.zoek_gemma("voorbeeld", g)
    assert gevonden[0]["processen"][0]["naam"] == "Iets beheren" and registers.zoek_gemma("bestaat niet", g) == []


def test_verwerkingsregisters_worden_gelezen_en_ontbreken_netjes(monkeypatch):
    assert registers.publiosa("https://x.example", {"data": [{"uuid": "u1", "title": "Grof vuil"}]}) == [
        {"id": "u1", "naam": "Grof vuil", "url": "https://x.example/details/u1"}
    ]
    assert registers.opendatasoft({"results": [{"naam_verwerking": "BAG", "hoofdproces": "Wonen"}, {}]}) == [
        {"id": "BAG", "naam": "BAG", "uitleg": "Wonen", "url": ""}
    ]
    with pytest.raises(registers.NietBeschikbaar):
        registers.zoek_verwerkingen(None, "bag")

    def kapot(url):
        raise OSError("geen netwerk")

    monkeypatch.setattr(registers, "haal", kapot)
    antwoord = app.register(
        lambda: registers.zoek_verwerkingen({"soort": "publiosa", "url": "https://x.example"}, "bag")
    )
    assert antwoord["resultaten"] == [] and "geen antwoord" in antwoord["melding"]


# ---------------------------------------------------------------- over HTTP


@pytest.fixture
def site(tmp_path):
    server = app.maak_server(0, tmp_path / "omgeving.db")
    threading.Thread(target=server.serve_forever, daemon=True).start()
    basis = f"http://127.0.0.1:{server.server_address[1]}"

    def vraag(pad, body=None, koppen=None):
        data = None if body is None else json.dumps(body).encode()
        verzoek = urllib.request.Request(
            basis + pad,
            data=data,
            headers={**({"Content-Type": "application/json"} if body is not None else {}), **(koppen or {})},
        )
        try:
            with urllib.request.urlopen(verzoek) as r:
                return r.status, r.read().decode(), r.headers
        except urllib.error.HTTPError as fout:
            return fout.code, fout.read().decode(), fout.headers

    yield vraag
    server.shutdown()
    server.server_close()


def test_zonder_inlog_alleen_de_keuzelijst_en_de_pagina(site):
    status, tekst, _ = site("/api/ik")
    assert (
        status == 200
        and json.loads(tekst)["ik"] is None
        and len(json.loads(tekst)["organisaties"]) == len(DEMO["organisaties"])
    )
    assert site("/api/sessies")[0] == 401 and site("/api/sessie?id=1")[0] == 401
    assert site("/api/sessies", {"titel": "X"})[0] == 401
    assert site("/")[0] == 200 and "omgeving.js" in site("/")[1]
    assert site("/..%2Fadvies.py")[0] == 404 and site("/../server/demo.yaml")[0] == 404
    assert site("/api/ik", koppen={"Host": "kwaad.example"})[0] == 403
    assert site("/api/inlog", {"gebruiker": "bestaat-niet"})[0] == 400


def test_inloggen_geeft_een_koekje_en_daarmee_de_eigen_sessies(site):
    status, tekst, koppen = site("/api/inlog", {"gebruiker": "purmerend-inkoop"})
    koekje = koppen["Set-Cookie"]
    assert status == 200 and json.loads(tekst)["ik"]["org_naam"] == "Gemeente Purmerend"
    assert "HttpOnly" in koekje and "SameSite=Strict" in koekje
    mee = {"Cookie": koekje.split(";")[0]}
    assert json.loads(site("/api/sessies", {"titel": "SaaS BAG"}, mee)[1]) == {"id": 1}
    assert [s["titel"] for s in json.loads(site("/api/sessies", koppen=mee)[1])] == ["SaaS BAG"]
    assert site("/api/uitlog", {}, mee)[0] == 200 and site("/api/sessies", koppen=mee)[0] == 401
