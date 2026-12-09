# Soevereiniteit in de aanbesteding: HenT: hosting en technisch applicatiebeheer, Amsterdam

**SEAL-3** · 24 nagelezen eisen en gunningscriteria, plus 155 kandidaten uit de bronnen (van 213 op dit niveau); 0 via de GIBIT, 10 open vragen.

## 1. Vóór publicatie: zelf regelen

_Wat de organisatie zelf moet uitzoeken of vastleggen voordat de aanbesteding de markt op gaat._

- **Uitzoeken:** Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is.  
  Voor een basisregistratie schrijft de wet voor hoe en hoe snel gegevens naar de landelijke voorziening gaan. Hangt ervan af: `WET-BAG-01`, `WET-BAG-02`

- **Uitzoeken:** Neem je de GIBIT 2025 op als inkoopvoorwaarden?  
  Veel contractafspraken (exit, verwerkersovereenkomst, SBOM, overname) staan al in de GIBIT. Die hoef je niet opnieuw als eis te schrijven, alleen te activeren. Hangt ervan af: `WET-AVG-01`, `WET-AVG-02`, `VNG-G09`, `GIBIT-25`, `GIBIT-26`, `GIBIT-NORM`, `IBD-B01`, `IBD-B02`, `IBD-B03`, `IBD-B07`, `IBD-B08`, `IBD-B09`, `IBD-B11`, `IBD-B12`, `IBD-N2-01`, `IBD-N2-03`, `IBD-N2-04`, `IBD-N3-02`, `IBD-N3-03`, `IBD-N3-08`

- **Uitzoeken:** Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)?  
  Bij AI vraag je naar training op jouw gegevens, de plek waar de AI draait, en de AI-verordening. Hangt ervan af: `AI-01`

- **Uitzoeken:** Gaat het om gerubriceerde informatie of om gegevens die de nationale veiligheid raken?  
  Alleen dan gelden de strengere ABRO-eisen voor datalocatie en sleutelbeheer als referentie. Voor gewone gemeentelijke gegevens horen ze er niet bij. Hangt ervan af: `ABRO-01`, `ABRO-02`

- **Uitzoeken:** Kan de leverancier, zijn moederbedrijf, een onderaannemer, het beheer of het support onder recht van een land buiten de EU/EER vallen?  
  Dan kan een buitenlandse autoriteit de leverancier verplichten gegevens te geven. De leverancier moet zulke verzoeken melden en aanvechten, en jij legt vast hoe je dit restrisico beoordeelt. Hangt ervan af: `JUR-01`, `JUR-02`

- **Uitzoeken:** Is dit proces kritiek of vitaal: staat het op de IBD-lijst van kritieke processen, of is het een vitaal proces onder de Wwke?  
  Voor kritieke processen raadt het rijksbrede cloudbeleid af om diensten af te nemen van een leverancier die onder recht buiten de EU valt. Dat weeg je dan zwaarder mee. Hangt ervan af: `KRIT-01`

- **Uitzoeken:** Welk basisbeveiligingsniveau (BBN) heeft het proces?  
  De VNG-handreiking kiest haar eisen per BBN: wat bij BBN1 een wens is, is bij BBN2 of BBN3 vereist. Ook stelt zij bij BBN2 en BBN3 extra voorwaarden aan diensten die niet onder EU-recht vallen. Het SEAL-niveau is daar niet hetzelfde als. Hangt ervan af: `BBN-01`

- **Uitzoeken:** Krijgt de leverancier directe toegang tot een bronsysteem (zoals een basisregistratie) of tot het BSN, of wordt de dienst een single point of failure?  
  Een leverancier met zo'n positie in de keten hoort zwaarder geborgd te worden, met vaker een onafhankelijke controle. Hangt ervan af: `AUDIT-02`

- **Uitzoeken:** Bestaat er een reëel alternatief als je van leverancier wilt wisselen?  
  Bij lage vervangbaarheid heb je extra borging nodig: escrow ook van configuraties en sleutels. Hangt ervan af: `LOOP-01`, `AUT-02`

- **Uitzoeken:** Kun je gegevens en configuratie eenvoudig meenemen naar een andere leverancier?  
  Bij lage portabiliteit wil je een uitgewerkt exitplan met datamigratie en export van de configuratie. Hangt ervan af: `AUT-01`

### VNG-G16 Niet-EU-leveranciers alleen als er geen alternatief is

> Niet als knock-out-eis opnemen. Weeg herkomst mee via EMVI3, of besluit vooraf, gemotiveerd in de aanbestedingsstukken, om ondernemers uit derde landen zonder handelsakkoord uit te sluiten.

Waarom: Een eis over de herkomst van de leverancier is juridisch gevoelig. Ondernemers uit landen met een handelsakkoord (GPA) hebben recht op gelijke toegang. Zie PIANOo, 'Aanbesteden en derde landen'.  
Aan: gemeente · Bron: _Handreiking Cloud, bijlage 10, G16 · basis: baseline · ✓ nagelezen_

**Aanvullende kandidaat-eisen uit de bronnen (3, nog niet nagelezen)**

