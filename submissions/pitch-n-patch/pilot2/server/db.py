"""Opslag voor de omgeving per organisatie: SQLite, alleen de standaardbibliotheek.

Elke functie die gegevens van een organisatie leest of schrijft, krijgt de organisatie mee en vraagt er in de
database op. Een sessie-id alleen is nooit genoeg: zo kan een route niet per ongeluk gegevens van een andere
organisatie teruggeven. De enige uitzondering is de inlog (organisaties en hun demo-gebruikers tonen).

Het logboek wordt alleen aangevuld; er is geen functie die een regel wijzigt of verwijdert.
"""

from __future__ import annotations

import datetime as dt
import json
import secrets
import sqlite3
from pathlib import Path

SCHEMA = """
CREATE TABLE IF NOT EXISTS organisatie (id TEXT PRIMARY KEY, naam TEXT NOT NULL, instellingen TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS rol (org TEXT NOT NULL REFERENCES organisatie(id), id TEXT NOT NULL, naam TEXT NOT NULL,
    uitleg TEXT NOT NULL DEFAULT '', PRIMARY KEY (org, id));
CREATE TABLE IF NOT EXISTS gebruiker (id TEXT PRIMARY KEY, org TEXT NOT NULL REFERENCES organisatie(id),
    naam TEXT NOT NULL, rol TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS inlog (token TEXT PRIMARY KEY, gebruiker TEXT NOT NULL REFERENCES gebruiker(id),
    sinds TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessie (id INTEGER PRIMARY KEY AUTOINCREMENT, org TEXT NOT NULL REFERENCES organisatie(id),
    titel TEXT NOT NULL, verantwoordelijke TEXT NOT NULL REFERENCES gebruiker(id), stand TEXT NOT NULL DEFAULT '{}',
    aangemaakt TEXT NOT NULL, bijgewerkt TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS antwoord (sessie INTEGER NOT NULL REFERENCES sessie(id), vraag TEXT NOT NULL,
    waarde TEXT NOT NULL, door TEXT NOT NULL REFERENCES gebruiker(id), op TEXT NOT NULL, PRIMARY KEY (sessie, vraag));
CREATE TABLE IF NOT EXISTS toewijzing (sessie INTEGER NOT NULL REFERENCES sessie(id), vraag TEXT NOT NULL,
    rol TEXT NOT NULL, door TEXT NOT NULL REFERENCES gebruiker(id), op TEXT NOT NULL, PRIMARY KEY (sessie, vraag));
CREATE TABLE IF NOT EXISTS proces (id INTEGER PRIMARY KEY AUTOINCREMENT, sessie INTEGER NOT NULL REFERENCES sessie(id),
    bron TEXT NOT NULL, verwijzing TEXT NOT NULL DEFAULT '', naam TEXT NOT NULL, extra TEXT NOT NULL DEFAULT '{}',
    rol TEXT, toets TEXT, profiel TEXT, door TEXT, op TEXT);
CREATE TABLE IF NOT EXISTS logboek (id INTEGER PRIMARY KEY AUTOINCREMENT, org TEXT NOT NULL, sessie INTEGER,
    gebruiker TEXT NOT NULL, tijd TEXT NOT NULL, actie TEXT NOT NULL, onderwerp TEXT NOT NULL DEFAULT '',
    oud TEXT, nieuw TEXT);
"""

# Wat van de stand van een sessie wordt bewaard naast de antwoorden (zelfde namen als in ui/app.js).
# Kolommen die later zijn toegevoegd; een bestaande database krijgt ze erbij (zie verbind).
# antwoord.voorstel: uit welk voorstel het antwoord is bevestigd (leeg: zelf gekozen, of het voorstel was niet
# in beeld).
ERBIJ = {
    "gebruiker": {"email": "TEXT NOT NULL DEFAULT ''"},
    "sessie": {"verwijderd": "TEXT"},
    "antwoord": {"voorstel": "TEXT"},
}

