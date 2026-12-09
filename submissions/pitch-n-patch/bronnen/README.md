# Bronnen voor challenge 2: gedestilleerd

Samenvattingen van de belangrijkste openbare bronnen voor de eisenbibliotheek, opgesteld op 9 dec 2026 ter voorbereiding. Ze zijn in eigen woorden geschreven, met citaatverwijzingen (hoofdstuk, eis-id, voorschrift).

> **Status.** Dit is een samenvatting en geen juridisch advies. Wetsartikelen komen uit secundaire bronnen (de Gids en PIANOo) en moeten nog tegen wetten.overheid.nl of EUR-Lex worden gecontroleerd. Eigen inschattingen en koppelingen staan er steeds als zodanig bij.

## Overzicht

| Bestand | Bron | Gelezen | Waarvoor bruikbaar |
|---|---|---|---|
| [`vng-handreiking-cloud.md`](vng-handreiking-cloud.md) | VNG, *Eisen aan gemeentelijke Cloudvoorzieningen* (juli 2026) | Volledig | ⭐ **Startbibliotheek** met 59 genummerde eisen (G/S/P), elk met bewijs; **selectieregels** per BBN × SaaS/PaaS; EMVI-criteria |
| [`ecsf.md`](ecsf.md) | EU Cloud Sovereignty Framework 1.2.1 (okt 2025) | Volledig | De SEAL-schaal, de 8 SOV-doelen met beoordelingsfactoren, het model minimum plus gewogen score |
| [`dictu-toetsingsinstrument.md`](dictu-toetsingsinstrument.md) | DICTU, *Toetsingsinstrument Soevereiniteit Clouddiensten* (jan 2026) | Volledig | 15 criteria met een schaal van 1 tot 5: bruikbaar als gunningscriteria; concreet over sleutels, residency en personeel |
| [`rijksbrede-handreiking-it-sourcing.md`](rijksbrede-handreiking-it-sourcing.md) | BZK, *Rijksbrede Handreiking IT-sourcing* v1.0 (okt 2025) | Volledig | Randvoorwaarden en principes (wanneer-regels, zoals C-3.5); de juiste lezing van de SVB-verwijzingen; een vragenlijst als bron voor scope-feiten |
| [`gids-proportionaliteit.md`](gids-proportionaliteit.md) | *Gids Proportionaliteit*, 3e herziening (2022), met Aw 2012 art. 1.5, 1.10 en 2.90 | Gericht | ⭐ **Proportionaliteitsregels** voor de tool (omzet ≤ 3×, referentie ≤ 60%, "of gelijkwaardig", pas toe of leg uit) |
| [`soevereiniteitsrelevantie.md`](soevereiniteitsrelevantie.md) | Eigen analyse van **alle** bronnen | Gericht | ⭐ Per bron: wat telt voor soevereiniteit (vijf vragen V1–V5), wat je kunt overslaan, soort informatie en bindende kracht voor een gemeente |
| [`regels-informatie-naar-eis.md`](regels-informatie-naar-eis.md) | Eigen voorstel | — | ⭐ Acht toetsvragen om van een passage uit een bron tot een eis, wens, criterium of niets te komen, de herkomstladder, regels per thema en zes ontbrekende scope-feiten |
| [`kruistabel.md`](kruistabel.md) | Eigen koppeling | — | ⭐ 25 thema's naast elkaar over alle bronnen heen, met een inschatting van de scope per thema |
| [`gibit-2025.md`](gibit-2025.md) | VNG, *GIBIT 2025*: artikelen en toelichting per artikel (feb 2026) | Gericht | ⭐ Wat de GIBIT voor soevereiniteit wel en niet regelt (niets over jurisdictie; art. 39 is data-escrow, geen broncode; auditrecht met drempel; normen alleen als je ze kiest) |
| [`bio2.md`](bio2.md) | BZK, *BIO2* v1.3 (jan 2026), alleen de overheidsmaatregelen | Gericht | Exitstrategie in elk contract (5.20.06), eigen auditmogelijkheid (5.20.04), keten (5.21), beëindiging (5.23) |
| [`ibd-plc-templates-en-register.md`](ibd-plc-templates-en-register.md) | IBD, *GIBIT-activeringstemplates* en *Register leveranciersclassificatie* PLC v1.0 (sep 2026) | Volledig | GIBIT-rechten activeren (brief A tot D); drie dimensies en borgingsniveau 1 tot 3; ketenpositie als scope-vraag |
| [`vng-digitale-autonomie.md`](vng-digitale-autonomie.md) | VNG, position paper *Digitale autonomie* (okt 2025) en twee webpagina's (2026) | Volledig | De hoster achter de SaaS als urgente afhankelijkheid; korte looptijden; ongevraagde functies standaard uit |
| [`toezichthouders-route.md`](toezichthouders-route.md) | ACM, AFM, AP, DNB en RDI, *De route naar digitale autonomie* (jun 2026) | Gericht | Per proces het passende niveau; Europese fallback voor vitale processen; functioneel specificeren |
| [`eurostack.md`](eurostack.md) | EuroStack, *Buy European* (twee stukken, sep 2025) | Gericht | Lobbystuk van de industrie: vijf dimensies, zeggenschap toetsen met UBO-stukken; herkomst als knock-out past niet voor gemeenten |
| [`pianoo-en-nora.md`](pianoo-en-nora.md) | PIANOo, *Aanbesteden en derde landen* en *Sector ICT*; NORA-architectuurprincipes | Gericht | De VS is partij bij de GPA, dus herkomst is geen knock-out; landen zonder GPA of akkoord mag je uitsluiten |

