# Tooling (optional Python starter)

A small, deterministic starter. Use it, extend it, or ignore it and build in any language. The only hard rule is that your decision rules are explicit and testable.

## Install

```bash
cd tooling
python -m venv .venv
source .venv/bin/activate        # Windows: .\.venv\Scripts\Activate.ps1
pip install -e .[dev]
pytest -v
```

## What is in here

| Path | What it does |
|---|---|
| `inkooptafel/catalog.py` | Loads `data/*.yaml` and team files, validates them against `data/schemas/` |
| `inkooptafel/toets.py` | The classificatietoets as code: answers in, profile out (proceskritikaliteit, B, I, V). Highest score wins for B and I; decision rules for V |
| `inkooptafel/advies.py` | Evaluates **your** rules on a profile: combined SEAL minimum per objective and a PvE fragment with a source per requirement |
| `examples/assessment-example.yaml` | A filled-in toets for a fictional process |
| `examples/example-rules.yaml` | Three illustrative rules in the rules format. **Example only, not advice** |
| `inkooptafel/selectie.py` | Step 03: from a SEAL level and a scope to a focused requirement set, with a reason for every requirement left out |
| `examples/example-requirements.yaml`, `examples/scope-example.yaml` | An illustrative requirement library and scope. **Example only, not the DACC library** |
| `inkooptafel/voorwaarden.py`, `inkooptafel/bronnen.py` | The voorwaarden databank: find conditions on digital sovereignty in real tenders (TenderNed) and model conditions (ARBIT, ARVODI, any pdf/docx/xlsx), review them, and export them as a requirement library for `selectie` |
| `inkooptafel/web.py`, `inkooptafel/web.html` | A very simple local web interface on the voorwaarden databank |
| `tests/` | Schema checks, BIV rule tests, an end-to-end example |

## Try it

```bash
# Step 0-4: from answers to a profile
python -m inkooptafel.toets examples/assessment-example.yaml

# The part that does not exist yet: from profile to sovereignty advice and requirements
python -m inkooptafel.advies examples/assessment-example.yaml --rules examples/example-rules.yaml
```

## The voorwaarden databank

`data/voorwaarden.yaml` collects conditions that public bodies actually used. Search terms (`data/zoektermen.yaml`) only propose candidate passages; a person decides what goes in. No language model is involved.

```bash
# Find tenders on TenderNed (exact phrase, or a TenderNed kenmerk such as 569372)
python -m inkooptafel.voorwaarden zoek --term "vendor lock-in" --cpv 72000000-5 --documenten

# Search other sources: ted, boamp (FR), oeffentlichevergabe (DE, last 7 days), bund (DE), vergabeblog (articles).
# These return notices only; download the documents from the buyer's platform and scan them from a path.
python -m inkooptafel.voorwaarden zoek --bron ted --term "digitale soevereiniteit"

# Download the tender documents, find candidate passages, review them
python -m inkooptafel.voorwaarden haal 410389
python -m inkooptafel.voorwaarden scan 410389
python -m inkooptafel.voorwaarden keur 410389 --toon      # list the candidates
python -m inkooptafel.voorwaarden keur 410389             # review one by one
python -m inkooptafel.voorwaarden keur 410389 --neem 2,4 --soort eis --levels 3,4   # or take by number

# Model conditions: ARBIT and ARVODI from the official XML, anything else from a file
python -m inkooptafel.voorwaarden model arbit
python -m inkooptafel.voorwaarden scan path/to/gibit.pdf --bron gibit

# Use the databank
python -m inkooptafel.voorwaarden lijst --thema exit
python -m inkooptafel.voorwaarden toon VW-ARBIT-32-1
python -m inkooptafel.voorwaarden valideer

# Link to Inkooptafel: records with SEAL levels become a requirement library for selectie
python -m inkooptafel.voorwaarden exporteer --uit voorwaarden-eisen.yaml
python -m inkooptafel.selectie examples/scope-example.yaml --library voorwaarden-eisen.yaml
```

The same steps are available in a very simple local web interface (standard library only, listens on this machine only):

```bash
python -m inkooptafel.web      # then open http://127.0.0.1:8765
```

It has four tabs: **Databank** (search, filter, export for Inkooptafel), **Bronnen doorzoeken** (search TenderNed, TED, BOAMP and the German sources; download and scan a TenderNed tender, or scan ARBIT / ARVODI), **Keuren** (review candidates: edit the text, set type, document kind, theme and SEAL levels, include or skip) and **Herleiding zoektermen** (per sovereignty objective SOV-1 to SOV-8 and per factor of the EU framework: which search terms belong to it and in which SVB measures each term occurs).

Good to know:

- Downloads and candidate lists live in `tooling/.cache/` (not in git).
- TenderNed's web service is public but undocumented and may change. Tenders that run on another platform (for example Mercell) have no documents on TenderNed and are reported as such.
- Only pdf gives a page number. Old `.doc` files are skipped.
- Every record has a `documentsoort`: `programma-van-eisen`, `conceptovereenkomst`, `verwerkersovereenkomst`, `leidraad`, `modelvoorwaarden` or `overig`. It is proposed from the file name and the reviewer can overrule it (`lijst --documentsoort conceptovereenkomst` filters on it).
- SEAL levels are set by the reviewer. Records without levels stay in the databank but are not exported.

## Where the toets needs human judgement

The code only decides what the questionnaire decides. Two places need a person:

- **Kern versus Ondersteunend** (proceskritikaliteit) is a judgement of the process owner. Without an `oordeel`, the outcome is `beoordeling-nodig`.
- **"Weet ik niet"** on a V question that could change the level gives `onbekend`: find out, do not guess.