# documenten: de namen van de documentatie bij de aanbesteding (naam, grootte, soort); de inhoud wordt niet bewaard.
STAND = ("seal", "sealPerProces", "sealBron", "sealReden", "sealVoorstel", "casus", "documenten", "acties")


def nu() -> str:
    return dt.datetime.now().astimezone().isoformat(timespec="seconds")


def verbind(pad: Path | str) -> sqlite3.Connection:
    con = sqlite3.connect(pad)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript(SCHEMA)
    for tabel, kolommen in ERBIJ.items():
        bestaand = {k["name"] for k in con.execute(f"PRAGMA table_info({tabel})")}
        for kolom, soort in kolommen.items():
            if kolom not in bestaand:
                con.execute(f"ALTER TABLE {tabel} ADD COLUMN {kolom} {soort}")
    # Verzonnen adressen voor de demo-gebruikers (.example bestaat niet als echt domein).
    con.execute("UPDATE gebruiker SET email = lower(naam) || '@' || org || '.example' WHERE email = ''")
    con.commit()
    return con


def vul_demo(con: sqlite3.Connection, demo: dict, rollen: dict) -> None:
    """Zet de demo-organisaties, rollen en gebruikers erin, als de database nog leeg is."""
    if con.execute("SELECT 1 FROM organisatie LIMIT 1").fetchone():
        return
    for oid, org in demo["organisaties"].items():
        instellingen = {k: org[k] for k in ("organisatie", "casussen", "verwerkingen") if k in org}
        con.execute("INSERT INTO organisatie VALUES (?, ?, ?)", (oid, org["naam"], json.dumps(instellingen)))
        for rid, rol in rollen.items():
            con.execute("INSERT INTO rol VALUES (?, ?, ?, ?)", (oid, rid, rol["naam"], rol.get("uitleg", "")))
            naam = demo["gebruikers"][rid]
            con.execute(
                "INSERT INTO gebruiker (id, org, naam, rol, email) VALUES (?, ?, ?, ?, ?)",
                (f"{oid}-{rid}", oid, naam, rid, f"{naam.lower()}@{oid}.example"),
            )
    con.commit()


# ---------------------------------------------------------------- inlog (demo: geen wachtwoord)


def organisaties(con) -> list[dict]:
    """Voor het inlogscherm: elke organisatie met haar gebruikers. Bevat geen gegevens van sessies."""
    uit = []
    for o in con.execute("SELECT id, naam FROM organisatie ORDER BY naam"):
        mensen = con.execute(
            "SELECT g.id, g.naam, g.rol, r.naam AS rol_naam FROM gebruiker g "
            "JOIN rol r ON r.org = g.org AND r.id = g.rol WHERE g.org = ? ORDER BY r.rowid",
            (o["id"],),
        )
        uit.append({"id": o["id"], "naam": o["naam"], "gebruikers": [dict(m) for m in mensen]})
    return uit


def log_in(con, gebruiker: str) -> str | None:
    if not con.execute("SELECT 1 FROM gebruiker WHERE id = ?", (gebruiker,)).fetchone():
        return None
    token = secrets.token_urlsafe(32)
    con.execute("INSERT INTO inlog VALUES (?, ?, ?)", (token, gebruiker, nu()))
    con.commit()
    return token


def log_uit(con, token: str) -> None:
    con.execute("DELETE FROM inlog WHERE token = ?", (token,))
    con.commit()


def wie(con, token: str | None) -> dict | None:
    """De ingelogde gebruiker bij een token, met organisatie en rol."""
    if not token:
        return None
    rij = con.execute(
        "SELECT g.id, g.naam, g.rol, g.org, g.email, r.naam AS rol_naam, o.naam AS org_naam, o.instellingen "
        "FROM inlog i JOIN gebruiker g ON g.id = i.gebruiker JOIN organisatie o ON o.id = g.org "
        "JOIN rol r ON r.org = g.org AND r.id = g.rol WHERE i.token = ?",
        (token,),
    ).fetchone()
    if not rij:
        return None
    ik = dict(rij)
    ik["instellingen"] = json.loads(ik["instellingen"])
    return ik


