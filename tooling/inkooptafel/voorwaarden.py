"""A databank of procurement conditions on digital sovereignty, filled from public sources.

Real tenders (TenderNed) and model conditions (ARBIT, ARVODI, and any pdf or docx such as
GIBIT) are searched for passages that contain a search term from data/zoektermen.yaml. A hit
is only a candidate: a person reviews it and decides whether it goes into
data/voorwaarden.yaml. No language model is involved.

Typical run:
    python -m inkooptafel.voorwaarden zoek --term "vendor lock-in" --cpv 72000000-5
    python -m inkooptafel.voorwaarden haal 453086
    python -m inkooptafel.voorwaarden scan 453086
    python -m inkooptafel.voorwaarden keur 453086
    python -m inkooptafel.voorwaarden model arbit
    python -m inkooptafel.voorwaarden lijst --thema exit
    python -m inkooptafel.voorwaarden exporteer --uit voorwaarden-eisen.yaml
"""

from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import textwrap
from pathlib import Path

import yaml

from . import bronnen, catalog

DATABANK = catalog.DATA_DIR / catalog.CATALOGUES["voorwaarden"]
SOURCES = catalog.DATA_DIR / catalog.CATALOGUES["sources"]
SOORTEN = ["eis", "gunningscriterium", "contractclausule"]
SEALS = ["SEAL-1", "SEAL-2", "SEAL-3", "SEAL-4"]
DOCUMENTSOORTEN = ["programma-van-eisen", "conceptovereenkomst", "verwerkersovereenkomst", "leidraad",
                   "modelvoorwaarden", "overig"]
# First match wins, so 'verwerkersovereenkomst' is tested before 'overeenkomst'.
DOCUMENT_PATTERNS = [
    ("verwerkersovereenkomst", r"verwerker"),
    ("conceptovereenkomst", r"overeenkomst|contract|\bovk\b"),
    ("programma-van-eisen", r"programma[ _]van[ _]eisen|\bpve\b|vereisten|requirements|eisen"),
    ("leidraad", r"leidraad|beschrijvend[ _]document|aanbestedingsdocument|offerteaanvraag"),
]
HEADER = """\
# Databank of procurement conditions on digital sovereignty.
# Written by `python -m inkooptafel.voorwaarden keur`; edit by hand only with care.
# Every record carries its source (data/sources.yaml) and where the text was found.
"""


def cache_dir() -> Path:
    default = catalog.REPO_ROOT / "tooling" / ".cache" / "voorwaarden"
    return Path(os.environ.get("INKOOPTAFEL_CACHE", default))


# --- The databank ------------------------------------------------------------------------


def load_db(path: Path = DATABANK) -> dict:
    return catalog.load_file("voorwaarden", path) if path.exists() else {"voorwaarden": []}


