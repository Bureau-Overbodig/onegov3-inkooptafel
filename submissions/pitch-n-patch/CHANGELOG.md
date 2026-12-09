# Changelog

Notable changes to the team submission. Format: [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added
- Insights from the nine sources fetched on 9 Dec 2026 (GIBIT 2025 articles and explanation, BIO2 v1.3, IBD PLC activation templates and supplier register, VNG position paper and pages, the regulators' paper, EuroStack, PIANOo and NORA). Seven summaries in our own words in `bronnen/` (no source text; the documents themselves stay out of the repository), listed in `bronnen/README.md`.
- `pilot/bibliotheek.yaml`: six items from those sources. `BIO-EXIT` (BIO2 5.20.06: an exit strategy in every contract, from SEAL-1, not for resellers); `AUDIT-01` (BIO2 5.20.04: yearly audit without the "reasonable doubt" threshold of GIBIT art. 28.3, so it stays a requirement when the GIBIT applies); `AUDIT-02` (quarterly audit when the supplier has direct access to a source system or the BSN, from the IBD register); `GIBIT-NORM` (with the GIBIT, name the security standards, because art. 32.1 is empty otherwise); `LOOP-01` (short term when there are few alternatives, VNG); `FUNC-01` (new data-sharing or AI features off by default for SaaS, VNG position paper). New scope question `bronsysteem_toegang` (IBD chain position), answered in the four cases. Tests, `ui/data.js` and the examples updated.
- `pilot2`: the six items are labelled in `soevereiniteit.yaml` and covered by B-EXIT, B-AUDIT, B-AI and B-HEROVERWEGING (`GIBIT-NORM` is security, not sovereignty). The quick scan source now supplies a passage (the VNG page that describes it).

### Fixed
- `pilot2/bouwstenen.yaml` (B-ESCROW) and the GGD golden advice cited GIBIT art. 39 as covering source-code escrow. Art. 39.2 only names data escrow (plus a third-party guarantee and a step-in arrangement), and art. 29.5 excludes handing over source code; the reasons now say so and the building block notes that it supplements the GIBIT. Same correction as for pilot 1.

### Fixed
- `pilot/bibliotheek.yaml`: GIBIT-39 and AUT-02 claimed that GIBIT 2025 art. 39 covers source-code escrow. Art. 39.2 names data escrow, a guarantee by a third party and a tripartite step-in arrangement; art. 29.5 excludes handing over source code on exit. Text and explanation corrected; `ui/data.js` and the BAG example regenerated.

### Added
- `presentatie/index.html`: a short deck (10 slides) to set the context before the demo: the problem, the goal, how the tool works (using the generated pilot 2 diagrams), how to use it, the demo cases and the limits. Plain HTML, keyboard navigation, prints one slide per page.
- Pilot 2 processes all 47 sources: `pilot2/bronnen.yaml` records per source how it is used (passages, rules, via another source, case, or not usable with the reason), enforced by `tests/test_bronnen.py`. `pilot2/aanvullingen/` adds 115 passages from sources pilot 1 did not have (ECSF SOV-1 to SOV-8, CADA proposal, CRA, Woo, AI Act, GEMMA S1-S4, VNG EMVI1-5, BIO2, NORA, DORA art. 30 as reference, rijksbreed cloudbeleid, Model DPIA, EuroStack, toezichthouders, VNG position paper), each labelled and covered by a building block or excluded with a reason. Three new building blocks: SBOM, support period for security updates, no remote shutdown. SEAL levels show the indicative SVB profile and GEMMA level. The UI lists the register under "Hoe werkt het?".
- `bronnen/documenten/`: the 32 source documents we may certainly redistribute are now in the repository (Dutch and EU law, CADA proposal, ECSF, IBD documents under CC BY-NC-SA 4.0, Rijksoverheid documents without a copyright reservation under Auteurswet art. 15b, the HenT notice). `manifest.yaml` records `in_repo` and the legal basis per file; `fetch.py` downloads only the rest (VNG, BIO2, Gids Proportionaliteit, EuroStack, NORA, PIANOo, toezichthouders) to `cache/`.
- `bronnen/fetch.py` also fetches web pages and TenderNed notices (`kind: page`); the manifest now lists the Model DPIA Rijksdienst, the PIANOo pages (derde landen, ICT), the VNG pages on the quickscan and the DACC maturity model, the NORA architecture principles and the HenT notice. The quickscan and the DACC model themselves need a sign-up or login and are not fetched.
- `pilot2/ui/diagrammen/`: three diagrams generated from the model (counts and the worked example stay current): how we derived the questions, how answers lead to advice, and one decision table worked out (exit plan, BAG case). Shown in the README and in the UI under "Hoe werkt het?"; a test checks they are up to date.
- `pilot2/ui/`: guided UI for pilot 2 (offline, double-click). One question at a time with where to find the answer, why it is asked, what it decides and the effect of the answer; proposals from a case with the sentence they rest on. Advice per tender document with, per text: why, which answers decided it, the full decision table, and source passages (reviewed or not). Every label opens an explanation. `engine.js` mirrors `advies.py`; a test compares both on the golden cases and 400 random answer sets.
- `pilot2/`: a new pilot that starts from the advice instead of the sources. 35 sovereignty building blocks (each with variants, form, draft text and a decision table) and 16 questions derived from them; only sovereignty (V1–V5), no general security or privacy. A question-by-question CLI asks only what still changes the outcome. `tests/test_doel.py` tests the goal: answers only, complete against every sovereignty passage in the pilot 1 library, decided for every combination of answers, every question necessary, golden advice matched, origin never a requirement. Provisional golden advice for four cases plus the "cloud office suite" variant, written by Claude with its reasoning; to be reviewed by a buyer.
- The new scope questions are integrated in the engine and UI: VNG candidates follow the BBN answer (VNG matrix) when known and fall back to the SEAL mapping otherwise; the BBN question lists those VNG requirements as its origin; parity tests cover the new facts; all four cases answer the new questions (mostly "onbekend", with a reason).
- Seven new scope questions from the source analysis (`kritieke_entiteit`, `gerubriceerd`, `jurisdictie_keten`, `vervangbaarheid`, `portabiliteit`, `vertrouwelijkheid` (BBN), `verbonden_apparaten`) with 13 library items that depend on them (LOC-01, KEY-01, ABRO-01/02, JUR-01/02, KRIT-01, BBN-01, PERS-01/02, AUT-01/02, APP-01), all read against the source text. Origin-sensitive items are functional requirements, award criteria or points of attention, never a knock-out on origin.
- `pilot/tests/test_bronregels.py`: the four worked examples of `bronnen/regels-informatie-naar-eis.md` as tests (sleutelbeheer "bij voorkeur" is award criterium not requirement; EU staff becomes a functional requirement plus criterion; ABRO only when classified; EER location stays a requirement even with GIBIT).
- `bronnen/soevereiniteitsrelevantie.md`: per source which information matters for sovereignty (five questions V1–V5), what can be skipped, information type and binding force for a municipality; flags that Data Act art. 32, GIBIT art. 30 and CADA art. 30 were missing from the cross-reference table.
- `bronnen/regels-informatie-naar-eis.md`: proposed rules (eight gates) for deciding whether a source passage becomes a requirement, wish, award criterion, contract clause or nothing in a specific tender; the origin ladder for sensitive requirements; rules per sovereignty theme; six missing scope facts; four worked examples; open legal questions.
- Candidate requirements from all sources: VNG bijlage 10 (46), SVB measures (109), DICTU (15), IBD Contracteisen PLC (29) and laws (Data Act art. 32, AVG art. 44, Cbw, Archiefwet). Marked `kandidaat`/not verified; shown per theme below the reviewed core.
- `bronnen.yaml`: role of every source in `data/sources.yaml`; "Bronnen van dit advies" in CLI and UI; `pilot.py --bronnen` overview. Quality check fails when a source has no role.
- Advice is organised by tender document: before publication, selection, Programme of Requirements, award criteria, contract (incl. which GIBIT articles to apply), and justification for the file. Each requirement has an `onderdeel` (pve/overeenkomst) in the library; `indeling()` in both `pilot.py` and `engine.js`, covered by the parity test. Copy-as-text in the UI.
- Guided UI: start (case and SEAL level) → one question at a time, grouped by sovereignty theme, with the effect of each answer, skipping questions that no longer matter, and confirmation of answers taken from a case → advice with "your answers" and edit links. Themes are defined in `feiten.yaml`.
- Every scope question is traceable to sources: `pilot.herkomst()` derives which requirements and rules depend on it; questions without a source fail the quality check; `--vragen` prints the question list with provenance (`voorbeelden/vragenlijst.md`); the UI shows it under each question.
- `pilot/ui/`: offline demo page (`index.html`) with the same selection logic in JavaScript (`engine.js`), data generated from the YAML (`build.py` → `data.js`), live delta per answer, print/PDF; a parity test checks that UI and `pilot.py` give identical results.

- Three more cases from `cases/` (GGD forensic, reseller standard software, HenT hosting) and an empty-scope option in the UI.
- New scope questions: role of the supplier (reseller), special categories of personal data, supplier admin access, framework agreement; `wettelijke_registratie` is now multiple choice.
- New library items: WET-AVG-03 (DPIA, AVG art. 35/28), RES-01 (reseller: requirements belong with the producer), VNG-S04 (supplier access), SVB-O2 (PAM); continuity items now only apply to services.
- Case validation (`controleer_casus`) and property-based tests over all cases.

### Fixed
- UI relevance ignored requirements that are only a wish at the chosen SEAL level.

### Changed
- `vertrouwelijkheid` renamed to `bbn` (it is the highest of B, I and V, not confidentiality alone).
- `kritieke_entiteit` asks about the process, not the organisation (every municipality is an essential entity under the Cbw); `jurisdictie_keten` is answered from the market scan, as the supplier is not known before the tender.
- Proportionality: turnover cap for framework agreements follows Aw 2.90 lid 5 c/d.
- Team folder renamed to `submissions/pitch-n-patch/`.
- `pilot/`: first pilot on the BAG case (Purmerend). Scope facts with "onbekend" as open questions, a 26-item library (Wet BAG, AVG, Data Act, VNG, GIBIT, IBD PLC, SVB) with source and locator, statutory floor that never drops, GIBIT activation, proportionality amounts, a quality check on the library, 23 tests and example outputs.
- `data/sources.yaml`: `wet-bag`; `bronnen/manifest.yaml`: Wet BAG (BWBR0023466).
- `docs/uitwerking.md`: our reading of challenge 2 (scope, user flow, traceability, proportionality, data model per requirement).
- `bronnen/`: summaries of VNG Handreiking cloud, ECSF 1.2.1, DICTU Toetsingsinstrument, Rijksbrede Handreiking IT-sourcing and Gids Proportionaliteit; a cross-reference table of 25 themes (`kruistabel.md`); purchase dimensions and the structure of the SVB checklists (`dimensies.md`).
- `bronnen/manifest.yaml` and `bronnen/fetch.py`: reproducible download of 23 documents, 9 Dutch laws (BWB open data) and 8 EU acts (Cellar, Dutch), with sha256 to detect silently replaced publisher files; plain-text extraction to `cache/txt/`.
- `data/sources.yaml`: ten sources with `origin: team` (aanbestedingswet, aanbestedingsrichtlijn-2014-24, nis2, cer-richtlijn, uavg, gids-proportionaliteit, pianoo-derde-landen, abro, eurostack-buy-european, vng-position-paper-digitale-autonomie).

- `data/sources.yaml`: `dpia-framework` now links to the Model DPIA Rijksdienst (KCBR); `handreiking-exit` gets a note that it was not found online and where exit is covered instead.

### Found
- The IBD document "Contracteisen PLC" cites Cbw "art. 21 lid 2 sub d" and "art. 23" for the notification duty; the Cbw text in force since 2026-08-15 has the supply-chain measure in art. 21 lid 3 onder d and the notification duty in art. 25 (art. 23 is about exemption from the duty of care).
- GIBIT 2025 art. 29 covers exit and switching but not the Data Act art. 25 minimum terms (≤ 2 months notice, ≥ 30 days data retrieval): a requirement cannot simply be marked "covered by GIBIT".
- Cbw and Wwke have been in force since 15 August 2026; the SVB library still labels them "anticiperend".
- vng.nl serves a newer GIBIT 2025 Artikelen (19 March 2026) than copies dated 23 February 2026.