## De documenten zelf ophalen

Documenten die we zeker mogen verspreiden, staan in [`documenten/`](documenten/). [`manifest.yaml`](manifest.yaml) geeft per document `in_repo` en de grondslag in `licentie`:

| In de repo | Grondslag |
|---|---|
| Nederlandse wetten en besluiten | Auteurswet art. 11 |
| EU-wetgeving, CADA-voorstel, ECSF | Besluit 2011/833/EU (hergebruik van documenten van de Commissie) |
| IBD: Contracteisen, Introductie en Classificatieproces PLC, lijst kritieke processen | CC BY-NC-SA 4.0, vermeld op het document |
| Rijksoverheid zonder voorbehoud: DICTU-toetsingsinstrument, Rijksbrede handreiking IT-sourcing, herziening rijksbreed cloudbeleid, ABRO (+ FAQ), Model DPIA Rijksdienst, TenderNed-aankondiging HenT | Auteurswet art. 15b |

De rest staat **niet** in de repo (CONTRIBUTING: *link to them; do not copy protected texts*): VNG (handreiking cloud, GIBIT, position paper, webpagina's), BIO2 (bevat ISO-tekst), Gids Proportionaliteit (bevat werk van derden), EuroStack, de NORA- en PIANOo-pagina's, de visie van de toezichthouders en twee IBD-bestanden zonder licentievermelding. Twijfel betekent: niet committen. Het manifest legt per document de officiële URL vast, met de bijbehorende `source_id` uit [`data/sources.yaml`](../../../data/sources.yaml) en, waar het een vaste versie is, de sha256 van de versie die wij gelezen hebben. [`fetch.py`](fetch.py) downloadt wat ontbreekt naar `cache/` (staat in .gitignore) en maakt van alles tekst in `cache/txt/`:

```bash
pip install pyyaml          # of: cd tooling && pip install -e .
python submissions/pitch-n-patch/bronnen/fetch.py           # ophalen + tekst maken
python submissions/pitch-n-patch/bronnen/fetch.py --check   # is de versie bij de uitgever nog dezelfde?
```

Vereist `curl` en `pdftotext` (poppler). De BIO2 moet je met de hand downloaden, omdat bio-overheid.nl automatische clients weigert; het script zegt waar het bestand moet komen. `--check` meldt `CHANGED` als een uitgever een document stilletjes heeft vervangen. Dat is meteen een signaal voor de kwaliteitscheck van de bibliotheek.

## Documenten in het manifest

Opgehaald op 9 dec 2026. ✅ = samengevat in een eigen `.md`, ⬜ = alleen opgehaald.

| Bestand | Bron (URL) | Datum / versie | Omvang | |
|---|---|---|---|---|
| `vng-handreiking-cloud-2026-07` | vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf | jul 2026 | 50 p | ✅ |
| `ecsf-1.2.1` | commission.europa.eu (Cloud-Sovereignty-Framework.pdf) | 1.2.1, okt 2025 | 6 p | ✅ |
| `dictu-toetsingsinstrument-1.0.1` | dictu.nl | v1.0.1, jan 2026 | 32 p | ✅ |
| `rijksbrede-handreiking-it-sourcing` | digitaleoverheid.nl | v1.0, 11 okt 2025 | 32 p | ✅ |
| `gids-proportionaliteit-3e-herziening-2022` | pianoo.nl | 3e herziening, 1 jan 2022 | 70 p | ✅ |
| `ibd-plc-contracteisen-v1.0-2026-09` | informatiebeveiligingsdienst.nl/product/bio2-contracteisen-plc | v1.0, sep 2026 | 29 p | ⬜ ⭐ contracteisen per borgingsniveau, met voorbeeldteksten; sluit aan op GIBIT |
| `ibd-plc-introductie-v1.0-2026-09` | informatiebeveiligingsdienst.nl/product/bio2-introductie-… | v1.0, sep 2026 | 41 p | ⬜ ⭐ proportioneel leveranciersbeheer: dienstkritiek × ketenpositie × digitale autonomie → borgingsniveau 1–3 |
| `ibd-plc-classificatieproces-v1.0-2026-09` | informatiebeveiligingsdienst.nl/product/bio2-classificatieproces-plc | v1.0, sep 2026 | 18 p | ⬜ |
| `ibd-plc-gibit-activeringstemplates-v1.0` (.docx) | informatiebeveiligingsdienst.nl/product/bio2-gibit-activeringstemplates-plc | v1.0, sep 2026 | 4 brieven | ✅ (GIBIT-rechten inroepen: SBOM, exitplan, TPM-verklaring, controle) |
| `ibd-plc-register-leveranciersclassificatie-v1.0` (.xlsx) | informatiebeveiligingsdienst.nl/product/bio2-register-… | v1.0, sep 2026 | 2 sheets | ✅ |
| `ibd-bio2-kritieke-processen-gemeenten-v1.1` (.xlsx) | informatiebeveiligingsdienst.nl/product/bio2-kritieke-processen-gemeenten | v1.1, dec 2025 | 12 processen + BIA | ⬜ (input voor stap 01) |
| `gibit-2025-toelichting-per-artikel` | vng.nl/sites/default/files/2026-03/gibit-2025-toelichting-per-artikel.pdf | GIBIT 2025, feb 2026 | 45 p | ✅ ⭐ artikelsgewijze toelichting (de contracttekst zelf zit in de Overeenkomstengenerator) |
| `gibit-2025-artikelen` | vng.nl/sites/default/files/2026-03/gibit-2025-artikelen.pdf | GIBIT 2025 (versie van 19 mrt 2026) | 40 p | ✅ ⭐ **de contracttekst**: art. 22 Toegang tot Data, 25 SBOM, 26 Overname, 28 Controlerecht/audits, 29 Exit-plan/overstap, 31 Verwerkersrelatie, 32 Informatiebeveiliging, 36 Opgeslagen Data, 38 Periodieke derdenverklaring, 39 Continuïteit |
| `abro-2026` | open.overheid.nl/details/a13699d9-fcf4-43ef-b282-ece9519e9b81 (via rijksoverheid.nl/abro) | ABRO 2026, in werking 1 jan 2026 | 91 p | ⬜ ⭐ de eisnummers die de SVB citeert (5.1.4 datalocatie incl. metadata, 5.4.1 sleutelbeheer) staan erin |
| `abro-2026-faq` | open.overheid.nl/details/58eba12d-0008-4b90-85df-15e88898fb5d | | 7 p | ⬜ |
| `eurostack-buy-european-framework-2025-09` | eurostack.eu (A Proposed Framework for a "Buy European" Regulation) | 29 sep 2025 | 6 p | ✅ (belangenorganisatie van de industrie, geen overheid) |
| `eurostack-buy-european-strategic-procurement-2025-09` | eurostack.eu (Buy European: a framework for strategic procurement) | 29 sep 2025 | 18 p | ✅ (idem; JOTED-criteria, hoofdkantoor in Europa als knock-out) |
| `bio2-v1.3-2026-01` | bio-overheid.nl | v1.3, 9 jan 2026 (Stcrt. 5 mrt 2026) | 29 p | ✅ |
| `herziening-rijksbreed-cloudbeleid-2026-07` | tweedekamer.nl, document 2026D35295 | 3 jul 2026 | 13 p | ⬜ |
| `toezichthouders-route-naar-digitale-autonomie-2026-06` | acm.nl | jun 2026 | 15 p | ✅ (ACM, AFM, AP, DNB, RDI) |
| `vng-position-paper-digitale-autonomie-2025-10` | vng.nl/sites/default/files/2025-10/position-paper-digitale-autonomie.pdf | okt 2025 | 11 p | ✅ |
| `cada-voorstel-com-2026-502` | digital-strategy.ec.europa.eu → ec.europa.eu/newsroom/dae/redirection/document/129111 | COM(2026) 502, 3 jun 2026 | 129 p | ⬜ (EU-breed kader voor de beoordeling van cloud- en AI-soevereiniteit, in het Engels) |
| `cada-bijlagen-com-2026-502` | ec.europa.eu/newsroom/dae/redirection/document/129112 | 3 jun 2026 | 23 p | ⬜ |

De SVB-documenten (ATLAS, de handreikingen en de checklists) staan in de starter-repo: [`resources/svb/`](../../../resources/svb/).

**Pagina's gelezen, maar zonder downloadbaar document:**
- PIANOo "Aanbesteden en derde landen": derde landen mag je toelaten of uitsluiten, en dat leg je vast in de stukken. Zie de arresten Kolin (C-652/22) en Qingdao (C-266/22), het IPI, de FSR en het ACI. **Relevant voor eisen over herkomst.**
- DACC-volwassenheidsmodel: een online vragenlijst (volwassenheidsmodel.digitaal-autonoom.nl).
- Quick scan soevereiniteit van Venlo: nog in ontwikkeling, alleen per mail op te vragen.
- CADA-pagina.

## Wetgeving: via de officiële open-data-kanalen

`fetch.py` haalt steeds de nieuwste geldende versie op (BWB) of de Nederlandse taalversie (EU). De versies hieronder zijn die van 9 dec 2026.

| Bestand | Bron | Versie |
|---|---|---|
| `aanbestedingswet-2012` | BWB-repository KOOP, BWBR0032203 | geldig vanaf 2026-11-06 |
| `aanbestedingsbesluit` | BWBR0032919 | 2026-11-06 |
| `cyberbeveiligingswet` | BWBR0052872 | **in werking 2026-08-15** |
| `cyberbeveiligingsbesluit` | BWBR0052875 | 2026-08-15 |
| `wet-weerbaarheid-kritieke-entiteiten` | BWBR0052871 | **in werking 2026-08-15** |
| `besluit-weerbaarheid-kritieke-entiteiten` | BWBR0052874 | 2026-08-15 |
| `uitvoeringswet-algemene-verordening-gegevensbescherming` | BWBR0040940 | 2026-09-01 |
| `wet-open-overheid` | BWBR0045754 | 2026-08-15 |
| `archiefwet-1995` | BWBR0007376 | 2024-06-19. ⚠️ De Archiefwet 2026 (Stb. 2026, 149) vervangt deze; `sources.yaml` verwijst daarnaar. Nog niet in het manifest |
| `eu-avg` | Cellar (Publications Office), CELEX 32016R0679, NL | PB L 119 2016 |
| `eu-data-act` | CELEX 32023R2854, NL | |
| `eu-ai-act` | CELEX 32024R1689, NL | |
| `eu-nis2` | CELEX 32022L2555, NL | |
| `eu-cyber-resilience-act` | CELEX 32024R2847, NL | |
| `eu-dora` | CELEX 32022R2554, NL | |
| `eu-cer-richtlijn` | CELEX 32022L2557, NL | |
| `eu-aanbestedingsrichtlijn-2014-24` | CELEX 32014L0024, NL | |

Hoe: `https://repository.officiele-overheidspublicaties.nl/bwb/<BWB-id>/manifest.xml` → `_latestItem`; EU: `http://publications.europa.eu/resource/celex/<CELEX>` met de headers `Accept: application/xhtml+xml` en `Accept-Language: nld`. Zoeken naar BWB-id's: SRU `zoekservice.overheid.nl/sru/Search?x-connection=BWB&query=overheidbwb.titel any "..."`. Let op: de EU-teksten zijn de **oorspronkelijke** publicaties, niet de geconsolideerde versies.

## Niet gelukt

| Bron | Waarom | Wat nu |
|---|---|---|
| **HenT-aanbesteding** (TenderNed) | De pagina laadt via JavaScript | TenderNed heeft een open-data-API; of met de hand. De casus staat al in de starter-repo |
| Archiefwet 2026 | Staat in het Staatsblad (stb-2026-149), maar is nog niet als geconsolideerde BWB-tekst gevonden | Nagaan wanneer die in werking treedt |
| PvE en EMVI gemeentelijke cloud (spreadsheet van de VNG) | Niet gevonden | Vragen aan de VNG/DACC |

> De botblokkades van EUR-Lex en wetten.overheid.nl omzeilen we niet. De wetgeving komt via de open-data-kanalen van dezelfde uitgevers (KOOP en het Publicatiebureau van de EU), die daarvoor bedoeld zijn.

## Zie ook

- [`dimensies.md`](dimensies.md): wat koop je (SaaS/PaaS/IaaS, leveringsvorm, workloadfamilie), hoe zwaar weegt het (gevoeligheid, volume, continuïteit, ...), de structuur van de SVB-checklist en de bronnenlijst van de SVB.
- `cache/txt/svb-*.txt`: SVB-handreikingen en -checklists als tekst (de originelen staan in de starter-repo).

## De belangrijkste inzichten

1. **De VNG doet al half wat wij moeten bouwen.** Classificatie (BBN) en dienstvorm (SaaS of PaaS/IaaS) bepalen samen welke van de 59 eisen *vereist* (knock-out) of *gewenst* zijn. **Wat ontbreekt:** licenties, hosting/beheer als dienst, maatwerk, AI, bijzondere persoonsgegevens, gezamenlijke inkoop, en proportionaliteit naar opdrachtwaarde. Juist dat is onze toegevoegde waarde. Verbind het ook met het SEAL-niveau (via GEMMA S1–S4).
2. **De bronnen zijn zelf niet foutloos, en dat is een goed verhaal voor de demo van de kwaliteitscheck:**
   - De VNG-handreiking gebruikt twee verschillende S/P-nummeringen (H3/H6 versus bijlage 10), en de EMVI-bijlage mengt die.
   - De SVB citeert "IT-sourcing 3.4" zonder te zeggen of de randvoorwaarde (bijlage B) of het principe (bijlage C) bedoeld is.
   - Het ECSF noemt een "SOV-0" die niet bestaat.
3. **Proportionaliteit heeft harde, citeerbare regels:**
   - omzeteis in beginsel niet, en maximaal 3× de opdrachtwaarde (art. 2.90);
   - referentie maximaal 60% (voorschrift 3.5 G);
   - geschiktheidseisen alleen bij een daadwerkelijk risico (3.5 B);
   - risico bij de partij die het het best kan beheersen (3.9 A);
   - pas toe of motiveer (art. 1.10 lid 4).
4. **Eisen over herkomst zijn juridisch gevoelig.** "EU-leverancier" (VNG G16), "EU-personeel" (DICTU 5.4.2) en "NL als voorkeur" (SVB C-DS-01) moeten functioneel geformuleerd worden of een gunningscriterium worden. **Een vraag voor de owners of een jurist.**
5. **Status van de bronnen voor gemeenten:**

   | Status | Bronnen |
   |---|---|
   | Wet | Aw 2012, AVG, Cbw, Data Act |
   | Verplicht richtsnoer | Gids Proportionaliteit |
   | Gemeentelijk kader | VNG-handreiking, GIBIT |
   | Rijkskader (niet bindend voor gemeenten) | IT-sourcing, DICTU |
   | Procedurebijlage van de EU | ECSF |
   | Concept | SVB |

   Dat bepaalt het veld `basis` per eis.
