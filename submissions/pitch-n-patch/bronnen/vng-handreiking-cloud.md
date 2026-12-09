# VNG: Eisen aan gemeentelijke Cloudvoorzieningen (Handreiking cloud)

| | |
|---|---|
| **Titel** | Eisen aan gemeentelijke Cloudvoorzieningen. Kaderstelling, handreiking, basis-bestek |
| **Uitgever** | Vereniging van Nederlandse Gemeenten (VNG) |
| **Datum** | juli 2026 (de PDF-metadata zegt 7 juli 2026). Er staat geen versienummer in. |
| **Omvang** | 50 pagina's, 11 hoofdstukken (waarvan 7 bijlagen) |
| **Status** | Noemt zichzelf een "kaderstellend beleidsdocument". Volgens §1.1 zijn de bepalingen "verplicht toe te passen" bij de inkoop van clouddiensten en bij eigen cloudomgevingen. **Let op:** dat is een claim van de VNG zelf. Een VNG-handreiking bindt gemeenten juridisch niet. |
| **Bron** | https://vng.nl/sites/default/files/2026-07/handreiking-cloud-voor-gemeenten.pdf. In `sources.yaml` staat hij onder twee ids: `handreiking-cloud` én `vng-bestek-cloud`. |
| **Lokaal** | `cache/vng-handreiking-cloud-2026-07.pdf`, `cache/txt/vng-handreiking-cloud-2026-07.txt` |
| **Gelezen** | Volledig (9 dec 2026) |

> **Voor ons de belangrijkste bron.** Dit is de enige bron met een **genummerde set gemeentelijke eisen** (G01–G38, S01–S10, P01–P11). Per eis staat erbij of het een eis of een wens is, voor welke dienstvorm (algemeen, SaaS of PaaS/IaaS), welk risico, welke borging, welk bewijs en wat de inschrijver moet aanleveren. Daarnaast geeft het **selectieregels**: welke eisen vereist of gewenst zijn per beveiligingsniveau (BBN1–3), en dat apart voor SaaS en voor PaaS/IaaS.

## Structuur

| H | Inhoud | Gebruik voor ons |
|---|---|---|
| 1 | Inleiding: doel, reikwijdte (SaaS, PaaS/IaaS, on-premise cloud), positionering | Status en scope |
| 2 | Strategisch kader: publieke waarden, dreigingen, autonomie, soevereiniteit, vier dimensies (juridisch, operationeel, technisch, data) | Achtergrond |
| 3 | Risico's R1–R7 met maatregelen, gesplitst in G (algemeen), S (SaaS) en P (PaaS/IaaS) | **Kern: de koppeling van risico naar maatregel** |
| 4 | Handleiding PvE: stap 1 BBN bepalen → stap 2 maatregelen per BBN → "stap 4" soevereiniteitsniveau (GEMMA S1–S4) → EMVI | **Kern: de selectieregels** |
| 5 | Bijlage: de risico's nader toegelicht | Motiveringen ("waarom deze eis") |
| 6 | Bijlage: elke maatregel met toelichting en onderbouwing | **Uitleg en motivering per eis** |
| 7 | Bijlage: BBN1–3 uitgewerkt (focus, kenmerken, verplicht/gewenst, mag niet-EU of niet) | Selectieregels in detail |
| 8 | Bijlage: soevereiniteitsniveaus GEMMA S1–S4 | Koppeling naar het domein |
| 9 | Begrippenlijst (control-plane, Haven, IaC, lock-in …) | Uitleg voor de inkoper |
| 10 | **Bijlage PvE Gemeentelijke Cloud**: tabel met ID, eis/wens, toepassingsgebied, risico, bepaling, toelichting, borging, bewijs, aan te leveren | **Direct bruikbaar als eisenbibliotheek** |
| 11 | **Bijlage EMVI Gemeentelijke Cloud**: 6 EMVI-criteria met subcriteria en scores 1/3/5 | **Gunningscriteria** |

Volgens §1.2 worden de eisen uitgewerkt in een apart document of spreadsheet, "PvE en EMVI gemeentelijke cloud", en een "Handreiking voor cloudbestellingen". **Die hebben we niet.** Bijlage 10 en 11 lijken daar de kern van.