- _Eigen organisatie (geen eis aan de leverancier)_
  - `IBD-B13` Leveranciersregister en risicoanalyse bijhouden (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-10` Bestuurlijk bekrachtigen en jaarlijks rapporteren (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `WET-CBW-01` Leverancier past in je zorgplicht voor de toeleveringsketen (Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2))

## 2. Selectieleidraad: geschiktheid van de inschrijver

_Grenzen voor wat je van de inschrijver zelf vraagt, zodat je niet onnodig partijen uitsluit._

- Stel in beginsel geen omzeteis. Doe je het toch, motiveer dat dan zwaarwegend, en vraag ten hoogste driemaal de opdrachtwaarde: **€ 460.200.000**. _Aanbestedingswet 2012 and Aanbestedingsbesluit, art. 2.90 lid 3 en lid 5 · ✓ nagelezen_

- Vraag hoogstens één referentie per kerncompetentie, met een omvang van ten hoogste 60% van de opdrachtwaarde: **€ 92.040.000**. _Gids Proportionaliteit, 3e herziening, voorschrift 3.5 G · ✓ nagelezen_

## 3. Programma van Eisen

_Eisen waaraan de aangeboden dienst moet voldoen. De inschrijver toont dat aan bij de inschrijving._

### WET-AVG-03 DPIA vóór contractering, met medewerking van de leverancier

> De leverancier verleent de organisatie bijstand bij het uitvoeren van een gegevensbeschermingseffectbeoordeling (DPIA) en levert daarvoor de benodigde informatie over de verwerking, de beveiliging en de subverwerkers.

Bewijs bij inschrijving: Ingevulde informatie voor de DPIA (verwerkingen, locaties, beveiliging, subverwerkers).  
Waarom: De DPIA is een plicht van de organisatie zelf, en moet klaar zijn vóór de gunning. Van de leverancier vraag je de informatie die daarvoor nodig is. Gebruik bijvoorbeeld het Model DPIA Rijksdienst.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 lid 3 onder b (DPIA bij grootschalige verwerking van bijzondere categorieën); art. 28 lid 3 onder f (bijstand van de verwerker) · basis: wet · ✓ nagelezen_

### VNG-G07 Volledige data-export in een open formaat

> De gemeente kan op elk moment al haar gegevens exporteren, inclusief structuur en metadata, in een open en gedocumenteerd formaat.

Bewijs bij inschrijving: Beschrijving van de exportfunctie en het formaat.  
Kan ook als gunningscriterium: EMVI2 Portabiliteit en lock-in  
Waarom: Zonder volledige export kun je niet overstappen. Dit maakt de overstaprechten uit de Dataverordening praktisch uitvoerbaar.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G07 · basis: baseline · ✓ nagelezen_

### VNG-G11 Data en dienstverlening onder EU-recht

> Gegevens en dienstverlening vallen onder EU-recht, of onder een aantoonbaar gelijkwaardig beschermingsniveau.

Bewijs bij inschrijving: Beschrijving van de juridische structuur.  
Kan ook als gunningscriterium: EMVI3 Juridische soevereiniteit  
Waarom: Hoort bij SEAL-3: EU-recht is van toepassing en afdwingbaar.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G11 · basis: baseline · ✓ nagelezen_

### VNG-G32 Inzicht in back-up en herstel

> De leverancier beschrijft hoe back-up en herstel zijn ingericht: frequentie, bewaartermijn, locatie en hersteltijd.

Bewijs bij inschrijving: Beschrijving van back-up en herstel.  
Waarom: De gemeente moet weten hoeveel gegevens ze kwijt kan raken en hoe lang herstel duurt.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G32 · basis: baseline · ✓ nagelezen_

### VNG-G29 Geo-redundantie

> De dienst draait in ten minste twee geografisch gescheiden datacenters binnen de EU, met automatische uitwijk.

Bewijs bij inschrijving: Ontwerp voor noodherstel (DR).  
Waarom: Alleen nodig als een dag uitval niet acceptabel is. Anders is het duur en beperkt het de markt onnodig.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G29 · basis: baseline · ✓ nagelezen_

### BEV-01 Informatiebeveiliging aantoonbaar

> De leverancier toont aan dat zijn informatiebeveiliging is ingericht volgens ISO/IEC 27001 of een gelijkwaardige norm.

Bewijs bij inschrijving: ISO/IEC 27001-certificaat met een passende scope.  
Ook goed: ISAE 3402 type II- of SOC 2-verklaring; of een onderbouwde eigen verklaring (IBD PLC: volstaat bij een lager borgingsniveau).  
Waarom: Vraag 'of gelijkwaardig' en accepteer ander bewijs. Een certificaat is voor een kleine leverancier duur; de Gids Proportionaliteit vraagt alternatieven toe te laten.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 32 (Informatiebeveiliging) en art. 38 (Periodieke derdenverklaring); dit is het bewijs bij inschrijving, de GIBIT regelt de verplichting tijdens het contract · basis: contract · ✓ nagelezen_

### SVB-O2 Privileged access tot infrastructuurbeheer (PAM/PIM)

> Beheeraccounts met verhoogde rechten worden beheerd via privileged access management: persoonsgebonden, tijdelijk toegekend, met sterke authenticatie, en alle handelingen worden gelogd.

Bewijs bij inschrijving: Beschrijving van de PAM-inrichting en een voorbeeld van de logging.  
Waarom: Bij hosting en technisch beheer heeft de leverancier de sleutels van het hele landschap. In de SVB-checklist is dit een aansluitverplichting voor het hele landschap. De toetspunten zijn nog niet door het team nagelezen.  
Aan: hoster · Bron: _Checklists soevereiniteit Profiel A, B en C (SVB, concept), checklist profiel B, O2 Privileged access tot infrastructuurbeheer (PAM/PIM) · basis: referentie · niet nagelezen_

### VNG-P01 Infrastructure as Code

> De infrastructuur is beschreven als code en kan daarmee opnieuw worden opgebouwd, ook bij een andere aanbieder.

Bewijs bij inschrijving: Voorbeeld van de IaC.  
Waarom: Alleen zinvol als je zelf een platform of infrastructuur afneemt.  
Aan: hoster · Bron: _Handreiking Cloud, bijlage 10, P01 · basis: baseline · ✓ nagelezen_

### LOC-01 Gegevens aantoonbaar binnen de EER

> De locatie waar de leverancier gegevens verwerkt en opslaat ligt aantoonbaar binnen de Europese Economische Ruimte. De leverancier meldt een wijziging van locatie vooraf aan de gemeente.

Bewijs bij inschrijving: Beschrijving van de locaties van opslag en verwerking, inclusief hostingpartijen.  
Waarom: De IBD zet dit in de basisset voor alle leveranciers, maar de GIBIT regelt het niet standaard: je moet het zelf opnemen. De AVG verbiedt opslag buiten de EU niet; dit is dus een eis aan de locatie, geen eis aan de herkomst van de leverancier. DICTU, CADA en ABRO rekenen ook metadata, telemetrie en logs mee; wil je dat, scherp de tekst dan aan.  
Aan: dienstverlener · Bron: _Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Contracteisen PLC, H4 normatieve basisset, ketentransparantie (locatie dataverwerking EER) · basis: baseline · ✓ nagelezen_

**Aanvullende kandidaat-eisen uit de bronnen (99, nog niet nagelezen)**

- _Auditrecht_
  - `VNG-G22` Audit door onafhankelijke partijen (Handreiking Cloud)
  - `VNG-G24` Geen beperkingen op toezicht door derden (Handreiking Cloud)
- _Back-up en onafhankelijk herstel_
  - `IBD-B11` Back-up met bescherming tegen ransomware, jaarlijks hersteltest (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-A-TS-02` Back-up en herstelbeleid ingericht (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G33` Back-up en herstel niet afhankelijk van één leverancier (Handreiking Cloud)
  - `VNG-G34` Back-up gescheiden van productie (Handreiking Cloud)
  - `VNG-G36` Data shattering (gescheiden opslag) (Handreiking Cloud)
  - `VNG-G37` Herstel zonder de oorspronkelijke leverancier (Handreiking Cloud)
  - `VNG-G38` Herstel getest buiten de leveranciersomgeving (Handreiking Cloud)
  - `VNG-P06` Hersteltests (Handreiking Cloud)
  - `VNG-P10` Herstel zonder leverancier (Handreiking Cloud)
- _Beveiliging (basis)_
  - `IBD-B04` Toegangsbeheer: unieke accounts, logging en MFA (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-B06` Beleid voor het melden van kwetsbaarheden (CVD) (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-B10` Internet-facing systemen volgens de open standaarden (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N2-03` Versleuteling in rust en transport, netwerksegmentatie (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Certificering (ISO 27001, SOC 2)_
  - `IBD-N2-01` ISO 27001 die de dienst dekt, maximaal 3 jaar oud (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-01` Derdenverklaring (TPM) naast ISO 27001 (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-B-OS-02` SOC 2 Type II of gelijkwaardig, plus CSA CCM-implementatie (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Continuïteit en incidentrespons_
  - `SVB-A-OS-02` Incidentafhandelingsproces ingericht (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-OS-04` Incidentafhandeling, logging en monitoring basisniveau (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-20` Ernstige verstoringen geïdentificeerd voor continuïteitskritieke voorzieningen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-21` Verstoringsscenario's vertaald naar herstel- en escalatieprocedures (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G28` Tijdige informatie bij verstoringen (Handreiking Cloud)
  - `VNG-G31` Crisis- en escalatieprocedures (Handreiking Cloud)
- _Control plane in de EU_
  - `SVB-B-OS-12` Volledige service delivery chain vanuit Europees grondgebied (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G25` Beheer kan onafhankelijk van de leverancier (gescheiden control-plane) (Handreiking Cloud)
  - `VNG-P03` Control-plane onder EU-jurisdictie (Handreiking Cloud)
- _Data-eigendom bij de gemeente_
  - `VNG-G13` Alle data blijft eigendom van de gemeente (Handreiking Cloud)
- _Data-export en portabiliteit_
  - `SVB-A-DS-05` Lifecycle-controls voor data (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G08` Toegang tot configuraties, scripts en technische documentatie (Handreiking Cloud)
  - `WET-ARCH-01` Gegevens blijven toegankelijk en duurzaam te bewaren (Archiefwet)
- _Datalocatie EU/EER_
  - `IBD-N3-04` Alle verwerking binnen de EER, ook back-ups, beheer en sleutels (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-B-DS-08` Klantdata exclusief binnen EU — technisch verifieerbaar (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Datavorderingen betwisten en melden_
  - `VNG-G14` Leverancier betwist externe datavorderingen juridisch en informeert de gemeente (Handreiking Cloud)
- _Eigen organisatie (geen eis aan de leverancier)_
  - `SVB-A-DS-07` BIA en PIA als onderdeel risicoanalyse (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-OS-10` Dreigingsinformatie beoordeeld en gedocumenteerd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Eigendom, zeggenschap, change of control_
  - `SVB-A-OS-06` Eigendom en zeggenschap leverancier inzichtelijk (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-10` Wijzigingen eigendom, zeggenschap en control plane gemeld (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-05` Aanvullende governance bij change of control (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G12` Inzicht in eigendom en zeggenschap (Handreiking Cloud)
- _Exit en migratieplan_
  - `SVB-A-TS-04` Minimaal exitplan aanwezig (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-TS-07` Formeel exit-plan en uitwijkmogelijkheden bij uitbesteding (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-02` Leverancier ondersteunt exit- en retransitiestrategie (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G20` Toetsbaar en uitvoerbaar migratieplan (Handreiking Cloud)
- _Financiële gezondheid leverancier_
  - `SVB-A-OS-08` Financiële status leveranciers periodiek gecontroleerd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Geo-redundantie en uitwijk_
  - `SVB-B-TS-06` Concreet alternatief landingpad voor kritieke onderdelen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-12` Herstel- en doorstartcomponenten benoemd voor continuïteitskritieke voorzieningen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G27` Herstel en uitwijk periodiek getest (Handreiking Cloud)
  - `VNG-G30` Spreiding over gescheiden regio's (binnen de EU, volgens H6) (Handreiking Cloud)
  - `VNG-P05` Geo-redundantie (Handreiking Cloud)
  - `VNG-P11` Parallelle multi-stack voor directe failover (Handreiking Cloud)
- _Logging en monitoring voor de klant_
  - `SVB-A-DS-02` Basislogging ingericht (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-DS-03` Logintegriteit geborgd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-04` Verzwaarde monitoring en logging met herleidbare detectie (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G23` Logging en processen volledig inzichtelijk (Handreiking Cloud)
  - `VNG-P04` Logging en monitoring volledig inzichtelijk (Handreiking Cloud)
- _Multi-vendor en concentratie_
  - `SVB-B-OS-14` Leveranciersconcentratie en financiële gezondheid bewaakt (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-08` Modulaire sourcing en multi-leverancier-aanpak (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G02` Meerdere leveranciers gelijktijdig in te zetten (Handreiking Cloud)
  - `VNG-G04` Kritieke workloads technisch te spreiden over omgevingen (Handreiking Cloud)
  - `VNG-G05` Verkaveling over logisch gescheiden omgevingen (tegen cascade failures) (Handreiking Cloud)
- _Open standaarden en interoperabiliteit_
  - `SVB-B-TS-07` Open standaarden en open-source ter beperking lock-in (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G06` Open standaarden (Handreiking Cloud)
  - `VNG-G10` Geen afhankelijkheid van leveranciersspecifieke componenten (Handreiking Cloud)
- _Privileged access en personeel_
  - `IBD-N2-02` Phishing-resistente authenticatie voor beheerders (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-A-DS-06` Privileged access op data beperkt en gelogd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-03` Privileged access via PAM, herleidbaar naar individuen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-07` Netwerktoegang externe leveranciers risicogestuurd en tijdelijk (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Sleutelbeheer bij de klant_
  - `SVB-B-DS-04` Cryptografiebeleid met sleutelbeheerverantwoordelijkheid (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Subverwerkers en keten_
  - `SVB-B-OS-09` Service delivery chain aantoonbaar inzichtelijk (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G03` Volledig inzicht in infrastructuur, subverwerkers en afhankelijkheden (Handreiking Cloud)
- _Overig_
  - `VNG-G15` EU-by-design als uitgangspunt bij architectuurkeuzes (Handreiking Cloud)
  - `VNG-G21` Niet-EU-oplossing expliciet tijdelijk, periodiek heroverwogen ⚠️ (Handreiking Cloud)
  - `VNG-P02` Toegang tot alle configuraties (Handreiking Cloud)
  - `VNG-P07` Beheer door derden mogelijk (Handreiking Cloud)
  - `VNG-P09` Omgevingen opnieuw op te bouwen (Handreiking Cloud)
- _Overig (data)_
  - `SVB-A-DS-01` Informatiebeveiliging en toegangsbeperking (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-DS-04` Inzicht in verwerkte gegevenscategorieën (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-DS-09` Risicoanalyse, classificatie en cryptografie vastgesteld (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-DS-06` Aanvullende datacontroles waar risico dat vereist (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-DS-10` Classificatie en cryptografie gekoppeld aan workload-risicoanalyse (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Overig (operationeel)_
  - `SVB-A-OS-03` Rollen, verantwoordelijkheden en escalatiepaden vastgelegd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-OS-07` Sourcing-leveringsvorm sluit aan op regieorganisatie (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-OS-09` Incidentbehandeling schriftelijk vastgelegd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-01` Risicoanalyse inclusief statelijke dreigingen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-08` Extra governance op changes, incidenten en noodwijzigingen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-11` Security operations onder voldoende organisatie/EU-regie (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-13` Operationele soevereiniteitseisen in inkoopcriteria (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-18` Beveiligingseisen toegepast bij verwerving en onderhoud (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-19` Doeltreffendheid maatregelen periodiek geëvalueerd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Overig (technologisch)_
  - `SVB-A-TS-03` Kritieke koppelingen en platformafhankelijkheden in kaart (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-TS-05` Leveranciersspecifieke afhankelijkheden zichtbaar gemaakt (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-TS-08` Bedrijfscontinuïteitsbeleid en herstelafspraken vastgesteld (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-A-TS-09` Toegangsbeleid en assetbeheer vastgelegd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-01` Opdrachtspecifieke architectuur beschikbaar (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-03` CSP-beleid voor clouddienstenselectie en -beëindiging (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-04` Hoog-risico kwetsbaarheden versneld gemitigeerd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-10` MFA en beveiligde communicatie op beheer- en supportkanalen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-11` Herstel- en continuïteitsmaatregelen aantoonbaar verbeterd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))

## 4. Gunningscriteria

_Hier kunnen inschrijvers zich onderscheiden. Je beoordeelt een plan of beschrijving; het is geen knock-out._

### EMVI-2 Gunningscriterium: portabiliteit en lock-in

> Beoordeeld worden: het gebruik van open standaarden, de volledigheid en bruikbaarheid van de data-export, en de reproduceerbaarheid van de dienst bij een andere aanbieder (score 1, 3 of 5).

Waarom: Beloont leveranciers die overstappen makkelijk maken, zonder iemand uit te sluiten.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 11, EMVI2 · basis: baseline · ✓ nagelezen_

### EMVI-6 Gunningscriterium: continuïteit en herstel

> Beoordeeld worden: de continuïteitsarchitectuur, de herstelcapaciteit, en de testbaarheid en validatie daarvan (score 1, 3 of 5).

Waarom: Laat leveranciers laten zien hoe goed ze herstel geregeld hebben, in plaats van één oplossing voor te schrijven.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 11, EMVI6 · basis: baseline · ✓ nagelezen_

### KEY-01 Gunningscriterium: wie beheert de sleutels

> Beoordeeld wordt hoe de cryptografische sleutels worden beheerd: door de leverancier, met eigen sleutels van de gemeente (BYOK), met een externe HSM onder controle van de gemeente, of zo dat sleutels de leverancier nooit bereiken (HYOK, met confidential computing).

Waarom: Het rijksbrede cloudbeleid zegt dat bij vertrouwelijke gegevens het sleutelbeheer bij voorkeur niet bij de cloudleverancier ligt. 'Bij voorkeur' is geen eis, dus beloon je het met punten.  
Aan: dienstverlener · Bron: _Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.2.2 Technische toegangsbeveiliging · basis: referentie · ✓ nagelezen_

### PERS-02 Gunningscriterium: Europees beheerpersoneel

> Beoordeeld wordt welk deel van het beheer met privileged access wordt uitgevoerd door personeel in dienst van een EU-entiteit, werkend vanuit Europa, en of dat is geaudit.

Waarom: De herkomst van personeel mag als gunningscriterium meetellen, als knock-out is het riskant.  
Aan: dienstverlener · Bron: _Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2 Exclusief Europees personeel (niveau 3 tot 5) · basis: referentie · ✓ nagelezen_

**Aanvullende kandidaat-eisen uit de bronnen (18, nog niet nagelezen)**

- _Control plane in de EU_
  - `DICTU-5.4.1` EU-infrastructuur en control plane (operationeel) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Data-export en portabiliteit_
  - `DICTU-5.3.1` Interoperabiliteit en portabiliteit (technologie) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Datalocatie EU/EER_
  - `DICTU-5.2.1` Data residency (data en ai) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Datavorderingen betwisten en melden_
  - `DICTU-5.2.3` Juridische toegangsbeveiliging (data en ai) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Eigendom, zeggenschap, change of control_
  - `DICTU-5.1.1` Vestiging (juridisch) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
  - `DICTU-5.1.2` Zeggen- en eigenaarschap (juridisch) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Escrow en continuïteit bij faillissement_
  - `DICTU-5.3.3` Softwaretransparantie (technologie) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Exit en migratieplan_
  - `DICTU-5.3.4` Operationele omkeerbaarheid (technologie) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Multi-vendor en concentratie_
  - `VNG-P08` Inzicht in de onderliggende infrastructuur (Handreiking Cloud)
- _Open source en broncode_
  - `DICTU-5.3.2` Open source (technologie) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Privileged access en personeel_
  - `DICTU-5.4.2` Exclusief Europees personeel (operationeel) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
  - `DICTU-5.5.1` Training, certificering en screening (mens) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Sleutelbeheer bij de klant_
  - `DICTU-5.2.2` Technische toegangsbeveiliging (data en ai) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Subverwerkers en keten_
  - `DICTU-5.4.3` Supply chain resilience (operationeel) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
- _Overig_
  - `DICTU-5.1.3` Toepasselijk recht (juridisch) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
  - `DICTU-5.5.2` Capaciteit en vaardigheden (mens) (Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU))
  - `VNG-G18` Recht op periodieke heroverweging (Handreiking Cloud)
  - `VNG-G19` Leverancier levert informatie om alternatieven te vergelijken (Handreiking Cloud)

## 5. Overeenkomst

_Bepalingen die in het contract komen. Wat al in de GIBIT staat, verklaar je van toepassing in plaats van het opnieuw te eisen._

### WET-AVG-01 Verwerkersovereenkomst

> De leverancier sluit een verwerkersovereenkomst die voldoet aan artikel 28 lid 3 AVG (bij voorkeur de standaard verwerkersovereenkomst gemeenten).

Of: GIBIT art. 31 (Verwerkersrelatie) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Verwerkt een leverancier persoonsgegevens voor de gemeente, dan is een verwerkersovereenkomst wettelijk verplicht.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 3 · basis: wet · ✓ nagelezen_

### WET-AVG-02 Subverwerkers alleen met toestemming

> De leverancier schakelt geen andere verwerker in zonder voorafgaande schriftelijke toestemming van de gemeente, en meldt voorgenomen wijzigingen.

Of: GIBIT art. 31 (Verwerkersrelatie, via de verwerkersovereenkomst) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: De gemeente moet weten wie er nog meer bij de persoonsgegevens kan, ook bij de hoster.  
Aan: dienstverlener · Bron: _Algemene verordening gegevensbescherming (AVG / GDPR), art. 28 lid 2 · basis: wet · ✓ nagelezen_

### WET-DA-01 Overstapvoorwaarden in het contract

> Het contract legt de overstaprechten schriftelijk vast, met ten minste: een opzegtermijn voor het starten van de overstap van hoogstens twee maanden; een volledige specificatie van de gegevens die worden overgedragen (ten minste alle exporteerbare data); en een termijn van ten minste 30 kalenderdagen om gegevens op te vragen na de overgangsperiode.

Waarom: De Dataverordening verplicht aanbieders van clouddiensten dit in het contract te zetten. De gemeente hoeft er niet om te onderhandelen, maar moet wel controleren dat het erin staat. Let op: GIBIT 2025 art. 29 regelt het exitplan en de overstap, maar noemt deze termijnen niet. Neem ze daarom ook bij gebruik van de GIBIT expliciet op.  
Aan: dienstverlener · Bron: _Data Act (EU), art. 25 lid 1 en lid 2 onder d, e en g · basis: wet · ✓ nagelezen_

### VNG-G09 Exitplan vooraf geregeld

> Exit en migratie zijn vooraf contractueel geregeld, inclusief ondersteuning door de leverancier.

Of: GIBIT art. 29 (Exit-plan, overstap, beperkte voortzetting) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Een exitplan maak je bij het begin, niet als het misgaat.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G09 · basis: baseline · ✓ nagelezen_

### VNG-G26 Continuïteit en incidentafhandeling met responstijden

> Continuïteit en incidentafhandeling zijn contractueel geregeld, inclusief responstijden en hersteltijden.

Waarom: Basis voor elke dienst, en nodig om de wettelijke termijnen te halen.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G26 · basis: baseline · ✓ nagelezen_

### VNG-G35 Herstel aantoonbaar getest

> De leverancier test het herstel van de dienst ten minste jaarlijks en deelt de uitkomst met de gemeente.

Kan ook als gunningscriterium: EMVI6 Continuïteit en herstel  
Waarom: Een back-up die nooit is teruggezet, is een hoop, geen garantie.  
Aan: dienstverlener · Bron: _Handreiking Cloud, bijlage 10, G35 · basis: baseline · ✓ nagelezen_

### GIBIT-25 Software Bill of Materials (SBOM)

> De leverancier onderhoudt een SBOM van de geleverde software en stelt die kosteloos beschikbaar.

Of: GIBIT art. 25 (Software Bill of Materials) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Laat zien welke onderdelen van derden in de software zitten, zodat je bij een kwetsbaarheid snel weet of je geraakt bent.  
Aan: softwaremaker · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25 · basis: contract · ✓ nagelezen_

### GIBIT-26 Overname van de leverancier

> Na een overname van de leverancier blijft de leverancier aan alle contractuele eisen voldoen, en blijft de continuïteit geborgd.

Of: GIBIT art. 26 (Overname van onderneming) van toepassing verklaren, als je de GIBIT gebruikt  
Waarom: Een overname door een partij buiten de EU kan de afspraken over locatie en zeggenschap ongemerkt veranderen.  
Aan: dienstverlener · Bron: _GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1 · basis: contract · ✓ nagelezen_

### PERS-01 Beheer met toegang tot gegevens vanuit de EER en onder EU-recht

> Beheerwerkzaamheden met toegang tot gegevens van de gemeente worden uitgevoerd vanuit de EER door personeel dat onder EU-recht werkt. De leverancier legt vast dat een autoriteit buiten de EU/EER hem niet kan dwingen beheertoegang te verlenen, en meldt uitzonderingen vooraf.

Waarom: DICTU vraagt uitsluitend EU-burgers. Dat is een eis aan de herkomst van personen en is juridisch riskant. Dit is het effect waar het om gaat, zonder naar nationaliteit te vragen.  
Aan: dienstverlener · Bron: _Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU), 5.4.2, functioneel geherformuleerd (zie bronnen/regels-informatie-naar-eis.md, herkomstladder, trede 1) · basis: referentie · ✓ nagelezen_

### BIO-EXIT Exitstrategie in elk contract

> Het contract bevat een uitgewerkte exitstrategie: welke gegevens, configuratie en documentatie bij het einde worden overgedragen, in welk formaat, binnen welke termijn, en welke medewerking de leverancier daarbij verleent.

Waarom: De BIO2 maakt een uitgewerkte exitstrategie een vast onderdeel van elk contract, ongeacht het niveau of het dienstmodel. Bij een clouddienst vanaf SEAL-2 vult VNG-G09 dit verder in; met de GIBIT activeer je art. 29 met de IBD-brief B.  
Aan: dienstverlener · Bron: _Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.06 · basis: baseline · ✓ nagelezen_

### AUDIT-01 Periodiek auditrecht, ook zonder aanleiding

> Opdrachtgever mag ten minste jaarlijks de naleving van de beveiligingsverplichtingen laten controleren door een onafhankelijke deskundige, zonder dat daarvoor gerede twijfel over de nakoming nodig is. De leverancier verleent daaraan medewerking.

Waarom: De BIO2 vraagt dat je zelf kunt controleren, ook ter validatie van wat de leverancier rapporteert. GIBIT art. 28.3 staat een controle pas toe bij gerede twijfel of een gerechtvaardigd belang. De GIBIT dekt dit dus maar deels: neem het ook met de GIBIT als eigen bepaling op. De IBD heeft hiervoor brief D.  
Aan: dienstverlener · Bron: _Baseline Informatiebeveiliging Overheid 2 (BIO2), BIO2 v1.3, overheidsmaatregel 5.20.04; vgl. GIBIT 2025 art. 28.3 en IBD GIBIT-activeringstemplates PLC v1.0, brief D · basis: baseline · ✓ nagelezen_

**Aanvullende kandidaat-eisen uit de bronnen (38, nog niet nagelezen)**

- _AI: datagebruik en modellen_
  - `SVB-B-DS-07` AI-diensten: datagebruik contractueel en technisch beheerst (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Auditrecht_
  - `IBD-B12` Recht op een externe audit (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N2-05` Jaarlijks auditrecht, ook zonder aanleiding (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-09` Auditrecht per kwartaal (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-A-OS-01` Jaarlijkse leverancierscontrole en auditrecht (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-06` Jaarlijkse leveranciersbeoordeling op IB-eisen (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Beveiliging (basis)_
  - `IBD-B01` Schriftelijke beveiligingsafspraken en GIBIT van toepassing (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-B07` Kwetsbaarheidsbeheer en patchen (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-07` Jaarlijkse onafhankelijke whitebox-pentest (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Continuïteit en incidentrespons_
  - `IBD-B08` Incidenten binnen 24 uur melden (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N2-04` Getest BCP en DRP, RTO maximaal 24 uur, 99,5% beschikbaar (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-B-OS-22` Ketenafspraken over escalatie en herstelondersteuning (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Datalocatie EU/EER_
  - `SVB-A-DS-03` Verwerking en datalocatie contractueel herleidbaar (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-DS-01` Data inclusief metadata binnen EER — contractueel en technisch (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `WET-AVG-04` Doorgifte buiten de EU alleen onder de voorwaarden van de AVG (Algemene verordening gegevensbescherming (AVG / GDPR))
- _Datavorderingen betwisten en melden_
  - `WET-DA-02` Maatregelen tegen toegang door overheden van derde landen (Data Act (EU))
- _Eigen organisatie (geen eis aan de leverancier)_
  - `SVB-A-DS-08` Monitoring opslag overheidsdata door externe leveranciers (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Eigendom, zeggenschap, change of control_
  - `IBD-N2-06` Melden van een wijziging in eigendom of zeggenschap (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-05` Zeggenschapswijziging 90 dagen vooraf, met ontbindingsrecht (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Escrow en continuïteit bij faillissement_
  - `IBD-N3-03` Escrow voor broncode en encryptiesleutels (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Exit en migratieplan_
  - `IBD-B09` Data retour in open formaat en bevestigde vernietiging (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-N3-02` Exit-plan uitgewerkt en jaarlijks getest (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-A-TS-01` Exit-strategie vastgelegd in contract (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-TS-09` Lock-in actief beperkt via portabiliteit en overdraagbaarheid (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `VNG-G17` Geen contractuele blokkades voor overstap (Handreiking Cloud)
- _Geo-redundantie en uitwijk_
  - `IBD-N3-08` RTO maximaal 4 uur, geo-redundant, 99,9% beschikbaar (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Logging en monitoring voor de klant_
  - `IBD-N3-06` SOC 24/7 en SIEM-koppeling met de gemeente (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Multi-vendor en concentratie_
  - `VNG-G01` Contract laat andere leveranciers toe, geen afhankelijkheid van één partij (Handreiking Cloud)
- _Open standaarden en interoperabiliteit_
  - `SVB-A-TS-06` Gebruik van standaarden en interoperabiliteit geborgd (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Privileged access en personeel_
  - `IBD-B05` Screening van personeel met toegang (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
- _Sleutelbeheer bij de klant_
  - `SVB-B-DS-02` Sleutelbeheer onder regie organisatie of goedgekeurde derde (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Subverwerkers en keten_
  - `IBD-B02` SBOM bijgehouden en kosteloos beschikbaar (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `IBD-B03` Ketentransparantie: subverwerkers, cloudketen en datalocatie (Proportioneel Leveranciers- en Contractmanagement (PLC), IBD)
  - `SVB-B-OS-05` Ketentransparantie toeleveranciers verplicht (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-OS-17` Toeleveranciersbeveiliging aantoonbaar beoordeeld (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Overig (data)_
  - `SVB-B-DS-05` Aanvullende transparantie bij support- en beheerdata-toegang (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
  - `SVB-B-DS-09` Aanvullende contracteisen bij vitale diensten of bijzondere gegevens (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))
- _Overig (operationeel)_
  - `SVB-A-OS-05` Jurisdictionele context beoordeeld (Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie))

## 6. Verantwoording voor het aanbestedingsdossier

_Wat je bewust niet vraagt, en waarom. Daarmee onderbouw je dat je eisen proportioneel zijn._

- `VNG-S05` Dienst blijft beschikbaar tijdens de exitfase: geldt alleen als dienstmodel = saas (hier: iaas)

- `GEZ-01` Gegevens per deelnemer gescheiden en apart over te dragen: geldt alleen als gezamenlijke_inkoop = ja (hier: nee)

- `VNG-S03` Inzicht in subverwerkers en locaties: geldt alleen als dienstmodel = saas (hier: iaas)

- `VNG-S09` Wijzigingen in subverwerkers actief melden: geldt alleen als dienstmodel = saas (hier: iaas)

- `KETEN-01` Eisen gelden ook voor de hoster: geldt alleen als hosting_door_derde = ja (hier: nee)

- `RES-01` Bij een reseller liggen de eisen bij de softwaremaker en de hoster: geldt alleen als rol_leverancier = reseller (hier: dienstverlener)

- `GIBIT-39` Continuïteit bij faillissement van de leverancier: geldt alleen als dienstmodel = saas (hier: iaas)

- `VNG-S04` Toegang van de leverancier beperkt, gecontroleerd en gelogd: geldt alleen als dienstmodel = saas (hier: iaas)

- `FUNC-01` Nieuwe functies met gegevensdeling staan standaard uit: geldt alleen als dienstmodel = saas (hier: iaas)

- `APP-01` Gegevens van verbonden apparaten toegankelijk voor de gemeente: geldt alleen als verbonden_apparaten = ja (hier: nee)

- 45 kandidaat-eisen uit de bronnen passen niet bij dit niveau of deze scope.

## Bronnen van dit advies

- **Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie)**: 70 kandidaat
- **Handreiking Cloud**: 11 nagelezen, 40 kandidaat
- **Proportioneel Leveranciers- en Contractmanagement (PLC), IBD**: 1 nagelezen, 29 kandidaat
- **GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT)**: 3 nagelezen, 19 via een GIBIT-artikel
- **Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU)**: 3 nagelezen, 15 kandidaat
- **European Cloud Sovereignty Framework (SEAL levels)**: onderliggend bij 18
- **Baseline Informatiebeveiliging Overheid 2 (BIO2)**: 2 nagelezen, onderliggend bij 13
- **Cyberbeveiligingswet (Cbw, Dutch implementation of NIS2)**: 1 kandidaat, onderliggend bij 11
- **Rijksbrede handreiking IT-sourcing (BZK)**: onderliggend bij 10
- **Algemene Beveiligingseisen voor Rijksoverheidsopdrachten (ABRO 2026)**: onderliggend bij 8
- **Algemene verordening gegevensbescherming (AVG / GDPR)**: 3 nagelezen, 1 kandidaat
- **EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement**: onderliggend bij 4
- **Wet weerbaarheid kritieke entiteiten (Wwke, Dutch implementation of the EU CER directive)**: onderliggend bij 4
- **Data Act (EU)**: 1 nagelezen, 1 kandidaat
- **Checklists soevereiniteit Profiel A, B en C (SVB, concept)**: 1 nagelezen
- **Archiefwet**: 1 kandidaat
- **Aanbestedingswet 2012 and Aanbestedingsbesluit**: 1 regel(s)
- **Gids Proportionaliteit, 3e herziening**: 1 regel(s)

Ook geraadpleegd, zonder bijdrage aan dit advies:

- Handreiking Soevereiniteitsprofielen (SVB, hackathonversie) (regels): Koppeling profiel A/B/C aan SEAL-2/3/4 (§2.4.1, indicatief), stelknoppen en workloadfamilies.
- ATLAS (Assessment Tool voor Leveranciers, Autonomie en Soevereiniteit), SVB (onderliggend): Bron van data/svb-maatregelen.yaml.
- BIO2 kritieke processen gemeenten (IBD) (achtergrond): Lijst van kritieke processen met RTO/RPO: bruikbaar om de vraag naar continuïteit te onderbouwen; nog niet als vraag uitgewerkt.
- Uitvoeringswet Algemene verordening gegevensbescherming (UAVG) (achtergrond): Geen aanvullende eis voor de inkoop gevonden boven op de AVG.
- Wet basisregistratie adressen en gebouwen (Wet BAG) (wet): Art. 31 jo. 17: aansluiting op de landelijke voorziening, termijn van een werkdag.
- NIS2 directive (EU) 2022/2555 (onderliggend): Omgezet in de Cbw; via de Cbw toegepast.
- Critical Entities Resilience directive (EU) 2022/2557 (onderliggend): Omgezet in de Wwke.
- Directive 2014/24/EU on public procurement (achtergrond): Omgezet in de Aanbestedingswet 2012.
- PIANOo: Aanbesteden en derde landen (regels): Herkomst van de leverancier nooit als knock-out: de kwaliteitscheck weigert zo'n eis.
- Rijksbreed cloudbeleid (revision of 3 July 2026) (achtergrond): Rijksbeleid; geen eisen voor gemeenten.
- De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI) (achtergrond): Visie van toezichthouders; geen eisen.
- VNG position paper Digitale autonomie (eisen): Positie van de VNG. Levert één eis (FUNC-01: nieuwe functies met gegevensdeling staan standaard uit) en de onderbouwing van de vraag naar de hoster.
- DPIA framework (achtergrond): Model DPIA Rijksdienst: genoemd bij de DPIA-eis (WET-AVG-03).
- GEMMA (Gemeentelijke Model Architectuur) (achtergrond): Architectuur; de S1-S4-indeling staat in de samenvatting van de Handreiking cloud.
- Quick scan soevereiniteit (Gemeente Venlo / VNG) (eisen): De quick scan zelf is niet uitgewerkt; de VNG-pagina waarop hij staat levert het aandachtspunt over korte looptijden (LOOP-01).
- HenT tender (Hosting en Technisch applicatiebeheer), gemeente Amsterdam (achtergrond): Casus (TenderNed); gebruikt als testcasus.
- PIANOo Expertisecentrum Aanbesteden (achtergrond): Algemene inkoopkennis.

Niet gebruikt: Kadernota bestuurlijke bandbreedtes digitale voorzieningenplaatsing (SVB, concept) (Alleen gedeeld via Alkemio; mag niet in de repository of de tool.); AI Act (EU) (Nog niet uitgewerkt; de AI-vraag gebruikt nu een SVB-maatregel.); Cyber Resilience Act (EU) (Nog niet uitgewerkt; de verplichtingen gelden gefaseerd. SBOM en CVD komen nu via de IBD en de GIBIT.); Digital Operational Resilience Act (DORA) (Geldt voor de financiële sector, niet voor gemeenten.); Wet open overheid (Woo) (Nog niet uitgewerkt.); Cloud and AI Development Act (CADA, EU proposal) (Voorstel van de Commissie, nog geen geldend recht.); Handreiking exitstrategie en tijdlijnen / technologierisico's (Niet openbaar gevonden; exit komt nu via VNG, IBD, GIBIT en Data Act.); VNG handreiking Eisen aan gemeentelijke cloudvoorzieningen (with PvE and award criteria, incl. PaaS / IaaS) (Nog niet uitgewerkt; overlapt naar verwachting met de Handreiking cloud.); NORA (Nederlandse Overheid Referentie Architectuur) (Architectuurkader; geen eisen voor deze tool.); Volwassenheidsmodel Digitale Autonomie (DACC) (Bonusvraag van de challenge; niet uitgewerkt.); Referentiekader digitale autonomie (BZK) (Niet uitgewerkt.); Requirement library of the DACC procurement-requirements tool (Lijst van tools; geen eisen.)

## Antwoorden waarop dit advies rust

- Wat koop je: software die de leverancier voor je draait (SaaS), een platform of infrastructuur, of alleen licenties? **iaas**
- Verwerkt de dienst persoonsgegevens? Denk ook aan gebruikersaccounts, dossiers, notities en logbestanden. **ja**
- Worden met deze dienst basisregistraties bijgehouden? Kies alles wat van toepassing is. **onbekend**
- Wat doet de partij die je contracteert: levert en draait zij de dienst, maakt zij de software, of verkoopt zij alleen door (reseller)? **dienstverlener**
- Gaat het om gevoelige persoonsgegevens: medische gegevens, strafrechtelijke gegevens, of andere bijzondere categorieën? **ja**
- Krijgt de leverancier beheertoegang tot systemen of gegevens (bijvoorbeeld voor hosting, technisch beheer of support)? **ja**
- Sluit je een raamovereenkomst waaronder later losse opdrachten (nadere overeenkomsten) worden geplaatst? **onbekend**
- Koop je samen met andere organisaties in (bijvoorbeeld andere gemeenten of GGD's)? **nee**
- Neem je de GIBIT 2025 op als inkoopvoorwaarden? **onbekend**
- Hoe erg is het als de dienst een werkdag niet werkt? **hoog**
- Zit er AI in de dienst (bijvoorbeeld een taalmodel of automatische classificatie)? **onbekend**
- Draait de leverancier de dienst in een eigen datacenter, of bij een ander bedrijf (bijvoorbeeld een grote cloudaanbieder)? **nee**
- Wat is de geraamde opdrachtwaarde in euro's, exclusief btw, over de hele looptijd? **153400000**
- Is dit proces kritiek of vitaal: staat het op de IBD-lijst van kritieke processen, of is het een vitaal proces onder de Wwke? **onbekend**
- Gaat het om gerubriceerde informatie of om gegevens die de nationale veiligheid raken? **onbekend**
- Kan de leverancier, zijn moederbedrijf, een onderaannemer, het beheer of het support onder recht van een land buiten de EU/EER vallen? **onbekend**
- Bestaat er een reëel alternatief als je van leverancier wilt wisselen? **onbekend**
- Kun je gegevens en configuratie eenvoudig meenemen naar een andere leverancier? **onbekend**
- Krijgt de leverancier directe toegang tot een bronsysteem (zoals een basisregistratie) of tot het BSN, of wordt de dienst een single point of failure? **onbekend**
- Welk basisbeveiligingsniveau (BBN) heeft het proces? **onbekend**
- Bevat de scope apparaten of sensoren die gegevens genereren (bijvoorbeeld camera's, verkeerssensoren of energiemeters)? **nee**

