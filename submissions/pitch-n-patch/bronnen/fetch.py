"""Download the source documents listed in manifest.yaml into cache/ and extract plain text.

Documents we may redistribute for certain (manifest: in_repo: true, legal basis in 'licentie') are committed in
documenten/. Everything else is not committed (CONTRIBUTING.md: "link to them; do not copy protected texts"):
this script downloads it to cache/, so every developer can build the same local copy.

    python fetch.py              # download everything that is missing, then extract text
    python fetch.py --check      # only verify hashes of what is in cache/
    python fetch.py --force      # download again, even if present

Only official publisher endpoints are used:
- documents: the publisher's own download URL
- Dutch law: KOOP BWB open-data repository (latest consolidated version via manifest.xml)
- EU law: Publications Office (Cellar) content negotiation, Dutch language version
- web pages: the publisher's page as HTML (pages:), text without scripts and styles

Text extraction uses `pdftotext` (poppler) for PDF and the standard library for xlsx/docx/xml/xhtml.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
DOCS = HERE / "documenten"
CACHE = HERE / "cache"
TEXT = CACHE / "txt"
UA = "onegov3-inkooptafel-fetch/0.1 (+https://github.com/govtechnl/onegov3-inkooptafel)"
BWB = "https://repository.officiele-overheidspublicaties.nl/bwb"
CELLAR = "http://publications.europa.eu/resource/celex"


def get(url: str, headers: dict[str, str] | None = None) -> bytes:
    """Download with curl when available (uses the OS certificate store), else urllib."""
    headers = {"User-Agent": UA, **(headers or {})}
    if shutil.which("curl"):
        cmd = ["curl", "-sSfL", "--max-time", "300"]
        for k, v in headers.items():
            cmd += ["-H", f"{k}: {v}"]
        res = subprocess.run([*cmd, url], capture_output=True)
        if res.returncode != 0:
            raise RuntimeError(res.stderr.decode(errors="replace").strip() or f"curl exit {res.returncode}")
        return res.stdout
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=300) as r:  # noqa: S310 (fixed publisher URLs)
        return r.read()


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def bwb_latest(bwb_id: str) -> tuple[str, bytes]:
    manifest = get(f"{BWB}/{bwb_id}/manifest.xml").decode()
    m = re.search(r'_latestItem="([^"]+)"', manifest)
    if not m:
        raise RuntimeError(f"no _latestItem in manifest for {bwb_id}")
    return m.group(1), get(f"{BWB}/{bwb_id}/{m.group(1)}")


def cellar_nl(celex: str) -> bytes:
    return get(f"{CELLAR}/{celex}", {"Accept": "application/xhtml+xml", "Accept-Language": "nld"})


# ---------- text extraction ----------


def text_pdf(src: Path, dst: Path) -> None:
    if not shutil.which("pdftotext"):
        raise RuntimeError("pdftotext not found (install poppler)")
    subprocess.run(["pdftotext", "-layout", str(src), str(dst)], check=True)


def text_xlsx(src: Path) -> str:
    main_ns = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    ns = {"m": main_ns}
    t = f"{{{main_ns}}}t"
    z = zipfile.ZipFile(src)
    shared: list[str] = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", ns):
            shared.append("".join(x.text or "" for x in si.iter(t)))
    names = [s.get("name") for s in ET.fromstring(z.read("xl/workbook.xml")).find("m:sheets", ns)]
    out: list[str] = []
    for i, name in enumerate(names, 1):
        part = f"xl/worksheets/sheet{i}.xml"
        if part not in z.namelist():
            continue
        out.append(f"### Sheet: {name}")
        for row in ET.fromstring(z.read(part)).iter(f"{{{main_ns}}}row"):
            vals = []
            for c in row.findall("m:c", ns):
                v = c.find("m:v", ns)
                kind = c.get("t")
                if kind == "s" and v is not None:
                    vals.append(shared[int(v.text)])
                elif kind == "inlineStr":
                    vals.append("".join(x.text or "" for x in c.iter(t)))
                elif v is not None:
                    vals.append(v.text or "")
            if any(x.strip() for x in vals):
                out.append(" | ".join(x.replace("\n", " ") for x in vals))
    return "\n".join(out)


def text_docx(src: Path) -> str:
    w = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    root = ET.fromstring(zipfile.ZipFile(src).read("word/document.xml"))
    return "\n".join("".join(t.text or "" for t in p.iter(w + "t")) for p in root.iter(w + "p"))


def text_bwb(src: Path) -> str:
    out: list[str] = []

    def walk(e: ET.Element) -> None:
        if e.tag in ("artikel", "hoofdstuk", "afdeling", "paragraaf"):
            kop = e.find("kop")
            if kop is not None:
                out.append("\n" + " ".join("".join(kop.itertext()).split()))
        elif e.tag in ("al", "li"):
            out.append(" ".join("".join(e.itertext()).split()))
            return
        for c in e:
            if c.tag != "kop":
                walk(c)

    walk(ET.parse(src).getroot())
    return "\n".join(out)


def text_xhtml(src: Path) -> str:
    s = src.read_text(encoding="utf-8", errors="replace")
    s = re.sub(r"(?is)<(script|style).*?</\1>", "", s)
    s = re.sub(r"(?i)<br\s*/?>|</(p|div|tr|h\d|li)>", "\n", s)
    s = html.unescape(re.sub(r"<[^>]+>", "", s))
    return "\n".join(line.strip() for line in s.splitlines() if line.strip())


def json_text(src: Path) -> str:
    """TenderNed-publicatie (JSON): alle tekstvelden, met hun naam."""
    out: list[str] = []

    def walk(v, key: str = "") -> None:
        if isinstance(v, dict):
            for k, x in v.items():
                walk(x, k)
        elif isinstance(v, list):
            for x in v:
                walk(x, key)
        elif isinstance(v, str) and v.strip():
            out.append(f"{key}: {v.strip()}")

    walk(json.loads(src.read_text(encoding="utf-8")))
    return "\n".join(out)


def extract(path: Path) -> None:
    dst = TEXT / (path.stem + ".txt")
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        text_pdf(path, dst)
        return
    if suffix == ".json":
        text = json_text(path)
    else:
        text = {".xlsx": text_xlsx, ".docx": text_docx, ".xml": text_bwb, ".xhtml": text_xhtml, ".html": text_xhtml}[
            suffix
        ](path)
    dst.write_text(text, encoding="utf-8")


# ---------- main ----------


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="only verify hashes of files in cache/")
    ap.add_argument("--force", action="store_true", help="download again even if present")
    args = ap.parse_args()

    manifest = yaml.safe_load((HERE / "manifest.yaml").read_text(encoding="utf-8"))
    CACHE.mkdir(exist_ok=True)
    DOCS.mkdir(exist_ok=True)
    TEXT.mkdir(exist_ok=True)
    problems = 0

    def plek(d: dict) -> Path:
        return (DOCS if d.get("in_repo") else CACHE) / d["file"]

    jobs = []
    manual = []
    for d in manifest.get("documents", []):
        if d.get("manual"):
            manual.append(d)
            if not plek(d).exists():
                continue
        jobs.append((plek(d), d.get("sha256"), lambda d=d: (d["url"], get(d["url"]))))
    for d in manifest.get("laws_nl", []):
        jobs.append((plek(d), None, lambda d=d: bwb_latest(d["bwb_id"])))
    for d in manifest.get("laws_eu", []):
        jobs.append((plek(d), None, lambda d=d: (d["celex"], cellar_nl(d["celex"]))))

    repo_root = HERE.parents[2]
    for rel in manifest.get("repo_files", []):
        src = repo_root / rel
        if not src.exists():
            print(f"MISSING  {rel} (expected in this repository)")
            problems += 1
        elif not args.check:
            dst = TEXT / ("svb-" + src.stem + ".txt")
            text_pdf(src, dst)
            print(f"text     {rel}")

    for path, expected, fetch in jobs:
        name = path.name
        if args.check:
            if not path.exists():
                print(f"MISSING  {name}")
                problems += 1
            elif expected and sha256(path.read_bytes()) != expected:
                print(f"CHANGED  {name}  (the publisher's file differs from the version we read)")
                problems += 1
            else:
                print(f"OK       {name}")
            continue
        if path.exists() and not args.force:
            print(f"cached   {name}")
        else:
            try:
                origin, data = fetch()
            except Exception as e:  # noqa: BLE001 - report and continue with the rest
                print(f"FAILED   {name}: {e}")
                problems += 1
                continue
            path.write_bytes(data)
            status = "ok" if not expected or sha256(data) == expected else "CHANGED"
            if status == "CHANGED":
                problems += 1
            print(f"{status:8} {name}  <- {origin}")
        try:
            extract(path)
        except Exception as e:  # noqa: BLE001
            print(f"  text extraction failed for {name}: {e}")
            problems += 1

    for d in manual:
        if not (CACHE / d["file"]).exists():
            print(f"MANUAL   {d['file']}: publisher blocks automated downloads.")
            print("         Download it in a browser from")
            print(f"         {d.get('page', d['url'])}  and save it as cache/{d['file']}, then run again.")
    print(f"\n{len(jobs)} files, {problems} problem(s). Text in {TEXT.relative_to(HERE)}/")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
