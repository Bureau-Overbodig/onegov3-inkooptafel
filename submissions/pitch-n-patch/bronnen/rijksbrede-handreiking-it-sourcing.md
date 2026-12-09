# Rijksbrede Handreiking IT-sourcing (BZK)

| | |
|---|---|
| **Titel** | Rijksbrede Handreiking IT-sourcing |
| **Uitgever** | Ministerie van BZK |
| **Versie / datum / status** | Versienummer 1.0, 11 oktober 2025, "Definitieve versie" |
| **Omvang** | 32 pagina's, 6 hoofdstukken en 5 bijlagen |
| **Reikwijdte** | **De Rijksoverheid zonder zbo's** (zogeheten "plateau 1"). Gemeenten vallen er niet onder. Het is de ambitie om de handreiking later via de NDS uit te breiden naar de hele overheid. |
| **Bron** | https://www.digitaleoverheid.nl/wp-content/uploads/sites/8/2026/02/85096-BZK-Rijksbrede-Handreiking-IT-sourcing-TG.pdf (`handreikingen-ict-sourcing` in `sources.yaml`) |
| **Lokaal** | `cache/rijksbrede-handreiking-it-sourcing.pdf`, `cache/txt/rijksbrede-handreiking-it-sourcing.txt` |
| **Gelezen** | Volledig (9 dec 2026) |

## Wat het is

Een handreiking voor de **sourcingkeuze**: zelf doen, samenwerken of uitbesteden. Het is geen eisenlijst voor een bestek. Er staan wel normatieve **randvoorwaarden** en **principes** in, en daarnaar verwijzen de SVB-maatregelen.

## Structuur

| H | Inhoud |
|---|---|
| 1 | Inleiding (aanleiding, definitie, doel, doelgroep) |
| 2 | Positionering, en de doelen van IT-sourcing (§2.2) |
| 3 | IT-dienstenmodel (§3.1–3.2) |
| 4 | Het sourcingproces: zes fasen (behoefte → strategische keuze → verwerven en contracteren → implementeren → monitoren → beëindigen), plus kennis en regie |
| 5 | De afweging: acht leveringsvormen (§5.1), het afwegingskader (§5.2) en een **vragenlijst van 14 vragen** met de antwoorden ja, deels of nee (§5.3) |
| 6 | Begrippenlijst |
| Bijlage A | Samenhang met wet- en regelgeving (tabel 6: AVG, BIO, Cbw, Wwke, Wet Vifo, …) |
| **Bijlage B** | **IT-sourcing randvoorwaarden (tabel 7)**, genummerd per fase: 1.x … 6.x |
| **Bijlage C** | **IT-sourcing principes (tabel 8)**, genummerd per fase: 1.x … 6.x |
| Bijlage D/E | Bronnen, afkortingen |

## ⚠️ Belangrijk voor de herleidbaarheid

**De SVB-maatregelen citeren deze bron met nummers zoals "3.4", "3.5" en "5.1". Dat zijn géén paragraafnummers.** Hoofdstuk 3 heeft alleen §3.1 en §3.2. De nummers verwijzen naar **bijlage B (randvoorwaarden) of bijlage C (principes)**, die allebei per fase genummerd zijn: 1.x tot en met 6.x. De SVB zegt er niet bij welke bijlage bedoeld is.

