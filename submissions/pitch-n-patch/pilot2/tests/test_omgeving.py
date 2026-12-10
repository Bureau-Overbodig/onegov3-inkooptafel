"""De omgeving per organisatie (server/) en de toets op procesniveau. Zonder netwerk.

Wat hier bewaakt wordt:
- een organisatie ziet nooit een sessie van een andere organisatie;
- alleen de verantwoordelijke, of de rol waaraan een vraag is toegewezen, kan die vraag beantwoorden;
- elke wijziging staat in het logboek met wie, wanneer, de oude en de nieuwe waarde;
- de uitslag van een getoetst proces past op toets-naar-vragen.yaml, en de voorstellen zijn precies die van
  advies.toets_voorstel (geen eigen regels in de server);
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


def test_verwijderen_en_opnieuw_beginnen_kan_alleen_de_verantwoordelijke(con):
    sanne, priya = als(con, "purmerend-inkoop"), als(con, "purmerend-privacy")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG", "casus": "bag-purmerend"})["id"]
    app.bewaar(con, sanne, {"id": sid, "antwoorden": {"persoonsgegevens": True}, "stand": {"seal": "SEAL-2"}})
    app.wijs_toe(con, sanne, {"id": sid, "vraag": "gerubriceerd", "rol": "ciso"})
    app.proces_erbij(con, sanne, {"id": sid, "bron": "eigen", "naam": "BAG Beheer"})
    geweigerd(403, lambda: app.sessie_opnieuw(con, priya, {"id": sid}))
    geweigerd(403, lambda: app.sessie_weg(con, priya, {"id": sid}))
    geweigerd(404, lambda: app.sessie_weg(con, als(con, "utrecht-inkoop"), {"id": sid}))

    # Opnieuw beginnen wist antwoorden, toewijzingen en SEAL; naam, de eerdere aanbesteding en processen blijven.
    voor = app.sessies_lijst(con, sanne)[0]["voortgang"]
    na = app.sessie_opnieuw(con, sanne, {"id": sid})
    assert [x["antwoorden"] for x in na] == [0] and 0 == na[0]["voortgang"] < voor < 100
    s = app.sessie_voor_pagina(con, sanne, sid)
    assert (s["antwoorden"], s["toewijzingen"], s["stand"]) == ({}, {}, {"casus": "bag-purmerend"})
    assert [p["naam"] for p in s["processen"]] == ["BAG Beheer"]
    assert db.logboek(con, "purmerend", sid)[0]["actie"] == "sessie opnieuw begonnen"

    # Verwijderd: weg uit het overzicht en niet meer te openen; in het logboek van de organisatie staat wie het deed.
    assert app.sessie_weg(con, sanne, {"id": sid}) == []
    geweigerd(404, lambda: app.sessie_voor_pagina(con, sanne, sid))
    log = app.organisatie(con, sanne)["logboek"]
    assert (log[0]["actie"], log[0]["onderwerp"], log[0]["gebruiker"]) == ("sessie verwijderd", "SaaS BAG", "Sanne")


def test_de_voortgang_loopt_van_nul_tot_honderd():
    """Alles beantwoord en het SEAL-niveau vastgelegd is 100%; niets is 0%."""
    assert app.voortgang({}, None) == 0
    antwoorden, seal = {}, "SEAL-2"
    for _ in range(len(M.vragen) + 1):
        nodig = A.nog_nodig(M, {"seal": seal, **antwoorden}, set(antwoorden))
        if not nodig:
            break
        halverwege = app.voortgang(antwoorden, None)
        assert 0 <= halverwege < 100
        antwoorden[nodig[0]] = "onbekend"
    assert app.voortgang(antwoorden, seal) == 100


def test_instellingen_van_de_organisatie_mensen_rollen_en_email(con):
    sanne = als(con, "purmerend-inkoop")
    inst = app.organisatie(con, sanne)
    assert {g["rol"] for g in inst["gebruikers"]} == set(ROLLEN)
    assert all(g["email"].endswith(".example") for g in inst["gebruikers"]), "demo-adressen zijn verzonnen"

    # Iemand toevoegen, en een bestaande persoon een andere rol en een ander adres geven.
    inst = app.gebruiker_bewaar(con, sanne, {"naam": "Noor", "email": "noor@purmerend.example", "rol": "ciso"})
    noor = next(g for g in inst["gebruikers"] if g["naam"] == "Noor")
    inst = app.gebruiker_bewaar(con, sanne, {"id": noor["id"], "naam": "Noor", "email": "", "rol": "jurist"})
    assert next(g for g in inst["gebruikers"] if g["id"] == noor["id"])["rol_naam"] == ROLLEN["jurist"]["naam"]
    assert als(con, noor["id"])["rol"] == "jurist", "de nieuwe persoon kan inloggen"
    assert [(r["actie"], r["onderwerp"]) for r in inst["logboek"][:2]] == [
        ("gebruiker gewijzigd", "Noor"),
        ("gebruiker toegevoegd", "Noor"),
    ]
    assert inst["logboek"][0]["nieuw"] == {"email": "", "rol": "jurist"}

    geweigerd(400, lambda: app.gebruiker_bewaar(con, sanne, {"naam": "X", "email": "geen-adres", "rol": "ciso"}))
    geweigerd(400, lambda: app.gebruiker_bewaar(con, sanne, {"naam": "X", "email": "", "rol": "bestaat-niet"}))
    geweigerd(400, lambda: app.gebruiker_bewaar(con, sanne, {"naam": " ", "rol": "ciso"}))
    # Een gebruiker van een andere organisatie kun je niet wijzigen.
    geweigerd(404, lambda: app.gebruiker_bewaar(con, sanne, {"id": "utrecht-inkoop", "naam": "X", "rol": "ciso"}))
    assert noor["id"] not in {g["id"] for g in app.organisatie(con, als(con, "utrecht-inkoop"))["gebruikers"]}

    inst = app.organisatie_wijzig(con, sanne, {"naam": "Purmerend", "organisatie": "rijk"})
    assert (inst["naam"], inst["organisatie"]) == ("Purmerend", "rijk")
    assert db.organisaties(con) and "Purmerend" in {o["naam"] for o in db.organisaties(con)}
    geweigerd(400, lambda: app.organisatie_wijzig(con, sanne, {"naam": "Purmerend", "organisatie": "onzin"}))


def test_een_bestaande_database_krijgt_de_nieuwe_kolommen(tmp_path):
    """Wie de server al draaide, houdt zijn sessies: de kolommen komen erbij en de adressen worden gevuld."""
    oud = db.sqlite3.connect(tmp_path / "oud.db")
    oud.executescript(
        "CREATE TABLE organisatie (id TEXT PRIMARY KEY, naam TEXT NOT NULL, instellingen TEXT NOT NULL);"
        "CREATE TABLE gebruiker (id TEXT PRIMARY KEY, org TEXT NOT NULL, naam TEXT NOT NULL, rol TEXT NOT NULL);"
        "CREATE TABLE sessie (id INTEGER PRIMARY KEY AUTOINCREMENT, org TEXT NOT NULL, titel TEXT NOT NULL,"
        " verantwoordelijke TEXT NOT NULL, stand TEXT NOT NULL DEFAULT '{}', aangemaakt TEXT NOT NULL,"
        " bijgewerkt TEXT NOT NULL);"
        "INSERT INTO organisatie VALUES ('purmerend', 'Gemeente Purmerend', '{}');"
        "INSERT INTO gebruiker VALUES ('purmerend-inkoop', 'purmerend', 'Sanne', 'inkoop');"
    )
    oud.commit()
    oud.close()
    con = db.verbind(tmp_path / "oud.db")
    assert con.execute("SELECT email FROM gebruiker").fetchone()["email"] == "sanne@purmerend.example"
    assert con.execute("SELECT verwijderd FROM sessie").fetchall() == []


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
    bron = (HERE / "server" / "db.py").read_text(encoding="utf-8")
    assert "UPDATE logboek" not in bron and "DELETE FROM logboek" not in bron, (
        "het logboek kan alleen worden gelezen en aangevuld"
    )


# ---------------------------------------------------------------- de toets op procesniveau


TOETS = {
    "proceskritikaliteit": {"gevolg_72u": "merkbaar", "noodoplossing": "deels", "oordeel": "kern"},
    "beschikbaarheid": {"B1": "week", "B2": "dag-deel", "B3": "16-werkuren"},
    "integriteit": {"I1": 3},
    "vertrouwelijkheid": {"V1": "nee", "V5": "ja"},
    "basisregistratie": "ja",
}


def proces(naam: str, toets: dict | None, **extra) -> dict:
    return {"naam": naam, "extra": extra, "toets": toets, "profiel": koppeling.profiel(naam, toets) if toets else None}


IK = {"org_naam": "Gemeente Purmerend", "instellingen": {"organisatie": "decentraal"}}


def test_het_profiel_komt_uit_de_bestaande_toets():
    p = koppeling.profiel("BAG Beheer", TOETS)
    assert (p["proceskritikaliteit"], p["B"], p["B_bepaald_door"], p["I"], p["V"]) == (
        "kern", 4, ["B2"], 3, "vertrouwelijk")  # fmt: skip
    with pytest.raises(ValueError):
        koppeling.profiel("X", {"beschikbaarheid": {"B1": "bestaat-niet"}})
    with pytest.raises(ValueError):
        koppeling.profiel("X", {"basisregistratie": "misschien"})


def test_de_uitslag_heeft_de_velden_van_toets_naar_vragen():
    """Het profiel wordt alleen omgezet naar de velden die toets-naar-vragen.yaml verwacht; de regels staan daar."""
    u = koppeling.uitslag(proces("BAG Beheer", TOETS))
    assert set(u) - {"naam"} <= set(M.toets["velden"])
    assert u == {"naam": "BAG Beheer", "proceskritikaliteit": "kern", "b": 4, "i": 3, "b3": 3, "v": "vertrouwelijk",
                 "V3": None, "V5": "ja", "basisregistratie": "ja"}  # fmt: skip
    # Zonder oordeel van de proceseigenaar is kern of ondersteunend nog niet bekend: dan geen voorstel.
    zonder = {**TOETS, "proceskritikaliteit": {"gevolg_72u": "merkbaar", "noodoplossing": "deels"}}
    assert koppeling.uitslag(proces("X", zonder))["proceskritikaliteit"] == "onbekend"
    assert koppeling.uitslagen([proces("Nog te doen", None)]) == []


def test_de_biv_uit_gemma_overnemen_is_een_omrekening_uit_gemma_biv_yaml():
    """GEMMA scoort van 1 tot 3, de toets van 1 tot 5: de omrekening staat in gemma-biv.yaml, niet in code."""
    regels = koppeling.gemma_biv()
    schaal = {s["score"] for s in koppeling.toets_definitie()["schaal"]}
    assert set(regels["B"]) == set(regels["I"]) == set(regels["V"]) == {1, 2, 3}
    assert set(regels["B"].values()) | set(regels["I"].values()) <= schaal
    assert set(regels["V"].values()) <= {"openbaar", "vertrouwelijk", "geheim", "onbekend"}
    assert regels["V"][1] != "openbaar", "een lage standaardwaarde zegt niet dat er geen persoonsgegevens zijn"

    # Wat GEMMA geeft, komt uit GEMMA: de antwoorden op de vragen over B, I en V in TOETS tellen dan niet mee.
    gemma = {**TOETS, "biv_bron": "gemma"}
    pr = koppeling.profiel("Zaken", gemma, {"B": 2, "I": 3, "V": 2})
    assert (pr["proceskritikaliteit"], pr["B"], pr["I"], pr["V"]) == ("kern", 3, 4, "vertrouwelijk")
    assert pr["B_bepaald_door"] == ["GEMMA B2"] and (pr["biv_bron"], pr["uit_gemma"]) == ("gemma", ["B", "I", "V"])
    assert koppeling.open_delen(pr) == []
    u = koppeling.uitslag({"naam": "Zaken", "profiel": pr, "toets": gemma})
    assert (u["b"], u["b3"], u["v"], u["V5"], u["basisregistratie"]) == (3, None, "vertrouwelijk", None, "ja")
    v = koppeling.voorstellen(M, [{"naam": "Zaken", "profiel": pr, "toets": gemma, "extra": {}}], IK)
    assert v["continuiteit"]["waarde"] == "midden" and "burgerimpact" not in v
    with pytest.raises(ValueError):
        koppeling.profiel("Eigen proces", gemma, None)  # zonder standaard in GEMMA valt er niets over te nemen
    with pytest.raises(ValueError):
        koppeling.profiel("X", {"biv_bron": "elders"}, {"B": 2})


def test_wat_gemma_niet_geeft_blijft_open_tot_de_toets_is_gedaan():
    """Bij het toevoegen nemen we de BIV uit GEMMA over. De kritikaliteit geeft GEMMA nooit, en een lage
    standaardwaarde zegt niets over de vertrouwelijkheid: die twee staan dan nog open."""
    assert koppeling.open_delen(None) == ["K", "B", "I", "V"]
    pr = koppeling.profiel("BAG Beheer", {"biv_bron": "gemma"}, {"B": 2, "I": 3, "V": 1})
    assert (pr["B"], pr["I"], pr["V"], pr["uit_gemma"]) == (3, 4, "onbekend", ["B", "I"])
    assert koppeling.open_delen(pr) == ["K", "V"]
    # De vragen over de vertrouwelijkheid tellen dan wel mee, die over B en I niet.
    gemma = {**TOETS, "biv_bron": "gemma", "formeel_kritiek": "nee"}
    pr = koppeling.profiel("BAG Beheer", gemma, {"B": 2, "I": 3, "V": 1})
    assert (pr["proceskritikaliteit"], pr["B"], pr["I"], pr["V"]) == ("kern", 3, 4, "vertrouwelijk")
    assert pr["V_bepaald_door"] != ["GEMMA V1"] and koppeling.open_delen(pr) == []
    u = koppeling.uitslag({"naam": "BAG Beheer", "profiel": pr, "toets": gemma})
    assert (u["b3"], u["v"], u["V5"]) == (None, "vertrouwelijk", "ja")
    # Een profiel van vóór deze regel nam B, I en V alle drie over.
    assert koppeling.uit_gemma_delen({"biv_bron": "gemma"}) == ["B", "I", "V"] and koppeling.uit_gemma_delen({}) == []
    with pytest.raises(ValueError):
        koppeling.profiel("X", {"formeel_kritiek": "misschien"})


def test_de_toets_stelt_antwoorden_voor_met_herkomst():
    v = koppeling.voorstellen(M, [proces("BAG Beheer", TOETS), proces("Nog te doen", None)], IK)
    assert v == {q: v[q] for q in v} and v["organisatie"]["omgeving"] is True
    # Precies wat advies.toets_voorstel met dezelfde uitslag voorstelt: hier staat geen eigen regel.
    verwacht = A.toets_voorstel(M, [koppeling.uitslag(proces("BAG Beheer", TOETS))])
    assert {q: x["waarde"] for q, x in v.items() if q != "organisatie"} == verwacht["antwoorden"]
    assert (v["kritiek_proces"]["waarde"], v["continuiteit"]["waarde"], v["persoonsgegevens"]["waarde"]) == (
        False, "hoog", True)  # fmt: skip
    assert "BAG Beheer" in v["continuiteit"]["herkomst"] and all(x["herkomst"] and x["bron"] for x in v.values())
    assert set(koppeling.voorstellen(M, [], IK)) == {"organisatie"}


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
    # De standaard-BIV van GEMMA is meteen overgenomen; niemand deed de toets, dus K en V staan nog open.
    p = s["processen"][0]
    assert p["extra"]["biv"] == {"B": 2, "I": 3, "V": 1} and p["toets"] == {"biv_bron": "gemma"}
    assert (p["profiel"]["B"], p["profiel"]["I"], p["open"], p["op"]) == (3, 4, ["K", "V"], None)
    assert [(u["b"], u["proceskritikaliteit"]) for u in s["toets"]] == [(3, "onbekend")]
    eigen = app.proces_erbij(con, sanne, {"id": sid, "bron": "eigen", "naam": "Eigen proces", "biv": {"B": 3}})
    assert (eigen["processen"][1]["profiel"], eigen["processen"][1]["open"]) == (None, ["K", "B", "I", "V"])
    app.proces_weg(con, sanne, {"id": sid, "proces": eigen["processen"][1]["id"]})
    invullen = {"id": sid, "proces": pid, "toets": TOETS}

    geweigerd(403, lambda: app.toets_invullen(con, petra, invullen))
    geweigerd(403, lambda: app.proces_erbij(con, petra, {"id": sid, "bron": "eigen", "naam": "X"}))
    app.toets_toewijzen(con, sanne, {"id": sid, "proces": pid, "rol": "proceseigenaar"})
    assert db.sessies(con, "purmerend", "proceseigenaar")[0]["toetsen_voor_mij"] == 1
    geweigerd(403, lambda: app.toets_invullen(con, karim, invullen))
    na = app.toets_invullen(con, petra, invullen)
    assert na["processen"][0]["profiel"]["B"] == 4 and na["voorstellen"]["continuiteit"]["waarde"] == "hoog"
    assert (
        na["processen"][0]["open"] == [] and db.sessies(con, "purmerend", "proceseigenaar")[0]["toetsen_voor_mij"] == 0
    )
    geweigerd(400, lambda: app.toets_invullen(con, petra, {**invullen, "toets": {"integriteit": {"I1": 9}}}))
    assert [r["actie"] for r in db.logboek(con, "purmerend", sid)][:2] == ["toets ingevuld", "toets toegewezen"]
    erbij = [r for r in db.logboek(con, "purmerend", sid) if r["actie"] == "proces toegevoegd"]
    assert "BIV uit GEMMA" in erbij[-1]["nieuw"] and "BIV uit GEMMA" not in erbij[0]["nieuw"]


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
    assert gevonden == [
        {
            "bron": "gemma",
            "verwijzing": "f1",
            "component": "Voorbeeldcomponent",
            "biv": {"B": 2, "I": 3},
            **g["processen"]["f1"],
        }
    ]
    assert registers.zoek_gemma("bestaat niet", g) == [] and registers.zoek_gemma("v", g) == []


MODEL = {
    "componenten": [
        {"id": "c1", "naam": "Subsidiecomponent", "uitleg": "", "biv": {"B": 1, "I": 1, "V": 1}, "processen": ["p1"]},
        {"id": "c2", "naam": "BAG-beheercomponent", "uitleg": "", "biv": {"B": 2, "I": 3, "V": 1}, "processen": ["p2"]},
        {"id": "c3", "naam": "Baggerdepotcomponent", "uitleg": "Zonder functie.", "biv": {"B": 1}, "processen": []},
    ],
    "processen": {
        "p1": {"naam": "Subsidie aanbag", "uitleg": "", "soort": "bedrijfsfunctie", "onderdeel_van": ""},
        "p2": {"naam": "BAG Beheer", "uitleg": "", "soort": "bedrijfsfunctie", "onderdeel_van": ""},
    },
}


def test_zoek_op_bag_zet_de_treffer_uit_gemma_bovenaan(monkeypatch):
    """Eén ranglijst voor het zoekveld: wat in GEMMA staat komt boven het verwerkingsregister, en binnen GEMMA
    staat de naam die met de zoektekst begint boven de naam die hem alleen bevat."""
    assert [r["naam"] for r in registers.zoek_gemma("BAG", MODEL)] == [
        "BAG Beheer",
        "Baggerdepotcomponent",
        "Subsidie aanbag",
    ]
    toepassing = registers.zoek_gemma("bagger", MODEL)[0]
    assert (toepassing["soort"], toepassing["verwijzing"], toepassing["component"]) == (
        "toepassing", "c3", "Baggerdepotcomponent")  # fmt: skip

    register = {"soort": "publiosa", "url": "https://bag.example"}
    monkeypatch.setattr(registers, "haal", lambda url: b'{"data": [{"uuid": "u1", "title": "BAG"}]}')
    z = registers.zoek("BAG", register, MODEL)
    assert [(r["bron"], r["naam"]) for r in z["resultaten"]][:2] == [
        ("gemma", "BAG Beheer"),
        ("gemma", "Baggerdepotcomponent"),
    ]
    assert (z["resultaten"][-1]["bron"], z["resultaten"][-1]["naam"], z["meldingen"]) == ("verwerking", "BAG", [])
    assert z["resultaten"][0]["biv"] == {"B": 2, "I": 3, "V": 1}, "de standaard-BIV gaat mee met de treffer"
    # Terwijl je typt (zonder register) alleen GEMMA; en zonder GEMMA-treffer staat het register bovenaan.
    assert {r["bron"] for r in registers.zoek("BAG", None, MODEL)["resultaten"]} == {"gemma"}
    monkeypatch.setattr(registers, "haal", lambda url: b'{"data": [{"uuid": "u2", "title": "Grof vuil"}]}')
    assert [r["bron"] for r in registers.zoek("grof vuil", register, MODEL)["resultaten"]] == ["verwerking"]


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
    # Valt het register uit, dan blijft GEMMA werken; wat er misging staat in de meldingen.
    antwoord = registers.zoek("bag", {"soort": "publiosa", "url": "https://x.example"}, MODEL)
    assert [r["bron"] for r in antwoord["resultaten"]] == ["gemma"] * 3 and "geen antwoord" in antwoord["meldingen"][0]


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


# ---------------------------------------------------------------- persona-review: verantwoording


def test_bevestigd_voorstel_staat_bij_het_antwoord(con):
    """'Door jou bevestigd' mag alleen als het voorstel bij het beantwoorden in beeld was: de pagina meldt dat per
    antwoord, de server bewaart het bij het antwoord en wist het als het antwoord verandert."""
    ik = als(con, "purmerend-inkoop")
    sid = app.nieuwe_sessie(con, ik, {"titel": "BAG"})["id"]
    body = {
        "id": sid,
        "antwoorden": {"dienstmodel": "saas", "ai": False},
        "bevestigd": {"dienstmodel": "het voorbeeld"},
    }
    s = app.bewaar(con, ik, body)
    assert s["antwoorden"]["dienstmodel"]["voorstel"] == "het voorbeeld"
    assert s["antwoorden"]["ai"]["voorstel"] is None
    s = app.bewaar(con, ik, {"id": sid, "antwoorden": {"dienstmodel": "licentie"}})
    assert s["antwoorden"]["dienstmodel"]["voorstel"] is None
    geweigerd(400, lambda: app.bewaar(con, ik, {"id": sid, "antwoorden": {"ai": True}, "bevestigd": {"ai": 7}}))


def test_documentatie_bij_een_sessie_bewaart_alleen_de_naam(con):
    """Uitgangspunten, stap 1: de namen van de documentatie horen bij de sessie. De inhoud komt niet naar de server."""
    sanne = als(con, "purmerend-inkoop")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "SaaS BAG"})["id"]
    doc = {"naam": "Inkoopstrategie.pdf", "grootte": 240_000, "soort": "application/pdf", "inhoud": "geheim"}
    s = app.bewaar(con, sanne, {"id": sid, "stand": {"documenten": [doc], "casus": "bag-purmerend"}})
    assert s["stand"]["documenten"] == [{"naam": "Inkoopstrategie.pdf", "grootte": 240_000, "soort": "application/pdf"}]
    log = db.logboek(con, "purmerend", sid)
    assert ("documentatie bijgewerkt", "Inkoopstrategie.pdf") in {(r["actie"], r["nieuw"]) for r in log}
    for fout in ("geen lijst", [{"grootte": 1}], [{"naam": "x", "grootte": -1}], [{"naam": "x", "grootte": "veel"}]):
        geweigerd(400, lambda fout=fout: app.bewaar(con, sanne, {"id": sid, "stand": {"documenten": fout}}))
    geweigerd(403, lambda: app.bewaar(con, als(con, "purmerend-privacy"), {"id": sid, "stand": {"documenten": []}}))
    # Opnieuw beginnen wist de antwoorden, niet wat je bij de uitgangspunten meegaf.
    app.sessie_opnieuw(con, sanne, {"id": sid})
    assert set(app.sessie_voor_pagina(con, sanne, sid)["stand"]) == {"casus", "documenten"}


# ---------------------------------------------------------------- persona-review: toegewezen vragen


def test_weet_ik_niet_van_de_toegewezen_rol_is_afgehandeld(con):
    """De privacy officer kan 'weet ik niet' antwoorden: dan is de vraag van zijn lijst af en staat het in het
    logboek. Voor de verantwoordelijke blijft het een gewoon open punt."""
    sanne, priya = als(con, "purmerend-inkoop"), als(con, "purmerend-privacy")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "BAG"})["id"]
    app.wijs_toe(con, sanne, {"id": sid, "vraag": "persoonsgegevens", "rol": "privacy"})
    assert db.open_voor_rol(con, sid, "privacy") == ["persoonsgegevens"]
    s = app.bewaar(con, priya, {"id": sid, "antwoorden": {"persoonsgegevens": "onbekend"}})
    assert db.open_voor_rol(con, sid, "privacy") == []
    assert s["ligt_bij"] == {}
    regels = [r for r in db.logboek(con, "purmerend", sid) if r["actie"] == "antwoord gegeven"]
    assert [(r["onderwerp"], r["nieuw"], r["rol"]) for r in regels] == [
        ("persoonsgegevens", "onbekend", "Privacy officer")
    ]


def test_toewijzen_is_geen_antwoord_weet_ik_niet(con):
    """Een toegewezen vraag 'ligt bij' de rol. De verantwoordelijke geeft daarmee geen antwoord: er komt geen
    antwoord 'weet ik niet' in de database en geen logregel 'antwoord gegeven'."""
    sanne = als(con, "purmerend-inkoop")
    sid = app.nieuwe_sessie(con, sanne, {"titel": "BAG"})["id"]
    app.wijs_toe(con, sanne, {"id": sid, "vraag": "persoonsgegevens", "rol": "privacy"})
    s = app.bewaar(con, sanne, {"id": sid, "antwoorden": {"persoonsgegevens": "onbekend", "ai": "onbekend"}})
    assert "persoonsgegevens" not in s["antwoorden"] and s["antwoorden"]["ai"]["waarde"] == "onbekend"
    assert s["ligt_bij"] == {"persoonsgegevens": "Privacy officer"}
    acties = [(r["actie"], r["onderwerp"]) for r in db.logboek(con, "purmerend", sid)]
    assert ("antwoord gegeven", "persoonsgegevens") not in acties and ("antwoord gegeven", "ai") in acties
    # Een echt antwoord van de verantwoordelijke op een toegewezen vraag blijft wel gewoon mogelijk.
    s = app.bewaar(con, sanne, {"id": sid, "antwoorden": {"persoonsgegevens": True}})
    assert s["antwoorden"]["persoonsgegevens"]["waarde"] is True and s["ligt_bij"] == {}