## Risico's en doelen (H3)

| Risico | Doel | Maatregelen (hoofdlijn) |
|---|---|---|
| R1 Concentratie en leveranciersafhankelijkheid | Spreiding | Multi-vendor, multi-stack |
| R2 Lock-in | Portabiliteit | Open standaarden, data-export, IaC |
| R3 Niet-EU-jurisdictie | Soevereiniteit | EU-controle, data-eigendom, control-plane |
| R4 Structurele afhankelijkheid (geen EU-alternatief) | Migratievermogen | Exit, migratieplan, roadmap |
| R5 Governance en functiescheiding | Controle | Audit, logging, gescheiden control-plane |
| R6 Continuïteit | Veerkracht | Geo-redundantie, failover |
| R7 Dataherstel | Herstelvermogen | Back-ups, restore, testen |

## Selectieregels per BBN (§4.3, tabel; nummering volgens H3/H6)

Stap 1 bepaalt het BBN uit de BIV-classificatie: **de hoogste score op B, I of V** geeft het niveau.

| BBN | Primaire risico's | Vereist (knock-out), alle vormen | + vereist SaaS | + vereist PaaS/IaaS | Gewenst, alle vormen | + gewenst SaaS | + gewenst PaaS/IaaS |
|---|---|---|---|---|---|---|---|
| **BBN1** laag ("rebuild mogelijk", cold/warm standby) | R6, R7 (nevengeschikt: R1, R2, R4, R5) | G26–G38 | — | — | G01–G10, G17–G25 | S01–S03, S07–S10 | P07–P09, P11 |
| **BBN2** middel ("snelle activatie", warm standby) | R1, R2, R4–R7 (nevengeschikt: R3) | G01–G10, G17–G38 | S01–S03, S07–S10 | P01–P03, P07–P09, P11 | G11–G16 | S04–S06 | P04–P06 |
| **BBN3** hoog ("direct overschakelen", active-active) | R1–R7 | G01–G38 | S01–S10 | P01–P11 | — | — | — |

**Over niet-EU-oplossingen (H7):**
- **BBN1:** acceptabel, mits er geen gevoelige data in zit en geen kritisch proces wordt ondersteund.
- **BBN2:** alleen als het risico beheerst is en er een aantoonbaar migratiepad naar de EU is.
- **BBN3:** niet toegestaan.

**Accenten in de EMVI-weging (§4.5):** BBN1 → portabiliteit (R2); BBN2 → continuïteit en governance (R5/R6); BBN3 → continuïteit en soevereiniteit (R3/R6/R7).

## Soevereiniteitsniveaus GEMMA (§4.4 en H8)

| Niveau | Naam | Toepassing (voorbeelden) | Eisen (samengevat) | Toegestane cloud |
|---|---|---|---|---|
| S1 | Hoog geclassificeerd | Openbare orde en veiligheid, crisismanagement, besturing van kritieke infrastructuur | Volledige operationele controle bij de overheid; geen externe control-plane; hardware, software en beheer onder EU- of nationale controle | Volledig soeverein |
| S2 | Soevereine overheidscloud | Sociaal domein (jeugd, Wmo), burgerzaken, persoonsgegevens met hoge vertrouwelijkheid | Verwerking volledig in de EU/EER; juridische afscherming tegen extraterritoriale claims; **sleutels onder controle van de gemeente**; transparantie in de keten | EU-overheidscloud |
| S3 | EU/NL-cloud met eisen | Bedrijfsvoering (ERP, HR, financiën), generieke processen, samenwerkingstools | Datalocatie in de EU; **contractuele bescherming via GIBIT**; exitstrategie verplicht; open standaarden aanbevolen | EU-cloud met aanvullende eisen |
| S4 | Marktcloud (hyperscaler) | Niet-kritieke applicaties, publieke informatie, standaard-SaaS | Minimale compliance (AVG, BIO); transparantie van de leverancier; basale exitmogelijkheid | Commerciële cloud toegestaan |

> Onze eigen inschatting, niet uit de bron: S1 ≈ SEAL-4, S2 ≈ SEAL-3/4, S3 ≈ SEAL-2/3, S4 ≈ SEAL-1/2. De schaal loopt omgekeerd: bij GEMMA is S1 het hoogste niveau. De VNG legt zelf geen relatie met SEAL.