def rollen(con, org: str) -> list[dict]:
    return [dict(r) for r in con.execute("SELECT id, naam, uitleg FROM rol WHERE org = ? ORDER BY rowid", (org,))]


# ---------------------------------------------------------------- instellingen van de organisatie


def gebruikers(con, org: str) -> list[dict]:
    rijen = con.execute(
        "SELECT g.id, g.naam, g.email, g.rol, r.naam AS rol_naam FROM gebruiker g "
        "JOIN rol r ON r.org = g.org AND r.id = g.rol WHERE g.org = ? ORDER BY r.rowid, g.naam",
        (org,),
    )
    return [dict(r) for r in rijen]


def bewaar_gebruiker(con, org: str, door: str, gid: str | None, naam: str, email: str, rol: str) -> str | None:
    """Voeg een gebruiker toe (gid is None) of wijzig er een van deze organisatie. Geeft het id, of None als de
    gebruiker niet bij deze organisatie hoort."""
    nieuw = {"naam": naam, "email": email, "rol": rol}
    if gid is None:
        gid = f"{org}-{secrets.token_hex(4)}"
        con.execute(
            "INSERT INTO gebruiker (id, org, naam, rol, email) VALUES (?,?,?,?,?)", (gid, org, naam, rol, email)
        )
        log(con, org, door, "gebruiker toegevoegd", onderwerp=naam, nieuw=nieuw)
    else:
        oud = con.execute("SELECT naam, email, rol FROM gebruiker WHERE id = ? AND org = ?", (gid, org)).fetchone()
        if not oud:
            return None
        if dict(oud) != nieuw:
            con.execute(
                "UPDATE gebruiker SET naam = ?, email = ?, rol = ? WHERE id = ? AND org = ?",
                (naam, email, rol, gid, org),
            )
            anders = {k: v for k, v in nieuw.items() if oud[k] != v}
            log(con, org, door, "gebruiker gewijzigd", onderwerp=naam, oud={k: oud[k] for k in anders}, nieuw=anders)
    con.commit()
    return gid


def wijzig_organisatie(con, org: str, door: str, naam: str, soort: str) -> None:
    rij = con.execute("SELECT naam, instellingen FROM organisatie WHERE id = ?", (org,)).fetchone()
    instellingen = json.loads(rij["instellingen"])
    oud = {"naam": rij["naam"], "organisatie": instellingen.get("organisatie")}
    nieuw = {"naam": naam, "organisatie": soort}
    if oud != nieuw:
        instellingen["organisatie"] = soort
        con.execute(
            "UPDATE organisatie SET naam = ?, instellingen = ? WHERE id = ?", (naam, json.dumps(instellingen), org)
        )
        anders = {k: v for k, v in nieuw.items() if oud[k] != v}
        log(con, org, door, "organisatie gewijzigd", onderwerp=naam, oud={k: oud[k] for k in anders}, nieuw=anders)
        con.commit()


# ---------------------------------------------------------------- logboek


def log(
    con, org: str, gebruiker: str, actie: str, *, sessie: int | None = None, onderwerp: str = "", oud=None, nieuw=None
) -> None:
    def tekst(waarde):
        return None if waarde is None else json.dumps(waarde, ensure_ascii=False)

    con.execute(
        "INSERT INTO logboek (org, sessie, gebruiker, tijd, actie, onderwerp, oud, nieuw) VALUES (?,?,?,?,?,?,?,?)",
        (org, sessie, gebruiker, nu(), actie, onderwerp, tekst(oud), tekst(nieuw)),
    )