def problems(db: dict, sources_path: Path = SOURCES) -> list[str]:
    """Schema errors, duplicate ids, unknown sources and unknown themes."""
    found = catalog.validate("voorwaarden", db)
    if found:
        return found
    ids = [r["id"] for r in db["voorwaarden"]]
    found += [f"duplicate id: {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
    known = {s["id"] for s in catalog.load_yaml(sources_path)["sources"]}
    themas = {t["id"] for t in catalog.load("zoektermen")["themas"]}
    for r in db["voorwaarden"]:
        if r["source"] not in known:
            found.append(f"{r['id']}: source '{r['source']}' is not in sources.yaml")
        if r["thema"] not in themas:
            found.append(f"{r['id']}: thema '{r['thema']}' is not in zoektermen.yaml")
    return found


def save_db(db: dict, path: Path = DATABANK, sources_path: Path = SOURCES) -> None:
    found = problems(db, sources_path)
    if found:
        raise ValueError("databank not saved:\n  " + "\n  ".join(found))
    body = yaml.safe_dump(db, allow_unicode=True, sort_keys=False, width=100)
    path.write_text(HEADER + body, encoding="utf-8")


def add_source(entry: dict, sources_path: Path = SOURCES) -> bool:
    """Append a source to sources.yaml (as text, to keep its comments). False if it already exists."""
    if any(s["id"] == entry["id"] for s in catalog.load_yaml(sources_path)["sources"]):
        return False
    lines = [f"  - id: {entry['id']}", f"    name: {json.dumps(entry['name'], ensure_ascii=False)}",
             f"    category: {entry['category']}", "    origin: team", f"    url: {entry['url']}"]
    if entry.get("notes"):
        lines.append(f"    notes: {json.dumps(entry['notes'], ensure_ascii=False)}")
    current = sources_path.read_text(encoding="utf-8")
    sources_path.write_text(current.rstrip("\n") + "\n" + "\n".join(lines) + "\n", encoding="utf-8")
    return True


def document_kind(name: str, herkomst: str = "aanbesteding") -> str:
    """A first classification of a document by its file name; the reviewer can overrule it."""
    if herkomst == "modelvoorwaarde":
        return "modelvoorwaarden"
    return next((kind for kind, pattern in DOCUMENT_PATTERNS if re.search(pattern, name, re.I)), "overig")


def record_id(db: dict, meta: dict, candidate: dict) -> str:
    """VW-ARBIT-32-1 for a model clause; VW-TN-453086-03 (next free number) otherwise."""
    prefix = meta["id_prefix"]
    if candidate.get("artikel"):
        return f"{prefix}-{re.sub(r'[^A-Za-z0-9]+', '-', candidate['artikel']).strip('-')}"
    taken = {r["id"] for r in db["voorwaarden"]}
    n = 1
    while f"{prefix}-{n:02d}" in taken:
        n += 1
    return f"{prefix}-{n:02d}"


def make_record(db: dict, meta: dict, candidate: dict, *, soort: str, thema: str | None = None,
                title: str | None = None, levels: list[str] | None = None, text: str | None = None,
                door: str | None = None, today: str | None = None,
                documentsoort: str | None = None) -> dict:
    vindplaats = {key: meta[key] for key in ("opdrachtgever", "aanbesteding") if meta.get(key)}
    vindplaats["document"] = candidate["document"]
    for key in ("pagina", "artikel"):
        if candidate.get(key):
            vindplaats[key] = candidate[key]
    vindplaats["url"] = meta["url"]
    if meta.get("datum"):
        vindplaats["datum"] = meta["datum"]
    record = {"id": record_id(db, meta, candidate), "herkomst": meta["herkomst"], "soort": soort,
              "documentsoort": documentsoort or document_kind(candidate["document"], meta["herkomst"]),
              "thema": thema or candidate["themas"][0], "sov": candidate["sov"]}
    if levels:
        record["levels"] = levels
    if title or candidate.get("title"):
        record["title"] = title or candidate["title"]
    record |= {"text": text or candidate["text"], "source": meta["source"], "vindplaats": vindplaats,
               "zoekterm": candidate["termen"][0],
               "gekeurd_op": today or datetime.date.today().isoformat()}
    if door:
        record["gekeurd_door"] = door
    return record


def place_label(where: dict) -> str:
    if where.get("artikel"):
        return f"artikel {where['artikel']}"
    return f"p. {where['pagina']}" if where.get("pagina") else ""


def to_requirements(db: dict) -> dict:
    """The records that have SEAL levels, in the format of requirements.schema.json."""
    requirements = []
    for r in db["voorwaarden"]:
        if not r.get("levels"):
            continue
        v = r["vindplaats"]
        place = place_label(v)
        req = {"id": r["id"], "levels": r["levels"], "sov": r.get("sov", []), "type": r["soort"]}
        if r.get("title"):
            req["title"] = r["title"]
        req |= {"text": r["text"], "source": r["source"],
                "source_label": ", ".join(part for part in (v["document"], place) if part)}
        requirements.append(req)
    return {"requirements": requirements}


# --- Candidates (kept in the cache, outside the repo) -------------------------------------


def candidates_path(key: str) -> Path:
    return cache_dir() / bronnen.safe_name(key) / "kandidaten.json"


def save_candidates(key: str, meta: dict, candidates: list[dict]) -> Path:
    for nr, candidate in enumerate(candidates, start=1):
        candidate["nr"] = nr
        candidate.setdefault("status", "open")
    path = candidates_path(key)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "kandidaten": candidates}, ensure_ascii=False, indent=1),
                    encoding="utf-8")
    return path