| SVB-maatregel | SVB-label | Bedoeld (onze lezing) |
|---|---|---|
| SVB-A-DS-07 BIA en PIA | randvoorwaarde 1.3 | Randvoorwaarde B-1.3 (BIA en PIA zijn structureel deel van de risicoanalyse) ✓. Dit label noemt de bijlage als enige expliciet. |
| SVB-A-DS-08 Monitoring opslag data | randvoorwaarde 5.2 | Randvoorwaarde B-5.2 (opslag en verwerking van data door externen gemonitord) ✓ |
| SVB-A-OS-07 Leveringsvorm sluit aan op regie | 2.4 / 2.5 | Principe C-2.4 ✓, en/of randvoorwaarde B-2.4 (middelen en vaardigheden voor regie) en B-2.5 (ketenverantwoordelijkheid). C-2.5 (SAFe) past niet. **Dubbelzinnig.** |
| SVB-A-OS-08 Financiële status leveranciers | 5.1 | Randvoorwaarde B-5.1 ✓ (principe C-5.1 gaat over kwaliteit en prijs monitoren) |
| SVB-A-TS-06 Standaarden en interoperabiliteit | 2.2 / 2.6 | Randvoorwaarde B-2.2 (standaarden en interoperabiliteit geborgd) ✓ plus principe C-2.6 (overdraagbaarheid). C-2.2 (vitale diensten) past niet. **Mix van twee bijlagen zonder aanduiding.** |
| SVB-A-TS-07 Formeel exitplan | 3.4 / 4.1 | Randvoorwaarde B-3.4 (uitbesteden alleen met business case, exitplan, uitwijk en regiecompetenties) ✓; C-4.1 (interoperabiliteit tegen lock-in) ✓ |
| SVB-B-DS-09 Contracteisen bij vitale diensten of bijzondere gegevens | 3.5 | Principe C-3.5 ✓ (aanvullende voorwaarden over onderaannemers, informatiebeveiliging en auditrechten) |
| SVB-B-OS-14 Leveranciersconcentratie en financiële gezondheid | 3.3 / 5.3 | Principe C-3.3 ✓ en C-5.3 (herbeoordeling bij aanzienlijke veranderingen) ✓ |
| SVB-B-TS-08 Modulaire en multi-leverancier-sourcing | 2.9 / 2.13 | Principes C-2.9 ✓ (modulair) en C-2.13 ✓ (multi-leverancier en multi-technologie) |
| SVB-B-TS-09 Lock-in beperkt | 3.4 / 4.1–4.3 / 5.2 | Mix van C-3.4, C-4.1–4.3 en C-5.2 ✓ |
| SVB-C-OS-12 | 6.1 / 6.2 | Randvoorwaarde B-6.1/6.2 (continuïteit bij beëindiging; geschiktheidstoets opnieuw bij overname) |
| SVB-C-TS-07 | 6.3 | Randvoorwaarde B-6.3 (exitplannen periodiek testen) ✓ |

**Correcte citatievorm:** "Rijksbrede Handreiking IT-sourcing v1.0 (11-10-2025), bijlage C, principe 3.5".

## Randvoorwaarden en principes die relevant zijn voor inkoop (eigen woorden)

**Bijlage B: randvoorwaarden (tabel 7)**
- **B-1.1** De regie en de bevoegdheid voor strategische besluiten blijven bij de overheid. **B-1.2** Classificeer elke behoefte op belang (informatie, impact). **B-1.3** BIA en PIA zijn structureel deel van de risicoanalyse. **B-1.4** AVG, BIO en BBN worden meegenomen in de behoeftestelling.
- **B-2.2** Standaarden en interoperabiliteit zijn geborgd. **B-2.4** Middelen en vaardigheden voor regie zijn aanwezig. **B-2.5** Ketenverantwoordelijkheid wordt meegenomen.
- **B-3.3** Alleen samenwerken met financieel gezonde partners die de accreditaties hebben die de BIO en de wet vragen.
- **B-3.4** Uitbesteden alleen als er (a) een positieve business case is, met de invloed op digitale soevereiniteit meegewogen; (b) een formeel exitplan, uitwijkmogelijkheden en risicoanalyses; en (c) eigen regiecompetenties.
- **B-4.1** Beschikbaarheid en continuïteit zijn bij de implementatie altijd gegarandeerd.
- **B-5.1** De financiële status en digitale soevereiniteit van leveranciers worden periodiek gecontroleerd.
- **B-5.2** Opslag en verwerking van overheidsdata door externen worden gemonitord.
- **B-6.1** Bij beëindiging is de continuïteit geborgd. **B-6.2** Bij een overname van de leverancier: opnieuw een geschiktheidstoets en risicoanalyse. **B-6.3** Exitplannen worden periodiek getest.

