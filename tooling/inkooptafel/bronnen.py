"""Public sources behind the voorwaarden databank, and text extraction from their documents.

- TenderNed: the public JSON web service (no login) for announcements and tender documents.
  It is undocumented and may change without notice, so every call goes through one small client.
- TED, BOAMP (France), the Bekanntmachungsservice and service.bund.de (Germany): search only.
  Their tender documents sit on the buyers' own platforms; download them by hand and use
  `scan <path>`. Vergabeblog is a German procurement blog: background reading, not tenders.
- BWB: the official XML of central government model conditions (ARBIT, ARVODI), split per clause.
- Text extraction from pdf and docx, and the search for passages that contain a search term.

Downloaded files are untrusted: they are only read as data (pypdf, zipfile), never executed.
"""

from __future__ import annotations

import csv
import datetime as dt
import html
import io
import json
import re
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

TENDERNED_API = "https://www.tenderned.nl/papi/tenderned-rs-tns/v2"
TENDERNED_SITE = "https://www.tenderned.nl"
USER_AGENT = "inkooptafel-voorwaarden/0.1"
PAUSE_SECONDS = 1.0  # rate limits are unknown, so stay slow
MAX_FILE_BYTES = 100 * 1024 * 1024
DOCUMENT_TYPES = {".pdf", ".docx", ".xlsx"}

BWB_REPO = "https://repository.officiele-overheidspublicaties.nl/bwb"
MODELS = {
    "arbit": {
        "source": "arbit",
        "document": "ARBIT-2022",
        "xml": f"{BWB_REPO}/BWBR0047124/2022-09-10_0/xml/BWBR0047124_2022-09-10_0.xml",
        "url": "https://wetten.overheid.nl/BWBR0047124/2022-09-10",
        "datum": "2022-09-10",
    },
    "arvodi": {
        "source": "arvodi",
        "document": "ARVODI-2025",
        "xml": f"{BWB_REPO}/BWBR0050901/2025-03-29_0/xml/BWBR0050901_2025-03-29_0.xml",
        "url": "https://wetten.overheid.nl/BWBR0050901/2025-03-29",
        "datum": "2025-03-29",
    },
}

_last_request = 0.0


