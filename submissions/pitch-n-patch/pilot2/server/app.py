"""De omgeving per organisatie: een kleine server onder de bestaande pagina (ui/).

    python server/app.py            # http://127.0.0.1:8770
    python server/app.py --port 9000 --db /pad/naar/omgeving.db

Wat erbij komt ten opzichte van de losse pagina: organisaties met eigen sessies, rollen, vragen toewijzen aan een
rol, tussentijds opslaan, een logboek, en de toets op procesniveau (GEMMA en het verwerkingsregister).
Zonder server werkt ui/index.html precies zoals voorheen.

DIT IS EEN DEMO. De inlog is een keuzelijst zonder wachtwoord en de server luistert alleen op deze computer.
Niet geschikt om echte gegevens in te bewaren; zie de README voor wat er nodig is vóór echt gebruik.

Alleen de standaardbibliotheek en PyYAML; de beslisregels blijven in advies.py / engine.js en de YAML.
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import re
import sys
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlsplit

import yaml

HERE = Path(__file__).resolve().parent
PILOT = HERE.parent
sys.path.insert(0, str(PILOT))
sys.path.insert(0, str(HERE))

import advies as A  # noqa: E402
import db  # noqa: E402
import koppeling  # noqa: E402
import rechten  # noqa: E402
import registers  # noqa: E402

UI = PILOT / "ui"
LOKAAL = {"127.0.0.1", "localhost"}
KOEKJE = "omgeving"
MODEL = A.Model.laad()


class Probleem(Exception):
    """Een fout die de gebruiker mag zien."""

    def __init__(self, tekst: str, status: int = 400):
        super().__init__(tekst)
        self.status = status


def lees_yaml(pad: Path) -> dict:
    return yaml.safe_load(pad.read_text(encoding="utf-8"))


# ---------------------------------------------------------------- wat een route doet


def _sessie(con, ik: dict, sid) -> dict:
    try:
        s = db.sessie(con, ik["org"], int(sid))
    except (TypeError, ValueError):
        s = None
    if not s:
        raise Probleem("Deze sessie bestaat niet in jouw organisatie.", 404)
    return s


def _proces(con, ik: dict, s: dict, pid) -> dict:
    p = next((p for p in s["processen"] if str(p["id"]) == str(pid)), None)
    if not p:
        raise Probleem("Dit proces hoort niet bij deze sessie.", 404)
    return p


def _rol(con, ik: dict, rol):
    if rol and rol not in {r["id"] for r in db.rollen(con, ik["org"])}:
        raise Probleem("Deze rol bestaat niet in jouw organisatie.")
    return rol or None


def sessie_voor_pagina(con, ik: dict, sid) -> dict:
    s = _sessie(con, ik, sid)
    s["mag_alles"] = rechten.is_verantwoordelijke(ik, s)
    s["voor_mij"] = db.open_voor_rol(con, s["id"], ik["rol"])
    # Toegewezen vragen die nog bij de rol liggen: de pagina toont "ligt bij ..." in plaats van "weet ik niet".
    namen = {r["id"]: r["naam"] for r in db.rollen(con, ik["org"])}
    s["ligt_bij"] = {q: namen.get(rol, rol) for q, rol in db.open_toegewezen(con, s["id"]).items()}
    # Per proces: wat van K, B, I en V nog open staat. Daarvoor moet de toets nog gedaan worden.
    for p in s["processen"]:
        p["open"] = koppeling.open_delen(p["profiel"])
    s["toets"] = koppeling.uitslagen(s["processen"])
    s["voorstellen"] = koppeling.voorstellen(MODEL, s["processen"], ik)
    return s


def ik_route(con, ik: dict | None) -> dict:
    if not ik:
        return {"ik": None, "organisaties": db.organisaties(con)}
    zichtbaar = {k: ik[k] for k in ("id", "naam", "email", "rol", "rol_naam", "org", "org_naam")}
    return {
        "ik": zichtbaar,
        "rollen": db.rollen(con, ik["org"]),
        "casussen": ik["instellingen"].get("casussen", []),
        "verwerkingsregister": bool(ik["instellingen"].get("verwerkingen")),
    }


def nieuwe_sessie(con, ik: dict, body: dict) -> dict:
    titel = str(body.get("titel", "")).strip()[:120]
    if not titel:
        raise Probleem("Geef de sessie een naam, bijvoorbeeld de naam van de aanbesteding.")
    casus = body.get("casus") or None
    if casus and not (PILOT / "casussen" / f"{casus}.yaml").is_file():
        raise Probleem("Deze aanbesteding staat niet in het archief.")
    return {"id": db.maak_sessie(con, ik["org"], ik["id"], titel, casus)}


def _eigen_sessie(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    if not rechten.is_verantwoordelijke(ik, s):
        raise Probleem("Alleen de verantwoordelijke van de sessie mag dit.", 403)
    return s


def voortgang(antwoorden: dict, seal) -> int:
    """Hoe ver een sessie is, in procenten: de beantwoorde vragen plus het vastgelegde SEAL-niveau, van alles wat
    deze sessie nog vraagt. Welke vragen dat zijn, hangt af van de antwoorden (advies.nog_nodig); een open vraag
    telt als "weet ik niet", net als in de pagina. "Weet ik niet" is ook een antwoord."""
    antw, gevraagd, beantwoord = {"seal": seal}, set(), 0
    while True:
        nodig = A.nog_nodig(MODEL, antw, gevraagd)
        if not nodig:
            break
        vraag = nodig[0]
        gevraagd.add(vraag)
        if vraag in antwoorden:
            antw[vraag] = antwoorden[vraag]
            beantwoord += 1
    return round(100 * (beantwoord + bool(seal)) / (len(gevraagd) + 1))


def sessies_lijst(con, ik: dict, _q=None) -> list[dict]:
    lijst = db.sessies(con, ik["org"], ik["rol"])
    for s in lijst:
        antwoorden = {q: a["waarde"] for q, a in db.sessie(con, ik["org"], s["id"])["antwoorden"].items()}
        s["voortgang"] = voortgang(antwoorden, s["seal"])
    return lijst


def sessie_weg(con, ik: dict, body: dict) -> list[dict]:
    db.verwijder_sessie(con, ik["org"], ik["id"], _eigen_sessie(con, ik, body))
    return sessies_lijst(con, ik)


def sessie_opnieuw(con, ik: dict, body: dict) -> list[dict]:
    db.begin_opnieuw(con, ik["org"], ik["id"], _eigen_sessie(con, ik, body))
    return sessies_lijst(con, ik)


# Demo: iedereen in de organisatie mag de instellingen wijzigen; er is nog geen beheerdersrol.
def organisatie(con, ik: dict, _q=None) -> dict:
    return {
        "naam": ik["org_naam"],
        "organisatie": ik["instellingen"].get("organisatie"),
        "verwerkingen": ik["instellingen"].get("verwerkingen"),
        "gebruikers": db.gebruikers(con, ik["org"]),
        "rollen": db.rollen(con, ik["org"]),
        "logboek": db.logboek_organisatie(con, ik["org"]),
    }


def _opnieuw_ik(con, ik: dict) -> dict:
    """Na een wijziging kunnen de eigen naam, rol of organisatienaam anders zijn."""
    rij = con.execute("SELECT token FROM inlog WHERE gebruiker = ? LIMIT 1", (ik["id"],)).fetchone()
    return db.wie(con, rij["token"]) if rij else ik


def organisatie_wijzig(con, ik: dict, body: dict) -> dict:
    naam = str(body.get("naam", "")).strip()[:120]
    soort = body.get("organisatie")
    if not naam or soort not in MODEL.vragen["organisatie"]["opties"]:
        raise Probleem("Geef een naam en kies het soort organisatie.")
    db.wijzig_organisatie(con, ik["org"], ik["id"], naam, soort)
    return organisatie(con, _opnieuw_ik(con, ik))


def gebruiker_bewaar(con, ik: dict, body: dict) -> dict:
    naam = str(body.get("naam", "")).strip()[:80]
    email = str(body.get("email", "")).strip()[:200]
    if not naam:
        raise Probleem("Geef een naam.")
    if email and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        raise Probleem("Dit is geen e-mailadres.")
    rol = _rol(con, ik, body.get("rol"))
    if not rol:
        raise Probleem("Kies een rol.")
    if db.bewaar_gebruiker(con, ik["org"], ik["id"], body.get("id") or None, naam, email, rol) is None:
        raise Probleem("Deze gebruiker bestaat niet in jouw organisatie.", 404)
    return organisatie(con, _opnieuw_ik(con, ik))


def _documenten(lijst) -> list[dict]:
    """De documentatie bij een aanbesteding: alleen naam, grootte en soort. De inhoud komt niet naar de server."""
    if not isinstance(lijst, list) or len(lijst) > 50 or not all(isinstance(d, dict) for d in lijst):
        raise Probleem("Onleesbare lijst met documenten.")
    uit = []
    for d in lijst:
        naam, grootte = str(d.get("naam", "")).strip()[:200], d.get("grootte", 0)
        if not naam or not isinstance(grootte, int) or isinstance(grootte, bool) or grootte < 0:
            raise Probleem("Onleesbare lijst met documenten.")
        uit.append({"naam": naam, "grootte": grootte, "soort": str(d.get("soort", ""))[:100]})
    return uit


def bewaar(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    antwoorden = body.get("antwoorden") or {}
    wissen = [str(q) for q in body.get("wissen") or []]
    stand = body.get("stand")
    bevestigd = body.get("bevestigd") or {}
    if not isinstance(antwoorden, dict) or (stand is not None and not isinstance(stand, dict)):
        raise Probleem("Onleesbaar verzoek.")
    if not isinstance(bevestigd, dict) or not all(isinstance(b, str) and len(b) <= 80 for b in bevestigd.values()):
        raise Probleem("Onleesbaar verzoek.")
    # Een toegewezen vraag ligt bij de rol. "Weet ik niet" van een ander is daar geen antwoord op: het wordt niet
    # bewaard en komt niet in het logboek. Alleen de rol zelf kan "weet ik niet" antwoorden.
    antwoorden = {
        q: w
        for q, w in antwoorden.items()
        if not (w == A.ONBEKEND and q in s["toewijzingen"] and s["toewijzingen"][q]["rol"] != ik["rol"])
    }
    geweigerd = [q for q in [*antwoorden, *wissen] if not rechten.mag_antwoorden(ik, s, q)]
    if geweigerd or ((stand is not None or wissen) and not rechten.is_verantwoordelijke(ik, s)):
        raise Probleem(
            "Dit mag alleen de verantwoordelijke van de sessie, of de rol waaraan de vraag is toegewezen.", 403
        )
    seal = (stand or {}).get("seal") or s["stand"].get("seal") or A.SEALS[0]
    fouten = A.controleer_antwoorden(MODEL, antwoorden, seal)
    if fouten:
        raise Probleem("; ".join(fouten))
    if stand and stand.get("casus") and not (PILOT / "casussen" / f"{stand['casus']}.yaml").is_file():
        raise Probleem("Deze aanbesteding staat niet in het archief.")
    if stand and "documenten" in stand:
        stand["documenten"] = _documenten(stand["documenten"])
    db.bewaar(con, ik["org"], ik["id"], s["id"], antwoorden, wissen, stand, bevestigd)
    return sessie_voor_pagina(con, ik, s["id"])


def wijs_toe(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    if not rechten.is_verantwoordelijke(ik, s):
        raise Probleem("Alleen de verantwoordelijke van de sessie wijst vragen toe.", 403)
    if body.get("vraag") not in MODEL.vragen:
        raise Probleem("Deze vraag bestaat niet.")
    db.wijs_toe(con, ik["org"], ik["id"], s["id"], body["vraag"], _rol(con, ik, body.get("rol")))
    return sessie_voor_pagina(con, ik, s["id"])


def proces_erbij(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    if not rechten.is_verantwoordelijke(ik, s):
        raise Probleem("Alleen de verantwoordelijke van de sessie kiest de processen.", 403)
    naam = str(body.get("naam", "")).strip()[:200]
    bron = body.get("bron")
    if not naam or bron not in {"gemma", "verwerking", "eigen"}:
        raise Probleem("Geef een proces met een naam en een bron.")
    extra = {k: str(body[k])[:300] for k in ("component", "url", "uitleg") if body.get(k)}
    toets = profiel = None
    if bron == "gemma" and isinstance(body.get("biv"), dict):
        extra["biv"] = {k: int(v) for k, v in body["biv"].items() if k in ("B", "I", "V") and v in (1, 2, 3)}
    if extra.get("biv"):
        # GEMMA geeft dit soort toepassing een standaard-BIV: die nemen we meteen over. De kritikaliteit, en wat GEMMA
        # verder niet geeft, blijft open tot iemand de toets doet.
        toets = {"biv_bron": "gemma"}
        profiel = koppeling.profiel(naam, toets, extra["biv"])
    verwijzing = str(body.get("verwijzing", ""))[:200]
    db.voeg_proces_toe(con, ik["org"], ik["id"], s["id"], bron, verwijzing, naam, extra, toets, profiel)
    return sessie_voor_pagina(con, ik, s["id"])


def proces_weg(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    if not rechten.is_verantwoordelijke(ik, s):
        raise Probleem("Alleen de verantwoordelijke van de sessie kiest de processen.", 403)
    db.verwijder_proces(con, ik["org"], ik["id"], s["id"], _proces(con, ik, s, body.get("proces")))
    return sessie_voor_pagina(con, ik, s["id"])


def toets_toewijzen(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    if not rechten.is_verantwoordelijke(ik, s):
        raise Probleem("Alleen de verantwoordelijke van de sessie wijst een toets toe.", 403)
    db.wijs_toets_toe(
        con, ik["org"], ik["id"], s["id"], _proces(con, ik, s, body.get("proces")), _rol(con, ik, body.get("rol"))
    )
    return sessie_voor_pagina(con, ik, s["id"])


def toets_invullen(con, ik: dict, body: dict) -> dict:
    s = _sessie(con, ik, body.get("id"))
    p = _proces(con, ik, s, body.get("proces"))
    if not rechten.mag_toets_invullen(ik, s, p):
        raise Probleem("Deze toets is niet aan jouw rol toegewezen.", 403)
    antwoorden = body.get("toets")
    if not isinstance(antwoorden, dict):
        raise Probleem("Onleesbaar verzoek.")
    try:
        profiel = koppeling.profiel(p["naam"], antwoorden, p["extra"].get("biv"))
    except ValueError as fout:
        raise Probleem(f"De toets klopt niet: {fout}") from None
    db.bewaar_toets(con, ik["org"], ik["id"], s["id"], p, antwoorden, profiel)
    return sessie_voor_pagina(con, ik, s["id"])


def zoek_processen(con, ik: dict, q: dict) -> dict:
    """Het zoekveld bij "Processen". Met register=nee alleen GEMMA: dat is lokaal en kan dus terwijl je typt."""
    register = ik["instellingen"].get("verwerkingen") if q.get("register") != "nee" else None
    return registers.zoek(q.get("zoek", ""), register)


GET = {
    "/api/sessies": sessies_lijst,
    "/api/sessie": lambda con, ik, q: sessie_voor_pagina(con, ik, q.get("id")),
    "/api/logboek": lambda con, ik, q: db.logboek(con, ik["org"], _sessie(con, ik, q.get("id"))["id"]),
    "/api/organisatie": organisatie,
    "/api/toets": lambda con, ik, q: koppeling.toets_definitie(),
    "/api/zoek": zoek_processen,
}
POST = {
    "/api/sessies": nieuwe_sessie,
    "/api/sessie/bewaar": bewaar,
    "/api/sessie/verwijder": sessie_weg,
    "/api/sessie/opnieuw": sessie_opnieuw,
    "/api/organisatie": organisatie_wijzig,
    "/api/organisatie/gebruiker": gebruiker_bewaar,
    "/api/sessie/toewijzen": wijs_toe,
    "/api/proces": proces_erbij,
    "/api/proces/verwijder": proces_weg,
    "/api/proces/toewijzen": toets_toewijzen,
    "/api/proces/toets": toets_invullen,
}


# ---------------------------------------------------------------- HTTP


class Handler(BaseHTTPRequestHandler):
    db_pad: Path = HERE / "data" / "omgeving.db"

    def log_message(self, *args) -> None:  # stil: het logboek staat in de database
        pass

    def stuur(self, status: int, body: bytes, soort: str, koppen: dict | None = None) -> None:
        self.send_response(status)
        self.send_header("Content-Type", soort)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        for k, v in (koppen or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def stuur_json(self, data, status: int = 200, koppen: dict | None = None) -> None:
        self.stuur(status, json.dumps(data, ensure_ascii=False).encode(), "application/json; charset=utf-8", koppen)

    def token(self) -> str | None:
        koekje = SimpleCookie(self.headers.get("Cookie", "")).get(KOEKJE)
        return koekje.value if koekje else None

    def bestand(self, pad: str) -> None:
        doel = (UI / (pad.lstrip("/") or "index.html")).resolve()
        if UI.resolve() not in doel.parents or not doel.is_file():
            return self.stuur_json({"fout": "Niet gevonden."}, 404)
        soort = mimetypes.guess_type(doel.name)[0] or "application/octet-stream"
        if soort.startswith("text/") or soort.endswith(("javascript", "json")):
            soort += "; charset=utf-8"
        self.stuur(200, doel.read_bytes(), soort)

    def behandel(self, methode: str) -> None:
        if self.headers.get("Host", "").rsplit(":", 1)[0] not in LOKAAL:
            return self.stuur_json({"fout": "Alleen lokaal bereikbaar."}, 403)
        delen = urlsplit(self.path)
        if not delen.path.startswith("/api/"):
            return self.bestand(delen.path) if methode == "GET" else self.stuur_json({"fout": "Niet gevonden."}, 404)
        body = {}
        if methode == "POST":
            if self.headers.get("Content-Type", "").split(";")[0].strip() != "application/json":
                return self.stuur_json({"fout": "Alleen JSON."}, 415)
            try:
                body = json.loads(
                    self.rfile.read(min(int(self.headers.get("Content-Length") or 0), 1_000_000)) or b"{}"
                )
            except ValueError:
                return self.stuur_json({"fout": "Onleesbaar verzoek."}, 400)
            if not isinstance(body, dict):
                return self.stuur_json({"fout": "Onleesbaar verzoek."}, 400)
        con = db.verbind(self.db_pad)
        try:
            ik = db.wie(con, self.token())
            if delen.path == "/api/ik" and methode == "GET":
                return self.stuur_json(ik_route(con, ik))
            if delen.path == "/api/inlog" and methode == "POST":
                token = db.log_in(con, str(body.get("gebruiker", "")))
                if not token:
                    raise Probleem("Deze gebruiker bestaat niet.")
                koekje = f"{KOEKJE}={token}; Path=/; HttpOnly; SameSite=Strict"
                return self.stuur_json(ik_route(con, db.wie(con, token)), koppen={"Set-Cookie": koekje})
            if delen.path == "/api/uitlog" and methode == "POST":
                db.log_uit(con, self.token() or "")
                return self.stuur_json({"ik": None}, koppen={"Set-Cookie": f"{KOEKJE}=; Path=/; Max-Age=0"})
            route = (POST if methode == "POST" else GET).get(delen.path)
            if not route:
                return self.stuur_json({"fout": "Niet gevonden."}, 404)
            if not ik:
                return self.stuur_json({"fout": "Kies eerst een organisatie en een persoon."}, 401)
            self.stuur_json(route(con, ik, body if methode == "POST" else dict(parse_qsl(delen.query))))
        except Probleem as fout:
            self.stuur_json({"fout": str(fout)}, fout.status)
        finally:
            con.close()

    def do_GET(self) -> None:  # noqa: N802
        self.behandel("GET")

    def do_POST(self) -> None:  # noqa: N802
        self.behandel("POST")


def maak_server(port: int, db_pad: Path) -> HTTPServer:
    db_pad.parent.mkdir(parents=True, exist_ok=True)
    con = db.verbind(db_pad)
    db.vul_demo(con, lees_yaml(HERE / "demo.yaml"), lees_yaml(PILOT / "rollen.yaml")["rollen"])
    con.close()
    return HTTPServer(("127.0.0.1", port), type("Gebonden", (Handler,), {"db_pad": db_pad}))


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Omgeving per organisatie voor pilot 2 (demo, alleen lokaal).")
    ap.add_argument("--port", type=int, default=8770)
    ap.add_argument("--leeg", action="store_true", help="wis de database en begin met de demo-gegevens")
    ap.add_argument("--db", type=Path, default=Handler.db_pad, help="standaard: server/data/omgeving.db")
    args = ap.parse_args(argv)
    if args.leeg:
        args.db.unlink(missing_ok=True)
    server = maak_server(args.port, args.db)
    print(f"Omgeving per organisatie (demo) van Eisenwijzer: http://127.0.0.1:{args.port}  ·  stoppen met Ctrl+C")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