def load_candidates(key: str) -> dict:
    path = candidates_path(key)
    if not path.exists():
        raise SystemExit(f"Geen kandidaten voor '{key}'. Draai eerst: scan {key} (of: model {key}).")
    return json.loads(path.read_text(encoding="utf-8"))


def scan_files(files: list[Path], themes: list[dict]) -> tuple[list[dict], list[str]]:
    """Candidate passages from pdf and docx files, without repeats. Returns (candidates, unreadable)."""
    compiled = bronnen.compile_themes(themes)
    candidates, unreadable, seen = [], [], set()
    for path in sorted(files):
        try:
            pages = bronnen.extract_pages(path)
        except Exception as error:  # a broken or encrypted file must not stop the scan
            unreadable.append(f"{path.name}: {error}")
            continue
        for passage in bronnen.find_passages(pages, compiled):
            if passage["text"] not in seen:
                seen.add(passage["text"])
                candidates.append({"document": path.name, **passage})
    return candidates, unreadable


def wrap(text: str, indent: str = "    ") -> str:
    return textwrap.fill(text, width=100, initial_indent=indent, subsequent_indent=indent)


def show_candidate(c: dict) -> str:
    place = place_label(c)
    head = f"[{c['nr']}] {c['document']}{', ' + place if place else ''}"
    if c.get("title"):
        head += f" - {c['title']}"
    head += f" [{document_kind(c['document'])}]" if not c.get("artikel") or c.get("pagina") else ""
    return (f"{head}  ({c['status']})\n    thema: {', '.join(c['themas'])} | termen: {', '.join(c['termen'])}"
            f"\n{wrap(c['text'])}")


# --- Commands ----------------------------------------------------------------------------


def cmd_zoek(args: argparse.Namespace) -> None:
    try:
        result = bronnen.search(args.bron, args.term, args.cpv, args.vanaf, size=args.aantal)
    except ValueError as error:
        raise SystemExit(str(error)) from None
    rows = result["resultaten"]
    total = "" if result["totaal"] is None else f"{result['totaal']} "
    print(f"{total}resultaten op {bronnen.SEARCH_SOURCES[args.bron]}; de eerste {len(rows)}:")
    for row in rows:
        if args.bron != "tenderned":
            print(f"{row['datum'] or '-':<10}  {row['opdrachtgever'][:34]:<34}  {row['naam'][:70]}")
            print(f"            {row['type'][:40]}  {row['url']}")
            continue
        line = f"{row['id']:>7}  {row['datum']}  {row['opdrachtgever'][:38]:<38}  {row['naam'][:60]}"
        if args.documenten:
            docs = [d for d in bronnen.tn_documents(row["id"]) if d["publicatieCategorie"]["code"] == "DOC"]
            line += f"  [{len(docs)} documenten]"
        print(line)
    if args.bron not in ("tenderned", "vergabeblog") and rows:
        print("Documenten van deze bron staan op het platform van de aanbesteder: download ze zelf en "
              "gebruik 'scan <pad> --bron <bron-id> --herkomst aanbesteding'.")


def download_tender(pid: str, nvi: bool = False) -> dict:
    """Download the documents of a publication into the cache.

    Returns {'saved': n, 'skipped': [names], 'docs_dir': Path, 'elders': url or None}; 'elders' is
    set when TenderNed holds no documents because the tender runs on another platform.
    """
    folder = cache_dir() / pid
    docs_dir = folder / "docs"
    docs_dir.mkdir(parents=True, exist_ok=True)
    detail = bronnen.tn_detail(pid)
    (folder / "meta.json").write_text(json.dumps(detail, ensure_ascii=False, indent=1), encoding="utf-8")
    wanted = {"DOC", "NVI"} if nvi else {"DOC"}
    documents = [d for d in bronnen.tn_documents(pid) if d["publicatieCategorie"]["code"] in wanted]
    result = {"saved": 0, "skipped": [], "docs_dir": docs_dir, "elders": None}
    if not documents:
        result["elders"] = detail.get("urlDigitaalSysteem") or "onbekend"
    for document in documents:
        kind = document["typeDocument"]["code"].lower()
        name = bronnen.safe_name(f"{document['documentNaam']}.{kind}")
        if kind == "zip":
            written, left = bronnen.unpack_zip(bronnen.tn_download(document), docs_dir)
            result["saved"] += len(written)
            result["skipped"] += left
        elif f".{kind}" in bronnen.DOCUMENT_TYPES:
            (docs_dir / name).write_bytes(bronnen.tn_download(document))
            result["saved"] += 1
        else:
            result["skipped"].append(name)
    return result