def fetch(url: str, body: dict | None = None) -> bytes:
    """GET a URL (or POST a JSON body), at most one request per PAUSE_SECONDS."""
    global _last_request
    wait = PAUSE_SECONDS - (time.monotonic() - _last_request)
    if wait > 0:
        time.sleep(wait)
    headers = {"User-Agent": USER_AGENT, "Accept": "*/*"}
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(url, data=data, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            return response.read(MAX_FILE_BYTES + 1)
    finally:
        _last_request = time.monotonic()


# --- TenderNed ---------------------------------------------------------------------------


def tn_page_url(publicatie_id: str | int) -> str:
    return f"{TENDERNED_SITE}/aankondigingen/overzicht/{publicatie_id}"


def tn_search(term: str | None = None, cpv: list[str] | None = None, vanaf: str | None = None,
              size: int = 25, page: int = 0) -> dict:
    """Search announcements. A term is searched as an exact phrase (a TenderNed kenmerk, all digits,
    as is); CPV codes need their check digit."""
    params: list[tuple[str, str]] = [("page", str(page)), ("size", str(min(size, 100)))]
    if term:
        params.append(("search", term if '"' in term or term.isdigit() else f'"{term}"'))
    params += [("cpvCodes", code) for code in cpv or []]
    if vanaf:
        params.append(("publicatieDatumVanaf", vanaf))
    return json.loads(fetch(f"{TENDERNED_API}/publicaties?{urllib.parse.urlencode(params)}"))


def tn_detail(publicatie_id: str | int) -> dict:
    return json.loads(fetch(f"{TENDERNED_API}/publicaties/{publicatie_id}"))


def tn_documents(publicatie_id: str | int) -> list[dict]:
    return json.loads(fetch(f"{TENDERNED_API}/publicaties/{publicatie_id}/documenten")).get("documenten", [])


def tn_download(document: dict) -> bytes:
    return fetch(TENDERNED_SITE + document["links"]["download"]["href"])


# --- Search across sources ---------------------------------------------------------------
#
# Every search returns {"totaal": int | None, "resultaten": [row]}, with a row made of
# id, datum, type, opdrachtgever, naam and url.

TED_API = "https://api.ted.europa.eu/v3/notices/search"
BOAMP_API = "https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records"
DE_EXPORT = "https://oeffentlichevergabe.de/api/notice-exports"
DE_NOTICE = "https://oeffentlichevergabe.de/ui/de/search/details?noticeId="
DE_MAX_DAYS = 7  # one export file per publication day
BUND_SITE = "https://service.bund.de"
VERGABEBLOG = "https://www.vergabeblog.de/"

SEARCH_SOURCES = {
    "tenderned": "TenderNed (Nederland)",
    "ted": "TED (Europese Unie)",
    "boamp": "BOAMP (Frankrijk)",
    "oeffentlichevergabe": "Bekanntmachungsservice (Duitsland)",
    "bund": "service.bund.de (Duitsland)",
    "vergabeblog": "Vergabeblog (Duitsland, artikelen)",
}


def _row(id_: object, datum: str, type_: str, opdrachtgever: str, naam: str, url: str) -> dict:
    return {"id": str(id_), "datum": datum or "", "type": type_ or "", "opdrachtgever": opdrachtgever or "",
            "naam": " ".join((naam or "").split()), "url": url}


def _search_tenderned(term, cpv, vanaf, size) -> dict:
    result = tn_search(term, cpv, vanaf, size=size)
    rows = [_row(i["publicatieId"], i["publicatieDatum"], i["typePublicatie"]["omschrijving"],
                 i["opdrachtgeverNaam"], i["aanbestedingNaam"], tn_page_url(i["publicatieId"]))
            for i in result["content"]]
    return {"totaal": result["totalElements"], "resultaten": rows}


def _cpv_digits(code: str) -> str:
    return re.sub(r"\D", "", code.split("-")[0])


def _language(value: object, prefer: tuple[str, ...] = ("nld", "eng")) -> str:
    """TED gives texts per language; take Dutch, then English, then whatever is there."""
    if isinstance(value, dict):
        value = next((value[k] for k in prefer if value.get(k)), None) or next(iter(value.values()), "")
    if isinstance(value, list):
        value = ", ".join(dict.fromkeys(str(v) for v in value))
    return str(value or "")


def ted_query(term: str | None, cpv: list[str] | None, vanaf: str | None) -> str:
    parts = []
    if term:
        parts.append('FT ~ "{}"'.format(term.replace('"', " ").strip()))
    if cpv:
        parts.append("classification-cpv IN ({})".format(" ".join(_cpv_digits(c) for c in cpv)))
    if vanaf:
        parts.append("publication-date >= " + vanaf.replace("-", ""))
    return " AND ".join(parts) + " SORT BY publication-date DESC"


def _search_ted(term, cpv, vanaf, size) -> dict:
    fields = ["publication-number", "notice-title", "buyer-name", "publication-date", "notice-type"]
    body = {"query": ted_query(term, cpv, vanaf), "fields": fields, "limit": min(size, 100)}
    result = json.loads(fetch(TED_API, body))
    rows = [_row(n["publication-number"], str(n.get("publication-date", ""))[:10], n.get("notice-type", ""),
                 _language(n.get("buyer-name")), _language(n.get("notice-title")),
                 f"https://ted.europa.eu/nl/notice/-/detail/{n['publication-number']}")
            for n in result.get("notices", [])]
    return {"totaal": result.get("totalNoticeCount"), "resultaten": rows}


def _search_boamp(term, cpv, vanaf, size) -> dict:
    where = ['search("{}")'.format(term.replace('"', " ").strip())]
    if vanaf:
        where.append(f"dateparution >= date'{dt.date.fromisoformat(vanaf).isoformat()}'")
    params = {"where": " and ".join(where), "order_by": "dateparution desc", "limit": str(min(size, 100)),
              "select": "idweb,objet,nomacheteur,dateparution,nature_libelle,url_avis"}
    result = json.loads(fetch(f"{BOAMP_API}?{urllib.parse.urlencode(params)}"))
    rows = [_row(r["idweb"], r.get("dateparution"), r.get("nature_libelle"), r.get("nomacheteur"),
                 r.get("objet"), r.get("url_avis") or f"https://www.boamp.fr/pages/avis/?q=idweb:{r['idweb']}")
            for r in result.get("results", [])]
    return {"totaal": result.get("total_count"), "resultaten": rows}


def de_export_rows(data: bytes, term: str | None, cpv: list[str] | None) -> list[dict]:
    """Notices in one daily export (a zip of csv files) whose title or description holds the term and
    whose main CPV code falls under one of the given codes."""
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        def table(name: str) -> list[dict]:
            with archive.open(name) as handle:
                return list(csv.DictReader(io.TextIOWrapper(handle, "utf-8-sig")))

        notices = {n["noticeIdentifier"]: n for n in table("notice.csv")}
        buyers: dict[str, str] = {}
        for org in table("organisation.csv"):
            if org["organisationRole"] == "buyer":
                buyers.setdefault(org["noticeIdentifier"], org["organisationName"])
        codes: dict[str, set[str]] = {}
        for c in table("classification.csv"):
            codes.setdefault(c["noticeIdentifier"], set()).add(c["mainClassificationCode"])
        purposes = table("purpose.csv")
    prefixes = [_cpv_digits(c).rstrip("0") for c in cpv or []]
    needle = (term or "").lower()
    rows, seen = [], set()
    for p in purposes:
        nid = p["noticeIdentifier"]
        if nid in seen or nid not in notices:
            continue
        if needle and needle not in f"{p['title']} {p['description']}".lower():
            continue
        if prefixes and not any(code.startswith(pre) for code in codes.get(nid, ()) for pre in prefixes):
            continue
        seen.add(nid)
        rows.append(_row(nid, notices[nid]["publicationDate"][:10], notices[nid]["noticeType"],
                         buyers.get(nid, ""), p["title"], DE_NOTICE + nid))
    return rows


def _search_de(term, cpv, vanaf, size) -> dict:
    """The service has no keyword search, only one export per day: read up to DE_MAX_DAYS of them."""
    yesterday = dt.date.today() - dt.timedelta(days=1)
    first = dt.date.fromisoformat(vanaf) if vanaf else yesterday - dt.timedelta(days=DE_MAX_DAYS - 1)
    rows: list[dict] = []
    day = min(first + dt.timedelta(days=DE_MAX_DAYS - 1), yesterday)
    while day >= first:
        url = f"{DE_EXPORT}?{urllib.parse.urlencode({'pubDay': day.isoformat(), 'format': 'csv.zip'})}"
        rows += de_export_rows(fetch(url), term, cpv)
        day -= dt.timedelta(days=1)
    return {"totaal": len(rows), "resultaten": rows[:size]}


def _plain(fragment: str) -> str:
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", fragment)).split())


def bund_rows(page: str) -> list[dict]:
    rows = []
    for item in page.split('class="results-list__item"')[1:]:
        link = re.search(r'results-list__title">\s*<a href="([^"]+)"[^>]*>(.*?)</a>', item, re.S)
        if not link:
            continue
        href = html.unescape(link.group(1))
        buyer = re.search(r'results-list__meta--provider">(.*?)</p>', item, re.S)
        deadline = re.search(r'results-list__deadline">(.*?)</span>\s*</div>', item, re.S)
        uid = re.search(r"tenderUid(?:%5D|\])=(\d+)", href)
        rows.append(_row(uid.group(1) if uid else href, "", _plain(deadline.group(1)) if deadline else "",
                         _plain(buyer.group(1)) if buyer else "", _plain(link.group(2)),
                         urllib.parse.urljoin(BUND_SITE, href)))
    return rows


def _search_bund(term, cpv, vanaf, size) -> dict:
    url = f"{BUND_SITE}/ausschreibungen?{urllib.parse.urlencode({'tx_solr[q]': term})}"
    rows = bund_rows(fetch(url).decode("utf-8", "replace"))
    return {"totaal": None, "resultaten": rows[:size]}


def rss_rows(xml: bytes) -> list[dict]:
    rows = []
    for item in ET.fromstring(xml).iter("item"):
        link = item.findtext("link") or ""
        match = re.search(r"/(\d{4}-\d{2}-\d{2})/", link)
        date = match.group(1) if match else ""
        rows.append(_row(link, date, "artikel", "", item.findtext("title") or "", link))
    return rows


def _search_vergabeblog(term, cpv, vanaf, size) -> dict:
    rows = rss_rows(fetch(f"{VERGABEBLOG}?{urllib.parse.urlencode({'s': term, 'feed': 'rss2'})}"))
    return {"totaal": None, "resultaten": [r for r in rows if not vanaf or r["datum"] >= vanaf][:size]}


_SEARCHERS = {"tenderned": _search_tenderned, "ted": _search_ted, "boamp": _search_boamp,
              "oeffentlichevergabe": _search_de, "bund": _search_bund, "vergabeblog": _search_vergabeblog}
TERM_REQUIRED = {"boamp", "bund", "vergabeblog"}  # these have no CPV filter


def search(bron: str, term: str | None = None, cpv: list[str] | None = None, vanaf: str | None = None,
           size: int = 25) -> dict:
    """Search one source. Raises ValueError on input the source cannot use."""
    if bron not in _SEARCHERS:
        raise ValueError(f"Onbekende bron: {bron}.")
    if bron in TERM_REQUIRED and not term:
        raise ValueError(f"{SEARCH_SOURCES[bron]} zoekt alleen op een zoekterm, niet op CPV-code.")
    if not term and not cpv:
        raise ValueError("Geef een zoekterm of een CPV-code op.")
    if vanaf:
        try:
            dt.date.fromisoformat(vanaf)
        except ValueError:
            raise ValueError("Datum moet JJJJ-MM-DD zijn.") from None
    return _SEARCHERS[bron](term, cpv, vanaf, size)


def safe_name(name: str) -> str:
    """A file name without directories or odd characters (names come from an outside source)."""
    name = Path(name.replace("\\", "/")).name
    return re.sub(r"[^\w.()+\- ]", "_", name).strip(" .") or "document"


def unpack_zip(data: bytes, dest: Path) -> tuple[list[Path], list[str]]:
    """Write the supported documents of a zip flat into dest. Returns (written, skipped names)."""
    written, skipped = [], []
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        for info in archive.infolist():
            if info.is_dir():
                continue
            name = safe_name(info.filename)
            if Path(name).suffix.lower() not in DOCUMENT_TYPES or info.file_size > MAX_FILE_BYTES:
                skipped.append(info.filename)
                continue
            target = dest / name
            target.write_bytes(archive.read(info))
            written.append(target)
    return written, skipped


# --- BWB model conditions ----------------------------------------------------------------


def _text(element: ET.Element, skip: ET.Element | None = None) -> str:
    parts: list[str] = []

    def walk(node: ET.Element) -> None:
        if node is skip or node.tag == "meta-data":
            return
        if node.text:
            parts.append(node.text)
        for child in node:
            walk(child)
            if child.tail:
                parts.append(child.tail)

    walk(element)
    return " ".join("".join(parts).split())


def parse_bwb(xml: bytes) -> list[dict]:
    """Split BWB model conditions into clauses: [{'artikel': '32.1', 'title': ..., 'text': ...}]."""
    clauses = []
    for divisie in ET.fromstring(xml).iter("divisie"):
        kop = divisie.find("kop")
        if kop is None or (kop.findtext("label") or "").strip() != "Artikel":
            continue
        nummer = (kop.findtext("nr") or "").strip()
        titel = " ".join((kop.findtext("titel") or "").split())
        leden = [li for lijst in divisie.findall("lijst") for li in lijst.findall("li")]
        if not leden:
            body = " ".join(_text(al) for al in divisie.findall("al"))
            if body:
                clauses.append({"artikel": nummer, "title": titel, "text": body})
            continue
        for li in leden:
            marker = li.find("li.nr")
            lid = (marker.text or "").strip(" .") if marker is not None else ""
            artikel = lid if lid.startswith(nummer + ".") else f"{nummer}.{lid}" if lid else nummer
            text = _text(li, skip=marker)
            if text:
                clauses.append({"artikel": artikel, "title": titel, "text": text})
    return clauses


# --- Text extraction ---------------------------------------------------------------------

_W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
_S = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def _zip_xml(path: Path, member: str) -> ET.Element:
    with zipfile.ZipFile(path) as archive:
        info = archive.getinfo(member)
        if info.file_size > MAX_FILE_BYTES:
            raise ValueError(f"{member} is too large")
        return ET.fromstring(archive.read(info))


def extract_pages(path: Path) -> list[tuple[int | None, str]]:
    """Return [(page number or None, text)] for a pdf, docx or xlsx file.

    Only pdf gives page numbers. Of an xlsx every text cell is one paragraph (requirement lists
    are often spreadsheets); sheet and row are not kept.
    """
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        from pypdf import PdfReader  # imported here so the rest works without pypdf

        return [(n, page.extract_text() or "") for n, page in enumerate(PdfReader(str(path)).pages, start=1)]
    if suffix == ".docx":
        root = _zip_xml(path, "word/document.xml")
        paragraphs = ["".join(t.text or "" for t in p.iter(f"{_W}t")) for p in root.iter(f"{_W}p")]
        return [(None, "\n\n".join(p for p in paragraphs if p.strip()))]
    if suffix == ".xlsx":
        root = _zip_xml(path, "xl/sharedStrings.xml")
        cells = [" ".join("".join(t.text or "" for t in si.iter(f"{_S}t")).split())
                 for si in root.iter(f"{_S}si")]
        return [(None, "\n\n".join(c for c in cells if c))]
    raise ValueError(f"unsupported file type: {path.suffix}")


# --- Finding passages --------------------------------------------------------------------


def term_pattern(term: str) -> re.Pattern:
    """Spaces and hyphens are interchangeable; a term in capitals is a case-sensitive whole word."""
    body = r"[\s\-‐‑]*".join(re.escape(part) for part in re.split(r"[\s\-]+", term) if part)
    if term.isupper():
        return re.compile(rf"(?<!\w){body}(?!\w)")
    return re.compile(rf"(?<!\w){body}", re.IGNORECASE)


def compile_themes(themes: list[dict]) -> list[tuple[dict, str, re.Pattern]]:
    return [(theme, entry["term"], term_pattern(entry["term"]))
            for theme in themes for entry in theme["termen"]]


def _hits(text: str, compiled: list[tuple[dict, str, re.Pattern]]) -> list[tuple[int, int, dict, str]]:
    found = [(m.start(), m.end(), theme, term)
             for theme, term, pattern in compiled for m in pattern.finditer(text)]
    return sorted(found, key=lambda hit: hit[:2])


def _summary(hits: list[tuple[int, int, dict, str]]) -> dict:
    termen, themas, sov = [], [], []
    for _, _, theme, term in hits:
        if term not in termen:
            termen.append(term)
        if theme["id"] not in themas:
            themas.append(theme["id"])
        sov += [s for s in theme["sov"] if s not in sov]
    return {"termen": termen, "themas": themas, "sov": sorted(sov)}


def match_text(text: str, compiled: list[tuple[dict, str, re.Pattern]]) -> dict | None:
    """Which terms and themes occur in a text taken as a whole (used for model clauses)."""
    hits = _hits(text, compiled)
    return _summary(hits) if hits else None


def _span(text: str, start: int, end: int, before: int = 400, after: int = 700) -> tuple[int, int]:
    """The paragraph around a hit, or a window cut at sentence ends when the paragraph is long."""
    breaks = [m.end() for m in re.finditer(r"\n\s*\n", text[:start])]
    a = breaks[-1] if breaks else 0
    nxt = re.search(r"\n\s*\n", text[end:])
    b = end + nxt.start() if nxt else len(text)
    if b - a <= before + after:
        return a, b
    if start - a > before:
        a = start - before
        # Prefer a real sentence start; in a pdf a newline is often just a line wrap.
        first = (re.search(r"[.!?]\s+(?=[A-Z0-9(\u2022\u25a1])", text[a:start])
                 or re.search(r"\n", text[a:start]))
        a += first.end() if first else 0
    if b - end > after:
        b = end + after
        stops = list(re.finditer(r"[.!?](?=\s)", text[end:b]))
        b = end + stops[-1].end() if stops else b
    return a, b


def find_passages(pages: list[tuple[int | None, str]],
                  compiled: list[tuple[dict, str, re.Pattern]]) -> list[dict]:
    """Passages that contain at least one search term: [{'pagina', 'text', 'termen', 'themas', 'sov'}]."""
    passages = []
    for pagina, text in pages:
        groups: list[tuple[int, int, list]] = []
        for hit in _hits(text, compiled):
            a, b = _span(text, hit[0], hit[1])
            if groups and a <= groups[-1][1]:
                last = groups[-1]
                groups[-1] = (last[0], max(last[1], b), last[2] + [hit])
            else:
                groups.append((a, b, [hit]))
        for a, b, hits in groups:
            passage = {"pagina": pagina, "text": " ".join(text[a:b].split()), **_summary(hits)}
            if passage["text"]:
                passages.append(passage)
    return passages