## De eisen (bijlage 10, met de nummering van bijlage 10)

Hieronder staan eis of wens, het toepassingsgebied, het risico, de bepaling in eigen woorden, en wat de inschrijver bij de aanbesteding moet aanleveren.

| ID | Type | Scope | Risico | Bepaling (kern) | Aanleveren |
|---|---|---|---|---|---|
| G01 | Eis | Alg | R1 | Contract laat andere leveranciers toe, geen afhankelijkheid van één partij | Conceptcontract |
| G02 | Eis | Alg | R1 | Meerdere leveranciers gelijktijdig in te zetten | Architectuurbeschrijving |
| G03 | Eis | Alg | R1 | Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden | Subverwerkersoverzicht |
| G04 | Eis | Alg | R1 | Kritieke workloads technisch te spreiden over omgevingen | Architectuurprincipe |
| G05 | Eis | Alg | R1 | Verkaveling over logisch gescheiden omgevingen (tegen cascade failures) | Ontwerpbeschrijving |
| G06 | Eis | Alg | R2 | Open standaarden | Technische beschrijving |
| G07 | Eis | Alg | R2 | Volledige data-export inclusief structuur en metadata, in een open formaat | Exportbeschrijving |
| G08 | Eis | Alg | R2 | Toegang tot configuraties, scripts en technische documentatie | Verklaring toegang |
| G09 | Eis | Alg | R2 | Exit en migratie vooraf contractueel geregeld, met ondersteuning | Exitplan |
| G10 | Eis | Alg | R2 | Geen afhankelijkheid van leveranciersspecifieke componenten | Architectuurtoelichting |
| G11 | Eis | Alg | R3 | Data en dienstverlening onder EU-recht of een gelijkwaardige bescherming | Juridische structuur |
| G12 | Eis | Alg | R3 | Inzicht in eigendom en zeggenschap | Eigendomsstructuur |
| G13 | Eis | Alg | R3 | Alle data blijft eigendom van de gemeente | Verklaring |
| G14 | Eis | Alg | R3 | Leverancier betwist externe datavorderingen juridisch en informeert de gemeente | Leveranciersverklaring |
| G15 | Eis | Alg | R3 | EU-by-design als uitgangspunt bij architectuurkeuzes | Architectuurkeuze |
| G16 | Eis | Alg | R3 | Niet-EU-leveranciers alleen als er geen alternatief is ⚠️ | Onderbouwing |
| G17 | Eis | Alg | R4 | Geen contractuele blokkades voor overstap | Contract |
| G18 | **Wens** | Alg | R4 | Recht op periodieke heroverweging | Herijkingsmechanisme |
| G19 | **Wens** | Alg | R4 | Leverancier levert informatie om alternatieven te vergelijken | Beschrijving aanpak |
| G20 | Eis | Alg | R4 | Toetsbaar en uitvoerbaar migratieplan | Migratieplan |
| G21 | Eis | Alg | R4 | Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️ | Motivatie |
| G22 | Eis | Alg | R5 | Audit door onafhankelijke partijen | Auditafspraken |
| G23 | Eis | Alg | R5 | Logging en processen volledig inzichtelijk | Loggingbeschrijving |
| G24 | Eis | Alg | R5 | Geen beperkingen op toezicht door derden | Verklaring |
| G25 | Eis | Alg | R5 | Beheer kan onafhankelijk van de leverancier (gescheiden control-plane) | Beheermodel |
| G26 | Eis | Alg | R6 | Continuïteit en incidentafhandeling contractueel, inclusief responstijden | Continuïteitsplan |
| G27 | Eis | Alg | R6 | Herstel en uitwijk periodiek getest | Verklaring |
| G28 | Eis | Alg | R6 | Tijdige informatie bij verstoringen | Procesbeschrijving |
| G29 | Eis | Alg | R6 | Geo-redundantie | DR-ontwerp |
| G30 | Eis | Alg | R6 | Spreiding over gescheiden regio's (binnen de EU, volgens H6) | Ontwerp |
| G31 | Eis | Alg | R6 | Crisis- en escalatieprocedures | Procedures |
| G32 | Eis | Alg | R7 | Inzicht in back-up en herstel | Back-upbeschrijving |
| G33 | Eis | Alg | R7 | Back-up en herstel niet afhankelijk van één leverancier | Beschrijving |
| G34 | Eis | Alg | R7 | Back-up gescheiden van productie | Ontwerpbeschrijving |
| G35 | Eis | Alg | R7 | Herstel aantoonbaar getest | Verklaring |
| G36 | Eis | Alg | R7 | Data shattering (gescheiden opslag) | Beschrijving |
| G37 | Eis | Alg | R7 | Herstel zonder de oorspronkelijke leverancier | Beschrijving |
| G38 | Eis | Alg | R7 | Herstel getest buiten de leveranciersomgeving | Rapport |
| S01 | Eis | SaaS | R2 | Data logisch gescheiden van de applicatie | Datamodel |
| S02 | Eis | SaaS | R2 | Data blijft bruikbaar na export | Exportbeschrijving |
| S03 | Eis | SaaS | R3 | Inzicht in subverwerkers en locaties | Subverwerkerslijst |
| S04 | Eis | SaaS | R3 | Toegang van de leverancier tot data beperkt, gecontroleerd en gelogd | Securitybeschrijving |
| S05 | Eis | SaaS | R6 | Dienst blijft beschikbaar tijdens de exitfase | Exitplan |
| S06 | Eis | SaaS | R6 | Gemeente houdt toegang tot data tijdens migratie | Transitieplan |
| S07 | **Wens** | SaaS | R4 | Inzicht in roadmap en lifecycle | Roadmap |
| S08 | Eis | SaaS | R2 | Data te hergebruiken zonder de applicatie | Beschrijving |
| S09 | Eis | SaaS | R3 | Wijzigingen in subverwerkers actief gemeld | Meldprocedure |
| S10 | Eis | SaaS | R1 | Escrow of een vergelijkbare regeling bij faillissement | Escrowregeling |
| P01 | Eis | PaaS/IaaS | R2 | Infrastructure as Code | IaC-voorbeeld |
| P02 | Eis | PaaS/IaaS | R2 | Toegang tot alle configuraties | Toegangsmodel |
| P03 | Eis | PaaS/IaaS | R3 | Control-plane onder EU-jurisdictie | Architectuur |
| P04 | Eis | PaaS/IaaS | R5 | Logging en monitoring volledig inzichtelijk | Toolingbeschrijving |
| P05 | Eis | PaaS/IaaS | R6 | Geo-redundantie | DR-ontwerp |
| P06 | Eis | PaaS/IaaS | R6 | Hersteltests | Verklaring |
| P07 | Eis | PaaS/IaaS | R5 | Beheer door derden mogelijk | Beheermodel |
| P08 | **Wens** | PaaS/IaaS | R1 | Inzicht in de onderliggende infrastructuur | Infrastructuuroverzicht |
| P09 | Eis | PaaS/IaaS | R2 | Omgevingen opnieuw op te bouwen | Beschrijving |
| P10 | Eis | PaaS/IaaS | R6 | Herstel zonder leverancier | Beschrijving |
| P11 | Eis | PaaS/IaaS | R6 | Parallelle multi-stack voor directe failover | Architectuurbeschrijving |