def logboek(con, org: str, sessie: int) -> list[dict]:
    rijen = con.execute(
        "SELECT l.tijd, l.actie, l.onderwerp, l.oud, l.nieuw, g.naam AS gebruiker, r.naam AS rol FROM logboek l "
        "JOIN gebruiker g ON g.id = l.gebruiker JOIN rol r ON r.org = g.org AND r.id = g.rol "
        "WHERE l.org = ? AND l.sessie = ? ORDER BY l.id DESC",
        (org, sessie),
    )
    return [{**dict(r), "oud": _json(r["oud"]), "nieuw": _json(r["nieuw"])} for r in rijen]


def logboek_organisatie(con, org: str) -> list[dict]:
    """Wat buiten een sessie om is gewijzigd (instellingen, gebruikers), en welke sessies zijn verwijderd."""
    rijen = con.execute(
        "SELECT l.tijd, l.actie, l.onderwerp, l.oud, l.nieuw, g.naam AS gebruiker, r.naam AS rol FROM logboek l "
        "JOIN gebruiker g ON g.id = l.gebruiker JOIN rol r ON r.org = g.org AND r.id = g.rol "
        "WHERE l.org = ? AND (l.sessie IS NULL OR l.actie = 'sessie verwijderd') ORDER BY l.id DESC LIMIT 50",
        (org,),
    )
    return [{**dict(r), "oud": _json(r["oud"]), "nieuw": _json(r["nieuw"])} for r in rijen]


def _json(tekst):
    return None if tekst is None else json.loads(tekst)


# ---------------------------------------------------------------- sessies


def maak_sessie(con, org: str, gebruiker: str, titel: str, casus: str | None = None) -> int:
    stand = {"casus": casus} if casus else {}
    nieuw = con.execute(
        "INSERT INTO sessie (org, titel, verantwoordelijke, stand, aangemaakt, bijgewerkt) VALUES (?,?,?,?,?,?)",
        (org, titel, gebruiker, json.dumps(stand), nu(), nu()),
    ).lastrowid
    log(con, org, gebruiker, "sessie gestart", sessie=nieuw, onderwerp=titel)
    con.commit()
    return nieuw


def sessies(con, org: str, rol: str) -> list[dict]:
    """Alle sessies van de organisatie, met per sessie hoeveel vragen en toetsen nog op deze rol wachten."""
    rijen = con.execute(
        "SELECT s.id, s.titel, s.verantwoordelijke, s.bijgewerkt, s.stand, g.naam AS door, r.naam AS door_rol, "
        "(SELECT COUNT(*) FROM antwoord a WHERE a.sessie = s.id) AS antwoorden "
        "FROM sessie s JOIN gebruiker g ON g.id = s.verantwoordelijke JOIN rol r ON r.org = g.org AND r.id = g.rol "
        "WHERE s.org = ? AND s.verwijderd IS NULL ORDER BY s.bijgewerkt DESC",
        (org,),
    ).fetchall()
    uit = []
    for r in rijen:
        s = dict(r)
        s["seal"] = json.loads(s.pop("stand")).get("seal")
        s["voor_mij"] = len(open_voor_rol(con, s["id"], rol))
        s["toetsen_voor_mij"] = con.execute(
            "SELECT COUNT(*) FROM proces WHERE sessie = ? AND rol = ? AND op IS NULL", (s["id"], rol)
        ).fetchone()[0]
        uit.append(s)
    return uit


def open_voor_rol(con, sessie: int, rol: str) -> list[str]:
    """Vragen die aan deze rol zijn toegewezen en waar de rol nog niets mee deed."""
    return [vraag for vraag, r in open_toegewezen(con, sessie).items() if r == rol]


