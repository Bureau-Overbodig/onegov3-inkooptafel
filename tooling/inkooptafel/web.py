"""A very small local web interface on the voorwaarden databank.

It does what the CLI does (inkooptafel.voorwaarden): browse the databank, search TenderNed,
download and scan a tender or model conditions, review candidates, and export. Standard
library only. It writes to data/ and downloads files, so it listens on this machine only.

    python -m inkooptafel.web          # then open http://127.0.0.1:8765
"""

from __future__ import annotations

import argparse
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import yaml

from . import bronnen, catalog
from . import voorwaarden as vw

PAGE = Path(__file__).with_name("web.html")
LOCAL_HOSTS = {"127.0.0.1", "localhost"}


FILTERS = ("thema", "herkomst", "soort", "documentsoort")


OBJECTIVES = {
    "SOV-1": "Strategisch", "SOV-2": "Juridisch en jurisdictie", "SOV-3": "Data en AI",
    "SOV-4": "Operationeel", "SOV-5": "Toeleveringsketen", "SOV-6": "Technologie",
    "SOV-7": "Beveiliging en compliance", "SOV-8": "Duurzaamheid",
}


class Problem(Exception):
    """Something the user should read; sent as a 400 with a message."""


def list_records(databank: Path, query: dict) -> list[dict]:
    needle = query.get("zoek", "").lower()
    return [r for r in vw.load_db(databank)["voorwaarden"]
            if all(not query.get(key) or r[key] == query[key] for key in FILTERS)
            and needle in f"{r['id']} {r.get('title', '')} {r['text']}".lower()]