Bijlage 10 heeft ook kolommen voor **borging** (contractueel, technisch, architectonisch of procesmatig) en **bewijs** (contract, testrapport, architectuurdocument …). Die staan in `txt/`.

## EMVI-criteria (bijlage 11)

Zes criteria, elk met drie subcriteria die 5, 3 of 1 scoren:

| EMVI | Risico | Subcriteria |
|---|---|---|
| EMVI1 Marktspreiding en afhankelijkheden | R1 | Mate van multi-vendor · inzicht in de keten · spreiding van workloads |
| EMVI2 Portabiliteit en lock-in | R2 | Open standaarden · datamobiliteit en export · reproduceerbaarheid/IaC |
| EMVI3 Juridische soevereiniteit | R3 | EU-jurisdictie en control-plane · datacontrole en eigenaarschap · transparantie in keten en subverwerkers |
| EMVI4 Toekomstvastheid | R4 | Migratiemogelijkheden · contractuele flexibiliteit · roadmap en lifecycle |
| EMVI5 Governance en transparantie | R5 | Auditmogelijkheden · logging en transparantie · onafhankelijk beheer en functiescheiding |
| EMVI6 Continuïteit en herstel | R6–R7 | Continuïteitsarchitectuur · herstelcapaciteit · testbaarheid en validatie |