**Bijlage C: principes (tabel 8), selectie**
- **C-1.3** Analyseer welke normen en belangen in het spel zijn (ABRO, cloudbeleid).
- **C-1.6** Bepaal of de IT-middelen samenhangen met vitale processen.
- **C-1.8** Houd de IT-omgeving modulair en deelbaar.
- **C-2.1 / 2.2** Vitale dienstverlening alleen onder voorwaarden uitbesteden; de resultaatverantwoordelijkheid blijft binnen het Rijk.
- **C-2.3** Bij een vitale rol gaat kwaliteit boven prijs.
- **C-2.6** Weeg de overdraagbaarheid mee in de keuze voor een leveringsvorm.
- **C-2.7** Voorkom of mitigeer concentratierisico.
- **C-2.8** Gebruik standaarddiensten boven maatwerk.
- **C-2.9** Modulair sourcen: kavels kunnen los van leveringsvorm wisselen.
- **C-2.13** Streef naar meerdere leveranciers en meerdere technologieën.
- **C-3.3** Neem leveranciersconcentratie en de financiële situatie mee bij de verwerving.
- **C-3.4** Neem risico's en maatregelen voor beëindiging en (re)transitie mee bij de verwerving.
- **C-3.5** Bij **vitale diensten of bijzondere gegevens**: aanvullende contractvoorwaarden over onderaannemers, informatiebeveiliging en auditrechten.
- **C-3.6 / 3.7** Bij complexe dienstverlening: een marktconsultatie en een procedure met dialoog.
- **C-4.1–4.3** Interoperabiliteit tegen lock-in; overdraagbaarheid bij implementatiekeuzes; transitierisico's en -kosten.
- **C-5.2 / 5.3** Houd (re)transitierisico's laag; herbeoordeel bij aanzienlijke veranderingen bij de leverancier.
- **C-6.1** Volg bij beëindiging het exitplan.

## De afwegingsvragenlijst (§5.3), bruikbaar als bron voor scope-feiten

Veertien vragen, elk te beantwoorden met ja, deels of nee, verdeeld over vijf doelen. Er zijn bewust geen wegingen (§5.2). Een paar vragen die rechtstreeks als scope-feit kunnen dienen:

| Vraag | Mogelijk scope-feit |
|---|---|
| 1. Is de IT-dienst kritiek of strategisch (vitale processen)? | `vitaal_proces` |
| 3. Bevat de dienst gevoelige, hoog gerubriceerde of staatsgeheime data? (gebruik de BIA en PIA) | `gerubriceerd`, `bijzondere_persoonsgegevens` |
| 8. Kan de dienst samen met andere organisaties worden afgenomen? | `gezamenlijke_inkoop` |
| 11. Zijn er beperkingen in de overdraagbaarheid? | `lock_in_risico` |
| 12. Zijn de vaardigheden in huis? | `regiecapaciteit` |

De acht **leveringsvormen** uit §5.1 (onder andere managed services, cloud/as-a-service, uitbesteding van taken) zijn bruikbaar als waarden voor het feit **"wat koop je"**.

## Wat dit betekent voor onze tool

- **Een bron voor de motivering en de wanneer-regel**, minder voor eisteksten. C-3.5 is bijvoorbeeld letterlijk een regel om te selecteren: *als* het een vitale dienst is *of* er bijzondere gegevens in zitten, *dan* komen er extra contracteisen over onderaannemers, beveiliging en audit.
- **Formeel geldt deze handreiking voor het Rijk, niet voor gemeenten.** Bij een gemeente is het dus een "gangbaar kader" of "aanbeveling", en geen verplichting. Zet dat zo in het veld `basis`.
- **In onze bronnenlijst:** de locator van SVB-maatregelen die hiernaar verwijzen herschrijven naar `bijlage B/C, nr. x.y`, en dat markeren als nagekeken.