def list_keys() -> list[dict]:
    """Every tender or model that has been scanned, with its number of open candidates."""
    keys = []
    for path in sorted(vw.cache_dir().glob("*/kandidaten.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        meta = data["meta"]
        label = meta.get("aanbesteding") or meta["source"]
        if meta.get("opdrachtgever"):
            label += f" ({meta['opdrachtgever']})"
        keys.append({"sleutel": path.parent.name, "label": label, "totaal": len(data["kandidaten"]),
                     "open": sum(c["status"] == "open" for c in data["kandidaten"])})
    return keys


def candidates(key: str) -> dict:
    """The candidates of a scan, each with a first guess of its document kind."""
    data = vw.load_candidates(key)
    for candidate in data["kandidaten"]:
        candidate["documentsoort"] = vw.document_kind(candidate["document"], data["meta"]["herkomst"])
    return data


def traceability(databank: Path) -> dict:
    """The search terms laid out per ECSF objective and factor, with their SVB measures."""
    catalogue = catalog.load("zoektermen")
    measures = catalog.load_yaml(catalog.DATA_DIR / "svb-maatregelen.yaml")["requirements"]
    titles = {m["id"]: m.get("title", "") for m in measures}
    records = vw.load_db(databank)["voorwaarden"]
    per_theme = {t["id"]: sum(r["thema"] == t["id"] for r in records) for t in catalogue["themas"]}
    by_factor: dict[str, list[dict]] = {}
    for theme in catalogue["themas"]:
        for entry in theme["termen"]:
            term = {"term": entry["term"], "thema": theme["id"], "thema_label": theme["label"],
                    "svb": [{"id": i, "titel": titles.get(i, "")} for i in entry.get("svb", [])]}
            for factor in entry.get("ecsf", []):
                by_factor.setdefault(factor, []).append(term)
    objectives = []
    for sov, name in OBJECTIVES.items():
        factors = [{"id": f["id"], "tekst": f["tekst"], "termen": by_factor.get(f["id"], [])}
                   for f in catalogue["ecsf_factoren"] if f["sov"] == sov]
        themes = [{"id": t["id"], "label": t["label"], "voorwaarden": per_theme[t["id"]]}
                  for t in catalogue["themas"] if sov in t["sov"]]
        objectives.append({
            "id": sov, "naam": name, "factoren": factors, "themas": themes,
            "termen": len({t["term"] for f in factors for t in f["termen"]}),
            "gedekt": sum(bool(f["termen"]) for f in factors),
            "voorwaarden": sum(sov in r.get("sov", []) for r in records)})
    return {"doelen": objectives, "algemeen": by_factor.get("ECSF", [])}


def search_tenders(query: dict) -> dict:
    bron = query.get("bron") or "tenderned"
    try:
        cpv = [query["cpv"]] if query.get("cpv") else None
        result = bronnen.search(bron, query.get("term") or None, cpv, query.get("vanaf") or None)
    except ValueError as error:
        raise Problem(str(error)) from None
    label = bronnen.SEARCH_SOURCES[bron]
    return {**result, "bron": bron, "bron_label": label, "ophalen": bron == "tenderned"}


def fetch_tender(body: dict) -> dict:
    pid = str(body.get("id", ""))
    if not pid.isdigit():
        raise Problem("Geen geldig publicatie-id.")
    result = vw.download_tender(pid)
    if result["elders"]:
        raise Problem("Deze aanbesteding heeft geen documenten op TenderNed. Ze staan mogelijk op een "
                      f"ander platform (meestal alleen met account): {result['elders']}")
    found, files, unreadable = vw.scan_tender(pid)
    return {"sleutel": pid, "kandidaten": found, "documenten": files,
            "overgeslagen": result["skipped"] + unreadable}


def fetch_model(body: dict) -> dict:
    if body.get("naam") not in bronnen.MODELS:
        raise Problem("Onbekende modelvoorwaarden.")
    found, total = vw.scan_model(body["naam"])
    return {"sleutel": body["naam"], "kandidaten": found, "bepalingen": total}


def review(body: dict, databank: Path, sources: Path) -> dict:
    key = str(body.get("sleutel", ""))
    data = vw.load_candidates(key)
    candidate = next((c for c in data["kandidaten"] if c["nr"] == body.get("nr")), None)
    if candidate is None:
        raise Problem("Kandidaat niet gevonden.")
    record = None
    if body.get("actie") == "overslaan":
        candidate["status"] = "overgeslagen"
    elif body.get("actie") == "opnemen":
        themas = {t["id"] for t in catalog.load("zoektermen")["themas"]}
        levels = sorted(set(body.get("levels") or []))
        if body.get("soort") not in vw.SOORTEN or body.get("thema") not in themas:
            raise Problem("Kies een soort en een thema.")
        kind = body.get("documentsoort") or None
        if kind is not None and kind not in vw.DOCUMENTSOORTEN:
            raise Problem("Onbekende documentsoort.")
        if any(level not in vw.SEALS for level in levels):
            raise Problem("Onbekend SEAL-niveau.")
        text = " ".join(str(body.get("text") or "").split())
        record = vw.include_candidate(
            vw.load_db(databank), data["meta"], candidate, databank, sources, soort=body["soort"],
            thema=body["thema"], levels=levels or None, text=text or None, documentsoort=kind,
            title=str(body.get("title") or "").strip() or None,
            door=str(body.get("door") or "").strip() or None)
        if record is None:
            raise Problem("Deze bepaling staat al in de databank.")
    else:
        raise Problem("Onbekende actie.")
    vw.save_candidates(key, data["meta"], data["kandidaten"])
    return {"status": candidate["status"], "id": record["id"] if record else None}


def export(databank: Path) -> str:
    library = vw.to_requirements(vw.load_db(databank))
    if not library["requirements"]:
        raise Problem("Nog geen voorwaarden met SEAL-niveaus; er is niets om te exporteren.")
    return yaml.safe_dump(library, allow_unicode=True, sort_keys=False, width=100)


class Handler(BaseHTTPRequestHandler):
    databank: Path = vw.DATABANK
    sources: Path = vw.SOURCES

    def log_message(self, *args) -> None:  # keep the terminal quiet
        pass

    def reply(self, status: int, body: str | bytes, content_type: str, filename: str | None = None) -> None:
        payload = body.encode("utf-8") if isinstance(body, str) else body
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        if filename:
            self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.end_headers()
        self.wfile.write(payload)

    def reply_json(self, data, status: int = 200) -> None:
        self.reply(status, json.dumps(data, ensure_ascii=False), "application/json; charset=utf-8")

    def handle_request(self, method: str) -> None:
        # Only this machine may use the interface, and only its own page may post to it.
        if self.headers.get("Host", "").rsplit(":", 1)[0] not in LOCAL_HOSTS:
            return self.reply_json({"fout": "Alleen lokaal bereikbaar."}, 403)
        if method == "POST" and not self.headers.get("Content-Type", "").startswith("application/json"):
            return self.reply_json({"fout": "Alleen JSON."}, 415)
        url = urlparse(self.path)
        query = {key: values[0].strip() for key, values in parse_qs(url.query).items()}
        try:
            if method == "POST":
                length = int(self.headers.get("Content-Length") or 0)
                body = json.loads(self.rfile.read(length) or b"{}")
                routes = {"/api/haal": lambda: fetch_tender(body), "/api/model": lambda: fetch_model(body),
                          "/api/keur": lambda: review(body, self.databank, self.sources)}
            else:
                routes = {
                    "/api/voorwaarden": lambda: list_records(self.databank, query),
                    "/api/themas": lambda: catalog.load("zoektermen")["themas"],
                    "/api/sleutels": list_keys,
                    "/api/herleiding": lambda: traceability(self.databank),
                    "/api/kandidaten": lambda: candidates(query.get("sleutel", "")),
                    "/api/zoek": lambda: search_tenders(query),
                    "/api/zoekbronnen": lambda: bronnen.SEARCH_SOURCES,
                }
                if url.path == "/":
                    return self.reply(200, PAGE.read_bytes(), "text/html; charset=utf-8")
                if url.path == "/api/export":
                    return self.reply(200, export(self.databank), "application/yaml; charset=utf-8",
                                      "voorwaarden-eisen.yaml")
            if url.path not in routes:
                return self.reply_json({"fout": "Niet gevonden."}, 404)
            self.reply_json(routes[url.path]())
        except (Problem, SystemExit, ValueError) as error:
            self.reply_json({"fout": str(error)}, 400)
        except Exception as error:  # network trouble and the like: show it instead of hanging
            self.reply_json({"fout": f"{type(error).__name__}: {error}"}, 500)

    def do_GET(self) -> None:
        self.handle_request("GET")

    def do_POST(self) -> None:
        self.handle_request("POST")


def serve(port: int, databank: Path = vw.DATABANK, sources: Path = vw.SOURCES) -> HTTPServer:
    handler = type("BoundHandler", (Handler,), {"databank": databank, "sources": sources})
    return HTTPServer(("127.0.0.1", port), handler)


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--databank", type=Path, default=vw.DATABANK, help="default: data/voorwaarden.yaml")
    ap.add_argument("--bronnen", type=Path, default=vw.SOURCES, help="default: data/sources.yaml")
    args = ap.parse_args(argv)
    server = serve(args.port, args.databank, args.bronnen)
    print(f"Voorwaarden-databank op http://127.0.0.1:{args.port}  (stoppen met Ctrl+C)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
