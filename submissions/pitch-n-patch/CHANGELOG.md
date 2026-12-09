# Changelog

Notable changes to the team submission. Format: [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added
- `pilot/ui/`: offline demo page (`index.html`) with the same selection logic in JavaScript (`engine.js`), data generated from the YAML (`build.py` → `data.js`), live delta per answer, print/PDF; a parity test checks that UI and `pilot.py` give identical results.

### Changed
- Team folder renamed to `submissions/pitch-n-patch/`.
- `pilot/`: first pilot on the BAG case (Purmerend). Scope facts with "onbekend" as open questions, a 26-item library (Wet BAG, AVG, Data Act, VNG, GIBIT, IBD PLC, SVB) with source and locator, statutory floor that never drops, GIBIT activation, proportionality amounts, a quality check on the library, 23 tests and example outputs.
- `data/sources.yaml`: `wet-bag`; `bronnen/manifest.yaml`: Wet BAG (BWBR0023466).
- `docs/uitwerking.md`: our reading of challenge 2 (scope, user flow, traceability, proportionality, data model per requirement).
- `bronnen/`: summaries of VNG Handreiking cloud, ECSF 1.2.1, DICTU Toetsingsinstrument, Rijksbrede Handreiking IT-sourcing and Gids Proportionaliteit; a cross-reference table of 25 themes (`kruistabel.md`); purchase dimensions and the structure of the SVB checklists (`dimensies.md`).
- `bronnen/manifest.yaml` and `bronnen/fetch.py`: reproducible download of 23 documents, 9 Dutch laws (BWB open data) and 8 EU acts (Cellar, Dutch), with sha256 to detect silently replaced publisher files; plain-text extraction to `cache/txt/`.
- `data/sources.yaml`: ten sources with `origin: team` (aanbestedingswet, aanbestedingsrichtlijn-2014-24, nis2, cer-richtlijn, uavg, gids-proportionaliteit, pianoo-derde-landen, abro, eurostack-buy-european, vng-position-paper-digitale-autonomie).

### Changed
- `data/sources.yaml`: `dpia-framework` now links to the Model DPIA Rijksdienst (KCBR); `handreiking-exit` gets a note that it was not found online and where exit is covered instead.

### Found
- GIBIT 2025 art. 29 covers exit and switching but not the Data Act art. 25 minimum terms (≤ 2 months notice, ≥ 30 days data retrieval): a requirement cannot simply be marked "covered by GIBIT".
- Cbw and Wwke have been in force since 15 August 2026; the SVB library still labels them "anticiperend".
- vng.nl serves a newer GIBIT 2025 Artikelen (19 March 2026) than copies dated 23 February 2026.