def cmd_haal(args: argparse.Namespace) -> None:
    result = download_tender(args.publicatie, args.nvi)
    if result["elders"]:
        print(f"Geen aanbestedingsdocumenten op TenderNed voor {args.publicatie}. Ze staan mogelijk op "
              f"een ander platform (meestal alleen met account): {result['elders']}")
        return
    print(f"{result['saved']} documenten opgeslagen in {result['docs_dir']}")
    if result["skipped"]:
        print(f"Overgeslagen (geen pdf, docx of xlsx): {', '.join(result['skipped'])}")


def tender_meta(pid: str) -> dict:
    meta_file = cache_dir() / pid / "meta.json"
    if not meta_file.exists():
        raise SystemExit(f"Geen documenten voor {pid}. Draai eerst: haal {pid}")
    detail = json.loads(meta_file.read_text(encoding="utf-8"))
    return {"source": f"tn-{pid}", "herkomst": "aanbesteding", "id_prefix": f"VW-TN-{pid}",
            "opdrachtgever": detail.get("opdrachtgeverNaam"), "aanbesteding": detail.get("aanbestedingNaam"),
            "kenmerk": detail.get("kenmerk"), "url": bronnen.tn_page_url(pid),
            "datum": (detail.get("publicatieDatum") or "")[:10] or None}


def store_scan(key: str, meta: dict, candidates: list[dict]) -> None:
    """Save freshly scanned candidates; a passage reviewed in an earlier scan keeps its status."""
    path = candidates_path(key)
    if path.exists():
        earlier = {(c["document"], c["text"]): c["status"] for c in load_candidates(key)["kandidaten"]}
        for candidate in candidates:
            candidate["status"] = earlier.get((candidate["document"], candidate["text"]), "open")
    save_candidates(key, meta, candidates)


def scan_tender(pid: str) -> tuple[int, int, list[str]]:
    """Scan the downloaded documents of a publication. Returns (candidates, files, unreadable)."""
    meta = tender_meta(pid)
    files = [p for p in (cache_dir() / pid / "docs").iterdir()
             if p.suffix.lower() in bronnen.DOCUMENT_TYPES]
    candidates, unreadable = scan_files(files, catalog.load("zoektermen")["themas"])
    store_scan(pid, meta, candidates)
    return len(candidates), len(files), unreadable


def scan_model(naam: str) -> tuple[int, int]:
    """Fetch model conditions and keep the clauses with a search term. Returns (candidates, clauses)."""
    model = bronnen.MODELS[naam]
    compiled = bronnen.compile_themes(catalog.load("zoektermen")["themas"])
    clauses = bronnen.parse_bwb(bronnen.fetch(model["xml"]))
    candidates = []
    for clause in clauses:
        match = bronnen.match_text(f"{clause['title']} {clause['text']}", compiled)
        if match:
            candidates.append({"document": model["document"], **clause, **match})
    meta = {"source": model["source"], "herkomst": "modelvoorwaarde", "url": model["url"],
            "datum": model["datum"], "id_prefix": f"VW-{naam.upper()}"}
    store_scan(naam, meta, candidates)
    return len(candidates), len(clauses)