def open_toegewezen(con, sessie: int) -> dict[str, str]:
    """Per toegewezen vraag die nog bij de rol ligt: de rol. Een vraag is afgehandeld als er een echt antwoord is,
    of als de toegewezen rol zelf 'weet ik niet' antwoordde: dan is het een gewoon open punt."""
    rijen = con.execute(
        "SELECT t.vraag, t.rol, a.waarde, g.rol AS door_rol FROM toewijzing t "
        "LEFT JOIN antwoord a ON a.sessie = t.sessie AND a.vraag = t.vraag LEFT JOIN gebruiker g ON g.id = a.door "
        "WHERE t.sessie = ?",
        (sessie,),
    )
    return {
        r["vraag"]: r["rol"]
        for r in rijen
        if r["waarde"] is None or (json.loads(r["waarde"]) == "onbekend" and r["door_rol"] != r["rol"])
    }


def sessie(con, org: str, sid: int) -> dict | None:
    rij = con.execute(
        "SELECT s.*, g.naam AS door, r.naam AS door_rol FROM sessie s JOIN gebruiker g ON g.id = s.verantwoordelijke "
        "JOIN rol r ON r.org = g.org AND r.id = g.rol WHERE s.org = ? AND s.id = ? AND s.verwijderd IS NULL",
        (org, sid),
    ).fetchone()
    if not rij:
        return None
    s = dict(rij)
    s["stand"] = json.loads(s["stand"])
    s["antwoorden"] = {
        a["vraag"]: {
            "waarde": json.loads(a["waarde"]),
            "door": a["naam"],
            "rol": a["rol_naam"],
            "rol_id": a["rol_id"],
            "op": a["op"],
            "voorstel": a["voorstel"],
        }
        for a in con.execute(
            "SELECT a.vraag, a.waarde, a.op, a.voorstel, g.naam, g.rol AS rol_id, r.naam AS rol_naam FROM antwoord a "
            "JOIN gebruiker g ON g.id = a.door JOIN rol r ON r.org = g.org AND r.id = g.rol WHERE a.sessie = ?",
            (sid,),
        )
    }
    s["toewijzingen"] = {
        t["vraag"]: {"rol": t["rol"], "rol_naam": t["rol_naam"], "door": t["naam"], "op": t["op"]}
        for t in con.execute(
            "SELECT t.vraag, t.rol, t.op, g.naam, r.naam AS rol_naam FROM toewijzing t "
            "JOIN gebruiker g ON g.id = t.door JOIN rol r ON r.org = ? AND r.id = t.rol WHERE t.sessie = ?",
            (org, sid),
        )
    }
    s["processen"] = processen(con, org, sid)
    return s


def verwijder_sessie(con, org: str, gebruiker: str, s: dict) -> None:
    """De sessie verdwijnt uit het overzicht. De gegevens en het logboek blijven in de database staan."""
    con.execute("UPDATE sessie SET verwijderd = ? WHERE id = ? AND org = ?", (nu(), s["id"], org))
    log(con, org, gebruiker, "sessie verwijderd", sessie=s["id"], onderwerp=s["titel"])
    con.commit()


def begin_opnieuw(con, org: str, gebruiker: str, s: dict) -> None:
    """Wis de antwoorden, de toewijzingen en het SEAL-niveau. De naam, de eerdere aanbesteding uit het archief,
    de documentatie en de processen met hun toets blijven; het logboek ook."""
    con.execute("DELETE FROM antwoord WHERE sessie = ?", (s["id"],))
    con.execute("DELETE FROM toewijzing WHERE sessie = ?", (s["id"],))
    stand = {k: s["stand"][k] for k in ("casus", "documenten") if s["stand"].get(k)}
    con.execute(
        "UPDATE sessie SET stand = ?, bijgewerkt = ? WHERE id = ? AND org = ?", (json.dumps(stand), nu(), s["id"], org)
    )
    oud = {"antwoorden": len(s["antwoorden"]), "toewijzingen": len(s["toewijzingen"]), "seal": s["stand"].get("seal")}
    log(con, org, gebruiker, "sessie opnieuw begonnen", sessie=s["id"], onderwerp=s["titel"], oud=oud)
    con.commit()