## ⚠️ Kwaliteitsproblemen in de bron (zelf vastgesteld)

Dit zijn goede voorbeelden voor onze kwaliteitscheck, en goede vragen voor de owners.

1. **De S- en P-nummers verschillen tussen H3/H6/H7 en bijlage 10.** Een paar voorbeelden:

   | Onderwerp | Nummer in H3/H6/H7 | Nummer in bijlage 10 |
   |---|---|---|
   | Transparantie subverwerkers | S04 | S03 |
   | Datamobiliteit | S03 | S08 |
   | Continuïteit bij beëindiging | S07 | S05 |
   | Control-plane in de EU | P04 | P03 |
   | Reproduceerbare omgevingen | P03 | P09 |
   | Onafhankelijk herstel | P09 | P10 |

   De BBN-tabel in §4.3 gebruikt de nummering van H3/H6. "S04–S06 gewenst bij BBN2" betekent dus subverwerkers, toegang en meldplicht, en **niet** S04–S06 uit bijlage 10 (toegang, exitfase, migratie). Bijlage 11 (EMVI) mengt beide nummeringen: "S04–S06, S09, P04" onder R3.
2. **"Stap 3" ontbreekt in H4.** Na stap 2 volgt meteen "stap 4".
3. **BBN1 in H7 noemt P01 (IaC) als gewenst, maar de tabel in §4.3 noemt P07–P09 en P11.**
4. **"S1–S4" (soevereiniteitsniveaus) en "S01–S10" (SaaS-maatregelen) lijken op elkaar.** Dat is verwarrend voor een inkoper.
5. **G16 ("niet-EU-leveranciers alleen als er geen alternatief is") en G21 ("niet-EU-oplossingen tijdelijk") verwijzen naar herkomst.** Dat staat op gespannen voet met het aanbestedingsrecht: geen verwijzing naar herkomst, tenzij gerechtvaardigd door het voorwerp van de opdracht. Zie `gids-proportionaliteit.md`. Dit moet een jurist bekijken voordat we het als knock-out-eis gebruiken.
6. **Veel eisen zijn vaag geformuleerd** ("volledig inzicht", "volledige inzage", "waar mogelijk"). Dat is moeilijk toetsbaar bij de beoordeling.

**Voor de tool:** gebruik de nummering van bijlage 10 als primaire id voor eisteksten, want die is het meest volledig, met bewijs en aanleveren. Leg daarnaast de nummering van H3 vast, omdat de BBN-regels die gebruiken. De mapping staat in `kruistabel.md`.

## Wat dit betekent voor onze tool

- **Een kant-en-klare startbibliotheek** van 59 eisen (55 eisen en 4 wensen), gemaakt voor gemeenten, mét bewijsvorm. Dichter bij bestektekst komt geen andere bron.
- **Kant-en-klare selectieregels op twee assen:** BBN (1–3) × dienstvorm (SaaS of PaaS/IaaS). Dat is precies het filter "niveau plus scope" van de opdracht, alleen met BBN in plaats van SEAL. **Wat ontbreekt:** licenties, hosting/beheer als dienst, maatwerk, AI, bijzondere persoonsgegevens, gezamenlijke inkoop, en proportionaliteit naar opdrachtwaarde.
- **Een motivering per eis** (H6, "Onderbouwing") is herbruikbaar als "waarom deze eis" in de verantwoordingsbijlage.
- **De EMVI-tabel** geeft gunningscriteria met een scoremodel.
- **Combineren met het SEAL-niveau:** BBN zegt *hoe kritisch* (continuïteit), GEMMA S1–S4 en SEAL zeggen *hoe soeverein*. Een eis kan via beide assen geselecteerd worden. De VNG doet dat zelf ook: stap 2 (BBN) en daarna "stap 4" (soevereiniteitsniveau) als aanscherping.