def cmd_scan(args: argparse.Namespace) -> None:
    if args.doel.isdigit():
        key = args.doel
        found, count, unreadable = scan_tender(key)
    else:
        path = Path(args.doel)
        if not path.exists():
            raise SystemExit(f"Niet gevonden: {path}")
        if not args.bron:
            raise SystemExit("Geef bij een eigen bestand of map de bron op: --bron <id uit sources.yaml>")
        source = next((s for s in catalog.load("sources")["sources"] if s["id"] == args.bron), None)
        if source is None or not source["url"]:
            raise SystemExit(f"Bron '{args.bron}' staat niet (met url) in data/sources.yaml")
        key = args.bron
        meta = {"source": args.bron, "herkomst": args.herkomst, "url": source["url"],
                "id_prefix": "VW-" + re.sub(r"[^A-Z0-9]", "", args.bron.upper())}
        files = [path] if path.is_file() else [p for p in path.rglob("*")
                                              if p.suffix.lower() in bronnen.DOCUMENT_TYPES]
        candidates, unreadable = scan_files(files, catalog.load("zoektermen")["themas"])
        store_scan(key, meta, candidates)
        found, count = len(candidates), len(files)
    print(f"{found} kandidaat-passages in {count} documenten. Bekijk ze met: keur {key} --toon")
    for line in unreadable:
        print(f"Niet leesbaar: {line}")


def cmd_model(args: argparse.Namespace) -> None:
    found, total = scan_model(args.naam)
    print(f"{found} van de {total} bepalingen bevatten een zoekterm. "
          f"Bekijk ze met: keur {args.naam} --toon")


def include_candidate(db: dict, meta: dict, candidate: dict, databank: Path = DATABANK,
                      sources_path: Path = SOURCES, **choices) -> dict | None:
    """Add a reviewed candidate to the databank and save it. None if its id is already present."""
    record = make_record(db, meta, candidate, **choices)
    if any(r["id"] == record["id"] for r in db["voorwaarden"]):
        return None
    if meta["source"].startswith("tn-"):
        pid = meta["source"].removeprefix("tn-")
        add_source({"id": meta["source"], "category": "practice", "url": meta["url"],
                    "name": f"{meta['aanbesteding']}, {meta['opdrachtgever']} (TenderNed)",
                    "notes": f"TenderNed kenmerk TN-{meta['kenmerk']}, publicatie {pid}. "
                             "Added by inkooptafel.voorwaarden."}, sources_path)
    db["voorwaarden"].append(record)
    try:
        save_db(db, databank, sources_path)
    except ValueError:
        db["voorwaarden"].remove(record)
        raise
    candidate["status"] = "opgenomen"
    return record


def parse_levels(value: str | None) -> list[str] | None:
    if not value:
        return None
    levels = [f"SEAL-{n.strip().upper().removeprefix('SEAL-')}" for n in value.split(",") if n.strip()]
    wrong = [level for level in levels if level not in SEALS]
    if wrong:
        raise SystemExit(f"Onbekend niveau: {', '.join(wrong)} (kies uit 1,2,3,4)")
    return sorted(set(levels))


def ask(prompt: str, default: str = "") -> str:
    answer = input(f"{prompt}{f' [{default}]' if default else ''}: ").strip()
    return answer or default