def bewaar(
    con,
    org: str,
    gebruiker: str,
    sid: int,
    antwoorden: dict,
    wissen: list[str],
    stand: dict | None,
    bevestigd: dict | None = None,
) -> None:
    """Schrijf gewijzigde antwoorden en de stand weg; elke wijziging komt in het logboek, met oud en nieuw."""
    huidig = sessie(con, org, sid)
    for vraag, waarde in antwoorden.items():
        oud = huidig["antwoorden"].get(vraag, {}).get("waarde")
        if vraag in huidig["antwoorden"] and oud == waarde:
            continue
        con.execute(
            "INSERT INTO antwoord (sessie, vraag, waarde, door, op, voorstel) VALUES (?,?,?,?,?,?) "
            "ON CONFLICT (sessie, vraag) DO UPDATE SET "
            "waarde = excluded.waarde, door = excluded.door, op = excluded.op, voorstel = excluded.voorstel",
            (sid, vraag, json.dumps(waarde), gebruiker, nu(), (bevestigd or {}).get(vraag)),
        )
        actie = "antwoord gewijzigd" if vraag in huidig["antwoorden"] else "antwoord gegeven"
        log(con, org, gebruiker, actie, sessie=sid, onderwerp=vraag, oud=oud, nieuw=waarde)
    for vraag in wissen:
        if vraag in huidig["antwoorden"]:
            con.execute("DELETE FROM antwoord WHERE sessie = ? AND vraag = ?", (sid, vraag))
            log(
                con,
                org,
                gebruiker,
                "antwoord gewist",
                sessie=sid,
                onderwerp=vraag,
                oud=huidig["antwoorden"][vraag]["waarde"],
            )
    if stand is not None:
        nieuw = {**huidig["stand"], **{k: stand[k] for k in STAND if k in stand}}
        for k in STAND:
            if k not in ("acties", "documenten") and nieuw.get(k) != huidig["stand"].get(k):
                log(
                    con,
                    org,
                    gebruiker,
                    "stand gewijzigd",
                    sessie=sid,
                    onderwerp=k,
                    oud=huidig["stand"].get(k),
                    nieuw=nieuw.get(k),
                )
        if (nieuw.get("documenten") or []) != (huidig["stand"].get("documenten") or []):
            log(
                con,
                org,
                gebruiker,
                "documentatie bijgewerkt",
                sessie=sid,
                oud=", ".join(d["naam"] for d in huidig["stand"].get("documenten") or []) or None,
                nieuw=", ".join(d["naam"] for d in nieuw.get("documenten") or []) or None,
            )
        if nieuw.get("acties") != huidig["stand"].get("acties"):
            log(con, org, gebruiker, "actiepunten bijgewerkt", sessie=sid)
        con.execute("UPDATE sessie SET stand = ? WHERE id = ? AND org = ?", (json.dumps(nieuw), sid, org))
    con.execute("UPDATE sessie SET bijgewerkt = ? WHERE id = ? AND org = ?", (nu(), sid, org))
    con.commit()


def wijs_toe(con, org: str, gebruiker: str, sid: int, vraag: str, rol: str | None) -> None:
    oud = con.execute("SELECT rol FROM toewijzing WHERE sessie = ? AND vraag = ?", (sid, vraag)).fetchone()
    if rol:
        con.execute(
            "INSERT INTO toewijzing VALUES (?,?,?,?,?) ON CONFLICT (sessie, vraag) DO UPDATE SET "
            "rol = excluded.rol, door = excluded.door, op = excluded.op",
            (sid, vraag, rol, gebruiker, nu()),
        )
    else:
        con.execute("DELETE FROM toewijzing WHERE sessie = ? AND vraag = ?", (sid, vraag))
    log(
        con,
        org,
        gebruiker,
        "vraag toegewezen" if rol else "toewijzing ingetrokken",
        sessie=sid,
        onderwerp=vraag,
        oud=oud["rol"] if oud else None,
        nieuw=rol,
    )
    con.execute("UPDATE sessie SET bijgewerkt = ? WHERE id = ? AND org = ?", (nu(), sid, org))
    con.commit()


