# Soevereiniteit in de aanbesteding: Standaardprogrammatuur via een reseller, GGD Hollands Noorden (met de aannames uit gouden/)

Dit advies gaat alleen over soevereiniteit. Gewone informatiebeveiliging (BIO2, MFA, patchen, ISO 27001) en privacy zonder doorgifte vallen erbuiten.

**SEAL-2** · 12 bouwstenen opnemen, 0 nog uit te zoeken, 32 niet nodig.

## Vóór publicatie

_Wat je zelf vastlegt voordat de aanbesteding de markt op gaat._

### Vóór publicatie: stem af of een DPIA nodig is  `B-DPIA` · V1 Wie kan erbij?

> Stem met de privacy officer af of een DPIA nodig is (verplicht bij hoog risico, AVG art. 35); de uitkomst kan extra eisen geven.

**Waarom:** Er worden persoonsgegevens verwerkt. Dit advies gaat alleen over soevereiniteit; of een DPIA nodig is en wat eruit volgt, bepaalt de privacy officer.

**Bronnen:** Algemene verordening gegevensbescherming (AVG / GDPR), art. 35 (gegevensbeschermingseffectbeoordeling)

### Vóór publicatie: kiezen hoe je zware eisen toepast bij processen van verschillende zwaarte  `B-DIFFERENTIATIE` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap? V3 Waar staan en lopen de gegevens en de controle? V4 Kun je weg? V5 Kun je doordraaien?

> Je hebt de vragen beantwoord voor het zwaarste proces, en dat leidt tot zware eisen. Beslis vóór publicatie hoe je die toepast: (1) voor de hele dienst: het eenvoudigst, maar mogelijk disproportioneel voor de lichtere processen; (2) alleen voor de gegevens en functies van het zware proces, in één contract: dan moet de leverancier dat aantoonbaar kunnen scheiden; of (3) in een apart perceel. Gedeelde functies, zoals identiteit en toegang, sleutelbeheer, logging, back-up en e-mail, krijgen de zwaarte van het zwaarste proces dat ze gebruikt (SVB, Handreiking Soevereiniteitsprofielen §2.3 en §2.4).

**Waarom:** Processen van verschillende zwaarte en zware eisen: de SVB beoordeelt onderdelen afzonderlijk, zodat niet alles zwaar wordt door één proces, en zware onderdelen niet worden weggemiddeld.

**Bronnen:** Handreiking Soevereiniteitsprofielen (SVB, hackathonversie), §2.3 (workloads en componenten afzonderlijk duiden) en §2.4

## Programma van Eisen

_Eisen waaraan de oplossing moet voldoen (knock-out)._

### Softwarestuklijst (SBOM) en afhankelijkheden  `B-SBOM` · V1 Wie kan erbij? V4 Kun je weg?

> Opdrachtnemer stelt een actuele softwarestuklijst (SBOM, in SPDX- of CycloneDX-formaat) beschikbaar van de software die hij levert of voor de dienst gebruikt, met de belangrijkste afhankelijkheden en hun leveranciers, en werkt die bij elke ingrijpende wijziging bij.