def cmd_keur(args: argparse.Namespace) -> None:
    data = load_candidates(args.sleutel)
    meta, candidates = data["meta"], data["kandidaten"]
    if args.toon:
        print("\n\n".join(show_candidate(c) for c in candidates) or "Geen kandidaten.")
        return
    db = load_db(args.databank)
    default_soort = "contractclausule" if meta["herkomst"] == "modelvoorwaarde" else "eis"
    themas = [t["id"] for t in catalog.load("zoektermen")["themas"]]
    added = 0

    def include(candidate: dict, **choices) -> None:
        nonlocal added
        record = include_candidate(db, meta, candidate, args.databank, args.bronnen, door=args.door,
                                   **choices)
        if record is None:
            print("Deze bepaling staat al in de databank; overgeslagen.")
            return
        added += 1
        print(f"Opgenomen als {record['id']}")

    if args.neem:
        numbers = {int(n) for n in args.neem.split(",")}
        missing = numbers - {c["nr"] for c in candidates}
        if missing:
            raise SystemExit(f"Onbekende kandidaatnummers: {sorted(missing)}")
        for candidate in candidates:
            if candidate["nr"] in numbers:
                include(candidate, soort=args.soort or default_soort, thema=args.thema,
                        levels=parse_levels(args.levels), documentsoort=args.documentsoort)
    else:
        for candidate in candidates:
            if candidate["status"] != "open":
                continue
            print("\n" + show_candidate(candidate))
            text = None
            choice = ask("[o]pnemen, [s]overslaan, [b]ewerken en opnemen, [q] stoppen", "s").lower()[:1]
            if choice == "q":
                break
            if choice == "b":
                text = ask("Nieuwe tekst op één regel (leeg = ongewijzigd)") or None
            if choice in ("o", "b"):
                soort = ask(f"Soort ({'/'.join(SOORTEN)})", default_soort)
                thema = ask(f"Thema ({'/'.join(themas)})", candidate["themas"][0])
                kind = ask(f"Documentsoort ({'/'.join(DOCUMENTSOORTEN)})",
                           document_kind(candidate["document"], meta["herkomst"]))
                if soort not in SOORTEN or thema not in themas or kind not in DOCUMENTSOORTEN:
                    print("Onbekende soort, thema of documentsoort; kandidaat blijft open.")
                    continue
                include(candidate, soort=soort, thema=thema, text=text, documentsoort=kind,
                        title=ask("Titel", candidate.get("title", "")) or None,
                        levels=parse_levels(ask("SEAL-niveaus, bv. 3,4 (leeg = nog niet bepaald)")))
            else:
                candidate["status"] = "overgeslagen"
            save_candidates(args.sleutel, meta, candidates)
    save_candidates(args.sleutel, meta, candidates)
    print(f"{added} voorwaarden toegevoegd aan {args.databank}")


def cmd_lijst(args: argparse.Namespace) -> None:
    rows = load_db(args.databank)["voorwaarden"]
    needle = (args.zoek or "").lower()
    rows = [r for r in rows
            if (not args.thema or r["thema"] == args.thema)
            and (not args.sov or args.sov in r.get("sov", []))
            and (not args.herkomst or r["herkomst"] == args.herkomst)
            and (not args.soort or r["soort"] == args.soort)
            and (not args.documentsoort or r["documentsoort"] == args.documentsoort)
            and needle in f"{r.get('title', '')} {r['text']}".lower()]
    for r in rows:
        print(f"{r['id']:<22} {r['soort']:<17} {r['documentsoort']:<22} {r['thema']:<17} "
              f"{r.get('title') or r['text'][:60]}")
    print(f"{len(rows)} voorwaarden")


def cmd_toon(args: argparse.Namespace) -> None:
    record = next((r for r in load_db(args.databank)["voorwaarden"] if r["id"] == args.id), None)
    if record is None:
        raise SystemExit(f"Niet gevonden: {args.id}")
    print(yaml.safe_dump(record, allow_unicode=True, sort_keys=False, width=100), end="")


def cmd_valideer(args: argparse.Namespace) -> None:
    db = catalog.load_yaml(args.databank)
    found = problems(db, args.bronnen)
    if found:
        raise SystemExit("Niet geldig:\n  " + "\n  ".join(found))
    print(f"Geldig: {len(db['voorwaarden'])} voorwaarden, elke met een bekende bron.")