# ---------------------------------------------------------------- processen onder de aanbesteding


def processen(con, org: str, sid: int) -> list[dict]:
    rijen = con.execute(
        "SELECT p.* FROM proces p JOIN sessie s ON s.id = p.sessie WHERE s.org = ? AND p.sessie = ? ORDER BY p.id",
        (org, sid),
    )
    uit = []
    for r in rijen:
        p = dict(r)
        for veld in ("extra", "toets", "profiel"):
            p[veld] = _json(p[veld])
        uit.append(p)
    return uit


def proces(con, org: str, sid: int, pid: int) -> dict | None:
    return next((p for p in processen(con, org, sid) if p["id"] == pid), None)


def voeg_proces_toe(
    con,
    org: str,
    gebruiker: str,
    sid: int,
    bron: str,
    verwijzing: str,
    naam: str,
    extra: dict,
    toets: dict | None = None,
    profiel: dict | None = None,
) -> int:
    """Met toets en profiel: de BIV is bij het toevoegen overgenomen uit GEMMA. "door" en "op" blijven dan leeg, want
    niemand heeft de toets ingevuld."""
    pid = con.execute(
        "INSERT INTO proces (sessie, bron, verwijzing, naam, extra, toets, profiel) VALUES (?,?,?,?,?,?,?)",
        (
            sid,
            bron,
            verwijzing,
            naam,
            *(None if x is None else json.dumps(x, ensure_ascii=False) for x in (extra, toets, profiel)),
        ),
    ).lastrowid
    log(
        con,
        org,
        gebruiker,
        "proces toegevoegd",
        sessie=sid,
        onderwerp=naam,
        nieuw={"bron": bron, "verwijzing": verwijzing, **({"BIV uit GEMMA": _kort(profiel)} if profiel else {})},
    )
    con.commit()
    return pid


def verwijder_proces(con, org: str, gebruiker: str, sid: int, p: dict) -> None:
    con.execute("DELETE FROM proces WHERE id = ? AND sessie = ?", (p["id"], sid))
    log(con, org, gebruiker, "proces verwijderd", sessie=sid, onderwerp=p["naam"], oud=p["profiel"])
    con.commit()


def wijs_toets_toe(con, org: str, gebruiker: str, sid: int, p: dict, rol: str | None) -> None:
    con.execute("UPDATE proces SET rol = ? WHERE id = ? AND sessie = ?", (rol, p["id"], sid))
    log(
        con,
        org,
        gebruiker,
        "toets toegewezen" if rol else "toewijzing toets ingetrokken",
        sessie=sid,
        onderwerp=p["naam"],
        oud=p["rol"],
        nieuw=rol,
    )
    con.commit()


def bewaar_toets(con, org: str, gebruiker: str, sid: int, p: dict, toets: dict, profiel: dict) -> None:
    con.execute(
        "UPDATE proces SET toets = ?, profiel = ?, door = ?, op = ? WHERE id = ? AND sessie = ?",
        (json.dumps(toets, ensure_ascii=False), json.dumps(profiel, ensure_ascii=False), gebruiker, nu(), p["id"], sid),
    )
    log(
        con,
        org,
        gebruiker,
        "toets ingevuld",
        sessie=sid,
        onderwerp=p["naam"],
        oud=_kort(p["profiel"]),
        nieuw=_kort(profiel),
    )
    con.execute("UPDATE sessie SET bijgewerkt = ? WHERE id = ? AND org = ?", (nu(), sid, org))
    con.commit()


def _kort(profiel: dict | None) -> dict | None:
    return None if profiel is None else {k: profiel.get(k) for k in ("proceskritikaliteit", "B", "I", "V")}