**Waarom:** De software draait bij jou: je moet zelf kunnen zien uit welke componenten hij bestaat en van wie die komen. De CRA verplicht de fabrikant een SBOM op te stellen, maar niet om hem aan jou te geven (bijlage II): vraag hem dus.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 25; Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; Cyber Resilience Act (EU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 2 passage(s), nog niet nagelezen

### Afbakening: voor welke processen de dienst is, en welke eisen per proces gelden  `B-AFBAKENING` · V1 Wie kan erbij? V2 Onder welk recht, en bij wie ligt de zeggenschap? V3 Waar staan en lopen de gegevens en de controle? V4 Kun je weg? V5 Kun je doordraaien?

> Opdrachtgever gebruikt de dienst voor deze processen: [processen]. In bijlage [nummer] staat per proces de classificatie (proceskritikaliteit, BIV en SEAL-niveau). Een eis in dit programma die een proces noemt, geldt alleen voor de gegevens en functies van dat proces; de andere eisen gelden voor de hele dienst.

**Waarom:** Processen van verschillende zwaarte: de inschrijver moet weten welke eisen voor welk deel gelden, anders kan hij er niet op inschrijven en kun je ze niet afdwingen.

**Bronnen:** Handreiking Soevereiniteitsprofielen (SVB, hackathonversie), §2.3 (workloads en componenten afzonderlijk duiden) en §2.4

### Volledige export in een open formaat, op elk moment  `B-EXPORT` · V4 Kun je weg?

> Opdrachtgever kan op elk moment, zonder extra kosten, al zijn gegevens inclusief metadata exporteren in een gedocumenteerd, open en machineleesbaar formaat.

**Waarom:** Zonder export kun je niet weg, ook niet bij software die bij jou draait (VNG G07; DICTU 5.3.1). De gegevens zijn van de gemeente.

**Bronnen:** Handreiking Cloud, bijlage 10, G07; Archiefwet: 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 5 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; Wet open overheid (Woo): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (3 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (eis): “Opdrachtnemer moet de opdrachtgever de mogelijkheid bieden alle gegevens die worden bewaard in de SaaS-applicatie geautomatiseerd, middels standaard functionaliteit (dus geen aanvullend maatwerk) en zonder tussenkomst van de aanbieder te kunnen ophalen gebruikmakend van open standaarden. (zie https://www.forumstandaardisatie.nl/open-standaarden) De actualiteit van deze beschikbaar gestelde gegevens komt overeen met …” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
- _ARBIT-2022 art. 32.3_ (contractclausule): “Na afloop van de Overeenkomst retourneert of vernietigt Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever ter hand gestelde documenten, boeken, bescheiden en andere zaken (waaronder begrepen gegevensdragers). Wederpartij informeert Opdrachtgever indien wettelijke voorschriften het onverwijld vernietigen naar haar mening verhinderen.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARBIT-2022 art. 32.4_ (contractclausule): “Na afloop van de Overeenkomst retourneert of wist Wederpartij, dit naar keuze van Opdrachtgever, onverwijld alle haar door Opdrachtgever verstrekte, en op basis daarvan in opdracht van Opdrachtgever, gegenereerde gegevens, inclusief persoonsgegevens. Wederpartij zorgt ervoor dat, vanaf het door Opdrachtgever bepaalde moment en, indien toepasselijk, niet eerder dan na retournering, deze gegevens van haar systemen en …” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)

### Open standaarden en interoperabiliteit  `B-STANDAARDEN` · V4 Kun je weg?

> De oplossing ondersteunt de open standaarden die voor dit domein gelden (pas-toe-of-leg-uit-lijst van het Forum Standaardisatie) en biedt gedocumenteerde koppelvlakken zonder extra licentie.

**Waarom:** Open standaarden maken overstappen en koppelen mogelijk; ze verminderen lock-in.

**Bronnen:** European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1 passage(s), nog niet nagelezen; GEMMA (Gemeentelijke Model Architectuur): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 2 passage(s), nog niet nagelezen; NORA (Nederlandse Overheid Referentie Architectuur): 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 2 passage(s), nog niet nagelezen; De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1 passage(s), nog niet nagelezen; VNG position paper Digitale autonomie: 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (11 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _Gemeente Den Helder, Datafundament gemeente Den Helder_ (eis): “De Opdrachtnemer past de relevante open standaarden van Forum Standaardisatie toe volgens het geldende ‘’pas toe of leg uit’’-regime.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/440652)
- _Gemeente Montfoort, Gemeente Montfoort - Financieel Systeem_ (eis): “Binnen de architectuur van opdrachtgever wordt gebruik gemaakt van de 'Pas toe of leg uit'-lijst van het forum standaardisatie (zie https://www.forumstandaardisatie.nl/open-standaarden/verplicht). Voor zover voor de SaaS-applicatie van toepassing is, dient te worden voldaan aan deze standaarden.” [bron](https://www.tenderned.nl/aankondigingen/overzicht/451800)
- _Gemeente Zevenaar, Applicatie Schuldhulpverlening  _ (eis): “De applicatie moet voldoen aan de relevante open standaarden zoals opgenomen op de 'pas toe of leg uit'-lijst van het Forum Standaardisatie (https://www.forumstandaardisatie.nl/).” [bron](https://www.tenderned.nl/aankondigingen/overzicht/412980)
- _… en 8 meer in de voorwaardendatabank (`data/voorwaarden.yaml`)._

### Beveiligingsupdates gedurende een vaste ondersteuningstermijn  `B-UPDATES` · V4 Kun je weg? V5 Kun je doordraaien?

> Opdrachtnemer vermeldt de ondersteuningstermijn waarin hij kosteloos beveiligingsupdates levert (ten minste vijf jaar, CRA art. 13 lid 8), meldt het einde van de ondersteuning ten minste twaalf maanden vooraf en geeft inzicht in de roadmap en levenscyclus van het product.

**Waarom:** Software die bij jou draait, is zo lang bruikbaar als de leverancier hem bijwerkt. De CRA legt de termijn op aan de fabrikant; in het contract maak je hem afdwingbaar en voorkom je dat je vastzit aan onveilige software (VNG EMVI4: roadmap en levenscyclus).

**Bronnen:** Cyber Resilience Act (EU): 2 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen

### Geen uitschakeling op afstand  `B-OP-AFSTAND` · V5 Kun je doordraaien?

> Opdrachtnemer beschrijft welke functies de werking op afstand kunnen uitschakelen of beperken, inclusief licentiecontrole en updates, en hoe opdrachtgever die kan blokkeren of uitstellen. Licentievalidatie werkt ten minste [30] dagen zonder verbinding door.

**Waarom:** Hoog risico bij licenties: vrijwel alle standaardsoftware controleert de licentie en haalt updates op, dus een verbod sluit de markt uit. Wel wil je weten wat er op afstand kan en het kunnen blokkeren of uitstellen (ECSF SOV-1: doordraaien bij een verzoek tot staken; CADA bijlage II 2.1 (i) en (j)).

**Bronnen:** Cloud and AI Development Act (CADA, EU proposal): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen

## Overeenkomst

_Bepalingen in de (concept)overeenkomst._

### Bij een reseller: eisen bij de maker of aanbieder  `B-RESELLER` · V1 Wie kan erbij?

> De reseller toont aan dat de maker of aanbieder van de software of dienst zich verbindt aan de soevereiniteitseisen uit deze overeenkomst, en legt de relevante voorwaarden van de maker over.

**Waarom:** Een reseller draait niets en kan zelf niet aan de eisen voldoen; ze moeten bij de maker terechtkomen (IBD PLC §2.2).

**Bronnen:** Proportioneel Leveranciers- en Contractmanagement (PLC), IBD, Classificatieproces PLC, §2.2 Ketenpositie

### Overname of wijziging van zeggenschap melden, met recht op beëindiging  `B-OVERNAME` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Opdrachtnemer meldt een voorgenomen overname of wijziging in zeggenschap (ook van zijn moeder of een kritieke onderaannemer) vooraf. Als daardoor de soevereiniteitseisen niet meer worden nageleefd of het risico op toegang onder niet-EU-recht toeneemt, mag opdrachtgever de overeenkomst beëindigen en de exitregeling inroepen.

**Waarom:** Een overname kan de jurisdictie van de leverancier van de ene op de andere dag veranderen (GIBIT art. 26; VNG G12). Geldt voor elk dienstmodel: ook support op licenties kan wegvallen.

**GIBIT:** art. 26 (Overname van onderneming) regelt dit deels: verklaar het van toepassing en vul aan.

**Bronnen:** GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT), GIBIT 2025, art. 26.1; Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 2 passage(s), nog niet nagelezen; Digital Operational Resilience Act (DORA): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen; Handreiking Cloud: 1 passage(s), nog niet nagelezen; Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 2 passage(s), nog niet nagelezen; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 6 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARBIT-2022 art. 30.3_ (contractclausule): “Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk ontbinden, indien Wederpartij (voorlopige) surseance van betaling aanvraagt, Wederpartij zijn faillissement aanvraagt of in staat van faillissement wordt verklaard, de onderneming van Wederpartij wordt ontbonden, Wederpartij zijn onderneming staakt, sprake is van een ingrijpende …” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)
- _ARVODI-2025 art. 21.3_ (contractclausule): “Opdrachtgever kan zonder voorafgaande aanmaning of ingebrekestelling met onmiddellijke ingang buiten rechte de Overeenkomst schriftelijk of per e-mail ontbinden, als: a. Opdrachtnemer (voorlopige) surseance van betaling aanvraagt of Opdrachtnemer (voorlopige) surseance van betaling wordt verleend, b. Opdrachtnemer faillissement aanvraagt of in staat van faillissement wordt verklaard, c. de onderneming van …” [bron](https://wetten.overheid.nl/BWBR0050901/2025-03-29)

### Nederlands recht en Nederlandse rechter  `B-RECHT` · V2 Onder welk recht, en bij wie ligt de zeggenschap?

> Op de overeenkomst is Nederlands recht van toepassing; geschillen worden voorgelegd aan de bevoegde Nederlandse rechter. Algemene voorwaarden van opdrachtnemer zijn niet van toepassing.

**Waarom:** Het recht van het contract bepaalt waar je je recht haalt (DICTU 5.1.3). Standaard bij iedere aanbesteding, maar bij leveranciersvoorwaarden van buiten de EER geen vanzelfsprekendheid.

**Bronnen:** Baseline Informatiebeveiliging Overheid 2 (BIO2): 1 passage(s), nog niet nagelezen; Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 1 passage(s), nog niet nagelezen; European Cloud Sovereignty Framework (SEAL levels): 1 passage(s), nog niet nagelezen

**Zo vragen anderen het** (2 voorbeelden uit echte aanbestedingen en modelvoorwaarden; ter inspiratie, geen norm):

- _ARVODI-2025 art. 32.2_ (contractclausule): “Op de Overeenkomst is uitsluitend Nederlands recht van toepassing.” [bron](https://wetten.overheid.nl/BWBR0050901/2025-03-29)
- _ARBIT-2022 art. 37.2_ (contractclausule): “Op de Overeenkomst is Nederlands recht van toepassing met uitdrukkelijke uitsluiting van regels van internationaal privaatrecht waaronder het Weens Koopverdrag.” [bron](https://wetten.overheid.nl/BWBR0047124/2022-09-10)

### Als het gebruik zwaarder wordt: de eisen van het zwaardere niveau gaan gelden  `B-HERCLASSIFICATIE` · V1 Wie kan erbij? V3 Waar staan en lopen de gegevens en de controle? V5 Kun je doordraaien?

> Gaat opdrachtgever de dienst gebruiken voor een proces met een zwaardere classificatie, of wordt een proces zwaarder geclassificeerd, dan gelden voor de gegevens en functies van dat proces de eisen van dat niveau. Opdrachtnemer werkt mee aan de herbeoordeling en past de maatregelen toe tegen de voorwaarden en tarieven in bijlage [nummer]. Gedeelde functies (identiteit en toegang, sleutelbeheer, logging, back-up) volgen steeds het zwaarste proces dat ze gebruikt.

**Waarom:** Processen van verschillende zwaarte: het advies is afgestemd op het huidige gebruik. Komt er een zwaarder proces bij, dan moeten de eisen meegroeien zonder nieuwe aanbesteding.

**Bronnen:** Handreiking Soevereiniteitsprofielen (SVB, hackathonversie), §2.3 (workloads en componenten afzonderlijk duiden) en §2.4; Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie), B-DS-10 (classificatie gekoppeld aan de workload-risicoanalyse; wijzigingen beheerst en herleidbaar). Het mechanisme in de overeenkomst is een keuze van het team.

## Overwogen en niet nodig

- Datalocatie in de EER: De leverancier heeft geen gegevens in handen.
- Beheeromgeving (control plane) en support in de EER: Bij SaaS zonder hoog risico valt dit onder de datalocatie; bij licenties is er geen beheeromgeving bij de leverancier.
- Verwerkersovereenkomst: Geen persoonsgegevens bij de leverancier.
- Subverwerkers en keten inzichtelijk, wijzigingen melden: De leverancier heeft geen gegevens in handen.
- Eisen gelden door de hele keten: Er is geen derde partij met toegang in de keten.
- Verzoeken van buitenlandse autoriteiten melden en aanvechten: De leverancier heeft geen gegevens in handen.
- Toegang van de leverancier beperkt, gelogd en inzichtelijk: De leverancier heeft geen toegang.
- Beheer met toegang tot gegevens vanuit de EER, onder EU-recht: Op SEAL-1 zonder verhoogd risico, of zonder gegevens bij de leverancier, niet nodig.
- Sleutelbeheer: Zonder hoog risico, gerubriceerde gegevens of SEAL-4 is sleutelbeheer bij de leverancier aanvaardbaar.
- Auditrecht, ook door een onafhankelijke derde: De leverancier heeft geen gegevens in handen.
- AI: geen training op je gegevens, bekende plaats van verwerking: Geen AI in de dienst.
- Inschrijver legt de jurisdictie per schakel in de keten vast: Op SEAL-1 zonder kritiek proces, of zonder gegevens bij de leverancier, niet nodig.
- Gunningscriterium: bescherming tegen toegang onder niet-EU-recht: Zonder hoog risico weegt de meld- en betwistplicht voldoende.
- Vóór publicatie: afweging van het jurisdictierisico vastleggen: Geen aanbieders onder niet-EU-recht in de markt, of geen gegevens bij de leverancier.
- Zwaardere maatregelen alleen waar nodig: het zware proces gescheiden houden: Eén soort proces, geen zware eisen, of licenties: de leverancier draait dan geen omgeving die hij kan scheiden.
- Periodieke heroverweging en informatie over alternatieven: Alleen nodig als je bij een hoog risico mogelijk kiest voor een aanbieder onder niet-EU-recht.
- Exitplan en exitondersteuning: Bij licenties zonder toegang heb je de gegevens zelf; de export volstaat.
- Overstapvoorwaarden volgens de Data Act: Geen clouddienst in de zin van de Data Act.
- Dienst blijft draaien tijdens de exit: De leverancier heeft geen gegevens in handen.
- Inrichting en configuratie overdraagbaar: Weinig inrichting, of licenties zonder toegang.
- Escrow of broncode bij faillissement of stoppen: Geen maatwerk dat verloren gaat, genoeg alternatieven, of geen ernstige gevolgen bij uitval.
- Gegevens per deelnemer gescheiden en apart over te dragen: Je koopt alleen in.
- Gegevens van apparaten toegankelijk voor opdrachtgever: Geen apparaten in de scope.
- Gunningscriterium: portabiliteit en lock-in: Bij genoeg alternatieven en zonder hoog risico volstaan de eisen.
- Vóór publicatie: spreiding over leveranciers of percelen overwegen: Geen kritiek proces met weinig alternatieven, en geen SEAL-4.
- Back-up en herstel, ook zonder de leverancier: Bij lage gevolgen van uitval onder SEAL-4, of zonder gegevens bij de leverancier, volstaan de gewone afspraken.
- Uitwijk naar een tweede locatie: Uitwijk alleen bij hoge gevolgen, een kritiek proces of SEAL-4 (proportionaliteit).
- Noodscenario: de dienst valt plotseling weg (sanctie, stopzetting): Alleen nodig als een buitenlandse overheid de dienst kan stoppen en uitval ernstig is.
- Continuïteit bij faillissement of stoppen van de leverancier: De leverancier heeft geen gegevens in handen.
- Gunningscriterium: continuïteit en herstel: Alleen bij hoge gevolgen van uitval.
- Vóór publicatie: basisregistratie en publieke cloud afwegen: Geen basisregistratie, of de gegevens blijven bij jou.
- Vóór publicatie: e-mail en documenten in de publieke cloud (rijksdienst): Alleen voor de rijksdienst, bij e-mail of documentopslag als clouddienst.

## Antwoorden waarop dit advies rust

- SEAL-niveau (vooraf bepaald): SEAL-2
- Voor wat voor organisatie koop je in? **Gemeente, provincie, waterschap of andere decentrale overheid (ook een samenwerkingsverband zoals een GGD)**
- Wat koop je in? **Alleen licenties: de software draait bij jou**
- Kan de leverancier toch bij je gegevens, bijvoorbeeld via support op afstand, telemetrie of een cloudfunctie in de software? **nee**
- Koop je via een tussenpartij (reseller) in plaats van rechtstreeks bij de maker of aanbieder? **ja**
- Gebruiken processen van duidelijk verschillende zwaarte deze dienst? Bijvoorbeeld vergunningen en jeugdzorgdossiers in hetzelfde zaaksysteem. **ja**
- Worden er persoonsgegevens verwerkt, ook in accounts, logbestanden of dossiers? **ja**
- Gaat het ook om bijzondere persoonsgegevens (gezondheid, strafrechtelijke gegevens) of BSN op grote schaal? **ja**
- Gaat het om gerubriceerde informatie (Departementaal Vertrouwelijk of hoger) of om gegevens die de nationale veiligheid raken? **nee**
- Is dit proces kritiek: een vitaal proces, het primaire proces van een essentiële entiteit, of (voor gemeenten) een proces op de IBD-lijst kritieke processen? **nee**
- Wordt er veel ingericht, geconfigureerd of maatwerk gebouwd dat je bij een overstap zou kwijtraken? **nee**
- Koop je samen met andere organisaties in? **nee**
- Zit er AI in de dienst die met je gegevens werkt (bijvoorbeeld een taalmodel of automatische beoordeling)? **nee**
- Koop je apparaten of sensoren die gegevens maken (camera's, sensoren, meters)? **nee**

## Bronnen van dit advies

- Handreiking Maatregelen- en bewijsvoering Digitale Soevereiniteit (SVB, hackathonversie): 11
- Handreiking Cloud: 10
- European Cloud Sovereignty Framework (SEAL levels): 6
- Toetsingsinstrument Soevereiniteit Clouddiensten (DICTU): 4
- Cyber Resilience Act (EU): 3
- Proportioneel Leveranciers- en Contractmanagement (PLC), IBD: 3
- Handreiking Soevereiniteitsprofielen (SVB, hackathonversie): 3
- GIBIT (Gemeentelijke Inkoopvoorwaarden bij IT): 2
- Cloud and AI Development Act (CADA, EU proposal): 2
- Baseline Informatiebeveiliging Overheid 2 (BIO2): 2
- Digital Operational Resilience Act (DORA): 2
- NORA (Nederlandse Overheid Referentie Architectuur): 2
- Algemene verordening gegevensbescherming (AVG / GDPR): 1
- Archiefwet: 1
- Wet open overheid (Woo): 1
- GEMMA (Gemeentelijke Model Architectuur): 1
- EuroStack: A Proposed Framework for a 'Buy European' Regulation of Strategic Digital Procurement: 1
- De route naar digitale autonomie (position paper ACM, AFM, AP, DNB and RDI): 1
- VNG position paper Digitale autonomie: 1