def cmd_exporteer(args: argparse.Namespace) -> None:
    db = load_db(args.databank)
    library = to_requirements(db)
    without = len(db["voorwaarden"]) - len(library["requirements"])
    if not library["requirements"]:
        raise SystemExit("Geen voorwaarden met SEAL-niveaus; er is niets om te exporteren.")
    errors = catalog.validate("requirements", library)
    if errors:
        raise SystemExit("Export voldoet niet aan requirements.schema.json:\n  " + "\n  ".join(errors))
    args.uit.write_text(yaml.safe_dump(library, allow_unicode=True, sort_keys=False, width=100),
                        encoding="utf-8")
    print(f"{len(library['requirements'])} voorwaarden geëxporteerd naar {args.uit}; "
          f"{without} zonder SEAL-niveaus niet meegenomen.")


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--databank", type=Path, default=DATABANK, help="default: data/voorwaarden.yaml")
    ap.add_argument("--bronnen", type=Path, default=SOURCES, help="default: data/sources.yaml")
    sub = ap.add_subparsers(dest="commando", required=True)

    p = sub.add_parser("zoek", help="zoek aankondigingen op TenderNed of een andere bron")
    p.add_argument("--bron", choices=list(bronnen.SEARCH_SOURCES), default="tenderned",
                   help="default: tenderned; alleen daarvan kan 'haal' de documenten downloaden")
    p.add_argument("--term", help="exacte zoekterm, of een TenderNed-kenmerk")
    p.add_argument("--cpv", action="append", help="CPV-code met controlecijfer, bv. 72000000-5 (herhaalbaar)")
    p.add_argument("--vanaf", help="publicatiedatum vanaf, JJJJ-MM-DD")
    p.add_argument("--aantal", type=int, default=25)
    p.add_argument("--documenten", action="store_true", help="toon per resultaat het aantal documenten")
    p.set_defaults(run=cmd_zoek)

    p = sub.add_parser("haal", help="download de aanbestedingsdocumenten van een publicatie")
    p.add_argument("publicatie", help="publicatie-id van TenderNed")
    p.add_argument("--nvi", action="store_true", help="ook nota's van inlichtingen")
    p.set_defaults(run=cmd_haal)

    p = sub.add_parser("scan", help="zoek kandidaat-passages in gedownloade of eigen documenten")
    p.add_argument("doel", help="publicatie-id, of pad naar een pdf, docx, xlsx of map")
    p.add_argument("--bron", help="bron-id uit sources.yaml (verplicht bij een pad)")
    p.add_argument("--herkomst", choices=["aanbesteding", "modelvoorwaarde"], default="modelvoorwaarde")
    p.set_defaults(run=cmd_scan)

    p = sub.add_parser("model", help="haal modelvoorwaarden op en zoek bepalingen met een zoekterm")
    p.add_argument("naam", choices=sorted(bronnen.MODELS))
    p.set_defaults(run=cmd_model)

    p = sub.add_parser("keur", help="beoordeel kandidaten en neem ze op in de databank")
    p.add_argument("sleutel", help="publicatie-id, modelnaam of bron-id waarvoor gescand is")
    p.add_argument("--toon", action="store_true", help="toon alleen de kandidaten")
    p.add_argument("--neem", help="neem deze kandidaatnummers op zonder vragen, bv. 2,5,9")
    p.add_argument("--soort", choices=SOORTEN, help="bij --neem")
    p.add_argument("--thema", help="bij --neem (default: eerste gevonden thema)")
    p.add_argument("--levels", help="bij --neem, bv. 3,4")
    p.add_argument("--documentsoort", choices=DOCUMENTSOORTEN,
                   help="bij --neem (default: afgeleid uit de bestandsnaam)")
    p.add_argument("--door", help="naam van de beoordelaar")
    p.set_defaults(run=cmd_keur)

    p = sub.add_parser("lijst", help="doorzoek de databank")
    p.add_argument("--thema")
    p.add_argument("--sov")
    p.add_argument("--herkomst", choices=["aanbesteding", "modelvoorwaarde"])
    p.add_argument("--soort", choices=SOORTEN)
    p.add_argument("--documentsoort", choices=DOCUMENTSOORTEN)
    p.add_argument("--zoek", help="tekst in titel of voorwaarde")
    p.set_defaults(run=cmd_lijst)

    p = sub.add_parser("toon", help="toon één voorwaarde volledig")
    p.add_argument("id")
    p.set_defaults(run=cmd_toon)

    sub.add_parser("valideer", help="controleer schema, ids en bronnen").set_defaults(run=cmd_valideer)

    p = sub.add_parser("exporteer", help="schrijf voorwaarden met SEAL-niveaus weg als eisenbibliotheek")
    p.add_argument("--uit", type=Path, required=True)
    p.set_defaults(run=cmd_exporteer)

    args = ap.parse_args(argv)
    args.run(args)


if __name__ == "__main__":
    main()
